import { useEffect, useRef, useState } from 'react';
import { WS_BASE_URL } from '../lib/config';
import type { LogMessage } from '../lib/types';

export function useRunLogs(runId: string | null) {
  const [lines, setLines] = useState<string[]>([]);
  const [progress, setProgress] = useState<number>(0);
  const [status, setStatus] = useState<
    'idle' | 'running' | 'completed' | 'failed'
  >('idle');

  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!runId) return;

    setLines([]);
    setProgress(0);
    setStatus('running');

    const ws = new WebSocket(`${WS_BASE_URL}/ws/runs/${runId}/logs`);
    wsRef.current = ws;

    const endRun = (finalStatus: 'completed' | 'failed') => {
      setStatus(finalStatus);
      // Close WS so UI can unlock immediately
      try { ws.close(); } catch {}
    };

    ws.onmessage = (ev) => {
      const raw = String(ev.data);

      // Accept either JSON messages or raw text lines
      try {
        const msg = JSON.parse(raw) as LogMessage;

        if (msg.type === 'log') {
          setLines((p) => [...p, msg.line]);

          // ✅ Detect end/fail even when backend sends plain text inside msg.line
          if (msg.line.includes('>>> TEST FAILED')) return endRun('failed');
          if (msg.line.includes('>>> TEST END')) return endRun('completed');
        }

        if (msg.type === 'progress') setProgress(msg.progress);

        if (msg.type === 'status') {
          const next = msg.status === 'running' ? 'running' : msg.status;
          setStatus(next);

          // ✅ If backend sends terminal status, end run
          if (next === 'failed' || next === 'completed') {
            try { ws.close(); } catch {}
          }
        }
      } catch {
        // ✅ Raw text mode
        setLines((p) => [...p, raw]);

        // ✅ Detect terminal states from raw text
        if (raw.includes('>>> TEST FAILED')) return endRun('failed');
        if (raw.includes('>>> TEST END')) return endRun('completed');
      }
    };

    ws.onerror = () => {
      // If WS errors, consider run failed so UI unlocks
      setLines((p) => [...p, '>>> WS ERROR']);
      setStatus('failed');
    };

    ws.onclose = () => {
      // ✅ Do NOT always mark as completed.
      // If we already set failed/completed, keep it.
      setStatus((s) => (s === 'running' ? 'completed' : s));
    };

    return () => {
      try { ws.close(); } catch {}
      wsRef.current = null;
    };
  }, [runId]);

  return { lines, progress, status };
}
