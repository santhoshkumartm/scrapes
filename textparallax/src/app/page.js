'use client'
import Image from "next/image";
import { useEffect, useRef } from "react";
import Pic1 from "../../public/images/cactus.jpg"
import Pic2 from "../../public/images/house.jpg"
import Pic3 from "../../public/images/tree.jpg"
import { useScroll, useTransform, motion } from "framer-motion";
import Lenis from "lenis";
export default function Home() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ["start end", "end start"] });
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
    <main ref={container} className="overflow-hidden">
      <div className="h-[100vh] "></div>
      <Slider src={Pic1} left='-55%' progress={scrollYProgress} direction="left" />
      <Slider src={Pic2} left='-15%' progress={scrollYProgress} direction="right" />
      <Slider src={Pic3} left='-40%' progress={scrollYProgress} direction="left" />
      <div className="h-[100vh]"></div>
    </main>
  );
}


const Slider = ({ src, left, progress, direction }) => {
  const dir = direction === "left" ? -1 : 1;
  const x = useTransform(progress, [0, 1], [-250 * dir, 250 * dir]);
  return (
    <motion.div className="relative whitespace-nowrap " style={{ left, x }}>
      <div className="flex ">
        <Pharse src={src} left={left} />
        <Pharse src={src} left={left} />
        <Pharse src={src} left={left} />
      </div>
    </motion.div>
  )
}

const Pharse = ({ src, left }) => {
  return (
    <div className="px-5  flex gap-5 items-center" >
      <p className=" text-8xl "> Frontend Developer</p>
      <span className="relative h-[7.5vw] aspect-[4/2]  rounded-full overflow-hidden">
        <Image src={src} fill className="object-cover" alt="images" />
      </span>
    </div>
  )
}