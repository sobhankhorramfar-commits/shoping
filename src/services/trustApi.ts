// Trust Signals API Service

export interface Review {
  id: string;
  rating: number; // 1-5
  text: string;
  name: string;
  city: string;
  date: string;
  verified: boolean;
  productId?: string;
}

export interface Testimonial {
  id: string;
  rating: number;
  text: string;
  name: string;
  city: string;
  photo?: string;
  verified: boolean;
}

export interface TrustMetrics {
  customersServed: number;
  shipmentsCompleted: number;
  avgRating: number;
  totalReviews: number;
  returnRate: number;
}

// Mock Reviews
export const MOCK_REVIEWS: Review[] = [
  {
    id: "rev_001",
    rating: 5,
    text: "محصول بسیار خوب و کیفیت عالی است. ارسال هم سریع بود.",
    name: "فاطمه",
    city: "تهران",
    date: "2025-11-20",
    verified: true,
  },
  {
    id: "rev_002",
    rating: 5,
    text: "بهترین رژ لب که تا حالا استفاده کردم. رنگ دقیقاً همانطور که توضیح داده شده بود.",
    name: "سارا",
    city: "اصفهان",
    date: "2025-11-18",
    verified: true,
  },
  {
    id: "rev_003",
    rating: 4,
    text: "خوب است اما قیمت کمی بالا. کیفیت خوب است.",
    name: "مریم",
    city: "شیراز",
    date: "2025-11-15",
    verified: true,
  },
  {
    id: "rev_004",
    rating: 5,
    text: "عالی! دوستاهام هم دوست داشتند. حتماً دوباره سفارش می‌دهم.",
    name: "نیلا",
    city: "مشهد",
    date: "2025-11-12",
    verified: true,
  },
  {
    id: "rev_005",
    rating: 5,
    text: "کاملاً راضی هستم. بسته‌بندی هم خیلی شیک بود.",
    name: "الهام",
    city: "تبریز",
    date: "2025-11-10",
    verified: true,
  },
];

// Mock Testimonials (Featured)
export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: "test_001",
    rating: 5,
    text: "این برند واقعاً متفاوت است. کیفیت و خدمات عالی!",
    name: "فاطمه",
    city: "تهران",
    verified: true,
  },
  {
    id: "test_002",
    rating: 5,
    text: "بهترین تجربهٔ خریدی که داشتم. توصیه می‌کنم!",
    name: "سارا",
    city: "اصفهان",
    verified: true,
  },
  {
    id: "test_003",
    rating: 5,
    text: "محصولات اصل و کیفیت بسیار خوب. ممنون!",
    name: "مریم",
    city: "شیراز",
    verified: true,
  },
  {
    id: "test_004",
    rating: 5,
    text: "سفارش دوم من است. همیشه راضی می‌رم!",
    name: "نیلا",
    city: "مشهد",
    verified: true,
  },
];

// Mock Metrics
export const MOCK_METRICS: TrustMetrics = {
  customersServed: 12450,
  shipmentsCompleted: 18920,
  avgRating: 4.7,
  totalReviews: 2340,
  returnRate: 2.1, // percentage
};

// Get reviews summary
export const getReviewsSummary = async (): Promise<{
  avgRating: number;
  totalReviews: number;
  distribution: Record<number, number>;
}> => {
  await new Promise((resolve) => setTimeout(resolve, 200));

  const distribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  MOCK_REVIEWS.forEach((review) => {
    distribution[review.rating]++;
  });

  return {
    avgRating: MOCK_METRICS.avgRating,
    totalReviews: MOCK_METRICS.totalReviews,
    distribution,
  };
};

// Get featured testimonials
export const getFeaturedTestimonials = async (): Promise<Testimonial[]> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return MOCK_TESTIMONIALS;
};

// Get trust metrics
export const getTrustMetrics = async (): Promise<TrustMetrics> => {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return MOCK_METRICS;
};

// Get product reviews
export const getProductReviews = async (
  productId: string
): Promise<Review[]> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return MOCK_REVIEWS.filter((r) => !r.productId || r.productId === productId);
};

// Calculate rating distribution
export const calculateRatingDistribution = (
  reviews: Review[]
): Record<number, number> => {
  const distribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  reviews.forEach((review) => {
    distribution[review.rating]++;
  });
  return distribution;
};

// Calculate average rating
export const calculateAverageRating = (reviews: Review[]): number => {
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
};
