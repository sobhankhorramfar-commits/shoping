import { useState } from "react";
import { motion } from "framer-motion";
import { Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import TryOnModal from "./TryOnModal";

interface TryOnButtonProps {
  productType?: string;
  className?: string;
}

const TryOnButton = ({
  productType = "lip",
  className = "",
}: TryOnButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(true)}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-full border border-border/60 bg-background/50 hover:bg-background/70 transition-all text-sm font-medium ${className}`}
      >
        <Wand2 className="w-4 h-4" />
        <span>آزمایش رنگ</span>
      </motion.button>

      <TryOnModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        productType={productType}
      />
    </>
  );
};

export default TryOnButton;
