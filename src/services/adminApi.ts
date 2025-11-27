// Admin Panel API Service - Core Types & Mock Data

// ============ AUTH & RBAC ============
export type UserRole = "admin" | "manager" | "support" | "content_editor" | "logistics";

export interface Permission {
  id: string;
  name: string;
  description: string;
  category: "products" | "orders" | "users" | "settings" | "reports" | "content";
}

export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
  createdAt: string;
}

export interface AdminUser {
  id: string;
  phone: string;
  name: string;
  email?: string;
  role: UserRole;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  twoFactorEnabled?: boolean;
}

export interface AuthToken {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

// ============ PRODUCTS ============
export interface ProductVariant {
  id: string;
  sku: string;
  optionValues: Record<string, string>; // {color: "قرمز", size: "30ml"}
  price: number;
  inventory: number;
  barcode?: string;
  weight?: number;
}

export interface Product {
  id: string;
  sku: string;
  titleFa: string;
  slug: string;
  shortDesc: string;
  longDesc: string;
  brandId: string;
  categoryIds: string[];
  attributes: Record<string, string[]>;
  price: number;
  salePrice?: number;
  salePriceStart?: string;
  salePriceEnd?: string;
  images: string[];
  variants: ProductVariant[];
  available: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

// ============ ORDERS ============
export type OrderStatus = "pending" | "paid" | "shipped" | "delivered" | "cancelled" | "refunded";
export type PaymentStatus = "pending" | "completed" | "failed" | "refunded";

export interface OrderItem {
  productId: string;
  variantId?: string;
  quantity: number;
  price: number;
  title: string;
}

export interface ShippingInfo {
  recipientName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  trackingCode?: string;
  courier?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  shippingInfo: ShippingInfo;
  notes?: string;
  internalNotes?: string;
  createdAt: string;
  updatedAt: string;
}

// ============ BRANDS ============
export interface BrandConfig {
  primaryColor: string;
  secondaryColor: string;
  animationSpeed: "slow" | "normal" | "fast";
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  heroImage: string;
  story: string;
  founder: string;
  foundedYear: number;
  mission: string;
  config: BrandConfig;
  isFeatured: boolean;
  createdAt: string;
}

// ============ INVENTORY ============
export interface InventoryAlert {
  id: string;
  productId: string;
  variantId?: string;
  currentStock: number;
  threshold: number;
  alertType: "low_stock" | "out_of_stock";
  createdAt: string;
}

export interface StockAdjustment {
  id: string;
  productId: string;
  variantId?: string;
  oldQuantity: number;
  newQuantity: number;
  reason: string;
  adjustedBy: string;
  createdAt: string;
}

// ============ PROMOTIONS ============
export interface Coupon {
  id: string;
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minCartValue?: number;
  maxUsage?: number;
  usageCount: number;
  validFrom: string;
  validTo: string;
  includeCategories?: string[];
  excludeCategories?: string[];
  isActive: boolean;
  createdAt: string;
}

// ============ DASHBOARD KPI ============
export interface DashboardKPI {
  dailyRevenue: number;
  todayOrders: number;
  conversionRate: number;
  negativeInventory: number;
  returnRate: number;
  avgOrderValue: number;
}

export interface SalesData {
  date: string;
  revenue: number;
  orders: number;
}

// ============ AUDIT LOG ============
export interface AuditLog {
  id: string;
  actorId: string;
  entityType: string;
  entityId: string;
  action: "create" | "update" | "delete";
  diff: Record<string, any>;
  createdAt: string;
}

// ============ MOCK DATA ============

export const MOCK_ADMIN_USER: AdminUser = {
  id: "admin_001",
  phone: "09123456789",
  name: "مدیر سیستم",
  email: "admin@beautyshop.ir",
  role: "admin",
  isActive: true,
  lastLogin: new Date().toISOString(),
  createdAt: "2024-01-01T00:00:00Z",
  twoFactorEnabled: true,
};

export const MOCK_PERMISSIONS: Permission[] = [
  {
    id: "perm_001",
    name: "مدیریت محصولات",
    description: "ایجاد، ویرایش و حذف محصولات",
    category: "products",
  },
  {
    id: "perm_002",
    name: "مدیریت سفارشات",
    description: "مشاهده و ویرایش سفارشات",
    category: "orders",
  },
  {
    id: "perm_003",
    name: "مدیریت کاربران",
    description: "ایجاد و مدیریت کاربران",
    category: "users",
  },
  {
    id: "perm_004",
    name: "مشاهدهٔ گزارش‌ها",
    description: "دسترسی به گزارش‌های مالی",
    category: "reports",
  },
];

export const MOCK_DASHBOARD_KPI: DashboardKPI = {
  dailyRevenue: 15000000,
  todayOrders: 42,
  conversionRate: 3.2,
  negativeInventory: 5,
  returnRate: 2.1,
  avgOrderValue: 357142,
};

export const MOCK_SALES_DATA: SalesData[] = [
  { date: "2025-11-20", revenue: 12000000, orders: 35 },
  { date: "2025-11-21", revenue: 14500000, orders: 40 },
  { date: "2025-11-22", revenue: 13200000, orders: 38 },
  { date: "2025-11-23", revenue: 16800000, orders: 45 },
  { date: "2025-11-24", revenue: 15000000, orders: 42 },
  { date: "2025-11-25", revenue: 18500000, orders: 50 },
  { date: "2025-11-26", revenue: 17200000, orders: 48 },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod_001",
    sku: "ABC-001",
    titleFa: "رژ لب کلاسیک قرمز",
    slug: "red-lipstick-classic",
    shortDesc: "رژ لب جاودانی برای تمام مناسبت‌ها",
    longDesc: "رژ لب با فرمول طبیعی و ماندگار",
    brandId: "brand_001",
    categoryIds: ["cat_001"],
    attributes: { skinType: ["خشک", "نرمال"], concern: ["رنگ"] },
    price: 250000,
    salePrice: 199000,
    salePriceStart: "2025-11-20",
    salePriceEnd: "2025-11-30",
    images: ["https://via.placeholder.com/400x500?text=Lipstick"],
    variants: [
      {
        id: "var_001",
        sku: "ABC-001-RED",
        optionValues: { color: "قرمز" },
        price: 250000,
        inventory: 45,
        barcode: "1234567890",
      },
    ],
    available: true,
    isFeatured: true,
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2025-11-26T00:00:00Z",
  },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: "order_001",
    userId: "user_001",
    items: [
      {
        productId: "prod_001",
        variantId: "var_001",
        quantity: 1,
        price: 199000,
        title: "رژ لب کلاسیک قرمز",
      },
    ],
    total: 199000,
    status: "paid",
    paymentStatus: "completed",
    shippingInfo: {
      recipientName: "علی احمدی",
      phone: "09123456789",
      address: "تهران، خیابان انقلاب",
      city: "تهران",
      postalCode: "1234567",
      trackingCode: "TRK123456",
      courier: "پست ایران",
    },
    createdAt: "2025-11-26T10:30:00Z",
    updatedAt: "2025-11-26T10:30:00Z",
  },
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  {
    id: "log_001",
    actorId: "admin_001",
    entityType: "product",
    entityId: "prod_001",
    action: "update",
    diff: { salePrice: { old: 220000, new: 199000 } },
    createdAt: "2025-11-26T10:00:00Z",
  },
];

// ============ API FUNCTIONS ============

// Dashboard
export const getDashboardKPI = async (): Promise<DashboardKPI> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return MOCK_DASHBOARD_KPI;
};

export const getSalesData = async (
  from: string,
  to: string
): Promise<SalesData[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return MOCK_SALES_DATA;
};

// Products
export const getProducts = async (
  page: number = 1,
  limit: number = 20,
  search?: string,
  filters?: Record<string, any>
): Promise<{ data: Product[]; total: number }> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { data: MOCK_PRODUCTS, total: 1 };
};

export const getProductById = async (id: string): Promise<Product | null> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return MOCK_PRODUCTS.find((p) => p.id === id) || null;
};

export const createProduct = async (data: Partial<Product>): Promise<Product> => {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return { ...data, id: "prod_new", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } as Product;
};

export const updateProduct = async (
  id: string,
  data: Partial<Product>
): Promise<Product> => {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const product = MOCK_PRODUCTS.find((p) => p.id === id);
  if (!product) throw new Error("Product not found");
  return { ...product, ...data, updatedAt: new Date().toISOString() };
};

export const deleteProduct = async (id: string): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
};

// Orders
export const getOrders = async (
  page: number = 1,
  limit: number = 20,
  filters?: Record<string, any>
): Promise<{ data: Order[]; total: number }> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { data: MOCK_ORDERS, total: 1 };
};

export const getOrderById = async (id: string): Promise<Order | null> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return MOCK_ORDERS.find((o) => o.id === id) || null;
};

export const updateOrderStatus = async (
  id: string,
  status: OrderStatus,
  note?: string
): Promise<Order> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const order = MOCK_ORDERS.find((o) => o.id === id);
  if (!order) throw new Error("Order not found");
  return { ...order, status, internalNotes: note, updatedAt: new Date().toISOString() };
};

// Audit Logs
export const getAuditLogs = async (
  page: number = 1,
  limit: number = 50,
  filters?: Record<string, any>
): Promise<{ data: AuditLog[]; total: number }> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { data: MOCK_AUDIT_LOGS, total: 1 };
};

// Auth
export const loginAdmin = async (
  phone: string,
  password: string
): Promise<AuthToken> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  if (phone === "09123456789" && password === "admin123") {
    return {
      accessToken: "mock_access_token_" + Date.now(),
      refreshToken: "mock_refresh_token_" + Date.now(),
      expiresIn: 3600,
    };
  }
  throw new Error("Invalid credentials");
};

export const getCurrentUser = async (): Promise<AdminUser> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return MOCK_ADMIN_USER;
};
