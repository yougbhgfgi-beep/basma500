/* ------------------------------------------------------------------
   إعدادات الموقع الافتراضية — غيّر الرقم من هنا أو من لوحة الإدارة /admin
------------------------------------------------------------------- */
export const WHATSAPP_NUMBER = "201013459959"; // 01013459959 بالصيغة الدولية (مصر +20)

export const CATEGORIES = [
  { key: "all", label: "الكل" },
  { key: "love", label: "حب ورومانسية" },
  { key: "birthday", label: "عيد ميلاد" },
  { key: "friendship", label: "صداقة" },
  { key: "memories", label: "ذكريات" },
  { key: "christmas", label: "كريسماس" },
  { key: "letters", label: "رسائل حب" },
  { key: "interactive", label: "هدايا تفاعلية" },
] as const;

export function categoryLabel(key: string) {
  return CATEGORIES.find((c) => c.key === key)?.label ?? key;
}

/** يقبل 01013459959 أو +20 101 345 9959 ويرجّع الصيغة الدولية 201013459959 */
export function cleanPhone(v: string) {
  let p = (v || "").replace(/[^\d]/g, "");
  if (p.startsWith("00")) p = p.slice(2);
  if (p.startsWith("0") && p.length === 11) p = "20" + p.slice(1);
  return p;
}

export function displayPhone(v: string) {
  const p = cleanPhone(v);
  if (p.startsWith("20") && p.length === 12) {
    const l = "0" + p.slice(2);
    return `${l.slice(0, 4)} ${l.slice(4, 7)} ${l.slice(7)}`;
  }
  return p ? `+${p}` : "";
}

export function waLink(phone: string, message: string) {
  const p = cleanPhone(phone || WHATSAPP_NUMBER);
  const text = encodeURIComponent(message);
  return p ? `https://wa.me/${p}?text=${text}` : `https://wa.me/?text=${text}`;
}

export function orderMessage(designName: string) {
  return `أهلًا بصمة ديزاين ❤️\nأنا حابب أطلب تصميم: ${designName}\nوشوفت النسخة التجريبية وعايز أعرف تفاصيل التنفيذ.`;
}

export const GENERAL_MESSAGE = "أهلًا بصمة ديزاين ❤️\nحابب أطلب هدية رقمية خاصة وعايز أعرف تفاصيل التنفيذ.";

export const DEFAULT_SETTINGS: Record<string, string> = {
  whatsapp: WHATSAPP_NUMBER,
  tiktok: "",
  instagram: "",
  facebook: "",
  basic_price: "150",
  premium_price: "250",
  advanced_price: "350",
  basic_title: "التصميم الأساسي",
  premium_title: "التصميم المميز",
  advanced_title: "التصميم المتطور",
  // مميزات الباقتين: عدّلها من لوحة الإدارة بالتفاصيل المؤكدة عندك
  basic_features: "موقع هدية بتصميم خاص بتفاصيلكم\nأسماءكم وصوركم ورسائلكم\nتسليم لينك الموقع جاهزًا للإهداء",
  premium_features: "كل مزايا التصميم الأساسي\nتفاصيل الإضافات بنتفق عليها معاك على واتساب",
  advanced_features: "كل مزايا الباقة المميزة\nتفاعلات وألعاب ومفاجآت إضافية\nألوان ومؤثرات خاصة بالمناسبة\nعداد ذكريات وموسيقى وفيديوهات",
  offer_text: "",
};

/** خلفيات بديلة تظهر فقط لو تصميم جديد ملوش صورة معاينة */
export const THEMES: Record<string, { bg: string; label: string }> = {
  pink: { bg: "linear-gradient(150deg,#3b0f22,#7a1f3d 55%,#c86b8a)", label: "وردي" },
  royal: { bg: "linear-gradient(150deg,#170b33,#3d1a6e 55%,#8b5cc7)", label: "بنفسجي" },
  letter: { bg: "linear-gradient(150deg,#3a1d0d,#7a4a21 55%,#d9a05b)", label: "عنبري" },
  friendship: { bg: "linear-gradient(150deg,#07332b,#0f6b57 55%,#7fd1b9)", label: "أخضر" },
  night: { bg: "linear-gradient(150deg,#05060f,#0b1230 55%,#26335f)", label: "ليلي" },
  basma: { bg: "linear-gradient(150deg,#4a0e18,#8a1f33 50%,#d9a05b)", label: "نبيتي وذهبي" },
  christmas: { bg: "linear-gradient(150deg,#06201a,#115238 55%,#8B1228)", label: "كريسماس" },
};

export const SEED_DESIGNS = [
  {
    name: "Christmas Love", nameAr: "حكايتنا في ليلة الكريسماس", category: "christmas",
    description: "حكاية حب في ليلة الكريسماس: شجرة مزيّنة بذكريات مخفية، رسالة سرية، ألبوم صور وموسيقى شتوية، بتتفتح بكلمة سر love.",
    demoUrl: "https://yougbhgfgi-beep.github.io/basma40/", password: "love", imageUrl: "/previews/christmas-love.svg",
    price: 350, status: "available", sortOrder: 0, theme: "christmas", badge: "كريسماس",
  },
  {
    name: "Pink Love", nameAr: "حب وردي", category: "love",
    description: "حديقة سرية بألوان وردية ناعمة وفراشات وقلوب، بتتفتح بكلمة سر خاصة.",
    demoUrl: "https://basma404.vercel.app/", password: "love1", imageUrl: "/previews/pink-love.png",
    price: 150, status: "available", sortOrder: 1, theme: "pink", badge: "",
  },
  {
    name: "Love Experience", nameAr: "تجربة حب", category: "interactive",
    description: "بداية هادية بباب مقفول بكلمة سر وتلميح، بألوان النبيتي والذهبي الفاخرة.",
    demoUrl: "https://basma5000.vercel.app/", password: "love", imageUrl: "/previews/love-experience.png",
    price: 150, status: "available", sortOrder: 2, theme: "basma", badge: "",
  },
  {
    name: "Love Letter", nameAr: "رسالة حب", category: "letters",
    description: "رسالة حب بتتفتح بكلمة سر، بتصميم داكن دافئ بالورود والقلوب.",
    demoUrl: "https://basma0300.vercel.app/", password: "love", imageUrl: "/previews/love-letter.png",
    price: 150, status: "available", sortOrder: 3, theme: "pink", badge: "",
  },
  {
    name: "Friendship Memories", nameAr: "ذكريات الصداقة", category: "friendship",
    description: "ظرف رسالة وردي مليان قلوب، بيتفتح بكلمة سر وفيه رسالتكم.",
    demoUrl: "https://yougbhgfgi-beep.github.io/basma000/", password: "love", imageUrl: "/previews/friendship-memories.png",
    price: 150, status: "available", sortOrder: 4, theme: "pink", badge: "",
  },
  {
    name: "Friendship Gift", nameAr: "هدية صداقة", category: "friendship",
    description: "رحلة بخلفية بتلات ورد وإضاءة هادية، بتتفتح بكلمة سر.",
    demoUrl: "https://yougbhgfgi-beep.github.io/basma147/", password: "love", imageUrl: "/previews/friendship-gift.png",
    price: 150, status: "available", sortOrder: 5, theme: "letter", badge: "",
  },
  {
    name: "Birthday Gift", nameAr: "هدية عيد ميلاد", category: "birthday",
    description: "مفاجأة عيد ميلاد بتصميم وردي ناعم وصورة ترحيب، بتتفتح بكلمة سر.",
    demoUrl: "https://yougbhgfgi-beep.github.io/bithday-gift/", password: "love", imageUrl: "/previews/birthday-gift.png",
    price: 150, status: "available", sortOrder: 6, theme: "pink", badge: "",
  },
  {
    name: "Love Story", nameAr: "قصة حب", category: "memories",
    description: "تصميم داكن بلمسة ذهبية ونجوم متلألئة، بيبدأ برسالة ترحيب وكلمة سر.",
    demoUrl: "https://yougbhgfgi-beep.github.io/love-story/", password: "love", imageUrl: "/previews/love-story.png",
    price: 150, status: "available", sortOrder: 7, theme: "night", badge: "",
  },
  {
    name: "Basma Love", nameAr: "بصمة حب", category: "love",
    description: "خزنة أسرار وردية بتتفتح بتاريخ مميز — اكتب 1 في خانة اليوم و1 في خانة الشهر.",
    demoUrl: "https://yougbhgfgi-beep.github.io/BSMA/", password: "1/1", imageUrl: "/previews/basma-love.png",
    price: 150, status: "available", sortOrder: 8, theme: "pink", badge: "",
  },
  {
    name: "Special Love", nameAr: "حب خاص", category: "love",
    description: "تصميم داكن بقلب متوهج وبوابة كلمة سر أنيقة.",
    demoUrl: "https://yougbhgfgi-beep.github.io/Basma11010/", password: "love", imageUrl: "/previews/special-love.png",
    price: 150, status: "available", sortOrder: 9, theme: "night", badge: "",
  },
  {
    name: "Basma 500", nameAr: "تجربة بصمة 500", category: "interactive",
    description: "تصميم تفاعلي متطور بهدايا ورسائل ومفاجآت ومؤثرات خاصة بالمناسبة.",
    demoUrl: "https://github.com/yougbhgfgi-beep/basma500", password: "love", imageUrl: "/previews/love-experience.png",
    price: 350, status: "coming", sortOrder: 2, theme: "basma", badge: "جديد",
  },
];
