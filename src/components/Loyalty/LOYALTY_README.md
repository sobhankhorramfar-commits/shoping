# 🎁 Multi-tier Loyalty Program

## معرفی

برنامهٔ وفاداری چند سطحی برای افزایش تکرار خریدها و وفاداری مشتریان.

---

## 📁 ساختار

```
src/components/Loyalty/
├── LoyaltyBadge.tsx        # نشان سطح
├── LoyaltyDashboard.tsx    # داشبورد اصلی
├── RewardsShop.tsx         # فروشگاه جوایز
└── LOYALTY_README.md       # این فایل

src/services/
└── loyaltyApi.ts           # API و Data Models
```

---

## 🎯 سطوح وفاداری

### 1. برنز (Bronze)
- **امتیازات:** 0+
- **ضریب امتیاز:** 1x
- **تخفیف:** 0%
- **مزایا:**
  - 1 امتیاز برای هر 1000 تومان خرید
  - دسترسی به فروش‌های ویژه

### 2. نقره‌ای (Silver)
- **امتیازات:** 1,000+
- **ضریب امتیاز:** 1.5x
- **تخفیف:** 5%
- **مزایا:**
  - 1.5 امتیاز برای هر 1000 تومان خرید
  - تخفیف 5% در تمام محصولات
  - ارسال رایگان
  - دسترسی زودهنگام به محصولات جدید

### 3. طلایی (Gold)
- **امتیازات:** 5,000+
- **ضریب امتیاز:** 2x
- **تخفیف:** 10%
- **مزایا:**
  - 2 امتیاز برای هر 1000 تومان خرید
  - تخفیف 10% در تمام محصولات
  - ارسال رایگان + اولویت
  - دسترسی به محصولات منحصر به فرد
  - مشاور شخصی زیبایی

### 4. پریمیوم (Premium)
- **امتیازات:** 15,000+
- **ضریب امتیاز:** 3x
- **تخفیف:** 15%
- **مزایا:**
  - 3 امتیاز برای هر 1000 تومان خرید
  - تخفیف 15% در تمام محصولات
  - ارسال رایگان + اولویت + بیمه
  - دسترسی کامل به محصولات منحصر به فرد
  - مشاور شخصی اختصاصی
  - تولد خاص و هدایای سالانه
  - رویدادهای VIP

---

## 🔧 کامپوننت‌ها

### LoyaltyBadge

```tsx
import LoyaltyBadge from "@/components/Loyalty/LoyaltyBadge";

<LoyaltyBadge 
  tier="gold" 
  points={8500} 
  size="md"
  showPoints={true}
/>
```

**Props:**
- `tier`: `"bronze" | "silver" | "gold" | "premium"`
- `points`: تعداد امتیازات
- `size`: `"sm" | "md" | "lg"`
- `showPoints`: نمایش امتیازات

### LoyaltyDashboard

```tsx
import LoyaltyDashboard from "@/components/Loyalty/LoyaltyDashboard";

<LoyaltyDashboard userId="user_001" />
```

**ویژگی‌ها:**
- نمایش سطح فعلی
- نوار پیشرفت تا سطح بعدی
- مزایای سطح
- فروشگاه جوایز
- سابقهٔ فعالیت

### RewardsShop

```tsx
import RewardsShop from "@/components/Loyalty/RewardsShop";

<RewardsShop currentPoints={8500} />
```

**ویژگی‌ها:**
- نمایش جوایز دسترسی‌پذیر
- تبدیل امتیازات
- Micro confetti animation
- Modal تأیید

---

## 📊 Data Model

```typescript
interface UserLoyalty {
  userId: string;
  tier: LoyaltyTier;
  totalPoints: number;
  currentPoints: number;
  joinedAt: string;
  activityLog: LoyaltyActivity[];
  redeemedRewards: string[];
  nextTierPoints: number;
}

interface LoyaltyActivity {
  id: string;
  type: "purchase" | "referral" | "review" | "birthday" | "reward_redeemed";
  points: number;
  description: string;
  date: string;
  orderId?: string;
}

interface LoyaltyReward {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  discount?: number;
  category: "discount" | "product" | "shipping" | "experience";
}
```

---

## 💰 جوایز

| جایزه | هزینهٔ امتیاز | نوع |
|------|------------|-----|
| تخفیف 50K | 500 | تخفیف |
| ارسال رایگان | 200 | ارسال |
| تخفیف 100K | 1000 | تخفیف |
| مشاوره رایگان | 300 | تجربه |
| محصول منحصر | 1500 | محصول |

---

## 🎬 Motion

- **Badge reveal:** Spring animation
- **Progress bar:** Spring with delay
- **Reward redemption:** Confetti micro
- **Tab transitions:** Smooth fade

---

## 🔒 Security & Fraud Prevention

### Server-side Verification:
- ✅ Rate limiting points awarding
- ✅ Verify user eligibility
- ✅ Check points balance
- ✅ Log all transactions
- ✅ Prevent double redemption

### Rate Limiting:
```typescript
// Max 10,000 points per transaction
// Max 100,000 points per day
// Max 1,000,000 points per month
```

---

## 📍 استفاده

### در User Panel:
```tsx
<LoyaltyDashboard userId={currentUserId} />
```

### در Header:
```tsx
<LoyaltyBadge tier={userTier} points={userPoints} size="sm" />
```

### در Checkout:
```tsx
// Auto-apply loyalty discount
const { discountAmount, finalTotal } = await applyLoyaltyDiscount(
  userId,
  cartTotal
);
```

---

## 🧪 Testing

### Unit Tests:
```typescript
// Test points calculation
calculatePointsForPurchase(100000, "gold") // Should return 200

// Test tier calculation
calculateTier(5000) // Should return "gold"

// Test tier progress
getTierProgress(8500) // Should show progress to premium
```

### E2E Tests:
1. User makes purchase
2. Points awarded
3. Tier updated if applicable
4. Discount applied at checkout
5. Reward redeemed
6. Points deducted

---

## 📋 Business Rules

### Points Awarding:
- 1 امتیاز برای هر 1000 تومان خرید (برنز)
- ضریب متفاوت برای هر سطح
- امتیازات برای فعالیت‌های دیگر (نظر، معرفی، تولد)

### Tier Advancement:
- خودکار بر اساس امتیازات کل
- بدون نیاز به تأیید دستی
- تغییر فوری

### Reward Redemption:
- یکبار استفاده برای تخفیف‌ها
- محدود برای محصولات
- بدون انقضا برای تخفیف‌های دائمی

---

## 📊 Analytics Events

```typescript
analytics.track("loyalty_tier_changed", {
  oldTier: "silver",
  newTier: "gold",
  totalPoints: 5000,
});

analytics.track("reward_redeemed", {
  rewardId: "reward_001",
  pointsCost: 500,
  newBalance: 8000,
});

analytics.track("loyalty_discount_applied", {
  tier: "gold",
  discountPercentage: 10,
  discountAmount: 50000,
});
```

---

## 🚀 بهبودی‌های آینده

- [ ] Referral program
- [ ] Birthday bonuses
- [ ] Seasonal multipliers
- [ ] VIP experiences
- [ ] Partner integrations
- [ ] Gamification elements

---

**نسخه:** 1.0.0  
**آخرین به‌روزرسانی:** 27 نوامبر 2025
