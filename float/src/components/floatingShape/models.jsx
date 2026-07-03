import React from "react";
import { useGLTF,Float } from "@react-three/drei";
import { useTransform } from "framer-motion";
import { motion } from "framer-motion-3d";
const Models = ({mouse}) => {
  const { nodes } = useGLTF("/shapes.glb");
  return (
    <Float   >
    <group>
      <Mesh node={nodes.Torus} mouse={mouse} multiplier={1.5}/>
      <Mesh node={nodes.Cylinder} mouse={mouse} multiplier={1}/>
      <Mesh node={nodes.Cylinder001} mouse={mouse} multiplier={1.6}/>
      <Mesh node={nodes.Cone} mouse={mouse} multiplier={2}/>
      <Mesh node={nodes.Sphere} mouse={mouse} multiplier={2.4}/>
      <Mesh node={nodes.Sphere001} mouse={mouse} multiplier={1.8}/>
      <Mesh node={nodes.Sphere002} mouse={mouse} multiplier={2}/>
    </group>
    </Float>
  );
};

const Mesh = ({ node,mouse,multiplier }) => {
  const a= multiplier/2
  const { castShadow, receiveShadow, geometry, material, position, rotation, scale } = node;
  const rotationX=useTransform(mouse.x,[0,1],[rotation.x-a,rotation.x+a])
  const rotationY=useTransform(mouse.y,[0,1],[rotation.y-a,rotation.y+a])
  const positionX=useTransform(mouse.x,[0,1],[position.x-a*2,position.x+a*2])
  const positionY=useTransform(mouse.y,[0,1],[position.y+a*2,position.y-a*2])
  return (
    <motion.mesh
      
      castShadow={castShadow}
      receiveShadow={receiveShadow}
      geometry={geometry}
      material={material}
      position={position}
      rotation={rotation}
      scale={scale}
      rotation-x={rotationY}
      rotation-y={rotationX}
      position-x={positionX}
      position-y={positionY}
    />
  );
};
useGLTF.preload("/shapes.glb");
export default Models;
