// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "第 4 章", title: "光與聲音", sub: "搖動它就聽得到,照亮它就看得到",
    body: `
      <p class="lede">敲一下鼓。鼓面會抖動。你就聽到聲音。</p>
      <p>在上面放一些米。每敲一下,米就跳起來。</p>
      <p>抖動產生聲音。聲音也能讓東西抖動。</p>`,
    cam: cam('open', 22, { dy: 2.0, dx: 0.6 }), lit: 'grains0', look: {}, scene: 'open',
    fig: "一面鼓和跳動的米",
  },
  {
    kicker: "4.1 · 1 年級", title: "抖動就會發出聲音", sub: "被撥動的弦",
    body: `
      <p class="lede">撥一下繃緊的弦。它會很快地來回抖動。</p>
      <p>它抖動的時候,你就聽得到。它不抖了,聲音也就停了。</p>
      <p>很快地來回抖動,叫做<b>振動</b>。聲音是從會振動的東西發出來的。</p>
      <p>用手摸著喉嚨,哼一聲。你有沒有感覺到它在震?</p>`,
    cam: cam('string', 22, { dy: 2.0 }), lit: 'string1', look: {}, scene: 'string',
    fig: "一根被撥的弦",
  },
  {
    kicker: '4.2 · Grade 1', title: "我們靠光看東西", sub: "暗箱裡的一顆球",
    body: `
      <p class="lede">一顆球放在關起來的箱子裡。裡面一片黑。你看不到球。</p>
      <p>打開手電筒。光照在球上。光從球彈開,進到你的眼睛。</p>
      <p>現在你看到它了。要有<b>光</b>,我們才看得到東西。</p>`,
    cam: cam('see', 22, { dy: 2.0, dx: -0.4 }), lit: 'light2', look: {}, scene: 'see',
    fig: "先暗,再亮",
  },
  {
    kicker: "4.3 · 1 年級", title: "穿過去,或被擋住", sub: "透明、霧面和不透光",
    body: `
      <p class="lede">拿光照向牆壁。在中間放一張片子。</p>
      <ul class="rules">${M.SHEETS3.map(s => `<li><b>${s.name}</b>是${s.kind}:${s.pass === 1 ? "幾乎所有的光都穿過去" : s.pass > 0 ? "有一些光穿過去" : "沒有光穿過去"}。</li>`).join('')}</ul>
      <p>光被擋住時,它後面會留下一塊黑黑的地方。那塊黑黑的地方就是<b>影子</b>。</p>`,
    cam: cam('block', 25, { dy: 1.8 }), lit: 'sheet3', look: {}, scene: 'block',
    fig: "光束裡的三張片子",
  },
  {
    kicker: "4.4 · 1 年級", title: "鏡子", sub: "光會彈開",
    body: `
      <p class="lede">光照到鏡子,就會彈開。</p>
      <p>鏡子正對著光,就會把光直直送回來。把鏡子轉一點點,光就會往新的方向走。</p>
      <p>轉到剛剛好,光就會照到目標上。</p>`,
    cam: cam('mirror', 25, { dy: 2.0, dx: -0.4 }), lit: 'mirror4', look: {}, scene: 'mirror',
    fig: "用鏡子對準光",
  },
  {
    kicker: "4.5 · 1 年級", title: "說話傳到遠方", sub: "用聲音或光傳送訊息",
    body: `
      <p class="lede">對著杯子說話。你的聲音讓線抖動。抖動沿著線傳到另一個杯子。</p>
      <p>很遠的朋友就聽到你說的話了。</p>
      <p>你也可以用光傳訊息。把手電筒閃 ${M.BLINKS5} 下。這可能是在說:“我在這裡。”</p>
      <p>人們發明了很多工具來向遠方說話,像是電話和船上的燈。</p>`,
    cam: cam('phone', 26, { dy: 1.1 }), lit: 'phone5', look: {}, scene: 'phone',
    fig: "杯子電話和手電筒信號",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  drum0: { text: "一敲,鼓面就抖動。", facts: s => [['skin', M.shake0(s.c) > 0.1 ? 'shaking' : 'still']] },
  stick0: { text: "鼓棒敲在鼓上。", facts: () => [["重複敲一圈", `${M.HITS0}`]] },
  grains0: { text: "鼓面一抖,上面的米就跳起來。", facts: s => [['rice', M.jump0(s.c) > 0.05 ? 'jumping' : 'resting']] },
  posts1: { text: "柱子把線拉緊。", facts: () => [] },
  string1: { text: "一撥,它就振動,發出聲音。", facts: s => [['sound', M.sounding1(s.c) ? 'yes' : 'no']] },
  box2: { text: "關起來,裡面一片黑。", facts: s => [['inside', M.on2(s.c) > 0.5 ? 'lit' : 'dark']] },
  ball2: { text: "光從它彈開,進到你的眼睛,你才看得到它。", facts: s => [["你看得到它嗎?", M.on2(s.c) > 0.5 ? 'yes' : 'no']] },
  light2: { text: "手電筒會發光。", facts: s => [['flashlight', M.on2(s.c) > 0.5 ? 'on' : 'off']] },
  torch3: { text: "光照向牆壁。", facts: () => [] },
  wall3: { text: "光照到的地方很亮;影子裡很暗。", facts: s => [['spot', M.passNow3(s.c) > 0.9 ? 'bright' : M.passNow3(s.c) > 0.2 ? 'dim' : 'shadow']] },
  sheet3: { text: "有些片子讓光穿過去。有些把光擋住。", facts: s => [['sheet', M.SHEETS3[M.which3(s.c)].name], ["它就是", M.SHEETS3[M.which3(s.c)].kind]] },
  torch4: { text: "光照向鏡子。", facts: () => [] },
  mirror4: { text: "光會彈開。轉動鏡子來對準。", facts: s => [['turned', `${Math.round(-M.TURN4(s.c))}°`]] },
  target4: { text: "鏡子轉到剛剛好,光就照得到它。", facts: s => [['hit?', M.onTarget4(s.c) ? 'yes' : 'no']] },
  phone5: { text: "你的聲音讓線抖動。你的朋友就聽到了。", facts: s => [['string', M.talk5(s.c) > 0.1 ? 'shaking' : 'still']] },
  lamp5: { text: "一閃一閃的光能傳送訊息。", facts: s => [['blinks', `${M.blinksSeen5(s.c)} of ${M.BLINKS5}`]] },
};
