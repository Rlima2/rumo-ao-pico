// Escolha múltipla. tema|k (1 = serve para crianças)|pergunta|certa|errada|errada|errada|sabias que
// Temas: GEO geografia, CIE ciência, HIS história, NAT natureza, ART artes, ECR cinema e música, DES desporto, COM comida
const ESCOLHA = `
NAT|1|Quantos corações tem um polvo?|Três|Um|Dois|Oito|Dois bombeiam sangue para as guelras e o terceiro para o resto do corpo.
NAT|1|Que animal faz cocó em forma de cubo?|Vombate|Coala|Canguru|Texugo|Os cubos não rolam, e o vombate usa-os para marcar território.
NAT|1|De que cor é o sangue do polvo?|Azul|Verde|Vermelho|Transparente|Usa hemocianina, com cobre, em vez de hemoglobina, com ferro.
NAT|1|Qual é o único mamífero capaz de voar a sério?|Morcego|Esquilo-voador|Lémure-voador|Ornitorrinco|Os esquilos e lémures "voadores" apenas planam.
NAT|1|De que cor é a pele de um urso-polar?|Preta|Branca|Cor-de-rosa|Cinzenta|E os pelos não são brancos: são translúcidos.
NAT|1|Como dormem as lontras-marinhas para não se afastarem?|De patas dadas|Enroladas pela cauda|Encostadas pelas cabeças|Em cima de pedras|Também se enrolam em algas para servir de âncora.
NAT|1|Que ave consegue voar para trás?|Beija-flor|Andorinha|Falcão|Gaivota|As suas asas rodam quase como um número oito.
NAT|0|Qual destes animais põe ovos e amamenta as crias?|Ornitorrinco|Morcego|Golfinho|Pinguim|Não tem mamilos: o leite sai por poros na pele.
NAT|1|Quantas vértebras tem o pescoço de uma girafa?|7|14|21|32|É o mesmo número que nós temos; são é muito maiores.
NAT|1|Que destes animais consegue dormir de pé?|Cavalo|Gato|Coelho|Golfinho|Um mecanismo nas patas tranca as articulações enquanto descansa.
NAT|0|Qual é o ser vivo conhecido com a maior área?|Um fungo|Uma baleia|Uma sequoia|Um recife de anémonas|Um cogumelo do género Armillaria, no Oregon, ocupa cerca de 9 km².
NAT|1|O que é, botanicamente, uma banana?|Uma baga|Uma noz|Uma raiz|Uma flor|O morango, curiosamente, não é uma baga em termos botânicos.
NAT|1|Que parte do coala é tão parecida com a nossa que confunde peritos?|Impressões digitais|Dentes|Orelhas|Joelhos|Vistas ao microscópio, são quase indistinguíveis das humanas.
NAT|0|Que animal marinho consegue voltar a uma fase jovem depois de adulto?|Uma medusa|Uma estrela-do-mar|Um tubarão|Uma lagosta|A Turritopsis dohrnii é conhecida como a "medusa imortal".
NAT|1|Qual é o animal mais alto do mundo?|Girafa|Elefante|Avestruz|Camelo|Só a língua pode medir perto de meio metro.
NAT|1|Que peixe tem um macho que fica "grávido"?|Cavalo-marinho|Peixe-palhaço|Atum|Peixe-balão|A fêmea deposita os ovos numa bolsa na barriga do macho.
NAT|0|Que árvore pode viver mais de 4000 anos?|Pinheiro-bristlecone|Eucalipto|Choupo|Palmeira|Alguns destes pinheiros da Califórnia já eram velhos quando Roma nasceu.
NAT|1|Para onde apontam, em geral, os olhos da coruja?|Para a frente, sem rodar nas órbitas|Para os lados, rodando muito|Um para cima e outro para baixo|Para trás|Por isso roda o pescoço, até cerca de 270 graus.
NAT|1|O que fazem as vacas para digerir bem a erva?|Voltam a mastigá-la|Engolem pedras|Dormem de barriga para cima|Bebem lama|O estômago da vaca tem quatro compartimentos.
NAT|0|Que animal usa a própria língua para limpar os olhos e as orelhas?|Girafa|Elefante|Crocodilo|Coruja|A língua escura ajuda a proteger do sol.
NAT|1|Como se chama um grupo de flamingos em inglês?|Uma "extravagância"|Um "arco-íris"|Um "baile"|Uma "fogueira"|Em inglês diz-se "a flamboyance of flamingos".
NAT|1|De onde vem a cor rosa dos flamingos?|Da comida|Do sol|Da água salgada|Nascem assim|Os pigmentos vêm de algas e pequenos crustáceos; as crias nascem cinzentas.
CIE|1|Que planeta tem um dia mais longo do que o seu ano?|Vénus|Marte|Júpiter|Neptuno|Vénus demora 243 dias terrestres a rodar e 225 a dar a volta ao Sol.
CIE|1|Qual é o planeta mais quente do Sistema Solar?|Vénus|Mercúrio|Marte|Júpiter|A atmosfera densa prende o calor: ultrapassa os 450 °C.
CIE|1|Quanto tempo demora a luz do Sol a chegar à Terra?|Cerca de 8 minutos|Cerca de 8 segundos|Cerca de 1 hora|É instantânea|Vemos sempre o Sol como era há oito minutos.
CIE|1|Em que planeta chove, muito provavelmente, diamantes?|Neptuno|Marte|Mercúrio|Vénus|A enorme pressão no interior pode transformar carbono em diamante.
CIE|0|O que pesa, em média, mais no corpo de um adulto: a pele ou o cérebro?|A pele|O cérebro|Pesam o mesmo|Nenhum chega a 1 kg|A pele pesa vários quilos; o cérebro cerca de 1,4 kg.
CIE|1|Qual é o osso mais pequeno do corpo humano?|O estribo|A falange do dedo mínimo|O cóccix|A rótula|Fica no ouvido e mede cerca de 3 milímetros.
CIE|1|O que acontece à altura de um astronauta no espaço?|Aumenta|Diminui|Não muda|Muda só à noite|Sem gravidade, a coluna estica alguns centímetros.
CIE|0|O que acontece à Torre Eiffel num dia de calor?|Fica mais alta|Fica mais baixa|Roda ligeiramente|Fica mais pesada|O ferro dilata e a torre pode crescer mais de 10 cm.
CIE|1|O som não se propaga…|No vácuo|Na água|No ferro|Na madeira|No espaço, ninguém ouviria uma explosão.
CIE|0|Qual é o elemento mais abundante no universo?|Hidrogénio|Oxigénio|Carbono|Ferro|Cerca de três quartos da matéria comum é hidrogénio.
CIE|0|Que metal é líquido à temperatura ambiente?|Mercúrio|Chumbo|Estanho|Alumínio|O gálio quase conta: derrete na palma da mão.
CIE|1|Que metal derrete na tua mão?|Gálio|Cobre|Titânio|Prata|O gálio funde por volta dos 30 °C.
CIE|0|De que é feito um diamante?|Carbono|Vidro|Silício|Cálcio|É o mesmo elemento da grafite dos lápis, arrumado de outra forma.
CIE|1|Onde fica o maior vulcão conhecido do Sistema Solar?|Em Marte|Na Terra|Na Lua|Em Saturno|O Monte Olimpo tem cerca de 22 km de altura.
CIE|1|Qual destes planetas, em teoria, flutuaria numa banheira gigante?|Saturno|Terra|Marte|Mercúrio|A sua densidade média é menor do que a da água.
CIE|0|Quanto do fundo do oceano está mapeado em alta resolução?|Cerca de um quarto|Quase todo|Menos de 1%|Exatamente metade|Temos mapas mais detalhados de Marte do que de grande parte do mar.
CIE|1|O que é mais antigo: os tubarões ou as árvores?|Os tubarões|As árvores|Apareceram juntos|Os dinossauros são mais antigos que ambos|Há tubarões há mais de 400 milhões de anos.
CIE|1|O que acontece às pegadas deixadas na Lua?|Podem durar milhões de anos|Desaparecem num dia|O vento apaga-as num ano|Enchem-se de água|A Lua não tem vento nem chuva.
CIE|0|Quantas vezes, em média, bate o coração humano num dia?|Cerca de 100 mil|Cerca de 10 mil|Cerca de 1 milhão|Cerca de 5 mil|São perto de 7 mil litros de sangue bombeados por dia.
CIE|0|Onde é produzida a maior parte das células do sangue?|Na medula óssea|No coração|No fígado|Nos pulmões|Os nossos ossos são uma fábrica: milhões de glóbulos por segundo.
HIS|0|Quanto durou a guerra entre o Reino Unido e Zanzibar, em 1896?|Menos de uma hora|Seis dias|Três meses|Cem anos|É considerada a guerra mais curta da história.
HIS|1|O que está mais perto de Cleópatra no tempo?|A chegada à Lua|A construção da Grande Pirâmide|A extinção dos mamutes|A invenção da roda|A Grande Pirâmide já tinha uns 2500 anos quando ela viveu.
HIS|0|O que é mais antigo: a Universidade de Oxford ou a capital asteca Tenochtitlán?|Oxford|Tenochtitlán|São do mesmo ano|Nenhuma existiu antes de 1500|Já se ensinava em Oxford antes de 1100; Tenochtitlán é de 1325.
HIS|0|Os romanos usavam que líquido para lavar a roupa?|Urina|Vinagre|Leite|Azeite|A urina liberta amoníaco, um bom desengordurante.
HIS|1|Que animal chegou a ser enviado ao espaço antes de qualquer pessoa?|Uma cadela|Um panda|Um cavalo|Um golfinho|A Laika viajou em 1957; antes dela já tinham subido moscas e macacos.
HIS|0|Qual foi a primeira programadora de computadores reconhecida?|Ada Lovelace|Marie Curie|Grace Kelly|Rosalind Franklin|Escreveu um algoritmo em 1843, para uma máquina que nunca chegou a ser construída.
HIS|0|Quem foi a primeira pessoa a ganhar dois Prémios Nobel?|Marie Curie|Albert Einstein|Linus Pauling|Isaac Newton|Um em Física e outro em Química.
HIS|0|Que cidade foi sepultada pelo Vesúvio no ano 79?|Pompeia|Atenas|Cartago|Troia|As cinzas preservaram pão, grafitos e até moldes de pessoas.
HIS|1|Para que foi inventado o papel de bolhas?|Para papel de parede|Para embalar ovos|Para isolar piscinas|Para brinquedos|A ideia falhou como decoração e vingou como embalagem.
HIS|0|Que país ofereceu a Estátua da Liberdade aos Estados Unidos?|França|Inglaterra|Itália|Espanha|A estrutura interior foi desenhada pela empresa de Eiffel.
HIS|1|De que cor era originalmente a Estátua da Liberdade?|Castanho-cobre|Verde|Branca|Dourada|É de cobre; o verde apareceu com a oxidação.
HIS|0|Que povo é creditado com a primeira escrita conhecida?|Sumérios|Romanos|Vikings|Incas|A escrita cuneiforme fazia-se em tabuinhas de barro.
HIS|1|Os capacetes dos vikings tinham…|Nenhum corno, que se saiba|Dois cornos grandes|Um corno ao centro|Asas de águia|Os cornos foram popularizados pela ópera do século XIX.
HIS|0|Qual é o tratado de aliança em vigor mais antigo do mundo?|Entre Portugal e Inglaterra|Entre França e Espanha|Entre China e Japão|Entre Suécia e Noruega|A aliança luso-britânica remonta a 1373.
HIS|0|Que rei português ficou conhecido como "o Desejado"?|D. Sebastião|D. Dinis|D. Manuel I|D. João V|Desapareceu em Alcácer-Quibir e muitos esperaram o seu regresso.
HIS|0|Que cidade foi capital do Império Português fora da Europa?|Rio de Janeiro|Goa|Luanda|Macau|A corte mudou-se para o Brasil em 1808.
GEO|1|Que país tem mais pirâmides do que o Egito?|Sudão|México|Peru|Grécia|O antigo reino de Cuxe construiu mais de duzentas.
GEO|1|Que país tem mais lagos?|Canadá|Brasil|Índia|Suíça|Tem mais lagos do que o resto do mundo junto, segundo várias estimativas.
GEO|0|Que país tem mais fusos horários, contando territórios?|França|Rússia|Estados Unidos|China|Graças aos territórios ultramarinos, chega aos 12 ou 13.
GEO|1|Qual é o país mais pequeno do mundo?|Vaticano|Mónaco|São Marino|Malta|Tem menos de meio quilómetro quadrado.
GEO|0|Que continente tem o maior deserto do mundo?|Antártida|África|Ásia|Oceânia|Deserto é falta de chuva, não calor.
GEO|1|Que país tem a forma de uma bota?|Itália|Portugal|Chile|Japão|E a Sicília parece a bola que vai chutar.
GEO|1|Que cidade famosa se divide entre a Europa e a Ásia?|Istambul|Atenas|Cairo|Dubai|O estreito do Bósforo separa as duas margens; a capital turca é Ancara.
GEO|0|Que país tem a única bandeira nacional que não é retangular nem quadrada?|Nepal|Butão|Suíça|Catar|São dois triângulos sobrepostos.
GEO|1|Que oceano separa o Japão da Califórnia?|Pacífico|Atlântico|Índico|Ártico|É maior do que todos os continentes juntos.
GEO|0|Qual é o rio que atravessa mais países?|Danúbio|Nilo|Amazonas|Mississípi|Passa por dez países e quatro capitais.
GEO|1|Em que país fica Ushuaia, conhecida como a cidade do "fim do mundo"?|Argentina|Chile|Nova Zelândia|África do Sul|É porta de partida para a Antártida.
GEO|0|Que país não tem nenhum rio permanente?|Arábia Saudita|Egito|Índia|Peru|Depende de dessalinização e água subterrânea.
GEO|1|Qual é a montanha mais alta acima do nível do mar?|Evereste|Kilimanjaro|K2|Monte Branco|Medido desde a base no fundo do mar, o Mauna Kea é ainda maior.
GEO|0|Que país tem mais ilhas?|Suécia|Indonésia|Filipinas|Grécia|Conta mais de 200 mil, muitas minúsculas.
ART|0|Que pintor só vendeu pouquíssimos quadros em vida?|Van Gogh|Picasso|Dalí|Rubens|Hoje os seus quadros valem dezenas de milhões.
ART|1|O que faltou à "Mona Lisa" durante dois anos?|Ela própria: foi roubada|A moldura|O sorriso|A assinatura|O roubo de 1911 ajudou a torná-la mundialmente famosa.
ART|0|De que pintor se diz "o relógio derretido"?|Dalí|Monet|Miró|Klimt|O quadro chama-se "A Persistência da Memória" e é surpreendentemente pequeno.
ART|0|Que escritor português usava vários heterónimos?|Fernando Pessoa|Eça de Queirós|Camões|Saramago|Cada heterónimo tinha biografia e estilo próprios.
ART|1|Quantos dedos costumam ter as personagens dos Simpsons em cada mão?|Quatro|Cinco|Três|Seis|É uma tradição da animação: desenha-se mais depressa.
ART|0|Que compositor continuou a compor depois de ficar surdo?|Beethoven|Mozart|Bach|Vivaldi|A Nona Sinfonia foi estreada quando já quase nada ouvia.
ART|1|Que boneco de madeira vê o nariz crescer quando mente?|Pinóquio|Geppetto|Peter Pan|Aladino|No livro original, o Grilo Falante tem um fim muito menos simpático.
ART|0|Quem escreveu "Dom Quixote"?|Cervantes|Shakespeare|Dante|Molière|É um dos livros mais traduzidos de sempre.
ART|0|Em que museu está a "Mona Lisa"?|Louvre|Prado|Uffizi|Hermitage|Tem uma sala e um vidro só para ela.
ART|1|Que artista é famoso por pintar girassóis?|Van Gogh|Leonardo|Warhol|Miró|Pintou várias versões para decorar o quarto de um amigo.
ECR|1|Que filme de animação foi o primeiro feito totalmente em computador?|Toy Story|Shrek|À Procura de Nemo|Monstros e Companhia|Estreou em 1995.
ECR|1|Que animal é o Sebastião de "A Pequena Sereia"?|Um caranguejo|Um peixe|Uma lagosta|Um polvo|A canção "Aqui no Mar" ganhou um Óscar na versão original.
ECR|0|Que filme teve um tubarão mecânico que avariava constantemente?|Tubarão|Piranha|Titanic|Jurassic Park|As avarias obrigaram a mostrar pouco o monstro, e o suspense melhorou.
ECR|0|De que se fazia o "sangue" no filme "Psico"?|Xarope de chocolate|Sumo de beterraba|Tinta vermelha|Ketchup|A preto e branco, o chocolate parecia perfeito.
ECR|1|Qual é o nome do boneco de neve em "Frozen"?|Olaf|Sven|Kristoff|Marshmallow|O seu sonho é conhecer o verão.
ECR|0|Que banda atravessava a passadeira na capa de "Abbey Road"?|The Beatles|Queen|The Rolling Stones|Pink Floyd|A passadeira é hoje monumento protegido.
ECR|0|Que instrumento se toca sem lhe tocar?|Teremim|Harpa|Oboé|Cravo|Controla-se movendo as mãos perto de duas antenas.
ECR|1|Em "O Rei Leão", que animal é o Pumba?|Um facochero|Um suricata|Um javali-anão|Um urso-formigueiro|O suricata é o Timon.
ECR|0|Que canção é muitas vezes apontada como a mais cantada em inglês?|Parabéns a Você|Yesterday|Imagine|Jingle Bells|Durante décadas houve disputa sobre os seus direitos de autor.
DES|0|De que era feito o interior das primeiras bolas de golfe populares?|Penas|Areia|Cortiça|Lã de aço|Enchiam-se penas molhadas em couro, que endurecia ao secar.
DES|1|Em que desporto há um "strike" quando caem todos os pinos?|Bowling|Basebol|Críquete|Curling|No basebol, "strike" é quase o contrário: um lançamento falhado.
DES|0|Que desporto se jogou na Lua?|Golfe|Ténis|Futebol|Basquetebol|Alan Shepard deu umas tacadas em 1971.
DES|0|Quanto mede uma maratona?|42,195 km|40 km|50 km|36,5 km|A distância fixou-se depois dos Jogos de Londres de 1908.
DES|1|Quantos anéis tem o símbolo olímpico?|Cinco|Quatro|Seis|Sete|Representam os continentes unidos.
DES|0|Que modalidade olímpica já premiou pintura e poesia?|Competições de arte|Ginástica rítmica|Xadrez|Pentatlo|Entre 1912 e 1948 houve medalhas para artistas.
DES|1|Em que desporto se varre o gelo?|Curling|Hóquei|Patinagem|Bobsleigh|Varrer aquece o gelo e faz a pedra deslizar mais.
DES|0|Em que Mundial de futebol se estrearam os cartões amarelo e vermelho?|México 1970|Inglaterra 1966|Suécia 1958|Alemanha 1974|A ideia inspirou-se nos semáforos.
DES|1|Qual é o desporto em que se anda para trás para ganhar?|Jogo da corda|Ciclismo|Esgrima|Salto em altura|E já foi modalidade olímpica.
COM|1|Que alimento pode durar milhares de anos sem se estragar?|Mel|Arroz cozido|Queijo|Chocolate|Tem pouca água e é ácido: as bactérias não se aguentam.
COM|1|Qual é a especiaria mais cara por quilo?|Açafrão|Canela|Pimenta|Baunilha|Cada flor dá só três fios, apanhados à mão.
COM|1|De que cor eram muitas das primeiras cenouras cultivadas?|Roxas ou amarelas|Azuis|Pretas e brancas|Verde-fluorescente|A cenoura laranja popularizou-se mais tarde, sobretudo nos Países Baixos.
COM|1|Que fruto seco vem de uma árvore muito parente do pessegueiro?|Amêndoa|Noz|Avelã|Castanha|A casca verde da amêndoa lembra um pêssego pequeno.
COM|0|Que alimento os astecas chegaram a usar como moeda?|Cacau|Milho|Tomate|Abóbora|Havia até quem falsificasse grãos de cacau.
COM|0|Quem ajudou a tornar o chá moda na corte inglesa?|Uma princesa portuguesa|Um rei francês|Um pirata holandês|Um monge italiano|Catarina de Bragança levou o hábito quando casou com Carlos II.
COM|1|O amendoim é da família de qual destes?|Do feijão|Da noz|Da avelã|Da batata|É uma leguminosa que amadurece debaixo da terra.
COM|0|Que molho foi vendido como remédio no século XIX?|Ketchup|Mostarda|Maionese|Molho de soja|Houve até comprimidos de tomate.
COM|1|De que é feito o marfim vegetal?|De sementes de palmeira|De coco ralado|De casca de ovo|De arroz prensado|A semente de tágua fica dura como osso.
COM|0|Que ingrediente dá os buracos ao queijo suíço?|Gás produzido por bactérias|Ratos|Bolhas do leite batido|Sal grosso|Sem certas partículas de feno, os buracos quase desaparecem.
COM|1|O que faz chorar quando se corta uma cebola?|Um gás que ela liberta|O cheiro apenas|Água a salpicar|O frio|Uma faca bem afiada liberta menos gás.
NAT|1|Que animal tem a impressão do focinho única, como uma impressão digital?|Cão|Galinha|Peixe|Tartaruga|Há quem use a trufa para identificar cães.
NAT|1|Qual é o único felino que vive em grupos organizados?|Leão|Tigre|Leopardo|Jaguar|São sobretudo as leoas que caçam.
NAT|1|Que animal consegue regenerar um membro inteiro?|Axolote|Sapo-boi|Hamster|Pombo|Regenera até partes do coração.
NAT|1|Como comunicam as abelhas onde há flores?|Dançando|Cantando|Mudando de cor|Batendo com a cabeça|A "dança em oito" indica direção e distância.
NAT|0|Que animal microscópico sobreviveu à exposição ao espaço?|Tardígrado|Ácaro|Amiba|Piolho|Entra num estado quase sem água e espera.
NAT|1|Que ave é capaz de imitar motosserras e máquinas fotográficas?|Ave-lira|Avestruz|Cisne|Pelicano|Vive na Austrália.
NAT|1|Para que serve a bossa do camelo?|Guardar gordura|Guardar água|Respirar melhor|Arrefecer os pés|A gordura é uma reserva de energia.
NAT|1|Que animal tem listras também na pele?|Tigre|Zebra|Guaxinim|Gamba|Mesmo rapado, o padrão continua visível.
NAT|1|De que cor é, em geral, a pele da zebra por baixo do pelo?|Escura|Branca|Às riscas|Cor-de-rosa|Por isso há quem diga que é preta com riscas brancas.
NAT|0|Que planta se fecha para apanhar insetos?|Dioneia|Hera|Lavanda|Cato|Só fecha se os pelos forem tocados duas vezes seguidas.
NAT|1|Qual é a planta que pode crescer quase um metro num dia?|Bambu|Carvalho|Girassol|Pinheiro|Botanicamente é uma erva.
NAT|0|Que animal tem o maior cérebro?|Cachalote|Elefante|Ser humano|Orca|Pesa cerca de 8 kg.
NAT|1|Que mamífero passa mais tempo pendurado de cabeça para baixo?|Morcego|Esquilo|Macaco|Gambá|Os tendões prendem as garras sem esforço.
NAT|1|O que fazem os elefantes com a lama?|Protegem a pele do sol|Constroem ninhos|Afiam as presas|Guardam comida|Funciona como um protetor solar.
CIE|1|Qual é a cor do Sol visto do espaço?|Branca|Amarela|Laranja|Vermelha|A atmosfera é que o faz parecer amarelado.
CIE|1|Porque é que o céu é azul?|A atmosfera espalha mais a luz azul|Reflete o mar|O Sol é azul|O ar é pintado de azul|O mesmo efeito explica o pôr do sol avermelhado.
CIE|0|Em que planeta o pôr do sol é azulado?|Marte|Vénus|Júpiter|Saturno|A poeira fina espalha a luz de outra forma.
CIE|1|Quantas pessoas já caminharam na Lua?|12|2|24|50|Todas entre 1969 e 1972.
CIE|0|Que parte do corpo não recebe sangue diretamente?|A córnea|A língua|A orelha|O fígado|Recebe o oxigénio sobretudo do ar.
CIE|1|Qual é o músculo que nunca tira férias?|Coração|Bíceps|Gémeo|Abdominal|Bate milhares de milhões de vezes numa vida.
CIE|1|O que é uma estrela cadente?|Um fragmento a arder na atmosfera|Uma estrela a cair|Um satélite apagado|Um planeta pequeno|Muitos são do tamanho de um grão de areia.
CIE|0|Que substância natural é das mais duras do corpo humano?|Esmalte dos dentes|Osso|Unha|Cartilagem|Mas não se regenera.
CIE|1|O que acontece à água quando congela?|Ocupa mais espaço|Ocupa menos espaço|Fica mais pesada|Perde oxigénio|Por isso o gelo flutua.
CIE|0|Que gás é o mais abundante no ar que respiramos?|Azoto|Oxigénio|Dióxido de carbono|Hidrogénio|É cerca de 78%.
CIE|1|Quantos dentes tem, em regra, um adulto com os do siso?|32|28|36|24|Há quem nunca chegue a ter sisos.
CIE|0|Que planeta roda quase deitado?|Úrano|Marte|Júpiter|Mercúrio|Cada polo tem cerca de 42 anos seguidos de luz.
CIE|1|Qual é a galáxia onde vivemos?|Via Láctea|Andrómeda|Sombrero|Triângulo|Andrómeda está a aproximar-se de nós.
CIE|0|O que são, na verdade, os anéis de Saturno?|Pedaços de gelo e rocha|Gás luminoso|Uma só placa sólida|Luz refletida do Sol|Há pedaços de poeira e outros do tamanho de casas.
HIS|1|Que civilização construiu Machu Picchu?|Incas|Maias|Astecas|Romanos|Os blocos encaixam sem argamassa.
HIS|0|O que os antigos egípcios usavam como almofada?|Um apoio duro, de pedra ou madeira|Sacos de areia|Penas de avestruz|Peles de gato|Mantinha a cabeça levantada e mais fresca.
HIS|1|Que animal era sagrado no antigo Egito?|Gato|Porco|Urso|Pinguim|Alguns foram mumificados.
HIS|0|Em que cidade nasceram os Jogos Olímpicos antigos?|Olímpia|Atenas|Esparta|Roma|Durante os jogos havia uma trégua.
HIS|0|O que se usava como "despertador humano" em Inglaterra?|Pessoas que batiam nas janelas|Galos alugados|Sinos nas camas|Tambores na rua|Usavam varas compridas ou zarabatanas com ervilhas.
HIS|1|Quem chegou primeiro ao cume do Evereste, em 1953?|Hillary e Tenzing Norgay|Amundsen e Scott|Armstrong e Aldrin|Cook e Peary|Nenhum quis dizer logo quem pisou primeiro.
HIS|0|Que navegador dobrou primeiro o Cabo da Boa Esperança?|Bartolomeu Dias|Vasco da Gama|Diogo Cão|Gil Eanes|Chamou-lhe Cabo das Tormentas.
HIS|0|Que terramoto destruiu grande parte de Lisboa?|O de 1755|O de 1531|O de 1909|O de 1969|Deu origem à baixa pombalina, pensada para resistir a sismos.
HIS|0|O que foi a "Tulipomania"?|Uma febre especulativa com bolbos|Uma dança holandesa|Uma praga de jardins|Uma guerra de flores|Alguns bolbos valiam tanto como uma casa.
HIS|1|Que muro dividiu uma cidade até 1989?|O de Berlim|O de Londres|O de Viena|O de Praga|Há pedaços dele espalhados pelo mundo, incluindo em Fátima.
HIS|1|Quem inventou o telefone, segundo a patente mais famosa?|Alexander Graham Bell|Thomas Edison|Nikola Tesla|Guglielmo Marconi|A autoria ainda hoje é discutida.
GEO|1|Qual é o país com mais habitantes de língua portuguesa?|Brasil|Portugal|Angola|Moçambique|O Brasil tem cerca de vinte vezes mais gente do que Portugal.
GEO|0|Qual é a capital mais alta do mundo?|La Paz|Quito|Katmandu|Bogotá|É sede do governo da Bolívia; Sucre é a capital constitucional.
GEO|1|Que mar é tão salgado que se flutua facilmente?|Mar Morto|Mar Vermelho|Mar Negro|Mar Báltico|A sua margem é o ponto mais baixo em terra firme.
GEO|0|Que país é atravessado pelo equador e pelo trópico de Capricórnio?|Brasil|Quénia|Indonésia|Colômbia|É o único atravessado pelos dois.
GEO|1|Que país é também um continente?|Austrália|Brasil|Índia|Gronelândia|A Gronelândia é a maior ilha.
GEO|0|Que dois países sul-americanos não têm mar?|Bolívia e Paraguai|Peru e Chile|Equador e Uruguai|Colômbia e Guiana|A Bolívia mantém, mesmo assim, uma marinha.
GEO|1|Em que país está o Taj Mahal?|Índia|Irão|Turquia|Paquistão|É um túmulo erguido por amor.
GEO|0|Qual é o lago mais profundo do mundo?|Baikal|Superior|Vitória|Tanganica|Guarda cerca de um quinto da água doce líquida de superfície.
ART|0|Que pintora mexicana ficou famosa pelos autorretratos?|Frida Kahlo|Paula Rego|Tarsila do Amaral|Georgia O'Keeffe|Começou a pintar acamada após um acidente.
ART|0|Que escultor fez "O Pensador"?|Rodin|Bernini|Donatello|Brancusi|A figura foi pensada para representar um poeta.
ART|1|Quem criou o detetive Sherlock Holmes?|Arthur Conan Doyle|Agatha Christie|Júlio Verne|Charles Dickens|O autor chegou a matá-lo e teve de o trazer de volta.
ART|0|Que escritor português ganhou o Nobel da Literatura?|José Saramago|Fernando Pessoa|António Lobo Antunes|Eça de Queirós|Ganhou-o em 1998.
ART|1|Quem escreveu "O Principezinho"?|Saint-Exupéry|Irmãos Grimm|Andersen|Lewis Carroll|O autor era piloto.
ECR|0|Que compositor escreveu "As Quatro Estações"?|Vivaldi|Bach|Handel|Haydn|Cada concerto vem acompanhado de um poema.
ECR|1|Em que cidade fictícia vive o Batman?|Gotham|Metrópolis|Springfield|Hill Valley|O nome já era uma alcunha de Nova Iorque.
ECR|0|Que realizador fez "E.T." e "Tubarão"?|Steven Spielberg|George Lucas|James Cameron|Tim Burton|O doce preferido do E.T. disparou nas vendas.
DES|1|Quantos jogadores tem uma equipa de basquetebol em campo?|5|6|7|11|O primeiro "cesto" era mesmo um cesto de pêssegos.
DES|0|Que país ganhou mais Mundiais de futebol masculino?|Brasil|Alemanha|Itália|Argentina|É também o único que esteve em todas as fases finais.
DES|1|Em que desporto se usa a palavra "love" para zero?|Ténis|Golfe|Râguebi|Boxe|A origem do termo é discutida.
COM|1|Que fruta flutua por ter cerca de um quarto de ar?|Maçã|Uva|Banana|Manga|Por isso se pode brincar a apanhá-las numa bacia.
COM|0|De que planta vem a baunilha?|De uma orquídea|De um feijoeiro|De uma palmeira|De um cato|Fora do México, muitas vezes é polinizada à mão.
COM|1|Que país é o maior produtor de café?|Brasil|Colômbia|Etiópia|Vietname|A lenda diz que o café foi descoberto graças a cabras agitadas.
`;
