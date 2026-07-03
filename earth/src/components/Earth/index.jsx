'use client'
import React, { useRef } from 'react'
import { Canvas,useLoader } from '@react-three/fiber'
import { TextureLoader } from 'three'
import {useScroll } from 'framer-motion'
import { motion } from 'framer-motion-3d';


const index = () => {
  const scenery = useRef(null)
  const { scrollYProgress } = useScroll({
    target: scenery,
    offset: ['start end', 'end start']
})

  const [color,normal,aotexture] = useLoader(TextureLoader,[
    'assets/color.jpg',
    'assets/normal.png',
    'assets/occlusion.jpg',
  ])

  return (
    <Canvas ref={scenery}>
        <ambientLight  intensity={0.1}/>
        <directionalLight position={[1,0,.25]} intensity={3.5}/>
        <motion.mesh scale={2.5} rotation-y={scrollYProgress}>
            <sphereGeometry args={[1,64,64]}/>
            <meshStandardMaterial map={color} normalMap={normal} aoMap={aotexture}/>
        </motion.mesh>
    </Canvas>
  )
}


export default index