import { useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const titles = {
  "/dashboard": "Dashboard",
  "/generate": "Generate",
  "/history": "History",
  "/templates": "Templates",
  "/profile": "My Profile",
  "/pricing": "Pricing",
  "/upgrade": "Upgrade to Pro",
};

export default function Navbar() {
  const { user } = useAuth();
  const location = useLocation();
  const title = titles[location.pathname] || "ProposalAI";

  return (
    <header className="hidden md:flex bg-white border-b border-gray-200 px-6 py-4 items-center justify-between">
      <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
      <div className="flex items-center gap-3">
        <span
          className={`text-xs font-medium px-3 py-1 rounded-full border ${
            user?.plan === "free"
              ? "bg-gray-100 text-gray-600 border-gray-200"
              : "bg-indigo-50 text-indigo-600 border-indigo-100"
          }`}
        >
          {user?.plan === "free" ? "Free" : "Pro"}
        </span>
        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-sm font-semibold">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
}
