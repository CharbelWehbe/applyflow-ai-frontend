import { useEffect, useState, useCallback } from "react";
import {
  getTemplates,
  createTemplate,
  deleteTemplate,
} from "../api/template.api";
import TemplateCard from "../components/templates/TemplateCard";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";

export default function Templates() {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", content: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const res = await getTemplates();
        if (!cancelled) setTemplates(res.data);
      } catch {
        if (!cancelled) setError("Failed to load templates.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  const refetch = useCallback(async () => {
    try {
      const res = await getTemplates();
      setTemplates(res.data);
    } catch {
      setError("Failed to load templates.");
    }
  }, []);

  const handleCreate = async () => {
    if (!form.name || !form.content) {
      setError("Fill all fields.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await createTemplate(form);
      setForm({ name: "", content: "" });
      await refetch();
    } catch {
      setError("Failed to save template.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTemplate(id);
      setTemplates((prev) => prev.filter((t) => t.id !== id));
    } catch {
      setError("Failed to delete.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[300px]">
        <div className="animate-spin h-6 w-6 border-b-2 border-indigo-600 rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Templates</h2>
        <p className="text-gray-500 text-sm mt-1">
          Save your best proposal and cover letter styles for reuse.
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
        <h3 className="font-medium text-gray-900">Add new template</h3>
        <Input
          label="Template name"
          placeholder="e.g. Strong hook opener"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <Textarea
          label="Template content"
          placeholder="Write your reusable proposal or cover letter style here..."
          rows={4}
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <Button onClick={handleCreate} loading={saving}>
          Save template
        </Button>
      </div>

      {/* {loading && <Loader />} */}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {templates.map((t) => (
          <TemplateCard key={t.id} template={t} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}
