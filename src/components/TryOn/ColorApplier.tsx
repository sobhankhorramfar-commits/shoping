import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { TryOnColor } from "@/services/tryOnApi";

interface ColorApplierProps {
  baseImage: string;
  selectedColor: TryOnColor | null;
  lighting: string; // "day" | "studio" | "night"
  onImageGenerated: (imageData: string) => void;
  isLoading?: boolean;
}

const ColorApplier = ({
  baseImage,
  selectedColor,
  lighting,
  onImageGenerated,
  isLoading,
}: ColorApplierProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Lighting adjustments
  const lightingAdjustments: Record<string, { brightness: number; saturation: number; blur: number }> = {
    day: { brightness: 1.1, saturation: 1, blur: 0 },
    studio: { brightness: 1.2, saturation: 1.1, blur: 0.5 },
    night: { brightness: 0.9, saturation: 0.9, blur: 1 },
  };

  useEffect(() => {
    if (!baseImage || !selectedColor || !canvasRef.current) return;

    const processImage = async () => {
      setIsProcessing(true);

      try {
        const canvas = canvasRef.current!;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Load base image
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          // Set canvas size
          canvas.width = img.width;
          canvas.height = img.height;

          // Draw base image
          ctx.drawImage(img, 0, 0);

          // Get lighting adjustments
          const adjustments = lightingAdjustments[lighting] || lightingAdjustments.day;

          // Apply color overlay with blend mode
          ctx.globalCompositeOperation = "multiply";
          ctx.fillStyle = selectedColor.hex;
          ctx.globalAlpha = 0.6; // Opacity for color overlay

          // Create a mask for the lips area (simplified)
          // در واقعیت، باید mask دقیق‌تری استفاده کنید
          const centerX = canvas.width / 2;
          const centerY = (canvas.height * 2) / 3; // Lower part of face

          // Ellipse for lips area
          ctx.beginPath();
          ctx.ellipse(centerX, centerY, 40, 25, 0, 0, Math.PI * 2);
          ctx.fill();

          // Reset composite operation
          ctx.globalCompositeOperation = "source-over";
          ctx.globalAlpha = 1;

          // Apply lighting adjustments
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imageData.data;

          for (let i = 0; i < data.length; i += 4) {
            // Apply brightness
            data[i] = Math.min(255, data[i] * adjustments.brightness);
            data[i + 1] = Math.min(255, data[i + 1] * adjustments.brightness);
            data[i + 2] = Math.min(255, data[i + 2] * adjustments.brightness);

            // Apply saturation
            const gray =
              data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
            data[i] = Math.round(
              gray + (data[i] - gray) * adjustments.saturation
            );
            data[i + 1] = Math.round(
              gray + (data[i + 1] - gray) * adjustments.saturation
            );
            data[i + 2] = Math.round(
              gray + (data[i + 2] - gray) * adjustments.saturation
            );
          }

          ctx.putImageData(imageData, 0, 0);

          // Apply blur if needed
          if (adjustments.blur > 0) {
            // Simple blur effect (in production, use better blur algorithm)
            ctx.filter = `blur(${adjustments.blur}px)`;
            ctx.drawImage(canvas, 0, 0);
            ctx.filter = "none";
          }

          // Generate image data
          const imageData64 = canvas.toDataURL("image/png");
          onImageGenerated(imageData64);
        };

        img.src = baseImage;
      } catch (error) {
        console.error("Error processing image:", error);
      } finally {
        setIsProcessing(false);
      }
    };

    processImage();
  }, [baseImage, selectedColor, lighting, onImageGenerated]);

  return (
    <div className="space-y-4">
      <div className="relative rounded-lg overflow-hidden bg-background/50 border border-border/40">
        {isProcessing || isLoading ? (
          <div className="aspect-video flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-6 h-6 border-2 border-border/40 border-t-[hsl(var(--rose-gold-mist))] rounded-full"
            />
          </div>
        ) : (
          <canvas
            ref={canvasRef}
            className="w-full h-auto max-h-96 object-cover"
            style={{ display: "block" }}
          />
        )}
      </div>

      {selectedColor && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 rounded-lg bg-[hsl(var(--rose-gold-mist)/0.1)] border border-[hsl(var(--rose-gold-mist)/0.3)]"
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full border-2 border-border/40 shadow-sm"
              style={{ backgroundColor: selectedColor.hex }}
            />
            <div className="flex-1 text-right">
              <p className="text-sm font-semibold">{selectedColor.name}</p>
              <p className="text-xs text-muted-foreground">
                {selectedColor.description}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ColorApplier;
