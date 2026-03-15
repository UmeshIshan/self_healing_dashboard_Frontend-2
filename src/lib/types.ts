export type RunEnv = 'UAT' | 'STAGING' | 'PROD-LIKE';

// ----------------------------
// Realtime log stream messages
// ----------------------------
export type LogMessage =
  | { type: 'log'; line: string }
  | { type: 'status'; status: 'running' | 'completed' | 'failed' }
  | { type: 'progress'; progress: number };

// -------------------------------------------------
// Ad-hoc (user-scripted) test case execution (IDE)
// -------------------------------------------------
export type RunnerExecuteRequest = {
  testName: string;
  script: string;
  // Optional hints (you can ignore these in backend if you want)
  baseUrl?: string;
  browser?: 'chrome' | 'firefox';
  headless?: boolean;
};

export type RunnerExecuteResponse = {
  runId: string;
  liveViewUrl?: string;
};

// -------------------------------------------------
// Dashboard / Statistics
// -------------------------------------------------
export type RecentRun = {
  runId: string;
  runNumber?: number;
  testName: string;
  status: 'RUNNING' | 'PASSED' | 'FAILED';
  startedAt?: string;
  endedAt?: string;
  durationMs?: number;
  healedCount?: number;
  nonHealedCount?: number;
};

export type DashboardStatsResponse = {
  totalRuns: number;
  passRate: number; // 0-100
  healingRate: number; // 0-100
  avgExecutionTimeSec: number;

  passedRuns: number;
  failedRuns: number;

  healed: number;
  nonHealed: number;

  recentRuns: RecentRun[];
};
