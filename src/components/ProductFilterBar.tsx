import { useState, useCallback } from "react";
import { ChevronDown, X, Sliders } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

interface FilterState {
  productType: string;
  brands: string[];
  priceMin: number;
  priceMax: number;
  skinType: string[];
  specialFilters: {
    discount: boolean;
    bestseller: boolean;
    new: boolean;
    original: boolean;
    inStock: boolean;
  };
}

const PRODUCT_TYPES = [
  { value: "face", label: "آرایش صورت" },
  { value: "eye", label: "آرایش چشم" },
  { value: "skincare", label: "مراقبت پوست" },
  { value: "lip", label: "آرایش لب" },
  { value: "hair", label: "مراقبت مو" },
  { value: "fragrance", label: "عطر و بادی اسپلش" },
  { value: "tools", label: "ابزار آرایشی" },
];

const BRANDS = [
  "گلامور بُتی",
  "شنل",
  "دیور",
  "لانکوم",
  "استی لودر",
  "ماک",
  "بوبی براون",
  "کلینیک",
];

const SKIN_TYPES = [
  { value: "oily", label: "چرب" },
  { value: "dry", label: "خشک" },
  { value: "combination", label: "مختلط" },
  { value: "sensitive", label: "حساس" },
  { value: "normal", label: "نرمال" },
];

const ProductFilterBar = () => {
  const [filters, setFilters] = useState<FilterState>({
    productType: "",
    brands: [],
    priceMin: 0,
    priceMax: 10000000,
    skinType: [],
    specialFilters: {
      discount: false,
      bestseller: false,
      new: false,
      original: false,
      inStock: false,
    },
  });

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [brandSearch, setBrandSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleProductTypeChange = useCallback((value: string) => {
    setFilters((prev) => ({
      ...prev,
      productType: prev.productType === value ? "" : value,
    }));
    setOpenDropdown(null);
  }, []);

  const handleBrandToggle = useCallback((brand: string) => {
    setFilters((prev) => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter((b) => b !== brand)
        : [...prev.brands, brand],
    }));
  }, []);

  const handleSkinTypeToggle = useCallback((type: string) => {
    setFilters((prev) => ({
      ...prev,
      skinType: prev.skinType.includes(type)
        ? prev.skinType.filter((t) => t !== type)
        : [...prev.skinType, type],
    }));
  }, []);

  const handleSpecialFilterChange = useCallback(
    (key: keyof FilterState["specialFilters"]) => {
      setFilters((prev) => ({
        ...prev,
        specialFilters: {
          ...prev.specialFilters,
          [key]: !prev.specialFilters[key],
        },
      }));
    },
    []
  );

  const handlePriceChange = useCallback(
    (type: "min" | "max", value: number) => {
      setFilters((prev) => ({
        ...prev,
        [type === "min" ? "priceMin" : "priceMax"]: value,
      }));
    },
    []
  );

  const handleReset = useCallback(() => {
    setFilters({
      productType: "",
      brands: [],
      priceMin: 0,
      priceMax: 10000000,
      skinType: [],
      specialFilters: {
        discount: false,
        bestseller: false,
        new: false,
        original: false,
        inStock: false,
      },
    });
    setBrandSearch("");
  }, []);

  const filteredBrands = BRANDS.filter((brand) =>
    brand.includes(brandSearch)
  );

  const activeFilterCount =
    (filters.productType ? 1 : 0) +
    filters.brands.length +
    filters.skinType.length +
    Object.values(filters.specialFilters).filter(Boolean).length;

  // Desktop view
  return (
    <>
      {/* Desktop Filter Bar */}
      <div className="hidden sm:flex items-center gap-2 flex-1 max-w-2xl">
        {/* Product Type */}
        <div className="relative">
          <button
            onClick={() =>
              setOpenDropdown(
                openDropdown === "type" ? null : "type"
              )
            }
            className="flex items-center gap-1 px-3 py-2 rounded-lg text-xs border border-border/60 bg-background/50 hover:bg-background/70 transition-colors text-right"
          >
            <ChevronDown className="w-3 h-3" />
            <span className="truncate">
              {filters.productType
                ? PRODUCT_TYPES.find((p) => p.value === filters.productType)
                    ?.label
                : "نوع محصول"}
            </span>
          </button>
          {openDropdown === "type" && (
            <div className="absolute top-full right-0 mt-1 w-40 bg-background border border-border/60 rounded-lg shadow-sm z-50">
              {PRODUCT_TYPES.map((type) => (
                <button
                  key={type.value}
                  onClick={() => handleProductTypeChange(type.value)}
                  className="w-full text-right px-3 py-2 text-xs hover:bg-background/70 transition-colors border-b border-border/30 last:border-b-0"
                >
                  {type.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Brand */}
        <div className="relative">
          <button
            onClick={() =>
              setOpenDropdown(
                openDropdown === "brand" ? null : "brand"
              )
            }
            className="flex items-center gap-1 px-3 py-2 rounded-lg text-xs border border-border/60 bg-background/50 hover:bg-background/70 transition-colors text-right"
          >
            <ChevronDown className="w-3 h-3" />
            <span className="truncate">
              {filters.brands.length > 0
                ? `برند (${filters.brands.length})`
                : "برند"}
            </span>
          </button>
          {openDropdown === "brand" && (
            <div className="absolute top-full right-0 mt-1 w-48 bg-background border border-border/60 rounded-lg shadow-sm z-50">
              <Input
                placeholder="جستجو..."
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                className="m-2 h-8 text-xs"
                dir="rtl"
              />
              <div className="max-h-40 overflow-y-auto">
                {filteredBrands.map((brand) => (
                  <label
                    key={brand}
                    className="flex items-center gap-2 px-3 py-2 text-xs hover:bg-background/70 cursor-pointer transition-colors"
                  >
                    <Checkbox
                      checked={filters.brands.includes(brand)}
                      onCheckedChange={() => handleBrandToggle(brand)}
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Price Range */}
        <div className="flex items-center gap-1 px-3 py-2 rounded-lg text-xs border border-border/60 bg-background/50">
          <input
            type="number"
            value={filters.priceMin}
            onChange={(e) =>
              handlePriceChange("min", parseInt(e.target.value))
            }
            placeholder="از"
            className="w-16 bg-transparent text-right outline-none text-xs"
            dir="rtl"
          />
          <span className="text-muted-foreground">-</span>
          <input
            type="number"
            value={filters.priceMax}
            onChange={(e) =>
              handlePriceChange("max", parseInt(e.target.value))
            }
            placeholder="تا"
            className="w-16 bg-transparent text-right outline-none text-xs"
            dir="rtl"
          />
          <span className="text-muted-foreground text-[10px]">تومان</span>
        </div>

        {/* Skin Type Pills */}
        <div className="flex items-center gap-1">
          {SKIN_TYPES.map((type) => (
            <button
              key={type.value}
              onClick={() => handleSkinTypeToggle(type.value)}
              className={`px-2 py-1 rounded-full text-xs transition-colors ${
                filters.skinType.includes(type.value)
                  ? "bg-[hsl(var(--color-accent)/0.15)] border border-[hsl(var(--color-accent)/0.5)] text-foreground"
                  : "border border-border/40 bg-background/50 hover:bg-background/70 text-muted-foreground"
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>

        {/* Special Filters */}
        <div className="relative">
          <button
            onClick={() =>
              setOpenDropdown(
                openDropdown === "special" ? null : "special"
              )
            }
            className="flex items-center gap-1 px-3 py-2 rounded-lg text-xs border border-border/60 bg-background/50 hover:bg-background/70 transition-colors"
          >
            <ChevronDown className="w-3 h-3" />
            <span>فیلترهای خاص</span>
          </button>
          {openDropdown === "special" && (
            <div className="absolute top-full right-0 mt-1 w-40 bg-background border border-border/60 rounded-lg shadow-sm z-50 p-2 space-y-2">
              {[
                { key: "discount", label: "تخفیف‌دار" },
                { key: "bestseller", label: "پرفروش" },
                { key: "new", label: "جدید" },
                { key: "original", label: "اورجینال" },
                { key: "inStock", label: "موجود در انبار" },
              ].map(({ key, label }) => (
                <label
                  key={key}
                  className="flex items-center gap-2 text-xs cursor-pointer"
                >
                  <Checkbox
                    checked={
                      filters.specialFilters[
                        key as keyof FilterState["specialFilters"]
                      ]
                    }
                    onCheckedChange={() =>
                      handleSpecialFilterChange(
                        key as keyof FilterState["specialFilters"]
                      )
                    }
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Apply & Reset Buttons */}
        <div className="flex items-center gap-2 ml-auto">
          <Button
            size="sm"
            className="rounded-full px-4 text-xs h-9"
          >
            اعمال فیلتر
          </Button>
          {activeFilterCount > 0 && (
            <Button
              size="sm"
              variant="outline"
              onClick={handleReset}
              className="rounded-full px-4 text-xs h-9"
            >
              پاک کردن
            </Button>
          )}
        </div>
      </div>

      {/* Mobile Filter Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="sm:hidden flex items-center gap-2 px-3 py-2 rounded-lg text-xs border border-border/60 bg-background/50 hover:bg-background/70 transition-colors"
      >
        <Sliders className="w-4 h-4" />
        <span>
          فیلتر
          {activeFilterCount > 0 && ` (${activeFilterCount})`}
        </span>
      </button>

      {/* Mobile Filter Sheet */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 sm:hidden">
          <div className="fixed bottom-0 left-0 right-0 bg-background rounded-t-2xl p-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1"
              >
                <X className="w-5 h-5" />
              </button>
              <h2 className="text-base font-semibold">فیلتر محصولات</h2>
            </div>

            <div className="space-y-4">
              {/* Mobile filters content */}
              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-2 block">
                  نوع محصول
                </label>
                <select
                  value={filters.productType}
                  onChange={(e) =>
                    handleProductTypeChange(e.target.value)
                  }
                  className="w-full px-3 py-2 rounded-lg border border-border/60 bg-background text-sm"
                >
                  <option value="">همه</option>
                  {PRODUCT_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-2 block">
                  بازه قیمت
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={filters.priceMin}
                    onChange={(e) =>
                      handlePriceChange("min", parseInt(e.target.value))
                    }
                    placeholder="از"
                    className="flex-1 px-3 py-2 rounded-lg border border-border/60 bg-background text-sm"
                  />
                  <input
                    type="number"
                    value={filters.priceMax}
                    onChange={(e) =>
                      handlePriceChange("max", parseInt(e.target.value))
                    }
                    placeholder="تا"
                    className="flex-1 px-3 py-2 rounded-lg border border-border/60 bg-background text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-2 block">
                  نوع پوست
                </label>
                <div className="flex flex-wrap gap-2">
                  {SKIN_TYPES.map((type) => (
                    <button
                      key={type.value}
                      onClick={() => handleSkinTypeToggle(type.value)}
                      className={`px-3 py-1 rounded-full text-xs transition-colors ${
                        filters.skinType.includes(type.value)
                          ? "bg-[hsl(var(--color-accent)/0.15)] border border-[hsl(var(--color-accent)/0.5)]"
                          : "border border-border/40 bg-background/50"
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  className="flex-1 rounded-full"
                  onClick={() => setMobileOpen(false)}
                >
                  اعمال فیلتر
                </Button>
                {activeFilterCount > 0 && (
                  <Button
                    variant="outline"
                    className="flex-1 rounded-full"
                    onClick={handleReset}
                  >
                    پاک کردن
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductFilterBar;
