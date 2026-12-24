/* ==========================================================================
   Online Academy — Shared UI, Navigation, Bilingual (AR/EN), Slider & Helpers
   File: js/main.js
   ========================================================================== */

(function () {
  const cfg = window.OA_CONFIG || {};
  const STORAGE_LANG_KEY = "oa_lang";

  /* 1. Apply colors from config.js */
  function applyThemeColors() {
    if (!cfg.colors) return;
    const root = document.documentElement.style;
    if (cfg.colors.primary) root.setProperty("--oa-primary", cfg.colors.primary);
    if (cfg.colors.primaryDark) root.setProperty("--oa-primary-dark", cfg.colors.primaryDark);
    if (cfg.colors.primaryLight) root.setProperty("--oa-primary-light", cfg.colors.primaryLight);
    if (cfg.colors.navy) root.setProperty("--oa-navy", cfg.colors.navy);
    if (cfg.colors.midnight) root.setProperty("--oa-midnight", cfg.colors.midnight);
    if (cfg.colors.tint) root.setProperty("--oa-tint", cfg.colors.tint);
    if (cfg.colors.success) root.setProperty("--oa-success", cfg.colors.success);
    if (cfg.colors.gold) root.setProperty("--oa-gold", cfg.colors.gold);
  }

  /* 2. Navigation Structure (15 Independent Pages — Trainers Removed) */
  const NAV_ITEMS = [
    { href: "index.html", ar: "الرئيسية", en: "Home" },
    { href: "about.html", ar: "من نحن", en: "About Us" },
    {
      href: "programs.html",
      ar: "البرامج التعليمية",
      en: "Programs",
      children: [
        { href: "programs.html", ar: "جميع البرامج التعليمية", en: "All Programs" },
        { href: "english.html", ar: "اللغة الإنجليزية", en: "English Language" },
        { href: "conversation.html", ar: "المحادثة والنطق", en: "Conversation & Pronunciation" },
        { href: "translation.html", ar: "الترجمة", en: "Translation" },
        { href: "kids-english.html", ar: "الإنجليزية للأطفال", en: "English for Kids" },
        { href: "icdl.html", ar: "الحاسوب وICDL", en: "Computer & ICDL" },
        { href: "ai.html", ar: "الذكاء الاصطناعي", en: "Artificial Intelligence" }
      ]
    },
    { href: "news.html", ar: "الأخبار والإعلانات", en: "News" },
    { href: "verify.html", ar: "التحقق من الشهادات", en: "Verify Certificate" },
    { href: "contact.html", ar: "تواصل معنا", en: "Contact" }
  ];

  function getCurrentPage() {
    const path = window.location.pathname.split("/").pop();
    return path || "index.html";
  }

  /* 3. Render Unified Header */
  function renderHeader() {
    const headerEl = document.getElementById("site-header");
    if (!headerEl) return;

    const current = getCurrentPage();
    const logoSrc = (cfg.brand && cfg.brand.logoPath) || "images/logo.png";

    const menuHtml = NAV_ITEMS.map((item) => {
      if (item.children) {
        const childActive = item.children.some((c) => c.href === current);
        const subLinks = item.children
          .map(
            (c) =>
              `<a href="${c.href}" class="${c.href === current ? "active" : ""}" data-ar="${c.ar}" data-en="${c.en}">${c.ar}</a>`
          )
          .join("");
        return `
          <li class="nav-dropdown">
            <a href="${item.href}" class="nav-link dropdown-trigger ${childActive ? "active" : ""}" data-ar="${item.ar} ▾" data-en="${item.en} ▾">${item.ar} ▾</a>
            <div class="dropdown-menu">${subLinks}</div>
          </li>
        `;
      }
      return `
        <li>
          <a href="${item.href}" class="nav-link ${item.href === current ? "active" : ""}" data-ar="${item.ar}" data-en="${item.en}">${item.ar}</a>
        </li>
      `;
    }).join("");

    headerEl.className = "site-header";
    headerEl.innerHTML = `
      <div class="container nav-wrapper">
        <a href="index.html" class="brand-logo">
          <img src="${logoSrc}" alt="Online Academy Logo" onerror="this.style.display='none'">
          <div class="brand-text">
            <span class="brand-name" data-ar="${cfg.brand?.nameAr || "أونلاين أكاديمي"}" data-en="${cfg.brand?.nameEn || "Online Academy"}">${cfg.brand?.nameAr || "أونلاين أكاديمي"}</span>
            <span class="brand-tagline" data-ar="${cfg.brand?.taglineAr || "منصة تعليمية متكاملة"}" data-en="${cfg.brand?.taglineEn || "Global Online Academy"}">${cfg.brand?.taglineAr || "منصة تعليمية متكاملة"}</span>
          </div>
        </a>

        <ul class="nav-menu" id="nav-menu">
          ${menuHtml}
          <li class="mobile-only-cta" style="margin-top:8px;">
            <a href="register.html" class="btn btn-primary btn-sm" style="width:100%;" data-ar="التسجيل والالتحاق" data-en="Register Now">التسجيل والالتحاق</a>
          </li>
        </ul>

        <div class="nav-actions">
          <button type="button" class="theme-toggle" id="theme-toggle" aria-label="Toggle Day/Night Mode" title="الوضع الليلي / النهاري">🌙</button>
          <button type="button" class="lang-toggle" id="lang-toggle" aria-label="Switch Language">EN</button>
          <a href="register.html" class="btn btn-primary btn-sm desktop-cta" data-ar="سجّل الآن" data-en="Register">سجّل الآن</a>
          <button type="button" class="mobile-toggle" id="mobile-toggle" aria-label="Menu">☰</button>
        </div>
      </div>
    `;

    // Hide duplicate mobile CTA on wide screens
    const styleFix = document.createElement("style");
    styleFix.textContent = `
      .mobile-only-cta { display: none; }
      @media (max-width: 1080px) {
        .desktop-cta { display: none; }
        .mobile-only-cta { display: block; }
      }
    `;
    document.head.appendChild(styleFix);

    // Mobile Menu Toggle
    const toggleBtn = document.getElementById("mobile-toggle");
    const navMenu = document.getElementById("nav-menu");
    if (toggleBtn && navMenu) {
      toggleBtn.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        toggleBtn.textContent = navMenu.classList.contains("open") ? "✕" : "☰";
      });
    }

    // Mobile Dropdown Toggle
    headerEl.querySelectorAll(".dropdown-trigger").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        if (window.innerWidth <= 1080) {
          e.preventDefault();
          trigger.parentElement.classList.toggle("open");
        }
      });
    });
  }

  /* 4. Render Unified Footer & Floating WhatsApp */
  function renderFooter() {
    const footerEl = document.getElementById("site-footer");
    if (!footerEl) return;

    const logoSrc = (cfg.brand && cfg.brand.logoPath) || "images/logo.png";
    const phone = cfg.contact?.phoneDisplay || "777113054";
    const waNum = cfg.contact?.whatsappNumber || "967777113054";
    const igHandle = cfg.contact?.instagramHandle || "@onlineacademy_hub1";
    const igUrl = cfg.contact?.instagramUrl || "https://www.instagram.com/onlineacademy_hub1/";
    const year = new Date().getFullYear();

    footerEl.className = "site-footer";
    footerEl.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <img src="${logoSrc}" alt="Online Academy" onerror="this.style.display='none'">
            <p data-ar="منصة Online Academy التعليمية — برامج احترافية في اللغات، الحاسوب، والذكاء الاصطناعي بنظام تعليم إلكتروني مرن وشهادات قابلة للتحقق." data-en="Online Academy — Professional online programs in languages, computer skills, and AI with digitally verifiable certificates.">
              منصة Online Academy التعليمية — برامج احترافية في اللغات، الحاسوب، والذكاء الاصطناعي بنظام تعليم إلكتروني مرن وشهادات قابلة للتحقق.
            </p>
          </div>

          <div>
            <h4 class="footer-title" data-ar="روابط سريعة" data-en="Quick Links">روابط سريعة</h4>
            <div class="footer-links">
              <a href="index.html" data-ar="الرئيسية" data-en="Home">الرئيسية</a>
              <a href="about.html" data-ar="من نحن" data-en="About Us">من نحن</a>
              <a href="news.html" data-ar="الأخبار والإعلانات" data-en="News & Announcements">الأخبار والإعلانات</a>
              <a href="register.html" data-ar="التسجيل والالتحاق" data-en="Registration">التسجيل والالتحاق</a>
              <a href="verify.html" data-ar="التحقق من الشهادات" data-en="Verify Certificate">التحقق من الشهادات</a>
            </div>
          </div>

          <div>
            <h4 class="footer-title" data-ar="البرامج التعليمية" data-en="Educational Programs">البرامج التعليمية</h4>
            <div class="footer-links">
              <a href="english.html" data-ar="اللغة الإنجليزية" data-en="English Language">اللغة الإنجليزية</a>
              <a href="conversation.html" data-ar="المحادثة والنطق" data-en="Conversation & Pronunciation">المحادثة والنطق</a>
              <a href="translation.html" data-ar="الترجمة" data-en="Translation">الترجمة</a>
              <a href="kids-english.html" data-ar="الإنجليزية للأطفال" data-en="English for Kids">الإنجليزية للأطفال</a>
              <a href="icdl.html" data-ar="الحاسوب وICDL" data-en="Computer & ICDL">الحاسوب وICDL</a>
              <a href="ai.html" data-ar="الذكاء الاصطناعي" data-en="Artificial Intelligence">الذكاء الاصطناعي</a>
            </div>
          </div>

          <div>
            <h4 class="footer-title" data-ar="تواصل معنا" data-en="Contact Us">تواصل معنا</h4>
            <div class="footer-links">
              <a href="https://wa.me/${waNum}" target="_blank" rel="noopener">📱 WhatsApp: ${phone}</a>
              <a href="${igUrl}" target="_blank" rel="noopener">📷 Instagram: ${igHandle}</a>
              <span data-ar="${cfg.brand?.locationAr || "اليمن — تعليم إلكتروني عن بُعد"}" data-en="${cfg.brand?.locationEn || "Yemen — Live Online Education"}">${cfg.brand?.locationAr || "اليمن — تعليم إلكتروني عن بُعد"}</span>
              <a href="contact.html" class="btn btn-outline-light btn-sm" style="margin-top:8px; width:fit-content;" data-ar="صفحة التواصل" data-en="Contact Page">صفحة التواصل</a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p data-ar="© ${year} Online Academy — جميع الحقوق محفوظة." data-en="© ${year} Online Academy — All rights reserved.">© ${year} Online Academy — جميع الحقوق محفوظة.</p>
          <p data-ar="نظام التحقق الإلكتروني من الشهادات" data-en="Digital Certificate Verification System">نظام التحقق الإلكتروني من الشهادات</p>
        </div>
      </div>
    `;

    // Floating WhatsApp button
    if (!document.getElementById("whatsapp-float")) {
      const waBtn = document.createElement("a");
      waBtn.id = "whatsapp-float";
      waBtn.className = "whatsapp-float";
      waBtn.href = `https://wa.me/${waNum}`;
      waBtn.target = "_blank";
      waBtn.rel = "noopener";
      waBtn.innerHTML = `💬 <span data-ar="واتساب الأكاديمية" data-en="WhatsApp Us">واتساب الأكاديمية</span>`;
      document.body.appendChild(waBtn);
    }
  }

  /* 5. Language Switching (Arabic RTL <-> English LTR) */
  function applyLanguage(lang) {
    const isEn = lang === "en";
    document.documentElement.lang = isEn ? "en" : "ar";
    document.documentElement.dir = isEn ? "ltr" : "rtl";
    localStorage.setItem(STORAGE_LANG_KEY, lang);

    document.querySelectorAll("[data-ar][data-en]").forEach((el) => {
      el.textContent = isEn ? el.getAttribute("data-en") : el.getAttribute("data-ar");
    });

    document.querySelectorAll("[data-placeholder-ar][data-placeholder-en]").forEach((el) => {
      el.placeholder = isEn ? el.getAttribute("data-placeholder-en") : el.getAttribute("data-placeholder-ar");
    });

    const toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) {
      toggleBtn.textContent = isEn ? "عربي" : "EN";
    }
  }

  function initLanguage() {
    const saved = localStorage.getItem(STORAGE_LANG_KEY) || "ar";
    applyLanguage(saved);

    const toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const current = localStorage.getItem(STORAGE_LANG_KEY) || "ar";
        applyLanguage(current === "ar" ? "en" : "ar");
      });
    }
  }

  /* 6. Hero Auto-Slider */
  function initHeroSlider() {
    const container = document.getElementById("hero-slider");
    if (!container || !Array.isArray(cfg.heroSlides) || cfg.heroSlides.length === 0) return;

    const slidesHtml = cfg.heroSlides
      .map(
        (s, idx) => `
        <div class="hero-slide ${idx === 0 ? "active" : ""}" style="background-image: url('${s.image}');">
          <div class="container">
            <div class="hero-content">
              <div class="hero-badge" data-ar="${s.badgeAr}" data-en="${s.badgeEn}">${s.badgeAr}</div>
              <h1 data-ar="${s.titleAr}" data-en="${s.titleEn}">${s.titleAr}</h1>
              <p data-ar="${s.descAr}" data-en="${s.descEn}">${s.descAr}</p>
              <div class="hero-buttons">
                <a href="${s.ctaPrimaryLink}" class="btn btn-gold" data-ar="${s.ctaPrimaryAr}" data-en="${s.ctaPrimaryEn}">${s.ctaPrimaryAr}</a>
                <a href="${s.ctaSecondaryLink}" class="btn btn-outline-light" data-ar="${s.ctaSecondaryAr}" data-en="${s.ctaSecondaryEn}">${s.ctaSecondaryAr}</a>
              </div>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    const dotsHtml = cfg.heroSlides
      .map((_, idx) => `<button type="button" class="slider-dot ${idx === 0 ? "active" : ""}" data-slide="${idx}" aria-label="Slide ${idx + 1}"></button>`)
      .join("");

    container.innerHTML = `
      <div class="slides-track">${slidesHtml}</div>
      <div class="slider-controls">
        <button type="button" class="slider-arrow" id="slider-prev" aria-label="Previous">‹</button>
        <div class="slider-dots">${dotsHtml}</div>
        <button type="button" class="slider-arrow" id="slider-next" aria-label="Next">›</button>
      </div>
    `;

    const slides = container.querySelectorAll(".hero-slide");
    const dots = container.querySelectorAll(".slider-dot");
    let current = 0;
    let timer = null;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((sl, i) => sl.classList.toggle("active", i === current));
      dots.forEach((dt, i) => dt.classList.toggle("active", i === current));
    }

    function startAuto() {
      stopAuto();
      timer = setInterval(() => goTo(current + 1), 5500);
    }

    function stopAuto() {
      if (timer) clearInterval(timer);
    }

    container.querySelector("#slider-next")?.addEventListener("click", () => { goTo(current + 1); startAuto(); });
    container.querySelector("#slider-prev")?.addEventListener("click", () => { goTo(current - 1); startAuto(); });
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goTo(Number(dot.dataset.slide));
        startAuto();
      });
    });

    container.addEventListener("mouseenter", stopAuto);
    container.addEventListener("mouseleave", startAuto);
    startAuto();
  }

  /* 7. Scroll Reveal Animation */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => observer.observe(el));
  }

  /* 8. Gallery Lightbox */
  function initLightbox() {
    const triggers = document.querySelectorAll("[data-lightbox]");
    if (!triggers.length) return;

    const modal = document.createElement("div");
    modal.className = "lightbox";
    modal.innerHTML = `
      <div class="lightbox-inner">
        <button type="button" class="lightbox-close" aria-label="Close">✕</button>
        <img id="lightbox-img" src="" alt="">
        <p id="lightbox-caption" style="color:#fff;margin-top:12px;font-weight:600;"></p>
      </div>
    `;
    document.body.appendChild(modal);

    const imgEl = modal.querySelector("#lightbox-img");
    const capEl = modal.querySelector("#lightbox-caption");

    triggers.forEach((item) => {
      item.addEventListener("click", () => {
        imgEl.src = item.getAttribute("data-lightbox");
        capEl.textContent = item.getAttribute("data-caption") || "";
        modal.classList.add("open");
      });
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.classList.contains("lightbox-close")) {
        modal.classList.remove("open");
      }
    });
  }


  /* 9. Day / Night Theme Toggle */
  function initThemeToggle() {
    const THEME_KEY = "oa_theme";
    const savedTheme = localStorage.getItem(THEME_KEY) || "light";

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem(THEME_KEY, theme);
      const btn = document.getElementById("theme-toggle");
      if (btn) {
        btn.textContent = theme === "dark" ? "☀️" : "🌙";
        btn.setAttribute("aria-label", theme === "dark" ? "Switch to Day Mode" : "Switch to Night Mode");
      }
    }

    applyTheme(savedTheme);

    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }
  }

  /* 10. Elegant Mobile Welcome Splash Screen (First Visit per Mobile Session) */
  function initMobileWelcome() {
    if (window.innerWidth > 768) return;
    const SPLASH_KEY = "oa_mobile_welcome_seen";
    if (sessionStorage.getItem(SPLASH_KEY)) return;

    const logoSrc = (cfg.brand && cfg.brand.logoPath) || "images/logo.png";
    const isEn = (localStorage.getItem(STORAGE_LANG_KEY) || "ar") === "en";

    const overlay = document.createElement("div");
    overlay.className = "mobile-welcome-overlay";
    overlay.innerHTML = `
      <div class="mobile-welcome-card">
        <button type="button" class="mobile-welcome-close" aria-label="Close">✕</button>
        <div class="mobile-welcome-logo-ring">
          <img src="${logoSrc}" alt="Online Academy Logo">
        </div>
        <h2>${isEn ? "Welcome to Online Academy" : "أهلاً بك في Online Academy"}</h2>
        <p>${isEn ? "Your trusted digital academy for languages, computer skills, and artificial intelligence." : "منصتك التعليمية الاحترافية للغات والحاسوب والذكاء الاصطناعي بشهادات موثّقة."}</p>
        <button type="button" class="btn btn-gold" id="welcome-enter-btn" style="width:100%;">
          ${isEn ? "Enter Academy" : "دخول المنصة"}
        </button>
      </div>
    `;
    document.body.appendChild(overlay);

    function dismiss() {
      sessionStorage.setItem(SPLASH_KEY, "1");
      overlay.classList.add("hide");
      setTimeout(() => overlay.remove(), 600);
    }

    overlay.querySelector("#welcome-enter-btn")?.addEventListener("click", dismiss);
    overlay.querySelector(".mobile-welcome-close")?.addEventListener("click", dismiss);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) dismiss();
    });
  }


  /* 11. Progressive Web App (PWA) Service Worker & Install Prompt */
  function initPWA() {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js").catch(() => {});
      });
    }

    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    if (isStandalone || sessionStorage.getItem("oa_pwa_dismissed")) return;

    const logoSrc = (cfg.brand && cfg.brand.logoPath) || "images/logo.png";

    function showBanner(mode, deferredPrompt) {
      if (document.getElementById("pwa-install-banner")) return;
      const isEn = (localStorage.getItem(STORAGE_LANG_KEY) || "ar") === "en";
      const banner = document.createElement("div");
      banner.id = "pwa-install-banner";
      banner.className = "pwa-install-banner";

      const descText = mode === "ios"
        ? (isEn ? "Tap Share ⬆️ then 'Add to Home Screen'" : "اضغط زر المشاركة ⬆️ ثم «إضافة إلى الشاشة الرئيسية»")
        : (isEn ? "Install for fast app-like access on your phone" : "ثبّت المنصة كتطبيق على هاتفك للوصول السريع");

      banner.innerHTML = `
        <img src="${logoSrc}" alt="Online Academy" onerror="this.style.display='none'">
        <div class="pwa-install-info">
          <strong>${isEn ? "Online Academy App" : "تطبيق Online Academy"}</strong>
          <span>${descText}</span>
        </div>
        <div class="pwa-install-actions">
          ${mode === "android" ? `<button type="button" class="btn btn-primary btn-sm" id="pwa-install-btn" style="padding:7px 12px;font-size:0.82rem;">${isEn ? "Install" : "تثبيت"}</button>` : ""}
          <button type="button" class="pwa-close-btn" id="pwa-close-btn">${isEn ? "Later" : "لاحقاً"}</button>
        </div>
      `;
      document.body.appendChild(banner);

      banner.querySelector("#pwa-close-btn")?.addEventListener("click", () => {
        sessionStorage.setItem("oa_pwa_dismissed", "1");
        banner.remove();
      });

      if (mode === "android" && deferredPrompt) {
        banner.querySelector("#pwa-install-btn")?.addEventListener("click", async () => {
          deferredPrompt.prompt();
          await deferredPrompt.userChoice;
          banner.remove();
        });
      }
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      showBanner("android", e);
    });

    // iOS Safari helper
    const isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    const isSafari = /safari/i.test(window.navigator.userAgent) && !/crios|fxios|edgios/i.test(window.navigator.userAgent);
    if (isIOS && isSafari) {
      setTimeout(() => showBanner("ios", null), 4500);
    }
  }


  /* 12. Super Conversational AI Assistant (Context Memory + Dialect NLP + Streaming + Live Certificate Lookup) */
  function initSmartAssistant() {
    if (document.getElementById("oa-chat-fab")) return;

    const waNum = cfg.contact?.whatsappNumber || "967777113054";
    const formUrl = cfg.googleServices?.registrationFormDirectUrl || "register.html";
    const certApiUrl = cfg.googleServices?.certificateApiUrl || "";

    const COURSES = {
      english: {
        id: "english",
        ar: "اللغة الإنجليزية",
        en: "English Language",
        href: "english.html",
        summaryAr: "برنامج اللغة الإنجليزية يبني المهارات الأربع (القراءة، الكتابة، الاستماع، والقواعد) بخطة متدرجة تناسب المبتدئين والمتقدمين.",
        summaryEn: "Our English Language program builds reading, writing, listening, and grammar step by step for all levels.",
        levelsAr: "يتكوّن من 3 مسارات متدرجة:\n• المستوى التأسيسي (الحروف، المفردات الأساسية، وتكوين الجمل).\n• المستوى المتوسط (قراءة النصوص، الكتابة، والتعبير بثقة).\n• المستوى المتقدم (الكتابة الاحترافية ومناقشة الموضوعات الأكاديمية والمهنية).",
        levelsEn: "Includes 3 progressive tracks:\n• Beginner (Foundations & everyday sentences)\n• Intermediate (Paragraph writing & fluent expression)\n• Advanced (Academic & professional mastery)",
        keywords: ["انجليزي", "انجليزيه", "لغه", "قواعد", "تاسيس", "english", "grammar"]
      },
      conversation: {
        id: "conversation",
        ar: "المحادثة والنطق",
        en: "Conversation & Pronunciation",
        href: "conversation.html",
        summaryAr: "برنامج المحادثة والنطق يعتمد على جلسات حوارية مباشرة لكسر حاجز التردد، تحسين مخارج الأصوات، والتحدث بطلاقة في الحياة والعمل.",
        summaryEn: "Conversation & Pronunciation focuses on live speaking sessions, phonetics, and building natural fluency.",
        levelsAr: "يشمل 3 مسارات عملية:\n• محادثة الحياة اليومية (السفر، التعارف، المواقف اليومية).\n• تصحيح النطق والصوتيات (مخارج الحروف والربط الصوتي).\n• المحادثة المهنية والمقابلات الوظيفية والعروض.",
        levelsEn: "Covers 3 practical tracks:\n• Everyday Speaking\n• Pronunciation & Phonetics Lab\n• Professional Fluency & Interviews",
        keywords: ["محادثه", "نطق", "تحدث", "طلاقه", "اتكلم", "مقابله", "صوتيات", "conversation", "speaking", "pronunciation", "fluency"]
      },
      translation: {
        id: "translation",
        ar: "الترجمة",
        en: "Translation",
        href: "translation.html",
        summaryAr: "برنامج الترجمة يؤهلك عملياً لترجمة النصوص العامة والإدارية والتجارية والأكاديمية بين العربية والإنجليزية بأسلوب احترافي بعيداً عن الترجمة الحرفية.",
        summaryEn: "The Translation program trains you in general, administrative, and academic Arabic-English translation.",
        levelsAr: "يتضمن 3 مستويات تطبيقية:\n• أسس الترجمة العامة وفهم السياق.\n• الترجمة الإدارية والتجارية (المراسلات والتقارير والسير الذاتية).\n• التحرير والمراجعة اللغوية وبناء المسارد.",
        levelsEn: "Structured in 3 applied levels:\n• General Translation Foundations\n• Business & Administrative Translation\n• Editing, Proofreading & QA",
        keywords: ["ترجمه", "مترجم", "نصوص", "translation", "translator"]
      },
      kids: {
        id: "kids",
        ar: "الإنجليزية للأطفال",
        en: "English for Kids",
        href: "kids-english.html",
        summaryAr: "برنامج الإنجليزية للأطفال مصمم بأسلوب ممتع وتفاعلي يعتمد على الأصوات (Phonics)، القصص المصورة، والألعاب التعليمية لتأسيس الطفل بحب وثقة.",
        summaryEn: "English for Kids uses phonics, stories, and interactive activities to build a joyful foundation for young learners.",
        levelsAr: "يسير في 3 مراحل عمرية وتعليمية:\n• التأسيس والأصوات (Phonics) والمفردات.\n• القراءة المبكرة وتكوين الجمل البسيطة.\n• التحدث والتعبير بثقة عبر أنشطة ومشروعات صغيرة.",
        levelsEn: "Organized in 3 fun stages:\n• Early Phonics & Vocabulary\n• Early Readers & Simple Sentences\n• Confident Young Speakers",
        keywords: ["اطفال", "طفل", "ابني", "بنتي", "اولاد", "عيال", "صغار", "ابتدائي", "kids", "children", "child", "phonics"]
      },
      icdl: {
        id: "icdl",
        ar: "الحاسوب وICDL",
        en: "Computer & ICDL",
        href: "icdl.html",
        summaryAr: "برنامج الحاسوب وICDL يجهزك عملياً لسوق العمل والدراسة عبر إتقان Windows وWord وExcel وPowerPoint وأدوات الإنترنت السحابية.",
        summaryEn: "Computer & ICDL equips you with essential Windows, Word, Excel, PowerPoint, and workplace digital skills.",
        levelsAr: "يغطي 3 وحدات أساسية:\n• أساسيات الحاسوب ونظام Windows والإنترنت.\n• إنتاجية المستندات والعروض (Word وPowerPoint).\n• جداول البيانات والدوال والتقارير في Excel.",
        levelsEn: "Covers 3 core modules:\n• Computer, Windows & Web Basics\n• Word & PowerPoint Productivity\n• Excel Spreadsheets & Formulas",
        keywords: ["حاسوب", "كمبيوتر", "اوفيس", "وورد", "اكسل", "بوربوينت", "مكتب", "icdl", "computer", "office", "excel", "word"]
      },
      ai: {
        id: "ai",
        ar: "الذكاء الاصطناعي",
        en: "Artificial Intelligence",
        href: "ai.html",
        summaryAr: "برنامج الذكاء الاصطناعي يعلمك توظيف أحدث أدوات AI وهندسة الأوامر (Prompt Engineering) لمضاعفة إنتاجيتك في الدراسة والعمل وصناعة المحتوى.",
        summaryEn: "Our Artificial Intelligence program teaches modern AI tools and prompt engineering for study and workplace productivity.",
        levelsAr: "ينقسم إلى 3 مستويات تطبيقية:\n• مدخل إلى الذكاء الاصطناعي وأهم الأدوات العملية.\n• هندسة الأوامر الاحترافية (Prompt Engineering).\n• مشاريع وتطبيقات عملية لبناء سير عمل ذكي في مجالك.",
        levelsEn: "Built in 3 practical levels:\n• AI Foundations & Top Tools\n• Professional Prompt Engineering\n• Applied AI Workflow Projects",
        keywords: ["ذكاء", "اصطناعي", "برومبت", "اوامر", "ai", "chatgpt", "gemini", "prompt"]
      }
    };

    const state = {
      lastCourse: null,
      userName: null
    };

    const fab = document.createElement("button");
    fab.type = "button";
    fab.id = "oa-chat-fab";
    fab.className = "oa-chat-fab";
    fab.setAttribute("aria-label", "Open Online Academy Assistant");
    fab.innerHTML = `🤖 <span data-ar="اسأل المساعد" data-en="Ask Assistant">اسأل المساعد</span>`;
    document.body.appendChild(fab);

    const win = document.createElement("div");
    win.id = "oa-chat-window";
    win.className = "oa-chat-window";
    win.innerHTML = `
      <div class="oa-chat-header">
        <div class="oa-chat-header-info">
          <div class="oa-chat-avatar">🤖</div>
          <div>
            <strong data-ar="المساعد الذكي — Online Academy" data-en="Online Academy AI Assistant">المساعد الذكي — Online Academy</strong>
            <span><i class="oa-chat-status-dot"></i><em style="font-style:normal;" data-ar="متصل الآن • يرد فوراً" data-en="Online now • Instant replies">متصل الآن • يرد فوراً</em></span>
          </div>
        </div>
        <button type="button" class="oa-chat-close" id="oa-chat-close" aria-label="Close">✕</button>
      </div>
      <div class="oa-chat-messages" id="oa-chat-messages"></div>
      <div class="oa-chat-quick" id="oa-chat-quick"></div>
      <form class="oa-chat-form" id="oa-chat-form">
        <input type="text" class="oa-chat-input" id="oa-chat-input" autocomplete="off"
          placeholder="اسألني أي سؤال أو اكتب رقم شهادتك..."
          data-placeholder-ar="اسألني أي سؤال أو اكتب رقم شهادتك..."
          data-placeholder-en="Ask anything or enter a certificate ID...">
        <button type="submit" class="oa-chat-send" data-ar="إرسال" data-en="Send">إرسال</button>
      </form>
    `;
    document.body.appendChild(win);

    const msgsEl = win.querySelector("#oa-chat-messages");
    const quickEl = win.querySelector("#oa-chat-quick");
    const inputEl = win.querySelector("#oa-chat-input");
    const formEl = win.querySelector("#oa-chat-form");

    function isEn() {
      return (localStorage.getItem(STORAGE_LANG_KEY) || "ar") === "en";
    }

    function normalize(str) {
      return String(str || "")
        .toLowerCase()
        .replace(/[أإآ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/ى/g, "ي")
        .replace(/[ًٌٍَُِّْ]/g, "")
        .replace(/[؟?!.,،؛:()]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }

    function hasAny(norm, words) {
      return words.some((w) => norm.includes(normalize(w)));
    }

    function escapeHtml(text) {
      return String(text || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\n/g, "<br>");
    }

    function setQuickChips(chips) {
      const en = isEn();
      quickEl.innerHTML = chips
        .map(
          (c) =>
            `<button type="button" class="oa-quick-chip" data-q="${escapeHtml(en ? c.qEn : c.qAr)}">${escapeHtml(en ? c.en : c.ar)}</button>`
        )
        .join("");
      quickEl.querySelectorAll(".oa-quick-chip").forEach((btn) => {
        btn.addEventListener("click", () => handleQuery(btn.getAttribute("data-q")));
      });
    }

    const DEFAULT_CHIPS = [
      { ar: "البرامج المتاحة", en: "All Programs", qAr: "ما هي البرامج المتاحة؟", qEn: "What programs do you offer?" },
      { ar: "ساعدني أختار دورة", en: "Recommend a Course", qAr: "ساعدني أختار الدورة المناسبة لي", qEn: "Help me choose a course" },
      { ar: "طريقة التسجيل", en: "How to Register", qAr: "كيف أسجّل في دورة؟", qEn: "How do I register?" },
      { ar: "التحقق من شهادة", en: "Verify Certificate", qAr: "كيف أتحقق من شهادتي؟", qEn: "How do I verify a certificate?" }
    ];

    function appendUserMessage(text) {
      const div = document.createElement("div");
      div.className = "oa-msg user";
      div.innerHTML = escapeHtml(text);
      msgsEl.appendChild(div);
      msgsEl.scrollTop = msgsEl.scrollHeight;
    }

    function showTyping() {
      const div = document.createElement("div");
      div.className = "oa-msg bot oa-typing";
      div.innerHTML = "<span></span><span></span><span></span>";
      msgsEl.appendChild(div);
      msgsEl.scrollTop = msgsEl.scrollHeight;
      return div;
    }

    function streamBotMessage(text, actionsHtml, followUpChips) {
      const div = document.createElement("div");
      div.className = "oa-msg bot";
      msgsEl.appendChild(div);

      const words = String(text).split(" ");
      let idx = 0;
      let built = "";

      const interval = setInterval(() => {
        const chunk = words.slice(idx, idx + 3).join(" ");
        built += (built ? " " : "") + chunk;
        idx += 3;
        div.innerHTML = escapeHtml(built);
        msgsEl.scrollTop = msgsEl.scrollHeight;

        if (idx >= words.length) {
          clearInterval(interval);
          if (actionsHtml) {
            div.innerHTML = escapeHtml(text) + `<div class="oa-msg-actions">${actionsHtml}</div>`;
          }
          if (followUpChips) setQuickChips(followUpChips);
          msgsEl.scrollTop = msgsEl.scrollHeight;
        }
      }, 32);
    }

    function makeWaLink(msg) {
      return `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
    }

    function detectCourse(norm) {
      let best = null;
      let bestScore = 0;
      for (const c of Object.values(COURSES)) {
        let score = 0;
        for (const kw of c.keywords) {
          const nkw = normalize(kw);
          if (norm.includes(nkw)) score += nkw.length >= 4 ? 2 : 1;
        }
        if (score > bestScore) {
          bestScore = score;
          best = c;
        }
      }
      return best;
    }

    async function verifyCertInChat(certId) {
      const en = isEn();
      if (!certApiUrl) {
        return {
          text: en
            ? "You can verify your certificate directly on our Certificate Verification page."
            : "يمكنك التحقق من شهادتك مباشرة من صفحة التحقق من الشهادات.",
          actions: `<a href="verify.html" class="oa-msg-link">${en ? "Open Verification" : "صفحة التحقق"}</a>`
        };
      }
      try {
        const url = `${certApiUrl}${certApiUrl.includes("?") ? "&" : "?"}cert=${encodeURIComponent(certId)}`;
        const res = await fetch(url);
        const data = await res.json();
        if (data && data.found) {
          const c = data.certificate || data;
          const text = en
            ? `✅ Verified Certificate!\n• Certificate ID: ${c.certificate_id || certId}\n• Status: ${c.status || "Valid"}\n• Student: ${c.student_name}\n• Program: ${c.program}\n• Level: ${c.level}\n• Issue Date: ${c.issue_date}${c.trainer ? `\n• Instructor: ${c.trainer}` : ""}`
            : `✅ شهادة صحيحة وموثّقة من Online Academy:\n• رقم الشهادة: ${c.certificate_id || certId}\n• الحالة: ${c.status || "سارية ومعتمدة"}\n• اسم الطالب: ${c.student_name}\n• البرنامج: ${c.program}\n• المستوى: ${c.level}\n• تاريخ الإصدار: ${c.issue_date}${c.trainer ? `\n• المدرب: ${c.trainer}` : ""}`;
          return {
            text,
            actions: `<a href="verify.html?cert=${encodeURIComponent(certId)}" class="oa-msg-link">${en ? "View Full Card" : "عرض البطاقة الكاملة"}</a>`
          };
        }
        return {
          text: en
            ? `❌ I couldn't find a certificate matching "${certId}". Please double-check the number or contact us on WhatsApp.`
            : `❌ لم أجد شهادة مطابقة للرقم «${certId}» في السجل الرسمي. تأكد من صحة الرقم أو تواصل معنا عبر واتساب للمساعدة.`,
          actions: `<a href="${makeWaLink("مرحباً Online Academy، أريد الاستفسار عن الشهادة رقم: " + certId)}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "Ask on WhatsApp" : "استفسر عبر واتساب"}</a>`
        };
      } catch (e) {
        return {
          text: en
            ? "I couldn't reach the verification server right now. Please try directly on the Verify Certificate page."
            : "تعذّر الاتصال بسيرفر التحقق حالياً، يمكنك المحاولة مباشرة من صفحة التحقق من الشهادات.",
          actions: `<a href="verify.html" class="oa-msg-link">${en ? "Verify Page" : "صفحة التحقق"}</a>`
        };
      }
    }

    function generateReply(rawQuery) {
      const en = isEn();
      const norm = normalize(rawQuery);

      // Extract user's name if introduced ("اسمي أحمد" / "my name is ...")
      const nameMatchAr = rawQuery.match(/(?:اسمي|انا اسمي)\s+([\u0600-\u06FFa-zA-Z]{2,20})/);
      const nameMatchEn = rawQuery.match(/(?:my name is|i am|i'm)\s+([a-zA-Z]{2,20})/i);
      if (nameMatchAr) state.userName = nameMatchAr[1];
      if (nameMatchEn) state.userName = nameMatchEn[1];
      const greetName = state.userName ? (en ? `, ${state.userName}` : ` يا ${state.userName}`) : "";

      // Detect course mentioned in this message
      const mentionedCourse = detectCourse(norm);
      if (mentionedCourse) state.lastCourse = mentionedCourse;
      const activeCourse = mentionedCourse || state.lastCourse;

      // 1. Greeting
      if (hasAny(norm, ["السلام", "مرحبا", "اهلا", "هلا", "مساء", "صباح", "هاي", "hello", "hi", "hey"]) && norm.split(" ").length <= 5) {
        return {
          text: en
            ? `Hello${greetName}! 👋 Welcome to Online Academy. Tell me what skill you want to learn (English, Speaking, Translation, Kids English, ICDL, or AI), or paste a certificate number to verify it instantly!`
            : `أهلاً وسهلاً بك${greetName} في Online Academy! 👋\nأخبرني ما المهارة التي ترغب بتطويرها (الإنجليزي، المحادثة، الترجمة، إنجليزي الأطفال، الحاسوب، أو الذكاء الاصطناعي)، أو اكتب رقم شهادتك للتحقق منها فوراً!`,
          actions: "",
          chips: DEFAULT_CHIPS
        };
      }

      // 2. Ask about Levels / Details of the last/mentioned course
      if (activeCourse && hasAny(norm, ["مستوى", "مستويات", "منهج", "محتوى", "محاور", "ندرس", "اتعلم", "تفاصيل", "ايش فيها", "levels", "curriculum", "syllabus", "modules"])) {
        return {
          text: en
            ? `Here is the structure of **${activeCourse.en}**:\n${activeCourse.levelsEn}`
            : `إليك مسارات ومستويات برنامج ${activeCourse.ar}:\n${activeCourse.levelsAr}`,
          actions: `<a href="${activeCourse.href}" class="oa-msg-link">${en ? "Full Program Page" : "صفحة البرنامج"}</a><a href="${makeWaLink("مرحباً Online Academy، أرغب في التسجيل في دورة: " + activeCourse.ar)}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "Register via WhatsApp" : "سجّل عبر واتساب"}</a>`,
          chips: [
            { ar: "الرسوم والمواعيد", en: "Fees & Dates", qAr: "كم الرسوم والمواعيد؟", qEn: "What are the fees and schedule?" },
            { ar: "التسجيل الآن", en: "Register Now", qAr: "كيف أسجّل فيها؟", qEn: "How do I register?" },
            { ar: "برامج أخرى", en: "Other Programs", qAr: "ما هي البرامج المتاحة؟", qEn: "What other programs exist?" }
          ]
        };
      }

      // 3. Fees / Price / Schedules / Duration
      if (hasAny(norm, ["سعر", "اسعار", "رسوم", "تكلفه", "بكم", "كم", "فلوس", "دفع", "قسط", "تخفيض", "خصم", "موعد", "مواعيد", "متى", "وقت", "مده", "كم شهر", "price", "fees", "cost", "discount", "schedule", "duration", "when"])) {
        const courseNoteAr = activeCourse ? ` لدورة «${activeCourse.ar}»` : "";
        const courseNoteEn = activeCourse ? ` for ${activeCourse.en}` : "";
        const waMsg = activeCourse
          ? `مرحباً Online Academy، أريد معرفة الرسوم ومواعيد الدفعة القادمة لدورة: ${activeCourse.ar}`
          : "مرحباً Online Academy، أريد معرفة الرسوم ومواعيد الدفعات القادمة.";
        return {
          text: en
            ? `To ensure you get the exact current fees, discounts, and next cohort dates${courseNoteEn}, our admissions team shares them directly on WhatsApp (777113054). You can also pick your preferred study time (morning, afternoon, or evening) in the registration form.`
            : `حرصاً على إعطائك الرسوم الدقيقة والعروض الحالية وموعد الدفعة القادمة${courseNoteAr}، يزودك فريق القبول بها مباشرة عبر واتساب (777113054).\nكما يمكنك اختيار الفترة المناسبة لك (صباحاً / عصراً / مساءً) مباشرة في نموذج التسجيل.`,
          actions: `<a href="${makeWaLink(waMsg)}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "Ask Fees on WhatsApp" : "اسأل عن الرسوم بواتساب"}</a><a href="${formUrl}" target="_blank" rel="noopener" class="oa-msg-link">📝 ${en ? "Google Form" : "نموذج التسجيل"}</a>`,
          chips: DEFAULT_CHIPS
        };
      }

      // 4. Registration / How to join
      if (hasAny(norm, ["تسجيل", "اسجل", "سجلني", "التحاق", "اشتراك", "انضم", "ابدا", "فورم", "نموذج", "register", "enroll", "join", "signup"])) {
        const cName = activeCourse ? activeCourse.ar : "";
        const waMsg = cName
          ? `مرحباً Online Academy، أرغب في التسجيل في دورة: ${cName}`
          : "مرحباً Online Academy، أرغب في التسجيل في أحد البرامج التعليمية.";
        return {
          text: en
            ? `Enrolling${activeCourse ? ` in ${activeCourse.en}` : ""} takes less than 1 minute! Choose either our official Google Form or message us directly on WhatsApp and we'll confirm your seat right away.`
            : `التسجيل${cName ? ` في دورة ${cName}` : ""} سهل ويستغرق أقل من دقيقة! يمكنك تعبئة نموذج Google Form الرسمي أو مراسلتنا مباشرة عبر واتساب لتأكيد مقعدك فوراً:`,
          actions: `<a href="${makeWaLink(waMsg)}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "WhatsApp Registration" : "التسجيل عبر واتساب"}</a><a href="${formUrl}" target="_blank" rel="noopener" class="oa-msg-link">📝 ${en ? "Google Form" : "التسجيل بجوجل فورم"}</a>`,
          chips: DEFAULT_CHIPS
        };
      }

      // 5. Smart Course Recommendation (Beginner / Work / Career / Kids / Help me choose)
      if (hasAny(norm, ["انسب", "مناسب", "اختار", "ترشح", "نصيحه", "توصيه", "وظيفه", "شغل", "عمل", "مبتدئ", "ضعيف", "صفر", "تحديد مستوى", "recommend", "choose", "beginner", "job", "career", "placement"])) {
        if (hasAny(norm, ["وظيفه", "شغل", "عمل", "سوق", "مكتب", "job", "career", "work"])) {
          state.lastCourse = COURSES.icdl;
          return {
            text: en
              ? "For workplace & career readiness, I strongly recommend:\n• Computer & ICDL (Word, Excel, PowerPoint, Windows)\n• Artificial Intelligence (boost your daily productivity)\n• English Language or Translation if your job requires English."
              : `لتجهيز نفسك بقوة لسوق العمل والوظائف${greetName}، أنصحك بهذه المسارات:\n• الحاسوب وICDL (لإتقان Word وExcel وPowerPoint).\n• الذكاء الاصطناعي (لمضاعفة إنتاجيتك اليومية في العمل).\n• اللغة الإنجليزية أو الترجمة إذا كان مجالك يتطلب لغة إنجليزية.`,
            actions: `<a href="icdl.html" class="oa-msg-link">${en ? "ICDL" : "الحاسوب وICDL"}</a><a href="ai.html" class="oa-msg-link">${en ? "AI Program" : "الذكاء الاصطناعي"}</a><a href="english.html" class="oa-msg-link">${en ? "English" : "الإنجليزية"}</a>`,
            chips: [
              { ar: "تفاصيل الحاسوب وICDL", en: "ICDL Details", qAr: "ما مستويات الحاسوب وICDL؟", qEn: "What are the ICDL modules?" },
              { ar: "تفاصيل الذكاء الاصطناعي", en: "AI Details", qAr: "ما مستويات الذكاء الاصطناعي؟", qEn: "What are the AI levels?" },
              { ar: "التسجيل الآن", en: "Register", qAr: "كيف أسجّل؟", qEn: "How do I register?" }
            ]
          };
        }
        if (hasAny(norm, ["مبتدئ", "ضعيف", "صفر", "تحديد مستوى", "beginner", "placement"])) {
          state.lastCourse = COURSES.english;
          return {
            text: en
              ? "No worries at all! Our programs start from zero with structured beginner tracks. When filling out the registration form, simply choose 'Need Placement Assessment' (أحتاج تحديد مستوى) or message us on WhatsApp and we'll place you in the exact right level."
              : `لا تقلق أبداً${greetName}! جميع برامجنا مصممة لتبدأ معك من الصفر خطوة بخطوة.\nعند التسجيل اختر خيار «أحتاج تحديد مستوى» في النموذج، أو راسلنا عبر واتساب لنساعدك في اختيار المستوى الأنسب لك بدقة.`,
            actions: `<a href="english.html" class="oa-msg-link">${en ? "English Foundations" : "برنامج اللغة الإنجليزية"}</a><a href="${makeWaLink("مرحباً Online Academy، أرغب في تحديد مستواي والتسجيل في الدورة المناسبة.")}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "WhatsApp Placement" : "تحديد المستوى بواتساب"}</a>`,
            chips: DEFAULT_CHIPS
          };
        }
        return {
          text: en
            ? "I'd love to help you choose! Tell me what your main goal is:\n1) Learn English or speak fluently?\n2) A fun program for your child?\n3) Career skills (ICDL, Translation, or AI)?"
            : `يسعدني مساعدتك في الاختيار${greetName}! أخبرني ما هو هدفك الرئيسي:\n• تطوير الإنجليزية أو التحدث بطلاقة؟\n• تأسيس طفلك في الإنجليزية؟\n• مهارات للعمل والدراسة (الحاسوب وICDL، الترجمة، أو الذكاء الاصطناعي)؟`,
          actions: `<a href="programs.html" class="oa-msg-link">${en ? "Compare All 6 Programs" : "استعرض البرامج الستة"}</a>`,
          chips: [
            { ar: "أريد إتقان الإنجليزي", en: "Learn English", qAr: "أريد تعلم اللغة الإنجليزية من البداية", qEn: "I am a beginner in English" },
            { ar: "مهارات للعمل والوظيفة", en: "Career Skills", qAr: "أريد دورات للعمل والوظيفة", qEn: "Courses for job and career" },
            { ar: "دورة لطفلي", en: "For My Child", qAr: "أريد دورة إنجليزي لطفلي", qEn: "English course for my child" }
          ]
        };
      }

      // 6. Specific Course Mentioned
      if (mentionedCourse) {
        return {
          text: en
            ? `${mentionedCourse.summaryEn}\n\nWould you like to see its levels, or register right now?`
            : `${mentionedCourse.summaryAr}\n\nهل تحب الاطلاع على مستويات البرنامج أو التسجيل فيه مباشرة؟`,
          actions: `<a href="${mentionedCourse.href}" class="oa-msg-link">${en ? "Program Details" : "تفاصيل البرنامج"}</a><a href="${makeWaLink("مرحباً Online Academy، أرغب في التسجيل في دورة: " + mentionedCourse.ar)}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "WhatsApp" : "سجّل بواتساب"}</a>`,
          chips: [
            { ar: `مستويات ${mentionedCourse.ar}`, en: "View Levels", qAr: `ما هي مستويات ${mentionedCourse.ar}؟`, qEn: `What are the levels of ${mentionedCourse.en}?` },
            { ar: "الرسوم والمواعيد", en: "Fees & Dates", qAr: "كم الرسوم والمواعيد؟", qEn: "Fees and schedule" },
            { ar: "التسجيل عبر جوجل فورم", en: "Google Form", qAr: "كيف أسجّل؟", qEn: "How to register" }
          ]
        };
      }

      // 7. All Programs List
      if (hasAny(norm, ["برامج", "دورات", "دوره", "كورسات", "كورس", "تخصصات", "تدرسون", "تقدمون", "programs", "courses"])) {
        return {
          text: en
            ? "Online Academy offers 6 specialized live online programs:\n1) English Language\n2) Conversation & Pronunciation\n3) Translation\n4) English for Kids\n5) Computer & ICDL\n6) Artificial Intelligence\n\nTap any course name or ask me about the one you're interested in!"
            : "تقدّم منصة Online Academy ستة برامج تعليمية متخصصة عن بُعد:\n1) اللغة الإنجليزية\n2) المحادثة والنطق\n3) الترجمة\n4) الإنجليزية للأطفال\n5) الحاسوب وICDL\n6) الذكاء الاصطناعي\n\nاكتب اسم أي برنامج منها وسأشرح لك تفاصيله ومستوياته فوراً!",
          actions: `<a href="programs.html" class="oa-msg-link">${en ? "Browse All Programs" : "تصفح جميع البرامج"}</a>`,
          chips: [
            { ar: "اللغة الإنجليزية", en: "English", qAr: "كلمني عن اللغة الإنجليزية", qEn: "Tell me about English Language" },
            { ar: "المحادثة والنطق", en: "Conversation", qAr: "كلمني عن المحادثة والنطق", qEn: "Tell me about Conversation" },
            { ar: "الحاسوب وICDL", en: "ICDL", qAr: "كلمني عن الحاسوب وICDL", qEn: "Tell me about ICDL" },
            { ar: "الذكاء الاصطناعي", en: "AI", qAr: "كلمني عن الذكاء الاصطناعي", qEn: "Tell me about AI" }
          ]
        };
      }

      // 8. Certificates & Verification
      if (hasAny(norm, ["شهاده", "شهادات", "تحقق", "توثيق", "معتمدة", "معتمد", "certificate", "verify", "serial"])) {
        return {
          text: en
            ? "Yes! Every graduate receives an official Online Academy certificate with a unique serial number.\n💡 Tip: You can type your certificate number right here in this chat (e.g., OA-2026-0001) and I'll verify it for you immediately!"
            : "نعم! يحصل الطالب عند إتمام البرنامج على شهادة رسمية من Online Academy برقم تسلسلي فريد قابل للتحقق الإلكتروني.\n💡 ميزة سريعة: يمكنك كتابة رقم شهادتك هنا مباشرة في المحادثة (مثال: OA-2026-0001) وسأتحقق لك منها فوراً!",
          actions: `<a href="verify.html" class="oa-msg-link">${en ? "Verification Page" : "صفحة التحقق من الشهادات"}</a>`,
          chips: DEFAULT_CHIPS
        };
      }

      // 9. Online vs In-Person / Study from Phone / Location
      if (hasAny(norm, ["اونلاين", "حضوري", "مقر", "مكان", "عنوان", "وين", "فين", "اين", "جوال", "هاتف", "تلفون", "مباشر", "مسجل", "online", "phone", "mobile", "location", "where", "live"])) {
        return {
          text: en
            ? "All Online Academy classes are 100% live & interactive online—so you can attend from anywhere using your phone, tablet, or computer, with flexible morning, afternoon, or evening schedules!"
            : "الدراسة في Online Academy إلكترونية ومباشرة 100% عن بُعد؛ يمكنك الحضور والتفاعل من أي مكان عبر هاتفك أو جهازك اللوحي أو الكمبيوتر، مع مرونة اختيار الفترة (صباحاً أو عصراً أو مساءً).",
          actions: `<a href="register.html" class="oa-msg-link">${en ? "Register Now" : "سجّل الآن"}</a>`,
          chips: DEFAULT_CHIPS
        };
      }

      // 10. Contact / WhatsApp / Instagram
      if (hasAny(norm, ["تواصل", "رقم", "واتس", "واتساب", "انستغرام", "انستقرام", "اداره", "خدمه", "contact", "whatsapp", "phone", "instagram", "support"])) {
        return {
          text: en
            ? "You can reach Online Academy directly via:\n• WhatsApp / Phone: 777113054\n• Instagram: @onlineacademy_hub1"
            : "يسعدنا تواصلك مع إدارة Online Academy عبر:\n• واتساب واتصال مباشر: 777113054\n• إنستغرام الرسمي: @onlineacademy_hub1",
          actions: `<a href="${makeWaLink("مرحباً Online Academy، أريد التواصل مع الإدارة.")}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "Open WhatsApp" : "محادثة واتساب"}</a><a href="contact.html" class="oa-msg-link">${en ? "Contact Page" : "صفحة التواصل"}</a>`,
          chips: DEFAULT_CHIPS
        };
      }

      // 11. Thanks / Bye
      if (hasAny(norm, ["شكرا", "مشكور", "يعطيك العافيه", "تسلم", "ممتاز", "رائع", "مع السلامه", "thanks", "thank", "awesome", "bye"])) {
        return {
          text: en
            ? `You're most welcome${greetName}! 🌟 I'm always here whenever you have another question about Online Academy.`
            : `العفو${greetName}! 🌟 يسعدني دائماً مساعدتك، وأنا موجود هنا في أي وقت لأي استفسار آخر حول Online Academy.`,
          actions: "",
          chips: DEFAULT_CHIPS
        };
      }

      // 12. Smart Fallback with instant WhatsApp handoff
      return {
        text: en
          ? `That's a great question${greetName}! For detailed personal assistance on "${rawQuery}", you can send your question directly to our team on WhatsApp with one tap, or pick a topic below:`
          : `سؤال ممتاز${greetName}! حتى تحصل على إجابة دقيقة ومباشرة بخصوص «${rawQuery}»، يمكنك إرسال سؤالك بضغطة واحدة لفريق Online Academy عبر واتساب وسنرد عليك فوراً، أو اختر من المواضيع أسفله:`,
        actions: `<a href="${makeWaLink("مرحباً Online Academy، لدي استفسار: " + rawQuery)}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "Send to WhatsApp" : "أرسل سؤالي لواتساب"}</a><a href="programs.html" class="oa-msg-link">${en ? "View Programs" : "البرامج التعليمية"}</a>`,
        chips: DEFAULT_CHIPS
      };
    }

    async function handleQuery(rawText) {
      const q = String(rawText || "").trim();
      if (!q) return;
      appendUserMessage(q);

      const typingEl = showTyping();

      // Check if the user typed a Certificate Serial Number (e.g., OA-2026-0001)
      const certMatch = q.match(/\bOA-[A-Za-z0-9-]{3,}\b/i);
      if (certMatch) {
        const result = await verifyCertInChat(certMatch[0].toUpperCase());
        typingEl.remove();
        streamBotMessage(result.text, result.actions, DEFAULT_CHIPS);
        return;
      }

      const reply = generateReply(q);
      setTimeout(() => {
        typingEl.remove();
        streamBotMessage(reply.text, reply.actions, reply.chips);
      }, 480);
    }

    let greeted = false;
    function openChat() {
      win.classList.add("open");
      if (!greeted) {
        greeted = true;
        const welcome = isEn()
          ? "Hello! 👋 I'm the Online Academy AI Assistant. Ask me about any of our 6 programs, get a personal recommendation, check how to enroll, or even type a certificate number (like OA-2026-0001) to verify it right here!"
          : "أهلاً بك! 👋 أنا المساعد الذكي لمنصة Online Academy.\nاسألني بحرية عن أي دورة، أو اطلب مني ترشيح الدورة الأنسب لك، أو حتى اكتب رقم شهادتك هنا مباشرة للتحقق منها فوراً!";
        streamBotMessage(welcome, "", DEFAULT_CHIPS);
      }
      setTimeout(() => inputEl.focus(), 180);
    }

    fab.addEventListener("click", () => {
      if (win.classList.contains("open")) {
        win.classList.remove("open");
      } else {
        openChat();
      }
    });

    win.querySelector("#oa-chat-close")?.addEventListener("click", () => win.classList.remove("open"));

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      handleQuery(inputEl.value);
      inputEl.value = "";
    });

    if (isEn()) {
      [fab, win].forEach((root) => {
        root.querySelectorAll("[data-ar][data-en]").forEach((el) => {
          el.textContent = el.getAttribute("data-en");
        });
        root.querySelectorAll("[data-placeholder-ar][data-placeholder-en]").forEach((el) => {
          el.placeholder = el.getAttribute("data-placeholder-en");
        });
      });
    }
  }

  /* Initialize Everything */
  document.addEventListener("DOMContentLoaded", () => {
    applyThemeColors();
    renderHeader();
    renderFooter();
    initHeroSlider();
    initLanguage();
    initThemeToggle();
    initMobileWelcome();
    initScrollReveal();
    initPWA();
    initSmartAssistant();
    initLightbox();
  });
})();
