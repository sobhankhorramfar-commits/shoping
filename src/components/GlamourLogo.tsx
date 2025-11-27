import { motion } from "framer-motion";

const GlamourLogo = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative w-24 h-24 flex items-center justify-center"
    >
      {/* Outer Glow Ring */}
      <motion.div
        animate={{
          boxShadow: [
            "0 0 20px hsl(var(--rose-gold-mist)/0.4)",
            "0 0 40px hsl(var(--rose-gold-mist)/0.6)",
            "0 0 20px hsl(var(--rose-gold-mist)/0.4)",
          ],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(var(--champagne-blush)/0.1) 0%, transparent 70%)",
        }}
      />

      {/* SVG Logo - Woman's Profile */}
      <svg
        viewBox="0 0 120 140"
        className="w-20 h-24 relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Hair - Wavy and Flowing */}
        {/* Hair Back - Wavy Strands */}
        <motion.path
          d="M 60 15 Q 55 20 58 30 Q 52 35 56 45 Q 50 50 54 60 Q 48 65 52 75"
          stroke="url(#hairGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />

        {/* Hair - Front Left Wavy */}
        <motion.path
          d="M 60 15 Q 65 18 68 28 Q 72 35 70 45 Q 74 50 72 60"
          stroke="url(#hairGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
        />

        {/* Hair - Front Right Wavy */}
        <motion.path
          d="M 60 15 Q 55 18 52 28 Q 48 35 50 45 Q 46 50 48 60"
          stroke="url(#hairGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.15, ease: "easeOut" }}
        />

        {/* Hair - Long Flowing Waves */}
        <motion.path
          d="M 65 25 Q 70 35 68 50 Q 72 60 70 75 Q 68 85 65 95"
          stroke="url(#hairGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.3, delay: 0.2, ease: "easeOut" }}
        />

        {/* Hair - Left Side Waves */}
        <motion.path
          d="M 55 25 Q 50 35 52 50 Q 48 60 50 75 Q 52 85 55 95"
          stroke="url(#hairGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.3, delay: 0.25, ease: "easeOut" }}
        />

        {/* Face Outline - Profile */}
        <motion.path
          d="M 60 20 Q 75 25 78 40 Q 80 55 75 70 Q 70 85 60 95"
          stroke="url(#skinGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 0.3, ease: "easeOut" }}
        />

        {/* Chin Line */}
        <motion.path
          d="M 60 95 Q 55 98 50 95"
          stroke="url(#skinGradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        />

        {/* Eye */}
        <motion.ellipse
          cx="70"
          cy="45"
          rx="4"
          ry="5"
          fill="url(#eyeGradient)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
        />

        {/* Eye Pupil */}
        <motion.circle
          cx="71"
          cy="46"
          r="2"
          fill="hsl(var(--deep-berry))"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
        />

        {/* Eye Highlight */}
        <motion.circle
          cx="72"
          cy="44"
          r="0.8"
          fill="hsl(var(--champagne-blush))"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.7 }}
        />

        {/* Eyebrow */}
        <motion.path
          d="M 66 38 Q 70 36 74 37"
          stroke="url(#hairGradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
        />

        {/* Nose */}
        <motion.line
          x1="72"
          y1="45"
          x2="72"
          y2="60"
          stroke="url(#skinGradient)"
          strokeWidth="1"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.55, ease: "easeOut" }}
        />

        {/* Lips */}
        <motion.path
          d="M 68 68 Q 72 72 76 68"
          stroke="url(#lipsGradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
        />

        {/* Neck */}
        <motion.line
          x1="65"
          y1="90"
          x2="65"
          y2="105"
          stroke="url(#skinGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.65, ease: "easeOut" }}
        />

        {/* Shoulder Line */}
        <motion.path
          d="M 65 105 Q 55 110 45 108"
          stroke="url(#skinGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
        />

        {/* Gradients */}
        <defs>
          <linearGradient
            id="hairGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="hsl(var(--velvet-mauve))"
              stopOpacity="1"
            />
            <stop
              offset="100%"
              stopColor="hsl(var(--deep-berry))"
              stopOpacity="0.9"
            />
          </linearGradient>

          <linearGradient
            id="skinGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="hsl(var(--champagne-blush))"
              stopOpacity="0.8"
            />
            <stop
              offset="100%"
              stopColor="hsl(var(--rose-gold-mist))"
              stopOpacity="0.9"
            />
          </linearGradient>

          <radialGradient id="eyeGradient" cx="40%" cy="40%">
            <stop
              offset="0%"
              stopColor="hsl(var(--champagne-blush))"
              stopOpacity="0.9"
            />
            <stop
              offset="100%"
              stopColor="hsl(var(--rose-gold-mist))"
              stopOpacity="1"
            />
          </radialGradient>

          <linearGradient
            id="lipsGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="hsl(var(--rose-gold-mist))"
              stopOpacity="1"
            />
            <stop
              offset="100%"
              stopColor="hsl(var(--deep-berry))"
              stopOpacity="0.8"
            />
          </linearGradient>
        </defs>
      </svg>

      {/* Pulsing Glow Effect */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(var(--rose-gold-mist)/0.2) 0%, transparent 70%)",
          filter: "blur(8px)",
        }}
      />
    </motion.div>
  );
};

export default GlamourLogo;
