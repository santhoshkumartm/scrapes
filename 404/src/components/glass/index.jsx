'use client'
import { Canvas } from "@react-three/fiber";
import Glass from "@/components/glass/glass";
import { Environment, Text, OrbitControls } from "@react-three/drei";

const index = () => {


  return (
    <Canvas
      style={{
        width: "100vw",
        height: "100vh",
        backgroundColor: "#000",
      }}
      orthographic
      camera={{
        position: [0, 20, 0],
        zoom: 5,
      }}
    >
      {/* <OrbitControls /> */}
      <directionalLight intensity={3} position={[1, 1, 1]} />
      <Font />
      <Glass />
      <Environment preset="city" />
    </Canvas>
  );
};

const Font = () => {
  const src="/fonts/PPNeueCorp-WideUltrabold.otf";
  return (
    <group >
      <Text
        font={src}
        position={[0, 0, -.1]}
        rotation={[-70, 0, 0]}
        fontSize={50}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        404
      </Text>
    </group>
  )
}
export default index;
