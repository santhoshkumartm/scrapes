import React from "react";
import { motion } from "framer-motion";
import styles from "@/components/stairs/style.module.scss";

const index = ({ children }) => {
  const anim = (variants,custom) => {
    return {
      initial: "initial",
      animate: "enter",
      exit: "exit",
      variants,
      custom
    };
  };

  const stair={
    initial: {
     top: "0%",
    },
    enter:(i)=>({
      top: "100%",
      transition: {
        delay: i * 0.05,
        duration: 0.4,
        ease: [0.76, 0, 0.24, 1],
      },
      transitionEnd: {
        top: "0%",
        height: "0%"
      },
    }),
    exit:(i)=>({
      height: "100%",
      top: "0%",
      transition: {
        delay: i * 0.05,
        duration: 0.4,
        ease: [0.76, 0, 0.24, 1],
      },
    })
  }

  const overLay={
    initial: {
      opacity: 0.5
    },
    enter: {
      opacity: 0
    },
    exit: {
      opacity: 0.5
    }
  }
  const noOfColumns = 5;
  return <div className={styles.stairs}>
    <motion.div className={styles.overlay} {...anim(overLay)}></motion.div>
    <div className={styles.transitionContainer}>
        {
            [...Array(noOfColumns)].map((_, index)=>{
                return <motion.div  key={index} className={styles.column} {...anim(stair,noOfColumns-index)}>
                    
                </motion.div>
            })
        }
    </div>
    {children}
  </div>;
};

export default index;
