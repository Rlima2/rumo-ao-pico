'use strict';
const app = document.getElementById('app');
function el(tag, props, ...filhos) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...filhos.flat(Infinity).filter(f => f != null && f !== false));
  return e;
}

/* ---------- monstros em pixel art ---------- */
const CORES = ['#ef476f', '#06d6a0', '#2d9cdb', '#f78c2b', '#9b5de5', '#8ac926', '#ff99c8', '#48cae4'];
// metade esquerda (espelhada): # corpo, o olho, - boca
const FORMAS = [
  ['#.....', '##..##', '.#####', '##o###', '######', '###---', '.#####', '.##...'],
  ['.....#', '...###', '..####', '.###oo', '######', '####--', '######', '#.#.#.'],
  ['..#...', '..#...', '.#####', '#oo###', '#oo###', '######', '##----', '.##..#'],
  ['......', '..####', '.#o###', '######', '#.####', '#.##--', '..####', '..##..'],
  ['##....', '.##...', '..####', '.##o##', '######', '##-###', '.#####', '###...'],
  ['....##', '..####', '.#####', '##o###', '##----', '######', '######', '##.##.'],
  ['.#..#.', '.####.', '######', '#o##o#', '######', '#----#', '######', '.#..#.'],
  ['...###', '.#####', '##oo##', '##oo##', '######', '###--#', '.#####', '...##.']
];
// [nome, linha inicial, linhas de 12 pixéis, cores]
const ACESSORIOS = [
  ['Nada', 0, []],
  ['Cartola', -3, ['...kkkkkk...', '...rrrrrr...', '..kkkkkkkk..']],
  ['Coroa', -2, ['..y.y..y.y..', '..yyyyyyyy..']],
  ['Óculos', 3, ['.kkkk..kkkk.', '.kkkkkkkkkk.']],
  ['Laço', -1, ['.......r.r..', '........r...']],
  ['Auscultadores', 0, ['..kkkkkkkk..', '.k........k.', 'kk........kk', 'kk........kk']],
  ['Explorador', -2, ['....cccc....', '..cccccccc..']]
];
const TINTAS = { k: '#10121f', r: '#e63946', y: '#ffd23f', c: '#c9a26b' };
const NS = 'http://www.w3.org/2000/svg';
function monstro(i, acess = 0) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 -3 12 11'); svg.setAttribute('class', 'monstro'); svg.setAttribute('aria-hidden', 'true');
  const pixel = (x, y, fill) => {
    const r = document.createElementNS(NS, 'rect');
    for (const [k, v] of Object.entries({ x, y, width: 1.02, height: 1.02, fill })) r.setAttribute(k, v);
    svg.append(r);
  };
  FORMAS[i].forEach((meia, y) => [...meia, ...[...meia].reverse()].forEach((c, x) => c !== '.' && pixel(x, y, c === '#' ? CORES[i] : c === 'o' ? '#fff' : '#14213d')));
  const [, y0, linhasA] = ACESSORIOS[acess];
  linhasA.forEach((l, y) => [...l].forEach((c, x) => TINTAS[c] && pixel(x, y0 + y, TINTAS[c])));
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
