import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Float } from "@react-three/drei";
import { Suspense } from "react";

function About3D() {
  return (
    <div className="about-three-bg">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#8b5cf6" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#d8c4ff" />
        
        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <Stars
              radius={150}
              depth={80}
              count={8000}
              factor={6}
              fade
              speed={1}
            />
          </Float>
        </Suspense>
        
       <OrbitControls 
  enableZoom={false} 
  enablePan={false} 
  enableRotate={false}   // <-- THIS STOPS MOUSE MOVEMENT

  autoRotateSpeed={0.3}
  rotateSpeed={0.5}
/>

      </Canvas>
    </div>
  );
}

export default About3D;  // Make sure this line exists!