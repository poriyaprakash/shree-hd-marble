import { read } from "./backend";
import { redirect, notFound } from "next/navigation";

export type Person = { email: string; roles: string[]; permissions?: string[] };
export type Category = {
  slug: string;
  name: string;
  description: string;
  image: string;
  position: number;
  published: boolean;
  version: number;
};
export type Product = {
  slug: string;
  code: string;
  name: string;
  category: string;
  description: string;
  colour: string;
  pattern: string;
  origin: string;
  image: string;
  availability: string;
  care: string;
  featured: boolean;
  fresh: boolean;
  sample: boolean;
  attributes: Record<string, string[]>;
};
export type Listing = {
  items: Product[];
  page: number;
  pages: number;
  total: number;
  next: boolean;
  previous: boolean;
};
export async function get<T>(path: Parameters<typeof read>[0]): Promise<T> {
  const result = await read(path);
  if (result.status === 401 || result.status === 403) redirect("/");
  if (result.status === 404) notFound();
  if (!result.ok) throw Error("Temporarily unavailable");
  return result.json();
}
export async function visitor(): Promise<Person | null> {
  const identity = await read("auth/me");
  return identity.ok ? identity.json() : null;
}
export function single(params: Record<string, string | string[] | undefined>) {
  const query = new URLSearchParams();
  for (const [name, value] of Object.entries(params)) {
    if (typeof value === "string" && value.trim() && value.length <= 120)
      query.set(name, value.trim());
  }
  return query;
}
