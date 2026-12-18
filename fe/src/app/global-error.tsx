"use client";

import type { ErrorInfo } from "next/error";
import { ErrorView } from "@/components/features/error/error-view";
import { readPageError } from "@/lib/error-status";
import "./globals.css";

export default function GlobalError({ error }: ErrorInfo) {
  return (
    <html lang="id">
      <head>
        <title>Aplikasi Gagal Dimuat | Laci Digital</title>
      </head>
      <body className="antialiased">
        <ErrorView
          kind="global"
          digest={readPageError(error).digest}
          onRetry={() => window.location.reload()}
        />
      </body>
    </html>
  );
}
