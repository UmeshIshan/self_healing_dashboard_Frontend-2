export type RunEnv = 'UAT' | 'STAGING' | 'PROD-LIKE';

// ----------------------------
// Realtime log stream messages
// ----------------------------
export type LogMessage =
  | { type: 'log'; line: string }
  | { type: 'status'; status: 'running' | 'completed' | 'failed' }
  | { type: 'progress'; progress: number };

// -------------------------------------------------
// Ad-hoc (user-scripted) test case execution (IDE)
// -------------------------------------------------
// The user writes a Java-like script snippet (TestNG-ish) and the backend
// executes it in a controlled runner (Java Selenium service).
//
// Example snippet:
// softAssert.assertEquals(driver.getTitle(),"Swag Labs", ...);
// System.out.println(">>> TEST START");
// driver.click("standard_user");
// driver.sendKeys("secret_sauce");
// System.out.println(">>> TEST END");
// softAssert.assertAll();

export type RunnerExecuteRequest = {
  testName: string;
  script: string;
  // Optional hints (you can ignore these in backend if you want)
  baseUrl?: string;
  browser?: 'chrome' | 'firefox';
  headless?: boolean;
};

export type RunnerExecuteResponse = {
  runId: string;
  liveViewUrl?: string;
};
