import { useEffect, useState } from "react";
import axios from "axios";

function AdminAbout() {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [sections, setSections] = useState([]);
  const [currentSection, setCurrentSection] = useState("main");

  const getToken = () => localStorage.getItem("adminToken") || "";

  const api = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: { Authorization: `Bearer ${getToken()}` }
  });

  useEffect(() => {
    fetchSections();
    fetchAbout();
  }, [currentSection]);

  const fetchSections = async () => {
    try {
      const response = await api.get("/admin/about/sections");
      setSections(response.data.sections || []);
    } catch (err) {
      console.log("No sections found or not authenticated");
    }
  };

  const fetchAbout = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:5000/api/about?section=${currentSection}`
      );

      if (response.data.success) {
        setAbout(response.data.data);
      } else {
        setAbout({
          heroTitle: "",
          heroSubtitle: "",
          heroImageUrl: "",
          paragraphs: [""],
          pills: [],
          cards: [{ title: "", text: "" }],
          teamMembers: [],
          stats: [],
          testimonials: []
        });
      }
      setError(null);
    } catch (err) {
      setError("Failed to load about content");
      console.error(err);
      setAbout({
        heroTitle: "We Build Digital Products That Shape the Future",
        heroSubtitle: "",
        heroImageUrl: "",
        paragraphs: ["", "", ""],
        pills: [],
        cards: [
          { title: "Our Mission", text: "" },
          { title: "Our Vision", text: "" },
          { title: "Our Approach", text: "" },
          { title: "What We Build", text: "" }
        ],
        teamMembers: [],
        stats: [],
        testimonials: []
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) =>
    setAbout({ ...about, [field]: value });

  const handleCardChange = (index, field, value) => {
    const newCards = [...about.cards];
    newCards[index] = { ...newCards[index], [field]: value };
    setAbout({ ...about, cards: newCards });
  };

  const addParagraph = () =>
    setAbout({ ...about, paragraphs: [...about.paragraphs, ""] });

  const removeParagraph = (index) => {
    const newParas = about.paragraphs.filter((_, i) => i !== index);
    setAbout({ ...about, paragraphs: newParas });
  };

  const addCard = () =>
    setAbout({ ...about, cards: [...about.cards, { title: "", text: "" }] });

  const removeCard = (index) => {
    const newCards = about.cards.filter((_, i) => i !== index);
    setAbout({ ...about, cards: newCards });
  };

  const saveChanges = async () => {
    try {
      setSaving(true);
      await api.put(`/admin/about/${currentSection}`, about);
      alert("✅ About content saved successfully!");
      fetchSections();
    } catch (err) {
      console.error("Save error:", err);
      alert("❌ Failed to save.");
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return (
      <div className="admin-about">
        <h2>Loading Admin Panel...</h2>
      </div>
    );

  if (!about)
    return (
      <div className="admin-about">
        <h2>Error loading about content</h2>
        <button className="btn-primary" onClick={fetchAbout}>
          Retry
        </button>
      </div>
    );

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

        .admin-about {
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
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 30px;
        }

        .nav-links a {
          color: var(--accent);
          text-decoration: none;
          font-weight: 600;
        }

        .card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 20px;
          margin-bottom: 20px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.35);
        }

        .row {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        input, textarea {
          width: 100%;
          background: #070b13;
          border: 1px solid var(--border);
          color: var(--text);
          padding: 10px;
          border-radius: 10px;
        }

        input:focus, textarea:focus {
          outline: none;
          border-color: var(--accent);
          box-shadow: 0 0 0 2px var(--accent-soft);
        }

        .btn-primary {
          background: linear-gradient(135deg, #7c3aed, #c084fc);
          border: none;
          color: #fff;
          padding: 10px 18px;
          border-radius: 999px;
          font-weight: 600;
          cursor: pointer;
        }

        .btn-secondary {
          background: #4CAF50;
          border: none;
          color: #fff;
          padding: 8px 14px;
          border-radius: 999px;
          cursor: pointer;
        }

        .danger {
          background: #f44336;
        }

        @media (min-width: 768px) {
          .grid-2 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
          }
        }
      `}</style>

      <div className="admin-about">
        <div className="admin-container">
          <div className="admin-header">
            <h1>Admin — Edit About Page</h1>
            <div className="nav-links">
              <a href="/admin/projects">→ Go to Projects</a>
            </div>
          </div>

          <div className="card">
            <h3>Current Section: {currentSection}</h3>
            <div className="row">
              <button
                className="btn-secondary"
                onClick={() => setCurrentSection("main")}
              >
                Main
              </button>
              {sections.map((s) => (
                <button
                  key={s.id}
                  className="btn-secondary"
                  onClick={() => setCurrentSection(s.section)}
                >
                  {s.section}
                </button>
              ))}
            </div>
          </div>

          {error && <div className="card danger">{error}</div>}

          <div className="card grid-2">
            <div>
              <label>Hero Title</label>
              <input
                value={about.heroTitle}
                onChange={(e) => handleChange("heroTitle", e.target.value)}
              />
            </div>
            <div>
              <label>Hero Subtitle</label>
              <input
                value={about.heroSubtitle}
                onChange={(e) => handleChange("heroSubtitle", e.target.value)}
              />
            </div>
          </div>

          <div className="card">
            <h2>Paragraphs</h2>
            <button className="btn-secondary" onClick={addParagraph}>
              + Add Paragraph
            </button>

            {about.paragraphs.map((p, i) => (
              <div key={i} style={{ marginTop: "12px" }}>
                <div className="row">
                  <strong>Paragraph {i + 1}</strong>
                  <button
                    className="btn-secondary danger"
                    onClick={() => removeParagraph(i)}
                  >
                    Remove
                  </button>
                </div>
                <textarea
                  value={p}
                  onChange={(e) => {
                    const newParas = [...about.paragraphs];
                    newParas[i] = e.target.value;
                    handleChange("paragraphs", newParas);
                  }}
                />
              </div>
            ))}
          </div>

          <div className="card">
            <h2>Cards</h2>
            <button className="btn-secondary" onClick={addCard}>
              + Add Card
            </button>

            {about.cards.map((card, i) => (
              <div key={i} className="card">
                <div className="row">
                  <strong>Card {i + 1}</strong>
                  <button
                    className="btn-secondary danger"
                    onClick={() => removeCard(i)}
                  >
                    Remove
                  </button>
                </div>

                <input
                  placeholder="Title"
                  value={card.title}
                  onChange={(e) =>
                    handleCardChange(i, "title", e.target.value)
                  }
                />

                <textarea
                  placeholder="Text"
                  value={card.text}
                  onChange={(e) =>
                    handleCardChange(i, "text", e.target.value)
                  }
                />
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <button
              className="btn-primary"
              disabled={saving}
              onClick={saveChanges}
            >
              {saving ? "Saving..." : "💾 Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminAbout;
