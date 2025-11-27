import HeaderNew from "@/components/HeaderNew";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useState, useEffect } from "react";
import BeautyOverview from "@/components/Profile/BeautyOverview";
import BeautyForm from "@/components/Profile/BeautyForm";
import PersonalizedShelf from "@/components/Profile/PersonalizedShelf";
import {
  getBeautyProfile,
  getPersonalizedRecommendations,
  BeautyProfile,
  PersonalizedRecommendation,
} from "@/services/beautyProfileApi";

const UserDashboard = () => {
  const [active, setActive] = useState("overview");
  const [beautyProfile, setBeautyProfile] = useState<BeautyProfile | null>(null);
  const [recommendations, setRecommendations] = useState<PersonalizedRecommendation[]>([]);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(false);

  // Mock user ID - در واقعیت از auth context بگیرید
  const userId = "user_001";

  useEffect(() => {
    loadBeautyProfile();
  }, []);

  const loadBeautyProfile = async () => {
    setIsLoadingProfile(true);
    try {
      const profile = await getBeautyProfile(userId);
      setBeautyProfile(profile);
      if (profile) {
        loadRecommendations();
      }
    } catch (error) {
      console.error("Error loading beauty profile:", error);
    } finally {
      setIsLoadingProfile(false);
    }
  };

  const loadRecommendations = async () => {
    setIsLoadingRecommendations(true);
    try {
      const recs = await getPersonalizedRecommendations(userId);
      setRecommendations(recs);
    } catch (error) {
      console.error("Error loading recommendations:", error);
    } finally {
      setIsLoadingRecommendations(false);
    }
  };

  const handleProfileSave = (updatedProfile: BeautyProfile) => {
    setBeautyProfile(updatedProfile);
    setIsEditingProfile(false);
    loadRecommendations();
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeaderNew />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-start">
          {/* Mobile Navigation - shown only on mobile */}
          <div className="lg:hidden col-span-1">
            <Card className="border-border/60 bg-[hsl(var(--color-surface)/0.96)] shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold text-right">پنل کاربری</CardTitle>
              </CardHeader>
              <Separator className="bg-border/60" />
              <nav className="py-2">
                <Tabs value={active} onValueChange={setActive} className="w-full">
                  <TabsList className="flex flex-col items-stretch bg-transparent p-0 gap-1">
                    <TabsTrigger
                      value="overview"
                      className="rounded-lg px-3 py-2 text-xs data-[state=active]:bg-[hsl(var(--color-accent)/0.08)] data-[state=active]:text-foreground hover:bg-[hsl(var(--color-bg)/0.98)] transition-colors duration-200 text-right"
                    >
                      خلاصه حساب
                    </TabsTrigger>
                    <TabsTrigger
                      value="orders"
                      className="rounded-lg px-3 py-2 text-xs data-[state=active]:bg-[hsl(var(--color-accent)/0.08)] data-[state=active]:text-foreground hover:bg-[hsl(var(--color-bg)/0.98)] transition-colors duration-200 text-right"
                    >
                      سفارشهای من
                    </TabsTrigger>
                    <TabsTrigger
                      value="wishlist"
                      className="rounded-lg px-3 py-2 text-xs data-[state=active]:bg-[hsl(var(--color-accent)/0.08)] data-[state=active]:text-foreground hover:bg-[hsl(var(--color-bg)/0.98)] transition-colors duration-200 text-right"
                    >
                      علاقهمندیها
                    </TabsTrigger>
                    <TabsTrigger
                      value="addresses"
                      className="rounded-lg px-3 py-2 text-xs data-[state=active]:bg-[hsl(var(--color-accent)/0.08)] data-[state=active]:text-foreground hover:bg-[hsl(var(--color-bg)/0.98)] transition-colors duration-200 text-right"
                    >
                      آدرسها
                    </TabsTrigger>
                    <TabsTrigger
                      value="profile"
                      className="rounded-lg px-3 py-2 text-xs data-[state=active]:bg-[hsl(var(--color-accent)/0.08)] data-[state=active]:text-foreground hover:bg-[hsl(var(--color-bg)/0.98)] transition-colors duration-200 text-right"
                    >
                      اطلاعات کاربری
                    </TabsTrigger>
                    <TabsTrigger
                      value="beauty"
                      className="rounded-lg px-3 py-2 text-xs data-[state=active]:bg-[hsl(var(--color-accent)/0.08)] data-[state=active]:text-foreground hover:bg-[hsl(var(--color-bg)/0.98)] transition-colors duration-200 text-right"
                    >
                      پروفایل زیبایی
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </nav>
            </Card>
          </div>

          {/* Desktop Navigation Table - 1/3 width on left */}
          <aside className="hidden lg:block lg:sticky lg:top-24 h-fit lg:col-span-1">
            <Card className="border-border/60 bg-[hsl(var(--color-surface)/0.96)] shadow-sm">
              <CardHeader className="pb-4 text-right border-b border-border/40">
                <CardTitle className="text-base">پنل کاربری</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-sm">
                    <tbody>
                      <tr
                        onClick={() => setActive('overview')}
                        className={`border-b border-border/40 cursor-pointer transition-colors ${
                          active === 'overview'
                            ? 'bg-[hsl(var(--color-accent)/0.08)]'
                            : 'hover:bg-[hsl(var(--color-bg)/0.5)]'
                        }`}
                      >
                        <td className="px-4 py-3 text-right">
                          <span className="font-semibold text-foreground">خلاصه حساب</span>
                          <p className="text-[11px] text-muted-foreground mt-0.5">نمای کلی</p>
                        </td>
                      </tr>
                      <tr
                        onClick={() => setActive('orders')}
                        className={`border-b border-border/40 cursor-pointer transition-colors ${
                          active === 'orders'
                            ? 'bg-[hsl(var(--color-accent)/0.08)]'
                            : 'hover:bg-[hsl(var(--color-bg)/0.5)]'
                        }`}
                      >
                        <td className="px-4 py-3 text-right">
                          <span className="font-semibold text-foreground">سفارشهای من</span>
                          <p className="text-[11px] text-muted-foreground mt-0.5">پیگیری و جزئیات</p>
                        </td>
                      </tr>
                      <tr
                        onClick={() => setActive('wishlist')}
                        className={`border-b border-border/40 cursor-pointer transition-colors ${
                          active === 'wishlist'
                            ? 'bg-[hsl(var(--color-accent)/0.08)]'
                            : 'hover:bg-[hsl(var(--color-bg)/0.5)]'
                        }`}
                      >
                        <td className="px-4 py-3 text-right">
                          <span className="font-semibold text-foreground">علاقهمندیها</span>
                          <p className="text-[11px] text-muted-foreground mt-0.5">محصولات ذخیرهشده</p>
                        </td>
                      </tr>
                      <tr
                        onClick={() => setActive('addresses')}
                        className={`border-b border-border/40 cursor-pointer transition-colors ${
                          active === 'addresses'
                            ? 'bg-[hsl(var(--color-accent)/0.08)]'
                            : 'hover:bg-[hsl(var(--color-bg)/0.5)]'
                        }`}
                      >
                        <td className="px-4 py-3 text-right">
                          <span className="font-semibold text-foreground">آدرسها</span>
                          <p className="text-[11px] text-muted-foreground mt-0.5">مدیریت ارسال</p>
                        </td>
                      </tr>
                      <tr
                        onClick={() => setActive('profile')}
                        className={`border-b border-border/40 cursor-pointer transition-colors ${
                          active === 'profile'
                            ? 'bg-[hsl(var(--color-accent)/0.08)]'
                            : 'hover:bg-[hsl(var(--color-bg)/0.5)]'
                        }`}
                      >
                        <td className="px-4 py-3 text-right">
                          <span className="font-semibold text-foreground">اطلاعات کاربری</span>
                          <p className="text-[11px] text-muted-foreground mt-0.5">مشاهده و ویرایش</p>
                        </td>
                      </tr>
                      <tr
                        onClick={() => setActive('beauty')}
                        className={`border-b border-border/40 cursor-pointer transition-colors ${
                          active === 'beauty'
                            ? 'bg-[hsl(var(--color-accent)/0.08)]'
                            : 'hover:bg-[hsl(var(--color-bg)/0.5)]'
                        }`}
                      >
                        <td className="px-4 py-3 text-right">
                          <span className="font-semibold text-foreground">پروفایل زیبایی</span>
                          <p className="text-[11px] text-muted-foreground mt-0.5">مشخصات و توصیه‌ها</p>
                        </td>
                      </tr>
                      <tr className="border-b border-border/40 cursor-pointer hover:bg-destructive/5 transition-colors">
                        <td className="px-4 py-3 text-right">
                          <span className="font-semibold text-destructive">خروج از حساب</span>
                          <p className="text-[11px] text-destructive/70 mt-0.5">خاتمه جلسه</p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Main content - 2/3 width on desktop, right side */}
          <section className="space-y-4 md:space-y-6 lg:col-span-2">
            <Tabs value={active} onValueChange={setActive}>
              <TabsContent value="overview" className="space-y-4 md:space-y-6">
                <Card className="border-border/60 bg-[hsl(var(--color-surface)/0.96)] shadow-sm">
                  <CardHeader className="pb-3 text-right">
                    <CardTitle className="text-base">خوش آمدید، مهمان عزیز</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-right text-sm text-muted-foreground">
                    <p>در این بخش می‌توانید خلاصه‌ای از وضعیت حساب کاربری، آخرین سفارش و دسترسی سریع به بخش‌های مهم را ببینید.</p>
                    <div className="grid gap-3 md:grid-cols-3">
                      <div className="rounded-lg border border-border/60 bg-background/60 px-3 py-2">
                        <p className="text-xs text-muted-foreground mb-1">آخرین سفارش</p>
                        <p className="text-sm font-medium">در انتظار ثبت اولین سفارش</p>
                      </div>
                      <div className="rounded-lg border border-border/60 bg-background/60 px-3 py-2">
                        <p className="text-xs text-muted-foreground mb-1">وضعیت حساب</p>
                        <p className="text-sm font-medium">حساب فعال مهمان</p>
                      </div>
                      <div className="rounded-lg border border-border/60 bg-background/60 px-3 py-2">
                        <p className="text-xs text-muted-foreground mb-1">باشگاه مشتریان</p>
                        <p className="text-sm font-medium">برای مزایای ویژه وارد شوید</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="orders">
                <Card className="border-border/60 bg-[hsl(var(--color-surface)/0.96)] shadow-sm">
                  <CardHeader className="pb-4 text-right border-b border-border/40">
                    <CardTitle className="text-base">سفارشهای من</CardTitle>
                  </CardHeader>
                  <CardContent className="text-right text-sm text-muted-foreground space-y-4 pt-4">
                    <p className="text-xs leading-relaxed">
                      در حال حاضر سفارشی ثبت نشده است. به‌محض ثبت خرید، وضعیت و جزئیات هر سفارش به‌صورت منظم در این جدول نمایش داده می‌شود.
                    </p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-right text-xs">
                        <thead>
                          <tr className="border-b border-border/50">
                            <th className="px-3 py-2.5 font-semibold text-foreground">شماره سفارش</th>
                            <th className="px-3 py-2.5 font-semibold text-foreground">تاریخ</th>
                            <th className="px-3 py-2.5 font-semibold text-foreground">مبلغ</th>
                            <th className="px-3 py-2.5 font-semibold text-foreground">وضعیت</th>
                            <th className="px-3 py-2.5 font-semibold text-foreground">عملیات</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-dashed border-border/30 hover:bg-[hsl(var(--color-bg)/0.5)] transition-colors">
                            <td className="px-3 py-3 text-foreground font-medium">#۱۲۳۴۵</td>
                            <td className="px-3 py-3 text-muted-foreground">۱۴۰۳/۰۸/۰۱</td>
                            <td className="px-3 py-3 text-foreground font-medium">۲۴۰٬۰۰۰ تومان</td>
                            <td className="px-3 py-3">
                              <span className="inline-flex items-center rounded-full border border-border/70 px-2 py-1 text-[10px] text-foreground bg-background/60">
                                در انتظار پرداخت
                              </span>
                            </td>
                            <td className="px-3 py-3">
                              <button className="text-[10px] text-muted-foreground hover:text-foreground transition-colors">جزئیات</button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="wishlist">
                <Card className="border-border/60 bg-[hsl(var(--color-surface)/0.96)] shadow-sm">
                  <CardHeader className="pb-4 text-right border-b border-border/40">
                    <CardTitle className="text-base">علاقهمندیها</CardTitle>
                  </CardHeader>
                  <CardContent className="text-right text-sm text-muted-foreground space-y-4 pt-4">
                    <p className="text-xs leading-relaxed">
                      محصولاتی که دوستشان دارید را اینجا ذخیره کنید تا هر زمان به‌راحتی دوباره آنها را پیدا و به سبد اضافه کنید.
                    </p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-right text-xs">
                        <thead>
                          <tr className="border-b border-border/50">
                            <th className="px-3 py-2.5 font-semibold text-foreground">محصول</th>
                            <th className="px-3 py-2.5 font-semibold text-foreground">برند</th>
                            <th className="px-3 py-2.5 font-semibold text-foreground">قیمت</th>
                            <th className="px-3 py-2.5 font-semibold text-foreground">عملیات</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-dashed border-border/30 hover:bg-[hsl(var(--color-bg)/0.5)] transition-colors">
                            <td className="px-3 py-3 text-foreground font-medium">رژ لب مخملی رزگلد</td>
                            <td className="px-3 py-3 text-muted-foreground">گلامور بُتی</td>
                            <td className="px-3 py-3 text-foreground font-semibold">۴۸۰٬۰۰۰ تومان</td>
                            <td className="px-3 py-3 flex items-center justify-end gap-2">
                              <button className="text-[10px] text-muted-foreground hover:text-foreground transition-colors">افزودن</button>
                              <span className="text-border">|</span>
                              <button className="text-[10px] text-muted-foreground hover:text-destructive transition-colors">حذف</button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="addresses">
                <Card className="border-border/60 bg-[hsl(var(--color-surface)/0.96)] shadow-sm">
                  <CardHeader className="pb-4 text-right border-b border-border/40">
                    <CardTitle className="text-base">آدرسهای ثبتشده</CardTitle>
                  </CardHeader>
                  <CardContent className="text-right text-sm text-muted-foreground space-y-4 pt-4">
                    <p className="text-xs leading-relaxed">
                      آدرسهای تحویل سفارشهایتان در این بخش ذخیره میشوند تا در خریدهای بعدی، سریع و بدون وارد کردن دوباره اطلاعات، ارسال انجام شود.
                    </p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-right text-xs">
                        <thead>
                          <tr className="border-b border-border/50">
                            <th className="px-3 py-2.5 font-semibold text-foreground">آدرس</th>
                            <th className="px-3 py-2.5 font-semibold text-foreground">وضعیت</th>
                            <th className="px-3 py-2.5 font-semibold text-foreground">عملیات</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-dashed border-border/30 hover:bg-[hsl(var(--color-bg)/0.5)] transition-colors">
                            <td className="px-3 py-3 text-foreground text-xs leading-relaxed">تهران، خیابان مثال، کوچه گلرز، پلاک ۱۲، واحد ۵</td>
                            <td className="px-3 py-3">
                              <span className="inline-flex items-center rounded-full border border-border/70 px-2 py-1 text-[10px] text-foreground bg-background/60">
                                پیش‌فرض
                              </span>
                            </td>
                            <td className="px-3 py-3 flex items-center justify-end gap-2">
                              <button className="text-[10px] text-muted-foreground hover:text-foreground transition-colors">ویرایش</button>
                              <span className="text-border">|</span>
                              <button className="text-[10px] text-muted-foreground hover:text-destructive transition-colors">حذف</button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <Button size="sm" className="rounded-full px-4 mt-2">
                      افزودن آدرس جدید
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="profile">
                <Card className="border-border/60 bg-[hsl(var(--color-surface)/0.96)] shadow-sm">
                  <CardHeader className="pb-3 text-right">
                    <CardTitle className="text-base">اطلاعات کاربری</CardTitle>
                  </CardHeader>
                  <CardContent className="text-right text-sm space-y-3">
                    <div className="grid gap-3 md:grid-cols-2">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">نام و نام خانوادگی</p>
                        <p className="text-sm font-medium">مهمان گلامور</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">شماره همراه</p>
                        <p className="text-sm font-medium">ثبت نشده</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">ایمیل (اختیاری)</p>
                        <p className="text-sm font-medium">ثبت نشده</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="rounded-full px-4">ویرایش پروفایل</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="beauty">
                <Card className="border-border/60 bg-[hsl(var(--color-surface)/0.96)] shadow-sm">
                  <CardHeader className="pb-3 text-right">
                    <CardTitle className="text-base">پروفایل زیبایی</CardTitle>
                  </CardHeader>
                  <CardContent className="text-right space-y-6">
                    {isLoadingProfile ? (
                      <div className="flex items-center justify-center py-12">
                        <div className="animate-spin w-6 h-6 border-2 border-border/40 border-t-[hsl(var(--rose-gold-mist))] rounded-full" />
                      </div>
                    ) : beautyProfile ? (
                      <>
                        {!isEditingProfile ? (
                          <>
                            <BeautyOverview
                              profile={beautyProfile}
                              onEdit={() => setIsEditingProfile(true)}
                            />

                            {/* Personalized Recommendations */}
                            <div className="pt-6 border-t border-border/40">
                              <PersonalizedShelf
                                recommendations={recommendations}
                                isLoading={isLoadingRecommendations}
                              />
                            </div>
                          </>
                        ) : (
                          <BeautyForm
                            profile={beautyProfile}
                            onSave={handleProfileSave}
                          />
                        )}
                      </>
                    ) : null}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </section>
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
