#!/usr/bin/env python3
"""
Limpeza determinística de public/data/videos-por-ia.json (roda depois de gerar-videos-por-ia.py).
- remove vídeos com mais de 2h30;
- remove duplicatas (mesmo videoId ou mesmo título normalizado) dentro de cada IA;
- nas DESCOBERTAS aplica filtro estrito: nomes curtos/genéricos exigem contexto de IA/software
  ou a empresa no título/canal; descarta jogos, música, dança e cursos de outras ferramentas;
- recalcula stats e atualiza o SHA-256 em manifest.json.
"""
import datetime as dt, hashlib, json, os, re, unicodedata

ROOT = os.getcwd()
OUT = os.path.join(ROOT, "public/data/videos-por-ia.json")
MANIFEST = os.path.join(ROOT, "public/data/manifest.json")
MAX_SEC = 150 * 60


def fold(s):
    s = unicodedata.normalize("NFD", s or "")
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"\s+", " ", s.lower()).strip()


def tkey(s):
    return re.sub(r"[^a-z0-9]+", "", fold(s))


CONTEXT = re.compile(
    r"\b(ai|ia|llm|llms|gpt|agent|agents|agente|agentes|chatbot|machine learning|ml|modelo|model|models|"
    r"software|app|aplicativo|plataforma|platform|api|sdk|python|codigo|code|coding|programacao|developer|"
    r"observabilidade|observability|tracing|open ?source|framework|rag|prompt|startup|demo|review|tutorial)\b"
)
OFFTOPIC = re.compile(
    r"\b(valorant|resident evil|re4|zzz|zenless|gameplay|game|jogo|jogos|boss|labyrinth|nemesis|wow|skyblock|"
    r"hypixel|rom hacking|dance|danca|remix|amapiano|tiktok|music video|dj|official video|videoclipe|"
    r"libre ?office|festival|pujo|recipe|receita)\b"
)

# Descobertas com nome genérico/curto: o título precisa citar a empresa ou um termo do próprio produto.
DISCOVERED_REQUIRE = {
    "ada": r"ada support|\bada ai\b|ada chatbot|ada\.cx|atendimento|customer service|suporte ao cliente",
    "arize-phoenix": r"arize|phoenix ai|llm|observab|tracing|evals?\b",
    "wandb": r"weights ?(&|and|e) ?biases|wandb|weights and biases",
    "jan": r"\bjan ai\b|jan\.ai|jan ai|jan browser|jan app|jan local",
    "hex": r"hex ai|hex\.tech|hex magic|data|dados|analytics|notebook",
    "hour-one": r"hour one ai|hourone|hour one.*(avatar|video|ai|ia)",
    "heydoc-ai-health": r"heydoc.*(ai|ia|health|saude|medic)",
    "writer": r"writer ai|writer\.com|writer.*(enterprise|generative|palmyra)|\bai\b.*\bwriter\b(?!.*libre)",
    "zep": r"zep ai|zep.*(memory|memoria|agent|agente|llm)|\bai\b.*zep",
    "chroma": r"chroma ?db|chromadb|vector|vetor|embedding",
    "boomy": r"boomy ai|boomy.*(music|musica|song|ia)|\bai\b.*boomy",
    "exa": r"exa\.ai|exa ai|exa.*(search|busca|api)",
    "aiva": r"aiva.*(music|musica|composer|trilha)|aiva ai",
}
# Rejeições pontuais revisadas manualmente (falso positivo de jogo, música, outra marca).
DISCOVERED_REJECT_TITLE = {
    "forethought": r"slay the spire|forethought \(2016\)",
    "frase": r"trem das frases|montagem",
    "glass-health": r"skin|healthy",
    "kyutai-moshi": r"moshi monsters|ssh",
    "nabla": r"trucco|calendario|makeup|maquiagem",
    "neptune-ai": r"song|gorkhaland|nepali",
    "reflect": r"macrium|clonar|clone hd",
    "suki-ai": r"roulette|play",
    "tabby": r"conta|account|compra|uae|pagamento",
    "vanna-ai-framework": r"search party|live at|full album|full set",
    "pitch": r"pitch de apresenta|pitch shifter|trainee",
    "hour-one": r"one hour one life|play",
    "make-ai": r"filmmaking",
    "localai": r"ollama tutorial|run ai locally on your pc",
}

# Nomes de descobertas que são palavras comuns: exigem contexto.
GENERIC_NAMES = {
    "ada", "phoenix", "jan", "hex", "zep", "chroma", "boomy", "writer", "exa", "consensus", "mem", "pi",
    " Ava".strip().lower(), "dust", "ray", "modal", "scale", "gamma", "tome", "cursor", "flow", "nova", "arc",
    "atlas", "scout", "sage", "muse", "aria", "iris", "ora", "echo", "spark", "forge", "prism", "lumen",
}


TOPUP = {
    "n8n": [
        {"videoId": "-Ka4YKW7RwM", "title": "Curso N8N Gratuito Para Iniciantes 2026 | Crie Automações com IA", "channel": "NoCode StartUp", "durationSec": 5861, "duration": "1:37:41", "views": 823382, "publishedText": "há 1 ano", "publishedApprox": "2025-12-20", "verified": False, "lang": "pt", "link": "https://www.youtube.com/watch?v=-Ka4YKW7RwM", "score": 80},
        {"videoId": "dizBEMSSzCE", "title": "Aprenda n8n em 1h: Do Zero ao Agente de IA (Curso Completo)", "channel": "Matheus Battisti - Hora de Codar", "durationSec": 3481, "duration": "58:01", "views": 15851, "publishedText": "há 10 meses", "publishedApprox": "2026-02-20", "verified": False, "lang": "pt", "link": "https://www.youtube.com/watch?v=dizBEMSSzCE", "score": 75},
    ],
    "code-llama": [
        {"videoId": "TRmTc3vsKno", "title": "Is CODE LLAMA Really Better Than GPT4 For Coding?!", "channel": "Matthew Berman", "durationSec": 621, "duration": "10:21", "views": 116884, "publishedText": "há 3 anos", "publishedApprox": "2023-12-20", "verified": False, "lang": "en", "link": "https://www.youtube.com/watch?v=TRmTc3vsKno", "score": 60},
        {"videoId": "tHEug5blLwY", "title": "Meta AI's Code Llama 70B in 7 Minutes", "channel": "Developers Digest", "durationSec": 449, "duration": "7:29", "views": 10167, "publishedText": "há 2 anos", "publishedApprox": "2024-12-20", "verified": False, "lang": "en", "link": "https://www.youtube.com/watch?v=tHEug5blLwY", "score": 55},
    ],
}


def clean_name(name):
    n = re.sub(r"\([^)]*\)", " ", name or "")
    n = re.sub(r"\s*/\s*.*$", " ", n)
    return fold(n)


def discovered_ok(ai_id, name, company, v):
    title = fold(v["title"])
    chan = fold(v.get("channel", ""))
    hay = title + " | " + chan
    rej = DISCOVERED_REJECT_TITLE.get(ai_id)
    if rej and re.search(rej, hay):
        return False
    if OFFTOPIC.search(title):
        # só aceita se o título também tiver contexto explícito de IA junto do nome
        if not re.search(r"\b(ai|ia)\b", title):
            return False
        if re.search(r"valorant|resident evil|re4|zzz|labyrinth|nemesis|skyblock|rom hacking|dance|amapiano|libre ?office|pujo", title):
            return False
    req = DISCOVERED_REQUIRE.get(ai_id)
    if req is not None:
        return re.search(req, hay) is not None
    base = clean_name(name)
    comp = clean_name(company or "")
    short_or_generic = len(base.replace(" ", "")) <= 4 or base in GENERIC_NAMES
    if short_or_generic:
        comp_ok = bool(comp) and comp not in ("", base) and comp.split()[0] in hay and len(comp.split()[0]) >= 3
        name_ai = re.search(r"\b" + re.escape(base) + r"\s*(ai|ia|\.ai)\b", hay) is not None
        return comp_ok or name_ai or (CONTEXT.search(title) is not None and re.search(r"\b(ai|ia)\b", title) is not None)
    return True


def main():
    data = json.load(open(OUT, encoding="utf8"))
    disc = {str(x["id"]): x for x in json.load(open(os.path.join(ROOT, "public/data/discovered-ais.json"), encoding="utf8"))}
    removed = {"long": 0, "dup": 0, "discovered_offtopic": 0}
    for ai_id, entry in data["byAi"].items():
        kept, seen_ids, seen_titles = [], set(), set()
        for v in entry.get("videos", []):
            if v.get("durationSec", 0) > MAX_SEC:
                removed["long"] += 1
                continue
            tk = tkey(v["title"])
            if v["videoId"] in seen_ids or tk in seen_titles:
                removed["dup"] += 1
                continue
            if entry.get("kind") == "discovered":
                meta = disc.get(ai_id, {})
                if not discovered_ok(ai_id, entry.get("name", ""), meta.get("company", ""), v):
                    removed["discovered_offtopic"] += 1
                    continue
            seen_ids.add(v["videoId"])
            seen_titles.add(tk)
            kept.append(v)
        entry["videos"] = kept

    # Reposições verificadas (oEmbed 200) para curadas que ficaram com < 2 vídeos após remover cursos > 2h30.
    for ai_id, extras in TOPUP.items():
        entry = data["byAi"].get(ai_id)
        if not entry:
            continue
        have = {v["videoId"] for v in entry["videos"]}
        titles = {tkey(v["title"]) for v in entry["videos"]}
        for v in extras:
            if len(entry["videos"]) >= 3:
                break
            if v["videoId"] in have or tkey(v["title"]) in titles:
                continue
            entry["videos"].append(dict(v))
            have.add(v["videoId"])

    by = data["byAi"]
    cur = [k for k, v in by.items() if v.get("kind") == "curated"]
    dsc = [k for k, v in by.items() if v.get("kind") == "discovered"]
    data["stats"] = {
        "curatedTotal": len(cur),
        "curatedWith2Plus": sum(1 for k in cur if len(by[k]["videos"]) >= 2),
        "curatedWith1": sum(1 for k in cur if len(by[k]["videos"]) == 1),
        "curatedWith0": sum(1 for k in cur if len(by[k]["videos"]) == 0),
        "discoveredTotal": len(disc),
        "discoveredWith1Plus": sum(1 for k in dsc if len(by[k]["videos"]) >= 1),
        "discoveredWith2Plus": sum(1 for k in dsc if len(by[k]["videos"]) >= 2),
        "videosMapped": sum(len(v["videos"]) for v in by.values()),
    }
    data["cleanedAt"] = dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")
    with open(OUT, "w", encoding="utf8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    raw = open(OUT, "rb").read()
    m = json.load(open(MANIFEST, encoding="utf8"))
    m.setdefault("files", {})["videos-por-ia.json"] = {
        "sha256": hashlib.sha256(raw).hexdigest(),
        "bytes": len(raw),
        "count": data["stats"]["videosMapped"],
    }
    with open(MANIFEST, "w", encoding="utf8") as f:
        json.dump(m, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print("removidos:", removed)
    print(json.dumps(data["stats"], ensure_ascii=False))


if __name__ == "__main__":
    main()
