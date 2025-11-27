import { motion } from "framer-motion";
import { NightShowcaseProduct, prefersReducedMotion } from "@/services/nightShowcaseApi";
import { ShoppingBag } from "lucide-react";

interface ProductGlowCardProps {
  product: NightShowcaseProduct;
  index: number;
}

const ProductGlowCard = ({ product, index }: ProductGlowCardProps) => {
  const reducedMotion = prefersReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={!reducedMotion ? { y: -5 } : {}}
      className="group relative rounded-xl overflow-hidden"
    >
      {/* Glow background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460]" />

      {/* Subtle halo effect */}
      {!reducedMotion && (
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          animate={{
            boxShadow: [
              "inset 0 0 20px rgba(212, 165, 116, 0.1)",
              "inset 0 0 40px rgba(212, 165, 116, 0.2)",
              "inset 0 0 20px rgba(212, 165, 116, 0.1)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 p-4 space-y-3">
        {/* Image Container */}
        <div className="relative h-48 rounded-lg overflow-hidden bg-black/40">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            whileHover={!reducedMotion ? { scale: 1.1 } : {}}
            transition={{ duration: 0.3 }}
          />

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          {/* Discount Badge */}
          {product.discount && (
            <motion.div
              className="absolute top-2 right-2 px-2 py-1 rounded-full bg-[hsl(var(--rose-gold-mist))] text-white text-xs font-bold"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.2 }}
            >
              -{product.discount}%
            </motion.div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <h3 className="font-semibold text-sm text-white line-clamp-2">
            {product.name}
          </h3>
          <p className="text-xs text-gray-300 line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-base font-bold text-[hsl(var(--champagne-blush))]">
            {product.price.toLocaleString("fa-IR")} تومان
          </span>
        </div>

        {/* CTA Button */}
        <motion.button
          whileHover={!reducedMotion ? { scale: 1.02 } : {}}
          whileTap={!reducedMotion ? { scale: 0.98 } : {}}
          className="w-full py-2 rounded-lg bg-gradient-to-r from-[#FF7F50] to-[#FF6347] hover:shadow-lg hover:shadow-[#FF7F50]/50 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all"
        >
          <ShoppingBag className="w-4 h-4" />
          خرید
        </motion.button>
      </div>

      {/* Border glow */}
      {!reducedMotion && (
        <motion.div
          className="absolute inset-0 rounded-xl pointer-events-none"
          animate={{
            boxShadow: [
              "0 0 20px rgba(212, 165, 116, 0.2)",
              "0 0 40px rgba(212, 165, 116, 0.4)",
              "0 0 20px rgba(212, 165, 116, 0.2)",
            ],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}
    </motion.div>
  );
};

export default ProductGlowCard;
