import React,{useRef} from 'react'
import { useFrame } from '@react-three/fiber'

const model = () => {
    const meshRef = useRef()
    useFrame(()=>{
        // meshRef.current.rotation.x+=.01;
    })
  return (
    <mesh ref={meshRef}>
        <boxGeometry args={[1,1,1]} />
        <meshBasicMaterial color={'red'} wireframe={true} />
    </mesh>
  )
}

export default model