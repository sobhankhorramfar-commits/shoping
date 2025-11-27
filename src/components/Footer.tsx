import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="border-t border-border/50 bg-background/80"
    >
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid gap-4 md:gap-6 lg:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {/* درباره ما */}
          <section className="footer-card" aria-labelledby="footer-about-title" tabIndex={0}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0 * 0.06, ease: "easeOut" }}
            >
            <h2 id="footer-about-title" className="text-base font-semibold mb-2">
              درباره ما
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              گلامور بیوتی همراه شماست تا تجربهای مطمئن، لوکس و الهامبخش از خرید لوازم آرایشی اصل و منتخب برندهای معتبر جهانی داشته باشید.
            </p>
            </motion.div>
          </section>

          {/* قوانین */}
          <section className="footer-card" aria-labelledby="footer-terms-title" tabIndex={0}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 1 * 0.06, ease: "easeOut" }}
            >
            <h2 id="footer-terms-title" className="text-base font-semibold mb-2">
              قوانین و مقررات
            </h2>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>شرایط استفاده از خدمات</li>
              <li>سیاست حفظ حریم خصوصی</li>
              <li>قوانین مرجوعی و لغو سفارش</li>
            </ul>
            </motion.div>
          </section>

          {/* ارتباط با ما */}
          <section className="footer-card" aria-labelledby="footer-contact-title" tabIndex={0}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 2 * 0.06, ease: "easeOut" }}
            >
            <h2 id="footer-contact-title" className="text-base font-semibold mb-2">
              ارتباط با ما
            </h2>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>پشتیبانی: همه روزه ۹ تا ۱۸</li>
              <li>ایمیل: support@glamourbeauty.ir</li>
              <li>فرم تماس از طریق بخش "ارتباط با ما" سایت</li>
            </ul>
            </motion.div>
          </section>

          {/* شبکههای اجتماعی */}
          <section className="footer-card" aria-labelledby="footer-social-title" tabIndex={0}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 3 * 0.06, ease: "easeOut" }}
            >
            <h2 id="footer-social-title" className="text-base font-semibold mb-2">
              شبکههای اجتماعی
            </h2>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>اینستاگرام: glamourbeauty.ir@</li>
              <li>تلگرام: t.me/glamourbeauty</li>
              <li>آپارات: Glamour Beauty</li>
            </ul>
            </motion.div>
          </section>

          {/* نماد اعتماد */}
          <section className="footer-card" aria-labelledby="footer-trust-title" tabIndex={0}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 4 * 0.06, ease: "easeOut" }}
            >
            <h2 id="footer-trust-title" className="text-base font-semibold mb-2">
              نماد اعتماد
            </h2>
            <p className="text-sm text-muted-foreground mb-3">
              گلامور بیوتی دارای نماد اعتماد الکترونیکی و مجوزهای لازم برای فعالیت در حوزه تجارت الکترونیک است.
            </p>
            <div className="inline-flex items-center justify-center rounded-md border border-border/60 px-4 py-2 text-xs text-muted-foreground">
              نمایش نماد اعتماد
            </div>
            </motion.div>
          </section>

          {/* نقشه سایت */}
          <section className="footer-card" aria-labelledby="footer-sitemap-title" tabIndex={0}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 5 * 0.06, ease: "easeOut" }}
            >
            <h2 id="footer-sitemap-title" className="text-base font-semibold mb-2">
              نقشه سایت
            </h2>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>صفحه اصلی</li>
              <li>محصولات</li>
              <li>برندها</li>
              <li>مجله زیبایی</li>
            </ul>
            </motion.div>
          </section>

          {/* آدرس */}
          <section className="footer-card" aria-labelledby="footer-address-title" tabIndex={0}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 6 * 0.06, ease: "easeOut" }}
            >
            <h2 id="footer-address-title" className="text-base font-semibold mb-2">
              آدرس فروشگاه مرکزی
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              تهران، خیابان ولیعصر، بالاتر از پارک ساعی، پلاک ۱۲۳، طبقه دوم، واحد گلامور بیوتی.
            </p>
            </motion.div>
          </section>

          {/* شماره تماس و کپیرایت */}
          <section className="footer-card" aria-labelledby="footer-contact-info-title" tabIndex={0}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 7 * 0.06, ease: "easeOut" }}
            >
            <h2 id="footer-contact-info-title" className="text-base font-semibold mb-2">
              پشتیبانی تلفنی
            </h2>
            <p className="text-sm text-muted-foreground mb-3">
              شماره تماس: ۰۲۱-۱۲۳۴۵۶۷۸
            </p>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} کلیه حقوق مادی و معنوی این وبسایت متعلق به گلامور بیوتی است. استفاده از محتوا تنها با ذکر منبع مجاز است.
            </p>
            </motion.div>
          </section>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
