"use client";
import React, { useRef } from "react";
import styles from "@/components/zoomParallax/style.module.scss";
import Pic1 from "../../../public/images/water.jpg";
import Pic2 from "../../../public/images/tree.jpg";
import Pic3 from "../../../public/images/rock.jpg";
import Pic4 from "../../../public/images/cactus.jpg";
import Pic5 from "../../../public/images/house.jpg";
import Pic6 from "../../../public/images/img1.jpg";
import Pic7 from "../../../public/images/img8.jpg";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const index = () => {
  const containerRef = useRef(null);
  const images = [Pic1, Pic2, Pic3, Pic4, Pic5, Pic6, Pic7];
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: [`start start`, `end end`],
  });
  const scale1 = useTransform(scrollYProgress, [0, 1], [1, 4]);
  const scale2 = useTransform(scrollYProgress, [0, 1], [1, 7]);
  const scale3 = useTransform(scrollYProgress, [0, 1], [1, 5]);
  const scale4 = useTransform(scrollYProgress, [0, 1], [1, 6]);
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 5]);
  const scale6 = useTransform(scrollYProgress, [0, 1], [1, 8]);
  const scale7 = useTransform(scrollYProgress, [0, 1], [1, 9]);

  const data = [
    {
      src: Pic1,
      scale: scale1,
    },
    {
      src: Pic2,
      scale: scale2,
    },
    {
      src: Pic3,
      scale: scale3,
    },
    {
      src: Pic4,
      scale: scale4,
    },
    {
      src: Pic5,
      scale: scale5,
    },
    {
      src: Pic6,
      scale: scale6,
    },
    {
      src: Pic7,
      scale: scale7,
    },
  ];
  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.sticky}>
        {data.map(({ src, scale }, i) => {
          return (
            <motion.div key={i} className={styles.el} style={{ scale }}>
              <div className={styles.imageContainer}>
                <Image src={src} alt="image" fill placeholder="blur" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default index;
