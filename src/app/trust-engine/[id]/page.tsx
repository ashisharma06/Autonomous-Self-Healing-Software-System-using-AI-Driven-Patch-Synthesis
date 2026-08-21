import Link from "next/link";
import { ArrowLeft, GitPullRequest } from "lucide-react";
import { getTrustAnalysis, getPatch } from "@/lib/api";

export default async function TrustEngineDetailPage({ params }: { params: { id: string } }) {
  const trust = await getTrustAnalysis(params.id);
  const patch = await getPatch(params.id);

  if (!trust) {
    return <div className="text-red-600">Trust analysis not available for patch {params.id}</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link href={`/patches/${params.id}`} className="hover:text-slate-800 flex items-center gap-1"><ArrowLeft className="w-4 h-4" />Back to Patch #{params.id}</Link>
        <span>/</span>
        <span className="text-slate-900 font-medium">Trust Analysis</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Trust Engine</h1>
          <p className="text-sm text-slate-500 mt-1">Measures how reliable the generated patch is.</p>
        </div>

        <Link href="/pull-requests" className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-sm font-medium transition-colors shadow-sm"><GitPullRequest className="w-4 h-4" />Create Pull Request</Link>
      </div>

      <div className="p-8 bg-white rounded-lg border border-slate-200 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full bg-emerald-50 border-4 border-emerald-500 flex flex-col items-center justify-center text-emerald-700">
            <span className="text-3xl font-black leading-none">{trust.overallScore}</span>
            <span className="text-[10px] uppercase font-bold tracking-wider mt-0.5 text-emerald-600">/ 100</span>
          </div>
          <h2 className="text-lg font-bold text-slate-900 mt-3">{trust.trustLevel}</h2>
          <p className="text-xs text-slate-500 max-w-md mt-1">{trust.explanation}</p>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold text-slate-900">Decision</h3>
          <p className="text-sm text-slate-700 mt-1">{trust.decision.recommendation} — Risk: {trust.decision.riskLevel}</p>
          <ul className="list-disc list-inside text-sm text-slate-600 mt-2">
            {trust.decision.reasons.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>

        {patch && (
          <div className="mt-6">
            <h3 className="font-semibold text-slate-900">Patch Preview</h3>
            <pre className="text-xs bg-slate-50 p-3 rounded mt-2 overflow-auto">{patch.codeDiff.map(l => l.content).join('\n')}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
