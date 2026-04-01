import { useEffect, useState } from "react";

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/contact", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setMessages(data.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p style={{ color: "#fff" }}>Loading messages…</p>;
  }

  return (
    <div style={{ color: "#fff" }}>
      <h1 style={{ marginBottom: "20px" }}>📨 Contact Messages</h1>

      {messages.length === 0 ? (
        <div
          style={{
            padding: "30px",
            borderRadius: "12px",
            background: "rgba(255,255,255,0.05)",
            textAlign: "center",
          }}
        >
          <p style={{ opacity: 0.7 }}>No messages received yet.</p>
        </div>
      ) : (
        <div
          style={{
            overflowX: "auto",
            borderRadius: "12px",
            background: "rgba(255,255,255,0.04)",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr style={{ background: "rgba(255,255,255,0.08)" }}>
                <th style={th}>Name</th>
                <th style={th}>Email</th>
                <th style={th}>Subject</th>
                <th style={th}>Message</th>
                <th style={th}>Date</th>
              </tr>
            </thead>

            <tbody>
              {messages.map((m) => (
                <tr key={m.id} style={{ borderBottom: "1px solid #222" }}>
                  <td style={td}>{m.name}</td>
                  <td style={td}>{m.email}</td>
                  <td style={td}>{m.subject || "-"}</td>

                  <td style={{ ...td, maxWidth: "350px" }}>
                    <div
                      style={{
                        maxHeight: "120px",
                        overflowY: "auto",
                        whiteSpace: "pre-wrap",
                        paddingRight: "6px",
                      }}
                    >
                      {m.message}
                    </div>
                  </td>

                  <td style={td}>
                    {new Date(m.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const th = {
  padding: "14px",
  textAlign: "left",
  fontWeight: 600,
  fontSize: "14px",
};

const td = {
  padding: "14px",
  fontSize: "14px",
  verticalAlign: "top",
};

export default AdminMessages;
