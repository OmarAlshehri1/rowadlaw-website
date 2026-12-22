export type Locale = "ar" | "en";

export const content = {
  ar: {
    name: "شركة رواد النجاح للمحاماة",
    menu: "القائمة", close: "إغلاق", contact: "تواصل معنا", home: "الرئيسية",
    about: "عن الشركة", switchLabel: "English", switchHref: "/en", homeHref: "/",
    heading: ["نجاحك يبدأ", "بقرارات قانونية", "صحيحة."],
    introduction: "للمحاماة والاستشارات القانونية والتوثيق",
    scroll: "اكتشف المزيد", location: "الطائف، المملكة العربية السعودية",
    statement: "القانون أساسٌ نبني عليه الثقة.",
    body: "في شركة رواد النجاح، نعمل على حماية مصالح عملائنا وتقديم الاستشارات القانونية والتمثيل القانوني بمهنية ووضوح، وفق الأنظمة المعمول بها في المملكة العربية السعودية.",
    more: "تعرّف على الشركة", info: "نقدّم خدمات المحاماة والاستشارات القانونية والتوثيق للأفراد والشركات، انطلاقاً من التزامنا بالمهنية والشفافية والثقة.",
    address: "الطائف — شارع شبرا", phone: "اتصل بنا", skip: "انتقل إلى المحتوى",
    photoAlt: "ميزان العدالة الذهبي أمام مكتب قانوني، يتداخل مع اسم شركة رواد النجاح",
    officeAlt: "مكتب بتصميم خشبي دافئ", menuPhotoAlt: "مكتب يحمل شعار رواد النجاح",
  },
  en: {
    name: "Rowad Al-Najah Law Firm",
    menu: "Menu", close: "Close", contact: "Get in touch", home: "Home",
    about: "The firm", switchLabel: "العربية", switchHref: "/", homeHref: "/en",
    heading: ["Success begins", "with sound", "legal decisions."],
    introduction: "Law, legal consultations and authentication",
    scroll: "Explore further", location: "Taif, Saudi Arabia",
    statement: "Law is the foundation of trust.",
    body: "At Rowad Al-Najah, we work to protect our clients’ interests and provide legal advice and representation with professionalism and clarity, in accordance with the laws of Saudi Arabia.",
    more: "Get to know the firm", info: "We provide legal representation, consultations and authentication services to individuals and businesses, guided by professionalism, transparency and trust.",
    address: "Shubra Street, Taif", phone: "Call us", skip: "Skip to content",
    photoAlt: "Warm office interior with the gold Rowad Law emblem",
    officeAlt: "Warm wood-panelled office interior", menuPhotoAlt: "Office interior with the Rowad emblem",
  },
} as const;

export const homepage = {
  ar: {
    services: "الخدمات القانونية", servicesHeading: "خبرة قانونية\nتواكب احتياجاتكم.", servicesIntro: "خدمات قانونية للأفراد والشركات، من التأسيس والتعاقد إلى التمثيل القانوني وتسوية المنازعات.",
    allServices: "جميع مجالات الممارسة", hideServices: "عرض أقل",
    approach: "منهجنا", approachHeading: "الوضوح في كل خطوة.", approachIntro: "نبدأ بفهم احتياجاتكم، ونبني عليها مساراً قانونياً واضحاً، ملتزمين بالمهنية والشفافية والثقة.",
    values: "المهنية · الشفافية · الثقة · التميز",
    steps: [
      ["فهم الاحتياج", "التواصل الأولي والاستماع إلى تفاصيل المسألة القانونية."],
      ["دراسة المسألة", "تقييم الوقائع والخيارات المتاحة ووضع المسار المناسب."],
      ["التنفيذ والمتابعة", "العمل على المسار المتفق عليه ومتابعة مستجدات المسألة."]
    ],
    team: "فريق العمل", teamHeading: "معكم في المسائل التي تهمكم.", teamIntro: "محامون ومستشارون قانونيون يعملون على تقديم الخدمات القانونية للأفراد والشركات.",
    chair: "رئيس مجلس الإدارة ومحامٍ مرخص", partner: "شريك ومحامٍ مرخص", rosterNote: "أسماء وأدوار منشورة على الموقع الحالي.",
    consult: "لنبدأ بالحديث.", consultBody: "تواصل معنا لمناقشة احتياجك القانوني وتحديد الخطوة المناسبة.", call: "اتصال هاتفي", whatsapp: "واتساب", office: "موقع المكتب", follow: "تابعونا", legal: "روابط قانونية", privacy: "سياسة الخصوصية", terms: "الشروط والأحكام",
    navigation: "التنقل", copyright: "شركة رواد النجاح للمحاماة والاستشارات القانونية", currentSite: "الموقع الحالي",
  },
  en: {
    services: "Legal services", servicesHeading: "Legal expertise\nfor your next step.", servicesIntro: "Legal services for individuals and businesses, from formation and contracts to representation and dispute resolution.",
    allServices: "All practice areas", hideServices: "Show less",
    approach: "Our approach", approachHeading: "Clarity at every step.", approachIntro: "We begin by understanding your needs and establish a clear legal course, guided by professionalism, transparency and trust.",
    values: "Professionalism · Transparency · Trust · Excellence",
    steps: [
      ["Understand the matter", "Initial contact and a discussion of the legal matter."],
      ["Assess the options", "Review the facts and available options to establish an appropriate course."],
      ["Act and follow up", "Work on the agreed course and follow developments in the matter."]
    ],
    team: "Our people", teamHeading: "Alongside you in the matters that count.", teamIntro: "Lawyers and legal consultants providing legal services to individuals and businesses.",
    chair: "Chairman and licensed lawyer", partner: "Partner and licensed lawyer", rosterNote: "Names shown in their published Arabic spelling. English role translations are provisional.",
    consult: "Let’s start a conversation.", consultBody: "Contact us to discuss your legal needs and the appropriate next step.", call: "Call", whatsapp: "WhatsApp", office: "Office location", follow: "Follow us", legal: "Legal information", privacy: "Privacy policy", terms: "Terms and conditions",
    navigation: "Navigation", copyright: "Rowad Al-Najah Law and Legal Consultations", currentSite: "Current website",
  },
} as const;

export const practices = [
  {id:"litigation", ar:["التقاضي والتمثيل القانوني","التمثيل القانوني أمام الجهات القضائية ومتابعة المنازعات."], en:["Litigation and legal representation","Legal representation before judicial bodies and handling disputes."]},
  {id:"companies", ar:["تأسيس الشركات","تأسيس الشركات وتسجيلها وإعداد اتفاقيات الشركاء."], en:["Company formation","Company formation, registration and partner agreements."]},
  {id:"arbitration", ar:["التحكيم وتسوية المنازعات","دراسة خيارات التسوية والتحكيم والتفاوض."], en:["Arbitration and dispute resolution","Assessment of settlement, arbitration and negotiation options."]},
  {id:"contracts", ar:["صياغة العقود والاتفاقيات","إعداد العقود والاتفاقيات ومراجعتها."], en:["Contracts and agreements","Drafting and reviewing contracts and agreements."]},
  {id:"real-estate", ar:["العقارات وحجج الاستحكام","الخدمات القانونية المتعلقة بالعقارات والملكية."], en:["Real estate and title documentation","Legal services relating to real estate and property ownership."]},
  {id:"family", ar:["الأحوال الشخصية","المسائل الأسرية والأحوال الشخصية والتركات."], en:["Personal status and family matters","Family, personal status and inheritance matters."]},
  {id:"tax", ar:["الزكاة والضرائب","الاستشارات القانونية في مسائل الزكاة والضرائب."], en:["Zakat and taxation","Legal advice on zakat and taxation matters."]},
  {id:"finance", ar:["الخدمات المصرفية والمالية","المسائل القانونية المرتبطة بالخدمات المصرفية والتمويل."], en:["Banking and finance","Legal matters relating to banking and finance."]},
  {id:"ip", ar:["الملكية الفكرية","العلامات التجارية وبراءات الاختراع وحقوق المؤلف."], en:["Intellectual property","Trademarks, patents and copyright matters."]},
  {id:"employment", ar:["العلاقات العمالية","العقود العمالية والمنازعات المرتبطة بالعمل."], en:["Employment and labour relations","Employment contracts and employment-related disputes."]},
  {id:"government", ar:["العقود الحكومية","المسائل القانونية المتعلقة بالعقود الحكومية."], en:["Government contracts","Legal matters relating to government contracts."]},
  {id:"debt", ar:["تحصيل الديون","المتابعة القانونية للمطالبات وتحصيل الديون."], en:["Debt recovery","Legal follow-up of claims and debt recovery."]},
] as const;

export const phones = ["966544666106","966533672365"] as const;
export const phoneLabels = ["+966 54 466 6106","+966 53 367 2365"] as const;
export const social = [
  ["X","https://x.com/rowwadcompany1"],
  ["Instagram","https://www.instagram.com/rowwadcompany1"],
  ["TikTok","https://www.tiktok.com/@rowwadcompany1"],
] as const;
