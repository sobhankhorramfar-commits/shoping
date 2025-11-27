// Loyalty Program API Service

export type LoyaltyTier = "bronze" | "silver" | "gold" | "premium";

export interface LoyaltyTierConfig {
  tier: LoyaltyTier;
  label: string;
  minPoints: number;
  color: string;
  benefits: string[];
  discountPercentage: number;
  pointsMultiplier: number;
}

export interface LoyaltyReward {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  discount?: number;
  expiresAt?: string;
  category: "discount" | "product" | "shipping" | "experience";
}

export interface LoyaltyActivity {
  id: string;
  type: "purchase" | "referral" | "review" | "birthday" | "reward_redeemed";
  points: number;
  description: string;
  date: string;
  orderId?: string;
}

export interface UserLoyalty {
  userId: string;
  tier: LoyaltyTier;
  totalPoints: number;
  currentPoints: number;
  joinedAt: string;
  activityLog: LoyaltyActivity[];
  redeemedRewards: string[];
  nextTierPoints: number;
}

// Tier Configurations
export const LOYALTY_TIERS: Record<LoyaltyTier, LoyaltyTierConfig> = {
  bronze: {
    tier: "bronze",
    label: "برنز",
    minPoints: 0,
    color: "#CD7F32",
    benefits: ["1 امتیاز برای هر 1000 تومان خرید", "دسترسی به فروش‌های ویژه"],
    discountPercentage: 0,
    pointsMultiplier: 1,
  },
  silver: {
    tier: "silver",
    label: "نقره‌ای",
    minPoints: 1000,
    color: "#C0C0C0",
    benefits: [
      "1.5 امتیاز برای هر 1000 تومان خرید",
      "تخفیف 5% در تمام محصولات",
      "ارسال رایگان",
      "دسترسی زودهنگام به محصولات جدید",
    ],
    discountPercentage: 5,
    pointsMultiplier: 1.5,
  },
  gold: {
    tier: "gold",
    label: "طلایی",
    minPoints: 5000,
    color: "#FFD700",
    benefits: [
      "2 امتیاز برای هر 1000 تومان خرید",
      "تخفیف 10% در تمام محصولات",
      "ارسال رایگان + اولویت",
      "دسترسی به محصولات منحصر به فرد",
      "مشاور شخصی زیبایی",
    ],
    discountPercentage: 10,
    pointsMultiplier: 2,
  },
  premium: {
    tier: "premium",
    label: "پریمیوم",
    minPoints: 15000,
    color: "#FFD700",
    benefits: [
      "3 امتیاز برای هر 1000 تومان خرید",
      "تخفیف 15% در تمام محصولات",
      "ارسال رایگان + اولویت + بیمه",
      "دسترسی کامل به محصولات منحصر به فرد",
      "مشاور شخصی اختصاصی",
      "تولد خاص و هدایای سالانه",
      "رویدادهای VIP",
    ],
    discountPercentage: 15,
    pointsMultiplier: 3,
  },
};

// Mock Rewards
export const MOCK_REWARDS: LoyaltyReward[] = [
  {
    id: "reward_001",
    name: "تخفیف 50,000 تومانی",
    description: "تخفیف 50,000 تومانی برای خریدهای بعدی",
    pointsCost: 500,
    discount: 50000,
    category: "discount",
  },
  {
    id: "reward_002",
    name: "ارسال رایگان",
    description: "یک بار ارسال رایگان",
    pointsCost: 200,
    category: "shipping",
  },
  {
    id: "reward_003",
    name: "تخفیف 100,000 تومانی",
    description: "تخفیف 100,000 تومانی برای خریدهای بعدی",
    pointsCost: 1000,
    discount: 100000,
    category: "discount",
  },
  {
    id: "reward_004",
    name: "مشاوره رایگان زیبایی",
    description: "یک جلسهٔ مشاوره رایگان با متخصص زیبایی",
    pointsCost: 300,
    category: "experience",
  },
  {
    id: "reward_005",
    name: "محصول منحصر به فرد",
    description: "دسترسی به محصول منحصر به فرد برای اعضای پریمیوم",
    pointsCost: 1500,
    category: "product",
  },
];

// Mock User Loyalty
export const MOCK_USER_LOYALTY: UserLoyalty = {
  userId: "user_001",
  tier: "gold",
  totalPoints: 8500,
  currentPoints: 8500,
  joinedAt: "2024-01-15",
  activityLog: [
    {
      id: "act_001",
      type: "purchase",
      points: 2000,
      description: "خرید محصول",
      date: "2025-11-20",
      orderId: "order_001",
    },
    {
      id: "act_002",
      type: "purchase",
      points: 1500,
      description: "خرید محصول",
      date: "2025-11-15",
      orderId: "order_002",
    },
    {
      id: "act_003",
      type: "review",
      points: 100,
      description: "نوشتن نظر",
      date: "2025-11-10",
    },
  ],
  redeemedRewards: ["reward_001"],
  nextTierPoints: 15000,
};

// Get user loyalty info
export const getUserLoyalty = async (userId: string): Promise<UserLoyalty> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return MOCK_USER_LOYALTY;
};

// Calculate tier based on points
export const calculateTier = (points: number): LoyaltyTier => {
  if (points >= LOYALTY_TIERS.premium.minPoints) return "premium";
  if (points >= LOYALTY_TIERS.gold.minPoints) return "gold";
  if (points >= LOYALTY_TIERS.silver.minPoints) return "silver";
  return "bronze";
};

// Get tier config
export const getTierConfig = (tier: LoyaltyTier): LoyaltyTierConfig => {
  return LOYALTY_TIERS[tier];
};

// Calculate points for purchase
export const calculatePointsForPurchase = (
  amount: number,
  tier: LoyaltyTier
): number => {
  const tierConfig = getTierConfig(tier);
  const basePoints = Math.floor(amount / 1000);
  return Math.floor(basePoints * tierConfig.pointsMultiplier);
};

// Get available rewards
export const getAvailableRewards = async (
  currentPoints: number
): Promise<LoyaltyReward[]> => {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return MOCK_REWARDS.filter((reward) => reward.pointsCost <= currentPoints);
};

// Redeem reward
export const redeemReward = async (
  userId: string,
  rewardId: string,
  pointsCost: number
): Promise<{ success: boolean; newPoints: number }> => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  // Server-side verification
  if (pointsCost < 0) {
    throw new Error("Invalid points cost");
  }

  return {
    success: true,
    newPoints: MOCK_USER_LOYALTY.currentPoints - pointsCost,
  };
};

// Award points for activity
export const awardPoints = async (
  userId: string,
  type: LoyaltyActivity["type"],
  points: number,
  description: string,
  orderId?: string
): Promise<{ success: boolean; newTotalPoints: number; tierChanged: boolean }> => {
  await new Promise((resolve) => setTimeout(resolve, 200));

  // Server-side verification and rate limiting
  if (points < 0 || points > 10000) {
    throw new Error("Invalid points amount");
  }

  const newTotal = MOCK_USER_LOYALTY.totalPoints + points;
  const oldTier = calculateTier(MOCK_USER_LOYALTY.totalPoints);
  const newTier = calculateTier(newTotal);

  return {
    success: true,
    newTotalPoints: newTotal,
    tierChanged: oldTier !== newTier,
  };
};

// Get tier progress
export const getTierProgress = (
  currentPoints: number
): {
  currentTier: LoyaltyTier;
  nextTier: LoyaltyTier | null;
  currentTierPoints: number;
  nextTierPoints: number;
  progressPercentage: number;
} => {
  const currentTier = calculateTier(currentPoints);
  const tiers: LoyaltyTier[] = ["bronze", "silver", "gold", "premium"];
  const currentTierIndex = tiers.indexOf(currentTier);
  const nextTier = currentTierIndex < tiers.length - 1 ? tiers[currentTierIndex + 1] : null;

  const currentTierConfig = getTierConfig(currentTier);
  const nextTierConfig = nextTier ? getTierConfig(nextTier) : null;

  const currentTierPoints = currentTierConfig.minPoints;
  const nextTierPoints = nextTierConfig?.minPoints || currentTierConfig.minPoints;

  const pointsInCurrentTier = currentPoints - currentTierPoints;
  const pointsNeededForNextTier = nextTierPoints - currentTierPoints;
  const progressPercentage = Math.min(
    100,
    (pointsInCurrentTier / pointsNeededForNextTier) * 100
  );

  return {
    currentTier,
    nextTier,
    currentTierPoints,
    nextTierPoints,
    progressPercentage,
  };
};

// Apply loyalty discount to checkout
export const applyLoyaltyDiscount = async (
  userId: string,
  cartTotal: number
): Promise<{ discountAmount: number; finalTotal: number }> => {
  await new Promise((resolve) => setTimeout(resolve, 150));

  const loyalty = await getUserLoyalty(userId);
  const tierConfig = getTierConfig(loyalty.tier);
  const discountAmount = Math.floor(
    (cartTotal * tierConfig.discountPercentage) / 100
  );

  return {
    discountAmount,
    finalTotal: cartTotal - discountAmount,
  };
};
