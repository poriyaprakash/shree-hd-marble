import { cookies } from "next/headers";

const port = Number(process.env.BACKEND_PORT ?? 8080);
if (!Number.isInteger(port) || port < 1 || port > 65535)
  throw Error("Invalid backend port");
export const base = `http://127.0.0.1:${port}/api/v1`;

export async function sessionHeader() {
  const id = (await cookies()).get("SESSION")?.value;
  return id && /^[a-zA-Z0-9+/=_-]{1,128}$/.test(id)
    ? { cookie: "SESSION=" + id }
    : { cookie: "" };
}

export async function read(
  path:
    `customer/${string}` | `public/${string}` | `admin/${string}` | "auth/me",
) {
  const headers = await sessionHeader();
  try {
    return await fetch(base + "/" + path, {
      headers,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(12000),
    });
  } catch {
    return new Response(null, { status: 503 });
  }
}
