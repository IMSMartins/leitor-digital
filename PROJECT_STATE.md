# PROJECT_STATE — Operação de afiliados "Leitor Digital"

Atualizado: 2026-12-08 (sessão 1, após a publicação)

**Site no ar:** https://imsmartins.github.io/leitor-digital/ (publicado em 2026-12-08; tag `imsmartins-20` ativa desde 2026-12-08: os 23 links verificados ao vivo)
**Repositório:** https://github.com/IMSMartins/leitor-digital (público, deploy automático a cada push na main)

**VENDAS CONFIRMADAS: 0/10**. Detalhes em METRICS.md.

| Etapa | Situação | Critério de conclusão |
|---|---|---|
| A. Descobrir | ✅ Concluída | Comparativo com ≥15 oportunidades em `research/market-analysis.md` (17 oportunidades) |
| B. Decidir | ✅ Concluída | Produto principal e 2 reservas com pontuação em `research/product-scoring.md` |
| C. Habilitar | ✅ Conta Amazon Associados criada; tag `imsmartins-20` (2026-12-08). Faltam 3 vendas em 180 dias para a aprovação definitiva | Conta no Amazon Associados aprovada e tag `xxx-20` em mãos |
| D. Construir | ✅ Concluída | Site com 12 páginas, quiz e rastreamento de cliques; 13 testes passando no CI |
| E. Publicar | 🟡 Parcial | Site no ar desde 2026-12-08 (as 9 páginas retornam 200; quiz verificado ao vivo). Tag ativa. **Falta: verificação no Search Console** (a propriedade foi criada com a URL errada; ver BLOCKERS #7) |
| F. Adquirir | 🟡 Pinterest pronto para publicar; Google indexando | Primeiras visitas orgânicas registradas no GoatCounter/Search Console |
| G. Converter | ⏳ | ≥1 clique registrado para a Amazon |
| H. Otimizar | ⏳ | Primeiro ciclo de análise com dados reais |
| I. Validar | ⏳ | 10 vendas confirmadas no painel da Amazon |
| J. Escalar | ⏳ | — |

## Estado por componente (planejado / desenvolvido / testado / publicado / operacional / mensurado)
- Site estático (`site/`): desenvolvido, testado e **publicado** (GitHub Pages). Links sem tag até chegar a afiliação.
- Rastreamento (GoatCounter `imsmartins`): script carregando ao vivo (verificado em 2026-12-08). Os eventos de clique ainda não foram vistos no painel (validação pelo usuário).
- Importador de vendas (`site/scripts/sales.mjs`): desenvolvido, testado com CSV sintético. **O formato real do relatório da Amazon BR ainda não foi validado.**
- Deploy (`.github/workflows/deploy.yml`): **operacional**. Execução bem-sucedida em 2026-12-08. Sem a variável `AMAZON_TAG`, publica com `--allow-untagged`.
- Pinterest: 6 pins desenvolvidos (`marketing/pinterest/`), **não publicados**: aguardando a conta do usuário. Atribuição por canal **operacional**: visitas com utm_source=pinterest usam `imsmartins-pin-20`, e as demais usam `imsmartins-20` (verificado ao vivo em 2026-12-08). Pastas criadas; pins ainda não publicados.
- TikTok/Reels: só roteiros (`research/acquisition-plan.md`).
- Automação recorrente: **não configurada**. Ver BLOCKERS.md (depende de a pasta do projeto ser permanente).

## Stack
HTML/CSS/JS estático gerado por `site/build.mjs` (Node, sem dependências). Hospedagem prevista: GitHub Pages (grátis). Métricas: GoatCounter (grátis, sem cookies).
