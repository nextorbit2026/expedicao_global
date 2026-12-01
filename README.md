# Expedição Global com a Lina

Jogo ilustrado e animado criado para o desafio **Meu primeiro investimento internacional**, do HackLab Glina 2026. A expedição convida quem está começando a explorar cotas, tokens, carteiras, registros, câmbio e riscos com exemplos fictícios. É uma experiência educativa: não há dinheiro real, indicação de investimento ou promessa de retorno.

A pessoa começa com cinco perguntas de aquecimento e atravessa cinco ilhas em rodadas de **mito ou fato**. O banco tem 40 cartas, com cinco sorteadas por ilha em cada partida. Há ainda um laboratório de câmbio, uma reflexão sobre perfil de risco, cenários de diversificação e um questionário final. Cartas respondidas incorretamente retornam para revisão.

O jogo é um site estático: não precisa de banco de dados, chave de API, conta de investimento nem comando de compilação. As respostas e o progresso ficam na aba; o resumo só é baixado se a pessoa escolher.

## Como executar

Abra `site/index.html` no navegador. Se tiver Node.js, também pode executar `node preview.cjs` na raiz deste projeto e abrir `http://127.0.0.1:4183`. Não é necessário instalar pacotes.

Os arquivos da interface ficam em `site/` e as imagens em `site/assets/`. A Lina, o mapa e o baú estão incluídos; as fontes do Google têm alternativas do sistema se não carregarem.

## Como enviar pelo painel do Cloudflare

1. Entre no painel do Cloudflare e abra **Workers & Pages**.
2. Escolha **Create application**, procure a opção **Pages / Direct Upload** e selecione **Drag and drop your files**. Os nomes podem aparecer traduzidos ou mudar um pouco no painel.
3. Escolha um nome para o projeto, por exemplo `expedicao-global-glina`.
4. Envie a pasta **`site`** ou um ZIP criado a partir do conteúdo dela, com `index.html` na raiz do ZIP. Quem recebeu o pacote local também pode usar o arquivo `Expedicao_Global_Cloudflare.zip` preparado separadamente.
5. Selecione **Deploy site** e aguarde a publicação. Abra o endereço `*.pages.dev` que o Cloudflare informar e teste o jogo no computador e no celular.

O endereço publicado normalmente fica acessível pela internet. A publicação é feita por você no painel; este pacote não publica nada sozinho. Para atualizar um projeto de upload direto posteriormente, use **Create a new deployment** e envie um ZIP atualizado.

O [guia oficial do Cloudflare para Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) descreve o envio de ZIP ou pasta. Projetos criados por Direct Upload não podem ser convertidos depois para integração automática com Git; para usar integração com Git, é preciso criar outro projeto.

## Se preferir conectar ao GitHub

No Cloudflare Pages, escolha **Import an existing Git repository** e conecte este repositório. Configure:

- Framework: nenhum / `None`.
- Comando de build: vazio ou `exit 0`.
- Diretório de saída / build output directory: `site`.
- Variáveis de ambiente: nenhuma necessária.

O [guia oficial para HTML estático](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) explica essa modalidade. Cada atualização enviada à branch de produção pode gerar uma nova publicação automaticamente. Revise o nome da branch e as configurações no painel.

## Trabalho ainda necessário para o HackLab

- Testar com pelo menos três pessoas reais do público escolhido, sem publicar seus nomes ou dados financeiros. Registrar duração, respostas antes/depois, dificuldades e mudanças feitas. Não inventar resultados.
- Confirmar, com esses testes, se o percurso cabe nos 15 minutos previstos no enunciado.
- Gravar o vídeo de até três minutos e concluir os demais materiais, conforme o edital e as instruções do evento.
- Revisar o conteúdo e definir a licença dos arquivos originais. Não foi adicionada uma licença ao repositório; as imagens e demais materiais de terceiros conservam seus próprios termos.

## Fontes e créditos

- Personagem Lina: [HackLab Glina](https://www.hacklabglina.com/#lina), disponibilizada para uso em projetos do evento. A imagem oficial foi incluída em `site/assets/lina-ola.png` sem modificar suas proporções ou cores.
- Mapa e baú: criados com a ferramenta integrada ImageGen da OpenAI. Os prompts completos estão em [CREDITOS_E_PROMPTS.md](CREDITOS_E_PROMPTS.md).
- Dinâmica original da Expedição: desenvolvida com auxílio do Claude. Ilustrações adicionais, animações, bússola de risco, comparação de diversificação e pacote para Cloudflare: desenvolvidos com auxílio do Codex (OpenAI). O time deve revisar e compreender toda a solução.
- Conteúdo financeiro: [CVM — risco e retorno](https://www.gov.br/investidor/pt-br/investir/antes-de-investir/entenda-as-caracteristicas-dos-investimentos/risco-e-a-relacao-risco-x-retorno), [CVM — cuidados ao investir](https://www.gov.br/investidor/pt-br/investir/cuidados-ao-investir/evitando-problemas), [CVM — criptoativos e valores mobiliários](https://www.gov.br/cvm/pt-br/assuntos/noticias/2022/cvm-divulga-parecer-de-orientacao-sobre-criptoativos-e-o-mercado-de-valores-mobiliarios) e [enunciado do HackLab](https://www.hacklabglina.com/#meu-primeiro-investimento-internacional).
- Fontes tipográficas DM Sans e DM Serif Display servidas pelo Google Fonts, com alternativas do sistema.
