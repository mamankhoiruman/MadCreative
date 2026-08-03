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
    initRefImagesDragDrop();
    initPaymentScreenshotDragDrop();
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
let pkgReferenceFiles = [];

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

function resetRefImages() {
    pkgReferenceFiles = [];
    const input = document.getElementById('pkgRefImagesInput');
    if (input) input.value = '';

    const badge = document.getElementById('refImagesBadge');
    if (badge) badge.innerText = '0 / 10 images';

    const placeholder = document.getElementById('refImagesPlaceholder');
    const grid = document.getElementById('refImagesPreviewGrid');
    const errorBox = document.getElementById('refImagesErrorBox');

    if (placeholder) placeholder.style.display = 'block';
    if (grid) {
        grid.style.display = 'none';
        grid.innerHTML = '';
    }
    if (errorBox) errorBox.style.display = 'none';
}

function handleRefImagesSelect(input) {
    if (input.files && input.files.length > 0) {
        addRefFiles(Array.from(input.files));
    }
}

function addRefFiles(files) {
    const errorBox = document.getElementById('refImagesErrorBox');
    const errorMsg = document.getElementById('refImagesErrorMsg');
    if (errorBox) errorBox.style.display = 'none';

    const imageFiles = files.filter(f => f.type.startsWith('image/'));

    if (imageFiles.length === 0) return;

    if (pkgReferenceFiles.length + imageFiles.length > 10) {
        if (errorBox && errorMsg) {
            errorMsg.innerText = 'Maximum 10 reference images allowed. Additional images ignored.';
            errorBox.style.display = 'flex';
        }
    }

    const availableSlots = 10 - pkgReferenceFiles.length;
    const filesToAdd = imageFiles.slice(0, availableSlots);

    pkgReferenceFiles = pkgReferenceFiles.concat(filesToAdd);
    renderRefImagesPreviews();
}

function removeRefImage(index, e) {
    if (e) e.stopPropagation();
    pkgReferenceFiles.splice(index, 1);

    const errorBox = document.getElementById('refImagesErrorBox');
    if (errorBox) errorBox.style.display = 'none';

    renderRefImagesPreviews();
}

function renderRefImagesPreviews() {
    const placeholder = document.getElementById('refImagesPlaceholder');
    const grid = document.getElementById('refImagesPreviewGrid');
    const badge = document.getElementById('refImagesBadge');

    if (badge) badge.innerText = `${pkgReferenceFiles.length} / 10 images`;

    if (pkgReferenceFiles.length === 0) {
        if (placeholder) placeholder.style.display = 'block';
        if (grid) {
            grid.style.display = 'none';
            grid.innerHTML = '';
        }
        return;
    }

    if (placeholder) placeholder.style.display = 'none';
    if (grid) {
        grid.style.display = 'grid';
        grid.innerHTML = '';

        pkgReferenceFiles.forEach((file, index) => {
            const card = document.createElement('div');
            card.className = 'ref-preview-card';
            card.onclick = (e) => e.stopPropagation();

            const img = document.createElement('img');
            img.alt = file.name;
            const reader = new FileReader();
            reader.onload = (e) => { img.src = e.target.result; };
            reader.readAsDataURL(file);

            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.className = 'ref-remove-btn';
            removeBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
            removeBtn.title = 'Remove Image';
            removeBtn.onclick = (e) => removeRefImage(index, e);

            card.appendChild(img);
            card.appendChild(removeBtn);
            grid.appendChild(card);
        });

        if (pkgReferenceFiles.length < 10) {
            const addBtn = document.createElement('div');
            addBtn.className = 'ref-upload-add-btn';
            addBtn.title = 'Add More Images';
            addBtn.onclick = (e) => {
                e.stopPropagation();
                document.getElementById('pkgRefImagesInput').click();
            };
            addBtn.innerHTML = '<i class="fa-solid fa-plus"></i><span>Add</span>';
            grid.appendChild(addBtn);
        }
    }
}

function initRefImagesDragDrop() {
    const dropBox = document.getElementById('refImagesUploadBox');
    if (!dropBox) return;

    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropBox.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
        }, false);
    });

    ['dragenter', 'dragover'].forEach(eventName => {
        dropBox.addEventListener(eventName, () => {
            dropBox.classList.add('drag-over');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropBox.addEventListener(eventName, () => {
            dropBox.classList.remove('drag-over');
        }, false);
    });

    dropBox.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        if (dt && dt.files && dt.files.length > 0) {
            addRefFiles(Array.from(dt.files));
        }
    }, false);
}

function initPaymentScreenshotDragDrop() {
    const dropBox = document.getElementById('paymentScreenshotUploadBox');
    if (!dropBox) return;

    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropBox.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
        }, false);
    });

    ['dragenter', 'dragover'].forEach(eventName => {
        dropBox.addEventListener(eventName, () => {
            dropBox.classList.add('drag-over');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropBox.addEventListener(eventName, () => {
            dropBox.classList.remove('drag-over');
        }, false);
    });

    dropBox.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        if (dt && dt.files && dt.files[0]) {
            const input = document.getElementById('paymentScreenshotInput');
            if (input) {
                const dataTransfer = new DataTransfer();
                dataTransfer.items.add(dt.files[0]);
                input.files = dataTransfer.files;
                handlePaymentScreenshotPreview(input);
            }
        }
    }, false);
}

function getCategoryFromPackage(pkgName) {
    if (!pkgName) return "Vector Illustration";
    const lower = pkgName.toLowerCase();
    if (lower.includes("human") || lower.includes("portrait pack")) return "Human Portrait";
    if (lower.includes("pet") || lower.includes("pawpowa")) return "Pet Portrait";
    if (lower.includes("vehicle") || lower.includes("car")) return "Vehicle Portrait";
    if (lower.includes("book") || lower.includes("novel") || lower.includes("cover")) return "Book Cover & Packaging";
    if (lower.includes("social") || lower.includes("brand") || lower.includes("kit")) return "Brand Identity & Logo";
    if (lower.includes("illustration")) return "Commercial Illustration";
    return "Vector Illustration";
}

function openPackageModal(packageName, price, categoryName) {
    activePackageName = packageName || "Brand Identity Starter";
    activePackagePrice = price || "$75 USD";
    activeCategoryName = categoryName || getCategoryFromPackage(activePackageName);

    currentOrderData = {
        orderId: '',
        packageName: activePackageName,
        packagePrice: activePackagePrice,
        category: activeCategoryName,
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

    // Reset reference images
    resetRefImages();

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

    if (!currentOrderData.orderId) {
        currentOrderData.orderId = generateOrderId();
    }

    currentOrderData.clientName = name;
    currentOrderData.clientEmail = email;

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

async function handleIvePaidClick() {
    const googleFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSfwJibn93wOE4gofdXKWhG_KwuovZfAkb-6HLgo84yS7D3Q0w/viewform?usp=header';

    currentOrderData.submittedAt = new Date().toISOString();
    currentOrderData.status = 'Payment Under Review';
    const categoryName = currentOrderData.category || getCategoryFromPackage(currentOrderData.packageName);

    // 1. Open Google Form in a new tab immediately
    try {
        window.open(googleFormUrl, '_blank');
    } catch (e) {
        console.warn('Google Form window open notice:', e);
    }

    // 2. Dispatch EmailJS Confirmation Email to Customer
    const customerSubject = `Order Received - ${currentOrderData.orderId} | Next Step: Complete Order Form`;
    const customerBody = `Hello ${currentOrderData.clientName},\n\nThank you for choosing MadCreative! Your order has been initiated successfully.\n\n📋 ORDER SUMMARY:\n-----------------------------------------\n• Order ID       : ${currentOrderData.orderId}\n• Category       : ${categoryName}\n• Selected Package: ${currentOrderData.packageName}\n• Price          : ${currentOrderData.packagePrice}\n\n👉 NEXT STEP: SUBMIT YOUR BRIEF & REFERENCE IMAGES\nPlease complete our official client form to upload your reference photos, project brief, and payment screenshot:\n\n📋 CLICK HERE TO FILL OUT YOUR ORDER FORM:\n${googleFormUrl}\n\nOnce you submit the form, our team will verify your payment and begin production shortly.\n\n💬 DIRECT CONTACT CHANNELS:\n-----------------------------------------\n• WhatsApp: https://wa.me/6287834941522 (+62 878-3494-1522)\n• Email   : studiomadex1@gmail.com\n\nBest regards,\nMadCreative Studio Team`;

    const customerEmailParams = {
        to_email: currentOrderData.clientEmail,
        user_email: currentOrderData.clientEmail,
        customer_email: currentOrderData.clientEmail,
        recipient: currentOrderData.clientEmail,
        reply_to: 'studiomadex1@gmail.com',
        from_name: 'MadCreative Studio',
        customer_name: currentOrderData.clientName,
        order_id: currentOrderData.orderId,
        category: categoryName,
        package: currentOrderData.packageName,
        price: currentOrderData.packagePrice,
        google_form_url: googleFormUrl,
        subject: customerSubject,
        message: customerBody,
        body: customerBody
    };

    if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
        try {
            await emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, customerEmailParams);
        } catch (e) {
            console.warn('EmailJS customer dispatch notice:', e);
        }
    }

    // 3. Save Order to localStorage
    try {
        let existingOrders = JSON.parse(localStorage.getItem('madcreative_orders') || '[]');
        existingOrders.unshift(currentOrderData);
        localStorage.setItem('madcreative_orders', JSON.stringify(existingOrders));
    } catch (err) {
        console.error('LocalStorage order save error:', err);
    }

    // 4. Update Step 4 UI and navigate directly to Step 4
    const finalOrderIdElem = document.getElementById('finalOrderId');
    if (finalOrderIdElem) finalOrderIdElem.innerText = currentOrderData.orderId;

    const finalEmailElem = document.getElementById('finalCustomerEmail');
    if (finalEmailElem) finalEmailElem.innerText = currentOrderData.clientEmail;

    goToOrderStep(4);
}

async function uploadFileToHost(file) {
    if (!file) return null;
    
    // Provider 1: ImgBB Public API
    try {
        const formData = new FormData();
        formData.append('image', file);
        const res = await fetch('https://api.imgbb.com/1/upload?key=6d70057374e21a221f7c030d9522108d', {
            method: 'POST',
            body: formData
        });
        const data = await res.json();
        if (data && data.success && data.data && (data.data.display_url || data.data.url)) {
            return data.data.display_url || data.data.url;
        }
    } catch (err) {
        console.warn('ImgBB upload notice:', err);
    }

    // Provider 2: FreeImage.host API
    try {
        const formData2 = new FormData();
        formData2.append('source', file);
        formData2.append('key', '6d70057374e21a221f7c030d9522108d');
        formData2.append('action', 'upload');
        formData2.append('format', 'json');
        const res2 = await fetch('https://freeimage.host/api/1/upload', {
            method: 'POST',
            body: formData2
        });
        const data2 = await res2.json();
        if (data2 && data2.image && data2.image.url) {
            return data2.image.url;
        }
    } catch (err2) {
        console.warn('FreeImage upload notice:', err2);
    }

    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
    });
}

async function handlePaymentConfirmationSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('submitPaymentConfirmBtn');
    const backBtn = document.getElementById('backPaymentConfirmBtn');
    const errorBox = document.getElementById('paymentConfirmErrorBox');
    const errorMsg = document.getElementById('paymentConfirmErrorMsg');

    const progressContainer = document.getElementById('paymentUploadProgressContainer');
    const progressBar = document.getElementById('uploadProgressBar');
    const percentageText = document.getElementById('uploadProgressPercentageText');
    const statusText = document.getElementById('uploadProgressStatusText');

    if (errorBox) errorBox.style.display = 'none';

    const senderName = document.getElementById('confirmSenderName') ? document.getElementById('confirmSenderName').value.trim() : currentOrderData.clientName;
    const paymentMethod = document.getElementById('confirmPaymentMethod') ? document.getElementById('confirmPaymentMethod').value : currentOrderData.selectedPaymentMethod;
    const amountPaid = document.getElementById('confirmAmountPaid') ? document.getElementById('confirmAmountPaid').value.trim() : currentOrderData.packagePrice;

    currentOrderData.senderName = senderName;
    currentOrderData.selectedPaymentMethod = paymentMethod;
    currentOrderData.amountPaid = amountPaid;
    currentOrderData.submittedAt = new Date().toISOString();
    const formattedDate = new Date().toLocaleString();

    if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting Order...';
        btn.disabled = true;
    }
    if (backBtn) backBtn.disabled = true;

    if (progressContainer && progressBar) {
        progressContainer.style.display = 'block';
        progressBar.style.width = '20%';
        if (percentageText) percentageText.innerText = '20%';
        if (statusText) statusText.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Uploading payment proof image...';
    }

    let progressInterval = setInterval(() => {
        if (progressBar) {
            let currentWidth = parseFloat(progressBar.style.width) || 20;
            if (currentWidth < 90) {
                let newWidth = currentWidth + Math.random() * 15;
                if (newWidth > 90) newWidth = 90;
                progressBar.style.width = newWidth.toFixed(0) + '%';
                if (percentageText) percentageText.innerText = newWidth.toFixed(0) + '%';
            }
        }
    }, 200);

    let isSuccess = false;
    let failureReason = '';

    try {
        const categoryName = currentOrderData.category || getCategoryFromPackage(currentOrderData.packageName);

        // Upload & Build Payment Screenshot Download Link
        let screenshotText = 'No payment screenshot attached.';
        let rawScreenshotUrl = '';
        if (paymentScreenshotObject) {
            let sizeStr = paymentScreenshotObject.size < 1024 * 1024 ? (paymentScreenshotObject.size / 1024).toFixed(1) + ' KB' : (paymentScreenshotObject.size / (1024 * 1024)).toFixed(2) + ' MB';
            const screenshotUrl = await uploadFileToHost(paymentScreenshotObject);
            rawScreenshotUrl = screenshotUrl || '';
            if (screenshotUrl) {
                screenshotText = `📄 ${paymentScreenshotObject.name} (${sizeStr})\n   🔗 View / Download Image: ${screenshotUrl}`;
            } else {
                screenshotText = `📄 ${paymentScreenshotObject.name} (${sizeStr})`;
            }
        }

        // Email #1 Parameters (New Order to Owner studiomadex1@gmail.com)
        const ownerSubject = `[${categoryName}] New Order - ${currentOrderData.orderId}`;
        const ownerBody = `NEW ORDER RECEIVED\n-----------------------------------------\nOrder ID: ${currentOrderData.orderId}\nSubmission Time: ${formattedDate}\n\nCUSTOMER DETAILS\n-----------------------------------------\nName: ${currentOrderData.clientName}\nEmail: ${currentOrderData.clientEmail}\n\nORDER DETAILS\n-----------------------------------------\nCategory: ${categoryName}\nSelected Package: ${currentOrderData.packageName}\nPackage Price: ${currentOrderData.packagePrice}\n\nPAYMENT DETAILS\n-----------------------------------------\nMethod: ${currentOrderData.selectedPaymentMethod}\nAmount Paid: ${currentOrderData.amountPaid}\n\nPAYMENT PROOF SCREENSHOT\n-----------------------------------------\n${screenshotText}`;

        const ownerEmailParams = {
            to_email: 'studiomadex1@gmail.com',
            user_email: 'studiomadex1@gmail.com',
            owner_email: 'studiomadex1@gmail.com',
            customer_email: 'studiomadex1@gmail.com',
            recipient: 'studiomadex1@gmail.com',
            reply_to: currentOrderData.clientEmail,
            from_name: currentOrderData.clientName,
            from_email: currentOrderData.clientEmail,
            subject: ownerSubject,
            order_id: currentOrderData.orderId,
            category: categoryName,
            package: currentOrderData.packageName,
            price: currentOrderData.packagePrice,
            customer_name: currentOrderData.clientName,
            client_email: currentOrderData.clientEmail,
            payment_method: currentOrderData.selectedPaymentMethod,
            amount_paid: currentOrderData.amountPaid,
            amount: currentOrderData.amountPaid,
            payment_screenshot: screenshotText,
            submission_date: formattedDate,
            date_time: formattedDate,
            message: ownerBody,
            body: ownerBody
        };

        // Email #2 Parameters (Customer Confirmation Auto-Reply with Google Form Link)
        const googleFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSfwJibn93wOE4gofdXKWhG_KwuovZfAkb-6HLgo84yS7D3Q0w/viewform?usp=header';
        const customerSubject = `Order Received - ${currentOrderData.orderId} | Next Step: Submit Brief & Reference Images`;
        const customerBody = `Hello ${currentOrderData.clientName},\n\nThank you for choosing MadCreative! Your order and payment confirmation have been received successfully.\n\n📋 ORDER SUMMARY:\n-----------------------------------------\n• Order ID       : ${currentOrderData.orderId}\n• Category       : ${categoryName}\n• Selected Package: ${currentOrderData.packageName}\n• Price          : ${currentOrderData.packagePrice}\n\n👉 NEXT STEP: SUBMIT YOUR BRIEF & REFERENCE IMAGES\nPlease complete our official client form to upload your reference photos and project details:\n\n📋 CLICK HERE TO FILL OUT YOUR ORDER FORM:\n${googleFormUrl}\n\nOnce you submit the form, our team will review your requirements and begin production shortly.\n\n💬 DIRECT CONTACT CHANNELS:\n-----------------------------------------\n• WhatsApp: https://wa.me/6287834941522 (+62 878-3494-1522)\n• Email   : studiomadex1@gmail.com\n\nBest regards,\nMadCreative Studio Team`;

        const customerEmailParams = {
            to_email: currentOrderData.clientEmail,
            user_email: currentOrderData.clientEmail,
            customer_email: currentOrderData.clientEmail,
            recipient: currentOrderData.clientEmail,
            reply_to: 'studiomadex1@gmail.com',
            from_name: 'MadCreative Studio',
            customer_name: currentOrderData.clientName,
            order_id: currentOrderData.orderId,
            category: categoryName,
            package: currentOrderData.packageName,
            price: currentOrderData.packagePrice,
            google_form_url: googleFormUrl,
            subject: customerSubject,
            message: customerBody,
            body: customerBody
        };

        if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
            // 1. Dispatch Email #1 to Owner (studiomadex1@gmail.com)
            try {
                const ownerRes = await emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, ownerEmailParams);
                console.log('Owner EmailJS Success:', ownerRes);
            } catch (e1) {
                console.error('Owner EmailJS Error:', e1);
            }

            await new Promise(r => setTimeout(r, 500));

            // 2. Dispatch Email #2 to Customer Confirmation
            try {
                const customerRes = await emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, customerEmailParams);
                console.log('Customer EmailJS Success:', customerRes);
            } catch (e2) {
                console.error('Customer EmailJS Error:', e2);
            }

            isSuccess = true;
        } else {
            // Static environment fallback (Direct GitHub Pages Client-side simulation)
            console.log('Static mode simulated submission:', { ownerEmailParams, customerEmailParams });
            isSuccess = true;
        }
    } catch (err) {
        console.error('Submission error:', err);
        failureReason = 'An error occurred while dispatching confirmation email.';
    }

    clearInterval(progressInterval);

    if (!isSuccess) {
        if (progressContainer) progressContainer.style.display = 'none';
        if (btn) {
            btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Submit Payment Confirmation';
            btn.disabled = false;
        }
        if (backBtn) backBtn.disabled = false;
        if (errorBox && errorMsg) {
            errorMsg.innerText = failureReason + ' (Your inputs have been preserved. Please check your network connection).';
            errorBox.style.display = 'flex';
        }
        return;
    }

    if (progressBar) progressBar.style.width = '100%';
    if (percentageText) percentageText.innerText = '100%';
    if (statusText) statusText.innerHTML = '<i class="fa-solid fa-check"></i> Complete!';

    // Save order data to localStorage on success
    try {
        let existingOrders = JSON.parse(localStorage.getItem('madcreative_orders') || '[]');
        existingOrders.unshift(currentOrderData);
        localStorage.setItem('madcreative_orders', JSON.stringify(existingOrders));
    } catch (err) {
        console.error('LocalStorage order save error:', err);
    }

    setTimeout(() => {
        if (progressContainer) progressContainer.style.display = 'none';
        if (btn) {
            btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Submit Payment Confirmation';
            btn.disabled = false;
        }
        if (backBtn) backBtn.disabled = false;

        const finalOrderIdElem = document.getElementById('finalOrderId');
        if (finalOrderIdElem) finalOrderIdElem.innerText = currentOrderData.orderId;

        const finalEmailElem = document.getElementById('finalCustomerEmail');
        if (finalEmailElem) finalEmailElem.innerText = currentOrderData.clientEmail;

        goToOrderStep(4);
    }, 450);
}

/* --------------------------------------------------------------------------
   DATABASE-FREE TRACK ORDER STATUS SYSTEM
   -------------------------------------------------------------------------- */
function openTrackOrderModal() {
    const modal = document.getElementById('trackOrderModal');
    if (!modal) return;

    // Reset input with current order ID or empty
    const input = document.getElementById('trackOrderIdInput');
    if (input) {
        input.value = currentOrderData.orderId || '';
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    handleTrackOrderSearch();
}

function closeTrackOrderModal() {
    const modal = document.getElementById('trackOrderModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function handleTrackOrderSearch() {
    const input = document.getElementById('trackOrderIdInput');
    const container = document.getElementById('trackOrderResults');
    if (!container) return;

    const query = input ? input.value.trim().toUpperCase() : '';

    let existingOrders = [];
    try {
        existingOrders = JSON.parse(localStorage.getItem('madcreative_orders') || '[]');
    } catch (e) {}

    let matchedOrder = null;
    if (query) {
        matchedOrder = existingOrders.find(o => o.orderId && o.orderId.toUpperCase() === query);
    } else if (currentOrderData && currentOrderData.orderId) {
        matchedOrder = currentOrderData;
    } else if (existingOrders.length > 0) {
        matchedOrder = existingOrders[0];
    }

    if (matchedOrder) {
        const waText = encodeURIComponent(`Halo MadCreative, saya ingin menanyakan status pesanan saya [${matchedOrder.orderId}].`);
        const waUrl = `https://wa.me/6287834941522?text=${waText}`;

        container.innerHTML = `
            <div class="track-order-card">
                <div class="status-card-row">
                    <span>Order ID:</span>
                    <strong class="order-id-highlight">${matchedOrder.orderId}</strong>
                </div>
                <div class="status-card-row">
                    <span>Selected Package:</span>
                    <strong>${matchedOrder.packageName || 'Custom Package'}</strong>
                </div>
                <div class="status-card-row">
                    <span>Category:</span>
                    <strong>${matchedOrder.category || 'Vector Design'}</strong>
                </div>
                <div class="status-card-row">
                    <span>Current Status:</span>
                    <span class="status-badge status-review">
                        <i class="fa-solid fa-shield-halved"></i> ${matchedOrder.status || 'Payment Under Review'}
                    </span>
                </div>
                <div class="status-card-row">
                    <span>Estimated Response:</span>
                    <strong class="response-highlight"><i class="fa-solid fa-clock"></i> Within 24 Hours</strong>
                </div>
                <a href="${waUrl}" target="_blank" class="track-wa-btn">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>Tanyakan Status via WhatsApp</span>
                </a>
            </div>
        `;
    } else if (query) {
        const waText = encodeURIComponent(`Halo MadCreative, saya ingin menanyakan status pesanan saya [${query}].`);
        const waUrl = `https://wa.me/6287834941522?text=${waText}`;

        container.innerHTML = `
            <div class="track-order-card" style="text-align: center;">
                <i class="fa-solid fa-circle-info" style="font-size: 2rem; color: var(--primary); margin-bottom: 8px;"></i>
                <h4 style="color: var(--text-primary); margin-bottom: 4px;">Order ${query} Recorded</h4>
                <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 10px;">Your order is being processed by MadCreative Studio. Click below to get a real-time status update via WhatsApp.</p>
                <a href="${waUrl}" target="_blank" class="track-wa-btn">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>Tanyakan Status ${query} via WhatsApp</span>
                </a>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="track-order-card" style="text-align: center;">
                <p style="font-size: 0.85rem; color: var(--text-secondary);">No active orders found in local history. Please enter your Order ID above.</p>
            </div>
        `;
    }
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
                    `I am writing to submit a project inquiry for your design services:\n\n` +
                    `📌 PROJECT INQUIRY SUMMARY\n` +
                    `--------------------------------------------------\n` +
                    `• Client Name       : ${name}\n` +
                    `• Email Address     : ${email}\n` +
                    `• Service Category  : ${service}\n\n` +
                    `📝 PROJECT BRIEF:\n` +
                    `${message}\n\n` +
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
            to_email: recipientEmail,
            user_email: email,
            customer_email: email,
            client_email: email,
            from_name: name,
            reply_to: email,
            service_name: service,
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
            if (toastPara) toastPara.innerHTML = `Thank you ${name}! Your inquiry has been sent to <strong>studiomadex1@gmail.com</strong>. We will get back to you within 24 hours.`;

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

/* --------------------------------------------------------------------------
   14. AUTOMATIC STEP 4 REDIRECT AFTER GOOGLE FORM SUBMISSION
   -------------------------------------------------------------------------- */
function checkUrlStepRedirect() {
    const urlParams = new URLSearchParams(window.location.search);
    const orderIdParam = urlParams.get('order_id') || urlParams.get('orderId');
    const stepParam = urlParams.get('step');

    if (orderIdParam || stepParam === '4') {
        let existingOrders = [];
        try {
            existingOrders = JSON.parse(localStorage.getItem('madcreative_orders') || '[]');
        } catch (e) {}

        let matched = existingOrders.find(o => o.orderId && o.orderId.toUpperCase() === (orderIdParam || '').toUpperCase());
        if (matched) {
            currentOrderData = matched;
        } else if (orderIdParam) {
            currentOrderData.orderId = orderIdParam.toUpperCase();
        }

        const finalOrderIdElem = document.getElementById('finalOrderId');
        if (finalOrderIdElem && currentOrderData.orderId) finalOrderIdElem.innerText = currentOrderData.orderId;

        const finalEmailElem = document.getElementById('finalCustomerEmail');
        if (finalEmailElem && currentOrderData.clientEmail) finalEmailElem.innerText = currentOrderData.clientEmail;

        const modal = document.getElementById('packageModal');
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            goToOrderStep(4);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    checkUrlStepRedirect();
});
