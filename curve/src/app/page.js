'use client'
import React,{useRef,useEffect} from "react";
import styles from "@/app/page.module.scss";

export default function Home() {
  const path = useRef(null);
  let progress=0;
  let time=0;
  let reqId=0;
  let x=0.5;
  useEffect(()=>{
    setPath(progress);
  },[])
  const setPath =(progress)=>{
    const {innerWidth}=window;
    const width=innerWidth*0.7;
    path.current.setAttributeNS("","d",`M0 50 Q ${width*x} ${50+progress}, ${width} 50`);
  }

  const manageMouseEnter =()=>{
    if(reqId){
      cancelAnimationFrame(reqId);
      time=Math.PI/2;
      progress=0;
    }
    
  }

  const mouseMove=(e)=>{
    const {movementY,clientX}=e;
    const {left,width}= path.current.getBoundingClientRect();
    x=(clientX-left)/width;
    progress+=movementY;
    setPath(progress);
  }

  const mouseLeave=()=>{
    animateOut();
  }
  const lerp =(x,y,a)=>x*(1-a)+y*a;
  const animateOut=()=>{
    const newProgress=progress * Math.sin(time)
    time+=0.2; 
    setPath(newProgress);
    progress=lerp(progress,0,0.025)
    if(Math.abs(progress)>0.75){
      reqId=requestAnimationFrame(animateOut)
    }else{
      time=Math.PI/2;
      progress=0;
    }
  }
  return (
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.line}>
            <div className={styles.box} onMouseEnter={manageMouseEnter} onMouseLeave={mouseLeave} onMouseMove={mouseMove}></div>
            <svg>
              <path ref={path}></path> 
            </svg>
          </div>
          <div className={styles.description}>
            <p>Sofetware Development</p>
            <p>lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
          </div>
          <div className={styles.tagsContainer}>
            <p className={styles.head}>Available</p>  
            <div className={styles.tags}>
              <p>Development</p>
              <p>Design</p>
              <p>App</p>
              <p>SEO</p>
              <p>Graphic</p>
              <p>Video</p>
            </div>
          </div>
        </div>
      </main>
  );
}
