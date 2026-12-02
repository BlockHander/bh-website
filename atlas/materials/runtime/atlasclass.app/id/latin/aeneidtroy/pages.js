// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Terjemahan ditulis untuk Atlas.";
// numbered lines of Latin, then the source; en: an Atlas translation under them
const poem = (ls, s, en) => `<ol class="passage" start="${ls[0].n}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${ls.map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(s)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const L = (b, a, z) => M.T && Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `Vergil, <i>Aeneid</i> ${b}.${a}–${z} (The Latin Library). ${AT}`;
// a scansion written out: syllables in their feet, long ¯ and short ˘, elisions struck
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => `${r.syl[i].t}`).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const p4 = M.PATTERN['1.1'];

export const PAGES = [
  {
    kicker: "Bab 4", title: "Aeneid: Buku 1 dan 2", sub: "epos dimulai: senjata, badai, seorang ratu, dan seekor kuda",
    body: `
      <p class="lede">Vergil’s <i>Aeneid</i> is the story of how a defeated Trojan prince, Aeneas, carried his family, his people and his gods from burning Troy to Italy, where his descendants would found Rome.</p>
      <p>Vergil (70–19 BCE) wrote it in the last decade of his life, under the emperor Augustus, who claimed descent from Aeneas through Aeneas’s son Iulus. The poem is a foundation legend with a political point: the Romans were fated to rule, and Augustus was the fate fulfilled. Vergil left it unfinished at his death; it has twelve books, about ten thousand lines of dactylic hexameter.</p>
      <p>The figure follows the voyage. Book 1 opens near the end of it, <i>in medias res</i>: the Trojans have sailed from Sicily for Italy when Juno sends a storm that throws them onto the coast of Africa, by Carthage. There Aeneas tells Queen Dido the story so far: the fall of Troy (Book 2) and seven years of wandering (Book 3). The red line is that story laid out in order, from Troy round Greece and Sicily to Carthage, then on to Cumae and the Tiber.</p>
      <p>This chapter reads the required lines from Books 1 and 2 (CED Unit 4): the opening (1.1–33), the storm (1.88–107), Queen Dido (1.496–508), and Laocoön and the horse (2.40–56, 201–249). With them come the tools for reading verse: <b>dactylic hexameter</b>, <b>elision</b>, the <b>caesura</b>, and Vergil’s word order. Unit 4 also has three Teacher’s Choice poetry readings; the last chapter of this book reads poetry at sight.</p>
      <p>On the AP exam, Vergil is half the syllabus: a short set and a long set of multiple-choice questions on required lines, and Free-Response Questions 1–3 may use him (one or more of them always will, since no exam uses only one author for those three).</p>`,
    cam: { target: geoAt(18.3, 38.8, 0), az: 0, el: 64, dist: 34 }, lit: 'voyage', look: {}, scene: 'voyage',
    fig: "Pelayaran, dari Troya ke Latium",
  },
  {
    kicker: '4.4', title: "Proem: “senjata dan sang pria”", sub: "Aeneid 1.1–11: subjek, seruan, pertanyaan",
    body: `
      <p class="lede">An epic opens with a <b>proem</b>: the poet names his subject and calls on a Muse to tell it. Vergil’s first two words are his subject: ${la("arma virumque")}, “arms and the man.”</p>
      ${poem(M.PROEM, VG(1, 1, 11), "Aku menyanyikan senjata dan sang pria yang pertama, seorang buangan karena takdir, datang dari pantai Troya ke Italia dan pantai Lavinium, banyak terombang-ambing di daratan dan di laut dalam oleh kekuatan para dewa, karena amarah Juno yang buas dan tak pernah lupa, dan juga banyak menderita dalam perang, sampai ia dapat mendirikan sebuah kota dan membawa dewa-dewanya ke Latium; dari dialah datang bangsa Latin, para bapa Alba, dan tembok-tembok Roma yang menjulang. Muse, ingatkan aku akan sebab-sebabnya: karena penghinaan apa terhadap kedewataannya, atau berduka atas apa, ratu para dewa memaksa seorang pria yang unggul dalam kesalehan melewati begitu banyak kemalangan, menghadapi begitu banyak jerih payah? Adakah kemarahan sebesar itu dalam hati para penghuni langit?")}
      <p>Read it as three movements, lit in turn on the leaf:</p>
      <ul>
        <li><b>The subject</b> (lines 1–7, red): ${la('arma')} looks to the war poetry of Homer’s <i>Iliad</i>, ${la('virum')} to the wandering man of the <i>Odyssey</i>. One relative clause, ${la("qui primus …")}, runs on for seven lines and ends on ${la("altae moenia Romae")}, “the walls of lofty Rome”: the whole poem’s goal is its last word.</li>
        <li><b>The invocation</b> (line 8, blue): ${la("Musa, mihi causas memora")}. Vergil asks the Muse not for the story but for its <i>causes</i>.</li>
        <li><b>The question</b> (line 11, red): ${la("Tantaene animis caelestibus irae?")} The proem ends on a question about the gods that the poem never fully answers.</li>
      </ul>
      <p>Two words to watch from the start. ${la("fato profugus")}: Aeneas is “an exile <i>by fate</i>,” driven by a plan bigger than he is. ${la("insignem pietate virum")}: a man “outstanding in <i>pietas</i>,” the Roman duty to gods, country and family. Juno’s anger against a dutiful man is the problem the poem sets.</p>
      <p><i>On the exam:</i> a question may ask what ${la('cano')} or ${la("Musa")} signals (the conventions of epic), or what ${la('fato')} contributes (Aeneas’s journey is fated, not chosen).</p>`,
    cam: { target: [ST.proem, 3.4, 0], az: 0, el: 6, dist: 42 }, lit: 'proem', look: {}, scene: 'proem',
    fig: "Proem, 1.1–11",
  },
  {
    kicker: '4.4', title: "Heksameter daktilik", sub: "suku kata panjang dan pendek, enam kaki per baris",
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
    fig: "Baris 1.1 sebagai blok panjang dan pendek",
  },
  {
    kicker: '4.4', title: "Elisi dan sesura", sub: "apa yang ditelan baris, dan di mana ia bernapas",
    body: `
      <p class="lede">Two more features let you scan any line: <b>elision</b>, where a syllable disappears, and the <b>caesura</b>, a pause where a word ends inside a foot.</p>
      <p><b>Elision</b>: when a word ends in a vowel, a diphthong or a vowel + m, and the next word begins with a vowel or h, the first word’s last syllable is swallowed and not counted. Line 3 has two in a row (second row, the ghost blocks above the line):</p>
      ${poem(M.T && [{ n: 3, text: M.T['1.3'] }], VG(1, 3, 3).replace('3–3', '3'), "banyak terombang-ambing baik di daratan maupun di laut dalam")}
      ${scanned('1.3')}
      <p>${la("multum ille et")} is read ${la("mult’ ill’ et")}: the -um of ${la('multum')} and the -e of ${la('ille')} vanish, and what is left of each word (${la('mult-')}, ${la('ill-')}) is long by position. Scanning skips the elided syllable entirely: always mark elisions first, then count.</p>
      <p>The <b>caesura</b> is a word end inside a foot, usually the third (the red post in each row). After a long syllable it is <b>strong</b>, after the first short of a dactyl <b>weak</b>. In line 1 it falls after ${la('cano')}: “Arma virumque cano, ‖ Troiae qui primus ab oris.” A caesura often marks a pause in sense, so the two halves of the line can be weighed against each other. Line 33, which closes the opening, pivots the same way:</p>
      ${poem([{ n: 33, text: M.T['1.33'] }], VG(1, 33, 33).replace('33–33', '33'), "Sebegitu berat beban mendirikan bangsa Romawi!")}
      ${scanned('1.33')}
      <p>Three spondees in four feet make the line heavy and slow, the sound of ${la("tantae molis")}, “so great a burden.” Meter can mirror meaning: spondees for weight, effort or solemnity; dactyls for speed. Say what the rhythm does, not only what it is.</p>`,
    cam: { target: [ST.meter - 0.4, 2.2, 0], az: -8, el: 14, dist: 42 }, lit: 'elision', look: {}, scene: 'meter',
    fig: "Elisi dan sesura pada 1.3 dan 1.33",
  },
  {
    kicker: '4.4', title: "Susunan kata: membaca sebaris Vergil", sub: "akhiran, bukan posisi, yang menyambung kata-kata",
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
    fig: "Baris 1.4: dua pasangan, saling bertaut",
  },
  {
    kicker: '4.4', title: "Amarah Juno dan Carthage", sub: "Aeneid 1.12–33: sebab-sebab yang diminta dari Muse",
    body: `
      <p class="lede">The Muse answers at once. There was an ancient city, Carthage, that Juno loved above all lands, and she had heard that a race of Trojan blood would one day overthrow it.</p>
      ${poem(L(1, 12, 22), VG(1, 12, 22), "Dahulu ada sebuah kota kuno (para pemukim Tirus menghuninya), Carthage, menghadap Italia dan muara-muara Tiber yang jauh, kaya akan harta dan paling garang dalam urusan perang, yang konon Juno sayangi sendirian melebihi semua negeri, dengan Samos di urutan kedua; di sini senjatanya, di sini keretanya; bahkan saat itu sang dewi bermaksud dan memupuk agar kota itu menjadi penguasa bangsa-bangsa, jika para Takdir entah bagaimana mengizinkan. Tetapi ia telah mendengar bahwa keturunan sedang ditarik dari darah Troya yang suatu hari akan menjungkirbalikkan benteng-benteng Tirus; bahwa dari sana akan datang sebuah bangsa yang berkuasa luas dan congkak dalam perang untuk menghancurkan Libya: begitulah para Takdir memintalnya.")}
      <p>On the map, Carthage (red) faces Italy across the sea: ${la("Italiam contra")}. To a Roman reader the prophecy had already come true. Rome fought Carthage in the three Punic Wars (264–146 BCE) and destroyed it in 146 BCE. Vergil’s Juno is fighting history itself.</p>
      <p>Lines 23–28 give her older grudges: the Trojan War she fought for the Greeks, the <b>judgment of Paris</b> (he gave the prize for beauty to Venus, not to her: ${la("iudicium Paridis spretaeque iniuria formae")}, “the judgment of Paris and the insult to her scorned beauty”), and Ganymede, the Trojan boy taken to be Jupiter’s cupbearer. So she keeps the Trojans ${la("iactatos aequore toto")}, “tossed over the whole sea,” far from Latium, and the opening closes on line 33: ${la("Tantae molis erat Romanam condere gentem")}.</p>
      <p>Notice the structure: the proem asked a question (${la("Tantaene animis caelestibus irae?")}); these lines answer it with causes, and line 33 sums up the cost. The gods drive the plot.</p>`,
    cam: { target: geoAt(12.5, 38.5, 0), az: 0, el: 60, dist: 20 }, lit: 'stops', look: {}, scene: 'voyage',
    fig: "Carthage, menghadap Italia",
  },
  {
    kicker: '4.5', title: "Badai", sub: "Aeneid 1.88–107: Aeneas berharap ia mati di Troya",
    body: `
      <p class="lede">Juno menyuap Aeolus, raja angin, untuk menghancurkan armada. Vergil membuat badai itu terjadi dalam bunyi dan urutan kata-katanya.</p>
      ${poem(L(1, 88, 101), VG(1, 88, 101), "Tiba-tiba awan merenggut langit dan cahaya siang dari mata bangsa Troya; malam hitam menimpa laut. Kutub-kutub langit menggelegar, dan udara tinggi berkilat dengan api yang sering, dan segalanya mengancam para pria dengan kematian yang segera. Seketika anggota tubuh Aeneas melemas oleh dingin: ia mengerang, dan merentangkan kedua telapak tangannya ke bintang-bintang ia mengucapkan kata-kata ini: “Wahai tiga dan empat kali diberkati, mereka yang nasibnya mati di hadapan mata ayah mereka di bawah tembok tinggi Troya! Wahai Diomedes, putra Tydeus, yang paling berani dari bangsa Danaan! Tidakkah aku bisa gugur di dataran Ilium dan mencurahkan hidup ini oleh tangan kananmu, di tempat Hector yang garang terbaring oleh senjata Achilles, di tempat Sarpedon yang besar terbaring, di tempat Simois menyambar dan menggulung di bawah ombaknya begitu banyak perisai dan helm para pria, dan tubuh-tubuh yang gagah?”")}
      <p>Penampakan pertama sang pahlawan tidaklah heroik. ${la("solvuntur frigore membra")}: anggota tubuhnya lemas karena ketakutan yang dingin. Kata-kata pertamanya berharap ia mati di Troya, ${la("O terque quaterque beati")}, “Wahai tiga dan empat kali diberkati” (gema dari Odysseus dalam badai pada <i>Odyssey</i> karya Homer, Buku 5). Pria yang penuh ${la('pietas')} juga seorang pria yang putus asa; Vergil membiarkan kita melihat keduanya.</p>
      ${poem(L(1, 102, 107), VG(1, 102, 107), "Saat ia melontarkan kata-kata seperti itu, angin kencang melolong dari utara menghantam layar tepat di depan dan mengangkat ombak sampai ke bintang-bintang. Dayung-dayung patah; lalu haluan berputar dan menyerahkan sisinya pada ombak; menyusul, bertumpuk, sebuah gunung air yang menjulang. Sebagian menggantung di puncak ombak; bagi yang lain laut yang menganga membuka tanah di antara gelombang; arus mengamuk bersama pasir.")}
      <p>Pada gambar, angin (biru) menyerang dari empat penjuru, kapal bergoyang, dan ombak (merah) naik. Baris 105 berakhir pada kata satu suku kata, ${la('mons')}, yang jarang dalam heksameter: baris itu runtuh menimpanya. Dipindai:</p>
      ${scanned('1.105')}
      <p>Carilah piranti yang disebut CED: <b>aliterasi</b> (p pada ${la('procella')}, ${la('prora')}, ${la('praeruptus')}), <b>hiperbola</b> (${la("fluctus ad sidera tollit")}: “mengangkat ombak sampai ke bintang-bintang”), dan kala kini yang hidup (${la("franguntur, avertit, dat, insequitur")}) yang menempatkan pembaca di geladak.</p>`,
    cam: { target: [ST.storm, 1.6, 0], az: 14, el: 18, dist: 48 }, lit: 'wave', look: {}, scene: 'storm',
    fig: "Badai, 1.102–105",
  },
  {
    kicker: '4.5', title: "Ratu Dido: perumpamaan Diana", sub: "Aeneid 1.496–508",
    body: `
      <p class="lede">Shipwrecked at Carthage, Aeneas sees the queen for the first time, through a <b>simile</b>: Dido walks among her people as the goddess Diana leads her dancers.</p>
      ${poem(M.DIDO, VG(1, 496, 508), "sang ratu, Dido, paling indah rupanya, berjalan ke kuil dengan kerumunan besar para pemuda mengerumuninya. Seperti di tepi Eurotas atau di sepanjang punggung Cynthus Diana memimpin tariannya, dan mengikutinya seribu nimfa gunung berkumpul di sisi ini dan itu; ia membawa tabung anak panah di bahunya dan, saat berjalan, menjulang di atas semua dewi: kegembiraan merambat melalui hati Latona yang diam: demikianlah Dido, demikianlah ia membawa dirinya dengan bahagia di tengah mereka, mendesak pekerjaan dan kerajaan masa depannya. Lalu di pintu sang dewi, di bawah atap kuil yang melengkung, dipagari senjata dan bersandar pada takhtanya yang tinggi, ia duduk. Ia memberikan hukum dan aturan kepada para pria, dan membagi beban pekerjaan secara adil atau mengundinya.")}
      <p>The simile is framed by ${la("qualis … talis")}, “as … so” (the arch in the figure). Everything between them is about Diana: the dance, the thousand nymphs, the quiver, her mother Latona’s silent joy. Then ${la("talis erat Dido")} turns it onto the queen.</p>
      <p>What carries over: Diana is a virgin goddess of the hunt, tall, admired, at the center of a crowd. Dido is a widow who has sworn loyalty to her dead husband, a leader whom her people follow. The simile praises her poise and authority, and it is unsettling too: Diana is the goddess who refused love. Readers of Book 4 know what Venus is about to do to this queen.</p>
      <p>Lines 507–508 show her at work: ${la("iura dabat legesque viris")}, she gives laws and divides the labor fairly. Dido is a founder, building a city as Aeneas must; the poem sets the two side by side.</p>
      <p><i>On the exam:</i> “The simile in lines 498–502 compares …” (Dido to Diana) and “What does the comparison suggest about Dido?” (her beauty, dignity and command). Find the frame words: ${la('qualis')}/${la('talis')}, ${la('velut')}, ${la('ut')}, ${la('sic')}.</p>`,
    cam: { target: [ST.simile, 1.5, 0], az: 0, el: 22, dist: 36 }, lit: 'simile', look: {}, scene: 'simile',
    fig: "qualis Diana … talis Dido",
  },
  {
    kicker: '4.6', title: "Laocoön: “aku takut pada bangsa Yunani”", sub: "Aeneid 2.40–56",
    body: `
      <p class="lede">Buku 2 adalah kisah Aeneas sendiri tentang malam terakhir Troya, diceritakan kepada Dido. Bangsa Yunani telah berlayar pergi, meninggalkan seekor kuda kayu raksasa. Laocoön, seorang imam, berlari turun dari benteng untuk mencegah rakyatnya membawanya masuk.</p>
      ${poem(M.LAOC, VG(2, 40, 56), "Pertama-tama di sana, dengan kerumunan besar menyertainya, Laocoön berlari turun dengan membara dari puncak benteng, dan dari kejauhan: “Wahai warga yang malang, kegilaan sebesar apa ini? Kalian percaya musuh telah berlayar pergi? Atau kalian kira ada hadiah dari bangsa Danaan yang tak berisi tipu daya? Apakah Ulysses dikenal seperti itu? Entah orang-orang Achaea tersembunyi terkurung dalam kayu ini, atau mesin ini dibangun melawan tembok kita, untuk mengintip rumah-rumah kita dan turun menimpa kota dari atas, atau ada tipu daya yang mengintai; jangan percaya kuda itu, hai bangsa Troya. Apa pun itu, aku takut pada bangsa Danaan bahkan ketika membawa hadiah.” Demikian ia berbicara, dan dengan kekuatan perkasa ia melemparkan tombak besar ke sisinya dan ke perut binatang itu, yang melengkung dengan sambungan-sambungan. Ia berdiri bergetar, dan dengan rahim yang terpukul, gua-gua yang berongga bergema dan mengeluarkan erangan. Dan jika takdir para dewa, jika pikiran kita tidak sesat, ia telah mendorong kita untuk menodai tempat persembunyian bangsa Argos dengan besi, dan Troya kini masih berdiri, dan engkau, benteng tinggi Priam, akan tetap ada.")}
      <p>Pidato Laocoön adalah rentetan pertanyaan mendesak dan sebuah <b>trikolon</b> kemungkinan, ${la("aut … aut … aut")} (baris 45–48), yang berakhir pada baris yang diingat semua orang: ${la("timeo Danaos et dona ferentis")}, “aku takut pada bangsa Yunani bahkan ketika membawa hadiah.” (${la('ferentis')} adalah partisip akusatif jamak, = ${la('ferentes')}; ${la('et')} di sini berarti “bahkan.”)</p>
      <p>Tombaknya (merah, pada gambar) menghantam sisi kuda, kuda itu bergetar, dan perut yang berongga itu bergema: ${la("insonuere cavae gemitumque dedere cavernae")}. Konsonan c keras yang berulang dan gemuruh ${la("-ere … -ere")} membuat bunyi kayu berongga; di dalamnya, tak terlihat (biru), bangsa Yunani menunggu. Kebenaran itu <i>didengar</i> dan diabaikan.</p>
      <p>Baris 54–56 adalah <b>kalimat pengandaian yang bertentangan dengan fakta</b>: ${la("si … fuisset, impulerat … staret … maneres")}, “jika pikiran kita tidak sesat, ia akan mendorong kita …; Troya kini masih berdiri.” Dan baris terakhir berbalik menyapa benteng itu sendiri, ${la("Priamique arx alta maneres")}: <b>apostrof</b>, kesedihan sang pria yang menceritakan kisah itu bertahun-tahun kemudian.</p>`,
    cam: { target: [ST.horse - 2, 2.6, 0], az: 12, el: 14, dist: 34 }, lit: 'spear', look: {}, scene: 'horse',
    fig: "Tombak Laocoön pada kuda itu",
  },
  {
    kicker: '4.6', title: "Ular-ular, dan kuda di dalam tembok", sub: "Aeneid 2.201–249",
    body: `
      <p class="lede">Then a portent: two serpents swim from Tenedos, kill Laocoön’s two sons and Laocoön himself, and glide to the temple of Minerva. The Trojans read it as punishment for striking the sacred horse, and haul it in.</p>
      ${poem(L(2, 201, 212), VG(2, 201, 212), "Laocoön, yang dipilih lewat undian sebagai imam Neptunus, sedang mengorbankan seekor banteng besar di altar-altar khidmat. Tetapi lihat, dari Tenedos melintasi laut dalam yang tenang (aku bergidik menceritakannya) ular kembar dengan lilitan raksasa bersandar pada laut dan berdampingan menuju pantai; dada mereka terangkat di antara ombak dan jengger merah darah mereka menjulang di atas air; sisanya meluncur di laut di belakang dan melengkungkan punggung besar mereka dalam gulungan. Sebuah bunyi muncul saat laut berbuih; dan kini mereka menguasai ladang, mata mereka yang membara berselimut darah dan api, menjilat mulut mereka yang mendesis dengan lidah yang bergetar. Kami bercerai-berai, pucat pasi melihatnya.")}
      <p>Vergil makes you hear them: ${la("sibila lambebant linguis vibrantibus ora")}, the hissing s and l of “licking their hissing mouths with quivering tongues.” The snakes are a portent, and the Trojans misread it, as the gods intend.</p>
      ${poem(L(2, 234, 245), VG(2, 234, 245), "Kami membelah tembok dan membuka pertahanan kota. Semua bersiap untuk pekerjaan itu, dan di bawah kakinya mereka memasang roda-roda yang meluncur, dan merentangkan tali rami pada lehernya; mesin maut itu memanjat tembok, hamil dengan senjata. Di sekelilingnya anak laki-laki dan gadis-gadis yang belum menikah menyanyikan lagu-lagu suci dan bersukacita menyentuh tali dengan tangan mereka; ia bergerak naik dan meluncur mengancam ke tengah kota. Wahai tanah air, wahai Ilium, rumah para dewa, dan tembok-tembok bangsa Dardania yang termasyhur dalam perang! Empat kali tepat di ambang gerbang ia berhenti, dan empat kali senjata-senjata berbunyi di dalam rahimnya; kami tetap mendesak maju, lalai dan buta karena kegilaan, dan menempatkan monster pembawa sial itu di benteng suci.")}
      <p>The figure follows lines 234–245: the Trojans break their own wall, children sing as they haul, and at the gate the horse halts ${M.HALTS} times, the arms clanging inside each time (red), ${la("quater ipso in limine portae substitit atque utero sonitum quater arma dedere")}. Four warnings, and ${la("instamus tamen immemores caecique furore")}: “we press on nonetheless, heedless and blind with madness.”</p>
      <p><b>Dramatic irony</b> drives the whole scene: the reader, and the narrator, know what is in the horse. Note how Vergil keeps calling it a ${la('machina')} and a ${la('monstrum')}, and how the children’s joy (${la('gaudent')}) sits beside ${la('fatalis')}. Then Cassandra, fated never to be believed, prophesies in vain (2.246–247), and the Trojans spend their last day decking the temples with festive garlands.</p>
      <p><i>On the exam:</i> a long set on these lines may ask about the sound effects (${la('sibila')}), the portent and how the Trojans read it, the apostrophe ${la("o patria")}, or the meaning of ${la("fatalis machina")}. For the short essay, the Trojans’ blindness is a strong claim: support it with ${la("immemores caecique furore")} and the four ignored halts.</p>`,
    cam: { target: [ST.walls, 2.4, 0], az: 26, el: 20, dist: 42 }, lit: 'halts', look: {}, scene: 'walls',
    fig: "Empat kali berhenti di gerbang",
  },
];

const n0 = n => String(n);
export const PLATES = {
  voyage: { text: "Rute Aeneas dari Troya ke Latium, menurut urutan peristiwa: Buku 2 dan 3 adalah kisahnya kepada Dido, diceritakan di Carthage pada Buku 1.", facts: () => [['stops', n0(M.STOPS.length)], ["Buku 1", "badai, sampai ke Carthage"]] },
  stops: { text: "Tempat bangsa Troya mendarat: Trakia, Delos, Kreta, Kepulauan Strophades, Actium, Buthrotum, dan Sisilia (Buku 3), Carthage (Buku 1), Cumae (Buku 6), Sungai Tiber (Buku 7).", facts: () => [['red', "Kartago"], ['blue', "Troya"]] },
  fleet: { text: "Kapal Aeneas. Ia berangkat dengan dua puluh kapal (1.381); setelah badai ia mengumpulkan tujuh di pantai Libya (1.170).", facts: () => [['ships', "20 pada awalnya, 7 bersama setelah badai"]] },
  proem: { text: "Aeneid 1.1-11: satu batang per baris, sepanjang barisnya. Subjek pada baris 1-7, seruan pada baris 8, pertanyaan pada baris 11.", facts: () => [['lines', '11'], ["kata-kata pertama", "arma virumque cano"]] },
  poet: { text: "Sang penyair berbicara dalam orang pertama: “cano,” aku menyanyikan. Narator Aeneid jarang mengatakan “aku”; ketika ia mengatakannya, itu penting.", facts: () => [['verb', "cano, orang pertama tunggal kala kini"]] },
  muse: { text: 'The Muse: the goddess of poetry whom an epic poet invokes. Vergil asks her for causes.', facts: () => [['line', "8: Musa, mihi causas memora"]] },
  hexameter: { text: "Setiap blok adalah satu suku kata; blok panjang dua kali selebar yang pendek, sehingga daktil (¯ ˘ ˘) dan spondee (¯ ¯) memakai ruang yang sama.", facts: () => M.ROWS.map(r => [r.k, M.PATTERN[r.k] + ' + ¯ ×']) },
  elision: { text: "Suku kata yang dielisi: vokal akhir atau vokal + m yang ditelan oleh vokal pertama kata berikutnya. Suku kata itu tidak dihitung.", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].elided.map(e => e.t).join(', ') || 'none']) },
  caesura: { text: "Sesura: akhir kata di dalam sebuah kaki, di sini pada kaki ketiga. Kuat setelah suku kata panjang, lemah setelah yang pendek.", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].caesura ? `kaki ${M.SCAN[r.k].caesura.foot}, ${M.SCAN[r.k].caesura.kind}` : 'none']) },
  beat: { text: "Ketukan pembaca: satu penanda per suku kata, dibaca sesuai waktu, yang panjang memakan dua kali yang pendek.", facts: () => [] },
  line14: { text: "Aeneid 1.4 sebagai kartu kata dalam urutan Vergil. Akhiran, bukan posisi, yang menunjukkan kata mana yang sepadan.", facts: () => [['translation', M.ORDER_EN]] },
  pairA: { text: "saevae … Iunonis: genitif tunggal feminin. “Milik Juno yang buas.”", facts: () => [['order', "A B A B (synchysis)"]] },
  pairB: { text: "memorem … iram: akusatif tunggal feminin, objek dari ob. “Amarah yang tak pernah lupa.”", facts: () => [['order', "A B A B (synchysis)"]] },
  sea: { text: "“Eripiunt subito nubes caelumque diemque”: awan merenggut langit dan cahaya siang (1.88).", facts: () => [] },
  ship: { text: "Kapal itu: dayung-dayungnya patah, haluannya berputar, dan ia menyerahkan sisinya pada ombak (1.104-105).", facts: () => [['verbs', "franguntur, avertit, dat"]] },
  wave: { text: "praeruptus aquae mons: gunung air yang menjulang. Baris 105 berakhir pada kata satu suku kata mons.", facts: () => [['1.105', M.PATTERN['1.105'] + ' + ¯ ×']] },
  winds: { text: "Angin yang dilepaskan Aeolus: Eurus (timur), Notus (selatan), dan Africus (barat daya) menerjang keluar bersama-sama (1.85-86); Aquilo (utara) menghantam layar (1.102).", facts: () => [] },
  diana: { text: "Diana: dewi perburuan yang perawan, dengan tabung anak panahnya (pharetram … fert umero).", facts: () => [['frame', 'qualis']] },
  nymphs: { text: "“mille secutae … oreades”: seribu nimfa gunung mengikuti di belakangnya.", facts: () => [] },
  dido: { text: "Dido, ratu Carthage, berjalan ke kuil Juno di antara rakyatnya.", facts: () => [['frame', "talis erat Dido"]] },
  tyrians: { text: "“magna iuvenum stipante caterva”: kerumunan pemuda di sekitar Dido, seperti para nimfa di sekitar Diana.", facts: () => [] },
  simile: { text: "Bingkai perumpamaan: qualis (seperti) … talis (demikian). Segala yang ada di antaranya adalah Diana; sesudahnya, Dido.", facts: () => [['lines', '498-504']] },
  horse: { text: "Kuda kayu, berongga, dengan bangsa Yunani bersembunyi di dalamnya (biru, terlihat lewat sisinya).", facts: () => [['2.45', "aut hoc inclusi ligno occultantur Achivi"]] },
  arx: { text: "Benteng Troya, tempat Laocoon berlari turun.", facts: () => [] },
  laocoon: { text: "Laocoon, imam Neptunus: satu-satunya orang Troya yang menentang kuda itu.", facts: () => [['2.49', "timeo Danaos et dona ferentis"]] },
  spear: { text: "Tombak Laocoon menghantam sisi kuda; perut yang berongga itu bergema (2.50-53).", facts: () => [['2.52', "stetit illa tremens"]] },
  walls: { text: "Tembok Troya, yang dijebol sendiri oleh bangsa Troya untuk membawa kuda itu masuk (2.234).", facts: () => [] },
  horse2: { text: "“scandit fatalis machina muros feta armis”: mesin maut itu memanjat tembok, hamil dengan senjata (2.237-238).", facts: () => [] },
  halts: { text: "Empat kali di ambang gerbang kuda itu berhenti, dan empat kali senjata-senjata di dalamnya berdentang (2.242-243). Bangsa Troya tetap mendesak maju.", facts: () => [['halts', n0(M.HALTS)]] },
  children: { text: "“pueri circum innuptaeque puellae sacra canunt funemque manu contingere gaudent” (2.238-239).", facts: () => [] },
};
