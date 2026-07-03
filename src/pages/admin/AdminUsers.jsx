import { useEffect, useState } from "react";
import {
  getUsers, deleteUser,
  upgradeUser, extendUser, downgradeUser
} from "../../api/admin.api";
import Loader from "../../components/ui/Loader";

export default function AdminUsers() {
  const [users, setUsers]     = useState([]);
  const [meta, setMeta]       = useState(null);
  const [page, setPage]       = useState(1);
  const [search, setSearch]   = useState("");
  const [loading, setLoading] = useState(true);
  const [acting, setActing]   = useState(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      try {
        const res = await getUsers(page, search);
        if (!cancelled) {
          setUsers(res.data.data);
          setMeta(res.data);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [page, search]);

  const handleAction = async (action, id) => {
    if (action === "delete" && !confirm("Delete this user permanently?")) return;
    setActing(id + action);
    try {
      if (action === "delete")    await deleteUser(id);
      if (action === "upgrade")   await upgradeUser(id);
      if (action === "extend")    await extendUser(id);
      if (action === "downgrade") await downgradeUser(id);
      const res = await getUsers(page, search);
      setUsers(res.data.data);
      setMeta(res.data);
    } catch (e) {
      alert(e.response?.data?.message || "Action failed.");
    } finally {
      setActing(null);
    }
  };

  const formatDate = (d) => d ? new Date(d).toLocaleDateString() : "—";

  return (
    <div className="space-y-4 max-w-6xl mx-auto">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Users</h1>
          <p className="text-gray-500 text-sm mt-1">{meta?.total ?? 0} total users</p>
        </div>
        <input
          type="text"
          placeholder="Search name or email..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="px-4 py-2 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-red-400 w-full sm:w-64"
        />
      </div>

      {loading ? <Loader /> : (
        <>
          {/* ─── DESKTOP TABLE ─── */}
          <div className="hidden md:block bg-white border border-gray-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left px-4 py-3 text-gray-500 font-medium">User</th>
                    <th className="text-left px-4 py-3 text-gray-500 font-medium">Plan</th>
                    <th className="text-left px-4 py-3 text-gray-500 font-medium">Expires</th>
                    <th className="text-left px-4 py-3 text-gray-500 font-medium">Generations</th>
                    <th className="text-left px-4 py-3 text-gray-500 font-medium">Joined</th>
                    <th className="text-left px-4 py-3 text-gray-500 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-400">{user.email}</p>
                        {user.role === "admin" && (
                          <span className="text-xs bg-red-50 text-red-600 border border-red-100 px-1.5 py-0.5 rounded-md">
                            admin
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-medium px-2 py-1 rounded-full border ${
                          user.plan === "pro"
                            ? "bg-indigo-50 text-indigo-600 border-indigo-100"
                            : "bg-gray-100 text-gray-500 border-gray-200"
                        }`}>
                          {user.plan}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{formatDate(user.plan_expires_at)}</td>
                      <td className="px-4 py-3 text-gray-700 font-medium">{user.generations_count}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{formatDate(user.created_at)}</td>
                      <td className="px-4 py-3">
                        <ActionButtons user={user} acting={acting} onAction={handleAction} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination meta={meta} page={page} setPage={setPage} />
          </div>

          {/* ─── MOBILE CARDS ─── */}
          <div className="md:hidden space-y-3">
            {users.map((user) => (
              <div key={user.id} className="bg-white border border-gray-200 rounded-2xl p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900 truncate">{user.name}</p>
                    <p className="text-xs text-gray-400 truncate">{user.email}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {user.role === "admin" && (
                      <span className="text-xs bg-red-50 text-red-600 border border-red-100 px-1.5 py-0.5 rounded-md">
                        admin
                      </span>
                    )}
                    <span className={`text-xs font-medium px-2 py-1 rounded-full border ${
                      user.plan === "pro"
                        ? "bg-indigo-50 text-indigo-600 border-indigo-100"
                        : "bg-gray-100 text-gray-500 border-gray-200"
                    }`}>
                      {user.plan}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <p className="text-gray-400">Expires</p>
                    <p className="text-gray-700 font-medium">{formatDate(user.plan_expires_at)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Generations</p>
                    <p className="text-gray-700 font-medium">{user.generations_count}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Joined</p>
                    <p className="text-gray-700 font-medium">{formatDate(user.created_at)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap pt-1 border-t border-gray-100">
                  <ActionButtons user={user} acting={acting} onAction={handleAction} />
                </div>
              </div>
            ))}
            <Pagination meta={meta} page={page} setPage={setPage} />
          </div>
        </>
      )}
    </div>
  );
}

function ActionButtons({ user, acting, onAction }) {
  return (
    <>
      {user.plan === "free" ? (
        <button
          onClick={() => onAction("upgrade", user.id)}
          disabled={acting === user.id + "upgrade"}
          className="mr-2 text-xs px-2 py-1 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-lg hover:bg-indigo-100 transition disabled:opacity-50"
        >
          Upgrade
        </button>
      ) : (
        <>
          <button
            onClick={() => onAction("extend", user.id)}
            disabled={acting === user.id + "extend"}
            className="mr-2 text-xs px-2 py-1 bg-green-50 text-green-600 border border-green-100 rounded-lg hover:bg-green-100 transition disabled:opacity-50"
          >
            Extend
          </button>
          <button
            onClick={() => onAction("downgrade", user.id)}
            disabled={acting === user.id + "downgrade"}
            className="mr-2 text-xs px-2 py-1 bg-amber-50 text-amber-600 border border-amber-100 rounded-lg hover:bg-amber-100 transition disabled:opacity-50"
          >
            Downgrade
          </button>
        </>
      )}
      {user.role !== "admin" && (
        <button
          onClick={() => onAction("delete", user.id)}
          disabled={acting === user.id + "delete"}
          className="text-xs px-2 py-1 bg-red-50 text-red-600 border border-red-100 rounded-lg hover:bg-red-100 transition disabled:opacity-50"
        >
          Delete
        </button>
      )}
    </>
  );
}

function Pagination({ meta, page, setPage }) {
  if (!meta || meta.last_page <= 1) return null;
  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
      <p className="text-xs text-gray-400">Page {meta.current_page} of {meta.last_page}</p>
      <div className="flex gap-2">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="text-xs px-3 py-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition"
        >
          Previous
        </button>
        <button
          onClick={() => setPage((p) => Math.min(meta.last_page, p + 1))}
          disabled={page === meta.last_page}
          className="text-xs px-3 py-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}