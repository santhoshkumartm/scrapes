"use client";
import React, { useRef, useEffect } from "react";
import { useScroll, useTransform } from "framer-motion";
import { motion } from "framer-motion";
const index = () => {
  const container = useRef(null);
  const texts = useRef([]);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end end"],
  });

  useEffect(() => {
    scrollYProgress.on("change", (e) => {
      texts.current.forEach((text, i) => {
        text.setAttribute("startOffset", -40 + i * 40 + e * 40 + "%");
      });
    });
  }, [scrollYProgress]);
  return (
    <div ref={container}>
      <svg className=" w-full pb-20" viewBox="0 0 250 90">
        <path
          fill="none"
          id="curve"
          d="m0,88.5c61.37,0,61.5-68,126.5-68,58,0,51,68,123,68"
        />
        <text className=" text-[6px] text-red-500">
          {[...Array(3)].map((_, index) => (
            <textPath
              ref={(ref) => (texts.current[index] = ref)}
              key={index}
              startOffset={index * 40 + "%"}
              href="#curve"
            >
              naanthan inimelu vandhu ninna darbar uh..
            </textPath>
          ))}
        </text>
      </svg>
      <Logos scrollProgress={scrollYProgress} />
    </div>
  );
};

const Logos = ({ scrollProgress }) => {
  const y=useTransform(scrollProgress,[0,1],[-350,0]);  
  return (
    <div className=" h-[250px] overflow-hidden bg-black">
    <motion.div style={{y}}  className=" h-full flex items-center justify-center gap-3 ">
      {[...Array(5)].map((_, i) => {
        return <img key={i} className=" w-[100px] h-[100px]" src={`/assets/${i+1}.jpg`} alt={`logo-${i+1}`} />;
      })}
    </motion.div>
    </div>
  );
};

export default index;
