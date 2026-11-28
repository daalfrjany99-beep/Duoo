// ===== عدّل البيانات هنا فقط =====
const SITE = {
  about: "ديوان وزارة الخدمة المدنية بالمنطقة الشرقية هو فرع تابع لوزارة الخدمة المدنية، مقره بلدية بنغازي. يتولى متابعة الشؤون الوظيفية للجهات العامة بالمنطقة الشرقية، مثل اعتماد الملاك الوظيفي واستكمال إجراءات الإفراجات الوظيفية.",
  since: "2021",
  employees: "",   // لو عرفتي العدد اكتبيه هنا (مثال: 85) وبيظهر في الصفحة
  directorName: "صالح إبراهيم كركرة الفرجاني",
  directorTitle: "رئيس ديوان وزارة الخدمة المدنية بالمنطقة الشرقية",
  address: "الصابري، مقابل مصرف الوحدة، بنغازي، ليبيا",
  hours: "من الساعة 9 صباحًا إلى الساعة 2 ظهرًا",
  mapQuery: "ديوان وزارة الخدمة المدنية المنطقة الشرقية بنغازي",
  phone: "+218915280798", phoneShow: "+218 91 528 0798",
  email: "e@civil-service.gov.ly",
  website: "https://civil-service.gov.ly",
  credit: "تصميم وتطوير: دعاء فرج الفرجاني – متدربة برمجة",   // اكتب هنا: "تصميم وتطوير: اسمك – متدربة برمجة" وبيظهر في آخر الصفحة
  directorImg: "director.jpg",   // اسم صورة رئيس الديوان داخل images، مثل "director.jpg"
  timeline: [
    {y:"2021", t:"صدور قرار وزير الخدمة المدنية رقم 126 بإنشاء فرع الوزارة بالمنطقة الشرقية ومقره بنغازي."},
    {y:"اليوم", t:"الديوان يعتمد الملاك الوظيفي للجهات ويتابع الإفراجات الوظيفية بالمنطقة."}
  ],
  departments: [
    {name:"الإفراجات الوظيفية", desc:"استكمال إجراءات الإفراجات الوظيفية والمالية للموظفين في بلديات المنطقة الشرقية ومتابعتها.", img:""},
    {name:"الملاك الوظيفي", desc:"اعتماد الملاك الوظيفي للجهات العامة وتسليمه.", img:""},
    {name:"التفتيش الوظيفي", desc:"متابعة الالتزام بالإجراءات الوظيفية في الوحدات الإدارية.", img:""},
    {name:"فائض الملاك وإعادة التنسيب", desc:"معالجة أوضاع فائض الملاك الوظيفي وإعادة تنسيب الموظفين بالتنسيق مع الوزارة.", img:""},
    {name:"التعيينات والعقود", desc:"متابعة عقود التوظيف وقرارات التعيين بالتنسيق مع الوزارة.", img:""},
    {name:"مكاتب الخدمة المدنية بالمدن", desc:"الإشراف على مكاتب الخدمة المدنية في مدن المنطقة ومتابعة احتياجاتها.", img:""}
  ],
  news: [
    {t:"الديوان يناقش مستجدات ملف الإفراجات مع لجنة الإفراجات", d:"اجتماع لمناقشة الإفراجات في قطاعي الصحة والتعليم وبقية القطاعات العامة ونسب الإنجاز.", u:"https://www.addresslibya.com/2026/%D8%AF%D9%8A%D9%88%D8%A7%D9%86-%D8%A7%D9%84%D8%AE%D8%AF%D9%85%D8%A9-%D8%A7%D9%84%D9%85%D8%AF%D9%86%D9%8A%D8%A9-%D9%8A%D9%86%D8%A7%D9%82%D8%B4-%D9%85%D8%B3%D8%AA%D8%AC%D8%AF%D8%A7%D8%AA-%D9%85%D9%84/", s:"عنوان ليبيا", date:"يناير 2026"},
    {t:"ورشة عمل حول اللائحة (418) لانضباط العمل في قطاع الصحة", d:"نظّمها الديوان بمشاركة قانونيين ورؤساء أقسام شؤون الموظفين بالمؤسسات الصحية.", u:"https://www.lananews.com/ar/?p=482232", s:"الأنباء الليبية", date:"22 أبريل 2026"},
    {t:"رئيس مجلس النواب يوجه بتسريع الإفراجات الوظيفية", d:"لقاء مع رئيس الديوان تناول الإفراجات والملاكات والتفتيش الوظيفي.", u:"https://www.libyaakhbar.com/libya-news/2899006.html", s:"أخبار ليبيا", date:"أكتوبر 2026"},
    {t:"تكريم رئيس الديوان من المجلس الأعلى لمشائخ ليبيا", d:"زار وفد المجلس الديوان وكرّمه لمعالجة تأخر الإفراجات، وذُكر أن عدد الموظفين المفرج عنهم 40 ألفًا.", u:"https://www.lananews.com/ar/?p=445148", s:"الأنباء الليبية", date:"25 سبتمبر 2025"},
    {t:"إدراج موظفي قطاع الصحة ببنغازي ضمن الإفراجات المالية", d:"إعلان صدور قرار تنسيب الموظفين المعينين بالمستشفيات والمراكز الطبية وفق القرار رقم (307).", u:"https://www.lananews.com/ar/?p=420254", s:"الأنباء الليبية", date:"2 يونيو 2025"},
    {t:"الديوان يسلّم الملاك الوظيفي لمستشفى بنغازي التعليمي لطب وجراحة العيون", d:"تسليم الملاك المعتمد بعد صدور قرار اعتماده من وزير الخدمة المدنية.", u:"https://www.libyaakhbar.com/libya-news/2815787.html", s:"أخبار ليبيا", date:""}
  ],
  gallery: ["diwan-wide.jpg","logo.jpg"],   // ضع أسماء صورك من مجلد images مثل: ["a1.jpg","a2.jpg"]
  faq: [
    {q:"وين مقر الديوان؟", a:"في بنغازي، منطقة الصابري، مقابل مصرف الوحدة."},
    {q:"شن اختصاص الديوان؟", a:"متابعة الشؤون الوظيفية للجهات العامة بالمنطقة الشرقية، ومنها اعتماد الملاك الوظيفي واستكمال الإفراجات الوظيفية."},
    {q:"كيف نتواصل مع الديوان؟", a:"بالاتصال على الرقم +218 91 528 0798 أو بالبريد e@civil-service.gov.ly، أو من نموذج التواصل في هذه الصفحة."}
  ]
};

// ===== مميزات إضافية =====
SITE.facebook = "https://www.facebook.com/p/%D8%AF%D9%8A%D9%88%D8%A7%D9%86-%D9%88%D8%B2%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D8%AE%D8%AF%D9%85%D8%A9-%D8%A7%D9%84%D9%85%D8%AF%D9%86%D9%8A%D8%A9-%D8%A8%D8%A7%D9%84%D9%85%D9%86%D8%B7%D9%82%D8%A9-%D8%A7%D9%84%D8%B4%D8%B1%D9%82%D9%8A%D8%A9-61551226828202/";

// دليل الخدمات: لو فاضي القسم يختفي. مثال للتعبئة:
// {service:"اسم الخدمة", docs:["ورقة 1","ورقة 2"], steps:["خطوة 1","خطوة 2"]}
SITE.guides = [];

// الهيكل التنظيمي: لو فاضي القسم يختفي. مثال:
// [{title:"رئيس الديوان", name:"صالح إبراهيم كركرة الفرجاني", children:[{title:"إدارة ...", name:"", children:[]}]}]
SITE.org = [];

// النماذج والملفات: ضعي الملف في نفس المستودع واكتبي اسمه. مثال: {name:"نموذج طلب", file:"form1.pdf"}
SITE.files = [];

// ===== النسخة الإنجليزية (راجعيها مع الديوان قبل العرض) =====
SITE.en = {
  title: "Civil Service Ministry Office – Eastern Region",
  about: "The Civil Service Ministry Office for the Eastern Region is a branch of the Ministry of Civil Service, based in Benghazi Municipality. It follows up on employment affairs for public bodies in the Eastern Region, including approving staffing structures and completing employment release procedures.",
  directorName: "Salah Ibrahim Karkara Al-Furjani",
  directorTitle: "Head of the Civil Service Ministry Office, Eastern Region",
  address: "Al-Sabri, opposite Al-Wahda Bank, Benghazi, Libya",
  hours: "From 9:00 AM to 2:00 PM",
  credit: "Design & development: Doaa Faraj Al-Furjani – Programming trainee",
  timeline: [
    {y:"2021", t:"Ministerial Decision No. 126 established the Ministry's branch for the Eastern Region, based in Benghazi."},
    {y:"Today", t:"The Office approves staffing structures for public bodies and follows up on employment releases in the region."}
  ],
  departments: [
    {name:"Employment Releases", desc:"Completing and following up on employment and financial releases for staff in the Eastern Region's municipalities."},
    {name:"Staffing Structures", desc:"Approving and handing over staffing structures for public bodies."},
    {name:"Employment Inspection", desc:"Monitoring compliance with employment procedures in administrative units."},
    {name:"Surplus Staff & Reassignment", desc:"Resolving surplus staffing cases and reassigning employees in coordination with the Ministry."},
    {name:"Appointments & Contracts", desc:"Following up on employment contracts and appointment decisions in coordination with the Ministry."},
    {name:"City Civil Service Offices", desc:"Supervising civil service offices in the region's cities and following up on their needs."}
  ],
  news: [
    {t:"Office reviews latest on the employment-release file with the Releases Committee", d:"A meeting on releases in the health and education sectors and other public sectors, and progress rates.", date:"January 2026"},
    {t:"Workshop on Regulation (418) for work discipline in the health sector", d:"Organized by the Office with legal experts and heads of personnel departments in health institutions.", date:"22 April 2026"},
    {t:"House of Representatives Speaker urges speeding up employment releases", d:"A meeting with the Office head covered releases, staffing structures and employment inspection.", date:"October 2026"},
    {t:"Office head honored by the Supreme Council of Libyan Elders", d:"A delegation visited the Office and honored it for addressing delays in releases; the number of released employees was reported as 40,000.", date:"25 September 2025"},
    {t:"Health-sector staff in Benghazi included in financial releases", d:"Announcement of the decision assigning staff of hospitals and medical centers under Decision No. (307).", date:"2 June 2025"},
    {t:"Office hands over staffing structure to Benghazi Teaching Eye Hospital", d:"The approved structure was handed over after the Minister of Civil Service approved it.", date:""}
  ],
  faq: [
    {q:"Where is the Office located?", a:"In Benghazi, Al-Sabri area, opposite Al-Wahda Bank."},
    {q:"What does the Office do?", a:"It follows up on employment affairs for public bodies in the Eastern Region, including approving staffing structures and completing employment releases."},
    {q:"How can I contact the Office?", a:"Call +218 91 528 0798, email e@civil-service.gov.ly, or use the contact form on this page."}
  ]
};
