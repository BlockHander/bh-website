// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const O = M.MIC, T = M.TEL;

export const PAGES = [
  {
    kicker: "第 4 章", title: "光學儀器", sub: "眼睛、放大鏡、顯微鏡與望遠鏡",
    body: `
      <p class="lede">光學儀器是幾片排列好的透鏡，讓最後的像落在眼睛能使用的位置，變得更大、更亮，或兩者兼具。</p>
      <p>圖中，望遠鏡把恆星的平行光通過長焦距的物鏡，聚成一點，再通過短焦距的目鏡射出，又成為平行光，但傾斜程度是原來的 ${Math.abs(M.TEL_M)} 倍。當恆星在天空中移動時，它的像移動的幅度是八倍。</p>
      <p>本章從所有儀器所服務的對象，也就是眼睛開始，再用第 3 章的透鏡建構放大鏡、複式顯微鏡與望遠鏡，最後談限制它們所有的因素：進入的光有多少，以及真實的透鏡能把光聚得多清晰。</p>
`,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telOut', look: {}, scene: 'telescope',
    fig: "折射望遠鏡",
  },
  {
    kicker: '4.1', title: "眼睛", sub: "屈光力會改變的透鏡",
    body: `
      <p class="lede">眼睛以兩個元件對焦：彎曲的角膜負責約三分之二的折射，以及它後方的水晶體。把眼睛當作一片薄透鏡，視網膜在其後 ${M.RETINA} cm（稱為<b>簡化眼</b>），放鬆、對焦在無限遠的眼睛，其屈光力為</p>
      <div class="eq">${tex(String.raw`P = \frac{1}{${(M.RETINA / 100).toFixed(4)}\ \text{m}} = ${M.P_RELAXED.toFixed(1)}\ \text{D}`)}</div>
      <p>像距是固定的，所以要看較近的物體，眼睛必須讓水晶體變強。肌肉使水晶體變圓：這叫做<b>調節</b>。要對焦在標準的<b>近點</b> ${M.NEAR} cm，屈光力必須增加 1/${(M.NEAR / 100).toFixed(2)} m = ${M.ACCOMMODATION.toFixed(1)} D，達到 ${M.P_NEAR.toFixed(1)} D。圖中，物體從遠處移到 ${M.NEAR} cm，水晶體變厚，使像維持在視網膜上。</p>
      <p>調節的範圍隨年齡縮小，到 60 歲約只剩 1 D，這就是為什麼人到中年會需要老花眼鏡（<b>老花眼</b>）。</p>
      <p><b>近視</b>的眼睛相對於眼軸長度太強：它無法對焦在<b>遠點</b>之外。遠點在 ${M.MYOPE.far} cm 時，凹透鏡必須讓遠處的物體看起來像在 ${M.MYOPE.far} cm 處，所以 <i>f</i> = ${f(M.MYOPE_F, 0)} cm，<i>P</i> = ${f(M.MYOPE_P, 1)} D。<b>遠視</b>的眼睛，近點在 ${M.HYPER.near} cm，需要一片凸透鏡，把 ${M.NEAR} cm 外一頁書的像成在 ${M.HYPER.near} cm 處：</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{${M.NEAR}} - \frac{1}{${M.HYPER.near}} \;\Rightarrow\; f = ${M.HYPER_F.toFixed(1)}\ \text{cm},\ P = +${M.HYPER_P.toFixed(1)}\ \text{D}`)}</div>
`,
    cam: { target: [ST.eye - 1.7, 0, 0], az: 0, el: 6, dist: 42 }, lit: 'eyeLens', look: {}, scene: 'eye',
    fig: "眼睛的調節",
  },
  {
    kicker: '4.2', title: "放大鏡", sub: "放大的是視角，不是大小",
    body: `
      <p class="lede">一個東西看起來有多大，取決於它在眼睛處所張的角度。把它拿近會讓角度變大，但眼睛無法對焦在比 ${M.NEAR} cm 更近的地方。凸透鏡讓它仍然可以更靠近。</p>
      <p>把物體放在透鏡的焦點上，光線就平行射出：放鬆的眼睛看到無限遠處的虛像，所張的角度是 <i>h</i>/<i>f</i>，而不是 <i>h</i>/${M.NEAR} cm。<b>角放大率</b>為</p>
      <div class="eq">${tex(String.raw`m_\theta = \frac{${M.NEAR}\ \text{cm}}{f} = \frac{${M.NEAR}}{${M.MAG.f}} = ${M.MAG_INF}`)}</div>
      <p>把物體稍微移到 <i>F</i> 之內，到 ${M.MAG_SO_NEAR.toFixed(2)} cm，虛像就移近到 ${M.NEAR} cm，也就是眼睛能對焦的最近處；放大率升到 1 + ${M.NEAR}/<i>f</i> = ${M.MAG_NEAR}。圖中，物體在 ${M.MAG_SO_NEAR.toFixed(2)} 與 ${M.MAG.far} cm 之間滑動，虛線向回延伸，得到在物體同側、距透鏡 ${M.NEAR} 到 ${f(-M.imageAt(M.MAG.f, M.MAG.far), 0)} cm 之間的大而正立的像。把物體推到 <i>F</i>，那個像就退到無限遠。</p>
      <p>焦距越短，放大越多，但強的單片透鏡會嚴重失真；實用的放大鏡大約止於 10×。超過這個倍數，用兩片透鏡效果更好。</p>
`,
    cam: { target: [ST.magnifier - 6.3, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'magImage', look: {}, scene: 'magnifier',
    fig: "放大鏡",
  },
  {
    kicker: '4.3', title: "複式顯微鏡", sub: "兩級放大",
    body: `
      <p class="lede">顯微鏡的<b>物鏡</b>是短焦距的透鏡，對放在焦點外一點點的標本，成一個放大的倒立實像。<b>目鏡</b>是一個放大鏡，再把這個像放大一次。</p>
      <p>圖中，物鏡的 <i>f</i> = ${O.fo} cm，標本在 ${O.so} cm 處，所以第一個像成在</p>
      <div class="eq">${tex(String.raw`s_i = \frac{1}{1/${O.fo} - 1/${O.so}} = ${M.MIC_SI.toFixed(0)}\ \text{cm}, \qquad m_o = -\frac{${M.MIC_SI.toFixed(0)}}{${O.so}} = ${f(M.MIC_MO, 0)}`)}</div>
      <p>目鏡（<i>f</i> = ${O.fe} cm）的位置使那個像正好在它的焦點上，距物鏡 ${M.MIC_X.toFixed(1)} cm，所以光線平行射出，目鏡再增加 ${M.NEAR}/${O.fe} = ${M.MIC_ME}×。總放大率是兩者的乘積，${f(M.MIC_M, 0)}。</p>
      <p>真實的儀器中，第一個像位於物鏡焦點之外一段標準的<b>鏡筒長度</b> <i>L</i> 處，得到</p>
      <div class="eq">${tex(String.raw`M = -\frac{L}{f_o}\cdot\frac{${M.NEAR}\ \text{cm}}{f_e} = -\frac{${M.LAB.L}}{${M.LAB.fo}}\cdot\frac{${M.NEAR}}{${M.LAB.fe}} = ${f(M.LAB_M, 0).replace('−', '-')}`)}</div>
      <p>對於 ${M.LAB.L * 10} mm 的鏡筒、${M.LAB.fo * 10} mm 的物鏡（標示為 40×）與 ${M.LAB.fe * 10} mm 的目鏡（10×）。放大超過約 1000× 不會顯示更多細節：繞射（第 6 章）會把比光波長的一半更細的東西模糊掉。</p>
`,
    cam: { target: [ST.microscope + 7.2, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'micRays', look: {}, scene: 'microscope',
    fig: "複式顯微鏡",
  },
  {
    kicker: '4.4', title: "望遠鏡", sub: "放大視角",
    body: `
      <p class="lede">恆星實際上位於無限遠：它的光以平行光線抵達，傾斜的角度就是恆星的角度 θ。望遠鏡的物鏡把光線聚到焦平面上的一點，離軸的距離為 <i>f</i><sub>o</sub> tan θ。</p>
      <p>目鏡與它共用那個焦平面（鏡筒長 <i>f</i><sub>o</sub> + <i>f</i><sub>e</sub>），所以光從目鏡射出時又成為平行光，新的角度 θ′ 滿足 tan θ′ = (<i>f</i><sub>o</sub>/<i>f</i><sub>e</sub>) tan θ。角放大率為</p>
      <div class="eq">${tex(String.raw`M = -\frac{f_o}{f_e} = -\frac{${T.fo}}{${T.fe}} = ${f(M.TEL_M, 0).replace('−', '-')}`)}</div>
      <p>負號表示：<b>克卜勒式</b>望遠鏡由兩片凸透鏡組成，看到的天空是上下顛倒的。圖中，恆星在 ${f(T.lo)}° 與 ${f(T.hi)}° 之間移動，射出的光在 ${f(M.telOut(T.hi))}° 與 ${f(M.telOut(T.lo))}° 之間擺動。<b>伽利略式</b>望遠鏡在焦點之前放一片凹透鏡當目鏡，得到正立的視野，就像歌劇望遠鏡那樣。</p>
      <p>一架小型折射望遠鏡，物鏡 ${M.SCOPE.fo} mm、目鏡 ${M.SCOPE.fe} mm，放大 ${M.SCOPE_M}×：約 ${M.MOON}° 寬的滿月，會填滿 ${(M.MOON * M.SCOPE_M).toFixed(0)}° 的視野。不過，放大率不是最重要的。望遠鏡更大的任務是收集光，這隨物鏡的面積增加，以及解析細節，這隨它的直徑增加（第 6 章）。</p>
`,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telImage', look: {}, scene: 'telescope',
    fig: "折射望遠鏡",
  },
  {
    kicker: '4.5', title: "孔徑與像差", sub: "f 值，以及為什麼一片透鏡不夠",
    body: `
      <p class="lede"><b>孔徑光闌</b>，也就是相機鏡頭的光圈或眼睛的瞳孔，限制透鏡接受的光線束。它的直徑 <i>D</i> 決定 <b>f 值</b>：</p>
      <div class="eq">${tex(String.raw`N = \frac{f}{D}`)}</div>
      <p>到達像上每一點的光量，與光闌的面積除以像的面積成正比，也就是與 <i>D</i>²/<i>f</i>² 成正比，即與 1/<i>N</i>² 成正比。相機光圈每級差 √2：${M.STOPS.map(n => `<i>f</i>/${n}`).join(', ')}。每一級讓光量減半；從 <i>f</i>/2.8 到 <i>f</i>/4，光量減少 (4/2.8)² = ${M.lightRatio(2.8, 4).toFixed(2)} 倍。光圈越小，景深也越大，因為光錐比較窄。</p>
      <p>真實的透鏡有<b>像差</b>。它邊緣的光線聚焦在比中心光線更近的地方（球面像差，就像第 2 章的鏡面），而且它會色散。用第 1 章的火石玻璃做成的單片透鏡，在黃光下 <i>f</i> = ${M.AP.f} cm，藍光聚焦在</p>
      <div class="eq">${tex(String.raw`f_F = f_d\,\frac{n_d - 1}{n_F - 1} = ${M.F_BLUE.toFixed(2)}\ \text{cm}`)}</div>
      <p>而紅光在 ${M.F_RED.toFixed(2)} cm，兩者相差 ${(M.LCA * 10).toFixed(1)} mm：這是<b>色像差</b>，每個邊緣都會出現彩色的邊。圖中，光闌開開合合；各色的焦點位置不變，但它們之間的模糊隨 <i>D</i> 增大。解決的辦法是<b>消色差雙合透鏡</b>：一片凸的冕牌玻璃透鏡，與一片較弱的凹火石玻璃透鏡膠合在一起，它們的色散在兩個波長處互相抵消。切斯特・穆爾・霍爾在 1730 年代做出第一片；約翰・多隆德在 1758 年取得專利。</p>
`,
    cam: { target: [ST.aperture + 6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'stop', look: {}, scene: 'aperture',
    fig: "孔徑光闌與色像差",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${f(x, 2)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  globe: { text: `眼睛，畫成簡化眼：一片透鏡，視網膜在其後 ${M.RETINA} cm。`, facts: () => [["透鏡到視網膜", cm(M.RETINA)]] },
  retina: { text: "視網膜，眼睛後方對光敏感的一層。像必須落在上面才會清晰。", facts: () => [["像距", cm(M.RETINA)]] },
  eyeLens: { text: "眼睛的聚焦能力，角膜與水晶體合計。眼睛的肌肉讓水晶體變圓，為近處的物體增加屈光力。", facts: s => fx(s, 'eye', c => { const V = M.eyeV(c); return [['object', Number.isFinite(M.eyeS(V)) ? cm(M.eyeS(V)) : "遠處"], ['power', `${(M.P_RELAXED + V).toFixed(1)} D`]]; }) },
  eyeRays: { text: "來自正前方一點的光線。這一點越近，光線抵達時擴散得越多，透鏡就必須把它們折得越多。", facts: s => fx(s, 'eye', c => [["擴散（聚散度）", `${M.eyeV(c).toFixed(2)} D`]]) },
  magLens: { text: `一個放大鏡，f = +${M.MAG.f} cm。`, facts: () => [['f', cm(M.MAG.f)], ["像在 ∞", `${M.MAG_INF}×`], ["像在 25 cm", `${M.MAG_NEAR}×`]] },
  magObject: { text: `物體，高 ${M.MAG.h} cm，在 F 與 ${M.MAG_SO_NEAR.toFixed(2)} cm 之間滑動。`, facts: s => fx(s, 'magnifier', c => [["<i>s</i><sub>o</sub>", cm(M.magSo(c))]]) },
  magImage: { text: "虛像：正立、放大，而且夠遠，眼睛可以對焦。", facts: s => fx(s, 'magnifier', c => { const so = M.magSo(c), si = M.imageAt(M.MAG.f, so); return [["<i>s</i><sub>i</sub>", Math.abs(si) > 1e4 ? '∞' : cm(si)], ["角放大率", `${(M.NEAR / M.MAG.f + (Math.abs(si) > 1e4 ? 0 : M.NEAR / Math.abs(si))).toFixed(2)}×`]]; }) },
  magRays: { text: "從頂端出發的兩條光線：一條平行於光軸，從遠側的 F 射出；一條通過中心，直接前進。向回延伸，它們在虛像處相交。", facts: () => [] },
  objective: { text: `物鏡，f = ${O.fo} cm。它對標本成一個放大的倒立實像。`, facts: () => [["<i>f</i><sub>o</sub>", cm(O.fo)], ["<i>m</i><sub>o</sub>", f(M.MIC_MO, 0)]] },
  eyepiece: { text: `目鏡，f = ${O.fe} cm，距物鏡 ${M.MIC_X.toFixed(1)} cm：是第一個像的放大鏡。`, facts: () => [["<i>f</i><sub>e</sub>", cm(O.fe)], ["<i>m</i><sub>e</sub>", `${M.MIC_ME}×`]] },
  specimen: { text: `標本，在物鏡前 ${O.so} cm，剛好在它的焦點外。`, facts: () => [["<i>s</i><sub>o</sub>", cm(O.so)]] },
  micImage: { text: "第一個實像，在目鏡的焦點上。", facts: () => [['at', cm(M.MIC_SI)], ['size', `標本的 ${Math.abs(M.MIC_MO)}×，倒立`]] },
  micRays: { text: "從標本頂端出發的三條光線。它們在第一個像處相交，並平行射出目鏡，讓眼睛放鬆地觀看。", facts: () => [['total', `${f(M.MIC_M, 0)}×`]] },
  telObjective: { text: `物鏡，f = ${T.fo} cm。`, facts: () => [["<i>f</i><sub>o</sub>", cm(T.fo)]] },
  telEyepiece: { text: `目鏡，f = ${T.fe} cm，在物鏡後 ${T.fo + T.fe} cm。`, facts: () => [["<i>f</i><sub>e</sub>", cm(T.fe)], ['M', f(M.TEL_M, 0)]] },
  telImage: { text: "恆星的像，是兩片透鏡共用的焦平面上的一點。", facts: s => fx(s, 'telescope', c => [['height', cm(T.fo * Math.tan(M.telA(c) * Math.PI / 180))]]) },
  telIn: { text: "來自遠方恆星的平行光，以很小的角度抵達。", facts: s => fx(s, 'telescope', c => [['θ', deg(M.telA(c))]]) },
  telOut: { text: "離開目鏡的光，又成為平行光，在光軸的另一側有較大的角度：視野是倒立的。", facts: s => fx(s, 'telescope', c => [['θ′', deg(-M.telOut(M.telA(c)))], ["tan θ′ / tan θ", f(M.TEL_M, 0)]]) },
  apLens: { text: `一片高折射率火石玻璃的單片透鏡，在黃光下 f = ${M.AP.f} cm。`, facts: () => [["f（藍）", cm(M.F_BLUE)], ["f（紅）", cm(M.F_RED)]] },
  stop: { text: "孔徑光闌。把它開到直徑 D，進光量與 D² 成正比，也就是與 1/N² 成正比。", facts: s => fx(s, 'aperture', c => { const D = M.apD(c); return [['D', cm(D)], ['N', `f/${M.fNumber(D).toFixed(1)}`]]; }) },
  apRed: { text: "紅光。玻璃對它折射得最少，所以它聚焦得最遠。", facts: () => [['focus', cm(M.F_RED)]] },
  apBlue: { text: "藍光。玻璃對它折射得最多，所以它聚焦得最近。", facts: () => [['focus', cm(M.F_BLUE)], ["紅 − 藍", cm(M.LCA)]] },
};
