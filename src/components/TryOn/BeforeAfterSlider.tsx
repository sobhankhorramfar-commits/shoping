import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

const BeforeAfterSlider = ({
  beforeImage,
  afterImage,
  beforeLabel = "قبل",
  afterLabel = "بعد",
}: BeforeAfterSliderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;

    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const handleTouchStart = () => {
    setIsDragging(true);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = (x / rect.width) * 100;

    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("touchmove", handleTouchMove);
      document.addEventListener("touchend", handleTouchEnd);

      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
        document.removeEventListener("touchmove", handleTouchMove);
        document.removeEventListener("touchend", handleTouchEnd);
      };
    }
  }, [isDragging]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          برای مقایسه بکشید
        </p>
      </div>

      <div
        ref={containerRef}
        className="relative w-full aspect-square md:aspect-video rounded-lg overflow-hidden bg-background/50 border border-border/40 cursor-col-resize select-none"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        {/* Before Image (Background) */}
        <div className="absolute inset-0">
          <img
            src={beforeImage}
            alt={beforeLabel}
            className="w-full h-full object-cover"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>

        {/* After Image (Overlay) */}
        <motion.div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
          animate={{ width: `${sliderPosition}%` }}
          transition={{ type: "tween", duration: 0 }}
        >
          <img
            src={afterImage}
            alt={afterLabel}
            className="w-full h-full object-cover"
            style={{ width: `${(100 / sliderPosition) * 100}%` }}
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </motion.div>

        {/* Slider Handle */}
        <motion.div
          className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-[hsl(var(--rose-gold-mist))] to-[hsl(var(--champagne-blush))] cursor-col-resize"
          style={{ left: `${sliderPosition}%` }}
          animate={{ left: `${sliderPosition}%` }}
          transition={{ type: "tween", duration: 0 }}
        >
          {/* Handle Circle */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="flex gap-1">
              <svg
                className="w-4 h-4 text-[hsl(var(--rose-gold-mist))]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
              <svg
                className="w-4 h-4 text-[hsl(var(--rose-gold-mist))]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </div>
          </motion.div>
        </motion.div>

        {/* Labels */}
        <div className="absolute top-4 left-4 text-white text-xs font-semibold drop-shadow-lg">
          {beforeLabel}
        </div>
        <div className="absolute top-4 right-4 text-white text-xs font-semibold drop-shadow-lg">
          {afterLabel}
        </div>
      </div>

      {/* Percentage Display */}
      <div className="flex items-center justify-center">
        <div className="text-xs text-muted-foreground">
          {Math.round(sliderPosition)}% {afterLabel}
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
