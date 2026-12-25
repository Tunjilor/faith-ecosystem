import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_COOKIE as COOKIE,
  LOCALE_HEADER,
  ROUTE_PATH_HEADER,
  isTranslatedRoute,
} from "@/lib/i18n/config";
const LEGACY_REDIRECTS: Record<string, string> = {
  "/Verse": "/verse",
  "/Blog": "/blog",
  "/Home": "/",
  "/home": "/",
  "/Courses": "/",
  "/WeeklyDevotional": "/daily-devotional",
  "/Search": "/tools/bible-search",
  "/bible-quiz": "/biblequiz",
  "/sign-in": "/login",
  // Premium/pricing/refund pages were removed (site is fully free); send old links and bookmarks home.
  "/premium": "/",
  "/pricing": "/",
  "/refund": "/",
  "/Refund": "/",
};
function hasLocalePrefix(pathname: string) {
  return LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
}
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname in LEGACY_REDIRECTS) {
    const url = request.nextUrl.clone();
    url.pathname = LEGACY_REDIRECTS[pathname];
    return NextResponse.redirect(url, 301);
  }
  if (pathname.startsWith("/Blog/")) {
    const url = request.nextUrl.clone();
    url.pathname = "/blog/" + pathname.slice("/Blog/".length);
    return NextResponse.redirect(url, 301);
  }
  if (
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/api/") ||
    pathname.match(/\.(ico|png|jpg|jpeg|svg|webp|woff|woff2|txt|xml|json|js|css)$/)
  ) {
    return NextResponse.next();
  }
  if (hasLocalePrefix(pathname)) {
    const locale = LOCALES.find(
      (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
    ) ?? DEFAULT_LOCALE;
    const stripped = pathname.replace(`/${locale}`, "") || "/";
    if (locale === DEFAULT_LOCALE) {
      const url = request.nextUrl.clone();
      url.pathname = stripped;
      return NextResponse.redirect(url, 301);
    }
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set(LOCALE_HEADER, locale);
    requestHeaders.set(ROUTE_PATH_HEADER, stripped);
    // Keep the query: /es/reset-password?token=... needs it during server rendering.
    const target = new URL(stripped, request.url);
    target.search = request.nextUrl.search;
    const response = NextResponse.rewrite(target, {
      request: { headers: requestHeaders },
    });
    // Untranslated pages under /es render English content; keep them out of
    // search indexes until they join TRANSLATED_ROUTES. Links stay followable.
    if (!isTranslatedRoute(stripped)) {
      response.headers.set("X-Robots-Tag", "noindex, follow");
    }
    response.cookies.set(COOKIE, locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    return response;
  }
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(LOCALE_HEADER, DEFAULT_LOCALE);
  requestHeaders.set(ROUTE_PATH_HEADER, pathname);
  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  response.cookies.set(COOKIE, DEFAULT_LOCALE, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  return response;
}
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|brand|manifest.json|sw.js|offline.html).*)"],
};
