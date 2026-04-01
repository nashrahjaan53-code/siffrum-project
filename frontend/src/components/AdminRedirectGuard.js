// import { Navigate } from "react-router-dom";

// export default function AdminRedirectGuard({ children }) {
//   const token = localStorage.getItem("adminToken");

//   if (token) {
//     return <Navigate to="/admin/dashboard" replace />;
//   }

//   return children;
// }
import { Navigate } from "react-router-dom";

export default function AdminRedirectGuard({ children }) {
  const token = localStorage.getItem("adminToken");

  if (token) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return children;
}
