import { describe, expect, it, vi } from "vitest";
import { withRequestRetry, withRequestTimeout } from "../src/lib/request-timeout";

describe("public request reliability helpers", () => {
  it("retries one transient rejection and then returns the response", async () => {
    const request = vi.fn()
      .mockRejectedValueOnce(new TypeError("Failed to fetch"))
      .mockResolvedValueOnce({ data: "ready", error: null });

    await expect(withRequestRetry(request, 100, "test request")).resolves.toEqual({ data: "ready", error: null });
    expect(request).toHaveBeenCalledTimes(2);
  });

  it("does not retry a permanent response error", async () => {
    const request = vi.fn().mockResolvedValue({ data: null, error: { status: 404, message: "not found" } });

    await expect(withRequestRetry(request, 100, "test request")).resolves.toEqual({ data: null, error: { status: 404, message: "not found" } });
    expect(request).toHaveBeenCalledTimes(1);
  });

  it("rejects a request that exceeds its deadline", async () => {
    await expect(withRequestTimeout(new Promise(() => undefined), 5, "test request")).rejects.toThrow("test request timed out");
  });
});
