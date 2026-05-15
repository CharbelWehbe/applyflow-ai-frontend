import { useAuth } from "../hooks/useAuth";
import { Link } from "react-router-dom";

export default function Upgrade() {
  const { user } = useAuth();

  const WHATSAPP = "96176965020";
  const PRICE = "5";

  const message = encodeURIComponent(
    `Hi! I'd like to upgrade my ApplyFlow-AI account to Pro ($${PRICE}/month).\n\n` +
      `My details:\n` +
      `- Name: ${user?.name}\n` +
      `- Email: ${user?.email}\n\n` +
      `Please send me the payment details.`,
  );

  const whatsappUrl = `https://wa.me/${WHATSAPP}?text=${message}`;

  return (
    <div className="max-w-lg mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="text-center">
        <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">⚡</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Upgrade to Pro</h2>
        <p className="text-gray-500 text-sm mt-1">
          Unlock unlimited proposals, cover letters, and premium features
        </p>
      </div>

      {/* What you get */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <h3 className="font-semibold text-gray-900 mb-4">
          What you get with Pro
        </h3>
        <ul className="space-y-3">
          {[
            { icon: "✨", text: "Unlimited proposals & cover letters per day" },
            { icon: "🎯", text: "3 personalized results per generation" },
            {
              icon: "👤",
              text: "Full profile personalization — bio, experience, portfolio",
            },
            {
              icon: "📄",
              text: "Custom templates — mirror your best writing style",
            },
            {
              icon: "📋",
              text: "Full history — access all past proposals & cover letters",
            },
            {
              icon: "⚡",
              text: "Priority AI quality — richer and more detailed output",
            },
            { icon: "🚀", text: "Early access to new features" },
          ].map((f, i) => (
            <li
              key={i}
              className="flex items-center gap-3 text-sm text-gray-700"
            >
              <span>{f.icon}</span>
              {f.text}
            </li>
          ))}
        </ul>
      </div>

      {/* Price */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 text-center">
        <p className="text-indigo-600 text-sm font-medium mb-1">
          Monthly subscription
        </p>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-4xl font-bold text-gray-900">${PRICE}</span>
          <span className="text-gray-400 text-sm">/month</span>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          {" "}
          · Payment via PayPal or Wish Money
        </p>
      </div>

      {/* How it works */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <h3 className="font-semibold text-gray-900 mb-4">How it works</h3>
        <div className="space-y-4">
          {[
            {
              step: "1",
              text: "Click the button below to message us on WhatsApp",
            },
            { step: "2", text: "We send you the PayPal payment details" },
            { step: "3", text: `You send $${PRICE} via PayPal` },
            { step: "4", text: "We activate your Pro plan within a few hours" },
          ].map((item) => (
            <div key={item.step} className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {item.step}
              </div>
              <p className="text-sm text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Account info */}
      <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4">
        <p className="text-xs font-medium text-gray-500 mb-1">
          Upgrading account
        </p>
        <p className="text-sm font-medium text-gray-900">{user?.name}</p>
        <p className="text-sm text-gray-500">{user?.email}</p>
      </div>

      {/* WhatsApp button */}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-medium py-4 rounded-xl transition text-sm"
      >
        <span>💬</span>
        Contact us on WhatsApp to upgrade
      </a>

      <p className="text-center text-xs text-gray-400">
        We typically respond within a few hours. Your plan will be activated
        after payment confirmation.
      </p>

      <div className="text-center">
        <Link
          to="/pricing"
          className="text-sm text-gray-400 hover:text-gray-600"
        >
          ← Back to pricing
        </Link>
      </div>
    </div>
  );
}
