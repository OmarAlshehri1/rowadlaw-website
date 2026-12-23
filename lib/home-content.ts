import type { Locale } from "./content";
import type { PracticeId } from "./routes";

// Published WordPress homepage content, with equivalent English translations.
export const firmProfile = {
  ar: {
    introduction: "شركة رواد النجاح للمحاماة والاستشارات القانونية والتوثيق، شركة رائدة في مهنة المحاماة في المملكة العربية السعودية، تضم الشركة نخبة مميزة من أصحاب الخبرة والكفاءة من المحامين والمستشارين. تحرص الشركة على تقديم الخدمات القانونية بجودة عالية وأداء احترافي متميز وفق المبادئ والقيم الأساسية في مهنة المحاماة وبما يتوافق مع الأنظمة المتبعة في المملكة العربية السعودية، من خلال منظومة متكاملة تعمل على سرعة إنجاز القضايا وكافة المعاملات والمشاريع القانونية.",
    identityTitle: "هويتنا",
    identityIntro: "في شركة رواد النجاح نسترشد برسالتنا ورؤيتنا وقيمنا لنقدم خدمات قانونية متميزة ترتكز على المهنية والالتزام.",
    mission: ["الرسالة", "نسعى في رواد النجاح لتقديم خدمات قانونية واستشارات محاماة متميزة تحفظ حقوق عملائنا وتدعمهم في حل قضاياهم بكفاءة وشفافية، مع الالتزام بأعلى معايير المهنية والاحترافية في كل تعامل."],
    vision: ["الرؤية", "نطمح أن نكون شركاء النجاح القانوني الرائدين في المنطقة، من خلال تقديم خدمات مبتكرة وموثوقة، والمساهمة في بناء مجتمع أكثر عدالة ووعياً بالقوانين، مع الحفاظ على التميز والثقة في كل تعامل."],
    values: ["القيم", "نلتزم في رواد النجاح بالاحترافية والشفافية والثقة والتميز، لتقديم أفضل الخدمات القانونية وبناء علاقات مستدامة تقوم على الأمانة والاحترام، مع السعي المستمر لتطوير مهارات فريقنا وتحقيق أعلى مستويات الجودة."],
    aboutLabel: "من نحن", practiceTitle: "مجالات ممارستنا", practiceIntro: "في شركة رواد النجاح للمحاماة نغطي مختلف المجالات القانونية لتقديم حلول متكاملة تناسب احتياجات عملائنا.",
    practiceCta: "اطلع على جميع خدماتنا", statsTitle: "مسيرتنا بالأرقام",
    testimonialsTitle: "آراء عملائنا", footerStatement: "في شركة رواد النجاح للمحاماة، نؤمن أن العدالة أساس الاستقرار والنجاح، لذا نكرّس خبراتنا لحماية حقوقكم، والدفاع عن مصالحكم، وتقديم استشارات قانونية دقيقة تدعم قراراتكم وتحقق أهدافكم.",
    designCredit: "تصميم من قبل", rights: "جميع الحقوق محفوظة.",
  },
  en: {
    introduction: "Rowad Al-Najah Law, Legal Consultations and Authentication is a leading Saudi law firm bringing together experienced and qualified lawyers and legal consultants. The firm is committed to high-quality legal services and professional performance in accordance with the fundamental principles and values of the legal profession and the applicable laws of Saudi Arabia. Our integrated approach is designed to address cases, transactions and legal projects efficiently and promptly.",
    identityTitle: "Our identity",
    identityIntro: "At Rowad Al-Najah, our mission, vision and values guide the legal services we deliver, grounded in professionalism and commitment.",
    mission: ["Our mission", "We strive to provide distinguished legal services and advice, protecting our clients’ rights and supporting them in resolving matters efficiently and transparently, with the highest standards of professionalism in every engagement."],
    vision: ["Our vision", "We aspire to be leading partners in legal success across the region, providing innovative and reliable services and contributing to a fairer, more legally aware society while upholding excellence and trust in every engagement."],
    values: ["Our values", "We are committed to professionalism, transparency, trust and excellence, delivering high-quality legal services and building lasting relationships based on integrity and respect, while continually developing our team’s skills and improving quality."],
    aboutLabel: "About the firm", practiceTitle: "Our practice areas", practiceIntro: "At Rowad Al-Najah Law Firm, we work across a range of legal fields to provide integrated solutions suited to our clients’ needs.",
    practiceCta: "Explore all our services", statsTitle: "Our journey in numbers",
    testimonialsTitle: "Client testimonials", footerStatement: "At Rowad Al-Najah Law Firm, we believe justice is the foundation of stability and success. We devote our expertise to protecting your rights, defending your interests and providing precise legal advice that supports your decisions and goals.",
    designCredit: "Designed by", rights: "All rights reserved.",
  },
} as const;

type PracticeCategory = { ar: readonly [string, string]; en: readonly [string, string]; services: readonly PracticeId[] };
export const practiceCategories: readonly PracticeCategory[] = [
  { ar: ["القانون التجاري والشركات", "خدمات متكاملة في تأسيس الشركات، صياغة العقود التجارية، وتسجيل العلامات التجارية ودعم رواد الأعمال."], en: ["Commercial and corporate law", "Integrated company formation, commercial contract drafting, trademark registration and legal support for entrepreneurs."], services: ["companies", "contracts", "employment", "government"] },
  { ar: ["القانون المالي والمصرفي", "استشارات في التمويل والصناديق الاستثمارية والمصرفية الإسلامية، إضافة إلى الزكاة والضرائب."], en: ["Financial and banking law", "Advice on finance, investment funds and Islamic banking, as well as zakat and taxation."], services: ["finance", "tax"] },
  { ar: ["الملكية الفكرية والتكنولوجيا", "خدمات في تسجيل براءات الاختراع والعلامات التجارية، وقضايا البيانات والأمن السيبراني."], en: ["Intellectual property and technology", "Patent and trademark registration, data matters and cybersecurity-related legal services."], services: ["ip"] },
  { ar: ["المنازعات والتقاضي", "خبرة في تمثيل العملاء بالقضايا التجارية والجنائية والإدارية، مع حلول تحكيم وتسوية منازعات."], en: ["Disputes and litigation", "Representation in commercial, criminal and administrative matters, alongside arbitration and dispute resolution."], services: ["litigation", "arbitration", "debt"] },
  { ar: ["العقارات والموارد الطبيعية", "خبرة في قضايا العقارات، حجج الاستحكام، تقسيم التركات، والاستثمارات في الطاقة والتعدين."], en: ["Real estate and natural resources", "Legal matters involving real estate, title documentation, estate division, and energy and mining investments."], services: ["real-estate"] },
  { ar: ["الأحوال الشخصية والقضايا الأسرية", "دعم قانوني في قضايا التركات، التوثيق، والأحوال الشخصية مع حماية حقوق الأفراد والعائلات."], en: ["Personal status and family law", "Legal support for estates, authentication and personal status matters, protecting the rights of individuals and families."], services: ["family"] },
];

type Achievement = { id: string; ar: string; en: string; value: number; suffix: string };
// Figures confirmed by the firm owner.
export const achievements: readonly Achievement[] = [
  { id: "cases", ar: "القضايا المنجزة", en: "Completed Cases", value: 220, suffix: "+" },
  { id: "clients", ar: "العملاء السعداء", en: "Happy Clients", value: 120, suffix: "+" },
  { id: "consultants", ar: "المستشارون القانونيون", en: "Legal Consultants", value: 12, suffix: "" },
  { id: "experience", ar: "سنوات الخبرة", en: "Years of Experience", value: 8, suffix: "+" },
];

// Only owner-confirmed, correctly attributed testimonials belong here.
export type Testimonial = { name: string; role: Record<Locale, string>; quote: Record<Locale, string> };
export const approvedTestimonials: readonly Testimonial[] = [];
