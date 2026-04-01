import { useEffect, useState } from "react";

const AdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("adminToken");

  /* ================= FETCH APPLICATIONS ================= */
  const fetchApplications = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/applications/admin",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await res.json();
      setApplications(result.data || []);
    } catch (err) {
      console.error("Failed to fetch applications", err);
    } finally {
      setLoading(false);
    }
  };

  /* ================= DELETE APPLICATION ================= */
  const deleteApplication = async (id) => {
    if (!window.confirm("Delete this application?")) return;

    try {
      await fetch(
        `http://localhost:5000/api/applications/admin/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // remove deleted item from UI
      setApplications((prev) =>
        prev.filter((app) => app.id !== id)
      );
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  if (loading) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Job Applications</h2>

      {applications.length === 0 ? (
        <p>No applications found.</p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          cellSpacing="0"
          style={{ width: "100%", marginTop: "15px" }}
        >
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Applied On</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app, index) => (
              <tr key={app.id}>
                <td>{index + 1}</td>
                <td>{app.name}</td>
                <td>{app.email}</td>
                <td>{app.phone}</td>
                <td>
                  {new Date(app.created_at).toLocaleDateString()}
                </td>
                <td>
                  <button
                    onClick={() => deleteApplication(app.id)}
                    style={{
                      backgroundColor: "red",
                      color: "#fff",
                      border: "none",
                      padding: "6px 12px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminApplications;
