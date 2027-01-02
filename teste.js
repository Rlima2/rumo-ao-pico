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
assert.deepStrictEqual([[5000, 5000], [2600, 5000], [900, 5000], [0, 5000], [0, 0]].map(([p, m]) => J.partida(p, m)), [4, 2, 1, 0, 0]);
assert.strictEqual(J.tempoPiramide(1), 15); assert.strictEqual(J.tempoPiramide(30), 7);
// cada boneco, acessório, humor e cenário tem a sua imagem
const A = new Function('document', ler('arte.js') + 'return { CORES, ACESSORIOS, HUMORES, fonteMonstro }')({ getElementById() {} });
const imagens = ['trio', 'bau', 'bandeira', 'gelo', 'nevoa', 'logo', 'piramide'].map(x => `arte/${x}.webp`);
imagens.push('arte/favicon.svg', 'arte/icone-180.png');
A.CORES.forEach((_, i) => A.ACESSORIOS.forEach((_, a) => Object.keys(A.HUMORES).forEach(h => imagens.push(A.fonteMonstro(i, a, h)))));
for (const c of ['praia', 'floresta', 'gruta', 'pico', 'final']) imagens.push(`arte/${c}-l.webp`, `arte/${c}-r.webp`);
assert.deepStrictEqual(imagens.filter(f => !fs.existsSync(f)), [], 'imagens em falta');
// partida inteira só com o motor: em todas as paragens dá para votar e o tema votado é o que sai
const motorTeste = new Function('document', 'location', ['p-escolha.js', 'p-outras.js', 'p-mais.js', 'arte.js', 'jogo.js', 'motor.js'].map(ler).join('\n').replace(/if \(typeof module[^\n]*/, '') + '\nreturn criarMotor')({ getElementById() {} }, { search: '?rapido=100' });
const votos = [], roubos = [];
// a Ana vota e responde; o Rui vota igual e assalta a Ana, e o ecrã tem de dizer quem roubou a quem
const ligar = jogar => { const conn = { send: m => jogar(m.s, m.s.jogadores.find(j => j.pid === m.eu), v => setTimeout(() => motor.receber(conn, { t: 'acao', seq: m.s.seq, v }))) }; return conn; };
let pontosAntes;
const ana = ligar((s, eu, agir) => {
  if (s.fase === 'tema' && !votos.some(v => v.seq === s.seq)) {
    assert(!eu.feito, 'já aparece como tendo votado, na paragem ' + (s.paragem + 1));
    votos.push({ seq: s.seq, tema: s.temas[1] }); agir(1);
  }
  if (s.fase === 'sabotagem') { pontosAntes = eu.pts; if (!eu.feito) agir({ alvo: 2, arma: 'gelo' }); }
  if (s.fase === 'ataques') {
    const x = Math.min(200, pontosAntes);
    assert.deepStrictEqual(s.ataques, [{ de: 1, a: 2, arma: 'gelo', pontos: 0 }, { de: 2, a: 1, arma: 'assalto', pontos: x }]);
    assert.strictEqual(eu.pts, pontosAntes - x); roubos.push(x);
  }
  if (s.fase === 'intro' && s.tema) assert.strictEqual(s.tema, votos.at(-1).tema);
  if (s.fase === 'pergunta' && !eu.feito) agir(s.ronda === 'ordem' ? [0, 1, 2, 3] : 0);
  if (s.fase === 'fim') { assert.strictEqual(votos.length, 3); assert.strictEqual(roubos.length, 3); assert(gelado >= 3, 'o gelo não chegou ao Rui'); fimTeste(); }
});
let gelado = 0, ultima, euRui;
const rui = ligar((s, eu, agir) => {
  euRui = eu;
  if (s.fase === 'sala') return;
  if (s.fase === 'pergunta' && eu.efeito && ultima !== s.seq) { ultima = s.seq; assert.deepStrictEqual(eu.efeito, ['gelo']); gelado++; }
  if (eu.feito) return;
  if (s.fase === 'tema') agir(1);
  if (s.fase === 'sabotagem') agir({ alvo: 1, arma: 'assalto' });
  if (s.fase === 'pergunta') agir(s.ronda === 'ordem' ? [0, 1, 2, 3] : 0);
});
const motor = motorTeste({ code: 'AAAA', modo: 'tv', ecra() {} }, [], () => {});
motor.receber(ana, { t: 'entrar', id: 'a', nome: 'Ana', monstro: 0, acess: 0 });
motor.receber(rui, { t: 'entrar', id: 'r', nome: 'Rui', monstro: 1, acess: 0 });
// na sala pode mudar o nome e o boneco, mas não ficar com o boneco de outro
const mudar = v => motor.receber(rui, { t: 'acao', seq: 0, v });
mudar({ nome: ' Rui Pedro ', monstro: 3, acess: 2 });
assert.deepStrictEqual([euRui.nome, euRui.monstro, euRui.acess], ['Rui Pedro', 3, 2]);
mudar({ nome: '  ', monstro: 0, acess: 'length' });
assert.deepStrictEqual([euRui.nome, euRui.monstro, euRui.acess], ['Rui Pedro', 3, 2]);
const fimTeste = () => console.log('ok', Object.fromEntries(Object.entries(banco).map(([k, v]) => [k, v.length])), Object.values(banco).reduce((s, v) => s + v.length, 0));
motor.jogar();
