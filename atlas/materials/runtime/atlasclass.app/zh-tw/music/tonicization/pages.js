// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Chords and spellings come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T, rn, spell } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const kn = k => T.keyName(k);
// a four-voice score: soprano and alto on the treble staff, tenor and bass on the bass staff, numerals under
const satb = (chords, nums, { key, d = 'h', label, bpm = 66, marks = [] } = {}) => score({
  key, play: true, bpm, label, under: nums,
  staves: [{ clef: 'treble', voices: [0, 1].map(v => ({ notes: chords.map((c, i) => c[v] + d + (marks[i]?.[v] ?? '')).join(' '), stem: v ? 'down' : 'up' })) },
    { clef: 'bass', voices: [2, 3].map(v => ({ notes: chords.map((c, i) => c[v] + d + (marks[i]?.[v] ?? '')).join(' '), stem: v === 2 ? 'up' : 'down' })) }],
});
// chords in one staff, one per half note: pairs of applied chord and target
const pairs = (k, nums, { clef = 'treble', label, oct = 4 } = {}) => score({
  clef, key: k, play: true, bpm: 72, label, under: nums,
  notes: nums.map(n => M.tok(T.roman(k, n).notes.map(x => T.note({ ...T.parse(x), oct: T.parse(x).oct - T.parse(T.roman(k, n).notes[0]).oct + oct })), 'h')).join(' '),
});

const { G_PHRASE } = M;
const G_PLAIN = G_PHRASE.satb.map(c => c.map(n => (n === 'C#5' ? 'C5' : n)));
const LAD = M.LADDER;

export const PAGES = [
  {
    kicker: "第 7 章", title: "副功能", sub: "副屬和弦與導音和弦，以及如何寫作它們",
    body: `
      <p class="lede">主和弦以外的和弦，可以在片刻之間被聽成主和弦。做法是把它自己的屬和弦放在它前面，這個屬和弦是從該和弦的調借來的。</p>
      <p>圖形播放 C 大調的一個樂句。它的第三個和弦 D–F♯–A–C 不在調內：F♯ 是半音階音。它是 G 的屬七和弦，所以它拉向 G，就像 V7 拉向 I 一樣，在那一刻 G 聽起來像家。然後樂句回到 C。</p>
      ${satb(M.OPEN.satb, M.OPEN.nums, { label: "C 大調：I、IV、V 六五 of V、V、I，四個聲部，低音上行 F、升 F、G" })}
      <p>這就是<b>暫時主音化</b>，而造成它的和弦具有<b>副功能</b>：<b>副屬和弦</b>（又稱應用屬和弦，V/x 或 V7/x）或<b>副導音和弦</b>（vii°/x、vii°7/x 或 viiø7/x）。斜線後的羅馬數字指出被主音化的和弦：V<sup>6</sup><sub>5</sub>/V 念作「V 的 V 六五」。</p>
      <p>本章涵蓋：在任何調中拼出副和弦、在音樂中聽出並找出它們、區分暫時主音化與轉調，以及用四個聲部寫作它們。</p>`,
    cam: { target: [ST.open + 0.2, -0.9, 0.6], az: -3, el: 10, dist: 50 }, lit: 'applied', look: { lt: 0 }, scene: 'open',
    fig: "副屬和弦及其目標",
  },
  {
    kicker: '7.1', title: "暫時主音化", sub: "暫時的主音，由變化的音級造成",
    body: `
      <p class="lede">開始並結束一部作品的調，是它的<b>主音</b>（主要）調。其他和弦可以被做成聽起來像暫時的主音：這個過程就是<b>暫時主音化</b>。</p>
      <p>要在 C 大調中讓 G 聽起來像主音，音樂需要 G 的導音 F♯ 來取代 F。這個變化的音級（${deg(4)} 升高為 ♯${deg(4)}）在樂譜中以變音記號標示，也是你最先看到、聽到的。在圖形中，F 滑到 F♯，而 G 作為暫時的主音上升。</p>
      <p>暫時主音化是<b>局部而短暫的</b>：它只持續一兩個和弦，新調中沒有明確的終止，主要調也沒有改變。音樂仍在 C 大調中，分析仍然留在 C，斜線數字標示借來的和弦。</p>
      <p>比較 ${kn('G')} 中的兩個樂句。第一個是順階的：I、IV、ii、V。在第二個中，有一個音改變了，C 變成 C♯，ii 變成 V/V：在 V 上的半終止此時聽起來就像抵達了一個小小的主音。</p>
      ${listen(M.prog(G_PLAIN), { bpm: 66, text: "順階：I IV ii V" })}
      ${satb(G_PHRASE.satb, G_PHRASE.nums, { key: 'G', label: "G 大調：I、IV、V of V、V，四個聲部，女高音上行 B、C、升 C、D" })}`,
    cam: { target: [ST.tonic + 0.2, 0.9, 0], az: -4, el: 22, dist: 26 }, lit: 'tmp', look: { lt: 0 }, scene: 'tonic',
    fig: "F 變成 F♯；G 成為主音",
  },
  {
    kicker: '7.1', title: "副屬和弦", sub: "V/x 與 V7/x：大三和弦或小三和弦的屬和弦",
    body: `
      <p class="lede">讓一個和弦被主音化最常見的方法，是在它前面放它自己的屬和弦：<b>副</b>（或<b>應用</b>）<b>屬和弦</b>。V/V（「V 的 V」）是屬和弦的屬和弦。</p>
      <p>在 C 大調中，V 是 G–B–D。它自己的屬和弦是 D–F♯–A（V/V），加上七音則是 D–F♯–A–C（V7/V）。它解決到 V，正如 V 解決到 I，利用屬到主進行的力量來確立新的暫時主音。</p>
      <p>V 是最常被主音化的和弦，但<b>任何大三和弦或小三和弦</b>都可以：V/ii 解決到 ii，V/IV 到 IV，V/vi 到 vi。減三和弦不能成為主音，哪怕只是片刻，所以大調的 vii°（與小調的 ii°）從不被主音化。圖形走過 C 大調中的五個目標，每個目標上方都帶著它的 V7。</p>
      ${tbl(['target', 'V/x', 'V7/x'], LAD.map(l => [`${rn(l.t)} (${spell(M.KEY, l.t)})`, `${rn('V/' + l.t)}: ${spell(M.KEY, 'V/' + l.t)}`, `${rn('V7/' + l.t)}: ${spell(M.KEY, 'V7/' + l.t)}`]))}
      ${pairs(M.KEY, LAD.flatMap(l => [`V7/${l.t}`, l.t]), { label: "C 大調：每個副屬七和弦後面接它的目標，ii、iii、IV、V、vi" })}
      <p>大調中的 V/IV 就是主三和弦本身；只有七音（C 調中的 B♭）使它聽起來像是副屬和弦。副屬和弦幾乎總是需要變音記號，它們以三和弦或屬七和弦的形式出現，可用任何適合上下文的轉位：V<sup>6</sup>/V、V<sup>6</sup><sub>5</sub>/V、V<sup>4</sup><sub>2</sub>/IV。</p>`,
    cam: { target: [ST.ladder, -0.2, 0], az: 0, el: 6, dist: 66 }, lit: 'diatonic', look: { lt: 0 }, scene: 'ladder',
    fig: "每個目標與它的屬和弦",
  },
  {
    kicker: '7.1', title: "拼出副屬和弦", sub: "上行五度，大三和弦，小七度",
    body: `
      <p class="lede">要拼出 V7/x：找到目標和弦 x 的根音，上行純五度，並在那裡建一個屬七和弦（大三和弦加小七度）。需要的變音記號就讓它出現。</p>
      <ol>
        <li>找到目標：在 ${kn("Eb")} 中，V 是 ${spell("Eb", 'V')}。</li>
        <li>從它的根音上行純五度：${sh(T.roman("Eb", 'V').notes[0])} → ${sh(T.roman("Eb", 'V7/V').notes[0])}。</li>
        <li>建一個大三和弦與一個小七度：${spell("Eb", 'V7/V')}。</li>
      </ol>
      <p>會出現兩種變化：</p>
      <ul>
        <li>和弦的三音是<b>暫時導音</b>，比目標的根音低半音。它通常是升高的音：升記號，或在降記號的調中是<b>還原記號</b>（E♭ 大調 V7/V 中的 A♮，V7/vi 中的 B♮）。</li>
        <li>七音有時需要降低的音：C 調的 V7/IV 是 ${spell('C', 'V7/IV')}，帶有 B♭（降記號，或在升記號的調中是還原記號）。</li>
      </ul>
      ${pairs("Eb", ['V7/V', 'V', 'V7/vi', 'vi', 'V7/ii', 'ii'], { label: "降 E 大調：V7 of V 到 V、V7 of vi 到 vi、V7 of ii 到 ii，帶有還原記號與降記號" })}
      <p>在小調中，目標是大三和弦與小三和弦 III、iv、V、VI 和 VII（ii° 是減三和弦）。在 ${kn('g')} 中：${['V7/III', 'V7/iv', 'V7/VI'].map(n => `${rn(n)} = ${spell('g', n)}`).join('; ')}。</p>
      <p>轉位依低音而定：暫時導音在低音時為 V<sup>6</sup>/x 或 V<sup>6</sup><sub>5</sub>/x；七音在低音時為 V<sup>4</sup><sub>2</sub>/x。</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: -2, el: 6, dist: 52 }, lit: 'vx', look: { lt: 0 }, scene: 'ladder',
    fig: "V7/x，拼在每個目標之上",
  },
  {
    kicker: '7.1', title: "暫時主音化還是轉調？", sub: "聽出並找出副屬和弦",
    body: `
      <p class="lede">暫時主音化是短暫的：一兩個和弦，新調中沒有明確的終止。當新調被一個終止式確立、音樂留在那裡時，調就改變了：這是<b>轉調</b>。</p>
      <p>圖形的兩列開頭相同。在第一列中，G 被主音化兩個和弦，樂句以 C 調的終止結束：調從未改變。在第二列中，音樂在 G 安頓下來，並以 G 調的完全正格終止確立它。</p>
      ${listen(M.prog(M.MODUL.tonic.nums.map((n, i) => M.voiced(M.MODUL.tonic.keys[i], n)), 'q'), { bpm: 84, text: "暫時主音化：回到 C" })}
      ${listen(M.prog(M.MODUL.modul.nums.map((n, i) => M.voiced(M.MODUL.modul.keys[i], n)), 'q'), { bpm: 84, text: "轉調：G 調中的終止" })}
      <p>找出副屬和弦：</p>
      <ul>
        <li><b>在樂譜中</b>，尋找不在調號內的變音記號（且不是小調中升高的 ${deg(6)} 與 ${deg(7)}）。半音上行的升記號或還原記號，通常是暫時導音；找出它所通往的和弦。</li>
        <li><b>用耳朵</b>，聽半音向上拉的半音階音，常在低音（V<sup>6</sup>/V → V 之下的 ♯${deg(4)} → ${deg(5)}），以及該出現小和弦的地方卻出現大和弦（ii 變成 V/V，iii 變成 V/vi）。</li>
        <li>然後說出目標：副和弦所解決到的和弦。副和弦就是它的 V 或 V7。</li>
      </ul>`,
    cam: { target: [ST.modul, -0.3, 0], az: 0, el: 6, dist: 62 }, lit: 'tonicrow', look: { lt: 0 }, scene: 'modul',
    fig: "G 調中的兩個和弦，或樂曲的其餘部分",
  },
  {
    kicker: '7.2', title: "寫作副屬和弦", sub: "暫時導音上行；七音下行",
    body: `
      <p class="lede">副屬和弦的聲部寫作與任何屬和弦相同：V 與 V7 的所有重複音與聲部進行規則都適用，只是以被主音化的和弦為基準來衡量。</p>
      <ul>
        <li><b>暫時導音</b>（V/x 的三音）<b>半音上行</b>到目標的根音，而且<b>絕不重複</b>。</li>
        <li>V7/x 的<b>和弦七音</b><b>級進下行</b>解決。</li>
        <li>如同 V7 → I，完整的 V7/x 解決到不完整的目標（根音三倍、省略五音），而不完整的 V7/x（省略五音、重複根音）解決到完整的目標。</li>
        <li>一如往常，避免平行五度與八度。把半音階音放在原本有自然音形式的同一聲部（先在一個聲部出現 F，接著在同一聲部出現 F♯），不要讓 F 與 F♯ 出現在相鄰和弦的不同聲部（對斜）。</li>
      </ul>
      ${satb(M.SATB72.satb, M.SATB72.nums, { label: "C 大調：I、V7 of V、V、I，四個聲部；升 F 上行到 G，C 下行到 B", marks: [[], ['~', '!', '', ''], ['~', '!', '', '']] })}
      <p>在圖形中，每個聲部是穿過音高的一條線。次女高音的 F♯（紅色）上行半音到 G；女高音的 C，即七音（藍色），下行到 B。其他聲部取最近的音。</p>`,
    cam: { target: [ST.satb, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt72', look: { lt: 0 }, scene: 'satb',
    fig: "V7/V → V，四個聲部",
  },
  {
    kicker: '7.2', title: "暗示副屬和弦", sub: "在 ♯4̂ → 5̂ 之下的低音線",
    body: `
      <p class="lede">當你為給定的旋律寫低音線時，兩條線會暗示和弦。旋律中的半音階音可以暗示暫時主音化。</p>
      <p>最常見的是：♯${deg(4)} 上行到 ${deg(5)}。C 大調中的 F♯ 到 G 是 G 的導音進行到它的主音，所以暗示 V/V（或 V7/V）進行到 V。為 F♯ 配上 D 低音（原位的 V/V），絕不要同時在低音也放 F♯：那會重複暫時導音。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.BASS72.sop.map((n, i) => n + 'q' + (i === 4 ? '!' : '')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.BASS72.bass.map(n => n + 'q').join(' ') }] }],
        time: '3/4', under: M.BASS72.nums, play: true, bpm: 76, label: "C 大調，女高音 E D C A 升 F G，低音 C B C F D G：I、V6、I、IV、V of V、V" })}
      <p>同樣的想法也適用於低音：低音線 ${deg(4)}、♯${deg(4)}、${deg(5)}（F、F♯、G）把暫時導音放在低音，得到 V<sup>6</sup>/V 或 V<sup>6</sup><sub>5</sub>/V，如同本章開頭的樂句。其他半音階音指向其他目標：♯${deg(1)} → ${deg(2)} 暗示 V/ii，♯${deg(5)} → ${deg(6)} 暗示 V/vi，而 ♭${deg(7)} → ${deg(6)} 是 V7/IV 的七音。</p>
      <p>用羅馬數字與阿拉伯數字標示所暗示的和聲，並為副和弦寫上斜線（V/V、V<sup>6</sup>/V）。</p>`,
    cam: { target: [ST.bass, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'sharp4', look: { lt: 0 }, scene: 'bass',
    fig: "低音之上的 ♯4̂ → 5̂",
  },
  {
    kicker: '7.3', title: "副導音和弦", sub: "vii°/x、vii°7/x 與 viiø7/x",
    body: `
      <p class="lede">和弦也可以被它自己的導音和弦主音化：<b>副</b>（應用）<b>導音和弦</b>，也稱為副減七和弦。它的根音是被主音化和弦的導音。</p>
      <p>C 大調中的 vii°7/V 主音化 G：它的根音是 G 的導音 F♯（C 調的 ♯${deg(4)}），並疊起三個小三度，${spell(M.KEY, 'viio7/V')}。vii°7/ii 主音化 ii（D 小調），建在 C♯ 上，即 ♯${deg(1)}。</p>
      <ul>
        <li><b>減七和弦</b>（vii°7/x，三個小三度）可以主音化<b>任何</b>大三和弦或小三和弦。</li>
        <li><b>半減七和弦</b>（viiø7/x，上方是大三度）只在大調式中自然出現，所以只能主音化<b>大</b>三和弦：viiø7/V（${spell(M.KEY, 'viiø7/V')}）與 viiø7/IV，絕不是 viiø7/ii。</li>
        <li>三和弦 vii°/x 的用法與順階的 vii° 相同：只用<b>第一轉位</b>，vii°<sup>6</sup>/x。七和弦可以使用上下文需要的任何轉位。</li>
      </ul>
      ${pairs(M.KEY, ['viio7/V', 'V', 'viiø7/V', 'V', 'viio6/ii', 'ii'], { label: "C 大調：vii 減七 of V 到 V、vii 半減七 of V 到 V、vii 減六 of ii 到 ii" })}
      <p>用耳朵聽，減七和弦有一種緊張而對稱的聲音：每個三度都一樣大。聽這股緊張解決到大三和弦或小三和弦，其根音比該和弦的根音高半音。</p>`,
    cam: { target: [ST.lt - 2.6, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'dim7', look: { lt: 0 }, scene: 'lt',
    fig: "F♯ 上的三個小三度",
  },
  {
    kicker: '7.3', title: "拼出副導音和弦", sub: "下行半音，然後疊三度",
    body: `
      <p class="lede">要拼出 vii°7/x：找到目標的根音，下行小二度到它的導音，然後疊起三個小三度。對於 viiø7/x，把最後一個三度改為大三度。</p>
      <p>導音永遠比目標的根音低半音，並以下一個字母寫出：對於 E♭，導音是 D（不是 C♯）。其上的減七度是五音上方的小三度，常是降記號：C 調 vii°7/V 中的 E♭，vii°7/IV 中的 D♭。</p>
      ${tbl(['target', 'vii°7/x', "viiø7/x（只用於大三和弦目標）"], LAD.map(l => [rn(l.t), spell(M.KEY, 'viio7/' + l.t), l.tgt.quality === 'M' ? spell(M.KEY, 'viiø7/' + l.t) : '—']))}
      <p>在 ${kn(M.MINOR)} 中，減七和弦適用於每個目標：${M.minorTargets(M.MINOR).map(n => `${rn('viio7/' + n)} = ${spell(M.MINOR, 'viio7/' + n)}`).join('; ')}。</p>
      ${pairs(M.MINOR, ['viio7/iv', 'iv', 'viio7/V', 'V'], { label: "A 小調：vii 減七 of iv 到 iv、vii 減七 of V 到 V", oct: 4 })}
      <p>圖形現在在每個目標之上帶著 vii°7/x。它與 V7/x 共有三個音：vii°7/V（F♯ A C E♭）就是 V7/V（D F♯ A C）去掉根音，並在頂端加上 E♭。兩者經由同一個暫時導音通往同一個目標。</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: 2, el: 6, dist: 52 }, lit: 'viix', look: { lt: 1 }, scene: 'ladder',
    fig: "vii°7/x，拼在每個目標之上",
  },
  {
    kicker: '7.4', title: "寫作副導音和弦", sub: "每個聲部皆級進",
    body: `
      <p class="lede">副導音和弦的聲部寫作，與順階的 vii° 和 vii°7 相同，只是以目標為基準：適用相同的重複音與解決。</p>
      <ul>
        <li>根音，即<b>暫時導音</b>，半音上行到目標的根音。不要重複它。</li>
        <li><b>七音</b><b>級進下行</b>解決（C 調 vii°7/V 中，E♭ 到 D）。</li>
        <li>五音通常級進下行；三音可以上行或下行（這裡 A 下行到 G，所以 C 的導音 B 在 V 中沒有被重複）。</li>
        <li>vii°<sup>6</sup>/x，即三和弦，重複它的三音（低音），如同 vii°<sup>6</sup>。</li>
      </ul>
      ${satb(M.SATB74.satb, M.SATB74.nums, { label: "C 大調：IV、vii 減七 of V、V、I，四個聲部；升 F 上行到 G，降 E 下行到 D", marks: [[], ['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>在圖形中，vii°7/V 的每個聲部都級進到 V：F♯（低音）上行到 G，E♭（次中音）下行到 D，C（女高音）下行到 B，A（次女高音）下行到 G。</p>`,
    cam: { target: [ST.ltvl, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt74', look: { lt: 0 }, scene: 'ltvl',
    fig: "vii°7/V → V，四個聲部",
  },
  {
    kicker: '7.4', title: "副和弦的錯誤", sub: "未解決的傾向音、重複音、平行進行",
    body: `
      <p class="lede">應用和弦的大多數錯誤，源於忘記它們的變化音是傾向音。</p>
      <ul>
        <li><b>暫時導音沒有上行</b>（這裡升 F 下行到 D），或被重複。</li>
        <li><b>七音沒有下行</b>：它跳進或上行（這裡 E♭ 向上跳進到 G）。</li>
        <li><b>平行五度或八度</b>，尤其是 V/x 與它的目標都在原位、根音相距五度時。</li>
        <li><b>拼寫錯誤</b>：導音以等音寫出（以 G♭ 代替 F♯），或和弦建在錯誤的音上。</li>
      </ul>
      ${satb(M.ERRORS.wrong, M.ERRORS.nums, { d: 'w', label: "錯誤：vii 減七 of V 到 V，七音向上跳進，導音下行", marks: [['', '', '!', '!'], ['', '', '!', '!']] })}
      ${satb(M.ERRORS.right, M.ERRORS.nums, { d: 'w', label: "正確：七音下行到 D，導音上行到 G", marks: [['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>上面兩個版本使用相同的和弦。考試時，檢查每個應用和弦：它的導音是否比下一個和弦的根音低半音，並且確實進行到那裡？它的七音是否級進下行？</p>`,
    cam: { target: [ST.errors - 1.4, 2.4, 0], az: -2, el: 8, dist: 54 }, lit: 'wrong', look: { lt: 0 }, scene: 'errors',
    fig: "對與錯",
  },
];

const ladderNum = s => M.LADDER[M.ladderAt(s).k];
export const PLATES = {
  prog: { text: "C 大調中暫時主音化 V 的一個樂句：IV，然後低音為升 F 的 V⁶₅/V，然後 V。低音以半音爬升 F、升 F、G。", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['key', "C 大調"], ['now', n ? rn(n) : 'rest'], ["半音階音", 'F♯']]; } },
  applied: { text: "V⁶₅/V 是 G 的屬七和弦第一轉位。它的三音 F♯ 是 G 的導音；它的七音 C 下行到 B。", facts: () => [['notes', spell(M.KEY, 'V65/V')], ['bass', "F♯（三音）"], ["解決到", `V: ${spell(M.KEY, 'V')}`]] },
  target: { text: "V，被主音化的和弦。前面有它自己的屬和弦，它在片刻之間聽起來像主和弦；下一個和弦 I 把 C 帶回來。", facts: () => [['notes', spell(M.KEY, 'V')], ['quality', 'major']] },
  kbo: { text: "樂句的每個和弦在鍵盤上。應用和弦的琴鍵是紅色，其目標的琴鍵是藍色。", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['chord', n ? rn(n) : 'rest'], ['keys', n ? M.OPEN.satb[M.openAt(s).k].map(x => T.show(x)).join(' ') : '–']]; } },
  kbt: { text: "C 大調只用白鍵。C 大調中的黑鍵是半音階音：一個變化的音級。", facts: () => [["C 大調", T.keyScale(M.KEY).slice(0, 7).map(sh).join(' ')]] },
  ckey: { text: "主要調：樂曲開始並結束的主音。暫時主音化不會改變它。", facts: () => [['tonic', 'C'], ['signature', "沒有升降記號"]] },
  tmp: { text: "F 升高為 F♯ 後，G 周圍的音就是 G 大調的音，G 聽起來像主音。F♯ 在 C 調中是 ♯4̂，在 G 調中是導音。", facts: s => [["變化音級", `${M.TON_ALTER.from} → ${sh(M.TON_ALTER.to + '4')}`], ["暫時主音", M.TON_LOCAL], ['now', M.tonicAt(s).g > 0.5 ? "G 被主音化" : "C 大調"]] },
  diatonic: { text: "C 大調的七個三和弦。其中五個，大三和弦與小三和弦，可以被主音化；I 已經是主音，而 vii° 是減三和弦，不能。", facts: s => [["現在的目標", rn(ladderNum(s).t)], ['tonicizable', M.TARGETS.map(rn).join(' ')], ['not', "vii°（減）"]] },
  vx: { text: "V7/x：根音比目標根音高純五度的屬七和弦。它的三音是暫時導音（需要變音記號時為紅色）。", facts: s => { const l = ladderNum(s); return [['chord', rn('V7/' + l.t)], ['notes', spell(M.KEY, 'V7/' + l.t)], ["解決到", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  viix: { text: "vii°7/x：根音是目標導音的減七和弦，比目標的根音低半音。", facts: s => { const l = ladderNum(s); return [['chord', rn('viio7/' + l.t)], ['notes', spell(M.KEY, 'viio7/' + l.t)], ["解決到", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  tonicrow: { text: "暫時主音化：C 調中的 V7/V 與 V。G 在兩個和弦中聽起來像主音，但 G 調中沒有終止；樂句以 C 調的 V7–I 結束。", facts: () => [['key', "全程 C 大調"], ['tonicized', "V（G）"], ['cadence', "在 C 調中"]] },
  modrow: { text: "轉調：在 V7/V 之後，音樂留在 G，並以 G 調的完全正格終止確立它。調已經改變。", facts: () => [['from', "C 大調"], ['to', "G 大調"], ['cadence', "G 調中的 V7–I"]] },
  satb72: { text: "I、V7/V、V、I，四個聲部。完整的 V7/V 解決到不完整的 V（根音三倍），如同完整的 V7 解決到 I。", facts: () => [['V7/V', spell(M.KEY, 'V7/V')], ["錯誤（vlErrors）", `${T.vlErrors(M.SATB72.satb, M.KEY).length}`]] },
  lt72: { text: "F♯，暫時導音，上行半音到 G，即 V 的根音。絕不要重複它。", facts: () => [['from', "F♯4（次女高音）"], ['to', 'G4'], ['interval', T.interval('F#4', 'G4').long]] },
  sev72: { text: "C，V7/V 的七音，級進下行到 B，即 V 的三音。", facts: () => [['from', "C5（女高音）"], ['to', 'B4'], ['interval', T.interval('C5', 'B4').long]] },
  twovoice: { text: "一條女高音與低音線，暗示 I、V⁶、I、IV、V/V、V：在被主音化的 V 上的半終止。", facts: () => [['soprano', M.BASS72.sop.map(x => T.show(x)).join(' ')], ['bass', M.BASS72.bass.map(x => T.show(x)).join(' ')]] },
  sharp4: { text: "♯4̂ → 5̂：在 C 大調中是 F♯ 到 G。旋律借用 G 的導音，暗示 V/V → V。", facts: () => [['♯4̂', 'F♯'], ['5̂', 'G'], ['implied', "V/V → V"]] },
  kblt: { text: "應用導音和弦在鍵盤上，然後是 V。F♯ 與 E♭ 都在 C 大調之外。", facts: s => [['now', M.ltAt(s).half ? rn('viiø7/V') : rn('viio7/V')]] },
  stack: { text: "下方三個音 F♯ A C 是減三和弦：疊在 G 的導音上的兩個小三度。", facts: () => [['root', 'F♯'], ['thirds', "m3 + m3"], ["外音程", "減五度"]] },
  dim7: { text: "vii°7/V：三個小三度，F♯ A C E♭。七音 E♭ 是根音之上的減七度。", facts: () => [['notes', spell(M.KEY, 'viio7/V')], ['quality', "全減七和弦"], ['tonicizes', "V（大）或任何小三和弦"]] },
  half7: { text: "viiø7/V：F♯ A C E，上方是大三度。半減的應用和弦只主音化大三和弦。", facts: () => [['notes', spell(M.KEY, 'viiø7/V')], ['quality', "半減七和弦"], ['tonicizes', "只限大三和弦"]] },
  satb74: { text: "IV、vii°7/V、V、I，四個聲部。應用和弦的每個聲部皆級進。", facts: () => [['vii°7/V', spell(M.KEY, 'viio7/V')], ["錯誤（vlErrors）", `${T.vlErrors(M.SATB74.satb, M.KEY).length}`]] },
  lt74: { text: "F♯，在低音，上行半音到 G：暫時導音通往 V 的根音。", facts: () => [['from', 'F♯3'], ['to', 'G3']] },
  sev74: { text: "E♭，vii°7/V 的七音，下行半音到 D，即 V 的五音。", facts: () => [['from', "E♭4（次中音）"], ['to', 'D4'], ['interval', T.interval('Eb4', 'D4').long]] },
  right: { text: "正確：F♯ 上行到 G，E♭ 下行到 D，C 下行到 B，A 下行到 G。", facts: () => [["導音", "F♯ → G"], ['seventh', "E♭ → D"]] },
  wrong: { text: "錯誤：暫時導音 F♯ 下行三度到 D，而七音 E♭ 向上跳進到 G。兩個傾向音都沒有解決。", facts: () => [["導音", "F♯ → D（應該上行到 G）"], ['seventh', "E♭ → G（應該下行到 D）"]] },
};
