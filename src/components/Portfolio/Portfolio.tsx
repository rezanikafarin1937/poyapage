import { publicPath } from "@/utils/publicPath";
import Card from "@/components/Card/Card";
import styles from "./portfolio.module.scss";

const items = [
  {
    imageAlt: "تصویر نمونه طراحی فروشگاه اینترنتی عینک تیزبین",
    image: publicPath("/images/portfolio/tizbin.webp"),
    title: "فروشگاه اینترنتی",
    description: "فروشگاه عینک تیزبین",
    href: "https://rezanikafarin1937.github.io/tizbin",
  },
  {
    imageAlt: "تصویر نمونه طراحی فروشگاه اینترنتی پوشانا",
    image: publicPath("/images/portfolio/poshana.webp"),
    title: "فروشگاه اینترنتی",
    description: "فروشگاه لباس و کفش پوشانا",
    href: "https://rezanikafarin1937.github.io",
  },
  {
    imageAlt: "تصویر نمونه طراحی سایت شرکتی",
    image: publicPath("/images/portfolio/taj-sport.webp"),
    title: "سایت شرکتی",
    description: "شرکت تولید فوتبال دستی و میز پینگ پنگ ",
    href: "https://rezanikafarin1937.github.io/taj-sport",
  },
  // {
  //   imageAlt: "تصویر نمونه طراحی پلتفرم کسب‌وکار تولید اوکی",
  //   image: publicPath("/images/portfolio/tolidok.webp"),
  //   title: "پلتفرم کسب‌وکار",
  //   description: "پلتفرم جامع معرفی و حمایت از کسب‌وکارها",
  //   href: "project-coming-soon",
  // },
];

const Portfolio = () => {
  return (
    <section className={`${styles.portfolio} wrapper`}>
      {items.map((item) => (
        <Card
          key={item.description}
          image={item.image}
          title={item.title}
          description={item.description}
          imageAlt={item.imageAlt}
          href={item.href}
        />
      ))}
    </section>
  );
};

export default Portfolio;
