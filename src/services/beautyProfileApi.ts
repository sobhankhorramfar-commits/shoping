// Beauty Profile API Service

export interface BeautyProfile {
  userId: string;
  skinType: string; // "oily" | "dry" | "combination" | "normal"
  skinTone: string; // "fair" | "light" | "medium" | "tan" | "deep"
  hairColor: string; // "black" | "brown" | "blonde" | "red" | "gray"
  sensitivities: string[]; // ["sensitive", "reactive", "rosacea", ...]
  preferredBrands: string[];
  budgetRange: string; // "budget" | "mid" | "premium"
  preferredCategories: string[]; // ["skincare", "makeup", "haircare", ...]
  newsletterOptIn: boolean;
  personalizedRecommendations: boolean;
  lastUpdated: string; // ISO date
}

export interface PersonalizedRecommendation {
  id: string;
  productId: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  reason: string; // چرا این محصول برای شما مناسب است
  matchScore: number; // 0-100
}

// Mock user profiles
const MOCK_PROFILES: Record<string, BeautyProfile> = {
  user_001: {
    userId: "user_001",
    skinType: "combination",
    skinTone: "medium",
    hairColor: "black",
    sensitivities: ["sensitive"],
    preferredBrands: ["MAC", "Dior", "Neutrogena"],
    budgetRange: "mid",
    preferredCategories: ["skincare", "makeup"],
    newsletterOptIn: true,
    personalizedRecommendations: true,
    lastUpdated: new Date().toISOString(),
  },
};

// Mock recommendations
const MOCK_RECOMMENDATIONS: Record<string, PersonalizedRecommendation[]> = {
  user_001: [
    {
      id: "rec_001",
      productId: "prod_001",
      name: "کرم روز ترطیب‌کننده",
      brand: "Neutrogena",
      image: "https://via.placeholder.com/200?text=Day+Cream",
      price: 250000,
      reason: "برای پوست مختلط و حساس شما مناسب است",
      matchScore: 95,
    },
    {
      id: "rec_002",
      productId: "prod_002",
      name: "سرم هیالورونیک",
      brand: "The Ordinary",
      image: "https://via.placeholder.com/200?text=Serum",
      price: 120000,
      reason: "ترطیب عمیق بدون سنگینی",
      matchScore: 92,
    },
    {
      id: "rec_003",
      productId: "prod_003",
      name: "فاونdetion متناسب",
      brand: "MAC",
      image: "https://via.placeholder.com/200?text=Foundation",
      price: 480000,
      reason: "رنگ و بافت برای پوست شما ایده‌آل است",
      matchScore: 88,
    },
  ],
};

// Get user beauty profile
export const getBeautyProfile = async (
  userId: string
): Promise<BeautyProfile | null> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  return MOCK_PROFILES[userId] || null;
};

// Update user beauty profile
export const updateBeautyProfile = async (
  userId: string,
  profile: Partial<BeautyProfile>
): Promise<BeautyProfile> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const updated: BeautyProfile = {
    ...(MOCK_PROFILES[userId] || {
      userId,
      skinType: "",
      skinTone: "",
      hairColor: "",
      sensitivities: [],
      preferredBrands: [],
      budgetRange: "",
      preferredCategories: [],
      newsletterOptIn: false,
      personalizedRecommendations: false,
      lastUpdated: new Date().toISOString(),
    }),
    ...profile,
    lastUpdated: new Date().toISOString(),
  };

  MOCK_PROFILES[userId] = updated;
  return updated;
};

// Get personalized recommendations
export const getPersonalizedRecommendations = async (
  userId: string
): Promise<PersonalizedRecommendation[]> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 400));

  return MOCK_RECOMMENDATIONS[userId] || [];
};

// Get profile templates/options
export const getProfileTemplates = async () => {
  await new Promise((resolve) => setTimeout(resolve, 200));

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
    skinTones: [
      { id: "fair", label: "روشن", hex: "#F5D5B8" },
      { id: "light", label: "روشن متوسط", hex: "#E8B8A0" },
      { id: "medium", label: "متوسط", hex: "#D4A574" },
      { id: "tan", label: "برنزه", hex: "#B8956A" },
      { id: "deep", label: "تیره", hex: "#8B6F47" },
    ],
    hairColors: [
      { id: "black", label: "سیاه", hex: "#1A1A1A" },
      { id: "brown", label: "قهوه‌ای", hex: "#654321" },
      { id: "blonde", label: "بلوند", hex: "#D4A574" },
      { id: "red", label: "قرمز", hex: "#C41E3A" },
      { id: "gray", label: "خاکستری", hex: "#A9A9A9" },
    ],
    sensitivities: [
      { id: "sensitive", label: "حساس", description: "سرخی و حساسیت" },
      { id: "reactive", label: "واکنش‌پذیر", description: "به محرک‌ها واکنش" },
      { id: "rosacea", label: "رزاسه", description: "قرمزی مزمن" },
      { id: "acne", label: "آکنه", description: "تمایل به جوش" },
      { id: "eczema", label: "اگزما", description: "خشکی و خارش" },
    ],
    budgetRanges: [
      { id: "budget", label: "اقتصادی", description: "تا 500 هزار تومان" },
      { id: "mid", label: "متوسط", description: "500 تا 1 میلیون تومان" },
      { id: "premium", label: "پریمیوم", description: "بیش از 1 میلیون تومان" },
    ],
    categories: [
      { id: "skincare", label: "مراقبت پوست" },
      { id: "makeup", label: "آرایش" },
      { id: "haircare", label: "مراقبت مو" },
      { id: "fragrance", label: "عطر" },
      { id: "tools", label: "ابزار" },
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

// Create default profile for new user
export const createDefaultProfile = async (
  userId: string
): Promise<BeautyProfile> => {
  const defaultProfile: BeautyProfile = {
    userId,
    skinType: "",
    skinTone: "",
    hairColor: "",
    sensitivities: [],
    preferredBrands: [],
    budgetRange: "",
    preferredCategories: [],
    newsletterOptIn: false,
    personalizedRecommendations: false,
    lastUpdated: new Date().toISOString(),
  };

  MOCK_PROFILES[userId] = defaultProfile;
  return defaultProfile;
};
