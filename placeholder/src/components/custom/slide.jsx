'use client'
import React from "react";
import Image from "next/image";
import styles from "@/components/style.module.scss";
import { useInView } from "react-intersection-observer";

const blur =  ({ src }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });
  
  return (
    <div className={styles.container}>
      <p>opacity</p>
      <div ref={ref} style={{ backgroundColor: 'pink', overflow: 'hidden' }} className={styles.imageContainer}>
        <Image
          src={src}
          fill
          alt="Picture"
          style={{
            opacity: inView ? 1 : 0,
           }}
        />
        <div style={{
             backgroundColor: 'pink' ,
             position : 'relative',
             height: '100%',
             width: '100%',
             left: inView ? '100%' :'0%' ,
             transition: 'left 0.2s cubic-bezier(0.3, 0.2, 0.2, 0.8)',
            zIndex: 1,
            top: 0,
        }} >

        </div>
      </div>
    </div>
  );
};

export default blur;
