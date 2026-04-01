import { useEffect, useRef, useState } from "react";
import "../styles/Industries.css";
import Industries3D from "../components/Industries3D";
import { initScrollReveal } from "../utils/scrollReveal";

function Industries() {
  const blur1Ref = useRef(null);
  const blur2Ref = useRef(null);
  const headingRef = useRef(null);
  const [selectedIndustry, setSelectedIndustry] = useState(null);

  // ===== MINI PROJECT DATA =====
 const miniProjects = {
  "Technology & SaaS": [
    { 
      name: "Analytics Dashboard", 
      video: "https://assets.mixkit.co/videos/preview/mixkit-futuristic-data-screen-695-large.mp4" 
    },
    { 
      name: "AI SaaS UI", 
      video: "https://assets.mixkit.co/videos/preview/mixkit-digital-hud-interface-1064-large.mp4" 
    },
    { 
      name: "Cloud Panel", 
      video: "https://assets.mixkit.co/videos/preview/mixkit-futuristic-hologram-1318-large.mp4" 
    }
  ],
  "Finance & FinTech": [
    { 
      name: "Trading App", 
      video: "https://assets.mixkit.co/videos/preview/mixkit-stock-market-graph-1288-large.mp4" 
    },
    { 
      name: "Banking Dashboard", 
      video: "https://assets.mixkit.co/videos/preview/mixkit-futuristic-screen-interface-1286-large.mp4" 
    }
  ],
  "E-Commerce": [
    { 
      name: "Product Showcase", 
      video: "https://assets.mixkit.co/videos/preview/mixkit-3d-product-display-1315-large.mp4" 
    },
    { 
      name: "3D Store", 
      video: "https://assets.mixkit.co/videos/preview/mixkit-futuristic-digital-room-1283-large.mp4" 
    }
  ],
  "Healthcare": [
    { 
      name: "Patient Portal", 
      video: "https://assets.mixkit.co/videos/preview/mixkit-medical-interface-1309-large.mp4" 
    },
    { 
      name: "Doctor Dashboard", 
      video: "https://assets.mixkit.co/videos/preview/mixkit-futuristic-hud-screen-1312-large.mp4" 
    }
  ]
};

  // ===== TYPEWRITER EFFECT =====
  useEffect(() => {
    if (!headingRef.current) return;

    const headingText = "INDUSTRIES";
    let index = 0;
    headingRef.current.textContent = "";

    function type() {
      if (index < headingText.length && headingRef.current) {
        headingRef.current.textContent = headingText.slice(0, index + 1);
        index++;
        setTimeout(type, 120);
      }
    }

    setTimeout(type, 500);
  }, []);

  // ===== INTERSECTION OBSERVER FOR CARDS =====
  useEffect(() => {
    const cards = document.querySelectorAll(".industries-service-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  // ===== MOUSE MOVE + SCROLL REVEAL =====
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / 100;
      const y = (e.clientY - innerHeight / 2) / 100;

      if (blur1Ref.current) {
        blur1Ref.current.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
      }

      if (blur2Ref.current) {
        blur2Ref.current.style.transform = `translate(${x * -0.2}px, ${y * -0.2}px)`;
      }
    };

    initScrollReveal();
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const industriesData = [
    {
      icon: "🚀",
      title: "Technology & SaaS",
      description:
        "High-performance web platforms, dashboards, and interactive products that help tech companies scale, visualize data, and deliver seamless UX."
    },
    {
      icon: "🏦",
      title: "Finance & FinTech",
      description:
        "Secure, fast, and intuitive digital experiences for banking, trading, and financial platforms with modern UI and robust performance."
    },
    {
      icon: "🛍️",
      title: "E-Commerce",
      description:
        "Conversion-optimized online stores, immersive product experiences, and scalable commerce solutions with cutting-edge design and performance."
    },
    {
      icon: "🏥",
      title: "Healthcare",
      description:
        "User-friendly patient portals, appointment systems, and data-driven interfaces that prioritize accessibility, clarity, and trust."
    }
  ];

  return (
    <>
      <section className="industries-section">
        <Industries3D />

        <div className="industries-bg-gradient"></div>

        <div className="industries-blur-layers">
          <div
            ref={blur1Ref}
            className="industries-blur-circle industries-blur-1"
          ></div>
          <div
            ref={blur2Ref}
            className="industries-blur-circle industries-blur-2"
          ></div>
        </div>

        <div className="industries-combined-header">
          <div className="industries-title-section">
            <h1 ref={headingRef} className="industries-main-heading"></h1>
            <div className="industries-header-underline">
              <div className="industries-dot"></div>
              <div className="industries-line"></div>
              <div className="industries-dot"></div>
            </div>
          </div>

          <div className="industries-serve-section">
            <h2 className="industries-sub-heading">WE SERVE</h2>
            <p className="industries-description">
              We design, build, and scale digital products across multiple
              industries — combining strategy, technology, and immersive design to
              create impact.
            </p>
          </div>
        </div>

        <div className="industries-card-grid">
          {industriesData.map((industry, index) => (
            <div key={index} className="industries-service-card">
              <h3>
                {industry.icon} {industry.title}
              </h3>
              <p>{industry.description}</p>

              <button
                className="industry-cta"
                onClick={() => setSelectedIndustry(industry.title)}
              >
                View Projects →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ===== MINI PROJECT MODAL ===== */}
      {selectedIndustry && (
        <div
          className="mini-modal-overlay"
          onClick={() => setSelectedIndustry(null)}
        >
          <div
            className="mini-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="mini-close"
              onClick={() => setSelectedIndustry(null)}
            >
              ✖
            </button>

            <h2>Projects in {selectedIndustry}</h2>
            <div className="mini-project-grid">
  {miniProjects[selectedIndustry].map((project, i) => (
    <div key={i} className="mini-project-card">
      <div className="mini-project-video">
        <video 
          src={project.video} 
          autoPlay 
          loop 
          muted 
          playsInline
        />
      </div>
      <p>{project.name}</p>
    </div>
  ))}
</div>

            
          </div>
        </div>
      )}
    </>
  );
}

export default Industries;
