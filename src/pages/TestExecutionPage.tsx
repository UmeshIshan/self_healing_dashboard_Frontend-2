import React, { useEffect, useMemo, useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { RotateCw, Terminal, MonitorPlay, Settings } from 'lucide-react';

import { executeAdhocTest } from '../lib/runApi';
import { useRunLogs } from '../hooks/useRunLogs';
import { RunnerPanel } from '../components/execution/RunnerPanel';
import { LogsConsole } from '../components/execution/LogsConsole';
import { LiveUIView } from '../components/execution/LiveUIView';

type ActivePanel = 'runner' | 'logs' | 'live';

// The sample test script that is shown in the editor when the page first loads
const DEFAULT_SCRIPT = `
System.out.println(">>> TEST START");
driver.get("https://your-app.com/login");
driver.sendKeys("Xpath", "admin");
driver.sendKeys("Xpath", "secret123");
driver.click("Xpath");
System.out.println(">>> TEST END");
softAssert.assertEquals(driver.getTitle(), "Site Title", "Titles not equals");
softAssert.assertAll();`;

export function TestExecutionPage() {
  // IDE-style: user-entered script
  const [testName, setTestName] = useState('Login - scripted');
  const [script, setScript] = useState(DEFAULT_SCRIPT);

  // Keeps track of which tab is currently open
  const [activePanel, setActivePanel] = useState<ActivePanel>('runner');

  // Run lifecycle
  const [runId, setRunId] = useState<string | null>(null);

  // NEW: tracks "API request in progress" before WS becomes active
  const [startPending, setStartPending] = useState(false);

  // Connect to the live log stream using the run ID
  const {
    lines: streamedLines,
    status: streamedStatus,
  } = useRunLogs(runId);

  // The test is considered "running" if we are waiting for the backend
  const isRunning = startPending || streamedStatus === 'running';

  // Live UI view URL (noVNC / remote browser / trace viewer)
  const [liveViewUrl, setLiveViewUrl] = useState<string>('about:blank');

  // Shows the current test state as a small badge
  const statusBadge = useMemo(() => {
    if (!runId && !isRunning) return <Badge variant="neutral">Idle</Badge>;
    if (streamedStatus === 'failed') return <Badge variant="error">Failed</Badge>;
    if (streamedStatus === 'completed') return <Badge variant="success">Completed</Badge>;
    if (isRunning) return <Badge variant="info">Running</Badge>;
    return <Badge variant="neutral">Idle</Badge>;
  }, [runId, isRunning, streamedStatus]);

  const clearLogs = () => {
    // Clears everything and returns the page to its original state
    setRunId(null);
  };

  const resetAll = () => {
    setStartPending(false);
    setRunId(null);
    setLiveViewUrl('about:blank');
    setTestName('Login - scripted');
    setScript(DEFAULT_SCRIPT);
    setActivePanel('runner');
  };

  const runTest = async () => {
    // If already running, don't start another test
    if (isRunning) return;

    // Disable UI immediately (even before runId is returned)
    setStartPending(true);

    // Optional: reset previous run stream state so hook starts clean
    setRunId(null);

    setActivePanel('logs');

    try {
      const res = await executeAdhocTest({
        testName,
        script,
      });

      setRunId(res.runId);
      if (res.liveViewUrl) setLiveViewUrl(res.liveViewUrl);

      // We have a runId now; WS hook will take over. Stop "pending".
      setStartPending(false);
    } catch (err) {
      console.error(err);

      // Ensure UI unlocks if API call fails
      setStartPending(false);
      setRunId(null);
      setLiveViewUrl('about:blank');
    }
  };

  // When ws indicates completion/failure, unlock UI
  useEffect(() => {
    if (!runId) return;
    if (streamedStatus === 'completed' || streamedStatus === 'failed') {
      setStartPending(false);
    }
  }, [runId, streamedStatus]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Test Runner (IDE)</h1>
          <p className="text-slate-500">
            Paste a scripted test case, execute it, watch the UI live, and inspect real-time logs.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {statusBadge}
          <Button
            variant="secondary"
            leftIcon={<RotateCw className="w-4 h-4" />}
            onClick={resetAll}
            disabled={isRunning} // optional: prevent reset mid-run
          >
            Reset
          </Button>
        </div>
      </div>

      {/* Main split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Left: IDE runner */}
        <div className="lg:col-span-2 space-y-4">
          <RunnerPanel
            testName={testName}
            script={script}
            isRunning={isRunning} // disables editor + shows Running state
            onChangeTestName={setTestName}
            onChangeScript={setScript}
            onRun={runTest}
          />

        </div>

        {/* Right: logs + live */}
        <div className="lg:col-span-3 space-y-4">
          {/* Tabs */}
          <Card className="p-3">
            <div className="flex flex-wrap gap-2">
              <Button
                variant={activePanel === 'runner' ? 'secondary' : 'ghost'}
                size="sm"
                leftIcon={<Settings className="w-4 h-4" />}
                onClick={() => setActivePanel('runner')}
              >
                Runner
              </Button>
              <Button
                variant={activePanel === 'logs' ? 'secondary' : 'ghost'}
                size="sm"
                leftIcon={<Terminal className="w-4 h-4" />}
                onClick={() => setActivePanel('logs')}
              >
                Logs
              </Button>
              <Button
                variant={activePanel === 'live' ? 'secondary' : 'ghost'}
                size="sm"
                leftIcon={<MonitorPlay className="w-4 h-4" />}
                onClick={() => setActivePanel('live')}
              >
                Live UI
              </Button>
            </div>
          </Card>

          {activePanel === 'logs' && <LogsConsole lines={streamedLines} onClear={clearLogs} />}

          {activePanel === 'live' && (
            <LiveUIView liveViewUrl={liveViewUrl} onChangeUrl={setLiveViewUrl} />
          )}

          {activePanel === 'runner' && (
            <Card className="p-5">
              <div className="text-sm text-slate-600">
                Use the left panel to write/paste your script and start execution. The Logs and Live UI
                tabs will show real-time execution once the execution starts.
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
