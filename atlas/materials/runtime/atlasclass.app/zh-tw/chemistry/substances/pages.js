// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, three significant figures
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const G = M.GAS, E4 = M.EX4, D = M.DALTON, E7 = M.EX7, CHR = M.CHROM, BE = M.BEER;
const [pA, pB] = CHR.spots.map(s => s.rf * CHR.front);
const zmin = (() => { let z = 9, p = 0; for (let P = 5; P <= 800; P += 5) { const v = M.zAtP(M.REAL.gases.CO2, P); if (v < z) { z = v; p = P; } } return [z, p]; })();
const lam = M.EX11.nm * 1e-9;

export const PAGES = [
  {
    kicker: "第 3 章", title: "物質與混合物的性質", sub: "粒子之間的作用力",
    body: `
      <p class="lede">水在 100 °C 沸騰;硫化氫是形狀相同但較重的分子,卻在 ${f(M.BP[4].bp, 0)} °C 沸騰。差別不在分子內部的鍵,而在分子之間的吸引力。</p>
      <p>圖中是液態水。每個分子都在翻滾;紅色的連線是<b>氫鍵</b>,當一個分子上的氫擺向下一個分子的氧時,氫鍵就會形成與斷裂。這些吸引力把液體聚在一起。</p>
      <p>本章先說明粒子之間的作用力並加以排序,再追蹤它們所決定的性質:固體是在 114 °C 還是 3550 °C 熔化、氣體如何對容器施壓、何時不再遵守 <i>PV</i> = <i>nRT</i>、什麼溶於什麼,以及如何分離混合物。最後談到光:分子如何吸收光,以及吸光度如何測出濃度。</p>`,
    cam: { target: [ST.ifm, 0, 0], az: 24, el: 16, dist: 17 }, lit: 'hbond', look: {}, scene: 'ifm',
    fig: "液態水",
  },
  {
    kicker: '3.1', title: "分子間作用力", sub: "分子之間的吸引力",
    body: `
      <p class="lede"><b>分子間作用力</b>是分開的粒子之間的吸引力。每一種都屬於庫侖作用:一個粒子上的部分電荷或完整電荷,吸引另一個粒子上的相反電荷。它們遠比分子內的共價鍵弱,所以水沸騰時變成水蒸氣,而不是氫和氧。</p>
      <p><b>倫敦分散力</b>存在於所有分子之間。電子瞬間偏移,形成暫時偶極,並在鄰近分子中誘發出另一個偶極。它隨電子數增加(電子雲更大、更易<b>極化</b>)而增強,也隨分子間的接觸面積增加而增強。</p>
      <p><b>偶極–偶極力</b>在極性分子之間疊加於上述作用力:一個分子的 δ+ 端吸引下一個分子的 δ− 端。<b>氫鍵</b>是其中最強的情形:與 N、O 或 F 鍵結的 H,被另一個分子上 N、O 或 F 的孤對電子吸引。離子會吸引極性分子帶相反電荷的一端,這就是<b>離子–偶極</b>力。</p>
      <table class="data">
        <tr><th></th><th>電子數</th><th>最強的作用力</th><th>沸點 (°C)</th></tr>
        ${M.BP.map(r => `<tr><td>${r.f}</td><td>${r.e}</td><td>${r.force}</td><td>${f(r.bp, 1)}</td></tr>`).join('')}
      </table>
      <p>沿著鹵素往下,只有分散力作用,且隨電子數增加而增強。水是表中電子數最少的,沸點卻比 H<sub>2</sub>S 高 ${f(M.BP[5].bp - M.BP[4].bp, 0)} °C:這是氫鍵的作用。同分異構物 ${M.ISOMERS[0].f}(沸點 ${f(M.ISOMERS[0].bp, 0)} °C)與 ${M.ISOMERS[1].f}(${f(M.ISOMERS[1].bp, 1)} °C)的電子數相同;只有乙醇具有可形成氫鍵的 O–H。</p>`,
    cam: { target: [ST.ifm, 0, 0], az: -12, el: 8, dist: 14 }, lit: 'dipole', look: {}, scene: 'ifm',
    fig: "偶極與氫鍵",
  },
  {
    kicker: '3.2', title: "固體的性質", sub: "粒子之間靠什麼結合,決定固體的性質",
    body: `
      <p class="lede">固體的性質,取決於它的粒子是什麼,以及是什麼把粒子固定在原位。</p>
      <table class="data">
        <tr><th>固體</th><th>粒子</th><th>結合力</th><th>例子,熔點</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.name}</td><td>${s.particles}</td><td>${s.force}</td><td>${s.ex}, ${s.key === 'network' ? '≈' : ''}${s.mp} °C</td></tr>`).join('')}
      </table>
      <p><b>離子固體</b>硬而脆:一層移動後,相同電荷會並排在一起,彼此排斥。它們只有在熔融或溶解、離子能夠移動時才導電。</p>
      <p><b>共價網狀固體</b>(鑽石、SiO<sub>2</sub>)是一個巨大的分子。熔化意味著要打斷共價鍵,所以熔點非常高。石墨是能導電的例外:它的電子在每一層內是非定域化的。</p>
      <p><b>分子固體</b>熔點低,因為熔化只需克服分子間作用力。<b>金屬固體</b>在固態時就能導電,並且具延展性:它們的價電子是非定域化的,可自由移動,陽離子能滑動而不破壞鍵結。</p>
      <p>其中大多數是<b>晶體</b>,粒子排成重複的晶格。<b>非晶質</b>固體,例如玻璃,則沒有長程有序。</p>`,
    cam: { target: [ST.solid, 0.2, 0], az: 0, el: 12, dist: 40 }, lit: 'electrons', look: {}, scene: 'solid',
    fig: "四種固體",
  },
  {
    kicker: '3.3', title: "固體、液體與氣體", sub: "相同的粒子,結合得較緊或較鬆",
    body: `
      <p class="lede">三種相的差別在於粒子靠得多近,以及移動得多自由。圖中以三種方式呈現同樣的粒子。</p>
      <p>在<b>固態</b>中,粒子彼此接觸並停留在固定位置,只在原位振動。在<b>液態</b>中,粒子仍然接觸,所以液體的密度與其固體差不多,但粒子可以互相滑過:液體會流動,並呈現容器的形狀。在<b>氣態</b>中,粒子相距很遠,在兩次碰撞之間沿直線運動,所以氣體會充滿容器,而且容易壓縮。</p>
      <p>物質在某個溫度下處於哪一種相,取決於分子間作用力與粒子動能的相對大小。熔化和沸騰需要加入能量來克服吸引力;相變進行時,溫度保持不變。</p>
      <p>作用力越弱,分子越容易從液體逃逸:<b>蒸氣壓</b>越高,沸點越低。這就是上一頁的表格換個角度來看。</p>`,
    cam: { target: [ST.phase, 0.1, 0], az: 0, el: 14, dist: 34 }, lit: 'gasbox', look: {}, scene: 'phase',
    fig: "固態、液態、氣態",
  },
  {
    kicker: '3.4', title: "理想氣體方程式", sub: "壓力、體積、溫度與量",
    body: `
      <p class="lede">氣體的壓力,是粒子撞擊器壁的力除以單位面積。對理想氣體而言,壓力由量、溫度和體積決定,可用一個方程式表示:</p>
      <div class="eq">${tex(String.raw`PV = nRT,\qquad R = ${M.R}\ \tfrac{\text{L}\cdot\text{atm}}{\text{mol}\cdot\text{K}}`)}</div>
      <p><i>T</i> 必須以克耳文為單位。圖中活塞下有 ${G.n.toFixed(4)} mol 的氣體。在溫度不變時把體積減半,粒子撞擊器壁的次數變成兩倍:壓力加倍。在體積不變時加熱氣體,粒子撞得更用力也更頻繁:<i>P</i> 與 <i>T</i> 成正比上升。</p>
      <p><b>例題。</b>${E4.n.toFixed(3)} mol 的氣體,在 ${E4.t} °C、${E4.V.toFixed(2)} L 中:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} \\ &= \frac{(${E4.n.toFixed(3)})(${M.R})(${(E4.t + 273.15).toFixed(2)})}{${E4.V.toFixed(2)}} \\ &= ${M.EX4P.toFixed(3)}\ \text{atm}\end{aligned}`)}</div>
      <p>在混合氣體中,每種氣體的行為如同單獨存在。<b>道耳吞定律</b>:總壓力是各<b>分壓</b>之和,每個分壓等於其莫耳分率乘以總壓力,<i>P</i><sub>A</sub> = <i>X</i><sub>A</sub><i>P</i><sub>total</sub>。對於 ${D.gases.map(([g, n]) => `${n.toFixed(3)} mol ${g}`).join(', ')},總壓力 ${D.P.toFixed(2)} atm,<i>X</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN).toFixed(3)},<i>P</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN * D.P).toFixed(2)} atm。</p>`,
    cam: { target: [ST.piston, 0.3, 0], az: 18, el: 14, dist: 22 }, lit: 'gas', look: {}, scene: 'piston',
    fig: "活塞下的氣體",
  },
  {
    kicker: '3.5', title: "氣體動力論", sub: "溫度是平均動能",
    body: `
      <p class="lede"><b>氣體動力論</b>用一幅圖像解釋氣體定律:粒子大小可忽略,持續作無規則運動,進行彈性碰撞,彼此之間沒有吸引力。</p>
      <p>氣體的粒子並非都有相同的速率。<b>馬克士威–波茲曼分布</b>顯示各種速率所佔的比例。它的關鍵事實是:粒子的平均動能與克耳文溫度成正比。</p>
      <div class="eq">${tex(String.raw`KE = \tfrac12 mv^2, \qquad \overline{KE} \propto T`)}</div>
      <p>加熱氣體,曲線會向右展開並變得平坦:快速分子變多,最可幾速率變高(紅色:N<sub>2</sub> 從 300 K 到 ${M.MB.T[1]} K,峰值從 ${M.vPeak(M.MB.M, 300).toFixed(0)} 移到 ${M.vPeak(M.MB.M, M.MB.T[1]).toFixed(0)} m/s)。每條曲線下的面積保持不變:那就是所有分子。</p>
      <p>在同一溫度下,所有氣體的平均動能都相同。因此較輕的粒子必須移動得更快:300 K 的 He(藍色)峰值在 ${M.vPeak(M.MB.He, 300).toFixed(0)} m/s,N<sub>2</sub> 在 ${M.vPeak(M.MB.M, 300).toFixed(0)} m/s,且分布更寬。</p>`,
    cam: { target: [ST.mb, 0.2, 0], az: -4, el: 4, dist: 28 }, lit: 'hot', look: {}, scene: 'mb',
    fig: "氣體中的速率",
  },
  {
    kicker: '3.6', title: "偏離理想行為", sub: "當粒子大小與吸引力顯現時",
    body: `
      <p class="lede">真實的粒子會佔有空間,也會互相吸引。理想氣體方程式忽略了這兩點,在兩者都不重要時效果很好:低壓與高溫。</p>
      <p>圖中畫的是 <i>PV</i>/<i>nRT</i>,對理想氣體而言它恰好等於 1。有兩種效應使它偏離:</p>
      <p><b>吸引力</b>,出現在中等壓力與低溫時,此時粒子靠得近且速度夠慢,能彼此拉扯。它們使與器壁的碰撞變得較軟,所以真實壓力<i>小於</i>理想值,<i>PV</i>/<i>nRT</i> 降到 1 以下。CO<sub>2</sub> 在 ${M.REAL.T} K 時,於 ${zmin[1]} atm 附近達到 ${f(zmin[0])}。</p>
      <p><b>粒子體積</b>,出現在高壓時,此時粒子佔據容器中相當的比例。可供移動的空間小於 <i>V</i>,所以真實體積<i>大於</i>理想值,<i>PV</i>/<i>nRT</i> 升到 1 以上。</p>
      <p>分子間作用力較強的氣體(較大、更易極化或具極性的分子)偏離得更多。He 幾乎沒有吸引力,只表現出體積效應。</p>
      <p>這些曲線來自凡得瓦方程式;AP 考試要求的是推理,而不是那個計算。</p>`,
    cam: { target: [ST.real, 0.1, 0], az: -4, el: 4, dist: 28 }, lit: 'co2', look: {}, scene: 'real',
    fig: "真實氣體:PV/nRT 對 P",
  },
  {
    kicker: '3.7–3.8', title: "溶液與其粒子", sub: "莫耳濃度,以及溶液的微觀樣貌",
    body: `
      <p class="lede"><b>溶液</b>是均勻混合物:各處組成相同,粒子小到不會沉降,也無法過濾去除。量較多的物質是<b>溶劑</b>;溶解在其中的是<b>溶質</b>。</p>
      <p><b>莫耳濃度</b>是每公升溶液中溶質的莫耳數:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}M &= \frac{\text{mol solute}}{\text{L solution}} \\ &= \frac{${E7.g.toFixed(3)}\ \text{g} \div ${M.NACL.toFixed(2)}\ \text{g/mol}}{${(E7.mL / 1000).toFixed(4)}\ \text{L}} \\ &= ${M.EX7M.toFixed(3)}\ M\end{aligned}`)}</div>
      <p>NaCl 溶解時會分離成離子,所以這個溶液中 Na<sup>+</sup> 為 ${M.EX7M.toFixed(3)} <i>M</i>,Cl<sup>−</sup> 為 ${M.EX7M.toFixed(3)} <i>M</i>。把 ${M.DIL.V1.toFixed(1)} mL 稀釋到 ${M.DIL.V2.toFixed(1)} mL,溶質的莫耳數不變:<i>M</i><sub>1</sub><i>V</i><sub>1</sub> = <i>M</i><sub>2</sub><i>V</i><sub>2</sub> 得到 ${M.DILM.toFixed(3)} <i>M</i>。</p>
      <p>畫溶液的粒子圖時,必須畫對兩件事。<b>比例</b>:CaCl<sub>2</sub>(<i>aq</i>) 中每個 Ca<sup>2+</sup> 對應兩個 Cl<sup>−</sup>,且沒有 CaCl<sub>2</sub> 單元。<b>方向</b>:水以帶部分負電的氧朝向陽離子,以帶部分正電的氫朝向陰離子。這些離子–偶極吸引力使每個離子被一層水包圍,如圖所示。</p>`,
    cam: { target: [ST.soln, 0, 0], az: 10, el: 10, dist: 25 }, lit: 'cation', look: {}, scene: 'soln',
    fig: "水中的 NaCl",
  },
  {
    kicker: '3.9', title: "分離混合物", sub: "層析法與蒸餾",
    body: `
      <p class="lede">混合物的各個成分可以利用分子間作用力的差異來分離。</p>
      <p>在<b>紙層析法</b>中,溶劑(即<b>移動相</b>)沿著紙(即<b>固定相</b>)向上爬升,帶著點在基線上的混合物。每個成分有一部分時間附著在紙上,另一部分時間隨溶劑移動;被紙吸引得越強的成分,移動得越少。每個成分以其<b>滯留因子</b>來衡量:</p>
      <div class="eq">${tex(String.raw`R_f = \frac{\text{spot's distance}}{\text{solvent front's distance}}`)}</div>
      <p>在這裡,溶劑前緣移動了 ${CHR.front.toFixed(1)} cm,斑點 A 移動了 ${pA.toFixed(1)} cm,斑點 B 移動了 ${pB.toFixed(1)} cm:<i>R</i><sub>f</sub> = ${(pA / CHR.front).toFixed(2)} 和 ${(pB / CHR.front).toFixed(2)}。B 被紙吸附得較強。並排展開的純 A 上升到與混合物中 A 相同的高度,由此可以辨識出它。管柱層析的原理相同,只是用填充管柱取代紙。</p>
      <p><b>蒸餾</b>依沸點分離液體。加熱時,${M.DISTIL[0][0]}(沸點 ${M.DISTIL[0][1]} °C)與 ${M.DISTIL[1][0]}(沸點 ${M.DISTIL[1][1].toFixed(0)} °C)的混合物所產生的蒸氣含有較多乙醇,因為乙醇的分子間作用力較弱;蒸氣冷凝後,另外收集。</p>
      <p>過濾無法分離溶液:溶質粒子會穿過任何濾紙。</p>`,
    cam: { target: [ST.chrom, 0.2, 0], az: 14, el: 6, dist: 36 }, lit: 'spotB', look: {}, scene: 'chrom',
    fig: "正在展開的層析圖",
  },
  {
    kicker: '3.10', title: "溶解度", sub: "相似者相溶",
    body: `      <p class="lede">當物質與溶劑之間能形成的吸引力,與溶解時需要破壞的吸引力相當時,該物質就容易溶於該溶劑。</p>
      <p>溶解會破壞溶質—溶質之間與溶劑—溶劑之間的吸引力,並形成溶質—溶劑之間的吸引力。如果新形成的吸引力弱很多,溶質就不會溶解。</p>
      <p>圖中,將水和己烷與碘和鹽一起搖晃,然後靜置。水和己烷不互溶:水分子之間靠氫鍵結合,己烷無法取代這些氫鍵。己烷密度較小,浮在上層。</p>
      <p>非極性的 I<sub>2</sub> 最後進入己烷,與己烷之間的分散力取代了原本 I<sub>2</sub> 分子之間的分散力。Na<sup>+</sup> 和 Cl<sup>−</sup> 留在水中,因為離子—偶極力足以補償破壞晶格所需的能量;己烷沒有偶極可提供給它們。</p>
      <p>規則是:<b>相似者相溶</b>。極性與離子性溶質溶於極性溶劑,非極性溶質溶於非極性溶劑。乙醇能與水形成氫鍵,所以可與水以任意比例互溶。</p>`,
    cam: { target: [ST.solub, -0.2, 0], az: 16, el: 12, dist: 20 }, lit: 'iodine', look: {}, scene: 'solub',
    fig: "搖晃後靜置",
  },
  {
    kicker: '3.11–3.12', title: "光、光譜與光子", sub: "各種光對分子的作用",
    body: `      <p class="lede">光是以<b>光子</b>的形式存在,每個光子攜帶的能量由頻率決定。只有當光子的能量與分子能發生的變化相符時,分子才會吸收它。</p>
      <table class="data">
        <tr><th>區域</th><th>波長</th><th>激發</th></tr>
        <tr><td>微波</td><td>1 mm–1 m</td><td>分子轉動</td></tr>
        <tr><td>紅外線</td><td>700 nm–1 mm</td><td>分子振動</td></tr>
        <tr><td>可見光、紫外線</td><td>10–700 nm</td><td>電子躍遷</td></tr>
      </table>
      <p>波長與頻率由光速連結,能量則隨頻率而定:</p>
      <div class="eq">${tex(String.raw`c = \lambda\nu,\qquad E = h\nu = \frac{hc}{\lambda}`)}</div>
      <p><b>範例。</b>綠光,λ = ${M.EX11.nm} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\nu &= \frac{c}{\lambda} = \frac{${sciT(M.C, 4)}}{${sciT(lam)}} \\ &= ${sciT(M.nu(lam))}\ \text{s}^{-1}\\ E &= h\nu = (${sciT(M.H, 4)})(${sciT(M.nu(lam))}) \\ &= ${sciT(M.EX11E)}\ \text{J}\end{aligned}`)}</div>
      <p>每莫耳光子的能量為 ${sci(M.EX11E)} J × ${sci(M.NA, 4)} mol<sup>−1</sup> = ${M.EX11kJ.toFixed(0)} kJ/mol,與鍵能的大小相當,這就是紫外線能破壞化學鍵的原因。</p>
      <p>波長越短,頻率越高,每個光子的能量也越大。光以能量包的形式傳遞能量,一個光子對應一個電子,<b>光電效應</b>就顯示了這一點:低於臨界頻率時,不論光多亮,金屬都不會放出電子。</p>`,
    cam: { target: [ST.spec + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'wave', look: {}, scene: 'spec',
    fig: "光譜,以及它能激發什麼",
  },
  {
    kicker: '3.13', title: "比爾–朗伯定律", sub: "吸光度可測量濃度",
    body: `      <p class="lede">讓單一波長的光穿過溶液,有一部分會被吸收。<b>吸光度</b> <i>A</i> 與吸光物種的濃度成正比:</p>
      <div class="eq">${tex(String.raw`A = \varepsilon b c`)}</div>
      <p><i>b</i> 是光通過比色管的光程長度(cm),<i>c</i> 是莫耳濃度,ε 是<b>莫耳吸光係數</b>(M<sup>−1</sup> cm<sup>−1</sup>),是物質在該波長下的特性。所選的波長通常是吸光度最大的波長 λ<sub>max</sub>,此時 <i>c</i> 的變化最能改變 <i>A</i>。</p>
      <p>要求出未知濃度,先測量已知濃度的標準溶液,再以 <i>A</i> 對 <i>c</i> 作圖:得到一條通過原點的直線,斜率為 ε<i>b</i>。這裡 ε = ${sci(BE.eps)} M<sup>−1</sup> cm<sup>−1</sup>,<i>b</i> = ${BE.b.toFixed(2)} cm。</p>
      <table class="data">
        <tr><th><i>c</i> (10<sup>−5</sup> M)</th>${BE.stds.map(c => `<td>${(c * 1e5).toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>A</i></th>${BE.stds.map(c => `<td>${M.absorb(c).toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>某未知溶液測得 <i>A</i> = ${BE.unk.toFixed(3)},所以 <i>c</i> = ${BE.unk.toFixed(3)} ÷ (${sci(BE.eps)} × ${BE.b.toFixed(2)}) = ${sci(M.UNKC)} M。</p>
      <p>任何其他會吸收或散射光的因素,例如比色管上的指紋,都會使 <i>A</i> 偏高,因此算出的濃度也會偏高。</p>`,
    cam: { target: [ST.beer - 0.6, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'calib', look: {}, scene: 'beer',
    fig: "吸光度對濃度",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n0 = x => x.toFixed(0);
export const PLATES = {
  water: { text: "水分子:呈彎曲形,氧帶 δ−,兩個氫帶 δ+。在液態中,分子翻滾、滑動,但仍保持接觸。", facts: () => [["O–H 鍵", `${M.WATER.oh} Å`], ["H–O–H 夾角", `${M.WATER.angle}°`], ['b.p.', "100.0 °C"]] },
  dipole: { text: "一個水分子。氧的電負度較大,電子密度向氧偏移:O 帶 δ−,每個 H 帶 δ+。彎曲的形狀使偶極無法相互抵消:這個分子是極性分子。", facts: () => [['δ−', "O,有兩對孤對電子"], ['δ+', "每個 H"]] },
  hbond: { text: "氫鍵:與 O 鍵結的 H,被另一個分子 O 上的孤對電子吸引。在液態中,每個氫鍵只維持一瞬間,但總是有很多個。", facts: s => [["目前的氫鍵", `${M.hbonds(s.c).length / 3}`], ["當 H···O 小於此值時繪出 <", `${M.WATER.cut} Å`]] },
  ionic: { text: "氯化鈉:Na⁺(藍)與 Cl⁻(白)在立方晶格中交替排列,每個離子被六個異性離子包圍。庫侖吸引力很強:熔點高,質脆。", facts: () => [['m.p.', "801 °C"], ['conducts', "僅在熔融或溶解時"]] },
  network: { text: "鑽石:每個碳與其他四個碳以共價鍵結合,貫穿整個晶體。熔化時必須破壞共價鍵。", facts: () => [['m.p.', "≈ 3550 °C"], ['conducts', 'no']] },
  molecular: { text: "固態碘:I₂ 分子只靠分散力固定在原位。熔化時 I–I 鍵不受影響。", facts: () => [['m.p.', "114 °C"], ['conducts', 'no']] },
  metallic: { text: "銅:由陽離子構成的晶格。各層可以滑動而不破壞鍵結,所以金屬具有延展性。", facts: () => [['m.p.', "1085 °C"], ['conducts', "是,固態時即可導電"]] },
  electrons: { text: "價電子不屬於任何單一原子。它們非定域且可自由移動,能傳導電流,並把陽離子結合在一起。", facts: () => [['carriers', 'electrons'], ['bonding', 'metallic']] },
  solidbox: { text: "固體:粒子相互接觸並保持各自的位置,只在原位振動。有固定的形狀與固定的體積。", facts: () => [['spacing', 'touching'], ['motion', 'vibration']] },
  liquidbox: { text: "液體:粒子仍然接觸,距離與固態差不多,但會彼此滑過。有固定的體積,沒有固定的形狀。", facts: () => [['spacing', 'touching'], ['motion', "滑動、翻滾"]] },
  gasbox: { text: "氣體:粒子相距很遠,沿直線運動,直到彼此碰撞或撞上器壁。氣體會充滿容器,也很容易被壓縮。", facts: () => [['spacing', "相距很遠"], ['motion', "自由飛行"]] },
  cylinder: { text: `圓筒中有 ${G.n.toFixed(4)} mol 的氣體:n 固定,所以 P 只取決於 T 與 V。`, facts: () => [['n', `${G.n.toFixed(4)} mol`]] },
  piston: { text: "活塞決定體積。在定溫下把活塞推入,粒子變得擁擠:每平方公分上每秒的碰撞次數增多。", facts: s => [['V', `${M.gasV(s.c).toFixed(3)} L`]] },
  gas: { text: "氣體。每次撞擊器壁都是一個小小的推力;壓力就是這些力的總和除以面積。T 升高時,粒子運動變快。", facts: s => { const V_ = M.gasV(s.c), T = M.gasT(s.c); return [['V', `${V_.toFixed(3)} L`], ['T', `${n0(T)} K`], ["P = nRT/V", `${M.gasP(G.n, T, V_).toFixed(3)} atm`]]; } },
  cold: { text: "300 K 的氮氣。峰值是最可能速率;右側的長尾是少數速率很快的分子。", facts: () => [["最可能速率", `${n0(M.vPeak(M.MB.M, 300))} m/s`], ["平均動能", `${sci(M.keAvg(300))} J`]] },
  hot: { text: "同樣的氮氣,經過加熱。曲線變平並向右移動:高速分子變多,平均動能與 T 成正比。", facts: s => { const T = M.mbT(s.c); return [['T', `${n0(T)} K`], ["最可能速率", `${n0(M.vPeak(M.MB.M, T))} m/s`], ["平均動能", `${sci(M.keAvg(T))} J`]]; } },
  light: { text: "300 K 的氦:平均動能與氮相同,但粒子的質量輕了七倍,所以速率更快。", facts: () => [["莫耳質量", `${M.MB.He} g/mol`], ["最可能速率", `${n0(M.vPeak(M.MB.He, 300))} m/s`]] },
  ideal: { text: "理想氣體:在任何壓力下,PV/nRT = 1。", facts: () => [['PV/nRT', '1']] },
  co2: { text: "CO₂:極化率大,分散力強。先是吸引力占優勢,Z 下降;在高壓下,分子本身的體積占優勢,Z 上升。", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.CO2, p), 3)]]; } },
  he: { text: "氦:只有兩個電子,幾乎沒有吸引力。只顯現出原子本身的體積,Z 穩定地高於 1。", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.He, p), 3)]]; } },
  cation: { text: "水中的鈉離子,周圍水分子的氧朝向它:每個水分子的 δ− 端朝向正離子。這是離子—偶極吸引力。", facts: () => [['ion', 'Na⁺'], ["水以此面向它:", "O (δ−)"]] },
  anion: { text: "水中的氯離子,每個鄰近的水分子都以一個氫朝向它:δ+ 端朝向負離子。", facts: () => [['ion', 'Cl⁻'], ["水以此面向它:", "H (δ+)"]] },
  solvent: { text: `溶劑。在含有 ${M.EX7mol.toFixed(4)} mol NaCl 的 ${E7.mL.toFixed(1)} mL 溶液中,濃度為 ${M.EX7M.toFixed(3)} M。`, facts: () => [['[Na⁺]', `${M.EX7M.toFixed(3)} M`], ['[Cl⁻]', `${M.EX7M.toFixed(3)} M`]] },
  beaker: { text: "移動相,藉毛細作用向上爬升。溶劑前緣標示出它走了多遠。", facts: s => [['front', `${M.chromFront(s.c).toFixed(2)} cm`]] },
  strip: { text: "固定相:層析濾紙,極性的纖維素。鉛筆基線標示出混合物點樣的位置。", facts: () => [['baseline', "在溶劑液面之上"]] },
  spotA: { text: "成分 A:被紙吸附得較弱,能跟上溶劑。", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[0].rf * fr).toFixed(2)} cm`], ['R_f', '0.75']]; } },
  spotB: { text: "成分 B:受紙吸引較強,落在後面。", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[1].rf * fr).toFixed(2)} cm`], ['R_f', '0.30']]; } },
  stdA: { text: "單獨一條軌道上的純 A:R_f 與混合物中的 A 斑點相同,所以混合物中含有 A。", facts: () => [['R_f', '0.75']] },
  waterlayer: { text: "水:極性,具氫鍵,密度 1.00 g/mL。它不與己烷互溶。", facts: () => [['IMFs', "氫鍵、偶極、色散力"]] },
  hexane: { text: "己烷,C₆H₁₄:非極性,密度 0.66 g/mL,所以浮在水上。", facts: () => [['IMFs', "僅有色散力"]] },
  iodine: { text: "I₂:非極性。與己烷之間的分散吸引力,類似它在固態時原有的吸引力;而在水中,它無法取代水的氫鍵。", facts: s => [['settled', `${(100 * M.solubU(s.c)).toFixed(0)} %`]] },
  ions: { text: "Na⁺ 和 Cl⁻:在水中靠離子—偶極力維持。己烷沒有偶極,無法補償把它們從晶格中拉出所需的能量。", facts: () => [['solvent', 'water']] },
  spectrum: { text: "以波長對數尺度表示的電磁波譜。每向左一格,頻率與每個光子的能量都變為十倍。", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['region', M.region(M.specLog(s.c)).name]]; } },
  wave: { text: "光,其波長掃過整個光譜(以壓縮的尺度繪製)。E = hc/λ。", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['ν', `${sci(M.nu(l))} s⁻¹`], ["每個光子的 E", `${sci(M.Ephoton(l))} J`]]; } },
  molecule: { text: "HCl 對光的反應:微波使它轉動,紅外線使鍵振動,可見光與紫外線使電子躍遷。", facts: s => [['now', M.region(M.specLog(s.c)).does]] },
  cuvette: { text: `比色管中的溶液,光程長度為 ${BE.b.toFixed(2)} cm。顏色越深表示濃度越高,吸收的光越多。`, facts: s => { const c = M.beerC(s.c); return [['c', `${sci(c)} M`], ['A', M.absorb(c).toFixed(3)]]; } },
  beam: { text: "燈發出的光射入,透射的光射出。透射的比例為 10^(−A)。", facts: s => { const A = M.absorb(M.beerC(s.c)); return [['A', A.toFixed(3)], ["穿透率 %", `${(100 * M.transmit(A)).toFixed(1)} %`]]; } },
  calib: { text: "五個標準溶液與通過它們的直線:A = εbc,是一條通過原點、斜率為 εb 的直線。", facts: () => [["斜率 εb", `${sci(BE.eps * BE.b)} M⁻¹`], ['standards', `${BE.stds.length}`]] },
  unknown: { text: "未知溶液:將它的吸光度橫向讀到直線,再向下讀出濃度,或除以 εb。", facts: () => [['A', BE.unk.toFixed(3)], ['c', `${sci(M.UNKC)} M`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/substances.mjs
