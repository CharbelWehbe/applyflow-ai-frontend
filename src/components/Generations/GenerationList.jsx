import GenerationCard from "./GenerationCard";

export default function GenerationList({
  generations = [],
  copied,
  onCopy,
  mode,
}) {
  const isCoverLetter = mode === "cover_letter";
  if (!generations.length) return null;

  return (
    <div className="space-y-4 mt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          {isCoverLetter ? "Your cover letters" : "Your proposals"}
        </h2>
        <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
          {generations.length} generated
        </span>
      </div>
      {generations.map((p, i) => (
        <GenerationCard
          key={i}
          text={p}
          index={i}
          copied={copied}
          onCopy={onCopy}
          label={isCoverLetter ? "Cover Letter" : "Proposal"}
        />
      ))}
    </div>
  );
}
