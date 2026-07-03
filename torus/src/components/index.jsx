"use client";
import React, { useRef } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  useGLTF,
  MeshTransmissionMaterial,
  Float,
  Text,
} from "@react-three/drei";
import { useControls } from "leva";

const index = () => {
  return (
    <Canvas
      style={{
        width: "100vw",
        height: "100vh",
        backgroundColor: "#000",
      }}
      orthographic
      camera={{ position: [10, 1, 20], zoom: 20 }}
    >
      <OrbitControls />
      <Environment preset="city" />
      <Torus />
      <directionalLight position={[1, 1, 1]} intensity={5} />
    </Canvas>
  );
};

const Torus = () => {
  const { viewport } = useThree();
  const { nodes } = useGLTF("/assets/torus.glb");

  return (
    <group scale={viewport.width / 2}>
      <Text position={[0, 0, 0]} fontSize={0.375} color="#fff">
        Torus
      </Text>
      {nodes.Scene.children.map((node, index) => {
        return <Mesh key={index} data={node} />;
      })}
    </group>
  );
};

const Mesh = ({ data }) => {
  const meshRef = useRef();
  useFrame(() => {
    meshRef.current.rotation.x += 0.02;
  });
  const materialProps = useControls({
    thickness: { value: 0.2, min: 0, max: 3, step: 0.05 },
    roughness: { value: 0, min: 0, max: 1, step: 0.1 },
    transmission: { value: 1, min: 0, max: 1, step: 0.1 },
    ior: { value: 1.2, min: 0, max: 3, step: 0.1 },
    chromaticAberration: { value: 0.02, min: 0, max: 1 },
    backside: { value: true },
  }); 
  return (
    <Float>
      <mesh {...data} ref={meshRef}>
        <MeshTransmissionMaterial {...materialProps} />
      </mesh>
    </Float>
  );
};

useGLTF.preload("/assets/torus.glb");

export default index;
