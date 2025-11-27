import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import {
  getNightModePreference,
  setNightModePreference,
  prefersReducedMotion,
} from "@/services/nightShowcaseApi";

interface NightActivatorProps {
  onToggle: (isNightMode: boolean) => void;
  className?: string;
}

const NightActivator = ({ onToggle, className = "" }: NightActivatorProps) => {
  const [isNightMode, setIsNightMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const reducedMotion = prefersReducedMotion();

  useEffect(() => {
    // Load preference on mount
    const preference = getNightModePreference();
    setIsNightMode(preference);
    onToggle(preference);
    setIsLoading(false);
  }, [onToggle]);

  const handleToggle = () => {
    const newState = !isNightMode;
    setIsNightMode(newState);
    setNightModePreference(newState);
    onToggle(newState);
  };

  if (isLoading) return null;

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleToggle}
      className={`relative flex items-center gap-2 px-3 py-2 rounded-full border transition-all ${
        isNightMode
          ? "border-[hsl(var(--rose-gold-mist))] bg-[hsl(var(--rose-gold-mist)/0.1)]"
          : "border-border/60 hover:border-border/80 bg-background/50"
      } ${className}`}
      title={isNightMode ? "خروج از حالت شب" : "ورود به حالت شب"}
    >
      {/* Icon */}
      <motion.div
        animate={{ rotate: isNightMode ? 180 : 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.3 }}
      >
        {isNightMode ? (
          <Moon className="w-4 h-4 text-[hsl(var(--rose-gold-mist))]" />
        ) : (
          <Sun className="w-4 h-4 text-muted-foreground" />
        )}
      </motion.div>

      {/* Label */}
      <span className="text-xs font-medium hidden sm:inline">
        {isNightMode ? "شب" : "روز"}
      </span>

      {/* Glow effect when active */}
      {isNightMode && !reducedMotion && (
        <motion.div
          className="absolute inset-0 rounded-full bg-[hsl(var(--rose-gold-mist))] opacity-20 blur-lg"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ pointerEvents: "none" }}
        />
      )}
    </motion.button>
  );
};

export default NightActivator;
