import { motion } from "framer-motion";
import { BrandMagazine } from "@/services/brandMagazineApi";
import { Instagram, Globe, Twitter } from "lucide-react";

interface MagazineHeroProps {
  brand: BrandMagazine;
}

const MagazineHero = ({ brand }: MagazineHeroProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden rounded-2xl"
    >
      {/* Hero Image with Parallax */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
      >
        <img
          src={brand.heroImage}
          alt={brand.name}
          className="w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center space-y-6 px-4 max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        {/* Logo */}
        <motion.img
          src={brand.logo}
          alt={brand.name}
          className="h-16 mx-auto"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
        />

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-2">
            {brand.name}
          </h1>
          <p className="text-lg md:text-xl text-[hsl(var(--champagne-blush))]">
            {brand.story.subtitle}
          </p>
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="text-base md:text-lg text-gray-200 italic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          "{brand.tagline}"
        </motion.p>

        {/* Social Links */}
        {brand.socialLinks && (
          <motion.div
            className="flex gap-4 justify-center pt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {brand.socialLinks.instagram && (
              <motion.a
                href={brand.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all backdrop-blur-sm"
              >
                <Instagram className="w-5 h-5 text-white" />
              </motion.a>
            )}
            {brand.socialLinks.website && (
              <motion.a
                href={brand.socialLinks.website}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all backdrop-blur-sm"
              >
                <Globe className="w-5 h-5 text-white" />
              </motion.a>
            )}
            {brand.socialLinks.twitter && (
              <motion.a
                href={brand.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all backdrop-blur-sm"
              >
                <Twitter className="w-5 h-5 text-white" />
              </motion.a>
            )}
          </motion.div>
        )}
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <motion.div
            className="w-1 h-2 bg-white rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MagazineHero;
