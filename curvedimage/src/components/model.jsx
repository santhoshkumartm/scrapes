import React, { useEffect, useRef } from "react";
import useMouse from "@/components/useMouse";
import { motion } from "framer-motion-3d";
import { useTransform, useMotionValue, animate } from "framer-motion";
import useDimension from "@/components/useDimension";
import { useFrame, useThree } from "@react-three/fiber";
import { vertex, fragment } from "@/components/shader";
import { useAspect, useTexture } from "@react-three/drei";
import { data } from "@/components/data";

const model = ({ activeProject }) => {
  const mouse = useMouse();
  const dimension = useDimension();
  const { viewport } = useThree();
  const opacity = useMotionValue(0);
  const texture = data.map((project) => useTexture(project.src));
  const mesh = useRef();
  const scale = useAspect(
    texture[0].image.width,
    texture[0].image.height,
    0.225
  );
  const lerp = (x, y, a) => x * (1 - a) + y * a;
  const smoothMouse = {
    x: useMotionValue(0),
    y: useMotionValue(0),
  };

  const uniforms = useRef({
    uTexture: { value: texture[0] },
    uDelta: { value: { x: 0, y: 0 } },
    uOpacity: { value: 1 },
  });
  useEffect(() => {
    if (activeProject != null) {
      mesh.current.material.uniforms.uTexture.value = texture[activeProject];
      animate(opacity, 1, {
        duration: 0.3,
        onUpdate: (progress) => (mesh.current.material.uniforms.uOpacity.value = progress),
      });
      // uniforms.current.uOpacity.value=1
    } else {
      // uniforms.current.uOpacity.value=0
      animate(opacity, 0, {
        duration: 0.3,
        onUpdate: (progress) => (mesh.current.material.uniforms.uOpacity.value = progress),
      });
    }
  }, [activeProject]);

  useFrame(() => {
    const smoothX = smoothMouse.x.get();
    const smoothY = smoothMouse.y.get();
    smoothMouse.x.set(lerp(smoothMouse.x.get(), mouse.x.get(), 0.05));
    smoothMouse.y.set(lerp(smoothMouse.y.get(), mouse.y.get(), 0.05));
    mesh.current.material.uniforms.uDelta.value = {
      x: mouse.x.get() - smoothX,
      y: -1 * (mouse.y.get() - smoothY),
    };
  });

  const x = useTransform(
    smoothMouse.x,
    [0, dimension.width],
    [(-1 * viewport.width) / 2, viewport.width / 2]
  );
  const y = useTransform(
    smoothMouse.y,
    [0, dimension.height],
    [viewport.height / 2, (-1 * viewport.height) / 2]
  );
  return (
    <motion.mesh scale={scale} position-x={x} position-y={y} ref={mesh}>
      <planeGeometry args={[1.5, 2, 15, 15]} />
      {/* <meshBasicMaterial color='red' wireframe={true}/> */}
      <shaderMaterial
        vertexShader={vertex}
        fragmentShader={fragment}
        wireframe={false}
        uniforms={uniforms.current}
        transition={true}
      />
    </motion.mesh>
  );
};

export default model;
