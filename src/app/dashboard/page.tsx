import Link from "next/link";
import {
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  ChevronRight,
  Activity,
  ArrowUpRight,
} from "lucide-react";
import { StatCard } from "@/components/common/StatCard";
import { getDashboardStats, getActivityFeed, getPullRequests, getFaults } from "@/lib/api";

export default async function DashboardPage() {
  const [stats, activity, prs, faults] = await Promise.all([
    getDashboardStats(),
    getActivityFeed(),
    getPullRequests(),
    getFaults(),
  ]);

  const pipelineSteps = [
    { name: "Detection", status: "completed" },
    { name: "Localization", status: "completed" },
    { name: "Patch Generation", status: "active" },
    { name: "Validation", status: "pending" },
    { name: "Trust", status: "pending" },
    { name: "Decision", status: "pending" },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Dashboard
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Monitor faults and autonomous software recovery.
        </p>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Faults Detected"
          value={stats.faultsDetected}
          subtitle="Total crashes & exceptions"
          icon={<AlertTriangle className="w-4 h-4 text-rose-600" />}
          variant="danger"
        />
        <StatCard
          title="Patches Generated"
          value={stats.patchesGenerated}
          subtitle="AI synthesized candidates"
          icon={<Sparkles className="w-4 h-4 text-indigo-600" />}
          variant="brand"
        />
        <StatCard
          title="Successfully Repaired"
          value={stats.successfullyRepaired}
          subtitle="Passed validation & merged"
          icon={<CheckCircle2 className="w-4 h-4 text-emerald-600" />}
          variant="success"
        />
        <StatCard
          title="Manual Review"
          value={stats.manualReview}
          subtitle="Awaiting human approval"
          icon={<HelpCircle className="w-4 h-4 text-amber-600" />}
          variant="warning"
        />
      </div>

      {/* Grid: Recent Faults & Recent Repair Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Faults Section */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Recent Faults
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Recently detected runtime exceptions and assertions
              </p>
            </div>
            <Link
              href="/faults"
              className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              View all faults
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto mt-3">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs text-slate-400 font-medium border-b border-slate-100">
                  <th className="py-2.5 px-3">Fault</th>
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Location</th>
                  <th className="py-2.5 px-3">Severity</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {faults.slice(0, 6).map((f) => (
                  <tr key={f.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 font-semibold text-slate-900">#{f.id}</td>
                    <td className="py-3 px-3">{f.type}</td>
                    <td className="py-3 px-3 font-mono text-xs text-slate-600">{f.location}</td>
                    <td className="py-3 px-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200">{f.severity}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">{f.status}</span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <Link href={`/faults/${f.id}`} className="text-xs font-medium text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-0.5">Inspect <ChevronRight className="w-3 h-3" /></Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Repair Activity Section */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Recent Repair Activity
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Live autonomous repair log</p>
              </div>
              <Activity className="w-4 h-4 text-slate-400" />
            </div>

            <div className="mt-4 space-y-3.5 text-sm">
              {activity.map((act) => (
                <div key={act.id} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                  <div className="flex-1">
                    <p className="text-slate-800 font-medium">{act.title}</p>
                    <p className="text-xs text-slate-400">{act.description} • {act.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 mt-4">
            <Link
              href="/pull-requests"
              className="text-xs font-medium text-slate-600 hover:text-slate-900 flex items-center justify-between"
            >
              <span>View all pull requests</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            </Link>
          </div>
        </div>
      </div>

      {/* Self-Healing Pipeline Section */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-900">Self-Healing Pipeline</h2>
          <p className="text-xs text-slate-500 mt-0.5">End-to-end autonomous repair lifecycle stage progression</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          {pipelineSteps.map((step, idx) => (
            <div
              key={step.name}
              className={`p-3 rounded-md border text-center transition-all ${
                step.status === "completed"
                  ? "bg-emerald-50/60 border-emerald-200 text-emerald-900"
                  : step.status === "active"
                  ? "bg-indigo-50 border-indigo-300 text-indigo-900 font-semibold ring-1 ring-indigo-300"
                  : "bg-slate-50 border-slate-200 text-slate-500"
              }`}
            >
              <div className="text-[11px] font-medium text-slate-400 mb-0.5">Step 0{idx + 1}</div>
              <div className="text-xs font-medium">{step.name}</div>
              <div className="text-[10px] mt-1 capitalize text-slate-500">
                {step.status === "completed"
                  ? "✓ Done"
                  : step.status === "active"
                  ? "● Running"
                  : "Pending"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
