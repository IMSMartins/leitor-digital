# NEXT_ACTION

Mecanismo de retomada: ao iniciar uma sessão, ler nesta ordem PROJECT_STATE.md → BLOCKERS.md → NEXT_ACTION.md → TASKS.md.
Regras de idempotência: antes de publicar qualquer coisa, conferir em PROJECT_STATE.md se já foi publicada. Nunca repetir post nem ação financeira. Vendas só entram via `sales.mjs` (deduplica por ref).

**Próxima ação (atual, 2026-12-08):** os 6 pins estão agendados (08 a 13/12, 20:00). Não agendar de novo.
1. A partir de 2026-12-11: conferir o status do sitemap no Search Console.
2. Em 2026-12-15: ler no GoatCounter as visitas com utm_content=pin* e os cliques clique/*, e no painel de Associados os cliques do ID imsmartins-pin-20. Criar variações dos 2 pins com mais cliques.
3. ✅ Feito em 2026-12-08: páginas Kindle × celular/tablet e Scribe publicadas, KU renomeado para Kindle+. Próximo: pins para essas 2 páginas (depois da leitura de 15/12). Indexação das 2 solicitada pelo usuário em 2026-12-08.

**Site publicado em 2026-12-08** (https://imsmartins.github.io/leitor-digital/), sem tag de afiliado.

**Atualização 2026-12-08:** tag e GoatCounter ativos e verificados ao vivo. Pendente: Search Console com a URL correta (BLOCKERS #7). Depois de verificado: enviar `sitemap.xml`.

**Próxima ação (histórico):** aguardando BLOCKERS #1 (tag Amazon), #4 (GoatCounter) e #7 (Search Console). Ao receber:
1. Tag: `gh variable set AMAZON_TAG -R IMSMartins/leitor-digital -b <tag>` e rodar o workflow `deploy`. Conferir ao vivo se os links têm `tag=`.
2. GoatCounter: `gh variable set GOATCOUNTER ...` + deploy; clicar num CTA e conferir o evento no painel.
3. Search Console: adicionar a meta tag no layout, publicar e enviar o sitemap.

**Enquanto isso (independente):** escrever os próximos conteúdos de TASKS.md, verificando cada dado.
