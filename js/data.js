/* ============================================================
   إعدادات المتجر + المنتجات + الولايات
   ✏️ عدّلي هنا: رقم الواتساب، الأسعار، المنتجات
   ============================================================ */

const STORE_SETTINGS = {
  whatsappNumber: "213797301572", // ⬅️ ضعي رقمك بصيغة دولية بدون + (مثال: 2136XXXXXXXX)
  instagramUsername: "hadeel.embroideryy",
  tiktokUsername: "hadeel.embroideryy",
};

/* -----------------------------------------------------------
   الفئات والمنتجات
   - image: مسار الصورة، أو اتركيه null ليظهر رمز الفئة مكانها
   - price: السعر بالدينار (أسعار تجريبية — غيّريها!)
   ----------------------------------------------------------- */
const CATEGORIES = [
  {
    id: "baby",
    icon: "🧸",
    cover: "assets/images/products/babysets/baby-set.jpg",
    name: { ar: "أطقم بيبي", en: "Baby sets" },
    description: { ar: "أطقم مواليد ناعمة: قبعات، أحذية وجاكيتات.", en: "Soft newborn sets: beanies, booties and cardigans." },
    models: [
      {
        id: "baby-bear-set",
        name: { ar: "طقم بيبي دب", en: "Teddy bear baby set" },
        image: "assets/images/products/babysets/baby-set.jpg",
        price: 4500,
        description: { ar: "قبعة بأذنين + حذاء + جاكيت بخيط قطني ناعم.", en: "Eared beanie + booties + cardigan in soft cotton yarn." }
      },

    ]
  },
  {
    id: "bags",
    icon: "👜",
    cover: "assets/images/products/Bags/crochet-bag.jpg",
    name: { ar: "حقائب", en: "Bags" },
    description: { ar: "حقائب كروشيه عملية بلمسة عصرية.", en: "Practical crochet bags with a modern touch." },
    models: [
      {
        id: "tote-beige",
        name: { ar: "حقيبة كروشيه بيج", en: "Beige crochet tote" },
        image: "assets/images/products/Bags/crochet-bag1.jpg",
        price: 3800,
        description: { ar: "حقيبة يد واسعة بغرزة متينة، تتحمل الاستعمال اليومي.", en: "Spacious sturdy-stitch tote for everyday use." }
      },
      {
        id: "mini-bag",
        name: { ar: "حقيبة صغيرة كروس", en: "Mini crossbody bag" },
        image: "assets/images/products/Bags/crochet-bag2.jpg",
        price: 2800,
        description: { ar: "حقيبة كروس صغيرة، مثالية للخروجات الخفيفة.", en: "Small crossbody bag, perfect for light outings." }
      },
      
      {
        id: "mini-bag",
        name: { ar: "حقيبة صغيرة كروس", en: "Mini crossbody bag" },
        image:"assets/images/products/Bags/crochet-bag.jpg",
        price: 2800,
        description: { ar: "حقيبة كروس صغيرة، مثالية للخروجات الخفيفة.", en: "Small crossbody bag, perfect for light outings." }
      }
    ]
  },
  {
    id: "bouquets",
    icon: "💐",
    cover: "assets/images/products/Flowers/bouquet.jpg",
    name: { ar: "باقات ورد", en: "Flower bouquets" },
    description: { ar: "باقات كروشيه تدوم للأبد — هدية مثالية.", en: "Crochet bouquets that last forever — the perfect gift." },
    models: [
      {
        id: "bouquet-pink",
        name: { ar: "باقة ورد وردية", en: "Pink rose bouquet" },
        image: "assets/images/products/Flowers/bouquet.jpg",
        price: 3500,
        description: { ar: "ورود وتوليب كروشيه مغلفة بورق كرافت أنيق.", en: "Crochet roses and tulips wrapped in kraft paper." }
      },
      {
        id: "bouquet-pink",
        name: { ar: "باقة ورد بنفسجية", en: "Purple rose bouquet" },
        image: "assets/images/products/Flowers/bouquet1.jpg",
        price: 1200,
        description: { ar: "ورود وتوليب كروشيه مغلفة بورق كرافت أنيق.", en: "Crochet roses and tulips wrapped in kraft paper." }
      }
    ]
    
  },
   
  {
    id: "embroidery",
    icon: "🪡",
    cover: "assets/images/products/Custom/Custom.jpg",
    name: { ar: "تطريز مخصص", en: "Custom embroidery" },
    description: { ar: "طارات تطريز بتصميمك أو اسمك الخاص.", en: "Embroidery hoops with your design or name." },
    models: [
      {
        id: "hoop-custom",
        name: { ar: "طارة تطريز مخصصة", en: "Custom embroidery hoop" },
        image: "assets/images/products/Custom/Custom.jpg",
        price: 2500,
        description: { ar: "أرسلي التصميم أو الاسم ونطرزه على قماش كتان.", en: "Send a design or name and we embroider it on linen." }
      }
    ]
  },
  {
    id: "keychains",
    icon: "🗝️",
    cover: "assets/images/products/keychain/key1.jpg",
    name: { ar: "ميداليات", en: "Keychains" },
    description: { ar: "ميداليات كروشيه كيوت لحقيبتك أو مفاتيحك.", en: "Cute crochet charms for your bag or keys." },
    models: [
      {
        id: "keychain-cute",
        name: { ar: "ميدالية كروشيه كيوت", en: "Cute crochet keychain" },
        image: "assets/images/products/keychain/key1.jpg",
        price: 900,
        description: { ar: "أرنب، قلب أو شخصيتك المفضلة بألوان باستيل.", en: "Bunny, heart or your favorite character in pastels." }
      },
      {
        id: "keychain-cute",
        name: { ar: "ميدالية كروشيه كيوت", en: "Cute crochet keychain" },
        image: "assets/images/products/keychain/key2.jpg",
        price: 900,
        description: { ar: "أرنب، قلب أو شخصيتك المفضلة بألوان باستيل.", en: "Bunny, heart or your favorite character in pastels." }
      },
      {
        id: "keychain-cute",
        name: { ar: "ميدالية كروشيه كيوت", en: "Cute crochet keychain" },
        image: "assets/images/products/keychain/key3.jpg",
        price: 900,
        description: { ar: "أرنب، قلب أو شخصيتك المفضلة بألوان باستيل.", en: "Bunny, heart or your favorite character in pastels." }
      },
      {
        id: "keychain-cute",
        name: { ar: "ميدالية كروشيه كيوت", en: "Cute crochet keychain" },
        image: "assets/images/products/keychain/key4.jpg",
        price: 900,
        description: { ar: "أرنب، قلب أو شخصيتك المفضلة بألوان باستيل.", en: "Bunny, heart or your favorite character in pastels." }
      },
      {
        id: "keychain-cute",
        name: { ar: "ميدالية كروشيه كيوت", en: "Cute crochet keychain" },
        image: "assets/images/products/keychain/key5.jpg",
        price: 900,
        description: { ar: "أرنب، قلب أو شخصيتك المفضلة بألوان باستيل.", en: "Bunny, heart or your favorite character in pastels." }
      },
      {
        id: "keychain-cute",
        name: { ar: "ميدالية كروشيه كيوت", en: "Cute crochet keychain" },
        image: "assets/images/products/keychain/key6.jpg",
        price: 900,
        description: { ar: "أرنب، قلب أو شخصيتك المفضلة بألوان باستيل.", en: "Bunny, heart or your favorite character in pastels." }
      },
      {
        id: "keychain-cute",
        name: { ar: "ميدالية كروشيه كيوت", en: "Cute crochet keychain" },
        image: "assets/images/products/keychain/key7.jpg",
        price: 900,
        description: { ar: "أرنب، قلب أو شخصيتك المفضلة بألوان باستيل.", en: "Bunny, heart or your favorite character in pastels." }
      },
      {
        id: "keychain-cute",
        name: { ar: "ميدالية كروشيه كيوت", en: "Cute crochet keychain" },
        image: "assets/images/products/keychain/key8.jpg",
        price: 900,
        description: { ar: "أرنب، قلب أو شخصيتك المفضلة بألوان باستيل.", en: "Bunny, heart or your favorite character in pastels." }
      },
    ]
  },
  {
    id: "gloves",
    icon: "🧤",
    cover: "assets/images/products/gloves/gloves1.jpg",
    name: { ar: "قفازات وإكسسوارات", en: "Gloves & accessories" },
    description: { ar: "قفازات وقبعات دافئة لأيام الشتاء.", en: "Warm gloves and beanies for winter days." },
    models: [
      {
        id: "gloves-pink",
        name: { ar: "قفازات كروشيه وردية", en: "Pink crochet gloves" },
        image: "assets/images/products/gloves/gloves1.jpg",
        price: 1800,
        description: { ar: "قفازات بدون أصابع، دافئة وأنيقة.", en: "Fingerless gloves — warm and elegant." }
      },
      
      {
        id: "gloves-pink",
        name: { ar: "قفازات كروشيه وردية", en: "Pink crochet gloves" },
        image: "assets/images/products/gloves/gloves3.jpg",
        price: 1800,
        description: { ar: "قفازات بدون أصابع، دافئة وأنيقة.", en: "Fingerless gloves — warm and elegant." }
      },
      {
        id: "gloves-pink",
        name: { ar: "قفازات كروشيه وردية", en: "Pink crochet gloves" },
        image: "assets/images/products/gloves/gloves4.jpg",
        price: 1800,
        description: { ar: "قفازات بدون أصابع، دافئة وأنيقة.", en: "Fingerless gloves — warm and elegant." }
      },
    ]
  }
];

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

/* ============================================================
   تحميل البيانات من Supabase (جدول store_data، الصف رقم 1)
   - إذا نجح التحميل: تُستبدل القوائم أعلاه بما حفظته لوحة الإدارة
   - إذا فشل: يعرض الموقع القائمة الافتراضية أعلاه
   STORE_STATE.source: "remote" | "empty" | "unconfigured" | "error"
   ============================================================ */
const STORE_STATE = { source: "unconfigured", error: null };

function supabaseConfigured() {
  return typeof SUPABASE_CONFIG !== "undefined" &&
    SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey &&
    !SUPABASE_CONFIG.url.includes("YOUR_") && !SUPABASE_CONFIG.anonKey.includes("YOUR_");
}

function ensureUniqueProductIds() {
  const used = new Set();
  CATEGORIES.forEach(category => {
    (category.models || []).forEach((model, index) => {
      const baseId = model.id || `product-${index + 1}`;
      let uniqueId = baseId;
      let suffix = 2;
      while (used.has(uniqueId)) uniqueId = `${baseId}-${suffix++}`;
      model.id = uniqueId;
      used.add(uniqueId);
    });
  });
}

async function loadStoreData() {
  ensureUniqueProductIds();
  if (!supabaseConfigured()) return;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(
      `${SUPABASE_CONFIG.url}/rest/v1/store_data?id=eq.1&select=data`,
      { headers: { apikey: SUPABASE_CONFIG.anonKey }, cache: "no-store", signal: controller.signal }
    );
    if (!response.ok) throw new Error(`Supabase responded with HTTP ${response.status}`);
    const rows = await response.json();
    const saved = rows[0] && rows[0].data;
    if (saved && Array.isArray(saved.categories)) {
      CATEGORIES.splice(0, CATEGORIES.length, ...saved.categories);
      if (typeof saved.whatsappNumber === "string" && saved.whatsappNumber) {
        STORE_SETTINGS.whatsappNumber = saved.whatsappNumber;
      }
      STORE_STATE.source = "remote";
    } else {
      STORE_STATE.source = "empty";
    }
  } catch (error) {
    console.error("Could not load store data from Supabase.", error);
    STORE_STATE.source = "error";
    STORE_STATE.error = error;
  } finally {
    clearTimeout(timer);
  }
  ensureUniqueProductIds();
}

const STORE_READY = loadStoreData();

/* -----------------------------------------------------------
   الولايات + أسعار التوصيل (أسعار تجريبية — عدّليها!)
   h = توصيل للمنزل | o = توصيل للمكتب
   ----------------------------------------------------------- */
const WILAYAS = [
  { c: 1,  ar: "أدرار",          en: "Adrar",             h: 1400, o: 900  },
  { c: 2,  ar: "الشلف",          en: "Chlef",             h: 750,  o: 500  },
  { c: 3,  ar: "الأغواط",        en: "Laghouat",          h: 950,  o: 650  },
  { c: 4,  ar: "أم البواق",      en: "Oum El Bouaghi",    h: 700,  o: 500  },
  { c: 5,  ar: "باتنة",          en: "Batna",             h: 700,  o: 500  },
  { c: 6,  ar: "بجاية",          en: "Béjaïa",            h: 700,  o: 500  },
  { c: 7,  ar: "بسكرة",          en: "Biskra",            h: 850,  o: 600  },
  { c: 8,  ar: "بشار",           en: "Béchar",            h: 1200, o: 800  },
  { c: 9,  ar: "البليدة",        en: "Blida",             h: 600,  o: 450  },
  { c: 10, ar: "البويرة",        en: "Bouira",            h: 650,  o: 500  },
  { c: 11, ar: "تمنراست",        en: "Tamanrasset",       h: 1600, o: 1100 },
  { c: 12, ar: "تبسة",           en: "Tébessa",           h: 800,  o: 550  },
  { c: 13, ar: "تلمسان",         en: "Tlemcen",           h: 850,  o: 600  },
  { c: 14, ar: "تيارت",          en: "Tiaret",            h: 800,  o: 550  },
  { c: 15, ar: "تيزي وزو",       en: "Tizi Ouzou",        h: 650,  o: 500  },
  { c: 16, ar: "الجزائر",        en: "Alger",             h: 550,  o: 400  },
  { c: 17, ar: "الجلفة",         en: "Djelfa",            h: 900,  o: 650  },
  { c: 18, ar: "جيجل",           en: "Jijel",             h: 700,  o: 500  },
  { c: 19, ar: "سطيف",           en: "Sétif",             h: 650,  o: 500  },
  { c: 20, ar: "سعيدة",          en: "Saïda",             h: 850,  o: 600  },
  { c: 21, ar: "سكيكدة",         en: "Skikda",            h: 700,  o: 500  },
  { c: 22, ar: "سيدي بلعباس",    en: "Sidi Bel Abbès",    h: 850,  o: 600  },
  { c: 23, ar: "عنابة",          en: "Annaba",            h: 700,  o: 500  },
  { c: 24, ar: "قالمة",          en: "Guelma",            h: 700,  o: 500  },
  { c: 25, ar: "قسنطينة",        en: "Constantine",       h: 400,  o: 300  },
  { c: 26, ar: "المدية",         en: "Médéa",             h: 700,  o: 500  },
  { c: 27, ar: "مستغانم",        en: "Mostaganem",        h: 800,  o: 550  },
  { c: 28, ar: "المسيلة",        en: "M'Sila",            h: 800,  o: 550  },
  { c: 29, ar: "معسكر",          en: "Mascara",           h: 850,  o: 600  },
  { c: 30, ar: "ورقلة",          en: "Ouargla",           h: 1000, o: 700  },
  { c: 31, ar: "وهران",          en: "Oran",              h: 750,  o: 550  },
  { c: 32, ar: "البيض",          en: "El Bayadh",         h: 1100, o: 750  },
  { c: 33, ar: "إليزي",          en: "Illizi",            h: 1600, o: 1100 },
  { c: 34, ar: "برج بوعريريج",   en: "Bordj Bou Arréridj",h: 700,  o: 500  },
  { c: 35, ar: "بومرداس",        en: "Boumerdès",         h: 600,  o: 450  },
  { c: 36, ar: "الطارف",         en: "El Tarf",           h: 750,  o: 550  },
  { c: 37, ar: "تندوف",          en: "Tindouf",           h: 1500, o: 1000 },
  { c: 38, ar: "تيسمسيلت",       en: "Tissemsilt",        h: 850,  o: 600  },
  { c: 39, ar: "الوادي",         en: "El Oued",           h: 950,  o: 650  },
  { c: 40, ar: "خنشلة",          en: "Khenchela",         h: 800,  o: 550  },
  { c: 41, ar: "سوق أهراس",      en: "Souk Ahras",        h: 750,  o: 550  },
  { c: 42, ar: "تيبازة",         en: "Tipaza",            h: 600,  o: 450  },
  { c: 43, ar: "ميلة",           en: "Mila",              h: 700,  o: 500  },
  { c: 44, ar: "عين الدفلى",     en: "Aïn Defla",         h: 750,  o: 500  },
  { c: 45, ar: "النعامة",        en: "Naâma",             h: 1100, o: 750  },
  { c: 46, ar: "عين تموشنت",     en: "Aïn Témouchent",    h: 850,  o: 600  },
  { c: 47, ar: "غرداية",         en: "Ghardaïa",          h: 950,  o: 650  },
  { c: 48, ar: "غليزان",         en: "Relizane",          h: 800,  o: 550  },
  { c: 49, ar: "تيميمون",        en: "Timimoun",          h: 1400, o: 950  },
  { c: 50, ar: "برج باجي مختار", en: "Bordj Badji Mokhtar",h: 1600, o: 1100 },
  { c: 51, ar: "أولاد جلال",     en: "Ouled Djellal",     h: 900,  o: 650  },
  { c: 52, ar: "بني عباس",       en: "Béni Abbès",        h: 1300, o: 900  },
  { c: 53, ar: "عين صالح",       en: "In Salah",          h: 1500, o: 1000 },
  { c: 54, ar: "عين قزام",       en: "In Guezzam",        h: 1600, o: 1100 },
  { c: 55, ar: "تقرت",           en: "Touggourt",         h: 950,  o: 650  },
  { c: 56, ar: "جانت",           en: "Djanet",            h: 1600, o: 1100 },
  { c: 57, ar: "المغير",         en: "El M'Ghair",        h: 950,  o: 650  },
  { c: 58, ar: "المنيعة",        en: "El Meniaa",         h: 1100, o: 750  }
];
