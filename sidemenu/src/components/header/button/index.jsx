import React from "react";
import styles from "@/components/header/button/style.module.scss";
import { motion } from "framer-motion";

const index = ({ isActive, setIsActive }) => {
  return (
    <div className={styles.button}>
      <motion.div 
      animate={{ top: isActive ? "-100%" : "0" }} 
      transition={{duration: 0.5, ease: [0.76, 0, 0.24, 1]}}
      onClick={() => setIsActive(!isActive)} 
      className={styles.slider}>
        <div className={styles.el} >
          <PerspectiveText label="Menu"/>
        </div>
        <div className={styles.el}>
          <PerspectiveText label="Close"/>
        </div>
      </motion.div>
    </div>
  );
};


const PerspectiveText=({label})=>{
  return (
    <div className={styles.perspectiveText}>
      <p >{label}</p>
      <p >{label}</p>
    </div>
  )
}

export default index;
