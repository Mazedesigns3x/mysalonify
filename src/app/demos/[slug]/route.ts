import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-dynamic";

const DEMO_SLUGS = new Set([
  "atelier-barbers",
  "scissor",
  "strop",
  "ace-barbers",
  "silenus",
]);

const DEMO_HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "public, max-age=0, must-revalidate",
};

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { slug } = await context.params;
  const clean = (slug ?? "").trim().toLowerCase();
  if (!DEMO_SLUGS.has(clean)) {
    return new Response("Designvorschau nicht gefunden.", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex, nofollow" },
    });
  }
  const filePath = join(process.cwd(), "content", "framer", "demos", `${clean}.html`);
  const html = await readFile(filePath, "utf8");
  return new Response(html, { status: 200, headers: DEMO_HEADERS });
}
