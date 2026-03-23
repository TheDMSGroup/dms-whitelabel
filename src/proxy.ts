import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getConfigKeyForHost } from "@/app/configs";

export default function proxy(request: NextRequest) {
  const domain = request.headers.get("host") ?? "";
  const requestHeaders = new Headers(request.headers);

  const incomingUrl = new URL(request.url);
  const queryParams = new URLSearchParams(incomingUrl.search);

  if(queryParams.has("domain")) {
    const domainParam = queryParams.get("domain");
    if(domainParam) {
      requestHeaders.set("x-site-domain", domainParam);
      requestHeaders.set("x-site-host", domainParam);
    }
  } else {
    requestHeaders.set("x-site-domain", domain);
    requestHeaders.set("x-site-host", domain);
  }

  if(queryParams.has('subdomain')){
    const subdomainParam = queryParams.get("subdomain");
    if(subdomainParam) {
      requestHeaders.set("x-site-subdomain", subdomainParam);
    }
  }

  console.log('domain header set to:', requestHeaders.get("x-site-domain"));
  console.log('host header set to:', requestHeaders.get("x-site-host"));
  console.log('subdomain header set to:', requestHeaders.get("x-site-subdomain"));

  const devConfigParam =
    process.env.NODE_ENV === "development"
      ? request.nextUrl.searchParams.get("config")
      : null;

  const configKey = devConfigParam ?? getConfigKeyForHost(domain);

  if (configKey) {
    requestHeaders.set("x-site-config", configKey);
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: "/",
};
