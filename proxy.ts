import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intlMiddleware = createIntlMiddleware(routing);

export async function proxy(request: NextRequest) {
  // 1. Run the next-intl middleware first — it handles locale detection,
  //    the `/` → `/en` redirect, and sets the locale cookie.
  //    If it returns a redirect (e.g. for `/`), we return it immediately.
  const intlResponse = intlMiddleware(request);

  // If next-intl wants to redirect (e.g. `/` → `/en`), honour that.
  if (intlResponse.status >= 300 && intlResponse.status < 400) {
    return intlResponse;
  }

  // 2. Run the Supabase auth logic, but on the response next-intl produced
  //    (so the locale cookie is preserved).
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Protect /dashboard routes — must be logged in.
  // Note: with next-intl, the path is `/<locale>/dashboard`, so we check
  // for the dashboard segment anywhere in the path, not just at the start.
  const pathname = request.nextUrl.pathname;
  const isDashboard = /^\/[a-z]{2}\/dashboard/.test(pathname) || pathname.startsWith("/dashboard");

  if (!user && isDashboard) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // Merge cookies from the Supabase response into the intl response so
  // both the locale cookie and the auth cookies survive.
  intlResponse.headers.forEach((value, key) => {
    if (key.toLowerCase() === "set-cookie") {
      // next-intl already set its cookie — leave it
    }
  });
  supabaseResponse.cookies.getAll().forEach((cookie) => {
    intlResponse.cookies.set(cookie);
  });

  return intlResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};