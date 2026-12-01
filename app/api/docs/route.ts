import { NextResponse } from "next/server";
import { allDocs } from "content-collections";

// Every MDX doc as { slug, content }. Reads from the content-collections
// build output instead of walking content/docs at request time, so it works
// on runtimes with no filesystem (Cloudflare Workers).
export async function GET() {
  const docs = allDocs.map((doc) => ({
    slug: doc._meta.path,
    content: doc.body.raw,
  }));
  return NextResponse.json(docs);
}
