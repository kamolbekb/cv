window.CV_I18N = {
  en: {
    htmlLang: "en",
    pageTitle: "Kamol Shermatov — Backend Software Engineer",
    ui: {
      modeCv: "CV",
      modeTerminal: "Terminal",
      modeJson: "JSON",
      downloadCv: "Download CV (PDF)",
      downloadPdf: "download pdf",
      location: "Tashkent, Uzbekistan",
      copy: "copy",
      copied: "copied ✓",
      copyJson: "Copy JSON",
      copyCurl: "Copy curl",
      copiedShort: "Copied ✓",
      exitToCv: "exit → cv",
      cmdkPlaceholder: "Type a command or jump to section...",
      cmdkNav: "↑↓ navigate",
      cmdkSelect: "↵ select",
      cmdkClose: "esc close",
      termPlaceholder: "type 'help' (or: about, impact, experience, stack, lang ru, pdf)",
      footerHint: "Press <kbd>⌘K</kbd> to navigate · Try <strong>Terminal</strong> or <strong>JSON</strong> mode above"
    },
    hero: {
      name: "Kamol Shermatov",
      subtitleHtml:
        'building backend systems at <a href="https://datamicron.com/" target="_blank" rel="noopener">datamicron</a> &amp; co-founded <a href="https://youpro.uz/" target="_blank" rel="noopener">youpro</a>.<br />turning slow, data-heavy workflows into millisecond apis with .net &amp; python.'
    },
    sections: {
      impact: "Selected Impact",
      about: "About",
      experience: "Work Experience",
      skills: "Skills",
      education: "Education",
      languagesCerts: "Languages & Certs"
    },
    benchmark: {
      title: "BENCHMARK // Business Rules Engine Execution",
      replay: "replay ↻",
      before: "Before (broken cache)",
      after: "After (redesigned)",
      beforeVal: "1,400 ms",
      afterVal: "30 ms"
    },
    highlights: [
      {
        metric: "44×",
        label: "Latency cut (1.4s → 30ms)",
        desc: "Diagnosed and redesigned broken caching in a Python/FastAPI/Redis rules engine."
      },
      {
        metric: "11M+",
        label: "Rows streamed",
        desc: "Eliminated platform freezes by moving heavy DB loads to async background streaming."
      },
      {
        metric: "0 → Prod",
        label: "youPro marketplace API",
        desc: "Shipped .NET 8 backend, SignalR chat, IDOR/auth security audit, Docker & CI/CD."
      }
    ],
    about: [
      "I'm a backend software engineer building microservices, data-heavy platforms, and REST APIs, mainly with .NET (C#, ASP.NET Core) and Python (FastAPI).",
      "Before moving into engineering, I worked in customer-facing and marketing roles, so I naturally look at backend work from the product side too—figuring out what's actually slowing users down and breaking messy problems into clear, maintainable systems.",
      "I'm most comfortable owning a service end to end: designing APIs, modeling data, tuning performance, and keeping things reliable in production."
    ],
    experience: [
      {
        company: "Datamicron",
        url: "https://datamicron.com/",
        badge: "Full-time",
        role: "Software Engineer",
        period: "Feb 2025 – Present",
        projects: [
          {
            name: "Business Rules Engine",
            stack: "Python · FastAPI · MongoDB · Redis · React · TypeScript",
            bullets: [
              "Reduced rule-flow execution latency <strong>~44× (from ~1.4s to ~30ms)</strong> by diagnosing and redesigning broken caching logic.",
              "Eliminated platform freezes during <strong>11M+ row</strong> database loads by moving ingestion to asynchronous background streaming with live progress tracking.",
              "Redesigned the core rule data model from three tiers to two with built-in versioning, standardizing rule creation, reuse, and rollback across the platform.",
              "Built a visual workflow engine and editor allowing analysts to chain rules, branching, and formulas—and test flows before production release.",
              "Integrated ML model inference directly into no-code workflows, letting analysts apply predictions without writing code."
            ]
          },
          {
            name: "Statistical Data Warehouse Platform",
            stack: "C# · .NET 8 · ASP.NET Core · MediatR (CQRS) · EF Core · PostgreSQL · HDFS",
            bullets: [
              "Engineered the Dataset Lifecycle Management (SDLM) service end to end—automating dataset registration, status workflows, multi-format previews, supporting-file downloads, and year-based filtering.",
              "Built a configurable data-loading framework with upload job history, column mapping, transformations, multi-destination routing, and faster HDFS ingestion.",
              "Architected and launched the Trade service from scratch, delivering its CQRS API layer, analytical report generation, dashboard filters, exports, and notifications.",
              "Enforced division-based access control (user groups and permissions) and built an in-app notification system with deep linking and deletion handling.",
              "Automated metadata synchronization for unstructured datasets to keep catalog records consistent across storage layers."
            ]
          }
        ]
      },
      {
        company: "youPro",
        url: "https://youpro.uz/",
        badge: "Self-employed",
        role: "Software Engineer & Co-Founder",
        period: "Aug 2025 – Jun 2026",
        projects: [
          {
            name: "Task-Marketplace Backend",
            stack: "C# · .NET 8 · ASP.NET Core · EF Core · PostgreSQL · SignalR · Docker · GitHub Actions",
            bullets: [
              "Architected and shipped the core marketplace REST API end to end—powering task publishing, applications, executor profiles, saved tasks, and a personalized recommendation feed.",
              "Implemented multi-provider authentication (OTP, password, Google, and Apple sign-in) and ran a security audit that remediated <strong>IDOR, auth-bypass, and rate-limiting</strong> gaps alongside hardened security headers.",
              "Engineered real-time chat with SignalR supporting media attachments between clients and executors.",
              "Automated production deployment and CI/CD on Hetzner VPS (Docker Compose, Caddy, Cloudflare R2, GitHub Actions) with nightly automated PostgreSQL backups to R2."
            ]
          }
        ]
      },
      {
        company: "Datamicron",
        url: "https://datamicron.com/",
        badge: "Internship",
        role: "Software Engineering Intern",
        period: "Dec 2024 – Jan 2025",
        bullets: [
          "Built backend API endpoints and database integrations with ASP.NET Web API and EF Core, contributing to web features in Blazor.",
          "Ramped up quickly on production codebases and delivery workflows, earning conversion to a full-time Software Engineer role after two months."
        ]
      }
    ],
    skillCats: {
      core: "Core",
      systems: "Systems",
      delivery: "Delivery"
    },
    education: {
      school: "PDP Academy",
      period: "2024 – 2025",
      field: ".NET Backend Development",
      desc: "Intensive backend engineering program covering C#, .NET, ASP.NET Core, EF Core, SQL, PostgreSQL, OOP, and N-tier API architecture."
    },
    languages: [
      { name: "English", level: "Professional working" },
      { name: "Russian", level: "Full professional" },
      { name: "Uzbek", level: "Native / bilingual" }
    ],
    certs: [
      { name: "Claude Code in Action", issuer: "Anthropic (2026)" },
      { name: "SQL (Intermediate)", issuer: "HackerRank (2025)" }
    ],
    terminal: {
      bootTitle: "Kamol Shermatov — Backend Software Engineer (.NET 8 & Python)",
      bootHint: "Type 'help' to see available commands, 'lang ru|uz|en' to switch language, or 'exit' to return to CV.",
      notFound: "command not found:",
      tryHelp: "Type 'help' for options."
    },
    jarocki: {
      inCity: "in tashkent",
      navWork: "work",
      navStack: "stack",
      navTerminal: "cli",
      navDownload: "download",
      githubLabel: "github",
      pastYear: "past year",
      tabContrib: "contributions",
      tabLatency: "latency 44×",
      tabStream: "streaming 11M+",
      contribUnit: "contributions",
      latencyCaption: "1,400ms → 30ms · 44× faster rules engine",
      streamCaption: "11M+ rows · async background streaming · 0 freezes",
      elsewhere: "elsewhere",
      expandHint: "click row to expand"
    }
  },

  ru: {
    htmlLang: "ru",
    pageTitle: "Камол Шерматов — Backend-разработчик (.NET 8 и Python)",
    ui: {
      modeCv: "Резюме",
      modeTerminal: "Терминал",
      modeJson: "JSON",
      downloadCv: "Скачать резюме (PDF)",
      downloadPdf: "скачать pdf",
      location: "Ташкент, Узбекистан",
      copy: "копировать",
      copied: "скопировано ✓",
      copyJson: "Копировать JSON",
      copyCurl: "Копировать curl",
      copiedShort: "Скопировано ✓",
      exitToCv: "выход → резюме",
      cmdkPlaceholder: "Введите команду или раздел...",
      cmdkNav: "↑↓ выбор",
      cmdkSelect: "↵ открыть",
      cmdkClose: "esc закрыть",
      termPlaceholder: "введите 'help' (или: about, impact, experience, stack, lang uz, pdf)",
      footerHint: "Нажмите <kbd>⌘K</kbd> для навигации · Попробуйте режимы <strong>Терминал</strong> или <strong>JSON</strong> сверху"
    },
    hero: {
      name: "Камол Шерматов",
      subtitleHtml:
        'разрабатываю backend-системы в <a href="https://datamicron.com/" target="_blank" rel="noopener">datamicron</a>, сооснователь <a href="https://youpro.uz/" target="_blank" rel="noopener">youpro</a>.<br />превращаю медленные процессы работы с данными в быстрые api на .net и python.'
    },
    sections: {
      impact: "Ключевые результаты",
      about: "О себе",
      experience: "Опыт работы",
      skills: "Навыки",
      education: "Образование",
      languagesCerts: "Языки и сертификаты"
    },
    benchmark: {
      title: "БЕНЧМАРК // Выполнение Business Rules Engine",
      replay: "повторить ↻",
      before: "До (сломанный кэш)",
      after: "После (переработан)",
      beforeVal: "1 400 мс",
      afterVal: "30 мс"
    },
    highlights: [
      {
        metric: "44×",
        label: "Ускорение (1,4 с → 30 мс)",
        desc: "Нашёл причину и переработал сломанное кэширование в rules-engine на Python/FastAPI/Redis."
      },
      {
        metric: "11M+",
        label: "Строк в потоке",
        desc: "Убрал зависания платформы, переведя тяжёлые загрузки БД на асинхронный стриминг в фоне."
      },
      {
        metric: "0 → Prod",
        label: "Бэкенд маркетплейса youPro",
        desc: "Спроектировал и запустил API на .NET 8, чат на SignalR, аудит безопасности (IDOR/Auth), Docker и CI/CD."
      }
    ],
    about: [
      "Я backend-разработчик: создаю микросервисы, нагруженные платформы для работы с данными и REST API преимущественно на .NET (C#, ASP.NET Core) и Python (FastAPI).",
      "До перехода в разработку я работал с клиентами и в маркетинге, поэтому смотрю на backend и со стороны продукта — ищу, что реально тормозит пользователей, и превращаю сложные задачи в понятные, поддерживаемые системы.",
      "Комфортнее всего чувствую себя, когда отвечаю за сервис целиком: от проектирования API и модели данных до оптимизации запросов и стабильной работы в продакшене."
    ],
    experience: [
      {
        company: "Datamicron",
        url: "https://datamicron.com/",
        badge: "Полная занятость",
        role: "Software Engineer",
        period: "Фев 2025 – наст. время",
        projects: [
          {
            name: "Business Rules Engine",
            stack: "Python · FastAPI · MongoDB · Redis · React · TypeScript",
            bullets: [
              "Сократил время выполнения цепочек правил <strong>~в 44 раза (с ~1,4 с до ~30 мс)</strong>, диагностировав и переработав сломанное кэширование.",
              "Устранил зависания платформы при загрузке <strong>11M+ строк</strong>, переведя импорт на асинхронную потоковую обработку в фоне с отслеживанием прогресса.",
              "Перепроектировал основную модель данных с трёх уровней на два со встроенным версионированием — унифицировав создание, переиспользование и откат правил.",
              "Разработал визуальный движок и редактор процессов, где аналитики собирают правила, ветвления и формулы и тестируют их до релиза.",
              "Интегрировал инференс ML-моделей прямо в no-code процессы, чтобы аналитики применяли прогнозы без написания кода."
            ]
          },
          {
            name: "Statistical Data Warehouse Platform",
            stack: "C# · .NET 8 · ASP.NET Core · MediatR (CQRS) · EF Core · PostgreSQL · HDFS",
            bullets: [
              "Разработал сервис управления жизненным циклом датасетов (SDLM) под ключ: регистрация, статусы, предпросмотр всех форматов, скачивание файлов и фильтрация по годам.",
              "Создал настраиваемый фреймворк загрузки данных с историей задач, маппингом колонок, трансформациями, маршрутизацией по разным хранилищам и ускоренной загрузкой в HDFS.",
              "Спроектировал и запустил с нуля сервис Trade: CQRS/API-слой, генерацию аналитических отчётов, фильтры дашбордов, экспорт и уведомления.",
              "Реализовал разграничение доступа по подразделениям (группы и права) и систему уведомлений в приложении с deep links и обработкой удаления.",
              "Автоматизировал синхронизацию метаданных для неструктурированных датасетов, обеспечив согласованность каталога."
            ]
          }
        ]
      },
      {
        company: "youPro",
        url: "https://youpro.uz/",
        badge: "Сооснователь",
        role: "Software Engineer & Co-Founder",
        period: "Авг 2025 – Июн 2026",
        projects: [
          {
            name: "Бэкенд маркетплейса задач",
            stack: "C# · .NET 8 · ASP.NET Core · EF Core · PostgreSQL · SignalR · Docker · GitHub Actions",
            bullets: [
              "Спроектировал и вывел в продакшен основной REST API маркетплейса: публикация заданий, отклики, профили исполнителей, сохранённые задачи и персональная лента рекомендаций.",
              "Реализовал авторизацию (OTP, пароль, Google и Apple Sign-In) и провёл аудит безопасности, закрыв уязвимости <strong>IDOR, обхода авторизации и rate-limiting</strong>, а также настроив security headers.",
              "Разработал чат в реальном времени на SignalR с поддержкой медиавложений между заказчиками и исполнителями.",
              "Автоматизировал деплой и CI/CD на Hetzner VPS (Docker Compose, Caddy, Cloudflare R2, GitHub Actions) и ночные резервные копии PostgreSQL в R2."
            ]
          }
        ]
      },
      {
        company: "Datamicron",
        url: "https://datamicron.com/",
        badge: "Стажировка",
        role: "Software Engineering Intern",
        period: "Дек 2024 – Янв 2025",
        bullets: [
          "Разрабатывал backend API-эндпоинты и интеграции с БД на ASP.NET Web API и EF Core, участвовал в разработке веб-интерфейсов на Blazor.",
          "Быстро влился в продакшен-кодовую базу и процессы команды, перейдя в штат на позицию Software Engineer спустя два месяца."
        ]
      }
    ],
    skillCats: {
      core: "Основное",
      systems: "Архитектура",
      delivery: "Инфра"
    },
    education: {
      school: "PDP Academy",
      period: "2024 – 2025",
      field: ".NET Backend-разработка",
      desc: "Интенсивная программа по backend-разработке: C#, .NET, ASP.NET Core, EF Core, SQL, PostgreSQL, ООП и многоуровневая архитектура API."
    },
    languages: [
      { name: "Английский", level: "Профессиональный рабочий" },
      { name: "Русский", level: "Свободное владение" },
      { name: "Узбекский", level: "Родной" }
    ],
    certs: [
      { name: "Claude Code in Action", issuer: "Anthropic (2026)" },
      { name: "SQL (Intermediate)", issuer: "HackerRank (2025)" }
    ],
    terminal: {
      bootTitle: "Камол Шерматов — Backend-разработчик (.NET 8 и Python)",
      bootHint: "Введите 'help' для списка команд, 'lang en|ru|uz' для смены языка или 'exit' для возврата к резюме.",
      notFound: "команда не найдена:",
      tryHelp: "Введите 'help' для списка команд."
    },
    jarocki: {
      inCity: "в ташкенте",
      navWork: "опыт",
      navStack: "стек",
      navTerminal: "cli",
      navDownload: "скачать",
      githubLabel: "github",
      pastYear: "за год",
      tabContrib: "коммиты",
      tabLatency: "ускорение 44×",
      tabStream: "стриминг 11M+",
      contribUnit: "контрибуций",
      latencyCaption: "1 400 мс → 30 мс · ускорение rules-engine в 44×",
      streamCaption: "11M+ строк · асинхронный стриминг · 0 зависаний",
      elsewhere: "контакты",
      expandHint: "нажмите для деталей"
    }
  },

  uz: {
    htmlLang: "uz",
    pageTitle: "Kamol Shermatov — Backend dasturiy ta'minot muhandisi",
    ui: {
      modeCv: "Rezyume",
      modeTerminal: "Terminal",
      modeJson: "JSON",
      downloadCv: "Rezyumeni yuklab olish (PDF)",
      downloadPdf: "pdf yuklash",
      location: "Toshkent, O‘zbekiston",
      copy: "nusxa",
      copied: "nusxalandi ✓",
      copyJson: "JSON nusxalash",
      copyCurl: "curl nusxalash",
      copiedShort: "Nusxalandi ✓",
      exitToCv: "chiqish → rezyume",
      cmdkPlaceholder: "Buyruq yozing yoki bo‘limga o‘ting...",
      cmdkNav: "↑↓ tanlash",
      cmdkSelect: "↵ ochish",
      cmdkClose: "esc yopish",
      termPlaceholder: "'help' yozing (yoki: about, impact, experience, stack, lang en, pdf)",
      footerHint: "Tezkor o‘tish uchun <kbd>⌘K</kbd> bosing · Yuqoridan <strong>Terminal</strong> yoki <strong>JSON</strong> rejimini sinab ko‘ring"
    },
    hero: {
      name: "Kamol Shermatov",
      subtitleHtml:
        '<a href="https://datamicron.com/" target="_blank" rel="noopener">datamicron</a> kompaniyasida backend tizimlar quraman va <a href="https://youpro.uz/" target="_blank" rel="noopener">youpro</a> hammuassisiman.<br />.net va python yordamida sekin ma\'lumot jarayonlarini tezkor api\'larga aylantiraman.'
    },
    sections: {
      impact: "Asosiy natijalar",
      about: "Men haqimda",
      experience: "Ish tajribasi",
      skills: "Ko‘nikmalar",
      education: "Ta'lim",
      languagesCerts: "Tillar va sertifikatlar"
    },
    benchmark: {
      title: "BENCHMARK // Business Rules Engine bajarilish vaqti",
      replay: "qayta ↻",
      before: "Oldin (noto‘g‘ri kesh)",
      after: "Keyin (qayta qurilgan)",
      beforeVal: "1 400 ms",
      afterVal: "30 ms"
    },
    highlights: [
      {
        metric: "44×",
        label: "Tezlashtirish (1,4 s → 30 ms)",
        desc: "Python/FastAPI/Redis qoidalar dvigatelida noto‘g‘ri keshlashni aniqlab, qayta loyihaladim."
      },
      {
        metric: "11M+",
        label: "Oqimli yuklangan qatorlar",
        desc: "Katta hajmli yuklashlarni fonda asinxron oqimga o‘tkazib, platforma qotishini bartaraf etdim."
      },
      {
        metric: "0 → Prod",
        label: "youPro marketpleys API",
        desc: ".NET 8 backend, SignalR chat, IDOR/auth xavfsizlik auditi, Docker va CI/CD'ni noldan ishga tushirdim."
      }
    ],
    about: [
      "Men asosan .NET (C#, ASP.NET Core) va Python (FastAPI) texnologiyalarida mikroservislar, katta ma'lumot platformalari hamda REST API'lar yaratuvchi backend dasturchiman.",
      "Dasturlashga o‘tishdan oldin mijozlar bilan ishlash va marketing sohasida tajriba orttirganman — shu sababli backend yechimlarga mahsulot nuqtai nazaridan ham qarayman va foydalanuvchini sekinlashtirayotgan muammolarni aniq, barqaror arxitekturaga aylantiraman.",
      "Xizmatni boshidan oxirigacha o‘z zimmamga olishda eng samaraliman: API dizayni, ma'lumotlar modeli, unumdorlikni oshirish va production'da barqaror ishlashini ta'minlash."
    ],
    experience: [
      {
        company: "Datamicron",
        url: "https://datamicron.com/",
        badge: "To‘liq stavka",
        role: "Software Engineer",
        period: "Fev 2025 – Hozirgacha",
        projects: [
          {
            name: "Business Rules Engine",
            stack: "Python · FastAPI · MongoDB · Redis · React · TypeScript",
            bullets: [
              "Noto‘g‘ri ishlagan keshlash mantiqini aniqlab qayta loyihalash orqali qoidalar bajarilish vaqtini <strong>~44 baravar (1,4 s dan 30 ms gacha)</strong> qisqartirdim.",
              "<strong>11M+ qatorli</strong> ma'lumotlar bazasini yuklashni real vaqtda jarayon ko‘rsatkichli fonda oqimli (streaming) yuklashga o‘tkazib, platforma qotishini bartaraf etdim.",
              "Asosiy qoidalar ma'lumot modelini uch darajadan versiyalanadigan ikki darajali arxitekturaga qayta loyihalab, qoidalarni yaratish va qayta ishlatishni standartlashtirdim.",
              "Analitiklar dasturchilarsiz qoidalar, shartlar va formulalarni bog‘lab, relizdan oldin sinab ko‘ra oladigan vizual workflow dvigateli va muharririni yaratdim.",
              "No-code jarayonlarga ML modellarini integratsiya qilib, analitiklarga kod yozmasdan bashoratlardan foydalanish imkonini berdim."
            ]
          },
          {
            name: "Statistical Data Warehouse Platform",
            stack: "C# · .NET 8 · ASP.NET Core · MediatR (CQRS) · EF Core · PostgreSQL · HDFS",
            bullets: [
              "Dataset Lifecycle Management (SDLM) xizmatini to‘liq ishlab chiqdim: ro‘yxatga olish, holatlar boshqaruvi, barcha formatlarni ko‘rish, fayllarni yuklab olish va yil bo‘yicha filtrlash.",
              "Yuklash tarixi, ustunlarni moslashtirish, transformatsiyalar, turli manzillarga yo‘naltirish va tezlashtirilgan HDFS yuklashga ega moslashuvchan data-loading freymvorkini yaratdim.",
              "Trade xizmatini noldan arxitektura qilib ishga tushirdim: CQRS API qatlami, analitik hisobotlar, dashboard filtrlari, eksport va bildirishnomalar.",
              "Bo‘limlar asosida kirish nazorati (guruhlar va ruxsatlar) hamda deep link va o‘chirishni qo‘llab-quvvatlovchi ichki bildirishnoma tizimini joriy etdim.",
              "Tuzilmagan (unstructured) datasetlar uchun metama'lumotlar sinxronizatsiyasini avtomatlashtirdim."
            ]
          }
        ]
      },
      {
        company: "youPro",
        url: "https://youpro.uz/",
        badge: "Hammuassis",
        role: "Software Engineer & Co-Founder",
        period: "Avg 2025 – Iyn 2026",
        projects: [
          {
            name: "Vazifalar marketpleysi backendi",
            stack: "C# · .NET 8 · ASP.NET Core · EF Core · PostgreSQL · SignalR · Docker · GitHub Actions",
            bullets: [
              "Marketpleysning asosiy REST API tizimini noldan yaratdim: vazifalar joylash, arizalar, ijrochi profillari, saqlangan vazifalar va shaxsiylashtirilgan tavsiyalar lentasi.",
              "Ko‘p usulli autentifikatsiya (OTP, parol, Google va Apple Sign-In) yaratdim hamda xavfsizlik auditi o‘tkazib <strong>IDOR, autentifikatsiyani chetlab o‘tish va rate-limiting</strong> zaifliklarini bartaraf etdim.",
              "Mijoz va ijrochilar o‘rtasida media fayllarni qo‘llab-quvvatlovchi SignalR real-vaqt chatini ishlab chiqdim.",
              "Hetzner VPS'da Docker Compose, Caddy, Cloudflare R2 va GitHub Actions orqali production CI/CD hamda PostgreSQL'ning tungi avtomatik zaxira nusxalarini sozladim."
            ]
          }
        ]
      },
      {
        company: "Datamicron",
        url: "https://datamicron.com/",
        badge: "Amaliyot",
        role: "Software Engineering Intern",
        period: "Dek 2024 – Yan 2025",
        bullets: [
          "ASP.NET Web API va EF Core yordamida backend API endpointlari hamda ma'lumotlar bazasi integratsiyalarini ishlab chiqdim, Blazor funksiyalariga hissa qo‘shdim.",
          "Production kod bazasi va jamoaviy jarayonlarga tez moslashib, ikki oy ichida to‘liq stavkali Software Engineer lavozimiga o‘tdim."
        ]
      }
    ],
    skillCats: {
      core: "Asosiy",
      systems: "Arxitektura",
      delivery: "Infratuzilma"
    },
    education: {
      school: "PDP Academy",
      period: "2024 – 2025",
      field: ".NET Backend dasturlash",
      desc: "C#, .NET, ASP.NET Core, EF Core, SQL, PostgreSQL, OOP va N-tier API arxitekturasiga yo‘naltirilgan intensiv backend dasturi."
    },
    languages: [
      { name: "Ingliz tili", level: "Professional ish darajasi" },
      { name: "Rus tili", level: "Erkin professional" },
      { name: "O‘zbek tili", level: "Ona tili" }
    ],
    certs: [
      { name: "Claude Code in Action", issuer: "Anthropic (2026)" },
      { name: "SQL (Intermediate)", issuer: "HackerRank (2025)" }
    ],
    terminal: {
      bootTitle: "Kamol Shermatov — Backend dasturiy ta'minot muhandisi (.NET 8 va Python)",
      bootHint: "Buyruqlar uchun 'help', tilni o‘zgartirish uchun 'lang en|ru|uz', rezyumega qaytish uchun 'exit' yozing.",
      notFound: "buyruq topilmadi:",
      tryHelp: "Mavjud buyruqlar uchun 'help' yozing."
    },
    jarocki: {
      inCity: "toshkentda",
      navWork: "tajriba",
      navStack: "stek",
      navTerminal: "cli",
      navDownload: "yuklash",
      githubLabel: "github",
      pastYear: "so‘nggi yil",
      tabContrib: "hissalar",
      tabLatency: "tezlik 44×",
      tabStream: "oqim 11M+",
      contribUnit: "hissa",
      latencyCaption: "1 400 ms → 30 ms · 44× tezroq rules-engine",
      streamCaption: "11M+ qator · fonda asinxron oqim · 0 qotish",
      elsewhere: "havolalar",
      expandHint: "batafsil uchun bosing"
    }
  }
};
