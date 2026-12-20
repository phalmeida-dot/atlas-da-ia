# Atlas da IA

Aplicativo aberto, rápido e offline-first sobre Inteligência Artificial em português — disponível como **App Web/PWA no GitHub Pages**, **Android (APK)** e **Desktop (Linux AppImage e Windows portátil)**.

- **App Web / PWA:** https://phalmeida-dot.github.io/atlas-da-ia/
- **Base pública versionada (JSON + SHA-256):** `public/data/manifest.json`
- **Licença:** [MIT](LICENSE)

## O que o Atlas da IA oferece

- **Catálogo Curado (128 ferramentas verificadas):** busca por tarefa, filtros por preço/acesso/open-source e opção de incluir as 415 descobertas saneadas.
- **Comparador lado a lado:** compare ferramentas, recursos, limitações e custos.
- **Benchmarks & História da IA:** desempenho de modelos, contexto e linha do tempo de 1950 a 2026 (278 eventos).
- **Agentes, Fundamentos, Glossário e Trilhas:** conceitos essenciais, 35 termos em português simples, trilhas de estudo, flashcards e 299 quizzes.
- **Offline-first com sincronização automática:** abre instantaneamente com os dados locais e sincroniza deltas de `manifest.json` publicados no GitHub Pages quando há internet.
- **Privacidade total:** zero rastreamento, zero cookies de terceiros, zero contas obrigatórias — favoritos e progresso ficam apenas no seu dispositivo (`localStorage`).

## Rodar localmente

Requisitos: [Bun](https://bun.sh) 1.4+ e Node.js 24+.

```bash
bun install --frozen-lockfile
bun run dev
```

Verificações e build:

```bash
bun run validar:dados   # Valida todos os JSONs públicos com Zod + SHA-256
bun x tsc --noEmit      # Checagem de tipos TypeScript
bun test                # Testes automatizados
bun run build           # Build local
bun run build:pages     # Build PWA para GitHub Pages (/atlas-da-ia/)
```

## Empacotamento Mobile e Desktop

- **Android (APK):** `bun run android:apk` (gera `android/app/build/outputs/apk/debug/app-debug.apk`; para assinatura de produção em loja, configure uma keystore de release via GitHub Secrets fora do repositório).
- **Desktop (Linux AppImage e Windows portátil):** `bun run desktop:pack` (usa porta local fixa `41739` para preservar `localStorage` entre sessões e abre links externos no navegador do sistema).

## Atualização automática de novidades

O workflow `.github/workflows/atualizar-dados.yml` coleta semanalmente notícias apenas de feeds RSS oficiais listados em `data/sources.json`, valida os dados com Zod e abre um Pull Request revisável.
