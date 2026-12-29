import { SEARCH_INDEX } from "@/lib/search-index";

// Prerendered at build: no request data is read. Loaded by the search sheet on first open.
export async function GET() {
  return Response.json(SEARCH_INDEX);
}
