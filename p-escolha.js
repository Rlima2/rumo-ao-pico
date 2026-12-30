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
`;
