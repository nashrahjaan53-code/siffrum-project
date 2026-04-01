import { useEffect, useRef, useState } from "react";
import "../styles/Projects.css";
import Projects3D from "../components/Projects3D";

function Projects() {
  const headingRef = useRef(null);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    // Typewriter effect
    const text = "PROJECTS";
    let i = 0;

    if (headingRef.current) {
      headingRef.current.textContent = "";
    }

    function type() {
      if (i < text.length && headingRef.current) {
        headingRef.current.textContent = text.slice(0, i + 1);
        i++;
        setTimeout(type, 120);
      }
    }

    setTimeout(type, 500);

    // ✅ FETCH PROJECTS FROM BACKEND (FIXED)
    fetch("http://localhost:5000/api/projects")
      .then(res => res.json())
      .then(data => {
        setProjects(data.data || []); // ✅ CORRECT
      })
      .catch(err => console.error("Error fetching projects:", err));

  }, []);

  return (
    <>
      <Projects3D />

      <section className="projects-section">
        <div className="projects-header">
          <h1 ref={headingRef} className="projects-title"></h1>

          <div className="projects-underline">
            <span className="dot"></span>
            <span className="line"></span>
            <span className="dot"></span>
          </div>

          <p className="projects-tagline">
            Selected work from our digital studio — blending design, performance,
            and innovation.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <span className="project-industry">{project.industry}</span>
              <p>{project.description}</p>
              <button className="view-case-btn">View Case Study →</button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Projects;
