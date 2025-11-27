import { motion } from "framer-motion";
import { Edit2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BeautyProfile } from "@/services/beautyProfileApi";

interface BeautyOverviewProps {
  profile: BeautyProfile;
  onEdit: () => void;
}

const BeautyOverview = ({ profile, onEdit }: BeautyOverviewProps) => {
  const skinTypeLabels: Record<string, string> = {
    oily: "چرب",
    dry: "خشک",
    combination: "مختلط",
    normal: "نرمال",
  };

  const skinToneLabels: Record<string, string> = {
    fair: "روشن",
    light: "روشن متوسط",
    medium: "متوسط",
    tan: "برنزه",
    deep: "تیره",
  };

  const hairColorLabels: Record<string, string> = {
    black: "سیاه",
    brown: "قهوه‌ای",
    blonde: "بلوند",
    red: "قرمز",
    gray: "خاکستری",
  };

  const budgetLabels: Record<string, string> = {
    budget: "اقتصادی",
    mid: "متوسط",
    premium: "پریمیوم",
  };

  const isComplete =
    profile.skinType &&
    profile.skinTone &&
    profile.hairColor &&
    profile.budgetRange;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Status Card */}
      {!isComplete && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 rounded-lg bg-[hsl(var(--champagne-blush)/0.1)] border border-[hsl(var(--champagne-blush)/0.3)]"
        >
          <p className="text-sm text-muted-foreground mb-3">
            پروفایل شما هنوز کامل نشده است. اطلاعات بیشتری اضافه کنید تا توصیه‌های بهتری دریافت کنید.
          </p>
          <Button
            onClick={onEdit}
            size="sm"
            className="rounded-full"
          >
            تکمیل پروفایل
          </Button>
        </motion.div>
      )}

      {/* Profile Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Skin Type */}
        {profile.skinType && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="p-4 rounded-lg bg-background/50 border border-border/40 hover:border-border/60 transition-colors"
          >
            <div className="text-xs text-muted-foreground mb-1">نوع پوست</div>
            <div className="text-lg font-semibold">
              {skinTypeLabels[profile.skinType]}
            </div>
          </motion.div>
        )}

        {/* Skin Tone */}
        {profile.skinTone && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="p-4 rounded-lg bg-background/50 border border-border/40 hover:border-border/60 transition-colors"
          >
            <div className="text-xs text-muted-foreground mb-2">رنگ پوست</div>
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-full border border-border/40"
                style={{
                  backgroundColor:
                    profile.skinTone === "fair"
                      ? "#F5D5B8"
                      : profile.skinTone === "light"
                        ? "#E8B8A0"
                        : profile.skinTone === "medium"
                          ? "#D4A574"
                          : profile.skinTone === "tan"
                            ? "#B8956A"
                            : "#8B6F47",
                }}
              />
              <span className="font-semibold">
                {skinToneLabels[profile.skinTone]}
              </span>
            </div>
          </motion.div>
        )}

        {/* Hair Color */}
        {profile.hairColor && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="p-4 rounded-lg bg-background/50 border border-border/40 hover:border-border/60 transition-colors"
          >
            <div className="text-xs text-muted-foreground mb-2">رنگ مو</div>
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-full border border-border/40"
                style={{
                  backgroundColor:
                    profile.hairColor === "black"
                      ? "#1A1A1A"
                      : profile.hairColor === "brown"
                        ? "#654321"
                        : profile.hairColor === "blonde"
                          ? "#D4A574"
                          : profile.hairColor === "red"
                            ? "#C41E3A"
                            : "#A9A9A9",
                }}
              />
              <span className="font-semibold">
                {hairColorLabels[profile.hairColor]}
              </span>
            </div>
          </motion.div>
        )}

        {/* Budget */}
        {profile.budgetRange && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 }}
            className="p-4 rounded-lg bg-background/50 border border-border/40 hover:border-border/60 transition-colors"
          >
            <div className="text-xs text-muted-foreground mb-1">بودجهٔ ماهانه</div>
            <div className="text-lg font-semibold">
              {budgetLabels[profile.budgetRange]}
            </div>
          </motion.div>
        )}
      </div>

      {/* Sensitivities */}
      {profile.sensitivities.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-2"
        >
          <div className="text-sm font-semibold">حساسیت‌ها</div>
          <div className="flex flex-wrap gap-2">
            {profile.sensitivities.map((sens) => (
              <span
                key={sens}
                className="px-3 py-1 rounded-full text-xs bg-[hsl(var(--deep-berry)/0.1)] border border-[hsl(var(--deep-berry)/0.3)]"
              >
                {sens}
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Preferred Brands */}
      {profile.preferredBrands.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="space-y-2"
        >
          <div className="text-sm font-semibold">برندهای مورد علاقه</div>
          <div className="flex flex-wrap gap-2">
            {profile.preferredBrands.map((brand) => (
              <span
                key={brand}
                className="px-3 py-1 rounded-full text-xs bg-[hsl(var(--rose-gold-mist)/0.1)] border border-[hsl(var(--rose-gold-mist)/0.3)]"
              >
                {brand}
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Edit Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onEdit}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-border/40 hover:border-border/60 hover:bg-background/70 transition-all"
      >
        <Edit2 className="w-4 h-4" />
        ویرایش پروفایل
      </motion.button>
    </motion.div>
  );
};

export default BeautyOverview;
