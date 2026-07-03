import React, { useState, useEffect } from "react";
import styles from "@/components/curve/style.module.scss";
import { motion } from "framer-motion";
import { useRouter } from "next/router";

const anim = (variants, custom) => {
  return {
    initial: "initial",
    animate: "enter",
    exit: "exit",
    variants,
    custom,
  };
};

const index = ({ children }) => {
  const router = useRouter();
  const routes={
    "/": "Home",
    "/about": "About",
    "/contact": "Contact",
  }
  const [dimensions, setDimensions] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const resize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  const text={
    initial: {
      opacity: 1,
    },
    enter: {
      opacity: 0,
      top:-100,
      transition: {
        duration: 0.75,
        ease: [0.76, 0, 0.24, 1],
        delay: 0.3,
      },
      transitionEnd: {
        top: "47.5%",
      },
    },
    exit: {
      opacity: 1,
      top:"40%",
      transition: {
        duration: 0.5,
        delay: 0.4,
        ease: [0.33, 1, 0.68, 1],
      },
    },
  }

  return (
    <div className={styles.curve}>
      <motion.p className={styles.routes} {...anim(text)}>{routes[router.pathname]}</motion.p>
      <div
        style={{ opacity: dimensions.width > 0 ? 0 : 1 }}
        className={styles.background}
      ></div>
      {dimensions.width > 0 && <SVG {...dimensions} />}
      {children}
    </div>
  );
};

const SVG = ({ width, height }) => {
  const slide = {
    initial: {
      top: "-300px",
    },
    enter: {
      top: "-100vh",
      transition: {
        duration: 0.75,
        ease: [0.76, 0, 0.24, 1],
        delay: 0.3,
      },
      transitionEnd: {
        top: "100vh",
      },
    },
    exit: {
      top: "-300px",
      transition: {
        duration: 0.75,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  };
  const initialPath = `
    M0 300
    Q${width / 2} 0 ${width} 300
    L${width} ${height + 300}
    Q${width / 2} ${height + 600} 0 ${height + 300}
    L0 300
  `;
  const targetPath = `
    M0 300
    Q${width / 2} 0 ${width} 300
    L${width} ${height }
    Q${width / 2} ${height } 0 ${height }
    L0 300
  `;
  const curve = {
    initial: {
      d: initialPath,
    },
    enter: {
      d: targetPath,
      transition: {
        duration: 0.75,
        ease: [0.76, 0, 0.24, 1],
        delay: 0.3,
      },
    },
    exit: {
      d: initialPath,
      transition: {
        duration: 0.75,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  };
  return (
    <motion.svg className={styles.svg} {...anim(slide)}>
      <motion.path d={initialPath} {...anim(curve)}></motion.path>
    </motion.svg>
  );
};

export default index;
