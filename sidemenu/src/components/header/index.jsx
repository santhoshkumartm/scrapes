"use client";
import React, { useState } from "react";
import Button from "@/components/header/button/index";
import styles from "@/components/header/style.module.scss";
import { AnimatePresence, motion } from "framer-motion";
import Nav from "@/components/header/nav/index";

const variants = {
  open: {
    height: 650,
    width: 480,
    right: "-20px",
    top: "-20px",
    transition: {
      duration: 0.75,
      ease: [0.76, 0, 0.24, 1],
    },
  },
  close: {
    height: 40,
    width: 100,
    right: "0px",
    top: "0px",
    transition: {
      duration: 0.75,
      delay: 0.35,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};
const index = () => {
  const [isActive, setIsActive] = useState(false);
  return (
    <div className={styles.header}>
      <motion.div
        className={styles.menu}
        animate={isActive ? "open" : "close"}
        variants={variants}
        initial="close"
      >
        <AnimatePresence>{isActive && <Nav />}</AnimatePresence>
      </motion.div>
      <Button isActive={isActive} setIsActive={setIsActive} />
    </div>
  );
};

export default index;
