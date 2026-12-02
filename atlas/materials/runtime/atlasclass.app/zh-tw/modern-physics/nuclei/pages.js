// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MS = M.MASS;
const lam = Math.LN2 / (M.RA.half * M.YEAR), NRA = M.NA / M.RA.A;

export const PAGES = [
  {
    kicker: "第 6 章", title: "原子核", sub: "大小、結合、衰變、核分裂與核融合",
    body: `
      <p class="lede">原子核由質子和中子組成,合稱<b>核子</b>,靠強核力抵抗質子之間的電斥力而束縛在一起。原子核寫成 <sup>A</sup>X:有 <i>Z</i> 個質子、<i>N</i> 個中子,質量數 <i>A</i> = <i>Z</i> + <i>N</i>。</p>
      <p>圖中畫的是整個章節的核心圖:每個核子的結合能對 <i>A</i> 的關係。它在輕原子核處陡峭上升,在鐵與鎳附近達到約 8.8 MeV 的峰值,然後朝鈾緩緩下滑。原子核只要有機會,就會往這條曲線的上坡移動。輕的靠核融合釋放能量,重的靠核分裂釋放能量。</p>
      <p>接下來會談:原子核有多大、為什麼有些會分裂、放射性衰變定律,以及核能發電與恆星背後的數字。</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'curve', look: {}, scene: 'binding',
    fig: "每個核子的結合能",
  },
  {
    kicker: '6.1', title: "大小與密度", sub: "R = 1.2 fm A^(1/3)",
    body: `
      <p class="lede">像拉塞福那樣的散射實驗,用更快的粒子來做,就能量出原子核的大小。每個原子核都符合同一條規則:</p>
      <div class="eq">${tex(String.raw`R = R_0A^{1/3}, \qquad R_0 = 1.2\ \text{fm}`)}</div>
      <p>其中 1 fm = 10<sup>−15</sup> m。體積 ∝ <i>R</i><sup>3</sup> ∝ <i>A</i>:每個核子佔的空間都一樣,就像把球裝進袋子裡一樣。核物質是一種幾乎不可壓縮的液體。</p>
      <p><b>例題。</b>鐵-56 的 <i>R</i> = 1.2 × 56<sup>1/3</sup> = ${f(M.radius(56), 2)} fm;鈾-238 則是 ${f(M.radius(238), 2)} fm。每個原子核的密度都相同:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m_u}{\frac43\pi R_0^3} = \frac{1.66\times10^{-27}\ \text{kg}}{\frac43\pi(1.2\times10^{-15}\ \text{m})^3} = ${ts(M.DENS, 1)}\ \text{kg/m}^3`)}</div>
      <p>一茶匙這樣的物質,重量約為十億公噸。中子星就是由它組成的。</p>`,
    cam: { target: [ST.size - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'u238', look: {}, scene: 'size',
    fig: "按比例畫出的四種原子核",
  },
  {
    kicker: '6.2', title: "結合能", sub: "決定核能的那條曲線",
    body: `
      <p class="lede">原子核的質量比它分開的質子與中子加起來還小(第 3 章)。這個差就是結合能。使用原子質量,電子就會互相抵消,</p>
      <div class="eq">${tex(String.raw`B = \left(Zm_{\text{H}} + Nm_n - M\right)c^2, \qquad 1\ \text{u} = ${M.U}\ \text{MeV}/c^2`)}</div>
      <p><b>例題。</b>氦-4:2(${M.MH}) + 2(${M.MN}) − ${MS.He4} = ${f(2 * M.MH + 2 * M.MN - MS.He4, 6)} u,所以 <i>B</i> = ${f(M.HE_B, 1)} MeV,也就是每個核子 ${f(M.HE_B / 4, 2)} MeV:對這麼輕的原子核來說,結合得異常緊密。</p>
      <p>就每個核子而言,<i>B</i>/<i>A</i> 在輕原子核處上升很快,因為每多一個核子,就有更多鄰居可以結合;並在鎳-62(${f(M.NI_BA, 3)} MeV)與鐵-56(${f(M.FE_BA, 3)} MeV)達到峰值。過了這裡,質子的斥力跨越整個原子核,而強力只抓得住近鄰,斥力慢慢占了上風:鈾-238 降到 ${f(M.perN(92, 238, MS.U238), 2)} MeV。</p>
      <p>這條曲線與魏茲塞克公式很接近,該公式把原子核當成帶電的液滴:一個體積項,減去表面項,減去庫侖斥力,再減去質子與中子數目不等的懲罰。</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'iron', look: {}, scene: 'binding',
    fig: "鐵附近的峰值",
  },
  {
    kicker: '6.3', title: "放射性衰變", sub: "N = N₀e^(−λt)",
    body: `
      <p class="lede">不穩定的原子核會在隨機的時刻衰變。它不會老化:它在下一秒衰變的機率是固定的 λ,稱為<b>衰變常數</b>。所以樣本呈指數減少,每經過一個<b>半衰期</b>就減半:</p>
      <div class="eq">${tex(String.raw`N = N_0e^{-\lambda t}, \qquad T_{1/2} = \frac{\ln 2}{\lambda}`)}</div>
      <p><b>活度</b>,也就是每秒衰變的次數,為 <i>A</i> = λ<i>N</i>,單位是貝克(1 Bq = 1 次衰變/s)。它也以相同的半衰期下降。</p>
      <p><b>例題。</b>1 克鐳-226(<i>T</i><sub>½</sub> = ${M.RA.half} 年)含有 <i>N</i> = ${sci(NRA)} 個原子核,λ = ln 2/(${M.RA.half} × 3.156 × 10<sup>7</sup> s) = ${sci(lam)} s<sup>−1</sup>:</p>
      <div class="eq">${tex(String.raw`A = \lambda N = ${ts(M.RA_ACT)}\ \text{Bq}`)}</div>
      <p>約為 1 居里,這個單位就是以鐳來定義的。<b>碳定年</b>使用碳-14(<i>T</i><sub>½</sub> = ${M.C14.half} 年):生物體內保持固定的比例,死後便開始衰變。活度只剩活體 1/8 的骨頭,已經過了 3 個半衰期,即 ${M.EX3_T.toLocaleString('en-US')} 年。</p>`,
    cam: { target: [ST.decay - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'law', look: {}, scene: 'decay',
    fig: "每經過一個半衰期就剩一半",
  },
  {
    kicker: '6.4', title: "α、β 與 γ", sub: "三種衰變方式,各有各的 Q",
    body: `
      <p class="lede">只有產物的質量小於母核時,衰變才會發生。質量差就是釋放的能量 <i>Q</i>。</p>
      <p><b>α 衰變</b>:重原子核拋出一個 <sup>4</sup>He 原子核。以鈾-238 為例,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{238}\text{U} &\to {}^{234}\text{Th} + \alpha \\ Q &= (${MS.U238} - ${MS.Th234} - ${MS.He4})(${M.U}) = ${M.QA.toFixed(2)}\ \text{MeV}\end{aligned}`)}</div>
      <p>動量由兩者平分,所以輕的 α 粒子拿走大部分能量:每次都是 ${f(M.KA, 2)} MeV,形成一條尖銳的譜線。</p>
      <p><b>β 衰變</b>:一個中子變成質子,並放出一個電子與一個反微中子。碳-14 → 氮-14 釋放 ${f(M.QB * 1000, 0)} keV。有三種產物時,能量可以任意分配,所以電子射出時的能量分布從零到最大值 <i>Q</i>。1930 年,包立就是從這個分布得知,有一種看不見的粒子,也就是微中子,帶走了其餘的能量。(β<sup>+</sup> 衰變是把質子變成中子,並放出正電子。)</p>
      <p><b>γ 衰變</b>:處於激發態的原子核落到較低的能態,放出一個光子,就像原子那樣,但能量大了百萬倍。鈷-60 經 β 衰變成鎳-60,後者接著放出 ${M.CO60[0]} 與 ${M.CO60[1]} MeV 的伽瑪射線。</p>`,
    cam: { target: [ST.modes, -0.4, 0], az: 0, el: 4, dist: 33 }, lit: 'beta', look: {}, scene: 'modes',
    fig: "α、β 與 γ",
  },
  {
    kicker: '6.5', title: "核分裂與核融合", sub: "從兩端往曲線上爬",
    body: `
      <p class="lede">鈾-235 原子核吸收一個慢中子後,會晃動、拉長,然後分裂成兩半,並釋放 2 或 3 個中子。一種典型的分裂:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{235}\text{U} + n &\to {}^{141}\text{Ba} + {}^{92}\text{Kr} + 3n \\ Q &= ${M.QF.toFixed(0)}\ \text{MeV}\end{aligned}`)}</div>
      <p>放射性的碎片在衰變時會釋放更多能量,每次分裂總共約 200 MeV:每公斤放出 ${sci(M.FISS_JKG, 1)} J,是燃燒的數百萬倍。放出的中子可以再分裂更多原子核,這就是<b>連鎖反應</b>,在反應爐中受到控制。</p>
      <p>在輕的那一端,原子核靠融合釋放能量。目前正在建造的核融合反應爐使用氘和氚:</p>
      <div class="eq">${tex(String.raw`{}^{2}\text{H} + {}^{3}\text{H} \to {}^{4}\text{He} + n, \qquad Q = ${M.QDT.toFixed(1)}\ \text{MeV}`)}</div>
      <p>核融合之所以困難,是因為原子核互相排斥:它們必須快到足以進入強力的作用範圍,溫度約需 100 百萬 K。太陽只要 15 百萬 K,靠緩慢的穿隧效應(一種量子效應)就能辦到。它的質子–質子鏈把 4 個質子變成氦-4,釋放 ${f(M.QPP, 1)} MeV。</p>`,
    cam: { target: [ST.fission + 0.2, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'fragments', look: {}, scene: 'fission',
    fig: "鈾分裂;氫融合",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const sz = (A, nm) => ({ text: `${nm},與其他原子核按相同比例畫出:質子為灰色,中子為白色。`, facts: () => [['A', `${A}`], ['R', `${M.radius(A).toFixed(2)} fm`]] });
export const PLATES = {
  he4: sz(4, 'Helium-4'), c12: sz(12, 'Carbon-12'), fe56: sz(56, 'Iron-56'), u238: sz(238, 'Uranium-238'),
  scalebar: { text: "5 fm 的比例尺。原子約大 100,000 倍。", facts: () => [] },
  curve: { text: "由魏茲塞克公式算出的每個核子的結合能,沿著穩定原子核的谷底。", facts: s => { const A = M.bcA(s.c); return [['A', A.toFixed(0)], ['B/A', `${M.semf(A).toFixed(2)} MeV`]]; } },
  data: { text: "由原子質量得到的測量值。", facts: () => M.NUC.filter(n => ['⁴He', '⁵⁶Fe', '²³⁸U'].includes(n[0])).map(([nm, Z, A, m]) => [nm, `${M.perN(Z, A, m).toFixed(3)} MeV`]) },
  iron: { text: "曲線的峰值,在 A = 60 附近。過了這裡,沒有任何原子核能靠變成別的東西來釋放能量。", facts: () => [['⁶²Ni', `${M.NI_BA.toFixed(3)} MeV`], ['⁵⁶Fe', `${M.FE_BA.toFixed(3)} MeV`]] },
  arrows: { text: "核融合爬上陡峭的左側;核分裂從右側滑下,朝曲線的中間移動。", facts: () => [] },
  sample: { text: "144 個放射性原子核(藍色)。每個在隨機的時刻衰變;灰點是已經衰變的。", facts: s => { const t = M.deT(s.c); return [['left', `${M.LIFE.filter(l => l > t).length}`], ['t', `${t.toFixed(2)} T½`]]; } },
  law: { text: "指數定律:一個半衰期後剩一半,兩個半衰期後剩四分之一,依此類推。", facts: s => { const t = M.deT(s.c); return [["預期的 N/N₀", (2 ** -t).toFixed(3)]]; } },
  count: { text: "樣本的實際計數。因為是隨機的,所以會在曲線附近起伏。", facts: s => { const t = M.deT(s.c); return [['N/N₀', (M.LIFE.filter(l => l > t).length / M.DE.n).toFixed(3)]]; } },
  alpha: { text: "α 衰變:一個 ⁴He 原子核帶走幾乎所有的 Q。", facts: () => [['Q', `${M.QA.toFixed(2)} MeV`], ["Kα", `${M.KA.toFixed(2)} MeV`]] },
  beta: { text: "β 衰變:一個中子變成質子;一個電子與一個反微中子分享能量。", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  gammad: { text: "γ 衰變:激發態的原子核放出一個光子,回到基態。", facts: () => [['γ₁', `${M.CO60[0]} MeV`], ['γ₂', `${M.CO60[1]} MeV`]] },
  spectrum: { text: "碳-14 β 衰變中電子的能量分布:連續的,從零到 Q。", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  uranium: { text: "鈾-235(畫的核子數比它的 235 少)。", facts: () => [['Z', '92'], ['N', '143']] },
  neutrons: { text: "中子:吸收 1 個,釋放 2 或 3 個。", facts: () => [] },
  fragments: { text: "兩個核分裂碎片,被它們之間的電斥力推開:大部分能量是它們的動能。", facts: () => [["Q(瞬發)", `${M.QF.toFixed(0)} MeV`], ["總計,含衰變", "≈ 200 MeV"]] },
  fusion: { text: "氘與氚融合成氦-4 和一個快中子。", facts: () => [['Q', `${M.QDT.toFixed(1)} MeV`], ['neutron', "14.1 MeV"], ['⁴He', "3.5 MeV"]] },
};
