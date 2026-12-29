/* ==========================================================================
   Mo-Finance GitHub Pages Interactive Controller
   - Bilingual AR/EN switcher (URL param + localStorage)
   - Modern 2-state Color Scheme override (synced with <meta name="color-scheme">)
   - Theme-Aware Interactive Hero Device Previewer
   - Bilingual Live On-Device SmartCategoryClassifier Mirror Demo
   - Regional Wealth Pillar Tabs
   - Balanced 16-Screen Gallery (4×4 = zero orphans) + Native <dialog closedby="any">
   ========================================================================== */

(() => {
  "use strict";

  // Curated 16 screens: exact 4 groups × 4 screens = 0 orphan cards across all breakpoints
  const SCREENS = [
    // Group 1: Core Finance (4)
    {
      src: "screenshots/01-dashboard-light.png",
      group: "finance",
      featured: true,
      titleAr: "الرئيسية (فاتح)",
      titleEn: "Dashboard Hero (Light)",
      descAr: "فصل واضح بين رصيد الكاش ورصيد البنوك والمحافظ وصافي الفترة والمؤشرات اليومية.",
      descEn: "Total personal balance with explicit Cash vs. Banks pills, Period Net, and daily KPIs."
    },
    {
      src: "screenshots/03-quick-add-smart-cat.png",
      group: "finance",
      featured: true,
      titleAr: "الإضافة السريعة والتصنيف التلقائي",
      titleEn: "Quick Add & Live Auto-Categorization",
      descAr: "اختيار تلقائي للتصنيف في أقل من 1ms فور كتابة التفاصيل مع تمييز واضح بين الدخل والمصروف.",
      descEn: "Instant <1ms on-device category suggestion with unmistakable Expense/Income visual cues."
    },
    {
      src: "screenshots/04-transactions-ledger.png",
      group: "finance",
      featured: true,
      titleAr: "سجل معاملاتي المبسّط",
      titleEn: "Distilled Transactions Ledger",
      descAr: "بحث مطوي، إدخال جماعي مضغوط، ومشاركة انتقائية مع العيلة لزيادة مساحة عرض المعاملات.",
      descEn: "Collapsible search, compact bulk entry, and selective family sharing maximizing visible rows."
    },
    {
      src: "screenshots/05-calendar-range-filter.png",
      group: "finance",
      featured: true,
      titleAr: "فلتر التقويم الموحّد",
      titleEn: "Unified Calendar Date Filter",
      descAr: "اختصارات فورية (اليوم، أمس، 7/30 يوم) مع اختيار يوم واحد أو نطاق من — إلى في نافذة واحدة.",
      descEn: "1-tap presets plus Single Day and guided 2-step From → Next → To range selection."
    },

    // Group 2: Family & Regional Wealth (4)
    {
      src: "screenshots/07-family-hub.png",
      group: "family",
      featured: true,
      titleAr: "مركز العيلة المشترك",
      titleEn: "Multi-Family Hub",
      descAr: "متابعة حية لأركان العيلة المشتركة: زكاة العيلة، الأراضي والإيجارات، نُقط الأفراح، وعُهد التحصيل.",
      descEn: "Unified hub for shared Family Zakat, agricultural lands, rent custody settlements, and Nuqta."
    },
    {
      src: "screenshots/09-zakat-live-rates.png",
      group: "family",
      featured: true,
      titleAr: "الزكاة وأسعار الذهب والعملات لايف",
      titleEn: "Zakat Calculator & Live Market Rates",
      descAr: "تحديث تلقائي لأسعار الذهب 24/21/18 والفضة والدولار والريال مع حساب النصاب بالعملات المتعددة.",
      descEn: "Auto-refreshing 24K/21K/18K Gold, Silver, USD, and SAR rates with multi-currency Nisab."
    },
    {
      src: "screenshots/10-lands-rentals.png",
      group: "family",
      featured: false,
      titleAr: "الأراضي الزراعية وعقود الإيجار",
      titleEn: "Agricultural Lands & Rentals",
      descAr: "حسابات دقيقة للفدان والقيراط والسهم، نسب إشغال المستأجرين، ومتابعة الإيجار والمتأخرات.",
      descEn: "Exact Feddan/Qirat/Sahm splits, visual tenant occupancy bars, and overdue rent tracking."
    },
    {
      src: "screenshots/11-wedding-nuqta.png",
      group: "family",
      featured: false,
      titleAr: "سجل نُقط الأفراح المتبادل",
      titleEn: "Wedding Nuqta Mutual Ledger",
      descAr: "مقارنة «نقطنا» مقابل «نقطونا» مع إدخال جماعي ورفع إكسل وتصوير الدفتر الورقي.",
      descEn: "Mutual gifted-vs-received balance bars with bulk entry, Excel import, and notebook scan."
    },

    // Group 3: Security & Insights (4)
    {
      src: "screenshots/06-analytics-donut.png",
      group: "security",
      featured: false,
      titleAr: "تحليلات المصاريف والتنبيهات غير المعتادة",
      titleEn: "Expense Donut & Anomaly Detection",
      descAr: "توزيع التصنيفات بألوان مميزة مضمونة + رصد تلقائي للمصروفات الأعلى من المتوسط بـ 1.8×.",
      descEn: "Guaranteed distinct-color category donut, ranked bars, and automatic ≥1.8× spend alerts."
    },
    {
      src: "screenshots/08-family-quota-switcher.png",
      group: "security",
      featured: false,
      titleAr: "سويتشر عيلاتي وحد الـ 3 عيلات",
      titleEn: "My Families Switcher & 3-Family Quota",
      descAr: "تبديل فوري بين العيلات مع عرض عدّاد الإنشاء (حد أقصى 3 عيلات منشأة و10 نشطة).",
      descEn: "Instant workspace switcher showing active creation quota (max 3 created / 10 active)."
    },
    {
      src: "screenshots/12-biometric-pin-lock.png",
      group: "security",
      featured: true,
      titleAr: "قفل الأمان بالبصمة والـ PIN",
      titleEn: "Biometric & PIN Security Gate",
      descAr: "حماية التطبيق بالكامل أو قفل كل عيلة بكود سري 4/6 أرقام (PBKDF2) مع البصمة.",
      descEn: "App-wide and per-family 4/6-digit PBKDF2 PIN gate integrated with Android BiometricPrompt."
    },
    {
      src: "screenshots/13-bank-autocapture.png",
      group: "security",
      featured: false,
      titleAr: "الالتقاط الذكي لإشعارات البنوك",
      titleEn: "Zero-SMS Bank Auto-Capture",
      descAr: "قراءة محلية اختيارية لإشعارات البنك الأهلي وبنك مصر وCIB وإنستاباي وفودافون كاش بدون إذن SMS.",
      descEn: "Opt-in local NotificationListener for Egyptian banks & wallets with zero SMS permission."
    },

    // Group 4: Dark Mode & Accessibility (4)
    {
      src: "screenshots/02-dashboard-dark.png",
      group: "dark",
      featured: true,
      titleAr: "الرئيسية (الوضع الداكن)",
      titleEn: "Deep Forest Dark Mode",
      descAr: "تصميم داكن متكامل بألوان Deep Forest Slate متحققة وفق معايير التباين WCAG AA.",
      descEn: "First-class Deep Forest Slate dark theme verified against WCAG AA contrast ratios."
    },
    {
      src: "screenshots/14-transactions-dark.png",
      group: "dark",
      featured: false,
      titleAr: "سجل المعاملات (الوضع الداكن)",
      titleEn: "Transactions Ledger (Dark)",
      descAr: "وضوح بصري عالٍ لإشارات الدخل والمصروف والتحويل داخل الوضع الداكن.",
      descEn: "High-legibility semantic +/- color accents and hairline rows in Dark Mode."
    },
    {
      src: "screenshots/15-quick-add-dark.png",
      group: "dark",
      featured: false,
      titleAr: "الإضافة السريعة (الوضع الداكن)",
      titleEn: "Quick Add Sheet (Dark)",
      descAr: "كل التصنيفات بأيقوناتها وألوانها ظاهرة في شاشة واحدة مريحة للعين ليلاً.",
      descEn: "All icon-backed categories visible on one comfortable low-glare sheet."
    },
    {
      src: "screenshots/16-accessibility-large-font.png",
      group: "dark",
      featured: false,
      titleAr: "دعم الخط الكبير 1.3× بدون أي قص",
      titleEn: "1.3× Large Font Accessibility",
      descAr: "تحوّل تلقائي لصفوف المؤشرات والتفاف مرن للشارات لراحة كبار السن ووضوح القراءة.",
      descEn: "Hero metrics auto-stack cleanly and pills wrap naturally at 1.3× system font scale."
    }
  ];

  const LAB_SAMPLES = {
    ar: [
      { label: "تفويلة بنزين 92", text: "تفويلة بنزين 92" },
      { label: "علاج لاماني", text: "علاج لاماني" },
      { label: "صيدلية العزبي", text: "صيدلية العزبي" },
      { label: "تجديد باقة نت وي", text: "تجديد باقة نت وي" },
      { label: "سوبرماركت خضار", text: "سوبرماركت خضار وفاكهة" },
      { label: "فاتورة الكهرباء", text: "شحن كارت الكهرباء" }
    ],
    en: [
      { label: "Uber airport fuel", text: "Uber airport fuel" },
      { label: "El Ezaby Pharmacy", text: "El Ezaby Pharmacy" },
      { label: "Carrefour grocery", text: "Carrefour grocery & coffee" },
      { label: "WE internet bill", text: "WE fiber internet bill" },
      { label: "Electricity card", text: "Prepaid electricity bill" },
      { label: "علاج لاماني (Custom)", text: "علاج لاماني" }
    ]
  };

  /* ------------------------------------------------------------------------
     1. Language & Color Scheme Helpers
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const langToggle = document.getElementById("langToggle");
  const demoInput = document.getElementById("demoDescInput");
  const labSamplesEl = document.getElementById("labSamples");
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const themeToggle = document.getElementById("themeToggle");
  const prefersDarkMql = window.matchMedia("(prefers-color-scheme: dark)");

  let userCustomTyped = false;

  function currentLang() {
    return htmlEl.lang === "en" ? "en" : "ar";
  }

  function getStoredScheme() {
    try {
      const v = localStorage.getItem("mf-color-scheme");
      return v === "light" || v === "dark" ? v : null;
    } catch (_) {
      return null;
    }
  }

  function getRenderedScheme() {
    const stored = getStoredScheme();
    if (stored) return stored;
    return prefersDarkMql.matches ? "dark" : "light";
  }

  function applySchemeMeta(stored) {
    if (metaScheme) {
      metaScheme.content = stored || "light dark";
    }
    syncHeroAdaptiveScreen();
  }

  /* ------------------------------------------------------------------------
     2. Interactive Hero Phone Switcher (Theme-Aware on Dashboard Pill)
     ------------------------------------------------------------------------ */
  const heroPhoneImg = document.getElementById("heroPhoneImg");
  const heroPhoneCaption = document.getElementById("heroPhoneCaption");
  const stagePills = Array.from(document.querySelectorAll(".stage-pill"));
  let activeStagePill = stagePills[0] || null;

  function resolvePillSrc(pill) {
    if (!pill) return "screenshots/01-dashboard-light.png";
    if (pill.dataset.themeAdaptive === "true") {
      return getRenderedScheme() === "dark"
        ? pill.dataset.srcDark
        : pill.dataset.srcLight;
    }
    return pill.dataset.src;
  }

  function swapHeroImage(nextSrc) {
    if (!heroPhoneImg || !nextSrc) return;
    if (heroPhoneImg.getAttribute("src") === nextSrc) return;
    heroPhoneImg.classList.add("is-swapping");
    const swap = () => {
      heroPhoneImg.src = nextSrc;
      heroPhoneImg.classList.remove("is-swapping");
    };
    const preload = new Image();
    preload.onload = swap;
    preload.onerror = swap;
    preload.src = nextSrc;
  }

  function syncHeroAdaptiveScreen() {
    if (activeStagePill && activeStagePill.dataset.themeAdaptive === "true") {
      swapHeroImage(resolvePillSrc(activeStagePill));
    }
  }

  function updateHeroCaption() {
    if (!activeStagePill || !heroPhoneCaption) return;
    heroPhoneCaption.textContent = currentLang() === "en"
      ? activeStagePill.dataset.en
      : activeStagePill.dataset.ar;
  }

  stagePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      if (pill === activeStagePill) return;
      stagePills.forEach((p) => {
        p.classList.toggle("is-active", p === pill);
        p.setAttribute("aria-selected", p === pill ? "true" : "false");
      });
      activeStagePill = pill;
      swapHeroImage(resolvePillSrc(pill));
      updateHeroCaption();
    });
  });

  /* ------------------------------------------------------------------------
     3. Color Scheme 2-State Toggle (Modern Web Guidance compliant)
     ------------------------------------------------------------------------ */
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const target = getRenderedScheme() === "dark" ? "light" : "dark";
      const systemScheme = prefersDarkMql.matches ? "dark" : "light";
      if (target === systemScheme) {
        try { localStorage.removeItem("mf-color-scheme"); } catch (_) {}
        applySchemeMeta(null);
      } else {
        try { localStorage.setItem("mf-color-scheme", target); } catch (_) {}
        applySchemeMeta(target);
      }
    });
  }

  prefersDarkMql.addEventListener("change", () => {
    if (!getStoredScheme()) {
      syncHeroAdaptiveScreen();
    }
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "mf-color-scheme") {
      applySchemeMeta(e.newValue === "light" || e.newValue === "dark" ? e.newValue : null);
    }
    if (e.key === "mf-lang" && (e.newValue === "ar" || e.newValue === "en")) {
      applyLang(e.newValue);
    }
  });

  /* ------------------------------------------------------------------------
     4. Live Bilingual SmartCategoryClassifier Mirror Demo
     ------------------------------------------------------------------------ */
  const labCatName = document.getElementById("labCategoryName");
  const labCatPill = document.getElementById("labCategoryPill");
  const labTierText = document.getElementById("labTierText");
  const labExplain = document.getElementById("labExplain");

  function normalizeAr(raw) {
    return (raw || "")
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[^\p{L}\p{N}\s]+/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function stripArPrefix(tok) {
    let t = tok;
    if (t.length >= 5 && (t.startsWith("وال") || t.startsWith("بال") || t.startsWith("لل"))) {
      t = t.slice(t.startsWith("لل") ? 2 : 3);
    } else if (t.length >= 4 && t.startsWith("ال")) {
      t = t.slice(2);
    } else if (t.length >= 4 && /^[ولبفك]/.test(t)) {
      t = t.slice(1);
    }
    return t;
  }

  const CLASSIFIER_RULES = [
    {
      ar: "أماني (تصنيف مخصص)",
      en: "Amani (Custom Category)",
      color: "#A0507A",
      tierAr: "الطبقة 1 • مطابقة تصنيف مخصص مع إزالة البادئة",
      tierEn: "Tier 1 • Custom Category Match (Proclitic Stripped)",
      explainAr: "تم تجريد بادئة «لـ» من «لاماني» ومطابقتها مع التصنيف المخصص قبل القاموس العام.",
      explainEn: "Stripped Arabic proclitic prefix 'لـ' from 'لاماني' to prioritize the user's custom category.",
      stems: ["اماني", "amani"]
    },
    {
      ar: "المواصلات والبنزين",
      en: "Transport & Fuel",
      color: "#61469E",
      tierAr: "الطبقة 3 • قاموس اللهجة المصرية والإنجليزية",
      tierEn: "Tier 3 • Egyptian Arabic & English Dictionary",
      explainAr: "تم التعرف على مصطلحات الوقود والمواصلات محلياً في أقل من 1ms بدون إنترنت.",
      explainEn: "Matched fuel & transport vocabulary locally in <1ms with zero network call.",
      stems: ["بنزين", "تفويله", "اوبر", "كريم", "مواصلات", "تاكسي", "مترو", "سولار", "uber", "fuel", "gas", "petrol", "parking", "careem", "taxi"]
    },
    {
      ar: "العلاج والصحة",
      en: "Health & Medical",
      color: "#B4472F",
      tierAr: "الطبقة 3 • قاموس اللهجة المصرية والإنجليزية",
      tierEn: "Tier 3 • Egyptian Arabic & English Dictionary",
      explainAr: "تم رصد مفردات الصيدليات والأطباء والتحاليل تلقائياً داخل جهازك.",
      explainEn: "Detected pharmacy, doctor, and medical terminology completely on-device.",
      stems: ["صيدليه", "العزبي", "دكتور", "علاج", "ادويه", "دوا", "كشف", "تحاليل", "مستشفي", "اسنان", "pharmacy", "ezaby", "doctor", "clinic", "dental", "hospital", "medicine"]
    },
    {
      ar: "الإنترنت والاتصالات",
      en: "Internet & Telecom",
      color: "#1B7A82",
      tierAr: "الطبقة 3 • قاموس اللهجة المصرية والإنجليزية",
      tierEn: "Tier 3 • Egyptian Arabic & English Dictionary",
      explainAr: "مطابقة دقيقة لكلمات باقات الإنترنت وشركات الاتصالات دون تداخل مع كلمات أطول.",
      explainEn: "Exact boundary match for telecom & internet keywords (immune to substring hijacks).",
      stems: ["نت", "انترنت", "وي", "باقه", "فودافون", "اورنج", "اتصالات", "رصيد", "موبايل", "راوتر", "internet", "wifi", "fiber", "vodafone", "orange", "telecom", "mobile"]
    },
    {
      ar: "الأكل والشرب",
      en: "Food & Groceries",
      color: "#0F4D3A",
      tierAr: "الطبقة 3 • قاموس اللهجة المصرية والإنجليزية",
      tierEn: "Tier 3 • Egyptian Arabic & English Dictionary",
      explainAr: "تم تصنيف مشتريات السوبرماركت والمطاعم والكافيهات فورياً أثناء الكتابة.",
      explainEn: "Classified grocery, restaurant, and coffee entries live as you type.",
      stems: ["سوبرماركت", "سوبر", "ماركت", "خضار", "فاكهه", "فطار", "غدا", "عشا", "مطعم", "كافيه", "قهوه", "بن", "فول", "طعميه", "كشري", "كارفور", "carrefour", "coffee", "grocery", "food", "restaurant", "cafe", "pizza"]
    },
    {
      ar: "الكهرباء والمياه والغاز",
      en: "Utilities & Bills",
      color: "#8D6417",
      tierAr: "الطبقة 3 • قاموس اللهجة المصرية والإنجليزية",
      tierEn: "Tier 3 • Egyptian Arabic & English Dictionary",
      explainAr: "تم التعرف على فواتير المرافق المنزلية وشحن الكروت تلقائياً.",
      explainEn: "Detected household utility bills and prepaid meter charges automatically.",
      stems: ["كهرباء", "كهربا", "ميه", "مياه", "غاز", "ايجار", "فاتوره", "كارت", "electricity", "water", "utility", "utilities", "rent", "bill"]
    },
    {
      ar: "التعليم والدراسة",
      en: "Education",
      color: "#2F5C9E",
      tierAr: "الطبقة 3 • قاموس اللهجة المصرية والإنجليزية",
      tierEn: "Tier 3 • Egyptian Arabic & English Dictionary",
      explainAr: "تم تصنيف مصاريف المدارس والكتب والدروس والكورسات تلقائياً.",
      explainEn: "Matched school tuition, books, courses, and tutoring entries locally.",
      stems: ["مدرسه", "جامعه", "كتب", "دروس", "كورس", "حضانه", "تعليم", "school", "tuition", "books", "course", "university"]
    }
  ];

  function classifyInput(rawText) {
    const norm = normalizeAr(rawText);
    if (norm.length < 2) return null;
    const rawTokens = norm.split(" ");
    const tokens = new Set([...rawTokens, ...rawTokens.map(stripArPrefix)]);

    for (const rule of CLASSIFIER_RULES) {
      for (const stem of rule.stems) {
        if (tokens.has(stem) || (stem.length >= 4 && norm.includes(stem))) {
          return rule;
        }
      }
    }
    return {
      ar: "أخرى ومستلزمات",
      en: "Other & Misc",
      color: "#565E57",
      tierAr: "احتياطي آمن • بانتظار اختيارك للتعلّم",
      tierEn: "Safe Fallback • Learns From Your Next Pick",
      explainAr: "عند اختيارك التصنيف يدوياً مرة واحدة، يتعلم المحرك هذه العبارة في الطبقة 2 (السجل الشخصي) للمرات القادمة.",
      explainEn: "Once you pick a category manually, Tier 2 personal history remembers this phrase automatically next time."
    };
  }

  function renderLabSamples() {
    if (!labSamplesEl) return;
    const lang = currentLang();
    const list = LAB_SAMPLES[lang] || LAB_SAMPLES.ar;
    const activeVal = demoInput ? demoInput.value : "";
    labSamplesEl.innerHTML = "";
    list.forEach((sample) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sample-chip" + (activeVal === sample.text ? " is-selected" : "");
      btn.dataset.text = sample.text;
      btn.textContent = sample.label;
      btn.addEventListener("click", () => {
        if (!demoInput) return;
        userCustomTyped = false;
        demoInput.value = sample.text;
        renderClassifier(sample.text);
        renderLabSamples();
        demoInput.focus();
      });
      labSamplesEl.appendChild(btn);
    });
  }

  function renderClassifier(text) {
    if (!labCatName || !labCatPill || !labTierText || !labExplain) return;
    const isEn = currentLang() === "en";
    const res = classifyInput(text);
    if (!res) {
      labCatName.textContent = isEn ? "Type at least 2 characters" : "اكتب حرفين على الأقل للتجربة";
      labCatPill.style.backgroundColor = "#565E57";
      labCatPill.style.color = "#FFFFFF";
      labTierText.textContent = isEn ? "On-device (<1ms)" : "محلي على جهازك (<1ms)";
      labExplain.textContent = isEn
        ? "Try typing 'Uber fuel', 'Carrefour', or tapping any sample chip above."
        : "جرّب كتابة «تفويلة بنزين» أو «علاج لاماني» أو اضغط على أي مثال بالأعلى.";
      return;
    }
    labCatName.textContent = isEn ? res.en : res.ar;
    labCatPill.style.backgroundColor = res.color;
    labCatPill.style.color = "#FFFFFF";
    labTierText.textContent = isEn ? res.tierEn : res.tierAr;
    labExplain.textContent = isEn ? res.explainEn : res.explainAr;
  }

  if (demoInput) {
    demoInput.addEventListener("input", () => {
      userCustomTyped = true;
      renderClassifier(demoInput.value);
      renderLabSamples();
    });
  }

  /* ------------------------------------------------------------------------
     5. Regional Wealth Pillar Tabs
     ------------------------------------------------------------------------ */
  const pillarTabs = Array.from(document.querySelectorAll(".pillar-tab"));
  const pillarPanels = Array.from(document.querySelectorAll(".pillar-panel"));

  pillarTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = "pillar-" + tab.dataset.pillar;
      pillarTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      pillarPanels.forEach((panel) => {
        const match = panel.id === targetId;
        panel.hidden = !match;
        panel.classList.toggle("is-active", match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Balanced 16-Screen Gallery (8 Featured in All + Expand to 16)
     ------------------------------------------------------------------------ */
  const galleryGrid = document.getElementById("galleryGrid");
  const galleryMoreWrap = document.getElementById("galleryMoreWrap");
  const galleryExpandBtn = document.getElementById("galleryExpandBtn");
  const filterChips = Array.from(document.querySelectorAll(".filter-chip"));
  let activeFilter = "all";
  let galleryExpanded = false;

  function renderGallery() {
    if (!galleryGrid) return;
    const isEn = currentLang() === "en";
    galleryGrid.innerHTML = "";

    SCREENS.forEach((screen, idx) => {
      const matchesCategory = activeFilter === "all" || screen.group === activeFilter;
      const matchesLimit = activeFilter !== "all" || galleryExpanded || screen.featured;
      const hidden = !(matchesCategory && matchesLimit);

      const fig = document.createElement("figure");
      fig.className = "gallery-item";
      fig.hidden = hidden;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "shot-trigger phone-bezel";
      btn.dataset.lightboxIndex = String(idx);
      btn.setAttribute("aria-label", (isEn ? "View " : "عرض ") + (isEn ? screen.titleEn : screen.titleAr));

      const img = document.createElement("img");
      img.src = screen.src;
      img.alt = isEn ? screen.titleEn : screen.titleAr;
      img.width = 540;
      img.height = 1205;
      img.loading = "lazy";
      btn.appendChild(img);

      const cap = document.createElement("figcaption");
      const title = document.createElement("div");
      title.className = "gallery-caption-title";
      title.textContent = isEn ? screen.titleEn : screen.titleAr;
      const sub = document.createElement("div");
      sub.className = "gallery-caption-sub";
      sub.textContent = isEn ? screen.descEn : screen.descAr;
      cap.appendChild(title);
      cap.appendChild(sub);

      fig.appendChild(btn);
      fig.appendChild(cap);
      galleryGrid.appendChild(fig);
    });

    if (galleryMoreWrap && galleryExpandBtn) {
      const showToggle = activeFilter === "all";
      galleryMoreWrap.hidden = !showToggle;
      if (showToggle) {
        const arText = galleryExpanded ? "إظهار أبرز 8 شاشات فقط" : "عرض جميع الـ 16 شاشة";
        const enText = galleryExpanded ? "Show Top 8 Featured Screens" : "Show All 16 Screens";
        galleryExpandBtn.innerHTML = `<span class="ar">${arText}</span><span class="en">${enText}</span>`;
      }
    }
  }

  if (galleryExpandBtn) {
    galleryExpandBtn.addEventListener("click", () => {
      galleryExpanded = !galleryExpanded;
      renderGallery();
    });
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.filter || "all";
      filterChips.forEach((c) => c.classList.toggle("is-active", c === chip));
      renderGallery();
    });
  });

  /* ------------------------------------------------------------------------
     7. Native Lightbox <dialog closedby="any">
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("screenLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxClose = document.getElementById("lightboxClose");
  let lightboxIndex = 0;

  function syncLightboxContent() {
    const item = SCREENS[lightboxIndex];
    if (!item || !lightboxImg) return;
    const isEn = currentLang() === "en";
    lightboxImg.src = item.src;
    lightboxImg.alt = isEn ? item.titleEn : item.titleAr;
    if (lightboxTitle) lightboxTitle.textContent = isEn ? item.titleEn : item.titleAr;
    if (lightboxDesc) lightboxDesc.textContent = isEn ? item.descEn : item.descAr;
    if (lightboxCounter) {
      lightboxCounter.innerHTML = `<bdi dir="ltr">${lightboxIndex + 1} / ${SCREENS.length}</bdi>`;
    }
  }

  function openLightbox(index) {
    if (!lightbox) return;
    lightboxIndex = (index + SCREENS.length) % SCREENS.length;
    syncLightboxContent();
    if (!lightbox.open) {
      lightbox.showModal();
    }
  }

  document.addEventListener("click", (ev) => {
    const trigger = ev.target.closest("[data-lightbox-index]");
    if (!trigger) return;
    const idx = Number.parseInt(trigger.dataset.lightboxIndex || "0", 10);
    if (!Number.isNaN(idx)) {
      openLightbox(idx);
    }
  });

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => {
      lightboxIndex = (lightboxIndex - 1 + SCREENS.length) % SCREENS.length;
      syncLightboxContent();
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => {
      lightboxIndex = (lightboxIndex + 1) % SCREENS.length;
      syncLightboxContent();
    });
  }

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener("click", () => lightbox.close());
  }

  if (lightbox) {
    lightbox.addEventListener("keydown", (ev) => {
      if (ev.key === "ArrowRight") {
        const delta = currentLang() === "ar" ? -1 : 1;
        lightboxIndex = (lightboxIndex + delta + SCREENS.length) % SCREENS.length;
        syncLightboxContent();
      } else if (ev.key === "ArrowLeft") {
        const delta = currentLang() === "ar" ? 1 : -1;
        lightboxIndex = (lightboxIndex + delta + SCREENS.length) % SCREENS.length;
        syncLightboxContent();
      }
    });

    // Safari fallback for declarative closedby="any" light-dismiss
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      lightbox.addEventListener("click", (event) => {
        if (event.target !== lightbox) return;
        const rect = lightbox.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) lightbox.close();
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Language Switch Orchestrator & Initial Hydration
     ------------------------------------------------------------------------ */
  function applyLang(lang) {
    htmlEl.lang = lang;
    htmlEl.dir = lang === "en" ? "ltr" : "rtl";
    try {
      localStorage.setItem("mf-lang", lang);
    } catch (_) {}

    if (demoInput) {
      demoInput.placeholder = lang === "en"
        ? demoInput.dataset.placeholderEn
        : demoInput.dataset.placeholderAr;
      if (!userCustomTyped || !demoInput.value.trim()) {
        demoInput.value = LAB_SAMPLES[lang][0].text;
      }
    }

    syncHeroAdaptiveScreen();
    updateHeroCaption();
    renderLabSamples();
    renderClassifier(demoInput ? demoInput.value : LAB_SAMPLES[lang][0].text);
    renderGallery();
    if (lightbox && lightbox.open) {
      syncLightboxContent();
    }
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLang(currentLang() === "ar" ? "en" : "ar");
    });
  }

  // Initial Hydrate
  applyLang(currentLang());
})();
