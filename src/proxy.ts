import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE_NAME } from "@/services/i18n/constants";
import { getLocalizedPath, getPreferredLocale } from "@/services/i18n/utils";

export const proxy = (request: NextRequest) => {
  if (request.nextUrl.pathname !== "/") return;

  const locale = getPreferredLocale(
    request.headers.get("accept-language"),
    request.cookies.get(LOCALE_COOKIE_NAME)?.value,
  );
  const localizedUrl = request.nextUrl.clone();
  localizedUrl.pathname = getLocalizedPath("/", locale);

  const response = NextResponse.redirect(localizedUrl);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
};

export const config = {
  matcher: "/",
};
