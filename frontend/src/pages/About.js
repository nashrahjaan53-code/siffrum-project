import { useEffect, useState } from "react";
import "../styles/About.css";
import About3D from "../components/About3D";

// 🔹 STATIC FALLBACK CONTENT (DEFAULT)
const defaultAbout = {
  hero_title: "About Us",
  hero_subtitle: "Who we are & what we build",
  paragraphs: [
    "We are a technology-driven company focused on building meaningful digital experiences.",
    "Our team believes in innovation, creativity, and solving real-world problems through technology.",
  ],
  cards: [
    {
      title: "Our Mission",
      description:
        "To create innovative solutions that bridge the gap between imagination and reality.",
    },
    {
      title: "Our Vision",
      description:
        "Building a future where technology enhances human potential and creativity.",
    },
    {
      title: "Our Values",
      description:
        "Innovation, integrity, collaboration, and excellence in everything we do.",
    },
    {
      title: "Our Promise",
      description:
        "Delivering exceptional experiences through cutting-edge technology and design.",
    },
  ],
};

export default function About() {
  // ✅ Start with static content
  const [about, setAbout] = useState(defaultAbout);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/about")
      .then((res) => res.json())
      .then((data) => {
        // 🔐 Override ONLY if admin has saved content
        if (data) {
          setAbout((prev) => ({
            ...prev,
            ...data,
          }));
        }
      })
      .catch((err) => {
        console.error("Error fetching about:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="about-page">
      <About3D />

      <div className="about-wrapper">
        {/* TITLE SECTION */}
        <div className="title-container">
          <h1 className="about-top-title">{about.hero_title}</h1>

          <div className="cute-underline">
            <span className="underline-dot"></span>
            <span className="underline-line"></span>
            <span className="underline-dot"></span>
          </div>

          {about.hero_subtitle && (
            <h2 className="about-title">
              <span className="tech-gradient-text">
                {about.hero_subtitle}
              </span>
            </h2>
          )}
        </div>

        {/* PARAGRAPHS SECTION */}
        <div className="about-glass">
          <h2>About Us</h2>
          {about.paragraphs.map((para, index) => (
            <p key={index}>{para}</p>
          ))}
        </div>

        {/* GRID SECTION */}
        <div className="about-grid">
          {about.cards.map((card, index) => (
            <div className="about-card" key={index}>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
