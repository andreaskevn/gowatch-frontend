import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("jwt"); // ambil cookie JWT dari request

  // List halaman yang butuh login
  const protectedRoutes = ["/catalog", "/profile", "/movies"];

  const isProtected = protectedRoutes.some((path) =>
    req.nextUrl.pathname.startsWith(path)
  );

  if (isProtected && !token) {
    // Kalau route butuh login dan ga ada cookie -> redirect ke login
    const loginUrl = new URL("/auth/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// Middleware aktif di semua route
export const config = {
  matcher: ["/catalog/:path*", "/profile/:path*", "/movies/:path*"],
};
