import { expect, test } from "bun:test";
import { catalog } from "../src/data/catalog";
import { isFamilyFriendly } from "../src/lib/content-policy";

// O Atlas é family friendly e usado em escolas: nenhuma ficha com viés adulto.
test("todo o catálogo estático passa na política family friendly", () => {
  const reprovados = catalog.filter((c) => !isFamilyFriendly(c)).map((c) => c.id);
  expect(reprovados).toEqual([]);
});

test("ferramentas de conteúdo adulto conhecidas não estão no catálogo", () => {
  const ids = new Set(catalog.map((c) => c.id));
  for (const id of ["crushon", "novelai", "civitai"]) expect(ids.has(id)).toBe(false);
});

test("descobertas com viés adulto são barradas", () => {
  expect(isFamilyFriendly({ id: "x", name: "X", officialUrl: "https://www.crushon.ai/" })).toBe(
    false,
  );
  expect(
    isFamilyFriendly({ id: "y", name: "Y", description: "Chat sem censura para roleplay adulto" }),
  ).toBe(false);
  expect(isFamilyFriendly({ id: "z", name: "Z", description: "Gerador de imagens NSFW" })).toBe(
    false,
  );
  expect(
    isFamilyFriendly({ id: "w", name: "W", description: "Assistente de redação para estudantes" }),
  ).toBe(true);
});
