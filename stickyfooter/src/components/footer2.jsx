"use client";
import React, { useEffect } from "react";
import Content from "@/components/content";
import Lenis from "lenis";
const footer1 = () => {
  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis();

    // Use requestAnimationFrame to continuously update the scroll
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);
  return (
    <div className="h-[400px] w-full relative " 
    style={{
      clipPath:"polygon(0 0, 100% 0, 100% 100%, 0 100%)"
    }}>
      <div className=" h-[calc(100vh+400px)] -top-[100vh] relative bottom-0 w-full">
        <div className="top-[calc(100vh-400px)] h-[400px] w-full sticky ">
        <Content />
        </div>
      </div>
    </div>
  );
};

export default footer1;
