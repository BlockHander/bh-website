// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every tune and note comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const sh = n => T.show(n, false);
// a tune as score tokens, with a bar line every 4 beats
const bars = tn => tn.map(o => o.n + o.d + ((o.t + o.len) % 4 === 0 && o.t + o.len < 16 ? ' |' : '')).join(' ');
const q = ns => ns.map(n => n + 'q').join(' ');

export const PAGES = [
  {
    kicker: "第 6 章", title: "音高與旋律", sub: "高與低、上與下、級進與跳進",
    body: `
      <p class="lede">每個樂音都有<b>音高</b>:也就是它有多高或多低。</p>
      <p><b>旋律</b>是一個接一個的音高連成的線:就是你唱或哼的那一部分。</p>
      <p>這張圖把「Twinkle, Twinkle, Little Star」畫成一個個圓點。越高的圓點,是越高的音。紅線把它們連起來。</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.TWINKLE), under: M.TWINKLE_WORDS, play: true, bpm: 100, label: "Twinkle, Twinkle, Little Star:C C G G A A G,F F E E D D C" })}`,
    cam: cam('open', 32, { dy: -0.2, el: 8 }), lit: 'tuneLine', look: {}, scene: 'open',
    fig: "一段旋律,畫成圓點",
  },
  {
    kicker: "6.1 · K–1 年級", title: "高與低", sub: 'pitch',
    body: `
      <p class="lede"><b>音高</b>是聲音有多高或多低。</p>
      <p>小鳥的啾啾聲很高。大鼓的咚咚聲很低。</p>
      <p>在木琴上,<b>短</b>的音條聲音<b>高</b>,<b>長</b>的音條聲音<b>低</b>。這裡有 ${M.BARS.length} 個音條,從 ${sh(M.BARS[0])} 往上到下一個 ${sh(M.BARS.at(-1))}。</p>
      ${listen(q(M.STRIKES), { bpm: 120, text: "沿著音條往上,再回到下面" })}
      <p>大的樂器通常比小的樂器聲音低:低音號比小號低,大提琴比小提琴低。</p>`,
    cam: cam('high', 30, { dy: 0.2, el: 10 }), lit: 'xylo', look: {}, scene: 'high',
    fig: "音條越短,聲音越高",
  },
  {
    kicker: "6.2 · 1–2 年級", title: "旋律會移動", sub: "往上、往下,或一樣",
    body: `
      <p class="lede">從一個音到下一個音,旋律會<b>往上</b>、<b>往下</b>,或保持<b>一樣</b>。</p>
      <p>唱唱看「Mary Had a Little Lamb」。它一開始是往下走:${M.MARY.slice(0, 3).map(o => sh(o.n)).join(', ')}。然後又往上走。接著重複同一個音:${M.MARY.slice(4, 7).map(o => sh(o.n)).join(', ')}。</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.MARY), under: M.MARY_WORDS, play: true, bpm: 100, label: "Mary Had a Little Lamb:E D C D E E E,D D D,E G G" })}
      <p>這些音上上下下形成的形狀,就是旋律的<b>輪廓</b>。紅線把它畫出來。</p>
      <p>你可以用手來表示輪廓:高音就把手舉高,低音就把手放低。</p>`,
    cam: cam('contour', 34, { dy: 0.2 }), lit: 'contour', look: {}, scene: 'contour',
    fig: "一段曲調的輪廓",
  },
  {
    kicker: "6.3 · 2–3 年級", title: "譜表", sub: "五條線,四個間",
    body: `
      <p class="lede">音樂寫在<b>譜表</b>上:有 ${M.LINES.length} 條線和 ${M.SPACES.length} 個間。</p>
      <p>音符可以在<b>線上</b>(線穿過它),也可以在<b>間裡</b>(在兩條線之間)。在譜表上的位置越高,音高就越高。</p>
      <p>開頭的<b>高音譜號</b>告訴我們各個音的名字。從下面數起:</p>
      <ul class="rules">
        <li>線:<b>${M.LINES.map(sh).join(' ')}</b>,口訣「Every Good Boy Does Fine」。</li>
        <li>間:<b>${M.SPACES.map(sh).join(' ')}</b>,拼起來是 FACE。</li>
      </ul>
      ${score({ clef: 'treble', notes: q(M.LINES) + ' | ' + q(M.SPACES), under: M.WALK.map(sh), play: true, bpm: 90, label: "線上的音 E G B D F,然後是間裡的音 F A C E" })}
      <p>音樂用七個字母,從 A 到 G,然後再從頭開始。</p>`,
    cam: cam('staff', 30, { dy: 0.2 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "線與間",
  },
  {
    kicker: "6.4 · 2–4 年級", title: "級進、三度跳進與大跳", sub: "旋律移動了多遠",
    body: `
      <p class="lede">旋律可以移動一點點,也可以移動很多。</p>
      <ul class="rules">
        <li><b>級進</b>是走到緊接著的下一個音:從線到間,或從間到線。${sh(M.MOVES[0][1])}到${sh(M.MOVES[0][2])}是一個級進。</li>
        <li><b>跳進</b>是跳過一個音:從線到線,或從間到間。${sh(M.MOVES[1][1])}到${sh(M.MOVES[1][2])}是一個跳進。</li>
        <li><b>大跳</b>是跳得更遠。${sh(M.MOVES[2][1])}往上到${sh(M.MOVES[2][2])}是一個大跳。</li>
      </ul>
      ${score({ clef: 'treble', notes: M.MOVES.map(([, a, b]) => `${a}h ${b}h`).join(' | '), under: M.MOVES.flatMap(([k]) => [k, '']), play: true, bpm: 90, label: "級進 E 到 F,跳進 E 到 G,大跳 E 到 C" })}
      <p>許多曲調大多是級進,只用少數跳進和大跳來製造驚喜。</p>`,
    cam: cam('steps', 32, { dy: 0.2 }), lit: 'skip', look: {}, scene: 'steps',
    fig: "一個級進、一個跳進、一個大跳",
  },
  {
    kicker: "6.5 · 3–5 年級", title: "刻度", sub: "do、re、mi",
    body: `
      <p class="lede"><b>音階</b>是按順序排好的一組音,像一道階梯。</p>
      <p>這是 C 大調音階:${M.SCALE.map(sh).join(' ')}。歌唱的人把它的每一階叫做<b>${M.SOLFA.join(' ')}</b>。</p>
      ${score({ clef: 'treble', notes: q(M.SCALE), under: M.SOLFA, play: true, bpm: 100, label: "C 大調音階:do re mi fa sol la ti do" })}
      <p>第一個音 <b>do</b> 讓人覺得像回到家。許多旋律都在這裡結束。從頭唱完時,「Twinkle」和「Mary Had a Little Lamb」都結束在 ${sh(M.SCALE[0])},也就是 do。</p>
      <p>音階的最後一個音又是 do,高了 ${M.SOLFA.length - 1} 階:字母相同,高了一個<b>八度</b>。</p>`,
    cam: cam('scale', 26, { dy: -0.4, el: 14 }), lit: 'climber', look: {}, scene: 'scale',
    fig: "從 do 到 do",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  melody: { text: "一段旋律:一個音接著一個音。", facts: () => [['notes', `${M.TWINKLE.length}`], ['lowest', sh('C4')], ['highest', sh('A4')]] },
  tuneLine: { text: "這條線把各個音連起來:上、下、上。", facts: s => { const k = M.at(M.TWINKLE, s.c); return [['now', sh(M.TWINKLE[Math.max(k, 0)].n)]]; } },
  xylo: { text: "短的音條聲音高;長的音條聲音低。", facts: () => [['bars', `${M.BARS.length}`], ['from', sh(M.BARS[0])], ['to', sh(M.BARS.at(-1))]] },
  mallet: { text: "每一拍敲一下。", facts: s => [['struck', sh(M.STRIKES[M.strikeAt(s.c)])]] },
  staff62: { text: "在譜表上越高,音高就越高。", facts: () => [['lines', '5'], ['spaces', '4']] },
  mary: { text: "「Mary Had a Little Lamb」:往下,往上,然後一樣。", facts: () => [['notes', `${M.MARY.length}`], ['beats', '16']] },
  contour: { text: "輪廓:旋律形成的形狀。", facts: s => { const k = M.at(M.MARY, s.c); return [['now', sh(M.MARY[Math.max(k, 0)].n)], ['move', k > 0 ? M.way(M.move(M.MARY[k - 1].n, M.MARY[k].n)) : 'start']]; } },
  staff63: { text: "五條線和四個間。", facts: () => [['lines', M.LINES.map(sh).join(' ')], ['spaces', M.SPACES.map(sh).join(' ')]] },
  walker: { text: "一個音符,先走過各條線,再走過各個間。", facts: s => { const n = M.WALK[M.walkAt(s.c)]; return [['note', sh(n)], ['on', M.LINES.includes(n) ? "一條線" : "一個間"]]; } },
  staff64: { text: "每次移動都從最下面那條線 E 開始。", facts: () => [['start', sh('E4')]] },
  ...Object.fromEntries(M.MOVES.map(([k, a, b]) => [k, { text: `一個${k}:${sh(a)}到${sh(b)}。`, facts: () => [["移動的字母數", `${M.move(a, b)}`]] }])),
  keys: { text: "從 C 到 C 的白鍵。", facts: () => [['keys', `${M.SCALE.length}`]] },
  stairs: { text: "音階:一道由音組成的階梯。", facts: () => [["往上走的階數", `${M.SCALE.length - 1}`]] },
  climber: { text: "從 do 往上到 do,再回到家。", facts: s => { const k = M.climbAt(s.c); return [['now', `${M.SOLFA[k]} (${sh(M.SCALE[k])})`]]; } },
};
