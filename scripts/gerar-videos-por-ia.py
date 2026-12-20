#!/usr/bin/env python3
"""
Gera public/data/videos-por-ia.json: 2 a 3 vídeos REAIS e ESPECÍFICOS de cada IA.

Fonte: página pública de busca do YouTube (ytInitialData), sem chave de API.
Critérios:
  - o título precisa citar explicitamente a IA (alias) — zero vídeo genérico;
  - duração >= 180 s (descarta Shorts e clipes curtos); sem transmissões ao vivo;
  - preferência por vídeos recentes (2025/2026), completos (tutorial/guia/curso/review),
    com mais visualizações, canal verificado/oficial, em pt-BR ou inglês.
Uso: python3 scripts/gerar-videos-por-ia.py [--only id1,id2] [--workers 4] [--skip-discovered]
"""
import argparse, concurrent.futures as cf, datetime as dt, json, math, os, re, sys, time, unicodedata
import urllib.parse, urllib.request

ROOT = os.getcwd()
OUT = os.path.join(ROOT, "public/data/videos-por-ia.json")
MANIFEST = os.path.join(ROOT, "public/data/manifest.json")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
TODAY = dt.date.today()

# Alias de busca/validação para nomes ambíguos ou com sufixos.
ALIASES = {
    "claude-skills": ["claude skills", "agent skills"],
    "vibe-coding": ["vibe coding"],
    "claude-fable-5": ["claude fable", "fable 5"],
    "copilot": ["microsoft copilot", "copilot"],
    "github-copilot": ["github copilot"],
    "dalle": ["dall-e", "dall e", "dalle", "dall·e"],
    "notebooklm": ["notebooklm", "notebook lm", "gemini notebook"],
    "mistral": ["mistral", "le chat"],
    "azure-openai": ["azure openai"],
    "ibm-watsonx": ["watsonx"],
    "anthropic-api": ["anthropic api", "claude api"],
    "openai-api": ["openai api"],
    "google-ai-studio-speech": ["ai studio"],
    "leonardo": ["leonardo ai", "leonardo.ai"],
    "replit-ai": ["replit"],
    "vertex-ai": ["vertex ai"],
    "sagemaker": ["sagemaker"],
    "h2o": ["h2o.ai", "h2o ai", "h2o"],
    "character-ai": ["character.ai", "character ai"],
    "you-com": ["you.com"],
    "copy-ai": ["copy.ai", "copy ai"],
    "tess-ai": ["tess ai", "tessai"],
    "komo": ["komo ai", "komo search", "komo"],
    "brave-leo": ["brave leo", "leo ai"],
    "lindy-ai": ["lindy"],
    "zapier-ai": ["zapier"],
    "notion-ai": ["notion ai", "notion ia"],
    "notion-calendar-ai": ["notion calendar"],
    "chatdoc": ["chatdoc", "chat doc"],
    "personal-ai": ["personal.ai", "personal ai"],
    "noty-ai": ["noty.ai", "noty ai"],
    "imagen-3": ["imagen"],
    "flux-1": ["flux"],
    "hotpot": ["hotpot"],
    "playground-ai": ["playground ai", "playground.com"],
    "pixai": ["pixai"],
    "zmo": ["zmo"],
    "vanceai": ["vanceai", "vance ai"],
    "freepik-ai": ["freepik"],
    "canva-ai": ["canva"],
    "nano-banana": ["nano banana"],
    "cutout-pro": ["cutout.pro", "cutout pro"],
    "deepai": ["deepai", "deep ai"],
    "veo": ["veo"],
    "capcut-ai": ["capcut"],
    "opus-pro": ["opus clip", "opusclip", "opus pro"],
    "voicify-ai": ["voicify", "jammable"],
    "vocal-remover": ["vocal remover"],
    "fireflies": ["fireflies"],
    "otter-ai": ["otter"],
    "winston-ai": ["winston ai"],
    "walter-writes": ["walter writes"],
    "gpthuman": ["gpthuman", "gpt human"],
    "clickup-ai": ["clickup"],
    "julius-ai": ["julius ai", "julius"],
    "tableau-gpt": ["tableau"],
    "powerbi-copilot": ["power bi"],
    "bolt-new": ["bolt.new", "bolt new"],
    "code-llama": ["code llama"],
    "alphacode-2": ["alphacode"],
    "zendesk-ai": ["zendesk"],
    "intercom-fin": ["intercom fin", "fin ai"],
    "eightfold": ["eightfold"],
    "bloomberggpt": ["bloomberggpt"],
    "ms-security-copilot": ["security copilot"],
    "tome": ["tome ai", "tome.app", "tome"],
    "gamma": ["gamma app", "gamma ai", "gamma"],
    "heygen": ["heygen"],
    "meta-ai": ["meta ai"],
    "llama": ["llama"],
    "grok": ["grok"],
    "claude": ["claude"],
    "gemini": ["gemini"],
    "andi": ["andi search", "andi ai", "andisearch"],
    "qwen": ["qwen"],
    "tome-ai": ["tome"],
}

# Nomes que também são palavras comuns: exigem contexto de IA/app/tutorial no título.
AMBIGUOUS = {"tome", "gamma", "cursor", "andi", "komo", "flux", "lexica", "remini", "elicit", "descript", "fathom", "jasper", "manus", "otter", "pika", "krea", "luma", "sora", "grok", "claude", "gemini", "copilot", "runway", "notion ai"}
CONTEXT_RE = re.compile(r"\b(ai|ia|app|tutorial|guia|guide|curso|course|review|como usar|how to|apresenta|presentation|inteligencia artificial|artificial intelligence)\b")

# Frases que o título PRECISA conter (nome ambíguo ou produto que é um recurso dentro de outro).
STRICT_ANY = {
    "hotpot": ["hotpot ai", "hotpot.ai"],
    "otter-ai": ["otter ai", "otter.ai", "otter ia"],
    "pathai": ["pathai", "path ai"],
    "pika": ["pika ai", "pika labs", "pika.art", "pika art", "pika video"],
    "personal-ai": ["personal.ai"],
    "h2o": ["h2o.ai", "h2o ai", "h2ogpt", "h2o driverless", "h2o gpt", "h2o llm"],
    "harvey": ["harvey ai", "harvey.ai"],
    "alphacode-2": ["alphacode 2", "alphacode2", "alpha code 2", "alphacode"],
    "imagen-3": ["imagen 2", "imagen 3", "imagen 4", "imagen3", "google imagen"],
    "powerbi-copilot": ["copilot"],
    "clickup-ai": ["clickup brain", "clickup ai", "clickup ia", "brain"],
    "zendesk-ai": ["zendesk ai", "zendesk ia", "zendesk intelligence"],
    "canva-ai": ["canva ai", "canva ia", "magic studio", "magic media", "magic write", "canva magic"],
    "capcut-ai": ["capcut ai", "capcut ia", "inteligencia artificial", "ia no capcut", "ia do capcut", "ai tools", "recursos de ia"],
    "notion-calendar-ai": ["notion calendar"],
    "tess-ai": ["tess ai", "tessai", "tess pareto"],
    "komo": ["komo ai", "komo search", "komo.ai"],
    "andi": ["andi ai", "andi search", "andisearch"],
    "lexica": ["lexica"],
}

EXTRA_QUERIES = {
    "tome": ["tome app ai presentations", "tome ai apresentações tutorial"],
    "voicify-ai": ["voicify ai tutorial", "jammable ai tutorial", "jammable tutorial"],
    "eightfold": ["eightfold ai talent intelligence", "eightfold recruiting ai"],
    "komo": ["komo ai search engine", "komo search ai"],
    "andi": ["andi search ai", "andi ai search engine"],
    "harvey": ["harvey ai legal", "harvey plataforma jurídica ia"],
    "personal-ai": ["personal ai personal.ai memory", "personal.ai ai assistant"],
    "pathai": ["pathai pathology ai", "pathai artificial intelligence pathology", "roche buys pathai", "path ai ceo andy beck"],
}

REJECT_TITLE = {
    "eightfold": r"eightfold path|noble|buddh|brahm|dharma|kloset|anjuna|remix|\bmix\b",
    "lindy-ai": r"bolsa|leather|bag|diy|couro",
    "synthesia": r"piano",
    "tess-ai": r"quan-tess|quantess",
    "pathai": r"assessment|\bcopy\b|project:|bootcamp",
    "voicify-ai": r"^voicify app|\btts\b|tt s\b|alexa",
    "komo": r"operations",
    "flux-1": r"redes flux|modificacao de redes",
    "remini": r"mt manager|\bmod\b|unlock",
}
REQUIRE_TITLE = {
    "tableau-gpt": r"tableau (gpt|ai|pulse|agent)|\bgpt\b|pulse|\bai\b|\bia\b",
}

QUERY_NAME = {
    "hotpot": "hotpot.ai",
    "powerbi-copilot": "copilot no power bi",
    "clickup-ai": "clickup brain",
    "zendesk-ai": "zendesk ai",
    "canva-ai": "canva magic studio",
    "capcut-ai": "capcut ia",
    "imagen-3": "google imagen 3",
    "alphacode-2": "alphacode deepmind",
    "personal-ai": "personal.ai",
    "harvey": "harvey ai",
    "pathai": "pathai",
    "h2o": "h2o.ai",
    "pika": "pika ai",
    "otter-ai": "otter ai",
    "komo": "komo ai search",
    "andi": "andi search ai",
}

GENERIC_WORDS = {"ai", "ia", "app", "the", "chat", "google", "microsoft", "pro", "studio", "labs"}


def fold(s):
    s = unicodedata.normalize("NFD", s or "")
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    s = s.lower().replace("·", " ").replace("–", "-")
    return s


def norm_text(s):
    return re.sub(r"\s+", " ", fold(s)).strip()


def clean_name(name):
    n = re.sub(r"\([^)]*\)", " ", name)
    n = re.sub(r"—.*$", " ", n)
    n = re.sub(r"\s*/\s*.*$", " ", n)
    return re.sub(r"\s+", " ", n).strip()


def aliases_for(ai_id, name):
    if ai_id in ALIASES:
        return [norm_text(a) for a in ALIASES[ai_id]]
    base = clean_name(name)
    al = {norm_text(base)}
    nodot = norm_text(base.replace(".", " "))
    al.add(nodot)
    nospace = norm_text(base.replace(" ", "").replace(".", ""))
    if len(nospace) >= 4:
        al.add(nospace)
    return [a for a in al if a]


def mentions(title, aliases, ai_id=""):
    if ai_id in STRICT_ANY:
        tt = " " + re.sub(r"[^a-z0-9.]+", " ", norm_text(title)).strip() + " "
        ok = False
        for ph in STRICT_ANY[ai_id]:
            pn = norm_text(ph)
            if "." in pn:
                # marcas com ponto (otter.ai, h2o.ai) precisam do ponto ou da grafia sem ponto colada
                if (" " + pn + " ") in tt or (" " + pn.replace(".", "") + " ") in tt:
                    ok = True
            elif (" " + pn + " ") in tt:
                ok = True
        if not ok:
            return False
        if ai_id == "powerbi-copilot" and "power bi" not in norm_text(title):
            return False
        if ai_id == "pathai" and re.search(r"sabarimala|yatra|pad thai|periya", norm_text(title)):
            return False
        return title_rules_ok(title, ai_id)
    if ai_id in AMBIGUOUS and not CONTEXT_RE.search(norm_text(title)):
        # aceita só se o alias já traz o contexto (ex.: "tome ai", "gamma app")
        strict = [a for a in aliases if CONTEXT_RE.search(a)]
        if not strict:
            return False
        aliases = strict
    if not title_rules_ok(title, ai_id):
        return False
    if ai_id == "tome" and re.search(r"\b(feat|dvd|clipe|lyric|oficial|musica)\b", norm_text(title)):
        return False
    t = " " + re.sub(r"[^a-z0-9.]+", " ", norm_text(title)) + " "
    t2 = t.replace(".", " ")
    for a in aliases:
        a_clean = re.sub(r"[^a-z0-9.]+", " ", a).strip()
        if not a_clean:
            continue
        if (" " + a_clean + " ") in t:
            return True
        a2 = a_clean.replace(".", " ").strip()
        if a2 and (" " + a2 + " ") in t2:
            return True
        if "." not in a_clean and " " not in a_clean and len(a_clean) >= 6:
            # nomes grudados, ex.: "CutOutPro" — exige que o token inteiro seja o nome
            if any(tok == a_clean for tok in t2.split()):
                return True
    return False


def fetch(url, lang="pt-BR,pt;q=0.9"):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": lang})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=25) as r:
                return r.read().decode("utf8", "replace")
        except Exception as e:
            time.sleep(1.5 * (attempt + 1))
    return ""


def parse_duration(s):
    if not s:
        return 0
    parts = [int(p) for p in s.split(":") if p.isdigit()]
    sec = 0
    for p in parts:
        sec = sec * 60 + p
    return sec


def parse_views(s):
    if not s:
        return 0
    t = fold(s)
    m = re.search(r"([\d.,]+)\s*(mil|mi|k|m|b)?", t)
    if not m:
        return 0
    num = m.group(1)
    mult = m.group(2)
    if mult in ("mil", "k"):
        val = float(num.replace(".", "").replace(",", ".")) * 1_000
    elif mult in ("mi", "m"):
        val = float(num.replace(".", "").replace(",", ".")) * 1_000_000
    elif mult == "b":
        val = float(num.replace(".", "").replace(",", ".")) * 1_000_000_000
    else:
        val = float(re.sub(r"[.,]", "", num) or 0)
    return int(val)


def parse_age_days(s):
    if not s:
        return None
    t = fold(s)
    m = re.search(r"(\d+)\s*(minuto|hora|dia|semana|mes|meses|ano|mo|min|h|d|w|y)\b", t)
    if m and m.group(2) in ("mo", "min", "h", "d", "w", "y"):
        n = int(m.group(1)); u = m.group(2)
        return {"min": 0, "h": 0, "d": n, "w": n * 7, "mo": n * 30, "y": n * 365}[u]
    if not m:
        return None
    n = int(m.group(1))
    u = m.group(2)
    if u in ("minuto", "hora"):
        return 0
    if u == "dia":
        return n
    if u == "semana":
        return n * 7
    if u in ("mes", "meses"):
        return n * 30
    return n * 365


def search(query, lang="pt-BR,pt;q=0.9"):
    url = "https://www.youtube.com/results?search_query=" + urllib.parse.quote_plus(query) + "&hl=" + ("pt" if lang.startswith("pt") else "en")
    h = fetch(url, lang)
    m = re.search(r"var ytInitialData = (\{.*?\});<\/script>", h)
    if not m:
        return []
    try:
        d = json.loads(m.group(1))
    except Exception:
        return []
    out = []

    def walk(o):
        if isinstance(o, dict):
            if "videoRenderer" in o:
                v = o["videoRenderer"]
                title = "".join(r.get("text", "") for r in v.get("title", {}).get("runs", []))
                ch_runs = v.get("ownerText", {}).get("runs", []) or v.get("longBylineText", {}).get("runs", [])
                channel = ch_runs[0].get("text", "") if ch_runs else ""
                verified = False
                for b in v.get("ownerBadges", []) or []:
                    style = b.get("metadataBadgeRenderer", {}).get("style", "")
                    if "VERIFIED" in style:
                        verified = True
                badges = [b.get("metadataBadgeRenderer", {}).get("label", "") for b in v.get("badges", []) or []]
                out.append({
                    "videoId": v.get("videoId"),
                    "title": title,
                    "channel": channel,
                    "verified": verified,
                    "publishedText": v.get("publishedTimeText", {}).get("simpleText"),
                    "viewsText": (v.get("viewCountText", {}) or {}).get("simpleText"),
                    "length": (v.get("lengthText", {}) or {}).get("simpleText"),
                    "badges": badges,
                })
            for x in o.values():
                walk(x)
        elif isinstance(o, list):
            for x in o:
                walk(x)

    walk(d)
    return out


COMPLETE_RE = re.compile(r"tutorial|guia|guide|curso|course|completo|complete|passo a passo|iniciante|beginner|do zero|from scratch|review|como usar|how to|aula|full")
SHORT_RE = re.compile(r"#shorts?|\bshorts?\b", re.I)


def score(v, aliases, ai_name):
    s = 0.0
    age = v["ageDays"]
    if age is None:
        s -= 5
    elif age <= 200:
        s += 40
    elif age <= 400:
        s += 34
    elif age <= 760:
        s += 24
    elif age <= 1200:
        s += 8
    else:
        s -= 6
    dur = v["durationSec"]
    if dur >= 480:
        s += 14
    elif dur >= 300:
        s += 10
    else:
        s += 4
    if dur > 4 * 3600:
        s -= 8
    s += min(math.log10(max(v["views"], 1)) * 4, 28)
    if COMPLETE_RE.search(fold(v["title"])):
        s += 10
    if v["verified"]:
        s += 4
    ch = norm_text(v["channel"]).replace(" ", "")
    if any(a.replace(" ", "").replace(".", "") in ch for a in aliases if len(a) >= 3):
        s += 8  # canal oficial da própria IA
    if v.get("lang") == "pt":
        s += 3
    return round(s, 2)


OFFICIAL_CHANNEL = {
    "personal-ai": ["personal ai", "personal.ai"],
    "pathai": ["pathai"],
    "h2o": ["h2o.ai", "h2o ai"],
    "tome": ["tome"],
}


def is_specific(c, aliases, ai_id):
    """Título cita a IA; ou o canal é o oficial da IA e o título fala de IA/produto."""
    if mentions_folded(c["title"], aliases, ai_id):
        return True
    ch = norm_text(c.get("channel", ""))
    if ai_id in OFFICIAL_CHANNEL and ch in OFFICIAL_CHANNEL[ai_id]:
        return True
    return False


def title_rules_ok(title, ai_id):
    t = norm_text(title)
    if ai_id in REJECT_TITLE and re.search(REJECT_TITLE[ai_id], t):
        return False
    if ai_id in REQUIRE_TITLE and not re.search(REQUIRE_TITLE[ai_id], t):
        return False
    return True


def mentions_folded(title, aliases, ai_id=""):
    if mentions(title, aliases, ai_id):
        return True
    if ai_id == "komo":
        t = norm_text(title)
        if re.search(r"\bkomo\b", t) and re.search(r"search|busca|検索|ai", t) and "operations" not in t:
            return True
    return False


def embeddable(video_id):
    url = "https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote("https://www.youtube.com/watch?v=" + video_id, safe="")
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=15) as r:
            return r.status == 200
    except Exception:
        return False


def fmt_duration(sec):
    h, rem = divmod(sec, 3600)
    m, s = divmod(rem, 60)
    return f"{h}:{m:02d}:{s:02d}" if h else f"{m}:{s:02d}"


def collect(ai, max_keep=3):
    aliases = aliases_for(ai["id"], ai["name"])
    base = clean_name(ai["name"])
    if ai["id"] in ALIASES:
        base = ALIASES[ai["id"]][0]
    if ai["id"] in QUERY_NAME:
        base = QUERY_NAME[ai["id"]]
    queries = [
        (f"{base} tutorial completo 2026", "pt-BR,pt;q=0.9", "pt"),
        (f"{base} tutorial completo 2025", "pt-BR,pt;q=0.9", "pt"),
        (f"{base} AI full tutorial review 2026", "en-US,en;q=0.9", "en"),
    ]
    for eq in EXTRA_QUERIES.get(ai["id"], []):
        queries.append((eq, "en-US,en;q=0.9", "en"))
    if ai.get("kind") == "discovered" and ai.get("company"):
        queries.append((f"{base} {ai['company']} AI", "en-US,en;q=0.9", "en"))
    cands = {}
    if ai["id"] in CHANNEL_SOURCES:
        for r in channel_videos(CHANNEL_SOURCES[ai["id"]]):
            if not r.get("videoId"):
                continue
            if not r["length"]:
                dsec, vw, pubd = watch_details(r["videoId"])
                r["length"] = fmt_duration(dsec) if dsec else ""
                if vw and not r["viewsText"]:
                    r["viewsText"] = str(vw) + " views"
            cands[r["videoId"]] = r
    for q, lang, tag in queries:
        for r in search(q, lang):
            vid = r.get("videoId")
            if not vid or not re.fullmatch(r"[\w-]{11}", vid):
                continue
            if vid in cands:
                continue
            r["lang"] = tag
            cands[vid] = r
        good = [c for c in cands.values() if is_specific(c, aliases, ai["id"]) and parse_duration(c["length"]) >= 120]
        if len(good) >= 6:
            break
    picked = []
    for c in cands.values():
        if not is_specific(c, aliases, ai["id"]):
            continue
        if norm_text(c["channel"]).endswith(" - topic"):
            continue
        dur = parse_duration(c["length"])
        if dur < 180 or SHORT_RE.search(c["title"] or ""):
            continue
        if any("vivo" in fold(b) or "live" in fold(b) for b in c["badges"]):
            continue
        age = parse_age_days(c["publishedText"])
        approx = (TODAY - dt.timedelta(days=age)).isoformat() if age is not None else None
        item = {
            "videoId": c["videoId"],
            "title": c["title"],
            "channel": c["channel"],
            "durationSec": dur,
            "duration": fmt_duration(dur),
            "views": parse_views(c["viewsText"]),
            "publishedText": c["publishedText"] or "",
            "publishedApprox": approx,
            "ageDays": age,
            "verified": bool(c["verified"]),
            "lang": c["lang"],
            "link": "https://www.youtube.com/watch?v=" + c["videoId"],
        }
        item["score"] = score(item, aliases, ai["name"])
        picked.append(item)
    if len(picked) < 2:
        for c in cands.values():
            if not is_specific(c, aliases, ai["id"]) or norm_text(c["channel"]).endswith(" - topic"):
                continue
            dur = parse_duration(c["length"])
            if dur < 120 or dur >= 180 or SHORT_RE.search(c["title"] or ""):
                continue
            if any(p["videoId"] == c["videoId"] for p in picked):
                continue
            age = parse_age_days(c["publishedText"])
            item = {
                "videoId": c["videoId"], "title": c["title"], "channel": c["channel"],
                "durationSec": dur, "duration": fmt_duration(dur), "views": parse_views(c["viewsText"]),
                "publishedText": c["publishedText"] or "",
                "publishedApprox": (TODAY - dt.timedelta(days=age)).isoformat() if age is not None else None,
                "ageDays": age, "verified": bool(c["verified"]), "lang": c["lang"],
                "link": "https://www.youtube.com/watch?v=" + c["videoId"],
            }
            item["score"] = score(item, aliases, ai["name"]) - 6
            picked.append(item)
    picked.sort(key=lambda x: x["score"], reverse=True)
    final = []
    channels = {}
    seen_titles = set()
    for p in picked:
        tk = re.sub(r"[^a-z0-9]+", "", norm_text(p["title"]))
        if tk in seen_titles:
            continue
        seen_titles.add(tk)
        if len(final) >= max_keep:
            break
        if channels.get(p["channel"], 0) >= 2:
            continue
        if not embeddable(p["videoId"]):
            continue
        channels[p["channel"]] = channels.get(p["channel"], 0) + 1
        p.pop("ageDays", None)
        final.append(p)
    # se o limite por canal deixou menos de 2, completa com os demais
    if len(final) < 2:
        for p in picked:
            if len(final) >= 2:
                break
            if any(f["videoId"] == p["videoId"] for f in final):
                continue
            if re.sub(r"[^a-z0-9]+", "", norm_text(p["title"])) in seen_titles:
                continue
            if embeddable(p["videoId"]):
                p.pop("ageDays", None)
                final.append(p)
    return ai["id"], final, len(cands)


CHANNEL_SOURCES = {"personal-ai": "https://www.youtube.com/@PersonalAI/videos"}


def channel_videos(url):
    h = fetch(url, "en-US,en;q=0.9")
    m = re.search(r"var ytInitialData = (\{.*?\});</script>", h)
    if not m:
        return []
    try:
        d = json.loads(m.group(1))
    except Exception:
        return []
    out = []

    def walk(o):
        if isinstance(o, dict):
            if "lockupViewModel" in o:
                lv = o["lockupViewModel"]
                title = lv.get("metadata", {}).get("lockupMetadataViewModel", {}).get("title", {}).get("content", "")
                txt = json.dumps(lv, ensure_ascii=False)
                meta = re.findall(r'"content": "([^"]+)"', txt)
                pub = next((x for x in meta if re.search(r"ago|atrás|há ", x)), "")
                views = next((x for x in meta if re.search(r"view|visualiza", x)), "")
                dur = ""
                for b in re.findall(r'"text": "([^"]+)"', txt):
                    if re.fullmatch(r"\d+:\d\d(?::\d\d)?", b):
                        dur = b
                out.append({"videoId": lv.get("contentId"), "title": title, "channel": "Personal AI", "verified": True,
                            "publishedText": pub, "viewsText": views, "length": dur, "badges": [], "lang": "en"})
            for x in o.values():
                walk(x)
        elif isinstance(o, list):
            for x in o:
                walk(x)

    walk(d)
    return out


def watch_details(video_id):
    """Duração e visualizações pela página do vídeo (usado quando a listagem do canal não traz)."""
    h = fetch("https://www.youtube.com/watch?v=" + video_id, "en-US,en;q=0.9")
    dur = re.search(r'"lengthSeconds":"(\d+)"', h)
    views = re.search(r'"viewCount":"(\d+)"', h)
    pub = re.search(r'"publishDate":"([^"]+)"', h)
    return (int(dur.group(1)) if dur else 0, int(views.group(1)) if views else 0, pub.group(1)[:10] if pub else None)


def load_catalog():
    src = open(os.path.join(ROOT, "src/data/catalog.ts"), encoding="utf8").read()
    items = [{"id": m[1], "name": m[2], "company": m[3], "kind": "curated"}
             for m in re.finditer(r'^\s{4}id: "([^"]+)",\n\s{4}name: "([^"]+)",\n\s{4}company: "([^"]*)"', src, re.M)]
    return items


def load_discovered():
    d = json.load(open(os.path.join(ROOT, "public/data/discovered-ais.json"), encoding="utf8"))
    return [{"id": str(x["id"]), "name": str(x.get("name", "")), "company": str(x.get("company", "")), "kind": "discovered"} for x in d]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    ap.add_argument("--workers", type=int, default=4)
    ap.add_argument("--skip-discovered", action="store_true")
    ap.add_argument("--refresh", action="store_true", help="refaz todas as buscas; sem isso, mantém entradas existentes e busca só as que faltam")
    args = ap.parse_args()

    catalog = load_catalog()
    discovered = [] if args.skip_discovered else load_discovered()
    curated_ids = {c["id"] for c in catalog}
    targets = catalog + [d for d in discovered if d["id"] not in curated_ids]
    if args.only:
        ids = set(args.only.split(","))
        targets = [t for t in targets if t["id"] in ids]

    previous = {}
    if os.path.exists(OUT) and not args.refresh:
        previous = json.load(open(OUT, encoding="utf8")).get("byAi", {})

    todo = [t for t in targets if args.refresh or args.only or not previous.get(t["id"], {}).get("videos")]
    print(f"alvos: {len(targets)} | a buscar: {len(todo)}", flush=True)
    by_ai = dict(previous)
    done = 0
    with cf.ThreadPoolExecutor(max_workers=args.workers) as ex:
        futs = {ex.submit(collect, t): t for t in todo}
        for f in cf.as_completed(futs):
            t = futs[f]
            try:
                ai_id, vids, seen = f.result()
            except Exception as e:
                print("erro", t["id"], e, flush=True)
                continue
            by_ai[ai_id] = {"name": t["name"], "kind": t["kind"], "videos": vids}
            done += 1
            if done % 20 == 0:
                print(f"  {done}/{len(todo)}", flush=True)

    # remove ids que não existem mais
    valid = {t["id"] for t in catalog + discovered} if not args.skip_discovered else None
    if valid:
        by_ai = {k: v for k, v in by_ai.items() if k in valid}

    cur = [c["id"] for c in catalog]
    stats = {
        "curatedTotal": len(cur),
        "curatedWith2Plus": sum(1 for i in cur if len(by_ai.get(i, {}).get("videos", [])) >= 2),
        "curatedWith1": sum(1 for i in cur if len(by_ai.get(i, {}).get("videos", [])) == 1),
        "curatedWith0": sum(1 for i in cur if len(by_ai.get(i, {}).get("videos", [])) == 0),
        "discoveredTotal": len(discovered),
        "discoveredWith1Plus": sum(1 for d in discovered if len(by_ai.get(d["id"], {}).get("videos", [])) >= 1),
        "videosMapped": sum(len(v.get("videos", [])) for v in by_ai.values()),
    }
    payload = {
        "updatedAt": TODAY.isoformat(),
        "generatedAt": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds") + "Z",
        "source": "Busca pública do YouTube (sem chave), filtrada por menção explícita da IA no título",
        "stats": stats,
        "byAi": dict(sorted(by_ai.items())),
    }
    json.dump(payload, open(OUT, "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
    print(json.dumps(stats, ensure_ascii=False, indent=2))
    update_manifest()


def update_manifest():
    import hashlib
    m = json.load(open(MANIFEST, encoding="utf8"))
    raw = open(OUT, "rb").read()
    data = json.loads(raw)
    m.setdefault("files", {})["videos-por-ia.json"] = {
        "sha256": hashlib.sha256(raw).hexdigest(),
        "bytes": len(raw),
        "count": sum(len(v.get("videos", [])) for v in data.get("byAi", {}).values()),
    }
    json.dump(m, open(MANIFEST, "w", encoding="utf8"), ensure_ascii=False, indent=2)
    open(MANIFEST, "a", encoding="utf8").write("\n")


if __name__ == "__main__":
    if "--manifest-only" in sys.argv:
        update_manifest()
    else:
        main()
