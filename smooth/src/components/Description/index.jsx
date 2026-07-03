import React from 'react'
import styles from "./style.module.css"
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

const index = () => {

    
    const phrases=["Vanakkam da mapla", "Talk to me...Not about me🎀","Nee ennada soldradhu","Please help me.. please help me"]
    return(
    <div className={styles.description}>
        {
            phrases.map((phrase,index)=>{
                return <AnimateText key={index}>{phrase}</AnimateText>
            })
        }
    </div>
    )
}

const AnimateText = ({children}) => {
    const textRef = useRef(null);
    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        
        gsap.from(textRef.current,{
          scrollTrigger: {
            trigger: textRef.current,
            start:"0px bottom",
            end:"bottom+=400px bottom",
            scrub: true,  
          },
          left:"-200px",
          opacity:0
        })
      }, []);


  return (
        <p ref={textRef}>{children}</p>
  )
}

export default index