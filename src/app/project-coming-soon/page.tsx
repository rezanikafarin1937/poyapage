import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Rocket,
  Sparkles,
  Layers3,
} from "lucide-react";

import styles from "./project-coming-soon.module.scss";

export const metadata = {
  title: "پروژه در حال توسعه | رضا نیک‌آفرین",
  description:
    "این پروژه در حال توسعه و تکمیل است. به‌زودی جزئیات بیشتری از آن در پویا پیج منتشر خواهد شد.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ProjectComingSoon() {
  return (
    <main className={styles.page} dir="rtl">
      <div className={styles.container}>

        {/* Header */}
        <header className={styles.header}>
          <Link href="/" className={styles.brand}>
            <span className={styles.brandIcon}>
              <Code2 size={25} />
            </span>

            <span className={styles.brandText}>
              <strong>Reza Nikafarin</strong>
              <small>Frontend Developer</small>
            </span>
          </Link>

          <Link href="/projects" className={styles.backLink}>
            <ArrowRight size={17} />
            بازگشت به نمونه‌کارها
          </Link>
        </header>

        {/* Main Content */}
        <section className={styles.content}>

          <div className={styles.visual}>
            <div className={styles.circle__circleOne} />
            <div className={styles.circle__circleTwo} />

            <div className={styles.visualIcon}>
              <Rocket size={57} strokeWidth={1.3} />
            </div>

            <span className={styles.codeIcon}>
              <Code2 size={25} />
            </span>

            <span className={styles.layersIcon}>
              <Layers3 size={24} />
            </span>

            <span className={styles.sparkleIcon}>
              <Sparkles size={20} />
            </span>
          </div>

          <div className={styles.label}>
            <span />
            PROJECT IN PROGRESS
            <span />
          </div>

          <h1>
            این پروژه
            <span> در حال توسعه است</span>
          </h1>

          <p className={styles.description}>
            هر ایده برای تبدیل شدن به یک تجربه دیجیتال
            ارزشمند، به زمان و توجه نیاز دارد.
            <br />
            در حال تکمیل این پروژه هستیم و به‌زودی
            جزئیات بیشتری از آن را با شما به اشتراک
            خواهیم گذاشت.
          </p>

          <div className={styles.status}>
            <span className={styles.statusDot} />
            در دست توسعه و تکمیل
          </div>

          <Link href="/projects" className={styles.button}>
            <span>مشاهده سایر نمونه‌کارها</span>
            <ArrowRight size={18} />
          </Link>

          <span className={styles.bottomText}>
            SOMETHING GREAT IS COMING
          </span>

        </section>

        {/* Footer */}
        <footer className={styles.footer}>
          <span className={styles.footerBrand}>
            POYAPAGE
          </span>

          <span>
            طراحی و توسعه توسط رضا نیک‌آفرین
          </span>

          <Link href="/">
            صفحه اصلی
          </Link>
        </footer>

      </div>
    </main>
  );
}
