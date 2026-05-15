import { useEffect, useState } from "react";
import { useGenerations } from "../hooks/useGenerations";
import { formatDate, truncate } from "../utils/helpers";
import { parseMarkdown } from "../utils/formatText";
import Loader from "../components/ui/Loader";
import DOMPurify from "dompurify";

export default function History() {
  const { history, loading, fetchHistory } = useGenerations();
  const [expanded, setExpanded] = useState(null);
  const [copied, setCopied] = useState(null);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const toggleExpand = (id) => {
    setExpanded((prev) => (prev === id ? null : id));
  };

  const copyText = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const parseOutputs = (generated_text) => {
    try {
      // If already an array
      if (Array.isArray(generated_text)) {
        return generated_text.map((item) =>
          typeof item === "string" ? item : JSON.stringify(item),
        );
      }

      // If it's a JSON string
      const parsed = JSON.parse(generated_text);

      if (Array.isArray(parsed)) {
        return parsed.map((item) =>
          typeof item === "string" ? item : JSON.stringify(item),
        );
      }

      // If it's a single value
      return [typeof parsed === "string" ? parsed : JSON.stringify(parsed)];
    } catch {
      // If JSON.parse fails, treat as plain string
      return [typeof generated_text === "string" ? generated_text : ""];
    }
  };

  // Detect mode from the item
  const getMode = (item) => item.mode ?? "proposal";

  const getLabel = (mode) =>
    mode === "cover_letter" ? "Cover Letter" : "Proposal";

  const getModeIcon = (mode) => (mode === "cover_letter" ? "📝" : "📋");

  const getModeColor = (mode) =>
    mode === "cover_letter"
      ? "bg-purple-50 text-purple-600 border-purple-100"
      : "bg-indigo-50 text-indigo-600 border-indigo-100";

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Generation history</h2>
        <p className="text-gray-500 text-sm mt-1">
          Your last 20 generated proposals and cover letters.
        </p>
      </div>

      {loading && <Loader />}

      {!loading && history.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">📭</p>
          <p className="text-sm">
            No history yet. Generate your first proposal or cover letter!
          </p>
        </div>
      )}

      <div className="space-y-3">
        {history.map((item) => {
          const outputs = parseOutputs(item.generated_text);
          const isOpen = expanded === item.id;
          const mode = getMode(item);
          const label = getLabel(mode);
          const icon = getModeIcon(mode);
          const color = getModeColor(mode);

          return (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden"
            >
              {/* Header — clickable to expand */}
              <button
                onClick={() => toggleExpand(item.id)}
                className="w-full flex items-start justify-between gap-4 px-5 py-4 hover:bg-gray-50 transition text-left"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm">{icon}</span>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full border ${color}`}
                    >
                      {label}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-gray-900">
                    {truncate(item.job_description, 80)}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {formatDate(item.created_at)}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full border ${color}`}
                  >
                    {outputs.length}{" "}
                    {outputs.length === 1
                      ? label.toLowerCase()
                      : label.toLowerCase() + "s"}
                  </span>
                  <span className="text-gray-400 text-sm">
                    {isOpen ? "▲" : "▼"}
                  </span>
                </div>
              </button>

              {/* Expanded outputs */}
              {isOpen && (
                <div className="border-t border-gray-100 divide-y divide-gray-100">
                  {outputs.map((text, i) => (
                    <div key={i} className="px-5 py-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-6 h-6 text-white rounded-lg flex items-center justify-center text-xs font-bold ${
                              mode === "cover_letter"
                                ? "bg-purple-600"
                                : "bg-indigo-600"
                            }`}
                          >
                            {i + 1}
                          </div>
                          <span className="text-sm font-medium text-gray-700">
                            {label} {i + 1}
                          </span>
                          {/* Style label for Pro multi-output */}
                          {outputs.length === 3 && (
                            <span className="text-xs text-gray-400">
                              {mode === "cover_letter"
                                ? [
                                    "— The Achiever",
                                    "— The Culture Fit",
                                    "— The Value Driver",
                                  ][i]
                                : [
                                    "— The Expert",
                                    "— The Partner",
                                    "— The Closer",
                                  ][i]}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => copyText(text, `${item.id}-${i}`)}
                          className={`text-xs px-3 py-1.5 rounded-lg border transition ${
                            copied === `${item.id}-${i}`
                              ? "bg-green-50 text-green-700 border-green-200"
                              : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                          }`}
                        >
                          {copied === `${item.id}-${i}` ? "✓ Copied!" : "Copy"}
                        </button>
                      </div>
                      <div
                        className="text-sm text-gray-700 leading-relaxed"
                        // dangerouslySetInnerHTML={{ __html: parseMarkdown(text) }}
                        dangerouslySetInnerHTML={{
                          __html: DOMPurify.sanitize(parseMarkdown(text)),
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
