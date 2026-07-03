'use client'
import Image from "next/image";
import styles from "@/app/page.module.scss";
import  {
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8
} from "@/data";
import {useRef} from 'react'
import gsap from "gsap";


export default function Home() {

  const plane1 = useRef(null);
  const plane2 = useRef(null);
  const plane3 = useRef(null);
  const speed = 0.01;
  let xForce = 0;
  let yForce = 0;
  let requestAnimationFrameId = null;
  let easing=0.08;

  const manageMouseMove = (e) => {
    const {movementX,movementY} = e;
    xForce += movementX*speed;
    yForce += movementY*speed;

    if(!requestAnimationFrameId){
      requestAnimationFrameId = requestAnimationFrame(animate);
    }
    
  }

  const lerp = (start, end, amount) => start + (end - start) * amount;

  const animate = () => {
    xForce = lerp(xForce, 0, easing);
    yForce = lerp(yForce, 0, easing);
    gsap.set(plane1.current,{x:`+=${xForce}`,y:`+=${yForce}`});
    gsap.set(plane2.current,{x:`+=${xForce * 0.5}`,y:`+=${yForce * 0.5}`});
    gsap.set(plane3.current,{x:`+=${xForce * 0.25}`,y:`+=${yForce * 0.25}`});


    if(Math.abs(xForce)<0.01) xForce = 0;
    if(Math.abs(yForce)<0.01) yForce = 0;

    if(xForce>0 || yForce>0){
      requestAnimationFrameId = requestAnimationFrame(animate);
    }
    else{
      cancelAnimationFrame(requestAnimationFrameId);
      requestAnimationFrameId = null;
    }
  }
  return (
      <main onMouseMove={(e) => {manageMouseMove(e)}} className={styles.main}>
        <div ref={plane1} className={styles.plane}>
          <Image src={image1} width={300} alt="image" />
          <Image src={image2} width={300} alt="image" />
          <Image src={image3} width={225} alt="image" />
        </div>
        <div ref={plane2} className={styles.plane}>
          <Image src={image4} width={250} alt="image" />
          <Image src={image5} width={200} alt="image" />
          <Image src={image6} width={225} alt="image" />
        </div>
        <div ref={plane3} className={styles.plane}>
          <Image src={image7} width={250} alt="image" />
          <Image src={image8} width={300} alt="image" />
        </div>
      </main>
      
  );
}
