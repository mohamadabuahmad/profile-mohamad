// CV content for the site — the only place to edit experience, skills,
// projects, education and languages.
//
// Keep `en`, `ar` and `he` in parallel (same fields, same order).
// English follows Mohamad's CV wording. Arabic and Hebrew are translations
// of those same facts for this three-language site.
//
// The downloadable file is separate. When the PDF should change, replace
// public/Mohamad-Abu-Ahmad-CV.pdf
// and leave `pdf` below pointing at it.
//
// Do not add employers, dates, metrics, tools or project claims that are
// not in the CV. The phone number is intentionally not in this file.

const pdf = '/Mohamad-Abu-Ahmad-CV.pdf';

const en = {
  name: 'Mohamad Abu Ahmad',
  headline: 'Software Engineer | Data Engineering & Backend Systems',
  location: 'Northern District, Israel',
  email: 'mohamdadm25@gmail.com',
  pdf,
  summary:
    'Software Engineer with a B.Sc. in Software Engineering and experience in database-driven backend systems, operational data integration and automation. Skilled in SQL, Python, relational data modeling and API integrations, with hands-on experience supporting order, customer, logistics and marketing workflows.',
  labels: {
    experience: 'Experience',
    education: 'Education',
    skills: 'Technical skills',
    projects: 'Selected work',
    languages: 'Languages',
    focus: 'The work',
    featured: 'Featured',
    download: 'Download CV',
    viewSite: 'loyalx.co',
  },
  experience: [
    {
      role: 'Full Stack & Mobile Developer — Backend, Data Integration & Automation',
      org: 'Sequoia Dietary Supplements Ltd.',
      period: 'June 2026 – Present',
      current: true,
      // Which bullets the site shows (by index). The CV keeps all of them.
      highlights: [0, 1, 3, 5],
      // Taken from the bullets below — no tools that the CV doesn't mention.
      tags: ['Shopify', 'REST APIs', 'Webhooks', 'SQL', 'Relational data modeling', 'Migrations', 'Automated testing'],
      bullets: [
        'Develop API and webhook integrations connecting Shopify, ERP-related workflows and external services to synchronize order, customer and fulfillment data.',
        'Design relational data models and SQL-based workflows for campaign eligibility, reward inventory, redemption tracking and audit logs across sales channels.',
        'Build logistics integration services with carrier adapters, standardized shipment statuses, input validation and secure tracking lookups.',
        'Implement data integrity safeguards, duplicate prevention, transactional business rules and automated unit and database integration tests.',
        'Extract and segment customer and purchase-history data to support marketing and operational decisions.',
        'Maintain version-controlled database migrations, separate development and production environments, and deployment workflows; collaborate with business stakeholders.',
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
      tags: ['Node.js', 'Express', 'REST APIs', 'MySQL', 'Git', 'Docker'],
      bullets: [
        'Developed Node.js and Express backend services, REST APIs and MySQL database-driven applications, including SQL queries and data management.',
        'Implemented authentication and backend business logic; collaborated using Git, Docker and Agile development workflows.',
      ],
    },
  ],
  skills: [
    { label: 'Programming', items: ['SQL', 'Python', 'TypeScript', 'JavaScript', 'Java'] },
    { label: 'Databases', items: ['PostgreSQL', 'MySQL', 'Supabase', 'Prisma', 'relational data modeling'] },
    {
      label: 'Data & backend',
      items: ['Data ingestion, integration, transformation, validation', 'REST APIs', 'webhooks', 'Node.js', 'Express', 'FastAPI'],
    },
    {
      label: 'Infrastructure & quality',
      items: ['Git', 'GitHub', 'CI/CD', 'Docker', 'Cloudflare Workers', 'Vercel', 'AWS fundamentals', 'automated testing'],
    },
  ],
  projects: [
    {
      id: 'loyalx',
      featured: true,
      name: 'LoyalX Business',
      kind: 'Published iOS app',
      url: 'https://loyalx.co',
      summary:
        'Built a digital loyalty platform with customer, reward and transaction data, relational models, database migrations and API services.',
      // Problem statement is LoyalX's own public description (loyalx.co).
      problem:
        'Paper punch cards get left at home. LoyalX turns a local business’s punch card into a digital stamp or points card that customers keep in Apple Wallet or Google Wallet; staff add a stamp with one scan, from any phone.',
      built: [
        'Customer, reward and transaction data in a relational model',
        'Database migrations for that schema',
        'The API services behind the app',
        'Published as an iOS app',
      ],
      // Only what the CV states. Replace with the real tools when available.
      stack: ['iOS', 'Relational database', 'Migrations', 'API services'],
      shots: [
        {
          src: '/work/loyalx',
          alt: 'The LoyalX website at loyalx.co: a digital stamp card next to the staff scanning screen',
          width: 1600,
          height: 1006,
        },
      ],
    },
    {
      id: 'python-finance',
      featured: false,
      name: 'Python Financial Data Processing',
      kind: 'Selected project',
      url: '',
      summary:
        'Built an application to ingest financial market data via APIs, analyze it and automate rule-based decisions.',
      stack: ['Python', 'APIs'],
      shots: [],
    },
  ],
  // Short index for the services page. Each `text` is a CV bullet, not a new claim.
  // `id` matches the contact form's existing option values.
  focus: [
    {
      id: 'ai',
      label: 'Backend services',
      text: 'Developed Node.js and Express backend services, REST APIs and MySQL database-driven applications, including SQL queries and data management.',
      cta: 'Discuss backend services',
    },
    {
      id: 'automation',
      label: 'Integrations',
      text: 'Develop API and webhook integrations connecting Shopify, ERP-related workflows and external services to synchronize order, customer and fulfillment data.',
      cta: 'Discuss integrations',
    },
    {
      id: 'web',
      label: 'Relational data',
      text: 'Design relational data models and SQL-based workflows for campaign eligibility, reward inventory, redemption tracking and audit logs across sales channels.',
      cta: 'Discuss data models',
    },
    {
      id: 'webapp',
      label: 'Data integrity',
      text: 'Implement data integrity safeguards, duplicate prevention, transactional business rules and automated unit and database integration tests.',
      cta: 'Discuss data integrity',
    },
    {
      id: 'mobile',
      label: 'Logistics data',
      text: 'Build logistics integration services with carrier adapters, standardized shipment statuses, input validation and secure tracking lookups.',
      cta: 'Discuss logistics data',
    },
  ],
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
  headline: 'مهندس برمجيات | هندسة البيانات والأنظمة الخلفية',
  location: 'لواء الشمال، إسرائيل',
  email: en.email,
  pdf,
  summary:
    'مهندس برمجيات حاصل على بكالوريوس في هندسة البرمجيات، وخبرة في الأنظمة الخلفية المعتمدة على قواعد البيانات، ودمج البيانات التشغيلية والأتمتة. متمكن من SQL وPython ونمذجة البيانات العلائقية وتكامل واجهات البرمجة، مع خبرة عملية في دعم سير عمل الطلبات والعملاء والخدمات اللوجستية والتسويق.',
  labels: {
    experience: 'الخبرة',
    education: 'التعليم',
    skills: 'المهارات التقنية',
    projects: 'أعمال مختارة',
    languages: 'اللغات',
    focus: 'العمل',
    featured: 'عمل بارز',
    download: 'تنزيل السيرة الذاتية',
    viewSite: 'loyalx.co',
  },
  experience: [
    {
      role: 'مطوّر تطبيقات متكاملة وجوال — الواجهة الخلفية ودمج البيانات والأتمتة',
      org: 'Sequoia Dietary Supplements Ltd.',
      period: 'يونيو 2026 – حتى الآن',
      current: true,
      highlights: en.experience[0].highlights,
      tags: en.experience[0].tags,
      bullets: [
        'تطوير تكاملات API وwebhooks تربط Shopify وسير العمل المرتبط بـ ERP والخدمات الخارجية لمزامنة بيانات الطلبات والعملاء والتنفيذ.',
        'تصميم نماذج بيانات علائقية وسير عمل قائم على SQL لأهلية الحملات ومخزون المكافآت وتتبع الاستبدال وسجلات التدقيق عبر قنوات البيع.',
        'بناء خدمات تكامل لوجستي مع محوّلات لشركات الشحن وحالات شحن موحّدة والتحقق من المدخلات وعمليات بحث آمنة عن التتبع.',
        'تطبيق ضمانات لسلامة البيانات ومنع التكرار وقواعد عمل ضمن معاملات، واختبارات وحدات وتكامل لقواعد البيانات بشكل آلي.',
        'استخراج بيانات العملاء وسجل المشتريات وتقسيمها لدعم قرارات التسويق والتشغيل.',
        'صيانة ترحيلات قواعد البيانات الخاضعة للتحكم بالإصدار، وفصل بيئات التطوير والإنتاج، وسير النشر؛ والتعاون مع أصحاب المصلحة في العمل.',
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
        'تطوير خدمات خلفية بـ Node.js وExpress وواجهات REST وتطبيقات تعتمد على MySQL، بما في ذلك استعلامات SQL وإدارة البيانات.',
        'تنفيذ المصادقة ومنطق العمل في الواجهة الخلفية؛ والتعاون باستخدام Git وDocker وسير عمل Agile.',
      ],
    },
  ],
  skills: [
    { label: 'البرمجة', items: en.skills[0].items },
    { label: 'قواعد البيانات', items: en.skills[1].items },
    { label: 'البيانات والواجهة الخلفية', items: en.skills[2].items },
    { label: 'البنية التحتية والجودة', items: en.skills[3].items },
  ],
  projects: [
    {
      ...en.projects[0],
      kind: 'تطبيق iOS منشور',
      summary:
        'بناء منصة ولاء رقمية تتضمن بيانات العملاء والمكافآت والمعاملات، ونماذج علائقية، وترحيلات لقواعد البيانات، وخدمات API.',
      problem:
        'بطاقات الختم الورقية تُنسى في البيت. يحوّل LoyalX بطاقة الختم الخاصة بالمصلحة المحلية إلى بطاقة أختام أو نقاط رقمية يحتفظ بها الزبائن في Apple Wallet أو Google Wallet، ويضيف الموظفون الختم بمسحة واحدة من أي هاتف.',
      built: [
        'بيانات العملاء والمكافآت والمعاملات في نموذج علائقي',
        'ترحيلات قاعدة البيانات لهذا المخطط',
        'خدمات API التي يعمل عليها التطبيق',
        'منشور كتطبيق iOS',
      ],
      stack: ['iOS', 'قاعدة بيانات علائقية', 'ترحيلات', 'خدمات API'],
    },
    {
      ...en.projects[1],
      kind: 'مشروع مختار',
      summary: 'بناء تطبيق لاستيعاب بيانات الأسواق المالية عبر واجهات API وتحليلها وأتمتة قرارات قائمة على قواعد.',
    },
  ],
  focus: [
    {
      id: 'ai',
      label: 'خدمات خلفية',
      text: 'تطوير خدمات خلفية بـ Node.js وExpress وواجهات REST وتطبيقات تعتمد على MySQL، بما في ذلك استعلامات SQL وإدارة البيانات.',
      cta: 'مناقشة الخدمات الخلفية',
    },
    {
      id: 'automation',
      label: 'التكاملات',
      text: 'تطوير تكاملات API وwebhooks تربط Shopify وسير العمل المرتبط بـ ERP والخدمات الخارجية لمزامنة بيانات الطلبات والعملاء والتنفيذ.',
      cta: 'مناقشة التكاملات',
    },
    {
      id: 'web',
      label: 'البيانات العلائقية',
      text: 'تصميم نماذج بيانات علائقية وسير عمل قائم على SQL لأهلية الحملات ومخزون المكافآت وتتبع الاستبدال وسجلات التدقيق عبر قنوات البيع.',
      cta: 'مناقشة نماذج البيانات',
    },
    {
      id: 'webapp',
      label: 'سلامة البيانات',
      text: 'تطبيق ضمانات لسلامة البيانات ومنع التكرار وقواعد عمل ضمن معاملات، واختبارات وحدات وتكامل لقواعد البيانات بشكل آلي.',
      cta: 'مناقشة سلامة البيانات',
    },
    {
      id: 'mobile',
      label: 'البيانات اللوجستية',
      text: 'بناء خدمات تكامل لوجستي مع محوّلات لشركات الشحن وحالات شحن موحّدة والتحقق من المدخلات وعمليات بحث آمنة عن التتبع.',
      cta: 'مناقشة البيانات اللوجستية',
    },
  ],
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
  headline: 'מהנדס תוכנה | הנדסת נתונים ומערכות צד שרת',
  location: 'מחוז הצפון, ישראל',
  email: en.email,
  pdf,
  summary:
    'מהנדס תוכנה עם תואר B.Sc. בהנדסת תוכנה וניסיון במערכות צד שרת מונחות מסדי נתונים, שילוב נתונים תפעוליים ואוטומציה. מיומן ב-SQL, ב-Python, במידול נתונים רלציוני ובאינטגרציות API, עם ניסיון מעשי בתמיכה בתהליכי הזמנות, לקוחות, לוגיסטיקה ושיווק.',
  labels: {
    experience: 'ניסיון',
    education: 'השכלה',
    skills: 'כישורים טכניים',
    projects: 'עבודות נבחרות',
    languages: 'שפות',
    focus: 'העבודה',
    featured: 'פרויקט מרכזי',
    download: 'הורדת קורות חיים',
    viewSite: 'loyalx.co',
  },
  experience: [
    {
      role: 'מפתח פול־סטאק ומובייל — צד שרת, שילוב נתונים ואוטומציה',
      org: 'Sequoia Dietary Supplements Ltd.',
      period: 'יוני 2026 – היום',
      current: true,
      highlights: en.experience[0].highlights,
      tags: en.experience[0].tags,
      bullets: [
        'פיתוח אינטגרציות API ו-webhooks שמחברות את Shopify, תהליכים הקשורים ל-ERP ושירותים חיצוניים כדי לסנכרן נתוני הזמנות, לקוחות ואספקה.',
        'תכנון מודלים רלציוניים ותהליכי SQL לזכאות לקמפיינים, מלאי תגמולים, מעקב מימושים ויומני ביקורת בערוצי המכירה.',
        'בניית שירותי אינטגרציה לוגיסטיים עם מתאמים לחברות שילוח, סטטוסי משלוח אחידים, אימות קלט וחיפושי מעקב מאובטחים.',
        'יישום הגנות על שלמות הנתונים, מניעת כפילויות, כללים עסקיים בטרנזקציות, ובדיקות יחידה ואינטגרציה אוטומטיות למסד הנתונים.',
        'חילוץ ופילוח של נתוני לקוחות והיסטוריית רכישות כדי לתמוך בהחלטות שיווק ותפעול.',
        'תחזוקת מיגרציות מסד נתונים תחת בקרת גרסאות, הפרדה בין סביבות פיתוח וייצור, ותהליכי פריסה; עבודה מול בעלי עניין עסקיים.',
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
        'פיתוח שירותי צד שרת ב-Node.js וב-Express, ממשקי REST ויישומים מונחי MySQL, כולל שאילתות SQL וניהול נתונים.',
        'מימוש אימות ולוגיקה עסקית בצד השרת; עבודה עם Git, Docker ותהליכי Agile.',
      ],
    },
  ],
  skills: [
    { label: 'תכנות', items: en.skills[0].items },
    { label: 'מסדי נתונים', items: en.skills[1].items },
    { label: 'נתונים וצד שרת', items: en.skills[2].items },
    { label: 'תשתיות ואיכות', items: en.skills[3].items },
  ],
  projects: [
    {
      ...en.projects[0],
      kind: 'אפליקציית iOS שפורסמה',
      summary:
        'בניית פלטפורמת נאמנות דיגיטלית עם נתוני לקוחות, תגמולים ועסקאות, מודלים רלציוניים, מיגרציות למסד הנתונים ושירותי API.',
      problem:
        'כרטיסיות ניקוב מנייר נשארות בבית. LoyalX הופכת את כרטיסיית הניקוב של עסק מקומי לכרטיס חותמות או נקודות דיגיטלי שהלקוחות שומרים ב-Apple Wallet או ב-Google Wallet, והצוות מוסיף חותמת בסריקה אחת מכל טלפון.',
      built: [
        'נתוני לקוחות, תגמולים ועסקאות במודל רלציוני',
        'מיגרציות למסד הנתונים של המודל הזה',
        'שירותי ה-API שמאחורי האפליקציה',
        'פורסמה כאפליקציית iOS',
      ],
      stack: ['iOS', 'מסד נתונים רלציוני', 'מיגרציות', 'שירותי API'],
    },
    {
      ...en.projects[1],
      kind: 'פרויקט נבחר',
      summary: 'בניית יישום לקליטת נתוני שוק פיננסיים דרך API, ניתוחם ואוטומציה של החלטות מבוססות כללים.',
    },
  ],
  focus: [
    {
      id: 'ai',
      label: 'שירותי צד שרת',
      text: 'פיתוח שירותי צד שרת ב-Node.js וב-Express, ממשקי REST ויישומים מונחי MySQL, כולל שאילתות SQL וניהול נתונים.',
      cta: 'שיחה על צד שרת',
    },
    {
      id: 'automation',
      label: 'אינטגרציות',
      text: 'פיתוח אינטגרציות API ו-webhooks שמחברות את Shopify, תהליכים הקשורים ל-ERP ושירותים חיצוניים כדי לסנכרן נתוני הזמנות, לקוחות ואספקה.',
      cta: 'שיחה על אינטגרציות',
    },
    {
      id: 'web',
      label: 'נתונים רלציוניים',
      text: 'תכנון מודלים רלציוניים ותהליכי SQL לזכאות לקמפיינים, מלאי תגמולים, מעקב מימושים ויומני ביקורת בערוצי המכירה.',
      cta: 'שיחה על מודלי נתונים',
    },
    {
      id: 'webapp',
      label: 'שלמות נתונים',
      text: 'יישום הגנות על שלמות הנתונים, מניעת כפילויות, כללים עסקיים בטרנזקציות, ובדיקות יחידה ואינטגרציה אוטומטיות למסד הנתונים.',
      cta: 'שיחה על שלמות נתונים',
    },
    {
      id: 'mobile',
      label: 'נתונים לוגיסטיים',
      text: 'בניית שירותי אינטגרציה לוגיסטיים עם מתאמים לחברות שילוח, סטטוסי משלוח אחידים, אימות קלט וחיפושי מעקב מאובטחים.',
      cta: 'שיחה על נתונים לוגיסטיים',
    },
  ],
  education: [
    {
      credential: 'B.Sc. בהנדסת תוכנה',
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

module.exports = { en, ar, he, getCv };
