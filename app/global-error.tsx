"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // Sentry integration hook: replace with Sentry.captureException(error) once configured.
    console.error("[BatidBukid GlobalError]", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "24px",
          background: "#f3f8ee",
          color: "#064e32",
          fontFamily: "system-ui, -apple-system, sans-serif",
          textAlign: "center",
        }}
      >
        <div
          style={{
            maxWidth: "480px",
            background: "#fff",
            border: "1px solid #d7e5d6",
            borderRadius: "18px",
            padding: "40px 32px",
            boxShadow: "0 16px 38px rgba(6, 78, 50, 0.11)",
          }}
        >
          <h1 style={{ margin: "0 0 12px", fontSize: "28px" }}>
            BatidBukid ran into an error
          </h1>
          <p style={{ margin: "0 0 24px", color: "#4f635a", lineHeight: 1.6 }}>
            Please refresh or try again in a moment.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              height: "44px",
              padding: "0 24px",
              borderRadius: "999px",
              border: 0,
              background: "#064e32",
              color: "#fff",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
