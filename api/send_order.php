<?php
/**
 * MadCreative - Manual Order Email Notification & Auto-Reply API
 * Lightweight PHP SMTP Script reading credentials from .env
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

// --------------------------------------------------------------------------
// 1. LIGHTWEIGHT .ENV LOADER
// --------------------------------------------------------------------------
function loadEnv($envPath) {
    $envVars = [];
    if (file_exists($envPath)) {
        $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        foreach ($lines as $line) {
            $line = trim($line);
            if (empty($line) || strpos($line, '#') === 0) continue;
            list($name, $value) = explode('=', $line, 2) + [null, null];
            if ($name !== null) {
                $name = trim($name);
                $value = trim($value, " \t\n\r\0\x0B\"'");
                $envVars[$name] = $value;
                putenv("{$name}={$value}");
                $_ENV[$name] = $value;
            }
        }
    }
    return $envVars;
}

$envPath = __DIR__ . '/../.env';
$env = loadEnv($envPath);

$smtpHost   = getenv('SMTP_HOST') ?: ($env['SMTP_HOST'] ?? 'smtp.gmail.com');
$smtpPort   = getenv('SMTP_PORT') ?: ($env['SMTP_PORT'] ?? 587);
$smtpUser   = getenv('SMTP_USER') ?: ($env['SMTP_USER'] ?? '');
$smtpPass   = getenv('SMTP_PASS') ?: ($env['SMTP_PASS'] ?? '');
$ownerEmail = getenv('OWNER_EMAIL') ?: ($env['OWNER_EMAIL'] ?? 'studiomadex1@gmail.com');

// Retrieve POST fields
$order_id       = isset($_POST['order_id']) ? trim($_POST['order_id']) : '';
$package        = isset($_POST['package']) ? trim($_POST['package']) : '';
$customer_name  = isset($_POST['customer_name']) ? trim($_POST['customer_name']) : '';
$customer_email = isset($_POST['customer_email']) ? trim($_POST['customer_email']) : '';
$project_brief  = isset($_POST['project_brief']) ? trim($_POST['project_brief']) : '';
$payment_method = isset($_POST['payment_method']) ? trim($_POST['payment_method']) : '';
$amount_paid    = isset($_POST['amount_paid']) ? trim($_POST['amount_paid']) : '';

if (empty($customer_email) || empty($order_id)) {
    echo json_encode(['success' => false, 'message' => 'Missing required order fields.']);
    exit;
}

// --------------------------------------------------------------------------
// 2. LIGHTWEIGHT SOCKET-BASED SMTP CLASS
// --------------------------------------------------------------------------
class SimpleSMTP {
    private $host;
    private $port;
    private $user;
    private $pass;
    private $socket;

    public function __construct($host, $port, $user, $pass) {
        $this->host = $host;
        $this->port = (int)$port;
        $this->user = $user;
        $this->pass = $pass;
    }

    private function getResponse() {
        $response = "";
        while ($str = fgets($this->socket, 515)) {
            $response .= $str;
            if (substr($str, 3, 1) == " ") { break; }
        }
        return $response;
    }

    private function sendCommand($cmd, $expectedCode) {
        fputs($this->socket, $cmd . "\r\n");
        $res = $this->getResponse();
        $code = (int)substr($res, 0, 3);
        if ($code !== (int)$expectedCode) {
            throw new Exception("SMTP command [{$cmd}] failed with code {$code}. Server response: " . trim($res));
        }
        return $res;
    }

    public function sendMail($from, $to, $subject, $headers, $body) {
        if (empty($this->host)) {
            throw new Exception("SMTP_HOST environment variable is missing.");
        }

        $scheme = ($this->port == 465) ? "ssl://" : "tcp://";
        $context = stream_context_create([
            'ssl' => [
                'verify_peer' => false,
                'verify_peer_name' => false,
                'allow_self_signed' => true
            ]
        ]);

        $this->socket = @stream_socket_client($scheme . $this->host . ":" . $this->port, $errno, $errstr, 12, STREAM_CLIENT_CONNECT, $context);
        if (!$this->socket) {
            throw new Exception("Could not connect to SMTP server {$this->host}:{$this->port}. Error: {$errstr} ({$errno})");
        }

        $res = $this->getResponse();
        if ((int)substr($res, 0, 3) !== 220) {
            throw new Exception("SMTP connection refused: " . trim($res));
        }

        $this->sendCommand("EHLO " . gethostname(), 250);

        if ($this->port == 587) {
            $this->sendCommand("STARTTLS", 220);
            if (!stream_socket_enable_crypto($this->socket, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new Exception("Failed to enable TLS encryption on SMTP connection.");
            }
            $this->sendCommand("EHLO " . gethostname(), 250);
        }

        if (!empty($this->user) && !empty($this->pass)) {
            $this->sendCommand("AUTH LOGIN", 334);
            $this->sendCommand(base64_encode($this->user), 334);
            $this->sendCommand(base64_encode($this->pass), 235);
        }

        $this->sendCommand("MAIL FROM: <{$from}>", 250);
        $this->sendCommand("RCPT TO: <{$to}>", 250);
        $this->sendCommand("DATA", 354);

        $fullData = "To: <{$to}>\r\n";
        $fullData .= "From: MadCreative <{$from}>\r\n";
        $fullData .= "Subject: {$subject}\r\n";
        $fullData .= $headers . "\r\n\r\n";
        $fullData .= $body . "\r\n.\r\n";

        fputs($this->socket, $fullData);
        $dataRes = $this->getResponse();
        if ((int)substr($dataRes, 0, 3) !== 250) {
            throw new Exception("Sending email data failed: " . trim($dataRes));
        }

        $this->sendCommand("QUIT", 221);
        fclose($this->socket);
        return true;
    }
}

// --------------------------------------------------------------------------
// 3. BUILD EMAIL MESSAGES
// --------------------------------------------------------------------------

// OWNER EMAIL WITH ATTACHMENT
$owner_subject = "[NEW ORDER PAYMENT] {$order_id} - {$customer_name}";
$boundary = "==Multipart_Boundary_x" . md5(time()) . "x";

$owner_headers = "Reply-To: {$customer_name} <{$customer_email}>\r\n";
$owner_headers .= "MIME-Version: 1.0\r\n";
$owner_headers .= "Content-Type: multipart/mixed; boundary=\"{$boundary}\"";

$body_text = "📌 NEW ORDER PAYMENT CONFIRMATION RECEIVED\r\n";
$body_text .= "--------------------------------------------------\r\n";
$body_text .= "• Order ID         : {$order_id}\r\n";
$body_text .= "• Selected Package : {$package}\r\n";
$body_text .= "• Amount Paid      : {$amount_paid}\r\n";
$body_text .= "• Payment Method   : {$payment_method}\r\n\n";
$body_text .= "👤 CUSTOMER DETAILS\r\n";
$body_text .= "--------------------------------------------------\r\n";
$body_text .= "• Customer Name    : {$customer_name}\r\n";
$body_text .= "• Customer Email   : {$customer_email}\r\n\n";
$body_text .= "📝 PROJECT BRIEF\r\n";
$body_text .= "--------------------------------------------------\r\n";
$body_text .= "{$project_brief}\r\n\n";
$body_text .= "--------------------------------------------------\r\n";
$body_text .= "Submitted at: " . date('Y-m-d H:i:s') . "\r\n";

$owner_body = "--{$boundary}\r\n";
$owner_body .= "Content-Type: text/plain; charset=\"UTF-8\"\r\n";
$owner_body .= "Content-Transfer-Encoding: 7bit\r\n\n";
$owner_body .= $body_text . "\r\n";

if (isset($_FILES['screenshot']) && $_FILES['screenshot']['error'] === UPLOAD_ERR_OK) {
    $file_tmp  = $_FILES['screenshot']['tmp_name'];
    $file_name = $_FILES['screenshot']['name'];
    $file_type = $_FILES['screenshot']['type'];
    $file_data = file_get_contents($file_tmp);
    $encoded_data = chunk_split(base64_encode($file_data));

    $owner_body .= "--{$boundary}\r\n";
    $owner_body .= "Content-Type: {$file_type}; name=\"{$file_name}\"\r\n";
    $owner_body .= "Content-Disposition: attachment; filename=\"{$file_name}\"\r\n";
    $owner_body .= "Content-Transfer-Encoding: base64\r\n\n";
    $owner_body .= $encoded_data . "\r\n";
}
$owner_body .= "--{$boundary}--";

// CLIENT AUTO-REPLY EMAIL
$client_subject = "MadCreative | Payment Confirmation Received";
$client_headers = "Reply-To: MadCreative <{$ownerEmail}>\r\n";
$client_headers .= "MIME-Version: 1.0\r\n";
$client_headers .= "Content-Type: text/plain; charset=\"UTF-8\"";

$client_body = "Hello {$customer_name},\n\n" .
               "Thank you for your payment confirmation.\n\n" .
               "Order ID: {$order_id}\n\n" .
               "Status:\n" .
               "Payment Under Review\n\n" .
               "We have received your payment confirmation successfully.\n" .
               "Our team will manually verify your payment and contact you by email once it has been approved.\n\n" .
               "Best regards,\n" .
               "MadCreative";

// --------------------------------------------------------------------------
// 4. PROCESS EMAIL TRANSMISSION
// --------------------------------------------------------------------------
$from_email = !empty($smtpUser) ? $smtpUser : 'studiomadex1@gmail.com';

try {
    if (!empty($smtpHost) && !empty($smtpPass)) {
        $smtp = new SimpleSMTP($smtpHost, $smtpPort, $smtpUser, $smtpPass);
        
        // 1. Send to Website Owner
        $smtp->sendMail($from_email, $ownerEmail, $owner_subject, $owner_headers, $owner_body);
        
        // 2. Send Auto-Reply to Client
        $smtp->sendMail($from_email, $customer_email, $client_subject, $client_headers, $client_body);

        echo json_encode([
            'success' => true,
            'message' => 'Both payment confirmation emails were sent successfully via SMTP.',
            'order_id' => $order_id
        ]);
        exit;
    } else {
        // Fallback to PHP mail() if SMTP password is not set in .env
        $owner_sent = @mail($ownerEmail, $owner_subject, $owner_body, "From: MadCreative <{$from_email}>\r\n" . $owner_headers);
        $client_sent = @mail($customer_email, $client_subject, $client_body, "From: MadCreative <{$from_email}>\r\n" . $client_headers);

        if ($owner_sent || $client_sent) {
            echo json_encode([
                'success' => true,
                'message' => 'Payment confirmation received and emails processed.',
                'order_id' => $order_id
            ]);
            exit;
        } else {
            throw new Exception("SMTP credentials (SMTP_PASS) missing in .env file, and PHP mail() function is disabled or unconfigured on local server.");
        }
    }
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
    exit;
}
