
// Gera public/data/videos.json a partir dos feeds RSS públicos dos canais do YouTube
// já usados pelo Atlas (sem chave de API, sem servidor). Pode ser reexecutado pelo
// workflow de atualização de dados; se um feed falhar, mantém os vídeos anteriores.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "public/data/videos.json");
const MANIFEST = path.join(ROOT, "public/data/manifest.json");

const CHANNELS = [
  { name: "Two Minute Papers", id: "UCbfYPyITQ-7l4upoX8nvctg" },
  { name: "AI Explained", id: "UCNJ1Ymd5yFuUPtn21xtRbbw" },
  { name: "Yannic Kilcher", id: "UCZHmQk67mSJgfCCTn7xBfew" },
  { name: "Matt Wolfe", id: "UChpleBmo18P08aKCIgti38g" },
];

const CURATED = [
  {
    videoId: "WXuK6gekU1Y",
    title: "AlphaGo — Documentário oficial",
    channel: "Linha do tempo",
    published: "2020-03-13T00:00:00+00:00",
    curated: true,
  },
];

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

async function fetchChannel(ch) {
  try {
    const res = await fetch("https://www.youtube.com/feeds/videos.xml?channel_id=" + ch.id, {
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return null;
    const xml = await res.text();
    return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
      .map((m) => {
        const b = m[1];
        const videoId = (b.match(/<yt:videoId>([^<]+)/) || [])[1];
        const title = decode((b.match(/<title>([^<]*)/) || [])[1] || "");
        const published = (b.match(/<published>([^<]+)/) || [])[1] || "";
        return videoId ? { videoId, title, channel: ch.name, published } : null;
      })
      .filter(Boolean);
  } catch {
    return null;
  }
}

const previous = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")).items || [] : [];
const news = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/news.json"), "utf8")).items || [];
const fromNews = news
  .filter((n) => n.kind === "video" && n.videoId)
  .map((n) => ({
    videoId: n.videoId,
    title: n.title,
    channel: String(n.source || "").replace(/^YouTube · /, ""),
    published: n.published || "",
  }));

const fetched = await Promise.all(CHANNELS.map(fetchChannel));
const fresh = fetched.flatMap((x) => x || []);
console.log("feeds ok:", fetched.filter(Boolean).length + "/" + CHANNELS.length, "| vídeos novos:", fresh.length);

const seen = new Set();
const items = [];
for (const v of [...CURATED, ...fresh, ...fromNews, ...previous]) {
  if (!/^[\w-]{11}$/.test(v.videoId) || seen.has(v.videoId)) continue;
  seen.add(v.videoId);
  items.push({
    videoId: v.videoId,
    title: v.title,
    channel: v.channel,
    published: v.published || "",
    link: "https://www.youtube.com/watch?v=" + v.videoId,
    ...(v.curated ? { curated: true } : {}),
  });
}
items.sort((a, b) => Number(Boolean(b.curated)) - Number(Boolean(a.curated)) || String(b.published).localeCompare(String(a.published)));

const payload = { updatedAt: new Date().toISOString().slice(0, 10), items };
const json = JSON.stringify(payload);
fs.writeFileSync(OUT, json);

const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
manifest.files["videos.json"] = {
  sha256: crypto.createHash("sha256").update(json).digest("hex"),
  bytes: Buffer.byteLength(json, "utf8"),
  count: items.length,
};
manifest.counts.videos = items.length;
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log("public/data/videos.json:", items.length, "vídeos");
