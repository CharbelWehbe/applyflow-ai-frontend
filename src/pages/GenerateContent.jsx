import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Link } from "react-router-dom";
import { useGenerations } from "../hooks/useGenerations";
import GenerationForm from "../components/Generations/GenerationForm";
import GenerationList from "../components/Generations/GenerationList";

export default function GenerateContent() {
  const { user } = useAuth();
  const { generations, loading, error, generate } = useGenerations();
  const [copied, setCopied] = useState(null);
  const [mode, setMode] = useState("proposal");
  const isPro = user?.is_pro;

  const copyText = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleGenerate = (data) => {
    generate({ ...data, mode });
  };

  const limits = {
    proposal: isPro ? "Unlimited" : "2/day",
    cover_letter: isPro ? "Unlimited" : "1/day",
  };

  const counts = {
    proposal: isPro ? "3 proposals" : "1 proposal",
    cover_letter: isPro ? "3 cover letters" : "1 cover letter",
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Generate</h2>
          <p className="text-gray-500 text-sm mt-1">
            {isPro
              ? "Pro: Personalized using your profile, templates, and tone."
              : "Free: Upgrade to Pro for personalized results and unlimited generations."}
          </p>
        </div>
        <span
          className={`text-xs font-medium px-3 py-1 rounded-full border shrink-0 ${
            isPro
              ? "bg-indigo-50 text-indigo-600 border-indigo-100"
              : "bg-gray-100 text-gray-500 border-gray-200"
          }`}
        >
          {isPro ? "⭐ Pro" : "Free"}
        </span>
      </div>

      {/* Mode Toggle */}
      <div className="bg-white border border-gray-200 rounded-2xl p-1.5 flex gap-1">
        {[
          {
            value: "proposal",
            label: "📋 Proposal",
            desc: "For freelance jobs",
          },
          {
            value: "cover_letter",
            label: "📝 Cover Letter",
            desc: "For job applications",
          },
        ].map((m) => (
          <button
            key={m.value}
            onClick={() => setMode(m.value)}
            className={`flex-1 flex flex-col items-center py-3 px-4 rounded-xl text-sm font-medium transition ${
              mode === m.value
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            <span>{m.label}</span>
            <span
              className={`text-xs mt-0.5 ${
                mode === m.value ? "text-indigo-200" : "text-gray-400"
              }`}
            >
              {limits[m.value]} · {counts[m.value]}
            </span>
          </button>
        ))}
      </div>

      {/* Form */}
      <GenerationForm
        onGenerate={handleGenerate}
        loading={loading}
        mode={mode}
        isPro={isPro}
      />

      {/* Upgrade banner for free users */}
      {!isPro && (
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-3 flex items-center justify-between">
          <p className="text-sm text-indigo-700">
            ⚡ Pro: unlimited generations + 3 personalized results using your
            profile
          </p>
          <Link
            to="/upgrade"
            className="text-xs font-medium text-indigo-600 hover:text-indigo-800 whitespace-nowrap ml-4 shrink-0"
          >
            Upgrade →
          </Link>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      {/* Results */}
      <GenerationList
        generations={generations}
        copied={copied}
        onCopy={copyText}
        mode={mode}
      />
    </div>
  );
}
