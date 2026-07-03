'use client'
import Lenis from 'lenis'
import styles from "@/app/page.module.scss";
import Gallery from "@/app/componenets/gallery/index"
import { useEffect } from "react"
import { useSpring } from 'framer-motion';
import Description from "@/app/componenets/Description/index"

export default function Home() {
  const projects = [
    {
      name: "Dyal Thak",
      handle: "dyal_thak"
    },
    {
      name: "Leidinger Matthias",
      handle: "leidinger_matthias"
    },
    {
      name: "Mark Rammers",
      handle: "mark_rammers"
    },
    {
      name: "Landon Speers",
      handle: "landon_speers"
    }
  ]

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

  const spring={
    stiffness: 150,
    damping: 15,
    mass: 0.1
  }
  const mousePosition={
    x:useSpring(0,spring),
    y:useSpring(0,spring)
  }

  const mouseMove = (e) => {
    const clientX = e.clientX;
    const clientY = e.clientY;
    const targetX= clientX- (window.innerWidth/2*0.25);
    const targetY= clientY- (window.innerHeight/2*0.30);
    mousePosition.x.set(targetX);
    mousePosition.y.set(targetY);
  }

  return (
    <main onMouseMove={mouseMove} className={styles.main}>
      {
        projects.map(({ handle }, i) => {
          return <Gallery mousePosition={mousePosition} key={i} handle={handle} />
        })
      }
      <Description mousePosition={mousePosition} projects={projects} />
    </main>

  );
}
