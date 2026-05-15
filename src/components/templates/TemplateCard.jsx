export default function TemplateCard({ template, onDelete }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-medium text-gray-900 text-sm">{template.name}</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {new Date(template.created_at).toLocaleDateString()}
          </p>
        </div>
        <button
          onClick={() => onDelete(template.id)}
          className="text-xs text-red-500 hover:text-red-700 border border-red-100 px-2 py-1 rounded-lg hover:bg-red-50 transition"
        >
          Delete
        </button>
      </div>
      <p className="text-sm text-gray-600 line-clamp-3">{template.content}</p>
    </div>
  );
}
