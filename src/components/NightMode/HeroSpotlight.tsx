import { motion } from "framer-motion";
import { NightShowcaseProduct, prefersReducedMotion } from "@/services/nightShowcaseApi";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSpotlightProps {
  product: NightShowcaseProduct;
}

const HeroSpotlight = ({ product }: HeroSpotlightProps) => {
  const reducedMotion = prefersReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-96 md:min-h-screen flex items-center justify-center overflow-hidden rounded-2xl"
    >
      {/* Dark ambient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e] via-[#16213e] to-[#0f3460]" />

      {/* Soft vignette overlay */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/40" />

      {/* Breathing glow effect */}
      {!reducedMotion && (
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              "radial-gradient(circle at 50% 50%, rgba(212, 165, 116, 0.1) 0%, transparent 70%)",
              "radial-gradient(circle at 50% 50%, rgba(212, 165, 116, 0.2) 0%, transparent 70%)",
              "radial-gradient(circle at 50% 50%, rgba(212, 165, 116, 0.1) 0%, transparent 70%)",
            ],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}

      {/* Product Image Container */}
      <motion.div
        className="relative z-10 flex items-center justify-center"
        animate={
          !reducedMotion
            ? {
                y: [0, -10, 0],
              }
            : {}
        }
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Halo effect */}
        {!reducedMotion && (
          <motion.div
            className="absolute inset-0 rounded-full blur-3xl"
            animate={{
              boxShadow: [
                "0 0 60px rgba(212, 165, 116, 0.3)",
                "0 0 100px rgba(212, 165, 116, 0.5)",
                "0 0 60px rgba(212, 165, 116, 0.3)",
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}

        {/* Product Image */}
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-64 h-80 md:w-96 md:h-[500px] object-cover rounded-xl shadow-2xl relative z-20"
          whileHover={!reducedMotion ? { scale: 1.05 } : {}}
          transition={{ duration: 0.3 }}
        />
      </motion.div>

      {/* Content Overlay */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-end p-6 md:p-12 bg-gradient-to-t from-black/60 via-transparent to-transparent z-20 rounded-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="text-center space-y-4 max-w-md">
          {/* Tagline */}
          <motion.p
            className="text-sm md:text-base text-[hsl(var(--champagne-blush))] font-semibold"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            ✨ محصول منتخب شب ✨
          </motion.p>

          {/* Product Name */}
          <motion.h2
            className="text-2xl md:text-4xl font-playfair font-bold text-white"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {product.name}
          </motion.h2>

          {/* Description */}
          <motion.p
            className="text-sm md:text-base text-gray-200"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            {product.description}
          </motion.p>

          {/* Price and Discount */}
          <motion.div
            className="flex items-center justify-center gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <span className="text-xl md:text-2xl font-bold text-white">
              {product.price.toLocaleString("fa-IR")} تومان
            </span>
            {product.discount && (
              <span className="px-3 py-1 rounded-full bg-[hsl(var(--rose-gold-mist))] text-white text-sm font-semibold">
                -{product.discount}%
              </span>
            )}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Button
              className="rounded-full px-8 py-3 bg-gradient-to-r from-[#FF7F50] to-[#FF6347] hover:shadow-lg hover:shadow-[#FF7F50]/50 text-white font-semibold flex items-center gap-2 mx-auto"
            >
              <ShoppingBag className="w-4 h-4" />
              افزودن به سبد خرید
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HeroSpotlight;
