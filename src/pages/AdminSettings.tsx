import AdminLayout from "@/components/Admin/AdminLayout";
import { motion } from "framer-motion";
import { Settings } from "lucide-react";

const AdminSettings = () => {
  return (
    <AdminLayout>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-2">تنظیمات</h1>
        <p className="text-muted-foreground mb-6">تنظیمات سیستمی و Integrations</p>
        
        <div className="p-8 rounded-xl bg-white border border-border/40 text-center">
          <Settings className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-muted-foreground">صفحهٔ تنظیمات در حال توسعه است</p>
        </div>
      </motion.div>
    </AdminLayout>
  );
};

export default AdminSettings;
