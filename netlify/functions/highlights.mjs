// 팀 공유 형광펜 (/api/highlights) — Netlify Blobs 'team-highlights' 저장소의 hl/<id> 항목을 읽고 쓴다.
import { getStore } from "@netlify/blobs";
import { randomUUID } from "node:crypto";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
const clean = (s, max) => String(s ?? "").slice(0, max);

export default async (req) => {
  const store = getStore({ name: "team-highlights", consistency: "strong" });

  if (req.method === "GET") {
    const { blobs } = await store.list({ prefix: "hl/" });
    const all = (await Promise.all(blobs.map((b) => store.get(b.key, { type: "json" }).catch(() => null)))).filter(Boolean);
    all.sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    return json(all);
  }

  if (req.method === "POST") {
    const body = await req.json().catch(() => ({}));
    const text = clean(body.text, 2000);
    if (!text.trim()) return json({ error: "text required" }, 400);
    const h = { id: randomUUID(), text, prefix: clean(body.prefix, 200), suffix: clean(body.suffix, 200), createdAt: new Date().toISOString() };
    await store.setJSON("hl/" + h.id, h);
    return json(h, 201);
  }

  if (req.method === "DELETE") {
    const id = new URL(req.url).searchParams.get("id");
    if (!id) return json({ error: "id required" }, 400);
    await store.delete("hl/" + id);
    return json({ ok: true });
  }

  return json({ error: "method not allowed" }, 405);
};

export const config = { path: "/api/highlights" };
