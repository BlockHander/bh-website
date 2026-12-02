// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every hue and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const names = is => is.map(i => M.HUES[i]).join(', ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第2章", title: "色彩理論", sub: "色相環、明度、配色和色溫",
    body: `
      <p class="lede"><b>色相環</b>把色相按彩虹的順序排成一個圓，讓你看出它們之間的關係。</p>
      <p>這是畫家用的 ${M.N} 色相環。它的三個<b>原色</b>是 ${names(M.PRIMARY)}：你無法用其他顏料把它們混出來，但幾乎所有其他色相都能由它們混成。</p>
      <p>色彩理論是一組工具，讓你有目的地選擇顏色：哪些可以混在一起、哪些會互相衝突、哪些讓人覺得平靜、哪些會往前跳出來。</p>`,
    cam: cam('open', 42, { dy: 2.6, el: 8 }), lit: 'primaries', look: {}, scene: 'open',
    fig: "十二色相的色相環",
  },
  {
    kicker: '2.1', title: "原色、間色和複色", sub: "什麼混成什麼",
    body: `
      <p class="lede">把兩個原色混在一起，就得到<b>間色</b>，它在色相環上位在兩者的正中間。</p>
      ${tbl(['mix', 'makes'], M.MIXES.map(([a, b, c]) => [`${M.HUES[a]} + ${M.HUES[b]}`, M.HUES[c]]))}
      <p>把一個原色和它旁邊的間色混在一起，就得到<b>複色</b>。它的名稱把原色放在前面：${names(M.TERTIARY)}。</p>
      <p>這樣就有 ${M.PRIMARY.length} 個原色、${M.SECONDARY.length} 個間色和 ${M.TERTIARY.length} 個複色：總共 ${M.N} 個色相。</p>
      <p>顏料的混合方式和光不一樣。螢幕用紅、綠、藍混合色光；印表機用青、洋紅、黃墨水。畫家用的紅、黃、藍色相環，就是美術教室裡混顏料時使用的那一種。</p>`,
    cam: cam('mix', 40, { dy: 0.8 }), lit: 'mixed', look: {}, scene: 'mix',
    fig: "兩個原色混成一個間色",
  },
  {
    kicker: '2.2', title: "明度：淡色、暗色和灰調", sub: "更亮、更暗、更灰",
    body: `
      <p class="lede">每個顏色也都有<b>明度</b>：它有多亮或多暗。</p>
      <ul class="rules"><li><b>淡色：</b>一個色相加上白色。粉紅是紅色的淡色。</li><li><b>暗色：</b>一個色相加上黑色。栗紅是紅色的暗色。</li><li><b>灰調：</b>一個色相加上灰色。它比較黯淡、比較安靜。</li></ul>
      <p>圖中在紅色裡加了 ${M.LEVELS.map(x => `${x * 100}%`).join(', ')} 的白色、黑色或灰色。</p>
      <p>純色相的明度也各不相同。在色相環上，${M.HUES[M.LIGHTEST]} 最亮，${M.HUES[M.DARKEST]} 最暗。把一幅畫用黑白拍下來，你看到的就只剩明度。</p>`,
    cam: cam('value', 44, { dy: 2.4 }), lit: 'tints', look: {}, scene: 'value',
    fig: "紅色的淡色、暗色和灰調",
  },
  {
    kicker: '2.3', title: "配色方案", sub: "哪些顏色搭在一起的計畫",
    body: `
      <p class="lede"><b>配色方案</b>是從色相環上挑選顏色的計畫。圖中每次都從 ${M.HUES[M.BASE]} 出發。</p>
      ${tbl(['scheme', "它挑出的顏色", `from ${M.HUES[M.BASE]}`], M.SCHEMES.map(([n, d, f]) => [n, d, names(f(M.BASE))]))}
      <p><b>補色</b>彼此位在相對的位置。並排放在一起時，它們會讓彼此看起來更鮮亮，這就是運動隊伍和標誌常用它們的原因。混在一起時，它們會互相抵消，變成黯淡的棕色或灰色。</p>
      <p><b>類似色</b>讓人覺得平靜、自然，像日落或森林。<b>單色</b>配色是所有配色中最統一的。</p>`,
    cam: cam('schemes', 42, { dy: 2.2, el: 8 }), lit: 'picked', look: {}, scene: 'schemes',
    fig: "從紅色出發的五種配色",
  },
  {
    kicker: '2.4', title: "暖色與冷色", sub: "色溫、氣氛與深度",
    body: `
      <p class="lede">色相環的一半讓人覺得<b>溫暖</b>，像火和太陽：${names(M.WARM)}。另一半讓人覺得<b>涼爽</b>，像水和陰影：${names(M.COOL)}。</p>
      <p>暖色看起來會<b>往前</b>走；冷色看起來會<b>往後</b>沉。風景畫家就用這個方法：遠方的山丘畫得比較藍，而一棟暖紅色的穀倉會從綠色的田野中跳出來。</p>
      <p>色溫也決定氣氛。暖色讓人覺得有活力或憤怒；冷色讓人覺得平靜或悲傷。${M.HUES[5][0].toUpperCase() + M.HUES[5].slice(1)}和${M.HUES[11]}位在中間，可以偏向任何一邊。</p>`,
    cam: cam('temp', 42, { dy: 2.4, az: 28, el: 10 }), lit: 'warm', look: {}, scene: 'temp',
    fig: "暖色向前，冷色向後",
  },
];

export const PLATES = {
  primaries: { text: "顏料的三個原色。它們在色相環上平均分開。", facts: () => [['hues', names(M.PRIMARY)], ['spacing', `每隔 ${M.N / 3} 個色相`]] },
  secondaries: { text: "每個間色都位在兩個原色的正中間，是由它們混成的。", facts: () => M.MIXES.map(([a, b, c]) => [M.HUES[c], `${M.HUES[a]} + ${M.HUES[b]}`]) },
  tertiaries: { text: "六個複色：一個原色加上它旁邊的間色，名稱把原色放在前面。", facts: () => [['count', `${M.TERTIARY.length}`], ['example', M.HUES[1]]] },
  paints: { text: "兩種原色顏料，即將被混在一起。", facts: s => { const [a, b] = M.MIXES[M.mixAt(s).k]; return [['paints', `${M.HUES[a]} and ${M.HUES[b]}`]]; } },
  mixed: { text: "它們的混色：在色相環上位於兩者之間的間色。", facts: s => { const [, , c] = M.MIXES[M.mixAt(s).k]; return [['makes', M.HUES[c]], ['kind', 'secondary']]; } },
  pure: { text: "紅色，直接從顏料管擠出來。", facts: () => [['added', 'nothing']] },
  tints: { text: "淡色：紅色加上白色。明度變亮。", facts: () => M.LEVELS.map(o => [`${o * 100}% 白`, 'tint']) },
  shades: { text: "暗色：紅色加上黑色。明度變暗。", facts: () => M.LEVELS.map(o => [`${o * 100}% 黑`, 'shade']) },
  tones: { text: "灰調：紅色加上灰色。變得黯淡，明度改變得比較少。", facts: () => M.LEVELS.map(o => [`${o * 100}% 灰`, 'tone']) },
  wheel2: { text: "十二個色相的色相環，用來挑選配色方案。", facts: () => [['hues', `${M.N}`], ["從這裡出發", M.HUES[M.BASE]]] },
  picked: { text: "這個配色方案挑出的色相。", facts: s => { const [n, , f] = M.SCHEMES[M.schemeAt(s).k]; return [['scheme', n], ['hues', names(f(M.BASE))]]; } },
  warm: { text: "色相環的暖色那一半：它看起來朝你走過來。", facts: () => [['hues', names(M.WARM)]] },
  cool: { text: "冷色那一半：它看起來往後沉下去。", facts: () => [['hues', names(M.COOL)]] },
  between: { text: "位在暖色與冷色交界上的兩個色相。", facts: () => [['hues', `${M.HUES[5]}, ${M.HUES[11]}`]] },
};
