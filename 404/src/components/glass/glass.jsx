import React from "react";
import { useGLTF, Float, MeshTransmissionMaterial } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useControls } from "leva";

const Glass = () => {
  const { nodes } = useGLTF("/assets/glass.glb");
  const { viewport } = useThree();
  return (
    <group scale={viewport.width / 2.5}>
      {nodes.Scene.children.map((node, i) => (
        <Mesh key={i} data={node} />
      ))}
    </group>
  );
};

const Mesh = ({ data, mouse }) => {
  // Add Leva controls for MeshTransmissionMaterial
  const transmissionProps = useControls("Glass Material", {
    transmission: { value: 1.0, min: 0, max: 1, step: 0.01 },
    thickness: { value: 0.2, min: 0, max: 1, step: 0.01 },
    roughness: { value: 0.0, min: 0, max: 1, step: 0.01 },
    ior: { value: 1.5, min: 1, max: 3, step: 0.01 },
    chromaticAberration: { value: 0.04, min: 0, max: 1, step: 0.01 },
    distortion: { value: 0.4, min: 0, max: 1, step: 0.01 },
    distortionScale: { value: 0.3, min: 0.1, max: 1, step: 0.01 },
    temporalDistortion: { value: 0.0, min: 0, max: 1, step: 0.01 },
    clearcoat: { value: 1, min: 0, max: 1, step: 0.01 },
    attenuationDistance: { value: 0.5, min: 0, max: 10, step: 0.01 },
    attenuationColor: "#ffffff",
    color: "#ffffff",
    backside: false,
  });

  return (
    <Float>
      <mesh {...data}>
        <MeshTransmissionMaterial {...transmissionProps} />
      </mesh>
    </Float>
  );
};

useGLTF.preload("/assets/glass.glb");
export default Glass;
