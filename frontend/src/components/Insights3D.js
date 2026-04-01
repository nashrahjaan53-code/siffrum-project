import { useEffect, useRef } from "react";
import * as THREE from "three";

function Insights3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0a0a1a, 1, 100);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x05050a, 0.5);
    mountRef.current.appendChild(renderer.domElement);

    // SIMPLE STARFIELD
    const createStarfield = () => {
      const geometry = new THREE.BufferGeometry();
      const vertices = [];
      const colors = [];
      
      for (let i = 0; i < 10000; i++) {
        // Random position in sphere
        const x = (Math.random() - 0.5) * 2000;
        const y = (Math.random() - 0.5) * 2000;
        const z = (Math.random() - 0.5) * 2000;
        
        vertices.push(x, y, z);
        
        // Random star colors (mostly white/blue with some purple)
        const color = new THREE.Color();
        if (Math.random() > 0.7) {
          // Purple stars
          color.setHSL(0.75 + Math.random() * 0.1, 0.8, 0.7 + Math.random() * 0.3);
        } else {
          // White/blue stars
          color.setHSL(0.6, Math.random() * 0.2, 0.8 + Math.random() * 0.2);
        }
        
        colors.push(color.r, color.g, color.b);
      }
      
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      
      const material = new THREE.PointsMaterial({
        size: 0.5,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending
      });
      
      return new THREE.Points(geometry, material);
    };

    const stars = createStarfield();
    scene.add(stars);

    // Create a few bright "constellation" stars
    const bigStars = [];
    for (let i = 0; i < 50; i++) {
      const geometry = new THREE.SphereGeometry(0.3, 8, 8);
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(0.75, 0.9, 0.8),
        transparent: true,
        opacity: 0.7
      });
      
      const star = new THREE.Mesh(geometry, material);
      
      star.position.set(
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 100
      );
      
      scene.add(star);
      bigStars.push(star);
    }

    // Animation
    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.01;

      // Slowly rotate starfield
      stars.rotation.y += 0.0002;
      stars.rotation.x += 0.0001;

      // Make big stars twinkle
      bigStars.forEach((star, i) => {
        const scale = 1 + Math.sin(time * 3 + i) * 0.3;
        star.scale.setScalar(scale);
        
        // Slight movement
        star.position.x += Math.sin(time + i) * 0.01;
        star.position.y += Math.cos(time + i) * 0.01;
      });

      // Gentle camera movement
      camera.position.x = Math.sin(time * 0.05) * 0.3;
      camera.position.y = Math.cos(time * 0.03) * 0.2;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        pointerEvents: "none"
      }}
    />
  );
}

export default Insights3D;