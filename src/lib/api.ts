import {
  Fault,
  CandidatePatch,
  TrustAnalysis,
  PullRequest,
  ActivityItem,
  SystemSettings,
  DashboardStats,
} from "@/types";
import {
  mockFaults,
  mockPatches,
  mockTrustAnalyses,
  mockPullRequests,
  mockActivityItems,
  mockSettings,
  mockDashboardStats,
} from "@/data/mockData";

/**
 * AutoPatch AI API / Service Layer
 *
 * This layer abstracts all data fetching operations.
 * Currently backed by realistic mock data, this can be seamlessly
 * replaced with backend REST/GraphQL API endpoints without touching UI code.
 */

// Helper to simulate realistic async latency if needed, or immediate resolution
const simulateAsync = <T>(data: T, delayMs: number = 0): Promise<T> => {
  if (delayMs === 0) return Promise.resolve(data);
  return new Promise((resolve) => setTimeout(() => resolve(data), delayMs));
};

/**
 * Fetch all detected faults with optional filtering
 */
export async function getFaults(): Promise<Fault[]> {
  return simulateAsync(mockFaults);
}

/**
 * Fetch a single fault by ID
 */
export async function getFault(id: string | number): Promise<Fault | null> {
  const fault = mockFaults.find((f) => String(f.id) === String(id)) || null;
  return simulateAsync(fault);
}

/**
 * Fetch candidate patches for a given fault or all patches
 */
export async function getPatches(
  faultId?: string | number
): Promise<CandidatePatch[]> {
  if (!faultId) {
    return simulateAsync(mockPatches);
  }
  const patches = mockPatches.filter(
    (p) => String(p.faultId) === String(faultId)
  );
  return simulateAsync(patches);
}

/**
 * Fetch a specific candidate patch by its ID
 */
export async function getPatch(
  id: string | number
): Promise<CandidatePatch | null> {
  const patch = mockPatches.find((p) => String(p.id) === String(id)) || null;
  return simulateAsync(patch);
}

/**
 * Fetch trust engine analysis for a specific patch
 */
export async function getTrustAnalysis(
  patchId: string | number
): Promise<TrustAnalysis | null> {
  const analysis = mockTrustAnalyses[String(patchId)] || null;
  return simulateAsync(analysis);
}

/**
 * Fetch all autonomous pull requests
 */
export async function getPullRequests(): Promise<PullRequest[]> {
  return simulateAsync(mockPullRequests);
}

/**
 * Fetch system preferences and trust thresholds
 */
export async function getSettings(): Promise<SystemSettings> {
  return simulateAsync(mockSettings);
}

/**
 * Fetch dashboard overview metrics
 */
export async function getDashboardStats(): Promise<DashboardStats> {
  return simulateAsync(mockDashboardStats);
}

/**
 * Fetch recent autonomous repair activity log
 */
export async function getActivityFeed(): Promise<ActivityItem[]> {
  return simulateAsync(mockActivityItems);
}
