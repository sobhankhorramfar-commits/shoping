import { motion } from "framer-motion";
import { Crown, Zap } from "lucide-react";
import { getTierConfig, LoyaltyTier } from "@/services/loyaltyApi";

interface LoyaltyBadgeProps {
  tier: LoyaltyTier;
  points: number;
  size?: "sm" | "md" | "lg";
  showPoints?: boolean;
}

const LoyaltyBadge = ({
  tier,
  points,
  size = "md",
  showPoints = true,
}: LoyaltyBadgeProps) => {
  const tierConfig = getTierConfig(tier);

  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base",
  };

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="flex items-center gap-2"
    >
      {/* Badge Circle */}
      <motion.div
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-bold text-white relative`}
        style={{ backgroundColor: tierConfig.color }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Glow effect for premium tiers */}
        {(tier === "gold" || tier === "premium") && (
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{
              boxShadow: [
                `0 0 10px ${tierConfig.color}`,
                `0 0 20px ${tierConfig.color}`,
                `0 0 10px ${tierConfig.color}`,
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}

        {/* Icon */}
        <div className="relative z-10">
          {tier === "premium" ? (
            <Crown className={iconSizes[size]} />
          ) : (
            <Zap className={iconSizes[size]} />
          )}
        </div>
      </motion.div>

      {/* Label and Points */}
      {showPoints && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-right"
        >
          <p className="text-xs font-semibold">{tierConfig.label}</p>
          <p className="text-xs text-muted-foreground">{points} امتیاز</p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default LoyaltyBadge;
