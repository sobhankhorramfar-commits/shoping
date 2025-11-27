// Brand Magazine API Service

export interface BrandStory {
  title: string;
  subtitle: string;
  content: string;
  foundedYear: number;
  founder: string;
  mission: string;
}

export interface BrandImage {
  id: string;
  url: string;
  alt: string;
  caption?: string;
  category: "hero" | "lookbook" | "editorial";
}

export interface TimelineEvent {
  id: string;
  year: number;
  title: string;
  description: string;
  image?: string;
}

export interface CuratedProduct {
  id: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  reason: string; // چرا این محصول انتخاب شده
}

export interface BrandMagazine {
  slug: string;
  name: string;
  logo: string;
  heroImage: string;
  story: BrandStory;
  editorPicks: CuratedProduct[];
  lookbook: BrandImage[];
  timeline: TimelineEvent[];
  relatedProducts: CuratedProduct[];
  tagline: string;
  socialLinks?: {
    instagram?: string;
    website?: string;
    twitter?: string;
  };
}

// Mock Brands
export const MOCK_BRANDS: Record<string, BrandMagazine> = {
  "luxury-cosmetics": {
    slug: "luxury-cosmetics",
    name: "لاکچری کازمتیکس",
    logo: "https://via.placeholder.com/200x100?text=Luxury+Cosmetics",
    heroImage: "https://via.placeholder.com/1200x600?text=Luxury+Hero",
    story: {
      title: "داستان لاکچری کازمتیکس",
      subtitle: "زیبایی از طریق طبیعت و علم",
      content:
        "لاکچری کازمتیکس در سال ۱۹۹۵ با تصمیم یک زیبایی‌شناس فرانسوی تأسیس شد که می‌خواست محصولات زیبایی را بدون مواد شیمیایی مضر بسازد. امروز ما در ۵۰ کشور فعال هستیم و میلیون‌ها زن را خوشحال کردیم.",
      foundedYear: 1995,
      founder: "مارتین دوپون",
      mission: "زیبایی طبیعی برای همه",
    },
    editorPicks: [
      {
        id: "pick_001",
        productId: "prod_001",
        name: "رژ لب کلاسیک",
        image: "https://via.placeholder.com/300x400?text=Lipstick",
        price: 250000,
        reason: "رنگ کلاسیک و جاودانی که هر زنی دوست دارد",
      },
      {
        id: "pick_002",
        productId: "prod_002",
        name: "سایه چشم لوکس",
        image: "https://via.placeholder.com/300x400?text=Eyeshadow",
        price: 180000,
        reason: "درخشندگی طبیعی و ماندگار برای تمام مناسبت‌ها",
      },
      {
        id: "pick_003",
        productId: "prod_003",
        name: "کریم شب ارگانیک",
        image: "https://via.placeholder.com/300x400?text=Night+Cream",
        price: 350000,
        reason: "بازسازی پوست در شب با اجزای طبیعی",
      },
    ],
    lookbook: [
      {
        id: "look_001",
        url: "https://via.placeholder.com/500x600?text=Lookbook+1",
        alt: "مدل با آرایش شب",
        caption: "آرایش شب برای مناسبت‌های خاص",
        category: "lookbook",
      },
      {
        id: "look_002",
        url: "https://via.placeholder.com/500x600?text=Lookbook+2",
        alt: "مدل با آرایش روز",
        caption: "آرایش روز برای کار و مدرسه",
        category: "lookbook",
      },
      {
        id: "look_003",
        url: "https://via.placeholder.com/500x600?text=Lookbook+3",
        alt: "مدل با آرایش عروس",
        caption: "آرایش عروس برای روز خاص",
        category: "lookbook",
      },
      {
        id: "look_004",
        url: "https://via.placeholder.com/500x600?text=Lookbook+4",
        alt: "مدل با آرایش رنگی",
        caption: "آرایش رنگی و جسورانه",
        category: "lookbook",
      },
    ],
    timeline: [
      {
        id: "time_001",
        year: 1995,
        title: "تأسیس برند",
        description: "آغاز سفر لاکچری کازمتیکس در پاریس",
      },
      {
        id: "time_002",
        year: 2005,
        title: "توسعهٔ بین‌المللی",
        description: "ورود به بازارهای اروپایی و آسیایی",
      },
      {
        id: "time_003",
        year: 2015,
        title: "محصولات ارگانیک",
        description: "راه‌اندازی خط محصولات ۱۰۰٪ ارگانیک",
      },
      {
        id: "time_004",
        year: 2023,
        title: "رهبری صنعت",
        description: "تبدیل شدن به برند شماره یک در زیبایی طبیعی",
      },
    ],
    relatedProducts: [
      {
        id: "rel_001",
        productId: "prod_004",
        name: "هایلایتر درخشان",
        image: "https://via.placeholder.com/300x400?text=Highlighter",
        price: 200000,
        reason: "محصول پرفروش",
      },
      {
        id: "rel_002",
        productId: "prod_005",
        name: "پنسل چشم",
        image: "https://via.placeholder.com/300x400?text=Eyeliner",
        price: 150000,
        reason: "محصول پرفروش",
      },
    ],
    tagline: "زیبایی طبیعی، خودی‌ت واقعی",
    socialLinks: {
      instagram: "https://instagram.com/luxurycosmetics",
      website: "https://luxurycosmetics.com",
      twitter: "https://twitter.com/luxurycosmetics",
    },
  },
  "skincare-revolution": {
    slug: "skincare-revolution",
    name: "انقلاب مراقبت پوست",
    logo: "https://via.placeholder.com/200x100?text=Skincare+Revolution",
    heroImage: "https://via.placeholder.com/1200x600?text=Skincare+Hero",
    story: {
      title: "انقلاب در مراقبت پوست",
      subtitle: "علم و طبیعت در هم‌آغوشی",
      content:
        "انقلاب مراقبت پوست با هدف تغییر روش مراقبت از پوست تأسیس شد. ما بر اساس آخرین تحقیقات علمی محصولات می‌سازیم که برای تمام انواع پوست مناسب هستند.",
      foundedYear: 2010,
      founder: "دکتر سارا جانسون",
      mission: "پوست سالم برای همه",
    },
    editorPicks: [
      {
        id: "pick_001",
        productId: "prod_006",
        name: "سرم ویتامین C",
        image: "https://via.placeholder.com/300x400?text=Vitamin+C+Serum",
        price: 280000,
        reason: "روشن‌کننده و ضد پیری قدرتمند",
      },
      {
        id: "pick_002",
        productId: "prod_007",
        name: "ماسک صورت",
        image: "https://via.placeholder.com/300x400?text=Face+Mask",
        price: 120000,
        reason: "تمیزکننده عمیق و مرطوب‌کننده",
      },
      {
        id: "pick_003",
        productId: "prod_008",
        name: "کرم روز SPF50",
        image: "https://via.placeholder.com/300x400?text=Day+Cream",
        price: 220000,
        reason: "محافظت کامل از آفتاب و مرطوبی",
      },
    ],
    lookbook: [
      {
        id: "look_001",
        url: "https://via.placeholder.com/500x600?text=Skincare+1",
        alt: "روتین صبحانهٔ مراقبت پوست",
        caption: "روتین صبحانهٔ ۵ مرحله‌ای",
        category: "lookbook",
      },
      {
        id: "look_002",
        url: "https://via.placeholder.com/500x600?text=Skincare+2",
        alt: "روتین شبانهٔ مراقبت پوست",
        caption: "روتین شبانهٔ ۷ مرحله‌ای",
        category: "lookbook",
      },
      {
        id: "look_003",
        url: "https://via.placeholder.com/500x600?text=Skincare+3",
        alt: "درمان پوست حساس",
        caption: "راه‌حل برای پوست حساس",
        category: "lookbook",
      },
    ],
    timeline: [
      {
        id: "time_001",
        year: 2010,
        title: "تأسیس",
        description: "شروع تحقیق و توسعهٔ محصولات",
      },
      {
        id: "time_002",
        year: 2015,
        title: "اولین محصول",
        description: "عرضهٔ سرم ویتامین C انقلابی",
      },
      {
        id: "time_003",
        year: 2020,
        title: "تایید بالینی",
        description: "تایید تمام محصولات توسط متخصصان",
      },
    ],
    relatedProducts: [
      {
        id: "rel_001",
        productId: "prod_009",
        name: "تونر صورت",
        image: "https://via.placeholder.com/300x400?text=Toner",
        price: 180000,
        reason: "محصول پرفروش",
      },
    ],
    tagline: "پوست سالم، زندگی بهتر",
  },
  "fragrance-dreams": {
    slug: "fragrance-dreams",
    name: "رویای عطر",
    logo: "https://via.placeholder.com/200x100?text=Fragrance+Dreams",
    heroImage: "https://via.placeholder.com/1200x600?text=Fragrance+Hero",
    story: {
      title: "رویای عطر",
      subtitle: "هر عطر، یک داستان",
      content:
        "رویای عطر برای آن‌هایی است که می‌خواهند خود را از طریق عطر بیان کنند. هر عطر ما یک داستان منحصر به فرد دارد که از طریق ترکیب‌های خاص بیان می‌شود.",
      foundedYear: 2005,
      founder: "پیر برنار",
      mission: "عطر برای هر روح",
    },
    editorPicks: [
      {
        id: "pick_001",
        productId: "prod_010",
        name: "عطر شب رویایی",
        image: "https://via.placeholder.com/300x400?text=Night+Dream",
        price: 450000,
        reason: "عطر لوکس برای شب‌های خاص",
      },
      {
        id: "pick_002",
        productId: "prod_011",
        name: "عطر روز آفتابی",
        image: "https://via.placeholder.com/300x400?text=Sunny+Day",
        price: 380000,
        reason: "عطر تازه برای روزهای عادی",
      },
      {
        id: "pick_003",
        productId: "prod_012",
        name: "عطر بهار",
        image: "https://via.placeholder.com/300x400?text=Spring",
        price: 420000,
        reason: "عطر فصلی برای بهار",
      },
    ],
    lookbook: [
      {
        id: "look_001",
        url: "https://via.placeholder.com/500x600?text=Fragrance+1",
        alt: "مجموعهٔ عطرهای شب",
        caption: "مجموعهٔ عطرهای شب",
        category: "lookbook",
      },
      {
        id: "look_002",
        url: "https://via.placeholder.com/500x600?text=Fragrance+2",
        alt: "مجموعهٔ عطرهای روز",
        caption: "مجموعهٔ عطرهای روز",
        category: "lookbook",
      },
    ],
    timeline: [
      {
        id: "time_001",
        year: 2005,
        title: "تأسیس",
        description: "آغاز ساخت عطرهای منحصر به فرد",
      },
      {
        id: "time_002",
        year: 2012,
        title: "جایزهٔ بین‌المللی",
        description: "دریافت جایزهٔ بهترین عطر",
      },
    ],
    relatedProducts: [
      {
        id: "rel_001",
        productId: "prod_013",
        name: "عطر میانی",
        image: "https://via.placeholder.com/300x400?text=Middle+Fragrance",
        price: 350000,
        reason: "محصول پرفروش",
      },
    ],
    tagline: "هر عطر، یک داستان",
  },
};

// Get brand magazine
export const getBrandMagazine = async (
  slug: string
): Promise<BrandMagazine | null> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return MOCK_BRANDS[slug] || null;
};

// Get all brands
export const getAllBrands = async (): Promise<BrandMagazine[]> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return Object.values(MOCK_BRANDS);
};
