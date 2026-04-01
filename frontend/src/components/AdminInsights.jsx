import { useEffect, useState } from "react";

export default function AdminInsights() {
  const [insights, setInsights] = useState([]);
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("adminToken");

  // ================= FETCH =================
  const fetchInsights = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/insights/admin", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setInsights(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  // ================= SAVE =================
  const handleSave = async () => {
    if (!title || !content) {
      alert("Title and content are required");
      return;
    }

    const url = editingId
      ? `http://localhost:5000/api/insights/${editingId}`
      : "http://localhost:5000/api/insights";

    const method = editingId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          excerpt,
          content,
          image_url: imageUrl,
          is_published: isPublished,
        }),
      });

      if (!res.ok) throw new Error("Save failed");

      resetForm();
      fetchInsights();
    } catch (err) {
      console.error("Save error:", err);
    }
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this insight?")) return;

    await fetch(`http://localhost:5000/api/insights/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchInsights();
  };

  // ================= EDIT =================
  const handleEdit = (insight) => {
    setEditingId(insight.id);
    setTitle(insight.title || "");
    setExcerpt(insight.excerpt || "");
    setContent(insight.content || "");
    setImageUrl(insight.image_url || "");
    setIsPublished(insight.is_published);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setExcerpt("");
    setContent("");
    setImageUrl("");
    setIsPublished(true);
  };

  return (
    <div style={styles.wrapper}>
      <h2>Manage Insights</h2>

      {/* ===== FORM ===== */}
      <div style={styles.card}>
        <input
          style={styles.input}
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Excerpt"
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
        />

        <textarea
          style={styles.textarea}
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        <label style={styles.checkbox}>
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
          />
          Published
        </label>

        <div>
          <button style={styles.primaryBtn} onClick={handleSave}>
            {editingId ? "Update Insight" : "Add Insight"}
          </button>

          {editingId && (
            <button style={styles.secondaryBtn} onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* ===== LIST ===== */}
      <h3>Existing Insights</h3>

      {loading ? (
        <p>Loading...</p>
      ) : insights.length === 0 ? (
        <p>No insights yet.</p>
      ) : (
        insights.map((insight) => (
          <div key={insight.id} style={styles.listItem}>
            <div>
              <strong>{insight.title}</strong>
              <span style={styles.badge(insight.is_published)}>
                {insight.is_published ? "Published" : "Draft"}
              </span>
            </div>

            <div>
              <button
                style={styles.smallBtn}
                onClick={() => handleEdit(insight)}
              >
                Edit
              </button>
              <button
                style={styles.dangerBtn}
                onClick={() => handleDelete(insight.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

// ================= STYLES =================
const styles = {
  wrapper: {
    maxWidth: "900px",
    color: "white",
  },
  card: {
    background: "#111",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "30px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #333",
    background: "#000",
    color: "white",
  },
  textarea: {
    padding: "10px",
    minHeight: "120px",
    borderRadius: "4px",
    border: "1px solid #333",
    background: "#000",
    color: "white",
  },
  checkbox: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
  },
  primaryBtn: {
    background: "#6c5ce7",
    color: "white",
    padding: "10px 16px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  secondaryBtn: {
    marginLeft: "10px",
    background: "#444",
    color: "white",
    padding: "10px 16px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  listItem: {
    background: "#0e0e0e",
    padding: "15px",
    borderRadius: "6px",
    marginBottom: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  smallBtn: {
    marginRight: "10px",
  },
  dangerBtn: {
    color: "#ff6b6b",
  },
  badge: (published) => ({
    marginLeft: "10px",
    fontSize: "12px",
    padding: "4px 8px",
    borderRadius: "12px",
    background: published ? "#2ecc71" : "#555",
  }),
};
