"use client";

import { useSyncExternalStore } from "react";
import type { ErrorInfo } from "next/error";
import { ErrorView } from "@/components/features/error/error-view";
import { readPageError } from "@/lib/error-status";

function watchConnection(notify: () => void) {
  window.addEventListener("online", notify);
  window.addEventListener("offline", notify);
  return () => {
    window.removeEventListener("online", notify);
    window.removeEventListener("offline", notify);
  };
}

export default function ErrorPage({ error, retry }: ErrorInfo) {
  const offline = useSyncExternalStore(watchConnection, () => !navigator.onLine, () => false);
  const { kind, digest } = readPageError(error);

  if (offline) return <ErrorView kind="offline" onRetry={retry} />;
  const canRetry = kind === 500 || kind === 503 || kind === "maintenance";
  return <ErrorView kind={kind} digest={digest} onRetry={canRetry ? retry : undefined} />;
}
