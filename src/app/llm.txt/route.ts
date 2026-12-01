import { llmsSummary } from "@/components/sites/brautasesores/llms";

/* Alias of /llms.txt for clients that request the singular name. */
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsSummary(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
