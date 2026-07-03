import React from 'react'
import { Canvas } from '@react-three/fiber'
import Model from '@/components/Model'

const Scene = ({ scrollProgress }) => {
  return (
    <Canvas>
        <Model scrollProgress={scrollProgress}/>
    </Canvas>

  )
}

export default Scene