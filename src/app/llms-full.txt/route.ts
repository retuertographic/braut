import { llmsFull } from "@/components/sites/brautasesores/llms";

/* llms-full.txt: the full text of the site in one Markdown document. */
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsFull(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
