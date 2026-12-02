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
    kicker: "第 6 章", title: "音高和旋律", sub: "高和低、上和下、级进和跳进",
    body: `
      <p class="lede">每个音乐的声音都有<b>音高</b>：它是高还是低。</p>
      <p><b>旋律</b>是一连串先后出现的音高：就是一首歌里你唱出来或哼出来的那部分。</p>
      <p>图把《Twinkle, Twinkle, Little Star》画成了一个个点。点越高，音越高。红线把它们连起来。</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.TWINKLE), under: M.TWINKLE_WORDS, play: true, bpm: 100, label: "Twinkle, Twinkle, Little Star：C C G G A A G，F F E E D D C" })}`,
    cam: cam('open', 32, { dy: -0.2, el: 8 }), lit: 'tuneLine', look: {}, scene: 'open',
    fig: "一段旋律，画成点",
  },
  {
    kicker: "6.1 · K–1年级", title: "高和低", sub: 'pitch',
    body: `
      <p class="lede"><b>音高</b>是一个声音有多高或多低。</p>
      <p>鸟的啾啾声是高的。大鼓的咚咚声是低的。</p>
      <p>在木琴上，<b>短</b>的音条声音<b>高</b>，<b>长</b>的音条声音<b>低</b>。这里有 ${M.BARS.length} 个音条，从 ${sh(M.BARS[0])} 往上到下一个 ${sh(M.BARS.at(-1))}。</p>
      ${listen(q(M.STRIKES), { bpm: 120, text: "沿着音条上去，再下来" })}
      <p>大的乐器通常比小的乐器声音低：大号比小号低，大提琴比小提琴低。</p>`,
    cam: cam('high', 30, { dy: 0.2, el: 10 }), lit: 'xylo', look: {}, scene: 'high',
    fig: "音条越短，声音越高",
  },
  {
    kicker: "6.2 · 1–2年级", title: "旋律在动", sub: "上行、下行，或者不变",
    body: `
      <p class="lede">从一个音到下一个音，旋律要么<b>上行</b>，要么<b>下行</b>，要么<b>不变</b>。</p>
      <p>唱一唱《Mary Had a Little Lamb》。它一开始是下行：${M.MARY.slice(0, 3).map(o => sh(o.n)).join(', ')}。然后又回到上行。然后重复一个音：${M.MARY.slice(4, 7).map(o => sh(o.n)).join(', ')}。</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.MARY), under: M.MARY_WORDS, play: true, bpm: 100, label: "Mary Had a Little Lamb：E D C D E E E，D D D，E G G" })}
      <p>这些音上上下下形成的形状，就是旋律的<b>旋律线</b>。红线把它画了出来。</p>
      <p>你可以用手来表示旋律线：高音，手举得高；低音，手放得低。</p>`,
    cam: cam('contour', 34, { dy: 0.2 }), lit: 'contour', look: {}, scene: 'contour',
    fig: "一支曲子的旋律线",
  },
  {
    kicker: "6.3 · 2–3年级", title: "谱表", sub: "五条线，四个间",
    body: `
      <p class="lede">音乐写在<b>谱表</b>上：${M.LINES.length} 条线和 ${M.SPACES.length} 个间。</p>
      <p>一个音可以在<b>线上</b>（线穿过它），也可以在<b>间里</b>（在两条线之间）。音在谱表上越高，音高就越高。</p>
      <p>开头的<b>高音谱号</b>告诉我们各个音的名字。从下往上：</p>
      <ul class="rules">
        <li>线：<b>${M.LINES.map(sh).join(' ')}</b>，可以记成“Every Good Boy Does Fine”。</li>
        <li>间：<b>${M.SPACES.map(sh).join(' ')}</b>，拼起来是 FACE。</li>
      </ul>
      ${score({ clef: 'treble', notes: q(M.LINES) + ' | ' + q(M.SPACES), under: M.WALK.map(sh), play: true, bpm: 90, label: "线上的音 E G B D F，然后是间里的音 F A C E" })}
      <p>音乐用七个字母，从 A 到 G，然后又从头开始。</p>`,
    cam: cam('staff', 30, { dy: 0.2 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "线和间",
  },
  {
    kicker: "6.4 · 2–4年级", title: "级进、跳音和大跳", sub: "旋律移动了多远",
    body: `
      <p class="lede">旋律可以移动一点点，也可以移动很多。</p>
      <ul class="rules">
        <li><b>级进</b>走到紧挨着的下一个音：从线到间，或从间到线。${sh(M.MOVES[0][1])}到${sh(M.MOVES[0][2])}是级进。</li>
        <li><b>跳音</b>跳过一个音：从线到线，或从间到间。${sh(M.MOVES[1][1])}到${sh(M.MOVES[1][2])}是跳音。</li>
        <li><b>大跳</b>跳得更远。${sh(M.MOVES[2][1])}往上到${sh(M.MOVES[2][2])}是大跳。</li>
      </ul>
      ${score({ clef: 'treble', notes: M.MOVES.map(([, a, b]) => `${a}h ${b}h`).join(' | '), under: M.MOVES.flatMap(([k]) => [k, '']), play: true, bpm: 90, label: "级进：E 到 F，跳音：E 到 G，大跳：E 到 C" })}
      <p>许多曲子大部分是级进，只用几个跳音和大跳来制造惊喜。</p>`,
    cam: cam('steps', 32, { dy: 0.2 }), lit: 'skip', look: {}, scene: 'steps',
    fig: "一个级进，一个跳音，一个大跳",
  },
  {
    kicker: "6.5 · 3–5年级", title: "刻度", sub: "do、re、mi",
    body: `
      <p class="lede"><b>音阶</b>是按顺序排好的一组音，像楼梯一样。</p>
      <p>这是 C 大调音阶：${M.SCALE.map(sh).join(' ')}。歌唱者把它的各级叫作<b>${M.SOLFA.join(' ')}</b>。</p>
      ${score({ clef: 'treble', notes: q(M.SCALE), under: M.SOLFA, play: true, bpm: 100, label: "C 大调音阶：do re mi fa sol la ti do" })}
      <p>第一个音 <b>do</b> 给人回家的感觉。许多旋律在这里结束。从头唱到尾，《Twinkle》和《Mary Had a Little Lamb》都落在 ${sh(M.SCALE[0])} 上，它就是 do。</p>
      <p>音阶的最后一个音又是 do，高了 ${M.SOLFA.length - 1} 级：同一个字母，高一个<b>八度</b>。</p>`,
    cam: cam('scale', 26, { dy: -0.4, el: 14 }), lit: 'climber', look: {}, scene: 'scale',
    fig: "从 do 到 do",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  melody: { text: "一段旋律：一个音接着一个音。", facts: () => [['notes', `${M.TWINKLE.length}`], ['lowest', sh('C4')], ['highest', sh('A4')]] },
  tuneLine: { text: "这条线把音连起来：上、下、上。", facts: s => { const k = M.at(M.TWINKLE, s.c); return [['now', sh(M.TWINKLE[Math.max(k, 0)].n)]]; } },
  xylo: { text: "短的音条声音高；长的音条声音低。", facts: () => [['bars', `${M.BARS.length}`], ['from', sh(M.BARS[0])], ['to', sh(M.BARS.at(-1))]] },
  mallet: { text: "每一拍敲一下。", facts: s => [['struck', sh(M.STRIKES[M.strikeAt(s.c)])]] },
  staff62: { text: "在谱表上越高，音高就越高。", facts: () => [['lines', '5'], ['spaces', '4']] },
  mary: { text: "《Mary Had a Little Lamb》：下行，上行，然后是同一个音。", facts: () => [['notes', `${M.MARY.length}`], ['beats', '16']] },
  contour: { text: "旋律线：旋律形成的形状。", facts: s => { const k = M.at(M.MARY, s.c); return [['now', sh(M.MARY[Math.max(k, 0)].n)], ['move', k > 0 ? M.way(M.move(M.MARY[k - 1].n, M.MARY[k].n)) : 'start']]; } },
  staff63: { text: "五条线和四个间。", facts: () => [['lines', M.LINES.map(sh).join(' ')], ['spaces', M.SPACES.map(sh).join(' ')]] },
  walker: { text: "一个音，沿着线往上走，然后是间。", facts: s => { const n = M.WALK[M.walkAt(s.c)]; return [['note', sh(n)], ['on', M.LINES.includes(n) ? "一条线" : "一个间"]]; } },
  staff64: { text: "每次移动都从底线 E 出发。", facts: () => [['start', sh('E4')]] },
  ...Object.fromEntries(M.MOVES.map(([k, a, b]) => [k, { text: `${k}：${sh(a)}到${sh(b)}。`, facts: () => [["移动的字母数", `${M.move(a, b)}`]] }])),
  keys: { text: "从 C 到 C 的白键。", facts: () => [['keys', `${M.SCALE.length}`]] },
  stairs: { text: "音阶：音组成的楼梯。", facts: () => [["往上几级", `${M.SCALE.length - 1}`]] },
  climber: { text: "从 do 上到 do，再回到家。", facts: s => { const k = M.climbAt(s.c); return [['now', `${M.SOLFA[k]} (${sh(M.SCALE[k])})`]]; } },
};
