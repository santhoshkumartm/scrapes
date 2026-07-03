'use client'
import Image from "next/image";

import { useEffect,useState } from "react";
import Projects from "@/components/projects";
import Lenis from "lenis";
import Scene from "@/components/scene";

export default function Home() {
  const [activeProject, setActiveProject] = useState(null)
  useEffect(() => {
    const lenis = new Lenis()

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
  }, [])
  return (
    <main className="relative">
      <Scene activeProject={activeProject}/>
      <div className="h-[50vh]"></div>
      <Projects setActiveProject={setActiveProject}/>
      <div className="h-[50vh]"></div>
    </main>
  );
}
