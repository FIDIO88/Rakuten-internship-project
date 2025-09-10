import type { NextRequest } from "next/server";
const HONO_ORIGIN = "http://localhost:4000";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ path?: string[] }> }
) {
  const params = await context.params;
  return proxy(req, params);
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ path?: string[] }> }
) {
  const params = await context.params;
  return proxy(req, params);
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ path?: string[] }> }
) {
  const params = await context.params;
  return proxy(req, params);
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ path?: string[] }> }
) {
  const params = await context.params;
  return proxy(req, params);
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ path?: string[] }> }
) {
  const params = await context.params;
  return proxy(req, params);
}

export async function OPTIONS(
  req: NextRequest,
  context: { params: Promise<{ path?: string[] }> }
) {
  const params = await context.params;
  return proxy(req, params);
}

export async function HEAD(
  req: NextRequest,
  context: { params: Promise<{ path?: string[] }> }
) {
  const params = await context.params;
  return proxy(req, params);
}
function buildForwardHeaders(req: Request) {
  const src = req.headers;
  const header = new Headers();

  const pass = [
    "cookie",
    "authorization",
    "content-type",
    "accept",
    "accept-language",
    "user-agent",
    "sec-ch-ua",
    "sec-ch-ua-platform",
    "sec-ch-ua-mobile",
    "sec-ch-prefers-color-scheme",
    "x-forwarded-for",
    "x-request-id",
  ] as const;

  for (const k of pass) {
    const v = src.get(k);
    if (v) header.set(k, v);
  }
  return header;
}

async function proxy(req: Request, { path }: { path?: string[] }) {
  const url = new URL(req.url);
  const upstream = `${HONO_ORIGIN}/api${path?.length ? `/${path.map(encodeURIComponent).join("/")}` : ""}${url.search}`;

  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), 20_000);

  try {
    const res = await fetch(upstream, {
      method: req.method,
      headers: buildForwardHeaders(req),
      body:
        req.method === "GET" ||
        req.method === "HEAD" ||
        req.method === "OPTIONS"
          ? undefined
          : (req.body ?? undefined),
      cache: "no-store",
      signal: ac.signal,
      // @ts-expect-error Node.js Fetch 拡張
      duplex: "half",
    }).finally(() => clearTimeout(t));

    // 上流の Set-Cookie などはそのまま透過
    return new Response(res.body, {
      status: res.status,
      headers: new Headers(res.headers),
    });
  } catch (e) {
    console.error(e);
    const isAbort = e instanceof Error && e.name === "AbortError";
    const status = isAbort ? 504 : 502;
    return new Response(isAbort ? "Timeout" : "BadGateway", { status });
  } finally {
    clearTimeout(t);
  }
}
