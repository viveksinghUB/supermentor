import { isOfficialFile } from "@/lib/books";

// NCERT's site answers slowly, and may not answer servers outside India, so this runs in Mumbai.
export const preferredRegion = "bom1";
export const maxDuration = 60;

const MAX_BYTES = 4_400_000; // Vercel's limit for one answer is 4.5 MB

/**
 * Passes on one of the official chapter PDFs listed in lib/books, unchanged. NCERT's website policy allows
 * free reproduction with credit; the reader shows that credit. The copy is cached, so NCERT is rarely asked.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (!isOfficialFile(file)) return Response.json({ error: "No such book." }, { status: 404 });
  try {
    const answer = await fetch(`https://ncert.nic.in/textbook/pdf/${file}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(50_000),
    });
    if (!answer.ok) throw new Error(`status ${answer.status}`);
    // Read in full before answering, so a download that breaks off is never cached.
    const data = await answer.arrayBuffer();
    if (data.byteLength > MAX_BYTES) throw new Error(`too large: ${data.byteLength} bytes`);
    if (!new TextDecoder("latin1").decode(data.slice(0, 1024)).includes("%PDF-")) throw new Error("not a PDF");
    return new Response(data, {
      headers: {
        "Content-Type": "application/pdf",
        "Cache-Control": "private, max-age=0",
        "Vercel-CDN-Cache-Control": "max-age=2592000, stale-while-revalidate=2592000",
      },
    });
  } catch (error) {
    console.error(`NCERT file ${file} failed:`, error instanceof Error ? error.message : "unknown");
    return Response.json({ error: "NCERT's site did not answer." }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
