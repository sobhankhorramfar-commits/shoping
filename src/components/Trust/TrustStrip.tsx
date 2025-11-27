import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Users, Truck } from "lucide-react";
import {
  getReviewsSummary,
  getFeaturedTestimonials,
  getTrustMetrics,
  Testimonial,
  TrustMetrics,
} from "@/services/trustApi";

interface TrustStripProps {
  variant?: "minimal" | "full";
  className?: string;
}

const TrustStrip = ({ variant = "full", className = "" }: TrustStripProps) => {
  const [metrics, setMetrics] = useState<TrustMetrics | null>(null);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [metricsData, testimonialsData] = await Promise.all([
          getTrustMetrics(),
          getFeaturedTestimonials(),
        ]);
        setMetrics(metricsData);
        setTestimonials(testimonialsData);
      } catch (error) {
        console.error("Error loading trust data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    if (testimonials.length === 0 || isPaused) return;

    const interval = setInterval(() => {
      setCurrentTestimonialIndex(
        (prev) => (prev + 1) % testimonials.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length, isPaused]);

  if (isLoading || !metrics) {
    return null;
  }

  const currentTestimonial = testimonials[currentTestimonialIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`bg-gradient-to-r from-[hsl(var(--rose-gold-mist)/0.05)] to-[hsl(var(--champagne-blush)/0.05)] border border-[hsl(var(--rose-gold-mist)/0.2)] rounded-lg p-4 md:p-6 ${className}`}
    >
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center justify-between">
        {/* Rating Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-3 flex-shrink-0"
        >
          <div className="text-right">
            <div className="flex items-center gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                >
                  <Star
                    className={`w-4 h-4 ${
                      i < Math.floor(metrics.avgRating)
                        ? "fill-[hsl(var(--rose-gold-mist))] text-[hsl(var(--rose-gold-mist))]"
                        : "text-border/40"
                    }`}
                  />
                </motion.div>
              ))}
            </div>
            <p className="text-sm font-semibold">
              {metrics.avgRating}/5
            </p>
            <p className="text-xs text-muted-foreground">
              {metrics.totalReviews.toLocaleString("fa-IR")} نظر
            </p>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="hidden md:block w-px h-12 bg-border/20" />

        {/* Testimonial Section */}
        {testimonials.length > 0 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex-1 min-w-0"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="text-right"
              >
                <p className="text-sm text-foreground mb-2 line-clamp-2">
                  "{currentTestimonial.text}"
                </p>
                <div className="flex items-center justify-end gap-2">
                  <div>
                    <p className="text-xs font-semibold">
                      {currentTestimonial.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {currentTestimonial.city}
                    </p>
                  </div>
                  {currentTestimonial.verified && (
                    <div className="w-6 h-6 rounded-full bg-[hsl(var(--rose-gold-mist)/0.2)] flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-3 h-3 text-[hsl(var(--rose-gold-mist))]"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Pagination Dots */}
            <div className="flex gap-1 justify-end mt-3">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentTestimonialIndex(index)}
                  className={`h-1.5 rounded-full transition-all ${
                    index === currentTestimonialIndex
                      ? "w-4 bg-[hsl(var(--rose-gold-mist))]"
                      : "w-1.5 bg-border/40 hover:bg-border/60"
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Divider */}
        <div className="hidden md:block w-px h-12 bg-border/20" />

        {/* Metrics Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex gap-4 md:gap-6 flex-shrink-0"
        >
          {/* Customers Served */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Users className="w-4 h-4 text-[hsl(var(--rose-gold-mist))]" />
              <p className="text-sm font-semibold">
                {(metrics.customersServed / 1000).toFixed(1)}K+
              </p>
            </div>
            <p className="text-xs text-muted-foreground">مشتری</p>
          </div>

          {/* Shipments */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Truck className="w-4 h-4 text-[hsl(var(--champagne-blush))]" />
              <p className="text-sm font-semibold">
                {(metrics.shipmentsCompleted / 1000).toFixed(1)}K+
              </p>
            </div>
            <p className="text-xs text-muted-foreground">ارسال</p>
          </div>
        </motion.div>
      </div>

      {/* Pause indicator */}
      {isPaused && testimonials.length > 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-muted-foreground text-center mt-3"
        >
          (متوقف شده)
        </motion.div>
      )}
    </motion.div>
  );
};

export default TrustStrip;
