export async function post(path: string, fields: Record<string, string>) {
  const bootstrap = await fetch("/api/v1/auth/csrf", { cache: "no-store" });
  if (!bootstrap.ok) throw Error("Session unavailable");
  const { token } = await bootstrap.json();
  return fetch("/api/v1/" + path, {
    method: "POST",
    body: new URLSearchParams(fields),
    headers: { "X-CSRF-TOKEN": token },
    cache: "no-store",
  });
}
