import { useState, useEffect } from "react";
import { ChevronDown, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface MenuSection {
  id: string;
  label: string;
  color: string;
  items: MenuItem[];
}

interface MenuItem {
  id: string;
  label: string;
  subitems?: string[];
}

const MENU_SECTIONS: MenuSection[] = [
  {
    id: "categories",
    label: "دسته‌بندی محصولات",
    color: "rose",
    items: [
      { id: "lipstick", label: "رژ لب" },
      { id: "eyeliner", label: "خط چشم" },
      { id: "mascara", label: "ریمل" },
      { id: "eyeshadow", label: "سایه چشم" },
      { id: "foundation", label: "کرم پودر" },
      { id: "concealer", label: "پنکیک و کانسیلر" },
      { id: "blush", label: "رژ گونه و هایلایتر" },
      { id: "nails", label: "لاک و ابزار ناخن" },
      { id: "skincare", label: "مراقبت پوست" },
      { id: "haircare", label: "مراقبت مو" },
      { id: "fragrance", label: "عطر و بادی اسپلش" },
      { id: "tools", label: "ابزار آرایشی" },
    ],
  },
  {
    id: "brands",
    label: "برندها",
    color: "champagne",
    items: [
      {
        id: "dior",
        label: "Dior",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
      {
        id: "chanel",
        label: "Chanel",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
      {
        id: "maybelline",
        label: "Maybelline",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
      {
        id: "loreal",
        label: "L'Oréal",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
      {
        id: "mac",
        label: "MAC",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
      {
        id: "hudabeauty",
        label: "Huda Beauty",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
      {
        id: "fentybeauty",
        label: "Fenty Beauty",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
      {
        id: "benefit",
        label: "Benefit",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
      {
        id: "ordinary",
        label: "The Ordinary",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
      {
        id: "neutrogena",
        label: "Neutrogena",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
      {
        id: "laroche",
        label: "La Roche-Posay",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
      {
        id: "bioderma",
        label: "Bioderma",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
      {
        id: "sheglam",
        label: "Sheglam",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
      {
        id: "flormar",
        label: "Flormar",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
      {
        id: "essence",
        label: "Essence",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
      {
        id: "goldenrose",
        label: "Golden Rose",
        subitems: ["محصولات آرایشی", "مراقبت پوست", "مراقبت مو", "عطر"],
      },
    ],
  },
  {
    id: "special",
    label: "ویژه‌ها و تخفیف‌ها",
    color: "berry",
    items: [
      { id: "today-discount", label: "تخفیف‌های امروز" },
      { id: "bestsellers", label: "پرفروش‌ترین‌ها" },
      { id: "new-products", label: "محصولات جدید" },
      { id: "monthly-offer", label: "پیشنهاد ویژه ماه" },
      { id: "gifts", label: "هدیه و ست‌های ویژه" },
      { id: "limited", label: "محصولات محدود" },
    ],
  },
];

interface HamburgerMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const HamburgerMenu = ({ isOpen, onClose }: HamburgerMenuProps) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(["categories"])
  );
  const [expandedBrands, setExpandedBrands] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const toggleBrand = (brandId: string) => {
    const newExpanded = new Set(expandedBrands);
    if (newExpanded.has(brandId)) {
      newExpanded.delete(brandId);
    } else {
      newExpanded.add(brandId);
    }
    setExpandedBrands(newExpanded);
  };

  const getColorClass = (color: string) => {
    const colorMap: Record<string, string> = {
      // تیره‌ترین (Deep Berry - تیره)
      berry: "bg-[hsl(var(--deep-berry)/0.20)] hover:bg-[hsl(var(--deep-berry)/0.28)]",
      // میانی (Rose Gold - متوسط)
      rose: "bg-[hsl(var(--rose-gold-mist)/0.14)] hover:bg-[hsl(var(--rose-gold-mist)/0.20)]",
      // روشن‌ترین (Champagne - روشن)
      champagne:
        "bg-[hsl(var(--champagne-blush)/0.10)] hover:bg-[hsl(var(--champagne-blush)/0.16)]",
    };
    return colorMap[color] || colorMap.rose;
  };

  const getAccentColor = (color: string) => {
    const colorMap: Record<string, string> = {
      berry: "hsl(var(--deep-berry))",
      rose: "hsl(var(--rose-gold-mist))",
      champagne: "hsl(var(--champagne-blush))",
    };
    return colorMap[color] || colorMap.rose;
  };

  const getSectionBgColor = (color: string) => {
    const colorMap: Record<string, string> = {
      // تیره‌ترین - رنگ پس‌زمینه تیره
      berry: "bg-[hsl(var(--deep-berry)/0.06)]",
      // میانی - رنگ پس‌زمینه متوسط
      rose: "bg-[hsl(var(--rose-gold-mist)/0.04)]",
      // روشن‌ترین - رنگ پس‌زمینه روشن
      champagne: "bg-[hsl(var(--champagne-blush)/0.03)]",
    };
    return colorMap[color] || colorMap.rose;
  };

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 z-30"
          />
        )}
      </AnimatePresence>

      {/* Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed right-0 top-0 h-screen w-full sm:max-w-md bg-background z-40 border-l border-border/50 overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 flex items-center justify-between p-4 border-b border-border/40 bg-background/95 backdrop-blur-sm">
              <button
                onClick={onClose}
                className="p-2 hover:bg-background/70 rounded-lg transition-colors"
                aria-label="بستن منو"
              >
                <X className="w-5 h-5" />
              </button>
              <h2 className="text-base font-semibold">منوی دسته‌بندی</h2>
            </div>

            {/* Menu Sections */}
            <div className="p-4 space-y-3">
              {MENU_SECTIONS.map((section) => (
                <div
                  key={section.id}
                  className={`space-y-1 rounded-xl p-3 transition-all duration-200 ${getSectionBgColor(
                    section.color
                  )}`}
                >
                  {/* Section Header */}
                  <button
                    onClick={() => toggleSection(section.id)}
                    aria-expanded={expandedSections.has(section.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 ${getColorClass(
                      section.color
                    )}`}
                    style={{
                      boxShadow: expandedSections.has(section.id)
                        ? `0 0 12px ${getAccentColor(section.color)}30`
                        : "none",
                    }}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        expandedSections.has(section.id) ? "rotate-180" : ""
                      }`}
                    />
                    <span className="font-medium text-sm">{section.label}</span>
                  </button>

                  {/* Section Items */}
                  <AnimatePresence>
                    {expandedSections.has(section.id) && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-1 pl-2">
                          {section.items.map((item, index) => (
                            <div key={item.id}>
                              {item.subitems ? (
                                // Brand with subitems
                                <div>
                                  <button
                                    onClick={() => toggleBrand(item.id)}
                                    className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg hover:bg-background/70 transition-colors text-sm text-right"
                                  >
                                    <ChevronDown
                                      className={`w-3 h-3 transition-transform duration-200 ${
                                        expandedBrands.has(item.id)
                                          ? "rotate-180"
                                          : ""
                                      }`}
                                    />
                                    <span>{item.label}</span>
                                  </button>

                                  {/* Brand Subitems */}
                                  <AnimatePresence>
                                    {expandedBrands.has(item.id) && (
                                      <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.15 }}
                                        className="overflow-hidden"
                                      >
                                        <div className="space-y-1 pr-4">
                                          {item.subitems.map((subitem) => (
                                            <button
                                              key={subitem}
                                              className="w-full text-right px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-background/50"
                                            >
                                              {subitem}
                                            </button>
                                          ))}
                                        </div>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              ) : (
                                // Regular item
                                <button className="w-full text-right px-4 py-2.5 text-sm hover:bg-background/70 rounded-lg transition-colors">
                                  {item.label}
                                </button>
                              )}

                              {/* Divider */}
                              {index < section.items.length - 1 && (
                                <div className="h-px bg-border/20 my-1" />
                              )}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              ))}
            </div>

            {/* Footer Spacing */}
            <div className="h-8" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default HamburgerMenu;
