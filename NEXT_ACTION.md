# NEXT_ACTION

Mecanismo de retomada: ao iniciar uma sessão, ler nesta ordem PROJECT_STATE.md → BLOCKERS.md → NEXT_ACTION.md → TASKS.md.
Regras de idempotência: antes de publicar qualquer coisa, conferir em PROJECT_STATE.md se já foi publicada. Nunca repetir post nem ação financeira. Vendas só entram via `sales.mjs` (deduplica por ref).

**Próxima ação (atual, 2026-12-14, tarde):** plano de cliques em andamento. Feito: vídeo longo https://youtu.be/PEFVZa9ANc0 com links clicáveis, "vídeo relacionado" nos 10 Shorts do Kindle, 3 pins de isca (15–17/12, 12:00). Próximo: em 17/12, ver no GoatCounter as visitas com utm_campaign=longo e utm_content=pin19/20/21 e, no Studio, os cliques no vídeo relacionado. Todo Short novo deve levar o vídeo longo como "vídeo relacionado". Meta 22/12: 20 visitas/semana vindas de YouTube e Pinterest (somando os dois sites).

**Próxima ação (anterior, 2026-12-14):** em 15/12, apresentar e executar `marketing/PLANO-CLIQUES.md` (o conteúdo é visto, mas ninguém chega ao site). Ordem: links no perfil do canal, 2 vídeos longos com links clicáveis, "vídeo relacionado" nos Shorts e pins de isca. Domínio próprio só com autorização. Métricas de 11 a 14/12 estão em METRICS.md.

**Próxima ação (anterior, 2026-12-11):** mais 6 pins ilustrados agendados (20 a 25/12, 20:00; registro em `marketing/pinterest/AGENDADOS.md`) e mais 3 Shorts ilustrados programados (17, 18 e 19/12, 12:00; registro em `marketing/shorts/PUBLICAR.md`). Calendário do Kindle: Shorts diários até 19/12 e pins diários até 25/12. Não reenviar. Marco seguinte continua 15/12 (leitura de métricas).

**Próxima ação (anterior, 2026-12-10):** os Shorts do Kindle estão programados até 16/12 (12:00) e os pins até 19/12 (20:00). Não reenviar nem reagendar. Próximo marco: em 15/12, ler as métricas (GoatCounter, Pinterest Analytics, Studio, Associados) e escolher o que repetir. Leitura de 10/12: 5 visitas no site (3 do YouTube, 1 provavelmente teste interno), 0 impressões dos pins do Kindle, 4 visualizações no 1º Short do Kindle, 0 cliques e 0 pedidos na Amazon.

**Próxima ação (anterior, 2026-12-08):** os 6 pins estão agendados (08 a 13/12, 20:00). Não agendar de novo.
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
