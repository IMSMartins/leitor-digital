# NEXT_ACTION

Mecanismo de retomada: ao iniciar uma sessão, ler nesta ordem PROJECT_STATE.md → BLOCKERS.md → NEXT_ACTION.md → TASKS.md.
Regras de idempotência: antes de publicar qualquer coisa, conferir em PROJECT_STATE.md se já foi publicada. Nunca repetir post nem ação financeira. Vendas só entram via `sales.mjs` (deduplica por ref).

**Próxima ação:** aguardando BLOCKERS #1–#3. Assim que chegar a tag da Amazon:
1. Preencher `site/config.json` (`amazonTag`, `siteUrl`, `contact`) ou as variáveis do repositório.
2. `cd site && npm test && node build.mjs --prod`
3. Publicar e registrar URL e data em PROJECT_STATE.md.
4. Enviar o sitemap ao Google Search Console (requer verificação pelo usuário).

**Enquanto isso (independente):** escrever os próximos conteúdos de TASKS.md, verificando cada dado.
