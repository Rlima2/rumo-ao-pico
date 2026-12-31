'use strict';
const PREFIXO = 'rumo-ao-pico-';
const guarda = {
  ler(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  por(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem armazenamento */ } }
};
let motor = null, enviarAcao = null, relogios = [], chaveVista = '', faseVista = '', seqVista = 0;
const limpar = () => { relogios.forEach(clearTimeout); relogios = []; };
const mostrar = (...f) => { limpar(); chaveVista = ''; app.replaceChildren(...f.flat(Infinity).filter(Boolean)); };
const botao = (texto, onclick, extra = {}) => el('button', { onclick, ...extra }, texto);

/* ---------- ecrã de jogo: serve a TV, o comando e o modo mesa ---------- */
// vista: 'tv' (só mostra), 'comando' (só joga), 'mesa' (mostra e joga)
function desenhar(s, vista, meu = {}) {
  const eu = s.jogadores.find(j => j.pid === meu.eu);
  const chave = [s.fase, s.seq, meu.cortar?.length, eu?.feito].join();
  document.body.dataset.cenario = s.fase === 'sala' ? 'sala' : PARAGENS[s.paragem]?.[1] || 'pico';
  if (s.fase !== faseVista) { som(s, vista, eu); faseVista = s.fase; }
  if (chave === chaveVista) return s.fase === 'sala' ? atualizarSala(s) : app.querySelector('.plantel')?.replaceWith(plantel(s, meu));
  limpar(); chaveVista = chave;
  // a entrada só se anima num ecrã novo, não quando se responde ou se usa uma ajuda
  const corpo = el('section', { className: 'palco ' + vista + (s.seq !== seqVista ? ' entra' : '') }, CENAS[s.fase](s, vista, meu, eu));
  seqVista = s.seq;
  const tempo = ['pergunta', 'tema', 'sabotagem', 'aposta'].includes(s.fase) && el('div', { className: 'tempo ' + (s.ronda === 'vf' ? 'mare' : '') }, el('i', { style: `animation-duration:${s.dur}ms;animation-delay:${s.resto - s.dur}ms` }));
  app.replaceChildren(...[topo(s, eu), tempo, corpo, plantel(s, meu), eu && vista !== 'tv' && companheiro(s, eu), meu.efeito && s.fase === 'pergunta' && !eu?.feito ? sabotado(meu.efeito) : null].filter(Boolean));
}

// o boneco de quem joga acompanha o telemóvel e reage ao que acontece
function companheiro(s, eu) {
  const um = lista => lista[Math.floor(Math.random() * lista.length)];
  const lugar = [...s.jogadores].sort((a, b) => b.pts - a.pts).findIndex(j => j.pid === eu.pid) + 1;
  const falas = {
    sala: 'Estou dentro! Vamos a isto?',
    paragem: 'Chegámos a uma nova paragem!',
    intro: 'Atenção, que vem aí outra ronda.',
    tema: eu.feito ? 'Voto feito!' : 'Que tema te dá mais jeito?',
    sabotagem: eu.feito ? 'Hehehe…' : 'Quem vamos atrapalhar?',
    aposta: eu.feito ? 'Está apostado!' : 'Quanto arriscamos?',
    pergunta: eu.feito ? 'Já está. Figas!' : um(['Depressa, qual é?', 'Tu consegues!', 'Pensa bem…']),
    resposta: eu.ok ? um(['Boa!', 'Na mouche!', 'Somos os maiores!']) : um(['Ai…', 'Essa escapou.', 'À próxima é nossa!']),
    placar: lugar === 1 ? 'Vamos à frente!' : 'Estamos em ' + lugar + '.º. Ainda dá!',
    fim: classificar(s.jogadores)[0]?.pid === eu.pid ? 'Ganhámos!' : 'Que bela subida!'
  };
  const humor = s.fase === 'resposta' ? (eu.ok ? 'salta' : 'treme') : s.fase === 'fim' ? 'salta' : '';
  const eco = el('div', { className: 'eco ' + humor }, monstro(eu.monstro, eu.acess), el('p', {}, falas[s.fase] || '…'));
  eco.onclick = () => { eco.classList.remove('salta', 'treme'); void eco.offsetWidth; eco.classList.add('salta'); };
  return eco;
}

// na sala só muda o que mudou, para não recomeçar animações nem redesenhar o QR
function atualizarSala(s) {
  app.querySelectorAll('[data-campo]').forEach(b => b.classList.toggle('sel', s[b.dataset.campo] === b.dataset.id));
  const lobby = app.querySelector('.lobby'), pids = s.jogadores.map(j => String(j.pid));
  [...lobby.children].forEach(f => pids.includes(f.dataset.pid) || f.remove());
  const la = [...lobby.children].map(f => f.dataset.pid);
  lobby.append(...s.jogadores.filter(j => !la.includes(String(j.pid))).map(fichaSala));
  const comecar = app.querySelector('.grande');
  if (comecar) comecar.disabled = !s.jogadores.length;
}
function fichaSala(j) {
  const f = el('div', { className: 'ficha salta' }, monstro(j.monstro, j.acess), el('span', {}, j.nome));
  f.dataset.pid = j.pid;
  return f;
}

function som(s, vista, eu) {
  if (vista === 'comando') return;
  if (s.fase === 'resposta') SOM.efeito(!eu || eu.ok ? 'certo' : 'errado');
  else if (s.fase === 'fim') { SOM.efeito('fanfarra'); confetes(); }
  else if (s.fase === 'paragem' || s.fase === 'intro') SOM.efeito('inicio');
  if (s.fase === 'paragem') SOM.musica(false);
  if (s.fase === 'intro' && s.ronda === 'piramide') SOM.musica(true);
}

function topo(s, eu) {
  const nomes = [...PARAGENS.map(p => p[0]), 'Pirâmide'];
  return el('header', {},
    s.fase === 'sala' ? null : el('nav', {}, nomes.map((n, i) => el('span', { className: i === s.paragem ? 'aqui' : i < s.paragem ? 'feito' : '' }, n))),
    eu && s.fase !== 'sala' ? el('b', { className: 'meus' }, eu.pts + ' pts') : null,
    botao(SOM.on ? '🔊' : '🔇', e => { SOM.on = !SOM.on; e.target.textContent = SOM.on ? '🔊' : '🔇'; }, { className: 'mudo', ariaLabel: 'Ligar ou desligar o som' }));
}

function plantel(s, meu) {
  if (['sala', 'fim', 'placar'].includes(s.fase) || s.ronda === 'piramide' && s.fase !== 'intro') return el('div', { className: 'plantel' });
  return el('div', { className: 'plantel' }, s.jogadores.map(j => el('div', { className: ['ficha', j.pid === meu.eu && 'eu', !j.on && 'fora', s.fase === 'resposta' && (j.ok ? 'salta' : 'treme')].filter(Boolean).join(' ') },
    monstro(j.monstro, j.acess), el('span', {}, j.nome), el('small', {}, s.fase === 'pergunta' || s.fase === 'tema' ? (j.feito ? '✔' : '…') : j.pts + (j.ganho ? ` (${j.ganho > 0 ? '+' : ''}${j.ganho})` : '')))));
}

const piramide = s => el('div', { className: 'piramide' }, Array.from({ length: ANDARES + 1 }, (_, i) => ANDARES - i).map(a =>
  el('div', { className: 'andar', style: `width:${100 - a * 11}%` }, el('small', {}, a === ANDARES ? '👑' : a || ''),
    s.jogadores.filter(j => j.andar === a).map(j => el('div', { title: j.nome }, monstro(j.monstro, j.acess), el('span', {}, j.nome))))));

const titulo = (icone, texto, sub) => [el('div', { className: 'icone' }, icone), el('h1', {}, texto), sub && el('p', {}, sub)];
const espera = texto => el('p', { className: 'espera' }, texto);

const CENAS = {
  sala(s, vista, meu) {
    const link = location.href.split('?')[0] + '?sala=' + s.code;
    const opcoes = (campo, lista) => el('div', { className: 'seg' }, Object.entries(lista).map(([id, n]) => {
      const b = botao(n, () => motor.opcao(campo, id), { className: s[campo] === id ? 'sel' : '', disabled: !motor });
      Object.assign(b.dataset, { campo, id });
      return b;
    }));
    let qr = null;
    if (motor && typeof qrcode !== 'undefined') { const q = qrcode(0, 'M'); q.addData(link); q.make(); qr = el('img', { className: 'qr', src: q.createDataURL(5, 8), alt: 'Código QR para entrar na sala' }); }
    return [el('h1', { className: 'logo' }, 'Rumo ao Pico'),
      el('div', { className: 'sala-cols' },
        el('div', {},
          motor ? el('div', { className: 'convite' }, qr, el('div', {}, el('p', {}, 'Lê o QR, abre o link ou escreve o código'), el('div', { className: 'codigo' }, s.code),
            botao('Copiar link', e => navigator.clipboard?.writeText(link).then(() => { e.target.textContent = 'Copiado!'; }), { className: 'pequeno' }))) : espera('Estás dentro! À espera que o jogo comece…'),
          el('div', { className: 'plantel' }),
          el('div', { className: 'lobby' }, s.jogadores.map(fichaSala))),
        el('div', {},
          el('h2', {}, 'Público'), opcoes('publico', PUBLICOS), el('h2', {}, 'Duração'), opcoes('duracao', Object.fromEntries(Object.entries(DURACOES).map(([k, v]) => [k, v[0]]))),
          motor && botao('▶ Começar', () => motor.jogar(), { className: 'grande', disabled: !s.jogadores.length })))];
  },
  paragem: s => titulo(['🏖️', '🌲', '🕯️'][s.paragem], PARAGENS[s.paragem][0], 'Paragem ' + (s.paragem + 1) + ' de ' + PARAGENS.length),
  tema: (s, vista, meu, eu) => [el('h1', {}, 'Escolham o tema'), el('div', { className: 'grelha temas' }, s.temas.map((t, i) =>
    botao(TEMAS[t][1] + ' ' + TEMAS[t][0], () => enviarAcao(s.seq, i), { disabled: !eu || eu.feito })))],
  sabotagem(s, vista, meu, eu) {
    const t = titulo('😈', 'Sabotagem!', 'O tema é ' + TEMAS[s.tema][0] + '. Quem queres atrapalhar?');
    if (!eu || eu.feito) return [t, espera(eu ? 'Ataque preparado…' : 'Escolham no telemóvel!')];
    const armas = [['nevoeiro', '🌫️ Nevoeiro'], ['gelo', '🧊 Gelo'], ['assalto', '🦝 Assalto (200 pts)']];
    let alvo = null;
    const zona = el('div', { className: 'grelha' }, armas.map(([id, n]) => botao(n, () => enviarAcao(s.seq, { alvo, arma: id }), { disabled: true })));
    const alvos = el('div', { className: 'lobby' }, s.jogadores.filter(j => j.pid !== eu.pid).map(j => botao('', null, { className: 'ficha' })));
    [...alvos.children].forEach((b, i) => {
      const j = s.jogadores.filter(x => x.pid !== eu.pid)[i];
      b.replaceChildren(monstro(j.monstro, j.acess), el('span', {}, j.nome));
      b.onclick = () => { alvo = j.pid; [...alvos.children].forEach(x => x.classList.toggle('sel', x === b)); [...zona.children].forEach(x => (x.disabled = false)); };
    });
    return [t, alvos, zona];
  },
  intro: s => [titulo(RONDAS[s.ronda][1], RONDAS[s.ronda][0], RONDAS[s.ronda][2]), s.ronda === 'piramide' ? piramide(s) : null],
  aposta: (s, vista, meu, eu) => [el('h1', {}, '💰 Quanto apostas?'), el('p', {}, 'Pergunta ' + s.n + ' de ' + s.total),
    !eu ? espera('Apostem no telemóvel!') : eu.feito ? espera('Aposta feita!') : el('div', { className: 'grelha' }, [100, 300, 500].map(v => botao(v + ' pts', () => enviarAcao(s.seq, v))))],
  pergunta: (s, vista, meu, eu) => pergunta(s, vista, meu, eu),
  resposta: (s, vista, meu, eu) => pergunta(s, vista, meu, eu),
  placar: s => [el('h1', {}, 'Classificação'), el('ol', { className: 'placar' }, [...s.jogadores].sort((a, b) => b.pts - a.pts).map((j, i) =>
    el('li', { style: `animation-delay:${i * .12}s` }, el('b', {}, i + 1 + '.º'), monstro(j.monstro, j.acess), el('span', {}, j.nome), el('em', {}, j.pts))))],
  fim(s) {
    const c = classificar(s.jogadores);
    return [el('h1', { className: 'logo' }, (c[0]?.nome || '') + ' chegou ao Pico!'),
      el('div', { className: 'podio' }, [1, 0, 2].filter(i => c[i]).map(i => el('div', { className: 'p' + i }, monstro(c[i].monstro, c[i].acess), el('span', {}, c[i].nome), el('b', {}, i + 1 + '.º')))),
      piramide(s), motor && botao('Jogar outra vez', () => motor.jogar(), { className: 'grande' })];
  }
};

function pergunta(s, vista, meu, eu) {
  const r = RONDAS[s.ronda], tipo = r[3], q = s.q, revela = s.fase === 'resposta';
  const joga = eu && !revela && !eu.feito;
  const cab = el('p', { className: 'cab' }, r[1] + ' ' + r[0] + ' · ' + (s.ronda === 'piramide' ? 'pergunta ' + s.n : s.n + '/' + s.total + (s.tema && tipo === 'mc' || s.tema && tipo === 'vf' ? ' · ' + TEMAS[s.tema][0] : '')));
  let texto = el('h2', { className: tipo === 'emo' ? 'enunciado emojis' : 'enunciado' }, q.texto);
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
    opcoes = el('div', { className: 'grelha' }, revela ? q.certa.map((i, n) => el('div', { className: 'op certa' }, n + 1 + '. ' + q.ops[i])) : bs);
  } else {
    opcoes = el('div', { className: 'grelha' }, q.ops.map((o, i) => {
      const certa = revela && i === q.certa, minha = revela && meu.resp?.v === i && !certa;
      const rotulo = el('span', {}, s.ronda === 'letras' && !revela ? o.replace(/[\p{L}\p{N}]/gu, '_') : o);
      if (s.ronda === 'letras' && !revela) revelarLetras(rotulo, o, s);
      return botao(rotulo, () => enviarAcao(s.seq, i), { className: 'op c' + i + (certa ? ' certa' : '') + (minha ? ' falhou' : '') + (meu.resp?.v === i ? ' sel' : ''), disabled: !joga || meu.cortar?.includes(i) });
    }));
  }

  const ajudas = s.ronda === 'piramide' && joga && el('div', { className: 'seg' },
    botao('🔦 50/50 (' + eu.ajudas.lanterna + ')', () => enviarAcao(s.seq, 'lanterna'), { disabled: !eu.ajudas.lanterna || meu.cortar.length > 0 }),
    botao('🪢 Corda: sobe 2 (' + eu.ajudas.corda + ')', e => { e.target.disabled = true; enviarAcao(s.seq, 'corda'); }, { disabled: !eu.ajudas.corda }));
  const depois = revela && el('aside', {},
    eu ? el('strong', {}, eu.ok ? (eu.ganho ? '+' + eu.ganho + ' pts!' : 'Certo!') : eu.ganho ? eu.ganho + ' pts' : 'Desta vez não.') : null,
    q.sabia && el('p', {}, el('b', {}, 'Sabias que… '), q.sabia));
  return [cab, texto, ajudas, opcoes, eu && eu.feito && !revela ? espera('Resposta enviada!') : null, depois, s.ronda === 'piramide' && vista !== 'comando' ? piramide(s) : null];
}

function revelarLetras(alvo, texto, s) {
  const chars = [...texto], posicoes = baralhar(chars.map((_, i) => i).filter(i => /[\p{L}\p{N}]/u.test(chars[i])));
  const escondido = chars.map(c => (/[\p{L}\p{N}]/u.test(c) ? '_' : c));
  posicoes.forEach((p, n) => relogios.push(setTimeout(() => { escondido[p] = chars[p]; alvo.textContent = escondido.join(''); }, Math.max(0, (n + 1) / posicoes.length * s.dur * .75 - (s.dur - s.resto)))));
}

function sabotado(efeito) {
  let toques = efeito === 'gelo' ? 10 : 8;
  const n = el('b', {}, toques);
  const d = el('button', { className: 'efeito ' + efeito }, el('span', {}, efeito === 'gelo' ? '🧊 Congelaram-te! Parte o gelo.' : '🌫️ Nevoeiro! Toca para o afastar.'), n);
  d.onclick = () => { n.textContent = --toques; d.style.opacity = .4 + toques / 16; if (!toques) d.remove(); };
  return d;
}

/* ---------- ligação ---------- */
function criarSala(modo, perfil, tentativa = 0) {
  const code = Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 24)]).join('');
  mostrar(el('h2', {}, 'A criar a sala…'));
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
  mostrar(el('h2', {}, 'A ligar à sala ' + code + '…'));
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

function falha(texto, repetir) { mostrar(el('h2', {}, texto), repetir && botao('Tentar de novo', repetir), botao('Início', inicio)); }

function inicio() {
  if (typeof Peer === 'undefined') return mostrar(el('h2', {}, 'Não foi possível carregar o jogo. Verifica a internet e recarrega a página.'));
  document.body.dataset.cenario = 'sala';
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
  const passo = (titulo, ...filhos) => mostrar(el('section', { className: 'palco entra inicio' },
    el('div', { className: 'cartao' }, titulo && el('h2', {}, titulo), ...filhos)));
  const voltar = destino => botao('← Voltar', destino, { className: 'discreto' });

  const passoInicio = () => passo(null,
    el('div', { className: 'bando' }, [0, 1, 2, 3, 6].map((i, n) => monstro(i, [4, 2, 0, 3, 1][n]))),
    el('h1', { className: 'logo' }, 'Rumo ao Pico'), el('p', {}, 'O quiz das curiosidades que ficam na cabeça'),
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
    const previa = el('div', { className: 'previa salta' });
    const input = el('input', { placeholder: 'O teu nome', maxLength: 12, value: nome, ariaLabel: 'O teu nome' });
    const galeria = (chave, n, desenho, rotulo) => {
      const g = el('div', { className: 'galeria g-' + chave }, Array.from({ length: n }, (_, i) =>
        botao('', () => { p[chave] = i; pintar(); }, { type: 'button', ariaLabel: rotulo(i) })));
      g.pintar = () => [...g.children].forEach((b, i) => { b.replaceChildren(desenho(i)); b.className = p[chave] === i ? 'sel' : ''; });
      return g;
    };
    const monstros = galeria('monstro', CORES.length, i => monstro(i), i => 'Monstro ' + (i + 1));
    const acessorios = galeria('acess', ACESSORIOS.length, i => monstro(p.monstro, i), i => ACESSORIOS[i][0]);
    const pintar = () => { monstros.pintar(); acessorios.pintar(); previa.replaceChildren(monstro(p.monstro, p.acess)); };
    pintar();
    passo(null, el('form', { onsubmit: e => {
      e.preventDefault();
      nome = input.value.trim();
      if (!nome) return input.focus();
      seguir();
    } }, previa, input, el('h3', {}, 'Boneco'), monstros, el('h3', {}, 'Acessório'), acessorios, el('button', { className: 'pronto' }, 'Pronto!')),
      voltar(anterior));
    if (!nome) input.focus();
  };

  if (link) passoBoneco(() => entrar(link, perfil()), passoInicio); else passoInicio();
}

inicio();
