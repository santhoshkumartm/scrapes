import React from "react";
import { Canvas } from "@react-three/fiber";
import Model from "@/components/model";

const scene = ({activeProject}) => {
  return (
    <div className=" h-screen top-0 w-full  fixed">
      <Canvas>
        <Model activeProject={activeProject} />
      </Canvas>
    </div>
  );
};

export default scene;
