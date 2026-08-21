# Autonomous-Self-Healing-Software-System-using-Al-Driven-Patch-Synthesis

**Autonomous-Self-Healing-Software-System-using-Al-Driven-Patch-Synthesis** is a prototype UI for an autonomous, self-healing software platform. It monitors runtime faults, synthesizes AI-driven candidate patches, validates them through rigorous testing pipelines (build, test suites, mutation testing), evaluates safety via an integrated trust engine, and executes recovery actions (automated Pull Requests, manual review alerts, or rejections).

---

## Key Features

* **Pipeline Dashboard:** High-level system metrics, active healing statuses, and live activity stream.
* **Fault Monitoring:** Comprehensive fault list with detailed diagnostic views, including stack traces and AI root-cause analysis.
* **Patch Synthesis & Review:** Candidate patch browser, side-by-side code diffs, and multi-stage validation results (build/tests/mutation).
* **Trust Engine:** Explainable AI scoring engine displaying confidence scores, safety thresholds, and rule-based decision rationales.
* **Autonomous PR Hub:** Automated pull request generator and tracker for validated recovery actions.
* **Adaptive UI:** Fully responsive layout with desktop sidebar and mobile-friendly slide-in navigation.
* **Server-Rendered Architecture:** Next.js App Router setup backed by a modular mock data and API layer.

---

## Tech Stack

* **Framework:** [Next.js](https://nextjs.org/) (App Router)
* **Library:** [React](https://react.dev/) 18+
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Icons:** [Lucide React](https://lucide.dev/)

---

## Project Structure

```text
src/
├── app/                  # Next.js App Router pages and routes
│   ├── dashboard/        # Main monitoring overview & pipeline visualization
│   ├── faults/           # Fault detection & diagnosis views
│   ├── patches/          # Patch generation & diff views
│   ├── pull-requests/    # Autonomous recovery action tracking
│   ├── settings/         # Engine & pipeline configuration
│   ├── trust-engine/     # Confidence scoring & safety breakdown
│   ├── globals.css       # Global stylesheet & Tailwind directives
│   ├── layout.tsx        # Root layout wrapper
│   └── page.tsx          # Landing / redirect route
├── components/           # Reusable UI components
│   ├── common/           # Shared atoms/molecules (badges, buttons, cards)
│   └── layout/           # Sidebar, header, navigation drawers
├── data/                 # Realistic mock datasets
│   └── mockData.ts
├── lib/                  # Utility functions & simulated API handlers
│   ├── api.ts
│   └── utils.ts
└── types/                # Core TypeScript interfaces & domain models
    └── index.ts
