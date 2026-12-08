import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchPdf } from "./pdfDownload";

afterEach(() => vi.unstubAllGlobals());

describe("PDF downloads", () => {
  it("rejects HTML even when the server returns success", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, blob: async () => ({ slice: () => ({ text: async () => "<!doc" }) }) }));
    await expect(fetchPdf("https://example.com/book.pdf")).rejects.toThrow("did not return a PDF");
  });

  it("accepts actual PDF bytes and uses the PDF content type", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, blob: async () => ({ slice: () => ({ text: async () => "%PDF-" }) }) }));
    await expect(fetchPdf("https://example.com/book.pdf")).resolves.toHaveProperty("type", "application/pdf");
  });

  it("rejects unsuccessful responses", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    await expect(fetchPdf("https://example.com/book.pdf")).rejects.toThrow("could not be loaded");
  });
});