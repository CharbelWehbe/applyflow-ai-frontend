import { useEffect, useState } from "react";
import api from "../api/axios";
import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";
import Button from "../components/ui/Button";

export default function Profile() {
  const [form, setForm] = useState({
    title: "",
    bio: "",
    years_experience: "",
    hourly_rate: "",
    tone: "professional",
    portfolio_links: [],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [link, setLink] = useState("");

  useEffect(() => {
    api
      .get("/profile")
      .then((res) => {
        const p = res.data.profile;

        // Safely parse portfolio_links whether it's a string, array, or null
        let portfolioLinks = [];
        if (Array.isArray(p.portfolio_links)) {
          portfolioLinks = p.portfolio_links;
        } else if (typeof p.portfolio_links === "string") {
          try {
            portfolioLinks = JSON.parse(p.portfolio_links);
          } catch {
            portfolioLinks = [];
          }
        }

        setForm({
          title: p.title || "",
          bio: p.bio || "",
          years_experience: p.years_experience || 0,
          hourly_rate: p.hourly_rate || "",
          tone: p.tone || "professional",
          portfolio_links: portfolioLinks,
        });
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    setSuccess(false);
    try {
      await api.post("/profile", form);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      setError("Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

  const addLink = () => {
    if (link.trim()) {
      setForm({
        ...form,
        portfolio_links: [...form.portfolio_links, link.trim()],
      });
      setLink("");
    }
  };

  const removeLink = (i) => {
    setForm({
      ...form,
      portfolio_links: form.portfolio_links.filter((_, idx) => idx !== i),
    });
  };

  if (loading)
    return (
      <div className="animate-spin h-6 w-6 border-b-2 border-indigo-600 rounded-full mx-auto mt-10" />
    );

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">My profile</h2>
        <p className="text-gray-500 text-sm mt-1">
          This info is used to personalize your proposals and cover letters.
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
        <Input
          label="Professional title"
          placeholder="e.g. Full Stack Developer"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <Textarea
          label="Bio"
          placeholder="Brief summary of your expertise..."
          rows={3}
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
        />
        <div className="grid grid-cols-2 gap-4">
          {/* <Input label="Years of experience" type="number" placeholder="3" min={0} max={6}  value={form.years_experience} onChange={(e) => setForm({ ...form, years_experience: e.target.value })} /> */}
          <Input
            label="Years of experience"
            type="number"
            min={0}
            max={6}
            placeholder="0"
            value={form.years_experience}
            onChange={(e) => {
              const val = Math.min(
                6,
                Math.max(0, parseInt(e.target.value) || 0),
              );
              setForm({ ...form, years_experience: val });
            }}
          />
          <Input
            label="Hourly rate"
            placeholder="$50/hr"
            value={form.hourly_rate}
            onChange={(e) => setForm({ ...form, hourly_rate: e.target.value })}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">
            Default tone
          </label>
          <select
            value={form.tone}
            onChange={(e) => setForm({ ...form, tone: e.target.value })}
            className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="professional">Professional</option>
            <option value="friendly">Friendly</option>
            <option value="confident">Confident</option>
            <option value="sales">Sales-driven</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">
            Portfolio links
          </label>
          <div className="flex gap-2">
            <input
              className="flex-1 px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="https://github.com/..."
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
            <Button variant="secondary" onClick={addLink}>
              Add
            </Button>
          </div>
          {form.portfolio_links.map((l, i) => (
            <div
              key={i}
              className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm"
            >
              <a
                href={l}
                target="_blank"
                rel="noreferrer"
                className="text-indigo-600 truncate hover:underline"
              >
                {l}
              </a>
              <button
                onClick={() => removeLink(i)}
                className="text-red-400 hover:text-red-600 ml-2 text-xs"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}
        {success && (
          <p className="text-sm text-green-600">Profile saved successfully!</p>
        )}

        <Button onClick={handleSave} loading={saving}>
          Save profile
        </Button>
      </div>
    </div>
  );
}
