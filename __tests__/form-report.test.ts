import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, it } from "vitest";

it("provides the measured results and working capture links in the HTML report", () => {
  const reportPath = resolve("docs/form-rerender-results.html");
  const html = readFileSync(reportPath, "utf8");

  for (const value of ["10.58", "0.53", "99.28", "2.38", "96.20", "2.42"]) {
    expect(html).toContain(value);
  }

  for (const name of [
    "single-before",
    "single-after",
    "fields-before",
    "fields-after",
    "fields-before-name",
    "fields-after-name",
  ]) {
    const image = `form-rerender-captures/${name}.png`;
    expect(html).toContain(image);
    expect(existsSync(resolve("docs", image))).toBe(true);
  }
});
