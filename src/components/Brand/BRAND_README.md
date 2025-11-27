# 📖 Brand Magazine Page

## معرفی

صفحهٔ مجلهٔ برند برای تعریف داستان برند و محصولات آن به شکل ویرایشی و جذاب.

---

## 📁 ساختار

```
src/components/Brand/
├── MagazineHero.tsx        # هیرو با داستان برند
├── Lookbook.tsx            # گالری تصاویر ویرایشی
├── Timeline.tsx            # تاریخچهٔ برند
└── BRAND_README.md         # این فایل

src/services/
└── brandMagazineApi.ts     # API و Data Models
```

---

## 🔧 کامپوننت‌ها

### MagazineHero

```tsx
import MagazineHero from "@/components/Brand/MagazineHero";

<MagazineHero brand={brandData} />
```

**ویژگی‌ها:**
- Hero image with parallax
- Brand logo
- Story subtitle
- Tagline
- Social links
- Scroll indicator

### Lookbook

```tsx
import Lookbook from "@/components/Brand/Lookbook";

<Lookbook images={brandData.lookbook} />
```

**ویژگی‌ها:**
- Grid layout (1-4 columns)
- Hover overlay with captions
- Number badges
- Responsive design
- Staggered animations

### Timeline

```tsx
import Timeline from "@/components/Brand/Timeline";

<Timeline events={brandData.timeline} />
```

**ویژگی‌ها:**
- Vertical timeline
- Alternating layout
- Year display
- Event descriptions
- Optional images
- Animated dots

---

## 📊 Data Model

```typescript
interface BrandMagazine {
  slug: string;
  name: string;
  logo: string;
  heroImage: string;
  story: BrandStory;
  editorPicks: CuratedProduct[];
  lookbook: BrandImage[];
  timeline: TimelineEvent[];
  relatedProducts: CuratedProduct[];
  tagline: string;
  socialLinks?: {
    instagram?: string;
    website?: string;
    twitter?: string;
  };
}

interface BrandStory {
  title: string;
  subtitle: string;
  content: string;
  foundedYear: number;
  founder: string;
  mission: string;
}

interface TimelineEvent {
  id: string;
  year: number;
  title: string;
  description: string;
  image?: string;
}

interface BrandImage {
  id: string;
  url: string;
  alt: string;
  caption?: string;
  category: "hero" | "lookbook" | "editorial";
}
```

---

## 📍 استفاده

### صفحهٔ برند:

```tsx
import { useParams } from "react-router-dom";
import { getBrandMagazine } from "@/services/brandMagazineApi";
import MagazineHero from "@/components/Brand/MagazineHero";
import Lookbook from "@/components/Brand/Lookbook";
import Timeline from "@/components/Brand/Timeline";

const BrandPage = () => {
  const { slug } = useParams();
  const [brand, setBrand] = useState(null);

  useEffect(() => {
    const loadBrand = async () => {
      const data = await getBrandMagazine(slug);
      setBrand(data);
    };
    loadBrand();
  }, [slug]);

  if (!brand) return <div>Loading...</div>;

  return (
    <div className="space-y-20">
      <MagazineHero brand={brand} />
      <Lookbook images={brand.lookbook} />
      <Timeline events={brand.timeline} />
    </div>
  );
};
```

---

## 🎨 Editorial Guidelines

### Hero Image:
- Size: 1200x600px (minimum)
- Format: JPG/WebP
- Alt text: Required
- Aspect ratio: 2:1

### Lookbook Images:
- Size: 500x600px (minimum)
- Format: JPG/WebP
- Alt text: Required
- Aspect ratio: 3:4 (portrait)
- Count: 4-8 images

### Timeline Images:
- Size: 400x300px (minimum)
- Format: JPG/WebP
- Alt text: Required
- Optional for timeline events

---

## 📝 Content Guidelines

### Brand Story:
- Title: 50 characters max
- Subtitle: 80 characters max
- Content: 300-500 words
- Founded year: Required
- Founder: Required
- Mission: 50 characters max

### Timeline Events:
- Year: Required
- Title: 50 characters max
- Description: 100-200 words
- Image: Optional

### Lookbook Captions:
- Caption: 50 characters max
- Alt text: 100 characters max
- Required for accessibility

---

## ♿ Accessibility

- ✅ Alt text for all images
- ✅ Readable captions
- ✅ Semantic HTML
- ✅ Keyboard navigable
- ✅ Color not only indicator
- ✅ Sufficient contrast

---

## 🎬 Motion

- **Hero:** Parallax + fade-in
- **Lookbook:** Staggered animations + hover effects
- **Timeline:** Staggered reveals + dot animations
- **Scroll:** Smooth transitions

---

## 📋 Sample Brands

### 1. لاکچری کازمتیکس
- Founded: 1995
- Founder: مارتین دوپون
- Mission: زیبایی طبیعی برای همه
- Products: 3 editor picks

### 2. انقلاب مراقبت پوست
- Founded: 2010
- Founder: دکتر سارا جانسون
- Mission: پوست سالم برای همه
- Products: 3 editor picks

### 3. رویای عطر
- Founded: 2005
- Founder: پیر برنار
- Mission: عطر برای هر روح
- Products: 3 editor picks

---

## 🔌 CMS Integration

### Fields Required:
- Brand name
- Logo URL
- Hero image URL
- Story (title, subtitle, content, founder, year, mission)
- Editor picks (3-5 products)
- Lookbook images (4-8 images with captions)
- Timeline events (3-5 events)
- Related products (2-5 products)
- Tagline
- Social links (optional)

### Validation:
- All images must have alt text
- All text fields must be filled
- URLs must be valid
- Year must be 4 digits

---

## 📊 Analytics Events

```typescript
analytics.track("brand_page_viewed", {
  brandSlug: slug,
  brandName: brand.name,
});

analytics.track("lookbook_image_viewed", {
  brandSlug: slug,
  imageIndex: index,
});

analytics.track("editor_pick_clicked", {
  brandSlug: slug,
  productId: product.id,
});
```

---

## 🚀 بهبودی‌های آینده

- [ ] Video content
- [ ] Interactive lookbook
- [ ] User reviews
- [ ] Wishlist integration
- [ ] Social sharing
- [ ] Newsletter signup

---

**نسخه:** 1.0.0  
**آخرین به‌روزرسانی:** 27 نوامبر 2025
