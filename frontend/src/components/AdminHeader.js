export default function AdminHeader() {

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    window.location.href = "/admin/login";
  };

  return (
    <div style={{
      height: "70px",
      background: "#111827",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 30px",
      borderBottom: "1px solid #1f2937",
      color: "white"
    }}>
      <h3 style={{ fontWeight: "500" }}>Admin Control Panel</h3>

      <button
        onClick={handleLogout}
        style={{
          background: "#ef4444",
          border: "none",
          padding: "8px 16px",
          borderRadius: "8px",
          color: "white",
          cursor: "pointer",
          fontWeight: "500"
        }}
      >
        Logout
      </button>
    </div>
  );
}
