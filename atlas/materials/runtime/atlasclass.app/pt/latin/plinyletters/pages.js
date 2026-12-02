// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6, ep7, ep10); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Tradução escrita para o Atlas.";
const n0 = n => n.toLocaleString('en-US');
// sections a-b of a letter as a prose passage with section numbers, then an Atlas translation
const prose = (l, a, b, en) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${M.sec(l, a, b).map(x => `<sup>${x.n}</sup> ${x.text}`).join(' ')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`Plínio, <i>Cartas</i> ${l}.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Plínio: fantasmas, Trajano e Calpúrnia", sub: "Cartas 7.27, 10.5–7, 10.37, 10.90, 6.4 e 6.7",
    body: `
      <p class="lede">Pliny the Younger published nine books of letters to his friends, and a tenth book of letters to and from the emperor Trajan was published with them. This chapter reads the rest of his required letters: a ghost story, three pieces of government business, and two love letters.</p>
      <p>Pliny (61–c. 113 CE) was a lawyer, senator and consul. Near the end of his life Trajan sent him to govern <b>Bithynia-Pontus</b> (red on the map), on the south shore of the Black Sea, from ${M.GOVERNOR[0]} to ${M.GOVERNOR[1]} CE. From there he wrote to Trajan about everything: buildings, fires, money, Christians, and favors for his friends. Trajan answered, briefly.</p>
      <p>The letters move around the Roman world: Athens and Carthage in the ghost letter (7.27), Nicomedia and Sinope in the letters on aqueducts (10.37, 10.90), Alexandria in the letters on his doctor’s citizenship (10.5–7), and Campania, where his wife Calpurnia was recovering, in the letters to her (6.4, 6.7).</p>
      <p>As in Unit 2, read them as <b>literary</b> letters: Pliny revised and published his own correspondence. Even a request to the emperor is shaped to show its writer as loyal, careful and grateful, and a ghost story is shaped as a philosophical question to a learned friend.</p>
      <p>This is CED Unit 3. Its Reading 3.3 is a Teacher’s Choice prose reading; the first chapter of this book reads prose at sight.</p>`,
    cam: { target: geoAt(23, 38.5, 0), az: 0, el: 64, dist: 60 }, lit: 'province', look: {}, scene: 'map',
    fig: "Os lugares das cartas",
  },
  {
    kicker: '3.1', title: "Existem fantasmas? Cúrcio Rufo", sub: "Carta 7.27.1–4",
    body: `
      <p class="lede">Pliny writes to his friend Sura with a question: do ghosts (${la('phantasmata')}) have their own form and power, or do they take shape only from our fear?</p>
      ${prose('7.27', 1, 1, "O ócio me dá a oportunidade de aprender e a você a de ensinar. Por isso eu gostaria muito de saber se você acha que os fantasmas existem e têm forma própria e algum poder divino, ou se, vazios e irreais, tomam sua imagem do nosso medo.")}
      <p>His first evidence is a story about Curtius Rufus, a man who later rose to govern Africa. When he was still poor and unknown, walking in a colonnade at dusk, a woman’s figure appeared to him, larger and lovelier than human:</p>
      ${prose('7.27', 2, 3, "Disse ao homem aterrorizado que era a África, anunciando o futuro: ele iria a Roma e exerceria cargos, e até voltaria à mesma província com o mais alto poder, e ali morreria. Tudo se cumpriu.")}
      <p>The figure follows the prophecy: the towering figure (blue) and the four things she foretold (red), each fulfilled: ${la("Facta sunt omnia")}. When Curtius later fell ill in Africa, he judged the future by the past and gave up hope, though none of his people despaired.</p>
      <p>Look at the grammar of a prophecy: <b>indirect statement</b> after ${la('dixit')}, with future infinitives: ${la('iturum')} (= ${la("iturum esse")}), ${la('gesturum')}, ${la('reversurum')}, ${la('moriturum')}. Omens and portents mattered to Romans; Pliny presents them as evidence to be weighed.</p>`,
    cam: { target: [ST.africa + 1.6, 3, 0], az: 0, el: 12, dist: 51 }, lit: 'prophecy', look: {}, scene: 'africa',
    fig: "A África prevê o futuro dele",
  },
  {
    kicker: '3.1', title: "A casa assombrada de Atenas", sub: "Carta 7.27.5–8",
    body: `
      <p class="lede">A segunda história é mais assustadora, diz Plínio: uma casa em Atenas onde ninguém conseguia morar.</p>
      ${prose('7.27', 5, 5, "Havia em Atenas uma casa ampla e espaçosa, mas de má fama e funesta. No silêncio da noite ouvia-se um som de ferro e, se você prestasse mais atenção, um tilintar de correntes, primeiro mais longe, depois de perto: logo aparecia um fantasma, um velho consumido pela magreza e pela sujeira, com barba comprida e cabelo eriçado; trazia e sacudia grilhões nas pernas e correntes nas mãos.")}
      <p>A casa é anunciada para venda ou aluguel por um preço suspeitosamente baixo, e o filósofo <b>Atenodoro</b> (vermelho na figura) a toma mesmo assim, ${la("immo tanto magis")}, ainda mais por isso. Manda pôr um leito na frente da casa, pede tabuinhas, estilete e lamparina, envia os seus para os cômodos interiores e escreve, para que uma mente vazia não invente medos.</p>
      ${prose('7.27', 8, 8, "No começo, como em toda parte, o silêncio da noite; depois o ferro é batido, as correntes se movem. Ele não ergue os olhos, não larga o estilete, mas firma o ânimo e o fecha aos ouvidos. Então o estrondo cresce, se aproxima e já é ouvido como se estivesse na soleira, já como se estivesse dentro dela. Ele olha para trás, vê e reconhece a imagem que lhe haviam descrito.")}
      <p>Note os <b>infinitivos históricos</b> (${la("concuti, moveri, tollere, remittere, offirmare, crebrescere, adventare")}): infinitivos usados como verbos principais para dar pressa à ação. E a construção do som: ${la("longius primo, deinde e proximo")}, ${la("iam ut in limine, iam ut intra limen")}. Plínio conta uma história de fantasmas como deve ser contada, aproximando-se aos poucos.</p>`,
    cam: { target: [ST.house - 1, 1, 0], az: 0, el: 52, dist: 36 }, lit: 'athenodorus', look: {}, scene: 'house',
    fig: "Atenodoro diante de suas tabuinhas",
  },
  {
    kicker: '3.2', title: "O fantasma mostra o caminho", sub: "Carta 7.27.9–11",
    body: `
      <p class="lede">O fantasma faz sinal; Atenodoro acena para que espere e continua escrevendo. Quando ele sacode as correntes sobre sua cabeça, ele pega a lamparina e o segue.</p>
      ${prose('7.27', 9, 11, "Ficou parado e acenava com o dedo, como quem chama. Ele, por sua vez, indica com a mão que espere um pouco e volta a se debruçar sobre a cera e o estilete. O fantasma sacudia as correntes sobre a cabeça de quem escrevia. Ele olha para trás: acena de novo como antes, e sem demora pega a lamparina e o segue. Ia o fantasma com passo lento, como se pesado de correntes. Depois que virou para o pátio da casa, de repente se desfez e abandonou o companheiro. Abandonado, ele arranca ervas e folhas e as põe no lugar como sinal. No dia seguinte vai aos magistrados e os aconselha a mandar escavar o local. Encontram-se ossos presos e enredados em correntes, que o corpo, apodrecido pelo tempo e pela terra, deixara nus e roídos nas correntes; são recolhidos e sepultados às custas do público. Depois que os espíritos foram devidamente sepultados, a casa ficou livre deles.")}
      <p>A figura acompanha o percurso: o fantasma (azul) conduz da frente da casa ao pátio, desaparece, e os ossos são desenterrados. A história gira em torno de uma crença romana: os mortos sem sepultura adequada não podiam descansar (${la("rite conditis manibus")}, uma vez sepultados devidamente os espíritos). A calma de Atenodoro é o ponto: um filósofo enfrenta o terror com a razão e o resolve.</p>
      <p>Gramática a observar: <b>ablativos absolutos</b> (${la("rite conditis manibus")}); particípios que concordam com seus substantivos ao longo da frase (${la("ossa inserta catenis et implicita")}); e as alternâncias entre o perfeito e o presente vívido (${la("stabat … significat … insonabat … respicit")}).</p>`,
    cam: { target: [ST.house + 0.6, 1, 0], az: 10, el: 48, dist: 39 }, lit: 'area', look: {}, scene: 'house',
    fig: "Da sala da frente ao pátio",
  },
  {
    kicker: '3.2', title: "Os cabelos cortados e um perigo evitado", sub: "Carta 7.27.12–16",
    body: `
      <p class="lede">Pliny ends with something he can vouch for himself: twice, in his own household, someone woke to find his hair cut in the night.</p>
      ${prose('7.27', 12, 12, "E essas coisas eu creio pela palavra de quem as afirma; isto posso afirmar a outros. Tenho um liberto, não indouto. Seu irmão mais novo dormia na mesma cama que ele. Pareceu-lhe ver alguém sentado no leito, aproximando lâminas de sua cabeça e até cortando os cabelos do próprio alto da cabeça. Quando amanheceu, ele estava tosquiado em volta do alto da cabeça, e os cabelos foram encontrados caídos.")}
      <p>A short time later a slave boy sleeping with the others in the pages’ quarters says two figures in white tunics came in through the windows, cut his hair and left. Nothing followed, says Pliny, except perhaps that he was not put on trial, as he would have been if Domitian, under whom this happened, had lived longer: a charge against him was found in Domitian’s desk. Since defendants let their hair grow, the cutting may have been a sign that the danger had passed.</p>
      <p>Domitian (emperor 81–96 CE) executed several senators; Pliny’s letters often look back on his reign as a time of terror. The letter ends where it began, with a request: ${la("Proinde rogo, eruditionem tuam intendas")}, “so I ask you to apply your learning,” and to argue both sides if he likes, but to come down on one, ${la("ne me suspensum incertumque dimittas")}, “so that you do not send me away doubtful and uncertain.”</p>
      <p><i>On the exam:</i> the structure of 7.27 is a good short-essay topic: a question, three stories ordered from report to personal experience, and a return to the question.</p>`,
    cam: { target: [ST.hair + 1.2, 0.8, 0], az: 0, el: 40, dist: 27 }, lit: 'hair', look: {}, scene: 'hair',
    fig: "Cabelo cortado durante a noite",
  },
  {
    kicker: '3.4', title: "Aquedutos para Nicomédia e Sinope", sub: "Cartas 10.37 e 10.90",
    body: `
      <p class="lede">As governor, Pliny found cities wasting money on public works. Nicomedia, his capital, had paid for two aqueducts and had no water.</p>
      ${prose('10.37', 1, 2, "Num aqueduto, senhor, os nicomedenses gastaram 3,318,000 sestércios; ficou inacabado, foi abandonado e até demolido; de novo foram gastos 200,000 em outro aqueduto. Este também foi deixado de lado, e é preciso uma nova despesa para que tenham água os que desperdiçaram tanto dinheiro. Eu mesmo cheguei a uma fonte muito pura, da qual parece que a água deve ser conduzida, como se tentou no início, por uma obra de arcos, para que não chegue apenas às partes planas e baixas da cidade. Ainda restam pouquíssimos arcos: alguns também podem ser erguidos com pedra esquadrada retirada da obra anterior; uma parte, a meu ver, terá de ser feita em tijolo, pois isso é mais fácil e mais barato.")}
      <p>The figure builds Pliny’s plan: water from a spring on high ground, carried on arches (${la("arcuato opere")}) so it can reach the high parts of the city. ${M.STANDING} arches still stand in squared stone; the rest rise again in brick (red), ${la("et facilius et vilius")}. Read the sums as editors read Pliny’s barred numerals: ${n0(M.NICO.first)} sesterces and ${n0(M.NICO.second)} more, ${n0(M.NICO_TOTAL)} in all, for nothing. He asks Trajan to send an ${la('aquilex')} (water engineer) or an ${la('architectus')} so it doesn’t happen again, and closes with flattery: the work’s usefulness and beauty would be worthy of Trajan’s age (Trajan’s building programs).</p>
      ${prose('10.90', 1, 2, "O povo de Sinope, senhor, está com falta de água; parece que água boa e abundante pode ser trazida do décimo sexto marco. Logo na nascente, porém, há um trecho de pouco mais de mil passos que é suspeito e mole, o qual mandei explorar enquanto isso com pequena despesa, para ver se pode receber e sustentar a obra. O dinheiro arrecadado por nossa diligência não faltará, se você, senhor, conceder esse tipo de obra à saúde e ao deleite de uma colônia muito sedenta.")}
      <p>The numbers: water from the ${M.SINOPE_MILES}th milestone, ${M.SINOPE_MILES} Roman miles (a mile is ${n0(M.MILE_PACES)} paces, a pace ${M.PACE_FT} Roman feet), and a stretch of soft ground of a little over ${n0(M.SOFT_PACES)} paces. Pliny is careful: he tests the ground ${la("modico impendio")}, at small cost, before asking. Compare the tone of the two letters: Nicomedia’s waste is criticized; Sinope is ${la("valde sitientis coloniae")}, a very thirsty colony.</p>`,
    cam: { target: [ST.aqueduct - 1, 3, 0], az: -14, el: 14, dist: 51 }, lit: 'arches', look: {}, scene: 'aqueduct',
    fig: "Arcos de pedra e tijolo",
  },
  {
    kicker: '3.5', title: "Cidadania para o médico de Plínio", sub: "Cartas 10.5, 10.6 e 10.7",
    body: `
      <p class="lede">Pliny asks Trajan to make his doctor a Roman citizen, discovers he has done it in the wrong order, and asks again.</p>
      ${prose('10.5', 1, 2, "No ano passado, senhor, atormentado por uma doença gravíssima, a ponto de perigo de vida, contratei um médico-massagista; por seu cuidado e dedicação só posso retribuir com igual gratidão por meio do favor da sua indulgência. Por isso peço que lhe dê a cidadania romana. Pois ele é de condição estrangeira, libertado por uma mulher estrangeira. Chama-se Harpócrates; sua patrona foi Termútis, filha de Teão, que já morreu há muito tempo.")}
      <p>Trajan grants it. Then the problem (10.6): when Pliny sent Harpocras’s age and property, experts told him that, as an <b>Egyptian</b>, Harpocras should first have received <b>Alexandrian citizenship</b>, and only then Roman. Pliny admits his ignorance (he thought there was no difference between Egyptians and other foreigners) and asks for both. Trajan replies (10.7):</p>
      ${prose('10.7', 1, 1, "Decidi, seguindo a prática dos imperadores, não conceder levianamente a cidadania alexandrina. Mas, como você já obteve a cidadania romana para Harpócrates, seu médico, não consigo recusar-lhe também este pedido. Você terá de me informar de que distrito ele vem, para que eu lhe envie uma carta para o meu amigo Pompeio Planta, prefeito do Egito.")}
      <p>The figure shows the steps: a freedman of a foreign (non-citizen) patroness, then Alexandrian citizen (blue), then Roman citizen (red). Citizenship brought rights: a legal trial, the vote, office for men. Manumission could lead to it; most enslaved people were never freed. The letters are also a picture of <b>patronage</b>: Pliny repays his doctor with the emperor’s favor, and Trajan grants what Pliny asks because it is Pliny who asks.</p>`,
    cam: { target: [ST.ladder, 2, 0], az: -10, el: 14, dist: 39 }, lit: 'steps', look: {}, scene: 'ladder',
    fig: "Primeiro alexandrino, depois romano",
  },
  {
    kicker: '3.6', title: "Cartas a Calpúrnia", sub: "Cartas 6.4 e 6.7",
    body: `
      <p class="lede">Pliny’s wife Calpurnia, much younger than he, has gone to Campania to recover from an illness. He cannot go with her.</p>
      ${prose('6.4', 4, 5, "Mas agora tanto a razão da sua ausência quanto a da sua doença me aterrorizam com uma ansiedade incerta e variada. Temo tudo, imagino tudo e, como é próprio de quem tem medo, invento justamente as coisas que mais abomino. Por isso peço com ainda mais insistência que cuide do meu medo com uma ou até duas cartas por dia. Pois ficarei mais tranquilo enquanto leio, e logo que tiver lido voltarei a ter medo.")}
      <p>Look at the style of feeling: the <b>parallelism</b> and <b>anaphora</b> of ${la("Vereor omnia, imaginor omnia")}; the paradox that ends the letter, calm only while reading, afraid again once he has read (${la("Ero enim securior dum lego, statimque timebo cum legero")}), with the future perfect ${la('legero')}.</p>
      ${prose('6.7', 1, 3, "Você escreve que sente minha ausência de modo nada moderado e que tem um só consolo, o de que no meu lugar segura os meus livrinhos e muitas vezes até os coloca no meu lugar. Fico contente que sinta a nossa falta, contente que se acalme com esses alívios; eu, por minha vez, leio e releio as suas cartas e as pego nas mãos de novo e de novo como se fossem novas. Mas me inflamo ainda mais de saudade de você: pois de quem as cartas têm tanta doçura, quanto encanto há na conversa dela! Ainda assim, escreva o mais seguido que puder, embora isso me deleite de tal modo que me atormenta.")}
      <p>In the figure, letters cross between them, red from Pliny and blue from Calpurnia: he asks for up to ${M.PER_DAY} a day. In 6.7 she holds his books (${la("libellos meos")}) in his place. Notice the tender diminutive ${la('corpusculo')} (6.4.2) and the closing paradox ${la("ita me delectet ut torqueat")}, a <b>result clause</b>: it delights him so much that it torments him.</p>
      <p>These are also published letters, and they show Pliny as a devoted husband, an ideal Roman marriage of affection. The CED asks you to think about Roman women’s lives here: what do we learn about Calpurnia only through what he says?</p>`,
    cam: { target: [ST.letters, 2.4, 0], az: 0, el: 14, dist: 45 }, lit: 'epistulae', look: {}, scene: 'letters',
    fig: "Cartas que se cruzam",
  },
];

export const PLATES = {
  province: { text: "Bitínia e Ponto, a província de Plínio na costa sul do mar Negro, hoje na Turquia.", facts: () => [['governor', `${M.GOVERNOR[0]}-${M.GOVERNOR[1]} d.C.`]] },
  places: { text: "Os lugares das cartas: Roma (Trajano), Nicomédia e Sinope (aquedutos), Atenas e Cartago (7.27), Alexandria (Harpócrates).", facts: () => M.PLACES.map(p => [p.name, p.role]) },
  curtius: { text: "Cúrcio Rufo, pobre e desconhecido quando a figura apareceu, mais tarde governador da África.", facts: () => [] },
  africa: { text: "A figura: “Africam se futurorum praenuntiam dixit”, disse que era a África, anunciando o futuro.", facts: () => [] },
  prophecy: { text: "O que ela previu, cada coisa cumprida em seu tempo: “Facta sunt omnia.”", facts: () => M.PROPHECY.map((p, k) => [String(k + 1), p]) },
  house: { text: "A casa de Atenas, em planta: cômodos em volta de um pátio.", facts: () => [] },
  area: { text: "O pátio onde o fantasma desapareceu e os ossos foram encontrados.", facts: () => [] },
  athenodorus: { text: "O filósofo Atenodoro, escrevendo para que sua mente não invente medos (7.27.7).", facts: () => [] },
  ghost: { text: "O idolon: um velho acorrentado, fazendo sinal com o dedo.", facts: () => [['beckons', String(M.BECKONS)]] },
  sleepers: { text: "O irmão do liberto e o menino escravo, cada um tosquiado durante a noite (7.27.12-13).", facts: () => [] },
  hair: { text: "O cabelo cortado, encontrado ao amanhecer (7.27.12-13).", facts: () => [] },
  scrinium: { text: "A escrivaninha de Domiciano, onde foi encontrada uma acusação contra Plínio (7.27.14).", facts: () => [] },
  spring: { text: "A fonte pura, alta o bastante para a água chegar à cidade alta.", facts: () => [] },
  arches: { text: "Os arcos: alguns ainda de pé em pedra esquadrada, o resto a ser construído em tijolo, mais fácil e mais barato (10.37.2).", facts: () => [['standing', String(M.STANDING)], ['spent', `${n0(M.NICO_TOTAL)} sesterces`]] },
  channel: { text: "O canal em cima dos arcos leva a água.", facts: () => [["Sinope", `${M.SINOPE_MILES} miles`]] },
  steps: { text: "O caminho de Harpócrates: libertado por uma mulher estrangeira, depois alexandrino, depois cidadão romano.", facts: () => M.STEPS.map(t => [t.note, t.name]) },
  harpocras: { text: "Harpócrates, médico de Plínio (iatraliptes), um liberto egípcio.", facts: () => [] },
  pliny: { text: "Plínio, retido em Roma pelo trabalho.", facts: () => [] },
  calpurnia: { text: "Calpúrnia, recuperando-se na Campânia.", facts: () => [] },
  epistulae: { text: "Cartas que se cruzam: ele pede uma ou até duas por dia (6.4.5).", facts: () => [["um dia", `até ${M.PER_DAY}`]] },
  libelli: { text: "Seus livros, que ela segura no lugar dele (6.7.1).", facts: () => [] },
};
