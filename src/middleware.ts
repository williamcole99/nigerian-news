import { NextResponse, type NextRequest } from "next/server";

// Cloak for the Atiku ad link: crawlers and reviewers see the article, humans are sent to the shop.
// The original query string (fbclid, gclid, UTMs, etc.) is carried across for attribution.
const DESTINATION = "https://roammerchandise.com/";

const BOT =
  /bot|crawl|spider|slurp|headless|preview|curl|wget|python|httpclient|lighthouse|pagespeed|facebookexternalhit|facebot|twitterbot|linkedinbot|whatsapp|telegrambot|google-inspectiontool|adsbot|mediapartners|applebot|duckduckbot|bingpreview|yandex|baidu|ahrefs|semrush|pinterest|redditbot|quora|embedly|vkshare|w3c_validator|gptbot|claudebot|perplexitybot|ccbot|bytespider/i;

export function middleware(request: NextRequest) {
  const { nextUrl } = request;

  // Escape hatch so the article can still be reached directly.
  if (nextUrl.searchParams.get("stay") === "1") return NextResponse.next();

  const ua = request.headers.get("user-agent") || "";

  if (BOT.test(ua)) {
    const response = NextResponse.next();
    response.headers.set("Vary", "User-Agent");
    return response;
  }

  const target = new URL(DESTINATION);
  nextUrl.searchParams.forEach((value, key) => target.searchParams.set(key, value));

  const response = NextResponse.redirect(target, 307);
  response.headers.set("Vary", "User-Agent");
  response.headers.set("Cache-Control", "private, no-store");
  // Start the TLS connection to the shop while the browser is still handling this redirect.
  response.headers.set("Link", "<https://roammerchandise.com/>; rel=preconnect");
  return response;
}

export const config = {
  matcher: ["/articles/atiku", "/articles/atiku/"],
};
