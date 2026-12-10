import { z } from "zod";
import { PROJECT_FEATURES } from "./project-features";

export const PROJECT_METRIC_COUNT = 6;
export const PROJECT_METRIC_TITLE_MAX_LENGTH = 32;
export const PROJECT_METRIC_DESCRIPTION_MAX_LENGTH = 60;

export const DEFAULT_PROJECT_METRICS: readonly ProjectMetric[] = PROJECT_FEATURES.map(({ title, subtitle }) => ({
  title,
  description: subtitle,
}));

export const projectMetricSchema = z.object({
  title: z.string().trim().min(1).max(PROJECT_METRIC_TITLE_MAX_LENGTH),
  description: z.string().trim().min(1).max(PROJECT_METRIC_DESCRIPTION_MAX_LENGTH),
}).strict();

export const projectMetricsSchema = z.array(projectMetricSchema).length(PROJECT_METRIC_COUNT);

export type ProjectMetric = z.infer<typeof projectMetricSchema>;

export function createDefaultProjectMetrics(): ProjectMetric[] {
  return DEFAULT_PROJECT_METRICS.map((metric) => ({ ...metric }));
}

export function readProjectMetrics(value: unknown): ProjectMetric[] {
  const candidate = z.array(z.unknown()).max(PROJECT_METRIC_COUNT).safeParse(value);
  const custom = candidate.success
    ? candidate.data.flatMap((entry) => {
        const parsed = projectMetricSchema.safeParse(entry);
        return parsed.success ? [parsed.data] : [];
      })
    : [];
  const output: ProjectMetric[] = [];
  const seen = new Set<string>();

  for (const metric of [...custom, ...DEFAULT_PROJECT_METRICS]) {
    const key = `${metric.title.toLocaleLowerCase()}\u0000${metric.description.toLocaleLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    output.push({ ...metric });
    if (output.length === PROJECT_METRIC_COUNT) break;
  }

  return output;
}
