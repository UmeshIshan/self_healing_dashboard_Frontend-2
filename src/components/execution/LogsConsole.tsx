import React, { useEffect, useRef } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Terminal } from 'lucide-react';

export function LogsConsole({
  lines,
  onClear
}: {
  lines: string[];
  onClear: () => void;
}) {
  const endRef = useRef<HTMLDivElement | null>(null);

  // Every time a new log line arrives, scroll to the bottom automatically
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  return (
    <Card noPadding className="overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-slate-700" />
          <h2 className="text-lg font-semibold text-slate-900">
            Execution Logs
          </h2>
        </div>
        <Button size="sm" variant="ghost" onClick={onClear}>
          Clear
        </Button>
      </div>

      <div className="bg-slate-950 text-slate-100 font-mono text-xs p-4 h-[420px] overflow-auto">
        {lines.length === 0 ? (
          <div className="text-slate-400">
            No logs yet. Start a run to stream logs.
          </div>
        ) : (
          lines.map((l, i) => (
            <div key={i} className="whitespace-pre-wrap leading-5">
              {l}
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>
    </Card>
  );
}
