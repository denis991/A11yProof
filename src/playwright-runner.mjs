import { collectPageSnapshot } from "./collect.mjs";
import { analyzeSnapshot } from "./analyze.mjs";
import { validateTarget } from "./target.mjs";
import { A11yProofError } from "./errors.mjs";

export async function auditUrl(target, { timeout = 15000, headless = true } = {}) {
  const url = validateTarget(target);
  let playwright;
  try { playwright = await import("playwright"); }
  catch (error) {
    throw new A11yProofError("Playwright is optional. Install it with npm install --save-dev playwright, then install a browser with npx playwright install chromium.", "PLAYWRIGHT_MISSING", { cause: error });
  }
  const browser = await playwright.chromium.launch({ headless });
  try {
    const page = await browser.newPage();
    page.setDefaultNavigationTimeout(timeout);
    const snapshot = await collectPageSnapshot(page, url, { timeout });
    return analyzeSnapshot(snapshot);
  } finally {
    await browser.close();
  }
}
