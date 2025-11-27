import { motion } from "framer-motion";
import { Sparkles, Palette, Eye, Smile } from "lucide-react";

const categories = [
  {
    id: 1,
    title: "آرایش چشم",
    subtitle: "سایه، ریمل و خط چشم",
    icon: Eye,
    gradient: "linear-gradient(135deg, hsl(var(--velvet-mauve)), hsl(var(--deep-berry)))",
    image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=600&q=80",
  },
  {
    id: 2,
    title: "لوازم لب",
    subtitle: "رژ، براق و بالم",
    icon: Smile,
    gradient: "linear-gradient(135deg, hsl(var(--champagne-blush)), hsl(var(--rose-gold-mist)))",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&q=80",
  },
  {
    id: 3,
    title: "پایه و کانسیلر",
    subtitle: "پوشش کامل و طبیعی",
    icon: Palette,
    gradient: "linear-gradient(135deg, hsl(var(--silky-peach)), hsl(var(--champagne-blush)))",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80",
  },
  {
    id: 4,
    title: "کیت‌های ویژه",
    subtitle: "ست‌های کامل و لوکس",
    icon: Sparkles,
    gradient: "linear-gradient(135deg, hsl(var(--royal-cocoa)), hsl(var(--velvet-mauve)))",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80",
  },
];

const CategorySection = () => {
  return (
    <motion.section
      id="categories"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-24 px-6 relative"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 -right-40 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(var(--rose-gold-mist) / 0.3) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-6"
            style={{
              background: "var(--gradient-primary)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <Sparkles className="w-5 h-5 text-foreground" />
            <span className="text-sm font-semibold text-foreground">دسته‌بندی محصولات</span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-4">
            <span
              style={{
                background: "linear-gradient(135deg, hsl(var(--velvet-mauve)), hsl(var(--deep-berry)))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              انتخاب کن، بدرخش
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            کلکسیونی از بهترین محصولات آرایشی جهان، ویژه شما
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="group"
              >
                <div className="card-luxury aura-glow cursor-pointer relative overflow-hidden h-full">
                  {/* Image Container */}
                  <div className="relative h-64 mb-6 rounded-xl overflow-hidden">
                    <motion.img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div
                      className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity duration-500"
                      style={{
                        background: category.gradient,
                      }}
                    />
                    
                    {/* Icon Overlay */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div
                        className="w-20 h-20 rounded-full flex items-center justify-center backdrop-blur-sm"
                        style={{
                          background: "rgba(255, 255, 255, 0.2)",
                          boxShadow: "var(--shadow-glow)",
                        }}
                      >
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="text-2xl font-bold mb-2 font-playfair">{category.title}</h3>
                    <p className="text-muted-foreground text-sm">{category.subtitle}</p>
                  </div>

                  {/* Hover Effect Line */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.5 }}
                    className="absolute bottom-0 left-0 right-0 h-1 origin-right"
                    style={{
                      background: category.gradient,
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="relative px-12 py-4 text-lg font-semibold rounded-full border-2 transition-all duration-500 group overflow-hidden"
            style={{
              borderColor: "hsl(var(--rose-gold-mist))",
              color: "hsl(var(--velvet-mauve))",
            }}
          >
            <span className="relative z-10">مشاهده همه محصولات</span>
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: "var(--gradient-primary)",
              }}
            />
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default CategorySection;
