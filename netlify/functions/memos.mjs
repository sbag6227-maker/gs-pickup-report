// 팀 공유 메모 (/api/memos) — Netlify Blobs 'team-memos' 저장소의 memo/<id> 항목을 읽고 쓴다.
import { getStore } from "@netlify/blobs";
import { randomUUID, createHash } from "node:crypto";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
const PUBLIC = ["id", "author", "text", "parentId", "createdAt", "updatedAt"];
const pub = (m) => Object.fromEntries(PUBLIC.filter((k) => m[k] !== undefined).map((k) => [k, m[k]]));
const sha = (t) => createHash("sha256").update(String(t)).digest("hex");
function owns(m, token) {
  if (!token) return false;
  if (m.token) return m.token === token;
  if (m.tokenHash) return m.tokenHash === sha(token);
  return false;
}
const clean = (s, max) => String(s ?? "").trim().slice(0, max);

export default async (req) => {
  const store = getStore({ name: "team-memos", consistency: "strong" });
  const url = new URL(req.url);
  const id = url.searchParams.get("id");

  if (req.method === "GET") {
    const { blobs } = await store.list({ prefix: "memo/" });
    const all = (await Promise.all(blobs.map((b) => store.get(b.key, { type: "json" }).catch(() => null)))).filter(Boolean);
    all.sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    return json(all.map(pub));
  }

  if (req.method === "POST") {
    const body = await req.json().catch(() => ({}));
    const text = clean(body.text, 5000);
    if (!text) return json({ error: "text required" }, 400);
    const memo = {
      id: randomUUID(),
      author: clean(body.author, 40) || "익명",
      text,
      parentId: body.parentId ? clean(body.parentId, 80) : null,
      createdAt: new Date().toISOString(),
      token: randomUUID(),
    };
    await store.setJSON("memo/" + memo.id, memo);
    return json({ ...pub(memo), token: memo.token }, 201);
  }

  if (!id) return json({ error: "id required" }, 400);
  const memo = await store.get("memo/" + id, { type: "json" });
  if (!memo) return json({ error: "not found" }, 404);

  if (req.method === "PUT") {
    const body = await req.json().catch(() => ({}));
    if (!owns(memo, body.token)) return json({ error: "forbidden" }, 403);
    const text = clean(body.text, 5000);
    if (!text) return json({ error: "text required" }, 400);
    memo.text = text;
    memo.updatedAt = new Date().toISOString();
    await store.setJSON("memo/" + id, memo);
    return json(pub(memo));
  }

  if (req.method === "DELETE") {
    if (!owns(memo, url.searchParams.get("token"))) return json({ error: "forbidden" }, 403);
    await store.delete("memo/" + id);
    return json({ ok: true });
  }

  return json({ error: "method not allowed" }, 405);
};

export const config = { path: "/api/memos" };
