"use client";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
gsap.registerPlugin(ScrollTrigger);
import styles from "@/app/page.module.scss";
import Pic1 from "../../../public/images/cactus.jpg";
import Pic2 from "../../../public/images/house.jpg";
import Pic3 from "../../../public/images/rock.jpg";

export default function Home() {
  const word = " With GSAP";
  const images = [Pic1, Pic2, Pic3];
  const container = useRef(null);
  const title = useRef(null);
  const characters = useRef([]);
  const imagesRef = useRef([]);

  // Initialize Lenis
  const lenis = new Lenis();

  // Use requestAnimationFrame to continuously update the scroll
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const t1 = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          markers: true,
        },
      });
      t1.to(title.current, { y: 50 }, 0);
      characters.current.forEach((char, index) => {
        const top = Math.floor(Math.random() * -75) - 25;
        t1.to(char, { top }, 0);
      });
      t1.to(imagesRef.current[1], { y: -150 }, 0);
      t1.to(imagesRef.current[2], { y: -220 }, 0);
    });
    return () => context.revert();
  }, []);
  return (
    <main className={styles.main} ref={container}>
      <div className={styles.body}>
        <h1 ref={title}>Home</h1>
        <h1>Shit</h1>
        <div className={styles.word}>
          <p>
            {word.split("").map((char, index) => (
              <span
                ref={(ref) => (characters.current[index] = ref)}
                key={index}
              >
                {char}
              </span>
            ))}
          </p>
        </div>
      </div>
      <div className={styles.images}>
        {images.map((image, index) => (
          <div className={styles.imagesContainer} key={index}>
            <Image
              ref={(ref) => (imagesRef.current[index] = ref)}
              src={image}
              fill
              alt={`image ${index}`}
              placeholder="blur"
            />
          </div>
        ))}
      </div>
    </main>
  );
}
