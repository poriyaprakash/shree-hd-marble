import { NextRequest } from "next/server";
import { base, sessionHeader } from "@/lib/backend";

const routes = new Set([
  "GET customer/shortlist",
  "POST customer/shortlist",
  "GET customer/inquiries",
  "POST customer/inquiries",
  "GET admin/inquiries",
  "POST admin/inquiries",
  "GET auth/csrf",
  "GET auth/me",
  "GET admin/security/events",
  "POST auth/login",
  "POST auth/forgot-password",
  "POST auth/complete",
  "POST admin/invitations",
  "POST auth/mfa",
  "POST auth/logout",
  "GET public/home",
  "GET public/products",
  "GET public/categories",
  "GET admin/products",
  "POST admin/products",
  "GET admin/categories",
  "POST admin/categories",
  "GET admin/inventory",
  "POST admin/inventory",
]);
type Context = { params: Promise<{ path: string[] }> };

async function forward(req: NextRequest, context: Context) {
  const path = (await context.params).path.join("/");
  const image = /^public\/images\/[a-z0-9_]{1,64}$/.test(path);
  const detail = /^public\/products\/[a-z0-9-]{1,96}$/.test(path);
  if (
    !routes.has(req.method + " " + path) &&
    !(req.method === "GET" && (image || detail))
  )
    return new Response(null, { status: 404 });
  const headers = new Headers(await sessionHeader());
  let body: string | undefined;
  if (req.method === "POST") {
    const origin = req.headers.get("origin");
    const site = req.headers.get("sec-fetch-site");
    if (
      (origin && origin !== req.nextUrl.origin) ||
      (site && site !== "same-origin")
    ) {
      return new Response(null, { status: 403 });
    }
    if (
      !req.headers
        .get("content-type")
        ?.startsWith("application/x-www-form-urlencoded")
    ) {
      return new Response(null, { status: 415 });
    }
    if (
      !req.headers.has("content-length") ||
      Number(req.headers.get("content-length")) > 8192
    ) {
      return new Response(null, { status: 413 });
    }
    headers.set("Content-Type", "application/x-www-form-urlencoded");
    headers.set("X-CSRF-TOKEN", req.headers.get("X-CSRF-TOKEN") ?? "");
    body = await req.text();
  }
  try {
    const upstream = await fetch(
      base + "/" + path + (req.method === "GET" ? req.nextUrl.search : ""),
      {
        method: req.method,
        headers,
        body,
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(20000),
      },
    );
    const outgoing = new Headers({
      "Cache-Control": "private, no-store",
      "Content-Type": image && upstream.ok ? "image/jpeg" : "application/json",
    });
    for (const cookie of upstream.headers.getSetCookie()) {
      if (cookie.startsWith("SESSION=")) outgoing.append("Set-Cookie", cookie);
    }
    return new Response(upstream.body, {
      status: upstream.status,
      headers: outgoing,
    });
  } catch {
    return Response.json(
      { code: "UNAVAILABLE" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
export { forward as GET, forward as POST };
