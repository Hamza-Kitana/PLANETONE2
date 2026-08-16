import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";

type Dict = Record<string, { en: string; ar: string }>;

export const dict: Dict = {
  "nav.home": { en: "Home", ar: "الرئيسية" },
  "nav.films": { en: "Films", ar: "الأفلام" },
  "nav.about": { en: "About", ar: "من نحن" },
  "nav.contact": { en: "Contact", ar: "تواصل معنا" },
  "brand.tagline": { en: "film production", ar: "إنتاج أفلام" },

  "hero.eyebrow": { en: "Planet One Studios — Est. 2014", ar: "استوديوهات بلانِت وان — تأسست 2014" },
  "hero.title1": { en: "Stories that", ar: "قصصٌ تدور" },
  "hero.title2": { en: "orbit the truth", ar: "في فلك الحقيقة" },
  "hero.sub": {
    en: "We produce documentary films about people, planets and the fragile space between them.",
    ar: "ننتج أفلاماً وثائقية عن البشر والكواكب والمسافة الهشّة بينهما.",
  },
  "hero.cta": { en: "Explore our films", ar: "استكشف أفلامنا" },
  "hero.cta2": { en: "Work with us", ar: "اعمل معنا" },
  "hero.scroll": { en: "Scroll", ar: "مرّر للأسفل" },
  "hero.drag": { en: "Drag to spin", ar: "اسحب بالماوس لتلف" },

  "stats.films": { en: "Films produced", ar: "فيلماً منتجاً" },
  "stats.awards": { en: "International awards", ar: "جائزة دولية" },
  "stats.countries": { en: "Countries filmed", ar: "دولة صوّرنا فيها" },
  "stats.years": { en: "Years in the field", ar: "عاماً في الميدان" },

  "films.kicker": { en: "Selected work", ar: "أعمال مختارة" },
  "films.title": { en: "The Archive", ar: "الأرشيف" },
  "films.sub": {
    en: "Six years of expeditions, distilled into frames.",
    ar: "سنوات من الرحلات، مُقطّرة في لقطات.",
  },
  "films.all": { en: "View all films", ar: "عرض كل الأفلام" },
  "films.end": { en: "End of reel", ar: "نهاية الشريط" },
  "films.end.title": { en: "The story continues", ar: "القصة مستمرّة" },
  "films.end.sub": {
    en: "Step into the full archive — every expedition, every frame.",
    ar: "ادخل الأرشيف كاملًا — كل رحلة، كل كادر.",
  },
  "films.watch": { en: "Watch trailer", ar: "شاهد الإعلان" },
  "films.back": { en: "Back to films", ar: "العودة للأفلام" },
  "films.synopsis": { en: "Synopsis", ar: "الملخّص" },
  "films.credits": { en: "Credits", ar: "طاقم العمل" },
  "films.director": { en: "Director", ar: "المخرج" },
  "films.runtime": { en: "Runtime", ar: "المدة" },
  "films.year": { en: "Year", ar: "السنة" },
  "films.genre": { en: "Genre", ar: "النوع" },
  "films.all.genres": { en: "All", ar: "الكل" },
  "cat.action": { en: "Action", ar: "أكشن" },
  "cat.horror": { en: "Horror", ar: "رعب" },
  "cat.romance": { en: "Romance", ar: "رومانسية" },
  "cat.thriller": { en: "Thriller", ar: "إثارة" },
  "cat.scifi": { en: "Sci-Fi", ar: "خيال علمي" },
  "cat.adventure": { en: "Adventure", ar: "مغامرة" },
  "films.rating": { en: "Rating", ar: "التقييم" },
  "films.awards": { en: "Awards & festivals", ar: "الجوائز والمهرجانات" },
  "films.next": { en: "Next film", ar: "الفيلم التالي" },
  "films.prev": { en: "Previous film", ar: "الفيلم السابق" },
  "films.page.sub": {
    en: "Every film is an expedition. Pick one and step inside.",
    ar: "كل فيلم رحلة. اختر واحداً وادخل.",
  },
  "films.count": { en: "films", ar: "أفلام" },
  "films.showing": { en: "Showing", ar: "عرض" },

  "about.kicker": { en: "About us", ar: "من نحن" },
  "about.title": { en: "We chase light in hard places", ar: "نطارد الضوء في أصعب الأماكن" },
  "about.p1": {
    en: "Planet One is an independent documentary production house. We build long-form films with small crews, long timelines and an obsession with the frame.",
    ar: "بلانِت وان دار إنتاج وثائقي مستقلة. نصنع أفلاماً طويلة بفرق صغيرة وجداول ممتدة وهَوَس بالكادر.",
  },
  "about.p2": {
    en: "From the Empty Quarter to orbital labs, our directors live inside their subjects until the story stops performing and starts breathing.",
    ar: "من الربع الخالي إلى مختبرات المدار، يعيش مخرجونا داخل مواضيعهم حتى تتوقف القصة عن التمثيل وتبدأ بالتنفس.",
  },
  "about.valuesTitle": { en: "How we work", ar: "كيف نعمل" },
  "about.v1t": { en: "Research first", ar: "البحث أولاً" },
  "about.v1d": { en: "Months of field research before a single camera is unpacked.", ar: "أشهر من البحث الميداني قبل فتح أي كاميرا." },
  "about.v2t": { en: "Cinema-grade craft", ar: "حرفة سينمائية" },
  "about.v2d": { en: "Large-format capture, original scores, colour graded for the big screen.", ar: "تصوير بصيغة كبيرة، موسيقى أصلية، وتصحيح ألوان للشاشة الكبيرة." },
  "about.v3t": { en: "Local voices", ar: "أصوات محلية" },
  "about.v3d": { en: "We hire and train crews from every region we film in.", ar: "نوظّف وندرّب فرقاً من كل منطقة نصوّر فيها." },
  "about.v4t": { en: "Long tail", ar: "أثر ممتد" },
  "about.v4d": { en: "Impact campaigns and screenings that outlive the premiere.", ar: "حملات وعروض يمتد أثرها بعد العرض الأول." },
  "about.teamTitle": { en: "The crew", ar: "الفريق" },
  "about.est": { en: "Est. 2014 · Amman", ar: "تأسست ٢٠١٤ · عمّان" },
  "about.quote": {
    en: "The frame is a promise. We keep it.",
    ar: "الكادر وعد. ونحن نفي به.",
  },
  "about.cta": { en: "Work with the studio", ar: "اعمل مع الاستوديو" },

  "contact.kicker": { en: "Contact", ar: "تواصل" },
  "contact.title": { en: "Let's make something true", ar: "لنصنع شيئاً حقيقياً" },
  "contact.sub": {
    en: "Commissions, festivals, co-productions or coffee — the studio is open.",
    ar: "تكليفات، مهرجانات، إنتاج مشترك أو قهوة — الاستوديو مفتوح.",
  },
  "contact.name": { en: "Your name", ar: "اسمك" },
  "contact.email": { en: "Email", ar: "البريد الإلكتروني" },
  "contact.subject": { en: "Subject", ar: "الموضوع" },
  "contact.message": { en: "Tell us about the story", ar: "احكِ لنا عن القصة" },
  "contact.send": { en: "Send message", ar: "إرسال الرسالة" },
  "contact.sent": { en: "Message sent — we'll be in touch.", ar: "تم إرسال الرسالة — سنتواصل معك." },
  "contact.studio": { en: "Studio", ar: "الاستوديو" },
  "contact.hours": { en: "Sun – Thu, 09:00 – 18:00", ar: "الأحد – الخميس، ٠٩:٠٠ – ١٨:٠٠" },

  "footer.rights": { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
  "footer.cta": { en: "Have a story?", ar: "لديك قصة؟" },
  "footer.pages": { en: "Pages", ar: "الصفحات" },
  "footer.explore": { en: "Explore", ar: "استكشف" },
  "footer.address": { en: "Studio 7, Media District, Amman — Jordan", ar: "استوديو ٧، الحي الإعلامي، عمّان — الأردن" },
  "footer.write": { en: "Write to us", ar: "راسلنا" },

  "loading.line": { en: "Loading reel", ar: "تحميل الشريط" },
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string; dir: "ltr" | "rtl" };

const LanguageContext = createContext<Ctx>({ lang: "en", setLang: () => {}, t: (k) => k, dir: "ltr" });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("p1-lang") as Lang | null;
    if (saved === "ar" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem("p1-lang", l);
  }, []);

  const t = useCallback((k: string) => dict[k]?.[lang] ?? k, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dir: lang === "ar" ? "rtl" : "ltr" }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
