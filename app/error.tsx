"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // Sentry integration hook: replace with Sentry.captureException(error) once configured.
    console.error("[BatidBukid ErrorBoundary]", error);
  }, [error]);

  return (
    <main className="status-page">
      <div className="status-card">
        <span className="status-code">Something went wrong</span>
        <h1>We hit a small bump</h1>
        <p>
          An unexpected error occurred while loading this page. You can try
          again or head back to the BatidBukid homepage.
        </p>
        <div className="status-actions">
          <button
            type="button"
            className="dn-primary-btn"
            onClick={() => retry()}
          >
            Try again
          </button>
          <Link href="/" className="dn-secondary-btn">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
