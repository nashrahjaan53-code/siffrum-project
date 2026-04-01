import { useEffect, useRef } from "react";
import * as THREE from "three";

function Booking3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );
    camera.position.z = 500;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    if (containerRef.current) {
      containerRef.current.appendChild(renderer.domElement);
    }

    // ⭐ Stars
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 6000;
    const positions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 2500;
    }

    starGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const starMaterial = new THREE.PointsMaterial({
      color: "#d8c2ff",
      size: 1.2,
      transparent: true,
      opacity: 0.9,
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    // Subtle glowing wireframe sphere (calm, premium)
    const sphereGeo = new THREE.SphereGeometry(120, 64, 64);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: "#6b21ff",
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });

    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.position.y = -80;
    scene.add(sphere);

    // Mouse parallax
    const mouse = { x: 0, y: 0 };

    const handleMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    function animate() {
      requestAnimationFrame(animate);

      stars.rotation.y += 0.0007;
      stars.rotation.x += 0.0003;

      sphere.rotation.y = mouse.x * 0.3;
      sphere.rotation.x = mouse.y * 0.3;

      renderer.render(scene, camera);
    }

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}

export default Booking3D;
