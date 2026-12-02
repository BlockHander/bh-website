// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => s.split('').join(' ').replace(/\./g, '•').replace(/-/g, '–');

export const PAGES = [
  {
    kicker: "第 5 章", title: "波与信息", sub: "水波、规律和密码",
    body: `
      <p class="lede"><b>波</b>是一种会移动的规律。波把能量从一个地方带到另一个地方,规律还可以传递信息。</p>
      <p>图中,波在水面上从左向右传播。红色的浮标随波而动:越过每个波峰时升高,落进波谷时降低。</p>`,
    cam: { target: [ST.wave, 0.2, 0], az: -18, el: 22, dist: 34 }, lit: 'water1', look: {}, scene: 'wave',
    fig: "水面上的波",
  },
  {
    kicker: "5.1 · 4年级", title: "波的各部分", sub: "波峰、波谷、波幅和波长",
    body: `
      <p class="lede">水波有高处和低处有规律地交替出现的样子。</p>
      <ul class="rules">
        <li><b>波峰</b>是高点。<b>波谷</b>是低点。</li>
        <li><b>波幅</b>是波峰高出平静水面的高度。这里是 ${M.AMP} 米(编造的大小)。</li>
        <li><b>波长</b>是从一个波峰到下一个波峰的距离。这里是 ${M.LAMBDA} 米。</li>
      </ul>
      <p>每过 ${M.PERIOD} 秒,就有一个新的波峰到达浮标。在 ${M.RUN} 秒里,有 ${M.CRESTS} 个波峰经过。</p>`,
    cam: { target: [ST.wave, 0.6, 0], az: 0, el: 10, dist: 32 }, lit: 'amp1', look: {}, scene: 'wave',
    fig: "振幅和波长",
  },
  {
    kicker: "5.2 · 4年级", title: "波能让东西动起来", sub: "能量在传播;水留在原地",
    body: `
      <p class="lede">看那个红色的浮标。它上下浮动,但一直待在同一个地方。</p>
      <p>波在水面上传播,但水本身并不跟着一起走。波带着的是<b>能量</b>。这份能量把浮标抬高,又让它落回去。</p>
      <p>波到达岸边时,能移动沙子,也能把东西撞倒。那是它从很远的地方带来的能量。</p>`,
    cam: { target: [ST.wave, 0.4, 1], az: -30, el: 14, dist: 26 }, lit: 'float1', look: {}, scene: 'wave',
    fig: "原地上下浮动的浮标",
  },
  {
    kicker: '5.3 · Grade 4', title: "波越大,能量越多", sub: "波幅,以及作为波的声音",
    body: `
      <p class="lede">波幅更大的波带着更多的能量。</p>
      <p>图中的两个波波长相同。大波的波幅是 ${M.BIG} 米,是小波 ${M.SMALL} 米的 ${M.TIMES} 倍(编造的大小)。它把自己的浮标抬到 ${M.TIMES} 倍高。</p>
      <p><b>声音</b>也是一种波。鼓面会<b>振动</b>,也就是非常快地来回运动。它推动空气,波就通过空气传到你的耳朵。更用力地敲鼓,振动更大,声音就更响。</p>`,
    cam: { target: [ST.compare + 1, 0, 0], az: -20, el: 26, dist: 32 }, lit: 'big3', look: {}, scene: 'compare',
    fig: "一个小波和一个大波",
  },
  {
    kicker: '5.4 · Grade 4', title: "规律能传递信息", sub: "摩尔斯电码",
    body: `
      <p class="lede">一种规律可以传递信息。在<b>摩尔斯电码</b>里,每个字母都是由短信号(点)和长信号(划)组成的规律。</p>
      ${rows(['letter', 'code'], ['S', 'O', 'E', 'T'].map(l => [l, code(M.MORSE[l])]))}
      <p>灯闪出 <b>${M.WORD}</b>,这是求救信号:${M.marks.map(code).join('  ')}。一划的时间是一点的 ${M.DASH} 倍长,字母和字母之间有更长的停顿。</p>
      <p>同样的规律可以用声音发送,比如嘀嘀声或鼓声,也可以用光发送,比如船上的闪光。</p>`,
    cam: { target: [ST.morse, 1.1, 0], az: 0, el: 22, dist: 28 }, lit: 'code4', look: {}, scene: 'morse',
    fig: "用闪光发出的 SOS",
  },
  {
    kicker: '5.5 · Grade 4', title: "由 1 和 0 组成的密码", sub: "计算机怎样发送图片",
    body: `
      <p class="lede">计算机和手机把文字、声音和图片变成只有两种信号的规律来发送:开和关,写作 <b>1</b> 和 <b>0</b>。这就是<b>数字</b>密码。</p>
      <p>这幅图是一个 ${M.COLS} 乘 ${M.ROWS} 的方格网。每个方格作为一个数发送:1 表示有颜色,0 表示空白。方格一个一个、一行一行地到达,爱心就出现了。</p>
      <p>这段密码有 ${M.CELLS} 个数,其中 ${M.ONES} 个是 1。一张真正的照片也是这样做的,只不过有几百万个方格。</p>`,
    cam: { target: [ST.pixels + 0.8, 0, 0], az: 0, el: 58, dist: 26 }, lit: 'ones5', look: {}, scene: 'pixels',
    fig: "一颗爱心,一格一格地出现",
  },
];

export const PLATES = {
  water1: { text: "水面。波峰和波谷组成的规律向右移动。", facts: () => [['wavelength', `${M.LAMBDA} m`], ['amplitude', `${M.AMP} m`]] },
  calm1: { text: "平静水面:没有波时水所在的位置。", facts: () => [] },
  float1: { text: "一个浮标。波经过时,它在原地上下浮动。", facts: s => [["当前高度", `${M.height(0, s.c).toFixed(1)} m`], ["已经过的波峰", String(M.passed(s.c))]] },
  amp1: { text: "波幅:从平静水面到波峰的高度。", facts: () => [['amplitude', `${M.AMP} m`]] },
  wl1: { text: "波长:从一个波峰到下一个波峰的距离。", facts: () => [['wavelength', `${M.LAMBDA} m`], ["每隔这么长时间过一个波峰", `${M.PERIOD} s`]] },
  small3: { text: "一个小波。它只把浮标抬高一点点。", facts: () => [['amplitude', `${M.SMALL} m`]] },
  big3: { text: "一个大波,波长相同。它带着更多的能量。", facts: () => [['amplitude', `${M.BIG} m`], ["倍于小波", String(M.TIMES)]] },
  lamp4: { text: "一盏信号灯。短闪是点,长闪是划。", facts: s => [['lamp', M.flashAt(s.c) >= 0 ? 'on' : 'off']] },
  code4: { text: `信息 ${M.WORD},每闪一次对应一个符号。红色的符号正在发送。`, facts: () => M.marks.map((m, i) => [M.WORD[i], code(m)]) },
  grid5: { text: "图片:一个方格网,一次发送一个方格。", facts: s => [["已收到的方格", `${M.sent(s.c)} of ${M.CELLS}`]] },
  ones5: { text: "1:组成爱心的有颜色的方格。", facts: () => [['1s', String(M.ONES)]] },
  zeros5: { text: "0:爱心周围空白的方格。", facts: () => [['0s', String(M.CELLS - M.ONES)]] },
};
