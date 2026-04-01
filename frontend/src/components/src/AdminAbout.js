import { useState, useEffect } from "react";

export default function AdminAbout() {

  const [hero_title, setHeroTitle] = useState("");
  const [hero_subtitle, setHeroSubtitle] = useState("");
  const [paragraphs, setParagraphs] = useState([]);

  const handleSave = async () => {
    const token = localStorage.getItem("adminToken");

    try {
      const response = await fetch("http://localhost:5000/api/about", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          hero_title,
          hero_subtitle,
          paragraphs,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert("About updated successfully!");
      }
    } catch (error) {
      console.error("Error updating about:", error);
    }
  };

  return (
    <div>
      <h2>Edit About Page</h2>

      <input
        value={hero_title}
        onChange={(e) => setHeroTitle(e.target.value)}
        placeholder="Hero Title"
      />

      <input
        value={hero_subtitle}
        onChange={(e) => setHeroSubtitle(e.target.value)}
        placeholder="Hero Subtitle"
      />

      <button onClick={handleSave}>Save</button>
    </div>
  );
}
