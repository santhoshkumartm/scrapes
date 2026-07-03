"use client";
import React, { useEffect, useRef } from "react";
// import { motion, useMotionValue } from "framer-motion";
import gsap from "gsap";

const cursor = ({isHovered}) => {
  const cursorSize = isHovered?300:30;
  const container = useRef();
  const cursorRef = useRef({
    x: 0,
    y: 0,
  });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    cursorRef.current = {
      x: clientX,
      y: clientY,
    };
    // moveMouse(cursorRef.current.x, cursorRef.current.y);
  };

  const moveMouse = (x, y) => {
    gsap.set(container.current, {
      x,
      y,
      xPercent: -50,
      yPercent: -50,
    });
  };
  const lerp = (x, y, a) => x * (1 - a) + y * a;
  const delayedMouse = useRef({
    x: 0,
    y: 0,
  });
  const animate = () => {
    const {x,y}=delayedMouse.current;
    delayedMouse.current={  
      x: lerp(x, cursorRef.current.x, 0.1),
      y: lerp(y, cursorRef.current.y, 0.1),
    }
    moveMouse(delayedMouse.current.x, delayedMouse.current.y);

    window.requestAnimationFrame(animate);
  };
  useEffect(() => {
    animate();
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [container]);

  // const mouse = {
  //   x: useMotionValue(0),
  //   y: useMotionValue(0),
  // };
  // useEffect(() => {
  //   const handleMouseMove = (e) => {
  //     const { clientX, clientY } = e;
  //     const x1 = (clientX -cursorSize)+10;
  //     const y1 = (clientY - cursorSize)+10;
  //     mouse.x.set(x1);
  //     mouse.y.set(y1);
  //   };
  //   window.addEventListener("mousemove", handleMouseMove);
  //   return () => {
  //     window.removeEventListener("mousemove", handleMouseMove);
  //   };
  // }, []);

  return (
    <div
      ref={container}
      style={{ width: cursorSize, height: cursorSize ,
        filter: `blur(${isHovered ? 30 : 0}px)`,
        transition: "filter 0.3s ease-out,height 0.3s ease-out,width 0.3s ease-out",
      }}
      className="fixed top-0 left-0  pointer-events-none  rounded-full mix-blend-difference bg-[#BCE4F2]"
    ></div>
    // <motion.div
    //   className="fixed top-0 left-0 rounded-full bg-[#BCE4F2]"
    //   style={{ width: cursorSize, height: cursorSize, x: mouse.x, y: mouse.y, scale: 1 }}
    // ></motion.div>
  );
};

export default cursor;
