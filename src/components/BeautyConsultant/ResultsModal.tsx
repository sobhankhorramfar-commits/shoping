import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ResultCard from "./ResultCard";
import { ConsultantResult, RecommendedProduct } from "@/services/beautyConsultantApi";
import { useState } from "react";

interface ResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
  results: ConsultantResult | null;
  isLoading?: boolean;
}

const ResultsModal = ({
  isOpen,
  onClose,
  results,
  isLoading,
}: ResultsModalProps) => {
  const [savedProducts, setSavedProducts] = useState<string[]>([]);

  const handleSave = (product: RecommendedProduct) => {
    setSavedProducts((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const handleAddToCart = (product: RecommendedProduct) => {
    // TODO: Integrate with cart context
    console.log("Adding to cart:", product);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-4xl bg-background rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="sticky top-0 flex items-center justify-between p-6 border-b border-border/40 bg-background/95 backdrop-blur-sm z-10">
                <button
                  onClick={onClose}
                  className="p-1 hover:bg-background/70 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <h2 className="text-2xl font-semibold">توصیه‌های شخصی شما</h2>
                <div className="w-5" />
              </div>

              {/* Content */}
              <div className="p-8">
                {isLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="w-8 h-8 border-2 border-border/40 border-t-[hsl(var(--rose-gold-mist))] rounded-full"
                    />
                  </div>
                ) : results ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-8"
                  >
                    {/* Summary */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="p-6 rounded-xl bg-gradient-to-r from-[hsl(var(--rose-gold-mist)/0.1)] to-[hsl(var(--champagne-blush)/0.1)] border border-border/40"
                    >
                      <p className="text-center text-lg text-foreground leading-relaxed">
                        {results.summary}
                      </p>
                    </motion.div>

                    {/* Products Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {results.recommendations.map((product, index) => (
                        <ResultCard
                          key={product.id}
                          product={product}
                          index={index}
                          onAddToCart={handleAddToCart}
                          onSave={handleSave}
                          isSaved={savedProducts.includes(product.id)}
                        />
                      ))}
                    </div>

                    {/* CTA Section */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 }}
                      className="flex flex-col sm:flex-row gap-4 pt-6"
                    >
                      <Button
                        onClick={onClose}
                        variant="outline"
                        className="flex-1 rounded-full"
                      >
                        بستن
                      </Button>
                      <Button className="flex-1 rounded-full flex items-center justify-center gap-2">
                        مشاهدهٔ تمام محصولات
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  </motion.div>
                ) : null}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ResultsModal;
