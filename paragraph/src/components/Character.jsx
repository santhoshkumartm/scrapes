"use client";
import React, { useRef } from "react";
import styles from "@/app/page.module.scss";
import { motion, useScroll, useTransform } from "framer-motion";
const Paragraph = ({ value }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.9", "end 0.25"],
  });
  const words = value.split(" ");
  return (
    <div className={styles.paragraph} ref={container}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = start + 1 / words.length;

        return (
          <Word progress={scrollYProgress} range={[start, end]} key={index}>
            {word}
          </Word>
        );
      })}
    </div>
  );
};

const Word = ({ children, progress, range }) => {
  const amount = range[1] - range[0];
  const step = amount / children.length;
  return (
    <span className={styles.word}>
      {children.split("").map((char, index) => {
        const start = range[0] + step * index;
        const end = range[0] + step * (index + 1);
        return (
          <Character key={index} progress={progress} range2={[start, end]}>
            {char}
          </Character>
        );
      })}
    </span>
  );
};

const Character = ({ children, progress, range2 }) => {
  const opacity = useTransform(progress, range2, [0, 1]);
  return (
    <span className={styles.character}>
      <span className={styles.shadow2}>{children}</span>
      <motion.span  style={{ opacity }}>
        {children}
      </motion.span>
    </span>
  );
};

export default Paragraph;
