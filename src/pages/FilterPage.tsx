import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, X } from "lucide-react";
import HeaderNew from "@/components/HeaderNew";
import Footer from "@/components/Footer";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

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
  "لوریال",
  "میبلین",
];

const SKIN_TYPES = [
  { value: "oily", label: "چرب" },
  { value: "dry", label: "خشک" },
  { value: "combination", label: "مختلط" },
  { value: "sensitive", label: "حساس" },
  { value: "normal", label: "نرمال" },
];

const FilterPage = () => {
  const navigate = useNavigate();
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

  const [brandSearch, setBrandSearch] = useState("");

  const handleProductTypeChange = (value: string) => {
    setFilters((prev) => ({
      ...prev,
      productType: prev.productType === value ? "" : value,
    }));
  };

  const handleBrandToggle = (brand: string) => {
    setFilters((prev) => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter((b) => b !== brand)
        : [...prev.brands, brand],
    }));
  };

  const handleSkinTypeToggle = (type: string) => {
    setFilters((prev) => ({
      ...prev,
      skinType: prev.skinType.includes(type)
        ? prev.skinType.filter((t) => t !== type)
        : [...prev.skinType, type],
    }));
  };

  const handleSpecialFilterChange = (key: keyof FilterState["specialFilters"]) => {
    setFilters((prev) => ({
      ...prev,
      specialFilters: {
        ...prev.specialFilters,
        [key]: !prev.specialFilters[key],
      },
    }));
  };

  const handlePriceChange = (type: "min" | "max", value: number) => {
    setFilters((prev) => ({
      ...prev,
      [type === "min" ? "priceMin" : "priceMax"]: value,
    }));
  };

  const handleReset = () => {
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
  };

  const filteredBrands = BRANDS.filter((brand) => brand.includes(brandSearch));

  const activeFilterCount =
    (filters.productType ? 1 : 0) +
    filters.brands.length +
    filters.skinType.length +
    Object.values(filters.specialFilters).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeaderNew />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        {/* Header with back button */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              بازگشت
            </button>
          </div>
          <h1 className="text-2xl font-semibold">فیلترهای محصول</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Product Type */}
              <Card className="border-border/60 bg-[hsl(var(--color-surface)/0.96)] shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">نوع محصول</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {PRODUCT_TYPES.map((type) => (
                    <label
                      key={type.value}
                      className="flex items-center gap-2 text-xs cursor-pointer hover:text-foreground transition-colors"
                    >
                      <Checkbox
                        checked={filters.productType === type.value}
                        onCheckedChange={() => handleProductTypeChange(type.value)}
                      />
                      <span>{type.label}</span>
                    </label>
                  ))}
                </CardContent>
              </Card>

              {/* Brand */}
              <Card className="border-border/60 bg-[hsl(var(--color-surface)/0.96)] shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">برند</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Input
                    placeholder="جستجو..."
                    value={brandSearch}
                    onChange={(e) => setBrandSearch(e.target.value)}
                    className="h-8 text-xs"
                    dir="rtl"
                  />
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {filteredBrands.map((brand) => (
                      <label
                        key={brand}
                        className="flex items-center gap-2 text-xs cursor-pointer hover:text-foreground transition-colors"
                      >
                        <Checkbox
                          checked={filters.brands.includes(brand)}
                          onCheckedChange={() => handleBrandToggle(brand)}
                        />
                        <span>{brand}</span>
                      </label>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Price Range */}
              <Card className="border-border/60 bg-[hsl(var(--color-surface)/0.96)] shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">بازه قیمت</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs text-muted-foreground">از</label>
                    <Input
                      type="number"
                      value={filters.priceMin}
                      onChange={(e) => handlePriceChange("min", parseInt(e.target.value))}
                      placeholder="0"
                      className="h-8 text-xs"
                      dir="ltr"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-muted-foreground">تا</label>
                    <Input
                      type="number"
                      value={filters.priceMax}
                      onChange={(e) => handlePriceChange("max", parseInt(e.target.value))}
                      placeholder="10000000"
                      className="h-8 text-xs"
                      dir="ltr"
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground">تومان</p>
                </CardContent>
              </Card>

              {/* Skin Type */}
              <Card className="border-border/60 bg-[hsl(var(--color-surface)/0.96)] shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">نوع پوست</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {SKIN_TYPES.map((type) => (
                    <label
                      key={type.value}
                      className="flex items-center gap-2 text-xs cursor-pointer hover:text-foreground transition-colors"
                    >
                      <Checkbox
                        checked={filters.skinType.includes(type.value)}
                        onCheckedChange={() => handleSkinTypeToggle(type.value)}
                      />
                      <span>{type.label}</span>
                    </label>
                  ))}
                </CardContent>
              </Card>

              {/* Special Filters */}
              <Card className="border-border/60 bg-[hsl(var(--color-surface)/0.96)] shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">فیلترهای خاص</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {[
                    { key: "discount", label: "تخفیف‌دار" },
                    { key: "bestseller", label: "پرفروش" },
                    { key: "new", label: "جدید" },
                    { key: "original", label: "اورجینال" },
                    { key: "inStock", label: "موجود در انبار" },
                  ].map(({ key, label }) => (
                    <label
                      key={key}
                      className="flex items-center gap-2 text-xs cursor-pointer hover:text-foreground transition-colors"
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
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="space-y-2">
                <Button className="w-full rounded-full">اعمال فیلتر</Button>
                {activeFilterCount > 0 && (
                  <Button
                    variant="outline"
                    className="w-full rounded-full"
                    onClick={handleReset}
                  >
                    پاک کردن فیلترها
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Results Area */}
          <div className="lg:col-span-3">
            <Card className="border-border/60 bg-[hsl(var(--color-surface)/0.96)] shadow-sm">
              <CardHeader className="pb-4 text-right border-b border-border/40">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {activeFilterCount > 0 && `${activeFilterCount} فیلتر فعال`}
                  </span>
                  <CardTitle className="text-base">نتایج جستجو</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="py-8 text-center text-muted-foreground">
                <p className="text-sm">
                  فیلترهای خود را انتخاب کنید و بر روی دکمهٔ «اعمال فیلتر» کلیک کنید تا محصولات فیلتر شده را ببینید.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FilterPage;
