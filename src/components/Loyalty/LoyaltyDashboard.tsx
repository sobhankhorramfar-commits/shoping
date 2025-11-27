import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Gift, TrendingUp, Zap } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LoyaltyBadge from "./LoyaltyBadge";
import RewardsShop from "./RewardsShop";
import {
  getUserLoyalty,
  getTierProgress,
  getTierConfig,
  UserLoyalty,
} from "@/services/loyaltyApi";

interface LoyaltyDashboardProps {
  userId: string;
}

const LoyaltyDashboard = ({ userId }: LoyaltyDashboardProps) => {
  const [loyalty, setLoyalty] = useState<UserLoyalty | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadLoyalty = async () => {
      setIsLoading(true);
      try {
        const data = await getUserLoyalty(userId);
        setLoyalty(data);
      } catch (error) {
        console.error("Error loading loyalty data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadLoyalty();
  }, [userId]);

  if (isLoading || !loyalty) {
    return (
      <div className="flex items-center justify-center py-12">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-6 h-6 border-2 border-border/40 border-t-[hsl(var(--rose-gold-mist))] rounded-full"
        />
      </div>
    );
  }

  const tierProgress = getTierProgress(loyalty.totalPoints);
  const tierConfig = getTierConfig(loyalty.tier);
  const nextTierConfig = tierProgress.nextTier
    ? getTierConfig(tierProgress.nextTier)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">برنامهٔ وفاداری</h2>

        {/* Tier Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="p-6 rounded-xl bg-gradient-to-br from-[hsl(var(--rose-gold-mist)/0.1)] to-[hsl(var(--champagne-blush)/0.1)] border border-[hsl(var(--rose-gold-mist)/0.3)]"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">سطح فعلی</p>
              <LoyaltyBadge
                tier={loyalty.tier}
                points={loyalty.currentPoints}
                size="lg"
              />
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-[hsl(var(--rose-gold-mist))]">
                {loyalty.currentPoints.toLocaleString("fa-IR")}
              </p>
              <p className="text-xs text-muted-foreground">امتیاز</p>
            </div>
          </div>

          {/* Progress Bar */}
          {nextTierConfig && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">
                  {nextTierConfig.label} تا
                </span>
                <span className="font-semibold">
                  {(
                    nextTierConfig.minPoints - loyalty.totalPoints
                  ).toLocaleString("fa-IR")}{" "}
                  امتیاز دیگر
                </span>
              </div>
              <motion.div
                className="w-full h-2 bg-background/50 rounded-full overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-[hsl(var(--rose-gold-mist))] to-[hsl(var(--champagne-blush))]"
                  initial={{ width: 0 }}
                  animate={{ width: `${tierProgress.progressPercentage}%` }}
                  transition={{ type: "spring", stiffness: 50, delay: 0.2 }}
                />
              </motion.div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="benefits" className="w-full">
        <TabsList className="grid w-full grid-cols-3 rounded-full">
          <TabsTrigger value="benefits" className="rounded-full">
            <TrendingUp className="w-4 h-4 mr-2" />
            مزایا
          </TabsTrigger>
          <TabsTrigger value="rewards" className="rounded-full">
            <Gift className="w-4 h-4 mr-2" />
            جوایز
          </TabsTrigger>
          <TabsTrigger value="activity" className="rounded-full">
            <Zap className="w-4 h-4 mr-2" />
            فعالیت
          </TabsTrigger>
        </TabsList>

        {/* Benefits Tab */}
        <TabsContent value="benefits" className="space-y-4 mt-4">
          <div className="space-y-3">
            {tierConfig.benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-3 p-3 rounded-lg bg-background/50 border border-border/40"
              >
                <div className="w-5 h-5 rounded-full bg-[hsl(var(--rose-gold-mist))] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="text-sm text-right flex-1">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Rewards Tab */}
        <TabsContent value="rewards" className="mt-4">
          <RewardsShop currentPoints={loyalty.currentPoints} />
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity" className="space-y-3 mt-4">
          {loyalty.activityLog.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-3 rounded-lg bg-background/50 border border-border/40 flex justify-between items-center text-right"
            >
              <div className="flex-1">
                <p className="text-sm font-semibold">{activity.description}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(activity.date).toLocaleDateString("fa-IR")}
                </p>
              </div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.05 + 0.1 }}
                className="text-sm font-bold text-[hsl(var(--rose-gold-mist))]"
              >
                +{activity.points}
              </motion.div>
            </motion.div>
          ))}
        </TabsContent>
      </Tabs>

      {/* Total Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-2 gap-4"
      >
        <div className="p-4 rounded-lg bg-background/50 border border-border/40 text-center">
          <p className="text-2xl font-bold text-[hsl(var(--rose-gold-mist))]">
            {loyalty.totalPoints.toLocaleString("fa-IR")}
          </p>
          <p className="text-xs text-muted-foreground mt-1">کل امتیازات</p>
        </div>
        <div className="p-4 rounded-lg bg-background/50 border border-border/40 text-center">
          <p className="text-2xl font-bold text-[hsl(var(--champagne-blush))]">
            {loyalty.redeemedRewards.length}
          </p>
          <p className="text-xs text-muted-foreground mt-1">جوایز استفاده شده</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LoyaltyDashboard;
