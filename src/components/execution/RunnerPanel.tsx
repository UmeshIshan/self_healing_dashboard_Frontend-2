import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Play, FileCode2 } from 'lucide-react';

// NOTE:
// This is a UI "IDE" panel, not a TestNG suite launcher.
// The user writes a Java-like snippet and your backend executes it in a controlled runner.

export function RunnerPanel(props: {
  testName: string;
  script: string;
  isRunning: boolean;
  onChangeTestName: (v: string) => void;
  onChangeScript: (v: string) => void;
  onRun: () => void;
}) {
  const { testName, script, isRunning, onChangeTestName, onChangeScript, onRun } = props;

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-start gap-2">
          <FileCode2 className="w-5 h-5 text-slate-700 mt-0.5" />
          <div>
            <div className="text-lg font-semibold text-slate-900">Execution Console (IDE)</div>
            <div className="text-sm text-slate-500">
              write your scripted test steps (Java/TestNG-style). Click Run to execute.
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-1">
        <div className="text-xs font-medium text-slate-600">Test Name</div>
        <input
          className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm"
          value={testName}
          onChange={(e) => onChangeTestName(e.target.value)}
          disabled={isRunning}
          placeholder="e.g. Login - valid user"
        />
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <div className="text-xs font-medium text-slate-600">Script</div>
        </div>

        <textarea
          className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm font-mono min-h-[260px] leading-5"
          value={script}
          onChange={(e) => onChangeScript(e.target.value)}
          disabled={isRunning}
          spellCheck={false}
          placeholder={
          `// Step 1: Open the login page
          driver.get("https://your-app.com/login");

          // Step 2: Enter your credentials
          driver.sendKeys("username", "admin");
          driver.sendKeys("password", "secret123");

          // Step 3: Click the login button
          driver.click("loginButton");

          // Step 4: Check the page title after login
          softAssert.assertEquals(
            driver.getTitle(),
            "Dashboard",
            "Page title should be Dashboard after login"
          );

          softAssert.assertAll();`
          }
        />

        <div className="text-xs text-slate-500">
          Tip: keep each statement on a new line for clear execution.
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          onClick={onRun}
          disabled={isRunning || !testName.trim() || !script.trim()}
          leftIcon={<Play className="w-4 h-4" />}
        >
          {isRunning ? 'Running…' : 'Run Test'}
        </Button>
      </div>
    </Card>
  );
}
