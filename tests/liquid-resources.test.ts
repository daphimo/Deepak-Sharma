import { describe, expect, it } from "vitest";
import imageText from "../src/resources/liquid/responsive-image-text.liquid?raw";
import faq from "../src/resources/liquid/faq-accordion.liquid?raw";
import features from "../src/resources/liquid/feature-grid.liquid?raw";
import { DEVELOPER_RESOURCES } from "../src/data/developer-resources";

const sources = [imageText, faq, features];

function schemaOf(source: string) {
  const match = source.match(/{% schema %}\s*([\s\S]*?)\s*{% endschema %}/);
  if (!match) throw new Error("Liquid section schema is missing.");
  return JSON.parse(match[1]) as { name?: string; settings: Array<Record<string, unknown>>; blocks?: Array<{ type: string; settings: Array<Record<string, unknown>> }>; max_blocks?: number; presets: Array<{ name: string; blocks?: Array<{ type: string }> }> };
}

describe("original Shopify Liquid resources", () => {
  it("has parseable section schemas, unique setting and block ids, and presets that reference defined blocks", () => {
    expect(sources).toHaveLength(3);
    for (const source of sources) {
      const schema = schemaOf(source);
      expect(schema.name).toBeTruthy();
      expect(schema.presets.length).toBeGreaterThan(0);
      const settingIds = schema.settings.map((setting) => setting.id);
      expect(new Set(settingIds).size).toBe(settingIds.length);
      for (const setting of schema.settings) {
        expect(setting.type).toBeTruthy();
        if (setting.type === "range") {
          expect(typeof setting.min).toBe("number");
          expect(typeof setting.max).toBe("number");
          expect(typeof setting.step).toBe("number");
          expect((setting.default as number)).toBeGreaterThanOrEqual(setting.min as number);
          expect((setting.default as number)).toBeLessThanOrEqual(setting.max as number);
        }
      }
      const blockTypes = new Set((schema.blocks ?? []).map((block) => block.type));
      for (const preset of schema.presets) for (const block of preset.blocks ?? []) expect(blockTypes.has(block.type)).toBe(true);
      expect(source).toContain("{{ section.id }}");
    }
    expect(schemaOf(faq).blocks?.[0]?.settings.map((setting) => setting.id)).toEqual(["question", "answer"]);
    expect(schemaOf(features).max_blocks).toBe(12);
  });

  it("uses section-scoped CSS, native no-JavaScript FAQ disclosure and accessible block attributes", () => {
    expect(imageText).toContain(".cn-image-text-{{ section.id }}");
    expect(faq).toContain("<details class=\"cn-faq-{{ section.id }}__item\" {{ block.shopify_attributes }}>");
    expect(faq).toContain("<summary>");
    expect(faq).not.toContain("<script");
    expect(features).toContain("{{ block.shopify_attributes }}");
  });

  it("keeps the section manifest complete and distinguishes Theme Check from Dawn compatibility testing", () => {
    const resource = DEVELOPER_RESOURCES.liquidSections;
    expect(resource.sections).toHaveLength(3);
    expect(resource.reviewedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(resource.license).toContain("scoped MIT license");
    expect(resource.license).not.toContain("project are covered");
    for (const section of resource.sections) {
      expect(section.sourcePath.endsWith(".liquid")).toBe(true);
      expect(section.preview).toBeTruthy();
      expect(section.install).toContain("Back up");
      expect(section.testEvidence).toContain("Shopify Theme Check passed");
      expect(section.testEvidence).toContain("Real Dawn storefront compatibility testing remains pending");
    }
    for (const source of sources) {
      expect(source).toContain("Copyright (c) 2026 Deepak Sharma (CodeNirmata)");
      expect(source).toContain("SPDX-License-Identifier: MIT");
    }
  });
});
