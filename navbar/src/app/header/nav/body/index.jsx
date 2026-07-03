import styles from "@/app/header/nav/body/style.module.scss";
import Link from "next/link";
import { motion } from "framer-motion";
import { translate,blur } from "@/app/header/anim";
const index = ({ links, selectedLink, setSelectedLink }) => {
  const getChar = (title) => {
    let chars = [];
    title.split("").forEach((char, index) => {
      chars.push(
        <motion.span
          custom={[index * 0.02, (title.length - index) * 0.02]}
          key={`c_${index}`}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          {char}
        </motion.span>
      );
    });
    return chars;
  };
  return (
    <div className={styles.body}>
      {links.map((link, index) => {
        const { title, href } = link;
        return (
          <Link
          onMouseOver={() => {setSelectedLink({isActive:true,index:index})}}
          onMouseLeave={() => {setSelectedLink({isActive:false,index:index})}}
          
           href={href} key={`l_${index}`}>
            <motion.p variants={blur} animate={selectedLink.isActive && selectedLink.index!=index ? "open" : "closed"}>{getChar(title)}</motion.p>
          </Link>
        );
      })}
    </div>
  );
};

export default index;
