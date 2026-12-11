window.CV_I18N = {
  en: {
    htmlLang: "en",
    pageTitle: "Kamol Shermatov — Backend Software Engineer",
    role: "Backend Software Engineer (.NET, Python)",
    name: "Kamol Shermatov",
    tagline:
      "Backend engineering for data-heavy platforms, decision automation, and production APIs. I own services end to end and make sure they hold up under real load.",
    nav: {
      about: "About",
      impact: "Selected Impact",
      work: "Work",
      stack: "Stack",
      education: "Education",
      elsewhere: "Elsewhere"
    },
    mobileNav: {
      impact: "Impact",
      work: "Work",
      stack: "Stack",
      contact: "Contact"
    },
    ui: {
      inCity: "in tashkent",
      pdfCta: "Download PDF →",
      pdfPickTitle: "Choose CV language",
      pdfPreview: "Preview",
      pdfModalTitle: "Resume / CV (PDF)",
      pdfDownload: "Download ↓",
      pdfOpen: "Open ↗",
      expandHint: "click a row to expand",
      copy: "copy",
      copied: "copied ✓",
      cmdkPlaceholder: "Jump to section, switch language, or download PDF…",
      footerHint: "press Ctrl+K",
      languagesLabel: "Languages",
      certsLabel: "Certificates"
    },
    about: {
      text: "I'm most effective owning a backend service end to end: designing APIs, modeling data, tuning slow queries, and keeping systems stable in production. Working across .NET 8 (C#, ASP.NET Core) and Python (FastAPI), I focus on data-heavy platforms—and my earlier customer-facing background helps me turn messy product bottlenecks into clear, maintainable architecture.",
      meta: "Tashkent, Uzbekistan (UTC+5) · Open to local Middle/Middle+ & remote backend roles · English, Russian, Uzbek"
    },
    impact: [
      {
        metric: "1.4s → 30ms (44×)",
        desc: "Cut Business Rules Engine execution latency ~44× by diagnosing broken caching logic and redesigning the caching layer.",
        source: "Datamicron · Business Rules Engine"
      },
      {
        metric: "11M+ rows streamed",
        desc: "Eliminated platform freezes during heavy database imports by moving ingestion to asynchronous background streaming with live progress tracking.",
        source: "Datamicron · Business Rules Engine"
      },
      {
        metric: "0 → Prod marketplace",
        desc: "Co-founded youPro and shipped its .NET 8 backend from scratch: REST API, SignalR real-time chat, IDOR/auth security audit, Docker/Caddy deploy, and CI/CD.",
        source: "youPro · Co-Founder"
      }
    ],
    work: [
      {
        company: "Datamicron",
        location: "Tashkent · On-site",
        role: "Software Engineer",
        badge: "Full-time",
        period: "Feb 2025 — Present",
        stack: ["C#", ".NET 8", "ASP.NET Core", "MediatR (CQRS)", "EF Core", "PostgreSQL", "Python", "FastAPI", "MongoDB", "Redis", "HDFS", "React", "TypeScript"],
        projects: [
          {
            name: "Business Rules Engine",
            bullets: [
              { lead: "44× faster execution:", text: "Reduced rule-flow execution latency from ~1.4s to ~30ms by diagnosing and redesigning broken caching logic." },
              { lead: "11M+ row streaming:", text: "Stopped large database loads from freezing the platform via asynchronous background streaming with live progress." },
              { lead: "Versioned data model:", text: "Simplified the core rule schema from three tiers to two with built-in versioning for consistent reuse and rollback." },
              { lead: "No-code workflow & ML:", text: "Built the visual editor for chaining rules, branching, and formulas—and integrated ML model inference directly into analyst workflows." }
            ]
          },
          {
            name: "Statistical Data Warehouse Platform",
            bullets: [
              { lead: "Dataset lifecycle (SDLM):", text: "Engineered dataset registration, status workflows, multi-format previews, supporting-file downloads, and year-based filtering end to end." },
              { lead: "Data-loading framework:", text: "Built configurable upload jobs with history tracking, column mapping, transformations, multi-destination routing, and faster HDFS ingestion." },
              { lead: "Trade service from scratch:", text: "Delivered the CQRS/MediatR API layer, analytical reports, dashboard filters, exports, and in-app notifications with deep links." },
              { lead: "Access control & metadata:", text: "Enforced division-based RBAC (user groups and permissions) and automated metadata sync for unstructured datasets." }
            ]
          }
        ]
      },
      {
        company: "youPro",
        location: "Tashkent · Hybrid",
        role: "Software Engineer & Co-Founder",
        badge: "Self-employed",
        period: "Aug 2025 — Jun 2026",
        stack: ["C#", ".NET 8", "ASP.NET Core", "EF Core", "PostgreSQL", "SignalR", "Docker Compose", "Caddy", "Cloudflare R2", "GitHub Actions"],
        projects: [
          {
            name: "Task-Marketplace Backend",
            bullets: [
              { lead: "Core marketplace API:", text: "Architected and shipped task publishing, applications, executor profiles, saved tasks, and a personalized recommendation feed." },
              { lead: "Auth & security audit:", text: "Built OTP, password, Google, and Apple sign-in—then ran a security audit remediating IDOR, auth-bypass, rate-limiting gaps, and security headers." },
              { lead: "Real-time SignalR chat:", text: "Implemented live client-executor messaging with media attachment support." },
              { lead: "Production ops & CI/CD:", text: "Automated Hetzner VPS deployment (Docker Compose, Caddy, Cloudflare R2, GitHub Actions) with nightly PostgreSQL backups to R2." }
            ]
          }
        ]
      },
      {
        company: "Datamicron",
        location: "Tashkent · On-site",
        role: "Software Engineering Intern",
        badge: "Internship",
        period: "Dec 2024 — Jan 2025",
        stack: ["C#", ".NET", "ASP.NET Web API", "EF Core", "Blazor", "Git"],
        projects: [
          {
            name: "Backend Onboarding",
            bullets: [
              { lead: "Production API delivery:", text: "Built backend API endpoints and database integrations with ASP.NET Web API and EF Core, contributing to internal Blazor features." },
              { lead: "2-month conversion:", text: "Ramped up quickly on production codebases and delivery workflows, earning full-time Software Engineer conversion after two months." }
            ]
          }
        ]
      }
    ],
    stackGroups: [
      { label: "Backend", items: ["C#", ".NET 8", "ASP.NET Core", "ASP.NET Web API", "Python", "FastAPI", "SignalR"] },
      { label: "Data & Caching", items: ["PostgreSQL", "SQL", "Entity Framework Core", "MongoDB", "Redis", "HDFS", "Performance Tuning"] },
      { label: "Architecture", items: ["Microservices", "REST APIs", "CQRS / MediatR", "Clean Architecture", "RBAC & Application Security"] },
      { label: "DevOps & Tooling", items: ["Docker", "Docker Compose", "GitHub Actions (CI/CD)", "Caddy", "Cloudflare R2", "Git"] },
      { label: "Frontend", items: ["TypeScript", "React", "Blazor"] }
    ],
    education: {
      school: "PDP Academy",
      period: "2024 — 2025",
      field: ".NET Backend Development",
      desc: "Intensive backend engineering program covering C#, .NET, ASP.NET Core, Entity Framework Core, SQL, PostgreSQL, OOP, and N-tier API architecture."
    },
    languages: ["Uzbek · Native", "Russian · Full professional", "English · Professional working"],
    certs: [
      "Anthropic — Claude Code in Action (2026)",
      "HackerRank — SQL Intermediate (2025)"
    ],
    elsewhere: [
      { label: "Telegram", value: "@Pro_Kopfkino", href: "https://t.me/Pro_Kopfkino" },
      { label: "Email", value: "kamolshermatov04@gmail.com", action: "copy-email" },
      { label: "LinkedIn", value: "in/kamol-shermatov", href: "https://www.linkedin.com/in/kamol-shermatov/" },
      { label: "GitHub", value: "github.com/kamolbekb", href: "https://github.com/kamolbekb" },
      { label: "youPro", value: "youpro.uz", href: "https://youpro.uz/" }
    ]
  },

  ru: {
    htmlLang: "ru",
    pageTitle: "Камол Шерматов — Backend-разработчик (.NET, Python)",
    role: "Backend-разработчик (.NET, Python)",
    name: "Камол Шерматов",
    tagline:
      "Backend для нагруженных платформ данных, автоматизации решений и продакшен-API. Беру сервисы под ключ и отвечаю за их стабильность под реальной нагрузкой.",
    nav: {
      about: "О себе",
      impact: "Результаты",
      work: "Опыт",
      stack: "Стек",
      education: "Образование",
      elsewhere: "Контакты"
    },
    mobileNav: {
      impact: "Итоги",
      work: "Опыт",
      stack: "Стек",
      contact: "Связь"
    },
    ui: {
      inCity: "в ташкенте",
      pdfCta: "Скачать PDF →",
      pdfPickTitle: "Выберите язык резюме",
      pdfPreview: "Просмотр",
      pdfModalTitle: "Резюме (PDF)",
      pdfDownload: "Скачать ↓",
      pdfOpen: "Открыть ↗",
      expandHint: "нажмите на строку для деталей",
      copy: "копировать",
      copied: "скопировано ✓",
      cmdkPlaceholder: "Перейти к разделу, сменить язык или скачать PDF…",
      footerHint: "нажмите Ctrl+K",
      languagesLabel: "Языки",
      certsLabel: "Сертификаты"
    },
    about: {
      text: "Эффективнее всего работаю, когда отвечаю за сервис целиком: проектирование API, моделирование данных, оптимизация запросов и стабильный продакшен. Пишу на .NET 8 (C#, ASP.NET Core) и Python (FastAPI) для платформ работы с данными — а прошлый опыт общения с клиентами помогает переводить сложные продуктовые узкие места в чистую, поддерживаемую архитектуру.",
      meta: "Ташкент, Узбекистан (UTC+5) · Открыт к позициям Middle/Middle+ локально и удалённо · Русский, Английский, Узбекский"
    },
    impact: [
      {
        metric: "1,4 с → 30 мс (44×)",
        desc: "Сократил время выполнения Business Rules Engine ~в 44 раза, диагностировав ошибки кэширования и перепроектировав слой кэша.",
        source: "Datamicron · Business Rules Engine"
      },
      {
        metric: "11M+ строк в потоке",
        desc: "Убрал зависания платформы при тяжёлых загрузках БД, переведя импорт на асинхронный стриминг в фоне с отслеживанием прогресса.",
        source: "Datamicron · Business Rules Engine"
      },
      {
        metric: "0 → Prod маркетплейс",
        desc: "Как сооснователь youPro с нуля запустил бэкенд на .NET 8: REST API, чат на SignalR, аудит безопасности (IDOR/Auth), Docker/Caddy и CI/CD.",
        source: "youPro · Co-Founder"
      }
    ],
    work: [
      {
        company: "Datamicron",
        location: "Ташкент · Офис",
        role: "Software Engineer",
        badge: "Полная занятость",
        period: "Фев 2025 — наст. время",
        stack: ["C#", ".NET 8", "ASP.NET Core", "MediatR (CQRS)", "EF Core", "PostgreSQL", "Python", "FastAPI", "MongoDB", "Redis", "HDFS", "React", "TypeScript"],
        projects: [
          {
            name: "Business Rules Engine",
            bullets: [
              { lead: "Ускорение в 44×:", text: "Снизил задержку выполнения цепочек правил с ~1,4 с до ~30 мс, найдя и переработав сломанное кэширование." },
              { lead: "Стриминг 11M+ строк:", text: "Устранил зависания платформы при больших загрузках, перейдя на фоновую асинхронную потоковую обработку с прогрессом." },
              { lead: "Версионируемая модель:", text: "Упростил основную схему правил с трёх уровней до двух со встроенным версионированием для единого переиспользования и отката." },
              { lead: "No-code редактор и ML:", text: "Создал визуальный движок для цепочек правил, ветвлений и формул и интегрировал инференс ML-моделей прямо в процессы аналитиков." }
            ]
          },
          {
            name: "Statistical Data Warehouse Platform",
            bullets: [
              { lead: "Жизненный цикл датасетов (SDLM):", text: "Разработал сервис регистрации, статусов, предпросмотра всех форматов, скачивания файлов и фильтрации по годам." },
              { lead: "Фреймворк загрузки данных:", text: "Реализовал настраиваемые джобы с историей, маппингом колонок, трансформациями, маршрутизацией и ускоренной загрузкой в HDFS." },
              { lead: "Сервис Trade с нуля:", text: "Запустил CQRS/MediatR API-слой, генерацию аналитических отчётов, фильтры дашбордов, экспорт и уведомления с deep links." },
              { lead: "Доступ и метаданные:", text: "Внедрил разграничение прав по подразделениям (RBAC) и автоматическую синхронизацию метаданных неструктурированных датасетов." }
            ]
          }
        ]
      },
      {
        company: "youPro",
        location: "Ташкент · Гибрид",
        role: "Software Engineer & Co-Founder",
        badge: "Сооснователь",
        period: "Авг 2025 — Июн 2026",
        stack: ["C#", ".NET 8", "ASP.NET Core", "EF Core", "PostgreSQL", "SignalR", "Docker Compose", "Caddy", "Cloudflare R2", "GitHub Actions"],
        projects: [
          {
            name: "Бэкенд маркетплейса задач",
            bullets: [
              { lead: "Основной REST API:", text: "Спроектировал и запустил публикацию заданий, отклики, профили исполнителей, сохранённые задачи и ленту рекомендаций." },
              { lead: "Авторизация и аудит безопасности:", text: "Реализовал OTP, пароль, Google и Apple Sign-In, затем провёл аудит и закрыл IDOR, обход авторизации, rate-limiting и security headers." },
              { lead: "Чат на SignalR:", text: "Разработал обмен сообщениями в реальном времени между заказчиками и исполнителями с поддержкой медиавложений." },
              { lead: "Продакшен и CI/CD:", text: "Настроил деплой на Hetzner VPS (Docker Compose, Caddy, Cloudflare R2, GitHub Actions) и ночные автобэкапы PostgreSQL в R2." }
            ]
          }
        ]
      },
      {
        company: "Datamicron",
        location: "Ташкент · Офис",
        role: "Software Engineering Intern",
        badge: "Стажировка",
        period: "Дек 2024 — Янв 2025",
        stack: ["C#", ".NET", "ASP.NET Web API", "EF Core", "Blazor", "Git"],
        projects: [
          {
            name: "Старт в .NET продакшене",
            bullets: [
              { lead: "API и интеграции:", text: "Разрабатывал эндпоинты на ASP.NET Web API и EF Core, участвовал в разработке внутренних веб-фич на Blazor." },
              { lead: "Переход в штат за 2 месяца:", text: "Быстро освоил продакшен-код и процессы команды, перейдя на полную позицию Software Engineer через два месяца." }
            ]
          }
        ]
      }
    ],
    stackGroups: [
      { label: "Backend", items: ["C#", ".NET 8", "ASP.NET Core", "ASP.NET Web API", "Python", "FastAPI", "SignalR"] },
      { label: "Данные и кэш", items: ["PostgreSQL", "SQL", "Entity Framework Core", "MongoDB", "Redis", "HDFS", "Оптимизация запросов"] },
      { label: "Архитектура", items: ["Microservices", "REST APIs", "CQRS / MediatR", "Clean Architecture", "RBAC и безопасность"] },
      { label: "DevOps и инструменты", items: ["Docker", "Docker Compose", "GitHub Actions (CI/CD)", "Caddy", "Cloudflare R2", "Git"] },
      { label: "Frontend", items: ["TypeScript", "React", "Blazor"] }
    ],
    education: {
      school: "PDP Academy",
      period: "2024 — 2025",
      field: ".NET Backend-разработка",
      desc: "Интенсивная программа по backend-разработке: C#, .NET, ASP.NET Core, Entity Framework Core, SQL, PostgreSQL, ООП и многоуровневая архитектура API."
    },
    languages: ["Узбекский · Родной", "Русский · Свободно", "Английский · Профессиональный рабочий"],
    certs: [
      "Anthropic — Claude Code in Action (2026)",
      "HackerRank — SQL Intermediate (2025)"
    ],
    elsewhere: [
      { label: "Telegram", value: "@Pro_Kopfkino", href: "https://t.me/Pro_Kopfkino" },
      { label: "Email", value: "kamolshermatov04@gmail.com", action: "copy-email" },
      { label: "LinkedIn", value: "in/kamol-shermatov", href: "https://www.linkedin.com/in/kamol-shermatov/" },
      { label: "GitHub", value: "github.com/kamolbekb", href: "https://github.com/kamolbekb" },
      { label: "youPro", value: "youpro.uz", href: "https://youpro.uz/" }
    ]
  },

  uz: {
    htmlLang: "uz",
    pageTitle: "Kamol Shermatov — Backend dasturiy ta'minot muhandisi",
    role: "Backend muhandisi (.NET, Python)",
    name: "Kamol Shermatov",
    tagline:
      "Katta hajmli ma'lumot platformalari, qarorlarni avtomatlashtirish va production API'lar. Xizmatlarni boshidan oxirigacha yarataman va yuklama ostida barqaror ishlashini ta'minlayman.",
    nav: {
      about: "Men haqimda",
      impact: "Natijalar",
      work: "Tajriba",
      stack: "Stek",
      education: "Ta'lim",
      elsewhere: "Aloqa"
    },
    mobileNav: {
      impact: "Natija",
      work: "Tajriba",
      stack: "Stek",
      contact: "Aloqa"
    },
    ui: {
      inCity: "toshkentda",
      pdfCta: "PDF yuklash →",
      pdfPickTitle: "Rezyume tilini tanlang",
      pdfPreview: "Ko‘rish",
      pdfModalTitle: "Rezyume (PDF)",
      pdfDownload: "Yuklab olish ↓",
      pdfOpen: "Ochish ↗",
      expandHint: "batafsil ko‘rish uchun bosing",
      copy: "nusxa",
      copied: "nusxalandi ✓",
      cmdkPlaceholder: "Bo‘limga o‘ting, tilni almashtiring yoki PDF yuklang…",
      footerHint: "Ctrl+K bosing",
      languagesLabel: "Tillar",
      certsLabel: "Sertifikatlar"
    },
    about: {
      text: "Backend xizmatini boshidan oxirigacha o‘z zimmamga olganimda eng yuqori natija beraman: API dizayni, ma'lumotlar modeli, sekin so‘rovlarni tezlashtirish va production barqarorligi. .NET 8 (C#, ASP.NET Core) va Python (FastAPI) asosida katta ma'lumot platformalarini quraman — mijozlar bilan ishlash tajribam murakkab mahsulot muammolarini toza arxitekturaga aylantirishga yordam beradi.",
      meta: "Toshkent, O‘zbekiston (UTC+5) · Mahalliy Middle/Middle+ va masofaviy backend lavozimlari · O‘zbek, Rus, Ingliz"
    },
    impact: [
      {
        metric: "1,4 s → 30 ms (44×)",
        desc: "Business Rules Engine bajarilish vaqtini noto‘g‘ri keshlashni aniqlab qayta loyihalash orqali ~44 baravar qisqartirdim.",
        source: "Datamicron · Business Rules Engine"
      },
      {
        metric: "11M+ oqimli qatorlar",
        desc: "Katta hajmli yuklashlarni jonli jarayon kuzatuvli asinxron fonda oqimga (streaming) o‘tkazib, platforma qotishini bartaraf etdim.",
        source: "Datamicron · Business Rules Engine"
      },
      {
        metric: "0 → Prod marketpleys",
        desc: "youPro hammuassisi sifatida .NET 8 backendni noldan ishga tushirdim: REST API, SignalR chat, IDOR/auth xavfsizlik auditi, Docker/Caddy va CI/CD.",
        source: "youPro · Hammuassis"
      }
    ],
    work: [
      {
        company: "Datamicron",
        location: "Toshkent · Ofis",
        role: "Software Engineer",
        badge: "To‘liq stavka",
        period: "Fev 2025 — Hozirgacha",
        stack: ["C#", ".NET 8", "ASP.NET Core", "MediatR (CQRS)", "EF Core", "PostgreSQL", "Python", "FastAPI", "MongoDB", "Redis", "HDFS", "React", "TypeScript"],
        projects: [
          {
            name: "Business Rules Engine",
            bullets: [
              { lead: "44× tezroq ishlash:", text: "Noto‘g‘ri keshlash mantiqini qayta loyihalab, qoidalar bajarilish vaqtini ~1,4 s dan ~30 ms gacha qisqartirdim." },
              { lead: "11M+ qator oqimi:", text: "Katta ma'lumot yuklashlarini asinxron fonda oqimli (streaming) usulga o‘tkazib, platforma qotishini to‘xtatdim." },
              { lead: "Versiyalanadigan model:", text: "Asosiy qoidalar sxemasini uch darajadan versiyalanadigan ikki darajali modelga o‘tkazib, qayta ishlatishni standartlashtirdim." },
              { lead: "No-code muharrir va ML:", text: "Analitiklar qoidalar va formulalarni bog‘lab sinab ko‘rishi uchun vizual workflow dvigatelini yaratdim va ML bashoratlarini integratsiya qildim." }
            ]
          },
          {
            name: "Statistical Data Warehouse Platform",
            bullets: [
              { lead: "Dataset hayot sikli (SDLM):", text: "Ro‘yxatga olish, holatlar boshqaruvi, barcha formatlarni ko‘rish, fayllarni yuklab olish va yil bo‘yicha filtrlashni to‘liq yaratdim." },
              { lead: "Ma'lumot yuklash freymvorki:", text: "Yuklash tarixi, ustunlarni moslashtirish, transformatsiyalar, turli manzillarga yo‘naltirish va tezlashtirilgan HDFS yuklashni qurdim." },
              { lead: "Trade xizmati noldan:", text: "CQRS/MediatR API qatlami, analitik hisobotlar, dashboard filtrlari, eksport va deep link'li bildirishnomalarni ishga tushirdim." },
              { lead: "Kirish nazorati va metama'lumotlar:", text: "Bo‘limlar bo‘yicha RBAC ruxsatlarini joriy etdim va tuzilmagan datasetlar metama'lumotlarini avtomatik sinxronladim." }
            ]
          }
        ]
      },
      {
        company: "youPro",
        location: "Toshkent · Gibrid",
        role: "Software Engineer & Co-Founder",
        badge: "Hammuassis",
        period: "Avg 2025 — Iyn 2026",
        stack: ["C#", ".NET 8", "ASP.NET Core", "EF Core", "PostgreSQL", "SignalR", "Docker Compose", "Caddy", "Cloudflare R2", "GitHub Actions"],
        projects: [
          {
            name: "Vazifalar marketpleysi backendi",
            bullets: [
              { lead: "Asosiy REST API:", text: "Vazifalar joylash, arizalar, ijrochi profillari, saqlangan vazifalar va shaxsiylashtirilgan tavsiyalar lentasini yaratdim." },
              { lead: "Autentifikatsiya va xavfsizlik auditi:", text: "OTP, parol, Google va Apple Sign-In yaratdim, so‘ng audit o‘tkazib IDOR, auth-bypass, rate-limiting va security header'larni tuzatdim." },
              { lead: "SignalR real-vaqt chati:", text: "Mijoz va ijrochilar o‘rtasida media fayllarni qo‘llab-quvvatlovchi jonli chatni ishlab chiqdim." },
              { lead: "Production va CI/CD:", text: "Hetzner VPS'da Docker Compose, Caddy, Cloudflare R2 va GitHub Actions hamda tungi PostgreSQL zaxira nusxalarini avtomatlashtirdim." }
            ]
          }
        ]
      },
      {
        company: "Datamicron",
        location: "Toshkent · Ofis",
        role: "Software Engineering Intern",
        badge: "Amaliyot",
        period: "Dek 2024 — Yan 2025",
        stack: ["C#", ".NET", "ASP.NET Web API", "EF Core", "Blazor", "Git"],
        projects: [
          {
            name: ".NET amaliyot",
            bullets: [
              { lead: "Backend API endpointlari:", text: "ASP.NET Web API va EF Core bilan endpointlar hamda ma'lumotlar bazasi integratsiyalarini yaratdim, Blazor qismlariga hissa qo‘shdim." },
              { lead: "2 oyda to‘liq shtatga o‘tish:", text: "Production kod bazasi va jamoaviy jarayonlarga tez moslashib, ikki oy ichida to‘liq stavkali Software Engineer bo‘ldim." }
            ]
          }
        ]
      }
    ],
    stackGroups: [
      { label: "Backend", items: ["C#", ".NET 8", "ASP.NET Core", "ASP.NET Web API", "Python", "FastAPI", "SignalR"] },
      { label: "Ma'lumot va kesh", items: ["PostgreSQL", "SQL", "Entity Framework Core", "MongoDB", "Redis", "HDFS", "Performance Tuning"] },
      { label: "Arxitektura", items: ["Microservices", "REST APIs", "CQRS / MediatR", "Clean Architecture", "RBAC va xavfsizlik"] },
      { label: "DevOps va vositalar", items: ["Docker", "Docker Compose", "GitHub Actions (CI/CD)", "Caddy", "Cloudflare R2", "Git"] },
      { label: "Frontend", items: ["TypeScript", "React", "Blazor"] }
    ],
    education: {
      school: "PDP Academy",
      period: "2024 — 2025",
      field: ".NET Backend dasturlash",
      desc: "C#, .NET, ASP.NET Core, Entity Framework Core, SQL, PostgreSQL, OOP va N-tier API arxitekturasiga yo‘naltirilgan intensiv dastur."
    },
    languages: ["O‘zbek · Ona tili", "Rus · Erkin professional", "Ingliz · Professional ish darajasi"],
    certs: [
      "Anthropic — Claude Code in Action (2026)",
      "HackerRank — SQL Intermediate (2025)"
    ],
    elsewhere: [
      { label: "Telegram", value: "@Pro_Kopfkino", href: "https://t.me/Pro_Kopfkino" },
      { label: "Email", value: "kamolshermatov04@gmail.com", action: "copy-email" },
      { label: "LinkedIn", value: "in/kamol-shermatov", href: "https://www.linkedin.com/in/kamol-shermatov/" },
      { label: "GitHub", value: "github.com/kamolbekb", href: "https://github.com/kamolbekb" },
      { label: "youPro", value: "youpro.uz", href: "https://youpro.uz/" }
    ]
  }
};
