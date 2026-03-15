import { API_BASE_URL } from './config';
import type {
  RunnerExecuteRequest,
  RunnerExecuteResponse,
  DashboardStatsResponse
} from './types';

// Executes a user-entered / ad-hoc test definition (IDE-style runner).
// Backend expected:
//   POST /runner/execute  -> { runId, liveViewUrl? }
export async function executeAdhocTest(
  payload: RunnerExecuteRequest
): Promise<RunnerExecuteResponse> {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_BASE_URL}/runner/execute`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Failed to execute test (${res.status}). ${body}`);
  }

  return res.json();
}

// Dashboard stats (user-wise) from MongoDB
export async function fetchDashboardStats(): Promise<DashboardStatsResponse> {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_BASE_URL}/dashboard/stats`, {
    method: 'GET',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    }
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Failed to load dashboard stats (${res.status}). ${body}`);
  }

  return res.json();
}

// Optional
export async function stopRun(runId: string): Promise<void> {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_BASE_URL}/runs/${runId}/stop`, {
    method: 'POST',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    }
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Failed to stop run (${res.status}). ${body}`);
  }
}
