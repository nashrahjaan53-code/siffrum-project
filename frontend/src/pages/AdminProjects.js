import { useState, useEffect } from "react";

export default function AdminProjects() {
  const [form, setForm] = useState({
    title: "",
    industry: "",
    description: "",
    image_url: "",
    project_url: "",
  });

  const [projects, setProjects] = useState([]);
  const token = localStorage.getItem("adminToken");

  const fetchProjects = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/projects");
      const data = await res.json();
      setProjects(data.projects || []);
    } catch (err) {
      console.error("Error fetching projects", err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (data.success) {
        alert("Project added successfully");
        setForm({
          title: "",
          industry: "",
          description: "",
          image_url: "",
          project_url: "",
        });
        fetchProjects();
      } else {
        alert(data.error || "Failed to add project");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <>

      <style>{`
        :root {
          --bg: #0b0f1a;
          --card: #0f1422;
          --accent: #a855f7;
          --accent-soft: rgba(168, 85, 247, 0.15);
          --text: #f3f4f6;
          --muted: #9ca3af;
          --border: #1f2937;
        }

        .admin-projects {
          min-height: 100vh;
          background: radial-gradient(circle at top, #120b2a 0%, var(--bg) 45%);
          color: var(--text);
          padding: 40px 20px;
        }

        .admin-container {
          max-width: 1100px;
          margin: 0 auto;
        }

        .admin-header {
          margin-bottom: 32px;
        }

        .admin-header h1 {
          font-size: clamp(1.4rem, 2.5vw, 2rem);
          letter-spacing: 0.5px;
        }

        .admin-card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 24px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.35);
          margin-bottom: 32px;
        }

        .admin-form {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
        }

        .admin-form input,
        .admin-form textarea {
          width: 100%;
          background: #070b13;
          border: 1px solid var(--border);
          color: var(--text);
          padding: 10px 12px;
          border-radius: 10px;
          font-size: 0.95rem;
        }

        .admin-form textarea {
          min-height: 100px;
          resize: vertical;
        }

        .admin-form input:focus,
        .admin-form textarea:focus {
          outline: none;
          border-color: var(--accent);
          box-shadow: 0 0 0 2px var(--accent-soft);
        }

        .add-btn {
          margin-top: 8px;
          align-self: flex-start;
          background: linear-gradient(135deg, #7c3aed, #c084fc);
          border: none;
          color: #fff;
          padding: 10px 18px;
          border-radius: 999px;
          font-weight: 600;
          cursor: pointer;
          transition: transform .1s ease, box-shadow .2s ease;
        }

        .add-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(168, 85, 247, 0.35);
        }

        .projects-list {
          margin-top: 32px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 16px;
        }

        .project-item {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 16px 18px;
        }

        .project-item h3 {
          margin: 0 0 6px 0;
          font-size: 1rem;
        }

        .project-item p {
          margin: 0;
          font-size: 0.9rem;
          color: var(--muted);
        }

        .project-industry {
          display: inline-block;
          margin-top: 6px;
          font-size: 0.8rem;
          color: var(--accent);
        }

        @media (min-width: 768px) {
          .admin-form {
            grid-template-columns: 1fr 1fr;
          }

          .admin-form textarea {
            grid-column: span 2;
          }

          .add-btn {
            grid-column: span 2;
          }
        }
      `}</style>

      <div className="admin-projects">
        <div className="admin-container">

          <div className="admin-header">
  <h1>Admin — Manage Projects</h1>
  <div style={{ display: "flex", gap: "12px" }}>
    <a href="/admin/about" style={{ color: "#a855f7" }}>Go to About</a>
  </div>
</div>


          <div className="admin-card">
            <form onSubmit={handleSubmit} className="admin-form">
              <input
                name="title"
                placeholder="Project Title"
                value={form.title}
                onChange={handleChange}
                required
              />

              <input
                name="industry"
                placeholder="Industry"
                value={form.industry}
                onChange={handleChange}
                required
              />

              <textarea
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
                required
              />

              <input
                name="image_url"
                placeholder="Image URL (optional)"
                value={form.image_url}
                onChange={handleChange}
              />

              <input
                name="project_url"
                placeholder="Project URL (optional)"
                value={form.project_url}
                onChange={handleChange}
              />

              <button type="submit" className="add-btn">
                Add Project
              </button>
            </form>
          </div>

          <div className="projects-list">
            <h2>Existing Projects</h2>

            <div className="projects-grid">
              {projects.map((p) => (
                <div key={p.id} className="project-item">
                  <h3>{p.title}</h3>
                  <p>{p.description || "No description"}</p>
                  <span className="project-industry">{p.industry}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
