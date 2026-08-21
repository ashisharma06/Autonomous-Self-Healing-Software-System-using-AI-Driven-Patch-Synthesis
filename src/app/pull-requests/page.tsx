import Link from "next/link";
import { getPullRequests } from "@/lib/api";

export default async function PullRequestsPage() {
  const prs = await getPullRequests();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Pull Requests</h1>
        <p className="text-sm text-slate-500 mt-1">GitHub recovery actions created by the system.</p>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500 font-medium border-b border-slate-200">
              <th className="py-3 px-4">PR</th>
              <th className="py-3 px-4">Fault</th>
              <th className="py-3 px-4">Trust</th>
              <th className="py-3 px-4">Risk</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {prs.map((pr) => (
              <tr key={pr.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-3 px-4 font-semibold text-slate-900">#{pr.prNumber}</td>
                <td className="py-3 px-4 font-medium">{pr.faultType}</td>
                <td className="py-3 px-4 font-semibold text-emerald-600">{pr.trustScore}</td>
                <td className="py-3 px-4"><span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">{pr.riskLevel}</span></td>
                <td className="py-3 px-4"><span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">{pr.status}</span></td>
                <td className="py-3 px-4 text-right"><Link href="#" className="text-xs font-medium text-indigo-600 hover:text-indigo-800">View Details</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
