import { expect, test } from "bun:test";
import { buildRss, escapeXml, prepareEntries } from "../src/lib/feed";

const entry = (id: string, date: string, title = id) => ({
  id,
  title,
  path: `/ia/${id}`,
  summary: `Resumo de ${id}`,
  date,
});

test("XML: caracteres especiais e de controle são tratados", () => {
  expect(escapeXml(`A & B <c> "d" 'e'${String.fromCharCode(7)}`)).toBe(
    "A &amp; B &lt;c&gt; &quot;d&quot; &apos;e&apos;",
  );
});

test("entradas: mais novas primeiro, sem repetição, datas inválidas fora, com limite", () => {
  const out = prepareEntries(
    [
      entry("a", "2026-11-01"),
      entry("b", "2026-11-10T08:00:00Z"),
      entry("a", "2026-10-01"),
      entry("x", "data ruim"),
    ],
    10,
  );
  expect(out.map((e) => e.id)).toEqual(["b", "a"]);
  expect(out[1].date).toBe("2026-11-01");
  const many = Array.from({ length: 60 }, (_, i) => entry(`t${i}`, "2026-11-01"));
  expect(prepareEntries(many, 40).length).toBe(40);
});

test("RSS: estrutura válida, links absolutos e conteúdo escapado", () => {
  const xml = buildRss(
    [entry("chatgpt", "2026-11-11", "ChatGPT & cia <teste>")],
    new Date("2026-11-12T00:00:00Z"),
  );
  expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
  expect(xml).toContain("<language>pt-BR</language>");
  expect(xml).toContain("<link>https://atlasdaia.com/ia/chatgpt</link>");
  expect(xml).toContain("<title>ChatGPT &amp; cia &lt;teste&gt;</title>");
  expect(xml).toContain("<pubDate>Wed, 11 Nov 2026 00:00:00 GMT</pubDate>");
  expect(xml.match(/<item>/g)?.length).toBe(1);
  expect(xml.match(/<\/item>/g)?.length).toBe(1);
  expect(buildRss([]).includes("<item>")).toBe(false);
});
