'use client'
import styles from "@/app/page.module.scss";
import Image from "next/image";
import { useTransform,useScroll,motion } from "framer-motion";
import {useRef,useEffect} from "react";
import Lenis from 'lenis'
import useDimension from "@/useDimension";

const images =[
  "img1.jpg",
  "img2.jpg",
  "img3.png",
  "img4.png",
  "img5.png",
  "img6.png",
  "img7.jpg",
  "img8.jpg",
  "img9.jpeg",
  "img10.jpg",
  "img11.jpeg",
  "img12.jpg",
]

export default function Home() {
  const {height} = useDimension();
  const container = useRef(null);
  const {scrollYProgress}=useScroll({target:container,offset:['start end ','end start']});
  const y1 = useTransform(scrollYProgress,[0,1],[0,height*2]);
  const y2 = useTransform(scrollYProgress,[0,1],[0,height*3.3]);
  const y3 = useTransform(scrollYProgress,[0,1],[0,height*1.25]);
  const y4 = useTransform(scrollYProgress,[0,1],[0,height*3]);

  useEffect(() => {
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }, []);

  return (
      <main className={styles.main}>
        <div className={styles.spacer}></div>
        <div ref={container} className={styles.gallery}>
          <Column images={[images[0],images[1],images[2]]} y={y1}/>
          <Column images={[images[3],images[4],images[5]]} y={y2}/>
          <Column images={[images[6],images[7],images[8]]} y={y3}/>
          <Column images={[images[9],images[10],images[11]]} y={y4}/>
        </div>
        <div className={styles.spacer}></div>
      </main>
     
  );
}

const Column = ({images,y}) => {
  return (
    <motion.div style={{y}} className={styles.column}>
      {
        images.map((src,index) => {
          return <div key={index} className={styles.imageContainer}>
            <Image  
            fill 
            src={`/images/${src}`} 
            alt={src} />
          </div>
        })
      }
    </motion.div>
  )
}
