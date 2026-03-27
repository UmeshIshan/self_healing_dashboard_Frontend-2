import { useEffect, useRef, useState } from 'react';
import { WS_BASE_URL } from '../lib/config';
import type { LogMessage } from '../lib/types';

export function useRunLogs(runId: string | null) {
  const [lines, setLines] = useState<string[]>([]);
  const [status, setStatus] = useState<
    'idle' | 'running' | 'completed' | 'failed'
  >('idle');

  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!runId) return;

    // Reset everything from any previous run before starting fresh run
    setLines([]);
    setStatus('running');

    // Open a live connection to the backend using the run ID
    const ws = new WebSocket(`${WS_BASE_URL}/ws/runs/${runId}/logs`);
    wsRef.current = ws;

    const endRun = (finalStatus: 'completed' | 'failed') => {
      setStatus(finalStatus);
      try { ws.close(); } catch {}
    };

    ws.onmessage = (ev) => {
      const raw = String(ev.data);

      // Accept either JSON messages or raw text lines
      try {
        const msg = JSON.parse(raw) as LogMessage;

        if (msg.type === 'log') {
          setLines((p) => [...p, msg.line]);

          // Check if this log line signals the test has ended
          if (msg.line.includes('>>> TEST FAILED')) return endRun('failed');
          if (msg.line.includes('>>> TEST END')) return endRun('completed');
        }

        if (msg.type === 'status') {
          const next = msg.status === 'running' ? 'running' : msg.status;
          setStatus(next);

          // If backend sends terminal status, end run
          if (next === 'failed' || next === 'completed') {
            try { ws.close(); } catch {}
          }
        }
      } catch {

        setLines((p) => [...p, raw]);

        // Check if this log line signals the test has ended
        if (raw.includes('>>> TEST FAILED')) return endRun('failed');
        if (raw.includes('>>> TEST END')) return endRun('completed');
      }
    };

    ws.onerror = () => {
      // If web socket errors, consider run failed so UI unlocks
      setLines((p) => [...p, '>>> WS ERROR']);
      setStatus('failed');
    };

    ws.onclose = () => {
      // Do NOT always mark as completed.
      // If we already set failed/completed, keep it.
      setStatus((s) => (s === 'running' ? 'completed' : s));
    };

    return () => {
      try { ws.close(); } catch {}
      wsRef.current = null;
    };
  }, [runId]);

  return { lines, status };
}
