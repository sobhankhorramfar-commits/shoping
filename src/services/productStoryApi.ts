// Product Story API Service

export interface StoryBadge {
  id: string;
  label: string;
  icon?: string;
  color?: "rose" | "champagne" | "berry";
}

export interface StorySection {
  id: string;
  type: "inspiration" | "ingredients" | "usage" | "suitability" | "sustainability";
  title: string;
  content: string;
  media?: string; // image URL
  badges?: StoryBadge[];
  steps?: Array<{
    number: number;
    title: string;
    description: string;
    icon: string;
  }>;
}

export interface ProductStory {
  productId: string;
  productName: string;
  productImage: string;
  sections: StorySection[];
  createdAt: string;
  updatedAt: string;
}

// Mock Stories
export const MOCK_STORIES: Record<string, ProductStory> = {
  prod_001: {
    productId: "prod_001",
    productName: "رژ لب کلاسیک قرمز",
    productImage: "https://via.placeholder.com/400x500?text=Red+Lipstick",
    sections: [
      {
        id: "sec_001",
        type: "inspiration",
        title: "الهام‌بخشی",
        content:
          "این رژ لب از زیبایی کلاسیک و جاودانی الهام گرفته است. رنگ قرمز خالص که نماد اعتماد به نفس و شیک‌پوشی است. برای هر زنی که می‌خواهد حضوری قوی داشته باشد.",
        media: "https://via.placeholder.com/600x400?text=Inspiration",
      },
      {
        id: "sec_002",
        type: "ingredients",
        title: "اجزای طبیعی",
        content:
          "این فرمول شامل روغن‌های طبیعی و موم‌های ارگانیک است که لب‌های شما را نرم و مرطوب نگه می‌دارد.",
        badges: [
          { id: "b1", label: "روغن گل سرخ", color: "rose" },
          { id: "b2", label: "موم زنبور", color: "champagne" },
          { id: "b3", label: "ویتامین E", color: "berry" },
          { id: "b4", label: "بدون پارابن", color: "rose" },
        ],
      },
      {
        id: "sec_003",
        type: "usage",
        title: "نحوهٔ استفاده",
        content: "برای نتایج بهترین، این مراحل ساده را دنبال کنید:",
        steps: [
          {
            number: 1,
            title: "تمیز کردن",
            description: "لب‌های خود را با دستمال نرم تمیز کنید",
            icon: "✨",
          },
          {
            number: 2,
            title: "مرطوب کردن",
            description: "یک مرطوب‌کننده لب نرم اعمال کنید",
            icon: "💧",
          },
          {
            number: 3,
            title: "اعمال رژ",
            description: "رژ لب را از مرکز لب شروع کنید و به سمت گوشه‌ها بروید",
            icon: "💄",
          },
          {
            number: 4,
            title: "تثبیت",
            description: "برای ماندگاری بیشتر، یک پودر شفاف استفاده کنید",
            icon: "⭐",
          },
        ],
      },
      {
        id: "sec_004",
        type: "suitability",
        title: "برای چه نوع پوستی مناسب است",
        content:
          "این رژ لب برای تمام نوع‌های پوست مناسب است. برای پوست‌های حساس، ابتدا روی یک ناحیهٔ کوچک آزمایش کنید.",
        badges: [
          { id: "s1", label: "پوست چرب", color: "rose" },
          { id: "s2", label: "پوست خشک", color: "champagne" },
          { id: "s3", label: "پوست مختلط", color: "berry" },
          { id: "s4", label: "پوست حساس", color: "rose" },
        ],
      },
      {
        id: "sec_005",
        type: "sustainability",
        title: "پایداری و مسئولیت",
        content:
          "بسته‌بندی ما ۱۰۰٪ قابل بازیافت است. ما از مواد طبیعی و پایدار استفاده می‌کنیم و هیچ حیوانی آزمایش نمی‌شود.",
        badges: [
          { id: "su1", label: "بدون آزمایش حیوانی", color: "rose" },
          { id: "su2", label: "قابل بازیافت", color: "champagne" },
          { id: "su3", label: "ارگانیک", color: "berry" },
        ],
      },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
};

// Get product story
export const getProductStory = async (
  productId: string
): Promise<ProductStory | null> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return MOCK_STORIES[productId] || null;
};

// Get all stories
export const getAllStories = async (): Promise<ProductStory[]> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return Object.values(MOCK_STORIES);
};

// Create or update story (for admin)
export const saveProductStory = async (
  story: ProductStory
): Promise<ProductStory> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const updated: ProductStory = {
    ...story,
    updatedAt: new Date().toISOString(),
  };

  MOCK_STORIES[story.productId] = updated;
  return updated;
};
