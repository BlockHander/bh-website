// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every voicing, numeral, interval and error comes from model.js (computed with ../theory.js); every score is
// drawn by ../score.js and plays. The voice-leading rules are the CED's (PIT-4, PIT-2, PIT-3, FOR-1) and the AP scoring
// guidelines' Definitions of Common Voice-Leading Errors (DCVLE).
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n);
const rn = M.rnHTML;
const prog = e => e.nums.map(rn).join('–');
// a four-voice (or soprano–bass) example on a grand staff: soprano and alto on the treble staff, tenor and bass on the
// bass staff; mark(v, i) → '!' (red) or '~' (blue) for voice v's note in chord i
function satb(e, { d = 'h', mark = () => '', under = e.nums, label, bpm = 60, time, over } = {}) {
  const n = e.chords[0].length, dur = i => e.durs?.[i] ?? d, bar = i => e.bars?.includes(i) ? ' |' : '';
  const line = v => e.chords.map((c, i) => c[v] + dur(i) + mark(v, i) + bar(i)).join(' ');
  const staves = n === 4 ? [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }]
    : [{ clef: 'treble', voices: [{ notes: line(0) }] }, { clef: 'bass', voices: [{ notes: line(1) }] }];
  return score({ staves, key: e.key, time, under, over, play: true, bpm, label: label ?? `${e.keyName}中的${prog(e).replace(/<[^>]+>/g, '')}，${n === 4 ? "四個聲部" : "女高音與低音"}` });
}
const pairMark = (e, err) => { const vs = err.voices.split('').map(v => 'SATB'.indexOf(v)); return (v, i) => vs.includes(v) ? '!' : ''; };
const tendMark = e => (v, i) => { const t = e.tend.find(x => x.v === v && (x.at === i || x.at + 1 === i)); return t ? (t.kind === 'seventh' ? '!' : '~') : ''; };
const P = M.PHRASE, CP = M.CP, [EA0, , , , EA4] = M.ERRORS_A, [, EB1, EB2] = M.ERRORS_B;
const [PAC, IAC, IAC6, PIC] = M.CAD_A, [HC, PHC, PC, DC] = M.CAD_B, [S0, S1, S2] = M.SEVENTH, [I65, I43, I42] = M.INV_A, [LT7, LT43, LTH] = M.INV_B;
const cpE = { key: M.CP_KEY, keyName: T.keyName(M.CP_KEY), chords: CP.chords, nums: CP.nums };
const motE = { key: 'C', keyName: "C 大調", chords: M.MOTIONS.flatMap(m => m.chords), nums: M.MOTIONS.flatMap(m => [m.name, '']), bars: [1, 3, 5] };
const ivText = e => e.ivs ? e.ivs.map(i => `${i.gen}`) : null;

export const PAGES = [
  {
    kicker: "第 4 章", title: "和弦功能、終止式與樂句", sub: "對位與四聲部的聲部進行",
    body: `
      <p class="lede">聖詠中的一個和弦，是同時響起的四條旋律：女高音、次女高音（alto）、次中音（tenor）與低音。<b>聲部進行</b>是指隨著和聲改變，每條旋律如何移動到它的下一個音。</p>
      <p>圖形播放 ${P.keyName} 中的一個樂句：${prog(P)}。每個聲部滑向它的下一個音高並留下它的音；連桿把每個聲部的音連成一條線，而女高音的線，即旋律，是藍色的。</p>
      ${satb(P, { label: `${P.keyName} 中的四聲部樂句：${P.nums.join(', ')}` })}
      <p>和弦各有任務。${rn('I')} 是<b>主和弦</b>，家；${rn('IV')} 是<b>屬前和弦</b>，引向別處；${rn('V')} 是<b>屬和弦</b>，拉回主和弦。樂句以原位的 V–I 結束，女高音是 ${deg(1)}：這是<b>完全正格終止</b>，最強的結束方式。</p>
      <p>本章遵循 18 世紀聲部寫作的慣例（巴赫聖詠的風格）：先是兩個聲部，女高音對低音；接著是四個聲部，包含間距、重複與移動的規則；然後是和聲功能與結束樂句的終止式；最後是七和弦，其傾向音必須解決。</p>
      <p>考試中這些技能會被直接測驗：根據數字低音和羅馬數字寫出四個聲部，為旋律加上低音線，記下你所聽到的和弦進行的女高音與低音，以及找出聲部進行的錯誤。每個錯誤都有公布的扣分，本章以紅色標出每一個。</p>`,
    cam: { target: [ST.phrase, 2.6, 0], az: -4, el: 8, dist: 58 }, lit: 'chorale', look: {}, scene: 'phrase',
    fig: "四個聲部，一個樂句",
  },
  {
    kicker: '4.1', title: "聲部進行與進行方向", sub: "平行、同向、斜向、反向",
    body: `
      <p class="lede">聲部進行描述每個聲部如何從一個和弦移動到下一個和弦。它應該正確地拼寫、排列間距並重複每個和弦，讓每條線保持流暢，讓各聲部保持獨立，並依該風格的期待解決傾向音（和弦七音級進下行）。</p>
      <p>在任何兩個聲部之間，從一個和弦到下一個和弦的移動屬於四種進行之一：</p>
      <ul>
        <li><b>平行</b>：兩個聲部朝同一方向移動相同的旋律音程。</li>
        <li><b>同向</b>：兩者朝同一方向移動，但音程不同。</li>
        <li><b>斜向</b>：一個聲部保持原音，另一個移動。</li>
        <li><b>反向</b>：兩個聲部朝相反方向移動。</li>
      </ul>
      ${satb(motE, { label: "C 大調中的女高音與低音：平行、同向、斜向與反向進行" })}
      <p>圖形從相同的 C 大調音響開始（${sh(M.MOTIONS[0].b[0])}之上的 ${sh(M.MOTIONS[0].s[0])}，十度），並移動兩個聲部；箭頭顯示各自往哪個方向走。</p>
      <p>反向與斜向進行讓各聲部聽起來最獨立。平行進行在三度、六度與十度中沒問題，但外聲部之間的進行應有變化：平行三度或平行六度連續不得超過三個。平行的<i>完全</i>音程，五度與八度，是錯誤（4.2）：兩個聲部融為一體。</p>`,
    cam: { target: [ST.motion + 0.4, 2.8, 0], az: -4, el: 8, dist: 40 }, lit: 'motion', look: {}, scene: 'motion',
    fig: "四種進行",
  },
  {
    kicker: '4.1', title: "女高音–低音對位", sub: "先寫好兩個優良的外聲部",
    body: `
      <p class="lede">女高音與低音是聽者聽得最清楚的聲部：上方是旋律，下方是和聲的基礎。聲部寫作從一對強健的外聲部開始。</p>
      ${satb(cpE, { d: 'q', over: CP.ivs.map(i => `${i.gen}`), label: `${T.keyName(M.CP_KEY)} 中的女高音與低音，每一拍標出低音之上的音程`, bpm: 72 })}
      <p>譜表上方是每一拍兩個聲部之間的音程，複合音程化為單純音程（十度算作 3 度）。慣例如下：</p>
      <ul>
        <li><b>旋律。</b>上方聲部多半級進。它們的旋律音程是大小二度與三度、純四度與純五度：沒有增音程或減音程，也沒有大於五度的音程。</li>
        <li><b>和聲。</b>音對音，外聲部構成協和音程：三度、六度與十度，並以完全五度與八度增添變化。低音之上的四度只在四六型態中可行（終止、鄰音或經過）。</li>
        <li><b>獨立性。</b>變化進行方式，多用反向進行。同兩個聲部之間，一個完全五度或八度不得進行到另一個同類的音程，不論是平行或反向。</li>
        <li>女高音或低音中的<b>導音</b>絕不重複，並級進上行解決到主音。</li>
        <li><b>半音階音</b>在上下文中沒問題，但要避免<b>對斜</b>：未變化的音（F）在一個聲部中，緊接著在另一個聲部出現它的變化形式（F♯）。</li>
      </ul>
      <p>這一對聲部的音程是 ${CP.ivs.map(i => i.gen).join(', ')}，其進行是 ${[...new Set(CP.motions)].join(', ')}。它以 ${deg(2)}–${deg(1)} 在 ${deg(5)}–${deg(1)} 之上結束：${CP.cad.name}終止。</p>`,
    cam: { target: [ST.cp + 1.5, 2.6, 0], az: -3, el: 6, dist: 84 }, lit: 'cpsop', look: {}, scene: 'cp',
    fig: "兩個聲部，逐個音程",
  },
  {
    kicker: '4.1', title: "低音線、暗示的和聲與樂句", sub: "低音線透露了和弦的什麼；樂句在哪裡結束",
    body: `
      <p class="lede">低音線，尤其是在旋律之下的，暗示完整的和弦。羅馬數字為它們命名，並用阿拉伯數字表示轉位；一個分析只有在每個音都能用它所命名的和弦來解釋時才是正確的。</p>
      ${satb(cpE, { d: 'q', label: `同樣的女高音與低音，以及它們所暗示的和聲`, bpm: 72 })}
      <p>在上面這一對聲部之下，${CP.b.map((n, i) => `${T.show(n, false)} (${rn(CP.nums[i])})`).join(', ')}：每一拍的女高音音符都屬於低音所暗示的和弦。為了讓所暗示的和弦進行保持有力：</p>
      <ul>
        <li>主、上主、下屬與屬三和弦（${rn('I')}、${rn('ii')}、${rn('IV')}、${rn('V')}）就足以構成可接受的和弦進行。</li>
        <li>只在從強拍到弱拍時，才以相同的位置重複和弦（樂句可以從弱拍的重複開始）。</li>
        <li>低音的跳進比上方聲部多。允許的跳進：三度、純四度與純五度、六度與八度，以及能解決的下行減五度。八度跳進之後要改變方向；同方向的兩個跳進必須勾勒出三和弦。要平衡級進與跳進、上行與下行。</li>
        <li>重複的低音音符在強拍開始（除非在樂句開頭，或用於掛留音）。</li>
        <li>節奏：在聖詠中，低音多半以四分音符進行，夾雜一些二分音符與八分音符。4/4 的低音全是二分音符並不典型。</li>
      </ul>
      <p>音樂由<b>樂句</b>組成，即完整的樂思，以<b>終止式</b>結束，終止式是為音樂加上標點的休止點。四小節與八小節的樂句是常態。低音線在每個樂句結尾都暗示一個終止，而最後一個必須是完全正格終止（4.3）。</p>
      <p>做和聲聽寫時，女高音要寫在準確的八度；低音寫錯一個八度是可以接受的。你寫的每個音都必須在你的羅馬數字中得到說明。</p>
      ${listen(CP.b.map(n => n + 'q').join(' '), { bpm: 72, text: "單獨播放低音線" })}`,
    cam: { target: [ST.cp + 1.5, 1.6, 0], az: 3, el: 10, dist: 80 }, lit: 'cpbass', look: {}, scene: 'cp',
    fig: "低音暗示了和弦",
  },
  {
    kicker: '4.2', title: "四個聲部：SATB", sub: "音域、間距、密集排列與開放排列",
    body: `
      <p class="lede">各條線依其所在位置命名：由高到低是<b>女高音、次女高音、次中音與低音</b>（SATB）。聖詠和聲與數字低音練習都以這種四聲部織體寫作。</p>
      <p>在大譜表上，女高音與次女高音共用高音譜表（女高音符桿向上，次女高音向下），次中音與低音共用低音譜表（次中音向上，低音向下）。每個聲部都保持在自己的音域內：</p>
      ${tbl(['voice', 'range'], 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(sh).join('–')]))}
      <p>在這些音域之內，作曲者可以自由分配和弦音，這使同一個和弦有許多種<b>排列法</b>。兩條規則支配它們：</p>
      <ul>
        <li><b>間距。</b>相鄰的上方聲部（女高音–次女高音、次女高音–次中音）最多相距一個八度。次中音與低音可以相距更遠。</li>
        <li><b>順序。</b>保持女高音高於次女高音，高於次中音，高於低音：不得有<b>聲部交叉</b>。</li>
      </ul>
      <p>在<b>密集排列</b>中，三個上方聲部盡可能靠近，也就是在相鄰聲部之間放不下任何其他和弦音。其餘任何間距都是<b>開放排列</b>。圖形以兩種方式顯示 C 調的 ${rn('I')}，相鄰上方聲部之間的間隔以藍色標示。</p>
      ${satb({ key: 'C', keyName: "C 大調", chords: M.SPACING.map(e => e.chords[0]), nums: ['I', 'I'] }, { under: M.SPACING.map(e => e.name), label: "C 大調的密集排列，然後是開放排列" })}`,
    cam: { target: [ST.ranges + 0.6, 2.8, 0], az: -4, el: 8, dist: 56 }, lit: 'ranges', look: {}, scene: 'ranges',
    fig: "四個音域，兩種間距",
  },
  {
    kicker: '4.2', title: "拼寫與重複", sub: "四個聲部，三個和弦音",
    body: `
      <p class="lede">三和弦有三個音，而聖詠有四個聲部，所以其中一個和弦成員要<b>重複</b>。重複哪一個是慣例問題，而導音與和弦七音絕不能是被重複的那一個。</p>
      <p>先正確地拼寫每個和弦，包含它需要的所有變音記號：在小調中，${rn('V')} 與 ${rn('viio')} 需要升高的導音，而調號並未提供。然後重複：</p>
      <ul>
        <li>在三和弦中，只要聲部進行允許，就重複<b>根音</b>。當這樣進行得更好時，可以重複三音或五音。</li>
        <li>永遠重複<b>非傾向音</b>：絕不重複導音，絕不重複和弦七音。</li>
        <li>在<b>四六</b>和弦中，重複低音。</li>
        <li>如果原位七和弦省略了五音，就重複根音。</li>
        <li>在完整的原位 V7 之後，主和弦可以有三個根音與一個三音，而沒有五音。</li>
      </ul>
      <p>原位三和弦可以省略五音（絕不是三音）。每個轉位和弦都完整拼寫。</p>
      ${satb({ key: 'C', keyName: "C 大調", chords: M.DOUBLING.map(e => e.chords[0]), nums: M.DOUBLING.map(e => e.nums[0]) }, { d: 'w', mark: (v, i) => M.tendency(M.DOUBLING[i], M.DOUBLING[i].chords[0][v]) ? '~' : M.DOUBLING[i].count[M.DOUBLING[i].members[v]] > 1 ? '!' : '', bpm: 50, label: "C 大調的六個和弦，重複音為紅色，傾向音為藍色" })}
      <p>在圖形中，每個聲部落入它所唱的和弦成員的格子。容納兩個聲部的格子（紅色）就是被重複的成員；藍色符號是傾向音，永遠單獨在自己的格子裡。</p>
      ${tbl(['chord', "排列法（S A T B）", 'members'], M.DOUBLING.map(e => [rn(e.nums[0]), e.chords[0].map(sh).join(' '), M.MEMBERS.map((m, i) => e.count[i] ? `${m}${e.count[i] > 1 ? ` ×${e.count[i]}` : ''}` : '').filter(Boolean).join(', ')]))}`,
    cam: { target: [ST.doubling + 0.6, 3.0, 0], az: -4, el: 10, dist: 52 }, lit: 'members', look: {}, scene: 'doubling',
    fig: "聲部進入和弦成員",
  },
  {
    kicker: '4.2', title: "平行五度與八度", sub: "完全音程不得在相同的聲部之間重複",
    body: `
      <p class="lede">如果兩個聲部構成完全五度，它們必須進行到不是另一個完全五度的某個音程；八度或同度也一樣。連續兩個完全協和音程，會讓各聲部聽起來像一個聲部，聲部線條就消失了。</p>
      <p>這條規則涵蓋三種情況，每一種在考試中都是 0 分的連接：</p>
      <ul>
        <li><b>平行五度與八度</b>：同一個完全音程，一個和弦接一個和弦，各聲部朝同一方向移動。</li>
        <li><b>反向進行的五度與八度</b>：以相反方向移動而到達同一個音程（五度到十二度，八度到十五度）。</li>
        <li><b>逐拍</b>的五度與八度：在相繼的拍上，即使中間隔著一個和弦。</li>
      </ul>
      ${satb(EA0, { mark: pairMark(EA0, EA0.errors[0]), label: `${EA0.nums.join(' to ')}，次中音與低音之間有平行五度` })}
      <p>上面，${prog(EA0)} 中次中音與低音兩度出現五度，${EA0.chords.map(c => `${T.show(c[2])} over ${T.show(c[3])}`).join(', then ')}。修正（圖形中最後一個）把共同音 ${T.show(EA4.chords[0][0], false)} 保留在女高音聲部，並讓次女高音與次中音級進到新和弦的最近音，這樣次中音到達低音之上的三度，而不是五度：</p>
      ${satb(EA4, { label: `${EA4.nums.join(' to ')}，沒有平行進行` })}
      <p>三個習慣可防止大多數平行進行：把共同音保留在同一聲部；讓上方聲部級進到最近的和弦音；並讓它們與低音反向進行。完全五度可以進行到減五度，而兩個聲部都不動、保持的五度不算平行。</p>
      <p>圖形以理論程式碼檢查本書每個排列法的同樣方式，檢查每個範例：比較兩個和弦中的每一對聲部。${M.ERRORS_A.filter(e => e.errors.length).map(e => `${e.name}: ${e.errors.map(M.errText).join(', ')}`).join('; ')}。</p>`,
    cam: { target: [ST.errorsA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errA', look: {}, scene: 'errorsA',
    fig: "平行進行，已標出",
  },
  {
    kicker: '4.2', title: "隱伏五度、聲部重疊、聲部交叉與間距", sub: "每個連接上的其他檢查",
    body: `
      <p class="lede">Beyond parallels, a handful of other errors cost points on the exam (each 1 of 2 points for the connection, unless otherwise noted).</p>
      <ul>
        <li><b>Hidden (direct) fifths and octaves.</b> The outer voices move in similar motion into a perfect fifth or octave. Acceptable when the soprano moves by step; an error when the soprano leaps.</li>
        <li><b>Unequal fifths.</b> A diminished fifth moving to a perfect fifth. Rising, it is allowed only between upper voices passing from I to I<sup>6</sup> (I–V<sup>4</sup><sub style="margin-left:-.55em">3</sub>–I<sup>6</sup>, I–vii°<sup>6</sup>–I<sup>6</sup>); falling, it is allowed between upper voices; with the bass, never. A perfect fifth may always move to a diminished one. The diminished fifth's natural resolution is inward, to a third.</li>
        <li><b>Overlapping voices.</b> A voice moves past where its neighbour just was: the lower voice above the upper voice's previous note, or the upper below the lower's.</li>
        <li><b>Crossed voices</b>, within one chord: a lower voice above a higher one.</li>
        <li><b>Spacing</b>: more than an octave between adjacent upper voices.</li>
        <li><b>Melodic leaps</b> that are augmented (an augmented second), a tritone, or larger than a fifth in an upper voice: 0 points.</li>
      </ul>
      ${satb(EB1, { mark: pairMark(EB1, EB1.errors[0]), label: `${EB1.nums.join(' to ')}：隱伏八度，女高音向上跳進到與低音成八度` })}
      <p>Above, soprano and bass rise together into an octave, ${EB1.chords.map(c => `${T.show(c[0], false)}/${T.show(c[3], false)}`).join(' to ')}, the soprano by leap: hidden octaves. Below, the alto leaps up to ${T.show(EB2.chords[1][1])}, above the note the soprano just sang (${T.show(EB2.chords[0][0])}): overlapping voices.</p>
      ${satb(EB2, { mark: pairMark(EB2, EB2.errors[0]), label: `${EB2.nums.join(' to ')}：次女高音與女高音重疊` })}
      <p>The figure runs five examples, each with exactly one error: ${M.ERRORS_B.map(e => e.name).join(', ')}.</p>`,
    cam: { target: [ST.errorsB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errB', look: {}, scene: 'errorsB',
    fig: "隱伏五度、聲部重疊、聲部交叉",
  },
  {
    kicker: '4.3', title: "和聲進行與功能", sub: "主、屬前、屬；和聲節奏",
    body: `
      <p class="lede">當音樂的音高圍繞一個中心音（主音）組織，且其他每個音都以固定的層級與它相關時，這樣的音樂就是<b>調性</b>音樂。這是約 1650 到 1900 年西方音樂的體系，即<b>共同實踐時期</b>，也是此後許多流行、民謠與爵士音樂的體系。</p>
      <p><b>和聲進行</b>是一段樂段之下的和弦序列，以羅馬數字寫出（用阿拉伯數字表示轉位）。在調性音樂中，每個和弦都有一個<b>功能</b>，即它在和聲進行中的角色：</p>
      ${tbl(['function', "和弦（大調）", 'role'], [["主（T）", M.FN_TILES.T.map(rn).join(', '), "穩定，家"], ["屬前（PD）", M.FN_TILES.PD.map(rn).join(', '), "通往屬和弦"], ["屬（D）", M.FN_TILES.D.map(rn).join(', '), "緊張，解決到主和弦"]])}
      <p>最基本的和聲進行，即確立一個調的那個，是<b>主–屬–主</b>。加入屬前和弦後，就成為樂句模型 T–PD–D–T。圖形中的符號在 ${M.FN_PATH.map(rn).join('–')} 之間跳躍。</p>
      <p>共同實踐時期的和聲進行遵循這些規範。違反它們，如 V 到 IV（在某些流行音樂中很常見），稱為<b>逆進行</b>，應避免。</p>
      <p><b>和聲節奏</b>是和弦改變的速率。下面，和弦每小節改變一次，然後在第三小節改變兩次：和聲節奏朝終止加快，這是常見的情況。</p>
      ${satb(M.HR, { time: '4/4', label: `C 大調中的${M.HR.nums.join(', ')}：每小節一個和弦，然後兩個` })}`,
    cam: { target: [ST.function, 0.4, 0], az: -3, el: 8, dist: 56 }, lit: 'fnpath', look: {}, scene: 'function',
    fig: "主、屬前、屬",
  },
  {
    kicker: '4.3', title: "正格終止", sub: "V 到 I：完全與不完全",
    body: `
      <p class="lede"><b>終止式</b>是結束樂句的休止點，由少數幾種標準和弦公式構成。終止式有<b>結束感強的</b>（完全正格、變格）和<b>結束感弱的</b>（半、不完全正格、阻礙）。</p>
      <ul>
        <li><b>完全正格終止</b>（PAC）：V（或 V7）到 I，兩者皆為原位，結尾時女高音為 ${deg(1)}。這是最強的結束；一首樂曲的最後終止必須是這一種。</li>
        <li><b>不完全正格終止</b>（IAC）：同樣是 V 到 I，但其中一個和弦為轉位，或女高音結束在 ${deg(3)} 或 ${deg(5)}。</li>
      </ul>
      ${satb(PAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `${PAC.keyName} 中的完全正格終止` })}
      ${satb(IAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `${IAC.keyName} 中的不完全正格終止，女高音結束在第 ${IAC.sopDeg} 級音` })}
      <p>第二個以 ${deg(IAC.sopDeg)} 在頂端結束，而圖形中的第三個 ${prog(IAC6)} 把屬和弦放在第一轉位：兩者都是不完全的。聽聽它們聽起來結束感弱了多少。</p>
      <p>小調的樂曲可以用大調主和弦結束：<b>皮卡第三度</b>，升高的三音（${PIC.keyName} 中的 ${T.show(PIC.chords[1][1], false)}）提升最後一個和弦。</p>
      ${satb(PIC, { mark: (v, i) => i === 1 && v === 1 ? '!' : '', label: `${PIC.keyName} 中的皮卡第三度：V 到大調的 I` })}`,
    cam: { target: [ST.cadA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadA', look: {}, scene: 'cadA',
    fig: "V 到 I",
  },
  {
    kicker: '4.3', title: "半終止、變格終止與阻礙終止", sub: "結束在 V；IV 到 I；V 到 vi",
    body: `
      <p class="lede">其他終止式要麼在主和弦之前停下，要麼以另一種方式到達它。</p>
      <ul>
        <li><b>半終止</b>（HC）：樂句結束在 V，由任何和弦（${rn('I')}、${rn('IV')}、${rn('ii6')}……）進入。它聽起來像一個問句。</li>
        <li><b>弗里幾亞半終止</b>：在小調中，${rn('iv6')}–${rn('V')}。低音下行半音，${deg(6)} 到 ${deg(5)}，而女高音上行。</li>
        <li><b>變格終止</b>（PC）：${rn('IV')}–${rn('I')}（小調為 ${rn('iv')}–${rn('i')}），常加在完全正格終止之後：就是聖詠的「阿們」結尾。它的結束感很強。</li>
        <li><b>阻礙終止</b>（DC）：${rn('V')} 進行到 ${rn('vi')}（小調為 ${rn('VI')}）而不是 ${rn('I')}。導音仍然上行到主音，在這裡主音是 ${rn('vi')} 的三音，所以那個三音被重複；其他上方聲部下行。</li>
      </ul>
      ${satb(HC, { mark: (v, i) => i === 1 ? '!' : '', label: `${HC.keyName} 中的半終止` })}
      ${satb(PHC, { mark: (v, i) => v === 3 ? '~' : '', label: `${PHC.keyName} 中的弗里幾亞半終止` })}
      ${satb(PC, { label: `${PC.keyName} 中的變格終止` })}
      ${satb(DC, { mark: (v, i) => i === 1 && v === 1 ? '~' : '', label: `${DC.keyName} 中的阻礙終止` })}
      <p>在這六種中，只有完全正格終止與變格終止的結束感強。終止式標示樂句的結尾，而樂句結束的方式塑造一首樂曲的曲式。</p>`,
    cam: { target: [ST.cadB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadB', look: {}, scene: 'cadB',
    fig: "半、變格、阻礙",
  },
  {
    kicker: '4.4', title: "四聲部的七和弦", sub: "V7：拼寫、重複、省略的五音",
    body: `
      <p class="lede">七和弦有四個音，剛好給四個聲部，所以不需要重複任何音，除非省略了五音。</p>
      <ul>
        <li>原位屬七和弦的<b>五音</b>，若有助於聲部進行，可以省略；那麼就重複根音。絕不省略三音或七音。</li>
        <li>轉位的七和弦永遠是完整的（4.5）。</li>
        <li>絕不重複傾向音：導音或和弦七音。</li>
      </ul>
      <p>原位的 V7 到 I 有一個內建的取捨。當七音下行到 ${deg(3)}、導音上行到 ${deg(1)} 時，<b>完整</b>的 V7 導向<b>不完整</b>的 I（三個根音與一個三音），而<b>不完整</b>的 V7（重複根音，沒有五音）導向完整的 I。</p>
      ${satb(S0, { mark: tendMark(S0), label: `${S0.keyName}中的${S0.nums.join(', ')}：不完整的 V7 到完整的 I` })}
      ${satb(S1, { mark: tendMark(S1), label: `${S1.keyName}中的${S1.nums.join(', ')}：完整的 V7 到不完整的 I` })}
      <p>在這些樂譜和圖形中，七音及其解決為紅色，導音及其解決為藍色。${S0.tend.map(t => `${t.kind}${T.show(t.from, false)}進行到${T.show(t.to, false)}`).join('; ')}。</p>`,
    cam: { target: [ST.seventh, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "V7 到 I",
  },
  {
    kicker: '4.4', title: "七音的進入與解決", sub: "以共同音或級進進入；級進下行離開",
    body: `
      <p class="lede">和弦七音是不協和音，這種風格在兩側都小心處理它：聲部如何到達它，以及它接著去哪裡。</p>
      <ul>
        <li>以共同音<b>進入</b>它（該音從前一個和弦保留，即預備好的七音）或級進進入。如果兩者都不行，可以用上行跳進，或少見的下行三度跳進。下行四度或更大的跳進進入七音要扣分。</li>
        <li>將它級進下行<b>解決</b>。未解決的七音，或以其他方式解決的，是 0 分的連接。</li>
        <li>兩個例外：在 ${rn('I')}–${rn('V43')}–${rn('I6')} 中，七音可以級進上行，與低音形成平行十度；以及七音可以保持到下一個和弦才下行（如從 ${rn('ii7')} 到終止四六）。</li>
      </ul>
      ${satb(S2, { mark: tendMark(S2), label: `${S2.keyName}中的${S2.nums.join(', ')}：七音以共同音預備` })}
      <p>上面，${rn('V7')} 的七音 ${T.show(S2.sevenths[0].from, false)} 已經在 ${rn('IV')}（${M.VOICE_NAMES['SATB'[S2.sevenths[0].v]]} 中）發聲，並下行到 ${T.show(S2.sevenths[0].to, false)}。</p>
      <p>外聲部中的導音必須上行到主音。在內聲部中，它可以改為下行到 ${deg(5)}，使主和弦完整。</p>
      ${satb(M.V43_UP, { mark: tendMark(M.V43_UP), label: `${M.V43_UP.keyName}中的${M.V43_UP.nums.join(', ')}：女高音聲部的七音上行` })}
      <p>例外：女高音為 ${M.V43_UP.chords.map(c => T.show(c[0], false)).join('–')}，低音為 ${M.V43_UP.chords.map(c => T.show(c[3], false)).join('–')}，七音在兩個主和弦之間上行。</p>`,
    cam: { target: [ST.seventh + 0.4, 3.4, 0], az: 4, el: 10, dist: 44 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "七音下行",
  },
  {
    kicker: '4.5', title: "轉位的屬七和弦", sub: "V65、V43、V42：級進的低音",
    body: `
      <p class="lede">轉位的七和弦讓低音在和弦之間級進，所以它們出現在較長的和聲進行中。進入與離開它們的聲部進行很流暢，跳進很少或沒有。</p>
      ${tbl(['figure', 'bass', "通常的解決"], [[rn('V65'), `三音，${deg(7)}（導音）`, `上行到 ${deg(1)}：${rn('I')}`], [rn('V43'), `五音，${deg(2)}`, `到 ${deg(1)} 或 ${deg(3)}：${rn('I')} 或 ${rn('I6')}`], [rn('V42'), `七音，${deg(4)}`, `下行到 ${deg(3)}：${rn('I6')}`]])}
      <p>轉位的七和弦完整拼寫，四個音都有。它們的傾向音各出現一次，絕不重複，並依其傾向解決：七音下行一級，導音上行。</p>
      ${satb(I65, { mark: tendMark(I65), label: `${I65.keyName}中的${I65.nums.join(', ')}` })}
      ${satb(I43, { mark: tendMark(I43), label: `${I43.keyName}中的${I43.nums.join(', ')}` })}
      ${satb(I42, { mark: tendMark(I42), label: `${I42.keyName}中的${I42.nums.join(', ')}` })}
      <p>在 ${rn('V42')} 中七音在低音，所以低音必須下行：${T.show(I42.chords[1][3], false)} 到 ${T.show(I42.chords[2][3], false)}，這就是 ${rn('V42')} 進行到 ${rn('I6')} 的原因。在 ${rn('V65')} 中導音在低音，是外聲部，所以低音必須上行到主音。</p>`,
    cam: { target: [ST.invA, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invA',
    fig: "V7 的三種轉位",
  },
  {
    kicker: '4.5', title: "導音七和弦", sub: "vii°7 與 viiø7",
    body: `
      <p class="lede">建在導音上的七和弦有兩種形式：<b>減七和弦</b>（${rn('viio7')}）與<b>半減七和弦</b>（${rn('viiø7')}）。在小調中，因導音升高而為減七和弦；在大調中則為半減七和弦（大調中的減七和弦是向小調借來 ${tex.inline('\\flat\\hat{6}')}）。</p>
      ${tbl(['key', 'chord', 'notes', 'quality'], [[LT7.keyName, rn('viio7'), T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LT7.key, 'viio7').quality]], [LTH.keyName, rn('viiø7'), T.roman(LTH.key, 'viiø7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LTH.key, 'viiø7').quality]]])}
      <p>它有兩種功能：</p>
      <ul>
        <li><b>屬功能</b>：它代替 V 或 V7。它是沒有根音的 V7：在 ${LT7.keyName} 中，${T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' ')} 與 V7（${T.roman(LT7.key, 'V7').names.map(n => T.show(n + '4', false)).join(' ')}）共有三個音。</li>
        <li><b>主和弦的延長</b>：在兩個主和弦之間，以級進的聲部進行，如 ${rn('i')}–${rn('viio43')}–${rn('i6')}。</li>
      </ul>
      ${satb(LT7, { mark: tendMark(LT7), label: `${LT7.keyName}中的${LT7.nums.join(', ')}` })}
      ${satb(LT43, { mark: tendMark(LT43), label: `${LT43.keyName}中的${LT43.nums.join(', ')}` })}
      <p>像屬和弦一樣解決它：根音（導音）上行到主音，七音級進下行，而它的減五度向內縮為三度。所有轉位都完整拼寫，傾向音不重複。</p>
      <p>在 ${rn('viiø7')}–${rn('I')} 中，注意 ${deg(2)} 與 ${deg(6)}：如果 ${deg(6)} 位於 ${deg(2)} 上方五度，而兩者都下行到 ${deg(5)} 與 ${deg(1)}，就會形成平行五度。改為將 ${deg(2)} 上行到 ${deg(3)}。</p>
      ${satb(LTH, { mark: tendMark(LTH), label: `${LTH.keyName}中的${LTH.nums.join(', ')}` })}`,
    cam: { target: [ST.invB, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'ltsev', look: {}, scene: 'invB',
    fig: "導音七和弦",
  },
];

const names = e => e.chords.map(c => c.map(n => T.show(n, false)).join(' ')).join(' → ');
export const PLATES = {
  chorale: { text: `四個聲部經過${P.keyName}中的${prog(P)}。每個聲部移動到下一個和弦的最近音；女高音上行${P.chords.map(c => T.show(c[0], false)).join('–')}到主音。`, facts: () => [['progression', P.nums.join(' – ')], ['functions', P.fns.join(' – ')], ['cadence', P.cad.name], ['errors', `${P.errors.length}`]] },
  motion: { text: "兩個聲部從一個和弦移動到下一個和弦：平行（同方向、同音程）、同向（同方向）、斜向（一個保持）、反向（相反方向）。", facts: s => { const m = M.pick(s, 'motion', M.MOTIONS).ex; return [['motion', m.name], ['soprano', m.s.map(n => T.show(n)).join(' → ')], ['bass', m.b.map(n => T.show(n)).join(' → ')], ['intervals', m.ivs.map(i => i.long).join(' → ')]]; } },
  cpsop: { text: "女高音：多半級進，少數三度或四度的跳進，結束於 2̂–1̂。", facts: () => [['notes', CP.s.map(n => T.show(n)).join(' ')], ["低音之上的音程", CP.ivs.map(i => i.gen).join(' ')]] },
  cpbass: { text: "低音線：跳進比女高音多（這裡是四度），而且每個音都是所暗示和弦的根音或低音。", facts: () => [['notes', CP.b.map(n => T.show(n)).join(' ')], ['implies', CP.nums.join(' ')], ['cadence', CP.cad.name]] },
  voicing: { text: "同一個主和弦，密集排列（上方聲部盡可能靠近）與開放排列。", facts: () => M.SPACING.map(e => [e.name, e.chords[0].map(n => T.show(n)).join(' ')]) },
  ranges: { text: "每個聲部保持在自己的音域內；上方聲部與相鄰聲部相距不超過一個八度。", facts: () => 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(n => T.show(n)).join('–')]) },
  dchord: { text: "譜表上的和弦，被重複的成員為紅色，傾向音為藍色。", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['chord', `C 調中的${e.nums[0]}`], ["S A T B", e.chords[0].map(n => T.show(n)).join(' ')]]; } },
  members: { text: "每個聲部落入它所唱成員的格子。一格中有兩個聲部就是重複；傾向音（藍色）絕不重複。", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['rule', e.name], ...M.MEMBERS.map((m, i) => [m, `${e.count[i]}`]).filter(r => r[1] !== '0')]; } },
  errA: { text: "兩個和弦中的每一對聲部都被比較。同一個完全五度或八度出現兩次，且聲部已經移動，不論同向或反向，都是錯誤。", facts: s => { const e = M.pick(s, 'errorsA', M.ERRORS_A).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ') || 'none']]; } },
  errB: { text: "其他檢查：外聲部中的隱伏五度與八度、聲部重疊、聲部交叉、間距。", facts: s => { const e = M.pick(s, 'errorsB', M.ERRORS_B).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ')]]; } },
  fnT: { text: "主功能：I，以及與它共有音的和弦（vi、iii）。穩定。", facts: () => [['chords', M.FN_TILES.T.join(', ')]] },
  fnPD: { text: "屬前功能：IV 與 ii，通往屬和弦。", facts: () => [['chords', M.FN_TILES.PD.join(', ')]] },
  fnD: { text: "屬功能：V、V7 與 vii°，都含有導音，導音拉向主音。", facts: () => [['chords', M.FN_TILES.D.join(', ')]] },
  fnpath: { text: "一個樂句經過各個功能：主、屬前、屬、主。從 D 回到 PD（V 到 IV）是逆進行。", facts: s => { const f = M.fnAt(s), n = M.FN_PATH[f.k]; return [['chord', n], ['function', M.FN_NAMES[M.fnOf(n)]], ['path', M.FN_PATH.map(M.fnOf).join(' ')]]; } },
  cadA: { text: "正格終止：V 到 I。兩者皆為原位且女高音結束於 1̂ 時為完全；否則為不完全。", facts: s => { const e = M.pick(s, 'cadA', M.CAD_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ["女高音結束於", `${e.sopDeg}̂`]]; } },
  cadB: { text: "半（結束在 V）、弗里幾亞半（小調的 iv6–V）、變格（IV–I）與阻礙（V–vi）終止。", facts: s => { const e = M.pick(s, 'cadB', M.CAD_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ['conclusive', e.cad.conclusive ? 'yes' : 'no']]; } },
  v7: { text: "屬七和弦解決：七音級進下行，導音上行到主音。", facts: s => { const e = M.pick(s, 'seventh', M.SEVENTH).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  inv: { text: "V65、V43 與 V42：完整，每一個的低音都級進。", facts: s => { const e = M.pick(s, 'invA', M.INV_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['bass', e.chords.map(c => T.show(c[3])).join(' → ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  ltsev: { text: "導音七和弦：屬和弦的替代（或主和弦的延長）。根音上行，七音下行。", facts: s => { const e = M.pick(s, 'invB', M.INV_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
};
