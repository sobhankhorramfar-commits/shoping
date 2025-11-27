import { motion } from "framer-motion";
import { Menu, Bell, Settings, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AdminHeaderProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

const AdminHeader = ({ sidebarOpen, onToggleSidebar }: AdminHeaderProps) => {
  return (
    <motion.header
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-16 bg-white border-b border-border/40 flex items-center justify-between px-6 shadow-sm"
    >
      {/* Left */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleSidebar}
          className="rounded-lg"
        >
          <Menu className="w-5 h-5" />
        </Button>
        <h1 className="text-lg font-bold text-right">پنل مدیریت</h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 hover:bg-background/50 rounded-lg transition-colors"
        >
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </motion.button>

        {/* Settings */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 hover:bg-background/50 rounded-lg transition-colors"
        >
          <Settings className="w-5 h-5 text-muted-foreground" />
        </motion.button>

        {/* User Menu */}
        <div className="flex items-center gap-3 pl-3 border-l border-border/40">
          <div className="text-right text-sm">
            <p className="font-semibold">مدیر سیستم</p>
            <p className="text-xs text-muted-foreground">Admin</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[hsl(var(--rose-gold-mist))] to-[hsl(var(--champagne-blush))] flex items-center justify-center text-white font-bold text-sm">
            م
          </div>
        </div>

        {/* Logout */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5 text-muted-foreground hover:text-red-600" />
        </motion.button>
      </div>
    </motion.header>
  );
};

export default AdminHeader;
