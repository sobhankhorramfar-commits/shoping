// Mock API for Beauty Consultant

export interface ConsultantInputs {
  skinType: string;
  sensitivities: string[];
  stylePreference: string;
  budgetRange: string;
  favBrands: string[];
}

export interface RecommendedProduct {
  id: string;
  name: string;
  brand: string;
  category: string;
  image: string;
  price: number;
  rationale: string;
  buyLink: string;
  score: number;
}

export interface ConsultantResult {
  recommendations: RecommendedProduct[];
  summary: string;
}

// Mock Product Database
const MOCK_PRODUCTS: Record<string, RecommendedProduct[]> = {
  oily_natural_budget: [
    {
      id: "prod_001",
      name: "کلینزر ژل صورت",
      brand: "Neutrogena",
      category: "پاک‌کننده",
      image: "https://via.placeholder.com/200?text=Cleanser",
      price: 180000,
      rationale: "برای پوست چرب مناسب است و بدون روغن",
      buyLink: "/product/001",
      score: 95,
    },
    {
      id: "prod_002",
      name: "تونر تنظیم‌کننده",
      brand: "The Ordinary",
      category: "تونر",
      image: "https://via.placeholder.com/200?text=Toner",
      price: 120000,
      rationale: "کنترل چربی و تنظیم pH طبیعی",
      buyLink: "/product/002",
      score: 90,
    },
    {
      id: "prod_003",
      name: "کرم روز سبک",
      brand: "Bioderma",
      category: "مرطوب‌کننده",
      image: "https://via.placeholder.com/200?text=Moisturizer",
      price: 250000,
      rationale: "ترطیب بدون سنگینی برای پوست چرب",
      buyLink: "/product/003",
      score: 88,
    },
  ],
  dry_glam_premium: [
    {
      id: "prod_004",
      name: "سرم هیالورونیک اسید",
      brand: "Dior",
      category: "سرم",
      image: "https://via.placeholder.com/200?text=Serum",
      price: 850000,
      rationale: "ترطیب عمیق و درخشندگی برای پوست خشک",
      buyLink: "/product/004",
      score: 98,
    },
    {
      id: "prod_005",
      name: "کرم شب غنی",
      brand: "Chanel",
      category: "کرم شب",
      image: "https://via.placeholder.com/200?text=Night+Cream",
      price: 950000,
      rationale: "بازسازی و ترطیب شبانه برای پوست خشک",
      buyLink: "/product/005",
      score: 96,
    },
    {
      id: "prod_006",
      name: "ماسک ترطیب‌کننده",
      brand: "La Roche-Posay",
      category: "ماسک",
      image: "https://via.placeholder.com/200?text=Mask",
      price: 320000,
      rationale: "درمان شدید خشکی و آرام‌بخشی",
      buyLink: "/product/006",
      score: 92,
    },
  ],
  combination_party_mid: [
    {
      id: "prod_007",
      name: "پرایمر درخشان",
      brand: "MAC",
      category: "پرایمر",
      image: "https://via.placeholder.com/200?text=Primer",
      price: 480000,
      rationale: "پایه‌ای مناسب برای آرایش مجلسی",
      buyLink: "/product/007",
      score: 94,
    },
    {
      id: "prod_008",
      name: "فاونdetion درخشان",
      brand: "Fenty Beauty",
      category: "فاونdetion",
      image: "https://via.placeholder.com/200?text=Foundation",
      price: 520000,
      rationale: "پوشش طولانی‌مدت و درخشندگی برای مجالس",
      buyLink: "/product/008",
      score: 93,
    },
    {
      id: "prod_009",
      name: "هایلایتر درخشان",
      brand: "Benefit",
      category: "هایلایتر",
      image: "https://via.placeholder.com/200?text=Highlighter",
      price: 380000,
      rationale: "درخشندگی طبیعی و جذاب برای صورت",
      buyLink: "/product/009",
      score: 91,
    },
  ],
  sensitive_natural_budget: [
    {
      id: "prod_010",
      name: "پاک‌کننده آرام‌بخش",
      brand: "Bioderma",
      category: "پاک‌کننده",
      image: "https://via.placeholder.com/200?text=Gentle+Cleanser",
      price: 200000,
      rationale: "بدون محرک برای پوست حساس",
      buyLink: "/product/010",
      score: 96,
    },
    {
      id: "prod_011",
      name: "کرم آرام‌بخش",
      brand: "Neutrogena",
      category: "مرطوب‌کننده",
      image: "https://via.placeholder.com/200?text=Soothing+Cream",
      price: 220000,
      rationale: "تهدئه و حفاظت برای پوست حساس",
      buyLink: "/product/011",
      score: 94,
    },
    {
      id: "prod_012",
      name: "ماسک آرام‌بخش",
      brand: "La Roche-Posay",
      category: "ماسک",
      image: "https://via.placeholder.com/200?text=Calming+Mask",
      price: 280000,
      rationale: "درمان التهاب و آرام‌بخشی",
      buyLink: "/product/012",
      score: 93,
    },
  ],
};

// Mock API function
export const submitBeautyConsultant = async (
  inputs: ConsultantInputs
): Promise<ConsultantResult> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Determine recommendation key based on inputs
  let key = "oily_natural_budget"; // default

  if (inputs.skinType === "dry") {
    if (inputs.stylePreference === "glam") {
      if (inputs.budgetRange === "premium") {
        key = "dry_glam_premium";
      }
    }
  } else if (inputs.skinType === "combination") {
    if (inputs.stylePreference === "party") {
      if (inputs.budgetRange === "mid") {
        key = "combination_party_mid";
      }
    }
  } else if (inputs.sensitivities.includes("sensitive")) {
    if (inputs.stylePreference === "natural") {
      if (inputs.budgetRange === "budget") {
        key = "sensitive_natural_budget";
      }
    }
  }

  const recommendations = MOCK_PRODUCTS[key] || MOCK_PRODUCTS.oily_natural_budget;

  return {
    recommendations: recommendations.sort((a, b) => b.score - a.score),
    summary: `بر اساس پوست ${inputs.skinType} و سبک ${inputs.stylePreference} شما، این محصولات بهترین انتخاب هستند.`,
  };
};

// Get predefined templates
export const getConsultantTemplates = async () => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    skinTypes: [
      { id: "oily", label: "چرب", description: "براق و دارای منافذ بزرگ" },
      { id: "dry", label: "خشک", description: "کشش و احساس سفتی" },
      {
        id: "combination",
        label: "مختلط",
        description: "چرب در T-zone، خشک در سایر نقاط",
      },
      { id: "normal", label: "نرمال", description: "متوازن و سالم" },
    ],
    sensitivities: [
      { id: "sensitive", label: "حساس", description: "سرخی و حساسیت" },
      { id: "reactive", label: "واکنش‌پذیر", description: "به محرک‌ها واکنش" },
      { id: "rosacea", label: "رزاسه", description: "قرمزی مزمن" },
      { id: "none", label: "بدون حساسیت", description: "پوست نرمال" },
    ],
    stylePreferences: [
      { id: "natural", label: "طبیعی", description: "آرایش کم و طبیعی" },
      { id: "glam", label: "جادو", description: "درخشندگی و جلوه" },
      { id: "party", label: "مجلسی", description: "آرایش شب و مجالس" },
      { id: "minimal", label: "مینیمال", description: "کم‌ترین آرایش" },
    ],
    budgetRanges: [
      { id: "budget", label: "اقتصادی", description: "تا 500 هزار تومان" },
      { id: "mid", label: "متوسط", description: "500 تا 1 میلیون تومان" },
      { id: "premium", label: "پریمیوم", description: "بیش از 1 میلیون تومان" },
    ],
    brands: [
      "Dior",
      "Chanel",
      "MAC",
      "Fenty Beauty",
      "Maybelline",
      "Neutrogena",
      "The Ordinary",
      "La Roche-Posay",
      "Bioderma",
      "Benefit",
    ],
  };
};
