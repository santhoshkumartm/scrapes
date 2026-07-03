'use client'
import Footer from "@/components/Footer/index";
import Lenis from "lenis";
import { useEffect } from "react";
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
  }, [])
  return (
    <main >
      <div className=" h-[100vh]"></div>
      <Footer />
    </main>
  );
}
