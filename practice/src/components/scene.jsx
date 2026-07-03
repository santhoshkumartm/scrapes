import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Model from "@/components/model"

const Scene = () => {
  return (
    <Canvas>
      <Model />
      <OrbitControls/>
    </Canvas>
  )
}



export default Scene