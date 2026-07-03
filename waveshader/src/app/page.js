'use client'
import dynamic from "next/dynamic";
import {useRef} from "react";
import { useScroll } from "framer-motion";

const Scene = dynamic(() => import("@/components/Scene"), { ssr: false });
export default function Home() {
  const container = useRef();
  const { scrollYProgress } = useScroll({
    target: container, 
    offset: ["start start", "end end"],
  });
  return (
    <main >
      <div ref={container} className="h-[300vh] relative">
        <div className="h-screen top-0 sticky">
          <Scene scrollProgress={scrollYProgress} />
        </div>
      </div>
      <div className="h-screen"></div>
    </main>
  );
}
