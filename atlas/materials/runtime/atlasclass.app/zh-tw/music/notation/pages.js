// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals and counts come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const q = s => s.split(' ').map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const SIG = k => { const n = T.count(k); return n ? `${Math.abs(n)} ${n > 0 ? 'sharp' : 'flat'}${Math.abs(n) > 1 ? 's' : ''}` : 'none'; };

export const PAGES = [
  {
    kicker: "第 1 章", title: "音樂基礎 I", sub: "音高、大調音階與調、節奏、拍號與表情記號",
    body: `
      <p class="lede">音樂是在兩個維度上組織起來的聲音：音高（高或低）與時間（何時開始、持續多久）。記譜法把兩者同時寫下來。</p>
      <p>圖形播放 C 大調音階。每個音符在譜表上往上走一階，同時它的琴鍵在鍵盤上被按下：在譜上越高，音高越高；越往右，時間越晚。</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4).join(' '))} | ${q(M.C_SCALE.slice(4).join(' '))}`, under: M.C_SCALE.map(n => sh(n)), play: true, bpm: 100, label: "C 大調音階，C4 到 C5，以四分音符表示" })}
      <p>本章涵蓋整門課所依據的基礎：在譜表上讀音高、半音與全音、大調音階與調號、音符時值、拍號與節拍、節奏型，以及速度、力度與奏法的表情記號。</p>
      <p>AP 考試約有一半是聽力：你聽一段音樂，辨認或寫下所聽到的內容。本書的每個範例都能播放。按下<b>播放</b>，並在圖形中打開拆解，就能聽到。</p>`,
    cam: { target: [ST.keys + 0.4, 2.4, 0], az: -6, el: 16, dist: 54 }, lit: 'cscale', look: {}, scene: 'keys',
    fig: "沿譜表向上，沿鍵盤向上",
  },
  {
    kicker: '1.1', title: "音高與譜表", sub: "字母名稱、譜號、大譜表",
    body: `
      <p class="lede">音高是具有特定頻率的音。在譜表上，它的位置（線與間）顯示音高，而譜號說明每一條線代表哪個字母。</p>
      <p>音高使用七個字母名稱，<b>A B C D E F G</b>，然後重複。從一個音到下一個同字母音之間的距離是<b>八度</b>；較高的那個頻率是兩倍（A4 是 ${M.A4_HZ} Hz，A5 是 ${2 * M.A4_HZ} Hz）。</p>
      <ul>
        <li><b>高音譜號</b>（G 譜號）：它的捲曲處圍住第二線 G4。由下往上的線：${M.LINES.treble.map(sh).join(' ')}；間：${M.SPACES.treble.map(sh).join(' ')}。</li>
        <li><b>低音譜號</b>（F 譜號）：它的兩個點夾住第四線 F3。線：${M.LINES.bass.map(sh).join(' ')}；間：${M.SPACES.bass.map(sh).join(' ')}。</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: q(M.LINES.treble.join(' ')) }] }], under: M.LINES.treble.map(sh), play: true, label: "高音譜表的五條線：E G B D F" })}
      ${score({ staves: [{ clef: 'bass', voices: [{ notes: q(M.LINES.bass.join(' ')) }] }], under: M.LINES.bass.map(sh), play: true, label: "低音譜表的五條線：G B D F A" })}
      <p>譜表之外的音寫在短的<b>加線</b>上。中央 C（C4）在高音譜表下方加一條線，或在低音譜表上方加一條線：這是同一個音高，同一個琴鍵。兩個譜表用括號連在一起，就是鋼琴音樂的<b>大譜表</b>。</p>
      <p>圖形讓一個音沿高音譜表向上走、再沿低音譜表向下走。它的標籤以科學音高記法標出名稱：字母、任何變音記號，以及八度數字，八度數字在每個 C 處加一（B3 就在 C4 的正下方）。</p>`,
    cam: { target: [ST.clefs + 2.6, 0.6, 0], az: -4, el: 10, dist: 60 }, lit: 'walker', look: {}, scene: 'clefs',
    fig: "一個音高，兩種譜號",
  },
  {
    kicker: '1.1', title: "變音記號與 C 譜號", sub: "升記號、降記號、還原記號、等音；中音與次中音譜號",
    body: `
      <p class="lede">變音記號會升高或降低字母的音高：<b>升記號</b>（♯）升高半音，<b>降記號</b>（♭）降低半音，<b>還原記號</b>（♮）取消兩者。</p>
      <p>變音記號寫在符頭的<b>左側</b>，位於同一條線或間，但我們念的時候把它放在字母後面（F♯、B♭）。它在該線或間上有效，直到小節線為止。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "F4q F#4q F#4q Fn4q | Bb4q B4q Bb4h", play: true, label: "F、升 F、升 F、還原 F；降 B、還原 B、降 B" })}
      <p><b>等音</b>是同一個音高的兩種寫法：C♯ 與 D♭、F♯ 與 G♭、E♯ 與 F。哪一種寫法正確，取決於上下文（調、音階、和弦）。</p>
      <p><b>C 譜號</b>以中央 C 為中心。<b>中音譜號</b>把 C4 放在中間線（中提琴的譜）；<b>次中音譜號</b>把它放在第四線（大提琴高音域、低音管與長號的聲部）。在圖形中，中音譜表上的藍色全音符就是中央 C，與高音、低音譜表之間加線上的 C 是同一個音高。</p>
      ${score({ clef: 'alto', notes: q(M.LINES.alto.join(' ')), under: M.LINES.alto.map(sh), play: true, timbre: 'strings', label: "中音譜表的五條線：F A C E G" })}
      <p>考試時，音以字母（與變音記號）命名，並放在正確的八度：把旋律寫高了一個八度，就是不同的音高。</p>`,
    cam: { target: [ST.clefs + 10.5, 3.2, 0], az: 4, el: 8, dist: 24 }, lit: 'alto', look: {}, scene: 'clefs',
    fig: "三種譜號中的中央 C",
  },
  {
    kicker: '1.2', title: "節奏時值", sub: "音符與休止符、附點與連結線",
    body: `
      <p class="lede">音符的形狀決定它的時值。每個時值都是前一個的一半：一個全音符的長度等於兩個二分音符、四個四分音符、八個八分音符或十六個十六分音符。</p>
      ${tbl(['note', "相對於全音符", "4/4 拍中的拍數"], M.VALUES.map(v => [v.name, v.n === 1 ? '1' : `1/${v.n}`, `${v.beats}`]))}
      <p>全音符是空心符頭；二分音符加上符桿；四分音符的符頭填滿；八分音符加一條符尾，十六分音符加兩條。相鄰音符的符尾連成<b>符槓</b>。每種時值都有對應的<b>休止符</b>，即相同長度的靜默。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5w | C5h C5h | C5q C5q C5q C5q | C5e C5e C5e C5e C5e C5e C5e C5e", play: true, bpm: 72, label: "全音符、二分音符、四分音符與八分音符各一小節" })}
      <p>讓音符變長的兩種方法：</p>
      <ul>
        <li><b>附點</b>增加音符本身時值的一半：附點二分音符是 2 + 1 = ${M.dotted('h')} 拍；附點四分音符是 ${M.dotted('q')}。<b>雙附點</b>先加一半、再加四分之一：雙附點二分音符是 ${M.doubleDotted('h')} 拍。</li>
        <li><b>連結線</b>把兩個相同音高的音連成一個聲音，長度為兩者之和，而且可以跨過小節線，附點則不行。</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "G4h. | G4q. A4e B4q | C5h_ C5e B4e | A4h. ", play: true, bpm: 88, label: "附點二分音符、附點四分音符加八分音符，以及一條連結線" })}`,
    cam: { target: [ST.values - 1.0, 2.6, 0], az: -2, el: 6, dist: 50 }, lit: 'quarter', look: {}, scene: 'values',
    fig: "一個全音符，被分割",
  },
  {
    kicker: '1.3', title: "半音與全音", sub: "西方音樂中最小的距離",
    body: `
      <p class="lede"><b>半音</b>（semitone）是兩個音高之間最小的距離：從鍵盤上任一個琴鍵到緊鄰的下一個琴鍵，不論黑白。<b>全音</b>（whole tone）是兩個半音。</p>
      <p>大多數相鄰的白鍵之間有一個黑鍵，所以相距一個全音：C–D、F–G。有兩組例外：<b>E–F</b> 與 <b>B–C</b> 是半音，中間沒有黑鍵。每個黑鍵與兩側的白鍵都相距一個半音。</p>
      ${score({ clef: 'treble', notes: "E4h F4h | B4h C5h | C4h D4h | F#4h G#4h", play: true, under: ['half', '', 'half', '', 'whole', '', 'whole', ''], label: "半音 E–F 與 B–C；全音 C–D 與升 F–升 G" })}
      <p>圖形依序顯示每一個音程：紅色弧線代表半音，藍色代表全音。請注意 E 到 F♯ 是全音，即使它用到黑鍵，因為其中包含兩個半音（E–F、F–F♯）。</p>
      <p>半音可以用兩個字母寫成（E–F，稱為<b>自然半音</b>），也可以用一個字母加變音記號寫成（F–F♯，<b>變化半音</b>）。兩者聽起來相同。</p>`,
    cam: { target: [ST.steps + 0.5, 1.8, 0], az: -4, el: 26, dist: 30 }, lit: 'step', look: {}, scene: 'steps',
    fig: "半音，全音",
  },
  {
    kicker: '1.4', title: "大調音階", sub: "全、全、半、全、全、全、半",
    body: `
      <p class="lede">大調音階是從主音向上到其八度的八個音，每個字母用一次，除了第 3 與第 4 音之間、第 7 與第 8 音之間是半音外，其餘都是全音。</p>
      ${tex(M.PATTERN.join('\\;'))}
      <p>在 C 上，這個模式剛好落在白鍵上。從任何其他音開始，就需要升記號或降記號來把半音放在正確的位置。圖形建構 D 大調：D–E 是全音，E–F♯ 是全音（所以 F 必須升高），F♯–G 是半音，接著 G–A、A–B、B–C♯ 是全音（所以 C 必須升高），C♯–D 是半音。</p>
      ${score({ clef: 'treble', notes: q(M.SCALE.join(' ')), under: M.PATTERN.map(w => w === 'H' ? 'half' : 'whole').concat(['']).map((w, i) => i ? M.PATTERN[i - 1] === 'H' ? 'H' : 'W' : ''), play: true, bpm: 120, label: "D 大調音階，標出全音與半音" })}
      <p>要在任意主音上拼出大調音階：依序寫下七個字母，再加上升記號或降記號，直到每一步都符合這個模式。每個字母只出現一次，所以同一音階中不會同時出現 G♭ 與 G。</p>`,
    cam: { target: [ST.scale + 2.2, 2.0, -0.6], az: -4, el: 22, dist: 46 }, lit: 'pattern', look: {}, scene: 'scale',
    fig: "D 大調，逐步建構",
  },
  {
    kicker: '1.4', title: "音級", sub: "主音、上主音、中音、下屬音、屬音、下中音、導音",
    body: `
      <p class="lede">音階中的每個音都有一個數字和一個名稱，表示它在<b>主音</b>之上的位置；主音是音樂所回歸的中心音高。</p>
      ${tbl(['degree', 'name', "在 D 大調中"], T.DEGREES.map((d, i) => [deg(i + 1), d, sh(M.SCALE[i])]))}
      <p>這些名稱描述各音級所在的位置。<b>屬音</b>（${deg(5)}）在主音上方五度，<b>下屬音</b>（${deg(4)}）在主音下方五度；<b>中音</b>（${deg(3)}）位於主音往上到屬音的中間，<b>下中音</b>（${deg(6)}）位於主音往下到下屬音的中間。<b>導音</b>（${deg(7)}）比主音低半音，並傾向上行解決到主音。</p>
      ${score({ clef: 'treble', notes: `${q(M.SCALE.slice(0, 7).join(' '))} D5h`, under: ['1', '2', '3', '4', '5', '6', '7', '1'], play: true, bpm: 100, label: "D 大調，標出音級數字" })}
      <p>當 ${deg(7)} 比主音低一個全音時，如在自然小調（下一章）中，它改稱為<b>下主音</b>。</p>
      <p>聽聽這股牽引力：播放音階並停在 ${deg(7)}。導音聽起來尚未完結，直到主音接上來。</p>
      ${listen(`${q(M.SCALE.slice(0, 7).join(' '))} rh`, { bpm: 100, text: "播放，停在導音" })}`,
    cam: { target: [ST.scale + 2.2, 1.4, 0.2], az: 2, el: 26, dist: 40 }, lit: 'dscale', look: {}, scene: 'scale',
    fig: "七個音級，一個主音",
  },
  {
    kicker: '1.5', title: "大調與調號", sub: "升降記號的順序；五度圈",
    body: `
      <p class="lede">建立在某個大調音階上的音樂，就是<b>在那個調上</b>。與其每次都寫出每個升降記號，樂譜會在每一行譜表開頭一次標好，這就是<b>調號</b>。</p>
      <p>升記號總是依照<b>${T.SHARPS.join(' ')}</b>的順序加入，降記號則依相反順序，<b>${T.FLATS.join(' ')}</b>。有三個升記號的調，就有前三個：F♯、C♯、G♯。</p>
      ${score({ clef: 'treble', key: 'E', notes: q(T.scale('E4').join(' ')), play: true, bpm: 120, label: "E 大調：調號有四個升記號，以及它的音階" })}
      <p>讀調號的方法：</p>
      <ul>
        <li><b>升記號</b>：大調是最後一個升記號上方半音。最後一個升記號是 G♯ → A 大調（${SIG('A')}）。</li>
        <li><b>降記號</b>：大調是倒數第二個降記號。降記號 B♭ E♭ A♭ → E♭ 大調。一個降記號是 F 大調。</li>
      </ul>
      <p>調內的音稱為<b>自然音階音</b>；調外、在樂譜中需要變音記號的音，稱為<b>半音階音</b>。</p>
      <p><b>五度圈</b>把各調排列成：順時針每一個調都比前一個高五度，並多一個升記號（或少一個降記號）。相鄰的調只差一個音；這就是它們關係多麼親近。在最下方，F♯ 與 G♭（六個升記號、六個降記號）是等音調：在鋼琴上是同樣的琴鍵。</p>
      ${tbl(['sharps', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["大調", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(n)))]])}
      ${tbl(['flats', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["大調", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(-n)))]])}`,
    cam: { target: [ST.circle, 0.3, 0], az: 0, el: 4, dist: 48 }, lit: 'circle', look: {}, scene: 'circle',
    fig: "五度圈",
  },
  {
    kicker: '1.6', title: "單純拍子與複合拍子的拍分割", sub: "一拍分二，一拍分三",
    body: `
      <p class="lede"><b>拍</b>是你用腳打拍子的脈動。較快的脈動把拍分割，較慢的脈動把拍組合起來。它們合在一起就是<b>節拍</b>：三種脈動速度同時存在，即分割、拍與小節。</p>
      <ul>
        <li><b>單純</b>拍子：每一拍分成<b>二</b>。在 2/4 中，一拍是四分音符，分成兩個八分音符。</li>
        <li><b>複合</b>拍子：每一拍分成<b>三</b>。在 6/8 中，一拍是附點四分音符，分成三個八分音符。</li>
      </ul>
      <p>圖形的兩列有相同的拍（紅色）；只有分割不同（藍色）。大聲數出來：「one-and, two-and」對上「one-and-a, two-and-a」。</p>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e C5e G4e G4e | C5q G4q", play: true, bpm: 72, label: "單純二拍子：每拍分成二" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e C5e C5e G4e G4e G4e | C5q. G4q.", play: true, bpm: 72, label: "複合二拍子：每拍分成三" })}
      <p>考試時你會聽一段摘錄，並說出它的拍是分成二還是分成三。請越過旋律的節奏，去聽底下穩定的分割。</p>`,
    cam: { target: [ST.division, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'compound', look: {}, scene: 'division',
    fig: "一拍兩個，一拍三個",
  },
  {
    kicker: '1.7', title: "拍號與節拍", sub: "二拍、三拍、四拍；兩個數字的意義",
    body: `
      <p class="lede">拍組成小節，每小節的第一拍，即<b>強拍</b>，是最強的。每小節兩拍是<b>二拍子</b>，三拍是<b>三拍子</b>，四拍是<b>四拍子</b>。</p>
      <p>一種拍子有兩個名稱：單純或複合（拍如何分割），以及二拍子、三拍子或四拍子（拍如何組合）。3/4 是單純三拍子；6/8 是複合二拍子。</p>
      <p><b>拍號</b>同時編碼了兩者：</p>
      <ul>
        <li>上方數字為 <b>2、3 或 4</b>：單純拍子，並表示拍數。下方數字是以哪種音符為一拍（4 是四分音符，8 是八分音符，2 是二分音符）。</li>
        <li>上方數字為 <b>6、9 或 12</b>：複合拍子。除以三得到拍數（2、3、4）。下方數字是<i>分割</i>音符；一拍是三個這樣的音符，也就是附點音符。</li>
      </ul>
      ${tbl(["拍號", 'meter', "每小節拍數", "一拍"], M.METERS.map(m => [m.ts, `${m.kind} ${m.type}`, `${m.beats}`, m.kind === 'compound' ? (m.d === 8 ? "附點四分音符" : m.d === 4 ? "附點二分音符" : "附點八分音符") : (m.d === 4 ? 'quarter' : m.d === 8 ? 'eighth' : 'half')]))}
      <p><b>C</b>（普通拍子）表示 4/4；<b>切分拍子</b>（cut time），即一個中間劃線的 C，表示 2/2。</p>
      <p>在圖形中，方塊的高度代表每一拍的強度：強拍最強，在 4/4 中第 3 拍比第 2、4 拍稍強。</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 100, label: "三四拍：強、弱、弱" })}`,
    cam: { target: [ST.meter - 0.6, 0.8, 0], az: -2, el: 8, dist: 38 }, lit: 'meter', look: {}, scene: 'meter',
    fig: "強拍與弱拍",
  },
  {
    kicker: '1.8', title: "節奏型", sub: "填滿一拍；顯示拍子的符槓連法；搖擺",
    body: `
      <p class="lede">填滿一拍的方法其實不多。靠眼睛和耳朵把它們學起來，讀譜與寫節奏就變成辨認模式。</p>
      <p>在單純拍子中，以四分音符為一拍：一個四分音符；兩個八分音符；四個十六分音符；一個八分音符加兩個十六分音符（或兩個十六分音符加一個八分音符）；還有<b>附點節奏</b>，即附點八分音符加一個十六分音符（長、短）。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5s C5s C5s C5s C5e. C5s | C5e C5s C5s C5s C5s C5e C5s C5e. C5q", play: true, bpm: 72, label: "單純拍子的拍型" })}
      <p>在複合拍子中，以附點四分音符為一拍：一個附點四分音符；四分音符加八分音符；八分音符加四分音符；三個八分音符；以及附點八分音符、十六分音符加八分音符。</p>
      ${score({ clef: 'treble', time: '6/8', notes: "C5q. C5q C5e | C5e C5q C5e C5e C5e | C5e. C5s C5e C5q.", play: true, bpm: 66, label: "複合拍子的拍型" })}
      <p>寫節奏時，要用符槓與分組讓每一拍都看得見：符槓連在一拍之內，不要跨拍，在 4/4 小節中也絕不要跨過小節中間（第 2 與第 3 拍之間）。</p>
      <p><b>搖擺</b>是一種偏離記譜的演奏風格：寫成均等的兩個八分音符，演奏成長短，第二個延後。在圖形的下方各列中，寫出來的那一對是均等的，而搖擺的那一對接近一拍的三分之二與三分之一。</p>
      ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 120, text: "均等八分音符" })} ${listen('C5q3 C5e3 C5q3 C5e3 C5q3 C5e3 C5q3 C5e3', { bpm: 120, text: "搖擺八分音符" })}`,
    cam: { target: [ST.patterns, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'beats8', look: {}, scene: 'patterns',
    fig: "填滿一拍的方法",
  },
  {
    kicker: '1.9', title: "速度", sub: "義大利文術語、節拍器記號、速度的改變",
    body: `
      <p class="lede">速度是拍的快慢。它以文字、節拍器數字或兩者並用來標示，通常在樂曲或段落的開頭。</p>
      ${tbl(['speed', 'terms'], M.TEMPOS.map(t => [t.group, t.terms.map(x => `<i>${x}</i>`).join(', ')]))}
      <p><b>節拍器記號</b>指明作為拍的音符，以及每分鐘幾拍：「四分音符 = 88」就是每分鐘 88 拍。圖形在相同的 ${M.RUN.tempo} 秒內讓三個記號各自打拍：${M.TEMPO_SHOW.map(t => `${t.bpm} 時有 ${M.tempoBeats(t.bpm)} 拍`).join(', ')}。</p>
      <p>速度的變化：</p>
      <ul>${M.CHANGES.map(([it, en]) => `<li><i>${it}</i>: ${en}</li>`).join('')}</ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q D5q E5q F5q | G5h G5h", play: true, bpm: 52, label: "慢速的旋律" })}
      ${listen('C5q D5q E5q F5q G5h G5h', { bpm: 152, text: "同一旋律用 allegro" })}`,
    cam: { target: [ST.tempo - 1.2, 0.4, 0], az: -2, el: 6, dist: 40 }, lit: 'andante', look: {}, scene: 'tempo',
    fig: "三種速度，十二秒",
  },
  {
    kicker: '1.10', title: "力度與奏法", sub: "多大聲；每個音如何開始與結束",
    body: `
      <p class="lede"><b>力度</b>說明音量大或小，永遠是相對於周圍的音樂而言。</p>
      ${tbl(['mark', "義大利文", 'meaning'], M.DYNAMICS.map(([m, it, en]) => [`<b><i>${m}</i></b>`, `<i>${it}</i>`, en]))}
      <ul>
        <li>漸變：<i>crescendo</i>（漸強）與 <i>decrescendo</i> 或 <i>diminuendo</i>（漸弱），以文字、縮寫（<i>cresc.</i>、<i>dim.</i>）或漸強漸弱線（&lt; &gt;）寫出。</li>
        <li>突變：<i>subito</i>（「突然」），如 <i>subito p</i>。<b>階梯式力度</b>在強與弱的段落之間直接跳換，沒有漸變，就像許多巴洛克音樂。</li>
        <li>單一音上的<b>力度重音</b>：<i>sf</i> 或 <i>sfz</i>（<i>sforzando</i>）。</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "{pp} C5q D5q E5q F5q | {f} G5q A5q G5q F5q | {p} E5w", play: true, bpm: 96, label: "標有 pianissimo、接著 forte、再 piano 的樂句" })}
      <p><b>奏法</b>是音如何開始（起音）與結束，以及相鄰音之間連接的程度：<b>圓滑線</b>或 <b>legato</b> 把它們平順地連起來；<b>staccato</b> 點讓它們短而分離；<b>tenuto</b> 線讓每個音保持完整時值；<b>重音記號</b>（&gt;）與更強的 <b>marcato</b>（^）讓音起得更重。<b>顫音</b>（tremolo）是同一音高的快速重複。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q' D5q' E5q' F5q' | G5q> F5q> E5q- D5q- | C5w", play: true, bpm: 100, label: "staccato、重音與 tenuto 的四分音符" })}
      <p>在圖形中，每個方塊的寬度是音持續多久，高度是起音多用力。</p>`,
    cam: { target: [ST.dynamics, 1.0, 0], az: -2, el: 6, dist: 46 }, lit: 'dyn', look: {}, scene: 'dynamics',
    fig: "強、弱，以及音如何開始",
  },
];

const f1 = x => x.toFixed(1);
export const PLATES = {
  keyboard: { text: "每個琴鍵都是一個音高。白鍵是七個字母名稱；每個黑鍵位於兩個相距一個全音的白鍵之間，並以兩者命名（C♯ 或 D♭）。兩個黑鍵與三個黑鍵的排列每個八度重複一次。", facts: () => [["每個八度的琴鍵數", "12（7 個白鍵，5 個黑鍵）"], ['shown', "C3 到 C6"]] },
  staff: { text: "五條線與四個間。每條線和每個間都是音階的一級；譜號決定哪個字母在哪個位置。", facts: () => [['lines', '5'], ['spaces', '4'], ['clef', "高音（G 譜號）"]] },
  cscale: { text: "C 大調只用白鍵。它的半音出現在白鍵之間沒有黑鍵的地方：E–F 與 B–C。", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : 'rest'], ['frequency', a.k >= 0 ? `${f1(T.freq(M.C_SCALE[a.k]))} Hz` : '–']]; } },
  treble: { text: "高音譜號或 G 譜號是一個風格化的 G，其捲曲處圍住它所命名的那條線：G4，即中央 C 上方的 G。用於較高的聲部與樂器（女高音、小提琴、長笛、鋼琴右手）。", facts: () => [['names', "G4（第二線）"], ['lines', M.LINES.treble.map(sh).join(' ')]] },
  bass: { text: "低音譜號或 F 譜號是一個風格化的 F，其兩個點夾住 F3，即中央 C 下方的 F。用於較低的聲部與樂器（男低音、大提琴、低音號、鋼琴左手）。", facts: () => [['names', "F3（第四線）"], ['lines', M.LINES.bass.map(sh).join(' ')]] },
  alto: { text: "C 譜號在其兩條曲線相會處標出中央 C。作為中音譜號，它位於中間線，也就是中提琴的譜號；移到第四線就成為次中音譜號。", facts: () => [["中音：中間線", 'C4'], ["次中音：第四線", 'C4'], ["中音譜表的線", M.LINES.alto.map(sh).join(' ')]] },
  walker: { text: "一個音高，三種讀法：它在譜表上的位置、它在科學音高記法中的名稱（字母、變音記號、八度），以及它的頻率。八度數字在每個 C 處加一。", facts: s => { const a = M.walkAt(s); return [['note', T.show(a.n)], ['frequency', `${f1(M.hz(a.n))} Hz`], ['staff', T.parse(a.n).dia >= T.parse('C4').dia && a.k < 5 ? 'treble' : 'bass']]; } },
  kb11: { text: "同一個音高作為琴鍵。中央 C 位於鋼琴鍵盤的中間附近；它是 C4。", facts: () => [["中央 C", `C4，${f1(T.freq('C4'))} Hz`], ['A4', `${M.A4_HZ} Hz`]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.d === 'w' ? 'whole' : v.d === 'h' ? 'half' : v.d === 'q' ? 'quarter' : v.d === 'e' ? 'eighth' : 'sixteenth',
    { text: `${v.name}持續${v.n === 1 ? "四個四分音符的拍" : `全音符的 1/${v.n}`}。它的休止符是相同長度的靜默。`, facts: () => [["在一個全音符中", `${v.n}`], ["拍（四分音符為一拍）", `${v.beats}`], ['dotted', `${v.beats * 1.5} beats`]] }])),
  kb13: { text: "十二個半音構成一個八度。E 與 F 之間，以及 B 與 C 之間，沒有黑鍵：這些白鍵相距一個半音。", facts: () => [["每個八度的半音數", '12'], ["白鍵間的半音", "E–F、B–C"]] },
  step: { text: "半音：從一個琴鍵到緊鄰的下一個。全音：兩個半音，跳過一個琴鍵。", facts: s => { const p = M.STEPS[M.stepAt(s).k]; return [['from', T.show(p.a)], ['to', T.show(p.b)], ["半音數", `${M.semis(p.a, p.b)}`], ['so', `${p.kind}音`]]; } },
  kb14: { text: "D 大調需要兩個黑鍵，F♯ 與 C♯，才能讓第 3–4 級與第 7–8 級之間保持半音。", facts: () => [['sharps', "F♯、C♯"]] },
  dscale: { text: "D 大調：從 D 到 D，每個字母一次，依大調的音程模式。它的兩個升記號就是調號。", facts: s => { const a = M.scaleAt(s); return [['note', T.show(M.SCALE[a.k])], ['degree', `${a.k % 7 + 1} (${T.DEGREES[a.k % 7]})`]]; } },
  pattern: { text: "大調音階的音程：全 全 半 全 全 全 半。半音在第 3 與第 4 級之間，以及第 7 與第 8 級之間。", facts: () => [['pattern', M.PATTERN.join(' ')], ["半音數", `${M.PATTERN.filter(x => x === 'H').length}`], ["全音數", `${M.PATTERN.filter(x => x === 'W').length}`]] },
  circle: { text: "順時針，每個調都比前一個高純五度，並增加一個升記號；逆時針，低五度，增加一個降記號。相鄰的調相差一個變音記號。", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['signature', SIG(k)], ["上行五度", T.keyName(M.CIRCLE[(M.CIRCLE.indexOf(k) + 1) % 12])]]; } },
  sig: { text: "調號依 F C G D A E B 的順序列出升記號，或依 B E A D G C F 的順序列出降記號，放在它們在該譜號中所處的線與間上。", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['accidentals', T.signature(k).map(a => sh(a + '4')).join(' ') || 'none']]; } },
  simple: { text: "單純拍子：一拍分成兩個相等的部分。2/4、3/4、4/4。", facts: () => [['example', '2/4'], ['beat', 'quarter'], ['division', "兩個八分音符"]] },
  compound: { text: "複合拍子：一拍分成三個。一拍是一個附點音符。6/8、9/8、12/8。", facts: () => [['example', '6/8'], ['beat', "附點四分音符"], ['division', "三個八分音符"]] },
  meter: { text: "拍子：分割、拍與小節一起脈動。強拍最強。", facts: s => { const m = M.meterAt(s).m; return [["拍號", m.ts], ['meter', `${m.kind} ${m.type}`], ['beats', `${m.beats}`]]; } },
  beats8: { text: "填滿四分音符一拍的四種常見方式。每一種加起來都是一拍。", facts: () => M.PATTERNS.simple.slice(0, 4).map(p => [p.map(v => (v.endsWith('.') ? 'dotted ' : '') + M.VALUES.find(x => x.d === v[0]).name).join(' + '), `${M.patternLen(p)} beat`]) },
  swing: { text: "搖擺：寫成均等的八分音符，演奏成長短。確切比例取決於風格與速度。", facts: () => [['written', "一拍的 ½ + ½"], ["搖擺（約）", "一拍的 ⅔ + ⅓"]] },
  ...Object.fromEntries(M.TEMPO_SHOW.map(t => [t.it, { text: `${t.it[0].toUpperCase() + t.it.slice(1)}，四分音符 = ${t.bpm}：每分鐘 ${t.bpm} 拍，每 ${(60 / t.bpm).toFixed(2)} 秒一拍。`, facts: () => [["每分鐘心跳次數", `${t.bpm}`], [`${M.RUN.tempo} 秒內的拍數`, `${M.tempoBeats(t.bpm)}`]] }])),
  dyn: { text: "隨時間變化的響度：pianissimo，漸強到 fortissimo，突然（subito）轉為 piano，再漸弱回到 pianissimo。高度是相對值，不是分貝。", facts: s => [['now', M.dynWord(M.U(s, 'dynamics'))]] },
  artic: { text: "奏法塑造每個音：legato 連接，tenuto 保持完整長度，staccato 縮短，重音與 marcato 起音更重。", facts: () => M.ARTIC.map(a => [a.name, a.len >= 0.95 ? "完整長度" : a.len < 0.5 ? 'short' : "稍微分開"]) },
};
