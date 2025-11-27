import { motion } from "framer-motion";
import { ShoppingBag, Bookmark, BookmarkCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RecommendedProduct } from "@/services/beautyConsultantApi";
import { useState } from "react";

interface ResultCardProps {
  product: RecommendedProduct;
  index: number;
  onAddToCart: (product: RecommendedProduct) => void;
  onSave: (product: RecommendedProduct) => void;
  isSaved?: boolean;
}

const ResultCard = ({
  product,
  index,
  onAddToCart,
  onSave,
  isSaved = false,
}: ResultCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      <div
        className="bg-background border border-border/40 rounded-xl overflow-hidden transition-all duration-300"
        style={{
          boxShadow: isHovered
            ? "0 0 24px hsl(var(--rose-gold-mist)/0.2)"
            : "0 0 8px hsl(var(--rose-gold-mist)/0.05)",
        }}
      >
        {/* Pearl Shimmer Effect */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, hsl(var(--champagne-blush)/0.3) 0%, transparent 50%)",
          }}
        />

        {/* Image Section */}
        <div className="relative h-48 bg-gradient-to-br from-[hsl(var(--champagne-blush)/0.1)] to-[hsl(var(--rose-gold-mist)/0.1)] overflow-hidden">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />

          {/* Score Badge */}
          <motion.div
            className="absolute top-3 right-3 bg-gradient-to-r from-[hsl(var(--rose-gold-mist))] to-[hsl(var(--champagne-blush))] text-white px-3 py-1 rounded-full text-xs font-semibold"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            {product.score}%
          </motion.div>

          {/* Save Button */}
          <motion.button
            onClick={() => onSave(product)}
            className="absolute top-3 left-3 p-2 rounded-full bg-background/80 hover:bg-background transition-colors backdrop-blur-sm"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {isSaved ? (
              <BookmarkCheck className="w-5 h-5 text-[hsl(var(--rose-gold-mist))]" />
            ) : (
              <Bookmark className="w-5 h-5 text-muted-foreground" />
            )}
          </motion.button>
        </div>

        {/* Content Section */}
        <div className="p-4 space-y-3 relative z-10">
          {/* Brand & Category */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{product.category}</span>
            <span className="text-xs font-semibold text-[hsl(var(--rose-gold-mist))]">
              {product.brand}
            </span>
          </div>

          {/* Product Name */}
          <h3 className="text-base font-semibold line-clamp-2 text-right">
            {product.name}
          </h3>

          {/* Rationale */}
          <p className="text-sm text-muted-foreground line-clamp-2 text-right">
            {product.rationale}
          </p>

          {/* Price */}
          <div className="text-lg font-bold text-right">
            {product.price.toLocaleString("fa-IR")} تومان
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onAddToCart(product)}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[hsl(var(--rose-gold-mist))] to-[hsl(var(--champagne-blush))] text-white font-semibold text-sm transition-all hover:shadow-lg"
            >
              <ShoppingBag className="w-4 h-4" />
              افزودن
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 px-4 py-2.5 rounded-lg border border-border/40 hover:border-border/60 font-semibold text-sm transition-colors"
            >
              جزئیات
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultCard;
