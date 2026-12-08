import { SeverityNumber } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";

let logger: ReturnType<LoggerProvider["getLogger"]> | undefined;

export function registerPostHogLogs() {
  if (logger) return;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
  if (!token || !host) {
    if (process.env.NODE_ENV !== "production") {
      for (const variable of [
        !token && "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN",
        !host && "NEXT_PUBLIC_POSTHOG_HOST",
      ]) {
        if (variable) {
          console.warn(`${variable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${variable} is configured`);
        }
      }
    }
    return;
  }

  try {
    const provider = new LoggerProvider({
      resource: resourceFromAttributes({ "service.name": "dev-event" }),
      processors: [
        new BatchLogRecordProcessor({
          exporter: new OTLPLogExporter({
            url: `${host.replace(/\/+$/, "")}/i/v1/logs`,
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
            timeoutMillis: 2000,
          }),
          exportTimeoutMillis: 2000,
        }),
      ],
    });

    logger = provider.getLogger("dev-event.posthog");
    process.once("beforeExit", () => {
      void provider.shutdown().catch(() => {});
    });
    logger.emit({ body: "Next.js Node.js runtime initialized", severityNumber: SeverityNumber.INFO });
  } catch {
    if (process.env.NODE_ENV !== "production") {
      console.warn("PostHog log export could not initialize");
    }
  }
}

export function logPostHogRequestError() {
  logger?.emit({ body: "Next.js request failed", severityNumber: SeverityNumber.ERROR });
}
