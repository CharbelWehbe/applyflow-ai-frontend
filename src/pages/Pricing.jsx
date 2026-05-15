import { useAuth } from "../hooks/useAuth";
import { Link } from "react-router-dom";

const freeFeatures = [
  { text: "2 proposals per day", included: true },
  { text: "1 cover letter per day", included: true },
  { text: "1 result per generation", included: true },
  { text: "Powerful AI writing", included: true },
  { text: "3 results per generation", included: false },
  { text: "Unlimited daily generations", included: false },
  { text: "Profile personalization", included: false },
  { text: "Proposal & cover letter history", included: false },
  { text: "Custom templates", included: false },
  { text: "3 proposal styles per job", included: false },
  { text: "3 cover letter angles", included: false },
  { text: "Custom tone settings", included: false },
  { text: "Early access to new features", included: false },
];

const proFeatures = [
  {
    icon: "✨",
    title: "Unlimited generations",
    desc: "Generate proposals and cover letters as many times as you want, every day. No daily caps, no waiting.",
  },
  {
    icon: "🎯",
    title: "3 results per generation",
    desc: "Get 3 completely different versions every time — Expert, Partner, and Closer angles — so you always have the best option.",
  },
  {
    icon: "👤",
    title: "Full profile personalization",
    desc: "Your bio, title, years of experience, hourly rate, and portfolio links are woven into every proposal for maximum credibility.",
  },
  {
    icon: "📄",
    title: "Custom templates",
    desc: "Save your best-performing proposal styles as templates. The AI mirrors your proven writing voice every time.",
  },
  {
    icon: "📋",
    title: "Proposal & cover letter history",
    desc: "Every generation is saved. Go back, review, copy, and reuse your best work anytime.",
  },
  {
    icon: "📝",
    title: "Cover letter mode",
    desc: "Switch between freelance proposals and job application cover letters in one click. Perfect for any opportunity.",
  },
  {
    icon: "🎨",
    title: "Custom tone settings",
    desc: "Choose from Professional, Friendly, Confident, or Sales-driven tone — set your default in your profile.",
  },
  {
    icon: "⚡",
    title: "Priority AI quality",
    desc: "Pro users get higher token limits and richer prompts that produce longer, more detailed, and more persuasive results.",
  },
  {
    icon: "🚀",
    title: "Early access to new features",
    desc: "Be the first to try new AI models, new generation modes, and new tools as we build them.",
  },
];

const comparisons = [
  { feature: "Proposals per day", free: "2", pro: "Unlimited" },
  { feature: "Cover letters per day", free: "1", pro: "Unlimited" },
  { feature: "Results per generation", free: "1", pro: "3" },
  { feature: "Profile personalization", free: "✕", pro: "✓" },
  { feature: "Custom templates", free: "✕", pro: "Unlimited" },
  { feature: "History", free: "✕", pro: "✓" },
  { feature: "Custom tone", free: "✕", pro: "✓" },
  { feature: "AI quality", free: "Standard", pro: "Priority" },
  { feature: "New features", free: "✕", pro: "First" },
];

export default function Pricing() {
  const { user } = useAuth();
  // const isPro    = user?.plan === "pro";
  const isPro = user?.is_pro;

  return (
    <div className="max-w-4xl mx-auto space-y-10 py-4">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-xs font-medium bg-indigo-50 text-indigo-600 border border-indigo-100 px-3 py-1 rounded-full">
          Simple, transparent pricing
        </span>
        <h2 className="text-3xl font-bold text-gray-900">
          Win more jobs with Pro
        </h2>
        <p className="text-gray-500 text-sm max-w-md mx-auto">
          Free gets you started. Pro gets you hired. Unlock unlimited
          generations, 3 personalized results per click, and AI that knows who
          you are.
        </p>
      </div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Free */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col">
          <div className="mb-6">
            <span className="text-xs font-medium bg-gray-100 text-gray-500 px-3 py-1 rounded-full">
              {!isPro ? "Your current plan" : "Free"}
            </span>
            <h3 className="text-xl font-bold text-gray-900 mt-3">Free</h3>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-bold text-gray-900">$0</span>
              <span className="text-gray-400 text-sm">/month</span>
            </div>
            <p className="text-gray-500 text-sm mt-2">
              Try ApplyFlow-AI and see the quality for yourself.
            </p>
          </div>

          <ul className="space-y-2.5 flex-1 mb-6">
            {freeFeatures.map((f, i) => (
              <li key={i} className="flex items-center gap-3 text-sm">
                <span
                  className={`text-sm font-bold ${f.included ? "text-green-500" : "text-gray-300"}`}
                >
                  {f.included ? "✓" : "✕"}
                </span>
                <span
                  className={f.included ? "text-gray-700" : "text-gray-400"}
                >
                  {f.text}
                </span>
              </li>
            ))}
          </ul>

          <div className="bg-gray-50 text-gray-400 text-sm text-center py-3 rounded-xl">
            {!isPro ? "Your current plan" : "Free plan"}
          </div>
        </div>

        {/* Pro */}
        <div className="bg-white border-2 border-indigo-500 rounded-2xl p-6 flex flex-col relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <span className="text-xs font-semibold bg-indigo-600 text-white px-4 py-1.5 rounded-full shadow-sm">
              ⭐ Most popular
            </span>
          </div>

          <div className="mb-6 mt-2">
            <span className="text-xs font-medium bg-indigo-50 text-indigo-600 border border-indigo-100 px-3 py-1 rounded-full">
              {isPro ? "Your current plan" : "Recommended"}
            </span>
            <h3 className="text-xl font-bold text-gray-900 mt-3">Pro</h3>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-bold text-gray-900">$5</span>
              <span className="text-gray-400 text-sm">/month</span>
            </div>
            <p className="text-gray-500 text-sm mt-2">
              Everything you need to consistently win jobs and land interviews.
            </p>
          </div>

          <ul className="space-y-3 flex-1 mb-6">
            {proFeatures.map((f, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-lg mt-0.5 shrink-0">{f.icon}</span>
                <div>
                  <p className="text-sm font-medium text-gray-900">{f.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {isPro ? (
            <div className="bg-green-50 border border-green-200 text-green-700 text-sm text-center py-3 rounded-xl font-medium">
              ✓ You are on Pro
            </div>
          ) : (
            <div className="space-y-3">
              <Link
                to="/upgrade"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-3.5 rounded-xl text-center transition block"
              >
                Upgrade to Pro — $5/mo
              </Link>
              <p className="text-center text-xs text-gray-400">
                Payment via PayPal or Whish Money · Activated within 24h
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Full comparison</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-3 text-gray-500 font-medium">
                  Feature
                </th>
                <th className="text-center px-6 py-3 text-gray-500 font-medium">
                  Free
                </th>
                <th className="text-center px-6 py-3 text-indigo-600 font-semibold">
                  Pro
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((row, i) => (
                <tr
                  key={i}
                  className={`border-b border-gray-50 ${i % 2 === 0 ? "bg-gray-50/50" : ""}`}
                >
                  <td className="px-6 py-3 text-gray-700">{row.feature}</td>
                  <td className="px-6 py-3 text-center text-gray-400">
                    {row.free}
                  </td>
                  <td className="px-6 py-3 text-center font-medium text-indigo-600">
                    {row.pro}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Social proof / value statement */}
      {!isPro && (
        <div className="bg-indigo-600 rounded-2xl p-6 text-center text-white">
          <p className="text-lg font-semibold mb-1">
            One job won pays for months of Pro
          </p>
          <p className="text-indigo-200 text-sm mb-5">
            At $5/month, ApplyFlow-AI Pro costs less than a coffee. If it helps
            you win even one extra job, it pays for itself 100x over.
          </p>
          <Link
            to="/upgrade"
            className="inline-flex items-center gap-2 bg-white text-indigo-600 text-sm font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition"
          >
            ⚡ Get Pro for $5/month
          </Link>
        </div>
      )}

      {/* FAQ */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
        <h3 className="font-semibold text-gray-900">
          Frequently asked questions
        </h3>
        {[
          {
            q: "How do I upgrade?",
            a: "Click 'Upgrade to Pro' and contact us on WhatsApp. We'll send you the PayPal details, and your plan will be activated within 24 hours after payment.",
          },
          {
            q: "How long until my plan is activated?",
            a: "Usually within a few hours, always within 24 hours after payment confirmation.",
          },
          // {
          //   q: "What payment methods do you accept?",
          //   a: "We currently accept PayPal. More payment options are coming soon.",
          // },
          {
            q: "What's the difference between a proposal and a cover letter?",
            a: "Proposals are for freelance platforms (winning contracts). Cover letters are for job applications (landing interviews). Pro unlocks both with unlimited generations.",
          },
          {
            q: "How does profile personalization work?",
            a: "Fill in your profile (bio, title, experience, portfolio links) and the AI automatically uses that information to make every proposal and cover letter sound like it was written by you.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="border-b border-gray-100 pb-4 last:border-0 last:pb-0"
          >
            <p className="text-sm font-medium text-gray-900">{item.q}</p>
            <p className="text-sm text-gray-500 mt-1 leading-relaxed">
              {item.a}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
