// // import { Navigate } from "react-router-dom";
// // import { jwtDecode } from "jwt-decode";

// // const ProtectedRoute = ({ children, allowedRoles = [] }) => {
// //   const token = localStorage.getItem("adminToken");

// //   // ❌ No token
// //   if (!token) {
// //     return <Navigate to="/admin/login" replace />;
// //   }

// //   try {
// //     const decoded = jwtDecode(token);

// //     // ❌ Token expired
// //     if (decoded.exp * 1000 < Date.now()) {
// //       localStorage.removeItem("adminToken");
// //       localStorage.removeItem("admin");
// //       return <Navigate to="/admin/login" replace />;
// //     }

// //     // ❌ Role not allowed
// //     if (allowedRoles.length > 0 && !allowedRoles.includes(decoded.role)) {
// //       return <Navigate to="/admin/dashboard" replace />;
// //     }

// //     // ✅ All good
// //     return children;
// //   } catch (error) {
// //     // ❌ Invalid token
// //     localStorage.removeItem("adminToken");
// //     localStorage.removeItem("admin");
// //     return <Navigate to="/admin/login" replace />;
// //   }
// // };

// // export default ProtectedRoute;
// import { Navigate } from "react-router-dom";

// const ProtectedRoute = ({ children }) => {
//   const token = localStorage.getItem("adminToken");

//   if (!token) {
//     return <Navigate to="/admin/login" replace />;
//   }

//   return children;
// };

// export default ProtectedRoute;
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const token = localStorage.getItem("adminToken");

  // ❌ No token → go to login
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  try {
    const decoded = jwtDecode(token);

    // ❌ Token expired
    if (decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem("adminToken");
      return <Navigate to="/admin/login" replace />;
    }

    // ❌ Role not allowed
    if (
      allowedRoles.length > 0 &&
      !allowedRoles.includes(decoded.role)
    ) {
      return <Navigate to="/admin/login" replace />;
    }

    // ✅ All checks passed
    return children;
  } catch (error) {
    // ❌ Invalid token
    localStorage.removeItem("adminToken");
    return <Navigate to="/admin/login" replace />;
  }
};

export default ProtectedRoute;
