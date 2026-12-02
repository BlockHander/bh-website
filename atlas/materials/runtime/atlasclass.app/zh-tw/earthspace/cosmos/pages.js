// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${Math.round(100 * x)}%`;

export const PAGES = [
  {
    kicker: "第2章", title: "大霹靂", sub: "宇宙起源於炙熱、緻密且正在膨脹的證據",
    body: `
      <p class="lede">大約 ${M.AGE} 十億年前，宇宙極為炙熱而緻密，此後一直在膨脹與冷卻。這就是<b>大霹靂理論</b>，它有三大主要證據。</p>
      <p>第一，遙遠星系的光被拉向紅端，而且星系越遠，被拉得越多：星系正在彼此遠離，空間正在膨脹。第二，整個天空都微微發出微波，那是早期宇宙的熱冷卻後留下的殘餘。第三，最古老的恆星與氣體幾乎全是氫和氦，比例正好符合炙熱的早期宇宙應該造出的結果。</p>
      <p>圖中顯示的是第一項：一片星系被拉開。選任何一個星系當作本星系（紅色），其他每個星系都從它遠離，越遠的越快。</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'home', look: {}, scene: 'expand',
    fig: "膨脹中的宇宙",
  },
  {
    kicker: '2.1', title: "來自遙遠星系的光", sub: "光譜，以及它們的譜線位移了多少",
    body: `
      <p class="lede">把星光展開成光譜，上面會有暗線，那是原子吸收特定波長的地方。每種元素都有自己的圖樣，就像條碼，所以這些譜線能顯示恆星或星系由什麼組成。</p>
      <p><b>圖。</b>上面一條是實驗室中的氫，譜線位在它們的靜止波長：Hα 在 ${M.LINES[0][1]} nm，Hβ 在 ${M.LINES[1][1]} nm，依此類推。下面一條是星系。它的圖樣相同，所以是同樣的氫，但每條譜線都落在較長的波長。光被拉向紅端：這就是<b>紅移</b>。</p>
      <p>位移量以下式測量</p>
      <div class="eq">${tex(String.raw`z = \frac{\lambda_{\text{seen}} - \lambda_{\text{rest}}}{\lambda_{\text{rest}}}`)}</div>
      <p>同一個星系的每條譜線都有相同的 <i>z</i>。對不太遠的星系來說，星系遠離我們的速度約為 ${tex.inline(String.raw`v \approx cz`)}。</p>
      <p><b>例題</b>（一個假想的星系）。Hα 在實驗室中位於 ${M.EX.rest} nm，觀測到在 ${M.EX.seen} nm：</p>
      <div class="eq">${tex(String.raw`z = \frac{${M.EX.seen} - ${M.EX.rest}}{${M.EX.rest}} = ${M.EX_Z.toFixed(4)}`)}</div>
      <div class="eq">${tex(String.raw`v \approx ${M.EX_Z.toFixed(4)} \times ${k(M.C_KMS)}\ \text{km/s} \approx ${k(M.EX_V)}\ \text{km/s}`)}</div>
      <p>少數鄰近的星系，如仙女座星系，是藍移的：它們正朝我們而來。但本星系群之外，幾乎每個星系都是紅移的。</p>`,
    cam: { target: [ST.spectra - 1.6, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'shift', look: {}, scene: 'spectra',
    fig: "向紅端位移的光譜",
  },
  {
    kicker: '2.2', title: "哈伯定律", sub: "星系越遠，退行得越快",
    body: `
      <p class="lede">1929 年，艾德溫·哈伯以維斯托·斯萊弗測得的紅移，以及亨莉耶塔·勒維特利用造父變星方法得到的距離為基礎，畫出星系速度對距離的圖。它們落在一條通過原點的直線上。</p>
      <div class="eq">${tex(String.raw`v = H_0\, d`)}</div>
      <p>斜率 <i>H</i><sub>0</sub> 就是<b>哈伯常數</b>。星系的距離以百萬秒差距（Mpc）計量（1 Mpc ≈ ${(M.MPC_LY / 1e6).toFixed(2)} 百萬光年），今日的測量給出的 <i>H</i><sub>0</sub> 介於約 ${M.H0_LO} 與 ${M.H0_HI} km/s/Mpc 之間；本章使用 ${M.H0}。（哈伯自己的值接近 ${M.H_1929}：他的距離太小。）</p>
      <p><b>例題。</b>第 2.1 頁的星系以約 ${k(M.EX_V)} km/s 退行，距離約為 ${k(M.EX_V)} ÷ ${M.H0} ≈ ${k(M.EX_D)} Mpc，大約 ${k(M.EX_D * M.MPC_LY / 1e6)} 百萬光年。</p>
      <p><b>倒著推。</b>如果每個星系一直以它現在的速度運動，那麼它們聚在一起之後經過的時間就是距離除以速度，<i>d</i>/<i>v</i> = 1/<i>H</i><sub>0</sub>，對所有星系都相同：</p>
      <div class="eq">${tex(String.raw`\frac{1}{H_0} = \frac{${(M.MPC_KM / 1e19).toFixed(3)} \times 10^{19}\ \text{km}}{${M.H0}\ \text{km/s}} \approx ${F(M.AGE_H)}\ \text{Gyr}`)}</div>
      <p>膨脹並不是等速的（重力使它減慢，而暗能量在最近幾十億年使它加快），但仔細推算的答案相去不遠：約 ${M.AGE} 十億年。</p>`,
    cam: { target: [ST.hubble, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'fit', look: {}, scene: 'hubble',
    fig: "哈伯定律",
  },
  {
    kicker: '2.3', title: "膨脹中的宇宙", sub: "沒有中心，沒有邊緣：空間本身在伸展",
    body: `
      <p class="lede">哈伯定律並不表示我們位於中心。如果空間本身在均勻地膨脹，從<i>任何</i>一個星系看出去，看到的正是這樣。</p>
      <p><b>圖。</b>一片上有星系網格的薄片被拉伸，直到每個距離都變成兩倍。原本離本星系 1 步的星系，最後離 2 步遠：它移動了 1 步。原本離 2 步的星系，最後離 4 步遠：它在同樣的時間內移動了 2 步，所以速度是兩倍。速度與距離成正比，這就是哈伯定律。把任何其他星系當作本星系，箭頭看起來都一樣。</p>
      <p>想想正在發酵的麵團裡的葡萄乾，或正被吹大的氣球上的點：沒有哪顆葡萄乾是中心，每一顆都看到其他所有的葡萄乾遠離。</p>
      <p>紅移來自這種伸展。穿過膨脹空間的光會一起被拉長，所以行進得越久，它的波長增加得越多。星系本身，以及其中的恆星與行星，由重力維繫在一起，並不會膨脹。</p>
      <p><b>大霹靂</b>不是空間中某一點的爆炸。它是整個空間在約 ${M.AGE} 十億年前同時處處都炙熱而緻密的狀態。</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'gals', look: {}, scene: 'expand',
    fig: "每個星系都遠離其他每個星系",
  },
  {
    kicker: '2.4', title: "宇宙微波背景", sub: "炙熱早期宇宙的餘輝",
    body: `
      <p class="lede">1965 年，阿諾·彭齊亞斯與羅伯特·威爾遜發現，天空中每個方向都均勻傳來微弱的微波嘶聲。那是大霹靂留下的餘熱，多年前就已被預測：<b>宇宙微波背景</b>（CMB）。</p>
      <p><b>它從哪裡來。</b>在最初約 ${k(M.REC_YR)} 年裡，宇宙是一團發光的帶電粒子霧，會散射光。當它冷卻到約 ${k(M.T_REC)} K，電子與原子核結合成原子，霧散去，光得以自由傳播。從那時起，宇宙膨脹了約 ${k(Math.round(M.STRETCH / 100) * 100)} 倍，那些光也一起被拉長：</p>
      <div class="eq">${tex(String.raw`T_{\text{today}} = \frac{${k(M.T_REC)}\ \text{K}}{${k(Math.round(M.STRETCH / 100) * 100)}} \approx ${M.T_CMB}\ \text{K}`)}</div>
      <p><b>圖</b>顯示每個溫度下發光物體（<b>黑體</b>）的光譜。隨著宇宙冷卻，曲線依維因定律 ${tex.inline(String.raw`\lambda_{\text{peak}} = b/T`)} 滑向較長的波長，從 ${k(M.T_REC)} K 時的近紅外線，變成今日的微波，峰值接近 ${M.peakMM(M.T_CMB).toFixed(2)} mm。1990 年，COBE 衛星測量了 CMB 的光譜，發現它與 ${M.T_CMB} K 的黑體幾乎完全吻合。</p>
      <p>CMB 在各個方向上幾乎都相同，差異只有約 ${k(M.RIPPLE)} 分之 1。這些微小的起伏，是後來由重力造出的星系與星系團的種子。</p>`,
    cam: { target: [ST.cmb, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'today', look: {}, scene: 'cmb',
    fig: "冷卻中的背景輻射",
  },
  {
    kicker: '2.5', title: "最初的元素", sub: "四分之三是氫，四分之一是氦",
    body: `
      <p class="lede">在最初的幾分鐘，宇宙熱得足以讓質子與中子融合，但冷卻得太快，約 ${M.BBN.end} 分鐘後融合就停止了。幾乎沒有比氦更重的東西來得及形成。</p>
      <p>到約 ${M.BBN.minutes} 分鐘時，原子核得以存活，每 7 個質子大約對應 1 個中子。幾乎每個中子後來都被鎖進氦-4（2 個質子與 2 個中子）。<b>圖</b>取 ${M.NP.n} 個中子與 ${M.NP.p} 個質子：${M.NP.n} 個中子與 ${M.NP.n} 個質子結合成氦原子核，${M.NP.p - M.NP.n} 個質子留下來成為氫。依質量計，</p>
      <div class="eq">${tex(String.raw`\text{helium} = \frac{4}{${M.NP.n + M.NP.p}} = ${pct(M.HE_MASS).replace('%', '\\%')}, \qquad \text{hydrogen} = ${pct(1 - M.HE_MASS).replace('%', '\\%')}`)}</div>
      <p>若以原子數而不是質量計算，大約每 ${Math.round(1 / M.HE_NUM)} 個氫對應 1 個氦，因為氦原子核的質量是氫的四倍。</p>
      <p><b>證據。</b>氣體雲與最古老的恆星，是在許多恆星加入它們自己的元素之前形成的，依質量計約 ${pct(1 - M.OBS_HE)} 是氫、${pct(M.OBS_HE)} 是氦，另有微量的鋰，正如大霹靂理論所預測。更重的一切都是後來在恆星中製造出來的（第 1 章）。</p>
      <p>星系的紅移、宇宙微波背景，以及最輕元素的含量，全都指向同一段歷史：宇宙在約 ${M.AGE} 十億年前從炙熱而緻密開始，此後一直在膨脹與冷卻。</p>`,
    cam: { target: [ST.abund + 0.2, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'helium', look: {}, scene: 'abund',
    fig: "最初的幾分鐘",
  },
];

export const PLATES = {
  // 2.1
  lab: { text: "在實驗室中測得的氫可見譜線，那裡的氣體沒有移動：它們的靜止波長。", facts: () => M.LINES.map(([n, l]) => [n, `${l} nm`]) },
  galaxy: { text: "同樣的譜線出現在遙遠星系的光中，全都向較長、較紅的波長位移。", facts: s => [["觀測到的 Hα 位於", `${F(M.shifted(M.LINES[0][1], M.zAt(s.c)))} nm`]] },
  shift: { text: "紅移 z：每條譜線的波長變化量除以它的靜止波長。同一個星系的每條譜線給出相同的 z。", facts: s => { const z = M.zAt(s.c); return [['z', z.toFixed(3)], ["遠離速度 ≈ cz", `${k(z * M.C_KMS)} km/s`]]; } },
  far: { text: "一個正在遠離我們的星系：它的光抵達我們時被拉長到較長的波長。", facts: () => [] },
  // 2.2
  data: { text: "每個點是一個星系：它的距離（由已知功率的恆星或超新星的亮度得出）與它的速度（由它的紅移得出）。為假設的資料。", facts: () => [['galaxies', `${M.SURVEY.length}`]] },
  fit: { text: "通過原點的最佳直線。它的斜率就是哈伯常數。", facts: () => [['H₀', `${M.H0} km/s/Mpc`], ['1/H₀', `${F(M.AGE_H)} 十億年`]] },
  probe: { text: "直線上的一個星系：它的速度是 H₀ 乘以它的距離。", facts: s => { const d = M.hubD(s.c); return [['distance', `${k(d)} Mpc`], ['speed', `${k(M.H0 * d)} km/s`]]; } },
  // 2.3
  space: { text: "空間的一個二維切片，處處均勻地伸展。", facts: s => [["距離 ×", F(M.scale(s.c), 2)]] },
  gals: { text: "星系隨著空間伸展而被帶開。每支箭頭的長度與該星系到本星系的距離成正比。", facts: () => [] },
  home: { text: "本星系：任何一個星系都可以。從每一個星系看，其他所有星系都在遠離，越遠越快。", facts: () => [] },
  // 2.4
  spectrum: { text: "宇宙在當時溫度下的黑體光譜。越熱，峰值的波長越短。", facts: s => { const T = M.tempAt(s.c); return [['temperature', `${T >= 10 ? k(T) : T.toFixed(2)} K`], ['peak', `${M.peakMM(T) < 0.01 ? `${F(M.peakMM(T) * 1000, 2)} μm` : `${F(M.peakMM(T), 2)} mm`}`]]; } },
  today: { text: "今日測得的宇宙微波背景：近乎完美的黑體。", facts: () => [['temperature', `${M.T_CMB} K`], ['peak', `${M.peakMM(M.T_CMB).toFixed(2)} mm`]] },
  // 2.5
  particles: { text: "最初幾分鐘裡的自由質子與中子。自由中子約在 15 分鐘內衰變，所以剩下的很快就被鎖進氦裡。", facts: () => [["中子 : 質子", `${M.NP.n} : ${M.NP.p}`]] },
  helium: { text: "氦-4 原子核：2 個質子與 2 個中子，結合得夠緊而能存活。", facts: () => [["依質量的占比", pct(M.HE_MASS)]] },
  share: { text: "依質量計算的結果組成，與在最古老的氣體與恆星中觀測到的相符。", facts: () => [['hydrogen', pct(1 - M.HE_MASS)], ['helium', pct(M.HE_MASS)]] },
};
