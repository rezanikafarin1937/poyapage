
"use client";

import styles from "./header.module.scss";
import Navbar from "@/components/Navbar/Navbar";
import Logo from "@/components/Logo/Logo";
import DownloadIcon from "../../icons/DownloadIcon";

const Header = () => {
  return (
    <header className={`wrapper ${styles.header}`}>
      <a
        href="https://rezanikafarin1937.github.io/resume/"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.header__resume}
        aria-label="مشاهده و دریافت رزومه رضا نیک‌آفرین"
      >
        <span className={styles.header__parentIcon}>
          <DownloadIcon width="18px" height="18px" />
        </span>
        <span>دانلود رزومه</span>
      </a>

      <Navbar />

      <Logo />
    </header>
  );
};

export default Header;






// "use client"
// import styles from "./header.module.scss";
// import Navbar from "@/components/Navbar/Navbar";
// import Logo from "@/components/Logo/Logo";
// import Button from "../Button/Button";
// import DownloadIcon from '../../icons/DownloadIcon';
// import { useRouter } from "next/navigation";

// const Header = () => {

//    const router = useRouter();

//   const handleClick = () => {
//     router.push("https://rezanikafarin1937.github.io/resume/");
//   }
//   return (
//     <header className={`wrapper ${styles.header}`}>
//         <Button variant="noColor" onClick={handleClick}>
//           <span className={styles.header__parentIcon}>
//             <DownloadIcon width="18px" height="18px"/>
//           </span>
//           <span>دانلود رزومه</span>
//         </Button>
//         <Navbar />
//         <Logo/>
//     </header>
//   );
// };

// export default Header;
