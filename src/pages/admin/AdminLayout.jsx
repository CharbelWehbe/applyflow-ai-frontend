import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { logout } from "../../api/auth.api";

const links = [
  { to: "/admin",       label: "📊 Overview", end: true },
  { to: "/admin/users", label: "👥 Users"              },
];

function AdminNav({ onClose }) {
  return (
    <>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.end}
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
              isActive
                ? "bg-red-50 text-red-700"
                : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
      <NavLink
        to="/dashboard"
        onClick={onClose}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 transition"
      >
        ← Back to App
      </NavLink>
    </>
  );
}

export default function AdminLayout() {
  const { logoutUser } = useAuth();
  const navigate       = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    // eslint-disable-next-line no-empty
    try { await logout(); } catch {}
    logoutUser();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* ─── DESKTOP SIDEBAR ─── */}
      <aside className="hidden md:flex w-56 min-h-screen bg-white border-r border-gray-200 flex-col fixed left-0 top-0 z-10">
        <div className="px-6 py-5 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">A</span>
            </div>
            <span className="font-semibold text-gray-900">Admin Panel</span>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          <AdminNav onClose={() => {}} />
        </nav>
        <div className="px-3 py-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition"
          >
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* ─── MOBILE TOPBAR ─── */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-20 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">A</span>
          </div>
          <span className="font-semibold text-gray-900">Admin Panel</span>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition"
          aria-label="Open menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* ─── MOBILE OVERLAY ─── */}
      {open && (
        <div
          className="md:hidden fixed inset-0 z-30 bg-black/40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* ─── MOBILE DRAWER ─── */}
      <div className={`md:hidden fixed top-0 left-0 h-full w-64 bg-white z-40 flex flex-col shadow-xl transition-transform duration-300 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">A</span>
            </div>
            <span className="font-semibold text-gray-900">Admin Panel</span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 transition"
            aria-label="Close menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <AdminNav onClose={() => setOpen(false)} />
        </nav>
        <div className="px-3 py-4 border-t border-gray-200">
          <button
            onClick={() => { handleLogout(); setOpen(false); }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition"
          >
            🚪 Logout
          </button>
        </div>
      </div>

      {/* ─── CONTENT ─── */}
      <div className="flex-1 md:ml-56 flex flex-col min-w-0">
        <main className="flex-1 p-4 md:p-6 pt-20 md:pt-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}