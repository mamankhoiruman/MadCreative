/* --------------------------------------------------------------------------
   EMAILJS DIRECT AUTOMATED EMAIL CONFIGURATION
   -------------------------------------------------------------------------- */
const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'wfMFa1S67xMiocbjK',
    SERVICE_ID: 'service_2rlpk9r',
    TEMPLATE_ID: 'template_l5c1del'
};

// Initialize EmailJS Browser SDK if Public Key is configured
if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
    try {
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
    } catch (e) {
        console.log('EmailJS init notice:', e);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initParticles();
    initScrollProgress();
    initNavbar();
    initTiltEffect();
    initCounters();
    initPortfolioFilters();
    initBackToTop();
    initTypewriter();
    initScrollReveal();
    initAutoCarousel();
});

/* --------------------------------------------------------------------------
   0. DARK / LIGHT THEME TOGGLE SYSTEM
   -------------------------------------------------------------------------- */
function initThemeToggle() {
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    if (!themeToggleBtn || !themeIcon) return;

    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    let currentTheme = savedTheme ? savedTheme : (systemPrefersDark ? 'dark' : 'light');

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        if (theme === 'dark') {
            themeIcon.className = 'fa-solid fa-sun';
            themeToggleBtn.setAttribute('title', 'Switch to Light Mode');
        } else {
            themeIcon.className = 'fa-solid fa-moon';
            themeToggleBtn.setAttribute('title', 'Switch to Dark Mode');
        }
        localStorage.setItem('theme', theme);
    }

    applyTheme(currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        const activeTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    });
}

/* --------------------------------------------------------------------------
   1. STATIC ULTRA-LIGHTWEIGHT PARTICLE CANVAS (0% CPU/GPU IDLE LOAD)
   -------------------------------------------------------------------------- */
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function drawStaticParticles() {
        const width = canvas.width = window.innerWidth;
        const height = canvas.height = window.innerHeight;
        ctx.clearRect(0, 0, width, height);

        const particleCount = Math.min(Math.floor(width / 35), 25);
        const particles = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 2 + 1,
                color: Math.random() > 0.5 ? 'rgba(16, 185, 129, 0.35)' : 'rgba(52, 211, 153, 0.35)'
            });
        }

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 140) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(16, 185, 129, ${0.12 - dist / 1200})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    drawStaticParticles();
    window.addEventListener('resize', drawStaticParticles, { passive: true });
}

/* --------------------------------------------------------------------------
   2. SCROLL PROGRESS INDICATOR
   -------------------------------------------------------------------------- */
function initScrollProgress() {
    const progress = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const currentScroll = window.scrollY;
        const percentage = (currentScroll / totalHeight) * 100;
        if (progress) progress.style.width = percentage + '%';
    });
}

/* --------------------------------------------------------------------------
   3. NAVBAR & MOBILE MENU TOGGLE
   -------------------------------------------------------------------------- */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                if (scrollY > 40) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }

                // Active link highlighting based on scroll position
                let currentSection = '';
                sections.forEach(section => {
                    const sectionTop = section.offsetTop - 120;
                    if (scrollY >= sectionTop) {
                        currentSection = section.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentSection}`) {
                        link.classList.add('active');
                    }
                });
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        // Close menu when clicking link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                if (mobileToggle.querySelector('i')) {
                    mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
                }
            });
        });
    }
}

/* --------------------------------------------------------------------------
   4. HERO & ABOUT 3D TILT EFFECT
   -------------------------------------------------------------------------- */
function initTiltEffect() {
    const tiltElements = document.querySelectorAll('.tilt-card, .about-image-frame');
    if (!tiltElements.length) return;

    tiltElements.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 12;
            const rotateY = (centerX - x) / 12;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });
}

/* --------------------------------------------------------------------------
   5. STATISTICAL COUNTER ANIMATION
   -------------------------------------------------------------------------- */
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    let animated = false;

    window.addEventListener('scroll', () => {
        const heroSection = document.getElementById('hero');
        if (!heroSection) return;
        const sectionPos = heroSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight / 1.3;

        if (sectionPos < screenPos && !animated) {
            animated = true;
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const speed = 40;
                let count = 0;

                const updateCount = () => {
                    const increment = Math.ceil(target / speed);
                    count += increment;
                    if (count < target) {
                        counter.innerText = count;
                        setTimeout(updateCount, 40);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
            });
        }
    }, { passive: true });
}

/* --------------------------------------------------------------------------
   6. PORTFOLIO FILTERING
   -------------------------------------------------------------------------- */
function initPortfolioFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-card');

    function applyFilter(filterValue) {
        portfolioItems.forEach(item => {
            const category = item.getAttribute('data-category');
            const isTop = item.getAttribute('data-is-top') === 'true';

            let show = false;
            if (filterValue === 'all' || !filterBtns.length) {
                show = isTop || !item.hasAttribute('data-is-top');
            } else {
                show = (category === filterValue);
            }

            if (show) {
                item.style.display = 'block';
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            } else {
                item.style.display = 'none';
                item.style.opacity = '0';
                item.style.transform = 'scale(0.9)';
            }
        });
    }

    if (filterBtns.length) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');
                applyFilter(filterValue);
            });
        });
    }

    // Apply default initial filter on page load ('all' shows top items)
    applyFilter('all');

    // Make entire portfolio card tap-friendly on mobile
    portfolioItems.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
            if (e.target.closest('.view-details-btn')) return;
            const btn = card.querySelector('.view-details-btn');
            if (btn) btn.click();
        });
    });
}

/* --------------------------------------------------------------------------
   7. LIGHTBOX MODAL SYSTEM (CATEGORY MULTI-IMAGE GALLERY)
   -------------------------------------------------------------------------- */
const categoryGalleries = {
    human: [
        {
            src: 'human%20potrait/cartoon%20vektor%20portrait.webp',
            title: 'Cartoon Vector Portrait 01',
            category: 'Human Portrait',
            desc: 'High-precision cartoon vector character portrait with rich contrast and smooth shading.'
        },
        {
            src: 'human%20potrait/cartoon%20vektor%20portrait%202.webp',
            title: 'Stylized Character Vector 02',
            category: 'Human Portrait',
            desc: 'Custom stylized human vector character featuring clean node paths and modern color gradients.'
        }
    ],
    pet: [
        {
            src: 'pet%20potrait/instagram%20pawpowa%20porto%202%20top.webp',
            title: 'Pawpowa Pet Vector Art 02 Top',
            category: 'Pet Portrait',
            desc: 'Featured Pawpowa pet vector illustration artwork with an aesthetic color composition.'
        },
        {
            src: 'pet%20potrait/instagram%20pawpowa%20porto%203.webp',
            title: 'Pawpowa Pet Vector Art 03',
            category: 'Pet Portrait',
            desc: 'High-quality Pawpowa pet vector illustration artwork ideal for gifts and promotions.'
        },
        {
            src: 'pet%20potrait/instagram%20pawpowa%20porto%204.webp',
            title: 'Pawpowa Pet Vector Art 04',
            category: 'Pet Portrait',
            desc: 'Modern aesthetic Pawpowa pet vector portrait design.'
        },
        {
            src: 'pet%20potrait/instagram%20pawpowa%20porto%205.webp',
            title: 'Pawpowa Pet Vector Art 05',
            category: 'Pet Portrait',
            desc: 'Vibrant Pawpowa pet vector illustration with smooth linework.'
        },
        {
            src: 'pet%20potrait/instagram%20pawpowa%20porto%206.webp',
            title: 'Pawpowa Pet Vector Art 06',
            category: 'Pet Portrait',
            desc: 'Professional Pawpowa pet vector artwork craftsmanship.'
        },
        {
            src: 'pet%20potrait/instagram%20pawpowa%20porto%207.webp',
            title: 'Pawpowa Pet Vector Art 07',
            category: 'Pet Portrait',
            desc: 'Cute and expressive Pawpowa pet vector portrait.'
        },
        {
            src: 'pet%20potrait/instagram%20pawpowa%20porto%208.webp',
            title: 'Pawpowa Pet Vector Art 08',
            category: 'Pet Portrait',
            desc: 'Minimalist pop-art style Pawpowa pet vector design.'
        },
        {
            src: 'pet%20potrait/instagram%20pawpowa%20porto%209.webp',
            title: 'Pawpowa Pet Vector Art 09',
            category: 'Pet Portrait',
            desc: 'Pawpowa pet vector artwork ready for high-resolution canvas print.'
        },
        {
            src: 'pet%20potrait/instagram%20pawpowa%20porto%2010.webp',
            title: 'Pawpowa Pet Vector Art 10',
            category: 'Pet Portrait',
            desc: 'Custom Pawpowa pet vector artwork with soft lighting details.'
        },
        {
            src: 'pet%20potrait/instagram%20pawpowa%20porto%2011.webp',
            title: 'Pawpowa Pet Vector Art 11',
            category: 'Pet Portrait',
            desc: 'Detailed Pawpowa pet vector art featuring stunning eye and fur textures.'
        },
        {
            src: 'pet%20potrait/instagram%20pawpowa%20porto%2013.webp',
            title: 'Pawpowa Pet Vector Art 13',
            category: 'Pet Portrait',
            desc: 'Pawpowa pet vector illustration designed for brand merchandise.'
        },
        {
            src: 'pet%20potrait/instagram%20pawpowa%20porto%2014.webp',
            title: 'Pawpowa Pet Vector Art 14',
            category: 'Pet Portrait',
            desc: 'High-precision Pawpowa pet vector illustration artwork.'
        },
        {
            src: 'pet%20potrait/instagram%20pawpowa%20porto%2015.webp',
            title: 'Pawpowa Pet Vector Art 15',
            category: 'Pet Portrait',
            desc: 'Modern Pawpowa pet vector art design with clean linework.'
        }
    ],
    vehicle: [
        {
            src: 'vehicle%20potrait/CAR%20VECTOR%202%20top.webp',
            title: 'Sports Racing Car Vector',
            category: 'Vehicle Portrait',
            desc: 'Sporty racing car vector with custom rim details and dynamic body lines.'
        },
        {
            src: 'vehicle%20potrait/CAR%20VECTOR%203.webp',
            title: 'Performance Car Vector',
            category: 'Vehicle Portrait',
            desc: 'Custom performance car vector rendering ready for high-resolution print and merchandise.'
        },
        {
            src: 'feature%20work.webp',
            title: 'Featured Supercar Vector',
            category: 'Vehicle Portrait',
            desc: 'Super detailed master supercar vector illustration with realistic light reflection effects.'
        }
    ],
    book: [
        {
            src: 'book%20cover%20%26%20illustration/book%201%20top.webp',
            title: 'Novel & Book Cover 01 Top',
            category: 'Novel & Book Cover',
            desc: 'Professional book cover design with commercial typography and vector illustration.'
        },
        {
            src: 'book%20cover%20%26%20illustration/book%202.webp',
            title: 'Novel & Book Cover 02',
            category: 'Novel & Book Cover',
            desc: 'Modern novel cover design blending vector artwork and compelling titles.'
        },
        {
            src: 'book%20cover%20%26%20illustration/book%203.webp',
            title: 'Novel & Book Cover 03',
            category: 'Novel & Book Cover',
            desc: 'Commercial book cover design and graphic packaging artwork.'
        }
    ],
    illustration: [
        {
            src: 'book%20cover%20%26%20illustration/illustartion%20top.webp',
            title: 'Commercial Illustration Top',
            category: 'Commercial Illustration',
            desc: 'High-detail commercial vector illustration for publishing and digital media.'
        },
        {
            src: 'book%20cover%20%26%20illustration/illustartion%202.webp',
            title: 'Commercial Illustration 02',
            category: 'Commercial Illustration',
            desc: 'Creative vector illustration for books, editorials, and visual content.'
        },
        {
            src: 'book%20cover%20%26%20illustration/illustartion%203.webp',
            title: 'Commercial Illustration 03',
            category: 'Commercial Illustration',
            desc: 'Vector illustration artwork for editorial publishing and digital media.'
        },
        {
            src: 'book%20cover%20%26%20illustration/illustartion%204.webp',
            title: 'Commercial Illustration 04',
            category: 'Commercial Illustration',
            desc: 'Stylized vector illustration artwork with captivating color composition.'
        }
    ],
    social: [
        {
            src: 'socila%20media/Jaya%20Abadi%20Gold%20logo%20top.webp',
            title: 'Jaya Abadi Gold Brand Identity Top',
            category: 'Social Media & Branding',
            desc: 'Exclusive brand identity and social media feed design for Jaya Abadi Gold.'
        },
        {
            src: 'socila%20media/VISTARA%20LOGO%20prev.webp',
            title: 'Vistara Logo & Brand Visual Kit',
            category: 'Social Media & Branding',
            desc: 'Logo concept and social media promo visual kit for Vistara.'
        },
        {
            src: 'socila%20media/idoctor%20PREVIEW.webp',
            title: 'iDoctor Social Media Branding Kit',
            category: 'Social Media & Branding',
            desc: 'Social media promo kit and visual branding design for iDoctor.'
        }
    ]
};

let currentCategoryList = [];
let currentCategoryIndex = 0;

function openCategoryLightbox(categoryKey, startIndex = 0) {
    const list = categoryGalleries[categoryKey];
    if (!list || !list.length) return;

    currentCategoryList = list;
    currentCategoryIndex = startIndex;
    renderLightboxItem();

    const modal = document.getElementById('lightboxModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function openLightbox(imgSrc, title, category, description) {
    currentCategoryList = [{ src: imgSrc, title, category, desc: description }];
    currentCategoryIndex = 0;
    renderLightboxItem();

    const modal = document.getElementById('lightboxModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function renderLightboxItem() {
    if (!currentCategoryList.length) return;

    const item = currentCategoryList[currentCategoryIndex];
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCategory = document.getElementById('lightboxCategory');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxThumbs = document.getElementById('lightboxThumbs');
    const prevBtn = document.getElementById('lightboxPrevBtn');
    const nextBtn = document.getElementById('lightboxNextBtn');

    if (lightboxImg) lightboxImg.src = item.src;
    if (lightboxTitle) lightboxTitle.innerText = item.title;
    if (lightboxCategory) lightboxCategory.innerText = item.category;
    if (lightboxDesc) lightboxDesc.innerText = item.desc || '';

    if (lightboxCounter) {
        lightboxCounter.innerText = `Artwork ${currentCategoryIndex + 1} of ${currentCategoryList.length}`;
        lightboxCounter.style.display = currentCategoryList.length > 1 ? 'inline-block' : 'none';
    }

    if (prevBtn && nextBtn) {
        prevBtn.style.display = currentCategoryList.length > 1 ? 'flex' : 'none';
        nextBtn.style.display = currentCategoryList.length > 1 ? 'flex' : 'none';
    }

    if (lightboxThumbs) {
        if (currentCategoryList.length > 1) {
            lightboxThumbs.style.display = 'flex';
            lightboxThumbs.innerHTML = currentCategoryList.map((thumb, idx) => `
                <img src="${thumb.src}" alt="Thumb ${idx + 1}" class="lightbox-thumb ${idx === currentCategoryIndex ? 'active' : ''}" onclick="jumpLightboxImage(${idx})">
            `).join('');
            setTimeout(() => {
                const activeThumb = lightboxThumbs.querySelector('.lightbox-thumb.active');
                if (activeThumb) {
                    activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                }
            }, 50);
        } else {
            lightboxThumbs.style.display = 'none';
            lightboxThumbs.innerHTML = '';
        }
    }
}

function prevLightboxImage() {
    if (currentCategoryList.length <= 1) return;
    currentCategoryIndex = (currentCategoryIndex - 1 + currentCategoryList.length) % currentCategoryList.length;
    renderLightboxItem();
}

function nextLightboxImage() {
    if (currentCategoryList.length <= 1) return;
    currentCategoryIndex = (currentCategoryIndex + 1) % currentCategoryList.length;
    renderLightboxItem();
}

function jumpLightboxImage(index) {
    if (index >= 0 && index < currentCategoryList.length) {
        currentCategoryIndex = index;
        renderLightboxItem();
        const content = document.querySelector('.lightbox-content');
        if (content) content.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function closeLightbox() {
    const modal = document.getElementById('lightboxModal');
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

const categoryPackageMap = {
    'Human Portrait': { name: 'Human Portrait Pack', price: '$10 USD' },
    'Pet Portrait': { name: 'Pawpowa Pet Art Pack', price: '$8 USD' },
    'Vehicle Portrait': { name: 'Vehicle Vector Pack', price: '$15 USD' },
    'Novel & Book Cover': { name: 'Novel & Book Cover Pack', price: '$35 USD' },
    'Commercial Illustration': { name: 'Commercial Illustration', price: '$25 USD' },
    'Social Media & Branding': { name: 'Social Media & Branding Kit', price: '$40 USD' }
};

function orderCurrentCategoryPackage() {
    closeLightbox();
    let pkg = { name: 'Vehicle Vector Pack', price: '$15 USD' };

    if (currentCategoryList && currentCategoryList.length) {
        const currentItem = currentCategoryList[currentCategoryIndex];
        if (currentItem && currentItem.category) {
            pkg = categoryPackageMap[currentItem.category] || pkg;
        }
    }

    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
        pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
    openPackageModal(pkg.name, pkg.price);
}

// Keyboard & Mobile Touch Swipe controls
document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('lightboxModal');
    if (!modal || !modal.classList.contains('active')) return;

    if (e.key === 'Escape') {
        closeLightbox();
    } else if (e.key === 'ArrowLeft') {
        prevLightboxImage();
    } else if (e.key === 'ArrowRight') {
        nextLightboxImage();
    }
});

let touchStartX = 0;
let touchEndX = 0;
const lightboxModalElem = document.getElementById('lightboxModal');
if (lightboxModalElem) {
    lightboxModalElem.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightboxModalElem.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const swipeThreshold = 40;
        if (touchEndX < touchStartX - swipeThreshold) {
            nextLightboxImage();
        } else if (touchEndX > touchStartX + swipeThreshold) {
            prevLightboxImage();
        }
    }, { passive: true });
}

/* --------------------------------------------------------------------------
   8. PRICING PACKAGE SELECTOR & MANUAL PAYMENT SYSTEM
   -------------------------------------------------------------------------- */
let activePackageName = "Brand Identity Starter";
let activePackagePrice = "$75 USD";
let paymentScreenshotObject = null;

let currentOrderData = {
    orderId: '',
    packageName: '',
    packagePrice: '',
    clientName: '',
    clientEmail: '',
    projectBrief: '',
    selectedPaymentMethod: 'PayPal',
    senderName: '',
    amountPaid: '',
    screenshotFileName: '',
    screenshotDataUrl: '',
    status: 'Payment Under Review'
};

function generateOrderId() {
    let lastNum = parseInt(localStorage.getItem('madcreative_last_order_num')) || 24000;
    lastNum++;
    localStorage.setItem('madcreative_last_order_num', lastNum);
    return `MC-${lastNum}`;
}

function openPackageModal(packageName, price) {
    activePackageName = packageName || "Brand Identity Starter";
    activePackagePrice = price || "$75 USD";

    currentOrderData = {
        orderId: '',
        packageName: activePackageName,
        packagePrice: activePackagePrice,
        clientName: '',
        clientEmail: '',
        projectBrief: '',
        selectedPaymentMethod: 'PayPal',
        senderName: '',
        amountPaid: activePackagePrice,
        screenshotFileName: '',
        screenshotDataUrl: '',
        status: 'Payment Under Review'
    };

    const titleElem = document.getElementById('modalPackageTitle');
    const priceElem = document.getElementById('modalPackagePrice');
    if (titleElem) titleElem.innerText = activePackageName;
    if (priceElem) priceElem.innerText = activePackagePrice;

    // Reset step 1 form
    const form1 = document.getElementById('orderStep1Form');
    if (form1) form1.reset();

    // Reset screenshot upload
    removePaymentScreenshot();

    // Reset payment tabs
    switchPaymentMethod('paypal');

    // Go to step 1
    goToOrderStep(1);

    const modal = document.getElementById('packageModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closePackageModal() {
    const modal = document.getElementById('packageModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function goToOrderStep(stepNum) {
    for (let i = 1; i <= 4; i++) {
        const container = document.getElementById(`orderStep${i}`);
        const indicator = document.getElementById(`stepIndicator${i}`);
        const line = document.getElementById(`stepLine${i}`);

        if (container) {
            container.style.display = (i === stepNum) ? 'block' : 'none';
        }

        if (indicator) {
            indicator.classList.remove('active', 'completed');
            if (i === stepNum) {
                indicator.classList.add('active');
            } else if (i < stepNum) {
                indicator.classList.add('completed');
            }
        }

        if (line) {
            if (i < stepNum) {
                line.classList.add('active');
            } else {
                line.classList.remove('active');
            }
        }
    }

    const modal = document.getElementById('packageModal');
    if (modal && modal.querySelector('.package-content')) {
        modal.querySelector('.package-content').scrollTop = 0;
    }
}

function handleOrderStep1Submit(e) {
    e.preventDefault();

    const name = document.getElementById('pkgName') ? document.getElementById('pkgName').value.trim() : '';
    const email = document.getElementById('pkgEmail') ? document.getElementById('pkgEmail').value.trim() : '';
    const brief = document.getElementById('pkgBrief') ? document.getElementById('pkgBrief').value.trim() : '';

    if (!currentOrderData.orderId) {
        currentOrderData.orderId = generateOrderId();
    }

    currentOrderData.clientName = name;
    currentOrderData.clientEmail = email;
    currentOrderData.projectBrief = brief;

    // Update Step 2 UI elements
    const displayOrderId = document.getElementById('displayOrderId');
    const displayPkgTitle = document.getElementById('displayPackageTitle');
    const displayPkgPrice = document.getElementById('displayPackagePrice');

    if (displayOrderId) displayOrderId.innerText = currentOrderData.orderId;
    if (displayPkgTitle) displayPkgTitle.innerText = currentOrderData.packageName;
    if (displayPkgPrice) displayPkgPrice.innerText = currentOrderData.packagePrice;

    // Go to Step 2
    goToOrderStep(2);
}

function switchPaymentMethod(method) {
    const paypalTab = document.getElementById('tabPaypal');
    const bankTab = document.getElementById('tabBank');
    const paypalBox = document.getElementById('paypalDetails');
    const bankBox = document.getElementById('bankDetails');

    if (method === 'paypal') {
        if (paypalTab) paypalTab.classList.add('active');
        if (bankTab) bankTab.classList.remove('active');
        if (paypalBox) paypalBox.style.display = 'block';
        if (bankBox) bankBox.style.display = 'none';
        currentOrderData.selectedPaymentMethod = 'PayPal';
    } else {
        if (bankTab) bankTab.classList.add('active');
        if (paypalTab) paypalTab.classList.remove('active');
        if (bankBox) bankBox.style.display = 'block';
        if (paypalBox) paypalBox.style.display = 'none';
        currentOrderData.selectedPaymentMethod = 'Bank Transfer';
    }
}

function copyPaymentInfo(textToCopy, btnElem) {
    if (!textToCopy) return;

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(textToCopy);
    } else {
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        textarea.style.position = 'fixed';
        textarea.style.left = '-999999px';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        try { document.execCommand('copy'); } catch (err) {}
        document.body.removeChild(textarea);
    }

    if (btnElem) {
        const originalHTML = btnElem.innerHTML;
        btnElem.innerHTML = '<i class="fa-solid fa-check"></i> <span>Copied!</span>';
        btnElem.classList.add('copied');

        setTimeout(() => {
            btnElem.innerHTML = originalHTML;
            btnElem.classList.remove('copied');
        }, 2200);
    }
}

function goToPaymentConfirmation() {
    const confirmOrderId = document.getElementById('confirmOrderId');
    const confirmSenderName = document.getElementById('confirmSenderName');
    const confirmPaymentMethod = document.getElementById('confirmPaymentMethod');
    const confirmAmountPaid = document.getElementById('confirmAmountPaid');

    if (confirmOrderId) confirmOrderId.value = currentOrderData.orderId;
    if (confirmSenderName) confirmSenderName.value = currentOrderData.clientName;
    if (confirmPaymentMethod) confirmPaymentMethod.value = currentOrderData.selectedPaymentMethod;
    if (confirmAmountPaid) confirmAmountPaid.value = currentOrderData.packagePrice;

    goToOrderStep(3);
}

function handlePaymentScreenshotPreview(input) {
    const box = document.getElementById('paymentScreenshotUploadBox');
    const placeholder = document.getElementById('paymentScreenshotPlaceholder');
    const wrapper = document.getElementById('paymentScreenshotPreviewWrapper');
    const imgPreview = document.getElementById('paymentScreenshotPreview');
    const fileNameElem = document.getElementById('paymentScreenshotFileName');
    const fileSizeElem = document.getElementById('paymentScreenshotFileSize');

    if (input.files && input.files[0]) {
        const file = input.files[0];
        paymentScreenshotObject = file;
        currentOrderData.screenshotFileName = file.name;

        const reader = new FileReader();
        reader.onload = function (e) {
            if (imgPreview) imgPreview.src = e.target.result;
            if (fileNameElem) fileNameElem.innerText = file.name;
            currentOrderData.screenshotDataUrl = e.target.result;

            let sizeStr = file.size < 1024 * 1024 ? (file.size / 1024).toFixed(1) + ' KB' : (file.size / (1024 * 1024)).toFixed(2) + ' MB';
            if (fileSizeElem) fileSizeElem.innerText = sizeStr;

            if (placeholder) placeholder.style.display = 'none';
            if (wrapper) wrapper.style.display = 'flex';
            if (box) box.classList.add('has-file');
        };
        reader.readAsDataURL(file);
    }
}

function removePaymentScreenshot(e) {
    if (e) e.stopPropagation();
    const input = document.getElementById('paymentScreenshotInput');
    const box = document.getElementById('paymentScreenshotUploadBox');
    const placeholder = document.getElementById('paymentScreenshotPlaceholder');
    const wrapper = document.getElementById('paymentScreenshotPreviewWrapper');

    if (input) input.value = '';
    paymentScreenshotObject = null;
    currentOrderData.screenshotFileName = '';
    currentOrderData.screenshotDataUrl = '';

    if (placeholder) placeholder.style.display = 'block';
    if (wrapper) wrapper.style.display = 'none';
    if (box) box.classList.remove('has-file');
}

async function handlePaymentConfirmationSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('submitPaymentConfirmBtn');
    const errorBox = document.getElementById('paymentConfirmErrorBox');
    const errorMsg = document.getElementById('paymentConfirmErrorMsg');

    if (errorBox) errorBox.style.display = 'none';

    const senderName = document.getElementById('confirmSenderName') ? document.getElementById('confirmSenderName').value.trim() : currentOrderData.clientName;
    const paymentMethod = document.getElementById('confirmPaymentMethod') ? document.getElementById('confirmPaymentMethod').value : currentOrderData.selectedPaymentMethod;
    const amountPaid = document.getElementById('confirmAmountPaid') ? document.getElementById('confirmAmountPaid').value.trim() : currentOrderData.packagePrice;

    currentOrderData.senderName = senderName;
    currentOrderData.selectedPaymentMethod = paymentMethod;
    currentOrderData.amountPaid = amountPaid;
    currentOrderData.submittedAt = new Date().toISOString();

    if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending via SMTP...';
        btn.disabled = true;
    }

    let isSuccess = false;
    let failureReason = '';

    try {
        const formData = new FormData();
        formData.append('order_id', currentOrderData.orderId);
        formData.append('package', currentOrderData.packageName);
        formData.append('customer_name', currentOrderData.clientName);
        formData.append('customer_email', currentOrderData.clientEmail);
        formData.append('project_brief', currentOrderData.projectBrief);
        formData.append('payment_method', currentOrderData.selectedPaymentMethod);
        formData.append('amount_paid', currentOrderData.amountPaid);
        if (paymentScreenshotObject) {
            formData.append('screenshot', paymentScreenshotObject);
        }

        const res = await fetch('api/send_order.php', {
            method: 'POST',
            body: formData
        });

        const data = await res.json();
        if (data && data.success) {
            isSuccess = true;
        } else {
            failureReason = (data && data.message) ? data.message : 'SMTP email transmission failed.';
        }
    } catch (err) {
        console.error('SMTP fetch error:', err);
        failureReason = 'Network error occurred while connecting to email service.';
    }

    if (!isSuccess) {
        if (btn) {
            btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Submit Payment Confirmation';
            btn.disabled = false;
        }
        if (errorBox && errorMsg) {
            errorMsg.innerText = failureReason + ' (Your inputs have been preserved. Please check your credentials or try again).';
            errorBox.style.display = 'flex';
        }
        return;
    }

    // Save order data to localStorage on success
    try {
        let existingOrders = JSON.parse(localStorage.getItem('madcreative_orders') || '[]');
        existingOrders.unshift(currentOrderData);
        localStorage.setItem('madcreative_orders', JSON.stringify(existingOrders));
    } catch (err) {
        console.error('LocalStorage order save error:', err);
    }

    if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Submitted Successfully!';
    }

    setTimeout(() => {
        if (btn) {
            btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Submit Payment Confirmation';
            btn.disabled = false;
        }

        const finalOrderIdElem = document.getElementById('finalOrderId');
        if (finalOrderIdElem) finalOrderIdElem.innerText = currentOrderData.orderId;

        goToOrderStep(4);
    }, 400);
}

/* --------------------------------------------------------------------------
   9. CONTACT FORM HANDLING & FILE PREVIEW
   -------------------------------------------------------------------------- */
let selectedFileObject = null;

function handleFilePreview(input) {
    const box = document.getElementById('fileUploadBox');
    const placeholder = document.getElementById('uploadPlaceholder');
    const wrapper = document.getElementById('imagePreviewWrapper');
    const imgPreview = document.getElementById('imagePreview');
    const fileNameElem = document.getElementById('previewFileName');
    const fileSizeElem = document.getElementById('previewFileSize');

    if (input.files && input.files[0]) {
        const file = input.files[0];
        selectedFileObject = file;

        const reader = new FileReader();
        reader.onload = function (e) {
            imgPreview.src = e.target.result;
            fileNameElem.innerText = file.name;

            // Compute file size
            let sizeStr = '';
            if (file.size < 1024 * 1024) {
                sizeStr = (file.size / 1024).toFixed(1) + ' KB';
            } else {
                sizeStr = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
            }
            fileSizeElem.innerText = sizeStr;

            if (placeholder) placeholder.style.display = 'none';
            if (wrapper) wrapper.style.display = 'flex';
            if (box) box.classList.add('has-file');
        };
        reader.readAsDataURL(file);
    }
}

function removeUploadedFile(e) {
    if (e) e.stopPropagation();
    const input = document.getElementById('formFile');
    const box = document.getElementById('fileUploadBox');
    const placeholder = document.getElementById('uploadPlaceholder');
    const wrapper = document.getElementById('imagePreviewWrapper');

    if (input) input.value = '';
    selectedFileObject = null;

    if (placeholder) placeholder.style.display = 'block';
    if (wrapper) wrapper.style.display = 'none';
    if (box) box.classList.remove('has-file');
}

async function handleFormSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('formSubmitBtn');
    const toast = document.getElementById('toast');

    const name = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const service = document.getElementById('formService').value;
    const message = document.getElementById('formMessage').value.trim();

    const recipientEmail = "studiomadex1@gmail.com";
    const subject = `[Project Inquiry] ${service} - ${name}`;

    if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending Inquiry...';
        btn.disabled = true;
    }

    let emailBody = `Dear MadCreative Team,\n\n` +
                    `I am writing to submit a project inquiry for your design services. Please find my inquiry details below:\n\n` +
                    `📌 PROJECT INQUIRY SUMMARY\n` +
                    `--------------------------------------------------\n` +
                    `• Client Name       : ${name}\n` +
                    `• Email Address     : ${email}\n` +
                    `• Service Category  : ${service}\n\n` +
                    `📝 PROJECT BRIEF:\n` +
                    `${message}\n\n` +
                    `📋 NEXT STEPS & REFERENCE UPLOAD\n` +
                    `--------------------------------------------------\n` +
                    `To submit reference images and complete your project brief, please access our official client order form:\n\n` +
                    `https://docs.google.com/forms/d/e/1FAIpQLSfwJibn93wOE4gofdXKWhG_KwuovZfAkb-6HLgo84yS7D3Q0w/viewform?usp=header\n\n` +
                    `We will review your submission and contact you regarding project timelines and payment arrangements.\n\n` +
                    `💬 DIRECT CONTACT CHANNELS\n` +
                    `--------------------------------------------------\n` +
                    `• WhatsApp : https://wa.me/6287834941522 (+62 878-3494-1522)\n` +
                    `• Telegram : https://t.me/monverloren (@monverloren)\n` +
                    `• Email    : studiomadex1@gmail.com\n\n` +
                    `Sincerely,\n` +
                    `${name}`;

    const isEmailJSConfigured = typeof emailjs !== 'undefined' && 
                                EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_PUBLIC_KEY' &&
                                EMAILJS_CONFIG.SERVICE_ID !== 'YOUR_SERVICE_ID' &&
                                EMAILJS_CONFIG.TEMPLATE_ID !== 'YOUR_TEMPLATE_ID';

    let emailSentSuccessfully = false;

    if (isEmailJSConfigured) {
        const payload = {
            to_name: name,
            to_email: email,
            email: email,
            user_email: email,
            client_email: email,
            from_name: name,
            reply_to: email,
            service_name: service,
            google_form_url: 'https://docs.google.com/forms/d/e/1FAIpQLSfwJibn93wOE4gofdXKWhG_KwuovZfAkb-6HLgo84yS7D3Q0w/viewform?usp=header',
            message: message,
            email_body: emailBody
        };
        try {
            const res = await emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, payload);
            if (res.status === 200 || res.text === 'OK') {
                emailSentSuccessfully = true;
                console.log('EmailJS Direct Inquiry Sent Successfully!', res);
            }
        } catch (err) {
            console.error('EmailJS Form Notice 1:', err);
            try {
                const res2 = await emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.SERVICE_ID, payload);
                if (res2.status === 200 || res2.text === 'OK') {
                    emailSentSuccessfully = true;
                    console.log('EmailJS Direct Inquiry Sent via Fallback Template ID!');
                }
            } catch (err2) {
                console.error('EmailJS Form Notice 2:', err2);
            }
        }
    }

    if (!emailSentSuccessfully) {
        // Fallback: Open Gmail / mailto URL if EmailJS failed or is not configured
        const encodedSubject = encodeURIComponent(subject);
        const encodedBody = encodeURIComponent(emailBody);
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipientEmail}&su=${encodedSubject}&body=${encodedBody}`;
        const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
        if (isMobile) {
            window.location.href = `mailto:${recipientEmail}?subject=${encodedSubject}&body=${encodedBody}`;
        } else {
            const win = window.open(gmailUrl, '_blank');
            if (!win || win.closed || typeof win.closed === 'undefined') {
                window.location.href = `mailto:${recipientEmail}?subject=${encodedSubject}&body=${encodedBody}`;
            }
        }
    }

    setTimeout(() => {
        if (btn) {
            btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Inquiry Sent Successfully!';
            setTimeout(() => {
                btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Project Inquiry';
                btn.disabled = false;
            }, 3000);
        }

        if (toast) {
            const toastHeading = toast.querySelector('h4');
            const toastPara = toast.querySelector('p');

            if (toastHeading) toastHeading.innerText = "Inquiry Sent Successfully!";
            if (toastPara) toastPara.innerHTML = `Thank you ${name}! Confirmation & Google Form link sent to <strong>${email}</strong>.<br><a href="https://docs.google.com/forms/d/e/1FAIpQLSfwJibn93wOE4gofdXKWhG_KwuovZfAkb-6HLgo84yS7D3Q0w/viewform?usp=header" target="_blank" style="color:#34c759;font-weight:700;text-decoration:underline;">👉 Click Here to Open Google Form & Upload Photos</a>`;

            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 7000);
        }

        document.getElementById('contactForm').reset();
    }, 400);
}

/* --------------------------------------------------------------------------
   10. BACK TO TOP BUTTON
   -------------------------------------------------------------------------- */
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.pointerEvents = 'auto';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.pointerEvents = 'none';
        }
    }, { passive: true });
}

/* --------------------------------------------------------------------------
   11. DYNAMIC TYPEWRITER TEXT SWITCHER
   -------------------------------------------------------------------------- */
function initTypewriter() {
    const typedElem = document.getElementById('typedText');
    if (!typedElem) return;

    const words = [
        "Vector Precision",
        "Vehicle Artwork",
        "Brand Identity",
        "Social Media Kits",
        "Pet Vector Art",
        "Book Cover Designs"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            typedElem.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedElem.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2200; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 400; // Pause before new word
        }

        setTimeout(type, typeSpeed);
    }
    type();
}

/* --------------------------------------------------------------------------
   12. INTERSECTION OBSERVER SCROLL REVEAL
   -------------------------------------------------------------------------- */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('[data-reveal]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('is-visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(elem => observer.observe(elem));
}

/* --------------------------------------------------------------------------
   13. PAWPOWA AUTO-SCROLL CAROUSEL
   -------------------------------------------------------------------------- */
function initAutoCarousel() {
    const track = document.getElementById('pawpowaTrack');
    if (!track) return;

    let isHovered = false;
    track.addEventListener('mouseenter', () => isHovered = true);
    track.addEventListener('mouseleave', () => isHovered = false);

    setInterval(() => {
        if (!isHovered) {
            if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {
                track.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                track.scrollBy({ left: 240, behavior: 'smooth' });
            }
        }
    }, 3000);
}
