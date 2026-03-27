import React, { useEffect, useMemo, useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import {
  CheckCircle2,
  Activity,
  Wand2,
  Clock
} from 'lucide-react';
import { motion } from 'framer-motion';
import { fetchDashboardStats } from '../lib/runApi';
import type { DashboardStatsResponse, RecentRun } from '../lib/types';

const PIE_COLORS = ['#10b981', '#ef4444'];
const BAR_COLORS = ['#8b5cf6', '#94a3b8'];

function formatDuration(ms?: number) {
  if (!ms || ms <= 0) return '-';
  const totalSec = Math.round(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  if (m <= 0) return `${s}s`;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

function formatDate(iso?: string) {
  if (!iso) return '-';
  const d = new Date(iso);
  return d.toLocaleString();
}

const MetricCard = ({ title, value, subtext, icon: Icon, color }: any) => (
  <Card className="flex items-center p-6 h-full">
    <div className={`p-4 rounded-full ${color} bg-opacity-10 mr-4`}>
      <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
    </div>
    <div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      <p className="text-xs text-slate-400 mt-1">{subtext}</p>
    </div>
  </Card>
);

function statusBadge(status: RecentRun['status']) {
  if (status === 'PASSED') return <Badge variant="success">PASSED</Badge>;
  if (status === 'FAILED') return <Badge variant="error">FAILED</Badge>;
  return <Badge variant="warning">RUNNING</Badge>;
}

export function StatisticsPage() {
  const [data, setData] = useState<DashboardStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetchDashboardStats();
        if (!alive) return;
        setData(res);
      } catch (e: any) {
        if (!alive) return;
        setError(e?.message || 'Failed to load dashboard stats');
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  // These calculations only re-run when new data arrives, not on every render
  const pieData = useMemo(() => {
    return [
      { name: 'Passed', value: data?.passedRuns ?? 0 },
      { name: 'Failed', value: data?.failedRuns ?? 0 }
    ];
  }, [data]);

  const barData = useMemo(() => {
    return [
      {
        name: 'Healing',
        healed: data?.healed ?? 0,
        nonHealed: data?.nonHealed ?? 0
      }
    ];
  }, [data]);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500">Your test execution history and healing metrics</p>
        </div>
        <button
          className="text-sm text-slate-500 hover:text-slate-900"
          onClick={() => window.location.reload()}
          title="Refresh"
        >
          Refresh
        </button>
      </div>

      {error ? (
        <Card className="border-red-200 bg-red-50">
          <div className="text-red-700 font-medium">{error}</div>
          <div className="text-red-600 text-sm mt-1">
            Make sure the backend is running and you are logged in.
          </div>
        </Card>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-fr">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <MetricCard
            title="Total Runs"
            value={loading ? '—' : String(data?.totalRuns ?? 0)}
            subtext="All time (this user)"
            icon={Activity}
            color="bg-purple-500"
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <MetricCard
            title="Pass Rate"
            value={loading? '—': `${(data?.passRate ?? 0).toFixed(2)}%`}
            subtext="Passed runs / total runs"
            icon={CheckCircle2}
            color="bg-emerald-500"
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <MetricCard
            title="Healing Rate"
            value={loading? '—': `${(data?.healingRate ?? 0).toFixed(2)}%`}
            subtext="Healed / (Healed + Non-Healed)"
            icon={Wand2}
            color="bg-indigo-500"
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <MetricCard
            title="Avg Execution Time"
            value={loading? '—': `${(data?.avgExecutionTimeSec ?? 0).toFixed(2)}s`}
            subtext="Average of completed runs"
            icon={Clock}
            color="bg-blue-500"
          />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="h-[360px] flex flex-col">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Pass vs Fail</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={105}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={PIE_COLORS[index % PIE_COLORS.length]}
                      strokeWidth={0}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Legend verticalAlign="middle" align="right" layout="vertical" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="h-[360px] flex flex-col">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Healing vs Non-Healed</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} allowDecimals={false} />
                <Tooltip
                  cursor={{ fill: '#f1f5f9' }}
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Legend iconType="circle" />
                <Bar dataKey="healed" name="Healed" fill={BAR_COLORS[0]} radius={[6, 6, 0, 0]} barSize={56} />
                <Bar dataKey="nonHealed" name="Non-Healed" fill={BAR_COLORS[1]} radius={[6, 6, 0, 0]} barSize={56} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card noPadding className="overflow-hidden">
        <div className="p-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Recent Runs</h3>
            <p className="text-sm text-slate-500">Last 10 runs for this user</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-t border-b border-slate-200">
              <tr className="text-left text-slate-600">
                <th className="px-6 py-3 font-medium">Run ID</th>
                <th className="px-6 py-3 font-medium">Test Name</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Started</th>
                <th className="px-6 py-3 font-medium">Duration</th>
                <th className="px-6 py-3 font-medium">Healed</th>
                <th className="px-6 py-3 font-medium">Non-Healed</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td className="px-6 py-5 text-slate-500" colSpan={7}>
                    Loading…
                  </td>
                </tr>
              ) : (data?.recentRuns?.length ?? 0) === 0 ? (
                <tr>
                  <td className="px-6 py-5 text-slate-500" colSpan={7}>
                    No runs yet. Execute a test from the Test Execution tab.
                  </td>
                </tr>
              ) : (
                data!.recentRuns.map((r) => (
                  <tr key={r.runId} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="px-6 py-4 font-semibold text-slate-700" title={r.runId}>{r.runNumber ?? '-'}</td>
                    <td className="px-6 py-4 text-slate-900">{r.testName}</td>
                    <td className="px-6 py-4">{statusBadge(r.status)}</td>
                    <td className="px-6 py-4 text-slate-600">{formatDate(r.startedAt)}</td>
                    <td className="px-6 py-4 text-slate-600">{formatDuration(r.durationMs)}</td>
                    <td className="px-6 py-4 text-slate-600">{r.healedCount ?? 0}</td>
                    <td className="px-6 py-4 text-slate-600">{r.nonHealedCount ?? 0}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
