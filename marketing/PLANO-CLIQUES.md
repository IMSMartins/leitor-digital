# Proposta para 15/12: levar quem vê o conteúdo até o site

Vale para os dois projetos (Kindle e Ventilador). Escrita em 14/12/2026 a partir das métricas de 11 a 14/12, registradas em `METRICS.md`.

## O problema, em números
- Shorts: 295 visualizações em 28 dias no canal. Pinterest: 60 impressões em 30 dias.
- Visitas aos sites de 11 a 14/12: **0** nos dois. Amazon: 0 cliques.
- O conteúdo já é visto, mas quase ninguém sai da plataforma. Sem visita, não há clique de afiliado e não há venda.

## Por que isso acontece
1. **Shorts não têm link clicável.** Desde 2023, o YouTube deixou de tornar clicáveis os links na descrição e nos comentários dos Shorts. Quem assiste teria que digitar `imsmartins.github.io/leitor-digital`, um endereço longo e difícil de lembrar.
2. **No Pinterest, o volume ainda é muito baixo.** Com 60 impressões, o esperado é zero ou um clique. Além disso, os pins mostram a resposta inteira na imagem, e quem já leu tudo não tem motivo para clicar.
3. **Google:** as páginas ainda estão sendo indexadas. É o canal que mais converte para afiliado, mas leva semanas.

## O que proponho (tudo grátis, sem anúncio)

### A. YouTube: dar aos Shorts um caminho clicável (prioridade 1)
1. **Um vídeo longo por projeto**, horizontal, de 3 a 5 minutos, com capítulos e links clicáveis na descrição:
   - Kindle: "Qual Kindle comprar em 2026: os 5 modelos comparados".
   - Ventilador: "Como escolher ventilador para o quarto: tipo, tamanho e consumo".

   O vídeo é montado com as ilustrações e a narração que já usamos. Em vídeos longos, os links da descrição continuam clicáveis.
2. **"Vídeo relacionado" em todos os Shorts**, apontando para o vídeo longo do mesmo tema. Esse é o único link clicável que o YouTube deixa pôr num Short, e ele aparece logo abaixo do título. Inclui os Shorts já programados, que podem ser editados.
3. **Links no perfil do canal** (Personalização → Informações básicas → Links): os dois sites, que aparecem como links clicáveis na página do canal. Na última cena de cada Short, trocar o endereço por "link no perfil do canal".
4. **Comentário fixado** em cada Short, com o endereço escrito, para quem quiser copiar. Não fica clicável, mas ajuda.

### B. Pinterest: pins que pedem o clique (prioridade 2)
1. **Pin "isca" com a informação completa só no site**, sem omitir nada de forma enganosa. Exemplos:
   - "Calcule quanto seu ventilador gasta": a calculadora fica no site.
   - "Quiz: qual Kindle é para você": o resultado sai no site.
   - "Tabela dos 5 Kindles lado a lado": o pin mostra 2 linhas, e a tabela inteira está no site.
2. **Mais volume com o mesmo esforço:** de 2 a 3 pins por dia, alternando os projetos. Usar variações de imagem para a mesma página, que o Pinterest trata como pins novos.
3. **Títulos e descrições com as palavras que as pessoas buscam** ("qual kindle comprar", "ventilador silencioso para quarto"), não só frases de efeito.

### C. Site: aproveitar quem chega (prioridade 3)
- Conferir, em cada página que recebe pin ou Short, se o botão para a Amazon aparece sem rolar a tela no celular.
- Página de entrada curta para cada canal: `/yt/` e `/pin/` levam ao guia principal e ajudam a medir a origem das visitas.

### D. Depende de você (opcional, tem custo)
- **Domínio próprio curto**, por exemplo `leitordigital.com.br`. Custa cerca de R$ 40 por ano no registro.br. Um endereço fácil de falar e lembrar ajuda muito nos Shorts. Só faço com a sua autorização.

## Como vamos medir
- GoatCounter: visitas com `utm_source=youtube` e `utm_source=pinterest` por semana.
- YouTube Studio: cliques no "vídeo relacionado" (aparece no Analytics de cada Short).
- Amazon Associados e Mercado Livre: cliques por ID de rastreamento.
- Meta para 22/12: pelo menos 20 visitas por semana vindas de YouTube e Pinterest, somando os dois sites.

## Ordem sugerida em 15/12
1. Links no perfil do canal (5 min).
2. Roteiro e produção dos 2 vídeos longos.
3. "Vídeo relacionado" nos Shorts publicados e programados.
4. Os 3 primeiros pins de isca.
5. Domínio: recusado por enquanto (14/12). Rever depois de 22/12.

## Andamento (14/12/2026)
- Links do perfil do canal: já estavam configurados (Guia Ventilador e Leitor Digital).
- Vídeo longo do Kindle publicado: https://youtu.be/PEFVZa9ANc0 (4:32, 9 capítulos, links clicáveis com utm_campaign=longo). Gerador: `marketing/longos/longos.mjs`; roteiro: `longos.json`.
- "Vídeo relacionado" apontando para ele nos 10 Shorts do Kindle (4 publicados e 6 programados até 19/12).
- 3 pins de isca agendados para 15, 16 e 17/12 às 12:00 (pin19 a pin21).
- Ventilador: a sessão do Ventilador ficou com a parte dela (vídeo longo próprio, vídeo relacionado e pins de isca).
