export type Severity = "Critical" | "High" | "Medium" | "Low";

export type FaultStatus =
  | "Patch Ready"
  | "Analyzing"
  | "Repaired"
  | "Manual Review"
  | "Detected";

export type RiskLevel = "Low" | "Medium" | "High";

export type PRStatus = "Open" | "Review" | "Merged" | "Closed";

export interface Fault {
  id: string;
  name: string;
  type: string;
  location: string;
  filePath: string;
  lineNumber: number;
  severity: Severity;
  status: FaultStatus;
  detectedAt: string;
  stackTrace: string;
  localizationConfidence: number; // e.g. 92 (meaning 92%)
  aiAnalysis: string;
}

export interface ValidationResult {
  buildSuccessful: boolean;
  testsPassed: number;
  totalTests: number;
  noRegression: boolean;
  sandboxValidation: boolean;
  details?: string[];
}

export interface MutationResult {
  mutantsGenerated: number;
  mutantsKilled: number;
  mutantsSurvived: number;
  mutationScore: number; // percentage, e.g. 90.8
}

export interface TrustBreakdownCategory {
  name: string;
  score: number;
  maxScore: number;
}

export interface TrustAnalysis {
  patchId: string;
  overallScore: number; // e.g. 94 out of 100
  trustLevel: "High Trust" | "Moderate Trust" | "Low Trust";
  breakdown: TrustBreakdownCategory[];
  explanation: string;
  riskLevel: RiskLevel;
  decision: RiskDecision;
}

export interface RiskDecision {
  recommendation: "AUTOMATED PULL REQUEST" | "MANUAL REVIEW REQUIRED" | "REJECTED";
  riskLevel: RiskLevel;
  reasons: string[];
}

export interface CodeDiffLine {
  type: "context" | "added" | "removed";
  content: string;
  oldLineNumber?: number;
  newLineNumber?: number;
}

export interface CandidatePatch {
  id: string;
  faultId: string;
  name: string;
  isRecommended: boolean;
  testPassRate: number; // percentage, e.g. 100
  mutationScore: number; // percentage, e.g. 90.8
  trustScore: number; // 0-100, e.g. 94
  riskLevel: RiskLevel;
  status: "Candidate" | "Validated" | "Under Review" | "Rejected";
  codeDiff: CodeDiffLine[];
  validation: ValidationResult;
  mutationTesting: MutationResult;
}

export interface PullRequest {
  id: string;
  prNumber: number;
  faultId: string;
  faultType: string;
  title: string;
  trustScore: number;
  riskLevel: RiskLevel;
  status: PRStatus;
  createdAt: string;
  branch: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: "patch_generated" | "validation_passed" | "manual_review" | "pr_created" | "pr_merged";
}

export interface SystemSettings {
  repositoryName: string;
  branch: string;
  autoPrCreation: boolean;
  autoMerge: boolean;
  thresholds: {
    highTrustMin: number;
    manualReviewMin: number;
    manualReviewMax: number;
    rejectBelow: number;
  };
}

export interface DashboardStats {
  faultsDetected: number;
  patchesGenerated: number;
  successfullyRepaired: number;
  manualReview: number;
}
