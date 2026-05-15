import { parseMarkdown } from "../../utils/formatText";
import DOMPurify from "dompurify";

export default function GenerationCard({
  text,
  index,
  copied,
  onCopy,
  label = "Proposal",
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-indigo-600 text-white rounded-lg flex items-center justify-center text-xs font-bold">
            {index + 1}
          </div>
          <span className="font-medium text-sm text-gray-800">
            {label} {index + 1}
          </span>
          <span className="text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">
            Ready to send
          </span>
        </div>
        <button
          onClick={() => onCopy(text, index)}
          className={`text-xs px-3 py-1.5 rounded-lg border transition ${
            copied === index
              ? "bg-green-50 text-green-700 border-green-200"
              : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
          }`}
        >
          {copied === index ? "✓ Copied!" : "📋 Copy"}
        </button>
      </div>
      <div
        className="px-6 py-5 text-sm text-gray-700 leading-relaxed"
        // dangerouslySetInnerHTML={{ __html: parseMarkdown(text) }}
        dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(parseMarkdown(text)),
        }}
      />
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex justify-end">
        <button
          onClick={() => onCopy(text, index)}
          className="text-xs text-indigo-600 hover:text-indigo-800 font-medium"
        >
          Copy full {label.toLowerCase()} →
        </button>
      </div>
    </div>
  );
}
