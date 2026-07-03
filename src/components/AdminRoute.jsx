import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Loader from "./ui/Loader";

export default function AdminRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <Loader fullScreen />;
  if (!user || user.role !== "admin") return <Navigate to="/dashboard" replace />;

  return children;
}