import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";

const products = [
  {
    id: 1,
    name: "سایه چشم لوکس گلد",
    brand: "Luxury Beauty",
    price: "۲,۴۵۰,۰۰۰",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&q=80",
    gradient: "linear-gradient(135deg, hsl(var(--royal-cocoa)), hsl(var(--velvet-mauve)))",
  },
  {
    id: 2,
    name: "رژ لب مات ولوت",
    brand: "Glam Collection",
    price: "۱,۸۹۰,۰۰۰",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&q=80",
    gradient: "linear-gradient(135deg, hsl(var(--deep-berry)), hsl(var(--velvet-mauve)))",
  },
  {
    id: 3,
    name: "پایه آرایش HD پرو",
    brand: "Perfect Skin",
    price: "۳,۲۰۰,۰۰۰",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80",
    gradient: "linear-gradient(135deg, hsl(var(--champagne-blush)), hsl(var(--silky-peach)))",
  },
  {
    id: 4,
    name: "ست براش حرفه‌ای",
    brand: "Pro Tools",
    price: "۴,۵۰۰,۰۰۰",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80",
    gradient: "linear-gradient(135deg, hsl(var(--rose-gold-mist)), hsl(var(--champagne-blush)))",
  },
];

const FeaturedProducts = () => {
  const [favorites, setFavorites] = useState<number[]>([]);
  const { addItem } = useCart();

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  return (
    <motion.section
      id="featured"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-24 px-6 relative"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(var(--champagne-blush) / 0.3) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-4">
            <span
              style={{
                background: "linear-gradient(135deg, hsl(var(--rose-gold-mist)), hsl(var(--champagne-blush)))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              محصولات ویژه
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            محبوب‌ترین و پرفروش‌ترین محصولات این ماه
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group"
            >
              <div className="card-luxury aura-glow cursor-pointer relative overflow-hidden transition-transform duration-500 group-hover:-translate-y-1">
                {/* Image Container */}
                <div className="relative h-72 mb-6 rounded-xl overflow-hidden">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  
                  {/* Gradient Overlay */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-500"
                    style={{
                      background: product.gradient,
                    }}
                  />

                  {/* Action Buttons */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleFavorite(product.id)}
                      className="w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300"
                      style={{
                        background: favorites.includes(product.id)
                          ? "linear-gradient(135deg, hsl(var(--deep-berry)), hsl(var(--velvet-mauve)))"
                          : "rgba(255, 255, 255, 0.9)",
                        boxShadow: "var(--shadow-md)",
                      }}
                    >
                      <Heart
                        className={`w-5 h-5 transition-colors ${
                          favorites.includes(product.id) ? "text-white fill-current" : "text-luxury-berry"
                        }`}
                      />
                    </motion.button>

                    {/* Rating Badge */}
                    <div
                      className="flex items-center gap-1 px-3 py-1.5 rounded-full backdrop-blur-md"
                      style={{
                        background: "rgba(255, 255, 255, 0.9)",
                        boxShadow: "var(--shadow-md)",
                      }}
                    >
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-semibold text-foreground">{product.rating}</span>
                    </div>
                  </div>

                  {/* Quick Add to Cart (shown on hover) */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500"
                  >
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() =>
                        addItem({
                          id: product.id,
                          name: product.name,
                          brand: product.brand,
                          price: product.price,
                          image: product.image,
                        })
                      }
                      className="w-full py-3 rounded-full font-semibold flex items-center justify-center gap-2 backdrop-blur-md"
                      style={{
                        background: "rgba(255, 255, 255, 0.95)",
                        boxShadow: "var(--shadow-lg)",
                      }}
                    >
                      <ShoppingCart className="w-5 h-5" />
                      <span>افزودن به سبد</span>
                    </motion.button>
                  </motion.div>
                </div>

                {/* Product Info */}
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">{product.brand}</p>
                  <h3 className="text-xl font-bold font-playfair">{product.name}</h3>
                  
                  <div className="flex items-center justify-between pt-2">
                    <span
                      className="text-2xl font-bold"
                      style={{
                        background: "linear-gradient(135deg, hsl(var(--velvet-mauve)), hsl(var(--deep-berry)))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {product.price} تومان
                    </span>
                  </div>
                </div>

                {/* Bottom Accent Line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.5 }}
                  className="absolute bottom-0 left-0 right-0 h-1 origin-right"
                  style={{
                    background: product.gradient,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="btn-glam px-12 py-5 text-lg"
          >
            مشاهده تمام محصولات
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default FeaturedProducts;
