'use strict';
// Expedição Global com a Lina — jogo educativo. Todos os dados são fictícios e não são recomendação.

const LINA_IMG = 'assets/lina-ola.png';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const islands = [
  {
    id:'cota', name:'Cota', place:'Ilha da Cota', emoji:'🍰', color:'#f4a27f',
    title:'Uma parte de um conjunto',
    lead:'Uma cota é uma parte de uma estrutura de investimento. Ela representa uma participação conforme as regras e os documentos daquela estrutura.',
    analogy:'Um bolo dividido em 100 fatias iguais: uma fatia ajuda a visualizar uma parte do todo.',
    limit:'A cota não é um pedaço físico dos ativos. Direitos, custos e condições estão nos documentos, e o valor pode mudar.',
    cards:[
      {t:'Uma cota representa uma participação em uma estrutura de investimento.', f:true, why:'Isso mesmo: a cota é uma parte do conjunto, com regras definidas nos documentos.'},
      {t:'Ter uma cota garante lucro todo mês.', f:false, why:'Cota não promete lucro. O valor dela pode subir, cair ou ficar parado.'},
      {t:'Os direitos de quem tem cota estão descritos nos documentos da estrutura.', f:true, why:'Os documentos dizem quais são os direitos, custos e condições da participação.'},
      {t:'Com 2 de 100 cotas, você é dono direto de 2 ativos específicos.', f:false, why:'As cotas representam uma participação no conjunto, não a posse direta de ativos escolhidos.'},
      {t:'O valor de uma cota pode subir ou cair ao longo do tempo.', f:true, why:'O valor acompanha o que acontece com os ativos da estrutura — pode subir, cair ou ficar parado.'},
      {t:'Pode haver custos e taxas para quem tem cotas.', f:true, why:'Custos e taxas variam de estrutura para estrutura e devem estar descritos nos documentos.'},
      {t:'Comprar uma cota é o mesmo que emprestar dinheiro com juros garantidos.', f:false, why:'Cota é participação, não empréstimo com juros combinados. O resultado pode variar, inclusive com perda.'},
      {t:'Em qualquer investimento, todas as cotas sempre têm exatamente os mesmos direitos.', f:false, why:'Depende dos documentos: algumas estruturas têm classes de cotas com direitos e regras diferentes.'}
    ]
  },
  {
    id:'tokenizacao', name:'Tokenização', place:'Vila do Token', emoji:'🎟️', color:'#f6c453',
    title:'A cota ganha uma representação digital',
    lead:'Tokenizar é representar algo por um token: um registro digital que, neste exemplo, está ligado a uma cota em uma rede blockchain.',
    analogy:'Um ingresso digital: ele representa uma entrada, mas não é o espetáculo em si.',
    limit:'O token, sozinho, não comprova que o patrimônio existe nem garante direitos. É preciso verificar documentos e responsáveis.',
    cards:[
      {t:'Um token pode ser a representação digital de uma cota.', f:true, why:'É exatamente isso: o token representa a cota em um registro digital.'},
      {t:'Se existe um token, o patrimônio por trás dele com certeza existe.', f:false, why:'O token não prova sozinho que o patrimônio existe. Isso precisa ser verificado.'},
      {t:'Tokenizar um investimento elimina o risco de perda.', f:false, why:'A tecnologia muda a forma de registro, não os riscos do investimento.'},
      {t:'Vale verificar quem emite o token e quais documentos o sustentam.', f:true, why:'Emissor, documentos e responsáveis são perguntas essenciais antes de qualquer decisão.'},
      {t:'Todo token é uma criptomoeda igual às que aparecem no noticiário.', f:false, why:'Token é um registro digital que pode representar coisas diferentes, como uma cota. Nem todo token é uma criptomoeda.'},
      {t:'Uma oferta com token que promete retorno alto e garantido merece desconfiança.', f:true, why:'Promessa de ganho alto e garantido é um sinal de alerta comum em golpes. Desconfie e pesquise antes.'},
      {t:'Por ser digital, um token sempre pode ser vendido na hora e pelo preço desejado.', f:false, why:'Pode não haver comprador, pode haver prazos e regras de resgate. Digital não quer dizer líquido.'},
      {t:'Um token pode ser transferido entre carteiras, conforme as regras da rede e da estrutura.', f:true, why:'Sim, mas as regras importam: algumas estruturas limitam quem pode receber ou quando pode transferir.'}
    ]
  },
  {
    id:'carteira', name:'Carteira', place:'Porto da Carteira', emoji:'🔑', color:'#bfe6d8',
    title:'Quem pode autorizar movimentações?',
    lead:'Uma carteira digital ajuda a acessar e movimentar tokens usando chaves. Dependendo do serviço, a própria pessoa ou um custodiante controla essas chaves.',
    analogy:'Um chaveiro: as chaves permitem abrir portas e autorizar ações.',
    limit:'Não é um cofre mágico: perda de acesso, golpe ou falha de quem guarda podem causar problemas.',
    cards:[
      {t:'Uma carteira digital usa chaves para autorizar movimentações de tokens.', f:true, why:'Correto: as chaves são o que permite autorizar uma movimentação.'},
      {t:'Uma carteira digital impede qualquer golpe.', f:false, why:'Golpes continuam possíveis. Cuidado com links, pedidos de senha e promessas fáceis.'},
      {t:'Saber quem controla as chaves — você ou um custodiante — é importante.', f:true, why:'Quem controla as chaves define quem pode movimentar e como recuperar o acesso.'},
      {t:'Se perder o acesso à carteira, sempre dá para recuperar com um clique.', f:false, why:'A recuperação depende do serviço. Em alguns casos, perder as chaves pode significar perder o acesso.'},
      {t:'Nunca se deve compartilhar a senha ou as palavras de recuperação da carteira.', f:true, why:'Quem tem essas informações pode movimentar os tokens. Guarde-as só com você.'},
      {t:'Se o “suporte” pede suas chaves por mensagem, é normal fornecer.', f:false, why:'Pedido de chave ou senha por mensagem é sinal clássico de golpe. Serviços sérios não pedem isso.'},
      {t:'Em alguns serviços, um custodiante guarda as chaves em nome da pessoa.', f:true, why:'Isso existe. Aí vale entender quem é o custodiante, suas regras e o que acontece se ele tiver problemas.'},
      {t:'Ter uma carteira digital já significa ter dinheiro investido.', f:false, why:'A carteira é uma ferramenta de acesso. Ter uma não significa possuir investimentos.'}
    ]
  },
  {
    id:'registro', name:'Registro', place:'Torre do Registro', emoji:'📒', color:'#9fd0e0',
    title:'Um histórico que pode ser conferido',
    lead:'Um registro em blockchain pode mostrar saldos e movimentações de tokens entre endereços, de acordo com as características da rede.',
    analogy:'Um livro de registros compartilhado, em que movimentações podem ser conferidas.',
    limit:'O registro não comprova sozinho quem é o titular, se o patrimônio existe ou se o investimento é bom.',
    cards:[
      {t:'Um registro em blockchain pode mostrar movimentações entre endereços.', f:true, why:'Sim: o histórico mostra transferências, conforme as regras da rede.'},
      {t:'Se a transferência está registrada, o investimento é seguro.', f:false, why:'Registrar uma movimentação não diz nada sobre a qualidade ou a segurança do investimento.'},
      {t:'O registro sozinho não prova a existência do patrimônio fora da rede.', f:true, why:'Exato: o livro conta o que foi anotado nele, não tudo o que acontece fora dele.'},
      {t:'Estar na blockchain garante que o preço da cota não vai cair.', f:false, why:'Preço e registro são coisas diferentes. O registro não controla o mercado.'},
      {t:'Nem toda blockchain é aberta a todos: redes podem ter regras de acesso diferentes.', f:true, why:'Existem redes públicas e redes com acesso restrito. Vale saber em qual rede o token está.'},
      {t:'Em geral, um registro confirmado em blockchain é difícil de alterar.', f:true, why:'Por isso o histórico é confiável como registro — e por isso um erro de envio pode ser difícil de desfazer.'},
      {t:'Se o registro mostra um endereço, ele também mostra o nome e o CPF do dono.', f:false, why:'Um endereço não revela sozinho quem é o titular. Identidade é outra verificação.'},
      {t:'Uma transferência enviada por engano sempre pode ser cancelada pela rede.', f:false, why:'Muitas vezes não há como desfazer. Confira o destino com calma antes de autorizar.'}
    ]
  },
  {
    id:'risco', name:'Risco', place:'Montanha do Risco', emoji:'🧭', color:'#e0764f',
    title:'O que pode acontecer pelo caminho?',
    lead:'Risco é a possibilidade de o resultado ser diferente do esperado, inclusive com perda. Uma cota em dólar é afetada pelo ativo, pelo câmbio e por outros fatores.',
    analogy:'Uma viagem: olhar o mapa ajuda, mas não controla o clima.',
    limit:'Riscos incluem dificuldade de resgate, falhas, golpes e problemas de quem emite ou guarda. Tecnologia não os elimina.',
    cards:[
      {t:'O câmbio pode reduzir o valor em reais de uma cota em dólar.', f:true, why:'Se o dólar cair frente ao real, o mesmo valor em dólar vale menos em reais.'},
      {t:'Investimentos em dólar sempre sobem quando convertidos para reais.', f:false, why:'O câmbio sobe e desce. Não existe “sempre” quando o assunto é preço.'},
      {t:'Pode haver prazo ou dificuldade para resgatar o dinheiro.', f:true, why:'Liquidez é um risco: nem sempre dá para sacar quando se quer.'},
      {t:'Diversificar elimina todas as perdas.', f:false, why:'Diversificar pode reduzir a concentração, mas ativos podem cair juntos.'},
      {t:'Retorno passado não garante retorno futuro.', f:true, why:'O que aconteceu antes não se repete por obrigação. Cuidado com quem usa o passado como promessa.'},
      {t:'Quanto maior a promessa de ganho rápido, menor o risco.', f:false, why:'É o contrário: ganhos maiores costumam vir com riscos maiores — e promessa de ganho rápido é sinal de alerta.'},
      {t:'Saber quando você vai precisar do dinheiro importa ao entender um investimento.', f:true, why:'Se precisar antes de um prazo de resgate, pode não conseguir sacar ou ter de aceitar um valor menor.'},
      {t:'Se quem emite ou guarda os ativos tiver problemas, o investidor pode ser afetado.', f:true, why:'Esse é o risco de contraparte: por isso vale conhecer os responsáveis pela estrutura.'}
    ]
  }
];

const before = [
  {topic:'cota', q:'Em uma estrutura de investimento, o que pode representar uma cota?', options:['Uma participação em uma estrutura, conforme suas regras.','Um lucro garantido em todo mês.','Ainda não sei.'], correct:0},
  {topic:'tokenizacao', q:'Um token associado a uma cota, por si só, comprova que o patrimônio existe?', options:['Sim, sempre comprova.','Não. A representação digital não basta para essa verificação.','Ainda não sei.'], correct:1},
  {topic:'carteira', q:'Qual é uma função de uma carteira digital nesse contexto?', options:['Ajudar a acessar e autorizar movimentações de tokens.','Impedir todo tipo de golpe.','Ainda não sei.'], correct:0},
  {topic:'registro', q:'O que um registro de movimentação em uma rede pode mostrar?', options:['Uma movimentação entre endereços, conforme a rede.','Que o investimento é seguro e apropriado para todos.','Ainda não sei.'], correct:0},
  {topic:'risco', q:'Se uma cota mantém o preço em dólar, seu valor em reais pode cair?', options:['Não, pois o preço em dólar não mudou.','Sim, se o dólar cair em relação ao real.','Ainda não sei.'], correct:1}
];
const after = [
  {topic:'cota', q:'Uma pessoa tem uma cota em uma estrutura fictícia. O que ela deve conferir para entender sua participação?', options:['Os direitos e as condições nos documentos da estrutura.','A garantia de um lucro mensal fixo.','Ainda não sei.'], correct:0},
  {topic:'tokenizacao', q:'O que é necessário além de observar um token para entender uma cota tokenizada?', options:['Nada: o token prova tudo sozinho.','Verificar o patrimônio, os documentos e os responsáveis.','Ainda não sei.'], correct:1},
  {topic:'carteira', q:'Ao usar uma carteira para movimentar tokens, o que é importante entender?', options:['Quem controla as chaves e o que acontece se o acesso for perdido.','Que a carteira elimina o risco de golpes.','Ainda não sei.'], correct:0},
  {topic:'registro', q:'Uma transferência aparece em blockchain. O que essa informação, sozinha, permite afirmar?', options:['Que houve um registro de movimentação, conforme as regras da rede.','Que o investimento é seguro e que seu patrimônio existe.','Ainda não sei.'], correct:0},
  {topic:'risco', q:'Uma cota vale a mesma quantia em dólar, mas o dólar fica mais barato em reais. O que pode acontecer com o valor em reais?', options:['Pode cair; o registro não impede essa perda.','Não pode cair, pois blockchain protege o preço.','Ainda não sei.'], correct:0}
];

const CARD_TIME = 15000;
const ROUND_SIZE = 5;
const fresh = () => ({score:0, combo:0, maxCombo:0, pre:[], post:[], stars:[0,0,0,0,0], mistakes:{}, unlocked:0, avatarAt:0, teachback:'', startedAt:Date.now(), finishedAt:null, missions:new Set()});
let state = fresh();
let keyHandler = null;
let timerRaf = 0;

const game = document.querySelector('#game');
const $ = (sel, root = game) => root.querySelector(sel);

/* ---------- som ---------- */
let audio = null, muted = false;
function tone(freq, dur = .12, type = 'sine', delay = 0, vol = .12) {
  if (muted) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const t = audio.currentTime + delay, o = audio.createOscillator(), g = audio.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur + .02);
  } catch { /* sem áudio disponível */ }
}
const sfx = {
  tap: () => tone(520, .06, 'triangle'),
  good: () => { tone(660, .1, 'triangle'); tone(880, .14, 'triangle', .08); },
  bad: () => { tone(220, .18, 'sawtooth', 0, .06); tone(170, .22, 'sawtooth', .1, .05); },
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, .18, 'triangle', i * .11)),
  step: () => tone(400 + Math.random() * 200, .05, 'square', 0, .03)
};
document.querySelector('#mute').addEventListener('click', e => {
  muted = !muted;
  e.currentTarget.textContent = muted ? '🔇' : '🔊';
  e.currentTarget.setAttribute('aria-pressed', String(muted));
  e.currentTarget.setAttribute('aria-label', muted ? 'Ligar som' : 'Desligar som');
});

/* ---------- efeitos ---------- */
const canvas = document.querySelector('#fx'), ctx = canvas.getContext('2d');
let parts = [], fxRunning = false;
function sizeCanvas() { canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }
addEventListener('resize', sizeCanvas); sizeCanvas();
const palette = ['#f6c453', '#e0764f', '#bfe6d8', '#2a7d76', '#ffffff', '#f4a27f'];
function burst(x, y, n = 24, spread = 7) {
  if (reduceMotion) return;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, s = Math.random() * spread + 2;
    parts.push({x, y, vx:Math.cos(a) * s, vy:Math.sin(a) * s - 3, g:.25, life:60 + Math.random() * 30, size:4 + Math.random() * 5, c:palette[i % palette.length], r:Math.random() * 6, vr:(Math.random() - .5) * .3});
  }
  runFx();
}
function confetti(n = 140) {
  if (reduceMotion) return;
  for (let i = 0; i < n; i++) parts.push({x:Math.random() * innerWidth, y:-20 - Math.random() * innerHeight * .5, vx:(Math.random() - .5) * 3, vy:Math.random() * 3 + 2, g:.05, life:220, size:6 + Math.random() * 6, c:palette[i % palette.length], r:Math.random() * 6, vr:(Math.random() - .5) * .25});
  runFx();
}
function runFx() {
  if (fxRunning) return; fxRunning = true;
  const loop = () => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(p => p.life-- > 0 && p.y < innerHeight + 40);
    for (const p of parts) {
      p.vy += p.g; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.min(1, p.life / 30);
      ctx.fillStyle = p.c; ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2); ctx.restore();
    }
    if (parts.length) requestAnimationFrame(loop); else { fxRunning = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  };
  requestAnimationFrame(loop);
}
function floatText(text, x, y, color) {
  const el = document.createElement('div');
  el.className = 'float'; el.textContent = text; el.style.left = `${x}px`; el.style.top = `${y}px`;
  if (color) el.style.color = color;
  document.body.appendChild(el); setTimeout(() => el.remove(), 1000);
}
let toastTimer = 0;
function toast(msg) {
  const t = document.querySelector('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}

/* ---------- HUD ---------- */
let shownScore = 0;
function updateHud() {
  const el = document.querySelector('#score'), chip = document.querySelector('#score-chip');
  const target = state.score, start = shownScore, t0 = performance.now();
  const step = now => {
    const k = Math.min(1, (now - t0) / 500);
    shownScore = Math.round(start + (target - start) * k); el.textContent = shownScore.toLocaleString('pt-BR');
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  if (target !== start) { chip.classList.remove('bump'); void chip.offsetWidth; chip.classList.add('bump'); }
  const combo = document.querySelector('#combo-chip');
  combo.hidden = state.combo < 2;
  document.querySelector('#combo').textContent = `x${state.combo}`;
  if (state.combo >= 2) { combo.classList.remove('bump'); void combo.offsetWidth; combo.classList.add('bump'); }
}

/* ---------- utilidades ---------- */
function linaFace() { return `<span class="lina-face" aria-hidden="true"><img src="${LINA_IMG}" alt="" onerror="this.replaceWith('L')"></span>`; }
function lina(text, label = 'LINA') { return `<div class="lina">${linaFace()}<div class="bubble"><strong>${label}</strong>${text}</div></div>`; }
function setScene(html) {
  stopTimer(); keyHandler = null;
  game.innerHTML = `<div class="scene">${html}</div>`;
  game.focus({preventScroll:true}); scrollTo({top:0, behavior:'auto'});
}
function shuffle(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
function escapeText(v) { return String(v).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c])); }
function brl(n) { return n.toLocaleString('pt-BR', {style:'currency', currency:'BRL'}); }
document.addEventListener('keydown', e => { if (keyHandler) keyHandler(e); });

/* ---------- 1. início ---------- */
function renderStart() {
  setScene(`<section class="start" aria-labelledby="t-start">
    <div>
      <span class="tag">✦ Jogo · HackLab Glina 2026</span>
      <h1 id="t-start">Expedição <em>Global</em> com a Lina</h1>
      <p class="lead">Atravesse cinco ilhas, separe <strong>mitos</strong> de <strong>fatos</strong> sobre cotas tokenizadas e descubra o que um token <strong>não</strong> garante — antes de qualquer decisão.</p>
      <div class="badges"><span>⏱ 10 a 15 min</span><span>🃏 40 cartas de mito ou fato</span><span>🧪 Laboratório do câmbio</span><span>🔒 Sem cadastro</span></div>
      <button class="btn btn-go" id="go" type="button">Começar a expedição ▸</button>
      <p class="note">Valores e situações são fictícios. Não há dinheiro real ou recomendação. As respostas ficam nesta aba, sem cadastro.</p>
    </div>
    <div class="hero" aria-hidden="true">
      <div class="hero-ring"></div>
      <span class="orbit-coin">${artSvg('tokenizacao')}</span><span class="orbit-coin">${artSvg('carteira')}</span><span class="orbit-coin">${artSvg('cota')}</span>
      <img src="${LINA_IMG}" alt="" onerror="this.outerHTML='<div class=&quot;hero-fallback&quot;>L</div>'">
    </div>
  </section>`);
  $('#go').addEventListener('click', () => { sfx.win(); state = fresh(); shownScore = 0; updateHud(); renderQuiz('pre', 0); });
}

/* ---------- 2. aquecimento e desafio final ---------- */
function renderQuiz(kind, i) {
  const items = kind === 'pre' ? before : after, item = items[i], answers = kind === 'pre' ? state.pre : state.post;
  const dots = items.map((_, k) => `<i class="${k < i ? 'done' : k === i ? 'on' : ''}"></i>`).join('');
  const intro = kind === 'pre'
    ? lina('Antes de zarpar, cinco perguntas rápidas para eu saber de onde você parte. <b>Sem gabarito agora</b> — pode marcar “ainda não sei”.', 'AQUECIMENTO')
    : lina('Último desafio! Perguntas parecidas com as do início. No final você vê seu antes e depois.', 'DESAFIO FINAL');
  setScene(`<section class="panel" aria-labelledby="q-t">
    <div class="quiz-top"><span class="tag ${kind === 'pre' ? '' : 'coral'}">${kind === 'pre' ? 'Aquecimento' : 'Desafio final'} · ${i + 1}/5</span><div class="dots" aria-hidden="true">${dots}</div></div>
    ${i === 0 ? intro : ''}
    <h2 class="q-title" id="q-t">${item.q}</h2>
    <div class="opts">${item.options.map((o, k) => `<button type="button" class="opt" data-k="${k}"><b>${String.fromCharCode(65 + k)}</b><span>${o}</span></button>`).join('')}</div>
    <p class="note" style="margin-top:1rem">Atalho: teclas A, B ou C.</p>
  </section>`);
  let locked = false;
  const pick = k => {
    if (locked) return; locked = true;
    answers[i] = k; sfx.tap();
    const btn = $(`.opt[data-k="${k}"]`); btn.classList.add('picked');
    const r = btn.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 10, 4);
    setTimeout(() => {
      if (i < 4) renderQuiz(kind, i + 1);
      else if (kind === 'pre') { toast('Aquecimento concluído! Bora pro mapa 🗺️'); renderMap(); }
      else { state.finishedAt = Date.now(); renderResults(); }
    }, 420);
  };
  game.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => pick(Number(b.dataset.k))));
  keyHandler = e => { const k = 'abc'.indexOf(e.key.toLowerCase()); if (k >= 0) pick(k); };
}

/* ---------- 3. mapa ---------- */
const NODES = [[90, 380], [225, 190], [385, 330], [525, 140], [665, 320], [760, 120]];
function seg(a, b) { const dx = (b[0] - a[0]) * .55; return `C${a[0] + dx},${a[1]} ${b[0] - dx},${b[1]} ${b[0]},${b[1]}`; }
function fullPath(upto = NODES.length - 1) { let d = `M${NODES[0][0]},${NODES[0][1]}`; for (let i = 1; i <= upto; i++) d += ` ${seg(NODES[i - 1], NODES[i])}`; return d; }
function renderMap() {
  const done = state.stars.filter(Boolean).length;
  const nodes = NODES.map(([x, y], i) => {
    const isFinal = i === 5, isl = islands[i];
    const locked = i > state.unlocked, current = i === state.unlocked, stars = isFinal ? 0 : state.stars[i];
    const label = isFinal ? 'Desafio final' : isl.place;
    const status = locked ? 'bloqueada' : stars ? `concluída com ${stars} de 3 estrelas` : 'disponível';
    return `<g class="node ${locked ? 'locked' : ''} ${current ? 'current' : ''}" data-i="${i}" tabindex="${locked ? -1 : 0}" role="button" aria-label="${label}, ${status}" ${locked ? 'aria-disabled="true"' : ''}>
      ${current ? `<ellipse class="ring" cx="${x}" cy="${y + 20}" rx="66" ry="24" fill="none" stroke="#f6c453" stroke-width="4"/>` : ''}
      <ellipse cx="${x}" cy="${y + 30}" rx="66" ry="17" fill="#0e353b" opacity=".35"/>
      <g class="isle">
        <ellipse cx="${x}" cy="${y + 22}" rx="62" ry="20" fill="${locked ? '#b9b39a' : '#ecd39b'}"/>
        <ellipse cx="${x}" cy="${y + 15}" rx="54" ry="16" fill="${locked ? '#6f9a8f' : '#7cc39d'}"/>
        <ellipse cx="${x}" cy="${y + 13}" rx="36" ry="9" fill="${isFinal ? '#f6c453' : isl.color}" opacity="${locked ? .25 : .6}"/>
        <svg x="${x - 40}" y="${y - 58}" width="80" height="80" viewBox="0 0 120 120" ${locked ? 'opacity=".9"' : ''}>${ART[locked ? 'lock' : isFinal ? 'final' : isl.id]}</svg>
      </g>
      <rect x="${x - label.length * 4.4 - 12}" y="${y + 44}" width="${label.length * 8.8 + 24}" height="26" rx="13" fill="#0b2229" opacity=".72"/>
      <text x="${x}" y="${y + 62}" text-anchor="middle" font-size="15" fill="#fff">${label}</text>
      ${!isFinal && stars ? `<text x="${x}" y="${y - 62}" text-anchor="middle" font-size="18" fill="#f6c453">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</text>` : ''}
    </g>`;
  }).join('');
  setScene(`<section class="map-wrap" aria-labelledby="m-t">
    <div class="map-head"><div><span class="tag">Mapa da expedição · ${done}/5 ilhas</span><h2 id="m-t">${state.unlocked === 5 ? 'Rumo ao desafio final!' : `Próxima parada: ${islands[state.unlocked].place}`}</h2></div><p>Toque na ilha que está brilhando.</p></div>
    <div class="map"><svg viewBox="0 0 840 470" role="group" aria-label="Mapa com cinco ilhas e o desafio final">
      <path class="wave" d="M-40 60 q40 -16 80 0 t80 0 t80 0 t80 0" stroke="#3a8a8a" stroke-width="3" fill="none" opacity=".5"/>
      <path class="wave w2" d="M420 440 q40 -16 80 0 t80 0 t80 0 t80 0 t80 0" stroke="#3a8a8a" stroke-width="3" fill="none" opacity=".5"/>
      <path class="wave" d="M300 70 q30 -12 60 0 t60 0" stroke="#3a8a8a" stroke-width="3" fill="none" opacity=".4"/>
      <g transform="translate(130 70)"><g class="cloud"><ellipse rx="38" ry="12" fill="#fff" opacity=".16"/><ellipse cx="14" cy="-9" rx="20" ry="12" fill="#fff" opacity=".16"/></g></g>
      <g transform="translate(620 50)"><g class="cloud c2"><ellipse rx="30" ry="10" fill="#fff" opacity=".13"/><ellipse cx="-10" cy="-7" rx="16" ry="10" fill="#fff" opacity=".13"/></g></g>
      <g transform="translate(250 425)"><g class="boat"><path d="M-26 0 h52 l-10 14 h-32z" fill="#e0764f"/><path d="M0 -2 V-40" stroke="#fff" stroke-width="3"/><path d="M2 -38 L24 -6 H2z" fill="#fff"/><path d="M-2 -32 L-18 -6 H-2z" fill="#bfe6d8"/></g></g>
      <g transform="translate(560 410)"><g class="fish"><path d="M0 0 q10 -8 20 0 q-10 8 -20 0z M20 0 l8 -6 v12z" fill="#f6c453" opacity=".8"/></g></g>
      <path d="${fullPath()}" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round"/>
      ${state.unlocked > 0 ? `<path d="${fullPath(state.unlocked)}" fill="none" stroke="#f6c453" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round"/>` : ''}
      ${nodes}
      <g id="avatar"><circle r="20" fill="#fff" stroke="#e0764f" stroke-width="4"/><clipPath id="clip-av"><circle r="17"/></clipPath><image href="${LINA_IMG}" x="-26" y="-18" width="52" height="78" clip-path="url(#clip-av)" preserveAspectRatio="xMidYMin slice"/></g>
    </svg></div>
    <div class="map-legend"><span>✦ ${state.score.toLocaleString('pt-BR')} pontos</span><span>🔥 maior combo: x${state.maxCombo}</span><span>Exemplos fictícios · não é recomendação</span></div>
  </section>`);
  placeAvatar();
  const map = $('.map');
  if (map.scrollWidth > map.clientWidth) map.scrollLeft = NODES[state.unlocked][0] / 840 * map.scrollWidth - map.clientWidth / 2;
  game.querySelectorAll('.node').forEach(n => {
    const go = () => {
      const i = Number(n.dataset.i);
      if (i > state.unlocked) { toast('Complete a ilha anterior primeiro 🔒'); sfx.bad(); return; }
      sfx.tap(); i === 5 ? renderQuiz('post', 0) : renderIntro(i);
    };
    n.addEventListener('click', go);
    n.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
}
function placeAvatar() {
  const av = $('#avatar'); if (!av) return;
  const from = state.avatarAt, to = state.unlocked;
  const setAt = ([x, y]) => av.setAttribute('transform', `translate(${x + 50},${y - 34})`);
  if (from === to || reduceMotion) { setAt(NODES[to]); state.avatarAt = to; return; }
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', `M${NODES[from][0]},${NODES[from][1]} ${seg(NODES[from], NODES[to])}`);
  const len = p.getTotalLength(), t0 = performance.now(), dur = 1400; let lastStep = 0;
  setAt(NODES[from]);
  const step = now => {
    const k = Math.min(1, (now - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    const pt = p.getPointAtLength(len * e), hop = Math.abs(Math.sin(e * Math.PI * 6)) * 10;
    av.setAttribute('transform', `translate(${pt.x + 50},${pt.y - 34 - hop})`);
    if (now - lastStep > 180) { sfx.step(); lastStep = now; }
    if (k < 1) requestAnimationFrame(step); else { state.avatarAt = to; setAt(NODES[to]); }
  };
  requestAnimationFrame(step);
}

/* ---------- 4. apresentação da ilha ---------- */
function renderIntro(i) {
  const c = islands[i];
  setScene(`<section class="panel" aria-labelledby="i-t">
    <div class="intro-grid">
      <div class="big-art" style="--isle:${c.color}">${artSvg(c.id)}</div>
      <div><span class="tag">Ilha ${i + 1} de 5 · ${c.place}</span><h2 id="i-t">${c.title}</h2><p class="lead">${c.lead}</p></div>
    </div>
    <div class="facts">
      <div class="fact a"><h3>Uma comparação</h3>${c.analogy}</div>
      <div class="fact l"><h3>Onde a comparação termina</h3>${c.limit}</div>
    </div>
    ${lina('Agora vem a rodada <b>Mito ou Fato</b>: arraste a carta para a esquerda (mito) ou para a direita (fato), ou use os botões. Quanto mais rápido e em sequência, mais pontos!')}
    <div class="row end"><button class="btn btn-soft" id="back" type="button">◂ Mapa</button><button class="btn btn-go" id="play" type="button">Jogar rodada ▸</button></div>
  </section>`);
  $('#back').addEventListener('click', renderMap);
  $('#play').addEventListener('click', () => { sfx.tap(); renderRound(i); });
}

/* ---------- 5. rodada mito ou fato ---------- */
function stopTimer() { cancelAnimationFrame(timerRaf); timerRaf = 0; }
function renderRound(i) {
  const c = islands[i];
  // Sorteia ROUND_SIZE cartas, com pelo menos 2 fatos e 2 mitos.
  const facts = shuffle(c.cards.filter(x => x.f)), myths = shuffle(c.cards.filter(x => !x.f));
  const nFacts = Math.random() < .5 ? 2 : 3;
  const queue = shuffle([...facts.slice(0, nFacts), ...myths.slice(0, ROUND_SIZE - nFacts)]).map(card => ({...card, retry:false}));
  let firstTry = 0, answered = 0, busy = false, current = null, cardStart = 0, pausedLeft = 0;
  state.combo = 0; updateHud();

  setScene(`<section class="arena" aria-labelledby="r-t">
    <div class="arena-top"><h2 id="r-t">${c.emoji} Mito ou fato?</h2><span class="count" id="count"></span></div>
    <div class="deck" id="deck"><div class="zone left" id="zl">✕ MITO</div><div class="zone right" id="zr">FATO ✓</div></div>
    <div class="choose"><button class="btn btn-mito" id="b-mito" type="button">✕ Mito</button><button class="btn btn-fato" id="b-fato" type="button">Fato ✓</button></div>
    <p class="hint">Arraste a carta, toque nos botões ou use ← e →.</p>
    <p class="sr-only" id="live" aria-live="assertive"></p>
  </section>`);
  const deck = $('#deck');

  function drawCards() {
    deck.querySelectorAll('.card').forEach(el => el.remove());
    $('#count').textContent = `Carta ${Math.min(answered + 1, ROUND_SIZE)} de ${ROUND_SIZE}${queue[0]?.retry ? ' · revisão' : ''}`;
    if (!queue.length) return finish();
    queue.slice(1, 3).reverse().forEach((_, k, arr) => {
      const b = document.createElement('div'); b.className = `card ${arr.length - k === 1 ? 'back' : 'back2'}`; b.setAttribute('aria-hidden', 'true'); deck.appendChild(b);
    });
    current = queue[0];
    const el = document.createElement('div');
    el.className = 'card enter'; el.tabIndex = -1;
    el.innerHTML = `<span class="stamp s-mito">MITO</span><span class="stamp s-fato">FATO</span>
      <div><span class="c-head">${artSvg(c.id, 'c-art')}${current.retry ? '<span class="c-retry">↻ revisão</span>' : `<span class="c-place">${c.place}</span>`}</span><p class="c-text">${current.t}</p></div>
      <div class="timer" aria-hidden="true"><i></i></div>`;
    deck.appendChild(el);
    $('#live').textContent = current.t;
    drag(el); startTimer(CARD_TIME);
  }

  function startTimer(ms) {
    stopTimer(); cardStart = performance.now(); pausedLeft = ms;
    const bar = deck.querySelector('.card:not(.back):not(.back2) .timer i');
    const tick = now => {
      const left = pausedLeft - (now - cardStart);
      if (bar) bar.style.transform = `scaleX(${Math.max(0, left / CARD_TIME)})`;
      if (left <= 0) { stopTimer(); answer(null); return; }
      timerRaf = requestAnimationFrame(tick);
    };
    timerRaf = requestAnimationFrame(tick);
  }
  const timeLeft = () => Math.max(0, pausedLeft - (performance.now() - cardStart));

  function drag(el) {
    let x0 = 0, dx = 0, on = false;
    const zl = $('#zl'), zr = $('#zr'), sm = el.querySelector('.s-mito'), sf = el.querySelector('.s-fato');
    el.addEventListener('pointerdown', e => { if (busy) return; on = true; x0 = e.clientX; dx = 0; el.setPointerCapture(e.pointerId); el.style.transition = 'none'; el.classList.remove('enter'); });
    el.addEventListener('pointermove', e => {
      if (!on) return; dx = e.clientX - x0;
      el.style.transform = `translateX(${dx}px) rotate(${dx / 14}deg)`;
      sm.style.opacity = Math.max(0, -dx / 100); sf.style.opacity = Math.max(0, dx / 100);
      zl.classList.toggle('hot', dx < -60); zr.classList.toggle('hot', dx > 60);
    });
    const end = () => {
      if (!on) return; on = false; zl.classList.remove('hot'); zr.classList.remove('hot');
      if (Math.abs(dx) > 90) answer(dx > 0);
      else { el.style.transition = 'transform .3s cubic-bezier(.2,.9,.3,1.4)'; el.style.transform = ''; sm.style.opacity = 0; sf.style.opacity = 0; }
    };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  }

  function answer(saidFato) {
    if (busy || !current) return; busy = true;
    const left = timeLeft(); stopTimer();
    const el = deck.querySelector('.card:not(.back):not(.back2)');
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 3;
    const ok = saidFato === current.f, timeout = saidFato === null;
    if (ok) {
      state.combo++; state.maxCombo = Math.max(state.maxCombo, state.combo);
      const pts = 100 + Math.round(60 * left / CARD_TIME) + (state.combo - 1) * 25;
      state.score += pts; if (!current.retry) firstTry++;
      answered += current.retry ? 0 : 1;
      sfx.good(); burst(cx, cy, 26); floatText(`+${pts}`, cx - 30, cy);
      if (state.combo >= 3) setTimeout(() => toast(`🔥 Combo x${state.combo}!`), 150);
      el.classList.add(saidFato ? 'fly-r' : 'fly-l');
      updateHud(); queue.shift();
      showExplain(true, current, () => { busy = false; drawCards(); });
    } else {
      state.combo = 0; state.mistakes[c.id] = (state.mistakes[c.id] || 0) + 1;
      sfx.bad(); updateHud();
      el.classList.remove('enter'); el.style.transform = ''; el.classList.add('shake');
      if (navigator.vibrate) navigator.vibrate(120);
      const card = queue.shift();
      if (!card.retry) { answered++; queue.push({...card, retry:true}); }
      else queue.push({...card, retry:true});
      showExplain(false, card, () => { busy = false; drawCards(); }, timeout);
    }
  }

  function showExplain(good, card, next, timeout = false) {
    const box = document.createElement('div');
    box.className = `explain ${good ? 'good' : ''}`;
    const verdict = card.f ? 'FATO' : 'MITO';
    box.innerHTML = `<div class="panel" role="dialog" aria-modal="false" aria-labelledby="ex-t">
      <span class="tag ${good ? '' : 'coral'}">${good ? 'Acertou!' : timeout ? 'O tempo acabou' : 'Quase!'} · é ${verdict}</span>
      <h3 id="ex-t">${good ? ['Mandou bem!', 'Na mosca!', 'Isso aí!', 'Perfeito!'][Math.floor(Math.random() * 4)] : 'Vamos olhar de outro jeito'}</h3>
      <p>${card.why}${good ? '' : ' Essa carta volta no fim da rodada para você revisar.'}</p>
      <div class="row end"><button class="btn ${good ? 'btn-soft' : 'btn-go'}" type="button">${good ? 'Próxima carta ▸' : 'Entendi ▸'}</button></div>
    </div>`;
    document.body.appendChild(box);
    const btn = box.querySelector('button'); btn.focus({preventScroll:true});
    let closed = false;
    const close = () => { if (closed) return; closed = true; box.remove(); keyHandler = roundKeys; next(); };
    btn.addEventListener('click', close);
    keyHandler = e => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); close(); } };
    if (good) setTimeout(close, 2600);
  }

  function finish() {
    const stars = firstTry >= ROUND_SIZE ? 3 : firstTry === ROUND_SIZE - 1 ? 2 : 1;
    state.stars[i] = Math.max(state.stars[i], stars);
    if (i === 4) renderLab(stars); else renderStageEnd(i, stars);
  }

  const roundKeys = e => { if (e.key === 'ArrowLeft') answer(false); if (e.key === 'ArrowRight') answer(true); };
  keyHandler = roundKeys;
  $('#b-mito').addEventListener('click', () => answer(false));
  $('#b-fato').addEventListener('click', () => answer(true));
  drawCards();
}

/* ---------- 6. fim de ilha ---------- */
function renderStageEnd(i, stars) {
  const c = islands[i], bonus = stars * 50;
  state.score += bonus; state.combo = 0; updateHud();
  if (state.unlocked === i) state.unlocked = i + 1;
  setScene(`<section class="panel center" aria-labelledby="e-t">
    <span class="tag">${c.place} conquistada</span>
    <div class="trophy-art">${artSvg(c.id)}</div>
    <div class="stars" aria-label="${stars} de 3 estrelas">${[0, 1, 2].map(k => `<span class="${k < stars ? 'on' : ''}">★</span>`).join('')}</div>
    <h2 id="e-t">${stars === 3 ? 'Ilha perfeita!' : stars === 2 ? 'Muito bem!' : 'Ilha concluída!'}</h2>
    <p class="lead">${stars === 3 ? 'Todas as cartas certas de primeira.' : 'As cartas que voltaram para revisão também contam: errar e rever faz parte de aprender.'} Bônus de estrelas: <b>+${bonus}</b>.</p>
    ${lina(`Para levar: <b>${c.limit}</b>`, 'RESUMO DA ILHA')}
    <div class="row end"><button class="btn btn-go" id="next" type="button">Voltar ao mapa ▸</button></div>
  </section>`);
  sfx.win(); setTimeout(() => confetti(stars * 50), 200);
  $('#next').addEventListener('click', renderMap);
}

/* ---------- 7. laboratório do câmbio ---------- */
const COTAS = 20, P0 = 10, R0 = 5, V0 = COTAS * P0 * R0;
const missions = [
  {id:'m1', text:'Faça a cota <b>subir em dólar</b>, mas o saldo em reais <b>cair</b>.', test:(p, r, v) => p > P0 && v < V0},
  {id:'m2', text:'Faça a cota <b>cair em dólar</b>, mas o saldo em reais <b>subir</b>.', test:(p, r, v) => p < P0 && v > V0},
  {id:'m3', text:'Deixe a cota <b>igual em dólar</b> (US$ 10) e ainda assim o saldo em reais <b>cair</b>.', test:(p, r, v) => p === P0 && v < V0}
];
function renderLab(stars) {
  let p = P0, r = R0;
  state.combo = 0; updateHud();
  setScene(`<section class="panel" aria-labelledby="l-t">
    <span class="tag coral">Fase bônus · Laboratório do câmbio</span>
    <h2 id="l-t">Mexa no mundo e veja o saldo mudar.</h2>
    <p class="lead">Uma pessoa fictícia tem <b>${COTAS} cotas</b> de um investimento em dólar, que começaram valendo <b>US$ 10</b> cada com o dólar a <b>R$ 5,00</b> — ou seja, <b>${brl(V0)}</b>. Complete as três missões.</p>
    <div class="lab">
      <div class="slider"><label for="s-p">Preço da cota <output id="o-p">US$ 10,00</output></label><input id="s-p" type="range" min="5" max="15" step="0.5" value="10"><small>Quanto vale cada cota em dólar.</small></div>
      <div class="slider"><label for="s-r">Câmbio <output id="o-r">R$ 5,00</output></label><input id="s-r" type="range" min="3" max="7" step="0.1" value="5"><small>Quantos reais custa um dólar.</small></div>
      <div class="meter" aria-live="polite"><div><small>Saldo em reais</small><div class="val" id="val">${brl(V0)}</div><small id="formula">${COTAS} × US$ 10,00 × R$ 5,00</small></div><span class="delta flat" id="delta">0%</span><div class="coins" id="coins" aria-hidden="true"></div></div>
    </div>
    <ul class="missions" id="missions">${missions.map(m => `<li id="${m.id}" class="${state.missions.has(m.id) ? 'done' : ''}"><i>${state.missions.has(m.id) ? '✓' : '?'}</i><span>${m.text}</span></li>`).join('')}</ul>
    ${lina('Preço do ativo e câmbio são duas forças diferentes. O registro em blockchain não controla nenhuma delas. E lembre: aqui ninguém prevê o futuro — são números inventados.', 'LINA NO LABORATÓRIO')}
    <div class="row end"><button class="btn btn-go" id="lab-next" type="button" ${state.missions.size === 3 ? '' : 'disabled'}>Concluir a ilha ▸</button></div>
  </section>`);
  const sp = $('#s-p'), sr = $('#s-r'), coins = $('#coins');
  coins.innerHTML = Array.from({length:12}, () => '<i></i>').join('');
  let shown = V0;
  const fmtUsd = n => `US$ ${n.toFixed(2).replace('.', ',')}`, fmtBrl = n => `R$ ${n.toFixed(2).replace('.', ',')}`;
  const update = () => {
    p = Number(sp.value); r = Math.round(Number(sr.value) * 10) / 10;
    const v = COTAS * p * r, pct = Math.round((v / V0 - 1) * 100);
    $('#o-p').textContent = fmtUsd(p); $('#o-r').textContent = fmtBrl(r);
    $('#formula').textContent = `${COTAS} × ${fmtUsd(p)} × ${fmtBrl(r)}`;
    const d = $('#delta'); d.textContent = `${pct > 0 ? '+' : ''}${pct}%`; d.className = `delta ${pct > 0 ? 'up' : pct < 0 ? 'down' : 'flat'}`;
    const from = shown, t0 = performance.now();
    const anim = now => { const el = $('#val'); if (!el) return; const k = Math.min(1, (now - t0) / 300); shown = from + (v - from) * k; el.textContent = brl(shown); if (k < 1) requestAnimationFrame(anim); };
    requestAnimationFrame(anim);
    coins.querySelectorAll('i').forEach((c, k) => { c.style.height = `${Math.max(6, (v / 2100) * 90 * (0.6 + 0.4 * Math.sin(k)))}px`; });
    missions.forEach(m => {
      if (!state.missions.has(m.id) && m.test(p, r, v)) {
        state.missions.add(m.id); state.score += 150; updateHud(); sfx.win();
        const li = $(`#${m.id}`); li.classList.add('done'); li.querySelector('i').textContent = '✓';
        const b = li.getBoundingClientRect(); burst(b.left + 30, b.top + b.height / 2, 30); floatText('+150', b.right - 90, b.top);
        toast(`Missão cumprida! (${state.missions.size}/3)`);
        if (state.missions.size === 3) { $('#lab-next').disabled = false; confetti(80); }
      }
    });
  };
  sp.addEventListener('input', update); sr.addEventListener('input', update); update();
  $('#lab-next').addEventListener('click', () => renderRiskProfile(stars, 0, []));
}

/* Reflexão educativa sobre risco e uma comparação fictícia de diversificação. */
const profileCards = [
  {q:'Como você imagina reagir se o valor de algo que guardou oscilar?', options:['Prefiro pouca oscilação.','Aceito alguma oscilação se entender o contexto.','Aceito oscilações maiores, sabendo que posso perder.']},
  {q:'Quando você imagina precisar desse dinheiro?', options:['Em breve ou ainda não sei.','Daqui a alguns anos.','Daqui a muitos anos.']},
  {q:'Qual é seu objetivo nesta exploração?', options:['Entender como preservar acesso ao dinheiro.','Entender o equilíbrio entre objetivos e riscos.','Entender possibilidades de longo prazo e suas perdas.']}
];
function renderRiskProfile(stars, index, answers) {
  const question = profileCards[index];
  setScene(`<section class="panel" aria-labelledby="profile-title">
    <span class="tag coral">Bússola de risco · ${index + 1}/3</span>
    <h2 id="profile-title">Seu jeito também importa.</h2>
    <p class="lead">Prazo, objetivo e reação às oscilações ajudam a pensar nos riscos. Escolha a carta que se aproxima de você.</p>
    <h3 class="q-title">${question.q}</h3>
    <div class="opts">${question.options.map((option, i) => `<button type="button" class="opt" data-profile="${i}"><b>${String.fromCharCode(65 + i)}</b><span>${option}</span></button>`).join('')}</div>
    <p class="note" style="margin-top:1rem">Reflexão educativa; não é uma avaliação formal nem uma recomendação. As respostas ficam apenas nesta aba.</p>
  </section>`);
  let locked = false;
  game.querySelectorAll('[data-profile]').forEach(button => button.addEventListener('click', () => {
    if (locked) return; locked = true;
    answers[index] = Number(button.dataset.profile); button.classList.add('picked'); sfx.tap();
    setTimeout(() => index < profileCards.length - 1 ? renderRiskProfile(stars, index + 1, answers) : renderProfileSummary(stars, answers), 300);
  }));
}
function renderProfileSummary(stars, answers) {
  const summary = profileCards.map((question, i) => question.options[answers[i]]).join(' ');
  setScene(`<section class="panel" aria-labelledby="profile-summary-title">
    <span class="tag">Sua bússola</span><h2 id="profile-summary-title">Um retrato das suas escolhas.</h2>
    <p class="lead">${summary}</p>
    ${lina('Essas respostas ajudam a refletir sobre o seu perfil, mas não substituem uma avaliação formal. Sua situação e seus objetivos podem mudar.', 'LINA EXPLICA')}
    <div class="row end"><button class="btn btn-go" id="to-diversification" type="button">Explorar a diversificação</button></div>
  </section>`);
  $('#to-diversification').addEventListener('click', () => renderDiversification(stars));
}
function renderDiversification(stars) {
  const cases = [
    {title:'O ativo em reais cai 20%', explanation:'Neste cenário inventado, o ativo em reais cai 20% e o ativo em dólar, convertido para reais, permanece igual.', values:[800,900,1000]},
    {title:'O ativo em dólar cai 20% em reais', explanation:'Neste cenário inventado, o ativo em dólar já convertido para reais cai 20%, enquanto o ativo em reais permanece igual.', values:[1000,900,800]}
  ];
  setScene(`<section class="panel" aria-labelledby="diversification-title">
    <span class="tag coral">Cartas de cenário</span><h2 id="diversification-title">E se você dividisse?</h2>
    <p class="lead">Imagine R$ 1.000 fictícios em dois ativos. Escolha uma carta para comparar três distribuições no mesmo período.</p>
    <div class="opts">${cases.map((item, i) => `<button type="button" class="opt" data-diversification="${i}" aria-pressed="false"><b>${i + 1}</b><span>${item.title}</span></button>`).join('')}</div>
    <div id="diversification-result" class="diversification-result" role="status" hidden></div>
    ${lina('Diversificar pode reduzir a concentração em um único ativo ou moeda. Isso não elimina perdas: ativos podem cair juntos, e dividir não é sempre a melhor saída.', 'LINA EXPLICA')}
    <p class="note">Exemplos inventados, sem custos, impostos ou inflação. Não são previsões nem indicação de investimento.</p>
    <div class="row end"><button class="btn btn-go" id="finish-diversification" type="button" disabled>Concluir a ilha</button></div>
  </section>`);
  game.querySelectorAll('[data-diversification]').forEach(button => button.addEventListener('click', () => {
    const item = cases[Number(button.dataset.diversification)];
    game.querySelectorAll('[data-diversification]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    const result = $('#diversification-result'); result.hidden = false;
    result.innerHTML = `<strong>${item.title}</strong><p>${item.explanation}</p><div class="diversification-values">${['Tudo em real','Meio a meio','Tudo em dólar'].map((label, i) => `<div><span>${label}</span><b>${brl(item.values[i])}</b></div>`).join('')}</div>`;
    $('#finish-diversification').disabled = false; sfx.tap();
  }));
  $('#finish-diversification').addEventListener('click', () => renderStageEnd(4, stars));
}

/* ---------- 8. resultados ---------- */
function renderResults() {
  const pre = before.filter((q, i) => state.pre[i] === q.correct).length;
  const post = after.filter((q, i) => state.post[i] === q.correct).length;
  const totalStars = state.stars.reduce((a, b) => a + b, 0);
  const mins = Math.max(1, Math.round((state.finishedAt - state.startedAt) / 60000));
  const rows = islands.map((c, i) => {
    const a = state.pre[i] === before[i].correct, b = state.post[i] === after[i].correct;
    return `<div class="topic"><span aria-hidden="true">${c.emoji}</span><strong>${c.name} <span class="t-stars" aria-label="${state.stars[i]} estrelas">${'★'.repeat(state.stars[i])}</span></strong><span class="pill ${a ? '' : 'no'}">Antes: ${a ? 'acertou' : 'revisar'}</span><span class="pill ${b ? '' : 'no'}">Depois: ${b ? 'acertou' : 'revisar'}</span></div>`;
  }).join('');
  setScene(`<section class="panel" aria-labelledby="f-t">
    <span class="tag">Expedição concluída · cerca de ${mins} min</span>
    <h2 id="f-t">Você atravessou as cinco ilhas! 🏁</h2>
    <p class="lead">Compare seu ponto de partida com o de chegada. Pontos são um sinal; explicar com suas palavras mostra o que realmente ficou.</p>
    <div class="score-grid">
      <div class="score-box"><small>ANTES</small><strong data-count="${pre}">0</strong>de 5</div>
      <div class="score-box"><small>DEPOIS</small><strong data-count="${post}">0</strong>de 5</div>
      <div class="score-box hl"><small>PONTOS · ${totalStars}/15 ★</small><strong data-count="${state.score}">0</strong>maior combo x${state.maxCombo}</div>
    </div>
    <h3>Por ilha</h3><div class="topics">${rows}</div>
    <label for="tb"><h3 style="margin:0 0 .3rem">Explique para alguém: o que é uma cota tokenizada? Cite um risco.</h3></label>
    <p class="note">Opcional. Use suas palavras e não inclua nomes ou dados financeiros. Não há nota automática.</p>
    <textarea id="tb" placeholder="Uma cota tokenizada representa...">${escapeText(state.teachback)}</textarea>
    ${lina('Uma cota tokenizada representa uma participação, conforme documentos e regras. O token é a representação digital: não garante patrimônio, liquidez nem ausência de perdas.', 'A FRASE-CHAVE')}
    <h3>Perguntas para levar na mochila 🎒</h3>
    <ul class="checklist"><li>O que a cota representa e quais direitos estão nos documentos?</li><li>Quem emite, administra e guarda os ativos e as chaves?</li><li>Quais são os riscos, custos e condições para resgatar?</li><li>Como conferir a existência do patrimônio e quem são os responsáveis?</li></ul>
    <div class="row end"><button class="btn btn-soft" id="dl" type="button">Baixar meu resumo</button><button class="btn btn-go" id="again" type="button">Jogar de novo ↻</button></div>
    <details><summary>Fontes e créditos</summary><ul>
      <li><a href="https://www.gov.br/investidor/pt-br/investir/antes-de-investir/entenda-as-caracteristicas-dos-investimentos/risco-e-a-relacao-risco-x-retorno" target="_blank" rel="noopener noreferrer">CVM: risco e retorno</a></li>
      <li><a href="https://www.gov.br/investidor/pt-br/investir/cuidados-ao-investir/evitando-problemas" target="_blank" rel="noopener noreferrer">CVM: cuidados ao investir</a></li>
      <li><a href="https://www.gov.br/cvm/pt-br/assuntos/noticias/2022/cvm-divulga-parecer-de-orientacao-sobre-criptoativos-e-o-mercado-de-valores-mobiliarios" target="_blank" rel="noopener noreferrer">CVM: criptoativos e valores mobiliários</a></li>
      <li><a href="https://www.hacklabglina.com/#meu-primeiro-investimento-internacional" target="_blank" rel="noopener noreferrer">HackLab Glina: desafio e personagem Lina</a></li>
      <li>Mapa e baú criados com ImageGen (OpenAI); desenvolvimento com auxílio de Claude e Codex.</li>
    </ul></details>
  </section>`);
  sfx.win(); confetti(200); setTimeout(() => confetti(120), 900);
  game.querySelectorAll('[data-count]').forEach(el => {
    const target = Number(el.dataset.count), t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / 1200); el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))).toLocaleString('pt-BR'); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
  $('#tb').addEventListener('input', e => { state.teachback = e.target.value; });
  $('#dl').addEventListener('click', () => download(pre, post));
  $('#again').addEventListener('click', () => { state.combo = 0; updateHud(); renderStart(); });
}
function download(pre, post) {
  const secs = Math.round((state.finishedAt - state.startedAt) / 1000);
  const lines = ['EXPEDIÇÃO GLOBAL COM A LINA — RESUMO', 'Jogo educativo com dados fictícios; sem identificação.', `Tempo aproximado: ${Math.floor(secs / 60)} min ${secs % 60} s`, `Acertos antes: ${pre}/5`, `Acertos depois: ${post}/5`, `Pontos: ${state.score} · Estrelas: ${state.stars.reduce((a, b) => a + b, 0)}/15 · Maior combo: x${state.maxCombo}`, '', 'POR ILHA'];
  islands.forEach((c, i) => lines.push(`${c.name}: antes ${state.pre[i] === before[i].correct ? 'acertou' : 'revisar'}; depois ${state.post[i] === after[i].correct ? 'acertou' : 'revisar'}; estrelas ${state.stars[i]}/3; erros na rodada ${state.mistakes[c.id] || 0}.`));
  lines.push('', 'EXPLICAÇÃO ESCRITA PELA PESSOA', state.teachback.trim() || '(Não preenchida.)');
  const url = URL.createObjectURL(new Blob([lines.join('\n')], {type:'text/plain;charset=utf-8'}));
  const a = document.createElement('a'); a.href = url; a.download = 'expedicao-global-resumo.txt'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

renderStart();
