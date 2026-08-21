import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { getPatch, getTrustAnalysis } from "@/lib/api";

export default async function PatchDetailPage({ params }: { params: { id: string } }) {
  const patch = await getPatch(params.id);
  const trust = await getTrustAnalysis(params.id);

  if (!patch) {
    return <div className="text-red-600">Patch not found</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link href="/patches" className="hover:text-slate-800 flex items-center gap-1"><ArrowLeft className="w-4 h-4" />Back to Patches</Link>
        <span>/</span>
        <span className="text-slate-900 font-medium">Patch #{patch.id}</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{patch.name}</h1>
            {patch.isRecommended && <span className="px-2.5 py-1 rounded text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">Recommended Patch</span>}
          </div>
          <p className="text-sm text-slate-500 mt-1">{patch.codeDiff[0]?.content}</p>
        </div>

        <Link href={`/trust-engine/${patch.id}`} className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-sm font-medium transition-colors shadow-sm"><ShieldCheck className="w-4 h-4" />View Trust Analysis</Link>
      </div>

      <div className="p-6 bg-white rounded-lg border border-slate-200 text-sm text-slate-600">
        <h3 className="font-semibold text-slate-900 mb-2">Code Diff</h3>
        <div className="text-xs font-mono bg-slate-50 p-3 rounded space-y-1">
          {patch.codeDiff.map((line, idx) => (
            <div key={idx} className={`${line.type === 'added' ? 'text-emerald-700' : line.type === 'removed' ? 'text-rose-700' : 'text-slate-700'}`}>
              {line.content}
            </div>
          ))}
        </div>

        <h3 className="font-semibold text-slate-900 mt-4">Validation</h3>
        <div className="mt-2 text-sm text-slate-700">
          <div>Build successful: <strong>{patch.validation.buildSuccessful ? 'Yes' : 'No'}</strong></div>
          <div>Tests: <strong>{patch.validation.testsPassed}/{patch.validation.totalTests}</strong></div>
          <div>No regression: <strong>{patch.validation.noRegression ? 'Yes' : 'No'}</strong></div>
        </div>

        {trust && (
          <div className="mt-4">
            <h3 className="font-semibold text-slate-900">Trust Analysis</h3>
            <p className="text-sm text-slate-600 mt-1">Score: <strong>{trust.overallScore}/100</strong> — {trust.trustLevel}</p>
            <p className="text-sm text-slate-500 mt-2">{trust.explanation}</p>
          </div>
        )}
      </div>
    </div>
  );
}
