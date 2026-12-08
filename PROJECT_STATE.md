# PROJECT_STATE — Operação de afiliados "Leitor Digital"

Atualizado: 2026-12-08 (sessão 1)

**VENDAS CONFIRMADAS: 0/10**. Detalhes em METRICS.md.

| Etapa | Situação | Critério de conclusão |
|---|---|---|
| A. Descobrir | ✅ Concluída | Comparativo com ≥15 oportunidades em `research/market-analysis.md` (17 oportunidades) |
| B. Decidir | ✅ Concluída | Produto principal e 2 reservas com pontuação em `research/product-scoring.md` |
| C. Habilitar | ⛔ Bloqueada (usuário) | Conta no Amazon Associados aprovada e tag `xxx-20` em mãos |
| D. Construir | 🟡 Desenvolvido e testado localmente | Site com 9 páginas, quiz e rastreamento de cliques; 12 testes automatizados passando |
| E. Publicar | ⛔ Bloqueada (usuário) | Site no ar em URL pública com build `--prod` (tag real) |
| F. Adquirir | 🟡 Planejado | Primeiras visitas orgânicas registradas no GoatCounter/Search Console |
| G. Converter | ⏳ | ≥1 clique registrado para a Amazon |
| H. Otimizar | ⏳ | Primeiro ciclo de análise com dados reais |
| I. Validar | ⏳ | 10 vendas confirmadas no painel da Amazon |
| J. Escalar | ⏳ | — |

## Estado por componente (planejado / desenvolvido / testado / publicado / operacional / mensurado)
- Site estático (`site/`): desenvolvido, testado (8 testes + verificação manual do quiz em mobile), **não publicado**.
- Rastreamento de cliques (`site/src/assets/app.js` → GoatCounter): desenvolvido, **não testado em produção** (falta a conta GoatCounter).
- Importador de vendas (`site/scripts/sales.mjs`): desenvolvido, testado com CSV sintético. **O formato real do relatório da Amazon BR ainda não foi validado.**
- Deploy (`.github/workflows/deploy.yml`): escrito, **nunca executado**.
- Canais sociais: roteiros prontos (`research/acquisition-plan.md`). Nenhuma conta foi criada e nada foi publicado.
- Automação recorrente: **não configurada**. Ver BLOCKERS.md (depende de a pasta do projeto ser permanente).

## Stack
HTML/CSS/JS estático gerado por `site/build.mjs` (Node, sem dependências). Hospedagem prevista: GitHub Pages (grátis). Métricas: GoatCounter (grátis, sem cookies).
