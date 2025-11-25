import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 500),
      setTimeout(() => setStage(2), 1500),
      setTimeout(() => setStage(3), 2500),
      setTimeout(() => setStage(4), 3500),
      setTimeout(() => onLoadingComplete(), 4200),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onLoadingComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="fixed inset-0 z-50 flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, hsl(var(--luxury-black)) 0%, hsl(var(--deep-berry)) 100%)",
        }}
      >
        {/* Powder Particles Background */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: Math.random() * 100 - 50, y: 100 }}
              animate={{
                opacity: [0, 0.6, 0],
                x: Math.random() * 100 - 50,
                y: -100,
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeOut",
              }}
              className="absolute w-1 h-1 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                background: "hsl(var(--rose-gold-mist))",
                boxShadow: "0 0 10px hsl(var(--rose-gold-mist))",
              }}
            />
          ))}
        </div>

        {/* Main Animation Container */}
        <div className="relative w-full max-w-md px-8">
          {/* Brush Stroke Animation */}
          <AnimatePresence>
            {stage >= 1 && (
              <motion.svg
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute -top-20 right-0 w-64 h-32"
                viewBox="0 0 200 100"
              >
                <motion.path
                  d="M 10 50 Q 100 20, 190 50"
                  fill="none"
                  stroke="url(#brushGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                />
                <defs>
                  <linearGradient id="brushGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(var(--champagne-blush))" />
                    <stop offset="50%" stopColor="hsl(var(--silky-peach))" />
                    <stop offset="100%" stopColor="hsl(var(--rose-gold-mist))" />
                  </linearGradient>
                </defs>
              </motion.svg>
            )}
          </AnimatePresence>

          {/* Logo Reveal */}
          <AnimatePresence>
            {stage >= 2 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative"
              >
                <motion.h1
                  className="text-6xl font-playfair font-bold text-center mb-2"
                  style={{
                    background: "linear-gradient(135deg, hsl(var(--champagne-blush)), hsl(var(--rose-gold-mist)))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  گلامور
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-center text-luxury-champagne text-sm tracking-[0.3em] font-light"
                >
                  GLAMOUR BEAUTY
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pearl Particles Around Logo */}
          <AnimatePresence>
            {stage >= 3 && (
              <>
                {[...Array(8)].map((_, i) => {
                  const angle = (i * 360) / 8;
                  const radius = 120;
                  const x = Math.cos((angle * Math.PI) / 180) * radius;
                  const y = Math.sin((angle * Math.PI) / 180) * radius;

                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                        x: [0, x],
                        y: [0, y],
                      }}
                      transition={{
                        duration: 1.5,
                        ease: "easeOut",
                        delay: i * 0.1,
                      }}
                      className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
                      style={{
                        background: "hsl(var(--pearl-white))",
                        boxShadow: "0 0 10px hsl(var(--champagne-blush))",
                      }}
                    />
                  );
                })}
              </>
            )}
          </AnimatePresence>

          {/* Loading Progress */}
          <AnimatePresence>
            {stage >= 2 && stage < 4 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-16"
              >
                <div className="w-full h-1 bg-luxury-black/20 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    className="h-full rounded-full"
                    style={{
                      background: "linear-gradient(90deg, hsl(var(--champagne-blush)), hsl(var(--rose-gold-mist)))",
                    }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Silky Curtain Reveal Effect */}
        <AnimatePresence>
          {stage >= 4 && (
            <>
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0 origin-top"
                style={{
                  background: "linear-gradient(180deg, hsl(var(--pearl-white)) 0%, hsl(var(--champagne-blush)) 100%)",
                }}
              />
            </>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
};

export default LoadingScreen;
