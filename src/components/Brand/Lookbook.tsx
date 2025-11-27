import { motion } from "framer-motion";
import { BrandImage } from "@/services/brandMagazineApi";

interface LookbookProps {
  images: BrandImage[];
}

const Lookbook = ({ images }: LookbookProps) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="space-y-8"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center space-y-3"
      >
        <h2 className="text-3xl md:text-4xl font-playfair font-bold">
          لوک‌بوک
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          مجموعهٔ تصاویر ویرایشی و الهام‌بخش
        </p>
      </motion.div>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {images.map((image, index) => (
          <motion.div
            key={image.id}
            variants={itemVariants}
            className="group relative overflow-hidden rounded-lg aspect-[3/4]"
          >
            {/* Image */}
            <motion.img
              src={image.url}
              alt={image.alt}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            />

            {/* Overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            >
              {image.caption && (
                <motion.div
                  initial={{ y: 10, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-2"
                >
                  <p className="text-white font-semibold text-sm">
                    {image.caption}
                  </p>
                  <p className="text-gray-300 text-xs">{image.alt}</p>
                </motion.div>
              )}
            </motion.div>

            {/* Number Badge */}
            <motion.div
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-xs font-bold"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: index * 0.05 + 0.2 }}
              viewport={{ once: true }}
            >
              {index + 1}
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default Lookbook;
