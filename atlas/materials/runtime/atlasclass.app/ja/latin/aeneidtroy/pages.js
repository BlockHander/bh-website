// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "訳はAtlas用に作成。";
// numbered lines of Latin, then the source; en: an Atlas translation under them
const poem = (ls, s, en) => `<ol class="passage" start="${ls[0].n}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${ls.map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(s)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const L = (b, a, z) => M.T && Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `ウェルギリウス、<i>アエネーイス</i> ${b}.${a}–${z}(The Latin Library)。${AT}`;
// a scansion written out: syllables in their feet, long ¯ and short ˘, elisions struck
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => `${r.syl[i].t}`).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const p4 = M.PATTERN['1.1'];

export const PAGES = [
  {
    kicker: "第4章", title: "アエネーイス: 第1巻と第2巻", sub: "叙事詩の始まり:武器、嵐、女王、そして馬",
    body: `
      <p class="lede">Vergil’s <i>Aeneid</i> is the story of how a defeated Trojan prince, Aeneas, carried his family, his people and his gods from burning Troy to Italy, where his descendants would found Rome.</p>
      <p>Vergil (70–19 BCE) wrote it in the last decade of his life, under the emperor Augustus, who claimed descent from Aeneas through Aeneas’s son Iulus. The poem is a foundation legend with a political point: the Romans were fated to rule, and Augustus was the fate fulfilled. Vergil left it unfinished at his death; it has twelve books, about ten thousand lines of dactylic hexameter.</p>
      <p>The figure follows the voyage. Book 1 opens near the end of it, <i>in medias res</i>: the Trojans have sailed from Sicily for Italy when Juno sends a storm that throws them onto the coast of Africa, by Carthage. There Aeneas tells Queen Dido the story so far: the fall of Troy (Book 2) and seven years of wandering (Book 3). The red line is that story laid out in order, from Troy round Greece and Sicily to Carthage, then on to Cumae and the Tiber.</p>
      <p>This chapter reads the required lines from Books 1 and 2 (CED Unit 4): the opening (1.1–33), the storm (1.88–107), Queen Dido (1.496–508), and Laocoön and the horse (2.40–56, 201–249). With them come the tools for reading verse: <b>dactylic hexameter</b>, <b>elision</b>, the <b>caesura</b>, and Vergil’s word order. Unit 4 also has three Teacher’s Choice poetry readings; the last chapter of this book reads poetry at sight.</p>
      <p>On the AP exam, Vergil is half the syllabus: a short set and a long set of multiple-choice questions on required lines, and Free-Response Questions 1–3 may use him (one or more of them always will, since no exam uses only one author for those three).</p>`,
    cam: { target: geoAt(18.3, 38.8, 0), az: 0, el: 64, dist: 34 }, lit: 'voyage', look: {}, scene: 'voyage',
    fig: "航海、トロイアからラティウムへ",
  },
  {
    kicker: '4.4', title: "序:「武器と人を」", sub: "アエネーイス 1.1–11:主題、呼びかけ、問い",
    body: `
      <p class="lede">An epic opens with a <b>proem</b>: the poet names his subject and calls on a Muse to tell it. Vergil’s first two words are his subject: ${la("arma virumque")}, “arms and the man.”</p>
      ${poem(M.PROEM, VG(1, 1, 11), "私は歌う、武器と、運命によって追放され、最初にトロイアの岸からイタリアとラウィニウムの岸へ来た人を。彼は神々の力により、また猛々しいユーノーの忘れぬ怒りのために、陸と海で大いに翻弄され、戦争でも多くを耐え、ついに都市を築き、神々をラティウムに運んだ。そこからラテンの民、アルバの父祖たち、高きローマの城壁が生まれた。ムーサよ、原因を私に思い起こさせたまえ。どんな神威への侮辱によって、あるいは何を悲しんで、神々の女王は敬虔で抜きん出た人を、これほど多くの不運に遭わせ、これほど多くの労苦に向かわせたのか。天の心に、これほど大きな怒りがあるのだろうか。")}
      <p>Read it as three movements, lit in turn on the leaf:</p>
      <ul>
        <li><b>The subject</b> (lines 1–7, red): ${la('arma')} looks to the war poetry of Homer’s <i>Iliad</i>, ${la('virum')} to the wandering man of the <i>Odyssey</i>. One relative clause, ${la("qui primus …")}, runs on for seven lines and ends on ${la("altae moenia Romae")}, “the walls of lofty Rome”: the whole poem’s goal is its last word.</li>
        <li><b>The invocation</b> (line 8, blue): ${la("Musa, mihi causas memora")}. Vergil asks the Muse not for the story but for its <i>causes</i>.</li>
        <li><b>The question</b> (line 11, red): ${la("Tantaene animis caelestibus irae?")} The proem ends on a question about the gods that the poem never fully answers.</li>
      </ul>
      <p>Two words to watch from the start. ${la("fato profugus")}: Aeneas is “an exile <i>by fate</i>,” driven by a plan bigger than he is. ${la("insignem pietate virum")}: a man “outstanding in <i>pietas</i>,” the Roman duty to gods, country and family. Juno’s anger against a dutiful man is the problem the poem sets.</p>
      <p><i>On the exam:</i> a question may ask what ${la('cano')} or ${la("Musa")} signals (the conventions of epic), or what ${la('fato')} contributes (Aeneas’s journey is fated, not chosen).</p>`,
    cam: { target: [ST.proem, 3.4, 0], az: 0, el: 6, dist: 42 }, lit: 'proem', look: {}, scene: 'proem',
    fig: "序、1.1–11",
  },
  {
    kicker: '4.4', title: "6歩格(ダクテュルス・ヘクサメトロス)", sub: "長音節と短音節、1行に6脚",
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
    fig: "1.1行を長短のブロックで",
  },
  {
    kicker: '4.4', title: "エリジオンと句切れ", sub: "行が飲み込むもの、息をつく場所",
    body: `
      <p class="lede">Two more features let you scan any line: <b>elision</b>, where a syllable disappears, and the <b>caesura</b>, a pause where a word ends inside a foot.</p>
      <p><b>Elision</b>: when a word ends in a vowel, a diphthong or a vowel + m, and the next word begins with a vowel or h, the first word’s last syllable is swallowed and not counted. Line 3 has two in a row (second row, the ghost blocks above the line):</p>
      ${poem(M.T && [{ n: 3, text: M.T['1.3'] }], VG(1, 3, 3).replace('3–3', '3'), "陸でも海でも大いに翻弄され")}
      ${scanned('1.3')}
      <p>${la("multum ille et")} is read ${la("mult’ ill’ et")}: the -um of ${la('multum')} and the -e of ${la('ille')} vanish, and what is left of each word (${la('mult-')}, ${la('ill-')}) is long by position. Scanning skips the elided syllable entirely: always mark elisions first, then count.</p>
      <p>The <b>caesura</b> is a word end inside a foot, usually the third (the red post in each row). After a long syllable it is <b>strong</b>, after the first short of a dactyl <b>weak</b>. In line 1 it falls after ${la('cano')}: “Arma virumque cano, ‖ Troiae qui primus ab oris.” A caesura often marks a pause in sense, so the two halves of the line can be weighed against each other. Line 33, which closes the opening, pivots the same way:</p>
      ${poem([{ n: 33, text: M.T['1.33'] }], VG(1, 33, 33).replace('33–33', '33'), "ローマの民を築くことは、これほど大きな重荷だった!")}
      ${scanned('1.33')}
      <p>Three spondees in four feet make the line heavy and slow, the sound of ${la("tantae molis")}, “so great a burden.” Meter can mirror meaning: spondees for weight, effort or solemnity; dactyls for speed. Say what the rhythm does, not only what it is.</p>`,
    cam: { target: [ST.meter - 0.4, 2.2, 0], az: -8, el: 14, dist: 42 }, lit: 'elision', look: {}, scene: 'meter',
    fig: "1.3と1.33のエリジオンと句切れ",
  },
  {
    kicker: '4.4', title: "語順:ウェルギリウスの一行を読む", sub: "語をつなぐのは位置ではなく語尾",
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
    fig: "1.4行:交錯する2つの組",
  },
  {
    kicker: '4.4', title: "ユーノーの怒りとカルタゴ", sub: "アエネーイス 1.12–33:ムーサに求めた原因",
    body: `
      <p class="lede">The Muse answers at once. There was an ancient city, Carthage, that Juno loved above all lands, and she had heard that a race of Trojan blood would one day overthrow it.</p>
      ${poem(L(1, 12, 22), VG(1, 12, 22), "古い都市があった(ティルス人の入植者が住んでいた)、カルタゴ、イタリアとはるか遠いテヴェレ川の河口に向き合い、富に恵まれ、戦いの営みにきわめて猛々しい。ユーノーはどの土地よりもこれだけを大切にしたと言われ、サモスは第二の座とされる。ここに彼女の武器があり、ここに彼女の戦車があった。そのころすでに女神は、運命がなんとか許すなら、これが諸国の支配者になるよう意図し、育てていた。しかし彼女は、トロイアの血から子孫が引き出され、いつかティルスの城塞を覆すだろうと聞いていた。そこから、広く支配し戦いに誇り高い民が、リビアの滅亡のために来るだろうと。運命の女神たちはそう紡いでいた。")}
      <p>On the map, Carthage (red) faces Italy across the sea: ${la("Italiam contra")}. To a Roman reader the prophecy had already come true. Rome fought Carthage in the three Punic Wars (264–146 BCE) and destroyed it in 146 BCE. Vergil’s Juno is fighting history itself.</p>
      <p>Lines 23–28 give her older grudges: the Trojan War she fought for the Greeks, the <b>judgment of Paris</b> (he gave the prize for beauty to Venus, not to her: ${la("iudicium Paridis spretaeque iniuria formae")}, “the judgment of Paris and the insult to her scorned beauty”), and Ganymede, the Trojan boy taken to be Jupiter’s cupbearer. So she keeps the Trojans ${la("iactatos aequore toto")}, “tossed over the whole sea,” far from Latium, and the opening closes on line 33: ${la("Tantae molis erat Romanam condere gentem")}.</p>
      <p>Notice the structure: the proem asked a question (${la("Tantaene animis caelestibus irae?")}); these lines answer it with causes, and line 33 sums up the cost. The gods drive the plot.</p>`,
    cam: { target: geoAt(12.5, 38.5, 0), az: 0, el: 60, dist: 20 }, lit: 'stops', look: {}, scene: 'voyage',
    fig: "イタリアに向き合うカルタゴ",
  },
  {
    kicker: '4.5', title: "嵐", sub: "アエネーイス 1.88–107:トロイアで死んでいればと願うアエネーアース",
    body: `
      <p class="lede">ユーノーは風の王アイオロスに賄賂を贈って、艦隊を難破させます。ウェルギリウスは、嵐を言葉の響きと順序で起こします。</p>
      ${poem(L(1, 88, 101), VG(1, 88, 101), "突然、雲がトロイア人の目から空と昼の光を奪い、黒い夜が海に横たわる。天の極は雷鳴をとどろかせ、上空はたび重なる火で閃き、すべてが人々にいまの死を脅かす。たちまちアエネーアースの四肢は寒さでゆるむ。彼はうめき、2つの手のひらを星に伸ばして、こんな言葉を発する。「おお、3度も4度も祝福されたものたちよ、父たちの目の前で、トロイアの高い城壁の下で死ぬ運命だった者たちよ。おお、テューデウスの子ディオメデース、ダナオイ人の血筋でもっとも勇敢な者よ。私はイーリオンの野で倒れ、あなたの右手でこの命を流し出すことができなかったのか。猛々しいヘクトールがアキレウスの武器のもとに横たわり、巨大なサルペードーンが横たわり、シモエイス川が、人々のこれほど多くの盾と兜と、勇ましい遺体を、波の下に奪って転がす、あの場所で。」")}
      <p>この英雄の最初の姿は、英雄らしくありません。${la("solvuntur frigore membra")}:恐怖の冷たさで四肢がゆるみます。彼の最初の言葉は、トロイアで死んでいればという願いです、${la("O terque quaterque beati")}、「おお、3度も4度も祝福されたものたちよ」(ホメロスの<i>オデュッセイア</i>第5巻の、嵐の中のオデュッセウスの反響)。${la('pietas')}の人は、絶望する人でもあります。ウェルギリウスは、その両方を見せてくれます。</p>
      ${poem(L(1, 102, 107), VG(1, 102, 107), "彼がこんな言葉を投げ出すうちに、北から唸る突風が帆を正面から打ち、波を星まで持ち上げる。櫂は折れ、そして船首が向きを変えて波に横腹を差し出す。続いて、切り立った水の山が、どさりと積み重なって押し寄せる。波の頂に吊るされる者もいれば、口を開けた海が、波の間に地面を見せる者もいる。うねりは砂とともに荒れ狂う。")}
      <p>図では、風(青)が4方向から襲い、船は揺れ、波(赤)が立ち上がります。105行は1音節の語${la('mons')}で終わり、これは6歩格ではまれです。行はそこに崩れ落ちるのです。韻律は:</p>
      ${scanned('1.105')}
      <p>CEDが挙げる技法を探しましょう。<b>頭韻</b>(${la('procella')}、${la('prora')}、${la('praeruptus')}のp)、<b>誇張法</b>(${la("fluctus ad sidera tollit")}:「波を星まで持ち上げる」)、そして読者を甲板に立たせる生き生きとした現在時制(${la("franguntur, avertit, dat, insequitur")})です。</p>`,
    cam: { target: [ST.storm, 1.6, 0], az: 14, el: 18, dist: 48 }, lit: 'wave', look: {}, scene: 'storm',
    fig: "嵐、1.102–105",
  },
  {
    kicker: '4.5', title: "女王ディードー:ディアーナの直喩", sub: "アエネーイス 1.496–508",
    body: `
      <p class="lede">Shipwrecked at Carthage, Aeneas sees the queen for the first time, through a <b>simile</b>: Dido walks among her people as the goddess Diana leads her dancers.</p>
      ${poem(M.DIDO, VG(1, 496, 508), "女王ディードーは、姿もっとも美しく、大勢の若者に囲まれて神殿へ歩いた。エウロータス川のほとりやキュントス山の尾根で、ディアーナが舞いを率い、その後ろに千の山のニンフが左右に集まるように。女神は肩に矢筒を負い、歩みながらすべての女神を抜きんでている。ラートーナの黙した胸を喜びが貫く。ディードーもそのようであった。彼女はそのように楽しげに、人々の間を進み、仕事と来るべき王国を急がせた。それから女神の戸口で、神殿の丸天井の下、武器に囲まれて、高い玉座にもたれて座った。彼女は男たちに法と規則を与え、仕事の分担を公平に分け、あるいはくじで割り当てていた。")}
      <p>The simile is framed by ${la("qualis … talis")}, “as … so” (the arch in the figure). Everything between them is about Diana: the dance, the thousand nymphs, the quiver, her mother Latona’s silent joy. Then ${la("talis erat Dido")} turns it onto the queen.</p>
      <p>What carries over: Diana is a virgin goddess of the hunt, tall, admired, at the center of a crowd. Dido is a widow who has sworn loyalty to her dead husband, a leader whom her people follow. The simile praises her poise and authority, and it is unsettling too: Diana is the goddess who refused love. Readers of Book 4 know what Venus is about to do to this queen.</p>
      <p>Lines 507–508 show her at work: ${la("iura dabat legesque viris")}, she gives laws and divides the labor fairly. Dido is a founder, building a city as Aeneas must; the poem sets the two side by side.</p>
      <p><i>On the exam:</i> “The simile in lines 498–502 compares …” (Dido to Diana) and “What does the comparison suggest about Dido?” (her beauty, dignity and command). Find the frame words: ${la('qualis')}/${la('talis')}, ${la('velut')}, ${la('ut')}, ${la('sic')}.</p>`,
    cam: { target: [ST.simile, 1.5, 0], az: 0, el: 22, dist: 36 }, lit: 'simile', look: {}, scene: 'simile',
    fig: "qualis Diana … talis Dido",
  },
  {
    kicker: '4.6', title: "ラオコーン:「ギリシア人が恐ろしい」", sub: "アエネーイス 2.40–56",
    body: `
      <p class="lede">第2巻は、トロイア最後の夜についてのアエネーアース自身の物語で、ディードーに語られます。ギリシア人は去り、巨大な木馬を残していきました。神官ラオコーンは、民が馬を運び入れるのを止めようと、城塞から駆け下ります。</p>
      ${poem(M.LAOC, VG(2, 40, 56), "そこで、真っ先に、大勢の群衆を従え、ラオコーンは燃えるように城塞の頂から駆け下り、遠くから叫ぶ。「哀れな市民たちよ、これほどの狂気は何なのか。敵が去ったと信じるのか。それとも、ダナオイ人の贈り物に策略がないと思うのか。ウリクセスはそんな男と知られていたか。この木の中にアカイア人が隠れて閉じ込められているか、この仕掛けは我々の城壁に向けて作られ、我々の家をのぞき込み、上から都市に降りかかるためか、あるいは何かの欺きが潜んでいる。馬を信じるな、トロイア人よ。それが何であれ、私はダナオイ人が贈り物を持ってきても恐ろしい。」こう言って、強大な力で巨大な槍を、その脇腹と、継ぎ目で湾曲した獣の腹へ投げた。槍は震えながら刺さり、胎が打たれて、うつろな洞窟が響き、うめきを上げた。もし神々の運命が、もし我々の心がねじれていなかったなら、彼は我々にアルゴス人の隠れ場を鉄で汚させただろう。そしてトロイアは今も立ち、プリアモスの高い城塞よ、お前も残っていただろうに。")}
      <p>ラオコーンの演説は、切迫した問いの連続と、可能性の<b>三つ組</b>、${la("aut … aut … aut")}(45–48行)からなり、誰もが覚えている一行で終わります。${la("timeo Danaos et dona ferentis")}、「ギリシア人が贈り物を持ってきても恐ろしい」。(${la('ferentis')}は複数対格の分詞で、${la('ferentes')}と同じ。ここで${la('et')}は「〜でさえ」の意味です。)</p>
      <p>彼の槍(図では赤)は馬の脇腹を打ち、馬は震え、うつろな腹が鳴り響きます。${la("insonuere cavae gemitumque dedere cavernae")}。繰り返される硬いcと、響く${la("-ere … -ere")}が、うつろな木の音を作ります。中では、見えないところ(青)でギリシア人が待っています。真実は<i>聞こえている</i>のに、無視されるのです。</p>
      <p>54–56行は<b>事実に反する条件文</b>です。${la("si … fuisset, impulerat … staret … maneres")}、「もし我々の心がねじれていなかったなら、彼は我々を駆り立てただろう…トロイアは今も立っているだろう」。そして最後の行は、城塞そのものに呼びかけます。${la("Priamique arx alta maneres")}、<b>頓呼法</b>で、何年もあとに物語る人の悲しみです。</p>`,
    cam: { target: [ST.horse - 2, 2.6, 0], az: 12, el: 14, dist: 34 }, lit: 'spear', look: {}, scene: 'horse',
    fig: "馬に刺さるラオコーンの槍",
  },
  {
    kicker: '4.6', title: "大蛇と、城壁の中の馬", sub: "アエネーイス 2.201–249",
    body: `
      <p class="lede">Then a portent: two serpents swim from Tenedos, kill Laocoön’s two sons and Laocoön himself, and glide to the temple of Minerva. The Trojans read it as punishment for striking the sacred horse, and haul it in.</p>
      ${poem(L(2, 201, 212), VG(2, 201, 212), "ラオコーンは、くじでネプトゥーヌスの神官に選ばれ、荘厳な祭壇で巨大な雄牛を生贄にしていた。だが見よ、テネドスから静まった海を通って(語りながら私は身震いする)、双子の蛇が巨大なとぐろを巻いて海にもたれ、並んで岸へ向かう。胸は波の間に高く持ち上がり、血のように赤い冠は水の上に立つ。残りは後ろで海をかすめ、巨大な背をとぐろに曲げる。海が泡立つにつれて音が起こり、いまや彼らは野を占め、燃える目は血と火に染まり、震える舌で、しゅうしゅういう口をなめている。我々は、それを見て血の気を失い、散り散りになる。")}
      <p>Vergil makes you hear them: ${la("sibila lambebant linguis vibrantibus ora")}, the hissing s and l of “licking their hissing mouths with quivering tongues.” The snakes are a portent, and the Trojans misread it, as the gods intend.</p>
      ${poem(L(2, 234, 245), VG(2, 234, 245), "我々は城壁を切り開き、都市の守りを開け放つ。全員が仕事に身を固め、足の下に滑る車輪を置き、首に麻の綱を張る。運命の仕掛けは、武器をはらんで城壁を登る。そのまわりで、少年たちと未婚の少女たちが聖なる歌を歌い、綱に手で触れて喜ぶ。それは上へ動き、都市の真ん中へ、脅すように滑り込む。おお祖国よ、おおイーリオンよ、神々の家よ、そして戦いで名高いダルダノイ人の城壁よ。門のまさに敷居で、馬は4度止まり、4度、その胎の中で武器が音を立てた。それでも我々は、忘れ、狂気に盲目となって、押し進み、不吉な怪物を聖なる城塞に据えた。")}
      <p>The figure follows lines 234–245: the Trojans break their own wall, children sing as they haul, and at the gate the horse halts ${M.HALTS} times, the arms clanging inside each time (red), ${la("quater ipso in limine portae substitit atque utero sonitum quater arma dedere")}. Four warnings, and ${la("instamus tamen immemores caecique furore")}: “we press on nonetheless, heedless and blind with madness.”</p>
      <p><b>Dramatic irony</b> drives the whole scene: the reader, and the narrator, know what is in the horse. Note how Vergil keeps calling it a ${la('machina')} and a ${la('monstrum')}, and how the children’s joy (${la('gaudent')}) sits beside ${la('fatalis')}. Then Cassandra, fated never to be believed, prophesies in vain (2.246–247), and the Trojans spend their last day decking the temples with festive garlands.</p>
      <p><i>On the exam:</i> a long set on these lines may ask about the sound effects (${la('sibila')}), the portent and how the Trojans read it, the apostrophe ${la("o patria")}, or the meaning of ${la("fatalis machina")}. For the short essay, the Trojans’ blindness is a strong claim: support it with ${la("immemores caecique furore")} and the four ignored halts.</p>`,
    cam: { target: [ST.walls, 2.4, 0], az: 26, el: 20, dist: 42 }, lit: 'halts', look: {}, scene: 'walls',
    fig: "門での4回の停止",
  },
];

const n0 = n => String(n);
export const PLATES = {
  voyage: { text: "トロイアからラティウムまでのアエネーアースの道を、出来事の順に。第2巻と第3巻は、第1巻でカルタゴで語られる、ディードーへの彼の物語です。", facts: () => [['stops', n0(M.STOPS.length)], ["第1巻", "嵐、そしてカルタゴへ"]] },
  stops: { text: "トロイア人が上陸する場所:トラキア、デロス島、クレタ島、ストロパデス諸島、アクティウム、ブトロトゥム、シチリア(第3巻)、カルタゴ(第1巻)、クーマエ(第6巻)、テヴェレ川(第7巻)。", facts: () => [['red', "カルタゴ"], ['blue', "トロイア"]] },
  fleet: { text: "アエネーアースの船。彼は20隻の船で出発し(1.381)、嵐のあと、リビアの岸に7隻を集める(1.170)。", facts: () => [['ships', "出発時は20隻、嵐のあとは7隻"]] },
  proem: { text: "アエネーイス 1.1-11:1行につき1本の棒で、その行と同じ長さ。1-7行が主題、8行が呼びかけ、11行が問い。", facts: () => [['lines', '11'], ["最初の語", "arma virumque cano"]] },
  poet: { text: "詩人は一人称で語ります。“cano”、私は歌う。アエネーイスの語り手が「私」と言うことはまれで、言うときには意味があります。", facts: () => [['verb', "cano、一人称単数現在"]] },
  muse: { text: 'The Muse: the goddess of poetry whom an epic poet invokes. Vergil asks her for causes.', facts: () => [['line', "8:Musa, mihi causas memora"]] },
  hexameter: { text: "各ブロックは1音節。長いブロックは短いブロックの2倍の幅なので、ダクテュルス(¯ ˘ ˘)とスポンデウス(¯ ¯)は同じ幅を占めます。", facts: () => M.ROWS.map(r => [r.k, M.PATTERN[r.k] + ' + ¯ ×']) },
  elision: { text: "エリジオンされた音節:語末の母音、または母音+mが、次の語の最初の母音に飲み込まれる。数えられません。", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].elided.map(e => e.t).join(', ') || 'none']) },
  caesura: { text: "句切れ:脚の途中での語末で、ここでは第3脚。長音節のあとは強、短音節のあとは弱。", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].caesura ? `第${M.SCAN[r.k].caesura.foot}脚、${M.SCAN[r.k].caesura.kind}` : 'none']) },
  beat: { text: "読み手の拍:音節ごとに1つの印、時間に合わせて読み、長は短の2倍かける。", facts: () => [] },
  line14: { text: "1.4行を、ウェルギリウスの順に語のタイルとして。どの語が一致するかは、位置ではなく語尾が示します。", facts: () => [['translation', M.ORDER_EN]] },
  pairA: { text: "saevae … Iunonis:単数属格の女性形。「猛々しいユーノーの」。", facts: () => [['order', "A B A B(シュンキュシス)"]] },
  pairB: { text: "memorem … iram:単数対格の女性形、obの目的語。「忘れぬ怒り」。", facts: () => [['order', "A B A B(シュンキュシス)"]] },
  sea: { text: "“Eripiunt subito nubes caelumque diemque”:雲が空と昼の光を奪い取る(1.88)。", facts: () => [] },
  ship: { text: "船:櫂が折れ、船首が向きを変え、波に横腹を差し出す(1.104-105)。", facts: () => [['verbs', "franguntur, avertit, dat"]] },
  wave: { text: "praeruptus aquae mons:切り立った水の山。105行は1音節の語monsで終わる。", facts: () => [['1.105', M.PATTERN['1.105'] + ' + ¯ ×']] },
  winds: { text: "アイオロスが解き放つ風:エウルス(東)、ノトス(南)、アフリクス(南西)が一緒に飛び出し(1.85-86)、アクイロー(北)が帆を打つ(1.102)。", facts: () => [] },
  diana: { text: "ディアーナ:矢筒を持つ、狩りの処女神(pharetram … fert umero)。", facts: () => [['frame', 'qualis']] },
  nymphs: { text: "“mille secutae … oreades”:千の山のニンフが後ろに群がる。", facts: () => [] },
  dido: { text: "カルタゴの女王ディードーが、民のなかをユーノーの神殿へ歩く。", facts: () => [['frame', "talis erat Dido"]] },
  tyrians: { text: "“magna iuvenum stipante caterva”:ニンフがディアーナを囲むように、ディードーを囲む若者たちの群れ。", facts: () => [] },
  simile: { text: "直喩の枠:qualis(〜のように)… talis(そのように)。間はすべてディアーナで、そのあとがディードー。", facts: () => [['lines', '498-504']] },
  horse: { text: "木馬。うつろで、中にギリシア人が隠れている(青、脇腹を通して見える)。", facts: () => [['2.45', "aut hoc inclusi ligno occultantur Achivi"]] },
  arx: { text: "ラオコーンが駆け下りる、トロイアの城塞。", facts: () => [] },
  laocoon: { text: "ネプトゥーヌスの神官ラオコーン:馬に反対する、ただ一人のトロイア人。", facts: () => [['2.49', "timeo Danaos et dona ferentis"]] },
  spear: { text: "ラオコーンの槍が馬の脇腹を打ち、うつろな腹が響く(2.50-53)。", facts: () => [['2.52', "stetit illa tremens"]] },
  walls: { text: "トロイアの城壁。トロイア人は、馬を引き入れるために、自分たちで切り開く(2.234)。", facts: () => [] },
  horse2: { text: "“scandit fatalis machina muros feta armis”:運命の仕掛けは、武器をはらんで城壁を登る(2.237-238)。", facts: () => [] },
  halts: { text: "門の敷居で馬は4度止まり、4度、中の武器が鳴った(2.242-243)。トロイア人は押し進める。", facts: () => [['halts', n0(M.HALTS)]] },
  children: { text: "“pueri circum innuptaeque puellae sacra canunt funemque manu contingere gaudent”(2.238-239)。", facts: () => [] },
};
