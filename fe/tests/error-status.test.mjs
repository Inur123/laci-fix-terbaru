import assert from "node:assert/strict";
import { test } from "node:test";
import { publicErrorDigest, readPageError } from "../src/lib/error-status.ts";

test("halaman menampilkan status yang dikenal tanpa membawa detail backend", () => {
  for (const status of [400, 401, 403, 404, 503]) {
    const digest = publicErrorDigest(status, "INTERNAL_DETAIL");
    assert.ok(digest && !digest.includes("INTERNAL_DETAIL"));
    assert.deepEqual(readPageError({ digest }), { kind: status });
  }
});

test("pemeliharaan hanya ditampilkan jika layanan mengonfirmasinya", () => {
  const digest = publicErrorDigest(503, "MAINTENANCE");
  assert.deepEqual(readPageError({ digest }), { kind: "maintenance" });
  assert.deepEqual(readPageError({ digest: publicErrorDigest(503) }), { kind: 503 });
  assert.equal(publicErrorDigest(500, "MAINTENANCE"), undefined);
});

test("kesalahan lain tetap menampilkan ID dari Next.js jika tersedia", () => {
  assert.equal(publicErrorDigest(500), undefined);
  assert.deepEqual(readPageError({ digest: "123456" }), { kind: 500, digest: "123456" });
  for (const error of [null, undefined, "pesan internal", { digest: {} }]) {
    assert.equal(readPageError(error).kind, 500);
    assert.equal(readPageError(error).digest, undefined);
  }
});
