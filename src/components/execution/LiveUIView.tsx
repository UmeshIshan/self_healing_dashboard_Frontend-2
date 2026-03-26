import React from 'react';
import { Card } from '../ui/Card';
import { MonitorPlay } from 'lucide-react';

export function LiveUIView({
  liveViewUrl,
  onChangeUrl
}: {
  liveViewUrl: string;
  onChangeUrl: (v: string) => void;
}) {
  return (
    <Card noPadding className="overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
        <MonitorPlay className="w-5 h-5 text-slate-700" />
        <h2 className="text-lg font-semibold text-slate-900">
          Live UI Execution
        </h2>
      </div>

      <div className="p-4 space-y-3">
        {/* <div className="text-sm text-slate-600">
          Paste the live stream URL from your backend (noVNC / remote browser /
          trace viewer).
        </div> */}

        <input
          className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm"
          value={liveViewUrl}
          onChange={(e) => onChangeUrl(e.target.value)}
          placeholder="http://... (live UI stream URL)"
        />

        <div className="rounded-lg overflow-hidden border border-slate-200 bg-white">
          <iframe title="Live UI" src={liveViewUrl} className="w-full h-[420px]" />
        </div>
      </div>
    </Card>
  );
}
