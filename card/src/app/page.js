
'use client'
import { useRef, useEffect } from "react";
import styles from "@/app/page.module.scss";
import { projects } from "@/components/data";
import Card from "@/components/Card/index";
import { motion, useScroll } from "framer-motion";
import Lenis from "lenis";
export default function Home() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    const lenis = new Lenis();

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, [])

  return (
    <motion.main ref={container} className={styles.main} >
      {
        projects.map((project, i) => {
          const targetScale = 1 - ((projects.length - i) * 0.05);
          return <Card key={i} {...project} i={i} targetScale={targetScale} range={[i * 0.25, 1]} progress={scrollYProgress} />
        })
      }
    </motion.main>
  );
}
