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
    // --oa-tint is controlled by CSS so Dark Mode switches cleanly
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

    // Floating WhatsApp button removed per user request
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

      // إخفاء تلقائي ناعم لبانر التثبيت بعد 30 ثانية حتى لا يغطي أزرار التسجيل
      const autoHideTimer = setTimeout(() => {
        if (banner && banner.parentNode) {
          banner.style.transition = "opacity 0.45s ease, transform 0.45s ease";
          banner.style.opacity = "0";
          banner.style.transform = "translateY(14px)";
          setTimeout(() => banner.remove(), 460);
        }
      }, 30000);
      banner.addEventListener("mouseenter", () => clearTimeout(autoHideTimer), { once: true });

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


  /* 12. Super Conversational AI Assistant (Real Dialogues, Founder Info, "Didn't Understand" Simplifier, Context Memory & Live Cert Lookup) */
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
        summaryAr: "برنامج اللغة الإنجليزية يبني معك القراءة والكتابة والاستماع والقواعد من الصفر وحتى الإتقان عبر 3 مستويات متدرجة.",
        simpleAr: "ببساطة شديدة 👇\nدورة اللغة الإنجليزية تعلّمك الإنجليزية خطوة بخطوة:\n1️⃣ لو مستواك صفر: نبدأ بالحروف والكلمات والجمل البسيطة.\n2️⃣ لو عندك أساس: نطوّر القراءة والكتابة والفهم.\n3️⃣ لو مستواك جيد: نوصلك للإتقان الأكاديمي والمهني.\nوكل الدروس مباشرة أونلاين من جوالك أو كمبيوترك!",
        summaryEn: "Our English Language program builds reading, writing, listening, and grammar step by step across 3 levels.",
        simpleEn: "Simply put: We teach you English step by step online—from beginner foundations up to advanced fluency, live from your phone or computer!",
        levelsAr: "مسارات برنامج اللغة الإنجليزية:\n• التأسيسي: الحروف، الأصوات، المفردات الأساسية، وتكوين الجمل.\n• المتوسط: قراءة النصوص، الكتابة، والتعبير بثقة.\n• المتقدم: الكتابة الاحترافية ومناقشة الموضوعات الأكاديمية والمهنية.",
        levelsEn: "• Beginner: Foundations & everyday sentences\n• Intermediate: Reading, writing & fluency\n• Advanced: Professional & academic mastery",
        keywords: ["انجليزي", "انجليزيه", "لغه", "قواعد", "تاسيس", "english", "grammar"]
      },
      conversation: {
        id: "conversation",
        ar: "المحادثة والنطق",
        en: "Conversation & Pronunciation",
        href: "conversation.html",
        summaryAr: "برنامج المحادثة والنطق يعتمد على جلسات حوارية مباشرة لكسر الخجل، تصحيح النطق، والتحدث بطلاقة في الحياة والعمل.",
        simpleAr: "ببساطة شديدة 👇\nهذه الدورة مخصصة للكلام والنطق فقط بدون حشو نظري:\n1️⃣ تتكلم إنجليزي في كل جلسة مباشرة.\n2️⃣ نصحح لك نطق الكلمات ومخارج الحروف فوراً.\n3️⃣ تتدرب على مواقف حقيقية (تعارف، سفر، مقابلات عمل).",
        summaryEn: "Conversation & Pronunciation focuses on live speaking practice, phonetics, and real-life fluency.",
        simpleEn: "Simply put: Pure live speaking practice! You talk in every session, get instant pronunciation feedback, and practice real-life dialogues.",
        levelsAr: "مسارات المحادثة والنطق:\n• محادثة الحياة اليومية (السفر والتعارف والمواقف اليومية).\n• تصحيح النطق والصوتيات (مخارج الحروف والربط الصوتي).\n• المحادثة المهنية والمقابلات الوظيفية.",
        levelsEn: "• Everyday Speaking\n• Pronunciation & Phonetics Lab\n• Professional Fluency & Interviews",
        keywords: ["محادثه", "نطق", "تحدث", "طلاقه", "اتكلم", "مقابله", "صوتيات", "conversation", "speaking", "pronunciation", "fluency"]
      },
      translation: {
        id: "translation",
        ar: "الترجمة",
        en: "Translation",
        href: "translation.html",
        summaryAr: "برنامج الترجمة يؤهلك عملياً لترجمة النصوص العامة والإدارية والأكاديمية بين العربية والإنجليزية باحترافية.",
        simpleAr: "ببساطة شديدة 👇\nدورة الترجمة تعلّمك كيف تترجم نصوصاً حقيقية بين العربي والإنجليزي بأسلوب احترافي (وليس ترجمة حرفية ركيكة)، وتشمل المقالات، الرسائل الرسمية، السير الذاتية، والمراجعة اللغوية.",
        summaryEn: "The Translation program trains you in general, administrative, and academic Arabic-English translation.",
        simpleEn: "Simply put: You learn to translate real Arabic and English documents professionally—articles, business emails, CVs, and proofreading.",
        levelsAr: "مستويات برنامج الترجمة:\n• أسس الترجمة العامة وفهم السياق.\n• الترجمة الإدارية والتجارية (المراسلات والتقارير والسير الذاتية).\n• التحرير والمراجعة اللغوية وبناء المسارد.",
        levelsEn: "• General Translation\n• Business & Administrative Translation\n• Editing & Quality Assurance",
        keywords: ["ترجمه", "مترجم", "نصوص", "translation", "translator"]
      },
      kids: {
        id: "kids",
        ar: "الإنجليزية للأطفال",
        en: "English for Kids",
        href: "kids-english.html",
        summaryAr: "برنامج الإنجليزية للأطفال مصمم بأسلوب ممتع وتفاعلي يعتمد على الأصوات (Phonics) والقصص والألعاب التعليمية.",
        simpleAr: "ببساطة شديدة 👇\nنعلّم طفلك الإنجليزية بدون ملل عبر القصص والأصوات (Phonics) والألعاب التفاعلية، حتى يحب اللغة ويبدأ يقرأ ويتكلم جمل بسيطة بثقة، مع متابعة مستمرة معك كولي أمر.",
        summaryEn: "English for Kids uses phonics, stories, and interactive games to build a joyful foundation.",
        simpleEn: "Simply put: Fun, story-based English lessons with phonics and games so your child loves learning and speaks with confidence.",
        levelsAr: "مراحل الإنجليزية للأطفال:\n• التأسيس والأصوات (Phonics) والمفردات.\n• القراءة المبكرة وتكوين الجمل البسيطة.\n• التحدث والتعبير بثقة عبر أنشطة ممتعة.",
        levelsEn: "• Early Phonics\n• Early Readers\n• Confident Young Speakers",
        keywords: ["اطفال", "طفل", "ابني", "بنتي", "اولاد", "عيال", "صغار", "ابتدائي", "kids", "children", "child", "phonics"]
      },
      icdl: {
        id: "icdl",
        ar: "الحاسوب وICDL",
        en: "Computer & ICDL",
        href: "icdl.html",
        summaryAr: "برنامج الحاسوب وICDL يؤهلك لسوق العمل عبر إتقان Windows وWord وExcel وPowerPoint والإنترنت.",
        simpleAr: "ببساطة شديدة 👇\nنعلّمك من الصفر كيف تستخدم الكمبيوتر للعمل والدراسة:\n• كتابة وتنسيق التقارير والبحوث في Word.\n• عمل الجداول والحسابات في Excel.\n• تصميم العروض في PowerPoint وإدارة الملفات والإنترنت.",
        summaryEn: "Computer & ICDL equips you with Windows, Word, Excel, PowerPoint, and essential workplace skills.",
        simpleEn: "Simply put: Hands-on computer training from scratch—Word documents, Excel spreadsheets, PowerPoint slides, and Windows essentials.",
        levelsAr: "وحدات الحاسوب وICDL:\n• أساسيات الحاسوب ونظام Windows والإنترنت.\n• إنتاجية المستندات والعروض (Word وPowerPoint).\n• جداول البيانات والدوال والتقارير في Excel.",
        levelsEn: "• Windows & Web Basics\n• Word & PowerPoint\n• Excel Spreadsheets",
        keywords: ["حاسوب", "كمبيوتر", "اوفيس", "وورد", "اكسل", "بوربوينت", "مكتب", "icdl", "computer", "office", "excel", "word"]
      },
      ai: {
        id: "ai",
        ar: "الذكاء الاصطناعي",
        en: "Artificial Intelligence",
        href: "ai.html",
        summaryAr: "برنامج الذكاء الاصطناعي يعلمك توظيف أحدث أدوات AI وهندسة الأوامر لمضاعفة إنتاجيتك في الدراسة والعمل.",
        simpleAr: "ببساطة شديدة 👇\nتتعلّم في هذه الدورة كيف تستخدم أدوات الذكاء الاصطناعي (مثل ChatGPT وGemini وغيرها) بذكاء لتلخيص الدروس، كتابة التقارير، تصميم المحتوى، وإنجاز شغلك في ربع الوقت!",
        summaryEn: "Our AI program teaches modern AI tools and prompt engineering for study and workplace productivity.",
        simpleEn: "Simply put: Learn how to use modern AI tools to write reports, summarize research, create content, and save hours every day!",
        levelsAr: "مستويات الذكاء الاصطناعي:\n• مدخل إلى الذكاء الاصطناعي وأهم الأدوات العملية.\n• هندسة الأوامر الاحترافية (Prompt Engineering).\n• مشاريع وتطبيقات عملية لبناء سير عمل ذكي.",
        levelsEn: "• AI Foundations\n• Prompt Engineering\n• Applied AI Workflows",
        keywords: ["ذكاء", "اصطناعي", "برومبت", "اوامر", "ai", "chatgpt", "gemini", "prompt"]
      }
    };

    const state = {
      lastCourse: null,
      lastTopic: "welcome",
      pendingAction: null,
      userName: null
    };

    const fab = document.createElement("button");
    fab.type = "button";
    fab.id = "oa-chat-fab";
    fab.className = "oa-chat-fab";
    fab.setAttribute("aria-label", "Open Online Academy Assistant");
    fab.innerHTML = `<i class="oa-fab-icon-wrap" aria-hidden="true"><svg class="oa-ai-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 2.5C12.35 6.8 14.2 8.65 18.5 9C14.2 9.35 12.35 11.2 12 15.5C11.65 11.2 9.8 9.35 5.5 9C9.8 8.65 11.65 6.8 12 2.5Z" fill="currentColor"/><path d="M18.2 13.8C18.4 15.8 19.2 16.6 21.2 16.8C19.2 17 18.4 17.8 18.2 19.8C18 17.8 17.2 17 15.2 16.8C17.2 16.6 18 15.8 18.2 13.8Z" fill="currentColor" opacity="0.92"/><path d="M6.2 15C6.35 16.4 6.95 17 8.35 17.15C6.95 17.3 6.35 17.9 6.2 19.3C6.05 17.9 5.45 17.3 4.05 17.15C5.45 17 6.05 16.4 6.2 15Z" fill="currentColor" opacity="0.78"/></svg></i><em class="oa-fab-dot" aria-hidden="true"></em><span class="oa-fab-label" data-ar="اسأل المساعد" data-en="Ask Assistant">اسأل المساعد</span>`;
    document.body.appendChild(fab);

    const win = document.createElement("div");
    win.id = "oa-chat-window";
    win.className = "oa-chat-window";
    win.innerHTML = `
      <div class="oa-chat-header">
        <div class="oa-chat-header-info">
          <div class="oa-chat-avatar"><svg class="oa-ai-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 2.5C12.35 6.8 14.2 8.65 18.5 9C14.2 9.35 12.35 11.2 12 15.5C11.65 11.2 9.8 9.35 5.5 9C9.8 8.65 11.65 6.8 12 2.5Z" fill="currentColor"/><path d="M18.2 13.8C18.4 15.8 19.2 16.6 21.2 16.8C19.2 17 18.4 17.8 18.2 19.8C18 17.8 17.2 17 15.2 16.8C17.2 16.6 18 15.8 18.2 13.8Z" fill="currentColor" opacity="0.92"/><path d="M6.2 15C6.35 16.4 6.95 17 8.35 17.15C6.95 17.3 6.35 17.9 6.2 19.3C6.05 17.9 5.45 17.3 4.05 17.15C5.45 17 6.05 16.4 6.2 15Z" fill="currentColor" opacity="0.78"/></svg></div>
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
          placeholder="اكتب سؤالك هنا بحرية..."
          data-placeholder-ar="اكتب سؤالك هنا بحرية..."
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
      { ar: "من مالك المنصة؟", en: "Who Founded It?", qAr: "من مالك المنصة؟", qEn: "Who owns Online Academy?" },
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
      }, 28);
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
      state.lastTopic = "certificate";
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
            : `❌ لم أجد شهادة مطابقة للرقم «${certId}» في السجل الرسمي. تأكد من كتابة الرقم بدقة أو تواصل معنا عبر واتساب للمساعدة.`,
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

      // Extract user's name if introduced
      const nameMatchAr = rawQuery.match(/(?:اسمي|انا اسمي)\s+([\u0600-\u06FFa-zA-Z]{2,20})/);
      const nameMatchEn = rawQuery.match(/(?:my name is|i am|i'm)\s+([a-zA-Z]{2,20})/i);
      if (nameMatchAr) state.userName = nameMatchAr[1];
      if (nameMatchEn) state.userName = nameMatchEn[1];
      const greetName = state.userName ? (en ? `, ${state.userName}` : ` يا ${state.userName}`) : "";

      // Detect course mentioned in this message
      const mentionedCourse = detectCourse(norm);
      if (mentionedCourse) state.lastCourse = mentionedCourse;
      const activeCourse = mentionedCourse || state.lastCourse;

      // 0. "I didn't understand" / Explain simpler / Clarify
      if (hasAny(norm, ["مافهمت", "ما فهمت", "مش فاهم", "مو فاهم", "لم افهم", "وضح", "بسط", "اشرح", "عيد", "ايش تقصد", "يعني ايش", "dont understand", "don't understand", "confused", "explain simpler", "clarify"])) {
        if (state.lastTopic === "register") {
          return {
            text: en
              ? "Let me make it super simple! To register, you only need ONE step:\n1) Tap the green WhatsApp button below, send the ready message, and our team will handle everything for you!\nOR tap Google Form, enter your name & phone, and hit Submit."
              : `أبشر${greetName}، خلّني أبسّطها لك في خطوة واحدة بس 👇\nعندك طريقتين أسهل من بعض:\n1️⃣ اضغط زر «واتساب» الأخضر تحت، وأرسل الرسالة الجاهزة، وفريقنا بيسجّلك مباشرة.\n2️⃣ أو اضغط «جوجل فورم»، اكتب اسمك ورقمك واختر الدورة واضغط إرسال.\nأي طريقة تفضّل منهم؟`,
            actions: `<a href="${makeWaLink("مرحباً Online Academy، أرغب في التسجيل وأحتاج مساعدة.")}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "Register via WhatsApp" : "سجّلني عبر واتساب"}</a><a href="${formUrl}" target="_blank" rel="noopener" class="oa-msg-link">📝 ${en ? "Google Form" : "جوجل فورم"}</a>`,
            chips: DEFAULT_CHIPS
          };
        }
        if (state.lastTopic === "certificate") {
          return {
            text: en
              ? "Very simply: every certificate has a code printed on it (like OA-2026-0001). Just type that code here in chat or on the Verify page, and you'll immediately see if it's authentic!"
              : `ببساطة شديدة${greetName} 👇\nكل شهادة من Online Academy عليها رقم مكتوب (مثل OA-2026-0001).\nفقط اكتب هذا الرقم هنا في الشات أو في صفحة «التحقق من الشهادات»، وسيظهر لك فوراً اسم الطالب والبرنامج وتأكيد أن الشهادة صحيحة 100%!`,
            actions: `<a href="verify.html" class="oa-msg-link">${en ? "Verify Page" : "صفحة التحقق"}</a>`,
            chips: DEFAULT_CHIPS
          };
        }
        if (state.lastCourse) {
          return {
            text: en ? state.lastCourse.simpleEn : state.lastCourse.simpleAr,
            actions: `<a href="${state.lastCourse.href}" class="oa-msg-link">${en ? "Program Page" : "صفحة البرنامج"}</a><a href="${makeWaLink("مرحباً Online Academy، أرغب في الاستفسار عن دورة: " + state.lastCourse.ar)}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "Ask on WhatsApp" : "تواصل بواتساب"}</a>`,
            chips: [
              { ar: "فهمت، كيف أسجّل؟", en: "Got it, register me", qAr: "كيف أسجّل فيها؟", qEn: "How do I register?" },
              { ar: "كم الرسوم؟", en: "Fees?", qAr: "كم الرسوم والمواعيد؟", qEn: "Fees and dates?" },
              { ar: "برامج أخرى", en: "Other Programs", qAr: "ما هي البرامج المتاحة؟", qEn: "All programs" }
            ]
          };
        }
        return {
          text: en
            ? "No problem at all! Let me make it super easy: Online Academy is an online learning platform where you study live from your phone or laptop in English, Conversation, Translation, Kids English, ICDL, or AI. Just tell me which topic interests you and I'll explain it in 2 simple lines!"
            : `ولا يهمك أبداً${greetName}! خلّني أشرح لك ببساطة تامة 👇\nOnline Academy هي أكاديمية تدرس فيها أونلاين من جوالك أو كمبيوترك في 6 مجالات: الإنجليزي، المحادثة، الترجمة، إنجليزي الأطفال، الحاسوب، والذكاء الاصطناعي.\nقول لي بس: إيش اللي نفسك تتعلمه الآن وأنا أرتّب لك كل شيء خطوة بخطوة؟`,
          actions: `<a href="programs.html" class="oa-msg-link">${en ? "See Programs" : "شاهد البرامج"}</a>`,
          chips: DEFAULT_CHIPS
        };
      }

      // 1. Founder / Owner / Director ("من مالك المنصة / متالك / صاحب / مؤسس / مدير")
      if (hasAny(norm, ["مالك", "متالك", "مؤسس", "صاحب", "مدير", "رئيس", "انشا", "اسس", "عبدالرحمن", "عبد الرحمن", "حيدر", "owner", "founder", "ceo", "director", "who owns", "who created", "who made"])) {
        state.lastTopic = "founder";
        return {
          text: en
            ? "The owner and founder of Online Academy is Translator Abdulrahman Haidar (المترجم عبد الرحمن حيدر). You can reach the academy administration directly via WhatsApp (777113054) or Instagram (@onlineacademy_hub1)."
            : `مالك ومؤسس منصة Online Academy هو **المترجم عبد الرحمن حيدر**. 🌟\nتسعى المنصة بإشرافه لتقديم تعليم إلكتروني احترافي في اللغات والترجمة والحاسوب والذكاء الاصطناعي بشهادات موثّقة.\nيمكنك التواصل مع إدارة الأكاديمية مباشرة عبر واتساب (777113054).`,
          actions: `<a href="${makeWaLink("مرحباً أستاذ عبد الرحمن، أرغب في التواصل مع إدارة Online Academy.")}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "WhatsApp Management" : "تواصل عبر واتساب"}</a><a href="about.html" class="oa-msg-link">${en ? "About Academy" : "عن الأكاديمية"}</a>`,
          chips: DEFAULT_CHIPS
        };
      }

      // 2. Who are you / How are you / Greetings (ALWAYS replies warmly to any form of Salam!)
      if (hasAny(norm, ["سلام", "السلام", "وعليكم", "مرحبا", "اهلا", "هلا", "يا هلا", "مساء", "صباح", "هاي", "هلو", "كيف حالك", "كيفك", "شخبارك", "اخبارك", "hello", "hi", "hey", "how are you"])) {
        const isSalam = hasAny(norm, ["سلام", "السلام"]);
        const isHowAreYou = hasAny(norm, ["كيف حالك", "كيفك", "شخبارك", "اخبارك", "how are you"]);
        // Only short-circuit as pure greeting if they didn't ALSO ask about a specific course/fee/cert
        if (!mentionedCourse && !hasAny(norm, ["سعر", "رسوم", "تسجيل", "شهاده", "برامج", "دورات", "مالك", "مؤسس"])) {
          let replyAr = "";
          if (isSalam && isHowAreYou) {
            replyAr = `وعليكم السلام ورحمة الله وبركاته${greetName}! بخير والحمد لله، يسعدني جداً خدمتك في Online Academy. 😊\nكيف أقدر أساعدك اليوم؟ هل تبحث عن دورة معينة أم تريد التسجيل؟`;
          } else if (isSalam) {
            replyAr = `وعليكم السلام ورحمة الله وبركاته${greetName}! أهلاً وسهلاً بك في Online Academy. 🌹\nتفضّل، كيف أقدر أساعدك اليوم؟`;
          } else if (isHowAreYou) {
            replyAr = `الحمد لله بأفضل حال${greetName}! 😊 أنا جاهز لمساعدتك في كل ما يخص دورات وتسجيل وشهادات Online Academy. ماذا تحب أن تعرف؟`;
          } else {
            replyAr = `أهلاً وسهلاً بك${greetName} في Online Academy! 👋\nيسعدني مساعدتك اليوم — اسألني عن أي دورة أو عن طريقة التسجيل أو الشهادات!`;
          }
          const replyEn = `Hello${greetName}! 👋 Doing great and happy to help you with Online Academy. What would you like to know today?`;
          return {
            text: en ? replyEn : replyAr,
            actions: "",
            chips: DEFAULT_CHIPS
          };
        }
      }

      // 3. Who are you (bot identity)
      if (hasAny(norm, ["من انت", "مين انت", "انت روبوت", "انت انسان", "اسمك ايه", "ايش اسمك", "who are you", "are you a bot"])) {
        return {
          text: en
            ? "I'm the Smart Assistant of Online Academy! I'm here 24/7 to answer your questions about our programs, help you pick the right course, register you, and even verify certificates instantly."
            : "أنا المساعد الذكي الرسمي لمنصة Online Academy! 🤖\nموجود هنا 24 ساعة لأجيب عن أسئلتك، أرشّح لك الدورة الأنسب، أساعدك في التسجيل، وأتحقق من شهادتك فوراً!",
          actions: "",
          chips: DEFAULT_CHIPS
        };
      }

      // 4. Affirmative reply ("نعم / ايوه / تمام / موافق / اوكي / يلا") following a previous question
      if (hasAny(norm, ["نعم", "ايوه", "ايوة", "ايوا", "تمام", "موافق", "اوكي", "اوك", "يلا", "اكيد", "طيب", "yes", "yeah", "sure", "ok", "okay"]) && norm.split(" ").length <= 3) {
        if (state.pendingAction === "course_levels" && state.lastCourse) {
          state.pendingAction = "course_register";
          return {
            text: en
              ? `Here are the levels of ${state.lastCourse.en}:\n${state.lastCourse.levelsEn}\n\nWould you like to register now?`
              : `إليك مستويات ومسارات دورة ${state.lastCourse.ar}:\n${state.lastCourse.levelsAr}\n\nهل تحب أن أسجّلك فيها الآن عبر واتساب أو جوجل فورم؟`,
            actions: `<a href="${makeWaLink("مرحباً Online Academy، أرغب في التسجيل في دورة: " + state.lastCourse.ar)}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "Register via WhatsApp" : "سجّلني بواتساب"}</a><a href="${formUrl}" target="_blank" rel="noopener" class="oa-msg-link">📝 ${en ? "Google Form" : "جوجل فورم"}</a>`,
            chips: DEFAULT_CHIPS
          };
        }
        if (state.pendingAction === "course_register" && state.lastCourse) {
          state.pendingAction = null;
          state.lastTopic = "register";
          return {
            text: en
              ? `Awesome! Tap either button below to complete your enrollment in ${state.lastCourse.en} right away:`
              : `ممتاز${greetName}! اضغط على الطريقة التي تفضّلها لتسجيلك فوراً في دورة ${state.lastCourse.ar}:`,
            actions: `<a href="${makeWaLink("مرحباً Online Academy، أرغب في التسجيل في دورة: " + state.lastCourse.ar)}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "WhatsApp" : "التسجيل عبر واتساب"}</a><a href="${formUrl}" target="_blank" rel="noopener" class="oa-msg-link">📝 ${en ? "Google Form" : "نموذج جوجل فورم"}</a>`,
            chips: DEFAULT_CHIPS
          };
        }
        return {
          text: en
            ? "Great! Choose one of the quick options below or tell me what you'd like to do next."
            : `جميل جداً${greetName}! اختر من الأزرار أدناه أو اكتب لي ما تريد معرفته الآن.`,
          actions: "",
          chips: DEFAULT_CHIPS
        };
      }

      // 5. Levels / Details of active course
      if (activeCourse && hasAny(norm, ["مستوى", "مستويات", "منهج", "محتوى", "محاور", "ندرس", "اتعلم", "تفاصيل", "ايش فيها", "levels", "curriculum", "syllabus", "modules"])) {
        state.lastTopic = "course";
        state.pendingAction = "course_register";
        return {
          text: en
            ? `Here is the structure of ${activeCourse.en}:\n${activeCourse.levelsEn}\n\nWould you like to register now?`
            : `إليك مسارات ومستويات برنامج ${activeCourse.ar}:\n${activeCourse.levelsAr}\n\nهل تحب التسجيل فيها الآن؟`,
          actions: `<a href="${activeCourse.href}" class="oa-msg-link">${en ? "Full Program Page" : "صفحة البرنامج"}</a><a href="${makeWaLink("مرحباً Online Academy، أرغب في التسجيل في دورة: " + activeCourse.ar)}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "Register via WhatsApp" : "سجّل عبر واتساب"}</a>`,
          chips: [
            { ar: "نعم، سجّلني", en: "Yes, Register Me", qAr: "نعم", qEn: "Yes" },
            { ar: "الرسوم والمواعيد", en: "Fees & Dates", qAr: "كم الرسوم والمواعيد؟", qEn: "What are the fees and schedule?" },
            { ar: "ما فهمت، بسّطها", en: "Explain Simpler", qAr: "ما فهمت، وضح أكثر", qEn: "Explain simpler" }
          ]
        };
      }

      // 6. Fees / Price / Schedules / Duration
      if (hasAny(norm, ["سعر", "اسعار", "رسوم", "تكلفه", "بكم", "كم", "فلوس", "دفع", "قسط", "تخفيض", "خصم", "موعد", "مواعيد", "متى", "وقت", "مده", "كم شهر", "price", "fees", "cost", "discount", "schedule", "duration", "when"])) {
        state.lastTopic = "fees";
        const courseNoteAr = activeCourse ? ` لدورة «${activeCourse.ar}»` : "";
        const courseNoteEn = activeCourse ? ` for ${activeCourse.en}` : "";
        const waMsg = activeCourse
          ? `مرحباً Online Academy، أريد معرفة الرسوم ومواعيد الدفعة القادمة لدورة: ${activeCourse.ar}`
          : "مرحباً Online Academy، أريد معرفة الرسوم ومواعيد الدفعات القادمة.";
        return {
          text: en
            ? `For exact current fees, discounts, and next cohort dates${courseNoteEn}, our admissions team shares them directly on WhatsApp (777113054). You can also choose morning, afternoon, or evening classes when registering.`
            : `لمعرفة الرسوم الدقيقة والعروض الحالية وموعد الدفعة القادمة${courseNoteAr}، يزودك فريق القبول بها مباشرة عبر واتساب (777113054).\nكما يمكنك اختيار الفترة المناسبة لك (صباحاً / عصراً / مساءً) في نموذج التسجيل.`,
          actions: `<a href="${makeWaLink(waMsg)}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "Ask Fees on WhatsApp" : "اسأل عن الرسوم بواتساب"}</a><a href="${formUrl}" target="_blank" rel="noopener" class="oa-msg-link">📝 ${en ? "Google Form" : "نموذج التسجيل"}</a>`,
          chips: DEFAULT_CHIPS
        };
      }

      // 7. Registration
      if (hasAny(norm, ["تسجيل", "اسجل", "سجلني", "التحاق", "اشتراك", "انضم", "ابدا", "فورم", "نموذج", "register", "enroll", "join", "signup"])) {
        state.lastTopic = "register";
        const cName = activeCourse ? activeCourse.ar : "";
        const waMsg = cName
          ? `مرحباً Online Academy، أرغب في التسجيل في دورة: ${cName}`
          : "مرحباً Online Academy، أرغب في التسجيل في أحد البرامج التعليمية.";
        return {
          text: en
            ? `Enrolling${activeCourse ? ` in ${activeCourse.en}` : ""} takes less than 1 minute! Choose either our official Google Form or WhatsApp below:`
            : `التسجيل${cName ? ` في دورة ${cName}` : ""} سهل ويستغرق أقل من دقيقة! اختر الطريقة الأنسب لك من الزرين أدناه:`,
          actions: `<a href="${makeWaLink(waMsg)}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "WhatsApp Registration" : "التسجيل عبر واتساب"}</a><a href="${formUrl}" target="_blank" rel="noopener" class="oa-msg-link">📝 ${en ? "Google Form" : "التسجيل بجوجل فورم"}</a>`,
          chips: DEFAULT_CHIPS
        };
      }

      // 8. Smart Course Recommendation
      if (hasAny(norm, ["انسب", "مناسب", "اختار", "ترشح", "نصيحه", "توصيه", "وظيفه", "شغل", "عمل", "مبتدئ", "ضعيف", "صفر", "تحديد مستوى", "recommend", "choose", "beginner", "job", "career", "placement"])) {
        if (hasAny(norm, ["وظيفه", "شغل", "عمل", "سوق", "مكتب", "job", "career", "work"])) {
          state.lastCourse = COURSES.icdl;
          state.lastTopic = "course";
          return {
            text: en
              ? "For workplace & career readiness, I strongly recommend:\n• Computer & ICDL (Word, Excel, PowerPoint)\n• Artificial Intelligence (boost productivity)\n• English Language or Translation."
              : `لتجهيز نفسك بقوة لسوق العمل والوظائف${greetName}، أنصحك بهذه المسارات:\n• الحاسوب وICDL (لإتقان Word وExcel وPowerPoint).\n• الذكاء الاصطناعي (لمضاعفة إنتاجيتك اليومية).\n• اللغة الإنجليزية أو الترجمة إذا كان مجالك يتطلب لغة إنجليزية.`,
            actions: `<a href="icdl.html" class="oa-msg-link">${en ? "ICDL" : "الحاسوب وICDL"}</a><a href="ai.html" class="oa-msg-link">${en ? "AI" : "الذكاء الاصطناعي"}</a><a href="english.html" class="oa-msg-link">${en ? "English" : "الإنجليزية"}</a>`,
            chips: [
              { ar: "مستويات ICDL", en: "ICDL Levels", qAr: "ما مستويات الحاسوب وICDL؟", qEn: "What are the ICDL modules?" },
              { ar: "مستويات الذكاء الاصطناعي", en: "AI Levels", qAr: "ما مستويات الذكاء الاصطناعي؟", qEn: "What are the AI levels?" },
              { ar: "التسجيل الآن", en: "Register", qAr: "كيف أسجّل؟", qEn: "How do I register?" }
            ]
          };
        }
        if (hasAny(norm, ["مبتدئ", "ضعيف", "صفر", "تحديد مستوى", "beginner", "placement"])) {
          state.lastCourse = COURSES.english;
          state.lastTopic = "course";
          return {
            text: en
              ? "No worries at all! Our programs start from zero. Choose 'Need Placement Assessment' in the form or message us on WhatsApp and we'll place you in the right level."
              : `لا تقلق أبداً${greetName}! برامجنا تبدأ معك من الصفر خطوة بخطوة.\nعند التسجيل اختر «أحتاج تحديد مستوى» في النموذج، أو راسلنا بواتساب لنحدد لك المستوى الأنسب بدقة.`,
            actions: `<a href="english.html" class="oa-msg-link">${en ? "English Foundations" : "برنامج اللغة الإنجليزية"}</a><a href="${makeWaLink("مرحباً Online Academy، أرغب في تحديد مستواي والتسجيل في الدورة المناسبة.")}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "WhatsApp Placement" : "تحديد المستوى بواتساب"}</a>`,
            chips: DEFAULT_CHIPS
          };
        }
        return {
          text: en
            ? "I'd love to help you choose! What's your main goal:\n1) Learn English or speak fluently?\n2) A fun course for your child?\n3) Career skills (ICDL, Translation, or AI)?"
            : `يسعدني مساعدتك في الاختيار${greetName}! أخبرني ما هو هدفك الرئيسي:\n• تطوير الإنجليزية أو التحدث بطلاقة؟\n• تأسيس طفلك في الإنجليزية؟\n• مهارات للعمل والدراسة (الحاسوب وICDL، الترجمة، أو الذكاء الاصطناعي)؟`,
          actions: `<a href="programs.html" class="oa-msg-link">${en ? "Compare Programs" : "استعرض البرامج الستة"}</a>`,
          chips: [
            { ar: "تعلّم الإنجليزي من الصفر", en: "Learn English", qAr: "أنا مبتدئ وأريد تعلم الإنجليزي", qEn: "I am a beginner in English" },
            { ar: "دورات للعمل والوظيفة", en: "Career Skills", qAr: "أريد دورات للعمل والوظيفة", qEn: "Courses for job and career" },
            { ar: "دورة لطفلي", en: "For My Child", qAr: "أريد دورة إنجليزي لطفلي", qEn: "English course for my child" }
          ]
        };
      }

      // 9. Specific Course Mentioned
      if (mentionedCourse) {
        state.lastTopic = "course";
        state.pendingAction = "course_levels";
        return {
          text: en
            ? `${mentionedCourse.summaryEn}\n\nWould you like me to explain its levels? (Just reply "Yes"!)`
            : `${mentionedCourse.summaryAr}\n\nهل تحب أن أشرح لك مستويات البرنامج بالتفصيل؟ (يكفي تكتب «نعم» أو تضغط الزر أدناه!)`,
          actions: `<a href="${mentionedCourse.href}" class="oa-msg-link">${en ? "Program Details" : "تفاصيل البرنامج"}</a><a href="${makeWaLink("مرحباً Online Academy، أرغب في التسجيل في دورة: " + mentionedCourse.ar)}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "WhatsApp" : "سجّل بواتساب"}</a>`,
          chips: [
            { ar: "نعم، اعرض المستويات", en: "Yes, Show Levels", qAr: "نعم", qEn: "Yes" },
            { ar: "ما فهمت، بسّطها", en: "Explain Simpler", qAr: "ما فهمت", qEn: "Explain simpler" },
            { ar: "الرسوم والمواعيد", en: "Fees & Dates", qAr: "كم الرسوم والمواعيد؟", qEn: "Fees and schedule" }
          ]
        };
      }

      // 10. All Programs List
      if (hasAny(norm, ["برامج", "دورات", "دوره", "كورسات", "كورس", "تخصصات", "تدرسون", "تقدمون", "programs", "courses"])) {
        state.lastTopic = "programs";
        return {
          text: en
            ? "Online Academy offers 6 specialized live online programs:\n1) English Language\n2) Conversation & Pronunciation\n3) Translation\n4) English for Kids\n5) Computer & ICDL\n6) Artificial Intelligence\n\nAsk me about any of them!"
            : "تقدّم منصة Online Academy ستة برامج تعليمية متخصصة عن بُعد:\n1) اللغة الإنجليزية\n2) المحادثة والنطق\n3) الترجمة\n4) الإنجليزية للأطفال\n5) الحاسوب وICDL\n6) الذكاء الاصطناعي\n\nاكتب اسم أي برنامج منها وسأشرحه لك بالتفصيل!",
          actions: `<a href="programs.html" class="oa-msg-link">${en ? "Browse All Programs" : "تصفح جميع البرامج"}</a>`,
          chips: [
            { ar: "اللغة الإنجليزية", en: "English", qAr: "كلمني عن اللغة الإنجليزية", qEn: "Tell me about English Language" },
            { ar: "المحادثة والنطق", en: "Conversation", qAr: "كلمني عن المحادثة والنطق", qEn: "Tell me about Conversation" },
            { ar: "الحاسوب وICDL", en: "ICDL", qAr: "كلمني عن الحاسوب وICDL", qEn: "Tell me about ICDL" },
            { ar: "الذكاء الاصطناعي", en: "AI", qAr: "كلمني عن الذكاء الاصطناعي", qEn: "Tell me about AI" }
          ]
        };
      }

      // 11. Certificates & Verification
      if (hasAny(norm, ["شهاده", "شهادات", "تحقق", "توثيق", "معتمدة", "معتمد", "certificate", "verify", "serial"])) {
        state.lastTopic = "certificate";
        return {
          text: en
            ? "Yes! Every graduate receives an official Online Academy certificate with a unique serial number.\n💡 Tip: Type your certificate number right here (e.g., OA-2026-0001) and I'll verify it immediately!"
            : "نعم! يحصل الطالب عند إتمام البرنامج على شهادة رسمية من Online Academy برقم تسلسلي فريد قابل للتحقق الإلكتروني.\n💡 يمكنك كتابة رقم شهادتك هنا في المحادثة (مثال: OA-2026-0001) وسأتحقق لك منها فوراً!",
          actions: `<a href="verify.html" class="oa-msg-link">${en ? "Verification Page" : "صفحة التحقق"}</a>`,
          chips: DEFAULT_CHIPS
        };
      }

      // 12. Online vs In-Person / Study from Phone
      if (hasAny(norm, ["اونلاين", "حضوري", "مقر", "مكان", "عنوان", "وين", "فين", "اين", "جوال", "هاتف", "تلفون", "مباشر", "مسجل", "online", "phone", "mobile", "location", "where", "live"])) {
        state.lastTopic = "study_mode";
        return {
          text: en
            ? "All Online Academy classes are 100% live & interactive online—attend from anywhere using your phone, tablet, or computer!"
            : "الدراسة في Online Academy إلكترونية ومباشرة 100% عن بُعد؛ يمكنك الحضور والتفاعل من أي مكان عبر هاتفك أو جهازك اللوحي أو الكمبيوتر، مع مرونة اختيار الفترة (صباحاً / عصراً / مساءً).",
          actions: `<a href="register.html" class="oa-msg-link">${en ? "Register Now" : "سجّل الآن"}</a>`,
          chips: DEFAULT_CHIPS
        };
      }

      // 13. Contact / WhatsApp / Instagram
      if (hasAny(norm, ["تواصل", "رقم", "واتس", "واتساب", "انستغرام", "انستقرام", "اداره", "خدمه", "contact", "whatsapp", "phone", "instagram", "support"])) {
        state.lastTopic = "contact";
        return {
          text: en
            ? "Reach Online Academy directly via:\n• WhatsApp / Phone: 777113054\n• Instagram: @onlineacademy_hub1"
            : "يسعدنا تواصلك مع إدارة Online Academy عبر:\n• واتساب واتصال مباشر: 777113054\n• إنستغرام الرسمي: @onlineacademy_hub1",
          actions: `<a href="${makeWaLink("مرحباً Online Academy، أريد التواصل مع الإدارة.")}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "Open WhatsApp" : "محادثة واتساب"}</a><a href="contact.html" class="oa-msg-link">${en ? "Contact Page" : "صفحة التواصل"}</a>`,
          chips: DEFAULT_CHIPS
        };
      }

      // 14. Thanks / Bye
      if (hasAny(norm, ["شكرا", "مشكور", "يعطيك العافيه", "تسلم", "ممتاز", "رائع", "مع السلامه", "الله يسعدك", "جزاك الله", "thanks", "thank", "awesome", "bye"])) {
        return {
          text: en
            ? `You're most welcome${greetName}! 🌟 I'm always here whenever you need anything from Online Academy.`
            : `العفو${greetName}، يسعدني دائماً خدمتك! 🌟 أنا موجود هنا في أي وقت لأي استفسار آخر.`,
          actions: "",
          chips: DEFAULT_CHIPS
        };
      }

      // 15. Smart Fallback
      return {
        text: en
          ? `Good question${greetName}! I want to make sure you get the exact answer about "${rawQuery}". Tap below to send it directly to our team on WhatsApp, or pick a topic:`
          : `سؤال جميل${greetName}! حتى أعطيك أدق إجابة بخصوص «${rawQuery}»، يمكنك إرسال سؤالك مباشرة لفريق Online Academy عبر واتساب بضغطة واحدة، أو اختر من الأزرار أدناه:`,
        actions: `<a href="${makeWaLink("مرحباً Online Academy، لدي استفسار: " + rawQuery)}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "Send to WhatsApp" : "أرسل سؤالي لواتساب"}</a><a href="programs.html" class="oa-msg-link">${en ? "Programs" : "البرامج التعليمية"}</a>`,
        chips: DEFAULT_CHIPS
      };
    }

    const chatHistory = [];

    function buildSmartActionsForAiReply(userQuery, aiText) {
      const en = isEn();
      const combined = normalize(userQuery + " " + aiText);
      const buttons = [];

      if (hasAny(combined, ["تسجيل", "اسجل", "سجل", "فورم", "رسوم", "سعر", "اسعار", "دفعه", "واتساب", "777113054", "register", "enroll", "fees", "price", "whatsapp"])) {
        buttons.push(`<a href="${makeWaLink("مرحباً Online Academy، أرغب في الاستفسار والتسجيل: " + userQuery)}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "WhatsApp" : "تواصل عبر واتساب"}</a>`);
        buttons.push(`<a href="${formUrl}" target="_blank" rel="noopener" class="oa-msg-link">📝 ${en ? "Google Form" : "نموذج التسجيل"}</a>`);
      } else if (hasAny(combined, ["برامج", "دورات", "دوره", "انجليز", "محادثه", "ترجمه", "اطفال", "حاسوب", "icdl", "ذكاء", "programs", "courses"])) {
        buttons.push(`<a href="programs.html" class="oa-msg-link">${en ? "Explore Programs" : "استعراض البرامج"}</a>`);
        buttons.push(`<a href="${makeWaLink("مرحباً Online Academy، أرغب في الاستفسار عن البرامج التعليمية.")}" target="_blank" rel="noopener" class="oa-msg-link wa">💬 ${en ? "WhatsApp" : "اسأل بواتساب"}</a>`);
      } else if (hasAny(combined, ["شهاده", "شهادات", "تحقق", "تسلسلي", "certificate", "verify"])) {
        buttons.push(`<a href="verify.html" class="oa-msg-link">${en ? "Verify Certificate" : "صفحة التحقق"}</a>`);
      }

      return buttons.join("");
    }

    async function askGeminiApi(userText) {
      const apiUrl = String(cfg.googleServices?.assistantApiUrl || "").trim();
      if (!apiUrl || !apiUrl.startsWith("https://")) return null;

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);

      try {
        // نستخدم text/plain لتجنب CORS Preflight مع Google Apps Script
        const res = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            message: userText,
            lang: isEn() ? "en" : "ar",
            history: chatHistory.slice(-10)
          }),
          signal: controller.signal
        });
        clearTimeout(timer);
        if (!res.ok) return null;
        const data = await res.json();
        if (data && data.ok && data.reply) {
          return String(data.reply).trim();
        }
        return null;
      } catch (_) {
        clearTimeout(timer);
        return null;
      }
    }

    async function handleQuery(rawText) {
      const q = String(rawText || "").trim();
      if (!q) return;
      appendUserMessage(q);

      const typingEl = showTyping();

      // 1. التحقق المباشر من رقم الشهادة (أسرع وأدق عبر سكربت الشهادات)
      const certMatch = q.match(/\bOA-[A-Za-z0-9-]{3,}\b/i);
      if (certMatch) {
        const result = await verifyCertInChat(certMatch[0].toUpperCase());
        typingEl.remove();
        chatHistory.push({ role: "user", text: q }, { role: "model", text: result.text });
        streamBotMessage(result.text, result.actions, DEFAULT_CHIPS);
        return;
      }

      // 2. المحاولة الأولى: نموذج Gemini الحقيقي عبر Google Apps Script (إذا تم تفعيل الرابط في config.js)
      const geminiReply = await askGeminiApi(q);
      if (geminiReply) {
        typingEl.remove();
        chatHistory.push({ role: "user", text: q }, { role: "model", text: geminiReply });
        const cleanReply = geminiReply.replace(/\*\*(.*?)\*\*/g, "$1");
        const actions = buildSmartActionsForAiReply(q, cleanReply);
        const followChips = [
          { ar: "ما فهمت، بسّط أكثر", en: "Explain Simpler", qAr: "ما فهمت، ممكن تبسطها لي أكثر بمثال؟", qEn: "I didn't understand, can you explain simpler?" },
          { ar: "أريد التسجيل", en: "Register Now", qAr: "كيف أسجّل في الدورة؟", qEn: "How do I register?" },
          { ar: "البرامج المتاحة", en: "All Programs", qAr: "ما هي البرامج المتاحة؟", qEn: "What programs do you offer?" }
        ];
        streamBotMessage(cleanReply, actions, followChips);
        return;
      }

      // 3. احتياطي تلقائي ذكي إذا لم يُضاف الرابط بعد أو انقطع الاتصال
      const reply = generateReply(q);
      setTimeout(() => {
        typingEl.remove();
        chatHistory.push({ role: "user", text: q }, { role: "model", text: reply.text });
        streamBotMessage(reply.text, reply.actions, reply.chips);
      }, 360);
    }

    let greeted = false;
    function openChat() {
      win.classList.add("open");
      if (!greeted) {
        greeted = true;
        const welcome = isEn()
          ? "Hello! 👋 I'm the Online Academy AI Assistant. Ask me about our programs, our founder, how to enroll, or type a certificate number to verify it live!"
          : "أهلاً بك! 👋 أنا المساعد الذكي لمنصة Online Academy.\nاسألني بحرية عن أي دورة، عن مؤسس المنصة، عن التسجيل، أو حتى اكتب «ما فهمت» في أي وقت وسأبسط لك الشرح خطوة بخطوة!";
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


  /* ==========================================================================
     Upgrade Course & Feature Emojis -> Bespoke Luxury Vector SVG Icons
     يعمل تلقائياً على جميع صفحات الموقع من ملف main.js فقط
     ========================================================================== */
  function upgradeCourseIcons() {
    if (!document.getElementById("oa-vector-icon-styles")) {
      const style = document.createElement("style");
      style.id = "oa-vector-icon-styles";
      style.textContent = `
        .card-icon.oa-pro-icon {
          width: 60px;
          height: 60px;
          border-radius: 18px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: var(--oa-ic-bg, linear-gradient(135deg, #0684B4, #044B6E));
          color: #ffffff;
          box-shadow: 0 10px 24px var(--oa-ic-shadow, rgba(6, 132, 180, 0.28)), inset 0 1px 0 rgba(255, 255, 255, 0.35);
          position: relative;
          overflow: hidden;
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease;
          flex-shrink: 0;
        }
        .card-icon.oa-pro-icon::after {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 22% 18%, rgba(255,255,255,0.32), transparent 60%);
          pointer-events: none;
        }
        .card:hover .card-icon.oa-pro-icon {
          transform: translateY(-4px) scale(1.05);
          box-shadow: 0 14px 30px var(--oa-ic-shadow, rgba(6, 132, 180, 0.38)), inset 0 1px 0 rgba(255, 255, 255, 0.45);
        }
        .card-icon.oa-pro-icon svg {
          width: 30px;
          height: 30px;
          position: relative;
          z-index: 1;
        }
        .page-hero h1.oa-hero-has-icon {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }
        .oa-hero-icon-badge {
          width: 48px;
          height: 48px;
          border-radius: 15px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: var(--oa-ic-bg, linear-gradient(135deg, #0684B4, #044B6E));
          color: #ffffff;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.35);
          flex-shrink: 0;
        }
        .oa-hero-icon-badge svg {
          width: 26px;
          height: 26px;
        }
        @media (max-width: 600px) {
          .card-icon.oa-pro-icon {
            width: 54px;
            height: 54px;
            border-radius: 16px;
          }
          .card-icon.oa-pro-icon svg {
            width: 27px;
            height: 27px;
          }
          .oa-hero-icon-badge {
            width: 42px;
            height: 42px;
            border-radius: 13px;
          }
          .oa-hero-icon-badge svg {
            width: 22px;
            height: 22px;
          }
        }

        /* Full Dark Mode Polish (fixes white .section-tint, active nav pill, badges & non-course icons) */
        html[data-theme="dark"] .section-tint {
          background-color: #0b1c2a !important;
        }
        html[data-theme="dark"] .nav-link.active,
        html[data-theme="dark"] .nav-link:hover {
          background: rgba(6, 132, 180, 0.24) !important;
          color: #7DD3FC !important;
        }
        html[data-theme="dark"] .section-badge {
          background: rgba(6, 132, 180, 0.22) !important;
          color: #7DD3FC !important;
        }
        html[data-theme="dark"] .section-header p {
          color: #9BB8CA !important;
        }
        html[data-theme="dark"] .card-icon:not(.oa-pro-icon) {
          background: #13324A !important;
          color: #7DD3FC !important;
        }
        html[data-theme="dark"] .btn-outline {
          border-color: rgba(56, 189, 248, 0.55) !important;
          color: #7DD3FC !important;
        }
        html[data-theme="dark"] .btn-outline:hover {
          background: #0684B4 !important;
          border-color: #0684B4 !important;
          color: #ffffff !important;
        }
        html[data-theme="dark"] .oa-pro-icon {
          box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.28);
        }
        /* ==================================================================
           Luxury AI Assistant Orb + Compact Non-Intrusive PWA Banner
           ================================================================== */
        .oa-chat-fab {
          background: linear-gradient(135deg, #0684B4 0%, #0284C7 52%, #2563EB 100%) !important;
          color: #ffffff !important;
          border: 1px solid rgba(255, 255, 255, 0.28) !important;
          box-shadow: 0 12px 30px rgba(6, 132, 180, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.35) !important;
          padding: 10px 18px 10px 14px !important;
          border-radius: 999px !important;
          display: inline-flex !important;
          align-items: center !important;
          gap: 10px !important;
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease !important;
          backdrop-filter: blur(10px);
        }
        .oa-chat-fab:hover {
          transform: translateY(-3px) scale(1.03) !important;
          box-shadow: 0 16px 36px rgba(37, 99, 235, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.45) !important;
        }
        .oa-chat-fab {
          position: fixed !important;
          overflow: visible !important;
        }
        .oa-fab-icon-wrap {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.18);
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          font-style: normal;
          flex-shrink: 0;
        }
        .oa-ai-svg {
          width: 23px !important;
          height: 23px !important;
          display: block !important;
          color: #ffffff !important;
          filter: drop-shadow(0 2px 6px rgba(255, 255, 255, 0.35));
        }
        .oa-fab-dot {
          position: absolute;
          top: 2px;
          right: 2px;
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: #10B981;
          border: 2px solid #ffffff;
          box-shadow: 0 0 8px rgba(16, 185, 129, 0.8);
          display: block !important;
          pointer-events: none;
        }
        .oa-chat-avatar {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          background: linear-gradient(135deg, #0684B4, #2563EB) !important;
          color: #ffffff !important;
        }

        /* Compact, non-intrusive PWA install toast */
        .pwa-install-banner {
          max-width: 310px !important;
          padding: 10px 12px !important;
          border-radius: 16px !important;
          box-shadow: 0 10px 28px rgba(2, 43, 66, 0.28) !important;
          backdrop-filter: blur(12px) !important;
        }

        /* Mobile: sleek 56x56 circular glowing orb, zero text clutter */
        @media (max-width: 768px) {
          .oa-chat-fab {
            width: 56px !important;
            height: 56px !important;
            padding: 0 !important;
            border-radius: 50% !important;
            justify-content: center !important;
            bottom: 18px !important;
            left: 16px !important;
            right: auto !important;
            box-shadow: 0 10px 26px rgba(6, 132, 180, 0.48), 0 0 0 4px rgba(6, 132, 180, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.4) !important;
          }
          .oa-chat-fab .oa-fab-label {
            display: none !important;
          }
          .oa-fab-icon-wrap {
            width: 100% !important;
            height: 100% !important;
            background: transparent !important;
            display: inline-flex !important;
            visibility: visible !important;
            opacity: 1 !important;
          }
          .oa-chat-fab .oa-ai-svg {
            width: 30px !important;
            height: 30px !important;
            display: block !important;
          }
          .pwa-install-banner {
            bottom: 84px !important;
            left: 14px !important;
            right: 14px !important;
            max-width: none !important;
            padding: 9px 12px !important;
          }
          .pwa-install-banner img {
            width: 34px !important;
            height: 34px !important;
          }
          .pwa-install-info strong {
            font-size: 0.84rem !important;
          }
          .pwa-install-info span {
            font-size: 0.74rem !important;
          }
        }
        /* ==================================================================
           Crisp Brand Logo in Light Mode & Adaptive Luminous Logo in Dark Mode
           ================================================================== */
        .brand-logo img {
          background: transparent !important;
          padding: 0 !important;
          border-radius: 10px !important;
          opacity: 1 !important;
          filter: contrast(1.14) saturate(1.22) !important;
          transition: filter 0.25s ease, transform 0.25s ease !important;
        }
        .brand-logo:hover img {
          transform: scale(1.04);
        }
        html[data-theme="dark"] .brand-logo img,
        .site-footer .brand-logo img {
          background: transparent !important;
          padding: 0 !important;
          opacity: 1 !important;
          filter: brightness(1.5) saturate(1.35) contrast(1.12) drop-shadow(0 0 10px rgba(56, 189, 248, 0.45)) !important;
        }
        /* Fix clipped bottom dots of Arabic "ي" in "أونلاين أكاديمي" */
        .brand-text {
          gap: 2px !important;
          line-height: 1.45 !important;
        }
        .brand-name {
          line-height: 1.65 !important;
          padding-top: 2px !important;
          padding-bottom: 5px !important;
          overflow: visible !important;
        }
        .brand-tagline {
          line-height: 1.45 !important;
          padding-bottom: 2px !important;
        }
      `;
      document.head.appendChild(style);
    }

    const ICON_MAP = {
      // 1. اللغة الإنجليزية — كتاب مفتوح مع لمسة أكاديمية راقية
      "📘": {
        bg: "linear-gradient(135deg, #0684B4 0%, #035388 100%)",
        shadow: "rgba(6, 132, 180, 0.34)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v15.5a2 2 0 0 0-2-1.5H4.5A2.5 2.5 0 0 1 2 16.5v-11Z"/>
          <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v15.5a2 2 0 0 1 2-1.5h5.5a2.5 2.5 0 0 0 2.5-2.5v-11Z"/>
          <path d="M6 8h3M6 11.5h3M15 8h3M15 11.5h3"/>
        </svg>`
      },
      // 2. المحادثة والنطق — ميكروفون استوديو + موجات صوتية
      "🎙️": {
        bg: "linear-gradient(135deg, #0EA5E9 0%, #2563EB 100%)",
        shadow: "rgba(37, 99, 235, 0.34)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="9" y="2.5" width="6" height="11" rx="3"/>
          <path d="M5 10.5a7 7 0 0 0 14 0"/>
          <path d="M12 17.5V21.5M8.5 21.5h7"/>
          <path d="M2.5 8.5v3M21.5 8.5v3"/>
        </svg>`
      },
      // 3. الترجمة — رمز ترجمة احترافي ثنائي اللغة (ع ⇄ A)
      "🔄": {
        bg: "linear-gradient(135deg, #0D9488 0%, #047857 100%)",
        shadow: "rgba(13, 148, 136, 0.34)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 5h8M8 3v2M5.5 5c.4 3.2 2.4 6 5.5 7.5M10.5 5c-.7 2.8-2.6 5.2-5.5 7"/>
          <path d="M13.5 19.5l3.2-8.5 3.3 8.5M14.7 16.8h4.1"/>
          <path d="M15 4.5h4.5a1.5 1.5 0 0 1 1.5 1.5v2M9 19.5H4.5A1.5 1.5 0 0 1 3 18v-2"/>
        </svg>`
      },
      // 4. الإنجليزية للأطفال — نجمة إبداعية وقبعة/مكعبات تعلم أنيقة
      "🧸": {
        bg: "linear-gradient(135deg, #F59E0B 0%, #EA580C 100%)",
        shadow: "rgba(245, 158, 11, 0.36)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 3l2.1 4.3 4.7.7-3.4 3.3.8 4.7L12 13.8 7.8 16l.8-4.7L5.2 8l4.7-.7L12 3Z"/>
          <path d="M4 19.5c2.2-1.4 5.1-2 8-2s5.8.6 8 2"/>
        </svg>`
      },
      // 5. الحاسوب وICDL — شاشة احترافية مع علامة إتقان
      "🖥️": {
        bg: "linear-gradient(135deg, #1E3A8A 0%, #0684B4 100%)",
        shadow: "rgba(30, 58, 138, 0.34)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="2.5" y="3.5" width="19" height="13" rx="2.5"/>
          <path d="M8.5 20.5h7M12 16.5v4"/>
          <path d="M8.5 10.2l2.3 2.3 4.7-4.7"/>
        </svg>`
      },
      // 6. الذكاء الاصطناعي — شريحة ذكاء اصطناعي + بريق عصري
      "🤖": {
        bg: "linear-gradient(135deg, #7C3AED 0%, #0684B4 100%)",
        shadow: "rgba(124, 58, 237, 0.35)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="3"/>
          <path d="M12 9.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" fill="currentColor" stroke="none"/>
          <path d="M9 2.5v3.5M15 2.5v3.5M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>
        </svg>`
      },
      // أيقونات مزايا الصفحة الرئيسية لتناسق كامل بدون إيموجي عشوائية
      "🎓": {
        bg: "linear-gradient(135deg, #0684B4 0%, #044B6E 100%)",
        shadow: "rgba(6, 132, 180, 0.3)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M22 10L12 5 2 10l10 5 10-5Z"/>
          <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>
          <path d="M22 10v6"/>
        </svg>`
      },
      "💻": {
        bg: "linear-gradient(135deg, #0284C7 0%, #0369A1 100%)",
        shadow: "rgba(2, 132, 199, 0.3)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="11.5" rx="2"/>
          <path d="M2 19.5h20"/>
          <circle cx="12" cy="10.2" r="2.2"/>
        </svg>`
      },
      "🛡️": {
        bg: "linear-gradient(135deg, #059669 0%, #047857 100%)",
        shadow: "rgba(5, 150, 105, 0.3)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 2.5l7.5 3v6c0 5-3.2 8.7-7.5 10-4.3-1.3-7.5-5-7.5-10v-6l7.5-3Z"/>
          <path d="M8.8 12.2l2.2 2.2 4.4-4.4"/>
        </svg>`
      },
      "🎯": {
        bg: "linear-gradient(135deg, #0684B4 0%, #044B6E 100%)",
        shadow: "rgba(6, 132, 180, 0.3)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>
        </svg>`
      },
      "🚀": {
        bg: "linear-gradient(135deg, #0EA5E9 0%, #2563EB 100%)",
        shadow: "rgba(37, 99, 235, 0.3)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M5 13a7 7 0 0 1 6-6l8-3-3 8a7 7 0 0 1-6 6l-5-5Z"/><path d="M9 15l-4 4M14 10h.01"/>
        </svg>`
      },
      "💎": {
        bg: "linear-gradient(135deg, #0D9488 0%, #0684B4 100%)",
        shadow: "rgba(13, 148, 136, 0.3)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M6 4h12l4 5-10 11L2 9l4-5Z"/><path d="M2 9h20M12 20L8.5 9 12 4l3.5 5L12 20Z"/>
        </svg>`
      },
      "📱": {
        bg: "linear-gradient(135deg, #10B981 0%, #047857 100%)",
        shadow: "rgba(16, 185, 129, 0.3)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18h2"/>
        </svg>`
      },
      "📷": {
        bg: "linear-gradient(135deg, #E1306C 0%, #F59E0B 100%)",
        shadow: "rgba(225, 48, 108, 0.3)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
        </svg>`
      },
      "📝": {
        bg: "linear-gradient(135deg, #0684B4 0%, #1D4ED8 100%)",
        shadow: "rgba(6, 132, 180, 0.3)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>
        </svg>`
      },
      "🌐": {
        bg: "linear-gradient(135deg, #0D9488 0%, #0684B4 100%)",
        shadow: "rgba(6, 132, 180, 0.3)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5"/>
          <path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19M12 2.5a14.5 14.5 0 0 0 0 19"/>
        </svg>`
      }
    };

    // 1. استبدال أيقونات البطاقات (.card-icon)
    document.querySelectorAll(".card-icon").forEach((el) => {
      const raw = (el.textContent || "").trim();
      const spec = ICON_MAP[raw] || ICON_MAP[raw.replace(/\uFE0F/g, "")];
      if (!spec) return;
      el.classList.add("oa-pro-icon");
      el.style.setProperty("--oa-ic-bg", spec.bg);
      el.style.setProperty("--oa-ic-shadow", spec.shadow);
      el.innerHTML = spec.svg;
    });

    // 2. استبدال الإيموجي في عناوين صفحات الدورات (h1) بشارة SVG متناسقة تحافظ على تبديل اللغة
    document.querySelectorAll(".page-hero h1").forEach((h1) => {
      const text = (h1.textContent || "").trim();
      for (const emoji of Object.keys(ICON_MAP)) {
        if (text.startsWith(emoji)) {
          const spec = ICON_MAP[emoji];
          const ar = (h1.getAttribute("data-ar") || text).replace(emoji, "").trim();
          const en = (h1.getAttribute("data-en") || text).replace(emoji, "").trim();
          h1.removeAttribute("data-ar");
          h1.removeAttribute("data-en");
          h1.classList.add("oa-hero-has-icon");
          h1.innerHTML =
            `<span class="oa-hero-icon-badge" style="--oa-ic-bg:${spec.bg};">${spec.svg}</span>` +
            `<span data-ar="${ar}" data-en="${en}">${document.documentElement.lang === "en" ? en : ar}</span>`;
          break;
        }
      }
    });
  }

  /* Initialize Everything */
  document.addEventListener("DOMContentLoaded", () => {
    applyThemeColors();
    upgradeCourseIcons();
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