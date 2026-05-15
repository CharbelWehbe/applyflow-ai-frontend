// import { Navigate, Outlet } from "react-router-dom";
// import { useAuth } from "../hooks/useAuth";
// import Loader from "./ui/Loader";

// export default function ProtectedRoute({ children }) {
//   const { user, loading } = useAuth();
//   if (loading) return <Loader fullScreen />;
//   if (!user) return <Navigate to="/login" replace />;
//   return children ?? <Outlet />;
// }


import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Loader from "./ui/Loader";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Loader fullScreen />;
  }

  if (!user) {
    return (
      <Navigate
        to="/"
        replace
        state={{ from: location }}
      />
    );
  }

  return children ?? <Outlet />;
}
