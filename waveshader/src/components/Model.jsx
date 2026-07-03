import { useControls } from "leva";
import React, { useRef } from "react";
import { vertex, fragment } from "@/components/shader";
import { useFrame } from "@react-three/fiber";
import { useTexture, useAspect } from "@react-three/drei";
import { transform } from "framer-motion";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
const index = ({ scrollProgress }) => {
  const plane = useRef();
  const {viewport} = useThree();
  const texture = useTexture("/images/tree.jpg");
  const { height, width } = texture.image;
  const scale = useAspect(width, height, 0.3);
  const { amplitude, waveLength } = useControls({
    amplitude: {
      value: 0.25,
      min: 0,
      max: 5,
      step: 0.05,
    },
    waveLength: {
      value: 5,
      min: 0,
      max: 20,
      step: 1,
    },
  });

  const uniforms = useRef({
    vUvScale: { value: new THREE.Vector2(0,0) },
    uTime: { value: 0 },
    uTexture: { value: texture },
    uAmplitude: { value: amplitude },
    uWaveLength: { value: waveLength },
  });
  useFrame(() => {
    const modifiedAmplitude=transform(scrollProgress.get(), [0, 1], [amplitude, 0])
    const scaleX=transform(scrollProgress.get(), [0, 1], [scale[0], viewport.width])
    const scaleY=transform(scrollProgress.get(), [0, 1], [scale[1], viewport.height])
    const scaleRatio=scaleX/scaleY
    const aspectRatio=width/height
    // console.log(modifiedAmplitude)
    plane.current.scale.x = scaleX;
    plane.current.scale.y = scaleY;
    uniforms.current.vUvScale.value.set(1,aspectRatio/scaleRatio);
    uniforms.current.uWaveLength.value = waveLength;
    uniforms.current.uAmplitude.value = modifiedAmplitude;
    uniforms.current.uTime.value += 0.04;
    // plane.current.material.uniforms.uAmplitude.value=amplitude;
  });
  return (
    <mesh ref={plane} scale={scale}>
      <planeGeometry args={[1, 1, 45, 45]} />
      {/* <meshBasicMaterial color="red" wireframe={true} /> */}
      <shaderMaterial
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms.current}
        wireframe={false}
      />
    </mesh>
  );
};

export default index;
