import { motion } from "framer-motion";
import { Sparkles, ShoppingBag } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient Glow */}
      <div 
        className="absolute inset-0 opacity-60"
        style={{
          background: "var(--gradient-glow)",
        }}
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 100 }}
            animate={{
              opacity: [0, 0.6, 0],
              y: [100, -100],
              x: [0, Math.sin(i) * 50],
            }}
            transition={{
              duration: 5 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: `${(i * 7) % 100}%`,
              background: "hsl(var(--rose-gold-mist))",
              boxShadow: "0 0 15px hsl(var(--rose-gold-mist))",
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Sparkle Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex justify-center mb-8"
        >
          <div className="relative">
            <Sparkles className="w-16 h-16 text-luxury-rose-gold" />
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 w-16 h-16 rounded-full"
              style={{
                background: "radial-gradient(circle, hsl(var(--rose-gold-mist) / 0.4) 0%, transparent 70%)",
                filter: "blur(10px)",
              }}
            />
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-6xl md:text-8xl font-playfair font-bold mb-6 leading-tight"
        >
          <span
            style={{
              background: "linear-gradient(135deg, hsl(var(--velvet-mauve)), hsl(var(--deep-berry)))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            دنیای
          </span>
          <br />
          <span
            className="relative inline-block"
            style={{
              background: "linear-gradient(135deg, hsl(var(--champagne-blush)), hsl(var(--rose-gold-mist)))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            زیبایی لوکس
            <motion.span
              animate={{
                x: [0, 10, 0],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-8 top-0 text-4xl"
            >
              ✨
            </motion.span>
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto font-light leading-relaxed"
        >
          تجربه‌ای منحصر به فرد از خرید لوازم آرایشی با بهترین برندهای جهانی
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="btn-glam group relative px-10 py-5 text-lg font-semibold flex items-center gap-3"
          >
            <ShoppingBag className="w-5 h-5 transition-transform group-hover:scale-110" />
            <span>افسونم کن</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="relative px-10 py-5 text-lg font-semibold rounded-full border-2 transition-all duration-500 group overflow-hidden"
            style={{
              borderColor: "hsl(var(--rose-gold-mist))",
              color: "hsl(var(--velvet-mauve))",
            }}
          >
            <span className="relative z-10">کاوش در کلکسیون</span>
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: "var(--gradient-primary)",
              }}
            />
          </motion.button>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="mt-20 flex justify-center gap-16 text-sm text-muted-foreground"
        >
          {[
            { label: "برندهای لوکس", value: "+۵۰" },
            { label: "محصولات منحصر", value: "+۲۰۰۰" },
            { label: "مشتریان راضی", value: "+۱۰۰۰" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 + i * 0.1 }}
              className="text-center"
            >
              <div
                className="text-3xl font-bold mb-2 font-playfair"
                style={{
                  background: "linear-gradient(135deg, hsl(var(--velvet-mauve)), hsl(var(--rose-gold-mist)))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
              </div>
              <div className="text-foreground/60">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            d="M0,100 C360,150 720,50 1440,100 L1440,200 L0,200 Z"
            fill="url(#waveGradient)"
            opacity="0.3"
          />
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--champagne-blush))" />
              <stop offset="50%" stopColor="hsl(var(--rose-gold-mist))" />
              <stop offset="100%" stopColor="hsl(var(--silky-peach))" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
