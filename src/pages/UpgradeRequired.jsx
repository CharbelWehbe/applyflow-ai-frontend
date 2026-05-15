import { Link } from "react-router-dom";

export default function UpgradeRequired() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 max-w-md w-full text-center">
        <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">⚡</span>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">Pro Feature</h1>
        <p className="text-gray-500 text-sm mb-6">
          This feature is only available on the Pro plan. Upgrade to unlock the
          full power of ApplyFlow-AI.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6 text-left space-y-3">
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
            What you unlock with Pro
          </p>
          {[
            { icon: "✨", text: "Unlimited proposals & cover letters per day" },
            {
              icon: "🎯",
              text: "3 results per generation (Expert, Partner, Closer)",
            },
            {
              icon: "👤",
              text: "Profile personalization — bio, experience, portfolio",
            },
            {
              icon: "📄",
              text: "Custom templates — save your best writing style",
            },
            {
              icon: "📋",
              text: "Full generation history — proposals & cover letters",
            },
            {
              icon: "⚡",
              text: "Priority AI quality — richer, more detailed output",
            },
            { icon: "🚀", text: "Early access to new features" },
          ].map((f, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-base">{f.icon}</span>
              <span className="text-sm text-gray-700">{f.text}</span>
            </div>
          ))}
        </div>

        <Link
          to="/upgrade"
          className="inline-flex items-center justify-center w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition mb-3"
        >
          ⚡ Upgrade to Pro — $5/mo
        </Link>

        <Link
          to="/dashboard"
          className="inline-flex items-center justify-center w-full text-gray-500 hover:text-gray-700 text-sm py-2"
        >
          ← Back to dashboard
        </Link>
      </div>
    </div>
  );
}
