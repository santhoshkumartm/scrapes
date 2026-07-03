'use client'
import React from 'react'
import { Canvas } from '@react-three/fiber'
import Models from "@/components/floatingShape/models"
import { Environment } from "@react-three/drei"
import { useMotionValue,useSpring } from 'framer-motion'

const index = () => {
  const mouse={
    x:useMotionValue(0),
    y:useMotionValue(0)
  }
  const smoothMouse={
    x:useSpring(mouse.x,{stiffness:75,damping:100,mass:3}),
    y:useSpring(mouse.y,{stiffness:75,damping:100,mass:3})
  }

  const managageMousemove=(e)=>{
    const {clientX,clientY}=e
    const {innerWidth,innerHeight}=window
    const x= clientX/innerWidth;
    const y= clientY/innerHeight;
    mouse.x.set(x)
    mouse.y.set(y)
  }

  return (
    <Canvas 
    onMouseMove={(e)=>{managageMousemove(e)}}
    style={{ backgroundColor: "#e0e0e2" }} 
    orthographic camera={{ position: [-100,10, 0], zoom: 70 }}>
      <Models mouse={smoothMouse}/>
      <Environment preset='studio'/>
    </Canvas>
  )
}

export default index