# Expedição Global — versão ilustrada e animada

Esta versão parte do jogo “Expedição Global com a Lina” criado com o Claude e mantém a dinâmica de cinco ilhas, cartas de mito ou fato, gesto de arrastar, pontuação e laboratório de câmbio. A versão animada acrescenta um arquipélago ilustrado, baú de cartas, movimento visual no mapa e nas cartas, uma bússola educativa de risco e dois cenários de diversificação. Nada usa dinheiro real ou constitui recomendação de investimento.

## Como abrir

Abra `site/index.html` no navegador ou execute `node preview.cjs` e acesse `http://127.0.0.1:4183`. Na pasta `site`, o arquivo `index.html` usa `expedicao-base.css`, `expedicao-motion.css`, `expedicao-art.js`, `expedicao-animada.js` e as imagens em `assets/`.

As animações adicionais respeitam a preferência de movimento reduzido do dispositivo. A imagem oficial da Lina está incluída em `site/assets/lina-ola.png`, com cores e proporções preservadas.

## Verificação realizada

Foi percorrida uma partida completa no navegador, com aquecimento, cinco ilhas, cartas certas e erradas, laboratório de câmbio, bússola de risco, cenários de diversificação e questionário final. Foram conferidos o gesto de arrastar uma carta e o mapa em largura de celular. Isso é um teste técnico, não um estudo de aprendizagem com participantes.

**Ainda faltam os testes com pelo menos três pessoas reais do público escolhido.** Anote resultados anônimos, duração, dificuldades e mudanças observadas; não invente evidências. O tempo de 10 a 15 minutos precisa ser confirmado com essas pessoas. Também faltam o vídeo e os demais materiais necessários à submissão do HackLab.

## Créditos de arte e prompts

As duas imagens abaixo foram geradas com a ferramenta integrada **ImageGen da OpenAI** em 01/12/2026, a partir dos seguintes prompts. A arte é usada como cenário e adorno; os conceitos e exemplos são escritos e verificados separadamente.

### `site/assets/expedicao-mapa-v1.png`

> Use case: illustration-story. Asset type: background illustration for a playful Brazilian financial-education browser game, displayed behind an interactive archipelago map. Create a single wide landscape 16:9 painterly digital game-world panorama seen from a gentle aerial/isometric angle: a whimsical tropical archipelago with five varied tiny islands, turquoise and deep-teal sea, soft waves, clouds and a winding empty sea route; subtle visual nods to a round bakery, a tiny ticket-like tower, a welcoming harbor, a book-shaped lighthouse and a green mountain. Warm peach, mint, honey and ocean blue palette. Friendly, polished and imaginative, suitable for a game for beginners of all ages. Leave generous uncluttered ocean across the image so interactive game buttons and route overlay remain readable. Draw only the environment; no people, no mascots, no text, no letters, no logos, no watermarks, no numbers, no fake UI or interface. The game's original Lina character will be composited separately.

### `site/assets/bau-conhecimento-v1.png`

> Use case: stylized-concept. Asset type: transparent game asset for a financial education adventure. Create one friendly whimsical explorer's treasure chest, slightly open, with five blank colorful playing cards, a little compass and a few glowing star-shaped sparkles emerging from it. The chest contains knowledge, not money: no coins, banknotes, currency symbols or financial logos. Polished 2D illustrated adventure-game aesthetic with rich teal, coral, mint and warm gold, soft dimensional shading and a clean silhouette. Frontal three-quarter view, centered, isolated with breathing room. No humans or mascots, no text, no letters, no numbers, no watermark. Background must be genuinely transparent.

A Lina é personagem da Glina e sua utilização no HackLab segue as instruções da [página oficial](https://www.hacklabglina.com/#lina). As ilustrações vetoriais das cartas e a estrutura original da expedição vieram do jogo elaborado com o Claude. A camada visual e as novas etapas de risco e diversificação foram adicionadas com o Codex. Os arquivos originais ainda não receberam uma licença; os materiais de terceiros conservam seus próprios termos.
