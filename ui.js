'use strict';
const PREFIXO = 'rumo-ao-pico-';
const guarda = {
  ler(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  por(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem armazenamento */ } }
};
let motor = null, enviarAcao = null, estadoSala = null, relogios = [], chaveVista = '', faseVista = '', seqVista = 0;
const limpar = () => { relogios.forEach(clearTimeout); relogios = []; };
// ecrãs fora do jogo: logótipo, trio e um painel ao centro
const mostrar = (...f) => {
  limpar(); chaveVista = ''; cenario('praia'); app.className = 'ecra fora com-trio';
  app.replaceChildren(el('header', {}, logo()), trio(), el('section', { className: 'palco entra inicio' }, el('div', { className: 'cartao' }, f)));
};
const aguardar = texto => mostrar(el('div', { className: 'roda' }), el('h2', {}, texto));
const botao = (texto, onclick, extra = {}) => el('button', { onclick, ...extra }, texto);

/* ---------- ecrã de jogo: serve a TV, o comando e o modo mesa ---------- */
// vista: 'tv' (só mostra), 'comando' (só joga), 'mesa' (mostra e joga)
function desenhar(s, vista, meu = {}) {
  const eu = s.jogadores.find(j => j.pid === meu.eu);
  const chave = [s.fase, s.seq, meu.cortar?.length, eu?.feito, s.fase === 'tema' && eu?.feito && faltaVotar(s), s.fase === 'sala' && eu && [eu.nome, eu.monstro, eu.acess]].join();
  if (s.fase === 'sala') estadoSala = s;
  cenario(s.fase === 'sala' ? 'praia' : s.fase === 'fim' ? 'final' : PARAGENS[s.paragem]?.[1] || 'pico');
  if (s.fase !== faseVista) { som(s, vista, eu); faseVista = s.fase; }
  if (chave === chaveVista) return s.fase === 'sala' ? atualizarSala(s) : app.querySelector('.plantel')?.replaceWith(plantel(s, meu, vista));
  limpar(); chaveVista = chave;
  prepararArte(s);
  // a entrada só se anima num ecrã novo: responder, usar uma ajuda ou revelar mantém a mesma pergunta à vista
  const corpo = el('section', { className: ['palco', vista, 'f-' + s.fase, s.ronda && 'r-' + s.ronda, s.seq !== seqVista && s.fase !== 'resposta' && 'entra'].filter(Boolean).join(' ') }, CENAS[s.fase](s, vista, meu, eu));
  seqVista = s.seq;
  // na TV o trio acompanha a viagem, menos quando a Pirâmide ou o pódio precisam do espaço
  const comTrio = vista === 'tv' && s.fase !== 'fim' && s.ronda !== 'piramide';
  app.className = 'ecra ' + vista + (comTrio ? ' com-trio' : '');
  app.replaceChildren(...[topo(s, vista), comTrio && trio(), mare(s), corpo, plantel(s, meu, vista), eu && vista !== 'tv' && barraJogador(s, vista, eu), ...(meu.efeito && s.fase === 'pergunta' && !eu?.feito ? meu.efeito.map(x => x === 'gelo' ? gelo() : nevoeiro()) : [])].filter(Boolean));
}

// o que o boneco de quem joga diz em cada momento
function fala(s, eu) {
  const um = lista => lista[Math.floor(Math.random() * lista.length)];
  const lugar = [...s.jogadores].sort((a, b) => b.pts - a.pts).findIndex(j => j.pid === eu.pid) + 1;
  return {
    paragem: 'Chegámos a uma nova paragem!',
    intro: 'Atenção, que vem aí outra ronda.',
    tema: eu.feito ? 'Voto feito!' : 'Que tema te dá mais jeito?',
    sabotagem: eu.feito ? 'Hehehe…' : 'Quem vamos atrapalhar?',
    ataques: s.ataques?.some(x => x.a === eu.pid) ? 'Isto não fica assim!' : s.ataques?.some(x => x.de === eu.pid) ? 'Hehehe… apanhei!' : 'Escapámos desta!',
    aposta: eu.feito ? 'Está apostado!' : 'Quanto arriscamos?',
    pergunta: eu.feito ? 'Já está. Figas!' : um(['Depressa, qual é?', 'Tu consegues!', 'Pensa bem…']),
    resposta: eu.ok ? um(['Boa!', 'Na mouche!', 'Somos os maiores!']) : um(['Ai…', 'Essa escapou.', 'À próxima é nossa!']),
    placar: lugar === 1 ? 'Vamos à frente!' : 'Estamos em ' + lugar + '.º. Ainda dá!',
    fim: classificar(s.jogadores)[0]?.pid === eu.pid ? 'Ganhámos!' : 'Que bela subida!'
  }[s.fase] || '…';
}

// cada jogador aparece uma só vez: a barra só existe quando o ecrã ainda não mostra o boneco dele
function barraJogador(s, vista, eu) {
  if (['sala', 'resposta', 'ataques', 'placar', 'fim'].includes(s.fase) || s.fase === 'pergunta' && s.ronda === 'quem' || vista === 'mesa' && s.ronda === 'piramide') return null;
  const eco = el('div', { className: 'eco' }, monstro(eu.monstro, eu.acess),
    el('div', {}, el('p', {}, fala(s, eu)), el('b', { className: 'meus' }, eu.nome + ' · ' + eu.pts + ' pts')));
  eco.onclick = () => { eco.classList.remove('salta'); void eco.offsetWidth; eco.classList.add('salta'); };
  return eco;
}

// ResultCard: veredito, pontos, reação e curiosidade juntos; na TV (sem jogador) fica só a curiosidade
function cartaoResultado(s, vista, meu, eu) {
  const sabia = s.q.sabia && el('div', { className: 'res-sabia' }, el('b', {}, 'Sabias que…'), el('p', {}, s.q.sabia));
  if (!eu) return sabia && el('aside', { className: 'resultado' }, sabia);
  const quem = s.ronda === 'quem', jaSeVe = quem || s.ronda === 'piramide' && vista === 'mesa';
  const veredito = !meu.resp && !eu.ok ? 'O tempo acabou.' : eu.ok ? (quem ? 'Com a maioria!' : 'Resposta certa!') : quem ? 'Fora da maioria.' : 'Desta vez não.';
  return el('aside', { className: 'resultado ' + (eu.ok ? 'bem' : 'mal') },
    el('div', { className: 'res-topo ' + (eu.ok ? 'salta' : 'treme') }, jaSeVe ? null : monstro(eu.monstro, eu.acess, eu.ok ? 'feliz' : 'triste'),
      el('div', {}, el('strong', { className: 'veredito' }, veredito), eu.ganho ? el('b', { className: 'ganho ' + (eu.ganho > 0 ? 'mais' : 'menos') }, (eu.ganho > 0 ? '+' : '') + eu.ganho + ' pts') : null,
        s.ronda === 'piramide' ? el('b', { className: 'onde' }, eu.andar === ANDARES ? 'Chegaste ao topo!' : eu.andar ? 'Estás no ' + eu.andar + '.º andar' : 'Estás na base') : null)),
    el('p', { className: 'res-quem' }, el('b', {}, eu.nome), el('span', {}, 'Total: ' + eu.pts + ' pts')),
    el('p', { className: 'fala' }, fala(s, eu)), sabia);
}

// na sala só muda o que mudou, para não recomeçar animações nem redesenhar o QR
function atualizarSala(s) {
  app.querySelectorAll('[data-campo]').forEach(b => b.classList.toggle('sel', s[b.dataset.campo] === b.dataset.id));
  const lobby = app.querySelector('.lobby'), pids = s.jogadores.map(j => String(j.pid));
  [...lobby.children].forEach(f => pids.includes(f.dataset.pid) || f.remove());
  for (const j of s.jogadores) {
    const velha = [...lobby.children].find(f => f.dataset.pid === String(j.pid)), nova = fichaSala(j);
    if (!velha) lobby.append(nova);
    else if (velha.dataset.ver !== nova.dataset.ver) velha.replaceWith(nova);
  }
  app.querySelector('.conta').textContent = contaJogadores(s);
  const comecar = app.querySelector('.grande');
  if (comecar) comecar.disabled = !s.jogadores.length;
}
// o balão que explica o que muda em cada público; um toque nele fecha-o
function ajudaPublico() {
  const balao = el('dl', {}, Object.entries(PUBLICOS).map(([id, n]) => el('div', {}, el('dt', {}, n), el('dd', {}, DIFERENCAS[id]))));
  const d = el('details', { className: 'balao' }, el('summary', { ariaLabel: 'O que muda em cada público' }, '?'), balao);
  balao.onclick = () => { d.open = false; };
  return d;
}
function fichaSala(j) {
  const f = el('div', { className: 'ficha salta' }, monstro(j.monstro, j.acess), el('span', {}, j.nome));
  f.dataset.pid = j.pid; f.dataset.ver = [j.nome, j.monstro, j.acess].join();
  return f;
}

function som(s, vista, eu) {
  if (vista === 'comando') return;
  if (s.fase === 'resposta') SOM.efeito(!eu || eu.ok ? 'certo' : 'errado');
  else if (s.fase === 'fim') { SOM.efeito('fanfarra'); confetes(); }
  else if (s.fase === 'ataques') SOM.efeito('roubo');
  else if (s.fase === 'paragem' || s.fase === 'intro') SOM.efeito('inicio');
  if (s.fase === 'paragem') SOM.musica(false);
  if (s.fase === 'intro' && s.ronda === 'piramide') SOM.musica(true);
}

const faltaVotar = s => s.jogadores.filter(j => j.on && !j.feito).map(j => j.nome).join(', ');
const espera = texto => el('p', { className: 'espera' }, texto);

const CENAS = {
  sala(s, vista, meu, eu) {
    const link = location.href.split('?')[0] + '?sala=' + s.code;
    const opcoes = (campo, lista) => el('div', { className: 'seg' }, Object.entries(lista).map(([id, n]) => {
      const b = botao(campo === 'duracao' ? [DURACOES[id][0], el('small', {}, '≈ ' + DURACOES[id][2] + ' min')] : n, () => motor.opcao(campo, id), { className: s[campo] === id ? 'sel' : '', disabled: !motor });
      Object.assign(b.dataset, { campo, id });
      return b;
    }));
    let qr = null;
    if (motor && typeof qrcode !== 'undefined') { const q = qrcode(0, 'M'); q.addData(link); q.make(); qr = el('img', { className: 'qr', src: q.createDataURL(5, 8), alt: 'Código QR para entrar na sala' }); }
    return [el('h1', { className: 'so-leitores' }, 'Rumo ao Pico: sala ' + s.code),
      el('div', { className: 'cartao sala-cols' },
        el('div', { className: 'sala-quem' },
          motor ? el('div', { className: 'convite' }, qr, el('div', {}, el('p', {}, 'Lê o QR, abre o link ou escreve o código'), el('div', { className: 'codigo' }, s.code),
            botao('Copiar link', e => navigator.clipboard?.writeText(link).then(() => { e.target.textContent = 'Copiado!'; }), { className: 'pequeno' }))) : espera('Estás dentro! À espera que o jogo comece…'),
          el('p', { className: 'conta' }, contaJogadores(s)),
          el('div', { className: 'lobby' }, s.jogadores.map(fichaSala)),
          eu && vista !== 'tv' && botao('✏️ Mudar nome ou boneco', () => editarBoneco(eu.pid), { className: 'pequeno' })),
        vista !== 'comando' && el('div', { className: 'sala-regras' },
          el('div', { className: 'titulo-ajuda' }, el('h2', {}, 'Público'), ajudaPublico()), opcoes('publico', PUBLICOS), el('h2', {}, 'Duração'), opcoes('duracao', Object.fromEntries(Object.entries(DURACOES).map(([k, v]) => [k, v[0]]))),
          motor && botao('▶ Começar', () => motor.jogar(), { className: 'grande', disabled: !s.jogadores.length })))];
  },
  paragem: s => titulo(['🏖️', '🌲', '🕯️'][s.paragem], PARAGENS[s.paragem][0], 'Paragem ' + (s.paragem + 1) + ' de ' + PARAGENS.length),
  tema: (s, vista, meu, eu) => [el('p', { className: 'cab' }, '⚡ Votação do tema'), el('h1', {}, 'Escolham o tema'), el('div', { className: 'grelha temas' }, s.temas.map((t, i) =>
    botao([el('i', { className: 'icone-tema' }, TEMAS[t][1]), el('span', {}, TEMAS[t][0])], () => enviarAcao(s.seq, i), { className: 'op c' + i, disabled: !eu || eu.feito }))),
    vista === 'tv' ? espera('Votem no telemóvel!') : eu?.feito && espera('Voto enviado! Falta votar: ' + faltaVotar(s))],
  sabotagem(s, vista, meu, eu) {
    const t = titulo('😈', 'Sabotagem!', 'O tema é ' + TEMAS[s.tema][0] + '. Quem queres atrapalhar?');
    if (!eu || eu.feito) return [t, espera(eu ? 'Ataque preparado…' : 'Escolham no telemóvel!')];
    const armas = [['nevoeiro', '🌫️ Nevoeiro'], ['gelo', '🧊 Gelo'], ['assalto', '🦝 Assalto (200 pts)']];
    let alvo = null;
    const zona = el('div', { className: 'grelha armas' }, armas.map(([id, n]) => botao(n, () => enviarAcao(s.seq, { alvo, arma: id }), { disabled: true })));
    const alvos = el('div', { className: 'lobby' }, s.jogadores.filter(j => j.pid !== eu.pid).map(j => botao('', null, { className: 'ficha' })));
    [...alvos.children].forEach((b, i) => {
      const j = s.jogadores.filter(x => x.pid !== eu.pid)[i];
      b.replaceChildren(monstro(j.monstro, j.acess), el('span', {}, j.nome));
      b.onclick = () => { alvo = j.pid; [...alvos.children].forEach(x => x.classList.toggle('sel', x === b)); [...zona.children].forEach(x => (x.disabled = false)); };
    });
    return [t, alvos, zona];
  },
  ataques: (s, vista, meu, eu) => [el('h1', {}, 'Ataques!'), ataques(s), minhaFala(s, vista, eu)],
  intro: (s, vista, meu) => [titulo(RONDAS[s.ronda][1], RONDAS[s.ronda][0], RONDAS[s.ronda][2]), s.ronda === 'piramide' ? piramide(s, vista === 'tv' ? null : meu.eu) : null],
  aposta: (s, vista, meu, eu) => [el('p', { className: 'cab' }, '💰 Bónus: O Tesouro'), adereco('bau'), el('h1', {}, 'Quanto apostas?'), el('p', {}, 'Pergunta ' + s.n + ' de ' + s.total),
    !eu ? espera('Apostem no telemóvel!') : eu.feito ? espera('Aposta feita!') : el('div', { className: 'grelha apostas' }, [100, 300, 500].map(v => botao(v + ' pts', () => enviarAcao(s.seq, v))))],
  pergunta: (s, vista, meu, eu) => pergunta(s, vista, meu, eu),
  resposta: (s, vista, meu, eu) => pergunta(s, vista, meu, eu),
  placar: (s, vista, meu, eu) => [el('h1', {}, 'Classificação'), tabela([...s.jogadores].sort((a, b) => b.pts - a.pts), 1, eu?.pid), minhaFala(s, vista, eu)],
  fim(s, vista, meu, eu) {
    const c = classificar(s.jogadores);
    return [el('h1', {}, (c[0]?.nome || '') + ' chegou ao Pico!'), podio(c), c.length > 3 && tabela(c.slice(3), 4, eu?.pid), minhaFala(s, vista, eu),
      motor && botao('↻ Jogar outra vez', () => motor.jogar(), { className: 'grande' })];
  }
};

// nos ecrãs que já mostram todos os bonecos, a reação é só uma frase
const minhaFala = (s, vista, eu) => eu && vista !== 'tv' ? el('p', { className: 'fala' }, fala(s, eu) + (s.fase === 'ataques' ? ' · ' + eu.pts + ' pts' : '')) : null;

function pergunta(s, vista, meu, eu) {
  const r = RONDAS[s.ronda], tipo = r[3], q = s.q, revela = s.fase === 'resposta';
  const joga = eu && !revela && !eu.feito;
  const cab = el('p', { className: 'cab' }, r[1] + ' ' + r[0] + ' · ' + (s.ronda === 'piramide' ? 'pergunta ' + s.n : s.n + '/' + s.total + (s.tema && tipo === 'mc' || s.tema && tipo === 'vf' ? ' · ' + TEMAS[s.tema][0] : '')));
  let texto = el('h2', { className: 'enunciado' + (tipo === 'emo' ? ' emojis' : q.texto?.length > 80 ? ' longo' : '') }, q.texto);
  if (tipo === 'pis') {
    const lis = q.pistas.map(p => el('li', {}, p));
    const passado = s.dur - s.resto;
    if (!revela) lis.forEach((li, i) => { const falta = i * s.dur / 3 - passado; if (falta > 0) { li.className = 'oculta'; relogios.push(setTimeout(() => (li.className = ''), falta)); } });
    texto = el('ul', { className: 'enunciado pistas' }, lis);
  }

  let opcoes;
  if (tipo === 'quem') {
    opcoes = el('div', { className: 'lobby' }, s.jogadores.map(j => {
      const b = botao('', () => enviarAcao(s.seq, j.pid), { className: 'ficha' + (revela && q.certa.includes(j.pid) ? ' certa' : ''), disabled: !joga });
      b.replaceChildren(monstro(j.monstro, j.acess), el('span', {}, j.nome));
      return b;
    }));
  } else if (tipo === 'ord') {
    const ordem = [];
    const bs = q.ops.map((o, i) => botao(o, () => {
      ordem.push(i); bs[i].disabled = true; bs[i].dataset.n = ordem.length;
      if (ordem.length === 4) enviarAcao(s.seq, ordem);
    }, { className: 'op', disabled: !joga }));
    opcoes = el('div', { className: 'grelha' + compridas(q.ops) }, revela ? q.certa.map((i, n) => el('div', { className: 'op certa' }, el('i', { className: 'simbolo' }), el('span', {}, n + 1 + '. ' + q.ops[i]))) : bs);
  } else {
    opcoes = el('div', { className: 'grelha' + (tipo === 'vf' ? ' duas' : '') + compridas(q.ops) }, q.ops.map((o, i) => {
      const certa = revela && i === q.certa, minha = revela && meu.resp?.v === i && !certa;
      const rotulo = el('span', {}, s.ronda === 'letras' && !revela ? o.replace(/[\p{L}\p{N}]/gu, '_') : o);
      if (s.ronda === 'letras' && !revela) revelarLetras(rotulo, o, s);
      return botao([el('i', { className: 'simbolo' }), rotulo], () => enviarAcao(s.seq, i), { className: 'op c' + i + (certa ? ' certa' : '') + (minha ? ' falhou' : '') + (meu.resp?.v === i ? ' sel' : ''), disabled: !joga || meu.cortar?.includes(i) });
    }));
  }

  const ajudas = s.ronda === 'piramide' && eu && !revela && el('div', { className: 'seg' },
    botao('🔦 50/50 (' + eu.ajudas.lanterna + ')', () => enviarAcao(s.seq, 'lanterna'), { disabled: !joga || !eu.ajudas.lanterna || meu.cortar?.length > 0 }),
    botao('🪢 Corda: sobe 2 (' + eu.ajudas.corda + ')', e => { e.target.disabled = true; enviarAcao(s.seq, 'corda'); }, { disabled: !joga || !eu.ajudas.corda }));
  const depois = revela && cartaoResultado(s, vista, meu, eu);
  return [cab, texto, ajudas, opcoes, eu && eu.feito && !revela ? espera('Resposta enviada!') : null, depois, s.ronda === 'piramide' && vista !== 'comando' ? piramide(s, vista === 'tv' ? null : meu.eu) : null];
}

function revelarLetras(alvo, texto, s) {
  const chars = [...texto], posicoes = baralhar(chars.map((_, i) => i).filter(i => /[\p{L}\p{N}]/u.test(chars[i])));
  const escondido = chars.map(c => (/[\p{L}\p{N}]/u.test(c) ? '_' : c));
  posicoes.forEach((p, n) => relogios.push(setTimeout(() => { escondido[p] = chars[p]; alvo.textContent = escondido.join(''); }, Math.max(0, (n + 1) / posicoes.length * s.dur * .75 - (s.dur - s.resto)))));
}

/* ---------- nome e boneco: na entrada e, antes de começar, na sala ---------- */
function formBoneco(p, nome, ocupados, pronto) {
  const previa = el('div', { className: 'previa salta' });
  const input = el('input', { placeholder: 'O teu nome', maxLength: 12, value: nome, ariaLabel: 'O teu nome' });
  const galeria = (chave, n, desenho, rotulo) => {
    const g = el('div', { className: 'galeria g-' + chave }, Array.from({ length: n }, (_, i) =>
      botao('', () => { p[chave] = i; pintar(); }, { type: 'button', ariaLabel: rotulo(i), disabled: chave === 'monstro' && ocupados.includes(i) })));
    g.pintar = () => [...g.children].forEach((b, i) => { b.replaceChildren(desenho(i)); b.className = p[chave] === i ? 'sel' : ''; b.setAttribute('aria-pressed', p[chave] === i); });
    return g;
  };
  const monstros = galeria('monstro', CORES.length, i => monstro(i), i => 'Monstro ' + (i + 1));
  const acessorios = galeria('acess', ACESSORIOS.length, i => monstro(p.monstro, i), i => ACESSORIOS[i]);
  const pintar = () => { monstros.pintar(); acessorios.pintar(); previa.replaceChildren(monstro(p.monstro, p.acess, 'feliz')); };
  pintar();
  const form = el('form', { className: 'form-boneco', onsubmit: e => {
    e.preventDefault();
    const n = input.value.trim();
    if (!n) return input.focus();
    pronto(n);
  } }, el('div', { className: 'quem' }, previa, input), el('div', { className: 'roupa' }, el('h3', {}, 'Boneco'), monstros, el('h3', {}, 'Acessório'), acessorios), el('button', { className: 'pronto' }, 'Pronto!'));
  return { form, input };
}

// o editor fica por cima da sala, que continua a atualizar-se por baixo; quando o jogo começa, desaparece com ela
function editarBoneco(pid) {
  const s = estadoSala, eu = s.jogadores.find(j => j.pid === pid), sala = app.querySelector('.sala-cols');
  const p = { monstro: eu.monstro, acess: eu.acess };
  const fechar = () => { caixa.remove(); sala.hidden = false; };
  const { form } = formBoneco(p, eu.nome, s.jogadores.filter(j => j.pid !== pid).map(j => j.monstro), nome => {
    guarda.por('pico_nome', nome); guarda.por('pico_monstro', p.monstro); guarda.por('pico_acess', p.acess);
    fechar(); enviarAcao(s.seq, { nome, ...p });
  });
  const caixa = el('div', { className: 'cartao' }, el('h2', {}, 'O teu boneco'), form, botao('← Voltar', fechar, { className: 'discreto' }));
  sala.hidden = true; sala.after(caixa);
}

/* ---------- ligação ---------- */
function criarSala(modo, perfil, tentativa = 0) {
  const code = Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 24)]).join('');
  aguardar('A criar a sala…');
  const peer = new Peer(PREFIXO + code);
  peer.on('error', e => {
    if (e.type === 'unavailable-id' && tentativa < 5) { peer.destroy(); criarSala(modo, perfil, tentativa + 1); }
    else if (!peer.open) falha('Não foi possível criar a sala. Verifica a internet.');
  });
  peer.on('disconnected', () => peer.reconnect());
  peer.on('open', () => {
    if (motor) return; // reabertura depois de reconectar
    let meu = {};
    // no modo mesa, este aparelho também é um jogador, sem passar pela rede
    const local = modo === 'mesa' && { send: m => { meu = m; } };
    motor = criarMotor({ code, modo, ecra: s => desenhar(s, modo, meu) }, guarda.ler('pico_historico', []), h => guarda.por('pico_historico', h.slice(-15000)));
    if (local) {
      enviarAcao = (seq, v) => motor.receber(local, { t: 'acao', seq, v });
      motor.receber(local, { t: 'entrar', ...perfil });
    } else motor.enviar();
    peer.on('connection', conn => { conn.on('data', m => motor.receber(conn, m)); conn.on('close', () => motor.sair(conn)); });
    addEventListener('beforeunload', e => e.preventDefault());
  });
}

function entrar(code, perfil) {
  aguardar('A ligar à sala ' + code + '…');
  const peer = new Peer();
  let caiu = false, pc;
  const caminhos = new Set(); // host = rede local, srflx = internet direta, relay = retransmissão (TURN)
  const perder = texto => { if (caiu) return; caiu = true; clearTimeout(desistir); peer.destroy(); falha(texto, () => entrar(code, perfil)); };
  const desistir = setTimeout(() => perder(peer.open
    ? 'Os dois aparelhos não se conseguiram ligar. Usem a mesma rede Wi-Fi e deixem o ecrã da sala aberto.'
     + ' [sala respondeu: ' + (pc?.remoteDescription ? 'sim' : 'não') + ' · estado: ' + pc?.iceConnectionState + ' · caminhos: ' + ([...caminhos].join(', ') || 'nenhum') + ']'
    : 'Não foi possível chegar ao servidor de salas. Verifica a internet.'), 15000);
  peer.on('error', () => perder('Sala não encontrada ou sem ligação.'));
  peer.on('open', () => {
    const conn = peer.connect(PREFIXO + code, { reliable: true });
    pc = conn.peerConnection;
    pc?.addEventListener('icecandidate', e => e.candidate && caminhos.add(e.candidate.type));
    enviarAcao = (seq, v) => conn.send({ t: 'acao', seq, v });
    conn.on('open', () => { clearTimeout(desistir); conn.send({ t: 'entrar', ...perfil }); });
    conn.on('data', m => m.erro ? perder(m.erro) : desenhar(m.s, m.s.modo === 'mesa' ? 'mesa' : 'comando', m));
    conn.on('close', () => perder('A ligação caiu.'));
  });
}

function falha(texto, repetir) { mostrar(el('div', { className: 'aviso' }, '🧭'), el('p', { className: 'erro', role: 'alert' }, texto), repetir && botao('Tentar de novo', repetir), botao('Início', inicio, { className: repetir ? 'discreto' : '' })); }

function inicio() {
  if (typeof Peer === 'undefined') return mostrar(el('h2', {}, 'Não foi possível carregar o jogo. Verifica a internet e recarrega a página.'));
  let id = guarda.ler('pico_id', null);
  if (!id) guarda.por('pico_id', id = Math.random().toString(36).slice(2));
  const p = { monstro: guarda.ler('pico_monstro', 0), acess: guarda.ler('pico_acess', 0) };
  let nome = String(guarda.ler('pico_nome', '')).trim();
  const link = (new URLSearchParams(location.search).get('sala') || '').trim().toUpperCase().slice(0, 4);
  const perfil = () => {
    SOM.iniciar();
    guarda.por('pico_nome', nome); guarda.por('pico_monstro', p.monstro); guarda.por('pico_acess', p.acess);
    return { id, nome, ...p };
  };

  // um cartão de cada vez, ao centro: criar ou entrar, depois o modo ou o código, e no fim o boneco
  const passo = (titulo, ...filhos) => mostrar(titulo && el('h1', {}, titulo), ...filhos);
  const voltar = destino => botao('← Voltar', destino, { className: 'discreto' });

  const passoInicio = () => passo(null,
    el('h1', {}, 'Vamos subir?'), el('p', {}, 'O quiz das curiosidades que ficam na cabeça'),
    botao('🎮 Criar jogo', passoModo), botao('📱 Entrar num jogo', passoCodigo));

  const passoModo = () => {
    const modo = (titulo, texto, ir) => el('button', { className: 'modo', onclick: ir }, el('b', {}, titulo), el('small', {}, texto));
    passo('Como vão jogar?',
      modo('📺 Modo TV', 'Este ecrã (PC ou TV) mostra o jogo. Cada jogador usa o telemóvel como comando.', () => { SOM.iniciar(); criarSala('tv'); }),
      modo('🍽️ Modo Mesa', 'Só telemóveis. Este telemóvel cria a sala e também joga.', () => passoBoneco(() => criarSala('mesa', perfil()), passoModo)),
      voltar(passoInicio));
  };

  const passoCodigo = () => {
    const input = el('input', { placeholder: 'CÓDIGO', maxLength: 4, className: 'cod', ariaLabel: 'Código da sala' });
    passo('Entrar na sala', el('p', {}, 'Escreve o código de 4 letras que aparece no ecrã da sala.'),
      el('form', { onsubmit: e => {
        e.preventDefault();
        const code = input.value.trim().toUpperCase();
        if (code.length !== 4) return input.focus();
        passoBoneco(() => entrar(code, perfil()), passoCodigo);
      } }, input, el('button', {}, 'Ligar')),
      voltar(passoInicio));
    input.focus();
  };

  const passoBoneco = (seguir, anterior) => {
    const { form, input } = formBoneco(p, nome, [], n => { nome = n; seguir(); });
    passo('Quem vai subir?', form, voltar(anterior));
    if (!nome) input.focus();
  };

  if (link) passoBoneco(() => entrar(link, perfil()), passoInicio); else passoInicio();
}

inicio();
