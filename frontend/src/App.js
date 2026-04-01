import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRedirectGuard from "./components/AdminRedirectGuard";
import IntroLogo from "./components/IntroLogo";

import Home from "./pages/Home";
import About from "./pages/About";
import Industries from "./pages/Industries";
import Projects from "./pages/Projects";
import Insights from "./pages/Insights";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";

import AdminLogin from "./pages/Adminlogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminAbout from "./pages/AdminAbout";
import AdminProjects from "./pages/AdminProjects";
import AdminSettings from "./pages/AdminSettings";

import AdminApplications from "./components/AdminApplications";
import AdminBookings from "./components/AdminBookings";
import AdminInsights from "./components/AdminInsights";
import AdminMessages from "./components/AdminMessages";

import AdminLayout from "./layouts/AdminLayout";

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000")
      .then(() => console.log("Backend reachable"))
      .catch(() => console.log("Backend not reachable"));
  }, []);

  return (
    <>
      <ScrollToTop />

      {!isAdminRoute && <Navbar />}

      <Routes>
        {/* PUBLIC */}
        <Route
          path="/"
          element={
            <>
              {showIntro && (
                <IntroLogo onFinish={() => setShowIntro(false)} />
              )}
              <Home />
            </>
          }
        />

        <Route path="/about" element={<About />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/booking" element={<Booking />} />

        {/* ADMIN LOGIN */}
        <Route
          path="/admin/login"
          element={
            <AdminRedirectGuard>
              <AdminLogin />
            </AdminRedirectGuard>
          }
        />

        <Route path="/admin" element={<AdminLayout />}>
          <Route path="bookings" element={<AdminBookings />} />
        </Route>

        {/* ADMIN ROUTES */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/about"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminLayout>
                <AdminAbout />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/projects"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminLayout>
                <AdminProjects />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/insights"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminLayout>
                <AdminInsights />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/applications"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminLayout>
                <AdminApplications />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/messages"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminLayout>
                <AdminMessages />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute allowedRoles={["super_admin"]}>
              <AdminLayout>
                <AdminSettings />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
      </Routes>

      {!isAdminRoute && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
