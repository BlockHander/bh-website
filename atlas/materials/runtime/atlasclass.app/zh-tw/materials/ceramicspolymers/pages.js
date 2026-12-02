// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const C = M.CMP, Bd = M.BEND, I = M.ION;
const neg = x => (x < 0 ? '−' + -x : '' + x);

export const PAGES = [
  {
    kicker: "第 6 章", title: "陶瓷、高分子與複合材料", sub: "金屬之外",
    body: `
      <p class="lede">釣魚竿是玻璃做的,卻能彎成兩折而不斷。訣竅在於複合材料:塑膠裡的玻璃纖維(紅色)。</p>
      <p>金屬只是材料的主要類別之一。<b>陶瓷</b>(氧化物、氮化物、碳化物、玻璃)是金屬與非金屬的化合物,由離子鍵與共價鍵結合:堅硬、勁度高、耐熱,但很脆。<b>高分子</b>(塑膠與橡膠)是由碳原子組成的長鏈:輕、容易成形,而且與金屬相比很軟。<b>複合材料</b>結合兩種材料,得到兩者單獨都沒有的性質。</p>
      <p>本章依序談這幾類:離子如何在陶瓷晶體中堆積、陶瓷為什麼會那樣破裂;高分子鏈是什麼、它的結構如何決定能不能熔化、高分子在負載下有什麼表現;以及纖維複合材料的勁度如何由各部分推得。</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'fiber', look: {}, scene: 'fibers',
    fig: "玻璃纖維複合材料",
  },
  {
    kicker: '6.1', title: "陶瓷的晶體結構", sub: "電荷平衡與半徑比",
    body: `
      <p class="lede">陶瓷晶體由離子構成:帶正電的<b>陽離子</b>(通常是金屬,而且較小)與帶負電的<b>陰離子</b>。兩件事決定它們如何堆積。</p>
      <p>第一,晶體必須是電中性的:NaCl 每個 Cl<sup>−</sup> 對應一個 Na<sup>+</sup>,CaF<sub>2</sub> 每兩個 F<sup>−</sup> 對應一個 Ca<sup>2+</sup>。第二,大小。陽離子在碰到周圍所有陰離子時才穩定,因此能有多少個陰離子圍繞它,也就是它的<b>配位數</b>,取決於半徑比 <i>r</i><sub>C</sub>/<i>r</i><sub>A</sub>:</p>
      <table class="data"><tr><th><i>r</i><sub>C</sub>/<i>r</i><sub>A</sub></th><th>配位數</th><th>幾何形狀</th></tr>
        ${M.CN_RULES.map(([a, b, n, g]) => `<tr><td>${a === 0 ? '< ' + b.toFixed(3) : a.toFixed(3) + '–' + b.toFixed(3)}</td><td>${n}</td><td>${g}</td></tr>`).join('')}</table>
      <p>對氯化鈉來說,${I['Na⁺']}/${I['Cl⁻']} = ${f(M.R_NACL, 3)}:每個 Na<sup>+</sup> 位於六個 Cl<sup>−</sup> 形成的八面體中,這就是<b>岩鹽</b>結構(圖中左側;MgO 與 FeO 也是這種結構)。銫比較大:${I['Cs⁺']}/${I['Cl⁻']} = ${f(M.R_CSCL, 3)},配位數 8,CsCl 採取 Cl<sup>−</sup> 的簡單立方排列,Cs<sup>+</sup> 位於中心(右側)。</p>
      <p>密度可由晶胞推得。在岩鹽中,離子沿立方體的邊相接,所以 <i>a</i> = 2(<i>r</i><sub>Na</sub> + <i>r</i><sub>Cl</sub>) = ${f(M.NACL_A, 3)} nm,而每個晶胞含有 4 個 NaCl 單元:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{n'(A_C + A_A)}{V_C N_A} = \frac{4(${M.A_NA} + ${M.A_CL})}{(${f(M.NACL_A, 3)}\times10^{-7}\ \text{cm})^3(6.022\times10^{23})} = ${f(M.NACL_RHO)}\ \text{g/cm}^3`)}</div>
      <p>實測值為 ${M.NACL_RHO_MEAS} g/cm<sup>3</sup>。</p>`,
    cam: { target: [SC.ionic + 0.4, 0, 0], az: 24, el: 14, dist: 34 }, lit: 'naclcation', look: {}, scene: 'ionic',
    fig: "岩鹽與氯化銫",
  },
  {
    kicker: '6.2', title: "陶瓷的力學行為", sub: "強、硬而脆",
    body: `
      <p class="lede">在室溫下,陶瓷幾乎總是在發生塑性變形之前就斷裂。在離子晶體中,只有少數滑移系統能作用,因為滑移會把電荷相同的離子推到彼此旁邊。</p>
      <p>對陶瓷做拉伸試驗很困難(它們會在夾具處斷裂,而且任何不對準都會使它們彎曲),所以強度是以<b>彎曲</b>來測量。一根矩形截面的棒放在兩個支點上,在中間加載直到斷裂。底面被拉伸(紅色),裂縫就從那裡的一處瑕疵開始。<b>撓曲強度</b>是</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3F_fL}{2bd^2}`)}</div>
      <p><b>範例。</b>一根假設的氧化鋁棒,寬 <i>b</i> = ${Bd.b} mm、深 <i>d</i> = ${Bd.d} mm,支點相距 ${Bd.L} mm,在 ${Bd.F} N 時斷裂:</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3(${Bd.F})(${Bd.L})}{2(${Bd.b})(${Bd.d})^2} = ${r0(M.BEND_S)}\ \text{MPa}`)}</div>
      <p>測得的強度分散很大,因為每個試樣都在自己最嚴重的瑕疵處斷裂。陶瓷的抗壓強度大約是抗拉強度的 10 倍:壓縮會使裂縫閉合,而不是張開。</p>
      <p>孔隙也是瑕疵,而且會降低勁度。對氧化鋁(<i>E</i><sub>0</sub> = ${M.POR.E0} GPa)而言,孔隙分率 <i>P</i> = ${M.POR.P} 時,<i>E</i> = <i>E</i><sub>0</sub>(1 − 1.9<i>P</i> + 0.9<i>P</i><sup>2</sup>) = ${r0(M.POR_E)} GPa。</p>`,
    cam: { target: [SC.flex, 0.6, 0], az: 14, el: 12, dist: 30 }, lit: 'tensionface', look: {}, scene: 'flex',
    fig: "三點彎曲試驗",
  },
  {
    kicker: '6.3', title: "高分子分子", sub: "重複單元與分子量",
    body: `
      <p class="lede">高分子是由數千個相同的小單元連成鏈的分子。聚乙烯是最常見的塑膠,由乙烯 C<sub>2</sub>H<sub>4</sub> 首尾相接而成。</p>
      <p>每個碳原子以共價鍵與鏈中的兩個碳和兩個氫鍵結。鏈中最小的重複部分是<b>重複單元</b>(紅色),聚乙烯的是 —CH<sub>2</sub>—CH<sub>2</sub>—。把一個氫換成氯,這條鏈就是聚氯乙烯 PVC;四個都換成氟,就是鐵氟龍 PTFE。</p>
      <p>樣品中的鏈長度並不全相同,所以分子量是平均值。<b>數量平均</b>依各大小範圍有多少條鏈來加權;<b>重量平均</b>則依其中的質量來加權:</p>
      <div class="eq">${tex(String.raw`\bar M_n = \sum x_i M_i,\qquad \bar M_w = \sum w_i M_i`)}</div>
      <p>對某個樣品分成七個範圍的分布,這兩者分別得到 ${r0(M.MN)} 與 ${r0(M.MWW)} g/mol。<b>聚合度</b>是一條鏈中重複單元的平均數:</p>
      <div class="eq">${tex(String.raw`DP = \frac{\bar M_n}{m}`)}</div>
      <p><b>範例。</b>一種假設的聚乙烯,<i>M̄<sub>n</sub></i> = ${M.PE_MN.toLocaleString('en-US')} g/mol。重複單元為 2(${M.AW.C}) + 4(${M.AW.H}) = ${f(M.MER.polyethylene)} g/mol,所以 <i>DP</i> = ${r0(M.PE_DP)}。鏈越長,纏結得越多,熔點與強度也越高。</p>`,
    cam: { target: [SC.chain - 0.4, 0, 0], az: 0, el: 18, dist: 32 }, lit: 'mer', look: {}, scene: 'chain',
    fig: "聚乙烯鏈",
  },
  {
    kicker: '6.4', title: "分子結構", sub: "熱塑性塑膠與熱固性塑膠",
    body: `
      <p class="lede">鏈和什麼連在一起,與它們由什麼組成同樣重要。</p>
      <ul><li><b>線型</b>鏈只有首尾相接。相鄰的鏈以微弱的凡得瓦力與氫鍵維持,所以能夠滑動(圖中讓它們擠來擠去)。</li>
        <li><b>支鏈</b>有側鏈把鏈隔開,使密度降低:低密度聚乙烯是支鏈的,高密度的則幾乎是線型。</li>
        <li><b>交聯</b>鏈以共價鍵(紅色)與鄰近的鏈相連。橡膠經<b>硫化</b>時,是用硫來交聯的。</li>
        <li><b>網狀</b>高分子的單元有三個或更多活性鍵,形成一整片 3D 網絡,例如環氧樹脂與酚醛樹脂。</li></ul>
      <p>這依高分子對熱的反應來分類。<b>熱塑性塑膠</b>(線型或支鏈)加熱時變軟、冷卻時變硬,可以一再重複,所以能夠成形與回收。<b>熱固性塑膠</b>(高度交聯或網狀)在固化後就永久定型:加熱不會使它們變軟,而且過多的熱會使鍵斷裂,使它們炭化。熱固性塑膠通常更硬、更強,在高溫下也更穩定。</p>`,
    cam: { target: [SC.structures, 0, 0], az: 0, el: 8, dist: 44 }, lit: 'crosslinked', look: {}, scene: 'structures',
    fig: "線型、支鏈、交聯與網狀",
  },
  {
    kicker: '6.5', title: "結晶度、熔化與玻璃轉換", sub: "T_g and T_m",
    body: `
      <p class="lede">高分子鏈可以排列並摺疊成有序的晶體,但一條又長又纏結的鏈很少能處處做到。大多數高分子是<b>半結晶</b>的:在非晶區域中含有結晶區域。</p>
      <p>帶有小而規則側基的線型鏈最容易結晶;支鏈、交聯或不規則的鏈最不容易。結晶度越高,密度、勁度與強度越高。</p>
      <p>加熱一種高分子,觀察它的<b>比容</b>(每克的體積)。晶體在<b>熔化溫度</b> <i>T<sub>m</sub></i> 熔化,出現一次跳升。非晶高分子沒有跳升;在它的<b>玻璃轉換溫度</b> <i>T<sub>g</sub></i>,從堅硬的玻璃態變成橡膠態固體時,斜率會改變。半結晶高分子(紅色)兩者都有。(這些曲線是假設的。)</p>
      <table class="data"><tr><th>高分子</th><th><i>T<sub>g</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TGM.map(([n, g, m]) => `<tr><td>${n}</td><td>${neg(g)}</td><td>${m}</td></tr>`).join('')}</table>
      <p>這就是為什麼聚乙烯在室溫下有彈性(高於它的 <i>T<sub>g</sub></i>),而聚苯乙烯是玻璃態而且很脆(低於它)。剛硬的鏈、大型的側基與極性基團,會使這兩個溫度都升高。</p>`,
    cam: { target: [SC.polyT, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'semi', look: {}, scene: 'polyT',
    fig: "比容對溫度",
  },
  {
    kicker: '6.6', title: "高分子的力學行為", sub: "脆性、塑性與彈性體",
    body: `
      <p class="lede">高分子的測試方式與金屬相同,但它們的曲線有三種形狀,而且全都會隨溫度與拉伸速度而強烈改變。</p>
      <ul><li><b>脆性</b>高分子(藍色)的行為像陶瓷:直到斷裂前幾乎都是線性的。</li>
        <li><b>塑性</b>高分子(紅色)先降伏,然後形成頸縮。在金屬中,頸縮會持續變細;在高分子中,頸縮處的鏈會排列整齊而增強,所以頸縮沿著試樣擴展,應力在斷裂前再度上升。</li>
        <li><b>彈性體</b>(黑色)是輕度交聯、處於 <i>T<sub>g</sub></i> 以上的鏈。拉伸使鏈展開;交聯再把它們拉回來。它們能拉長到數倍的長度,並恢復原狀。</li></ul>
      <p>高分子的模數從約 7 MPa 到 4 GPa(金屬:48 到 410 GPa),抗拉強度從約 10 到 100 MPa。把高分子加熱,或拉得更慢,會降低它的模數與強度,並提高它的延性。(這三條曲線是假設的。)</p>`,
    cam: { target: [SC.pss, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'plastic', look: {}, scene: 'pss',
    fig: "高分子應力–應變曲線的三種類型",
  },
  {
    kicker: '6.7', title: "纖維強化複合材料", sub: "混合定則",
    body: `
      <p class="lede"><b>複合材料</b>是由兩種或更多材料結合而成:連續的<b>基體</b>,以及分布在其中的<b>分散相</b>。混凝土是水泥中的碎石;玻璃纖維強化塑膠是高分子中的玻璃纖維。</p>
      <p>沿著連續排列的纖維方向拉複合材料,纖維與基體會一起伸長(<b>等應變</b>)。各自承受與其模數成比例的應力,複合材料的模數是依體積加權的平均值,也就是<b>混合定則</b>:</p>
      <div class="eq">${tex(String.raw`E_{cl} = E_mV_m + E_fV_f`)}</div>
      <p><b>範例。</b>玻璃纖維(<i>E<sub>f</sub></i> = ${C.Ef} GPa),在聚酯(<i>E<sub>m</sub></i> = ${C.Em} GPa)中占 ${C.Vf * 100} vol%:</p>
      <div class="eq">${tex(String.raw`E_{cl} = (${C.Em})(${C.Vm.toFixed(1)}) + (${C.Ef})(${C.Vf}) = ${f(M.E_CL, 1)}\ \text{GPa},\qquad \frac{F_f}{F_m} = \frac{E_fV_f}{E_mV_m} = ${f(M.LOAD_RATIO, 1)}`)}</div>
      <p>纖維承受的負載是基體的 ${f(M.LOAD_RATIO, 1)} 倍。垂直於纖維方向拉伸時,兩者承受相同的應力(<b>等應力</b>),模數低得多:</p>
      <div class="eq">${tex(String.raw`E_{ct} = \frac{E_mE_f}{V_mE_f + V_fE_m} = ${f(M.E_CT)}\ \text{GPa}`)}</div>
      <p>圖上的兩條線,界定了任何受力方向的模數範圍。排列整齊的纖維複合材料在一個方向非常硬,另一個方向則很弱,所以零件是用以不同角度鋪疊的層製成。</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'upper', look: {}, scene: 'fibers',
    fig: "縱向與橫向模數",
  },
  {
    kicker: '6.8', title: "纖維長度與基體", sub: "為什麼纖維必須夠長",
    body: `
      <p class="lede">負載是經由基體,沿著纖維表面以剪力傳入纖維。在纖維兩端附近,長度不足以累積出完整的應力。</p>
      <p>纖維只有在比<b>臨界長度</b>更長時,才能達到完整的強度:</p>
      <div class="eq">${tex(String.raw`l_c = \frac{\sigma_f^*d}{2\tau_c}`)}</div>
      <p>σ<sub><i>f</i></sub>* 是纖維的強度,<i>d</i> 是它的直徑,τ<sub><i>c</i></sub> 是纖維與基體之間鍵結的剪切強度(若基體的較低,則取基體的)。對一條假設的玻璃纖維,σ<sub><i>f</i></sub>* = ${M.LC.sf} MPa、<i>d</i> = ${M.LC.d * 1000} µm,放在 τ<sub><i>c</i></sub> = ${M.LC.tau} MPa 的基體中,</p>
      <div class="eq">${tex(String.raw`l_c = \frac{(${M.LC.sf})(${M.LC.d})}{2(${M.LC.tau})} = ${f(M.LC_L, 3)}\ \text{mm}`)}</div>
      <p>長度遠大於 <i>l<sub>c</sub></i>(約超過 15 倍)的纖維算是<b>連續</b>的,幾乎承擔它完整的份額;短得多的纖維幾乎起不了強化作用。在複合材料中,基體還會把纖維黏結在一起、保護纖維表面不被可能引發裂縫的刮痕所傷,並阻止一條纖維中的裂縫延伸到下一條。</p>
      <p>在這些類別之間選擇是一種取捨:金屬取其韌性,陶瓷取其硬度與耐熱,高分子取其輕與易成形,而複合材料則是為了一次得到不只一種。</p>`,
    cam: { target: [SC.fibers - 5.2, 0, 0], az: 30, el: 18, dist: 20 }, lit: 'matrix', look: {}, scene: 'fibers',
    fig: "基體把負載傳入纖維",
  },
];

export const PLATES = {
  nacl: { text: "岩鹽:Cl⁻ 陰離子(紙色)排成面心立方晶格,Na⁺ 位於它們之間的八面體空隙。", facts: () => [['a', `${f(M.NACL_A, 3)} nm`], ["每個晶胞的 NaCl", '4'], ['ρ', `${f(M.NACL_RHO)} g/cm³`]] },
  naclcation: { text: "鈉離子:每個都接觸 6 個氯離子,位於八面體的頂點。", facts: () => [['r_Na⁺', `${I['Na⁺']} nm`], ['r_C/r_A', f(M.R_NACL, 3)], ['coordination', '6']] },
  cscl: { text: "氯化銫:Cl⁻ 位於立方體的頂點,Cs⁺ 在中心。這不是 BCC:兩個位置放的是不同的離子。", facts: () => [['a', `${f(M.CSCL_A, 3)} nm`]] },
  csclcation: { text: "銫離子:大到足以接觸 8 個氯離子。", facts: () => [['r_Cs⁺', `${I['Cs⁺']} nm`], ['r_C/r_A', f(M.R_CSCL, 3)], ['coordination', '8']] },
  bar: { text: "一根矩形的陶瓷棒,承受三點彎曲的負載。", facts: () => [['b', `${Bd.b} mm`], ['d', `${Bd.d} mm`]] },
  supports: { text: "棒下的兩個滾輪,相距跨距 L。", facts: () => [['L', `${Bd.L} mm`]] },
  bendload: { text: "負載,在跨距的中間往下壓。", facts: () => [["斷裂時的 F", `${Bd.F} N`]] },
  tensionface: { text: "底面處於拉伸狀態。應力在這裡、也就是跨距中點最高,裂縫就從這個面上的一處瑕疵開始。", facts: () => [['σ_fs', `${r0(M.BEND_S)} MPa`]] },
  carbons: { text: "碳骨架呈鋸齒形:C–C–C 的夾角約為 109°。", facts: () => [['C', `${M.AW.C} g/mol`]] },
  hydrogens: { text: "每個碳原子上有兩個氫原子。", facts: () => [['H', `${M.AW.H} g/mol`]] },
  mer: { text: "聚乙烯的一個重複單元:2 個碳與 4 個氫。", facts: () => [['m', `${f(M.MER.polyethylene)} g/mol`], ["100 000 g/mol 時的 DP", r0(M.PE_DP)]] },
  linear: { text: "線型鏈:鏈與鏈之間只有微弱的作用力。", facts: () => [['examples', "HDPE、PVC、尼龍"]] },
  branched: { text: "支鏈:側支使它們無法緊密堆積。", facts: () => [['example', 'LDPE']] },
  crosslinked: { text: "交聯鏈:鄰鏈之間的共價鍵結(紅色)使它們無法滑動。", facts: () => [['example', "硫化橡膠"]] },
  network: { text: "網狀:每個單元都在三維空間中鍵結。", facts: () => [['examples', "環氧樹脂、酚醛樹脂"]] },
  amorphous: { text: "非晶高分子:沒有熔化的跳升,只在玻璃轉換處斜率改變。", facts: () => [['T_g', `${M.SV.tg} °C`]] },
  semi: { text: "半結晶高分子:在 T_g 有一個轉折,接著隨晶體熔化,在 T_m 附近逐漸跳升。假設的。", facts: s => { const t = M.polyTAt(M.U(s, 'polyT')); return [['T', `${r0(t)} °C`], ['v', `${f(M.vSemi(t), 3)} cm³/g`], ['state', t < M.SV.tg ? 'glassy' : t < M.SV.tm - 15 ? "橡膠態,部分結晶" : t < M.SV.tm + 15 ? 'melting' : 'liquid']]; } },
  crystalline: { text: "理想化的完全結晶高分子:在熔點有一次陡峭的跳升。", facts: () => [['T_m', `${M.SV.tm} °C`]] },
  brittle: { text: "脆性高分子:硬、近乎線性,在百分之幾的應變時斷裂。假設的。", facts: () => [['fracture', `${M.PSS.brittle.at(-1)[0] * 100}% 時 ${M.PSS.brittle.at(-1)[1]} MPa`]] },
  plastic: { text: "塑性高分子:降伏、頸縮,隨著鏈排列整齊,頸縮擴展,然後斷裂。假設的。", facts: () => [['yield', `${M.PSS.plastic[2][1]} MPa`], ["斷裂應變", `${M.PSS.plastic.at(-1)[0] * 100}%`]] },
  elastomer: { text: "彈性體:柔軟而有彈性,放手後會恢復。假設的。", facts: () => [["斷裂應變", `${M.PSS.elastomer.at(-1)[0] * 100}%`]] },
  matrix: { text: "基體:它把纖維固定在原位,以剪力把負載傳入纖維,並保護纖維。", facts: () => [['E_m', `${C.Em} GPa`], ['V_m', C.Vm.toFixed(1)]] },
  fiber: { text: "連續排列的玻璃纖維:比基體硬得多、強得多。", facts: () => [['E_f', `${C.Ef} GPa`], ['V_f', `${C.Vf}`], ["l_c (6.8)", `${f(M.LC_L, 3)} mm`]] },
  fload: { text: "負載,先沿著纖維方向,再垂直於纖維方向。", facts: s => [['now', M.fiberAt(M.U(s, 'fibers')).trans > 0.5 ? 'transverse' : 'longitudinal']] },
  upper: { text: "縱向模數:混合定則。纖維與基體分擔應變。", facts: () => [["V_f = 0.4 時的 E_cl", `${f(M.E_CL, 1)} GPa`], ['F_f/F_m', f(M.LOAD_RATIO, 1)]] },
  lower: { text: "橫向模數:纖維與基體分擔應力,柔軟的基體佔主導。", facts: () => [["V_f = 0.4 時的 E_ct", `${f(M.E_CT)} GPa`]] },
};
