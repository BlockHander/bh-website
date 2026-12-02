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
    kicker: "第 7 章", title: "旋律、和聲與織度", sub: "旋律、它底下的東西，以及各層如何疊起來",
    body: `
      <p class="lede"><b>旋律</b>是由單一音符一個接著一個組成的線，聽起來像一首曲調：就是你會哼的那個部分。</p>
      <p>這是貝多芬第九號交響曲（1824）中〈Ode to Joy〉的主題。在它的音符間畫一條線，你就看到它的<b>輪廓</b>，也就是它的形狀：它往上爬、往下落、再往上爬，然後安定下來。</p>
      ${score({ clef: 'treble', time: '4/4', notes: bar(M.ODE), play: true, bpm: 110, label: "〈Ode to Joy〉，C 大調" })}
      <p>旋律會被分成一個個<b>樂句</b>，也就是音樂的句子。這一條是一個長 ${M.beats(M.ODE) / 4} 小節的樂句；它結束時停在 ${sh(M.ODE.at(-1)[0])} 上，好像在換氣。</p>
      <p>這一章講的是旋律，以及連接它的東西：<b>和聲</b>（它下方的和弦）、<b>織度</b>（同時有幾層聲音）和<b>音色</b>（每個聲音的色彩）。</p>`,
    cam: cam('melody', 72, { dx: 0, dy: 3 }), lit: 'contour', look: {}, scene: 'melody',
    fig: "〈Ode to Joy〉的輪廓",
  },
  {
    kicker: '7.1', title: "級進與跳進", sub: "旋律是怎麼移動的",
    body: `
      <p class="lede">從一個音到下一個音，旋律可以<b>重複</b>、<b>級進</b>（到下一個字母名稱），或是<b>跳進</b>（跳過一個或更多個）。</p>
      ${tbl(['tune', 'repeats', 'steps', 'leaps'], [["〈Ode to Joy〉", M.countOf(M.ODE, 'repeat'), M.countOf(M.ODE, 'step'), M.countOf(M.ODE, 'leap')], ["〈Twinkle, Twinkle〉", M.countOf(M.TWINKLE, 'repeat'), M.countOf(M.TWINKLE, 'step'), M.countOf(M.TWINKLE, 'leap')]])}
      <p>主要以級進移動的旋律稱為<b>級進旋律</b>：流暢、容易唱。有許多跳進的則是<b>跳進旋律</b>：跳躍、戲劇化。</p>
      <p>〈Twinkle, Twinkle〉一開始是一個 ${M.biggestLeap(M.TWINKLE)} 度的跳進，從 ${sh(M.TWINKLE[1][0])} 往上到 ${sh(M.TWINKLE[2][0])}，然後用級進一步一步走下來。跳進之後常常接著反方向的級進，讓旋律線保持平衡。</p>
      ${listen(M.tokens(M.TWINKLE), { bpm: 110, text: "〈Twinkle, Twinkle〉" })}`,
    cam: cam('steps', 52, { dy: 3.2 }), lit: 'twinkle', look: {}, scene: 'steps',
    fig: "級進與跳進",
  },
  {
    kicker: '7.2', title: "和聲", sub: "旋律下方的和弦",
    body: `
      <p class="lede"><b>和聲</b>是兩個或更多個音同時發聲，以及和弦如何在旋律下方移動。</p>
      <p>〈Twinkle, Twinkle〉只要用第 6 章的三個主要和弦 I、IV 和 V 就能配上和聲。每個旋律音都屬於它下方的和弦：</p>
      ${tbl(['chord', 'notes'], Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]))}
      <p>融合得很順暢的音是<b>協和</b>的。互相衝突、想要繼續往前走的音是<b>不協和</b>的。不協和並不壞：它製造緊張感，而它<b>解決</b>到協和音時，會讓人覺得像是抵達了。</p>
      ${listen(`${M.tokens(M.TWINKLE)} ||| ${M.harmonyTokens()}`, { bpm: 100, text: "旋律與和弦一起" })}`,
    cam: cam('harmony', 50, { dx: 0.5, dy: 3 }), lit: 'chords', look: {}, scene: 'harmony',
    fig: "〈Twinkle〉下方的和弦",
  },
  {
    kicker: '7.3', title: "質感", sub: "有幾層，以及它們如何相關",
    body: `
      <p class="lede">在音樂裡，<b>織度</b>是各層聲音如何組合在一起。主要有三種：</p>
      ${tbl(['texture', "你聽到的", 'example'], M.TEXTURES.map(([n, d], i) => [n, d, ["一個人單獨唱歌", "一位歌手配上一把刷著和弦的吉他", "一首輪唱曲，每個聲部是自己的一條線"][i]]))}
      <p>在輪唱曲〈Row, Row, Row Your Boat〉中，${M.ROUND_VOICES} 組人唱同一條旋律，每一組都比前一組晚 ${M.ROUND_WAIT} 小節開始。每個聲部都是完整的旋律，所以織度是複音的。</p>
      ${listen(M.ROW, { bpm: 150, text: "一個聲部" })} ${listen(M.round(), { bpm: 150, text: `${M.ROUND_VOICES} 個聲部的輪唱曲` })}
      <p>薄的織度聽起來清楚、簡單；厚的織度聽起來豐富、熱鬧。作曲家常常改變織度來標示新的段落。</p>`,
    cam: cam('texture', 58, { dx: 3, dy: 4 }), lit: 'tex_polyphonic', look: {}, scene: 'texture',
    fig: "一層、兩層和三層",
  },
  {
    kicker: '7.4', title: "音色", sub: "聲音的色彩",
    body: `
      <p class="lede"><b>音色</b>（念作「TAM-ber」）是讓長笛和小號聽起來不一樣的原因，即使它們吹同一個音、一樣大聲。</p>
      <p>管弦樂團的樂器依發聲的方式分成四大類：</p>
      ${tbl(['family', "發聲的方式", 'instruments'], M.FAMILIES.map(([n, eg], i) => [n, ["用弓或手指讓琴弦振動", "空氣吹過孔洞或簧片", "演奏者的嘴唇在杯狀吹口裡振動", "被敲擊、搖動或刮擦"][i], eg]))}
      <p>圖中為每一類畫了一個簡化的波。平滑的波聽起來純淨、柔和；有很多尖銳起伏的波聽起來明亮、帶著嗡嗡聲。</p>
      ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'flute', text: "長笛" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'trumpet', text: "小號" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'strings', text: "繩子" })}`,
    cam: cam('timbre', 50, { dy: 3.4 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "四個樂器家族,四種聲波",
  },
];

export const PLATES = {
  staff7: { text: "一個高音譜表。", facts: () => [['lines', '5']] },
  ode: { text: "〈歡樂頌〉主題,C 大調。", facts: () => [['notes', `${M.ODE.length}`], ['beats', `${M.beats(M.ODE)}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`]] },
  contour: { text: "旋律輪廓:穿過各音的一條線,顯示旋律的形狀。", facts: () => { const [lo, hi] = M.range(M.ODE); return [['lowest', T.show(M.ODE.find(([n]) => T.midi(n) === lo)[0])], ['highest', T.show(M.ODE.find(([n]) => T.midi(n) === hi)[0])]]; } },
  odeSteps: { text: "〈歡樂頌〉的音高與時間關係圖。", facts: () => [['steps', `${M.countOf(M.ODE, 'step')}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`], ['repeats', `${M.countOf(M.ODE, 'repeat')}`]] },
  twinkle: { text: "〈小星星〉的音高與時間關係圖。", facts: () => [['steps', `${M.countOf(M.TWINKLE, 'step')}`], ['leaps', `${M.countOf(M.TWINKLE, 'leap')}`], ["最大的跳進", `一個 ${M.biggestLeap(M.TWINKLE)} 度`]] },
  tune: { text: "旋律,每個音一個方塊,方塊越高,音高越高。", facts: () => [['notes', `${M.TWINKLE.length}`]] },
  chords: { text: "旋律下方的和弦:I、IV 和 V。", facts: () => Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]) },
  ...Object.fromEntries(M.TEXTURES.map(([n, d, l]) => [`tex_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [["圖中的層次", `${l}`]] }])),
  ...Object.fromEntries(M.FAMILIES.map(([n, eg]) => [`fam_${n}`, { text: `${n}。`, facts: () => [['includes', eg]] }])),
  wave: { text: "該樂器家族發聲時的簡化聲波:長笛平滑,銅管較尖銳。", facts: s => [['family', M.FAMILIES[M.famAt(s).k][0]]] },
};
