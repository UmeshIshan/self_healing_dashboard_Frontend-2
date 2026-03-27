//  Describes the three types of messages the backend can push over WebSocket
export type LogMessage =
  | { type: 'log'; line: string }
  | { type: 'status'; status: 'running' | 'completed' | 'failed' }

//request to execute the test cases
export type RunnerExecuteRequest = {
  testName: string;
  script: string;
  baseUrl?: string;
  browser?: 'chrome' | 'firefox';
  headless?: boolean;
};

export type RunnerExecuteResponse = {
  runId: string;
  liveViewUrl?: string;
};


// The details of a single test run shown in the Recent Runs table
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
