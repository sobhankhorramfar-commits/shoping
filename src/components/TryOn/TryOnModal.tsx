import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import ModelSelector from "./ModelSelector";
import ColorApplier from "./ColorApplier";
import BeforeAfterSlider from "./BeforeAfterSlider";
import {
  getTryOnModels,
  getTryOnColors,
  getTryOnLighting,
  TryOnModel,
  TryOnColor,
  TryOnLighting,
} from "@/services/tryOnApi";

interface TryOnModalProps {
  isOpen: boolean;
  onClose: () => void;
  productType?: string; // "lip" | "eye" | "blush"
}

const TryOnModal = ({
  isOpen,
  onClose,
  productType = "lip",
}: TryOnModalProps) => {
  const [step, setStep] = useState<"model" | "color" | "preview">("model");
  const [models, setModels] = useState<TryOnModel[]>([]);
  const [colors, setColors] = useState<TryOnColor[]>([]);
  const [lighting, setLighting] = useState<TryOnLighting[]>([]);

  const [selectedModel, setSelectedModel] = useState<TryOnModel | null>(null);
  const [selectedColor, setSelectedColor] = useState<TryOnColor | null>(null);
  const [selectedLighting, setSelectedLighting] = useState<string>("light_day");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [modelsData, colorsData, lightingData] = await Promise.all([
        getTryOnModels(),
        getTryOnColors(productType),
        getTryOnLighting(),
      ]);

      setModels(modelsData);
      setColors(colorsData);
      setLighting(lightingData);
    } catch (error) {
      console.error("Error loading try-on data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = () => {
    if (step === "model" && selectedModel) {
      setStep("color");
    } else if (step === "color" && selectedColor) {
      setStep("preview");
    }
  };

  const handlePrev = () => {
    if (step === "color") {
      setStep("model");
    } else if (step === "preview") {
      setStep("color");
    }
  };

  const handleDownload = () => {
    if (!generatedImage) return;

    const link = document.createElement("a");
    link.href = generatedImage;
    link.download = `tryon-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
            <div className="w-full max-w-2xl bg-background rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="sticky top-0 flex items-center justify-between p-6 border-b border-border/40 bg-background/95 backdrop-blur-sm z-10">
                <button
                  onClick={onClose}
                  className="p-1 hover:bg-background/70 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <h2 className="text-xl font-semibold">آزمایش رنگ</h2>
                <div className="w-5" />
              </div>

              {/* Progress */}
              <div className="h-1 bg-border/20">
                <motion.div
                  className="h-full bg-gradient-to-r from-[hsl(var(--rose-gold-mist))] to-[hsl(var(--champagne-blush))]"
                  initial={{ width: "0%" }}
                  animate={{
                    width:
                      step === "model"
                        ? "33%"
                        : step === "color"
                          ? "66%"
                          : "100%",
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Step 1: Model Selection */}
                {step === "model" && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ModelSelector
                      models={models}
                      selectedModel={selectedModel}
                      onSelectModel={setSelectedModel}
                      isLoading={isLoading}
                    />
                  </motion.div>
                )}

                {/* Step 2: Color Selection */}
                {step === "color" && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div>
                      <h3 className="text-sm font-semibold mb-3">رنگ را انتخاب کنید</h3>
                      <p className="text-xs text-muted-foreground mb-4">
                        رنگ مورد نظر خود را انتخاب کنید
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {colors.map((color, index) => (
                        <motion.button
                          key={color.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.05 }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedColor(color)}
                          className={`p-3 rounded-lg border-2 transition-all text-right ${
                            selectedColor?.id === color.id
                              ? "border-[hsl(var(--rose-gold-mist))] bg-[hsl(var(--rose-gold-mist)/0.1)]"
                              : "border-border/40 hover:border-border/60 bg-background/50"
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <div
                              className="w-6 h-6 rounded-full border border-border/40"
                              style={{ backgroundColor: color.hex }}
                            />
                            <span className="text-sm font-semibold flex-1">
                              {color.name}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {color.description}
                          </p>
                        </motion.button>
                      ))}
                    </div>

                    {/* Lighting Selection */}
                    <div className="pt-4 border-t border-border/40">
                      <h4 className="text-sm font-semibold mb-3">نور</h4>
                      <div className="flex gap-2">
                        {lighting.map((light) => (
                          <motion.button
                            key={light.id}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedLighting(light.id)}
                            className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                              selectedLighting === light.id
                                ? "bg-[hsl(var(--rose-gold-mist))] text-white"
                                : "bg-background/50 border border-border/40 hover:border-border/60"
                            }`}
                          >
                            {light.label}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Preview */}
                {step === "preview" && selectedModel && selectedColor && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div>
                      <h3 className="text-sm font-semibold mb-3">پیش‌نمایش</h3>
                      <p className="text-xs text-muted-foreground mb-4">
                        نتیجهٔ نهایی را مشاهده کنید
                      </p>
                    </div>

                    <ColorApplier
                      baseImage={selectedModel.baseImagePath}
                      selectedColor={selectedColor}
                      lighting={selectedLighting}
                      onImageGenerated={setGeneratedImage}
                    />

                    {generatedImage && (
                      <BeforeAfterSlider
                        beforeImage={selectedModel.baseImagePath}
                        afterImage={generatedImage}
                        beforeLabel="قبل"
                        afterLabel="بعد"
                      />
                    )}
                  </motion.div>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between p-6 border-t border-border/40 bg-background/95 backdrop-blur-sm">
                <Button
                  variant="outline"
                  onClick={handlePrev}
                  disabled={step === "model"}
                  className="rounded-full"
                >
                  قبلی
                </Button>

                {step === "preview" && generatedImage && (
                  <Button
                    onClick={handleDownload}
                    className="rounded-full flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    دانلود
                  </Button>
                )}

                {step !== "preview" && (
                  <Button
                    onClick={handleNext}
                    disabled={
                      (step === "model" && !selectedModel) ||
                      (step === "color" && !selectedColor)
                    }
                    className="rounded-full"
                  >
                    بعدی
                  </Button>
                )}

                {step === "preview" && (
                  <Button
                    onClick={onClose}
                    className="rounded-full"
                  >
                    بستن
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default TryOnModal;
