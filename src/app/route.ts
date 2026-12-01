import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-dynamic";

function buildHeaders() {
  const allowIndexing = process.env.ENABLE_INDEXING === "true";
  return {
    "Content-Type": "text/html; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Frame-Options": "DENY",
    "X-Robots-Tag": allowIndexing ? "index, follow" : "noindex, nofollow",
    "Cache-Control": "public, max-age=0, must-revalidate",
  };
}

export async function GET() {
  const filePath = join(process.cwd(), "content", "framer", "home.html");
  const html = await readFile(filePath, "utf8");
  return new Response(html, { status: 200, headers: buildHeaders() });
}
