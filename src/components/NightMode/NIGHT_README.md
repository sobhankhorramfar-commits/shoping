# 🌙 Night Showcase

## معرفی

Night Showcase یک تجربهٔ خریدی متفاوت برای شب است با نورپردازی ملایم و محصولات منتخب.

---

## 📁 ساختار

```
src/components/NightMode/
├── NightActivator.tsx      # دکمهٔ فعال/غیرفعال
├── HeroSpotlight.tsx       # محصول منتخب شب
├── ProductGlowCard.tsx     # کارت محصول با درخشندگی
└── NIGHT_README.md         # این فایل

src/services/
└── nightShowcaseApi.ts     # API و Data Models
```

---

## 🔧 کامپوننت‌ها

### NightActivator

```tsx
import NightActivator from "@/components/NightMode/NightActivator";

<NightActivator onToggle={(isNightMode) => handleToggle(isNightMode)} />
```

**ویژگی‌ها:**
- Toggle برای فعال/غیرفعال
- Moon/Sun icon
- Breathing glow effect
- Persistent preference
- Auto-enable by time

### HeroSpotlight

```tsx
import HeroSpotlight from "@/components/NightMode/HeroSpotlight";

<HeroSpotlight product={featuredProduct} />
```

**ویژگی‌ها:**
- Dark ambient background
- Soft vignette overlay
- Breathing glow effect
- Parallax animation
- Warm CTA button

### ProductGlowCard

```tsx
import ProductGlowCard from "@/components/NightMode/ProductGlowCard";

{products.map((product, index) => (
  <ProductGlowCard key={product.id} product={product} index={index} />
))}
```

**ویژگی‌ها:**
- Subtle light halo
- Glow on hover
- Discount badge
- Warm CTA button
- Responsive grid

---

## 📊 Data Model

```typescript
interface NightShowcaseProduct {
  id: string;
  productId: string;
  name: string;
  image: string;
  description: string;
  price: number;
  discount?: number;
  featured: boolean;
}

interface NightShowcaseConfig {
  enabled: boolean;
  activeFrom: string;      // "20:00"
  activeTo: string;        // "06:00"
  autoEnableByTime: boolean;
  curatedProducts: NightShowcaseProduct[];
  tagline: string;
  description: string;
}
```

---

## 🎨 رنگ‌ها

### Background:
- Dark ambient: `#1a1a2e`, `#16213e`, `#0f3460`
- Not pure black (warmer tones)

### Accents:
- Warm gold: `hsl(var(--champagne-blush))`
- Sunset coral: `#FF7F50`, `#FF6347`

### Effects:
- Breathing glow: `rgba(212, 165, 116, 0.1-0.2)`
- Vignette: `rgba(0, 0, 0, 0.4)`

---

## 🎬 Motion

- **Breathing glow:** 3-4s cycle
- **Parallax:** Subtle y-axis movement
- **Hover effect:** Scale + glow
- **Entry animation:** Fade + slide
- **Respects:** `prefers-reduced-motion`

---

## ♿ Accessibility

- ✅ Respects `prefers-reduced-motion`
- ✅ Keyboard navigable
- ✅ ARIA labels
- ✅ Sufficient contrast
- ✅ Semantic HTML

---

## 📍 استفاده

### در Header:
```tsx
<NightActivator 
  onToggle={(isNightMode) => {
    document.documentElement.classList.toggle('night-mode', isNightMode);
  }}
/>
```

### در صفحهٔ Night Showcase:
```tsx
import HeroSpotlight from "@/components/NightMode/HeroSpotlight";
import ProductGlowCard from "@/components/NightMode/ProductGlowCard";

<HeroSpotlight product={featuredProduct} />
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  {products.map((product, index) => (
    <ProductGlowCard key={product.id} product={product} index={index} />
  ))}
</div>
```

---

## 🌙 CSS Theme Variant

```css
/* Night Mode Theme */
html.night-mode {
  --background: #0f3460;
  --foreground: #f5f5f5;
  --muted-foreground: #b0b0b0;
  --border: #2a2a3e;
}

html.night-mode body {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: #f5f5f5;
}
```

---

## 📋 Marketing Copy Suggestions

### Tagline:
- "✨ شب خاص، خریدی خاص ✨"
- "🌙 تجربهٔ شبانهٔ لوکس"
- "✨ محصولات منتخب برای شب‌های خاص"

### Hero Copy:
- "برای کسانی که شب را دوست دارند"
- "تخفیف‌های ویژه برای شب‌های خاص"
- "تجربهٔ خریدی متفاوت در شب"

### CTA:
- "اکنون خریداری کنید"
- "افزودن به سبد"
- "کشف کنید"

---

## 🎯 Features

### Auto-Enable by Time:
- Default: 20:00 - 06:00
- Configurable in API
- Respects user preference

### Manual Toggle:
- Persisted in localStorage
- Overrides auto-enable
- Smooth transition

### Curated Products:
- 2 featured products
- 2 regular products
- Discount badges
- Warm CTAs

---

## 🧪 Testing

### Auto-Enable:
- Test at 19:59 (should not enable)
- Test at 20:00 (should enable)
- Test at 05:59 (should enable)
- Test at 06:00 (should disable)

### Manual Toggle:
- Toggle on/off
- Check localStorage
- Refresh page (should persist)

### Motion:
- Disable in DevTools
- Check `prefers-reduced-motion`
- Verify no animations

---

## 🚀 بهبودی‌های آینده

- [ ] Seasonal variants
- [ ] User-specific recommendations
- [ ] Animated background
- [ ] Sound effects (optional)
- [ ] Social sharing
- [ ] Wishlist integration

---

## 📊 Analytics Events

```typescript
analytics.track("night_mode_toggled", {
  enabled: isNightMode,
  source: "header" | "footer",
});

analytics.track("night_product_viewed", {
  productId: product.id,
  featured: product.featured,
});
```

---

**نسخه:** 1.0.0  
**آخرین به‌روزرسانی:** 27 نوامبر 2025
