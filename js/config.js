/* ==========================================================================
   Online Academy — Central Editable Configuration
   File: js/config.js
   يمكنك تعديل الشعار، الألوان، النصوص، وروابط خدمات Google من هذا الملف فقط
   ========================================================================== */

window.OA_CONFIG = {
  /* 1. الهوية الأساسية */
  brand: {
    nameAr: "أونلاين أكاديمي",
    nameEn: "Online Academy",
    taglineAr: "منصة تعليمية وتدريبية متكاملة",
    taglineEn: "Global Digital Learning Academy",
    logoPath: "images/logo.png",
    locationAr: "اليمن — تعليم إلكتروني عن بُعد",
    locationEn: "Yemen — Live Online Education"
  },

  /* 2. الألوان المعتمدة (تتغير في كامل الموقع بمجرد تعديلها هنا) */
  colors: {
    primary: "#0684B4",
    primaryDark: "#0183B2",
    primaryLight: "#0D85B7",
    navy: "#044B6E",
    midnight: "#022B42",
    tint: "#F0F8FC",
    success: "#10B981",
    gold: "#F59E0B"
  },

  /* 3. بيانات التواصل الرسمية */
  contact: {
    phoneDisplay: "777113054",
    whatsappNumber: "967777113054",
    instagramHandle: "@onlineacademy_hub1",
    instagramUrl: "https://www.instagram.com/onlineacademy_hub1/",
    email: "" // أضف البريد الإلكتروني الرسمي للأكاديمية هنا عند الجاهزية
  },

  /* 4. روابط خدمات Google */
  googleServices: {
    registrationFormEmbedUrl: "https://docs.google.com/forms/d/e/1FAIpQLScrYno8kJUgainJQP7v6ZPtyEjvY6YKsJv5UWpFaOB8DRqwkQ/viewform?embedded=true",
    registrationFormDirectUrl: "https://docs.google.com/forms/d/e/1FAIpQLScrYno8kJUgainJQP7v6ZPtyEjvY6YKsJv5UWpFaOB8DRqwkQ/viewform",
    certificateApiUrl: "https://script.google.com/macros/s/AKfycbyW0K96IfCMUrp_dh0DT8Wfn-obNcuQxnfd4t1i4RPJ8PouHMNNw7wx08aVc-nIE6bL_w/exec",
    assistantApiUrl: "https://script.google.com/macros/s/AKfycbzCvuw3qoo5sFPKas-dQToiFoIqkVBf47jsAYnXrXBWdI5uEIcAnjl00wji8zTpUGGf/exec",
    classroomUrl: "",               // رابط Google Classroom (المرحلة العاشرة)
    meetUrl: "",                    // رابط Google Meet للمحاضرات المباشرة (المرحلة العاشرة)
    driveResourcesUrl: ""           // رابط مجلد الحقائب التعليمية في Google Drive (المرحلة العاشرة)
  },

  /* 5. شرائح السلايدر الرئيسي (يمكنك تغيير الصور من مجلد images/) */
  heroSlides: [
    {
      badgeAr: "منصة Online Academy التعليمية",
      badgeEn: "Online Academy Platform",
      titleAr: "تعلّم اللغات والمهارات الرقمية بمعايير احترافية عن بُعد",
      titleEn: "Master Languages & Digital Skills Online with Excellence",
      descAr: "برامج تطبيقية في اللغة الإنجليزية، المحادثة والنطق، الترجمة، الإنجليزية للأطفال، الحاسوب وICDL، والذكاء الاصطناعي عبر فصول مباشرة وتفاعلية.",
      descEn: "Structured online programs in English, Conversation & Pronunciation, Translation, English for Kids, Computer & ICDL, and Artificial Intelligence.",
      ctaPrimaryAr: "سجّل الآن",
      ctaPrimaryEn: "Register Now",
      ctaPrimaryLink: "register.html",
      ctaSecondaryAr: "استعرض البرامج",
      ctaSecondaryEn: "Explore Programs",
      ctaSecondaryLink: "programs.html",
      image: "images/slide-1.jpg"
    },
    {
      badgeAr: "شهادات موثّقة وقابلة للتحقق الإلكتروني",
      badgeEn: "Digitally Verifiable Certificates",
      titleAr: "تحقّق فوري من شهادات Online Academy عبر الرقم التسلسلي",
      titleEn: "Instant Certificate Verification via Serial Number",
      descAr: "نظام تحقق إلكتروني آمن يتيح للطلاب والجهات التأكد من صحة الشهادة وبيانات البرنامج والمستوى بضغطة زر.",
      descEn: "Secure digital verification enabling students and institutions to confirm certificate authenticity in seconds.",
      ctaPrimaryAr: "تحقق من شهادتك",
      ctaPrimaryEn: "Verify Certificate",
      ctaPrimaryLink: "verify.html",
      ctaSecondaryAr: "استعرض البرامج",
      ctaSecondaryEn: "Explore Programs",
      ctaSecondaryLink: "programs.html",
      image: "images/slide-2.jpg"
    },
    {
      badgeAr: "بيئة تعليمية متكاملة عبر خدمات Google",
      badgeEn: "Powered by Google Education Tools",
      titleAr: "فصول مباشرة وتنظيم دراسي متكامل للطالب من أي مكان",
      titleEn: "Live Interactive Classes & Seamless Digital Study Workspace",
      descAr: "فصول مباشرة وتفاعلية عن بُعد بمتابعة مستمرة وتنظيم دراسي مرن يناسب وقتك ومستواك.",
      descEn: "Live interactive online classes with continuous follow-up and flexible scheduling for every learner.",
      ctaPrimaryAr: "سجّل الآن",
      ctaPrimaryEn: "Register Now",
      ctaPrimaryLink: "register.html",
      ctaSecondaryAr: "تواصل معنا",
      ctaSecondaryEn: "Contact Us",
      ctaSecondaryLink: "contact.html",
      image: "images/slide-3.jpg"
    }
  ],

  /* 6. قاعدة إجابات المساعد الذكي (يمكنك تعديل أو إضافة أي سؤال وإجابة هنا بسهولة) */
  assistantKB: [
    {
      keywords: ["السلام", "مرحبا", "اهلا", "هلا", "مساء", "صباح", "hello", "hi", "hey"],
      ar: "أهلاً بك في منصة Online Academy! يسعدني مساعدتك في معرفة البرامج التعليمية، طريقة التسجيل، أو التحقق من الشهادات. اختر سؤالاً من الأسفل أو اكتب استفسارك.",
      en: "Welcome to Online Academy! I can help you explore our programs, register, or verify a certificate. Pick a quick question below or type yours."
    },
    {
      keywords: ["برامج", "دورات", "دورة", "كورسات", "كورس", "تخصصات", "تدرسون", "programs", "courses"],
      ar: "نقدّم 6 برامج تعليمية متخصصة عن بُعد:\n1) اللغة الإنجليزية\n2) المحادثة والنطق\n3) الترجمة\n4) الإنجليزية للأطفال\n5) الحاسوب وICDL\n6) الذكاء الاصطناعي.",
      en: "We offer 6 specialized online programs: English Language, Conversation & Pronunciation, Translation, English for Kids, Computer & ICDL, and Artificial Intelligence.",
      linkHref: "programs.html",
      linkAr: "استعراض البرامج",
      linkEn: "View Programs"
    },
    {
      keywords: ["تسجيل", "اسجل", "التحاق", "اشتراك", "انضم", "فورم", "نموذج", "register", "enroll", "join"],
      ar: "يمكنك التسجيل فوراً بإحدى طريقتين: عبر نموذج Google Form الإلكتروني أو بالتواصل المباشر معنا عبر واتساب.",
      en: "You can enroll immediately either through our online Google Form or directly via WhatsApp.",
      linkHref: "register.html",
      linkAr: "صفحة التسجيل",
      linkEn: "Registration Page",
      showWhatsApp: true
    },
    {
      keywords: ["شهادة", "شهادات", "تحقق", "توثيق", "معتمدة", "رقم الشهادة", "certificate", "verify"],
      ar: "نعم، تصدر شهادات إتمام رسمية قابلة للتحقق الإلكتروني الفوري عبر الرقم التسلسلي من صفحة «التحقق من الشهادات».",
      en: "Yes! Graduates receive official certificates verifiable online via their unique serial number on our Verify Certificate page.",
      linkHref: "verify.html",
      linkAr: "التحقق من شهادة",
      linkEn: "Verify Certificate"
    },
    {
      keywords: ["سعر", "اسعار", "رسوم", "تكلفة", "بكم", "فلوس", "دفع", "موعد", "مواعيد", "وقت", "متى", "تبدأ", "price", "fees", "cost", "schedule"],
      ar: "لمعرفة الرسوم المحدّثة ومواعيد الدفعة القادمة للبرنامج الذي تختاره، يسعدنا إفادتك مباشرة عبر واتساب الأكاديمية (777113054).",
      en: "For current fees and upcoming cohort schedules, please message us directly on WhatsApp (777113054).",
      showWhatsApp: true
    },
    {
      keywords: ["انجليزي", "انجليزية", "الانجليزية", "english"],
      ar: "برنامج اللغة الإنجليزية يبني مهارات القراءة والكتابة والاستماع والقواعد عبر مستويات متدرجة (تأسيسي، متوسط، متقدم).",
      en: "Our English Language program builds reading, writing, listening, and grammar across Beginner, Intermediate, and Advanced levels.",
      linkHref: "english.html",
      linkAr: "تفاصيل اللغة الإنجليزية",
      linkEn: "English Program"
    },
    {
      keywords: ["محادثة", "نطق", "تحدث", "طلاقة", "conversation", "speaking", "pronunciation"],
      ar: "برنامج المحادثة والنطق يركز على جلسات حوارية مباشرة لكسر حاجز التحدث وتصحيح النطق والطلاقة.",
      en: "Conversation & Pronunciation focuses on live speaking practice, phonetics, and fluency coaching.",
      linkHref: "conversation.html",
      linkAr: "تفاصيل المحادثة والنطق",
      linkEn: "Conversation Program"
    },
    {
      keywords: ["ترجمة", "مترجم", "translation"],
      ar: "برنامج الترجمة يؤهلك عملياً لترجمة النصوص العامة والإدارية والأكاديمية بين العربية والإنجليزية باحترافية.",
      en: "The Translation program trains you in general, business, and academic Arabic-English translation.",
      linkHref: "translation.html",
      linkAr: "تفاصيل الترجمة",
      linkEn: "Translation Program"
    },
    {
      keywords: ["اطفال", "طفل", "ابني", "بنتي", "صغار", "kids", "children"],
      ar: "برنامج الإنجليزية للأطفال يعتمد على القصص والأصوات (Phonics) والأنشطة التفاعلية الممتعة لتأسيس الطفل بثقة.",
      en: "English for Kids uses phonics, stories, and interactive activities to build a joyful English foundation.",
      linkHref: "kids-english.html",
      linkAr: "تفاصيل الإنجليزية للأطفال",
      linkEn: "Kids English"
    },
    {
      keywords: ["حاسوب", "كمبيوتر", "اوفيس", "وورد", "اكسل", "icdl", "computer", "office"],
      ar: "برنامج الحاسوب وICDL يغطي أساسيات Windows وWord وExcel وPowerPoint والإنترنت للعمل والدراسة.",
      en: "Computer & ICDL covers Windows, Word, Excel, PowerPoint, and essential workplace digital skills.",
      linkHref: "icdl.html",
      linkAr: "تفاصيل الحاسوب وICDL",
      linkEn: "ICDL Program"
    },
    {
      keywords: ["ذكاء", "اصطناعي", "ai", "chatgpt", "gemini"],
      ar: "برنامج الذكاء الاصطناعي يعلمك توظيف أدوات AI الحديثة وهندسة الأوامر لمضاعفة إنتاجيتك في الدراسة والعمل.",
      en: "Our AI program teaches practical modern AI tools and prompt engineering for study and workplace productivity.",
      linkHref: "ai.html",
      linkAr: "تفاصيل الذكاء الاصطناعي",
      linkEn: "AI Program"
    },
    {
      keywords: ["تواصل", "رقم", "واتس", "واتساب", "انستغرام", "عنوان", "موقعكم", "فين", "اين", "contact", "whatsapp", "phone", "instagram"],
      ar: "الدراسة في Online Academy إلكترونية عن بُعد من أي مكان. يمكنك التواصل معنا عبر واتساب أو اتصال على الرقم 777113054 أو حساب إنستغرام @onlineacademy_hub1.",
      en: "All classes are live online from anywhere. Reach us on WhatsApp/Phone at 777113054 or Instagram @onlineacademy_hub1.",
      linkHref: "contact.html",
      linkAr: "صفحة التواصل",
      linkEn: "Contact Page",
      showWhatsApp: true
    },
    {
      keywords: ["شكرا", "مشكور", "يعطيك العافية", "thanks", "thank you"],
      ar: "العفو! يسعدنا دائماً خدمتك في Online Academy. لا تتردد في طرح أي سؤال آخر.",
      en: "You're welcome! Feel free to ask anything else about Online Academy."
    }
  ]
};