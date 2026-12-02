// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Tradução escrita para o Atlas.";
const L = (b, a, z) => Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `Virgílio, <i>Eneida</i> ${b}.${a}${z > a ? `–${z}` : ''} (The Latin Library). ${AT}`;
const poem = (b, a, z, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${L(b, a, z).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(VG(b, a, z))}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "A Eneida: Livros 4 a 12", sub: "Dido, o mundo dos mortos, a Itália e o duelo final",
    body: `
      <p class="lede">A segunda metade da Eneida exigida segue Eneias de Cartago, onde ele deixa Dido, até o mundo dos mortos, onde vê o futuro de Roma, e até o Lácio, onde precisa lutar por ele.</p>
      <p>A linha vermelha no mapa é o caminho dos Livros 4 a 7: de Cartago (Livro 4) de volta à Sicília (Livro 5), a Cumas, perto de Nápoles, onde a Sibila o conduz ao mundo dos mortos (Livro 6), e costa acima até a foz do Tibre (Livro 7). Ali o rei latino Latino lhe oferece a filha Lavínia, e Turno, rei dos rútulos em Ardea, que esperava casar-se com ela, vai à guerra. Os Livros 7–12 são essa guerra: a metade <i>Ilíada</i> do poema.</p>
      <p>As leituras exigidas (CED Unidade 5) são sete: Dido apaixonada e o boato que o espalha (4.74–89, 165–197); a discussão (4.305–361); a sombra de Dido e o desfile dos futuros romanos (6.450–476, 788–800, 847–853); Latino, Turno e Camila (7.45–58, 783–792, 803–817); a infância de Camila (11.532–594); a reconciliação de Juno (12.791–828, em parte); e o duelo final (12.919–952).</p>
      <p>Dois fios percorrem essas leituras. Um é <b>${la('pietas')}</b> contra <b>${la('furor')}</b>: o dever para com os deuses e a missão contra a paixão, a de Dido e, por fim, a do próprio Eneias. O outro é o custo de Roma: cada leitura pesa o que a missão tira das pessoas (uma rainha, uma guerreira, um rei derrotado) contra o que ela constrói.</p>`,
    cam: { target: geoAt(12.6, 39.6, 0), az: 0, el: 62, dist: 30 }, lit: 'road', look: {}, scene: 'map',
    fig: "De Cartago ao Lácio",
  },
  {
    kicker: '5.1', title: "Dido apaixonada; a cidade para", sub: "Eneida 4.74–89",
    body: `
      <p class="lede">Vênus fez Dido se apaixonar por Eneias. O Livro 4 mostra o amor como ferida e fogo, e mostra o que ele faz com o trabalho de uma rainha.</p>
      ${poem(4, 74, 79, "Agora ela leva Eneias consigo pelo meio das muralhas e lhe mostra a riqueza sidônia e a cidade já pronta; começa a falar e se detém no meio da voz; agora, ao declinar o dia, procura os mesmos banquetes e, desvairada, pede de novo para ouvir os trabalhos de Troia, e de novo fica pendente dos lábios de quem fala.")}
      <p>Observe os verbos: ${la("incipit effari mediaque in voce resistit")}, ela começa a falar e para no meio; ${la("iterum … iterum")}, de novo e de novo, ela pede para ouvir a história dele. ${la('demens')}, “fora de si”, é o juízo do poeta.</p>
      ${poem(4, 86, 89, "As torres começadas não se erguem mais, os jovens não treinam armas nem preparam portos ou ameias seguras para a guerra: as obras ficam suspensas, interrompidas, as enormes ameaças das muralhas e o guindaste nivelado com o céu.")}
      <p>A figura mostra os versos 86–89: as torres estão meio construídas, os jovens se afastam do treino e o guindaste (vermelho), ${la("aequata machina caelo")}, fica parado. Note a <b>anáfora</b> de ${la("non … non")} e o adiamento do sujeito: ${la("pendent opera interrupta")}, as obras <i>pendem</i>, interrompidas. A rainha que no Livro 1 era ${la("instans operi regnisque futuris")} (1.504), empenhada em sua obra, parou. O amor, neste poema, é uma ameaça a uma cidade.</p>
      <p><i>Na prova:</i> “Os versos 86–89 mostram principalmente …” (o efeito do amor de Dido sobre Cartago) e “${la('demens')} (verso 78) sugere …” (que ela está fora de seu juízo).</p>`,
    cam: { target: [ST.city, 3, 0], az: -10, el: 14, dist: 42 }, lit: 'crane', look: {}, scene: 'city',
    fig: "As torres inacabadas",
  },
  {
    kicker: '5.1', title: "Fama: o monstro Boato", sub: "Eneida 4.165–197",
    body: `
      <p class="lede">Numa tempestade, Dido e Eneias se abrigam na mesma caverna, e a terra e Juno dão o sinal de um casamento. Dido o chama de casamento; o Boato o espalha.</p>
      ${poem(4, 169, 172, "Aquele dia foi a primeira causa de morte e o primeiro dos males; pois Dido não se comove com a aparência nem com a reputação, nem planeja agora um amor secreto: ela o chama de casamento; com esse nome cobriu sua culpa.")}
      ${poem(4, 173, 177, "De imediato o Boato percorre as grandes cidades da Líbia, o Boato, um mal do qual nenhum outro é mais veloz: vive do movimento e ganha força ao andar, pequena a princípio, por medo, logo se ergue no ar, e caminha pela terra e esconde a cabeça entre as nuvens.")}
      <p>Virgílio faz do boato uma <b>personificação</b> e depois um monstro (vermelho na figura). Ela cresce enquanto se move (${la("viresque adquirit eundo")}), começando ${la('parva')} e terminando com a cabeça nas nuvens. Seu corpo é coberto de olhos, línguas, bocas e ouvidos, tantos quantos são suas penas:</p>
      ${poem(4, 181, 183, "um monstro horrível, enorme, que tem sob o corpo tantos olhos vigilantes quantas são as penas (coisa admirável de dizer), tantas línguas, tantas bocas soam, tantos ouvidos ela apura.")}
      <p>O verso 181 se escande com quatro espondeus, pesado como o monstro que nomeia (e duas elisões, ${la("monstr(um) horrend(um) ingens")}):</p>
      ${scanned('4.181')}
      <p>Ela é ${la("tam ficti pravique tenax quam nuntia veri")}, “tão apegada ao falso e ao perverso quanto mensageira da verdade” (188), e canta ${la("facta atque infecta")}, coisas feitas e não feitas (190): que os dois amantes passam o inverno no luxo, ${la("regnorum immemores")}, esquecidos de seus reinos. Ela voa até Iarbas, o rei africano que Dido recusou, e a prece dele traz Júpiter para a história.</p>`,
    cam: { target: [ST.fama, 3, 0], az: 0, el: 10, dist: 36 }, lit: 'fama', look: {}, scene: 'fama',
    fig: "Fama, olhos e línguas",
  },
  {
    kicker: '5.2', title: "Dido e Eneias: dois discursos", sub: "Eneida 4.305–361",
    body: `
      <p class="lede">Júpiter envia Mercúrio para ordenar que Eneias parta por mar. Dido fica sabendo antes que ele lhe conte e o confronta. Os dois discursos são a discussão mais famosa do poema.</p>
      ${poem(4, 305, 308, "Esperaste também, pérfido, poder esconder tão grande crime e partir da minha terra em silêncio? Nem o nosso amor te retém, nem a mão direita outrora dada, nem Dido, que morrerá de morte cruel?")}
      <p><b>Dido</b> (a folha da esquerda; as linhas vermelhas terminam em perguntas) argumenta numa tempestade de <b>perguntas retóricas</b> e súplicas. Ela o chama de ${la('perfide')}; implora ${la("per ego has lacrimas dextramque tuam … per conubia nostra, per inceptos hymenaeos")} (314–316), com a <b>anáfora</b> de ${la('per')}, “por estas lágrimas e por tua mão direita … por nosso casamento, pelas núpcias começadas”. Ela termina com o desejo de um filho: ${la("si quis mihi parvulus aula luderet Aeneas")}, se ao menos um pequeno Eneias brincasse em seu palácio.</p>
      ${poem(4, 340, 347, "Se os fados me permitissem conduzir a vida segundo meus próprios auspícios e resolver minhas preocupações por minha própria vontade, eu estaria cuidando primeiro da cidade de Troia e das queridas relíquias do meu povo, os altos tetos de Príamo estariam de pé, e com minha própria mão eu teria erguido um Pérgamo renascido para os vencidos. Mas agora Apolo Grineu ordenou que eu tome a grande Itália, os oráculos da Lícia ordenaram a Itália: este é o meu amor, esta a minha pátria.")}
      <p><b>Eneias</b> (a folha da direita; as linhas azuis apelam ao destino, aos deuses, à Itália) responde ${la('pauca')}, poucas palavras, ${la("Iovis monitis")}, “pelos avisos de Júpiter”, mantendo os olhos imóveis. Ele nunca a nega (${la("numquam, regina, negabo promeritam")}), mas nega que isso fosse um casamento (${la("nec coniugis umquam praetendi taedas")}). Seu argumento repousa no destino: Apolo, a sombra do pai, a herança do filho, o próprio Mercúrio. ${la("hic amor, haec patria est")}: seu amor é a Itália. As últimas palavras são um meio verso, ${la("Italiam non sponte sequor")}: “Não é por vontade própria que busco a Itália”.</p>
      <p>Ele é frio ou cumpridor do dever? A redação do AP muitas vezes pede que você julgue. Evidência de dever: as ordens dos deuses, ${la("curam sub corde premebat")} (332), ele reprimia a dor no coração. Evidência de frieza: seu ${la("pro re pauca loquar")} diante da torrente de sentimento dela. Uma boa redação usa as duas.</p>`,
    cam: { target: [ST.speech, 5.4, 0], az: 0, el: 6, dist: 36 }, lit: 'didoSpeech', look: {}, scene: 'speech',
    fig: "Dois discursos lado a lado",
  },
  {
    kicker: '5.3', title: "A sombra de Dido", sub: "Eneida 6.450–476",
    body: `
      <p class="lede">No mundo dos mortos, entre os que morreram de amor, Eneias vê Dido, com a ferida ainda fresca. Agora ele fala com emoção; agora ela se cala.</p>
      ${poem(6, 450, 455, "Entre eles, a fenícia Dido, recém-saída da ferida, vagava pela grande floresta; assim que o herói troiano parou perto dela e a reconheceu, tênue entre as sombras, como se vê, ou se julga ter visto, a lua nascendo entre as nuvens no começo do mês, deixou cair lágrimas e lhe falou com doce amor:")}
      <p>O <b>símile</b> da lua nova, vista, ou apenas imaginada, entre as nuvens, deixa Dido tênue e incerta, uma sombra. Eneias (azul) chora e suplica: ${la("invitus, regina, tuo de litore cessi")}, “contra a vontade, rainha, deixei tua praia” (460), eco de um verso de Catulo, e culpa ${la("iussa deum")}, as ordens dos deuses.</p>
      ${poem(6, 469, 474, "Ela, de rosto desviado, mantinha os olhos fixos no chão, e não se move mais no semblante com o discurso que ele iniciara do que se fosse sílex duro ou rocha marpésia. Por fim, arrancou-se e fugiu, hostil, para o bosque sombrio, onde seu antigo marido Siqueu responde às suas preocupações e iguala o seu amor.")}
      <p>Na figura, Dido (vermelho) se vira e entra no bosque, rumo a Siqueu. A cena inverte o Livro 4: lá era ele quem ${la("immota tenebat lumina")}, mantendo os olhos imóveis (4.331–332), e ela quem suplicava; aqui ela é pedra. O verso 469 se escande:</p>
      ${scanned('6.469')}
      <p>Note ${la('inimica')}: ela foge como inimiga. O silêncio de Dido é a resposta que o poema dá à desculpa dele, e Eneias ${la("prosequitur lacrimis longe et miseratur euntem")}: a segue de longe com lágrimas e se compadece dela enquanto parte.</p>`,
    cam: { target: [ST.shade + 1, 2.4, 0], az: 0, el: 16, dist: 34 }, lit: 'didoShade', look: {}, scene: 'shade',
    fig: "Dido se afasta",
  },
  {
    kicker: '5.3', title: "O desfile dos heróis: “lembra-te, romano”", sub: "Eneida 6.788–800, 847–853",
    body: `
      <p class="lede">Aeneas’s father Anchises shows him the souls waiting to be born as Romans: kings, generals, and at the center Augustus.</p>
      ${poem(6, 791, 795, "Este é o homem, este é aquele que tantas vezes ouves ser-te prometido, Augusto César, filho de um deus, que fundará de novo uma era de ouro no Lácio, pelos campos outrora governados por Saturno, e estenderá seu império além dos garamantes e dos indianos;")}
      <p>In the figure the future Romans file past (paper), Augustus among them in red. Vergil gives him the language of myth: ${la("aurea … saecula")}, a <b>golden age</b> again in the land where Saturn ruled, an empire past the stars and the sun’s path. This is the poem at its most Augustan: Vergil wrote under the patronage of Maecenas, Augustus’s adviser.</p>
      <p>The parade ends with a definition of Rome. Others (the Greeks) will sculpt bronze and marble, plead cases and map the stars better:</p>
      ${poem(6, 851, 853, "tu, romano, lembra-te de governar os povos com poder (estas serão as tuas artes), de impor um costume à paz, de poupar os vencidos e de vencer pela guerra os soberbos.")}
      ${scanned('6.853')}
      <p>The four “arts” are the plaques in the figure. The last pair, ${la("parcere subiectis et debellare superbos")}, sets mercy against conquest in perfect balance (<b>parallelism</b>; two infinitives, each with its object). Hold on to it: at the end of the poem, Aeneas faces a conquered enemy who begs to be spared.</p>`,
    cam: { target: [ST.parade, 2.4, 0], az: -8, el: 16, dist: 42 }, lit: 'artes', look: {}, scene: 'parade',
    fig: "As artes de Roma",
  },
  {
    kicker: '5.4', title: "O Lácio: Latino, Turno e Camila", sub: "Eneida 7.45–58, 783–792, 803–817",
    body: `
      <p class="lede">Book 7 opens the second half with a second invocation and introduces the people of Italy: an old king, a proud rival and a warrior woman.</p>
      ${poem(7, 45, 49, "O rei Latino, já idoso, governava os campos e as cidades numa longa paz. Dizem que nasceu de Fauno e da ninfa laurentina Marica; Pico foi pai de Fauno, e ele te nomeia, Saturno, como seu progenitor; tu és o primeiro fundador do sangue.")}
      <p>Latinus has no son; his only daughter, Lavinia, is courted by many, ${la("ante alios pulcherrimus omnis Turnus")}, “Turnus most handsome before all others,” favored by the queen. But portents of the gods stand in the way (7.58).</p>
      <p>In the catalogue of Italian warriors, Turnus (blue) is ${la("toto vertice supra")}, taller by a whole head, his helmet crested with the <b>Chimaera</b> breathing fire, and his shield showing <b>Io</b>, the girl loved by Jupiter and turned into a heifer, hated and hounded by Juno: images of fire and of Juno’s anger, both apt. The catalogue ends with Camilla (red):</p>
      ${poem(7, 805, 811, "uma mulher guerreira, não daquelas que acostumaram as mãos femininas à roca de Minerva ou aos cestos de lã, mas uma donzela, endurecida para suportar batalhas e superar os ventos na velocidade dos pés. Voaria sobre as pontas de trigo não ceifado sem ferir as tenras espigas em seu curso, ou caminharia pelo meio do mar, suspensa na onda inchada, sem molhar as plantas ligeiras na água.")}
      <p>The figure shows the <b>hyperbole</b> of lines 808–809: she runs across the tops of the grain without bending a stalk. Notice the contrast built with ${la("non … sed")}: not the distaff and wool baskets of a Roman woman’s work, but war.</p>`,
    cam: { target: [ST.latium, 1.6, 0], az: 10, el: 16, dist: 31 }, lit: 'camilla', look: {}, scene: 'latium',
    fig: "Camila sobre o trigo",
  },
  {
    kicker: '5.5', title: "A história de Camila", sub: "Eneida 11.532–594",
    body: `
      <p class="lede">As Camilla rides into battle, Diana tells her nymph Opis the story of the girl’s childhood: why the goddess loves her, and why she will die.</p>
      <p>Her father Metabus, driven from the town of Privernum, fled with his infant daughter through enemies until the flooding river Amasenus blocked his way. Afraid to swim with her, he tied her to his spear:</p>
      ${poem(11, 556, 563, "equilibrando-a em sua enorme mão direita, fala assim ao céu: “Benigna, cultivadora dos bosques, donzela latônia, eu mesmo, o pai dela, prometo esta menina a ti como tua serva; empunhando primeiro as tuas armas, ela foge do inimigo pelo ar, suplicante. Aceita-a, deusa, eu te rogo, como tua, ela que agora é confiada às brisas incertas.” Disse, e com o braço recuado arremessa a haste girante: as águas ressoaram, e sobre o rio impetuoso a pobre Camila foge na lança que assobia.")}
      <p>The figure follows the throw: the spear (red) arcs over the river with the child bound to it, and Metabus swims after it. Line 563 scans:</p>
      ${scanned('11.563')}
      <p>Look at ${la('infelix')} (563): the poet’s pity, looking ahead to her death. Diana’s story explains Camilla’s strangeness: raised in the wild on a mare’s milk, armed with a javelin as soon as she could walk, she wore a tiger skin instead of gold and a long robe, and refused every mother in Etruria who wanted her as a daughter-in-law, ${la("sola contenta Diana")} (582), content with Diana alone.</p>
      <p>Diana ends by grieving and promising revenge: whoever wounds Camilla’s sacred body will pay with his blood, ${la("Tros Italusque")}, Trojan or Italian (592). The gods take sides, but even Diana cannot stop fate (${la("fatis urgetur acerbis")}, 587).</p>`,
    cam: { target: [ST.camilla, 2.4, 0], az: 0, el: 26, dist: 40 }, lit: 'javelin', look: {}, scene: 'camilla',
    fig: "Através do Amaseno",
  },
  {
    kicker: '5.6', title: "O destino dos troianos é decidido", sub: "Eneida 12.791–796, 803–812, 818–828",
    body: `
      <p class="lede">Antes do último duelo, Júpiter encerra a guerra de Juno. Ela cede, com uma condição, e o poema decide o que Roma será.</p>
      ${poem(12, 803, 806, "Chegou-se ao fim. Pudeste perseguir os troianos por terras e ondas, atear uma guerra indizível, desfigurar uma casa e misturar cantos nupciais com luto: proíbo-te de tentar mais.")}
      <p>Juno cede (${la("cedo equidem")}, 818) e pede uma única coisa ${la("pro Latio … pro maiestate tuorum")}, pelo Lácio e pela grandeza do próprio povo de Júpiter:</p>
      ${poem(12, 823, 828, "não ordenes que os latinos nativos mudem seu velho nome, nem se tornem troianos e sejam chamados teucros, nem que os homens mudem de língua ou alterem o traje. Que haja o Lácio, que haja reis albanos através dos séculos, que haja uma raça romana poderosa pela coragem itálica: Troia caiu, e permite que permaneça caída, com o seu nome.")}
      <p>A figura mostra a barganha: as peças azuis ficam (o Lácio, os reis albanos, a raça romana, a coragem itálica); as vermelhas afundam (o nome de Troia, o nome de seu povo, sua língua e seu traje). A <b>anáfora</b> de ${la("sit … sint … sit")} constrói Roma em três desejos; o último verso repete ${la("occidit, occideritque")} para sepultar Troia de vez. Júpiter concorda (versos 834–840, além dos versos exigidos): os troianos serão absorvidos, e os romanos falarão latim.</p>
      <p>Esta é a resposta do poema ao ${la("genus unde Latinum")} do proêmio (1.6): Roma é troiana na origem e italiana no nome, na língua e no caráter, e Juno, a deusa de Cartago, está reconciliada com ela.</p>`,
    cam: { target: [ST.bargain - 3, 0.6, 0], az: 0, el: 40, dist: 28 }, lit: 'keep', look: {}, scene: 'bargain',
    fig: "O que fica e o que cai",
  },
  {
    kicker: '5.7', title: "O duelo final", sub: "Eneida 12.919–952",
    body: `
      <p class="lede">O poema termina com Eneias de pé sobre um Turno derrotado, que implora pela vida. O que ele faz, e por quê, é o momento mais debatido da literatura latina.</p>
      ${poem(12, 919, 921, "Enquanto Turno hesita, Eneias brande a lança fatal, escolhendo o momento com os olhos, e com todo o corpo a arremessa de longe.")}
      <p>A lança voa ${la("atri turbinis instar")}, como um negro redemoinho, atravessa a borda do escudo de sete camadas e a coxa dele (a figura, com as ${M.LAYERS} camadas do escudo). Turno cai de joelhos. Pede misericórdia, ou ao menos a devolução de seu corpo ao pai: ${la("vicisti … tua est Lavinia coniunx, ulterius ne tende odiis")}, “venceste … Lavínia é tua esposa; não leves teu ódio mais longe” (936–938).</p>
      <p>Eneias hesita, e o discurso começava a comovê-lo. Então vê o cinturão de Palante no ombro de Turno (vermelho): o cinturão de espada que Turno tomou do jovem Palante, a quem Eneias havia prometido proteger, quando o matou no Livro 10.</p>
      ${poem(12, 945, 952, "Ele, depois de beber com os olhos as lembranças da dor selvagem e os despojos, inflamado pela fúria e terrível em sua ira: “Tu, vestido com os despojos dos meus, serás arrebatado de mim? Palante, Palante te sacrifica com esta ferida e cobra a pena do teu sangue criminoso.” Dizendo isso, enterra a espada no peito diante de si, ardente; e os membros de Turno se afrouxam com o frio, e sua vida, com um gemido, foge, ressentida, para as sombras.")}
      ${scanned('12.952')}
      <p>Leia a evidência nos dois sentidos. Contra Eneias: ${la("furiis accensus et ira terribilis")}, a linguagem do <i>furor</i>, que o poema condenou em outros; e o ${la("parcere subiectis")} de Anquises. A favor dele: a ${la('pietas')} para com Palante e o pai dele, Evandro, um dever de vingança. O verso 951 repete as palavras que descreviam o próprio Eneias na tempestade, ${la("solvuntur frigore membra")} (1.92): o poema termina onde começou, com os membros de um homem soltos de medo. E a última palavra é ${la('umbras')}.</p>`,
    cam: { target: [ST.duel - 2, 2.2, 0], az: 14, el: 12, dist: 34 }, lit: 'belt', look: {}, scene: 'duel',
    fig: "O cinturão de Palante",
  },
];

export const PLATES = {
  road: { text: "A rota dos troianos nos Livros 4 a 7: Cartago, Sicília, Cumas (a entrada do mundo dos mortos), o Tibre.", facts: () => [['places', String(M.PLACES.length)]] },
  places: { text: "Os lugares dos Livros 4 a 12: azul para os italianos da guerra, vermelho para onde os troianos desembarcam.", facts: () => M.PLACES.map(p => [p.name, `Livro ${p.book}`]) },
  towers: { text: "As torres de Cartago, começadas e abandonadas enquanto a rainha está apaixonada (4.86-88).", facts: () => [['4.86', "non coeptae adsurgunt turres"]] },
  crane: { text: "O guindaste, alto como o céu, parado: “pendent opera interrupta” (4.88-89).", facts: () => [['4.89', "aequataque machina caelo"]] },
  youth: { text: "Os jovens já não treinam para a guerra nem constroem portos e ameias (4.86-88).", facts: () => [] },
  fama: { text: "Fama: pequena no começo, cresce enquanto avança até ter a cabeça nas nuvens (4.175-177).", facts: () => [['4.173', M.PATTERN['4.173'] + ' + ¯ ×'], ['4.181', M.PATTERN['4.181'] + ' + ¯ ×']] },
  eyes: { text: "Tantos olhos, línguas, bocas e ouvidos quantas são as suas penas (4.181-183). A figura mostra uma amostra.", facts: () => [["olhos mostrados", String(M.EYES)], ["línguas mostradas", String(M.TONGUES)]] },
  cities: { text: "Ela pousa em telhados e torres altas e aterroriza as grandes cidades (4.186-187).", facts: () => [] },
  didoSpeech: { text: "O discurso de Dido, 4.305-330, uma barra por verso. Vermelho: versos com pergunta.", facts: () => [['lines', String(M.DIDO_SP.length)], ['questions', String(M.QUESTIONS.length)]] },
  aeneasSpeech: { text: "A resposta de Eneias, 4.333-361. Azul: versos que apelam ao destino, aos deuses ou à Itália.", facts: () => [['lines', String(M.AEN_SP.length)], ["últimas palavras", "Italiam non sponte sequor"]] },
  grove: { text: "O bosque dos que morreram de amor, nos Campos do Luto (6.440-444).", facts: () => [] },
  sychaeus: { text: "Siqueu, o primeiro marido de Dido, que “iguala o amor dela” (6.474).", facts: () => [] },
  didoShade: { text: "A sombra de Dido se afasta sem uma palavra, dura como o sílex ou a rocha marpésia (6.469-471).", facts: () => [['6.469', M.PATTERN['6.469'] + ' + ¯ ×']] },
  aeneasShade: { text: "Eneias chora e suplica: “invitus, regina, tuo de litore cessi” (6.460).", facts: () => [] },
  moon: { text: "O símile: como se vê, ou se julga ter visto, a lua nova nascendo entre as nuvens (6.453-454).", facts: () => [] },
  parade: { text: "As almas dos futuros romanos, de Rômulo a Augusto (6.756-886).", facts: () => [['shown', M.PARADE.join(', ')]] },
  augustus: { text: "Augusto César, divi genus, que fundará de novo uma era de ouro (6.791-794).", facts: () => [['6.792', "Augusto César, divi genus"]] },
  anchises: { text: "Anquises mostra ao filho os romanos que virão, do alto de um monte no mundo dos mortos (6.752-755).", facts: () => [] },
  artes: { text: "As artes de Roma: governar os povos, impor um costume à paz, poupar os vencidos, vencer pela guerra os soberbos (6.851-853).", facts: () => [['6.851', M.PATTERN['6.851'] + ' + ¯ ×'], ['6.853', M.PATTERN['6.853'] + ' + ¯ ×']] },
  turnus: { text: "Turno, rei dos rútulos, com o elmo encimado pela Quimera e o escudo mostrando Io (7.783-792).", facts: () => [] },
  field: { text: "O trigo não ceifado sobre o qual ela corre sem ferir as tenras espigas (7.808-809).", facts: () => [] },
  camilla: { text: "Camila, chefe dos volscos: uma guerreira, não uma fiandeira de lã (7.803-807).", facts: () => [] },
  amasenus: { text: "O Amaseno em cheia, bloqueando a fuga de Metabo (11.547-549).", facts: () => [] },
  metabus: { text: "Metabo, rei exilado de Priverno, que nada atrás da filha (11.539-566).", facts: () => [] },
  javelin: { text: "A lança, com a criança envolta em casca de cortiça e amarrada ao meio dela (11.552-555).", facts: () => [['11.563', M.PATTERN['11.563'] + ' + ¯ ×']] },
  vow: { text: "Metabo promete a filha a Diana como sua serva (11.557-560).", facts: () => [] },
  keep: { text: "O que Juno pede para manter: o nome, a língua e o traje latinos, os reis albanos, uma raça romana forte na coragem itálica (12.823-827).", facts: () => M.KEEP.map(w => ['stays', w]) },
  lose: { text: "O que cai: “occidit, occideritque sinas cum nomine Troia” (12.828).", facts: () => M.LOSE.map(w => ['falls', w]) },
  aeneasDuel: { text: "Eneias, que hesita e depois vê o cinturão (12.938-946).", facts: () => [] },
  turnusDuel: { text: "Turno de joelhos, suplicante (12.926-938).", facts: () => [] },
  shield: { text: "O escudo de sete camadas que a lança atravessa (12.924-925).", facts: () => [['layers', String(M.LAYERS)]] },
  spearDuel: { text: "A lança voa como um negro redemoinho (12.923-924).", facts: () => [] },
  belt: { text: "O cinturão de Palante, morto por Turno no Livro 10. Ao vê-lo, Eneias mata Turno (12.941-950).", facts: () => [['12.952', M.PATTERN['12.952'] + ' + ¯ ×']] },
};
