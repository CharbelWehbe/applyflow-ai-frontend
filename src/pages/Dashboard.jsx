import { useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user, refreshUser } = useAuth();

  // ✅ Refresh user data every time Dashboard is visited
  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const formatExpiry = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const stats = [
    {
      label: "Plan",
      value:
        user?.plan === "free"
          ? "Free"
          : user?.plan_expires_at
            ? `Pro · expires ${formatExpiry(user.plan_expires_at)}`
            : "Pro",
      color: "indigo",
    },
    {
      label: "Daily generations",
      value:
        user?.plan === "free" ? "2 proposals / 1 cover letter" : "Unlimited",
      color: "green",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.name?.split(" ")[0]} 👋
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Ready to win your next job?
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-white border border-gray-200 rounded-2xl p-5"
          >
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
              {s.label}
            </p>
            <p className="text-lg font-bold text-gray-900 mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-indigo-600 rounded-2xl p-6 text-white">
        <h3 className="text-lg font-semibold mb-1">Generate content</h3>
        <p className="text-indigo-200 text-sm mb-4">
          Paste any job description and get tailored proposals or cover letters
          in seconds.
        </p>
        <Link
          to="/generate"
          className="inline-flex items-center gap-2 bg-white text-indigo-600 text-sm font-medium px-4 py-2 rounded-xl hover:bg-indigo-50 transition"
        >
          ✨ Start generating
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            to: "/history",
            icon: "📋",
            title: "View history",
            desc: "See past generations",
          },
          {
            to: "/templates",
            icon: "📄",
            title: "Templates",
            desc: "Manage your templates",
          },
          {
            to: "/profile",
            icon: "👤",
            title: "Your profile",
            desc: "Update your info",
          },
        ].map((card) => (
          <Link
            key={card.to}
            to={card.to}
            className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-indigo-200 hover:shadow-sm transition"
          >
            <span className="text-2xl">{card.icon}</span>
            <p className="font-medium text-gray-900 text-sm mt-2">
              {card.title}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">{card.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
