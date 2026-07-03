"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const colors = ["#c32d27", "#f5c63f", "#457ec4", "#356fdb"];
const gradientCursor = ({ isHovered }) => {
  const cursorSize = isHovered ? 300 : 30;
  const delayer = isHovered ? 0.015 : 0.01;
  const container = useRef([]);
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
  };

  const moveMouse = (x, y) => {
    container.current.forEach((ref) => {
      gsap.set(ref, {
        x,
        y,
        xPercent: -50,
        yPercent: -50,
      });
    });
  };
  const lerp = (x, y, a) => x * (1 - a) + y * a;
//   const delayedMouse = useRef({
//     x: 0,
//     y: 0,
//   });
  const animate = () => {
    // const { x, y } = delayedMouse.current;
    // delayedMouse.current = {
    //   x: lerp(x, cursorRef.current.x, 0.1),
    //   y: lerp(y, cursorRef.current.y, 0.1),
    // };
    moveMouse(cursorRef.current.x, cursorRef.current.y);

    window.requestAnimationFrame(animate);
  };
  useEffect(() => {
    animate();
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [container]);

  {
  }
  return (
    <div className='relative '>
      {colors.map((color, index, array) => {
        return (
          <div
            key={index}
            ref={ref=>(container.current[index]=ref)}
            style={{
              width: cursorSize,
              height: cursorSize,
              backgroundColor: color,
              filter: `blur(${isHovered ? 20 : 2}px)`,
              transition:
                `filter 0.3s ease-out,height 0.3s ease-out,width 0.3s ease-out,transform  ${((array.length-1)-index) * delayer}s ease-out`,
            }}
            className="fixed top-0 left-0  pointer-events-none  rounded-full mix-blend-difference"
          ></div>
        );
      })}
    </div>
  );
};

export default gradientCursor;
