import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

/**
 * On-demand revalidation endpoint.
 *
 * Call this to force the site to re-fetch projects from GitHub immediately
 * (instead of waiting for the hourly ISR window). Wire it to a GitHub webhook
 * or the included GitHub Actions workflow so a push instantly refreshes
 * the projects on your portfolio.
 *
 *   POST /api/revalidate?secret=YOUR_REVALIDATE_SECRET
 */
export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");

  if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ revalidated: false, message: "Invalid secret" }, { status: 401 });
  }

  revalidatePath("/");
  revalidatePath("/projects");

  return NextResponse.json({
    revalidated: true,
    paths: ["/", "/projects"],
    now: Date.now(),
  });
}
