'use client'
import React,{useRef} from 'react'
import styles  from "@/app/components/Double/style.module.scss"
import Image from 'next/image'

const index = ({project,reverse}) => {
    const firstImage = useRef(null);
    const secondImage = useRef(null);
    let xPercent = reverse?100:0;
    let requestAnimationFrameId=null;
    let currentXpercent= reverse?100:0;
    let speed=0.15;


    const mouseMove=(e)=>{
        const {clientX}=e;
        xPercent = (clientX/window.innerWidth)*100;
        if(!requestAnimationFrameId){
            requestAnimationFrameId=requestAnimationFrame(animate);
        }
}

    const animate = () => {
        let deltaXPercent= xPercent - currentXpercent;
        currentXpercent= currentXpercent + (deltaXPercent * speed);
        firstImage.current.style.width= 66.66 - (currentXpercent * 0.33) + "%";
        secondImage.current.style.width=33.33 + (currentXpercent * 0.33) + "%";
        if(Math.round(currentXpercent)==Math.round(xPercent)){
            cancelAnimationFrame(requestAnimationFrameId);
        }else{
            requestAnimationFrameId=requestAnimationFrame(animate);
            requestAnimationFrameId=null;
        }
        
        requestAnimationFrame(animate);
    }
    
  return (
    <div onMouseMove={(e)=> {mouseMove(e)}} className={styles.double}>
        <div ref={firstImage} className={styles.imageContainer}>
            <div className={styles.stretchyContainer}>
                <Image
                src={`/images/${project[0].src}`}
                alt="image"
                fill={true}
                
                />
            </div>
            <div className={styles.body}>
                <h3>{project[0].title}</h3>
                <p>{project[0].description}</p>
                <p>{project[0].year}</p>
            </div>
        </div>
        <div ref={secondImage} className={styles.imageContainer}>
            <div className={styles.stretchyContainer}>
                <Image
                src={`/images/${project[1].src}`}
                alt="image"
                fill={true}
                
                />
            </div>
            <div className={styles.body}>
                <h3>{project[1].title}</h3>
                <p>{project[1].description}</p>
                <p>{project[1].year}</p>
            </div>
        </div>
    </div>
  )
}

export default index