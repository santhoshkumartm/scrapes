'use client';
import Image from "next/image";
import styles from "./page.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect,useRef } from "react";

export default function Home() {

  const firsttext=useRef(null);
  const secondtext=useRef(null);
  const slidder=useRef(null);
  let xPercent = 0;
  let direction = -1;
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    requestAnimationFrame(animation);

    gsap.to(slidder.current, {
      scrollTrigger: {
        trigger: document.documentElement,
        start: 0,
        end: window.innerHeight,
        scrub: 0.25,
        onUpdate:e=>direction = e.direction * -1,
      },
      x:"-=300px",
    });
  }, []);

  const animation = () => {
    if(xPercent <= -100){
      xPercent = 0;
    }

    if(xPercent > 0){
      xPercent = -100;
    }
    gsap.set(firsttext.current, {xPercent: xPercent});
    gsap.set(secondtext.current, {xPercent: xPercent});
    xPercent += 0.25 * direction;
    requestAnimationFrame(animation);
  }

  return (
      <main className={styles.main}>
        <Image 
          src="/images/img2.jpg"
          fill={true} 
          alt="image"
        />

        <div className={styles.container}>
          <div ref={slidder} className={styles.slider}>
            <p ref={firsttext}>something nice1</p>
            <p ref={secondtext}>something nice2</p>
          </div>
        </div>
      </main>
  );
}
