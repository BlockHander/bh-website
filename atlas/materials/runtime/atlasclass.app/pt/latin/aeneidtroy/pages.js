// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Tradução escrita para o Atlas.";
// numbered lines of Latin, then the source; en: an Atlas translation under them
const poem = (ls, s, en) => `<ol class="passage" start="${ls[0].n}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${ls.map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(s)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const L = (b, a, z) => M.T && Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `Virgílio, <i>Eneida</i> ${b}.${a}–${z} (The Latin Library). ${AT}`;
// a scansion written out: syllables in their feet, long ¯ and short ˘, elisions struck
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => `${r.syl[i].t}`).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const p4 = M.PATTERN['1.1'];

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "A Eneida: Livros 1 e 2", sub: "a epopeia começa: armas, uma tempestade, uma rainha e um cavalo",
    body: `
      <p class="lede">Vergil’s <i>Aeneid</i> is the story of how a defeated Trojan prince, Aeneas, carried his family, his people and his gods from burning Troy to Italy, where his descendants would found Rome.</p>
      <p>Vergil (70–19 BCE) wrote it in the last decade of his life, under the emperor Augustus, who claimed descent from Aeneas through Aeneas’s son Iulus. The poem is a foundation legend with a political point: the Romans were fated to rule, and Augustus was the fate fulfilled. Vergil left it unfinished at his death; it has twelve books, about ten thousand lines of dactylic hexameter.</p>
      <p>The figure follows the voyage. Book 1 opens near the end of it, <i>in medias res</i>: the Trojans have sailed from Sicily for Italy when Juno sends a storm that throws them onto the coast of Africa, by Carthage. There Aeneas tells Queen Dido the story so far: the fall of Troy (Book 2) and seven years of wandering (Book 3). The red line is that story laid out in order, from Troy round Greece and Sicily to Carthage, then on to Cumae and the Tiber.</p>
      <p>This chapter reads the required lines from Books 1 and 2 (CED Unit 4): the opening (1.1–33), the storm (1.88–107), Queen Dido (1.496–508), and Laocoön and the horse (2.40–56, 201–249). With them come the tools for reading verse: <b>dactylic hexameter</b>, <b>elision</b>, the <b>caesura</b>, and Vergil’s word order. Unit 4 also has three Teacher’s Choice poetry readings; the last chapter of this book reads poetry at sight.</p>
      <p>On the AP exam, Vergil is half the syllabus: a short set and a long set of multiple-choice questions on required lines, and Free-Response Questions 1–3 may use him (one or more of them always will, since no exam uses only one author for those three).</p>`,
    cam: { target: geoAt(18.3, 38.8, 0), az: 0, el: 64, dist: 34 }, lit: 'voyage', look: {}, scene: 'voyage',
    fig: "A viagem, de Troia ao Lácio",
  },
  {
    kicker: '4.4', title: "O proêmio: “as armas e o varão”", sub: "Eneida 1.1–11: assunto, invocação, pergunta",
    body: `
      <p class="lede">An epic opens with a <b>proem</b>: the poet names his subject and calls on a Muse to tell it. Vergil’s first two words are his subject: ${la("arma virumque")}, “arms and the man.”</p>
      ${poem(M.PROEM, VG(1, 1, 11), "Canto as armas e o varão que primeiro, exilado pelo destino, veio das praias de Troia à Itália e às praias lavínias, muito agitado em terras e no mar pela força dos deuses, por causa da ira rancorosa da cruel Juno, e tendo sofrido muito também na guerra, até fundar uma cidade e levar seus deuses ao Lácio; dele vieram a raça latina, os pais albanos e as muralhas da altiva Roma. Musa, lembra-me as causas: por que ofensa à sua divindade, ou magoada com quê, a rainha dos deuses levou um homem notável pela piedade a passar por tantas desgraças, a enfrentar tantos trabalhos? Há tamanhas iras nos espíritos celestes?")}
      <p>Read it as three movements, lit in turn on the leaf:</p>
      <ul>
        <li><b>The subject</b> (lines 1–7, red): ${la('arma')} looks to the war poetry of Homer’s <i>Iliad</i>, ${la('virum')} to the wandering man of the <i>Odyssey</i>. One relative clause, ${la("qui primus …")}, runs on for seven lines and ends on ${la("altae moenia Romae")}, “the walls of lofty Rome”: the whole poem’s goal is its last word.</li>
        <li><b>The invocation</b> (line 8, blue): ${la("Musa, mihi causas memora")}. Vergil asks the Muse not for the story but for its <i>causes</i>.</li>
        <li><b>The question</b> (line 11, red): ${la("Tantaene animis caelestibus irae?")} The proem ends on a question about the gods that the poem never fully answers.</li>
      </ul>
      <p>Two words to watch from the start. ${la("fato profugus")}: Aeneas is “an exile <i>by fate</i>,” driven by a plan bigger than he is. ${la("insignem pietate virum")}: a man “outstanding in <i>pietas</i>,” the Roman duty to gods, country and family. Juno’s anger against a dutiful man is the problem the poem sets.</p>
      <p><i>On the exam:</i> a question may ask what ${la('cano')} or ${la("Musa")} signals (the conventions of epic), or what ${la('fato')} contributes (Aeneas’s journey is fated, not chosen).</p>`,
    cam: { target: [ST.proem, 3.4, 0], az: 0, el: 6, dist: 42 }, lit: 'proem', look: {}, scene: 'proem',
    fig: "O proêmio, 1.1–11",
  },
  {
    kicker: '4.4', title: "Hexâmetro datílico", sub: "sílabas longas e breves, seis pés por verso",
    body: `
      <p class="lede">Latin verse is built from the <b>length</b> of syllables, not their stress. Every line of the <i>Aeneid</i> is a <b>dactylic hexameter</b>: six feet, each a <b>dactyl</b> (long, short, short: ¯ ˘ ˘) or a <b>spondee</b> (long, long: ¯ ¯).</p>
      <p>In the figure each syllable is a block, a long one twice as wide as a short (red long, paper short). So a dactyl and a spondee are the same width, and the line has an even beat of six. The rules of the line:</p>
      <ul>
        <li>Feet 1–4: dactyl or spondee, the poet’s choice.</li>
        <li>Foot 5: almost always a dactyl (¯ ˘ ˘).</li>
        <li>Foot 6: two syllables, the first long; the last may be long or short (it counts as long). So every line ends ¯ ˘ ˘ | ¯ ×, the “shave and a haircut” cadence.</li>
      </ul>
      <p>A syllable is <b>long</b> if:</p>
      <ul>
        <li><b>by nature</b>: its vowel is long (the ${la('ā')} of ${la('canō')}), which you learn with the word or its ending;</li>
        <li>it holds a <b>diphthong</b>: ae, oe, au (${la("Troiae")}, ${la('saevae')});</li>
        <li><b>by position</b>: its vowel is followed by two consonants, in the same word or across a word break (${la("Arma")}: the a before r-m). x and z count as two; h counts as none; qu counts as one.</li>
      </ul>
      <p>A vowel before another vowel in the same word is short (the ${la('i')} of ${la("Lavinia")}). A mute and a liquid (p, b, t, d, c, g + l or r) together may leave the syllable short or make it long (${la('patres')}).</p>
      <p>Line 1, scanned (top row):</p>
      ${scanned('1.1')}
      <p>That is ${M.feetOf('1.1').slice(0, 5).join(', ')}, then the final foot: ${M.nDactyls('1.1')} dactyls and the rest spondees. Count to check: a line has 12 syllables plus one for every dactyl, so line 1, with ${M.nDactyls('1.1')} dactyls, has ${12 + M.nDactyls('1.1')} syllables.</p>
      <p><i>On the exam:</i> you will be asked for the pattern of the first four feet of a line (as ${la(p4.slice(0, 4).split('').join(''))} for line 1: D for dactyl, S for spondee) or to scan a line in Free-Response Question 1. Start from the end: the last five syllables are ¯ ˘ ˘ ¯ ×, which leaves only the first four feet to work out.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'hexameter', look: {}, scene: 'meter',
    fig: "O verso 1.1 como blocos longos e breves",
  },
  {
    kicker: '4.4', title: "Elisão e cesura", sub: "o que o verso engole, e onde ele respira",
    body: `
      <p class="lede">Two more features let you scan any line: <b>elision</b>, where a syllable disappears, and the <b>caesura</b>, a pause where a word ends inside a foot.</p>
      <p><b>Elision</b>: when a word ends in a vowel, a diphthong or a vowel + m, and the next word begins with a vowel or h, the first word’s last syllable is swallowed and not counted. Line 3 has two in a row (second row, the ghost blocks above the line):</p>
      ${poem(M.T && [{ n: 3, text: M.T['1.3'] }], VG(1, 3, 3).replace('3–3', '3'), "muito agitado tanto em terras quanto no mar")}
      ${scanned('1.3')}
      <p>${la("multum ille et")} is read ${la("mult’ ill’ et")}: the -um of ${la('multum')} and the -e of ${la('ille')} vanish, and what is left of each word (${la('mult-')}, ${la('ill-')}) is long by position. Scanning skips the elided syllable entirely: always mark elisions first, then count.</p>
      <p>The <b>caesura</b> is a word end inside a foot, usually the third (the red post in each row). After a long syllable it is <b>strong</b>, after the first short of a dactyl <b>weak</b>. In line 1 it falls after ${la('cano')}: “Arma virumque cano, ‖ Troiae qui primus ab oris.” A caesura often marks a pause in sense, so the two halves of the line can be weighed against each other. Line 33, which closes the opening, pivots the same way:</p>
      ${poem([{ n: 33, text: M.T['1.33'] }], VG(1, 33, 33).replace('33–33', '33'), "Tão grande fardo era fundar a raça romana!")}
      ${scanned('1.33')}
      <p>Three spondees in four feet make the line heavy and slow, the sound of ${la("tantae molis")}, “so great a burden.” Meter can mirror meaning: spondees for weight, effort or solemnity; dactyls for speed. Say what the rhythm does, not only what it is.</p>`,
    cam: { target: [ST.meter - 0.4, 2.2, 0], az: -8, el: 14, dist: 42 }, lit: 'elision', look: {}, scene: 'meter',
    fig: "Elisão e cesura em 1.3 e 1.33",
  },
  {
    kicker: '4.4', title: "A ordem das palavras: lendo um verso de Virgílio", sub: "são as terminações, não as posições, que unem as palavras",
    body: `
      <p class="lede">In Latin poetry, an adjective may stand far from its noun. The endings say what goes with what: an adjective agrees with its noun in gender, number and case.</p>
      <p>Line 4 has two noun–adjective pairs, and they cross:</p>
      ${poem([{ n: 4, text: M.T['1.4'] }], VG(1, 4, 4).replace('4–4', '4'), M.ORDER_EN)}
      <ul>
        <li>${la("saevae … Iunonis")} (red, A): both genitive singular feminine, “of savage Juno.”</li>
        <li>${la("memorem … iram")} (blue, B): both accusative singular feminine, “the mindful anger,” the object of ${la('ob')}.</li>
      </ul>
      <p>The order is A B A B: <b>interlocking word order</b>, or <b>synchysis</b>. The arches in the figure join each pair. The effect: Juno and her anger are woven into one another, as if she <i>is</i> her anger.</p>
      <p>Its mirror is <b>chiasmus</b>, A B B A, which sets two pairs against each other. And Vergil often frames a line with a pair, adjective first and noun last, so the line holds the picture between them: ${la("Tantae molis erat Romanam condere gentem")} delays ${la('gentem')} until the end, where ${la("Romanam … gentem")} lands with full weight.</p>
      <p><b>How to read a line:</b> find the verb; find its subject (nominative) and object (accusative); then match every adjective to a noun by its ending, ignoring where it stands. In ${la("vi superum saevae memorem Iunonis ob iram")}: ${la('superum')} is genitive plural (an old form of ${la('superorum')}), “of the gods,” going with ${la('vi')}.</p>
      <p><i>On the exam:</i> “In line 4, ${la('saevae')} modifies …” or “the word order in line 4 emphasizes …”. Check case, number and gender, not position; a nearby noun in the wrong case is the usual trap.</p>`,
    cam: { target: [ST.order, 1.4, 0], az: 0, el: 34, dist: 25 }, lit: 'pairA', look: {}, scene: 'order',
    fig: "Verso 1.4: dois pares, entrelaçados",
  },
  {
    kicker: '4.4', title: "A ira de Juno e Cartago", sub: "Eneida 1.12–33: as causas que se pedem à Musa",
    body: `
      <p class="lede">The Muse answers at once. There was an ancient city, Carthage, that Juno loved above all lands, and she had heard that a race of Trojan blood would one day overthrow it.</p>
      ${poem(L(1, 12, 22), VG(1, 12, 22), "Havia uma antiga cidade (colonos de Tiro a habitavam), Cartago, defronte da Itália e das longínquas bocas do Tibre, rica em recursos e ferocíssima nas lides da guerra, que se diz que Juno estimava só ela acima de todas as terras, com Samos em segundo lugar; ali estavam suas armas, ali seu carro; já então a deusa pretende e favorece que seja ela a soberana das nações, se de algum modo os Fados o permitirem. Mas ouvira que uma descendência de sangue troiano estava sendo gerada, que um dia destruiria as cidadelas tírias; que dela viria um povo de vasto domínio e soberbo na guerra para a ruína da Líbia: assim fiavam os Fados.")}
      <p>On the map, Carthage (red) faces Italy across the sea: ${la("Italiam contra")}. To a Roman reader the prophecy had already come true. Rome fought Carthage in the three Punic Wars (264–146 BCE) and destroyed it in 146 BCE. Vergil’s Juno is fighting history itself.</p>
      <p>Lines 23–28 give her older grudges: the Trojan War she fought for the Greeks, the <b>judgment of Paris</b> (he gave the prize for beauty to Venus, not to her: ${la("iudicium Paridis spretaeque iniuria formae")}, “the judgment of Paris and the insult to her scorned beauty”), and Ganymede, the Trojan boy taken to be Jupiter’s cupbearer. So she keeps the Trojans ${la("iactatos aequore toto")}, “tossed over the whole sea,” far from Latium, and the opening closes on line 33: ${la("Tantae molis erat Romanam condere gentem")}.</p>
      <p>Notice the structure: the proem asked a question (${la("Tantaene animis caelestibus irae?")}); these lines answer it with causes, and line 33 sums up the cost. The gods drive the plot.</p>`,
    cam: { target: geoAt(12.5, 38.5, 0), az: 0, el: 60, dist: 20 }, lit: 'stops', look: {}, scene: 'voyage',
    fig: "Cartago, defronte da Itália",
  },
  {
    kicker: '4.5', title: "A tempestade", sub: "Eneida 1.88–107: Eneias gostaria de ter morrido em Troia",
    body: `
      <p class="lede">Juno suborna Éolo, rei dos ventos, para destruir a frota. Virgílio faz a tempestade acontecer no som e na ordem das palavras.</p>
      ${poem(L(1, 88, 101), VG(1, 88, 101), "De repente as nuvens arrebatam o céu e a luz do dia dos olhos dos troianos; a noite negra pousa sobre o mar. Os polos trovejaram, e o ar superior reluz com fogos frequentes, e tudo ameaça os homens de morte iminente. De imediato os membros de Eneias se soltam de frio: ele geme e, estendendo as duas palmas às estrelas, profere tais palavras: “Ó três e quatro vezes felizes aqueles a quem coube morrer diante dos olhos dos pais sob as altas muralhas de Troia! Ó Diomedes, filho de Tideu, o mais valente da raça dos dânaos! Não pude eu cair nas planícies de Ílion e derramar esta vida por tua mão direita, onde jaz o feroz Heitor pela arma de Aquiles, onde jaz o enorme Sarpédon, onde o Simoente arrebata e rola sob suas ondas tantos escudos e elmos de homens, e corpos valentes?”")}
      <p>Nossa primeira visão do herói não é heroica. ${la("solvuntur frigore membra")}: seus membros se afrouxam de medo gélido. Suas primeiras palavras desejam que tivesse morrido em Troia, ${la("O terque quaterque beati")}, “Ó três e quatro vezes felizes” (um eco de Odisseu numa tempestade na <i>Odisseia</i> de Homero, Livro 5). O homem da ${la('pietas')} é também um homem em desespero; Virgílio nos deixa ver os dois.</p>
      ${poem(L(1, 102, 107), VG(1, 102, 107), "Enquanto lança tais palavras, uma rajada uivando do norte atinge a vela de frente e ergue as ondas até as estrelas. Os remos se quebram; então a proa gira e oferece o flanco às ondas; segue-se, em amontoado, uma montanha íngreme de água. Uns ficam suspensos na crista de uma onda; para outros o mar escancarado abre o chão entre as ondas; a vaga enfurece-se com areia.")}
      <p>Na figura, os ventos (azul) atacam dos quatro quadrantes, o navio balança e a onda (vermelho) se ergue. O verso 105 termina numa palavra de uma só sílaba, ${la('mons')}, o que é raro no hexâmetro: o verso desaba sobre ela. Escandido:</p>
      ${scanned('1.105')}
      <p>Procure os recursos que o CED nomeia: a <b>aliteração</b> (o p de ${la('procella')}, ${la('prora')}, ${la('praeruptus')}), a <b>hipérbole</b> (${la("fluctus ad sidera tollit")}: “ergue as ondas até as estrelas”) e os presentes vívidos (${la("franguntur, avertit, dat, insequitur")}) que põem o leitor no convés.</p>`,
    cam: { target: [ST.storm, 1.6, 0], az: 14, el: 18, dist: 48 }, lit: 'wave', look: {}, scene: 'storm',
    fig: "A tempestade, 1.102–105",
  },
  {
    kicker: '4.5', title: "A rainha Dido: o símile de Diana", sub: "Eneida 1.496–508",
    body: `
      <p class="lede">Shipwrecked at Carthage, Aeneas sees the queen for the first time, through a <b>simile</b>: Dido walks among her people as the goddess Diana leads her dancers.</p>
      ${poem(M.DIDO, VG(1, 496, 508), "a rainha, Dido, belíssima de forma, caminhou ao templo com grande multidão de jovens a acotovelar-se em torno dela. Como nas margens do Eurotas ou pelas cristas do Cinto Diana conduz seus coros, e atrás dela mil ninfas das montanhas se reúnem de um lado e de outro; ela leva a aljava ao ombro e, ao andar, sobrepuja todas as deusas: alegrias passam pelo coração silencioso de Latona: tal era Dido, tal ela se levava feliz por entre eles, ativando a obra e o seu futuro reino. Então às portas da deusa, sob o teto abobadado do templo, cercada de armas e apoiada em seu alto trono, sentou-se. Ela dava leis e regras aos homens, e repartia o trabalho das obras em partes justas ou o sorteava.")}
      <p>The simile is framed by ${la("qualis … talis")}, “as … so” (the arch in the figure). Everything between them is about Diana: the dance, the thousand nymphs, the quiver, her mother Latona’s silent joy. Then ${la("talis erat Dido")} turns it onto the queen.</p>
      <p>What carries over: Diana is a virgin goddess of the hunt, tall, admired, at the center of a crowd. Dido is a widow who has sworn loyalty to her dead husband, a leader whom her people follow. The simile praises her poise and authority, and it is unsettling too: Diana is the goddess who refused love. Readers of Book 4 know what Venus is about to do to this queen.</p>
      <p>Lines 507–508 show her at work: ${la("iura dabat legesque viris")}, she gives laws and divides the labor fairly. Dido is a founder, building a city as Aeneas must; the poem sets the two side by side.</p>
      <p><i>On the exam:</i> “The simile in lines 498–502 compares …” (Dido to Diana) and “What does the comparison suggest about Dido?” (her beauty, dignity and command). Find the frame words: ${la('qualis')}/${la('talis')}, ${la('velut')}, ${la('ut')}, ${la('sic')}.</p>`,
    cam: { target: [ST.simile, 1.5, 0], az: 0, el: 22, dist: 36 }, lit: 'simile', look: {}, scene: 'simile',
    fig: "qualis Diana … talis Dido",
  },
  {
    kicker: '4.6', title: "Laocoonte: “temo os gregos”", sub: "Eneida 2.40–56",
    body: `
      <p class="lede">O Livro 2 é a própria história de Eneias sobre a última noite de Troia, contada a Dido. Os gregos partiram, deixando um enorme cavalo de madeira. Laocoonte, um sacerdote, desce correndo da cidadela para impedir que seu povo o leve para dentro.</p>
      ${poem(M.LAOC, VG(2, 40, 56), "Primeiro ali, com grande multidão a acompanhá-lo, Laocoonte desce correndo, ardente, do alto da cidadela, e de longe: “Ó cidadãos infelizes, que tamanha loucura é esta? Credes que o inimigo partiu? Ou pensais que algum presente dos dânaos careça de ardis? É assim que se conhece Ulisses? Ou há aqueus escondidos fechados nesta madeira, ou esta máquina foi construída contra nossas muralhas, para espiar nossas casas e descer sobre a cidade do alto, ou alguma fraude se oculta; não confieis no cavalo, troianos. Seja o que for, temo os dânaos mesmo quando trazem presentes.” Assim falou e, com força poderosa, arremessou uma enorme lança contra o flanco e o ventre da fera, curvo de juntas. Ela ficou vibrando e, ferido o ventre, as cavernas ocas ressoaram e deram um gemido. E se os destinos dos deuses, se nossa mente não fosse perversa, ele nos teria levado a profanar com ferro os esconderijos argivos, e Troia agora estaria de pé, e tu, alta cidadela de Príamo, permanecerias.")}
      <p>O discurso de Laocoonte é uma sequência de perguntas urgentes e um <b>tricólon</b> de possibilidades, ${la("aut … aut … aut")} (versos 45–48), terminando no verso que todos lembram: ${la("timeo Danaos et dona ferentis")}, “temo os gregos mesmo quando trazem presentes”. (${la('ferentis')} é um particípio acusativo plural, = ${la('ferentes')}; ${la('et')} aqui significa “mesmo”.)</p>
      <p>A lança dele (vermelha, na figura) atinge o flanco do cavalo, o cavalo vibra e o ventre oco ressoa: ${la("insonuere cavae gemitumque dedere cavernae")}. O c duro repetido e o rumor de ${la("-ere … -ere")} fazem o som da madeira oca; dentro, ocultos (azul), os gregos esperam. A verdade é <i>ouvida</i> e ignorada.</p>
      <p>Os versos 54–56 são uma <b>condição contrária ao fato</b>: ${la("si … fuisset, impulerat … staret … maneres")}, “se nossa mente não fosse perversa, ele nos teria levado …; Troia agora estaria de pé”. E o último verso se volta para a própria cidadela, ${la("Priamique arx alta maneres")}: <b>apóstrofe</b>, a dor do homem que conta a história anos depois.</p>`,
    cam: { target: [ST.horse - 2, 2.6, 0], az: 12, el: 14, dist: 34 }, lit: 'spear', look: {}, scene: 'horse',
    fig: "A lança de Laocoonte no cavalo",
  },
  {
    kicker: '4.6', title: "As serpentes e o cavalo dentro das muralhas", sub: "Eneida 2.201–249",
    body: `
      <p class="lede">Then a portent: two serpents swim from Tenedos, kill Laocoön’s two sons and Laocoön himself, and glide to the temple of Minerva. The Trojans read it as punishment for striking the sacred horse, and haul it in.</p>
      ${poem(L(2, 201, 212), VG(2, 201, 212), "Laocoonte, sorteado como sacerdote de Netuno, sacrificava um enorme touro nos altares solenes. Mas eis que, de Tênedos, pelo mar calmo (estremeço ao contá-lo), duas serpentes em imensas espirais se apoiam no mar e, lado a lado, rumam para a praia; seus peitos erguidos entre as ondas e suas cristas cor de sangue se elevam acima da água; o resto roça o mar atrás e curva os enormes dorsos em espiral. Um som se levanta com a espuma do mar; e já ocupavam os campos, os olhos ardentes injetados de sangue e fogo, lambendo as bocas sibilantes com línguas vibrantes. Dispersamo-nos, exangues à vista.")}
      <p>Vergil makes you hear them: ${la("sibila lambebant linguis vibrantibus ora")}, the hissing s and l of “licking their hissing mouths with quivering tongues.” The snakes are a portent, and the Trojans misread it, as the gods intend.</p>
      ${poem(L(2, 234, 245), VG(2, 234, 245), "Abrimos brecha nas muralhas e deixamos aberta a defesa da cidade. Todos se preparam para a obra, e sob seus pés colocam o deslizar de rodas, e esticam cordas de cânhamo em seu pescoço; a máquina fatal sobe as muralhas, prenhe de armas. Em torno dela meninos e donzelas cantam hinos sagrados e se alegram em tocar a corda com a mão; ela avança e desliza ameaçadora para o meio da cidade. Ó pátria, ó Ílion, morada dos deuses, e muralhas dos dardânios famosas na guerra! Quatro vezes, no próprio limiar do portão, ela parou, e quatro vezes as armas fizeram soar um ruído em seu ventre; apesar disso insistimos, esquecidos e cegos de loucura, e colocamos o monstro de mau agouro na cidadela sagrada.")}
      <p>The figure follows lines 234–245: the Trojans break their own wall, children sing as they haul, and at the gate the horse halts ${M.HALTS} times, the arms clanging inside each time (red), ${la("quater ipso in limine portae substitit atque utero sonitum quater arma dedere")}. Four warnings, and ${la("instamus tamen immemores caecique furore")}: “we press on nonetheless, heedless and blind with madness.”</p>
      <p><b>Dramatic irony</b> drives the whole scene: the reader, and the narrator, know what is in the horse. Note how Vergil keeps calling it a ${la('machina')} and a ${la('monstrum')}, and how the children’s joy (${la('gaudent')}) sits beside ${la('fatalis')}. Then Cassandra, fated never to be believed, prophesies in vain (2.246–247), and the Trojans spend their last day decking the temples with festive garlands.</p>
      <p><i>On the exam:</i> a long set on these lines may ask about the sound effects (${la('sibila')}), the portent and how the Trojans read it, the apostrophe ${la("o patria")}, or the meaning of ${la("fatalis machina")}. For the short essay, the Trojans’ blindness is a strong claim: support it with ${la("immemores caecique furore")} and the four ignored halts.</p>`,
    cam: { target: [ST.walls, 2.4, 0], az: 26, el: 20, dist: 42 }, lit: 'halts', look: {}, scene: 'walls',
    fig: "Quatro paradas no portão",
  },
];

const n0 = n => String(n);
export const PLATES = {
  voyage: { text: "A rota de Eneias de Troia ao Lácio, na ordem dos acontecimentos: os Livros 2 e 3 são a história que ele conta a Dido, narrada em Cartago no Livro 1.", facts: () => [['stops', n0(M.STOPS.length)], ["Livro 1", "a tempestade, até Cartago"]] },
  stops: { text: "Onde os troianos desembarcam: Trácia, Delos, Creta, as Estrófades, Ácio, Butroto e Sicília (Livro 3), Cartago (Livro 1), Cumas (Livro 6), o Tibre (Livro 7).", facts: () => [['red', "Cartago"], ['blue', "Troia"]] },
  fleet: { text: "O navio de Eneias. Ele partiu com vinte navios (1.381); depois da tempestade, reúne sete na costa líbia (1.170).", facts: () => [['ships', "20 no começo, 7 juntos depois da tempestade"]] },
  proem: { text: "Eneida 1.1-11: uma barra por verso, tão longa quanto o verso. O assunto nos versos 1-7, a invocação no verso 8, a pergunta no verso 11.", facts: () => [['lines', '11'], ["primeiras palavras", "arma virumque cano"]] },
  poet: { text: "O poeta fala em primeira pessoa: “cano”, eu canto. O narrador da Eneida raramente diz “eu”; quando diz, importa.", facts: () => [['verb', "cano, primeira pessoa do singular do presente"]] },
  muse: { text: 'The Muse: the goddess of poetry whom an epic poet invokes. Vergil asks her for causes.', facts: () => [['line', "8: Musa, mihi causas memora"]] },
  hexameter: { text: "Cada bloco é uma sílaba; os blocos longos têm o dobro da largura dos breves, de modo que um dátilo (¯ ˘ ˘) e um espondeu (¯ ¯) ocupam o mesmo espaço.", facts: () => M.ROWS.map(r => [r.k, M.PATTERN[r.k] + ' + ¯ ×']) },
  elision: { text: "Sílabas elididas: uma vogal final ou vogal + m engolida pela primeira vogal da palavra seguinte. Não são contadas.", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].elided.map(e => e.t).join(', ') || 'none']) },
  caesura: { text: "A cesura: o fim de uma palavra dentro de um pé, aqui no terceiro. Forte depois de uma sílaba longa, fraca depois de uma breve.", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].caesura ? `pé ${M.SCAN[r.k].caesura.foot}, ${M.SCAN[r.k].caesura.kind}` : 'none']) },
  beat: { text: "A batida do leitor: um marcador por sílaba, lido no tempo, com uma longa durando o dobro de uma breve.", facts: () => [] },
  line14: { text: "Eneida 1.4 como peças de palavras na ordem de Virgílio. As terminações, não as posições, dizem quais palavras concordam.", facts: () => [['translation', M.ORDER_EN]] },
  pairA: { text: "saevae … Iunonis: genitivo singular feminino. “Da cruel Juno.”", facts: () => [['order', "A B A B (síncise)"]] },
  pairB: { text: "memorem … iram: acusativo singular feminino, objeto de ob. “A ira rancorosa.”", facts: () => [['order', "A B A B (síncise)"]] },
  sea: { text: "“Eripiunt subito nubes caelumque diemque”: as nuvens arrebatam o céu e a luz do dia (1.88).", facts: () => [] },
  ship: { text: "O navio: seus remos se quebram, a proa gira e oferece o flanco às ondas (1.104-105).", facts: () => [['verbs', "franguntur, avertit, dat"]] },
  wave: { text: "praeruptus aquae mons: uma montanha íngreme de água. O verso 105 termina no monossílabo mons.", facts: () => [['1.105', M.PATTERN['1.105'] + ' + ¯ ×']] },
  winds: { text: "Os ventos que Éolo solta: Euro (leste), Noto (sul) e Africo (sudoeste) saem juntos (1.85-86); Aquilão (norte) atinge a vela (1.102).", facts: () => [] },
  diana: { text: "Diana: deusa virgem da caça, com sua aljava (pharetram … fert umero).", facts: () => [['frame', 'qualis']] },
  nymphs: { text: "“mille secutae … oreades”: mil ninfas das montanhas a seguem em multidão.", facts: () => [] },
  dido: { text: "Dido, rainha de Cartago, caminhando para o templo de Juno entre seu povo.", facts: () => [['frame', "talis erat Dido"]] },
  tyrians: { text: "“magna iuvenum stipante caterva”: a multidão de jovens em torno de Dido, como as ninfas em torno de Diana.", facts: () => [] },
  simile: { text: "A moldura do símile: qualis (como) … talis (assim). Tudo entre eles é Diana; depois, Dido.", facts: () => [['lines', '498-504']] },
  horse: { text: "O cavalo de madeira, oco, com gregos escondidos dentro (azul, vistos através do flanco).", facts: () => [['2.45', "aut hoc inclusi ligno occultantur Achivi"]] },
  arx: { text: "A cidadela de Troia, de onde Laocoonte desce correndo.", facts: () => [] },
  laocoon: { text: "Laocoonte, sacerdote de Netuno: o único troiano que argumenta contra o cavalo.", facts: () => [['2.49', "timeo Danaos et dona ferentis"]] },
  spear: { text: "A lança de Laocoonte atinge o flanco do cavalo; o ventre oco ressoa (2.50-53).", facts: () => [['2.52', "stetit illa tremens"]] },
  walls: { text: "As muralhas de Troia, que os próprios troianos abrem para levar o cavalo para dentro (2.234).", facts: () => [] },
  horse2: { text: "“scandit fatalis machina muros feta armis”: a máquina fatal sobe as muralhas, prenhe de armas (2.237-238).", facts: () => [] },
  halts: { text: "Quatro vezes no limiar o cavalo parou, e quatro vezes as armas lá dentro retiniram (2.242-243). Os troianos insistem.", facts: () => [['halts', n0(M.HALTS)]] },
  children: { text: "“pueri circum innuptaeque puellae sacra canunt funemque manu contingere gaudent” (2.238-239).", facts: () => [] },
};
