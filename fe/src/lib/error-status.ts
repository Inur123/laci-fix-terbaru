const statuses = [400, 401, 403, 404, 503] as const;

// Next.js strips custom Error fields when passing server errors to the browser.
// Only forward a known public status, never the backend message or response.
export function publicErrorDigest(status: number, code?: string) {
  if (status === 503 && code === "MAINTENANCE") return "LACI_MAINTENANCE";
  if (statuses.some((value) => value === status)) return `LACI_${status}`;
}

export function readPageError(error: unknown) {
  const digest =
    error && typeof error === "object" && "digest" in error && typeof error.digest === "string"
      ? error.digest
      : undefined;

  if (digest === "LACI_MAINTENANCE") return { kind: "maintenance" as const };
  const status = statuses.find((value) => digest === `LACI_${value}`);
  if (status) return { kind: status };
  return { kind: 500 as const, digest };
}
