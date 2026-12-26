/** Keep optional public data from leaving a route in a loading state forever. */
export async function withRequestTimeout<T>(request: PromiseLike<T>, timeoutMs: number, label: string): Promise<T> {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      Promise.resolve(request),
      new Promise<never>((_, reject) => {
        timeoutId = setTimeout(() => reject(new Error(`${label} timed out`)), timeoutMs);
      }),
    ]);
  } finally {
    if (timeoutId !== undefined) clearTimeout(timeoutId);
  }
}

function isTransientFailure(error: unknown): boolean {
  if (error instanceof TypeError) return true;
  if (!error || typeof error !== "object") return false;
  const detail = error as { status?: unknown; code?: unknown; message?: unknown };
  if (typeof detail.status === "number" && (detail.status === 0 || detail.status >= 500)) return true;
  const code = typeof detail.code === "string" ? detail.code : "";
  const message = typeof detail.message === "string" ? detail.message : "";
  return /^(08|PGRST00[0-3])/i.test(code) || /network|fetch|timed? ?out|temporar|connection/i.test(message);
}

/** Retry one transient public request failure once, with a strict per-attempt deadline. */
export async function withRequestRetry<T>(request: () => PromiseLike<T>, timeoutMs: number, label: string): Promise<T> {
  for (let attempt = 0; ; attempt += 1) {
    try {
      const result = await withRequestTimeout(request(), timeoutMs, label);
      const resultError = result && typeof result === "object" && "error" in result
        ? (result as { error?: unknown }).error
        : null;
      if (attempt === 0 && resultError && isTransientFailure(resultError)) {
        await new Promise((resolve) => setTimeout(resolve, 300));
        continue;
      }
      return result;
    } catch (error) {
      if (attempt > 0 || !isTransientFailure(error)) throw error;
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }
}
