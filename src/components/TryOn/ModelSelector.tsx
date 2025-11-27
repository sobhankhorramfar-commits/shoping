import { motion } from "framer-motion";
import { TryOnModel } from "@/services/tryOnApi";

interface ModelSelectorProps {
  models: TryOnModel[];
  selectedModel: TryOnModel | null;
  onSelectModel: (model: TryOnModel) => void;
  isLoading?: boolean;
}

const ModelSelector = ({
  models,
  selectedModel,
  onSelectModel,
  isLoading,
}: ModelSelectorProps) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-6 h-6 border-2 border-border/40 border-t-[hsl(var(--rose-gold-mist))] rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold mb-3">نوع پوست خود را انتخاب کنید</h3>
        <p className="text-xs text-muted-foreground mb-4">
          نزدیک‌ترین نوع پوست به خود را برای نتایج دقیق‌تر انتخاب کنید
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {models.map((model, index) => (
          <motion.button
            key={model.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectModel(model)}
            className={`relative group rounded-lg overflow-hidden transition-all ${
              selectedModel?.id === model.id
                ? "ring-2 ring-[hsl(var(--rose-gold-mist))] shadow-lg"
                : "hover:shadow-md"
            }`}
          >
            {/* Thumbnail */}
            <div className="relative aspect-square bg-background/50 border border-border/40 rounded-lg overflow-hidden">
              <motion.img
                src={model.thumbnail}
                alt={model.skinToneLabel}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

              {/* Checkmark */}
              {selectedModel?.id === model.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute inset-0 flex items-center justify-center bg-[hsl(var(--rose-gold-mist))] bg-opacity-20"
                >
                  <div className="w-6 h-6 rounded-full bg-[hsl(var(--rose-gold-mist))] flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Label */}
            <div className="mt-2 text-center">
              <p className="text-xs font-semibold">{model.skinToneLabel}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">
                {model.description}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default ModelSelector;
