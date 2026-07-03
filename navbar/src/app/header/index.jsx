'use client'
import React, { useState } from "react";
import styles from "./style.module.scss";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import  {opacity,background} from '@/app/header/anim';
import { motion,AnimatePresence } from "framer-motion";
import Nav from "@/app/header/nav/index"
const index = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={styles.header}>
      <div className={styles.bar}>
        <Link href="/">Santhosh</Link>
        <div onClick={() => setIsOpen(!isOpen)} className={styles.el}>
          <div className={`${styles.ham} ${isOpen ? styles.burgeropen : ""}`}></div>
          <div className={styles.label}>
            <motion.p variants={opacity}  animate={!isOpen ? "open" : "closed"}>Menu</motion.p>
            <motion.p variants={opacity}  animate={isOpen ? "open" : "closed"}>close</motion.p>
          </div>
        </div>
        <motion.div variants={opacity}  animate={!isOpen ? "open" : "closed"} className={styles.shopContainer}>
          <p className={styles.shop}>Shop</p>
          <div className={styles.el}>
            <ShoppingCart />
            <p>Cart(0)</p>
          </div>
        </motion.div>
      </div>
      <motion.div className={styles.background}  initial="initial"  variants={background} animate={isOpen ? "open" : "closed"}></motion.div>
      <AnimatePresence mode="wait">
      {isOpen && <Nav/>}
      </AnimatePresence>
    </div>
  );
};

export default index;
