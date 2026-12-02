// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T, sh } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const bar = tune => { let b = 0; return tune.map(([n, d], i) => { const t = (b > 0 && b % 4 === 0 ? '| ' : '') + n + { 0.5: 'e', 1: 'q', 1.5: 'q.', 2: 'h' }[d]; b += d; return t; }).join(' '); };

export const PAGES = [
  {
    kicker: "第 7 章", title: "旋律、和声和织体", sub: "曲调，曲调下面的东西，以及各层是怎样叠起来的",
    body: `
      <p class="lede"><b>旋律</b>是由单个音符一个接一个组成的一条线，听起来像一支曲调：就是你哼的那部分。</p>
      <p>这是贝多芬第九交响曲（1824 年）中“Ode to Joy”的主题。在它的音符间画一条线，你就看到它的<b>轮廓</b>，也就是它的形状：它上升，下降，又上升，然后安定下来。</p>
      ${score({ clef: 'treble', time: '4/4', notes: bar(M.ODE), play: true, bpm: 110, label: "C 大调的 Ode to Joy" })}
      <p>旋律被分成<b>乐句</b>，也就是音乐的句子。这一条是一个 ${M.beats(M.ODE) / 4} 小节的乐句；它停在 ${sh(M.ODE.at(-1)[0])} 上结束，像是在换气。</p>
      <p>本章讲旋律，以及与它相连的东西：<b>和声</b>（它下面的和弦）、<b>织体</b>（同时有多少层声音）和<b>音色</b>（每种声音的色彩）。</p>
    `,
    cam: cam('melody', 72, { dx: 0, dy: 3 }), lit: 'contour', look: {}, scene: 'melody',
    fig: "“Ode to Joy”的轮廓",
  },
  {
    kicker: '7.1', title: "级进和跳进", sub: "旋律是怎样运动的",
    body: `
      <p class="lede">从一个音到下一个音，旋律可以<b>重复</b>，可以<b>级进</b>（走到下一个字母名），也可以<b>跳进</b>（跳过一个或更多）。</p>
      ${tbl(['tune', 'repeats', 'steps', 'leaps'], [["“Ode to Joy”", M.countOf(M.ODE, 'repeat'), M.countOf(M.ODE, 'step'), M.countOf(M.ODE, 'leap')], ["“Twinkle, Twinkle”", M.countOf(M.TWINKLE, 'repeat'), M.countOf(M.TWINKLE, 'step'), M.countOf(M.TWINKLE, 'leap')]])}
      <p>主要用级进的旋律叫作<b>conjunct（级进式）</b>：平滑，容易唱。有很多跳进的旋律是<b>disjunct（跳进式）</b>：一跳一跳的，戏剧性强。</p>
      <p>“Twinkle, Twinkle”开头是一个 ${M.biggestLeap(M.TWINKLE)} 度的跳进，从 ${sh(M.TWINKLE[1][0])} 向上到 ${sh(M.TWINKLE[2][0])}，然后级进走下来。跳进后面常常跟着反方向的级进，让这条线保持平衡。</p>
      ${listen(M.tokens(M.TWINKLE), { bpm: 110, text: "“Twinkle, Twinkle”" })}
    `,
    cam: cam('steps', 52, { dy: 3.2 }), lit: 'twinkle', look: {}, scene: 'steps',
    fig: "级进和跳进",
  },
  {
    kicker: '7.2', title: "和声", sub: "旋律下面的和弦",
    body: `
      <p class="lede"><b>和声</b>是两个或更多音同时发声，以及和弦在旋律下面怎样移动。</p>
      <p>“Twinkle, Twinkle”只用第 6 章的三个主要和弦 I、IV 和 V 就可以配上和声。每个旋律音都属于它下面的和弦：</p>
      ${tbl(['chord', 'notes'], Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]))}
      <p>融合得平滑的音是<b>协和</b>的。互相冲突、想要继续前进的音是<b>不协和</b>的。不协和并不坏：它制造紧张感，而它<b>解决</b>到协和时，会有一种到达的感觉。</p>
      ${listen(`${M.tokens(M.TWINKLE)} ||| ${M.harmonyTokens()}`, { bpm: 100, text: "旋律和和弦在一起" })}
    `,
    cam: cam('harmony', 50, { dx: 0.5, dy: 3 }), lit: 'chords', look: {}, scene: 'harmony',
    fig: "“Twinkle”下面的和弦",
  },
  {
    kicker: '7.3', title: "肌理", sub: "有多少层，以及它们怎样相关",
    body: `
      <p class="lede">在音乐中，<b>织体</b>是各层声音怎样配合在一起。主要有三种：</p>
      ${tbl(['texture', "你听到的", 'example'], M.TEXTURES.map(([n, d], i) => [n, d, ["一个人独自唱歌", "一位歌手，配着一把拨弹和弦的吉他", "一首轮唱曲，每个声部各成一条线"][i]]))}
      <p>在轮唱曲“Row, Row, Row Your Boat”里，${M.ROUND_VOICES} 组人唱同一条旋律，每组比前一组晚 ${M.ROUND_WAIT} 个小节开始。每个声部都是完整的旋律，所以织体是复调的。</p>
      ${listen(M.ROW, { bpm: 150, text: "一个声部" })} ${listen(M.round(), { bpm: 150, text: `一首 ${M.ROUND_VOICES} 个声部的轮唱曲` })}
      <p>稀薄的织体听起来清晰简单；厚的织体听起来丰富热闹。作曲家常常改变织体来标示一个新的段落。</p>
    `,
    cam: cam('texture', 58, { dx: 3, dy: 4 }), lit: 'tex_polyphonic', look: {}, scene: 'texture',
    fig: "一层、两层和三层",
  },
  {
    kicker: '7.4', title: "音色", sub: "声音的色彩",
    body: `
      <p class="lede"><b>音色</b>（英文读作“TAM-ber”）是长笛和小号即使奏同一个音、一样响，听起来也不一样的原因。</p>
      <p>管弦乐队的乐器按发声方式分成四大类：</p>
      ${tbl(['family', "发声的方式", 'instruments'], M.FAMILIES.map(([n, eg], i) => [n, ["用弓或手指拨动琴弦，让它振动", "气流吹过小孔，或吹过簧片", "演奏者的嘴唇在杯状吹口里振动", "被敲击、摇动或刮擦"][i], eg]))}
      <p>这张图给每一类画了一个简化的波。平滑的波听起来纯净柔和；有很多尖锐起伏的波听起来明亮、嗡嗡作响。</p>
      ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'flute', text: "长笛" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'trumpet', text: "小号" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'strings', text: "绳" })}
    `,
    cam: cam('timbre', 50, { dy: 3.4 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "四个乐器家族，四种声波",
  },
];

export const PLATES = {
  staff7: { text: "一个高音谱表。", facts: () => [['lines', '5']] },
  ode: { text: "《欢乐颂》主题，C 大调。", facts: () => [['notes', `${M.ODE.length}`], ['beats', `${M.beats(M.ODE)}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`]] },
  contour: { text: "旋律线：穿过各个音的一条线，显示旋律的形状。", facts: () => { const [lo, hi] = M.range(M.ODE); return [['lowest', T.show(M.ODE.find(([n]) => T.midi(n) === lo)[0])], ['highest', T.show(M.ODE.find(([n]) => T.midi(n) === hi)[0])]]; } },
  odeSteps: { text: "《欢乐颂》的音高随时间变化图。", facts: () => [['steps', `${M.countOf(M.ODE, 'step')}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`], ['repeats', `${M.countOf(M.ODE, 'repeat')}`]] },
  twinkle: { text: "《小星星》的音高随时间变化图。", facts: () => [['steps', `${M.countOf(M.TWINKLE, 'step')}`], ['leaps', `${M.countOf(M.TWINKLE, 'leap')}`], ["最大的跳进", `${M.biggestLeap(M.TWINKLE)}度`]] },
  tune: { text: "旋律，每个音一个方块，方块越高，音越高。", facts: () => [['notes', `${M.TWINKLE.length}`]] },
  chords: { text: "旋律下面的和弦：I、IV 和 V。", facts: () => Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]) },
  ...Object.fromEntries(M.TEXTURES.map(([n, d, l]) => [`tex_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [["图中的各层", `${l}`]] }])),
  ...Object.fromEntries(M.FAMILIES.map(([n, eg]) => [`fam_${n}`, { text: `${n}。`, facts: () => [['includes', eg]] }])),
  wave: { text: "该乐器家族发声时的简化波形：长笛平滑，铜管尖锐。", facts: s => [['family', M.FAMILIES[M.famAt(s).k][0]]] },
};
