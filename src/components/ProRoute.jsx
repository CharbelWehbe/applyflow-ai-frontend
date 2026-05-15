import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Loader from "./ui/Loader";

export default function ProRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <Loader fullScreen />;

  if (user?.plan !== "pro") {
    return <Navigate to="/upgrade-required" replace />;
  }

  return children;
}
