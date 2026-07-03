import React from "react";
import styles from "./style.module.css";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

const index = () => {
  const backgroundImageref = useRef(null);
  const introImageref = useRef(null);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const t1 = gsap.timeline({
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top",
        end: "+=500px",
        scrub: true,
      },
    });

    t1.from(backgroundImageref.current, {
      clipPath: "inset(15%)",
    })
    .to(introImageref.current, {
      height: "100px",
    },0);
  }, []);
  return (
    <div className={styles.intro}>
      <div ref={backgroundImageref} className={styles.backgroundImage}>
        <Image src="/images/background.jpeg" alt="background" fill />
      </div>
      <div className={styles.introContainer}>
        <div ref={introImageref} data-scroll data-scroll-speed="0.3" className={styles.introImage}>
          <Image src="/images/intro.png" alt="logo" fill />
        </div>
        <h1 data-scroll data-scroll-speed="0.7">
          Smooth Scroll
        </h1>
      </div>
    </div>
  );
};

export default index;
