# 💄 سیستم مشاور زیبایی (Beauty Consultant)

## 📋 معرفی

سیستم مشاور زیبایی یک فرم مشاوره دقیق و انسانی است که با چند سوال ساده، کاربران را به ۳ محصول/روتین پیشنهادی هدایت می‌کند.

### 🎯 اهداف
- راهنمایی کاربران تازه‌وارد
- افزایش نرخ تبدیل (Conversion Rate)
- ایجاد تجربهٔ شخصی‌سازی‌شده

---

## 📁 ساختار فایل‌ها

```
src/components/BeautyConsultant/
├── BeautyConsultant.tsx      # کامپوننت اصلی (CTA + Orchestrator)
├── Wizard.tsx                # فرم 3 مرحله‌ای
├── ResultsModal.tsx          # نمایش نتایج
├── ResultCard.tsx            # کارت محصول توصیه‌شده
└── README.md                 # این فایل

src/services/
└── beautyConsultantApi.ts    # Mock API و Data Models
```

---

## 🔧 کامپوننت‌ها

### 1. **BeautyConsultant** (کامپوننت اصلی)

```tsx
import BeautyConsultant from "@/components/BeautyConsultant/BeautyConsultant";

// Button variant (در Header)
<BeautyConsultant variant="button" />

// Card variant (در صفحهٔ اصلی)
<BeautyConsultant variant="card" className="mb-8" />
```

**Props:**
- `variant`: `"button"` | `"card"` (پیش‌فرض: `"button"`)
- `className`: کلاس‌های Tailwind اضافی

---

### 2. **Wizard** (فرم 3 مرحله‌ای)

فرم Wizard خودکار باز/بسته می‌شود و شامل:

**مرحله 1:** نوع پوست + حساسیت‌ها
- گزینه‌های کارت برای نوع پوست
- Checkboxes برای حساسیت‌ها (اختیاری)

**مرحله 2:** سبک آرایش + بودجه
- گزینه‌های کارت برای سبک
- گزینه‌های کارت برای بودجه

**مرحله 3:** برندهای مورد علاقه
- Pills برای انتخاب برندها (اختیاری)
- خلاصهٔ مراحل

---

### 3. **ResultsModal** (نمایش نتایج)

نمایش ۳ محصول توصیه‌شده با:
- خلاصهٔ شخصی‌سازی‌شده
- کارت‌های محصول
- دکمه‌های اقدام (افزودن به سبد، ذخیره)

---

### 4. **ResultCard** (کارت محصول)

هر کارت شامل:
- تصویر محصول
- نام و برند
- دسته‌بندی
- امتیاز تطابق (%)
- توضیح کوتاه (Rationale)
- قیمت
- دکمه‌های اقدام

---

## 📊 Data Model

### Input
```typescript
interface ConsultantInputs {
  skinType: string;              // "oily" | "dry" | "combination" | "normal"
  sensitivities: string[];       // ["sensitive", "reactive", ...]
  stylePreference: string;       // "natural" | "glam" | "party" | "minimal"
  budgetRange: string;           // "budget" | "mid" | "premium"
  favBrands: string[];           // ["Dior", "MAC", ...]
}
```

### Output
```typescript
interface ConsultantResult {
  recommendations: RecommendedProduct[];
  summary: string;
}

interface RecommendedProduct {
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
```

---

## 🔌 API Integration

### Mock API (فعلی)
```typescript
// src/services/beautyConsultantApi.ts

// ارسال ورودی‌ها و دریافت توصیه‌ها
const result = await submitBeautyConsultant(inputs);

// دریافت الگوهای از پیش ساخته
const templates = await getConsultantTemplates();
```

### Integration با API واقعی

برای اتصال به API واقعی، فایل `beautyConsultantApi.ts` را ویرایش کنید:

```typescript
export const submitBeautyConsultant = async (
  inputs: ConsultantInputs
): Promise<ConsultantResult> => {
  const response = await fetch("/api/beauty-consultant/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(inputs),
  });
  return response.json();
};
```

---

## 🎨 انیمیشن‌ها

- **Wizard Transition:** Slide + Fade (200ms)
- **Result Reveal:** Stagger with scale-in
- **Hover Effects:** Pearl shimmer on cards
- **Progress Bar:** Smooth width animation

---

## ♿ Accessibility

- ✅ Keyboard navigable (Next/Prev via Enter/Arrow)
- ✅ ARIA labels و descriptions
- ✅ Live regions برای نتایج
- ✅ High contrast در light/dark modes
- ✅ Focus-visible states

---

## 📱 Responsive Design

- **Desktop:** Modal کامل (max-width: 1024px)
- **Tablet:** Modal متناسب
- **Mobile:** Full-screen modal با large tap targets

---

## 🧪 Testing

### Unit Tests
```typescript
// Test wizard step logic
test("should advance to next step", () => {
  // ...
});

// Test input validation
test("should not proceed without required fields", () => {
  // ...
});
```

### E2E Tests
```typescript
// Complete flow
test("should complete wizard and show results", () => {
  // 1. Open wizard
  // 2. Select inputs
  // 3. Submit
  // 4. Verify results
  // 5. Add to cart
});
```

---

## 🚀 استفاده در صفحات مختلف

### 1. Header (دسترسی سریع)
```tsx
// در HeaderNew.tsx
<BeautyConsultant variant="button" />
```

### 2. صفحهٔ اصلی (Hero CTA)
```tsx
// در Index.tsx یا HeroSection.tsx
<BeautyConsultant variant="card" className="mb-8" />
```

### 3. صفحهٔ محصول (پیشنهاد مشابه)
```tsx
// در ProductPage.tsx
<BeautyConsultant variant="button" className="mt-6" />
```

---

## 🎯 بهبودی‌های آینده

- [ ] Integration با سبد خرید
- [ ] ذخیره توصیه‌ها در پروفایل کاربر
- [ ] A/B Testing برای سوالات
- [ ] Machine Learning برای بهتر شدن توصیه‌ها
- [ ] Share توصیه‌ها در شبکه‌های اجتماعی
- [ ] Comparison بین محصولات توصیه‌شده

---

## 📝 نکات مهم

1. **Mock API:** فعلاً از Mock API استفاده می‌شود. برای production، API واقعی را integrate کنید.
2. **Product Images:** تصاویر محصولات از placeholder استفاده می‌کنند.
3. **Localization:** تمام متن‌ها فارسی هستند و RTL compatible.
4. **Dark Mode:** تمام کامپوننت‌ها از CSS variables استفاده می‌کنند.

---

## 📞 Support

برای سوالات یا مشکلات، لطفاً issue ایجاد کنید یا با تیم تماس بگیرید.

---

**نسخه:** 1.0.0  
**آخرین به‌روزرسانی:** 27 نوامبر 2025
