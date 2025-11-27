import AdminLayout from "@/components/Admin/AdminLayout";
import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";

const AdminReports = () => {
  return (
    <AdminLayout>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-2">گزارش‌ها</h1>
        <p className="text-muted-foreground mb-6">گزارش‌ها و تحلیلات</p>
        
        <div className="p-8 rounded-xl bg-white border border-border/40 text-center">
          <BarChart3 className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-muted-foreground">صفحهٔ گزارش‌ها در حال توسعه است</p>
        </div>
      </motion.div>
    </AdminLayout>
  );
};

export default AdminReports;
