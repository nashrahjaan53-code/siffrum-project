import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./IntroLogo.css";

export default function IntroLogo({ onFinish }) {
  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const orbitRef = useRef(null);
  const planetRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    /* 🪐 ORBIT ROTATION */
    gsap.to(orbitRef.current, {
      rotate: 360,
      duration: 20,
      repeat: -1,
      ease: "linear"
    });

    /* 🌌 PARTICLES FLOW LOOP */
    particlesRef.current.forEach((p, i) => {
      gsap.fromTo(
        p,
        {
          x: gsap.utils.random(-400, 400),
          y: gsap.utils.random(-400, 400),
          opacity: 0
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: gsap.utils.random(3, 6),
          repeat: -1,
          delay: i * 0.1,
          ease: "power2.in"
        }
      );
    });

    /* 🎵 SOUND-LIKE PULSE (NO AUDIO NEEDED) */
    gsap.to(logoRef.current, {
      textShadow:
        "0 0 60px rgba(150,120,255,1), 0 0 160px rgba(90,160,255,1)",
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    /* 🖱️ MOUSE INTERACTION */
    const handleMouse = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;

      gsap.to(orbitRef.current, {
        rotateX: y,
        rotateY: x,
        duration: 1.2,
        ease: "power3.out"
      });
    };

    window.addEventListener("mousemove", handleMouse);

    /* 🎬 CINEMATIC TIMELINE */
    const tl = gsap.timeline({
      delay: 1,
      onComplete: () => setTimeout(onFinish, 1200)
    });

    tl.fromTo(
      logoRef.current,
      { opacity: 0, scale: 0.85 },
      { opacity: 1, scale: 1, duration: 2, ease: "expo.out" }
    )

      // 🕳️ COLLAPSE
      .to(logoRef.current, {
        scale: 0.1,
        opacity: 0,
        duration: 1,
        ease: "power4.in"
      })

      // 🪐 PLANET REVEAL
      .fromTo(
        planetRef.current,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.6,
          ease: "expo.out"
        },
        "-=0.4"
      )

      // EXIT
      .to(containerRef.current, {
        opacity: 0,
        duration: 1.2,
        ease: "power3.inOut"
      });

    return () => window.removeEventListener("mousemove", handleMouse);
  }, [onFinish]);

  return (
    <div ref={containerRef} className="intro-container">
      {/* PARTICLES */}
      <div className="particles">
        {[...Array(30)].map((_, i) => (
          <span
            key={i}
            className="particle"
            ref={(el) => (particlesRef.current[i] = el)}
          />
        ))}
      </div>

      {/* ORBIT */}
      <div className="orbit" ref={orbitRef} />

      {/* LOGO */}
      <h1 ref={logoRef} className="intro-logo">
        SIFFRUM
      </h1>

      {/* PLANET */}
      <div ref={planetRef} className="planet" />
    </div>
  );
}
