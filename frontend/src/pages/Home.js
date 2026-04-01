// src/pages/Home.js
import { useNavigate } from "react-router-dom";
import Sphere3D from "../components/Sphere3D";
import FlowSection from "../components/FlowSection";
import { useEffect, useState } from "react";

const lines = [
  "Building Digital Excellence",
  "Crafting High-Performance Websites",
  "Designing World-Class Experiences"
];

export default function Home() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % lines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}>
      <Sphere3D />

      <section
        style={{
          position: "relative",
          zIndex: 2,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 10%",
          color: "#fff"
        }}
      >
        {/* LEFT */}
        <div style={{ maxWidth: "700px" }}>
          <h1
            style={{
              fontSize: "4.5rem",
              fontWeight: 900,
              lineHeight: 1.1,
              background:
                "linear-gradient(45deg, #ffffff, #c4a3ff, #a66cff)",
              WebkitBackgroundClip: "text",
              color: "transparent",
              marginBottom: "2rem"
            }}
          >
            {lines[index]}
          </h1>

          <p style={{ fontSize: "1.5rem", opacity: 0.9, marginBottom: "3rem" }}>
            We design and build high-performance websites and digital products
            that help businesses grow, scale, and stand out.
          </p>

          <div style={{ display: "flex", gap: "1.5rem" }}>
            <button
              onClick={() => navigate("/projects")}
              style={{
                padding: "14px 28px",
                borderRadius: "999px",
                background: "#7c3aed",
                color: "#fff",
                border: "none",
                fontWeight: 600
              }}
            >
              View Projects
            </button>

            <button
              onClick={() => navigate("/contact")}
              style={{
                padding: "14px 28px",
                borderRadius: "999px",
                background: "transparent",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.3)"
              }}
            >
              Let’s Talk
            </button>
          </div>
        </div>

        {/* RIGHT (DESKTOP ONLY VISUAL SPACE) */}
        <div
          style={{
            width: "600px",
            height: "600px",
            display: window.innerWidth >= 1024 ? "block" : "none"
          }}
        />
      </section>

      <FlowSection />
    </div>
  );
}
