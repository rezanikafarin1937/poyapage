
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./navbar.module.scss";

const navs = [
  { title: "صفحه اصلی", link: "/" },
  { title: "نمونه کارها", link: "/projects" },
  { title: "خدمات", link: "/services" },
  { title: "مقالات", link: "/articles" },
  { title: "درباره من", link: "/about" },
  { title: "تماس با من", link: "/contact" },
];

const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className={styles.navbar} aria-label="منوی اصلی">
      {navs.map((nav) => {
        const isActive =
          nav.link === "/"
            ? pathname === "/"
            : pathname === nav.link ||
              pathname.startsWith(`${nav.link}/`);

        return (
          <Link
            className={`${styles.navbar__item} ${
              isActive ? styles.navbar__active : ""
            }`}
            href={nav.link}
            key={nav.link}
            aria-current={isActive ? "page" : undefined}
          >
            {nav.title}
          </Link>
        );
      })}
    </nav>
  );
};

export default Navbar;




// "use client"
// import Link from "next/link";
// import { usePathname } from "next/navigation";

// import styles from "./navbar.module.scss"


// const navs = [
//     {title : "صفحه اصلی",link : "/"},
//     {title : "نمونه کارها",link : "/projects"},
//     {title : "خدمات",link : "/services"},
//     {title : "مقالات",link : "/articles"},
//     {title : "درباره من",link : "/about"},
//     {title : "تماس با من",link : "/contact"}
// ]

// const Navbar = () => {
//   const pathname = usePathname();
//   return (
//     <nav className={styles.navbar}>
//       {navs.map((nav,index) => (
//         <Link className={`${styles.navbar__item} ${pathname === nav.link ? styles.navbar__active : ""}`} href={nav.link} key={index}>{nav.title}</Link>
//       ))}
//     </nav>
//   )
// }

// export default Navbar
