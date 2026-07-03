import styles from "@/app/header/nav/style.module.scss"
import {motion} from "framer-motion"
import {height} from "@/app/header/anim"
import Body from "@/app/header/nav/body/index"
import { useState } from "react"
import Image from "@/app/header/nav/image/index"

const index = () => {
  const links = [
    {
      title: "Home",
      href: "/",
      src: "/images/home.png",
    },
    {
      title: "Shop",
      href: "/shop",
      src: "/images/shop.png",
    },
    {
      title: "About Us",
      href: "/about",
      src: "/images/about_us.png",
    },
    {
      title: "Lookbook",
      href: "/lookbook",
      src: "/images/lookbook.png",
    },
    {
      title: "Contact",
      href: "/contact",
      src: "/images/contact.png",
    },
  ];

  const[ selectedLink, setSelectedLink ] = useState({
    isActive: false,
    index: 0
  });
  return (
    <motion.div className={styles.nav} variants={height} initial="initial" animate="enter" exit="exit">
        <div className={styles.wrapper}>
            <div className={styles.container}>
            <Body links={links} selectedLink={selectedLink} setSelectedLink={setSelectedLink}/>
            </div>
            <Image src={links[selectedLink.index].src} isActive={selectedLink.isActive}/>
        </div>
    </motion.div>
  )
}

export default index