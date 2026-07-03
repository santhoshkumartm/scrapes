import React from "react";
import styles from "@/components/header/nav/style.module.scss";
import { data, FooterLinks } from "@/components/header/nav/data";
import { motion } from "framer-motion";

const variants = {
  initial: {
    opacity: 0,
    rotateX: 90,
    translateY: 80,
    translateX: -20,
  },
  enter: (i) => ({
    opacity: 1,
    rotateX: 0,
    translateY: 0,
    translateX: 0,
    transition: {
      duration: 0.65,
      // opacity: { duration: 0.35 },
      delay: 0.5 + i * 0.1,
      ease: [0.251, 0.61, 0.355, 0.1],
    },
  }),
  exit: (i) => ({
    opacity: 0,
    // rotateX: 90,
    transition: {
      duration: 0.5,
      ease: [0.76, 0, 0.24, 1],
    },
  }),
};

const slits = {
  initial: {
    opacity: 0,
    y: 20,
  },
  enter: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: 0.75 + i * 0.1,
      ease: [0.251, 0.61, 0.355, 0.1],
    },
  }),
  exit: (i) => ({
    opacity: 0,
    transition: {
      duration: 0.5,
      ease: [0.76, 0, 0.24, 1],
    },
  }),
};

const index = () => {
  return (
    <div className={styles.nav}>
      <div className={styles.body}>
        {data.map((link, i) => {
          return (
            <div key={i} className={styles.linkContainer}>
              <motion.div
                custom={i}
                variants={variants}
                initial="initial"
                animate="enter"
                exit="exit"
              >
                <a href={link.href} className={styles.link}>
                  {link.title}
                </a>
              </motion.div>
            </div>
          );
        })}
      </div>

      <div className={styles.footer}>
        {FooterLinks.map((link, i) => {
          return (
            <motion.a
              key={`s_${i}`}
              custom={i}
              variants={slits}
              initial="initial"
              animate="enter"
              exit="exit"
              href={link.href}
              className={styles.link1}
            >
              {link.title}
            </motion.a>
          );
        })}
      </div>
    </div>
  );
};

export default index;
