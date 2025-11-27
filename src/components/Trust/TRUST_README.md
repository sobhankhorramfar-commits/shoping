# 🤝 Emotional Trust Signals

## معرفی

سیستم Trust Signals برای نمایش سیگنال‌های اعتماد انسانی و عاطفی است.

---

## 📁 ساختار

```
src/components/Trust/
├── TrustStrip.tsx          # کامپوننت اصلی
└── TRUST_README.md         # این فایل

src/services/
└── trustApi.ts             # API و Data Models
```

---

## 🔧 کامپوننت‌ها

### TrustStrip

```tsx
import TrustStrip from "@/components/Trust/TrustStrip";

// Full variant
<TrustStrip variant="full" />

// Minimal variant
<TrustStrip variant="minimal" />
```

**ویژگی‌ها:**
- Rating average + stars
- Rotating testimonials
- Customer metrics
- Auto-scroll (5s)
- Pause on hover/focus
- Responsive design

---

## 📊 Data Model

### Review
```typescript
interface Review {
  id: string;
  rating: number;        // 1-5
  text: string;
  name: string;
  city: string;
  date: string;
  verified: boolean;
  productId?: string;
}
```

### Testimonial
```typescript
interface Testimonial {
  id: string;
  rating: number;
  text: string;
  name: string;
  city: string;
  photo?: string;
  verified: boolean;
}
```

### TrustMetrics
```typescript
interface TrustMetrics {
  customersServed: number;
  shipmentsCompleted: number;
  avgRating: number;
  totalReviews: number;
  returnRate: number;
}
```

---

## 📍 استفاده

### در Footer:
```tsx
<TrustStrip variant="full" className="mt-12" />
```

### در Product Page:
```tsx
<TrustStrip variant="minimal" className="mb-6" />
```

### در Checkout Header:
```tsx
<TrustStrip variant="full" className="mb-8" />
```

---

## 🎨 ویژگی‌های بصری

### Rating Section:
- ستاره‌های پر شده
- میانگین امتیاز
- تعداد نظرات

### Testimonial Section:
- متن نظر (1 خط)
- نام + شهر
- نشان تأیید
- Auto-rotate (5s)
- Pause on hover

### Metrics Section:
- مشتریان سرو شده
- ارسالات تکمیل شده
- Icons و numbers

---

## 🎬 Motion

- **Entry:** Fade + Slide (500ms)
- **Testimonial rotation:** Fade transition (400ms)
- **Stars fill:** Staggered (50ms delay)
- **Pause on focus:** Accessible control

---

## ♿ Accessibility

- ✅ Pause on focus
- ✅ Keyboard navigable
- ✅ ARIA labels
- ✅ Semantic HTML
- ✅ Color not only indicator

---

## 📝 نمونه‌های Testimonials

```json
[
  {
    "id": "test_001",
    "rating": 5,
    "text": "این برند واقعاً متفاوت است. کیفیت و خدمات عالی!",
    "name": "فاطمه",
    "city": "تهران",
    "verified": true
  },
  {
    "id": "test_002",
    "rating": 5,
    "text": "بهترین تجربهٔ خریدی که داشتم. توصیه می‌کنم!",
    "name": "سارا",
    "city": "اصفهان",
    "verified": true
  }
]
```

---

## 📋 Moderation Guidelines

### Testimonial Approval:
- ✅ Verified customers only
- ✅ Authentic language
- ✅ No promotional content
- ✅ No competitor mentions
- ✅ Respectful tone

### Review Verification:
- ✅ Purchase verified
- ✅ Genuine feedback
- ✅ No spam/abuse
- ✅ Appropriate language

---

## 🎯 Conversion Impact

### Expected Improvements:
- **Trust:** +15-25% (with trust signals)
- **Conversion:** +8-12% (with testimonials)
- **AOV:** +5-10% (with social proof)

---

## 🚀 بهبودی‌های آینده

- [ ] User-generated testimonials
- [ ] Photo/video reviews
- [ ] Review moderation dashboard
- [ ] Sentiment analysis
- [ ] A/B testing variants
- [ ] Integration with review platforms

---

## 📊 Analytics Events

```typescript
// Track testimonial views
analytics.track("testimonial_viewed", {
  testimonialId: id,
  index: currentIndex,
  totalCount: testimonials.length,
});

// Track metrics display
analytics.track("trust_metrics_displayed", {
  customersServed: metrics.customersServed,
  avgRating: metrics.avgRating,
});
```

---

## 🔌 API Integration

### Get Reviews Summary:
```typescript
const summary = await getReviewsSummary();
// Returns: { avgRating, totalReviews, distribution }
```

### Get Featured Testimonials:
```typescript
const testimonials = await getFeaturedTestimonials();
// Returns: Testimonial[]
```

### Get Trust Metrics:
```typescript
const metrics = await getTrustMetrics();
// Returns: TrustMetrics
```

---

## 📱 Responsive Behavior

- **Mobile:** Stacked layout, single column
- **Tablet:** 2-column layout
- **Desktop:** Full horizontal layout

---

**نسخه:** 1.0.0  
**آخرین به‌روزرسانی:** 27 نوامبر 2025
