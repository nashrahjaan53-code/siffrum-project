import { useEffect, useRef } from "react";
import * as THREE from "three";

function Projects3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0a0a1a, 1, 15); // Purple-black fog

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x05050a, 1);
    mountRef.current.appendChild(renderer.domElement);

    // GLOWING PARTICLES (STARS)
    const particleCount = 5000;
    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      // Random positions in a sphere
      const radius = 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = radius * Math.cos(phi);
      
      // Purple gradient colors
      colors[i] = 0.6 + Math.random() * 0.4;     // R
      colors[i + 1] = 0.3 + Math.random() * 0.3; // G  
      colors[i + 2] = 0.8 + Math.random() * 0.5; // B
    }

    particlesGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    particlesGeometry.setAttribute(
      "color",
      new THREE.BufferAttribute(colors, 3)
    );

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // GLOWING WIREFRAME SPHERE
    const sphereGeometry = new THREE.IcosahedronGeometry(1.5, 3);
    const sphereMaterial = new THREE.MeshBasicMaterial({
      color: 0x9d4edd,
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });

    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    scene.add(sphere);

    // ADDITIONAL SMALLER SPHERES
    const smallSpheres = [];
    for (let i = 0; i < 5; i++) {
      const smallSphereGeometry = new THREE.TetrahedronGeometry(0.5, 0);
      const smallSphereMaterial = new THREE.MeshBasicMaterial({
        color: 0xff6ec7,
        wireframe: true,
        transparent: true,
        opacity: 0.2
      });
      
      const smallSphere = new THREE.Mesh(smallSphereGeometry, smallSphereMaterial);
      smallSphere.position.x = (Math.random() - 0.5) * 8;
      smallSphere.position.y = (Math.random() - 0.5) * 8;
      smallSphere.position.z = (Math.random() - 0.5) * 8;
      
      scene.add(smallSphere);
      smallSpheres.push(smallSphere);
    }

    // ANIMATION
    let time = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      requestAnimationFrame(animate);
      
      const delta = clock.getDelta();
      time += delta;

      // Particles rotation and movement
      particles.rotation.y += 0.001;
      particles.rotation.x += 0.0005;
      
      // Pulsing sphere
      sphere.rotation.y += 0.005;
      sphere.rotation.x += 0.002;
      sphere.scale.setScalar(1 + 0.1 * Math.sin(time * 0.5));

      // Small spheres animation
      smallSpheres.forEach((smallSphere, i) => {
        smallSphere.rotation.y += 0.01;
        smallSphere.rotation.x += 0.005;
        smallSphere.position.y += Math.sin(time * 0.5 + i) * 0.005;
        smallSphere.position.x += Math.cos(time * 0.3 + i) * 0.003;
      });

      // Camera slight movement
      camera.position.x = Math.sin(time * 0.2) * 0.5;
      camera.position.y = Math.cos(time * 0.1) * 0.3;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    // RESIZE HANDLER
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    // CLEANUP
    return () => {
      window.removeEventListener("resize", handleResize);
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

export default Projects3D;