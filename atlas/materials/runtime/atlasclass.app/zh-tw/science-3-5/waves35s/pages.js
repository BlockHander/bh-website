// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => s.split('').join(' ').replace(/\./g, '•').replace(/-/g, '–');

export const PAGES = [
  {
    kicker: "第 5 章", title: "波與資訊", sub: "漣漪、規律與密碼",
    body: `
      <p class="lede"><b>波</b>是一種會移動的規律。波把能量從一個地方帶到另一個地方,規律也可以帶著訊息。</p>
      <p>圖中,水波從左向右掠過水面。紅色的浮標跟著波起伏:越過每個波峰時上升,落入每個波谷時下降。</p>`,
    cam: { target: [ST.wave, 0.2, 0], az: -18, el: 22, dist: 34 }, lit: 'water1', look: {}, scene: 'wave',
    fig: "水面上的波",
  },
  {
    kicker: "5.1 · 4 年級", title: "波的各個部分", sub: "波峰、波谷、振幅和波長",
    body: `
      <p class="lede">水波有高處和低處規律地交替出現。</p>
      <ul class="rules">
        <li><b>波峰</b>是高點。<b>波谷</b>是低點。</li>
        <li><b>振幅</b>是波峰高出平靜水面的高度。這裡是 ${M.AMP} 公尺(虛構的大小)。</li>
        <li><b>波長</b>是從一個波峰到下一個波峰的距離。這裡是 ${M.LAMBDA} 公尺。</li>
      </ul>
      <p>每隔 ${M.PERIOD} 秒,就有一個新的波峰到達浮標。在 ${M.RUN} 秒內,有 ${M.CRESTS} 個波峰經過。</p>`,
    cam: { target: [ST.wave, 0.6, 0], az: 0, el: 10, dist: 32 }, lit: 'amp1', look: {}, scene: 'wave',
    fig: "振幅與波長",
  },
  {
    kicker: "5.2 · 4 年級", title: "波會移動東西", sub: "能量在傳遞;水留在原地",
    body: `
      <p class="lede">看看紅色的浮標。它上上下下地起伏,但待在同一個地方。</p>
      <p>波在水面上移動,但水本身並不會跟著一起走。波帶著走的是<b>能量</b>。那股能量把浮標抬起來,又讓它落下去。</p>
      <p>波到達岸邊時,能推動沙子、撞倒東西。那就是它從遠方帶來的能量。</p>`,
    cam: { target: [ST.wave, 0.4, 1], az: -30, el: 14, dist: 26 }, lit: 'float1', look: {}, scene: 'wave',
    fig: "在原地起伏的浮標",
  },
  {
    kicker: '5.3 · Grade 4', title: "波越大,能量越多", sub: "振幅,以及聲音是一種波",
    body: `
      <p class="lede">振幅比較大的波,帶著比較多的能量。</p>
      <p>圖中的兩個波波長一樣。大波的振幅是 ${M.BIG} 公尺,是小波 ${M.SMALL} 公尺的 ${M.TIMES} 倍(虛構的大小)。它把自己的浮標抬高到 ${M.TIMES} 倍高。</p>
      <p><b>聲音</b>也是一種波。鼓面會<b>振動</b>,也就是非常快地來回移動。它推動空氣,波就穿過空氣傳到你的耳朵。用力敲鼓,比較大的振動就會發出比較大的聲音。</p>`,
    cam: { target: [ST.compare + 1, 0, 0], az: -20, el: 26, dist: 32 }, lit: 'big3', look: {}, scene: 'compare',
    fig: "一個小波和一個大波",
  },
  {
    kicker: '5.4 · Grade 4', title: "規律能傳遞訊息", sub: "摩斯密碼",
    body: `
      <p class="lede">一種規律可以傳遞訊息。在<b>摩斯密碼</b>裡,每個字母都是由短訊號(點)和長訊號(劃)組成的規律。</p>
      ${rows(['letter', 'code'], ['S', 'O', 'E', 'T'].map(l => [l, code(M.MORSE[l])]))}
      <p>燈閃出<b>${M.WORD}</b>,這是求救的信號:${M.marks.map(code).join('  ')}。一劃的長度是一點的 ${M.DASH} 倍,字母之間還會有比較長的停頓。</p>
      <p>同樣的規律可以用聲音來發送,像是嗶聲或鼓聲,也可以用光,像是船上的閃光。</p>`,
    cam: { target: [ST.morse, 1.1, 0], az: 0, el: 22, dist: 28 }, lit: 'code4', look: {}, scene: 'morse',
    fig: "用閃光發出的 SOS",
  },
  {
    kicker: '5.5 · Grade 4', title: "由 1 和 0 組成的密碼", sub: "電腦怎麼傳送圖片",
    body: `
      <p class="lede">電腦和手機把文字、聲音和圖片,當成只有兩種訊號的規律來傳送:開和關,寫成 <b>1</b> 和 <b>0</b>。這叫做<b>數位</b>密碼。</p>
      <p>這幅圖是 ${M.COLS} 乘 ${M.ROWS} 個方格的格子。每個方格都用一個數字傳送:1 代表有顏色,0 代表空白。方格一個一個、一列一列地送到,愛心就出現了。</p>
      <p>這個密碼有 ${M.CELLS} 個數字,其中 ${M.ONES} 個是 1。真正的照片也是同樣的道理,只是有幾百萬個方格。</p>`,
    cam: { target: [ST.pixels + 0.8, 0, 0], az: 0, el: 58, dist: 26 }, lit: 'ones5', look: {}, scene: 'pixels',
    fig: "一格一格出現的愛心",
  },
];

export const PLATES = {
  water1: { text: "水面。波峰和波谷的規律向右移動。", facts: () => [['wavelength', `${M.LAMBDA} m`], ['amplitude', `${M.AMP} m`]] },
  calm1: { text: "平靜的水位:沒有波的時候,水所在的高度。", facts: () => [] },
  float1: { text: "一個浮標。波經過時,它在原地上上下下地起伏。", facts: s => [["目前高度", `${M.height(0, s.c).toFixed(1)} m`], ["已經過的波峰", String(M.passed(s.c))]] },
  amp1: { text: "振幅:從平靜的水位到波峰。", facts: () => [['amplitude', `${M.AMP} m`]] },
  wl1: { text: "波長:從一個波峰到下一個波峰。", facts: () => [['wavelength', `${M.LAMBDA} m`], ["每隔這麼久有一個波峰經過", `${M.PERIOD} s`]] },
  small3: { text: "一個小波。它只把浮標抬高一點點。", facts: () => [['amplitude', `${M.SMALL} m`]] },
  big3: { text: "一個大波,波長相同。它帶著比較多的能量。", facts: () => [['amplitude', `${M.BIG} m`], ["倍於小波", String(M.TIMES)]] },
  lamp4: { text: "一盞信號燈。短閃是點,長閃是劃。", facts: s => [['lamp', M.flashAt(s.c) >= 0 ? 'on' : 'off']] },
  code4: { text: `訊息 ${M.WORD},每閃一次就是一個記號。紅色的記號正在發送。`, facts: () => M.marks.map((m, i) => [M.WORD[i], code(m)]) },
  grid5: { text: "圖片:一格一格的方格,一次送一個。", facts: s => [["已收到的方格", `${M.sent(s.c)} of ${M.CELLS}`]] },
  ones5: { text: "1:構成愛心的有顏色的方格。", facts: () => [['1s', String(M.ONES)]] },
  zeros5: { text: "0:愛心周圍的空白方格。", facts: () => [['0s', String(M.CELLS - M.ONES)]] },
};
