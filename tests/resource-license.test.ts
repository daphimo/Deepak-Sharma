import { describe, expect, it } from "vitest";
import scopedLicense from "../src/resources/LICENSE-MIT.md?raw";
import toolsLicense from "../tools/redirect-validator/LICENSE-MIT.md?raw";
import cliSource from "../tools/redirect-validator/cli.mjs?raw";
import analyzerSource from "../src/lib/redirect-validator.ts?raw";
import imageTextSource from "../src/resources/liquid/responsive-image-text.liquid?raw";
import faqSource from "../src/resources/liquid/faq-accordion.liquid?raw";
import featureSource from "../src/resources/liquid/feature-grid.liquid?raw";

describe("scoped Phase 4.1 resource license", () => {
  it("lists only the intended original source files and excludes site/project and third-party scopes", () => {
    expect(scopedLicense).toContain("Copyright (c) 2026 Deepak Sharma (CodeNirmata)");
    expect(scopedLicense).toContain("src/resources/liquid/responsive-image-text.liquid");
    expect(scopedLicense).toContain("src/resources/liquid/faq-accordion.liquid");
    expect(scopedLicense).toContain("src/resources/liquid/feature-grid.liquid");
    expect(scopedLicense).toContain("src/lib/redirect-validator.ts");
    expect(scopedLicense).toContain("tools/redirect-validator/cli.mjs");
    expect(scopedLicense).toContain("does not change the license or ownership of the CodeNirmata project");
    expect(scopedLicense).toContain("third-party assets");
    expect(toolsLicense).toBe(scopedLicense);
    for (const source of [imageTextSource, faqSource, featureSource, cliSource, analyzerSource]) {
      expect(source).toContain("Copyright (c) 2026 Deepak Sharma (CodeNirmata)");
      expect(source).toContain("SPDX-License-Identifier: MIT");
    }
  });
});
