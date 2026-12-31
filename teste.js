const assert = require('assert'), fs = require('fs');
const J = require('./jogo.js');
const ler = f => fs.readFileSync(f, 'utf8');
const d = new Function(['p-escolha.js', 'p-outras.js', 'p-mais.js'].map(ler).join('') + 'return [ESCOLHA + MAIS,VF,EMOJI,PISTAS,ORDEM,QUEM]')();
const banco = J.montarBanco(...d);
for (const [tipo, lista] of Object.entries(banco)) {
  for (const it of lista) {
    if (tipo !== 'quem') {
      assert(it.ops.length === (tipo === 'vf' ? 2 : 4) && it.ops.every(Boolean) && it.sabia, tipo + ': ' + it.q);
      assert.strictEqual(new Set(it.ops).size, it.ops.length, 'opções repetidas: ' + it.q);
    }
    if (tipo === 'mc' || tipo === 'vf') assert(J.TEMAS[it.tema], 'tema: ' + it.q);
  }
  assert.strictEqual(new Set(lista.map(J.chave)).size, lista.length, 'pergunta repetida em ' + tipo);
  assert(tipo === 'quem' || lista.filter(x => x.k).length >= 7, 'poucas para crianças: ' + tipo);
}
const h = [], n = banco.mc.length;
const primeira = Array.from({ length: n }, () => J.chave(J.tirar(banco.mc, h)));
assert.strictEqual(new Set(primeira).size, n, 'não repete antes de esgotar');
assert.strictEqual(J.chave(J.tirar(banco.mc, h)), primeira[0], 'repete a mais antiga');
assert.strictEqual(J.pontosRapidez(0), 1000); assert.strictEqual(J.pontosRapidez(9), 500);
assert.deepStrictEqual([0, .5, .9].map(J.pontosPistas), [1000, 700, 400]);
assert.strictEqual(J.tempoPiramide(1), 15); assert.strictEqual(J.tempoPiramide(30), 7);
// cada boneco, acessório, humor e cenário tem a sua imagem
const A = new Function('document', ler('arte.js') + 'return { CORES, ACESSORIOS, HUMORES, fonteMonstro }')({ getElementById() {} });
const imagens = ['trio', 'bau', 'bandeira'].map(x => `arte/${x}.webp`);
A.CORES.forEach((_, i) => A.ACESSORIOS.forEach((_, a) => Object.keys(A.HUMORES).forEach(h => imagens.push(A.fonteMonstro(i, a, h)))));
for (const c of ['praia', 'floresta', 'gruta', 'pico', 'final']) imagens.push(`arte/${c}-l.webp`, `arte/${c}-r.webp`);
assert.deepStrictEqual(imagens.filter(f => !fs.existsSync(f)), [], 'imagens em falta');
// partida inteira só com o motor: em todas as paragens dá para votar e o tema votado é o que sai
const motorTeste = new Function('document', 'location', ['p-escolha.js', 'p-outras.js', 'p-mais.js', 'arte.js', 'jogo.js', 'motor.js'].map(ler).join('\n').replace(/if \(typeof module[^\n]*/, '') + '\nreturn criarMotor')({ getElementById() {} }, { search: '?rapido=100' });
const votos = [], conn = { send(m) {
  const { fase, seq, temas, tema, ronda } = m.s, eu = m.s.jogadores[0];
  if (fase === 'tema' && !votos.some(v => v.seq === seq)) {
    assert(!eu.feito, 'já aparece como tendo votado, na paragem ' + (m.s.paragem + 1));
    votos.push({ seq, tema: temas[1] }); setTimeout(() => motor.receber(conn, { t: 'acao', seq, v: 1 }));
  }
  if (fase === 'intro' && tema) assert.strictEqual(tema, votos.at(-1).tema);
  if (fase === 'pergunta' && !eu.feito) setTimeout(() => motor.receber(conn, { t: 'acao', seq, v: ronda === 'ordem' ? [0, 1, 2, 3] : 0 }));
  if (fase === 'fim') { assert.strictEqual(votos.length, 3); fimTeste(); }
} };
const motor = motorTeste({ code: 'AAAA', modo: 'tv', ecra() {} }, [], () => {});
motor.receber(conn, { t: 'entrar', id: 'a', nome: 'Ana', monstro: 0, acess: 0 });
const fimTeste = () => console.log('ok', Object.fromEntries(Object.entries(banco).map(([k, v]) => [k, v.length])), Object.values(banco).reduce((s, v) => s + v.length, 0));
motor.jogar();
