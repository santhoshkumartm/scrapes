'use client'
import React, { useEffect, useState,useRef } from "react";
import styles from "@/components/stickyCursor/style.module.scss";
import { motion, useMotionValue, useSpring, transform, animate } from 'framer-motion';

const index = ({stickyElement}) => {
  const [isHovered, setIsHovered] = useState(false)
  const cursorSize = isHovered ? 60 : 15;
  const cursorRef=useRef(null)
  const manageMouseMove = (e) => {
    
    const { clientX, clientY } = e;
    const {top,left,height,width} = stickyElement.current.getBoundingClientRect();
    const center = {x: left + width / 2, y: top + height / 2 };
    const distance={x:clientX-center.x,y:clientY-center.y}
    const rotate=(distance)=>{
      const angle=Math.atan2(distance.y,distance.x)
      animate(cursorRef.current,{rotate:`${angle}rad`},{duration:0})      
    }
    if(isHovered){
      rotate(distance)
      const absDistance=Math.max(Math.abs(distance.x),Math.abs(distance.y))
      const newscaleX=transform(absDistance, [0, width/2], [1, 1.5]);
      const newscaleY=transform(absDistance, [0, height/2], [1, 0.5]);
      scale.x.set(newscaleX)
      scale.y.set(newscaleY)
      mouse.x.set((center.x - cursorSize / 2)+distance.x *0.1);
      mouse.y.set((center.y - cursorSize / 2)+distance.y *0.1);
    }else{
      // scale.x.set(1)
      // scale.y.set(1)
      mouse.x.set(clientX - cursorSize / 2);
      mouse.y.set(clientY - cursorSize / 2);
    }
  };

  const manageMouseOver = (e) => {
    setIsHovered(true);
  };

  const manageMouseLeave = (e) => {
    setIsHovered(false);
    animate(cursorRef.current,{scaleX:1,scaleY:1,},{type:"spring"},{duration:0.1})
  };

  const scale={x:useMotionValue(1),y:useMotionValue(1)}
  const mouse = { x: useMotionValue(0), y: useMotionValue(0) };
  const smoothOptions = {
    stiffness: 300,
    damping: 20,
    mass: 0.5,
  };
  const smoothX = useSpring(mouse.x, smoothOptions);
  const smoothY = useSpring(mouse.y, smoothOptions);
  useEffect( () => {
    stickyElement.current.addEventListener("mouseenter", manageMouseOver)
    stickyElement.current.addEventListener("mouseleave", manageMouseLeave)
    window.addEventListener("mousemove", manageMouseMove);
    return () => {
      stickyElement.current.removeEventListener("mouseenter", manageMouseOver)
      stickyElement.current.removeEventListener("mouseleave", manageMouseLeave)
      window.removeEventListener("mousemove", manageMouseMove)
    }
  }, [isHovered])
  const template=({rotate,scaleX,scaleY})=>{return `rotate(${rotate}) scaleX(${scaleX}) scaleY(${scaleY})`}
  return (
    <motion.div
      className={styles.cursor}
      transformTemplate={template}
      style={{ left: smoothX, 
        top: smoothY, 
        scaleX: scale.x, 
        scaleY: scale.y }}
      ref={cursorRef}
      animate={{height:cursorSize,width:cursorSize}}
    ></motion.div>
  );
};

export default index;
