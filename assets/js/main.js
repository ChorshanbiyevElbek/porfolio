/**
* Template Name: Personal (Enhanced)
* Features: Dark/Light mode, Multilingual (UZ/RU/EN), Improved UI & Animations
*/

(function() {
  "use strict";

  // =============================================
  // TRANSLATIONS
  // =============================================
  const translations = {
    en: {
      nav_home: "Home", nav_about: "About", nav_resume: "Resume",
      nav_services: "Services", nav_portfolio: "Portfolio", nav_contact: "Contact",
      hero_typed: "Android Developer,Kotlin Dev,Java Dev,Mobile Developer",
      footer_rights: "All Rights Reserved",
    },
    uz: {
      nav_home: "Bosh sahifa", nav_about: "Men haqimda", nav_resume: "Rezyume",
      nav_services: "Xizmatlar", nav_portfolio: "Portfolio", nav_contact: "Aloqa",
      hero_typed: "Android Developer,Kotlin Developer,Java Developer,Mobil Developer",
      footer_rights: "Barcha huquqlar himoyalangan",
    },
    ru: {
      nav_home: "Главная", nav_about: "Обо мне", nav_resume: "Резюме",
      nav_services: "Услуги", nav_portfolio: "Портфолио", nav_contact: "Контакты",
      hero_typed: "Android Разработчик,Kotlin Разработчик,Java Разработчик,Mobile Разработчик",
      footer_rights: "Все права защищены",
    }
  };

  let currentLang = localStorage.getItem('lang') || 'en';
  let typedInstance = null;

  function applyTranslations(lang) {
    const t = translations[lang];
    if (!t) return;

    const navMap = {
      'nav-home': t.nav_home, 'nav-about': t.nav_about, 'nav-resume': t.nav_resume,
      'nav-services': t.nav_services, 'nav-portfolio': t.nav_portfolio, 'nav-contact': t.nav_contact,
    };

    Object.entries(navMap).forEach(([id, text]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    });

    document.querySelectorAll('.footer-rights-text').forEach(el => el.textContent = t.footer_rights);

    // Update typed.js
    const selectTyped = document.querySelector('.typed');
    if (selectTyped && t.hero_typed) {
      if (typedInstance) { typedInstance.destroy(); }
      typedInstance = new Typed('.typed', {
        strings: t.hero_typed.split(','),
        loop: true, typeSpeed: 100, backSpeed: 50, backDelay: 2000
      });
    }

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);
    currentLang = lang;
  }

  // =============================================
  // DARK / LIGHT MODE
  // =============================================
  function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);
  }

  function applyTheme(theme) {
    const body = document.body;
    if (theme === 'light') {
      body.classList.add('light-mode');
      body.classList.remove('dark-mode');
    } else {
      body.classList.remove('light-mode');
      body.classList.add('dark-mode');
    }
    localStorage.setItem('theme', theme);

    // Update icon
    const icon = document.querySelector('.theme-toggle i');
    if (icon) {
      icon.className = theme === 'light' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    }
  }

  function toggleTheme() {
    const current = localStorage.getItem('theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  // =============================================
  // INJECT HEADER CONTROLS
  // =============================================
  function injectHeaderControls() {
    const header = document.querySelector('.header .container-fluid');
    if (!header || header.querySelector('.header-controls')) return;

    const controls = document.createElement('div');
    controls.className = 'header-controls d-flex align-items-center gap-2';
    controls.innerHTML = `
      <div class="lang-switcher d-flex align-items-center">
        <button class="lang-btn ${currentLang==='uz'?'active':''}" data-lang="uz">UZ</button>
        <button class="lang-btn ${currentLang==='ru'?'active':''}" data-lang="ru">RU</button>
        <button class="lang-btn ${currentLang==='en'?'active':''}" data-lang="en">EN</button>
      </div>
      <button class="theme-toggle" title="Toggle theme" aria-label="Toggle theme">
        <i class="bi bi-moon-stars-fill"></i>
      </button>
    `;

    const nav = header.querySelector('.navmenu');
    if (nav) header.insertBefore(controls, nav);
    else header.appendChild(controls);

    controls.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => applyTranslations(btn.dataset.lang));
    });

    const themeBtn = controls.querySelector('.theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    // Sync icon with current theme
    applyTheme(localStorage.getItem('theme') || 'dark');
  }

  // =============================================
  // SCROLL
  // =============================================
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader) return;
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }
  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  // Mobile nav
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');
  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) mobileNavToogle();
    });
  });
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  // Preloader
  const preloader = document.querySelector('#preloader');
  if (preloader) window.addEventListener('load', () => preloader.remove());

  // Scroll top
  let scrollTop = document.querySelector('.scroll-top');
  function toggleScrollTop() {
    if (scrollTop) window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
  }
  if (scrollTop) {
    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  // AOS
  function aosInit() {
    AOS.init({ duration: 700, easing: 'ease-in-out', once: true, mirror: false });
  }
  window.addEventListener('load', aosInit);

  // Typed.js
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items').split(',');
    typedInstance = new Typed('.typed', {
      strings: typed_strings, loop: true, typeSpeed: 100, backSpeed: 50, backDelay: 2000
    });
  }

  // Pure Counter
  new PureCounter();

  // Skills animation
  document.querySelectorAll('.skills-animation').forEach((item) => {
    new Waypoint({
      element: item, offset: '80%',
      handler: function() {
        item.querySelectorAll('.progress .progress-bar').forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  // Swiper
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(swiperElement.querySelector(".swiper-config").innerHTML.trim());
      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }
  window.addEventListener("load", initSwiper);

  // GLightbox
  const glightbox = GLightbox({ selector: '.glightbox' });

  // Isotope
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';
    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item', layoutMode: layout, filter: filter, sortBy: sort
      });
    });
    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({ filter: this.getAttribute('data-filter') });
        if (typeof aosInit === 'function') aosInit();
      }, false);
    });
  });

  // Init on load
  initTheme(); // early to prevent flash
  window.addEventListener('load', () => {
    injectHeaderControls();
    applyTranslations(currentLang);
  });

})();
