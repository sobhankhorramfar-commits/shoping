# 💄 Virtual Try-On System (Camera-less)

## 📋 معرفی

سیستم Virtual Try-On بدون دوربین امکان آزمایش رنگ‌های محصول را بدون نیاز به دسترسی دوربین فراهم می‌کند.

### 🎯 اهداف
- تجربهٔ آزمایش بدون دوربین
- حریم خصوصی کاربر
- سرعت و سادگی

---

## 📁 ساختار فایل‌ها

```
src/components/TryOn/
├── TryOnButton.tsx         # دکمهٔ CTA
├── TryOnModal.tsx          # مودال اصلی (3 مرحله)
├── ModelSelector.tsx       # انتخاب نوع پوست
├── ColorApplier.tsx        # Canvas-based رنگ‌آمیزی
├── BeforeAfterSlider.tsx   # اسلایدر مقایسه
└── README.md               # این فایل

src/services/
└── tryOnApi.ts             # API و Data Models
```

---

## 🔧 کامپوننت‌ها

### 1. **TryOnButton** (دکمهٔ CTA)

```tsx
import TryOnButton from "@/components/TryOn/TryOnButton";

<TryOnButton productType="lip" />
```

**Props:**
- `productType`: `"lip" | "eye" | "blush"` - نوع محصول
- `className`: کلاس‌های Tailwind اضافی

---

### 2. **TryOnModal** (مودال اصلی)

سه مرحله:
1. **Model Selection:** انتخاب نوع پوست
2. **Color Selection:** انتخاب رنگ و نور
3. **Preview:** مشاهده نتیجه و دانلود

**Props:**
- `isOpen`: `boolean` - وضعیت باز/بسته
- `onClose`: `() => void` - callback بستن
- `productType`: `string` - نوع محصول

---

### 3. **ModelSelector** (انتخاب نوع پوست)

```tsx
<ModelSelector
  models={models}
  selectedModel={selectedModel}
  onSelectModel={handleSelect}
/>
```

**ویژگی‌ها:**
- 5 نوع پوست
- Thumbnail preview
- Selection indicator

---

### 4. **ColorApplier** (Canvas-based)

```tsx
<ColorApplier
  baseImage={modelImage}
  selectedColor={color}
  lighting="studio"
  onImageGenerated={handleGenerate}
/>
```

**ویژگی‌ها:**
- Canvas-based rendering
- Color overlay with blend mode
- Lighting adjustments
- Real-time processing

**Lighting Options:**
- `day`: نور روز (brightness: 1.1)
- `studio`: نور استودیو (brightness: 1.2, saturation: 1.1)
- `night`: نور شب (brightness: 0.9, saturation: 0.9)

---

### 5. **BeforeAfterSlider** (مقایسه)

```tsx
<BeforeAfterSlider
  beforeImage={original}
  afterImage={withColor}
  beforeLabel="قبل"
  afterLabel="بعد"
/>
```

**ویژگی‌ها:**
- Drag handle
- Smooth animation
- Keyboard support
- Touch support

---

## 📊 Data Model

### TryOnModel
```typescript
interface TryOnModel {
  id: string;
  skinToneLabel: string;
  skinToneValue: string;
  thumbnail: string;
  baseImagePath: string;
  description: string;
}
```

### TryOnColor
```typescript
interface TryOnColor {
  id: string;
  name: string;
  hex: string;
  rgb: { r: number; g: number; b: number };
  description: string;
}
```

### TryOnSnapshot
```typescript
interface TryOnSnapshot {
  id: string;
  userId: string;
  productId: string;
  modelId: string;
  colorId: string;
  lightingId: string;
  imageData: string; // base64
  createdAt: string;
}
```

---

## 🎨 Canvas Rendering

### Color Overlay Process:

1. **Load Base Image**
   ```typescript
   const img = new Image();
   img.src = baseImagePath;
   ctx.drawImage(img, 0, 0);
   ```

2. **Apply Color Overlay**
   ```typescript
   ctx.globalCompositeOperation = "multiply";
   ctx.fillStyle = selectedColor.hex;
   ctx.globalAlpha = 0.6;
   ctx.fill(); // Apply to mask area
   ```

3. **Apply Lighting**
   ```typescript
   const imageData = ctx.getImageData(0, 0, width, height);
   // Adjust brightness, saturation
   ctx.putImageData(imageData, 0, 0);
   ```

---

## 🔌 API Integration

### Mock API (فعلی)
```typescript
// Get models
const models = await getTryOnModels();

// Get colors
const colors = await getTryOnColors(productType);

// Get lighting
const lighting = await getTryOnLighting();

// Save snapshot
const snapshot = await saveTryOnSnapshot({
  userId, productId, modelId, colorId, lightingId, imageData
});
```

---

## 🎯 استفاده در صفحات مختلف

### 1. Product Page
```tsx
import TryOnButton from "@/components/TryOn/TryOnButton";

<TryOnButton productType="lip" />
```

### 2. Product Gallery
```tsx
<div className="flex gap-2">
  <TryOnButton productType="lip" />
  <AddToCartButton />
</div>
```

---

## 📝 نکات مهم

1. **Masks:** فعلاً از ellipse ساده استفاده می‌شود
2. **Performance:** Canvas rendering بسیار سریع است
3. **Browser Support:** تمام مرورگرهای مدرن پشتیبانی می‌کنند
4. **Privacy:** بدون دسترسی دوربین

---

## 🚀 بهبودی‌های آینده

- [ ] Precise masks برای هر نوع محصول
- [ ] Advanced color adjustments
- [ ] Skin tone detection
- [ ] Share snapshots
- [ ] History of try-ons
- [ ] AR fallback

---

## 🧪 Testing

### Visual Regression
```typescript
test("should render color overlay correctly", () => {
  // Compare canvas output with baseline
});
```

### E2E
```typescript
test("should complete try-on flow", () => {
  // 1. Open modal
  // 2. Select model
  // 3. Select color
  // 4. View preview
  // 5. Download snapshot
});
```

---

**نسخه:** 1.0.0  
**آخرین به‌روزرسانی:** 27 نوامبر 2025
