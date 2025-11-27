import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Loader } from "lucide-react";
import StoryBlock from "./StoryBlock";
import { getProductStory, ProductStory } from "@/services/productStoryApi";

interface StoryScrollerProps {
  productId: string;
}

const StoryScroller = ({ productId }: StoryScrollerProps) => {
  const [story, setStory] = useState<ProductStory | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadStory = async () => {
      setIsLoading(true);
      try {
        const storyData = await getProductStory(productId);
        setStory(storyData);
      } catch (error) {
        console.error("Error loading story:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadStory();
  }, [productId]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-6 h-6 border-2 border-border/40 border-t-[hsl(var(--rose-gold-mist))] rounded-full"
        />
      </div>
    );
  }

  if (!story) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">داستان محصول در دسترس نیست</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 md:space-y-8"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-3 mb-8"
      >
        <h2 className="text-3xl md:text-4xl font-playfair font-bold">
          داستان {story.productName}
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          یک سفر در دنیای زیبایی و شیک‌پوشی
        </p>
      </motion.div>

      {/* Parallax Background */}
      <motion.div
        className="relative h-64 md:h-96 rounded-xl overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <motion.img
          src={story.productImage}
          alt={story.productName}
          className="w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </motion.div>

      {/* Story Sections */}
      <div className="space-y-6 md:space-y-8">
        {story.sections.map((section, index) => (
          <StoryBlock key={section.id} section={section} index={index} />
        ))}
      </div>

      {/* Footer CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mt-12 p-6 md:p-8 rounded-xl bg-gradient-to-r from-[hsl(var(--rose-gold-mist)/0.1)] to-[hsl(var(--champagne-blush)/0.1)] border border-[hsl(var(--rose-gold-mist)/0.3)] text-center"
      >
        <h3 className="text-lg font-semibold mb-2">آماده‌اید برای تجربه؟</h3>
        <p className="text-sm text-muted-foreground mb-4">
          این محصول را امتحان کنید و بخشی از داستان شوید
        </p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[hsl(var(--rose-gold-mist))] to-[hsl(var(--champagne-blush))] text-white font-semibold text-sm transition-all hover:shadow-lg"
        >
          افزودن به سبد خرید
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default StoryScroller;
