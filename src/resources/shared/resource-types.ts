export type ResourceCategoryId = "free-code" | "guides" | "tools" | "instructions";

export type ResourceCategory = {
  id: ResourceCategoryId;
  title: string;
  path: `/resources/${ResourceCategoryId}`;
  description: string;
  introduction: string;
};

export const RESOURCE_CATEGORIES: readonly ResourceCategory[] = [
  {
    id: "free-code",
    title: "Free Code",
    path: "/resources/free-code",
    description: "Reusable source code and small projects, with their scope and setup explained.",
    introduction: "Source code and projects with clear notes about what they do and how to use them.",
  },
  {
    id: "guides",
    title: "Guides",
    path: "/resources/guides",
    description: "Practical walkthroughs for development tasks and implementation decisions.",
    introduction: "Step by step notes for implementation tasks, with examples grounded in reviewed source.",
  },
  {
    id: "tools",
    title: "Tools",
    path: "/resources/tools",
    description: "Developer utilities with clear inputs, outputs and limitations.",
    introduction: "Small utilities for focused development tasks, with their behavior and limits made clear.",
  },
  {
    id: "instructions",
    title: "Instructions",
    path: "/resources/instructions",
    description: "Setup and operational references for common development workflows.",
    introduction: "Reference notes for setup and repeatable development workflows.",
  },
] as const;

export const RESOURCES_PATH = "/resources" as const;
