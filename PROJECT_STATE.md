# PROJECT_STATE — Operação de afiliados "Leitor Digital"

Atualizado: 2026-12-08 (sessão 1, após a publicação)

**Site no ar:** https://imsmartins.github.io/leitor-digital/ (publicado em 2026-12-08, sem tag de afiliado)
**Repositório:** https://github.com/IMSMartins/leitor-digital (público, deploy automático a cada push na main)

**VENDAS CONFIRMADAS: 0/10**. Detalhes em METRICS.md.

| Etapa | Situação | Critério de conclusão |
|---|---|---|
| A. Descobrir | ✅ Concluída | Comparativo com ≥15 oportunidades em `research/market-analysis.md` (17 oportunidades) |
| B. Decidir | ✅ Concluída | Produto principal e 2 reservas com pontuação em `research/product-scoring.md` |
| C. Habilitar | ⛔ Bloqueada (usuário) | Conta no Amazon Associados aprovada e tag `xxx-20` em mãos |
| D. Construir | ✅ Concluída | Site com 12 páginas, quiz e rastreamento de cliques; 13 testes passando no CI |
| E. Publicar | 🟡 Parcial | Site no ar desde 2026-12-08 (as 9 páginas retornam 200; quiz verificado ao vivo). **Os links ainda não têm tag de afiliado.** Falta: a tag da Amazon e o envio ao Search Console |
| F. Adquirir | 🟡 Planejado | Primeiras visitas orgânicas registradas no GoatCounter/Search Console |
| G. Converter | ⏳ | ≥1 clique registrado para a Amazon |
| H. Otimizar | ⏳ | Primeiro ciclo de análise com dados reais |
| I. Validar | ⏳ | 10 vendas confirmadas no painel da Amazon |
| J. Escalar | ⏳ | — |

## Estado por componente (planejado / desenvolvido / testado / publicado / operacional / mensurado)
- Site estático (`site/`): desenvolvido, testado e **publicado** (GitHub Pages). Links sem tag até chegar a afiliação.
- Rastreamento de cliques (`site/src/assets/app.js` → GoatCounter): desenvolvido, **não testado em produção** (falta a conta GoatCounter).
- Importador de vendas (`site/scripts/sales.mjs`): desenvolvido, testado com CSV sintético. **O formato real do relatório da Amazon BR ainda não foi validado.**
- Deploy (`.github/workflows/deploy.yml`): **operacional**. Execução bem-sucedida em 2026-12-08. Sem a variável `AMAZON_TAG`, publica com `--allow-untagged`.
- Canais sociais: roteiros prontos (`research/acquisition-plan.md`). Nenhuma conta foi criada e nada foi publicado.
- Automação recorrente: **não configurada**. Ver BLOCKERS.md (depende de a pasta do projeto ser permanente).

## Stack
HTML/CSS/JS estático gerado por `site/build.mjs` (Node, sem dependências). Hospedagem prevista: GitHub Pages (grátis). Métricas: GoatCounter (grátis, sem cookies).
