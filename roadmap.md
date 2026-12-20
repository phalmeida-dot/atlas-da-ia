# Roadmap — Upgrade Atlas da IA (prompt mestre)

- [x] 1A — Autorização daily-scan (x-scan-secret), sandbox data-no-translate, revoke translations_cache, scan_runs colunas públicas, cron atualizado
- [x] 1B — chat.ts (teto de bytes, Zod, quotas DB, teto global, concorrência, abort, 429+Retry-After, logs), tradução com quota, daily-scan (lock, idempotência 20h, SSRF guard), visits via servidor com rate limit
- [x] 2 — useCatalogItems compartilhado (catálogo/busca/comparador/explorador), comparador sem notas arbitrárias (matriz qualitativa), flashcards (fila + intervalo novo + localStorage versionado), i18n stale fix (langRef), OpenCode separado de OpenClaw
- [x] 3 — Página /ia/$slug com fontes e estado editorial, coluna editorial_status, user_roles + has_role, /admin/revisao com RLS de admin
- [x] 4 — Catálogo verificável (fichas), CSV com neutralização de fórmulas, Meu Atlas (Google auth + sync user_data + importação explícita), Tutor com fontes (recuperação textual + citação), Radar pessoal (/radar, follows)
- [x] 5 — Vite ^7.3.7, og/canonical atlasdaia.com, tutor com stop + anti-duplo-envio, privacidade alinhada

## Continuação
- [x] Liberar a conta solicitada como administradora e testar a revisão editorial autenticada.
- [x] Acrescentar acesso à revisão para administradores e melhorar tratamento de falhas.
- [x] Exportar a comparação em PDF com fontes e data.
- [x] Revisar o scanner: exigir fontes primárias no prompt e marcar novas IAs como descobertas, não revisadas; esclarecer limites das fontes nas fichas.

Residuais: i18n declarativa gradual (AutoTranslate segue ativo); fontes por afirmação individual aguardam evidências documentadas; ingestão direta de feeds oficiais/GitHub ainda não implementada (priorização atual é no prompt); X depende de autorização do conector.

## Hermes e revisão — outubro de 2026
- [x] Corrigir radar degenerado e seleção das plataformas com controles explícitos; verificar todas as opções.
- [x] Restaurar comparação visual com gráficos interativos, valores verificáveis e detalhes recolhidos; validar filtros e visual no navegador.
- [x] Incluir Hermes Agent no catálogo e em guia próprio com instalação, recursos, custos e fontes oficiais.
- [x] Atualizar Como nos comparamos com dados verificáveis e limites claros.
- [x] Corrigir troca de idioma e nomenclaturas incorretas; verificar navegação e tradução (português, inglês e espanhol).
- [x] Entregar sugestões de atualizações, superskill e superloops sem ativar melhorias não aprovadas.
