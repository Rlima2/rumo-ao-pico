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
GEO|0|Qual é o único mar do mundo sem costa em terra firme?|Mar dos Sargaços|Mar de Coral|Mar da Arábia|Mar de Tasman|Os seus limites são correntes oceânicas, não praias.
GEO|1|Que país está totalmente rodeado pela África do Sul?|Lesoto|Essuatíni|Botsuana|Maláui|Todo o Lesoto fica a mais de mil metros de altitude.
GEO|0|Que país do Pacífico tem ilhas nos quatro hemisférios?|Quiribáti|Fiji|Samoa|Tonga|Fica dos dois lados do equador e do meridiano dos 180°.
GEO|1|Em que país fica o Salar de Uyuni, um enorme deserto de sal?|Bolívia|Chile|Peru|Argentina|Com água da chuva, transforma-se num espelho gigante.
GEO|0|Que cidade é a capital da Mongólia?|Ulã Bator|Astana|Bisqueque|Tasquente|É considerada a capital mais fria do mundo.
GEO|1|Que país tem a capital chamada Camberra?|Austrália|Nova Zelândia|Canadá|África do Sul|Camberra foi criada para resolver a rivalidade entre Sydney e Melbourne.
GEO|0|Que rio atravessa a cidade de Budapeste?|Danúbio|Vístula|Reno|Elba|Separa Buda, nas colinas, de Peste, na planície.
GEO|0|Que país tem três capitais oficiais?|África do Sul|Suíça|Bolívia|Malásia|São Pretória, Cidade do Cabo e Bloemfontein.
GEO|1|Em que país fica o monte Kilimanjaro?|Tanzânia|Quénia|Etiópia|Uganda|É a montanha mais alta de África e tem glaciares a encolher.
GEO|0|Que estreito separa a Ásia da América do Norte?|Estreito de Bering|Estreito de Malaca|Estreito de Ormuz|Estreito de Magalhães|No meio há duas ilhas com quase um dia de diferença horária.
GEO|0|Que mar interior encolheu drasticamente por causa da rega de algodão?|Mar de Aral|Mar Cáspio|Mar Negro|Mar de Azov|Há barcos encalhados no que hoje é deserto.
GEO|1|Que país tem forma comprida e estreita, ao longo do Pacífico sul-americano?|Chile|Peru|Equador|Colômbia|Tem mais de 4000 km de comprimento.
GEO|0|Só dois países estão a dois países do mar: o Usbequistão e qual?|Listenstaine|Andorra|Áustria|Mongólia|São os dois únicos países duplamente sem mar.
GEO|1|Que país europeu é famoso por ter milhares de géiseres e vulcões no meio do gelo?|Islândia|Dinamarca|Finlândia|Irlanda|A palavra "géiser" vem de Geysir, um lugar islandês.
GEO|0|Em que país fica a cidade de Samarcanda?|Usbequistão|Irão|Turquemenistão|Tajiquistão|Foi uma paragem célebre da Rota da Seda.
GEO|0|Que ilha é partilhada entre o Haiti e a República Dominicana?|Hispaniola|Cuba|Jamaica|Porto Rico|Foi uma das primeiras ilhas onde Colombo desembarcou.
GEO|1|Que país asiático tem um dragão na bandeira?|Butão|Nepal|Mongólia|Camboja|O Butão chama-se a si próprio "Terra do Dragão do Trovão".
GEO|0|Que país mede o progresso pela "Felicidade Interna Bruta"?|Butão|Dinamarca|Costa Rica|Finlândia|A ideia foi lançada pelo rei nos anos 70.
GEO|1|Em que país fica a cidade de Marraquexe?|Marrocos|Argélia|Tunísia|Egito|A cidade é chamada "a vermelha" pela cor das paredes.
GEO|0|A que país pertencem as ilhas Galápagos?|Equador|Peru|Chile|Colômbia|O nome vem das tartarugas gigantes que lá vivem.
GEO|0|Que cidade é conhecida por ter sido chamada Bizâncio e Constantinopla?|Istambul|Atenas|Antioquia|Ancara|Mudou de nome várias vezes ao longo de 2500 anos.
GEO|1|Com quantos países tem Portugal fronteira terrestre?|Um|Dois|Três|Nenhum|A fronteira com Espanha é das mais antigas da Europa.
GEO|0|Qual é a língua oficial de Cabo Verde e de Timor-Leste, além das locais?|Português|Francês|Inglês|Espanhol|Timor-Leste tem também o tétum como língua oficial.
GEO|0|Que país da África central tem o espanhol como língua oficial?|Guiné Equatorial|Gabão|Camarões|Chade|Também o francês e o português são oficiais lá.
GEO|0|Em que país fica o deserto de Atacama, um dos mais secos da Terra?|Chile|México|Namíbia|Austrália|Há zonas onde passam anos sem chuva digna desse nome.
GEO|0|Que país asiático tem um mapa comparado à cabeça de um elefante?|Tailândia|Filipinas|Japão|Sri Lanka|A "tromba" estende-se para sul, pela península malaia.
GEO|0|Que ilha é a maior do Mediterrâneo?|Sicília|Sardenha|Chipre|Creta|O Etna fica lá e é um dos vulcões mais ativos do mundo.
GEO|1|Em que continente fica o rio Mississípi?|América do Norte|América do Sul|África|Ásia|Mark Twain fez dele o cenário de Huckleberry Finn.
GEO|0|Que país é formado por mais de 17 mil ilhas?|Indonésia|Filipinas|Japão|Maldivas|É também o maior país-arquipélago do mundo.
GEO|0|Que país do Índico é o mais plano e baixo do mundo?|Maldivas|Seicheles|Maurícia|Comores|O ponto mais alto tem poucos metros.
GEO|1|Que cidade tem uma estátua do Cristo Redentor no alto do Corcovado?|Rio de Janeiro|São Paulo|Salvador|Brasília|A estátua é revestida de pequenos triângulos de pedra-sabão.
GEO|0|Que microestado fica no alto de uma montanha, rodeado por Itália?|São Marinho|Mónaco|Malta|Andorra|Diz-se ser a república mais antiga que ainda existe.
CIE|0|Qual é a maior célula do corpo humano?|O óvulo|O glóbulo vermelho|O espermatozoide|O glóbulo branco|Quase se consegue ver a olho nu.
CIE|0|Que elemento tem o símbolo Fe?|Ferro|Flúor|Fósforo|Frâncio|Vem do latim "ferrum".
CIE|0|Que elemento tem o símbolo Au?|Ouro|Prata|Alumínio|Argónio|Au vem de "aurum", em latim.
CIE|0|Que elemento tem o símbolo Na?|Sódio|Níquel|Néon|Azoto|A letra vem do latim "natrium".
CIE|1|Quantos ossos tem, em regra, um adulto?|206|106|306|506|Os bebés nascem com cerca de 300, que depois se fundem.
CIE|0|Que cientista propôs as três leis do movimento?|Isaac Newton|Galileu|Kepler|Descartes|Publicou-as nos "Principia", em 1687.
CIE|0|Quem chegou à seleção natural na mesma época que Darwin?|Alfred Russel Wallace|Gregor Mendel|Lamarck|Thomas Huxley|Wallace e Darwin apresentaram a ideia juntos em 1858.
CIE|0|Que monge estudou ervilhas e fundou a genética?|Gregor Mendel|Louis Pasteur|Robert Hooke|Carl Lineu|O seu trabalho foi ignorado durante mais de 30 anos.
CIE|1|O que faz a fotossíntese nas plantas?|Produz alimento com luz|Absorve sal do solo|Aquece as raízes|Liberta azoto|E liberta o oxigénio que respiramos.
CIE|1|Como se chama o pigmento verde das folhas?|Clorofila|Melanina|Hemoglobina|Caroteno|Absorve sobretudo luz vermelha e azul.
CIE|0|Que cientista descobriu a radioatividade em 1896?|Henri Becquerel|Ernest Rutherford|Wilhelm Röntgen|Niels Bohr|Descobriu-a por acaso, com sais de urânio numa gaveta.
CIE|0|Quem descobriu os raios X?|Wilhelm Röntgen|Marie Curie|Nikola Tesla|Max Planck|A primeira radiografia famosa foi a mão da sua mulher.
CIE|1|Que aparelho usamos para ver estrelas distantes?|Telescópio|Microscópio|Periscópio|Estetoscópio|Galileu usou um para descobrir luas de Júpiter.
CIE|0|Quantas luas principais de Júpiter descobriu Galileu em 1610?|Quatro|Duas|Sete|Dez|São Io, Europa, Ganimedes e Calisto.
CIE|0|Que lua de Júpiter tem vulcões muito ativos?|Io|Europa|Calisto|Ganimedes|É o corpo com mais atividade vulcânica do Sistema Solar.
CIE|0|Que lua de Saturno tem lagos de metano líquido?|Titã|Encélado|Reia|Mimas|Tem também chuva de metano.
CIE|1|Que astro provoca as marés, em conjunto com o Sol?|A Lua|Marte|Vénus|Júpiter|A Lua pesa mais nas marés do que o Sol, por estar perto.
CIE|0|Em que camada da atmosfera está a maior parte do ozono?|Estratosfera|Troposfera|Mesosfera|Exosfera|A camada de ozono absorve grande parte dos raios ultravioleta.
CIE|0|Em que planeta o Sol nasce a oeste?|Vénus|Marte|Mercúrio|Saturno|Roda no sentido contrário ao da maioria dos planetas.
CIE|1|O que é um ano-luz?|Uma distância|Um tempo|Um brilho|Uma energia|São cerca de 9,46 biliões de quilómetros.
CIE|0|Que partícula do átomo tem carga negativa?|Eletrão|Protão|Neutrão|Fotão|J. J. Thomson descobriu-o em 1897.
CIE|0|A que temperatura, em Celsius, fica o zero absoluto?|-273,15 °C|-100 °C|-459 °C|-1000 °C|Abaixo disso não se pode descer.
CIE|0|A que temperatura Celsius e Fahrenheit marcam o mesmo número?|-40|0|-18|100|É a única temperatura em que as duas escalas coincidem.
CIE|1|O que é o ADN?|A molécula com os genes|Uma vitamina|Um tipo de gordura|Uma hormona|A forma de dupla hélice foi descrita em 1953.
CIE|0|De que cientista era o laboratório da "Fotografia 51" do ADN?|Rosalind Franklin|Barbara McClintock|Lise Meitner|Dorothy Hodgkin|Morreu antes de o Nobel da descoberta ser atribuído.
CIE|0|Qual é a glândula que regula o metabolismo, no pescoço?|Tiroide|Hipófise|Pâncreas|Suprarrenal|Tem a forma de uma borboleta.
CIE|1|Que órgão filtra o sangue e produz a urina?|Rim|Fígado|Baço|Bexiga|Os rins filtram o sangue inteiro muitas vezes por dia.
CIE|0|Que hormona baixa o açúcar no sangue?|Insulina|Adrenalina|Melatonina|Testosterona|Foi isolada no Canadá, em 1921.
CIE|0|Que hormona ajuda o corpo a preparar-se para dormir?|Melatonina|Dopamina|Cortisol|Oxitocina|A luz à noite reduz a sua produção.
CIE|0|Que número não tem representação em numeração romana?|Zero|Mil|Quinhentos|Cem|Os romanos não tinham símbolo para o zero.
CIE|1|Qual é o único número primo par?|2|4|6|8|Todos os outros pares dividem-se por 2.
CIE|1|Como se chama quem estuda os fósseis?|Paleontólogo|Arqueólogo|Geógrafo|Antropólogo|Os arqueólogos estudam os vestígios humanos, não os dinossauros.
HIS|0|Em que ano chegou Vasco da Gama à Índia por mar?|1498|1492|1500|1522|Chegou a Calecute após quase um ano de viagem.
HIS|1|Quem comandou a primeira frota portuguesa a chegar ao Brasil, em 1500?|Pedro Álvares Cabral|Vasco da Gama|Bartolomeu Dias|Fernão de Magalhães|A carta de Pero Vaz de Caminha descreveu o que viu.
HIS|0|Que tratado dividiu o mundo entre Portugal e Castela em 1494?|Tratado de Tordesilhas|Tratado de Alcanizes|Tratado de Methuen|Tratado de Versalhes|A linha passava a 370 léguas de Cabo Verde.
HIS|0|Que tratado de 1297 definiu a fronteira entre Portugal e Castela?|Tratado de Alcanizes|Tratado de Zamora|Tratado de Tordesilhas|Tratado de Utreque|É uma das fronteiras mais antigas e estáveis da Europa.
HIS|0|Em que batalha, em 1385, Portugal garantiu a independência?|Aljubarrota|Ourique|Atoleiros|Salado|O Mosteiro da Batalha foi erguido em agradecimento.
HIS|1|Que flor deu nome à revolução portuguesa de 1974?|Cravo|Rosa|Tulipa|Margarida|Uma florista ofereceu cravos aos soldados em Lisboa.
HIS|0|Que rei português era chamado "o Africano"?|D. Afonso V|D. João II|D. Manuel I|D. Pedro I|Recebeu o cognome pelas campanhas em Marrocos.
HIS|0|Quem, diz a lenda, foi coroada rainha de Portugal depois de morta?|Inês de Castro|Leonor Teles|Filipa de Lencastre|D. Maria I|D. Pedro I mandou fazer túmulos para os dois em Alcobaça.
HIS|0|Que ministro liderou a reconstrução de Lisboa após 1755?|Marquês de Pombal|Duque de Aveiro|Conde de Castelo Melhor|Cardeal da Mota|A Baixa Pombalina teve um dos primeiros sistemas antissísmicos.
HIS|1|Que imperador romano deu nome ao mês de agosto?|Augusto|Nero|Trajano|Marco Aurélio|Antes chamava-se "Sextilis", o sexto mês.
HIS|0|Que general cartaginês atravessou os Alpes com elefantes?|Aníbal|Amílcar|Asdrúbal|Cipião|Poucos elefantes sobreviveram à travessia.
HIS|1|Que povo construiu as cidades de Tikal e Chichén Itzá?|Maias|Astecas|Incas|Olmecas|Os maias tinham uma escrita complexa e um calendário muito preciso.
HIS|0|Em que ano começou a Revolução Francesa?|1789|1776|1812|1848|A tomada da Bastilha é comemorada a 14 de julho.
HIS|0|Que rainha reinou no Egito e falava várias línguas, incluindo o egípcio?|Cleópatra VII|Nefertiti|Hatshepsut|Nefertari|A sua família era de origem grega.
HIS|0|Que mulher governou o Egito como faraó usando barba falsa?|Hatshepsut|Cleópatra|Nefertiti|Sobekneferu|Depois da sua morte, tentaram apagar as suas imagens.
HIS|0|Que conquistador mongol criou um dos maiores impérios da história?|Gengis Khan|Átila|Tamerlão|Solimão|O seu nome de nascença era Temujin.
HIS|1|Que povo do Norte da Europa navegava em "drakkars"?|Vikings|Celtas|Godos|Hunos|Chegaram à América cerca de 500 anos antes de Colombo.
HIS|0|Que explorador norueguês chegou primeiro ao Polo Sul, em 1911?|Roald Amundsen|Robert Scott|Ernest Shackleton|Fridtjof Nansen|A expedição de Scott chegou cerca de um mês depois.
HIS|0|Que navio de Shackleton ficou preso e esmagado no gelo?|Endurance|Fram|Beagle|Terra Nova|O destroço foi encontrado em 2022.
HIS|0|A bordo de que navio viajou Darwin pelo mundo?|Beagle|Endeavour|Victory|Santa Maria|A viagem durou quase cinco anos.
HIS|0|Que médico é chamado o "pai da medicina" na Grécia antiga?|Hipócrates|Galeno|Aristóteles|Pitágoras|O juramento médico leva ainda o seu nome.
HIS|1|Em que cidade grega nasceu a democracia?|Atenas|Esparta|Corinto|Tebas|Só os homens cidadãos podiam votar.
HIS|0|Que povo criou o alfabeto que deu origem ao grego?|Fenícios|Egípcios|Hititas|Assírios|O alfabeto grego juntou-lhe as vogais.
HIS|0|Em que ano terminou a Segunda Guerra Mundial?|1945|1939|1918|1950|A guerra acabou na Europa em maio e no Pacífico em setembro.
HIS|0|Que líder soviético iniciou a "perestroika"?|Gorbachov|Estaline|Khrushchev|Brejnev|Recebeu o Nobel da Paz em 1990.
HIS|0|Qual foi o primeiro país a dar o voto às mulheres a nível nacional, em 1893?|Nova Zelândia|Finlândia|Reino Unido|Noruega|A Finlândia foi o primeiro país europeu, em 1906.
HIS|0|Quem foi a primeira mulher a votar em Portugal, em 1911?|Carolina Beatriz Ângelo|Adelaide Cabete|Maria Veleda|Ana de Castro Osório|Era médica e viúva, e aproveitou uma falha da lei.
HIS|0|Que cônsul português salvou milhares de pessoas em Bordéus em 1940?|Aristides de Sousa Mendes|Sampaio Garrido|Carlos Teixeira Branquinho|Veiga Simões|Passou vistos contra as ordens do governo.
HIS|0|Que português recebeu o Nobel da Medicina em 1949?|Egas Moniz|Sousa Martins|Ricardo Jorge|Câmara Pestana|Foi também o primeiro Nobel português.
HIS|1|Que animal ilustrava, segundo a lenda, a fundação de Roma?|Loba|Águia|Ursa|Leoa|A loba teria amamentado os gémeos Rómulo e Remo.
HIS|0|Que cidade-estado grega era famosa pela disciplina militar?|Esparta|Corinto|Tebas|Mileto|Daí vem o adjetivo "espartano".
NAT|1|Que raça de cão é famosa pela língua azul-escura?|Chow-chow|Labrador|Galgo|Pastor-alemão|Os cachorros nascem com a língua rosada.
NAT|1|Que ave macho choca o ovo sobre as patas no inverno antártico?|Pinguim-imperador|Albatroz|Pelicano|Gaivota|Enquanto choca, aguenta meses sem comer.
NAT|1|O que é o "corno" do narval?|Um dente|Um osso do nariz|Um pelo endurecido|Uma unha|É um canino que pode passar os 2 metros.
NAT|0|De que é feito o corno do rinoceronte?|Queratina|Marfim|Osso|Cartilagem|É o mesmo material das nossas unhas.
NAT|1|Que ave pode dormir enquanto voa?|Fragata|Pardal|Pombo|Avestruz|As fragatas fazem sestas de segundos em pleno voo.
NAT|1|Quantos olhos tem a maioria das aranhas?|Oito|Dois|Quatro|Doze|Mesmo assim, muitas veem bastante mal.
NAT|1|Que ave é conhecida por dançar e exibir um leque de penas coloridas?|Pavão|Faisão|Cisne|Tucano|Só o macho tem a cauda longa.
NAT|1|Qual é o maior primata?|Gorila|Orangotango|Chimpanzé|Babuíno|Um macho adulto pode passar os 150 kg.
NAT|1|Que primata é conhecido pelo nariz enorme?|Násico|Mandril|Lémure|Saguim|Vive no Bornéu e é bom nadador.
NAT|1|Onde vivem os lémures em liberdade?|Madagáscar|Brasil|Índia|Austrália|A ilha separou-se de África há dezenas de milhões de anos.
NAT|0|Que animal tem três pálpebras, uma delas transparente?|Camelo|Humano|Lula|Minhoca|A terceira pálpebra ajuda contra a areia.
NAT|1|Como se chama um grupo de lobos?|Alcateia|Cáfila|Vara|Cardume|Uma alcateia é geralmente uma família.
NAT|1|Como se chama um grupo de peixes que nadam juntos?|Cardume|Enxame|Bando|Vara|Nadar em cardume confunde os predadores.
NAT|0|Como se chama um grupo de porcos?|Vara|Récua|Cáfila|Fato|Uma "cáfila" é um grupo de camelos.
NAT|0|Como se chama um grupo de camelos?|Cáfila|Vara|Récua|Alcateia|Daí a imagem das caravanas no deserto.
NAT|1|Como se chama a cria da rã?|Girino|Larva|Alevim|Borracho|Os girinos respiram por guelras.
NAT|1|Como se chama a cria do pombo?|Borracho|Pinto|Pato|Potro|Os pombos alimentam as crias com "leite de papo".
NAT|0|Que mamífero produz o leite mais rico em gordura?|Foca|Vaca|Cabra|Cavalo|O leite de algumas focas tem cerca de 60% de gordura.
NAT|1|Que animal faz uma "bolha" para dormir nos recifes?|Peixe-papagaio|Peixe-palhaço|Cavalo-marinho|Raia|O casulo de muco afasta parasitas.
NAT|0|Que peixe produz areia nas praias tropicais ao comer coral?|Peixe-papagaio|Tubarão-martelo|Moreia|Peixe-lua|Um só peixe pode produzir muitos quilos de areia por ano.
NAT|1|Que animal marinho tem um "esqueleto" feito de cartilagem?|Tubarão|Atum|Golfinho|Foca|Os tubarões não têm ossos.
NAT|1|Que animal consegue lançar tinta para fugir?|Choco|Caranguejo|Estrela-do-mar|Ouriço-do-mar|Da tinta do choco fazia-se o pigmento sépia.
NAT|0|Quantos olhos tem, aproximadamente, uma vieira?|Dezenas a centenas|Nenhum|Dois|Quatro|Os olhos usam espelhos minúsculos de cristais.
NAT|0|Que animal não tem cérebro mas tem sistema nervoso em rede?|Medusa|Minhoca|Caracol|Abelha|As medusas existem há mais de 500 milhões de anos.
NAT|1|Que animal pode perder a cauda para fugir a um predador?|Lagartixa|Rato|Sapo|Ouriço|A cauda continua a mexer e distrai o atacante.
NAT|1|De que é feito o mel?|Néctar das flores|Seiva das árvores|Pólen triturado|Resina|Uma abelha faz menos de uma colher de chá na vida.
NAT|1|Quem manda na reprodução de uma colmeia, pondo os ovos?|A abelha-rainha|Os zangões|As operárias|A abelha mais velha|A rainha alimenta-se de geleia real.
NAT|0|Que animal é o maior invertebrado em massa?|Lula-colossal|Polvo-gigante|Caranguejo-gigante|Medusa-juba|Raramente foi filmada viva.
NAT|1|Que planta carnívora tem jarros cheios de líquido?|Nepentes|Dioneia|Cato|Musgo|Alguns jarros são usados como casa por morcegos.
NAT|0|Que árvore tem folhas em forma de leque e é um "fóssil vivo"?|Ginkgo|Carvalho|Plátano|Salgueiro|Algumas ginkgos sobreviveram à bomba de Hiroxima.
NAT|0|Qual é a maior semente do mundo?|Coco-do-mar|Coco comum|Abacate|Manga|Cresce só nas Seicheles e pode pesar mais de 20 kg.
ART|0|Que escritor russo escreveu "Guerra e Paz"?|Tolstói|Dostoiévski|Tchékhov|Gogol|O romance tem centenas de personagens.
ART|0|Quem escreveu "Crime e Castigo"?|Dostoiévski|Tolstói|Turguéniev|Pushkin|Dostoiévski foi condenado à morte e perdoado à última hora.
ART|0|Quem escreveu "Os Miseráveis"?|Victor Hugo|Balzac|Zola|Flaubert|Victor Hugo escreveu também "Nossa Senhora de Paris".
ART|0|Quem escreveu "O Velho e o Mar"?|Hemingway|Steinbeck|Melville|Faulkner|Ajudou Hemingway a receber o Nobel em 1954.
ART|1|Que escritor dinamarquês escreveu "O Patinho Feio"?|Andersen|Grimm|Perrault|Collodi|Andersen escreveu também "A Pequena Sereia".
ART|1|Que irmãos alemães recolheram "Branca de Neve"?|Grimm|Lumière|Wright|Mann|Os contos originais eram bem mais sombrios.
ART|1|Quem escreveu "A Volta ao Mundo em 80 Dias"?|Júlio Verne|H. G. Wells|Mark Twain|Daniel Defoe|O herói chama-se Phileas Fogg.
ART|1|Que náufrago vive anos numa ilha num romance de Defoe?|Robinson Crusoé|Gulliver|Simbad|Ahab|A história foi inspirada em marinheiros reais.
ART|0|Que capitão persegue a baleia branca "Moby Dick"?|Ahab|Nemo|Gancho|Cook|Melville teve pouco sucesso com o livro em vida.
ART|0|Qual é o romance de Eça de Queirós passado no Ramalhete?|Os Maias|O Primo Basílio|A Relíquia|A Cidade e as Serras|O Ramalhete é a casa dos Maias em Lisboa.
ART|0|Quem escreveu "Amor de Perdição"?|Camilo Castelo Branco|Eça de Queirós|Almeida Garrett|Júlio Dinis|Camilo escreveu-o preso, na Cadeia da Relação do Porto.
ART|0|Que autor português escreveu "Auto da Barca do Inferno"?|Gil Vicente|Camões|Bocage|Sá de Miranda|É considerado o pai do teatro português.
ART|0|Que heterónimo de Pessoa assina "O Guardador de Rebanhos"?|Alberto Caeiro|Ricardo Reis|Álvaro de Campos|Bernardo Soares|Os outros heterónimos chamavam-lhe mestre.
ART|0|Que poetisa portuguesa escreveu "Livro de Mágoas"?|Florbela Espanca|Sophia de Mello Breyner|Natália Correia|Irene Lisboa|Florbela nasceu em Vila Viçosa.
ART|0|Que pintor cortou parte da própria orelha?|Van Gogh|Gauguin|Munch|Toulouse-Lautrec|Aconteceu em Arles, em 1888.
ART|0|Quem pintou "O Grito"?|Edvard Munch|Klimt|Kandinsky|Ensor|Há várias versões, em pintura e pastel.
ART|0|Quem pintou "A Noite Estrelada"?|Van Gogh|Monet|Cézanne|Renoir|Pintou-a a partir da janela de um asilo.
ART|0|Que pintor deu nome ao Impressionismo com "Impressão, Sol Nascente"?|Claude Monet|Édouard Manet|Degas|Pissarro|O nome começou como troça de um crítico.
ART|0|Quem pintou "A Rapariga do Brinco de Pérola"?|Vermeer|Rembrandt|Rubens|Frans Hals|Vermeer deixou poucas dezenas de quadros.
ART|0|Quem pintou "As Meninas"?|Velázquez|Goya|El Greco|Murillo|O próprio pintor aparece no quadro.
ART|0|Quem pintou "O Nascimento de Vénus"?|Botticelli|Ticiano|Rafael|Caravaggio|Está na Galeria Uffizi, em Florença.
ART|0|Quem pintou "A Última Ceia" em Milão?|Leonardo da Vinci|Rafael|Miguel Ângelo|Ticiano|A técnica experimental começou a degradar-se cedo.
ART|0|Que movimento artístico criaram Picasso e Braque?|Cubismo|Fauvismo|Surrealismo|Futurismo|Mostrava os objetos de vários ângulos ao mesmo tempo.
ART|0|Que artista japonês fez "A Grande Onda de Kanagawa"?|Hokusai|Hiroshige|Utamaro|Sharaku|Faz parte de uma série de vistas do monte Fuji.
ART|1|Que arquiteto desenhou a Sagrada Família de Barcelona?|Antoni Gaudí|Le Corbusier|Calatrava|Gustave Eiffel|A construção começou em 1882.
ART|0|Que arquiteto português ganhou o Pritzker em 1992?|Álvaro Siza Vieira|Souto de Moura|Tomás Taveira|Carrilho da Graça|Souto de Moura ganhou o mesmo prémio em 2011.
ART|0|Que escultura grega sem braços está no Louvre?|Vénus de Milo|David|Discóbolo|Laocoonte|Foi encontrada numa ilha grega em 1820.
ART|0|Que poema épico de Homero narra a guerra de Troia?|Ilíada|Odisseia|Eneida|Teogonia|A "Eneida" é de Virgílio.
ART|0|Quem escreveu "A Divina Comédia"?|Dante|Petrarca|Boccaccio|Virgílio|Divide-se em Inferno, Purgatório e Paraíso.
ART|1|Como se chama a escrita para cegos por pontos em relevo?|Braille|Morse|Cirílico|Runas|Louis Braille criou-a ainda adolescente.
ART|0|Quantas letras tem o alfabeto grego atual?|24|22|26|33|A primeira e a última são alfa e ómega.
ECR|1|Qual é o nome do leão pai de Simba?|Mufasa|Scar|Rafiki|Zazu|"Simba" quer dizer leão em suaíli.
ECR|1|Que peixe perdido procuram em "À Procura de Nemo"?|Um peixe-palhaço|Um peixe-anjo|Um peixe-balão|Um cirurgião|Nemo vive numa anémona.
ECR|1|Como se chama o robô que limpa a Terra num filme da Pixar?|WALL-E|R2-D2|Baymax|Eva|O robô quase não fala no filme.
ECR|1|Como se chama a fada amiga de Peter Pan?|Sininho|Cinderela|Aurora|Flora|Na peça original era representada por uma luz.
ECR|1|Que princesa tem cabelo mágico muito comprido?|Rapunzel|Ariel|Mérida|Bela|O filme chama-se "Entrelaçados".
ECR|1|Que feiticeiro é o diretor de Hogwarts?|Dumbledore|Snape|Hagrid|Voldemort|O ator mudou depois do segundo filme.
ECR|0|Que realizador fez "Psico" e "Os Pássaros"?|Alfred Hitchcock|Stanley Kubrick|Orson Welles|Billy Wilder|Aparecia em breves cenas nos próprios filmes.
ECR|0|Que realizador japonês fez "A Viagem de Chihiro"?|Hayao Miyazaki|Akira Kurosawa|Isao Takahata|Satoshi Kon|Ganhou o Óscar de melhor animação.
ECR|0|Que realizador japonês fez "Os Sete Samurais"?|Akira Kurosawa|Yasujiro Ozu|Miyazaki|Mizoguchi|Inspirou o western "Os Sete Magníficos".
ECR|0|Que realizador português filmou até depois dos 100 anos?|Manoel de Oliveira|Pedro Costa|João César Monteiro|António-Pedro Vasconcelos|Começou no cinema mudo.
ECR|0|Que filme de Chaplin parodia Hitler?|O Grande Ditador|Tempos Modernos|Luzes da Cidade|O Garoto|Foi o primeiro filme totalmente falado de Chaplin.
ECR|0|Quem interpretou o vagabundo de chapéu de coco no cinema mudo?|Charlie Chaplin|Buster Keaton|Harold Lloyd|Stan Laurel|O personagem chamava-se Charlot em Portugal.
ECR|0|Qual foi o primeiro filme sonoro popular, em 1927?|O Cantor de Jazz|Metropolis|O Garoto|Nosferatu|Ainda era em grande parte mudo.
ECR|0|Que nome tem o trenó em "O Mundo a Seus Pés" (Citizen Kane)?|Rosebud|Silver|Falcon|Dasher|É a palavra que o protagonista diz ao morrer.
ECR|0|Que compositor escreveu a "Nona Sinfonia" com o "Hino à Alegria"?|Beethoven|Mozart|Brahms|Haydn|A melodia é hoje o hino da União Europeia.
ECR|0|Que compositor escreveu "O Lago dos Cisnes"?|Tchaikovsky|Stravinsky|Prokofiev|Ravel|Escreveu também "O Quebra-Nozes".
ECR|0|Quem compôs o "Bolero"?|Ravel|Debussy|Bizet|Satie|A mesma melodia repete-se quase sem parar.
ECR|0|Que ópera de Bizet conta a história de uma cigana em Sevilha?|Carmen|Aida|Tosca|La Traviata|A estreia foi mal recebida.
ECR|0|Que compositor italiano escreveu "Aida"?|Verdi|Puccini|Rossini|Donizetti|Foi estreada no Cairo em 1871.
ECR|0|Que compositor escreveu a marcha nupcial de "Sonho de uma Noite de Verão"?|Mendelssohn|Wagner|Schubert|Chopin|A marcha de Wagner é a da entrada da noiva.
ECR|0|Que compositor polaco ficou célebre pelas obras para piano?|Chopin|Liszt|Dvořák|Smetana|O seu coração está numa igreja em Varsóvia.
ECR|1|Que instrumento tem cordas e um arco, e é o mais pequeno da família?|Violino|Violoncelo|Contrabaixo|Viola|Um bom arco usa crina de cavalo.
ECR|1|Quantas cordas tem uma guitarra clássica?|6|4|5|8|A guitarra portuguesa tem 12.
ECR|1|Quantas cordas tem a guitarra portuguesa?|12|6|8|10|São seis pares de cordas.
ECR|0|Em que país nasceu o reggae?|Jamaica|Cuba|Brasil|Trindade e Tobago|Bob Marley tornou-o mundial.
ECR|0|Em que país nasceu o tango?|Argentina e Uruguai|Espanha|México|Cuba|Surgiu nos bairros do Rio da Prata.
ECR|0|Que país africano é o berço da morna de Cesária Évora?|Cabo Verde|Angola|Moçambique|Senegal|Cesária cantava muitas vezes descalça.
ECR|0|Que dupla pop juntava George Michael e Andrew Ridgeley?|Wham!|Pet Shop Boys|Eurythmics|Tears for Fears|George Michael seguiu depois carreira a solo.
ECR|0|Que cantor lançou o álbum "Thriller"?|Michael Jackson|Prince|Stevie Wonder|James Brown|O videoclipe foi um marco da televisão musical.
ECR|1|A quantos hertz se afina normalmente a nota lá?|440|100|1000|220|É a referência padrão das orquestras.
ECR|1|Que nome tem a sequência dó, ré, mi, fá, sol, lá, si?|Escala|Acorde|Compasso|Partitura|Os nomes vêm de um hino medieval.
DES|1|Quantos jogadores tem uma equipa de futebol em campo?|11|9|10|12|Com menos de 7, o jogo não pode continuar.
DES|1|De que cor é o cartão que expulsa um jogador?|Vermelho|Amarelo|Azul|Verde|O árbitro Ken Aston inspirou-se nos semáforos.
DES|0|Quanto mede a baliza de futebol, na largura?|7,32 m|5 m|8,50 m|6 m|São exatamente 8 jardas.
DES|0|A que distância se marca o penálti no futebol?|11 metros|9 metros|7 metros|13 metros|Em inglês diz-se "12 jardas".
DES|1|Quantos jogadores tem uma equipa de andebol em campo?|7|5|6|9|O guarda-redes é um deles.
DES|0|Quantos jogadores tem uma equipa de râguebi union em campo?|15|11|13|18|O râguebi league joga-se com 13.
DES|1|Quantos jogadores tem uma equipa de hóquei em patins em campo?|5|4|6|7|Portugal é uma das grandes potências da modalidade.
DES|1|Que desporto usa uma raquete e um volante de penas?|Badminton|Ténis|Squash|Padel|Os melhores volantes são feitos com penas de ganso.
DES|1|Em que desporto se faz um "ippon"?|Judo|Boxe|Esgrima|Sumo|Um ippon dá a vitória imediata.
DES|0|Em que desporto se usam florete, espada e sabre?|Esgrima|Hipismo|Tiro|Kendo|A luz acende quando há toque.
DES|1|Em que desporto se salta com uma vara?|Atletismo|Ginástica|Esqui|Natação|As varas modernas são de fibra.
DES|0|Que três disciplinas compõem o triatlo?|Natação, ciclismo e corrida|Remo, corrida e tiro|Natação, remo e ciclismo|Esqui, tiro e corrida|O Ironman inclui uma maratona no final.
DES|0|Quantas provas tem o decatlo?|10|7|5|12|O heptatlo tem sete.
DES|0|Que atleta saltou em altura de costas e mudou o desporto em 1968?|Dick Fosbury|Bob Beamon|Carl Lewis|Jesse Owens|O "salto Fosbury" é hoje o usado por quase todos.
DES|0|Que atleta ganhou quatro ouros em Berlim 1936?|Jesse Owens|Paavo Nurmi|Emil Zátopek|Jim Thorpe|Foi nos 100, 200, comprimento e estafeta.
DES|0|Que ginasta teve o primeiro 10 olímpico, em 1976?|Nadia Comaneci|Olga Korbut|Larisa Latynina|Mary Lou Retton|O placar não sabia mostrar o 10 e mostrou 1.00.
DES|0|Que fundista checo ganhou três ouros em Helsínquia 1952?|Emil Zátopek|Paavo Nurmi|Abebe Bikila|Lasse Virén|Ganhou a maratona que nunca tinha corrido antes.
DES|0|Que etíope ganhou a maratona olímpica de 1960 descalço?|Abebe Bikila|Haile Gebrselassie|Kenenisa Bekele|Mamo Wolde|Voltou a ganhar em 1964, já calçado.
DES|0|Quem idealizou os Jogos Olímpicos modernos?|Pierre de Coubertin|Jules Rimet|Avery Brundage|Juan Samaranch|Jules Rimet deu nome à primeira taça do Mundial.
DES|0|Em que cidade fica a sede do Comité Olímpico Internacional?|Lausana|Genebra|Atenas|Paris|Lá fica também o Museu Olímpico.
DES|1|Que desporto de inverno junta esqui de fundo e tiro?|Biatlo|Bobsleigh|Skeleton|Curling|Os atletas têm de acalmar o coração para atirar.
DES|0|Em que desporto se disputa o Grande Prémio do Mónaco?|Fórmula 1|Golfe|Ténis|Vela|A pista passa pelas ruas da cidade.
DES|0|Em que modalidade se disputa o torneio de Roland Garros?|Ténis|Golfe|Hipismo|Ciclismo|É jogado em terra batida.
DES|0|Que praia de Peniche é famosa pelas etapas mundiais de surf?|Supertubos|Guincho|Ribeira d'Ilhas|Praia do Norte|A onda forma tubos muito rápidos.
DES|1|Em que desporto se usa o termo "xeque-mate"?|Xadrez|Damas|Gamão|Bridge|Vem do persa e significa "o rei está indefeso".
DES|0|Quantas casas tem um tabuleiro de xadrez?|64|32|81|100|São oito por oito.
DES|0|Quantas peças tem cada jogador no início de uma partida de xadrez?|16|12|18|20|Oito são peões.
DES|0|Em que desporto há um "scrum" ou formação ordenada?|Râguebi|Futebol americano|Hóquei|Andebol|A bola não pode ser passada para a frente.
DES|0|Que arte marcial brasileira mistura luta e dança?|Capoeira|Jiu-jitsu|Kung fu|Taekwondo|Toca-se o berimbau durante a roda.
DES|0|Em que país nasceu o taekwondo?|Coreia|China|Japão|Tailândia|É modalidade olímpica desde 2000.
DES|0|Quantas vezes se toca no máximo a bola por equipa no voleibol?|3|2|4|5|O toque no bloco não conta.
COM|1|De que é feita a manteiga?|Nata|Soro|Gordura de porco|Óleo vegetal|Bater a nata separa a gordura do leitelho.
COM|1|De que animal vem o leite da mozzarella na região italiana da Campânia?|Búfala|Cabra|Ovelha|Camela|A mozzarella de búfala é típica da Campânia.
COM|0|De que leite é feito o queijo Serra da Estrela?|Ovelha|Cabra|Vaca|Búfala|Coalha-se com flor de cardo.
COM|0|Que planta se usa para coalhar o queijo Serra da Estrela?|Cardo|Urtiga|Alecrim|Trevo|É um coalho vegetal, não animal.
COM|0|De que país é típico o queijo feta?|Grécia|Turquia|Bulgária|Itália|É um queijo curado em salmoura.
COM|1|De que fruto se faz o vinho?|Uva|Maçã|Pera|Figo|A cor do vinho tinto vem sobretudo das cascas.
COM|0|De que cereal se faz a maioria da cerveja?|Cevada|Centeio|Milho|Aveia|Os egípcios antigos já faziam cerveja.
COM|0|De que se faz o saké japonês?|Arroz|Trigo|Batata|Cana-de-açúcar|É fermentado como a cerveja, não destilado.
COM|0|De que planta se faz a tequila?|Agave azul|Cato|Cana|Milho|Só pode ser feita em certas regiões do México.
COM|0|De que se faz o rum?|Cana-de-açúcar|Uva|Centeio|Batata|Os marinheiros britânicos recebiam ração diária de rum.
COM|1|De onde vem a canela mais fina, chamada "verdadeira"?|Sri Lanka|Peru|Marrocos|Grécia|A do supermercado é muitas vezes cássia, da China.
COM|1|Qual é o ingrediente principal do guacamole?|Abacate|Pepino|Ervilha|Manga|A palavra vem da língua dos astecas.
COM|1|Que fruta se seca para fazer passas?|Uva|Ameixa|Figo|Damasco|São precisos vários quilos de uvas para um de passas.
COM|0|Que fruto tem as sementes do lado de fora?|Morango|Framboesa|Mirtilo|Kiwi|Os "grãozinhos" são, botanicamente, os frutos.
COM|1|Qual destes é, botanicamente, um fruto?|Tomate|Cenoura|Alface|Batata|Desenvolve-se da flor e tem sementes.
COM|1|A batata-doce e a batata comum são da mesma família?|Não, são de famílias diferentes|Sim, são a mesma|Sim, só muda a cor|Sim, são da mesma espécie|A batata-doce é parente das campainhas.
COM|0|Que raiz se usa para fazer a tapioca?|Mandioca|Inhame|Gengibre|Nabo|A mandioca crua pode ser tóxica.
COM|0|Que especiaria dá a cor amarela ao caril?|Curcuma|Paprica|Cominho|Cravinho|A curcuma é parente do gengibre.
COM|1|De que planta vem o chocolate?|Cacaueiro|Cafeeiro|Palmeira|Amendoeira|Os frutos nascem no próprio tronco.
COM|0|Que país inventou o chocolate de leite em tablete?|Suíça|Bélgica|França|México|Daniel Peter juntou leite condensado por volta de 1875.
COM|0|Que comida leva o nome de um conde inglês?|Sanduíche|Hambúrguer|Croquete|Panini|Conta-se que o conde de Sandwich queria comer sem largar as cartas.
COM|1|Que prato italiano é conhecido por ter camadas de massa?|Lasanha|Risotto|Gnocchi|Carbonara|Em Itália há versões com massa verde.
COM|0|Que prato japonês é peixe cru sem arroz?|Sashimi|Sushi|Tempura|Ramen|O sushi é definido pelo arroz temperado.
COM|1|De que país são tradicionais os tacos?|México|Espanha|Peru|Argentina|A tortilha de milho já era comida antes dos europeus.
COM|0|De que região portuguesa é típica a francesinha?|Porto|Coimbra|Évora|Faro|Terá sido inspirada no croque-monsieur francês.
COM|0|Que prato português junta bacalhau desfiado, batata palha e ovos?|Bacalhau à Brás|Bacalhau à Gomes de Sá|Bacalhau com natas|Bacalhau à lagareiro|Terá nascido no Bairro Alto, em Lisboa.
COM|1|Que sopa portuguesa leva couve-galega cortada muito fina?|Caldo verde|Canja|Açorda|Sopa da pedra|É do Minho e acompanha-se com broa.
COM|1|Que fruto se usa para fazer a sidra?|Maçã|Pera|Uva|Ameixa|A sidra é muito tradicional nas Astúrias e na Normandia.
COM|0|Que bebida chegou à Europa vinda da Etiópia e do Iémen?|Café|Chá|Cacau|Mate|Os primeiros cafés europeus surgiram no século XVII.
COM|1|Qual é a bebida mais consumida no mundo, depois da água?|Chá|Café|Cerveja|Sumo|Todo o chá verde e preto vem da mesma planta.
COM|0|O que torna o wasabi "verdadeiro" diferente da pasta comum?|Vem de um rizoma raro|É feito de pimento|É de algas|É um peixe moído|Muita pasta vendida é rábano com corante.
GEO|1|Qual é a capital de França?|Paris|Lyon|Marselha|Nice|O lema de Paris significa "é agitada pelas ondas, mas não se afunda".
GEO|1|Qual é a capital da Grécia?|Atenas|Salonica|Esparta|Patras|Atenas deve o nome à deusa Atena.
GEO|0|Qual é a capital da Noruega?|Oslo|Bergen|Trondheim|Estocolmo|Entre 1624 e 1925, Oslo chamou-se Christiania ou Kristiania.
GEO|0|Qual é a capital da Islândia?|Reiquiavique|Akureyri|Nuuk|Tórshavn|O nome significa "baía dos fumos", por causa do vapor das nascentes quentes.
GEO|0|Qual é a capital do Peru?|Lima|Cusco|Arequipa|Quito|Lima quase não vê chuva a sério.
GEO|1|Qual é a capital da China?|Pequim|Xangai|Hong Kong|Cantão|Em chinês, Beijing quer dizer "capital do norte".
GEO|0|Qual é a capital da Tailândia?|Banguecoque|Phuket|Chiang Mai|Hanói|O nome cerimonial de Banguecoque é dos mais longos do mundo para um lugar.
GEO|0|Qual é a capital da Argentina?|Buenos Aires|Córdova|Rosário|Montevideu|A Avenida 9 de Julho é das mais largas do mundo.
GEO|1|Qual é a capital de Angola?|Luanda|Benguela|Huambo|Lubango|Luanda foi fundada por Paulo Dias de Novais em 1576.
GEO|1|Qual é a capital de Moçambique?|Maputo|Beira|Nampula|Pemba|Até 1976 chamava-se Lourenço Marques.
GEO|1|Qual é a capital de Cabo Verde?|Praia|Mindelo|Espargos|Assomada|A Praia fica na ilha de Santiago; o Mindelo, em São Vicente.
GEO|0|Qual é a capital de Timor-Leste?|Díli|Baucau|Same|Suai|Sobre Díli há uma grande estátua do Cristo Rei.
GEO|1|Qual é a capital do Canadá?|Otava|Toronto|Montreal|Vancôver|A rainha Vitória escolheu Otava em 1857.
GEO|1|Qual é a capital do Reino Unido?|Londres|Manchester|Edimburgo|Liverpool|O metro de Londres, de 1863, foi o primeiro do mundo.
GEO|1|Qual é a capital da Irlanda?|Dublim|Cork|Belfast|Galway|O nome Dublim vem de "lagoa negra" em irlandês.
GEO|0|Qual é a capital da Áustria?|Viena|Salzburgo|Innsbruck|Graz|O jardim zoológico de Schönbrunn, em Viena, abriu em 1752.
GEO|0|Qual é a capital da Hungria?|Budapeste|Debrecen|Bucareste|Bratislava|Budapeste resultou da união de Buda, Óbuda e Peste em 1873.
GEO|0|Qual é a capital da Coreia do Sul?|Seul|Busan|Incheon|Pyongyang|A palavra "seul" significa simplesmente "capital".
GEO|0|Qual é a capital do Quénia?|Nairobi|Mombaça|Kampala|Kisumu|Nairobi tem um parque nacional com leões às portas da cidade.
GEO|0|Qual é a capital da Arábia Saudita?|Riade|Meca|Jidá|Medina|Riade significa "os jardins".
GEO|1|Que país tem um círculo vermelho sobre fundo branco na bandeira?|Japão|China|Coreia do Sul|Vietname|O círculo representa o Sol.
GEO|1|Que país tem um cedro na bandeira?|Líbano|Chipre|Israel|Síria|O cedro do Líbano é referido muitas vezes na Bíblia.
GEO|0|Que país tem um templo no centro da bandeira?|Camboja|Tailândia|Laos|Myanmar|O templo é Angkor Wat.
GEO|1|Que país tem uma espingarda AK-47 na bandeira?|Moçambique|Angola|Somália|Uganda|A bandeira junta também uma enxada e um livro.
GEO|0|Que país tem um dragão vermelho na bandeira, dentro do Reino Unido?|País de Gales|Escócia|Irlanda do Norte|Inglaterra|O País de Gales não aparece na bandeira do Reino Unido.
GEO|1|Que país tem uma cruz branca sobre fundo vermelho e bandeira quadrada?|Suíça|Dinamarca|Áustria|Malta|Só a Suíça e o Vaticano têm bandeiras nacionais quadradas.
GEO|0|Qual é considerada a bandeira nacional mais antiga ainda em uso?|A da Dinamarca|A de Portugal|A de França|A da Grécia|Chama-se Dannebrog e, segundo a lenda, caiu do céu em 1219.
GEO|0|Que país tem um mapa do próprio território na bandeira?|Chipre|Malta|Islândia|Jamaica|O mapa é cor de cobre, metal que se associa ao nome da ilha.
GEO|0|Que país tem uma ave-do-paraíso na bandeira?|Papua-Nova Guiné|Fiji|Samoa|Indonésia|Há dezenas de espécies de aves-do-paraíso na região.
GEO|1|Qual é o oceano maior?|Pacífico|Atlântico|Índico|Ártico|O Pacífico é maior do que toda a terra firme junta.
GEO|1|Qual é o oceano mais pequeno?|Ártico|Índico|Atlântico|Antártico|Grande parte está coberta de gelo no inverno.
GEO|1|Em que continente fica o Egito, na sua maior parte?|África|Ásia|Europa|Oceânia|A península do Sinai já fica na Ásia.
GEO|1|Qual é o continente mais frio?|Antártida|Europa|Ásia|América do Norte|Já se mediram lá menos de 89 graus negativos.
GEO|1|Qual é o maior continente?|Ásia|África|Europa|América do Sul|A Ásia tem mais de metade da população mundial.
GEO|1|Em que continente não há nenhum país?|Antártida|Oceânia|Ásia|Europa|É gerida por um tratado internacional assinado em 1959.
GEO|0|Que continente tem mais países?|África|Ásia|Europa|América do Sul|São 54 países reconhecidos pela ONU.
GEO|1|Que linha imaginária divide a Terra em hemisfério norte e sul?|Equador|Meridiano de Greenwich|Trópico de Câncer|Círculo Polar|O equador mede cerca de 40 mil quilómetros.
GEO|0|Que cidade inglesa dá nome ao meridiano zero?|Greenwich|Oxford|Cambridge|York|Greenwich é hoje um bairro de Londres.
GEO|0|Que país é atravessado pelo trópico de Câncer e fica na América?|México|Canadá|Colômbia|Peru|O México marca o trópico com monumentos à beira da estrada.
GEO|1|Em que país fica a Torre Eiffel?|França|Itália|Bélgica|Espanha|A torre cresce uns centímetros no verão, com o calor.
GEO|1|Em que país fica a cidade de Nova Iorque?|Estados Unidos|Canadá|Inglaterra|México|Os holandeses chamaram-lhe Nova Amesterdão.
GEO|1|Em que país fica a cidade de Sydney?|Austrália|Nova Zelândia|Canadá|África do Sul|A Ópera de Sydney abriu em 1973.
GEO|1|Em que país fica o monte Fuji?|Japão|China|Coreia do Sul|Nepal|O Fuji é um vulcão e a última erupção foi no início do século XVIII.
GEO|1|Em que país fica o Grand Canyon?|Estados Unidos|México|Canadá|Austrália|Foi escavado pelo rio Colorado.
GEO|1|Em que país fica a ilha da Páscoa?|Chile|Peru|Equador|Austrália|Os locais chamam-lhe Rapa Nui.
GEO|1|Em que país fica a Sagrada Família de Gaudí?|Espanha|Itália|França|Portugal|A obra começou em 1882 e prolongou-se por mais de um século.
GEO|0|Em que país fica o monte Rushmore, com quatro rostos esculpidos?|Estados Unidos|Canadá|Brasil|Austrália|Cada rosto tem cerca de 18 metros de altura.
GEO|1|Em que país ficam os Guerreiros de Terracota?|China|Japão|Mongólia|Índia|Foram descobertos em 1974 por agricultores que abriam um poço.
GEO|1|Em que país fica Stonehenge?|Inglaterra|Irlanda|Escócia|França|Algumas pedras vieram do País de Gales, a mais de 200 km.
GEO|0|Em que país fica a cidade de Casablanca?|Marrocos|Argélia|Tunísia|Espanha|É a maior cidade de Marrocos, mas não é a capital.
GEO|0|Em que país fica o castelo de Neuschwanstein?|Alemanha|Áustria|Suíça|França|Inspirou o castelo da Bela Adormecida da Disney.
GEO|0|Em que país fica a cidade de Cracóvia?|Polónia|Chéquia|Hungria|Eslováquia|Perto há minas de sal com capelas escavadas no próprio sal.
GEO|0|Em que país fica a cidade de Dubrovnik?|Croácia|Montenegro|Eslovénia|Grécia|As muralhas rodeiam a cidade velha, à beira do Adriático.
GEO|0|Em que país fica a região da Transilvânia?|Roménia|Hungria|Bulgária|Sérvia|É a terra associada ao Drácula de Bram Stoker.
GEO|0|Em que país fica a Lapónia onde está a "aldeia do Pai Natal" de Rovaniemi?|Finlândia|Suécia|Noruega|Islândia|Rovaniemi fica mesmo junto ao Círculo Polar Ártico.
GEO|0|Em que país ficam as Cataratas de Iguaçu, além do Brasil?|Argentina|Paraguai|Uruguai|Peru|São centenas de quedas de água lado a lado.
GEO|0|As Cataratas Vitória ficam entre a Zâmbia e que país?|Zimbabué|Botsuana|Namíbia|Malawi|O nome local significa "o fumo que troveja".
GEO|0|As Cataratas do Niágara ficam entre os Estados Unidos e que país?|Canadá|México|Gronelândia|Nenhum|Há turistas que se aproximam delas de barco.
GEO|0|Em que país fica o Salto Ángel, a queda de água mais alta?|Venezuela|Brasil|Colômbia|Guiana|Tem quase um quilómetro de altura.
GEO|1|Que rio atravessa Londres?|Tamisa|Sena|Reno|Mersey|Já houve feiras em cima do Tamisa gelado.
GEO|1|Que rio atravessa Paris?|Sena|Loire|Ródano|Tamisa|No Sena há uma pequena réplica da Estátua da Liberdade, numa ilha.
GEO|0|Que rio atravessa Roma?|Tibre|Pó|Arno|Adige|Segundo a lenda, Rómulo e Remo foram abandonados no Tibre.
GEO|1|Qual é o rio que desagua em Lisboa?|Tejo|Douro|Sado|Guadiana|O Tejo é o rio mais longo da Península Ibérica.
GEO|1|Que rio passa entre o Porto e Vila Nova de Gaia?|Douro|Minho|Mondego|Tejo|As caves do vinho do Porto ficam do lado de Gaia.
GEO|1|Qual é o maior rio que nasce em Portugal e corre só por cá?|Mondego|Tejo|Douro|Guadiana|O Mondego nasce na serra da Estrela.
GEO|0|Que rio sagrado da Índia atrai milhões de peregrinos?|Ganges|Indo|Yangtzé|Mekong|A cidade de Varanasi fica nas suas margens.
GEO|0|Qual é o rio mais longo da Ásia?|Yangtzé|Ganges|Mekong|Indo|Tem mais de 6000 km e corre todo na China.
GEO|0|Que rio marca parte da fronteira entre os Estados Unidos e o México?|Rio Grande|Colorado|Mississípi|Missouri|No México chamam-lhe Rio Bravo.
GEO|0|Qual é o rio mais longo da Europa?|Volga|Danúbio|Reno|Dniepre|Desagua no mar Cáspio, sem chegar a nenhum oceano.
GEO|1|Qual é a serra mais alta de Portugal continental?|Serra da Estrela|Serra do Gerês|Serra de Sintra|Serra da Arrábida|O ponto mais alto, a Torre, chega perto dos 2000 metros.
GEO|1|Que região é a mais a sul de Portugal continental?|Algarve|Alentejo|Minho|Ribatejo|O nome vem do árabe e significa "o ocidente".
GEO|1|Qual é o ponto mais ocidental da Europa continental?|Cabo da Roca|Cabo de São Vicente|Cabo Finisterra|Cabo Espichel|Camões chamou-lhe o sítio "onde a terra se acaba e o mar começa".
GEO|1|Quantas ilhas principais tem o arquipélago dos Açores?|Nove|Sete|Cinco|Doze|Ficam divididas em três grupos.
GEO|1|Qual é a maior ilha dos Açores?|São Miguel|Terceira|Pico|Faial|É em São Miguel que fica a lagoa das Sete Cidades.
GEO|1|Qual é a capital da Região Autónoma da Madeira?|Funchal|Machico|Santana|Porto Santo|O nome Funchal vem do funcho que lá crescia.
GEO|0|Que ilha dos Açores é conhecida como a "ilha branca"?|Graciosa|Flores|Terceira|São Jorge|O nome liga-se a lugares como a Serra Branca e Barro Branco.
GEO|1|Que cidade portuguesa é chamada a "Veneza portuguesa"?|Aveiro|Setúbal|Tavira|Viana do Castelo|Os barcos moliceiros apanhavam algas para adubo.
GEO|1|Que cidade portuguesa é conhecida como "cidade-berço"?|Guimarães|Braga|Coimbra|Lamego|É associada ao nascimento de D. Afonso Henriques.
GEO|0|Em que cidade fica a Universidade mais antiga de Portugal em funções?|Coimbra|Lisboa|Porto|Évora|A universidade nasceu em Lisboa e só depois se fixou em Coimbra.
GEO|0|Que vila alentejana é famosa pelos tapetes bordados?|Arraiolos|Monsaraz|Estremoz|Mértola|A tradição vem pelo menos do século XVI.
GEO|1|Que país é o maior produtor de cortiça do mundo?|Portugal|Espanha|Itália|Marrocos|O sobreiro só se descortiça de nove em nove anos.
GEO|0|Que país da Europa tem a forma de um hexágono, segundo os seus habitantes?|França|Alemanha|Espanha|Polónia|Os franceses chamam ao país "l'Hexagone".
GEO|0|Que país é o maior do mundo sem saída para o mar?|Cazaquistão|Mongólia|Chade|Bolívia|Tem quase 30 vezes o tamanho de Portugal.
GEO|0|Qual é o maior país de África?|Argélia|Sudão|Nigéria|Egito|A maior parte da Argélia é deserto.
GEO|1|Que país é uma grande ilha ao largo de Moçambique?|Madagáscar|Seicheles|Comores|Maurícia|A maioria dos animais de lá não existe em mais lado nenhum.
GEO|0|Que país é o menor do continente africano?|Seicheles|Gâmbia|Cabo Verde|Essuatíni|É um arquipélago do Índico.
GEO|0|Que país africano é uma estreita faixa ao longo do rio que lhe dá nome?|Gâmbia|Níger|Congo|Senegal|Está quase todo rodeado pelo Senegal.
GEO|0|Que país da Ásia é uma cidade, uma ilha principal e um Estado?|Singapura|Brunei|Barém|Catar|Tem ganhado terreno ao mar para crescer.
GEO|0|Qual é o segundo país mais pequeno do mundo?|Mónaco|São Marinho|Nauru|Listenstaine|Cabe várias vezes dentro da cidade de Lisboa.
GEO|0|Que principado fica entre a França e a Espanha, nos Pirenéus?|Andorra|Mónaco|Listenstaine|Luxemburgo|Um dos seus chefes de Estado é o Presidente francês.
GEO|0|Em que país fica a região onde, diz-se, nasceu o café?|Etiópia|Brasil|Colômbia|Itália|A região de Kaffa é muitas vezes ligada ao nome.
GEO|1|Que mar fica entre a Europa e África?|Mediterrâneo|Báltico|Negro|Cáspio|O nome significa "no meio das terras".
GEO|0|Qual é o maior lago do mundo?|Mar Cáspio|Lago Superior|Lago Vitória|Lago Baikal|Chamam-lhe mar, mas não tem ligação natural ao oceano.
GEO|1|Que canal liga o Mediterrâneo ao mar Vermelho?|Suez|Panamá|Corinto|Kiel|Abriu em 1869 e não tem eclusas.
GEO|0|Que país europeu fica em boa parte abaixo do nível do mar?|Países Baixos|Dinamarca|Bélgica|Irlanda|Ganharam terra ao mar com diques e bombagem.
GEO|1|Que país é conhecido como a terra das tulipas e dos moinhos?|Países Baixos|Bélgica|Dinamarca|Suíça|As tulipas vieram originalmente da Ásia.
GEO|0|Que cidade é a capital dos Países Baixos?|Amesterdão|Haia|Roterdão|Utreque|A capital é Amesterdão, mas o governo está em Haia.
GEO|0|Que cidade europeia é famosa pelo relógio astronómico medieval?|Praga|Viena|Berlim|Atenas|O relógio de Praga funciona desde o início do século XV.
GEO|1|Que cidade é a capital do Egito?|Cairo|Alexandria|Luxor|Gizé|O Cairo é uma das maiores cidades de África.
GEO|1|Em que país vivem os coalas em liberdade?|Austrália|Brasil|África do Sul|Índia|Os coalas dormem até cerca de 20 horas por dia.
GEO|1|Em que país vive o panda-gigante em liberdade?|China|Japão|Índia|Tailândia|Alimenta-se quase só de bambu.
GEO|1|Que país asiático tem mais de 100 vulcões ativos?|Indonésia|Japão|Índia|Vietname|Fica no chamado Anel de Fogo do Pacífico.
GEO|0|Como se chama a zona de sismos e vulcões à volta do Pacífico?|Anel de Fogo|Cinto de Orion|Fossa Atlântica|Vale do Rifte|Ali ocorrem a maior parte dos sismos do planeta.
GEO|0|Que ilha italiana tem um vulcão que entra em erupção quase sem parar?|Stromboli|Capri|Elba|Sardenha|Chamam-lhe o "farol do Mediterrâneo".
GEO|0|Que vulcão ativo domina a ilha da Sicília?|Etna|Vesúvio|Teide|Fuji|É dos vulcões mais ativos do mundo.
GEO|1|Qual é a montanha mais alta de África?|Kilimanjaro|Monte Quénia|Atlas|Ruwenzori|Apesar de perto do equador, tem gelo no topo.
GEO|0|Qual é a montanha mais alta dos Alpes?|Monte Branco|Matterhorn|Monte Rosa|Eiger|Fica na zona entre a França e a Itália.
GEO|0|Que cordilheira é tradicionalmente a fronteira entre Europa e Ásia?|Urais|Alpes|Cárpatos|Himalaias|Os Urais atravessam a Rússia de norte a sul.
GEO|1|Em que cordilheira fica o Evereste?|Himalaias|Andes|Alpes|Cáucaso|"Himalaia" significa "morada da neve".
GEO|0|Que deserto fica sobretudo no Botsuana, no sul de África?|Kalahari|Sara|Gobi|Atacama|Recebe chuva suficiente para ter bastante vegetação.
GEO|0|Em que deserto da Ásia se encontraram muitos ovos de dinossauro?|Gobi|Sara|Namibe|Atacama|O Gobi estende-se pela Mongólia e China.
GEO|0|Que deserto de Angola e Namíbia chega até ao mar?|Namibe|Kalahari|Sara|Gobi|Lá cresce a Welwitschia, que pode viver mais de mil anos.
GEO|1|Que floresta tropical é a maior do mundo?|Amazónia|Congo|Bornéu|Taiga|Estende-se por vários países sul-americanos.
GEO|0|Que país tem a maior parte da floresta amazónica?|Brasil|Peru|Colômbia|Venezuela|Cerca de 60% da Amazónia fica no Brasil.
GEO|1|Que famosa ponte de Londres abre ao meio para deixar passar barcos?|Tower Bridge|London Bridge|Ponte do Milénio|Westminster|É muitas vezes confundida com a London Bridge.
GEO|1|Que cidade dos EUA é famosa pela ponte Golden Gate?|São Francisco|Los Angeles|Chicago|Boston|A ponte é pintada num tom chamado "laranja internacional".
GEO|0|Que cidade é a capital do cinema, com o letreiro de Hollywood?|Los Angeles|Las Vegas|Miami|Nova Iorque|O letreiro dizia "Hollywoodland" e anunciava um loteamento.
GEO|1|Em que país se fala a língua com mais falantes nativos do mundo?|China|Índia|Estados Unidos|Espanha|É o chinês mandarim.
GEO|0|Que país europeu tem o neerlandês, o francês e o alemão como línguas oficiais?|Bélgica|Luxemburgo|Suíça|Países Baixos|A capital, Bruxelas, é oficialmente bilingue.
GEO|0|Que país sul-americano tem o neerlandês como língua oficial?|Suriname|Guiana|Uruguai|Paraguai|É o menor país independente da América do Sul.
GEO|0|Quantas línguas nacionais tem a Suíça?|Quatro|Duas|Três|Uma|São alemão, francês, italiano e romanche.
HIS|1|Como se chama o edifício romano onde se faziam corridas de carros?|Circo|Teatro|Termas|Fórum|O Circo Máximo de Roma levava mais de 100 mil pessoas.
HIS|1|Como se chamavam os reis do antigo Egito?|Faraós|Sultões|Césares|Czares|A palavra significa "casa grande".
HIS|1|Como se chamavam os imperadores russos?|Czares|Faraós|Califas|Xás|"Czar" vem de César.
HIS|1|Em que eram embrulhadas as múmias egípcias?|Tiras de linho|Folhas de papiro|Lã|Couro|Uma múmia podia levar centenas de metros de tecido.
HIS|0|Que órgão os egípcios costumavam deixar dentro da múmia?|O coração|O cérebro|O fígado|Os pulmões|Acreditavam que o coração seria pesado no além.
HIS|1|Que material vegetal usavam os egípcios para escrever?|Papiro|Pergaminho|Bambu|Algodão|A palavra "papel" vem de papiro.
HIS|0|Que pedra ajudou a decifrar os hieróglifos?|Pedra de Roseta|Pedra Filosofal|Pedra do Sol|Pedra de Scone|Tem o mesmo texto em três escritas e está no Museu Britânico.
HIS|0|Que antiga região entre o Tigre e o Eufrates é o atual Iraque?|Mesopotâmia|Pérsia|Fenícia|Anatólia|O nome significa "entre rios".
HIS|0|Que rei da Babilónia é famoso por um antigo código de leis?|Hamurábi|Nabucodonosor|Ciro|Dario|O código está gravado numa pedra com mais de dois metros.
HIS|1|Que truque de madeira usaram os gregos para entrar em Troia?|Um cavalo gigante|Uma torre|Um barco|Um elefante|A história vem da mitologia e da poesia antiga.
HIS|1|Que corrida moderna recorda a lenda de um mensageiro grego?|Maratona|Triatlo|Estafeta|Os 100 metros|A distância oficial é de 42,195 km.
HIS|1|Que matemático grego terá gritado "Eureka!" no banho?|Arquimedes|Pitágoras|Euclides|Tales|Terá percebido como medir o volume de uma coroa.
HIS|0|Que filósofo grego foi condenado a beber cicuta?|Sócrates|Platão|Aristóteles|Diógenes|Não deixou nada escrito: conhecemo-lo pelos discípulos.
HIS|1|Que rei da Macedónia conquistou um império até à Índia?|Alexandre Magno|Filipe II|Dario III|Xerxes|Morreu com apenas 32 anos.
HIS|0|Como se chamava o cavalo de Alexandre, o Grande?|Bucéfalo|Pégaso|Incitatus|Marengo|Alexandre deu o nome dele a uma cidade.
HIS|0|Que imperador romano quis fazer cônsul o seu cavalo, diz-se?|Calígula|Nero|Augusto|Trajano|O cavalo chamava-se Incitatus.
HIS|0|Que grande muralha os romanos construíram no norte de Inglaterra?|Muralha de Adriano|Muralha de Trajano|Muro de César|Muro de Nero|Tinha mais de 110 km.
HIS|1|Como se chamavam as obras romanas que levavam água às cidades?|Aquedutos|Termas|Fóruns|Basílicas|O de Segóvia, em Espanha, ainda está de pé.
HIS|1|Que língua falavam os antigos romanos?|Latim|Italiano|Grego|Etrusco|O português descende do latim.
HIS|0|Como chamavam os romanos ao território onde hoje fica quase todo Portugal?|Lusitânia|Gália|Hispalis|Bética|Daí vem a palavra "luso".
HIS|1|Que chefe lusitano resistiu aos romanos?|Viriato|Sertório|Vercingetórix|Átila|Foi morto à traição enquanto dormia.
HIS|0|Que cidade portuguesa tem um famoso templo romano?|Évora|Braga|Beja|Santarém|É muitas vezes chamado templo de Diana, sem provas disso.
HIS|0|Que cidade africana foi a grande rival de Roma?|Cartago|Alexandria|Tebas|Mênfis|Ficava perto da atual Tunes.
HIS|0|Que rio atravessou Júlio César dizendo "a sorte está lançada"?|Rubicão|Tibre|Reno|Danúbio|"Atravessar o Rubicão" passou a ser um passo sem retorno.
HIS|0|Que chefe dos Hunos era temido por Roma?|Átila|Alarico|Genserico|Aníbal|Morreu na noite de um dos seus casamentos.
HIS|0|Que povo do século VIII entrou na Península Ibérica vindo de África?|Muçulmanos|Vikings|Hunos|Vândalos|Deixaram centenas de palavras no português.
HIS|0|Que palácio de Granada foi feito pelos reis muçulmanos?|Alhambra|Alcázar|Escorial|Mesquita|O nome significa "a vermelha".
HIS|1|Como se chamavam os homens de armadura que combatiam a cavalo?|Cavaleiros|Gladiadores|Legionários|Samurais|Uma armadura completa pesava uns 20 a 30 quilos.
HIS|1|Que parte de um castelo se erguia para impedir a entrada de inimigos?|Ponte levadiça|Ameia|Torre de menagem|Masmorra|Passava por cima do fosso.
HIS|0|Quem coroou Carlos Magno imperador no ano 800?|O Papa|Um bispo de Paris|O próprio|O rei inglês|A coroação foi em Roma, no dia de Natal.
HIS|0|Que documento inglês de 1215 limitou o poder do rei?|Magna Carta|Declaração de Direitos|Carta do Atlântico|Código Civil|Foi assinada pelo rei João Sem Terra.
HIS|0|Quanto durou, aproximadamente, a Guerra dos Cem Anos?|116 anos|Exatamente 100|30 anos|63 anos|Durou de 1337 a 1453, com várias tréguas.
HIS|1|Que jovem francesa liderou tropas e foi queimada em 1431?|Joana d'Arc|Maria Antonieta|Leonor de Aquitânia|Santa Genoveva|Tinha cerca de 19 anos.
HIS|0|Que viajante veneziano contou a sua ida à China no século XIII?|Marco Polo|Cristóvão Colombo|Américo Vespúcio|João Cabot|Ditou o livro enquanto estava preso em Génova.
HIS|0|Que cidade caiu para os otomanos em 1453?|Constantinopla|Jerusalém|Atenas|Viena|Muitos marcam aí o fim da Idade Média.
HIS|1|Quem chegou à América em 1492?|Cristóvão Colombo|Vasco da Gama|Fernão de Magalhães|Marco Polo|Pensava ter chegado perto da Ásia.
HIS|1|Que nome tinha a nau maior de Colombo?|Santa Maria|Pinta|Niña|São Gabriel|Encalhou perto da ilha Hispaniola e não voltou.
HIS|0|Que nome deu origem à palavra "América"?|Américo Vespúcio|Colombo|Um rei inglês|Um povo nativo|O nome apareceu num mapa de 1507.
HIS|1|Que português iniciou a primeira viagem à volta do mundo?|Fernão de Magalhães|Vasco da Gama|Diogo Cão|Gil Eanes|Morreu nas Filipinas antes de a viagem terminar.
HIS|0|Quem completou a primeira volta ao mundo, após a morte de Magalhães?|Elcano|Pizarro|Cortés|Drake|Dos cerca de 250 que partiram, voltaram 18 no navio de Elcano.
HIS|0|Que navegador português passou o Cabo Bojador em 1434?|Gil Eanes|Diogo Cão|Nuno Tristão|Bartolomeu Dias|Temia-se que para lá não houvesse regresso.
HIS|0|Que navegador português chegou à foz do rio Congo?|Diogo Cão|Gil Eanes|Pero da Covilhã|João de Barros|Marcava as descobertas com padrões de pedra.
HIS|1|Que infante português é chamado "o Navegador"?|D. Henrique|D. Pedro|D. Fernando|D. João|Ele próprio navegou muito pouco.
HIS|1|Quem escreveu "Os Lusíadas"?|Luís de Camões|Fernando Pessoa|Gil Vicente|Padre António Vieira|A primeira edição é de 1572.
HIS|1|A que país chegaram os portugueses em 1543, levando espingardas?|Japão|China|Coreia|Filipinas|Chegaram à ilha de Tanegashima.
HIS|0|Que bebida Catarina de Bragança popularizou na corte inglesa?|Chá|Café|Chocolate|Vinho do Porto|Casou com Carlos II em 1662.
HIS|1|Em que ano Portugal recuperou a independência de Espanha?|1640|1580|1755|1820|Comemora-se a 1 de dezembro.
HIS|0|Que rei mandou construir o convento de Mafra?|D. João V|D. José I|D. Manuel I|D. Maria I|A biblioteca do convento tem morcegos que comem insetos.
HIS|0|No reinado de que rei se começaram os Jerónimos?|D. Manuel I|D. João II|D. Sebastião|D. Dinis|O estilo ficou conhecido como manuelino.
HIS|0|Que rei português era chamado "o Príncipe Perfeito"?|D. João II|D. João I|D. Manuel I|D. Pedro I|Os reis católicos chamavam-lhe "o Homem".
HIS|0|Que rei mandou fazer os túmulos de Alcobaça para si e Inês de Castro?|D. Pedro I|D. Afonso IV|D. Fernando|D. João I|Os túmulos têm esculturas de pedra muito pormenorizadas.
HIS|0|Que rainha portuguesa ficou conhecida como "a Piedosa" e "a Louca"?|D. Maria I|D. Maria II|D. Amélia|D. Leonor|Mandou construir a Basílica da Estrela, em Lisboa.
HIS|1|Para onde fugiu a corte portuguesa das invasões francesas?|Brasil|Inglaterra|Açores|Angola|Partiu de Lisboa em novembro de 1807.
HIS|0|Quem proclamou a independência do Brasil em 1822?|D. Pedro|D. João VI|Tiradentes|D. Miguel|Foi o "grito do Ipiranga".
HIS|1|Que último rei de Portugal partiu para o exílio em 1910?|D. Manuel II|D. Carlos|D. Luís|D. Miguel|Embarcou na Ericeira e viveu em Inglaterra.
HIS|0|Que rei português foi assassinado em Lisboa em 1908?|D. Carlos I|D. Luís I|D. Manuel II|D. Pedro V|Era também pintor e estudava o mar.
HIS|1|Em que data se celebra a Revolução dos Cravos?|25 de abril|5 de outubro|10 de junho|1 de dezembro|Uma canção na rádio serviu de senha.
HIS|0|Que capitão do 25 de Abril saiu de Santarém para Lisboa?|Salgueiro Maia|Otelo|Vasco Lourenço|Spínola|Cercou o quartel do Carmo.
HIS|0|Que santo, nascido em Lisboa, é também chamado de Pádua?|Santo António|São Vicente|São João|São Francisco|Morreu em Itália, perto de Pádua, em 1231.
HIS|1|Quem pintou a Mona Lisa?|Leonardo da Vinci|Miguel Ângelo|Rafael|Picasso|O quadro foi roubado do Louvre em 1911.
HIS|0|Que astrónomo propôs que a Terra girava à volta do Sol, em 1543?|Copérnico|Ptolomeu|Newton|Kepler|O livro saiu no ano em que morreu.
HIS|0|Que cientista foi julgado por defender que a Terra se move?|Galileu|Copérnico|Newton|Darwin|Com o telescópio descobriu luas de Júpiter.
HIS|0|Que cientista associamos à queda de uma maçã e à gravidade?|Newton|Einstein|Galileu|Arquimedes|Também dirigiu a Casa da Moeda inglesa.
HIS|1|Quem escreveu a teoria da evolução em "A Origem das Espécies"?|Charles Darwin|Louis Pasteur|Gregor Mendel|Isaac Newton|O livro é de 1859.
HIS|0|Que frade estudou a hereditariedade com ervilhas?|Mendel|Darwin|Pasteur|Lineu|O trabalho só foi valorizado depois de morrer.
HIS|0|Quem deu nome ao método de aquecer o leite para matar micróbios?|Pasteur|Fleming|Jenner|Koch|Também criou uma vacina contra a raiva.
HIS|0|Quem descobriu os raios X em 1895?|Röntgen|Marie Curie|Becquerel|Tesla|Uma das primeiras radiografias foi da mão da mulher.
HIS|1|A quem se atribui a primeira lâmpada elétrica de sucesso comercial?|Thomas Edison|Nikola Tesla|Graham Bell|Isaac Newton|Outros, como Joseph Swan, também a desenvolveram.
HIS|0|Quem inventou o fonógrafo, que gravava e tocava som?|Thomas Edison|Marconi|Bell|Berliner|A primeira gravação de Edison foi uma rima infantil.
HIS|0|Que italiano ficou famoso pela telegrafia sem fios?|Marconi|Volta|Galvani|Meucci|Recebeu o Nobel da Física em 1909.
HIS|0|Quem criou o código de pontos e traços do telégrafo?|Samuel Morse|Louis Braille|Alan Turing|James Watt|O SOS é três pontos, três traços, três pontos.
HIS|1|Quem criou um sistema de leitura com pontos em relevo?|Louis Braille|Samuel Morse|Helen Keller|Valentin Haüy|Ficou cego em criança e criou o sistema ainda jovem.
HIS|0|Quem aperfeiçoou a máquina a vapor no século XVIII?|James Watt|George Stephenson|Henry Ford|Robert Fulton|A unidade "watt" homenageia-o.
HIS|0|Quem usou a linha de montagem para fabricar carros em massa?|Henry Ford|Karl Benz|Louis Renault|Enzo Ferrari|O Model T vendeu mais de 15 milhões.
HIS|0|Quem construiu um dos primeiros automóveis a gasolina, em 1885?|Karl Benz|Henry Ford|Rudolf Diesel|André Citroën|A sua mulher, Bertha, fez a primeira grande viagem de carro.
HIS|1|Quem inventou a dinamite e criou um famoso prémio?|Alfred Nobel|Joseph Pulitzer|Louis Braille|James Watt|Os prémios começaram a ser entregues em 1901.
HIS|1|Que foi o primeiro satélite artificial, lançado em 1957?|Sputnik 1|Apollo 1|Voyager 1|Explorer 1|Era uma esfera com cerca de 58 cm.
HIS|1|Que astronauta ficou em órbita enquanto os colegas pisavam a Lua em 1969?|Michael Collins|Buzz Aldrin|John Glenn|Jim Lovell|Passou parte do tempo sem contacto com a Terra, atrás da Lua.
HIS|1|Como se chamava a missão que levou as primeiras pessoas à Lua?|Apollo 11|Apollo 13|Sputnik 2|Gemini 4|Pousou no chamado Mar da Tranquilidade.
HIS|1|Que documento de 1776 separou as colónias americanas da Grã-Bretanha?|Declaração de Independência|Constituição|Magna Carta|Tratado de Paris|Celebra-se a 4 de julho.
HIS|0|Que presidente dos EUA é associado à abolição da escravatura?|Abraham Lincoln|George Washington|Thomas Jefferson|John Kennedy|Foi assassinado num teatro em 1865.
HIS|0|Que prisão foi tomada no início da Revolução Francesa?|Bastilha|Conciergerie|Torre de Londres|Alcatraz|Nesse dia tinha apenas sete presos.
HIS|0|Que rainha francesa foi guilhotinada em 1793?|Maria Antonieta|Catarina de Médicis|Josefina|Ana de Áustria|A frase dos brioches não há prova de que a tenha dito.
HIS|0|Em que batalha foi Napoleão derrotado de vez, em 1815?|Waterloo|Austerlitz|Trafalgar|Leipzig|Waterloo fica na atual Bélgica.
HIS|0|Para que ilha foi Napoleão enviado no último exílio?|Santa Helena|Elba|Córsega|Malta|Fica no meio do Atlântico Sul.
HIS|0|Que rainha britânica deu nome a uma época do século XIX?|Vitória|Isabel I|Ana|Maria|Reinou mais de 63 anos.
HIS|0|Que rainha inglesa nunca casou e ficou conhecida como "Rainha Virgem"?|Isabel I|Vitória|Maria I|Ana|Era filha de Henrique VIII e Ana Bolena.
HIS|1|Que rei inglês ficou famoso por casar seis vezes?|Henrique VIII|Henrique V|Carlos II|Ricardo III|Rompeu com Roma para se divorciar da primeira mulher.
HIS|1|Que rei francês era chamado o "Rei Sol"?|Luís XIV|Luís XVI|Francisco I|Henrique IV|Reinou 72 anos.
HIS|0|Que palácio francês tem a famosa Galeria dos Espelhos?|Versalhes|Louvre|Fontainebleau|Chambord|Ali se assinou o tratado de 1919.
HIS|0|Que doença da batata causou a Grande Fome na Irlanda?|Míldio|Ferrugem|Oídio|Sarna|Muita gente emigrou para a América.
HIS|1|Que febre levou multidões à Califórnia em 1849?|Febre do ouro|Febre da prata|Febre do petróleo|Febre dos diamantes|Quem chegou nesse ano ficou conhecido como "forty-niner".
HIS|1|Em que ano começou a Primeira Guerra Mundial?|1914|1918|1939|1900|Terminou em 1918.
HIS|0|O assassinato de quem desencadeou a Primeira Guerra Mundial?|Francisco Fernando|O czar Nicolau II|O Kaiser|Rasputine|Aconteceu em Sarajevo.
HIS|1|Em que ano começou a Segunda Guerra Mundial?|1939|1914|1945|1929|Começou com a invasão da Polónia.
HIS|1|Que jovem escreveu um diário escondida em Amesterdão?|Anne Frank|Malala|Helen Keller|Sophie Scholl|O diário foi publicado em 1947.
HIS|0|Que matemático ajudou a decifrar o código Enigma?|Alan Turing|John von Neumann|Charles Babbage|Albert Einstein|É considerado um dos pais da informática.
HIS|0|Que líder britânico prometeu "sangue, trabalho, lágrimas e suor"?|Churchill|Chamberlain|Attlee|Eden|Também recebeu o Nobel da Literatura.
HIS|0|Que organização mundial foi criada em 1945?|ONU|NATO|União Europeia|OPEP|Começou com 51 países.
HIS|0|Que ativista recusou ceder o lugar num autocarro em 1955?|Rosa Parks|Angela Davis|Harriet Tubman|Coretta King|O gesto deu origem a um boicote aos autocarros.
HIS|1|Quem disse "I have a dream" num discurso de 1963?|Martin Luther King|Malcolm X|John Kennedy|Nelson Mandela|Falou perante cerca de 250 mil pessoas.
HIS|0|Que paquistanesa foi a mais jovem a receber o Nobel da Paz?|Malala|Benazir Bhutto|Greta Thunberg|Shirin Ebadi|Tinha 17 anos.
HIS|0|Que religiosa ficou conhecida pelo trabalho com os pobres em Calcutá?|Madre Teresa|Irmã Lúcia|Santa Clara|Joana d'Arc|Recebeu o Nobel da Paz em 1979.
HIS|0|Que enfermeira britânica ficou conhecida como a "dama da lâmpada"?|Florence Nightingale|Edith Cavell|Mary Seacole|Clara Barton|Usava gráficos para provar a importância da higiene.
HIS|0|Que aviadora desapareceu sobre o Pacífico em 1937?|Amelia Earhart|Bessie Coleman|Amy Johnson|Harriet Quimby|Tentava dar a volta ao mundo de avião.
HIS|0|Que país guardou durante séculos o segredo do fabrico da seda?|China|Japão|Índia|Pérsia|Conta-se que monges levaram ovos do bicho-da-seda escondidos em canas.
HIS|1|Para que serviu sobretudo a Grande Muralha da China?|Defesa|Rega|Comércio|Decoração|Não se vê a olho nu da Lua, ao contrário do que se diz.
HIS|1|Que pó explosivo foi inventado na China?|Pólvora|Dinamite|Cal|Nitroglicerina|Começou por ser estudado por alquimistas.
HIS|1|Que instrumento de orientação os chineses inventaram?|Bússola|Astrolábio|Sextante|Telescópio|As primeiras usavam pedra magnética.
HIS|0|Que povo construiu Tenochtitlán, onde hoje é a Cidade do México?|Astecas|Incas|Maias|Olmecas|Foi erguida numa ilha de um lago.
HIS|1|Como se chamavam os barcos à vela dos descobrimentos, rápidos e ágeis?|Caravelas|Galeras|Drakkars|Juncos|As velas triangulares permitiam navegar contra o vento.
HIS|1|Que instrumento usavam os marinheiros para medir a altura dos astros?|Astrolábio|Microscópio|Termómetro|Barómetro|Os navegadores portugueses usaram uma versão simplificada para o mar.
HIS|1|Onde viviam os primeiros seres humanos a pintar animais nas paredes?|Em grutas|Em castelos|Em pirâmides|Em iglus|Há pinturas com dezenas de milhares de anos.
HIS|1|Que vale português é famoso pelas gravuras rupestres ao ar livre?|Vale do Côa|Vale do Ave|Vale do Vouga|Vale do Lima|A descoberta travou a construção de uma barragem.
HIS|1|Como se chamavam as casas de gelo tradicionais dos povos do Ártico?|Iglus|Tendas|Palafitas|Cabanas|A neve é um bom isolante e guarda o calor.
HIS|1|Como se chamava a guerra entre os EUA e a URSS sem combate direto?|Guerra Fria|Guerra dos Cem Anos|Guerra das Rosas|Guerra do Ópio|Durou até ao fim da União Soviética, em 1991.
HIS|1|Que animais puxavam as quadrigas romanas?|Cavalos|Bois|Camelos|Elefantes|Quadriga quer dizer que eram quatro.
HIS|1|Que escrita antiga era feita com marcas em forma de cunha?|Cuneiforme|Hieroglífica|Rúnica|Braille|Escrevia-se em placas de argila.
NAT|1|Que animal é conhecido por rir com um som parecido a uma gargalhada?|Hiena-malhada|Zebra|Texugo|Antílope|O "riso" serve para comunicar dentro do grupo, não é alegria.
NAT|0|Que mamífero, além do ornitorrinco, põe ovos?|Equidna|Ouriço|Pangolim|Toupeira|A equidna guarda o ovo numa bolsa na barriga.
NAT|1|Que mamífero está coberto de escamas?|Pangolim|Lontra|Suricata|Texugo|Quando se sente ameaçado, enrola-se numa bola.
NAT|0|De que são feitas as escamas do pangolim?|Queratina|Osso|Calcário|Esmalte|É o mesmo material das nossas unhas.
NAT|1|Que animal se move tão devagar que ganha algas no pelo?|Preguiça|Coala|Panda|Lóris|As algas dão-lhe um tom esverdeado que ajuda a esconder-se.
NAT|0|De quanto em quanto tempo, em média, a preguiça desce para defecar?|Cerca de uma semana|Uma vez por hora|Três vezes por dia|Uma vez por ano|É um momento arriscado, pois no chão é lenta.
NAT|1|De que se alimenta sobretudo o panda-gigante?|Bambu|Peixe|Fruta|Insetos|Tem o sistema digestivo de um carnívoro, mas come quase só bambu.
NAT|0|O que é o "sexto dedo" do panda-gigante?|Um osso do pulso aumentado|Uma garra falsa de pelo|Um dedo da cauda|Uma calosidade|Funciona como um polegar para segurar o bambu.
NAT|1|De que cor é, sobretudo, o panda-vermelho?|Ruivo-acastanhado|Preto e branco|Cinzento|Amarelo com riscas|Apesar do nome, não é um urso.
NAT|1|Que animal constrói diques nos rios com ramos e lama?|Castor|Lontra|Toupeira|Capivara|Os diques criam lagos onde a entrada da toca fica protegida.
NAT|0|Porque são alaranjados os dentes da frente do castor?|O esmalte tem ferro|Comem cenouras|Têm algas|São de cobre|O ferro torna o esmalte mais resistente.
NAT|1|Que animal tem o corpo coberto de espinhos e se enrola numa bola?|Ouriço-cacheiro|Toupeira|Arganaz|Musaranho|Os espinhos são pelos modificados e duros.
NAT|1|Que animal escava túneis e quase não precisa de ver?|Toupeira|Esquilo|Doninha|Lebre|Tem patas da frente em forma de pá.
NAT|0|Que roedor vive em colónias com rainha, como as abelhas?|Rato-toupeira-pelado|Castor|Chinchila|Porquinho-da-índia|Só a rainha tem crias e resiste muito bem à falta de oxigénio.
NAT|1|Que animal usa o cheiro forte como defesa, esguichando um líquido?|Doninha-fedorenta|Guaxinim|Lontra|Arminho|O cheiro pode sentir-se a grande distância.
NAT|1|Que animal tem uma "máscara" preta à volta dos olhos?|Guaxinim|Coala|Lobo|Veado|Tem patas muito sensíveis e manipula a comida com elas.
NAT|1|Como se chamam os "cornos" dos veados, que caem e voltam a crescer?|Armações ou hastes|Presas|Espinhos|Barbas|Crescem de novo todos os anos e são de osso.
NAT|0|Que parte de um animal é dos ossos que crescem mais depressa?|As hastes do veado|As presas do elefante|O fémur da girafa|A mandíbula do cavalo|Podem crescer cerca de 2 cm por dia.
NAT|1|Que veado tem fêmeas que também usam hastes?|Rena|Corço|Gamo|Veado-vermelho|A rena é a única espécie de veado em que isso é regra.
NAT|0|O que acontece aos olhos das renas no inverno ártico?|Mudam de dourado para azul|Ficam fechados|Crescem em dobro|Ficam vermelhos|A mudança ajuda a ver com pouca luz.
NAT|1|Que animal vive no Ártico e muda para pelo branco no inverno?|Raposa-do-ártico|Lobo-ibérico|Javali|Lince-ibérico|No verão o pelo fica castanho ou acinzentado.
NAT|1|Que felino vive na Península Ibérica e tem tufos nas orelhas?|Lince-ibérico|Puma|Leopardo|Serval|Esteve muito perto da extinção e recuperou com programas de conservação.
NAT|1|Qual é o felino mais rápido em corrida?|Chita|Leão|Tigre|Leopardo|Atinge perto de 100 km por hora em sprints curtos.
NAT|0|Que grande felino não consegue rugir, mas ronrona?|Chita|Leão|Tigre|Jaguar|A forma da garganta permite ronronar, mas não rugir.
NAT|1|Qual é o maior felino do mundo?|Tigre|Leão|Puma|Jaguar|O tigre-siberiano é dos maiores.
NAT|0|Que felino é famoso por gostar de nadar e caçar jacarés?|Jaguar|Chita|Lince|Serval|A sua mordida é fortíssima para o tamanho que tem.
NAT|1|Que ave não voa, mas é um excelente nadador?|Pinguim|Kiwi|Avestruz|Ema|As asas funcionam como barbatanas.
NAT|0|Qual é o maior pinguim?|Imperador|Rei|Adélia|Africano|Pode passar de 1 metro de altura.
NAT|0|Que pinguins oferecem pedras ao par para fazer o ninho?|Pinguim-gentoo|Pinguim-imperador|Pinguim-azul|Pinguim-real|As pedras mantêm os ovos acima da água do degelo.
NAT|1|Que ave tem o bico com uma grande bolsa para apanhar peixe?|Pelicano|Cegonha|Garça|Flamingo|A bolsa escorre a água antes de o peixe ser engolido.
NAT|1|Que ave faz grandes ninhos em chaminés e postes em Portugal?|Cegonha-branca|Gaivota|Coruja|Melro|O mesmo ninho pode ser usado durante muitos anos.
NAT|0|Como comunicam as cegonhas, que quase não têm voz?|Batendo com o bico|Assobiando|Batendo as asas no chão|Mudando de cor|Chama-se a isso "gloterar".
NAT|1|Que ave tem um bico comprido e colorido e vive em florestas tropicais?|Tucano|Arara|Calau|Papagaio-cinzento|O bico é leve e ajuda a libertar calor.
NAT|1|Que ave é famosa por imitar a fala humana?|Papagaio|Pardal|Pombo|Cisne|O papagaio-cinzento-africano é dos melhores a imitar.
NAT|0|Que ave usa paus como ferramentas e reconhece caras humanas?|Corvo|Galinha|Pardal|Andorinha|Os corvos da Nova Caledónia fabricam ganchos.
NAT|1|Que ave bate no tronco das árvores com o bico?|Pica-pau|Gaio|Cuco|Chapim|A língua é tão comprida que se enrola à volta do crânio.
NAT|0|Que ave põe um dos maiores ovos em relação ao seu corpo?|Kiwi|Galinha|Cisne|Águia|O ovo pode pesar cerca de um quinto do corpo da fêmea.
NAT|1|Que ave consegue correr mais depressa em terra?|Avestruz|Galo|Perdiz|Ema|Chega a cerca de 70 km por hora.
NAT|0|Que ave da Nova Zelândia é um papagaio que não voa?|Kakapo|Kea|Takahe|Weka|É noturno e um dos papagaios mais pesados do mundo.
NAT|0|Que ave macho constrói um "jardim" de objetos para atrair a fêmea?|Ave-jardineira|Ave-do-paraíso|Pavão|Tecelão|Há espécies que preferem decorar com objetos azuis.
NAT|0|Que ave espeta presas em espinhos para as guardar?|Picanço|Melro|Rola|Pintassilgo|Por isso é chamado "ave carniceira".
NAT|1|Qual é a ave mais pequena do mundo?|Beija-flor-abelha|Carriça|Chapim|Pardal|Vive em Cuba e pesa cerca de 2 gramas.
NAT|0|O que dá aos ovos de algumas aves a cor azul?|Um pigmento da bílis|Cobre da água|Fruta azul|Algas|O pigmento chama-se biliverdina.
NAT|0|Que ave tem garras nas asas quando é cria e é chamada "ave fedorenta"?|Cigana (hoatzin)|Tucano|Avestruz|Abutre|Fermenta as folhas no papo, como uma vaca.
NAT|1|Que ave de rapina se alimenta sobretudo de animais mortos?|Abutre|Falcão|Coruja|Milhafre-real|O estômago muito ácido destrói muitas bactérias.
NAT|0|Que abutre come sobretudo ossos?|Quebra-ossos|Grifo|Abutre-do-egito|Condor|Deixa cair os ossos de grande altura para os partir.
NAT|1|Que réptil leva a casa às costas e pode viver mais de 100 anos?|Tartaruga-gigante|Iguana|Camaleão|Jiboia|A carapaça está ligada à coluna e às costelas.
NAT|0|O que define muitas vezes o sexo das crias de crocodilo?|A temperatura do ninho|A fase da Lua|A comida da mãe|A cor do ovo|O mesmo acontece em muitas tartarugas.
NAT|1|Que animal tem a mordida mais forte medida em animais vivos?|Crocodilo-de-água-salgada|Tubarão-martelo|Leão|Gorila|A força para abrir a boca, pelo contrário, é fraca.
NAT|0|Como deita fora o sal a iguana-marinha das Galápagos?|Espirra-o pelo nariz|Pela ponta da cauda|Pela pele|Pelas lágrimas azuis|É o único lagarto que procura alimento no mar.
NAT|1|O que faz uma cobra com a língua bífida?|Cheira o ambiente|Ouve|Morde|Vê no escuro|Leva partículas a um órgão no céu da boca.
NAT|0|Que cobra consegue "ver" o calor das presas?|Víbora de fosseta|Cobra-de-água|Jiboia-anã|Cobra-rateira|Tem fossetas sensíveis entre o olho e a narina.
NAT|0|Que lagarto consegue correr sobre a água por uns segundos?|Basilisco|Osga|Iguana|Camaleão|Chamam-lhe "lagarto de Jesus Cristo".
NAT|1|Que animal sobe paredes e vidros graças a pelos minúsculos nas patas?|Osga|Sapo|Salamandra|Tritão|Os pelos aderem por forças entre moléculas.
NAT|0|Que rã congela no inverno e volta a viver na primavera?|Rã-da-floresta|Rã-verde|Rã-arborícola|Rã-touro|A glicose protege as células do gelo.
NAT|1|Que rãs coloridas têm veneno na pele?|Rãs-das-setas|Rãs-comuns|Sapos-parteiros|Rãs-touro|Povos indígenas usavam o veneno em setas.
NAT|0|Em que anfíbio o macho carrega os ovos nas patas traseiras?|Sapo-parteiro|Rã-verde|Salamandra|Axolote|Vive também em Portugal.
NAT|1|Que peixe se incha como um balão para se defender?|Peixe-balão|Peixe-gato|Truta|Linguado|Muitas espécies têm um veneno muito forte.
NAT|1|Que peixe vive entre os tentáculos das anémonas?|Peixe-palhaço|Peixe-espada|Atum|Sardinha|Um muco protege-o das picadas.
NAT|0|Nos peixes-palhaço, o que acontece se a fêmea desaparece?|O maior macho vira fêmea|Ficam azuis|Perdem as barbatanas|Passam a voar|O maior macho do grupo muda de sexo.
NAT|1|Que peixe consegue dar choques elétricos fortes?|Poraquê (enguia-elétrica)|Bacalhau|Salmão|Carapau|Pode produzir mais de 600 volts.
NAT|1|Que peixe tem um "serrote" no focinho?|Peixe-serra|Peixe-lua|Peixe-voador|Peixe-agulha|Usa-o para detetar e atordoar presas.
NAT|1|Que enorme peixe ósseo parece uma cabeça com barbatanas?|Peixe-lua|Atum|Cherne|Pargo|Uma fêmea pode pôr centenas de milhões de ovos.
NAT|0|Que peixe cospe jatos de água para derrubar insetos?|Peixe-arqueiro|Peixe-gato|Piranha|Robalo|Corrige a distorção da luz ao passar da água para o ar.
NAT|0|Que peixe consegue viver anos enterrado na lama seca?|Peixe-pulmonado|Salmão|Dourada|Enguia-elétrica|Respira ar e envolve-se num casulo de muco.
NAT|0|Que peixe, dado como extinto há milhões de anos, foi achado em 1938?|Celacanto|Esturjão|Lampreia|Piranha|Foi pescado na África do Sul.
NAT|1|De onde volta o salmão para se reproduzir?|Do mar ao rio onde nasceu|Do rio ao lago|Da praia à floresta|Do gelo ao mar|Orienta-se em parte pelo cheiro do rio.
NAT|0|Onde se reproduzem, ao que se pensa, as enguias europeias?|No Mar dos Sargaços|No rio Tejo|No Mar Báltico|No Mar Vermelho|Fazem milhares de quilómetros até lá.
NAT|1|Que peixe plano tem os dois olhos do mesmo lado do corpo?|Linguado|Truta|Sardinha|Cavala|Nasce simétrico e um olho migra enquanto cresce.
NAT|1|Que animal marinho tem oito braços e passa por buracos minúsculos?|Polvo|Lula|Choco|Náutilo|Só o bico duro limita o tamanho do buraco.
NAT|1|Quantos braços tem em regra a estrela-do-mar mais comum?|Cinco|Três|Oito|Dez|Muitas conseguem regenerar um braço perdido.
NAT|0|Como come a estrela-do-mar um mexilhão?|Põe o estômago para fora|Parte-o com os dentes|Engole-o inteiro a nado|Fura-o com o nariz|Digere a presa dentro da própria concha.
NAT|1|O que são os corais?|Animais|Plantas|Pedras|Fungos|Vivem em colónias e muitos têm algas dentro.
NAT|1|Que animal troca de concha à medida que cresce?|Caranguejo-eremita|Lagosta|Caracol|Ostra|Usa conchas vazias de caracóis marinhos.
NAT|1|Que molusco fabrica pérolas?|Ostra|Lapa|Polvo|Lesma|Cobre com nácar um intruso que entrou na concha.
NAT|0|Que crustáceo dá murros tão rápidos que parte vidros de aquário?|Camarão-louva-a-deus|Lagostim|Percebe|Santola|Alguns vidros de aquário já cederam.
NAT|0|Que camarão faz um estalido com a pinça que atordoa presas?|Camarão-pistola|Gamba|Camarão-tigre|Camarão-da-costa|A bolha que se forma chega a produzir um clarão.
NAT|1|Como se chama o maior animal que já existiu, que se conheça?|Baleia-azul|Tiranossauro|Mamute|Megalodonte|Pode passar de 25 metros.
NAT|1|De que se alimenta sobretudo a baleia-azul?|Krill|Tubarões|Focas|Algas|Pode comer toneladas num só dia.
NAT|1|Que baleia é famosa pelas longas canções?|Baleia-jubarte|Orca|Cachalote|Beluga|As canções mudam e espalham-se entre grupos.
NAT|0|Que animal marinho é, na verdade, o maior dos golfinhos?|Orca|Beluga|Narval|Toninha|Cada grupo tem os seus "dialetos".
NAT|1|Que mamífero marinho tem grandes presas e bigodes rijos?|Morsa|Foca|Dugongo|Lontra|Usa as presas para se içar para o gelo.
NAT|0|Que animal se pensa ter inspirado lendas de sereias?|Manatim|Foca-monge|Narval|Raia|Os marinheiros confundiam-nos à distância.
NAT|1|Que inseto faz bolas de esterco e as rola?|Escaravelho|Grilo|Gafanhoto|Louva-a-deus|Alguns orientam-se pela Via Láctea.
NAT|1|Que inseto tem fêmeas que por vezes comem o macho?|Louva-a-deus|Joaninha|Libélula|Abelha|Consegue rodar a cabeça para vigiar as presas.
NAT|1|Porque picam só as fêmeas de mosquito?|Precisam de sangue para os ovos|Os machos não têm asas|Os machos dormem sempre|Para beber água|Os machos alimentam-se de néctar.
NAT|1|Que borboleta faz migrações enormes entre o Canadá e o México?|Borboleta-monarca|Borboleta-pavão|Borboleta-branca|Borboleta-caveira|A viagem completa leva várias gerações.
NAT|1|Que insetos constroem montes de terra mais altos que uma pessoa?|Térmitas|Vespas|Besouros|Traças|Os montes têm ventilação natural.
NAT|0|Que formigas cultivam fungos para comer?|Formigas-cortadeiras|Formigas-argentinas|Formigas-pretas|Formigas-de-fogo|Cortam folhas para alimentar o fungo.
NAT|1|Que inseto passa anos como larva na água e depois voa depressa?|Libélula|Mosca|Formiga|Abelha|É dos caçadores com mais êxito na captura de presas.
NAT|0|Que cigarras da América do Norte passam 17 anos debaixo da terra?|Cigarras periódicas|Grilos-toupeira|Cigarras-verdes|Gafanhotos|Depois saem aos milhões quase ao mesmo tempo.
NAT|1|Como produz o grilo o seu canto?|Esfregando as asas|Com a boca|Batendo as patas|Pelo nariz|Só os machos cantam, na maioria das espécies.
NAT|1|De que é feita a cera das colmeias?|É produzida pelas abelhas|Resina de pinheiro|Pólen seco|Lama|Sai de glândulas na barriga das obreiras.
NAT|1|Quantas pernas tem uma aranha?|Oito|Seis|Dez|Doze|Por isso não é um inseto.
NAT|0|Que aranhas costumam "voar" presas a fios de seda?|Aranhiços jovens|Tarântulas adultas|Viúvas-negras velhas|Opiliões|Chegam a atravessar grandes distâncias com o vento.
NAT|1|Quantas pernas tem, em regra, um bicho-de-conta?|14|6|8|100|É um crustáceo, parente dos caranguejos.
NAT|0|Onde se descobriu o primeiro milípede com mais de mil patas?|Austrália|Brasil|Madagáscar|Islândia|Vive no subsolo; até aí nenhum chegava às mil patas.
NAT|1|Os anéis no tronco de uma árvore servem para saber…|A idade|O peso|A altura|O tipo de solo|Anéis largos indicam bons anos de crescimento.
NAT|0|O que é um figo, na verdade?|Um conjunto de flores viradas|Uma raiz|Uma única semente|Um caule inchado|Há pequenas vespas que polinizam os figos por dentro.
NAT|0|A baunilha vem de que tipo de planta?|Uma orquídea|Uma palmeira|Um cato|Uma erva|Fora do México é muitas vezes polinizada à mão.
NAT|0|Que especiaria se obtém dos estigmas de uma flor?|Açafrão|Canela|Cravinho|Pimenta|São precisas milhares de flores para poucos gramas.
NAT|0|De que parte da árvore se obtém a canela?|Da casca|Da raiz|Da semente|Das folhas|Ao secar, a casca enrola-se em tubinhos.
NAT|1|Debaixo de que se formam os amendoins?|Da terra|Das folhas altas|Do tronco|Da água|São leguminosas, como o feijão.
NAT|1|Que planta tem folhas que se fecham quando lhe tocas?|Sensitiva (mimosa pudica)|Urtiga|Hera|Feto|O movimento deve-se à perda rápida de água em células.
NAT|1|Que planta tem pelos que picam e dão comichão?|Urtiga|Trevo|Malva|Alface|Os pelos partem-se e injetam um líquido irritante.
NAT|0|Que flor cheira a carne podre e aquece a si própria?|Jarro-titã|Lótus|Camélia|Glicínia|Atrai moscas e escaravelhos que a polinizam.
NAT|0|Que planta do deserto da Namíbia tem só duas folhas toda a vida?|Welwitschia|Saguaro|Agave|Aloé|Pode viver mais de mil anos.
NAT|1|Onde guarda o cato a água?|No caule|Nos espinhos|Nas flores|No fruto seco|Os espinhos são folhas modificadas.
NAT|0|Que é, na verdade, um líquen?|Fungo e alga em parceria|Um musgo seco|Uma planta jovem|Um mineral vivo|Cresce até em rochas nuas.
NAT|0|Que árvore forma nos EUA um bosque gigante que é um só organismo?|Choupo-tremedor|Pinheiro-manso|Carvalho|Eucalipto|O bosque chama-se Pando: os troncos partilham as raízes.
NAT|1|Que árvore do montado alentejano é famosa pelas bolotas doces?|Azinheira|Plátano|Salgueiro|Cipreste|As bolotas alimentam o porco-preto.
NAT|0|Que rocha flutua na água?|Pedra-pomes|Granito|Basalto|Mármore|Está cheia de bolhas de gás do vulcão.
NAT|1|Que animal tem uma cara que parece estar sempre a sorrir e vive nas árvores?|Preguiça-de-garganta-castanha|Capivara|Anta|Tamanduá|A "máscara" escura nos olhos ajuda ao ar sorridente.
NAT|1|Que animal come formigas com uma língua muito comprida e não tem dentes?|Papa-formigas-gigante|Capivara|Javali|Lontra|Pode comer milhares de formigas num só dia.
NAT|1|Que animal da América do Sul e Central tem um focinho em pequena tromba?|Anta (tapir)|Capivara|Lama|Pecari|As crias nascem com riscas e pintas para se esconderem.
NAT|1|Que animal dos Andes cospe quando está zangado?|Lama|Cabra|Veado|Porco|Cospe sobretudo para outros lamas.
NAT|0|Que animal da Austrália tem a fama de mau feitio e uma mandíbula potente?|Diabo-da-tasmânia|Coala|Canguru|Vombate|Hoje só vive em liberdade sobretudo na Tasmânia.
NAT|1|Que animal se levanta nas patas de trás a vigiar em grupo?|Suricata|Coelho|Texugo|Toupeira|Enquanto uns comem, um fica de sentinela.
NAT|0|Que tatu gigante tem uma garra enorme para escavar?|Tatu-canastra|Coala|Lontra|Raposa|A garra do meio pode ter perto de 20 cm.
NAT|1|Que primata de cauda às riscas faz "guerras de cheiros"?|Lémure-de-cauda-anelada|Gorila|Orangotango|Babuíno|Esfrega a cauda em glândulas e agita-a para o rival.
NAT|1|Que grande primata ruivo vive nas árvores de Bornéu e Samatra?|Orangotango|Gorila|Chimpanzé|Gibão|O nome quer dizer "pessoa da floresta" em malaio.
NAT|0|Que ave constrói ninhos comunitários enormes em África, com muitos casais?|Tecelão-sociável|Cuco|Melro|Cisne|Alguns ninhos duram muitas décadas.
NAT|1|Que ave marinha do Atlântico tem um bico colorido como o de um palhaço?|Papagaio-do-mar|Gaivota|Corvo-marinho|Albatroz|Leva vários peixes atravessados no bico de uma vez.
CIE|1|Qual é o planeta mais próximo do Sol?|Mercúrio|Vénus|Terra|Marte|Apesar disso, não é o mais quente.
CIE|1|Qual é o maior planeta do Sistema Solar?|Júpiter|Saturno|Neptuno|Terra|Cabiam lá mais de mil Terras.
CIE|0|Como se chama a grande tempestade de Júpiter?|Grande Mancha Vermelha|Olho Negro|Furacão Galileu|Mar da Tranquilidade|Observa-se há séculos e é maior do que a Terra.
CIE|0|Onde fica o desfiladeiro Valles Marineris?|Marte|Vénus|Lua|Mercúrio|Tem cerca de 4000 km de comprimento.
CIE|1|Porque é que Marte é avermelhado?|Óxido de ferro no solo|Lava quente|Plantas vermelhas|Luz do Sol vermelha|É, basicamente, ferrugem.
CIE|0|Qual é o planeta menos denso?|Saturno|Júpiter|Úrano|Marte|A sua densidade média é inferior à da água.
CIE|0|Que planeta foi descoberto primeiro por cálculos?|Neptuno|Úrano|Saturno|Marte|Foi observado em 1846 onde os cálculos indicavam.
CIE|1|Como se chama o "cinto" entre Marte e Júpiter?|Cintura de asteroides|Cintura de Kuiper|Anel de Saturno|Nuvem de Oort|O maior corpo lá é o planeta-anão Ceres.
CIE|0|De que é feita sobretudo a cauda de um cometa?|Gás e poeira|Lava|Metal líquido|Fumo de fogo|A cauda aponta sempre para longe do Sol.
CIE|0|Que gás domina a atmosfera de Vénus?|Dióxido de carbono|Oxigénio|Azoto|Hidrogénio|Causa um efeito de estufa extremo.
CIE|1|Como se chama uma explosão de uma estrela gigante no fim da vida?|Supernova|Nebulosa|Aurora|Eclipse|O ouro forma-se em fenómenos cósmicos violentos.
CIE|0|O que há no centro da Via Láctea?|Um buraco negro gigante|Um segundo Sol|Um planeta enorme|Um cometa parado|Chama-se Sagitário A*.
CIE|1|Qual é a galáxia grande mais próxima da nossa?|Andrómeda|Sombreiro|Redemoinho|Charuto|Vê-se a olho nu em noites muito escuras.
CIE|1|Como se chama a luz colorida no céu perto dos polos?|Aurora|Arco-íris|Halo|Relâmpago|É causada por partículas vindas do Sol.
CIE|0|Que forma têm as órbitas dos planetas, segundo Kepler?|Elipses|Círculos perfeitos|Quadrados|Espirais|O Sol fica num dos focos.
CIE|1|Que animal foi o primeiro a orbitar a Terra?|Uma cadela, Laika|Um macaco|Um gato|Um rato|Voou em 1957 no Sputnik 2.
CIE|1|Quem foi o primeiro ser humano a pisar a Lua?|Neil Armstrong|Buzz Aldrin|Yuri Gagarin|John Glenn|Foi em julho de 1969.
CIE|0|Que sonda lançada em 1977 já saiu para o espaço interestelar?|Voyager 1|Juno|Cassini|Rosetta|Leva um disco dourado com sons da Terra.
CIE|0|Que sonda pousou um robô num cometa, em 2014?|Rosetta|Voyager|Galileo|New Horizons|O pequeno módulo chamava-se Philae.
CIE|1|Porque flutuam os astronautas na estação espacial?|Estão sempre em queda livre|Não há lá gravidade nenhuma|Os ímanes repelem-nos|O ar de lá é mais leve|A gravidade ainda é forte a essa altitude.
CIE|0|Onde seria mais pesada uma mochila?|Em Júpiter|Na Lua|Em Marte|Em Mercúrio|A gravidade lá é cerca de 2,5 vezes a da Terra.
CIE|1|Na Lua, em comparação com a Terra, pesarias…|Cerca de um sexto|O dobro|O mesmo|Metade|A massa é a mesma, o peso muda.
CIE|1|Que força nos mantém presos ao chão?|Gravidade|Magnetismo|Atrito|Pressão|A mesma força mantém a Lua em órbita.
CIE|1|Sem ar, o que cai primeiro: uma pena ou um martelo?|Caem ao mesmo tempo|O martelo|A pena|Nenhum cai|O astronauta David Scott mostrou-o na Lua.
CIE|0|Que cientista mostrou com prisma que a luz branca tem várias cores?|Isaac Newton|Galileu|Kepler|Hooke|O prisma separa as cores porque desviam de forma diferente.
CIE|1|Quantas cores se costuma dizer que tem o arco-íris?|7|3|10|12|Newton escolheu sete, por analogia com as notas musicais.
CIE|1|Que mistura de luzes dá branco?|Vermelho, verde e azul|Amarelo e preto|Castanho e rosa|Verde e roxo|É assim que funcionam os ecrãs.
CIE|1|Porque vemos o relâmpago antes de ouvir o trovão?|A luz é muito mais rápida|O trovão nasce depois|Os olhos são maiores|O som sobe primeiro|Cada 3 segundos valem cerca de 1 km de distância.
CIE|0|O som viaja mais depressa em…|Aço|Ar|Vácuo|Vapor|Nos sólidos as partículas estão mais juntas.
CIE|0|Como se chama a mudança de tom de uma sirene que passa?|Efeito Doppler|Eco|Ressonância|Refração|Também serve para medir o movimento das galáxias.
CIE|1|A repetição de um som que bate numa parede chama-se…|Eco|Ruído|Vibração|Timbre|Os morcegos usam ecos para se orientar.
CIE|0|Que unidade mede a intensidade do som?|Decibel|Hertz|Watt|Volt|A escala é logarítmica.
CIE|0|Que unidade mede a frequência?|Hertz|Pascal|Joule|Ohm|Homenageia o físico Heinrich Hertz.
CIE|1|A que temperatura a água ferve ao nível do mar?|100 °C|50 °C|90 °C|200 °C|No alto de uma montanha ferve a menos.
CIE|0|A que temperatura a água é mais densa?|Cerca de 4 °C|0 °C|100 °C|-10 °C|Por isso os lagos congelam de cima para baixo.
CIE|1|Como se chama a passagem de líquido a gás?|Evaporação|Condensação|Fusão|Solidificação|O suor arrefece o corpo ao evaporar.
CIE|0|Como se chama a passagem direta de sólido a gás?|Sublimação|Fusão|Condensação|Decantação|O "gelo seco" faz isso.
CIE|0|De que é feito o gelo seco?|Dióxido de carbono|Água pura|Azoto|Sal|Fica a cerca de -78 °C.
CIE|0|Como se chama o quarto estado da matéria, presente no Sol?|Plasma|Gel|Cristal|Vapor|Os relâmpagos também são plasma.
CIE|1|Porque é que o óleo fica por cima da água?|É menos denso|É mais quente|É mais pesado|É ácido|E não se mistura por as moléculas serem diferentes.
CIE|1|Que metal é atraído por um íman?|Ferro|Alumínio|Cobre|Ouro|O níquel e o cobalto também são atraídos.
CIE|1|O que acontece a polos iguais de dois ímanes?|Repelem-se|Colam-se|Derretem|Desaparecem|Polos opostos atraem-se.
CIE|0|O que funciona como um íman gigante e orienta as bússolas?|A própria Terra|A Lua|O oceano|A atmosfera|O campo nasce do ferro líquido no núcleo.
CIE|0|O que conduz melhor a eletricidade à temperatura ambiente?|Prata|Ouro|Ferro|Grafite|O cobre é mais usado por ser mais barato.
CIE|1|Que material é um bom isolante elétrico?|Borracha|Cobre|Alumínio|Água salgada|Por isso os fios são revestidos de plástico.
CIE|1|Como se chama o dispositivo que protege a casa em curto-circuito?|Disjuntor|Transformador|Gerador|Interruptor|Corta a corrente quando é excessiva.
CIE|0|O que acontece a um balão esfregado no cabelo?|Ganha carga estática|Fica quente a ferver|Fica magnético|Perde o ar|Por isso pode colar-se à parede.
CIE|0|Porque não se apanha choque dentro de um carro atingido por um raio?|A carroçaria desvia a corrente|Os pneus são de borracha|O vidro é isolante|O motor absorve|Chama-se gaiola de Faraday.
CIE|0|Quem inventou o para-raios?|Benjamin Franklin|Thomas Edison|Nikola Tesla|Alessandro Volta|Também inventou as lentes bifocais.
CIE|0|Quem criou a primeira pilha elétrica, em 1800?|Alessandro Volta|Ampère|Faraday|Ohm|A unidade volt tem o seu nome.
CIE|1|Quem criou o processo de aquecer o leite para matar micróbios?|Louis Pasteur|Fleming|Jenner|Lister|Chama-se pasteurização.
CIE|1|Quem descobriu o polónio e o rádio com Pierre Curie?|Marie Curie|Ada Lovelace|Lise Meitner|Rosalind Franklin|Foi a primeira pessoa a ganhar dois Nobel.
CIE|0|Quem organizou a primeira tabela periódica de sucesso?|Mendeleiev|Lavoisier|Dalton|Bohr|Deixou espaços para elementos por descobrir.
CIE|1|Qual é a fórmula química da água?|H2O|CO2|O2|NaCl|Duas partes de hidrogénio e uma de oxigénio.
CIE|1|Que gás as plantas libertam na fotossíntese?|Oxigénio|Azoto|Hélio|Metano|Grande parte do oxigénio vem de algas e plâncton.
CIE|0|Que elemento tem o símbolo K?|Potássio|Cálcio|Crómio|Criptónio|Vem de "kalium", em latim.
CIE|0|Que elemento tem o símbolo Ag?|Prata|Ouro|Alumínio|Árgon|Vem de "argentum", em latim.
CIE|0|Que elemento deu o nome ao país Argentina?|Prata|Ouro|Cobre|Estanho|Os exploradores esperavam encontrar muita prata.
CIE|0|Que metal é o mais abundante na crosta terrestre?|Alumínio|Ferro|Cobre|Ouro|Já foi mais valioso do que o ouro.
CIE|0|Que liga metálica é feita de cobre e estanho?|Bronze|Latão|Aço|Solda|O latão é cobre com zinco.
CIE|1|De que é feito sobretudo o vidro comum?|Areia (sílica)|Sal|Argila|Calcário puro|Junta-se soda e cal para baixar a temperatura de fusão.
CIE|0|O que faz o fermento para a massa crescer?|Liberta dióxido de carbono|Liberta oxigénio|Congela a massa|Produz sal|O fermento de padeiro é um fungo.
CIE|0|Porque choramos ao cortar cebola?|Liberta um gás irritante|Tem sal nos gomos|É picante ao toque|Liberta pó|A cebola fria e a faca afiada ajudam.
CIE|1|Que substância dá o picante às malaguetas?|Capsaicina|Cafeína|Mentol|Clorofila|As aves não a sentem.
CIE|0|Porque fica a maçã cortada castanha?|Reage com o oxigénio|Seca com o sol|Perde o açúcar|Ganha bolor logo|Sumo de limão atrasa a reação.
CIE|1|Que vitamina a pele produz com o sol?|Vitamina D|Vitamina C|Vitamina K|Vitamina B12|Ajuda a absorver o cálcio.
CIE|0|Que vitamina é importante para o sangue coagular?|Vitamina K|Vitamina A|Vitamina E|Vitamina B1|O nome vem do alemão "Koagulation".
CIE|1|Que mineral é essencial para ossos e dentes?|Cálcio|Sódio|Iodo|Cloro|O leite e os vegetais verdes têm cálcio.
CIE|0|Que mineral faz falta para a tiroide funcionar?|Iodo|Zinco|Cobre|Flúor|Por isso há sal iodado.
CIE|1|Quantas vezes, em regra, nos nascem dentes na vida?|Duas|Uma|Três|Quatro|Primeiro os de leite, depois os definitivos.
CIE|1|Onde começa a digestão?|Na boca|No estômago|No intestino|No fígado|A saliva começa a partir o amido.
CIE|0|Que ácido há no estômago?|Ácido clorídrico|Ácido sulfúrico|Ácido cítrico|Ácido lático|Um muco protege a parede do estômago.
CIE|0|Onde se absorve a maioria dos nutrientes?|Intestino delgado|Estômago|Intestino grosso|Esófago|Tem pregas e vilosidades que aumentam a área.
CIE|1|Que órgãos fazem as trocas de oxigénio com o sangue?|Pulmões|Rins|Fígado|Baço|Têm centenas de milhões de alvéolos.
CIE|0|Que músculo principal nos faz respirar?|Diafragma|Bíceps|Abdominal|Trapézio|Quando se contrai, os pulmões enchem-se.
CIE|0|O que causa os soluços?|Contrações do diafragma|Ar nos ouvidos|O coração a saltar|O fígado cheio|O som vem do fecho súbito das cordas vocais.
CIE|0|O que provoca a "pele de galinha"?|Músculos que erguem os pelos|Sangue a ferver|Nervos partidos|Gordura a mexer|É um resto de quando os antepassados tinham mais pelo.
CIE|1|O que controla os batimentos e o corpo, dentro do crânio?|Cérebro|Pulmão|Fígado|Rim|Pesa cerca de 1,3 a 1,4 kg no adulto.
CIE|0|Que parte do cérebro coordena o equilíbrio e os movimentos?|Cerebelo|Hipófise|Córtex visual|Hipocampo|O nome significa "pequeno cérebro".
CIE|0|Que parte do cérebro é essencial para formar memórias novas?|Hipocampo|Cerebelo|Tálamo|Bulbo|O nome vem da forma de cavalo-marinho.
CIE|1|Onde fica o osso fémur?|Na coxa|No braço|Na cabeça|Nas costas|É o osso mais comprido do corpo.
CIE|0|Qual é o único osso móvel do crânio?|Mandíbula|Frontal|Occipital|Parietal|É usada para mastigar e falar.
CIE|0|Quantos ossos tem, aproximadamente, um bebé ao nascer?|Cerca de 270 a 300|206|100|500|Vários vão-se fundindo com o crescimento.
CIE|1|Como se chama o osso arredondado do joelho?|Rótula|Cotovelo|Clavícula|Omoplata|Os bebés têm-na em cartilagem.
CIE|1|Onde ficam os ossos mais pequenos do corpo?|No ouvido|No nariz|No dedo mínimo|No pé|São o martelo, a bigorna e o estribo.
CIE|0|Que músculo é considerado o maior do corpo?|Glúteo máximo|Bíceps|Gémeo|Peitoral|Ajuda-nos a andar de pé.
CIE|1|De que cor é o sangue rico em oxigénio?|Vermelho-vivo|Azul|Verde|Roxo|A cor vem do ferro na hemoglobina.
CIE|1|Que células do sangue defendem o corpo de infeções?|Glóbulos brancos|Glóbulos vermelhos|Plaquetas|Neurónios|Há vários tipos com funções diferentes.
CIE|1|O que ajuda o sangue a formar crostas?|Plaquetas|Glóbulos brancos|Plasma puro|Neurónios|Juntam-se no local do corte.
CIE|0|Que tipo de sangue é chamado "dador universal"?|O negativo|AB positivo|A positivo|B negativo|Vale para os glóbulos vermelhos em urgências.
CIE|0|O que dá a cor à pele e ao cabelo?|Melanina|Queratina|Colagénio|Hemoglobina|Protege também dos raios ultravioleta.
CIE|0|O que dá forma e resistência ao cabelo e unhas?|Queratina|Insulina|Amido|Celulose|É uma proteína.
CIE|0|Que parte do olho dá a cor aos olhos?|Íris|Retina|Cristalino|Córnea|O centro escuro é a pupila.
CIE|0|O que fazem as pupilas com muita luz?|Encolhem|Alargam|Mudam de cor|Fecham o olho|No escuro dilatam-se.
CIE|0|Que células da retina permitem ver cores?|Cones|Bastonetes|Neurónios motores|Plaquetas|Os bastonetes servem para ver com pouca luz.
CIE|1|Que hormona se liberta num susto?|Adrenalina|Insulina|Melatonina|Estrogénio|Acelera o coração e prepara para fugir.
CIE|0|Como se chama a molécula que forma a parede das plantas?|Celulose|Quitina|Colagénio|Queratina|O nosso corpo não a consegue digerir.
CIE|0|De que é feito o esqueleto externo dos insetos?|Quitina|Osso|Calcário|Queratina|Também está nas paredes dos fungos.
CIE|0|Que parte da célula é chamada a "central de energia"?|Mitocôndria|Núcleo|Ribossoma|Membrana|Tem o seu próprio ADN.
CIE|1|Onde está guardado o ADN principal de uma célula?|No núcleo|Na parede|No citoplasma|Na membrana|Os glóbulos vermelhos maduros não têm núcleo.
CIE|0|Que microrganismo é muito menor que uma bactéria e precisa de células?|Vírus|Fungo|Protozoário|Alga|Os antibióticos não atuam sobre vírus.
CIE|0|Que ciência estuda os fungos?|Micologia|Botânica|Entomologia|Ictiologia|Os fungos são mais próximos dos animais do que das plantas.
CIE|0|Que ciência estuda os insetos?|Entomologia|Ornitologia|Micologia|Geologia|Há cerca de um milhão de espécies de insetos descritas.
CIE|1|Que cientista estuda as rochas e a Terra?|Geólogo|Astrónomo|Biólogo|Químico|Lê a história do planeta nas camadas.
CIE|1|Como se chama a rocha derretida que sai de um vulcão?|Lava|Magma frio|Basalto líquido frio|Cinza|Debaixo da terra chama-se magma.
CIE|0|Que rochas se formam por acumulação de sedimentos?|Sedimentares|Magmáticas|Metamórficas|Vulcânicas|É nelas que se encontram a maioria dos fósseis.
CIE|0|Como se chama o supercontinente de há cerca de 300 milhões de anos?|Pangeia|Atlântida|Lemúria|Eurásia|Partiu-se e deu origem aos continentes atuais.
CIE|0|Quem propôs a deriva dos continentes?|Alfred Wegener|Darwin|Lyell|Hutton|Demorou décadas a ser aceite.
CIE|1|Qual é a camada mais exterior da Terra?|Crosta|Manto|Núcleo externo|Núcleo interno|É muito fina comparada com o resto.
CIE|0|Que camada da Terra é sólida, apesar de muito quente?|Núcleo interno|Núcleo externo|Oceano|Atmosfera|A enorme pressão mantém o ferro sólido.
CIE|1|Como se chama o instrumento que regista sismos?|Sismógrafo|Barómetro|Higrómetro|Altímetro|Na China antiga já havia um detetor de sismos.
CIE|0|Que aparelho mede a pressão atmosférica?|Barómetro|Higrómetro|Anemómetro|Pluviómetro|Pressão a descer costuma anunciar mau tempo.
CIE|1|Que aparelho mede a quantidade de chuva?|Pluviómetro|Termómetro|Barómetro|Bússola|Mede-se em milímetros.
CIE|0|Que aparelho mede a humidade do ar?|Higrómetro|Voltímetro|Dinamómetro|Calorímetro|Alguns antigos usavam cabelo humano.
CIE|0|Que aparelho usamos para ver células?|Microscópio|Periscópio|Telescópio|Caleidoscópio|Robert Hooke deu o nome "célula" em 1665.
CIE|1|Como se chama a fase em que a Lua aparece toda iluminada?|Lua cheia|Lua nova|Quarto crescente|Quarto minguante|O ciclo completo das fases dura cerca de 29,5 dias.
CIE|0|O que provoca as fases da Lua?|O ângulo com que a vemos iluminada|A sombra da Terra|As nuvens|A Lua apagar-se|A sombra da Terra na Lua é o eclipse lunar.
CIE|0|De que cor costuma ficar a Lua num eclipse lunar total?|Avermelhada|Verde|Azul|Invisível|A atmosfera da Terra desvia luz vermelha até ela.
CIE|1|Como se chama o desenho de estrelas que imaginamos no céu?|Constelação|Galáxia|Nebulosa|Cometa|As estrelas de uma constelação podem estar muito longe entre si.
ART|1|Quem escreveu "As Aventuras de Pinóquio"?|Carlo Collodi|Hans Christian Andersen|Gianni Rodari|Charles Perrault|A história saiu primeiro aos episódios num jornal para crianças.
ART|1|Que três cores são as primárias na pintura tradicional?|Vermelho, amarelo e azul|Verde, laranja e roxo|Preto, branco e cinzento|Rosa, verde e castanho|Ao misturá-las aos pares nascem o laranja, o verde e o roxo.
ART|1|Que cor se obtém misturando azul com amarelo?|Verde|Roxo|Laranja|Castanho|Na luz é diferente: as cores somam-se de outra forma.
ART|1|No "Capuchinho Vermelho", quem se faz passar pela avó?|O lobo|A raposa|O urso|O caçador|A versão de Perrault acaba mal: não há caçador que a salve.
ART|1|Que personagem perde um sapatinho à meia-noite?|Cinderela|Bela Adormecida|Branca de Neve|Rapunzel|Na versão de Perrault o sapato é de vidro.
ART|1|Em "Os Três Porquinhos", de que é a casa que resiste ao lobo?|Tijolos|Palha|Madeira|Pedra solta|As outras duas, de palha e de paus, vão pelos ares.
ART|1|Que personagem de um conto de Andersen é feito de chumbo e só tem uma perna?|O soldadinho|O alfaiate|O pastor|O palhaço|Apaixona-se por uma bailarina de papel.
ART|1|Que criatura de Andersen troca a voz por um par de pernas?|A Sereiazinha|A Rainha da Neve|A Polegarzinha|A Menina dos Fósforos|Em Copenhaga há uma estátua dela sentada numa rocha.
ART|1|Que objeto esfrega Aladino para chamar o génio?|Uma lâmpada|Um espelho|Um tapete|Uma garrafa|O conto foi acrescentado às "Mil e Uma Noites" por um tradutor francês.
ART|1|Que contadora de histórias salva a vida nas "Mil e Uma Noites"?|Xerazade|Jasmim|Cleópatra|Fátima|Deixava cada história a meio para o rei querer ouvir o resto.
ART|0|Que ave representa a paz num famoso desenho de Picasso?|Pomba|Andorinha|Cisne|Cegonha|Picasso deu à filha o nome de Paloma, "pomba" em espanhol.
ART|0|Como se chama a pintura feita sobre reboco ainda húmido?|Fresco|Aguarela|Têmpera|Guache|A cor fica presa na parede à medida que a cal seca.
ART|0|De que material é o "David" de Miguel Ângelo?|Mármore|Bronze|Madeira|Granito|O bloco já tinha sido começado e abandonado por outros escultores.
ART|0|Em que cidade está o "David" de Miguel Ângelo?|Florença|Roma|Veneza|Milão|O original está na Galeria da Academia; na praça há uma cópia.
ART|0|Que pintor espanhol pintou "Guernica"?|Picasso|Miró|Dalí|Goya|O quadro, a preto e branco, mede quase 8 metros de largura.
ART|0|Quem pintou o quadro "A Ronda da Noite"?|Rembrandt|Rubens|Vermeer|Van Dyck|O nome engana: a sujidade do verniz é que o fazia parecer noturno.
ART|0|Que pintor austríaco fez "O Beijo", coberto de folha de ouro?|Gustav Klimt|Egon Schiele|Oskar Kokoschka|Alfons Mucha|O pai de Klimt era ourives gravador.
ART|0|Que pintor francês pintou dezenas de quadros de nenúfares?|Claude Monet|Renoir|Cézanne|Manet|Os nenúfares eram do lago do seu jardim, em Giverny.
ART|0|Que pintor francês ficou famoso pelas bailarinas?|Edgar Degas|Paul Gauguin|Georges Seurat|Henri Matisse|Degas fez também esculturas de bailarinas.
ART|0|Que pintor francês viveu e pintou no Taiti?|Paul Gauguin|Paul Cézanne|Camille Pissarro|Claude Monet|Antes de ser pintor trabalhou como corretor da bolsa.
ART|0|Como se chama a técnica de pintar com pequenos pontos de cor?|Pontilhismo|Cubismo|Colagem|Grafismo|O olho do observador mistura os pontos à distância.
ART|0|Que artista americano pintou latas de sopa Campbell?|Andy Warhol|Jackson Pollock|Roy Lichtenstein|Keith Haring|Fez uma tela para cada uma das 32 variedades da altura.
ART|0|Que pintor belga pintou um cachimbo com a frase "Isto não é um cachimbo"?|René Magritte|Paul Delvaux|James Ensor|Marcel Duchamp|E tem razão: é apenas a imagem de um cachimbo.
ART|0|Que pintor pingava e atirava tinta sobre telas estendidas no chão?|Jackson Pollock|Mark Rothko|Piet Mondrian|Joan Miró|A técnica chama-se "dripping".
ART|0|Que pintor holandês usava grelhas pretas com vermelho, azul e amarelo?|Piet Mondrian|Vincent van Gogh|Frans Hals|M. C. Escher|Os seus quadros inspiraram vestidos de Yves Saint Laurent.
ART|0|Que artista holandês desenhou escadas impossíveis?|M. C. Escher|Piet Mondrian|Hieronymus Bosch|Jan Steen|Os matemáticos adoram as suas figuras.
ART|0|De quem são "As Tentações de Santo Antão" do Museu de Arte Antiga?|Hieronymus Bosch|Albrecht Dürer|Nuno Gonçalves|Grão Vasco|O tríptico está cheio de criaturas fantásticas.
ART|0|A quem são atribuídos os "Painéis de São Vicente"?|Nuno Gonçalves|Grão Vasco|Josefa de Óbidos|Domingos Sequeira|Mostram dezenas de figuras da sociedade portuguesa do século XV.
ART|0|Que pintora portuguesa do século XVII ficou célebre pelas naturezas-mortas?|Josefa de Óbidos|Paula Rego|Aurélia de Sousa|Vieira da Silva|Nasceu em Sevilha, filha de pai português.
ART|0|Que pintor fez um famoso retrato de Fernando Pessoa sentado a uma mesa?|Almada Negreiros|Amadeo de Souza-Cardoso|Columbano|José Malhoa|Na mesa está também a revista "Orpheu".
ART|0|Quem pintou o célebre quadro "O Fado"?|José Malhoa|Columbano|Silva Porto|Júlio Pomar|O pintor usou modelos reais do bairro da Mouraria.
ART|1|Que artista português ficou famoso pelo Zé Povinho?|Rafael Bordalo Pinheiro|Almada Negreiros|Stuart Carvalhais|José Malhoa|Bordalo fez também loiça em forma de couves nas Caldas da Rainha.
ART|0|Quem escreveu "Viagens na Minha Terra"?|Almeida Garrett|Alexandre Herculano|Júlio Dinis|Ramalho Ortigão|A viagem vai de Lisboa a Santarém, cheia de desvios na conversa.
ART|0|Quem escreveu "As Pupilas do Senhor Reitor"?|Júlio Dinis|Camilo Castelo Branco|Eça de Queirós|Aquilino Ribeiro|Júlio Dinis era médico e usava um pseudónimo.
ART|1|Que coleção de aventuras juvenis têm Ana Maria Magalhães e Isabel Alçada?|Uma Aventura|O Clube das Chaves|Os Cinco|Triângulo Jota|Os protagonistas incluem as gémeas Teresa e Luísa.
ART|1|Que escritora inglesa criou a coleção "Os Cinco"?|Enid Blyton|Agatha Christie|Roald Dahl|Beatrix Potter|O quinto elemento é o cão Tim.
ART|1|Quem escreveu "Charlie e a Fábrica de Chocolate"?|Roald Dahl|J. K. Rowling|C. S. Lewis|Michael Ende|Em criança, Dahl provava chocolates em teste para uma fábrica.
ART|1|Quem criou o coelhinho Peter Rabbit?|Beatrix Potter|Enid Blyton|A. A. Milne|Lewis Carroll|Beatrix Potter também estudava cogumelos.
ART|1|Que urso adora mel e vive no Bosque dos Cem Acres?|Winnie-the-Pooh|Paddington|Baloo|Yogi|Foi inspirado no peluche do filho do autor.
ART|1|De que país vem o urso Paddington quando chega a Londres?|Peru|Canadá|Austrália|Índia|Traz uma etiqueta a pedir que tomem conta dele.
ART|1|Que banda desenhada tem um gaulês pequeno e o seu amigo Obélix?|Astérix|Tintim|Lucky Luke|Spirou|Obélix caiu no caldeirão da poção quando era bebé.
ART|1|Como se chama o cão de Tintim?|Milu|Idéfix|Rantanplan|Snoopy|É um fox terrier branco.
ART|1|Como se chama a menina argentina de banda desenhada que odeia sopa?|Mafalda|Mónica|Luluzinha|Pipi|Foi criada pelo desenhador Quino.
ART|1|Que cão de banda desenhada dorme em cima da casota?|Snoopy|Pluto|Milu|Ideiafix|O dono chama-se Charlie Brown.
ART|1|Que gato de banda desenhada adora lasanha?|Garfield|Félix|Tom|Silvestre|E detesta segundas-feiras.
ART|1|Que menina sueca ruiva, de tranças, é tão forte que levanta um cavalo?|Pipi das Meias Altas|Heidi|Ana dos Cabelos Ruivos|Matilda|Foi criada por Astrid Lindgren.
ART|0|Que escritora criou o detetive belga Hercule Poirot?|Agatha Christie|P. D. James|Patricia Highsmith|Daphne du Maurier|Christie trabalhou numa farmácia, onde aprendeu sobre venenos.
ART|0|Quem escreveu "O Conde de Monte Cristo"?|Alexandre Dumas|Victor Hugo|Balzac|Stendhal|Dumas escreveu também "Os Três Mosqueteiros".
ART|1|Como se chama o quarto companheiro dos "Três Mosqueteiros"?|D'Artagnan|Athos|Porthos|Aramis|O lema é "Um por todos e todos por um".
ART|0|Quem escreveu "Drácula"?|Bram Stoker|Edgar Allan Poe|Mary Shelley|H. P. Lovecraft|Stoker era irlandês e nunca visitou a Transilvânia.
ART|0|Que escritor colombiano escreveu "Cem Anos de Solidão"?|Gabriel García Márquez|Mario Vargas Llosa|Jorge Luis Borges|Pablo Neruda|A história passa-se na aldeia imaginária de Macondo.
ART|0|Que escritor brasileiro escreveu "Capitães da Areia"?|Jorge Amado|Machado de Assis|Érico Veríssimo|Graciliano Ramos|O livro chegou a ser queimado em praça pública em 1937.
ART|0|Que escritor imaginou os anões e hobbits de "O Senhor dos Anéis"?|J. R. R. Tolkien|C. S. Lewis|George R. R. Martin|Terry Pratchett|Tolkien era professor e inventava línguas por gosto.
ART|1|Como se chama o leão das "Crónicas de Nárnia"?|Aslan|Simba|Alex|Leo|Entra-se em Nárnia através de um guarda-roupa.
ART|1|Que arte japonesa cultiva árvores em miniatura?|Bonsai|Ikebana|Origami|Sumô|Ikebana é outra arte japonesa: a dos arranjos de flores.
ART|0|Que dança clássica usa sapatilhas de pontas?|Ballet|Flamenco|Valsa|Tango|Os termos do ballet continuam a ser em francês.
ECR|1|Como se chama o cowboy de brinquedo de "Toy Story"?|Woody|Buzz|Andy|Rex|O dono escreve o nome "Andy" na sola da bota dele.
ECR|1|Que ratinho quer ser cozinheiro em "Ratatui"?|Remy|Jerry|Fievel|Stuart|A história passa-se em Paris.
ECR|1|Em "Up – Altamente", o que faz a casa voar?|Balões|Foguetes|Pássaros|Uma ventoinha|O velhote Carl quer chegar à América do Sul.
ECR|1|Como se chama a menina ruiva arqueira de "Brave – Indomável"?|Merida|Elsa|Mulan|Vaiana|A história passa-se na Escócia.
ECR|1|Como se chama o monstro azul e peludo de "Monstros e Companhia"?|Sulley|Mike|Randall|Boo|Mike é o pequeno verde de um só olho.
ECR|1|Em "Divertida-Mente", qual é a cor da Tristeza?|Azul|Vermelho|Verde|Amarelo|A Alegria é amarela e a Raiva é vermelha.
ECR|1|Que elefante de circo voa com as orelhas?|Dumbo|Babar|Horton|Tantor|O ratinho Timóteo é o seu grande amigo.
ECR|1|Como se chama o urso que canta em "O Livro da Selva"?|Balu|Baguera|Kaa|Shere Khan|Baguera é a pantera e Kaa a serpente.
ECR|1|Que animal é o Bambi?|Um veado|Um cavalo|Um coelho|Um cabrito|O amigo Tambor é um coelho.
ECR|1|Em "Vaiana", que semideus se junta à heroína na viagem pelo mar?|Maui|Hércules|Tritão|Kristoff|Maui é uma figura das lendas da Polinésia.
ECR|1|Como se chama o macaco de Aladdin?|Abu|Rajah|Iago|Timon|Iago é o papagaio de Jafar.
ECR|1|Que calçado usa o gato espadachim que aparece em "Shrek 2"?|Botas|Sandálias|Pantufas|Tamancos|O olhar de gatinho meigo é a sua arma secreta.
ECR|1|Que animal é Po, o herói que aprende artes marciais na DreamWorks?|Um panda|Um macaco|Um tigre|Um urso-pardo|O filme é "O Panda do Kung Fu".
ECR|1|Que criaturas amarelas seguem o vilão Gru?|Mínimos|Gremlins|Ewoks|Smurfs|Falam uma língua inventada com palavras de várias línguas.
ECR|1|De que cor são os Estrumpfes?|Azul|Verde|Amarelo|Cor-de-rosa|Foram criados pelo desenhador belga Peyo.
ECR|1|Qual é a escola de magia onde estuda Harry Potter?|Hogwarts|Nárnia|Oz|Xavier|Os alunos são divididos em quatro casas.
ECR|1|Que animal é a Hedwig de Harry Potter?|Uma coruja|Um gato|Um sapo|Uma fénix|É uma coruja-das-neves.
ECR|1|Que extraterrestre quer "telefonar para casa"?|E.T.|ALF|Stitch|Yoda|Atrai-se com pequenos doces no filme.
ECR|1|Que mestre Jedi é pequeno, verde e fala com a ordem trocada?|Yoda|Obi-Wan|Chewbacca|R2-D2|A voz e o movimento eram de Frank Oz, dos Marretas.
ECR|1|Que ama mágica chega de guarda-chuva a voar?|Mary Poppins|Nanny McPhee|Maria von Trapp|Matilda|Julie Andrews ganhou um Óscar com este papel.
ECR|1|Que menina segue a estrada de tijolos amarelos?|Dorothy|Alice|Wendy|Coraline|No livro os sapatos são prateados; no filme são vermelhos.
ECR|0|Que filme tem um navio que choca com um icebergue e um par romântico?|Titanic|Poseidon|Pearl Harbor|O Piano|O realizador James Cameron mergulhou várias vezes até aos destroços.
ECR|0|Que realizador fez "Titanic" e "Avatar"?|James Cameron|Ridley Scott|Peter Jackson|George Lucas|Cameron desceu sozinho ao fundo da Fossa das Marianas em 2012.
ECR|0|Que realizador criou a saga "Guerra das Estrelas"?|George Lucas|Steven Spielberg|Francis Ford Coppola|Stanley Kubrick|Lucas quis ser piloto de corridas em novo.
ECR|1|Como se chamam as espadas luminosas de "Guerra das Estrelas"?|Sabres de luz|Varinhas|Espadas laser-X|Lanças solares|O zumbido nasceu do som de um projetor e de um televisor.
ECR|0|Que filme tem a frase "A vida é como uma caixa de chocolates"?|Forrest Gump|Chocolate|Big Fish|Rain Man|Tom Hanks ganhou o Óscar com este papel.
ECR|0|Que ator faz de Jack Sparrow em "Piratas das Caraíbas"?|Johnny Depp|Orlando Bloom|Brad Pitt|Geoffrey Rush|A saga nasceu de uma atração dos parques Disney.
ECR|0|Que filme segue um arqueólogo de chapéu e chicote?|Indiana Jones|A Múmia|Tomb Raider|Jumanji|Indiana era o nome do cão de George Lucas.
ECR|0|Que filme traz dinossauros de volta a partir de ADN?|Parque Jurássico|King Kong|Godzilla|Gremlins|Os sons dos dinossauros misturam vozes de vários animais atuais.
ECR|0|Em que filme um homem vive num programa de televisão sem saber?|The Truman Show|Matrix|Big|A Máscara|Jim Carrey interpreta Truman.
ECR|0|Como se chama o prémio de cinema em forma de estatueta dourada?|Óscar|Palma de Ouro|Leão de Ouro|Urso de Ouro|Cannes dá a Palma, Veneza o Leão e Berlim o Urso.
ECR|0|Que festival francês entrega a Palma de Ouro?|Cannes|Veneza|Berlim|Deauville|A palmeira vem do brasão da cidade.
ECR|1|Que som ruge no início dos filmes da MGM?|Um leão|Um tigre|Um elefante|Uma águia|Vários leões diferentes já fizeram esse papel.
ECR|1|Que compositor, em criança, já dava concertos pela Europa com a irmã?|Mozart|Bach|Brahms|Wagner|A irmã, Nannerl, também era uma pianista brilhante.
ECR|0|Quem compôs a "Tocata e Fuga em Ré menor" para órgão?|Bach|Handel|Haydn|Liszt|Bach teve vinte filhos, vários deles também músicos.
ECR|0|Quem compôs o coro "Aleluia" de "O Messias"?|Handel|Bach|Vivaldi|Purcell|Handel compôs a obra toda em poucas semanas.
ECR|0|Que compositor escreveu a valsa "Danúbio Azul"?|Johann Strauss filho|Richard Strauss|Franz Lehár|Franz Schubert|É quase um segundo hino da Áustria.
ECR|0|Que compositor escreveu "O Barbeiro de Sevilha"?|Rossini|Donizetti|Puccini|Bellini|Rossini era também um apaixonado pela cozinha.
ECR|0|Que compositor escreveu "A Cavalgada das Valquírias"?|Wagner|Beethoven|Mahler|Strauss|Wagner mandou construir um teatro só para as suas óperas.
ECR|0|Quem compôs a ópera "La Bohème"?|Puccini|Verdi|Rossini|Bizet|Puccini também escreveu "Madame Butterfly".
ECR|1|Que peça musical russa de Prokofiev apresenta os instrumentos numa história?|Pedro e o Lobo|O Quebra-Nozes|O Carnaval dos Animais|O Pássaro de Fogo|Cada personagem tem o seu instrumento: o pato é o oboé.
ECR|1|Em que bailado há a Fada Açucarada?|O Quebra-Nozes|Coppélia|Giselle|A Bela Adormecida|Tchaikovsky usou a celesta, um instrumento então novo.
ECR|1|Quem compôs "O Carnaval dos Animais"?|Saint-Saëns|Debussy|Ravel|Fauré|Não quis que a obra toda fosse publicada em vida, salvo "O Cisne".
ECR|1|Quantas linhas tem uma pauta musical?|5|4|6|7|Juntam-se linhas suplementares para as notas mais agudas ou graves.
ECR|1|Que instrumento de sopro tem uma vara que desliza?|Trombone|Trompete|Tuba|Clarinete|A vara muda o comprimento do tubo e, com ele, a nota.
ECR|1|A que família de instrumentos pertence a flauta transversal, mesmo de metal?|Madeiras|Metais|Cordas|Percussão|O que conta é a forma de produzir o som, não o material.
ECR|1|De que país é típica a gaita de foles de saia e kilt?|Escócia|Suíça|Noruega|Grécia|Também há gaiteiros em Portugal, em Trás-os-Montes.
ECR|0|De que país é o instrumento de cordas chamado sitar?|Índia|Japão|Turquia|China|Os Beatles usaram-no em algumas canções.
ECR|1|Que pequeno instrumento de quatro cordas o Havai tornou famoso?|Ukulele|Banjo|Bandolim|Lira|Descende de instrumentos levados por emigrantes madeirenses.
ECR|0|Como se canta o tradicional "cante" alentejano?|Só com vozes|Com tambores|Com violas|Com gaitas de foles|O cante alentejano é Património Imaterial da UNESCO desde 2014.
ECR|0|Que grupo britânico lançou "Bohemian Rhapsody"?|Queen|The Who|Genesis|Pink Floyd|A canção dura quase seis minutos e não tem refrão.
ECR|0|Que músico jamaicano cantou "No Woman, No Cry"?|Bob Marley|Peter Tosh|Jimmy Cliff|Harry Belafonte|Marley sonhou em ser futebolista e jogava sempre que podia.
ECR|0|Que cantora americana é chamada "Rainha da Pop"?|Madonna|Cher|Whitney Houston|Tina Turner|Estudou dança antes de se dedicar à música.
ECR|0|Que canção de John Lennon imagina um mundo sem fronteiras?|Imagine|Let It Be|Help!|Yesterday|Yoko Ono foi mais tarde reconhecida como coautora.
ECR|1|Que cantor português celebrizou a canção "Anel de Rubi"?|Rui Veloso|Jorge Palma|Sérgio Godinho|Pedro Abrunhosa|As letras de muitas canções dele são de Carlos Tê.
ECR|0|Que banda portuguesa canta "Circo de Feras"?|Xutos & Pontapés|GNR|UHF|Delfins|A banda deu os primeiros concertos no final dos anos 70.
ECR|0|Que canção portuguesa na Eurovisão de 1974 também foi senha do 25 de Abril?|E Depois do Adeus|Desfolhada|Tourada|Uma Flor de Verde Pinho|Cantada por Paulo de Carvalho, foi a primeira senha da revolução.
DES|1|Em que desporto se usa uma prancha para deslizar na neve, com os pés presos?|Snowboard|Esqui|Skate|Bobsleigh|Os pés ficam de lado, como no surf.
DES|1|Em que desporto se atira uma bola a um cesto a 3,05 metros de altura?|Basquetebol|Voleibol|Andebol|Futsal|A altura mantém-se desde o tempo dos cestos de pêssegos.
DES|0|Quantos minutos dura cada parte de um jogo de futebol de adultos?|45|30|40|50|A esse tempo juntam-se os descontos.
DES|1|Como se chama o lance em que se põe a bola em jogo com as mãos no futebol?|Lançamento lateral|Canto|Pontapé de baliza|Livre|Os dois pés têm de tocar no chão.
DES|0|No futebol, como se chama marcar três golos num jogo?|Hat-trick|Póquer|Bis|Grand slam|O termo nasceu no críquete, com a oferta de um chapéu.
DES|0|Que clube de Lisboa tem o leão como símbolo?|Sporting|Benfica|Belenenses|Atlético|O Benfica tem a águia e o FC Porto o dragão.
DES|0|Que ave é o símbolo do Benfica?|Águia|Falcão|Gavião|Corvo|No estádio, uma águia verdadeira voa antes dos jogos.
DES|1|Qual é o animal mais ligado ao símbolo do FC Porto?|Dragão|Leão|Pantera|Águia|O estádio chama-se Estádio do Dragão.
DES|0|Em que ilha portuguesa nasceu Cristiano Ronaldo?|Madeira|São Miguel|Porto Santo|Terceira|O aeroporto da Madeira tem hoje o nome de Ronaldo.
DES|0|Em que país nasceu o futebolista Pelé?|Brasil|Portugal|Argentina|Uruguai|Ganhou três Mundiais, o primeiro aos 17 anos.
DES|0|Que argentino marcou o golo da "Mão de Deus" em 1986?|Maradona|Messi|Batistuta|Di Stéfano|No mesmo jogo marcou também um dos golos mais belos de sempre.
DES|0|Em que ano Portugal ganhou o primeiro Europeu de futebol masculino?|2016|2004|2000|2012|O golo da final, contra a França, foi de Éder.
DES|0|Quem marcou o golo de Portugal na final do Euro 2016?|Éder|Ronaldo|Nani|Quaresma|Ronaldo tinha saído lesionado na primeira parte.
DES|0|Quantos jogadores tem uma equipa de basebol em campo a defender?|9|11|7|10|A equipa que ataca só tem um batedor de cada vez.
DES|1|Em que desporto se corre à volta de quatro bases depois de bater a bola?|Basebol|Críquete|Golfe|Lacrosse|Dar a volta completa de uma vez chama-se "home run".
DES|0|Em que desporto há "wickets" e um bastão achatado?|Críquete|Basebol|Polo|Croquet|Um jogo de "test cricket" pode durar cinco dias.
DES|1|Em que desporto se joga a cavalo, com tacos compridos?|Polo|Hipismo|Hóquei|Críquete|É um dos jogos de equipa mais antigos, vindo da Ásia Central.
DES|0|Que bola tem a forma oval?|A de râguebi|A de andebol|A de polo aquático|A de futsal|As primeiras eram feitas com bexigas de porco.
DES|0|No râguebi, como se chama marcar ao apoiar a bola na área de meta?|Ensaio|Golo|Cesto|Transformação|Vale 5 pontos; a transformação acrescenta 2.
DES|0|De que país é a equipa de râguebi "All Blacks"?|Nova Zelândia|Austrália|África do Sul|Fiji|Antes dos jogos fazem o haka, uma dança maori.
DES|1|Que dança guerreira fazem os "All Blacks" antes dos jogos?|Haka|Hula|Samba|Sirtaki|Vem da cultura maori.
DES|0|Em ténis, como se chama o empate a 40?|Deuce|Ace|Break|Match point|Depois é preciso ganhar dois pontos seguidos.
DES|0|Em ténis, como se chama um serviço que o adversário nem toca?|Ás|Volley|Lob|Smash|Em inglês diz-se "ace".
DES|0|Em que tipo de piso se joga Wimbledon?|Relva|Terra batida|Piso duro|Carpete|A relva é cortada a 8 milímetros.
DES|0|De que cor é a terra batida de Roland Garros?|Cor de tijolo|Verde|Azul|Branca|A cor vem de tijolo moído na camada de cima.
DES|0|De que cor tem de ser a roupa dos jogadores em Wimbledon?|Branca|Verde|Roxa|Azul|A regra é seguida à risca, até na roupa visível por baixo.
DES|1|Em que desporto se usa uma mesa e raquetes pequenas?|Ténis de mesa|Badminton|Squash|Padel|Também se chama pingue-pongue, pelo som da bola.
DES|0|Em que desporto se joga com paredes de vidro à volta e raquetes sem cordas?|Padel|Squash|Ténis|Badminton|Nasceu no México no final dos anos 60.
DES|0|Em que desporto há um "green", um "tee" e um "bunker"?|Golfe|Críquete|Equitação|Tiro|Um percurso completo tem 18 buracos.
DES|1|Quantos buracos tem um percurso completo de golfe?|18|9|12|24|A regra ficou fixada a partir do clube de St Andrews, na Escócia.
DES|0|Em boxe, como se chama o espaço onde se combate, apesar de ser quadrado?|Ringue|Octógono|Tatami|Arena|"Ring" lembra as rodas de gente que rodeavam os combates.
DES|1|Como se chama o tapete onde se pratica judo?|Tatami|Ringue|Dojo|Quimono|O "dojo" é a sala de treino.
DES|1|Que cor de cinto usa quem começa no judo?|Branco|Preto|Castanho|Azul|Com o tempo as cores escurecem até ao negro.
DES|0|Em que desporto lutam atletas muito pesados num ringue de terra no Japão?|Sumo|Judo|Karaté|Kendo|Antes do combate atiram sal para purificar o ringue.
DES|1|Em natação, que estilo se nada de barriga para cima?|Costas|Bruços|Mariposa|Crol|É a única especialidade que se parte de dentro de água.
DES|1|Que estilo de natação imita o movimento das rãs?|Bruços|Mariposa|Crol|Costas|É o mais lento dos quatro estilos.
DES|0|Quanto mede uma piscina olímpica de comprimento?|50 metros|25 metros|100 metros|75 metros|A piscina "curta" tem 25 metros.
DES|1|O que passam os atletas de mão em mão numa estafeta?|Um testemunho|Um dardo|Uma tocha|Uma bandeira|Se cair, o mesmo atleta tem de o apanhar.
DES|0|Qual destes é um lançamento do atletismo feito com uma bola de metal?|Peso|Dardo|Disco|Vara|No martelo, a bola está presa a um cabo de aço.
DES|1|O que se acende na abertura dos Jogos Olímpicos?|A pira olímpica|Um foguetão|Uma lareira|Um farol|A chama é acesa em Olímpia com os raios do sol.
DES|0|Qual destas cores não aparece nos anéis olímpicos?|Roxo|Azul|Amarelo|Verde|As cinco são azul, amarelo, preto, verde e vermelho.
DES|0|Que lema olímpico começa por "Mais rápido, mais alto..."?|Mais forte|Mais longe|Mais justo|Mais belo|Em 2021 juntou-se a palavra "Juntos".
DES|1|Em que desporto de inverno se salta e se rodopia sobre patins?|Patinagem artística|Curling|Biatlo|Luge|As lâminas têm "dentes" na ponta para os saltos.
DES|0|Que ciclista português foi campeão do mundo de estrada em 2013?|Rui Costa|João Almeida|Joaquim Agostinho|José Azevedo|Venceu em Florença.
DES|0|Que canoísta português fez dupla com Emanuel Silva na prata de Londres 2012?|Fernando Pimenta|João Ribeiro|José Carvalho|David Varela|A dupla era Fernando Pimenta e Emanuel Silva.
DES|0|Em que modalidade brilhou o português Nelson Évora?|Triplo salto|Salto à vara|Maratona|Lançamento do peso|Foi campeão olímpico em Pequim 2008.
DES|0|Que treinador português é apelidado de "Special One"?|José Mourinho|Jorge Jesus|Carlos Queiroz|Fernando Santos|O próprio se apresentou assim em Londres, em 2004.
DES|1|No bowling, quantos pinos se tentam derrubar?|10|9|12|8|A versão antiga, o "ninepins", usava nove.
DES|0|Que jogo de pontaria usa um alvo redondo com números de 1 a 20?|Dardos|Tiro com arco|Petanca|Snooker|A ordem dos números castiga a falta de pontaria.
DES|0|No snooker, quanto vale a bola preta?|7|5|10|1|As vermelhas valem um ponto cada.
DES|1|No tiro com arco, de que cor é normalmente o centro do alvo?|Amarelo|Vermelho|Preto|Azul|O centro vale 10 pontos.
COM|1|De que animal vem o fiambre tradicional?|Porco|Vaca|Carneiro|Coelho|O presunto é a perna curada; o fiambre é cozido.
COM|1|Que alimento se obtém ao deixar o leite fermentar com bactérias?|Iogurte|Manteiga|Nata|Gelado|As bactérias transformam o açúcar do leite em ácido lático.
COM|1|Qual destes é o queijo italiano usado muito na pizza?|Mozzarella|Brie|Cheddar|Gouda|Derrete bem e fica em fios.
COM|1|Em que país nasceu a pizza moderna?|Itália|Estados Unidos|Grécia|Espanha|A arte dos pizzaiolos napolitanos é Património da UNESCO.
COM|0|Que cidade italiana é o berço da pizza Margherita?|Nápoles|Roma|Milão|Veneza|Tomate, mozzarella e manjericão: as cores da bandeira italiana.
COM|1|Qual destes é um prato de massa em forma de pequenas "almofadas" recheadas?|Ravioli|Esparguete|Penne|Fusilli|Os tortellini são primos deles, em anel.
COM|1|Que massa italiana tem a forma de pequenas borboletas ou laços?|Farfalle|Penne|Rigatoni|Linguine|"Farfalla" é borboleta em italiano.
COM|0|Que ingrediente verde domina o molho pesto genovês?|Manjericão|Salsa|Coentros|Espinafres|Leva ainda pinhões, queijo, alho e azeite.
COM|1|Que fruto seco se usa no maçapão?|Amêndoa|Noz|Avelã|Caju|O Algarve tem doces de amêndoa moldados em frutas.
COM|1|Que fruto seco cresce pendurado debaixo de um falso fruto carnudo?|Caju|Noz|Pistácio|Avelã|O "pseudofruto" do caju come-se e dá sumo.
COM|0|De que árvore vêm as bolotas do porco alentejano?|Azinheira e sobreiro|Castanheiro|Nogueira|Oliveira|A engorda no montado chama-se montanheira.
COM|1|Que fruto se assa e vende na rua no outono, em cartuchos?|Castanha|Noz|Avelã|Bolota|Antes da batata, era base da alimentação em muitas aldeias.
COM|1|Qual destes frutos tem um caroço enorme no meio?|Abacate|Kiwi|Banana|Figo|"Aguacate" vem da língua dos astecas.
COM|1|Que fruta se chamava "groselha chinesa" antes de ganhar o nome de uma ave?|Kiwi|Lichia|Carambola|Papaia|Os produtores da Nova Zelândia mudaram-lhe o nome.
COM|1|Que fruto cortado em fatias tem a forma de uma estrela?|Carambola|Maracujá|Pitaia|Romã|Também se chama "fruta-estrela".
COM|1|Que fruta tem muitos grãos vermelhos dentro de uma casca dura?|Romã|Ameixa|Diospiro|Pêssego|Em espanhol a romã chama-se "granada", como a cidade.
COM|1|Que parte comemos num figo?|Muitas flores viradas para dentro|Uma única semente|Uma raiz|Um caule|O figo é uma espécie de "ramo de flores" fechado.
COM|1|Qual destes é um legume de que comemos a flor por abrir?|Brócolos|Cenoura|Nabo|Alho-francês|A couve-flor também.
COM|1|Que parte da planta comemos quando comemos uma cenoura?|A raiz|O fruto|O caule|A semente|A rama da cenoura também se pode comer.
COM|1|De que parte da planta vem a batata que comemos?|Caule subterrâneo|Raiz|Fruto|Semente|Os "olhos" são gemas que podem rebentar.
COM|0|Que escala mede o picante das malaguetas?|Scoville|Richter|Beaufort|Mohs|Foi criada por um farmacêutico americano em 1912.
COM|0|O que se deve beber para aliviar o ardor de uma malagueta?|Leite|Água|Refrigerante com gás|Chá quente|A caseína do leite ajuda a arrastar a capsaicina.
COM|0|Que especiaria levou Vasco da Gama até à Índia e se chamava "ouro negro"?|Pimenta|Açafrão|Noz-moscada|Gengibre|Há registos de rendas pagas em grãos de pimenta.
COM|1|Que parte da planta é o gengibre que usamos na cozinha?|Um caule subterrâneo|Uma flor|Um fruto|Uma folha|Chama-se rizoma.
COM|0|De que fruto vêm a noz-moscada e o macis?|Do mesmo fruto|De duas palmeiras|De dois cereais|De duas raízes|O macis é a rede vermelha que envolve a noz-moscada.
COM|1|Que erva aromática verde se usa muito na açorda alentejana?|Coentros|Manjericão|Alecrim|Cebolinho|Junta-se alho, azeite, pão e ovo.
COM|0|De que região são típicas as migas e a sopa de cação?|Alentejo|Minho|Algarve|Beira Alta|O cação é um pequeno tubarão.
COM|0|De que região é a tradicional chanfana, de carne de cabra em vinho?|Beira Litoral|Algarve|Açores|Minho|É assada em caçoilas de barro preto.
COM|1|Que ilha portuguesa é famosa pelo bolo do caco?|Madeira|Terceira|Pico|Berlengas|É um pão achatado cozido sobre uma pedra ou chapa quente.
COM|1|Onde nos Açores se cozinha o cozido com o calor da terra?|Furnas|Sete Cidades|Capelinhos|Fajã de Santo Cristo|A panela fica enterrada várias horas.
COM|0|Que fruta tropical cultivada em estufa é símbolo de São Miguel?|Ananás|Banana|Manga|Papaia|As estufas usam fumos para as plantas florirem ao mesmo tempo.
COM|1|De que vila são os famosos "travesseiros" doces?|Sintra|Óbidos|Cascais|Mafra|Sintra é também conhecida pelas queijadas.
COM|1|De que cidade é o doce "Dom Rodrigo", feito com fios de ovos?|Lagos|Braga|Viseu|Guarda|Vem embrulhado em papel de alumínio colorido.
COM|0|Os pastéis de Tentúgal são típicos de que distrito?|Coimbra|Faro|Bragança|Évora|A massa é esticada até ficar quase transparente.
COM|1|Que doce de Natal são fatias de pão passadas em leite e ovo?|Rabanadas|Filhós|Sonhos|Azevias|Também se chamam "fatias douradas".
COM|1|Que bolo de Natal português tem frutas cristalizadas e forma de coroa?|Bolo-rei|Pão de ló|Folar|Bolo de arroz|A receita chegou de França no século XIX.
COM|1|Que bolo da Páscoa tem muitas vezes um ovo inteiro por cima?|Folar|Bolo-rei|Serradura|Tigelada|Há folares doces e folares salgados, com carnes.
COM|0|Que sumo de fruta azeda é a base da limonada?|Limão|Laranja doce|Toranja|Tangerina|A vitamina C ajudou a combater o escorbuto nos navios.
COM|1|Que legume tem fama de dar força ao marinheiro Popeye?|Espinafre|Brócolos|Couve|Ervilhas|O espinafre tem ferro, mas o corpo absorve só uma parte.
COM|1|Que cereal é a base da maioria das tortilhas mexicanas?|Milho|Trigo sarraceno|Arroz|Aveia|Os povos antigos coziam o milho com cal.
COM|1|Que cereal se cultiva muitas vezes em campos alagados?|Arroz|Trigo|Centeio|Cevada|A água ajuda a travar as ervas daninhas.
COM|0|De que cereal se faz a broa de Avintes, além do centeio?|Milho|Cevada|Aveia|Arroz|A broa de Avintes é escura e coze muitas horas.
COM|1|De que árvore se tira o xarope que vai nas panquecas do Canadá?|Ácer|Carvalho|Plátano|Pinheiro|São precisos cerca de 40 litros de seiva para um de xarope.
COM|0|Que bebida japonesa em pó verde se bate com uma vassourinha de bambu?|Matcha|Saké|Miso|Kombucha|É usada na cerimónia japonesa do chá.
COM|0|Que pasta japonesa fermentada de soja dá sopa?|Miso|Wasabi|Tahini|Tempeh|Há miso claro e escuro, conforme a fermentação.
COM|1|De que se faz o tahini, usado no húmus?|Sésamo|Amendoim|Grão|Girassol|"Abre-te, sésamo" também vem desta planta.
COM|0|Que prato mexicano de abacate tem nome com origem na língua asteca?|Guacamole|Burrito|Quesadilla|Fajita|"Molli" significa molho.
COM|0|De que país é o prato de peixe cru marinado em lima chamado "ceviche"?|Peru|Japão|Grécia|Noruega|O ácido da lima muda a textura do peixe como se o cozesse.
COM|0|De que país é o goulash, um guisado com paprika?|Hungria|Áustria|Roménia|Polónia|Era comida de pastores.
COM|0|De que país é tradicional a moussaka com beringela?|Grécia|Itália|Marrocos|Suíça|Há versões em todo o Mediterrâneo oriental.
COM|0|Que prato suíço se come mergulhando pão em queijo derretido?|Fondue|Raclette|Rösti|Quiche|O nome vem do francês "fondre", derreter.
COM|0|Em que país o "cuscuz" é um prato tradicional à sexta-feira?|Marrocos|Peru|Tailândia|Suécia|São grãozinhos de sêmola cozidos ao vapor.
COM|1|De que país são os "pauzinhos" e os dim sum, pequenas porções ao vapor?|China|Índia|Turquia|Rússia|O dim sum come-se muitas vezes a acompanhar chá.
COM|0|Que pão indiano é cozido num forno de barro chamado tandoor?|Naan|Pita|Ciabatta|Baguete|A massa cola-se à parede do forno.
COM|0|Como se chama a sopa fria espanhola de tomate?|Gaspacho|Minestrone|Borscht|Bisque|No Alentejo também há gaspacho.
COM|0|Que sopa do leste europeu é vermelha por causa da beterraba?|Borscht|Goulash|Gaspacho|Miso|A cultura do borscht ucraniano está na UNESCO.
COM|1|Que doce se faz com claras e açúcar batidos e levados ao forno?|Suspiro|Pudim|Brigadeiro|Queijada|Em inglês e francês chama-se "meringue".
COM|1|De que país é o brigadeiro, doce de chocolate em bolinhas?|Brasil|Bélgica|Suíça|Angola|No Brasil é presença quase obrigatória nas festas de aniversário.
COM|0|Que bebida quente se faz passando água sob pressão por café moído fino?|Expresso|Galão|Café de saco|Cevada|O nome italiano é "espresso".
COM|0|Como se chama no Porto a "bica" de café?|Cimbalino|Garoto|Galão|Pingo|O nome vem da marca de máquinas La Cimbali.
ART|1|Que escritor criou "Gulliver", que visita um país de gente minúscula?|Jonathan Swift|Daniel Defoe|Charles Dickens|Mark Twain|O país chama-se Lilipute, daí a palavra "liliputiano".
ART|0|Quem escreveu "Oliver Twist"?|Charles Dickens|Mark Twain|Thomas Hardy|Oscar Wilde|Em criança, Dickens trabalhou numa fábrica de graxa.
ART|1|Que rapaz de Mark Twain convence os amigos a pintar uma cerca por ele?|Tom Sawyer|Oliver Twist|Peter Pan|Emílio|Twain é o pseudónimo de Samuel Clemens.
ECR|1|Que boneca de plástico teve um filme de sucesso com Margot Robbie?|Barbie|Nancy|Sindy|Polly Pocket|O nome vem de Barbara, a filha da criadora.
ECR|1|Que leão, zebra, girafa e hipopótamo fogem de um zoo de Nova Iorque?|Os de "Madagáscar"|Os de "Zootrópolis"|Os de "O Rei Leão"|Os de "Selvagem"|Os pinguins do filme acabaram por ter série própria.
ECR|1|Em "Lilo & Stitch", em que ilhas vive a Lilo?|Havai|Fiji|Bahamas|Maldivas|"Ohana" quer dizer família.
ECR|1|Que animal é o Timon, amigo do Pumba?|Um suricata|Um esquilo|Um furão|Um lémure|Os suricatas revezam-se a vigiar o grupo.
ECR|1|Como se chama a rena de "Frozen"?|Sven|Rudolfo|Hans|Marshmallow|Kristoff faz a voz dos dois quando "conversam".
ECR|0|Que cantora islandesa usou um vestido em forma de cisne nos Óscares?|Björk|Enya|Sia|Kate Bush|Björk tinha sido nomeada por uma canção de "Dancer in the Dark".
DES|1|Em que desporto se usa um cavalo com arções e argolas?|Ginástica artística|Hipismo|Atletismo|Esgrima|O "cavalo" da ginástica é um aparelho, sem animal.
DES|1|Em que desporto se desce um rio bravo num barco insuflável?|Rafting|Remo|Vela|Kitesurf|"Raft" significa jangada.
DES|0|Em que desporto se diz "bombordo" e "estibordo" para os lados do barco?|Vela|Natação|Polo aquático|Surf|Bombordo é a esquerda de quem olha para a proa.
DES|1|Em que desporto se usa um arco e flechas?|Tiro com arco|Esgrima|Dardos|Lançamento do dardo|Na Coreia do Sul é uma grande especialidade.
DES|0|De que país vem o desporto chamado "pelota basca"?|Espanha e França|Itália e Suíça|Grécia e Turquia|Peru e Chile|A bola pode passar dos 200 km/h.
DES|1|No andebol, quem é o único que pode tocar a bola com os pés na área?|O guarda-redes|O pivô|O lateral|O ponta|A área do guarda-redes está reservada só a ele.
DES|1|Em que desporto se pode tocar a bola com a mão só o guarda-redes, na área?|Futebol|Basquetebol|Voleibol|Râguebi|É daí o nome em inglês "football": bola no pé.
DES|0|Que nome têm as corridas de resistência a pé por montanhas e trilhos?|Trail|Sprint|Corta-mato de pista|Marcha|Na Madeira realiza-se uma prova famosa que atravessa a ilha.
DES|0|Em que disciplina os atletas têm de ter sempre um pé no chão?|Marcha atlética|Corta-mato|Estafeta|Barreiras|Há juízes a vigiar o estilo ao longo do percurso.
`;
