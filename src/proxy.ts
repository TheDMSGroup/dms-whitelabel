import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getConfigKeyForHost } from "@/app/configs";

const normalizeHostInput = (value: string): string => {
  const trimmed = value.trim().toLowerCase().split(":")[0].replace(/^www\./, "");

  if (!trimmed) {
    return "";
  }

  try {
    return new URL(trimmed).hostname;
  } catch {
    // Intentionally try parsing as a host-like value below.
    console.log("Failed to parse as URL, trying host-like parsing:", trimmed);
  }

  try {
    return new URL(`http://${trimmed}`).hostname;
  } catch {
    return trimmed
      .split("/")[0]
      .split("?")[0]
      .split("#")[0]
      .split(":")[0]
      .replace(/^www\./, "");
  }
};

const getSubdomainFromHost = (host: string): string | null => {
  const parts = host.split(".");
  if (parts.length > 2) {
    return parts.slice(0, -2).join(".");
  }
  return null;
};

export default function proxy(request: NextRequest) {
  const rawHost = request.headers.get("host") ?? "";
  const host = normalizeHostInput(rawHost);
  const requestHeaders = new Headers(request.headers);

  const incomingUrl = new URL(request.url);
  const queryParams = new URLSearchParams(incomingUrl.search);
  const domainParam = queryParams.get("domain") ?? "";
  const resolvedDomain = normalizeHostInput(domainParam || rawHost);

  if (resolvedDomain) {
    requestHeaders.set("x-site-domain", resolvedDomain);
    requestHeaders.set("x-site-host", resolvedDomain);
  }

  const subdomain =
    getSubdomainFromHost(resolvedDomain || host) ??
    queryParams.get("subdomain") ??
    null;
  if (subdomain) {
    requestHeaders.set("x-site-subdomain", subdomain);
  }

  const devConfigParam =
    process.env.NODE_ENV === "development"
      ? request.nextUrl.searchParams.get("config")
      : null;

  const configKey =
    devConfigParam ?? getConfigKeyForHost(resolvedDomain || host);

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
