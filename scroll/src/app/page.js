
'use client'
import styles from "@/app/page.module.scss";
import Gsap from "@/componenets/Gsap/index";
import Framer from "@/componenets/framer/index";
import { useEffect } from "react";
import Lenis from "lenis";
export default function Home() {
  
  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis();

    // Use requestAnimationFrame to continuously update the scroll
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

  }, []);
  return (
    <main className={styles.main}>
      {/* <Gsap />
      <Gsap /> */}
      <Framer />
      <Framer />
    </main>
  );
}
