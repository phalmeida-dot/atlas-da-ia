// Filtro simples de palavras ofensivas em PT-BR (e algumas EN).
// Verifica também variações com leetspeak básico (3->e, 1->i/l, 0->o, 4->a, 5->s, @->a, $->s).

const BANNED = [
  // xingamentos clássicos PT-BR
  "caralho", "porra", "merda", "buceta", "boceta", "puta", "putao", "putona",
  "viado", "viadinho", "veado", "bicha", "cu", "cuzao", "cuzinho",
  "fdp", "filhodaputa", "filhadaputa", "filho da puta", "filha da puta",
  "vagabundo", "vagabunda", "otario", "otaria", "imbecil", "babaca",
  "arrombado", "arrombada", "desgracado", "desgracada",
  "pinto", "pica", "rola", "piroca", "punheta", "punheteiro",
  "corno", "cornudo", "trouxa", "retardado", "retardada", "mongol", "mongoloide",
  "macaco", "preto safado", "negao safado", "viadagem", "putaria",
  "vadia", "piranha", "safado", "safada", "escroto", "escrota",
  // discriminatórios
  "racista", "nazista", "hitler", "fascista", "homofobico", "homofobica",
  // EN comuns
  "fuck", "fucker", "shit", "bitch", "asshole", "nigger", "nigga", "faggot", "cunt", "dick", "pussy", "slut", "whore",
  // admin / impersonação
  "admin", "administrator", "moderator", "root", "system", "lovable", "atlas",
];

function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove acentos
    .replace(/[@4]/g, "a")
    .replace(/[3]/g, "e")
    .replace(/[1!|]/g, "i")
    .replace(/[0]/g, "o")
    .replace(/[5$]/g, "s")
    .replace(/[7]/g, "t")
    .replace(/[^a-z0-9 ]+/g, ""); // remove pontuação/símbolos
}

export function isOffensive(nickname: string): boolean {
  const n = normalize(nickname);
  if (!n) return false;
  // colapsa repetições (puuuuta -> puta)
  const collapsed = n.replace(/(.)\1{2,}/g, "$1$1");
  const candidates = [n, collapsed, n.replace(/\s+/g, "")];
  for (const c of candidates) {
    for (const word of BANNED) {
      const w = word.replace(/\s+/g, "");
      if (c === w) return true;
      // palavra como substring com fronteira de não-letra
      const re = new RegExp(`(^|[^a-z])${w}([^a-z]|$)`);
      if (re.test(c)) return true;
      // ou se ocupa >70% do nick curto
      if (c.includes(w) && w.length >= 4 && w.length / c.length >= 0.7) return true;
    }
  }
  return false;
}

export function validateNickname(nickname: string): { ok: true } | { ok: false; reason: string } {
  const trimmed = nickname.trim();
  if (!trimmed) return { ok: false, reason: "Digite um nickname." };
  if (trimmed.length < 2) return { ok: false, reason: "Mínimo de 2 caracteres." };
  if (trimmed.length > 24) return { ok: false, reason: "Máximo de 24 caracteres." };
  if (!/^[A-Za-zÀ-ÿ0-9 ._-]+$/.test(trimmed))
    return { ok: false, reason: "Use apenas letras, números, espaço, ponto, hífen ou underline." };
  if (isOffensive(trimmed))
    return { ok: false, reason: "Nicks ofensivos, palavrões ou xingamentos não são permitidos." };
  return { ok: true };
}