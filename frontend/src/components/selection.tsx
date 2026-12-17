"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { post } from "@/lib/request";

function slugs(key: string): string[] {
  try {
    const items: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(items)
      ? [
          ...new Set<string>(
            items.filter(
              (x) => typeof x === "string" && /^[a-z0-9-]{1,96}$/.test(x),
            ),
          ),
        ].slice(0, 30)
      : [];
  } catch {
    return [];
  }
}

export function SaveMaterial({
  slug,
  signed,
}: {
  slug: string;
  signed: boolean;
}) {
  const [feedback, setFeedback] = useState("");
  const router = useRouter();
  async function change(compare: boolean) {
    try {
      if (!compare && signed) {
        const result = await post("customer/shortlist", {
          slug,
          action: "add",
        });
        if (!result.ok) {
          setFeedback(
            "Cannot save this stone. Check sign-in and the 30-item limit.",
          );
          return;
        }
        router.refresh();
        setFeedback("Saved to shortlist.");
        return;
      }
      const key = compare ? "compare" : "guest-shortlist";
      const items = slugs(key);
      if (!items.includes(slug)) {
        if (items.length >= (compare ? 3 : 30)) {
          setFeedback("Selection full. Remove an item first.");
          return;
        }
        items.push(slug);
        localStorage.setItem(key, JSON.stringify(items));
      }
      if (compare) router.push("/compare?stones=" + items.join(","));
      else setFeedback("Saved on this device.");
    } catch {
      setFeedback("Unable to save the selection.");
    }
  }
  return (
    <div>
      <div className="flex gap-6 flex-wrap">
        <button className="text-link" onClick={() => change(false)}>
          Save to shortlist
        </button>
        <button className="text-link" onClick={() => change(true)}>
          Compare
        </button>
        <Link href="/shortlist" className="text-link">
          View shortlist
        </Link>
      </div>
      <output className="block mt-2">{feedback}</output>
    </div>
  );
}

export function RemoveComparison({
  items,
  slug,
}: {
  items: string[];
  slug: string;
}) {
  const router = useRouter();
  return (
    <button
      className="underline py-3"
      onClick={() => {
        const next = items.filter((s) => s !== slug);
        localStorage.setItem("compare", JSON.stringify(next));
        router.replace("/compare?stones=" + next.join(","));
      }}
    >
      Remove
    </button>
  );
}

export function DeviceList({ signed }: { signed: boolean }) {
  const [items, setItems] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  const router = useRouter();
  useEffect(() => {
    let live = true;
    const merge = async () => {
      const stored = slugs("guest-shortlist");
      if (!signed) {
        if (live) setItems(stored);
        return;
      }
      for (const slug of stored) {
        if (!live) return;
        const result = await post("customer/shortlist", {
          slug,
          action: "add",
        });
        if (result.ok)
          localStorage.setItem(
            "guest-shortlist",
            JSON.stringify(slugs("guest-shortlist").filter((v) => v !== slug)),
          );
        else setFailed(true);
      }
      if (live && stored.length) router.refresh();
    };
    Promise.resolve()
      .then(merge)
      .catch(() => setFailed(true));
    return () => {
      live = false;
    };
  }, [router, signed]);
  return (
    <>
      {failed && (
        <p role="alert">
          Some items could not be merged. The remaining selection is on this
          device.
        </p>
      )}
      {items.map((slug) => (
        <div key={slug} className="row-link">
          <Link href={"/collections/" + slug}>{slug.replaceAll("-", " ")}</Link>
          <button
            onClick={() => {
              const filtered = items.filter((v) => v !== slug);
              localStorage.setItem("guest-shortlist", JSON.stringify(filtered));
              setItems(filtered);
            }}
          >
            Remove
          </button>
        </div>
      ))}
    </>
  );
}
