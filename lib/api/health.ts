/** True when the backend and its database answer. */
export async function checkHealth(timeoutMs = 60_000): Promise<boolean> {
  try {
    const response = await fetch("/api/v1/health", {
      cache: "no-store",
      signal: AbortSignal.timeout(timeoutMs),
    });
    return response.ok;
  } catch {
    return false;
  }
}
