# 🎁 Gift Purchase Flow

## معرفی

Gift Purchase Flow سیستمی برای اضافه کردن گزینه‌های هدیه‌دهی در checkout است.

---

## 📁 ساختار

```
src/components/Checkout/
├── GiftToggle.tsx          # دکمهٔ فعال/غیرفعال
├── GiftOptions.tsx         # گزینه‌های هدیه
├── MessagePreview.tsx      # پیش‌نمایش کارت
└── GIFT_README.md          # این فایل

src/services/
└── giftApi.ts              # API و Data Models
```

---

## 🔧 کامپوننت‌ها

### GiftToggle

```tsx
import GiftToggle from "@/components/Checkout/GiftToggle";

<GiftToggle
  isGift={isGift}
  onToggle={setIsGift}
  giftOptions={giftOptions}
  onGiftOptionsChange={setGiftOptions}
/>
```

**ویژگی‌ها:**
- Toggle برای فعال/غیرفعال کردن
- Smooth reveal animation
- Gift icon

### GiftOptions

**ویژگی‌های داخلی:**
- انتخاب سبک بسته‌بندی (3 گزینه)
- انتخاب فونت پیام (4 گزینه)
- Textarea برای پیام (200 کاراکتر)
- Toggle برای شامل کردن رسید
- خلاصهٔ هزینه

### MessagePreview

**ویژگی‌ها:**
- پیش‌نمایش کارت
- Flip animation on hover
- دکمهٔ چاپ
- Real-time preview

---

## 📊 Data Model

```typescript
interface GiftOptions {
  enabled: boolean;
  style: "classic" | "luxury" | "minimal";
  message: {
    text: string;
    fontStyle: "handwritten" | "elegant" | "modern" | "classic";
  };
  includeReceipt: boolean;
  price: number;
}
```

---

## 💰 Pricing

| سبک | قیمت |
|-----|------|
| مینیمال | 30,000 تومان |
| کلاسیک | 50,000 تومان |
| لوکس | 100,000 تومان |

---

## 🎨 Wrapping Styles

### 1. Classic (کلاسیک)
- رنگ‌ها: طلایی + قهوه‌ای
- توضیح: بسته‌بندی کلاسیک و زیبا
- قیمت: 50,000 تومان

### 2. Luxury (لوکس)
- رنگ‌ها: بنفش + طلایی
- توضیح: بسته‌بندی لوکس با مخمل
- قیمت: 100,000 تومان

### 3. Minimal (مینیمال)
- رنگ‌ها: سفید + سیاه
- توضیح: بسته‌بندی ساده و شیک
- قیمت: 30,000 تومان

---

## ✍️ Font Presets

| فونت | توضیح |
|------|-------|
| دستنویس | Brush Script MT |
| الگان | Georgia |
| مدرن | Arial |
| کلاسیک | Times New Roman |

---

## 🖨️ Printable Card

### Features:
- HTML/CSS template
- RTL support
- Responsive design
- Print-friendly styling
- Gradient header
- Custom message styling

### Usage:
```typescript
import { printGiftCard } from "@/services/giftApi";

printGiftCard(message, recipientName, senderName);
```

---

## 🎯 Integration

### در Checkout Page:

```tsx
import GiftToggle from "@/components/Checkout/GiftToggle";
import { GiftOptions } from "@/services/giftApi";

const CheckoutPage = () => {
  const [isGift, setIsGift] = useState(false);
  const [giftOptions, setGiftOptions] = useState<GiftOptions>({
    enabled: false,
    style: "classic",
    message: { text: "", fontStyle: "handwritten" },
    includeReceipt: true,
    price: 50000,
  });

  return (
    <GiftToggle
      isGift={isGift}
      onToggle={setIsGift}
      giftOptions={giftOptions}
      onGiftOptionsChange={setGiftOptions}
    />
  );
};
```

---

## 📝 API Integration

### Update Cart with Gift:

```typescript
const response = await updateCartGift(cartId, giftOptions);
```

### Backend should handle:
- Add gift price to total
- Store gift metadata
- Generate printable card
- Include in order confirmation

---

## ♿ Accessibility

- ✅ Labeled textarea
- ✅ Character counter (aria-live)
- ✅ Semantic HTML
- ✅ Keyboard navigable
- ✅ Color not only indicator

---

## 🎬 Motion

- **Toggle reveal:** Slide-down (200ms)
- **Card preview:** Flip on hover
- **Animations:** Smooth and delightful

---

## 🧪 Testing

### E2E Flow:
1. Toggle gift option
2. Select wrapping style
3. Write message
4. Select font
5. Toggle receipt
6. Print preview
7. Proceed to payment

---

## 📊 Analytics Events

```typescript
// Track gift purchases
analytics.track("gift_purchase", {
  style: giftOptions.style,
  hasMessage: giftOptions.message.text.length > 0,
  includeReceipt: giftOptions.includeReceipt,
  price: giftOptions.price,
});
```

---

## 🚀 Future Enhancements

- [ ] Gift registry
- [ ] Scheduled delivery
- [ ] Video message
- [ ] Custom wrapping colors
- [ ] Gift tracking
- [ ] Gift card integration

---

**نسخه:** 1.0.0  
**آخرین به‌روزرسانی:** 27 نوامبر 2025
