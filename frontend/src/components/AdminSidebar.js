import { Link, useLocation, useNavigate } from "react-router-dom";

const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (!window.confirm("Logout from admin panel?")) return;
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  const navItem = (path, label) => {
    const active = location.pathname === path;

    return (
      <Link
        to={path}
        style={{
          position: "relative",
          display: "block",
          padding: "12px 16px",
          marginBottom: "8px",
          borderRadius: "12px",
          textDecoration: "none",
          color: active ? "#020617" : "#c7d2fe",
          fontWeight: 500,
          overflow: "hidden",
          background: active
            ? "linear-gradient(90deg,#38bdf8,#818cf8)"
            : "transparent",
          transition: "all .35s ease",
        }}
        onMouseEnter={(e) => {
          if (!active) {
            e.currentTarget.style.transform = "translateX(6px)";
            e.currentTarget.style.background =
              "linear-gradient(90deg,rgba(56,189,248,.15),rgba(129,140,248,.15))";
          }
        }}
        onMouseLeave={(e) => {
          if (!active) {
            e.currentTarget.style.transform = "translateX(0)";
            e.currentTarget.style.background = "transparent";
          }
        }}
      >
        {/* Shine animation */}
        <span
          style={{
            position: "absolute",
            top: 0,
            left: "-100%",
            width: "60%",
            height: "100%",
            background:
              "linear-gradient(120deg,transparent,rgba(255,255,255,.25),transparent)",
            transition: "left .6s ease",
            pointerEvents: "none",
          }}
          className="shine"
        />

        {label}
      </Link>
    );
  };

  return (
    <>
      {/* 🌟 SIDEBAR CSS */}
      <style>{`
        aside:hover .shine {
          left: 140%;
        }
      `}</style>

      <aside
        style={{
          width: "260px",
          minHeight: "100vh",
          padding: "24px 20px",
          background:
            "linear-gradient(180deg,rgba(2,6,23,.95),rgba(2,6,23,.8))",
          backdropFilter: "blur(18px)",
          borderRight: "1px solid rgba(255,255,255,.08)",
          boxShadow: "10px 0 40px rgba(0,0,0,.45)",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* 🚀 Logo */}
        <h2
          style={{
            marginBottom: "32px",
            fontSize: "20px",
            fontWeight: 700,
            background:
              "linear-gradient(90deg,#38bdf8,#818cf8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          🚀 Admin Panel
        </h2>

        {/* Navigation */}
        {navItem("/admin/dashboard", "Dashboard")}
        {navItem("/admin/about", "About")}
        {navItem("/admin/projects", "Projects")}
        {navItem("/admin/insights", "Insights")}
        {navItem("/admin/messages", "Messages")}
        {navItem("/admin/applications", "Applications")}
        {navItem("/admin/bookings", "Book a Call")}

        {/* Spacer */}
        <div style={{ flexGrow: 1 }} />

        {/* 🔥 Logout */}
        <button
          onClick={handleLogout}
          style={{
            marginTop: "32px",
            width: "100%",
            padding: "12px",
            background:
              "linear-gradient(90deg,#ef4444,#dc2626)",
            border: "none",
            borderRadius: "14px",
            color: "#fff",
            cursor: "pointer",
            fontWeight: 600,
            letterSpacing: ".3px",
            boxShadow: "0 10px 30px rgba(239,68,68,.35)",
            transition: "all .3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow =
              "0 20px 40px rgba(239,68,68,.5)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "0 10px 30px rgba(239,68,68,.35)";
          }}
        >
          Logout
        </button>
      </aside>
    </>
  );
};

export default AdminSidebar;
