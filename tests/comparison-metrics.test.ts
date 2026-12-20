import { expect, test } from "bun:test";
import { comparisonFeatures, documentedFeatures, getComparisonCoverage } from "../src/data/comparison-metrics";

test("coverage counts documented resources instead of arbitrary ratings", () => {
  expect(comparisonFeatures).toHaveLength(7);
  expect(getComparisonCoverage().find(c => c.id === "atlas")?.count).toBe(7);
  expect(getComparisonCoverage().find(c => c.id === "futuretools")?.count).toBe(3);
});

test("learning filter counts only its two learning resources", () => {
  const rows = getComparisonCoverage("learn");
  expect(rows.find(c => c.id === "elements")?.count).toBe(2);
  expect(rows.find(c => c.id === "theresanai")?.count).toBe(0);
  expect(rows.every(c => c.total === 2)).toBe(true);
});

test("unconfirmed features never increase coverage", () => {
  for (const row of getComparisonCoverage()) {
    expect(row.count).toBe(documentedFeatures[row.id]?.length ?? 0);
    expect(row.count).toBeLessThanOrEqual(row.total);
  }
});