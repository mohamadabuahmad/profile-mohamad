// CV content for the site — the only place to edit experience, skills,
// projects, education and languages.
//
// Keep `en`, `ar` and `he` in parallel (same fields, same order).
// Experience, skills, education and the LoyalX / Python finance entries follow
// Mohamad's CV (public/Mohamad-Abu-Ahmad-CV.pdf, December 2026). The other
// projects come from each project's own README. Arabic and Hebrew are
// translations of those same facts.
//
// Do not add employers, dates, metrics, tools or project claims that the CV
// or the project's README does not state. The phone number is intentionally
// not in this file.

const pdf = '/Mohamad-Abu-Ahmad-CV.pdf';
const gh = (repo) => `https://github.com/mohamadabuahmad/${repo}`;

// Project groups below the featured project, in page order. Their headings
// live in src/content/<locale>.json under projects.groups.
const GROUPS = ['apps', 'products', 'earlier'];

// Language-independent project fields. `links[].type` picks the link text
// from projects.linkLabels in the content files.
const PROJECTS = [
  {
    id: 'loyalx',
    group: 'featured',
    name: 'LoyalX Business',
    url: 'https://loyalx.co',
    links: [{ type: 'site', href: 'https://loyalx.co' }],
    shots: [{ src: '/work/loyalx', width: 1600, height: 1006 }],
  },
  {
    id: 'farhetna',
    group: 'apps',
    name: 'Farhetna',
    links: [{ type: 'demo', href: 'https://farhetna-seven.vercel.app' }],
    stack: ['Flutter', 'Dart', 'Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Supabase'],
  },
  {
    id: 'servix-build',
    group: 'apps',
    name: 'Servix Build',
    links: [{ type: 'demo', href: 'https://servix-build.vercel.app' }],
    stack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'Row-level security', 'Phone OTP'],
  },
  {
    id: 'barber',
    group: 'apps',
    name: 'Barbershop Booking',
    links: [],
    stack: ['Flutter', 'Dart', 'he / ar / en', 'Unit & widget tests'],
  },
  {
    id: 'car-info',
    group: 'apps',
    name: 'Car Info Lookup',
    links: [
      { type: 'ios', href: gh('Car-info-iOS-') },
      { type: 'android', href: gh('Car-info-Android') },
    ],
    stack: ['Swift', 'Kotlin', 'REST APIs'],
  },
  {
    id: 'bulkcode',
    group: 'products',
    name: 'BulkCode: Discount Codes',
    links: [],
    stack: ['TypeScript', 'React Router', 'Shopify Admin GraphQL', 'Polaris', 'PostgreSQL', 'Prisma'],
  },
  {
    id: 'reel-director',
    group: 'products',
    name: 'AI Reel Director',
    links: [],
    stack: ['Python', 'FFmpeg', 'Claude API', 'PostgreSQL', 'Stripe'],
  },
  {
    id: 'monasabetna',
    group: 'products',
    name: 'Monasabetna',
    links: [{ type: 'site', href: 'https://monasabetna.com' }],
    stack: ['HTML', 'CSS', 'JavaScript', 'ar / he / en', 'Cloudflare Pages'],
  },
  {
    id: 'better',
    group: 'products',
    name: 'better',
    links: [],
    stack: ['Next.js', 'React', 'TypeScript', 'Anthropic SDK', 'Vitest', 'Playwright'],
  },
  {
    id: 'restaurant',
    group: 'products',
    name: 'Osteria Lumina',
    links: [{ type: 'demo', href: 'https://servix-resturants.vercel.app' }],
    stack: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'JWT'],
  },
  {
    id: 'python-finance',
    group: 'earlier',
    name: 'Python Financial Data Processing',
    links: [],
    stack: ['Python', 'APIs'],
  },
  {
    id: 'networking',
    group: 'earlier',
    name: 'Networking',
    links: [{ type: 'code', href: gh('Social-Media-Platform') }],
    stack: ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'WebSockets', 'JWT'],
  },
  {
    id: 'go-nature',
    group: 'earlier',
    name: 'Go Nature',
    links: [{ type: 'code', href: gh('Go-Nature') }],
    stack: ['Java', 'JavaFX', 'JDBC', 'MySQL'],
  },
  {
    id: 'old-boat',
    group: 'earlier',
    name: 'Old Boat AR/VR',
    links: [{ type: 'code', href: gh('oldboatAR_VR') }],
    stack: ['Unity', 'AR/VR', 'Android', 'iOS'],
  },
  {
    id: 'whatsapp-bot',
    group: 'earlier',
    name: 'WhatsApp weather bot',
    links: [{ type: 'code', href: gh('Automation_Whatsapp') }],
    stack: ['Python', 'Twilio', 'OpenWeatherMap API', 'RapidAPI'],
  },
  {
    id: 'telegram-bot',
    group: 'earlier',
    name: 'Unzip Telegram bot',
    links: [{ type: 'code', href: gh('unzip_telegram_bot') }],
    stack: ['Python', 'python-telegram-bot'],
  },
];

// Merge one language's text ({ id: { kind, summary, ... } }) into PROJECTS.
const withText = (text) =>
  PROJECTS.map(({ shots = [], ...p }) => {
    const { shotAlts = [], ...tx } = text[p.id] || {};
    if (!tx.summary) throw new Error(`cv.js: missing text for project "${p.id}"`);
    return {
      ...p,
      featured: p.group === 'featured',
      ...tx,
      shots: shots.map((s, i) => ({ ...s, alt: shotAlts[i] })),
    };
  });

const en = {
  name: 'Mohamad Abu Ahmad',
  headline: 'Software Engineer | SQL, Data Integration & Backend Engineering',
  location: 'Northern District, Israel',
  email: 'mohamdadm25@gmail.com',
  pdf,
  summary:
    'Software Engineer with a B.Sc. in Software Engineering and hands-on experience in SQL, PostgreSQL, MySQL, Python and relational data modeling. Develops database-driven services and data integrations across orders, customers, logistics and marketing, with an emphasis on data quality, reliable processing and business reporting.',
  experience: [
    {
      role: 'Full Stack & Mobile Developer — Data Integration & Backend Systems',
      org: 'Sequoia Dietary Supplements Ltd.',
      period: 'June 2026 – Present',
      current: true,
      // Which bullets the site shows (by index). The CV keeps all of them.
      highlights: [0, 2, 3, 4],
      // Taken from the bullets below — no tools that the CV doesn't mention.
      tags: ['SQL', 'Relational data models', 'Shopify', 'APIs', 'Webhooks', 'ERP workflows', 'Audit logging', 'Automated database tests'],
      bullets: [
        'Use SQL and relational data models to implement business logic for orders, customers, campaign eligibility, reward inventory and redemption records.',
        'Extract, filter and aggregate customer and purchase-history data for segmentation, marketing and operational reporting.',
        'Build API and webhook integrations connecting Shopify, ERP-related workflows and external services to synchronize order and fulfillment data.',
        'Transform external carrier data into standardized shipment statuses using integration adapters and validation rules.',
        'Implement duplicate prevention, transactional consistency, audit logging and automated database tests to protect data quality across sales channels.',
        'Collaborate with business teams to translate operational requirements into reusable data services and internal reporting tools.',
      ],
    },
    {
      role: 'Python Workshop Instructor',
      org: '',
      period: '2022–2023',
      tags: ['Python'],
      bullets: ['Taught programming fundamentals and practical problem-solving.'],
    },
    {
      role: 'Full Stack Developer',
      org: 'R.H Company',
      period: '2020 – 2021',
      tags: ['Node.js', 'Express', 'MySQL', 'SQL', 'REST APIs'],
      bullets: [
        'Developed MySQL-backed applications, SQL queries and relational data access logic using Node.js and Express.',
        'Built REST APIs, implemented data validation and integrated backend services with application workflows.',
      ],
    },
  ],
  skills: [
    {
      label: 'SQL & databases',
      items: ['PostgreSQL', 'MySQL', 'SQL queries', 'joins', 'aggregations', 'filtering', 'relational schemas', 'primary and foreign keys', 'data integrity', 'Supabase'],
    },
    {
      label: 'Data engineering',
      items: ['API-based ingestion', 'data transformation', 'synchronization', 'validation', 'customer segmentation', 'transactional consistency', 'automated data tests'],
    },
    {
      label: 'Programming & tools',
      items: ['Python', 'TypeScript', 'Node.js', 'REST APIs', 'webhooks', 'Git', 'GitHub'],
    },
    // Not a CV line: the tools the projects below were built with.
    {
      label: 'Apps (from my projects)',
      items: ['Flutter', 'Dart', 'React', 'Next.js', 'Prisma', 'Swift', 'Kotlin'],
    },
  ],
  projects: withText({
    loyalx: {
      kind: 'Published iOS app',
      summary:
        'Built a digital loyalty platform with relational models for customers, rewards and transactions, SQL-backed business logic and API services.',
      // Problem statement is LoyalX's own public description (loyalx.co).
      problem:
        'Paper punch cards get left at home. LoyalX turns a local business’s punch card into a digital stamp or points card that customers keep in Apple Wallet or Google Wallet; staff add a stamp with one scan, from any phone.',
      built: [
        'Relational models for customers, rewards and transactions',
        'SQL-backed business logic',
        'The API services behind the app',
        'Published as an iOS app',
      ],
      stack: ['iOS', 'SQL', 'Relational data models', 'API services'],
      shotAlts: ['The LoyalX website at loyalx.co: a digital stamp card next to the staff scanning screen'],
    },
    farhetna: {
      kind: 'Flutter app',
      summary:
        'A wedding marketplace built around multi-vendor date matching: pick the providers you want and see the dates when all of them are free. A Flutter app for couples and vendors, Arabic-first with Hebrew and English, on a Next.js API over PostgreSQL.',
    },
    'servix-build': {
      kind: 'Flutter app · iOS, Android & web',
      summary:
        'A B2B marketplace for construction materials in Israel: a contractor posts an order for a site, nearby suppliers bid, and delivery is confirmed with a photo. One Flutter codebase for the mobile apps and the web dashboard, on Supabase with row-level security on all 21 tables.',
    },
    barber: {
      kind: 'Flutter app',
      summary:
        'Appointment booking for a barbershop: clients pick a service and a time slot; the barber manages the calendar, services, working hours and time off. Hebrew-first and right-to-left, with Arabic and English; times are handled in Israel time and stored as UTC.',
    },
    'car-info': {
      kind: 'Native iOS & Android apps',
      summary: 'Look up a vehicle’s details from its licence plate number. Built twice: as a native iOS app in Swift and as an Android app.',
    },
    bulkcode: {
      kind: 'Shopify app',
      summary:
        'A Shopify app that generates, imports, manages and exports thousands of unique discount codes. Long jobs run on a PostgreSQL-backed worker; verified on a real development store, including 10,000-code generation, crash recovery and reinstall.',
    },
    'reel-director': {
      kind: 'Mac app & hosted service',
      summary:
        'Turns phone clips and a song into a finished 1080×1920 Reel. Claude decides which moments to use and in what order; deterministic code makes every cut, crop and FFmpeg call, and a no-AI editor is always there as the fallback.',
    },
    monasabetna: {
      kind: 'Website · monasabetna.com',
      summary:
        'An Arabic-first studio site for digital invitations, wedding websites and celebration pages, with full Hebrew and English editions. Plain HTML, CSS and JavaScript with no build step; the catalogs are data, so a new design is one new object.',
    },
    better: {
      kind: 'Web app · private MVP',
      summary:
        'A Hebrew site that explains dietary supplements in plain language: scan a label, search an ingredient or ask a question. Every content claim must cite an allowed source, and tests enforce it; the AI sits behind an adapter with a mock mode.',
    },
    restaurant: {
      kind: 'Restaurant website',
      summary: 'A restaurant site whose menu the owner edits from an admin dashboard. React front end, Express API with JWT sign-in, MongoDB.',
    },
    'python-finance': {
      kind: 'Python application',
      summary: 'Built an application to ingest financial market data via APIs, analyze data and automate rule-based decisions.',
    },
    networking: {
      kind: 'Social network',
      summary: 'A full-stack social network: sign-up, posts, likes, comments and follows, with real-time messages and notifications over WebSockets.',
    },
    'go-nature': {
      kind: 'Academic project',
      summary: 'A desktop app for booking and managing park visits, built as academic coursework. JavaFX clients work on live data in a MySQL database.',
    },
    'old-boat': {
      kind: 'Unity app',
      summary: 'An AR/VR app built in Unity for Android and iOS, delivered with a project book and a System Usability Scale evaluation.',
    },
    'whatsapp-bot': {
      kind: 'Python bot',
      summary: 'Sends a daily WhatsApp message to several people with a rain alert from OpenWeatherMap and a quote, through Twilio.',
    },
    'telegram-bot': {
      kind: 'Python bot',
      summary: 'Send it a .zip or .rar file in Telegram and it replies with the extracted files.',
    },
  }),
  education: [
    {
      credential: 'B.Sc. Software Engineering',
      org: 'ORT Braude College of Engineering',
      period: '2021–2026',
    },
    {
      credential: 'Diploma, Practical Software Engineering',
      org: 'ORT Braude College',
      period: '2018–2020',
    },
  ],
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'Hebrew', level: 'Fluent' },
    { name: 'English', level: 'Fluent' },
  ],
};

const ar = {
  name: 'محمد أبو أحمد',
  headline: 'مهندس برمجيات | SQL ودمج البيانات وهندسة الأنظمة الخلفية',
  location: 'لواء الشمال، إسرائيل',
  email: en.email,
  pdf,
  summary:
    'مهندس برمجيات حاصل على بكالوريوس في هندسة البرمجيات، وخبرة عملية في SQL وPostgreSQL وMySQL وPython ونمذجة البيانات العلائقية. يطوّر خدمات معتمدة على قواعد البيانات وتكاملات بيانات للطلبات والعملاء والخدمات اللوجستية والتسويق، مع تركيز على جودة البيانات والمعالجة الموثوقة وتقارير الأعمال.',
  experience: [
    {
      role: 'مطوّر تطبيقات متكاملة وجوال — دمج البيانات والأنظمة الخلفية',
      org: 'Sequoia Dietary Supplements Ltd.',
      period: 'يونيو 2026 – حتى الآن',
      current: true,
      highlights: en.experience[0].highlights,
      tags: en.experience[0].tags,
      bullets: [
        'استخدام SQL ونماذج البيانات العلائقية لتنفيذ منطق العمل للطلبات والعملاء وأهلية الحملات ومخزون المكافآت وسجلات الاستبدال.',
        'استخراج بيانات العملاء وسجل المشتريات وتصفيتها وتجميعها للتقسيم والتسويق والتقارير التشغيلية.',
        'بناء تكاملات API وwebhooks تربط Shopify وسير العمل المرتبط بـ ERP والخدمات الخارجية لمزامنة بيانات الطلبات والتنفيذ.',
        'تحويل بيانات شركات الشحن الخارجية إلى حالات شحن موحّدة باستخدام محوّلات تكامل وقواعد تحقق.',
        'تطبيق منع التكرار واتساق المعاملات وسجلات التدقيق واختبارات آلية لقواعد البيانات لحماية جودة البيانات عبر قنوات البيع.',
        'التعاون مع فرق العمل لتحويل المتطلبات التشغيلية إلى خدمات بيانات قابلة لإعادة الاستخدام وأدوات تقارير داخلية.',
      ],
    },
    {
      role: 'مدرّب ورشة Python',
      org: '',
      period: '2022–2023',
      tags: en.experience[1].tags,
      bullets: ['تدريس أساسيات البرمجة وحل المشكلات العملي.'],
    },
    {
      role: 'مطوّر تطبيقات متكاملة',
      org: 'R.H Company',
      period: '2020 – 2021',
      tags: en.experience[2].tags,
      bullets: [
        'تطوير تطبيقات تعتمد على MySQL واستعلامات SQL ومنطق الوصول إلى البيانات العلائقية باستخدام Node.js وExpress.',
        'بناء واجهات REST وتنفيذ التحقق من البيانات ودمج الخدمات الخلفية مع سير عمل التطبيقات.',
      ],
    },
  ],
  skills: [
    { label: 'SQL وقواعد البيانات', items: en.skills[0].items },
    { label: 'هندسة البيانات', items: en.skills[1].items },
    { label: 'البرمجة والأدوات', items: en.skills[2].items },
    { label: 'التطبيقات (من مشاريعي)', items: en.skills[3].items },
  ],
  projects: withText({
    loyalx: {
      kind: 'تطبيق iOS منشور',
      summary: 'بناء منصة ولاء رقمية بنماذج علائقية للعملاء والمكافآت والمعاملات، ومنطق عمل قائم على SQL، وخدمات API.',
      problem:
        'بطاقات الختم الورقية تُنسى في البيت. يحوّل LoyalX بطاقة الختم الخاصة بالمصلحة المحلية إلى بطاقة أختام أو نقاط رقمية يحتفظ بها الزبائن في Apple Wallet أو Google Wallet، ويضيف الموظفون الختم بمسحة واحدة من أي هاتف.',
      built: [
        'نماذج علائقية للعملاء والمكافآت والمعاملات',
        'منطق عمل قائم على SQL',
        'خدمات API التي يعمل عليها التطبيق',
        'منشور كتطبيق iOS',
      ],
      stack: ['iOS', 'SQL', 'نماذج بيانات علائقية', 'خدمات API'],
      shotAlts: ['موقع LoyalX على loyalx.co: بطاقة أختام رقمية بجانب شاشة المسح لدى الموظفين'],
    },
    farhetna: {
      kind: 'تطبيق Flutter',
      summary:
        'سوق لحجز خدمات الأعراس مبني على مطابقة المواعيد بين عدة مزوّدين: اختر المزوّدين الذين تريدهم وشاهد التواريخ المتاحة لهم جميعًا. تطبيق Flutter للأزواج والمزوّدين، بالعربية أولًا مع العبرية والإنجليزية، فوق واجهة Next.js وقاعدة PostgreSQL.',
    },
    'servix-build': {
      kind: 'تطبيق Flutter · iOS وAndroid والويب',
      summary:
        'سوق B2B لمواد البناء في إسرائيل: يطلب المقاول مواد لموقع العمل، ويقدّم الموردون القريبون عروض أسعار، ويُؤكَّد التسليم بصورة. قاعدة Flutter واحدة لتطبيقات الجوال ولوحة الويب، على Supabase مع أمان على مستوى الصفوف في جميع الجداول الـ21.',
    },
    barber: {
      kind: 'تطبيق Flutter',
      summary:
        'حجز مواعيد لصالون حلاقة: يختار الزبون الخدمة والموعد، ويدير الحلاق التقويم والخدمات وساعات العمل والإجازات. بالعبرية أولًا ومن اليمين إلى اليسار، مع العربية والإنجليزية؛ الأوقات بتوقيت إسرائيل وتُخزَّن بتوقيت UTC.',
    },
    'car-info': {
      kind: 'تطبيقات iOS وAndroid أصلية',
      summary: 'عرض بيانات السيارة من رقم لوحة الترخيص. بُني مرتين: تطبيق iOS أصلي بلغة Swift وتطبيق Android.',
    },
    bulkcode: {
      kind: 'تطبيق Shopify',
      summary:
        'تطبيق Shopify ينشئ آلاف أكواد الخصم الفريدة ويستوردها ويديرها ويصدّرها. المهام الطويلة تعمل على عامل خلفي مبني على PostgreSQL؛ جرى التحقق منه على متجر تطوير حقيقي، بما في ذلك إنشاء 10,000 كود والتعافي من الأعطال وإعادة التثبيت.',
    },
    'reel-director': {
      kind: 'تطبيق Mac وخدمة مستضافة',
      summary:
        'يحوّل مقاطع الهاتف وأغنية إلى Reel جاهز بمقاس \u20661080×1920\u2069. يقرّر Claude أي اللحظات تُستخدم وبأي ترتيب، ويتولّى كود حتمي كل قصّ واقتصاص واستدعاء FFmpeg، ويبقى محرّر بلا ذكاء اصطناعي متاحًا كبديل دائم.',
    },
    monasabetna: {
      kind: 'موقع · monasabetna.com',
      summary:
        'موقع استوديو بالعربية أولًا للدعوات الرقمية ومواقع الأعراس وصفحات المناسبات، مع نسخ كاملة بالعبرية والإنجليزية. HTML وCSS وJavaScript بلا خطوة بناء؛ الكتالوجات بيانات، فالتصميم الجديد هو كائن جديد واحد.',
    },
    better: {
      kind: 'تطبيق ويب · نسخة أولية خاصة',
      summary:
        'موقع بالعبرية يشرح المكمّلات الغذائية بلغة بسيطة: امسح الملصق، أو ابحث عن مكوّن، أو اطرح سؤالًا. كل معلومة في المحتوى يجب أن تستند إلى مصدر معتمد والاختبارات تفرض ذلك؛ والذكاء الاصطناعي خلف محوّل مع وضع تجريبي.',
    },
    restaurant: {
      kind: 'موقع مطعم',
      summary: 'موقع مطعم يعدّل صاحبه قائمة الطعام من لوحة إدارة. واجهة React، وواجهة Express مع تسجيل دخول JWT، وMongoDB.',
    },
    'python-finance': {
      kind: 'تطبيق Python',
      summary: 'بناء تطبيق لاستيعاب بيانات الأسواق المالية عبر واجهات API وتحليلها وأتمتة قرارات قائمة على قواعد.',
    },
    networking: {
      kind: 'شبكة اجتماعية',
      summary: 'شبكة اجتماعية متكاملة: تسجيل ومنشورات وإعجابات وتعليقات ومتابعة، مع رسائل وإشعارات فورية عبر WebSockets.',
    },
    'go-nature': {
      kind: 'مشروع أكاديمي',
      summary: 'تطبيق سطح مكتب لحجز زيارات الحدائق وإدارتها، بُني ضمن مقرر أكاديمي. واجهات JavaFX تعمل على بيانات حيّة في قاعدة MySQL.',
    },
    'old-boat': {
      kind: 'تطبيق Unity',
      summary: 'تطبيق واقع معزّز وافتراضي بُني بـ Unity لـ Android وiOS، مع كتاب مشروع وتقييم بمقياس قابلية الاستخدام SUS.',
    },
    'whatsapp-bot': {
      kind: 'بوت Python',
      summary: 'يرسل يوميًا رسالة واتساب لعدة أشخاص فيها تنبيه مطر من OpenWeatherMap واقتباس، عبر Twilio.',
    },
    'telegram-bot': {
      kind: 'بوت Python',
      summary: 'أرسل له ملف ‎.zip أو ‎.rar في تيليغرام فيردّ بالملفات بعد فكّ ضغطها.',
    },
  }),
  education: [
    {
      credential: 'بكالوريوس هندسة برمجيات',
      org: 'كلية أورط براودة للهندسة',
      period: '2021–2026',
    },
    {
      credential: 'دبلوم هندسة برمجيات عملية',
      org: 'كلية أورط براودة',
      period: '2018–2020',
    },
  ],
  languages: [
    { name: 'العربية', level: 'اللغة الأم' },
    { name: 'العبرية', level: 'بطلاقة' },
    { name: 'الإنجليزية', level: 'بطلاقة' },
  ],
};

const he = {
  name: 'מוחמד אבו אחמד',
  headline: 'מהנדס תוכנה | SQL, שילוב נתונים והנדסת צד שרת',
  location: 'מחוז הצפון, ישראל',
  email: en.email,
  pdf,
  summary:
    'מהנדס תוכנה עם תואר ראשון (B.Sc.) בהנדסת תוכנה וניסיון מעשי ב-SQL, ב-PostgreSQL, ב-MySQL, ב-Python ובמידול נתונים רלציוני. מפתח שירותים מונחי מסדי נתונים ואינטגרציות נתונים בתחומי הזמנות, לקוחות, לוגיסטיקה ושיווק, עם דגש על איכות נתונים, עיבוד אמין ודיווח עסקי.',
  experience: [
    {
      role: 'מפתח פול־סטאק ומובייל — שילוב נתונים ומערכות צד שרת',
      org: 'Sequoia Dietary Supplements Ltd.',
      period: 'יוני 2026 – היום',
      current: true,
      highlights: en.experience[0].highlights,
      tags: en.experience[0].tags,
      bullets: [
        'שימוש ב-SQL ובמודלים רלציוניים למימוש לוגיקה עסקית של הזמנות, לקוחות, זכאות לקמפיינים, מלאי תגמולים ורשומות מימוש.',
        'חילוץ, סינון וצבירה של נתוני לקוחות והיסטוריית רכישות לפילוח, לשיווק ולדיווח תפעולי.',
        'בניית אינטגרציות API ו-webhooks שמחברות את Shopify, תהליכים הקשורים ל-ERP ושירותים חיצוניים כדי לסנכרן נתוני הזמנות ואספקה.',
        'המרת נתונים מחברות שילוח חיצוניות לסטטוסי משלוח אחידים בעזרת מתאמי אינטגרציה וכללי אימות.',
        'מימוש מניעת כפילויות, עקביות טרנזקציונית, יומני ביקורת ובדיקות אוטומטיות למסד הנתונים כדי לשמור על איכות הנתונים בכל ערוצי המכירה.',
        'עבודה עם צוותים עסקיים כדי להפוך דרישות תפעוליות לשירותי נתונים רב־פעמיים ולכלי דיווח פנימיים.',
      ],
    },
    {
      role: 'מדריך סדנת Python',
      org: '',
      period: '2022–2023',
      tags: en.experience[1].tags,
      bullets: ['לימוד יסודות תכנות ופתרון בעיות מעשי.'],
    },
    {
      role: 'מפתח פול־סטאק',
      org: 'R.H Company',
      period: '2020 – 2021',
      tags: en.experience[2].tags,
      bullets: [
        'פיתוח יישומים מבוססי MySQL, שאילתות SQL ולוגיקת גישה לנתונים רלציוניים ב-Node.js וב-Express.',
        'בניית ממשקי REST, מימוש אימות נתונים ושילוב שירותי צד שרת בתהליכי היישום.',
      ],
    },
  ],
  skills: [
    { label: 'SQL ומסדי נתונים', items: en.skills[0].items },
    { label: 'הנדסת נתונים', items: en.skills[1].items },
    { label: 'תכנות וכלים', items: en.skills[2].items },
    { label: 'אפליקציות (מהפרויקטים שלי)', items: en.skills[3].items },
  ],
  projects: withText({
    loyalx: {
      kind: 'אפליקציית iOS שפורסמה',
      summary: 'בניית פלטפורמת נאמנות דיגיטלית עם מודלים רלציוניים ללקוחות, תגמולים ועסקאות, לוגיקה עסקית מבוססת SQL ושירותי API.',
      problem:
        'כרטיסיות ניקוב מנייר נשארות בבית. LoyalX הופכת את כרטיסיית הניקוב של עסק מקומי לכרטיס חותמות או נקודות דיגיטלי שהלקוחות שומרים ב-Apple Wallet או ב-Google Wallet, והצוות מוסיף חותמת בסריקה אחת מכל טלפון.',
      built: [
        'מודלים רלציוניים ללקוחות, תגמולים ועסקאות',
        'לוגיקה עסקית מבוססת SQL',
        'שירותי ה-API שמאחורי האפליקציה',
        'פורסמה כאפליקציית iOS',
      ],
      stack: ['iOS', 'SQL', 'מודלים רלציוניים', 'שירותי API'],
      shotAlts: ['האתר של LoyalX בכתובת loyalx.co: כרטיס חותמות דיגיטלי לצד מסך הסריקה של הצוות'],
    },
    farhetna: {
      kind: 'אפליקציית Flutter',
      summary:
        'שוק לספקי חתונות שבנוי סביב התאמת תאריכים בין כמה ספקים: בוחרים את הספקים הרצויים ורואים את התאריכים שבהם כולם פנויים. אפליקציית Flutter לזוגות ולספקים, בערבית קודם כול עם עברית ואנגלית, מעל API ב-Next.js ו-PostgreSQL.',
    },
    'servix-build': {
      kind: 'אפליקציית Flutter · iOS, Android ו-web',
      summary:
        'שוק B2B לחומרי בניין בישראל: קבלן מזמין חומרים לאתר, ספקים קרובים מגישים הצעות מחיר, והאספקה מאושרת בתמונה. בסיס קוד Flutter אחד לאפליקציות ולממשק הניהול בדפדפן, על Supabase עם הרשאות ברמת השורה בכל 21 הטבלאות.',
    },
    barber: {
      kind: 'אפליקציית Flutter',
      summary:
        'הזמנת תורים למספרה: הלקוח בוחר שירות ושעה, והספר מנהל את היומן, השירותים, שעות העבודה והחופשות. עברית קודם כול ומימין לשמאל, עם ערבית ואנגלית; הזמנים לפי שעון ישראל ונשמרים ב-UTC.',
    },
    'car-info': {
      kind: 'אפליקציות iOS ו-Android נייטיב',
      summary: 'הצגת פרטי רכב לפי מספר הרישוי. נבנתה פעמיים: אפליקציית iOS נייטיב ב-Swift ואפליקציית Android.',
    },
    bulkcode: {
      kind: 'אפליקציית Shopify',
      summary:
        'אפליקציית Shopify שמייצרת, מייבאת, מנהלת ומייצאת אלפי קודי הנחה ייחודיים. משימות ארוכות רצות על worker מבוסס PostgreSQL; נבדקה בחנות פיתוח אמיתית, כולל יצירת 10,000 קודים, התאוששות מקריסה והתקנה מחדש.',
    },
    'reel-director': {
      kind: 'אפליקציית Mac ושירות מתארח',
      summary:
        'הופך סרטונים מהטלפון ושיר ל-Reel מוכן בגודל \u20661080×1920\u2069. Claude מחליט באילו רגעים להשתמש ובאיזה סדר; קוד דטרמיניסטי מבצע כל חיתוך, חיתוך מסגרת וקריאת FFmpeg, ועורך בלי AI זמין תמיד כגיבוי.',
    },
    monasabetna: {
      kind: 'אתר · monasabetna.com',
      summary:
        'אתר סטודיו בערבית קודם כול להזמנות דיגיטליות, אתרי חתונה ודפי אירועים, עם מהדורות מלאות בעברית ובאנגלית. HTML, CSS ו-JavaScript בלי שלב build; הקטלוגים הם נתונים, כך שעיצוב חדש הוא אובייקט חדש אחד.',
    },
    better: {
      kind: 'אפליקציית web · MVP פרטי',
      summary:
        'אתר בעברית שמסביר תוספי תזונה בשפה פשוטה: סורקים תווית, מחפשים רכיב או שואלים שאלה. כל טענה בתוכן חייבת לצטט מקור מאושר והבדיקות אוכפות זאת; ה-AI יושב מאחורי מתאם עם מצב הדמיה.',
    },
    restaurant: {
      kind: 'אתר מסעדה',
      summary: 'אתר מסעדה שבעליה עורכים את התפריט מלוח ניהול. צד לקוח ב-React, API ב-Express עם התחברות JWT, ו-MongoDB.',
    },
    'python-finance': {
      kind: 'יישום Python',
      summary: 'בניית יישום לקליטת נתוני שוק פיננסיים דרך API, ניתוחם ואוטומציה של החלטות מבוססות כללים.',
    },
    networking: {
      kind: 'רשת חברתית',
      summary: 'רשת חברתית פול־סטאק: הרשמה, פוסטים, לייקים, תגובות ומעקב, עם הודעות והתראות בזמן אמת דרך WebSockets.',
    },
    'go-nature': {
      kind: 'פרויקט אקדמי',
      summary: 'אפליקציית דסקטופ להזמנה ולניהול של ביקורים בפארקים, שנבנתה במסגרת קורס אקדמי. לקוחות JavaFX עובדים על נתונים חיים במסד MySQL.',
    },
    'old-boat': {
      kind: 'אפליקציית Unity',
      summary: 'אפליקציית AR/VR שנבנתה ב-Unity ל-Android ול-iOS, עם ספר פרויקט והערכת שמישות בסולם SUS.',
    },
    'whatsapp-bot': {
      kind: 'בוט Python',
      summary: 'שולח כל יום הודעת וואטסאפ לכמה אנשים עם התראת גשם מ-OpenWeatherMap וציטוט, דרך Twilio.',
    },
    'telegram-bot': {
      kind: 'בוט Python',
      summary: 'שולחים לו קובץ ‎.zip או ‎.rar בטלגרם והוא מחזיר את הקבצים אחרי חילוץ.',
    },
  }),
  education: [
    {
      credential: 'תואר ראשון (B.Sc.) בהנדסת תוכנה',
      org: 'המכללה האקדמית להנדסה אורט בראודה',
      period: '2021–2026',
    },
    {
      credential: 'דיפלומה בהנדסת תוכנה מעשית',
      org: 'המכללה האקדמית אורט בראודה',
      period: '2018–2020',
    },
  ],
  languages: [
    { name: 'ערבית', level: 'שפת אם' },
    { name: 'עברית', level: 'שוטפת' },
    { name: 'אנגלית', level: 'שוטפת' },
  ],
};

const ALL = { en, ar, he };

const getCv = (locale) => ALL[locale] || en;

module.exports = { en, ar, he, getCv, GROUPS };
