# 🎯 پنل مدیریت Ultra-Premium - فروشگاه آرایشی

## 📋 فهرست مطالب

1. [معرفی](#معرفی)
2. [ساختار پروژه](#ساختار-پروژه)
3. [نصب و راه‌اندازی](#نصب-و-راه‌اندازی)
4. [ماژول‌ها و ویژگی‌ها](#ماژول‌ها-و-ویژگی‌ها)
5. [API Endpoints](#api-endpoints)
6. [امنیت و RBAC](#امنیت-و-rbac)
7. [دیتابیس](#دیتابیس)
8. [تنظیمات](#تنظیمات)
9. [تست‌ها](#تست‌ها)
10. [استقرار](#استقرار)

---

## معرفی

پنل مدیریت Ultra-Premium برای فروشگاه آنلاین لوازم آرایشی فارسی (RTL) است. این پنل شامل:

- ✅ مدیریت کامل محصولات (CRUD، متغیرها، تصاویر)
- ✅ مدیریت سفارشات و لاجستیک
- ✅ مدیریت کاربران و نقش‌ها (RBAC)
- ✅ مدیریت برندها و صفحات برند
- ✅ مدیریت تخفیف‌ها و کمپین‌ها
- ✅ مدیریت انبار و موجودی
- ✅ گزارش‌ها و تحلیلات
- ✅ مدیریت محتوا (CMS)
- ✅ پشتیبانی و تیکت‌ها
- ✅ Audit Logs و Security
- ✅ تنظیمات سیستمی و Integrations

---

## ساختار پروژه

```
admin-frontend/
├── src/
│   ├── components/
│   │   └── Admin/
│   │       ├── AdminLayout.tsx
│   │       ├── AdminHeader.tsx
│   │       ├── AdminSidebar.tsx
│   │       ├── AdminDashboard.tsx
│   │       ├── ProductsList.tsx
│   │       ├── ProductEditor.tsx
│   │       ├── OrdersList.tsx
│   │       ├── OrderDetails.tsx
│   │       ├── UsersList.tsx
│   │       ├── BrandEditor.tsx
│   │       ├── PromotionManager.tsx
│   │       ├── InventoryDashboard.tsx
│   │       ├── ReportsPage.tsx
│   │       ├── ContentManager.tsx
│   │       ├── SupportInbox.tsx
│   │       ├── SettingsPage.tsx
│   │       └── AuditLogs.tsx
│   ├── services/
│   │   └── adminApi.ts
│   └── pages/
│       ├── AdminDashboard.tsx
│       ├── AdminProducts.tsx
│       ├── AdminOrders.tsx
│       └── ...
├── package.json
├── tsconfig.json
└── tailwind.config.ts

admin-backend/
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   ├── products/
│   │   ├── orders/
│   │   ├── users/
│   │   ├── brands/
│   │   ├── promotions/
│   │   ├── inventory/
│   │   ├── reports/
│   │   ├── content/
│   │   ├── support/
│   │   └── audit/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeds/
│   ├── config/
│   └── main.ts
├── package.json
├── tsconfig.json
└── docker-compose.yml
```

---

## نصب و راه‌اندازی

### پیش‌نیازها

- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- Docker (اختیاری)

### Frontend

```bash
cd admin-frontend
npm install
npm run dev
```

### Backend

```bash
cd admin-backend
npm install
npm run typeorm migration:run
npm run seed
npm run start:dev
```

### Docker Compose

```bash
docker-compose up -d
```

---

## ماژول‌ها و ویژگی‌ها

### 1. داشبورد (Dashboard)

**صفحهٔ اصلی:**
- KPI Cards: درآمد روزانه، سفارشات، نرخ تبدیل، موجودی منفی
- نمودار فروش (Line Chart)
- جدول آخرین سفارشات
- هشدارها (Low Stock, Failed Payments)
- Quick Actions

**Endpoints:**
```
GET /admin/api/dashboard/overview
GET /admin/api/dashboard/sales?from=&to=&group_by=day|month
```

### 2. محصولات (Products)

**ویژگی‌ها:**
- لیست محصولات با جستجو و فیلتر
- ویرایش سریع (Inline Edit)
- Modal ویرایش تفصیلی
- Gallery Manager (Drag & Drop)
- Variant Management
- قیمت‌گذاری و تخفیف

**Endpoints:**
```
GET /admin/api/products?search=&brand=&category=&page=
POST /admin/api/products
GET /admin/api/products/:id
PUT /admin/api/products/:id
DELETE /admin/api/products/:id
POST /admin/api/products/:id/images
POST /admin/api/products/bulk-upload
```

### 3. سفارشات (Orders)

**ویژگی‌ها:**
- لیست سفارشات با فیلتر
- صفحهٔ سفارش: Timeline، Notes، Payment Details
- Shipping Label Generator
- Refund Management
- Tracking Code Integration

**Endpoints:**
```
GET /admin/api/orders?status=&from=&to=&page=
GET /admin/api/orders/:id
POST /admin/api/orders/:id/status
POST /admin/api/orders/:id/refund
POST /admin/api/orders/:id/shipping-label
```

### 4. کاربران و نقش‌ها (Users & Roles)

**نقش‌ها:**
- Admin: دسترسی کامل
- Manager: مدیریت محصولات و سفارشات
- Support: پشتیبانی و تیکت‌ها
- ContentEditor: مدیریت محتوا
- Logistics: مدیریت ارسال

**Endpoints:**
```
GET /admin/api/users
POST /admin/api/users
PUT /admin/api/users/:id/role
DELETE /admin/api/users/:id
GET /admin/api/roles
POST /admin/api/roles
```

### 5. برندها (Brands)

**ویژگی‌ها:**
- Brand Profile
- Logo و Hero Image
- Brand Config (Colors, Animation)
- Story و Mission
- Featured Flag

**Endpoints:**
```
GET /admin/api/brands
POST /admin/api/brands
GET /admin/api/brands/:id
PUT /admin/api/brands/:id
```

### 6. تخفیف‌ها و کمپین‌ها (Promotions)

**ویژگی‌ها:**
- Coupon Generator
- Rules Engine
- Time Windows
- Usage Limits
- Category Restrictions

**Endpoints:**
```
GET /admin/api/promotions/coupons
POST /admin/api/promotions/coupons
PUT /admin/api/promotions/coupons/:id
DELETE /admin/api/promotions/coupons/:id
```

### 7. انبار (Inventory)

**ویژگی‌ها:**
- Inventory Dashboard
- Low-Stock Alerts
- Stock Adjustments
- Stock History
- Negative Inventory Warnings

**Endpoints:**
```
GET /admin/api/inventory/dashboard
GET /admin/api/inventory/alerts
POST /admin/api/inventory/adjustments
GET /admin/api/inventory/history
```

### 8. گزارش‌ها (Reports)

**گزارش‌های موجود:**
- Sales Reports
- Returns & Refunds
- Top Products
- Cohort Analysis
- Customer Lifetime Value

**Endpoints:**
```
GET /admin/api/reports/sales?from=&to=
GET /admin/api/reports/returns
GET /admin/api/reports/top-products
POST /admin/api/export
```

### 9. محتوا (CMS)

**ویژگی‌ها:**
- مدیریت بنرها
- صفحات استاتیک (WYSIWYG)
- Blog Posts
- SEO Fields

**Endpoints:**
```
GET /admin/api/content/banners
POST /admin/api/content/banners
GET /admin/api/content/pages
POST /admin/api/content/pages
```

### 10. پشتیبانی (Support)

**ویژگی‌ها:**
- Ticket Inbox
- Assign to Agent
- Internal Notes
- SLA Timers
- Canned Responses

**Endpoints:**
```
GET /admin/api/support/tickets
POST /admin/api/support/tickets/:id/assign
POST /admin/api/support/tickets/:id/note
```

### 11. تنظیمات (Settings)

**تنظیمات:**
- Payment Gateway Config
- SMS Gateway Config
- Shipping Providers
- Tax Rules
- Admin Users
- Webhooks

**Endpoints:**
```
GET /admin/api/settings
PUT /admin/api/settings
```

---

## API Endpoints

### Authentication

```
POST /admin/api/auth/login
{
  "phone": "09123456789",
  "password": "password123"
}

Response:
{
  "accessToken": "jwt_token",
  "refreshToken": "refresh_token",
  "expiresIn": 3600
}
```

### Products

```
GET /admin/api/products/{id}

Response:
{
  "id": "uuid",
  "sku": "ABC-001",
  "titleFa": "رژ لب مدل x",
  "slug": "x-lipstick",
  "brand": { "id": "uuid", "name": "BrandName" },
  "categories": ["آرایش لب", "پر فروش"],
  "variants": [
    {
      "id": "uuid",
      "sku": "ABC-001-RED",
      "optionValues": { "color": "قرمز" },
      "price": 120000,
      "inventory": 12
    }
  ],
  "images": ["https://cdn.site/....webp"],
  "price": 120000,
  "salePrice": 99000,
  "attributes": { "skin_suitable": ["خشک", "نرمال"] },
  "createdAt": "2025-01-01T12:00:00Z"
}
```

---

## امنیت و RBAC

### Authentication

- JWT Tokens
- Refresh Token Rotation
- 2FA (TOTP / SMS OTP)
- Session Management

### Authorization (RBAC)

```typescript
interface Permission {
  manage_products
  manage_orders
  manage_users
  manage_settings
  view_reports
  manage_content
}

interface Role {
  admin: all permissions
  manager: manage_products, manage_orders
  support: view_orders, manage_tickets
  content_editor: manage_content
  logistics: manage_orders (shipping only)
}
```

### Security Measures

- ✅ CSRF Protection
- ✅ Rate Limiting
- ✅ Input Sanitization
- ✅ SQL Injection Prevention
- ✅ XSS Protection
- ✅ CORS Configuration
- ✅ Helmet Middleware
- ✅ Secure Cookies
- ✅ HSTS Headers
- ✅ CSP Headers

### Audit Logging

```
Every write operation logs:
- Actor ID
- Entity Type
- Entity ID
- Action (create/update/delete)
- Before/After Diff
- Timestamp
```

---

## دیتابیس

### Schema

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY,
  phone VARCHAR UNIQUE,
  name VARCHAR,
  email VARCHAR,
  role VARCHAR,
  password_hash VARCHAR,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Products
CREATE TABLE products (
  id UUID PRIMARY KEY,
  sku VARCHAR UNIQUE,
  title_fa TEXT,
  slug VARCHAR UNIQUE,
  brand_id UUID REFERENCES brands(id),
  category_id UUID REFERENCES categories(id),
  price NUMERIC,
  sale_price NUMERIC,
  available BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Orders
CREATE TABLE orders (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  total NUMERIC,
  status VARCHAR,
  payment_status VARCHAR,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Audit Logs
CREATE TABLE audit_logs (
  id BIGSERIAL PRIMARY KEY,
  actor_id UUID,
  entity_type VARCHAR,
  entity_id UUID,
  action VARCHAR,
  diff JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

### Migrations

```bash
npm run typeorm migration:generate -- -n CreateUsersTable
npm run typeorm migration:run
npm run typeorm migration:revert
```

---

## تنظیمات

### Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/admin_db

# Redis
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=3600

# S3
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_S3_BUCKET=your_bucket

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASS=your_password

# SMS
SMS_PROVIDER=your_provider
SMS_API_KEY=your_key

# Admin
ADMIN_URL=http://localhost:3000
API_URL=http://localhost:3001
```

---

## تست‌ها

### Unit Tests

```bash
npm run test
npm run test:watch
npm run test:coverage
```

### Integration Tests

```bash
npm run test:integration
```

### E2E Tests

```bash
npm run test:e2e
```

### Test Coverage

- ✅ Services: 80%+
- ✅ Controllers: 70%+
- ✅ Utils: 90%+

---

## استقرار

### Docker

```bash
docker build -t admin-panel .
docker run -p 3000:3000 admin-panel
```

### Kubernetes

```bash
kubectl apply -f k8s/
```

### CI/CD

```yaml
# GitHub Actions
- Lint
- Tests
- Build
- E2E
- Docker Build
- Deploy
```

---

## شرایط پذیرش تحویل

- ✅ تمام صفحات در زمان قابل‌قبول بارگذاری شوند
- ✅ تمام جریان‌های حیاتی توسط تست‌های خودکار پوشش داده شوند
- ✅ RBAC در سمت سرور و کلاینت اعمال شود
- ✅ Audit Logs تمام عملیات نوشتاری را ثبت کنند
- ✅ Bulk Imports به صورت ناهمزمان پردازش شوند
- ✅ Media Manager تصاویر Responsive را پشتیبانی کند
- ✅ مراحل Backup & Restore مستند شده و کار کنند

---

## تماس و پشتیبانی

- 📧 Email: admin@beautyshop.ir
- 📱 Phone: +98 (0) 123 456 789
- 🐛 Issues: GitHub Issues

---

**نسخهٔ:** 1.0.0  
**آخرین به‌روزرسانی:** 27 نوامبر 2025  
**وضعیت:** 🚀 در حال توسعه
