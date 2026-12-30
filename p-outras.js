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
`;
// Quem do grupo (só no público Amigos)
const QUEM = ['Quem sobreviveria mais tempo numa ilha deserta?', 'Quem chega sempre atrasado?', 'Quem ganharia um concurso de cultura geral na televisão?', 'Quem adormece primeiro numa festa?', 'Quem seria o primeiro a fugir num filme de terror?', 'Quem gasta mais tempo a escolher no menu?', 'Quem tem mais probabilidade de ficar famoso?', 'Quem perde o telemóvel mais vezes?', 'Quem seria o melhor detetive?', 'Quem fala sozinho?', 'Quem adotaria dez gatos?', 'Quem daria o melhor presidente?'];
