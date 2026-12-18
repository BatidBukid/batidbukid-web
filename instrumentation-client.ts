/**
 * Next.js Client Instrumentation Hook (Next.js 16+).
 * Runs once before frontend code executes.
 *
 * Ready for Sentry integration:
 *   npm install @sentry/nextjs
 *   Then initialize Sentry.init({ dsn: process.env.NEXT_PUBLIC_SENTRY_DSN, ... }) here.
 */
if (typeof window !== "undefined" && process.env.NODE_ENV === "production") {
  // Capture unexpected runtime errors cleanly during pre-Sentry phase.
  window.addEventListener("unhandledrejection", (event) => {
    console.error("[BatidBukid UnhandledRejection]", event.reason);
  });
}
