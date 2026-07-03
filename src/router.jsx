import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import GenerateContent from "./pages/GenerateContent";
import History from "./pages/History";
import Templates from "./pages/Templates";
import Profile from "./pages/Profile";
import EmailVerified from "./pages/EmailVerified";
import VerifyEmail from "./pages/VerifyEmail";
import EmailError from "./pages/EmailError";
import Pricing from "./pages/Pricing";
import Upgrade from "./pages/Upgrade";
import ProRoute from "./components/ProRoute";
import UpgradeRequired from "./pages/UpgradeRequired";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import AdminRoute     from "./components/AdminRoute";
import AdminLayout    from "./pages/admin/AdminLayout";
import AdminOverview  from "./pages/admin/AdminOverview";
import AdminUsers     from "./pages/admin/AdminUsers";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/email-verified" element={<EmailVerified />} />
      <Route path="/email-error" element={<EmailError />} />
      <Route path="/upgrade-required" element={<UpgradeRequired />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route
  path="/admin"
  element={<AdminRoute><AdminLayout /></AdminRoute>}
>
  <Route index        element={<AdminOverview />} />
  <Route path="users" element={<AdminUsers />} />
</Route>

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/generate" element={<GenerateContent />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/upgrade" element={<Upgrade />} />

        {/* PRO ONLY */}
        <Route
          path="/history"
          element={
            <ProRoute>
              <History />
            </ProRoute>
          }
        />
        <Route
          path="/templates"
          element={
            <ProRoute>
              <Templates />
            </ProRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProRoute>
              <Profile />
            </ProRoute>
          }
        />
      </Route>
    </Routes>
  );
}
