import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Tag,
  BarChart3,
  Settings,
  FileText,
  Warehouse,
  MessageSquare,
  Palette,
} from "lucide-react";

interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  badge?: number;
}

const AdminSidebar = () => {
  const location = useLocation();

  const navItems: NavItem[] = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: "داشبورد", href: "/admin" },
    { icon: <Package className="w-5 h-5" />, label: "محصولات", href: "/admin/products" },
    { icon: <ShoppingCart className="w-5 h-5" />, label: "سفارشات", href: "/admin/orders", badge: 5 },
    { icon: <Users className="w-5 h-5" />, label: "کاربران", href: "/admin/users" },
    { icon: <Palette className="w-5 h-5" />, label: "برندها", href: "/admin/brands" },
    { icon: <Tag className="w-5 h-5" />, label: "تخفیف‌ها", href: "/admin/promotions" },
    { icon: <Warehouse className="w-5 h-5" />, label: "انبار", href: "/admin/inventory" },
    { icon: <BarChart3 className="w-5 h-5" />, label: "گزارش‌ها", href: "/admin/reports" },
    { icon: <FileText className="w-5 h-5" />, label: "محتوا", href: "/admin/content" },
    { icon: <MessageSquare className="w-5 h-5" />, label: "پشتیبانی", href: "/admin/support" },
    { icon: <Settings className="w-5 h-5" />, label: "تنظیمات", href: "/admin/settings" },
  ];

  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
      className="w-64 h-screen bg-white border-l border-border/40 flex flex-col overflow-y-auto"
    >
      {/* Logo */}
      <div className="p-6 border-b border-border/40">
        <div className="flex items-center justify-end gap-3">
          <div>
            <h2 className="font-bold text-lg">پنل مدیریت</h2>
            <p className="text-xs text-muted-foreground">فروشگاه آرایشی</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(var(--rose-gold-mist))] to-[hsl(var(--champagne-blush))] flex items-center justify-center text-white font-bold">
            ✨
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item, index) => {
          const isActive = location.pathname === item.href;
          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                to={item.href}
                className={`flex items-center justify-between px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-[hsl(var(--rose-gold-mist)/0.2)] to-[hsl(var(--champagne-blush)/0.2)] border-r-4 border-[hsl(var(--rose-gold-mist))]"
                    : "hover:bg-background/50"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={
                      isActive
                        ? "text-[hsl(var(--rose-gold-mist))]"
                        : "text-muted-foreground"
                    }
                  >
                    {item.icon}
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      isActive ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {item.label}
                  </span>
                </span>
                {item.badge && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="px-2 py-1 text-xs font-bold text-white bg-red-500 rounded-full"
                  >
                    {item.badge}
                  </motion.span>
                )}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border/40 space-y-2">
        <p className="text-xs text-muted-foreground text-center">
          نسخهٔ 1.0.0
        </p>
        <p className="text-xs text-muted-foreground text-center">
          آخرین بروزرسانی: 27 نوامبر 2025
        </p>
      </div>
    </motion.aside>
  );
};

export default AdminSidebar;
