'use client'
import useMaskPosition from "@/app/utils/useMaskPosition";
import styles from "@/app/page.module.scss";
import {motion} from "framer-motion";
import { useState } from "react";

export default function Home() {
  const {x,y} = useMaskPosition();
  const [isHovered, setIsHovered] = useState(false);
  const size = isHovered ? 400 : 40;
  return (
      <main className={styles.main}>
        <motion.div  
        className={styles.mask}
        animate={{webkitMaskPosition: `${x-size/2}px ${y-size/2}px`,
        webkitMaskSize: `${size}px ` }}
        transition={{type:"tween",ease:"backOut" }}
        >
          <p onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
            lorem ipsum dolor sit amet <span>consectetur</span> adipisicing elit. Quisquam,
            quod.
          </p>
        </motion.div>
        <motion.div className={styles.body}>
          <p>
            lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
            quod.
          </p>
        </motion.div>
      </main>
  );
}
