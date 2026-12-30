// Verdadeiro ou falso: tema|k|afirmação|V ou F|sabias que
const VF = `
NAT|1|Os caracóis podem ter milhares de dentes.|V|Estão numa espécie de língua-lixa chamada rádula.
NAT|1|Os peixinhos-dourados só se lembram de três segundos.|F|Conseguem aprender e recordar durante meses.
NAT|1|Os morcegos são cegos.|F|Todos veem; muitos também usam ecos para se orientar.
NAT|1|Uma barata pode sobreviver vários dias sem cabeça.|V|Respira por orifícios no corpo.
NAT|1|Os touros ficam furiosos por causa da cor vermelha.|F|Distinguem mal o vermelho; reagem ao movimento.
NAT|0|Há tubarões que brilham no escuro.|V|Várias espécies de profundidade são bioluminescentes.
NAT|1|As avestruzes enterram a cabeça na areia.|F|Baixam-na junto ao chão para vigiar ou tratar do ninho.
NAT|1|O olho da avestruz é maior do que o seu cérebro.|V|Cada olho tem cerca de 5 cm.
NAT|1|Os elefantes são dos poucos animais que se reconhecem ao espelho.|V|Também golfinhos e grandes símios o fazem.
NAT|0|As unhas e o cabelo continuam a crescer depois da morte.|F|É a pele que encolhe e dá essa ilusão.
CIE|1|A Grande Muralha da China vê-se a olho nu da Lua.|F|É demasiado estreita.
CIE|1|A água quente nunca pode congelar antes da fria.|F|Em certas condições acontece: chama-se efeito Mpemba.
CIE|1|Um raio pode cair duas vezes no mesmo sítio.|V|O Empire State Building é atingido dezenas de vezes por ano.
CIE|0|O vidro antigo é mais grosso em baixo porque o vidro escorre.|F|Era fabricado com espessura irregular.
CIE|1|Há mais árvores na Terra do que estrelas na Via Láctea.|V|Estimam-se 3 biliões de árvores e algumas centenas de milhar de milhões de estrelas.
CIE|0|Usamos apenas 10% do cérebro.|F|Ao longo do dia usamos praticamente todas as zonas.
CIE|1|A Lua está a afastar-se da Terra.|V|Cerca de 3,8 cm por ano.
CIE|0|O corpo humano tem mais ou menos tantas bactérias como células próprias.|V|São dezenas de biliões de cada.
HIS|1|Os egípcios construíram as pirâmides com escravos acorrentados, segundo a arqueologia atual.|F|Os indícios apontam para trabalhadores alimentados e alojados.
HIS|0|Napoleão era muito mais baixo do que a média do seu tempo.|F|Tinha uma altura normal para a época.
HIS|1|A Coca-Cola começou por ser vendida em farmácias.|V|Era apresentada como tónico.
HIS|0|A Nintendo foi fundada no século XIX.|V|Começou em 1889 a fazer cartas de jogar.
HIS|0|O primeiro computador a ter um "bug" tinha mesmo um inseto.|V|Em 1947 colaram uma traça no registo; a palavra já se usava antes.
GEO|1|A Austrália é mais larga do que o diâmetro da Lua.|V|Cerca de 4000 km contra 3475 km.
GEO|1|A Rússia é maior do que Plutão em área de superfície.|V|Cerca de 17 milhões de km² contra 16,7 milhões.
GEO|0|Lisboa é mais antiga do que Roma.|V|O povoamento de Lisboa é anterior à fundação tradicional de Roma, em 753 a.C.
GEO|1|A Islândia quase não tem mosquitos.|V|É um dos raros países sem populações de mosquitos estabelecidas há muito.
ECR|0|Darth Vader diz "Luke, eu sou o teu pai".|F|A frase é "Não, eu sou o teu pai".
ART|0|Picasso é o autor de "Guernica".|V|Pintou-o em poucas semanas, em 1937.
DES|1|No futebol, o guarda-redes pode marcar golo.|V|Há guarda-redes com mais de 100 golos na carreira.
COM|1|O chocolate é tóxico para os cães.|V|A teobromina é processada muito lentamente.
COM|1|O sushi significa "peixe cru".|F|Refere-se ao arroz temperado com vinagre.
GEO|1|Roma é a única capital do mundo que tem um país inteiro lá dentro.|V|É o caso do Vaticano, um país do tamanho de um bairro.
GEO|1|Camberra é a capital da Austrália.|V|Foi criada de raiz para acabar com a disputa entre Sydney e Melbourne.
GEO|1|A capital do Canadá é Toronto.|F|É Otava; Toronto é a maior cidade.
GEO|0|A Turquia tem território em dois continentes.|V|A maior parte fica na Ásia e uma pequena parte na Europa.
GEO|1|O Alasca é o maior estado dos Estados Unidos.|V|É mais de duas vezes maior do que o Texas.
GEO|1|Há um país inteiramente rodeado pela África do Sul.|V|É o Lesoto, um reino nas montanhas.
GEO|1|A Gronelândia é um país independente.|F|É um território autónomo do Reino da Dinamarca.
GEO|0|O ponto da superfície da Terra mais afastado do seu centro é o cume do Evereste.|F|É o vulcão Chimborazo, no Equador, porque a Terra é mais larga junto ao equador.
GEO|1|Veneza foi construída sobre mais de cem pequenas ilhas.|V|Estão ligadas por centenas de pontes.
GEO|1|O rio Amazonas não tem nenhuma ponte sobre o seu curso principal.|V|A selva, as margens instáveis e as cheias não a tornam compensadora.
GEO|0|A distância mais curta entre a Rússia e os Estados Unidos é inferior a 5 km.|V|As ilhas Diomedes, no estreito de Bering, distam cerca de 4 km.
CIE|1|O Sol é uma estrela.|V|É uma estrela anã amarela, embora a sua luz seja branca.
CIE|1|No espaço, um astronauta consegue ouvir outro gritar sem rádio.|F|No vácuo não há nada que transporte o som.
CIE|1|Os adultos têm mais ossos do que os bebés.|F|Os bebés nascem com cerca de 300; muitos fundem-se até ficarem 206.
CIE|1|O gelo flutua na água porque é menos denso do que ela.|V|Por isso os lagos gelam de cima para baixo.
CIE|0|A luz do Sol demora cerca de oito horas a chegar à Terra.|F|Demora cerca de oito minutos.
CIE|1|O diamante e o grafite dos lápis são feitos do mesmo elemento.|V|Ambos são carbono; muda a forma como os átomos se ligam.
CIE|0|O sangue das veias é azul antes de tocar no ar.|F|É sempre vermelho; a pele é que altera a cor que vemos.
CIE|0|Um dia em Marte dura pouco mais do que um dia na Terra.|V|Dura cerca de 24 horas e 40 minutos.
CIE|1|A Lua tem luz própria.|F|Apenas reflete a luz do Sol.
CIE|1|As estações do ano devem-se à Terra estar mais perto ou mais longe do Sol.|F|Devem-se à inclinação do eixo da Terra.
CIE|0|O hélio foi detetado no Sol antes de ser encontrado na Terra.|V|O nome vem de Hélios, o Sol em grego.
CIE|1|O corpo de um adulto é composto em mais de metade por água.|V|Ronda os 60%, variando de pessoa para pessoa.
CIE|0|Os raios podem ser várias vezes mais quentes do que a superfície do Sol.|V|O ar à volta chega a cerca de 30 000 °C.
CIE|1|Estalar os dedos provoca artrite.|F|Os estudos não encontraram essa ligação; o estalo vem de gás no líquido das articulações.
HIS|1|Os vikings chegaram à América antes de Colombo.|V|Há vestígios de um povoado na Terra Nova, no Canadá, com cerca de mil anos.
HIS|1|A Grande Pirâmide de Gizé foi a construção mais alta feita por pessoas durante milhares de anos.|V|Só foi ultrapassada por uma catedral inglesa, por volta de 1300.
HIS|0|Ainda viviam mamutes quando a Grande Pirâmide foi construída.|V|Sobreviviam numa ilha do Ártico, a ilha de Wrangel.
HIS|1|Os dinossauros e os primeiros seres humanos viveram na mesma época.|F|Separam-nos cerca de 66 milhões de anos.
HIS|1|A Torre de Pisa começou a inclinar-se ainda durante a construção.|V|O terreno mole cedeu e as obras arrastaram-se por quase dois séculos.
HIS|0|A Revolução Francesa começou em 1789.|V|A tomada da Bastilha, a 14 de julho, é hoje o dia nacional francês.
HIS|0|A Segunda Guerra Mundial terminou em 1943.|F|Terminou em 1945.
HIS|1|A primeira pessoa a pisar a Lua foi Buzz Aldrin.|F|Foi Neil Armstrong; Aldrin saiu logo a seguir.
HIS|0|O primeiro telemóvel portátil pesava cerca de um quilo.|V|A primeira chamada pública com ele foi feita em 1973.
HIS|0|Os romanos já tinham aquecimento por baixo do chão.|V|Chamava-se hipocausto e fazia circular ar quente.
HIS|1|Cristóvão Colombo provou pela primeira vez que a Terra era redonda.|F|Os gregos antigos já o sabiam, muitos séculos antes.
HIS|0|Os antigos Jogos Olímpicos premiavam os vencedores com medalhas de ouro.|F|O prémio em Olímpia era uma coroa de ramos de oliveira.
NAT|1|As aranhas são insetos.|F|São aracnídeos: têm oito patas e não têm antenas.
NAT|1|Uma estrela-do-mar não tem cérebro.|V|Tem uma rede de nervos espalhada pelo corpo.
NAT|1|Os golfinhos são peixes.|F|São mamíferos: respiram ar e amamentam as crias.
NAT|1|As borboletas sentem os sabores com as patas.|V|Assim sabem se a folha serve de comida às lagartas.
NAT|1|Os sapos causam verrugas a quem lhes toca.|F|As verrugas nas pessoas são causadas por um vírus humano.
NAT|1|Os camelos guardam água dentro das bossas.|F|As bossas têm gordura.
NAT|1|Há pinguins que vivem perto do equador.|V|São os pinguins das Galápagos.
NAT|1|Os ursos-polares caçam pinguins no seu ambiente natural.|F|Vivem em polos opostos: ursos no norte, pinguins sobretudo no sul.
NAT|1|O leite de hipopótamo é cor-de-rosa.|F|É um mito: o leite é branco.
NAT|1|As formigas não têm pulmões.|V|Respiram por pequenos orifícios ao longo do corpo.
NAT|1|As corujas conseguem rodar a cabeça uma volta completa.|F|Chegam a cerca de 270 graus para cada lado, não a 360.
NAT|1|O cavalo-marinho é um peixe.|V|Tem guelras e barbatanas, apesar do aspeto.
NAT|0|A língua de uma girafa é escura, quase preta ou arroxeada.|V|A cor deve ajudar a protegê-la do sol.
NAT|0|O bambu é uma erva.|V|É da família das gramíneas, como o trigo.
NAT|1|As cobras fecham as pálpebras para dormir.|F|Não têm pálpebras móveis: os olhos são protegidos por uma escama transparente.
NAT|1|Os cães só veem a preto e branco.|F|Veem cores, sobretudo azuis e amarelos.
NAT|1|A baleia-azul é um peixe.|F|É um mamífero e vem à superfície para respirar.
NAT|0|As lapas têm dentes feitos de um dos materiais biológicos mais resistentes conhecidos.|V|Contêm fibras de um mineral de ferro, a goetite.
ART|1|A Mona Lisa foi pintada por Miguel Ângelo.|F|É de Leonardo da Vinci, que a levou consigo para França.
ART|0|Van Gogh cortou as duas orelhas.|F|Feriu apenas uma, a esquerda.
ART|1|Beethoven nasceu já completamente surdo.|F|Foi perdendo a audição em adulto.
ART|0|A Estátua da Liberdade tem uma estrutura interior projetada por Gustave Eiffel.|V|O mesmo engenheiro da torre de Paris.
ART|0|A Sagrada Família, em Barcelona, começou a ser construída no século XX.|F|As obras começaram em 1882.
ART|1|Um violino normal tem seis cordas.|F|Tem quatro.
ART|0|Mozart começou a compor em criança, por volta dos cinco anos.|V|Aos seis já tocava para a realeza.
ECR|1|O primeiro filme do Mickey com som sincronizado foi "O Barco a Vapor Willie".|V|Estreou em 1928.
ECR|1|Em "Frozen", a irmã que tem poderes de gelo é a Anna.|F|É a Elsa.
ECR|0|"Branca de Neve e os Sete Anões" foi a primeira longa-metragem de animação da Disney.|V|Estreou em 1937.
ECR|0|Sherlock Holmes diz "Elementar, meu caro Watson" nos livros originais.|F|A frase exata popularizou-se depois, fora dos livros de Conan Doyle.
ECR|1|No conto original de Collodi, o Pinóquio é feito de metal.|F|É feito de madeira.
DES|1|Uma equipa de futebol começa o jogo com onze jogadores em campo.|V|Se ficar com menos de sete, o jogo não pode continuar.
DES|1|Os anéis olímpicos são seis.|F|São cinco, a representar a união dos continentes.
DES|0|O basquetebol foi inventado com cestos de pêssegos.|V|No início alguém tinha de ir buscar a bola lá dentro.
DES|1|No ténis, depois de 15 e 30 vem 45.|F|Vem 40.
DES|0|As medalhas de ouro olímpicas atuais são de ouro maciço.|F|São sobretudo de prata, com um banho de ouro.
DES|1|Uma maratona tem mais de 40 quilómetros.|V|São 42,195 km.
COM|1|O abacate é um fruto.|V|Botanicamente é uma baga com uma só semente.
COM|1|O chocolate branco leva sólidos de cacau castanhos.|F|Leva manteiga de cacau, mas não a parte castanha.
COM|1|O mel é feito pelas abelhas a partir do néctar das flores.|V|São precisas muitas visitas a flores para uma só colher.
COM|0|As cenouras fazem ver no escuro.|F|O mito foi ampliado pela propaganda britânica na Segunda Guerra.
COM|1|O ananás nasce pendurado em árvores.|F|Cresce numa planta baixa, junto ao chão.
COM|0|O wasabi servido em muitos restaurantes é, na verdade, rábano-picante tingido.|V|O wasabi verdadeiro é caro e difícil de cultivar.
COM|1|As pipocas fazem-se com qualquer tipo de milho.|F|É preciso um milho próprio, de casca dura, que guarda o vapor até rebentar.
`;
// Enigmas de emojis: k|enigma|certa|errada|errada|errada|sabias que
const EMOJI = `
1|🦁👑|O Rei Leão|Madagáscar|Tarzan|Zootrópolis|A história tem ecos de "Hamlet".
1|🚢🧊💔|Titanic|Vaiana|Piratas das Caraíbas|Moby Dick|O filme custou mais do que o próprio navio, mesmo ajustando a inflação.
1|🕷️🧑|Homem-Aranha|Batman|Homem-Formiga|Super-Homem|Foi criado numa revista que ia ser cancelada.
1|❄️👸⛄|Frozen|Branca de Neve|A Bela Adormecida|Brave|Inspira-se em "A Rainha da Neve", de Andersen.
1|🐠🔍🌊|À Procura de Nemo|A Pequena Sereia|Vaiana|O Gangue dos Tubarões|Os peixes-palhaço podem mudar de sexo.
1|🎈🏠👴|Up: Altamente|Mary Poppins|O Feiticeiro de Oz|Dumbo|Na vida real seriam precisos milhões de balões.
1|🐀👨‍🍳🇫🇷|Ratatui|Stuart Little|A Dama e o Vagabundo|Tom e Jerry|A Pixar estudou em cozinhas de Paris.
1|🤠🚀🧸|Toy Story|Wall-E|Os Incríveis|Big Hero 6|O Woody quase foi um boneco de ventríloquo.
1|🧙‍♂️💍🌋|O Senhor dos Anéis|Harry Potter|O Hobbit em Chamas|Eragon|Tolkien inventou línguas antes de inventar a história.
1|⚡👓🧹|Harry Potter|Merlim|A Escola de Magia|Percy Jackson|O primeiro livro foi recusado por várias editoras.
0|🦖🏝️🧬|Parque Jurássico|King Kong|Godzilla|A Ilha do Dr. Moreau|O rugido do T-rex misturou sons de vários animais.
0|👻🚫🔫|Caça-Fantasmas|Casper|Homens de Negro|O Sexto Sentido|A canção-tema esteve no topo das tabelas.
0|🏃‍♂️🍫🪶|Forrest Gump|Charlie e a Fábrica de Chocolate|Chocolate|O Náufrago|A frase da caixa de chocolates ficou para a história.
0|🌧️☂️🕺|Serenata à Chuva|La La Land|Mary Poppins|Grease|Gene Kelly filmou a cena com febre.
1|🔥🐉🏰|Como Treinares o Teu Dragão|Shrek|Mulan|A Espada Era a Lei|O dragão Desdentado tem trejeitos de gato.
1|🐼🥋🍜|O Panda do Kung Fu|Karaté Kid|Mulan|Ursinho Pooh|Os pandas passam grande parte do dia a comer.
1|🗼🥐🎨|França|Itália|Bélgica|Áustria|O croissant tem origem inspirada em pães austríacos.
1|🍕🏛️🛵|Itália|Grécia|Espanha|Malta|A pizza Margherita tem as cores da bandeira.
1|🦘🏄🐨|Austrália|Nova Zelândia|África do Sul|Brasil|Há lá mais cangurus do que pessoas.
1|🍣🗻🌸|Japão|China|Coreia do Sul|Tailândia|O monte Fuji é um vulcão ativo.
0|🐘💬🏠|Elefante na sala|Memória de elefante|Tromba de água|Casa cheia|A expressão fala de um problema que todos fingem não ver.
1|🌧️🐱🐶|Chover a potes, em inglês|Guerra de cão e gato|Vida de cão|Gato escondido|Em inglês diz-se que chovem gatos e cães.
0|🐸👄|Engolir sapos|Beijar o príncipe|Lavar roupa suja|Ter pelos na língua|Aceitar algo desagradável sem protestar.
0|🐜🔨🔫|Matar mosquitos com canhões|Trabalho de formiga|Dar o litro|Meter a pata na poça|Usar um meio exagerado para um problema pequeno.
1|🧞‍♂️🪔🐒|Aladino|Sinbad|O Livro da Selva|O Príncipe do Egito|O Génio foi criado a pensar no humor de Robin Williams.
1|🧜‍♀️🦀🐚|A Pequena Sereia|Vaiana|À Procura de Nemo|Luca|No conto de Andersen o final é bem mais triste.
1|👠🎃🕛|Cinderela|A Bela Adormecida|Branca de Neve|Rapunzel|Há versões desta história em muitas culturas.
1|🌹👹📚|A Bela e o Monstro|Shrek|A Bela Adormecida|O Corcunda de Notre-Dame|Foi o primeiro filme de animação nomeado para o Óscar de melhor filme.
1|🤥🪵👃|Pinóquio|Peter Pan|Gato das Botas|Dumbo|A história nasceu em folhetins numa revista para crianças.
1|🐘👂🎪|Dumbo|Babar|O Rei Leão|Madagáscar|Dumbo quase não fala em todo o filme.
1|🐺🐷🏠|Os Três Porquinhos|O Capuchinho Vermelho|O Lobo e os Sete Cabritinhos|A Quinta dos Animais|A casa de tijolo é a que resiste ao sopro.
1|👧🔴🐺|O Capuchinho Vermelho|Os Três Porquinhos|Branca de Neve|O Pedro e o Lobo|Os irmãos Grimm acrescentaram o caçador que salva a avó.
1|👸🍎🪞|Branca de Neve|Cinderela|Rapunzel|A Bela Adormecida|A rainha consultava um espelho mágico.
1|🧚‍♀️🏴‍☠️🐊|Peter Pan|Piratas das Caraíbas|A Ilha do Tesouro|Os Goonies|O crocodilo engoliu um relógio e faz tique-taque.
1|🤖🌱🚀|WALL-E|Toy Story|Big Hero 6|Robôs|A primeira parte do filme quase não tem diálogos.
1|😊😢😡|Divertida-Mente|Os Incríveis|Monstros e Companhia|Zootrópolis|As emoções são personagens dentro da cabeça de uma menina.
1|👹🚪😱|Monstros e Companhia|Divertida-Mente|Hotel Transylvania|Caça-Fantasmas|O pelo do Sulley deu muito trabalho a animar.
1|🚗⚡🏁|Carros|Velocidade Furiosa|Turbo|Os Croods|O protagonista chama-se Faísca McQueen.
1|🦸‍♂️👨‍👩‍👧‍👦|Os Incríveis|Os Croods|A Família Addams|Encanto|A estilista Edna Moda tornou-se uma favorita do público.
1|🎸💀🌼|Coco|Encanto|A Noiva Cadáver|Rio|Inspira-se no Dia dos Mortos mexicano.
1|🕯️🦋🏡|Encanto|Coco|Frozen|Vaiana|A história passa-se na Colômbia.
1|🌊⛵🐓|Vaiana|Rio|A Pequena Sereia|Lilo e Stitch|O galo Heihei é o companheiro mais distraído do filme.
1|👽🚲🌕|E.T.|Super 8|Lilo e Stitch|Encontros Imediatos|A bicicleta contra a Lua tornou-se o logótipo da produtora.
1|🐺🐻👦🐍|O Livro da Selva|Tarzan|O Rei Leão|Madagáscar|O autor do livro, Kipling, ganhou o Nobel.
1|🐒🌴🦍👨|Tarzan|O Livro da Selva|King Kong|Rio|Tarzan apareceu primeiro em livros, no início do século XX.
1|🐶🐶⚫⚪|Os 101 Dálmatas|A Dama e o Vagabundo|Bolt|Beethoven|Os dálmatas nascem brancos, sem manchas.
1|🧒🍫🏭|Charlie e a Fábrica de Chocolate|Matilda|Chocolate|Hansel e Gretel|O autor, Roald Dahl, também provava chocolates em miúdo para uma fábrica.
1|🐇🕳️🎩|Alice no País das Maravilhas|O Feiticeiro de Oz|Mary Poppins|Peter Pan|A história começou como um conto improvisado num passeio de barco.
0|🐳⚓🦵|Moby Dick|O Velho e o Mar|Vinte Mil Léguas Submarinas|Titanic|O romance teve pouco sucesso em vida do autor.
0|🧛‍♂️🏰🩸|Drácula|Frankenstein|O Fantasma da Ópera|Crepúsculo|Bram Stoker nunca visitou a Transilvânia.
0|🕵️‍♂️🔍🎻|Sherlock Holmes|James Bond|Hercule Poirot|A Pantera Cor-de-Rosa|Holmes tocava violino para pensar.
0|🍸🔫🕴️|James Bond|Missão Impossível|Kingsman|Homens de Negro|O nome foi tirado de um autor de um livro sobre aves.
0|🤵🌹🐎|O Padrinho|Zorro|Casablanca|Scarface|A cabeça de cavalo da cena famosa era verdadeira.
0|💊🕶️💻|Matrix|Tron|Homens de Negro|Blade Runner|As letras verdes a cair foram inspiradas em caracteres japoneses.
0|🚗⚡⏰|Regresso ao Futuro|Carros|Velocidade Furiosa|Exterminador Implacável|A máquina do tempo quase foi um frigorífico.
0|🦈🏖️😱|Tubarão|À Procura de Nemo|A Vida de Pi|Piranha|O realizador mostrou pouco o tubarão, em parte porque o boneco falhava.
0|🚣‍♂️🐅🌊|A Vida de Pi|O Náufrago|Moby Dick|Robinson Crusoé|O tigre chama-se Richard Parker.
0|🤡🎈🌧️|It|Joker|O Palhaço|Up: Altamente|É baseado num romance de Stephen King.
0|🗡️👑🪨|A Espada Era a Lei|O Senhor dos Anéis|Mulan|Robin dos Bosques|É a lenda do jovem rei Artur.
1|🏹🌳💰|Robin dos Bosques|Guilherme Tell|A Espada Era a Lei|Valente|Na versão da Disney os heróis são animais.
1|🌪️👧👠🦁|O Feiticeiro de Oz|Alice no País das Maravilhas|Mary Poppins|As Crónicas de Nárnia|Nos livros os sapatos são prateados, não vermelhos.
1|👧⚔️🐉🏯|Mulan|O Panda do Kung Fu|Brave|Pocahontas|Baseia-se num poema chinês muito antigo.
1|👸🐸💋|A Princesa e o Sapo|A Pequena Sereia|Shrek|Rapunzel|A história da Disney passa-se em Nova Orleães.
0|🐱👢🗡️|O Gato das Botas|Shrek|Os Aristogatos|Zorro|O conto popular foi fixado em livro por Charles Perrault.
1|🥨🍺🏰|Alemanha|Áustria|Bélgica|Dinamarca|Há lá mais de mil fábricas de cerveja.
1|🍁🦫🏒|Canadá|Estados Unidos|Suécia|Noruega|O castor é um dos símbolos oficiais do país.
1|🐫🔺🏺|Egito|Marrocos|México|Jordânia|A maior parte dos egípcios vive perto do Nilo.
1|🌷🚲🧀|Países Baixos|Dinamarca|Bélgica|Suíça|Há lá mais bicicletas do que pessoas.
1|🐼🧱🥢|China|Japão|Vietname|Coreia do Sul|Os pandas emprestados a outros países continuam a pertencer à China.
1|🌮🌵💀|México|Peru|Espanha|Colômbia|O chocolate quente já se bebia ali há muitos séculos.
1|⚽🎭🌴|Brasil|Argentina|Cuba|Colômbia|O nome vem de uma árvore, o pau-brasil.
1|🐘🕌🍛|Índia|Tailândia|Paquistão|Irão|O xadrez tem raízes num jogo indiano antigo.
1|🏛️🫒🔱|Grécia|Itália|Chipre|Turquia|Os Jogos Olímpicos antigos começaram lá.
0|🥶🌋♨️|Islândia|Japão|Nova Zelândia|Noruega|Muitas casas são aquecidas com água quente vinda do subsolo.
0|🍫⌚🏔️|Suíça|Bélgica|Áustria|Luxemburgo|Tem quatro línguas nacionais.
1|🛒➡️🐂🐂|Pôr a carroça à frente dos bois|Pagar o pato|Onde a porca torce o rabo|Vender gato por lebre|Significa fazer as coisas pela ordem errada.
1|🐈🐇💱|Vender gato por lebre|Comprar nabos em saco|Gato escondido com rabo de fora|Pagar o pato|Significa enganar alguém, dando-lhe coisa pior.
1|🐴🎁🦷|A cavalo dado não se olha o dente|Tirar o cavalinho da chuva|Cavalo de Troia|Dar com os burros na água|Os dentes servem para calcular a idade de um cavalo.
1|🐦✋✌️|Mais vale um pássaro na mão que dois a voar|Matar dois coelhos de uma cajadada|Um passarinho contou-me|Cada macaco no seu galho|Ensina a não trocar o certo pelo incerto.
1|🐇🐇🏏1️⃣|Matar dois coelhos de uma cajadada|Aí é que está o gato|Lebre e tartaruga|Fazer das tripas coração|A cajadada é uma pancada de cajado, o pau dos pastores.
1|🐒🌿📍|Cada macaco no seu galho|Macaquinhos no sótão|Macaco velho|Mandar pentear macacos|Significa que cada um se deve meter no que é seu.
1|💧🪨🕳️|Água mole em pedra dura tanto bate até que fura|Meter água|Atirar pedras ao charco|Chorar sobre leite derramado|É um elogio à persistência.
0|🥛🫗😭|Chorar sobre leite derramado|Meter água|Lágrimas de crocodilo|Azedar o leite|Diz-se de lamentar o que já não tem remédio.
1|🐝🍯🐻|Winnie the Pooh|Abelha Maia|Os Ursinhos Carinhosos|Paddington|O urso foi inspirado num peluche do filho do autor.
`;
// Pistas: k|pista 1|pista 2|pista 3|certa|errada|errada|errada|sabias que
const PISTAS = `
1|Durmo cerca de 20 horas por dia.|Quase só como folhas tóxicas.|Vivo em eucaliptos.|Coala|Preguiça|Panda|Lémure|Nas primeiras semanas a cria vive na bolsa da mãe.
1|Tenho três corações.|Posso mudar de cor.|Tenho oito braços.|Polvo|Lula|Camaleão|Caranguejo|A maior parte dos neurónios do polvo está nos braços.
1|Nasci há muito e nunca fui ao mar.|Tenho um nariz que já não está inteiro.|Guardo pirâmides.|Esfinge de Gizé|Estátua da Liberdade|Colosso de Rodes|Cristo Redentor|O corpo é de leão e a cabeça humana.
0|Pintei um teto durante anos.|Esculpi um David.|Assinava como Buonarroti.|Miguel Ângelo|Leonardo da Vinci|Rafael|Donatello|Pintou a Capela Sistina sobretudo de pé, não deitado.
0|Nasci em Ulm em 1879.|Trabalhei num escritório de patentes.|Deitei a língua de fora numa foto.|Einstein|Newton|Tesla|Darwin|O Nobel veio pelo efeito fotoelétrico, não pela relatividade.
1|Sou um planeta.|Tenho uma mancha que é uma tempestade.|Sou o maior de todos.|Júpiter|Saturno|Marte|Neptuno|A Grande Mancha Vermelha é maior do que a Terra.
1|Fui construída para uma exposição.|Era para ser desmontada.|Estou em Paris.|Torre Eiffel|Big Ben|Arco do Triunfo|Atomium|Salvou-se por ser útil como antena.
0|Escrevi sobre um navegador.|Perdi um olho.|Sou o autor de "Os Lusíadas".|Camões|Pessoa|Gil Vicente|Bocage|Diz a tradição que salvou o manuscrito a nado.
1|Venho de uma árvore tropical.|Já fui moeda.|Sem mim não há chocolate.|Cacau|Café|Baunilha|Coco|Os frutos crescem diretamente no tronco.
1|Sou um animal muito lento.|Posso ter algas no pelo.|Passo a vida pendurada em árvores.|Preguiça|Coala|Tartaruga|Macaco-aranha|Desce ao chão cerca de uma vez por semana.
0|Fui navegador português.|Ao serviço de Espanha.|A minha expedição deu a volta ao mundo.|Fernão de Magalhães|Vasco da Gama|Bartolomeu Dias|Pedro Álvares Cabral|Morreu nas Filipinas antes do fim da viagem.
1|Sou um deserto.|Faço muito frio.|Sou o maior de todos.|Antártida|Sara|Gobi|Ártico|Guarda cerca de 70% da água doce do planeta.
0|Fui roubada em 1911.|Não tenho sobrancelhas visíveis.|Sorrio no Louvre.|Mona Lisa|Vénus de Milo|Rapariga com Brinco de Pérola|O Nascimento de Vénus|Foi pintada sobre madeira de choupo.
1|Sou uma fruta com coroa.|Demoro mais de um ano a crescer.|Há quem me ponha na pizza.|Ananás|Manga|Papaia|Romã|Cada ananás é a união de muitas flores.
1|Vivo no gelo.|Sou uma ave que não voa.|Ando de fraque.|Pinguim|Avestruz|Papagaio-do-mar|Foca|O macho do pinguim-imperador choca o ovo sobre as patas.
1|Os meus dentes da frente são cor de laranja por causa do ferro.|Corto árvores com eles.|Construo barragens.|Castor|Lontra|Capivara|Esquilo|Sou um dos grandes engenheiros da natureza.
1|Os meus parentes vivos mais próximos, em terra, são os hipopótamos.|Canto canções que viajam muitos quilómetros.|Sou o maior animal do planeta.|Baleia-azul|Cachalote|Elefante|Tubarão-baleia|O meu coração pesa tanto como várias pessoas.
1|Cada um de nós tem um padrão único.|Vivo na savana africana.|Tenho riscas pretas e brancas.|Zebra|Tigre|Girafa|Ocapi|As riscas parecem ajudar a afastar moscas picadoras.
1|Guardo a comida em papos nas bochechas e enterro sementes.|Trepo a árvores a grande velocidade.|Tenho uma cauda felpuda e adoro nozes.|Esquilo|Castor|Hamster|Guaxinim|Ao esquecer algumas nozes, acabo por plantar árvores.
1|Tenho olhos que não se mexem nas órbitas.|Consigo rodar muito a cabeça.|Sou o símbolo da sabedoria.|Coruja|Corvo|Falcão|Morcego|O meu voo é quase silencioso.
1|Durmo de pé sobre uma só pata.|Como com a cabeça virada ao contrário.|Sou cor-de-rosa.|Flamingo|Cegonha|Garça|Ibis|A cor vem da comida que ingiro.
1|Nas minhas patas há milhões de pelos minúsculos.|Posso perder a cauda e ganhar outra.|Ando pelas paredes e pelo teto.|Osga|Lagartixa-do-campo|Salamandra|Iguana|Os meus pés agarram-se sem cola nem ventosas.
1|Consigo abrandar o coração e passar muito tempo debaixo de água a procurar amêijoas.|Tenho presas compridas e bigodes rijos.|Vivo no Ártico e descanso no gelo.|Morsa|Foca|Leão-marinho|Narval|As presas ajudam-me a içar-me para o gelo.
1|Sou um dente que cresceu demais.|Vivo em águas geladas.|Chamam-me o unicórnio do mar.|Narval|Morsa|Beluga|Peixe-espada|A minha presa é um dente canino que pode passar os dois metros.
1|A minha carapaça faz parte do esqueleto.|Ando devagar em terra.|Posso viver mais de cem anos.|Tartaruga|Caracol|Caranguejo|Tatu|Não posso sair da minha carapaça.
1|As minhas impressões digitais não existem, mas o meu focinho é único.|Fui domesticado há muitos milhares de anos.|Ladro e abano a cauda.|Cão|Lobo|Raposa|Gato|O meu olfato é muitíssimo mais apurado do que o humano.
1|Nasço na água e respiro por guelras.|Mais tarde perco a cauda.|Salto e coaxo.|Rã|Salamandra|Tritão|Lagarto|Em pequena chamo-me girino.
1|Um ano meu dura apenas 88 dias.|Quase não tenho atmosfera.|Sou o planeta mais próximo do Sol.|Mercúrio|Vénus|Marte|Plutão|Mesmo assim, não sou o planeta mais quente.
1|Levo cerca de um mês a dar uma volta.|Causo as marés.|Apareço à noite com várias fases.|Lua|Sol|Vénus|Estrela Polar|Os astronautas deixaram pegadas em mim.
1|Sou invisível e ocupo um quinto do ar.|Sem mim o fogo apaga-se.|Respiras-me para viver.|Oxigénio|Azoto|Hélio|Dióxido de carbono|As plantas libertam-me na fotossíntese.
1|Apareço quando o Sol está nas tuas costas.|Preciso de gotas de água.|Tenho sete cores.|Arco-íris|Aurora boreal|Halo|Pôr do sol|Visto de um avião, posso ser um círculo completo.
0|Fui usado como moeda e como conservante.|Posso ser extraído de minas ou do mar.|Dou sabor à comida e sou branco.|Sal|Açúcar|Farinha|Pimenta|A palavra "salário" está ligada a mim.
1|Nasci num campo, verde, e fiquei dourado.|Sou moído.|Dou farinha para o pão.|Trigo|Milho|Arroz|Aveia|Cultivam-me há cerca de dez mil anos.
1|Venho dos Andes.|Cresço debaixo da terra.|Faço puré e fritos.|Batata|Cenoura|Beterraba|Mandioca|Há milhares de variedades minhas no Peru.
1|Sou um fruto, mas quase todos me tratam como legume.|Vim das Américas.|Sou vermelho e faço molho para a massa.|Tomate|Pimento|Morango|Beringela|Os europeus chegaram a desconfiar que eu era venenoso.
0|Antes de ir ao forno, tomo um banho alcalino.|Sou um pão em forma de nó.|Sou muito popular na Alemanha.|Pretzel|Croissant|Baguete|Bagel|A forma lembra braços cruzados.
1|Sou uma torre que não está direita.|Fico numa praça italiana.|Sou o campanário de uma catedral.|Torre de Pisa|Torre de Belém|Big Ben|Torre Eiffel|Galileu é associado a experiências feitas em mim, talvez sem razão.
1|Demorei séculos a ser construída, em várias fases.|Sou muito comprida e feita para defender.|Estou na China.|Grande Muralha da China|Muralha de Adriano|Muro de Berlim|Cidade Proibida|Não sou uma só parede, mas muitas.
1|Sou um antigo anfiteatro.|Recebia combates de gladiadores.|Estou em Roma.|Coliseu|Partenon|Panteão|Arena de Verona|Cabiam em mim dezenas de milhares de pessoas.
0|Fui mandada construir por um imperador em memória da esposa.|Sou feito de mármore branco.|Estou em Agra, na Índia.|Taj Mahal|Palácio de Versalhes|Alhambra|Angkor Wat|Os quatro minaretes inclinam-se ligeiramente para fora.
0|Estive escondida entre nuvens nas montanhas.|Os Incas construíram-me.|Estou no Peru.|Machu Picchu|Petra|Chichén Itzá|Teotihuacan|Um explorador americano deu-me fama mundial em 1911.
0|Sou feita de pedras enormes dispostas em círculo.|Ninguém sabe ao certo para que sirvo.|Estou numa planície de Inglaterra.|Stonehenge|Cromeleque dos Almendres|Moais da Ilha de Páscoa|Carnac|Algumas das minhas pedras vieram de muito longe.
1|Sou de pedra, muito grande, e olho quase sempre para o interior da ilha.|Fico no meio do Pacífico.|Sou uma cabeça enorme na Ilha de Páscoa.|Moai|Esfinge|Totem|Gárgula|A maioria tem também corpo, muitas vezes enterrado.
0|Nasci numa aldeia italiana chamada Vinci.|Escrevi em espelho.|Pintei "A Última Ceia".|Leonardo da Vinci|Miguel Ângelo|Rafael|Caravaggio|Desenhei máquinas voadoras muito antes dos aviões.
0|Saí de Inglaterra num navio chamado Beagle.|Observei tentilhões nas Galápagos.|Escrevi "A Origem das Espécies".|Charles Darwin|Isaac Newton|Gregor Mendel|Louis Pasteur|Demorei mais de vinte anos a publicar a ideia.
0|Nasci na Polónia e mudei-me para Paris.|Descobri o polónio e o rádio.|Ganhei dois Prémios Nobel.|Marie Curie|Ada Lovelace|Rosalind Franklin|Florence Nightingale|Os meus cadernos ainda são radioativos.
0|Estudei a queda dos corpos.|Apontei uma luneta a Júpiter e vi luas.|Fui julgado por defender que a Terra anda à volta do Sol.|Galileu|Copérnico|Kepler|Newton|Um dedo meu está exposto num museu em Florença.
1|Diz-se que uma maçã me inspirou.|Estudei a luz com um prisma.|Formulei a lei da gravitação universal.|Isaac Newton|Einstein|Galileu|Arquimedes|Também fui responsável pela Casa da Moeda inglesa.
0|Saí a gritar uma palavra grega, sem roupa, segundo a lenda.|Vivi em Siracusa.|Gritei "Eureka!".|Arquimedes|Pitágoras|Sócrates|Euclides|Diz a lenda que descobri a solução na banheira.
1|Perdi um sapato numa festa.|Vivia com uma madrasta.|A minha carruagem virava abóbora.|Cinderela|Branca de Neve|Bela|Rapunzel|Em algumas versões antigas o sapato não era de cristal.
1|Na selva, um urso ensinou-me a lei.|Fui criado por lobos.|Tenho uma pantera como amiga.|Mogli|Tarzan|Simba|Peter Pan|O meu autor foi Rudyard Kipling.
1|Tenho uma cicatriz e uma coruja.|Estudo numa escola de magia.|Jogo Quidditch.|Harry Potter|Merlim|Percy Jackson|Ron Weasley|A minha coruja chama-se Hedwig.
1|Venho de um planeta que já não existe.|Trabalho num jornal.|Uso capa vermelha e um S no peito.|Super-Homem|Batman|Capitão América|Flash|A minha fraqueza é a kryptonite.
1|Sou canalizador.|Tenho um irmão vestido de verde.|Salto em cima de cogumelos para salvar uma princesa.|Super Mario|Sonic|Luigi|Pac-Man|Comecei como "Jumpman".
1|Sou azul e corro muito depressa.|Adoro apanhar anéis.|Sou um ouriço dos videojogos.|Sonic|Mario|Crash Bandicoot|Pikachu|Nasci para ser a mascote da Sega.
1|Sou um brinquedo dinamarquês.|Os meus bonecos têm mãos em forma de pinça.|Construo-me peça a peça, com encaixes.|Lego|Playmobil|Meccano|Puzzle|O nome vem de uma expressão que significa "brincar bem".
1|Fui inventado na Hungria por um professor.|Tenho seis faces coloridas.|Roda-se até cada face ter uma só cor.|Cubo de Rubik|Dominó|Tetris|Tangram|Tenho mais de 43 triliões de combinações.
1|Sou um jogo de tabuleiro com 64 casas.|Tenho torres e cavalos.|Acabo em xeque-mate.|Xadrez|Damas|Gamão|Ludo|Há mais partidas possíveis do que átomos no universo observável.
1|Descendo de instrumentos levados por madeirenses.|Sou pequeno e tenho quatro cordas.|Fiquei famoso no Havai.|Ukulele|Bandolim|Violino|Banjo|O meu nome havaiano costuma traduzir-se por "pulga saltitante".
0|Tenho tubos, um fole e um saco.|Sou muito ouvido na Escócia e na Galiza.|Toco-me soprando para um saco.|Gaita de foles|Acordeão|Órgão|Flauta de Pã|Também há gaita em Trás-os-Montes.
1|Tenho teclas brancas e pretas.|Por dentro tenho martelos e cordas.|Os meus pianistas sentam-se num banco.|Piano|Órgão|Acordeão|Harpa|O meu nome completo era pianoforte, "suave e forte".
0|O meu corpo é de madeira comprida e toco-me soprando em círculo, na Austrália.|Sou tradicional dos povos aborígenes.|O meu som é grave e contínuo.|Didjeridu|Trombone|Fagote|Berimbau|Tradicionalmente, as térmitas ajudam a escavar o meu interior.
0|Sou um dos países mais compridos do mundo, de norte a sul.|Tenho o deserto de Atacama.|A minha capital é Santiago.|Chile|Peru|Argentina|Equador|A Ilha de Páscoa também me pertence.
0|A minha capital chama-se Antananarivo.|Tenho lémures que só existem cá.|Sou uma grande ilha ao largo de África.|Madagáscar|Maurícia|Sri Lanka|Cuba|A maioria das minhas espécies não existe em mais lado nenhum.
1|Sou feito de muitas ilhas e tenho vulcões.|O meu símbolo é um sol vermelho numa bandeira branca.|A minha capital é Tóquio.|Japão|Indonésia|Filipinas|Coreia do Sul|A minha bandeira chama-se Hinomaru.
1|Tenho um rio enorme e uma floresta imensa.|Falo português.|Tenho o Cristo Redentor.|Brasil|Angola|Moçambique|Argentina|Faço fronteira com quase todos os países sul-americanos.
0|Sou um rio que atravessa dez países.|Passo por Viena, Budapeste e Belgrado.|Deram-me uma valsa "azul".|Danúbio|Reno|Volga|Sena|Desaguo no mar Negro.
1|Sou um vulcão que adormeceu há muito.|Estou num arquipélago português.|Sou o ponto mais alto de Portugal.|Montanha do Pico|Serra da Estrela|Teide|Pico Ruivo|Tenho 2351 metros de altitude.
1|Sou um mar onde quase nada vive.|Tenho tanto sal que as pessoas flutuam.|Fico entre Israel e a Jordânia.|Mar Morto|Mar Vermelho|Mar Negro|Mar Cáspio|As minhas margens são o ponto mais baixo em terra firme.
0|Cheguei à Índia pelo mar.|Parti de Lisboa em 1497.|O meu nome está numa ponte sobre o Tejo.|Vasco da Gama|Bartolomeu Dias|Fernão de Magalhães|Infante D. Henrique|Há uma cratera na Lua com o meu nome.
1|A minha cauda serve de cobertor e quase só como uma planta.|Vivo nas montanhas da China.|Sou preto e branco.|Panda-gigante|Urso-polar|Guaxinim|Coala|Passo grande parte do dia a comer bambu.
1|As minhas asas batem tão depressa que zumbem.|Consigo voar para trás.|Sou uma ave minúscula que bebe néctar.|Beija-flor|Pardal|Andorinha|Canário|O meu coração pode bater mais de mil vezes por minuto.
1|Chamo-me como um deus romano da guerra.|Tenho o maior vulcão conhecido do Sistema Solar.|Chamam-me o planeta vermelho.|Marte|Vénus|Júpiter|Mercúrio|A cor vem de óxidos de ferro, como a ferrugem.
0|Sou uma cidade que já teve três nomes famosos.|Fico em dois continentes.|Sou a maior cidade da Turquia.|Istambul|Ancara|Atenas|Cairo|Já fui Bizâncio e Constantinopla.
`;
// Ordenar: k|pergunta|1.º|2.º|3.º|4.º|sabias que
const ORDEM = `
1|Do mais pequeno para o maior planeta|Mercúrio|Marte|Terra|Júpiter|Caberiam mais de mil Terras dentro de Júpiter.
1|Do mais perto para o mais longe do Sol|Vénus|Terra|Marte|Saturno|A luz chega a Saturno em cerca de 80 minutos.
1|Do animal mais leve para o mais pesado|Beija-flor|Gato|Cavalo|Baleia-azul|Um beija-flor pequeno pesa menos que uma moeda.
1|Do mais lento para o mais rápido|Caracol|Pessoa a caminhar|Chita|Falcão-peregrino a mergulhar|O falcão pode passar os 300 km/h.
0|Do acontecimento mais antigo para o mais recente|Construção da Grande Pirâmide|Fundação de Roma|Chegada à América por Colombo|Chegada à Lua|Entre a primeira e a segunda passam quase dois mil anos.
0|Invenções, da mais antiga para a mais recente|Imprensa de Gutenberg|Telefone|Avião|Internet|Do primeiro voo à chegada à Lua passaram só 66 anos.
1|Do edifício ou monumento mais baixo para o mais alto|Cristo Redentor|Estátua da Liberdade|Torre Eiffel|Burj Khalifa|Conta-se o Cristo com 38 m e a Liberdade, com pedestal, com 93 m.
0|Do país menos para o mais populoso|Portugal|Espanha|Brasil|Índia|A Índia ultrapassou a China por volta de 2023.
1|Do menos fundo para o mais fundo|Piscina olímpica|Canal da Mancha|Mar Mediterrâneo|Fossa das Marianas|A fossa passa dos 10 km de profundidade.
0|Do autor mais antigo para o mais recente|Homero|Dante|Camões|Fernando Pessoa|Entre Homero e Pessoa passam mais de 2500 anos.
1|Arco-íris: de fora para dentro|Vermelho|Amarelo|Verde|Violeta|Num arco-íris duplo, o segundo tem as cores invertidas.
0|Do metal com ponto de fusão mais baixo para o mais alto|Mercúrio|Chumbo|Ouro|Tungsténio|O tungsténio aguenta mais de 3400 °C.
1|Ordena pelo número de patas, de menos para mais|Galinha|Cão|Formiga|Aranha|As centopeias nunca têm exatamente cem patas.
1|Ordena pelo número de lados, de menos para mais|Triângulo|Quadrado|Pentágono|Hexágono|Os favos das abelhas são hexágonos.
1|Ordena pela duração, da mais curta para a mais longa|Segundo|Minuto|Hora|Dia|Os relógios atómicos definem o segundo.
1|Ordena pela duração, da mais curta para a mais longa|Semana|Mês|Década|Século|Um milénio são dez séculos.
1|Ordena pelo tempo de gestação, do mais curto para o mais longo|Rato|Gato|Pessoa|Elefante|A elefanta leva quase dois anos.
1|Ordena por altura do animal adulto, do mais baixo para o mais alto|Gato|Cabra|Cavalo|Girafa|Só o pescoço da girafa pode medir cerca de dois metros.
1|Ordena por tamanho, do menor para o maior|Átomo|Célula|Formiga|Elefante|Numa só célula há muitos biliões de átomos.
1|Ordena por tamanho, do menor para o maior|Lua|Terra|Júpiter|Sol|No Sol caberiam mais de um milhão de Terras.
1|Ordena as notas musicais, da mais grave para a mais aguda na mesma escala|Dó|Mi|Sol|Si|Há sete notas antes de voltar ao dó.
1|Ordena pela área, do continente menor para o maior|Oceânia|Europa|África|Ásia|A Ásia ocupa quase um terço das terras emersas.
1|Ordena pela área, do país menor para o maior|Vaticano|Portugal|França|Rússia|A Rússia tem onze fusos horários.
0|Ordena pela área, do país menor para o maior|Índia|Austrália|Brasil|Canadá|O Canadá é o segundo maior país do mundo.
0|Ordena pela população, do país menos para o mais populoso|Islândia|Portugal|Itália|Estados Unidos|A Islândia tem menos gente do que muitas cidades.
0|Ordena pela área do oceano, do menor para o maior|Ártico|Índico|Atlântico|Pacífico|O Pacífico é maior do que todas as terras juntas.
0|Ordena por altitude, da montanha mais baixa para a mais alta|Pico|Monte Branco|Kilimanjaro|Evereste|O Evereste ainda cresce uns milímetros por ano.
0|Ordena por altura, da estrutura mais baixa para a mais alta|Torre de Pisa|Big Ben|Grande Pirâmide de Gizé|Torre Eiffel|A Grande Pirâmide tinha originalmente cerca de 146 m.
0|Ordena por data de inauguração, da mais antiga para a mais recente|Estátua da Liberdade|Torre Eiffel|Cristo Redentor|Ópera de Sydney|A Liberdade é de 1886 e a Ópera de 1973.
0|Ordena da mais antiga para a mais recente|Stonehenge|Coliseu de Roma|Machu Picchu|Taj Mahal|Stonehenge começou há cerca de 5000 anos.
0|Ordena do período mais antigo para o mais recente|Pré-História|Antiguidade|Idade Média|Idade Moderna|A escrita marca o fim da Pré-História.
0|Ordena os acontecimentos, do mais antigo para o mais recente|Independência dos EUA|Revolução Francesa|Primeira Guerra Mundial|Queda do Muro de Berlim|Vão de 1776 a 1989.
0|Ordena os acontecimentos portugueses, do mais antigo para o mais recente|Tratado de Zamora|Batalha de Aljubarrota|Terramoto de Lisboa|Revolução dos Cravos|Vão de 1143 a 1974.
0|Ordena as invenções, da mais antiga para a mais recente|Roda|Bússola|Máquina a vapor|Computador eletrónico|A roda terá surgido há mais de 5000 anos.
0|Ordena as invenções, da mais antiga para a mais recente|Telégrafo|Telefone|Rádio|Televisão|Em menos de um século o mundo passou de fios a imagens.
0|Ordena por ano de lançamento, do mais antigo para o mais recente|Televisão a cores|Telemóvel|World Wide Web|iPhone|O iPhone é de 2007.
1|Ordena os filmes por estreia, do mais antigo para o mais recente|Branca de Neve|O Rei Leão|À Procura de Nemo|Frozen|Vão de 1937 a 2013.
1|Ordena os filmes por estreia, do mais antigo para o mais recente|Toy Story|Shrek|Ratatui|Encanto|Toy Story é de 1995 e Encanto de 2021.
0|Ordena os filmes por estreia, do mais antigo para o mais recente|Tubarão|E.T.|Parque Jurássico|Avatar|Os três primeiros são de Spielberg.
0|Ordena os músicos por nascimento, do mais antigo para o mais recente|Bach|Mozart|Beethoven|Chopin|Bach teve vinte filhos.
0|Ordena os pintores por nascimento, do mais antigo para o mais recente|Leonardo da Vinci|Rembrandt|Monet|Picasso|Vão do século XV ao XIX.
0|Ordena por nascimento, do mais antigo para o mais recente|Júlio César|Carlos Magno|Napoleão|Churchill|Vão de cerca de 100 a.C. a 1874.
1|Ordena pelo número de jogadores de cada equipa em campo, de menos para mais|Basquetebol|Voleibol|Andebol|Futebol|São 5, 6, 7 e 11.
1|Ordena pelo tamanho da bola, da menor para a maior|Ténis de mesa|Ténis|Andebol|Basquetebol|A bola de ténis de mesa tem 4 cm.
0|Ordena pela distância da prova, da mais curta para a mais longa|Estafeta 4x100|Milha|Meia-maratona|Maratona|A milha são cerca de 1609 metros.
0|Ordena pelo número de cordas, de menos para mais|Violino|Guitarra clássica|Harpa de concerto|Piano|O piano tem mais de duzentas cordas.
1|Ordena por temperatura, da mais fria para a mais quente|Gelo a derreter|Corpo humano|Água a ferver|Lava|A lava pode passar os 1000 °C.
0|Ordena por velocidade, da mais lenta para a mais rápida|Avião de passageiros|Som no ar|Terra à volta do Sol|Luz|A Terra viaja a cerca de 30 km por segundo.
1|Ordena por velocidade, do mais lento para o mais rápido|Tartaruga|Galinha|Cavalo a galope|Chita|A chita só aguenta o sprint durante poucos segundos.
0|Ordena pela vida típica, da mais curta para a mais longa|Rato|Cão|Elefante|Tartaruga-das-galápagos|Algumas tartarugas passaram os 150 anos.
1|Ordena as quantidades, da menor para a maior|Par|Meia dúzia|Dezena|Dúzia|Contar à dúzia é um hábito muito antigo.
1|Ordena o ciclo da borboleta, do início para o fim|Ovo|Lagarta|Crisálida|Borboleta|A lagarta quase só come.
1|Ordena as estações a partir de janeiro em Portugal, por ordem de início|Primavera|Verão|Outono|Inverno|No hemisfério sul é ao contrário.
1|Ordena os meses pela ordem no calendário|Março|Junho|Setembro|Dezembro|Setembro vem de "sete": o ano romano começava em março.
1|Ordena pelo alfabeto grego, da primeira para a última|Alfa|Beta|Delta|Ómega|A palavra "alfabeto" junta as duas primeiras.
0|Ordena os algarismos romanos, do menor para o maior valor|L|C|D|M|Valem 50, 100, 500 e 1000.
1|Ordena as unidades, da menor para a maior|Milímetro|Centímetro|Metro|Quilómetro|Um quilómetro tem um milhão de milímetros.
0|Ordena pela dureza na escala de Mohs, do mais mole para o mais duro|Talco|Calcite|Quartzo|Diamante|Friedrich Mohs criou a escala em 1812.
0|Ordena pelo número atómico, do menor para o maior|Hidrogénio|Carbono|Ferro|Ouro|São 1, 6, 26 e 79.
1|Ordena pelo número de habitantes, da menos para a mais populosa|Aldeia|Vila|Cidade|Metrópole|A região de Tóquio tem dezenas de milhões de pessoas.
1|Ordena pelo comprimento do animal adulto, do mais curto para o mais longo|Joaninha|Rato|Crocodilo|Baleia-azul|A baleia-azul pode chegar aos 30 metros.
`;
// Quem do grupo (só no público Amigos)
const QUEM = ['Quem sobreviveria mais tempo numa ilha deserta?', 'Quem chega sempre atrasado?', 'Quem ganharia um concurso de cultura geral na televisão?', 'Quem adormece primeiro numa festa?', 'Quem seria o primeiro a fugir num filme de terror?', 'Quem gasta mais tempo a escolher no menu?', 'Quem tem mais probabilidade de ficar famoso?', 'Quem perde o telemóvel mais vezes?', 'Quem seria o melhor detetive?', 'Quem fala sozinho?', 'Quem adotaria dez gatos?', 'Quem daria o melhor presidente?'];
