'use client'
import { useEffect, useRef } from "react";
import Image from "next/image";
import Pic1 from "../../public/images/img11.jpeg"
import Lenis from "lenis";
import { useScroll, useTransform, motion } from "framer-motion";

export default function Home() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const lenis = new Lenis();

    // Use requestAnimationFrame to continuously update the scroll
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

  }, []);
  return (
    <main className="  relative h-[200vh]" ref={container}>
      <Section1 scrollProgress={scrollYProgress} />
      <Section2 scrollProgress={scrollYProgress} />
    </main>
  );
}

const Section1 = ({ scrollProgress }) => {
  const scale = useTransform(scrollProgress, [0, 1], [1, .8]);
  const rotate = useTransform(scrollProgress, [0, 1], [0, -5]);
  return (
    <motion.section className=" sticky top-0 bg-red-500  h-screen text-[3.5vw] text-white   flex flex-col items-center justify-center" style={{ scale, rotate }}>
      <p>Section 1</p>
      <div className="p-5 flex  items-center justify-evenly">
        <p>Section Outlet</p>
        <div className=" m-2 relative object-cover h-[10vw] w-[20vw]">
          <Image src={Pic1} fill alt="shit" placeholder="blur" />
        </div>
        <p>Section Outlet</p>
      </div>
    </motion.section>
  )
}
const Section2 = ({ scrollProgress }) => {
  const scale = useTransform(scrollProgress, [0, 1], [.8, 1]);
  const rotate = useTransform(scrollProgress, [0, 1], [-5, 0]);
  return (
    <motion.div className=" relative   h-screen" style={{ scale, rotate }}>
      <Image src={Pic1} fill alt="shit" placeholder="blur" />
    </motion.div>
  )
}
