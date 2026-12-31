'use strict';
const app = document.getElementById('app');
function el(tag, props, ...filhos) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...filhos.flat(Infinity).filter(f => f != null && f !== false));
  return e;
}

/* ---------- monstros desenhados em SVG ---------- */
const CORES = ['#ef476f', '#06d6a0', '#2d9cdb', '#f78c2b', '#9b5de5', '#8ac926', '#ff99c8', '#48cae4'];
const TINTA = '#1b1436'; // contorno
// peças: [etiqueta, atributos]. "cor" é substituída pela cor do monstro.
const p = (d, extra = {}) => ['path', { d, fill: 'cor', stroke: TINTA, 'stroke-width': 3.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', ...extra }];
const c = (cx, cy, r, extra = {}) => ['circle', { cx, cy, r, fill: 'cor', stroke: TINTA, 'stroke-width': 3.5, ...extra }];
const liso = fill => ({ fill, stroke: 'none' });
const traco = (w = 3.5) => ({ fill: 'none', 'stroke-width': w });
const bolha = (x, y, rx, ry) => p(`M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0z`);
// topo = cimo da cabeça, olhos = [altura, afastamento, tamanho] (afastamento 0 = um só olho)
const BICHOS = [
  { topo: 27, olhos: [56, 14, 10], atras: [p('M27 42C16 34 15 20 21 12c5 10 12 14 21 17z', { fill: '#fff1d0' }), p('M73 42c11-8 12-22 6-30-5 10-12 14-21 17z', { fill: '#fff1d0' })],
    corpo: p('M50 27c22 0 34 17 34 40 0 25-12 37-34 37S16 92 16 67c0-23 12-40 34-40z'), boca: 'sorriso' },
  { topo: 30, olhos: [55, 0, 17], atras: [p('M50 32V15', traco()), c(50, 12, 7, { fill: '#ffd23f' })],
    corpo: bolha(50, 66, 36, 37), boca: 'aberta' },
  { topo: 24, olhos: [38, 18, 11], atras: [c(32, 38, 15), c(68, 38, 15)],
    corpo: p('M14 70c0-22 16-31 36-31s36 9 36 31c0 22-14 34-36 34S14 92 14 70z'), boca: 'larga' },
  { topo: 28, olhos: [56, 14, 9], atras: [p('M23 56L16 14l29 20z'), p('M77 56l7-42-29 20z'), p('M22 42l-2-18 13 11z', liso('#ffd9c2')), p('M78 42l2-18-13 11z', liso('#ffd9c2'))],
    corpo: p('M50 30c20 0 34 14 34 34 0 6 5 8 8 12-6 1-9 2-11 4-5 15-16 24-31 24S24 95 19 80c-2-2-5-3-11-4 3-4 8-6 8-12 0-20 14-34 34-34z'), boca: 'gato' },
  { topo: 24, olhos: [55, 13, 10], atras: [c(27, 33, 11), c(73, 33, 11)],
    corpo: p('M50 24c21 0 32 18 32 44v32c-5 6-11 6-16 0-5 6-11 6-16 0-5 6-11 6-16 0-5 6-11 6-16 0V68c0-26 11-44 32-44z'), boca: 'dentes' },
  { topo: 36, olhos: [62, 14, 10], atras: [p('M50 42C48 26 36 18 22 18c2 13 12 22 28 24z', { fill: '#4f9d2f' }), p('M50 42c0-18 12-30 28-30-2 16-12 28-28 30z', { fill: '#6cc23f' })],
    corpo: bolha(50, 71, 35, 33), boca: 'sorriso' },
  { topo: 26, olhos: [55, 14, 10], atras: [p('M34 40C18 30 16 8 26 6s16 16 17 30z'), p('M66 40c16-10 18-32 8-34S58 22 57 36z'), p('M31 32c-7-8-8-18-5-19s9 8 10 17z', liso('#ffe3ef')), p('M69 32c7-8 8-18 5-19s-9 8-10 17z', liso('#ffe3ef'))],
    corpo: bolha(50, 67, 34, 36), boca: 'dentinhos' },
  { topo: 22, olhos: [59, 13, 10], atras: [p('M50 8c8 18 32 34 32 56H18C18 42 42 26 50 8z')],
    corpo: p('M18 64C18 52 26 42 34 33c7-8 13-15 16-25 3 10 9 17 16 25 8 9 16 19 16 31 0 25-13 40-32 40S18 89 18 64z'), boca: 'aberta' }
];
const BOCAS = {
  sorriso: y => [p(`M38 ${y}q12 13 24 0`, traco())],
  aberta: y => [p(`M37 ${y}q13 4 26 0c-1 20-25 20-26 0z`, { fill: '#6b1533' }), p(`M43 ${y + 12}q7-6 14 0-7 5-14 0z`, liso('#ff7a9c'))],
  larga: y => [p(`M27 ${y}q23 17 46 0`, traco())],
  gato: y => [p(`M39 ${y}q5 8 11 0 6 8 11 0`, traco(3))],
  dentes: y => [p(`M36 ${y}h28c-2 17-26 17-28 0z`, { fill: '#6b1533' }), p(`M41 ${y}l4 7 4-7z`, liso('#fff')), p(`M51 ${y}l4 7 4-7z`, liso('#fff'))],
  dentinhos: y => [p(`M39 ${y}q11 11 22 0`, traco()), p(`M45 ${y + 5}h10v7h-10z`, { fill: '#fff', 'stroke-width': 2.5 }), p(`M50 ${y + 5}v7`, traco(2))]
};
function olho(x, y, r) {
  return [c(x, y, r, { fill: '#fff', 'stroke-width': 3 }), c(x + r * .1, y + r * .12, r * .58, liso(TINTA)),
    c(x + r * .34, y - r * .18, r * .22, liso('#fff')), c(x - r * .12, y + r * .38, r * .1, liso('#fff'))];
}
// [nome, peças desenhadas a partir de (topo da cabeça, olhos)]
const ACESSORIOS = [
  ['Nada', () => []],
  ['Cartola', t => [p(`M34 ${t + 2}V${t - 22}h32v24z`, { fill: '#2b2350' }), p(`M34 ${t - 6}h32v7h-32z`, liso('#e63946')), p(`M23 ${t + 2}h54v7h-54z`, { fill: '#2b2350' })]],
  ['Coroa', t => [p(`M31 ${t + 8}l-3-24 12 11 10-16 10 16 12-11-3 24z`, { fill: '#ffd23f' }), c(50, t, 3.5, liso('#e63946')), c(39, t + 2, 2.5, liso('#2d9cdb')), c(61, t + 2, 2.5, liso('#2d9cdb'))]],
  ['Óculos', (t, [y, d, r]) => (d ? [-d, d] : [0]).map(dx => c(50 + dx, y, r + 3, { fill: 'rgba(120,200,255,.28)', stroke: '#10121f', 'stroke-width': 4 }))
    .concat(d ? [p(`M${50 - d + r + 3} ${y - 2}q${d - r - 3}-5 ${2 * (d - r - 3)} 0`, traco(4))] : [])],
  ['Laço', t => [p(`M68 ${t + 7}l-16-10v20zM68 ${t + 7}l16-10v20z`, { fill: '#e63946' }), c(68, t + 7, 5, { fill: '#ff6b77' })]],
  ['Auscultadores', (t, [y]) => [p(`M14 ${y + 6}C10 ${t - 14} 90 ${t - 14} 86 ${y + 6}`, { ...traco(6), stroke: '#8b7ddb' }), p(`M8 ${y - 2}h13v24H8zM79 ${y - 2}h13v24H79z`, { fill: '#6c5fc7' })]],
  ['Explorador', t => [p(`M29 ${t + 6}c0-34 42-34 42 0z`, { fill: '#c9a26b' }), p(`M29 ${t}h42v6H29z`, liso('#7b5a2e')), p(`M16 ${t + 6}q34 12 68 0-34-9-68 0z`, { fill: '#b98f55' })]]
];
const NS = 'http://www.w3.org/2000/svg';
function monstro(i, acess = 0) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 -16 100 130'); svg.setAttribute('class', 'monstro'); svg.setAttribute('aria-hidden', 'true');
  const juntar = (pai, pecas) => pecas.forEach(([tag, attrs]) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v === 'cor' ? CORES[i] : v);
    pai.append(e);
  });
  const grupo = classe => { const g = document.createElementNS(NS, 'g'); g.setAttribute('class', classe); svg.append(g); return g; };
  const { topo, olhos: [y, d, r], atras, corpo, boca } = BICHOS[i];
  juntar(svg, [['ellipse', { cx: 50, cy: 108, rx: 30, ry: 5, fill: 'rgba(0,0,0,.28)' }]]);
  const g = grupo('bicho');
  juntar(g, [...atras, bolha(34, 102, 11, 7), bolha(66, 102, 11, 7), corpo,
    ['ellipse', { cx: 50, cy: 86, rx: 19, ry: 14, fill: 'rgba(255,255,255,.3)' }],
    ['ellipse', { cx: 34, cy: topo + 17, rx: 7, ry: 10, fill: 'rgba(255,255,255,.35)', transform: `rotate(35 34 ${topo + 17})` }],
    c(24, y + r + 6, 5, liso('rgba(255,80,130,.45)')), c(76, y + r + 6, 5, liso('rgba(255,80,130,.45)'))]);
  const olhos = document.createElementNS(NS, 'g'); olhos.setAttribute('class', 'olhos'); g.append(olhos);
  juntar(olhos, d ? [...olho(50 - d, y, r), ...olho(50 + d, y, r)] : olho(50, y, r));
  olhos.style.animationDelay = i * .7 + 's';
  juntar(g, [...BOCAS[boca](y + r + 6), ...ACESSORIOS[acess][1](topo, BICHOS[i].olhos)]);
  return svg;
}

/* ---------- som: tudo gerado no momento ---------- */
const SOM = {
  ctx: null, on: true, passo: 0, ritmo: null,
  iniciar() {
    if (this.ctx) return;
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    this.ctx = new C();
  },
  nota(midi, ini, dur, tipo = 'square', vol = .05) {
    if (!this.ctx || !this.on) return;
    const t = this.ctx.currentTime + ini, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = tipo; o.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + dur);
  },
  musica(tensa) {
    clearInterval(this.ritmo);
    const acordes = tensa ? [[45, 57, 60, 64], [41, 56, 60, 65]] : [[48, 60, 64, 67], [45, 60, 64, 69], [41, 57, 60, 65], [43, 59, 62, 67]];
    this.ritmo = setInterval(() => {
      const p = this.passo++, a = acordes[Math.floor(p / 8) % acordes.length];
      if (p % 4 === 0) this.nota(a[0], 0, .35, 'triangle', .09);
      this.nota(a[1 + [0, 1, 2, 1, 0, 2, 1, 2][p % 8]] + (tensa ? 0 : 12), 0, .12, 'square', .018);
    }, tensa ? 150 : 220);
  },
  efeito(nome) {
    const seq = { certo: [72, 76, 79, 84], errado: [55, 50], tic: [84], fanfarra: [67, 72, 76, 79, 76, 84], inicio: [60, 67, 72] }[nome] || [];
    seq.forEach((n, i) => this.nota(n, i * .1, .2, nome === 'errado' ? 'sawtooth' : 'square', .06));
  }
};

function confetes() {
  const c = el('div', { className: 'confetes' }, Array.from({ length: 90 }, (_, i) =>
    el('i', { style: `left:${Math.random() * 100}%;background:${CORES[i % 8]};animation-delay:${Math.random() * 2}s;animation-duration:${2 + Math.random() * 2}s` })));
  document.body.append(c);
  setTimeout(() => c.remove(), 7000);
}
