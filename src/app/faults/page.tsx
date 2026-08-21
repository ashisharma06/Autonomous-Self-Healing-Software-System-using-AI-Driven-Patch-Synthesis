import Link from "next/link";
import { Bug, Search, Filter, ChevronRight } from "lucide-react";
import { getFaults } from "@/lib/api";

export default async function FaultsPage() {
  const faults = await getFaults();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Faults</h1>
          <p className="text-sm text-slate-500 mt-1">Detected application faults and their current repair status.</p>
        </div>
      </div>

      {/* Filter and Search Bar Placeholder */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search faults by ID, exception or file..." disabled className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-md text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500" />
        </div>
        <div className="flex gap-2">
          <select disabled className="px-3 py-2 bg-white border border-slate-200 rounded-md text-sm text-slate-700"><option>All Severities</option></select>
          <select disabled className="px-3 py-2 bg-white border border-slate-200 rounded-md text-sm text-slate-700"><option>All Statuses</option></select>
        </div>
      </div>

      {/* Faults Table */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500 font-medium border-b border-slate-200">
              <th className="py-3 px-4">ID</th>
              <th className="py-3 px-4">Fault</th>
              <th className="py-3 px-4">Location</th>
              <th className="py-3 px-4">Severity</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Detected</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {faults.map((f) => (
              <tr key={f.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-3 px-4 font-semibold text-slate-900">#{f.id}</td>
                <td className="py-3 px-4 font-medium">{f.type}</td>
                <td className="py-3 px-4 font-mono text-xs text-slate-600">{f.location}</td>
                <td className="py-3 px-4"><span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200">{f.severity}</span></td>
                <td className="py-3 px-4"><span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">{f.status}</span></td>
                <td className="py-3 px-4 text-xs text-slate-500">{f.detectedAt}</td>
                <td className="py-3 px-4 text-right"><Link href={`/faults/${f.id}`} className="text-xs font-medium text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-0.5">View Details <ChevronRight className="w-3.5 h-3.5" /></Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
