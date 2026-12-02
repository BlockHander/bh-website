// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "譯文為 Atlas 所撰。";
// numbered lines of Latin, then the source; en: an Atlas translation under them
const poem = (ls, s, en) => `<ol class="passage" start="${ls[0].n}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${ls.map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(s)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const L = (b, a, z) => M.T && Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `維吉爾，<i>埃涅阿斯紀</i> ${b}.${a}–${z}（The Latin Library）。${AT}`;
// a scansion written out: syllables in their feet, long ¯ and short ˘, elisions struck
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => `${r.syl[i].t}`).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const p4 = M.PATTERN['1.1'];

export const PAGES = [
  {
    kicker: "第 4 章", title: "《埃涅阿斯紀》：第 1 卷和第 2 卷", sub: "史詩開始：武器、風暴、女王與木馬",
    body: `
      <p class="lede">Vergil’s <i>Aeneid</i> is the story of how a defeated Trojan prince, Aeneas, carried his family, his people and his gods from burning Troy to Italy, where his descendants would found Rome.</p>
      <p>Vergil (70–19 BCE) wrote it in the last decade of his life, under the emperor Augustus, who claimed descent from Aeneas through Aeneas’s son Iulus. The poem is a foundation legend with a political point: the Romans were fated to rule, and Augustus was the fate fulfilled. Vergil left it unfinished at his death; it has twelve books, about ten thousand lines of dactylic hexameter.</p>
      <p>The figure follows the voyage. Book 1 opens near the end of it, <i>in medias res</i>: the Trojans have sailed from Sicily for Italy when Juno sends a storm that throws them onto the coast of Africa, by Carthage. There Aeneas tells Queen Dido the story so far: the fall of Troy (Book 2) and seven years of wandering (Book 3). The red line is that story laid out in order, from Troy round Greece and Sicily to Carthage, then on to Cumae and the Tiber.</p>
      <p>This chapter reads the required lines from Books 1 and 2 (CED Unit 4): the opening (1.1–33), the storm (1.88–107), Queen Dido (1.496–508), and Laocoön and the horse (2.40–56, 201–249). With them come the tools for reading verse: <b>dactylic hexameter</b>, <b>elision</b>, the <b>caesura</b>, and Vergil’s word order. Unit 4 also has three Teacher’s Choice poetry readings; the last chapter of this book reads poetry at sight.</p>
      <p>On the AP exam, Vergil is half the syllabus: a short set and a long set of multiple-choice questions on required lines, and Free-Response Questions 1–3 may use him (one or more of them always will, since no exam uses only one author for those three).</p>`,
    cam: { target: geoAt(18.3, 38.8, 0), az: 0, el: 64, dist: 34 }, lit: 'voyage', look: {}, scene: 'voyage',
    fig: "航程：從特洛伊到拉提姆",
  },
  {
    kicker: '4.4', title: "序詩：「武器與那個人」", sub: "《埃涅阿斯紀》1.1–11：主題、呼求、問句",
    body: `
      <p class="lede">An epic opens with a <b>proem</b>: the poet names his subject and calls on a Muse to tell it. Vergil’s first two words are his subject: ${la("arma virumque")}, “arms and the man.”</p>
      ${poem(M.PROEM, VG(1, 1, 11), "我歌唱武器與那個人，他最先從特洛伊的海岸，因命運而流亡，來到義大利和拉維尼烏姆的海岸，因諸神的力量、因凶狠的朱諾念念不忘的怒氣，在陸地與深海上飽受顛簸，又在戰爭中受盡苦難，直到他能建立一座城，並把他的神明帶到拉提姆；從他而來有拉丁民族、阿爾巴的先人，以及崇高羅馬的城牆。繆斯啊，請為我追憶其中的緣由：是為了怎樣冒犯她神性的事，或是為了什麼而悲傷，神后竟逼一位虔誠出眾的人經歷這麼多不幸，面對這麼多艱難？天上的神明心中，也有這麼大的怒氣嗎？")}
      <p>Read it as three movements, lit in turn on the leaf:</p>
      <ul>
        <li><b>The subject</b> (lines 1–7, red): ${la('arma')} looks to the war poetry of Homer’s <i>Iliad</i>, ${la('virum')} to the wandering man of the <i>Odyssey</i>. One relative clause, ${la("qui primus …")}, runs on for seven lines and ends on ${la("altae moenia Romae")}, “the walls of lofty Rome”: the whole poem’s goal is its last word.</li>
        <li><b>The invocation</b> (line 8, blue): ${la("Musa, mihi causas memora")}. Vergil asks the Muse not for the story but for its <i>causes</i>.</li>
        <li><b>The question</b> (line 11, red): ${la("Tantaene animis caelestibus irae?")} The proem ends on a question about the gods that the poem never fully answers.</li>
      </ul>
      <p>Two words to watch from the start. ${la("fato profugus")}: Aeneas is “an exile <i>by fate</i>,” driven by a plan bigger than he is. ${la("insignem pietate virum")}: a man “outstanding in <i>pietas</i>,” the Roman duty to gods, country and family. Juno’s anger against a dutiful man is the problem the poem sets.</p>
      <p><i>On the exam:</i> a question may ask what ${la('cano')} or ${la("Musa")} signals (the conventions of epic), or what ${la('fato')} contributes (Aeneas’s journey is fated, not chosen).</p>`,
    cam: { target: [ST.proem, 3.4, 0], az: 0, el: 6, dist: 42 }, lit: 'proem', look: {}, scene: 'proem',
    fig: "序詩，1.1–11",
  },
  {
    kicker: '4.4', title: "長短短格六音步", sub: "長音節與短音節，一行六個音步",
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
    fig: "第 1.1 行，以長短方塊呈現",
  },
  {
    kicker: '4.4', title: "元音省略與詩行中間停頓", sub: "這一行吞掉了什麼，又在哪裡換氣",
    body: `
      <p class="lede">Two more features let you scan any line: <b>elision</b>, where a syllable disappears, and the <b>caesura</b>, a pause where a word ends inside a foot.</p>
      <p><b>Elision</b>: when a word ends in a vowel, a diphthong or a vowel + m, and the next word begins with a vowel or h, the first word’s last syllable is swallowed and not counted. Line 3 has two in a row (second row, the ghost blocks above the line):</p>
      ${poem(M.T && [{ n: 3, text: M.T['1.3'] }], VG(1, 3, 3).replace('3–3', '3'), "在陸地與深海上都飽受顛簸")}
      ${scanned('1.3')}
      <p>${la("multum ille et")} is read ${la("mult’ ill’ et")}: the -um of ${la('multum')} and the -e of ${la('ille')} vanish, and what is left of each word (${la('mult-')}, ${la('ill-')}) is long by position. Scanning skips the elided syllable entirely: always mark elisions first, then count.</p>
      <p>The <b>caesura</b> is a word end inside a foot, usually the third (the red post in each row). After a long syllable it is <b>strong</b>, after the first short of a dactyl <b>weak</b>. In line 1 it falls after ${la('cano')}: “Arma virumque cano, ‖ Troiae qui primus ab oris.” A caesura often marks a pause in sense, so the two halves of the line can be weighed against each other. Line 33, which closes the opening, pivots the same way:</p>
      ${poem([{ n: 33, text: M.T['1.33'] }], VG(1, 33, 33).replace('33–33', '33'), "建立羅馬民族，是多麼沉重的負擔！")}
      ${scanned('1.33')}
      <p>Three spondees in four feet make the line heavy and slow, the sound of ${la("tantae molis")}, “so great a burden.” Meter can mirror meaning: spondees for weight, effort or solemnity; dactyls for speed. Say what the rhythm does, not only what it is.</p>`,
    cam: { target: [ST.meter - 0.4, 2.2, 0], az: -8, el: 14, dist: 42 }, lit: 'elision', look: {}, scene: 'meter',
    fig: "第 1.3 與 1.33 行的元音省略與詩行中間停頓",
  },
  {
    kicker: '4.4', title: "詞序：怎麼讀維吉爾的一行詩", sub: "連接詞語的是詞尾，不是位置",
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
    fig: "第 1.4 行：兩組配對，交錯排列",
  },
  {
    kicker: '4.4', title: "朱諾的怒氣與迦太基", sub: "《埃涅阿斯紀》1.12–33：繆斯被要求說明的緣由",
    body: `
      <p class="lede">The Muse answers at once. There was an ancient city, Carthage, that Juno loved above all lands, and she had heard that a race of Trojan blood would one day overthrow it.</p>
      ${poem(L(1, 12, 22), VG(1, 12, 22), "有一座古城（推羅的移民占有它），迦太基，與義大利和遠處的台伯河口隔海相對，財富豐饒，在戰爭的追求上最為兇猛，據說朱諾獨獨偏愛它勝過所有土地，薩摩斯排第二；她的武器在這裡，她的戰車在這裡；就連那時，女神也有意並扶持它成為萬國的統治者，只要命運之神能以某種方式允許。但她聽說，有一支從特洛伊血統引出的後裔，有一天會推倒推羅人的城堡；從它將出現一個統治廣大、在戰爭中驕傲的民族，來毀滅利比亞：命運之神就這樣紡織著。")}
      <p>On the map, Carthage (red) faces Italy across the sea: ${la("Italiam contra")}. To a Roman reader the prophecy had already come true. Rome fought Carthage in the three Punic Wars (264–146 BCE) and destroyed it in 146 BCE. Vergil’s Juno is fighting history itself.</p>
      <p>Lines 23–28 give her older grudges: the Trojan War she fought for the Greeks, the <b>judgment of Paris</b> (he gave the prize for beauty to Venus, not to her: ${la("iudicium Paridis spretaeque iniuria formae")}, “the judgment of Paris and the insult to her scorned beauty”), and Ganymede, the Trojan boy taken to be Jupiter’s cupbearer. So she keeps the Trojans ${la("iactatos aequore toto")}, “tossed over the whole sea,” far from Latium, and the opening closes on line 33: ${la("Tantae molis erat Romanam condere gentem")}.</p>
      <p>Notice the structure: the proem asked a question (${la("Tantaene animis caelestibus irae?")}); these lines answer it with causes, and line 33 sums up the cost. The gods drive the plot.</p>`,
    cam: { target: geoAt(12.5, 38.5, 0), az: 0, el: 60, dist: 20 }, lit: 'stops', look: {}, scene: 'voyage',
    fig: "迦太基，面對義大利",
  },
  {
    kicker: '4.5', title: "風暴", sub: "《埃涅阿斯紀》1.88–107：埃涅阿斯希望自己死在特洛伊",
    body: `
      <p class="lede">朱諾賄賂風之王埃俄羅斯，要他摧毀艦隊。維吉爾讓風暴發生在詞語的聲音與順序之中。</p>
      ${poem(L(1, 88, 101), VG(1, 88, 101), "突然間，雲層從特洛伊人的眼中奪走天空與白晝；黑夜降臨海面。天極轟鳴，高空被頻繁的閃電照亮，一切都以近在眼前的死亡威脅著眾人。埃涅阿斯的四肢立刻因寒意而鬆軟：他呻吟著，雙掌伸向星辰，說出這樣的話：「噢，三倍四倍有福的人，那些命中註定在父親眼前、在特洛伊高聳的城牆下死去的人！噢，提丟斯之子狄俄墨得斯，達那奧斯族最勇敢的人！我為什麼不能倒在伊利昂的平原上，死在你的右手下，傾瀉這條生命，在那裡，兇猛的赫克托耳倒在阿基里斯的武器下，在那裡，高大的薩爾佩冬倒下，在那裡，西摩伊斯河捲走並在波浪下翻滾著那麼多人的盾牌、頭盔，與勇士的屍體？」")}
      <p>我們第一眼看到的英雄並不英勇。${la("solvuntur frigore membra")}：他的四肢因恐懼的寒意而鬆軟。他說的第一句話，是希望自己死在特洛伊，${la("O terque quaterque beati")}，「噢，三倍四倍有福的人」（呼應荷馬<i>奧德賽</i>第 5 卷中奧德修斯在風暴中的話）。這位有${la('pietas')}的人，也是一個絕望的人；維吉爾讓我們兩面都看見。</p>
      ${poem(L(1, 102, 107), VG(1, 102, 107), "他這樣喊出這些話時，一陣從北方呼嘯而來的狂風正面擊中船帆，把浪頭掀向星辰。船槳折斷；接著船頭轉向，把側面讓給海浪；一座陡峭的水山堆疊著接踵而來。有些人懸在浪頂；對另一些人，張開的大海在波浪之間露出地面；巨浪挾著沙子狂怒。")}
      <p>圖中，風（藍色）從四個方向襲來，船搖晃，浪（紅色）升起。第 105 行結束在一個單音節詞${la('mons')}，這在六音步詩中很少見：整行重重地砸在它上面。劃分格律如下：</p>
      ${scanned('1.105')}
      <p>找找 CED 點名的手法：<b>頭韻</b>（${la('procella')}、${la('prora')}、${la('praeruptus')}的 p）、<b>誇飾</b>（${la("fluctus ad sidera tollit")}：「把浪頭掀向星辰」），以及生動的現在時態（${la("franguntur, avertit, dat, insequitur")}），讓讀者彷彿置身甲板。</p>`,
    cam: { target: [ST.storm, 1.6, 0], az: 14, el: 18, dist: 48 }, lit: 'wave', look: {}, scene: 'storm',
    fig: "風暴，1.102–105",
  },
  {
    kicker: '4.5', title: "女王狄多：黛安娜的明喻", sub: "《埃涅阿斯紀》1.496–508",
    body: `
      <p class="lede">Shipwrecked at Carthage, Aeneas sees the queen for the first time, through a <b>simile</b>: Dido walks among her people as the goddess Diana leads her dancers.</p>
      ${poem(M.DIDO, VG(1, 496, 508), "女王狄多，容貌最美，走向神廟，一大群年輕人簇擁著她。就像在歐羅塔斯河岸邊或辛瑟斯山的山脊上，黛安娜帶領她的舞蹈，一千位山中的寧芙跟隨她，聚集在兩旁；她肩上背著箭袋，行走時高過所有女神：喜悅流過勒托沉默的心：狄多就是這樣，她就這樣快樂地在他們中間行走，催促著工程與她未來的王國。然後在女神的門前，在神廟的拱頂下，被武器環繞，倚著她高高的王座，她坐了下來。她給男人們頒布法律與規則，把工程的勞務公平地分成幾份，或用抽籤分派。")}
      <p>The simile is framed by ${la("qualis … talis")}, “as … so” (the arch in the figure). Everything between them is about Diana: the dance, the thousand nymphs, the quiver, her mother Latona’s silent joy. Then ${la("talis erat Dido")} turns it onto the queen.</p>
      <p>What carries over: Diana is a virgin goddess of the hunt, tall, admired, at the center of a crowd. Dido is a widow who has sworn loyalty to her dead husband, a leader whom her people follow. The simile praises her poise and authority, and it is unsettling too: Diana is the goddess who refused love. Readers of Book 4 know what Venus is about to do to this queen.</p>
      <p>Lines 507–508 show her at work: ${la("iura dabat legesque viris")}, she gives laws and divides the labor fairly. Dido is a founder, building a city as Aeneas must; the poem sets the two side by side.</p>
      <p><i>On the exam:</i> “The simile in lines 498–502 compares …” (Dido to Diana) and “What does the comparison suggest about Dido?” (her beauty, dignity and command). Find the frame words: ${la('qualis')}/${la('talis')}, ${la('velut')}, ${la('ut')}, ${la('sic')}.</p>`,
    cam: { target: [ST.simile, 1.5, 0], az: 0, el: 22, dist: 36 }, lit: 'simile', look: {}, scene: 'simile',
    fig: "qualis Diana … talis Dido",
  },
  {
    kicker: '4.6', title: "拉奧孔：「我怕希臘人」", sub: "《埃涅阿斯紀》2.40–56",
    body: `
      <p class="lede">第 2 卷是埃涅阿斯親自對狄多講述的特洛伊最後一夜。希臘人已經揚帆離去，留下一匹巨大的木馬。祭司拉奧孔從城堡跑下來，阻止他的人民把它拉進城。</p>
      ${poem(M.LAOC, VG(2, 40, 56), "首先在那裡，一大群人簇擁著，拉奧孔從城堡頂端燃燒般地跑下來，從遠處喊道：「可憐的公民們，這是怎樣的瘋狂？你們相信敵人已經揚帆而去嗎？或者你們認為達那奧斯人的任何禮物沒有詭計？尤利西斯是這樣的人嗎？不是亞該亞人藏在這木頭裡，就是這部機器是為了對付我們的城牆而造，要窺看我們的家宅，從上面降到城裡，不然就是別的什麼欺騙潛伏著；別相信這匹馬，特洛伊人啊。不管它是什麼，即使帶著禮物，我也怕達那奧斯人。」他這樣說完，用強大的力量把一支巨大的長矛擲進它的側面，擲進那頭野獸關節彎曲的肚子。它顫抖著站住，腹部被擊中，空洞的洞穴發出迴響，發出一聲呻吟。如果不是神明的命運，如果不是我們的心思被扭曲，他早就驅使我們用鐵器破壞阿爾戈斯人的藏身處，特洛伊現在就會屹立，而你，普里阿摩斯高高的城堡，也會留存。")}
      <p>拉奧孔的演說是一連串急迫的問句，以及一組可能性的<b>三項並列</b>，${la("aut … aut … aut")}（第 45–48 行），結束在人人記得的那句：${la("timeo Danaos et dona ferentis")}，「即使帶著禮物，我也怕希臘人」。（${la('ferentis')}是複數受格分詞，等於${la('ferentes')}；這裡的${la('et')}意思是「即使」。）</p>
      <p>他的長矛（圖中紅色）擊中馬的側面，馬在顫動，空洞的肚子轟然作響：${la("insonuere cavae gemitumque dedere cavernae")}。反覆出現的硬音 c 與隆隆作響的${la("-ere … -ere")}，做出空心木頭的聲音；裡面，看不見的地方（藍色），希臘人在等待。真相被<i>聽見</i>，卻被忽略。</p>
      <p>第 54–56 行是<b>與事實相反的條件句</b>：${la("si … fuisset, impulerat … staret … maneres")}，「如果我們的心思沒有被扭曲，他早就驅使我們……；特洛伊現在就會屹立。」而最後一行轉而對城堡本身說話，${la("Priamique arx alta maneres")}：<b>頓呼</b>，是多年後講述這段故事的人的悲痛。</p>`,
    cam: { target: [ST.horse - 2, 2.6, 0], az: 12, el: 14, dist: 34 }, lit: 'spear', look: {}, scene: 'horse',
    fig: "拉奧孔的長矛插在馬上",
  },
  {
    kicker: '4.6', title: "巨蛇，以及城牆內的木馬", sub: "《埃涅阿斯紀》2.201–249",
    body: `
      <p class="lede">Then a portent: two serpents swim from Tenedos, kill Laocoön’s two sons and Laocoön himself, and glide to the temple of Minerva. The Trojans read it as punishment for striking the sacred horse, and haul it in.</p>
      ${poem(L(2, 201, 212), VG(2, 201, 212), "拉奧孔，抽籤被選為尼普頓的祭司，正在莊嚴的祭壇上獻祭一頭巨大的公牛。可是看啊，從特涅多斯穿過平靜的深海（我講到這裡不禁顫抖），一對蛇以巨大的盤繞倚著海面，並肩向岸邊游來；牠們的胸膛在波浪間挺起，血紅的冠高出水面；其餘的身體在後面掠過海面，把巨大的背脊彎成一圈。海水翻起泡沫，發出聲響；現在牠們已經占據了田野，燃燒的眼睛布滿血與火，用顫動的舌頭舔著發出嘶嘶聲的嘴。我們一看見就四散奔逃，臉無血色。")}
      <p>Vergil makes you hear them: ${la("sibila lambebant linguis vibrantibus ora")}, the hissing s and l of “licking their hissing mouths with quivering tongues.” The snakes are a portent, and the Trojans misread it, as the gods intend.</p>
      ${poem(L(2, 234, 245), VG(2, 234, 245), "我們鑿穿城牆，敞開了城市的防禦。所有人都為這項工作束上衣帶，在它腳下裝上滾動的輪子，在它頸上拉起麻繩；致命的機器爬上城牆，懷著滿腹的武器。男孩們和未婚的少女圍著它唱著神聖的歌，歡喜地用手去碰那條繩子；它向上移動，帶著威脅滑進城市中央。噢，祖國，噢，伊利昂，諸神的家園，以及戰功卓著的達爾達尼亞人的城牆！在城門的門檻上，它停了四次，四次，武器在它腹中發出聲響；我們仍然不顧一切地向前推，因瘋狂而不顧後果、目盲，把這不祥的怪物安置在神聖的城堡上。")}
      <p>The figure follows lines 234–245: the Trojans break their own wall, children sing as they haul, and at the gate the horse halts ${M.HALTS} times, the arms clanging inside each time (red), ${la("quater ipso in limine portae substitit atque utero sonitum quater arma dedere")}. Four warnings, and ${la("instamus tamen immemores caecique furore")}: “we press on nonetheless, heedless and blind with madness.”</p>
      <p><b>Dramatic irony</b> drives the whole scene: the reader, and the narrator, know what is in the horse. Note how Vergil keeps calling it a ${la('machina')} and a ${la('monstrum')}, and how the children’s joy (${la('gaudent')}) sits beside ${la('fatalis')}. Then Cassandra, fated never to be believed, prophesies in vain (2.246–247), and the Trojans spend their last day decking the temples with festive garlands.</p>
      <p><i>On the exam:</i> a long set on these lines may ask about the sound effects (${la('sibila')}), the portent and how the Trojans read it, the apostrophe ${la("o patria")}, or the meaning of ${la("fatalis machina")}. For the short essay, the Trojans’ blindness is a strong claim: support it with ${la("immemores caecique furore")} and the four ignored halts.</p>`,
    cam: { target: [ST.walls, 2.4, 0], az: 26, el: 20, dist: 42 }, lit: 'halts', look: {}, scene: 'walls',
    fig: "在城門停了四次",
  },
];

const n0 = n => String(n);
export const PLATES = {
  voyage: { text: "埃涅阿斯從特洛伊到拉提姆的路線，依事件發生的順序：第 2 和 3 卷是他在迦太基對狄多講述的故事，在第 1 卷中說出。", facts: () => [['stops', n0(M.STOPS.length)], ["第 1 卷", "風暴，到迦太基"]] },
  stops: { text: "特洛伊人登陸之處：色雷斯、提洛島、克里特島、斯特羅法德斯群島、阿克提烏姆、布特羅圖姆和西西里（第 3 卷）、迦太基（第 1 卷）、庫邁（第 6 卷）、台伯河（第 7 卷）。", facts: () => [['red', "迦太基"], ['blue', "特洛伊"]] },
  fleet: { text: "埃涅阿斯的船。他以二十艘船出航（1.381）；風暴過後，他在利比亞海岸聚集了七艘（1.170）。", facts: () => [['ships', "開始時 20 艘，風暴後聚在一起的 7 艘"]] },
  proem: { text: "《埃涅阿斯紀》1.1-11：每行一條長條，長度與該行相同。第 1–7 行是主題，第 8 行是呼求，第 11 行是問句。", facts: () => [['lines', '11'], ["最初的詞", "arma virumque cano"]] },
  poet: { text: "詩人以第一人稱說話：“cano,” 我歌唱。《埃涅阿斯紀》的敘述者很少說「我」；一旦說了，就很重要。", facts: () => [['verb', "cano，第一人稱單數現在時"]] },
  muse: { text: 'The Muse: the goddess of poetry whom an epic poet invokes. Vergil asks her for causes.', facts: () => [['line', "8: Musa, mihi causas memora"]] },
  hexameter: { text: "每個方塊是一個音節；長方塊的寬度是短方塊的兩倍，所以長短短格（¯ ˘ ˘）和揚揚格（¯ ¯）占的空間相同。", facts: () => M.ROWS.map(r => [r.k, M.PATTERN[r.k] + ' + ¯ ×']) },
  elision: { text: "被省略的音節：結尾的元音或元音加 m，被下一個詞開頭的元音吞掉。它們不計算。", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].elided.map(e => e.t).join(', ') || 'none']) },
  caesura: { text: "詩行中間停頓：落在音步中間的詞尾，這裡在第三音步。長音節之後為強，短音節之後為弱。", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].caesura ? `第 ${M.SCAN[r.k].caesura.foot} 音步，${M.SCAN[r.k].caesura.kind}` : 'none']) },
  beat: { text: "讀者的節拍：每個音節一個標記，按時間朗讀，長音占短音的兩倍。", facts: () => [] },
  line14: { text: "《埃涅阿斯紀》1.4，以維吉爾的順序排成詞語方塊。是詞尾，而不是位置，決定哪些詞一致。", facts: () => [['translation', M.ORDER_EN]] },
  pairA: { text: "saevae … Iunonis：陰性單數屬格。「凶狠的朱諾的」。", facts: () => [['order', "A B A B（synchysis）"]] },
  pairB: { text: "memorem … iram：陰性單數受格，是 ob 的受詞。「念念不忘的怒氣」。", facts: () => [['order', "A B A B（synchysis）"]] },
  sea: { text: "“Eripiunt subito nubes caelumque diemque”：雲層奪走天空與白晝（1.88）。", facts: () => [] },
  ship: { text: "船：船槳折斷，船頭轉向，把側面讓給海浪（1.104-105）。", facts: () => [['verbs', "franguntur, avertit, dat"]] },
  wave: { text: "praeruptus aquae mons：一座陡峭的水山。第 105 行結束在單音節詞 mons。", facts: () => [['1.105', M.PATTERN['1.105'] + ' + ¯ ×']] },
  winds: { text: "埃俄羅斯放出的風：歐魯斯（東風）、諾圖斯（南風）和阿非利庫斯（西南風）一起衝出（1.85-86）；阿奎羅（北風）擊中船帆（1.102）。", facts: () => [] },
  diana: { text: "黛安娜：處女的狩獵女神，帶著她的箭袋（pharetram … fert umero）。", facts: () => [['frame', 'qualis']] },
  nymphs: { text: "“mille secutae … oreades”：一千位山中的寧芙簇擁在她身後。", facts: () => [] },
  dido: { text: "狄多，迦太基的女王，在她的人民之間走向朱諾的神廟。", facts: () => [['frame', "talis erat Dido"]] },
  tyrians: { text: "“magna iuvenum stipante caterva”：一大群年輕人簇擁在狄多周圍，就像寧芙簇擁在黛安娜周圍。", facts: () => [] },
  simile: { text: "明喻的框架：qualis（如）… talis（般）。兩者之間都是黛安娜；之後是狄多。", facts: () => [['lines', '498-504']] },
  horse: { text: "木馬，中空，裡面藏著希臘人（藍色，從側面透出）。", facts: () => [['2.45', "aut hoc inclusi ligno occultantur Achivi"]] },
  arx: { text: "特洛伊的城堡，拉奧孔從那裡跑下來。", facts: () => [] },
  laocoon: { text: "拉奧孔，尼普頓的祭司：唯一反對木馬的特洛伊人。", facts: () => [['2.49', "timeo Danaos et dona ferentis"]] },
  spear: { text: "拉奧孔的長矛擊中馬的側面；空洞的肚子發出迴響（2.50-53）。", facts: () => [['2.52', "stetit illa tremens"]] },
  walls: { text: "特洛伊的城牆，特洛伊人親手鑿穿，好把木馬拉進來（2.234）。", facts: () => [] },
  horse2: { text: "“scandit fatalis machina muros feta armis”：致命的機器爬上城牆，懷著滿腹的武器（2.237-238）。", facts: () => [] },
  halts: { text: "木馬在門檻停了四次，四次裡面的武器都鏗鏘作響（2.242-243）。特洛伊人仍然向前推。", facts: () => [['halts', n0(M.HALTS)]] },
  children: { text: "“pueri circum innuptaeque puellae sacra canunt funemque manu contingere gaudent”（2.238-239）。", facts: () => [] },
};
