import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, hasAccess } from "@/lib/access";

/** Every page and API call passes here first. Only the code screen and the build's own files are left out. */
export function middleware(request: NextRequest) {
  if (hasAccess(request.cookies.get(ACCESS_COOKIE)?.value)) return NextResponse.next();
  const { pathname, search } = request.nextUrl;
  if (pathname.startsWith("/api/")) {
    return NextResponse.json(
      { error: "Enter the access code first. Reload the page to see the code screen." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }
  const unlock = new URL("/unlock", request.url);
  unlock.searchParams.set("next", pathname + search);
  return NextResponse.redirect(unlock);
}

export const config = {
  runtime: "nodejs",
  matcher: ["/((?!unlock$|_next/static/|favicon.ico$).*)"],
};
