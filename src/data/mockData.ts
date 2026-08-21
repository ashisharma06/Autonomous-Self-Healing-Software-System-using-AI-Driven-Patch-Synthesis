import {
  Fault,
  CandidatePatch,
  TrustAnalysis,
  PullRequest,
  ActivityItem,
  SystemSettings,
  DashboardStats,
} from "@/types";

export const mockDashboardStats: DashboardStats = {
  faultsDetected: 24,
  patchesGenerated: 18,
  successfullyRepaired: 11,
  manualReview: 4,
};

export const mockFaults: Fault[] = [
  {
    id: "1024",
    name: "Fault #1024",
    type: "NullPointerException",
    location: "PaymentService.java:87",
    filePath: "src/main/java/com/ecommerce/service/PaymentService.java",
    lineNumber: 87,
    severity: "Critical",
    status: "Patch Ready",
    detectedAt: "19 Aug 2026, 16:42",
    stackTrace: `java.lang.NullPointerException: Cannot invoke "com.ecommerce.model.PaymentMethod.process()" because "paymentMethod" is null
\tat com.ecommerce.service.PaymentService.process(PaymentService.java:87)
\tat com.ecommerce.controller.PaymentController.pay(PaymentController.java:42)
\tat com.ecommerce.service.OrderService.create(OrderService.java:102)
\tat org.springframework.web.servlet.FrameworkServlet.service(FrameworkServlet.java:883)`,
    localizationConfidence: 92,
    aiAnalysis:
      "The variable paymentMethod may be null before process() is called. When a customer checkout is triggered with an unselected alternative payment method, the provider resolver returns a null reference.",
  },
  {
    id: "1023",
    name: "Fault #1023",
    type: "Database Timeout",
    location: "DatabaseService.java:42",
    filePath: "src/main/java/com/ecommerce/db/DatabaseService.java",
    lineNumber: 42,
    severity: "Medium",
    status: "Analyzing",
    detectedAt: "19 Aug 2026, 15:30",
    stackTrace: `org.springframework.dao.QueryTimeoutException: HikariCP connection pool exhausted after 30000ms
\tat com.ecommerce.db.DatabaseService.getConnection(DatabaseService.java:42)
\tat com.ecommerce.repository.ProductRepository.findAll(ProductRepository.java:89)`,
    localizationConfidence: 78,
    aiAnalysis:
      "Connection pool connection leak suspected in batch fetch query lacking try-with-resources statement.",
  },
  {
    id: "1022",
    name: "Fault #1022",
    type: "Assertion Error",
    location: "OrderService.java:71",
    filePath: "src/main/java/com/ecommerce/service/OrderService.java",
    lineNumber: 71,
    severity: "High",
    status: "Repaired",
    detectedAt: "19 Aug 2026, 14:15",
    stackTrace: `java.lang.AssertionError: Expected total discount to not exceed order subtotal
\tat com.ecommerce.service.OrderService.calculateFinalTotal(OrderService.java:71)
\tat com.ecommerce.service.OrderServiceTest.testCouponCalculation(OrderServiceTest.java:154)`,
    localizationConfidence: 95,
    aiAnalysis:
      "Coupon discount deduction allowed negative total balance due to missing minimum boundary check Math.max(0, subtotal - discount).",
  },
  {
    id: "1021",
    name: "Fault #1021",
    type: "IndexOutOfBoundsException",
    location: "InventoryService.java:115",
    filePath: "src/main/java/com/ecommerce/service/InventoryService.java",
    lineNumber: 115,
    severity: "Medium",
    status: "Manual Review",
    detectedAt: "19 Aug 2026, 11:20",
    stackTrace: `java.lang.IndexOutOfBoundsException: Index 5 out of bounds for length 5
\tat java.base/jdk.internal.util.Preconditions.outOfBounds(Preconditions.java:64)
\tat com.ecommerce.service.InventoryService.reserveStock(InventoryService.java:115)`,
    localizationConfidence: 84,
    aiAnalysis:
      "Off-by-one loop condition in batch inventory decrement logic.",
  },
  {
    id: "1020",
    name: "Fault #1020",
    type: "ConcurrentModificationException",
    location: "CartService.java:54",
    filePath: "src/main/java/com/ecommerce/service/CartService.java",
    lineNumber: 54,
    severity: "Low",
    status: "Repaired",
    detectedAt: "18 Aug 2026, 22:10",
    stackTrace: `java.util.ConcurrentModificationException
\tat java.base/java.util.ArrayList$Itr.checkForComodification(ArrayList.java:1013)
\tat com.ecommerce.service.CartService.cleanExpiredItems(CartService.java:54)`,
    localizationConfidence: 98,
    aiAnalysis:
      "Item removal during collection iteration without Iterator.remove() or removeIf().",
  },
];

export const mockPatches: CandidatePatch[] = [
  {
    id: "1",
    faultId: "1024",
    name: "Candidate Patch 1",
    isRecommended: false,
    testPassRate: 100,
    mutationScore: 58.0,
    trustScore: 72,
    riskLevel: "Medium",
    status: "Candidate",
    codeDiff: [
      { type: "context", content: " public TransactionResult process(PaymentMethod paymentMethod) {" },
      { type: "removed", content: "-    return paymentMethod.process();", oldLineNumber: 87 },
      { type: "added", content: "+    return Optional.ofNullable(paymentMethod).map(PaymentMethod::process).orElse(TransactionResult.failed());", newLineNumber: 87 },
      { type: "context", content: " }" },
    ],
    validation: {
      buildSuccessful: true,
      testsPassed: 124,
      totalTests: 124,
      noRegression: true,
      sandboxValidation: true,
    },
    mutationTesting: {
      mutantsGenerated: 120,
      mutantsKilled: 70,
      mutantsSurvived: 50,
      mutationScore: 58.0,
    },
  },
  {
    id: "2",
    faultId: "1024",
    name: "Candidate Patch 2",
    isRecommended: true,
    testPassRate: 100,
    mutationScore: 90.8,
    trustScore: 94,
    riskLevel: "Low",
    status: "Validated",
    codeDiff: [
      { type: "context", content: " public TransactionResult process(PaymentMethod paymentMethod) {" },
      { type: "removed", content: "-    paymentMethod.process();", oldLineNumber: 87 },
      { type: "added", content: "+    if (paymentMethod != null) {", newLineNumber: 87 },
      { type: "added", content: "+        return paymentMethod.process();", newLineNumber: 88 },
      { type: "added", content: "+    }", newLineNumber: 89 },
      { type: "added", content: "+    log.warn(\"Payment method is null for checkout transaction\");", newLineNumber: 90 },
      { type: "added", content: "+    return TransactionResult.aborted(\"MISSING_PAYMENT_METHOD\");", newLineNumber: 91 },
      { type: "context", content: " }" },
    ],
    validation: {
      buildSuccessful: true,
      testsPassed: 124,
      totalTests: 124,
      noRegression: true,
      sandboxValidation: true,
      details: [
        "Build compilation verified on JDK 21 (0 errors, 0 warnings)",
        "124/124 regression test suite passed",
        "Deterministic reproduction harness confirmed NullPointerException resolved",
        "Sandbox execution executed with memory profile normal",
      ],
    },
    mutationTesting: {
      mutantsGenerated: 120,
      mutantsKilled: 109,
      mutantsSurvived: 11,
      mutationScore: 90.8,
    },
  },
  {
    id: "3",
    faultId: "1024",
    name: "Candidate Patch 3",
    isRecommended: false,
    testPassRate: 87,
    mutationScore: 34.5,
    trustScore: 48,
    riskLevel: "High",
    status: "Rejected",
    codeDiff: [
      { type: "context", content: " public TransactionResult process(PaymentMethod paymentMethod) {" },
      { type: "removed", content: "-    return paymentMethod.process();", oldLineNumber: 87 },
      { type: "added", content: "+    try {", newLineNumber: 87 },
      { type: "added", content: "+        return paymentMethod.process();", newLineNumber: 88 },
      { type: "added", content: "+    } catch (Exception e) {", newLineNumber: 89 },
      { type: "added", content: "+        return null;", newLineNumber: 90 },
      { type: "added", content: "+    }", newLineNumber: 91 },
      { type: "context", content: " }" },
    ],
    validation: {
      buildSuccessful: true,
      testsPassed: 108,
      totalTests: 124,
      noRegression: false,
      sandboxValidation: false,
      details: [
        "16 regression tests failed due to silent null returns violating downstream contracts",
      ],
    },
    mutationTesting: {
      mutantsGenerated: 120,
      mutantsKilled: 41,
      mutantsSurvived: 79,
      mutationScore: 34.5,
    },
  },
];

export const mockTrustAnalyses: Record<string, TrustAnalysis> = {
  "2": {
    patchId: "2",
    overallScore: 94,
    trustLevel: "High Trust",
    breakdown: [
      { name: "Test Results", score: 30, maxScore: 30 },
      { name: "Mutation Testing", score: 27, maxScore: 30 },
      { name: "Fault Reproduction", score: 20, maxScore: 20 },
      { name: "Build Validation", score: 10, maxScore: 10 },
      { name: "Patch Quality", score: 7, maxScore: 10 },
    ],
    explanation:
      "All functional tests passed and the test suite detected most injected mutations. The patch also resolves the original fault without introducing build failures.",
    riskLevel: "Low",
    decision: {
      recommendation: "AUTOMATED PULL REQUEST",
      riskLevel: "Low",
      reasons: [
        "All functional & regression tests passed (124/124)",
        "Mutation testing score is high (90.8% mutants killed)",
        "Clean build compilation without warnings",
        "Deterministic fault reproduction confirmed resolved",
        "No performance or memory regression detected",
      ],
    },
  },
  "1": {
    patchId: "1",
    overallScore: 72,
    trustLevel: "Moderate Trust",
    breakdown: [
      { name: "Test Results", score: 30, maxScore: 30 },
      { name: "Mutation Testing", score: 17, maxScore: 30 },
      { name: "Fault Reproduction", score: 15, maxScore: 20 },
      { name: "Build Validation", score: 10, maxScore: 10 },
      { name: "Patch Quality", score: 0, maxScore: 10 },
    ],
    explanation:
      "Patch resolves fault and tests pass, but mutation score is moderate (58%), indicating weaker test suite mutant coverage for optional chaining.",
    riskLevel: "Medium",
    decision: {
      recommendation: "MANUAL REVIEW REQUIRED",
      riskLevel: "Medium",
      reasons: [
        "Functional tests passed but mutation coverage is moderate (58%)",
        "Requires developer sign-off for optional wrapping style",
      ],
    },
  },
  "3": {
    patchId: "3",
    overallScore: 48,
    trustLevel: "Low Trust",
    breakdown: [
      { name: "Test Results", score: 15, maxScore: 30 },
      { name: "Mutation Testing", score: 10, maxScore: 30 },
      { name: "Fault Reproduction", score: 10, maxScore: 20 },
      { name: "Build Validation", score: 10, maxScore: 10 },
      { name: "Patch Quality", score: 3, maxScore: 10 },
    ],
    explanation:
      "Catch-all exception block masks root cause and causes 16 downstream contract test regressions.",
    riskLevel: "High",
    decision: {
      recommendation: "REJECTED",
      riskLevel: "High",
      reasons: [
        "16 regression test failures",
        "Anti-pattern detected: silent exception swallow",
        "Low mutation score (34.5%)",
      ],
    },
  },
};

export const mockPullRequests: PullRequest[] = [
  {
    id: "18",
    prNumber: 18,
    faultId: "1024",
    faultType: "NullPointerException",
    title: "fix(payment): add null-safety guard in PaymentService.process()",
    trustScore: 94,
    riskLevel: "Low",
    status: "Open",
    createdAt: "19 Aug 2026, 16:48",
    branch: "autopatch/fix-fault-1024-payment-npe",
  },
  {
    id: "17",
    prNumber: 17,
    faultId: "1023",
    faultType: "Database Timeout",
    title: "fix(db): wrap product query cursor in try-with-resources",
    trustScore: 82,
    riskLevel: "Medium",
    status: "Review",
    createdAt: "19 Aug 2026, 15:45",
    branch: "autopatch/fix-fault-1023-db-timeout",
  },
  {
    id: "16",
    prNumber: 16,
    faultId: "1022",
    faultType: "Assertion Error",
    title: "fix(order): enforce non-negative constraint on coupon discount total",
    trustScore: 91,
    riskLevel: "Low",
    status: "Merged",
    createdAt: "19 Aug 2026, 14:32",
    branch: "autopatch/fix-fault-1022-discount-assertion",
  },
];

export const mockActivityItems: ActivityItem[] = [
  {
    id: "act-1",
    title: "Patch #18 generated",
    description: "Synthesized null-guard patch for Fault #1024 in PaymentService.java",
    timestamp: "2m ago",
    type: "patch_generated",
  },
  {
    id: "act-2",
    title: "Patch #17 passed validation",
    description: "124/124 regression test suite passed in isolated sandbox",
    timestamp: "15m ago",
    type: "validation_passed",
  },
  {
    id: "act-3",
    title: "Patch #16 sent for manual review",
    description: "Trust score 72/100 flagged for engineer verification",
    timestamp: "1h ago",
    type: "manual_review",
  },
  {
    id: "act-4",
    title: "Pull Request #15 created",
    description: "Merged autonomously following 94/100 High Trust decision",
    timestamp: "3h ago",
    type: "pr_merged",
  },
];

export const mockSettings: SystemSettings = {
  repositoryName: "demo-ecommerce",
  branch: "main",
  autoPrCreation: true,
  autoMerge: false,
  thresholds: {
    highTrustMin: 85,
    manualReviewMin: 60,
    manualReviewMax: 84,
    rejectBelow: 60,
  },
};
