# 💅 سیستم User Beauty Profile

## 📋 معرفی

سیستم User Beauty Profile امکان ذخیره‌سازی مشخصات پوستی و سلیقهٔ کاربر را فراهم می‌کند تا تجربهٔ شخصی‌سازی‌شده‌ای ایجاد شود.

### 🎯 اهداف
- تجربهٔ شخصی‌سازی برای هر کاربر
- افزایش retention و conversion
- توصیه‌های هوشمند بر اساس پروفایل

---

## 📁 ساختار فایل‌ها

```
src/components/Profile/
├── BeautyForm.tsx              # فرم ویرایش پروفایل
├── BeautyOverview.tsx          # نمایش خلاصهٔ پروفایل
├── PersonalizedShelf.tsx       # Carousel توصیه‌های شخصی
└── README.md                   # این فایل

src/services/
└── beautyProfileApi.ts         # API و Data Models
```

---

## 🔧 کامپوننت‌ها

### 1. **BeautyForm** (فرم ویرایش)

```tsx
import BeautyForm from "@/components/Profile/BeautyForm";

<BeautyForm
  profile={beautyProfile}
  onSave={handleSave}
  isLoading={false}
/>
```

**ویژگی‌ها:**
- انتخاب نوع پوست (4 گزینه)
- انتخاب رنگ پوست (5 رنگ)
- انتخاب رنگ مو (5 رنگ)
- انتخاب حساسیت‌ها (چندگزینه‌ای)
- انتخاب بودجه
- انتخاب برندهای مورد علاقه
- انتخاب دسته‌بندی‌های مورد علاقه
- گزینه‌های newsletter و توصیه‌های شخصی

**Props:**
- `profile`: `BeautyProfile` - پروفایل فعلی
- `onSave`: `(profile: BeautyProfile) => void` - callback ذخیره
- `isLoading`: `boolean` - وضعیت بارگذاری

---

### 2. **BeautyOverview** (خلاصهٔ پروفایل)

```tsx
import BeautyOverview from "@/components/Profile/BeautyOverview";

<BeautyOverview
  profile={beautyProfile}
  onEdit={handleEdit}
/>
```

**ویژگی‌ها:**
- نمایش نوع پوست
- نمایش رنگ پوست (با رنگ واقعی)
- نمایش رنگ مو (با رنگ واقعی)
- نمایش بودجه
- نمایش حساسیت‌ها
- نمایش برندهای مورد علاقه
- دکمهٔ ویرایش
- پیام وضعیت اگر پروفایل ناقص باشد

**Props:**
- `profile`: `BeautyProfile` - پروفایل
- `onEdit`: `() => void` - callback ویرایش

---

### 3. **PersonalizedShelf** (Carousel توصیه‌ها)

```tsx
import PersonalizedShelf from "@/components/Profile/PersonalizedShelf";

<PersonalizedShelf
  recommendations={recommendations}
  isLoading={false}
/>
```

**ویژگی‌ها:**
- نمایش 3 محصول در یک ردیف
- Navigation buttons (قبلی/بعدی)
- Pagination dots
- Match score برای هر محصول
- دکمهٔ افزودن به سبد
- Smooth carousel animation

**Props:**
- `recommendations`: `PersonalizedRecommendation[]` - لیست توصیه‌ها
- `isLoading`: `boolean` - وضعیت بارگذاری

---

## 📊 Data Model

### BeautyProfile
```typescript
interface BeautyProfile {
  userId: string;
  skinType: string;                    // "oily" | "dry" | "combination" | "normal"
  skinTone: string;                    // "fair" | "light" | "medium" | "tan" | "deep"
  hairColor: string;                   // "black" | "brown" | "blonde" | "red" | "gray"
  sensitivities: string[];             // ["sensitive", "reactive", ...]
  preferredBrands: string[];           // ["Dior", "MAC", ...]
  budgetRange: string;                 // "budget" | "mid" | "premium"
  preferredCategories: string[];       // ["skincare", "makeup", ...]
  newsletterOptIn: boolean;
  personalizedRecommendations: boolean;
  lastUpdated: string;                 // ISO date
}
```

### PersonalizedRecommendation
```typescript
interface PersonalizedRecommendation {
  id: string;
  productId: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  reason: string;                      // چرا این محصول مناسب است
  matchScore: number;                  // 0-100
}
```

---

## 🔌 API Integration

### Mock API (فعلی)
```typescript
// src/services/beautyProfileApi.ts

// دریافت پروفایل
const profile = await getBeautyProfile(userId);

// به‌روزرسانی پروفایل
const updated = await updateBeautyProfile(userId, profileData);

// دریافت توصیه‌های شخصی
const recommendations = await getPersonalizedRecommendations(userId);

// دریافت الگوهای موجود
const templates = await getProfileTemplates();
```

### Integration با API واقعی

```typescript
export const updateBeautyProfile = async (
  userId: string,
  profile: Partial<BeautyProfile>
): Promise<BeautyProfile> => {
  const response = await fetch(`/api/users/${userId}/beauty-profile`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(profile),
  });
  return response.json();
};
```

---

## 🎨 انیمیشن‌ها

- **Form Entry:** Fade + Slide (300ms)
- **Profile Cards:** Stagger with scale-in
- **Carousel:** Smooth slide transition (300ms)
- **Hover Effects:** Gentle lift + glow
- **Save Toast:** Pearl slide-in

---

## ♿ Accessibility

- ✅ تمام فیلدها دارای label فارسی
- ✅ Hint متن‌های کمکی
- ✅ Error messages با aria-live
- ✅ Keyboard navigable
- ✅ Focus-visible states
- ✅ High contrast در light/dark modes

---

## 📱 Responsive Design

- **Desktop:** Grid layout کامل
- **Tablet:** 2 ستون
- **Mobile:** 1 ستون (full-width)

---

## 🧪 Testing

### Unit Tests
```typescript
// Test profile update
test("should update beauty profile", async () => {
  const updated = await updateBeautyProfile("user_001", {
    skinType: "dry",
  });
  expect(updated.skinType).toBe("dry");
});

// Test recommendations
test("should get personalized recommendations", async () => {
  const recs = await getPersonalizedRecommendations("user_001");
  expect(recs.length).toBeGreaterThan(0);
});
```

### E2E Tests
```typescript
// Complete flow
test("should complete beauty profile setup", () => {
  // 1. Navigate to beauty profile tab
  // 2. Fill form
  // 3. Save profile
  // 4. Verify recommendations appear
  // 5. Add product to cart
});
```

---

## 🚀 استفاده در صفحات مختلف

### 1. User Dashboard (پنل کاربری)
```tsx
// در UserDashboard.tsx
<TabsContent value="beauty">
  <BeautyOverview profile={profile} onEdit={handleEdit} />
  <PersonalizedShelf recommendations={recs} />
</TabsContent>
```

### 2. Sign-up Modal (پس از ثبت‌نام)
```tsx
// نمایش مودال لطیف برای تکمیل پروفایل
<BeautyForm profile={defaultProfile} onSave={handleSave} />
```

### 3. Product Page (صفحهٔ محصول)
```tsx
// نمایش توصیه‌های مشابه
<PersonalizedShelf recommendations={similarRecs} />
```

---

## 📝 نکات مهم

1. **Mock API:** فعلاً از Mock API استفاده می‌شود
2. **User ID:** از auth context بگیرید (فعلاً hardcoded)
3. **Product Images:** از placeholder استفاده می‌کنند
4. **Localization:** تمام متن‌ها فارسی و RTL compatible
5. **Dark Mode:** تمام کامپوننت‌ها از CSS variables استفاده می‌کنند

---

## 🎯 بهبودی‌های آینده

- [ ] Integration با real API
- [ ] Machine Learning برای بهتر شدن توصیه‌ها
- [ ] Share پروفایل با دوستان
- [ ] Comparison بین محصولات
- [ ] History توصیه‌های قبلی
- [ ] Seasonal recommendations
- [ ] Trend analysis

---

## 📞 Support

برای سوالات یا مشکلات، لطفاً issue ایجاد کنید.

---

**نسخه:** 1.0.0  
**آخرین به‌روزرسانی:** 27 نوامبر 2025
