'use strict';
// O anfitrião manda no jogo. Cada jogador recebe o estado público e o que é só dele.
const BANCO = montarBanco(ESCOLHA + MAIS, VF, EMOJI, PISTAS, ORDEM, QUEM);
const RAPIDO = +new URLSearchParams(location.search).get('rapido') || 1; // só para testes

function criarMotor(sala, historico, guardarHistorico) {
  const J = { modo: sala.modo, code: sala.code, publico: 'geral', duracao: 'media', fase: 'sala', seq: 0, jogadores: [], paragem: 0, ronda: null, n: 0, total: 0, q: null, temas: null, tema: null };
  let fim = 0, dur = 0, acordar = null, pronto = null, proximoPid = 1;
  const ligados = () => J.jogadores.filter(j => j.on);
  const todos = campo => () => ligados().every(j => j[campo] != null);

  function estadoPublico() {
    const revela = J.fase === 'resposta';
    return {
      modo: J.modo, code: J.code, publico: J.publico, duracao: J.duracao, fase: J.fase, seq: J.seq, paragem: J.paragem, ronda: J.ronda, n: J.n, total: J.total,
      temas: J.temas, tema: J.tema, ataques: J.fase === 'ataques' ? J.ataques : null, dur, resto: Math.max(0, fim - Date.now()),
      q: J.q && ['pergunta', 'resposta', 'aposta'].includes(J.fase)
        ? { texto: J.fase === 'aposta' ? null : J.q.q, pistas: J.q.pistas, ops: J.fase === 'aposta' ? [] : J.q.ops, certa: revela ? J.q.certa : null, sabia: revela ? J.q.sabia : null }
        : null,
      jogadores: J.jogadores.map(j => ({ pid: j.pid, nome: j.nome, monstro: j.monstro, acess: j.acess, pts: j.pts, andar: j.andar, on: j.on, ajudas: j.ajudas, feito: j.resp != null || j.voto != null, ok: revela ? j.ok : null, ganho: j.ganho, chegada: j.chegada, efeito: J.fase === 'pergunta' ? j.efeito : null }))
    };
  }
  function enviar() {
    const s = estadoPublico();
    for (const j of J.jogadores) if (j.on) j.conn.send({ s, eu: j.pid, efeito: j.efeito, cortar: j.cortar, ataque: j.ataque != null, resp: j.resp });
    sala.ecra(s);
  }
  function mudar(fase, segundos) {
    J.fase = fase; J.seq++; dur = segundos * 1000 / RAPIDO; fim = Date.now() + dur;
    for (const j of J.jogadores) j.voto = null;
    enviar();
  }
  // espera pelo tempo, ou até todos terem feito o que havia a fazer
  function esperar(fase, segundos, completo) {
    mudar(fase, segundos);
    return new Promise(ok => {
      const acabar = () => { clearTimeout(t); acordar = pronto = null; ok(); };
      const t = setTimeout(acabar, dur);
      acordar = acabar; pronto = completo;
    });
  }
  const verificar = () => { if (pronto && ligados().length && pronto()) acordar(); };

  /* ---------- ações dos jogadores ---------- */
  function receber(conn, m) {
    if (!m || typeof m !== 'object') return;
    let j = J.jogadores.find(x => x.conn === conn);
    if (m.t === 'entrar' && !j && typeof m.id === 'string') {
      j = J.jogadores.find(x => x.id === m.id);
      if (!j) {
        if (J.fase !== 'sala' || J.jogadores.length >= MAX_JOGADORES) return conn.send({ erro: 'A sala está cheia ou o jogo já começou.' });
        const livres = CORES.map((_, i) => i).filter(i => !J.jogadores.some(x => x.monstro === i));
        j = { id: m.id, pid: proximoPid++, nome: String(m.nome || '').trim().slice(0, 12) || 'Jogador', monstro: livres.includes(m.monstro) ? m.monstro : livres[0], acess: ACESSORIOS[m.acess] ? m.acess : 0, pts: 0, andar: 0, ajudas: { lanterna: 1, corda: 0 }, cortar: [] };
        J.jogadores.push(j);
      }
      j.conn = conn; j.on = true; enviar();
    } else if (j && m.t === 'acao' && m.seq === J.seq) acao(j, m.v);
  }
  function acao(j, v) {
    const indice = n => Number.isInteger(v) && v >= 0 && v < n;
    // antes de começar, cada um pode mudar o nome e o boneco; o boneco de outro continua a ser dele
    if (J.fase === 'sala') {
      if (!v || typeof v !== 'object') return;
      const nome = String(v.nome || '').trim().slice(0, 12);
      if (nome) j.nome = nome;
      if (Number.isInteger(v.monstro) && CORES[v.monstro] && !J.jogadores.some(x => x !== j && x.monstro === v.monstro)) j.monstro = v.monstro;
      if (Number.isInteger(v.acess) && ACESSORIOS[v.acess]) j.acess = v.acess;
      return enviar();
    }
    if (J.fase === 'tema' && j.voto == null && indice(J.temas.length)) j.voto = v;
    else if (J.fase === 'sabotagem' && j.voto == null && v && ['nevoeiro', 'gelo', 'assalto'].includes(v.arma)) {
      const alvo = J.jogadores.find(x => x.pid === v.alvo && x !== j);
      if (!alvo) return;
      j.voto = 1; j.ataque = { alvo, arma: v.arma };
    } else if (J.fase === 'aposta' && j.voto == null && [100, 300, 500].includes(v)) { j.voto = v; j.aposta = v; }
    else if (J.fase === 'pergunta' && v === 'lanterna' && J.ronda === 'piramide' && j.ajudas.lanterna && j.resp == null && !j.cortar.length) {
      j.ajudas.lanterna--; j.cortar = baralhar([0, 1, 2, 3].filter(i => i !== J.q.certa)).slice(0, 2);
    } else if (J.fase === 'pergunta' && v === 'corda' && J.ronda === 'piramide' && j.ajudas.corda && !j.corda) { j.ajudas.corda--; j.corda = true; }
    else if (J.fase === 'pergunta' && j.resp == null) {
      const tipo = RONDAS[J.ronda][3];
      const valida = tipo === 'ord' ? Array.isArray(v) && v.length === 4 && new Set(v).size === 4 && v.every(i => [0, 1, 2, 3].includes(i))
        : tipo === 'quem' ? J.jogadores.some(x => x.pid === v) : indice(J.q.ops.length);
      if (!valida) return;
      j.resp = { v, f: Math.min(1, (dur - (fim - Date.now())) / dur) };
    } else return;
    enviar(); verificar();
  }
  function sair(conn) {
    const j = J.jogadores.find(x => x.conn === conn);
    if (!j) return;
    j.on = false;
    if (J.fase === 'sala') J.jogadores.splice(J.jogadores.indexOf(j), 1);
    enviar(); verificar();
  }

  /* ---------- perguntas ---------- */
  function preparar(tipo) {
    let publico = J.publico === 'criancas' ? 'criancas' : 'geral';
    if (J.publico === 'familia' && J.n % 2) publico = 'criancas';
    const it = tirar(BANCO[tipo], historico, { publico, tema: J.tema });
    guardarHistorico(historico);
    if (tipo === 'quem') return { ...it, ops: [], certa: null, sabia: null };
    if (tipo === 'ord') { const ops = baralhar(it.ops); return { ...it, ops, certa: it.ops.map(o => ops.indexOf(o)), sabia: it.sabia }; }
    const ops = tipo === 'vf' ? ['Verdadeiro', 'Falso'] : baralhar(it.ops);
    return { ...it, ops, certa: ops.indexOf(it.ops[0]) };
  }
  const acertou = j => j.resp && (Array.isArray(J.q.certa) ? J.q.certa.every((x, i) => j.resp.v[i] === x) : j.resp.v === J.q.certa);

  function avaliar() {
    const tipo = J.ronda, js = J.jogadores;
    for (const j of js) { j.ok = !!acertou(j); j.ganho = 0; }
    if (tipo === 'quem') {
      const votos = {};
      for (const j of js) if (j.resp) votos[j.resp.v] = (votos[j.resp.v] || 0) + 1;
      const max = Math.max(0, ...Object.values(votos));
      J.q.certa = js.filter(x => max > 1 && votos[x.pid] === max).map(x => x.pid);
      for (const j of js) { j.ok = !!j.resp && J.q.certa.includes(j.resp.v); if (j.ok) j.ganho = 500; }
      J.q.sabia = max > 1 ? 'O grupo falou: ' + js.filter(x => J.q.certa.includes(x.pid)).map(x => x.nome).join(' e ') + '!' : max ? 'Cada um para seu lado: não houve maioria.' : 'Ninguém votou.';
    } else if (tipo === 'ponte') {
      const passou = js.filter(j => j.ok).length * 2 >= ligados().length;
      if (passou) for (const j of ligados()) j.ganho = 500;
      J.q.sabia = (passou ? 'A ponte aguentou! ' : 'A ponte caiu! ') + J.q.sabia;
    } else if (tipo === 'tesouro') {
      for (const j of js) {
        j.ganho = j.ok ? j.aposta || 100 : -Math.min(j.pts, j.aposta || 100);
        if (j.ok) j.ajudas[Math.random() < 0.5 ? 'lanterna' : 'corda']++;
      }
    } else if (tipo === 'piramide') {
      for (const j of js) if (j.ok) {
        j.andar = Math.min(ANDARES, j.andar + (j.corda ? 2 : 1));
        if (j.andar === ANDARES && !j.chegada) j.chegada = J.n + j.resp.f / 2;
      }
    } else for (const j of js) if (j.ok) j.ganho = tipo === 'pistas' ? pontosPistas(j.resp.f) : pontosRapidez(j.resp.f);
    for (const j of js) j.pts = Math.max(0, j.pts + j.ganho);
  }

  async function ronda(tipo, quantas, efeitoNa) {
    J.ronda = tipo; J.total = quantas; J.n = 0; J.q = null;
    for (const j of J.jogadores) { j.resp = null; j.ganho = 0; }
    await esperar('intro', 5);
    for (J.n = 1; J.n <= quantas; J.n++) {
      for (const j of J.jogadores) Object.assign(j, { resp: null, ok: null, ganho: 0, cortar: [], corda: false, aposta: null, efeito: efeitoNa === J.n && j.marcado?.length ? j.marcado : null });
      J.q = preparar(RONDAS[tipo][3]);
      if (tipo === 'tesouro') await esperar('aposta', 8, todos('voto'));
      let t = tipo === 'piramide' ? tempoPiramide(J.n) : RONDAS[tipo][4];
      if (J.publico === 'criancas' || J.publico === 'familia') t += 4;
      await esperar('pergunta', t, todos('resp'));
      avaliar();
      await esperar('resposta', 7);
      if (tipo === 'piramide' && J.jogadores.some(j => j.andar === ANDARES)) break;
    }
    J.q = null;
    for (const j of J.jogadores) j.efeito = null;
    if (tipo !== 'piramide') await esperar('placar', 6);
  }

  async function sabotar() {
    if (ligados().length < 2) return;
    for (const j of J.jogadores) { j.ataque = null; j.marcado = []; }
    J.ataques = [];
    await esperar('sabotagem', 14, todos('voto'));
    for (const j of J.jogadores) {
      if (!j.ataque) continue;
      const { alvo, arma } = j.ataque;
      const x = arma === 'assalto' ? Math.min(200, alvo.pts) : 0;
      alvo.pts -= x; j.pts += x;
      if (arma !== 'assalto' && !alvo.marcado.includes(arma)) alvo.marcado.push(arma);
      J.ataques.push({ de: j.pid, a: alvo.pid, arma, pontos: x });
    }
    if (J.ataques.length) await esperar('ataques', 5 + J.ataques.length / 2);
  }

  async function jogar() {
    if (J.fase !== 'sala' && J.fase !== 'fim' || !ligados().length) return;
    J.jogadores = ligados();
    for (const j of J.jogadores) Object.assign(j, { pts: 0, andar: 0, chegada: null, ajudas: { lanterna: 1, corda: 0 }, marcado: null, efeito: null });
    const n = DURACOES[J.duracao][1];
    for (J.paragem = 0; J.paragem < PARAGENS.length; J.paragem++) {
      J.tema = null; J.ronda = null;
      for (const j of J.jogadores) j.resp = null; // senão a última resposta passava por voto já feito
      await esperar('paragem', 5);
      J.temas = baralhar(Object.keys(TEMAS)).slice(0, 3);
      await esperar('tema', 10, todos('voto'));
      const contas = J.temas.map((_, i) => J.jogadores.filter(j => j.voto === i).length);
      J.tema = J.temas[baralhar([0, 1, 2]).sort((a, b) => contas[b] - contas[a])[0]];
      await sabotar();
      const efeitoNa = 1 + Math.floor(Math.random() * n);
      await ronda(PARAGENS[J.paragem][2][0], n, efeitoNa);
      await ronda(PARAGENS[J.paragem][2][1], n);
      J.tema = null;
      if (J.paragem === 0) await ronda(J.publico === 'amigos' && ligados().length > 2 ? 'quem' : 'ponte', 3);
      if (J.paragem === 1) await ronda('tesouro', 3);
    }
    J.paragem = PARAGENS.length;
    const maior = Math.max(...J.jogadores.map(j => j.pts));
    for (const j of J.jogadores) j.andar = partida(j.pts, maior);
    await ronda('piramide', MAX_PIRAMIDE);
    mudar('fim', 0);
  }

  return {
    receber, sair, jogar,
    opcao(campo, valor) { if (J.fase === 'sala' && (campo === 'publico' ? PUBLICOS : DURACOES)[valor]) { J[campo] = valor; enviar(); } },
    enviar
  };
}
