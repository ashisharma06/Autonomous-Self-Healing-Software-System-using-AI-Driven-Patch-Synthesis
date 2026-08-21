import { Sliders, Shield, GitBranch, Bot } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Settings
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          System preferences, repository configuration, and trust thresholds.
        </p>
      </div>

      <div className="space-y-6">
        {/* Repository Settings */}
        <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
            <GitBranch className="w-4 h-4 text-indigo-600" />
            <h2 className="text-base font-semibold text-slate-900">
              Repository Configuration
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <label className="block font-medium text-slate-700 mb-1">
                Repository Name
              </label>
              <input
                type="text"
                defaultValue="demo-ecommerce"
                readOnly
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-slate-800 font-mono text-sm"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-700 mb-1">
                Active Branch
              </label>
              <input
                type="text"
                defaultValue="main"
                readOnly
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-slate-800 font-mono text-sm"
              />
            </div>
          </div>
        </div>

        {/* Automation Settings */}
        <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
            <Bot className="w-4 h-4 text-indigo-600" />
            <h2 className="text-base font-semibold text-slate-900">
              Autonomous Actions
            </h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm text-slate-800">
                  Automatic Pull Request Creation
                </p>
                <p className="text-xs text-slate-500">
                  Create PRs autonomously when trust score exceeds High Trust threshold
                </p>
              </div>
              <div className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-indigo-600 transition-colors">
                <span className="translate-x-5 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out"></span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <div>
                <p className="font-medium text-sm text-slate-800">
                  Automatic Merge
                </p>
                <p className="text-xs text-slate-500">
                  Autonomously merge PRs into main branch after CI green check
                </p>
              </div>
              <div className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-slate-300 transition-colors">
                <span className="translate-x-0 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out"></span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Thresholds */}
        <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
            <Shield className="w-4 h-4 text-indigo-600" />
            <h2 className="text-base font-semibold text-slate-900">
              Trust Score Thresholds
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="p-4 rounded-md bg-emerald-50/50 border border-emerald-200">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide">
                High Trust
              </span>
              <p className="text-xl font-bold text-emerald-700 mt-1">85+</p>
              <p className="text-xs text-emerald-600 mt-0.5">
                Automated PR creation
              </p>
            </div>

            <div className="p-4 rounded-md bg-amber-50/50 border border-amber-200">
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wide">
                Manual Review
              </span>
              <p className="text-xl font-bold text-amber-700 mt-1">60 – 84</p>
              <p className="text-xs text-amber-600 mt-0.5">
                Requires engineer sign-off
              </p>
            </div>

            <div className="p-4 rounded-md bg-rose-50/50 border border-rose-200">
              <span className="text-xs font-bold text-rose-800 uppercase tracking-wide">
                Reject
              </span>
              <p className="text-xl font-bold text-rose-700 mt-1">&lt; 60</p>
              <p className="text-xs text-rose-600 mt-0.5">
                Discard candidate patch
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
