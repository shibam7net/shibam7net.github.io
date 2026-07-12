/**
 * Proxies image URLs through our edge function to bypass
 * hotlink protection, CORS blocks, and missing Referer headers.
 */

import { SUPABASE_URL } from "@/integrations/supabase/client";

const PROXY_BASE = `${SUPABASE_URL}/functions/v1/image-proxy`;

/** Domains known to block direct hotlinking */
const BLOCKED_DOMAINS = [
  "26sep.net",
  "sahafah24.net",
  "sahafa.net",
  "almasdaronline.com",
  "adenalghad.net",
  "almashhadalaraby.com",
  "yemenipress.net",
  "newsyemen.net",
  "pbs.twimg.com",
];

function needsProxy(url: string): boolean {
  try {
    const hostname = new URL(url).hostname.replace(/^www\./, "");
    return BLOCKED_DOMAINS.some((d) => hostname.includes(d));
  } catch {
    return false;
  }
}

export function proxyImageUrl(url: string): string {
  if (!url) return url;
  if (needsProxy(url)) {
    return `${PROXY_BASE}?url=${encodeURIComponent(url)}`;
  }
  return url;
}
