import { useEffect, useRef } from "react";
import * as THREE from "three";

function Careers3D() {
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const starsRef = useRef(null);
  const shapesRef = useRef([]);
  const animationRef = useRef(null);

  useEffect(() => {
    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );
    camera.position.z = 400;
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;

    if (containerRef.current) {
      containerRef.current.innerHTML = "";
      containerRef.current.appendChild(renderer.domElement);
    }

    // Create Stars
    const starCount = 5000;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      
      // Random positions in a sphere
      const radius = 600 + Math.random() * 800;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      starPositions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      starPositions[i3 + 2] = radius * Math.cos(phi);

      // Color variation
      const colorVariation = Math.random() * 0.3;
      starColors[i3] = 0.7 + colorVariation;
      starColors[i3 + 1] = 0.5 + colorVariation * 0.5;
      starColors[i3 + 2] = 1.0;

      // Size variation
      starSizes[i] = Math.random() * 1.5 + 0.5;
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    starGeometry.setAttribute('size', new THREE.BufferAttribute(starSizes, 1));

    const starMaterial = new THREE.PointsMaterial({
      size: 1.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    starsRef.current = stars;
    scene.add(stars);

    // Create floating shapes
    const shapes = [];
    const colors = [0x8a2be2, 0x9370db, 0x7b68ee, 0xda70d6];
    
    for (let i = 0; i < 4; i++) {
      let geometry;
      const rand = Math.random();
      
      if (rand < 0.33) {
        geometry = new THREE.TetrahedronGeometry(15 + Math.random() * 10);
      } else if (rand < 0.66) {
        geometry = new THREE.OctahedronGeometry(12 + Math.random() * 8);
      } else {
        geometry = new THREE.IcosahedronGeometry(10 + Math.random() * 6);
      }

      const material = new THREE.MeshBasicMaterial({
        color: colors[Math.floor(Math.random() * colors.length)],
        wireframe: true,
        transparent: true,
        opacity: 0.1 + Math.random() * 0.05,
        wireframeLinewidth: 1
      });

      const shape = new THREE.Mesh(geometry, material);
      
      // Position shapes
      const angle = (i / 4) * Math.PI * 2;
      const radius = 100 + Math.random() * 50;
      shape.position.x = Math.cos(angle) * radius;
      shape.position.y = Math.sin(angle) * radius * 0.5;
      shape.position.z = Math.sin(angle) * radius * 0.3;
      
      shape.userData = {
        speed: 0.001 + Math.random() * 0.001,
        rotationSpeed: new THREE.Vector3(
          Math.random() * 0.005,
          Math.random() * 0.005,
          Math.random() * 0.005
        ),
        amplitude: 10 + Math.random() * 15,
        frequency: 0.003 + Math.random() * 0.004,
        timeOffset: Math.random() * Math.PI * 2
      };
      
      shapes.push(shape);
      scene.add(shape);
    }
    shapesRef.current = shapes;

    // Mouse movement
    const handleMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Animation
    const clock = new THREE.Clock();

    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Rotate stars
      if (starsRef.current) {
        starsRef.current.rotation.y = elapsedTime * 0.02;
        starsRef.current.rotation.x = Math.sin(elapsedTime * 0.01) * 0.05;
      }

      // Animate shapes
      shapesRef.current.forEach((shape, i) => {
        if (shape && shape.userData) {
          const data = shape.userData;
          
          // Rotation
          shape.rotation.x += data.rotationSpeed.x;
          shape.rotation.y += data.rotationSpeed.y;
          shape.rotation.z += data.rotationSpeed.z;
          
          // Floating motion
          shape.position.y += Math.sin(elapsedTime * data.frequency + data.timeOffset) * 0.3;
          shape.position.x += Math.cos(elapsedTime * data.frequency * 1.3 + data.timeOffset) * 0.2;
        }
      });

      // Smooth camera follow mouse
      if (cameraRef.current) {
        cameraRef.current.position.x += (mouseRef.current.x * 30 - cameraRef.current.position.x) * 0.05;
        cameraRef.current.position.y += (-mouseRef.current.y * 30 - cameraRef.current.position.y) * 0.05;
        cameraRef.current.lookAt(scene.position);
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (cameraRef.current && rendererRef.current) {
        cameraRef.current.aspect = window.innerWidth / window.innerHeight;
        cameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(window.innerWidth, window.innerHeight);
      }
    };

    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      
      // Clean up Three.js resources
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
      
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 1,
        pointerEvents: "none",
      }}
    />
  );
}

export default Careers3D;