import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Sparkles } from "@react-three/drei";
import { useRef, useMemo } from "react";

/* ---------------- Sphere ---------------- */

function Sphere() {
  const meshRef = useRef();
  const materialRef = useRef();

  useFrame(({ clock }) => {
    if (!meshRef.current || !materialRef.current) return;

    const t = clock.getElapsedTime();
    
    // Main rotation
    meshRef.current.rotation.y += 0.005;
    meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.2;
    meshRef.current.rotation.z = Math.cos(t * 0.15) * 0.1;
    
    // Floating animation
    meshRef.current.position.y = Math.sin(t * 1.5) * 0.3;
    meshRef.current.position.x = Math.cos(t * 0.8) * 0.2;
    
    // Pulse effect
    const pulse = 1 + Math.sin(t * 3) * 0.02;
    meshRef.current.scale.set(pulse, pulse, pulse);
    
    // Color shift
    const hue = (Math.sin(t * 0.2) * 0.1) + 0.7; // Shift between purple and blue
    materialRef.current.color.setHSL(hue, 0.8, 0.6);
    materialRef.current.emissive.setHSL(hue, 0.8, 0.2);
    
    // Emissive intensity pulse
    materialRef.current.emissiveIntensity = 0.2 + Math.sin(t * 4) * 0.15;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <sphereGeometry args={[2.5, 64, 64]} />
      <meshStandardMaterial
        ref={materialRef}
        color="#6C63FF"
        metalness={0.6}
        roughness={0.2}
        emissive="#6C63FF"
        emissiveIntensity={0.25}
      />
    </mesh>
  );
}

/* ---------------- Orbiting Rings ---------------- */

function OrbitingRings() {
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    
    if (ring1Ref.current) {
      ring1Ref.current.rotation.y += 0.01;
      ring1Ref.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    }
    
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= 0.015;
      ring2Ref.current.rotation.z = Math.cos(t * 0.3) * 0.3;
    }
    
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += 0.008;
      ring3Ref.current.rotation.z = Math.sin(t * 0.4) * 0.2;
    }
  });

  return (
    <>
      {/* Ring 1 */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[4, 0.05, 16, 100]} />
        <meshStandardMaterial color="#6C63FF" emissive="#6C63FF" emissiveIntensity={0.3} transparent opacity={0.3} />
      </mesh>
      
      {/* Ring 2 */}
      <mesh ref={ring2Ref} rotation={[0, Math.PI / 3, 0]}>
        <torusGeometry args={[5, 0.03, 16, 100]} />
        <meshStandardMaterial color="#FF6B6B" emissive="#FF6B6B" emissiveIntensity={0.2} transparent opacity={0.2} />
      </mesh>
      
      {/* Ring 3 */}
      <mesh ref={ring3Ref} rotation={[Math.PI / 4, Math.PI / 2, 0]}>
        <torusGeometry args={[3.5, 0.04, 16, 100]} />
        <meshStandardMaterial color="#4ECDC4" emissive="#4ECDC4" emissiveIntensity={0.2} transparent opacity={0.25} />
      </mesh>
    </>
  );
}

/* ---------------- Orbiting Particles ---------------- */

function OrbitingParticles() {
  const particlesRef = useRef([]);
  const count = 12;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    
    particlesRef.current.forEach((particle, i) => {
      if (!particle) return;
      
      const angle = (i / count) * Math.PI * 2;
      const radius = 4.5;
      const speed = 0.5;
      
      particle.position.x = Math.cos(t * speed + angle) * radius;
      particle.position.z = Math.sin(t * speed + angle) * radius;
      particle.position.y = Math.sin(t * 2 + i) * 1.5;
      
      // Scale pulse
      const scale = 0.8 + Math.sin(t * 5 + i) * 0.3;
      particle.scale.set(scale, scale, scale);
    });
  });

  return (
    <>
      {[...Array(count)].map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (particlesRef.current[i] = el)}
          position={[4.5, 0, 0]}
        >
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#FF6B6B" : "#4ECDC4"}
            emissive={i % 2 === 0 ? "#FF6B6B" : "#4ECDC4"}
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </>
  );
}

/* ---------------- Particles ---------------- */

function Particles() {
  const pointsRef = useRef();

  const particles = useMemo(() => {
    const arr = new Float32Array(1000 * 3);
    for (let i = 0; i < arr.length; i += 3) {
      // Create a sphere-like distribution
      const r = 8 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      arr[i] = r * Math.sin(phi) * Math.cos(theta);
      arr[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    
    const t = clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.02;
    pointsRef.current.rotation.x = Math.sin(t * 0.1) * 0.1;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={particles}
          count={particles.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.1} 
        color="#ffffff" 
        transparent 
        opacity={0.4}
        blending={2} // Additive blending
      />
    </points>
  );
}

/* ---------------- Floating Cubes ---------------- */

function FloatingCubes() {
  const cubesRef = useRef([]);
  const count = 8;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    
    cubesRef.current.forEach((cube, i) => {
      if (!cube) return;
      
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.02;
      cube.rotation.z += 0.015;
      
      cube.position.x = Math.sin(t * 0.8 + i) * 3;
      cube.position.y = Math.cos(t * 0.6 + i) * 2;
      cube.position.z = Math.sin(t * 0.5 + i * 2) * 3;
    });
  });

  return (
    <>
      {[...Array(count)].map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (cubesRef.current[i] = el)}
          position={[3, 2, 2]}
        >
          <boxGeometry args={[0.3, 0.3, 0.3]} />
          <meshStandardMaterial
            color="#FFD93D"
            emissive="#FFD93D"
            emissiveIntensity={0.3}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </>
  );
}

/* ---------------- Main ---------------- */

export default function Sphere3D() {
  return (
    <Canvas
      camera={{ position: [0, 2, 12], fov: 60 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        background: "radial-gradient(circle at center, #0a0a2a 0%, #000 100%)",
      }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1.5} />
      <pointLight position={[-5, -5, -5]} intensity={1} />
      <pointLight position={[0, 5, 5]} intensity={0.8} color="#6C63FF" />
      
      <Sphere />
      <OrbitingRings />
      <OrbitingParticles />
      <Particles />
      <FloatingCubes />
      
      <Sparkles 
        count={100} 
        scale={10} 
        size={1} 
        speed={0.4} 
        color="#6C63FF"
        opacity={0.3}
      />
      
      <Stars 
        radius={100} 
        depth={50} 
        count={5000} 
        factor={4} 
        fade 
        speed={1}
      />

      <OrbitControls 
        enableZoom={true} 
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minDistance={5}
        maxDistance={20}
      />
    </Canvas>
  );
}