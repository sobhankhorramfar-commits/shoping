import { motion, AnimatePresence } from "framer-motion";
import { Gift } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import GiftOptions from "./GiftOptions";
import { GiftOptions as GiftOptionsType } from "@/services/giftApi";

interface GiftToggleProps {
  isGift: boolean;
  onToggle: (isGift: boolean) => void;
  giftOptions: GiftOptionsType;
  onGiftOptionsChange: (options: GiftOptionsType) => void;
}

const GiftToggle = ({
  isGift,
  onToggle,
  giftOptions,
  onGiftOptionsChange,
}: GiftToggleProps) => {
  return (
    <div className="space-y-4">
      {/* Toggle */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-center gap-3 p-4 rounded-lg border border-border/40 hover:border-border/60 transition-colors cursor-pointer"
        onClick={() => onToggle(!isGift)}
      >
        <Checkbox
          checked={isGift}
          onCheckedChange={(checked) => onToggle(checked as boolean)}
          className="w-5 h-5"
        />
        <Gift className="w-5 h-5 text-[hsl(var(--rose-gold-mist))]" />
        <span className="font-semibold text-sm">آیا این سفارش هدیه است؟</span>
      </motion.div>

      {/* Gift Options - Reveal on toggle */}
      <AnimatePresence>
        {isGift && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <GiftOptions
              giftOptions={giftOptions}
              onGiftOptionsChange={onGiftOptionsChange}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GiftToggle;
