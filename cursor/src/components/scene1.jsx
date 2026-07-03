"use client";
import React, { useState } from 'react'
import Cursor from '@/components/cursor';
const scene1 = () => {
    const [isHovered, setIsHovered] = useState(false);
  return (
    <div className="h-full flex items-center justify-center ">
        <h1 onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} className="text-4xl max-w-[90vw] font-medium text-white text-center p-20"> Lorem ipsum dolor sit amet consectetur adipisicing elit.</h1>
        <Cursor isHovered={isHovered} />
    </div>
  )
}

export default scene1