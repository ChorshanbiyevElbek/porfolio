// DOM Elements
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links li a');
const sections = document.querySelectorAll('section');

// --- Lock Intro Sequence ---
const runIntroSequence = () => {
    const terminal = document.getElementById('intro-terminal');
    const appWrapper = document.getElementById('app-wrapper');
    const lockIcon = document.getElementById('intro-lock');
    const lockText = document.getElementById('intro-lock-text');

    if (sessionStorage.getItem('introPlayed')) {
        terminal.style.display = 'none';
        appWrapper.style.opacity = '1';
        appWrapper.style.pointerEvents = 'all';
        document.body.classList.remove('locked');
        initMainApp();
        return;
    }

    // 1. Swap icon and text after 1 second (Unlock Effect)
    setTimeout(() => {
        if (lockIcon) {
            lockIcon.classList.remove('fa-lock');
            lockIcon.classList.add('fa-lock-open');
            lockIcon.parentElement.classList.add('unlocked');
        }
        if (lockText) {
            lockText.textContent = "ACCESS GRANTED";
            lockText.style.color = "var(--accent-secondary)";
        }
    }, 1000);

    // 2. Fade out and remove after 2 seconds total
    setTimeout(() => {
        terminal.style.opacity = '0';
        setTimeout(() => {
            terminal.style.display = 'none';
            appWrapper.style.opacity = '1';
            appWrapper.style.pointerEvents = 'all';
            document.body.classList.remove('locked');
            sessionStorage.setItem('introPlayed', 'true');
            initMainApp();
        }, 500);
    }, 2000);
};

// --- Multi-Language Support ---
const initLanguageSwitcher = () => {
    const langSelect = document.getElementById('lang-select');

    // Default to EN or saved preference
    const savedLang = localStorage.getItem('siteLang') || 'en';
    langSelect.value = savedLang;
    applyTranslation(savedLang);

    langSelect.addEventListener('change', (e) => {
        const lang = e.target.value;
        localStorage.setItem('siteLang', lang);
        applyTranslation(lang);
    });
};

const applyTranslation = (lang) => {
    if (!translations || !translations[lang]) return;

    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            // Check if element contains icon, if so keep the icon
            if (el.querySelector('i')) {
                const i = el.querySelector('i').outerHTML;
                el.innerHTML = i + ' ' + translations[lang][key];
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });

    // Handle Title based on language
    if (lang === 'uz') document.title = "Elbek Chorshanbiyev - Kiberxavfsizlik Portfoliosi";
    else if (lang === 'ru') document.title = "Элбек Чоршанбиев - Портфолио";
    else document.title = "Elbek Chorshanbiyev - Cybersecurity Portfolio";

    // Re-init Typewriter with translated Hero Title String
    let heroStr = translations[lang]['hero_desc']; // We mapped hero title to desc in translations actually but for typewriter let's define it manually here
    let titles = [];
    if (lang === 'uz') titles = "Kiberxavfsizlik Muhandisi | AI Muhandisi | Frontend Dasturchi";
    else if (lang === 'ru') titles = "Инженер кибербезопасности | AI Инженер | Frontend Разработчик";
    else titles = "Cybersecurity Engineer | AI Engineer | Frontend Developer";

    runTypewriter(titles);
};

// --- Typewriter Hero Logic ---
let typewriterInterval;
const runTypewriter = (text) => {
    const textElement = document.querySelector('.typewriter-hero');
    if (!textElement) return;

    // Clear existing
    clearInterval(typewriterInterval);
    textElement.textContent = '';

    let i = 0;
    typewriterInterval = setInterval(() => {
        if (i < text.length) {
            textElement.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typewriterInterval);
        }
    }, 50);
};

// --- Certificate Modal Logic ---
const modal = document.getElementById('cert-modal-overlay');
const modalImg = document.getElementById('modal-img');
const captionText = document.getElementById('modal-caption');
const closeModal = document.querySelector('.close-modal');

window.openCertModal = function (cardElement) {
    const img = cardElement.querySelector('.cert-img img');
    const title = cardElement.querySelector('.cert-info h4').textContent;

    modal.style.display = "block";
    modalImg.src = img.src;
    captionText.innerHTML = title;
}

if (closeModal) {
    closeModal.onclick = function () {
        modal.style.display = "none";
    }
}

// Close when clicking outside image
window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// --- Main App Interactions ---
const initMainApp = () => {
    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 30px -10px rgba(0, 0, 0, 0.5)';
            navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.85)';
        }
    });

    // Mobile Menu Toggle
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            if (navLinks.classList.contains('nav-active')) {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '80px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(10, 10, 10, 0.98)';
                navLinks.style.padding = '2rem 0';
                navLinks.style.boxShadow = '0 20px 30px -10px rgba(0, 0, 0, 0.5)';
                navLinks.style.textAlign = 'center';
                hamburger.innerHTML = '<i class="fas fa-times"></i>';
            } else {
                navLinks.style.display = 'none';
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    }

    // Close mobile menu on link click
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.classList.remove('nav-active');
                navLinks.style.display = 'none';
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });

    // Highlight Nav links on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinksItems.forEach(link => {
            link.style.color = 'var(--text-primary)';
            if (link.getAttribute('href').substring(1) === current) {
                link.style.color = 'var(--accent-primary)';
            }
        });
    });

    // Intersection Observer for Scroll Animations
    observeElements();
};

const observeElements = () => {
    const elementsToAnimate = [
        ...document.querySelectorAll('.section-header'),
        ...document.querySelectorAll('.about-text'),
        ...document.querySelectorAll('.skill-category'),
        ...document.querySelectorAll('.platform-list'),
        ...document.querySelectorAll('.ctf-highlight'),
        ...document.querySelectorAll('.project-card'),
        ...document.querySelectorAll('.cert-card'),
        ...document.querySelectorAll('.contact-item'),
        ...document.querySelectorAll('.resume-grid')
    ];

    elementsToAnimate.forEach(el => el.classList.add('fade-in'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    elementsToAnimate.forEach(element => observer.observe(element));
};

// Main Entry Point
document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitcher();
    runIntroSequence();
});
