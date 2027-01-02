'use strict';
/* Peças visuais reutilizadas pelos ecrãs de ui.js. Só mostram o estado que recebem. */

/* ---------- cenário (SceneTransition): o novo aparece por cima do anterior ---------- */
const CENARIOS = ['praia', 'floresta', 'gruta', 'pico', 'final'];
const emRetrato = matchMedia('(orientation:portrait)');
const fonteCenario = n => `arte/${n}-${emRetrato.matches ? 'r' : 'l'}.webp`;
function cenario(nome) {
  const caixa = document.getElementById('cenario');
  if (caixa.dataset.nome === nome) return;
  caixa.dataset.nome = nome;
  const anteriores = [...caixa.children];
  caixa.append(el('div', { className: 'cena ' + nome }, Array.from({ length: 10 }, (_, i) => el('i', { style: `--n:${i};--x:${(i * 37 + 9) % 100}%;--y:${(i * 53 + 17) % 70 + 15}%` }))));
  setTimeout(() => anteriores.forEach(a => a.remove()), 900);
  const seguinte = CENARIOS[CENARIOS.indexOf(nome) + 1];
  if (seguinte) setTimeout(() => antecipar(fonteCenario(seguinte)), 2500);
}
function prepararArte(s) {
  for (const j of s.jogadores) antecipar(...Object.keys(HUMORES).map(h => fonteMonstro(j.monstro, j.acess, h)));
  if (s.paragem === 1) antecipar('arte/bau.webp');
  if (s.ronda === 'piramide') antecipar('arte/piramide.webp', 'arte/bandeira.webp');
}

const svg = (classe, caixa, dentro) => { const e = el('span', { className: classe }); e.innerHTML = `<svg viewBox="${caixa}" aria-hidden="true">${dentro}</svg>`; return e; };
// imagem e não SVG: o modo escuro forçado de alguns telemóveis repinta o texto e o contorno do SVG
const logo = () => el('img', { className: 'logo', src: 'arte/logo.webp', alt: 'Rumo ao Pico', width: 660, height: 570 });
// desenhado em vez de emoji: sobre o amarelo, o emoji ficava desbotado
const iconeSom = () => svg('icone-som', '0 0 24 24', '<path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/><path d="' + (SOM.on ? 'M16 8.500q2.500 3.500 0 7M18.800 5.500q5 6.500 0 13' : 'M16 9l6 6M22 9l-6 6') + '" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>');
const trio = () => el('img', { className: 'trio', src: 'arte/trio.webp', alt: '', width: 900, height: 1240 });
const adereco = nome => el('img', { className: 'adereco ' + nome, src: `arte/${nome}.webp`, alt: '' });

/* ---------- RouteProgress ---------- */
const ETAPAS = [
  ['Praia', '<path d="M12 3C6 3 3 8 3 12c3-2 5-2 6 0 1-2 5-2 6 0 1-2 3-2 6 0 0-4-3-9-9-9z"/><path d="M12 11v9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'],
  ['Floresta', '<path d="M12 2 5 11h3l-4 6h16l-4-6h3z"/><path d="M12 16v6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'],
  ['Gruta', '<path d="M2 21V13C2 6 7 3 12 3s10 3 10 10v8h-6v-6c0-3-2-4-4-4s-4 1-4 4v6z"/>'],
  ['Pirâmide', '<path d="M9 4h6v4H9zM6 9.500h12v4H6zM3 15h18v5H3z"/>']
];
const percurso = s => el('nav', { ariaLabel: 'Percurso' }, ETAPAS.map(([n, d], i) => {
  const e = el('span', { className: i === s.paragem ? 'aqui' : i < s.paragem ? 'feito' : '', title: n }, svg('icone-etapa', '0 0 24 24', `<g fill="currentColor">${d}</g>`), el('b', {}, n));
  if (i === s.paragem) e.setAttribute('aria-current', 'step');
  return e;
}));

/* ---------- GameTimer: mostra o tempo que o anfitrião enviou ---------- */
function cronometro(s) {
  if (s.fase === 'sala' || s.fase === 'fim') return null;
  const leitura = !['pergunta', 'tema', 'sabotagem', 'aposta'].includes(s.fase); // só conta até avançar: sem alarme
  const anel = () => svg('cronometro' + (s.ronda === 'vf' && s.fase === 'pergunta' ? ' agua' : ''), '0 0 100 100', `<circle class="pista" cx="50" cy="50" r="43"/><circle class="arco" cx="50" cy="50" r="43" pathLength="100" style="animation-duration:${s.dur}ms;animation-delay:${s.resto - s.dur}ms"/>`);
  const c = leitura ? el('span', { className: 'cronometro leitura' }, 'A seguir ·') : anel();
  const n = el('b', {}), ate = Date.now() + s.resto;
  const contar = () => { const f = Math.max(0, Math.ceil((ate - Date.now()) / 1000)); n.textContent = leitura ? f + 's' : f; c.classList.toggle('pouco', !leitura && f <= 5); };
  contar(); relogios.push(setInterval(contar, 200)); // limpar() também para intervalos
  c.setAttribute('role', 'timer'); c.append(n);
  return c;
}
// Verdadeiro ou Falso: a maré sobe no ecrã enquanto os pontos descem
const mare = s => s.ronda === 'vf' && s.fase === 'pergunta' ? el('div', { className: 'mare', style: `animation-duration:${s.dur}ms;animation-delay:${s.resto - s.dur}ms` }) : null;

function topo(s, vista) {
  return el('header', {}, vista === 'tv' || s.fase === 'sala' ? logo() : null, s.fase === 'sala' ? null : percurso(s),
    el('div', { className: 'lado' }, s.modo === 'mesa' && s.fase === 'sala' && el('b', { className: 'modo-mesa' }, 'Modo Mesa'), cronometro(s),
      botao(iconeSom(), e => { SOM.on = !SOM.on; e.currentTarget.replaceChildren(iconeSom()); }, { className: 'mudo', ariaLabel: 'Ligar ou desligar o som' })));
}

/* ---------- PlayerCard ---------- */
const contaJogadores = s => s.jogadores.length + (s.jogadores.length === 1 ? ' jogador' : ' jogadores');
// no telemóvel só entram os outros: o meu boneco está na barra ou no ResultCard
function plantel(s, meu, vista) {
  const eu = vista !== 'tv' && s.jogadores.find(j => j.pid === meu.eu);
  const alvos = eu && s.fase === 'sabotagem' && !eu.feito, quem = eu && s.ronda === 'quem' && s.fase !== 'intro';
  if (['sala', 'fim', 'placar', 'ataques'].includes(s.fase) || s.ronda === 'piramide' || alvos || quem) return el('div', { className: 'plantel' });
  const outros = s.jogadores.filter(j => j !== eu);
  const responde = s.fase === 'pergunta' || s.fase === 'tema';
  return el('div', { className: 'plantel' + (outros.length > 4 ? ' muitos' : '') }, outros.map(j => {
    const revela = s.fase === 'resposta';
    return el('div', { className: ['ficha', !j.on && 'fora', responde && j.feito && 'pronta', revela && (j.ok ? 'salta' : 'treme')].filter(Boolean).join(' ') },
      monstro(j.monstro, j.acess, revela ? (j.ok ? 'feliz' : 'triste') : 'normal'),
      el('div', {}, el('span', {}, j.nome), el('small', {}, !j.on ? 'sem ligação' : responde ? (j.feito ? '✔' : j.efeito ? j.efeito.map(x => ATAQUES[x][0]).join('') : '…') : [j.pts + ' pts', j.ganho ? el('em', { className: j.ganho > 0 ? 'mais' : 'menos' }, ` ${j.ganho > 0 ? '+' : ''}${j.ganho}`) : null])));
  }));
}

/* ---------- Leaderboard, PyramidBoard e pódio ---------- */
const tabela = (js, primeiro, meuPid) => el('ol', { className: 'placar' + (js.length > 5 ? ' muitos' : ''), start: primeiro }, js.map((j, i) =>
  el('li', { className: (i + primeiro === 1 ? 'lider' : '') + (j.pid === meuPid ? ' eu' : ''), style: `animation-delay:${i * .12}s` }, el('b', {}, i + primeiro + '.º'), monstro(j.monstro, j.acess, i + primeiro === 1 ? 'feliz' : 'normal'), el('span', {}, j.nome), el('em', {}, j.pts))));
let andarVisto = {};
// a pedra é uma imagem; cada degrau é uma faixa por cima dela onde os bonecos se arrumam sem se tapar
function piramide(s, meuPid) {
  if (s.fase === 'intro') andarVisto = Object.fromEntries(s.jogadores.map(j => [j.pid, 0])); // na entrada sobem até ao ponto de partida
  const p = el('div', { className: 'piramide' }, Array.from({ length: ANDARES + 1 }, (_, a) => {
    const aqui = s.jogadores.filter(j => j.andar === a);
    return el('div', { className: 'andar' + (a % 2 ? ' impar' : '') + (aqui.length > 4 ? ' cheio' : ''), style: `--a:${a};--n:${aqui.length}` }, a ? el('small', {}, a) : null,
      el('div', { className: 'degrau' }, aqui.map(j => {
        const de = a - (andarVisto[j.pid] ?? a);
        return el('div', { title: j.nome, className: [j.pid === meuPid && 'eu', de && 'move'].filter(Boolean).join(' '), style: de ? `--de:${de}` : '' },
          monstro(j.monstro, j.acess, s.fase === 'resposta' && j.ok ? 'feliz' : 'normal'), el('span', {}, j.nome));
      })));
  }));
  s.jogadores.forEach(j => { andarVisto[j.pid] = j.andar; });
  return p;
}
const podio = c => el('div', { className: 'podio' }, adereco('bandeira'), [1, 0, 2].filter(i => c[i]).map(i =>
  el('div', { className: 'p' + i }, monstro(c[i].monstro, c[i].acess, i === 2 ? 'normal' : 'feliz'), el('span', {}, c[i].nome), el('b', {}, i + 1 + '.º', el('small', {}, c[i].pts + ' pts')))));

const titulo = (icone, texto, sub) => [el('div', { className: 'icone' }, icone), el('h1', {}, texto), sub && el('p', { className: 'sub' }, sub)];
const compridas = ops => ops.some(o => o.length > 26) ? ' compridas' : '';

/* ---------- Ataques: quem fez o quê a quem, e o que a vítima tem de desfazer ---------- */
const ATAQUES = {
  assalto: ['🦝', (de, a, pts) => pts ? `${de} roubou ${pts} pts a ${a}` : `${de} tentou roubar ${a}, mas não havia pontos`],
  gelo: ['🧊', (de, a) => `${de} vai congelar ${a}`],
  nevoeiro: ['🌫️', (de, a) => `${de} vai cobrir ${a} de nevoeiro`]
};
function ataques(s) {
  const quem = pid => s.jogadores.find(j => j.pid === pid);
  return el('ul', { className: 'ataques' + (s.ataques.length > 3 ? ' muitos' : '') }, s.ataques.map((x, i) => {
    const de = quem(x.de), a = quem(x.a);
    return el('li', { className: x.arma, style: `--n:${i}` }, el('div', { className: 'duelo' }, monstro(de.monstro, de.acess, 'feliz'),
      el('span', { className: 'seta' }, el('i', {}, x.pontos ? '💰' : x.arma === 'nevoeiro' ? el('img', { src: 'arte/nevoa.webp', alt: '' }) : ATAQUES[x.arma][0]), x.pontos ? el('b', {}, '−' + x.pontos) : null), monstro(a.monstro, a.acess, 'triste')),
    el('p', {}, ATAQUES[x.arma][1](de.nome, a.nome, x.pontos)));
  }));
}

// devolve a posição do toque no ecrã; com o teclado não há posição e serve um resto ao acaso
const alvoDoToque = (e, restos) => { const r = restos[Math.floor(Math.random() * restos.length)]; return e.detail ? [e.clientX, e.clientY] : [r.x, r.y]; };
const maisPerto = (restos, [x, y]) => [...restos].sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y));

// a parede de gelo é cortada em cacos: cada pancada deita abaixo os que estão perto e racha os vizinhos
function gelo() {
  const W = innerWidth, H = innerHeight, lado = Math.max(W, H), cel = Math.sqrt(W * H / 48), nx = Math.ceil(W / cel), ny = Math.ceil(H / cel), PANCADAS = 8;
  const meio = (i, n) => i > 0 && i < n ? (Math.random() - .5) * .7 : 0;
  const pts = Array.from({ length: ny + 1 }, (_, j) => Array.from({ length: nx + 1 }, (_, i) => [(i + meio(i, nx)) * W / nx, (j + meio(j, ny)) * H / ny]));
  const tri = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const [a, b, c, d] = [pts[j][i], pts[j][i + 1], pts[j + 1][i + 1], pts[j + 1][i]];
    tri.push(...(Math.random() < .5 ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]));
  }
  const f = svg('cacos', `0 0 ${W} ${H}`, `<defs><pattern id="gelo" patternUnits="userSpaceOnUse" width="${lado}" height="${lado}"><image href="arte/gelo.webp" width="${lado}" height="${lado}"/></pattern></defs>`
    + tri.map(t => `<polygon points="${t.map(p => p.map(Math.round).join()).join(' ')}"/>`).join(''));
  let restos = [...f.querySelectorAll('polygon')].map((no, i) => ({ no, x: (tri[i][0][0] + tri[i][1][0] + tri[i][2][0]) / 3, y: (tri[i][0][1] + tri[i][1][1] + tri[i][2][1]) / 3 }));
  const quantos = Math.ceil(restos.length / PANCADAS), aviso = el('b', {}, 'Congelaram-te!'), d = el('button', { className: 'efeito gelo' }, f, el('span', { className: 'ordem' }, aviso, el('small', {}, 'Bate no gelo até o partir todo')));
  d.onclick = e => {
    const p = alvoDoToque(e, restos), ordem = maisPerto(restos, p);
    ordem.slice(0, quantos).forEach(c => { c.no.style.setProperty('--dx', (c.x - p[0]) * .6 + 'px'); c.no.style.setProperty('--r', (Math.random() - .5) * 160 + 'deg'); c.no.classList.add('cai'); });
    restos = ordem.slice(quantos);
    restos.slice(0, quantos * 2).forEach(c => c.no.classList.add('rachado'));
    const picareta = el('i', { className: 'picareta', style: `left:${p[0]}px;top:${p[1]}px` }, '⛏️');
    picareta.onanimationend = () => picareta.remove();
    d.append(picareta); d.classList.remove('abana'); void d.offsetWidth; d.classList.add('abana');
    navigator.vibrate?.(restos.length ? 30 : 90); SOM.efeito(restos.length ? 'estala' : 'parte');
    if (!restos.length) { d.classList.add('acabou'); d.disabled = true; setTimeout(() => d.remove(), 350); }
  };
  return d;
}

// as nuvens fogem do dedo; cada toque (ou Enter) também sopra algumas
function nevoeiro() {
  const W = innerWidth, H = innerHeight, cel = Math.sqrt(W * H / 20), nx = Math.ceil(W / cel), ny = Math.ceil(H / cel);
  let restos = [];
  const d = el('button', { className: 'efeito nevoeiro' });
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const x = (i + .5 + (Math.random() - .5) * .4) * W / nx, y = (j + .5 + (Math.random() - .5) * .4) * H / ny;
    const no = el('img', { src: 'arte/nevoa.webp', alt: '', draggable: false, style: `left:${x}px;top:${y}px;width:${cel * 2.9}px;--n:${i + j * nx}` });
    d.append(no); restos.push({ no, x, y });
  }
  const total = restos.length;
  d.append(el('span', { className: 'ordem' }, el('b', {}, 'Nevoeiro!'), el('small', {}, 'Passa o dedo para afastar as nuvens')));
  const sopra = (lista, x) => {
    if (!lista.length) return;
    lista.forEach(c => { c.no.style.setProperty('--dx', (c.x < x ? -1 : 1) * W * .7 + 'px'); c.no.classList.add('foge'); });
    restos = restos.filter(c => !lista.includes(c));
    d.style.setProperty('--veu', restos.length / total);
    if (!restos.length) { d.classList.add('acabou'); d.disabled = true; setTimeout(() => d.remove(), 450); }
  };
  d.onpointermove = e => { if (e.pointerType === 'mouse' || e.buttons) sopra(restos.filter(c => Math.hypot(c.x - e.clientX, c.y - e.clientY) < cel * .55), e.clientX); };
  d.onclick = e => { if (restos.length) { const p = alvoDoToque(e, restos); sopra(maisPerto(restos, p).slice(0, 3), p[0]); } };
  return d;
}
