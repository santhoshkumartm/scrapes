"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import styles from "@/app/page.module.scss";
import Pic1 from "../../../public/images/cactus.jpg";
import Pic2 from "../../../public/images/house.jpg";
import Pic3 from "../../../public/images/rock.jpg";

export default function Home() {
  const word = " With Framer";
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });
  
  const md = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const lg = useTransform(scrollYProgress, [0, 1], [0, -250]);
  const images = [
    {
      src: Pic1,
      y: 0,
    },
    {
      src: Pic2,
      y: md,
    },
    {
      src: Pic3,
      y: lg,
    },
  ];

  return (
    <main ref={container} className={styles.main}>
      <div className={styles.body}>
        <motion.h1 style={{ y: md }}>Home</motion.h1>
        <div className={styles.word}>
          <p>
            {word.split("").map((char, index) => {
              const top=Math.floor(Math.random() * -75) - 25;
              const sm = useTransform(scrollYProgress, [0, 1], [0, top]);
              return <motion.span style={{ top: sm }} key={index}>{char}</motion.span>
            })}
          </p>
        </div>
      </div>
      <div className={styles.images}>
        {images.map(({src,y}, index) => (
            
          <motion.div className={styles.imagesContainer} key={index} style={{y}}>
            <Image src={src} fill alt={`image ${index}`} placeholder="blur" />
          </motion.div>
        ))}
      </div>
    </main>
  );
}
