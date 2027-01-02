'use strict';
const app = document.getElementById('app');
function el(tag, props, ...filhos) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...filhos.flat(Infinity).filter(f => f != null && f !== false));
  return e;
}

/* ---------- bonecos: imagens 3D geradas por arte3d/bonecos.py ---------- */
const CORES = ['#ef4770', '#12b892', '#2f86dc', '#f5872a', '#8f55d8', '#86bf2a', '#ff93c4', '#3fc0dc'];
const ACESSORIOS = ['Nada', 'Cartola', 'Coroa', 'Óculos', 'Laço', 'Auscultadores', 'Explorador'];
const HUMORES = { normal: 'n', feliz: 'f', triste: 't' };
const fonteMonstro = (i, acess, humor) => `arte/bonecos/b${i}${acess}${HUMORES[humor]}.webp`;
function monstro(i, acess = 0, humor = 'normal') {
  return el('img', { className: 'monstro', src: fonteMonstro(i, acess, humor), alt: '', width: 300, height: 360, draggable: false });
}
// evita que a cara pisque na primeira vez que muda de humor, ou o fundo ao mudar de paragem
const carregados = new Set();
function antecipar(...urls) { for (const u of urls) if (!carregados.has(u)) { carregados.add(u); new Image().src = u; } }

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
    const seq = { certo: [72, 76, 79, 84], errado: [55, 50], tic: [84], fanfarra: [67, 72, 76, 79, 76, 84], inicio: [60, 67, 72], roubo: [72, 67, 76, 71, 60], estala: [103, 96, 108], parte: [108, 101, 94, 87, 80] }[nome] || [];
    seq.forEach((n, i) => this.nota(n, i * .1, .2, nome === 'errado' ? 'sawtooth' : 'square', .06));
  }
};

function confetes() {
  const c = el('div', { className: 'confetes' }, Array.from({ length: 90 }, (_, i) =>
    el('i', { style: `left:${Math.random() * 100}%;background:${CORES[i % 8]};animation-delay:${Math.random() * 2}s;animation-duration:${2 + Math.random() * 2}s` })));
  document.body.append(c);
  setTimeout(() => c.remove(), 7000);
}
