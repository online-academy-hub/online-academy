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


  /* 12. Smart Instant Q&A Assistant Widget (Zero API / Editable via config.js) */
  function initSmartAssistant() {
    if (document.getElementById("oa-chat-fab")) return;

    const waNum = cfg.contact?.whatsappNumber || "967777113054";
    const kb = Array.isArray(cfg.assistantKB) ? cfg.assistantKB : [];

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
            <strong data-ar="مساعد Online Academy" data-en="Online Academy Assistant">مساعد Online Academy</strong>
            <span data-ar="إجابات فورية عن البرامج والتسجيل" data-en="Instant answers on programs & enrollment">إجابات فورية عن البرامج والتسجيل</span>
          </div>
        </div>
        <button type="button" class="oa-chat-close" id="oa-chat-close" aria-label="Close">✕</button>
      </div>
      <div class="oa-chat-messages" id="oa-chat-messages"></div>
      <div class="oa-chat-quick" id="oa-chat-quick">
        <button type="button" class="oa-quick-chip" data-q-ar="ما هي البرامج المتاحة؟" data-q-en="What programs do you offer?" data-ar="البرامج المتاحة" data-en="Programs">البرامج المتاحة</button>
        <button type="button" class="oa-quick-chip" data-q-ar="كيف أسجّل في دورة؟" data-q-en="How do I register?" data-ar="طريقة التسجيل" data-en="How to Register">طريقة التسجيل</button>
        <button type="button" class="oa-quick-chip" data-q-ar="التحقق من الشهادات" data-q-en="How to verify a certificate?" data-ar="الشهادات" data-en="Certificates">الشهادات</button>
        <button type="button" class="oa-quick-chip" data-q-ar="الرسوم والمواعيد" data-q-en="Fees and schedules" data-ar="الرسوم والمواعيد" data-en="Fees & Dates">الرسوم والمواعيد</button>
      </div>
      <form class="oa-chat-form" id="oa-chat-form">
        <input type="text" class="oa-chat-input" id="oa-chat-input" autocomplete="off"
          placeholder="اكتب سؤالك هنا..."
          data-placeholder-ar="اكتب سؤالك هنا..."
          data-placeholder-en="Type your question...">
        <button type="submit" class="oa-chat-send" data-ar="إرسال" data-en="Send">إرسال</button>
      </form>
    `;
    document.body.appendChild(win);

    const msgsEl = win.querySelector("#oa-chat-messages");
    const inputEl = win.querySelector("#oa-chat-input");
    const formEl = win.querySelector("#oa-chat-form");

    function isEn() {
      return (localStorage.getItem(STORAGE_LANG_KEY) || "ar") === "en";
    }

    function normalizeText(str) {
      return String(str || "")
        .toLowerCase()
        .replace(/[أإآ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/ى/g, "ي")
        .replace(/[ًٌٍَُِّْ]/g, "")
        .trim();
    }

    function appendMessage(role, text, actionsHtml) {
      const div = document.createElement("div");
      div.className = "oa-msg " + role;
      const safe = String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\n/g, "<br>");
      div.innerHTML = safe + (actionsHtml ? `<div class="oa-msg-actions">${actionsHtml}</div>` : "");
      msgsEl.appendChild(div);
      msgsEl.scrollTop = msgsEl.scrollHeight;
    }

    function findBestAnswer(query) {
      const norm = normalizeText(query);
      let best = null;
      let bestScore = 0;

      for (const item of kb) {
        let score = 0;
        for (const kw of item.keywords || []) {
          const nkw = normalizeText(kw);
          if (nkw && norm.includes(nkw)) {
            score += nkw.length >= 4 ? 2 : 1;
          }
        }
        if (score > bestScore) {
          bestScore = score;
          best = item;
        }
      }
      return best;
    }

    function handleQuery(rawText) {
      const q = String(rawText || "").trim();
      if (!q) return;
      appendMessage("user", q, "");

      const en = isEn();
      const match = findBestAnswer(q);

      if (match) {
        let actions = "";
        if (match.linkHref) {
          actions += `<a href="${match.linkHref}" class="oa-msg-link">${en ? (match.linkEn || "Open") : (match.linkAr || "عرض")}</a>`;
        }
        if (match.showWhatsApp) {
          const waHref = `https://wa.me/${waNum}?text=${encodeURIComponent("مرحباً Online Academy، لدي استفسار: " + q)}`;
          actions += `<a href="${waHref}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "WhatsApp" : "واتساب"}</a>`;
        }
        appendMessage("bot", en ? match.en : match.ar, actions);
      } else {
        const waHref = `https://wa.me/${waNum}?text=${encodeURIComponent("مرحباً Online Academy، استفساري هو: " + q)}`;
        const fallbackText = en
          ? "I didn't find an exact answer for that yet. You can send your question directly to our team on WhatsApp and we'll reply right away!"
          : "لم أجد إجابة محددة لهذا السؤال حالياً، لكن يمكنك إرسال سؤالك مباشرة لفريق Online Academy عبر واتساب وسنرد عليك فوراً:";
        const actions = `<a href="${waHref}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "Send to WhatsApp" : "أرسل سؤالي عبر واتساب"}</a>`;
        appendMessage("bot", fallbackText, actions);
      }
    }

    // Welcome message on first open
    let greeted = false;
    function openChat() {
      win.classList.add("open");
      if (!greeted) {
        greeted = true;
        appendMessage(
          "bot",
          isEn()
            ? "Hello! 👋 I'm the Online Academy Assistant. Ask me about our programs, registration, fees, or certificates."
            : "مرحباً بك! 👋 أنا مساعد Online Academy الذكي. اسألني عن البرامج التعليمية، طريقة التسجيل، الرسوم، أو الشهادات.",
          ""
        );
      }
      setTimeout(() => inputEl.focus(), 150);
    }

    fab.addEventListener("click", () => {
      if (win.classList.contains("open")) {
        win.classList.remove("open");
      } else {
        openChat();
      }
    });

    win.querySelector("#oa-chat-close")?.addEventListener("click", () => win.classList.remove("open"));

    win.querySelectorAll(".oa-quick-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const q = isEn() ? chip.getAttribute("data-q-en") : chip.getAttribute("data-q-ar");
        handleQuery(q);
      });
    });

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      handleQuery(inputEl.value);
      inputEl.value = "";
    });

    // Apply current language immediately to newly injected elements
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
