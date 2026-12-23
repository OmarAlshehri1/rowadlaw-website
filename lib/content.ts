export type Locale = "ar" | "en";

export const content = {
  ar: {
    name: "شركة رواد النجاح للمحاماة",
    menu: "القائمة", close: "إغلاق", contact: "تواصل معنا", home: "الرئيسية",
    about: "عن الشركة", switchLabel: "English", switchHref: "/en", homeHref: "/",
    heading: ["استشارات قانونية", "وتمثيل قانوني موثوق"],
    introduction: "للمحاماة والاستشارات القانونية والتوثيق",
    scroll: "اكتشف المزيد", location: "الطائف، المملكة العربية السعودية",
    statement: "خبرة قانونية في خدمة عملائنا",
    body: "في شركة رواد النجاح، نعمل على حماية مصالح عملائنا وتقديم الاستشارات القانونية والتمثيل القانوني بمهنية ووضوح، وفق الأنظمة المعمول بها في المملكة العربية السعودية.",
    more: "تعرّف على الشركة", info: "نقدّم خدمات المحاماة والاستشارات القانونية والتوثيق للأفراد والشركات، انطلاقاً من التزامنا بالمهنية والشفافية والثقة.",
    address: "الطائف — شارع شبرا", phone: "اتصل بنا", skip: "انتقل إلى المحتوى",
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
  },
} as const;

export const homepage = {
  ar: {
    services: "الخدمات القانونية", servicesHeading: "خدماتنا القانونية", servicesIntro: "خدمات قانونية للأفراد والشركات، من التأسيس والتعاقد إلى التمثيل القانوني وتسوية المنازعات.",
    allServices: "جميع مجالات الممارسة", hideServices: "عرض أقل",
    approach: "طريقة عملنا", approachHeading: "طريقة عملنا", approachIntro: "خطوات بسيطة ومرنة تساعدك على الوصول إلى خدماتنا القانونية بسرعة وكفاءة، مع متابعة دقيقة لكل قضية لحماية حقوقك.",
    values: "المهنية · الشفافية · الثقة · التميز",
    steps: [
      ["اتصل بنا أو احجز استشارة", "تواصل معنا عبر الهاتف أو واتساب لتحديد موعد يناسبك، وتقييم احتياجاتك القانونية في استشارة أولية."],
      ["تحليل قضيتك ووضع الخطة", "يقوم فريقنا القانوني بتحليل حالتك بدقة وتحديد الحلول القانونية الأنسب ووضع خطة عمل واضحة."],
      ["تنفيذ ومتابعة الإجراءات", "نتولى الإجراءات القانونية نيابة عنك وفق نطاق العمل المتفق عليه، مع متابعة مستمرة للتفاصيل والمستجدات."]
    ],
    team: "فريق العمل", teamHeading: "فريق العمل", teamIntro: "محامون ومستشارون قانونيون يعملون على تقديم الخدمات القانونية للأفراد والشركات.",
    chair: "رئيس مجلس الإدارة ومحامٍ مرخص", partner: "شريك ومحامٍ مرخص", rosterNote: "أسماء وأدوار منشورة على الموقع الحالي.",
    consult: "تواصل معنا", consultBody: "تواصل معنا لمناقشة احتياجاتك القانونية وتحديد الخطوات المناسبة.", call: "اتصال هاتفي", whatsapp: "واتساب", office: "موقع المكتب", follow: "تابعونا", legal: "روابط قانونية", privacy: "سياسة الخصوصية", terms: "الشروط والأحكام",
    navigation: "التنقل", copyright: "شركة رواد النجاح للمحاماة والاستشارات القانونية", currentSite: "الموقع الحالي",
  },
  en: {
    services: "Legal services", servicesHeading: "Legal expertise\nfor your next step.", servicesIntro: "Legal services for individuals and businesses, from formation and contracts to representation and dispute resolution.",
    allServices: "All practice areas", hideServices: "Show less",
    approach: "How we work", approachHeading: "How we work", approachIntro: "Simple, flexible steps to access our legal services promptly and efficiently, with careful follow-up on each matter to protect your rights.",
    values: "Professionalism · Transparency · Trust · Excellence",
    steps: [
      ["Call us or arrange a consultation", "Contact us by phone or WhatsApp to arrange a convenient time and assess your legal needs in an initial consultation."],
      ["Analyse the matter and plan", "Our legal team carefully reviews the circumstances, identifies appropriate legal solutions and establishes a clear course of action."],
      ["Act and follow up", "We handle procedures on your behalf within the agreed scope, with ongoing follow-up on details and developments."]
    ],
    team: "Our people", teamHeading: "Alongside you in the matters that count.", teamIntro: "Lawyers and legal consultants providing legal services to individuals and businesses.",
    chair: "Chairman and licensed lawyer", partner: "Partner and licensed lawyer", rosterNote: "Names shown in their published Arabic spelling. English role translations are provisional.",
    consult: "Let’s start a conversation.", consultBody: "Contact us to discuss your legal needs and the appropriate next step.", call: "Call", whatsapp: "WhatsApp", office: "Office location", follow: "Follow us", legal: "Legal information", privacy: "Privacy policy", terms: "Terms and conditions",
    navigation: "Navigation", copyright: "Rowad Al-Najah Law and Legal Consultations", currentSite: "Current website",
  },
} as const;

export const practices = [
  {id:"litigation", ar:["التقاضي والتمثيل القانوني","تمثيل العملاء أمام المحاكم والهيئات القضائية بكافة أنواع الدعاوى، مع تقديم استراتيجيات قانونية لحماية الحقوق والسعي لتحقيق أفضل النتائج الممكنة."], en:["Litigation and legal representation","Representation before courts and judicial bodies across all types of proceedings, with legal strategies to protect rights and pursue the best possible outcomes."]},
  {id:"companies", ar:["تأسيس الشركات","تقديم الدعم القانوني الشامل في تأسيس الشركات بأنواعها المختلفة، صياغة عقود الشركاء، تسجيل الشركات وفق الأنظمة، والتوافق مع متطلبات الجهات الرسمية."], en:["Company formation","Comprehensive support with formation of different company types, drafting partner agreements, registration under applicable regulations and compliance with official requirements."]},
  {id:"arbitration", ar:["التحكيم وتسوية المنازعات","معالجة النزاعات التجارية والمالية عبر إجراءات التحكيم أو التسويات الودية، مع الالتزام بالقوانين المحلية والدولية وحماية مصالح العملاء."], en:["Arbitration and dispute resolution","Resolving commercial and financial disputes through arbitration or amicable settlements in accordance with local and international laws and clients’ interests."]},
  {id:"contracts", ar:["صياغة العقود والاتفاقيات","إعداد ومراجعة العقود التجارية والمالية بدقة، لحماية مصالح العملاء وتقليل المخاطر القانونية المحتملة."], en:["Contracts and agreements","Careful drafting and review of commercial and financial agreements to protect client interests and reduce potential legal risks."]},
  {id:"real-estate", ar:["العقارات وحجج الاستحكام","خدمات متخصصة في تسجيل العقارات، استخراج حجج الاستحكام، تقسيم التركات، ومتابعة الإجراءات القانونية المتعلقة بالملكية العقارية."], en:["Real estate and title documentation","Specialist real estate registration, obtaining title documentation, estate division and follow-up on legal procedures concerning property ownership."]},
  {id:"family", ar:["الأحوال الشخصية","معالجة قضايا الأحوال الشخصية مثل الزواج والطلاق والإرث، مع حماية حقوق الأفراد والعائلات وفق الأنظمة الشرعية والقانونية."], en:["Personal status and family matters","Personal status matters including marriage, divorce and inheritance, with protection of individual and family rights under applicable Sharia and legal regulations."]},
  {id:"tax", ar:["الزكاة والضرائب","استشارات قانونية متخصصة في الزكاة والضرائب، مع الالتزام بالأنظمة المحلية والدولية وتقديم حلول لتخفيف الالتزامات المالية بطرق قانونية."], en:["Zakat and taxation","Specialist legal advice on zakat and taxation, compliance with domestic and international regulations and lawful options to reduce financial obligations."]},
  {id:"finance", ar:["الخدمات المصرفية والمالية","استشارات قانونية في التمويل والبنوك والصناديق الاستثمارية والمشتقات المالية الإسلامية، وفق القوانين واللوائح المعمول بها."], en:["Banking and finance","Legal advice on financing, banking, investment funds and Islamic financial derivatives in accordance with applicable laws and regulations."]},
  {id:"ip", ar:["الملكية الفكرية","حماية الابتكارات والإبداعات من خلال تسجيل العلامات التجارية وبراءات الاختراع وحقوق التأليف والنشر، مع تقديم حلول قانونية لحفظ حقوق العملاء."], en:["Intellectual property","Protection of innovation and creativity through trademark, patent and copyright registration and legal solutions to safeguard clients’ rights."]},
  {id:"employment", ar:["العلاقات العمالية","حلول متكاملة في قضايا العمل، صياغة عقود الموظفين، تسوية النزاعات العمالية، والتوافق مع اللوائح والقوانين المحلية."], en:["Employment and labour relations","Integrated support on labour matters, preparing employee contracts, resolving employment disputes and compliance with local laws and regulations."]},
  {id:"government", ar:["العقود الحكومية","صياغة ومراجعة العقود المبرمة مع الجهات الحكومية، مع مراعاة مطابقتها للأنظمة والقوانين وحماية مصالح العملاء في التعاملات الرسمية."], en:["Government contracts","Drafting and review of contracts with government bodies, compliance with applicable legislation and protection of clients’ interests in official transactions."]},
  {id:"debt", ar:["تحصيل الديون","تقديم خدمات قانونية شاملة لتحصيل المستحقات المالية من الأفراد والشركات بكفاءة، مع متابعة الإجراءات القانونية ذات الصلة."], en:["Debt recovery","Comprehensive legal services for efficient recovery of financial dues from individuals and companies, including follow-up on relevant legal procedures."]},
] as const;

export const phones = ["966544666106","966533672365"] as const;
export const phoneLabels = ["+966 54 466 6106","+966 53 367 2365"] as const;
export const social = [
  ["X","https://x.com/rowwadcompany1"],
  ["Instagram","https://www.instagram.com/rowwadcompany1"],
  ["TikTok","https://www.tiktok.com/@rowwadcompany1"],
] as const;
