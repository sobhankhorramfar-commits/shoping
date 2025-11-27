import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PersonalizedRecommendation } from "@/services/beautyProfileApi";

interface PersonalizedShelfProps {
  recommendations: PersonalizedRecommendation[];
  isLoading?: boolean;
}

const PersonalizedShelf = ({
  recommendations,
  isLoading,
}: PersonalizedShelfProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 3;

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(0, recommendations.length - itemsPerPage) : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev + itemsPerPage >= recommendations.length ? 0 : prev + 1
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-border/40 border-t-[hsl(var(--rose-gold-mist))] rounded-full"
        />
      </div>
    );
  }

  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        <p>هنوز توصیه‌ای برای شما وجود ندارد.</p>
        <p className="text-xs mt-2">پروفایل خود را تکمیل کنید تا توصیه‌های شخصی دریافت کنید.</p>
      </div>
    );
  }

  const visibleItems = recommendations.slice(
    currentIndex,
    currentIndex + itemsPerPage
  );

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">توصیه‌های شخصی</h3>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePrev}
            className="p-2 rounded-lg border border-border/40 hover:border-border/60 hover:bg-background/70 transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            className="p-2 rounded-lg border border-border/40 hover:border-border/60 hover:bg-background/70 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Carousel */}
      <div className="relative overflow-hidden">
        <motion.div
          className="flex gap-4"
          initial={false}
          animate={{ x: -currentIndex * (100 / itemsPerPage) + "%" }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <AnimatePresence mode="wait">
            {visibleItems.map((rec, idx) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: idx * 0.05 }}
                className="flex-shrink-0 w-full md:w-1/3 lg:w-1/3"
              >
                <div className="group relative h-full bg-background border border-border/40 rounded-xl overflow-hidden hover:border-border/60 transition-all hover:shadow-lg">
                  {/* Image */}
                  <div className="relative h-40 bg-gradient-to-br from-[hsl(var(--champagne-blush)/0.1)] to-[hsl(var(--rose-gold-mist)/0.1)] overflow-hidden">
                    <motion.img
                      src={rec.image}
                      alt={rec.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Match Score */}
                    <motion.div
                      className="absolute top-3 right-3 bg-gradient-to-r from-[hsl(var(--rose-gold-mist))] to-[hsl(var(--champagne-blush))] text-white px-2 py-1 rounded-full text-xs font-semibold"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      {rec.matchScore}%
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-3">
                    {/* Brand & Category */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {rec.brand}
                      </span>
                    </div>

                    {/* Name */}
                    <h4 className="font-semibold text-sm line-clamp-2 text-right">
                      {rec.name}
                    </h4>

                    {/* Reason */}
                    <p className="text-xs text-muted-foreground line-clamp-2 text-right">
                      {rec.reason}
                    </p>

                    {/* Price */}
                    <div className="text-base font-bold text-right">
                      {rec.price.toLocaleString("fa-IR")} تومان
                    </div>

                    {/* Add to Cart Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-[hsl(var(--rose-gold-mist))] to-[hsl(var(--champagne-blush))] text-white font-semibold text-sm transition-all hover:shadow-lg"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      افزودن
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2 pt-2">
        {Array.from({
          length: Math.ceil(recommendations.length / itemsPerPage),
        }).map((_, idx) => (
          <motion.button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === Math.floor(currentIndex / itemsPerPage)
                ? "w-6 bg-[hsl(var(--rose-gold-mist))]"
                : "w-2 bg-border/40 hover:bg-border/60"
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>
    </div>
  );
};

export default PersonalizedShelf;
