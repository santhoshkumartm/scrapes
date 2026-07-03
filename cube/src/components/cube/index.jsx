"use client";
import { useRef, useEffect } from "react";
import style from "@/components/cube/style.module.scss";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three/src/loaders/TextureLoader";
import { OrbitControls } from "@react-three/drei";
import { useMotionValue, useSpring } from "framer-motion";
import { motion } from "framer-motion-3d";

const index = () => {
  return (
    <div className={style.main}>
      <Canvas>
        <OrbitControls enableZoom={false} enablePan={false} />
        <ambientLight intensity={2} />
        <directionalLight position={[2, 1, 1]} intensity={1.5} />
        <Cube />
      </Canvas>
    </div>
  );
};

const Cube = () => {
  const mesh = useRef(null);
  // useFrame((state,delta) => {
  //     mesh.current.rotation.x += delta * 0.25;
  //     mesh.current.rotation.y += delta * 0.25;
  //     mesh.current.rotation.z += delta * 0.25;
  // })
  const texture1 = useLoader(TextureLoader, "/images/img3.png");
  const texture2 = useLoader(TextureLoader, "/images/img2.png");
  const texture3 = useLoader(TextureLoader, "/images/img4.png");
  const texture4 = useLoader(TextureLoader, "/images/img5.png");
  const texture5 = useLoader(TextureLoader, "/images/img6.png");
  const texture6 = useLoader(TextureLoader, "/images/img7.jpg");

  const mouse = {
    x: useSpring(useMotionValue(0), options),
    y: useSpring(useMotionValue(0), options),
  };
  const options = {
    damping: 20,
  };

  const handleMouseMove = (event) => {
    const { clientX, clientY } = event;
    const x = -0.5 + clientX / window.innerWidth;
    const y = -0.5 + clientY / window.innerHeight;
    mouse.x.set(x);
    mouse.y.set(y);
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);
  return (
    <motion.mesh ref={mesh} rotation-x={mouse.y} rotation-y={mouse.x}>
      <boxGeometry args={[2.5, 2.5, 2.5]} />
      <meshStandardMaterial map={texture1} attach="material-0" />
      <meshStandardMaterial map={texture2} attach="material-1" />
      <meshStandardMaterial map={texture3} attach="material-2" />
      <meshStandardMaterial map={texture4} attach="material-3" />
      <meshStandardMaterial map={texture5} attach="material-4" />
      <meshStandardMaterial map={texture6} attach="material-5" />
    </motion.mesh>
  );
};

export default index;
