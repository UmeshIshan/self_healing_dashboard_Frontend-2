
import React from "react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Play } from "lucide-react";

export function TestCaseIDE({
  testJson,
  setTestJson,
  isRunning,
  onRun,
}: {
  testJson: string;
  setTestJson: (v: string) => void;
  isRunning: boolean;
  onRun: () => void;
}) {
  return (
    <Card className="p-5 space-y-4">
      <h2 className="text-lg font-semibold text-slate-900">Test Case IDE</h2>
      <p className="text-sm text-slate-500">
        Enter test case steps (JSON). This will be executed live using Selenium + Self‑Healing Engine.
      </p>

      <textarea
        className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm font-mono min-h-[260px]"
        value={testJson}
        onChange={(e) => setTestJson(e.target.value)}
        disabled={isRunning}
      />

      <Button
        onClick={onRun}
        disabled={isRunning}
        leftIcon={<Play className="w-4 h-4" />}
      >
        Run Test Case
      </Button>
    </Card>
  );
}
