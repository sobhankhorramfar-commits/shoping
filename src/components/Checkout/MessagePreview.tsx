import { motion } from "framer-motion";
import { GiftMessage, FONT_PRESETS, printGiftCard } from "@/services/giftApi";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

interface MessagePreviewProps {
  message: GiftMessage;
}

const MessagePreview = ({ message }: MessagePreviewProps) => {
  const fontPreset = FONT_PRESETS.find((f) => f.id === message.fontStyle) || FONT_PRESETS[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-3"
    >
      <label className="text-xs text-muted-foreground">پیش‌نمایش کارت</label>

      {/* Card Preview */}
      <motion.div
        whileHover={{ scale: 1.02, rotateY: 5 }}
        transition={{ duration: 0.3 }}
        className="relative h-48 rounded-lg overflow-hidden bg-gradient-to-br from-[hsl(var(--rose-gold-mist)/0.2)] to-[hsl(var(--champagne-blush)/0.2)] border border-[hsl(var(--rose-gold-mist)/0.3)] p-6 flex flex-col items-center justify-center cursor-pointer"
        style={{
          perspective: "1000px",
        }}
      >
        {/* Card Content */}
        <div className="text-center space-y-3 w-full">
          <div className="text-2xl">💝</div>
          <div
            className="text-sm leading-relaxed text-foreground"
            style={{
              fontFamily: fontPreset.fontFamily,
              fontSize: `${fontPreset.fontSize}px`,
            }}
          >
            {message.text || "پیام شما اینجا نمایش داده خواهد شد..."}
          </div>
          <div className="text-xs text-muted-foreground">✨</div>
        </div>

        {/* Hover Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg"
        >
          <div className="text-center text-white">
            <p className="text-sm font-semibold mb-2">برای چاپ کلیک کنید</p>
            <Printer className="w-5 h-5 mx-auto" />
          </div>
        </motion.div>
      </motion.div>

      {/* Print Button */}
      <Button
        onClick={() => printGiftCard(message)}
        variant="outline"
        className="w-full rounded-full flex items-center justify-center gap-2"
      >
        <Printer className="w-4 h-4" />
        چاپ کارت هدیه
      </Button>

      {/* Info */}
      <p className="text-xs text-muted-foreground text-center">
        کارت هدیه شما به صورت خودکار در بسته قرار خواهد گرفت
      </p>
    </motion.div>
  );
};

export default MessagePreview;
