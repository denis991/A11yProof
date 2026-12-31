import { validateTarget } from "./target.mjs";
import { A11yProofError } from "./errors.mjs";

export async function collectPageSnapshot(page, target, { timeout = 15000, waitUntil = "domcontentloaded" } = {}) {
  if (!page || typeof page.goto !== "function" || typeof page.evaluate !== "function") {
    throw new A11yProofError("A Playwright-compatible Page instance is required.", "PAGE_REQUIRED");
  }
  const url = validateTarget(target);
  await page.goto(url, { waitUntil, timeout });
  return page.evaluate(() => {
    const selectorFor = element => {
      if (element.id) return `#${window.CSS?.escape ? CSS.escape(element.id) : element.id}`;
      const parts = [];
      let current = element;
      while (current && current.nodeType === Node.ELEMENT_NODE && current !== document.documentElement) {
        const tag = current.tagName.toLowerCase();
        const siblings = current.parentElement
          ? [...current.parentElement.children].filter(item => item.tagName === current.tagName)
          : [];
        const index = siblings.indexOf(current) + 1;
        parts.unshift(siblings.length > 1 ? `${tag}:nth-of-type(${index})` : tag);
        current = current.parentElement;
      }
      return parts.join(" > ");
    };
    const hasName = element => {
      const aria = element.getAttribute("aria-label")?.trim();
      if (aria) return true;
      const labelledBy = element.getAttribute("aria-labelledby");
      if (labelledBy && labelledBy.split(/\s+/).some(id => document.getElementById(id)?.textContent?.trim())) return true;
      if (element.getAttribute("title")?.trim()) return true;
      return Boolean(element.textContent?.trim());
    };
    const images = [...document.querySelectorAll("img")].map(element => ({
      selector: selectorFor(element),
      hasAltAttribute: element.hasAttribute("alt"),
      decorative: element.getAttribute("alt") === ""
    }));
    const buttons = [...document.querySelectorAll('button, [role="button"]')].map(element => ({
      selector: selectorFor(element), hasName: hasName(element)
    }));
    const links = [...document.querySelectorAll('a[href], [role="link"]')].map(element => ({
      selector: selectorFor(element), hasName: hasName(element)
    }));
    const controls = [...document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]), textarea, select')].map(element => ({
      selector: selectorFor(element),
      hasName: hasName(element) || Boolean(element.labels?.length)
    }));
    const headings = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map(element => ({
      level: Number(element.tagName.slice(1)), selector: selectorFor(element)
    }));
    const idCounts = new Map();
    for (const element of document.querySelectorAll("[id]")) idCounts.set(element.id, (idCounts.get(element.id) ?? 0) + 1);
    const duplicateIds = [...idCounts].filter(([, count]) => count > 1).map(([id]) => id);
    const viewport = document.querySelector('meta[name="viewport"]')?.content ?? "";
    return {
      url: location.href,
      titlePresent: Boolean(document.title.trim()),
      languagePresent: Boolean(document.documentElement.getAttribute("lang")?.trim()),
      mainLandmarkCount: document.querySelectorAll("main, [role='main']").length,
      viewport,
      images, buttons, links, controls, headings, duplicateIds
    };
  });
}
