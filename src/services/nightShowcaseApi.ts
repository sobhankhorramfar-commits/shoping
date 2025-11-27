// Night Showcase API Service

export interface NightShowcaseProduct {
  id: string;
  productId: string;
  name: string;
  image: string;
  description: string;
  price: number;
  discount?: number;
  featured: boolean;
}

export interface NightShowcaseConfig {
  enabled: boolean;
  activeFrom: string; // HH:mm format (e.g., "20:00")
  activeTo: string; // HH:mm format (e.g., "06:00")
  autoEnableByTime: boolean;
  curatedProducts: NightShowcaseProduct[];
  tagline: string;
  description: string;
}

// Mock Night Showcase Config
export const MOCK_NIGHT_CONFIG: NightShowcaseConfig = {
  enabled: false,
  activeFrom: "20:00",
  activeTo: "06:00",
  autoEnableByTime: true,
  tagline: "✨ شب خاص، خریدی خاص ✨",
  description: "تجربهٔ خریدی متفاوت در شب با محصولات منتخب و تخفیف‌های ویژه",
  curatedProducts: [
    {
      id: "night_prod_001",
      productId: "prod_001",
      name: "رژ لب کلاسیک قرمز",
      image: "https://via.placeholder.com/400x500?text=Night+Lipstick",
      description: "رژ لب جاودانی برای شب‌های خاص",
      price: 250000,
      discount: 15,
      featured: true,
    },
    {
      id: "night_prod_002",
      productId: "prod_002",
      name: "سایه چشم درخشان",
      image: "https://via.placeholder.com/400x500?text=Night+Eyeshadow",
      description: "سایهٔ چشم با درخشندگی شبانه",
      price: 180000,
      discount: 20,
      featured: true,
    },
    {
      id: "night_prod_003",
      productId: "prod_003",
      name: "هایلایتر درخشان",
      image: "https://via.placeholder.com/400x500?text=Night+Highlighter",
      description: "هایلایتر برای درخشندگی شب",
      price: 200000,
      discount: 10,
      featured: false,
    },
    {
      id: "night_prod_004",
      productId: "prod_004",
      name: "کرم شب لوکس",
      image: "https://via.placeholder.com/400x500?text=Night+Cream",
      description: "کرم شب برای بازسازی پوست",
      price: 350000,
      discount: 25,
      featured: false,
    },
  ],
};

// Get night showcase config
export const getNightShowcaseConfig = async (): Promise<NightShowcaseConfig> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return MOCK_NIGHT_CONFIG;
};

// Check if night mode should be active by time
export const isNightModeActiveByTime = (): boolean => {
  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(
    now.getMinutes()
  ).padStart(2, "0")}`;

  const { activeFrom, activeTo } = MOCK_NIGHT_CONFIG;

  // If activeTo is earlier than activeFrom (e.g., 20:00 to 06:00)
  if (activeTo < activeFrom) {
    return currentTime >= activeFrom || currentTime < activeTo;
  }

  // Normal case
  return currentTime >= activeFrom && currentTime < activeTo;
};

// Get featured product for hero spotlight
export const getFeaturedNightProduct = async (): Promise<NightShowcaseProduct | null> => {
  await new Promise((resolve) => setTimeout(resolve, 150));
  const featured = MOCK_NIGHT_CONFIG.curatedProducts.find((p) => p.featured);
  return featured || null;
};

// Get all curated products
export const getCuratedNightProducts = async (): Promise<NightShowcaseProduct[]> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return MOCK_NIGHT_CONFIG.curatedProducts;
};

// Update night mode preference (persisted in localStorage)
export const setNightModePreference = (enabled: boolean): void => {
  localStorage.setItem("nightShowcaseEnabled", JSON.stringify(enabled));
};

// Get night mode preference
export const getNightModePreference = (): boolean => {
  const stored = localStorage.getItem("nightShowcaseEnabled");
  if (stored !== null) {
    return JSON.parse(stored);
  }
  // Default to auto-enable by time
  return isNightModeActiveByTime();
};

// Check if user prefers reduced motion
export const prefersReducedMotion = (): boolean => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};
