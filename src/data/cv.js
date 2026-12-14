// CV content for the site — the only place to edit experience, skills,
// projects, education and languages.
//
// Keep `en`, `ar` and `he` in parallel (same fields, same order).
// Experience, skills, education and the LoyalX / Python finance entries follow
// Mohamad's CV (public/Mohamad-Abu-Ahmad-CV.pdf, December 2026). The other
// projects (the ones Mohamad chose to show) come from each project's own
// README and its live site or store listing. Arabic and Hebrew are
// translations of those same facts.
//
// Do not add employers, dates, metrics, tools or project claims that the CV
// or the project's README does not state. The phone number is intentionally
// not in this file.

const pdf = '/Mohamad-Abu-Ahmad-CV.pdf';
const gh = (repo) => `https://github.com/mohamadabuahmad/${repo}`;

// Project groups below the featured project, in page order. Their headings
// live in src/content/<locale>.json under projects.groups.
const GROUPS = ['apps', 'web', 'earlier'];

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
    id: 'sequoia-app',
    group: 'apps',
    name: 'Sequoia Lipo',
    links: [
      { type: 'appStore', href: 'https://apps.apple.com/il/app/sequoia-lipo/id6802645042' },
      { type: 'googlePlay', href: 'https://play.google.com/store/apps/details?id=com.sequoialipo.app' },
    ],
    stack: ['Flutter', 'Dart', 'Riverpod', 'go_router', 'Shopify Storefront API', 'Shopify Cart API'],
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
    id: 'mayar-beauty',
    group: 'web',
    name: 'Mayar Beauty',
    links: [{ type: 'site', href: 'https://mayarbeauty.co.il' }],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'CSS', 'ar / he / en'],
  },
  {
    id: 'monasabetna',
    group: 'web',
    name: 'Monasabetna',
    links: [{ type: 'site', href: 'https://monasabetna.com' }],
    stack: ['HTML', 'CSS', 'JavaScript', 'ar / he / en', 'Cloudflare Pages'],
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
      items: ['Flutter', 'Dart', 'Riverpod', 'Shopify (Liquid, Storefront API)', 'React', 'Swift', 'Kotlin', 'Java'],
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
    'sequoia-app': {
      kind: 'Flutter app · iOS & Android',
      summary: 'The Sequoia Lipo shopping app for iOS and Android, built in Flutter on top of Shopify: home, catalog, categories from Shopify collections, search, product pages, cart and the Shopify checkout inside the app. Products are cached so the app opens instantly and can be browsed offline; Hebrew, right-to-left.',
    },
    'car-info': {
      kind: 'Native iOS & Android apps',
      summary: 'Look up a vehicle’s details from its licence plate number. Built twice: as a native iOS app in Swift and as an Android app.',
    },
    'mayar-beauty': {
      kind: 'Shopify store · mayarbeauty.co.il',
      summary: 'The live online store for Mayar Beauty, on a custom Shopify theme I built: Arabic-first and right-to-left, with Hebrew and English.',
    },
    'monasabetna': {
      kind: 'Website · monasabetna.com',
      summary: 'An Arabic-first studio site for digital invitations, wedding websites and celebration pages, with full Hebrew and English editions. Plain HTML, CSS and JavaScript with no build step; the catalogs are data, so a new design is one new object.',
    },
    'networking': {
      kind: 'Social network',
      summary: 'A full-stack social network: sign-up, posts, likes, comments and follows, with real-time messages and notifications over WebSockets.',
    },
    'go-nature': {
      kind: 'Academic project',
      summary: 'A desktop app for booking and managing park visits, built as academic coursework. JavaFX clients work on live data in a MySQL database.',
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
    'sequoia-app': {
      kind: 'تطبيق Flutter · App Store وGoogle Play',
      summary: 'تطبيق التسوّق Sequoia Lipo لـ iOS وAndroid، مبني بـ Flutter فوق Shopify: الصفحة الرئيسية والكتالوج والفئات من مجموعات Shopify والبحث وصفحات المنتجات والسلة والدفع عبر Shopify داخل التطبيق. المنتجات محفوظة مسبقًا فيفتح التطبيق فورًا ويمكن تصفّحه دون اتصال؛ بالعبرية ومن اليمين إلى اليسار.',
    },
    'car-info': {
      kind: 'تطبيقات iOS وAndroid أصلية',
      summary: 'عرض بيانات السيارة من رقم لوحة الترخيص. بُني مرتين: تطبيق iOS أصلي بلغة Swift وتطبيق Android.',
    },
    'mayar-beauty': {
      kind: 'متجر Shopify · mayarbeauty.co.il',
      summary: 'المتجر الإلكتروني لـ Mayar Beauty، على قالب Shopify خاص بنيته: بالعربية أولًا ومن اليمين إلى اليسار، مع العبرية والإنجليزية.',
    },
    'monasabetna': {
      kind: 'موقع · monasabetna.com',
      summary: 'موقع استوديو بالعربية أولًا للدعوات الرقمية ومواقع الأعراس وصفحات المناسبات، مع نسخ كاملة بالعبرية والإنجليزية. HTML وCSS وJavaScript بلا خطوة بناء؛ الكتالوجات بيانات، فالتصميم الجديد هو كائن جديد واحد.',
    },
    'networking': {
      kind: 'شبكة اجتماعية',
      summary: 'شبكة اجتماعية متكاملة: تسجيل ومنشورات وإعجابات وتعليقات ومتابعة، مع رسائل وإشعارات فورية عبر WebSockets.',
    },
    'go-nature': {
      kind: 'مشروع أكاديمي',
      summary: 'تطبيق سطح مكتب لحجز زيارات الحدائق وإدارتها، بُني ضمن مقرر أكاديمي. واجهات JavaFX تعمل على بيانات حيّة في قاعدة MySQL.',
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
    'sequoia-app': {
      kind: 'אפליקציית Flutter · App Store ו-Google Play',
      summary: 'אפליקציית הקניות של Sequoia Lipo ל-iOS ול-Android, שנבנתה ב-Flutter מעל Shopify: דף בית, קטלוג, קטגוריות מתוך קולקציות Shopify, חיפוש, דפי מוצר, עגלה ותשלום של Shopify בתוך האפליקציה. המוצרים נשמרים מראש, כך שהאפליקציה נפתחת מיד ואפשר לגלוש בה גם בלי חיבור; בעברית ומימין לשמאל.',
    },
    'car-info': {
      kind: 'אפליקציות iOS ו-Android נייטיב',
      summary: 'הצגת פרטי רכב לפי מספר הרישוי. נבנתה פעמיים: אפליקציית iOS נייטיב ב-Swift ואפליקציית Android.',
    },
    'mayar-beauty': {
      kind: 'חנות Shopify · mayarbeauty.co.il',
      summary: 'החנות המקוונת של Mayar Beauty, על תבנית Shopify ייעודית שבניתי: ערבית קודם כול ומימין לשמאל, עם עברית ואנגלית.',
    },
    'monasabetna': {
      kind: 'אתר · monasabetna.com',
      summary: 'אתר סטודיו בערבית קודם כול להזמנות דיגיטליות, אתרי חתונה ודפי אירועים, עם מהדורות מלאות בעברית ובאנגלית. HTML, CSS ו-JavaScript בלי שלב build; הקטלוגים הם נתונים, כך שעיצוב חדש הוא אובייקט חדש אחד.',
    },
    'networking': {
      kind: 'רשת חברתית',
      summary: 'רשת חברתית פול־סטאק: הרשמה, פוסטים, לייקים, תגובות ומעקב, עם הודעות והתראות בזמן אמת דרך WebSockets.',
    },
    'go-nature': {
      kind: 'פרויקט אקדמי',
      summary: 'אפליקציית דסקטופ להזמנה ולניהול של ביקורים בפארקים, שנבנתה במסגרת קורס אקדמי. לקוחות JavaFX עובדים על נתונים חיים במסד MySQL.',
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
