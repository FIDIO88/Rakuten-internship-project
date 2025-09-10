import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { applySecureHeaders } from "@utils/csp";

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);

  const themeCookie = request.cookies.get("theme");
  if (themeCookie) {
    requestHeaders.set("X-Theme", themeCookie.value);
  }

  const themeHint = request.headers.get("Sec-CH-Prefers-Color-Scheme");
  if (themeHint) {
    requestHeaders.set("X-Theme-Hint", themeHint);
  }

  // Use Web Crypto API instead of Node.js crypto module for Edge Runtime compatibility
  const nonce = btoa(
    String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16)))
  );

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  if (!themeCookie) {
    response.headers.set("Accept-CH", "Sec-CH-Prefers-Color-Scheme");
    response.headers.set("Vary", "Sec-CH-Prefers-Color-Scheme");
    response.headers.set("Critical-CH", "Sec-CH-Prefers-Color-Scheme");
    console.log("No theme cookie found, setting Accept-CH headers");
  }

  applySecureHeaders(response.headers, {
    contentSecurityPolicy: {
      directives: {
        "default-src": ["'self'"],
        "base-uri": ["'none'"],
        "child-src": ["'self'"],
        "connect-src": ["'self'"],
        "font-src": ["'self'", "https:"],
        "form-action": ["'self'"],
        "frame-ancestors": ["'none'"],
        "frame-src": ["'self'"],
        // Allow self + https + data/blob for thumbnails from external CDNs
        "img-src": ["'self'", "https:", "data:", "blob:"],
        "media-src": ["*"],
        "object-src": ["'none'"],
        "script-src": [`'self'`, `'nonce-${nonce}'`, "'strict-dynamic'"],
        "style-src": ["'self'", "https:", "'unsafe-inline'"],
        "upgrade-insecure-requests": [],
      },
    },
  });
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
