import { describe, expect, it } from "vitest";
import { DEFAULT_PROJECT_METRICS, readProjectMetrics } from "../src/lib/project-metrics";

describe("project metric defaults", () => {
  it("returns six qualitative defaults when metrics are absent", () => {
    expect(readProjectMetrics(null)).toEqual(DEFAULT_PROJECT_METRICS);
    expect(readProjectMetrics([])).toEqual(DEFAULT_PROJECT_METRICS);
  });

  it("preserves custom order and fills remaining slots without duplicate defaults", () => {
    const custom = [
      { title: "Shopify", description: "Custom Storefront" },
      DEFAULT_PROJECT_METRICS[1],
    ];
    const resolved = readProjectMetrics(custom);

    expect(resolved).toHaveLength(6);
    expect(resolved.slice(0, 2)).toEqual(custom);
    expect(resolved).toEqual([
      custom[0],
      custom[1],
      DEFAULT_PROJECT_METRICS[0],
      ...DEFAULT_PROJECT_METRICS.slice(2, 5),
    ]);
    expect(new Set(resolved.map((metric) => `${metric.title}/${metric.description}`)).size).toBe(6);
  });

  it("drops empty or malformed metric slots instead of rendering blanks", () => {
    const resolved = readProjectMetrics([
      { title: "  ", description: "" },
      { title: "Fast", description: "Fast checkout" },
      { title: 42, description: "Invalid" },
    ]);

    expect(resolved).toHaveLength(6);
    expect(resolved[0]).toEqual({ title: "Fast", description: "Fast checkout" });
    expect(resolved.every(({ title, description }) => title.trim() && description.trim())).toBe(true);
  });
});
