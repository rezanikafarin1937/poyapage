import styles from "./portfolio.module.scss";
import Card from "@/components/Card/Card";

const items = [
  {
    imageAlt: "تصویر نمونه طراحی فروشگاه اینترنتی عینک تیزبین",
    image: "/images/portfolio/tizbin.png",
    title: "فروشگاه اینترنتی",
    description: "فروشگاه عینک تیزبین",
    href: "https://rezanikafarin1937.github.io/tizbin",
  },
  {
    imageAlt: "تصویر نمونه طراحی فروشگاه اینترنتی پوشانا",
    image: "/images/portfolio/poshana.png",
    title: "فروشگاه اینترنتی",
    description: "فروشگاه لباس و کفش پوشانا",
    href: "https://rezanikafarin1937.github.io",
  },
  {
    imageAlt: "تصویر نمونه طراحی سایت شرکتی",
    image: "/images/portfolio/taj-sport.png",
    title: "سایت شرکتی",
    description: "شرکت تولید فوتبال دستی و میز پینگ پنگ ",
    href: "project-coming-soon",
  },
  // {
  //   imageAlt: "تصویر نمونه طراحی پلتفرم کسب‌وکار تولید اوکی",
  //   image: "/images/portfolio/tolidok.png",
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
