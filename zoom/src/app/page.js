'use client';
import { useEffect } from "react";
import styles from "@/app/page.module.scss";
import ZoomParallax from "@/components/zoomParallax/index";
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
      <ZoomParallax />
    </main>
  );
}
