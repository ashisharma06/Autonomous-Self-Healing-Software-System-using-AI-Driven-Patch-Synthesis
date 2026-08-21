import Link from "next/link";
import { Sparkles } from "lucide-react";
import { getPatches } from "@/lib/api";

export default async function PatchesPage() {
  const patches = await getPatches();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Candidate Patches</h1>
        <p className="text-sm text-slate-500 mt-1">AI-generated solutions for detected faults.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {patches.map((p) => (
          <div key={p.id} className={`bg-white rounded-lg border ${p.isRecommended ? "border-2 border-indigo-500" : "border-slate-200"} p-5 shadow-sm space-y-4 relative`}>
            {p.isRecommended && <div className="absolute -top-3 right-4 bg-indigo-600 text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider">Recommended</div>}
            <div className="flex justify-between items-start">
              <h3 className="font-semibold text-slate-900">{p.name}</h3>
              <span className={`text-xs px-2 py-0.5 rounded ${p.riskLevel === "Low" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : p.riskLevel === "Medium" ? "bg-amber-50 text-amber-700 border border-amber-200" : "bg-rose-50 text-rose-700 border border-rose-200"}`}>{p.riskLevel} Risk</span>
            </div>
            <div className="text-sm space-y-1.5 text-slate-600">
              <p>Tests: <span className="font-medium text-slate-900">{p.testPassRate}%</span></p>
              <p>Mutation Score: <span className="font-medium text-slate-900">{p.mutationScore}%</span></p>
              <p>Trust Score: <span className="font-medium text-slate-900">{p.trustScore}/100</span></p>
            </div>
            <Link href={`/patches/${p.id}`} className={`${p.isRecommended ? "block text-center w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md" : "block text-center w-full py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md text-sm font-medium text-slate-700"} text-sm font-medium transition-colors`}>View Patch</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
