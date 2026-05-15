import { useState } from "react";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";

export default function GenerationForm({ onGenerate, loading, mode }) {
  const [job, setJob] = useState("");
  const [skills, setSkills] = useState("");
  const [tone, setTone] = useState("professional");
  const [error, setError] = useState(null);

  const isCoverLetter = mode === "cover_letter";

  const handleSubmit = () => {
    if (!job.trim() || !skills.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    setError(null);
    onGenerate({ job_description: job, skills, tone });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
      <Textarea
        label={isCoverLetter ? "Job posting" : "Job description"}
        placeholder={
          isCoverLetter
            ? "Paste the full job posting here..."
            : "Paste the full job description here..."
        }
        rows={6}
        value={job}
        onChange={(e) => setJob(e.target.value)}
      />
      <Input
        label={isCoverLetter ? "Your background & skills" : "Your skills"}
        placeholder={
          isCoverLetter
            ? "e.g. 3 years React experience, built SaaS products, led teams of 5..."
            : "e.g. React, Node.js, Laravel, UI/UX design"
        }
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
      />
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">Tone</label>
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="professional">Professional</option>
          <option value="friendly">Friendly</option>
          <option value="confident">Confident</option>
          <option value="sales">Sales-driven</option>
        </select>
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <Button onClick={handleSubmit} loading={loading} className="w-full">
        {loading
          ? "Generating..."
          : isCoverLetter
            ? "✨ Generate cover letter"
            : "✨ Generate proposals"}
      </Button>
    </div>
  );
}
