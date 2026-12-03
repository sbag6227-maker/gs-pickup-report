// 팀 공유 형광펜 (/api/highlights) — Netlify Blobs 'team-highlights' 저장소의 'hl' 항목(배열)을 읽고 쓴다.
import { getStore } from "@netlify/blobs";
import { randomUUID } from "node:crypto";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
const KEY = "hl";
const clean = (s, max) => String(s ?? "").slice(0, max);

export default async (req) => {
  const store = getStore({ name: "team-highlights", consistency: "strong" });
  const list = (await store.get(KEY, { type: "json" }).catch(() => null)) || [];

  if (req.method === "GET") return json(list);

  if (req.method === "POST") {
    const body = await req.json().catch(() => ({}));
    const text = clean(body.text, 2000);
    if (!text.trim()) return json({ error: "text required" }, 400);
    const h = { id: randomUUID(), text, prefix: clean(body.prefix, 200), suffix: clean(body.suffix, 200), createdAt: new Date().toISOString() };
    list.push(h);
    await store.setJSON(KEY, list);
    return json(h, 201);
  }

  if (req.method === "DELETE") {
    const id = new URL(req.url).searchParams.get("id");
    if (!id) return json({ error: "id required" }, 400);
    const next = list.filter((h) => h.id !== id);
    await store.setJSON(KEY, next);
    return json({ ok: true, removed: list.length - next.length });
  }

  return json({ error: "method not allowed" }, 405);
};

export const config = { path: "/api/highlights" };
