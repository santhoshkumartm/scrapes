'use client'
import React, { useRef } from "react";
import styles from "@/app/page.module.scss";
import { motion, useScroll } from "framer-motion";
const Paragraph = ({ value }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.9", "end 0.25"],
  });
  return (
    <motion.p
      style={{ color: "#fff", opacity: scrollYProgress }}
      className={styles.paragraph}
      ref={container}
    >
      {" "}
      {value}
    </motion.p>
  );
};

export default Paragraph;
