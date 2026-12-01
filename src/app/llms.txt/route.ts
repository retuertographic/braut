import { llmsSummary } from "@/components/sites/brautasesores/llms";

/* llms.txt (https://llmstxt.org): summary of the site for language models. */
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsSummary(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
