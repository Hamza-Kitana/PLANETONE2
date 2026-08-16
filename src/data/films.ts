import sands from "@/assets/film-sands.jpg";
import reef from "@/assets/film-reef.jpg";
import city from "@/assets/film-city.jpg";
import clouds from "@/assets/film-clouds.jpg";
import forest from "@/assets/film-forest.jpg";
import orbit from "@/assets/film-orbit.jpg";

export type Category = "action" | "horror" | "romance" | "thriller" | "scifi" | "adventure";

export const categories: Category[] = ["action", "horror", "romance", "thriller", "scifi", "adventure"];

export const categoryLabel: Record<Category, { en: string; ar: string }> = {
  action: { en: "Action", ar: "أكشن" },
  horror: { en: "Horror", ar: "رعب" },
  romance: { en: "Romance", ar: "رومانسية" },
  thriller: { en: "Thriller", ar: "إثارة" },
  scifi: { en: "Sci-Fi", ar: "خيال علمي" },
  adventure: { en: "Adventure", ar: "مغامرة" },
};

export type Film = {
  slug: string;
  poster: string;
  year: number;
  runtime: string;
  rating: number;
  trailer: string;
  category: Category;
  title: { en: string; ar: string };
  tagline: { en: string; ar: string };
  director: { en: string; ar: string };
  synopsis: { en: string; ar: string };
  awards: { en: string; ar: string }[];
};

const SAMPLE_TRAILER = "https://www.youtube.com/watch?v=LXb3EKWsInQ";

export const films: Film[] = [
  {
    slug: "sands-of-memory",
    poster: sands,
    year: 2024,
    runtime: "96 min",
    rating: 4.8,
    trailer: SAMPLE_TRAILER,
    title: { en: "Sands of Memory", ar: "رمال الذاكرة" },
    tagline: { en: "The desert remembers every name.", ar: "الصحراء تتذكر كل اسم." },
    category: "romance",
    director: { en: "Layla Haddad", ar: "ليلى حداد" },
    synopsis: {
      en: "A year with the last caravan families of the Empty Quarter, tracing songs, water and inheritance across a landscape that erases footprints by nightfall.",
      ar: "عام كامل مع آخر عائلات القوافل في الربع الخالي، نتتبع الأغاني والماء والميراث في أرضٍ تمحو الآثار قبل حلول الليل.",
    },
    awards: [
      { en: "Best Cinematography — Cairo Doc", ar: "أفضل تصوير — القاهرة الوثائقي" },
      { en: "Official Selection — IDFA", ar: "اختيار رسمي — مهرجان أمستردام" },
    ],
  },
  {
    slug: "the-last-reef",
    poster: reef,
    year: 2023,
    runtime: "82 min",
    rating: 4.6,
    trailer: SAMPLE_TRAILER,
    title: { en: "The Last Reef", ar: "الشعاب الأخيرة" },
    tagline: { en: "Silence, six metres down.", ar: "صمتٌ على عمق ستة أمتار." },
    category: "thriller",
    director: { en: "Marco Villa", ar: "ماركو فيلا" },
    synopsis: {
      en: "Three free divers map a bleaching reef before it disappears, turning a scientific survey into an intimate elegy for a colour that is leaving the sea.",
      ar: "ثلاثة غواصين يرسمون خريطة شعابٍ تحتضر قبل اختفائها، ليتحوّل المسح العلمي إلى مرثيةٍ حميمة للونٍ يغادر البحر.",
    },
    awards: [
      { en: "Grand Jury Prize — Blue Ocean", ar: "جائزة لجنة التحكيم — بلو أوشن" },
      { en: "Nominee — Green Screen", ar: "ترشيح — جرين سكرين" },
    ],
  },
  {
    slug: "concrete-lullaby",
    poster: city,
    year: 2025,
    runtime: "104 min",
    rating: 4.9,
    trailer: SAMPLE_TRAILER,
    title: { en: "Concrete Lullaby", ar: "تهويدة الإسمنت" },
    tagline: { en: "A city raising its own children.", ar: "مدينة تربّي أطفالها بنفسها." },
    category: "action",
    director: { en: "Rana Osman", ar: "رنا عثمان" },
    synopsis: {
      en: "Shot over four monsoon seasons, a portrait of night-shift kids who keep a megacity awake — and the teacher who follows them home.",
      ar: "مصوّر عبر أربعة مواسم أمطار، بورتريه لأطفال الوردية الليلية الذين يبقون المدينة مستيقظة، والمعلّم الذي يتبعهم إلى بيوتهم.",
    },
    awards: [
      { en: "Best Documentary — Sundance", ar: "أفضل فيلم وثائقي — صندانس" },
      { en: "Audience Award — Sheffield", ar: "جائزة الجمهور — شيفيلد" },
    ],
  },
  {
    slug: "above-the-clouds",
    poster: clouds,
    year: 2022,
    runtime: "78 min",
    rating: 4.4,
    trailer: SAMPLE_TRAILER,
    title: { en: "Above the Clouds", ar: "فوق الغيوم" },
    tagline: { en: "Altitude is a kind of honesty.", ar: "الارتفاع نوعٌ من الصدق." },
    category: "adventure",
    director: { en: "Idris Karim", ar: "إدريس كريم" },
    synopsis: {
      en: "A retired rescue pilot returns to the ridge where he lost his crew, guided by weather data, grief and one impossible summit window.",
      ar: "طيار إنقاذ متقاعد يعود إلى القمة التي فقد فيها فريقه، تقوده بيانات الطقس والحزن ونافذة صعودٍ مستحيلة.",
    },
    awards: [{ en: "Best Score — Banff", ar: "أفضل موسيقى — بانف" }],
  },
  {
    slug: "voices-of-rain",
    poster: forest,
    year: 2021,
    runtime: "91 min",
    rating: 4.7,
    trailer: SAMPLE_TRAILER,
    title: { en: "Voices of Rain", ar: "أصوات المطر" },
    tagline: { en: "Language dies quietly.", ar: "اللغة تموت بهدوء." },
    category: "horror",
    director: { en: "Ana Beltrán", ar: "آنا بلتران" },
    synopsis: {
      en: "The last fluent speaker of a rainforest language records his vocabulary by firelight, word by word, while his grandchildren learn to listen again.",
      ar: "آخر متحدثٍ بلغة الغابة يسجّل مفرداته على ضوء النار، كلمةً كلمة، بينما يتعلم أحفاده الإصغاء من جديد.",
    },
    awards: [
      { en: "Special Mention — Berlinale", ar: "تنويه خاص — برليناله" },
      { en: "Best Sound — Hot Docs", ar: "أفضل صوت — هوت دوكس" },
    ],
  },
  {
    slug: "orbit-zero",
    poster: orbit,
    year: 2026,
    runtime: "112 min",
    rating: 5.0,
    trailer: SAMPLE_TRAILER,
    title: { en: "Orbit Zero", ar: "المدار صفر" },
    tagline: { en: "One planet, seen from outside.", ar: "كوكبٌ واحد، من الخارج." },
    category: "scifi",
    director: { en: "Layla Haddad", ar: "ليلى حداد" },
    synopsis: {
      en: "Our flagship film: eighteen months with the crew of a low-orbit research station, watching Earth's night side change beneath them.",
      ar: "فيلمنا الأبرز: ثمانية عشر شهراً مع طاقم محطة أبحاث في المدار المنخفض، يراقبون تغيّر ليل الأرض تحتهم.",
    },
    awards: [
      { en: "Opening Night — Venice", ar: "افتتاح — فينيسيا" },
      { en: "Best Editing — Tribeca", ar: "أفضل مونتاج — تريبيكا" },
    ],
  },
  {
    slug: "night-run",
    poster: city,
    year: 2024,
    runtime: "118 min",
    rating: 4.5,
    trailer: SAMPLE_TRAILER,
    title: { en: "Night Run", ar: "عدو الليل" },
    tagline: { en: "The city never gives you a second street.", ar: "المدينة لا تمنحك شارعاً ثانياً." },
    category: "action",
    director: { en: "Rana Osman", ar: "رنا عثمان" },
    synopsis: {
      en: "A courier with one night to move a drive across a locked-down megacity, chased by gangs, drones and the rain.",
      ar: "ساعي لديه ليلة واحدة لعبور مدينة مغلقة بشريحة، يطارده العصابات والمسيّرات والمطر.",
    },
    awards: [{ en: "Audience Award — Busan", ar: "جائزة الجمهور — بوسان" }],
  },
  {
    slug: "red-hour",
    poster: sands,
    year: 2023,
    runtime: "101 min",
    rating: 4.3,
    trailer: SAMPLE_TRAILER,
    title: { en: "Red Hour", ar: "الساعة الحمراء" },
    tagline: { en: "When the siren starts, nobody is civilian.", ar: "حين يصرخ الصفّارة، لا أحد مدني." },
    category: "action",
    director: { en: "Idris Karim", ar: "إدريس كريم" },
    synopsis: {
      en: "An elite desert unit has sixty minutes to extract a hostage before a sandstorm erases the map.",
      ar: "وحدة صحراوية لديها ستون دقيقة لإنقاذ رهينة قبل أن يمحو العاصفة الخريطة.",
    },
    awards: [{ en: "Best Stunts — ActionFest", ar: "أفضل مشاهد حركة — أكشن فست" }],
  },
  {
    slug: "the-hollow-house",
    poster: forest,
    year: 2022,
    runtime: "97 min",
    rating: 4.6,
    trailer: SAMPLE_TRAILER,
    title: { en: "The Hollow House", ar: "البيت الأجوف" },
    tagline: { en: "It remembers every guest.", ar: "يتذكّر كل ضيف." },
    category: "horror",
    director: { en: "Ana Beltrán", ar: "آنا بلتران" },
    synopsis: {
      en: "A family inherits a rainforest lodge that plays their voices back — a day before they speak them.",
      ar: "عائلة ترث نزلاً في الغابة يعيد أصواتهم قبل أن ينطقوا بها بيوم.",
    },
    awards: [{ en: "Best Horror — Sitges", ar: "أفضل رعب — سيتجيس" }],
  },
  {
    slug: "salt-on-the-mirror",
    poster: reef,
    year: 2025,
    runtime: "89 min",
    rating: 4.4,
    trailer: SAMPLE_TRAILER,
    title: { en: "Salt on the Mirror", ar: "ملح على المرآة" },
    tagline: { en: "The drowned do not stay drowned.", ar: "الغرقى لا يبقون غرقى." },
    category: "horror",
    director: { en: "Marco Villa", ar: "ماركو فيلا" },
    synopsis: {
      en: "After a coastal village is swallowed by a night tide, the survivors start seeing their own faces under the water.",
      ar: "بعد أن يبتلع المدّ الليلي قرية ساحلية، يبدأ الناجون برؤية وجوههم تحت الماء.",
    },
    awards: [{ en: "Midnight Selection — TIFF", ar: "اختيار منتصف الليل — تيف" }],
  },
  {
    slug: "letters-in-amber",
    poster: clouds,
    year: 2021,
    runtime: "108 min",
    rating: 4.7,
    trailer: SAMPLE_TRAILER,
    title: { en: "Letters in Amber", ar: "رسائل في الكهرمان" },
    tagline: { en: "Two winters. One unsent letter.", ar: "شتاءان. رسالة لم تُرسل." },
    category: "romance",
    director: { en: "Layla Haddad", ar: "ليلى حداد" },
    synopsis: {
      en: "A cartographer and a mountain guide fall in love across a border that closes every snowfall.",
      ar: "رسّامة خرائط ودليل جبال يقعان في الحب عبر حدود تُغلق مع كل تساقط ثلج.",
    },
    awards: [{ en: "Best Romance — Rome", ar: "أفضل رومانسية — روما" }],
  },
  {
    slug: "second-light",
    poster: orbit,
    year: 2024,
    runtime: "99 min",
    rating: 4.5,
    trailer: SAMPLE_TRAILER,
    title: { en: "Second Light", ar: "الضوء الثاني" },
    tagline: { en: "We met in the dark between stations.", ar: "التقينا في العتمة بين المحطات." },
    category: "romance",
    director: { en: "Rana Osman", ar: "رنا عثمان" },
    synopsis: {
      en: "Two night-shift astronomers share a telescope and a secret that will outlive the dawn.",
      ar: "عالمان فلك يعملان ليلاً يتقاسمان تلسكوباً وسراً سيعيش أطول من الفجر.",
    },
    awards: [{ en: "Audience Award — Venice Orizzonti", ar: "جائزة الجمهور — فينيسيا" }],
  },
  {
    slug: "glass-corridor",
    poster: city,
    year: 2026,
    runtime: "110 min",
    rating: 4.8,
    trailer: SAMPLE_TRAILER,
    title: { en: "Glass Corridor", ar: "الممر الزجاجي" },
    tagline: { en: "Someone is always one floor above you.", ar: "هناك دائماً من هو طابقاً فوقك." },
    category: "thriller",
    director: { en: "Idris Karim", ar: "إدريس كريم" },
    synopsis: {
      en: "A translator trapped in a sealed tower must decode a message before the next elevator opens — and someone else steps out.",
      ar: "مترجمة محاصرة في برج مغلق عليها فك رسالة قبل أن يُفتح المصعد التالي ويخرج شخص آخر.",
    },
    awards: [{ en: "Best Thriller — Fantastic Fest", ar: "أفضل إثارة — فانتاستك فست" }],
  },
  {
    slug: "the-quiet-passenger",
    poster: sands,
    year: 2022,
    runtime: "93 min",
    rating: 4.2,
    trailer: SAMPLE_TRAILER,
    title: { en: "The Quiet Passenger", ar: "الراكب الهادئ" },
    tagline: { en: "He never bought a ticket.", ar: "لم يشترِ تذكرة قط." },
    category: "thriller",
    director: { en: "Ana Beltrán", ar: "آنا بلتران" },
    synopsis: {
      en: "A desert train loses its radio. Every station after that, one extra passenger is already seated.",
      ar: "قطار صحراوي يفقد لاسلكيه. بعد كل محطة، راكب إضافي يكون جالساً مسبقاً.",
    },
    awards: [{ en: "Official Selection — Locarno", ar: "اختيار رسمي — لوكارنو" }],
  },
  {
    slug: "kepler-garden",
    poster: orbit,
    year: 2027,
    runtime: "124 min",
    rating: 4.9,
    trailer: SAMPLE_TRAILER,
    title: { en: "Kepler Garden", ar: "حديقة كيبلر" },
    tagline: { en: "We grew Earth in a jar of starlight.", ar: "زرعنا الأرض في برطمان من ضوء النجوم." },
    category: "scifi",
    director: { en: "Marco Villa", ar: "ماركو فيلا" },
    synopsis: {
      en: "Botanists on a generation ship discover their greenhouse is rewriting human DNA to match a planet they have never seen.",
      ar: "علماء نبات على سفينة أجيال يكتشفون أن الدفيئة تعيد كتابة الحمض النووي ليطابق كوكباً لم يروه.",
    },
    awards: [{ en: "Best Sci-Fi — Sitges", ar: "أفضل خيال علمي — سيتجيس" }],
  },
  {
    slug: "static-season",
    poster: clouds,
    year: 2023,
    runtime: "106 min",
    rating: 4.4,
    trailer: SAMPLE_TRAILER,
    title: { en: "Static Season", ar: "موسم التشويش" },
    tagline: { en: "The sky started broadcasting us.", ar: "السماء بدأت تبثّنا." },
    category: "scifi",
    director: { en: "Layla Haddad", ar: "ليلى حداد" },
    synopsis: {
      en: "When every radio on Earth plays the same unborn child's cry, a physicist traces the signal to a weather balloon that should not exist.",
      ar: "حين تبثّ كل راديوهات الأرض بكاء الطفل نفسه الذي لم يولد، تتبع عالمة فيزياء الإشارة إلى منطاد طقس لا يجب أن يوجد.",
    },
    awards: [{ en: "Special Jury — Sundance", ar: "لجنة خاصة — صندانس" }],
  },
  {
    slug: "ridge-line",
    poster: forest,
    year: 2020,
    runtime: "115 min",
    rating: 4.6,
    trailer: SAMPLE_TRAILER,
    title: { en: "Ridge Line", ar: "خطّ القمة" },
    tagline: { en: "The map ended. They did not.", ar: "الخريطة انتهت. هم لم ينتهوا." },
    category: "adventure",
    director: { en: "Idris Karim", ar: "إدريس كريم" },
    synopsis: {
      en: "Four climbers attempt an uncharted Himalayan face after their satellite dies, with only a paper map and a storm arriving at dawn.",
      ar: "أربعة متسلقين يواجهون جداراً في الهملايا بلا قمر صناعي، بخريطة ورقية وعاصفة تصل مع الفجر.",
    },
    awards: [{ en: "Best Adventure — Banff", ar: "أفضل مغامرة — بانف" }],
  },
  {
    slug: "river-without-a-name",
    poster: reef,
    year: 2025,
    runtime: "102 min",
    rating: 4.5,
    trailer: SAMPLE_TRAILER,
    title: { en: "River Without a Name", ar: "نهر بلا اسم" },
    tagline: { en: "Follow the water until the water follows you.", ar: "اتبع الماء حتى يتبعك الماء." },
    category: "adventure",
    director: { en: "Rana Osman", ar: "رنا عثمان" },
    synopsis: {
      en: "A cartographer paddles an unmapped tributary that appears only in drought years — and only for those who have already been lost.",
      ar: "رسّامة خرائط تجدّف في رافد لا يظهر إلا في سنوات الجفاف، وفقط لمن ضاعوا من قبل.",
    },
    awards: [{ en: "Grand Prize — Telluride", ar: "الجائزة الكبرى — تيلورايد" }],
  },
];

export const getFilm = (slug: string) => films.find((f) => f.slug === slug);
