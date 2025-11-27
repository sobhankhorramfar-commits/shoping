import { useState } from "react";
import { motion } from "framer-motion";
import { Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Wizard from "./Wizard";
import ResultsModal from "./ResultsModal";
import {
  submitBeautyConsultant,
  ConsultantInputs,
  ConsultantResult,
} from "@/services/beautyConsultantApi";

interface BeautyConsultantProps {
  variant?: "button" | "card";
  className?: string;
}

const BeautyConsultant = ({
  variant = "button",
  className = "",
}: BeautyConsultantProps) => {
  const [wizardOpen, setWizardOpen] = useState(false);
  const [resultsOpen, setResultsOpen] = useState(false);
  const [results, setResults] = useState<ConsultantResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleWizardSubmit = async (inputs: ConsultantInputs) => {
    setIsLoading(true);
    try {
      const result = await submitBeautyConsultant(inputs);
      setResults(result);
      setWizardOpen(false);
      setResultsOpen(true);
    } catch (error) {
      console.error("Error submitting consultant form:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (variant === "card") {
    return (
      <>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`relative group cursor-pointer ${className}`}
          onClick={() => setWizardOpen(true)}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--rose-gold-mist))] to-[hsl(var(--champagne-blush))] rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300" />

          <div className="relative p-6 rounded-xl border border-border/40 bg-background/50 hover:bg-background/70 transition-all duration-300 space-y-3">
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: 20, scale: 1.1 }}
                className="p-2 rounded-lg bg-gradient-to-r from-[hsl(var(--rose-gold-mist))] to-[hsl(var(--champagne-blush))]"
              >
                <Wand2 className="w-5 h-5 text-white" />
              </motion.div>
              <h3 className="text-lg font-semibold">مشاور زیبایی شخصی</h3>
            </div>

            <p className="text-sm text-muted-foreground">
              با چند سوال ساده، محصولات مناسب برای شما را کشف کنید
            </p>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-4 px-4 py-2 rounded-lg bg-gradient-to-r from-[hsl(var(--rose-gold-mist))] to-[hsl(var(--champagne-blush))] text-white font-semibold text-sm transition-all hover:shadow-lg"
            >
              شروع مشاوره
            </motion.button>
          </div>
        </motion.div>

        <Wizard
          isOpen={wizardOpen}
          onClose={() => setWizardOpen(false)}
          onSubmit={handleWizardSubmit}
          isLoading={isLoading}
        />

        <ResultsModal
          isOpen={resultsOpen}
          onClose={() => setResultsOpen(false)}
          results={results}
          isLoading={isLoading}
        />
      </>
    );
  }

  // Button variant
  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setWizardOpen(true)}
        className={`flex items-center gap-2 px-4 py-2 rounded-full border border-border/60 bg-background/50 hover:bg-background/70 transition-all text-sm font-medium ${className}`}
      >
        <Wand2 className="w-4 h-4" />
        <span className="hidden sm:inline">مشاور زیبایی</span>
      </motion.button>

      <Wizard
        isOpen={wizardOpen}
        onClose={() => setWizardOpen(false)}
        onSubmit={handleWizardSubmit}
        isLoading={isLoading}
      />

      <ResultsModal
        isOpen={resultsOpen}
        onClose={() => setResultsOpen(false)}
        results={results}
        isLoading={isLoading}
      />
    </>
  );
};

export default BeautyConsultant;
