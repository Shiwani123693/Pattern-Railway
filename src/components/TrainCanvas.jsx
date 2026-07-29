import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import trainModel from "../assets/train.glb";

function TrainModel() {
  const ref = useRef();
  const { scene } = useGLTF(trainModel);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.002;
    }
  });

  return (
    <primitive
      ref={ref}
      object={scene}
      scale={0.1}
      position={[0, -1.5, 0]}
      rotation={[0, Math.PI / 4, 0]}
    />
  );
}

export default function TrainCanvas() {
  return (
    <div style={{ height: "280px" }}>
      <Canvas  camera={{ position: [5, 3, 10], fov: 50 }}>
        
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 5]} intensity={2} />

        <Suspense fallback={null}>
          <TrainModel />
        </Suspense>

        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}