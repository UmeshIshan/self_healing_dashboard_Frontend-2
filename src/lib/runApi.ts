import { API_BASE_URL } from './config';
import type {
  RunnerExecuteRequest,
  RunnerExecuteResponse,
  DashboardStatsResponse
} from './types';

// Sends the test script to the backend to start running it.
// The backend returns a run ID, which we use to listen to live logs.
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

// Get user's test history and statistics.
// This data is displayed on the Dashboard page.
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
