# DECISIONS

## 2026-12-08 — Produto principal: ecossistema Kindle via Amazon Associados
- **Contexto:** a meta é contar 10 vendas, não maximizar receita. Não há audiência nem orçamento.
- **Decisão:** linha Kindle 2026 (lançada no Brasil em 01/10/2026), com acessórios como complemento. Reservas: (1) livros físicos para presente, (2) Echo/Alexa. As duas usam a mesma afiliação Amazon.
- **Por quê:** o produto é vendido oficialmente só pela Amazon; a janela de 24h conta qualquer compra; a confiança na marca é alta; é período de Natal; a demanda por "qual comprar" é nova. Pontuação: 7,25 contra 6,30 da melhor alternativa (`research/product-scoring.md`).
- **Riscos:** comissão de ~9,5% ainda não confirmada no painel; concorrência de grandes portais no SEO; Paperwhite e Colorsoft sem data de entrega no fim de novembro; regra de 3 vendas em 180 dias.
- **Gatilho de revisão:** até 2027-02-15, se houver mais de 300 cliques qualificados e 0 vendas, ou mais de 2.000 visitas com CTR abaixo de 2%.

## 2026-12-08 — Stack: site estático + GitHub Pages + GoatCounter
- **Por quê:** grátis, rápido, sem servidor para manter, cookieless (não exige banner de consentimento para métricas agregadas). Next.js/Supabase seriam complexidade desnecessária nesta fase.

## 2026-12-08 — Links por busca na Amazon (`/s?k=...&tag=`) em vez de `/dp/ASIN`
- **Por quê:** os ASINs dos modelos 2026 não foram verificados, e um ASIN errado levaria a um produto errado. Trocar por links diretos quando a conta estiver ativa (o SiteStripe gera o link correto).

## 2026-12-08 — Conteúdo baseado em especificações, sem "teste próprio"
- Não testamos os aparelhos. Toda página cita fontes, sinaliza dados de fonte única e usa "preço de lançamento". Não há depoimentos, notas ou escassez.

## 2026-12-08 — Canais: SEO + Pinterest + vídeos curtos (BookTok)
- Grupos de oferta foram descartados: sem comunidade própria, divulgar neles seria spam.

## 2026-12-08 — Metas escalonadas e prazo estimado
- **Meta 1:** 10 vendas confirmadas. Estimativa realista: **fim de março de 2027** (faixa: fim de janeiro, no cenário otimista, a junho de 2027, no pessimista).
- **Depois:** 30 vendas acumuladas e então 100. A próxima meta só é definida depois de bater a anterior, com base na conversão real observada.
- **Premissas:** site novo, sem autoridade no Google (tráfego orgânico relevante leva de 2 a 4 meses), conta nova no Pinterest e orçamento R$ 0. Para 10 vendas estimamos de 150 a 300 cliques na Amazon, ou seja, de 1.500 a 3.000 visitas (não verificado; revisar com dados reais em 15/12 e 15/01).
- **Risco:** a Amazon Associados costuma exigir vendas qualificadas nos primeiros 180 dias para manter a conta. Conferir a regra exata no painel/termos.

## 2026-12-08 — TikTok "Vale a Pena?" (multiproduto, sem rosto)
- Escolhas do usuário: nome na linha "Vale a Pena?", que serve para Kindle e outros produtos, e vídeos sem rosto (tela, mãos, texto e narração).
- O link clicável na bio só é liberado com 1.000 seguidores ou numa conta comercial verificada, que exige CNPJ. Até lá, o endereço do site vai no vídeo e num comentário fixado. Por isso, o TikTok é um canal de construção de audiência, e a conversão direta no começo deve ser baixa.
- Conta pessoal por enquanto: acesso a todas as músicas e caminho para o TikTok Shop afiliado (cerca de 1.000 seguidores e 18 anos ou mais; as fontes divergem). Isso abre os "outros produtos".
- Atribuição: ID de rastreamento separado na Amazon (sugestão: `imsmartins-tt-20`), mapeado para `utm_source=tiktok`.
- Roteiro de criação: `marketing/tiktok/CRIAR-CONTA.md`. Avatar: `marketing/tiktok/avatar.png`.

## 2026-12-09 — YouTube Shorts no canal @dica.achadoscasa (compartilhado com o Ventilador)
- Escolha do usuário: usar o canal que já existe, em vez de criar um canal novo.
- Horário: Kindle às 12:00 e Ventilador às 19:00, um Short de cada por dia, no máximo.
- Gerador adaptado do projeto Ventilador: `marketing/shorts/shorts.mjs`, com a voz pt-BR do Windows e as cores do Leitor Digital. Os vídeos ficam fora do Git (`marketing/shorts/out/`, regeneráveis).
- O link clicável fica no perfil do canal (utm_source=youtube). Para atribuir as vendas, criar o ID `imsmartins-yt-20` e mapeá-lo em TAGS_BY_SOURCE.

## 2026-12-11 — Rótulo "modificado por IA" no Pinterest
- **Decisão (do usuário):** marcar todos os pins como "modificado por IA", nos dois projetos.
- **Por quê:** os textos e as ilustrações (vetores gerados por código escrito por IA) foram criados com IA; marcar é o mais transparente. O efeito no alcance é desconhecido.
- **Feito:** 15 pins agendados (11–25/12) e 3 publicados editados em 11/12; horários mantidos às 20:00.

## 2026-12-14 — Domínio próprio: ainda não
- **Decisão (do usuário):** não registrar domínio por enquanto. Seguir com o endereço atual e com links clicáveis via vídeo longo e "vídeo relacionado" (ver `marketing/PLANO-CLIQUES.md`).
- **Rever:** se a meta de 22/12 (20 visitas por semana vindas de YouTube e Pinterest) não for atingida.
