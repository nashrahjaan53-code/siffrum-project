import AdminSidebar from "../components/AdminSidebar";

const AdminLayout = ({ children }) => {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "linear-gradient(180deg,#020617,#020617)",
        display: "grid",
        gridTemplateColumns: "260px 1fr", // sidebar | content
      }}
    >
      {/* SIDEBAR */}
      <AdminSidebar />

      {/* MAIN CONTENT */}
      <main
        style={{
          overflowY: "auto",
          padding: "24px",
        }}
      >
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
