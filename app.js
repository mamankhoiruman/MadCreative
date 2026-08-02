/* ==========================================================================
   MADCREATIVE PORTFOLIO - INTERACTIVE JAVASCRIPT LOGIC
   ========================================================================== */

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
   8. PRICING PACKAGE SELECTOR & MODAL POPUP SYSTEM
   -------------------------------------------------------------------------- */
let activePackageName = "Brand Identity Starter";
let activePackagePrice = "$75 USD";
let modalFileObject = null;

function openPackageModal(packageName, price) {
    activePackageName = packageName;
    activePackagePrice = price;

    const modal = document.getElementById('packageModal');
    const titleElem = document.getElementById('modalPackageTitle');
    const priceElem = document.getElementById('modalPackagePrice');
    const serviceSelect = document.getElementById('formService');

    if (titleElem) titleElem.innerText = packageName;
    if (priceElem) priceElem.innerText = price;

    if (serviceSelect) {
        if (packageName.includes('Vector')) serviceSelect.value = 'Vehicle / Car Vector Art';
        else if (packageName.includes('Brand')) serviceSelect.value = 'Brand Identity & Logo';
        else if (packageName.includes('Social')) serviceSelect.value = 'Social Media Feed Kit';
    }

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

function handleModalFilePreview(input) {
    const box = document.getElementById('pkgFileUploadBox');
    const placeholder = document.getElementById('pkgUploadPlaceholder');
    const wrapper = document.getElementById('pkgImagePreviewWrapper');
    const imgPreview = document.getElementById('pkgImagePreview');
    const fileNameElem = document.getElementById('pkgPreviewFileName');
    const fileSizeElem = document.getElementById('pkgPreviewFileSize');

    if (input.files && input.files[0]) {
        const file = input.files[0];
        modalFileObject = file;

        const reader = new FileReader();
        reader.onload = function (e) {
            imgPreview.src = e.target.result;
            fileNameElem.innerText = file.name;

            let sizeStr = file.size < 1024 * 1024 ? (file.size / 1024).toFixed(1) + ' KB' : (file.size / (1024 * 1024)).toFixed(2) + ' MB';
            fileSizeElem.innerText = sizeStr;

            if (placeholder) placeholder.style.display = 'none';
            if (wrapper) wrapper.style.display = 'flex';
            if (box) box.classList.add('has-file');
        };
        reader.readAsDataURL(file);
    }
}

function removeModalUploadedFile(e) {
    if (e) e.stopPropagation();
    const input = document.getElementById('pkgFile');
    const box = document.getElementById('pkgFileUploadBox');
    const placeholder = document.getElementById('pkgUploadPlaceholder');
    const wrapper = document.getElementById('pkgImagePreviewWrapper');

    if (input) input.value = '';
    modalFileObject = null;

    if (placeholder) placeholder.style.display = 'block';
    if (wrapper) wrapper.style.display = 'none';
    if (box) box.classList.remove('has-file');
}

function readFileAsDataUrl(file) {
    return new Promise((resolve) => {
        if (!file) return resolve(null);
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
    });
}

function convertFileToPngBlob(file) {
    return new Promise((resolve) => {
        if (!file) return resolve(null);
        const img = new Image();
        const url = URL.createObjectURL(file);
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0);
            canvas.toBlob((blob) => {
                URL.revokeObjectURL(url);
                resolve(blob);
            }, 'image/png');
        };
        img.onerror = () => {
            URL.revokeObjectURL(url);
            resolve(null);
        };
        img.src = url;
    });
}

async function handlePackageModalSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('pkgSubmitBtn');
    const toast = document.getElementById('toast');

    const name = document.getElementById('pkgName') ? document.getElementById('pkgName').value.trim() : 'Client';
    const email = document.getElementById('pkgEmail') ? document.getElementById('pkgEmail').value.trim() : '';
    const pkgMsgElem = document.getElementById('pkgMessage');
    const message = pkgMsgElem ? pkgMsgElem.value.trim() : 'Package Inquiry from website popup.';

    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    const recipientEmail = "studiomadex1@gmail.com";
    const subject = `[Package Order] ${activePackageName} (${activePackagePrice}) - ${name}`;

    if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Opening Email App...';
        btn.disabled = true;
    }

    let fileDetailText = "";
    if (modalFileObject) {
        let sizeStr = modalFileObject.size < 1024 * 1024 ? (modalFileObject.size / 1024).toFixed(1) + ' KB' : (modalFileObject.size / (1024 * 1024)).toFixed(2) + ' MB';
        fileDetailText = `• Reference File: ${modalFileObject.name} (${sizeStr})\n`;
    }

    let emailBody = `Dear MadCreative Team,\n\n` +
                    `I am writing to inquire about ordering a design service package from your studio. Please find my order request details below:\n\n` +
                    `📌 CLIENT & ORDER SUMMARY\n` +
                    `--------------------------------------------------\n` +
                    `• Client Name       : ${name}\n` +
                    `• Email Address     : ${email}\n` +
                    `• Selected Package  : ${activePackageName} (${activePackagePrice})\n\n` +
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

    // Try Clipboard API (Desktop image copy / Mobile text fallback) safely
    if (modalFileObject && navigator.clipboard) {
        try {
            if (!isMobile && window.ClipboardItem) {
                const pngBlob = await convertFileToPngBlob(modalFileObject);
                if (pngBlob) {
                    const item = new ClipboardItem({ 'image/png': pngBlob });
                    await navigator.clipboard.write([item]);
                }
            } else if (navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(`Reference File: ${modalFileObject.name}`);
            }
        } catch (err) {
            console.log('Clipboard notice:', err);
        }
    }

    // Direct Formspree / API Background Submission
    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('subject', subject);
    formData.append('package', `${activePackageName} (${activePackagePrice})`);
    formData.append('message', message);
    if (modalFileObject) {
        formData.append('attachment', modalFileObject);
    }

    try {
        fetch(`https://formspree.io/f/${encodeURIComponent(recipientEmail)}`, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        }).catch(err => console.log('API Background Notice:', err));
    } catch (err) {
        console.log('API Form Notice:', err);
    }

    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(emailBody);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipientEmail}&su=${encodedSubject}&body=${encodedBody}`;
    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodedSubject}&body=${encodedBody}`;

    setTimeout(() => {
        if (isMobile) {
            window.location.href = mailtoUrl;
        } else {
            const win = window.open(gmailUrl, '_blank');
            if (!win || win.closed || typeof win.closed === 'undefined') {
                window.location.href = mailtoUrl;
            }
        }
        closePackageModal();

        if (btn) {
            btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Package Inquiry & Open Gmail';
            btn.disabled = false;
        }

        if (toast) {
            const toastHeading = toast.querySelector('h4');
            const toastPara = toast.querySelector('p');

            if (modalFileObject) {
                if (isMobile) {
                    if (toastHeading) toastHeading.innerText = "Order Sent & Photo Attached!";
                    if (toastPara) toastPara.innerText = `Photo '${modalFileObject.name}' sent directly via form & opening email app.`;
                } else {
                    if (toastHeading) toastHeading.innerText = "Order Sent & Photo Copied!";
                    if (toastPara) toastPara.innerText = `Gmail compose tab opened. Press Ctrl+V (Paste) in Gmail to attach '${modalFileObject.name}'!`;
                }
            } else {
                if (toastHeading) toastHeading.innerText = "Package Order Sent!";
                if (toastPara) toastPara.innerText = `Order for ${activePackageName} sent & opened in Gmail.`;
            }

            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 5000);
        }

        document.getElementById('packageModalForm').reset();
        removeModalUploadedFile();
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

    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    const recipientEmail = "studiomadex1@gmail.com";
    const subject = `[Project Inquiry] ${service} - ${name}`;

    if (btn) {
        btn.innerHTML = isMobile
            ? '<i class="fa-solid fa-spinner fa-spin"></i> Opening Email App...'
            : '<i class="fa-solid fa-spinner fa-spin"></i> Opening Gmail...';
        btn.disabled = true;
    }

    let fileDetailText = "";
    if (selectedFileObject) {
        let sizeStr = selectedFileObject.size < 1024 * 1024 ? (selectedFileObject.size / 1024).toFixed(1) + ' KB' : (selectedFileObject.size / (1024 * 1024)).toFixed(2) + ' MB';
        fileDetailText = `• Reference File: ${selectedFileObject.name} (${sizeStr})\n`;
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

    // Auto-copy reference image file to Clipboard (Desktop) / text fallback (Mobile)
    if (selectedFileObject && navigator.clipboard) {
        try {
            if (!isMobile && window.ClipboardItem) {
                const pngBlob = await convertFileToPngBlob(selectedFileObject);
                if (pngBlob) {
                    const item = new ClipboardItem({ 'image/png': pngBlob });
                    await navigator.clipboard.write([item]);
                }
            } else if (navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(`Reference File: ${selectedFileObject.name}`);
            }
        } catch (err) {
            console.log('Clipboard notice:', err);
        }
    }

    // Direct Formspree / API Background Submission
    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('service', service);
    formData.append('subject', subject);
    formData.append('message', message);
    if (selectedFileObject) {
        formData.append('attachment', selectedFileObject);
    }

    try {
        fetch(`https://formspree.io/f/${encodeURIComponent(recipientEmail)}`, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        }).catch(err => console.log('API Background Notice:', err));
    } catch (err) {
        console.log('API Form Notice:', err);
    }

    // Gmail Web Compose URL (Desktop)
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipientEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

    // Native Email App URL (Mobile)
    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

    setTimeout(() => {
        if (isMobile) {
            // Mobile: Open native email app directly
            window.location.href = mailtoUrl;
        } else {
            // Desktop: Open Gmail web compose
            const win = window.open(gmailUrl, '_blank');
            // If popup blocked, fallback to mailto
            if (!win || win.closed || typeof win.closed === 'undefined') {
                window.location.href = mailtoUrl;
            }
        }

        if (btn) {
            btn.innerHTML = '<i class="fa-solid fa-envelope-open-text"></i> Send & Open Gmail (studiomadex1@gmail.com)';
            btn.disabled = false;
        }

        // Show Toast Notification with clear instructions
        if (toast) {
            const toastHeading = toast.querySelector('h4');
            const toastPara = toast.querySelector('p');

            if (selectedFileObject) {
                if (isMobile) {
                    if (toastHeading) toastHeading.innerText = "Email App Opened & Photo Sent!";
                    if (toastPara) toastPara.innerText = `Photo '${selectedFileObject.name}' sent via form & opening email app to studiomadex1@gmail.com.`;
                } else {
                    if (toastHeading) toastHeading.innerText = "Gmail Opened & Photo Copied!";
                    if (toastPara) toastPara.innerText = `Gmail compose tab opened to studiomadex1@gmail.com. Press Ctrl+V (Paste) in Gmail to attach '${selectedFileObject.name}'!`;
                }
            } else {
                if (toastHeading) toastHeading.innerText = "Gmail Opened Automatically!";
                if (toastPara) toastPara.innerText = "Gmail compose window has opened in a new tab to studiomadex1@gmail.com with your project brief.";
            }

            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 8500);
        }

        // Reset form & file preview
        document.getElementById('contactForm').reset();
        removeUploadedFile();
    }, 500);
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
