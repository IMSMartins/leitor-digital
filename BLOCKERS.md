# BLOCKERS. Intervenções necessárias do usuário

1. ✅ **Afiliação Amazon Associados**: tag `imsmartins-20`, ativa no site em 2026-12-08.
   ~~antes:~~ (agora com o site no ar para informar como canal: https://imsmartins.github.io/leitor-digital/)
   - AÇÃO: cadastrar-se em https://associados.amazon.com.br com seus dados (CPF, dados de pagamento), informando o site como canal. Depois, enviar a tag (formato `algo-20`) por aqui.
   - MOTIVO: exige identidade, dados bancários/fiscais e aceite de contrato. Não posso fazer isso por você.
   - PRÓXIMA ETAPA: definir a variável `AMAZON_TAG` no repositório (`gh variable set AMAZON_TAG -R IMSMartins/leitor-digital -b xxx-20`); o deploy reconstrói o site com a tag.
   - Observação: a contagem de 180 dias para 3 vendas começa no cadastro. O ideal é cadastrar logo antes ou logo depois de o site ir ao ar.

2. ✅ **Publicação do site (GitHub Pages)**: autorizada e feita em 2026-12-08 → https://imsmartins.github.io/leitor-digital/
   ~~antes:~~
   - AÇÃO: autorizar a criação de um repositório **público** na sua conta GitHub (já logada no `gh`) e a ativação do Pages, ou indicar outro host/domínio.
   - MOTIVO: publicar conteúdo público em seu nome exige sua autorização explícita. O plano gratuito do Pages exige repositório público, e o nome de usuário do GitHub aparecerá na URL (`usuario.github.io/...`), a menos que se use um domínio próprio (pago, opcional).
   - PRÓXIMA ETAPA: criar o repositório, configurar variáveis e publicar via Actions.

3. 🟡 **Contato público do site**: provisoriamente, as Issues do repositório. Opcional: informar um e-mail dedicado ao projeto.
   ~~antes:~~
   - AÇÃO: indicar um e-mail de contato para exibir no site (de preferência um e-mail criado só para o projeto).
   - MOTIVO: transparência/LGPD (canal para o titular de dados e para correções). Não vou expor um e-mail pessoal sem sua escolha.

4. ✅ **GoatCounter**: código `imsmartins`, ativo em 2026-12-08.
   ~~antes:~~
   - AÇÃO: criar uma conta em https://www.goatcounter.com e informar o código do site (ex.: `leitordigital`).
   - MOTIVO: criação de conta e aceite de termos.
   - PRÓXIMA ETAPA: ativar visitas e cliques no build.

5. 🟡 **Persistência da operação**: o código já está salvo no GitHub. Falta guardar a pasta local para tarefas agendadas.
   ~~antes:~~
   - AÇÃO: manter esta pasta (a app oferece mover/guardar abaixo da resposta) e/ou autorizar o repositório (item 2).
   - MOTIVO: esta sessão usa uma pasta temporária, apagada junto com a sessão. Tarefas agendadas precisam de uma pasta permanente.

6. **(Opcional) Redes sociais**: perfis no Pinterest e no TikTok só podem ser criados e conectados por você.

7. ✅ **Google Search Console**: propriedade correta criada; meta tag `NG8ePO_…` publicada em 2026-12-08. ✅ Verificada; sitemap enviado em 2026-12-08 (status inicial "Não foi possível buscar", que é normal logo após o envio; o sitemap foi validado: 200, XML ok, 12 URLs). Indexação solicitada para 4 páginas (/, quiz, Kindle×Paperwhite, presente). Reconferir o status do sitemap a partir de 2026-12-11. (Histórico: a primeira propriedade foi criada com a URL errada.) Remover essa propriedade e criar uma de prefixo de URL para `https://imsmartins.github.io/leitor-digital/`, depois verificar por Tag HTML. Se o código mudar, enviá-lo.
   ~~antes:~~
   - AÇÃO: em https://search.google.com/search-console, adicionar a propriedade de prefixo de URL `https://imsmartins.github.io/leitor-digital/`. Escolher a verificação por **tag HTML** e me enviar o código `content="..."`.
   - MOTIVO: só o proprietário pode verificar o site no Google com a conta dele.
   - PRÓXIMA ETAPA: incluir a meta tag, publicar e enviar `sitemap.xml`. (O robots.txt em subpasta não vale para o Google, então o sitemap precisa ser enviado pelo Search Console.)
