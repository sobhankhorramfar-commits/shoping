import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAvailableRewards, redeemReward, MOCK_REWARDS } from "@/services/loyaltyApi";

interface RewardsShopProps {
  currentPoints: number;
}

const RewardsShop = ({ currentPoints }: RewardsShopProps) => {
  const [selectedReward, setSelectedReward] = useState<string | null>(null);
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [redeemed, setRedeemed] = useState<string[]>([]);

  const handleRedeem = async (rewardId: string, pointsCost: number) => {
    setIsRedeeming(true);
    try {
      const result = await redeemReward("user_001", rewardId, pointsCost);
      if (result.success) {
        setRedeemed([...redeemed, rewardId]);
        setSelectedReward(null);
        // Trigger confetti animation
        triggerConfetti();
      }
    } catch (error) {
      console.error("Error redeeming reward:", error);
    } finally {
      setIsRedeeming(false);
    }
  };

  const triggerConfetti = () => {
    // Micro confetti effect
    const confetti = document.createElement("div");
    confetti.className =
      "fixed inset-0 pointer-events-none flex items-center justify-center";
    confetti.innerHTML = `
      <div class="text-4xl animate-bounce">🎉</div>
    `;
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      {/* Available Rewards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {MOCK_REWARDS.map((reward, index) => {
          const isAffordable = reward.pointsCost <= currentPoints;
          const isRedeemed = redeemed.includes(reward.id);

          return (
            <motion.button
              key={reward.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={isAffordable ? { scale: 1.02 } : {}}
              whileTap={isAffordable ? { scale: 0.98 } : {}}
              onClick={() => isAffordable && setSelectedReward(reward.id)}
              disabled={!isAffordable}
              className={`p-4 rounded-lg border-2 transition-all text-right ${
                isRedeemed
                  ? "border-green-500/50 bg-green-500/10 opacity-60"
                  : isAffordable
                    ? "border-[hsl(var(--rose-gold-mist))] bg-[hsl(var(--rose-gold-mist)/0.1)] hover:shadow-lg"
                    : "border-border/40 bg-background/50 opacity-50 cursor-not-allowed"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <Gift className="w-5 h-5 text-[hsl(var(--rose-gold-mist))]" />
                {isRedeemed && (
                  <span className="text-xs font-semibold text-green-600">
                    ✓ استفاده شده
                  </span>
                )}
              </div>
              <h3 className="font-semibold text-sm mb-1">{reward.name}</h3>
              <p className="text-xs text-muted-foreground mb-3">
                {reward.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[hsl(var(--rose-gold-mist))]">
                  {reward.pointsCost.toLocaleString("fa-IR")} امتیاز
                </span>
                {!isAffordable && <Lock className="w-4 h-4 text-muted-foreground" />}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Redemption Modal */}
      <AnimatePresence>
        {selectedReward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedReward(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-background rounded-xl p-6 max-w-sm w-full space-y-4"
            >
              {(() => {
                const reward = MOCK_REWARDS.find((r) => r.id === selectedReward);
                return (
                  <>
                    <div className="text-center space-y-2">
                      <div className="text-4xl">🎁</div>
                      <h2 className="text-xl font-bold">{reward?.name}</h2>
                      <p className="text-sm text-muted-foreground">
                        {reward?.description}
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-[hsl(var(--rose-gold-mist)/0.1)] border border-[hsl(var(--rose-gold-mist)/0.3)] text-center">
                      <p className="text-xs text-muted-foreground mb-1">هزینهٔ امتیاز</p>
                      <p className="text-2xl font-bold text-[hsl(var(--rose-gold-mist))]">
                        {reward?.pointsCost.toLocaleString("fa-IR")}
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        onClick={() => setSelectedReward(null)}
                        className="flex-1 rounded-full"
                      >
                        انصراف
                      </Button>
                      <Button
                        onClick={() =>
                          handleRedeem(selectedReward, reward?.pointsCost || 0)
                        }
                        disabled={isRedeeming}
                        className="flex-1 rounded-full"
                      >
                        {isRedeeming ? "در حال پردازش..." : "تأیید"}
                      </Button>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty State */}
      {MOCK_REWARDS.every((r) => r.pointsCost > currentPoints) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-8 text-muted-foreground"
        >
          <Gift className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>امتیازات کافی برای جوایز موجود نیست</p>
          <p className="text-xs mt-2">
            {Math.min(...MOCK_REWARDS.map((r) => r.pointsCost)) - currentPoints} امتیاز دیگر لازم است
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default RewardsShop;
