# 📖 Product Story Mode

## معرفی

Story Mode یک روش جذاب برای تعریف محصولات است که از storytelling برای افزایش engagement استفاده می‌کند.

---

## 📁 ساختار

```
src/components/Product/
├── StoryScroller.tsx       # کامپوننت اصلی
├── StoryBlock.tsx          # بلوک داستان
└── STORY_README.md         # این فایل

src/services/
└── productStoryApi.ts      # API و Data Models
```

---

## 🔧 کامپوننت‌ها

### StoryScroller

```tsx
import StoryScroller from "@/components/Product/StoryScroller";

<StoryScroller productId="prod_001" />
```

**ویژگی‌ها:**
- بارگذاری داستان محصول
- نمایش تمام بخش‌ها
- Parallax background
- Footer CTA

### StoryBlock

بلوک‌های مختلف برای هر نوع محتوا:
- **Inspiration:** الهام‌بخشی
- **Ingredients:** اجزای محصول
- **Usage:** نحوهٔ استفاده
- **Suitability:** برای چه نوع پوستی
- **Sustainability:** پایداری

---

## 📊 Data Model

```typescript
interface ProductStory {
  productId: string;
  productName: string;
  productImage: string;
  sections: StorySection[];
  createdAt: string;
  updatedAt: string;
}

interface StorySection {
  id: string;
  type: "inspiration" | "ingredients" | "usage" | "suitability" | "sustainability";
  title: string;
  content: string;
  media?: string;
  badges?: StoryBadge[];
  steps?: Array<{ number, title, description, icon }>;
}
```

---

## 📝 دستورالعمل نویسندگان محتوا

### 1. Inspiration Section
- **طول:** 2-3 جملهٔ جذاب
- **تن:** شاعرانه و الهام‌بخش
- **مثال:**
  ```
  این رژ لب از زیبایی کلاسیک و جاودانی الهام گرفته است.
  رنگ قرمز خالص که نماد اعتماد به نفس و شیک‌پوشی است.
  ```

### 2. Ingredients Section
- **Badges:** 3-5 مورد
- **محتوا:** توضیح مختصر
- **نکات:**
  - فقط اجزای طبیعی/اصلی
  - بدون ادعاهای پزشکی
  - تاکید بر فوایدی که ثابت شده

### 3. Usage Section
- **Steps:** 3-5 مرحله
- **هر مرحله:** عنوان + توضیح + emoji
- **مثال:**
  ```
  1. تمیز کردن - لب‌های خود را با دستمال نرم تمیز کنید ✨
  2. مرطوب کردن - یک مرطوب‌کننده لب نرم اعمال کنید 💧
  ```

### 4. Suitability Section
- **Badges:** نوع‌های پوست مناسب
- **محتوا:** هشدار برای پوست‌های حساس
- **نکات:**
  - شامل تمام نوع‌های پوست
  - توصیه‌های ایمنی

### 5. Sustainability Section
- **Badges:** ادعاهای محیطی
- **محتوا:** تعهد برند
- **نکات:**
  - فقط ادعاهای قابل تأیید
  - بدون greenwashing
  - شفاف و صادقانه

---

## 🎨 انیمیشن‌ها

- **Container:** Fade + Slide (600ms)
- **Text:** Fade (800ms)
- **Badges:** Scale + Fade (400ms, staggered)
- **Parallax:** Scale animation (800ms)

---

## ♿ Accessibility

- ✅ Semantic headings (h2, h3, h4)
- ✅ Linear read order
- ✅ ARIA labels برای badges
- ✅ Color not only indicator
- ✅ Sufficient contrast

---

## 📋 نمونه‌های محتوا

### محصول 1: رژ لب قرمز
```json
{
  "productId": "prod_001",
  "productName": "رژ لب کلاسیک قرمز",
  "sections": [
    {
      "type": "inspiration",
      "title": "الهام‌بخشی",
      "content": "این رژ لب از زیبایی کلاسیک..."
    },
    {
      "type": "ingredients",
      "title": "اجزای طبیعی",
      "badges": [
        { "label": "روغن گل سرخ" },
        { "label": "موم زنبور" }
      ]
    }
  ]
}
```

---

## ✅ Compliance Checklist

- [ ] بدون ادعاهای پزشکی
- [ ] بدون ادعاهای درمانی
- [ ] تمام اجزا درج شده
- [ ] هشدارهای ایمنی شامل
- [ ] برای تمام نوع‌های پوست مناسب
- [ ] ادعاهای محیطی قابل تأیید

---

## 🚀 بهبودی‌های آینده

- [ ] User-generated stories
- [ ] Video content
- [ ] Interactive quizzes
- [ ] Before/after galleries
- [ ] Influencer stories

---

**نسخه:** 1.0.0  
**آخرین به‌روزرسانی:** 27 نوامبر 2025
