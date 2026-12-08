export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { registerPostHogLogs } = await import("./lib/posthog-logs");
    registerPostHogLogs();
  }
}

export async function onRequestError() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { logPostHogRequestError } = await import("./lib/posthog-logs");
    logPostHogRequestError();
  }
}
