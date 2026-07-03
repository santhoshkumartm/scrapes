"use client";
import React, { useRef, useEffect } from "react";
import useWindow from "@/components/useWindow";
const scene = () => {
  const { dimensions } = useWindow();
  const canvas = useRef();
  const previousPOsition = useRef();
  const init = () => {
    const ctx = canvas.current.getContext("2d");
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, dimensions.width, dimensions.height);
    ctx.globalCompositeOperation = "destination-out";
  };
  useEffect(() => {
    if (dimensions.width > 0) {
      init();
    }
  }, [dimensions]);
  const lerp = (x, y, a) => x * (1 - a) + y * a;
  const handleMouseMove = (e) => {
    const { clientX, clientY, movementX, movementY } = e;
    const noOfCircles = Math.max(Math.abs(movementX), Math.abs(movementY))/10;
    if (previousPOsition.current != null) {
      for (let i = 0; i < noOfCircles; i++) {
        const { x, y } = previousPOsition.current;
        const targetX = lerp(x, clientX, (1/noOfCircles)*i);
        const targetY = lerp(y, clientY, (1/noOfCircles)*i);
        drawCircle(targetX, targetY, 50);
      }
    }
    previousPOsition.current = {
      x: clientX,
      y: clientY,
    };
  };

  const drawCircle = (x, y, radius) => {
    const ctx = canvas.current.getContext("2d");
    ctx.beginPath();
    ctx.fillStyle = "red";
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  };
  return (
    <div className="h-full w-full  relative">
      {dimensions.width == 0 && (
        <div className="absolute w-full h-full bg-black"></div>
      )}
      <canvas
        onMouseMove={handleMouseMove}
        ref={canvas}
        height={dimensions.height}
        width={dimensions.width}
      ></canvas>
    </div>
  );
};

export default scene;
