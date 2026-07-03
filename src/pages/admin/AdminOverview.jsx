import { useEffect, useState } from "react";
import { getStats } from "../../api/admin.api";
import Loader from "../../components/ui/Loader";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from "recharts";

export default function AdminOverview() {
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getStats()
      .then((res) => { if (!cancelled) setStats(res.data); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  if (loading) return <Loader />;

  const statCards = [
    { label: "Total users",       value: stats.total_users       },
    { label: "Pro users",         value: stats.pro_users         },
    { label: "Free users",        value: stats.free_users        },
    { label: "New this month",    value: stats.new_users_month   },
    { label: "Total generations", value: stats.total_generations },
    { label: "Today",             value: stats.today_generations },
    { label: "Proposals",         value: stats.proposals         },
    { label: "Cover letters",     value: stats.cover_letters     },
  ];

  const chartData = stats.generations_per_day.map((g) => {
    const u = stats.new_users_per_day.find((u) => u.date === g.date);
    return {
      date:        g.date.slice(5),
      generations: g.count,
      users:       u?.count ?? 0,
    };
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
        <p className="text-gray-500 text-sm mt-1">Platform statistics and usage.</p>
      </div>

      {/* Stat cards — 2 cols mobile, 4 cols desktop */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {statCards.map((s) => (
          <div key={s.label} className="bg-white border border-gray-200 rounded-2xl p-4 md:p-5">
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wide leading-tight">
              {s.label}
            </p>
            <p className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Chart */}
      {chartData.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-2xl p-4 md:p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">
            Last 30 days — Generations & New Users
          </h2>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10 }}
                interval="preserveStartEnd"
              />
              <YAxis tick={{ fontSize: 10 }} width={30} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line
                type="monotone"
                dataKey="generations"
                stroke="#6366f1"
                strokeWidth={2}
                dot={false}
                name="Generations"
              />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#10b981"
                strokeWidth={2}
                dot={false}
                name="New Users"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}