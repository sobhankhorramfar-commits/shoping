import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import GlamourLogo from "@/components/GlamourLogo";

const HeroSection = () => {
  return (
    <motion.section
      id="hero"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Gradient Glow */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background: "var(--gradient-glow)",
        }}
      />

      {/* Subtle top highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, hsl(var(--champagne-blush) / 0.45) 0%, transparent 65%)",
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
        {/* Glamour Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex justify-center mb-8"
        >
          <GlamourLogo />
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
          className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto font-light leading-relaxed"
        >
          تجربه‌ای منحصر به فرد از خرید لوازم آرایشی با بهترین برندهای جهانی
        </motion.p>

        {/* Features Row */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12 flex-wrap"
        >
          {[
            { icon: "✨", text: "محصولات منحصر و اصل" },
            { icon: "🚚", text: "ارسال سریع و امن" },
            { icon: "💳", text: "پرداخت امن و راحت" },
            { icon: "🎁", text: "هدایای ویژه برای خریداران" },
          ].map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/40 bg-background/50 hover:bg-background/70 transition-all duration-300"
            >
              <span className="text-xl">{feature.icon}</span>
              <span className="text-sm text-foreground/80">{feature.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="btn-glam group relative px-10 py-5 text-lg font-semibold flex items-center gap-3"
          >
            <ShoppingBag className="w-5 h-5 transition-transform group-hover:scale-110" />
            <span>افسونم کن</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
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

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="mt-20 flex justify-center gap-8 md:gap-16 text-sm text-muted-foreground flex-wrap"
        >
          {[
            { label: "برندهای لوکس", value: "+۵۰", icon: "👑" },
            { label: "محصولات منحصر", value: "+۲۰۰۰", icon: "💎" },
            { label: "مشتریان راضی", value: "+۱۰۰۰", icon: "⭐" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 + i * 0.15 }}
              whileHover={{ y: -5 }}
              className="text-center group cursor-pointer"
            >
              <motion.div
                className="text-4xl mb-3 transition-transform duration-300 group-hover:scale-110"
              >
                {stat.icon}
              </motion.div>
              <div
                className="text-3xl md:text-4xl font-bold mb-2 font-playfair transition-all duration-300 group-hover:scale-110 origin-center"
                style={{
                  background: "linear-gradient(135deg, hsl(var(--velvet-mauve)), hsl(var(--rose-gold-mist)))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
              </div>
              <div className="text-foreground/60 text-sm md:text-base font-medium">{stat.label}</div>
              <motion.div
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
                className="h-0.5 bg-gradient-to-r from-transparent via-[hsl(var(--rose-gold-mist))] to-transparent mt-2 origin-center"
              />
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
    </motion.section>
  );
};

export default HeroSection;
