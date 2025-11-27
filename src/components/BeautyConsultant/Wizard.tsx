import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getConsultantTemplates, ConsultantInputs } from "@/services/beautyConsultantApi";

interface WizardProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (inputs: ConsultantInputs) => void;
  isLoading?: boolean;
}

const Wizard = ({ isOpen, onClose, onSubmit, isLoading }: WizardProps) => {
  const [step, setStep] = useState(0);
  const [inputs, setInputs] = useState<ConsultantInputs>({
    skinType: "",
    sensitivities: [],
    stylePreference: "",
    budgetRange: "",
    favBrands: [],
  });

  const [templates, setTemplates] = useState<any>(null);

  useEffect(() => {
    if (isOpen) {
      getConsultantTemplates().then(setTemplates);
    }
  }, [isOpen]);

  const handleSkinTypeSelect = (type: string) => {
    setInputs((prev) => ({ ...prev, skinType: type }));
  };

  const handleSensitivityToggle = (sensitivity: string) => {
    setInputs((prev) => ({
      ...prev,
      sensitivities: prev.sensitivities.includes(sensitivity)
        ? prev.sensitivities.filter((s) => s !== sensitivity)
        : [...prev.sensitivities, sensitivity],
    }));
  };

  const handleStyleSelect = (style: string) => {
    setInputs((prev) => ({ ...prev, stylePreference: style }));
  };

  const handleBudgetSelect = (budget: string) => {
    setInputs((prev) => ({ ...prev, budgetRange: budget }));
  };

  const handleBrandToggle = (brand: string) => {
    setInputs((prev) => ({
      ...prev,
      favBrands: prev.favBrands.includes(brand)
        ? prev.favBrands.filter((b) => b !== brand)
        : [...prev.favBrands, brand],
    }));
  };

  const canProceed = () => {
    if (step === 0) return inputs.skinType !== "";
    if (step === 1) return inputs.stylePreference !== "" && inputs.budgetRange !== "";
    if (step === 2) return true;
    return false;
  };

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      onSubmit(inputs);
    }
  };

  const handlePrev = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  if (!isOpen || !templates) return null;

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
            <div className="w-full max-w-2xl bg-background rounded-2xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border/40 bg-background/95 backdrop-blur-sm">
                <button
                  onClick={onClose}
                  className="p-1 hover:bg-background/70 rounded-lg transition-colors"
                  aria-label="بستن"
                >
                  <X className="w-5 h-5" />
                </button>
                <h2 className="text-xl font-semibold">مشاور زیبایی شخصی</h2>
                <div className="w-5" />
              </div>

              {/* Progress Bar */}
              <div className="h-1 bg-border/20">
                <motion.div
                  className="h-full bg-gradient-to-r from-[hsl(var(--rose-gold-mist))] to-[hsl(var(--champagne-blush))]"
                  initial={{ width: "0%" }}
                  animate={{ width: `${((step + 1) / 3) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Content */}
              <div className="p-8 min-h-96">
                <AnimatePresence mode="wait">
                  {step === 0 && (
                    <motion.div
                      key="step-0"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="text-lg font-semibold mb-2">نوع پوست شما چیست؟</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          این اولین قدم برای یافتن محصولات مناسب است
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {templates.skinTypes.map((type: any) => (
                          <motion.button
                            key={type.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleSkinTypeSelect(type.id)}
                            className={`p-4 rounded-lg border-2 transition-all text-right ${
                              inputs.skinType === type.id
                                ? "border-[hsl(var(--rose-gold-mist))] bg-[hsl(var(--rose-gold-mist)/0.1)]"
                                : "border-border/40 hover:border-border/60 bg-background/50"
                            }`}
                          >
                            <div className="font-semibold text-sm">{type.label}</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {type.description}
                            </div>
                          </motion.button>
                        ))}
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-sm font-semibold">حساسیت‌ها (اختیاری)</h4>
                        <div className="flex flex-wrap gap-2">
                          {templates.sensitivities.map((sens: any) => (
                            <motion.button
                              key={sens.id}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleSensitivityToggle(sens.id)}
                              className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                                inputs.sensitivities.includes(sens.id)
                                  ? "bg-[hsl(var(--deep-berry)/0.2)] border border-[hsl(var(--deep-berry))]"
                                  : "bg-background/50 border border-border/40 hover:border-border/60"
                              }`}
                            >
                              {sens.label}
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="text-lg font-semibold mb-2">سبک آرایش را انتخاب کنید</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          کدام سبک بیشتر با شما سازگار است؟
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {templates.stylePreferences.map((style: any) => (
                          <motion.button
                            key={style.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleStyleSelect(style.id)}
                            className={`p-4 rounded-lg border-2 transition-all text-right ${
                              inputs.stylePreference === style.id
                                ? "border-[hsl(var(--champagne-blush))] bg-[hsl(var(--champagne-blush)/0.1)]"
                                : "border-border/40 hover:border-border/60 bg-background/50"
                            }`}
                          >
                            <div className="font-semibold text-sm">{style.label}</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {style.description}
                            </div>
                          </motion.button>
                        ))}
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-sm font-semibold">بودجه ماهانه</h4>
                        <div className="space-y-2">
                          {templates.budgetRanges.map((budget: any) => (
                            <motion.button
                              key={budget.id}
                              whileHover={{ scale: 1.01 }}
                              whileTap={{ scale: 0.99 }}
                              onClick={() => handleBudgetSelect(budget.id)}
                              className={`w-full p-3 rounded-lg border-2 transition-all text-right ${
                                inputs.budgetRange === budget.id
                                  ? "border-[hsl(var(--rose-gold-mist))] bg-[hsl(var(--rose-gold-mist)/0.1)]"
                                  : "border-border/40 hover:border-border/60 bg-background/50"
                              }`}
                            >
                              <div className="font-semibold text-sm">{budget.label}</div>
                              <div className="text-xs text-muted-foreground mt-1">
                                {budget.description}
                              </div>
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="text-lg font-semibold mb-2">برندهای مورد علاقه</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          برندهای دلخواه را انتخاب کنید (اختیاری)
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {templates.brands.map((brand: string) => (
                          <motion.button
                            key={brand}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleBrandToggle(brand)}
                            className={`px-4 py-2 rounded-full text-sm transition-all ${
                              inputs.favBrands.includes(brand)
                                ? "bg-[hsl(var(--deep-berry)/0.2)] border border-[hsl(var(--deep-berry))]"
                                : "bg-background/50 border border-border/40 hover:border-border/60"
                            }`}
                          >
                            {brand}
                          </motion.button>
                        ))}
                      </div>

                      <div className="p-4 rounded-lg bg-[hsl(var(--champagne-blush)/0.05)] border border-border/40">
                        <p className="text-sm text-muted-foreground">
                          ✨ آماده‌اید! بر روی دکمهٔ «دریافت توصیه‌ها» کلیک کنید تا محصولات مناسب شما را ببینید.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between p-6 border-t border-border/40 bg-background/95 backdrop-blur-sm">
                <Button
                  variant="outline"
                  onClick={handlePrev}
                  disabled={step === 0}
                  className="rounded-full"
                >
                  <ChevronRight className="w-4 h-4 ml-2" />
                  قبلی
                </Button>

                <div className="text-xs text-muted-foreground">
                  مرحله {step + 1} از 3
                </div>

                <Button
                  onClick={handleNext}
                  disabled={!canProceed() || isLoading}
                  className="rounded-full"
                >
                  {step === 2 ? "دریافت توصیه‌ها" : "بعدی"}
                  {step < 2 && <ChevronLeft className="w-4 h-4 mr-2" />}
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Wizard;
