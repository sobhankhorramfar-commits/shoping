import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp, ShoppingCart, AlertTriangle, RotateCcw } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import {
  getDashboardKPI,
  getSalesData,
  DashboardKPI,
  SalesData,
} from "@/services/adminApi";

const AdminDashboard = () => {
  const [kpi, setKpi] = useState<DashboardKPI | null>(null);
  const [salesData, setSalesData] = useState<SalesData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [kpiData, salesChartData] = await Promise.all([
          getDashboardKPI(),
          getSalesData("2025-11-20", "2025-11-26"),
        ]);
        setKpi(kpiData);
        setSalesData(salesChartData);
      } catch (error) {
        console.error("Error loading dashboard:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  if (isLoading || !kpi) {
    return (
      <div className="flex items-center justify-center py-12">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-3 border-border/40 border-t-[hsl(var(--rose-gold-mist))] rounded-full"
        />
      </div>
    );
  }

  const kpiCards = [
    {
      icon: TrendingUp,
      label: "درآمد امروز",
      value: `${(kpi.dailyRevenue / 1000000).toFixed(1)}M`,
      color: "from-blue-500 to-blue-600",
      trend: "+12%",
    },
    {
      icon: ShoppingCart,
      label: "سفارشات امروز",
      value: kpi.todayOrders,
      color: "from-green-500 to-green-600",
      trend: "+5%",
    },
    {
      icon: TrendingUp,
      label: "نرخ تبدیل",
      value: `${kpi.conversionRate}%`,
      color: "from-purple-500 to-purple-600",
      trend: "+2.1%",
    },
    {
      icon: AlertTriangle,
      label: "موجودی منفی",
      value: kpi.negativeInventory,
      color: "from-red-500 to-red-600",
      trend: "-3",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold">داشبورد</h1>
        <p className="text-muted-foreground mt-1">خوش‌آمدید به پنل مدیریت</p>
      </motion.div>

      {/* KPI Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {kpiCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-xl bg-white border border-border/40 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${card.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
                  {card.trend}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-1">{card.label}</p>
              <p className="text-2xl font-bold">{card.value}</p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Charts Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Sales Chart */}
        <motion.div
          className="lg:col-span-2 p-6 rounded-xl bg-white border border-border/40 shadow-sm hover:shadow-md transition-all"
          whileHover={{ y: -2 }}
        >
          <h2 className="text-lg font-bold mb-4">فروش هفتگی</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="hsl(var(--rose-gold-mist))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--rose-gold-mist))", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Stats */}
        <motion.div className="p-6 rounded-xl bg-white border border-border/40 shadow-sm space-y-4">
          <h2 className="text-lg font-bold">آمار سریع</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-background/50 rounded-lg">
              <span className="text-sm text-muted-foreground">میانگین سفارش</span>
              <span className="font-bold">{(kpi.avgOrderValue / 1000).toFixed(0)}K</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-background/50 rounded-lg">
              <span className="text-sm text-muted-foreground">نرخ بازگشت</span>
              <span className="font-bold text-red-600">{kpi.returnRate}%</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-background/50 rounded-lg">
              <span className="text-sm text-muted-foreground">موجودی منفی</span>
              <span className="font-bold text-orange-600">{kpi.negativeInventory}</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="p-6 rounded-xl bg-gradient-to-r from-[hsl(var(--rose-gold-mist)/0.1)] to-[hsl(var(--champagne-blush)/0.1)] border border-[hsl(var(--rose-gold-mist)/0.3)]"
      >
        <h2 className="text-lg font-bold mb-4">اقدامات سریع</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {[
            { label: "محصول جدید", icon: "➕" },
            { label: "سفارش جدید", icon: "📦" },
            { label: "گزارش صادر کن", icon: "📊" },
            { label: "تنظیمات", icon: "⚙️" },
          ].map((action, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-4 rounded-lg bg-white hover:bg-background/50 border border-border/40 transition-all text-center"
            >
              <div className="text-2xl mb-2">{action.icon}</div>
              <p className="text-sm font-medium">{action.label}</p>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
