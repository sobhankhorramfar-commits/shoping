import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Search, ShoppingBag, User, Heart, Trash2, SunMedium, MoonStar, Sliders } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import HamburgerMenu from "@/components/HamburgerMenu";
import BeautyConsultant from "@/components/BeautyConsultant/BeautyConsultant";
import { useCart } from "@/contexts/CartContext";

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
};

const HeaderNew = () => {
  const { items, removeItem, clear } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof document === "undefined") return "light";
    return document.documentElement.classList.contains("dark") ? "dark" : "light";
  });

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement.classList;
    if (theme === "dark") {
      root.add("dark");
      window.localStorage.setItem("theme", "dark");
    } else {
      root.remove("dark");
      window.localStorage.setItem("theme", "light");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const [authOpen, setAuthOpen] = useState(false);
  const [authStep, setAuthStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(90);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!authOpen) return;
    if (authStep !== "otp") return;
    if (timer <= 0) return;

    const id = window.setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => window.clearInterval(id);
  }, [authOpen, authStep, timer]);

  const resetAuthState = () => {
    setAuthStep("phone");
    setPhone("");
    setOtp("");
    setTimer(90);
    setSending(false);
    setError(null);
    setSuccess(false);
  };

  const handleSendOtp = () => {
    setError(null);
    const normalized = phone.replace(/\D/g, "");
    if (normalized.length < 10) {
      setError("لطفا شماره همراه معتبر وارد کنید.");
      return;
    }
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setAuthStep("otp");
      setTimer(90);
    }, 700);
  };

  const handleVerifyOtp = () => {
    setError(null);
    if (otp.length < 6) {
      setError("کد تایید را به صورت کامل وارد کنید.");
      return;
    }
    setSuccess(true);
    window.setTimeout(() => {
      setAuthOpen(false);
      resetAuthState();
      navigate("/account");
    }, 800);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl/80"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center gap-4">
        {/* Right: Hamburger Menu */}
        <div className="flex items-center gap-2 order-1 flex-none">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full border border-border/60"
            aria-label="منوی دسته‌بندی"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        {/* Hamburger Menu Component */}
        <HamburgerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

        {/* Center: Search Box with Filter Icon */}
        <div className="flex-1 order-2 flex justify-center">
          <div className="w-full max-w-xl relative">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative group"
            >
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-muted-foreground">
                <Search className="w-4 h-4" />
              </span>
              <Input
                type="text"
                placeholder="جستجوی برند، محصول یا کالکشن..."
                className="pr-10 pl-12 h-11 rounded-full bg-background/70 border-border/60 focus-visible:ring-rose-200 text-sm"
              />
              <Button
                size="sm"
                onClick={() => navigate("/filters")}
                className="absolute left-1 top-1 bottom-1 rounded-full px-3 text-xs bg-background/50 hover:bg-background/70 border border-border/60 text-muted-foreground hover:text-foreground transition-colors"
                title="فیلترهای محصول"
              >
                <Sliders className="w-4 h-4" />
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Left: Theme Toggle, Beauty Consultant, User Panel & Cart */}
        <div className="flex items-center gap-3 order-3 flex-none">
          {/* Beauty Consultant */}
          <BeautyConsultant variant="button" />

          {/* Theme toggle */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full border border-border/60 transition-colors duration-300"
            aria-label={theme === "dark" ? "تغییر به حالت روز" : "تغییر به حالت شب"}
          >
            {theme === "dark" ? (
              <SunMedium className="w-4 h-4" />
            ) : (
              <MoonStar className="w-4 h-4" />
            )}
          </Button>

          {/* Cart */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="relative rounded-full border border-border/60"
              >
                <ShoppingBag className="w-5 h-5" />
                {items.length > 0 && (
                  <span className="absolute -top-1 -left-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[hsl(var(--deep-berry))] px-1 text-[10px] font-semibold text-[hsl(var(--pearl-white))] shadow-lg">
                    {items.length}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full sm:max-w-md">
              <SheetHeader className="text-right">
                <SheetTitle>سبد خرید شما</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-4 text-right">
                {items.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    هنوز محصولی در سبد نیست؛ از بخش محصولات ویژه، جادوی خرید را شروع کن.
                  </p>
                ) : (
                  <>
                    <p className="text-sm text-muted-foreground">
                      {items.length} انتخاب رویایی در سبد شماست.
                    </p>
                    <div className="space-y-3 text-sm max-h-72 overflow-auto pr-1">
                      {items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between gap-3 py-2 border-b border-border/40">
                          <div className="flex-1">
                            <p className="font-medium line-clamp-1">{item.name}</p>
                            <p className="text-xs text-muted-foreground line-clamp-1">{item.brand}</p>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <span className="text-xs font-semibold whitespace-nowrap">{item.price} تومان</span>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-destructive transition-colors"
                            >
                              <Trash2 className="w-3 h-3" />
                              حذف
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between gap-3 pt-3">
                      <button
                        type="button"
                        onClick={clear}
                        className="text-xs text-muted-foreground hover:text-destructive flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        خالی کردن سبد
                      </button>
                      <Button className="rounded-full flex items-center justify-center gap-2 px-6 py-2 text-sm">
                        <ShoppingBag className="w-4 h-4" />
                        تکمیل خرید لوکس
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>

          {/* User panel + Auth dialog */}
          <Dialog
            open={authOpen}
            onOpenChange={(open) => {
              setAuthOpen(open);
              if (!open) {
                resetAuthState();
              }
            }}
          >
            <DialogTrigger asChild>
              <Button
                type="button"
                variant="outline"
                className="hidden sm:flex items-center gap-2 rounded-full border-border/70 px-3 h-11"
              >
                <Avatar className="w-8 h-8 border border-border/70">
                  <AvatarFallback className="text-xs">GB</AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start text-xs leading-tight">
                  <span className="font-semibold">پنل من</span>
                  <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                    <Heart className="w-3 h-3" />
                    کلاب پریمیوم فعال
                  </span>
                </div>
              </Button>
            </DialogTrigger>

            <DialogTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="flex sm:hidden rounded-full border border-border/60"
              >
                <User className="w-5 h-5" />
              </Button>
            </DialogTrigger>

            <DialogContent dir="rtl" className="sm:max-w-md text-right">
              <DialogHeader className="space-y-1 text-right">
                <DialogTitle className="text-base">
                  {authStep === "phone" ? "ورود یا ثبت نام" : "تایید کد ارسال شده"}
                </DialogTitle>
                <DialogDescription>
                  {authStep === "phone"
                    ? "برای ورود به پنل کاربری، شماره همراه خود را وارد کنید تا کد تایید برای شما ارسال شود."
                    : "کد 6 رقمی ارسال شده به شماره همراه خود را وارد کنید. برای تست می توانید از کد 123456 استفاده کنید."}
                </DialogDescription>
              </DialogHeader>

              {authStep === "phone" && (
                <div className="space-y-4 mt-4">
                  <div className="space-y-1 text-right">
                    <label className="block text-xs text-muted-foreground" htmlFor="auth-phone">
                      شماره همراه
                    </label>
                    <Input
                      id="auth-phone"
                      dir="ltr"
                      inputMode="tel"
                      placeholder="09xxxxxxxxx"
                      className="text-left"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  {error && <p className="text-xs text-destructive">{error}</p>}
                  <Button
                    type="button"
                    className="w-full rounded-full"
                    disabled={sending}
                    onClick={handleSendOtp}
                  >
                    {sending ? "در حال ارسال کد..." : "دریافت کد تایید"}
                  </Button>
                  <p className="text-[11px] text-muted-foreground">
                    با ورود، شرایط استفاده و سیاست حفظ حریم خصوصی گلامور را می پذیرید.
                  </p>
                </div>
              )}

              {authStep === "otp" && (
                <div className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span>کد ارسال شده به {phone || "شماره وارد شده"}</span>
                      <span>
                        {timer > 0
                          ? `ارسال مجدد در ${timer} ثانیه`
                          : "امکان ارسال مجدد کد فعال است"}
                      </span>
                    </div>
                    <InputOTP
                      maxLength={6}
                      value={otp}
                      onChange={(value) => setOtp(value)}
                      className="w-full justify-center"
                    >
                      <InputOTPGroup>
                        {Array.from({ length: 6 }).map((_, index) => (
                          <InputOTPSlot key={index} index={index} />
                        ))}
                      </InputOTPGroup>
                    </InputOTP>
                  </div>
                  {error && <p className="text-xs text-destructive">{error}</p>}
                  {success && (
                    <p className="text-xs text-emerald-500">
                      ورود با موفقیت انجام شد؛ در حال انتقال به پنل کاربری...
                    </p>
                  )}
                  <div className="flex items-center gap-3">
                    <Button
                      type="button"
                      className="flex-1 rounded-full"
                      onClick={handleVerifyOtp}
                    >
                      تایید و ورود
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="px-4 text-xs rounded-full"
                      disabled={timer > 0}
                      onClick={handleSendOtp}
                    >
                      ارسال مجدد کد
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>

        {/* Subtle bottom gradient accent */}
        <div className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-l from-[hsl(var(--champagne-blush))] via-[hsl(var(--rose-gold-mist))] to-[hsl(var(--silky-peach))] opacity-70" />
      </div>
    </motion.header>
  );
};

export default HeaderNew;
