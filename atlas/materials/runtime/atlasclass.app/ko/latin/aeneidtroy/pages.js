// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Atlas를 위해 쓴 번역.";
// numbered lines of Latin, then the source; en: an Atlas translation under them
const poem = (ls, s, en) => `<ol class="passage" start="${ls[0].n}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${ls.map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(s)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const L = (b, a, z) => M.T && Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `베르길리우스, <i>아이네이스</i> ${b}.${a}–${z} (The Latin Library). ${AT}`;
// a scansion written out: syllables in their feet, long ¯ and short ˘, elisions struck
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => `${r.syl[i].t}`).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const p4 = M.PATTERN['1.1'];

export const PAGES = [
  {
    kicker: "4장", title: "아이네이스: 1권과 2권", sub: "서사시의 시작: 무기, 폭풍, 여왕, 그리고 목마",
    body: `
      <p class="lede">Vergil’s <i>Aeneid</i> is the story of how a defeated Trojan prince, Aeneas, carried his family, his people and his gods from burning Troy to Italy, where his descendants would found Rome.</p>
      <p>Vergil (70–19 BCE) wrote it in the last decade of his life, under the emperor Augustus, who claimed descent from Aeneas through Aeneas’s son Iulus. The poem is a foundation legend with a political point: the Romans were fated to rule, and Augustus was the fate fulfilled. Vergil left it unfinished at his death; it has twelve books, about ten thousand lines of dactylic hexameter.</p>
      <p>The figure follows the voyage. Book 1 opens near the end of it, <i>in medias res</i>: the Trojans have sailed from Sicily for Italy when Juno sends a storm that throws them onto the coast of Africa, by Carthage. There Aeneas tells Queen Dido the story so far: the fall of Troy (Book 2) and seven years of wandering (Book 3). The red line is that story laid out in order, from Troy round Greece and Sicily to Carthage, then on to Cumae and the Tiber.</p>
      <p>This chapter reads the required lines from Books 1 and 2 (CED Unit 4): the opening (1.1–33), the storm (1.88–107), Queen Dido (1.496–508), and Laocoön and the horse (2.40–56, 201–249). With them come the tools for reading verse: <b>dactylic hexameter</b>, <b>elision</b>, the <b>caesura</b>, and Vergil’s word order. Unit 4 also has three Teacher’s Choice poetry readings; the last chapter of this book reads poetry at sight.</p>
      <p>On the AP exam, Vergil is half the syllabus: a short set and a long set of multiple-choice questions on required lines, and Free-Response Questions 1–3 may use him (one or more of them always will, since no exam uses only one author for those three).</p>`,
    cam: { target: geoAt(18.3, 38.8, 0), az: 0, el: 64, dist: 34 }, lit: 'voyage', look: {}, scene: 'voyage',
    fig: "항해, 트로이에서 라티움까지",
  },
  {
    kicker: '4.4', title: "서시: “무기와 그 사람”", sub: "아이네이스 1.1–11: 주제, 기원, 물음",
    body: `
      <p class="lede">An epic opens with a <b>proem</b>: the poet names his subject and calls on a Muse to tell it. Vergil’s first two words are his subject: ${la("arma virumque")}, “arms and the man.”</p>
      ${poem(M.PROEM, VG(1, 1, 11), "나는 무기와 그 사람을 노래한다. 그는 운명에 쫓겨 처음으로 트로이의 해안에서 이탈리아와 라비니움의 해안으로 왔으며, 사나운 유노의 잊지 않는 분노 때문에 신들의 힘에 땅과 바다에서 몹시 시달렸고, 전쟁에서도 많은 고통을 겪었다. 마침내 도시를 세우고 자신의 신들을 라티움으로 들여오기까지, 그에게서 라틴 종족과 알바의 아버지들과 높은 로마의 성벽이 나왔다. 무사여, 내게 그 까닭을 기억하게 해 주오. 어떤 신성이 상처를 입었기에, 또는 무엇을 슬퍼하여 신들의 여왕은 경건함으로 뛰어난 한 사람을 그토록 많은 불행을 겪게 하고, 그토록 많은 고난에 맞서게 했는가? 하늘의 마음에도 그토록 큰 분노가 있는가?")}
      <p>Read it as three movements, lit in turn on the leaf:</p>
      <ul>
        <li><b>The subject</b> (lines 1–7, red): ${la('arma')} looks to the war poetry of Homer’s <i>Iliad</i>, ${la('virum')} to the wandering man of the <i>Odyssey</i>. One relative clause, ${la("qui primus …")}, runs on for seven lines and ends on ${la("altae moenia Romae")}, “the walls of lofty Rome”: the whole poem’s goal is its last word.</li>
        <li><b>The invocation</b> (line 8, blue): ${la("Musa, mihi causas memora")}. Vergil asks the Muse not for the story but for its <i>causes</i>.</li>
        <li><b>The question</b> (line 11, red): ${la("Tantaene animis caelestibus irae?")} The proem ends on a question about the gods that the poem never fully answers.</li>
      </ul>
      <p>Two words to watch from the start. ${la("fato profugus")}: Aeneas is “an exile <i>by fate</i>,” driven by a plan bigger than he is. ${la("insignem pietate virum")}: a man “outstanding in <i>pietas</i>,” the Roman duty to gods, country and family. Juno’s anger against a dutiful man is the problem the poem sets.</p>
      <p><i>On the exam:</i> a question may ask what ${la('cano')} or ${la("Musa")} signals (the conventions of epic), or what ${la('fato')} contributes (Aeneas’s journey is fated, not chosen).</p>`,
    cam: { target: [ST.proem, 3.4, 0], az: 0, el: 6, dist: 42 }, lit: 'proem', look: {}, scene: 'proem',
    fig: "서시, 1.1–11",
  },
  {
    kicker: '4.4', title: "장단단격 육보격", sub: "장음절과 단음절, 한 행에 여섯 걸음",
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
    fig: "장음과 단음 블록으로 나타낸 1.1행",
  },
  {
    kicker: '4.4', title: "모음 생략과 행 중간 휴지", sub: "행이 삼키는 것, 그리고 숨 쉬는 곳",
    body: `
      <p class="lede">Two more features let you scan any line: <b>elision</b>, where a syllable disappears, and the <b>caesura</b>, a pause where a word ends inside a foot.</p>
      <p><b>Elision</b>: when a word ends in a vowel, a diphthong or a vowel + m, and the next word begins with a vowel or h, the first word’s last syllable is swallowed and not counted. Line 3 has two in a row (second row, the ghost blocks above the line):</p>
      ${poem(M.T && [{ n: 3, text: M.T['1.3'] }], VG(1, 3, 3).replace('3–3', '3'), "땅에서도 바다에서도 몹시 시달리고")}
      ${scanned('1.3')}
      <p>${la("multum ille et")} is read ${la("mult’ ill’ et")}: the -um of ${la('multum')} and the -e of ${la('ille')} vanish, and what is left of each word (${la('mult-')}, ${la('ill-')}) is long by position. Scanning skips the elided syllable entirely: always mark elisions first, then count.</p>
      <p>The <b>caesura</b> is a word end inside a foot, usually the third (the red post in each row). After a long syllable it is <b>strong</b>, after the first short of a dactyl <b>weak</b>. In line 1 it falls after ${la('cano')}: “Arma virumque cano, ‖ Troiae qui primus ab oris.” A caesura often marks a pause in sense, so the two halves of the line can be weighed against each other. Line 33, which closes the opening, pivots the same way:</p>
      ${poem([{ n: 33, text: M.T['1.33'] }], VG(1, 33, 33).replace('33–33', '33'), "로마 종족을 세우는 일은 이토록 큰 짐이었다!")}
      ${scanned('1.33')}
      <p>Three spondees in four feet make the line heavy and slow, the sound of ${la("tantae molis")}, “so great a burden.” Meter can mirror meaning: spondees for weight, effort or solemnity; dactyls for speed. Say what the rhythm does, not only what it is.</p>`,
    cam: { target: [ST.meter - 0.4, 2.2, 0], az: -8, el: 14, dist: 42 }, lit: 'elision', look: {}, scene: 'meter',
    fig: "1.3과 1.33의 모음 생략과 행 중간 휴지",
  },
  {
    kicker: '4.4', title: "어순: 베르길리우스의 한 행 읽기", sub: "낱말을 잇는 것은 위치가 아니라 어미",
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
    fig: "1.4행: 엇갈린 두 짝",
  },
  {
    kicker: '4.4', title: "유노의 분노와 카르타고", sub: "아이네이스 1.12–33: 무사에게 청한 까닭",
    body: `
      <p class="lede">The Muse answers at once. There was an ancient city, Carthage, that Juno loved above all lands, and she had heard that a race of Trojan blood would one day overthrow it.</p>
      ${poem(L(1, 12, 22), VG(1, 12, 22), "옛 도시가 있었다(튀로스의 이주민들이 차지했다). 멀리 이탈리아와 티베리스강 어귀를 마주 보는 카르타고, 재물이 풍부하고 전쟁에 대한 열의가 가장 사나웠으며, 유노는 모든 땅 중 이곳만을 아꼈다고 전해지고, 사모스는 두 번째로 쳤다. 이곳에 그녀의 무기가, 이곳에 그녀의 전차가 있었다. 그때에도 여신은 운명이 허락한다면 이곳이 여러 나라의 지배자가 되기를 바라고 키웠다. 그러나 그녀는 트로이 혈통에서 후손이 나와 언젠가 튀로스의 성채를 뒤엎으리라는 것을, 거기서 넓게 다스리고 전쟁에 자부심 높은 한 백성이 리비아의 멸망을 위해 오리라는 것을 들었다. 운명의 여신들이 그렇게 실을 잣고 있었던 것이다.")}
      <p>On the map, Carthage (red) faces Italy across the sea: ${la("Italiam contra")}. To a Roman reader the prophecy had already come true. Rome fought Carthage in the three Punic Wars (264–146 BCE) and destroyed it in 146 BCE. Vergil’s Juno is fighting history itself.</p>
      <p>Lines 23–28 give her older grudges: the Trojan War she fought for the Greeks, the <b>judgment of Paris</b> (he gave the prize for beauty to Venus, not to her: ${la("iudicium Paridis spretaeque iniuria formae")}, “the judgment of Paris and the insult to her scorned beauty”), and Ganymede, the Trojan boy taken to be Jupiter’s cupbearer. So she keeps the Trojans ${la("iactatos aequore toto")}, “tossed over the whole sea,” far from Latium, and the opening closes on line 33: ${la("Tantae molis erat Romanam condere gentem")}.</p>
      <p>Notice the structure: the proem asked a question (${la("Tantaene animis caelestibus irae?")}); these lines answer it with causes, and line 33 sums up the cost. The gods drive the plot.</p>`,
    cam: { target: geoAt(12.5, 38.5, 0), az: 0, el: 60, dist: 20 }, lit: 'stops', look: {}, scene: 'voyage',
    fig: "이탈리아를 마주 보는 카르타고",
  },
  {
    kicker: '4.5', title: "폭풍", sub: "아이네이스 1.88–107: 트로이에서 죽었더라면 하고 바라는 아이네아스",
    body: `
      <p class="lede">유노는 바람의 왕 아이올로스를 매수해 함대를 부수게 합니다. 베르길리우스는 폭풍을 낱말의 소리와 순서 속에서 일어나게 합니다.</p>
      ${poem(L(1, 88, 101), VG(1, 88, 101), "갑자기 구름이 하늘과 대낮의 빛을 트로이인들의 눈에서 앗아 가고, 검은 밤이 바다에 드리운다. 하늘의 극점이 천둥 치고, 높은 대기는 잦은 불로 번쩍이며, 모든 것이 사람들에게 눈앞의 죽음을 위협한다. 곧 아이네아스의 사지가 한기로 풀리고, 그는 신음하며 두 손바닥을 별들을 향해 뻗어 이런 말을 한다. “오, 세 번 네 번 복되도다, 아버지들의 눈앞에서 트로이의 높은 성벽 아래에서 죽을 운명이었던 이들이여! 오, 튀데우스의 아들 디오메데스, 다나이인 종족 가운데 가장 용감한 자여! 나는 일리온의 들판에서 쓰러져 그대의 오른손에 이 목숨을 쏟지 못했단 말인가? 거기에는 사나운 헥토르가 아킬레우스의 무기에 쓰러져 누워 있고, 거대한 사르페돈이 누워 있으며, 시모이스강이 그토록 많은 사람들의 방패와 투구와 용감한 시신들을 물결 아래로 낚아채 굴려 가는 곳인데.”")}
      <p>영웅이 처음 모습을 드러내는 장면은 영웅답지 않습니다. ${la("solvuntur frigore membra")}: 그의 사지는 차가운 공포로 풀립니다. 그의 첫마디는 트로이에서 죽었더라면 하는 바람, ${la("O terque quaterque beati")}, “오, 세 번 네 번 복되도다”입니다(호메로스의 <i>오디세이아</i> 5권에서 폭풍 속의 오디세우스를 떠올리게 합니다). ${la('pietas')}의 사람은 절망에 빠진 사람이기도 하며, 베르길리우스는 둘 다 보게 해 줍니다.</p>
      ${poem(L(1, 102, 107), VG(1, 102, 107), "그가 이런 말을 쏟아 내자 북쪽에서 울부짖는 돌풍이 돛을 정면으로 치고 파도를 별까지 들어 올린다. 노가 부러지고, 이어 뱃머리가 돌아 옆구리를 파도에 내주며, 가파른 물의 산이 한꺼번에 뒤따른다. 어떤 이들은 파도 마루에 매달리고, 다른 이들에게는 입 벌린 바다가 물결 사이로 땅을 드러낸다. 물결은 모래와 함께 날뛴다.")}
      <p>그림에서 바람(파랑)은 네 방향에서 불어오고, 배는 흔들리며, 파도(빨강)가 솟아오릅니다. 105행은 한 음절 낱말 ${la('mons')}로 끝나는데, 육보격에서는 드문 일이어서 행이 그 위로 무너져 내립니다. 운율 나눔:</p>
      ${scanned('1.105')}
      <p>CED가 이름 붙인 기법을 찾아보세요. <b>두운</b>(${la('procella')}, ${la('prora')}, ${la('praeruptus')}의 p), <b>과장법</b>(${la("fluctus ad sidera tollit")}: “파도를 별까지 들어 올린다”), 그리고 독자를 갑판 위에 세우는 생생한 현재 시제(${la("franguntur, avertit, dat, insequitur")}).</p>
    `,
    cam: { target: [ST.storm, 1.6, 0], az: 14, el: 18, dist: 48 }, lit: 'wave', look: {}, scene: 'storm',
    fig: "폭풍, 1.102–105",
  },
  {
    kicker: '4.5', title: "디도 여왕: 디아나 직유", sub: "아이네이스 1.496–508",
    body: `
      <p class="lede">Shipwrecked at Carthage, Aeneas sees the queen for the first time, through a <b>simile</b>: Dido walks among her people as the goddess Diana leads her dancers.</p>
      ${poem(M.DIDO, VG(1, 496, 508), "여왕 디도는 가장 아름다운 모습으로, 젊은이들의 큰 무리가 둘러싼 채 신전으로 걸어갔다. 에우로타스강 둑이나 킨투스산의 능선을 따라 디아나가 춤을 이끌 때, 천 명의 산 요정들이 이쪽저쪽에서 그녀를 뒤따라 모여들고, 그녀는 어깨에 화살통을 메고 걸으며 모든 여신들 위로 우뚝 솟아 있으니, 라토나의 말없는 마음에 기쁨이 스친다. 디도는 그러했고, 그렇게 기쁘게 그들 한가운데를 지나며 일과 앞날의 나라를 서둘렀다. 이윽고 여신의 문 앞, 신전의 둥근 지붕 아래, 무기에 둘러싸여 높은 옥좌에 기대어 그녀는 앉았다. 그녀는 사람들에게 법과 규칙을 주고, 일의 노동을 공정하게 나누거나 제비로 정하고 있었다.")}
      <p>The simile is framed by ${la("qualis … talis")}, “as … so” (the arch in the figure). Everything between them is about Diana: the dance, the thousand nymphs, the quiver, her mother Latona’s silent joy. Then ${la("talis erat Dido")} turns it onto the queen.</p>
      <p>What carries over: Diana is a virgin goddess of the hunt, tall, admired, at the center of a crowd. Dido is a widow who has sworn loyalty to her dead husband, a leader whom her people follow. The simile praises her poise and authority, and it is unsettling too: Diana is the goddess who refused love. Readers of Book 4 know what Venus is about to do to this queen.</p>
      <p>Lines 507–508 show her at work: ${la("iura dabat legesque viris")}, she gives laws and divides the labor fairly. Dido is a founder, building a city as Aeneas must; the poem sets the two side by side.</p>
      <p><i>On the exam:</i> “The simile in lines 498–502 compares …” (Dido to Diana) and “What does the comparison suggest about Dido?” (her beauty, dignity and command). Find the frame words: ${la('qualis')}/${la('talis')}, ${la('velut')}, ${la('ut')}, ${la('sic')}.</p>`,
    cam: { target: [ST.simile, 1.5, 0], az: 0, el: 22, dist: 36 }, lit: 'simile', look: {}, scene: 'simile',
    fig: "qualis Diana … talis Dido",
  },
  {
    kicker: '4.6', title: "라오콘: “나는 그리스인들이 두렵다”", sub: "아이네이스 2.40–56",
    body: `
      <p class="lede">2권은 트로이의 마지막 밤에 대한 아이네아스 자신의 이야기로, 디도에게 들려주는 것입니다. 그리스인들은 거대한 목마를 남겨 두고 떠났습니다. 사제 라오콘이 백성이 그것을 들이는 것을 막으려고 성채에서 달려 내려옵니다.</p>
      ${poem(M.LAOC, VG(2, 40, 56), "맨 먼저 거기서, 큰 무리를 거느리고, 라오콘이 성채 꼭대기에서 타오르듯 달려 내려와 멀리서 외친다. “오, 가련한 시민들이여, 이 얼마나 큰 광기인가? 적이 떠나갔다고 믿는가? 아니면 다나이인들의 선물에 속임수가 없다고 생각하는가? 울릭세스가 그런 사람으로 알려져 있는가? 이 나무 속에 아카이아인들이 숨어 갇혀 있거나, 이 기계가 우리 성벽을 겨냥해 지어져 우리 집을 들여다보고 위에서 도시로 내려오려는 것이거나, 어떤 속임수가 숨어 있다. 이 말을 믿지 마시오, 트로이인들이여. 그것이 무엇이든, 나는 선물을 가져와도 다나이인들이 두렵소.” 이렇게 말하고, 그는 힘껏 거대한 창을 그 옆구리와 이음매로 굽은 짐승의 배에 던졌다. 창은 떨며 서 있었고, 배가 맞자 빈 동굴들이 울리며 신음했다. 그리고 신들의 운명이, 우리의 마음이 비뚤어지지 않았더라면, 그는 우리를 부추겨 쇠로 아르고스인들의 은신처를 더럽히게 했을 것이고, 트로이는 지금도 서 있을 것이며, 프리아모스의 높은 성채여, 그대도 남아 있을 것이다.")}
      <p>라오콘의 연설은 다급한 물음의 연속과 가능성의 <b>삼중 나열(tricolon)</b> ${la("aut … aut … aut")}(45–48행)으로 이어지고, 모두가 기억하는 행으로 끝납니다. ${la("timeo Danaos et dona ferentis")}, “나는 선물을 가져와도 그리스인들이 두렵다.”(${la('ferentis')}는 복수 대격 분사로 ${la('ferentes')}와 같고, 여기서 ${la('et')}는 “~조차”를 뜻합니다.)</p>
      <p>그의 창(그림에서는 빨강)이 목마의 옆구리를 치자 목마가 떨고, 빈 배가 울립니다. ${la("insonuere cavae gemitumque dedere cavernae")}. 되풀이되는 거센 c와 울리는 ${la("-ere … -ere")}가 속 빈 나무의 소리를 만들고, 안에서는 보이지 않게(파랑) 그리스인들이 기다립니다. 진실이 <i>들리는데도</i> 무시됩니다.</p>
      <p>54–56행은 <b>반사실 조건문</b>입니다. ${la("si … fuisset, impulerat … staret … maneres")}, “우리의 마음이 비뚤어지지 않았더라면 그는 우리를 부추겼을 것이다 …, 트로이는 지금도 서 있을 것이다.” 그리고 마지막 행은 성채 자체에게 말을 겁니다. ${la("Priamique arx alta maneres")}: <b>돈호법</b>, 몇 해 뒤에 이야기하는 사람의 비탄입니다.</p>
    `,
    cam: { target: [ST.horse - 2, 2.6, 0], az: 12, el: 14, dist: 34 }, lit: 'spear', look: {}, scene: 'horse',
    fig: "목마에 꽂힌 라오콘의 창",
  },
  {
    kicker: '4.6', title: "뱀들, 그리고 성벽 안의 목마", sub: "아이네이스 2.201–249",
    body: `
      <p class="lede">Then a portent: two serpents swim from Tenedos, kill Laocoön’s two sons and Laocoön himself, and glide to the temple of Minerva. The Trojans read it as punishment for striking the sacred horse, and haul it in.</p>
      ${poem(L(2, 201, 212), VG(2, 201, 212), "넵투누스의 사제로 제비로 뽑힌 라오콘이 엄숙한 제단에서 거대한 황소를 바치고 있었다. 그런데 보라, 테네도스에서 고요한 바다를 건너(말하기도 몸서리쳐진다) 쌍둥이 뱀이 거대한 똬리를 틀고 바다에 기대어, 나란히 해안으로 향한다. 가슴은 물결 사이로 솟고 피처럼 붉은 볏은 물 위로 솟아 있으며, 나머지는 뒤에서 바다를 스치며 거대한 등을 똬리로 휘어 감는다. 바다가 거품을 일으키며 소리가 일고, 이제 그들은 들판에 닿았다. 불타는 눈은 피와 불로 가득 차 있고, 떨리는 혀로 쉭쉭거리는 입을 핥고 있다. 우리는 그 모습에 핏기를 잃고 흩어진다.")}
      <p>Vergil makes you hear them: ${la("sibila lambebant linguis vibrantibus ora")}, the hissing s and l of “licking their hissing mouths with quivering tongues.” The snakes are a portent, and the Trojans misread it, as the gods intend.</p>
      ${poem(L(2, 234, 245), VG(2, 234, 245), "우리는 성벽을 뚫고 도시의 방어를 열어젖힌다. 모두가 일을 위해 허리띠를 졸라매고, 그 발 밑에 구르는 바퀴를 놓고, 목에 삼 밧줄을 건다. 운명의 기계가 무기를 잉태한 채 성벽을 오른다. 그 둘레에서 소년들과 혼인하지 않은 소녀들이 성스러운 노래를 부르며 손으로 밧줄을 만지기를 기뻐한다. 그것은 위협하듯 미끄러져 도시 한가운데로 들어간다. 오, 조국이여, 오, 신들의 집 일리온이여, 전쟁으로 이름난 다르다노스인들의 성벽이여! 성문 바로 문턱에서 네 번 멈추었고, 네 번 그 배 속에서 무기가 소리를 냈다. 그럼에도 우리는 아랑곳없이, 광기에 눈먼 채 밀어붙여 불길한 괴물을 성스러운 성채에 앉힌다.")}
      <p>The figure follows lines 234–245: the Trojans break their own wall, children sing as they haul, and at the gate the horse halts ${M.HALTS} times, the arms clanging inside each time (red), ${la("quater ipso in limine portae substitit atque utero sonitum quater arma dedere")}. Four warnings, and ${la("instamus tamen immemores caecique furore")}: “we press on nonetheless, heedless and blind with madness.”</p>
      <p><b>Dramatic irony</b> drives the whole scene: the reader, and the narrator, know what is in the horse. Note how Vergil keeps calling it a ${la('machina')} and a ${la('monstrum')}, and how the children’s joy (${la('gaudent')}) sits beside ${la('fatalis')}. Then Cassandra, fated never to be believed, prophesies in vain (2.246–247), and the Trojans spend their last day decking the temples with festive garlands.</p>
      <p><i>On the exam:</i> a long set on these lines may ask about the sound effects (${la('sibila')}), the portent and how the Trojans read it, the apostrophe ${la("o patria")}, or the meaning of ${la("fatalis machina")}. For the short essay, the Trojans’ blindness is a strong claim: support it with ${la("immemores caecique furore")} and the four ignored halts.</p>`,
    cam: { target: [ST.walls, 2.4, 0], az: 26, el: 20, dist: 42 }, lit: 'halts', look: {}, scene: 'walls',
    fig: "성문에서 네 번 멈춤",
  },
];

const n0 = n => String(n);
export const PLATES = {
  voyage: { text: "트로이에서 라티움까지 아이네아스의 경로를 사건 순서대로: 2–3권은 카르타고에서 디도에게 들려주는 그의 이야기이며, 1권에서 이야기됩니다.", facts: () => [['stops', n0(M.STOPS.length)], ["1권", "폭풍, 그리고 카르타고로"]] },
  stops: { text: "트로이인들이 상륙하는 곳: 트라키아, 델로스, 크레타, 스트로파데스 제도, 악티움, 부트로툼, 시칠리아(3권), 카르타고(1권), 쿠마이(6권), 티베리스강(7권).", facts: () => [['red', "카르타고"], ['blue', "트로이"]] },
  fleet: { text: "아이네아스의 배. 그는 배 20척으로 출발했고(1.381), 폭풍 뒤 리비아 해안에 7척을 모읍니다(1.170).", facts: () => [['ships', "처음에 20척, 폭풍 뒤 함께 7척"]] },
  proem: { text: "아이네이스 1.1-11: 한 행에 막대 하나, 행의 길이만큼. 1-7행은 주제, 8행은 기원, 11행은 물음.", facts: () => [['lines', '11'], ["첫 낱말", "arma virumque cano"]] },
  poet: { text: "시인은 1인칭으로 말합니다. “cano”, 나는 노래한다. 아이네이스의 화자는 “나”라고 거의 말하지 않으며, 말할 때는 의미가 있습니다.", facts: () => [['verb', "cano, 1인칭 단수 현재"]] },
  muse: { text: 'The Muse: the goddess of poetry whom an epic poet invokes. Vergil asks her for causes.', facts: () => [['line', "8: Musa, mihi causas memora"]] },
  hexameter: { text: "각 블록은 음절 하나이고, 장음 블록은 단음 블록의 두 배 너비이므로 장단단격(¯ ˘ ˘)과 장장격(¯ ¯)은 같은 공간을 차지합니다.", facts: () => M.ROWS.map(r => [r.k, M.PATTERN[r.k] + ' + ¯ ×']) },
  elision: { text: "모음 생략된 음절: 끝의 모음이나 모음 + m이 다음 낱말의 첫 모음에 삼켜진 것. 세지 않습니다.", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].elided.map(e => e.t).join(', ') || 'none']) },
  caesura: { text: "행 중간 휴지: 음보 안에서 낱말이 끝나는 곳, 여기서는 셋째 음보. 장음절 뒤면 강, 단음절 뒤면 약.", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].caesura ? `${M.SCAN[r.k].caesura.foot}음보, ${M.SCAN[r.k].caesura.kind}` : 'none']) },
  beat: { text: "독자의 박자: 음절마다 표지 하나, 시간에 맞춰 읽으며 장음은 단음의 두 배.", facts: () => [] },
  line14: { text: "베르길리우스의 순서대로 나열한 1.4행의 단어 타일. 어떤 낱말이 일치하는지는 위치가 아니라 어미가 알려 줍니다.", facts: () => [['translation', M.ORDER_EN]] },
  pairA: { text: "saevae … Iunonis: 여성 단수 속격. “사나운 유노의.”", facts: () => [['order', "A B A B (synchysis)"]] },
  pairB: { text: "memorem … iram: 여성 단수 대격, ob의 목적어. “잊지 않는 분노.”", facts: () => [['order', "A B A B (synchysis)"]] },
  sea: { text: "“Eripiunt subito nubes caelumque diemque”: 구름이 하늘과 대낮의 빛을 앗아 간다(1.88).", facts: () => [] },
  ship: { text: "배: 노가 부러지고, 뱃머리가 돌아 옆구리를 파도에 내줍니다(1.104-105).", facts: () => [['verbs', "franguntur, avertit, dat"]] },
  wave: { text: "praeruptus aquae mons: 가파른 물의 산. 105행은 한 음절 낱말 mons로 끝납니다.", facts: () => [['1.105', M.PATTERN['1.105'] + ' + ¯ ×']] },
  winds: { text: "아이올로스가 풀어 놓은 바람: 에우로스(동), 노토스(남), 아프리쿠스(남서)가 한꺼번에 쏟아져 나옵니다(1.85-86). 아퀼로(북)는 돛을 칩니다(1.102).", facts: () => [] },
  diana: { text: "디아나: 화살통을 멘 사냥의 처녀 여신(pharetram … fert umero).", facts: () => [['frame', 'qualis']] },
  nymphs: { text: "“mille secutae … oreades”: 천 명의 산 요정이 그녀 뒤에 몰려듭니다.", facts: () => [] },
  dido: { text: "카르타고의 여왕 디도, 백성들 사이에서 유노 신전으로 걸어갑니다.", facts: () => [['frame', "talis erat Dido"]] },
  tyrians: { text: "“magna iuvenum stipante caterva”: 요정들이 디아나를 둘러싸듯 디도를 둘러싼 젊은이들의 무리.", facts: () => [] },
  simile: { text: "직유의 틀: qualis(~처럼) … talis(그렇게). 그 사이는 모두 디아나이고, 그 뒤가 디도입니다.", facts: () => [['lines', '498-504']] },
  horse: { text: "속이 빈 목마, 안에 그리스인들이 숨어 있습니다(파랑, 옆구리로 비쳐 보임).", facts: () => [['2.45', "aut hoc inclusi ligno occultantur Achivi"]] },
  arx: { text: "라오콘이 달려 내려오는 트로이의 성채.", facts: () => [] },
  laocoon: { text: "넵투누스의 사제 라오콘: 목마에 반대하는 유일한 트로이인.", facts: () => [['2.49', "timeo Danaos et dona ferentis"]] },
  spear: { text: "라오콘의 창이 목마의 옆구리를 치고, 빈 배가 울립니다(2.50-53).", facts: () => [['2.52', "stetit illa tremens"]] },
  walls: { text: "트로이의 성벽, 목마를 들이려고 트로이인들이 스스로 뚫은 곳(2.234).", facts: () => [] },
  horse2: { text: "“scandit fatalis machina muros feta armis”: 운명의 기계가 무기를 잉태한 채 성벽을 오른다(2.237-238).", facts: () => [] },
  halts: { text: "문턱에서 목마는 네 번 멈췄고, 네 번 안에서 무기가 울렸습니다(2.242-243). 트로이인들은 밀어붙입니다.", facts: () => [['halts', n0(M.HALTS)]] },
  children: { text: "“pueri circum innuptaeque puellae sacra canunt funemque manu contingere gaudent” (2.238-239).", facts: () => [] },
};
