// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6.html); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, bayAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Tradução escrita para o Atlas.";
const la = t => `<span class="la"><i>${t}</i></span>`;
// sections of a letter, numbered, then an Atlas translation and the source
const prose = (L, a, b, en, cite) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${Array.from({ length: b - a + 1 }, (_, i) => `<p><sup style="font: 11px var(--mono); color: var(--muted)">${a + i}</sup> ${L.s[a + i]}</p>`).join('')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`Plínio, <i>Cartas</i> ${cite}.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const P16 = (a, b, en) => prose(M.L16, a, b, en, '6.16'), P20 = (a, b, en) => prose(M.L20, a, b, en, '6.20');
const f1 = x => x.toFixed(1);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Plínio: a erupção do Vesúvio", sub: "Cartas 6.16 e 6.20",
    body: `
      <p class="lede">In 79 CE Mount Vesuvius erupted and buried Pompeii, Herculaneum, Oplontis and Stabiae. The only eyewitness account to survive is two letters by a man who was seventeen at the time: Pliny the Younger.</p>
      <p><b>Pliny the Younger</b> (61–c. 113 CE) became a lawyer, a senator and, under the emperor Trajan, governor of Bithynia-Pontus. He published nine books of letters to friends, revised for readers, and a tenth of letters to and from Trajan. His uncle, <b>Pliny the Elder</b> (c. 23–79 CE), raised and adopted him; the Elder was a scholar, the author of the <i>Natural History</i>, and commander of the Roman fleet at Misenum.</p>
      <p>Years later the historian <b>Tacitus</b> asked Pliny how his uncle died. Letter 6.16 is the answer; 6.20 answers a second question, what Pliny himself went through.</p>
      <p>The figure is the <b>Bay of Naples</b>: Misenum, the navy’s base, at the northern cape (blue); Vesuvius near the middle of the land round the bay, visible from almost everywhere on it; Stabiae across the water to the south (red), in the path of the ash. The red line is the Elder’s crossing, about ${M.CROSS_KM} km in a straight line; the blue one is his nephew’s flight on foot. Vesuvius is ${M.VESUV_KM} km from Misenum: near enough to see, far enough to survive.</p>
      <p>This chapter reads both letters in full, the CED’s readings 2.1–2.4 (reading 2.5 is a Teacher’s Choice prose text), with the grammar the exam asks about along the way. On the exam, Pliny is half the syllabus: a short set and a long set of multiple-choice questions on these letters and his others, and Free-Response Questions 1–3 may use him.</p>`,
    cam: { target: bayAt(14.32, 40.74, 0), az: 0, el: 60, dist: 52 }, lit: 'vesuvius', look: {}, scene: 'bay',
    fig: "A baía de Nápoles",
  },
  {
    kicker: '2.1', title: "Uma carta para um historiador", sub: "Carta 6.16.1–3: por que Plínio escreve",
    body: `
      <p class="lede">Letter 6.16 opens not with the volcano but with writing: Tacitus is writing a history, and Pliny hopes his uncle will live in it forever.</p>
      ${P16(1, 3, "Você pede que eu lhe escreva sobre a morte do meu tio, para que possa transmiti-la à posteridade com mais verdade. Agradeço; pois vejo que, se a morte dele for celebrada por você, uma glória imortal lhe está reservada. Pois embora tenha morrido na destruição das terras mais belas, como povos e cidades, por um desastre memorável, como se fosse viver para sempre, e embora ele mesmo tenha escrito muitíssimas obras que vão durar, ainda assim a eternidade dos seus escritos acrescentará muito à sua duradoura fama. De minha parte, considero felizes aqueles a quem, por dádiva dos deuses, foi dado ou fazer coisas dignas de serem escritas ou escrever coisas dignas de serem lidas, e felicíssimos aqueles a quem foi dado ambos. Do número deles será meu tio, tanto pelos livros dele quanto pelos seus. Por isso aceito com mais gosto, e até exijo, o que você me incumbe.")}
      <p>The figure lays out the letter’s ${M.nSec(M.L16)} sections as bars, each as long as its section (${M.total(M.WORDS16)} words in all). Sections 1–3 and 21–22 (blue) speak to Tacitus; sections 4–20 (red) tell the story.</p>
      <p>Pliny’s theme is <b>fame that outlives death</b>: ${la("immortalem gloriam")}, ${la("quasi semper victurus")}, ${la('mansura')}, ${la('perpetuitati')}, ${la('aeternitas')}. Note the balanced pairs: ${la("aut facere scribenda aut scribere legenda")}, “either to do things worth writing or to write things worth reading” (two gerundives, ${la('scribenda')} and ${la('legenda')}, with the verb ${la('scribere')} turned round between them), and ${la("beatos … beatissimos")}. The Elder did both; so, Pliny implies, will Tacitus’s book.</p>
      <p><b>Genre</b>: Pliny’s letters were real letters revised for publication. Section 22 draws the line himself: ${la("aliud est enim epistulam aliud historiam, aliud amico aliud omnibus scribere")}, “it is one thing to write a letter, another history; one thing to write to a friend, another to everyone.” He writes a letter, as a source for Tacitus’s history, and expects the world to read it.</p>`,
    cam: { target: [ST.letter, 5.4, 0], az: 0, el: 6, dist: 46 }, lit: 'letter', look: {}, scene: 'letter',
    fig: "Carta 6.16, seção por seção",
  },
  {
    kicker: '2.1', title: "A nuvem como um pinheiro", sub: "Carta 6.16.4–6: a sétima hora",
    body: `
      <p class="lede">The story begins with a date, a time and a shape. Pliny the scientist describes the eruption column as a botanist would a tree.</p>
      ${P16(4, 6, "Ele estava em Miseno e comandava a frota pessoalmente. No nono dia antes das Calendas de setembro, por volta da sétima hora, minha mãe lhe indica que está aparecendo uma nuvem, incomum tanto em tamanho quanto em aparência. Ele tinha tomado sol, depois um banho frio, tinha comido deitado e estava estudando; pede as sandálias, sobe a um lugar de onde aquele prodígio podia ser visto melhor. Uma nuvem se erguia (não estava claro para quem olhava de longe de qual montanha; depois se soube que era o Vesúvio) cuja semelhança e forma nenhuma árvore exprimiria melhor do que um pinheiro. Pois, alçada às alturas como que sobre um tronco muito longo, espalhava-se em ramos de certo tipo, creio que porque, erguida por uma lufada recente e depois abandonada quando a lufada enfraquecia, ou até vencida pelo próprio peso, ia se desfazendo para os lados, ora branca, ora suja e manchada, conforme tivesse carregado terra ou cinza.")}
      <p><b>The date.</b> Romans counted days back to the Kalends (the 1st) of the next month, counting both ends: ${la("nonum Kal. Septembres")}, the ninth day before 1 September, is ${M.DATE} August. (Some scholars argue from finds at Pompeii for a date in the autumn; the manuscripts give August.)</p>
      <p><b>The hour</b>: Romans divided daylight into twelve hours, so an hour’s length changed with the season. At the bay in late August the day was about ${f1(M.DAY_H)} of our hours long, so a Roman hour was about ${Math.round(M.HOUR_MIN)} minutes; the seventh hour (red on the dial) began at noon and ran to a little after 1 p.m. The Elder had sunbathed, bathed, eaten and gone back to his books: a Roman gentleman’s afternoon.</p>
      <p><b>The simile</b>: ${la("non alia magis arbor quam pinus expresserit")}. The Italian stone pine has a tall bare trunk and a flat spreading crown, the shape the figure grows: ${la("longissimo velut trunco elata in altum")}, then ${la("quibusdam ramis diffundebatur")}. Volcanologists now call this kind of eruption <i>Plinian</i>, after this description. Pliny even offers a cause (${la("credo quia …")}) with three participles: ${la('evecta')}, ${la('destituta')}, ${la('victa')}.</p>
      <p>Grammar to notice: the <b>historical present</b> (${la('indicat')}, ${la('poscit')}, ${la('ascendit')}) puts us beside the Elder as he moves; the pluperfects (${la('gustaverat')}) fill in what came before.</p>`,
    cam: { target: [ST.cloud + 6, 8, 0], az: 0, el: 6, dist: 72 }, lit: 'cloud', look: {}, scene: 'cloud',
    fig: "A nuvem como um pinheiro",
  },
  {
    kicker: '2.1', title: "O estudioso vira socorrista", sub: "Carta 6.16.7–12: rumo ao perigo",
    body: `
      <p class="lede">O Velho parte para estudar a nuvem e acaba liderando um resgate. Plínio marca a mudança numa frase: ${la("Vertit ille consilium")}, “ele muda de plano”.</p>
      ${P16(7, 11, "A um homem sumamente erudito, pareceu coisa grande e digna de ser conhecida mais de perto. Manda aprontar uma liburna; a mim dá a chance de ir junto, se eu quisesse; respondi que preferia estudar e, por acaso, ele mesmo me havia dado algo para escrever. Saía de casa; recebe um bilhete de Réctina, mulher de Tasco, aterrorizada pelo perigo iminente (pois a villa dela ficava ao pé da montanha, e não havia fuga a não ser por navios): suplicava que a arrancasse de tão grande risco. Ele muda de plano e o que começara com ânimo de estudioso leva adiante com ânimo de herói. Lança ao mar as quadrirremes e embarca pessoalmente, para levar auxílio não só a Réctina, mas a muitos (pois a bela costa era densamente povoada). Apressa-se para onde os outros fogem e mantém o rumo reto, com o leme reto, rumo ao perigo, tão livre de medo que ditava e mandava anotar todos os movimentos daquele mal, todas as suas formas, tal como as apanhava com os olhos. Já caía cinza sobre os navios, mais quente e mais densa quanto mais se aproximavam; já também pedras-pomes e pedras negras, queimadas e partidas pelo fogo; já um baixio repentino e praias obstruídas pelo desmoronamento da montanha. Tendo hesitado um pouco se devia voltar atrás, logo disse ao piloto, que o aconselhava a fazê-lo: “A fortuna ajuda os valentes: rume para Pomponiano.”")}
      <p>No mapa, a linha vermelha o acompanha: através da baía aberta rumo à costa ao pé da montanha, desviado pelos baixios e pelas pedras que caíam, e para o sul com o vento até Estábias, onde seu amigo Pomponiano esperava que o vento mudasse (6.16.12). Uma <b>liburna</b> (uma galera leve e veloz) vira ${la('quadriremes')}, os grandes navios de guerra da frota: de um passeio de cientista a um resgate naval.</p>
      <p>Plínio constrói a coragem do Velho com estilo:</p>
      <ul>
        <li><b>Antítese</b>: ${la("properat illuc unde alii fugiunt")}, apressa-se para onde os outros fogem; ${la("quod studioso animo incohaverat obit maximo")}, começado como estudioso, terminado como herói.</li>
        <li><b>Poliptoto</b> (uma palavra repetida em outra forma): ${la("rectumque cursum recta gubernacula")}.</li>
        <li><b>Anáfora</b>: ${la("iam … iam … iam")} (seção 11), o perigo se fechando passo a passo, com comparativos ${la("calidior et densior")}.</li>
        <li>Seu lema, ${la("Fortes fortuna iuvat")}, é um provérbio (em Terêncio e outros): a fortuna favorece os audazes.</li>
      </ul>
      <p>Até o estudioso continua estudando: dita notas sobre ${la("omnes illius mali motus omnes figuras")} enquanto navega rumo ao perigo. Plínio, o narrador, enquanto isso, escolheu ficar em casa estudando (seção 7): um detalhe que importa em 6.20.</p>`,
    cam: { target: bayAt(14.3, 40.75, 0), az: 0, el: 62, dist: 42 }, lit: 'elder', look: {}, scene: 'bay',
    fig: "A travessia do Velho até Estábias",
  },
  {
    kicker: '2.2', title: "Estábias: calma numa casa que cai", sub: "Carta 6.16.13–16",
    body: `
      <p class="lede">At Stabiae the Elder bathes, dines and sleeps, to calm his frightened host. Meanwhile the house is being buried.</p>
      ${P16(13, 16, "Enquanto isso, do monte Vesúvio, em muitos lugares, brilhavam chamas largíssimas e altos incêndios, cujo fulgor e clarão eram realçados pela escuridão da noite. Ele ficava dizendo, como remédio para o medo deles, que eram fogos deixados pelos camponeses em pânico e villas abandonadas queimando no ermo. Depois entregou-se ao repouso e dormiu um sono inteiramente verdadeiro; pois sua respiração, que por causa do seu corpanzil era bastante pesada e ruidosa, era ouvida por aqueles que passavam diante da soleira. Mas o pátio pelo qual se entrava em seus aposentos já havia subido tanto, cheio de cinza misturada a pedras-pomes, que, se ele demorasse mais no quarto, lhe seria negada a saída. Acordado, sai e se reúne a Pomponiano e aos outros, que haviam ficado em vigília. Deliberam em conjunto se ficam sob teto ou vagam a céu aberto. Pois os edifícios balançavam com tremores frequentes e violentos e, como se arrancados de suas fundações, pareciam ir ora para cá, ora para lá, e voltar. Ao ar livre, por outro lado, temia-se a queda das pedras-pomes, embora leves e porosas; mas a comparação dos perigos escolheu isto; e com ele, de fato, a razão venceu a razão, com os outros o medo venceu o medo. Põem travesseiros sobre a cabeça e os amarram com panos; isso foi a proteção contra o que caía.")}
      <p>In the figure the courtyard (red) fills while the Elder sleeps in his bedroom (${la('cubiculum')}): ${la("si longior in cubiculo mora, exitus negaretur")}, a condition with its verb left out of the if-clause (${la('esset')} is understood). Woken, he goes out; the household, pillows tied on their heads (blue), stands in the open under falling pumice.</p>
      <p>Pliny shapes his uncle as a model of Roman <b>calm and self-control</b>: he bathes and dines ${la("aut hilaris aut — quod aeque magnum — similis hilari")}, “either cheerful or (as great a thing) like one cheerful” (6.16.12); he explains away the fires ${la("in remedium formidinis")}; he sleeps ${la("verissimo quidem somno")}, proved by his snoring. Then the sharpest antithesis in the letter, a <b>chiasmus</b>: ${la("apud illum quidem ratio rationem, apud alios timorem timor vicit")}, “with him reason beat reason, with the others fear beat fear.” Same choice, different minds.</p>
      <p>Grammar: ${la("intra tecta subsistant an in aperto vagentur")} is an <b>indirect question</b> (deliberative subjunctives after ${la('consultant')}); ${la("quamquam … casus metuebatur")} is concessive.</p>`,
    cam: { target: [ST.court, 1.2, 0], az: -18, el: 36, dist: 44 }, lit: 'area', look: {}, scene: 'court',
    fig: "O pátio de Estábias se enchendo",
  },
  {
    kicker: '2.2', title: "A morte de Plínio, o Velho", sub: "Carta 6.16.17–22",
    body: `
      <p class="lede">Ao amanhecer em outros lugares, em Estábias está mais negro que qualquer noite. O Velho desce à praia, deita-se sobre um lençol e morre ali.</p>
      ${P16(17, 20, "Já era dia em outros lugares; ali, noite mais negra e densa que todas as noites; no entanto, muitas tochas e luzes variadas a rompiam. Decidiram sair para a praia e ver de perto se o mar já permitia alguma coisa; ainda permanecia bravo e contrário. Ali, deitado sobre um lençol estendido, pediu uma e outra vez água fria e a bebeu. Depois, as chamas, e o cheiro de enxofre que anuncia as chamas, põem os outros em fuga e o despertam. Apoiando-se em dois escravinhos, levantou-se e logo desabou, como deduzo, porque a respiração foi obstruída pela fumaça mais espessa e a garganta se fechou, a qual nele era por natureza fraca, estreita e muitas vezes inflamada. Quando a luz do dia voltou (era o terceiro depois daquele que ele vira por último), o corpo foi encontrado inteiro, ileso e coberto, tal como estava vestido: a aparência mais de quem descansa do que de um morto.")}
      <p>Plínio conta com contenção. O Velho não morre em ação, mas em silêncio: ${la("innitens servolis duobus assurrexit et statim concidit")}. Plínio dá uma causa com a própria voz (${la("ut ego colligo")}, “como deduzo”): ele não estava lá, e o diz. A última imagem, ${la("habitus corporis quiescenti quam defuncto similior")}, volta à calma da noite anterior: parece dormir.</p>
      <p><b>O terceiro dia.</b> Os romanos contavam de forma inclusiva: ${la('tertius')} a partir do dia em que foi visto pela última vez é dois dias depois pela nossa contagem. Seu corpo foi encontrado a céu aberto onde caiu.</p>
      ${P16(21, 22, "Enquanto isso, em Miseno, minha mãe e eu — mas isso nada tem a ver com a história, e você não quis saber nada além da morte dele. Portanto darei fim. Acrescentarei uma só coisa: que percorri tudo de que participei e tudo que ouvi na hora, quando as coisas são lembradas com mais verdade. Você escolherá o mais importante; pois uma coisa é escrever uma carta, outra uma história; uma coisa escrever a um amigo, outra a todos. Adeus.")}
      <p>A seção 21 se interrompe no meio da frase (<b>aposiopese</b>): ${la("Interim Miseni ego et mater —")}. Plínio se contém, e Tácito pediu mais, e é assim que temos 6.20. O final defende o relato como o de uma testemunha ocular (${la("omnia me quibus interfueram")}) e o entrega ao historiador.</p>`,
    cam: { target: [ST.court + 3, 1, 1.5], az: 24, el: 30, dist: 38 }, lit: 'shore', look: {}, scene: 'court',
    fig: "Na praia de Estábias",
  },
  {
    kicker: '2.3', title: "Miseno: um jovem lendo Lívio", sub: "Carta 6.20.1–10",
    body: `
      <p class="lede">Letter 6.20 is Pliny’s own story, and he tells it with an eye on how he looks. While the ground shakes, he sits in the courtyard reading the historian Livy.</p>
      <p>He opens with a quotation from Vergil, Aeneas’s words to Dido as he begins the story of Troy, ${la("Quamquam animus meminisse horret … incipiam")} (<i>Aeneid</i> 2.12–13): the nephew casts himself, faintly ironically, as an epic hero. Earthquakes had shaken the area for days (${la("Campaniae solitus")}); that night they grew so strong ${la("ut non moveri omnia sed verti crederentur")}.</p>
      ${P20(5, 5, "Não sei se devo chamar de firmeza ou de imprudência (pois eu estava no meu décimo oitavo ano): peço um livro de Tito Lívio e, como se estivesse de folga, leio e até faço os excertos que havia começado. Eis que um amigo do meu tio, que viera havia pouco da Hispânia ao encontro dele, ao ver minha mãe e a mim sentados, e a mim até lendo, repreende a paciência dela e a minha despreocupação. Com não menos atenção, continuo no meu livro.")}
      <p>${la("agebam enim duodevicensimum annum")}: “I was living my eighteenth year,” that is, he was ${M.AGE}. He leaves the reader to judge: ${la("constantiam … an imprudentiam")}.</p>
      <p>At the first hour of daylight they leave the town, a crowd pressing behind. Then the portents (in the figure): the carts slide in opposite directions on level ground; the sea draws back (blue), stranding sea creatures; and on the other side the black cloud.</p>
      ${P20(9, 9, "Além disso, víamos o mar ser sugado de volta para si e, por assim dizer, repelido pelo tremor da terra. Certamente a praia havia avançado e retinha muitos animais marinhos na areia seca. Do outro lado, uma nuvem negra e horrenda, rasgada por rajadas tortuosas e trêmulas de sopro de fogo, abria-se em longas formas de chamas; estas eram semelhantes a relâmpagos e maiores.")}
      <p>The friend from Spain urges them to flee: if his brother (the Elder) is alive he wants them safe; if dead, he wanted them to survive him. They refuse: ${la("non commissuros nos ut de salute illius incerti nostrae consuleremus")}, “we would not allow ourselves, uncertain of his safety, to look after our own,” a result clause after ${la("committere ut")}. <i>Pietas</i> in a sentence.</p>`,
    cam: { target: [ST.flight - 1, 1, -2], az: -12, el: 32, dist: 48 }, lit: 'sea', look: {}, scene: 'flight',
    fig: "O mar recuado em Miseno",
  },
  {
    kicker: '2.4', title: "Fuga no escuro", sub: "Carta 6.20.11–20",
    body: `
      <p class="lede">A nuvem desce sobre o mar e a cidade. Plínio e a mãe saem da estrada e se sentam numa escuridão como a de um quarto fechado com a lamparina apagada.</p>
      ${P20(12, 14, "Então minha mãe suplica, exorta, ordena que eu fuja de qualquer jeito; um jovem podia, dizia ela; ela, pesada de anos e de corpo, morreria bem se não fosse a causa da minha morte. Eu, ao contrário, disse que não me salvaria senão junto com ela; então, tomando-lhe a mão, obrigo-a a apressar o passo. Ela obedece a custo e se recrimina por me atrasar. Já cai cinza, ainda rala. Olho para trás: uma densa escuridão pesava às nossas costas, que, derramada sobre a terra como uma torrente, nos seguia. “Desviemos”, digo, “enquanto vemos, para que não sejamos derrubados na estrada e pisoteados no escuro pela multidão que nos acompanha.” Mal nos sentamos, e veio a noite: não como a de uma noite sem lua ou nublada, mas como a de lugares fechados com a luz apagada. Ouviam-se os gritos das mulheres, o choro dos bebês, os brados dos homens; uns procuravam os pais, outros os filhos, outros os cônjuges com a voz, reconhecendo-os pela voz; estes lamentavam a própria sorte, aqueles a dos seus; havia os que, por medo da morte, pediam a morte.")}
      <p>Leia o estilo:</p>
      <ul>
        <li><b>Assíndeto</b>: ${la("orare hortari iubere")}, três verbos, sem “e”, em infinitivos históricos (infinitivos usados como verbos principais para ação rápida).</li>
        <li><b>Comparação</b>: ${la("torrentis modo")}, a nuvem se derrama como uma torrente; ${la("non qualis illunis aut nubila, sed qualis in locis clausis lumine exstincto")}, a escuridão medida contra dois tipos de noite.</li>
        <li><b>Tricolo e anáfora</b>: ${la("ululatus feminarum, infantum quiritatus, clamores virorum")}; ${la("alii … alii … alii")}; ${la("vocibus requirebant, vocibus noscitabant")}.</li>
        <li><b>Paradoxo</b>: ${la("metu mortis mortem precarentur")}.</li>
      </ul>
      <p>Alguns achavam que os deuses tinham partido e que chegara a última noite do mundo (6.20.15). A luz que voltou foi fogo, depois escuridão de novo, e cinza tão pesada que tinham de ficar de pé sacudindo-a (6.20.16). Plínio admite seu único consolo: ${la("me cum omnibus, omnia mecum perire")}, “que eu morria com tudo, e tudo comigo” (6.20.17).</p>
      ${P20(18, 18, "Por fim aquela escuridão se afinou e se dissipou como que em fumaça ou névoa; logo veio o dia verdadeiro; o sol chegou a brilhar, mas lívido, como costuma ser quando está em eclipse. Aos olhos ainda trêmulos, tudo parecia mudado e coberto de cinza profunda como de neve.")}
      <p>Voltam a Miseno e esperam, ${la("spe ac metu")}, notícias do Velho. A carta termina entregando a Tácito uma história “de modo algum digna da história”, ${la("nequaquam historia digna")}: modesta, e sabendo que será lida.</p>`,
    cam: { target: [ST.flight + 1, 1.5, 0], az: 14, el: 26, dist: 48 }, lit: 'blackcloud', look: {}, scene: 'flight',
    fig: "A nuvem negra os segue",
  },
  {
    kicker: '2.4', title: "Lendo Plínio: uma frase, palavra por palavra", sub: "particípios, orações e os casos de que dependem",
    body: `
      <p class="lede">Pliny packs a scene into one long sentence. Read it by finding the main verb, then attaching everything else to it by its ending.</p>
      ${P16(11, 11, '')}
      <p>The figure takes the last sentence of 6.16.11 as tiles:</p>
      <ul>
        <li>The main verb is ${la('inquit')}, “he says.” Its subject, the Elder, is unnamed but described by the <b>participle</b> ${la("Cunctatus")} (red arch), from the deponent ${la('cunctor')}: “having hesitated”.</li>
        <li>${la("an retro flecteret")}: an <b>indirect question</b> after hesitating, imperfect subjunctive, “whether he should turn back”.</li>
        <li>${la("gubernatori … monenti")} (blue arch): dative noun and present participle, “to the helmsman advising,” wrapped round what he advised: ${la("ut ita faceret")}, an <b>indirect command</b>.</li>
        <li>Then the direct speech: a proverb, ${la("Fortes fortuna iuvat")}, and an imperative, ${la('pete')}.</li>
      </ul>
      <p>${M.G11_EN} (${AT})</p>
      <p>The constructions the exam asks about most in these letters:</p>
      <ul>
        <li><b>Ablative absolute</b>: ${la("profecto avunculo")} (6.20.2), “my uncle having set out”; ${la("lumine exstincto")} (6.20.14), “the light put out.”</li>
        <li><b>Indirect statement</b>: ${la("Vesuvium fuisse postea cognitum est")} (6.16.5), accusative + infinitive after a verb of knowing.</li>
        <li><b>Cum clauses</b>: ${la("cum maxime vera memorantur")} (6.16.22).</li>
        <li><b>Purpose and result</b>: ${la("ut … leniret")} (6.16.12), purpose; ${la("ita … ut … crederentur")} (6.20.3), result, signalled by ${la('ita')}.</li>
        <li><b>Gerundive</b>: ${la("scribenda … legenda")} (6.16.3), “things to be written, to be read”.</li>
      </ul>`,
    cam: { target: [ST.grammar - 1.5, 1.6, 0], az: 0, el: 30, dist: 48 }, lit: 'dative', look: {}, scene: 'grammar',
    fig: "6.16.11, palavra por palavra",
  },
];

const n0 = n => String(n);
export const PLATES = {
  bay: { text: "A baía de Nápoles: o golfo entre o cabo Miseno e a península de Sorrento. Plínio chama a curva de sua costa de sinus.", facts: () => [["De Miseno a Estábias", `cerca de ${M.CROSS_KM} km, em linha reta`], ["De Miseno ao Vesúvio", `cerca de ${M.VESUV_KM} km`]] },
  land: { text: "A costa da Campânia, simplificada em relação ao litoral de hoje. Em 79 d.C., a costa perto de Herculano e Pompeia ficava mais para o interior; a erupção a empurrou para fora.", facts: () => [] },
  vesuvius: { text: "O Vesúvio, perto do meio da terra em volta da baía e visível de quase toda parte. Sua coluna está desenhada crescendo.", facts: () => [['date', `${M.DATE} de agosto de 79 d.C. (os manuscritos)`]] },
  places: { text: "As cidades da baía: Miseno (a frota), Putéolos e Neápolis ao norte; Herculano, Pompeia e Estábias, soterradas, ao sul e a leste.", facts: () => [] },
  elder: { text: "A travessia do Velho: através da baía rumo à costa ao pé da montanha e, depois, com a costa bloqueada, ao sul até Estábias.", facts: () => [['ships', 'quadriremes'], ['motto', "Fortes fortuna iuvat"]] },
  nephew: { text: "A fuga do sobrinho: para fora de Miseno com a mãe, depois saindo da estrada para escapar da multidão no escuro.", facts: () => [['age', n0(M.AGE)]] },
  letter: { text: "Carta 6.16: uma barra por seção, do comprimento da seção em palavras.", facts: () => [['sections', n0(M.nSec(M.L16))], ['words', n0(M.total(M.WORDS16))]] },
  frame: { text: "A moldura: Plínio escreve porque Tácito pediu, para que seu tio viva na história de Tácito.", facts: () => [['to', "Tácito"], ['22', "aliud est enim epistulam aliud historiam"]] },
  narrative: { text: "A narrativa: da nuvem na sétima hora ao corpo encontrado no terceiro dia.", facts: () => [['sections', '4-20']] },
  mountain: { text: "O Vesúvio visto de Miseno: a nuvem se erguia de uma montanha que ninguém ainda sabia nomear.", facts: () => [] },
  cloud: { text: "A nuvem como um pinheiro: um tronco longo, depois ramos se espalhando e se afinando para os lados (6.16.5-6).", facts: s => [['shape', M.cloudU(M.U(s, 'cloud')).crown > 0.5 ? 'spreading' : 'rising']] },
  ash: { text: "Cinza e pedra-pomes caindo da nuvem: brancas ou sujas e manchadas, conforme carregasse terra ou cinza.", facts: () => [] },
  hours: { text: "O dia romano: doze horas de luz do dia, mais longas no verão que no inverno. A sétima começava ao meio-dia.", facts: () => [["dia, 24 de agosto", `${f1h(M.DAY_H)} h`], ["uma hora romana", `cerca de ${Math.round(M.HOUR_MIN)} min`]] },
  villa: { text: "A casa de Pomponiano em Estábias: o quarto (cubiculum) junto ao pátio (area).", facts: () => [] },
  sleeper: { text: "O Velho dormindo: sua respiração pesada ouvida à porta (6.16.13).", facts: () => [] },
  area: { text: "O pátio se enchendo de cinza e pedra-pomes até a porta do quarto ficar bloqueada (6.16.14).", facts: s => [['ash', `${Math.round(100 * M.courtU(M.U(s, 'court')).fill)}% do caminho`]] },
  others: { text: "Ao ar livre, a família amarra travesseiros com panos contra a chuva de pedras-pomes (6.16.16).", facts: () => [] },
  shore: { text: "A praia: o Velho se deita sobre um lençol, bebe água fria, levanta-se apoiado em dois escravos e desaba (6.16.18-19).", facts: () => [['slaves', n0(M.SLAVES)], ['found', (M.FOUND === 3 ? "o terceiro dia, contando de forma inclusiva" : `dia ${M.FOUND}, contando de forma inclusiva`)]] },
  sulfur: { text: "As chamas e o cheiro de enxofre que as anuncia põem os outros em fuga (6.16.18).", facts: () => [] },
  road: { text: "A estrada saindo de Miseno, onde a família para depois de passar dos edifícios (6.20.8).", facts: () => [] },
  sea: { text: "O mar sugado de volta, a praia avançada, criaturas marinhas deixadas na areia seca (6.20.9).", facts: () => [] },
  family: { text: "Plínio e a mãe: ela o exorta a deixá-la; ele toma sua mão e a faz andar mais depressa (6.20.12).", facts: () => [["sua idade", n0(M.AGE)]] },
  crowd: { text: "A multidão que segue a família, preferindo o plano alheio ao próprio (6.20.7).", facts: () => [] },
  carts: { text: "Carros conduzidos em direções opostas em terreno plano, nem parados mesmo calçados com pedras (6.20.8).", facts: () => [] },
  blackcloud: { text: "A nuvem negra, derramada sobre a terra como uma torrente (6.20.13), depois uma escuridão como a de um quarto fechado com a lamparina apagada (6.20.14).", facts: () => [] },
  line11: { text: "A carta 6.16.11 como peças de palavras: o fim da travessia.", facts: () => [['translation', M.G11_EN]] },
  subject: { text: "Cunctatus: um particípio perfeito de verbo depoente, portanto de sentido ativo, que descreve o sujeito de inquit.", facts: () => [] },
  dative: { text: "gubernatori … monenti: dativo singular, o substantivo e seu particípio emoldurando a ordem indireta ut ita faceret.", facts: () => [] },
};
function f1h(x) { return x.toFixed(1); }
