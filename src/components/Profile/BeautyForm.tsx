import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Save, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  BeautyProfile,
  getProfileTemplates,
  updateBeautyProfile,
} from "@/services/beautyProfileApi";

interface BeautyFormProps {
  profile: BeautyProfile;
  onSave: (profile: BeautyProfile) => void;
  isLoading?: boolean;
}

const BeautyForm = ({ profile, onSave, isLoading }: BeautyFormProps) => {
  const [formData, setFormData] = useState(profile);
  const [templates, setTemplates] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    getProfileTemplates().then(setTemplates);
  }, []);

  const handleSkinTypeChange = (type: string) => {
    setFormData((prev) => ({ ...prev, skinType: type }));
  };

  const handleSkinToneChange = (tone: string) => {
    setFormData((prev) => ({ ...prev, skinTone: tone }));
  };

  const handleHairColorChange = (color: string) => {
    setFormData((prev) => ({ ...prev, hairColor: color }));
  };

  const handleSensitivityToggle = (sensitivity: string) => {
    setFormData((prev) => ({
      ...prev,
      sensitivities: prev.sensitivities.includes(sensitivity)
        ? prev.sensitivities.filter((s) => s !== sensitivity)
        : [...prev.sensitivities, sensitivity],
    }));
  };

  const handleBrandToggle = (brand: string) => {
    setFormData((prev) => ({
      ...prev,
      preferredBrands: prev.preferredBrands.includes(brand)
        ? prev.preferredBrands.filter((b) => b !== brand)
        : [...prev.preferredBrands, brand],
    }));
  };

  const handleCategoryToggle = (category: string) => {
    setFormData((prev) => ({
      ...prev,
      preferredCategories: prev.preferredCategories.includes(category)
        ? prev.preferredCategories.filter((c) => c !== category)
        : [...prev.preferredCategories, category],
    }));
  };

  const handleBudgetChange = (budget: string) => {
    setFormData((prev) => ({ ...prev, budgetRange: budget }));
  };

  const handleNewsletterChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, newsletterOptIn: checked }));
  };

  const handleRecommendationsChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, personalizedRecommendations: checked }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const updated = await updateBeautyProfile(formData.userId, formData);
      onSave(updated);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error("Error saving profile:", error);
    } finally {
      setIsSaving(false);
    }
  };

  if (!templates) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Skin Type */}
      <div className="space-y-3">
        <label className="text-sm font-semibold">نوع پوست</label>
        <div className="grid grid-cols-2 gap-2">
          {templates.skinTypes.map((type: any) => (
            <motion.button
              key={type.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSkinTypeChange(type.id)}
              className={`p-3 rounded-lg border-2 transition-all text-right text-sm ${
                formData.skinType === type.id
                  ? "border-[hsl(var(--rose-gold-mist))] bg-[hsl(var(--rose-gold-mist)/0.1)]"
                  : "border-border/40 hover:border-border/60 bg-background/50"
              }`}
            >
              <div className="font-semibold">{type.label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {type.description}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Skin Tone */}
      <div className="space-y-3">
        <label className="text-sm font-semibold">رنگ پوست</label>
        <div className="flex flex-wrap gap-2">
          {templates.skinTones.map((tone: any) => (
            <motion.button
              key={tone.id}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSkinToneChange(tone.id)}
              className={`w-12 h-12 rounded-full border-2 transition-all ${
                formData.skinTone === tone.id
                  ? "border-foreground ring-2 ring-[hsl(var(--rose-gold-mist))]"
                  : "border-border/40 hover:border-border/60"
              }`}
              style={{ backgroundColor: tone.hex }}
              title={tone.label}
            />
          ))}
        </div>
      </div>

      {/* Hair Color */}
      <div className="space-y-3">
        <label className="text-sm font-semibold">رنگ مو</label>
        <div className="flex flex-wrap gap-2">
          {templates.hairColors.map((color: any) => (
            <motion.button
              key={color.id}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleHairColorChange(color.id)}
              className={`w-12 h-12 rounded-full border-2 transition-all ${
                formData.hairColor === color.id
                  ? "border-foreground ring-2 ring-[hsl(var(--rose-gold-mist))]"
                  : "border-border/40 hover:border-border/60"
              }`}
              style={{ backgroundColor: color.hex }}
              title={color.label}
            />
          ))}
        </div>
      </div>

      {/* Sensitivities */}
      <div className="space-y-3">
        <label className="text-sm font-semibold">حساسیت‌ها (اختیاری)</label>
        <div className="space-y-2">
          {templates.sensitivities.map((sens: any) => (
            <label
              key={sens.id}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-background/50 cursor-pointer transition-colors"
            >
              <Checkbox
                checked={formData.sensitivities.includes(sens.id)}
                onCheckedChange={() => handleSensitivityToggle(sens.id)}
              />
              <div className="flex-1 text-right">
                <div className="text-sm font-medium">{sens.label}</div>
                <div className="text-xs text-muted-foreground">
                  {sens.description}
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Budget Range */}
      <div className="space-y-3">
        <label className="text-sm font-semibold">بودجهٔ ماهانه</label>
        <div className="space-y-2">
          {templates.budgetRanges.map((budget: any) => (
            <motion.button
              key={budget.id}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => handleBudgetChange(budget.id)}
              className={`w-full p-3 rounded-lg border-2 transition-all text-right ${
                formData.budgetRange === budget.id
                  ? "border-[hsl(var(--champagne-blush))] bg-[hsl(var(--champagne-blush)/0.1)]"
                  : "border-border/40 hover:border-border/60 bg-background/50"
              }`}
            >
              <div className="font-semibold text-sm">{budget.label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {budget.description}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Preferred Brands */}
      <div className="space-y-3">
        <label className="text-sm font-semibold">برندهای مورد علاقه</label>
        <div className="flex flex-wrap gap-2">
          {templates.brands.map((brand: string) => (
            <motion.button
              key={brand}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleBrandToggle(brand)}
              className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                formData.preferredBrands.includes(brand)
                  ? "bg-[hsl(var(--deep-berry)/0.2)] border border-[hsl(var(--deep-berry))]"
                  : "bg-background/50 border border-border/40 hover:border-border/60"
              }`}
            >
              {brand}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Preferred Categories */}
      <div className="space-y-3">
        <label className="text-sm font-semibold">دسته‌بندی‌های مورد علاقه</label>
        <div className="flex flex-wrap gap-2">
          {templates.categories.map((cat: any) => (
            <motion.button
              key={cat.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCategoryToggle(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                formData.preferredCategories.includes(cat.id)
                  ? "bg-[hsl(var(--rose-gold-mist)/0.2)] border border-[hsl(var(--rose-gold-mist))]"
                  : "bg-background/50 border border-border/40 hover:border-border/60"
              }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Newsletter & Recommendations */}
      <div className="space-y-3 p-4 rounded-lg bg-[hsl(var(--champagne-blush)/0.05)] border border-border/40">
        <label className="flex items-center gap-3 cursor-pointer">
          <Checkbox
            checked={formData.newsletterOptIn}
            onCheckedChange={handleNewsletterChange}
          />
          <span className="text-sm">اشتراک در خبرنامهٔ ویژه</span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer">
          <Checkbox
            checked={formData.personalizedRecommendations}
            onCheckedChange={handleRecommendationsChange}
          />
          <span className="text-sm">پیشنهادات شخصی‌سازی‌شده بر اساس پروفایل</span>
        </label>
      </div>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex gap-3"
      >
        <Button
          onClick={handleSave}
          disabled={isSaving}
          className="flex-1 rounded-full flex items-center justify-center gap-2"
        >
          {isSaving ? (
            <Loader className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {isSaving ? "در حال ذخیره..." : "ذخیرهٔ پروفایل"}
        </Button>
      </motion.div>

      {/* Success Message */}
      {saveSuccess && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 text-sm text-center"
        >
          ✓ پروفایل شما با موفقیت ذخیره شد
        </motion.div>
      )}
    </motion.div>
  );
};

export default BeautyForm;
