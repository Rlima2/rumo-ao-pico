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
NAT|0|No Oregon há um único ser vivo que ocupa cerca de 9 km². O que é?|Um fungo|Uma baleia|Uma sequoia|Um recife de anémonas|É do género Armillaria: à vista só há cogumelos, o resto está escondido no solo e nas árvores.
NAT|1|O que é, botanicamente, uma banana?|Uma baga|Uma noz|Uma raiz|Uma flor|O morango, curiosamente, não é uma baga em termos botânicos.
NAT|1|Que parte do coala é tão parecida com a nossa que confunde peritos?|Impressões digitais|Dentes|Orelhas|Joelhos|Vistas ao microscópio, são quase indistinguíveis das humanas.
NAT|0|Que animal marinho consegue voltar a uma fase jovem depois de adulto?|Uma medusa|Uma estrela-do-mar|Um tubarão|Uma lagosta|A Turritopsis dohrnii é conhecida como a "medusa imortal".
NAT|1|Qual é o animal mais alto do mundo?|Girafa|Elefante|Avestruz|Camelo|Só a língua pode medir perto de meio metro.
NAT|1|Que peixe tem um macho que fica "grávido"?|Cavalo-marinho|Peixe-palhaço|Atum|Peixe-balão|A fêmea deposita os ovos numa bolsa na barriga do macho.
NAT|0|Que árvore pode viver mais de 4000 anos?|Pinheiro-bristlecone|Eucalipto|Bétula|Palmeira|Alguns destes pinheiros da Califórnia já eram velhos quando Roma nasceu.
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
HIS|1|O que está mais perto de Cleópatra no tempo?|A chegada à Lua|A construção da Grande Pirâmide|O domínio do fogo|A invenção da roda|A Grande Pirâmide já tinha uns 2500 anos quando ela viveu.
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
HIS|0|Que cidade fora da Europa chegou a ser a capital de todo o Império Português?|Rio de Janeiro|Goa|Luanda|Macau|A corte mudou-se para o Brasil em 1808.
GEO|1|Que país tem mais pirâmides do que o Egito?|Sudão|México|Peru|Grécia|O antigo reino de Cuxe construiu mais de duzentas.
GEO|1|Que país tem mais lagos?|Canadá|Brasil|Índia|Suíça|É o país com mais lagos do mundo: há várias centenas de milhares de bom tamanho.
GEO|0|Que país tem mais fusos horários, contando territórios?|França|Rússia|Estados Unidos|China|Graças aos territórios ultramarinos, chega aos 12 ou 13.
GEO|1|Qual é o país mais pequeno do mundo?|Vaticano|Mónaco|São Marinho|Malta|Tem menos de meio quilómetro quadrado.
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
ART|0|Que pintor ficou famoso pelos seus relógios a derreter?|Dalí|Monet|Miró|Klimt|O quadro chama-se "A Persistência da Memória" e é surpreendentemente pequeno.
ART|0|Que escritor português usava vários heterónimos?|Fernando Pessoa|Eça de Queirós|Camões|Saramago|Cada heterónimo tinha biografia e estilo próprios.
ART|1|Quantos dedos costumam ter as personagens dos Simpsons em cada mão?|Quatro|Cinco|Três|Seis|É uma tradição da animação: desenha-se mais depressa.
ART|0|Que compositor continuou a compor depois de ficar surdo?|Beethoven|Mozart|Bach|Vivaldi|A Nona Sinfonia foi estreada quando já quase nada ouvia.
ART|1|Que boneco de madeira vê o nariz crescer quando mente?|Pinóquio|Geppetto|Peter Pan|Aladino|No livro original, o Grilo Falante tem um fim muito menos simpático.
ART|0|Quem escreveu "Dom Quixote"?|Cervantes|Shakespeare|Dante|Molière|É um dos livros mais traduzidos de sempre.
ART|0|Em que museu está a "Mona Lisa"?|Louvre|Prado|Uffizi|Hermitage|Tem uma sala e um vidro só para ela.
ART|1|Que artista é famoso por pintar girassóis?|Van Gogh|Leonardo|Warhol|Miró|Pintou várias versões para decorar o quarto de um amigo.
ECR|1|Que filme de animação foi o primeiro feito totalmente em computador?|Toy Story|Shrek|À Procura de Nemo|Monstros e Companhia|Estreou em 1995.
ECR|1|Que animal é o Sebastião de "A Pequena Sereia"?|Um caranguejo|Um peixe|Uma lagosta|Um polvo|A canção "Under the Sea" ganhou um Óscar.
ECR|0|Que filme teve um tubarão mecânico que avariava constantemente?|Tubarão|Piranha|Titanic|Jurassic Park|As avarias obrigaram a mostrar pouco o monstro, e o suspense melhorou.
ECR|0|De que se fazia o "sangue" no filme "Psico"?|Xarope de chocolate|Sumo de beterraba|Tinta vermelha|Ketchup|A preto e branco, o chocolate parecia perfeito.
ECR|1|Qual é o nome do boneco de neve em "Frozen"?|Olaf|Sven|Kristoff|Marshmallow|O seu sonho é conhecer o verão.
ECR|0|Que banda atravessava a passadeira na capa de "Abbey Road"?|The Beatles|Queen|The Rolling Stones|Pink Floyd|A passadeira é hoje monumento protegido.
ECR|0|Que instrumento se toca sem lhe tocar?|Teremim|Harpa|Oboé|Cravo|Controla-se movendo as mãos perto de duas antenas.
ECR|1|Em "O Rei Leão", que animal é o Pumba?|Um facochero|Um suricata|Um javali-anão|Um urso-formigueiro|O suricata é o Timon.
ECR|0|Que canção é muitas vezes apontada como a mais cantada em inglês?|Parabéns a Você|Yesterday|Imagine|Jingle Bells|Durante décadas houve disputa sobre os seus direitos de autor.
DES|0|De que era feito o interior das antigas bolas de golfe de couro?|Penas|Areia|Cortiça|Lã de aço|Enchiam-se penas molhadas em couro, que endurecia ao secar.
DES|1|Em que desporto há um "strike" quando caem todos os pinos?|Bowling|Basebol|Críquete|Curling|No basebol, "strike" é uma má notícia para quem bate: ao terceiro, é eliminado.
DES|0|Que desporto se jogou na Lua?|Golfe|Ténis|Futebol|Basquetebol|Alan Shepard deu umas tacadas em 1971.
DES|0|Quanto mede uma maratona?|42,195 km|40 km|50 km|36,5 km|A distância fixou-se depois dos Jogos de Londres de 1908.
DES|1|Quantos anéis tem o símbolo olímpico?|Cinco|Quatro|Seis|Sete|Representam os continentes unidos.
DES|0|O que também valeu medalhas olímpicas entre 1912 e 1948?|Pintura e poesia|Xadrez|Pesca|Bilhar|Chamavam-se competições de arte e as obras tinham de se inspirar no desporto.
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
CIE|0|Qual é a substância mais dura do corpo humano?|Esmalte dos dentes|Osso|Unha|Cartilagem|Mas não se regenera.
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
HIS|0|Em que ano foi o grande terramoto de Lisboa, no Dia de Todos os Santos?|1755|1531|1909|1969|Deu origem à baixa pombalina, pensada para resistir a sismos.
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
GEO|0|Só dois países precisam de atravessar pelo menos duas fronteiras para chegar ao mar: o Usbequistão e qual?|Listenstaine|Andorra|Áustria|Mongólia|São os dois únicos países duplamente sem mar.
GEO|1|Que país europeu é famoso pelos géiseres e vulcões no meio do gelo?|Islândia|Dinamarca|Finlândia|Irlanda|A palavra "géiser" vem de Geysir, um lugar islandês.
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
CIE|0|Que elemento tem o símbolo Au?|Ouro|Prata|Alumínio|Argónio|Au vem de "aurum", em latim.
CIE|0|Que elemento tem o símbolo Na?|Sódio|Níquel|Néon|Azoto|A letra vem do latim "natrium".
CIE|1|Quantos ossos tem, em regra, um adulto?|206|106|306|506|Os bebés nascem com cerca de 300, que depois se fundem.
CIE|0|Que cientista propôs as três leis do movimento?|Isaac Newton|Galileu|Kepler|Descartes|Publicou-as nos "Principia", em 1687.
CIE|0|Quem chegou à seleção natural na mesma época que Darwin?|Alfred Russel Wallace|Gregor Mendel|Lamarck|Thomas Huxley|Wallace e Darwin apresentaram a ideia juntos em 1858.
CIE|0|Que monge estudou ervilhas e fundou a genética?|Gregor Mendel|Louis Pasteur|Robert Hooke|Carl Lineu|O seu trabalho foi ignorado durante mais de 30 anos.
CIE|0|Que cientista descobriu a radioatividade em 1896?|Henri Becquerel|Ernest Rutherford|Wilhelm Röntgen|Niels Bohr|Descobriu-a por acaso, com sais de urânio numa gaveta.
CIE|0|Quem descobriu os raios X?|Wilhelm Röntgen|Marie Curie|Nikola Tesla|Max Planck|A primeira radiografia famosa foi a mão da sua mulher.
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
HIS|1|Segundo a lenda, que animal amamentou os fundadores de Roma?|Loba|Águia|Ursa|Leoa|Os gémeos chamavam-se Rómulo e Remo.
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
NAT|0|Como se chama um grupo de porcos?|Vara|Récua|Cáfila|Fato|Uma "cáfila" é um grupo de camelos.
NAT|0|Como se chama um grupo de camelos?|Cáfila|Vara|Récua|Alcateia|Daí a imagem das caravanas no deserto.
NAT|1|Como se chama a cria da rã?|Girino|Cachorro|Alevim|Borracho|Os girinos respiram por guelras.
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
ART|0|Quem escreveu "Crime e Castigo"?|Dostoiévski|Tolstói|Turguéniev|Pushkin|Dostoiévski foi condenado à morte e a pena foi comutada à última hora.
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
ECR|1|Que feiticeiro é o diretor de Hogwarts?|Dumbledore|Snape|Gandalf|Voldemort|O ator mudou depois do segundo filme.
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
ECR|0|A quantos hertz se afina normalmente a nota lá?|440|100|1000|220|É a referência padrão das orquestras.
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
DES|0|Que ginasta teve o primeiro 10 olímpico, em 1976?|Nadia Comaneci|Olga Korbut|Larisa Latynina|Mary Lou Retton|O marcador não sabia mostrar o 10 e mostrou 1.00.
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
COM|1|De que animal vem o leite da mozzarella na região italiana da Campânia?|Búfala|Cabra|Ovelha|Camela|A mozzarella de búfala da Campânia tem denominação de origem protegida.
COM|0|De que leite é feito o queijo Serra da Estrela?|Ovelha|Cabra|Vaca|Búfala|Coalha-se com flor de cardo.
COM|0|Que planta se usa para coalhar o queijo Serra da Estrela?|Cardo|Urtiga|Alecrim|Trevo|É um coalho vegetal, não animal.
COM|0|De que país é típico o queijo feta?|Grécia|Turquia|Bulgária|Itália|É um queijo curado em salmoura.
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
COM|0|Em que país Daniel Peter criou o seu famoso chocolate de leite?|Suíça|Bélgica|França|México|Daniel Peter juntou leite condensado por volta de 1875.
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
GEO|0|Que país do Reino Unido tem um dragão vermelho na bandeira?|País de Gales|Escócia|Irlanda do Norte|Inglaterra|O País de Gales não aparece na bandeira do Reino Unido.
GEO|1|Que país tem uma cruz branca sobre fundo vermelho e bandeira quadrada?|Suíça|Dinamarca|Áustria|Malta|Só a Suíça e o Vaticano têm bandeiras nacionais quadradas.
GEO|0|Qual é considerada a bandeira nacional mais antiga ainda em uso?|A da Dinamarca|A de Portugal|A de França|A da Grécia|Chama-se Dannebrog e, segundo a lenda, caiu do céu em 1219.
GEO|0|Que país tem um mapa do próprio território na bandeira?|Chipre|Malta|Islândia|Jamaica|O mapa é cor de cobre, metal que se associa ao nome da ilha.
GEO|0|Que país tem uma ave-do-paraíso na bandeira?|Papua-Nova Guiné|Fiji|Samoa|Indonésia|Há dezenas de espécies de aves-do-paraíso na região.
GEO|1|Qual é o oceano maior?|Pacífico|Atlântico|Índico|Ártico|O Pacífico é maior do que toda a terra firme junta.
GEO|1|Qual é o oceano mais pequeno?|Ártico|Índico|Atlântico|Antártico|Grande parte está coberta de gelo no inverno.
GEO|1|Em que continente fica o Egito, na sua maior parte?|África|Ásia|Europa|Oceânia|A península do Sinai já fica na Ásia.
GEO|1|Qual é o continente mais frio?|Antártida|Europa|Ásia|América do Norte|Já se mediram lá temperaturas abaixo de -89 °C.
GEO|1|Qual é o maior continente?|Ásia|África|Europa|América do Sul|A Ásia tem mais de metade da população mundial.
GEO|1|Em que continente não há nenhum país?|Antártida|Oceânia|Ásia|Europa|É gerida por um tratado internacional assinado em 1959.
GEO|0|Que continente tem mais países?|África|Ásia|Europa|América do Sul|São 54 países reconhecidos pela ONU.
GEO|1|Que linha imaginária divide a Terra em hemisfério norte e sul?|Equador|Meridiano de Greenwich|Trópico de Câncer|Círculo Polar|O equador mede cerca de 40 mil quilómetros.
GEO|0|Que cidade inglesa dá nome ao meridiano zero?|Greenwich|Oxford|Cambridge|York|Greenwich é hoje um bairro de Londres.
GEO|0|Que país é atravessado pelo trópico de Câncer e fica na América?|México|Canadá|Colômbia|Peru|O México marca o trópico com monumentos à beira da estrada.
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
GEO|0|Em que país ficam as Cataratas do Iguaçu, além do Brasil?|Argentina|Paraguai|Uruguai|Peru|São centenas de quedas de água lado a lado.
GEO|0|As Cataratas Vitória ficam entre a Zâmbia e que país?|Zimbabué|Botsuana|Namíbia|Maláui|O nome local significa "o fumo que troveja".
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
GEO|0|Qual é o país mais pequeno de África, contando as ilhas?|Seicheles|Gâmbia|Cabo Verde|Essuatíni|É um arquipélago do Índico.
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
GEO|1|Que país asiático, com milhares de ilhas, tem os vulcões Krakatoa e Tambora?|Indonésia|Filipinas|Japão|Malásia|Fica no chamado Anel de Fogo do Pacífico.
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
GEO|1|Qual é a língua com mais falantes nativos no mundo?|Chinês mandarim|Inglês|Espanhol|Hindi|Contando quem a aprendeu como segunda língua, o inglês passa à frente.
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
HIS|0|Como chamavam os romanos à província onde ficava grande parte do atual Portugal?|Lusitânia|Gália|Hispalis|Bética|Daí vem a palavra "luso".
HIS|1|Que chefe lusitano resistiu aos romanos?|Viriato|Sertório|Vercingetórix|Átila|Foi morto à traição enquanto dormia.
HIS|0|Que cidade portuguesa tem um famoso templo romano?|Évora|Braga|Beja|Santarém|É muitas vezes chamado templo de Diana, sem provas disso.
HIS|0|Que cidade africana foi a grande rival de Roma?|Cartago|Alexandria|Tebas|Mênfis|Ficava perto da atual Tunes.
HIS|0|Que rio atravessou Júlio César dizendo "a sorte está lançada"?|Rubicão|Tibre|Reno|Danúbio|"Atravessar o Rubicão" passou a ser um passo sem retorno.
HIS|0|Que chefe dos Hunos era temido por Roma?|Átila|Alarico|Genserico|Aníbal|Morreu na noite de um dos seus casamentos.
HIS|0|Quem entrou na Península Ibérica, vindo do Norte de África, no ano 711?|Muçulmanos|Vikings|Hunos|Vândalos|Deixaram centenas de palavras no português.
HIS|0|Que palácio de Granada foi feito pelos reis muçulmanos?|Alhambra|Alcázar|Escorial|Mesquita|O nome significa "a vermelha".
HIS|1|Como se chamavam os homens de armadura que combatiam a cavalo?|Cavaleiros|Gladiadores|Legionários|Samurais|Uma armadura completa pesava uns 20 a 30 quilos.
HIS|1|Que parte de um castelo se erguia para impedir a entrada de inimigos?|Ponte levadiça|Ameia|Torre de menagem|Masmorra|Passava por cima do fosso.
HIS|0|Quem coroou Carlos Magno imperador no ano 800?|O Papa|Um bispo de Paris|O próprio|O rei inglês|A coroação foi em Roma, no dia de Natal.
HIS|0|Que documento inglês de 1215 limitou o poder do rei?|Magna Carta|Declaração de Direitos|Carta do Atlântico|Código Civil|Foi assinada pelo rei João Sem Terra.
HIS|0|Quanto durou, aproximadamente, a Guerra dos Cem Anos?|116 anos|Exatamente 100|30 anos|63 anos|O rei João Sem Terra aprovou-a com o seu selo: não a assinou.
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
HIS|0|Quem foi a pessoa mais jovem de sempre a receber o Nobel da Paz?|Malala|Greta Thunberg|Madre Teresa|Nelson Mandela|A paquistanesa Malala tinha apenas 17 anos.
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
NAT|0|Que roedor vive em colónias com rainha, como as abelhas?|Rato-toupeira-pelado|Castor|Chinchila|Porquinho-da-índia|Só a rainha tem crias, e estes roedores aguentam muito tempo com pouco oxigénio.
NAT|1|Que animal usa o cheiro forte como defesa, esguichando um líquido?|Doninha-fedorenta|Guaxinim|Lontra|Arminho|O cheiro pode sentir-se a grande distância.
NAT|1|Que animal tem uma "máscara" preta à volta dos olhos?|Guaxinim|Coala|Lobo|Veado|Tem patas muito sensíveis e manipula a comida com elas.
NAT|1|Como se chamam os "cornos" dos veados, que caem e voltam a crescer?|Armações ou hastes|Presas|Espinhos|Barbas|Crescem de novo todos os anos e são de osso.
NAT|0|Que parte do corpo de um animal é um dos ossos que crescem mais depressa?|As hastes do veado|As presas do elefante|O fémur da girafa|A mandíbula do cavalo|Podem crescer cerca de 2 cm por dia.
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
NAT|1|Que ave tem um bico comprido e colorido e vive em florestas tropicais?|Tucano|Colibri|Arara|Papagaio-cinzento|O bico é leve e ajuda a libertar calor.
NAT|1|Que ave é famosa por imitar a fala humana?|Papagaio|Pardal|Pombo|Cisne|O papagaio-cinzento-africano é dos melhores a imitar.
NAT|0|Que ave usa paus como ferramentas e reconhece caras humanas?|Corvo|Galinha|Pardal|Andorinha|Os corvos da Nova Caledónia fabricam ganchos.
NAT|1|Que ave bate no tronco das árvores com o bico?|Pica-pau|Gaio|Cuco|Chapim|A língua é tão comprida que se enrola à volta do crânio.
NAT|0|Que ave põe um dos maiores ovos em relação ao seu corpo?|Kiwi|Galinha|Cisne|Águia|O ovo pode pesar cerca de um quinto do corpo da fêmea.
NAT|1|Que ave consegue correr mais depressa em terra?|Avestruz|Galo|Perdiz|Ema|Chega a cerca de 70 km por hora.
NAT|0|Que ave da Nova Zelândia é um papagaio que não voa?|Kakapo|Kea|Takahe|Weka|É noturno e um dos papagaios mais pesados do mundo.
NAT|0|Que ave macho constrói um "jardim" de objetos para atrair a fêmea?|Ave-jardineira|Ave-do-paraíso|Pavão|Tecelão|Há espécies que preferem decorar com objetos azuis.
NAT|0|Que ave espeta presas em espinhos para as guardar?|Picanço|Melro|Rola|Pintassilgo|Em inglês chamam-lhe "ave-carniceiro".
NAT|1|Qual é a ave mais pequena do mundo?|Beija-flor-abelha|Carriça|Chapim|Pardal|Vive em Cuba e pesa cerca de 2 gramas.
NAT|0|O que dá aos ovos de algumas aves a cor azul?|Um pigmento da bílis|Cobre da água|Fruta azul|Algas|O pigmento chama-se biliverdina.
NAT|0|Que ave tem garras nas asas quando é cria e é chamada "ave fedorenta"?|Cigana (hoatzin)|Tucano|Avestruz|Abutre|Fermenta as folhas no papo, como uma vaca.
NAT|1|Que ave de rapina se alimenta sobretudo de animais mortos?|Abutre|Falcão|Coruja|Milhafre-real|O estômago muito ácido destrói muitas bactérias.
NAT|0|Que abutre come sobretudo ossos?|Abutre-barbudo|Grifo|Abutre-do-egito|Condor|Também lhe chamam quebra-ossos: deixa-os cair de grande altura para os partir.
NAT|1|Que réptil leva a casa às costas e pode viver mais de 100 anos?|Tartaruga-gigante|Iguana|Camaleão|Jiboia|A carapaça está ligada à coluna e às costelas.
NAT|0|O que define muitas vezes o sexo das crias de crocodilo?|A temperatura do ninho|A fase da Lua|A comida da mãe|A cor do ovo|O mesmo acontece em muitas tartarugas.
NAT|1|Que animal tem a mordida mais forte medida em animais vivos?|Crocodilo-de-água-salgada|Tubarão-martelo|Leão|Gorila|A força para abrir a boca, pelo contrário, é fraca.
NAT|0|Como deita fora o sal a iguana-marinha das Galápagos?|Espirra-o pelo nariz|Pela ponta da cauda|Pela pele|Pelas lágrimas azuis|É o único lagarto que procura alimento no mar.
NAT|1|O que faz uma cobra com a língua bífida?|Cheira o ambiente|Ouve|Morde|Vê no escuro|Leva partículas a um órgão no céu da boca.
NAT|0|Que cobra consegue "ver" o calor das presas?|Víbora de fosseta|Cobra-de-água|Cobra-coral|Cobra-rateira|Tem fossetas sensíveis entre o olho e a narina.
NAT|0|Que lagarto consegue correr sobre a água por uns segundos?|Basilisco|Osga|Iguana|Camaleão|Chamam-lhe "lagarto de Jesus Cristo".
NAT|1|Que animal sobe paredes e vidros graças a pelos minúsculos nas patas?|Osga|Sapo|Salamandra|Tritão|Os pelos aderem por forças entre moléculas.
NAT|0|Que rã congela no inverno e volta a viver na primavera?|Rã-da-floresta|Rã-verde|Rã-arborícola|Rã-touro|A glicose protege as células do gelo.
NAT|1|Que rãs coloridas têm veneno na pele?|Rãs-das-setas|Rãs-comuns|Sapos-parteiros|Rãs-touro|Povos indígenas usavam o veneno em setas.
NAT|0|Em que anfíbio o macho carrega os ovos nas patas traseiras?|Sapo-parteiro|Rã-verde|Salamandra|Axolote|Vive também em Portugal.
NAT|1|Que peixe se incha como um balão para se defender?|Peixe-balão|Peixe-gato|Truta|Linguado|Muitas espécies têm um veneno muito forte.
NAT|1|Que peixe vive entre os tentáculos das anémonas?|Peixe-palhaço|Peixe-espada|Atum|Sardinha|Um muco protege-o das picadas.
NAT|0|Nos peixes-palhaço, o que acontece se a fêmea desaparece?|O maior macho torna-se fêmea|Ficam azuis|Perdem as barbatanas|Passam a voar|É uma mudança de sexo sem volta atrás.
NAT|1|Que peixe consegue dar choques elétricos fortes?|Enguia-elétrica|Bacalhau|Salmão|Carapau|Apesar do nome, não é uma verdadeira enguia, e pode passar dos 600 volts.
NAT|1|Que peixe tem um "serrote" no focinho?|Peixe-serra|Peixe-lua|Peixe-voador|Peixe-agulha|Usa-o para detetar e atordoar presas.
NAT|1|Que enorme peixe ósseo parece uma cabeça com barbatanas?|Peixe-lua|Atum|Cherne|Pargo|Uma fêmea pode pôr centenas de milhões de ovos.
NAT|0|Que peixe cospe jatos de água para derrubar insetos?|Peixe-arqueiro|Peixe-gato|Piranha|Robalo|Corrige a distorção da luz ao passar da água para o ar.
NAT|0|Que peixe consegue viver anos enterrado na lama seca?|Peixe-pulmonado|Salmão|Dourada|Enguia-elétrica|Respira ar e envolve-se num casulo de muco.
NAT|0|Que peixe, dado como extinto há milhões de anos, foi achado em 1938?|Celacanto|Esturjão|Lampreia|Piranha|Foi pescado na África do Sul.
NAT|1|Para onde costuma voltar o salmão para se reproduzir?|Ao rio onde nasceu|A um lago qualquer|Ao fundo do oceano|Às praias tropicais|Orienta-se em parte pelo cheiro do rio.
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
NAT|0|Quantos anos passam debaixo da terra algumas cigarras da América do Norte?|17 anos|2 anos|50 anos|100 anos|Depois saem aos milhões quase ao mesmo tempo.
NAT|1|Como produz o grilo o seu canto?|Esfregando as asas|Com a boca|Batendo as patas|Pelo nariz|Só os machos cantam, na maioria das espécies.
NAT|1|De onde vem a cera das colmeias?|Do corpo das próprias abelhas|Da resina dos pinheiros|Do pólen seco|Da lama|Sai de glândulas na barriga das obreiras.
NAT|0|Como conseguem muitas aranhas bebés viajar grandes distâncias?|A voar presas a fios de seda|A boiar em bolhas de ar|À boleia das formigas|Aos saltos de vários metros|O vento leva o fio e a aranha vai atrás.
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
NAT|0|Que flor cheira a carne podre e consegue aquecer-se a si própria?|Jarro-titã|Lótus|Camélia|Glicínia|Atrai moscas e escaravelhos que a polinizam.
NAT|0|Que planta do deserto da Namíbia tem só duas folhas toda a vida?|Welwitschia|Saguaro|Agave|Aloé|Pode viver mais de mil anos.
NAT|1|Onde guarda o cato a água?|No caule|Nos espinhos|Nas flores|No fruto seco|Os espinhos são folhas modificadas.
NAT|0|O que é, na verdade, um líquen?|Fungo e alga em parceria|Um musgo seco|Uma planta jovem|Um mineral vivo|Cresce até em rochas nuas.
NAT|0|Que árvore forma nos EUA um bosque gigante que é um só organismo?|Choupo-tremedor|Pinheiro-manso|Carvalho|Eucalipto|O bosque chama-se Pando: os troncos partilham as raízes.
NAT|1|Que árvore do montado alentejano é famosa pelas bolotas doces?|Azinheira|Plátano|Salgueiro|Cipreste|As bolotas alimentam o porco-preto.
NAT|0|Que rocha flutua na água?|Pedra-pomes|Granito|Basalto|Mármore|Está cheia de bolhas de gás do vulcão.
NAT|1|Que animal tem uma cara que parece estar sempre a sorrir e vive nas árvores?|Preguiça-de-garganta-castanha|Capivara|Anta|Tamanduá|A "máscara" escura nos olhos ajuda ao ar sorridente.
NAT|1|Que animal come formigas com uma língua muito comprida e não tem dentes?|Papa-formigas-gigante|Capivara|Javali|Lontra|Pode comer milhares de formigas num só dia.
NAT|1|Que animal da América do Sul e Central tem um focinho em pequena tromba?|Tapir|Capivara|Lama|Pecari|As crias nascem com riscas e pintas para se esconderem.
NAT|1|Que animal dos Andes cospe quando está zangado?|Lama|Cabra|Veado|Porco|Cospe sobretudo para outros lamas.
NAT|0|Que animal da Austrália tem a fama de mau feitio e uma mandíbula potente?|Diabo-da-tasmânia|Coala|Canguru|Vombate|Em liberdade, vive quase só na ilha da Tasmânia.
NAT|1|Que animal se levanta nas patas de trás a vigiar em grupo?|Suricata|Coelho|Texugo|Toupeira|Enquanto uns comem, um fica de sentinela.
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
CIE|0|A que temperatura a água é mais densa?|Cerca de 4 °C|0 °C|100 °C|-10 °C|Por isso os lagos congelam de cima para baixo.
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
CIE|1|Que gás as plantas libertam na fotossíntese?|Oxigénio|Azoto|Hélio|Metano|Grande parte do oxigénio vem de algas e plâncton.
CIE|0|Que elemento tem o símbolo K?|Potássio|Cálcio|Crómio|Criptónio|Vem de "kalium", em latim.
CIE|0|Que elemento tem o símbolo Ag?|Prata|Ouro|Alumínio|Árgon|Vem de "argentum", em latim.
CIE|0|Que elemento deu o nome ao país Argentina?|Prata|Ouro|Cobre|Estanho|Os exploradores esperavam encontrar muita prata.
CIE|0|Que metal é o mais abundante na crosta terrestre?|Alumínio|Ferro|Cobre|Ouro|Já foi mais valioso do que o ouro.
CIE|0|Que liga metálica é feita de cobre e estanho?|Bronze|Latão|Aço|Solda|O latão é cobre com zinco.
CIE|1|De que é feito sobretudo o vidro comum?|Areia (sílica)|Sal|Argila|Calcário puro|Junta-se soda para a areia derreter a uma temperatura mais baixa.
CIE|0|O que faz o fermento para a massa crescer?|Liberta dióxido de carbono|Liberta oxigénio|Congela a massa|Produz sal|O fermento de padeiro é um fungo.
CIE|0|Porque choramos ao cortar cebola?|Liberta um gás irritante|Tem sal nos gomos|É picante ao toque|Liberta pó|Arrefecer a cebola e usar uma faca afiada ajuda a chorar menos.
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
CIE|1|Que órgão não sente dor, embora seja ele que sente as dores do resto do corpo?|Cérebro|Coração|Fígado|Pele|Por isso há operações ao cérebro feitas com o doente acordado.
CIE|0|Que parte do cérebro coordena o equilíbrio e os movimentos?|Cerebelo|Hipófise|Córtex visual|Hipocampo|O nome significa "pequeno cérebro".
CIE|0|Que parte do cérebro é essencial para formar memórias novas?|Hipocampo|Cerebelo|Tálamo|Bulbo|O nome vem da forma de cavalo-marinho.
CIE|1|Onde fica o osso fémur?|Na coxa|No braço|Na cabeça|Nas costas|É o osso mais comprido do corpo.
CIE|0|Que osso do crânio se mexe quando mastigamos?|Mandíbula|Frontal|Occipital|Parietal|É usada para mastigar e falar.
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
CIE|1|Como se chama a rocha derretida que sai de um vulcão?|Lava|Cinza|Pedra-pomes|Enxofre|Enquanto está debaixo da terra chama-se magma.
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
ART|1|Que arte japonesa cultiva árvores em miniatura?|Bonsai|Ikebana|Origami|Sumo|Ikebana é outra arte japonesa: a dos arranjos de flores.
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
ECR|1|Que animal ruge no início dos filmes da MGM?|Um leão|Um tigre|Um elefante|Uma águia|Vários leões diferentes já fizeram esse papel.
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
ECR|1|Que instrumento de sopro tem uma vara que desliza?|Trombone|Trompete|Tuba|Clarinete|A vara muda o comprimento do tubo e, com ele, a nota.
ECR|1|A que família de instrumentos pertence a flauta transversal, mesmo de metal?|Madeiras|Metais|Cordas|Percussão|O que conta é a forma de produzir o som, não o material.
ECR|1|Em que país a gaita de foles se toca tradicionalmente de kilt?|Escócia|Suíça|Noruega|Grécia|Também há gaiteiros em Portugal, em Trás-os-Montes.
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
DES|0|Em ténis, como se chama o empate a 40?|Deuce|Ace|Break|Match point|Depois é preciso ganhar dois pontos seguidos.
DES|0|Em ténis, como se chama um serviço que o adversário nem toca?|Ás|Volley|Lob|Smash|Em inglês diz-se "ace".
DES|0|Em que tipo de piso se joga Wimbledon?|Relva|Terra batida|Piso duro|Carpete|A relva é cortada a 8 milímetros.
DES|0|De que cor é a terra batida de Roland Garros?|Cor de tijolo|Verde|Azul|Branca|A cor vem de tijolo moído na camada de cima.
DES|0|De que cor tem de ser a roupa dos jogadores em Wimbledon?|Branca|Verde|Roxa|Azul|Só em 2023 as jogadoras passaram a poder usar calções interiores escuros.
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
DES|0|Que canoísta português fez dupla com Emanuel Silva na prata de Londres 2012?|Fernando Pimenta|João Ribeiro|José Carvalho|David Varela|Foi a única medalha portuguesa nesses Jogos.
DES|0|Em que modalidade brilhou o português Nelson Évora?|Triplo salto|Salto à vara|Maratona|Lançamento do peso|Foi campeão olímpico em Pequim 2008.
DES|0|Que treinador português é apelidado de "Special One"?|José Mourinho|Jorge Jesus|Carlos Queiroz|Fernando Santos|O próprio se apresentou assim em Londres, em 2004.
DES|1|No bowling, quantos pinos se tentam derrubar?|10|9|12|8|A versão antiga, o "ninepins", usava nove.
DES|0|Que jogo de pontaria usa um alvo redondo com números de 1 a 20?|Dardos|Tiro com arco|Petanca|Snooker|A ordem dos números castiga a falta de pontaria.
DES|0|No snooker, quanto vale a bola preta?|7|5|10|1|As vermelhas valem um ponto cada.
DES|1|No tiro com arco, de que cor é normalmente o centro do alvo?|Amarelo|Vermelho|Preto|Azul|O centro vale 10 pontos.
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
COM|1|De que parte da planta vem a batata que comemos?|Caule subterrâneo|Raiz|Fruto|Semente|Os "olhos" são gemas que podem rebentar.
COM|0|Que escala mede o picante das malaguetas?|Scoville|Richter|Beaufort|Mohs|Foi criada por um farmacêutico americano em 1912.
COM|0|O que se deve beber para aliviar o ardor de uma malagueta?|Leite|Água|Refrigerante com gás|Chá quente|A caseína do leite ajuda a arrastar a capsaicina.
COM|0|Que especiaria, chamada "ouro negro", atraiu os portugueses até à Índia?|Pimenta|Açafrão|Noz-moscada|Gengibre|Há registos de rendas pagas em grãos de pimenta.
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
COM|1|Que legume tem fama de dar força ao marinheiro Popeye?|Espinafre|Brócolos|Couve|Ervilhas|O espinafre tem ferro, mas o corpo absorve só uma parte.
COM|1|Que cereal é a base da maioria das tortilhas mexicanas?|Milho|Trigo sarraceno|Arroz|Aveia|Os povos antigos coziam o milho com cal.
COM|1|Que cereal se cultiva muitas vezes em campos alagados?|Arroz|Trigo|Centeio|Cevada|A água ajuda a travar as ervas daninhas.
COM|0|De que cereal se faz a broa de Avintes, além do centeio?|Milho|Cevada|Aveia|Arroz|A broa de Avintes é escura e coze muitas horas.
COM|1|De que árvore se tira o xarope que vai nas panquecas do Canadá?|Ácer|Carvalho|Plátano|Pinheiro|São precisos cerca de 40 litros de seiva para um de xarope.
COM|0|Que bebida japonesa em pó verde se bate com uma vassourinha de bambu?|Matcha|Saké|Miso|Kombucha|É usada na cerimónia japonesa do chá.
COM|0|Que pasta japonesa fermentada de soja dá sopa?|Miso|Wasabi|Tahini|Tempeh|Há miso claro e escuro, conforme a fermentação.
COM|1|De que se faz o tahini, usado no húmus?|Sésamo|Amendoim|Grão|Girassol|O nome desta planta aparece no famoso "Abre-te, sésamo".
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
DES|0|De que dois países vem o desporto chamado "pelota basca"?|Espanha e França|Itália e Suíça|Grécia e Turquia|Peru e Chile|A bola pode passar dos 200 km/h.
DES|1|No andebol, quem é o único que pode tocar a bola com os pés na área?|O guarda-redes|O pivô|O lateral|O ponta|A área do guarda-redes está reservada só a ele.
DES|0|Que nome têm as corridas de resistência a pé por montanhas e trilhos?|Trail|Sprint|Corta-mato de pista|Marcha|Na Madeira realiza-se uma prova famosa que atravessa a ilha.
DES|0|Em que disciplina os atletas têm de ter sempre um pé no chão?|Marcha atlética|Corta-mato|Estafeta|Barreiras|Há juízes a vigiar o estilo ao longo do percurso.
GEO|1|Em que país podes ter um pé em cada hemisfério no monumento "Mitad del Mundo"?|Equador|Colômbia|Peru|Panamá|Curiosamente, o GPS mostra que o equador passa um pouco ao lado.
GEO|1|Que enclave belga, dentro dos Países Baixos, tem fronteiras que cortam casas ao meio?|Baarle-Hertog|Vennbahn|Llívia|Büsingen|A porta de entrada decide em que país se considera que a casa fica.
GEO|1|Que vila espanhola está totalmente rodeada por território francês?|Llívia|Olivença|Jaca|Irún|Ficou espanhola porque o tratado cedia aldeias e Llívia era vila.
GEO|0|Que ilha no rio Bidasoa muda de país de seis em seis meses?|Ilha dos Faisões|Ilha da Berlenga|Ilha de Ré|Ilha Verde|França e Espanha partilham-na em turnos.
GEO|0|Em que país fica a cidade de Büsingen, pertencente à Alemanha?|Suíça|Áustria|França|Luxemburgo|É território alemão rodeado de Suíça e usa francos suíços no dia a dia.
GEO|1|Que país tem um exclave chamado Cabinda?|Angola|Moçambique|Congo|Gabão|Está separado do resto do país por uma faixa da R. D. do Congo.
GEO|0|Que sultanato tem o país dividido em duas partes pela Malásia?|Brunei|Omã|Catar|Barém|O distrito de Temburong ficou ligado por uma ponte muito longa em 2020.
GEO|0|Que exclave russo fica entre a Polónia e a Lituânia?|Caliningrado|Murmansk|Pskov|Narva|Antes chamava-se Königsberg e foi a terra do filósofo Kant.
GEO|0|A que estado dos EUA pertence Point Roberts, que por terra só se alcança pelo Canadá?|Washington|Maine|Montana|Vermont|É uma pontinha de península que ficou abaixo do paralelo 49.
GEO|0|Que cidade africana fica em frente a Brazzaville, do outro lado do rio?|Kinshasa|Luanda|Libreville|Bangui|São duas capitais que se veem uma à outra através do rio Congo.
GEO|1|Que duas capitais europeias ficam a cerca de 60 km, junto ao Danúbio?|Viena e Bratislava|Paris e Bruxelas|Lisboa e Madrid|Roma e Atenas|Há barcos rápidos que ligam as duas em pouco mais de uma hora.
GEO|1|Que país é o lar das pirâmides de Teotihuacan?|México|Peru|Guatemala|Colômbia|A Pirâmide do Sol tem mais de 60 metros de altura.
GEO|1|Em que país ficam as linhas de Nazca, desenhos gigantes no deserto?|Peru|Chile|Bolívia|México|Só do alto se percebe bem o macaco e o beija-flor.
GEO|1|Que país tem a "Porta do Inferno", uma cratera de gás que ardeu durante décadas?|Turquemenistão|Cazaquistão|Irão|Azerbaijão|Fica em Darvaza, no deserto de Karakum.
GEO|1|Que país asiático tem as famosas "Colinas de Chocolate"?|Filipinas|Vietname|Malásia|Tailândia|São mais de mil colinas que ficam castanhas na época seca.
GEO|1|Em que país fica a baía de Ha Long, com milhares de ilhotas rochosas?|Vietname|China|Laos|Tailândia|O nome significa algo como "dragão que desce".
GEO|0|Que país asiático tem o lago Inle, onde se rema com uma perna?|Myanmar|Camboja|Laos|Vietname|Assim o pescador fica com as mãos livres para a rede.
GEO|1|Que país tem os terraços de arroz de Banaue, talhados nas montanhas?|Filipinas|Japão|Nepal|Sri Lanka|Foram construídos pelo povo ifugao ao longo de séculos.
GEO|1|Em que país os macacos tomam banho em fontes termais no meio da neve?|Japão|Índia|Islândia|Peru|São os macacos-japoneses de Jigokudani.
GEO|0|Em que país fica Bagan, uma planície com milhares de templos?|Myanmar|Tailândia|Índia|Camboja|Ainda restam mais de dois mil monumentos.
GEO|1|Que país insular asiático era antigamente chamado Ceilão?|Sri Lanka|Maldivas|Taiwan|Filipinas|O chá de Ceilão ainda se vende com o nome antigo.
GEO|1|Que país se chamava antigamente Sião?|Tailândia|Camboja|Vietname|Laos|Os gémeos "siameses" Chang e Eng nasceram lá.
GEO|0|Que país se chamava antigamente Pérsia?|Irão|Iraque|Síria|Turquia|O país pediu aos outros para usarem o nome Irão em 1935.
GEO|0|Que país africano se chamava Abissínia?|Etiópia|Sudão|Eritreia|Quénia|É um dos poucos países africanos que quase nunca foi colonizado.
GEO|0|Como se chamava antigamente o Burkina Faso?|Alto Volta|Alto Níger|Alto Senegal|Alto Nilo|O nome atual quer dizer algo como "terra das pessoas íntegras".
GEO|0|Que país se chamava Daomé até 1975?|Benim|Togo|Gana|Níger|É considerado um dos berços do vodu.
GEO|0|Que país africano se chamava Costa do Ouro antes da independência?|Gana|Guiné|Libéria|Serra Leoa|Foi a primeira colónia subsariana britânica a ficar independente.
GEO|1|Em que país africano fica a enorme cratera de Ngorongoro?|Tanzânia|Namíbia|Botsuana|Zâmbia|É a cratera de um vulcão colapsado, cheia de animais.
GEO|0|Que país africano tem as dunas vermelhas de Sossusvlei?|Namíbia|Argélia|Mali|Somália|Algumas dunas passam os 300 metros de altura.
GEO|0|Em que país fica a cidade de Lalibela, com igrejas escavadas na rocha?|Etiópia|Egito|Eritreia|Sudão|Uma delas, São Jorge, tem a forma de uma cruz vista de cima.
GEO|0|Que país tem um delta que desagua no deserto, o Okavango?|Botsuana|Namíbia|Angola|Zâmbia|A água nunca chega ao mar: evapora-se ou infiltra-se.
GEO|1|Que ilha africana tem árvores gigantes chamadas baobás numa famosa avenida?|Madagáscar|Zanzibar|Maurícia|Sal|A Avenida dos Baobás é um dos postais do país.
GEO|1|Que país africano tem o lago Rosa, o lago Retba?|Senegal|Gâmbia|Mauritânia|Benim|A cor vem de microrganismos que gostam de muito sal.
GEO|0|Que grande mesquita de barro no Mali é rebocada todos os anos pela população?|A de Djenné|A de Meca|A de Córdova|A de Cairuão|O reboco anual é uma festa em que a cidade participa.
GEO|0|Que ilha da África Oriental é conhecida pelo cravinho e outras especiarias?|Zanzibar|Reunião|Socotra|Bioko|Faz parte da Tanzânia.
GEO|0|Que ilha do Iémen tem a estranha árvore "sangue-de-dragão"?|Socotra|Masirah|Kamaran|Perim|A seiva é vermelha e a copa parece um guarda-chuva virado.
GEO|0|Em que país fica a cidade de Fez, com um labirinto de ruelas onde não entram carros?|Marrocos|Tunísia|Argélia|Egito|Os burros ainda transportam mercadorias na medina.
GEO|0|Que país da América Central aboliu o exército em 1948?|Costa Rica|Panamá|Belize|Nicarágua|O dinheiro foi orientado para escolas e saúde.
GEO|0|Que país sul-americano tem duas capitais, Sucre e La Paz?|Bolívia|Paraguai|Peru|Equador|Sucre é a capital constitucional e La Paz a sede do governo.
GEO|0|Em que país fica o rio Caño Cristales, o "rio das cinco cores"?|Colômbia|Peru|Venezuela|Equador|As cores vêm de plantas aquáticas que crescem no leito.
GEO|0|Que lago navegável muito alto fica entre o Peru e a Bolívia?|Titicaca|Poopó|Maracaibo|Nicarágua|Há povos que vivem em ilhas flutuantes feitas de junco.
GEO|0|Em que país fica a mina de sal de Zipaquirá, com uma catedral dentro?|Colômbia|Chile|México|Argentina|Os trabalhadores faziam as suas orações dentro da mina.
GEO|1|Em que país há um "cemitério de comboios" junto a um deserto de sal?|Bolívia|Argentina|Chile|Peru|Fica à saída de Uyuni, com locomotivas enferrujadas.
GEO|0|Que cidade mexicana foi construída sobre um antigo lago e afunda-se aos poucos?|Cidade do México|Guadalajara|Monterrey|Cancún|Alguns edifícios antigos ficaram visivelmente inclinados.
GEO|0|Que país tem uma "Ilha das Bonecas" penduradas nas árvores, em Xochimilco?|México|Cuba|Guatemala|Peru|Conta-se que um homem as juntou em memória de uma menina.
GEO|1|Que cidade tem um bairro chamado Caminito, com casas de todas as cores?|Buenos Aires|Lima|Santiago|Montevideu|As cores vêm de sobras de tinta usadas nos barcos.
GEO|0|Que cidade andina foi capital do Império Inca?|Cusco|Quito|Lima|Arequipa|Diz-se que o nome em quíchua significa "umbigo".
GEO|1|Que ilha das Caraíbas é famosa pelos carros americanos dos anos 50?|Cuba|Jamaica|Barbados|Aruba|Os donos mantêm-nos com peças improvisadas.
GEO|1|Em que cidade os táxis mais famosos são amarelos?|Nova Iorque|Londres|Lisboa|Tóquio|Em 1967 a cidade obrigou os táxis com licença a serem amarelos.
GEO|1|Que cidade é conhecida pelos autocarros vermelhos de dois andares?|Londres|Paris|Berlim|Roma|O modelo clássico chama-se Routemaster.
GEO|0|Como se chama o exame que obriga os taxistas de Londres a decorar ruas?|The Knowledge|The Challenge|The Map|The Route|Pode levar anos a preparar.
GEO|0|Que país europeu tem uma república monástica onde mulheres não podem entrar?|Grécia|Itália|Bulgária|Sérvia|É o Monte Atos.
GEO|0|Em que arquipélago fica Sark, uma ilha onde os carros não são permitidos?|Ilhas do Canal|Ilhas Faroé|Ilhas Aland|Ilhas Órcades|Anda-se a pé, de bicicleta ou de carroça.
GEO|0|Que aldeia neerlandesa é famosa por ter canais em vez de ruas no centro?|Giethoorn|Volendam|Marken|Zaandam|Muitas casas só se alcançam por ponte ou barco.
GEO|0|Em que país fica Hallstatt, uma aldeia à beira de um lago muito fotografada?|Áustria|Suíça|Eslovénia|Alemanha|Chegaram a construir uma cópia da aldeia na China.
GEO|1|Que país tem um hotel de gelo reconstruído todos os invernos em Jukkasjärvi?|Suécia|Noruega|Finlândia|Islândia|O gelo vem do rio Torne.
GEO|0|Que país tem uma cidade mineira onde se vive debaixo do chão, Coober Pedy?|Austrália|Chile|Namíbia|Canadá|Debaixo do chão a temperatura é muito mais suportável.
GEO|0|Em que arquipélago norueguês fica a "arca" de sementes do mundo?|Svalbard|Lofoten|Faroé|Orkney|Está escavada numa montanha gelada para guardar sementes.
GEO|0|Que arquipélago entre a Islândia e a Noruega pertence ao reino da Dinamarca?|Faroé|Shetland|Lofoten|Aland|Há ovelhas que já andaram com câmaras para mapear os caminhos.
GEO|0|Em que país fica a Calçada dos Gigantes, com colunas hexagonais?|Irlanda do Norte|Escócia|País de Gales|Islândia|São cerca de 40 mil colunas de basalto.
GEO|0|Que rua em Dunedin, na Nova Zelândia, é famosa por ser muito íngreme?|Baldwin Street|Lombard Street|Abbey Road|Rambla|Já houve corridas de rebolar bolas por ela abaixo.
GEO|1|Em que cidade dos EUA há uma rua cheia de curvas, a Lombard Street?|São Francisco|Boston|Chicago|Miami|As curvas servem para descer uma colina muito íngreme.
GEO|0|Em que cidade japonesa fica o cruzamento de Shibuya, cheio de gente?|Tóquio|Quioto|Osaka|Kobe|Num só sinal verde podem atravessar milhares de pessoas.
GEO|1|Em que país se conduz pela esquerda?|Japão|Espanha|Brasil|China|Moçambique e o Reino Unido também conduzem pela esquerda.
GEO|0|Que país mudou da esquerda para a direita a conduzir num só dia, em 1967?|Suécia|Noruega|Finlândia|Irlanda|Chamaram-lhe o "Dia H".
GEO|0|Qual destes países vizinhos de Angola e do Malawi conduz pela esquerda?|Zâmbia|Gabão|Camarões|Chade|A herança britânica marca as estradas.
GEO|0|Que país tem as tendas redondas chamadas "ger"?|Mongólia|Butão|Laos|Iémen|A porta costuma virar-se para sul.
GEO|0|Que cidade de arranha-céus de barro, no Iémen, é chamada a "Manhattan do deserto"?|Shibam|Sanaa|Aden|Mukalla|Alguns prédios têm sete ou mais andares de adobe.
GEO|0|Que país tem a maior ilha de areia do mundo, K'gari (Fraser)?|Austrália|Indonésia|Brasil|Índia|Cresce floresta tropical em cima da areia.
GEO|0|Em que país fica a região da Capadócia, com as "chaminés de fadas"?|Turquia|Irão|Grécia|Síria|Há cidades subterrâneas inteiras escavadas na rocha.
GEO|0|Que país tem os pilares de Zhangjiajie, que inspiraram montanhas de um filme?|China|Japão|Coreia do Sul|Vietname|São pilares de arenito altos e cobertos de vegetação.
GEO|0|Que país do Golfo criou ilhas artificiais em forma de palmeira?|Emirados Árabes Unidos|Catar|Kuwait|Omã|A Palm Jumeirah vê-se bem em fotografias aéreas.
GEO|1|Em que cidade fica o Burj Khalifa, o edifício mais alto do mundo ao abrir em 2010?|Dubai|Doha|Riade|Cairo|Tem mais de 800 metros de altura.
GEO|1|Que cidade tem uma estátua de uma Pequena Sereia sentada numa rocha?|Copenhaga|Oslo|Estocolmo|Helsínquia|A sereia vem de um conto de Andersen.
GEO|1|Em que cidade belga fica o "Manneken Pis", o menino a fazer chichi?|Bruxelas|Antuérpia|Bruges|Gante|Tem um guarda-roupa com centenas de fatos.
GEO|1|Em que cidade fica o Atomium, um átomo de ferro gigante?|Bruxelas|Berlim|Genebra|Viena|Foi construído para a Exposição de 1958.
GEO|1|Que cidade tem a Ópera com telhados em forma de velas?|Sydney|Auckland|Singapura|Vancouver|O arquiteto era dinamarquês, Jørn Utzon.
GEO|1|Que cidade tem as famosas Portas de Brandeburgo?|Berlim|Munique|Hamburgo|Viena|Durante o muro, ficavam numa zona fechada.
GEO|1|Em que cidade fica a Praça Vermelha e a catedral de cúpulas coloridas?|Moscovo|Quieve|Minsk|São Petersburgo|A praça chamava-se "Vermelha" por uma palavra que também queria dizer bonita.
GEO|0|Que grande estátua de Buda, escavada numa falésia, fica em Leshan?|China|Tailândia|Japão|Sri Lanka|Tem cerca de 71 metros de altura.
GEO|0|Em que país fica Borobudur, o enorme templo budista?|Indonésia|Malásia|Índia|Camboja|Fica na ilha de Java.
GEO|0|Que cidade indiana é chamada a "Cidade Cor-de-Rosa"?|Jaipur|Jodhpur|Udaipur|Agra|O centro foi pintado para receber um príncipe britânico em 1876.
GEO|0|Que cidade marroquina é famosa pelas casas pintadas de azul?|Chefchaouen|Essaouira|Meknès|Ouarzazate|Fica nas montanhas do Rif.
GEO|0|Que ilha grega é conhecida pelas casas brancas e cúpulas azuis numa caldeira?|Santorini|Rodes|Creta|Corfu|A ilha é o que resta de um grande vulcão.
GEO|1|Em que ilha ficam as piscinas naturais de lava de Porto Moniz?|Madeira|Terceira|Santa Maria|Porto Santo|A lava criou tanques que o mar enche.
GEO|0|Que ilha dos Açores tem o queijo de São Jorge e as fajãs junto ao mar?|São Jorge|Flores|Corvo|Faial|As fajãs são terrenos planos formados por derrocadas ou lava.
GEO|1|Qual é a ilha mais pequena dos Açores?|Corvo|Graciosa|Flores|Santa Maria|Tem pouco mais de 400 habitantes.
GEO|0|Em que ilha dos Açores há o vulcão dos Capelinhos, que aumentou a ilha?|Faial|Pico|Terceira|São Miguel|A erupção de 1957 e 1958 cobriu o farol de cinzas.
GEO|0|Que aldeia portuguesa do Gerês foi submersa por uma barragem?|Vilarinho das Furnas|Sistelo|Piódão|Monsanto|Reaparece quando a água desce muito.
GEO|1|Que aldeia portuguesa é famosa por ter casas entre rochedos gigantes?|Monsanto|Óbidos|Marvão|Monsaraz|Há casas em que o telhado é um único pedregulho.
GEO|0|Que aldeia portuguesa é feita quase toda de xisto, em anfiteatro, na serra do Açor?|Piódão|Sortelha|Castelo Rodrigo|Almeida|As portas azuis fazem contraste com o xisto escuro.
GEO|1|Que vila portuguesa é famosa por ondas gigantes?|Nazaré|Peniche|Sines|Ericeira|Um canhão submarino ajuda a fazer crescer as ondas.
GEO|0|Em que rio fica a barragem do Alqueva?|Guadiana|Tejo|Sado|Douro|Criou um dos maiores lagos artificiais da Europa.
GEO|0|Que cidade alentejana junto a Espanha tem fortificações em forma de estrela?|Elvas|Beja|Tomar|Leiria|Elvas tem um enorme aqueduto e fortificações classificadas.
GEO|0|Que país se liga à Dinamarca pela ponte-túnel de Øresund?|Suécia|Noruega|Alemanha|Polónia|Metade é ponte e metade é túnel, com uma ilha artificial a unir.
GEO|1|Por baixo de que braço de mar passa o túnel entre Inglaterra e França?|Canal da Mancha|Simplon|Gotardo|Seikan|Abriu em 1994.
GEO|0|Que país tem o túnel de Seikan, que liga duas das suas ilhas por baixo do mar?|Japão|Indonésia|Filipinas|Itália|Liga Honshu a Hokkaido.
GEO|0|Que país tem a ilha Kiritimati, das primeiras a ver o Ano Novo?|Quiribáti|Samoa|Tonga|Fiji|Algumas ilhas estão 14 horas à frente de Londres.
GEO|0|Que país do Pacífico saltou um dia do calendário em 2011?|Samoa|Fiji|Vanuatu|Palau|Passou para o outro lado da linha de data, mais perto da Austrália.
GEO|1|Que ilha tem o nome de um dia festivo, descoberta no Natal de 1643?|Ilha do Natal|Ilha da Páscoa|Ilha de Ascensão|Ilha de Reis|Milhões de caranguejos vermelhos atravessam-na todos os anos.
GEO|0|Que território britânico é a ilha mais remota com aldeia, no Atlântico Sul?|Tristão da Cunha|Santa Helena|Bermudas|Malvinas|Tem o nome de um navegador português.
GEO|0|Qual é o nome do ponto do oceano mais afastado de qualquer terra?|Ponto Nemo|Ponto Zero|Polo Gelado|Abismo Azul|O nome vem do capitão de "Vinte Mil Léguas Submarinas".
GEO|0|Que linha no mapa separa, mais ou menos, um dia do outro?|Linha de Data|Meridiano zero|Equador|Trópico de Câncer|Atravessa o Pacífico e faz ziguezagues para evitar ilhas.
GEO|0|Que mapa antigo faz a Gronelândia parecer do tamanho de África?|Projeção de Mercator|Mapa de Peters|Carta estelar|Mapa de relevo|Na realidade, África é cerca de 14 vezes maior.
GEO|1|Nos mapas, em que direção costuma ficar o topo?|Norte|Sul|Este|Oeste|Muitos mapas medievais tinham o leste no topo.
GEO|0|Que palavra vem de colocar o Oriente no topo dos mapas?|Orientar|Nortear|Desviar|Mapear|"Orientar-se" é, à letra, voltar-se para o oriente.
GEO|0|Que cor costuma representar a altitude mais baixa num mapa físico?|Verde|Castanho|Branco|Roxo|O castanho marca as montanhas e o branco a neve.
GEO|0|Em que país a capital foi mudada para uma cidade construída de raiz em 1991, Abuja?|Nigéria|Gana|Camarões|Níger|Antes a capital era Lagos.
GEO|0|Que país asiático mudou a capital para Naypyidaw, construída no interior?|Myanmar|Laos|Malásia|Camboja|A cidade tem avenidas muito largas e quase sem trânsito.
GEO|0|Que cidade da Costa do Marfim é a capital oficial, embora não a maior?|Yamoussoukro|Abidjã|Bouaké|Korhogo|Tem uma das maiores igrejas do mundo.
GEO|0|Qual é a capital da Tanzânia?|Dodoma|Dar es Salaam|Arusha|Mwanza|Muita gente pensa que é Dar es Salaam, a maior cidade.
GEO|1|Que país tem a capital chamada Jacarta, que se está a afundar?|Indonésia|Malásia|Filipinas|Índia|O país começou a construir uma nova capital em Bornéu.
GEO|0|Qual é a capital do Cazaquistão, famosa pelas construções futuristas?|Astana|Almaty|Bishkek|Tashkent|A cidade já mudou de nome várias vezes.
GEO|0|Que mar não tem ligação natural ao oceano e é alimentado sobretudo pelo Volga?|Cáspio|Negro|Vermelho|Báltico|É tão grande que se chama mar, mas é um lago.
GEO|0|Qual destes rios corre para o norte e desagua no Ártico?|Lena|Mekong|Indo|Zambeze|Os grandes rios siberianos correm para norte.
GEO|0|Que rio nasce no Tibete e acaba num grande delta no Vietname?|Mekong|Ganges|Irauádi|Yalu|Tem um dos peixes de água doce maiores do mundo.
GEO|1|Que país é famoso pelos mercados flutuantes, com vendas de barco para barco?|Tailândia|Mongólia|Nepal|Jordânia|O de Damnoen Saduak fica perto de Banguecoque.
GEO|0|Em que país fica a ponte de raízes vivas de Meghalaya?|Índia|Nepal|Butão|Laos|O povo khasi guia as raízes de figueiras durante anos.
GEO|0|Em que cidade há estações de metro que parecem palácios, com lustres?|Moscovo|Londres|Paris|Nova Iorque|Algumas estações têm mármore e mosaicos.
GEO|0|Em que país fica Uluru, o enorme rochedo vermelho no meio do deserto?|Austrália|Namíbia|Chile|México|É sagrado para o povo anangu, e subir lá está proibido.
GEO|0|Em que país fica a cidade de Kandy, com o templo do Dente de Buda?|Sri Lanka|Tailândia|Índia|Myanmar|Todos os anos há uma grande procissão com elefantes enfeitados.
GEO|0|Que ilha indonésia é o lar dos dragões-de-komodo?|Komodo|Bali|Sumatra|Java|São os maiores lagartos do mundo.
GEO|0|Que país da Ásia Central tem o lago Issyk-Kul, que quase não gela?|Quirguistão|Tajiquistão|Mongólia|Afeganistão|O nome significa "lago quente".
GEO|0|Que país da América do Sul tem o enorme Pantanal, além de Bolívia e Paraguai?|Brasil|Argentina|Peru|Uruguai|É uma das maiores zonas húmidas do planeta.
GEO|1|Em que ilha vive o lémure de cauda anelada?|Madagáscar|Bornéu|Sumatra|Cuba|Gosta de apanhar sol sentado, de braços abertos.
HIS|1|Na Idade Média, muitas vezes usava-se um prato feito de quê?|Pão|Palha|Couro|Folhas|O "trencher" de pão duro podia comer-se no fim ou dar-se aos pobres.
HIS|1|Na Europa, o que foi moda usar na cabeça nos séculos XVII e XVIII?|Perucas|Turbantes|Penas de avestruz|Capacetes|Empoavam-nas com farinha ou amido.
HIS|0|Que material se usava para fazer as antigas penas de escrever?|Penas de ganso|Espinhos|Bambu só|Ossos de peixe|A ponta era endurecida e cortada à faca.
HIS|1|Antes da borracha, o que se usava para apagar traços a lápis?|Miolo de pão|Cinza|Sal|Algodão|O químico Priestley notou que a borracha apagava, em 1770.
HIS|0|Que animal deu o nome à unidade "cavalo-vapor"?|Cavalo|Boi|Burro|Mula|James Watt usou-a para vender máquinas a quem usava cavalos.
HIS|0|Que tempero está na origem da palavra "salário"?|Sal|Pimenta|Açafrão|Mostarda|Já a ideia de que os soldados romanos eram pagos em sal não está provada.
HIS|1|Como comiam os romanos ricos nos grandes banquetes?|Deitados|De pé|De cócoras|Em cadeiras altas|Nos banquetes reclinavam-se em leitos à volta da mesa.
HIS|0|Que cor era tão cara em Roma que ficou associada a imperadores?|Púrpura|Verde|Amarelo|Cinzento|O corante vinha de um molusco: eram precisos milhares.
HIS|0|De que inseto se extraía o vermelho "carmim"?|Cochonilha|Joaninha|Formiga|Escaravelho|Os povos da América já a criavam antes dos europeus chegarem.
HIS|0|Que rocha azul era moída para fazer o azul ultramarino?|Lápis-lazúli|Turquesa|Safira|Ametista|Vinha sobretudo do Afeganistão e valia mais que ouro.
HIS|1|Que fruta era tão rara na Europa que se alugava para enfeitar festas?|Ananás|Maçã|Pera|Uva|Na Inglaterra do século XVIII um ananás era sinal de riqueza.
HIS|0|Que planta, hoje na cozinha italiana, se pensou ser venenosa na Europa?|Tomate|Cebola|Alho|Couve|É parente da beladona, o que lhe deu má fama.
HIS|0|Quem convenceu os franceses a comer batata, guardando-a com soldados?|Parmentier|Pasteur|Diderot|Voltaire|A guarda despertava a curiosidade e as pessoas levavam batatas.
HIS|1|Que doce feito de cacau os astecas bebiam sem açúcar?|Chocolate|Gelado|Caramelo|Marmelada|Juntavam-lhe malagueta.
HIS|0|Que palavra portuguesa veio do árabe e quer dizer "se Deus quiser"?|Oxalá|Saudade|Adeus|Bravo|Vem de "law sha' Allah".
HIS|0|Que prefixo árabe aparece em "almofada", "alface" e "azeite"?|al-|in-|de-|re-|É o artigo definido árabe.
HIS|0|Que numeração usamos hoje, levada para a Europa pelos árabes?|Indo-arábica|Romana|Grega|Maia|Nasceu na Índia.
HIS|1|Como aparece o número 4 em muitos relógios com numeração romana?|IIII|IIX|VI|IIV|É a forma tradicional dos relojoeiros, em vez de IV.
HIS|0|Em que base contavam os maias?|Base 20|Base 10|Base 2|Base 12|Contavam com dedos das mãos e dos pés.
HIS|0|De onde vem o costume de dividir a hora em 60 minutos?|Babilónios|Romanos|Vikings|Incas|Usavam um sistema de base 60.
HIS|0|Que povo criou um calendário de 365 dias dividido em 12 meses de 30?|Egípcios|Celtas|Hunos|Fenícios|Os 5 dias restantes eram de festa.
HIS|0|Quantos dias foram "saltados" em 1582 ao adotar o calendário gregoriano?|10|2|30|100|Em Portugal, ao 4 de outubro seguiu-se o 15.
HIS|0|Que mês tem "oito" no nome mas é o décimo do ano?|Outubro|Maio|Julho|Junho|No antigo calendário romano o ano começava em março.
HIS|1|Na China antiga, que bicho dava a seda?|Bicho-da-seda|Aranha|Grilo|Abelha|Um casulo pode ter um fio de centenas de metros.
HIS|0|Que objeto inventado na China servia primeiro para afastar maus espíritos com estrondo?|Foguete de bambu|Espelho|Sino|Leque|O bambu a arder estalava, antes da pólvora.
HIS|0|Que material os chineses usavam para escrever antes do papel?|Tiras de bambu|Papiro|Pergaminho|Ardósia|Os rolos eram atados com cordão.
HIS|1|Onde surgiu primeiro o dinheiro de papel?|China|Japão|Índia|Coreia|Marco Polo ficou espantado com as notas de papel.
HIS|0|Que conchas serviram de dinheiro em África e na Ásia?|Búzios cauri|Vieiras|Ostras|Mexilhões|O nome científico guarda a ideia de moeda: "moneta".
HIS|0|Que ilha do Pacífico usava enormes discos de pedra como dinheiro?|Yap|Fiji|Guam|Tonga|As pedras ficavam no sítio; só mudava o dono.
HIS|1|Que animal chegou a ser oferecido a um Papa por D. Manuel I?|Um elefante|Um urso|Um camelo|Um leão-marinho|Chamava-se Hanno e era a sensação de Roma.
HIS|0|Que animal de D. Manuel I inspirou uma gravura de Dürer?|Rinoceronte|Girafa|Zebra|Crocodilo|Dürer nunca o viu: desenhou-o a partir de uma descrição.
HIS|1|Na Idade Média, que animais chegaram a ser julgados em tribunal?|Porcos|Golfinhos|Pinguins|Cangurus|Há processos contra porcos, ratos e até insetos.
HIS|0|Que ave levava mensagens nas duas guerras mundiais?|Pombo-correio|Corvo|Falcão|Andorinha|Alguns receberam medalhas.
HIS|1|Que cão do Alasca ficou famoso por levar um soro até Nome em 1925?|Balto|Laika|Hachiko|Lassie|Tem uma estátua no Central Park.
HIS|1|Que cão japonês esperou anos pelo dono numa estação?|Hachiko|Balto|Rex|Togo|A estação de Shibuya tem uma estátua em sua honra.
HIS|1|A que presidente dos EUA deve o nome o urso "Teddy"?|Theodore Roosevelt|Abraham Lincoln|John Kennedy|George Washington|Numa caçada, recusou abater um urso amarrado.
HIS|1|Os brinquedos LEGO nasceram em que país?|Dinamarca|Suécia|Alemanha|Holanda|O nome vem de "leg godt", brincar bem.
HIS|1|Que brinquedo era, na origem, um limpador de papel de parede?|Plasticina de modelar|Ioiô|Peão|Frisbee|O Play-Doh começou como produto de limpeza.
HIS|0|Que objeto redondo começou em parte como forma de tarte atirada no ar?|Frisbee|Bambolé|Pião|Diabolô|O nome vem das tartes Frisbie.
HIS|0|Que alimento foi inventado ao deixar uma bebida de fruta com pau ao frio?|Gelado de pau|Chupa-chupa|Gomas|Pipocas|Um menino de 11 anos, Frank Epperson.
HIS|1|Que eletrodoméstico nasceu quando um engenheiro viu um chocolate derreter?|Micro-ondas|Forno a lenha|Torradeira|Frigorífico|Percy Spencer trabalhava com radares.
HIS|1|Que invenção saiu de umas sementes agarradas ao pelo de um cão?|Velcro|Fecho de correr|Alfinete|Elástico|George de Mestral olhou para os carrapiços ao microscópio.
HIS|0|Que cola fraca acabou a dar origem a papelinhos amarelos?|Post-it|Fita-cola|Lacre|Selo|A cola parecia um fracasso até alguém a usar como marcador de livros.
HIS|1|Qual destas coisas se inventou primeiro?|A roda|O telefone|A bicicleta|O avião|A roda tem mais de cinco mil anos.
HIS|1|Antes dos carros, o que era um grande problema de sujidade nas cidades?|Estrume de cavalo|Fumo de gasolina|Plástico|Pastilhas|Havia milhares de cavalos a trabalhar em cada grande cidade.
HIS|1|Antes dos frigoríficos, como se conservava muitas vezes a carne?|Salgada ou fumada|Embrulhada em papel|Pintada|Enterrada em areia molhada|O bacalhau salgado é um exemplo.
HIS|1|Que profissão acendia os candeeiros de rua a gás ao entardecer?|Acendedor|Aguadeiro|Amolador|Pregoeiro|Usava uma vara comprida com uma chama.
HIS|1|Que profissão vendia água pelas ruas antes da água canalizada?|Aguadeiro|Carvoeiro|Leiteiro|Almocreve|Em Lisboa muitos eram galegos.
HIS|1|Quem passava na rua com uma gaita a anunciar que afiava facas?|Amolador|Padeiro|Ardina|Sapateiro|Ainda há quem diga que o apito traz chuva.
HIS|1|Como se chamava o jovem que vendia jornais na rua a gritar?|Ardina|Moço de fretes|Arrais|Meirinho|Muitos eram crianças.
HIS|0|Que profissão antes das telecomunicações automáticas ligava as chamadas à mão?|Telefonista|Telegrafista|Estafeta|Arauto|Usavam cabos para ligar uma linha à outra.
HIS|0|Que nome tinha a pessoa que lia em voz alta aos operários de tabaco em Cuba?|Leitor de fábrica|Pregoeiro|Escriba|Arauto|Eram muitas vezes os próprios operários que lhe pagavam.
HIS|0|No século XIX, com que se iluminavam muitas casas antes da eletricidade?|Candeeiro a petróleo|Lanterna LED|Néon|Lâmpada de sódio|Também se usava azeite e sebo.
HIS|0|Que óleo, tirado de um animal marinho, iluminou muitas lâmpadas?|Óleo de baleia|Óleo de foca-monge|Óleo de atum|Óleo de polvo|A procura quase levou algumas espécies à extinção.
HIS|1|Como se chamavam as carroças puxadas por cavalos que levavam correio e pessoas?|Diligências|Trenós|Liteiras|Quadrigas|Paravam em estações para mudar os cavalos.
HIS|1|Como se chamava a cadeira fechada carregada por homens para transportar ricos?|Liteira|Carroça|Charrete|Trenó|Algumas iam entre duas mulas.
HIS|1|O que é uma ampulheta?|Relógio de areia|Candeia|Medidor de vento|Balança antiga|Nos navios media-se o tempo em turnos com ampulhetas.
HIS|0|Que instrumento com sombra media as horas na Antiguidade?|Relógio de sol|Metrónomo|Barómetro|Bússola|Não funciona de noite nem com nuvens.
HIS|1|Os navios mediam a velocidade com uma corda cheia de quê?|Nós|Sinos|Penas|Moedas|Daí a unidade "nó".
HIS|0|Que aparelho grego, achado num naufrágio, calculava posições de astros?|Mecanismo de Anticítera|Astrolábio de Ulug|Ábaco|Roda de Heron|Tem engrenagens de bronze com mais de dois mil anos.
HIS|1|Os incas não tinham cavalos. Que animal usavam para carregar?|Lama|Camelo|Burro|Elefante|As lamas cuspem quando se irritam.
HIS|0|Como se chamavam os mensageiros incas que corriam em revezamento?|Chasquis|Curacas|Yanas|Amautas|Passavam mensagens por milhares de quilómetros.
HIS|0|Como se chamavam os "jardins flutuantes" agrícolas dos astecas?|Chinampas|Terraços|Qanats|Polderes|Alguns ainda existem em Xochimilco.
HIS|0|Que jogo de bola jogavam os povos mesoamericanos?|Passar a bola por um anel|Bater com raquetes|Chutar para balizas|Lançar ao cesto|A bola era de borracha maciça e pesada.
HIS|0|Que povo esculpiu cabeças de pedra gigantes no México?|Olmecas|Toltecas|Zapotecas|Mixtecas|Algumas pesam dezenas de toneladas.
HIS|1|Como se chamam as estátuas gigantes da Ilha da Páscoa?|Moai|Tiki|Totem|Menir|Muitas têm o corpo enterrado.
HIS|0|Que povo atravessou o Pacífico guiado pelas estrelas e pelas ondas?|Polinésios|Fenícios|Gregos|Celtas|Liam também o voo das aves para achar terra.
HIS|0|Que antiga civilização já tinha ruas com esgotos há 4000 anos, na Ásia do Sul?|Do vale do Indo|Hitita|Fenícia|Celta|Mohenjo-daro era uma das suas cidades.
HIS|0|Que civilização africana construiu a Grande Zimbabué em pedra sem argamassa?|Povos xona|Romanos|Árabes|Portugueses|O país Zimbabué tirou o nome destas ruínas.
HIS|0|Que rei do Mali ficou famoso por distribuir tanto ouro no Cairo?|Mansa Musa|Sundiata|Shaka|Menelik|O ouro foi tanto que o preço caiu durante anos.
HIS|0|Que cidade do Mali foi centro de manuscritos e sábios?|Timbuktu|Gao|Kano|Zanzibar|Famílias guardaram manuscritos durante séculos.
HIS|0|Que rainha africana resistiu aos portugueses no século XVII em Angola?|Njinga|Amina|Makeda|Ranavalona|Conta-se que, numa reunião, uma pessoa do seu séquito lhe serviu de cadeira.
HIS|0|Que rei dos zulus reformou o seu exército no início do século XIX?|Shaka|Menelik|Cetewayo|Samori|Usava lanças curtas para o combate próximo.
HIS|0|Que imperador da Etiópia venceu os italianos em Adwa, em 1896?|Menelik II|Haile Selassie|Teodoro II|Lalibela|Foi uma vitória rara contra um exército europeu.
HIS|0|Que conferência dividiu África entre potências europeias, em 1884 e 1885?|Conferência de Berlim|Congresso de Viena|Tratado de Versalhes|Conferência de Ialta|Muitas fronteiras retas vêm dessa época.
HIS|0|Que país africano foi fundado por antigos escravos vindos dos EUA?|Libéria|Senegal|Guiné|Gabão|A capital, Monróvia, homenageia o presidente Monroe.
HIS|0|Que dinastia construiu boa parte da Grande Muralha que hoje visitamos?|Ming|Tang|Han só|Song|Usaram muito tijolo nos troços perto de Pequim.
HIS|0|Que comida era misturada na argamassa de muros chineses antigos?|Arroz glutinoso|Massa|Soja|Batata|O amido deixava a argamassa muito resistente.
HIS|0|Que cidade imperial em Pequim era vedada ao povo?|Cidade Proibida|Palácio de Verão|Templo do Céu|Praça Tiananmen|Tem milhares de divisões.
HIS|0|Que almirante chinês fez grandes viagens até África no século XV?|Zheng He|Sun Tzu|Kublai Khan|Lao Tsé|Levou uma girafa para a corte chinesa.
HIS|0|Que período fechou o Japão a quase todos os estrangeiros?|Sakoku|Meiji|Heian|Jomon|Os holandeses comerciavam numa ilhota em Nagasáqui.
HIS|0|Que capital antiga do Japão antecedeu Tóquio?|Quioto|Osaka|Nagasáqui|Hiroxima|O nome Tóquio quer dizer "capital do leste".
HIS|1|Que arma tradicional usavam os samurais, de lâmina curva?|Katana|Cimitarra|Florete|Gládio|Forjar uma podia levar muitos dias.
HIS|0|Que rei indiano, depois de uma guerra sangrenta, adotou o budismo?|Asoka|Akbar|Babur|Shivaji|Mandou gravar mensagens em pilares de pedra.
HIS|0|Para quem mandou o imperador Shah Jahan construir o Taj Mahal?|Para a sua esposa|Para a sua mãe|Para o seu pai|Para um santo|Mumtaz Mahal morreu a dar à luz.
HIS|0|Que jogo de tabuleiro teve origem na Índia, antes de chegar à Europa?|Xadrez|Damas chinesas|Monopólio|Dominó|Começou como "chaturanga".
HIS|0|Que jogo de tabuleiro antigo, encontrado em Ur, ainda se consegue jogar?|Jogo Real de Ur|Go|Mahjong|Ludo moderno|As regras foram decifradas em tabuletas.
HIS|0|Que jogo egípcio antigo aparece em pinturas de túmulos?|Senet|Mancala|Gamão moderno|Damas|Tutankhamon tinha vários.
HIS|0|O que punham os egípcios nos olhos para os proteger do sol?|Traço preto (kohl)|Sumo de limão|Mel|Cinza branca|Usavam-no homens e mulheres.
HIS|0|O que raparam os antigos egípcios como sinal de luto pelo gato?|Sobrancelhas|Cabeça toda|Braços|Pernas|Conta-o Heródoto.
HIS|1|Que instrumento usavam os escribas egípcios para escrever?|Cana afiada|Caneta de tinta|Lápis|Giz|A tinta preta vinha da fuligem.
HIS|0|Que alimento, achado em túmulos egípcios, quase não se estraga?|Mel|Leite|Pão|Peixe|Tem muito açúcar e pouca água.
HIS|1|Como se chamava o mercado e praça central de uma cidade grega?|Ágora|Fórum|Acrópole|Anfiteatro|A "agorafobia" vem daí.
HIS|0|E o equivalente romano da ágora?|Fórum|Coliseu|Circo|Termas|Era o coração da política e do comércio.
HIS|1|Onde os romanos iam tomar banho e conviver?|Termas|Fontes da rua|Rios|Aquedutos|Havia salas frias, mornas e quentes.
HIS|0|Que material romano duradouro ainda aguenta o Panteão de Roma?|Betão romano|Aço|Tijolo de vidro|Gesso|A cúpula é de betão sem armação de ferro.
HIS|0|Que povo tinha "Valhalla" como paraíso dos guerreiros?|Vikings|Celtas|Gregos|Hunos|Quem não morria em combate ia para outros lugares.
HIS|1|Como se chamam as letras usadas pelos vikings?|Runas|Hieróglifos|Cirílico|Ideogramas|Gravavam-nas em pedra e madeira.
HIS|0|Que rei dinamarquês deu nome ao "Bluetooth"?|Harald Dente-Azul|Canuto|Erik o Vermelho|Olavo|O logótipo junta as suas iniciais em runas.
HIS|0|Que explorador nórdico chamou "Gronelândia" (terra verde) para atrair colonos?|Erik, o Vermelho|Leif Erikson|Harald|Ragnar|A publicidade funcionou.
HIS|0|Na Idade Média, o que ganhava um cavaleiro quando era investido?|Esporas|Coroa|Cetro|Anel de ouro|"Ganhar as esporas" ainda significa mostrar mérito.
HIS|0|Como se chamava a parte de um castelo mais forte, a última defesa?|Torre de menagem|Barbacã|Ameia|Poterna|Aí vivia muitas vezes o senhor.
HIS|0|Que abertura no cimo da muralha deixava atirar coisas sobre os atacantes?|Matacães|Seteiras|Ameias|Arcos|Também se usavam areia e água quente.
HIS|0|O que quer dizer à letra "couvre-feu", recolher obrigatório em francês?|Cobrir o fogo|Fechar as portas|Guardar o gado|Tocar um sino só de festa|Dele vem a palavra inglesa "curfew".
HIS|0|Que profissão tinha nos reis a missão de fazer rir e dizer verdades?|Bobo|Arauto|Camareiro|Pajem|Podia dizer coisas que outros não ousavam.
HIS|1|Que talher demorou séculos a ser aceite no norte da Europa?|O garfo|A colher|A faca|A concha|Muitos achavam-no um luxo exagerado.
HIS|0|Que arquiduque, irmão de um imperador austríaco, reinou no México?|Maximiliano|Ferdinando|Leopoldo|Rodolfo|Foi fuzilado em 1867.
HIS|0|Que país sul-americano perdeu a saída para o mar numa guerra com o Chile?|Bolívia|Paraguai|Peru|Equador|A Bolívia ainda tem marinha, no lago Titicaca.
HIS|0|Que herói é chamado "o Libertador" de vários países sul-americanos?|Simón Bolívar|Che Guevara|Zapata|Tupac Amaru|A Bolívia tem o nome em sua honra.
HIS|0|Que último imperador inca foi capturado por Pizarro?|Atahualpa|Huascar|Manco|Pachacuti|Ofereceu encher uma sala de ouro pelo resgate.
HIS|0|Que último imperador asteca deu nome a muitas ruas do México?|Cuauhtémoc|Moctezuma I|Itzcóatl|Nezahualcóyotl|Hoje é visto como herói nacional.
HIS|0|Que país ofereceu um pinheiro à Grã-Bretanha todos os Natais desde 1947?|Noruega|Finlândia|Canadá|Suíça|Agradece o apoio durante a Segunda Guerra.
HIS|0|Que tratado de 1703 abriu o mercado inglês aos vinhos portugueses?|Methuen|Windsor|Utreque|Zamora|Abriu o mercado inglês aos vinhos portugueses.
HIS|0|O que usavam os marinheiros nas viagens longas em vez de pão fresco?|Biscoito duro|Massa fresca|Fruta verde|Queijo fresco|Às vezes vinha com bichos.
HIS|0|Em que país o Grande Canal, escavado há séculos, ainda transporta mercadorias?|China|Egito|Índia|Irão|Liga Pequim a Hangzhou.
HIS|0|Que fibra tem o nome que vem do árabe "al-qutun"?|Algodão|Seda|Linho|Lã|Daí também o inglês "cotton".
HIS|1|Antes dos selos, quem costumava pagar o correio em Inglaterra?|Quem recebia a carta|Quem a escrevia|O rei|O carteiro|O selo, de 1840, passou o custo para quem envia.
HIS|0|Que país criou o primeiro selo postal, o "Penny Black"?|Reino Unido|França|Portugal|Estados Unidos|Tem o rosto da rainha Vitória.
HIS|0|Que aparelho antigo, de manivela, permitia ouvir discos sem eletricidade?|Gramofone|Rádio|Telégrafo|Walkman|A corneta amplificava o som.
HIS|0|Como se chamava a primeira rede que deu origem à internet?|ARPANET|Ethernet|Minitel|Teletexto|A primeira mensagem, em 1969, ficou a meio.
HIS|0|Que grande navio da Coroa sueca afundou logo na primeira viagem, em 1628?|Vasa|Victory|Mayflower|Santa Maria|Foi resgatado séculos depois e está num museu em Estocolmo.
NAT|0|Que som fazem muitas vezes os suricatas sentinelas quando está tudo calmo?|Um pio baixo e repetido|Um rugido|Um assobio de alarme|Um latido forte|Chamam-lhe o "canto da sentinela": diz aos outros que podem comer descansados.
NAT|1|O que oferecem alguns machos de golfinho às fêmeas para as impressionar?|Esponjas, algas ou paus|Pérolas|Pedras quentes|Penas|Foi observado em golfinhos-corcunda australianos e em botos da Amazónia.
NAT|0|Que usam alguns golfinhos para proteger o focinho ao procurar comida no fundo?|Uma esponja marinha|Uma concha|Um coral|Uma alga|Em Shark Bay, na Austrália, a técnica passa sobretudo de mãe para filha.
NAT|1|Que fazem as crias de elefante para se acalmarem, como os bebés?|Chupam a tromba|Roem as orelhas|Batem com a cauda|Fecham um olho|É o equivalente a um bebé a chupar no dedo.
NAT|0|Como consegue um elefante ouvir chamamentos muito distantes, além dos ouvidos?|Sente vibrações pelas patas|Pelas presas|Pela cauda|Pelos olhos|Os infrassons também se propagam pelo solo.
NAT|1|Como reconhecem os golfinhos-roazes uns aos outros pelo som?|Cada um tem um assobio próprio|Pelo ritmo dos saltos|Por estalos da cauda|Pelo cheiro da água|O "assobio-assinatura" funciona quase como um nome.
NAT|0|Que ave tem um papo que incha como um balão vermelho para namorar?|Fragata|Gaivota|Cisne|Coruja|Os machos podem ficar com o papo inchado durante muito tempo.
NAT|1|Que ave marinha mostra os pés azuis numa dança para namorar?|Atobá-de-patas-azuis|Gaivota-real|Pelicano|Albatroz|Quanto mais vivo o azul, mais saudável costuma estar.
NAT|0|Que ave faz barulho de tambor com "baquetas" de pau para namorar?|Cacatua-das-palmeiras|Pica-pau|Arara|Tucano|Os machos preparam a própria baqueta antes de tocar em troncos ocos.
NAT|1|Que ave recém-nascida segue o primeiro ser que se move como se fosse a mãe?|Ganso|Cuco|Pinguim|Pica-pau|Konrad Lorenz estudou este fenómeno, chamado impressão.
NAT|0|Como se chama a "papa" que os pombos produzem para alimentar as crias?|Leite de papo|Geleia real|Melada|Néctar|É produzida no papo, tanto pela mãe como pelo pai.
NAT|0|Que ave dorme muitas vezes apoiada numa só pata?|Flamingo|Avestruz|Pavão|Kiwi|Encolher uma pata ajuda a poupar calor.
NAT|0|Que ave esconde milhares de sementes e se lembra de muitos esconderijos?|Quebra-nozes|Andorinha|Melro|Cuco|Algumas espécies recuperam sementes meses depois, mesmo sob a neve.
NAT|0|Que ave usa pontas de cigarro no ninho, o que parece afastar parasitas?|Pardais e tentilhões|Águia|Cisne|Flamingo|Observado em cidades do México: a nicotina afasta ácaros.
NAT|1|Que ave constrói o ninho com bolas de lama sob os beirais?|Andorinha|Cuco|Melro|Coruja|Um ninho pode levar mais de mil bolinhas de lama.
NAT|1|Qual destas aves não constrói ninho e pousa o ovo sobre rocha nua?|Airo|Andorinha|Tecelão|Melro|O ovo do airo é pontiagudo, em forma de pera.
NAT|0|Que ave consegue dormir com um olho aberto, vigiando predadores?|Pato-real|Kiwi|Avestruz|Pavão|Os patos nas pontas do grupo mantêm mais vezes um olho aberto.
NAT|0|O que permite aos pica-paus agarrarem a língua comprida dentro da cabeça?|Um osso que contorna o crânio|Uma bolsa no peito|Uma narina oca|Um segundo bico|O aparelho hioide dá a volta por trás do crânio.
NAT|0|Que animal deixa um rasto de baba para deslizar e voltar a casa?|Lapa|Ouriço-do-mar|Estrela-do-mar|Caranguejo|Muitas lapas regressam ao mesmo sítio da rocha, onde a concha encaixa.
NAT|1|Que molusco muda de cor e de textura da pele num instante?|Choco|Mexilhão|Ostra|Lapa|Curiosamente, pensa-se que o choco quase não distingue cores.
NAT|0|Que forma têm as pupilas do choco?|Em forma de W|Em forma de estrela|Quadradas|Em forma de X|A forma ajuda a lidar com a luz que vem de cima.
NAT|1|Onde estão muitos dos neurónios de um polvo?|Nos braços|Na cabeça toda|No manto|Nos olhos|Cerca de dois terços estão nos braços, que reagem com alguma autonomia.
NAT|0|O que faz a mãe polvo de águas profundas com os ovos durante anos?|Guarda-os quase sem comer|Enterra-os|Leva-os na boca|Dá-os a outra fêmea|Um polvo foi observado a chocar durante cerca de quatro anos e meio.
NAT|0|Que animal marinho se defende virando o estômago e órgãos para fora?|Pepino-do-mar|Ouriço-do-mar|Caracol-do-mar|Lagosta|Depois regenera o que perdeu.
NAT|0|Como se chama o peixe fino que se esconde dentro do ânus de um pepino-do-mar?|Peixe-pérola|Peixe-agulha|Peixe-lanterna|Peixe-gato|O pepino-do-mar respira por ali, e o peixe aproveita quando ele abre.
NAT|0|O que produz a mixina para se defender?|Muita mucosidade|Choques elétricos|Espinhos|Tinta azul|O muco expande-se na água e entope as guelras dos atacantes.
NAT|0|Que peixe das profundezas usa uma "lanterna" à frente para atrair presas?|Tamboril das profundezas|Peixe-espada|Peixe-lua|Sardinha|A luz vem de bactérias que vivem na isca.
NAT|0|No mar profundo, o macho de alguns tamboris faz o quê?|Funde-se ao corpo da fêmea|Choca os ovos|Constrói um ninho|Canta para ela|Fica preso para sempre e recebe alimento pelo sangue dela.
NAT|1|Como se chama o "nevão" de restos que cai para o fundo do oceano?|Neve marinha|Chuva de sal|Geada azul|Areia voadora|Alimenta muitos animais onde a luz não chega.
NAT|0|O que há de especial na cabeça do peixe-olho-de-barril?|É transparente|Brilha toda|Tem dois cérebros|Tem chifres|Os olhos em forma de tubo ficam dentro da cabeça transparente.
NAT|1|Que animal das profundezas tem "asas" na cabeça que lembram um elefante?|Polvo-dumbo|Peixe-morcego|Lula-gigante|Raia-elétrica|Usa as barbatanas em forma de orelhas para nadar.
NAT|0|O que fazem os vermes tubulares gigantes junto às fontes hidrotermais?|Vivem graças a bactérias|Fazem fotossíntese|Caçam peixes grandes|Filtram a areia|Em adultos não têm boca nem intestino.
NAT|0|Que caracol das fontes hidrotermais tem escamas com ferro no pé?|Caracol-de-pé-escamoso|Caracol-romano|Búzio-real|Caracol-maçã|A concha também tem uma camada de sulfuretos de ferro.
NAT|0|Que baleia pode mergulhar a mais de 2000 metros para caçar lulas?|Cachalote|Orca|Beluga|Baleia-anã|Pode ficar mais de uma hora sem respirar.
NAT|1|Que baleia branca é chamada "canário do mar" pelos muitos sons?|Beluga|Narval|Orca|Cachalote|Consegue mudar a forma da testa.
NAT|0|Como caçam as baleias-jubarte usando o próprio ar?|Fazem redes de bolhas|Sopram areia|Lançam jatos quentes|Criam ondas de som|Várias baleias cooperam, encurralando os peixes.
NAT|0|Que animal marinho dorme de pé, na vertical, em grupo?|Cachalote|Tubarão-baleia|Golfinho|Manta|Fazem sestas curtas a flutuar na vertical, perto da superfície.
NAT|0|O que cresce no ouvido das baleias e ajuda a calcular a idade?|Camadas de cera|Pérolas|Pelos|Cristais de sal|As camadas do tampão de cera lembram os anéis das árvores.
NAT|1|Que tubarão pode viver vários séculos nas águas frias do norte?|Tubarão-da-gronelândia|Tubarão-branco|Tubarão-martelo|Tubarão-tigre|Cresce muito devagar, menos de um centímetro por ano.
NAT|0|O que são as ampolas de Lorenzini dos tubarões?|Sensores elétricos|Glândulas de veneno|Sacos de ar|Dentes de reserva|Detetam os pequenos sinais elétricos das presas escondidas.
NAT|1|Que animal pode trocar milhares de dentes ao longo da vida?|Tubarão|Leão|Cavalo|Elefante|Há várias filas prontas a substituir os que caem.
NAT|0|Que peixe usa a ventosa na cabeça para viajar em tubarões?|Rémora|Sardinha|Moreia|Robalo|A ventosa é uma barbatana dorsal transformada.
NAT|0|Que têm as moreias dentro da garganta?|Um segundo par de maxilas|Outra língua com dentes|Um saco de tinta|Um bico|A segunda maxila avança para puxar a presa.
NAT|1|Que peixe "caminha" sobre a lama e respira fora de água?|Saltão-do-lodo|Peixe-voador|Cavalo-marinho|Peixe-lua|Respira também pela pele, se esta estiver húmida.
NAT|1|Que peixe plana fora de água com barbatanas em forma de asas?|Peixe-voador|Raia|Enguia|Robalo|Consegue planar muitas dezenas de metros.
NAT|0|Que peixe muda de cor e de posição para parecer um pedaço de alga?|Dragão-marinho-folhado|Peixe-espada|Peixe-gato|Barracuda|É parente do cavalo-marinho e vive na Austrália.
NAT|0|Que peixe macho desenha grandes círculos na areia para atrair a fêmea?|Peixe-balão japonês|Salmão|Truta|Peixe-espada|Os "círculos misteriosos" foram explicados em 2012 no Japão.
NAT|0|Que caranguejo cobre a carapaça com esponjas para se disfarçar?|Caranguejo-decorador|Caranguejo-violinista|Lagosta|Caranguejo-ferradura|Muitas vezes renova a decoração depois de mudar de carapaça.
NAT|1|Que caranguejo tem uma pinça muito maior do que a outra?|Caranguejo-violinista|Caranguejo-eremita|Santola|Caranguejo-aranha|Só os machos têm a pinça gigante, que usam para acenar.
NAT|0|Que caranguejo anda com anémonas nas pinças, como pompons?|Caranguejo-pugilista|Caranguejo-ermitão|Caranguejo-verde|Santola|As anémonas picam e servem de defesa.
NAT|1|Como andam, em geral, os caranguejos?|De lado|Só para trás|Aos saltos|Em círculos|As articulações das patas favorecem esse movimento.
NAT|0|De que cor fica a lagosta quando é cozida?|Vermelha|Azul|Verde|Amarela|O calor liberta um pigmento vermelho que estava preso a proteínas.
NAT|0|De que cor é o sangue do caranguejo-ferradura?|Azul|Verde|Amarelo|Preto|Foi muito usado para testar se há bactérias em medicamentos.
NAT|1|Que animal, preso às rochas, parece uma flor?|Anémona-do-mar|Medusa|Polvo|Raia|Apesar do aspeto, é um animal parente dos corais.
NAT|0|Que animal é, na verdade, a caravela-portuguesa?|Uma colónia de organismos|Uma única medusa|Um molusco|Um peixe|É um sifonóforo, com partes especializadas que não vivem separadas.
NAT|0|Que animais são as ascídias, que em adultos parecem sacos?|Parentes dos vertebrados|Parentes das esponjas|Um tipo de coral|Moluscos sem concha|A larva tem uma espécie de coluna primitiva, a notocorda.
NAT|0|Qual destes animais não tem nervos nem músculos?|Esponja-do-mar|Medusa|Minhoca|Caracol|Filtram a água que passa pelos poros.
NAT|1|Que animal tem uma boca no meio e cinco dentes chamada "lanterna"?|Ouriço-do-mar|Estrela-do-mar|Caranguejo|Medusa|Chama-se lanterna de Aristóteles, que a descreveu.
NAT|0|Quantos corações tem a minhoca, ou algo parecido?|Cinco pares|Um só|Nenhum|Cem|São arcos que funcionam como corações e bombeiam o sangue.
NAT|1|Por onde respira a minhoca?|Pela pele|Por guelras|Por pulmões|Pela cauda|Por isso precisa de ter a pele sempre húmida.
NAT|0|Que verme achatado pode regenerar um corpo inteiro de um pedaço?|Planária|Lombriga|Ténia|Sanguessuga|Até um pequeno fragmento pode formar um novo animal.
NAT|1|Quantos olhos tem uma abelha?|Cinco|Dois|Oito|Três|Dois olhos compostos e três pequenos olhos simples no alto.
NAT|0|Que cor conseguem ver as abelhas e nós não?|Ultravioleta|Infravermelho|Vermelho-escuro|Raios X|Muitas flores têm "pistas" ultravioleta a indicar o néctar.
NAT|0|Que forma têm os alvéolos dos favos de mel?|Hexagonal|Quadrada|Triangular|Redonda|Esta forma poupa cera e não deixa espaços.
NAT|1|Como arrefecem as abelhas a colmeia num dia quente?|Abanam as asas|Tapam a entrada|Saem todas|Cavam túneis|Também trazem gotas de água que evaporam.
NAT|0|Que inseto faz o ninho com papel que ele próprio fabrica?|Vespa|Formiga|Pulga|Grilo|Mastiga fibras de madeira e mistura-as com saliva.
NAT|0|Que formigas fazem pontes e jangadas com os próprios corpos?|Formigas-de-fogo|Formigas-ladras|Formigas-pretas|Formigas-argentinas|Numa cheia, a jangada pode flutuar muito tempo.
NAT|0|Que formigas usam as larvas como "agulha e linha" para coser folhas?|Formigas-tecelãs|Formigas-cortadeiras|Formigas-carpinteiras|Formigas-mel|As larvas produzem seda que une as folhas do ninho.
NAT|1|Que formigas guardam néctar na barriga e servem de despensa?|Formigas-pote-de-mel|Formigas-de-fogo|Formigas-soldado|Formigas-tecelãs|A barriga fica inchada como uma pequena uva.
NAT|0|Que inseto "ordenham" as formigas para obter um líquido doce?|Pulgão|Grilo|Joaninha|Gafanhoto|Em troca, protegem os pulgões.
NAT|1|Que inseto pode comer dezenas de pulgões por dia e ajuda nas hortas?|Joaninha|Borboleta|Grilo|Cigarra|As larvas também são grandes comilonas.
NAT|0|O que fazem muitas joaninhas quando se assustam?|Libertam um líquido amarelo|Mudam de cor|Fazem estalidos|Largam as asas|É hemolinfa com sabor desagradável.
NAT|0|O que há nas asas azuis da borboleta Morpho que cria a cor?|Estruturas microscópicas|Pigmento azul|Bactérias|Cristais de sal|A cor resulta da forma como as escamas refletem a luz.
NAT|1|Como se chama a "língua" enrolada com que as borboletas bebem?|Probóscide|Antena|Mandíbula|Ferrão|Enrola-se como uma mola quando não é usada.
NAT|0|O que conseguem fazer as fêmeas de várias espécies de bicho-pau?|Ter crias sem macho|Brilhar no escuro|Fazer seda|Voar a grandes alturas|Chama-se partenogénese.
NAT|1|Que animal salta, proporcionalmente, mais alto entre estes?|Pulga|Sapo|Canguru|Cavalo|Usa uma "mola" de proteína muito elástica.
NAT|0|Que inseto produz um jato quente e irritante para se defender?|Besouro-bombardeiro|Escaravelho-rinoceronte|Joaninha|Louva-a-deus|Duas substâncias misturam-se e aquecem até perto de 100 °C.
NAT|0|Que animal caça lançando um "laço" pegajoso na ponta de um fio?|Aranha-boleadeira|Aranha-saltadora|Caranguejeira|Aranha-lobo|Atrai traças imitando o cheiro das fêmeas.
NAT|0|Que aranha persegue a presa aos saltos e tem ótima visão?|Aranha-saltadora|Viúva-negra|Aranha-de-jardim|Aranha-violino|Alguns machos fazem danças coloridas.
NAT|0|Que aranha vive debaixo de água numa bolha de ar?|Aranha-de-água|Aranha-caranguejo|Aranha-lobo|Aranha-saltadora|Faz uma "campânula" de seda cheia de ar.
NAT|1|Que animal brilha nas grutas da Nova Zelândia como céu estrelado?|Larva de um mosquito|Caracol|Morcego|Aranha|Usam fios pegajosos para apanhar insetos atraídos pela luz.
NAT|0|Que animal tem os dentes que crescem toda a vida e precisa de roer?|Coelho|Gato|Cão|Porco|Roer gasta os dentes e evita que cresçam demais.
NAT|1|Que animal tem a pupila em retângulo deitado?|Cabra|Gato|Coruja|Cão|Dá-lhe um campo de visão muito largo.
NAT|0|O pequeno musaranho-elefante é, geneticamente, mais próximo de quê?|Do elefante|Do rato|Da toupeira|Do ouriço|Parece um rato, mas pertence ao mesmo grande ramo africano dos elefantes.
NAT|0|Que mamífero tem o sono mais curto, cerca de 2 horas por dia em liberdade?|Elefante|Leão|Coala|Morcego|Foi medido em fêmeas selvagens em África.
NAT|0|Que animal dorme grande parte do dia, até cerca de 20 horas?|Coala|Girafa|Cavalo|Elefante|A dieta pobre em energia ajuda a explicar.
NAT|0|Como se chama o sono longo que alguns animais fazem no calor e na seca?|Estivação|Hibernação|Muda|Migração|É o "irmão de verão" da hibernação.
NAT|1|Que animal tem bochechas com bolsas para transportar comida?|Hamster|Coelho|Gato|Ouriço|As bolsas chegam quase até aos ombros.
NAT|1|Que animal usa a cauda como um quinto membro para se agarrar?|Macaco-aranha|Lémure|Gorila|Chimpanzé|A ponta da cauda tem pele sem pelos, com boa aderência.
NAT|0|Que macaco japonês toma banhos em águas termais no inverno?|Macaco-japonês|Babuíno|Mandril|Násico|Os banhos ajudam a reduzir o stress do frio.
NAT|0|Que primata usa um dedo comprido para tirar larvas da madeira?|Aye-aye|Lóris|Gibão|Társio|Bate na madeira e escuta antes de escavar.
NAT|0|Que primata tem olhos tão grandes como o cérebro, cada um?|Társio|Gibão|Mandril|Babuíno|Não consegue mover os olhos, mas roda muito a cabeça.
NAT|1|Que primata canta duetos nas florestas da Ásia?|Gibão|Gorila|Mandril|Babuíno|As canções podem ouvir-se a longa distância.
NAT|0|Que primata tem uma mordida com veneno?|Lóris-preguiçoso|Gorila|Lémure|Gibão|Mistura uma secreção do braço com saliva.
NAT|1|Que animal "ri" quando lhe fazem cócegas, com sons agudos demais para nós?|Rato|Sapo|Tartaruga|Peixe-dourado|Os cientistas ouvem-nos com aparelhos de ultrassons.
NAT|0|Que animal reconhece palavras e pode aprender centenas de nomes de objetos?|Cão|Ouriço|Tartaruga|Coelho|A cadela Chaser aprendeu mais de mil nomes.
NAT|0|Que animal levanta o lábio, numa careta, para analisar cheiros?|Cavalo|Golfinho|Pato|Rã|O reflexo chama-se flehmen: o lábio levanta-se.
NAT|1|Que parte do gato se move para detetar coisas no escuro e medir passagens?|Os bigodes|A cauda|As unhas|As patas de trás|Têm muitas terminações nervosas na base.
NAT|0|O que não consegue sentir um gato, ao contrário de nós?|O sabor doce|O sabor salgado|O sabor amargo|O sabor azedo|Falta-lhe um gene funcional do recetor do doce.
NAT|0|Que têm os cães no focinho que ajuda a sentir calor à distância?|Sensores de calor|Antenas|Um radar|Pelos luminosos|Um estudo mostrou que o nariz frio deteta fontes de calor.
NAT|0|Que animal tem uma tromba em forma de estrela com 22 tentáculos?|Toupeira-nariz-de-estrela|Musaranho|Ouriço|Tamanduá|É um dos órgãos do tacto mais sensíveis que se conhecem.
NAT|1|Que animal pode esguichar sangue pelos olhos para se defender?|Lagarto-de-chifres|Rã-de-vidro|Sapo-comum|Camaleão|Assusta e sabe mal a predadores como os coiotes.
NAT|1|Que rã tem a barriga transparente e deixa ver o coração?|Rã-de-vidro|Rã-touro|Sapo-parteiro|Rela-comum|Ao dormir, esconde os glóbulos vermelhos no fígado e fica mais transparente.
NAT|0|Que anfíbio tem a maior massa, podendo ser do tamanho de uma pessoa?|Salamandra-gigante chinesa|Sapo-boi|Rã-golias|Axolote|A rã-golias é a maior rã, mas é bem mais pequena.
NAT|0|Que rã dá à luz pelas costas, onde as crias se desenvolvem?|Sapo-do-Suriname|Rela-verde|Rã-golias|Rã-de-vidro|Os ovos afundam-se na pele da mãe.
NAT|0|Que réptil tem um "terceiro olho" no alto da cabeça e vive na Nova Zelândia?|Tuatara|Dragão-de-komodo|Iguana|Camaleão|É o último sobrevivente de um grupo muito antigo.
NAT|1|Que lagarto bebe água através de canais na pele, a partir das patas?|Diabo-espinhoso|Iguana|Osga|Crocodilo|Canais na pele levam a água até à boca.
NAT|1|Que cobra faz um som com a ponta da cauda para avisar?|Cascavel|Jiboia|Píton|Coral|Ganha um novo anel a cada muda de pele.
NAT|0|Que cobra consegue planar de árvore em árvore?|Cobra-voadora|Anaconda|Cascavel|Mamba|Achata o corpo e "nada" no ar.
NAT|0|Que animal chora "lágrimas" ao pôr ovos na praia?|Tartaruga-marinha|Cobra|Pinguim|Rã|São glândulas que eliminam o excesso de sal.
NAT|0|Em que as tartarugas marinhas se guiam para voltar à praia onde nasceram?|No campo magnético da Terra|Na cor da areia|No cheiro dos pais|Nas estrelas polares|Cada zona da costa tem uma "assinatura" magnética.
NAT|1|Como é a carapaça em relação ao corpo de uma tartaruga?|Está unida às costelas|Pode ser despida|É só pelo duro|É feita de pedra|A carapaça faz parte do esqueleto.
NAT|1|Que planta carnívora tem gotas pegajosas como orvalho?|Drósera|Dioneia|Nepentes|Urtiga|Os pelos curvam-se lentamente sobre o inseto.
NAT|0|Quantos toques nos pelos fazem fechar a armadilha da dioneia?|Dois em pouco tempo|Um só|Dez seguidos|Cinquenta|Assim não se fecha por causa de uma gota de chuva.
NAT|0|Que planta lança sementes com um estalo quando se toca no fruto?|Beijo-de-frade|Oliveira|Laranjeira|Girassol|O nome científico, Impatiens, significa "impaciente".
NAT|1|Que semente voa como um pequeno paraquedas quando sopramos?|Dente-de-leão|Castanha|Bolota|Feijão|Os filamentos criam um redemoinho que a segura no ar.
NAT|1|Que planta tem sementes que se colam à roupa e inspirou o velcro?|Bardana|Hortelã|Trigo|Musgo|George de Mestral reparou nos ganchos ao passear o cão.
NAT|0|Como crescem as plantas em direção à janela?|Viram-se para a luz|Fogem do frio|Seguem o som|Procuram o vento|Chama-se fototropismo.
NAT|0|Que árvore tem raízes aéreas que se tornam novos "troncos"?|Figueira-de-bengala|Pinheiro|Carvalho|Salgueiro|Uma só árvore pode parecer uma floresta.
NAT|1|Que árvore tem a casca de várias cores, como um arco-íris?|Eucalipto-arco-íris|Sobreiro|Bétula|Plátano|A casca vai-se soltando e mudando de cor.
NAT|0|O que significa em grego "rinoceronte"?|Nariz com corno|Pele grossa|Cavalo do rio|Grande boca|Rhino é nariz e keras é corno.
NAT|0|O que significa "hipopótamo" em grego?|Cavalo do rio|Porco da lama|Touro de água|Boi gordo|Apesar do nome, é mais aparentado com as baleias do que com os cavalos.
NAT|0|O nome científico "Ursus arctos" do urso-pardo quer dizer o quê?|Urso, em latim e grego|Urso do gelo|Urso gigante|Urso das árvores|Ursus é urso em latim e arctos é urso em grego.
NAT|0|Que quer dizer "dinossauro", palavra criada no século XIX?|Lagarto terrível|Dragão antigo|Ave gigante|Osso de pedra|Foi proposta por Richard Owen em 1842.
NAT|1|Que fungo redondo liberta uma nuvem de "pó" quando é apertado?|Bufa-de-lobo|Cantarelo|Cogumelo-ostra|Trufa|O pó são milhões de esporos.
CIE|1|Porque é que os dedos enrugam depois de muito tempo na água?|Os nervos contraem os vasos|A pele enche de água só|O sabão derrete a pele|Os ossos encolhem|Pensa-se que as rugas ajudam a agarrar objetos molhados.
CIE|1|Qual destas coisas pode provocar um bocejo contagioso?|Ao ver alguém bocejar|Ao beber água|Ao correr|Ao fechar um olho|Até ler sobre bocejos pode provocar um.
CIE|0|Quanto tempo dura, em média, um piscar de olhos?|Décimas de segundo|Cerca de 2 segundos|Cerca de 5 segundos|Um milionésimo|Não damos por isso porque o cérebro "preenche" o intervalo.
CIE|0|Como se chama a zona do olho onde não vemos nada?|Ponto cego|Pupila|Córnea|Pestana|É onde o nervo ótico sai do olho.
CIE|1|Porque ficam os olhos vermelhos em algumas fotografias com flash?|O flash ilumina vasos no fundo|A pupila muda de cor|O olho aquece|A lente tem tinta|A luz reflete-se na parte de trás do olho, cheia de sangue.
CIE|0|O que é a sinestesia?|Misturar sentidos, como ver sons|Esquecer cheiros|Sentir tudo ao contrário|Falar a dormir|Algumas pessoas associam cores a letras ou números.
CIE|1|Porque é que a comida sabe a menos com o nariz tapado?|O olfato faz parte do sabor|A língua adormece|Há menos saliva|O estômago fecha|Muito do "sabor" é, na verdade, cheiro.
CIE|0|Que sentido nos diz onde estão os braços, mesmo de olhos fechados?|Propriocepção|Audição|Olfato|Paladar|Usa sensores nos músculos e articulações.
CIE|1|Porque é que a menta dá sensação de frescura?|O mentol engana os sensores de frio|Baixa a temperatura a sério|Seca a saliva|É feita de gelo|O mentol ativa o mesmo recetor que o frio.
CIE|0|Porque é que o fruto-milagroso faz o limão saber doce?|Muda os recetores do sabor|Tem muito açúcar|Anestesia a boca|Destrói o ácido|A responsável é uma proteína chamada miraculina.
CIE|1|Onde se produz a saliva?|Nas glândulas salivares|No estômago|Nos dentes|Nos pulmões|Produzimos cerca de um litro por dia.
CIE|1|Que órgão fabrica a bílis?|Fígado|Baço|Rim|Pulmão|A vesícula biliar guarda-a até ser precisa.
CIE|0|Que órgão filtra glóbulos vermelhos velhos e pode ser retirado?|Baço|Fígado|Coração|Cérebro|É possível viver sem ele, com mais cuidado com infeções.
CIE|0|Quanto tempo vive, em média, um glóbulo vermelho?|Cerca de 120 dias|Cerca de 2 dias|Cerca de 10 anos|A vida toda|Não têm núcleo, o que dá mais espaço para transportar oxigénio.
CIE|1|Que células do corpo duram muitas vezes a vida toda?|Muitos neurónios|Células da pele|Glóbulos vermelhos|Células do intestino|Já as do intestino são trocadas em poucos dias.
CIE|0|De que é feita principalmente a parte dura da unha?|Queratina|Cálcio|Cartilagem|Cera|A meia-lua clara chama-se lúnula.
CIE|0|O que é a meia-lua clara na base da unha?|Lúnula|Cutícula|Falange|Polpa|O nome vem do latim e quer dizer "pequena lua".
CIE|0|Como se chama o osso em forma de U que não se liga a outro osso?|Hioide|Fémur|Rótula|Clavícula|Fica no pescoço e apoia a língua.
CIE|0|Que dois ossos se ligam ao braço e ao peito, à frente, no ombro?|Clavícula e omoplata|Rádio e cúbito|Tíbia e perónio|Fémur e rótula|A clavícula é dos ossos que se partem com mais frequência.
CIE|0|Que músculo nos permite sorrir ao levantar os cantos da boca?|Zigomático|Bíceps|Glúteo|Gémeo|Há vários músculos na face a trabalhar juntos.
CIE|0|Onde fica o músculo que controla o tamanho da pupila?|Na íris|Na pestana|Na retina|Na córnea|São dois: um fecha e outro abre.
CIE|1|Quantos ossos minúsculos há em cada ouvido médio?|Três|Um|Sete|Nenhum|Chamam-se martelo, bigorna e estribo.
CIE|0|Como se chama a cavidade em caracol do ouvido interno?|Cóclea|Tímpano|Trompa|Lobo|Tem milhares de células ciliadas que captam o som.
CIE|0|Como se chama a membrana do ouvido que vibra com o som?|Tímpano|Retina|Diafragma|Epiglote|Por isso se evita enfiar cotonetes no canal.
CIE|0|Que tampa impede a comida de ir para os pulmões?|Epiglote|Amígdala|Úvula|Tiroide|Fecha a entrada da laringe quando engolimos.
CIE|0|Como se chama a "campainha" que vemos no fundo da boca?|Úvula|Epiglote|Amígdala|Glote|Ajuda a vedar o nariz quando engolimos.
CIE|0|Como se chamam as ondas musculares que empurram a comida no tubo?|Peristaltismo|Respiração|Pulsação|Reflexo|Funcionam até se comeres de pernas para o ar.
CIE|0|Que parte do intestino tem dobras minúsculas chamadas vilosidades?|Intestino delgado|Esófago|Estômago|Vesícula|Aumentam muito a área para absorver nutrientes.
CIE|0|Quais destas células produzem anticorpos?|Linfócitos|Plaquetas|Glóbulos vermelhos|Neurónios|Lembram-se de micróbios já encontrados.
CIE|0|Que parte do cérebro age como "relógio" do sono?|Núcleo supraquiasmático|Cerebelo|Corpo caloso|Bulbo|Regula-se com a luz que entra nos olhos.
CIE|1|Como se chamam os sonhos em que sabemos que estamos a sonhar?|Sonhos lúcidos|Pesadelos|Sonhos brancos|Ilusões|Algumas pessoas conseguem até mudar o que acontece.
CIE|0|Em que fase do sono sonhamos mais vividamente?|Sono REM|Sono leve|Sono profundo|Ao acordar|Os músculos ficam quase paralisados nessa fase.
CIE|1|O que faz o corpo quando treme de frio?|Gera calor com os músculos|Arrefece o sangue|Poupa oxigénio|Fabrica ossos|Tremer pode aumentar muito a produção de calor.
CIE|1|Para que serve suar?|Arrefecer o corpo|Limpar os ossos|Aquecer a pele|Guardar água|É a evaporação do suor que retira calor.
CIE|0|Que gordura especial ajuda os bebés a manter o calor?|Gordura castanha|Gordura verde|Colesterol bom|Gordura visceral|Queima energia para gerar calor.
CIE|1|Como se chama a proteína do sangue que transporta o oxigénio?|Hemoglobina|Queratina|Insulina|Colagénio|Contém ferro, que lhe dá a cor vermelha.
CIE|0|Que proteína é a mais abundante no corpo humano?|Colagénio|Hemoglobina|Queratina|Insulina|Dá estrutura à pele, tendões e ossos.
CIE|0|Que proteína faz o trabalho de "colar" o sangue numa ferida?|Fibrina|Albumina|Melanina|Pepsina|Forma uma rede que prende as células.
CIE|0|Onde há mais bactérias no corpo humano?|No intestino grosso|Nos olhos|Nas unhas|No cabelo|Ajudam a digerir e a produzir algumas vitaminas.
CIE|0|O que descobriu Alexander Fleming quase por acaso em 1928?|A penicilina|A insulina|A aspirina|A vacina|Um bolor matou bactérias numa placa esquecida.
CIE|0|Quem deu o nome "vacina", a partir do latim para vaca?|Edward Jenner|Louis Pasteur|Robert Koch|Jonas Salk|Jenner usou a varíola das vacas em 1796.
CIE|0|O que quer dizer a palavra "bactéria" em grego?|Pequeno bastão|Pequeno verme|Pequena bola|Pequeno ovo|O nome vem da forma de bastonete de algumas.
CIE|0|Quem foi o primeiro a descrever "células", ao observar cortiça?|Robert Hooke|Galileu|Isaac Newton|Darwin|Os pequenos compartimentos lembravam celas.
CIE|0|Quem viu microrganismos com lentes feitas por si no século XVII?|Antonie van Leeuwenhoek|Louis Pasteur|Kepler|Copérnico|Era um comerciante de tecidos holandês.
CIE|0|Quem usou o nome "vitamina" no início do século XX?|Casimir Funk|Marie Curie|Alexander Fleming|Nikola Tesla|Juntou "vita" (vida) e "amina".
CIE|0|O que criou Percy Spencer ao notar chocolate derretido no bolso?|O micro-ondas|A torradeira|O frigorífico|O secador|Trabalhava com um magnetrão de radar.
CIE|0|Em que experiência de laboratório nasceu o Teflon, por acaso?|Um gás que virou sólido|Uma mistura de areia|Um leite estragado|Um balão que rebentou|Roy Plunkett descobriu-o em 1938.
CIE|1|Para que foi inventado o plástico de bolhas, ao início?|Papel de parede|Embalar ovos|Fazer isolamento de roupa|Jogos de criança|Acabou por ter mais sucesso como embalagem.
CIE|1|O que inspirou a cola fraca dos Post-it?|Um adesivo falhado|Uma seiva de árvore|Uma teia de aranha|Um chiclete|Era para ser uma cola forte, mas saiu fraca.
CIE|1|Quem inventou o fecho de gancho e argola chamado velcro?|George de Mestral|Thomas Edison|Levi Strauss|Alexander Bell|Era um engenheiro suíço que observou plantas pegajosas.
CIE|0|Quem inventou o limpa-para-brisas manual no início do século XX?|Mary Anderson|Henry Ford|Karl Benz|Grace Hopper|Teve a ideia ao ver um condutor com o vidro coberto de neve.
CIE|0|Quem criou o Kevlar, fibra usada em coletes?|Stephanie Kwolek|Marie Curie|Ada Lovelace|Rachel Carson|Trabalhava na DuPont, em 1965.
CIE|1|O que faz um micro-ondas vibrar na comida para a aquecer?|Moléculas de água|Átomos de ferro|Cristais de sal|O ar|A rotação das moléculas gera calor.
CIE|1|Que parte do frigorífico costuma ser a menos fria?|Na porta|Atrás|No fundo|No congelador|Por isso é melhor não guardar o leite na porta.
CIE|0|Como arrefece um frigorífico?|Um fluido evapora e leva calor|Sopra gelo|Usa sal|Fecha o ar quente|O calor retirado sai pela parte de trás.
CIE|0|Porque aquece mais depressa uma panela de pressão?|A água ferve mais quente|A água ferve menos quente|Usa mais sal|Tem ar quente seco|Com mais pressão, o ponto de ebulição sobe.
CIE|1|Porque é que a água ferve a menos de 100 °C no alto de montanhas?|Há menos pressão|Há mais vento|O sol aquece mais|A água é diferente|No topo do Evereste ferve perto de 70 °C.
CIE|1|O que faz o sal no gelo das estradas?|Baixa o ponto de congelação|Aquece o chão|Seca o ar|Endurece o gelo|A água salgada congela abaixo de 0 °C.
CIE|0|Porque flutua um ovo em água muito salgada?|A água fica mais densa|O ovo fica oco|O sal faz bolhas|A casca dissolve|No Mar Morto, as pessoas flutuam facilmente.
CIE|1|Porque é que os barcos de aço flutuam?|Deslocam muita água|São ocos de ferro leve|O aço é leve|A água é sólida por baixo|É o princípio de Arquimedes.
CIE|1|Que forma toma uma bolha de sabão no ar?|Esfera|Cubo|Pirâmide|Cilindro|A esfera é a forma com menos superfície para o mesmo volume.
CIE|0|O que permite a alguns insetos andar sobre a água?|Tensão superficial|Magnetismo|Ar quente|Eletricidade|A superfície da água comporta-se como uma película.
CIE|0|Como se chama um líquido que engrossa quando se bate, como maisena?|Fluido não newtoniano|Gás nobre|Plasma|Solução ácida|Dá para "correr" por cima de uma piscina cheia dele.
CIE|0|Que material é o "Aerogel", muito isolante?|Um sólido quase todo ar|Um gás líquido|Um metal pesado|Um vidro colorido|É um dos sólidos menos densos que existem.
CIE|0|Que forma do carbono tem só um átomo de espessura?|Grafeno|Diamante|Carvão|Fuligem|É muito forte e conduz bem eletricidade.
CIE|0|Que metal é usado nas latas de bebidas por ser leve e reciclável?|Alumínio|Chumbo|Mercúrio|Ouro|Reciclá-lo poupa cerca de 95% da energia de o produzir.
CIE|1|Porque é que o ferro enferruja?|Reage com oxigénio e água|Perde eletricidade|Absorve luz|Apanha frio|A ferrugem é um óxido de ferro.
CIE|1|Que liga metálica é feita de ferro com um pouco de carbono?|Aço|Bronze|Latão|Ouro branco|O aço inoxidável leva também crómio.
CIE|0|Que liga é feita de cobre e zinco?|Latão|Bronze|Aço|Estanho|Usa-se em torneiras e instrumentos de sopro.
CIE|0|O que se junta ao ouro para o tornar mais duro?|Outros metais|Areia|Vidro|Água|O ouro de 24 quilates é muito macio.
CIE|0|Porque é que o vidro temperado parte em bocadinhos?|Tem tensões internas|É feito de plástico|Tem água dentro|É mais fino|Parte em cubos menos cortantes.
CIE|1|De que se fabrica o papel, na maior parte?|Fibras de madeira|Algas secas|Pedra moída|Petróleo|Na China antiga já se fazia com fibras vegetais.
CIE|1|Que material natural se obtém do casulo de um inseto?|Seda|Lã|Algodão|Linho|Um casulo pode dar centenas de metros de fio.
CIE|0|O que torna a borracha natural mais resistente, por vulcanização?|Aquecer com enxofre|Congelar com sal|Juntar vinagre|Molhar em água|Charles Goodyear descobriu o processo.
CIE|1|De que se extrai o látex natural?|Da seringueira|Do sobreiro|Do pinheiro|Da palmeira|A seiva é recolhida por cortes na casca.
CIE|0|De que é feita sobretudo a porcelana?|Caulino|Calcário|Sal|Carvão|O caulino é uma argila branca.
CIE|1|O que há dentro de uma lâmpada LED que dá luz?|Um semicondutor|Um fio incandescente|Um gás inflamado|Uma vela|LED significa "díodo emissor de luz".
CIE|0|De que era feito o filamento das lâmpadas antigas mais comuns?|Tungsténio|Ouro|Alumínio|Papel|É o metal com o ponto de fusão mais alto.
CIE|1|O que faz um código de barras?|Guarda números legíveis por luz|Emite som|Grava fotos|Envia rádio|O primeiro produto lido numa loja foi pastilha elástica.
CIE|0|O que significa GPS em português?|Sistema de Posicionamento Global|Guia de Percursos Seguros|Grande Painel Solar|Gerador de Pistas Sonoras|Usa sinais de vários satélites ao mesmo tempo.
CIE|0|O que corrigem os relógios dos satélites GPS?|Efeitos da relatividade|O peso do ar|A cor da luz|A distância ao mar|Sem correção, o erro cresceria alguns quilómetros por dia.
CIE|0|O que ficou célebre por ter sido encontrado num computador em 1947?|Uma traça|Uma moeda|Um rato|Um anel|A equipa de Grace Hopper colou-a no diário: o primeiro "bug" real.
CIE|0|O que significa "byte", em geral?|8 bits|2 bits|100 bits|1000 bits|É a unidade habitual para medir ficheiros.
CIE|0|Que nome tem o sistema de numeração com apenas 0 e 1?|Binário|Decimal|Romano|Hexadecimal|É a base dos computadores.
CIE|1|O que é o "Wi-Fi", em essência?|Comunicação por rádio|Um cabo de cobre|Um raio laser|Um satélite|Usa ondas de rádio, como um walkie-talkie.
CIE|0|O que viaja nos cabos de fibra ótica?|Luz|Água|Ar|Som|A luz reflete-se dentro de um fio de vidro.
CIE|0|Como se chama o fenómeno da luz a mudar de direção na água?|Refração|Reflexão|Difusão|Sombra|Por isso uma palhinha no copo parece partida.
CIE|0|O que faz um prisma à luz branca?|Separa-a em cores|Torna-a preta|Apaga-a|Aquece-a só|Cada cor desvia-se um pouco diferente.
CIE|0|Qual destas cores tem o maior comprimento de onda visível?|Vermelho|Azul|Verde|Violeta|O infravermelho vem logo a seguir e não se vê.
CIE|0|Que luz invisível usam os comandos de televisão?|Infravermelho|Ultravioleta|Raios X|Micro-ondas|A câmara do telemóvel consegue muitas vezes vê-la.
CIE|1|Que raios podem queimar a pele numa praia?|Ultravioleta|Infravermelho|Rádio|Sonoros|Passam através das nuvens finas.
CIE|0|Que tipo de ondas usa um ultrassom numa ecografia?|Som muito agudo|Rádio|Raios X|Luz verde|Não se usa radiação ionizante.
CIE|0|Qual é o som que os humanos não ouvem por ser grave demais?|Infrassom|Ultrassom|Eco|Vibrato|Elefantes e baleias usam sons muito graves.
CIE|0|Que gama de frequências ouve em regra uma pessoa jovem?|De 20 a 20 000 Hz|De 1 a 10 Hz|Até 2 milhões de Hz|Só 1000 Hz|A capacidade de ouvir agudos diminui com a idade.
CIE|1|Porque é que a voz soa diferente numa gravação?|Ouvimos também pelos ossos|O microfone inventa|A gravação é lenta|O ar muda de cor|Os ossos da cabeça acentuam os graves.
CIE|0|O que é um estrondo sónico?|Onda de choque acima do som|Um trovão sem luz|Um eco no mar|Uma explosão no vácuo|Acontece quando um avião supera a velocidade do som.
CIE|0|Que nome tem a ilusão de ver rostos em tomadas ou nuvens?|Pareidolia|Amnésia|Sinestesia|Hipnose|O cérebro está treinado para procurar caras.
CIE|1|Que nome tem a ilusão de água numa estrada quente?|Miragem|Arco-íris|Eclipse|Aurora|É o ar quente a desviar a luz do céu.
CIE|1|Que fenómeno forma o arco-íris?|Luz a refratar em gotas|Poeira colorida|Gelo no chão|Vento forte|Só aparece com o Sol atrás de nós.
CIE|0|O que forma os halos em volta do Sol ou da Lua?|Cristais de gelo|Fumo|Poeira de Marte|Gotas de óleo|São cristais hexagonais em nuvens altas.
CIE|1|De que são feitas as nuvens?|Gotinhas e cristais de gelo|Fumo|Algodão|Vapor invisível|O vapor de água em si não se vê.
CIE|1|O que é o granizo?|Gelo que cai das nuvens|Neve derretida|Orvalho seco|Areia fria|Sobe e desce várias vezes na nuvem antes de cair.
CIE|1|Quantos lados tem, em regra, um floco de neve?|Seis|Quatro|Oito|Três|Vem da forma como a água cristaliza.
CIE|0|O que é o orvalho?|Vapor que condensa no frio|Chuva miúda|Neve derretida|Suor das plantas|Forma-se em superfícies frias à noite.
CIE|0|Como se chama a rocha negra e vidrada de lava que arrefece depressa?|Obsidiana|Basalto|Mármore|Granito|Era usada para fazer lâminas muito afiadas.
CIE|0|Que rocha nasce do calcário muito aquecido e comprimido?|Mármore|Granito|Areia|Carvão|É uma rocha metamórfica.
CIE|0|O que há, muitas vezes, dentro dos geodes?|Cristais|Ossos|Água do mar salgada|Lava quente|Parecem pedras comuns por fora.
CIE|0|De que são feitas as estalactites?|Calcite depositada pela água|Gelo|Sal do mar|Argila seca|As que sobem do chão chamam-se estalagmites.
CIE|0|O que são os tsunamis, na maior parte das vezes?|Ondas causadas por sismos no mar|Marés muito altas|Ventos fortes|Chuvas no mar|A palavra é japonesa e quer dizer "onda do porto".
CIE|0|O que é uma "gigante de gelo" do Sistema Solar, como Úrano?|Planeta rico em água e amoníaco|Uma lua gelada|Um cometa enorme|Um asteroide de neve|Neptuno é a outra.
CIE|0|Que planeta tem a maior velocidade de ventos?|Neptuno|Mercúrio|Vénus|Marte|Os ventos passam os 2000 km/h.
CIE|0|Qual é o nome da lua gelada de Júpiter com oceano por baixo?|Europa|Titã|Fobos|Caronte|É um dos alvos da procura de vida.
CIE|0|Que lua de Saturno lança géiseres de gelo para o espaço?|Encélado|Titã|Io|Deimos|A sonda Cassini atravessou os jatos.
CIE|1|Que nome têm as rochas do espaço que chegam ao chão?|Meteoritos|Cometas|Planetóides|Satélites|Enquanto brilham no ar chamam-se meteoros.
CIE|1|Em que sentido gira a Terra?|De oeste para leste|De leste para oeste|De norte para sul|Não gira|Por isso o Sol parece nascer a leste.
CIE|0|Quanto tempo demora a Lua a dar uma volta à Terra, cerca?|27 dias|7 dias|100 dias|365 dias|Em relação às estrelas, são 27,3 dias.
CIE|0|Como se chama a velocidade mínima para escapar à gravidade da Terra?|Velocidade de escape|Velocidade do som|Velocidade de cruzeiro|Velocidade orbital|Na Terra ronda os 11 km por segundo.
CIE|1|Que parte do ouvido ajuda a perceber que estamos a girar?|Canais semicirculares|Tímpano|Lóbulo|Trompa de Eustáquio|Têm líquido que continua a mexer quando paramos, e ficamos tontos.
CIE|0|O que liga o ouvido médio à garganta e ajuda a destapar os ouvidos?|Trompa de Eustáquio|Cóclea|Epiglote|Úvula|Bocejar ou engolir abre-a no avião.
CIE|1|Como se chama a pequena dor de cabeça ao comer gelado depressa?|Cérebro congelado|Enxaqueca de verão|Dor de dente fria|Vertigem|Vem do arrefecimento rápido do céu da boca.
CIE|0|O que dá a cor castanha à casca do pão no forno?|Reação de Maillard|Fermentação|Fotossíntese|Condensação|A mesma reação dá sabor à carne grelhada.
CIE|1|Porque é que o pão fica com buraquinhos?|Gás preso na massa|Água a ferver dentro|Sal a derreter|Farinha a arder|O fermento produz o gás e o glúten prende-o.
CIE|0|O que transforma o leite em iogurte?|Bactérias|Leveduras|Calor apenas|Sal|Comem o açúcar do leite e produzem ácido láctico.
CIE|1|Porque é que o milho estoira e vira pipoca?|A água lá dentro vira vapor|Tem ar quente fora|O óleo explode|A casca arde|A pressão sobe até a casca rebentar.
ART|1|Como se chama o pequeno cão branco de Obélix?|Ideiafix|Milu|Pluto|Rantanplan|Ideiafix detesta ver árvores arrancadas.
ART|1|Em que caldeirão caiu Obélix quando era pequeno?|No da poção mágica|No da sopa|No de chocolate|No de tinta|Por isso está proibido de voltar a beber a poção.
ART|1|Que cowboy da banda desenhada dispara mais rápido que a própria sombra?|Lucky Luke|Tex Willer|Zorro|Buffalo Bill|O seu cavalo chama-se Jolly Jumper.
ART|0|O que trocou Lucky Luke pela palhinha que tem no canto da boca?|O cigarro|O cachimbo|A pastilha elástica|O palito de dentes|O criador, Morris, foi distinguido pela Organização Mundial da Saúde por essa troca.
ART|1|Qual é a profissão de Tintim?|Repórter|Polícia|Marinheiro|Professor|Apesar disso, quase nunca o vemos a escrever um artigo.
ART|0|De que país era Hergé, o criador de Tintim?|Bélgica|França|Suíça|Países Baixos|Hergé vem das iniciais R.G. (Remi Georges) lidas em francês.
ART|1|Que animal é o Marsupilami, da banda desenhada?|Um bicho inventado de cauda enorme|Um leopardo verdadeiro|Um macaco de circo|Um canguru|Criado por Franquin, usa a cauda como mola, laço ou punho.
ART|1|De que cor era o Hulk na sua primeira revista?|Cinzento|Verde|Azul|Vermelho|O cinzento dava problemas na impressão e passou a verde.
ART|0|Em que cidade fictícia vive o Super-Homem?|Metrópolis|Gotham|Smallville City|Star City|Cresceu em Smallville e só depois se mudou para Metrópolis.
ART|1|Como se chama a turma brasileira de banda desenhada de Maurício de Sousa?|Turma da Mónica|Turma do Pererê|Turma do Sítio|Turma do Balão|A Mónica foi inspirada numa filha do autor.
ART|0|Como se chamam as bandas desenhadas japonesas?|Manga|Anime|Haiku|Kabuki|Muitas leem-se da direita para a esquerda.
ART|0|Que autor japonês criou "Dragon Ball"?|Akira Toriyama|Eiichiro Oda|Osamu Tezuka|Masashi Kishimoto|A história começou inspirada na lenda chinesa do Rei Macaco.
ART|0|Que artista criou o rato Maus, um livro sobre o Holocausto que ganhou um Pulitzer?|Art Spiegelman|Will Eisner|Robert Crumb|Frank Miller|Os judeus são desenhados como ratos e os nazis como gatos.
ART|1|Que museu de Paris está numa antiga estação de comboios?|Museu d'Orsay|Louvre|Centro Pompidou|Museu Rodin|Ainda lá estão os grandes relógios da estação.
ART|0|Que museu de Paris mostra os seus canos coloridos do lado de fora?|Centro Pompidou|Museu d'Orsay|Grand Palais|Museu do Homem|Cada cor indica uma função: azul para o ar, verde para a água.
ART|0|Em que cidade fica o museu Hermitage?|São Petersburgo|Moscovo|Viena|Praga|Há gatos a viver nas caves para afastar os ratos.
ART|0|Em que cidade fica o museu do Prado?|Madrid|Barcelona|Sevilha|Valência|Guarda "As Meninas", de Velázquez.
ART|1|Que museu de Lisboa mostra coches reais?|Museu Nacional dos Coches|Museu do Azulejo|Museu da Marinha|Museu do Oriente|Tem uma das coleções de coches mais importantes do mundo.
ART|0|Que museu de Bilbau, coberto de titânio, é obra de Frank Gehry?|Guggenheim|Reina Sofía|Thyssen|Tate|O edifício transformou a imagem da cidade inteira.
ART|0|Que museu londrino guarda a Pedra de Roseta?|Museu Britânico|National Gallery|Tate Modern|Victoria and Albert|A pedra foi a chave para decifrar os hieróglifos.
ART|0|Quantas escritas tem a Pedra de Roseta?|Três|Duas|Quatro|Cinco|Hieróglifos, demótico e grego.
ART|1|Para que servia a Torre Eiffel quando foi construída?|Entrada de uma exposição mundial|Farol para navios|Torre de prisão|Depósito de água|Era para ser desmontada ao fim de 20 anos; a rádio salvou-a.
ART|0|Quem ofereceu a Estátua da Liberdade aos Estados Unidos?|A França|O Reino Unido|A Itália|A Espanha|A estrutura interior foi desenhada pela equipa de Eiffel.
ART|1|De que metal é a "pele" da Estátua da Liberdade?|Cobre|Ferro|Bronze dourado|Alumínio|Ficou verde porque o cobre oxidou com o tempo.
ART|0|Que arquiteto desenhou a famosa "Casa da Cascata"?|Frank Lloyd Wright|Le Corbusier|Oscar Niemeyer|Antoni Gaudí|A casa foi construída por cima de uma queda de água.
ART|0|Que arquiteto desenhou os principais edifícios de Brasília?|Oscar Niemeyer|Lúcio Costa|Siza Vieira|Le Corbusier|Lúcio Costa fez o plano da cidade; Niemeyer os edifícios.
ART|0|Que arquiteto português desenhou o Estádio de Braga, encostado a uma pedreira?|Eduardo Souto de Moura|Siza Vieira|Tomás Taveira|Carrilho da Graça|Também recebeu o prémio Pritzker, em 2011.
ART|0|Que arquiteto holandês desenhou a Casa da Música do Porto?|Rem Koolhaas|Frank Gehry|Zaha Hadid|Norman Foster|O edifício parece um enorme diamante de betão com faces irregulares.
ART|0|Que escritor escreveu "A Cidade e as Serras"?|Eça de Queirós|Camilo Castelo Branco|Júlio Dinis|Aquilino Ribeiro|O protagonista, Jacinto, troca Paris pelo campo.
ART|0|Quantos cantos têm "Os Lusíadas"?|10|8|12|20|Cada estrofe tem oito versos.
ART|0|Que escritor checo pediu que os seus manuscritos fossem queimados?|Kafka|Kundera|Rilke|Hašek|O amigo Max Brod desobedeceu e publicou-os.
ART|0|Que autora britânica desapareceu durante 11 dias em 1926?|Agatha Christie|Virginia Woolf|Jane Austen|Enid Blyton|Foi encontrada num hotel, registada com outro nome.
ART|0|Que escritor de "Alice" era também professor de matemática?|Lewis Carroll|Roald Dahl|J. M. Barrie|C. S. Lewis|O nome verdadeiro era Charles Dodgson.
ART|1|Que escritor inglês escreveu "Matilda" e "O BFG"?|Roald Dahl|J. K. Rowling|C. S. Lewis|David Walliams|Escrevia numa cabana no jardim.
ART|1|No conto, o que faz a princesa descobrir que dormiu sobre uma ervilha?|Fica com o corpo dorido|Sente o cheiro|Ouve um estalo|Vê a cama torta|Havia uma pilha de colchões por cima da ervilha.
ART|1|Que flautista livrou uma cidade dos ratos com música?|O de Hamelin|O de Bremen|O de Sevilha|O de Viena|Como não lhe pagaram, levou as crianças atrás dele.
ART|1|Que quatro animais formam os "Músicos de Bremen"?|Burro, cão, gato e galo|Vaca, porco, pato e rato|Cavalo, cabra, gato e ganso|Lobo, raposa, urso e galo|Na verdade, nunca chegam a ir a Bremen.
ART|1|No conto de Perrault, quem herda o esperto Gato das Botas?|O filho mais novo de um moleiro|Um príncipe|Um caçador|Um lenhador|O gato inventa para o dono o título de Marquês de Carabás.
ART|0|Que artista deixou um urinol assinado numa exposição e chamou-lhe "Fonte"?|Marcel Duchamp|Andy Warhol|Salvador Dalí|Man Ray|Assinou com o nome falso "R. Mutt".
ART|0|Que artista anónimo britânico pinta grafítis com stencil nas ruas?|Banksy|Vhils|Keith Haring|Basquiat|Um quadro seu autodestruiu-se num leilão em 2018.
ART|0|Que artista português cria retratos escavando paredes?|Vhils|Bordalo II|Banksy|Julião Sarmento|Vhils é o nome artístico de Alexandre Farto.
ART|1|Que artista português faz animais gigantes com lixo?|Bordalo II|Vhils|Joana Vasconcelos|Cabrita Reis|O avô dele foi o pintor Real Bordalo.
ART|0|Que artista portuguesa fez um lustre gigante com milhares de tampões?|Joana Vasconcelos|Paula Rego|Helena Almeida|Vieira da Silva|A obra chama-se "A Noiva".
ART|0|Que pintor pintou retratos feitos de frutas e legumes?|Arcimboldo|Bruegel|Caravaggio|Goya|Alguns quadros viram retrato quando se viram ao contrário.
ART|0|Que escultor suspendia peças que se mexem com o ar, os "móbiles"?|Alexander Calder|Henry Moore|Giacometti|Brâncuși|O nome "móbile" foi sugerido por Duchamp.
ART|0|De que era feito o pigmento antigo "azul ultramarino"?|Pedra lápis-lazúli|Flores de anil|Conchas do mar|Vidro moído|Chegou a ser mais caro que o ouro.
ART|0|De que língua vem a palavra portuguesa "azulejo"?|Árabe|Latim|Italiano|Francês|Vem de "az-zulaij", pedrinha polida: não vem de "azul".
ART|0|Que palavra portuguesa vem do tripálio, um antigo instrumento de tortura?|Trabalho|Castigo|Cansaço|Tristeza|O "tripálio" era feito de três paus.
ART|0|De onde vem a palavra "salário"?|Do sal|Da sala|Do salto|Da salsa|Em latim, "salarium" estava ligado ao sal.
ART|0|De que palavra vem "companheiro"?|Quem partilha o pão|Quem partilha a tenda|Quem vai ao campo|Quem toca o sino|Em latim, "cum panis": com pão.
ART|0|A que animal se liga a origem da palavra "vacina"?|À vaca|Ao cavalo|À galinha|Ao porco|A primeira vacina usou a varíola das vacas.
ART|0|De que língua vem a palavra "biombo"?|Japonês|Chinês|Árabe|Hindi|Chegou com os navegadores portugueses.
ART|0|Que cidade deu o nome ao tecido "ganga" azul em inglês, "denim"?|Nîmes|Génova|Manchester|Damasco|"Denim" vem de "de Nîmes"; "jeans" liga-se a Génova.
ECR|1|Que animal é o herói de videojogos Sonic?|Ouriço|Raposa|Toupeira|Gato|Sonic é o ouriço azul da Sega.
ECR|0|Como se chamava Mario na sua primeira aparição, em "Donkey Kong"?|Jumpman|Plumber|Luigi|Hero Boy|O nome Mario veio depois, inspirado no senhorio do armazém da Nintendo nos EUA.
ECR|0|Porque tem o Mario bigode nos primeiros jogos?|Era mais fácil que desenhar a boca|Homenagem a um cantor|Pedido de uma loja|Para parecer velho|Com poucos píxeis, o bigode evitava desenhar a boca.
ECR|1|Qual é o nome da princesa que Mario costuma salvar?|Peach|Zelda|Daisy Duck|Aurora|O nome Peach quer dizer "pêssego" em inglês.
ECR|1|Como se chama o herói de "The Legend of Zelda"?|Link|Zelda|Ganon|Epona|Zelda é a princesa, não o herói.
ECR|1|Que jogo de puzzle, criado na União Soviética, encaixa peças a cair?|Tetris|Pac-Man|Pong|Snake|Foi criado por Alexey Pajitnov em 1984.
ECR|0|Que alimento inspirou a forma do Pac-Man, segundo o seu criador?|Uma pizza sem uma fatia|Um queijo|Um bolo|Uma maçã trincada|Pac-Man vem do japonês "paku", o som de abocanhar.
ECR|0|Que jogo de 1972 imitava o ténis de mesa com duas barras?|Pong|Tetris|Breakout|Frogger|Foi um dos primeiros grandes sucessos da Atari.
ECR|1|Que jogo permite construir um mundo inteiro com blocos?|Minecraft|Fortnite|Rocket League|Tetris|O "Creeper" nasceu de um erro ao desenhar um porco.
ECR|1|Que criatura amarela é a mascote de Pokémon?|Pikachu|Eevee|Snorlax|Charmander|O nome junta sons japoneses de faísca elétrica e de guincho de rato.
ECR|0|Que passatempo de infância inspirou o criador de Pokémon?|Colecionar insetos|Colecionar selos|Pescar|Observar aves|Satoshi Tajiri adorava apanhar bichos em criança.
ECR|0|Que empresa japonesa, hoje dos videojogos, começou a fazer cartas de jogar?|Nintendo|Sega|Sony|Konami|Foi fundada em 1889.
ECR|0|No filme "Star Wars", que som de animal ajudou a criar o rugido do Chewbacca?|Ursos e outros animais|Leões e elefantes|Cavalos|Galinhas|O som é uma mistura gravada de animais como ursos e morsas.
ECR|0|Que ator deu o corpo, mas não a voz, a Darth Vader na trilogia original?|David Prowse|James Earl Jones|Peter Mayhew|Alec Guinness|A voz era de James Earl Jones.
ECR|0|Que ator, escondido num fato de metal, fez de C-3PO?|Anthony Daniels|Kenny Baker|Peter Mayhew|Mark Hamill|R2-D2 era operado por Kenny Baker.
ECR|0|Que dinossauro de "Parque Jurássico" ruge com ajuda de uma cria de elefante?|T-Rex|Velociraptor|Braquiossauro|Tricerátops|O som mistura elefante, tigre e jacaré.
ECR|0|A máscara do vilão de "Halloween" era a cara de que personagem?|Capitão Kirk|Spock|Drácula|Frankenstein|Era uma máscara de William Shatner pintada de branco.
ECR|0|Em "O Feiticeiro de Oz", que cão acompanha Dorothy?|Toto|Rex|Buster|Pipo|A cadela que fez de Toto ganhava mais que muitos figurantes.
ECR|0|Em "O Feiticeiro de Oz", de que cor eram os sapatos no livro original?|Prateados|Vermelhos|Dourados|Verdes|O filme mudou-os para vermelho para brilharem a cores.
ECR|0|Que desenho animado foi o primeiro nomeado para o Óscar de Melhor Filme?|A Bela e o Monstro|O Rei Leão|Toy Story|Up – Altamente|Foi nomeado nos Óscares de 1992.
ECR|0|Que animal de casa inspirou muito os gestos do dragão Toothless?|Gato|Peixe|Hamster|Papagaio|Os animadores inspiraram-se muito em gatos.
ECR|0|Quem faz a voz original do Burro em "Shrek"?|Eddie Murphy|Mike Myers|Will Smith|Chris Rock|Mike Myers faz o Shrek, com sotaque escocês.
ECR|0|Que ator deu a voz original ao Génio de "Aladdin" (1992), quase sempre a improvisar?|Robin Williams|Jim Carrey|Billy Crystal|Danny DeVito|Os animadores desenharam muitas cenas a partir das suas improvisações.
ECR|0|Que ator deu movimentos e voz a Gollum em "O Senhor dos Anéis"?|Andy Serkis|Elijah Wood|Ian Holm|Sean Astin|Atuava em cena e o computador transformava os movimentos.
ECR|0|Em que país foi filmada a trilogia "O Senhor dos Anéis"?|Nova Zelândia|Irlanda|Escócia|Noruega|O cenário da aldeia dos hobbits ainda se pode visitar.
ECR|0|Que ator recusou o papel de Neo em "Matrix" para fazer "Wild Wild West"?|Will Smith|Brad Pitt|Tom Cruise|Nicolas Cage|Keanu Reeves ficou com o papel.
ECR|0|Em "Matrix", o que inspirou o código verde a cair no ecrã?|Receitas de sushi|Listas telefónicas|Partituras|Horários de comboios|O designer usou livros de cozinha japonesa.
ECR|0|O que era a cabeça de cavalo em "O Padrinho"?|Uma cabeça verdadeira|Um boneco de cera|Uma máscara|Um desenho|Veio de uma fábrica de comida para animais.
ECR|0|Que filme de Hitchcock quase não sai de um apartamento com vista para um pátio?|Janela Indiscreta|Vertigo|Rebecca|Os Pássaros|O enorme pátio foi construído em estúdio.
ECR|0|Que realizador costumava aparecer em cameos nos próprios filmes?|Alfred Hitchcock|Orson Welles|John Ford|Billy Wilder|Em "Um Barco e Nove Destinos", aparece num anúncio num jornal.
ECR|1|Que criador de super-heróis aparecia em muitos filmes da Marvel?|Stan Lee|Walt Disney|Bob Kane|Jim Henson|Foi cocriador do Homem-Aranha e dos X-Men.
ECR|1|Que artista criou e dava voz ao sapo Cocas nos Marretas?|Jim Henson|Frank Oz|Walt Disney|Chuck Jones|Frank Oz fazia a Miss Piggy e depois o Yoda.
ECR|1|Que ave gigante e amarela vive na "Rua Sésamo"?|Poupas|Piu-Piu|Zazu|Woodstock|O ator Caroll Spinney deu-lhe vida durante quase cinquenta anos.
ECR|0|A melodia de "Parabéns a Você" nasceu como canção de quê?|De bom-dia na escola|De Natal|De embalar|De marinheiros|Chamava-se "Good Morning to All", das irmãs Hill.
ECR|0|Com que título provisório escreveu Paul McCartney a canção "Yesterday"?|Scrambled Eggs|Sunday Morning|Tomorrow|Blue Coffee|"Ovos mexidos" servia só para segurar a melodia.
ECR|0|A quem se dirigia Paul McCartney na origem de "Hey Jude"?|Ao filho de John Lennon|À sua mãe|A Ringo|A um cão|Era para consolar Julian; primeiro chamava-se "Hey Jules".
ECR|0|A que se deve o nome da banda Pink Floyd?|A dois músicos de blues|A um flamingo|A um bar|A uma tinta|Pink Anderson e Floyd Council.
ECR|0|De onde tiraram os Rolling Stones o seu nome?|De uma canção de Muddy Waters|De um filme|De um provérbio russo|De uma rua|A canção chama-se "Rollin' Stone".
ECR|0|Que canção de Natal nasceu numa aldeia austríaca, tocada com guitarra?|Noite Feliz|Jingle Bells|Adeste Fideles|O Tannenbaum|Foi estreada em 1818, em Oberndorf.
ECR|0|De que fala a letra de "Jingle Bells", que nem menciona o Natal?|De passeios de trenó|De uma ceia em família|De um presépio|Dos Reis Magos|Acabou por ficar ligada ao Natal.
ECR|0|Que compositor escreveu a obra 4′33″, em que o músico não toca?|John Cage|Philip Glass|Erik Satie|Stravinsky|O que se ouve são os sons da sala.
ECR|0|Que estreia de bailado de Stravinsky acabou em tumulto em Paris, em 1913?|A Sagração da Primavera|O Pássaro de Fogo|Petrushka|O Lago dos Cisnes|O público estranhou os ritmos e a coreografia de Nijinsky.
ECR|0|Que instrumento inventou Adolphe Sax?|Saxofone|Clarinete|Tuba|Acordeão|Sax era belga e construtor de instrumentos.
ECR|1|Que instrumento tem teclas e um fole que se abre e fecha?|Acordeão|Órgão|Cravo|Xilofone|O ar empurrado pelo fole faz vibrar pequenas palhetas de metal.
ECR|0|De onde vem o nome "piano"?|De "suave", em italiano|Do nome de um inventor|De uma cidade|De "plano"|Vem de "pianoforte": suave e forte.
ECR|0|De que são feitas tradicionalmente as cerdas do arco de um violino?|Crina de cavalo|Seda|Cabelo humano|Fio de nylon|Passa-se resina para as cerdas agarrarem as cordas.
ECR|0|Que suporte de música antecedeu o CD e tinha dois lados com fita?|Cassete|Disco de vinil|Cartão perfurado|MiniDisc|Uma caneta ou um lápis servia para rebobinar.
ECR|1|Como se chamam os dois esquilos da Disney?|Tico e Teco|Timão e Pumba|Zé e Nico|Pipo e Pepe|Em inglês chamam-se Chip e Dale.
ECR|0|Que ator fazia as próprias cenas perigosas e partiu o tornozelo a saltar entre prédios?|Tom Cruise|Johnny Depp|Tom Hanks|Keanu Reeves|Aconteceu nas filmagens de "Missão Impossível – Fallout".
ECR|0|Que ator engordou e perdeu muito peso durante a pausa de "O Náufrago"?|Tom Hanks|Matt Damon|Christian Bale|Leonardo DiCaprio|A produção parou cerca de um ano para ele emagrecer.
ECR|1|Como se chama a bola de voleibol que é amiga do náufrago no filme?|Wilson|Bob|Spalding|Freddy|O nome vem da marca da bola.
ECR|0|Que filme de 1993 é a preto e branco, com o casaco vermelho de uma menina?|A Lista de Schindler|O Pianista|A Vida é Bela|Cinema Paraíso|Spielberg ganhou com este filme o seu primeiro Óscar de melhor realizador.
ECR|1|Em "E.T.", que doces atrai o extraterrestre?|Reese's Pieces|M&M's|Gomas|Smarties|A marca dos M&M's terá recusado aparecer no filme.
ECR|0|Que máquina do tempo é um carro em "Regresso ao Futuro"?|DeLorean|Mustang|Cadillac|Ferrari|A primeira ideia era usar um frigorífico.
DES|0|No polo aquático, o que é proibido aos jogadores de campo?|Agarrar a bola com as duas mãos|Nadar de costas|Usar touca|Passar pelo ar|Só o guarda-redes, dentro da sua zona, pode usar as duas mãos.
DES|0|No curling, de que rocha são feitas tradicionalmente as pedras?|Granito|Mármore|Basalto|Ardósia|Muito vem da pequena ilha escocesa de Ailsa Craig.
DES|0|Que desporto se chamava originalmente "mintonette"?|Voleibol|Badminton|Andebol|Ténis de mesa|Foi criado por William Morgan em 1895, como alternativa mais calma ao basquetebol.
DES|0|Que objetos serviram de primeiros cestos no basquetebol?|Cestos de pêssegos|Baldes de água|Sacos de café|Chapéus|Ao início era preciso ir buscar a bola ao cesto.
DES|0|De onde vem o nome "badminton"?|De uma casa de campo inglesa|De um rio indiano|De um jogador|De uma cidade chinesa|A casa Badminton pertence ao Duque de Beaufort.
DES|0|De que ave são as penas preferidas nos melhores volantes de badminton?|Ganso|Galinha|Pombo|Pavão|Os melhores volantes levam 16 penas.
DES|0|De que cidade veio o nome "râguebi"?|Rugby, em Inglaterra|Ragusa, em Itália|Riga, na Letónia|Ruão, em França|As regras foram fixadas por alunos dessa escola no século XIX.
DES|1|Que desporto se joga com uma bola e um taco, chamado "stick", sobre relva?|Hóquei em campo|Críquete|Golfe|Polo|Só se pode jogar a bola com o lado plano do stick.
DES|0|No hóquei em campo, que lado do stick se pode usar?|Só o lado plano|Os dois lados|Só o redondo|Só a ponta|Não existem sticks para canhotos.
DES|0|No golfe, para que servem as covinhas da bola?|Para voar mais longe|Para não rolar|Para ser vista|Para pesar menos|As covinhas reduzem o arrasto do ar e ajudam a bola a subir.
DES|0|Como se chama no golfe fazer um buraco com uma pancada a menos que o par?|Birdie|Eagle|Bogey|Albatross|Duas a menos chama-se "eagle", águia.
DES|0|No ténis de mesa, a que altura mínima tem de ser lançada a bola no serviço?|16 cm|5 cm|30 cm|50 cm|E a mão tem de estar aberta.
DES|1|No voleibol, como se chama o jogador com camisola de cor diferente?|Líbero|Capitão|Distribuidor|Pivô|É especialista em defesa e não pode rematar acima da rede.
DES|0|No basquetebol, quantos segundos tem uma equipa para lançar ao cesto?|24|10|45|60|A regra surgiu nos anos 50 para acabar com jogos parados.
DES|0|No andebol, quantos passos se podem dar com a bola na mão, sem driblar?|Três|Um|Cinco|Sete|E só se pode segurar três segundos.
DES|0|No futebol, pode marcar-se golo diretamente de um lançamento lateral?|Não|Sim, sempre|Só de longe|Só no prolongamento|Se entrar na baliza adversária, há pontapé de baliza.
DES|0|No futebol, há fora de jogo num pontapé de baliza?|Não|Sim|Só na área|Só no fim|Também não há num lançamento lateral ou canto.
DES|1|Que sinal faz o árbitro de futebol para pedir a revisão do VAR?|Desenha um ecrã no ar|Levanta duas mãos|Cruza os braços|Aponta para o céu|O VAR estreou-se num Mundial em 2018, na Rússia.
DES|0|No râguebi, para onde se pode passar a bola com as mãos?|Para trás ou para o lado|Só para a frente|Para onde quiser|Só para o capitão|Para avançar com a bola, corre-se ou chuta-se.
DES|0|Como se chama o desporto escandinavo de correr com mapa e bússola?|Orientação|Triatlo|Trail|Peddy-paper|Nasceu como treino militar na Escandinávia.
DES|0|Que coroa recebiam os vencedores dos Jogos antigos em Olímpia?|De ramos de oliveira|De louros de ouro|De flores|De penas|Os ramos eram cortados de uma oliveira sagrada.
DES|0|Nos Jogos antigos, como competiam os atletas?|Nus|De túnica|De armadura|De sandálias e manto|A palavra "ginásio" vem do grego para "nu".
DES|0|Que país entra sempre primeiro no desfile de abertura olímpico?|Grécia|O país anfitrião|França|O país campeão|E o anfitrião fecha o desfile.
DES|1|Que país inventou o karaté moderno, a partir de Okinawa?|Japão|China|Coreia|Tailândia|"Karaté" significa "mão vazia".
DES|0|De que país é o Muay Thai, o "boxe de oito membros"?|Tailândia|Vietname|Camboja|Japão|Usam-se punhos, cotovelos, joelhos e canelas.
DES|1|De que país são os lutadores de "lucha libre" com máscaras?|México|Espanha|Peru|Cuba|Perder a máscara num combate é uma grande humilhação.
DES|0|Em que desporto os atletas descem de cabeça num trenó individual?|Skeleton|Luge|Bobsleigh|Snowboard|No luge descem de costas, com os pés à frente.
DES|1|Em que desporto se desce a pista de gelo num trenó fechado em equipa?|Bobsleigh|Biatlo|Curling|Skeleton|As equipas empurram o trenó a correr antes de saltar lá para dentro.
DES|0|Que máquina alisa o gelo nos ringues, com o nome do seu inventor?|Zamboni|Caterpillar|Vespa|Bombardier|Frank Zamboni tinha um ringue de patinagem na Califórnia.
DES|0|Que material tem o disco de hóquei no gelo?|Borracha|Plástico|Couro|Madeira|É congelado antes do jogo para saltar menos.
DES|0|No beisebol, quantos "strikes" eliminam um batedor?|Três|Dois|Quatro|Cinco|Ao fim de três eliminações, as equipas trocam de papéis.
DES|0|No críquete, que nome tem o jogador que lança a bola?|Bowler|Pitcher|Batter|Keeper|O lançador faz a bola saltar no chão antes de chegar ao batedor.
DES|0|Quanto pode durar um jogo de críquete internacional do tipo "Test"?|Cinco dias|Duas horas|Um dia|Três horas|E há pausas para almoço e chá.
DES|1|Em que desporto uma prancha no mar é puxada por um grande papagaio?|Kitesurf|Windsurf|Parapente|Canoagem|O vento no papagaio permite dar grandes saltos.
DES|0|Que arquipélago é o berço do surf?|Havai|Fiji|Bali|Maurícia|Era praticado pela realeza havaiana.
DES|0|Que praia portuguesa é famosa pelas ondas gigantes?|Praia do Norte, na Nazaré|Praia da Rocha|Praia da Figueirinha|Praia de Moledo|Um enorme canhão submarino ajuda a formar as ondas.
DES|0|Que atleta portuguesa ganhou o ouro nos 10 000 m em Atlanta 1996?|Fernanda Ribeiro|Rosa Mota|Aurora Cunha|Naide Gomes|Fez a última volta a um ritmo impressionante e deixou a adversária chinesa para trás.
DES|0|Que judoca portuguesa ganhou o bronze olímpico no Rio 2016?|Telma Monteiro|Rosa Mota|Patrícia Mamona|Vanessa Fernandes|Foi também várias vezes campeã da Europa.
DES|0|Que triatleta portuguesa ganhou a prata em Pequim 2008?|Vanessa Fernandes|Telma Monteiro|Naide Gomes|Jéssica Augusto|Era filha de um ciclista profissional, Venceslau Fernandes.
DES|0|Que português ganhou o ouro no triplo salto em Tóquio 2020?|Pedro Pichardo|Nélson Évora|Jorge Fonseca|Fernando Pimenta|Pichardo nasceu em Cuba e naturalizou-se português.
DES|1|No jogo francês de atirar bolas de metal para perto de uma bola pequena, chama-se...|Petanca|Boccia|Croquet|Bowling|Em português, a bola pequena chama-se "cochonete".
DES|0|Que desporto paralímpico de precisão é jogado sentado, com bolas macias?|Boccia|Petanca|Curling|Dardos|Portugal tem várias medalhas paralímpicas na modalidade.
DES|0|No goalball, como sabem os jogadores onde está a bola?|Tem guizos lá dentro|Brilha|Cheira|Vibra com um motor|Todos usam vendas e o público deve ficar em silêncio.
DES|0|No futebol para cegos, que palavra se diz ao ir disputar a bola?|"Voy"|"Bola"|"Gol"|"Stop"|"Voy" significa "vou" em espanhol e evita choques.
DES|0|Que prova de resistência automóvel dura um dia inteiro em França?|24 Horas de Le Mans|Rali Dakar|Daytona 500|Indy 500|Vários pilotos revezam-se ao volante do mesmo carro.
DES|0|Que bandeira avisa o fim de uma corrida de Fórmula 1?|Axadrezada|Branca|Verde|Azul|O padrão aos quadrados vê-se bem a grande velocidade.
DES|0|No xadrez, como se chama a jogada em que rei e torre se movem juntos?|Roque|Xeque|Promoção|Gambito|É a única jogada que mexe duas peças do mesmo jogador.
DES|0|Como se chama a captura especial de um peão "de passagem" no xadrez?|En passant|Roque|Gambito|Zugzwang|Só pode ser feita na jogada imediatamente a seguir.
DES|1|Em que peça se pode transformar um peão que chega ao fim do tabuleiro?|Rainha, torre, bispo ou cavalo|Só rainha|Rei|Nenhuma|Assim pode haver duas rainhas do mesmo lado.
COM|1|De que é feita a gelatina tradicional?|Colagénio de animais|Algas apenas|Fécula de batata|Claras de ovo|A versão vegetal usa muitas vezes ágar-ágar, de algas.
COM|0|Porque é que o abacaxi faz "picar" a língua?|Tem uma enzima que ataca proteínas|Tem pimenta|É muito salgado|Tem espinhos microscópicos vivos|A enzima chama-se bromelina e impede a gelatina de solidificar.
COM|1|Porque é que um ovo muito velho boia na água?|Tem mais ar lá dentro|A casca engrossa|A gema cresce|Ganha sal|Um ovo fresco fica deitado no fundo.
COM|0|De que flor se colhe o açafrão?|Um croco|Uma orquídea|Uma rosa|Um girassol|Cada flor dá apenas três estigmas, apanhados à mão.
COM|0|A que parte da planta chamamos alcaparra?|Botão de flor|Semente|Raiz|Folha|Se ficar na planta, o botão abre numa bela flor branca.
COM|0|Que parte do ruibarbo se come, já que as folhas são tóxicas?|Os talos|As raízes|As flores|As sementes|As folhas têm muito ácido oxálico.
COM|1|Qual destes cresce em cachos no tronco de uma erva gigante?|Banana|Coco|Manga|Papaia|A bananeira não é árvore: é uma erva gigante.
COM|0|Em que fruto, botanicamente, se inclui a banana?|É uma baga|É uma noz|É um legume|É uma drupa|O morango, ao contrário, não é uma baga.
COM|1|Onde crescem os amendoins?|Debaixo da terra|No alto de árvores|Em trepadeiras|Dentro de água|A flor, depois de fecundada, enterra-se no solo e forma a vagem.
COM|0|Que fruto pode flutuar e viajar pelo mar até germinar noutra ilha?|Coco|Manga|Abacate|Figo|A casca fibrosa funciona como uma boia.
COM|0|Que ingrediente japonês é feito de flocos secos de bonito?|Katsuobushi|Nori|Miso|Wakame|É a base do caldo "dashi", e os flocos parecem "dançar" sobre a comida quente.
COM|0|De que peixe venenoso é o prato japonês "fugu"?|Peixe-balão|Peixe-leão|Peixe-pedra|Peixe-espada|Os cozinheiros precisam de licença especial.
COM|0|Que prato japonês é massa em caldo, com vários toppings?|Ramen|Sushi|Tempura|Onigiri|O ramen chegou ao Japão a partir da China.
COM|1|Que bolinho japonês de arroz se leva no lanche, muitas vezes com alga?|Onigiri|Mochi doce|Gyoza|Tamagoyaki|A forma triangular é a mais conhecida.
COM|0|De que país é o "kimbap", rolo de arroz com alga?|Coreia|China|Tailândia|Japão|O arroz é temperado com óleo de sésamo, e não com vinagre como no sushi.
COM|0|Que prato indiano é um folhado triangular frito, com recheio de legumes?|Samosa|Naan|Dosa|Paneer|Os portugueses têm uma prima: a chamuça.
COM|0|O que é o "paneer" indiano?|Um queijo fresco|Um pão|Um molho|Um arroz|Não derrete ao cozinhar.
COM|0|Como se chama a bebida indiana de iogurte batido?|Lassi|Chai|Kefir|Ayran|Pode ser doce, com manga, ou salgado.
COM|1|De que país é o "pad thai", prato de massa de arroz salteada?|Tailândia|China|Índia|Japão|Foi promovido pelo governo tailandês nos anos 30 e 40.
COM|0|Como se faz o leite de coco?|Espremendo a polpa ralada|Recolhendo a água de dentro|Moendo a casca|Fervendo as flores|A água de coco é outra coisa.
COM|0|Que bolinhas fritas de grão ou fava são típicas do Médio Oriente?|Falafel|Kebab|Tabule|Baklava|É servido muitas vezes dentro de pão pita.
COM|0|De que se faz o "tabule" libanês?|Salsa e trigo partido|Arroz e lentilhas|Couscous e carne|Grão e iogurte|Leva também tomate, hortelã e sumo de limão.
COM|0|Que doce de massa folhada com mel e frutos secos se come na Grécia e Turquia?|Baklava|Cannoli|Churro|Strudel|São muitas camadas de massa fina como papel.
COM|0|Que pão etíope esponjoso serve de prato e de talher?|Injera|Pita|Chapati|Focaccia|É feito de um cereal minúsculo, o teff.
COM|0|Que país do Norte de África deu nome ao guisado feito em barro cónico, a "tajine"?|Marrocos|Egito|Sudão|Líbia|A tampa em cone faz o vapor condensar e voltar à comida.
COM|0|Que prato da África Ocidental é arroz cozido com tomate, alvo de rivalidade?|Arroz jollof|Arroz jambalaya|Arroz biryani|Arroz pilau|Nigéria e Gana discutem há anos quem o faz melhor.
COM|1|Que queijo francês é famoso por ter veios azuis e maturar em grutas?|Roquefort|Brie|Camembert|Emmental|Os veios são bolor do género Penicillium.
COM|0|De que país é originário o queijo "gouda"?|Países Baixos|Bélgica|Dinamarca|Suíça|O nome vem da cidade onde era comercializado.
COM|0|Que queijo italiano é chamado "rei dos queijos" e se rala sobre massa?|Parmigiano-Reggiano|Gorgonzola|Ricotta|Taleggio|As rodas pesam cerca de 40 kg.
COM|0|De que país é a "poutine", batatas fritas com queijo e molho?|Canadá|Bélgica|Estados Unidos|Irlanda|Nasceu no Quebeque nos anos 50.
COM|1|De que país são os "nachos"?|México|Espanha|Peru|Argentina|Foram criados por um homem chamado Ignacio, "Nacho".
COM|1|Qual foi a origem do nome "hambúrguer"?|Da cidade de Hamburgo|Do fiambre|Do inventor Burger King|De uma erva|Apesar de "ham" ser fiambre em inglês, não vem daí.
COM|1|De que cidade dos Estados Unidos vem a pizza "de massa funda"?|Chicago|Boston|Miami|Denver|Leva o queijo por baixo e o molho por cima.
COM|0|Que cereal se usa na "polenta" italiana?|Milho|Trigo|Aveia|Cevada|Antes de o milho chegar da América, faziam-se papas parecidas com outros cereais.
COM|0|Que sobremesa italiana significa "puxa-me para cima"?|Tiramisu|Panna cotta|Cannoli|Zabaione|Leva café, que ajuda a "puxar" a energia.
COM|0|O que significa "panna cotta" em italiano?|Nata cozida|Pão doce|Creme frio|Leite gelado|É feita de natas aquecidas e gelatina.
COM|1|Que sobremesa francesa tem uma crosta de açúcar queimado por cima?|Leite-creme|Mousse|Éclair|Macaron|Em francês chama-se "crème brûlée".
COM|0|Que bolo francês em forma de concha um escritor tornou famoso?|Madalena|Éclair|Canelé|Financier|Proust escreveu sobre a memória ao molhá-la no chá.
COM|0|Que bolo austríaco de chocolate leva compota de alperce?|Sachertorte|Strudel|Floresta Negra|Linzer|Foi alvo de disputa judicial entre duas casas de Viena.
COM|0|De que país é o "strudel" de maçã, muito ligado a Viena?|Áustria|Suíça|Suécia|Polónia|A massa estica-se até ficar tão fina que se consegue ler através dela.
COM|0|Que bolo alemão leva chantilly e cerejas?|Floresta Negra|Sacher|Stollen|Baumkuchen|Leva também "kirsch", uma aguardente de cereja.
COM|0|Que pão doce alemão com frutas secas se come no Natal?|Stollen|Pretzel|Panettone|Kouglof|A forma, coberta de açúcar, lembra o Menino Jesus envolto em panos.
COM|1|Que bolo italiano alto, com frutas, se come no Natal?|Panettone|Cannoli|Tiramisu|Biscotti|Nasceu em Milão.
COM|1|Que pão alemão tem forma de nó e sal grosso por cima?|Pretzel|Bagel|Ciabatta|Baguete|Antes de ir ao forno, passa por um banho alcalino que lhe dá a cor castanha.
COM|0|Que bolinho redondo com furo é cozido em água antes de ir ao forno?|Bagel|Donut|Churro|Brioche|A fervura dá-lhe a crosta brilhante e o miolo denso.
COM|1|Em que país é típico o "churro" com chocolate quente?|Espanha|Itália|Grécia|Áustria|A massa é frita e passada em açúcar.
COM|1|De que fruto é feita a marmelada portuguesa?|Marmelo|Maçã|Pera|Pêssego|A palavra inglesa "marmalade" vem da portuguesa "marmelada".
COM|0|Que mineral era usado para conservar a carne e o peixe antes dos frigoríficos?|Sal|Cal|Gesso|Carvão|A palavra "salário" está ligada ao sal.
COM|0|Que cozinheiro francês inventou a conservação em frascos fervidos?|Nicolas Appert|Louis Pasteur|Auguste Escoffier|Carême|Ganhou um prémio do governo de Napoleão.
COM|1|Que doce gelado nasceu por um copo esquecido ao frio com um pauzinho?|Gelado de gelo no pau|Cone|Sorvete de bola|Granizado|Frank Epperson tinha 11 anos.
COM|0|Que bebida com bolhas era vendida nas farmácias como tónico?|Refrigerante de cola|Cerveja|Leite com chocolate|Sumo de uva|A Coca-Cola foi criada por um farmacêutico em 1886.
COM|0|Que cereal de pequeno-almoço nasceu de um sanatório nos Estados Unidos?|Flocos de milho|Granola de arroz|Papas de aveia|Muesli|Foi obra dos irmãos Kellogg.
ART|1|Como se chama o pássaro amarelo amigo do Snoopy?|Woodstock|Piu-Piu|Zazu|Poupas|O nome vem do famoso festival de música.
ECR|1|Como se chama o companheiro dinossauro verde do Mario?|Yoshi|Toad|Bowser|Wario|Estreou-se em "Super Mario World", de 1990.
ECR|1|Como se chama o caracol de estimação do SpongeBob?|Gary|Larry|Patrick|Plankton|Faz "miau" como um gato.
ECR|1|Que animal é o Patrick, amigo do SpongeBob?|Estrela-do-mar|Lula|Caranguejo|Esquilo|Vive debaixo de uma pedra.
DES|1|No judo, o que se faz antes e depois do combate, como sinal de respeito?|Uma vénia|Um aperto de mão|Um salto|Um grito|O judo dá grande valor ao respeito pelo adversário.
DES|0|Que desporto se joga numa piscina com sticks curtos e um disco no fundo?|Hóquei subaquático|Polo aquático|Natação sincronizada|Curling|Os jogadores usam barbatanas e tubo de respiração.
DES|0|Que desporto junta rounds de xadrez com rounds de boxe?|Xadrez-boxe|Pentatlo moderno|Biatlo|Muay Thai|Ganha-se por xeque-mate ou por KO.
DES|0|Em que país se disputa o campeonato do mundo de carregar a mulher às costas?|Finlândia|Noruega|Canadá|Áustria|O prémio tradicional é o peso da mulher em cerveja.
DES|1|Em que desporto se salta numa cama elástica nos Jogos Olímpicos?|Trampolins|Saltos para a água|Atletismo|Esgrima|Os ginastas sobem a vários metros de altura enquanto fazem mortais.
DES|0|Quantas disciplinas tem o heptatlo feminino?|Sete|Cinco|Nove|Dez|"Hepta" quer dizer sete em grego.
DES|1|Que desporto olímpico se faz a saltar de uma prancha para a piscina?|Saltos para a água|Natação artística|Remo|Vela|Os juízes valorizam uma entrada na água quase sem salpicos.
DES|0|Que arte de luta japonesa usa espadas de bambu e armadura?|Kendo|Aikido|Sumo|Judo|Os golpes são acompanhados de um grito, o "kiai".
COM|1|Que legume faz a urina de algumas pessoas ter um cheiro forte?|Espargos|Cenoura|Alface|Pepino|Vem de compostos com enxofre, e nem toda a gente consegue cheirá-los.
COM|1|Que legume pode deixar o xixi cor-de-rosa?|Beterraba|Pimento|Tomate|Rabanete|A cor vem de pigmentos chamados betalaínas.
COM|0|De que se faz o "chucrute" alemão?|Couve fermentada|Pepino em vinagre|Nabo cozido|Batata ralada|A fermentação deixa-o ácido e ajuda a conservá-lo.
`;
