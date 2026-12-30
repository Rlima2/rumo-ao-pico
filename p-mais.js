// Segundo lote. Parte das perguntas foi adaptada e traduzida de OpenTriviaQA
// (https://github.com/uberspot/OpenTriviaQA). Este ficheiro é partilhado sob CC BY-SA 4.0.
// Mesmo formato de p-escolha.js: tema|k|pergunta|certa|errada|errada|errada|sabias que
const MAIS = `
NAT|1|Quanto tempo dura a gravidez de uma elefanta?|Cerca de 22 meses|Cerca de 9 meses|Cerca de 12 meses|Cerca de 3 anos|É a gestação mais longa entre os mamíferos.
NAT|1|Que animal é o parente vivo mais próximo da girafa?|Ocapi|Zebra|Lama|Antílope|O ocapi tem pernas às riscas e vive nas florestas do Congo.
NAT|1|Qual é o maior roedor do mundo?|Capivara|Castor|Porco-espinho|Marmota|Pode pesar tanto como um adulto.
NAT|1|De que se alimenta quase exclusivamente o coala?|Folhas de eucalipto|Bambu|Frutos|Insetos|As folhas são pobres em energia, daí dormir tanto.
NAT|1|Que animal é o "Boto" da Amazónia?|Um golfinho de rio|Um peixe-gato|Uma lontra|Um jacaré|Alguns adultos ficam cor-de-rosa.
NAT|1|Como se chama a cria de um leão com uma tigresa?|Ligre|Tigreão|Leopardo|Puma|Os ligres podem ficar maiores do que os pais.
NAT|0|Qual é o maior peixe do mundo?|Tubarão-baleia|Tubarão-branco|Manta|Peixe-lua|Apesar do tamanho, filtra plâncton.
NAT|1|Que barulho fazem algumas baratas de Madagáscar quando ameaçadas?|Assobiam ou sibilam|Ladram|Zumbem como abelhas|Estalam os dedos|O som vem do ar expulso pelos orifícios respiratórios.
NAT|1|Quantos dedos tem uma avestruz em cada pata?|Dois|Três|Quatro|Cinco|É caso único entre as aves.
NAT|0|Que animal brilha com cores sob luz ultravioleta?|Escorpião|Aranha-doméstica|Minhoca|Caracol|A casca tem substâncias fluorescentes.
NAT|1|Qual destas aves é o símbolo da Nova Zelândia e não voa?|Kiwi|Tucano|Emu|Dodó|O ovo é enorme em relação ao corpo da fêmea.
NAT|0|Onde vivia o dodó, extinto no século XVII?|Ilha Maurícia|Madagáscar|Galápagos|Nova Zelândia|Não tinha medo de pessoas, o que lhe saiu caro.
NAT|1|Que animal é o dik-dik?|Um pequeno antílope|Um grilo|Um roedor|Um gato selvagem|O nome imita o seu grito de alarme.
NAT|1|Que ave põe os ovos no ninho de outras?|Cuco|Coruja|Cegonha|Pisco|A cria do cuco empurra os outros ovos para fora.
NAT|0|Que ave faz a maior migração conhecida?|Andorinha-do-mar-ártica|Cegonha-branca|Flamingo|Pombo|Vai do Ártico à Antártida e volta todos os anos.
NAT|1|Como se chama o ramo da biologia que estuda os répteis e anfíbios?|Herpetologia|Entomologia|Ornitologia|Ictiologia|"Herpeton" em grego quer dizer animal que rasteja.
NAT|1|Que ciência estuda os ovos das aves?|Oologia|Ovnilogia|Enologia|Orologia|Colecionar ovos selvagens é hoje proibido em muitos países.
NAT|1|Qual é o maior lagarto do mundo?|Dragão-de-komodo|Iguana|Camaleão|Osga-gigante|Consegue engolir presas enormes de uma vez.
NAT|1|Que animal muda a cor da pele graças a cristais microscópicos?|Camaleão|Sapo|Cobra|Salamandra|Ao esticar a pele, os cristais refletem outras cores.
NAT|1|Quantas câmaras tem o coração de uma ave?|Quatro|Duas|Três|Uma|Como o dos mamíferos.
NAT|0|Que mamífero tem veneno num esporão nas patas traseiras?|Ornitorrinco macho|Morcego|Ouriço|Toupeira|A dor pode durar semanas.
NAT|1|Como se orientam os golfinhos em águas turvas?|Por ecos de sons|Pelo cheiro|Pela temperatura|Pelo sabor|Chama-se ecolocalização.
NAT|1|Que inseto consegue levantar muitas vezes o próprio peso?|Formiga|Borboleta|Mosca|Libélula|Os músculos pequenos são proporcionalmente muito fortes.
NAT|1|Qual é o animal terrestre mais pesado?|Elefante-africano|Rinoceronte|Hipopótamo|Girafa|Um macho pode passar as 6 toneladas.
NAT|0|Que animal é responsável por muitas mortes humanas todos os anos?|Mosquito|Tubarão|Lobo|Urso|Transmite doenças como a malária.
NAT|1|Que animal sua um líquido avermelhado que o protege do sol?|Hipopótamo|Elefante|Porco|Camelo|Não é sangue, apesar do aspeto.
NAT|0|Que árvore é a mais alta do mundo?|Sequoia-vermelha|Embondeiro|Eucalipto-comum|Cedro|Há exemplares com mais de 110 metros.
NAT|1|Que árvore guarda água no tronco enorme?|Embondeiro|Salgueiro|Cipreste|Bétula|Alguns têm mais de mil anos.
NAT|1|Qual é a flor que segue o Sol enquanto é jovem?|Girassol|Rosa|Tulipa|Orquídea|Em adulta, fica virada a nascente.
NAT|0|Qual é a maior flor individual do mundo?|Rafflesia|Girassol-gigante|Lótus|Magnólia|Cheira a carne podre para atrair moscas.
NAT|1|Como se reproduzem os fungos, na maior parte das vezes?|Por esporos|Por sementes|Por ovos|Por flores|Os fungos estão mais perto dos animais do que das plantas.
NAT|1|Que pedra é resina de árvore fossilizada?|Âmbar|Quartzo|Jade|Obsidiana|Às vezes guarda insetos com milhões de anos.
CIE|1|Qual é a maior lua do Sistema Solar?|Ganimedes|Titã|A nossa Lua|Europa|É maior do que o planeta Mercúrio.
CIE|1|Como se chamam as duas luas de Marte?|Fobos e Deimos|Io e Europa|Titã e Reia|Ariel e Oberon|Os nomes significam medo e terror.
CIE|0|Quantos anos demora Úrano a dar uma volta ao Sol?|Cerca de 84|Cerca de 12|Cerca de 29|Cerca de 165|Desde a sua descoberta só completou pouco mais de duas.
CIE|1|De quantos em quantos anos, aproximadamente, nos visita o cometa Halley?|76|10|200|1000|A próxima passagem é esperada por volta de 2061.
CIE|1|Como se chamava o módulo de comando da Apollo 11?|Columbia|Eagle|Challenger|Endeavour|O módulo que aterrou era o Eagle.
CIE|0|Como se chama a maior falha nos anéis de Saturno?|Divisão de Cassini|Vala de Galileu|Anel de Newton|Fenda de Kepler|Foi observada no século XVII.
CIE|1|Que tipo de sangue é chamado "recetor universal"?|AB positivo|O negativo|A positivo|B negativo|O dador universal é o O negativo.
CIE|1|Que vitamina falta a quem tem raquitismo?|Vitamina D|Vitamina C|Vitamina A|Vitamina K|O corpo produz-a com a ajuda do sol.
CIE|0|Que doença afligia os marinheiros por falta de vitamina C?|Escorbuto|Beribéri|Pelagra|Gota|Os citrinos resolveram o problema.
CIE|1|Como se chamam os primeiros dentes das crianças?|Dentes de leite ou decíduos|Sisos|Molares|Caninos definitivos|São vinte ao todo.
CIE|0|Que órgão pode voltar a crescer depois de parte ser removida?|Fígado|Coração|Rim|Pulmão|É por isso possível doar parte dele em vida.
CIE|1|Qual é o maior órgão dentro do corpo humano?|Fígado|Estômago|Coração|Baço|A pele é maior, mas está por fora.
CIE|0|Que parte do olho transforma a luz em sinais elétricos?|Retina|Íris|Córnea|Cristalino|O cérebro recebe a imagem invertida e endireita-a.
CIE|1|Que nome tem o médico especialista dos rins?|Nefrologista|Neurologista|Pneumologista|Dermatologista|"Nephros" é rim em grego.
CIE|1|Qual é o símbolo químico do cobre?|Cu|Co|Cr|C|Vem do latim "cuprum", ligado à ilha de Chipre.
CIE|0|O que define o número atómico de um elemento?|O número de protões|O número de neutrões|O peso do átomo|A sua cor|Muda um protão e muda o elemento.
CIE|0|O que produziu o CERN, pela primeira vez, em 1995-1996?|Átomos de antimatéria|Um buraco negro|Um elemento sem protões|Luz sólida|Eram átomos de anti-hidrogénio.
CIE|0|Quem deu nome à genética, em 1905?|William Bateson|Gregor Mendel|Charles Darwin|Louis Pasteur|Mendel tinha feito as experiências décadas antes.
CIE|0|Como se chama o processo de copiar ADN para ARN?|Transcrição|Tradução|Mitose|Osmose|Depois o ARN é "traduzido" em proteínas.
CIE|1|Quantos pares de cromossomas tem, em regra, uma pessoa?|23|12|46|32|Alguns animais têm muito mais do que nós.
CIE|1|Qual é a probabilidade de sair "cara" três vezes seguidas?|1 em 8|1 em 3|1 em 6|1 em 2|Cada lançamento não se lembra do anterior.
CIE|0|Que matemático criou a teoria dos grupos e morreu num duelo aos 20 anos?|Évariste Galois|Gauss|Euler|Cantor|Escreveu as suas ideias à pressa na véspera.
CIE|0|O que quer dizer "física", na origem grega?|Natureza|Força|Matéria|Terra|A palavra era "phýsis".
CIE|0|Que instrumento de cálculo com contas ainda se usa na Ásia?|Ábaco|Sextante|Astrolábio|Régua de cálculo|Um utilizador treinado rivaliza com uma calculadora em somas.
CIE|1|Que forma têm as antenas que concentram sinais num só ponto?|Parabólica|Triangular|Cúbica|Espiral quadrada|A mesma forma é usada em microfones de longo alcance.
CIE|0|Em que ano foi enviado o primeiro e-mail em rede?|1971|1958|1985|1991|Ray Tomlinson escolheu o símbolo @.
CIE|0|Qual foi o primeiro navegador gráfico a popularizar a Web?|Mosaic|Chrome|Firefox|Safari|Surgiu em 1993.
CIE|1|O que significa "PC"?|Computador pessoal|Processador central|Placa de circuitos|Programa de controlo|A IBM popularizou o termo em 1981.
CIE|0|Que país usa o domínio .ie?|Irlanda|Islândia|Índia|Israel|A Islândia usa .is.
CIE|1|De que é feito o corante vermelho carmim?|De um inseto|De uma pedra|De uma alga|De ferrugem|A cochonilha ainda é usada em alimentos.
CIE|0|Que aldeia deu nome a quatro elementos químicos?|Ytterby, na Suécia|Delos, na Grécia|Davos, na Suíça|Essen, na Alemanha|Ítrio, itérbio, térbio e érbio.
CIE|1|O que é o sal de cozinha, quimicamente?|Cloreto de sódio|Carbonato de cálcio|Sulfato de ferro|Nitrato de potássio|Já serviu como forma de pagamento e deu origem a "salário".
CIE|1|A que se deve o cheiro depois da chuva?|A substâncias de bactérias do solo|Ao ozono apenas|Ao sal das nuvens|À água evaporada|O cheiro chama-se "petrichor".
CIE|0|Que cor de estrela é, em geral, a mais quente?|Azul|Vermelha|Amarela|Laranja|Ao contrário das torneiras.
CIE|1|O que é um eclipse solar?|A Lua passa à frente do Sol|A Terra passa à frente do Sol|O Sol apaga-se|A Lua entra na sombra da Terra|Por coincidência, Lua e Sol parecem ter o mesmo tamanho.
HIS|1|Em que ano ardeu o Grande Incêndio de Londres?|1666|1566|1766|1866|Começou numa padaria.
HIS|1|O que foi o Dia D, em 1944?|O desembarque na Normandia|A queda de Berlim|O ataque a Pearl Harbor|O fim da guerra|Foi a 6 de junho.
HIS|0|Que filósofo foi professor de Alexandre, o Grande?|Aristóteles|Platão|Sócrates|Pitágoras|Aristóteles, por sua vez, foi aluno de Platão.
HIS|0|Em que país nasceu a cirurgia plástica de reconstrução do nariz?|Índia|Suíça|Brasil|Estados Unidos|Há descrições com mais de 2000 anos.
HIS|0|Que civilização usava cordas com nós para registar informação?|Incas|Maias|Egípcios|Fenícios|Chamam-se quipos.
HIS|0|Que povo inventou o conceito de zero como número, com regras?|Indianos|Romanos|Gregos|Vikings|Os números romanos não têm zero.
HIS|1|Como se chamava a escrita do antigo Egito?|Hieróglifos|Runas|Cuneiforme|Ideogramas|A Pedra de Roseta ajudou a decifrá-la.
HIS|0|Quem decifrou os hieróglifos?|Champollion|Howard Carter|Darwin|Schliemann|Aprendeu muitas línguas ainda em jovem.
HIS|1|Quem descobriu o túmulo de Tutankhamon?|Howard Carter|Indiana Jones|Champollion|Lawrence da Arábia|Foi em 1922.
HIS|0|Que romano deu nome ao mês de julho?|Júlio César|Augusto|Nero|Trajano|Agosto homenageia Augusto.
HIS|1|Em que país começaram os Jogos Olímpicos modernos, em 1896?|Grécia|França|Inglaterra|Itália|Participaram apenas homens.
HIS|0|Que rainha portuguesa ficou ligada à lenda das rosas?|Santa Isabel|D. Maria I|D. Leonor|D. Amélia|"São rosas, Senhor."
HIS|0|Que rei português é conhecido como "o Lavrador"?|D. Dinis|D. Afonso Henriques|D. Pedro I|D. João II|Também era poeta.
HIS|1|Quem foi o primeiro rei de Portugal?|D. Afonso Henriques|D. Sancho I|D. Dinis|D. Manuel I|Reinou mais de quarenta anos.
HIS|0|Em que ano foi implantada a República em Portugal?|1910|1820|1926|1891|A 5 de outubro.
HIS|0|Que padeira lendária é associada a Aljubarrota?|Brites de Almeida|Maria da Fonte|Deu-la-deu Martins|Inês de Castro|Conta a lenda que usou a pá do forno.
HIS|1|Que navio afundou na viagem inaugural em 1912?|Titanic|Lusitania|Bismarck|Santa Maria|Levava botes para pouco mais de metade das pessoas a bordo.
HIS|0|Quem fez o primeiro voo sem escalas a solo sobre o Atlântico?|Charles Lindbergh|Santos Dumont|Sacadura Cabral|Amelia Earhart|Demorou cerca de 33 horas, em 1927.
HIS|0|Quem fez a primeira travessia aérea do Atlântico Sul, em 1922?|Sacadura Cabral e Gago Coutinho|Os irmãos Wright|Lindbergh e Earhart|Blériot e Santos Dumont|Gago Coutinho usou um sextante adaptado.
HIS|1|Quem foram os irmãos pioneiros do avião a motor?|Wright|Lumière|Montgolfier|Grimm|O primeiro voo durou 12 segundos.
HIS|1|Os irmãos Montgolfier ficaram famosos por inventar o quê?|O balão de ar quente|O cinema|O submarino|A bicicleta|Os primeiros passageiros foram um carneiro, um pato e um galo.
HIS|1|Que invenção é atribuída a Gutenberg na Europa?|A imprensa de tipos móveis|O papel|A bússola|A pólvora|Na China já havia tipos móveis séculos antes.
HIS|0|Em que país foi inventado o papel?|China|Egito|Grécia|Índia|O papiro egípcio não é bem papel.
HIS|0|Quem descobriu a penicilina?|Alexander Fleming|Louis Pasteur|Robert Koch|Edward Jenner|Um bolor contaminou uma das suas culturas.
HIS|0|Quem criou a primeira vacina, contra a varíola?|Edward Jenner|Fleming|Pasteur|Marie Curie|A palavra "vacina" vem de vaca.
GEO|1|Que país tem um cato e uma águia na bandeira?|México|Peru|Chile|Argentina|Representa uma lenda asteca.
GEO|1|Que país tem uma folha na bandeira?|Canadá|Suíça|Japão|Noruega|É uma folha de ácer.
GEO|1|Qual é a capital do Japão?|Tóquio|Quioto|Osaka|Pequim|Quioto foi capital durante mais de mil anos.
GEO|0|Qual é a capital da Turquia?|Ancara|Istambul|Esmirna|Antália|Tornou-se capital em 1923.
GEO|0|Qual é a capital de Marrocos?|Rabat|Casablanca|Marraquexe|Fez|Casablanca é a maior cidade.
GEO|1|Em que país fica a Grande Barreira de Coral?|Austrália|Indonésia|Brasil|México|É visível do espaço.
GEO|1|Que rio atravessa o Egito?|Nilo|Níger|Congo|Eufrates|Quase toda a população vive perto dele.
GEO|1|Qual é o maior país da América do Sul?|Brasil|Argentina|Peru|Colômbia|Faz fronteira com quase todos os vizinhos.
GEO|0|Que dois países sul-americanos não fazem fronteira com o Brasil?|Chile e Equador|Peru e Bolívia|Uruguai e Paraguai|Colômbia e Venezuela|Todos os outros fazem.
GEO|1|Qual é a maior ilha do mundo?|Gronelândia|Madagáscar|Bornéu|Grã-Bretanha|O nome significa "terra verde".
GEO|0|Que país tem mais habitantes em África?|Nigéria|Egito|África do Sul|Etiópia|Tem centenas de línguas.
GEO|1|Em que cidade fica o Coliseu?|Roma|Atenas|Milão|Nápoles|Podia receber cerca de 50 mil pessoas.
GEO|1|Em que país fica Petra, a cidade talhada na rocha?|Jordânia|Egito|Líbano|Irão|Foi capital dos nabateus.
GEO|1|Em que país fica Angkor Wat?|Camboja|Tailândia|Vietname|Laos|Está desenhado na bandeira do país.
GEO|0|Que cadeia montanhosa é a mais longa em terra firme?|Andes|Himalaias|Alpes|Montanhas Rochosas|Tem cerca de 7000 km.
GEO|1|Qual é o país conhecido como a terra do sol nascente?|Japão|China|Coreia|Tailândia|O próprio nome "Nihon" tem esse sentido.
GEO|0|Que país europeu tem um lema não oficial "um por todos, todos por um"?|Suíça|França|Bélgica|Áustria|A frase ficou famosa com os Mosqueteiros.
GEO|0|Qual é a flor nacional associada a Espanha?|Cravo|Tulipa|Lírio|Rosa|Na Holanda é a tulipa.
GEO|1|Que país é famoso pelos fiordes?|Noruega|Holanda|Grécia|Polónia|Foram escavados por glaciares.
GEO|0|Como se chama a cordilheira mais alta da Jamaica, famosa pelo café?|Montanhas Azuis|Montanhas Verdes|Serra do Rum|Montes Reggae|O café de lá é dos mais caros do mundo.
GEO|1|Que cidade italiana é construída sobre a água?|Veneza|Florença|Turim|Bolonha|Tem mais de 400 pontes.
GEO|0|Qual é o ponto mais profundo dos oceanos?|Fossa das Marianas|Fossa de Porto Rico|Mar Morto|Fossa de Java|O Evereste caberia lá dentro.
GEO|1|Qual é o maior arquipélago português no Atlântico, em número de ilhas?|Açores|Madeira|Berlengas|Farilhões|São nove ilhas.
GEO|0|Onde fica o ponto mais alto de Portugal?|Na ilha do Pico|Na Serra da Estrela|Na Madeira|No Gerês|A montanha do Pico tem 2351 metros.
ART|0|Em que peça de Shakespeare aparece o vilão Iago?|Otelo|Hamlet|Macbeth|Rei Lear|Iago tem mais falas do que o próprio Otelo.
ART|0|Em que peça se diz "Ser ou não ser"?|Hamlet|Romeu e Julieta|Macbeth|A Tempestade|É dito por um príncipe da Dinamarca.
ART|1|Em que cidade se passa "Romeu e Julieta"?|Verona|Veneza|Roma|Florença|Há lá uma varanda muito visitada.
ART|1|Quem escreveu "Alice no País das Maravilhas"?|Lewis Carroll|Roald Dahl|J. M. Barrie|Mark Twain|O autor era professor de matemática.
ART|1|Quem criou o Peter Pan?|J. M. Barrie|Walt Disney|Lewis Carroll|Kipling|Os direitos foram doados a um hospital infantil.
ART|0|Quem escreveu "Orgulho e Preconceito"?|Jane Austen|Emily Brontë|Virginia Woolf|Mary Shelley|Foi publicado sem o nome da autora.
ART|0|Quem escreveu "Frankenstein"?|Mary Shelley|Bram Stoker|Edgar Allan Poe|H. G. Wells|Começou-o aos 18 anos; Frankenstein é o cientista.
ART|1|Que autor imaginou uma viagem de 20 mil léguas submarinas?|Júlio Verne|H. G. Wells|Melville|Stevenson|A distância é percorrida debaixo de água, não em profundidade.
ART|0|Que poema épico conta o regresso de Ulisses?|Odisseia|Ilíada|Eneida|Os Lusíadas|A viagem dura dez anos.
ART|1|Que estilo de arte usa pequenos pedaços de pedra ou vidro?|Mosaico|Aguarela|Fresco|Gravura|A calçada portuguesa é uma prima próxima.
ART|0|Quem pintou o teto da Capela Sistina?|Miguel Ângelo|Rafael|Leonardo|Botticelli|Queixava-se de ser escultor, não pintor.
ART|0|Qual é a arte japonesa de dobrar papel?|Origami|Ikebana|Bonsai|Haiku|Diz a tradição que mil grous concedem um desejo.
ART|0|Que poema japonês tem, tradicionalmente, três versos curtos?|Haiku|Soneto|Ode|Fado|Segue o esquema 5-7-5 sons.
ECR|1|Como se chama o cão amigo do Mickey que anda em duas patas?|Pateta|Pluto|Bolt|Snoopy|O Pluto, também cão, anda em quatro.
ECR|1|Que filme tem a frase "Para o infinito e mais além"?|Toy Story|Wall-E|Planetas|Guardiões da Galáxia|É o lema do Buzz Lightyear.
ECR|1|Que ogre verde vive num pântano?|Shrek|Hulk|Grinch|Sully|A voz original do Burro é de Eddie Murphy.
ECR|0|Que banda lançou a canção "Hey Jude"?|The Beatles|The Doors|Queen|ABBA|Dura mais de sete minutos, invulgar para um single na altura.
ECR|0|Que grupo sueco venceu a Eurovisão com "Waterloo"?|ABBA|Roxette|Europe|Ace of Base|Foi em 1974.
ECR|0|Que canção de Zeca Afonso serviu de senha na Revolução de 1974?|Grândola, Vila Morena|Os Vampiros|Venham Mais Cinco|Traz Outro Amigo Também|"E Depois do Adeus" foi o primeiro sinal; "Grândola" o segundo.
ECR|0|Quem venceu a Eurovisão de 2017 por Portugal?|Salvador Sobral|Luísa Sobral|Conan Osíris|Maro|A canção "Amar pelos Dois" foi escrita pela irmã.
ECR|0|Que fadista foi conhecida como a Rainha do Fado?|Amália Rodrigues|Mariza|Ana Moura|Carminho|Está sepultada no Panteão Nacional.
ECR|1|Quantas teclas tem um piano moderno normal?|88|64|100|76|São 52 brancas e 36 pretas.
ECR|0|Como se chamam os irmãos que fizeram as primeiras sessões de cinema?|Lumière|Wright|Warner|Marx|Diz-se que o público se assustou com um comboio.
ECR|0|Quem realizou o filme mais antigo de Portugal a chegar até nós?|Aurélio da Paz dos Reis|Manoel de Oliveira|António Silva|Leitão de Barros|Filmou em 1896 a saída de operárias de uma fábrica.
DES|0|Que cores são as oficiais do torneio de Wimbledon?|Roxo e verde|Azul e amarelo|Vermelho e branco|Preto e dourado|Os jogadores têm de vestir branco.
DES|1|Como se chama quem pratica karaté?|Karateca|Judoca|Samurai|Ninja|O karaté nasceu em Okinawa.
DES|0|Em que desporto se disputa a Taça Davis?|Ténis|Golfe|Vela|Críquete|É uma competição por países.
DES|1|Em que desporto se faz um "hole in one"?|Golfe|Bilhar|Basquetebol|Bowling|A tradição manda o sortudo pagar uma rodada.
DES|0|Que desporto criou James Naismith?|Basquetebol|Voleibol|Andebol|Râguebi|Criou-o para ocupar alunos no inverno.
DES|1|Quantos jogadores tem uma equipa de voleibol em campo?|6|5|7|11|A bola pode ser tocada três vezes antes de passar.
DES|0|Que ciclista português tem o nome ligado a grandes feitos no Tour nos anos 60 e 70?|Joaquim Agostinho|Rui Costa|Marco Chagas|João Almeida|Subiu ao pódio do Tour duas vezes.
DES|0|Que atleta portuguesa ganhou o ouro na maratona em Seul 1988?|Rosa Mota|Fernanda Ribeiro|Aurora Cunha|Patrícia Mamona|Fernanda Ribeiro venceu os 10 000 m em Atlanta.
DES|0|Quem foi o primeiro campeão olímpico português?|Carlos Lopes|Rosa Mota|Eusébio|Nelson Évora|Ganhou a maratona em 1984, aos 37 anos.
DES|1|Que futebolista era conhecido como o "Pantera Negra"?|Eusébio|Figo|Pelé|Rui Costa|Marcou nove golos no Mundial de 1966.
DES|1|Em que país nasceu o judo?|Japão|China|Coreia|Brasil|O nome quer dizer "caminho suave".
COM|1|Como se chamam as folhas de alga usadas no sushi?|Nori|Wasabi|Tofu|Miso|A alga é seca em folhas finas como papel.
COM|0|De que país é originário o croissant, na sua forma antepassada?|Áustria|França|Suíça|Bélgica|O "kipferl" vienense inspirou a versão francesa.
COM|1|De que é feito o tofu?|Soja|Leite de vaca|Arroz|Grão-de-bico|Faz-se como um queijo, coalhando o leite de soja.
COM|1|Qual é o ingrediente principal do húmus?|Grão-de-bico|Lentilha|Feijão-branco|Ervilha|"Húmus" é a palavra árabe para grão.
COM|0|Que fruto cheira tão mal que é proibido em alguns transportes da Ásia?|Durião|Lichia|Papaia|Pitaia|Há quem o adore e quem não o suporte.
COM|1|De que planta se obtém o açúcar, além da beterraba?|Cana-de-açúcar|Bambu|Milho-painço|Agave apenas|Portugal espalhou a cultura na Madeira e no Brasil.
COM|0|Que legado gastronómico os portugueses deixaram no Japão?|A tempura|O sushi|O ramen|O miso|A técnica de fritar chegou no século XVI.
COM|1|Qual é o doce de Belém mais famoso?|Pastel de nata|Travesseiro|Ovos moles|Queijada|A receita original é guardada em segredo.
COM|0|De que cidade são famosos os ovos moles?|Aveiro|Évora|Braga|Sintra|Começaram nos conventos.
COM|0|Porque há tantos doces conventuais com gemas?|Sobravam gemas depois de usar as claras|As galinhas só davam gemas|Era proibido comer claras|O açúcar era de borla|As claras serviam para engomar e clarificar vinhos.
COM|1|Que especiaria vem da casca de uma árvore?|Canela|Cravinho|Noz-moscada|Pimenta|Foi um dos motores das viagens marítimas.
COM|0|Que especiaria é o botão seco de uma flor?|Cravinho|Canela|Gengibre|Cominho|A forma parece um prego, daí o nome "cravo".
COM|1|De que país vem originalmente a batata?|Peru e Andes|Irlanda|Alemanha|China|Há milhares de variedades andinas.
COM|0|De que continente é originário o tomate?|América|Europa|Ásia|África|A cozinha italiana viveu séculos sem ele.
NAT|1|Que animal tem a língua quase tão comprida como o corpo, ou mais?|Camaleão|Sapo|Lagartixa|Cobra|A ponta funciona como uma ventosa pegajosa.
NAT|1|Que ave consegue rodar a cabeça cerca de 270 graus?|Coruja|Águia|Papagaio|Pelicano|Os vasos sanguíneos têm adaptações para não serem esmagados.
NAT|0|Que animal tem o maior olho do reino animal?|Lula-colossal|Baleia-azul|Elefante|Avestruz|Os olhos podem ter o tamanho de uma bola de futebol.
NAT|1|Qual é a ave com a maior envergadura de asas?|Albatroz|Águia-real|Condor|Cegonha|Alguns passam os 3 metros.
NAT|1|Que ave é o animal mais rápido a mergulhar?|Falcão-peregrino|Águia|Gaivota|Andorinha|Ultrapassa os 300 km/h.
NAT|1|Que ave põe o maior ovo?|Avestruz|Pinguim|Cisne|Condor|Um ovo equivale a umas duas dúzias de ovos de galinha.
NAT|1|Que mamífero marinho usa pedras para abrir conchas?|Lontra-marinha|Foca|Morsa|Golfinho|Guarda a pedra preferida numa bolsa de pele.
NAT|0|Que animal marinho muda de forma e imita outros animais?|Polvo-mímico|Caranguejo-eremita|Estrela-do-mar|Raia|Imita peixes-leão e cobras-do-mar.
NAT|1|Que animal fabrica a própria casa com seda?|Aranha|Formiga|Escaravelho|Caracol|Alguns fios são muito resistentes para o seu peso.
NAT|1|Quantas pernas tem um inseto adulto?|Seis|Oito|Dez|Quatro|As aranhas têm oito e não são insetos.
NAT|1|Que inseto produz luz no escuro?|Pirilampo|Grilo|Joaninha|Cigarra|Cada espécie pisca com o seu próprio código.
NAT|1|Como se chama a transformação de lagarta em borboleta?|Metamorfose|Fotossíntese|Hibernação|Polinização|Dentro do casulo o corpo é quase todo reconstruído.
NAT|1|Que animal hiberna e pode passar meses sem comer?|Urso|Lobo|Veado|Raposa|Vive das reservas de gordura.
NAT|0|Que animal consegue baixar a temperatura do corpo abaixo de zero?|Esquilo-terrestre do Ártico|Pinguim|Foca|Lobo-árctico|Os fluidos não chegam a congelar.
NAT|1|Que animal dorme com um lado do cérebro de cada vez?|Golfinho|Cão|Cavalo|Coelho|Assim continua a vir à superfície respirar.
NAT|1|Qual é o mamífero mais pequeno em peso entre estes?|Morcego-nariz-de-porco|Rato|Toupeira|Esquilo|Pesa cerca de 2 gramas.
NAT|1|Que animal usa as orelhas enormes para libertar calor?|Elefante-africano|Coelho-anão|Hipopótamo|Rinoceronte|O sangue arrefece ao passar nas orelhas.
NAT|0|Que árvore dá a cortiça?|Sobreiro|Azinheira|Carvalho-roble|Pinheiro-manso|Portugal é o maior produtor mundial.
NAT|1|De quantos em quantos anos, no mínimo, se tira a cortiça de um sobreiro?|9|1|3|25|Os números pintados no tronco marcam o ano da tiragem.
CIE|1|Qual é o planeta conhecido como planeta vermelho?|Marte|Vénus|Júpiter|Mercúrio|A cor vem do ferro oxidado, a ferrugem.
CIE|1|Quantos planetas tem o Sistema Solar?|8|7|9|10|Plutão passou a planeta anão em 2006.
CIE|0|Em que ano Plutão deixou de ser considerado planeta?|2006|1990|2000|2015|Desde a descoberta não chegou a completar uma órbita.
CIE|1|Qual é a estrela mais próxima da Terra?|O Sol|Sirius|Estrela Polar|Proxima Centauri|A seguir ao Sol, é a Proxima Centauri.
CIE|1|Quem foi a primeira pessoa no espaço?|Yuri Gagarin|Neil Armstrong|John Glenn|Valentina Tereshkova|O voo, em 1961, durou menos de duas horas.
CIE|0|Quem foi a primeira mulher no espaço?|Valentina Tereshkova|Sally Ride|Marie Curie|Mae Jemison|Voou em 1963.
CIE|1|Porque vemos sempre a mesma face da Lua?|Roda ao mesmo ritmo que orbita|Não roda|É plana|A Terra não a deixa mexer|A face "oculta" também recebe luz do Sol.
CIE|0|O que mede a escala de Richter?|Sismos|Ventos|Temperaturas|Ruído|Cada grau significa muito mais energia libertada.
CIE|0|O que mede a escala de Beaufort?|A força do vento|A dureza de minerais|A acidez|O picante|Foi criada a pensar nos navios à vela.
CIE|0|O que mede a escala de Scoville?|O picante|A doçura|O brilho|A humidade|O pimento doce vale zero.
CIE|1|Qual é o mineral mais duro na escala de Mohs?|Diamante|Quartzo|Topázio|Talco|O talco é o mais mole.
CIE|1|Qual é o planeta com mais anéis visíveis?|Saturno|Marte|Vénus|Mercúrio|Júpiter, Úrano e Neptuno também têm anéis, mais discretos.
CIE|0|Qual é a velocidade aproximada da luz?|300 mil km por segundo|300 km por segundo|3 mil km por hora|1 milhão de km por hora|Daria mais de sete voltas à Terra num segundo.
CIE|1|O que vemos primeiro numa trovoada?|O relâmpago|O trovão|Chegam juntos|Depende da chuva|A luz é muito mais rápida do que o som.
CIE|1|Que aparelho mede a temperatura?|Termómetro|Barómetro|Higrómetro|Anemómetro|O barómetro mede a pressão.
CIE|0|Que aparelho mede a velocidade do vento?|Anemómetro|Altímetro|Sismógrafo|Pluviómetro|"Anemos" é vento em grego.
CIE|1|Qual é o gás que dá bolhas aos refrigerantes?|Dióxido de carbono|Oxigénio|Hélio|Azoto|Ao abrir, a pressão baixa e o gás escapa.
CIE|1|Que gás faz a voz ficar fininha?|Hélio|Oxigénio|Azoto|Néon|O som viaja mais depressa no hélio; inalá-lo é arriscado.
CIE|0|Que parte do corpo ajuda no equilíbrio?|Ouvido interno|Nariz|Estômago|Cotovelo|Tem canais cheios de líquido.
CIE|1|Quantos sabores básicos se reconhecem hoje, incluindo o umami?|5|3|4|7|O umami foi identificado no Japão.
CIE|0|Qual é o maior osso do corpo humano?|Fémur|Tíbia|Úmero|Coluna|É o osso da coxa.
CIE|1|Que células do sangue transportam o oxigénio?|Glóbulos vermelhos|Glóbulos brancos|Plaquetas|Neurónios|Os brancos defendem e as plaquetas ajudam a coagular.
HIS|1|Que civilização construiu o Partenon?|Grega|Romana|Egípcia|Persa|Foi dedicado à deusa Atena.
HIS|0|Que cidade tinha um famoso colosso à entrada do porto?|Rodes|Alexandria|Atenas|Cartago|Ficou de pé pouco mais de meio século.
HIS|0|Qual das sete maravilhas antigas ainda está de pé?|A Grande Pirâmide|O Farol de Alexandria|Os Jardins Suspensos|O Colosso de Rodes|É a mais antiga das sete.
HIS|0|Que cidade teve a biblioteca mais famosa da Antiguidade?|Alexandria|Roma|Atenas|Babilónia|Diz-se que os navios entregavam livros para copiar.
HIS|1|Como se chamavam os guerreiros do Japão feudal?|Samurais|Cossacos|Gladiadores|Templários|Também cultivavam poesia e caligrafia.
HIS|1|Onde lutavam os gladiadores?|Em anfiteatros|Em templos|Em teatros de marionetas|Em navios apenas|Nem todos os combates acabavam em morte.
HIS|0|Que rota ligava a China ao Mediterrâneo?|Rota da Seda|Rota do Sal|Via Ápia|Rota do Ouro|Também viajavam ideias e doenças.
HIS|0|Que peste devastou a Europa no século XIV?|Peste Negra|Gripe Espanhola|Cólera|Varíola|Matou uma grande parte da população.
HIS|0|Em que ano caiu o Muro de Berlim?|1989|1979|1991|1961|Foi construído em 1961.
HIS|1|Quem foi o primeiro presidente dos Estados Unidos?|George Washington|Abraham Lincoln|Thomas Jefferson|Benjamin Franklin|Franklin nunca foi presidente, apesar de estar numa nota.
HIS|0|Que líder passou 27 anos preso e depois foi presidente?|Nelson Mandela|Gandhi|Martin Luther King|Che Guevara|Presidiu à África do Sul a partir de 1994.
HIS|0|Que líder indiano é conhecido pela resistência não violenta?|Gandhi|Nehru|Buda|Ashoka|A Marcha do Sal foi um dos seus gestos mais célebres.
HIS|0|Em que ano Portugal entrou na CEE?|1986|1974|1992|2002|Espanha entrou no mesmo dia.
HIS|1|Qual era a moeda portuguesa antes do euro?|Escudo|Peseta|Real|Franco|Um conto eram mil escudos.
GEO|1|Qual é a capital de Itália?|Roma|Milão|Veneza|Florença|Dentro dela há um país inteiro, o Vaticano.
GEO|1|Qual é a capital de Espanha?|Madrid|Barcelona|Sevilha|Valência|Fica quase no centro da Península.
GEO|0|Qual é a capital da Suíça, na prática?|Berna|Genebra|Zurique|Lausana|A Constituição chama-lhe "cidade federal".
GEO|0|Qual é a capital do Brasil?|Brasília|Rio de Janeiro|São Paulo|Salvador|Vista de cima, a planta lembra um avião.
GEO|0|Qual é a capital da Nova Zelândia?|Wellington|Auckland|Christchurch|Sydney|É das capitais mais ventosas do mundo.
GEO|1|Em que continente vivem os cangurus selvagens?|Oceânia|África|Ásia|América|Também há na Nova Guiné.
GEO|1|Em que país fica o Big Ben?|Reino Unido|Irlanda|Canadá|Austrália|Big Ben é o nome do sino, não da torre.
GEO|0|Em que país fica a cidade de Timbuktu?|Mali|Níger|Marrocos|Sudão|Foi um grande centro de livros e estudo.
GEO|0|Que rio tem o maior caudal do mundo?|Amazonas|Nilo|Congo|Yangtzé|Despeja cerca de um quinto da água doce que chega aos oceanos.
GEO|1|Qual é o maior país do mundo em área?|Rússia|Canadá|China|Brasil|Tem onze fusos horários.
GEO|0|Que estreito separa a Europa de África?|Gibraltar|Bósforo|Ormuz|Bering|São cerca de 14 km no ponto mais estreito.
GEO|0|Que canal liga o Atlântico ao Pacífico?|Panamá|Suez|Corinto|Kiel|Os navios sobem e descem por eclusas.
GEO|1|Que deserto ocupa grande parte do norte de África?|Sara|Gobi|Atacama|Namibe|Já foi verde há alguns milhares de anos.
GEO|0|Qual é o país do mundo com a maior linha de costa?|Canadá|Austrália|Indonésia|Rússia|Muito por causa das ilhas do Ártico.
ART|0|Quem escreveu "Memorial do Convento"?|José Saramago|Eça de Queirós|Lobo Antunes|Miguel Torga|Anda à volta da construção de Mafra.
ART|0|Quem escreveu "Mensagem"?|Fernando Pessoa|Camões|Florbela Espanca|Sophia|Foi dos poucos livros em português que publicou em vida.
ART|1|Que autora portuguesa escreveu "A Menina do Mar"?|Sophia de Mello Breyner|Luísa Ducla Soares|Alice Vieira|Agustina|Também foi poeta.
ART|0|Que pintora portuguesa ficou célebre pelas histórias em quadros?|Paula Rego|Vieira da Silva|Josefa de Óbidos|Graça Morais|Tem um museu em Cascais.
ART|0|Quem escreveu "1984"?|George Orwell|Aldous Huxley|Ray Bradbury|Kafka|O "Big Brother" saiu deste livro.
ART|0|Quem escreveu "A Metamorfose"?|Kafka|Camus|Tolstói|Nietzsche|O protagonista acorda transformado num inseto.
ART|1|Que herói rouba aos ricos para dar aos pobres?|Robin dos Bosques|Zorro|Rei Artur|Sherlock Holmes|Vive na floresta de Sherwood.
ART|0|Que rei tinha a espada Excalibur?|Artur|Ricardo|Carlos Magno|Leónidas|Reunia os cavaleiros numa mesa redonda.
ECR|1|Que ratinho é o símbolo da Disney?|Mickey|Jerry|Speedy Gonzales|Stuart|Quase se chamou Mortimer.
ECR|1|Que família amarela vive em Springfield?|Simpsons|Flintstones|Addams|Jetsons|O criador deu-lhes nomes da própria família.
ECR|1|Que personagem vive num ananás no fundo do mar?|SpongeBob|Nemo|Sebastião|Patrick|O criador foi professor de biologia marinha.
ECR|0|Que compositor escreveu "A Flauta Mágica"?|Mozart|Beethoven|Verdi|Wagner|Estreou pouco antes da sua morte.
ECR|0|Que cantor é chamado "o Rei do Rock"?|Elvis Presley|Chuck Berry|Mick Jagger|Freddie Mercury|Começou por gravar um disco para a mãe, diz a história.
ECR|0|Quem era o vocalista dos Queen?|Freddie Mercury|David Bowie|Elton John|Brian May|Desenhou o símbolo da banda.
DES|1|De quantos em quantos anos há Mundial de futebol?|4|2|5|3|Só parou durante a Segunda Guerra.
DES|0|Em que país se realizou o primeiro Mundial de futebol?|Uruguai|Brasil|Itália|Inglaterra|Ganhou o próprio anfitrião, em 1930.
DES|1|Em que desporto se usa um disco chamado "puck"?|Hóquei no gelo|Polo|Lacrosse|Curling|Os discos são congelados antes do jogo.
DES|0|Que prova de ciclismo tem a camisola amarela?|Volta a França|Volta a Itália|Paris-Roubaix|Mundial|O amarelo era a cor do jornal que a organizava.
DES|0|Que cor é a camisola do líder na Volta a Itália?|Rosa|Amarela|Verde|Vermelha|É a cor do jornal desportivo italiano que a criou.
DES|1|Quantos pontos vale um cesto de longa distância no basquetebol?|3|2|4|1|A linha só chegou à NBA em 1979.
DES|1|Que peça do xadrez só se move na diagonal?|Bispo|Torre|Cavalo|Rei|Cada bispo fica sempre na mesma cor.
DES|1|Que peça do xadrez salta por cima das outras?|Cavalo|Bispo|Torre|Peão|Anda em "L".
COM|1|Qual é o principal ingrediente do pão?|Farinha|Açúcar|Leite|Ovos|Há pães achatados com milhares de anos.
COM|1|O que faz o pão crescer?|Fermento|Sal|Farinha|Azeite|As leveduras libertam gás.
COM|1|De que fruto se faz o azeite?|Azeitona|Uva|Amêndoa|Abacate|Há oliveiras com mais de mil anos.
COM|0|Que país é conhecido pelo xarope de ácer?|Canadá|Suécia|Japão|Chile|São precisos muitos litros de seiva para um de xarope.
COM|0|Que queijo italiano entra no tiramisu?|Mascarpone|Parmesão|Mozarela|Gorgonzola|O nome do doce quer dizer "puxa-me para cima".
COM|1|Que prato espanhol leva arroz e açafrão numa frigideira larga?|Paella|Gaspacho|Tortilha|Churros|O nome vem da própria frigideira.
COM|0|Que prato coreano é feito de legumes fermentados?|Kimchi|Sushi|Pho|Dim sum|Há frigoríficos próprios para o guardar.
COM|0|De que país vem o prato "pho"?|Vietname|Tailândia|China|Camboja|É uma sopa de massa de arroz.
COM|1|Qual é o peixe mais ligado à cozinha portuguesa?|Bacalhau|Salmão|Atum|Truta|Vem de mares frios, longe da costa portuguesa.
`;
