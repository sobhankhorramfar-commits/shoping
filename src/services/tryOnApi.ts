// Virtual Try-On API Service

export interface TryOnModel {
  id: string;
  skinToneLabel: string;
  skinToneValue: string; // "fair" | "light" | "medium" | "tan" | "deep"
  thumbnail: string;
  baseImagePath: string;
  description: string;
}

export interface TryOnColor {
  id: string;
  name: string;
  hex: string;
  rgb: { r: number; g: number; b: number };
  description: string;
}

export interface TryOnLighting {
  id: string;
  label: string;
  description: string;
}

export interface TryOnSnapshot {
  id: string;
  userId: string;
  productId: string;
  modelId: string;
  colorId: string;
  lightingId: string;
  imageData: string; // base64
  createdAt: string;
}

// Mock Models - نمونه‌های مختلف پوست
export const MOCK_MODELS: TryOnModel[] = [
  {
    id: "model_fair",
    skinToneLabel: "روشن",
    skinToneValue: "fair",
    thumbnail: "https://via.placeholder.com/100?text=Fair",
    baseImagePath: "https://via.placeholder.com/400x500?text=Fair+Model",
    description: "پوست روشن",
  },
  {
    id: "model_light",
    skinToneLabel: "روشن متوسط",
    skinToneValue: "light",
    thumbnail: "https://via.placeholder.com/100?text=Light",
    baseImagePath: "https://via.placeholder.com/400x500?text=Light+Model",
    description: "پوست روشن متوسط",
  },
  {
    id: "model_medium",
    skinToneLabel: "متوسط",
    skinToneValue: "medium",
    thumbnail: "https://via.placeholder.com/100?text=Medium",
    baseImagePath: "https://via.placeholder.com/400x500?text=Medium+Model",
    description: "پوست متوسط",
  },
  {
    id: "model_tan",
    skinToneLabel: "برنزه",
    skinToneValue: "tan",
    thumbnail: "https://via.placeholder.com/100?text=Tan",
    baseImagePath: "https://via.placeholder.com/400x500?text=Tan+Model",
    description: "پوست برنزه",
  },
  {
    id: "model_deep",
    skinToneLabel: "تیره",
    skinToneValue: "deep",
    thumbnail: "https://via.placeholder.com/100?text=Deep",
    baseImagePath: "https://via.placeholder.com/400x500?text=Deep+Model",
    description: "پوست تیره",
  },
];

// Mock Colors - رنگ‌های نمونه برای لب
export const MOCK_COLORS: TryOnColor[] = [
  {
    id: "color_red",
    name: "قرمز کلاسیک",
    hex: "#C41E3A",
    rgb: { r: 196, g: 30, b: 58 },
    description: "قرمز کلاسیک و جاودانی",
  },
  {
    id: "color_pink",
    name: "صورتی روشن",
    hex: "#FF69B4",
    rgb: { r: 255, g: 105, b: 180 },
    description: "صورتی روشن و شاداب",
  },
  {
    id: "color_nude",
    name: "نود طبیعی",
    hex: "#D4A574",
    rgb: { r: 212, g: 165, b: 116 },
    description: "نود طبیعی و ظریف",
  },
  {
    id: "color_berry",
    name: "بری تیره",
    hex: "#8B3A62",
    rgb: { r: 139, g: 58, b: 98 },
    description: "بری تیره و جذاب",
  },
  {
    id: "color_coral",
    name: "مرجانی",
    hex: "#FF7F50",
    rgb: { r: 255, g: 127, b: 80 },
    description: "مرجانی گرم و دوستانه",
  },
  {
    id: "color_mauve",
    name: "موو بنفش",
    hex: "#9370DB",
    rgb: { r: 147, g: 112, b: 219 },
    description: "موو بنفش و شیک",
  },
];

// Mock Lighting
export const MOCK_LIGHTING: TryOnLighting[] = [
  {
    id: "light_day",
    label: "روز",
    description: "نور روز طبیعی",
  },
  {
    id: "light_studio",
    label: "استودیو",
    description: "نور استودیو پروفشنال",
  },
  {
    id: "light_night",
    label: "شب",
    description: "نور شب و مجالس",
  },
];

// Get all try-on models
export const getTryOnModels = async (): Promise<TryOnModel[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return MOCK_MODELS;
};

// Get colors for a product
export const getTryOnColors = async (
  productType: string = "lip"
): Promise<TryOnColor[]> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  // در واقعیت، رنگ‌ها بر اساس نوع محصول متفاوت خواهند بود
  return MOCK_COLORS;
};

// Get lighting options
export const getTryOnLighting = async (): Promise<TryOnLighting[]> => {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return MOCK_LIGHTING;
};

// Save try-on snapshot
export const saveTryOnSnapshot = async (
  snapshot: Omit<TryOnSnapshot, "id" | "createdAt">
): Promise<TryOnSnapshot> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    ...snapshot,
    id: `snapshot_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
};

// Get user's saved snapshots
export const getUserSnapshots = async (
  userId: string
): Promise<TryOnSnapshot[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  // Mock data - در واقعیت از server بگیرید
  return [];
};

// Utility: Convert RGB to HSL for color adjustments
export const rgbToHsl = (
  r: number,
  g: number,
  b: number
): { h: number; s: number; l: number } => {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return { h, s, l };
};

// Utility: Convert HSL to RGB
export const hslToRgb = (
  h: number,
  s: number,
  l: number
): { r: number; g: number; b: number } => {
  let r, g, b;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255),
  };
};
