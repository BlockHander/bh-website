// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "第 4 章", title: "光与声音", sub: "摇一摇就能听到，照一照就能看到",
    body: `
      <p class="lede">敲一下鼓。鼓面在抖动。你听到了声音。</p>
      <p>在鼓面上放一些米。每敲一下，米就跳起来。</p>
      <p>抖动产生声音。声音也能让东西抖动。</p>`,
    cam: cam('open', 22, { dy: 2.0, dx: 0.6 }), lit: 'grains0', look: {}, scene: 'open',
    fig: "一面鼓和跳动的米粒",
  },
  {
    kicker: "4.1 · 1年级", title: "抖动产生声音", sub: "一根被拨动的弦",
    body: `
      <p class="lede">拨一下绷紧的弦。它很快地来回抖动。</p>
      <p>它在抖动时，你能听到声音。它不抖了，声音也就停了。</p>
      <p>很快地来回抖动，叫作<b>振动</b>。声音来自振动的物体。</p>
      <p>用手摸着喉咙哼一声。你能感觉到它在颤动吗？</p>`,
    cam: cam('string', 22, { dy: 2.0 }), lit: 'string1', look: {}, scene: 'string',
    fig: "一根被拨动的弦",
  },
  {
    kicker: '4.2 · Grade 1', title: "我们靠光来看东西", sub: "黑盒子里的球",
    body: `
      <p class="lede">一个球放在关着的盒子里。里面很黑。你看不见球。</p>
      <p>打开手电筒。光照在球上。光从球上反射回来，进入你的眼睛。</p>
      <p>现在你看见它了。只有在有<b>光</b>的时候，我们才能看见东西。</p>`,
    cam: cam('see', 22, { dy: 2.0, dx: -0.4 }), lit: 'light2', look: {}, scene: 'see',
    fig: "先暗，后亮",
  },
  {
    kicker: "4.3 · 1年级", title: "穿过还是被挡住", sub: "透明、半透明和不透明",
    body: `
      <p class="lede">用光照向墙。在中间放一张纸片。</p>
      <ul class="rules">${M.SHEETS3.map(s => `<li><b>${s.name}</b>是${s.kind}：${s.pass === 1 ? "几乎所有的光都能穿过" : s.pass > 0 ? "有一些光能穿过" : "没有光能穿过"}。</li>`).join('')}</ul>
      <p>光被挡住时，它后面会留下一块暗的地方。这块暗的地方叫作<b>影子</b>。</p>`,
    cam: cam('block', 25, { dy: 1.8 }), lit: 'sheet3', look: {}, scene: 'block',
    fig: "光束中的三张纸片",
  },
  {
    kicker: "4.4 · 1年级", title: "镜子", sub: "光会反弹",
    body: `
      <p class="lede">光照到镜子上，就弹开了。</p>
      <p>镜子正对着光时，会把光直接送回来。把镜子转一点点，光就走向新的方向。</p>
      <p>转到刚刚好，光就照在靶子上。</p>`,
    cam: cam('mirror', 25, { dy: 2.0, dx: -0.4 }), lit: 'mirror4', look: {}, scene: 'mirror',
    fig: "镜子能给光指方向",
  },
  {
    kicker: "4.5 · 1年级", title: "和远处的人说话", sub: "用声音或光传递信息",
    body: `
      <p class="lede">对着杯子说话。你的声音让线抖动。抖动沿着线传到另一个杯子。</p>
      <p>远处的朋友就听到你了。</p>
      <p>你也可以用光传递信息。把手电筒闪${M.BLINKS5}下。这可以表示“我在这里”。</p>
      <p>人们发明了很多工具来和远处的人说话，比如电话和船上的灯。</p>`,
    cam: cam('phone', 26, { dy: 1.1 }), lit: 'phone5', look: {}, scene: 'phone',
    fig: "纸杯电话和手电筒信号",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  drum0: { text: "敲它，它的鼓面就抖动。", facts: s => [['skin', M.shake0(s.c) > 0.1 ? 'shaking' : 'still']] },
  stick0: { text: "鼓槌敲在鼓上。", facts: () => [["每轮敲击", `${M.HITS0}`]] },
  grains0: { text: "鼓面抖动时，上面的米粒会跳起来。", facts: s => [['rice', M.jump0(s.c) > 0.05 ? 'jumping' : 'resting']] },
  posts1: { text: "支柱把弦绷紧。", facts: () => [] },
  string1: { text: "拨一下，它就振动，发出声音。", facts: s => [['sound', M.sounding1(s.c) ? 'yes' : 'no']] },
  box2: { text: "关起来时，里面是黑的。", facts: s => [['inside', M.on2(s.c) > 0.5 ? 'lit' : 'dark']] },
  ball2: { text: "光从它身上反射到你的眼睛里，你就看见它了。", facts: s => [["你能看见它吗？", M.on2(s.c) > 0.5 ? 'yes' : 'no']] },
  light2: { text: "手电筒能发光。", facts: s => [['flashlight', M.on2(s.c) > 0.5 ? 'on' : 'off']] },
  torch3: { text: "光照向墙。", facts: () => [] },
  wall3: { text: "光照到的地方是亮的；影子里是暗的。", facts: s => [['spot', M.passNow3(s.c) > 0.9 ? 'bright' : M.passNow3(s.c) > 0.2 ? 'dim' : 'shadow']] },
  sheet3: { text: "有些纸片让光穿过。有些把光挡住。", facts: s => [['sheet', M.SHEETS3[M.which3(s.c)].name], ["它就是", M.SHEETS3[M.which3(s.c)].kind]] },
  torch4: { text: "光照向镜子。", facts: () => [] },
  mirror4: { text: "光被反弹开。转动镜子来瞄准。", facts: s => [['turned', `${Math.round(-M.TURN4(s.c))}°`]] },
  target4: { text: "镜子转到刚刚好时，光就照到它上面。", facts: s => [['hit?', M.onTarget4(s.c) ? 'yes' : 'no']] },
  phone5: { text: "你的声音让线抖动。你的朋友就听到了。", facts: s => [['string', M.talk5(s.c) > 0.1 ? 'shaking' : 'still']] },
  lamp5: { text: "一闪一闪的光传递着信息。", facts: s => [['blinks', `${M.blinksSeen5(s.c)} of ${M.BLINKS5}`]] },
};
