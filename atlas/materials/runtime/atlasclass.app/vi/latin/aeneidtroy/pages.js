// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Bản dịch viết cho Atlas.";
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
    kicker: "Chương 4", title: "Aeneid: Quyển 1 và 2", sub: "thiên sử thi bắt đầu: vũ khí, một cơn bão, một nữ hoàng và một con ngựa",
    body: `
      <p class="lede">Vergil’s <i>Aeneid</i> is the story of how a defeated Trojan prince, Aeneas, carried his family, his people and his gods from burning Troy to Italy, where his descendants would found Rome.</p>
      <p>Vergil (70–19 BCE) wrote it in the last decade of his life, under the emperor Augustus, who claimed descent from Aeneas through Aeneas’s son Iulus. The poem is a foundation legend with a political point: the Romans were fated to rule, and Augustus was the fate fulfilled. Vergil left it unfinished at his death; it has twelve books, about ten thousand lines of dactylic hexameter.</p>
      <p>The figure follows the voyage. Book 1 opens near the end of it, <i>in medias res</i>: the Trojans have sailed from Sicily for Italy when Juno sends a storm that throws them onto the coast of Africa, by Carthage. There Aeneas tells Queen Dido the story so far: the fall of Troy (Book 2) and seven years of wandering (Book 3). The red line is that story laid out in order, from Troy round Greece and Sicily to Carthage, then on to Cumae and the Tiber.</p>
      <p>This chapter reads the required lines from Books 1 and 2 (CED Unit 4): the opening (1.1–33), the storm (1.88–107), Queen Dido (1.496–508), and Laocoön and the horse (2.40–56, 201–249). With them come the tools for reading verse: <b>dactylic hexameter</b>, <b>elision</b>, the <b>caesura</b>, and Vergil’s word order. Unit 4 also has three Teacher’s Choice poetry readings; the last chapter of this book reads poetry at sight.</p>
      <p>On the AP exam, Vergil is half the syllabus: a short set and a long set of multiple-choice questions on required lines, and Free-Response Questions 1–3 may use him (one or more of them always will, since no exam uses only one author for those three).</p>`,
    cam: { target: geoAt(18.3, 38.8, 0), az: 0, el: 64, dist: 34 }, lit: 'voyage', look: {}, scene: 'voyage',
    fig: "Chuyến đi, từ Troy đến Latium",
  },
  {
    kicker: '4.4', title: "Phần mở đầu: “vũ khí và con người”", sub: "Aeneid 1.1–11: chủ đề, lời khấn, câu hỏi",
    body: `
      <p class="lede">An epic opens with a <b>proem</b>: the poet names his subject and calls on a Muse to tell it. Vergil’s first two words are his subject: ${la("arma virumque")}, “arms and the man.”</p>
      ${poem(M.PROEM, VG(1, 1, 11), "Ta hát về vũ khí và người đàn ông, kẻ trước tiên, bị số phận lưu đày, từ bờ biển Troy đến nước Ý và những bờ biển Lavinium, bị quăng quật nhiều trên đất liền và trên biển sâu bởi sức mạnh của các thần, vì cơn giận còn nhớ của Juno hung bạo, và cũng đã chịu nhiều đau khổ trong chiến tranh, cho đến khi ông có thể lập một thành phố và mang các thần của mình đến Latium; từ đó sinh ra dòng giống Latin, các bậc cha ông xứ Alba và những bức tường của Rome cao cả. Hỡi Muse, hãy nhắc cho ta những nguyên nhân: vì thần tính của bà bị xúc phạm ra sao, hay vì đau buồn điều gì, mà nữ hoàng của các thần đã đẩy một người xuất chúng về lòng sùng kính phải trải qua bao tai ương, đối mặt bao gian khổ? Có chăng những cơn giận lớn đến thế trong tâm trí các thần trên trời?")}
      <p>Read it as three movements, lit in turn on the leaf:</p>
      <ul>
        <li><b>The subject</b> (lines 1–7, red): ${la('arma')} looks to the war poetry of Homer’s <i>Iliad</i>, ${la('virum')} to the wandering man of the <i>Odyssey</i>. One relative clause, ${la("qui primus …")}, runs on for seven lines and ends on ${la("altae moenia Romae")}, “the walls of lofty Rome”: the whole poem’s goal is its last word.</li>
        <li><b>The invocation</b> (line 8, blue): ${la("Musa, mihi causas memora")}. Vergil asks the Muse not for the story but for its <i>causes</i>.</li>
        <li><b>The question</b> (line 11, red): ${la("Tantaene animis caelestibus irae?")} The proem ends on a question about the gods that the poem never fully answers.</li>
      </ul>
      <p>Two words to watch from the start. ${la("fato profugus")}: Aeneas is “an exile <i>by fate</i>,” driven by a plan bigger than he is. ${la("insignem pietate virum")}: a man “outstanding in <i>pietas</i>,” the Roman duty to gods, country and family. Juno’s anger against a dutiful man is the problem the poem sets.</p>
      <p><i>On the exam:</i> a question may ask what ${la('cano')} or ${la("Musa")} signals (the conventions of epic), or what ${la('fato')} contributes (Aeneas’s journey is fated, not chosen).</p>`,
    cam: { target: [ST.proem, 3.4, 0], az: 0, el: 6, dist: 42 }, lit: 'proem', look: {}, scene: 'proem',
    fig: "Phần mở đầu, 1.1–11",
  },
  {
    kicker: '4.4', title: "Dactylic hexameter", sub: "âm tiết dài và ngắn, sáu bộ mỗi dòng",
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
    fig: "Dòng 1.1 dưới dạng các khối dài và ngắn",
  },
  {
    kicker: '4.4', title: "Elision và caesura", sub: "dòng thơ nuốt gì, và nó ngắt hơi ở đâu",
    body: `
      <p class="lede">Two more features let you scan any line: <b>elision</b>, where a syllable disappears, and the <b>caesura</b>, a pause where a word ends inside a foot.</p>
      <p><b>Elision</b>: when a word ends in a vowel, a diphthong or a vowel + m, and the next word begins with a vowel or h, the first word’s last syllable is swallowed and not counted. Line 3 has two in a row (second row, the ghost blocks above the line):</p>
      ${poem(M.T && [{ n: 3, text: M.T['1.3'] }], VG(1, 3, 3).replace('3–3', '3'), "bị quăng quật nhiều cả trên đất liền lẫn trên biển sâu")}
      ${scanned('1.3')}
      <p>${la("multum ille et")} is read ${la("mult’ ill’ et")}: the -um of ${la('multum')} and the -e of ${la('ille')} vanish, and what is left of each word (${la('mult-')}, ${la('ill-')}) is long by position. Scanning skips the elided syllable entirely: always mark elisions first, then count.</p>
      <p>The <b>caesura</b> is a word end inside a foot, usually the third (the red post in each row). After a long syllable it is <b>strong</b>, after the first short of a dactyl <b>weak</b>. In line 1 it falls after ${la('cano')}: “Arma virumque cano, ‖ Troiae qui primus ab oris.” A caesura often marks a pause in sense, so the two halves of the line can be weighed against each other. Line 33, which closes the opening, pivots the same way:</p>
      ${poem([{ n: 33, text: M.T['1.33'] }], VG(1, 33, 33).replace('33–33', '33'), "Gánh nặng lớn biết bao để lập nên dòng giống La Mã!")}
      ${scanned('1.33')}
      <p>Three spondees in four feet make the line heavy and slow, the sound of ${la("tantae molis")}, “so great a burden.” Meter can mirror meaning: spondees for weight, effort or solemnity; dactyls for speed. Say what the rhythm does, not only what it is.</p>`,
    cam: { target: [ST.meter - 0.4, 2.2, 0], az: -8, el: 14, dist: 42 }, lit: 'elision', look: {}, scene: 'meter',
    fig: "Elision và caesura trong 1.3 và 1.33",
  },
  {
    kicker: '4.4', title: "Trật tự từ: đọc một dòng của Vergil", sub: "đuôi từ, không phải vị trí, nối các từ với nhau",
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
    fig: "Dòng 1.4: hai cặp, đan vào nhau",
  },
  {
    kicker: '4.4', title: "Cơn giận của Juno và Carthage", sub: "Aeneid 1.12–33: những nguyên nhân Muse được xin kể",
    body: `
      <p class="lede">The Muse answers at once. There was an ancient city, Carthage, that Juno loved above all lands, and she had heard that a race of Trojan blood would one day overthrow it.</p>
      ${poem(L(1, 12, 22), VG(1, 12, 22), "Có một thành phố cổ (dân định cư Tyre nắm giữ nó), Carthage, đối diện nước Ý và các cửa sông Tiber ở xa, giàu của cải và hết sức dữ dội trong các việc chiến tranh, nơi Juno được cho là đã yêu mến một mình hơn mọi vùng đất, với Samos đứng thứ hai; ở đây là vũ khí của bà, ở đây là cỗ xe của bà; ngay cả khi ấy nữ thần đã toan tính và nuôi dưỡng điều này, rằng nó sẽ là kẻ cai trị các dân tộc, nếu các Số phận bằng cách nào đó cho phép. Nhưng bà đã nghe rằng một dòng dõi đang được rút ra từ máu Troy sẽ có ngày lật đổ các thành lũy Tyre; rằng từ đó một dân tộc cai trị rộng lớn và kiêu hãnh trong chiến tranh sẽ ra đời để hủy diệt Libya: các Số phận đã kéo sợi như vậy.")}
      <p>On the map, Carthage (red) faces Italy across the sea: ${la("Italiam contra")}. To a Roman reader the prophecy had already come true. Rome fought Carthage in the three Punic Wars (264–146 BCE) and destroyed it in 146 BCE. Vergil’s Juno is fighting history itself.</p>
      <p>Lines 23–28 give her older grudges: the Trojan War she fought for the Greeks, the <b>judgment of Paris</b> (he gave the prize for beauty to Venus, not to her: ${la("iudicium Paridis spretaeque iniuria formae")}, “the judgment of Paris and the insult to her scorned beauty”), and Ganymede, the Trojan boy taken to be Jupiter’s cupbearer. So she keeps the Trojans ${la("iactatos aequore toto")}, “tossed over the whole sea,” far from Latium, and the opening closes on line 33: ${la("Tantae molis erat Romanam condere gentem")}.</p>
      <p>Notice the structure: the proem asked a question (${la("Tantaene animis caelestibus irae?")}); these lines answer it with causes, and line 33 sums up the cost. The gods drive the plot.</p>`,
    cam: { target: geoAt(12.5, 38.5, 0), az: 0, el: 60, dist: 20 }, lit: 'stops', look: {}, scene: 'voyage',
    fig: "Carthage, đối diện nước Ý",
  },
  {
    kicker: '4.5', title: "Cơn bão", sub: "Aeneid 1.88–107: Aeneas ước ông đã chết ở Troy",
    body: `
      <p class="lede">Juno mua chuộc Aeolus, vua của các cơn gió, để phá hủy hạm đội. Vergil làm cơn bão xảy ra ngay trong âm thanh và trật tự của các từ.</p>
      ${poem(L(1, 88, 101), VG(1, 88, 101), "Bỗng mây cướp bầu trời và ánh sáng ban ngày khỏi mắt người Troy; đêm đen nằm trên biển. Các cực trời gầm vang, và tầng không khí trên cao lóe lên những ngọn lửa dày đặc, và mọi thứ đe dọa con người bằng cái chết cận kề. Lập tức tứ chi của Aeneas rã ra vì lạnh: ông rên rỉ, và giơ hai lòng bàn tay lên các vì sao ông nói những lời như thế: “Ôi ba lần và bốn lần hạnh phúc, những người có số phận được chết trước mắt cha mình dưới những bức tường cao của Troy! Ôi Diomedes, con của Tydeus, người dũng cảm nhất dòng giống người Danaan! Phải chăng ta không thể ngã xuống trên đồng bằng Ilium và đổ cạn mạng sống này dưới tay phải ngươi, nơi Hector dữ dội nằm dưới vũ khí của Achilles, nơi Sarpedon khổng lồ nằm, nơi sông Simois cuốn đi và lăn dưới sóng bao nhiêu khiên và mũ trụ của đàn ông, và những thân thể dũng cảm?”")}
      <p>Lần đầu ta thấy người anh hùng, ông không hề anh hùng. ${la("solvuntur frigore membra")}: tứ chi ông rã rời vì sợ lạnh. Những lời đầu tiên của ông ước ông đã chết ở Troy, ${la("O terque quaterque beati")}, “Ôi ba lần và bốn lần hạnh phúc” (vang vọng Odysseus trong cơn bão ở <i>Odyssey</i> của Homer, Quyển 5). Người mang ${la('pietas')} cũng là người trong tuyệt vọng; Vergil để ta thấy cả hai.</p>
      ${poem(L(1, 102, 107), VG(1, 102, 107), "Khi ông ném ra những lời như thế, một cơn gió gào từ phương bắc đập thẳng vào cánh buồm và nâng sóng lên đến các vì sao. Mái chèo gãy; rồi mũi tàu xoay lại và đưa mạn tàu cho sóng; kế tiếp, chồng chất, là một ngọn núi nước dựng đứng. Một số người treo trên đỉnh sóng; với những người khác, biển há miệng mở ra đáy giữa các lằn sóng; con sóng cuồng nộ cuốn theo cát.")}
      <p>Trong hình, các ngọn gió (xanh) đập từ bốn phía, con tàu chòng chành, và con sóng (đỏ) dựng lên. Dòng 105 kết thúc bằng một từ một âm tiết, ${la('mons')}, điều hiếm thấy trong hexameter: dòng thơ đổ ập xuống trên nó. Được scan:</p>
      ${scanned('1.105')}
      <p>Hãy tìm các thủ pháp mà CED nêu tên: <b>alliteration (điệp âm)</b> (chữ p trong ${la('procella')}, ${la('prora')}, ${la('praeruptus')}), <b>hyperbole (phép phóng đại)</b> (${la("fluctus ad sidera tollit")}: “nâng sóng lên đến các vì sao”), và các thì hiện tại sinh động (${la("franguntur, avertit, dat, insequitur")}) đặt người đọc lên boong tàu.</p>`,
    cam: { target: [ST.storm, 1.6, 0], az: 14, el: 18, dist: 48 }, lit: 'wave', look: {}, scene: 'storm',
    fig: "Cơn bão, 1.102–105",
  },
  {
    kicker: '4.5', title: "Nữ hoàng Dido: phép so sánh với Diana", sub: "Aeneid 1.496–508",
    body: `
      <p class="lede">Shipwrecked at Carthage, Aeneas sees the queen for the first time, through a <b>simile</b>: Dido walks among her people as the goddess Diana leads her dancers.</p>
      ${poem(M.DIDO, VG(1, 496, 508), "nữ hoàng, Dido, đẹp nhất về dáng vẻ, bước đến đền thờ với một đám đông thanh niên chen quanh nàng. Như trên bờ sông Eurotas hay dọc các sườn núi Cynthus, Diana dẫn các điệu múa của mình, và theo sau bà một ngàn tiên nữ núi tụ lại hai bên; bà mang ống tên trên vai và, khi bước đi, cao hơn tất cả các nữ thần: niềm vui lướt qua trái tim im lặng của Latona: Dido cũng như vậy, nàng mang mình hạnh phúc giữa họ như vậy, thúc đẩy công việc và vương quốc tương lai của mình. Rồi ở cửa nữ thần, dưới mái vòm của ngôi đền, được vũ khí bao quanh và tựa vào ngai cao, nàng ngồi xuống. Nàng ban luật và quy tắc cho các chàng trai, và chia công việc của các công trình thành những phần công bằng hoặc bốc thăm.")}
      <p>The simile is framed by ${la("qualis … talis")}, “as … so” (the arch in the figure). Everything between them is about Diana: the dance, the thousand nymphs, the quiver, her mother Latona’s silent joy. Then ${la("talis erat Dido")} turns it onto the queen.</p>
      <p>What carries over: Diana is a virgin goddess of the hunt, tall, admired, at the center of a crowd. Dido is a widow who has sworn loyalty to her dead husband, a leader whom her people follow. The simile praises her poise and authority, and it is unsettling too: Diana is the goddess who refused love. Readers of Book 4 know what Venus is about to do to this queen.</p>
      <p>Lines 507–508 show her at work: ${la("iura dabat legesque viris")}, she gives laws and divides the labor fairly. Dido is a founder, building a city as Aeneas must; the poem sets the two side by side.</p>
      <p><i>On the exam:</i> “The simile in lines 498–502 compares …” (Dido to Diana) and “What does the comparison suggest about Dido?” (her beauty, dignity and command). Find the frame words: ${la('qualis')}/${la('talis')}, ${la('velut')}, ${la('ut')}, ${la('sic')}.</p>`,
    cam: { target: [ST.simile, 1.5, 0], az: 0, el: 22, dist: 36 }, lit: 'simile', look: {}, scene: 'simile',
    fig: "qualis Diana … talis Dido",
  },
  {
    kicker: '4.6', title: "Laocoön: “ta sợ người Hy Lạp”", sub: "Aeneid 2.40–56",
    body: `
      <p class="lede">Quyển 2 là câu chuyện của chính Aeneas về đêm cuối của Troy, kể cho Dido. Người Hy Lạp đã nhổ neo, để lại một con ngựa gỗ khổng lồ. Laocoön, một thầy tế, chạy từ thành lũy xuống để ngăn dân mình mang nó vào.</p>
      ${poem(M.LAOC, VG(2, 40, 56), "Đầu tiên ở đó, với một đám đông lớn theo sau, Laocoön chạy xuống bừng bừng từ đỉnh thành lũy, và từ xa: “Hỡi các công dân khốn khổ, sự điên rồ lớn thế này là gì? Các ngươi tin rằng kẻ thù đã nhổ neo đi rồi sao? Hay các ngươi nghĩ quà của người Danaan không có mưu mẹo? Ulysses được biết đến như vậy sao? Hoặc người Achaea bị nhốt giấu trong khúc gỗ này, hoặc cỗ máy này được dựng lên chống lại tường thành của ta, để nhìn vào nhà ta và đổ xuống thành phố từ trên cao, hoặc có một sự lừa dối nào ẩn nấp; chớ tin con ngựa, hỡi người Troy. Dù nó là gì, ta sợ người Danaan ngay cả khi mang quà.” Nói vậy, ông dùng sức mạnh to lớn phóng một ngọn giáo khổng lồ vào sườn nó và vào bụng con quái, cong bởi các mối ghép. Nó đứng rung, và khi tử cung bị đánh, các hang rỗng vang lên và rên một tiếng. Và nếu số phận của các thần, nếu tâm trí của ta không bị bóp méo, ông đã đẩy chúng ta dùng sắt làm ô uế các nơi ẩn náu của người Argos, và Troy giờ vẫn đứng, và ngươi, thành lũy cao của Priam, vẫn còn.")}
      <p>Bài nói của Laocoön là một chuỗi các câu hỏi khẩn thiết và một <b>tricolon (bộ ba)</b> các khả năng, ${la("aut … aut … aut")} (các dòng 45–48), kết thúc ở câu ai cũng nhớ: ${la("timeo Danaos et dona ferentis")}, “ta sợ người Hy Lạp ngay cả khi mang quà.” (${la('ferentis')} là phân từ đối cách số nhiều, = ${la('ferentes')}; ${la('et')} ở đây nghĩa là “ngay cả”.)</p>
      <p>Ngọn giáo của ông (đỏ, trong hình) đâm vào sườn con ngựa, con ngựa rung lên, và cái bụng rỗng vang dội: ${la("insonuere cavae gemitumque dedere cavernae")}. Âm c cứng lặp lại và tiếng ầm ì ${la("-ere … -ere")} tạo âm thanh của khúc gỗ rỗng; bên trong, không thấy (xanh), người Hy Lạp đang chờ. Sự thật được <i>nghe thấy</i> và bị bỏ qua.</p>
      <p>Các dòng 54–56 là một <b>điều kiện trái với thực tế</b>: ${la("si … fuisset, impulerat … staret … maneres")}, “nếu tâm trí ta không bị bóp méo, ông đã đẩy chúng ta …; Troy giờ vẫn đứng.” Và dòng cuối quay sang gọi chính thành lũy, ${la("Priamique arx alta maneres")}: <b>apostrophe (phép đốn hô)</b>, nỗi đau của người kể chuyện nhiều năm sau.</p>`,
    cam: { target: [ST.horse - 2, 2.6, 0], az: 12, el: 14, dist: 34 }, lit: 'spear', look: {}, scene: 'horse',
    fig: "Ngọn giáo của Laocoön trong con ngựa",
  },
  {
    kicker: '4.6', title: "Hai con rắn, và con ngựa bên trong tường thành", sub: "Aeneid 2.201–249",
    body: `
      <p class="lede">Then a portent: two serpents swim from Tenedos, kill Laocoön’s two sons and Laocoön himself, and glide to the temple of Minerva. The Trojans read it as punishment for striking the sacred horse, and haul it in.</p>
      ${poem(L(2, 201, 212), VG(2, 201, 212), "Laocoön, được bốc thăm chọn làm thầy tế của Neptune, đang hiến tế một con bò đực khổng lồ ở các bàn thờ trang nghiêm. Nhưng kìa, từ Tenedos qua biển sâu lặng sóng (ta rùng mình khi kể) hai con rắn sinh đôi, với những vòng cuộn khổng lồ, tựa vào biển và sóng đôi hướng vào bờ; ngực chúng nâng lên giữa sóng và các mào đỏ như máu trồi lên khỏi mặt nước; phần còn lại lướt trên biển phía sau và uốn lưng khổng lồ thành vòng. Một âm thanh nổi lên khi biển sủi bọt; và giờ chúng đã chiếm cánh đồng, đôi mắt rực cháy nhuốm máu và lửa, liếm cái miệng rít bằng những chiếc lưỡi rung. Chúng ta bỏ chạy tán loạn, tái nhợt không còn máu khi thấy cảnh ấy.")}
      <p>Vergil makes you hear them: ${la("sibila lambebant linguis vibrantibus ora")}, the hissing s and l of “licking their hissing mouths with quivering tongues.” The snakes are a portent, and the Trojans misread it, as the gods intend.</p>
      ${poem(L(2, 234, 245), VG(2, 234, 245), "Chúng ta cắt xuyên các bức tường và mở toang phòng thủ của thành phố. Tất cả thắt lưng sẵn sàng cho việc, và dưới chân nó họ đặt bánh xe trượt, và căng dây gai quanh cổ nó; cỗ máy định mệnh leo qua tường, mang thai đầy vũ khí. Quanh nó các chàng trai và thiếu nữ chưa chồng hát những bài ca thiêng và vui mừng chạm tay vào dây; nó tiến lên và trượt đầy đe dọa vào giữa thành phố. Ôi tổ quốc, ôi Ilium, nhà của các thần, và những bức tường của người Dardan nổi tiếng trong chiến tranh! Bốn lần ngay ngưỡng cổng nó dừng lại, và bốn lần vũ khí vang tiếng trong bụng nó; thế nhưng chúng ta vẫn xô tới, vô tâm và mù quáng vì cơn điên, và đặt con quái điềm gở lên thành lũy thiêng.")}
      <p>The figure follows lines 234–245: the Trojans break their own wall, children sing as they haul, and at the gate the horse halts ${M.HALTS} times, the arms clanging inside each time (red), ${la("quater ipso in limine portae substitit atque utero sonitum quater arma dedere")}. Four warnings, and ${la("instamus tamen immemores caecique furore")}: “we press on nonetheless, heedless and blind with madness.”</p>
      <p><b>Dramatic irony</b> drives the whole scene: the reader, and the narrator, know what is in the horse. Note how Vergil keeps calling it a ${la('machina')} and a ${la('monstrum')}, and how the children’s joy (${la('gaudent')}) sits beside ${la('fatalis')}. Then Cassandra, fated never to be believed, prophesies in vain (2.246–247), and the Trojans spend their last day decking the temples with festive garlands.</p>
      <p><i>On the exam:</i> a long set on these lines may ask about the sound effects (${la('sibila')}), the portent and how the Trojans read it, the apostrophe ${la("o patria")}, or the meaning of ${la("fatalis machina")}. For the short essay, the Trojans’ blindness is a strong claim: support it with ${la("immemores caecique furore")} and the four ignored halts.</p>`,
    cam: { target: [ST.walls, 2.4, 0], az: 26, el: 20, dist: 42 }, lit: 'halts', look: {}, scene: 'walls',
    fig: "Bốn lần dừng ở cổng",
  },
];

const n0 = n => String(n);
export const PLATES = {
  voyage: { text: "Lộ trình của Aeneas từ Troy đến Latium, theo thứ tự các sự kiện: Quyển 2 và 3 là câu chuyện ông kể cho Dido, được kể ở Carthage trong Quyển 1.", facts: () => [['stops', n0(M.STOPS.length)], ["Quyển 1", "cơn bão, đến Carthage"]] },
  stops: { text: "Nơi người Troy đổ bộ: Thrace, Delos, Crete, Strophades, Actium, Buthrotum và Sicily (Quyển 3), Carthage (Quyển 1), Cumae (Quyển 6), sông Tiber (Quyển 7).", facts: () => [['red', "Carthage"], ['blue', "Troy"]] },
  fleet: { text: "Con tàu của Aeneas. Ông ra đi với hai mươi chiếc tàu (1.381); sau cơn bão ông tập hợp bảy chiếc ở bờ biển Libya (1.170).", facts: () => [['ships', "20 chiếc lúc đầu, 7 chiếc cùng nhau sau cơn bão"]] },
  proem: { text: "Aeneid 1.1-11: mỗi dòng một thanh, dài bằng dòng. Chủ đề ở các dòng 1-7, lời khấn ở dòng 8, câu hỏi ở dòng 11.", facts: () => [['lines', '11'], ["những từ đầu tiên", "arma virumque cano"]] },
  poet: { text: "Nhà thơ nói ở ngôi thứ nhất: “cano”, ta hát. Người kể của Aeneid hiếm khi nói “ta”; khi nói thì có ý nghĩa.", facts: () => [['verb', "cano, ngôi thứ nhất số ít thì hiện tại"]] },
  muse: { text: 'The Muse: the goddess of poetry whom an epic poet invokes. Vergil asks her for causes.', facts: () => [['line', "8: Musa, mihi causas memora"]] },
  hexameter: { text: "Mỗi khối là một âm tiết; khối dài rộng gấp đôi khối ngắn, nên một dactyl (¯ ˘ ˘) và một spondee (¯ ¯) chiếm cùng một chỗ.", facts: () => M.ROWS.map(r => [r.k, M.PATTERN[r.k] + ' + ¯ ×']) },
  elision: { text: "Các âm tiết bị lược: một nguyên âm cuối hoặc nguyên âm + m bị nguyên âm đầu của từ kế tiếp nuốt. Chúng không được tính.", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].elided.map(e => e.t).join(', ') || 'none']) },
  caesura: { text: "Caesura: chỗ kết thúc từ bên trong một bộ, ở đây là bộ thứ ba. Mạnh sau âm tiết dài, yếu sau âm ngắn.", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].caesura ? `bộ ${M.SCAN[r.k].caesura.foot}, ${M.SCAN[r.k].caesura.kind}` : 'none']) },
  beat: { text: "Nhịp của người đọc: một dấu cho mỗi âm tiết, đọc đúng nhịp, âm dài chiếm gấp đôi âm ngắn.", facts: () => [] },
  line14: { text: "Aeneid 1.4 dưới dạng các thẻ từ theo thứ tự của Vergil. Đuôi từ, không phải vị trí, cho biết các từ nào hòa hợp.", facts: () => [['translation', M.ORDER_EN]] },
  pairA: { text: "saevae … Iunonis: sở hữu cách số ít giống cái. “Của Juno hung bạo.”", facts: () => [['order', "A B A B (synchysis)"]] },
  pairB: { text: "memorem … iram: đối cách số ít giống cái, tân ngữ của ob. “Cơn giận còn nhớ.”", facts: () => [['order', "A B A B (synchysis)"]] },
  sea: { text: "“Eripiunt subito nubes caelumque diemque”: mây cướp bầu trời và ánh sáng ban ngày (1.88).", facts: () => [] },
  ship: { text: "Con tàu: mái chèo gãy, mũi tàu xoay lại, và nó đưa mạn tàu cho sóng (1.104-105).", facts: () => [['verbs', "franguntur, avertit, dat"]] },
  wave: { text: "praeruptus aquae mons: một ngọn núi nước dựng đứng. Dòng 105 kết thúc bằng từ một âm tiết mons.", facts: () => [['1.105', M.PATTERN['1.105'] + ' + ¯ ×']] },
  winds: { text: "Những ngọn gió Aeolus thả ra: Eurus (đông), Notus (nam) và Africus (tây nam) cùng ào ra (1.85-86); Aquilo (bắc) đập vào cánh buồm (1.102).", facts: () => [] },
  diana: { text: "Diana: nữ thần trinh nữ của săn bắn, với ống tên của bà (pharetram … fert umero).", facts: () => [['frame', 'qualis']] },
  nymphs: { text: "“mille secutae … oreades”: một ngàn tiên nữ núi chen chúc theo sau bà.", facts: () => [] },
  dido: { text: "Dido, nữ hoàng của Carthage, bước đến đền thờ Juno giữa dân của mình.", facts: () => [['frame', "talis erat Dido"]] },
  tyrians: { text: "“magna iuvenum stipante caterva”: đám đông thanh niên quanh Dido, như các tiên nữ quanh Diana.", facts: () => [] },
  simile: { text: "Khung của phép so sánh: qualis (như) … talis (thì). Mọi thứ giữa chúng là Diana; sau đó là Dido.", facts: () => [['lines', '498-504']] },
  horse: { text: "Con ngựa gỗ, rỗng, với người Hy Lạp ẩn bên trong (xanh, nhìn thấy qua sườn).", facts: () => [['2.45', "aut hoc inclusi ligno occultantur Achivi"]] },
  arx: { text: "Thành lũy của Troy, nơi Laocoon chạy xuống.", facts: () => [] },
  laocoon: { text: "Laocoon, thầy tế của Neptune: người Troy duy nhất tranh luận chống lại con ngựa.", facts: () => [['2.49', "timeo Danaos et dona ferentis"]] },
  spear: { text: "Ngọn giáo của Laocoon đâm vào sườn con ngựa; cái bụng rỗng vang dội (2.50-53).", facts: () => [['2.52', "stetit illa tremens"]] },
  walls: { text: "Những bức tường của Troy, mà người Troy tự cắt xuyên để đưa con ngựa vào (2.234).", facts: () => [] },
  horse2: { text: "“scandit fatalis machina muros feta armis”: cỗ máy định mệnh leo qua tường, mang thai đầy vũ khí (2.237-238).", facts: () => [] },
  halts: { text: "Bốn lần ở ngưỡng cổng con ngựa dừng lại, và bốn lần vũ khí bên trong vang lên (2.242-243). Người Troy vẫn xô tới.", facts: () => [['halts', n0(M.HALTS)]] },
  children: { text: "“pueri circum innuptaeque puellae sacra canunt funemque manu contingere gaudent” (2.238-239).", facts: () => [] },
};
