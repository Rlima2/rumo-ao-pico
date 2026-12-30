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
GEO|0|Que país africano se chamava Abissínia?|Etiópia|Sudão|Eritreia|Quénia|Resistiu à colonização, tirando a ocupação italiana de 1936 a 1941.
GEO|0|Como se chamava antigamente o Burkina Faso?|Alto Volta|Alto Níger|Alto Senegal|Alto Nilo|O nome atual quer dizer algo como "terra das pessoas íntegras".
GEO|0|Que país se chamava Daomé até 1975?|Benim|Togo|Gana|Níger|É considerado um dos berços do vodu.
GEO|0|Que país africano se chamava Costa do Ouro antes da independência?|Gana|Guiné|Libéria|Serra Leoa|Foi a primeira colónia subsariana britânica a ficar independente.
GEO|1|Em que país africano fica a enorme cratera de Ngorongoro?|Tanzânia|Namíbia|Botsuana|Zâmbia|É a cratera de um vulcão colapsado, cheia de animais.
GEO|0|Que país africano tem as dunas vermelhas de Sossusvlei?|Namíbia|Argélia|Mali|Somália|Algumas dunas passam os 300 metros de altura.
GEO|0|Em que país fica a cidade de Lalibela, com igrejas escavadas na rocha?|Etiópia|Egito|Eritreia|Sudão|Uma delas, São Jorge, tem a forma de uma cruz vista de cima.
GEO|0|Em que país o rio Okavango forma um grande delta que acaba em pleno deserto?|Botsuana|Namíbia|Angola|Zâmbia|A água nunca chega ao mar: evapora-se ou infiltra-se.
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
GEO|0|Como se chama o exame que obriga os taxistas de Londres a decorar ruas?|The Knowledge|The Challenge|The Map|The Route|Pode levar anos a preparar.
GEO|0|Que país europeu tem uma república monástica onde mulheres não podem entrar?|Grécia|Itália|Bulgária|Sérvia|É o Monte Atos.
GEO|0|Em que arquipélago fica Sark, uma ilha onde os carros não são permitidos?|Ilhas do Canal|Ilhas Faroé|Ilhas Aland|Ilhas Órcades|Anda-se a pé, de bicicleta ou de carroça.
GEO|0|Que aldeia neerlandesa é famosa por ter canais em vez de ruas no centro?|Giethoorn|Volendam|Marken|Zaandam|Muitas casas só se alcançam por ponte ou barco.
GEO|0|Em que país fica Hallstatt, uma aldeia à beira de um lago muito fotografada?|Áustria|Suíça|Eslovénia|Alemanha|Chegaram a construir uma cópia da aldeia na China.
GEO|1|Que país tem um hotel de gelo reconstruído todos os invernos em Jukkasjärvi?|Suécia|Noruega|Finlândia|Islândia|O gelo vem do rio Torne.
GEO|0|Que país tem uma cidade mineira onde se vive debaixo do chão, Coober Pedy?|Austrália|Chile|Namíbia|Canadá|Debaixo do chão a temperatura é muito mais suportável.
GEO|0|Em que arquipélago norueguês fica a "arca" de sementes do mundo?|Svalbard|Lofoten|Faroé|Órcades|Está escavada numa montanha gelada para guardar sementes.
GEO|0|Que arquipélago entre a Islândia e a Noruega pertence ao reino da Dinamarca?|Faroé|Shetland|Lofoten|Aland|Há ovelhas que já andaram com câmaras para mapear os caminhos.
GEO|0|Em que país fica a Calçada dos Gigantes, com colunas hexagonais?|Irlanda do Norte|Escócia|País de Gales|Islândia|São cerca de 40 mil colunas de basalto.
GEO|0|Que rua em Dunedin, na Nova Zelândia, é famosa por ser muito íngreme?|Baldwin Street|Lombard Street|Abbey Road|Rambla|Já houve corridas de rebolar bolas por ela abaixo.
GEO|1|Em que cidade dos EUA há uma rua cheia de curvas, a Lombard Street?|São Francisco|Boston|Chicago|Miami|As curvas servem para descer uma colina muito íngreme.
GEO|0|Em que cidade japonesa fica o cruzamento de Shibuya, cheio de gente?|Tóquio|Quioto|Osaka|Kobe|Num só sinal verde podem atravessar milhares de pessoas.
GEO|1|Em que país se conduz pela esquerda?|Japão|Espanha|Brasil|China|Moçambique e o Reino Unido também conduzem pela esquerda.
GEO|0|Que país mudou da esquerda para a direita a conduzir num só dia, em 1967?|Suécia|Noruega|Finlândia|Irlanda|Chamaram-lhe o "Dia H".
GEO|0|Qual destes países africanos conduz pela esquerda?|Zâmbia|Gabão|Camarões|Chade|A herança britânica marca as estradas.
GEO|0|Que país tem as tendas redondas chamadas "ger"?|Mongólia|Butão|Laos|Iémen|A porta costuma virar-se para sul.
GEO|0|Que cidade de arranha-céus de barro, no Iémen, é chamada a "Manhattan do deserto"?|Shibam|Sanaa|Aden|Mukalla|Alguns prédios têm sete ou mais andares de adobe.
GEO|0|Que país tem a maior ilha de areia do mundo, K'gari (Fraser)?|Austrália|Indonésia|Brasil|Índia|Cresce floresta tropical em cima da areia.
GEO|0|Em que país fica a região da Capadócia, com as "chaminés de fadas"?|Turquia|Irão|Grécia|Síria|Há cidades subterrâneas inteiras escavadas na rocha.
GEO|0|Que país tem os pilares de Zhangjiajie, que inspiraram montanhas de um filme?|China|Japão|Coreia do Sul|Vietname|São pilares de arenito altos e cobertos de vegetação.
GEO|0|Que país do Golfo criou ilhas artificiais em forma de palmeira?|Emirados Árabes Unidos|Catar|Kuwait|Omã|A Palm Jumeirah vê-se bem em fotografias aéreas.
GEO|1|Em que cidade fica o Burj Khalifa, o edifício mais alto do mundo ao abrir em 2010?|Dubai|Doha|Riade|Cairo|Tem mais de 800 metros de altura.
GEO|1|Que cidade tem uma estátua de uma Pequena Sereia sentada numa rocha?|Copenhaga|Oslo|Estocolmo|Helsínquia|A sereia vem de um conto de Andersen.
GEO|1|Em que cidade belga fica o "Manneken Pis", o menino a fazer chichi?|Bruxelas|Antuérpia|Bruges|Gante|Tem um guarda-roupa com centenas de fatos.
GEO|1|Em que cidade fica o Atomium, um cristal de ferro ampliado a uma escala gigante?|Bruxelas|Berlim|Genebra|Viena|Foi construído para a Exposição de 1958.
GEO|1|Que cidade tem a Ópera com telhados em forma de velas?|Sydney|Auckland|Singapura|Vancouver|O arquiteto era dinamarquês, Jørn Utzon.
GEO|1|Que cidade tem a famosa Porta de Brandeburgo?|Berlim|Munique|Hamburgo|Viena|Durante o muro, ficava numa zona fechada.
GEO|1|Em que cidade fica a Praça Vermelha e a catedral de cúpulas coloridas?|Moscovo|Quieve|Minsk|São Petersburgo|A praça chamava-se "Vermelha" por uma palavra que também queria dizer bonita.
GEO|0|Em que país fica o Buda gigante de Leshan, escavado numa falésia?|China|Tailândia|Japão|Sri Lanka|Tem cerca de 71 metros de altura.
GEO|0|Em que país fica Borobudur, o enorme templo budista?|Indonésia|Malásia|Índia|Camboja|Fica na ilha de Java.
GEO|0|Que cidade indiana é chamada a "Cidade Cor-de-Rosa"?|Jaipur|Jodhpur|Udaipur|Agra|O centro foi pintado para receber um príncipe britânico em 1876.
GEO|0|Que cidade marroquina é famosa pelas casas pintadas de azul?|Chefchaouen|Essaouira|Meknès|Ouarzazate|Fica nas montanhas do Rif.
GEO|0|Que ilha grega é conhecida pelas casas brancas e cúpulas azuis numa caldeira?|Santorini|Rodes|Creta|Corfu|A ilha é o que resta de um grande vulcão.
GEO|1|Em que ilha ficam as piscinas naturais de lava de Porto Moniz?|Madeira|Terceira|Santa Maria|Porto Santo|A lava criou tanques que o mar enche.
GEO|0|Que ilha dos Açores é famosa pelas fajãs e por um queijo curado picante?|São Jorge|Flores|Corvo|Faial|As fajãs são terrenos planos formados por derrocadas ou lava.
GEO|1|Qual é a ilha mais pequena dos Açores?|Corvo|Graciosa|Flores|Santa Maria|Tem pouco mais de 400 habitantes.
GEO|0|Em que ilha dos Açores há o vulcão dos Capelinhos, que aumentou a ilha?|Faial|Pico|Terceira|São Miguel|A erupção de 1957 e 1958 cobriu o farol de cinzas.
GEO|0|Que aldeia portuguesa do Gerês foi submersa por uma barragem?|Vilarinho das Furnas|Sistelo|Piódão|Monsanto|Reaparece quando a água desce muito.
GEO|1|Que aldeia portuguesa é famosa por ter casas entre rochedos gigantes?|Monsanto|Óbidos|Marvão|Monsaraz|Há casas em que o telhado é um único pedregulho.
GEO|0|Que aldeia portuguesa é feita quase toda de xisto, em anfiteatro, na serra do Açor?|Piódão|Sortelha|Castelo Rodrigo|Almeida|As portas azuis fazem contraste com o xisto escuro.
GEO|1|Que vila portuguesa é famosa por ondas gigantes?|Nazaré|Peniche|Sines|Ericeira|Um canhão submarino ajuda a fazer crescer as ondas.
GEO|0|Em que rio fica a barragem do Alqueva?|Guadiana|Tejo|Sado|Douro|Criou um dos maiores lagos artificiais da Europa.
GEO|0|Que cidade alentejana junto a Espanha tem fortificações em forma de estrela?|Elvas|Beja|Tomar|Leiria|Elvas tem um enorme aqueduto e fortificações classificadas.
GEO|0|Que país se liga à Dinamarca pela ponte-túnel de Øresund?|Suécia|Noruega|Alemanha|Polónia|É ponte e túnel, ligados por uma ilha artificial chamada Peberholm.
GEO|0|Que país tem o túnel de Seikan, que liga duas das suas ilhas por baixo do mar?|Japão|Indonésia|Filipinas|Itália|Liga Honshu a Hokkaido.
GEO|0|Que país tem a ilha Kiritimati, das primeiras a ver o Ano Novo?|Quiribáti|Samoa|Tonga|Fiji|Algumas ilhas estão 14 horas à frente de Londres.
GEO|0|Que país do Pacífico saltou um dia do calendário em 2011?|Samoa|Fiji|Vanuatu|Palau|Mudou de lado na linha de data para acertar o calendário com a Austrália e a Nova Zelândia.
GEO|1|Que ilha do Índico é famosa pela migração de milhões de caranguejos vermelhos?|Ilha do Natal|Ilha da Páscoa|Ilha de Ascensão|Ilha de Reis|Um capitão inglês deu-lhe o nome por lá passar no Natal de 1643.
GEO|0|Que território britânico é a ilha mais remota com aldeia, no Atlântico Sul?|Tristão da Cunha|Santa Helena|Bermudas|Malvinas|Tem o nome de um navegador português.
GEO|0|Qual é o nome do ponto do oceano mais afastado de qualquer terra?|Ponto Nemo|Ponto Zero|Polo Gelado|Abismo Azul|O nome vem do capitão de "Vinte Mil Léguas Submarinas".
GEO|0|Que linha no mapa separa, mais ou menos, um dia do outro?|Linha de Data|Meridiano zero|Equador|Trópico de Câncer|Atravessa o Pacífico e faz ziguezagues para evitar ilhas.
GEO|0|Que tipo de mapa faz a Gronelândia parecer do tamanho de África?|Projeção de Mercator|Mapa de Peters|Carta estelar|Mapa de relevo|Na realidade, África é cerca de 14 vezes maior.
GEO|0|Em que país a capital passou em 1991 para Abuja, uma cidade planeada de raiz?|Nigéria|Gana|Camarões|Níger|Antes a capital era Lagos.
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
GEO|0|Que país da Ásia Central tem o lago Issyk-Kul, que quase não gela?|Quirguistão|Tajiquistão|Mongólia|Afeganistão|O nome significa "lago quente".
GEO|0|Que país da América do Sul tem o enorme Pantanal, além de Bolívia e Paraguai?|Brasil|Argentina|Peru|Uruguai|É uma das maiores zonas húmidas do planeta.
GEO|1|Em que ilha vive o lémure de cauda anelada?|Madagáscar|Bornéu|Sumatra|Cuba|Gosta de apanhar sol sentado, de braços abertos.
HIS|1|Na Idade Média, muitas vezes usava-se um prato feito de quê?|Pão|Palha|Couro|Folhas|O "trencher" de pão duro podia comer-se no fim ou dar-se aos pobres.
HIS|1|Na Europa, o que foi moda usar na cabeça nos séculos XVII e XVIII?|Perucas|Turbantes|Penas de avestruz|Capacetes|Empoavam-nas com farinha ou amido.
HIS|1|Antes da borracha, o que se usava para apagar traços a lápis?|Miolo de pão|Cinza|Sal|Algodão|O químico Priestley notou que a borracha apagava, em 1770.
HIS|1|Como comiam os romanos ricos nos grandes banquetes?|Deitados|De pé|De cócoras|Em cadeiras altas|Nos banquetes reclinavam-se em leitos à volta da mesa.
HIS|0|Que cor era tão cara em Roma que ficou associada a imperadores?|Púrpura|Verde|Amarelo|Cinzento|O corante vinha de um molusco: eram precisos milhares.
HIS|0|De que inseto se extraía o vermelho "carmim"?|Cochonilha|Joaninha|Formiga|Escaravelho|Os povos da América já a criavam antes dos europeus chegarem.
HIS|0|Que rocha azul era moída para fazer o azul ultramarino?|Lápis-lazúli|Turquesa|Safira|Ametista|Vinha sobretudo do Afeganistão e valia mais que ouro.
HIS|1|Que fruta era tão rara na Europa que se alugava para enfeitar festas?|Ananás|Maçã|Pera|Uva|Na Inglaterra do século XVIII um ananás era sinal de riqueza.
HIS|0|Que planta, hoje na cozinha italiana, se pensou ser venenosa na Europa?|Tomate|Cebola|Alho|Couve|É parente da beladona, o que lhe deu má fama.
HIS|0|Quem convenceu os franceses a comer batata, guardando-a com soldados?|Parmentier|Pasteur|Diderot|Voltaire|A guarda despertava a curiosidade e as pessoas levavam batatas.
HIS|0|Que palavra portuguesa veio do árabe e quer dizer "se Deus quiser"?|Oxalá|Saudade|Adeus|Bravo|Vem de "law sha' Allah".
HIS|1|Como aparece o número 4 em muitos relógios com numeração romana?|IIII|IIX|VI|IIV|É a forma tradicional dos relojoeiros, em vez de IV.
HIS|0|Em que base contavam os maias?|Base 20|Base 10|Base 2|Base 12|Contavam com dedos das mãos e dos pés.
HIS|0|De onde vem o costume de dividir a hora em 60 minutos?|Babilónios|Romanos|Vikings|Incas|Usavam um sistema de base 60.
HIS|0|Que povo criou um calendário de 365 dias dividido em 12 meses de 30?|Egípcios|Celtas|Hunos|Fenícios|Os 5 dias restantes eram de festa.
HIS|0|Quantos dias foram "saltados" em 1582 ao adotar o calendário gregoriano?|10|2|30|100|Em Portugal, ao 4 de outubro seguiu-se o 15.
HIS|0|Antes da pólvora, o que usavam os chineses para afastar maus espíritos com estrondo?|Bambu a arder|Espelhos|Leques|Sedas|O bambu estala com o calor, e daí vem o nome chinês dos petardos.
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
HIS|0|Que alimento foi inventado ao deixar uma bebida de fruta com pau ao frio?|Gelado de pau|Chupa-chupa|Gomas|Pipocas|Foi um rapaz de 11 anos, Frank Epperson.
HIS|1|Que eletrodoméstico nasceu quando um engenheiro viu um chocolate derreter?|Micro-ondas|Forno a lenha|Torradeira|Frigorífico|Percy Spencer trabalhava com radares.
HIS|1|Que invenção saiu de umas sementes agarradas ao pelo de um cão?|Velcro|Fecho de correr|Alfinete|Elástico|George de Mestral olhou para os carrapiços ao microscópio.
HIS|0|Que cola fraca acabou a dar origem a papelinhos amarelos?|Post-it|Fita-cola|Lacre|Selo|A cola parecia um fracasso até alguém a usar como marcador de livros.
HIS|1|Antes dos carros, o que era um grande problema de sujidade nas cidades?|Estrume de cavalo|Fumo de gasolina|Plástico|Pastilhas|Havia milhares de cavalos a trabalhar em cada grande cidade.
HIS|1|Antes dos frigoríficos, como se conservava muitas vezes a carne?|Salgada ou fumada|Embrulhada em papel|Pintada|Enterrada em areia molhada|O bacalhau salgado é um exemplo.
HIS|1|Que profissão vendia água pelas ruas antes da água canalizada?|Aguadeiro|Carvoeiro|Leiteiro|Almocreve|Em Lisboa muitos eram galegos.
HIS|1|Quem passava na rua com uma gaita a anunciar que afiava facas?|Amolador|Padeiro|Ardina|Sapateiro|Ainda há quem diga que o apito traz chuva.
HIS|1|Como se chamava o jovem que vendia jornais na rua a gritar?|Ardina|Moço de fretes|Arrais|Meirinho|Muitos eram crianças.
HIS|0|Nas fábricas de charutos de Cuba, o que animava os operários enquanto enrolavam?|Alguém a ler em voz alta|Um torneio de cartas|Uma orquestra ao vivo|Um teatro de fantoches|Eram muitas vezes os próprios operários que pagavam ao leitor.
HIS|0|Que óleo, tirado de um animal marinho, iluminou muitas lâmpadas?|Óleo de baleia|Óleo de foca-monge|Óleo de atum|Óleo de polvo|A procura quase levou algumas espécies à extinção.
HIS|1|Como se chamavam as carroças puxadas por cavalos que levavam correio e pessoas?|Diligências|Trenós|Liteiras|Quadrigas|Paravam em estações para mudar os cavalos.
HIS|1|Como se chamava a cadeira fechada carregada por homens para transportar ricos?|Liteira|Carroça|Charrete|Trenó|Algumas iam entre duas mulas.
HIS|1|Os navios mediam a velocidade com uma corda cheia de quê?|Nós|Sinos|Penas|Moedas|Daí a unidade "nó".
HIS|0|Que aparelho grego, achado num naufrágio, calculava posições de astros?|Mecanismo de Anticítera|Astrolábio de Ulug|Ábaco|Roda de Heron|Tem engrenagens de bronze com mais de dois mil anos.
HIS|1|Os incas não tinham cavalos. Que animal usavam para carregar?|Lama|Camelo|Burro|Elefante|Os lamas cospem quando se irritam.
HIS|0|Como se chamavam os mensageiros incas que corriam por estafetas?|Chasquis|Curacas|Yanas|Amautas|Passavam mensagens por milhares de quilómetros.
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
HIS|0|Que dinastia construiu boa parte da Grande Muralha que hoje visitamos?|Ming|Tang|Han|Song|Usaram muito tijolo nos troços perto de Pequim.
HIS|0|Que comida era misturada na argamassa de muros chineses antigos?|Arroz glutinoso|Massa|Soja|Batata|O amido deixava a argamassa muito resistente.
HIS|0|Que almirante chinês fez grandes viagens até África no século XV?|Zheng He|Sun Tzu|Kublai Khan|Lao Tsé|Levou uma girafa para a corte chinesa.
HIS|0|Que período fechou o Japão a quase todos os estrangeiros?|Sakoku|Meiji|Heian|Jomon|Os holandeses comerciavam numa ilhota em Nagasáqui.
HIS|0|Que capital antiga do Japão antecedeu Tóquio?|Quioto|Osaka|Nagasáqui|Hiroxima|O nome Tóquio quer dizer "capital do leste".
HIS|1|Que arma tradicional usavam os samurais, de lâmina curva?|Katana|Cimitarra|Florete|Gládio|Forjar uma podia levar muitos dias.
HIS|0|Que rei indiano, depois de uma guerra sangrenta, adotou o budismo?|Asoka|Akbar|Babur|Shivaji|Mandou gravar mensagens em pilares de pedra.
HIS|0|Para quem mandou o imperador Shah Jahan construir o Taj Mahal?|Para a sua esposa|Para a sua mãe|Para o seu pai|Para um santo|Mumtaz Mahal morreu a dar à luz.
HIS|0|Que jogo de tabuleiro teve origem na Índia, antes de chegar à Europa?|Xadrez|Damas chinesas|Monopólio|Dominó|Começou como "chaturanga".
HIS|0|Que jogo egípcio antigo aparece em pinturas de túmulos?|Senet|Mancala|Gamão moderno|Damas|Tutankhamon tinha vários.
HIS|0|O que punham os egípcios nos olhos para os proteger do sol?|Traço preto (kohl)|Sumo de limão|Mel|Cinza branca|Usavam-no homens e mulheres.
HIS|0|O que raparam os antigos egípcios como sinal de luto pelo gato?|Sobrancelhas|Cabeça toda|Braços|Pernas|Conta-o Heródoto.
HIS|1|Que instrumento usavam os escribas egípcios para escrever?|Cana afiada|Caneta de tinta|Lápis|Giz|A tinta preta vinha da fuligem.
HIS|0|Que alimento, achado em túmulos egípcios, quase não se estraga?|Mel|Leite|Pão|Peixe|Tem muito açúcar e pouca água.
HIS|1|Como se chamava o mercado e praça central de uma cidade grega?|Ágora|Fórum|Acrópole|Anfiteatro|A "agorafobia" vem daí.
HIS|0|Como se chamava a praça central romana, parecida com a ágora grega?|Fórum|Coliseu|Circo|Termas|Era o coração da política e do comércio.
HIS|1|Onde os romanos iam tomar banho e conviver?|Termas|Fontes da rua|Rios|Aquedutos|Havia salas frias, mornas e quentes.
HIS|0|De que material é feita a cúpula do Panteão de Roma, de pé há quase 1900 anos?|Betão|Aço|Mármore maciço|Gesso|É betão romano, sem armação de ferro.
HIS|0|Que povo tinha "Valhalla" como paraíso dos guerreiros?|Vikings|Celtas|Gregos|Hunos|Quem não morria em combate ia para outros lugares.
HIS|1|Como se chamam as letras usadas pelos vikings?|Runas|Hieróglifos|Cirílico|Ideogramas|Gravavam-nas em pedra e madeira.
HIS|0|Que rei dinamarquês deu nome ao "Bluetooth"?|Harald Dente-Azul|Canuto|Erik o Vermelho|Olavo|O logótipo junta as suas iniciais em runas.
HIS|0|Que explorador nórdico chamou "Gronelândia" (terra verde) para atrair colonos?|Erik, o Vermelho|Leif Erikson|Harald|Ragnar|A publicidade funcionou.
HIS|0|Na Idade Média, o que ganhava um cavaleiro quando era investido?|Esporas|Coroa|Cetro|Anel de ouro|"Ganhar as esporas" ainda significa mostrar mérito.
HIS|0|Como se chamava a parte de um castelo mais forte, a última defesa?|Torre de menagem|Barbacã|Ameia|Poterna|Aí vivia muitas vezes o senhor.
HIS|0|Como se chamam as aberturas no chão das varandas das muralhas, por onde se atiravam coisas?|Matacães|Seteiras|Ameias|Arcos|Também se usavam areia e água quente.
HIS|0|O que quer dizer à letra "couvre-feu", recolher obrigatório em francês?|Cobrir o fogo|Fechar as portas|Guardar o gado|Tocar um sino só de festa|Dele vem a palavra inglesa "curfew".
HIS|0|Que profissão tinha nos reis a missão de fazer rir e dizer verdades?|Bobo|Arauto|Camareiro|Pajem|Podia dizer coisas que outros não ousavam.
HIS|1|Que talher demorou séculos a ser aceite no norte da Europa?|O garfo|A colher|A faca|A concha|Muitos achavam-no um luxo exagerado.
HIS|0|Que arquiduque, irmão de um imperador austríaco, reinou no México?|Maximiliano|Alberto|Leopoldo|Rodolfo|Foi fuzilado em 1867.
HIS|0|Que país sul-americano perdeu a saída para o mar numa guerra com o Chile?|Bolívia|Paraguai|Peru|Equador|A Bolívia ainda tem marinha, no lago Titicaca.
HIS|0|Que herói é chamado "o Libertador" de vários países sul-americanos?|Simón Bolívar|Che Guevara|Zapata|Tupac Amaru|A Bolívia tem o nome em sua honra.
HIS|0|Que imperador inca foi capturado por Pizarro?|Atahualpa|Huascar|Manco|Pachacuti|Ofereceu encher uma sala de ouro pelo resgate.
HIS|0|Que último imperador asteca deu nome a muitas ruas do México?|Cuauhtémoc|Moctezuma I|Itzcóatl|Nezahualcóyotl|Hoje é visto como herói nacional.
HIS|0|Que país ofereceu um pinheiro à Grã-Bretanha todos os Natais desde 1947?|Noruega|Finlândia|Canadá|Suíça|Agradece o apoio durante a Segunda Guerra.
HIS|0|Que tratado de 1703 abriu o mercado inglês aos vinhos portugueses?|Methuen|Windsor|Utreque|Zamora|Em troca, Portugal abriu as portas aos tecidos de lã ingleses.
HIS|0|O que usavam os marinheiros nas viagens longas em vez de pão fresco?|Biscoito duro|Massa fresca|Fruta verde|Queijo fresco|Às vezes vinha com bichos.
HIS|0|Em que país o Grande Canal, escavado há séculos, ainda transporta mercadorias?|China|Egito|Índia|Irão|Liga Pequim a Hangzhou.
HIS|0|Que fibra tem um nome que vem do árabe "al-qutun"?|Algodão|Seda|Linho|Lã|Daí também o inglês "cotton".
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
NAT|1|Como é que o alcatraz-de-patas-azuis tenta conquistar a fêmea?|Dança a mostrar os pés|Canta durante a noite|Incha um papo vermelho|Faz tambor num tronco|Quanto mais vivo o azul, mais saudável costuma estar.
NAT|0|Que ave faz barulho de tambor com "baquetas" de pau para namorar?|Cacatua-das-palmeiras|Pica-pau|Arara|Tucano|Os machos preparam a própria baqueta antes de tocar em troncos ocos.
NAT|1|Que ave recém-nascida segue o primeiro ser que se move como se fosse a mãe?|Ganso|Cuco|Pinguim|Pica-pau|Konrad Lorenz estudou este fenómeno, chamado impressão.
NAT|0|Como se chama a "papa" que os pombos produzem para alimentar as crias?|Leite de papo|Geleia real|Melada|Néctar|É produzida no papo, tanto pela mãe como pelo pai.
NAT|0|Que ave dorme muitas vezes apoiada numa só pata?|Flamingo|Avestruz|Pavão|Kiwi|Encolher uma pata ajuda a poupar calor.
NAT|0|Que ave esconde milhares de sementes e se lembra de muitos esconderijos?|Quebra-nozes|Andorinha|Melro|Cuco|Algumas espécies recuperam sementes meses depois, mesmo sob a neve.
NAT|0|Que aves usam pontas de cigarro no ninho, o que parece afastar parasitas?|Pardais e tentilhões|Águia|Cisne|Flamingo|Observado na Cidade do México: a nicotina afasta ácaros.
NAT|1|Que ave constrói o ninho com bolas de lama sob os beirais?|Andorinha|Cuco|Melro|Coruja|Um ninho pode levar mais de mil bolinhas de lama.
NAT|1|Qual destas aves não constrói ninho e pousa o ovo sobre rocha nua?|Airo|Andorinha|Tecelão|Melro|O ovo do airo é pontiagudo, em forma de pera.
NAT|0|Que ave consegue dormir com um olho aberto, vigiando predadores?|Pato-real|Kiwi|Avestruz|Pavão|Os patos nas pontas do grupo mantêm mais vezes um olho aberto.
NAT|0|O que permite aos pica-paus guardar a língua comprida dentro da cabeça?|Um osso que contorna o crânio|Uma bolsa no peito|Uma narina oca|Um segundo bico|O aparelho hioide dá a volta por trás do crânio.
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
NAT|0|O que tem de raro um certo caracol das fontes hidrotermais do Índico?|Uma armadura com ferro|Uma concha de vidro|Pelos que brilham|Dois pés|Chama-se caracol-de-pé-escamoso e a concha tem uma camada de sulfuretos de ferro.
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
NAT|0|Que peixe muda de cor e de posição para parecer um pedaço de alga?|Dragão-marinho-folhado|Peixe-espada|Peixe-gato|Barracuda|É parente do cavalo-marinho e vive na Austrália.
NAT|0|Que peixe macho desenha grandes círculos na areia para atrair a fêmea?|Peixe-balão japonês|Salmão|Truta|Peixe-espada|Os "círculos misteriosos" foram explicados em 2012 no Japão.
NAT|0|Que caranguejo cobre a carapaça com esponjas para se disfarçar?|Caranguejo-decorador|Caranguejo-violinista|Lagosta|Caranguejo-ferradura|Muitas vezes renova a decoração depois de mudar de carapaça.
NAT|1|Que caranguejo tem uma pinça muito maior do que a outra?|Caranguejo-violinista|Caranguejo-eremita|Santola|Caranguejo-aranha|Só os machos têm a pinça gigante, que usam para acenar.
NAT|0|Que caranguejo anda com anémonas nas pinças, como pompons?|Caranguejo-pugilista|Caranguejo-ermitão|Caranguejo-verde|Santola|As anémonas picam e servem de defesa.
NAT|0|De que cor é o sangue do caranguejo-ferradura?|Azul|Verde|Amarelo|Preto|Foi muito usado para testar se há bactérias em medicamentos.
NAT|1|Que animal, preso às rochas, parece uma flor?|Anémona-do-mar|Medusa|Polvo|Raia|Apesar do aspeto, é um animal parente dos corais.
NAT|0|Que animal é, na verdade, a caravela-portuguesa?|Uma colónia de organismos|Uma única medusa|Um molusco|Um peixe|É um sifonóforo, com partes especializadas que não vivem separadas.
NAT|0|Que animais são as ascídias, que em adultos parecem sacos?|Parentes dos vertebrados|Parentes das esponjas|Um tipo de coral|Moluscos sem concha|A larva tem uma espécie de coluna primitiva, a notocorda.
NAT|0|Qual destes animais não tem nervos nem músculos?|Esponja-do-mar|Medusa|Minhoca|Caracol|Filtram a água que passa pelos poros.
NAT|1|Que animal tem a boca por baixo, com cinco dentes num aparelho chamado "lanterna"?|Ouriço-do-mar|Estrela-do-mar|Caranguejo|Medusa|Chama-se lanterna de Aristóteles, que a descreveu.
NAT|0|Quantos pares de "corações" tem, em geral, a minhoca comum?|Cinco|Um|Dois|Vinte|São arcos que funcionam como corações e bombeiam o sangue.
NAT|1|Por onde respira a minhoca?|Pela pele|Por guelras|Por pulmões|Pela cauda|Por isso precisa de ter a pele sempre húmida.
NAT|0|Que verme achatado pode regenerar um corpo inteiro de um pedaço?|Planária|Lombriga|Ténia|Sanguessuga|Até um pequeno fragmento pode formar um novo animal.
NAT|1|Quantos olhos tem uma abelha?|Cinco|Dois|Oito|Três|Dois olhos compostos e três pequenos olhos simples no alto.
NAT|0|Que cor conseguem ver as abelhas e nós não?|Ultravioleta|Infravermelho|Vermelho-escuro|Raios X|Muitas flores têm "pistas" ultravioleta a indicar o néctar.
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
NAT|1|Qual destes animais salta mais alto em proporção ao seu tamanho?|Pulga|Sapo|Canguru|Cavalo|Usa uma "mola" de proteína muito elástica.
NAT|0|Que inseto produz um jato quente e irritante para se defender?|Besouro-bombardeiro|Escaravelho-rinoceronte|Joaninha|Louva-a-deus|Duas substâncias misturam-se e aquecem até perto de 100 °C.
NAT|0|Que animal caça lançando um "laço" pegajoso na ponta de um fio?|Aranha-boleadeira|Aranha-saltadora|Caranguejeira|Aranha-lobo|Atrai traças imitando o cheiro das fêmeas.
NAT|0|Como respira a aranha que passa quase toda a vida debaixo de água?|Leva ar numa bolha|Tem guelras|Usa as patas como palhinhas|Não precisa de oxigénio|A aranha-de-água faz uma "campânula" de seda cheia de ar.
NAT|1|Que animal brilha nas grutas da Nova Zelândia como céu estrelado?|Larva de um mosquito|Caracol|Morcego|Aranha|Usam fios pegajosos para apanhar insetos atraídos pela luz.
NAT|0|Que animal tem os dentes que crescem toda a vida e precisa de roer?|Coelho|Gato|Cão|Porco|Roer gasta os dentes e evita que cresçam demais.
NAT|1|Que animal tem a pupila em retângulo deitado?|Cabra|Gato|Coruja|Cão|Dá-lhe um campo de visão muito largo.
NAT|0|O sengi parece um rato, mas geneticamente está mais próximo de que animal?|Do elefante|Do esquilo|Da toupeira|Do ouriço|Também lhe chamam musaranho-elefante e pertence ao mesmo ramo africano dos elefantes.
NAT|0|Que mamífero tem o sono mais curto, cerca de 2 horas por dia em liberdade?|Elefante|Leão|Coala|Morcego|Foi medido em fêmeas selvagens em África.
NAT|0|Que animal dorme grande parte do dia, até cerca de 20 horas?|Coala|Girafa|Cavalo|Elefante|A dieta pobre em energia ajuda a explicar.
NAT|0|Como se chama o sono longo que alguns animais fazem no calor e na seca?|Estivação|Hibernação|Muda|Migração|É o "irmão de verão" da hibernação.
NAT|1|Que animal tem bochechas com bolsas para transportar comida?|Hamster|Coelho|Gato|Ouriço|As bolsas chegam quase até aos ombros.
NAT|1|Que animal usa a cauda como um quinto membro para se agarrar?|Macaco-aranha|Lémure|Gorila|Chimpanzé|A ponta da cauda tem pele sem pelos, com boa aderência.
NAT|0|Que primata usa um dedo comprido para tirar larvas da madeira?|Aye-aye|Lóris|Gibão|Társio|Bate na madeira e escuta antes de escavar.
NAT|0|Que primata tem olhos tão grandes como o cérebro, cada um?|Társio|Gibão|Mandril|Babuíno|Não consegue mover os olhos, mas roda muito a cabeça.
NAT|1|Que primata canta duetos nas florestas da Ásia?|Gibão|Gorila|Mandril|Babuíno|As canções podem ouvir-se a longa distância.
NAT|0|Que primata tem uma mordida com veneno?|Lóris-preguiçoso|Gorila|Lémure|Gibão|Mistura uma secreção do braço com saliva.
NAT|1|Que animal "ri" quando lhe fazem cócegas, com sons agudos demais para nós?|Rato|Sapo|Tartaruga|Peixe-dourado|Os cientistas ouvem-nos com aparelhos de ultrassons.
NAT|0|Que animal reconhece palavras e pode aprender centenas de nomes de objetos?|Cão|Ouriço|Tartaruga|Coelho|A cadela Chaser aprendeu mais de mil nomes.
NAT|0|Que animal levanta o lábio, numa careta, para analisar cheiros?|Cavalo|Golfinho|Pato|Rã|Chama-se reflexo de flehmen e também se vê em gatos e cabras.
NAT|1|Que parte do gato se move para detetar coisas no escuro e medir passagens?|Os bigodes|A cauda|As unhas|As patas de trás|Têm muitas terminações nervosas na base.
NAT|0|O que não consegue sentir um gato, ao contrário de nós?|O sabor doce|O sabor salgado|O sabor amargo|O sabor azedo|Falta-lhe um gene funcional do recetor do doce.
NAT|0|O que descobriram cientistas que o nariz frio dos cães consegue detetar?|Calor à distância|Ondas de rádio|Luz ultravioleta|Campos de Wi-Fi|Um estudo de 2020 mostrou que os cães detetam fontes de calor fracas.
NAT|0|Quantos tentáculos tem à volta do nariz a toupeira-nariz-de-estrela?|22|6|50|100|É um dos órgãos do tato mais sensíveis que se conhecem.
NAT|1|Que animal pode esguichar sangue pelos olhos para se defender?|Lagarto-de-chifres|Rã-de-vidro|Sapo-comum|Camaleão|Assusta e sabe mal a predadores como os coiotes.
NAT|1|Que rã tem a barriga transparente e deixa ver o coração?|Rã-de-vidro|Rã-touro|Sapo-parteiro|Rela-comum|Ao dormir, esconde os glóbulos vermelhos no fígado e fica mais transparente.
NAT|0|Qual é o maior anfíbio do mundo, que pode chegar ao tamanho de uma pessoa?|Salamandra-gigante chinesa|Sapo-boi|Rã-golias|Axolote|A rã-golias é a maior rã, mas é bem mais pequena.
NAT|0|Que anfíbio tem crias que se desenvolvem na pele das costas da mãe?|Sapo-do-Suriname|Rela-verde|Rã-golias|Rã-de-vidro|Os ovos afundam-se na pele da mãe.
NAT|0|Que réptil tem um "terceiro olho" no alto da cabeça e vive na Nova Zelândia?|Tuatara|Dragão-de-komodo|Iguana|Camaleão|É o último sobrevivente de um grupo muito antigo.
NAT|1|Que lagarto bebe água através de canais na pele, a partir das patas?|Diabo-espinhoso|Iguana|Osga|Crocodilo|Canais na pele levam a água até à boca.
NAT|1|Que cobra faz um som com a ponta da cauda para avisar?|Cascavel|Jiboia|Píton|Coral|Ganha um novo anel a cada muda de pele.
NAT|0|Como é que algumas cobras asiáticas conseguem planar de árvore em árvore?|Achatam o corpo|Abrem asas de pele|Incham como balões|Rodam a cauda como hélice|São as cobras-voadoras, que ondulam como se nadassem no ar.
NAT|0|Que animal chora "lágrimas" ao pôr ovos na praia?|Tartaruga-marinha|Cobra|Pinguim|Rã|São glândulas que eliminam o excesso de sal.
NAT|0|Em que as tartarugas marinhas se guiam para voltar à praia onde nasceram?|No campo magnético da Terra|Na cor da areia|No cheiro dos pais|Na estrela polar|Cada zona da costa tem uma "assinatura" magnética.
NAT|1|Como é a carapaça em relação ao corpo de uma tartaruga?|Está unida às costelas|Pode ser despida|É só pele dura|É feita de pedra|A carapaça faz parte do esqueleto.
NAT|1|Que planta carnívora tem gotas pegajosas como orvalho?|Drósera|Dioneia|Nepentes|Urtiga|Os pelos curvam-se lentamente sobre o inseto.
NAT|0|Quantos toques nos pelos fazem fechar a armadilha da dioneia?|Dois em pouco tempo|Um só|Dez seguidos|Cinquenta|Assim não se fecha por causa de uma gota de chuva.
NAT|0|Que planta lança sementes com um estalo quando se toca no fruto?|Beijo-de-frade|Oliveira|Laranjeira|Girassol|O nome científico, Impatiens, significa "impaciente".
NAT|0|Que árvore tem raízes aéreas que se tornam novos "troncos"?|Figueira-de-bengala|Pinheiro|Carvalho|Salgueiro|Uma só árvore pode parecer uma floresta.
NAT|1|Que árvore tem o tronco pintado de várias cores naturais?|Eucalipto-arco-íris|Sobreiro|Bétula|Plátano|A casca vai-se soltando e mudando de cor.
NAT|0|O que significa em grego "rinoceronte"?|Nariz com corno|Pele grossa|Cavalo do rio|Grande boca|Rhino é nariz e keras é corno.
NAT|0|O que significa "hipopótamo" em grego?|Cavalo do rio|Porco da lama|Touro de água|Boi gordo|Apesar do nome, é mais aparentado com as baleias do que com os cavalos.
NAT|0|O nome científico "Ursus arctos" do urso-pardo quer dizer o quê?|Urso, em latim e grego|Urso do gelo|Urso gigante|Urso das árvores|Ursus é urso em latim e arctos é urso em grego.
NAT|0|Que quer dizer "dinossauro", palavra criada no século XIX?|Lagarto terrível|Dragão antigo|Ave gigante|Osso de pedra|Foi proposta por Richard Owen em 1842.
NAT|1|Que fungo redondo liberta uma nuvem de "pó" quando é apertado?|Bufa-de-lobo|Cantarelo|Cogumelo-ostra|Trufa|O pó são milhões de esporos.
CIE|1|Porque é que os dedos enrugam depois de muito tempo na água?|Os nervos contraem os vasos|A pele enche de água só|O sabão derrete a pele|Os ossos encolhem|Pensa-se que as rugas ajudam a agarrar objetos molhados.
CIE|0|Quanto tempo dura, em média, um piscar de olhos?|Décimas de segundo|Cerca de 2 segundos|Cerca de 5 segundos|Um milionésimo|Não damos por isso porque o cérebro "preenche" o intervalo.
CIE|0|Como se chama a zona do olho onde não vemos nada?|Ponto cego|Pupila|Córnea|Pestana|É onde o nervo ótico sai do olho.
CIE|1|Porque ficam os olhos vermelhos em algumas fotografias com flash?|O flash ilumina vasos no fundo|A pupila muda de cor|O olho aquece|A lente tem tinta|A luz reflete-se na parte de trás do olho, cheia de sangue.
CIE|0|O que é a sinestesia?|Misturar sentidos, como ver sons|Esquecer cheiros|Sentir tudo ao contrário|Falar a dormir|Algumas pessoas associam cores a letras ou números.
CIE|1|Porque é que a comida sabe a menos com o nariz tapado?|O olfato faz parte do sabor|A língua adormece|Há menos saliva|O estômago fecha|Muito do "sabor" é, na verdade, cheiro.
CIE|0|Que sentido nos diz onde estão os braços, mesmo de olhos fechados?|Propriocepção|Audição|Olfato|Paladar|Usa sensores nos músculos e articulações.
CIE|1|Porque é que a menta dá sensação de frescura?|O mentol engana os sensores de frio|Baixa a temperatura a sério|Seca a saliva|É feita de gelo|O mentol ativa o mesmo recetor que o frio.
CIE|0|Porque é que o fruto-milagroso faz o limão saber doce?|Muda os recetores do sabor|Tem muito açúcar|Anestesia a boca|Destrói o ácido|A responsável é uma proteína chamada miraculina.
CIE|1|Que órgão fabrica a bílis?|Fígado|Baço|Rim|Pulmão|A vesícula biliar guarda-a até ser precisa.
CIE|0|Que órgão filtra glóbulos vermelhos velhos e pode ser retirado?|Baço|Fígado|Coração|Cérebro|É possível viver sem ele, com mais cuidado com infeções.
CIE|0|Quanto tempo vive, em média, um glóbulo vermelho?|Cerca de 120 dias|Cerca de 2 dias|Cerca de 10 anos|A vida toda|Não têm núcleo, o que dá mais espaço para transportar oxigénio.
CIE|1|Que células do corpo duram muitas vezes a vida toda?|Muitos neurónios|Células da pele|Glóbulos vermelhos|Células do intestino|Já as do intestino são trocadas em poucos dias.
CIE|0|De que é feita principalmente a parte dura da unha?|Queratina|Cálcio|Cartilagem|Cera|A meia-lua clara chama-se lúnula.
CIE|0|O que é a meia-lua clara na base da unha?|Lúnula|Cutícula|Falange|Polpa|O nome vem do latim e quer dizer "pequena lua".
CIE|0|Como se chama o osso em forma de U que não se liga a outro osso?|Hioide|Fémur|Rótula|Clavícula|Fica no pescoço e apoia a língua.
CIE|0|Que dois ossos formam a cintura escapular, que liga o braço ao tronco?|Clavícula e omoplata|Rádio e cúbito|Tíbia e perónio|Fémur e rótula|A clavícula é dos ossos que se partem com mais frequência.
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
CIE|0|Que gordura especial ajuda os bebés a manter o calor?|Gordura castanha|Gordura verde|Colesterol bom|Gordura visceral|Queima energia para gerar calor.
CIE|1|Como se chama a proteína do sangue que transporta o oxigénio?|Hemoglobina|Queratina|Insulina|Colagénio|Contém ferro, que lhe dá a cor vermelha.
CIE|0|Que proteína é a mais abundante no corpo humano?|Colagénio|Hemoglobina|Queratina|Insulina|Dá estrutura à pele, tendões e ossos.
CIE|0|Que proteína faz o trabalho de "colar" o sangue numa ferida?|Fibrina|Albumina|Melanina|Pepsina|Forma uma rede que prende as células.
CIE|0|Onde há mais bactérias no corpo humano?|No intestino grosso|Nos olhos|Nas unhas|No cabelo|Ajudam a digerir e a produzir algumas vitaminas.
CIE|0|O que descobriu Alexander Fleming quase por acaso em 1928?|A penicilina|A insulina|A aspirina|A vacina|Um bolor matou bactérias numa placa esquecida.
CIE|0|Quem criou a vacina contra a varíola a partir da varíola das vacas?|Edward Jenner|Louis Pasteur|Robert Koch|Jonas Salk|Fê-lo em 1796, e a palavra "vacina" vem do latim para vaca.
CIE|0|O que quer dizer a palavra "bactéria" em grego?|Pequeno bastão|Pequeno verme|Pequena bola|Pequeno ovo|O nome vem da forma de bastonete de algumas.
CIE|0|Quem foi o primeiro a descrever "células", ao observar cortiça?|Robert Hooke|Galileu|Isaac Newton|Darwin|Os pequenos compartimentos lembravam celas.
CIE|0|Quem viu microrganismos com lentes feitas por si no século XVII?|Antonie van Leeuwenhoek|Louis Pasteur|Kepler|Copérnico|Era um comerciante de tecidos holandês.
CIE|0|Quem usou o nome "vitamina" no início do século XX?|Casimir Funk|Marie Curie|Alexander Fleming|Nikola Tesla|Juntou "vita" (vida) e "amina".
CIE|0|O que criou Percy Spencer ao notar chocolate derretido no bolso?|O micro-ondas|A torradeira|O frigorífico|O secador|Trabalhava com um magnetrão de radar.
CIE|0|O que aconteceu ao gás guardado num cilindro que deu origem ao Teflon?|Virou um pó branco sólido|Transformou-se em água|Ficou azul|Explodiu|Roy Plunkett descobriu-o por acaso em 1938.
CIE|1|Para que foi inventado o plástico de bolhas, ao início?|Papel de parede|Embalar ovos|Fazer isolamento de roupa|Jogos de criança|Acabou por ter mais sucesso como embalagem.
CIE|1|De onde veio a cola fraca usada nos Post-it?|De uma tentativa de fazer cola forte|De uma seiva de árvore|De uma teia de aranha|De uma pastilha elástica|A ideia de a usar em marcadores de papel só surgiu anos depois.
CIE|1|Quem inventou o fecho de gancho e argola chamado velcro?|George de Mestral|Thomas Edison|Levi Strauss|Alexander Bell|Era um engenheiro suíço que reparou nos carrapichos presos ao seu cão.
CIE|0|Quem inventou o limpa-para-brisas manual no início do século XX?|Mary Anderson|Henry Ford|Karl Benz|Grace Hopper|Teve a ideia ao ver um condutor com o vidro coberto de neve.
CIE|0|Quem criou o Kevlar, fibra usada em coletes?|Stephanie Kwolek|Marie Curie|Ada Lovelace|Rachel Carson|Trabalhava na DuPont, em 1965.
CIE|1|Que moléculas da comida o micro-ondas faz rodar para a aquecer?|As de água|As de ferro|As de sal|As do ar|A rotação das moléculas gera calor.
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
CIE|1|Que nome têm as rochas do espaço que chegam ao chão?|Meteoritos|Cometas|Planetoides|Satélites|Enquanto brilham no ar chamam-se meteoros.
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
ART|0|Que autor criou "Maus", uma BD sobre o Holocausto que ganhou um Pulitzer?|Art Spiegelman|Will Eisner|Robert Crumb|Frank Miller|Os judeus são desenhados como ratos e os nazis como gatos.
ART|1|Que museu de Paris está numa antiga estação de comboios?|Museu d'Orsay|Louvre|Centro Pompidou|Museu Rodin|Ainda lá estão os grandes relógios da estação.
ART|0|Que museu de Paris mostra os seus canos coloridos do lado de fora?|Centro Pompidou|Museu d'Orsay|Grand Palais|Museu do Homem|Cada cor indica uma função: azul para o ar, verde para a água.
ART|0|Em que cidade fica o museu Hermitage?|São Petersburgo|Moscovo|Viena|Praga|Há gatos a viver nas caves para afastar os ratos.
ART|0|Em que cidade fica o museu do Prado?|Madrid|Barcelona|Sevilha|Valência|Guarda "As Meninas", de Velázquez.
ART|0|Que museu de Bilbau, coberto de titânio, é obra de Frank Gehry?|Guggenheim|Reina Sofía|Thyssen|Tate|O edifício transformou a imagem da cidade inteira.
ART|0|Que museu londrino guarda a Pedra de Roseta?|Museu Britânico|National Gallery|Tate Modern|Victoria and Albert|A pedra foi a chave para decifrar os hieróglifos.
ART|0|Quantas escritas tem a Pedra de Roseta?|Três|Duas|Quatro|Cinco|Hieróglifos, demótico e grego.
ART|1|Para que servia a Torre Eiffel quando foi construída?|Entrada de uma exposição mundial|Farol para navios|Torre de prisão|Depósito de água|Era para ser desmontada ao fim de 20 anos; a rádio salvou-a.
ART|0|Quem ofereceu a Estátua da Liberdade aos Estados Unidos?|A França|O Reino Unido|A Itália|A Espanha|A estrutura interior foi desenhada pela equipa de Eiffel.
ART|1|De que metal é a "pele" da Estátua da Liberdade?|Cobre|Ferro|Bronze dourado|Alumínio|Ficou verde porque o cobre oxidou com o tempo.
ART|0|Que arquiteto desenhou a famosa "Casa da Cascata"?|Frank Lloyd Wright|Le Corbusier|Oscar Niemeyer|Antoni Gaudí|A casa foi construída por cima de uma queda de água.
ART|0|Que arquiteto desenhou os principais edifícios de Brasília?|Oscar Niemeyer|Lúcio Costa|Siza Vieira|Le Corbusier|Lúcio Costa fez o plano da cidade; Niemeyer os edifícios.
ART|0|Que arquiteto português desenhou o Estádio de Braga, encostado a uma pedreira?|Eduardo Souto de Moura|Siza Vieira|Tomás Taveira|Carrilho da Graça|Recebeu o prémio Pritzker em 2011.
ART|0|Que arquiteto holandês desenhou a Casa da Música do Porto?|Rem Koolhaas|Frank Gehry|Zaha Hadid|Norman Foster|O edifício parece um enorme diamante de betão com faces irregulares.
ART|0|Que escritor escreveu "A Cidade e as Serras"?|Eça de Queirós|Camilo Castelo Branco|Júlio Dinis|Aquilino Ribeiro|O protagonista, Jacinto, troca Paris pelo campo.
ART|0|Que escritor nascido em Praga pediu que os seus manuscritos fossem queimados?|Kafka|Kundera|Rilke|Hašek|O amigo Max Brod desobedeceu e publicou-os.
ART|0|Que autora britânica desapareceu durante 11 dias em 1926?|Agatha Christie|Virginia Woolf|Jane Austen|Enid Blyton|Foi encontrada num hotel, registada com outro nome.
ART|0|Que disciplina ensinava Lewis Carroll, o autor de "Alice no País das Maravilhas"?|Matemática|Latim|Música|Biologia|O nome verdadeiro era Charles Dodgson.
ART|1|Que escritor britânico escreveu "Matilda" e "O BFG"?|Roald Dahl|J. K. Rowling|C. S. Lewis|David Walliams|Escrevia numa cabana no jardim.
ART|1|No conto, o que faz a princesa descobrir que dormiu sobre uma ervilha?|Fica com o corpo dorido|Sente o cheiro|Ouve um estalo|Vê a cama torta|Havia uma pilha de colchões por cima da ervilha.
ART|1|Que flautista livrou uma cidade dos ratos com música?|O de Hamelin|O de Bremen|O de Sevilha|O de Viena|Como não lhe pagaram, levou as crianças atrás dele.
ART|1|Que quatro animais formam os "Músicos de Bremen"?|Burro, cão, gato e galo|Vaca, porco, pato e rato|Cavalo, cabra, gato e ganso|Lobo, raposa, urso e galo|Na verdade, nunca chegam a ir a Bremen.
ART|1|No conto de Perrault, quem herda o esperto Gato das Botas?|O filho mais novo de um moleiro|Um príncipe|Um caçador|Um lenhador|O gato inventa para o dono o título de Marquês de Carabás.
ART|0|Que artista enviou um urinol assinado para uma exposição e chamou-lhe "Fonte"?|Marcel Duchamp|Andy Warhol|Salvador Dalí|Man Ray|Assinou com o nome falso "R. Mutt".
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
ECR|1|Em que jogo o monstro "Creeper" nasceu de um erro ao desenhar um porco?|Minecraft|Terraria|Roblox|Fortnite|As medidas de altura e comprimento do porco foram trocadas.
ECR|0|Que passatempo de infância inspirou o criador de Pokémon?|Colecionar insetos|Colecionar selos|Pescar|Observar aves|Satoshi Tajiri adorava apanhar bichos em criança.
ECR|0|Que empresa japonesa, hoje dos videojogos, começou a fazer cartas de jogar?|Nintendo|Sega|Sony|Konami|Foi fundada em 1889.
ECR|0|Que animal foi a principal fonte do rugido do Chewbacca, em "Star Wars"?|O urso|O elefante|O cavalo|A galinha|Juntaram-se gravações de morsas e outros animais.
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
ECR|0|Que filme de Hitchcock quase não sai de um apartamento com vista para um pátio?|Janela Indiscreta|A Mulher que Viveu Duas Vezes|Rebecca|Os Pássaros|O enorme pátio foi construído em estúdio.
ECR|0|Que realizador costumava aparecer em cameos nos próprios filmes?|Alfred Hitchcock|Orson Welles|John Ford|Billy Wilder|Em "Um Barco e Nove Destinos", aparece num anúncio num jornal.
ECR|1|Que criador de super-heróis aparecia em muitos filmes da Marvel?|Stan Lee|Walt Disney|Bob Kane|Jim Henson|Foi cocriador do Homem-Aranha e dos X-Men.
ECR|1|Que artista criou e dava voz ao sapo Cocas nos Marretas?|Jim Henson|Frank Oz|Walt Disney|Chuck Jones|Frank Oz fazia a Miss Piggy e depois o Yoda.
ECR|1|Como se chama, em Portugal, a ave gigante da "Rua Sésamo"?|Poupas|Piu-Piu|Zazu|Woodstock|Na versão americana chama-se Big Bird e é amarela.
ECR|0|A melodia de "Parabéns a Você" nasceu como canção de quê?|De bom-dia na escola|De Natal|De embalar|De marinheiros|Chamava-se "Good Morning to All", das irmãs Hill.
ECR|0|Com que título provisório escreveu Paul McCartney a canção "Yesterday"?|Scrambled Eggs|Sunday Morning|Tomorrow|Blue Coffee|"Ovos mexidos" servia só para segurar a melodia.
ECR|0|A quem se dirigia Paul McCartney na origem de "Hey Jude"?|Ao filho de John Lennon|À sua mãe|A Ringo|A um cão|Era para consolar Julian; primeiro chamava-se "Hey Jules".
ECR|0|A que se deve o nome da banda Pink Floyd?|A dois músicos de blues|A um flamingo|A um bar|A uma tinta|Pink Anderson e Floyd Council.
ECR|0|De onde tiraram os Rolling Stones o seu nome?|De uma canção de Muddy Waters|De um filme|De um provérbio russo|De uma rua|A canção chama-se "Rollin' Stone".
ECR|0|Que canção de Natal nasceu numa aldeia austríaca, tocada com guitarra?|Noite Feliz|Jingle Bells|Adeste Fideles|O Tannenbaum|Foi estreada em 1818, em Oberndorf.
ECR|0|De que fala a letra de "Jingle Bells", que nem menciona o Natal?|De passeios de trenó|De uma ceia em família|De um presépio|Dos Reis Magos|Acabou por ficar ligada ao Natal.
ECR|0|Que compositor escreveu a obra 4′33″, em que o músico não toca?|John Cage|Philip Glass|Erik Satie|Stravinsky|O que se ouve são os sons da sala.
ECR|0|Que estreia de bailado de Stravinsky acabou em tumulto em Paris, em 1913?|A Sagração da Primavera|O Pássaro de Fogo|Petrushka|O Lago dos Cisnes|O público estranhou os ritmos e a coreografia de Nijinsky.
ECR|1|Que instrumento tem teclas e um fole que se abre e fecha?|Acordeão|Órgão|Cravo|Xilofone|O ar empurrado pelo fole faz vibrar pequenas palhetas de metal.
ECR|0|De onde vem o nome "piano"?|De "suave", em italiano|Do nome de um inventor|De uma cidade|De "plano"|Vem de "pianoforte": suave e forte.
ECR|0|De que são feitas tradicionalmente as cerdas do arco de um violino?|Crina de cavalo|Seda|Cabelo humano|Fio de nylon|Passa-se resina para as cerdas agarrarem as cordas.
ECR|0|Que objeto se usava muitas vezes para rebobinar uma cassete à mão?|Uma caneta ou um lápis|Um garfo|Uma moeda|Um clipe|Encaixava numa das rodas dentadas da cassete.
ECR|1|Como se chamam os dois esquilos da Disney?|Tico e Teco|Timão e Pumba|Zé e Nico|Pipo e Pepe|Em inglês chamam-se Chip e Dale.
ECR|0|Que ator fazia as próprias cenas perigosas e partiu o tornozelo a saltar entre prédios?|Tom Cruise|Johnny Depp|Tom Hanks|Keanu Reeves|Aconteceu nas filmagens de "Missão Impossível – Fallout".
ECR|0|Para que filme Tom Hanks emagreceu muito, com a rodagem parada cerca de um ano?|O Náufrago|Filadélfia|Forrest Gump|Apollo 13|Antes da pausa, tinha até ganho peso para o papel.
ECR|1|Como se chama a bola de voleibol que é amiga do náufrago no filme?|Wilson|Bob|Spalding|Freddy|O nome vem da marca da bola.
ECR|0|Que filme de 1993 é a preto e branco, com o casaco vermelho de uma menina?|A Lista de Schindler|O Pianista|A Vida é Bela|Cinema Paraíso|Spielberg ganhou com este filme o seu primeiro Óscar de melhor realizador.
ECR|1|Em "E.T.", que doces atrai o extraterrestre?|Reese's Pieces|M&M's|Gomas|Smarties|A marca dos M&M's terá recusado aparecer no filme.
ECR|0|Que carro serve de máquina do tempo em "Regresso ao Futuro"?|DeLorean|Mustang|Cadillac|Ferrari|A primeira ideia era usar um frigorífico.
DES|0|No polo aquático, o que é proibido aos jogadores de campo?|Agarrar a bola com as duas mãos|Nadar de costas|Usar touca|Passar pelo ar|Só o guarda-redes, dentro da sua zona, pode usar as duas mãos.
DES|0|No curling, de que rocha são feitas tradicionalmente as pedras?|Granito|Mármore|Basalto|Ardósia|Muito vem da pequena ilha escocesa de Ailsa Craig.
DES|0|Que desporto se chamava originalmente "mintonette"?|Voleibol|Badminton|Andebol|Ténis de mesa|Foi criado por William Morgan em 1895, como alternativa mais calma ao basquetebol.
DES|0|Que objetos serviram de primeiros cestos no basquetebol?|Cestos de pêssegos|Baldes de água|Sacos de café|Chapéus|Ao início era preciso ir buscar a bola ao cesto.
DES|0|De onde vem o nome "badminton"?|De uma casa de campo inglesa|De um rio indiano|De um jogador|De uma cidade chinesa|A casa Badminton pertence ao Duque de Beaufort.
DES|0|De que ave são as penas preferidas nos melhores volantes de badminton?|Ganso|Galinha|Pombo|Pavão|Os melhores volantes levam 16 penas.
DES|1|Que desporto se joga com uma bola e um taco, chamado "stick", sobre relva?|Hóquei em campo|Críquete|Golfe|Polo|Também existe uma versão jogada em pavilhão.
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
DES|1|O que significa a palavra japonesa "karaté"?|Mão vazia|Pé ligeiro|Golpe rápido|Caminho suave|Nasceu em Okinawa, com influência das artes marciais chinesas.
DES|0|De que país é o Muay Thai, o "boxe de oito membros"?|Tailândia|Vietname|Camboja|Japão|Usam-se punhos, cotovelos, joelhos e canelas.
DES|1|De que país são os lutadores de "lucha libre" com máscaras?|México|Espanha|Peru|Cuba|Perder a máscara num combate é uma grande humilhação.
DES|0|Em que desporto os atletas descem de cabeça num trenó individual?|Skeleton|Luge|Bobsleigh|Snowboard|No luge descem de costas, com os pés à frente.
DES|1|Em que desporto uma equipa desce uma pista de gelo dentro de um trenó aerodinâmico?|Bobsleigh|Biatlo|Curling|Skeleton|As equipas empurram o trenó a correr antes de saltar lá para dentro.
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
DES|1|No jogo francês de atirar bolas de metal para perto de uma bola pequena, chama-se...|Petanca|Boccia|Croquet|Bowling|Em francês, a bola pequena chama-se "cochonnet", ou seja, leitão.
DES|0|Que desporto paralímpico de precisão é jogado sentado, com bolas macias?|Boccia|Petanca|Curling|Dardos|Portugal tem várias medalhas paralímpicas na modalidade.
DES|0|No goalball, como sabem os jogadores onde está a bola?|Tem guizos lá dentro|Brilha|Cheira|Vibra com um motor|Todos usam vendas e o público deve ficar em silêncio.
DES|0|No futebol para cegos, que palavra se diz ao ir disputar a bola?|"Voy"|"Bola"|"Gol"|"Stop"|"Voy" significa "vou" em espanhol e evita choques.
DES|0|Que prova de resistência automóvel dura um dia inteiro em França?|24 Horas de Le Mans|Rali Dakar|Daytona 500|Indy 500|Vários pilotos revezam-se ao volante do mesmo carro.
DES|0|Que bandeira avisa o fim de uma corrida de Fórmula 1?|Axadrezada|Branca|Verde|Azul|O padrão aos quadrados vê-se bem a grande velocidade.
DES|0|No xadrez, como se chama a jogada em que rei e torre se movem juntos?|Roque|Xeque|Promoção|Gambito|É a única jogada que mexe duas peças do mesmo jogador.
DES|0|Como se chama a captura de um peão que acabou de avançar duas casas?|En passant|Roque|Gambito|Zugzwang|Só pode ser feita na jogada imediatamente a seguir.
DES|1|Em que peça se pode transformar um peão que chega ao fim do tabuleiro?|Rainha, torre, bispo ou cavalo|Só rainha|Rei|Nenhuma|Assim pode haver duas rainhas do mesmo lado.
COM|1|De que é feita a gelatina tradicional?|Colagénio de animais|Algas apenas|Fécula de batata|Claras de ovo|A versão vegetal usa muitas vezes ágar-ágar, de algas.
COM|0|Porque é que o ananás faz "picar" a língua?|Tem uma enzima que ataca proteínas|Tem pimenta|É muito salgado|Tem álcool|A enzima chama-se bromelina e impede a gelatina de solidificar.
COM|1|Porque é que um ovo muito velho boia na água?|Tem mais ar lá dentro|A casca engrossa|A gema cresce|Ganha sal|Um ovo fresco fica deitado no fundo.
COM|0|De que flor se colhe o açafrão?|Um croco|Uma orquídea|Uma rosa|Um girassol|Cada flor dá apenas três estigmas, apanhados à mão.
COM|0|A que parte da planta chamamos alcaparra?|Botão de flor|Semente|Raiz|Folha|Se ficar na planta, o botão abre numa bela flor branca.
COM|0|Que parte do ruibarbo se come, já que as folhas são tóxicas?|Os talos|As raízes|As flores|As sementes|As folhas têm muito ácido oxálico.
COM|1|Qual destes cresce em cachos no tronco de uma erva gigante?|Banana|Coco|Manga|Papaia|A bananeira não é árvore: é uma erva gigante.
COM|0|Para a botânica, que tipo de fruto é a banana?|Uma baga|Uma noz|Uma vagem|Uma drupa|O morango, ao contrário, não é uma baga.
COM|1|Onde crescem os amendoins?|Debaixo da terra|No alto de árvores|Em trepadeiras|Dentro de água|A flor, depois de fecundada, enterra-se no solo e forma a vagem.
COM|0|Que fruto pode flutuar e viajar pelo mar até germinar noutra ilha?|Coco|Manga|Abacate|Figo|A casca fibrosa funciona como uma boia.
COM|0|Que ingrediente japonês é feito de flocos secos de bonito?|Katsuobushi|Nori|Miso|Wakame|É a base do caldo "dashi", e os flocos parecem "dançar" sobre a comida quente.
COM|0|De que peixe venenoso é o prato japonês "fugu"?|Peixe-balão|Peixe-leão|Peixe-pedra|Peixe-espada|Os cozinheiros precisam de licença especial.
COM|0|Que prato japonês é massa em caldo, com vários ingredientes por cima?|Ramen|Sushi|Tempura|Onigiri|O ramen chegou ao Japão a partir da China.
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
COM|0|De que país do Norte de África é típica a "tajine", guisado feito em barro?|Marrocos|Egito|Sudão|Líbia|A tampa em cone faz o vapor condensar e voltar à comida.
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
COM|1|Que sobremesa francesa tem uma crosta de açúcar queimado por cima?|Crème brûlée|Mousse|Éclair|Macaron|Em Portugal tem um parente próximo: o leite-creme.
COM|0|Que bolo francês em forma de concha um escritor tornou famoso?|Madalena|Éclair|Canelé|Financier|Proust escreveu sobre a memória ao molhá-la no chá.
COM|0|Que bolo austríaco de chocolate leva compota de alperce?|Sachertorte|Strudel|Floresta Negra|Linzer|Foi alvo de disputa judicial entre duas casas de Viena.
COM|0|De que país é o "strudel" de maçã, muito ligado a Viena?|Áustria|Suíça|Suécia|Polónia|A massa estica-se até ficar tão fina que se consegue ler através dela.
COM|0|Que bolo alemão leva chantilly e cerejas?|Floresta Negra|Sacher|Stollen|Baumkuchen|Leva também "kirsch", uma aguardente de cereja.
COM|0|Que pão doce alemão com frutas secas se come no Natal?|Stollen|Pretzel|Panettone|Kouglof|A forma, coberta de açúcar, lembra o Menino Jesus envolto em panos.
COM|1|Que bolo italiano alto, com frutas, se come no Natal?|Panettone|Cannoli|Tiramisu|Biscotti|Nasceu em Milão.
COM|1|Que pão alemão tem forma de nó e sal grosso por cima?|Pretzel|Bagel|Ciabatta|Baguete|Antes de ir ao forno, passa por um banho alcalino que lhe dá a cor castanha.
COM|0|Que bolinho redondo com furo é cozido em água antes de ir ao forno?|Bagel|Donut|Churro|Brioche|A fervura dá-lhe a crosta brilhante e o miolo denso.
COM|1|Em que país é típico o "churro" com chocolate quente?|Espanha|Itália|Grécia|Áustria|A massa é frita e passada em açúcar.
COM|0|Que cozinheiro francês inventou a conservação em frascos fervidos?|Nicolas Appert|Louis Pasteur|Auguste Escoffier|Carême|Ganhou um prémio do governo de Napoleão.
COM|1|O que inventou Frank Epperson, aos 11 anos, ao esquecer um refresco ao frio?|O gelado de pau|O granizado|O cone de gelado|O gelado de bola|O pau com que mexia a bebida ficou preso e serviu de pega.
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
DES|0|Que arte de luta japonesa usa espadas de bambu e armadura?|Kendo|Aikido|Sumo|Judo|Os golpes são acompanhados de um grito, o "kiai".
COM|1|Que legume faz a urina de algumas pessoas ter um cheiro forte?|Espargos|Cenoura|Alface|Pepino|Vem de compostos com enxofre, e nem toda a gente consegue cheirá-los.
COM|1|Que legume pode deixar o xixi cor-de-rosa?|Beterraba|Pimento|Tomate|Rabanete|A cor vem de pigmentos chamados betalaínas.
COM|0|De que se faz o "chucrute" alemão?|Couve fermentada|Pepino em vinagre|Nabo cozido|Batata ralada|A fermentação deixa-o ácido e ajuda a conservá-lo.
GEO|0|Que cidade italiana tem pórticos cobertos que somam dezenas de quilómetros?|Bolonha|Florença|Milão|Palermo|Os pórticos de Bolonha são Património Mundial desde 2021.
GEO|0|Que cidade italiana tem casas escavadas na rocha chamadas "Sassi"?|Matera|Bari|Lecce|Assis|Os moradores foram realojados nos anos 50 e hoje há lá hotéis.
GEO|0|Em que região italiana há casinhas redondas de telhado em cone, os "trulli"?|Apúlia|Toscana|Lombardia|Sardenha|A cidade de Alberobello tem mais de mil trulli.
GEO|1|Que cidade tem sob as ruas galerias com os ossos de milhões de pessoas?|Paris|Londres|Madrid|Berlim|As catacumbas de Paris aproveitaram antigas pedreiras.
GEO|1|Que ilha francesa com abadia fica ligada ou cercada conforme a maré?|Monte Saint-Michel|Ilha de Ré|Belle-Île|Ilha de If|As marés desta baía são das maiores da Europa.
GEO|0|Que cidade francesa é atravessada por "traboules", passagens por dentro de prédios?|Lyon|Nantes|Lille|Toulouse|As traboules serviram para transportar seda abrigada da chuva.
GEO|1|Que cidade italiana tem uma praça em forma de concha onde correm cavalos?|Siena|Arezzo|Ravena|Urbino|A praça chama-se Piazza del Campo e o chão está dividido em nove gomos.
GEO|1|Que cidade espanhola tem casas penduradas sobre um desfiladeiro?|Cuenca|Toledo|Burgos|Lugo|As "Casas Colgadas" têm varandas de madeira sobre o vazio.
GEO|0|Em que cidade espanhola há uma muralha romana completa onde se pode passear?|Lugo|Ávila|Cáceres|Sória|A muralha de Lugo tem cerca de dois quilómetros.
GEO|1|Perto de que cidade espanhola se faz a Tomatina, a batalha de tomates?|Valência|Bilbau|Sevilha|Málaga|A Tomatina é na vila de Buñol, no fim de agosto.
GEO|1|Em que cidade espanhola se correm os touros nas festas de São Firmino?|Pamplona|Salamanca|Múrcia|Girona|As corridas começam todos os dias de manhã cedo.
GEO|0|Que cidade do País Basco tem um museu Guggenheim com formas de titânio?|Bilbau|Vitória|Irun|Santander|À porta há um cão gigante coberto de flores.
GEO|0|Em que cidade alemã fica uma das ruas mais estreitas do mundo?|Reutlingen|Bremen|Ulm|Mainz|Num ponto tem pouco mais de 30 centímetros.
GEO|1|Que cidade alemã tem a estátua de um burro, um cão, um gato e um galo?|Bremen|Hamburgo|Colónia|Dresden|São os "Músicos de Bremen" dos irmãos Grimm.
GEO|0|Que cidade alemã tem um comboio suspenso que anda por cima de um rio?|Wuppertal|Kassel|Leipzig|Aachen|O comboio de Wuppertal funciona desde 1901.
GEO|1|Em que cidade alemã há surfistas numa onda de rio no meio do parque?|Munique|Estugarda|Berlim|Frankfurt|A onda do Eisbach fica no Jardim Inglês.
GEO|1|Que cidade suíça tem um urso no nome e no brasão?|Berna|Zurique|Basileia|Lucerna|Diz a lenda que o fundador caçou ali um urso.
GEO|0|Em que aldeia suíça não entram carros a gasolina, ao pé do Cervino?|Zermatt|Davos|Gstaad|Montreux|Só circulam pequenos veículos elétricos e carroças.
GEO|1|Que cidade belga é conhecida como "Veneza do Norte" pelos canais medievais?|Bruges|Liège|Namur|Mons|Bruges tem um centro que é Património Mundial.
GEO|1|Em que país há mais bicicletas do que habitantes?|Países Baixos|Portugal|Grécia|Irlanda|Há parques de bicicletas com vários andares.
GEO|0|Em que cidade neerlandesa se pesa queijo num mercado com carregadores de chapéu?|Alkmaar|Delft|Utreque|Leida|Os queijos são levados em padiolas entre dois carregadores.
GEO|1|Que cidade neerlandesa é famosa pela loiça branca e azul?|Delft|Gouda|Breda|Arnhem|A loiça de Delft imitava a porcelana chinesa.
GEO|0|Qual é a capital europeia onde os semáforos de peões têm um boneco de chapéu?|Berlim|Viena|Praga|Roma|O "Ampelmännchen" vem da antiga Alemanha de Leste.
GEO|0|Em que capital há uma parede pintada em homenagem a John Lennon?|Praga|Bratislava|Varsóvia|Budapeste|A parede é pintada e repintada há décadas.
GEO|1|Que cidade polaca tem estátuas de centenas de anõezinhos espalhadas nas ruas?|Wroclaw|Gdansk|Poznan|Lodz|Os anões lembram um movimento de protesto bem-humorado.
GEO|0|Em que país fica a mina de sal de Wieliczka, com capelas e lustres de sal?|Polónia|Áustria|Roménia|Eslováquia|A maior capela fica a cerca de 100 metros de profundidade.
GEO|0|Que país dos Balcãs tem mais de cem mil pequenos abrigos de betão?|Albânia|Macedónia|Croácia|Grécia|Muitos viraram armazéns, cafés ou galinheiros.
GEO|0|Em que país há um vale onde se colhem rosas para fazer perfume?|Bulgária|Islândia|Dinamarca|Malta|São precisas toneladas de pétalas para um quilo de óleo.
GEO|1|Que cidade eslovena tem dragões como símbolo?|Liubliana|Maribor|Koper|Celje|A Ponte do Dragão tem quatro dragões de guarda.
GEO|1|Que cidade croata tem um órgão que o mar toca sozinho?|Zadar|Split|Pula|Rijeka|As ondas empurram ar por tubos escondidos nos degraus.
GEO|0|Que capital báltica tem um bairro que se declarou "república" com constituição própria?|Vilnius|Riga|Talin|Helsínquia|A República de Uzupis celebra-se a 1 de abril.
GEO|1|Que país tem cerca de 3 milhões de saunas para 5 milhões e meio de pessoas?|Finlândia|Itália|Espanha|Egito|Até há saunas em cabines de teleférico.
GEO|0|Que capital nórdica está espalhada por 14 ilhas?|Estocolmo|Oslo|Helsínquia|Reiquiavique|Estocolmo tem um museu no metro, com estações pintadas.
GEO|1|Que cidade norueguesa fica tão a norte que tem sol à meia-noite e auroras?|Tromsø|Bergen|Stavanger|Drammen|No verão o sol não se põe durante cerca de dois meses.
GEO|0|Que país nórdico aquece muitas casas com água quente vinda do subsolo?|Islândia|Dinamarca|Suécia|Finlândia|Em Reiquiavique há passeios aquecidos para derreter a neve.
GEO|1|Em que país quase não há mosquitos?|Islândia|Brasil|Índia|Itália|O clima com gelo e degelo repetidos não os ajuda.
GEO|1|Em que país o apelido de um filho diz o nome do pai, como "filho de Jón"?|Islândia|Irlanda|Áustria|Grécia|Por isso a lista telefónica ordena pelo primeiro nome.
GEO|0|Em que país há uma "Escola de Elfos" e muita gente não descarta que eles existam?|Islândia|Suíça|Malta|Chipre|Já houve estradas desviadas para não incomodar rochas "de elfos".
GEO|1|Qual é o animal nacional da Escócia?|Unicórnio|Veado|Águia|Ovelha|O unicórnio aparece no brasão real britânico.
GEO|0|Que aldeia do País de Gales tem um nome com 58 letras?|Llanfairpwllgwyngyll|Aberystwyth|Caernarfon|Llandudno|Os habitantes chamam-lhe simplesmente Llanfair PG.
GEO|0|Perto de que cidade inglesa se corre atrás de um queijo encosta abaixo?|Gloucester|York|Dover|Bath|Ganha quem chegar primeiro ao fundo de Cooper's Hill.
GEO|0|Que cidade inglesa tem uma estátua de Robin dos Bosques junto ao castelo?|Nottingham|Leeds|Brighton|Exeter|A floresta de Sherwood fica ali perto.
GEO|1|Que ilha entre a Grã-Bretanha e a Irlanda tem gatos sem cauda?|Ilha de Man|Ilha de Wight|Anglesey|Skye|O gato manx é um símbolo da ilha.
GEO|0|Que capital europeia continua dividida por uma linha com zona de ninguém?|Nicósia|Sarajevo|Belgrado|Tirana|Há um ponto de passagem a pé no meio de uma rua comercial.
GEO|1|Que ilha grega tem um vale onde se juntam milhares de borboletas no verão?|Rodes|Creta|Corfu|Míconos|São na verdade traças coloridas que procuram a sombra.
GEO|0|Em que país há mosteiros empoleirados em pilares de rocha, em Meteora?|Grécia|Bulgária|Turquia|Geórgia|Antigamente subia-se em redes puxadas por cordas.
GEO|0|Que cidade turca subterrânea chegava a abrigar milhares de pessoas?|Derinkuyu|Esmirna|Antália|Bursa|Tinha estábulos, poços de ar e portas de pedra redonda.
GEO|1|Em que país há "castelos de algodão" brancos com piscinas quentes, Pamukkale?|Turquia|Irão|Grécia|Jordânia|O branco vem do calcário depositado pela água.
GEO|0|Que ilhota da Sardenha é famosa pela praia cor-de-rosa?|Budelli|Capri|Elba|Lampedusa|A areia rosa de Budelli vem de restos de pequenos organismos.
GEO|0|Que rio esloveno desaparece e reaparece várias vezes com nomes diferentes?|Ljubljanica|Drava|Mura|Krka|Chamam-lhe o "rio dos sete nomes".
GEO|0|Que lago esloveno tem uma ilhota com uma igreja e um sino dos desejos?|Lago Bled|Lago Garda|Lago Como|Lago Ohrid|Chega-se à ilha em barcos a remos chamados "pletna".
GEO|0|Que lago da Hungria é chamado o "mar húngaro"?|Balaton|Tisza|Fertő|Velence|É o maior lago da Europa Central.
GEO|0|Que lago da Rússia tem focas de água doce?|Baikal|Ilmen|Onega|Aral|A foca do Baikal, a nerpa, só existe ali.
GEO|0|Que país tem o lago Manicouagan, um anel de água criado por um meteorito?|Canadá|Austrália|Rússia|Brasil|Visto do espaço parece um olho gigante.
GEO|1|Em que país há um lago cor-de-rosa, o Hillier?|Austrália|Quénia|México|Espanha|A cor mantém-se mesmo dentro de um copo.
GEO|0|Em que país fica o Pitch Lake, o maior lago natural de asfalto do mundo?|Trindade e Tobago|Jamaica|Barbados|Cuba|O asfalto dali já pavimentou ruas em vários países.
GEO|0|Que lago da Indonésia fica na cratera de um supervulcão e tem uma ilha no meio?|Toba|Batur|Poso|Ranau|A ilha de Samosir, no meio, é enorme.
GEO|1|Que vulcão indonésio tem chamas azuis à noite?|Kawah Ijen|Bromo|Merapi|Agung|As chamas vêm do enxofre a arder.
GEO|0|Que lago africano é famoso por ter centenas de espécies de peixes ciclídeos?|Lago Malawi|Lago Chade|Lago Assal|Lago Turkana|Muitos desses peixes criam as crias dentro da boca.
GEO|0|Que lago salgado de Djibuti é o ponto mais baixo de África?|Lago Assal|Lago Natron|Lago Eyre|Lago Abbé|Fica cerca de 150 metros abaixo do nível do mar.
GEO|0|Que lago da Tanzânia tem água vermelha e milhares de flamingos a nidificar?|Natron|Vitória|Tanganica|Rukwa|A água é tão alcalina que afasta muitos predadores.
GEO|0|Que rio atravessa o equador duas vezes?|Congo|Níger|Zambeze|Nilo|Por isso há sempre chuva em alguma parte da bacia.
GEO|1|Em que rio sul-americano vivem botos cor-de-rosa?|Amazonas|Paraná|Magdalena|Uruguai|Há lendas de botos que se transformam em rapazes.
GEO|0|Que dois rios se juntam em Manaus sem misturar logo as cores?|Negro e Solimões|Xingu e Tapajós|Tietê e Grande|Purus e Juruá|Correm lado a lado durante quilómetros.
GEO|0|Qual destes rios inverte o sentido numa parte do ano, no Camboja?|Tonlé Sap|Irauádi|Salween|Vermelho|Com as monções, o lago Tonlé Sap cresce várias vezes.
GEO|0|Como se chama o rio que atravessa a cidade de Hué, no Vietname?|Rio do Perfume|Rio Amarelo|Rio de Jade|Rio do Lótus|Dizem que flores caídas no rio lhe davam aroma.
GEO|0|Que país asiático tem um rio subterrâneo navegável em Puerto Princesa?|Filipinas|Malásia|Laos|Indonésia|O rio corre por uma gruta e desagua no mar.
GEO|0|Em que país fica a gruta Son Doong, uma das maiores do mundo?|Vietname|China|Tailândia|Laos|Lá dentro há floresta e até nuvens.
GEO|1|Que país tem a famosa gruta dos pirilampos de Waitomo?|Nova Zelândia|Austrália|Irlanda|Japão|O teto parece um céu estrelado.
GEO|0|Em que país há uma praia onde porcos nadam no mar, nas ilhas Exumas?|Bahamas|Fiji|Maurícia|Cuba|Os porcos vão ao encontro dos barcos à espera de comida.
GEO|1|Que ilha japonesa tem muito mais gatos do que pessoas?|Aoshima|Okinawa|Sado|Yakushima|Os gatos foram levados para caçar ratos.
GEO|1|Que ilha japonesa é famosa pelos coelhos à solta?|Okunoshima|Hokkaido|Iki|Awaji|Antes, a ilha teve uma fábrica secreta de gás.
GEO|0|Que ilha brasileira está cheia de cobras e tem a entrada proibida?|Queimada Grande|Ilhabela|Fernando de Noronha|Marajó|Vive lá a jararaca-ilhoa, que não existe noutro lado.
GEO|0|Que ilha brasileira da foz do Amazonas tem búfalos usados pela polícia?|Marajó|Itaparica|Santa Catarina|Cotijuba|É maior do que alguns países.
GEO|1|Que arquipélago brasileiro é famoso por golfinhos-rotadores?|Fernando de Noronha|Abrolhos|Alcatrazes|Cagarras|Há um limite de visitantes para proteger a natureza.
GEO|0|Que cidade brasileira tem um jardim botânico e a "Ópera de Arame"?|Curitiba|Recife|Fortaleza|Goiânia|Curitiba usou ovelhas para aparar a relva dos parques.
GEO|0|Que cidade brasileira, vista de cima, lembra um avião?|Brasília|Belo Horizonte|Salvador|Palmas|O plano de Lúcio Costa tem "asas" Norte e Sul.
GEO|0|Que cidade brasileira tem um elevador que liga a Cidade Alta à Cidade Baixa?|Salvador|Natal|Vitória|Olinda|O Elevador Lacerda é do século XIX.
GEO|0|Que cidade brasileira é cortada por rios e chamada "Veneza brasileira"?|Recife|Maceió|Santos|Belém|Tem muitas pontes sobre o Capibaribe e o Beberibe.
GEO|1|Que parque brasileiro tem dunas brancas com lagoas de água da chuva?|Lençóis Maranhenses|Jalapão|Chapada Diamantina|Itatiaia|As lagoas enchem na época das chuvas.
GEO|0|Que capital brasileira é atravessada pela linha do equador?|Macapá|Belém|Boa Vista|São Luís|Há um estádio com a linha a meio do campo.
GEO|1|Que fruto amazónico roxo se come em taça, muito popular no Brasil?|Açaí|Guaraná|Caju|Cupuaçu|No Norte come-se muitas vezes com peixe.
GEO|0|Em que estado do Brasil fica um cajueiro gigante, maior que um campo de futebol?|Rio Grande do Norte|Bahia|Ceará|Paraíba|Os ramos tocam o chão e criam novas raízes.
GEO|1|Que ilha de Cabo Verde tem um vulcão com uma aldeia dentro da cratera?|Fogo|Santiago|Maio|Brava|Na Chã das Caldeiras até se faz vinho.
GEO|0|Que ilha de Cabo Verde é a terra de Cesária Évora?|São Vicente|Santo Antão|São Nicolau|Santa Luzia|A morna é Património Imaterial da Humanidade.
GEO|0|Que cidade de Cabo Verde foi a primeira capital, antes chamada Ribeira Grande?|Cidade Velha|Mindelo|Assomada|Espargos|É Património Mundial desde 2009.
GEO|0|Que enorme pico em forma de dedo se ergue na ilha de São Tomé?|Cão Grande|Pão de Açúcar|Dente do Leão|Pico Ruivo|É uma antiga chaminé de vulcão.
GEO|0|Que arquipélago da Guiné-Bissau tem hipopótamos que vão ao mar?|Bijagós|Quirimbas|Bazaruto|Dahlak|Vivem na ilha de Orango.
GEO|0|Que grande parque de Moçambique é famoso pela recuperação da vida selvagem?|Gorongosa|Kruger|Etosha|Serengeti|Os elefantes voltaram a multiplicar-se.
GEO|1|Que grande antílope de cornos enormes é o símbolo de Angola?|Palanca negra gigante|Órix|Impala|Gnu|Julgava-se perdida depois da guerra, mas foi reencontrada.
GEO|0|Que quedas de água angolanas são das maiores de África?|Kalandula|Vitória|Tugela|Murchison|Ficam na província de Malanje.
GEO|0|Que serra de Angola tem uma estrada famosa cheia de curvas, junto ao Lubango?|Serra da Leba|Serra do Moco|Serra da Chela|Serra da Neve|A estrada da Leba é um postal do país.
GEO|1|Que animal aparece nas lendas sobre a origem de Timor?|Crocodilo|Tigre|Águia|Tartaruga|A lenda diz que a ilha nasceu de um crocodilo adormecido.
GEO|0|Qual é o prato de Moçambique feito com folhas de mandioca?|Matapa|Calulu|Cachupa|Acarajé|Leva amendoim pilado e leite de coco.
GEO|1|Em que vila portuguesa há chapéus-de-chuva coloridos no ar em julho?|Águeda|Anadia|Ovar|Estarreja|A ideia faz parte do festival AgitÁgueda.
GEO|0|Em que vila se enfeitam as ruas com flores de papel na Festa do Povo?|Campo Maior|Nisa|Moura|Serpa|A festa só se faz quando o povo quer.
GEO|0|Em que cidade portuguesa há a Festa dos Tabuleiros, com pão à cabeça?|Tomar|Abrantes|Torres Vedras|Santarém|Cada tabuleiro costuma ter a altura de quem o leva.
GEO|0|Em que região andam os Caretos de chocalhos no Carnaval, como os de Podence?|Trás-os-Montes|Algarve|Ribatejo|Madeira|Os Caretos de Podence são Património Imaterial.
GEO|0|Que cidade portuguesa é famosa pelo Carnaval com sátira e matrafonas?|Torres Vedras|Guarda|Setúbal|Portalegre|As "matrafonas" são homens vestidos de mulher.
GEO|0|Em que zona ficava o Couto Misto, um pequeno território quase independente?|Na zona de Montalegre|Na zona de Elvas|Na zona de Sabugal|Na zona de Vinhais|Os habitantes podiam escolher a nacionalidade.
GEO|0|Que ilha portuguesa tem uma praia de areia dourada com nove quilómetros?|Porto Santo|Madeira|Santa Maria|Graciosa|A areia é usada em banhos terapêuticos.
GEO|1|Em que ilha dos Açores há plantações de chá?|São Miguel|Pico|Corvo|Graciosa|A Gorreana produz chá desde o século XIX.
GEO|0|Em que ilha dos Açores há touradas à corda pelas ruas?|Terceira|Flores|Corvo|Santa Maria|O touro anda preso a uma corda segurada por vários homens.
GEO|0|Que ilha dos Açores tem vinhas protegidas por muros de pedra preta?|Pico|Flores|Santa Maria|Corvo|A paisagem da vinha é Património Mundial.
GEO|0|Junto a que ilha dos Açores fica o ilhéu de Monchique, o ponto mais ocidental de Portugal?|Flores|São Jorge|Faial|Graciosa|Esta ilha assenta na placa tectónica norte-americana.
GEO|0|Em que marina açoriana os velejadores pintam um desenho antes de partir?|Horta|Ponta Delgada|Vila do Porto|Velas|Diz a tradição que quem não pinta tem azar.
GEO|0|Que ilhas portuguesas remotas ficam entre a Madeira e as Canárias?|Selvagens|Berlengas|Desertas|Formigas|São um paraíso de aves marinhas.
GEO|0|Em que rio fica a ilha com o castelo de Almourol?|Tejo|Douro|Mondego|Zêzere|O castelo está ligado aos Templários.
GEO|1|Que rio de Setúbal tem um grupo de golfinhos residentes?|Sado|Mira|Arade|Sorraia|Os golfinhos são conhecidos um a um pela barbatana.
GEO|0|Em que cidade fica a ponte pedonal em ziguezague Pedro e Inês?|Coimbra|Leiria|Pombal|Penacova|As duas metades da ponte não se encontram a direito no meio.
GEO|0|Que transporte sobe ao Bom Jesus de Braga movido a água?|Funicular|Teleférico|Elétrico|Cremalheira|Usa o peso de um depósito de água desde 1882.
GEO|0|Que vila portuguesa tem a livraria e festival literário dentro de muralhas?|Óbidos|Marvão|Sortelha|Almeida|Até uma antiga igreja virou livraria.
GEO|0|Que mosteiro tem as "Capelas Imperfeitas", sem telhado?|Batalha|Alcobaça|Jerónimos|Tomar|Foi erguido para celebrar Aljubarrota.
GEO|0|Que cidade, a mais alta de Portugal, é conhecida pelos "cinco efes"?|Guarda|Covilhã|Bragança|Seia|Um dos efes é "fria".
GEO|0|Que ilhas portuguesas abrigam o lobo-marinho, uma rara foca?|Desertas|Berlengas|Açores|Culatra|O nome de Câmara de Lobos vem destas focas.
GEO|0|Perto de que cidade algarvia há uma praia com um cemitério de âncoras?|Tavira|Lagos|Silves|Aljezur|As âncoras lembram a antiga pesca do atum.
GEO|0|Que aldeia alentejana foi mudada de sítio por causa do Alqueva?|Aldeia da Luz|Monsaraz|Alqueva|Amieira|Até o cemitério foi transferido.
GEO|1|Que cidade japonesa tem veados que fazem vénias a pedir bolachas?|Nara|Kobe|Sapporo|Nagoia|Os veados de Nara são protegidos como monumento natural.
GEO|0|Em que país se remenda loiça partida com ouro, o "kintsugi"?|Japão|China|Índia|Irão|As marcas são vistas como parte da história da peça.
GEO|0|Em que país, até há pouco tempo, um bebé já contava com 1 ano ao nascer?|Coreia do Sul|Índia|Nepal|Indonésia|Em 2023 a lei passou a usar a contagem internacional.
GEO|0|Qual é o número evitado em prédios da China por soar como "morte"?|4|7|8|3|O 8 é o preferido, por soar como prosperidade.
GEO|0|Que cidade chinesa tem um comboio que atravessa um prédio de habitação?|Chongqing|Pequim|Xangai|Cantão|O prédio tem uma estação lá dentro.
GEO|0|Que cidade chinesa é famosa pelo festival de esculturas de gelo?|Harbin|Xian|Chengdu|Nanquim|Constroem-se castelos de gelo com luzes de cores.
GEO|0|Em que província chinesa fica Chengdu, a cidade dos pandas?|Sichuan|Yunnan|Hunan|Tibete|Chengdu tem um centro de criação de pandas.
GEO|1|Em que país há uma festa em que se atiram pós coloridos, o Holi?|Índia|Tailândia|Paquistão|Irão|Celebra a chegada da primavera.
GEO|0|Que cidade indiana tem templo dourado onde se servem refeições grátis a todos?|Amritsar|Agra|Pune|Mysore|A cozinha alimenta dezenas de milhares por dia.
GEO|0|Que cidade indiana é famosa pelos distribuidores de marmitas, os dabbawalas?|Bombaim|Deli|Calcutá|Bangalore|Raramente se enganam numa entrega.
GEO|0|Em que país asiático há um templo onde ratos são alimentados e respeitados?|Índia|Nepal|Laos|Butão|É o templo de Karni Mata, no Rajastão.
GEO|0|Que país dos Himalaias limita turistas com uma taxa diária?|Butão|Nepal|Índia|Tajiquistão|A taxa ajuda a pagar escolas e saúde.
GEO|1|Em que país se cumprimenta com as mãos juntas, o "wai"?|Tailândia|Turquia|Rússia|Peru|Quanto mais altas as mãos, maior o respeito.
GEO|1|Em que país há uma festa de água no Ano Novo, o Songkran?|Tailândia|Japão|Índia|Coreia|As ruas viram batalhas de pistolas de água.
GEO|0|Em que país há um festival onde macacos recebem um banquete, em Lopburi?|Tailândia|Malásia|Vietname|Índia|Montam-se torres de fruta para os macacos.
GEO|1|Que país asiático proíbe vender pastilha elástica?|Singapura|Japão|China|Nepal|A venda é proibida desde 1992, com exceções médicas.
GEO|0|Que cidade asiática tem um aeroporto com cascata interior gigante?|Singapura|Seul|Doha|Banguecoque|A queda de água do Jewel Changi tem cerca de 40 metros.
GEO|0|Que cidade tem um enorme sistema de escadas rolantes ao ar livre para subir a colina?|Hong Kong|Macau|Quito|Nápoles|De manhã descem, depois passam a subir.
GEO|0|Em que país se mascam e vendem folhas de bétel, deixando os dentes vermelhos?|Myanmar|Japão|Coreia|Mongólia|Os homens usam também saias chamadas longyi.
GEO|0|Qual é a capital mais fria do mundo?|Ulã Bator|Moscovo|Otava|Oslo|No inverno pode descer abaixo dos 35 graus negativos.
GEO|0|Em que país se caça com águias, tradição dos cazaques?|Mongólia|Peru|Noruega|Nepal|Há um festival anual de caçadores com águias.
GEO|0|Que país da Ásia Central tem uma capital cheia de edifícios de mármore branco?|Turquemenistão|Quirguistão|Tajiquistão|Usbequistão|Asgabate entrou no Guinness por isso.
GEO|0|Em que país há a cidade abandonada de Hashima, a "ilha couraçado"?|Japão|Rússia|China|Coreia|Já foi dos sítios mais povoados do mundo.
GEO|0|Em que país fica o deserto de Wadi Rum, cenário de filmes sobre Marte?|Jordânia|Israel|Síria|Líbano|A areia avermelhada lembra mesmo o planeta Marte.
GEO|0|Em que país do Golfo há uma pista de esqui dentro de um centro comercial?|Emirados|Omã|Kuwait|Bahrein|Lá dentro há pinguins.
GEO|0|Que país árabe é um arquipélago ligado à Arábia Saudita por uma ponte?|Bahrein|Catar|Omã|Kuwait|A ponte tem cerca de 25 quilómetros.
GEO|0|Que país do Golfo não tem rios nem lagos e vive de água dessalinizada?|Kuwait|Irão|Iraque|Turquia|É dos países mais quentes no verão.
GEO|0|Que cidade iraniana tem torres que apanham o vento para arrefecer casas?|Yazd|Teerão|Tabriz|Mashhad|Os apanha-ventos funcionam sem eletricidade.
GEO|0|Em que país há uma cidade antiga, Sanaa, com casas como bolos decorados?|Iémen|Omã|Líbia|Sudão|As janelas têm contornos brancos de gesso.
GEO|0|Em que país africano há casas pintadas com figuras geométricas do povo ndebele?|África do Sul|Egito|Tunísia|Gana|As pinturas são feitas tradicionalmente por mulheres.
GEO|1|Em que cidade sul-africana há pinguins na praia?|Cidade do Cabo|Joanesburgo|Pretória|Bloemfontein|A colónia vive na praia de Boulders.
GEO|1|Em que país há cabras que sobem às árvores para comer argão?|Marrocos|Argélia|Tunísia|Egito|Sobem para comer os frutos.
GEO|0|Em que país há um mercado ao ar livre com encantadores de serpentes, Jemaa el-Fna?|Marrocos|Tunísia|Egito|Turquia|A praça enche-se ao fim do dia.
GEO|0|Em que país há casas trogloditas usadas num filme de Star Wars, em Matmata?|Tunísia|Líbia|Marrocos|Argélia|Escavam-se no chão para fugir ao calor.
GEO|1|Em que país se fazem caixões em forma de peixe, carro ou avião?|Gana|Quénia|Senegal|Angola|A forma lembra a profissão ou os sonhos da pessoa.
GEO|0|Que país africano tem um calendário próprio com 13 meses?|Etiópia|Nigéria|Marrocos|Zâmbia|Lá o ano está uns 7 ou 8 anos "atrás".
GEO|0|Em que país há gorilas-das-montanhas e sacos de plástico proibidos?|Ruanda|Egito|Argélia|Somália|Há um sábado por mês de limpeza comunitária.
GEO|0|Que pequeno país insular tem a tartaruga gigante de Aldabra?|Seicheles|Comores|Maurícia|Cabo Verde|Há mais de 100 mil tartarugas no atol.
GEO|0|Em que ilha vivia o dodó, a ave que se extinguiu?|Maurícia|Madagáscar|Reunião|Sri Lanka|O dodó aparece no brasão do país.
GEO|0|Em que deserto há um barco encalhado na areia junto à Costa dos Esqueletos?|Namibe|Sara|Kalahari|Gobi|O nevoeiro causou muitos naufrágios.
GEO|0|Que montanha é a mais alta se medida da base no fundo do mar?|Mauna Kea|K2|Aconcágua|Denali|Mede mais de 10 mil metros da base ao cume.
GEO|0|Que cume é o ponto mais afastado do centro da Terra?|Chimborazo|Evereste|K2|Kilimanjaro|A Terra é mais larga junto ao equador.
GEO|0|Qual é a montanha mais alta fora da Ásia?|Aconcágua|Denali|Elbrus|Kilimanjaro|Fica nos Andes, na Argentina.
GEO|0|Que vulcão ativo fica na Antártida e tem um lago de lava?|Erebus|Vesúvio|Hekla|Teide|Até lança pequenos cristais.
GEO|0|Em que país fica a aldeia de Oymyakon, das mais frias habitadas?|Rússia|Canadá|Gronelândia|Mongólia|Há relatos de temperaturas abaixo dos 60 graus negativos.
GEO|0|Que cidade russa a norte do Círculo Polar tem um porto que não gela?|Murmansk|Kazan|Sochi|Perm|O porto não gela graças a correntes quentes.
GEO|0|Em que vale da Califórnia se registaram calores recorde?|Vale da Morte|Vale de Napa|Vale Central|Vale do Silício|Há pedras que "andam" sozinhas empurradas pelo gelo.
GEO|0|Que vila do Alasca tem quase todos os moradores num único prédio?|Whittier|Nome|Barrow|Sitka|Chega-se lá por um túnel com uma só via.
GEO|0|Em que território se atravessa a pé a pista do aeroporto para entrar?|Gibraltar|Malta|Mónaco|Jersey|As cancelas fecham quando vem um avião.
GEO|0|Em que ilha das Caraíbas os aviões passam por cima da praia a poucos metros?|São Martinho|Aruba|Barbados|Jamaica|A praia de Maho fica junto à pista.
GEO|0|Que aeroporto do Nepal tem uma das pistas mais temidas, perto do Evereste?|Lukla|Pokhara|Jomsom|Bharatpur|A pista é curta e inclinada, com um precipício no fim.
GEO|0|Que ilha escocesa usa a praia como pista de aeroporto?|Barra|Skye|Mull|Islay|Os voos dependem das marés.
GEO|0|Em que país há um comboio que passa por dentro de um mercado, em Maeklong?|Tailândia|Vietname|Índia|Camboja|Os vendedores recolhem os toldos e voltam a abri-los.
GEO|0|Que cidade colombiana usa teleféricos como transporte público nos bairros altos?|Medellín|Cali|Cartagena|Barranquilla|Há também escadas rolantes ao ar livre.
GEO|0|Que capital sul-americana tem uma grande rede de teleféricos urbanos?|La Paz|Lima|Santiago|Montevideu|A rede liga a cidade a El Alto.
GEO|0|Que país tem um nome que significa "pequena Veneza"?|Venezuela|Colômbia|Honduras|Nicarágua|Os exploradores viram casas sobre estacas.
GEO|0|Que ilha asiática foi chamada "Formosa" pelos portugueses?|Taiwan|Sri Lanka|Bornéu|Java|O nome usou-se no Ocidente durante séculos.
GEO|0|De que navegador vinha o antigo nome da ilha de Bioko?|Fernando Pó|Diogo Cão|Gil Eanes|João de Santarém|A ilha faz hoje parte da Guiné Equatorial.
GEO|0|Que cidade dos EUA é atravessada por um rio pintado de verde em março?|Chicago|Detroit|Houston|Phoenix|O corante é vegetal.
GEO|0|Que capital de estado dos EUA continentais não tem estrada para o resto do país?|Juneau|Olympia|Anchorage|Fairbanks|Só se chega de barco ou avião.
GEO|0|Em que fronteira há uma biblioteca com a linha pintada no chão?|Canadá e EUA|México e EUA|Brasil e Peru|Chile e Peru|É a biblioteca Haskell, em Stanstead e Derby Line.
GEO|0|Que cidade canadiana tem uma enorme rede subterrânea de lojas chamada PATH?|Toronto|Vancouver|Montreal|Calgary|A rede soma cerca de 30 quilómetros.
GEO|1|Que vila canadiana é visitada por ursos polares e deixa carros destrancados?|Churchill|Banff|Whistler|Iqaluit|Assim qualquer pessoa pode refugiar-se.
GEO|0|Em que baía canadiana há das maiores marés do mundo?|Baía de Fundy|Baía de Hudson|Baía James|Baía Geórgia|A água pode subir mais de 15 metros.
GEO|1|Que poços naturais de água doce há no Iucatão?|Cenotes|Fiordes|Géiseres|Oásis|Os maias consideravam-nos sagrados.
GEO|0|Em que país fica Ometepe, uma ilha com dois vulcões dentro de um lago?|Nicarágua|Guatemala|Honduras|El Salvador|O lago Nicarágua é o maior da América Central.
GEO|0|Em que país há o "Buraco Azul", um enorme poço redondo no mar?|Belize|Panamá|Cuba|Honduras|Visto de cima parece um olho azul escuro.
GEO|0|Que país tem a ilha de Taquile, onde são os homens que fazem malha?|Peru|Bolívia|Chile|Equador|A arte têxtil da ilha é reconhecida pela UNESCO.
GEO|0|Em que lago há ilhas flutuantes feitas de junco pelo povo uro?|Titicaca|Atitlán|Poopó|Nicarágua|As camadas de junco têm de ser renovadas.
GEO|0|Que montanha plana da Venezuela e vizinhos inspirou "O Mundo Perdido"?|Roraima|Cotopaxi|Aconcágua|Huascarán|Este tipo de montanha chama-se "tepui".
GEO|1|Em que país há um hotel feito de blocos de sal?|Bolívia|Chile|Peru|Argentina|Há um aviso para não lamber as paredes.
GEO|0|Que deserto tem um campo florido em anos de chuva invulgar, no Chile?|Atacama|Patagónia|Gobi|Mojave|Há lá grandes telescópios por o céu ser tão limpo.
GEO|0|Em que país há o glaciar Perito Moreno, que parte com grande estrondo?|Argentina|Peru|Islândia|Canadá|É um dos poucos glaciares que não têm recuado muito.
GEO|0|Que ilha no fim da América do Sul é partilhada por Argentina e Chile?|Terra do Fogo|Chiloé|Malvinas|Marajó|Magalhães viu fogueiras na costa e deu-lhe o nome.
GEO|0|Qual é o único país sul-americano com o inglês como língua oficial?|Guiana|Suriname|Uruguai|Paraguai|Na Guiana conduz-se pela esquerda.
GEO|1|Em que ilha australiana vivem quokkas, animais que parecem sorrir?|Rottnest|Phillip|Magnetic|Bruny|O nome vem do neerlandês para "ninho de ratos".
GEO|0|Que país tem mais de 800 línguas?|Papua-Nova Guiné|Índia|Brasil|Rússia|Muitos usam o tok pisin para se entenderem.
GEO|0|Em que país do Pacífico nasceu o "salto" com lianas que inspirou o bungee?|Vanuatu|Fiji|Samoa|Tonga|Os rapazes saltam de torres de madeira.
GEO|0|Que país do Pacífico é um reino onde o domingo é dia de descanso obrigatório?|Tonga|Nauru|Palau|Tuvalu|Muitas lojas e voos param ao domingo.
GEO|0|Que país ganha dinheiro com o fim de internet ".tv"?|Tuvalu|Tonga|Samoa|Palau|É dos países menos populosos do mundo.
GEO|0|Em que país há um lago cheio de medusas que quase não picam?|Palau|Fiji|Vanuatu|Samoa|Pode nadar-se entre milhões de medusas.
GEO|0|Qual é o país-ilha do Pacífico sem capital oficial?|Nauru|Kiribati|Tonga|Tuvalu|Tem cerca de 21 quilómetros quadrados.
GEO|0|Que ilha é habitada por descendentes dos revoltosos do navio Bounty?|Pitcairn|Tristão da Cunha|Rapa|Niue|Vivem lá apenas algumas dezenas de pessoas.
GEO|0|Em que país fica Nan Madol, cidade antiga construída sobre ilhotas no mar?|Micronésia|Fiji|Samoa|Palau|São ilhotas artificiais feitas de colunas de basalto.
GEO|0|Que continente tem caixas de correio e uma estação dos correios para turistas?|Antártida|Oceânia|Ásia|África|Fica em Port Lockroy, entre pinguins.
GEO|1|Que bandeira tem o sol com rosto, chamado Sol de Maio?|Argentina|Japão|Chile|Peru|O Uruguai também usa este sol.
GEO|1|Que bandeira é toda às riscas azuis e brancas com uma cruz no canto?|Grécia|Finlândia|Israel|Somália|Tem nove riscas.
GEO|0|Que país tem uma roda azul no centro da bandeira?|Índia|Nepal|Irão|Níger|A roda tem 24 raios.
GEO|0|Que país tem na bandeira uma águia com duas cabeças, negra sobre vermelho?|Albânia|Polónia|Áustria|Roménia|Os albaneses chamam ao país "terra das águias".
GEO|0|Que bandeira nacional tem um papagaio e a rara cor roxa?|Dominica|Jamaica|Barbados|Trinidad|O papagaio é o sisserou, que só vive nesta ilha.
GEO|0|Que bandeira não tem vermelho, branco nem azul?|Jamaica|Cuba|Panamá|Chile|É preta, verde e amarela.
GEO|0|Que país tem um tridente na bandeira?|Barbados|Jamaica|Malta|Fiji|O tridente vem do deus do mar.
GEO|0|Que bandeira tem um leão que segura uma espada?|Sri Lanka|Butão|Mongólia|Etiópia|As folhas nos cantos vêm da figueira sagrada.
GEO|0|Que país tem uma roda dentada e uma catana na bandeira?|Angola|Cabo Verde|Timor-Leste|Guiné-Bissau|Lembram os operários e os camponeses.
GEO|0|Que país lusófono tem um círculo de dez estrelas na bandeira?|Cabo Verde|São Tomé|Guiné-Bissau|Timor-Leste|As dez estrelas são as dez ilhas.
GEO|0|Que país tem na bandeira a frase de fé e uma espada?|Arábia Saudita|Irão|Iraque|Jordânia|A bandeira é feita para se ler dos dois lados.
GEO|0|Que país teve a bandeira toda verde, sem qualquer desenho, até 2011?|Líbia|Sudão|Argélia|Iémen|Era caso único no mundo.
GEO|0|Que bandeira de um estado dos EUA tem a bandeira britânica num canto?|Havai|Alasca|Texas|Florida|O Havai foi um reino independente.
GEO|0|Que bandeira dos EUA tem a Ursa Maior, desenhada por um rapaz de 13 anos?|Alasca|Maine|Montana|Oregon|O autor chamava-se Benny Benson.
GEO|0|Que estado dos EUA tem uma bandeira que não é retangular?|Ohio|Utah|Idaho|Iowa|Acaba em duas pontas, como uma flâmula.
HIS|1|Antes das máquinas, o que faziam os "pinsetters" numa pista de bowling?|Voltavam a pôr os pinos de pé|Poliam as bolas|Contavam os pontos|Vendiam os sapatos|Muitas vezes eram rapazes, que tinham de saltar depressa para não levar com a bola.
HIS|0|Como se chamava quem procurava objetos de valor nos esgotos de Londres vitoriana?|Tosher|Sweeper|Tanner|Porter|Os toshers andavam em grupo, com lanternas e varas, atentos às marés.
HIS|1|No século XIX, para que se apanhavam sanguessugas em pântanos?|Para vender a médicos|Para fazer tinta|Para isco de luxo|Para curtir peles|Havia apanhadores que entravam na água de pernas nuas para as sanguessugas se agarrarem.
HIS|1|Que profissão portuguesa consertava guarda-chuvas e louça partida pelas ruas?|O amola-tesouras|O ardina|O leiteiro|O pregoeiro|Muitos consertavam pratos com "gatos", pequenos agrafos de metal.
HIS|1|O que fazia um "pregoeiro" nas vilas antigas?|Anunciava avisos em voz alta|Pregava solas em sapatos|Fabricava pregos à mão|Vendia sermões escritos|Quando pouca gente sabia ler, as notícias oficiais eram gritadas nas praças.
HIS|0|O que faziam os "computadores" antes de existirem os computadores eletrónicos?|Eram pessoas que faziam cálculos|Eram relógios de fábrica|Eram arquivos de cartões|Eram balanças de correio|Muitas mulheres trabalharam como "computadoras" em observatórios e na NASA.
HIS|0|No Japão, como se chamavam os narradores ao vivo dos filmes mudos?|Benshi|Geisha|Ronin|Sensei|Os benshi faziam as vozes das personagens e explicavam a história à plateia.
HIS|0|Como se chamava quem trabalhava a acender e alimentar a fornalha de um comboio a vapor?|Fogueiro|Guarda-freio|Revisor|Agulheiro|Um fogueiro podia atirar à fornalha várias toneladas de carvão numa só viagem.
HIS|0|Na Roma antiga, o que fazia um "nomenclator"?|Soprava nomes ao seu senhor|Batizava os navios|Dava nome às ruas|Contava os votos|Era muito útil a políticos em campanha, que queriam cumprimentar toda a gente pelo nome.
HIS|0|Na corte inglesa, qual era a tarefa do "Groom of the Stool"?|Ajudar o rei na casa de banho|Guardar o trono do rei|Tratar dos cavalos|Provar os vinhos|Apesar da tarefa, era um cargo muito cobiçado, por dar acesso privado ao rei.
HIS|1|De que material eram feitas as primeiras escovas de dentes com cerdas, na China?|Pelos de porco|Palha de arroz|Bigodes de gato|Fios de seda|As cerdas duras de javali ou porco continuaram a usar-se até ao nylon, em 1938.
HIS|0|O que usavam muitos povos, do Médio Oriente à África, como escova de dentes natural?|Um pauzinho de uma árvore|Uma concha moída|Uma pena de ave|Um osso de peixe|O miswak vem da árvore Salvadora persica e ainda hoje é usado.
HIS|1|Quem popularizou a árvore de Natal em Portugal, no século XIX?|D. Fernando II|D. João V|D. Sebastião|D. Dinis|D. Fernando II, de origem alemã, desenhou a família à volta da árvore.
HIS|1|Que fruta ou legume se esculpia na Irlanda para o Halloween antes da abóbora?|O nabo|A maçã|A batata|O melão|Os emigrantes descobriram na América que a abóbora era muito mais fácil de esculpir.
HIS|0|Que rainha tornou moda o vestido de noiva branco, em 1840?|Vitória|Isabel I|Maria Antonieta|Catarina, a Grande|Antes disso, muitas noivas casavam com o seu melhor vestido, de qualquer cor.
HIS|1|De onde vem a palavra "vacina"?|De vaca|De vaso|De veia|De vinho|Jenner usou a varíola das vacas para proteger pessoas contra a varíola humana.
HIS|0|A palavra "candidato" vem do latim e refere-se a quê?|Roupa branca|Uma vela acesa|Uma voz alta|Um cavalo veloz|Em Roma, quem concorria a cargos usava uma toga branqueada.
HIS|0|A palavra "sabotagem" está associada a que calçado?|Tamancos|Botas|Sandálias|Chinelos|Vem do francês "sabot", tamanco, embora a história de os atirar às máquinas seja duvidosa.
HIS|0|De que palavra vem "boicote"?|Do apelido de um administrador|De um barco inglês|De um tipo de cerca|De uma moeda antiga|Charles Boycott foi isolado por toda a vizinhança na Irlanda, em 1880.
HIS|0|A palavra "sanduíche" vem de quê?|Do título de um nobre inglês|De uma praia de areia|De um padeiro francês|De um navio|Conta-se que o conde pedia carne entre pão para não ter de largar o que estava a fazer.
HIS|0|A palavra "silhueta" vem do apelido de quem?|Um ministro das finanças francês|Um pintor grego|Um alfaiate italiano|Um fotógrafo inglês|Étienne de Silhouette ficou ligado a cortes e a coisas feitas com poupança.
HIS|0|De que vem a palavra "álgebra"?|De um livro escrito em árabe|De uma cidade grega|De um rei persa|De um instrumento de vidro|O matemático al-Khwarizmi deu também origem à palavra "algoritmo".
HIS|1|Que profissão do passado dá origem a muitos apelidos ingleses como "Smith"?|Ferreiro|Pescador|Pastor|Padre|Smith continua a ser um dos apelidos mais comuns no mundo anglófono.
HIS|0|O que eram as "tábuas de cera" usadas pelos romanos?|Cadernos para escrever e apagar|Moldes para velas|Mesas de jogo|Espelhos polidos|Escrevia-se com um estilete e alisava-se a cera para voltar a usar.
HIS|0|Quem patenteou o alfinete de segurança moderno, em 1849?|Walter Hunt|Isaac Singer|Levi Strauss|Samuel Colt|Terá vendido os direitos por poucas centenas de dólares para pagar uma dívida.
HIS|0|A palavra "jeans" está ligada a que cidade portuária?|Génova|Nova Iorque|Marselha|Londres|E "denim" costuma ser ligado à cidade francesa de Nîmes.
HIS|0|A gravata moderna está ligada a lenços usados por soldados de que povo?|Croatas|Suecos|Turcos|Escoceses|A palavra francesa "cravate" vem precisamente de "croata".
HIS|1|A palavra "pijama" vem de uma peça de roupa de que região?|Índia e Pérsia|Escandinávia|Peru|Austrália|Era uma calça larga e leve que os europeus trouxeram do Oriente.
HIS|1|Quem fazia óculos de osso com fendas, muito antes dos óculos de sol?|Os povos do Ártico|Os egípcios|Os gregos|Os povos da Amazónia|Os Inuit usavam-nos para não ficarem encandeados pelo brilho da neve.
HIS|0|Em que país surgiram os primeiros óculos de ver ao perto, no século XIII?|Itália|Japão|Portugal|Rússia|Os primeiros não tinham hastes: seguravam-se no nariz ou na mão.
HIS|0|Quem é tradicionalmente apontado como inventor das lentes bifocais?|Benjamin Franklin|Isaac Newton|Thomas Edison|Louis Pasteur|Cansado de trocar de óculos, juntou meias lentes na mesma armação.
HIS|1|Que objeto de escrita foi aperfeiçoado por László Bíró?|A esferográfica|O lápis de cera|A máquina de escrever|O marcador|Na Argentina, a esferográfica ainda se chama muitas vezes "birome".
HIS|0|Que médico suíço criou o muesli, para os seus doentes?|Bircher-Benner|Paracelso|Jung|Piaget|A receita original levava maçã ralada, aveia, limão e leite condensado.
HIS|0|O croissant é inspirado num pão em forma de crescente de que cidade?|Viena|Lisboa|Atenas|Moscovo|O "kipferl" austríaco é o antepassado mais aceite do croissant francês.
HIS|0|Que povo antigo já fermentava uma bebida de cereais parecida com cerveja, há milhares de anos?|Sumérios|Maoris|Inuit|Vikings|Há um hino sumério à deusa Ninkasi que é quase uma receita de cerveja.
HIS|1|Os trabalhadores das pirâmides eram pagos em parte com quê?|Pão e cerveja|Chocolate e açúcar|Café e arroz|Batatas e milho|Há registos de rações diárias distribuídas às equipas de construção.
HIS|0|Onde se registou uma das primeiras greves conhecidas, por falta de rações?|No antigo Egito|Na Grécia|Em Londres|Em Roma|Os artesãos de Deir el-Medina pararam no reinado de Ramsés III.
HIS|0|No Japão antigo, que animal era usado por pescadores para apanhar peixe no rio?|O corvo-marinho|A lontra|A garça|O pelicano|A pesca com corvos-marinhos ainda se faz no rio Nagara, à noite, com tochas.
HIS|0|Que povo das estepes usava leite de égua fermentado como bebida?|Os mongóis|Os fenícios|Os maias|Os polinésios|A bebida chama-se airag ou kumis e ainda se prepara hoje.
HIS|0|Como se chamava o sistema de estafetas a cavalo do Império Mongol?|Yam|Pony Express|Cursus|Hikyaku|Havia postos com cavalos frescos espalhados por milhares de quilómetros.
HIS|0|Quanto tempo, aproximadamente, funcionou o famoso Pony Express nos EUA?|Cerca de um ano e meio|Cinquenta anos|Vinte anos|Uma semana|O telégrafo transcontinental tornou-o desnecessário em 1861.
HIS|0|Que animal os EUA importaram no século XIX para transportar cargas no deserto?|Camelos|Iaques|Lamas|Renas|Alguns camelos fugiram ou foram soltos e andaram anos pelo sudoeste.
HIS|0|Que urso, soldado do exército polaco na Segunda Guerra, carregava caixas de munições?|Wojtek|Baloo|Winnie|Misha|Wojtek acabou os seus dias no jardim zoológico de Edimburgo.
HIS|1|Que ursinho de uma história teve o nome inspirado numa ursa de um zoo de Londres?|Winnie the Pooh|Paddington|Yogi|Mishka|A ursa Winnie foi levada do Canadá por um veterinário militar.
HIS|0|Que pombo da Primeira Guerra ficou famoso por entregar uma mensagem, mesmo ferido?|Cher Ami|Balto|Laika|Trigger|Chegou gravemente ferido e foi condecorado com uma medalha francesa.
HIS|0|Que cão britânico encontrou a taça do Mundial de futebol roubada, em 1966?|Pickles|Rex|Lassie|Bobby|A taça estava embrulhada em jornal, junto a uma sebe em Londres.
HIS|0|Que gato foi oficialmente nomeado caçador de ratos em Downing Street em 2011?|Larry|Tom|Félix|Salem|Larry viu passar vários primeiros-ministros britânicos.
HIS|0|Que animal africano causou sensação em Paris quando chegou como presente, em 1827?|Uma girafa|Um hipopótamo|Um gorila|Uma avestruz|A girafa fez a pé boa parte do caminho de Marselha a Paris.
HIS|1|Que país perdeu uma "guerra" contra emus, em 1932?|Austrália|Argentina|Quénia|Canadá|Soldados com metralhadoras não conseguiram travar os milhares de aves nos campos.
HIS|0|Que campanha na China de Mao contra pardais acabou por agravar pragas nas colheitas?|A das Quatro Pragas|A Grande Marcha|A Revolta dos Boxers|A Rota da Seda|Sem pardais, os insetos multiplicaram-se.
HIS|0|Que animal foi introduzido na Austrália em 1935 contra pragas e tornou-se ele próprio praga?|O sapo-cururu|O furão|O esquilo|O corvo|O sapo-cururu é tóxico e pouco fez contra os escaravelhos da cana.
HIS|1|Que animal europeu se multiplicou aos milhões na Austrália depois de solto para caça?|O coelho|O veado-anão|O ouriço|O texugo|Chegaram a construir-se cercas com milhares de quilómetros para os travar.
HIS|0|Que sonda da NASA se perdeu em Marte, em 1999, por confusão entre unidades de medida?|Mars Climate Orbiter|Voyager 1|Viking 1|Pathfinder|Uma equipa usou unidades imperiais e a outra esperava unidades métricas.
HIS|1|Que ponte dos EUA abanou tanto ao vento que caiu em 1940?|A de Tacoma Narrows|A Golden Gate|A de Brooklyn|A Tower Bridge|O colapso foi filmado e ainda é mostrado a estudantes de engenharia.
HIS|0|Que editora rejeitou os Beatles em 1962, num erro famoso?|Decca|EMI|Sony|Motown|Pouco depois assinaram pela Parlophone, do grupo EMI.
HIS|0|Que território os EUA compraram à Rússia em 1867, negócio então ridicularizado?|Alasca|Havai|Florida|Califórnia|Custou 7,2 milhões de dólares e mais tarde descobriu-se ouro e petróleo.
HIS|0|Que território vendeu Napoleão aos EUA em 1803, duplicando o país?|Luisiana|Texas|Florida|Oregão|O preço foi de cerca de 15 milhões de dólares.
HIS|0|Que ilha foi trocada pelos neerlandeses com os ingleses e ficou a ser parte de Nova Iorque?|Manhattan|Jamaica|Ceilão|Malta|Em troca, os Países Baixos confirmaram a posse de Run, uma ilhota de noz-moscada.
HIS|0|Que especiaria tornava a ilhota de Run tão valiosa no século XVII?|Noz-moscada|Baunilha|Açafrão|Canela|Era disputada porque a noz-moscada crescia só nas ilhas Banda.
HIS|1|Qual destas especiarias é feita de fios tirados de uma flor e é muito cara?|Açafrão|Pimenta|Canela|Cominho|São precisas mais de cem mil flores para obter um quilo.
HIS|0|Que bolo japonês famoso em Nagasaki deriva de um doce levado pelos portugueses?|Castella|Dango|Taiyaki|Manju|O nome virá de "Castela", do castelo de claras batidas ou do reino.
HIS|0|Onde ficou a única porta de entrada dos neerlandeses no Japão fechado?|Dejima|Okinawa|Hiroshima|Osaka|Dejima era uma pequena ilha artificial em forma de leque, em Nagasaki.
HIS|0|Que ilha do Golfo Pérsico teve uma fortaleza portuguesa durante mais de um século?|Ormuz|Bahrein|Socotra|Zanzibar|Ormuz controlava a entrada do Golfo e o comércio de pérolas e cavalos.
HIS|0|Que forte português em Mombaça é hoje Património Mundial?|Forte Jesus|Forte São João|Forte da Graça|Forte Santiago|Foi construído no fim do século XVI para guardar o porto.
HIS|0|Que feitoria na costa do atual Gana os portugueses começaram em 1482?|São Jorge da Mina|Santa Maria do Cabo|São Pedro de Luanda|Porto Seguro|Elmina é um dos mais antigos edifícios europeus na África subsariana.
HIS|0|Que antiga cidade portuguesa de Marrocos tem hoje o nome de El Jadida?|Mazagão|Safim|Arzila|Ceuta|Os habitantes foram levados para o Brasil e fundaram Nova Mazagão.
HIS|0|Que cidade uruguaia, fundada por portugueses em 1680, mantém ruas de pedra?|Colónia do Sacramento|Montevideu|Punta del Este|Salto|Fica em frente a Buenos Aires e mudou de mãos várias vezes.
HIS|0|Que médico português escreveu em Goa sobre plantas medicinais da Índia?|Garcia de Orta|Amato Lusitano|Pedro Nunes|Egas Moniz|O livro, de 1563, inclui um dos primeiros poemas impressos de Camões.
HIS|0|Que matemático português inventou o nónio, para medir com mais precisão?|Pedro Nunes|Duarte Pacheco|João de Castro|Garcia de Orta|A escala "nónio" deu ideia ao vernier, usado ainda nos paquímetros.
HIS|0|Que padre luso-brasileiro fez voar um balãozinho diante da corte, em 1709?|Bartolomeu de Gusmão|António Vieira|Manuel da Nóbrega|José de Anchieta|A sua máquina ficou conhecida como a "Passarola".
HIS|0|Que herdeiro do trono português morreu em 1491, ao cair de um cavalo?|D. Afonso, filho de D. João II|D. Sebastião|D. Pedro V|D. Duarte|O príncipe D. Afonso morreu em 1491 numa queda perto de Santarém, ainda sem reinar.
HIS|0|Que rei português era um apaixonado pelo mar e pela oceanografia?|D. Carlos I|D. João VI|D. Miguel|D. Afonso IV|D. Carlos fez campanhas científicas no iate Amélia e também pintava.
HIS|0|Que rei português traduziu peças de Shakespeare?|D. Luís I|D. João IV|D. Pedro V|D. Sancho I|D. Luís traduziu "Hamlet", entre outras.
HIS|0|Que rei português era compositor e tinha uma grande biblioteca de música?|D. João IV|D. Manuel I|D. Afonso VI|D. Fernando I|Grande parte da biblioteca perdeu-se no terramoto de 1755.
HIS|0|Que rei, jovem e interessado em ciência, morreu de febre aos 24 anos, em 1861?|D. Pedro V|D. Luís I|D. Carlos I|D. Miguel|D. Pedro V era muito estimado e a sua morte causou grande comoção.
HIS|0|Que rainha mandou fundar a primeira Misericórdia, em Lisboa, em 1498?|D. Leonor|D. Filipa de Lencastre|D. Isabel|D. Amélia|As Misericórdias ainda hoje prestam apoio social em todo o país.
HIS|0|Onde nasceu a rainha portuguesa D. Maria II?|No Brasil|Em França|Na Áustria|Em Inglaterra|D. Maria II era filha de D. Pedro IV e subiu ao trono ainda menina.
HIS|0|Que cidade dos Açores foi ponto de encontro de cabos submarinos e hidroaviões?|Horta|Angra|Vila do Porto|Lajes|Os iatistas ainda pintam desenhos no cais da Horta.
HIS|0|Que país ocupou Timor-Leste na Segunda Guerra, apesar de Portugal ser neutro?|Japão|Itália|Alemanha|China|A ocupação durou de 1942 a 1945 e foi muito dura para os timorenses.
HIS|0|Que metal português era muito disputado na Segunda Guerra Mundial?|Volfrâmio|Cobre|Prata|Alumínio|Era usado para endurecer aço e muita gente enriqueceu de repente nas minas.
HIS|0|Que escritor inglês de espionagem passou pelo Casino Estoril na guerra?|Ian Fleming|John le Carré|Arthur Conan Doyle|George Orwell|O ambiente do casino terá inspirado o primeiro livro de James Bond.
HIS|0|Que espião duplo enganou os alemães sobre o Dia D, tendo passado por Lisboa?|Garbo (Juan Pujol)|Mata Hari|Kim Philby|Richard Sorge|Inventou uma rede inteira de agentes que não existiam.
HIS|0|Que artista de palco levou mensagens escondidas em partituras para a Resistência francesa?|Josephine Baker|Édith Cresson|Coco Chanel|Mata Hari|Recebeu várias condecorações francesas e foi homenageada no Panteão.
HIS|0|Que operação britânica usou um cadáver com documentos falsos para enganar Hitler?|Mincemeat|Overlord|Barbarossa|Dynamo|Os alemães acreditaram que o desembarque seria na Grécia em vez da Sicília.
HIS|1|Que truque usaram os Aliados antes do Dia D para enganar aviões inimigos?|Tanques insufláveis|Neve artificial|Navios de papel voador|Luzes de Natal|Havia um "exército fantasma" com material falso e sons gravados.
HIS|0|Que povo indígena dos EUA usou a sua língua como código na Segunda Guerra?|Navajo|Inca|Maori|Inuit|O código dos Navajo nunca foi decifrado pelos japoneses.
HIS|0|Como se chamava a máquina alemã de cifrar mensagens?|Enigma|Colossus|Pascalina|Lorelei|Matemáticos polacos deram os primeiros passos para a decifrar.
HIS|0|Onde trabalhavam em segredo os decifradores britânicos?|Bletchley Park|Buckingham|Windsor|Scotland Yard|Muitos só puderam contar o que fizeram décadas depois.
HIS|0|Que senhor romano usava uma cifra trocando letras algumas posições no alfabeto?|Júlio César|Nero|Trajano|Cícero|A "cifra de César" é hoje um clássico para aprender códigos.
HIS|0|Onde era o túnel escavado pela CIA e britânicos para escutar telefones soviéticos, nos anos 50?|Berlim|Moscovo|Viena apenas|Budapeste|O segredo já tinha sido passado aos soviéticos por um espião, George Blake.
HIS|0|Que presente soviético ao embaixador dos EUA escondia um microfone?|Um brasão de madeira|Um samovar|Um tapete|Um urso de peluche|A escuta, sem pilhas, passou anos sem ser descoberta.
HIS|0|Que ilha-prisão nos EUA ficou famosa por fugas quase impossíveis?|Alcatraz|Ellis|Liberty|Roosevelt|Em 1962 três homens fugiram e nunca se soube ao certo o seu destino.
HIS|0|Que alpinista britânico desapareceu no Evereste em 1924?|George Mallory|Robert Scott|Ranulph Fiennes|David Livingstone|O seu corpo só foi encontrado em 1999.
HIS|1|Que explorador chegou ao Polo Sul um mês depois de Amundsen?|Robert Scott|Shackleton|Cook|Byrd|Scott e os companheiros morreram no regresso.
HIS|0|Que norueguês atravessou o Pacífico numa jangada de balsa, em 1947?|Thor Heyerdahl|Fridtjof Nansen|Børge Ousland|Erling Kagge|A jangada chamava-se Kon-Tiki.
HIS|0|Que explorador norueguês atravessou a Gronelândia de esquis em 1888?|Fridtjof Nansen|Amundsen|Heyerdahl|Peary|Mais tarde ganhou o Nobel da Paz pelo apoio a refugiados.
HIS|0|Que britânico comandou três grandes viagens pelo Pacífico no século XVIII?|James Cook|Francis Drake|Walter Raleigh|Horatio Nelson|Levava chucrute a bordo para combater o escorbuto.
HIS|0|Que alcunha ganharam os marinheiros britânicos por beberem sumo de lima?|Limeys|Tommies|Yankees|Popeyes|A alcunha ainda se usa em tom de brincadeira para britânicos.
HIS|0|Que viajante marroquino percorreu boa parte do mundo conhecido no século XIV?|Ibn Battuta|Averróis|Saladino|Avicena|Viajou durante quase 30 anos, até à China.
HIS|0|Que monge chinês viajou até à Índia no século VII em busca de textos budistas?|Xuanzang|Confúcio|Lao-Tsé|Sun Tzu|A sua viagem inspirou o romance "Jornada ao Oeste".
HIS|1|Que personagem com um bastão mágico acompanha o monge na "Jornada ao Oeste"?|O Rei Macaco|O Rei Leão|O Dragão Azul|O Panda Sábio|Sun Wukong é das personagens mais populares da China.
HIS|0|Que rainha de Palmira desafiou Roma no século III?|Zenóbia|Boudica|Cleópatra|Teodora|Chegou a controlar o Egito antes de ser derrotada.
HIS|0|Que rainha dos icenos se revoltou contra os romanos na Britânia?|Boudica|Zenóbia|Dido|Amanirenas|A revolta queimou a jovem Londres.
HIS|0|Que rainha núbia, sem um olho, enfrentou os romanos?|Amanirenas|Nefertiti|Njinga|Makeda|O reino de Kush negociou depois um tratado bastante favorável.
HIS|0|Como se chamava o reino africano, a sul do Egito, com pirâmides em Meroé?|Kush|Cartago|Axum|Numídia|Reis de Kush chegaram a governar o Egito como faraós.
HIS|0|Que antigo reino africano cunhou moedas próprias e ergueu grandes estelas?|Axum|Zulu|Mali|Congo|Uma das estelas levada para Roma foi devolvida à Etiópia em 2005.
HIS|0|Que reino da atual Nigéria ficou famoso por placas e cabeças de bronze?|Benim|Kush|Gana|Monomotapa|Em 1897 os britânicos levaram milhares de peças, algumas hoje a ser devolvidas.
HIS|0|O que se trocava muitas vezes por ouro nas rotas do Sara?|Sal|Vidro de garrafa|Trigo apenas|Seda crua|O sal era tão precioso que vinha em grandes placas às costas de camelos.
HIS|0|Em que cidade do Japão se preservam há séculos tesouros no armazém Shosoin?|Nara|Tóquio|Osaka|Yokohama|O armazém de madeira guarda objetos vindos da Rota da Seda.
HIS|0|Que famoso romance japonês, do século XI, foi escrito por uma mulher?|Genji Monogatari|Os Sete Samurais|O Livro do Chá|Hagakure|Murasaki Shikibu era dama da corte.
HIS|0|Como se chamavam as mulheres guerreiras da nobreza japonesa, treinadas com a naginata?|Onna-bugeisha|Geisha|Miko|Maiko|A naginata é uma lâmina curva num cabo comprido.
HIS|0|Quem governava de facto o Japão feudal, em nome do imperador?|O shogun|O daimyo local|O samurai|O monge|O último shogunato, Tokugawa, durou mais de 250 anos.
HIS|0|Que filósofo chinês tem ensinamentos reunidos nos "Analectos"?|Confúcio|Lao-Tsé|Buda|Sun Tzu|A sua influência marcou a China durante mais de dois mil anos.
HIS|0|Que livro antigo de estratégia atribuído a um general chinês ainda se lê em empresas?|A Arte da Guerra|O Príncipe|A República|Os Analectos|É atribuído a Sun Tzu.
HIS|1|Que imperador chinês foi enterrado com o exército de terracota?|Qin Shi Huang|Kublai Khan|Puyi|Yongle|No conjunto há milhares de soldados, além de cavalos e carros de guerra.
HIS|0|Quem foi o último imperador da China?|Puyi|Kangxi|Qianlong|Xuanzang|Subiu ao trono com dois anos e, já adulto, chegou a trabalhar como jardineiro.
HIS|0|Que neto de Gengis Khan fundou a dinastia Yuan na China?|Kublai Khan|Batu|Tamerlão|Ogedei|Marco Polo descreveu a sua corte.
HIS|0|Que instrumento chinês antigo detetava sismos à distância?|Um vaso com dragões e sapos|Um relógio de água|Um sino de jade|Um pêndulo de seda|Zhang Heng criou-o no século II: uma bola caía da boca de um dragão.
HIS|0|Na China antiga, que material verde era mais valorizado do que o ouro por muitos?|Jade|Esmeralda|Malaquite|Vidro|Há um fato funerário feito de milhares de plaquinhas de jade.
HIS|0|Que material fino os europeus demoraram séculos a saber fabricar como os chineses?|Porcelana|Vidro|Bronze|Barro cozido|Em inglês, porcelana chama-se muitas vezes "china".
HIS|0|Que alquimista é ligado à descoberta do segredo da porcelana na Europa, na Saxónia?|Böttger|Paracelso|Newton|Flamel|Era mantido preso para fabricar ouro e acabou a fazer porcelana.
HIS|0|Em que país o café foi muito comercializado primeiro através do porto de Moca?|Iémen|Brasil|Colômbia|Vietname|O nome "moca" ainda se usa para um tipo de café.
HIS|0|Que santuário japonês é reconstruído de raiz a cada 20 anos?|Ise|Todaiji|Kinkakuji|Senso-ji|Assim as técnicas de carpintaria passam de geração em geração.
HIS|0|Que rede de caminhos ligava o Império Inca?|Qhapaq Ñan|Via Ápia|Rota da Seda|Estrada Real|Tinha dezenas de milhares de quilómetros, com pontes suspensas de erva.
HIS|0|O que usavam os astecas como moeda em compras do dia a dia?|Sementes de cacau|Pérolas|Moedas de ferro|Conchas pintadas apenas|Havia até quem falsificasse grãos de cacau, enchendo as cascas com terra.
HIS|0|Que povo da América do Norte ergueu a grande cidade de montes de terra de Cahokia?|Os povos do Mississípi|Os astecas|Os incas|Os maias|Por volta de 1100 era maior do que muitas cidades europeias.
HIS|0|Que povo construiu casas nos penhascos de Mesa Verde?|Pueblo ancestrais|Inuit|Iroqueses|Apaches|Algumas habitações têm mais de cem divisões.
HIS|0|Que calçado de couro mole é típico de vários povos indígenas norte-americanos?|Mocassins|Socas|Alpergatas|Botins|A palavra vem de línguas algonquinas.
HIS|1|Como se chama a batata desidratada ao frio e ao sol pelos povos andinos?|Chuño|Pemmican|Kimchi|Cuscuz|A batata seca podia guardar-se durante anos.
HIS|0|Como se chamava a mistura de carne seca e gordura usada em longas viagens na América do Norte?|Pemmican|Chuño|Charque salgado|Haggis|Foi adotada por comerciantes de peles e exploradores polares.
HIS|0|Que substância os povos mesoamericanos usavam para fazer bolas que saltavam?|Látex|Resina de pinheiro|Couro cheio de palha|Argila|Já sabiam tratar o látex séculos antes da vulcanização.
HIS|0|Que capital asteca estava ligada a terra por grandes calçadas sobre um lago?|Tenochtitlán|Teotihuacan|Tikal|Palenque|Aquedutos traziam água doce de Chapultepec.
HIS|0|Que rei maia de Palenque tem um túmulo famoso dentro de uma pirâmide?|Pakal|Moctezuma|Atahualpa|Itzamná|Governou quase 70 anos.
HIS|0|Que navio espanhol naufragado, carregado de tesouro, foi localizado na Colômbia em 2015?|San José|Santa Maria|Victoria|Mary Rose|Afundou em 1708 numa batalha contra os britânicos.
HIS|0|Que navio de guerra de Henrique VIII foi retirado do fundo do mar em 1982?|Mary Rose|Victory|Golden Hind|Vasa|Trazia arcos, instrumentos e até o esqueleto do cão de bordo.
HIS|1|Que navio levou os "Peregrinos" ingleses para a América em 1620?|Mayflower|Beagle|Endeavour|Titanic|A viagem durou pouco mais de dois meses.
HIS|0|Que navio foi encontrado sem ninguém a bordo, à deriva, em 1872?|Mary Celeste|Flying Dutchman|Lusitania|Bounty|A carga estava quase intacta e o mistério nunca se resolveu.
HIS|0|Em que navio houve um motim famoso no Pacífico, em 1789?|Bounty|Beagle|Victory|Potemkin|Alguns amotinados instalaram-se na ilha Pitcairn.
HIS|0|Que náufrago real inspirou em parte Robinson Crusoé?|Alexander Selkirk|James Cook|John Silver|Henry Morgan|Viveu mais de quatro anos sozinho numa ilha ao largo do Chile.
HIS|0|Que mulher pirata chinesa comandou uma enorme frota no início do século XIX?|Ching Shih|Anne Bonny|Mary Read|Grace O'Malley|Negociou uma reforma e ficou com boa parte da fortuna.
HIS|1|Como se chamava a bandeira com caveira dos piratas?|Jolly Roger|Old Glory|Union Jack|Tricolor|Cada capitão podia ter o seu próprio desenho.
HIS|0|Que corsário inglês deu a volta ao mundo e foi armado cavaleiro por Isabel I?|Francis Drake|Barba Negra|Henry Morgan|William Kidd|Para os espanhóis era um pirata.
HIS|0|Que cidade romana ficou coberta de lama vulcânica, ao lado de Pompeia?|Herculano|Óstia|Ravena|Cumas|Ali conservaram-se até móveis de madeira e papiros carbonizados.
HIS|0|O que era um "thermopolium" em Pompeia?|Um balcão de comida quente|Um banho público|Um templo|Uma escola|Era a "comida rápida" romana.
HIS|0|Que molho de peixe fermentado os romanos punham em quase tudo?|Garum|Pesto|Wasabi|Molho inglês|Havia fábricas de garum em Portugal, como em Troia, frente a Setúbal.
HIS|1|Que ruínas romanas portuguesas são famosas pelos mosaicos, perto de Coimbra?|Conímbriga|Citânia de Briteiros|Tongobriga|Miróbriga|Há um jardim com repuxos que ainda funciona.
HIS|0|Que povoado antigo de casas redondas se visita perto de Guimarães?|Citânia de Briteiros|Conímbriga|Cabeço do Vouga|Foz Côa|É um dos exemplos mais conhecidos da cultura castreja.
HIS|0|Que povo germânico teve um reino com capital em Braga, antes dos visigodos?|Suevos|Vândalos|Francos|Saxões|O reino suevo durou mais de 150 anos.
HIS|0|De que língua vêm as palavras "azeite", "açude" e "nora"?|Árabe|Grego|Germânico|Celta|O português tem muitas palavras de origem árabe, várias ligadas à agricultura.
HIS|0|Que rio algarvio banhava a antiga cidade árabe de Silves e permitia chegar lá de barco?|Arade|Guadiana|Sado|Mira|Silves foi uma cidade muito importante no tempo islâmico.
HIS|0|Que cidade francesa acolheu vários papas no século XIV?|Avinhão|Lyon|Reims|Tours|O Palácio dos Papas ainda domina a cidade.
HIS|0|Que papa português reinou no século XIII e era também médico?|João XXI|Dâmaso II|Bento XII|Urbano IV|Pedro Hispano morreu quando caiu o teto do seu aposento.
HIS|0|Que desastre alagou ruas de Boston com um líquido doce, em 1919?|Uma onda de melaço|Uma cheia de xarope de ácer|Um rio de leite|Uma fuga de mel|O tanque rebentou e o melaço avançou como uma onda.
HIS|0|Que líquido inundou um bairro de Londres em 1814, após rebentarem cubas?|Cerveja|Vinho|Azeite|Leite|A inundação de cerveja destruiu casas e fez vítimas.
HIS|1|Que animal se diz ter derrubado uma lanterna e causado o incêndio de Chicago, sem provas?|Uma vaca|Um gato|Um cavalo|Um porco|O repórter que espalhou a história admitiu tê-la inventado.
HIS|1|Onde começou o grande incêndio de Londres de 1666?|Numa padaria|Num teatro|Numa igreja|Num estábulo|Foi na padaria de Thomas Farriner, em Pudding Lane.
HIS|1|Em que ano arderam os Armazéns do Chiado, em Lisboa?|1988|1968|1998|2008|O fogo começou a 25 de agosto e destruiu vários edifícios da zona.
HIS|0|Que arquiteto português dirigiu a reconstrução do Chiado?|Siza Vieira|Souto de Moura|Raul Lino|Cottinelli Telmo|Siza Vieira recebeu o prémio Pritzker em 1992.
HIS|0|Que sistema antissísmico de madeira usaram as casas da Baixa pombalina?|A gaiola|A abóbada|O arcobotante|A palafita|Chegou a testar-se com tropas a marchar para simular um sismo.
HIS|0|O que ajudou a salvar a Torre Eiffel de ser desmontada?|Servir de antena de rádio|Ter um hotel no topo|Um decreto real|Uma lei que proibia demolições|A sua altura era ótima para telecomunicações.
HIS|1|Que ponte do Porto foi projetada por uma empresa de Eiffel?|D. Maria Pia|D. Luís I|Arrábida|S. João|A ponte D. Luís I é de Théophile Seyrig, antigo sócio de Eiffel.
HIS|1|Que pintor foi interrogado como suspeito do roubo da Mona Lisa?|Picasso|Monet|Dalí|Matisse|Era inocente.
HIS|0|Que físico recebeu a oferta de ser presidente de Israel e recusou?|Einstein|Bohr|Oppenheimer|Fermi|A proposta chegou em 1952.
HIS|0|Que médico pediu a colegas que lavassem as mãos e foi ignorado, em Viena?|Semmelweis|Lister|Pasteur|Koch|Conseguiu baixar muito a mortalidade das mães no parto.
HIS|0|Que médico usou um mapa para mostrar que a cólera vinha de uma bomba de água?|John Snow|Edward Jenner|Joseph Lister|William Harvey|Retirada a alavanca da bomba de Broad Street, o surto acalmou.
HIS|0|Que médico bebeu uma cultura de bactérias para provar a causa de úlceras?|Barry Marshall|Jonas Salk|Fleming|Christiaan Barnard|Ganhou o Nobel em 2005.
HIS|0|Quem fez o primeiro transplante de coração humano, em 1967?|Christiaan Barnard|Michael DeBakey|Barry Marshall|Egas Moniz|Foi na Cidade do Cabo.
HIS|1|Que cientista polaca levava unidades móveis de raios X à frente de guerra?|Marie Curie|Ada Lovelace|Rosalind Franklin|Lise Meitner|As carrinhas ficaram conhecidas como "pequenas Curie".
HIS|0|Que atriz de cinema coinventou uma técnica de rádio de salto de frequências?|Hedy Lamarr|Greta Garbo|Marlene Dietrich|Audrey Hepburn|A ideia é antepassada de técnicas usadas em comunicações sem fios.
HIS|0|Quem criou o primeiro computador programável em Berlim, o Z3?|Konrad Zuse|Alan Turing|Charles Babbage|John von Neumann|Construiu as primeiras máquinas em parte na sala de casa dos pais.
HIS|0|Quem projetou no século XIX a "máquina analítica", nunca terminada?|Charles Babbage|Blaise Pascal|George Boole|Alan Turing|Ada Lovelace escreveu notas sobre como programá-la.
HIS|0|Que máquina têxtil usava cartões perfurados e inspirou os computadores?|O tear de Jacquard|A roca de fiar|O tear inca|A máquina de Singer|Com os cartões, o tear fazia desenhos complexos sozinho.
HIS|0|Onde estava a cafeteira vigiada pela primeira webcam conhecida?|Universidade de Cambridge|MIT|Silicon Valley|NASA|Os investigadores não queriam levantar-se para dar com a cafeteira vazia.
HIS|0|O que se escrevia no primeiro SMS, em 1992?|Feliz Natal|Olá mundo|Consegues ouvir?|Teste um dois|Foi enviado de um computador para um telemóvel.
HIS|0|Onde se instalou uma das primeiras caixas multibanco, em 1967?|Perto de Londres|Em Lisboa|Em Tóquio|Em Nova Iorque|Foi num banco Barclays, em Enfield.
HIS|0|Em que ano chegou o Multibanco a Portugal?|1985|1975|1995|2002|As primeiras caixas surgiram em Lisboa e no Porto.
HIS|1|Em que ano começaram as emissões regulares da televisão portuguesa?|1957|1937|1974|1980|Houve emissões experimentais em 1956 na Feira Popular.
HIS|1|O que deixaram os astronautas na Lua que ainda permite medir a distância com laser?|Espelhos refletores|Um rádio a pilhas|Um relógio|Uma bússola|Mostram que a Lua se afasta poucos centímetros por ano.
HIS|0|O que seguiu nas sondas Voyager para mostrar quem somos a quem as encontrar?|Um disco dourado|Uma Bíblia|Um filme em fita|Uma estátua|Tem sons, músicas e saudações em dezenas de línguas.
HIS|0|Que costume grego antigo consistia em escrever nomes em cacos para exilar alguém?|Ostracismo|Plebiscito|Tribunato|Anátema|O caco chamava-se "ostrakon".
HIS|1|O que vestiam os atletas nos Jogos Olímpicos antigos, na maioria das provas?|Nada|Túnicas compridas|Armadura completa|Calções de couro|Daí a palavra "ginásio", que vem do grego para "nu".
HIS|0|O que recebiam os vencedores dos Jogos de Olímpia?|Uma coroa de oliveira|Uma medalha de ouro|Uma taça de prata|Um cavalo|As medalhas só chegaram com os Jogos modernos.
HIS|0|Que desporto português de combate com varapau se praticava nas aldeias?|Jogo do pau|Capoeira|Esgrima de canas|Luta galega|Era também uma forma de defesa de pastores e feirantes.
HIS|1|Que jogo de peças chinês usa fichas com bambus e ventos?|Mahjong|Go|Xadrez|Damas|A versão moderna é do século XIX.
HIS|0|Que jogo de tabuleiro com pedras pretas e brancas nasceu na China há milénios?|Go|Senet|Ludo|Gamão|Em 2016 um programa de computador venceu um campeão mundial.
HIS|0|O criador do cubo mágico, Ernő Rubik, era professor de quê?|Arquitetura e design|Medicina|História|Música|O próprio Rubik demorou cerca de um mês a resolvê-lo.
HIS|0|Que jogo de tabuleiro sobre comprar ruas nasceu de um jogo criticando os senhorios?|Monopólio|Risco|Cluedo|Scrabble|Lizzie Magie criou "The Landlord's Game" no início do século XX.
HIS|0|Onde nasceu o jogo Tetris, em 1984?|União Soviética|Japão|Estados Unidos|Alemanha|Alexey Pajitnov criou-o num centro de computação em Moscovo.
HIS|1|Como se chamam os homens mascarados de fatos coloridos do Carnaval de Podence?|Caretos|Gigantones|Cabeçudos|Matrafonas|Os Caretos de Podence são Património Imaterial da UNESCO desde 2019.
HIS|0|Que arte portuguesa trabalha fios finos de ouro ou prata em desenhos rendados?|Filigrana|Marchetaria|Esmalte|Tapeçaria|O coração de Viana é uma das peças mais conhecidas.
HIS|0|Que região vinícola portuguesa foi demarcada em 1756 pelo Marquês de Pombal?|Douro|Dão|Alentejo|Bairrada|É das regiões demarcadas mais antigas do mundo.
HIS|0|Por que razão se junta aguardente ao vinho do Porto?|Para parar a fermentação|Para mudar a cor|Para o tornar espumante|Para o gelar|Assim sobra mais açúcar e o vinho aguentava melhor as viagens.
HIS|0|Que ilha portuguesa produz um vinho que melhorava ao viajar em navios quentes?|Madeira|Santa Maria|Berlenga|São Jorge|Hoje aquece-se em armazém para imitar o efeito das viagens.
HIS|0|Nos conventos usavam-se claras para engomar. O que se fazia com as gemas que sobravam?|Doces|Velas|Sabão|Tinta para azulejos|As claras serviam também para clarificar o vinho.
HIS|0|Que enchido se conta ter sido usado por judeus convertidos para disfarçar que não comiam porco?|A alheira|O chouriço|A farinheira de porco|O presunto|A origem contada é popular, mas as alheiras atuais costumam levar porco.
HIS|1|Como se chamam os pequenos botes onde pescava sozinho cada pescador de bacalhau?|Dóris|Jangadas|Gôndolas|Caiaques|No nevoeiro, alguns perdiam-se do navio-mãe.
HIS|1|Como se chama a pesca em que as redes eram puxadas para a praia por juntas de bois?|A arte xávega|A pesca à baleia|A apanha da ostra|A caça submarina|Ainda se vê em algumas praias, hoje muitas vezes com tratores.
HIS|0|Até que década se caçaram baleias nos Açores?|Anos 1980|Anos 1920|Anos 1950|Nunca se caçaram|Hoje as antigas vigias servem para observar baleias com turistas.
NAT|0|Que animal africano, parente do elefante, parece uma marmota?|Hírax|Suricata|Mangusto|Porco-da-terra|O hírax é pequeno e peludo, mas é um dos parentes vivos mais próximos dos elefantes.
NAT|0|Que animal africano noturno, de orelhas compridas, escava termiteiras com as garras?|Porco-formigueiro|Ocapi|Facochero|Tapir|O porco-formigueiro escava tocas muito depressa e come sobretudo formigas e térmitas.
NAT|1|Que animal da Austrália parece um urso pequeno e faz tocas?|Vombate|Canguru|Equidna|Quoca|A bolsa do vombate abre para trás, para não se encher de terra quando escava.
NAT|1|Que pequeno marsupial australiano é famoso por parecer sorrir?|Quoca|Vombate|Coala|Numbat|A quoca vive sobretudo na ilha Rottnest, perto de Perth.
NAT|0|Que marsupial australiano se alimenta quase só de térmitas?|Numbat|Quoca|Bilby|Possum|O numbat tem riscas e, ao contrário da maioria dos marsupiais, anda ativo de dia.
NAT|0|Como se chama um grupo de burros ou mulas em fila?|Récua|Alcateia|Cardume|Vara|A récua era usada para transportar mercadorias por caminhos difíceis.
NAT|0|Que animal "brama" no outono, na época do cortejo?|Veado|Javali|Raposa|Lince|A brama dos veados ouve-se em Portugal em setembro e outubro.
NAT|0|Que ave canta alto, pairando no céu sobre os campos?|Laverca|Melro|Pombo|Estorninho|A laverca consegue cantar durante minutos seguidos em pleno voo.
NAT|0|Que ave imita os sons de outras aves e até de telefones?|Estorninho|Pardal|Cegonha|Garça|Os estorninhos imitam muito bem sons que ouvem com frequência.
NAT|0|Como canta o macho da narceja no voo de cortejo?|Com as penas da cauda|Com o bico aberto|Batendo as patas|Com um saco vocal|O ar faz vibrar as penas externas da cauda e soa como um balido.
NAT|0|Que ave aquática faz uma dança a par, abanando a cabeça?|Mergulhão-de-poupa|Gaivota|Cormorão|Pelicano|No mergulhão-de-poupa o casal abana a cabeça e oferece plantas um ao outro.
NAT|0|Que ave macho se transforma num disco negro e azul para dançar?|Ave-do-paraíso|Cegonha|Garça|Flamingo|Na Nova Guiné, a ave-do-paraíso-soberba cria um "rosto sorridente" na dança.
NAT|0|Que aranha pequenina dança e levanta um abdómen colorido?|Aranha-pavão|Aranha-lobo|Viúva-negra|Tarântula|As aranhas-pavão vivem na Austrália e têm poucos milímetros.
NAT|0|Que inseto oferece à fêmea um "presente" embrulhado em seda?|Mosca-dançarina|Formiga|Joaninha|Mosquito|Em algumas moscas empidídeas o macho embrulha uma presa como presente.
NAT|0|Que animal marinho macho finge ser fêmea para se aproximar?|Choco|Caranguejo|Lula-colossal|Peixe-palhaço|Os machos pequenos de choco-gigante australiano imitam fêmeas.
NAT|0|Que peixe macho constrói um ninho de bolhas?|Betta (peixe-lutador)|Sardinha|Atum|Truta|O macho de betta faz bolhas com saliva e guarda os ovos.
NAT|0|Que peixe guarda os ovos e as crias na boca?|Tilápia|Atum|Tubarão|Enguia|Em várias tilápias a mãe leva as crias na boca por dias.
NAT|0|Que peixe de água doce macho constrói um ninho de plantas coladas?|Esgana-gata|Carpa|Robalo|Lúcio|O esgana-gata cola plantas com um fio produzido pelos rins.
NAT|1|Quantos dedos tem, em regra, um gato em cada pata da frente?|5|3|4|6|Nas patas de trás os gatos têm, em regra, quatro dedos.
NAT|0|O que significa um gato pestanejar devagar para alguém?|Sinal de confiança|Sinal de fome|Dor nos olhos|Vontade de caçar|Estudos mostraram que os gatos respondem a pestanejos lentos de pessoas.
NAT|0|Qual destes gatos nasce branco e escurece nas pontas?|Siamês|Persa|Bengal|Sphynx|As pontas escuram porque o pigmento se ativa nas zonas mais frias do corpo.
NAT|0|Porque quase todos os gatos tricolores são fêmeas?|A cor está no cromossoma X|A cor está no Y|Os machos perdem cor|É da alimentação|Um gato macho tricolor é raríssimo.
NAT|0|Qual destas raças de gato é das maiores?|Maine Coon|Siamês|Abissínio|Devon Rex|O Maine Coon pode ter tufos nas orelhas e cauda muito farta.
NAT|0|Que cão português de caça, de orelhas em pé, existe em três tamanhos?|Podengo Português|Perdigueiro|Fila de São Miguel|Boxer|É muito usado na caça ao coelho.
NAT|0|Que cão não ladra mas faz um som tipo iodel?|Basenji|Beagle|Boxer|Collie|O Basenji vem de África e tem a laringe com forma diferente.
NAT|0|Para que servia originalmente o caniche, ou poodle?|Recolher caça na água|Puxar carroças|Guardar ovelhas|Caçar toupeiras|O corte de pelo clássico ajudava a nadar e a aquecer as articulações.
NAT|0|Como se chama em inglês o salto de alegria do porquinho-da-índia?|"Popcorning"|"Purring"|"Barking"|"Flapping"|Os porquinhos-da-índia saltam como pipocas quando estão contentes.
NAT|0|De onde são originários os porquinhos-da-índia?|Andes|Índia|África|Sibéria|Apesar do nome, não vêm da Índia nem são porcos.
NAT|0|Que animal ingere de novo umas fezes moles para aproveitar nutrientes?|Coelho|Cão|Gato|Cavalo|São cecotrofos, ricos em vitaminas produzidas por bactérias.
NAT|0|Que animal de estimação é um parente da doninha e do texugo?|Furão|Hamster|Chinchila|Porquinho-da-índia|O furão faz uma "dança da guerra" aos saltos quando brinca.
NAT|0|Que roedor toma "banhos" de pó para limpar o pelo?|Chinchila|Furão|Coelho|Ratazana|A chinchila tem dezenas de pelos a sair de um único folículo.
NAT|0|Que tartaruga de estimação, comum, é invasora em Portugal?|Tartaruga-da-Florida|Cágado-mediterrânico|Cágado-de-carapaça-estriada|Tartaruga-verde|Não se deve soltar: compete com os cágados nativos.
NAT|1|Que peixe de estimação pode viver mais de 10 anos?|Peixe-dourado|Guppy|Néon|Betta|Peixes-dourados bem tratados podem passar os 10 e até os 20 anos.
NAT|0|Que aves de estimação são chamadas "inseparáveis"?|Agapornis|Canários|Pintassilgos|Caturras|Têm o nome pela forte ligação entre os pares.
NAT|0|O que indica, muitas vezes, a cor do lóbulo da orelha da galinha?|A cor provável dos ovos|O sexo|A idade|O peso|Galinhas de lóbulo branco costumam pôr ovos brancos, embora haja exceções.
NAT|0|Que raça de burro portuguesa é de Trás-os-Montes, de pelo longo?|Burro de Miranda|Lusitano|Garrano|Sorraia|O burro de Miranda é uma raça protegida, com pelo comprido.
NAT|0|Que raça de cavalo portuguesa vive em semi-liberdade no Gerês?|Garrano|Lusitano|Sorraia|Percherão|O garrano é um cavalo pequeno e robusto do norte de Portugal.
NAT|0|Que raça de vaca portuguesa tem cornos grandes em forma de lira?|Barrosã|Holstein|Angus|Jersey|A vaca barrosã é do norte de Portugal.
NAT|0|De que árvore se alimenta o bicho-da-seda?|Amoreira|Oliveira|Carvalho|Pinheiro|Só come, sobretudo, folhas de amoreira.
NAT|0|De que planta vem a tintura azul do índigo?|Anileira|Papoila|Girassol|Trigo|A tinta azul só aparece quando é oxidada pelo ar.
NAT|0|De que árvore sul-americana veio o primeiro remédio eficaz contra a malária?|Quina|Salgueiro|Eucalipto|Teixo|A quinina da sua casca dá o sabor amargo à água tónica.
NAT|0|De que árvore vem o composto que inspirou a aspirina?|Salgueiro|Carvalho|Sobreiro|Ulmeiro|A casca de salgueiro contém salicina.
NAT|0|Que planta deu um dos remédios usados contra o cancro?|Teixo|Alface|Salsa|Girassol|O paclitaxel foi descoberto na casca do teixo-do-pacífico.
NAT|0|Que planta deu o medicamento para o coração digoxina?|Dedaleira|Papoila|Camomila|Malva|A dedaleira é bonita, mas muito venenosa.
NAT|0|Que especiaria é o botão de uma flor seco?|Cravo-da-índia|Pimenta|Noz-moscada|Gengibre|Os cravinhos colhem-se antes da flor abrir.
NAT|0|Que especiaria é uma raiz-caule (rizoma)?|Gengibre|Canela|Baunilha|Cominho|A curcuma também é um rizoma, parente do gengibre.
NAT|1|Que árvore do Algarve dá uma vagem doce usada como chocolate?|Alfarrobeira|Amendoeira|Figueira|Laranjeira|As sementes da alfarroba deram origem ao "quilate".
NAT|0|Que planta tem folhas que capturam água no centro, na selva?|Bromélia|Alface|Roseira|Hortênsia|Algumas rãs criam girinos nas poças das bromélias.
NAT|1|Que planta aquática tem folhas flutuantes gigantes, em forma de tabuleiro?|Vitória-régia|Lótus|Junco|Musgo|As folhas da vitória-régia aguentam o peso de uma criança bem distribuído.
NAT|0|Que planta floresce uma só vez, após muitos anos, e depois morre?|Agave|Aloé|Figueira|Hera|A agave dá uma haste enorme de flores e depois morre.
NAT|0|Que planta parasita não tem folhas e se enrola em outras?|Cuscuta|Hera|Jasmim|Trepadeira-azul|A cuscuta "cheira" as plantas próximas para escolher o hospedeiro.
NAT|0|Que planta semiparasita é usada no Natal para beijos?|Visco|Azevinho|Hera|Alecrim|O visco cresce nos ramos de árvores e tira-lhes água.
NAT|0|Que planta usa o cheiro a fêmea de inseto para ser polinizada?|Algumas orquídeas|Os girassóis|Os trigos|As urtigas|Certas orquídeas-abelha imitam fêmeas de abelhas e vespas.
NAT|0|De que planta se fazem as cordas de sisal?|Agave|Coqueiro|Linho|Junco|O sisal é uma agave de folhas muito fibrosas.
NAT|0|Como se chama a oliveira brava?|Zambujeiro|Azinheira|Carrasco|Medronheiro|O zambujeiro é o antepassado da oliveira cultivada.
NAT|0|Que árvore rara dos Açores e Madeira tem a forma de um guarda-chuva?|Dragoeiro|Loureiro|Faia|Cipreste|O dragoeiro pode viver centenas de anos.
NAT|0|Que floresta antiga da Madeira é Património da UNESCO?|Laurissilva|Montado|Taiga|Manguezal|A Laurissilva é uma floresta húmida de loureiros.
NAT|0|Que fungo dá as veias azuis ao queijo roquefort?|Penicillium|Levedura|Aspergillus|Botrytis|O mesmo género de fungo deu origem à penicilina.
NAT|0|Que fungo "nobre" concentra o açúcar das uvas para vinhos doces?|Botrytis cinerea|Levedura de pão|Míldio|Oídio|É a chamada "podridão nobre".
NAT|1|Que cogumelo vermelho com pintas brancas é tóxico?|Amanita muscaria|Cantarelo|Champignon|Boleto|É o cogumelo dos contos de fadas.
NAT|0|O que são os "anéis de fadas" na relva?|Fungos a crescer em círculo|Pegadas de animais|Sementes em roda|Marcas de chuva|O micélio espalha-se para fora e os cogumelos surgem na borda.
NAT|0|Que fungo tem um cheiro fétido que atrai moscas?|Falo-impudico|Cantarelo|Shiitake|Pleuroto|As moscas levam os esporos colados ao corpo.
NAT|0|Que fungo tem uma cabeça tipo favo de mel?|Morchela|Cantarelo|Boleto|Pleuroto|As morchelas só se comem bem cozinhadas.
NAT|1|Que cogumelo amarelo, muito apreciado, parece um funil?|Cantarelo|Trufa|Amanita|Morchela|O cantarelo tem um cheiro que lembra damasco.
NAT|0|O que ajuda muitas árvores a absorver água e minerais?|Fungos nas raízes|Bactérias do ar|Insetos da casca|Musgos|Chama-se micorriza e existe na maioria das plantas.
NAT|1|Que pequeno veado vive nas serras de Portugal?|Corço|Alce|Rena|Gamo-anão|O corço ladra quando se assusta.
NAT|0|Que animal de pelo castanho com "babete" branco mora em casas?|Fuinha|Doninha|Arminho|Geneta|A fuinha usa sótãos e telhados.
NAT|0|Que animal parece um gato pintado e tem cauda às riscas, em Portugal?|Geneta|Lince|Fuinha|Raposa|A geneta chegou provavelmente à Península trazida de África.
NAT|0|Que mangusto vive em Portugal?|Sacarrabos|Suricata|Fuinha|Toirão|O sacarrabos move-se em fila, com as crias atrás da mãe.
NAT|0|Que águia grande, quase desaparecida, voltou a nidificar em Portugal?|Águia-imperial-ibérica|Águia-careca|Condor|Harpia|A águia-imperial é uma das aves de rapina mais raras da Europa.
NAT|1|Que ave grande necrófaga voa no Douro Internacional?|Grifo|Cegonha|Garça|Cisne|O grifo pode ter uma envergadura de mais de 2,5 metros.
NAT|0|Qual é o abutre pequeno branco que vive no Douro?|Britango|Condor|Grifo|Abutre-barbudo|O britango usa pedras para partir ovos de avestruz, em África.
NAT|0|Que ave azul e laranja mergulha nos rios para apanhar peixes?|Guarda-rios|Abelharuco|Rolieiro|Melro-d'água|O bico do guarda-rios inspirou o nariz de um comboio-bala japonês.
NAT|0|Que ave marinha dos Açores tem um estranho chamamento noturno?|Cagarro|Priolo|Pombo|Açor|O cagarro passa o inverno no oceano Atlântico sul.
NAT|0|Que passarinho raro só existe em São Miguel, nos Açores?|Priolo|Pardal|Tentilhão-de-Gran-Canária|Cagarro|O priolo esteve quase extinto e recuperou graças a projetos.
NAT|0|Que golfinho tem um grupo residente no estuário do Sado?|Roaz|Orca|Beluga|Narval|Há um grupo de golfinhos-roazes residente no estuário do Sado.
NAT|0|Que foca rara se vê nas Ilhas Desertas, na Madeira?|Foca-monge|Foca-leopardo|Morsa|Foca-cinzenta|A foca-monge é uma das focas mais ameaçadas do mundo.
NAT|0|Que peixe português de rio, sem maxilas, se come na primavera?|Lampreia|Enguia|Sável|Truta|A lampreia tem uma boca circular com dentes e sem mandíbula.
NAT|0|Que peixe sobe o rio Minho na primavera, como o salmão?|Sável|Sardinha|Carapau|Peixe-espada|O sável é um parente da sardinha.
NAT|0|Que marisco cresce agarrado às rochas batidas, na costa?|Percebe|Amêijoa|Berbigão|Lagostim|O percebe é um crustáceo, parente do camarão.
NAT|0|Que réptil pequeno sem patas parece cobra, mas é um lagarto?|Licranço|Víbora|Cobra-rateira|Salamandra|O licranço tem pálpebras, coisa que as cobras não têm.
NAT|0|Que lagarto verde grande se vê em Portugal?|Sardão|Lagartixa|Osga|Camaleão|O sardão pode ultrapassar os 60 cm com a cauda.
NAT|0|Que anfíbio negro com manchas amarelas vive em Portugal?|Salamandra-de-pintas|Tritão-vermelho|Rela|Sapo-comum|As manchas amarelas avisam que a pele é tóxica.
NAT|1|Que rã pequena verde sobe a plantas e árvores?|Rela|Rã-comum|Sapo|Salamandra|A rela tem ventosas nas pontas dos dedos.
NAT|0|Que inseto grande com "chifres" vive nos carvalhos?|Vaca-loura|Joaninha|Grilo|Barata|A vaca-loura é o maior escaravelho da Europa em comprimento.
NAT|0|Que lagarta faz fila indiana e causa alergias nos pinheiros?|Processionária|Bicho-da-seda|Lagarta-da-couve|Larva de joaninha|Não se deve tocar nem deixar os cães cheirá-las.
NAT|0|Que vespa invasora, asiática, faz ninhos grandes em Portugal?|Vespa velutina|Vespão europeu|Abelha-africana|Marimbondo|Chegou a Portugal por volta de 2011 e ataca abelhas.
NAT|0|Qual é o anfíbio cego que vive em grutas dos Balcãs?|Proteu|Axolote|Tritão|Sapo-de-barriga-vermelha|O proteu consegue passar anos sem comer.
NAT|0|Que ave entra em torpor para poupar energia à noite?|Beija-flor|Pombo|Galinha|Águia|O torpor baixa muito o batimento e a temperatura.
NAT|0|Que ave da Austrália faz um monte de folhas que aquece os ovos?|Peru-do-mato|Emu|Cacatua|Quiuí|O macho ajusta o monte para controlar a temperatura.
NAT|0|Que ave faz o ninho com saliva, usado em sopa na Ásia?|Andorinhão|Garça|Pelicano|Tucano|Os ninhos de salangana são feitos sobretudo de saliva.
NAT|0|Que ave passa quase toda a vida a voar, até dorme no ar?|Andorinhão|Pardal|Pombo|Galinha|O andorinhão-preto pode ficar meses sem pousar.
NAT|0|Que ave come serpentes dando-lhes pontapés?|Secretário|Águia-real|Grifo|Marabu|O secretário é uma rapina africana de pernas muito compridas.
NAT|0|Que grande pombo da Nova Guiné tem uma crista em leque?|Goura (pombo-coroado)|Rola|Faisão|Caturra|A goura da Nova Guiné é um dos maiores pombos.
NAT|0|Qual é o maior papagaio voador do mundo?|Arara-azul-grande|Kea|Caturra|Loris|A arara-azul-grande parte com o bico nozes de palmeira muito duras.
NAT|0|Que papagaio alpino da Nova Zelândia rouba objetos?|Kea|Kakapo|Arara|Caturra|O kea é curioso e desmonta borrachas de carros.
NAT|0|Que animal faz brilhar de azul a baía de Toyama, no Japão?|Lula-pirilampo|Caranguejo|Estrela-do-mar|Ouriço|As lulas juntam-se ali na primavera, na época da desova.
NAT|1|Que seres marinhos minúsculos fazem o mar brilhar à noite?|Plâncton (dinoflagelados)|Caranguejo|Sardinha|Coral|O brilho surge quando a água é agitada.
NAT|0|Como se chama o fenómeno em que o coral perde a cor devido ao calor?|Branqueamento|Congelação|Oxidação|Cristalização|O coral expulsa as algas que vivem dentro dele.
NAT|0|Que peixe pequeno partilha a toca com um camarão que a escava?|Góbio|Atum|Raia|Moreia|O camarão cava a toca e o góbio vigia os predadores.
NAT|0|Que peixe tem duas córneas e vê dentro e fora de água?|Peixe-quatro-olhos|Peixe-lua|Peixe-serra|Peixe-agulha|O Anableps nada à superfície com metade do olho fora de água.
NAT|0|Que molusco marinho pequeno é muito venenoso, tem uma concha bonita?|Caracol-cone|Lapa|Mexilhão|Amêijoa|O caracol-cone dispara um dente com veneno.
NAT|0|Que lesma-do-mar rouba cloroplastos das algas que come?|Elysia chlorotica|Lapa|Caracol-cone|Mexilhão|Pode viver meses usando a luz para obter energia.
NAT|0|Que lesma-do-mar guarda células urticantes das presas?|Glaucus (dragão-azul)|Lapa|Sépia|Vieira|O dragão-azul flutua de barriga para cima.
NAT|0|Que ilha é famosa pela migração anual de caranguejos vermelhos?|Ilha Christmas|Madagáscar|Sicília|Islândia|Milhões de caranguejos descem até ao mar para pôr ovos.
NAT|0|A que grupo de animais pertence o bicho-de-conta?|Crustáceo|Inseto|Molusco|Aracnídeo|É parente dos camarões e caranguejos.
NAT|0|Que "aranha" de patas compridas não faz teias nem tem veneno?|Opilião|Viúva-negra|Tarântula|Caranguejola|O opilião é um aracnídeo mas não é uma aranha.
NAT|0|Que inseto adulto vive apenas algumas horas ou dias?|Efémera|Cigarra|Libélula|Besouro|A efémera adulta não se alimenta.
NAT|0|Que inseto "anda" sobre a água como um patinador?|Alfaiate|Libélula|Pulga|Piolho|Os alfaiates usam pelos que repelem a água.
NAT|0|Que formiga tem uma mordida que fecha a uma velocidade incrível?|Formiga-de-mandíbula-armadilha|Formiga-preta|Formiga-argentina|Formiga-pote-de-mel|As mandíbulas servem também para se atirar para longe.
NAT|0|Que animal tem um "queixo" extensível para apanhar presas, na água?|Larva da libélula|Girino|Rela|Caracol|A larva lança uma "máscara" articulada.
NAT|0|Que bicho lança jatos de cola a partir da cabeça?|Verme-veludo|Minhoca|Centopeia|Planária|O verme-veludo dispara jatos pegajosos para prender presas.
NAT|0|Como se chama o porco macho usado para reprodução?|Varrasco|Bode|Boi|Capão|Os "berrões" de pedra são esculturas antigas de porcos em Trás-os-Montes.
NAT|0|Como se chama a cria de um cavalo com uma burra?|Bardoto|Mula|Potro|Zebralo|O bardoto é menos comum que a mula.
NAT|1|Em que ave o pai e a mãe alimentam as crias com "leite" produzido no papo?|Pombo|Galinha|Pato|Águia|Também os flamingos produzem um "leite" no papo.
NAT|1|Que ave põe ovos minúsculos com pintas e se cria em quintas?|Codorniz|Pato|Peru|Ganso|Os ovos de codorniz pesam cerca de 10 gramas.
NAT|1|O que nasce de uma bolota?|Um carvalho ou sobreiro|Um pinheiro|Uma oliveira|Um castanheiro|Os gaios enterram bolotas e ajudam a plantar florestas.
NAT|1|Que ave "planta" árvores ao esconder bolotas?|Gaio|Pardal|Pato|Galinha|O gaio esconde milhares de bolotas no outono e esquece algumas.
NAT|1|Que animal faz ninhos com folhas no outono para hibernar?|Ouriço|Pato|Leão|Girafa|Ao remexer montes de folhas, convém ter cuidado com os ouriços.
NAT|1|Como se chama o "leite" que as formigas obtêm dos pulgões?|Melada|Néctar|Seiva crua|Mel|As formigas protegem os pulgões como se fossem gado.
CIE|1|Que fruta deixa as outras amadurecer mais depressa na fruteira?|A banana madura|O limão|A uva|O coco|Liberta etileno, um gás que as plantas usam como sinal para amadurecer.
CIE|0|Porque é que o ananás fresco impede a gelatina de solidificar?|Tem uma enzima que corta proteínas|É demasiado doce|Tem muita água gelada|Larga bolhas de gás|A enzima chama-se bromelina; o ananás de lata, já aquecido, não estraga a gelatina.
CIE|1|O que põe a clara do ovo branca quando a cozinhamos?|As proteínas mudam de forma|A gema tinge a clara|A água transforma-se em leite|A casca solta cálcio|As proteínas desenrolam-se e ligam-se umas às outras numa rede.
CIE|0|Que ingrediente da gema ajuda a unir o óleo e a água na maionese?|Lecitina|Cafeína|Caseína|Pectina|A lecitina tem uma parte que gosta de água e outra que gosta de gordura.
CIE|0|O que dá firmeza às compotas de fruta?|Pectina|Queratina|Quitina|Lactose|A maçã e a casca dos citrinos são muito ricas em pectina.
CIE|1|De que parte do porco ou da vaca vem muita da gelatina?|Da pele e dos ossos|Do leite|Do sangue|Dos pelos|A gelatina vem do colagénio, a proteína que dá firmeza à pele.
CIE|0|Que proteína dá elasticidade à massa de pão de trigo?|Glúten|Insulina|Hemoglobina|Albumina|Amassar ajuda as proteínas do trigo a formar uma rede que prende o gás.
CIE|1|Que ser vivo minúsculo faz crescer a massa do pão?|A levedura|A alforreca|O ácaro|A alga|A levedura é um fungo de uma só célula.
CIE|1|Como se chama o açúcar do leite?|Lactose|Frutose|Maltose|Glicogénio|Muitos adultos no mundo digerem-no mal por produzirem pouca lactase.
CIE|0|Que proteína do leite forma a maior parte do queijo?|Caseína|Colagénio|Glúten|Miosina|O coalho ou um ácido fazem a caseína juntar-se em coágulos.
CIE|1|De onde vêm muitos dos buracos do queijo suíço?|De gás feito por bactérias|De ratos|De agulhas do queijeiro|De pedras de sal|As bactérias produzem dióxido de carbono que fica preso na pasta.
CIE|0|O que dá o azul e o sabor forte a queijos como o Roquefort?|Um fungo|Corante de mirtilo|Sal azul|Uma alga|O fungo Penicillium roqueforti é parente do que deu a penicilina.
CIE|0|Que substância da pimenta preta dá a sensação de ardor?|Piperina|Capsaicina|Mentol|Vanilina|A piperina ativa sensores parecidos com os que a malagueta ativa.
CIE|1|Porque é que a boca arde com malagueta e a água ajuda pouco?|O picante não se dissolve em água|A água é salgada|A água aquece a boca|A língua incha|A capsaicina dissolve-se melhor em gordura; por isso o leite ajuda mais.
CIE|0|Que legume muda para azul ou rosa conforme a acidez?|Couve-roxa|Cenoura|Pepino|Batata|As antocianinas da couve-roxa servem de indicador caseiro de acidez.
CIE|1|Que pigmento dá a cor laranja à cenoura?|Betacaroteno|Clorofila|Melanina|Hemoglobina|O corpo consegue transformar betacaroteno em vitamina A.
CIE|0|Que pigmento deixa o tomate maduro vermelho?|Licopeno|Clorofila|Queratina|Índigo|O tomate cozinhado liberta o licopeno de forma mais fácil de absorver.
CIE|1|Porque é que a batata fica verde quando apanha luz?|Produz clorofila|Ganha bolor|Enferruja|Absorve relva|O verde avisa que pode haver mais solanina, uma substância tóxica.
CIE|0|Porque é que os espargos dão um cheiro estranho à urina?|Um ácido que liberta compostos de enxofre|Por serem verdes|Por terem sal|Pela fibra|Nem toda a gente consegue cheirar esse aroma, por razões genéticas.
CIE|0|O que pode tingir de rosa a urina de algumas pessoas?|Beterraba|Arroz|Couve-flor|Maçã|O fenómeno chama-se beetúria e é inofensivo.
CIE|1|Que alimento, bem fechado, pode durar anos sem se estragar?|O mel|O leite|O pão|O peixe|O mel tem pouca água e é ácido, o que trava os micróbios.
CIE|0|Porque é que o sal ajuda a conservar o bacalhau?|Retira água aos micróbios|Aquece o peixe|Enche-o de vitaminas|Torna-o mais ácido|Sem água disponível, a maioria das bactérias não se consegue multiplicar.
CIE|1|O que faz o frigorífico aos micróbios da comida?|Abranda o seu crescimento|Mata-os todos|Alimenta-os|Transforma-os em gelo doce|O frio atrasa, mas não esteriliza; por isso a comida acaba por se estragar.
CIE|0|Que método de conserva tira a água gelada diretamente como vapor?|Liofilização|Pasteurização|Fumagem|Salmoura|É usada no café solúvel e na comida dos astronautas.
CIE|1|Porque sentes frio ao sair do banho?|A água evapora e leva calor|A toalha é gelada|O sabão arrefece|O ar fica sem oxigénio|Evaporar água exige energia, que é retirada da pele.
CIE|0|Porque parece o chão de azulejo mais frio do que o tapete?|Rouba calor mais depressa|Está a temperatura mais baixa|Tem gelo por baixo|Reflete o frio|Ambos estão à temperatura da sala, mas o azulejo conduz melhor o calor.
CIE|1|Porque embacia o espelho depois de um banho quente?|O vapor condensa no vidro frio|O vidro derrete|O sabão sai do espelho|O espelho transpira|São milhares de gotinhas que espalham a luz.
CIE|0|Porque é que o sabão tira a gordura?|Liga-se à água e à gordura|Queima a gordura|Congela a gordura|Come a gordura|As moléculas do sabão formam micelas que aprisionam a gordura.
CIE|0|Que gás inodoro pode sair de um esquentador mal ventilado?|Monóxido de carbono|Hélio|Néon|Ozono|Por não ter cheiro é muito perigoso e há detetores próprios para ele.
CIE|0|Porque é que o gás de cozinha tem um cheiro forte?|Juntam-lhe um cheiro de aviso|Cheira assim por natureza|É dos canos velhos|É da chama|Compostos de enxofre permitem detetar fugas em quantidades mínimas.
CIE|1|De que cor é a chama do fogão quando o gás arde bem?|Azul|Verde|Rosa|Castanha|Uma chama amarelada pode indicar falta de ar na combustão.
CIE|0|O que acontece se deitares água em óleo a arder numa frigideira?|Espalha o fogo em explosão|Apaga logo o fogo|Não acontece nada|Congela o óleo|A água ferve de repente e atira óleo a arder; o correto é tapar.
CIE|1|Que material de casa pode ser reciclado vezes sem fim sem perder qualidade?|Vidro|Papel|Guardanapo sujo|Fralda|O papel, pelo contrário, perde fibra a cada reciclagem.
CIE|0|Porque estalam às vezes os móveis e o soalho à noite?|Dilatam e contraem com o calor|A madeira está viva|O ar é mais pesado|A gravidade aumenta|A humidade também faz a madeira inchar e encolher.
CIE|0|O que é a maior parte do "calcário" que fica nas torneiras?|Carbonato de cálcio|Cloreto de sódio|Açúcar|Óxido de ferro|O vinagre, por ser ácido, ajuda a dissolvê-lo.
CIE|0|O que acontece ao misturar bicarbonato com vinagre?|Liberta dióxido de carbono|Forma gelo|Liberta hidrogénio puro|Vira azeite|A espuma é o gás a escapar; muitas crianças usam-no em "vulcões" caseiros.
CIE|0|Que mistura de limpeza nunca se deve fazer por libertar gases perigosos?|Lixívia com amoníaco|Água com sal|Sabão com água|Vinagre com água|Lixívia com ácidos também é perigosa, pois pode libertar cloro.
CIE|1|O que há dentro das colunas de som que as faz tocar?|Um íman e uma bobina|Um assobio|Uma corda de guitarra|Um pequeno tambor a pilhas|A corrente faz a bobina vibrar junto ao íman e empurrar o ar.
CIE|0|Que componente do ecrã tátil do telemóvel sente o toque do dedo?|Uma camada que conduz eletricidade|Uma mola|Um microfone|Um termómetro|Nos ecrãs capacitivos, o dedo altera o campo elétrico nesse ponto.
CIE|1|Porque é que o ecrã do telemóvel pode não responder com luvas grossas?|A luva não conduz eletricidade|A luva é pesada|O vidro tem frio|A luz não passa|Há luvas com fios condutores nas pontas dos dedos.
CIE|0|O que significa a sigla LED?|Díodo emissor de luz|Lâmpada de energia dupla|Luz elétrica direta|Led de energia digital|Gasta muito menos energia do que uma lâmpada incandescente.
CIE|0|Que tecnologia permite pagar encostando o cartão ao terminal?|NFC|GPS|HDMI|USB|Funciona só a poucos centímetros de distância.
CIE|0|Que tecnologia sem fios deve o nome a um rei viking?|Bluetooth|Wi-Fi|Infravermelhos|Ethernet|Haroldo "Dente Azul" uniu povos, como a tecnologia une aparelhos.
CIE|0|Quem inventou a World Wide Web?|Tim Berners-Lee|Bill Gates|Steve Jobs|Alan Turing|Propôs a ideia em 1989 e não a patenteou.
CIE|0|Quem é considerada a autora do primeiro programa de computador publicado?|Ada Lovelace|Grace Kelly|Marie Curie|Jane Goodall|Escreveu-o em 1843 para uma máquina que nunca chegou a ser construída.
CIE|0|Quem criou um dos primeiros compiladores de computador?|Grace Hopper|Rosalind Franklin|Lise Meitner|Dorothy Hodgkin|Chegou a contra-almirante da Marinha dos EUA.
CIE|0|O que vigiava uma das primeiras webcams, em Cambridge?|Uma cafeteira|Um aquário|Um relógio|Uma porta|Assim os investigadores não se levantavam para encontrar a cafeteira vazia.
CIE|0|Porque é que o teclado QWERTY tem as letras nesta ordem?|Vem das máquinas de escrever|É a ordem alfabética|Foi sorteada|Segue o código Morse|O desenho é do século XIX e ficou por hábito.
CIE|0|De que mineral se usam cristais para marcar o tempo em muitos relógios?|Quartzo|Mármore|Talco|Gesso|Com uma pequena corrente, o quartzo vibra a um ritmo muito regular.
CIE|0|Que tipo de relógio é usado para definir o segundo com enorme precisão?|Relógio atómico|Relógio de sol|Ampulheta|Relógio de cuco|O segundo é definido pelas vibrações do átomo de césio.
CIE|0|O que faz um airbag encher tão depressa?|Uma reação que liberta gás|Uma bomba de ar manual|O vento da estrada|Um balão já cheio|Enche-se em centésimos de segundo, depois de sensores detetarem o choque.
CIE|1|Quem inventou o cinto de segurança de três pontos dos carros?|Nils Bohlin, na Volvo|Henry Ford|Karl Benz|Ferdinand Porsche|A Volvo abriu a patente para que outras marcas o pudessem usar.
CIE|1|De que é feita a "mina" de um lápis?|Grafite e argila|Chumbo puro|Carvão e cera|Ferro moído|Apesar do nome popular, não há chumbo; a argila define a dureza.
CIE|1|O que inventou László Bíró para não borrar a escrever?|A caneta esferográfica|O corretor|A borracha|O agrafador|Uma bolinha na ponta vai espalhando a tinta.
CIE|1|Quanto do corpo de um adulto é água, aproximadamente?|Mais de metade|Cerca de um décimo|Quase tudo, 95%|Um vigésimo|Ronda os 60%, variando com a idade e a quantidade de gordura.
CIE|0|Que órgão gasta cerca de 20% da energia do corpo em repouso?|O cérebro|O estômago|A pele|A bexiga|E pesa apenas cerca de 2% do corpo.
CIE|0|Qual dos dois pulmões é, em regra, um pouco mais pequeno?|O esquerdo|O direito|São sempre iguais|O de trás|Tem de deixar espaço para o coração.
CIE|0|Quantos lobos tem em regra o pulmão direito?|Três|Um|Cinco|Sete|O esquerdo tem apenas dois.
CIE|1|De que é feita a parte flexível que dá forma à orelha?|Cartilagem|Osso|Músculo|Só gordura|A cartilagem é firme mas flexível.
CIE|0|Que tecido que reveste os ossos nas articulações não tem vasos sanguíneos?|Cartilagem|Músculo|Fígado|Medula|Recebe nutrientes do líquido à volta, e por isso sara devagar.
CIE|1|De que cor é o sangue que corre nas veias?|Vermelho-escuro|Azul vivo|Verde|Transparente|As veias parecem azuladas pela forma como a luz atravessa a pele.
CIE|0|Que nome têm os vasos sanguíneos mais finos?|Capilares|Artérias|Aorta|Veias cavas|Os glóbulos vermelhos passam neles quase em fila indiana.
CIE|0|Qual é a maior artéria do corpo?|Aorta|Carótida|Femoral|Radial|Sai diretamente do coração.
CIE|0|De onde vem o som "tum-tá" do coração?|Das válvulas a fechar|Do sangue a ferver|Dos pulmões|Das costelas|O estetoscópio amplifica esses fechos.
CIE|0|Quem inventou o estetoscópio, em 1816?|René Laennec|Louis Braille|Joseph Lister|Robert Koch|O primeiro era um tubo, para não encostar o ouvido ao peito.
CIE|0|Quem introduziu a cirurgia com antissépticos no século XIX?|Joseph Lister|Gregor Mendel|Isaac Newton|Niels Bohr|Usava ácido carbólico e reduziu muito as infeções.
CIE|0|Que médico defendeu a lavagem das mãos para salvar mães no parto?|Ignaz Semmelweis|Sigmund Freud|James Parkinson|Alois Alzheimer|No seu tempo muitos colegas não o levaram a sério.
CIE|0|Quem identificou a bactéria da tuberculose em 1882?|Robert Koch|Edward Jenner|Marie Curie|Charles Darwin|Recebeu o Nobel em 1905.
CIE|1|Que doença foi eliminada no mundo graças à vacinação?|Varíola|Constipação|Gripe|Cárie|A OMS declarou-a erradicada em 1980.
CIE|0|Que médico criou a primeira vacina segura contra a poliomielite, injetável?|Jonas Salk|Louis Braille|John Snow|Carl Linnaeus|Questionado sobre a patente, comparou-a a patentear o Sol.
CIE|0|Quem descobriu os grupos sanguíneos, por volta de 1900?|Karl Landsteiner|Alexander Fleming|William Harvey|Max Planck|Isso tornou as transfusões muito mais seguras.
CIE|0|Quem descreveu a circulação do sangue no século XVII?|William Harvey|Galileu Galilei|Robert Boyle|Antoine Lavoisier|Mostrou que o coração bombeia o sangue num circuito.
CIE|0|Qual destes exames usa um grande íman em vez de raios X?|Ressonância magnética|TAC|Radiografia|Mamografia|Por isso não se pode entrar na sala com objetos de ferro.
CIE|0|Onde estão os músculos que mais mexem os dedos da mão?|No antebraço|Dentro dos dedos|No ombro|Nas costas|Puxam os dedos através de longos tendões.
CIE|1|Como se chama o que liga um músculo a um osso?|Tendão|Ligamento|Nervo|Cartilagem|Os ligamentos, por outro lado, ligam osso a osso.
CIE|0|Qual é o tendão mais forte e grosso do corpo?|Tendão de Aquiles|Tendão do polegar|Tendão da língua|Tendão do cotovelo|Liga os músculos da barriga da perna ao calcanhar.
CIE|1|Porque sentimos um "choque" ao bater com o cotovelo?|Batemos num nervo|Batemos num músculo|Partimos o osso|Há eletricidade no ar|É o nervo cubital, que passa quase sem proteção.
CIE|1|Porque fica o pé dormente quando nos sentamos em cima dele?|Os nervos ficam apertados|O pé adormece com sono|Os ossos colam-se|A pele arrefece|O formigueiro aparece quando os sinais voltam ao normal.
CIE|0|Como se chama a sensação de formigueiro na pele?|Parestesia|Anestesia|Amnésia|Alergia|É normal e passageira quando um nervo foi comprimido.
CIE|0|Que sentido é captado por uma zona no alto da cavidade nasal?|Olfato|Paladar|Audição|Tato|Os neurónios do olfato renovam-se ao longo da vida.
CIE|0|Que células da retina nos ajudam a ver com pouca luz?|Bastonetes|Cones|Linfócitos|Plaquetas|Por isso à noite quase não distinguimos cores.
CIE|0|Que parte do olho foca, mudando de forma?|O cristalino|A íris|A córnea|A esclera|Com a idade endurece e muitos passam a precisar de óculos de leitura.
CIE|0|Como chega a imagem à retina, antes de o cérebro a interpretar?|De pernas para o ar|Direita|Só a preto e branco|Rodada de lado|O cérebro trata de a interpretar na posição certa.
CIE|1|Quantos pontos tem, no máximo, cada célula do braille tradicional?|Seis|Dois|Doze|Vinte|Combinam-se duas colunas de três pontos.
CIE|0|Em que parte do corpo há mais glândulas sudoríparas por área?|Palmas e solas dos pés|Costas|Barriga|Orelhas|Por isso as mãos suam quando estamos nervosos.
CIE|1|O que é o cerúmen?|Cera dos ouvidos|Muco do nariz|Sal da pele|Areia dos olhos|Protege o canal e sai naturalmente; não se deve empurrar com cotonetes.
CIE|1|O que são as "remelas" que aparecem ao acordar?|Muco e restos dos olhos|Areia da cama|Cera dos ouvidos|Sal do mar|Durante o sono não piscamos, e os resíduos acumulam-se no canto.
CIE|0|Que ruído fazem as tripas quando "roncam"?|Gases e líquidos a mover-se|O estômago a falar|Os ossos a ranger|O coração a bater|O nome científico é borborigmo.
CIE|1|Quantos dentes de leite tem, em regra, uma criança?|20|8|32|50|São substituídos, e juntam-se mais 12 nos definitivos.
CIE|0|Como se chamam os dentes da frente, usados para cortar?|Incisivos|Molares|Caninos|Pré-molares|Temos oito incisivos.
CIE|0|Que parte do dente é o tecido por baixo do esmalte?|Dentina|Polpa|Lúnula|Córnea|É sensível porque tem canais minúsculos ligados aos nervos.
CIE|0|Que substância na pasta ajuda a fortalecer o esmalte?|Flúor|Açúcar|Cafeína|Álcool|Ajuda a repor minerais perdidos por ação dos ácidos.
CIE|1|O que causa as cáries?|Ácidos feitos por bactérias|Vermes nos dentes|Água fria|Falar muito|As bactérias alimentam-se de açúcar e libertam ácidos.
CIE|0|Quantos cabelos é normal perder por dia?|Cerca de 50 a 100|Nenhum|Mais de mil|Exatamente um|Temos à volta de 100 mil cabelos na cabeça.
CIE|0|Qual cresce, em regra, mais depressa: unhas das mãos ou dos pés?|Das mãos|Dos pés|Crescem igual|Nenhuma cresce|Crescem cerca de 3 milímetros por mês.
CIE|1|O que é uma nódoa negra?|Sangue fora dos vasos|Sujidade na pele|Um sinal novo|Um osso partido|Muda de cor à medida que o sangue é decomposto.
CIE|0|Porque é que os antibióticos não curam uma constipação?|É causada por vírus|É causada por fungos|São muito fracos|O nariz não os absorve|Antibióticos só atuam sobre bactérias.
CIE|1|O que são os ácaros do pó de casa?|Bichinhos parentes da aranha|Grãos de areia|Fios de cabelo|Sementes|Alimentam-se de escamas de pele que vamos perdendo.
CIE|0|Que hormona, muitas vezes, se chama "hormona do stress"?|Cortisol|Insulina|Melatonina|Tiroxina|Costuma estar mais alta logo pela manhã.
CIE|0|O que é o "jet lag"?|Desajuste do relógio interno|Enjoo no avião|Falta de oxigénio|Dor de ouvidos|Acontece ao atravessar vários fusos horários depressa.
CIE|0|Como se chama o ritmo do corpo que dura cerca de 24 horas?|Ritmo circadiano|Ritmo cardíaco|Ciclo da água|Ritmo lunar|A luz da manhã ajuda a acertá-lo.
CIE|0|Qual é o nervo mais longo do corpo?|Nervo ciático|Nervo ótico|Nervo auditivo|Nervo facial|Vai do fundo das costas até ao pé.
CIE|0|Qual é a principal parte do cérebro ligada ao pensamento?|Córtex cerebral|Tronco cerebral|Bulbo|Hipófise|É a camada exterior cheia de dobras.
CIE|0|Que pequena glândula na base do cérebro comanda outras glândulas?|Hipófise|Tiroide|Pâncreas|Timo|Tem o tamanho aproximado de uma ervilha.
CIE|0|Quantas Terras, aproximadamente, caberiam em volume dentro do Sol?|Cerca de um milhão|Cerca de cem|Cerca de dez mil|Cerca de mil milhões|São cerca de 1,3 milhões.
CIE|1|De que gás é feito sobretudo o Sol?|Hidrogénio|Oxigénio|Azoto|Dióxido de carbono|No centro, o hidrogénio funde-se em hélio.
CIE|0|Como se chama o processo que faz o Sol brilhar?|Fusão nuclear|Fissão nuclear|Combustão|Eletrólise|Núcleos leves juntam-se e libertam enorme energia.
CIE|0|Que elemento foi descoberto no Sol antes de ser encontrado na Terra?|Hélio|Ouro|Ferro|Cálcio|O nome vem de Helios, o Sol em grego.
CIE|0|Como se chamam as zonas escuras e mais frias à superfície do Sol?|Manchas solares|Crateras|Mares|Buracos negros|Só parecem escuras em comparação com o resto.
CIE|1|Porque há estações do ano?|O eixo da Terra está inclinado|A Terra afasta-se muito|A Lua tapa o Sol|O Sol apaga-se|No hemisfério norte, a Terra até está mais perto do Sol em janeiro.
CIE|0|De quantos em quantos anos há, em regra, um ano bissexto?|Quatro|Dois|Dez|Sete|Há exceções: 1900 não foi bissexto, mas 2000 foi.
CIE|0|Como se chama o ponto da órbita da Terra mais próximo do Sol?|Periélio|Afélio|Zénite|Equinócio|Acontece no início de janeiro.
CIE|0|Como se chama o dia em que o dia e a noite duram quase o mesmo?|Equinócio|Solstício|Eclipse|Periélio|Há dois por ano, em março e setembro.
CIE|1|Qual é o dia com mais horas de luz em Portugal?|Solstício de junho|Natal|Equinócio de março|Dia de Reis|Acontece por volta de 21 de junho.
CIE|0|O que acontece à distância entre a Terra e a Lua ao longo do tempo?|Aumenta alguns cm por ano|Diminui muito|Nunca muda|Dobra a cada século|Mede-se com lasers e espelhos deixados na Lua.
CIE|0|Como se chamam as zonas escuras e lisas que vemos na Lua?|Mares lunares|Oceanos|Florestas|Nuvens|São planícies de lava antiga, sem água.
CIE|1|Como se chama o famoso telescópio espacial lançado em 1990?|Hubble|Galileu|Kepler|Newton|O primeiro espelho tinha um defeito, corrigido por astronautas.
CIE|0|Onde está o telescópio James Webb?|A 1,5 milhões de km da Terra|Na Lua|Em Marte|Numa montanha do Chile|Observa sobretudo em infravermelho.
CIE|1|Quanto tempo demora, cerca, a estação espacial a dar uma volta à Terra?|90 minutos|24 horas|Uma semana|10 segundos|A tripulação vê vários nasceres do Sol por dia.
CIE|0|Porque é que os astronautas costumam ter a cara inchada em órbita?|Os líquidos sobem para a cabeça|Comem mais sal|Falta-lhes pele|O ar é quente|Sem gravidade a puxar para baixo, o sangue redistribui-se.
CIE|0|Quanto dura, aproximadamente, um dia em Marte?|Pouco mais de 24 horas|10 horas|100 horas|Um mês|Chama-se "sol" e dura cerca de 24 h e 39 min.
CIE|1|Qual destes planetas é um gigante gasoso?|Júpiter|Marte|Vénus|Mercúrio|Júpiter não tem uma superfície sólida onde pousar.
CIE|1|Que planeta tem o dia mais curto?|Júpiter|Mercúrio|Vénus|Terra|Dá uma volta sobre si em cerca de 10 horas.
CIE|0|Que planeta demora cerca de 165 anos a dar a volta ao Sol?|Neptuno|Saturno|Júpiter|Marte|Desde a sua descoberta, em 1846, só completou uma volta em 2011.
CIE|0|Quem descobriu Úrano em 1781?|William Herschel|Galileu Galilei|Isaac Newton|Edmond Halley|Foi o primeiro planeta descoberto com um telescópio.
CIE|0|Quem descobriu Plutão, em 1930?|Clyde Tombaugh|Carl Sagan|Edwin Hubble|Johannes Kepler|Uma menina de 11 anos sugeriu o nome.
CIE|0|Que sonda fotografou Plutão de perto em 2015?|New Horizons|Voyager 2|Cassini|Juno|Mostrou uma grande planície gelada em forma de coração.
CIE|0|Qual é o maior objeto da cintura de asteroides?|Ceres|Halley|Titã|Fobos|É classificado como planeta anão.
CIE|0|Como se chama a região distante de cometas que envolveria o Sistema Solar?|Nuvem de Oort|Via Láctea|Cintura de Van Allen|Nebulosa|Nunca foi observada diretamente; é prevista pelas órbitas dos cometas.
CIE|0|Que astrónomo mostrou que há galáxias para além da Via Láctea?|Edwin Hubble|Nicolau Copérnico|Tycho Brahe|Carl Sagan|Também observou que o Universo está em expansão.
CIE|0|Qual é a idade aproximada do Universo?|13,8 mil milhões de anos|4,5 mil milhões|100 mil|1 bilião|A idade é calculada a partir da expansão e da radiação antiga.
CIE|0|Qual é a idade aproximada da Terra?|4,5 mil milhões de anos|65 milhões|13,8 mil milhões|10 mil|Calcula-se com elementos radioativos em rochas e meteoritos.
CIE|0|Como se chama o limite de onde nem a luz escapa num buraco negro?|Horizonte de eventos|Coroa|Atmosfera|Equador|A primeira imagem de um buraco negro foi divulgada em 2019.
CIE|1|Que constelação tem sete estrelas que lembram uma caçarola?|Ursa Maior|Cruzeiro do Sul|Escorpião|Leão|Duas das suas estrelas ajudam a encontrar a Estrela Polar.
CIE|1|Que estrela ajuda a encontrar o norte à noite?|Estrela Polar|Sirius|Betelgeuse|Sol|Fica quase alinhada com o eixo da Terra.
CIE|0|Qual é a estrela mais brilhante do céu noturno?|Sirius|Estrela Polar|Vega|Antares|Fica na constelação do Cão Maior.
CIE|0|O que é, muitas vezes, a "estrela da manhã"?|O planeta Vénus|Um cometa|A Lua|Um satélite|Vénus reflete muita luz graças às suas nuvens densas.
CIE|1|Porque cintilam as estrelas?|A atmosfera agita a sua luz|Acendem e apagam|Estão a rodar|A Lua sopra|Vistas do espaço, não cintilam.
CIE|0|Que nuvens altas e fininhas são feitas de gelo?|Cirros|Cúmulos|Estratos|Nevoeiro|Parecem pinceladas no céu.
CIE|0|Que nuvem grande e alta costuma trazer trovoada?|Cumulonimbo|Cirro|Estrato|Altocúmulo|Pode ultrapassar os 10 km de altura.
CIE|1|O que é o nevoeiro?|Uma nuvem junto ao chão|Fumo de fogueiras|Pó do deserto|Vapor de fábricas apenas|É feito de gotinhas de água suspensas no ar.
CIE|1|O que é o trovão?|O ar a expandir com o raio|Nuvens a chocar|Pedras no céu|O vento a assobiar|O raio aquece o ar de repente e ele expande-se com estrondo.
CIE|0|Como se estima a distância de uma trovoada em quilómetros?|Contar segundos e dividir por 3|Segundos vezes 10|Contar os raios|Medir o vento|O som percorre cerca de um quilómetro em três segundos.
CIE|0|Um raio pode cair duas vezes no mesmo sítio?|Sim, e acontece em prédios altos|Nunca|Só no mar|Só no inverno|O Empire State Building é atingido várias vezes por ano.
CIE|0|O que faz o raio "saltar" da nuvem?|Diferença de cargas acumuladas|Calor das árvores|Gás do solo|Luz do Sol|As cargas separam-se dentro da nuvem pelo choque de gelo e água.
CIE|0|Como se chama a passagem direta de vapor a gelo, como na geada?|Deposição|Fusão|Ebulição|Condensação|A passagem de gás a sólido salta a fase líquida.
CIE|0|Qual é a escala usada para classificar tornados?|Escala de Fujita melhorada|Richter|Mohs|Beaufort|Baseia-se nos estragos deixados pelo vento.
CIE|0|Como se chama um ciclone tropical forte no Pacífico Ocidental?|Tufão|Furacão|Tornado|Monção|É o mesmo fenómeno que o furacão no Atlântico.
CIE|1|Como se chama o centro calmo de um furacão?|Olho|Coração|Núcleo|Umbigo|À volta do olho está a zona de ventos mais violentos.
CIE|0|Para que lado rodam os furacões no hemisfério norte, vistos de cima?|Contra os ponteiros do relógio|No sentido dos ponteiros|Não rodam|Alternam a cada hora|Deve-se ao efeito de Coriolis, ligado à rotação da Terra.
CIE|0|Como se chamam os ventos sazonais que trazem as grandes chuvas à Índia?|Monções|Alísios|Nortada|Mistral|Mudam de direção consoante a estação.
CIE|0|Que fenómeno aquece as águas do Pacífico e mexe com o clima global?|El Niño|Aurora|Marés vivas|Inversão lunar|O nome foi dado por pescadores sul-americanos, por surgir perto do Natal.
CIE|1|Como se chama o vento fresco que vem do mar nas tardes de verão?|Brisa marítima|Siroco|Tornado|Ciclone|A terra aquece mais depressa que o mar, e o ar do mar avança.
CIE|0|Como se chama a corrente quente que ajuda a amenizar o clima da Europa?|Corrente do Golfo|Corrente de Humboldt|Corrente de ar polar|Corrente do Cabo|Traz calor das Caraíbas para o Atlântico Norte.
CIE|1|Que gás ajuda a aquecer o planeta quando há demasiado no ar?|Dióxido de carbono|Hélio|Néon|Azoto|Sem nenhum efeito de estufa, a Terra seria gelada.
CIE|0|Qual é a camada da atmosfera onde acontece quase todo o tempo?|Troposfera|Estratosfera|Mesosfera|Termosfera|É a mais próxima do chão.
CIE|0|Que acontece, em regra, à temperatura ao subir uma montanha?|Desce|Sobe|Fica igual|Duplica|Em média cai cerca de 6 °C por cada mil metros.
CIE|1|Em que direção aparece o arco-íris em relação ao Sol?|No lado oposto ao Sol|Junto ao Sol|Sempre a norte|Só a sul|Para o ver, o Sol tem de estar atrás de ti.
CIE|0|Num arco-íris duplo, como são as cores do arco de fora?|Em ordem invertida|Iguais|Só cinzentas|Todas azuis|A luz reflete duas vezes dentro das gotas.
CIE|0|O que mede um termómetro de Galileu com bolas coloridas?|A temperatura|A pressão|O vento|A chuva|As bolas sobem ou descem com a densidade do líquido.
CIE|0|Quem propôs a escala de temperatura Celsius?|Anders Celsius|Lord Kelvin|Isaac Newton|Alessandro Volta|A escala original era ao contrário: a água fervia a 0.
CIE|0|Que escala de temperatura começa no zero absoluto?|Kelvin|Celsius|Fahrenheit|Richter|Não tem valores negativos.
CIE|0|Quanto de um iceberg fica, em regra, debaixo de água?|Cerca de nove décimos|Metade|Um décimo|Nada|Daí a expressão "a ponta do icebergue".
CIE|1|Onde há mais água doce guardada na Terra?|Nos gelos e glaciares|Nos rios|Nas nuvens|Nas piscinas|Cerca de dois terços da água doce estão em gelo.
CIE|0|Porque é que o mar é salgado?|Sais vindos das rochas|Peixes libertam sal|Chuva salgada|Algas fabricam sal|Os rios levam minerais para o mar há milhões de anos.
CIE|0|Que acontece à fervura da água se lhe juntarmos sal?|Sobe um pouco|Desce muito|Não há fervura|Fica a 50 °C|O efeito é pequeno nas quantidades usadas na cozinha.
CIE|0|Que adoçante foi descoberto quando um químico não lavou as mãos?|Sacarina|Mel|Açúcar mascavado|Xarope de ácer|Constantin Fahlberg notou um sabor doce ao comer pão, em 1879.
CIE|0|O que descobriu John Walker ao raspar um pau com químicos, em 1826?|O fósforo de atrito|O isqueiro|A dinamite|A vela|O químico inglês passou a vendê-los na sua loja.
CIE|1|Quem terá inventado, sem querer, o gelado de pau?|Uma criança|Um rei|Um astronauta|Um pasteleiro francês|Frank Epperson contou que tinha 11 anos e deixou um refresco ao frio com um pau dentro.
CIE|0|Para que foi criada, ao início, a massa de modelar Play-Doh?|Limpar papel de parede|Tapar buracos em barcos|Fazer pão|Isolar fios|Tirava fuligem das paredes antes de se tornar brinquedo.
CIE|0|Que corante roxo William Perkin descobriu ao tentar fazer quinina?|Mauveína|Índigo|Carmim|Açafrão|Tinha 18 anos e iniciou a indústria dos corantes sintéticos.
CIE|0|Que material dos para-brisas nasceu quando um frasco caiu sem se estilhaçar?|Vidro laminado|Plexiglas|Cerâmica|Porcelana|Édouard Bénédictus viu que uma película segurava os cacos.
CIE|0|Que cola muito forte foi descoberta ao tentar fazer miras de plástico?|Supercola (cianoacrilato)|Cola branca|Cola de peixe|Cola de farinha|Colava tudo em que tocava, o que no início foi visto como defeito.
CIE|1|Para que quis Art Fry usar os primeiros Post-it?|Marcador para livros de cânticos|Selo de correio|Penso rápido|Etiqueta de fruta|Art Fry queria um marcador que não caísse no coro.
CIE|0|Que aparelho médico surgiu quando Wilson Greatbatch errou uma peça?|Pacemaker implantável|Termómetro|Aparelho auditivo|Estetoscópio|Usou uma resistência errada e o circuito começou a pulsar como um coração.
CIE|0|Que invenção de Nobel tornou a nitroglicerina mais segura?|Dinamite|Pólvora|Fósforo|Foguete|Parte da sua fortuna financia os prémios Nobel.
CIE|1|Quem é associado à invenção do telefone, patenteado em 1876?|Alexander Graham Bell|Thomas Edison|Nikola Tesla|Samuel Morse|Outros inventores, como Meucci, também trabalharam na ideia.
CIE|1|O que significa a palavra grega que deu origem a "átomo"?|Indivisível|Brilhante|Redondo|Rápido|Hoje sabemos que o átomo se pode dividir.
CIE|0|A palavra "eletricidade" vem do nome grego de quê?|Âmbar|Raio|Fogo|Ferro|Os gregos notaram que o âmbar esfregado atraía palhas.
CIE|1|O que quer dizer a palavra "planeta", em grego?|Errante|Redondo|Gelado|Brilhante|Mudavam de posição em relação às estrelas.
CIE|0|O que significa "cometa" em grego?|Cabeluda|Veloz|Pedra|Faísca|A cauda lembrava uma cabeleira.
CIE|0|A palavra "galáxia" vem do termo grego para quê?|Leite|Roda|Fogo|Estrela|Os gregos falavam de um "círculo leitoso" no céu.
CIE|0|De onde vem a palavra "músculo", em latim?|Ratinho|Corda|Pedra|Peixe|Um músculo a contrair-se lembraria um ratinho sob a pele.
CIE|0|O que significa "vírus" em latim?|Veneno|Semente|Sombra|Mosca|A palavra já existia antes de se conhecer o que são os vírus.
CIE|0|O que quer dizer "fotografia", à letra?|Escrever com luz|Copiar a cara|Guardar tempo|Pintar com água|Junta as palavras gregas para luz e escrita.
CIE|0|De onde vem a palavra "robô"?|Do checo para "trabalho forçado"|Do latim para ferro|De um rei inglês|Do japonês para boneco|Foi usada numa peça de Karel Čapek em 1920.
CIE|0|De onde vem a palavra "quilate", usada em joias?|Sementes usadas como peso|Um rei|Um rio|Uma mina|As sementes de alfarroba serviam para pesar pedras preciosas.
CIE|0|Que ciência estuda o tempo e a atmosfera?|Meteorologia|Metrologia|Mineralogia|Micologia|A metrologia, com nome parecido, é a ciência das medidas.
CIE|0|Que estuda um ictiólogo?|Peixes|Aves|Ossos|Icebergues|Vem da palavra grega para peixe.
CIE|0|Que estuda um ornitólogo?|Aves|Morcegos|Ovelhas|Ouro|Muitas pessoas ajudam os ornitólogos registando aves que veem.
CIE|0|Que cientista criou o sistema de dois nomes para as espécies?|Carlos Lineu|Charles Darwin|Aristóteles|Gregor Mendel|O nosso é Homo sapiens.
CIE|0|Que cientista de cadeira de rodas escreveu "Breve História do Tempo"?|Stephen Hawking|Carl Sagan|Richard Feynman|Niels Bohr|O livro vendeu milhões de exemplares.
CIE|0|Por que trabalho recebeu Einstein o Nobel da Física?|Efeito fotoelétrico|Relatividade geral|Bomba atómica|Buracos negros|O prémio referia a explicação de como a luz arranca eletrões.
CIE|0|Que exame aos vasos do cérebro foi inventado por Egas Moniz?|Angiografia cerebral|Ressonância|Ecografia|Eletrocardiograma|Permite ver os vasos com um líquido opaco aos raios X.
CIE|0|Que cientista inglesa procurava fósseis nas arribas e achou ictiossauros?|Mary Anning|Jane Goodall|Ada Lovelace|Dian Fossey|Na época, as mulheres mal eram reconhecidas pela ciência.
CIE|1|Que cientista é famosa por estudar chimpanzés na Tanzânia?|Jane Goodall|Marie Curie|Ada Lovelace|Mary Anning|Observou que os chimpanzés fabricam ferramentas.
CIE|0|Que primatóloga dedicou a vida aos gorilas-das-montanhas?|Dian Fossey|Jane Goodall|Biruté Galdikas|Rachel Carson|A sua história inspirou o filme "Gorilas na Bruma".
CIE|0|Que autora de "Primavera Silenciosa" alertou contra os pesticidas?|Rachel Carson|Mary Anning|Barbara McClintock|Lise Meitner|O livro de 1962 ajudou a criar o movimento ambiental moderno.
CIE|0|Que cientista descobriu os "genes saltadores" no milho?|Barbara McClintock|Rosalind Franklin|Dorothy Hodgkin|Chien-Shiung Wu|Recebeu o Nobel décadas depois, em 1983.
CIE|0|Que astrónoma descobriu os pulsares quando era estudante?|Jocelyn Bell Burnell|Vera Rubin|Henrietta Leavitt|Caroline Herschel|Ao primeiro sinal chamaram, a brincar, "homenzinhos verdes".
CIE|0|Que sismóloga dinamarquesa descobriu o núcleo interno da Terra?|Inge Lehmann|Marie Tharp|Lise Meitner|Emmy Noether|Analisou como as ondas sísmicas se desviavam.
CIE|0|Quem ajudou a desenhar o primeiro mapa do fundo do Atlântico?|Marie Tharp|Sally Ride|Mary Anning|Jane Goodall|O mapa revelou um vale na dorsal, apoio para a deriva dos continentes.
CIE|0|Quem fez a primeira caminhada espacial, em 1965?|Alexei Leonov|Neil Armstrong|John Glenn|Yuri Gagarin|O fato inchou tanto que quase não conseguia voltar a entrar.
CIE|1|Porque é que o cabelo pode "pôr-se em pé" num escorrega de plástico?|Eletricidade estática|Vento solar|Magia do plástico|Calor do corpo|Cada cabelo fica com a mesma carga e afasta-se dos outros.
CIE|0|Porque é que o gelo colado à língua pode agarrar?|A saliva congela de repente|A língua tem cola|O gelo é ácido|O gelo é magnético|Em metal muito frio o risco é ainda maior; nunca se deve experimentar.
CIE|0|O que faz um fusível quando há corrente a mais?|Derrete e corta a corrente|Acende uma luz|Aumenta a força|Guarda energia|Protege os fios de sobreaquecer.
CIE|0|Que tipo de corrente chega às tomadas de casa?|Alternada|Contínua|Estática|Parada|Na Europa muda de sentido 50 vezes por segundo (50 Hz).
CIE|0|Que dispositivo mantém a temperatura do forno constante?|Termóstato|Barómetro|Dínamo|Fusível|Liga e desliga o aquecimento conforme a temperatura.
CIE|0|Porque é que o termo mantém o café quente?|Parede dupla quase sem ar|Tem uma pilha|É feito de lã|Aquece sozinho|O vácuo entre as paredes dificulta a passagem de calor.
CIE|0|Que cor se obtém ao juntar luz vermelha e luz verde?|Amarelo|Castanho|Azul|Preto|A mistura de luzes soma, ao contrário das tintas.
CIE|0|Porque ouvimos o "mar" numa concha?|Ressoam os sons à nossa volta|Guardou o som do mar|O sangue é o mar|Há água dentro|Um copo vazio faz um efeito parecido.
CIE|0|Porque é que a torradeira tem fios que ficam vermelhos?|Resistem à corrente e aquecem|São pintados|Têm gás dentro|Refletem o pão|São muitas vezes de níquel e crómio, que aguentam bem o calor.
CIE|0|Como aquece a comida numa placa de indução?|Um campo magnético aquece o tacho|Uma chama escondida|Vapor por baixo|Luz ultravioleta|Por isso só funciona com tachos que respondam ao íman.
CIE|0|O que faz o fermento químico, ou pó de fermento, num bolo?|Liberta gás e torna-o fofo|Adoça a massa|Dá a cor|Impede que coza|Reage com a humidade e o calor, sem precisar de seres vivos.
CIE|0|O que acontece aos ovos quando envelhecem, num copo de água?|Começam a pôr-se de pé e a boiar|Ficam mais pesados|Mudam de cor|Dissolvem-se|A bolsa de ar dentro da casca vai aumentando.
CIE|1|De que é feita sobretudo a casca de um ovo?|Carbonato de cálcio|Plástico|Madeira|Queratina|Tem milhares de poros minúsculos por onde passa o ar.
CIE|1|Porque é que o chocolate não se deve dar aos cães?|Tem uma substância tóxica para eles|Fá-los ganhar penas|É demasiado frio|Muda-lhes o pelo|A substância é a teobromina, que os cães eliminam muito devagar.
CIE|0|Qual é a especiaria que vem de botões de flor secos?|Cravinho|Canela|Pimenta|Noz-moscada|O cravinho contém eugenol, com efeito ligeiramente anestésico.
CIE|0|Que parte da planta é o bróculo que comemos?|Flores por abrir|Raízes|Sementes|Folhas secas|Se o deixarmos, abre em pequenas flores amarelas.
CIE|0|De que parte da planta é feito o açúcar de beterraba?|Da raiz|Da flor|Das folhas|Da semente|A beterraba-sacarina dá uma parte importante do açúcar europeu.
CIE|0|Que material das panelas antiaderentes faz a comida não colar?|Teflon (PTFE)|Cobre puro|Vidro|Borracha|O Teflon é escorregadio e quase não reage com nada.
CIE|0|Em que país antigo se inventou o papel, segundo a tradição?|China|Grécia|Egito|Roma|O papiro egípcio é mais antigo, mas fabrica-se de outra forma.
CIE|0|O que significa a sigla "radar"?|Deteção e medição por rádio|Rede aérea de registo|Rádio de alta resolução|Retorno de áudio remoto|Mede o tempo que as ondas de rádio demoram a voltar.
CIE|0|O que significa "laser", em resumo?|Luz amplificada por emissão|Lâmpada de eletrões|Luz azul sem energia|Raio solar artificial|O laser está nos leitores de códigos e nas cirurgias aos olhos.
CIE|0|O que impede as micro-ondas de sair pela porta do forno?|Uma rede metálica com furos|Água no vidro|Plástico preto|Um íman|Os furos são muito menores que o comprimento das ondas.
CIE|0|Qual é o nome da caixa metálica que bloqueia campos elétricos?|Gaiola de Faraday|Caixa de Pandora|Pilha de Volta|Tubo de Tesla|Um avião funciona em parte assim quando é atingido por um raio.
CIE|0|Que físico inglês descobriu a indução eletromagnética?|Michael Faraday|James Joule|Isaac Newton|Robert Hooke|É o princípio dos geradores e transformadores.
CIE|0|Quem descobriu o eletrão em 1897?|J. J. Thomson|Ernest Rutherford|Niels Bohr|James Chadwick|Fê-lo estudando raios em tubos quase sem ar.
CIE|0|Quem descobriu o núcleo do átomo?|Ernest Rutherford|J. J. Thomson|Marie Curie|John Dalton|Algumas partículas disparadas numa folha de ouro voltaram para trás.
ART|0|Em que árvore, ainda enraizada, talhou Ulisses um dos pés da sua cama?|Uma oliveira|Um carvalho|Uma figueira|Um cedro|Penélope usou o segredo da cama para ter a certeza de que era mesmo Ulisses
ART|0|Na mitologia grega, que rei transformava em ouro tudo o que tocava?|Midas|Creso|Minos|Príamo|O desejo virou castigo, porque até a comida se transformava em ouro
ART|1|Quem abriu uma caixa (ou jarro) e deixou sair os males do mundo?|Pandora|Atena|Helena|Medeia|No texto grego mais antigo era um grande jarro, e lá dentro ficou a esperança
ART|1|Que jovem voou tão perto do Sol que a cera das asas derreteu?|Ícaro|Perseu|Faetonte|Orfeu|As asas foram feitas pelo pai, Dédalo, para fugirem de Creta
ART|1|Que monstro, meio homem e meio touro, vivia num labirinto?|O Minotauro|O Centauro|O Ciclope|A Quimera|Teseu usou um fio para encontrar o caminho de volta
ART|1|Que figura da mitologia grega tinha serpentes em vez de cabelo?|Medusa|Circe|Cassandra|Calipso|Quem a olhasse de frente ficava transformado em pedra
ART|1|Que cavalo alado nasceu do sangue de Medusa?|Pégaso|Bucéfalo|Sleipnir|Rocinante|Há uma constelação no céu com o nome dele
ART|0|Que cavalo de Odin tem oito patas?|Sleipnir|Pégaso|Arion|Xanto|Na mitologia nórdica, é filho do deus trapaceiro Loki
ART|0|Como se chama o martelo do deus nórdico Thor?|Mjölnir|Excalibur|Gungnir|Tridente|Segundo o mito, o cabo ficou curto porque Loki atrapalhou o ferreiro
ART|0|Que deus nórdico deu um olho em troca de sabedoria?|Odin|Thor|Loki|Balder|Odin tem dois corvos que lhe trazem notícias do mundo
ART|0|Como se chama a árvore gigante que liga os mundos nórdicos?|Yggdrasil|Valhalla|Bifrost|Midgard|É descrita como um freixo, com um esquilo que corre por ela
ART|0|Como se chama a ponte de arco-íris da mitologia nórdica?|Bifrost|Valhalla|Asgard|Ragnarök|É guardada por Heimdall, que ouve até a erva a crescer
ART|0|Que deus egípcio tinha cabeça de chacal?|Anúbis|Hórus|Rá|Sobek|Anúbis estava ligado ao embalsamamento e aos mortos
ART|0|Que deusa egípcia costumava ter cabeça de gata?|Bastet|Ísis|Nut|Hathor|No Egito antigo os gatos eram muito respeitados e até mumificados
ART|0|Que deus egípcio com cabeça de íbis estava ligado à escrita?|Thot|Seth|Geb|Amon|Os escribas egípcios tinham-no como patrono
ART|0|Segundo o mito, que ave renasce das próprias cinzas?|A fénix|O grifo|A harpia|O roque|Os escritores antigos diziam que só havia uma de cada vez
ART|1|Que criatura tem corpo de leão e cabeça de águia?|O grifo|A esfinge|A quimera|O basilisco|Também costuma ter asas, e aparece em muitos brasões
ART|0|Que criatura fazia enigmas aos viajantes à entrada de Tebas?|A Esfinge|A Hidra|A Sereia|O Cérbero|Édipo acertou: o ser que gatinha, anda em pé e usa bengala é o homem
ART|1|Quantas cabeças tem normalmente o cão Cérbero, guarda do submundo?|Três|Duas|Sete|Nove|Hércules teve de o levar à superfície num dos seus trabalhos
ART|0|Quantos trabalhos teve de cumprir Hércules?|Doze|Sete|Dez|Vinte|Um deles foi limpar estábulos enormes desviando rios
ART|0|Porque se diz "calcanhar de Aquiles"?|Era o seu único ponto fraco|Tropeçou numa batalha|Calçava só uma sandália|Coxeava desde criança|A história do calcanhar é posterior à Ilíada, que nem a conta
ART|1|Que presente de madeira usaram os gregos para entrar em Troia?|Um cavalo|Um navio|Uma torre|Um touro|Daí vem o nome "cavalo de Troia" para certos programas maliciosos
ART|0|Que caçador se apaixonou pelo próprio reflexo na água?|Narciso|Adónis|Acteão|Oríon|A flor narciso herdou o nome desta história
ART|0|Que ninfa foi condenada a repetir as últimas palavras dos outros?|Eco|Dafne|Siringe|Clítia|É daí que vem a palavra que usamos para o som que volta
ART|0|Em que árvore se transformou Dafne para fugir de Apolo?|Um loureiro|Uma oliveira|Um pinheiro|Um salgueiro|Por isso Apolo passou a usar uma coroa de louros
ART|1|Quem era o mensageiro dos deuses gregos, de sandálias aladas?|Hermes|Ares|Hades|Hefesto|Os romanos chamavam-lhe Mercúrio, como o planeta mais rápido
ART|1|Que deus romano dos mares usa um tridente?|Neptuno|Marte|Júpiter|Vulcano|Entre os gregos o seu nome era Posídon
ART|0|Que deus romano de duas faces deu nome a um mês?|Jano|Marte|Saturno|Baco|Janeiro vem do seu nome: uma cara olha para trás e outra para a frente
ART|0|Que mulher tecelã foi transformada em aranha por Atena?|Aracne|Níobe|Penélope|Ariadne|Os aracnídeos devem-lhe o nome
ART|0|O que fazia Sísifo sem nunca conseguir acabar?|Empurrar uma rocha monte acima|Encher um barril furado|Tecer uma manta|Contar os grãos de areia|Sempre que estava quase no cimo, a pedra rolava para baixo
ART|0|Em que monte moravam os principais deuses gregos?|Olimpo|Parnaso|Etna|Sinai|O Olimpo existe mesmo e é a montanha mais alta da Grécia
ART|0|Que irlandês de chapéu verde esconde um pote de ouro no arco-íris?|O leprechaun|O troll|O goblin|O elfo|Diz a tradição que é sapateiro de profissão
ART|0|Que criatura do folclore japonês tem um prato de água na cabeça?|O kappa|O tengu|O oni|O tanuki|Se fizer uma vénia e a água cair, o kappa perde a força
ART|0|Que animal japonês mágico pode ganhar até nove caudas?|A raposa|O gato|O texugo|O macaco|Chama-se kitsune e, quanto mais velho, mais caudas teria
ART|0|Que escritor criou o Zorro num folhetim de 1919?|Johnston McCulley|Alexandre Dumas|Jack London|Zane Grey|Zorro significa raposa em espanhol
ART|1|Que banda desenhada tem um menino de seis anos e o seu tigre de peluche?|Calvin & Hobbes|Peanuts|Mafalda|Garfield|O autor, Bill Watterson, recusou vender brinquedos das personagens
ART|1|Qual é o nome do dono do Snoopy?|Charlie Brown|Linus|Calvin|Jon|Nas tiras, o Snoopy imagina-se um ás da aviação da Primeira Guerra
ART|1|Como se chama o dono do Garfield?|Jon|Tom|Charlie|Ned|O outro animal da casa é o cão Odie
ART|1|Qual é o apelido da dupla de detetives de chapéu de coco em Tintim?|Dupond e Dupont|Lee e Kirby|Smith e Jones|Tico e Teco|Parecem gémeos, mas distinguem-se pela forma do bigode
ART|1|Como se chama o marinheiro resmungão amigo de Tintim?|Capitão Haddock|Capitão Gancho|Capitão Nemo|Capitão Iglo|Os seus insultos inventados ficaram famosos
ART|0|Quem é o bardo da aldeia de Astérix, que ninguém quer ouvir cantar?|Assurancetourix|Panoramix|Abraracourcix|Ordralfabetix|No banquete final costuma aparecer amarrado e amordaçado
ART|1|Como se chama o druida que prepara a poção mágica de Astérix?|Panoramix|Merlim|Ideiafix|Obélix|Só os druidas conhecem a receita, passada de boca a ouvido
ART|1|O que os gauleses de Astérix temem que lhes caia em cima?|O céu|A Lua|As árvores|O mar|Fora esse medo, não têm receio de nada
ART|0|Que irmãos fora-da-lei são os inimigos habituais de Lucky Luke?|Os Dalton|Os Metralha|Os James|Os Younger|Joe é o mais baixo e o mais irritável dos quatro
ART|1|Que vilões mascarados, de números na camisola, tentam roubar o Tio Patinhas?|Os Irmãos Metralha|Os Dalton|Os Vingadores|Os Sinistros|No original chamam-se Beagle Boys
ART|1|Qual é o primo sortudo do Pato Donald?|Gastão|Pardal|Peninha|Patinhas|A sorte dele é tanta que acha dinheiro no chão
ART|1|Qual é o nome do inventor amalucado de Patópolis?|Professor Pardal|Professor Girassol|Dr. Brown|Panoramix|Tem um ajudante pequenino com cabeça de lâmpada
ART|0|Como se chama o professor distraído e surdo das aventuras de Tintim?|Girassol|Pardal|Lidenbrock|Xavier|Inventou um submarino em forma de tubarão
ART|0|Que autor criou o marinheiro Corto Maltese?|Hugo Pratt|Hergé|Moebius|Milo Manara|Pratt nasceu em Itália e viveu em muitos países, como o seu herói
ART|0|Que autor belga criou os Estrumpfes?|Peyo|Franquin|Morris|Uderzo|Os Estrumpfes apareceram primeiro como figurantes noutra série
ART|0|Quem escrevia os argumentos das primeiras aventuras de Astérix?|Goscinny|Uderzo|Hergé|Franquin|Goscinny também escreveu histórias de Lucky Luke
ART|0|Que heroína de banda desenhada foi criada como amazona da Ilha Paraíso?|Mulher-Maravilha|Supergirl|Batgirl|Elektra|O seu criador esteve ligado à invenção do detetor de mentiras
ART|1|Que herói deve os poderes à picada de uma aranha radioativa?|Homem-Aranha|Demolidor|Flash|Wolverine|O lema da história é: grande poder traz grande responsabilidade
ART|1|Como se chama o mordomo do Batman?|Alfred|James|Jarvis|Nestor|Nestor, curiosamente, é o mordomo das aventuras de Tintim
ART|1|Que material enfraquece o Super-Homem?|Kryptonite|Adamantium|Vibranium|Mercúrio|Vem do seu planeta natal, Krypton
ART|1|Que ratinho e gato vivem em perseguições constantes e quase sem falas?|Tom e Jerry|Itchy e Scratchy|Pixie e Dixie|Silvestre e Piu-Piu|As primeiras curtas ganharam vários Óscares
ART|0|Que arquiteto desenhou a pirâmide de vidro do Louvre?|I. M. Pei|Jean Nouvel|Renzo Piano|Norman Foster|Ao início foi muito criticada e hoje é um símbolo do museu
ART|0|Que arquiteto desenhou a Gare do Oriente, em Lisboa?|Santiago Calatrava|Siza Vieira|Tomás Taveira|Renzo Piano|A cobertura faz lembrar um bosque de árvores
ART|0|Que arquiteto desenhou o Pavilhão de Portugal da Expo 98?|Siza Vieira|Carrilho da Graça|Souto de Moura|Manuel Salgado|A pala de betão curva parece uma folha de papel suspensa
ART|0|Que arquiteto desenhou a Ópera de Sydney?|Jørn Utzon|Frank Gehry|Le Corbusier|Alvar Aalto|O autor, dinamarquês, saiu antes de a obra terminar
ART|0|Que arquiteta nascida no Iraque foi a primeira mulher a ganhar o Pritzker?|Zaha Hadid|Lina Bo Bardi|Kazuyo Sejima|Jeanne Gang|As suas obras quase não têm ângulos retos
ART|0|Para que servia o Taj Mahal, na Índia?|Um mausoléu|Um palácio de verão|Um observatório|Uma biblioteca|Foi mandado construir por um imperador em memória da mulher
ART|0|Que cidade de pedra cor-de-rosa da Jordânia foi esculpida na rocha?|Petra|Palmira|Machu Picchu|Jerash|A sua fachada mais famosa aparece num filme de Indiana Jones
ART|0|Em que país ficam as ruínas de Machu Picchu?|Peru|México|Bolívia|Chile|Os incas encaixavam as pedras tão bem que quase não usavam argamassa
ART|0|Como se chama a catedral de Moscovo com cúpulas coloridas em bolbo?|São Basílio|Santa Sofia|São Marcos|São Pedro|Foi mandada construir por Ivan, o Terrível
ART|0|Que cidade tem a Santa Sofia, que já foi igreja, mesquita e museu?|Istambul|Atenas|Cairo|Roma|A sua cúpula gigante tem quase 1500 anos
ART|0|Que anfiteatro romano chegava a ter espetáculos com feras?|O Coliseu|O Panteão|O Partenon|O Fórum|O nome vem de uma estátua colossal que estava ali perto
ART|0|Que templo de Roma tem uma cúpula com um grande buraco no topo?|O Panteão|O Coliseu|O Partenon|A Basílica|O buraco, chamado óculo, deixa entrar chuva, que escoa pelo chão
ART|0|Como se chamam as figuras que jorram água dos telhados das catedrais?|Gárgulas|Cariátides|Grifos|Atlantes|O nome está ligado ao som de gargarejar
ART|0|Como se chamam as estátuas de mulheres que servem de colunas?|Cariátides|Gárgulas|Ninfas|Vestais|As mais famosas estão no Erecteion, na Acrópole de Atenas
ART|0|Que tipo de coluna grega termina em folhas de acanto?|Coríntia|Dórica|Jónica|Toscana|A dórica é a mais simples e a jónica tem duas volutas
ART|0|Que escola alemã juntou arte, design e arquitetura em 1919?|Bauhaus|Secessão|De Stijl|Werkbund|Foi fechada em 1933 sob pressão dos nazis
ART|1|Como se chama a tenda redonda dos nómadas da Mongólia?|Iurta|Iglu|Tipi|Cubata|Desmonta-se e transporta-se em poucas horas
ART|1|Como se chamam as casas construídas sobre estacas na água?|Palafitas|Iurtas|Cabanas|Trullos|Também há cais de estacas coloridas na Carrasqueira, no Sado
ART|1|Em que praia há os famosos "palheiros" às riscas coloridas?|Costa Nova|Comporta|Vilamoura|Moledo|Começaram por ser armazéns de pescadores
ART|0|De que material escuro são muitas casas das aldeias da Serra da Lousã?|Xisto|Granito|Mármore|Adobe|A pedra em lâminas empilha-se bem e aquece ao sol
ART|0|Que palácio de Sintra tem duas chaminés cónicas gigantes?|Palácio Nacional de Sintra|Palácio da Pena|Palácio de Monserrate|Palácio de Seteais|As chaminés pertencem às antigas cozinhas reais
ART|1|Que palácio colorido de Sintra mistura vários estilos no alto da serra?|Palácio da Pena|Palácio de Mafra|Palácio de Queluz|Palácio da Ajuda|Deve-se sobretudo a D. Fernando II, um rei artista
ART|0|Que quinta de Sintra tem um "poço iniciático" com escada em espiral?|Quinta da Regaleira|Quinta das Lágrimas|Quinta da Bacalhôa|Quinta do Lago|O poço nunca serviu para tirar água
ART|0|Que enorme convento tem carrilhões e uma famosa biblioteca com morcegos?|Mafra|Alcobaça|Batalha|Tomar|Os morcegos comem os insetos que atacam os livros
ART|0|Que mosteiro guarda os túmulos de Pedro e Inês?|Alcobaça|Batalha|Jerónimos|Santa Cruz|Os dois túmulos estão no transepto da igreja, um de cada lado
ART|0|Que estilo português mistura cordas, conchas e esferas na pedra?|Manuelino|Barroco|Românico|Rococó|Aparece na janela do Convento de Cristo, em Tomar
ART|0|Que louça portuguesa das Caldas é famosa por couves e andorinhas?|Bordalo Pinheiro|Vista Alegre|Viúva Lamego|Sant'Anna|As andorinhas de cerâmica tornaram-se um símbolo de casa portuguesa
ART|0|Que fábrica de porcelana fica em Ílhavo desde o século XIX?|Vista Alegre|Sacavém|Spal|Viúva Lamego|A fábrica criou um bairro inteiro para os trabalhadores
ART|1|Que dança algarvia é rápida e rodopiada?|Corridinho|Vira|Malhão|Chula|Dança-se aos pares, muitas vezes com acordeão
ART|0|Que pequeno instrumento de fole e botões anima as desgarradas do Minho?|A concertina|O adufe|O cavaquinho|A sanfona|Parece um acordeão, mas é mais pequeno e tem botões em vez de teclas
ART|0|Que pandeiro quadrado é típico da Beira Baixa?|Adufe|Bombo|Caixa|Reco-reco|É tradicionalmente tocado por mulheres
ART|0|Que fadista de Lisboa do século XIX se tornou uma lenda?|Maria Severa|Hermínia Silva|Ercília Costa|Berta Cardoso|Severa morreu muito nova, com 26 anos
ART|0|Em que bairro de Lisboa fica o Museu do Fado?|Alfama|Belém|Chiado|Graça|O museu ocupa uma antiga estação de bombagem de água
ART|0|Que instrumento australiano é um longo tubo de madeira?|Didjeridu|Alpenhorn|Vuvuzela|Shofar|Em muitos casos a madeira é oca porque as térmitas a escavaram
ART|0|Que instrumento de percussão nasceu de bidões de petróleo?|Steelpan|Djembé|Cajón|Marimba|Surgiu em Trindade e Tobago
ART|0|Que caixa de madeira peruana se toca sentado em cima?|Cajón|Bongó|Tabla|Adufe|O flamenco também o adotou
ART|0|De que região é o djembé, tambor em forma de cálice?|África Ocidental|Andes|Balcãs|Polinésia|Toca-se com as mãos nuas
ART|0|Que instrumento japonês de três cordas tem caixa quadrada?|Shamisen|Koto|Biwa|Shakuhachi|Toca-se com uma grande palheta em forma de leque
ART|0|Que instrumento de cordas japonês é uma longa cítara deitada?|Koto|Shamisen|Erhu|Sitar|Normalmente tem treze cordas
ART|0|Que instrumento chinês de duas cordas se toca com arco?|Erhu|Pipa|Guzheng|Koto|O arco fica preso entre as duas cordas
ART|0|Que instrumento russo tem caixa triangular?|Balalaica|Bandurra|Domra|Bouzouki|Tem três cordas
ART|0|Que estilo de música e dança espanhol vem da Andaluzia, com palmas?|Flamenco|Paso doble|Jota|Bolero|Os dançarinos fazem percussão com os sapatos
ART|0|Que dança de Angola é conhecida por ser dançada bem coladinha?|Kizomba|Kuduro|Samba|Funaná|Kizomba quer dizer festa em quimbundo
ART|0|Que música cabo-verdiana animada se toca com ferrinho e gaita?|Funaná|Morna|Semba|Marrabenta|A gaita do funaná é uma concertina
ART|0|Que dança de Moçambique nasceu em Maputo com guitarras?|Marrabenta|Kuduro|Semba|Coladeira|O nome estará ligado a "rebentar" as cordas
ART|0|Que canto com saltos de voz é típico dos Alpes?|Yodel|Scat|Canto gregoriano|Rap|Ajudava a comunicar de montanha para montanha
ART|0|Que canto de improviso com sílabas sem sentido é do jazz?|Scat|Yodel|Beatbox|Falsete|Louis Armstrong e Ella Fitzgerald eram mestres nisso
ART|0|Como se chama o aparelho que marca o compasso com um tique-taque?|Metrónomo|Diapasão|Cronómetro|Sintetizador|Beethoven foi dos primeiros a indicar os tempos com ele
ART|0|Que objeto em forma de garfo serve para afinar?|Diapasão|Metrónomo|Plectro|Capotraste|Foi inventado por um trompetista inglês no século XVIII
ART|0|Qual é a voz feminina mais aguda?|Soprano|Contralto|Mezzo|Barítono|A voz feminina mais grave é o contralto
ART|0|Que instrumento de orquestra costuma dar a nota para afinarem?|Oboé|Violino|Flauta|Trompete|O som do oboé é muito estável e ouve-se bem
ART|1|Em "Onde Vivem os Monstros", como se chama o menino?|Max|Sam|Tom|Ben|O quarto dele transforma-se numa floresta
ART|0|Em que livro se procura um viajante de óculos e camisola às riscas?|Onde Está o Wally?|Anita|Os Cinco|Os Moomins|No original britânico chama-se Wally; nos EUA, Waldo
ART|1|Que coleção belga mostra uma menina e o cão Pantufa?|Anita|Ruca|Uma Aventura|Heidi|No original a menina chama-se Martine
ART|0|Que menina suíça vive nos Alpes com o avô?|Heidi|Pipi|Anita|Pollyanna|Foi criada pela escritora Johanna Spyri
ART|0|Que criaturas brancas e redondinhas são dos livros de Tove Jansson?|Os Moomins|Os Barbapapa|Os Teletubbies|Os Wombles|A autora era finlandesa e escrevia em sueco
ART|0|Que família de bichos coloridos muda de forma quando quer?|Barbapapa|Moomins|Estrumpfes|Marretas|O nome vem do "barbe à papa", algodão doce em francês
ART|0|Que escritor criou "O Feiticeiro de Oz"?|L. Frank Baum|C. S. Lewis|Roald Dahl|J. M. Barrie|Baum escreveu mais de uma dúzia de livros sobre Oz
ART|1|Em "Peter Pan", que animal engoliu um relógio?|Um crocodilo|Uma baleia|Um tubarão|Um hipopótamo|O tiquetaque avisa o Capitão Gancho de que ele se aproxima
ART|1|Em "Alice", que animal está sempre atrasado com um relógio?|O Coelho Branco|A Lebre de Março|O Gato|O Rato|O Gato de Cheshire desaparece e deixa o sorriso
ART|1|No conto de Grimm, o que deixa Hansel pelo caminho na segunda vez?|Migalhas de pão|Pedrinhas|Botões|Sementes|Da primeira vez usou pedrinhas e conseguiu voltar
ART|0|Que anão dos Grimm vê o seu nome ser adivinhado pela rainha?|Rumpelstiltskin|Tom Polegar|Dunga|Gimli|Sem o nome certo, ela teria de lhe entregar o bebé
ART|1|No conto "O Príncipe Sapo" dos Grimm, o que deixa a princesa cair no poço?|Uma bola de ouro|Um anel|Um sapato|Uma coroa|Na versão dos Grimm, o sapo não vira príncipe com um beijo
ART|0|Que escritora portuguesa escreveu "Rosa, Minha Irmã Rosa"?|Alice Vieira|Sophia de Mello Breyner|Isabel Alçada|Luísa Dacosta|Alice Vieira também foi jornalista
ART|0|Quem escreveu "O Romance da Raposa", com a raposa Salta-Pocinhas?|Aquilino Ribeiro|Miguel Torga|Alves Redol|Adolfo Simões Müller|Aquilino escreveu-o como presente para o filho
ART|0|Que livro de Miguel Torga tem contos sobre animais?|Bichos|Os Gatos|Fábulas|A Quinta|Miguel Torga era médico e o nome é um pseudónimo
ART|0|Quem escreveu "O Cavaleiro da Dinamarca"?|Sophia de Mello Breyner|José Gomes Ferreira|Alexandre Herculano|Alice Vieira|O cavaleiro viaja até à Terra Santa e regressa pelo Natal
ART|0|Que escritor grego antigo é famoso pelas fábulas com animais?|Esopo|Homero|Sófocles|Heródoto|La Fontaine recontou muitas delas em verso, séculos depois
ART|0|Que deusa grega da sabedoria tinha uma coruja como símbolo?|Atena|Afrodite|Deméter|Ártemis|Segundo o mito, nasceu já adulta e armada da cabeça de Zeus
ART|1|Que rainha do submundo passa parte do ano na Terra, segundo o mito?|Perséfone|Hera|Héstia|Selene|O mito servia para explicar as estações do ano
ART|1|Que herói grego matou a Medusa olhando-a no reflexo do escudo?|Perseu|Teseu|Jasão|Aquiles|Os deuses deram-lhe também sandálias aladas
ART|0|Que herói partiu no navio Argo em busca do velo de ouro?|Jasão|Ulisses|Perseu|Heitor|Os seus companheiros eram os argonautas
ART|0|Que músico da mitologia desceu ao submundo para recuperar a amada?|Orfeu|Apolo|Pã|Anfião|Perdeu-a porque olhou para trás antes de sair
ART|1|Que deus grego com pernas de bode tocava uma flauta de canas?|Pã|Dioniso|Hermes|Ares|Do seu nome vem a palavra "pânico"
ART|1|Que criaturas, meio mulher meio peixe ou ave, encantavam marinheiros?|As sereias|As ninfas|As fúrias|As musas|Na Grécia antiga, as sereias eram meio aves
ART|1|Que ponte de ferro do Porto tem dois tabuleiros?|Ponte D. Luís I|Ponte D. Maria Pia|Ponte da Arrábida|Ponte do Freixo|O projeto é de Théophile Seyrig, antigo sócio de Gustave Eiffel
ECR|0|Como se chama o bar onde Homer Simpson costuma ir?|Taberna do Moe|Central Perk|MacLaren's|Cheers|Bart faz muitas vezes telefonemas a brincar para lá
ECR|1|Que instrumento toca Lisa Simpson?|Saxofone|Violino|Flauta|Bateria|A abertura mostra-a a sair do ensaio com um solo
ECR|0|Quem criou a série "Os Simpsons"?|Matt Groening|Seth MacFarlane|Mike Judge|Trey Parker|Deu às personagens nomes da sua própria família
ECR|0|Que matéria ensinava o criador do SpongeBob antes de se dedicar à animação?|Biologia marinha|Culinária|Música|Natação|Stephen Hillenburg usou o que sabia do fundo do mar
ECR|1|Que cão cobarde resolve mistérios com um grupo de amigos?|Scooby-Doo|Pluto|Snoopy|Ideiafix|No fim o monstro costuma ser um adulto mascarado
ECR|0|Como se chama a carrinha colorida do grupo do Scooby-Doo?|Máquina do Mistério|Batmóvel|Carro Fantasma|Autocarro Mágico|O grande amigo de Scooby é o Shaggy
ECR|1|Que desenho animado mostra uma família na Idade da Pedra?|Os Flintstones|Os Jetsons|Os Croods|Os Simpsons|Os Jetsons são a versão futurista do mesmo estúdio
ECR|0|Que animal é a Bluey, da série australiana?|Um cão|Um gato|Um coala|Um canguru|Bluey é uma cadela da raça blue heeler
ECR|0|Na série "Ruca", que idade tem o protagonista?|Quatro anos|Sete anos|Nove anos|Dois anos|A série é canadiana e o original chama-se Caillou
ECR|0|Que série portuguesa dos anos 80 tinha canções de Sérgio Godinho?|Os Amigos do Gaspar|Dartacão|Vickie|Tom Sawyer|Era feita com marionetas
ECR|0|Que cão espadachim era o herói dos "Moscãoteiros"?|Dartacão|Rex|Pluto|Snoopy|A série foi feita entre Espanha e o Japão
ECR|0|Que menino viking usava a cabeça e esfregava o nariz para ter ideias?|Vickie|Hiccup|Asterix|Marco|A série vem dos livros do sueco Runer Jonsson
ECR|0|Que menino italiano viaja até à Argentina à procura da mãe?|Marco|Remi|Pedro|Tom|A história vem do livro "Coração", de De Amicis
ECR|1|Que ave veloz faz "bip bip" e foge do Coiote?|Papa-Léguas|Piu-Piu|Pica-Pau|Poupas|O Coiote compra engenhocas à marca ACME
ECR|1|Que coelho pergunta "Que há de novo, velhinho?"|Bugs Bunny|Roger Rabbit|Tambor|Peter Rabbit|Bugs Bunny tem uma estrela no Passeio da Fama
ECR|1|Que personagem gagueja "Por hoje é só, pessoal"?|Porky|Daffy|Elmer|Taz|A frase fecha muitas curtas da Warner
ECR|0|Qual foi a primeira curta estreada com o Mickey e som sincronizado?|Steamboat Willie|Fantasia|Plane Crazy|Silly Symphony|Walt Disney fazia ele próprio a voz do rato
ECR|0|Qual foi a primeira longa-metragem animada da Disney?|Branca de Neve|Pinóquio|Fantasia|Dumbo|Ganhou um Óscar especial com sete estatuetas pequenas
ECR|0|Que filme da Disney junta música clássica a desenhos animados?|Fantasia|Cinderela|Bambi|Alice|O Mickey faz de aprendiz de feiticeiro
ECR|0|Que canção de "O Rei Leão" significa "sem problemas"?|Hakuna Matata|Supercalifragilístico|Bibbidi-Bobbidi|Circle of Life|A expressão é suaíli
ECR|1|Como se chama o camaleão de Rapunzel em "Entrelaçados"?|Pascal|Olaf|Abu|Meeko|O cavalo chama-se Maximus
ECR|1|Que princesa se disfarça de soldado para salvar o pai?|Mulan|Jasmine|Merida|Tiana|A história baseia-se num antigo poema chinês
ECR|0|Qual é o nome do dragão pequeno de Mulan?|Mushu|Toothless|Draco|Smaug|No original, a voz é de Eddie Murphy
ECR|1|Em "Toy Story", como se chama o dinossauro medroso?|Rex|Ham|Slinky|Bullseye|Ham é o porquinho mealheiro
ECR|1|Em "Carros", como se chama o reboque enferrujado amigo do herói?|Mate|Luigi|Doc|Sally|O herói é o Faísca McQueen, número 95
ECR|1|Em "Os Incríveis", que poder tem a mãe?|Estica o corpo|Fica invisível|Voa|Lê pensamentos|A filha Violeta é que fica invisível
ECR|0|Em "Coco", como se chama o cão sem pelo de Miguel?|Dante|Bruno|Max|Pluto|É um xoloitzcuintle, uma raça antiga do México
ECR|0|Em "Encanto", de quem não se fala?|Bruno|Camilo|Antonio|Félix|Mirabel é a única da família sem um dom
ECR|1|Em "Luca", em que criatura se transforma o Luca quando está na água?|Um monstro marinho|Um golfinho|Um tritão|Um polvo|O filme passa-se na costa de Itália
ECR|1|Que animal é a heroína Judy Hopps de "Zootrópolis"?|Uma coelha|Uma raposa|Uma ovelha|Uma lontra|O parceiro Nick Wilde é uma raposa
ECR|1|Em "Força Ralph", em que tipo de jogo vive o Ralph?|Jogo de arcada|Jogo de cartas|Jogo de telemóvel|Jogo de futebol|No seu jogo faz de vilão que parte um prédio
ECR|1|Em "A Idade do Gelo", o que persegue o esquilo Scrat?|Uma bolota|Uma noz|Um osso|Uma cenoura|Scrat mistura traços de esquilo e de rato
ECR|0|Em "Madagáscar", quem lidera os planos em fila militar?|Os pinguins|As girafas|Os lémures|Os macacos|O rei dos lémures é o Julien
ECR|0|Que filme de stop motion mostra galinhas a fugir da quinta?|A Fuga das Galinhas|Wallace e Gromit|Coraline|James e o Pêssego|É do estúdio britânico Aardman
ECR|0|Que cão acompanha o inventor Wallace, amante de queijo?|Gromit|Shaun|Pluto|Bolt|Gromit não tem boca e exprime-se com as sobrancelhas
ECR|0|Que ovelha da Aardman tem uma série quase sem falas?|Shaun|Dolly|Timmy|Gromit|Shaun apareceu primeiro num filme de Wallace e Gromit
ECR|0|Como se chama a técnica de filmar bonecos fotograma a fotograma?|Stop motion|Rotoscopia|Chroma key|Time-lapse|Poucos segundos podem levar um dia de trabalho
ECR|0|Que estúdio japonês tem o Totoro no logótipo?|Studio Ghibli|Toei|Madhouse|Kyoto Animation|Ghibli é uma palavra ligada a um vento quente do deserto
ECR|1|Que gato-robô azul tira objetos de um bolso mágico?|Doraemon|Totoro|Pikachu|Hello Kitty|Perdeu as orelhas porque um robô-rato as roeu
ECR|1|Qual é o nome do menino ninja loiro de fato laranja?|Naruto|Goku|Luffy|Ash|O prato favorito é ramen
ECR|0|Em "Dragon Ball", quantas bolas é preciso juntar?|Sete|Três|Cinco|Doze|Ao juntá-las aparece um dragão que concede desejos
ECR|1|Que herói de "One Piece" estica como borracha?|Luffy|Zoro|Sanji|Naruto|Quer ser o Rei dos Piratas
ECR|1|Em "Pokémon", como se chama o jovem treinador protagonista das primeiras temporadas?|Ash|Brock|Gary|James|No Japão chama-se Satoshi, como o criador dos jogos
ECR|0|Que série juvenil portuguesa de 2003 tinha um colégio e uma banda?|Morangos com Açúcar|Inspetor Max|Uma Aventura|Riscos|Vários cantores e atores portugueses começaram ali
ECR|0|Que animal ajudava a polícia numa série portuguesa da TVI?|Um cão|Um papagaio|Um gato|Um cavalo|A série chamava-se "Inspetor Max"
ECR|0|Que programa de Herman José tinha o "Diácono Remédios"?|Herman Enciclopédia|O Tal Canal|Parabéns|Casino Royal|O Diácono pedia para não haver "necessidade"
ECR|0|Que ator português fez o monólogo "A Guerra de 1908"?|Raul Solnado|Vasco Santana|António Silva|Herman José|O disco vendeu muito nos anos 60
ECR|0|Que filme português de 1933 é considerado o primeiro sonoro feito cá?|A Canção de Lisboa|O Pátio das Cantigas|Aniki-Bóbó|O Leão da Estrela|Vasco Santana faz de estudante de Medicina
ECR|0|Em que filme Vasco Santana diz "Ó Evaristo, tens cá disto?"|O Pátio das Cantigas|A Canção de Lisboa|O Costa do Castelo|A Menina da Rádio|A cena do candeeiro também vem deste filme
ECR|0|Que primeiro longa de Manoel de Oliveira segue crianças no Porto?|Aniki-Bóbó|Douro, Faina Fluvial|Vale Abraão|Francisca|O título vem de uma lengalenga infantil
ECR|0|Que curta portuguesa de 2022 foi a primeira nomeada aos Óscares?|Ice Merchants|História Trágica|A Suspeita|Os Salteadores|O realizador é João Gonzalez
ECR|0|Que sitcom junta seis amigos num café de Nova Iorque?|Friends|Seinfeld|Frasier|Cheers|O café chama-se Central Perk
ECR|0|Que série tem um professor de química que vira criminoso?|Breaking Bad|Dexter|Ozark|Narcos|O protagonista usa o nome "Heisenberg"
ECR|0|Em "A Guerra dos Tronos", que animal é o símbolo dos Stark?|Lobo gigante|Leão|Dragão|Veado|Cada filho Stark recebe uma cria
ECR|0|Em "Stranger Things", como se chama o mundo sombrio paralelo?|Mundo Invertido|Terra do Nunca|Matrix|Zona Fantasma|Eleven é doida por waffles
ECR|0|Que série britânica tem um doutor que viaja numa cabine azul?|Doctor Who|Sherlock|Torchwood|Luther|A nave chama-se TARDIS e é maior por dentro
ECR|0|Que personagem britânica quase não fala e tem um urso chamado Teddy?|Mr. Bean|Benny Hill|Sr. Fawlty|Borat|Rowan Atkinson estudou engenharia eletrotécnica
ECR|0|Que série espanhola tem ladrões com máscaras de Dalí?|A Casa de Papel|Elite|Vis a Vis|As Telefonistas|Os ladrões usam nomes de cidades
ECR|0|Em que série o Sheldon bate três vezes à porta?|A Teoria do Big Bang|Friends|Scrubs|Modern Family|Bate e repete o nome de quem chama
ECR|0|Que série segue a vida no Dunder Mifflin, empresa de papel?|The Office|Suits|Mad Men|Parks and Recreation|A versão original é britânica
ECR|0|Que série de 2021 da Coreia do Sul tem jogos infantis mortais?|Squid Game|Alice in Borderland|Kingdom|Sweet Home|O nome vem de um jogo de crianças coreano
ECR|0|Que série mostra uma menina de tranças pretas da Família Addams?|Wednesday|Sabrina|Matilda|Coraline|O nome vem de uma lengalenga sobre os dias da semana
ECR|0|Que robô baixo de Star Wars é azul e branco e tem a cabeça em cúpula?|R2-D2|C-3PO|BB-8|K-9|Comunica por assobios e apitos
ECR|0|Que carro falante conduzia Michael Knight?|KITT|Herbie|Bumblebee|DeLorean|Herbie é o Carocha com vida própria dos filmes Disney
ECR|0|Como se chama o grande vilão tartaruga dos jogos do Mario?|Bowser|Ganon|Eggman|Wario|No Japão chama-se Kuppa
ECR|1|O que dá ao Mario o poder de crescer?|Um cogumelo|Uma maçã|Uma estrela-do-mar|Um queijo|A flor de fogo deixa-o atirar bolas de fogo
ECR|1|Que raposa de duas caudas é amiga do Sonic?|Tails|Knuckles|Shadow|Crash|Usa as caudas como hélice para voar
ECR|1|O que recolhe o Sonic pelo caminho?|Anéis|Moedas|Estrelas|Bananas|Com anéis, ao ser atingido não perde a vida
ECR|0|Que gorila atira barris no primeiro jogo em que aparece Mario?|Donkey Kong|King Kong|Diddy Kong|Winston|O criador é Shigeru Miyamoto
ECR|1|Que animal é o Crash Bandicoot?|Um marsupial|Um roedor|Um felino|Um réptil|Os bandicoots existem mesmo na Austrália
ECR|0|Como se chamam os inimigos coloridos do Pac-Man?|Fantasmas|Aliens|Monstrinhos|Robôs|Cada um tem um comportamento de perseguição diferente
ECR|0|Que programador russo criou o Tetris?|Alexey Pajitnov|Shigeru Miyamoto|Satoru Iwata|Gunpei Yokoi|O nome junta "tetra" e ténis
ECR|0|Que país é a casa do estúdio que criou os "Angry Birds"?|Finlândia|Suécia|Japão|Canadá|O estúdio chama-se Rovio
ECR|0|Quem é o criador original do Minecraft?|Notch|Gabe Newell|Hideo Kojima|Toby Fox|Notch é o sueco Markus Persson
ECR|1|Em Minecraft, que criatura verde explode ao aproximar-se?|Creeper|Zombie|Enderman|Slime|Nasceu de um erro ao desenhar um porco
ECR|0|Em que consola portátil cinzenta de 1989 se jogava Tetris?|Game Boy|PSP|Game Gear|Lynx|Funcionava com quatro pilhas
ECR|0|Que consola da Nintendo popularizou os comandos de movimento?|Wii|GameCube|Nintendo 64|Switch|O nome soa como "we", nós em inglês
ECR|0|Que empresa criou a PlayStation?|Sony|Sega|Microsoft|Atari|Nasceu de um projeto conjunto falhado com a Nintendo
ECR|0|Que arqueóloga aventureira é a heroína de "Tomb Raider"?|Lara Croft|Samus Aran|Jill Valentine|Chun-Li|O primeiro jogo saiu em 1996
ECR|0|Que caçadora de "Metroid" surpreendeu ao revelar-se mulher?|Samus Aran|Lara Croft|Zelda|Aloy|No primeiro jogo só o final mostrava quem estava no fato
ECR|1|Em Zelda, quem é Zelda?|A princesa|O herói de verde|O vilão|A fada|O herói de verde chama-se Link
ECR|1|Que Pokémon dorme e bloqueia o caminho?|Snorlax|Jigglypuff|Meowth|Psyduck|Para o acordar é preciso uma flauta nos primeiros jogos
ECR|0|Que Pokémon rosa adormece quem o ouve cantar?|Jigglypuff|Clefairy|Mew|Snorlax|Na série, zanga-se e pinta a cara de quem adormece
ECR|0|Que jogo tem um mundo onde se vive com animais vizinhos e se paga casa?|Animal Crossing|The Sims|Stardew Valley|Spyro|O credor é o Tom Nook
ECR|0|Em "The Sims", como se chama a língua falada pelas personagens?|Simlish|Klingon|Dothraki|Na'vi|Alguns cantores regravaram canções nessa língua
ECR|1|Em "Shrek", como se chama a princesa que vira ogre?|Fiona|Elsa|Anna|Aurora|O rei seu pai revela-se depois um sapo
ECR|0|Em "A Pequena Sereia", como se chama a bruxa do mar?|Úrsula|Malévola|Cruella|Gothel|Úrsula tem tentáculos, como um polvo
ECR|0|Que vilã quer um casaco feito com pelo de dálmatas?|Cruella de Vil|Malévola|Úrsula|Medusa|O nome faz um trocadilho com "cruel" e "devil"
ECR|1|Em "A Bela Adormecida", como se chama a fada má da Disney?|Malévola|Sininho|Flora|Gothel|Transforma-se num dragão no fim do filme
ECR|1|Em "Peter Pan" da Disney, como se chama a terra onde não se cresce?|Terra do Nunca|País das Maravilhas|Oz|Nárnia|A irmã mais velha é a Wendy
ECR|0|Que filme da Pixar segue um professor de música apaixonado por jazz?|Soul|Coco|Luca|Elemental|O protagonista chama-se Joe Gardner
ECR|1|Em "Elemental", que dois elementos se apaixonam?|Fogo e água|Terra e ar|Fogo e ar|Água e terra|A heroína Ember é feita de fogo
ECR|0|Qual é o nome do robô branco e fofo de "Big Hero 6"?|Baymax|WALL-E|Eve|Robby|É um robô enfermeiro insuflável
ECR|1|Em "Encanto", que irmã é super forte?|Luisa|Isabela|Dolores|Pepa|Isabela faz crescer flores
ECR|1|Qual é o nome do camaleão que sonha ser herói num filme de 2011?|Rango|Pascal|Leon|Ray|A voz original é de Johnny Depp
ECR|0|Qual é o nome do ratinho mexicano mais rápido do mundo?|Speedy Gonzales|Jerry|Mickey|Fievel|A sua frase é "Arriba, arriba!"
ECR|0|Que menino tem um relógio alienígena que o transforma em heróis?|Ben 10|Jake Long|Danny Phantom|Jimmy|O relógio chama-se Omnitrix
ECR|0|Em "Hora de Aventuras", como se chama o cão elástico?|Jake|Finn|BMO|Marceline|Finn é o rapaz do chapéu branco
ECR|0|Quais são as três amigas criadas com "açúcar, tempero e tudo o que há"?|As Powerpuff Girls|As Winx|As Bratz|As Totally Spies|O ingrediente a mais foi o Elemento X
ECR|0|Que série italiana tem fadas estudantes numa escola mágica?|Winx Club|W.I.T.C.H.|Sailor Moon|Monster High|A protagonista é a Bloom
ECR|0|Que série francesa tem uma heroína de fato vermelho com pintas?|Miraculous: Ladybug|Totally Spies|Winx|Kim Possible|O parceiro é o Gato Noir
ECR|1|Que locomotiva azul tem cara e é amiga de outros comboios?|Thomas|Percy|James|Toby|As histórias começaram em livros do reverendo W. Awdry
ECR|1|Em "Dora, a Exploradora", como se chama o macaco amigo?|Botas|Swiper|Mapa|Diego|Swiper é a raposa que tenta roubar coisas
ECR|0|Que série de super-heróis mascarados tem um gato, uma coruja e uma lagartixa?|PJ Masks|Paw Patrol|Teen Titans|Os Incríveis|Os três transformam-se à noite
ECR|0|Em "Gravity Falls", como se chamam os gémeos protagonistas?|Dipper e Mabel|Phineas e Ferb|Zack e Cody|Fred e George|Há um diário misterioso com um número na capa
ECR|1|Em "Phineas e Ferb", que animal de estimação é um agente secreto?|Um ornitorrinco|Um castor|Uma lontra|Um hamster|Chama-se Perry
ECR|0|Que desenho animado dos anos 80 tem um grito "Pelo poder de Grayskull"?|He-Man|Thundercats|She-Ra|Voltron|O herói é o príncipe Adam
ECR|1|Qual é o prato preferido das Tartarugas Ninja?|Piza|Sushi|Hambúrguer|Panquecas|O mestre delas é um rato chamado Splinter
ECR|0|Que menino desenha com um lápis roxo e cria o seu mundo?|Harold|Calvin|Max|Linus|O livro é de Crockett Johnson
ECR|0|Que jogo de luta tem os personagens Ryu e Chun-Li?|Street Fighter|Tekken|Mortal Kombat|Soulcalibur|O golpe de Ryu é o "Hadouken"
ECR|0|Que jogo da Nintendo tem personagens que pintam o chão com tinta?|Splatoon|Arms|Kirby|Pikmin|Os jogadores são meio crianças, meio lulas
ECR|1|Que personagem cor-de-rosa engole os inimigos e copia os poderes?|Kirby|Jigglypuff|Toad|Yoshi|O nome ficou ligado ao advogado John Kirby
ECR|0|Que jogo tem criaturinhas-planta que ajudam o capitão Olimar?|Pikmin|Lemmings|Splatoon|Rayman|Há Pikmin de várias cores com poderes diferentes
ECR|0|Que herói francês dos videojogos não tem braços nem pernas visíveis?|Rayman|Spyro|Sackboy|Kirby|As mãos e os pés flutuam soltos
ECR|0|Que dragão roxo é herói de uma série de jogos de 1998?|Spyro|Smaug|Crash|Yoshi|Cospe fogo e usa os chifres para atacar
ECR|0|Que jogo põe os jogadores a construir impérios ao longo da História?|Civilization|SimCity|Fifa|Tetris|O criador mais conhecido é Sid Meier
ECR|0|Que jogo de 2017 tem uma ilha onde se salta de um autocarro voador?|Fortnite|Minecraft|Roblox|Overwatch|O autocarro voa pendurado num balão
ECR|0|Que jogo tem tripulantes e um impostor numa nave?|Among Us|Fall Guys|Roblox|Portal|Ficou muito popular em 2020, dois anos depois de sair
ECR|0|Que jogo tem uma arma que abre portais azuis e laranja?|Portal|Half-Life|Halo|Doom|A voz da máquina chama-se GLaDOS
ECR|0|Em que jogo se dão doces a Om Nom cortando cordas?|Cut the Rope|Candy Crush|Fruit Ninja|Snake|Om Nom é um bichinho verde
ECR|0|Em que jogo um sapo atravessa a estrada e o rio?|Frogger|Pong|Snake|Qix|É um clássico de arcada de 1981
ECR|0|Que série mostra um médico rabugento que coxeia e usa bengala?|Dr. House|Grey's Anatomy|Scrubs|ER|A personagem inspira-se em Sherlock Holmes
ECR|0|Que série é sobre uma família que gere uma agência funerária?|Sete Palmos de Terra|Sopranos|Dexter|Weeds|O título original é "Six Feet Under"
ECR|0|Em "Os Sopranos", o que visita o mafioso regularmente?|Uma psiquiatra|Um padre|Uma astróloga|Um mágico|A série passa-se em New Jersey
ECR|0|Em "Lost", onde ficam os sobreviventes do avião?|Numa ilha|No deserto|Na selva do Brasil|No Ártico|O voo era o Oceanic 815
ECR|0|Que detetive de gabardine diz sempre "Só mais uma coisa"?|Columbo|Kojak|Poirot|Magnum|O público sabe quem é o culpado logo no início
ECR|0|Que detetive careca era conhecido por chupar chupa-chupas?|Kojak|Columbo|Monk|Magnum|O ator era Telly Savalas
ECR|0|Que série dos anos 90 tinha nadadores-salvadores de fato vermelho?|Marés Vivas|Verão Azul|Melrose Place|O Barco do Amor|O nome original é "Baywatch"
ECR|0|Que série tem um agente que resolve tudo com um canivete suíço?|MacGyver|Magnum|O Justiceiro|A-Team|O verbo "macgyverar" nasceu daí
ECR|0|Que série juntava soldados em fuga numa carrinha preta com risca vermelha?|The A-Team|Knight Rider|MacGyver|Miami Vice|B.A. tinha medo de andar de avião
ECR|0|Que série americana tinha um alienígena peludo que queria comer gatos?|Alf|Mork|E.T.|Gremlins|Alf vem do planeta Melmac
DES|0|De onde vem o nome "pingue-pongue"?|Do som da bola a bater|De uma cidade chinesa|Do nome do inventor|De uma dança|Chegou a ser uma marca registada de um fabricante inglês.
DES|0|Em que escola inglesa nasceu o squash, a partir de outro jogo de parede?|Harrow|Eton|Rugby|Oxford|O nome vem da bola mole, que se esmaga contra a parede.
DES|1|O netball nasceu como adaptação de que desporto?|Basquetebol|Andebol|Voleibol|Críquete|É muito popular em países como a Austrália e a Nova Zelândia.
DES|1|Em que país foi criado o futsal, nos anos 1930?|Uruguai|Espanha|Itália|Japão|Juan Carlos Ceriani criou-o em Montevideu para jogar em recintos pequenos.
DES|1|O padel nasceu em que país?|México|Espanha|Argentina|Itália|Enrique Corcuera construiu o primeiro campo em sua casa, em Acapulco.
DES|0|Que desporto foi inventado numa ilha dos EUA com uma bola de plástico furada e raquetes?|Pickleball|Padel|Squash|Lacrosse|Nasceu em 1965, em Bainbridge Island, para entreter as crianças nas férias.
DES|0|Que desporto com discos de plástico nasceu do atirar de formas de tartes?|Frisbee|Curling|Malha|Dardos|Os estudantes atiravam as formas vazias da Frisbie Pie Company.
DES|0|Em que cidade se disputou, em 1875, o primeiro jogo organizado de hóquei no gelo em recinto fechado?|Montreal|Moscovo|Boston|Estocolmo|Foi em 1875, no ringue Victoria.
DES|0|Em que região do mundo nasceu o lacrosse, entre povos indígenas?|América do Norte|Austrália|África do Sul|Escandinávia|O nome vem do francês para o taco curvo que se parecia com um báculo.
DES|1|Que desporto se joga com um taco comprido que termina numa rede?|Lacrosse|Polo|Hurling|Críquete|A rede serve para apanhar, transportar e atirar a bola.
DES|1|O "hurling" é um desporto tradicional de que país?|Irlanda|Escócia|Islândia|Gales|Joga-se com um taco chamado hurley e uma bola pequena, a sliotar.
DES|1|O "shinty" é um jogo de tacos tradicional de que país?|Escócia|Noruega|Canadá|Índia|É parente do hurling irlandês.
DES|0|No "sepak takraw", que parte do corpo não se pode usar?|As mãos e os braços|A cabeça|Os pés|O peito|Parece voleibol, mas joga-se sobretudo com os pés.
DES|0|De que era feita tradicionalmente a bola do "sepak takraw"?|Rota entrançada|Couro de búfalo|Borracha maciça|Penas|A rota é uma palmeira trepadora do Sudeste Asiático.
DES|1|O "kabaddi" é um desporto muito popular em que país?|Índia|Japão|Peru|Grécia|O atacante tem tradicionalmente de repetir "kabaddi" sem respirar.
DES|0|Que desporto nacional afegão se joga a cavalo disputando uma carcaça ou peso?|Buzkashi|Polo|Pato|Tent pegging|Os cavaleiros, os chapandaz, treinam durante muitos anos.
DES|0|Qual é o desporto nacional da Argentina, jogado a cavalo com uma bola com pegas?|Pato|Polo|Pelota|Buzkashi|O nome vem de antigamente se usar um pato verdadeiro.
DES|1|O "bökh" é a luta tradicional de que país?|Mongólia|Tibete|Coreia|Cazaquistão|Faz parte do festival Naadam, com tiro com arco e corridas de cavalos.
DES|1|A "glíma" é a luta tradicional de que país?|Islândia|Finlândia|Dinamarca|Holanda|Os lutadores agarram-se por um cinto especial.
DES|0|Em que país a luta "schwingen" é praticada com calções de juta?|Suíça|Áustria|Alemanha|Bélgica|O vencedor de um grande torneio pode receber um touro como prémio.
DES|0|Em que país se luta com o corpo untado em azeite, no torneio de Kirkpinar?|Turquia|Grécia|Irão|Egito|O torneio realiza-se há vários séculos perto de Edirne.
DES|0|Que luta senegalesa é um dos desportos mais populares do país?|Laamb|Sumo|Sambo|Capoeira|Os lutadores fazem rituais e usam amuletos antes do combate.
DES|0|O "sambo" é uma luta e defesa pessoal criada em que país?|União Soviética|China|Brasil|França|O nome é uma abreviatura russa de "autodefesa sem armas".
DES|0|O "savate", que usa pontapés com botas, é um boxe de que país?|França|Bélgica|Espanha|Itália|Diz-se que se aprendia entre marinheiros de Marselha e de Paris.
DES|0|A "kalaripayattu" é uma arte marcial antiga de que país?|Índia|China|Indonésia|Filipinas|Vem do estado de Kerala, no sul do país.
DES|0|O "silat" é uma família de artes marciais de que região do mundo?|Sudeste Asiático|Norte de África|América Central|Ásia Central|Pratica-se sobretudo na Indonésia e na Malásia.
DES|1|O "jogo do pau" é uma arte tradicional de que país?|Portugal|Espanha|França|Grécia|Ensina-se a manejar um varapau, sobretudo no Minho e em Trás-os-Montes.
DES|1|No jogo português da malha, o que se tenta derrubar?|Um pino de madeira|Uma torre de latas|Uma bola|Um chapéu|Cada jogador atira discos de metal ou pedras achatadas.
DES|0|No jogo tradicional português da "laranjinha", o que se atira?|Bolas de madeira|Anéis de corda|Dardos|Moedas|Joga-se num recinto comprido, por vezes em tabernas antigas.
DES|1|No jogo do "pau de sebo", o que têm de fazer os participantes?|Subir um poste escorregadio|Atravessar um rio|Partir um pote|Apanhar um porco|No topo costuma estar um prémio, como um bacalhau.
DES|0|Nos "Highland Games" escoceses, o que se lança no "caber toss"?|Um tronco de árvore|Uma pedra redonda|Um martelo de ferro|Um barril|O objetivo não é a distância: o tronco deve virar e cair direito.
DES|1|Em que país há competições de atirar botas de borracha?|Finlândia|Portugal|Japão|Marrocos|O lançamento de botas tem mesmo campeonatos internacionais.
DES|0|Em Inglaterra, o que perseguem os corredores ladeira abaixo em Cooper's Hill?|Um queijo redondo|Uma roda de carroça|Um ovo gigante|Uma abóbora|O queijo Double Gloucester ganha muita velocidade e o primeiro a descer leva-o.
DES|0|Que desporto consiste em nadar numa vala de um pântano com óculos e tubo de mergulho?|Bog snorkelling|Kitesurf|Rafting|Canyoning|Há um campeonato anual no País de Gales.
DES|0|No "toe wrestling", que parte do corpo se usa para lutar?|Os dedos dos pés|Os polegares|Os cotovelos|Os joelhos|É um campeonato inglês disputado com toda a seriedade.
DES|0|Que desporto basco consiste em levantar pedras pesadas?|Harri-jasotzea|Aizkolaritza|Pelota|Sokatira|Os levantadores apoiam a pedra no ombro.
DES|0|Que desporto tradicional basco é disputado com machados?|Cortar troncos|Lançar facas|Talhar gelo|Partir pedra|Chama-se aizkolaritza e o atleta está de pé sobre o tronco.
DES|0|O "Calcio Storico", um antigo jogo de bola violento, joga-se em que cidade?|Florença|Veneza|Siena|Turim|Disputa-se na praça de Santa Croce, com trajes de época.
DES|0|O "ulama", jogo de bola com as ancas, tem origem em que região?|Mesoamérica|Andes|Pacífico|Cáucaso|Descende do antigo jogo de bola dos maias e astecas.
DES|0|O "kemari", antigo jogo de manter a bola no ar, é de que país?|Japão|Vietname|Mongólia|Tailândia|Os jogadores vestem trajes tradicionais da corte.
DES|1|O "cuju", antigo jogo de chutar bola, surgiu em que país?|China|Índia|Pérsia|Egito|É considerado pela FIFA uma das formas mais antigas de futebol.
DES|0|Que país asiático inventou o "kyudo", o tiro com arco tradicional com arco muito alto?|Japão|China|Coreia|Nepal|O arco japonês é assimétrico: segura-se abaixo do meio.
DES|0|O "yabusame" é tiro com arco feito em que situação?|A cavalo a galope|Dentro de água|Vendado|A partir de uma torre|É uma tradição japonesa ligada a santuários.
DES|1|Qual é o desporto nacional do Butão?|Tiro com arco|Críquete|Hóquei|Luta|Nos torneios, os adversários tentam distrair o arqueiro com cantos.
DES|1|Em que região francesa nasceu a petanca?|Provença|Bretanha|Alsácia|Normandia|O nome vem de "pés juntos": o jogador atira sem correr.
DES|1|O "bocce" é um jogo de bolas de que país?|Itália|Suécia|México|Japão|A sua origem remonta aos jogos da Antiguidade romana.
DES|0|Que jogo nórdico de atirar paus de madeira contra pinos numerados vem da Finlândia?|Mölkky|Kubb|Malha|Boccia|Para ganhar é preciso fazer exatamente 50 pontos.
DES|0|Que jogo de atirar paus contra blocos de madeira é popular na Suécia?|Kubb|Mölkky|Curling|Petanca|No centro fica o "rei", que só se derruba no fim.
DES|0|No críquete, como se chama a zona central onde o lançador e o batedor jogam?|Pitch|Diamante|Green|Área|Tem cerca de 20 metros entre os wickets.
DES|0|Que medida tradicional define o comprimento do pitch de críquete?|22 jardas|10 metros|50 pés|100 palmos|Corresponde a uma antiga medida de agrimensura, a "cadeia".
DES|1|Quantas estacas verticais tem um wicket no críquete?|Três|Duas|Quatro|Cinco|Em cima há duas pequenas peças de madeira chamadas bails.
DES|0|No basebol, como se chama fazer uma volta completa às bases numa só batida?|Home run|Strike|Touchdown|Slam|Acontece sobretudo quando a bola sai do campo.
DES|0|No futebol americano, como se chama marcar levando a bola à zona final?|Touchdown|Ensaio|Home run|Goal|Vale seis pontos.
DES|1|Que desporto usa uma bola em forma de ovo e jogadores com capacete e ombreiras?|Futebol americano|Râguebi|Lacrosse|Hóquei|As proteções são uma das grandes diferenças para o râguebi.
DES|1|Que alcunha tem a bola de futebol americano?|Pigskin|Cowhide|Leather|Sheepskin|Apesar da alcunha "pele de porco", hoje é feita de couro de vaca.
DES|1|No râguebi union, quanto vale um ensaio?|5 pontos|3 pontos|6 pontos|7 pontos|A transformação a seguir vale mais 2.
DES|0|Que jogo de bola é praticado na Austrália num campo oval enorme com quatro postes?|Futebol australiano|Râguebi|Netball|Críquete|Há quatro postes em cada topo do campo.
DES|0|No futebol, como se chama marcar golo diretamente de um pontapé de canto?|Golo olímpico|Golo de ouro|Golo de bandeira|Golo perfeito|O nome surgiu depois de um argentino o marcar ao Uruguai, campeão olímpico, em 1924.
DES|0|No futebol, que jogador célebre deu nome à finta de picar o penálti pelo meio?|Panenka|Cruyff|Zidane|Puskás|Antonín Panenka usou-a na final do Europeu de 1976.
DES|0|No voleibol, como se chama receber a bola com os antebraços unidos?|Manchete|Toque de dedos|Bloco|Smash|É o gesto base da receção.
DES|0|No ténis, como se chama a bola que o jogador devolve antes de tocar no chão?|Vólei|Lob|Slice|Ás|Joga-se muitas vezes junto à rede.
DES|0|No ténis, como se chama a bola alta que passa por cima do adversário?|Lob|Amorti|Vólei|Smash|É útil quando o adversário está colado à rede.
DES|0|No golfe, como se chama fazer um buraco com duas pancadas a menos que o par?|Eagle|Birdie|Bogey|Albatroz|A escala usa nomes de aves.
DES|0|No golfe, o que é um "bogey"?|Uma pancada acima do par|Uma pancada abaixo do par|O buraco de saída|Um taco|O par é o número de pancadas esperado num buraco.
DES|0|No golfe, como se chama a pessoa que leva os tacos do jogador?|Caddie|Marshal|Steward|Árbitro|A palavra vem do francês "cadet".
DES|1|No golfe, em que se apoia a bola na primeira pancada?|Num suporte chamado tee|Numa moeda|Na relva alta|Num copo|O tee levanta a bola do chão só na saída.
DES|0|No bilhar e snooker, que se passa na ponta do taco para não escorregar?|Giz|Sabão|Cera|Pó de talco|O giz azul dá mais aderência à bola branca.
DES|1|No snooker, quantas bolas vermelhas há na mesa no início?|15|10|12|21|Cada uma vale apenas um ponto.
DES|0|Quantas bolas coloridas há no snooker, além das vermelhas e da branca?|6|4|8|10|Vão do amarelo (2) ao preto (7).
DES|0|No bowling, como se chama derrubar os restantes pinos na segunda bola?|Spare|Strike|Turkey|Split|Três strikes seguidos chamam-se "turkey", peru.
DES|0|Qual é a única arma da esgrima em que se pode tocar no corpo todo?|Espada|Florete|Sabre|Adaga|No florete só conta o tronco.
DES|0|No tiro com arco, como se chama o estojo onde se guardam as flechas?|Aljava|Bainha|Coldre|Fardo|Pode usar-se à cintura ou às costas.
DES|0|No remo, que tripulante não rema e apenas dirige o barco?|Timoneiro|Grumete|Vogal|Contramestre|Costuma ser leve para não pesar no barco.
DES|0|No remo, para que lado olham os remadores enquanto o barco avança?|Para trás|Para a frente|Para os lados|Para baixo|Por isso o timoneiro é tão útil.
DES|0|Na vela, como se chama avançar em ziguezague contra o vento?|Bolinar|Amarrar|Fundear|Rebocar|Um barco à vela não pode navegar direto contra o vento.
DES|1|No surf, como se chama o tubo formado pela onda?|Barrel|Swell|Leash|Fin|Surfar dentro dele é um dos momentos mais desejados.
DES|0|No surf, como se chama a correia que liga a prancha ao surfista?|Leash|Quilha|Wax|Rail|Evita que a prancha fuja depois de uma queda.
DES|1|O que põem os surfistas em cima da prancha para não escorregar?|Parafina|Sabão|Areia|Azeite|Também se chama "wax".
DES|0|No mergulho com escafandro, como se chama respirar por uma botija?|Mergulho autónomo|Apneia|Snorkelling|Canyoning|A sigla inglesa SCUBA significa aparelho autónomo.
DES|0|Que desporto consiste em descer rios e cascatas a pé e de corda?|Canyoning|Rafting|Trail|Parkour|Usam-se fato de neoprene e capacete.
DES|1|Na escalada, o que usam os escaladores nas mãos para não escorregar?|Pó de magnésio|Azeite|Farinha|Cera|Seca o suor das mãos.
DES|0|Como se chama a escalada sem corda em blocos baixos, com colchões?|Boulder|Rapel|Via ferrata|Alpinismo|A palavra inglesa significa "pedregulho".
DES|0|Que desporto consiste em vencer obstáculos da cidade, criado em França?|Parkour|Skate|BMX|Trail|David Belle é um dos seus pioneiros.
DES|0|O skate surgiu nos EUA ligado a que outro desporto?|Surf|Esqui|Ciclismo|Patinagem artística|Os surfistas queriam "surfar" no passeio em dias sem ondas.
DES|0|Quem inventou o snowboard moderno juntando dois esquis, para a filha, em 1965?|Sherman Poppen|Tony Hawk|Jake Burton|Shaun White|Chamou-lhe "Snurfer", mistura de snow e surf.
DES|0|De que país veio o esqui moderno, com a região de Telemark?|Noruega|Suíça|Áustria|Canadá|A palavra "ski" vem do antigo nórdico para tábua.
DES|1|O "slalom" vem de que língua?|Norueguês|Francês|Alemão|Russo|Refere-se a uma pista sinuosa numa encosta.
DES|1|No curling, como se chama o alvo circular no gelo?|Casa|Pista|Poço|Ninho|Marca quem tiver a pedra mais perto do centro.
DES|0|No hóquei no gelo, o que faz o árbitro ao punir um jogador?|Manda-o para um banco à parte|Dá cartão azul|Expulsa o clube|Dá um canto|A equipa fica temporariamente com menos um.
DES|0|Que desporto de inverno se disputa em trenós de costas, com os pés à frente?|Luge|Skeleton|Bobsleigh|Biatlo|No luge o atleta vai deitado de costas.
DES|0|No ciclismo, como se chama o ciclista que ajuda o líder da equipa?|Gregário|Sprinter|Trepador|Contrarrelogista|Vai buscar água, protege do vento e até cede a bicicleta.
DES|0|Que camisola usa o melhor trepador na Volta a França?|Branca com bolas vermelhas|Verde|Amarela|Preta|A camisola verde é do melhor nos pontos.
DES|0|Na antiga Volta a Itália, que camisola recebia o último classificado?|Camisola preta|Camisola azul|Camisola castanha|Camisola roxa|A "maglia nera" tornou-se tão cobiçada que alguns perdiam tempo de propósito.
DES|0|Na Volta a França, como se chama o último da classificação geral?|Lanterna vermelha|Camisola preta|Carro vassoura|Vagão|O nome vem da luz no fim dos comboios.
DES|0|Na Fórmula 1, o que significa a bandeira azul?|Deixar passar um piloto mais rápido|Parar na box|Chuva|Fim da corrida|Mostra-se a quem vai ser dobrado.
DES|0|No automobilismo, o que é a "pole position"?|O primeiro lugar da grelha|O último lugar|A zona de abastecimento|A volta final|O termo veio das corridas de cavalos.
DES|0|Nas 500 Milhas de Indianápolis, o que bebe o vencedor?|Leite|Champanhe|Cerveja|Água de coco|A tradição começou nos anos 1930.
DES|0|Que desporto motorizado tem um condutor e um navegador que lê notas?|Rali|MotoGP|Karting|Drag|O copiloto "dita" as curvas pelas notas.
DES|1|Que prova hípica parece um bailado do cavalo?|Ensino|Saltos|Corrida|Polo|Em inglês chama-se dressage.
DES|0|Que prova de atletismo tem um salto para dentro de um poço de água?|3000 m obstáculos|400 m barreiras|Maratona|Triplo salto|Há uma barreira com água a seguir.
DES|0|No atletismo, o que se atira no "lançamento do martelo"?|Bola presa a um cabo|Um martelo de carpinteiro|Uma lança|Um disco|O atleta roda várias vezes antes de o largar.
DES|0|Em que ano as mulheres puderam disputar pela primeira vez a maratona olímpica?|1984|1896|1960|2000|Foi em Los Angeles e Joan Benoit venceu.
DES|0|Em que Jogos competiram mulheres pela primeira vez?|Paris 1900|Atenas 1896|Londres 1908|Berlim 1936|Entraram em provas como ténis e golfe.
DES|0|O que inspirou o árbitro Ken Aston a criar os cartões amarelo e vermelho?|Os semáforos|Um jogo de cartas|Uma bandeira|Um filme|A ideia surgiu depois de confusões no Mundial de 1966.
DES|0|No judo, qual é o significado da palavra "judo"?|Caminho suave|Mão vazia|Força do tigre|Luta no chão|Foi criado por Jigoro Kano em 1882.
DES|0|O que significa "taekwondo"?|Caminho do pé e do punho|Caminho suave|Mão vazia|Dança do dragão|Destaca-se pelos pontapés altos.
DES|0|O que significa "aikido"?|Caminho da harmonia|Arte da espada|Luta livre|Força interior|Foi criado por Morihei Ueshiba.
DES|0|Que marca de roupa desportiva tem o nome de um animal felino?|Puma|Nike|Adidas|Asics|A Puma foi criada por Rudolf Dassler, irmão do fundador da Adidas.
DES|0|Os irmãos fundadores da Adidas e da Puma zangaram-se e viviam em que cidade?|Herzogenaurach|Berlim|Munique|Hamburgo|A cidade chegou a ser chamada a "cidade dos pescoços curvados".
DES|0|De onde vem o nome da marca Nike?|Da deusa grega da vitória|De um atleta|De um rio|De um pássaro|O logótipo lembra uma asa.
DES|1|De que desporto era Jack Nicklaus?|Golfe|Ténis|Boxe|Basebol|Era conhecido como o "Urso Dourado".
DES|0|Qual pugilista ficou famoso por "voar como borboleta, picar como abelha"?|Muhammad Ali|Mike Tyson|Rocky Marciano|Joe Frazier|Ganhou o ouro olímpico em Roma 1960, ainda como Cassius Clay.
DES|0|Quem deu o nome ao salto "Axel" da patinagem artística?|Axel Paulsen|Sonja Henie|Katarina Witt|Ulrich Salchow|É o único salto em que se entra de frente.
DES|0|No ginásio, o que é a "trave" olímpica?|Barra estreita de equilíbrio|Barra de pesos|Corda suspensa|Trampolim|Tem apenas 10 centímetros de largura.
DES|1|Que ginástica usa fita, arco, bola e maças?|Rítmica|Artística|Acrobática|Trampolim|É modalidade olímpica desde 1984.
DES|1|Que desporto é feito a nadar em equipa com música e figuras na água?|Natação artística|Polo aquático|Salto para a água|Rafting|Antes chamava-se natação sincronizada.
DES|1|Que estilo de natação é o mais rápido de todos?|Crol|Bruços|Costas|Mariposa|Na prova "livre" quase todos o escolhem.
DES|1|O estilo mariposa nasceu como variante de que estilo?|Bruços|Crol|Costas|Cão|Só mais tarde passou a estilo separado.
DES|0|Quem idealizou o pentatlo moderno, inspirado nas aptidões de um soldado?|Pierre de Coubertin|James Naismith|Jigoro Kano|William Morgan|Juntava tiro, esgrima, natação, hipismo e corrida.
DES|0|Que atleta foi o primeiro a correr a milha em menos de quatro minutos, em 1954?|Roger Bannister|Jesse Owens|Paavo Nurmi|Emil Zátopek|Era estudante de medicina.
DES|1|Em que país nasceu o antepassado do xadrez, o "chaturanga"?|Índia|Pérsia|China|Grécia|A palavra significa quatro partes do exército.
DES|0|De onde vem a expressão "xeque-mate"?|Do persa: o rei está sem saída|Do latim: fim|Do grego: batalha|Do francês: vitória|"Shah mat" significa, mais ou menos, o rei está indefeso.
DES|1|No jogo do "Mikado", o que se tenta retirar sem mexer os outros?|Pauzinhos|Berlindes|Cartas|Peças de dominó|Cada cor vale pontos diferentes.
DES|0|Que jogo de mesa envolve sementes e buracos, muito jogado em África?|Mancala|Go|Gamão|Ludo|Há centenas de variantes com nomes diferentes.
DES|1|O ludo moderno deriva de um jogo antigo de que país?|Índia|Rússia|China|Peru|O antepassado chama-se pachisi.
DES|0|Qual destes desportos usa um "mallet" (maço) para bater a bola pelos arcos?|Croqué|Críquete|Squash|Netball|O croqué foi modalidade nos Jogos de 1900.
DES|1|No jogo da "macaca", o que se atira para uma casa do desenho no chão?|Uma pedrinha|Um pião|Um lenço|Uma bola|Salta-se ao pé-coxinho sem pisar o risco.
DES|1|No pião, o que se enrola à volta para o fazer girar?|Um cordel|Um elástico|Um arame|Uma fita|É um brinquedo tradicional de muitos povos.
DES|1|No curling, o que fazem os jogadores com as vassouras à frente da pedra?|Esfregam o gelo|Apagam as marcas|Travam a pedra|Marcam pontos|Aquecem um pouco o gelo e a pedra desliza mais longe.
DES|0|No hóquei no gelo, em que estado se põem os discos antes do jogo?|Congelados|Aquecidos|Molhados|Envernizados|Assim saltam menos sobre o gelo.
COM|0|Que queijo francês tem a casca branca e macia e é da Normandia?|Camembert|Roquefort|Comté|Cantal|A casca branca é feita de um bolor comestível.
COM|0|Que queijo holandês tem muitas vezes uma capa de cera vermelha?|Edam|Brie|Feta|Cheddar|Em forma de bola, era fácil de transportar em navios.
COM|0|O queijo "cheddar" deve o nome a uma aldeia de que país?|Inglaterra|Irlanda|Escócia|Estados Unidos|A aldeia tem grutas onde se maturava queijo.
COM|0|Que queijo de ovelha cremoso vem da zona da serra da Arrábida?|Queijo de Azeitão|Queijo da Ilha|Queijo de Nisa|Queijo Rabaçal|Come-se muitas vezes cortando o topo e tirando à colher.
COM|0|Que enchido português é famoso por levar pão e carne de aves?|Alheira|Morcela|Chouriço de sangue|Paio|A de Mirandela é a mais conhecida e costuma comer-se frita ou grelhada.
COM|0|De que é feita a farinheira, além da gordura?|Farinha de trigo|Arroz|Batata|Pão ralado|É um enchido típico do Alentejo e da Beira.
COM|1|Que enchido leva sangue como ingrediente principal?|Morcela|Alheira|Linguiça|Salpicão|Há também versões doces da morcela.
COM|0|Em Trás-os-Montes, com que se serve tradicionalmente o butelo?|Casulas|Arroz doce|Migas de tomate|Puré de maçã|As casulas são vagens de feijão secas.
COM|0|Que prato do Minho junta arroz, sangue e carnes de porco?|Arroz de sarrabulho|Arroz de pato|Arroz de marisco|Arroz de cabidela|Serve-se muitas vezes com rojões.
COM|0|Como se chama o arroz cozinhado com sangue de galinha?|Arroz de cabidela|Arroz malandro|Arroz de tomate|Arroz doce|O vinagre impede o sangue de coalhar.
COM|0|O que significa "arroz malandro"?|Arroz com muito caldo|Arroz frito|Arroz queimado|Arroz sem sal|É o oposto do arroz solto.
COM|1|Que terra do Ribatejo é famosa pela sopa da pedra?|Almeirim|Santarém|Golegã|Coruche|A lenda conta de um frade que a fez "só com uma pedra".
COM|1|A "sopa de cavalo cansado" é pão molhado em quê?|Vinho|Leite|Azeite|Vinagre|Era uma refeição de força para quem trabalhava no campo.
COM|1|A cataplana é um recipiente típico de que região?|Algarve|Minho|Beira Alta|Ribatejo|Parece uma concha de metal que fecha a vapor.
COM|1|O "xerém", papas de milho com marisco, é de que região?|Algarve|Douro|Beiras|Açores|É muito ligado a Olhão.
COM|0|Que doce algarvio é feito de figo, amêndoa e chocolate?|Morgado|Dom Rodrigo|Toucinho do céu|Fartura|Os algarvios aproveitavam os frutos secos da região.
COM|0|Que gordura deu o nome ao doce conventual "toucinho do céu"?|Banha de porco|Azeite|Manteiga|Óleo de coco|Hoje há muitas receitas só com gemas, açúcar e amêndoa.
COM|0|A sericaia é um doce do Alentejo servido com o quê?|Ameixa de Elvas|Figo seco|Marmelada|Doce de abóbora|A ameixa rainha-cláudia é cozida em calda.
COM|1|Que fruta do Fundão é famosa e tem a sua própria festa?|Cereja|Banana|Ananás|Kiwi|A serra da Gardunha é conhecida pelos seus cerejais.
COM|1|De que cidade são as "fatias" doces feitas só com gemas?|Tomar|Braga|Évora|Lagos|Cozem-se em banho-maria numa panela própria.
COM|0|O pão de ló de Ovar tem que característica?|Fica húmido no centro|É salgado|Não leva ovos|É frito|Há quem lhe chame "pão de ló húmido".
COM|0|Que doce de Alcobaça se chama "cornucópias"?|Cones de massa com doce de ovos|Bolas de arroz|Tortas de limão|Biscoitos de vinho|Alcobaça tem forte tradição de doçaria conventual.
COM|0|A "tigelada" é um doce ligado a que zona?|Beira Baixa e Abrantes|Algarve|Minho|Açores|Cozinha-se em tigelas de barro no forno.
COM|0|As cavacas, secas e cobertas de açúcar, são famosas em que cidade?|Caldas da Rainha|Évora|Bragança|Faro|Em Aveiro, na festa de São Gonçalinho, atiram-se cavacas do alto da capela.
COM|1|De que cidade é o famoso pastel folhado de carne em meia-lua?|Chaves|Braga|Guarda|Viseu|Tem indicação geográfica protegida.
COM|1|O "covilhete" é um folhado com carne de que cidade?|Vila Real|Portalegre|Leiria|Beja|Tem massa folhada e recheio de carne.
COM|0|Que bebida madeirense se faz com aguardente de cana, mel e limão?|Poncha|Ginjinha|Licor de amêndoa|Jeropiga|Há também versões com sumo de maracujá ou de tangerina.
COM|0|Que bolo seco dos Açores, muito ligado à Terceira, leva melaço e especiarias?|Bolo D. Amélia|Bolo de mel|Queijada|Cavaca|Foi criado para uma visita real.
COM|0|Que bolo da Madeira pode durar um ano, segundo a tradição?|Bolo de mel|Bolo-rei|Pão de ló|Folar|Tradicionalmente parte-se à mão, sem faca.
COM|0|Que marisco se apanha em rochas batidas pelas ondas e parece uma garra?|Percebes|Lapas|Mexilhões|Ostras|Apanhá-los é perigoso por causa das ondas.
COM|0|Que crustáceo parece um pequeno vulcão e se come nos Açores?|Craca|Santola|Navalheira|Camarão|Vive agarrada a rochas e cascos de barcos.
COM|0|Que prato japonês é carne e legumes cozinhados à mesa em caldo quente?|Shabu-shabu|Tempura|Sashimi|Miso|O nome imita o som de passar a carne no caldo.
COM|0|Que prato japonês é uma espécie de panqueca salgada de couve e outros ingredientes?|Okonomiyaki|Takoyaki|Onigiri|Udon|O nome significa "o que quiser, grelhado".
COM|1|Que petisco de Osaka são bolinhas com pedaços de polvo?|Takoyaki|Gyoza|Sushi|Mochi|São feitas em chapas com cavidades.
COM|0|Que doce japonês é feito de arroz glutinoso batido até ficar elástico?|Mochi|Dorayaki|Manju|Anko|Come-se muito na passagem de ano.
COM|1|Que massa japonesa grossa e branca é feita de trigo?|Udon|Soba|Ramen|Somen|A soba, mais fina, é de trigo-sarraceno.
COM|1|De que farinha é feita a soba japonesa?|Trigo-sarraceno|Arroz|Batata|Milho|É costume comer soba na noite de fim de ano.
COM|0|Que prato coreano é arroz numa tigela com legumes, ovo e pasta picante?|Bibimbap|Kimbap|Ramen|Bulgogi|O nome significa "arroz misturado".
COM|1|O que é o "bulgogi" coreano?|Carne marinada grelhada|Sopa de algas|Bolo de arroz|Pão a vapor|Significa "carne de fogo".
COM|0|Que prato chinês de Pequim é famoso pela pele estaladiça?|Pato lacado|Porco agridoce|Dim sum|Mapo tofu|Come-se enrolado em panquecas finas.
COM|1|O "dim sum" é tradicionalmente acompanhado de quê?|Chá|Vinho|Leite|Sumo|Em cantonês "yum cha" significa beber chá.
COM|0|Que bolo se come no Festival do Meio do Outono na China?|Bolo da lua|Mochi|Bolo de arroz|Panetone|Muitas vezes leva gema de ovo salgada a imitar a lua.
COM|0|Que prato da Indonésia é arroz frito, muitas vezes com um ovo por cima?|Nasi goreng|Pad thai|Pho|Rendang|O nome significa literalmente arroz frito.
COM|1|O "rendang", guisado de carne com coco, é de que país?|Indonésia|Índia|Filipinas|Vietname|A carne coze horas até quase secar.
COM|0|Que prato das Filipinas é carne cozida em vinagre e molho de soja?|Adobo|Rendang|Satay|Laksa|O vinagre ajudava a conservar.
COM|0|Que prato de espetadas com molho de amendoim é popular no Sudeste Asiático?|Satay|Kebab|Yakitori|Souvlaki|É muito popular na Indonésia e na Malásia.
COM|1|Que pão indiano é frito e incha como um balão?|Puri|Naan|Chapati|Paratha|O vapor faz a massa inchar no óleo quente.
COM|0|Que prato indiano é arroz aromático com carne ou legumes em camadas?|Biryani|Samosa|Dal|Korma|O nome vem do persa.
COM|0|O que é o "dal" na cozinha indiana?|Um prato de lentilhas|Um pão|Uma bebida|Um doce|É um alimento base em muitas casas.
COM|1|A manteiga clarificada muito usada na Índia chama-se...|Ghee|Paneer|Lassi|Raita|Aguenta temperaturas mais altas que a manteiga.
COM|1|O que é a "raita" indiana?|Molho de iogurte|Pão frito|Arroz doce|Chá com leite|Ajuda a suavizar o picante.
COM|0|Que prato turco é carne grelhada num espeto vertical que roda?|Döner kebab|Meze|Pide|Börek|O "döner" significa que roda.
COM|0|Como se chamam os pequenos pratos variados do Médio Oriente e Grécia?|Meze|Tapas|Antipasti|Dim sum|Comem-se em grupo com pão.
COM|0|O que é o "tzatziki" grego?|Molho de iogurte e pepino|Sopa de lentilha|Pão achatado|Queijo frito|Leva alho e azeite.
COM|1|Que molho libanês é feito de beringela assada?|Baba ghanoush|Tabule|Harissa|Zaatar|Leva tahini e limão.
COM|1|A "harissa" é uma pasta picante muito ligada a que país?|Tunísia|Japão|Argentina|Suécia|É feita com malaguetas secas e especiarias.
COM|0|O que é o "zaatar" do Médio Oriente?|Mistura de ervas e sésamo|Um queijo|Um peixe|Uma sopa|Muito usado com azeite no pão.
COM|1|Que alimento etíope de grão minúsculo faz a injera?|Teff|Arroz|Trigo|Sorgo|O grão é tão pequeno que é fácil perdê-lo.
COM|0|Que prato peruano é feito de porquinho-da-índia assado?|Cuy|Ceviche|Anticucho|Lomo saltado|É um prato tradicional nos Andes há séculos.
COM|0|Que grão dos Andes parece um cereal mas não é da família do trigo?|Quinoa|Cevada|Centeio|Aveia|Os Incas chamavam-lhe o "grão mãe".
COM|1|Que prato argentino é carne grelhada em convívio?|Asado|Ceviche|Pozole|Empanada|O "asador" é quem cuida da brasa.
COM|1|De que é feito o pão de queijo brasileiro?|Polvilho de mandioca|Farinha de trigo|Arroz|Milho verde|Por isso não tem glúten.
COM|0|O "mole" mexicano é um molho que pode levar um ingrediente inesperado, qual?|Chocolate|Café com leite|Mel de abelha|Queijo azul|Também leva muitas malaguetas e especiarias.
COM|1|Que sopa mexicana leva grãos de milho grandes?|Pozole|Tortilha|Borscht|Ramen|O milho é tratado com cal antes de cozer.
COM|1|Que bebida mexicana de arroz e canela é doce e fresca?|Horchata|Atole|Lassi|Kvass|Em Espanha há outra horchata, feita de um pequeno tubérculo.
COM|1|Que tubérculo dá a horchata de Valência?|Junça|Batata-doce|Mandioca|Inhame|Em espanhol chama-se chufa.
COM|0|Que salada famosa nasceu num restaurante em Tijuana, no México?|Salada César|Salada Waldorf|Salada Niçoise|Salada grega|Caesar Cardini era italiano.
COM|0|A salada Waldorf, com maçã e nozes, deve o nome a quê?|Um hotel de Nova Iorque|Um rei alemão|Um rio|Uma flor|Nasceu no Waldorf-Astoria.
COM|0|Que prato francês de beringela e curgete se fez famoso num filme da Pixar?|Ratatouille|Quiche|Cassoulet|Coq au vin|O nome vem do verbo "misturar".
COM|0|O "cassoulet" francês é um guisado principalmente de quê?|Feijão branco e carnes|Arroz e peixe|Lentilhas|Couve e ovos|Vem do sudoeste de França.
COM|1|O "bouillabaisse" é uma sopa de peixe de que cidade?|Marselha|Paris|Bordéus|Estrasburgo|Começou como a sopa dos pescadores.
COM|0|Que tarte francesa se cozinha "ao contrário" e depois se vira?|Tarte Tatin|Quiche|Mil-folhas|Profiterole|A lenda diz que foi um erro das irmãs Tatin.
COM|0|O doce "éclair" tem um nome que significa o quê em francês?|Relâmpago|Sol|Nuvem|Raio de lua|Talvez por se comer num instante.
COM|1|Que prato escocês tem miúdos de carneiro cozidos num saco?|Haggis|Stew|Pudding|Scone|Come-se na noite de Robert Burns.
COM|0|O "Yorkshire pudding" é, na verdade, o quê?|Uma massa assada salgada|Um bolo de fruta|Um gelado|Uma bebida|Serve-se com o assado de domingo.
COM|0|Que sandes aberta é típica da Dinamarca, sobre pão de centeio?|Smørrebrød|Bruschetta|Pretzel|Focaccia|Comem-se com garfo e faca.
COM|0|O "gravlax" é um salmão curado com quê, típico da Escandinávia?|Sal, açúcar e endro|Vinagre e alho|Fumo de lenha|Mel e canela|O nome significa salmão "enterrado".
COM|0|Que peixe sueco fermentado é famoso pelo cheiro muito forte?|Surströmming|Gravlax|Bacalhau|Lutefisk|A lata costuma abrir-se ao ar livre.
COM|0|O "lutefisk" nórdico é peixe seco demolhado em quê?|Solução alcalina (lixívia)|Vinho|Vinagre|Leite|Fica com textura de gelatina.
COM|1|Que especialidade islandesa é tubarão fermentado?|Hákarl|Surströmming|Lutefisk|Gravlax|A carne fresca deste tubarão é tóxica sem tratamento.
COM|1|Que prato polaco são meias-luas de massa recheadas?|Pierogi|Gnocchi|Pelmeni|Ravioli|Podem ser salgadas ou doces.
COM|1|Os "gnocchi" italianos são muitas vezes feitos de quê?|Batata|Arroz|Grão|Milho|São pequenas almofadas de massa.
COM|1|O "risotto" usa um tipo de arroz que fica cremoso. Qual?|Arbóreo|Basmati|Jasmim|Selvagem|O amido soltado dá a cremosidade.
COM|0|A "bruschetta" é pão torrado, em que alho se esfrega e leva o quê?|Azeite|Manteiga|Nata|Mel|O nome vem de um verbo que significa torrar.
COM|0|O que significa "al dente" na cozinha italiana?|Massa firme ao trincar|Massa muito cozida|Massa fria|Massa sem sal|Literalmente "ao dente".
COM|0|Qual destes NÃO entra na carbonara tradicional romana?|Nata|Ovo|Queijo pecorino|Pimenta|Leva ovo, pecorino, guanciale e pimenta.
COM|1|O "guanciale" é carne curada de que parte do porco?|Bochecha|Lombo|Perna|Barriga|Usa-se na carbonara e na amatriciana.
COM|0|Que bebida italiana em espuma de leite leva o nome de monges de hábito?|Cappuccino|Latte|Espresso|Macchiato|A cor lembra o hábito dos capuchinhos.
COM|0|O que significa "macchiato", como no café?|Manchado|Longo|Frio|Doce|É o café com um pingo de leite.
COM|1|Em Portugal, o que é um "carioca"?|Café mais fraco|Café com leite|Café gelado|Café com natas|Também há o carioca de limão, só com casca.
COM|0|Que licor tradicional se serve em Óbidos em copinhos de chocolate?|Ginjinha|Poncha|Jeropiga|Amarguinha|É feito de ginjas, parentes das cerejas.
COM|0|Que refrigerante português tem sabor a maracujá e é popular na Madeira?|Brisa|Laranjada|Sumol|Frisumo|A Brisa Maracujá é um clássico madeirense.
COM|1|Que bebida fermentada de pão é popular na Rússia?|Kvass|Kefir|Kombucha|Ayran|Tem muito pouco álcool e refresca no verão.
COM|0|A "kombucha" é fermentada a partir de que bebida?|Chá|Leite|Café|Sumo de cenoura|Forma-se uma película chamada "mãe".
COM|1|Que flor dá à infusão uma cor vermelha e sabor ácido?|Hibisco|Camomila|Tília|Jasmim|A água de jamaica mexicana faz-se com ela.
COM|0|Qual destas infusões é feita de flores muito parecidas com malmequeres?|Camomila|Menta|Lúcia-lima|Cidreira|O nome vem do grego para "maçã da terra".
COM|0|Que chá é símbolo de hospitalidade em Marrocos, servido com muito açúcar?|Chá de menta|Chá preto com leite|Matcha|Rooibos|É deitado de alto para criar espuma.
COM|1|A água tónica ficou famosa porque contém o quê?|Quinino|Cafeína|Gengibre|Mentol|Era usada contra a malária.
COM|0|Porque brilha a água tónica sob luz negra?|Por causa do quinino|Pelo açúcar|Pelo gás|Pelo sal|O quinino fluoresce a azul.
COM|0|Quem levou o café para plantar no Brasil, segundo a tradição, escondido?|Francisco de Melo Palheta|Pedro Álvares Cabral|Vasco da Gama|D. João VI|Terá trazido sementes da Guiana Francesa.
COM|0|Que fruta os ingleses levavam nos navios contra o escorbuto?|Lima e limão|Maçã|Banana|Figo|Daí o apelido "limeys" para os marinheiros britânicos.
COM|0|O tomate foi durante muito tempo temido na Europa porque se achava que era...|Venenoso|Mágico|Salgado|Azul|É da família da beladona.
COM|0|Que farmacêutico francês ajudou a popularizar a batata em França no século XVIII?|Parmentier|Napoleão|Luís XIV|Appert|Há pratos com o seu nome, como o hachis Parmentier.
COM|1|De que país é originário o pêssego?|China|Irão|Itália|Espanha|O nome latino "persica" veio de ter passado pela Pérsia.
COM|0|De onde são originárias as laranjas doces que chegaram à Europa?|China|Espanha|Marrocos|Brasil|Os portugueses ajudaram a difundi-las na Europa.
COM|0|Que fruta nasceu nas Caraíbas do cruzamento do pomelo com a laranja?|Toranja|Limão|Tangerina|Kiwi|Foi descrita nos Barbados no século XVIII.
COM|0|Que especiaria é uma vagem em forma de estrela?|Anis-estrelado|Cardamomo|Cravinho|Cominhos|É muito usada na cozinha chinesa.
COM|0|Que especiaria tem vagens verdes e é usada em café no Médio Oriente?|Cardamomo|Canela|Paprika|Açafrão|Também se usa em doces nórdicos.
COM|0|A paprika é feita a partir de quê?|Pimentos secos moídos|Pimenta-preta|Bagas vermelhas|Cascas de tomate|É o símbolo da cozinha húngara.
COM|0|Que condimento é feito de sementes moídas e vinagre, famoso em Dijon?|Mostarda|Maionese|Ketchup|Wasabi|A palavra vem do "mosto" usado antigamente.
COM|0|Que especiaria era tão valiosa que era usada para pagar rendas na Idade Média?|Pimenta|Sal|Mel|Louro|Em inglês, "peppercorn rent" ainda hoje quer dizer uma renda simbólica.
COM|1|Que fruto seco é a base do "pralinê"?|Avelã ou amêndoa|Castanha|Caju|Coco|É açúcar caramelizado com frutos secos.
COM|1|Que noz australiana é muito dura e cremosa?|Macadâmia|Pecã|Caju|Avelã|Foi nomeada em honra de um cientista, John Macadam.
COM|0|Que alimento congelado Clarence Birdseye ajudou a popularizar?|Legumes e peixe ultracongelados|Pizzas|Gelados|Pão|Inspirou-se nos povos do Ártico.
COM|0|Que goma natural se usava nas primeiras pastilhas elásticas modernas?|Chicle|Látex de pinheiro|Resina de carvalho|Mel|O chicle vem de uma árvore da América Central.
COM|0|Qual doce siciliano é um tubo frito recheado com ricota?|Cannoli|Tiramisu|Zabaglione|Biscotti|O nome vem de cana.
COM|1|Que biscoito italiano é cozido duas vezes?|Cantucci|Savoiardi|Amaretti|Panforte|São secos e costumam molhar-se em vinho doce.
COM|0|O que era o "biscoito" levado nas naus portuguesas?|Pão duro cozido duas vezes|Bolacha doce|Bolo de mel|Carne seca|Durava meses sem estragar.
COM|0|Em que festa de Lisboa se comem sardinhas assadas na rua em junho?|Santo António|São Martinho|Natal|Carnaval|Os bairros enchem-se de arraiais.
COM|1|No São Martinho, o que se come tradicionalmente?|Castanhas assadas|Sardinhas|Bolo-rei|Folares|Diz o ditado: no São Martinho prova o vinho.
COM|0|No Natal inglês, que se esconde no pudim para dar sorte?|Uma moeda|Uma fava|Um anel de ouro só|Um botão azul|Quem a encontra terá sorte no novo ano.
COM|1|O que tradicionalmente se escondia no bolo-rei português?|Uma fava e um brinde|Uma moeda de ouro|Um anel de rei|Uma carta|Quem apanhava a fava pagava o próximo bolo.
COM|0|Na "galette des rois" francesa, quem encontra a fève...|É rei por um dia|Paga a conta|Lava a loiça|Come mais um|A tradição liga-se ao Dia de Reis.
COM|1|Como se chamam os pauzinhos japoneses?|Hashi|Sake|Wasabi|Tatami|São um pouco mais curtos e afiados que os chineses.
COM|0|Em que país é considerado rude espetar os pauzinhos em pé no arroz?|Japão|Itália|Brasil|Suécia|Lembra um ritual funerário.
COM|0|No Japão, o que é considerado boa educação ao comer noodles?|Sorver fazendo barulho|Comer em silêncio absoluto|Usar faca|Cortar a massa|Mostra que se está a gostar.
COM|0|Numa mesa formal europeia, onde fica o garfo?|À esquerda do prato|À direita|Em cima|Dentro do copo|A faca fica à direita com o gume virado para o prato.
COM|0|Como se mostra ao empregado que já acabaste a refeição?|Talheres juntos no prato|Talheres cruzados no chão|Guardanapo na cabeça|Copo virado|Juntos e alinhados, muitas vezes às "quatro e vinte".
COM|0|Na Etiópia, o que é o "gursha"?|Dar comida à boca a alguém|Um brinde|Uma sopa|Um pão|É um gesto de carinho e respeito.
COM|0|Em que país se diz que não se deve pôr as mãos abaixo da mesa?|França|Japão|Brasil|Egito|Em França espera-se que se vejam as mãos.
COM|0|Quem inventou a primeira panela de pressão, no século XVII?|Denis Papin|Appert|Pasteur|Edison|Chamava-se "digestor".
COM|0|Em que país se começou a vender pão de forma já fatiado, em 1928?|Estados Unidos|Inglaterra|França|Alemanha|A máquina foi criada por Otto Rohwedder.
COM|0|Que cereal tem pouco glúten e dá um pão escuro e denso?|Centeio|Trigo duro|Arroz|Milho|É tradicional no norte da Europa.
COM|0|De que fruta vinha originalmente o xarope grenadine?|Romã|Morango|Cereja|Framboesa|O nome vem de "grenade", romã em francês.
COM|1|A palavra "iogurte" vem de que língua?|Turco|Grego|Latim|Árabe|A forma original significa coalhar ou engrossar.
COM|0|As cores da pizza Margherita representam o quê?|A bandeira italiana|O Vaticano|As quatro estações|A realeza espanhola|Tomate, mozzarella e manjericão: vermelho, branco e verde.
GEO|1|Em que país há passadeiras pintadas em 3D para travar os carros, em Ísafjörður?|Islândia|Suíça|Japão|Chile|A pintura faz as riscas parecerem blocos a flutuar.
GEO|0|Que país tem uma cidade chamada Hell, onde se tiram fotos junto à placa?|Noruega|Alemanha|Irlanda|Canadá|Em norueguês, o nome não tem nada a ver com o inferno.
GEO|0|Em que país fica a vila com o curto nome de "Å"?|Noruega|Finlândia|Estónia|Hungria|Å é a última letra do alfabeto norueguês.
GEO|1|Em que país fica a ilha de Komodo, casa de lagartos gigantes?|Indonésia|Filipinas|Malásia|Índia|O dragão-de-komodo é o maior lagarto vivo.
GEO|1|Que país tem mais cangurus do que pessoas?|Austrália|África do Sul|Argentina|Índia|Há dezenas de milhões de cangurus no país.
GEO|1|Que país tem cerca de cinco ovelhas por habitante?|Nova Zelândia|Uruguai|Irlanda|Grécia|Já chegou a ter mais de vinte ovelhas por pessoa.
GEO|1|Que território britânico do Atlântico tem muito mais ovelhas do que pessoas?|Ilhas Malvinas|Bermudas|Gibraltar|Ilhas Caimão|A lã é uma das riquezas tradicionais do arquipélago.
GEO|1|Em que país fica a ilha de Jeju, famosa pelas avós mergulhadoras?|Coreia do Sul|Japão|China|Vietname|As haenyeo mergulham sem botijas, algumas já idosas.
GEO|0|Que país tem a fronteira terrestre mais longa com o Brasil?|Bolívia|Argentina|Peru|Colômbia|São mais de 3000 quilómetros de fronteira.
GEO|0|Com que país tem a França a sua fronteira terrestre mais comprida?|Brasil|Espanha|Suíça|Bélgica|A Guiana Francesa confina com o Brasil.
GEO|1|Que país europeu faz fronteira terrestre com Marrocos?|Espanha|Portugal|França|Itália|Ceuta e Melilla são cidades espanholas em África.
GEO|0|Em que país fica Campione d'Italia, uma vila italiana rodeada por ele?|Suíça|Áustria|Eslovénia|França|A vila fica à beira do lago de Lugano.
GEO|1|Que dois países partilham o enclave de Musandam no Estreito de Ormuz?|Omã e Emirados|Irão e Iraque|Qatar e Barém|Iémen e Arábia|Musandam pertence a Omã mas está separado do resto do país.
GEO|0|Que país africano tem uma estreita "faixa de Caprivi"?|Namíbia|Angola|Zâmbia|Botsuana|O nome vem de um chanceler alemão do século XIX.
GEO|0|Que país tem o corredor de Wakhan, uma língua de terra até à China?|Afeganistão|Paquistão|Tajiquistão|Nepal|Foi desenhado para separar os impérios russo e britânico.
GEO|0|Que país europeu tem um pequeno troço de costa em Neum, que corta a Croácia?|Bósnia e Herzegovina|Sérvia|Montenegro|Eslovénia|A costa da Bósnia tem apenas cerca de 20 quilómetros.
GEO|0|Qual é o país com mar que tem a costa mais curta?|Mónaco|Bélgica|Eslovénia|Jordânia|A costa do Mónaco tem poucos quilómetros.
GEO|1|Que país vende selos e tem a Guarda Suíça a protegê-lo?|Vaticano|Mónaco|Malta|Andorra|Os guardas têm de ser cidadãos suíços.
GEO|0|Que país não tem aeroporto e usa o da Suíça ou o da Áustria?|Listenstaine|Luxemburgo|Malta|Chipre|É um dos países mais pequenos da Europa.
GEO|0|Que país europeu tem dois chefes de Estado, um deles o presidente francês?|Andorra|Mónaco|Luxemburgo|São Marinho|O outro é o bispo de Urgel, em Espanha.
GEO|0|Que país diz ser a república mais antiga do mundo?|São Marinho|Suíça|Islândia|Grécia|A tradição situa a sua fundação no ano 301.
GEO|0|Em que capital europeia se pode nadar no porto, em piscinas públicas?|Copenhaga|Londres|Atenas|Dublim|A água do porto foi limpa ao longo de décadas.
GEO|1|Que capital europeia é famosa pelos pastéis de Belém?|Lisboa|Madrid|Paris|Roma|Belém é um bairro junto ao Tejo.
GEO|0|Que capital tem banhos termais sob cúpulas turcas junto ao Danúbio?|Budapeste|Viena|Belgrado|Bratislava|A cidade tem mais de cem nascentes termais.
GEO|0|Qual é a capital europeia mais a norte?|Reiquiavique|Oslo|Helsínquia|Estocolmo|Fica pouco abaixo do Círculo Polar Ártico.
GEO|0|Qual é a capital mais a sul do mundo?|Wellington|Camberra|Buenos Aires|Montevideu|É também conhecida por ser muito ventosa.
GEO|0|Que capital africana foi fundada como colónia para antigos escravos libertos?|Freetown|Dacar|Acra|Lomé|O nome significa "cidade livre".
GEO|0|Que capital tem o mais alto aeroporto internacional perto, em El Alto?|La Paz|Quito|Bogotá|Cusco|O aeroporto fica acima dos 4000 metros.
GEO|0|Que capital sul-americana fica quase em cima do equador?|Quito|Lima|Caracas|Santiago|Está a cerca de 2800 metros de altitude.
GEO|1|Qual é a capital da Austrália que muita gente confunde com Sydney?|Camberra|Melbourne|Perth|Brisbane|Foi escolhida para evitar a rivalidade entre as duas maiores.
GEO|1|Em que país fica a cidade de Barcelona?|Espanha|Itália|França|México|Barcelona é a capital da Catalunha.
GEO|1|Em que país fica a cidade de Munique?|Alemanha|Áustria|Suíça|Bélgica|É famosa pela festa da cerveja, a Oktoberfest.
GEO|1|Qual destes países fica numa ilha?|Islândia|Áustria|Hungria|Polónia|A Islândia fica sobre uma dorsal no Atlântico.
GEO|0|Em que país se pode mergulhar entre duas placas tectónicas, em Silfra?|Islândia|Itália|Japão|Chile|A água é glaciar e extremamente límpida.
GEO|0|Que país cresce alguns centímetros por ano por causa das placas?|Islândia|Portugal|Egito|Brasil|As placas europeia e americana afastam-se ali.
GEO|0|Que ilha nasceu de uma erupção no mar ao largo da Islândia em 1963?|Surtsey|Jan Mayen|Heimaey|Grimsey|Só cientistas a podem visitar.
GEO|0|Que vulcão do México nasceu num campo de milho em 1943?|Paricutín|Colima|Popocatépetl|Orizaba|Um agricultor viu o chão abrir-se.
GEO|1|Que montanha com neve é o símbolo do Japão?|Fuji|Etna|Olimpo|Kilimanjaro|É um vulcão e também um local sagrado.
GEO|1|Que montanha grega era a morada dos deuses?|Olimpo|Parnaso|Atos|Ida|É o ponto mais alto da Grécia.
GEO|0|Que monte suíço inspirou a forma do chocolate Toblerone?|Cervino|Jungfrau|Eiger|Pilatus|Também é chamado Matterhorn.
GEO|0|Qual é a segunda montanha mais alta do mundo?|K2|Kangchenjunga|Lhotse|Annapurna|É considerada mais difícil de escalar do que o Evereste.
GEO|0|Que montanha sagrada do Tibete não é escalada por respeito?|Kailash|Makalu|Cho Oyu|Manaslu|É sagrada para hindus, budistas e outras religiões.
GEO|0|Em que país fica a "Montanha Arco-Íris", Vinicunca?|Peru|Argentina|Equador|Colômbia|As cores vêm de diferentes minerais.
GEO|0|Que país tem os rochedos listados de Zhangye Danxia?|China|Mongólia|Índia|Irão|As camadas coloridas formaram-se ao longo de milhões de anos.
GEO|0|Em que país fica a "Floresta de Pedra" de Tsingy de Bemaraha?|Madagáscar|Quénia|Moçambique|Tanzânia|As agulhas de calcário são muito afiadas.
GEO|0|Que país tem a enorme pedra equilibrada Krishna's Butter Ball?|Índia|Sri Lanka|Nepal|Myanmar|A rocha parece prestes a rolar, mas não se mexe.
GEO|0|Em que país fica o poço gigante de Sima Humboldt, no topo de um tepui?|Venezuela|Brasil|Guiana|Colômbia|No fundo há florestas isoladas.
GEO|1|Que animal africano vemos em liberdade no Serengeti?|Leão|Tigre|Urso-polar|Canguru|O Serengeti fica sobretudo na Tanzânia.
GEO|1|Em que país vive o tigre-de-bengala?|Índia|Quénia|Brasil|Austrália|É o animal nacional indiano.
GEO|0|Em que país vivem os orangotangos, além da Malásia?|Indonésia|Tailândia|Índia|Filipinas|O nome significa "pessoa da floresta".
GEO|0|Em que ilha vive o maior número de proboscis, macacos de grande nariz?|Bornéu|Samatra|Java|Timor|A ilha é dividida por três países.
GEO|0|Que ilha é partilhada pela Indonésia, Malásia e Brunei?|Bornéu|Samatra|Celebes|Nova Guiné|É a terceira maior ilha do mundo.
GEO|0|Qual é a segunda maior ilha do mundo?|Nova Guiné|Bornéu|Madagáscar|Baffin|É partilhada pela Indonésia e Papua-Nova Guiné.
GEO|0|Que ilha é dividida entre a Indonésia e um país lusófono?|Timor|Flores|Bali|Lombok|O enclave de Oecusse pertence a Timor-Leste.
GEO|0|Qual é a ilha habitada mais populosa do mundo?|Java|Honshu|Grã-Bretanha|Manhattan|Vivem lá mais de 140 milhões de pessoas.
GEO|0|Que país tem uma ilha partilhada com a Irlanda?|Reino Unido|França|Dinamarca|Islândia|A Irlanda do Norte ocupa o nordeste da ilha.
GEO|1|Em que país fica a ilha de Bali?|Indonésia|Tailândia|Malásia|Filipinas|Em Bali predomina o hinduísmo.
GEO|1|Em que país fica a ilha de Creta?|Grécia|Turquia|Itália|Chipre|É a maior ilha grega.
GEO|1|A que país pertencem as ilhas Canárias?|Espanha|Portugal|Marrocos|França|Ficam ao largo da costa africana.
GEO|1|A que país pertence a Córsega?|França|Itália|Espanha|Grécia|Napoleão nasceu lá.
GEO|1|A que país pertence a Gronelândia?|Dinamarca|Noruega|Canadá|Islândia|Tem governo autónomo.
GEO|0|Que país europeu tem território na América do Sul?|França|Espanha|Itália|Bélgica|A Guiana Francesa usa o euro.
GEO|0|De onde são lançados muitos foguetes europeus?|Guiana Francesa|Canárias|Açores|Córsega|Perto do equador, a rotação da Terra dá um empurrão.
GEO|1|Em que país fica a sede da maior parte das pirâmides famosas de Gizé?|Egito|Sudão|Líbia|Jordânia|Gizé fica às portas do Cairo.
GEO|1|Que cidade tem a Torre Eiffel?|Paris|Londres|Roma|Berlim|No verão a torre cresce alguns centímetros com o calor.
GEO|1|Que cidade tem a estátua da Liberdade à entrada do porto?|Nova Iorque|Boston|Chicago|Miami|A tocha é um símbolo de luz e liberdade.
GEO|1|Que cidade tem a famosa estátua do Merlion, meio leão meio peixe?|Singapura|Banguecoque|Manila|Hong Kong|É um símbolo da cidade-estado.
GEO|0|Que cidade dinamarquesa acolhe o primeiro parque Legoland?|Billund|Aarhus|Odense|Aalborg|Billund é também a terra natal da LEGO.
GEO|0|Que cidade dinamarquesa é a terra de Hans Christian Andersen?|Odense|Billund|Roskilde|Esbjerg|Há um museu dedicado ao escritor.
GEO|0|Em que cidade inglesa nasceu Shakespeare?|Stratford-upon-Avon|Oxford|Cambridge|Canterbury|Ainda se visita a casa onde terá nascido.
GEO|1|Que cidade inglesa é a terra dos Beatles?|Liverpool|Manchester|Leeds|Bristol|O aeroporto tem o nome de John Lennon.
GEO|0|Que cidade escocesa tem um castelo sobre um antigo vulcão?|Edimburgo|Glasgow|Inverness|Aberdeen|Dispara-se um canhão às 13 horas quase todos os dias.
GEO|0|Em que cidade dos EUA os peixes são atirados pelo ar no mercado Pike Place?|Seattle|Boston|São Francisco|Portland|Os vendedores transformaram o gesto num espetáculo.
GEO|0|Que cidade americana fica na "Parede da Pastilha Elástica"?|Seattle|Denver|Austin|Detroit|Milhares de pastilhas cobrem um beco junto ao mercado.
GEO|1|Que cidade dos EUA é famosa pelo jazz e pelo Mardi Gras?|Nova Orleães|Memphis|Atlanta|Houston|É considerada o berço do jazz.
GEO|0|Em que cidade dos EUA fica o Walk of Fame com estrelas no chão?|Los Angeles|Las Vegas|Nova Iorque|Orlando|Há milhares de estrelas nos passeios.
GEO|1|Que estado dos EUA é um arquipélago no meio do Pacífico?|Havai|Alasca|Florida|Guam|A ilha grande continua a crescer com a lava.
GEO|1|Qual é o maior estado dos EUA?|Alasca|Texas|Califórnia|Montana|É mais do dobro do Texas.
GEO|0|Qual é o estado mais pequeno dos EUA?|Rhode Island|Delaware|Vermont|Connecticut|Apesar do nome, não é uma ilha.
GEO|0|Que estado dos EUA tem a forma de uma luva na península inferior?|Michigan|Florida|Idaho|Ohio|Os habitantes usam a mão para mostrar onde vivem.
GEO|1|Em que país fica a cidade de Quebec, onde se fala francês?|Canadá|Haiti|Bélgica|Suíça|A cidade velha tem muralhas.
GEO|0|Que país tem a Avenida 9 de Julho, das mais largas do mundo?|Argentina|Brasil|México|Espanha|Tem um grande obelisco no meio.
GEO|0|Em que país se bebe mate por uma palhinha de metal, a bombilla?|Argentina|Cuba|Venezuela|Panamá|A cuia passa de mão em mão.
GEO|0|Em que país se diz "pura vida" para cumprimentar?|Costa Rica|Cuba|Panamá|Peru|A expressão serve para quase tudo.
GEO|0|Que país sul-americano fala muito guarani além do espanhol?|Paraguai|Peru|Chile|Uruguai|A maioria da população entende guarani.
GEO|0|Que país tem uma quarta língua nacional chamada romanche?|Suíça|Áustria|Itália|Bélgica|O romanche descende do latim.
GEO|0|Em que país, além de França, se fala basco, língua sem parentes?|Espanha|Itália|Grécia|Roménia|O basco não se parece com as línguas vizinhas.
GEO|0|Em que país europeu se fala maltês, língua aparentada com o árabe?|Malta|Chipre|Grécia|Albânia|O maltês escreve-se com letras latinas.
GEO|0|Que país asiático tem um alfabeto criado por ordem de um rei no século XV?|Coreia|Japão|Vietname|Tailândia|Chama-se hangul e aprende-se depressa.
GEO|0|Que país asiático escreve a sua língua com letras latinas e muitos acentos?|Vietname|Tailândia|Camboja|Laos|Missionários portugueses ajudaram a criar essa escrita.
GEO|0|Que alfabeto é usado na Geórgia?|Próprio georgiano|Cirílico|Árabe|Latino|As letras são muito arredondadas.
GEO|0|Que país tem mais países vizinhos, a par da Rússia?|China|Brasil|Índia|Alemanha|Cada um tem 14 vizinhos por terra.
GEO|0|Que país europeu faz fronteira com nove países?|Alemanha|Suíça|Itália|Polónia|Fica no coração da Europa.
GEO|0|Qual é o país mais extenso de norte a sul?|Chile|Canadá|Argentina|Suécia|São mais de 4000 quilómetros.
GEO|0|Que país atravessa mais fusos horários em território contínuo?|Rússia|Canadá|Estados Unidos|Brasil|São onze fusos.
GEO|0|Que país enorme usa oficialmente uma só hora?|China|Rússia|Canadá|Brasil|No extremo oeste o sol nasce muito tarde.
GEO|0|Que país tem um fuso com 45 minutos de diferença?|Nepal|Japão|Portugal|Egito|A hora do Nepal é UTC mais 5h45.
GEO|0|Que país está alinhado com Londres mas usa a hora de Berlim?|Espanha|Itália|França|Andorra|Está geograficamente alinhada com o fuso de Londres.
GEO|0|Que país árabe mudou o fim de semana para sábado e domingo em 2022?|Emirados Árabes|Arábia Saudita|Egito|Jordânia|A mudança aproximou-o dos mercados internacionais.
GEO|1|Em que estação está Portugal quando é inverno na Austrália?|Verão|Outono|Primavera|Inverno|Os hemisférios têm as estações trocadas.
GEO|1|Onde é que o sol nasce?|A leste|A oeste|A norte|A sul|A Terra roda de oeste para leste.
GEO|1|Para que lado aponta a agulha de uma bússola?|Norte|Sul|Este|Oeste|A Terra funciona como um grande íman.
GEO|0|Onde está o polo norte magnético atualmente a deslocar-se para?|Sibéria|Gronelândia|Alasca|Noruega|Move-se dezenas de quilómetros por ano.
GEO|1|Que mar recebe o nome das areias que o rio Huang He lhe traz?|Mar Amarelo|Mar Vermelho|Mar Negro|Mar Branco|Os sedimentos tingem a água.
GEO|1|Que mar tem nome de uma cor e fica entre o Egito e a Arábia?|Mar Vermelho|Mar Negro|Mar Amarelo|Mar Branco|Tem recifes de coral muito ricos.
GEO|0|Que mar europeu é tão pouco salgado que gela facilmente?|Báltico|Adriático|Egeu|Cantábrico|Muitos rios despejam nele água doce.
GEO|0|Que estreito separa a Austrália da Tasmânia?|Bass|Torres|Cook|Magalhães|Há milhares de anos podia atravessar-se a pé.
GEO|0|Que estreito separa as duas ilhas principais da Nova Zelândia?|Cook|Bass|Torres|Drake|A capital fica à beira dele.
GEO|0|Que passagem marítima fica entre a América do Sul e a Antártida?|Passagem de Drake|Canal da Mancha|Cabo Horn|Estreito de Davis|É famosa pelas ondas enormes.
GEO|0|Que canal separa a Inglaterra da França?|Canal da Mancha|Canal de Suez|Canal de Kiel|Canal de Corinto|Um túnel passa por baixo dele.
GEO|0|Que canal grego corta um istmo com paredes muito altas?|Corinto|Kiel|Suez|Göta|A ideia já vinha da Antiguidade.
GEO|0|Que canal alemão é uma das vias artificiais mais movimentadas?|Kiel|Corinto|Panamá|Erie|Liga o mar do Norte ao Báltico.
GEO|1|Que rio sul-americano passa pela maior floresta tropical?|Amazonas|Paraná|Orinoco|São Francisco|Tem milhares de espécies de peixes.
GEO|0|Que rio atravessa Viena?|Danúbio|Reno|Elba|Inn|Também passa por três outras capitais.
GEO|1|Que rio passa por Bagdade?|Tigre|Eufrates|Jordão|Indo|Bagdade cresceu nas suas margens.
GEO|0|Que rio atravessa Varsóvia?|Vístula|Oder|Danúbio|Neva|É o maior rio da Polónia.
GEO|0|Que rio passa por São Petersburgo?|Neva|Volga|Don|Dniepre|A cidade tem centenas de pontes.
GEO|0|Que rio tem na foz a cidade de Nova Orleães?|Mississípi|Colorado|Hudson|Ohio|Forma um grande delta.
GEO|1|Que rio esculpiu o Grand Canyon?|Colorado|Missouri|Columbia|Snake|O processo durou milhões de anos.
GEO|1|Em que país fica a cidade de Atenas?|Grécia|Turquia|Itália|Egito|A Acrópole domina a cidade.
GEO|0|Que país tem cerca de 70% do território coberto por floresta, na Europa?|Finlândia|Espanha|Dinamarca|Países Baixos|As florestas alimentam a indústria do papel.
GEO|0|Que país é dos raros com balanço de carbono negativo?|Butão|Japão|Catar|Polónia|As florestas absorvem mais do que o país emite.
GEO|0|Que país ganhou terra ao mar para criar uma província inteira?|Países Baixos|Bélgica|Dinamarca|Itália|A Flevolândia era fundo de mar.
GEO|0|Que país asiático importa areia para aumentar o seu território?|Singapura|Japão|Coreia do Sul|Sri Lanka|A área cresceu cerca de um quarto.
GEO|0|Que país europeu tem a água quente e a eletricidade vindas quase só de renováveis?|Islândia|Polónia|Malta|Chipre|Usa geotermia e barragens.
GEO|0|Que país tem uma central de esqui de onde se vê fumo de vulcões, no Pucón?|Chile|Peru|Equador|Bolívia|Pucón fica junto ao vulcão Villarrica.
GEO|1|Em que país fica a cidade de Pequim?|China|Japão|Coreia|Índia|Lá fica a Cidade Proibida.
GEO|0|Que país tem cidades-fantasma de diamantes engolidas pela areia, como Kolmanskop?|Namíbia|Botsuana|Angola|Mauritânia|A areia enche as salas das casas.
GEO|0|Em que país fica a cidade abandonada de Pripyat?|Ucrânia|Bielorrússia|Rússia|Polónia|Foi evacuada após o acidente de Chernobil.
GEO|0|Em que país fica o "Olho do Sara", um enorme anel visto do espaço?|Mauritânia|Mali|Argélia|Níger|Chama-se estrutura de Richat.
GEO|0|Que cidade tem uma ponte com lojas em cima, em Florença?|Ponte Vecchio|Ponte Rialto|Ponte Carlos|Ponte Alexandre|Antigamente lá vendiam carne.
GEO|0|Em que país há um museu de esculturas debaixo de água em Cancún?|México|Cuba|Bahamas|Brasil|As estátuas viram recife para os peixes.
GEO|1|Que país tem uma cidade chamada Meca, destino de peregrinos?|Arábia Saudita|Irão|Egito|Turquia|Milhões de muçulmanos vão lá todos os anos.
GEO|1|Que cidade é sagrada para judeus, cristãos e muçulmanos?|Jerusalém|Damasco|Cairo|Amã|A cidade velha está dividida em quatro bairros.
GEO|0|Que cidade da Cisjordânia é das mais antigas habitadas do mundo?|Jericó|Telavive|Eilat|Haifa|Tem vestígios com cerca de dez mil anos.
GEO|0|Em que país fica a cidade de Persépolis?|Irão|Iraque|Síria|Turquia|Foi uma capital dos reis persas.
GEO|0|Em que país fica a cidade antiga de Éfeso?|Turquia|Grécia|Líbano|Chipre|Lá havia um grande templo de Ártemis.
GEO|0|Que país tem o sítio de Göbekli Tepe, com pilares de há uns 11 mil anos?|Turquia|Egito|Irão|Grécia|É mais antigo do que Stonehenge.
GEO|1|Em que país fica a antiga cidade de Babilónia?|Iraque|Irão|Síria|Jordânia|A Porta de Ishtar está reconstruída num museu de Berlim.
GEO|0|Em que país fica Palenque, cidade maia na selva?|México|Guatemala|Honduras|Belize|A selva esconde ainda muitos edifícios.
GEO|1|Qual destes é um continente?|África|Brasil|Índia|Gronelândia|África tem mais de 50 países.
GEO|1|Em que país se come a paella como prato típico?|Espanha|França|Grécia|Suíça|Nasceu na região de Valência.
GEO|1|De que país é típico o sushi?|Japão|Tailândia|Índia|Vietname|O sushi é arroz temperado com vinagre e outros ingredientes.
GEO|1|Que país é famoso pelos relógios e chocolates?|Suíça|Bélgica|Áustria|Suécia|O país tem quatro línguas nacionais.
GEO|0|Que país africano tem a ilha-museu de Goreia, ligada ao tráfico de escravos?|Senegal|Gana|Benim|Gâmbia|A ilha fica em frente a Dacar.
GEO|0|O monte Roraima é do Brasil, da Guiana e de que outro país?|Venezuela|Colômbia|Suriname|Peru|No topo há um marco onde os três países se encontram.
HIS|1|Que objeto usavam os antigos para ver as horas com a sombra do sol?|Relógio de sol|Ampulheta|Astrolábio|Bússola|À noite ficava sem utilidade.
HIS|1|Que relógio antigo media o tempo com areia a cair?|Ampulheta|Clepsidra|Relógio de sol|Metrónomo|Os navios usavam-nas para marcar os turnos.
HIS|0|Como se chamava o relógio antigo que media o tempo com água?|Clepsidra|Ampulheta|Gnómon|Sextante|A palavra grega significa "ladra de água".
HIS|0|Na China, que relógio perfumado marcava as horas ao arder?|Relógio de incenso|Relógio de neve|Relógio de vento|Relógio de sal|Alguns tinham bolinhas que caíam como alarme.
HIS|1|Antes da eletricidade, o que iluminava muitas ruas das cidades no século XIX?|Candeeiros a gás|Velas em árvores|Lâmpadas LED|Painéis solares|Havia funcionários para os acender todas as noites.
HIS|0|Que material se punha nas janelas romanas antes do vidro ser comum?|Pedra translúcida|Cartão|Metal polido|Lã|A selenite deixa passar a luz em placas finas.
HIS|1|Onde guardavam muitas pessoas o dinheiro antes dos bancos para todos?|Debaixo do colchão|Na chaminé acesa|Num aquário|Na banheira|O porquinho-mealheiro também vem dessa tradição de poupar.
HIS|0|Por que se chama "salário" ao pagamento, segundo a tradição?|Ligação ao sal|Ligação ao ouro|Ligação ao trigo|Ligação à seda|A palavra vem do latim "salarium".
HIS|0|A palavra "dinheiro" vem de que moeda romana?|Denário|Sestércio|Áureo|Asse|O "dinar" de vários países tem a mesma origem.
HIS|0|A palavra "moeda" vem do nome de um templo de que deusa?|Juno|Vénus|Minerva|Diana|Cunhavam-se moedas no templo de Juno Moneta.
HIS|0|De que animal vem a palavra "pecúnia", que quer dizer dinheiro?|Gado|Cavalo|Peixe|Águia|Em latim, "pecus" é o gado, antiga riqueza.
HIS|0|Qual era a moeda da Alemanha antes do euro?|Marco|Franco|Florim|Lira|O marco alemão era muito estável.
HIS|0|Qual era a moeda de Itália antes do euro?|Lira|Peseta|Dracma|Franco|As notas tinham muitos zeros.
HIS|0|Qual era a moeda de Espanha antes do euro?|Peseta|Lira|Peso|Real|Ainda se fala em "duros" para cinco pesetas.
HIS|0|Qual era a moeda da Grécia antes do euro?|Dracma|Lira|Marco|Lev|A dracma já existia na Antiguidade.
HIS|0|Em Portugal, quanto era um "conto" no tempo do escudo?|Mil escudos|Cem escudos|Dez escudos|Um milhão|A expressão vinha de "conto de réis".
HIS|1|Quem foi o primeiro "Presidente do Conselho" da ditadura do Estado Novo?|Salazar|Caetano|Carmona|Sidónio Pais|Salazar chefiou o Governo durante décadas.
HIS|1|Quem sucedeu a Salazar em 1968?|Marcello Caetano|Américo Tomás|Spínola|Mário Soares|Ficou no cargo até ao 25 de Abril.
HIS|1|Como se chama o aviso oficial afixado em lugares públicos?|Edital|Folhetim|Pergaminho|Telegrama|Os editais davam a conhecer ordens e avisos.
HIS|1|Para enviar mensagens rápidas antes do telefone usava-se muitas vezes o quê?|Telégrafo|Fax|Rádio CB|Pager|A mensagem escrita chamava-se telegrama.
HIS|0|Que meio de envio de imagens por linha telefónica é anterior ao telefone?|O fax|A televisão|O rádio|O satélite|A primeira patente de fax é de 1843.
HIS|1|Antes do frigorífico elétrico, onde se conservavam alimentos no frio?|Caixa com gelo|Micro-ondas|Fogão|Forno de lenha|O gelo era entregue porta a porta.
HIS|0|Como se chamavam as casas de armazenar gelo que já existiam na Pérsia?|Yakhchal|Caravançarai|Hamam|Qanat|Produziam e guardavam gelo no meio do deserto.
HIS|0|Como se chamam os canais subterrâneos persas que levam água ao deserto?|Qanats|Levadas|Aquedutos|Diques|Alguns ainda funcionam após milhares de anos.
HIS|0|Onde descansavam as caravanas de mercadores nas rotas do Oriente?|Caravançarais|Termas|Mosteiros|Fortins|Tinham pátio para os camelos.
HIS|0|Que povo construiu a cidade de Petra, na atual Jordânia?|Nabateus|Hititas|Fenícios|Assírios|Dominavam as rotas do incenso.
HIS|0|Que povo antigo é famoso por ter dominado o ferro na Anatólia cedo?|Hititas|Fenícios|Minoicos|Etruscos|Tinham carros de guerra muito eficazes.
HIS|0|Que povo habitava a Itália central antes de Roma a dominar?|Etruscos|Celtas|Iberos|Ilírios|Deixaram ricas pinturas em túmulos.
HIS|0|Que civilização de Creta pintava saltos sobre touros?|Minoica|Micénica|Etrusca|Fenícia|O palácio de Cnossos era um labirinto de salas.
HIS|0|Que povo foi famoso pela púrpura extraída de um molusco?|Fenícios|Egípcios|Persas|Gregos|A cidade de Tiro era o centro dessa indústria.
HIS|0|Qual foi o maior império persa da Antiguidade?|Aqueménida|Sassânida|Parto|Selêucida|Ciro, o Grande, foi o seu fundador.
HIS|0|Que rei persa libertou os judeus do exílio na Babilónia?|Ciro|Dario|Xerxes|Cambises|Um cilindro de barro fala das suas políticas.
HIS|0|Que estrada do Império Persa levava correio a cavalo de Sardes a Susa?|Estrada Real|Via Ápia|Rota da Seda|Via Egnatia|Os mensageiros mudavam de cavalo em estações.
HIS|0|Qual foi a primeira grande estrada construída pelos romanos?|Via Ápia|Via Augusta|Via Flamínia|Via Aurélia|Ainda se pode caminhar em alguns troços.
HIS|1|Como se chamavam os soldados de Roma?|Legionários|Samurais|Templários|Vikings|Marchavam muitos quilómetros por dia.
HIS|1|Que animal aparece no símbolo das legiões romanas?|Águia|Leão|Lobo|Urso|Perder a águia era uma grande desonra.
HIS|1|Que povo usava as togas?|Romanos|Vikings|Incas|Japoneses|A toga era a roupa dos cidadãos.
HIS|0|Como se chamava a "tartaruga", formação com escudos dos romanos?|Testudo|Falange|Cunha|Quadrado|Os escudos protegiam os lados e o topo.
HIS|0|Que formação de lanças compridas usava o exército macedónio?|Falange|Testudo|Coluna|Cavalaria|As lanças chamavam-se sarissas.
HIS|1|Que arma de cerco lançava grandes pedras com um contrapeso?|Trabuco|Aríete|Balista|Arcabuz|Podia derrubar muralhas a grande distância.
HIS|1|Que arma de cerco batia nas portas do castelo?|Aríete|Catapulta|Torre|Fosso|Muitas vezes tinha a ponta de metal.
HIS|1|O que rodeava muitos castelos, cheio de água, para os proteger?|Fosso|Jardim|Pomar|Pátio|Nem todos tinham água.
HIS|1|Qual era a mais importante sala dos castelos, para festas e refeições?|Salão nobre|Cavalariça|Masmorra|Adega|Ali o senhor recebia convidados.
HIS|1|Como se chamavam os poetas-cantores da Idade Média?|Trovadores|Gladiadores|Escribas|Arautos|Cantavam sobre amor e heróis.
HIS|0|Que género medieval de cantigas galego-portuguesas é cantado por uma moça?|Cantigas de amigo|Cantigas de amor|Cantigas de escárnio|Romances|Eram escritas por homens em voz feminina.
HIS|0|Que monges copiavam livros à mão, um a um?|Copistas|Arautos|Escudeiros|Vassalos|Uma Bíblia podia levar mais de um ano.
HIS|0|Em que lugar dos mosteiros se copiavam os livros?|Scriptorium|Refeitório|Claustro|Dormitório|As margens às vezes têm desenhos cómicos.
HIS|1|De que pele de animal se faziam muitos livros medievais?|Pergaminho|Papiro|Papel de arroz|Seda|Um livro podia precisar de muitas peles.
HIS|0|Que ilha escocesa foi um centro de manuscritos como o Livro de Kells?|Iona|Skye|Man|Orkney|O livro está hoje em Dublim.
HIS|1|Que rei inglês era conhecido como "Coração de Leão"?|Ricardo I|João I|Eduardo I|Henrique II|Passou pouco tempo em Inglaterra.
HIS|0|Que rei inglês assinou a Magna Carta, pressionado pelos barões?|João Sem Terra|Ricardo I|Henrique III|Eduardo III|Os irmãos do rei deram-lhe a alcunha.
HIS|0|Que guerra inglesa usou rosas como símbolo de duas famílias?|Guerra das Rosas|Guerra dos Cem Anos|Guerra Civil|Guerra da Sucessão|Lancaster usava rosa vermelha e York branca.
HIS|0|Que rei inglês teve os ossos achados sob um parque de estacionamento?|Ricardo III|Henrique V|Eduardo IV|Ricardo II|Foram identificados com ADN em 2013.
HIS|0|Que rainha escocesa foi executada por ordem de Isabel I?|Maria Stuart|Ana Bolena|Joana Grey|Catarina de Aragão|O filho dela veio a ser rei de Inglaterra.
HIS|0|Que segunda mulher de Henrique VIII foi mãe de Isabel I?|Ana Bolena|Joana Seymour|Ana de Cleves|Catarina Parr|Foi executada na Torre de Londres.
HIS|0|Que aves se diz que têm de viver na Torre de Londres?|Corvos|Cisnes|Pombos|Águias|Diz a lenda que o reino cairá se partirem.
HIS|0|Quem era o dono de todos os cisnes sem marca no Tamisa, por tradição?|O rei ou rainha|O presidente da câmara|A Igreja|Os pescadores|A contagem anual chama-se "swan upping".
HIS|0|Que homem tentou explodir o Parlamento inglês em 1605?|Guy Fawkes|Oliver Cromwell|Thomas More|Walter Raleigh|Em 5 de novembro ainda há fogueiras.
HIS|1|Quem governou Inglaterra como "Lorde Protetor" sem coroa?|Cromwell|Wellington|Disraeli|Nelson|Depois a monarquia foi restaurada.
HIS|1|Que rainha britânica reinou mais de 70 anos?|Isabel II|Vitória|Ana|Maria II|O reinado começou em 1952.
HIS|0|Que almirante britânico morreu vitorioso em Trafalgar?|Nelson|Drake|Cook|Wellington|A sua coluna domina Trafalgar Square.
HIS|0|Qual destes monarcas franceses foi guilhotinado?|Luís XVI|Luís XIV|Luís XV|Francisco I|Em 1793, poucos meses antes da rainha.
HIS|0|Como se chamava o período das guilhotinas na Revolução Francesa?|Terror|Diretório|Comuna|Restauração|Robespierre acabou também guilhotinado.
HIS|0|Que símbolo de três cores os revolucionários franceses usavam no chapéu?|Cocarda|Estandarte|Brasão|Insígnia|Azul e vermelho eram as cores de Paris.
HIS|1|Que hino francês nasceu durante a Revolução?|A Marselhesa|A Portuguesa|Ça Ira|Deus Salve|Foi composto numa noite em Estrasburgo.
HIS|1|Que ilha foi a terra natal de Napoleão?|Córsega|Sardenha|Elba|Sicília|Nasceu pouco depois de a ilha passar para França.
HIS|0|Para que ilha italiana foi Napoleão exilado pela primeira vez?|Elba|Capri|Malta|Córsega|De lá fugiu para os "Cem Dias".
HIS|1|Que czar ficou conhecido como "o Grande" e cortou barbas à corte?|Pedro I|Ivã IV|Nicolau II|Alexandre I|Chegou a criar um imposto sobre barbas.
HIS|0|Que imperatriz russa nasceu na Alemanha e era chamada "a Grande"?|Catarina II|Isabel Petrovna|Ana|Alexandra|Reinou mais de 30 anos.
HIS|0|Qual foi o último czar da Rússia?|Nicolau II|Alexandre III|Pedro III|Ivã VI|Abdicou em 1917.
HIS|0|Que monge misterioso ganhou influência na corte russa?|Rasputine|Lenine|Trotsky|Kerensky|Tratava o filho hemofílico do czar.
HIS|0|Que líder chefiou a revolução bolchevique de 1917?|Lenine|Estaline|Kerensky|Gorbachov|O seu corpo está exposto em Moscovo.
HIS|1|Quem foi a primeira pessoa a ir ao espaço?|Gagarin|Armstrong|Aldrin|Glenn|O voo durou menos de duas horas.
HIS|1|Quem foi a primeira pessoa a pisar a Lua?|Neil Armstrong|Buzz Aldrin|Yuri Gagarin|John Glenn|Disse uma frase sobre um pequeno passo.
HIS|0|Quem foi a primeira mulher a ir ao espaço?|Tereshkova|Sally Ride|Mae Jemison|Savitskaya|Antes era operária têxtil e paraquedista.
HIS|1|Que programa espacial levou astronautas à Lua?|Apollo|Gemini|Mercury|Artemis|A Apollo 13 teve uma avaria mas voltou a salvo.
HIS|1|Que desastre de 1937 pôs fim aos grandes dirigíveis de passageiros?|Hindenburg|R101|Akron|Graf Zeppelin|O dirigível ardeu ao aterrar em Nova Jérsia.
HIS|0|Que companhia alemã é sinónimo de dirigíveis?|Zeppelin|Junkers|Dornier|Fokker|Os dirigíveis tinham salas de refeições.
HIS|1|Quem foi o primeiro homem a atravessar o Canal da Mancha de avião?|Blériot|Santos-Dumont|Lindbergh|Garros|Foi em 1909 e durou pouco mais de meia hora.
HIS|1|Que brasileiro voou em Paris com o 14-Bis em 1906?|Santos-Dumont|Bartolomeu|Sacadura|Gago|Tinha um relógio de pulso feito para voar.
HIS|0|Que homem foi o primeiro a nadar o Canal da Mancha, em 1875?|Matthew Webb|Mark Spitz|Johnny Weissmuller|Duke Kahanamoku|Levou quase 22 horas.
HIS|0|Quem inventou o primeiro motor diesel?|Rudolf Diesel|Nikolaus Otto|Karl Benz|Gottlieb Daimler|Desapareceu de um navio em 1913.
HIS|0|Quem inventou o pneu de borracha cheio de ar para bicicletas?|Dunlop|Michelin|Goodyear|Pirelli|Fê-lo para o triciclo do filho.
HIS|0|Quem descobriu como vulcanizar a borracha?|Goodyear|Dunlop|Firestone|Michelin|A empresa de pneus com o seu nome não era dele.
HIS|1|Que italiano criou a pilha elétrica?|Volta|Galvani|Marconi|Fermi|A unidade "volt" homenageia-o.
HIS|0|Quem é apontado como inventor do termómetro de mercúrio?|Fahrenheit|Celsius|Kelvin|Galileu|A escala com o seu nome ainda se usa nos EUA.
HIS|0|Quem criou a escala de temperatura com 0 e 100 para a água?|Celsius|Fahrenheit|Kelvin|Réaumur|Curiosamente, primeiro a escala estava invertida.
HIS|1|Que instrumento Galileu usou para ver as luas de Júpiter?|Luneta|Microscópio|Sextante|Barómetro|Descobriu quatro grandes luas.
HIS|1|Quem foi pioneiro em observar micróbios com lentes feitas por si?|Leeuwenhoek|Pasteur|Koch|Hooke|Era um comerciante de tecidos.
HIS|0|Quem criou o método de aquecer bebidas para matar micróbios?|Pasteur|Fleming|Jenner|Koch|Ajudou também a criar a vacina da raiva.
HIS|1|Quem escreveu as fábulas como "A Lebre e a Tartaruga", na Grécia?|Esopo|Homero|Platão|Sófocles|Há muitas lendas sobre a sua vida.
HIS|1|Quem é o poeta grego associado à "Odisseia"?|Homero|Hesíodo|Virgílio|Esopo|Há dúvidas sobre se existiu mesmo.
HIS|0|Que poeta romano escreveu a "Eneida"?|Virgílio|Horácio|Ovídio|Cícero|Conta a viagem de Eneias até Itália.
HIS|0|Que grego é chamado o "pai da História"?|Heródoto|Tucídides|Platão|Plutarco|Também contava lendas que ouvia em viagem.
HIS|0|Que ciência "da terra medida" os gregos herdaram das cheias do Nilo?|Geometria|Geografia|Astronomia|Química|Era preciso voltar a marcar os terrenos.
HIS|0|Que grego calculou o tamanho da Terra com sombras?|Eratóstenes|Pitágoras|Euclides|Ptolomeu|Usou um poço em Siena e uma vara em Alexandria.
HIS|0|Quem foi a matemática de Alexandria morta por uma multidão?|Hipátia|Safo|Aspásia|Agnesi|Ensinava filosofia e astronomia.
HIS|0|Que poetisa grega vivia na ilha de Lesbos?|Safo|Corina|Aspásia|Diotima|Sobraram quase só fragmentos.
HIS|0|Como se chamavam as escolas gregas de exercício onde se treinava nu?|Ginásios|Termas|Liceus|Estádios|"Gymnos" em grego quer dizer nu.
HIS|0|Em que jogos os romanos encenavam batalhas navais em água?|Naumaquias|Venatios|Saturnais|Lupercais|Inundavam-se bacias para o efeito.
HIS|0|Que festa romana invertia os papéis de senhores e escravos?|Saturnais|Lupercais|Bacanais|Floralias|Trocavam-se presentes em dezembro.
HIS|1|Que imperador romano dividiu o império em quatro governantes?|Diocleciano|Constantino|Trajano|Nero|Depois retirou-se para plantar couves.
HIS|0|Que imperador romano legalizou o cristianismo?|Constantino|Nero|Diocleciano|Trajano|Fê-lo com o Édito de Milão, em 313.
HIS|0|Que imperador romano era o das conquistas máximas, na Dácia?|Trajano|Adriano|Marco Aurélio|Tibério|Uma coluna em Roma conta a campanha.
HIS|0|Que imperador filósofo escreveu "Meditações"?|Marco Aurélio|Adriano|Cómodo|Séneca|Escreveu muitas enquanto estava em campanha.
HIS|0|Em que ano caiu o Império Romano do Ocidente, segundo a data clássica?|476|1453|800|410|O último imperador era um jovem.
HIS|0|Que povo saqueou Roma no ano 410?|Visigodos|Hunos|Francos|Lombardos|Liderados por Alarico.
HIS|0|Que povo germânico saqueou Roma no ano 455?|Vândalos|Francos|Suevos|Anglos|O nome deles deu a palavra "vandalismo".
HIS|0|Como se chamava o império que continuou Roma em Constantinopla?|Bizantino|Otomano|Carolíngio|Sacro Império|Durou mais de mil anos.
HIS|0|Que imperador bizantino mandou compilar as leis romanas?|Justiniano|Heráclio|Basílio|Teodósio|A sua mulher, Teodora, fora atriz.
HIS|0|Que grande basílica foi erguida em Constantinopla no século VI?|Hagia Sophia|São Marcos|São Pedro|Panteão|A cúpula foi um prodígio de engenharia.
HIS|0|Que "arma secreta" bizantina ardia mesmo sobre a água?|Fogo grego|Pólvora|Napalm|Azeite|A fórmula perdeu-se.
HIS|0|Que sultão otomano conquistou Constantinopla em 1453?|Maomé II|Solimão|Selim I|Osmã|Tinha 21 anos.
HIS|0|Que sultão otomano era chamado "o Magnífico"?|Solimão|Maomé II|Bajazeto|Murade|Reinou mais de 40 anos.
HIS|0|Que califa ficou famoso nas "Mil e Uma Noites"?|Harun al-Rashid|Saladino|Omar|Abdalá|Reinou em Bagdade.
HIS|0|Que sultão reconquistou Jerusalém em 1187?|Saladino|Solimão|Baibars|Mehmed|Tinha fama de ser cavalheiresco.
HIS|0|Que biblioteca de saber havia em Bagdade?|Casa da Sabedoria|Museion|Alexandria|Escorial|Traduziu muitos textos gregos.
HIS|0|Que médico persa escreveu o "Cânone da Medicina"?|Avicena|Averróis|Rhazes|Galeno|Foi usado nas universidades por séculos.
HIS|0|Que sábio persa deu nome à palavra "algoritmo"?|Al-Khwarizmi|Omar Khayyam|Avicena|Al-Biruni|Viveu em Bagdade no século IX.
HIS|0|Qual é considerada uma das universidades mais antigas, em Fez?|Al-Qarawiyyin|Al-Azhar|Coimbra|Bolonha|Foi fundada por uma mulher, Fátima al-Fihri.
HIS|0|Que cidade europeia tem uma das universidades mais antigas, fundada em 1088?|Bolonha|Paris|Salamanca|Oxford|Os próprios estudantes organizavam-se para pagar os professores.
HIS|0|Em que país nasceram os números que chamamos "árabes"?|Índia|Arábia|Egito|Pérsia|Os árabes trouxeram-nos até à Europa.
HIS|1|Que matemático italiano divulgou os algarismos árabes na Europa?|Fibonacci|Galileu|Tartaglia|Cardano|A sua sequência começa com coelhos.
HIS|1|Que país antigo construiu as pirâmides de Gizé?|Egito|Grécia|Roma|China|São túmulos de faraós.
HIS|1|Como se chama o "guardião" com corpo de leão e cabeça humana em Gizé?|Esfinge|Minotauro|Centauro|Grifo|Perdeu o nariz há muito tempo.
HIS|1|Como chamavam os egípcios ao deus do Sol?|Rá|Seth|Ptah|Sobek|Viajava num barco pelo céu.
HIS|1|Que animal de cabeça de crocodilo era um deus do Nilo?|Sobek|Bastet|Anúbis|Hathor|Criavam-se crocodilos em templos.
HIS|1|Que povo antigo fazia Jogos em honra de Zeus?|Gregos|Romanos|Egípcios|Persas|Durante os Jogos havia uma trégua sagrada.
HIS|1|O que os romanos usavam para escrever números, como o XII?|Letras|Desenhos|Nós em cordas|Pedrinhas|Ainda se usam em relógios e nos séculos.
HIS|1|Onde viviam os reis e senhores na Idade Média, com muralhas?|Castelos|Iglus|Tendas|Arranha-céus|Muitos estão em pontos altos.
HIS|1|Que roupa de metal protegia os cavaleiros?|Armadura|Toga|Quimono|Poncho|Uma armadura completa podia pesar mais de 20 quilos.
HIS|1|Que veículo a vapor puxava os vagões no século XIX?|Locomotiva|Submarino|Zepelim|Trator|O primeiro comboio português saiu de Lisboa em 1856.
HIS|0|Que locomotiva de Stephenson venceu um famoso concurso em 1829?|Rocket|Mallard|Flyer|Puffing Billy|Chegou a cerca de 48 quilómetros por hora.
HIS|1|Em que cidade abriu o primeiro metro do mundo, em 1863?|Londres|Paris|Nova Iorque|Berlim|No início as carruagens eram puxadas por vapor.
HIS|0|Que primeira linha de comboio portuguesa ligava Lisboa a que vila, em 1856?|Carregado|Sintra|Cascais|Setúbal|A viagem tinha cerca de 36 quilómetros.
HIS|0|Que engenheiro projetou a Ponte D. Luís I, no Porto?|Théophile Seyrig|Gustave Eiffel|Edgar Cardoso|Isambard Brunel|Seyrig tinha sido sócio de Eiffel.
HIS|0|Que ponte sobre o Tejo se chamava "Salazar" até 1974?|25 de Abril|Vasco da Gama|Marechal Carmona|D. Maria Pia|Foi inaugurada em 1966.
HIS|1|Que exposição de 1998 transformou a zona oriental de Lisboa?|Expo 98|Mundo Português|Europália|Lisboa Capital|O tema eram os oceanos.
HIS|0|Que rainha portuguesa criou dispensários e apoiou a luta antituberculose?|D. Amélia|D. Maria Pia|D. Estefânia|D. Leonor|Era mulher do rei D. Carlos.
HIS|0|Que rainha portuguesa deu nome a um hospital de crianças em Lisboa?|D. Estefânia|D. Amélia|D. Maria II|D. Carlota|Morreu muito jovem.
HIS|0|Que rei português era chamado "o Gordo"?|D. Afonso II|D. Sancho I|D. João VI|D. Fernando|Foi o terceiro rei de Portugal.
HIS|0|Que rei português foi apelidado "o Capelo"?|D. Sancho II|D. Afonso IV|D. Duarte|D. Pedro II|O nome estará ligado a um hábito de frade.
HIS|0|Que rei português escreveu um livro sobre a arte de cavalgar?|D. Duarte|D. Fernando|D. Sebastião|D. João III|Também escreveu "O Leal Conselheiro".
HIS|0|Que rei português era chamado "o Formoso"?|D. Fernando I|D. Pedro I|D. Luís I|D. Afonso IV|Mandou construir uma nova muralha em Lisboa.
HIS|0|Que rei português ficou conhecido como "o Bravo"?|D. Afonso IV|D. Sancho I|D. João II|D. Manuel I|Combateu na batalha do Salado, em 1340.
HIS|0|Que rei português era chamado "o Povoador"?|D. Sancho I|D. Afonso II|D. Dinis|D. Pedro I|Incentivou a fixação de gente nas terras.
NAT|1|Que animal tem uma "impressão digital" única nas riscas do pelo?|Zebra|Panda|Foca|Urso-pardo|Não há duas zebras com o mesmo padrão de riscas.
NAT|1|Como se chama a cria da baleia?|Baleote|Baleguim|Borracho|Leitão|A cria da baleia azul pode beber centenas de litros de leite por dia.
NAT|2|Quantos cornos, ou "ossicones", têm quase sempre as girafas fêmeas?|Dois|Nenhum|Um|Quatro|Os ossicones dos machos costumam ficar carecas de tanto lutar.
NAT|1|Que animal enorme passa o dia na água e come erva sobretudo à noite?|Hipopótamo|Elefante|Rinoceronte|Búfalo|Um hipopótamo adulto pode comer dezenas de quilos de erva numa noite.
NAT|2|Que animal consegue correr mais depressa do que um homem, apesar de pesar mais de uma tonelada?|Rinoceronte|Morsa|Elefante-marinho|Vaca-marinha|Um rinoceronte pode atingir cerca de 50 km/h.
NAT|2|Que ave tem as narinas na ponta do bico?|Kiwi|Coruja|Pombo|Flamingo|O kiwi usa o olfato para encontrar minhocas no solo.
NAT|2|Que ave come com a cabeça virada ao contrário?|Flamingo|Cegonha|Garça|Pelicano|O bico do flamingo filtra a comida da água como um coador.
NAT|1|Que ave tem olhos maiores do que o próprio cérebro?|Avestruz|Galinha|Pombo|Pardal|O olho da avestruz tem cerca de 5 cm de diâmetro.
NAT|2|Que ave de rapina caça peixes mergulhando as patas na água?|Águia-pesqueira|Mocho|Abutre|Peneireiro|A águia-pesqueira consegue virar um dedo para trás para segurar peixes.
NAT|2|Que ave fica quase parada no ar, contra o vento, antes de atacar um rato?|Peneireiro|Pardal|Cegonha|Cuco|O peneireiro consegue manter a cabeça quase imóvel contra o vento.
NAT|2|O que fazem os abutres para arrefecer as patas em dias quentes?|Sujam-nas com os próprios dejetos|Enterram-nas na neve|Abanam-nas com as asas|Põem-nas na boca|A evaporação da humidade ajuda a baixar a temperatura das patas.
NAT|2|Que ave tem penas especiais que lhe permitem voar quase em silêncio?|Coruja|Pato|Pombo|Perdiz|As franjas das penas da coruja reduzem o ruído do ar.
NAT|1|Que ave enorme não voa, vive na Austrália e é parente da avestruz?|Emu|Pinguim|Kakapo|Peru|No emu, é o macho que choca os ovos, durante cerca de oito semanas.
NAT|2|Que ave australiana tem um "capacete" na cabeça e garras perigosas?|Casuar|Arara|Tucano|Pelicano|A garra interior do casuar pode ter mais de 10 cm.
NAT|2|Que ave usa a cauda rígida como apoio enquanto trepa aos troncos?|Pica-pau|Pardal|Melro|Andorinha|Os pica-paus têm, em regra, dois dedos para a frente e dois para trás.
NAT|1|Que ave constrói os maiores ninhos que uma só dupla faz numa árvore?|Águia-de-cabeça-branca|Pardal|Andorinha|Cuco|Um ninho antigo desta águia pode pesar mais de uma tonelada.
NAT|2|Que ave bebé nasce de um ovo enterrado num monte de terra quente e já sai a voar?|Megápode (maleo)|Galinha|Pinguim|Cegonha|As crias do maleo desenterram-se sozinhas e não precisam dos pais.
NAT|1|Que animal bebé se chama "joey" em inglês e vive numa bolsa?|Canguru|Coelho|Esquilo|Lontra|Ao nascer, um canguru é mais ou menos do tamanho de um feijão.
NAT|2|Para que lado está virada a bolsa do vombate?|Para trás|Para a frente|Para cima|Para o lado|Assim não entra terra na bolsa enquanto escava.
NAT|2|Que animal australiano tem polegares nas patas, como nós, para agarrar ramos?|Coala|Canguru|Dingo|Equidna|O coala tem dois "polegares" em cada pata da frente.
NAT|1|Que parte do corpo do canguru o ajuda a equilibrar-se quando salta?|A cauda|As orelhas|Os bigodes|A bolsa|Ao andar devagar, o canguru usa a cauda como uma quinta pata.
NAT|2|Que marsupial carnívoro faz um grito assustador à noite a disputar comida?|Diabo-da-tasmânia|Coala|Vombate|Numbat|As crias nascem minúsculas e só algumas conseguem chegar às tetas.
NAT|2|Que mamífero australiano tem um bico sensível à eletricidade?|Ornitorrinco|Coala|Quoca|Canguru|O ornitorrinco caça de olhos, ouvidos e narinas fechados.
NAT|2|Que animal pode "fingir-se de morto" quando ameaçado, largando um mau cheiro?|Gambá-da-Virgínia|Texugo|Raposa|Veado|O gambá pode ficar assim, imóvel, durante bastante tempo.
NAT|1|Que animal tem uma cauda peluda que usa como cobertor para dormir?|Esquilo|Rato|Porco|Sapo|A cauda também ajuda o esquilo a equilibrar-se nos ramos.
NAT|1|O que acontece a muitas nozes que os esquilos enterram e esquecem?|Podem tornar-se árvores|Viram pedras|Transformam-se em cogumelos|Ficam a flutuar|Assim os esquilos ajudam a plantar florestas sem querer.
NAT|2|Que animal dorme no inverno enrolado e baixa o coração para poucas batidas por minuto?|Arganaz|Lobo|Raposa|Javali|O arganaz pode hibernar mais de meio ano.
NAT|2|Que roedor faz pontos de vigia em "cidades" de túneis na América do Norte?|Cão-da-pradaria|Castor|Capivara|Chinchila|Têm chamamentos de alarme diferentes para diferentes predadores.
NAT|1|Que animal faz montinhos de terra no jardim?|Toupeira|Lagartixa|Morcego|Ouriço|A toupeira tem patas da frente largas, parecidas com pás.
NAT|2|Que mamífero muito pequeno tem de comer quase sem parar para sobreviver?|Musaranho|Coelho|Marmota|Lontra|Alguns musaranhos comem por dia o equivalente ao próprio peso.
NAT|2|Que animal voador da América Latina se alimenta mesmo de sangue?|Morcego-vampiro|Raposa-voadora|Morcego-orelhudo|Morcego-anão|Os vampiros podem partilhar comida com companheiros com fome.
NAT|1|O que comem os grandes morcegos chamados "raposas-voadoras"?|Fruta e néctar|Peixes grandes|Ratos|Erva seca|Ao comer fruta, espalham sementes por grandes distâncias.
NAT|2|Que foca macho tem um grande nariz que incha para fazer barulho?|Elefante-marinho|Foca-monge|Leão-marinho|Morsa|Os machos podem pesar várias toneladas.
NAT|2|Como distinguir um leão-marinho de uma foca?|Tem orelhas visíveis|Tem penas|Não tem bigodes|Não tem barbatanas|Os leões-marinhos também conseguem "andar" apoiados nas barbatanas.
NAT|2|Que boi do Ártico tem um pelo interior muito fino e quente?|Boi-almiscarado|Iaque|Bisonte|Búfalo|Esse pelo fino chama-se qiviut e é muito valorizado.
NAT|1|Que animal das montanhas da Ásia é um boi muito peludo?|Iaque|Alce|Camelo|Antílope|O iaque está adaptado a viver com pouco oxigénio.
NAT|2|Qual é o maior membro da família dos veados?|Alce|Rena|Corço|Gamo|Um alce macho pode ter armações com mais de 1,5 m de largura.
NAT|2|Que antílope africano salta muito alto, de patas esticadas?|Gazela-saltitante|Gnu|Búfalo|Okapi|Este salto chama-se "pronking".
NAT|1|Que animal africano com barba faz grandes migrações em manadas enormes?|Gnu|Girafa|Rinoceronte|Hipopótamo|Mais de um milhão de gnus percorrem o Serengueti todos os anos.
NAT|2|Que felino das montanhas geladas da Ásia se aquece com a cauda grossa?|Leopardo-das-neves|Puma|Ocelote|Lince-ibérico|A cauda também ajuda a manter o equilíbrio nas rochas.
NAT|2|Que felino costuma arrastar as presas para o alto das árvores?|Leopardo|Leão|Chita|Tigre|Assim evita que hienas e leões lhas roubem.
NAT|2|Que grande felino das Américas também é chamado suçuarana?|Puma|Jaguar|Ocelote|Serval|O puma não ruge: mia, ronrona e assobia.
NAT|2|Que felino africano de pernas longas caça aos saltos, a ouvir ratos?|Serval|Lince|Puma|Jaguar|O serval tem orelhas muito grandes para o tamanho da cabeça.
NAT|2|Que cão selvagem africano tem manchas e orelhas redondas?|Mabeco|Coiote|Chacal|Dingo|Cada mabeco tem um padrão de manchas diferente.
NAT|1|Que raposa do deserto tem orelhas enormes?|Feneco|Raposa-vermelha|Raposa-do-ártico|Chacal|As grandes orelhas ajudam o feneco a libertar calor.
NAT|2|Que urso tem manchas claras à volta dos olhos e vive nos Andes?|Urso-de-óculos|Urso-pardo|Urso-negro|Urso-polar|É o único urso que vive na América do Sul.
NAT|2|Que urso aspira térmitas com os lábios como um aspirador?|Urso-beiçudo|Urso-polar|Panda-gigante|Urso-pardo|As mães desta espécie carregam as crias nas costas.
NAT|1|Que urso é o maior caçador do Ártico?|Urso-polar|Urso-panda|Coala|Urso-de-óculos|O urso-polar consegue cheirar uma foca a grande distância.
NAT|1|Que primata adora tomar banho em águas termais na neve, no Japão?|Macaco-japonês|Gorila|Lémure|Orangotango|São também chamados "macacos-das-neves".
NAT|2|Que primata vive em liberdade num rochedo no sul da Península Ibérica?|Macaco-berbere|Babuíno|Mandril|Sagui|São os únicos macacos selvagens em liberdade na Europa.
NAT|2|Que macaco tem o focinho com riscas azuis e nariz vermelho?|Mandril|Babuíno|Gibão|Násico|As cores são mais vivas nos machos dominantes.
NAT|2|Que primata das Américas se ouve a vários quilómetros de distância?|Bugio|Sagui|Mico-leão|Capuchinho|Um osso na garganta funciona como caixa de ressonância.
NAT|1|Que pequeno primata do Brasil parece ter a juba de um rei da selva?|Mico-leão-dourado|Mandril|Babuíno|Gibão|Esteve quase extinto e recuperou graças a programas de proteção.
NAT|2|Que grande primata, parente próximo, resolve conflitos com muito contacto?|Bonobo|Gibão|Mandril|Násico|Bonobos e chimpanzés são os nossos parentes vivos mais próximos.
NAT|1|Que animal usa pedras como martelo para partir nozes?|Chimpanzé|Vaca|Coala|Pinguim|Os mais novos aprendem a técnica a observar os adultos.
NAT|2|Que cobra é a mais comprida do mundo?|Pitão-reticulada|Anaconda-verde|Cobra-real|Jiboia|A anaconda-verde é mais pesada, mas a pitão-reticulada é mais longa.
NAT|2|Que serpente venenosa pode erguer a cabeça quase à altura de uma pessoa?|Cobra-real|Víbora|Cascavel|Jiboia|A cobra-real come sobretudo outras cobras.
NAT|1|O que fazem as cobras quando crescem e a pele fica apertada?|Mudam de pele|Encolhem|Criam penas|Hibernam para sempre|Antes da muda, os olhos ficam com um tom azulado.
NAT|2|Porque é que as cobras não pestanejam?|Não têm pálpebras móveis|Têm olhos de vidro|Não têm olhos|Dormem sempre|Uma escama transparente protege cada olho.
NAT|2|Que lagarto de estimação tem pálpebras e pode viver mais de 15 anos?|Gecko-leopardo|Camaleão-anão|Basilisco|Dragão-de-komodo|Guarda gordura na cauda para os tempos de pouca comida.
NAT|2|Que réptil grande come quase tudo e tem uma saliva com efeito venenoso?|Dragão-de-komodo|Iguana-verde|Tartaruga|Camaleão|Consegue detetar carne podre a vários quilómetros.
NAT|1|O que fazem os crocodilos quando abrem muito a boca ao sol?|Refrescam-se|Cantam|Dormem a pensar|Caçam moscas|Eles quase não transpiram, por isso perdem calor pela boca.
NAT|2|Que réptil de focinho muito fino come sobretudo peixe?|Gavial|Jacaré|Caimão|Iguana|Os machos de gavial têm um bolbo na ponta do focinho.
NAT|2|Qual é a maior de todas as tartarugas marinhas?|Tartaruga-de-couro|Tartaruga-verde|Tartaruga-cabeçuda|Tartaruga-de-pente|Não tem carapaça dura como as outras e alimenta-se sobretudo de medusas.
NAT|1|Que anfíbio tem a pele seca e verrugosa e anda mais do que salta?|Sapo|Rã|Salamandra|Tritão|As "verrugas" dos sapos não passam verrugas às pessoas.
NAT|2|Que rã gigante da África Ocidental chega a pesar mais de 3 kg?|Rã-golias|Rã-touro|Rela|Rã-de-vidro|É a maior rã conhecida.
NAT|2|Que rã-macho "choca" os girinos dentro do saco vocal?|Rã-de-darwin|Rela|Rã-touro|Rã-verde|Os pequenos saem pela boca do pai já transformados em rãzinhas.
NAT|1|Que animal com barbatanas salta e "plana" fora de água?|Peixe-voador|Bacalhau|Linguado|Carpa|O peixe-voador plana para fugir aos predadores.
NAT|2|Que peixe de bico comprido é dos nadadores mais rápidos?|Espadarte|Sardinha|Carapau|Salmonete|O espadarte consegue aquecer os olhos para ver melhor no fundo.
NAT|2|Que parente dos cavalos-marinhos parece uma agulha?|Marinha|Atum|Sargo|Robalo|Tal como nos cavalos-marinhos, é o macho que transporta os ovos.
NAT|1|Que animal marinho se enche de água e fica uma bola de picos?|Peixe-porco-espinho|Sardinha|Truta|Enguia|Ao inchar, fica muito difícil de engolir.
NAT|2|Que habitante das Galápagos "anda" no fundo e parece usar batom vermelho?|Peixe-morcego|Atum|Dourada|Pargo|Apoia-se nas barbatanas como se fossem pernas.
NAT|2|Que peixe gigante e inofensivo tem "asas" e filtra plâncton?|Manta|Tubarão-branco|Moreia|Garoupa|As mantas podem ter mais de 5 metros de envergadura.
NAT|2|Que tubarão usa a cauda comprida como um chicote para caçar?|Tubarão-raposo|Tubarão-martelo|Tubarão-baleia|Tubarão-branco|A cauda pode ser quase tão comprida como o resto do corpo.
NAT|1|Que tubarão tem a cabeça em forma de T?|Tubarão-martelo|Tubarão-baleia|Tubarão-touro|Tubarão-azul|Os olhos nas pontas dão-lhe um campo de visão muito largo.
NAT|2|Que baleia tem um longo dente em espiral?|Narval|Beluga|Orca|Cachalote|O dente do narval tem milhares de terminações nervosas.
NAT|2|Que cetáceo tem o pescoço flexível e uma testa redonda que muda de forma?|Beluga|Orca|Baleia-azul|Cachalote|A maioria das baleias não consegue virar a cabeça.
NAT|1|Por onde respiram os golfinhos?|Por um orifício no alto da cabeça|Pelas guelras|Pela pele|Pela cauda|Têm de vir à superfície para respirar.
NAT|2|O que usam muitas baleias para filtrar a comida?|Barbas|Guelras|Dentes afiados|Tentáculos|As barbas são feitas de queratina, como as nossas unhas.
NAT|2|Que animal marinho tem um sangue usado para testar a pureza de medicamentos?|Caranguejo-ferradura|Lagosta|Estrela-do-mar|Ouriço-do-mar|O seu sangue reage à presença de certas bactérias.
NAT|2|Que crustáceo adulto vive colado a rochas, barcos e até baleias?|Craca|Camarão|Santola|Lavagante|Darwin estudou as cracas durante cerca de oito anos.
NAT|2|Que crustáceo, ao contrário do que muitos pensam, pode viver várias décadas?|Lavagante|Camarão|Pulga-do-mar|Krill|Cresce a largar a carapaça muitas vezes.
NAT|2|Que molusco de recife pode pesar mais de 200 kg?|Amêijoa-gigante|Mexilhão|Ostra|Berbigão|Vive em recifes e tem algas parceiras dentro dos tecidos.
NAT|2|Que animal marinho parece um pequeno leque e nada batendo as conchas?|Vieira|Lapa|Percebe|Búzio|A concha de vieira é o símbolo dos peregrinos de Santiago.
NAT|2|O que faz um polvo para se mover muito depressa?|Expulsa um jato de água|Bate asas|Rola como uma bola|Usa uma cauda|Ao nadar a jato, um dos seus corações para de bater.
NAT|2|Que animal marinho sem cabeça se move com centenas de "pés" de ventosa?|Estrela-do-mar|Lula|Camarão|Medusa|Os pés funcionam com a pressão da água.
NAT|1|Que bichinho vermelho de pintas pretas gosta de pousar nas mãos?|Joaninha|Vespa|Formiga|Barata|Há joaninhas amarelas e até pretas.
NAT|1|Onde têm muitas borboletas os sensores de sabor?|Nas patas|Nas asas|Na barriga|Nos olhos|Ao pousar numa folha, percebem se serve para pôr ovos.
NAT|1|O que cobre as asas das borboletas e sai como um pó?|Escamas minúsculas|Penas|Pelos de gato|Areia|O nome científico das borboletas significa "asa com escamas".
NAT|2|Onde têm os grilos os "ouvidos"?|Nas patas da frente|Nas antenas|Na cauda|Na cabeça|Há uma membrana fina em cada pata da frente.
NAT|2|Com que se pode estimar a temperatura ouvindo um inseto?|O canto do grilo|O voo da mosca|O brilho do pirilampo|O passo da formiga|Quanto mais calor, mais rápido canta o grilo.
NAT|2|Que inseto consegue voar em todas as direções e até pairar, como um helicóptero?|Libélula|Joaninha|Gafanhoto|Cigarra|Mexe os dois pares de asas de forma independente.
NAT|2|Quantas lentes podem ter os olhos compostos de uma libélula?|Dezenas de milhares|Duas|Oito|Cerca de cem|A libélula vê quase em todas as direções ao mesmo tempo.
NAT|1|Que inseto salta muito e faz barulho nos campos no verão?|Gafanhoto|Traça|Pulgão|Abelha|Alguns gafanhotos juntam-se em nuvens de milhões.
NAT|2|Como se chama a fase de "casulo" entre lagarta e borboleta?|Crisálida|Larva|Ninfa|Ovo|Dentro da crisálida, o corpo da lagarta reorganiza-se quase todo.
NAT|2|Que inseto vive em colónias com rei e rainha e come madeira?|Térmita|Vespa|Abelha|Formiga|As térmitas são parentes mais próximas das baratas do que das formigas.
NAT|2|O que fazem as abelhas obreiras quando picam uma pessoa?|Muitas morrem depois|Mudam de cor|Ganham outro ferrão|Põem ovos|O ferrão com farpas fica preso na nossa pele.
NAT|1|De que forma são as células dos favos de mel?|Hexágonos|Círculos|Triângulos|Quadrados|Esta forma aproveita bem o espaço com pouca cera.
NAT|2|Que abelha grande e peluda ajuda a polinizar os tomates a "vibrar"?|Abelhão|Vespa|Zângão de colmeia|Varejeira|A vibração solta o pólen das flores do tomateiro.
NAT|2|Como se chamam as abelhas-macho?|Zângãos|Obreiras|Rainhos|Besouros|Os zângãos não têm ferrão.
NAT|2|Que aranha tece a teia e a usa como "rede de arrasto" lançada com as patas?|Aranha-de-cara-de-ogre|Viúva-negra|Tarântula|Opilião|Segura a pequena teia e atira-a sobre os insetos.
NAT|2|Porque é que muitas aranhas não ficam presas na própria teia?|Evitam os fios pegajosos|Não têm patas|Voam sempre|Têm escamas|Nem todos os fios da teia são pegajosos.
NAT|2|Que aranha grande e peluda muda de pele para crescer e pode viver muitos anos?|Tarântula|Aranha-saltadora|Aranha-caseira|Aranha-pavão|Algumas fêmeas de tarântula vivem mais de 20 anos.
NAT|2|Que aranha persegue a presa com grande visão, sem usar teia?|Aranha-saltadora|Viúva-negra|Aranha-de-jardim|Aranha-caseira|Antes de saltar, prende um fio de segurança.
NAT|1|Que animal tem muitas patas e pica com duas "pinças" junto à cabeça?|Centopeia|Minhoca|Lesma|Caracol|Apesar do nome, não tem exatamente cem patas.
NAT|1|Qual é a planta que dá flores amarelas e depois uma bola de "plumas" que se sopra?|Dente-de-leão|Malmequer|Papoila|Girassol|Cada pluma leva uma semente levada pelo vento.
NAT|2|Que planta se agarra ao pelo dos animais e inspirou o velcro?|Bardana|Urtiga|Hera|Trevo|Os seus frutos têm pequenos ganchos.
NAT|1|De que cor são, muitas vezes, as papoilas dos campos?|Vermelhas|Azuis|Pretas|Verdes|As sementes de papoila usam-se em pães e bolos.
NAT|2|Que flor se vira para a luz e é afinal um conjunto de muitas flores?|Girassol|Tulipa|Lírio|Orquídea|Cada pevide vem de uma pequena flor do centro.
NAT|2|Que flor foi tão valiosa na Holanda que causou uma bolha financeira?|Tulipa|Rosa|Orquídea|Margarida|No século XVII, um bolbo chegou a valer mais do que uma casa.
NAT|2|Que árvore é das mais velhas de um só tronco em Portugal, com muitos séculos?|Oliveira|Eucalipto|Choupo|Acácia|Há oliveiras em Portugal com mais de mil anos estimados.
NAT|1|Que árvore perde as folhas no outono?|Carvalho-alvarinho|Pinheiro-manso|Cipreste|Cedro|Árvores que perdem as folhas chamam-se caducifólias.
NAT|2|Que árvore de folhas com cheiro fresco se usa em rebuçados para a tosse?|Eucalipto|Sobreiro|Salgueiro|Plátano|O eucalipto é originário da Austrália.
NAT|2|Que árvore tem sementes com duas "asas" que giram ao cair?|Bordo|Castanheiro|Figueira|Nogueira|O movimento giratório ajuda a semente a afastar-se da árvore.
NAT|2|Que árvore se sangra para tirar um xarope doce no Canadá?|Bordo-açucareiro|Eucalipto|Pinheiro-bravo|Carvalho|São precisos cerca de 40 litros de seiva para 1 litro de xarope.
NAT|2|Que árvore dá resina que se recolhe com incisões em Portugal?|Pinheiro-bravo|Sobreiro|Oliveira|Laranjeira|Da resina faz-se aguarrás e colofónia.
NAT|1|Que fruto cresce diretamente no tronco, em algumas árvores tropicais?|Cacau|Maçã|Cereja|Pera|Cada fruto do cacaueiro traz dezenas de sementes.
NAT|2|Qual é o fruto enorme que cresce em árvore e pode passar os 30 kg?|Jaca|Melancia|Abóbora|Meloa|A jaca verde é usada em pratos como substituto de carne.
NAT|1|De que planta saem as bananas?|De uma erva gigante|De um arbusto de picos|De uma trepadeira|De uma raiz|O "tronco" da bananeira é feito de folhas enroladas.
NAT|2|O ananás nasce…|Numa planta baixa, um por caule|No alto de uma palmeira|Debaixo da terra|Numa videira|Pode demorar mais de um ano a amadurecer.
NAT|2|Que fruto se chama "kiwi" em homenagem à ave, por causa dos produtores de que país?|Nova Zelândia|China|Austrália|Chile|O fruto é originário da China.
NAT|1|Qual é a parte da cenoura que comemos?|A raiz|A flor|O caule|A folha|Há cenouras roxas, brancas e amarelas.
NAT|2|Que planta aquática tem folhas que repelem a água e se mantêm limpas?|Lótus|Junco|Tabua|Lentilha-de-água|Este efeito inspirou tintas e tecidos autolimpantes.
NAT|2|Que planta aquática muito pequena está entre as menores plantas com flor?|Volfia (lentilha-de-água)|Nenúfar|Junco|Lótus|Cada planta é menor do que um grão de arroz.
NAT|2|Que planta do deserto pode parecer seca e "morta" e reviver com água?|Rosa-de-jericó|Aloé|Cato|Palmeira|Enrola-se numa bola quando seca.
NAT|1|Que planta das dunas ou desertos tem picos em vez de folhas?|Cato|Feto|Musgo|Nenúfar|Os picos protegem-na de quem a quer comer.
NAT|2|Que planta carnívora aquática aspira pequenos animais com saquinhos?|Utriculária|Drósera|Dioneia|Nepentes|A armadilha abre e fecha em milésimos de segundo.
NAT|2|Como se chama a associação entre raízes e bactérias que fixam azoto?|Nódulos das leguminosas|Cortiça|Resina|Pólen|Feijões e ervilhas ajudam a enriquecer o solo.
NAT|1|Qual destes seres vivos não precisa de luz para crescer?|Cogumelo|Girassol|Relva|Carvalho|Os fungos não fazem fotossíntese: alimentam-se de matéria orgânica.
NAT|2|Os fungos são geneticamente mais próximos de quê?|Dos animais|Das plantas|Das bactérias|Dos vírus|Nós partilhamos um antepassado mais recente com eles do que as plantas.
NAT|2|Que seres da floresta, sem serem animais nem plantas, podem brilhar à noite?|Alguns fungos|Os musgos|Os fetos|As pedras-pomes|Conhecem-se dezenas de espécies de fungos que emitem luz.
NAT|2|Que fungo "domina" formigas e as faz subir a uma planta?|Ophiocordyceps|Penicillium|Levedura|Cantarelo|Inspirou o enredo de um famoso videojogo de sobrevivência.
NAT|1|Qual é o animal que consegue girar as orelhas para lados diferentes?|Cavalo|Peixe|Cobra|Caracol|Os cavalos usam as orelhas para mostrar o que sentem.
NAT|2|Que animal tem os maiores olhos entre os mamíferos terrestres?|Cavalo|Elefante|Leão|Urso|Os cavalos veem quase a toda a volta.
NAT|1|Que animal "ronca" e "grunhe" mas tem um excelente olfato para trufas?|Porco|Vaca|Ovelha|Cabra|Na Itália e em França usam-se sobretudo cães para não comerem as trufas.
NAT|2|Que animal consegue reconhecer caras de outros da mesma espécie durante anos?|Ovelha|Minhoca|Caracol|Medusa|Estudos mostraram que se lembram de dezenas de caras.
NAT|1|Que animal de quinta consegue ver quase tudo à volta com pupilas horizontais?|Cabra|Cão|Galinha|Gato|Ao baixar a cabeça, os olhos rodam para manter a pupila na horizontal.
NAT|2|Quantas cores de recetores têm os olhos de muitas aves, mais que os três humanos?|Quatro|Um|Dois|Dez|Muitas aves veem também o ultravioleta.
NAT|1|O que faz um gato para se limpar?|Lambe-se com a língua áspera|Rebola na lama|Toma banho no rio|Sacode areia|A língua tem pequenos ganchos que penteiam o pelo.
CIE|2|Como se chama a "bolha" criada pelo vento solar à volta do Sistema Solar?|Heliosfera|Magnetosfera|Estratosfera|Ionosfera|As sondas Voyager já a atravessaram.
CIE|2|Qual é o planeta anão que tem uma grande "planície em coração"?|Plutão|Ceres|Éris|Haumea|A região em forma de coração chama-se Tombaugh Regio.
CIE|2|Que planeta tem a montanha e os vulcões mais altos, como o Monte Olimpo?|Marte|Vénus|Mercúrio|Saturno|O Monte Olimpo tem mais do dobro da altura do Evereste.
CIE|2|Que planeta encolheu ao arrefecer e ganhou enormes falésias?|Mercúrio|Júpiter|Neptuno|Úrano|As falésias de Mercúrio podem ter centenas de quilómetros.
CIE|2|Onde as noites são geladas e os dias tórridos por quase não haver atmosfera?|Mercúrio|Vénus|Terra|Júpiter|A diferença de temperatura passa os 500 graus.
CIE|2|Em que se transformará o Sol no fim da vida?|Numa anã branca|Num buraco negro|Numa supernova|Num planeta|Antes disso, passará pela fase de gigante vermelha.
CIE|2|Como se chama o que sobra de uma estrela gigante, muito densa, que não é buraco negro?|Estrela de neutrões|Anã castanha|Cometa|Nebulosa|Uma colher desse material pesaria milhares de milhões de toneladas.
CIE|2|Como se chamam as nuvens de gás e poeira onde nascem estrelas?|Nebulosas|Meteoros|Asteroides|Galáxias|A Nebulosa de Orion vê-se a olho nu.
CIE|1|Que constelação tem três estrelas alinhadas a fazer de "cinturão"?|Orion|Ursa Menor|Cassiopeia|Cisne|Em Portugal chamam-lhes também as Três Marias.
CIE|2|Que constelação tem a forma de um W ou M?|Cassiopeia|Orion|Leão|Lira|Em Portugal vê-se quase todo o ano, a rodar à volta da Estrela Polar.
CIE|2|Como se chama a chuva de meteoros famosa de agosto?|Perseidas|Leónidas|Gemínidas|Líridas|Acontece quando a Terra atravessa o rasto de um cometa.
CIE|2|Para que lado aponta a cauda de um cometa?|Para longe do Sol|Para a Terra|Para o Sol|Para a Lua|O vento solar empurra o gás e o pó.
CIE|2|Que missão da NASA desviou um asteroide, de propósito, em 2022?|DART|Juno|Cassini|Kepler|A órbita do pequeno asteroide Dimorfo mudou.
CIE|2|Como se chama o robô da NASA que aterrou em Marte em 2021?|Perseverance|Curiosity|Spirit|Sojourner|Levava consigo um pequeno helicóptero.
CIE|2|Qual era o nome do pequeno helicóptero que voou em Marte?|Ingenuity|Philae|Opportunity|Sputnik|Foi o primeiro voo motorizado e controlado noutro planeta.
CIE|1|Como se chamam as pessoas que viajam para o espaço?|Astronautas|Geólogos|Marinheiros|Pilotos de balão|Na Rússia chamam-se cosmonautas.
CIE|2|Porque é que no espaço não se pode verter água num copo?|Flutua em bolas|Congela sempre|Fica preta|Vira sólida|Os astronautas bebem por palhinhas em sacos.
CIE|2|Quantos nasceres do sol vê, cerca, por dia quem está na Estação Espacial?|16|1|2|48|A estação dá uma volta à Terra em hora e meia.
CIE|2|De que era a "bolacha" de ouro levada nas sondas Voyager?|Um disco com sons da Terra|Uma moeda|Um mapa de Marte|Um relógio|O disco inclui músicas e saudações em várias línguas.
CIE|2|Como terá nascido a Lua, segundo a teoria mais aceite?|De um grande impacto na Terra|De um cometa gelado|De um vulcão lunar|Do Sol|Os destroços do choque juntaram-se e formaram a Lua.
CIE|2|Como se chama a "Lua cheia" que parece maior por estar mais perto?|Superlua|Lua azul|Lua nova|Meia-lua|O ponto da órbita mais próximo chama-se perigeu.
CIE|2|O que é uma "Lua azul" no sentido popular?|A segunda Lua cheia num mês|Uma Lua pintada|Um eclipse solar|A Lua ao meio-dia|A expressão inglesa "once in a blue moon" quer dizer raramente.
CIE|2|Porque se vê o céu negro na Lua, mesmo de dia?|Quase não há atmosfera|O Sol apaga-se|É sempre noite|A Lua é preta|Sem ar, a luz não se espalha no céu.
CIE|1|Qual é o ponto mais alto de Portugal?|Montanha do Pico|Serra da Estrela|Pico Ruivo|Gerês|O Pico, nos Açores, tem 2351 metros.
CIE|1|Como se chamam as colunas de água quente que jorram do chão?|Géiseres|Fumarolas|Fiordes|Deltas|A palavra vem de Geysir, na Islândia.
CIE|1|Os glaciares são feitos de que tipo de água?|Doce|Salgada|Com gás|Termal|Os glaciares deslizam muito devagar.
CIE|1|Como se chama um vale fundo escavado por glaciar e invadido pelo mar?|Fiorde|Delta|Baía|Estuário|A Noruega é famosa pelos seus fiordes.
CIE|2|Que rochas se formam do magma a arrefecer?|Ígneas|Sedimentares|Metamórficas|Calcárias|O granito é um exemplo que arrefece devagar em profundidade.
CIE|2|Qual é a pedra muito comum no norte de Portugal, com grãos visíveis?|Granito|Mármore|Basalto|Pedra-pomes|Os grãos são cristais de quartzo, feldspato e mica.
CIE|2|Que rocha escura forma grande parte do fundo do oceano?|Basalto|Granito|Mármore|Arenito|Nos Açores, muitas casas usam basalto.
CIE|2|O que é o "ouro dos tolos"?|Pirite|Cobre|Mica|Quartzo|A pirite é um composto de ferro e enxofre.
CIE|2|Que pedra preciosa verde é uma variedade de berilo?|Esmeralda|Rubi|Safira|Topázio|A cor verde vem de vestígios de crómio ou vanádio.
CIE|2|Rubi e safira são variedades de que mineral?|Coríndon|Quartzo|Diamante|Calcite|A diferença de cor vem de pequenas impurezas.
CIE|2|Que pedra roxa é um tipo de quartzo?|Ametista|Esmeralda|Jade|Opala|O nome em grego quer dizer "não embriagado".
CIE|2|Que pedra brilha em várias cores e tem água no interior?|Opala|Granito|Quartzo|Obsidiana|A maior parte das opalas vem da Austrália.
CIE|2|Como se chama o processo em que um osso ou planta vira pedra?|Fossilização|Oxidação|Destilação|Fermentação|Os minerais vão substituindo o material original.
CIE|1|Qual destes animais enormes foi extinto há milhões de anos?|Tiranossauro|Elefante|Girafa|Baleia-azul|Vivemos mais perto no tempo do T. rex do que o T. rex do estegossauro.
CIE|1|Que animais de hoje são descendentes diretos dos dinossauros?|Aves|Lagartos|Crocodilos|Sapos|Uma galinha é, tecnicamente, um dinossauro.
CIE|2|Que vila portuguesa é famosa pelos fósseis de dinossauros e um museu?|Lourinhã|Sintra|Óbidos|Tavira|Lá foram descobertos ovos com embriões de dinossauro.
CIE|1|Que "elefante peludo" da Idade do Gelo ainda é achado no gelo?|Mamute-lanoso|Mastim|Tigre-dentes-de-sabre|Ictiossauro|Os últimos mamutes viveram numa ilha há cerca de 4000 anos.
CIE|2|Que antepassado nosso tem o esqueleto famoso chamado "Lucy"?|Australopiteco|Neandertal|Homo sapiens|Cro-Magnon|O nome vem de uma canção dos Beatles.
CIE|2|Que parentes humanos extintos deixaram genes em muitos europeus?|Neandertais|Dinossauros|Mamutes|Chimpanzés|Muitas pessoas têm cerca de 2% de ADN neandertal.
CIE|1|Qual destes objetos é atraído por um íman?|Prego de ferro|Colher de pau|Copo de vidro|Borracha|O alumínio das latas não é atraído.
CIE|1|A que temperatura a água pura congela, em Celsius?|0 graus|10 graus|100 graus|-10 graus|A água muito pura pode ficar líquida abaixo de zero sem congelar.
CIE|2|Que efeito surpreendente pode acontecer no congelador?|Água quente gelar antes da fria|A água fria nunca gelar|O gelo aquecer a sopa|A água virar óleo|É o efeito Mpemba, que nem sempre acontece.
CIE|2|Como se chama o gelo que fica muito liso e transparente na estrada?|Gelo negro|Granizo|Geada|Neve carbónica|É difícil de ver e por isso perigoso.
CIE|1|Como se chamam as pedras de gelo que caem em trovoadas?|Granizo|Orvalho|Geada|Nevoeiro|Algumas pedras podem ter o tamanho de uma bola de ténis.
CIE|2|Que cheiro a "ar fresco" vem de um gás criado por relâmpagos?|Ozono|Hélio|Metano|Néon|O nome vem da palavra grega para "cheirar".
CIE|2|O raio pode aquecer o ar a uma temperatura…|Maior que a da superfície do Sol|Igual à de um forno|De água a ferver|Abaixo de zero|O canal do raio chega a cerca de 30 000 graus.
CIE|2|Como se chama o brilho azulado em mastros durante trovoadas?|Fogo de Santelmo|Aurora boreal|Fogo-fátuo|Raio verde|Os marinheiros viam-no como um sinal de proteção.
CIE|2|Como se chama um tornado que se forma sobre o mar?|Tromba-d'água|Maré viva|Ressaca|Ciclone|Parece sugar água, mas o funil é sobretudo condensação.
CIE|2|Quando ocorrem as marés mais altas, as "marés vivas"?|Na Lua cheia e Lua nova|No quarto crescente|No verão apenas|Ao meio-dia|O Sol e a Lua puxam em linha.
CIE|1|Visto de um avião, o arco-íris pode ter que forma?|Um círculo completo|Um quadrado|Uma linha reta|Um triângulo|O chão costuma cortar a metade de baixo.
CIE|1|Como se chama a cor da luz do sol quando se junta tudo?|Branca|Preta|Verde|Castanha|A luz branca contém todas as cores visíveis.
CIE|1|Porque é que a sombra é escura?|O objeto tapa a luz|O chão arrefece|A luz congela|O ar fica sujo|Ao fim do dia, as sombras são mais compridas.
CIE|1|Num espelho plano, a imagem parece estar…|Atrás do espelho|Na superfície|À frente|Debaixo|Está à mesma distância que o objeto, mas do outro lado.
CIE|2|Que lente é usada para ampliar e pode acender fogo com o sol?|Convexa (lupa)|Côncava|Plana|Opaca|A lupa concentra os raios num só ponto.
CIE|2|Que tipo de lente ajuda quem vê mal ao longe (miopia)?|Divergente|Convergente|Plana|Espelhada|A miopia faz a imagem formar-se antes da retina.
CIE|1|Que invento usa espelhos para ver por cima de um muro?|Periscópio|Telescópio|Caleidoscópio|Estetoscópio|É usado nos submarinos.
CIE|1|Que brinquedo com espelhos faz padrões coloridos?|Caleidoscópio|Ioiô|Pião|Bússola|Foi inventado por David Brewster no século XIX.
CIE|2|Que luz usam algumas lâmpadas para "revelar" tintas fluorescentes?|Ultravioleta (luz negra)|Infravermelha|Raios gama|Micro-ondas|Os tónicos com quinino brilham azul com luz negra.
CIE|1|Que tipo de ondas traz a música até ao rádio do carro?|Eletromagnéticas|Sonoras|Do mar|Sísmicas|A voz é convertida em sinal e volta a ser som no rádio.
CIE|1|No vácuo, o som de um despertador…|Não se ouve|Fica mais alto|Fica agudo|Ouve-se duas vezes|O som precisa de matéria para viajar.
CIE|1|Qual destes sons é o mais agudo?|Um apito|Um trovão|Um tambor grande|Um rugido|Quanto mais vibrações por segundo, mais agudo é o som.
CIE|1|O que faz vibrar para produzirmos a voz?|Cordas vocais|Os dentes|A úvula|O nariz|São duas pregas na laringe que vibram com o ar.
CIE|2|Uma voz pode partir um copo se acertar em quê?|Na frequência natural do vidro|Na cor do vidro|Na idade do cantor|Na hora do dia|O fenómeno chama-se ressonância.
CIE|2|Que sistema os submarinos usam para "ver" com som?|Sonar|Radar|Laser|GPS|Os golfinhos fazem algo parecido com a ecolocalização.
CIE|1|O que nos faz cair quando tropeçamos?|A gravidade|O magnetismo|A eletricidade|O som|Sem gravidade não haveria "em baixo".
CIE|1|Porque é que somos empurrados para a frente quando o carro trava?|Inércia|Gravidade|Atrito do ar|Magnetismo|Os corpos tendem a continuar o movimento.
CIE|2|Qual é a lei da "ação e reação" que faz um foguete subir?|3.ª lei de Newton|Lei de Ohm|Lei de Arquimedes|1.ª lei de Kepler|Os gases são empurrados para baixo e o foguete para cima.
CIE|1|Que máquina simples é um escorrega ou uma rampa?|Plano inclinado|Roldana|Alavanca|Cunha|Com uma rampa faz-se menos força, mas anda-se mais.
CIE|1|Que máquina simples é um balancé do parque?|Alavanca|Roldana|Parafuso|Rampa|Quem se senta mais longe do centro faz mais efeito.
CIE|1|Que roda com corda ajuda a subir baldes num poço?|Roldana|Cunha|Alavanca|Íman|Várias roldanas juntas dividem o esforço.
CIE|2|Porque é que um iô-iô ou um pião a girar se mantém "de pé"?|Efeito giroscópico|Magnetismo|Peso zero|Ar quente|As bicicletas também beneficiam de efeitos de rotação.
CIE|2|Que força faz a água empurrar para cima os objetos?|Impulsão|Atrito|Inércia|Tensão elétrica|É o princípio de Arquimedes.
CIE|1|Qual destas coisas flutua na água?|Uma rolha de cortiça|Uma pedra|Um prego|Uma moeda|A cortiça tem muito ar dentro das células.
CIE|2|Que palhinha "milagrosa" faz a bebida subir? É a…|Pressão do ar|Gravidade|Luz|Eletricidade|Ao chupar, baixamos a pressão e o ar empurra o líquido.
CIE|1|Que gás enche os balões que sobem sozinhos nas festas?|Hélio|Oxigénio|Dióxido de carbono|Azoto|O hélio é muito mais leve do que o ar e não arde.
CIE|1|O que faz subir os balões com um queimador por baixo?|O ar quente é menos denso|Um motor elétrico|Um íman gigante|A rotação da Terra|Os irmãos Montgolfier fizeram os primeiros voos em 1783.
CIE|1|O que faz um avião manter-se no ar?|A sustentação das asas|O hélio interior|Um íman|A falta de gravidade|As asas desviam o ar para baixo.
CIE|1|Quem são considerados os primeiros a voar num avião a motor?|Irmãos Wright|Irmãos Lumière|Irmãos Grimm|Santos e Silva|O primeiro voo, em 1903, durou só 12 segundos.
CIE|2|Que portugueses fizeram a primeira travessia aérea do Atlântico Sul, em 1922?|Gago Coutinho e Sacadura Cabral|Gama e Cabral|Magalhães e Dias|Egas Moniz e Nunes|Usaram um sextante adaptado para navegar.
CIE|1|Que aparelho usa o médico para ouvir o coração?|Estetoscópio|Telescópio|Termómetro|Periscópio|O primeiro era um simples tubo de madeira.
CIE|2|Que aparelho mede a tensão arterial?|Esfigmomanómetro|Barómetro|Glucómetro|Cronómetro|A tensão costuma dar dois números, a máxima e a mínima.
CIE|1|O que mede o glucómetro?|Açúcar no sangue|Febre|Peso|Visão|É muito usado por pessoas com diabetes.
CIE|2|Que exame regista a atividade elétrica do coração?|Eletrocardiograma|Ecografia|Radiografia|Endoscopia|Cada batida desenha ondas no papel.
CIE|1|Quantos pulmões tem uma pessoa, em regra?|Dois|Um|Três|Quatro|Juntos, têm centenas de milhões de sacos de ar minúsculos.
CIE|2|Como se chamam os sacos de ar minúsculos dos pulmões?|Alvéolos|Brônquios|Vilosidades|Neurónios|A sua área total é do tamanho de meio campo de ténis ou mais.
CIE|2|Qual é o tecido que o corpo adulto mais substitui a cada dia?|Sangue e revestimento intestinal|Neurónios|Esmalte dentário|Cristalino do olho|O revestimento do intestino renova-se em poucos dias.
CIE|2|Que células muito compridas levam sinais pelo corpo?|Neurónios|Glóbulos|Plaquetas|Adipócitos|Alguns vão da base da coluna até ao dedo do pé.
CIE|1|Qual é o órgão com que pensamos?|O cérebro|O coração|O estômago|O fígado|O cérebro tem cerca de 86 mil milhões de neurónios.
CIE|2|Porque é que não conseguimos fazer cócegas a nós próprios?|O cérebro antecipa o toque|A pele não sente|Os dedos são frios|Falta oxigénio|O cerebelo prevê as sensações dos nossos movimentos.
CIE|2|Porque se diz que o bocejo é "contagioso"?|Ver alguém a bocejar faz bocejar|Passa por micróbios|Vem com febre|É uma alergia|Acontece também com chimpanzés e cães.
CIE|2|Que sensação temos quando um braço ou perna amputados ainda "doem"?|Membro fantasma|Dormência|Cãibra|Vertigem|O cérebro continua a ter o mapa dessa parte do corpo.
CIE|1|Para que serve o nariz, além de cheirar?|Aquecer e filtrar o ar|Ouvir|Mastigar|Ver no escuro|Pequenos pelos apanham o pó.
CIE|2|Como se chama o osso mais fácil de partir nas crianças, no ombro?|Clavícula|Fémur|Rótula|Mandíbula|Os ossos das crianças costumam sarar mais depressa.
CIE|1|Quantos dedos temos, ao todo, nas mãos e nos pés?|20|10|16|25|Os polegares opostos ajudam-nos a segurar objetos.
CIE|2|Quantos músculos, cerca, tem o corpo humano?|Mais de 600|Cerca de 50|Cerca de 100|Mais de 10 mil|Andar usa muitos músculos ao mesmo tempo.
CIE|2|Que parte da cabeça tende a ficar um pouco maior com a idade?|Orelhas|Olhos|Dentes|Cérebro|As orelhas tendem a ficar um pouco maiores com a idade.
CIE|2|Que parte do corpo tem mais recetores de tato por área?|Pontas dos dedos|Costas|Joelhos|Cotovelos|Por isso lemos braille com os dedos.
CIE|2|Que nome tem a "maçã de Adão"?|Cartilagem da laringe|Glândula salivar|Osso do queixo|Amígdala|Cresce mais nos rapazes na puberdade, por isso a voz fica grave.
CIE|1|Que órgão tem a forma de um feijão e existe em par?|Rim|Baço|Pâncreas|Fígado|Uma pessoa pode viver bem só com um.
CIE|2|Que órgão produz insulina?|Pâncreas|Fígado|Baço|Rim|A insulina foi descoberta em 1921, no Canadá.
CIE|1|Onde fica a comida logo depois de a engolirmos?|Esófago|Pulmão|Coração|Fígado|Mesmo de cabeça para baixo conseguimos engolir.
CIE|2|Que comprimento tem, aproximadamente, o intestino delgado de um adulto vivo?|3 a 5 metros|20 centímetros|100 metros|1 quilómetro|Está enrolado para caber na barriga.
CIE|2|De que cor é a maior parte da bílis?|Amarelo-esverdeada|Azul|Branca|Vermelha|Ajuda a digerir as gorduras.
CIE|2|Que substância na saliva começa a digerir o amido?|Amílase|Insulina|Adrenalina|Melanina|Por isso o pão muito mastigado fica adocicado.
CIE|2|Que vitamina é abundante nos citrinos e no kiwi?|Vitamina C|Vitamina D|Vitamina B12|Vitamina K|O corpo humano não a consegue produzir.
CIE|2|Que mineral está no centro da hemoglobina?|Ferro|Cálcio|Zinco|Sódio|A falta de ferro pode causar anemia.
CIE|2|Que mineral está no centro da clorofila?|Magnésio|Ferro|Cobre|Iodo|A clorofila tem uma estrutura parecida com a do nosso heme.
CIE|2|Qual é o elemento mais abundante no corpo humano, em massa?|Oxigénio|Carbono|Cálcio|Ferro|O oxigénio está sobretudo na água do corpo.
CIE|2|Que elemento é a base da química da vida?|Carbono|Néon|Ouro|Hélio|Grafite e diamante são formas do mesmo elemento.
CIE|2|Que gás dá a luz vermelha-alaranjada aos letreiros?|Néon|Oxigénio|Azoto|Carbono|Outros gases dão outras cores aos tubos.
CIE|2|Que gás é o principal componente do gás natural?|Metano|Butano|Hélio|Ozono|As vacas também o libertam, sobretudo a arrotar.
CIE|2|Qual é o metal mais leve?|Lítio|Alumínio|Ferro|Chumbo|O lítio flutua na água e usa-se em baterias.
CIE|2|Que metal é usado em implantes e é resistente e biocompatível?|Titânio|Chumbo|Mercúrio|Sódio|O osso consegue crescer agarrado ao titânio.
CIE|2|Que metal pesado foi usado em canos e dá a palavra "canalizador" em inglês?|Chumbo|Ouro|Prata|Titânio|Em latim, chumbo é "plumbum", daí "plumber".
CIE|2|Que metal do grupo da tabela explode em contacto com água?|Sódio|Ouro|Prata|Cobre|Por isso guarda-se mergulhado em óleo.
CIE|1|O que fica quando se evapora água do mar?|Sal|Açúcar|Areia|Óleo|As salinas de Aveiro e do Algarve usam o sol e o vento.
CIE|1|O que acontece ao açúcar mexido em água?|Dissolve-se|Vira gelo|Flutua|Arde|A água quente dissolve mais açúcar.
CIE|1|Como se separa areia de água, de forma simples?|Filtração|Destilação|Fusão|Fotossíntese|Um filtro de café faz este trabalho.
CIE|2|Que processo tira água pura da água do mar, fervendo e condensando?|Destilação|Filtração|Decantação|Fermentação|É um dos métodos de dessalinização.
CIE|2|Que valor de pH é neutro, a 25 graus?|7|0|10|14|Abaixo de 7 é ácido, acima é alcalino.
CIE|1|Como sabe, em regra, o sumo de limão?|Ácido|Amargo|Salgado|Sem sabor|Tem ácido cítrico.
CIE|2|Que sumo caseiro muda de cor e serve de indicador de ácidos?|Couve-roxa|Laranja|Leite|Pepino|Fica rosa com ácidos e esverdeado com bases.
CIE|2|Como se chama a mistura de dois ou mais metais?|Liga|Composto puro|Emulsão|Mineral|O bronze deu nome a toda uma idade da História.
CIE|2|Como se chama a mistura de óleo e água bem agitada, como na maionese?|Emulsão|Liga|Solução|Cristal|Um emulsionante impede que se voltem a separar.
CIE|2|Qual é a unidade de base do comprimento no sistema internacional?|Metro|Quilómetro|Polegada|Centímetro|Hoje o metro define-se pela velocidade da luz.
CIE|2|Qual é a unidade de potência que homenageia um escocês?|Watt|Joule|Volt|Ohm|James Watt melhorou muito a máquina a vapor.
CIE|2|Qual é a unidade de tensão elétrica?|Volt|Ampere|Ohm|Watt|Homenageia Alessandro Volta.
CIE|2|Que inventor de origem sérvia deu nome à unidade de campo magnético?|Nikola Tesla|Ampère|Volta|Faraday|Também trabalhou muito na corrente alternada.
CIE|2|Que animais que dão choques inspiraram Volta a criar a pilha?|Peixes elétricos|Águas-vivas|Pirilampos|Morcegos|Volta chamou à pilha um "órgão elétrico artificial".
CIE|1|Que energia se aproveita nas barragens?|Hidroelétrica|Nuclear|Geotérmica|Solar|Portugal usa barragens há mais de um século.
CIE|1|As pás de um moinho ou de uma turbina eólica rodam graças a quê?|Ao vento|Ao carvão|A pilhas|À chuva|As pás das turbinas podem passar os 80 metros.
CIE|2|Como se chama a energia do calor do interior da Terra?|Geotérmica|Eólica|Solar|Maremotriz|Nos Açores há centrais geotérmicas.
NAT|1|Que animal usa o rabo espalmado para nadar e faz represas com troncos?|Castor|Lontra|Texugo|Rato|Os dentes do castor nunca param de crescer.
NAT|1|Que pequeno animal enrola a cauda nas ervas altas para não cair?|Rato-das-searas|Toupeira|Ouriço|Sapo|É um dos roedores mais pequenos da Europa e faz ninhos em bola.
ART|1|Que parte do corpo falta a muitas estátuas antigas, por se partir facilmente?|O nariz|O joelho|O ombro|O umbigo|Alguns museus chegaram a colar narizes novos e mais tarde voltaram a tirá-los.
ART|0|Como eram muitas estátuas gregas antigas, que hoje vemos brancas?|Pintadas com cores vivas|Cobertas de vidro|Forradas a tecido|Envernizadas de preto|Restos de tinta nas pedras permitem recriar as cores originais.
ART|0|De que era feito o pigmento azul ultramarino dos pintores antigos?|De lápis-lazúli moído|De penas de pavão|De flores de lavanda|De conchas azuis|A pedra vinha do Afeganistão e o pigmento chegava a custar mais do que ouro.
ART|0|De que se obtinha a tinta "sépia" dos artistas?|Da tinta do choco|Da casca de noz-moscada|Do sangue de boi|Do pó de tijolo|Sépia é precisamente o nome científico do choco.
ART|0|De que animal se extrai o corante vermelho "carmim"?|De um inseto, a cochonilha|De um peixe|De um caracol de água doce|De um sapo|A cochonilha vive em catos e o corante ainda é usado em alimentos.
ART|0|Na Antiguidade, a famosa púrpura dos reis vinha de que animal?|Um caracol marinho|Uma borboleta|Um polvo|Um escaravelho|Eram precisos milhares de moluscos para tingir pouca roupa.
ART|0|Com que se ligavam os pigmentos na pintura "a têmpera" de ovo?|Gema de ovo|Clara de neve|Casca moída|Leite azedo|Muitos quadros pintados com gema continuam vivos passados mais de 500 anos.
ART|1|O que está dentro de um lápis comum, apesar de lhe chamarem "chumbo"?|Grafite|Estanho|Ferro|Carvão de pedra|Os lápis modernos misturam grafite com argila para variar a dureza.
ART|0|Que artista deixou milhares de páginas escritas da direita para a esquerda?|Leonardo da Vinci|Rafael|Donatello|Caravaggio|Era canhoto e a sua "escrita em espelho" lê-se bem com um espelho.
ART|0|O que deixou Leonardo da Vinci de pintar no rosto da "Mona Lisa", ao que se vê hoje?|Sobrancelhas|Pestanas de um só olho|Lábios|Queixo|Há quem defenda que se apagaram com limpezas antigas.
ART|0|O museu do Louvre foi antes de tudo o quê?|Uma fortaleza e palácio real|Um mosteiro|Uma estação|Um hospital|Na cave ainda se veem restos das muralhas medievais.
ART|0|O Museu d'Orsay, em Paris, ocupa um edifício que era o quê?|Uma estação de comboios|Um mercado|Uma fábrica de tabaco|Um quartel|Os grandes relógios da estação ainda lá estão.
ART|0|A Tate Modern, em Londres, funciona numa antiga...|Central elétrica|Prisão|Cervejaria|Estação de correios|A enorme sala das turbinas recebe hoje instalações gigantes.
ART|0|Que museu de Madrid guarda "As Meninas" de Velázquez?|Museu do Prado|Reina Sofía|Thyssen|Museu Sorolla|O Prado abriu ao público em 1819.
ART|0|Que museu de Lisboa nasceu da coleção de um milionário arménio do petróleo?|Museu Calouste Gulbenkian|Museu Berardo|Museu do Azulejo|Museu do Oriente|Gulbenkian era conhecido como "senhor cinco por cento".
ART|1|Em que cidade fica o Museu Van Gogh?|Amesterdão|Bruxelas|Arles|Haia|É um dos museus mais visitados dos Países Baixos.
ART|0|Que pintor deu à sua casa em Giverny um jardim com uma ponte japonesa?|Claude Monet|Renoir|Cézanne|Manet|O jardim ainda pode ser visitado hoje.
ART|0|Que artista esculpiu a "Pietà" do Vaticano com pouco mais de vinte anos?|Miguel Ângelo|Bernini|Canova|Ghiberti|É a única obra em que gravou o seu nome.
ART|0|Que escultor suíço ficou famoso pelas figuras muito altas e magras?|Giacometti|Botero|Rodin|Brancusi|Algumas parecem quase fios de bronze a caminhar.
ART|1|Que artista colombiano pinta e esculpe figuras muito redondas e volumosas?|Fernando Botero|Diego Rivera|Joan Miró|Jeff Koons|Até o seu gato e a sua versão da "Mona Lisa" são rechonchudos.
ART|0|Que casal de artistas embrulhou monumentos inteiros em tecido?|Christo e Jeanne-Claude|Gilbert e George|Frida e Diego|Sonia e Robert Delaunay|Embrulharam o Reichstag, em Berlim, em 1995.
ART|0|De onde vem a palavra portuguesa "azulejo"?|Do árabe|Do latim para azul|Do grego|Do francês|A palavra árabe significa pedrinha polida e não tem nada a ver com "azul".
ART|1|Que estação de comboios do Porto é famosa pelos painéis de azulejos?|São Bento|Campanhã|Trindade|Contumil|Os painéis, de Jorge Colaço, contam cenas da história de Portugal.
ART|0|Que arquiteto desenhou o museu Guggenheim de Bilbau, coberto de titânio?|Frank Gehry|Norman Foster|Zaha Hadid|Renzo Piano|O museu transformou a imagem da cidade.
ART|1|A Ópera de que cidade parece um conjunto de velas brancas ao vento?|Sidney|Oslo|Xangai|Auckland|O arquiteto Jørn Utzon saiu do projeto antes de a obra acabar.
ART|1|Para que era, no início, a Torre Eiffel?|Uma exposição mundial|Uma torre de rádio|Um farol|Um miradouro militar|Era para ser desmontada ao fim de 20 anos.
ART|0|Como se chama o pigmento ou efeito de luz e sombra muito marcadas de Caravaggio?|Claro-escuro|Esfumado|Aguada|Pontilhado|Caravaggio teve uma vida tão agitada como os seus quadros.
ART|0|Como se chama a técnica de contornos suaves, como fumo, usada por Leonardo?|Sfumato|Impasto|Fresco|Grisalha|A palavra vem do italiano para "fumo".
ART|0|Que nome se dá a uma pintura que engana o olho e parece tridimensional?|Trompe-l'oeil|Colagem|Aguarela|Vitral|A expressão francesa significa "engana o olho".
ART|1|Que arte junta recortes de papéis e outros materiais colados?|Colagem|Gravura|Cerâmica|Tapeçaria|Picasso e Braque ajudaram a torná-la arte "séria".
ART|0|Que pintor, já doente, passou a fazer arte recortando papel colorido?|Henri Matisse|Marc Chagall|Paul Klee|Kandinsky|Chamava a isso "desenhar com a tesoura".
ART|1|Que pintor tem um "período azul" e um "período rosa"?|Picasso|Matisse|Miró|Modigliani|No período azul pintou sobretudo pobreza e tristeza.
ART|0|Que pintor russo é apontado como pioneiro da pintura abstrata e via cores ao ouvir música?|Kandinsky|Malevich|Chagall|Repin|É provável que tivesse sinestesia.
ART|0|Que artista alemão desenhou um rinoceronte sem nunca ter visto um?|Albrecht Dürer|Lucas Cranach|Hans Holbein|Max Ernst|O animal tinha chegado a Lisboa em 1515, enviado para o rei D. Manuel I.
ART|0|Que pintor norueguês deixou várias versões de "O Grito"... em que país está o seu museu?|Noruega|Suécia|Dinamarca|Islândia|O Museu Munch fica em Oslo.
ART|1|Que livro tem a personagem Sancho Pança?|Dom Quixote|Gulliver|Os Três Mosqueteiros|Ivanhoe|Sancho é o fiel escudeiro, sempre com os pés na terra.
ART|1|Em que país pequenino acorda Gulliver amarrado por gente minúscula?|Lilliput|Brobdingnag|Narnia|Oz|Da história nasceu a palavra "liliputiano".
ART|0|Que escritor português perdeu um olho e escreveu "Os Lusíadas"?|Camões|Bocage|Sá de Miranda|Fernão Lopes|Perdeu o olho direito em combate no Norte de África.
ART|0|Que escritor foi médico e assinava com o pseudónimo Miguel Torga?|Adolfo Correia da Rocha|José Régio|Fernando Namora|António Lobo Antunes|"Torga" é uma urze resistente de Trás-os-Montes.
ART|0|Que escritor de "O Principezinho" desapareceu a voar, em 1944?|Saint-Exupéry|Jules Renard|Camus|Malraux|Os destroços do avião só foram identificados décadas depois.
ART|0|Que autor criou o nome "robô" numa peça de teatro de 1920?|Karel Čapek|Isaac Asimov|H. G. Wells|Júlio Verne|A palavra vem do checo para trabalho forçado.
ART|0|Que autora criou "Frankenstein" num desafio de contar histórias de terror?|Mary Shelley|Emily Brontë|Jane Austen|Virginia Woolf|Começou a escrevê-lo aos 18 anos.
ART|1|Que autor criou o Gruffalo?|Julia Donaldson|J. K. Rowling|Eric Carle|Dr. Seuss|O desenhador das ilustrações é Axel Scheffler.
ART|1|No livro de Eric Carle, o que faz a lagartinha muito esfomeada ao fim?|Transforma-se em borboleta|Volta para o ovo|Vira um pássaro|Adormece para sempre|Os buraquinhos nas páginas fazem parte do livro.
ART|0|Que autor assinava livros infantis como "Dr. Seuss"?|Theodor Geisel|Roald Dahl|Shel Silverstein|Maurice Sendak|Apostou que escrevia um livro com apenas 50 palavras, e ganhou.
ART|1|Que compositor tinha o primeiro nome Wolfgang Amadeus?|Mozart|Haydn|Liszt|Schubert|Escreveu a primeira sinfonia ainda em criança.
ART|0|Que compositor, além de músico, era padre ruivo em Veneza?|Vivaldi|Corelli|Albinoni|Monteverdi|Chamavam-lhe "o padre vermelho".
ART|0|Qual compositor tem uma peça de silêncio chamada 4'33"?|John Cage|Philip Glass|Erik Satie|Steve Reich|O "som" são os ruídos da sala.
ART|0|Que compositor francês escrevia peças com títulos como "em forma de pera"?|Erik Satie|Debussy|Ravel|Fauré|Também é o autor das calmas "Gymnopédies".
ART|1|Que instrumento se toca com um arco e se apoia no chão, entre os joelhos?|Violoncelo|Viola|Harpa|Bandolim|Tem um espigão na base para o apoiar.
ART|1|Qual destes instrumentos tem pedais e dezenas de cordas?|Harpa|Cítara|Banjo|Alaúde|A harpa de concerto tem sete pedais.
ART|1|Que instrumento de teclas tem tubos e toca-se muitas vezes em igrejas?|Órgão|Cravo|Acordeão|Celesta|Alguns órgãos têm milhares de tubos.
ART|0|Que instrumento é feito de um grande tronco ou tubo, ligado aos povos aborígenes?|Didjeridu|Alphorn|Ocarina|Vuvuzela|Toca-se com uma respiração circular que nunca pára.
ART|1|De que são feitas as lâminas do xilofone tradicional?|Madeira|Vidro|Borracha|Cortiça|"Xilo" vem da palavra grega para madeira.
ART|0|Como se chama o pauzinho com que o maestro dirige?|Batuta|Baqueta|Plectro|Diapasão|O compositor Lully feriu-se no pé com o bastão de dirigir e morreu disso.
ECR|0|Que som foi usado, misturado, para o rugido do T. rex em "Parque Jurássico"?|O choro de um elefante bebé|O mugido de uma vaca|Um motor de camião|O ronco de um porco|Também entraram sons de tigre e de jacaré.
ECR|0|O que se usou muitas vezes como neve falsa em "O Feiticeiro de Oz"?|Amianto|Farinha|Sal fino|Algodão|Na altura não se conheciam bem os perigos do material.
ECR|0|A máscara do assassino de "Halloween" foi feita a partir do rosto de quem?|William Shatner|Clint Eastwood|Elvis Presley|Jack Nicholson|Era uma máscara do capitão Kirk, pintada de branco.
ECR|0|Que animal forneceu parte do som de Chewbacca em "Guerra das Estrelas"?|Ursos|Gorilas|Burros|Gansos|O criador de sons Ben Burtt juntou gravações de vários animais.
ECR|0|Em "E.T.", que doce o menino usa para atrair o extraterrestre?|Reese's Pieces|M&M's|Smarties|Gomas|A marca M&M's terá recusado aparecer no filme.
ECR|0|Que ator deu voz ao Darth Vader na trilogia original?|James Earl Jones|David Prowse|Christopher Lee|Alec Guinness|Dentro do fato estava outro ator, David Prowse.
ECR|0|Que filme de 1895 mostrava um comboio a chegar, dos irmãos Lumière?|A chegada de um comboio à estação|Viagem à Lua|O regador regado|O grande assalto|Conta a lenda que o público se assustou, embora isso seja duvidoso.
ECR|0|Que ilusionista francês fez "Viagem à Lua" em 1902?|Georges Méliès|Louis Lumière|Abel Gance|Jacques Tati|A imagem do foguete no olho da Lua é das mais célebres do cinema.
ECR|0|Que ator de comédia muda ficou pendurado nos ponteiros de um relógio?|Harold Lloyd|Buster Keaton|Stan Laurel|Roscoe Arbuckle|Tinha perdido dois dedos num acidente anterior e usava uma prótese.
ECR|0|Que comediante do cinema mudo era conhecido pela cara sem sorrir?|Buster Keaton|Oliver Hardy|Charlie Chaplin|Groucho Marx|Fazia ele próprio as acrobacias mais perigosas.
ECR|1|Que dupla cómica tinha um gordo e um magro?|Bucha e Estica|Os Irmãos Marx|Os Três Patetas|Abbott e Costello|Em inglês são Laurel e Hardy.
ECR|0|Que atriz de Hollywood se tornou princesa do Mónaco?|Grace Kelly|Audrey Hepburn|Ingrid Bergman|Rita Hayworth|Casou com o príncipe Rainier III em 1956.
ECR|0|Que atriz de "Bonequinha de Luxo" foi embaixadora da UNICEF?|Audrey Hepburn|Marilyn Monroe|Sophia Loren|Julie Andrews|Passou fome em criança durante a Segunda Guerra, nos Países Baixos.
ECR|1|Que atriz faz de Mary Poppins no filme original da Disney?|Julie Andrews|Audrey Hepburn|Doris Day|Judy Garland|Ganhou um Óscar pelo papel.
ECR|0|Que filme tem a canção "Over the Rainbow"?|O Feiticeiro de Oz|Música no Coração|Serenata à Chuva|Branca de Neve|A canção esteve quase a ser cortada do filme.
ECR|1|Em "Música no Coração", em que país vive a família Von Trapp?|Áustria|Suíça|Alemanha|Itália|A verdadeira família emigrou para os Estados Unidos.
ECR|0|Em "Serenata à Chuva", o que faz Gene Kelly na cena mais famosa?|Dança à chuva|Toca piano num barco|Sobe um arranha-céus|Canta num comboio|Dizem que filmou a cena com febre.
ECR|0|Em que país foram filmadas as paisagens da Terra Média de Peter Jackson?|Nova Zelândia|Irlanda|Canadá|Noruega|Os cenários de Hobbiton podem ser visitados.
ECR|0|Em que país fica o Petra onde Indiana Jones procura o Graal?|Jordânia|Egito|Turquia|Israel|Na verdade, o interior da fachada é muito mais simples.
ECR|0|Em que país se filmaram cenas do planeta Tatooine?|Tunísia|Marrocos|Argélia|Chile|O nome vem da cidade tunisina de Tataouine.
ECR|0|Que cidade é conhecida como a capital do cinema indiano, Bollywood?|Bombaim|Nova Deli|Calcutá|Madrasta|O nome junta Bombay e Hollywood.
ECR|0|Como se chama a indústria de cinema da Nigéria?|Nollywood|Lollywood|Afriwood|Naijawood|Produz um número enorme de filmes por ano.
ECR|1|Que festival italiano entrega o Leão de Ouro?|Veneza|Roma|Turim|Milão|É o festival de cinema mais antigo do mundo.
ECR|0|Que prémio entrega o Festival de Berlim?|Urso de Ouro|Águia de Ouro|Cisne de Ouro|Lobo de Ouro|O urso é o símbolo da cidade.
ECR|0|Que prémios portugueses de cinema têm o nome de uma atriz?|Prémios Sophia|Prémios Amália|Prémios Beatriz|Prémios Eunice|São entregues pela Academia Portuguesa de Cinema.
ECR|0|Como se chama a tabuleta que se bate no início de cada filmagem?|Claquete|Girafa|Grua|Travelling|O "clac" ajuda a sincronizar imagem e som.
ECR|0|Como se chama no cinema o microfone numa vara comprida?|Girafa|Cegonha|Flamingo|Avestruz|Quem a segura chama-se perchista.
ECR|0|Que nome se dá ao profissional que substitui o ator em cenas perigosas?|Duplo|Figurante|Contrarregra|Ponto|Há duplos especializados em quedas, fogo ou carros.
ECR|1|Que pano verde ou azul permite trocar o fundo de uma imagem?|Ecrã de recorte (croma)|Tela de projeção|Pano de boca|Reposteiro|Usa-se verde porque é uma cor distante da pele.
ECR|1|Em "Toy Story", que brinquedo é um patrulheiro espacial?|Buzz Lightyear|Woody|Rex|Slinky|O nome é uma homenagem ao astronauta Buzz Aldrin.
ECR|1|Em "Os Incríveis", como se chama a estilista dos fatos de super-herói?|Edna Moda|Violeta|Mirage|Helena|A voz original é do próprio realizador, Brad Bird.
ECR|1|Em "WALL-E", que planta mostra que a vida voltou?|Um pequeno rebento|Um cato florido|Um girassol|Uma orquídea|O rebento é guardado numa bota velha.
ECR|1|Em "Kung Fu Panda", em que trabalha o pai do Po?|Vende massa|Faz brinquedos|É ferreiro|Cultiva arroz|O pai do Po é um ganso.
ECR|1|Em "O Corcunda de Notre-Dame", onde vive Quasimodo?|Na torre da catedral|Num castelo|Numa gruta|Num moinho|A história baseia-se num romance de Victor Hugo.
ECR|1|Em "Os Aristogatos", em que cidade se passa a história?|Paris|Londres|Viena|Roma|É a história de uma gata e três gatinhos que herdam uma fortuna.
ECR|1|Em "101 Dálmatas", como se chama o pai dos cachorros?|Pongo|Roger|Lucky|Tramp|A mãe chama-se Perdita.
ECR|1|Em "A Dama e o Vagabundo", que prato comem juntos?|Esparguete|Pizza|Sopa|Gelado|O momento do fio de massa é um dos mais imitados.
ECR|1|Em "O Livro da Selva", que animal é Bagheera?|Uma pantera|Um tigre|Um urso|Uma cobra|O tigre da história é o Shere Khan.
ECR|1|Em "A Espada Era um Rei", que mago ensina o jovem Artur?|Merlin|Gandalf|Jafar|Rasputin|Merlin tem uma coruja chamada Arquimedes.
ECR|1|Em "Pocahontas", que animal é o Meeko?|Um guaxinim|Um esquilo|Um castor|Um texugo|O companheiro alado chama-se Flit.
ECR|1|Em "Hércules" da Disney, quem é o vilão de cabelo em chamas?|Hades|Zeus|Ares|Cronos|Na mitologia grega, Hades não é propriamente um vilão.
ECR|0|Que desenho animado checo tinha uma toupeira quase sem falas?|A Toupeira (Krtek)|O Pinguim Pingu|Calimero|Barbapapa|A personagem até viajou para o espaço num vaivém da NASA como mascote.
ECR|0|Que série suíça de plasticina tem um pinguim que "fala" noot noot?|Pingu|Pocoyo|Morph|Mio Mao|As personagens falam uma língua inventada.
ECR|1|Em "Pocoyo", que animal é a Pato?|Uma pata cor-de-rosa e amarela|Um elefante|Um cão|Um polvo|Pocoyo veste sempre de azul.
ECR|0|Que série de desenhos animados tinha um calimero com que na cabeça?|Meia casca de ovo|Um balde|Uma noz|Um dedal|O pintainho preto queixava-se de que o mundo era injusto.
ECR|1|Que porquinha cor-de-rosa adora saltar em poças de lama?|Peppa|Miss Piggy|Olívia|Babe|A série foi criada em Inglaterra.
ECR|1|Na "Patrulha Pata", como se chama o menino que lidera os cães?|Ryder|Marshall|Chase|Zuma|O Marshall é o dálmata bombeiro.
ECR|0|Que série de marionetas tinha um sapo apresentador, o Cocas?|Os Marretas|Rua Sésamo|Fraggle Rock|Os Amigos do Gaspar|O criador, Jim Henson, fez o primeiro Cocas com um casaco velho da mãe.
ECR|1|Na "Rua Sésamo", que monstro azul só pensa em bolachas?|O Monstro das Bolachas|Egas|Poupas|Gualter|Na versão original chama-se Cookie Monster.
ECR|0|Que programa infantil português tinha o boneco Vitinho a mandar dormir?|A mensagem de boa noite|O Jornal da Tarde|O Clube Disney|O Passeio dos Alegres|O Vitinho começou como mascote de uma marca de papas.
ECR|0|Que concurso português de cultura geral dá um milhão?|Quem Quer Ser Milionário|O Preço Certo|Joker|Uma Canção para Ti|O formato nasceu no Reino Unido.
ECR|0|Que concurso britânico de talentos revelou Susan Boyle?|Britain's Got Talent|The X Factor|The Voice|Pop Idol|O vídeo da primeira audição correu o mundo.
ECR|0|Que programa junta pessoas numa casa vigiada 24 horas por dia?|Big Brother|Survivor|The Voice|MasterChef|O nome vem do romance "1984".
ECR|0|Em que programa os jurados giram a cadeira se gostarem da voz?|The Voice|Ídolos|Got Talent|Dança com as Estrelas|As cadeiras viradas impedem de julgar pelo aspeto.
ECR|0|Que série tem os Lannister e um Trono de Ferro?|A Guerra dos Tronos|Vikings|The Witcher|Os Tudors|O trono é feito de espadas fundidas.
ECR|0|Que série mostra o dia a dia na casa senhorial dos Crawley?|Downton Abbey|The Crown|Bridgerton|Poldark|Foi filmada no castelo de Highclere.
ECR|0|Em que série há a frase "D'oh!"?|Os Simpsons|Family Guy|South Park|Futurama|A exclamação de Homer entrou no dicionário de Oxford.
ECR|0|Que série da Netflix tornou o xadrez moda, com Beth Harmon?|Gambito de Dama|Sherlock|Dark|Lupin|As vendas de tabuleiros dispararam.
ECR|0|Que série francesa tem um ladrão inspirado em Arsène Lupin?|Lupin|Os Fugitivos|Arsène|Cat's Eyes|O protagonista é interpretado por Omar Sy.
ECR|1|Em "Super Mario", qual é a profissão de Mario, segundo os jogos clássicos?|Canalizador|Pasteleiro|Carteiro|Bombeiro|No primeiro jogo era apresentado como carpinteiro.
ECR|0|Que forma inspirou o desenho do Pac-Man, segundo o seu criador?|Uma piza sem uma fatia|Uma lua|Uma boca de peixe|Um queijo|O criador é Toru Iwatani.
ECR|0|Que porco-espinho azul foi a mascote da Sega?|Sonic|Knuckles|Shadow|Spike|Os sapatos vermelhos foram inspirados em estrelas pop da altura.
ECR|0|Que jogo de 1978 fazia descer filas de extraterrestres?|Space Invaders|Galaga|Defender|Centipede|Os inimigos aceleram quando são menos, algo que começou por um limite da máquina.
ECR|0|Que brinquedo de bolso dos anos 90 pedia comida e carinho?|Tamagotchi|Furby|Ioiô|Walkman|O nome junta "ovo" e "relógio" em japonês e inglês.
ECR|1|No jogo "Angry Birds", que animais verdes roubam os ovos?|Porcos|Sapos|Lagartos|Ratos|Os porcos escondem-se em fortalezas frágeis.
DES|1|De que cor é o fundo da bandeira olímpica?|Branco|Azul|Amarelo|Preto|Pelo menos uma cor dos anéis ou do fundo está em cada bandeira nacional.
DES|0|Que animal foi a mascote dos Jogos Olímpicos de Moscovo 1980?|Um urso|Um lobo|Um alce|Uma águia|O urso Misha chorou na cerimónia de encerramento, num mosaico humano.
DES|0|Qual foi a primeira mascote olímpica oficial, em Munique 1972?|Um cão salsicha|Um gato|Um castor|Um pássaro|Chamava-se Waldi.
DES|0|Em que Jogos Olímpicos nasceu a corrida de estafeta da tocha?|Berlim 1936|Paris 1924|Londres 1908|Helsínquia 1952|A tradição foi mantida desde então.
DES|0|Que ave voava solta nas cerimónias olímpicas como sinal de paz?|Pombas|Andorinhas|Cegonhas|Gaivotas|Hoje usam-se representações simbólicas.
DES|0|Que metal é a maior parte de uma medalha de "ouro" olímpica?|Prata|Cobre|Latão|Bronze|O ouro é só uma camada fina por fora.
DES|0|No polo aquático, quem é o único que pode usar as duas mãos na bola?|O guarda-redes|O capitão|O defesa central|Ninguém|Os restantes têm de jogar com uma mão.
DES|0|Em que desporto existe o "líbero", com camisola de cor diferente?|Voleibol|Andebol|Basquetebol|Netball|O líbero é especialista em defesa e não pode servir nem rematar acima da rede.
DES|0|No andebol, quantos segundos se pode ter a bola na mão sem a driblar?|3|5|10|1|Também só se podem dar três passos com a bola na mão.
DES|0|No basquetebol, quantas faltas pessoais expulsam um jogador nas regras FIBA?|5|3|4|7|Na NBA são seis.
DES|1|Qual destes desportos usa uma rede mais alta que os jogadores?|Voleibol|Ténis|Ténis de mesa|Padel|A rede masculina tem 2,43 metros.
DES|0|Que desporto deve o nome a uma casa de campo inglesa de um duque?|Badminton|Croqué|Rugby|Squash|A casa chama-se Badminton House.
DES|0|Segundo a tradição, que jogo foi criado quando um rapaz agarrou a bola com as mãos?|Râguebi|Andebol|Futebol americano|Netball|O troféu do Mundial chama-se Webb Ellis, em honra do rapaz.
DES|0|Que país inventou a arte marcial do karaté, na ilha de Okinawa?|Japão|China|Coreia|Tailândia|"Karaté" significa "mão vazia".
DES|1|Em que país nasceu o muay thai, o boxe com cotovelos e joelhos?|Tailândia|Vietname|Camboja|Laos|Os lutadores fazem uma dança ritual antes do combate.
DES|0|Em que país nasceu o kendo, a esgrima com espadas de bambu?|Japão|China|Coreia|Índia|A espada de bambu chama-se shinai.
DES|1|De que cor é o cinto mais conhecido dos mestres de judo e karaté?|Preto|Azul|Amarelo|Verde|Nos graus mais altos o judo usa também cintos vermelhos e brancos.
DES|0|O que grita o praticante de karaté para concentrar a força?|Kiai|Ippon|Hajime|Dojo|O grito acompanha muitas vezes o golpe final.
DES|0|Como se chama a sala de treino das artes marciais japonesas?|Dojo|Tatami|Kimono|Ryokan|Dojo significa "lugar do caminho".
DES|0|No sumo, o que os lutadores atiram antes do combate para purificar o ringue?|Sal|Arroz|Água|Areia|Em alguns torneios gastam-se muitos quilos por dia.
DES|1|Em que desporto se diz "en garde" antes de começar?|Esgrima|Boxe|Judo|Ténis|Grande parte do vocabulário da esgrima é francês.
DES|0|Que desporto junta xadrez e boxe em assaltos alternados?|Chessboxing|Biatlo|Pentatlo|Padbol|Pode vencer-se por xeque-mate ou por KO.
DES|0|Em que país há corridas onde os maridos carregam as mulheres às costas?|Finlândia|Noruega|Estónia|Polónia|Em algumas provas o prémio é o peso da mulher em cerveja.
DES|0|Em que país nasceu o campeonato de tocar guitarra imaginária?|Finlândia|Japão|Reino Unido|Estados Unidos|Realiza-se na cidade de Oulu.
DES|0|Qual é o nome do taco usado para as pancadas curtas no green?|Putter|Driver|Wedge|Ferro 7|A pancada no green chama-se "putt".
DES|0|Que superfície tem pequenas covinhas para voar mais longe?|A bola de golfe|A bola de ténis|A bola de hóquei|O disco de gelo|As covinhas reduzem a resistência do ar.
DES|0|De que é feito o núcleo tradicional de uma bola de críquete?|Cortiça|Chumbo|Penas|Borracha mole|É envolta em fio e coberta de couro.
DES|1|De que cor são as bolas de ténis dos torneios atuais?|Amarelo-esverdeado|Branco|Laranja|Rosa|Passaram a ser assim para se verem melhor na televisão.
DES|0|Em que desporto há a bola "de penas" chamada volante, com quantas penas, tipicamente?|16|8|32|50|As melhores são de penas de ganso.
DES|0|Que corrida de vela ao estrangeiro dá o troféu chamado "America's Cup" ao nome de quê?|De um barco chamado America|De um rio|De uma cidade|De uma rainha|A escuna America venceu em 1851.
DES|0|Qual é a corrida de barcos a remo anual entre Oxford e que universidade?|Cambridge|Harvard|Durham|Yale|Disputa-se no rio Tamisa.
DES|0|Como se chama a corrida de cavalos inglesa famosa pelos chapéus do público?|Royal Ascot|Grand Derby de Paris|Palio|Melbourne Race|A família real costuma assistir.
DES|0|Em que país se corre a famosa corrida de ralis Dakar, nos últimos anos?|Arábia Saudita|Senegal|Argentina|Marrocos|A prova nasceu entre Paris e Dacar.
DES|0|Que corrida de 24 horas, em França, é famosa pelo arranque em que os pilotos corriam?|Le Mans|Mónaco|Daytona|Spa|Hoje o arranque é lançado.
DES|0|No ciclismo, como se chama ir atrás de outro para poupar forças?|Ir na roda|Ir em fuga|Fazer sprint|Atacar|Poupa-se muita energia ao fugir ao vento.
DES|0|O que se usa numa prova de pista de ciclismo que não têm os de estrada?|Sem travões|Sem pedais|Sem corrente|Sem selim|As bicicletas de pista têm roda fixa.
DES|0|Que ciclista belga era apelidado de "O Canibal"?|Eddy Merckx|Bernard Hinault|Miguel Induráin|Fausto Coppi|Ganhava quase tudo o que corria.
DES|0|Que piloto brasileiro morreu em Imola em 1994?|Ayrton Senna|Nelson Piquet|Rubens Barrichello|Emerson Fittipaldi|O acidente mudou a segurança na Fórmula 1.
DES|0|Que jogador francês deu uma cabeçada na final do Mundial de 2006?|Zidane|Henry|Ribéry|Vieira|Foi o último jogo da sua carreira.
DES|0|Que jogador de futebol foi também guarda-redes marcador de muitos golos, o brasileiro...|Rogério Ceni|Taffarel|Dida|Júlio César|Marcou mais de 100 golos, quase todos de livre ou penálti.
DES|0|Que guarda-redes colombiano ficou famoso pela defesa "escorpião"?|René Higuita|Carlos Valderrama|Óscar Córdoba|Faryd Mondragón|Defendeu com os calcanhares num jogo em Wembley.
DES|0|Que treinadora ou árbitra? Que árbitro italiano de careca ficou famoso mundialmente?|Pierluigi Collina|Howard Webb|Mark Clattenburg|Cüneyt Çakır|Apitou a final do Mundial de 2002.
DES|0|Que clube inglês é conhecido como os "Red Devils"?|Manchester United|Liverpool|Arsenal|Manchester City|O apelido inspira o diabo no emblema.
DES|0|Que clube espanhol tem o lema "Més que un club"?|Barcelona|Real Madrid|Valência|Sevilha|O lema está em catalão.
DES|0|Que clube italiano tem a alcunha "Velha Senhora"?|Juventus|Milan|Inter|Roma|O nome "Juventus" significa juventude, o que dá ironia à alcunha.
DES|1|Qual é a cor tradicional das camisolas da seleção dos Países Baixos?|Laranja|Azul|Vermelho|Verde|A cor vem da casa real de Orange.
DES|1|Que seleção de futebol é chamada "Azzurra"?|Itália|França|Argentina|Grécia|O azul era a cor da casa real de Saboia.
DES|1|Qual destas seleções veste listas azuis e brancas?|Argentina|Brasil|Alemanha|México|Chamam-lhe "Albiceleste".
DES|0|Que tenista espanhol é conhecido como o "Rei da Terra Batida"?|Rafael Nadal|Carlos Alcaraz|David Ferrer|Carlos Moyá|Ganhou Roland Garros 14 vezes.
DES|0|Que tenistas irmãs americanas dominaram o ténis feminino?|Serena e Venus Williams|Irmãs Pliskova|Irmãs Radwanska|Irmãs Sharapova|O pai foi o primeiro treinador.
DES|0|Que atleta jamaicano tem o apelido "Lightning Bolt"?|Usain Bolt|Asafa Powell|Yohan Blake|Carl Lewis|É o detentor de títulos olímpicos nos 100 e 200 metros.
DES|0|Que nadador americano ganhou oito ouros em Pequim 2008?|Michael Phelps|Mark Spitz|Ryan Lochte|Ian Thorpe|Bateu o recorde de sete ouros de Mark Spitz.
DES|0|Que ginasta americana tem vários movimentos com o seu nome?|Simone Biles|Nadia Comaneci|Gabby Douglas|Aly Raisman|Alguns só ela os fez em competição.
DES|0|Que ginasta soviética, muito jovem, encantou Munique 1972 com o sorriso?|Olga Korbut|Larisa Latynina|Nellie Kim|Vera Cáslavská|Trouxe milhares de crianças para a ginástica.
DES|1|Que desporto consiste em planar de um monte preso a uma asa de tecido?|Parapente|Rapel|Bungee|Rafting|Os pilotos aproveitam correntes de ar quente para subir.
DES|1|Que desporto consiste em saltar preso a um elástico?|Bungee jumping|Slackline|Parkour|Base jumping|Inspira-se num ritual de saltos da ilha de Pentecostes, em Vanuatu.
DES|1|Como se chama caminhar e equilibrar-se sobre uma fita esticada?|Slackline|Rapel|Trampolim|Parkour|A fita estica e balança, ao contrário do arame.
DES|1|Que desporto se faz a deslizar sobre a água puxado por uma lancha, com esquis?|Esqui aquático|Surf|Vela|Caiaque|O inventor, Ralph Samuelson, começou com tábuas, em 1922.
DES|1|No boccia, desporto paralímpico, que cor é a bola-alvo?|Branca|Vermelha|Azul|Verde|Portugal já ganhou várias medalhas paralímpicas na modalidade.
DES|1|Que desporto consiste em atirar um dardo contra o alvo de que altura do chão, ao centro?|1,73 m|1,00 m|2,50 m|0,90 m|O número 20 está no topo do alvo.
DES|1|Em que desporto se usa uma bola muito pesada que os jogadores atiram com o braço atrás?|Bowling|Croqué|Golfe|Bilhar|As bolas têm três buracos para os dedos.
COM|0|Que planta tem o nome mais antigo "ananás" e em que continente nasceu?|América do Sul|África|Ásia|Oceania|Colombo conheceu o fruto nas Caraíbas.
COM|1|Como se chama o ananás nos Açores, cultivado em estufas?|Ananás de São Miguel|Ananás da Terceira|Ananás do Pico|Ananás das Flores|Leva quase dois anos a amadurecer e usa fumo para florir por igual.
COM|0|Que se usa nas estufas açorianas para os ananases florirem ao mesmo tempo?|Fumo|Música|Luz azul|Água salgada|A descoberta terá sido feita por acaso.
COM|0|Que fruta tem as sementes a flutuar em gomos de um saco chamado arilo? A romã tem...|Muitos bagos com sementes|Um só caroço|Nenhuma semente|Duas sementes|A palavra granada vem precisamente do nome da romã.
COM|1|Qual destes frutos cresce debaixo da terra?|Amendoim|Castanha|Noz|Pistácio|As flores viram-se para o chão para formar o fruto.
COM|0|De que árvore se tira a noz-moscada e o macis?|Da moscadeira|Do caneleiro|Do cravo|Da nogueira|O macis é a capinha vermelha que envolve a semente.
COM|0|O caju cresce pendurado em que parte estranha?|Na ponta de um falso fruto|Dentro de uma vagem|Debaixo da terra|Num cacho como a uva|A casca da castanha de caju é irritante, por isso vende-se já descascada.
COM|0|Qual é o nome do fruto que tem um único caroço enorme e se chama "abacate" em náuatle?|Ahuacatl|Tomatl|Cacahuatl|Chilli|Também deu nome a guacamole.
COM|1|De que é feito o mel que as abelhas juntam?|Néctar das flores|Seiva de pinheiro|Pólen puro|Orvalho|Uma abelha produz só uma pequena colher na vida toda.
COM|1|Que inseto produz a geleia real para alimentar a rainha?|Abelha|Vespa|Formiga|Térmita|A rainha é alimentada só com ela.
COM|0|De que se faz a gelatina comum?|Colagénio de animais|Algas apenas|Leite|Milho|A versão vegetal usa agar-agar, de algas.
COM|0|De que é feito o agar-agar, usado para gelificar?|Algas vermelhas|Ossos de peixe|Casca de maçã|Sementes de linho|É muito usado no Japão e em laboratórios.
COM|0|Que alimento é feito da seiva de uma árvore, famoso no Canadá?|Xarope de ácer|Mel de cana|Melaço|Agave|São precisos cerca de 40 litros de seiva para um de xarope.
COM|1|De que animal vem o queijo de cabra?|Cabra|Vaca|Camela|Égua|Costuma ser mais branco que o de vaca.
COM|0|O leite de que animal se usa para fazer o kumis, bebida da Ásia Central?|Égua|Iaque|Rena|Camela|Fermenta e fica ligeiramente alcoólico.
COM|0|Qual é a cor natural do queijo "cheddar" sem corante?|Branco-creme|Laranja vivo|Verde|Azul|O tom laranja vem de um corante vegetal, o annatto.
COM|0|O que dá as veias azuis ao queijo "roquefort"?|Um bolor|Anil|Uma erva|Carvão|O roquefort amadurece em grutas.
COM|0|De que cidade italiana tem o nome o queijo "parmesão"?|Parma|Pádua|Palermo|Pisa|As rodas podem pesar quase 40 quilos.
COM|0|Que país produz o queijo "halloumi", que não derrete na grelha?|Chipre|Malta|Israel|Albânia|Come-se muitas vezes com melancia.
COM|1|Que massa italiana longa e fina significa "pequenos cordéis"?|Esparguete|Tagliatelle|Ravioli|Lasanha|Vem de "spago", que quer dizer fio.
COM|0|Que massa italiana significa "pequenas orelhas"?|Orecchiette|Conchiglie|Tortellini|Cannelloni|São típicas da região da Puglia.
COM|0|Que massa italiana recheada dizem que imita o umbigo de Vénus?|Tortellini|Ravioli|Pappardelle|Gnocchi|É muito ligada a Bolonha e Módena.
COM|0|O que é o "vinagre", segundo a origem francesa do nome?|Vinho azedo|Sumo velho|Leite coalhado|Água ácida|Vem de "vin aigre".
COM|0|Que condimento japonês é feito de soja e fermentado, usado em sopa?|Miso|Wasabi|Mirin|Nori|A sopa de miso come-se muitas vezes ao pequeno-almoço.
COM|0|Que é o "mirin" japonês?|Vinho de arroz doce para cozinhar|Vinagre de ameixa|Molho de peixe|Óleo de sésamo|Dá brilho aos pratos glaceados.
COM|0|Que molho tailandês é feito de peixe fermentado?|Nam pla|Sriracha|Tamarindo|Hoisin|O antigo garum romano era um parente distante.
COM|1|Que molho picante com um galo na garrafa leva o nome de uma cidade tailandesa?|Sriracha|Tabasco|Harissa|Sambal|A versão com o galo foi criada nos EUA por um imigrante vietnamita.
COM|0|Que molho picante americano tem o nome de um estado mexicano?|Tabasco|Chipotle|Jalapeño|Habanero|É envelhecido em barris.
COM|0|O que no picante provoca a sensação de ardor?|Capsaicina|Cafeína|Piperina|Mentol|O leite alivia mais do que a água.
COM|0|Que alimento contém a "piperina", que pica?|Pimenta-preta|Gengibre|Mostarda|Cebola|A pimenta-preta é um fruto seco.
COM|0|Qual destes é o botão de uma flor que comemos, muitas vezes em conserva?|Alcaparra|Azeitona|Pepino|Cebolinho|O fruto da planta também se come.
COM|1|Que legume é, na verdade, uma flor que ainda não abriu?|Alcachofra|Cenoura|Nabo|Rabanete|Se a deixarem, abre num grande cardo roxo.
COM|1|Qual destes legumes é um caule?|Espargo|Cenoura|Beterraba|Courgette|Os espargos brancos crescem tapados da luz.
COM|1|Que cor ganham os espargos quando crescem sem ver o sol?|Branco|Preto|Vermelho|Amarelo vivo|Sem luz não fabricam clorofila.
COM|0|Que legume os romanos já comiam e pode fazer a urina ficar rosada?|Beterraba|Couve|Alface|Nabo|O fenómeno só acontece a algumas pessoas.
COM|1|Qual é o nome do fruto roxo e brilhante usado na moussaka?|Beringela|Ameixa|Figo|Curgete|Em inglês dos EUA chama-se "eggplant" porque havia brancas e ovais.
COM|0|Que prato grego leva camadas de beringela e carne com molho branco?|Moussaka|Souvlaki|Spanakopita|Gyros|A versão com molho béchamel é do século XX.
COM|0|Que salgado grego é uma massa folhada com espinafres e queijo?|Spanakopita|Baklava|Dolma|Pita|"Spanaki" quer dizer espinafre.
COM|0|Que doce austríaco é massa fina enrolada com maçã?|Strudel|Crumble|Charlotte|Clafoutis|A massa deve ser tão fina que se leia um jornal através dela.
COM|0|Que doce francês é um pudim de cerejas com massa?|Clafoutis|Éclair|Madeleine|Macaron|Tradicionalmente as cerejas ficam com caroço.
COM|0|Que bolinho em forma de concha ficou célebre com um escritor, Proust?|Madeleine|Financier|Canelé|Scone|Bastou molhar um no chá para Proust recordar a infância.
COM|0|Que doce de Bordéus tem casca caramelizada e formato de pequena coluna?|Canelé|Macaron|Profiterole|Tuile|Leva rum e baunilha.
COM|1|Que bolinhos franceses coloridos são feitos com farinha de amêndoa?|Macarons|Madeleines|Muffins|Brownies|Têm um "pé" rendado na base.
COM|1|Que bolo americano de chocolate, quadrado, é húmido por dentro?|Brownie|Muffin|Donut|Cupcake|Diz a lenda que nasceu de um erro na cozinha.
COM|1|Que sobremesa americana tem um buraco no meio e se frita?|Donut|Waffle|Panqueca|Bagel|O buraco ajuda a cozer por igual.
COM|1|Que pão italiano achatado tem azeite e covinhas feitas com os dedos?|Focaccia|Pita|Naan|Chapati|As covinhas guardam o azeite.
COM|0|Que pão fino mexicano se faz de milho ou trigo?|Tortilha|Arepa|Injera|Lavash|No México, o milho é tratado com cal antes de moer.
COM|0|Que "pão" redondo de milho é típico da Venezuela e da Colômbia?|Arepa|Tamale|Empanada|Pupusa|Abre-se ao meio para rechear.
COM|0|Que prato mexicano é massa de milho cozida em folhas de milho?|Tamale|Burrito|Quesadilha|Nacho|Há receitas pré-hispânicas.
COM|1|Que comida de milho rebenta ao aquecer?|Pipocas|Flocos|Polenta|Broa|O grão explode porque a água lá dentro vira vapor.
COM|0|Como se chama a farinha de milho cozida em papas, típica do Norte de Itália?|Polenta|Sêmola|Cuscuz|Bulgur|Pode comer-se cremosa ou depois de grelhada.
COM|0|O cuscuz é feito principalmente de quê?|Sêmola de trigo|Arroz|Milho|Aveia|É típico do Norte de África.
COM|0|Que pão de milho português tem côdea rija e miolo denso?|Broa|Cacete|Bola|Regueifa|Acompanha bem o caldo verde.
COM|1|De que região é o doce "pastel de Tentúgal"?|Coimbra|Algarve|Açores|Trás-os-Montes|A massa é esticada até ficar quase transparente.
COM|1|Qual é o doce tradicional de Sintra feito com queijo fresco?|Queijada|Travesseiro|Pudim|Trouxa|Os travesseiros são outra especialidade da vila.
COM|0|Que doce conventual em forma de vagem é feito de ovos em Abrantes?|Palha de Abrantes|Ovos moles|Lampreia de ovos|Fio de ovos|A palha é feita de fios de ovos.
ART|0|Que pintor inglês ficou célebre pelo mar, pela luz e pelas tempestades?|Turner|Constable|Gainsborough|Hogarth|O seu retrato está na nota de 20 libras.
ART|0|Que pintor flamengo, "o Velho", enchia os quadros de aldeões?|Bruegel|Vermeer|Rubens|Frans Hals|Os filhos também foram pintores.
ART|0|Quem é o homem com a forquilha no quadro "American Gothic"?|Um agricultor|Um ferreiro|Um pescador|Um padeiro|Os modelos foram a irmã do pintor e o seu dentista.
ART|0|Que pintora americana ficou famosa por flores gigantes e ossos do deserto?|Georgia O'Keeffe|Mary Cassatt|Tamara de Lempicka|Joan Mitchell|Viveu muitos anos no Novo México.
ART|0|Que artista japonesa é famosa pelas bolinhas e salas de espelhos?|Yayoi Kusama|Yoko Ono|Mariko Mori|Takashi Murakami|Vive por opção num hospital psiquiátrico e sai para o seu estúdio.
ART|0|Que escultor francês desenhou o "Cristo Redentor" do Rio?|Paul Landowski|Rodin|Bartholdi|Maillol|A estátua tem cerca de 30 metros sem o pedestal.
ART|0|Quem esculpiu a Estátua da Liberdade?|Bartholdi|Eiffel|Rodin|Houdon|Gustave Eiffel desenhou a estrutura de ferro interior.
ART|0|Que escultura em Copenhaga representa uma personagem de Andersen?|A Pequena Sereia|O Soldadinho de Chumbo|O Patinho Feio|A Rainha da Neve|É bastante mais pequena do que muitos turistas esperam.
ART|0|Que monumento de Lisboa tem a forma de uma caravela com navegadores?|Padrão dos Descobrimentos|Torre de Belém|Arco da Rua Augusta|Elevador de Santa Justa|A figura da frente é o Infante D. Henrique.
ART|1|Que animal esculpido pode ver-se num canto da Torre de Belém?|Um rinoceronte|Um leão alado|Um golfinho|Um elefante|Lembra o rinoceronte que chegou a Lisboa em 1515.
ART|0|Que "moda" artística curvilínea, com flores, floresceu por volta de 1900?|Arte Nova|Arte Déco|Rococó|Bauhaus|Aveiro tem várias fachadas assim.
ART|0|Que arte japonesa conserta cerâmica partida com ouro?|Kintsugi|Ikebana|Sumi-e|Netsuke|A ideia é mostrar as cicatrizes em vez de as esconder.
ART|1|Qual é a arte japonesa dos arranjos de flores?|Ikebana|Origami|Kintsugi|Haiku|Valoriza o espaço vazio tanto como as flores.
ART|0|Que arte decorativa usa pedaços de vidro colorido unidos por chumbo?|Vitral|Mosaico|Esmalte|Tapeçaria|Muitas catedrais contavam histórias aos que não sabiam ler.
ART|0|Que tapeçaria medieval conta a conquista de Inglaterra em 1066?|A de Bayeux|A de Pastrana|A de Arras|A de Angers|Na verdade é um bordado com quase 70 metros.
ART|0|Que cidade espanhola guarda tapeçarias sobre as conquistas de Afonso V no Norte de África?|Pastrana|Toledo|Burgos|Salamanca|Há cópias em Guimarães.
ART|1|Qual é o nome do submarino do Capitão Nemo?|Nautilus|Titan|Argo|Poseidon|O nome serve também a um molusco com concha em espiral.
ART|0|Que escritora americana quase não saía de casa e deixou centenas de poemas na gaveta?|Emily Dickinson|Sylvia Plath|Louisa Alcott|Edith Wharton|Só uma pequena parte saiu em vida dela.
ART|1|Como se chama o pirata sem uma perna em "A Ilha do Tesouro"?|Long John Silver|Barba Negra|Capitão Gancho|Billy Bones|O papagaio dele chama-se Capitão Flint.
ART|1|Que personagem de "Alice" desaparece deixando só o sorriso?|O Gato de Cheshire|O Coelho Branco|A Lagarta|O Chapeleiro|O sorriso é a última coisa a desaparecer.
ART|0|Que compositor checo escreveu a "Sinfonia do Novo Mundo"?|Dvořák|Smetana|Janáček|Mahler|Neil Armstrong levou uma gravação para a Lua.
ART|0|Que compositor russo escreveu o "Voo do Moscardo"?|Rimsky-Korsakov|Mussorgsky|Borodin|Shostakovich|É famoso por ser tocado muito depressa.
ART|0|Que compositor inglês escreveu a suite "Os Planetas"?|Holst|Elgar|Britten|Vaughan Williams|A suite não inclui a Terra.
ART|1|Que cor se obtém ao juntar branco a vermelho?|Cor-de-rosa|Laranja|Roxo|Castanho|Juntar branco a uma cor chama-se fazer um "tom pastel" ou claro.
ART|1|Como se chama a tábua onde o pintor mistura as tintas?|Paleta|Cavalete|Espátula|Moldura|Também chamamos "paleta" a um conjunto de cores.
ART|1|Que suporte de madeira segura a tela enquanto se pinta?|Cavalete|Estirador|Tripé de foto|Bastidor|A palavra é um diminutivo de cavalo.
ART|0|Que pintor holandês pintou "A Leiteira"?|Vermeer|Rembrandt|Jan Steen|Pieter de Hooch|São-lhe atribuídos menos de 40 quadros.
ART|0|Em que posição Miguel Ângelo pintou o teto da Capela Sistina?|De pé, com a cabeça para trás|Deitado de costas|Sentado numa cadeira|De joelhos|Queixou-se disso num poema com um desenho de si próprio.
ART|0|Que rei francês levou Leonardo da Vinci para França?|Francisco I|Luís XIV|Henrique IV|Carlos Magno|Leonardo viveu os últimos anos perto do castelo de Amboise.
ECR|0|Que filme usou pela primeira vez o efeito "bullet time" de forma famosa?|Matrix|Blade Runner|Tron|O Exterminador 2|Várias câmaras disparavam em sequência à volta do ator.
ECR|0|Em "O Padrinho", que animal aparece cortado na cama de um produtor?|Um cavalo|Um cão|Um boi|Um porco|A cabeça usada era verdadeira, obtida num matadouro.
ECR|0|Que ator de "O Padrinho" pôs algodão nas bochechas para o teste do papel?|Marlon Brando|Al Pacino|Robert Duvall|James Caan|Queria parecer um buldogue.
ECR|0|Que realizador de "Pulp Fiction" também aparece a representar nos próprios filmes?|Quentin Tarantino|Martin Scorsese|Ridley Scott|David Lynch|Antes de realizar trabalhou num clube de vídeo.
ECR|0|Que realizador fez "2001: Odisseia no Espaço"?|Stanley Kubrick|Ridley Scott|George Lucas|Andrei Tarkovsky|O filme saiu antes de o homem chegar à Lua.
ECR|1|Que robô dourado fala muitas línguas em "Guerra das Estrelas"?|C-3PO|R2-D2|BB-8|K-2SO|Diz conhecer mais de seis milhões de formas de comunicação.
ECR|0|Como se chama a nave de Han Solo?|Falcão Milenar|Estrela da Morte|Enterprise|Nostromo|O contorno terá sido inspirado num hambúrguer.
ECR|0|Que personagem de "O Senhor dos Anéis" foi feita com captura de movimentos de Andy Serkis?|Gollum|Legolas|Gimli|Saruman|Serkis também deu movimento a King Kong.
ECR|1|Em "Harry Potter", qual é o desporto jogado em vassouras?|Quidditch|Xadrez mágico|Duelo|Torneio dos Três|Hoje há equipas reais que o jogam, sem voar.
ECR|1|Que forma tem a cicatriz de Harry Potter?|Raio|Estrela|Lua|Cruz|A autora disse que queria um sinal fácil de desenhar.
ECR|0|Que ator faz de Wolverine na saga "X-Men"?|Hugh Jackman|Chris Evans|Ryan Reynolds|Russell Crowe|Não foi a primeira escolha para o papel.
ECR|0|Que ator faz de Homem de Ferro no universo Marvel?|Robert Downey Jr.|Chris Hemsworth|Mark Ruffalo|Tom Hiddleston|A frase final do primeiro filme foi em parte improvisada.
ECR|1|Qual é o planeta natal do Super-Homem?|Krypton|Vulcano|Marte|Asgard|A kriptonite é o que mais o enfraquece.
ECR|0|Que série de ficção científica tem a frase "Audaciosamente indo onde ninguém foi"?|Star Trek|Galáctica|Babylon 5|Stargate|A nave chama-se Enterprise.
ECR|0|Que série dos anos 90 tinha agentes a investigar o paranormal, Mulder e Scully?|Ficheiros Secretos|Twin Peaks|CSI|Buffy|O lema era "A verdade anda por aí".
ECR|0|Que série de David Lynch pergunta "Quem matou Laura Palmer?"|Twin Peaks|Lost|Dark|Broadchurch|A dúvida prendeu o público no início dos anos 90.
ECR|0|Que telenovela brasileira foi a primeira a passar em Portugal, em 1977?|Gabriela|O Astro|Roque Santeiro|Escrava Isaura|Consta que o país parava para a ver.
ECR|0|Que primeira telenovela portuguesa estreou em 1982?|Vila Faia|Origens|Chuva na Areia|Palavras Cruzadas|Foi um enorme êxito na RTP.
ECR|0|Na série "Friends", como se chama o café onde se juntam?|Central Perk|MacLaren's|Monk's|Luke's|O sofá laranja tornou-se um símbolo.
ECR|1|Como se chama o livro desenhado que mostra um filme plano a plano antes de filmar?|Storyboard|Guião|Genérico|Claquete|Os estúdios Disney popularizaram-no nos anos 30.
ECR|0|Como se chama a lista de nomes que passa no fim de um filme?|Genérico|Guião|Cartaz|Trailer|Alguns filmes escondem cenas depois dela.
ECR|0|Porque se chama "trailer" à apresentação de um filme?|Passava depois do filme|Era levada num reboque|Era o nome do inventor|Vinha com o bilhete|"Trail" significa ir atrás.
ECR|0|Quantas imagens por segundo tem o cinema tradicional?|24|12|50|100|Na televisão europeia usam-se 25.
DES|0|No futevólei, que parte do corpo não se pode usar?|As mãos|A cabeça|O peito|Os pés|Nasceu nas praias do Rio de Janeiro.
DES|1|Que peça de xadrez é a mais poderosa?|A rainha|O rei|A torre|O bispo|A rainha só ganhou esse poder no final da Idade Média.
DES|1|No xadrez, o que acontece a um peão que chega ao fim do tabuleiro?|É promovido|Sai do jogo|Volta ao início|Fica preso|Quase sempre é trocado por uma rainha.
DES|0|Que campeão russo de xadrez perdeu contra o computador Deep Blue em 1997?|Kasparov|Karpov|Kramnik|Spassky|Foi um marco na inteligência artificial.
DES|1|No jogo das damas, como se chama a peça que chega ao fim do tabuleiro?|Dama|Torre|Rainha-mãe|Peão duplo|Passa a poder andar para trás.
DES|1|No dominó tradicional, quantas peças tem o jogo completo?|28|21|32|52|Vão do duplo zero ao duplo seis.
DES|1|Quantas cartas tem um baralho francês, sem jokers?|52|40|48|56|A sueca portuguesa usa só 40.
DES|1|Num dado comum, quanto somam duas faces opostas?|7|6|8|5|O 1 está do lado oposto ao 6.
DES|0|Que professor de arquitetura húngaro inventou um cubo de cores famoso?|Ernő Rubik|László Bíró|Dénes Gábor|John von Neumann|Demorou cerca de um mês a resolver o próprio cubo.
DES|0|Em que jogo de mesa se descobre o assassino, a arma e o local?|Cluedo|Risco|Trivial|Party|Nos EUA chama-se Clue.
DES|1|Em que jogo se conquistam territórios num mapa com dados?|Risco|Scrabble|Cluedo|Damas|O criador foi um realizador de cinema francês.
DES|0|Que jogo de palavras foi inventado por um arquiteto desempregado, Alfred Butts?|Scrabble|Boggle|Pictionary|Tabu|Contou letras em jornais para definir os pontos.
DES|0|Que brinquedo dinamarquês deve o nome a "brincar bem"?|Lego|Playmobil|Meccano|Duplo Brio|A empresa começou a fazer brinquedos de madeira.
DES|1|O que o ioiô faz quando "dorme" na ponta do fio?|Gira sem subir|Muda de cor|Faz barulho|Para de rodar|É o truque base de muitos outros.
DES|0|Nos dardos ou no tiro, como se diz acertar mesmo no centro?|Fazer mosca|Fazer um strike|Fazer um ás|Fazer um eagle|Em inglês o centro do alvo é o "olho do touro".
DES|0|No atletismo, como se chama o atleta que marca o ritmo nas provas longas?|Lebre|Gato|Raposa|Galgo|Muitas vezes abandona a meio da prova.
DES|0|No salto em comprimento, onde aterra o atleta?|Numa caixa de areia|Num colchão|Na água|Na relva|A marca conta a partir do ponto mais próximo da tábua.
DES|1|No salto em altura, o que acontece se a barra cair?|A tentativa é nula|Conta na mesma|Repete logo|Ganha um ponto|Três falhas seguidas eliminam o atleta.
DES|0|Que lançamento do atletismo usa um prato achatado?|Disco|Peso|Martelo|Dardo|Já se lançava na Grécia antiga.
DES|1|Que prova se corre com um testemunho por quatro atletas?|Estafeta|Maratona|Barreiras|Marcha|A passagem tem de ser feita numa zona marcada.
DES|0|Na marcha atlética, o que não se pode fazer?|Ter os dois pés no ar|Balançar os braços|Olhar para trás|Beber água|Há juízes a vigiar a técnica.
DES|1|Que desporto se faz em cavalos, com saltos e acrobacias sobre o dorso?|Volteio|Polo|Turfe|Tourada|O cavalo anda em círculo, guiado por uma corda.
DES|0|Em que modalidade se distinguiu a portuguesa Telma Monteiro?|Judo|Taekwondo|Esgrima|Ginástica|Ganhou bronze no Rio 2016.
DES|0|Que ciclistas portugueses ganharam ouro na pista em Paris 2024 na madison?|Iúri Leitão e Rui Oliveira|Rui Costa e João Almeida|Ivo Oliveira e Nelson Oliveira|António Morgado e Daniel Lima|Foi a primeira medalha de ouro portuguesa no ciclismo.
DES|1|No basquetebol, como se chama meter a bola no cesto por cima, com a mão no aro?|Afundanço|Gancho|Ressalto|Passe picado|A NBA tem um concurso só para isto.
DES|0|No ciclismo, o que é a "fuga"?|Sair à frente do pelotão|Desistir da prova|Cair numa curva|Trocar de bicicleta|Muitas fugas são apanhadas perto da meta.
DES|1|No futebol, o que é um "autogolo"?|Marcar na própria baliza|Marcar de penálti|Marcar do meio-campo|Golo anulado|Conta para a equipa adversária.
DES|1|Quantas cordas rodeiam normalmente um ringue de boxe?|Quatro|Duas|Seis|Uma|Os cantos neutros são usados durante a contagem.
DES|0|Qual é a cor da luz que indica um toque válido de um dos lados na esgrima?|Vermelha ou verde|Azul ou amarela|Roxa ou branca|Laranja ou preta|A luz branca assinala um toque fora da zona válida.
COM|1|Que fruto tem uma "coroa" de folhas no topo e casca aos losangos?|Ananás|Manga|Coco|Papaia|Pode plantar-se a coroa e nasce um novo pé.
COM|1|De que árvore se colhem as azeitonas?|Oliveira|Sobreiro|Amendoeira|Nogueira|Algumas oliveiras portuguesas têm mais de mil anos.
COM|1|Que fruto grande e laranja se enche de luz no Halloween?|Abóbora|Melão|Beringela|Pepino|Nos EUA cultivam-se abóboras gigantes de centenas de quilos.
COM|0|De que é feito o doce de chila, muito usado em doçaria conventual?|De um tipo de abóbora|De figo|De marmelo|De pera|Os fios parecem cabelo de anjo.
COM|1|De que fruto se faz a marmelada?|Marmelo|Maçã|Pera|Pêssego|A palavra inglesa "marmalade" veio daqui, mas lá é de citrinos.
COM|0|Que fruta laranja muito mole se come no outono e pode "travar" a boca?|Dióspiro|Nêspera|Alperce|Tangerina|Os taninos das frutas verdes dão a sensação de secura.
COM|1|Que fruto seco se apanha em ouriços cheios de picos?|Castanha|Noz|Avelã|Bolota|Antes da batata era um alimento base em muitas zonas.
COM|0|Que fruto era usado em muitas zonas para fazer pão e alimentar porcos ibéricos?|Bolota|Castanha-d'água|Pinhão|Alfarroba|O presunto de bolota vem de porcos criados em montado.
COM|0|A palavra "quilate" vem das sementes de que árvore?|Alfarrobeira|Oliveira|Amendoeira|Pinheiro|Os gregos chamavam "keration" ao grão.
COM|0|De que planta vem a pinha que dá pinhões?|Pinheiro-manso|Cipreste|Cedro|Sobreiro|Os pinhões demoram três anos a amadurecer.
COM|0|Qual é o nome do fungo muito caro que se procura com cães ou porcos?|Trufa|Cogumelo-ostra|Shiitake|Portobello|Crescem debaixo da terra, junto a raízes.
COM|1|O que é um cogumelo?|Um fungo|Um legume|Uma raiz|Uma semente|Está mais próximo dos animais que das plantas.
COM|0|Que fermento faz o pão crescer e é um ser vivo?|Levedura|Bactéria do iogurte|Bolor|Amido|A levedura liberta dióxido de carbono.
COM|0|Que gás faz as bolhas no pão e no champanhe?|Dióxido de carbono|Oxigénio|Hélio|Azoto|No pão, o álcool evapora-se no forno.
COM|0|Que parte do ovo faz o merengue?|A clara|A gema|A casca|A membrana|Uma gota de gema estraga a montagem das claras.
COM|1|O que mantém a maionese unida, vindo do ovo?|A lecitina da gema|A casca|A clara crua|O sal|É um emulsionante que junta óleo e água.
COM|0|Que acontece à maçã cortada que fica castanha?|Oxida|Apodrece logo|Fermenta|Queima|Um pouco de sumo de limão atrasa a mudança.
COM|0|Que fruta liberta um gás que amadurece outras à volta?|Maçã|Limão|Uva|Morango|O gás é o etileno.
COM|1|Que fruto seco é uma "semente" que se mastiga na Nutella?|Avelã|Noz|Caju|Pistácio|A Turquia é um grande produtor de avelãs.
COM|0|A Nutella nasceu em Itália quando faltava que ingrediente?|Cacau|Açúcar|Leite|Manteiga|As avelãs ajudavam a render o pouco cacau.
COM|1|Que país é famoso pelos pralinés e bombons recheados?|Bélgica|Grécia|Noruega|Irlanda|O praliné foi criado por um pasteleiro de Bruxelas.
COM|0|O nome "hambúrguer" vem de que cidade?|Hamburgo|Berlim|Humber|Harburg|"Burger" nada tem a ver com presunto ("ham").
COM|0|Que sopa fria russa ou ucraniana é vermelha graças à beterraba?|Borsch|Solyanka|Okroshka|Shchi|Há versões quentes e frias.
COM|0|Que prato italiano de sobremesa significa "nata cozida"?|Panna cotta|Zabaione|Semifreddo|Affogato|Leva gelatina para ficar firme.
COM|1|Como se chama o gelado "afogado" em café?|Affogato|Frappé|Granita|Tiramisu|"Affogato" quer dizer afogado.
COM|0|Que sobremesa gelada italiana é de gelo raspado com sabor a fruta?|Granita|Sorvete|Gelato|Cassata|É muito popular na Sicília.
COM|0|Que doce japonês leva pasta de feijão dentro de duas panquecas?|Dorayaki|Mochi|Wagashi|Taiyaki|É o doce favorito do gato Doraemon.
COM|0|Que fruta japonesa quadrada se vende como oferta?|Melancia|Maçã|Pera|Laranja|Crescem dentro de caixas de vidro.
COM|0|Que carne japonesa é famosa pelo marmoreado de gordura?|Wagyu|Iberico|Angus|Charolesa|Kobe é um dos tipos mais conhecidos.
COM|0|O que é o "kefir"?|Leite fermentado|Queijo fresco|Pão azedo|Sumo de couve|Faz-se com "grãos" que são colónias de micróbios.
`;
