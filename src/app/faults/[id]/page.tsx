import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { getFault, getPatches } from "@/lib/api";

export default async function FaultDetailPage({ params }: { params: { id: string } }) {
  const fault = await getFault(params.id);
  const patches = await getPatches(params.id);

  if (!fault) {
    return <div className="text-red-600">Fault not found</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link href="/faults" className="hover:text-slate-800 flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" />
          Back to Faults
        </Link>
        <span>/</span>
        <span className="text-slate-900 font-medium">Fault #{fault.id}</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{fault.name}</h1>
            <span className="px-2.5 py-1 rounded text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">{fault.status}</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">{fault.type} in {fault.location}</p>
        </div>

        <Link href="/patches" className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-sm font-medium transition-colors shadow-sm">
          <Sparkles className="w-4 h-4" />
          View Candidate Patches ({patches.length})
        </Link>
      </div>

      <div className="p-6 bg-white rounded-lg border border-slate-200 text-sm text-slate-600">
        <h3 className="font-semibold text-slate-900 mb-2">Stack trace</h3>
        <pre className="text-xs bg-slate-50 p-3 rounded overflow-auto">{fault.stackTrace}</pre>

        <h3 className="font-semibold text-slate-900 mt-4">AI Analysis</h3>
        <p className="text-sm text-slate-700 mt-1">{fault.aiAnalysis}</p>

        <div className="mt-4 text-sm text-slate-600">
          <div>Localization confidence: <strong>{fault.localizationConfidence}%</strong></div>
        </div>
      </div>
    </div>
  );
}
