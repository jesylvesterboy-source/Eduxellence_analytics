import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intlMiddleware = createIntlMiddleware(routing);
const localeRe = new RegExp(`^/(${routing.locales.join("|")})(?=/|$)`);

// Pages that live outside app/[locale]: no language prefix is added to them.
const UNLOCALIZED = ["/login", "/signup", "/admin/login", "/dashboard", "/sitemap"];
const isUnlocalized = (p: string) =>
  UNLOCALIZED.some((base) => p === base || p.startsWith(base + "/"));

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const unlocalized = isUnlocalized(pathname);

  const intlResponse = unlocalized ? NextResponse.next() : intlMiddleware(request);
  if (!unlocalized && intlResponse.status >= 300 && intlResponse.status < 400) {
    return intlResponse;
  }

  const stripped = pathname.replace(localeRe, "") || "/";
  const isDashboard =
    stripped === "/dashboard" || stripped.startsWith("/dashboard/");

  // Public pages (/terms, /privacy, /refund, ...) never touch Supabase.
  if (!isDashboard) return intlResponse;

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            intlResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return intlResponse;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};