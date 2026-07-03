'use client';
import styles from "./page.module.css";
import { useEffect } from "react";
import Intro from "@/components/Intro";
import Description from "@/components/Description";
import Projects from "@/components/Projects";

export default function Home() {

  useEffect(() => {
    (async() => {
      const locomotiveScroll = (await import("locomotive-scroll")).default;
      const locomotiveScrollInstance = new locomotiveScroll();
    })();
  }, [])

  return (
    <>
      <main className={styles.main}>
        <Intro />
        <Description />
        <Projects />
      </main>
    </>
  );
}
