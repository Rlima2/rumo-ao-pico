'use strict';
const TEMAS = { GEO: ['Geografia', '🌍'], CIE: ['Ciência', '🔬'], HIS: ['História', '🏛️'], NAT: ['Natureza', '🦊'], ART: ['Artes e Letras', '🎨'], ECR: ['Cinema e Música', '🎬'], DES: ['Desporto', '⚽'], COM: ['Comida', '🍜'] };
const RONDAS = {
  rapido: ['Tiro Rápido', '⚡', 'Quanto mais depressa acertares, mais ganhas.', 'mc', 15],
  vf: ['Verdadeiro ou Falso', '🌊', 'A maré sobe: decide antes que os pontos se afoguem.', 'vf', 10],
  letras: ['Letras Perdidas', '🍃', 'As letras das respostas vão aparecendo entre as folhas.', 'mc', 18],
  emojis: ['Enigma de Emojis', '🧩', 'Decifra o que os emojis escondem.', 'emo', 16],
  pistas: ['Três Pistas', '🔦', 'Responder à 1.ª pista vale 1000, à 2.ª 700, à 3.ª 400.', 'pis', 18],
  ordem: ['Fila Certa', '🪨', 'Toca nas quatro opções pela ordem certa.', 'ord', 22],
  ponte: ['Bónus: A Ponte', '🌉', 'Em equipa! Se pelo menos metade acertar, todos ganham 500.', 'mc', 15],
  quem: ['Bónus: Quem do Grupo?', '👀', 'Vota num jogador. Ganha quem votar com a maioria.', 'quem', 15],
  tesouro: ['Bónus: O Tesouro', '💰', 'Aposta pontos. Quem acerta leva ainda uma ajuda para a Pirâmide.', 'mc', 15],
  piramide: ['A Pirâmide', '🔺', 'Os pontos decidem de onde partes. Cada resposta certa sobe um andar.', 'mc', 15]
};
const PARAGENS = [['Praia', 'praia', ['rapido', 'vf']], ['Floresta', 'floresta', ['letras', 'emojis']], ['Gruta', 'gruta', ['pistas', 'ordem']]];
// nome, perguntas por ronda, minutos de uma partida (estimativa pelos tempos de cada ecrã, com respostas a meio do tempo)
const DURACOES = { rapida: ['Rápida', 3, 12], media: ['Média', 5, 16], longa: ['Longa', 7, 20] };
const PUBLICOS = { geral: 'Geral', criancas: 'Crianças', familia: 'Família', amigos: 'Amigos' };
const DIFERENCAS = {
  geral: 'Perguntas de cultura geral, de todo o banco.',
  criancas: 'Só perguntas para crianças, com mais 4 segundos para responder.',
  familia: 'Alterna perguntas para crianças e para adultos, com mais 4 segundos.',
  amigos: 'Como o Geral, mas com o bónus "Quem do Grupo?" (a partir de 3 jogadores).'
};
const ANDARES = 8, MAX_PIRAMIDE = 15, MAX_JOGADORES = 8;

const baralhar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- banco ---------- */
const linhas = t => t.trim().split('\n').filter(Boolean).map(l => l.split('|'));
function montarBanco(escolha, vf, emoji, pistas, ordem, quem) {
  return {
    mc: linhas(escolha).map(([tema, k, q, ...r]) => ({ tema, k: k === '1', q, ops: r.slice(0, 4), sabia: r[4] })),
    vf: linhas(vf).map(([tema, k, q, v, sabia]) => ({ tema, k: k === '1', q, ops: v === 'V' ? ['Verdadeiro', 'Falso'] : ['Falso', 'Verdadeiro'], sabia })),
    emo: linhas(emoji).map(([k, q, ...r]) => ({ k: k === '1', q, ops: r.slice(0, 4), sabia: r[4] })),
    pis: linhas(pistas).map(([k, a, b, c, ...r]) => ({ k: k === '1', q: a, pistas: [a, b, c], ops: r.slice(0, 4), sabia: r[4] })),
    ord: linhas(ordem).map(([k, q, ...r]) => ({ id: q + ' ' + r.slice(0, 4).join(' '), k: k === '1', q, ops: r.slice(0, 4), sabia: r[4] })),
    quem: quem.map(q => ({ k: true, q }))
  };
}
const chave = it => it.id || (it.pistas ? it.pistas.join(' ') : it.q); // ordenar repete enunciados

// Escolhe 1 pergunta: nunca usada primeiro, depois a usada há mais tempo. historico: chaves, da mais antiga para a mais recente.
function tirar(lista, historico, { publico = 'geral', tema = null } = {}) {
  let c = publico === 'criancas' ? lista.filter(x => x.k) : lista;
  const t = c.filter(x => x.tema === tema);
  if (t.length) c = t;
  // uma só passagem: ordenar o banco inteiro a cada pergunta bloqueava o ecrã principal
  const idade = new Map(historico.map((k, i) => [k, i]));
  const livres = c.filter(x => !idade.has(chave(x)));
  const it = livres.length ? livres[Math.floor(Math.random() * livres.length)]
    : c.reduce((a, x) => (idade.get(chave(x)) < idade.get(chave(a)) ? x : a));
  const i = historico.indexOf(chave(it));
  if (i >= 0) historico.splice(i, 1);
  historico.push(chave(it));
  return it;
}

/* ---------- pontos ---------- */
// fração = tempo gasto / tempo total
const pontosRapidez = f => Math.round(1000 - 500 * Math.min(1, Math.max(0, f)));
const pontosPistas = f => f < 1 / 3 ? 1000 : f < 2 / 3 ? 700 : 400;
const tempoPiramide = n => Math.max(7, 15 - Math.floor((n - 1) / 2));
// os pontos decidem de onde se parte: o líder a meio da Pirâmide, os outros na proporção dos seus pontos
const partida = (pts, maior) => maior > 0 ? Math.round(ANDARES / 2 * Math.max(0, pts) / maior) : 0;
const classificar = js => [...js].sort((a, b) => b.andar - a.andar || (a.chegada || 99) - (b.chegada || 99) || b.pts - a.pts);

if (typeof module !== 'undefined') module.exports = { TEMAS, RONDAS, PARAGENS, ANDARES, baralhar, montarBanco, chave, tirar, pontosRapidez, pontosPistas, tempoPiramide, classificar, partida };
