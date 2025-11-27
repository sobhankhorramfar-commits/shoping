import AdminLayout from "@/components/Admin/AdminLayout";
import { motion } from "framer-motion";
import { Palette } from "lucide-react";

const AdminBrands = () => {
  return (
    <AdminLayout>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-2">برندها</h1>
        <p className="text-muted-foreground mb-6">مدیریت برندها و صفحات برند</p>
        
        <div className="p-8 rounded-xl bg-white border border-border/40 text-center">
          <Palette className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-muted-foreground">صفحهٔ برندها در حال توسعه است</p>
        </div>
      </motion.div>
    </AdminLayout>
  );
};

export default AdminBrands;
