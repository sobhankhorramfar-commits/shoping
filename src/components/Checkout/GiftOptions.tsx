import { motion } from "framer-motion";
import { Checkbox } from "@/components/ui/checkbox";
import MessagePreview from "./MessagePreview";
import {
  GIFT_STYLES,
  FONT_PRESETS,
  GiftOptions as GiftOptionsType,
} from "@/services/giftApi";

interface GiftOptionsProps {
  giftOptions: GiftOptionsType;
  onGiftOptionsChange: (options: GiftOptionsType) => void;
}

const GiftOptions = ({
  giftOptions,
  onGiftOptionsChange,
}: GiftOptionsProps) => {
  const handleStyleChange = (style: string) => {
    onGiftOptionsChange({
      ...giftOptions,
      style: style as "classic" | "luxury" | "minimal",
    });
  };

  const handleMessageChange = (text: string) => {
    onGiftOptionsChange({
      ...giftOptions,
      message: {
        ...giftOptions.message,
        text,
      },
    });
  };

  const handleFontChange = (fontStyle: string) => {
    onGiftOptionsChange({
      ...giftOptions,
      message: {
        ...giftOptions.message,
        fontStyle: fontStyle as "handwritten" | "elegant" | "modern" | "classic",
      },
    });
  };

  const handleReceiptToggle = (includeReceipt: boolean) => {
    onGiftOptionsChange({
      ...giftOptions,
      includeReceipt,
    });
  };

  const selectedStyle = GIFT_STYLES.find((s) => s.id === giftOptions.style);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="space-y-6 p-4 rounded-lg bg-[hsl(var(--champagne-blush)/0.05)] border border-[hsl(var(--champagne-blush)/0.3)]"
    >
      {/* Wrapping Style Selection */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold">سبک بسته‌بندی</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {GIFT_STYLES.map((style, index) => (
            <motion.button
              key={style.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleStyleChange(style.id)}
              className={`p-3 rounded-lg border-2 transition-all text-right ${
                giftOptions.style === style.id
                  ? "border-[hsl(var(--rose-gold-mist))] bg-[hsl(var(--rose-gold-mist)/0.1)]"
                  : "border-border/40 hover:border-border/60 bg-background/50"
              }`}
            >
              <div className="flex gap-2 mb-2">
                {style.colors.map((color) => (
                  <div
                    key={color}
                    className="w-4 h-4 rounded-full border border-border/40"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <p className="font-semibold text-sm">{style.label}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {style.description}
              </p>
              <p className="text-xs font-semibold text-[hsl(var(--rose-gold-mist))] mt-2">
                +{style.price.toLocaleString("fa-IR")} تومان
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Message Section */}
      <div className="space-y-3 pt-4 border-t border-border/40">
        <h3 className="text-sm font-semibold">پیام شخصی</h3>

        {/* Font Style Selection */}
        <div className="space-y-2">
          <label className="text-xs text-muted-foreground">سبک فونت</label>
          <div className="flex gap-2 flex-wrap">
            {FONT_PRESETS.map((font) => (
              <motion.button
                key={font.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleFontChange(font.id)}
                className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                  giftOptions.message.fontStyle === font.id
                    ? "bg-[hsl(var(--rose-gold-mist))] text-white"
                    : "bg-background/50 border border-border/40 hover:border-border/60"
                }`}
              >
                {font.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Message Textarea */}
        <div className="space-y-2">
          <label htmlFor="gift-message" className="text-xs text-muted-foreground">
            پیام (حداکثر 200 کاراکتر)
          </label>
          <textarea
            id="gift-message"
            value={giftOptions.message.text}
            onChange={(e) => handleMessageChange(e.target.value.slice(0, 200))}
            placeholder="پیام خود را برای دریافت‌کننده بنویسید..."
            className="w-full p-3 rounded-lg border border-border/40 focus:border-[hsl(var(--rose-gold-mist))] focus:ring-2 focus:ring-[hsl(var(--rose-gold-mist)/0.2)] outline-none transition-all resize-none text-right"
            rows={4}
            aria-label="پیام هدیه"
            aria-describedby="char-count"
          />
          <div
            id="char-count"
            className="text-xs text-muted-foreground flex justify-between"
            aria-live="polite"
            aria-atomic="true"
          >
            <span>{giftOptions.message.text.length}/200</span>
          </div>
        </div>

        {/* Message Preview */}
        <MessagePreview message={giftOptions.message} />
      </div>

      {/* Receipt Option */}
      <div className="space-y-3 pt-4 border-t border-border/40">
        <label className="flex items-center gap-3 cursor-pointer">
          <Checkbox
            checked={giftOptions.includeReceipt}
            onCheckedChange={(checked) =>
              handleReceiptToggle(checked as boolean)
            }
          />
          <span className="text-sm">
            شامل رسید خرید در بسته
            <span className="text-xs text-muted-foreground block">
              (اگر نمی‌خواهید قیمت دیده شود، این گزینه را غیرفعال کنید)
            </span>
          </span>
        </label>
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="p-3 rounded-lg bg-background/50 border border-border/40 space-y-2"
      >
        <p className="text-xs font-semibold">خلاصهٔ هدیه:</p>
        <div className="text-xs text-muted-foreground space-y-1">
          <p>
            📦 بسته‌بندی: <strong>{selectedStyle?.label}</strong>
          </p>
          <p>
            ✍️ فونت: <strong>{FONT_PRESETS.find((f) => f.id === giftOptions.message.fontStyle)?.label}</strong>
          </p>
          <p>
            📄 رسید:{" "}
            <strong>{giftOptions.includeReceipt ? "شامل" : "شامل نیست"}</strong>
          </p>
          <p className="pt-2 border-t border-border/40">
            هزینهٔ اضافی:{" "}
            <strong className="text-[hsl(var(--rose-gold-mist))]">
              +{giftOptions.price.toLocaleString("fa-IR")} تومان
            </strong>
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default GiftOptions;
