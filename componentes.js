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
  if (s.ronda === 'piramide') antecipar('arte/bandeira.webp');
}

const svg = (classe, caixa, dentro) => { const e = el('span', { className: classe }); e.innerHTML = `<svg viewBox="${caixa}" aria-hidden="true">${dentro}</svg>`; return e; };
function logo() {
  const l = svg('logo', '0 0 220 190', `
    <g fill="none" stroke="#ffc743" stroke-width="5" stroke-linecap="round"><path d="M52 58 40 48M62 40l-7-14M168 58l12-10M158 40l7-14"/></g>
    <path d="M62 84 98 42l12-12 14 15 34 39-18-12-13 9-16-14-16 15-13-11z" fill="#fff2da"/><path d="M98 42l12-12 14 15 34 39-18-12-13 9-9-30z" fill="#cbd9de"/>
    <path d="M110 32V6" stroke="#fff2da" stroke-width="4" stroke-linecap="round"/><path d="M112 5c10-4 16 5 28 1l-6 9 5 8c-12 3-17-5-27-1z" fill="#e8504f"/>
    <g transform="rotate(-5 110 120)" class="letras"><text x="110" y="118">RUMO</text><text x="110" y="162">AO PICO</text></g>
    <path d="M42 183q68-16 142-14" fill="none" stroke="#ffc743" stroke-width="8" stroke-linecap="round"/>`);
  l.setAttribute('role', 'img'); l.setAttribute('aria-label', 'Rumo ao Pico');
  return l;
}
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
  const c = svg('cronometro' + (s.ronda === 'vf' && s.fase === 'pergunta' ? ' agua' : leitura ? ' leitura' : ''), '0 0 100 100', `<circle class="pista" cx="50" cy="50" r="43"/><circle class="arco" cx="50" cy="50" r="43" pathLength="100" style="animation-duration:${s.dur}ms;animation-delay:${s.resto - s.dur}ms"/>`);
  const n = el('b', {}), ate = Date.now() + s.resto;
  const contar = () => { const f = Math.max(0, Math.ceil((ate - Date.now()) / 1000)); n.textContent = f; c.classList.toggle('pouco', !leitura && f <= 5); };
  contar(); relogios.push(setInterval(contar, 200)); // limpar() também para intervalos
  c.setAttribute('role', 'timer'); c.append(n, leitura ? el('small', {}, 'A seguir') : '');
  return c;
}
// Verdadeiro ou Falso: a maré sobe no ecrã enquanto os pontos descem
const mare = s => s.ronda === 'vf' && s.fase === 'pergunta' ? el('div', { className: 'mare', style: `animation-duration:${s.dur}ms;animation-delay:${s.resto - s.dur}ms` }) : null;

function topo(s, vista) {
  return el('header', {}, vista === 'tv' || s.fase === 'sala' ? logo() : null, s.fase === 'sala' ? null : percurso(s),
    el('div', { className: 'lado' }, s.modo === 'mesa' && s.fase === 'sala' && el('b', { className: 'modo-mesa' }, 'Modo Mesa'), cronometro(s),
      botao(SOM.on ? '🔊' : '🔇', e => { SOM.on = !SOM.on; e.target.textContent = SOM.on ? '🔊' : '🔇'; }, { className: 'mudo', ariaLabel: 'Ligar ou desligar o som' })));
}

/* ---------- PlayerCard ---------- */
const contaJogadores = s => s.jogadores.length + (s.jogadores.length === 1 ? ' jogador' : ' jogadores');
function plantel(s, meu) {
  if (['sala', 'fim', 'placar', 'ataques'].includes(s.fase) || s.ronda === 'piramide' && s.fase !== 'intro') return el('div', { className: 'plantel' });
  const responde = s.fase === 'pergunta' || s.fase === 'tema';
  return el('div', { className: 'plantel' + (s.jogadores.length > 4 ? ' muitos' : '') }, s.jogadores.map(j => {
    const revela = s.fase === 'resposta';
    return el('div', { className: ['ficha', j.pid === meu.eu && 'eu', !j.on && 'fora', responde && j.feito && 'pronta', revela && (j.ok ? 'salta' : 'treme')].filter(Boolean).join(' ') },
      monstro(j.monstro, j.acess, revela ? (j.ok ? 'feliz' : 'triste') : 'normal'),
      el('div', {}, el('span', {}, j.nome), el('small', {}, !j.on ? 'sem ligação' : responde ? (j.feito ? '✔' : j.efeito ? j.efeito.map(x => ATAQUES[x][0]).join('') : '…') : [j.pts + ' pts', j.ganho ? el('em', { className: j.ganho > 0 ? 'mais' : 'menos' }, ` ${j.ganho > 0 ? '+' : ''}${j.ganho}`) : null])));
  }));
}

/* ---------- Leaderboard, PyramidBoard e pódio ---------- */
const tabela = (js, primeiro) => el('ol', { className: 'placar' + (js.length > 5 ? ' muitos' : ''), start: primeiro }, js.map((j, i) =>
  el('li', { className: i + primeiro === 1 ? 'lider' : '', style: `animation-delay:${i * .12}s` }, el('b', {}, i + primeiro + '.º'), monstro(j.monstro, j.acess, i + primeiro === 1 ? 'feliz' : 'normal'), el('span', {}, j.nome), el('em', {}, j.pts))));
let andarVisto = {};
function piramide(s) {
  if (s.fase === 'intro') andarVisto = {};
  const p = el('div', { className: 'piramide' }, Array.from({ length: ANDARES + 1 }, (_, i) => ANDARES - i).map(a => {
    const aqui = s.jogadores.filter(j => j.andar === a);
    return el('div', { className: 'andar' + (aqui.length > 4 ? ' cheio' : ''), style: `width:${100 - a * 11}%` }, el('small', {}, a === ANDARES ? '👑' : a || ''),
      aqui.map(j => el('div', { title: j.nome, className: andarVisto[j.pid] !== undefined && andarVisto[j.pid] !== a ? 'subiu' : '' }, monstro(j.monstro, j.acess, s.fase === 'resposta' && j.ok ? 'feliz' : 'normal'), el('span', {}, j.nome))));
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
