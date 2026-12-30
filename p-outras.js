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
HIS|0|Em 1947, um computador avariou por causa de um inseto verdadeiro.|V|A traça foi colada no registo; a palavra "bug" para avarias já se usava antes.
GEO|1|A Austrália é mais larga do que o diâmetro da Lua.|V|Cerca de 4000 km contra 3475 km.
GEO|1|A Rússia é maior do que Plutão em área de superfície.|F|Já se disse que sim, mas Plutão tem cerca de 17,7 milhões de km², contra 17,1 da Rússia.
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
ART|0|Van Gogh cortou as duas orelhas.|F|Cortou só uma, a esquerda, e há dúvidas se toda ou em parte.
ART|1|Beethoven nasceu já completamente surdo.|F|Foi perdendo a audição em adulto.
ART|0|A Estátua da Liberdade tem uma estrutura interior projetada por Gustave Eiffel.|V|O mesmo engenheiro da torre de Paris.
ART|0|A Sagrada Família, em Barcelona, começou a ser construída no século XX.|F|As obras começaram em 1882.
ART|1|Um violino normal tem seis cordas.|F|Tem quatro.
ART|0|Mozart começou a compor em criança, por volta dos cinco anos.|V|Aos seis já tocava para a realeza.
ECR|1|O primeiro filme do Mickey com som sincronizado foi "O Barco a Vapor Willie".|V|Estreou em 1928.
ECR|1|Em "Frozen", a irmã que tem poderes de gelo é a Anna.|F|É a Elsa.
ECR|0|"Branca de Neve e os Sete Anões" foi a primeira longa-metragem de animação da Disney.|V|Estreou em 1937.
ECR|0|Sherlock Holmes diz "Elementar, meu caro Watson" nos livros originais.|F|A frase exata popularizou-se depois, fora dos livros de Conan Doyle.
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
GEO|1|Portugal continental só faz fronteira terrestre com um país.|V|É a Espanha, numa das fronteiras mais antigas da Europa.
GEO|1|A Suíça tem uma costa no mar Mediterrâneo.|F|Não tem mar, mas tem muitos lagos grandes.
GEO|1|O Rio de Janeiro é a capital do Brasil.|F|É Brasília, inaugurada em 1960.
GEO|1|A bandeira do Nepal não é retangular.|V|É formada por dois triângulos sobrepostos.
GEO|1|A bandeira da Suíça é uma cruz vermelha sobre fundo branco.|F|É ao contrário: cruz branca sobre fundo vermelho.
GEO|0|O Canadá é o país com a linha de costa mais comprida do mundo.|V|Muito se deve às suas milhares de ilhas.
GEO|0|A China, por ser enorme, tem cinco horas oficiais diferentes.|F|Usa oficialmente uma só, a de Pequim.
GEO|0|Contando os territórios ultramarinos, a França é o país com mais fusos horários.|V|Chegam a ser uma dúzia, ou mais.
GEO|1|O rio Nilo corre de norte para sul.|F|Corre para norte e desagua no Mediterrâneo.
GEO|0|A Holanda é o outro nome oficial de todo o país dos Países Baixos.|F|Holanda é apenas uma parte, com duas províncias.
CIE|1|Uma pena e um martelo caem ao mesmo tempo na Lua.|V|Um astronauta da Apollo 15 fez a experiência em frente às câmaras.
CIE|0|O som viaja mais depressa na água do que no ar.|V|É mais de quatro vezes mais rápido.
CIE|1|O coração de um adulto bate só cerca de mil vezes por dia.|F|São cerca de cem mil batimentos.
CIE|1|A pele é o maior órgão do corpo humano.|V|Num adulto pode cobrir perto de dois metros quadrados.
CIE|0|A língua tem zonas separadas, e cada uma só sente um sabor.|F|Os vários sabores são sentidos em toda a língua.
CIE|1|Uma criança tem mais dentes de leite do que um adulto tem definitivos.|F|São normalmente 20 de leite e até 32 definitivos.
CIE|1|A água do mar ferve exatamente à mesma temperatura que a água pura.|F|O sal faz subir um pouco o ponto de ebulição.
CIE|0|Vénus roda sobre si próprio no sentido contrário ao da Terra.|V|Lá o Sol nasce a oeste.
CIE|0|Um dia em Vénus dura mais do que um ano em Vénus.|V|Roda sobre si mais devagar do que dá a volta ao Sol.
CIE|0|O ouro enferruja quando fica muito tempo na água do mar.|F|Quase não reage, por isso há tesouros que saem a brilhar.
CIE|1|Espirrar de olhos abertos faz os olhos saltarem das órbitas.|F|É um mito: fechar os olhos é só um reflexo.
CIE|0|O ser humano adulto tem mais de 600 músculos.|V|Sorrir e franzir a testa põe vários a trabalhar.
HIS|1|Os romanos usavam urina para ajudar a lavar roupa.|V|Ao envelhecer liberta amoníaco, que tira gordura.
HIS|0|A Universidade de Oxford já dava aulas antes de existirem as pirâmides astecas de Tenochtitlán.|V|Ensina-se em Oxford desde o século XI; a cidade asteca é de 1325.
HIS|0|Cleópatra viveu mais perto, no tempo, da chegada à Lua do que da construção da Grande Pirâmide.|V|Separam-na cerca de 2500 anos das pirâmides e 2000 da Lua.
HIS|1|Os vikings usavam capacetes com cornos nas batalhas.|F|Não há provas disso; a imagem popularizou-se no século XIX.
HIS|1|Os primeiros Jogos Olímpicos modernos realizaram-se em Paris.|F|Foram em Atenas, em 1896.
HIS|0|O Titanic afundou na sua primeira viagem.|V|Foi em abril de 1912.
HIS|0|A Guerra dos Cem Anos durou exatamente cem anos.|F|Durou 116, com várias pausas.
HIS|0|Portugal foi o último país do mundo a abolir a pena de morte.|F|Foi dos primeiros: aboliu-a para crimes civis em 1867.
HIS|1|Os relógios de pulso existem desde o tempo dos romanos.|F|Os romanos usavam relógios de sol e de água.
HIS|1|No antigo Egito os gatos eram muito estimados.|V|Muitos foram mumificados.
HIS|0|O fecho de correr foi inventado antes do ano 1000.|F|Desenvolveu-se entre o fim do século XIX e o início do XX.
NAT|1|Os flamingos nascem já cor-de-rosa.|F|As crias são cinzentas ou brancas.
NAT|1|Os pandas-vermelhos são a mesma espécie que os pandas-gigantes, só que em bebés.|F|São animais diferentes e nem sequer parentes próximos.
NAT|1|As lontras-marinhas podem dar as mãos para não se afastarem a dormir.|V|Também se enrolam em algas como âncora.
NAT|0|Os vombates fazem cocó em forma de cubos.|V|A forma nasce no intestino e ajuda a marcar território.
NAT|1|Os corvos conseguem reconhecer caras de pessoas.|V|Em experiências lembraram-se de quem os incomodou durante anos.
NAT|0|Há uma alforreca capaz de voltar à fase jovem.|V|Chama-se Turritopsis dohrnii.
NAT|1|Os polvos têm o sangue azul.|V|Usam cobre em vez de ferro para transportar o oxigénio.
NAT|1|Todas as abelhas morrem depois de picar.|F|Sobretudo as abelhas-do-mel deixam o ferrão; outras podem picar várias vezes.
NAT|1|Os zangões das abelhas não têm ferrão.|V|O ferrão é um órgão que só as fêmeas possuem.
NAT|1|Os leões são os maiores felinos do mundo.|F|O tigre costuma ser maior.
NAT|0|Os coalas têm impressões digitais parecidas com as nossas.|V|Mesmo ao microscópio é difícil distingui-las.
NAT|1|As toupeiras são completamente cegas.|F|Têm olhos muito pequenos e distinguem a luz.
NAT|1|Os tubarões têm um esqueleto de ossos duros, como o do atum.|F|É de cartilagem, o material flexível das nossas orelhas.
NAT|1|As plantas carnívoras só se alimentam de insetos e não fazem fotossíntese.|F|Fazem fotossíntese; os insetos dão-lhes sobretudo nutrientes.
NAT|0|A banana nasce numa planta que é, na verdade, uma erva gigante.|V|O que parece tronco são folhas enroladas.
ART|1|A arte rupestre do vale do Côa fica em Portugal.|V|São sobretudo gravuras, feitas na rocha ao ar livre.
ART|1|O azulejo português é sempre azul e branco.|F|Há azulejos de muitas cores.
ART|1|Uma guitarra portuguesa tem doze cordas.|V|Estão agrupadas em seis pares.
ART|0|O fado foi reconhecido pela UNESCO como Património Imaterial da Humanidade.|V|O reconhecimento chegou em 2011.
ART|0|"O Grito" foi pintado por Salvador Dalí.|F|É do norueguês Edvard Munch.
ART|1|Misturando tinta azul com tinta amarela obtém-se verde.|V|Com luzes a mistura funciona de outra maneira.
ART|0|José Saramago recebeu o Prémio Nobel da Literatura.|V|Foi em 1998.
ART|1|A Torre Eiffel tem a mesma altura no verão e no inverno.|F|O ferro dilata com o calor e a torre cresce vários centímetros.
ART|0|O quadro "A Noite Estrelada" mostra o céu visto por Van Gogh de uma janela em Paris.|F|Foi inspirado na vista do quarto em Saint-Rémy, no sul de França.
ECR|1|O Shrek é um ogre verde que vive num pântano.|V|O nome vem de uma palavra que significa medo ou susto.
ECR|1|Em "Toy Story", o Buzz Lightyear sabe desde o início que é um brinquedo.|F|Acredita ser um verdadeiro patrulheiro espacial.
ECR|0|Os Minions apareceram pela primeira vez em "Gru, o Maldisposto".|V|O filme estreou em 2010.
ECR|0|Walt Disney deu a primeira voz ao Mickey.|V|Fez a voz do rato durante quase vinte anos.
ECR|1|Os Simpsons têm a pele amarela.|V|A cor ajuda a série a saltar à vista quando se muda de canal.
ECR|1|O Super Mario é um eletricista.|F|É conhecido como canalizador.
ECR|0|O Pikachu é um Pokémon do tipo fogo.|F|É do tipo elétrico.
DES|1|No judo, o cinturão branco é o dos atletas mais experientes.|F|É o dos principiantes.
DES|0|A corda de saltar já foi modalidade dos Jogos Olímpicos.|F|O que já foi olímpico foi o jogo da corda, a puxar.
DES|0|Já houve medalhas olímpicas para pintura e literatura.|V|Entre 1912 e 1948 houve concursos de arte.
DES|1|No bowling joga-se com nove pinos na versão mais comum.|F|São dez.
DES|1|Carlos Lopes ganhou a maratona olímpica para Portugal.|V|Foi em Los Angeles, em 1984.
DES|0|O voleibol é um desporto em que a bola não pode tocar na rede no serviço.|F|Desde há anos o serviço pode roçar a rede.
COM|1|O pão de ló leva muitos ovos.|V|É o ar batido nos ovos que o faz crescer.
COM|1|O pastel de nata nasceu ligado aos conventos e a Belém.|V|Os Pastéis de Belém vendem-se desde 1837.
COM|0|O ketchup já foi vendido como remédio.|V|No século XIX houve comprimidos de tomate para a digestão.
COM|1|O queijo da Serra da Estrela é feito com leite de vaca.|F|É feito com leite de ovelha.
COM|1|O morango tem as sementes do lado de fora.|V|Cada pontinho é, na verdade, um pequeno fruto com a sua semente.
COM|0|Os amendoins crescem no topo de árvores altas.|F|Crescem debaixo da terra, numa planta rasteira.
COM|1|O tofu é feito a partir de leite de vaca.|F|É feito a partir de soja.
COM|0|A baunilha vem de uma orquídea.|V|As vagens são o fruto dessa planta.
GEO|0|A França tem uma fronteira terrestre mais comprida com o Brasil do que com Espanha.|V|A fronteira da Guiana Francesa com o Brasil passa os 700 km.
GEO|0|O ponto mais alto de Espanha fica na cordilheira dos Pirenéus.|F|É o Teide, um vulcão na ilha de Tenerife.
GEO|0|Há uma ilha dentro de um lago que está numa ilha que está noutro lago.|V|No Canadá, na ilha Victoria, há um caso destes, com ainda mais camadas.
GEO|0|O Japão é formado por cerca de cem ilhas.|F|Uma contagem de 2023 registou mais de 14 000.
GEO|1|O Sara sempre foi um deserto desde que existem seres humanos.|F|Há poucos milhares de anos tinha lagos, pastagens e hipopótamos.
GEO|0|Istambul é a capital da Turquia.|F|É Ancara, embora Istambul seja muito maior.
GEO|0|Há um país na Europa cujo chefe de Estado é em parte um bispo estrangeiro.|V|Em Andorra, um dos dois copríncipes é o bispo de Urgel.
GEO|0|A cidade mais povoada do mundo dentro dos seus limites administrativos é Tóquio.|F|Municípios como Chongqing, na China, têm muito mais habitantes nos seus limites.
GEO|1|Na Noruega há sítios onde o Sol não se põe durante semanas no verão.|V|É o chamado sol da meia-noite, acima do Círculo Polar Ártico.
GEO|1|Há um país onde se conduz pela esquerda num lado da fronteira e pela direita no outro.|V|Acontece, por exemplo, entre a Tailândia e o Laos, com cruzamentos para trocar de lado.
GEO|0|O Lago Baikal guarda cerca de um quinto da água doce líquida à superfície da Terra.|V|É o lago mais fundo do mundo, com mais de 1600 metros.
GEO|0|A Austrália não tem nenhum vulcão ativo.|F|Há vulcões ativos no seu território, na ilha Heard.
GEO|0|Reno, no estado do Nevada, fica mais a oeste do que Los Angeles.|V|A costa da Califórnia inclina-se muito para leste à medida que desce.
CIE|0|Uma colher de chá de matéria de uma estrela de neutrões pesaria tanto como um carro.|F|Pesaria milhares de milhões de toneladas.
CIE|0|O vidro é feito sobretudo a partir de areia.|V|A sílica da areia funde a temperaturas muito altas.
CIE|0|Há mais formas de baralhar um baralho de cartas do que átomos na Terra.|V|São cerca de 8 seguido de 67 algarismos.
CIE|1|O fogo precisa de oxigénio ou de outro gás que o substitua para arder.|V|Por isso uma tampa apaga uma frigideira em chamas.
CIE|0|Uma nuvem de tempo bom pode pesar centenas de toneladas.|V|São gotículas minúsculas espalhadas por um volume enorme.
CIE|1|Os astronautas flutuam na estação espacial porque lá não há gravidade.|F|A gravidade é quase 90% da nossa; estão é em queda livre permanente.
CIE|0|O Sol perde milhões de toneladas de massa a cada segundo.|V|Transforma-a em energia, cerca de quatro milhões de toneladas por segundo.
CIE|0|O estômago produz um ácido capaz de dissolver alguns metais.|V|O ácido clorídrico ataca, por exemplo, o zinco.
CIE|1|O cérebro sente dor quando é tocado.|F|Não tem recetores de dor, e há operações feitas com a pessoa acordada.
CIE|0|As impressões digitais de gémeos verdadeiros são iguais.|F|Formam-se ainda no útero e acabam por ficar diferentes.
CIE|0|O mercúrio é o único metal líquido à temperatura ambiente por volta dos 20 graus.|V|O gálio só derrete a cerca de 30 graus, na palma da mão.
CIE|1|Um quilo de ferro pesa mais do que um quilo de algodão.|F|Pesam o mesmo; o algodão só ocupa muito mais espaço.
CIE|0|A maior parte do oxigénio que respiramos é produzida pelas florestas tropicais.|F|Grande parte vem do plâncton dos oceanos.
HIS|0|A Universidade de Coimbra tem uma biblioteca onde vivem morcegos.|V|Na Biblioteca Joanina ajudam a comer os insetos que estragam os livros.
HIS|0|Em 1932 o exército australiano fez uma campanha contra emas e ganhou facilmente.|F|As aves dispersavam e resistiam; a operação foi um fiasco.
HIS|0|Houve uma inundação de melaço que matou pessoas numa cidade americana.|V|Aconteceu em Boston, em 1919, quando um tanque gigante rebentou.
HIS|0|Na Idade Média o garfo já era comum em todas as mesas da Europa.|F|Generalizou-se muito mais tarde; comia-se com faca, colher e dedos.
HIS|0|A guerra mais curta de que há registo durou menos de uma hora.|V|Opôs o Reino Unido a Zanzibar, em 1896.
HIS|0|O Parlamento da Islândia tem raízes numa assembleia criada por volta do ano 930.|V|O Althing reunia ao ar livre, em Thingvellir.
HIS|0|Antes dos despertadores, em Inglaterra havia quem ganhasse a vida a acordar os outros.|V|Batiam nas janelas com varas ou disparavam ervilhas.
HIS|0|O Big Ben é o nome da torre do relógio de Londres.|F|É a alcunha do sino; a torre chama-se Elizabeth Tower.
HIS|0|As estátuas gregas e romanas eram deixadas em mármore branco.|F|Muitas eram pintadas com cores vivas.
HIS|0|O Código de Hamurabi, um dos conjuntos de leis mais antigos, foi escrito em papel.|F|Está gravado numa grande pedra escura, hoje no Louvre.
HIS|0|A tulipa chegou a valer tanto como uma casa nos Países Baixos.|V|Foi a febre das tulipas, no século XVII.
HIS|0|D. Sebastião desapareceu em combate com apenas 24 anos.|V|Foi em Alcácer-Quibir, no norte de África, em 1578.
HIS|0|O Tratado de Tordesilhas dividiu o mundo por descobrir entre Portugal e França.|F|Foi entre Portugal e Castela, em 1494.
NAT|0|Os ursos-polares têm a pele preta por baixo do pelo.|V|O pelo nem sequer é branco: é translúcido.
NAT|0|Há rãs que conseguem sobreviver parcialmente congeladas.|V|A rã-da-floresta, na América do Norte, descongela na primavera.
NAT|0|Os tardígrados já sobreviveram a uma viagem exposta ao espaço.|V|Aconteceu numa missão europeia, em 2007.
NAT|1|Os porcos conseguem suar muito, por isso se diz suar como um porco.|F|Quase não suam; rebolam na lama para arrefecer.
NAT|1|Os gatos adultos miam sobretudo para falar com outros gatos.|F|Miam muito mais para chamar a atenção das pessoas.
NAT|0|Há peixes que mudam de sexo ao longo da vida.|V|Acontece em várias espécies, como alguns bodiões.
NAT|1|Uma minhoca cortada ao meio dá sempre duas minhocas.|F|Na melhor hipótese só a parte com a cabeça recupera.
NAT|1|Os pinguins têm joelhos.|V|Estão escondidos dentro do corpo, debaixo das penas.
NAT|0|As árvores de uma floresta podem estar ligadas entre si por fungos nas raízes.|V|Por essas redes podem passar açúcares e outras substâncias.
NAT|0|O maior ser vivo conhecido em área é uma baleia.|F|Há ervas marinhas e fungos que, como um só indivíduo, ocupam quilómetros quadrados.
NAT|1|Os esquilos hibernam todos durante o inverno inteiro.|F|Muitos continuam ativos e vão buscar a comida que guardaram.
NAT|1|As cabras têm as pupilas retangulares.|V|Ajuda-as a vigiar os predadores num campo muito largo.
NAT|0|Os morcegos-vampiros partilham sangue com companheiros que não conseguiram comer.|V|E têm mais tendência para ajudar quem já os ajudou.
ART|0|A Mona Lisa é um quadro enorme, com vários metros de altura.|F|Tem apenas cerca de 77 por 53 centímetros.
ART|0|O Hino Nacional português foi composto como resposta ao Ultimato inglês.|V|"A Portuguesa" é de 1890, com música de Alfredo Keil.
ART|0|O saxofone é feito de metal, mas pertence à família das madeiras.|V|O som nasce numa palheta, como no clarinete.
ART|1|Há instrumentos musicais que se tocam sem lhes tocar.|V|O teremim responde ao movimento das mãos no ar.
ART|0|Vivaldi era padre.|V|Chamavam-lhe o padre ruivo.
ART|0|A Vénus de Milo foi encontrada já sem braços.|V|Apareceu numa ilha grega em 1820.
ART|0|O quadro "A Persistência da Memória", dos relógios moles, é de Joan Miró.|F|É de Salvador Dalí, que o pintou em 1931.
ART|0|Os Beatles sabiam todos ler música quando começaram.|F|Aprenderam sobretudo de ouvido.
ART|0|O pintor Monet ficou com problemas de visão que lhe alteraram as cores.|V|Tinha cataratas e acabou por ser operado.
ART|0|A música "Parabéns a Você" nasceu como canção de bons dias numa escola.|V|Era cantada a crianças pelas irmãs Hill, nos Estados Unidos.
ART|0|Tchaikovsky escreveu "O Quebra-Nozes" para ser uma ópera.|F|É um bailado, estreado em 1892.
ART|0|A Capela dos Ossos fica em Coimbra.|F|É em Évora, junto à igreja de São Francisco.
ECR|0|Os fantasmas do Pac-Man comportam-se todos exatamente da mesma maneira.|F|Cada um tem a sua estratégia de perseguição.
ECR|0|O rugido atual do leão no genérico da MGM inclui sons de tigre.|V|Nos anos 80 o som foi refeito com tigres, considerados mais ameaçadores.
ECR|0|O primeiro filme de "Toy Story" foi a primeira longa-metragem feita toda em computador.|V|Estreou em 1995.
ECR|1|A voz original do Burro, em "Shrek", é de Eddie Murphy.|V|Muitas das suas falas foram improvisadas.
ECR|0|A série "Os Simpsons" começou em episódios curtinhos dentro de outro programa.|V|Era o "The Tracey Ullman Show", em 1987.
ECR|0|O Mickey Mouse ia chamar-se Mortimer.|V|Conta-se que a mulher de Walt Disney preferiu Mickey.
ECR|0|Nintendo significa "grande bigode" em japonês.|F|Costuma ser traduzido por algo como deixar a sorte ao céu.
ECR|0|O videojogo Tetris foi criado no Japão.|F|Foi criado em Moscovo, em 1984, por Alexey Pajitnov.
ECR|1|Os rebuçados que o E.T. segue no filme são M&M.|F|São Reese's Pieces; a marca dos M&M não entrou no filme.
ECR|0|A primeira emissão regular de televisão em Portugal foi a cores.|F|A RTP começou a preto e branco em 1957; a cor chegou em 1980.
ECR|0|O boneco Yoda foi manipulado e teve voz de Frank Oz.|V|O mesmo artista deu voz à Miss Piggy.
ECR|0|No filme "Psico", o sangue do chuveiro era molho de tomate.|F|Era xarope de chocolate, que ficava bem a preto e branco.
DES|0|Uma partida de ténis profissional já durou mais de onze horas.|V|Isner e Mahut, em Wimbledon, em 2010, ao longo de três dias.
DES|0|Na primeira maratona olímpica a distância já era de 42,195 km.|F|Em 1896 eram cerca de 40 km; o valor atual vem de Londres 1908.
DES|1|No hipismo olímpico, homens e mulheres competem uns contra os outros.|V|É das poucas modalidades olímpicas sem separação por sexo.
DES|0|No xadrez, o rei pode capturar outra peça.|V|Só não pode mover-se para uma casa atacada.
DES|0|Portugal foi campeão europeu de futebol em 2004.|F|Perdeu a final com a Grécia; o título chegou em 2016.
DES|0|O corta-mato já foi modalidade olímpica.|V|A última vez foi em Paris, em 1924, num dia de calor extremo.
DES|0|Uma bola de basebol oficial é feita só de plástico maciço.|F|Tem um núcleo de cortiça e borracha, fio enrolado e couro.
DES|0|O surf é modalidade olímpica.|V|Estreou-se em Tóquio, em 2021.
DES|0|No sumo, o lutador perde se tocar no chão com qualquer coisa além das solas dos pés.|V|Também perde se sair do círculo.
DES|0|Os primeiros Jogos Olímpicos de inverno realizaram-se na Suíça.|F|Foram em Chamonix, em França, em 1924.
DES|0|O badminton usa uma bola de borracha.|F|Usa um volante, muitas vezes feito com penas de ganso.
DES|1|A camisola amarela da Volta a França deve a cor ao jornal que organizava a prova.|V|O jornal L'Auto era impresso em papel amarelo.
COM|0|As maçãs flutuam na água porque têm muito ar no interior.|V|Cerca de um quarto do seu volume é ar.
COM|0|A canela e a noz-moscada vêm da mesma árvore.|F|A canela é casca; a noz-moscada é a semente de outra árvore.
COM|0|A noz-moscada e o macis vêm do mesmo fruto.|V|O macis é a rede vermelha que envolve a semente.
COM|0|O croquete foi inventado em Portugal.|F|A palavra e a receita chegaram de França.
COM|0|Está provado que as batatas fritas nasceram em Paris.|F|A origem é disputada entre belgas e franceses.
COM|1|O pepino é um fruto, do ponto de vista botânico.|V|Tem sementes e nasce de uma flor.
COM|0|As amêndoas são sementes de um fruto parente do pêssego.|V|São da mesma família das cerejas e das ameixas.
COM|0|O café descafeinado não tem absolutamente nenhuma cafeína.|F|Fica sempre uma pequena quantidade.
COM|0|O marshmallow tinha originalmente sumo de uma planta chamada malvaísco.|V|Hoje usa-se sobretudo gelatina.
COM|1|Os figos têm as flores escondidas lá dentro.|V|O figo é, na prática, um conjunto de flores viradas para dentro.
COM|0|Comer muitas cenouras nunca muda a cor da pele.|F|Em excesso podem deixá-la alaranjada.
COM|0|A pimenta-preta e a pimenta-branca vêm de plantas diferentes.|F|São o mesmo fruto, preparado de maneiras diferentes.
GEO|1|O Mónaco é maior do que o Central Park, em Nova Iorque.|F|O Mónaco tem cerca de 2 km² e o parque cerca de 3,4 km².
GEO|1|O Japão tem máquinas de venda automática que oferecem sopa e bebidas quentes em latas.|V|No inverno há latas de sopa de milho quente à venda na rua.
GEO|0|O estado norte-americano do Maine é o que fica mais perto de África.|V|A ponta de Quoddy Head está mais perto de Marrocos do que a Florida.
GEO|1|Há uma cidade na Austrália onde muita gente vive em casas escavadas debaixo do chão.|V|Em Coober Pedy foge-se assim ao calor abrasador.
GEO|0|A Antártida pertence à Argentina.|F|É gerida por um tratado internacional e nenhum país a governa por inteiro.
GEO|1|A Indonésia tem menos de mil ilhas.|F|São mais de 17 mil.
GEO|0|O deserto de Atacama fica em África.|F|Fica no Chile e tem zonas onde quase nunca chove.
GEO|1|A Islândia tem muitíssimos mosquitos.|F|É um dos poucos lugares habitados praticamente sem mosquitos.
GEO|0|O Canadá e a Dinamarca chegaram a ter uma disputa por uma ilhota em que se deixavam garrafas de bebida.|V|Na ilha Hans trocavam uísque canadiano por aguardente dinamarquesa; o acordo chegou em 2022.
GEO|1|A cidade de La Paz tem teleféricos como transporte público do dia a dia.|V|A rede liga La Paz a El Alto, muito mais acima.
GEO|0|O canal do Panamá liga o oceano Atlântico ao oceano Índico.|F|Liga o Atlântico ao Pacífico.
GEO|0|No canal do Panamá, o lado do Pacífico fica mais a leste do que o lado do Atlântico.|V|O país faz uma curva em S.
GEO|1|O monte Fuji é um vulcão.|V|A última grande erupção foi em 1707.
GEO|1|O ponto mais alto de Portugal fica na serra da Estrela.|F|É a montanha do Pico, nos Açores.
GEO|0|A Finlândia é conhecida por ter muito poucos lagos.|F|Tem mais de 180 mil.
GEO|0|Em Espanha há uma vila portuguesa rodeada por todos os lados.|F|É ao contrário: Llívia é uma vila espanhola rodeada por França.
GEO|1|O Butão é famoso por medir a Felicidade Nacional Bruta.|V|O governo usa-a ao lado dos indicadores económicos.
GEO|0|A Mongólia tem praias no oceano.|F|Não tem qualquer saída para o mar.
GEO|1|Na Venezuela há um local onde há relâmpagos em muitíssimas noites do ano.|V|Acontece sobre o lago de Maracaibo.
CIE|1|A água quente e a água fria fazem exatamente o mesmo som ao serem servidas.|F|Muitas pessoas conseguem distinguir só de ouvido.
CIE|1|O nosso nariz está sempre no campo de visão, mas o cérebro costuma ignorá-lo.|V|Fecha um olho e vais vê-lo.
CIE|0|O corpo humano brilha com uma luz visível fraquíssima, demasiado fraca para os nossos olhos.|V|Câmaras muito sensíveis conseguiram captá-la.
CIE|1|O osso mais pequeno do corpo está no dedo mindinho do pé.|F|Está no ouvido e chama-se estribo.
CIE|0|O revestimento do estômago é o mesmo durante toda a vida.|F|Renova-se de poucos em poucos dias, para o estômago não se digerir.
CIE|1|É impossível fazer cócegas a si próprio com o mesmo efeito que outra pessoa.|V|O cérebro antecipa o movimento.
CIE|1|O arco-íris visto de um avião pode ser um círculo completo.|V|No chão, o horizonte esconde a parte de baixo.
CIE|0|Os ímanes colam-se ao frigorífico porque a porta é de alumínio.|F|O alumínio não atrai ímanes; a porta costuma ser de aço.
CIE|1|A água encolhe quando congela.|F|Expande-se, por isso uma garrafa cheia pode rebentar no congelador.
CIE|0|Os planetas do Sistema Solar caberiam todos entre a Terra e a Lua.|V|À distância média, cabem à justa.
CIE|1|O lado oculto da Lua está sempre às escuras.|F|Também recebe luz do Sol; só não o vemos da Terra.
CIE|0|Em Marte, o pôr do sol é verde.|F|É azulado, por causa da poeira fina.
CIE|0|Saturno é tão pouco denso que, em média, flutuaria em água.|V|Só faltava uma banheira gigantesca.
CIE|1|Os anéis de Saturno são um disco sólido e liso.|F|São milhões de pedaços de gelo e rocha.
CIE|0|Uma pessoa fica ligeiramente mais baixa no espaço.|F|Fica mais alta: sem o peso, a coluna estica.
CIE|1|Os pelos arrepiados servem para nos arrefecer.|F|É um reflexo antigo que nos aconchegava quando tínhamos mais pelo.
CIE|0|O olho humano tem um ponto cego.|V|É onde o nervo ótico sai do olho.
CIE|1|O sal faz o gelo derreter a temperaturas mais baixas do que o normal.|V|Por isso se espalha nas estradas geladas.
CIE|0|O vidro da fibra ótica transporta a internet com impulsos de luz.|V|Há cabos destes no fundo dos oceanos.
CIE|1|A maior parte da internet entre continentes viaja por satélite.|F|Viaja quase toda por cabos submarinos.
HIS|0|O papel higiénico em rolo já era usado pelos romanos.|F|Nas latrinas romanas usava-se muitas vezes uma esponja num pau.
HIS|1|Na Roma antiga, muitas pessoas comiam fora porque não tinham cozinha em casa.|V|Havia balcões de comida quente chamados thermopolia.
HIS|0|A primeira fotografia de uma pessoa mostra alguém numa rua de Paris.|V|A imagem de Daguerre apanhou um homem que ficou parado a engraxar os sapatos.
HIS|1|Os astronautas da Apollo deixaram pegadas que ainda podem estar na Lua.|V|Sem vento nem chuva, desaparecem muito devagar.
HIS|0|A bicicleta antiga de roda da frente enorme chamava-se assim porque era muito segura.|F|Cair dela por cima do guiador era um perigo frequente.
HIS|1|Os cavaleiros medievais precisavam sempre de uma grua para montar a cavalo.|F|Uma armadura bem feita permitia correr, saltar e montar.
HIS|1|O tratado de aliança entre Portugal e Inglaterra é dos mais antigos ainda em vigor.|V|Remonta ao século XIV.
HIS|0|Na Lisboa de 1755, o terramoto aconteceu no dia de Todos os Santos.|V|Muitas velas acesas ajudaram a espalhar os incêndios.
HIS|0|As primeiras escovas de dentes com cerdas apareceram na China.|V|Usavam pelos de porco.
HIS|1|Em tempos, o sal era tão valioso que se trocava como mercadoria preciosa.|V|Havia rotas comerciais só para ele.
HIS|0|Os romanos escreviam o zero com um círculo.|F|O sistema romano não tinha algarismo para zero.
HIS|1|A primeira pessoa no espaço foi um norte-americano.|F|Foi o soviético Yuri Gagarin, em 1961.
HIS|0|Houve um Papa português.|V|João XXI, Pedro Hispano, que era também médico.
HIS|1|A primeira travessia aérea do Atlântico Sul foi feita por dois portugueses.|V|Gago Coutinho e Sacadura Cabral, em 1922.
HIS|0|No século XVIII alugavam-se ananases para enfeitar festas em Inglaterra.|V|Eram um luxo caríssimo.
HIS|1|As primeiras luvas de cirurgia foram inventadas para proteger os doentes dos espirros.|F|Foram feitas para proteger as mãos de uma enfermeira dos desinfetantes.
HIS|0|A máquina de escrever QWERTY foi pensada para escrever em português.|F|Nasceu nos Estados Unidos, a pensar no inglês.
HIS|0|A Estátua da Liberdade sempre foi verde.|F|Era cor de cobre e ficou verde com o tempo.
HIS|1|A Torre Eiffel esteve pensada para ser desmontada ao fim de alguns anos.|V|Salvou-se em parte por servir de antena.
NAT|1|Os gatos não sentem o sabor doce.|V|Falta-lhes um dos receptores necessários.
NAT|1|As vacas têm um único estômago com uma única câmara.|F|O estômago delas tem quatro compartimentos.
NAT|0|Nenhuma ave consegue voar para trás.|F|O colibri fá-lo com facilidade.
NAT|1|As lesmas nascem com uma concha grande e perdem-na quando crescem.|F|Já nascem sem concha externa; algumas têm um resto dela por dentro.
NAT|0|Os camarões-mantis conseguem dar pancadas capazes de partir conchas.|V|Há aquários com receio de que partam o vidro.
NAT|1|Os golfinhos dormem profundamente no fundo do mar.|F|Dormem com metade do cérebro de cada vez, para virem respirar.
NAT|1|Todos os morcegos se alimentam de sangue.|F|A maioria come insetos ou fruta; só três espécies bebem sangue.
NAT|0|Os pepinos-do-mar podem expelir parte dos órgãos para se defender.|V|Depois voltam a crescer.
NAT|1|As formigas-cortadeiras comem as folhas que cortam.|F|Usam-nas para cultivar um fungo, que é o alimento.
NAT|1|Os cavalos conseguem dormir de pé.|V|Têm um mecanismo que trava as articulações.
NAT|0|Há uma ave cujas crias têm garras nas asas.|V|É a cigana, da Amazónia.
NAT|1|Os crocodilos deitam a língua de fora com facilidade.|F|A língua está presa ao fundo da boca.
NAT|0|As renas mudam a cor dos olhos entre o verão e o inverno.|V|Ajuda-as a ver melhor na escuridão do Ártico.
NAT|1|O branco dos ursos-polares vem de um pigmento no pelo.|F|Os pelos são translúcidos e parecem brancos pela luz.
NAT|0|Os caranguejos-eremitas fabricam a própria concha.|F|Aproveitam conchas vazias de outros animais.
NAT|1|As girafas têm muito mais vértebras no pescoço do que nós.|F|São sete como as nossas, só que enormes.
NAT|1|O girassol jovem vira-se ao longo do dia para acompanhar o Sol.|V|Quando amadurece costuma fixar-se virado para nascente.
NAT|0|Os abacateiros dão fruto na raiz.|F|Os abacates crescem nos ramos.
NAT|1|Os polvos têm três corações.|V|Dois bombeiam para as guelras e um para o resto do corpo.
ART|0|A Mona Lisa foi roubada do Louvre.|V|Em 1911; só reapareceu dois anos depois.
ART|1|Miguel Ângelo pintou o teto da Capela Sistina deitado de costas.|F|Pintou de pé, em andaimes, com a cabeça inclinada para trás.
ART|0|Van Gogh ficou rico a vender quadros em vida.|F|Vendeu muito pouco enquanto viveu.
ART|0|O pintor Matisse fez muitas obras recortando papel colorido.|V|Chamava a isso desenhar com a tesoura.
ART|1|O piano tem teclas que batem nas cordas com martelos.|V|Por isso é muitas vezes classificado como instrumento de cordas percutidas.
ART|0|Um quadro de Matisse esteve num museu de cabeça para baixo durante semanas.|V|Aconteceu em Nova Iorque, em 1961, com um barco.
ART|0|A Casa da Música fica em Lisboa.|F|Fica no Porto.
ART|0|O ukulele do Havai deu origem ao cavaquinho português.|F|Foi ao contrário: o cavaquinho chegou lá com emigrantes da Madeira.
ART|1|Os pintores das grutas pré-históricas faziam contornos soprando tinta à volta da mão.|V|Há mãos destas em vários continentes.
ART|0|O escritor de "Os Maias" é Camilo Castelo Branco.|F|É Eça de Queirós.
ART|0|Há um livro inteiro escrito sem a letra e, a mais comum em francês.|V|Georges Perec escreveu assim La Disparition.
ART|1|A Sagrada Família foi concluída pelo próprio Gaudí.|F|Gaudí morreu em 1926, com a obra ainda muito no início.
ART|0|A música "Bolero" de Ravel repete a mesma melodia vezes sem conta.|V|O que muda são os instrumentos e o volume.
ART|0|O quadro "A Ronda da Noite", de Rembrandt, mostra afinal uma cena noturna.|F|O verniz escurecido é que deu a ideia de noite.
ART|1|Um arco de violino usa pelos de cavalo.|V|São esticados e esfregados com resina.
ART|0|Fernando Pessoa assinava textos com outras personalidades inventadas.|V|São os heterónimos.
ART|0|A Bela Adormecida foi inventada pela Disney.|F|Já existia em contos muito mais antigos.
ART|1|Os mosaicos são feitos com pequenas peças juntas.|V|As peças chamam-se tesselas.
ECR|1|Em "Toy Story", o cão da casa do vizinho Sid chama-se Scud.|V|É o terror dos brinquedos.
ECR|1|O Woody é um astronauta.|F|É um cowboy; o astronauta é o Buzz.
ECR|0|As vozes dos Minions misturam palavras de várias línguas.|V|Há restos de francês, espanhol e outras.
ECR|1|Em "À Procura de Nemo", o pai do Nemo chama-se Marlin.|V|É um peixe-palhaço muito protetor.
ECR|0|O primeiro filme sonoro foi a cores.|F|O Cantor de Jazz, de 1927, era a preto e branco.
ECR|1|O Homer Simpson trabalha numa central nuclear.|V|É inspetor de segurança no setor 7G.
ECR|0|Os sons dos dinossauros de "Parque Jurássico" foram gravados de fósseis.|F|Misturaram sons de animais atuais, como tartarugas e cavalos.
ECR|0|O videojogo Pac-Man chegou a chamar-se Puck Man.|V|Mudou para evitar vandalismo nas máquinas.
ECR|1|O Mario apareceu pela primeira vez num jogo do Donkey Kong.|V|Na altura chamavam-lhe Jumpman.
ECR|1|A heroína de "Vaiana" é uma princesa do deserto.|F|É a filha do chefe de uma ilha do Pacífico.
ECR|0|O robô R2-D2 fala português no original.|F|Comunica com apitos e zumbidos.
ECR|1|Em "Ratatui", o rato chama-se Remy.|V|Sonha ser cozinheiro em Paris.
ECR|0|A Lego já fez filmes de cinema.|V|O Filme Lego estreou em 2014.
ECR|1|O Pinóquio vê crescer as orelhas quando mente.|F|É o nariz que cresce.
ECR|0|A série portuguesa "Rua Sésamo" tinha um boneco chamado Poupas.|V|Era uma grande ave cor de laranja.
ECR|0|Os Smurfs chamam-se Estrumpfes em Portugal e nasceram na Bélgica.|V|Foram criados pelo desenhador Peyo.
ECR|1|O Tintin tem um cão chamado Milu.|V|É um fox terrier branco.
ECR|0|O Astérix vive numa aldeia romana.|F|Vive numa aldeia gaulesa que resiste aos romanos.
ECR|0|A primeira consola PlayStation foi lançada pela Nintendo.|F|Foi a Sony, depois de uma parceria falhada com a Nintendo.
DES|1|No golfe ganha quem fizer mais pancadas.|F|Ganha quem precisar de menos.
DES|0|No críquete, um jogo pode durar cinco dias.|V|São os chamados jogos Test.
DES|1|No polo aquático, os jogadores podem apoiar-se no fundo da piscina.|F|Passam o jogo a nadar e a bater as pernas.
DES|0|Já se jogou golfe na Lua.|V|Alan Shepard bateu bolas em 1971.
DES|0|No curling, os jogadores varrem o gelo para travar a pedra.|F|Varrem para ela deslizar mais longe.
DES|1|No andebol, o guarda-redes pode defender com as pernas.|V|Pode usar qualquer parte do corpo para defender.
DES|0|A esgrima usa luzes e sensores para assinalar os toques.|V|Os golpes são rápidos demais para o olho.
DES|1|Nas Olimpíadas há provas de corrida a andar depressa.|V|É a marcha atlética.
DES|1|No râguebi, o passe com as mãos tem de ser feito para a frente.|F|Só se pode passar para o lado ou para trás.
DES|0|No ténis, a palavra "love" significa um ponto.|F|Significa zero.
DES|1|Uma bola de ténis oficial é coberta de feltro.|V|O feltro ajuda a controlar a velocidade.
DES|0|No snooker, a bola preta vale menos do que a vermelha.|F|A preta vale sete pontos e a vermelha um.
DES|0|O futebol de praia joga-se calçado com chuteiras.|F|Joga-se descalço.
DES|1|No salto em altura, a técnica de passar de costas chama-se Fosbury.|V|Dick Fosbury ganhou assim o ouro em 1968.
DES|0|A tração à corda já foi desporto olímpico.|V|Esteve nos Jogos até 1920.
DES|0|No basquetebol, um lançamento de muito longe vale cinco pontos.|F|Vale três.
DES|1|Os nadadores olímpicos podem mergulhar ao partir na prova de costas.|F|Partem já dentro de água.
DES|0|A Maratona de Boston teve mulheres proibidas de correr durante muitos anos.|V|Só foram admitidas oficialmente em 1972.
DES|1|No xadrez, o cavalo pode saltar por cima de outras peças.|V|Move-se em forma de L.
COM|1|No frigorífico, a casca da banana escurece mais depressa.|V|A casca escurece com o frio, mas o interior aguenta mais.
COM|1|O mel puro estraga-se em poucas semanas.|F|Bem fechado, dura anos.
COM|0|A cenoura sempre foi cor de laranja.|F|Houve cenouras roxas e amarelas antes das laranja.
COM|1|O queijo suíço tem buracos por causa de gases.|V|Bactérias libertam dióxido de carbono durante a cura.
COM|0|O gengibre é uma raiz aérea de uma árvore alta.|F|É um caule subterrâneo de uma planta baixa.
COM|1|As batatas verdes são as mais saborosas e seguras.|F|O verde indica que podem ter solanina, que faz mal.
COM|0|O caju cresce agarrado a uma falsa fruta que também se come.|V|O pedúnculo dá um sumo muito apreciado no Brasil.
COM|1|A pipoca salta porque o grão está cheio de óleo que explode.|F|É a água dentro do grão que vira vapor.
COM|0|O chá preto e o chá verde vêm de plantas completamente diferentes.|F|Vêm da mesma planta, Camellia sinensis.
COM|1|A massa de chocolate vem de sementes de um fruto.|V|São as sementes do cacaueiro.
COM|0|O açúcar mascavado é sempre muito mais saudável do que o branco.|F|As diferenças nutricionais são muito pequenas.
COM|0|O alho-francês é da mesma família da cebola.|V|Também o alho e o cebolinho.
COM|1|As azeitonas apanhadas da árvore são logo doces e boas para comer.|F|São muito amargas e precisam de ser curadas.
COM|0|O queijo parmesão verdadeiro pode levar mais de um ano a curar.|V|O mínimo são doze meses.
COM|0|O iogurte grego distingue-se por ter soro retirado.|V|Fica mais espesso.
COM|1|As uvas-passas são uvas secas.|V|O sol ou o calor tiram-lhes a água.
COM|0|O nome sanduíche vem de uma cidade italiana.|F|Vem do título de um conde inglês.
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
1|🧙‍♂️💍🌋|O Senhor dos Anéis|Harry Potter|As Crónicas de Nárnia|Eragon|Tolkien inventou línguas antes de inventar a história.
1|⚡👓🧹|Harry Potter|Merlim|O Aprendiz de Feiticeiro|Percy Jackson|O primeiro livro foi recusado por várias editoras.
0|🦖🏝️🧬|Parque Jurássico|King Kong|Godzilla|A Ilha do Dr. Moreau|O rugido do T-rex misturou sons de vários animais.
0|👻🚫🔫|Caça-Fantasmas|Casper|Homens de Negro|O Sexto Sentido|A canção-tema esteve no topo das tabelas.
0|🏃‍♂️🍫🪶|Forrest Gump|Charlie e a Fábrica de Chocolate|Chocolate|O Náufrago|A frase da caixa de chocolates ficou para a história.
0|🌧️☂️🕺|Serenata à Chuva|La La Land|Mary Poppins|Grease|Gene Kelly filmou a cena com febre.
1|🔥🐉🏰|Como Treinares o Teu Dragão|Shrek|Mulan|A Espada Era a Lei|O dragão Desdentado tem trejeitos de gato.
1|🐼🥋🍜|O Panda do Kung Fu|Karaté Kid|Mulan|Ursinho Pooh|Os pandas passam grande parte do dia a comer.
1|🗼🥐🎨|França|Itália|Bélgica|Áustria|O croissant descende de um pão austríaco, o kipferl.
1|🍕🏛️🛵|Itália|Grécia|Espanha|Malta|A pizza Margherita tem as cores da bandeira.
1|🦘🏄🐨|Austrália|Nova Zelândia|África do Sul|Brasil|Há lá mais cangurus do que pessoas.
1|🍣🗻🌸|Japão|China|Coreia do Sul|Tailândia|O monte Fuji é um vulcão ativo.
0|🐘💬🏠|Elefante na sala|Memória de elefante|Tromba de água|Casa cheia|A expressão fala de um problema que todos fingem não ver.
1|🌧️🐱🐶|Chover a potes|Guerra de cão e gato|Vida de cão|Gato escondido|Em inglês diz-se que chovem gatos e cães.
0|🐸👄|Engolir sapos|Beijar o príncipe|Lavar roupa suja|Ter pelos na língua|Aceitar algo desagradável sem protestar.
1|🧞‍♂️🪔🐒|Aladino|Sinbad|O Livro da Selva|O Príncipe do Egito|O Génio foi criado a pensar no humor de Robin Williams.
1|🧜‍♀️🦀🐚|A Pequena Sereia|Vaiana|À Procura de Nemo|Luca|No conto de Andersen o final é bem mais triste.
1|👠🎃🕛|Cinderela|A Bela Adormecida|Branca de Neve|Rapunzel|Há versões desta história em muitas culturas.
1|🌹👹📚|A Bela e o Monstro|Shrek|A Bela Adormecida|O Corcunda de Notre-Dame|Foi o primeiro filme de animação nomeado para o Óscar de melhor filme.
1|🤥🪵👃|Pinóquio|Peter Pan|Gato das Botas|Dumbo|A história nasceu em folhetins numa revista para crianças.
1|🐘👂🎪|Dumbo|Babar|O Rei Leão|Madagáscar|O Dumbo não diz uma única palavra em todo o filme.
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
1|🧒🍫🏭|Charlie e a Fábrica de Chocolate|Matilda|Chocolate|Hansel e Gretel|No colégio, o autor, Roald Dahl, provava chocolates novos enviados pela Cadbury.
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
1|🐭🐭🕊️🧳|Bernardo e Bianca|Stuart Little|Ratatui|Um Conto Americano|Os heróis viajam às costas de um albatroz.
1|🐕🍝🐩|A Dama e o Vagabundo|Os Aristogatos|Bolt|Balto|A cena do esparguete quase foi cortada.
1|🐈🎹🗼|Os Aristogatos|O Gato Félix|Tom e Jerry|Garfield|A história passa-se em Paris.
1|🦌🌲🦨|Bambi|O Rei Leão|Robin dos Bosques|Spirit|O nome vem do italiano "bambino", que quer dizer menino.
1|🦊👮🐰|Zootrópolis|Madagáscar|Sing|Os Robinsons|A preguiça que atende ao balcão é das cenas mais lembradas.
1|👧💇‍♀️🗼🍳|Entrelaçados|Cinderela|Brave|Frozen|A personagem principal tem mais de vinte metros de cabelo.
1|🐿️🌰❄️🦣|A Idade do Gelo|Madagáscar|Os Croods|Pular a Cerca|O esquilo Scrat passa os filmes atrás de uma bolota.
1|🦁🦓🦒🚢|Madagáscar|O Rei Leão|Zootrópolis|Tarzan|Os pinguins do filme ganharam série própria.
1|👨‍🦲🍌👓|Gru, o Maldisposto|Megamind|Os Incríveis|Monstros e Companhia|A língua dos Minions mistura palavras de várias línguas.
1|🐢🥷🍕|Tartarugas Ninja|Power Rangers|O Panda do Kung Fu|Dragon Ball|Têm nomes de artistas do Renascimento.
1|🍄👨‍🔧🏰🐢|Super Mario Bros.|Sonic|Zelda|Donkey Kong|O bigode ajudava a desenhar a cara com poucos píxeis.
1|🟡👻🍒|Pac-Man|Tetris|Snake|Space Invaders|A forma é associada a uma piza sem uma fatia.
1|🧽🍍🌊|SpongeBob|Phineas e Ferb|Patrulha Pata|Peixonauta|O criador tinha estudado biologia marinha.
1|🐶🚒🚓👦|Patrulha Pata|Os 101 Dálmatas|Bolt|Scooby-Doo|Cada um dos cães tem a sua profissão.
1|🐷👧🌧️🥾|Porquinha Peppa|Os Três Porquinhos|Babe|Pocoyo|A personagem adora saltar em poças de lama.
1|🔵👨‍🌾🍄🏘️|Os Estrumpfes|Os Sete Anões|Os Moomins|Os Ursinhos Carinhosos|Nasceram numa banda desenhada belga.
1|🐕‍🦺👻🚐🥪|Scooby-Doo|Caça-Fantasmas|Patrulha Pata|Casper|O monstro costuma ser alguém mascarado.
1|🐱🍝😴📅|Garfield|O Gato das Botas|Gato Félix|Tom e Jerry|Detesta segundas-feiras.
1|👦💛🛹🍩|Os Simpsons|Family Guy|Os Flintstones|Phineas e Ferb|É uma das séries de animação mais longas de sempre.
1|🐭🧀🐈🔨|Tom e Jerry|Stuart Little|Ratatui|Os Aristogatos|A dupla ganhou vários Óscares de curta-metragem.
0|🦍🏙️✈️|King Kong|Tarzan|Godzilla|O Planeta dos Macacos|A cena no Empire State Building é das mais famosas do cinema.
0|🚢🏴‍☠️💀🦜|Piratas das Caraíbas|A Ilha do Tesouro|Peter Pan|Sinbad|A saga nasceu de uma atração de parque de diversões.
1|⚔️🌌👨‍👦|Star Wars|Star Trek|Dune|Flash Gordon|O som dos sabres de luz nasceu de um projetor e de uma televisão.
0|🤠🐍🏺|Indiana Jones|A Múmia|Tomb Raider|Jumanji|O herói tem pavor de cobras.
1|🎲🦏🐒🌿|Jumanji|O Livro da Selva|Zathura|Madagáscar|Começou por ser um livro ilustrado.
1|👦🏠🎄🪤|Sozinho em Casa|O Grinch|Polar Express|Milagre na Rua 34|A armadilha da lata de tinta ficou famosa.
1|💚🎄🐕😠|O Grinch|Shrek|Sozinho em Casa|O Estranho Mundo de Jack|A história original é do Dr. Seuss.
1|👧📚🪄🏫|Matilda|Harry Potter|Mary Poppins|Pipi das Meias Altas|A menina lê livros de adultos muito pequena.
1|👧🦰🐴🐒💪|Pipi das Meias Altas|Heidi|Matilda|Anita|A autora sueca começou a história para entreter a filha.
1|👧⛰️🐐👴|Heidi|Marco|Música no Coração|Anita|A história passa-se nos Alpes suíços.
1|👦👑🪐🌹|O Principezinho|A Bela e o Monstro|E.T.|Peter Pan|É dos livros mais traduzidos do mundo.
0|👴🎣🦈🚣|O Velho e o Mar|Tubarão|A Vida de Pi|Robinson Crusoé|Hemingway recebeu o Nobel pouco depois.
0|🏝️🧔🌴👣|Robinson Crusoé|O Náufrago|A Ilha do Tesouro|Lost|Inspirou-se em parte num marinheiro que viveu sozinho numa ilha.
0|🐴⚔️🌬️🏚️|Dom Quixote|Os Três Mosqueteiros|Zorro|Ivanhoe|O cavaleiro tomou moinhos por gigantes.
0|⚔️🤺🤺🤺|Os Três Mosqueteiros|Dom Quixote|Zorro|Robin dos Bosques|O quarto herói, D'Artagnan, é o mais famoso.
0|🎈🌍🕰️80|A Volta ao Mundo em 80 Dias|Up: Altamente|Vinte Mil Léguas Submarinas|A Máquina do Tempo|No livro de Júlio Verne a viagem quase não usa balão.
0|🐙🚢🔱🌊|Vinte Mil Léguas Submarinas|Moby Dick|Atlântida|A Pequena Sereia|O capitão Nemo viaja no submarino Nautilus.
0|💚🧟⚡🔩|Frankenstein|Drácula|A Múmia|Hulk|Frankenstein é o nome do cientista, não da criatura.
1|🐜🐜🌾🎻🦗|A Cigarra e a Formiga|A Lebre e a Tartaruga|O Corvo e a Raposa|Uma Vida de Insetos|É uma fábula atribuída a Esopo.
1|🐇💤🐢🏁|A Lebre e a Tartaruga|A Cigarra e a Formiga|O Coelho Branco|Turbo|A moral é que devagar se vai ao longe.
1|🦢🐣😢✨|O Patinho Feio|A Galinha Ruiva|O Lago dos Cisnes|Os Músicos de Bremen|É um conto de Andersen.
1|🫘🌱☁️🏰|João e o Pé de Feijão|Hansel e Gretel|O Polegarzinho|Alice no País das Maravilhas|No topo vive um gigante.
1|👦👧🍭🏚️🧙|Hansel e Gretel|O Capuchinho Vermelho|João e o Pé de Feijão|A Casa da Bruxa|As migalhas de pão foram comidas por pássaros.
1|🐴🐕🐈🐓🎶|Os Músicos de Bremen|A Quinta dos Animais|Sing|A Arca de Noé|Há uma estátua dos quatro em Bremen.
1|🗽🍔🏈|Estados Unidos|Canadá|Reino Unido|Austrália|A Estátua da Liberdade foi um presente de França.
1|💂‍♂️☕🚌|Reino Unido|Irlanda|Canadá|Dinamarca|Os autocarros vermelhos de dois andares são um ícone.
1|🐂💃🥘|Espanha|Portugal|Argentina|México|A paella vem da região de Valência.
0|🥩💃⚽🧉|Argentina|Brasil|Espanha|Chile|O mate bebe-se muitas vezes partilhado.
0|🦙🏔️🥔|Peru|Mongólia|Nepal|México|O ceviche é um prato típico.
0|🐑🥝🏉|Nova Zelândia|Austrália|Irlanda|Escócia|A dança haka tem origem maori.
1|🧍‍♂️🍞🧀💰|Pão, pão, queijo, queijo|Comer o pão que o diabo amassou|Ter a faca e o queijo na mão|Pão nosso de cada dia|Quer dizer falar claro, sem rodeios.
1|🔪🧀✋|Ter a faca e o queijo na mão|Meter a colher|Pão, pão, queijo, queijo|Cortar a direito|Significa ter todo o poder para decidir.
1|🐘🏺💥|Elefante numa loja de porcelana|Elefante na sala|Partir a loiça toda|Cavalo de Troia|Descreve alguém muito desajeitado.
1|🐊😢|Lágrimas de crocodilo|Chorar sobre leite derramado|Sorriso amarelo|Cara de pau|São lágrimas fingidas.
1|🐑⚫👨‍👩‍👧|Ovelha negra da família|Bode expiatório|Patinho feio|Lobo em pele de cordeiro|A lã preta era mais difícil de tingir e valia menos.
1|🐺🐑🥼|Lobo em pele de cordeiro|Ovelha negra|Vender gato por lebre|Lobo mau|A imagem já aparece na Bíblia.
0|🐴🏛️🪖|Cavalo de Troia|Cavalo dado|Tirar o cavalinho da chuva|O Cavaleiro Andante|Hoje o nome também designa programas informáticos maliciosos.
1|🐴🌧️🚫|Tirar o cavalinho da chuva|Cavalo de Troia|Chover no molhado|Apanhar uma molha|Quer dizer desistir da ideia.
1|🌧️💦🌧️🔁|Chover no molhado|Chover a potes|Meter água|Água mole em pedra dura|Significa insistir no que já se sabe.
1|🐷🕷️🕸️|A Teia da Carlota|Babe|A Quinta dos Animais|Os Três Porquinhos|A aranha escreve palavras na teia para salvar o porco.
0|🐝👧🌼|A Abelha Maia|Vida de Inseto|Heidi|Os Estrumpfes|A série nasceu de um livro alemão de 1912.
0|🐭⭐🎹🇺🇸|Um Conto Americano|Stuart Little|Rato Basílio, o Grande Mestre dos Detetives|Ratatui|O rato Fievel emigra para a América.
0|🐭🔎🎩🕯️|Rato Basílio, o Grande Mestre dos Detetives|Um Conto Americano|Bernardo e Bianca|Stuart Little|É um Sherlock Holmes em versão rato.
1|🧒🦖🦕🥚|Em Busca do Vale Encantado|Parque Jurássico|A Idade do Gelo|O Bom Dinossauro|O protagonista é um pequeno dinossauro chamado Littlefoot.
0|🦕🧒🌽🌾|O Bom Dinossauro|Os Flintstones|Parque Jurássico|A Idade do Gelo|No filme o asteroide falha a Terra.
1|👧🐻🏹🧶|Brave - Indomável|Mulan|Pocahontas|Frozen|A cabeleira ruiva da Merida deu muito trabalho a animar.
1|👧🌿🦝🛶|Pocahontas|Vaiana|O Livro da Selva|Kenai e Koda|Inspira-se numa figura histórica real.
1|👦🐻🏔️🫎|Kenai e Koda|Mogli|Paddington|Tarzan|O protagonista é transformado em urso.
1|🐉👧🌧️💎|Raya e o Último Dragão|Mulan|Como Treinares o Teu Dragão|Shrek|A história inspira-se no Sudeste Asiático.
0|🎤🐨🎭|Cantar!|Zootrópolis|Os Aristogatos|Madagáscar|O coala Buster Moon tenta salvar o teatro.
1|🐶🦸⚡📺|Bolt|Patrulha Pata|Krypto|Os 101 Dálmatas|Um cão de série que pensa ter poderes.
0|🐟🦈🤝🌊|O Gangue dos Tubarões|À Procura de Nemo|A Pequena Sereia|Luca|As personagens lembram os atores que lhes dão voz.
1|🧒🛵🌊🇮🇹|Luca|Coco|Vaiana|Ratatui|Passa-se na Riviera italiana.
1|🐼🔴👧|Turning Red - Estranhamente Vermelho|O Panda do Kung Fu|Encanto|Coco|A menina vira um panda-vermelho quando se emociona.
0|🎷👻🌌|Soul: Uma Aventura com Alma|Coco|Divertida-Mente|Caça-Fantasmas|É sobre um professor de música que sonha com jazz.
0|🔥💧🏙️❤️|Elemental|Frozen|Divertida-Mente|Zootrópolis|As personagens são os quatro elementos.
1|🦔💍⚡🏃|Sonic|Flash|Os Incríveis|Turbo|O visual do filme foi refeito após queixas dos fãs.
0|🦖⚔️🤖🌆|Pacific Rim: Batalha do Pacífico|Transformers|Godzilla|Gigantes de Aço|Realizado por Guillermo del Toro.
0|🤖🚗🔄|Transformers|Carros|Gigantes de Aço|Big Hero 6|Começou como linha de brinquedos.
1|👦🤖🎈🩺|Big Hero 6|WALL-E|Robôs|O Gigante de Ferro|O Baymax é um robô enfermeiro insuflável.
0|🤖👦🌲🔩|O Gigante de Ferro|WALL-E|Robot Selvagem|Big Hero 6|Baseia-se num livro do poeta Ted Hughes.
0|🤖🦆🏝️|Robot Selvagem|O Gigante de Ferro|WALL-E|Madagáscar|A Roz, um robot, adota um gansinho.
0|🚀👨‍🚀🌽🕳️|Interstellar|Gravidade|Perdido em Marte|Apollo 13|O buraco negro do filme teve cálculos de um físico premiado.
0|🚀🥔🔴|Perdido em Marte|Interstellar|Gravidade|Apollo 13|O astronauta cultiva batatas em Marte.
0|🌍🐒👑🗽|O Planeta dos Macacos|King Kong|Madagáscar|O Livro da Selva|O final do original é dos mais famosos do cinema.
0|🕰️👦🚂🤖|A Invenção de Hugo|Polar Express|Regresso ao Futuro|Harry Potter|Homenageia o cineasta Méliès.
1|🚂❄️🎅🔔|Polar Express|Sozinho em Casa|O Grinch|Klaus|Os atores foram filmados com sensores no corpo.
0|✉️🎅🏔️📮|Klaus|Polar Express|O Grinch|Milagre na Rua 34|É uma versão da origem do Pai Natal feita em Espanha.
0|🎃💀🎄🐕|O Estranho Mundo de Jack|O Grinch|Coco|A Noiva Cadáver|Foi feito fotograma a fotograma com bonecos.
0|👰💀💍🌳|A Noiva Cadáver|O Estranho Mundo de Jack|Coco|Frankenweenie|O pretendente treina os votos na floresta.
0|🧙🧹💚🫧|Wicked|O Feiticeiro de Oz|Hocus Pocus|Matilda|Conta a história da bruxa verde antes de Dorothy.
0|🎬🐺🌕🩸|Um Lobisomem Americano em Londres|Drácula|Crepúsculo|Frankenstein|A transformação deu a Rick Baker o primeiro Óscar da categoria regular de caracterização.
0|🎪🎩🦁🎤|O Grande Showman|Dumbo|La La Land|Moulin Rouge|Inspira-se em P. T. Barnum.
1|☂️👜🪁|Mary Poppins|Matilda|Serenata à Chuva|Chapéu Mágico|A autora do livro nasceu na Austrália.
0|🎤⛪👩‍🦱🎶|Do Cabaré para o Convento|Música no Coração|A Freira Voadora|Mamma Mia!|O filme é de 1992, com Whoopi Goldberg.
0|🏔️🎶👨‍👩‍👧‍👦🎸|Música no Coração|Heidi|Mamma Mia!|Os Miseráveis|A família Trapp existiu mesmo.
0|🇬🇷💒👰🎵|Mamma Mia!|Música no Coração|Casamento Grego|Grease|Todas as canções são dos ABBA.
0|🥊🏃‍♂️🏛️🇺🇸|Rocky|Creed|Forrest Gump|O Touro Enraivecido|A escadaria do museu de Filadélfia ganhou fama.
0|🐋🆓🧒|Libertem Willy|Moby Dick|O Velho e o Mar|À Procura de Dory|A orca do filme foi libertada anos depois.
1|🐷🐑🏆|Babe|A Teia da Carlota|Porquinha Peppa|A Quinta dos Animais|O porquinho aprende a guiar ovelhas.
0|🐶🎹🎼🏠|Beethoven|Bolt|Os 101 Dálmatas|Lassie|O cão é um são-bernardo.
0|🌱🦝🚀🌳|Guardiões da Galáxia|Avatar|Star Wars|Os Vingadores|A árvore só diz uma frase com três palavras.
0|🦇🌃🃏|O Cavaleiro das Trevas|Joker|Homem-Aranha|Os Vingadores|Heath Ledger ganhou um Óscar póstumo.
0|🦸‍♀️🛡️🏝️⭐|Mulher-Maravilha|Capitão América|Capitã Marvel|Xena|O criador ajudou também a inventar um detetor de mentiras.
0|🧊🛡️🇺🇸⭐|Capitão América|Homem de Ferro|Super-Homem|Os Incríveis|Passou décadas congelado.
0|🌊🔱🐠👑|Aquaman|Vinte Mil Léguas Submarinas|A Pequena Sereia|Atlântida|O herói respira debaixo de água.
0|🏰🌊🔎🗿|Atlântida: O Continente Perdido|Aquaman|Indiana Jones|Vaiana|O mito aparece em Platão.
0|🧳🪄🦏🗽|Monstros Fantásticos|Harry Potter|As Crónicas de Nárnia|Merlim|A mala do herói é maior por dentro.
0|🦁🧥❄️🚪|As Crónicas de Nárnia|O Rei Leão|O Feiticeiro de Oz|A Bússola Dourada|A entrada faz-se por um guarda-roupa.
0|🧙‍♂️🐲💰🦶|O Hobbit|O Senhor dos Anéis|Como Treinares o Teu Dragão|Eragon|O dragão dorme sobre um tesouro.
1|🇰🇪🦁🦒🌅|Quénia|Noruega|Peru|Japão|É um dos destinos de safari mais conhecidos.
1|🛶🌷🧀🇸🇪|Suécia|Dinamarca|Bélgica|Áustria|A marca de mobiliário IKEA nasceu lá.
1|🧜‍♀️🧱🚲👑|Dinamarca|Suécia|Finlândia|Polónia|Copenhaga tem uma estátua da Pequena Sereia.
1|🎅🦌🧖❄️|Finlândia|Áustria|Rússia|Chile|Há mais de três milhões de saunas no país.
1|🧇🍫🍟💎|Bélgica|Suíça|França|Luxemburgo|Os belgas orgulham-se das batatas fritas.
1|🎻🏔️🥨🎼|Áustria|Alemanha|Suíça|Hungria|Mozart nasceu em Salzburgo.
1|🕰️🔙🚫💧|Águas passadas não movem moinhos|Meter água|Ir por água abaixo|Água mole em pedra dura|O que já passou não se muda.
1|🫏👴📚🚫|Burro velho não aprende línguas|Vozes de burro não chegam ao céu|De pequenino se torce o pepino|Teimoso como um burro|Há quem prove o contrário todos os dias.
1|🌬️🌱⛈️|Quem semeia ventos colhe tempestades|Depois da tempestade vem a bonança|Ir de vento em popa|Palavras leva-as o vento|O que se faz tem consequências.
1|☕⚽🦜🌳|Colômbia|Quénia|Portugal|Indonésia|É um dos grandes produtores de café.
1|🐘🛕🌶️🏝️|Tailândia|Egito|Marrocos|Cuba|A bandeira tem riscas vermelhas, brancas e azuis.
1|🚗🎺💃🌴|Cuba|Jamaica|Brasil|Panamá|Ainda circulam muitos carros antigos.
1|🐑🏰🥃🎶|Escócia|Irlanda|País de Gales|Islândia|O animal nacional é o unicórnio.
1|🍀🎻🐑🌧️|Irlanda|Escócia|Inglaterra|Noruega|O trevo é um dos símbolos do país.
1|🐪🕌🫖🏜️|Marrocos|Grécia|Turquia|Índia|O chá de menta é uma tradição.
1|🗿🏝️🍷🏔️|Chile|Peru|Argentina|Bolívia|A Ilha de Páscoa pertence ao Chile.
1|⛈️➡️🌈😌|Depois da tempestade vem a bonança|Quem semeia ventos colhe tempestades|Chover no molhado|Há mar e mar, há ir e voltar|Os maus momentos passam.
1|🪆❄️🩰🚂|Rússia|Ucrânia|Polónia|Finlândia|O Transiberiano atravessa o país.
1|🥒👶🌀|De pequenino se torce o pepino|Filho de peixe sabe nadar|Grão a grão enche a galinha o papo|Burro velho não aprende línguas|Os bons hábitos aprendem-se cedo.
1|🐟👶🏊|Filho de peixe sabe nadar|De pequenino se torce o pepino|Estar como peixe na água|Pela boca morre o peixe|Os filhos saem aos pais.
1|🐟👄🎣|Pela boca morre o peixe|Filho de peixe sabe nadar|Vender o peixe|Cair na rede|Falar demais pode trazer problemas.
1|🌧️🐸🐸|Chover sapos e lagartos|Engolir sapos|Chover no molhado|Chover a cântaros|Significa uma chuvada enorme ou uma grande confusão.
1|🐝👂🤫|Ter a pulga atrás da orelha|Fazer ouvidos de mercador|Ter macaquinhos no sótão|Falar ao ouvido|Quer dizer estar desconfiado.
1|🐒🐒🏚️🧠|Ter macaquinhos no sótão|Macaco de imitação|Pintar o sete|Ficar a ver navios|Diz-se de quem tem ideias estranhas.
0|👀🚢🌊🧍|Ficar a ver navios|Ir por água abaixo|Meter água|Remar contra a maré|Significa ficar sem aquilo que se esperava.
1|🤚🔥|Pôr as mãos no fogo|Ter as costas quentes|Brincar com o fogo|Deitar achas na fogueira|É confiar totalmente em alguém.
1|🪵🔥➕|Deitar achas na fogueira|Pôr as mãos no fogo|Chegar a brasa à sua sardinha|Atirar areia para os olhos|É piorar uma discussão.
1|🐟🔥👈|Puxar a brasa à sua sardinha|Vender peixe|Estar como peixe na água|Deitar achas na fogueira|É defender o próprio interesse.
1|🐠💧😊|Estar como peixe na água|Cair na rede|Nadar contra a corrente|Meter água|Quer dizer sentir-se muito à vontade.
1|🦶💦|Meter água|Ir por água abaixo|Afogar as mágoas|Pôr o pé na argola|Significa dizer ou fazer uma asneira.
1|🏠🔨🪵➡️🗡️|Em casa de ferreiro, espeto de pau|Grão a grão enche a galinha o papo|Quem casa quer casa|Cada macaco no seu galho|É o que falta onde devia haver.
1|🌽🌽🐔🫃|Grão a grão enche a galinha o papo|Quem semeia ventos colhe tempestades|De pequenino se torce o pepino|Galinha de campo não quer capoeira|Ensina a paciência.
1|🐶📢🚫🦷|Cão que ladra não morde|Quem não tem cão caça com gato|Cão de guarda|Gato escaldado de água fria tem medo|Quem ameaça muito faz pouco.
1|🐈🔥💧😨|Gato escaldado de água fria tem medo|De noite todos os gatos são pardos|Vender gato por lebre|Cão que ladra não morde|Quem sofreu fica cauteloso.
1|🌙🐈🐈‍⬛⬜|De noite todos os gatos são pardos|Gato escaldado de água fria tem medo|Quem não tem cão caça com gato|Lua cheia|No escuro, as diferenças não se notam.
1|🐦🌅🪱|Deus ajuda quem cedo madruga|Mais vale tarde do que nunca|Quem espera sempre alcança|Devagar se vai ao longe|Há quem acrescente que também é preciso fazer por isso.
1|🐢🛣️🏁|Devagar se vai ao longe|Depressa e bem não há quem|Mais vale tarde do que nunca|Quem tudo quer tudo perde|A pressa nem sempre ajuda.
1|🤲🌍🤏💨|Quem tudo quer tudo perde|Quem espera sempre alcança|Poupar no farelo e gastar na farinha|Mais vale um pássaro na mão|É um aviso contra a ganância.
1|🗣️👄🪰🚫|Em boca fechada não entra mosca|Falar pelos cotovelos|Quem conta um conto acrescenta um ponto|O segredo é a alma do negócio|Por vezes é melhor calar.
1|🌹🌿🗡️😣|Não há rosa sem espinhos|Nem tudo o que reluz é ouro|Flor de estufa|Quem vê caras não vê corações|Tudo o que é bom tem um senão.
`;
// Pistas: k|pista 1|pista 2|pista 3|certa|errada|errada|errada|sabias que
const PISTAS = `
1|Durmo cerca de 20 horas por dia.|Quase só como folhas tóxicas.|Vivo em eucaliptos.|Coala|Preguiça|Panda|Lémure|Nos primeiros meses a cria vive na bolsa da mãe.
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
1|Enterro sementes e frutos secos para comer mais tarde.|Trepo a árvores a grande velocidade.|Tenho uma cauda felpuda e adoro nozes.|Esquilo|Castor|Hamster|Guaxinim|Ao esquecer algumas nozes, acabo por plantar árvores.
1|Tenho olhos que não se mexem nas órbitas.|Consigo rodar muito a cabeça.|Sou o símbolo da sabedoria.|Coruja|Corvo|Falcão|Morcego|O meu voo é quase silencioso.
1|Durmo de pé sobre uma só pata.|Como com a cabeça virada ao contrário.|Sou cor-de-rosa.|Flamingo|Cegonha|Garça|Ibis|A cor vem da comida que ingiro.
1|Nas minhas patas há milhões de pelos minúsculos.|Posso perder a cauda e ganhar outra.|Ando pelas paredes e pelo teto.|Osga|Lagartixa-do-campo|Salamandra|Iguana|Os meus pés agarram-se sem cola nem ventosas.
1|Consigo abrandar o coração e passar muito tempo debaixo de água a procurar amêijoas.|Tenho presas compridas e bigodes rijos.|Vivo no Ártico e descanso no gelo.|Morsa|Foca|Leão-marinho|Narval|As presas ajudam-me a içar-me para o gelo.
1|Sou um dente que cresceu demais.|Vivo em águas geladas.|Chamam-me o unicórnio do mar.|Narval|Morsa|Beluga|Peixe-espada|A minha presa é um dente canino que pode passar os dois metros.
1|A minha carapaça faz parte do esqueleto.|Ando devagar em terra.|Posso viver mais de cem anos.|Tartaruga|Caracol|Caranguejo|Tatu|Não posso sair da minha carapaça.
1|O desenho do meu focinho é único, como uma impressão digital.|Fui domesticado há muitos milhares de anos.|Ladro e abano a cauda.|Cão|Lobo|Raposa|Gato|O meu olfato é muitíssimo mais apurado do que o humano.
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
1|Sou de pedra, muito grande, e olho quase sempre para o interior da ilha.|Fico no meio do Pacífico.|Sou uma figura gigante da Ilha de Páscoa.|Moai|Esfinge|Totem|Gárgula|A maioria tem também corpo, muitas vezes enterrado.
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
0|Tenho tubos e um saco que se enche de ar.|Sou muito ouvido na Escócia e na Galiza.|Toco-me soprando para um saco.|Gaita de foles|Acordeão|Órgão|Flauta de Pã|Também há gaita em Trás-os-Montes.
1|Tenho teclas brancas e pretas.|Por dentro tenho martelos e cordas.|Os meus pianistas sentam-se num banco.|Piano|Órgão|Acordeão|Harpa|O meu nome completo era pianoforte, "suave e forte".
0|Sou um tubo comprido de madeira, soprado sem parar, na Austrália.|Sou tradicional dos povos aborígenes.|O meu som é grave e contínuo.|Didjeridu|Trombone|Fagote|Berimbau|Tradicionalmente, as térmitas ajudam a escavar o meu interior.
0|Sou um dos países mais compridos do mundo, de norte a sul.|Tenho o deserto de Atacama.|A minha capital é Santiago.|Chile|Peru|Argentina|Equador|A Ilha de Páscoa também me pertence.
0|A minha capital chama-se Antananarivo.|Tenho lémures que só existem cá.|Sou uma grande ilha ao largo de África.|Madagáscar|Maurícia|Sri Lanka|Cuba|A maioria das minhas espécies não existe em mais lado nenhum.
1|Sou feito de muitas ilhas e tenho vulcões.|O meu símbolo é um sol vermelho numa bandeira branca.|A minha capital é Tóquio.|Japão|Indonésia|Filipinas|Coreia do Sul|A minha bandeira chama-se Hinomaru.
1|Tenho um rio enorme e uma floresta imensa.|Falo português.|Tenho o Cristo Redentor.|Brasil|Angola|Moçambique|Argentina|Faço fronteira com quase todos os países sul-americanos.
0|Sou um rio que atravessa dez países.|Passo por Viena, Budapeste e Belgrado.|Deram-me uma valsa "azul".|Danúbio|Reno|Volga|Sena|Desaguo no mar Negro.
1|Sou um vulcão que adormeceu há muito.|Estou num arquipélago português.|Sou o ponto mais alto de Portugal.|Montanha do Pico|Serra da Estrela|Teide|Pico Ruivo|Tenho 2351 metros de altitude.
1|Sou um mar onde quase nada vive.|Tenho tanto sal que as pessoas flutuam.|Fico entre Israel e a Jordânia.|Mar Morto|Mar Vermelho|Mar Negro|Mar Cáspio|As minhas margens são o ponto mais baixo em terra firme.
0|Cheguei à Índia pelo mar.|Parti de Lisboa em 1497.|O meu nome está numa ponte sobre o Tejo.|Vasco da Gama|Bartolomeu Dias|Fernão de Magalhães|Infante D. Henrique|Há uma cratera na Lua com o meu nome.
1|Passo horas a comer e quase só como uma planta.|Vivo nas montanhas da China.|Sou preto e branco.|Panda-gigante|Urso-polar|Guaxinim|Coala|Passo grande parte do dia a comer bambu.
1|As minhas asas batem tão depressa que zumbem.|Consigo voar para trás.|Sou uma ave minúscula que bebe néctar.|Beija-flor|Pardal|Andorinha|Canário|O meu coração pode bater mais de mil vezes por minuto.
1|Chamo-me como um deus romano da guerra.|Tenho o maior vulcão conhecido do Sistema Solar.|Chamam-me o planeta vermelho.|Marte|Vénus|Júpiter|Mercúrio|A cor vem de óxidos de ferro, como a ferrugem.
0|Sou uma cidade que já teve três nomes famosos.|Fico em dois continentes.|Sou a maior cidade da Turquia.|Istambul|Ancara|Atenas|Cairo|Já fui Bizâncio e Constantinopla.
1|O meu focinho comprido não tem um único dente.|A minha língua pode passar meio metro.|Como milhares de formigas por dia.|Papa-formigas|Tatu|Porco-formigueiro|Ouriço|Caminho sobre os nós dos dedos para proteger as garras.
1|Ponho ovos, mas amamento as minhas crias.|Tenho patas com membranas e cauda achatada.|O meu bico parece o de um pato.|Ornitorrinco|Castor|Equidna|Lontra|O macho tem um esporão venenoso nas patas de trás.
1|O meu pescoço tem sete vértebras, como o teu.|Durmo muito pouco.|Sou o animal mais alto do mundo.|Girafa|Camelo|Avestruz|Elefante|Os meus cornos chamam-se ossicones.
1|Os meus bigodes medem a largura das passagens.|Vejo bem com muito pouca luz.|Ronrono e mio.|Gato|Coelho|Lontra|Lince|Passo boa parte do dia a lavar-me.
1|Sou um mamífero que consegue voar de verdade.|Durmo de cabeça para baixo.|Saio à noite e oriento-me com ecos.|Morcego|Coruja|Esquilo-voador|Andorinha|Alguns de nós polinizam flores.
1|Tenho uma tromba com milhares de músculos.|As minhas orelhas ajudam-me a arrefecer.|Sou o maior animal terrestre.|Elefante|Hipopótamo|Rinoceronte|Girafa|Consigo sentir vibrações do chão com as patas.
1|Passo o dia na água para não me queimar ao sol.|Abro a boca de forma enorme para avisar rivais.|O meu nome significa "cavalo do rio".|Hipopótamo|Crocodilo|Búfalo|Rinoceronte|Apesar do tamanho, corro mais depressa do que muitas pessoas.
1|Cresço com a ajuda de muitas mudas de pele.|A minha língua é bifurcada e serve para cheirar.|Rastejo sem patas.|Cobra|Minhoca|Lagarto|Enguia|Consigo engolir presas mais largas do que a minha cabeça.
1|Mudo de cor sobretudo para comunicar e regular a temperatura.|Os meus olhos mexem-se de forma independente.|Apanho insetos com uma língua muito comprida.|Camaleão|Iguana|Osga|Rã|Muitas das minhas espécies vivem em Madagáscar.
1|Sou um peixe que se pode encher de água e ficar redondo.|Há quem me considere um manjar perigoso no Japão.|Algumas espécies têm espinhos.|Peixe-balão|Peixe-lua|Ouriço-do-mar|Raia|O meu veneno é muito potente e só cozinheiros especializados me preparam.
1|Os machos da minha família é que ficam grávidos.|Nado na vertical.|A minha cabeça lembra a de um cavalo.|Cavalo-marinho|Estrela-do-mar|Camarão|Peixe-agulha|Uso a cauda para me agarrar às plantas.
1|Levo a casa às costas.|Ando sobre um único pé.|Deixo um rasto brilhante.|Caracol|Lesma|Tartaruga|Caranguejo|Posso fechar-me na concha quando está seco.
1|Tenho muitos olhos e oito patas.|Produzo fios mais finos que um cabelo.|Faço teias.|Aranha|Escorpião|Bicho-da-seda|Carraça|Os meus fios são, para o peso, muito resistentes.
1|Quando nasci era apenas um ovo pequeno numa folha.|Já fui lagarta.|Agora tenho asas coloridas.|Borboleta|Libélula|Joaninha|Abelha|Bebo néctar com uma tromba que se enrola.
1|Danço para dizer às companheiras onde há flores.|Vivo numa colmeia.|Faço mel.|Abelha|Vespa|Formiga|Mosca|Cada uma de nós produz muito pouco mel ao longo da vida.
1|Sou um gigante feito sobretudo de gás.|Tenho dezenas e dezenas de luas.|Os meus anéis são os mais vistosos.|Saturno|Júpiter|Urano|Neptuno|Sou tão pouco denso que flutuaria numa banheira gigante.
1|Rodo deitado, quase de lado.|Fui descoberto por William Herschel.|Sou o sétimo planeta a contar do Sol.|Urano|Neptuno|Saturno|Plutão|A minha cor azul-esverdeada deve-se ao metano.
1|Deixei de ser considerado planeta em 2006.|Fica difícil ver-me sem um grande telescópio.|Tenho o nome do deus romano do submundo.|Plutão|Mercúrio|Neptuno|Ceres|Uma sonda passou por mim em 2015 e viu uma mancha em forma de coração.
1|Sou quase todo feito de gelo e poeira.|Quando me aproximo do Sol ganho uma cauda.|Halley é um dos meus mais famosos.|Cometa|Asteroide|Meteorito|Estrela cadente|O de Halley volta cerca de cada 76 anos.
1|Sou um metal que os ímanes atraem.|Com a humidade fico cor de laranja.|Diz a fama que os espinafres me têm de sobra.|Ferro|Alumínio|Cobre|Ouro|Misturado com carbono dou origem ao aço.
1|Sou um gás muito leve.|Faço a voz ficar engraçada.|Encho balões que sobem.|Hélio|Oxigénio|Azoto|Metano|Sou o segundo elemento mais abundante do Universo.
1|Fui descoberto por acaso num laboratório, a partir de um fungo.|Salvei milhões de vidas.|Sou um antibiótico famoso.|Penicilina|Aspirina|Vacina|Insulina|Alexander Fleming reparou em mim em 1928.
0|Criei uma máquina capaz de falar à distância.|Fui professor de pessoas surdas.|Registei a patente do telefone em 1876.|Graham Bell|Thomas Edison|Marconi|Morse|Sugeri que se atendesse com "ahoy".
0|Registei mais de mil patentes.|Aperfeiçoei a lâmpada elétrica.|Inventei o fonógrafo.|Thomas Edison|Nikola Tesla|Graham Bell|Benjamin Franklin|A primeira coisa que gravei foi uma rima infantil.
0|Fui o primeiro rei de Portugal.|Lutei contra a minha mãe em São Mamede.|Chamam-me "o Conquistador".|D. Afonso Henriques|D. Dinis|D. João I|D. Manuel I|Reinei durante mais de quarenta anos.
0|Mandei plantar o Pinhal de Leiria, diz a tradição.|Fui poeta.|Chamam-me "o Lavrador".|D. Dinis|D. Pedro I|D. Sancho I|D. Duarte|Fundei a universidade que hoje está em Coimbra.
0|Nasci no Porto e nunca fui o grande navegador que o nome sugere.|Apoiei viagens ao longo da costa de África.|Chamam-me "o Navegador".|Infante D. Henrique|Vasco da Gama|D. João II|Gil Eanes|O meu nome está ligado a Sagres.
0|Trabalhei como correspondente comercial em Lisboa.|Criei outros poetas dentro de mim.|Escrevi "Mensagem".|Fernando Pessoa|José Saramago|Eça de Queirós|Almada Negreiros|Alberto Caeiro é um dos meus heterónimos.
0|Cantei pelo mundo durante décadas.|Chamam-me a Rainha do Fado.|Gravei "Uma Casa Portuguesa".|Amália Rodrigues|Mariza|Carmen Miranda|Florbela Espanca|Estou sepultada no Panteão Nacional.
1|Nasci na Madeira.|Jogo com o número 7.|Sou um dos melhores marcadores da história do futebol.|Cristiano Ronaldo|Eusébio|Luís Figo|Lionel Messi|O aeroporto do Funchal tem o meu nome.
1|Sou um monumento em Lisboa, à beira do Tejo.|Tenho guaritas e um rinoceronte esculpido.|Sou uma torre manuelina.|Torre de Belém|Padrão dos Descobrimentos|Torre dos Clérigos|Castelo de São Jorge|Servi para defender a entrada do rio.
1|Fui mandado construir por D. Manuel I.|Guardo os túmulos de Camões e Vasco da Gama.|Sou um mosteiro em Belém.|Mosteiro dos Jerónimos|Mosteiro da Batalha|Convento de Mafra|Mosteiro de Alcobaça|Sou Património Mundial da UNESCO.
1|Sou uma torre alta no Porto.|Fui desenhada por Nicolau Nasoni.|Sobe-se por uma escada em caracol com mais de 200 degraus.|Torre dos Clérigos|Torre de Belém|Sé do Porto|Ponte da Arrábida|Do meu topo vê-se a cidade e o Douro.
1|Levo vinho com o nome de uma cidade.|Nas minhas margens há vinhas em socalcos.|Desaguo no Porto.|Rio Douro|Rio Tejo|Rio Mondego|Rio Minho|Os barcos rabelos transportavam as pipas.
1|Sou uma região portuguesa com praias e falésias.|Tenho amendoeiras em flor.|Fico no extremo sul do continente.|Algarve|Alentejo|Minho|Ribatejo|O meu nome vem do árabe e quer dizer "o ocidente".
1|Sou um arquipélago de nove ilhas.|Tenho lagoas em crateras.|Fico no meio do Atlântico e pertenço a Portugal.|Açores|Madeira|Canárias|Cabo Verde|Há lá plantações de chá.
1|Tenho milhares e milhares de lagos.|A minha bandeira é vermelha e branca.|Sou o país da folha de ácer.|Canadá|Estados Unidos|Suécia|Finlândia|Tenho duas línguas oficiais.
1|Sou um país em forma de bota.|Tenho dois pequenos países dentro de mim.|A minha capital é Roma.|Itália|Grécia|Croácia|Espanha|Os dois são o Vaticano e São Marinho.
0|Sou um país sem rios permanentes e muito rico em petróleo.|Ocupo a maior parte de uma grande península.|A minha capital é Riade.|Arábia Saudita|Iraque|Irão|Egito|Grande parte do meu território é deserto.
1|Sou um alimento que nunca se estraga se bem guardado.|Sou doce e dourado.|As abelhas produzem-me.|Mel|Açúcar|Xarope de ácer|Melaço|Encontraram-me em túmulos antigos.
1|Sou a especiaria mais cara do mundo.|Venho de uma flor roxa.|Dou cor amarela ao arroz.|Açafrão|Canela|Cominho|Pimentão|Cada flor dá apenas três fios.
1|Sou a casca de uma árvore.|Enrolo-me em paus.|Polvilho o arroz-doce.|Canela|Baunilha|Noz-moscada|Cacau|Hoje sou vulgar, mas na Antiguidade era um luxo.
1|Sou um fruto verde e peludo por fora.|Dentro tenho sementes pretas.|O meu nome é o mesmo de uma ave da Nova Zelândia.|Kiwi|Figo|Lima|Abacate|Venho originalmente da China.
1|Sou redonda e tenho muitas camadas.|Faço chorar quem me corta.|Sou base de muitos refogados.|Cebola|Alho|Couve|Alface|Cortar-me liberta um gás que irrita os olhos.
1|Sou um instrumento pequeno que se sopra.|Cabe num bolso.|Tenho vários buraquinhos em fila e toca-se a deslizar na boca.|Harmónica|Flauta|Ocarina|Apito|Chamam-me também gaita de beiços.
1|Tenho quatro cordas e um arco.|Encosto-me ao queixo.|Sou o mais agudo da minha família numa orquestra.|Violino|Violoncelo|Contrabaixo|Viola|Stradivari construiu alguns dos meus exemplares mais famosos.
1|Sou um jogo em que se chuta sem usar as mãos, salvo um.|Há dois postes e uma rede.|Tenho um Mundial de quatro em quatro anos.|Futebol|Andebol|Râguebi|Hóquei|O meu primeiro Mundial foi no Uruguai.
1|Jogam-me sobre patins e com um stick.|Portugal é um dos meus campeões mais habituais.|A minha bola é pequena e dura.|Hóquei em patins|Hóquei no gelo|Polo|Golfe|O guarda-redes joga quase de joelhos.
1|Jogam-me num campo enorme com buracos.|Conta-se o número de pancadas.|Usa-se um taco e uma bola pequena.|Golfe|Críquete|Basebol|Bilhar|Uma bola minha já foi batida na Lua.
1|Sou um objeto com uma agulha magnética.|Ajudei navegadores.|Aponto para o norte.|Bússola|Astrolábio|Relógio|Sextante|Fui inventada na China.
1|Sou um instrumento náutico em forma de disco.|Media a altura dos astros.|Fui muito usado pelos navegadores portugueses.|Astrolábio|Bússola|Luneta|Ampulheta|Em Portugal encontraram-se vários exemplares em naufrágios.
1|Meço o tempo sem pilhas nem ponteiros.|Tenho dois bolbos de vidro.|Dentro de mim cai areia.|Ampulheta|Relógio de sol|Clepsidra|Cronómetro|Também me usam para cozer ovos.
1|Fui inventada há séculos e mudei como os livros se fazem.|Uso letras móveis e tinta.|Gutenberg está ligado ao meu nome.|Imprensa|Máquina de escrever|Fotocopiadora|Telégrafo|Um dos primeiros grandes livros que fiz foi a Bíblia.
0|Sou uma cidade sob cinzas há quase dois mil anos.|Fico perto de Nápoles.|Um vulcão chamado Vesúvio soterrou-me.|Pompeia|Atlântida|Troia|Cartago|As cinzas preservaram pinturas e até pães.
0|Sou uma cidade talhada na rocha cor-de-rosa.|Fico na Jordânia.|Entra-se por um desfiladeiro estreito.|Petra|Luxor|Palmira|Capadócia|Fui construída pelos nabateus.
0|Sou um templo na Grécia dedicado a uma deusa.|Fico numa colina de Atenas.|Tenho muitas colunas de mármore.|Partenon|Coliseu|Panteão|Olimpo|Já fui igreja e mesquita.
1|Sou a mais dura das pedras preciosas.|Corto vidro.|Brilho em anéis de noivado.|Diamante|Rubi|Cristal|Esmeralda|Nasço a grande profundidade, sob enorme pressão.
1|Posso dormir durante séculos.|Tenho uma cratera no topo.|Quando acordo deito lava.|Vulcão|Géiser|Montanha|Glaciar|No mar, posso criar ilhas novas.
1|Caio em silêncio.|Cada um dos meus cristais tem seis pontas.|Comigo fazem-se bonecos.|Neve|Chuva|Granizo|Geada|Sou branca porque espalho a luz toda.
1|Trabalho sobretudo de noite.|Vivo junto ao mar, no alto.|A minha luz avisa os barcos.|Farol|Boia|Moinho|Castelo|Em Alexandria houve um que foi maravilha do mundo antigo.
1|Guardo o meu sono para metade do cérebro de cada vez.|Assobio nomes que identificam os amigos.|Salto fora de água e dou voltas no ar.|Golfinho|Foca|Tubarão|Orca|Cada golfinho-roaz tem um assobio próprio, como um nome.
1|As minhas pegadas parecem mãos.|Tenho a fama de lavar a comida.|Uso uma máscara preta à volta dos olhos.|Guaxinim|Texugo|Doninha|Lémure|As minhas patas da frente são muito sensíveis ao tato.
0|Posso enrolar a língua até aos olhos para os limpar.|Caminho sem fazer barulho nos tetos.|Canto à noite com um estalido agudo.|Lagartixa|Rã|Grilo|Morcego|Algumas espécies não têm pálpebras e limpam os olhos com a língua.
0|Tenho nome de porco, mas não sou parente dele, e como térmitas.|Tenho orelhas de coelho e nariz comprido.|Escavo tocas em África com garras fortes.|Porco-formigueiro|Javali|Tatu|Pangolim|Em inglês chamo-me aardvark, que vem do africâner e quer dizer porco da terra.
0|Sou um mamífero coberto de escamas.|Enrolo-me numa bola quando me assustam.|Como formigas e sou dos animais mais traficados.|Pangolim|Tatu|Ouriço|Iguana|As minhas escamas são de queratina, como as unhas.
0|Sou uma ave que imita motosserras e máquinas fotográficas.|Vivo na Austrália.|A minha cauda lembra um instrumento de cordas.|Ave-lira|Papagaio|Pavão|Quivi|Os machos imitam sons para impressionar as fêmeas.
0|Durmo dentro de um casulo de muco.|Tenho um bico como o de uma ave.|Uma boa parte da areia branca passa por mim.|Peixe-papagaio|Peixe-palhaço|Baiacu|Raia|Trituro coral e devolvo-o em forma de areia.
1|Tenho um saco no bico que leva mais do que o estômago.|Pesco aos grupos.|Sou grande e branco ou castanho.|Pelicano|Cegonha|Cisne|Albatroz|O saco escorre a água antes de engolir o peixe.
0|Posso passar anos sem pousar em terra.|Plano durante horas quase sem bater asas.|Tenho a maior envergadura entre as aves.|Albatroz|Condor|Águia|Gaivota|Posso ultrapassar três metros de ponta a ponta das asas.
0|Uso ferramentas, como pedras, para partir conchas no peito.|Sou marinha e flutuo de costas.|Tenho o pelo mais denso do reino animal.|Lontra-marinha|Foca|Castor|Morsa|Guardo a minha pedra preferida numa bolsa de pele.
1|Sou um lagarto gigante de algumas ilhas da Indonésia.|Sigo cheiros com a língua.|Chamam-me dragão.|Dragão-de-komodo|Crocodilo|Iguana|Varano-do-nilo|Posso pesar mais de 70 quilos.
0|Posso regenerar patas, e até partes do coração.|Vivo num lago no México.|Pareço sorrir e tenho brânquias como plumas.|Axolote|Salamandra|Tritão|Enguia|Fico quase toda a vida com aspeto de larva.
1|Sou um molusco que muda de cor e textura num instante.|Tenho uma concha interna usada em gaiolas de pássaros.|A minha tinta deu nome a um tom castanho.|Choco|Polvo|Lula|Náutilo|O tom sépia vem da minha tinta.
1|Nasci a partir de um erro na procura de uma cola muito forte.|Colo e descolo sem estragar.|Sou um papelinho amarelo.|Post-it|Fita-cola|Autocolante|Marcador|A cola fraca da 3M ganhou utilidade anos depois de criada.
0|Fui inventado por um engenheiro suíço ao passear o cão.|Tenho dois lados: ganchos e laços.|Fecho sapatos e casacos com um rasgão sonoro.|Velcro|Fecho de correr|Botão de mola|Elástico|A ideia veio dos carrapichos agarrados ao pelo.
1|Nasci do susto de uma barra de chocolate derretida no bolso.|Aqueço a comida sem chama.|Faço o prato rodar.|Micro-ondas|Forno elétrico|Torradeira|Placa de indução|A descoberta veio de trabalhos com radares.
1|Sou um material cheio de bolhas de ar.|Fui pensado para ser papel de parede.|Muita gente gosta de me rebentar.|Plástico de bolhas|Esferovite|Borracha|Cortiça|Só depois percebi que servia para proteger embalagens.
0|Sou um brinquedo que começou como massa para limpar paredes.|Venho em boiões.|Cheiro de forma inconfundível.|Plasticina Play-Doh|Slime|Argila|Areia cinética|O carvão deixou de se usar e as paredes já não se sujavam tanto.
0|Nasci de um corante descoberto por acaso.|O meu descobridor tinha 18 anos.|Sou um tom de roxo.|Malva|Índigo|Carmim|Turquesa|William Perkin descobriu o corante ao tentar fazer quinino.
1|Sou um tubo de cartão com vidrinhos coloridos.|Espreita-se para dentro.|Faço desenhos que nunca se repetem.|Caleidoscópio|Telescópio|Microscópio|Periscópio|O meu nome vem do grego: ver imagens belas.
1|Sou um tubo com espelhos.|Permito ver por cima de um muro.|Os submarinos usam-me.|Periscópio|Caleidoscópio|Binóculo|Sonar|Dois espelhos paralelos inclinados chegam para me fazer.
0|Meço a pressão do ar.|Ajudo a prever o tempo.|Tenho um mostrador que diz chuva ou bom tempo.|Barómetro|Termómetro|Higrómetro|Anemómetro|Torricelli criou o primeiro com mercúrio.
0|Registo tremores que não sentes.|Desenho linhas aos ziguezagues.|Uso a escala de magnitude.|Sismógrafo|Barómetro|Contador Geiger|Radar|Na China antiga havia um com dragões que largavam bolas.
0|Sou um enorme templo rodeado por um largo fosso de água.|Nasci hindu e tornei-me budista.|Estou na bandeira do Camboja.|Angkor Wat|Borobudur|Petra|Cidade Proibida|É dos maiores monumentos religiosos do mundo.
0|Sou uma fortaleza-palácio vermelha por fora.|Fui erguida por reis mouros.|Estou em Granada.|Alhambra|Alcázar de Sevilha|Castelo de São Jorge|Mesquita de Córdova|O nome árabe quer dizer a vermelha.
0|Tenho uma cúpula enorme com um buraco no topo.|A chuva entra e escoa pelo chão.|Sou um templo romano, hoje igreja.|Panteão de Roma|Basílica de São Pedro|Santa Sofia|Partenon|A minha cúpula de betão sem armadura continua a ser um recorde.
0|Sou uma igreja que virou mesquita, museu e outra vez mesquita.|Tenho uma cúpula imensa do século VI.|Estou em Istambul.|Santa Sofia|Mesquita Azul|Basílica de São Marcos|Kremlin|Fui construída no tempo do imperador Justiniano.
1|Subo mais de 800 metros.|Tenho um hotel e apartamentos.|Estou no Dubai.|Burj Khalifa|Torre de Xangai|Empire State Building|Torres Petronas|O meu topo move-se ligeiramente com o vento.
0|Fui pintada várias vezes para não enferrujar.|Sou laranja e estou em São Francisco.|Sou uma ponte famosa.|Golden Gate|Ponte de Brooklyn|Tower Bridge|Ponte 25 de Abril|A cor oficial chama-se laranja internacional.
0|Levei 14 anos a ser esculpido numa montanha.|Tenho quatro presidentes.|Estou no Dacota do Sul.|Monte Rushmore|Esfinge|Cristo Redentor|Moais|Cada cara tem cerca de 18 metros.
0|Sou um lago de sal no altiplano.|Depois da chuva viro um espelho gigante.|Fico na Bolívia.|Salar de Uyuni|Mar Morto|Lago Titicaca|Atacama|Debaixo de mim há muito lítio.
0|Sou uma barreira viva que se vê do espaço.|Fico ao largo da Austrália.|Sou feita de coral.|Grande Barreira de Coral|Atol das Maldivas|Barreira de Belize|Mar de Sargaços|Estendo-me por mais de 2000 quilómetros.
0|Sou um conjunto famoso de quedas de água.|Fico entre os Estados Unidos e o Canadá.|Há quem me atravessasse num barril.|Cataratas do Niágara|Cataratas Vitória|Cataratas do Iguaçu|Salto Ángel|Annie Taylor desceu-me num barril em 1901.
0|Sou a queda de água mais alta do mundo.|Caio de um planalto na Venezuela.|Tenho o nome de um aviador.|Salto Ángel|Iguaçu|Niágara|Cataratas Vitória|Jimmie Angel deu-me fama nos anos 30.
0|Fui um militar antes de ser imperador.|Coloquei a coroa na minha própria cabeça.|Nasci na Córsega.|Napoleão Bonaparte|Júlio César|Carlos Magno|Alexandre Magno|O código civil que promovi ainda influencia muitos países.
0|Aos 20 anos já era rei.|Nunca perdi uma grande batalha.|Fundei Alexandria.|Alexandre Magno|Júlio César|Aníbal|Ciro|Morri com 32 anos.
0|Atravessei os Alpes com elefantes.|Vinha de Cartago.|Fui o grande inimigo de Roma.|Aníbal|Átila|Spartacus|Alexandre Magno|A maior parte dos elefantes não sobreviveu à campanha.
0|Fui uma rainha que falava várias línguas.|Governei o Egito.|O meu fim está ligado a uma serpente.|Cleópatra|Nefertiti|Hatchepsut|Zenóbia|A minha família era de origem grega.
0|Liderei um exército em França muito jovem.|Disse ouvir vozes.|Fui queimada em Ruão.|Joana d'Arc|Maria Antonieta|Catarina de Médicis|Santa Teresa|Fui canonizada em 1920.
0|Passei 27 anos preso.|Fui presidente do meu país.|Combati o apartheid.|Nelson Mandela|Mahatma Gandhi|Martin Luther King|Desmond Tutu|Partilhei o Nobel da Paz em 1993.
0|Caminhei até ao mar para apanhar sal.|Defendi a não violência.|Ajudei a Índia a tornar-se independente.|Gandhi|Mandela|Buda|Nehru|A Marcha do Sal durou 24 dias.
0|Escrevi uma sinfonia já sem ouvir.|Nasci em Bona.|Para Elisa é meu.|Beethoven|Mozart|Bach|Schubert|A minha Nona inspirou o hino europeu.
0|O meu quadro mais famoso é uma noite cheia de redemoinhos.|Pintei girassóis.|Vendi muito pouco em vida.|Van Gogh|Monet|Gauguin|Cézanne|O meu irmão Theo sustentou-me.
0|Pintei nenúfares num jardim com uma ponte japonesa.|Dei nome a um movimento sem querer.|O quadro chamava-se Impressão, nascer do sol.|Claude Monet|Renoir|Degas|Manet|Fiz cerca de 250 quadros de nenúfares.
0|Usava um bigode comprido e pontiagudo.|Nasci em Figueres.|Pintei relógios moles.|Salvador Dalí|Picasso|Miró|Magritte|Passeei uma vez um papa-formigas em Paris.
0|Sofri um acidente que me deixou em dores.|Pintei muitos autorretratos.|Sou mexicana.|Frida Kahlo|Diego Rivera|Georgia O'Keeffe|Paula Rego|Pintava também deitada, com um cavalete próprio.
0|Fui uma pintora portuguesa que viveu em Londres.|As minhas histórias pintadas são intensas e estranhas.|Tenho um museu em Cascais.|Paula Rego|Vieira da Silva|Josefa de Óbidos|Aurélia de Sousa|A Casa das Histórias é o meu museu.
0|Foi-me atribuído o primeiro programa de computador.|Era filha de um poeta famoso.|Trabalhei com Charles Babbage.|Ada Lovelace|Marie Curie|Grace Hopper|Hedy Lamarr|O meu pai era Lord Byron.
0|Era atriz de Hollywood.|Criei um sistema de saltos de frequência.|A minha ideia ajudou a tecnologia sem fios.|Hedy Lamarr|Audrey Hepburn|Ada Lovelace|Grace Kelly|Registei a patente em 1942 com um compositor.
0|Fui a primeira mulher no espaço.|Era paraquedista amadora.|Sou russa.|Valentina Tereshkova|Sally Ride|Laika|Svetlana Savitskaya|Voei em 1963.
1|Fui uma cadela apanhada nas ruas de Moscovo.|Fui para o espaço em 1957.|O meu nome é famoso.|Laika|Belka|Strelka|Balto|Nessa altura ainda não se sabia trazer a nave de volta.
1|Puxei um trenó para levar soro a uma cidade isolada.|Fui um cão do Alasca.|Tenho uma estátua em Nova Iorque.|Balto|Laika|Hachiko|Lassie|A corrida do soro aconteceu em 1925.
1|Esperei o meu dono numa estação durante anos.|Sou um cão japonês.|Tenho uma estátua em Shibuya.|Hachiko|Balto|Lassie|Toto|O meu dono era um professor universitário.
0|Criei um detetive que usava as suas pequenas células cinzentas.|Desapareci durante onze dias em 1926.|Sou a rainha do crime.|Agatha Christie|Arthur Conan Doyle|Enid Blyton|Virginia Woolf|A minha peça A Ratoeira está em cena há décadas.
0|Escrevi a história de um boneco que vira menino.|Sou italiano.|Usei um nome tirado da aldeia da minha mãe.|Carlo Collodi|Gianni Rodari|Umberto Eco|Italo Calvino|O meu apelido verdadeiro era Lorenzini.
0|Era filho de um sapateiro.|Sou dinamarquês.|Escrevi O Soldadinho de Chumbo.|Hans Christian Andersen|Irmãos Grimm|Perrault|La Fontaine|O meu aniversário é o Dia Internacional do Livro Infantil.
0|Escrevi viagens ao centro da Terra e à Lua.|Sou francês.|Sonhei com submarinos antes de serem comuns.|Júlio Verne|H. G. Wells|Victor Hugo|Alexandre Dumas|Sou dos autores mais traduzidos do mundo.
1|Sou uma planta que come moscas.|Fecho-me quando me tocam duas vezes.|Sou nativa de uma pequena região americana.|Vénus-papa-moscas|Jarro|Drosera|Mimosa|Conto os toques para não fechar em falso.
0|Vivo mais de mil anos no deserto.|Só tenho duas folhas.|Sou da Namíbia e Angola.|Welwitschia|Cato|Baobá|Aloé|Apesar do aspeto despedaçado, são sempre as mesmas duas folhas.
0|O meu tronco é gigantesco e guarda água.|Pareço ter as raízes no ar.|Sou uma árvore africana.|Embondeiro|Sequoia|Palmeira|Acácia|Há exemplares com mais de mil anos.
0|Dou flores raras e cheiro a carne podre.|Posso ter mais de um metro de largura.|Vivo nas florestas do Sudeste Asiático.|Rafflesia|Orquídea|Nenúfar-gigante|Girassol|Não tenho folhas nem caule visíveis: vivo como parasita.
0|A minha casca é tirada sem me matar.|Demoro anos a voltar a tê-la.|Faço rolhas.|Sobreiro|Azinheira|Carvalho|Pinheiro|A tiragem faz-se de nove em nove anos, pelo menos.
1|Sou um fruto que cheira tão mal que sou proibido em alguns transportes.|Tenho espinhos.|Sou popular no Sudeste Asiático.|Durião|Jaca|Lichia|Pitaya|Há quem adore o meu sabor cremoso.
1|Tenho uma casca cor-de-rosa com escamas e polpa branca às pintinhas.|Nasço num cato.|Chamam-me fruta do dragão.|Pitaia|Lichia|Figo-da-índia|Maracujá|A minha flor abre à noite.
0|Fui a sobremesa batizada em homenagem a uma bailarina russa.|Sou de claras e crocante por fora.|A Austrália e a Nova Zelândia disputam-me.|Pavlova|Merengue|Tiramisu|Suspiro|O nome homenageia Anna Pavlova.
0|O meu nome quer dizer puxa-me para cima.|Levo café e mascarpone.|Venho de Itália.|Tiramisu|Panna cotta|Cannoli|Zabaione|Apareci nos menus só na segunda metade do século XX.
1|Fui criado para um conde que não queria largar o jogo.|Sou pão com coisas no meio.|Levo o nome dele.|Sanduíche|Hambúrguer|Cachorro-quente|Wrap|A lenda é sobre o conde de Sandwich.
0|Sou um queijo com furos.|Os buracos vêm de gás.|Sou suíço.|Emmental|Gruyère|Brie|Parmesão|Bactérias libertam dióxido de carbono enquanto amadureço.
0|Sou um molho frio batido com gema e azeite ou óleo.|Há quem diga que nasci em Mahón.|Vou bem com batatas fritas.|Maionese|Ketchup|Mostarda|Aioli|A origem do meu nome ainda se discute.
1|Sou um jogo em que o alvo é tirar peças sem derrubar a torre.|Sou feito de blocos de madeira.|O meu nome quer dizer construir em suaíli.|Jenga|Dominó|Mikado|Tangram|A minha criadora cresceu em África.
1|Sou um jogo em que se compram ruas.|Uma mulher criou uma primeira versão para criticar os senhorios.|Há dinheiro de papel.|Monopólio|Cluedo|Risco|Jogo da Glória|Lizzie Magie patenteou o meu antepassado em 1904.
1|Sou um jogo em que se descobre o assassino.|Há salas, armas e suspeitos.|Nasci em Inglaterra.|Cluedo|Monopólio|Scrabble|Mastermind|Fui inventado nos anos 40.
0|Vivo dos pontos de letras.|Nasci durante a Grande Depressão.|O meu tabuleiro tem casas que duplicam palavras.|Scrabble|Palavras cruzadas|Boggle|Monopólio|O criador contou letras em jornais para definir os pontos.
1|Tenho o peito vermelho e o dorso verde brilhante.|Vivo nas florestas de montanha da América Central.|Tenho uma cauda de penas verdes muito compridas e sou símbolo da Guatemala.|Quetzal|Tucano|Arara|Colibri|A moeda da Guatemala tem o meu nome.
1|O meu bico é enorme mas muito leve.|Durmo com ele pousado nas costas.|Vivo nas florestas da América e o bico é muito colorido.|Tucano|Arara|Calau|Quetzal|O bico também me ajuda a libertar calor.
0|Nasci como brincadeira de um professor de ginástica num inverno rigoroso.|Comecei com cestos pregados na parede.|Marca-se atirando uma bola ao aro.|Basquetebol|Voleibol|Andebol|Netball|James Naismith criou as primeiras regras em 1891.
1|Fui um imperador que mandou fazer um exército de barro.|Unifiquei a China.|Procurei o elixir da vida eterna.|Qin Shi Huang|Gengis Khan|Kublai Khan|Confúcio|Os guerreiros foram achados por agricultores a abrir um poço, em 1974.
0|Criei um dos maiores impérios terrestres da história.|Vim das estepes.|O meu título significa algo como soberano universal.|Gengis Khan|Átila|Kublai Khan|Tamerlão|O local do meu túmulo continua desconhecido.
1|Sou um mamífero que dorme quase todo o inverno.|Tenho uma barriga redonda e moro em tocas.|Há um dia em fevereiro em que dizem que prevejo o tempo.|Marmota|Ouriço|Texugo|Castor|O Dia da Marmota celebra-se a 2 de fevereiro.
0|Sou uma dança de salão nascida à beira do rio da Prata.|Danço-me agarrado, com pausas e cortes secos.|Buenos Aires e Montevideu reclamam-me.|Tango|Samba|Fado|Flamenco|A UNESCO reconheceu-me como património imaterial em 2009.
1|Guardo água, mas não sou um balde.|Vivo em terras secas e cresço devagar.|Estou coberto de espinhos.|Cato|Palmeira|Sobreiro|Feto|Muitos catos fazem a fotossíntese no caule.
1|Começo pequeno, numa casca, e passo meses no escuro.|Os meus pais podem passar o frio a tomar conta de mim.|Sou a ave que põe os maiores ovos.|Avestruz|Ema|Cisne|Peru|Um ovo meu pesa mais de um quilo.
1|Tenho listras, mas não sou zebra.|Sei nadar muito bem, o que surpreende muita gente.|Sou o maior dos felinos.|Tigre|Leão|Leopardo|Jaguar|Cada tigre tem um padrão de riscas único.
1|Passo a vida pendurado, mas não sou morcego.|A minha cauda serve-me de quinta mão.|Tenho fama de imitar e de gostar de bananas.|Macaco|Preguiça-anã|Lémure|Esquilo-voador|Alguns macacos das Américas agarram-se com a cauda.
0|Vivo no mar, sou quase todo água.|Não tenho cérebro nem coração.|Arrasto tentáculos que picam.|Alforreca|Lula|Anémona|Choco|Há alforrecas na Terra há mais de 500 milhões de anos.
1|Ando de lado sem pedir licença.|Trago a casa às costas, mas é a minha própria.|Tenho duas pinças.|Caranguejo|Lagosta|Escorpião|Camarão|Muitos caranguejos conseguem regenerar uma pinça.
1|Sou pequeno e ando com as minhas reservas nas bochechas.|Gosto de correr numa roda.|Sou um animal de estimação muito fofo.|Hamster|Porquinho-da-índia|Chinchila|Ratinho|Os hamsters são mais ativos ao anoitecer.
0|Sou um mamífero que nasce quase do tamanho de um feijão.|A minha mãe leva-me numa bolsa.|Saltito pela Austrália com uma cauda forte.|Canguru|Vombate|Diabo-da-tasmânia|Lebre|Os cangurus não conseguem andar facilmente para trás.
1|Sou um rei das alturas com uma cabeça careca ou penas brancas.|Vejo pequenas presas a grande distância.|Sou símbolo de muitos países.|Águia|Falcão|Milhafre|Abutre|A águia-careca tem na verdade penas brancas na cabeça.
0|Construo montes de terra enormes.|Somos milhares com uma rainha.|Gosto muito de comer madeira.|Térmita|Formiga-carpinteira|Besouro|Traça|Alguns montes de térmitas têm vários metros de altura.
1|Sou uma gota de luz que pisca no verão.|Acendo sem aquecer quase nada.|Sou um inseto, apesar do nome sugerir o contrário.|Pirilampo|Libélula|Gafanhoto|Grilo|A luz dos pirilampos é uma reação química.
1|Canto à noite esfregando as asas.|Se me aproximas, calo-me.|O meu som é usado nos filmes para mostrar silêncio.|Grilo|Cigarra|Louva-a-deus|Gafanhoto|Os grilos ouvem com órgãos nas patas da frente.
1|Sou um peixe que sobe rios para pôr ovos.|Tenho carne cor de rosa.|Os ursos adoram apanhar-me.|Salmão|Truta|Atum|Sardinha|Muitos salmões regressam ao rio onde nasceram.
0|Sou um mamífero com um corno no nariz, ou dois.|O meu corno é feito do mesmo material que os teus cabelos.|Tenho pele grossa e peso toneladas.|Rinoceronte|Búfalo|Facochero|Tapir|O corno é de queratina.
1|Sou redondo e cheio de picos.|Vivo na terra, mas há um primo meu no mar.|Enrolo-me para me proteger.|Ouriço|Porco-espinho|Toupeira|Tatu|Um ouriço adulto tem milhares de picos.
1|Tenho uma cauda que posso largar.|Passo horas ao sol para aquecer.|Sou um réptil pequeno que corre nos muros.|Sardanisca|Tritão|Salamandra|Cobra-de-vidro|A cauda volta a crescer, mas não fica igual.
0|Sou a ave que não voa e cheira muito bem, à noite.|Tenho o bico comprido com narinas na ponta.|Sou símbolo da Nova Zelândia.|Quivi|Pinguim-azul|Emu|Galinhola|O ovo do quivi é enorme para o tamanho da ave.
1|Sou uma ave grande de pescoço comprido.|Durmo muitas vezes de pé numa pata.|Há quem diga que trago bebés.|Cegonha|Garça|Grou|Ibis|Em Portugal há cegonhas que já não migram.
1|Sou frio, doce e venho em sabores.|Deito-me num cone.|Derreto se me distraíres.|Gelado|Iogurte|Pudim|Sorvete de fruta em calda|No tempo antigo faziam-se sobremesas com neve.
1|Sou um disco com molho e queijo.|Vou ao forno muito quente.|Nasci famoso em Itália.|Piza|Lasanha|Focaccia|Quiche|A palavra pizza aparece em textos do século X.
0|Sou um fruto com uma coroa e sementes aos montes.|Na mitologia grega prendi uma deusa ao mundo dos mortos.|Sou vermelha por dentro, cheia de bagos.|Romã|Melancia|Framboesa|Figo|Perséfone comeu sementes de romã.
1|Sou uma fruta grande, verde por fora.|Tenho água aos litros no interior.|Sou vermelha com sementes pretas.|Melancia|Meloa|Papaia|Abóbora|Há melancias quadradas criadas no Japão.
1|Sou um fruto muito azedo.|Sou amarelo.|Dou a limonada.|Limão|Lima|Toranja|Marmelo|Os marinheiros usavam citrinos contra o escorbuto.
0|Sou uma especiaria que já foi moeda e pagou rendas.|Vim da Índia para a Europa em caravelas.|Pico-te o nariz e moo-me à mesa.|Pimenta|Cravinho|Cominho|Mostarda|Vasco da Gama procurava-a.
1|Sou um brinquedo que sobe no vento.|Preciso de um fio.|Há festivais inteiros para me ver.|Papagaio de papel|Avião de papel|Balão|Frisbee|Os papagaios surgiram na China há muitos séculos.
1|Sou um brinquedo que anda para cima e para baixo num fio.|Sou redondo e venho aos pares de discos.|Tenho truques como o passeio do cão.|Ioiô|Pião|Diábolo|Bilboquê|Houve ioiôs levados ao espaço.
1|Rodo sobre um bico.|Lançam-me com um cordel.|Quando paro de girar, tombo.|Pião|Ioiô|Disco|Catavento|O pião é um dos brinquedos mais antigos.
0|Sou um jogo de 28 peças.|Cada peça tem dois números.|Gosto de cair em fila.|Dominó|Mahjong|Damas|Gamão|Há recordes com milhões de peças a cair.
1|Sou um jogo de tabuleiro com cavalos ou pinos e um dado.|Voltas para casa se te apanharem.|Temos quatro cores.|Ludo|Glória|Damas|Trivial|Vem de um antigo jogo indiano chamado pachisi.
1|Sou um instrumento de percussão com pele esticada.|Bate-se com baquetas.|Marco o ritmo nas marchas.|Tambor|Pandeireta|Xilofone|Ferrinhos|Há tambores desde a pré-história.
1|Tenho foles e teclas ou botões.|Toca-se nas festas populares.|Abro e fecho para respirar.|Acordeão|Órgão|Harmónio de boca|Realejo|A concertina é uma parente mais pequena.
0|Sou de metal e tenho uma vara que desliza.|Sou primo da trompete.|A minha nota muda quando estico o braço.|Trombone|Tuba|Trompa|Fagote|A vara substitui os pistões.
1|Sou uma bola de gás muito quente.|Faço sombras e bronzeados.|Sem mim não havia vida.|Sol|Sírius|Vénus|Lua cheia|A luz que me vês saiu há oito minutos.
0|Sou um planeta vizinho que brilha muito ao anoitecer.|Tenho nuvens espessas que me aquecem.|Chamam-me estrela da manhã.|Vénus|Marte|Mercúrio|Júpiter|É o planeta mais quente do Sistema Solar.
0|Sou o planeta mais longe do Sol.|Sou azul e ventoso.|Fui encontrado com cálculos antes de ser visto.|Neptuno|Éris|Sedna|Titã|Uma volta minha ao Sol dura 165 anos.
1|Sou um rio de fogo quando saio da terra.|Quando arrefeço, viro rocha.|Saio dos vulcões.|Lava|Cinza|Geiser|Fuligem|Debaixo da terra chama-se magma.
0|Sou um jato de água quente que sai do chão.|Os de Islândia e de Yellowstone são famosos.|Sou pontual em alguns casos.|Géiser|Cascata|Nascente termal|Poço artesiano|A palavra vem de um géiser islandês chamado Geysir.
1|Caio do céu em bolinhas duras.|Posso amolgar carros.|Apareço em trovoadas, mesmo no verão.|Granizo|Geada|Orvalho|Neblina|Algumas pedras são maiores que bolas de golfe.
0|Tenho um olho calmo no meio de muito vento.|Ganho um nome de pessoa.|Nasço sobre mares quentes.|Furacão|Tornado|Ciclone de areia|Monção|No Pacífico chamam-me tufão.
1|Sou um funil de vento que toca o chão.|Posso levantar carros.|Sou comum nas planícies dos Estados Unidos.|Tornado|Redemoinho de pó|Ventania|Tsunami|A zona chama-se Corredor dos Tornados.
0|Sou uma onda gigante que nasce de um sismo no mar.|Viajo depressa como um avião em mar aberto.|O meu nome vem do japonês.|Tsunami|Maré|Macaréu|Ressaca|Às vezes o mar recua antes de eu chegar.
1|Levo cartas e postais de um lado a outro.|Visto-me muitas vezes de vermelho em Portugal.|Tenho uma ranhura.|Marco do correio|Cabine telefónica|Parquímetro|Caixa do multibanco|Os marcos vermelhos são comuns desde o século XIX.
1|Sou uma máquina que dá notas.|Pede-te um código.|Há uma rede portuguesa com o meu nome.|Multibanco|Cofre|Balança|Máquina de bilhetes|A rede Multibanco arrancou em 1985.
1|Mostro as horas com o sol.|Não faço tiquetaque.|Preciso de uma sombra.|Relógio de sol|Relógio de água|Relógio de cuco|Metrónomo|À noite não sirvo para nada.
1|Sou uma peça de vidro que te ajuda a ver.|Ponho-me no nariz.|Tenho hastes para as orelhas.|Óculos|Lupa|Binóculos|Monóculo|Os primeiros apareceram em Itália no século XIII.
0|Vejo coisas minúsculas.|Tenho lentes e uma luz por baixo.|Ajudei a descobrir as bactérias.|Microscópio|Telescópio|Lupa|Estetoscópio|Leeuwenhoek fazia os seus em casa.
0|Vejo coisas longínquas.|Galileu apontou-me ao céu.|Há um meu a orbitar a Terra chamado Hubble.|Telescópio|Microscópio|Sextante|Binóculo|O James Webb está muito mais longe que o Hubble.
1|Sou um fecho com duas fitas cheias de ganchos.|Faço barulho quando me abrem.|Estou em muitos sapatos de criança.|Velcro adesivo|Fecho de correr|Botão|Atacador|A ideia nasceu de carrapiços agarrados a um cão.
1|Coso sem ter mãos.|Tenho agulha e um pedal ou um motor.|Fui muito popular nas casas.|Máquina de costura|Tear|Roca|Tricotadeira|Há máquinas com pedal que ainda funcionam.
0|Sou uma invenção que guarda o frio.|Muita gente me encheu de ímanes.|Tenho uma luz que se apaga quando fecham a porta.|Frigorífico|Congelador de arca|Garrafa térmica|Ar condicionado|Antes de mim usavam-se caixas com gelo.
1|Subo e desço pessoas sem escadas.|Tenho botões com números.|Vivo nos prédios altos.|Elevador|Escada rolante|Teleférico|Grua|Elisha Otis mostrou um travão de segurança no século XIX.
0|Sou um cavalo de ferro que anda em carris.|A minha primeira força foi o vapor.|Tenho carruagens.|Comboio|Elétrico|Metro|Carroça|Em Portugal o primeiro andou em 1856.
1|Voo sem asas, só com ar quente.|Levo gente num cesto.|Subo devagar e sem motor.|Balão de ar quente|Dirigível|Parapente|Asa-delta|Os primeiros passageiros foram uma ovelha, um pato e um galo.
1|Ando debaixo de água com gente dentro.|Tenho periscópio.|Sou usado por marinhas e cientistas.|Submarino|Batiscafo|Torpedo|Barcaça|Há submarinos capazes de ficar meses submersos.
0|Sou um barco de Veneza.|O meu condutor rema de pé.|Levo casais pelos canais.|Gôndola|Rabelo|Canoa|Jangada|São quase sempre pintadas de preto.
0|Sou um barco que transportava vinho no Douro.|Tenho uma vela quadrada e um leme comprido.|Ainda me veem junto a Gaia.|Barco rabelo|Moliceiro|Caravela|Fragata|Levavam pipas do vinho do Porto.
0|Sou um barco colorido de Aveiro.|Tenho a proa pintada com desenhos.|Apanhava moliço.|Moliceiro|Rabelo|Traineira|Gôndola|O moliço era usado como adubo.
0|Sou um navio rápido das Descobertas.|Tinha velas triangulares.|Fui inovação portuguesa.|Caravela|Galeão|Nau|Fragata|As velas latinas ajudavam a navegar contra o vento.
1|Sou um palco com trapézios e palhaços.|Ando de terra em terra.|Tenho uma tenda grande.|Circo|Teatro|Feira|Parque|O primeiro circo moderno surgiu em Inglaterra.
1|Tenho muitos livros e silêncio.|Empresto sem cobrar.|Há um cartão para entrar.|Biblioteca|Livraria|Museu|Arquivo|A de Alexandria foi uma das mais famosas da antiguidade.
0|Guardo coisas antigas e obras para todos verem.|Tenho vigilantes e etiquetas.|O Louvre é um dos meus exemplos.|Museu|Galeria|Arquivo|Biblioteca|Há museus dedicados a quase tudo, até a batatas fritas.
0|Fui um rei que ofereceu um elefante ao Papa.|Vivi na época das grandes viagens.|Dei o nome ao estilo manuelino.|D. Manuel I|D. João II|D. Sebastião|D. João V|O elefante chamava-se Hanno.
0|Fui navegador que dobrou o Cabo das Tormentas.|Morri num naufrágio anos depois.|O meu apelido é Dias.|Bartolomeu Dias|Diogo Cão|Gil Eanes|Pedro Álvares Cabral|O cabo passou a chamar-se da Boa Esperança.
0|Cheguei ao Brasil em 1500.|Comandava uma armada que ia para a Índia.|Sou de Belmonte.|Pedro Álvares Cabral|Vasco Núñez de Balboa|Diogo Cão|Fernão Mendes Pinto|A viagem continuou depois para a Índia.
0|Fui um rei que plantou fama de justiceiro.|Amei Inês de Castro.|O meu túmulo está em Alcobaça.|D. Pedro I|D. Fernando|D. João I|D. Afonso IV|O túmulo de Inês está também em Alcobaça.
0|Fui uma rainha que, diz a lenda, transformou pão em rosas.|Vim de Aragão.|Sou santa e tenho ligação a Coimbra.|Rainha Santa Isabel|D. Leonor|D. Maria I|D. Filipa|A lenda mostra-me a ajudar os pobres às escondidas.
0|Há quem diga que sou mais lenda do que história.|Trabalhava com farinha e um forno.|Em 1385, dizem que usei a pá contra soldados.|Brites de Almeida|Maria da Fonte|Deu-la-Deu Martins|Filipa de Vilhena|A lenda diz que encontrou castelhanos escondidos no forno.
1|Sou um super-herói que só sai à noite.|Uso uma capa escura.|O meu símbolo é um morcego.|Batman|Robin|Demolidor|Zorro|Não tenho superpoderes, só treino e engenhocas.
1|Sou um herói com escudo redondo.|Fui congelado durante décadas.|Visto as cores de uma bandeira.|Capitão América|Homem de Ferro|Thor|Ciclope|A primeira capa mostra-o a dar um murro num vilão.
1|Sou um ogre que gosta de cebolas como comparação.|Tenho um amigo falador.|Vivo num pântano.|Shrek|Fiona|Hulk|Mike|Shrek compara os ogres a cebolas com camadas.
1|Sou um boneco de neve que adora o verão.|Gosto de abraços.|O meu nariz é uma cenoura.|Olaf|Sven|Frosty|Baymax|Foi feito pela magia da Elsa.
1|Sou um peixe azul que esquece tudo.|Falo baleiês.|Ajudo a procurar um filho perdido.|Dory|Nemo|Gill|Bubbles|Teve filme próprio em 2016.
1|Sou um leãozinho que fugiu de casa.|Cantei sem preocupações com um suricata.|Voltei para ser rei.|Simba|Nala|Kovu|Alex|Hakuna Matata significa sem problemas em suaíli.
0|Sou um detetive belga com bigode.|Falo das minhas pequenas células cinzentas.|Fui criado por Agatha Christie.|Poirot|Maigret|Watson|Miss Marple|Surgiu num romance de 1920.
1|Sou uma cidade onde as ruas são de água.|Tenho um carnaval de máscaras.|Fico no nordeste de Itália.|Veneza|Florença|Amesterdão|Bruges|A praça mais famosa é a de São Marcos.
1|Sou uma ave que repete o que ouve.|Tenho penas coloridas.|Vivo muitos anos e apareço nos ombros dos piratas.|Papagaio|Arara-anã|Corvo|Canário|Alguns papagaios vivem mais de 60 anos.
1|Sou um animal com uma tromba? Só pequena.|Sou parente do cavalo e do rinoceronte.|As minhas crias nascem com riscas e pintas.|Tapir|Javali|Ocapi|Capivara|A tromba serve para agarrar folhas.
1|Sou o maior roedor do mundo.|Adoro água.|Sou famosa pelo ar tranquilo.|Capivara|Castor|Lontra|Nútria|Há aves que descansam em cima de capivaras.
1|Sou um peixe achatado.|Tenho os dois olhos do mesmo lado.|Escondo-me na areia do fundo.|Linguado|Raia|Sardinha|Carapau|Em pequeno tenho um olho de cada lado.
1|Sou um animal marinho com cinco braços, quase sempre.|Se perco um braço, posso fazê-lo crescer.|O meu nome lembra o céu.|Estrela-do-mar|Ouriço-do-mar|Anémona|Lula|Há espécies com muito mais de cinco braços.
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
1|Ordena pelo tempo de gestação, do mais curto para o mais longo|Rato|Gato|Pessoa|Elefante|A elefanta leva quase dois anos.
1|Ordena por altura do animal adulto, do mais baixo para o mais alto|Gato|Cabra|Cavalo|Girafa|Só o pescoço da girafa pode medir cerca de dois metros.
1|Ordena por tamanho, do menor para o maior|Átomo|Célula|Formiga|Elefante|Numa só célula há muitos biliões de átomos.
1|Ordena por tamanho, do menor para o maior|Lua|Terra|Júpiter|Sol|No Sol caberiam mais de um milhão de Terras.
1|Ordena pela área, do continente menor para o maior|Oceânia|Europa|África|Ásia|A Ásia ocupa quase um terço das terras emersas.
1|Ordena pela área, do país menor para o maior|Vaticano|Portugal|França|Rússia|A Rússia tem onze fusos horários.
0|Ordena pela área, do país menor para o maior|Índia|Austrália|Brasil|Canadá|O Canadá é o segundo maior país do mundo.
0|Ordena pela população, do país menos para o mais populoso|Islândia|Portugal|Itália|Estados Unidos|A Islândia tem menos gente do que muitas cidades.
0|Ordena pela área do oceano, do menor para o maior|Ártico|Índico|Atlântico|Pacífico|O Pacífico é maior do que todas as terras juntas.
0|Ordena por altitude, da montanha mais baixa para a mais alta|Pico|Monte Branco|Kilimanjaro|Evereste|O Evereste ainda cresce uns milímetros por ano.
0|Ordena por altura, da estrutura mais baixa para a mais alta|Torre de Pisa|Big Ben|Grande Pirâmide de Gizé|Torre Eiffel|A Grande Pirâmide tinha originalmente cerca de 146 m.
0|Ordena por data de inauguração, da mais antiga para a mais recente|Estátua da Liberdade|Torre Eiffel|Cristo Redentor|Ópera de Sydney|A Liberdade é de 1886 e a Ópera de 1973.
0|Ordena da mais antiga para a mais recente|Stonehenge|Coliseu de Roma|Machu Picchu|Taj Mahal|Stonehenge começou há cerca de 5000 anos.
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
1|Ordena o ciclo da borboleta, do início para o fim|Ovo|Lagarta|Crisálida|Borboleta|A lagarta quase só come.
1|Ordena pelo alfabeto grego, da primeira para a última|Alfa|Beta|Delta|Ómega|A palavra "alfabeto" junta as duas primeiras.
0|Ordena os algarismos romanos, do menor para o maior valor|L|C|D|M|Valem 50, 100, 500 e 1000.
0|Ordena pela dureza na escala de Mohs, do mais mole para o mais duro|Talco|Calcite|Quartzo|Diamante|Friedrich Mohs criou a escala em 1812.
0|Ordena pelo número atómico, do menor para o maior|Hidrogénio|Carbono|Ferro|Ouro|São 1, 6, 26 e 79.
1|Ordena pelo comprimento do animal adulto, do mais curto para o mais longo|Joaninha|Rato|Crocodilo|Baleia-azul|A baleia-azul pode chegar aos 30 metros.
1|Ordena pelo número de lados ou cantos, de menos para mais|Heptágono|Octógono|Eneágono|Decágono|Os sinais de STOP têm oito lados.
0|Ordena os prefixos informáticos, do menor para o maior|Quilobyte|Megabyte|Gigabyte|Terabyte|Cada passo é cerca de mil vezes maior.
1|Ordena as festas pela data no ano, a começar em janeiro|Dia de Reis|Carnaval|São João|Natal|O Carnaval muda de data todos os anos.
1|Ordena os santos populares e festas pela data, de junho em diante|Santo António|São João|São Pedro|Assunção de Maria|São 13, 24 e 29 de junho e 15 de agosto.
0|Ordena os feriados portugueses a começar em janeiro|Dia da Liberdade|Dia de Portugal|Implantação da República|Restauração da Independência|São 25 de abril, 10 de junho, 5 de outubro e 1 de dezembro.
1|Ordena o ciclo da rã, do início para o fim|Ovo|Girino|Rã com cauda|Rã adulta|A cauda é reabsorvida pelo corpo.
1|Ordena o caminho da comida no corpo, do início para o fim|Boca|Esófago|Estômago|Intestino|O intestino de um adulto mede vários metros.
1|Ordena do mais pequeno para o maior|Planeta|Sistema Solar|Galáxia|Universo|A nossa galáxia chama-se Via Láctea.
1|Ordena as aves pelo tamanho adulto, da menor para a maior|Pardal|Pombo|Cegonha|Avestruz|O ovo de avestruz pesa mais de um quilo.
1|Ordena pela quantidade, de menos para mais|Luzes de um semáforo|Anéis olímpicos|Cores do arco-íris|Autocolantes numa face do cubo de Rubik|São 3, 5, 7 e 9.
0|Ordena estas quantidades, da menor para a maior|Peças de um jogador de xadrez|Peças de dominó|Cartas de um baralho francês|Casas do xadrez|São 16, 28, 52 e 64.
1|Ordena pelo número de jogadores em campo por equipa, de menos para mais|Ténis de pares|Polo a cavalo|Futsal|Râguebi de 15|São 2, 4, 5 e 15.
0|Ordena pela duração do jogo regulamentar, da mais curta para a mais longa|Basquetebol FIBA|Andebol|Râguebi|Futebol|São 40, 60, 80 e 90 minutos.
0|Ordena os planetas pela duração do ano, do mais curto para o mais longo|Mercúrio|Vénus|Marte|Júpiter|Um ano em Júpiter dura quase doze dos nossos.
0|Ordena os planetas pela distância ao Sol, do mais perto para o mais longe|Júpiter|Saturno|Urano|Neptuno|Neptuno demora cerca de 165 anos a dar uma volta.
0|Ordena os acontecimentos da exploração espacial, do mais antigo para o mais recente|Sputnik|Gagarin no espaço|Primeiros passos na Lua|Telescópio Hubble|São 1957, 1961, 1969 e 1990.
0|Ordena os reis de Portugal, do mais antigo para o mais recente|D. Afonso Henriques|D. Dinis|D. Manuel I|D. José I|Foi no tempo de D. José I que houve o grande terramoto.
0|Ordena os acontecimentos portugueses, do mais antigo para o mais recente|Chegada de Vasco da Gama à Índia|Restauração da Independência|Implantação da República|Entrada na CEE|São 1498, 1640, 1910 e 1986.
0|Ordena os escritores por nascimento, do mais antigo para o mais recente|Gil Vicente|Camões|Eça de Queirós|Saramago|Eça de Queirós foi cônsul em Cuba, Inglaterra e França.
0|Ordena por nascimento, do mais antigo para o mais recente|Galileu|Newton|Darwin|Einstein|Vão do século XVI ao XIX.
1|Ordena pelo aparecimento, do mais antigo para o mais recente|Primeiros peixes|Primeiros dinossauros|Primeiros mamutes-lanosos|Primeiras pirâmides|Os peixes surgiram há centenas de milhões de anos.
0|Ordena os materiais que dão nome a idades antigas, do mais antigo para o mais recente|Pedra|Cobre|Bronze|Ferro|O bronze é uma mistura de cobre e estanho.
0|Ordena as formas de guardar música, da mais antiga para a mais recente|Disco de vinil LP|Cassete|CD|Streaming|São de 1948, anos 60, anos 80 e anos 2000.
0|Ordena os lançamentos, do mais antigo para o mais recente|Game Boy|PlayStation|Nintendo Wii|Nintendo Switch|São 1989, 1994, 2006 e 2017.
1|Ordena os filmes por estreia, do mais antigo para o mais recente|Aladino|Monstros e Companhia|Up: Altamente|Coco|São 1992, 2001, 2009 e 2017.
1|Ordena os filmes por estreia, do mais antigo para o mais recente|Pinóquio da Disney|Cinderela da Disney|A Pequena Sereia|Vaiana|São 1940, 1950, 1989 e 2016.
0|Ordena os livros de Harry Potter pela ordem de publicação|A Pedra Filosofal|A Câmara dos Segredos|O Cálice de Fogo|Os Talismãs da Morte|São o primeiro, o segundo, o quarto e o sétimo.
0|Ordena as figuras musicais, da mais longa para a mais curta|Semibreve|Mínima|Semínima|Colcheia|Cada uma dura metade da anterior.
1|Ordena os naipes da família do violino, do som mais grave para o mais agudo|Contrabaixo|Violoncelo|Viola de arco|Violino|Quanto maior o instrumento, mais grave o som.
1|Ordena pela temperatura, da mais fria para a mais quente|Congelador|Frigorífico|Sala aquecida|Forno a cozer um bolo|Um congelador doméstico anda nos 18 graus negativos.
0|Ordena as cidades portuguesas de norte para sul|Braga|Coimbra|Évora|Faro|Braga é das cidades mais antigas do país.
0|Ordena as capitais europeias de oeste para leste|Lisboa|Paris|Berlim|Varsóvia|Lisboa é a capital mais ocidental da Europa continental.
0|Ordena os países pela área, do menor para o maior|Suíça|Espanha|Argentina|Estados Unidos|A Argentina é o segundo maior país da América do Sul.
0|Ordena as pontes de Lisboa e Porto, da mais antiga para a mais recente|Ponte Maria Pia|Ponte Luís I|Ponte 25 de Abril|Ponte Vasco da Gama|São 1877, 1886, 1966 e 1998.
0|Ordena as invenções, da mais antiga para a mais recente|Máquina de fax|Telefone|Zepelim|Televisão|O fax foi patenteado em 1843, mais de trinta anos antes do telefone.
0|Ordena as invenções, da mais antiga para a mais recente|Carro elétrico|Lâmpada de Edison|Automóvel a gasolina de Benz|Avião dos irmãos Wright|Já havia carros elétricos experimentais nos anos 1830.
0|Ordena as invenções, da mais antiga para a mais recente|Fósforo de fricção|Máquina de costura de Singer|Abre-latas|Isqueiro de bolso Zippo|As latas de conserva surgiram décadas antes do abre-latas.
1|Ordena as invenções, da mais antiga para a mais recente|Fotografia|Fonógrafo|Cinema dos Lumière|Televisão|A primeira fotografia exigiu horas de exposição.
0|Ordena as invenções, da mais antiga para a mais recente|Óculos|Imprensa de Gutenberg|Telescópio|Máquina a vapor de Watt|Os óculos surgiram em Itália no fim do século XIII.
0|Ordena as invenções, da mais antiga para a mais recente|Sanita com autoclismo moderno|Bicicleta com pedais|Frigorífico doméstico|Forno micro-ondas|Harington já desenhara um autoclismo no século XVI.
1|Ordena pela data em que apareceram, do mais antigo para o mais recente|Selo de correio|Cartão postal|Cartão de crédito|Correio eletrónico|O Penny Black é de 1840.
0|Ordena os lançamentos, do mais antigo para o mais recente|Rato de computador|Primeiro telemóvel portátil|Primeiro CD comercial|World Wide Web|O primeiro rato era de madeira.
1|Ordena os lançamentos, do mais antigo para o mais recente|Wikipédia|Facebook|YouTube|Instagram|São 2001, 2004, 2005 e 2010.
0|Ordena do mais antigo para o mais recente|Primeiros tubarões|Primeiras árvores|Primeiros dinossauros|Primeiras flores|Os tubarões são até anteriores às árvores.
1|Ordena pela velocidade máxima a correr, do mais lento para o mais rápido|Galinha|Pessoa a sprintar|Leão|Chita|Um sprinter de elite passa os 40 km/h.
0|Ordena pela duração da gestação, da mais curta para a mais longa|Coelho|Cão|Vaca|Girafa|A girafa passa cerca de quinze meses à espera.
0|Ordena pela vida máxima conhecida, da mais curta para a mais longa|Gato|Pessoa|Baleia-da-gronelândia|Tubarão-da-gronelândia|Estima-se que este tubarão possa viver séculos.
0|Ordena pelo peso, do mais leve para o mais pesado|Cérebro de gato|Cérebro humano|Cérebro de elefante|Cérebro de cachalote|O cérebro do cachalote pesa cerca de 8 kg.
0|Ordena pelo tamanho, do menor para o maior|Vírus|Bactéria|Glóbulo vermelho|Grão de areia|Há vírus que infetam bactérias.
0|Ordena pela área, da menor para a maior|Vaticano|Mónaco|São Marinho|Liechtenstein|O Vaticano tem menos de meio quilómetro quadrado.
0|Ordena pela área, da menor para a maior|Portugal|Islândia|Itália|Gronelândia|Nos mapas comuns a Gronelândia parece muito maior do que é.
0|Ordena pela área, da menor para a maior|Sicília|Islândia|Madagáscar|Gronelândia|A Gronelândia é a maior ilha do mundo.
0|Ordena pelo comprimento, do rio mais curto para o mais longo|Tejo|Reno|Danúbio|Nilo|O Tejo é o maior rio da Península Ibérica.
0|Ordena pela altitude, da mais baixa para a mais alta|Mar Morto|Amesterdão|Madrid|La Paz|O Mar Morto fica cerca de 430 m abaixo do nível do mar.
0|Ordena pela população, da menos para a mais populosa|Austrália|Itália|Japão|Nigéria|Há mais nigerianos do que japoneses e australianos juntos.
0|Ordena pela duração, da mais curta para a mais longa|Guerra Anglo-Zanzibari|Guerra dos Seis Dias|Segunda Guerra Mundial|Guerra dos Cem Anos|A primeira durou menos de uma hora.
0|Ordena pela duração de um dia, do mais curto para o mais longo|Júpiter|Terra|Marte|Vénus|Júpiter roda em menos de dez horas.
1|Ordena pela gravidade à superfície, da mais fraca para a mais forte|Lua|Marte|Terra|Júpiter|Na Lua saltarias muito mais alto.
0|Ordena pela temperatura, da mais fria para a mais quente|Antártida no recorde de frio|Superfície de Vénus|Superfície do Sol|Núcleo do Sol|O centro do Sol ronda os 15 milhões de graus.
0|Ordena por nascimento, do mais antigo para o mais recente|Cleópatra|Marco Polo|Joana d'Arc|Leonardo da Vinci|Marco Polo nasceu em Veneza por volta de 1254.
0|Ordena por data, do mais antigo para o mais recente|Fundação da Universidade de Bolonha|Magna Carta|Peste Negra na Europa|Queda de Constantinopla|Bolonha ensina desde o século XI.
0|Ordena por inauguração, da mais antiga para a mais recente|Metro de Londres|Metro de Paris|Metro de Lisboa|Metro do Porto|Londres abriu o primeiro metro em 1863, com locomotivas a vapor.
0|Ordena os filmes por estreia, do mais antigo para o mais recente|King Kong original|Serenata à Chuva|O Padrinho|Matrix|São 1933, 1952, 1972 e 1999.
0|Ordena pelo ano em que surgiram, do mais antigo para o mais recente|Palavras cruzadas|Monopólio comercial|Cubo de Rubik|Tetris|As palavras cruzadas estrearam num jornal em 1913.
1|Ordena pelo tamanho do ovo, do menor para o maior|Beija-flor|Galinha|Ema|Avestruz|O ovo de beija-flor é do tamanho de um feijão.
1|Ordena pelo número de dentes de um adulto, do menor para o maior|Coelho|Pessoa|Cão|Tubarão-branco|O tubarão vai substituindo os dentes toda a vida.
0|Ordena pelo número de cordas, do menor para o maior|Violoncelo|Guitarra clássica|Guitarra portuguesa|Harpa de concerto|A harpa de concerto tem 47 cordas.
0|Ordena por batimentos do coração em repouso, do mais lento para o mais rápido|Baleia-azul|Elefante|Gato|Musaranho|O musaranho passa os mil batimentos por minuto.
0|Ordena as invenções, da mais antiga para a mais recente|Semáforo|Escada rolante|Ar condicionado moderno|Fita-cola transparente|O primeiro semáforo, a gás, foi instalado em Londres em 1868.
0|Ordena as invenções, da mais antiga para a mais recente|Submarino de Drebbel|Balão de ar quente dos Montgolfier|Comboio a vapor|Bicicleta com pedais|Já havia um submarino a remos no Tamisa por volta de 1620.
1|Ordena pelo tamanho, do mais pequeno para o maior|Musaranho|Ouriço|Texugo|Alce|Há musaranhos que pesam menos de 2 gramas.
0|Ordena pela altitude do ponto mais alto, do mais baixo para o mais alto|Países Baixos continentais|Portugal|Suíça|Nepal|O ponto mais alto dos Países Baixos europeus ronda os 320 metros.
1|Ordena pelo tempo que demora a luz do Sol a chegar, do menor para o maior|Mercúrio|Terra|Júpiter|Neptuno|A Neptuno a luz demora cerca de quatro horas.
1|Ordena pelo número de corações, de menos para mais|Alforreca|Pessoa|Choco|Minhoca comum|A minhoca tem cinco pares de estruturas que bombeiam o sangue.
1|Ordena pelo número de pernas, de menos para mais|Cobra|Avestruz|Escorpião|Caranguejo|O escorpião anda com oito patas e o caranguejo tem dez contando as pinças.
1|Ordena as moedas de euro pelo valor, da menor para a maior|5 cêntimos|20 cêntimos|1 euro|2 euros|Cada país tem a sua face nacional.
1|Ordena as unidades de tempo, da mais curta para a mais longa|Semana|Trimestre|Década|Milénio|Um trimestre tem três meses.
1|Ordena os meses pela ordem no ano, a começar em janeiro|Março|Junho|Setembro|Dezembro|Setembro vem da palavra latina para sete.
1|Ordena pelo número de dias, do menor para o maior|Fevereiro|Abril|Maio|Ano bissexto|Abril tem 30 dias.
1|Ordena as notas musicais a subir na escala|Dó|Mi|Sol|Si|A escala tem sete notas.
1|Ordena pelo tamanho, do mais pequeno para o maior|Ervilha|Noz|Laranja|Melancia|Botanicamente a ervilha é uma semente.
1|Ordena pelo peso típico, do mais leve para o mais pesado|Formiga|Rato|Ovelha|Elefante|Há muitíssimo mais formigas do que pessoas.
1|Ordena pelo número de rodas, de menos para mais|Monociclo|Bicicleta|Triciclo|Automóvel|O monociclo é muito usado no circo.
1|Ordena as fases da Lua a partir da Lua nova|Lua nova|Quarto crescente|Lua cheia|Quarto minguante|Um ciclo dura cerca de 29 dias e meio.
1|Ordena as estações a partir da primavera|Primavera|Verão|Outono|Inverno|No hemisfério sul estão trocadas em relação a nós.
1|Ordena do início do dia para o fim|Amanhecer|Meio-dia|Pôr do sol|Meia-noite|O meio-dia solar nem sempre coincide com o do relógio.
1|Ordena o ciclo de uma planta, do início para o fim|Semente|Rebento|Flor|Fruto|O fruto traz novas sementes.
0|Ordena as camadas da Terra, de fora para dentro|Crosta|Manto|Núcleo externo|Núcleo interno|O núcleo externo é líquido.
0|Ordena as camadas da atmosfera, de baixo para cima|Troposfera|Estratosfera|Mesosfera|Termosfera|O ozono concentra-se na estratosfera.
1|Ordena pela temperatura, da mais fria para a mais quente|Azoto líquido|Gelo de um congelador|Banho morno|Chama de uma vela|O azoto líquido ferve perto de 196 graus negativos.
1|Ordena pelo número de faces, de menos para mais|Pirâmide triangular|Pirâmide quadrada|Cubo|Dado de vinte faces|O dado de vinte faces chama-se icosaedro.
1|Ordena os cintos de judo, do iniciante para o mais avançado|Branco|Amarelo|Verde|Castanho|Antes do preto vem o castanho.
0|Ordena os filmes por estreia, do mais antigo para o mais recente|Dumbo da Disney|Bambi|Peter Pan da Disney|Os Aristogatos|Dumbo estreou em 1941.
0|Ordena os filmes por estreia, do mais antigo para o mais recente|A Idade do Gelo|Os Incríveis|WALL-E|Frozen|A Idade do Gelo é de 2002.
0|Ordena os filmes por estreia, do mais antigo para o mais recente|A Bela e o Monstro da Disney|Toy Story|Monstros e Companhia|Divertida-Mente|A versão animada da Bela e o Monstro é de 1991.
0|Ordena pelo ano de estreia, do mais antigo para o mais recente|Star Wars|Regresso ao Futuro|Titanic|Avatar|Star Wars estreou em 1977.
0|Ordena os lançamentos, do mais antigo para o mais recente|Walkman|Game Boy|iPod|iPad|O primeiro Walkman saiu em 1979.
0|Ordena as descobertas e invenções, da mais antiga para a mais recente|Vacina da varíola|Anestesia com éter em público|Raios X|Penicilina|Jenner testou a vacina em 1796.
0|Ordena os acontecimentos, do mais antigo para o mais recente|Queda de Roma do Ocidente|Fundação de Portugal|Descoberta do caminho marítimo para a Índia|Revolução Industrial|Roma do Ocidente caiu em 476.
0|Ordena os acontecimentos, do mais antigo para o mais recente|Batalha de Ourique|Batalha de Aljubarrota|Conquista de Ceuta|Perda da independência para Espanha|Ourique é de 1139.
0|Ordena os navegadores pelo feito, do mais antigo para o mais recente|Gil Eanes dobra o Bojador|Bartolomeu Dias dobra o Cabo da Boa Esperança|Vasco da Gama chega à Índia|Magalhães parte para a volta ao mundo|O Bojador foi passado em 1434.
0|Ordena pela altura, do mais baixo para o mais alto|Torre de Belém|Torre dos Clérigos|Cristo Rei com o pedestal|Torre Vasco da Gama|A Torre Vasco da Gama passa dos 140 metros.
1|Ordena pela área, do menor para o maior|Corvo|Porto Santo|Terceira|Madeira|O Corvo é a ilha mais pequena dos Açores.
0|Ordena as ilhas dos Açores de oeste para leste|Flores|Faial|Terceira|São Miguel|As Flores ficam na placa norte-americana.
1|Ordena os rios de Portugal pela foz, de norte para sul|Minho|Douro|Mondego|Tejo|O Minho faz fronteira com Espanha.
1|Ordena as cidades de norte para sul|Viana do Castelo|Aveiro|Setúbal|Lagos|Lagos fica no Algarve.
0|Ordena as cidades do mundo de norte para sul|Oslo|Londres|Roma|Cairo|Roma fica mais a norte do que Nova Iorque.
0|Ordena pelo fuso, da que amanhece primeiro para a última|Tóquio|Nova Deli|Lisboa|Nova Iorque|O Japão é chamado o país do Sol Nascente.
0|Ordena pela velocidade, do mais lento para o mais rápido|Preguiça|Pinguim a caminhar|Coelho a correr|Andorinhão em voo|O andorinhão passa meses no ar.
1|Ordena os animais pelo tamanho adulto, do menor para o maior|Joaninha|Rã|Raposa|Urso|A joaninha come muitos pulgões.
1|Ordena pelo tamanho, do mais pequeno para o maior|Aldeia|Cidade|País|Continente|Há países mais pequenos do que muitas cidades.
0|Ordena os planetas pelo tamanho, do menor para o maior|Vénus|Neptuno|Saturno|Júpiter|Neptuno é quase quatro vezes mais largo do que a Terra.
1|Ordena as etapas de fazer pão, do início para o fim|Semear o trigo|Moer o grão|Amassar|Cozer no forno|Antes de cozer, a massa costuma levedar.
`;
// Quem do grupo (só no público Amigos)
const QUEM = ['Quem sobreviveria mais tempo numa ilha deserta?', 'Quem chega sempre atrasado?', 'Quem ganharia um concurso de cultura geral na televisão?', 'Quem adormece primeiro numa festa?', 'Quem seria o primeiro a fugir num filme de terror?', 'Quem gasta mais tempo a escolher no menu?', 'Quem tem mais probabilidade de ficar famoso?', 'Quem perde o telemóvel mais vezes?', 'Quem seria o melhor detetive?', 'Quem fala sozinho?', 'Quem adotaria dez gatos?', 'Quem daria o melhor presidente?'];
