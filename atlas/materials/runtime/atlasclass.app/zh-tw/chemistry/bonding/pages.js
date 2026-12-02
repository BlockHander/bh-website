// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const L = k => M.LATTICE.find(x => x.f === k);
const NaF = L('NaF'), MgO = L('MgO'), RATIO = M.coulomb(MgO) / M.coulomb(NaF);
const sub = s => s.replace(/(\d+)/g, '<sub>$1</sub>');

export const PAGES = [
  {
    kicker: "第2章", title: "化合物的結構與性質", sub: "化學鍵與它們形成的形狀",
    body: `
      <p class="lede">原子會成鍵,是因為同時被兩個原子核吸引的電子,能量比被一個原子核束縛的電子低。電子如何分布,決定了其餘一切:鍵的類型、分子的形狀,以及物質的行為。</p>
      <p>電子可以平均共用、不平均共用、從一個原子轉移給另一個原子,或由整塊金屬共同擁有。這分別是共價鍵、極性共價鍵、離子鍵與金屬鍵。</p>
      <p>在分子中,每個原子周圍的電子對會盡可能彼此遠離,這就決定了形狀。圖中讓一個中心原子經歷 ${M.SHAPES.length} 種分子:隨著鍵與孤對電子(紅色)增減或替換,形狀也隨之改變。</p>
      <p>本章涵蓋鍵的類型、決定鍵長的能量曲線、離子固體與金屬固體、路易斯結構圖、共振與形式電荷,以及由此而來的形狀、極性與混成。</p>`,
    cam: { target: [ST.vsepr, -0.6, 0], az: 18, el: 14, dist: 15 }, lit: 'lone', look: {}, scene: 'vsepr',
    fig: "電子域與分子形狀",
  },
  {
    kicker: '2.1', title: "化學鍵的類型", sub: "共用、偏向一方、完全轉移",
    body: `
      <p class="lede">鍵是兩個原子核吸引同一批電子。形成哪一種鍵,取決於各原子對電子的拉力有多大。</p>
      <p><b>電負度</b>是原子吸引鍵中電子的能力。它在同一週期由左到右增大,在同一族由上而下減小;氟最高。鮑林標度的數值如下:</p>
      <table class="data">
        <tr>${['H', 'C', 'N', 'O', 'F', "Na", "Cl"].map(e => `<th>${e}</th>`).join('')}</tr>
        <tr>${['H', 'C', 'N', 'O', 'F', "Na", "Cl"].map(e => `<td>${M.EN[e].toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>兩個相同的原子平均共用電子對:這是<b>非極性共價</b>鍵。兩個不同的非金屬之間,電子對偏向電負度較大的原子,該原子帶部分負電荷 δ−,另一個則帶 δ+。這是<b>極性共價</b>鍵。金屬與非金屬之間,電子實際上發生轉移,留下陽離子與陰離子,靠彼此的吸引力結合:這是<b>離子</b>鍵。</p>
      <table class="data">
        <tr><th>鍵</th><th>ΔEN</th><th>類型</th></tr>
        ${M.BONDS.map(B => `<tr><td>${B.a}–${B.b}</td><td>${f(M.dEN(B.a, B.b))}</td><td>${B.kind}</td></tr>`).join('')}
      </table>
      <p>差值越大,鍵的極性越強;極性共價與離子之間沒有明確的界線。一般經驗是:金屬與非金屬形成離子鍵,非金屬與非金屬形成共價鍵,但最好的證據是物質的性質。金屬原子彼此鍵結時,價電子由整塊金屬共用:這是<b>金屬</b>鍵(2.4)。</p>`,
    cam: { target: [ST.types, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'cloud', look: {}, scene: 'types',
    fig: "鍵結電子對的位置",
  },
  {
    kicker: '2.2', title: "分子內作用力與位能", sub: "為什麼化學鍵有鍵長",
    body: `
      <p class="lede">兩個氫原子靠近時,每個電子都受到兩個原子核吸引,能量下降。再推得更近,兩個原子核就會互相排斥,能量急遽上升。</p>
      <p>圖中畫出位能對原子核間距 <i>r</i> 的關係;零點代表兩個原子相距很遠。井底是吸引力與排斥力平衡之處:</p>
      <ul>
        <li>其距離是<b>鍵長</b>,H<sub>2</sub> 為 ${M.H2.re} pm;</li>
        <li>其深度是<b>鍵能</b>,${M.H2.De} kJ/mol:把原子拉開所需的能量。</li>
      </ul>
      <p>原子上的紅色箭頭表示淨力:超過 ${M.H2.re} pm 時向內,在其內側則向外。</p>
      <p><b>每個鍵。</b>一個 H–H 鍵為 ${tex.inline(String.raw`\dfrac{${M.H2.De}\,000\ \text{J/mol}}{6.022\times10^{23}\ \text{mol}^{-1}} = ${(M.perBond(M.H2.De) * 1e19).toFixed(2)}\times10^{-19}\ \text{J}`)}。</p>
      <p>Cl<sub>2</sub>(藍色)的原子較大:它的位能井更遠,在 ${M.CL2.re} pm,也更淺,為 ${M.CL2.De} kJ/mol。同樣兩個原子之間共用的電子對越多,鍵就越短、越強:</p>
      <table class="data">
        <tr><th>鍵</th><th>鍵級</th><th>鍵長 (pm)</th><th>鍵能 (kJ/mol)</th></tr>
        ${M.ORDER.map(b => `<tr><td>${b.name}</td><td>${b.order}</td><td>${b.len}</td><td>${b.E}</td></tr>`).join('')}
      </table>
      <p>離子之間的吸引力遵循庫侖定律,${tex.inline(String.raw`F \propto \dfrac{q_1 q_2}{r^2}`)}:電荷越大、離子越小,吸引力越強。</p>`,
    cam: { target: [ST.pe + 0.3, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'h2curve', look: {}, scene: 'pe',
    fig: "兩個 H 原子的能量與距離關係",
  },
  {
    kicker: '2.3', title: "離子固體的結構", sub: "電荷交替排列的晶格",
    body: `
      <p class="lede">離子固體中沒有分子。陽離子與陰離子堆疊成重複的三維<b>晶格</b>,使每個離子都被電荷相反的離子包圍。</p>
      <p>在氯化鈉中,每個 Na<sup>+</sup> 有六個 Cl<sup>−</sup> 鄰近離子,每個 Cl<sup>−</sup> 也有六個 Na<sup>+</sup>,相距 ${M.NACL_D} pm。這種排列使吸引力盡可能大、排斥力盡可能小。Cl<sup>−</sup>(${M.ION['Cl−']} pm)比 Na<sup>+</sup>(${M.ION['Na+']} pm)大得多:加上一個電子,陰離子比原子大;移去一個電子,陽離子比原子小。</p>
      <p>晶格的強度遵循庫侖定律,取決於離子電荷與離子中心間的距離:</p>
      <table class="data">
        <tr><th>固體</th><th>電荷</th><th><i>d</i> (pm)</th><th>晶格能 (kJ/mol)</th></tr>
        ${M.LATTICE.map(x => `<tr><td>${sub(x.f)}</td><td>±${x.q}</td><td>${M.dIon(x)}</td><td>${x.U}</td></tr>`).join('')}
      </table>
      <p><b>範例。</b>比較 MgO 與 NaF:距離接近(${M.dIon(MgO)} 與 ${M.dIon(NaF)} pm),但電荷加倍:</p>
      <div class="eq">${tex(String.raw`\frac{F_\text{MgO}}{F_\text{NaF}} = \frac{2\cdot2/${M.dIon(MgO)}^2}{1\cdot1/${M.dIon(NaF)}^2} = ${RATIO.toFixed(1)}`)}</div>
      <p>所以 MgO 的熔點高得多(${MgO.mp} °C,NaF 為 ${NaF.mp} °C)。電荷的影響比大小更重要。</p>
      <p>同樣的模型也能解釋這些性質。離子固體堅硬,熔點高。它們很<b>脆</b>:把一層移動一個離子,同電荷就會對到同電荷,互相排斥,晶體便碎裂。固態時離子固定不動,所以不導電;熔融或溶解後,離子可以移動並傳導電流。</p>`,
    cam: { target: [ST.ionic, 0.3, 0], az: 24, el: 18, dist: 28 }, lit: 'cations', look: {}, scene: 'ionic',
    fig: "氯化鈉,受剪切",
  },
  {
    kicker: '2.4', title: "金屬與合金的結構", sub: "電子海中的陽離子",
    body: `
      <p class="lede">在金屬中,價電子離開原子,在整塊固體中自由移動。金屬是由陽離子組成的晶格,靠這片<b>離域電子海</b>維繫在一起。</p>
      <p>這解釋了金屬的性質。金屬能<b>導</b>電與導熱,因為電子可以自由移動。金屬具有<b>延性</b>與<b>展性</b>:一層陽離子可以滑過下一層而不破壞任何東西,因為電子會隨之移動,同性電荷也不會面對面靠在一起。可與 2.3 的離子晶體比較。</p>
      <p><b>合金</b>是金屬與其他元素的混合物,仍保有金屬的性質。</p>
      <ul>
        <li>在<b>取代型合金</b>中,原子大小相近,其中一種在晶格位置上取代另一種。黃銅:鋅(${M.RAD.Zn} pm)在銅(${M.RAD.Cu} pm)中,半徑相差 ${(M.radiusDiff("Cu", "Zn") * 100).toFixed(1)}%。其密度介於兩種金屬之間。</li>
        <li>在<b>間隙型合金</b>中,小得多的原子填入較大原子之間的空隙。鋼:碳(${M.RAD.C} pm)在鐵(${M.RAD.Fe} pm)中。小原子與晶格鍵結並卡住各層,所以鋼比鐵更堅硬,延展性也較差。</li>
      </ul>
      <p>圖中最上面幾列被向側面推動一個原子的距離:銅和黃銅會滑動;鋼則卡住。</p>`,
    cam: { target: [ST.metal, 0.2, 0], az: 0, el: 8, dist: 41 }, lit: 'sea', look: {}, scene: 'metal',
    fig: "銅、黃銅與鋼",
  },
  {
    kicker: '2.5', title: "路易斯結構圖", sub: "安排價電子",
    body: `      <p class="lede"><b>路易斯結構圖</b>顯示分子或離子中的每一個價電子,包括原子之間的鍵結電子對(線)和單一原子上的孤對電子(點)。</p>
      <p>逐步畫出 CO<sub>2</sub>:</p>
      <ol>
        <li><b>計算</b>價電子數:${tex.inline(String.raw`4 + 2\times6 = ${M.CO2_E}`)}。離子每帶一個負電荷就加 1;每帶一個正電荷就減 1。</li>
        <li>用單鍵<b>連接</b>各原子。電負度最小的原子放在中間;H 絕不放在中心。用掉 ${4} 個電子。</li>
        <li>用孤對電子把外圍原子<b>補滿</b>到八個電子。全部 ${M.CO2_E} 個都用完了,但碳只有四個。</li>
        <li>如果中心原子不足,就把外圍原子的孤對電子<b>移</b>入鍵中。移動兩次得到 O=C=O,每個原子都達到八隅體。</li>
      </ol>
      <p>計算八隅體時,鍵結電子對同時算屬於兩個原子。氫只容納兩個電子,而不是八個。</p>
      <p><b>例題。</b>NH<sub>3</sub> 有 ${tex.inline(String.raw`5 + 3\times1 = ${M.NH3_E}`)} 個價電子:三個 N–H 鍵用掉六個,最後兩個是 N 上的孤對電子。</p>
      <p>並非每個分子都遵守八隅體規則。BF<sub>3</sub> 中的硼只有六個電子。NO 的電子數為奇數 11,所以必有一個原子不足八個。第 3 週期及以後的原子可以容納超過八個電子,例如 SF<sub>6</sub> 中的 S(十二個)和 PCl<sub>5</sub> 中的 P(十個)。</p>`,
    cam: { target: [ST.lewis, 0.1, 0], az: 0, el: 6, dist: 19 }, lit: 'moved', look: {}, scene: 'lewis',
    fig: "畫出 CO₂",
  },
  {
    kicker: '2.6', title: "共振與形式電荷", sub: "選擇並組合路易斯結構圖",
    body: `      <p class="lede">有些分子和離子可以畫出不只一種合理的路易斯結構圖。形式電荷用來挑出最佳的一個;共振則把等價的結構結合起來。</p>
      <p><b>形式電荷</b>是假設每一對鍵結電子都被完全平均共享時,原子所帶的電荷:</p>
      <div class="eq">${tex(String.raw`\text{FC} = V - L - \tfrac12 B`)}</div>
      <p>其中 <i>V</i> 是原子的價電子數,<i>L</i> 是孤對電子的電子數,<i>B</i> 是鍵結電子數。形式電荷的總和等於該物種的電荷。最佳的結構圖,其形式電荷盡可能接近零,而且若有負的形式電荷,應放在電負度較大的原子上。</p>
      <table class="data">
        <tr><th>CO<sub>2</sub></th><th>O</th><th>C</th><th>O</th></tr>
        <tr><td>O=C=O</td>${M.CO2_FC.double.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
        <tr><td>O≡C–O</td>${M.CO2_FC.triple.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
      </table>
      <p>O=C=O 勝出:全部為零。</p>
      <p><b>共振。</b>硝酸根 NO<sub>3</sub><sup>−</sup> 有 ${M.NO3_E} 個價電子。有三種結構圖都合理,它們除了哪一個 O 帶雙鍵之外完全相同。在每一個結構中,N 的形式電荷是 ${sgn(M.FC_NO3.N)},雙鍵的 O 是 ${sgn(M.FC_NO3.Od)},單鍵的 O 是 ${sgn(M.FC_NO3.Os)}:總和為 −1。</p>
      <p>這個離子並不等於其中任何一個結構。它是<b>共振混成體</b>,也就是平均:π 電子對<b>非定域</b>地分布在全部三個鍵上。每個 N–O 鍵的鍵級為 (2 + 1 + 1)/3 = 4/3,三個鍵長度相同,介於單鍵與雙鍵之間,每個 O 帶有 −⅔。這個離子並不會在各結構之間來回變換。</p>`,
    cam: { target: [ST.res, -0.1, 0], az: 0, el: 5, dist: 19 }, lit: 'pis', look: {}, scene: 'res',
    fig: "硝酸根:三種結構,一個共振混成體",
  },
  {
    kicker: '2.7', title: "VSEPR 與分子形狀", sub: "電子域盡量散開",
    body: `      <p class="lede">中心原子周圍的電子對彼此互相排斥,並盡可能散開。這就是<b>價殼層電子對互斥理論</b>,簡稱 VSEPR。</p>
      <p>計算中心原子上的<b>電子域</b>數:每一對孤對電子算一個,每一個鍵也算一個,不論是單鍵、雙鍵或參鍵。電子域的數目決定它們的排列方式;<b>分子形狀</b>則只依原子的位置來命名。</p>
      <table class="data">
        <tr><th></th><th>電子域</th><th>孤對電子</th><th>形狀</th><th>鍵角</th></tr>
        ${M.SHAPES.map(S => `<tr><td>${S.f}</td><td>${S.n}</td><td>${S.lone.length}</td><td>${S.shape}</td><td>${S.angle}</td></tr>`).join('')}
      </table>
      <p>孤對電子只受一個原子核吸引,所以比鍵結電子對散得更開,因而把鍵擠得更靠近:CH<sub>4</sub>、NH<sub>3</sub> 和 H<sub>2</sub>O 都有四個電子域,但鍵角依序從 109.5° 降到 107° 再到 104.5°。</p>
      <p>有五個電子域時,孤對電子佔據赤道位置,那裡的空間最大。有六個電子域時,兩對孤對電子位於彼此相對的位置。</p>`,
    cam: { target: [ST.vsepr, -0.3, 0], az: 10, el: 12, dist: 20 }, lit: 'bonded', look: {}, scene: 'vsepr',
    fig: "VSEPR 的各種形狀",
  },
  {
    kicker: '2.7', title: "分子極性", sub: "鍵偶極矩相加,或相互抵消",
    body: `      <p class="lede">如果分子的電荷分布不均,一端為 δ+,另一端為 δ−,它就是<b>極性</b>分子。這需要有極性鍵,而且分子形狀使它們不會互相抵消。</p>
      <p>每個極性鍵都有一個<b>鍵偶極</b>,以指向電負度較大原子的箭頭表示。分子的<b>淨偶極</b>是它們的向量和。</p>
      <ul>
        <li>CO<sub>2</sub> 是直線形。它的兩個 C=O 偶極大小相等、方向相反,所以是<b>非極性</b>分子,儘管兩個鍵都有極性。BF<sub>3</sub>(平面三角形)以及 CH<sub>4</sub> 和 CCl<sub>4</sub>(四面體)也以同樣方式抵消。</li>
        <li>H<sub>2</sub>O 是彎曲形。它的兩個 O–H 偶極有部分指向同一方向,相加後得到指向 O 的淨偶極:它是<b>極性</b>分子。NH<sub>3</sub> 也是,它是頂端有孤對電子的角錐形。</li>
        <li>在對稱的形狀中換掉任何一個原子,就會破壞平衡:CH<sub>2</sub>Cl<sub>2</sub> 是極性分子。</li>
      </ul>
      <p>在帶電平板之間,極性分子會受到轉動力。水會轉動,使 O 端朝向正極板,H 端朝向負極板。CO<sub>2</sub> 沒有淨轉動力,會持續自由翻滾。</p>
      <p>中心原子上有孤對電子,通常表示分子是極性的,除非形狀仍保持對稱,例如 XeF<sub>2</sub>(直線形)和 XeF<sub>4</sub>(平面四方形)。</p>`,
    cam: { target: [ST.polar, 0, 0], az: 0, el: 6, dist: 22 }, lit: 'dipole', look: {}, scene: 'polar',
    fig: "電場中的極性與非極性分子",
  },
  {
    kicker: '2.7', title: "混成軌域、σ 鍵與 π 鍵", sub: "雙鍵是由什麼組成的",
    body: `      <p class="lede">兩個原子之間的第一個鍵是 <b>σ(sigma)鍵</b>:軌域在兩原子核連線上頭對頭重疊。第二個或第三個鍵是 <b>π(pi)鍵</b>:p 軌域在該連線的上方和下方並排重疊。</p>
      <table class="data">
        <tr><th></th><th>C–C</th><th>σ</th><th>π</th><th>每個 C</th><th>鍵角</th></tr>
        ${M.SIGMA.map(m => `<tr><td>${m.f}</td><td>${m.cc}</td><td>${m.sigma}</td><td>${m.pi}</td><td>${m.hyb}</td><td>${m.angle}</td></tr>`).join('')}
      </table>
      <p>單鍵是一個 σ;雙鍵是一個 σ 和一個 π;參鍵是一個 σ 和兩個 π。每個 C–H 鍵都是 σ。</p>
      <p>σ 鍵繞其軸對稱,所以乙烷的兩端可以自由轉動。π 鍵需要兩個 p 軌域互相平行:扭轉其中一端就會破壞它,所以乙烯保持平面,這就是 C=C 鍵不能旋轉的原因。</p>
      <p><b>混成</b>是依中心原子的電子域數來標記:兩個電子域為 <b>sp</b>(直線形,180°),三個為 <b>sp²</b>(平面三角形,120°),四個為 <b>sp³</b>(四面體,109.5°)。在硝酸根(2.6)中,N 有三個電子域:sp²。AP 考試只要求 sp、sp² 和 sp³,不要求混成軌域如何推導。</p>`,
    cam: { target: [ST.sigma, 0, 0], az: 20, el: 12, dist: 27 }, lit: 'pi', look: {}, scene: 'sigma',
    fig: "σ 鍵可轉動;π 鍵則固定",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now21 = s => M.typesNow(M.tOf(s, 'types'));
const nowS = s => M.vseprNow(M.tOf(s, 'vsepr'));
export const PLATES = {
  pair: { text: "兩個原子由一對鍵結電子對相連。左邊的原子電負度較低;電子對被畫成偏向右邊的原子。", facts: s => { const B = now21(s); return [['bond', `${B.a}–${B.b}`], [`${B.a} 的電負度`, M.EN[B.a].toFixed(2)], [`${B.b} 的電負度`, M.EN[B.b].toFixed(2)]]; } },
  cloud: { text: "兩個鍵結電子,以及它們可能出現的區域。拉力相等時,它保持在中央;拉力不等時,它會偏移,形成部分電荷;當金屬與非金屬之間的差異很大時,它會移到其中一個原子上:形成離子。", facts: s => { const B = now21(s); return [['ΔEN', f(M.dEN(B.a, B.b))], ['type', B.kind]]; } },
  scale: { text: "電負度差,從 0(相同的原子)開始往上。這是一個連續的變化:極性共價鍵逐漸過渡為離子鍵,沒有明確的分界線。", facts: s => [["這個鍵", f(M.dEN(now21(s).a, now21(s).b))]] },
  h2curve: { text: "兩個氫原子的位能與兩核間距的關係。相距很遠時為零;靠近時,因兩個原子核都吸引兩個電子而降低;太近時,因原子核互相排斥而急遽升高。", facts: () => [["鍵長", `${M.H2.re} pm`], ["鍵能", `${M.H2.De} kJ/mol`]] },
  cl2curve: { text: "Cl₂ 的同一種曲線。原子較大:鍵較長,能量谷較淺。", facts: () => [["鍵長", `${M.CL2.re} pm`], ["鍵能", `${M.CL2.De} kJ/mol`]] },
  well: { text: "最低點:其所在的距離是鍵長,低於零的深度是鍵能,也就是把兩個原子分開所需的能量。", facts: () => [["最低點處的 r", `${M.H2.re} pm`], ['depth', `${M.H2.De} kJ/mol`], ["每個鍵", `${(M.perBond(M.H2.De) * 1e19).toFixed(2)} × 10⁻¹⁹ J`]] },
  ball: { text: "這對原子在目前距離下的能量。", facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ['E', `${f(M.EH2(r), 0)} kJ/mol`]]; } },
  atoms: { text: "兩個 H 原子,各由一個原子核(一個質子)和一個電子組成。紅色箭頭表示每個原子核所受的淨力:超過鍵長時互相靠近,在鍵長以內時互相遠離。", facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ["合力", Math.abs(r - M.H2.re) < 3 ? "無:達到平衡" : r > M.H2.re ? 'attraction' : 'repulsion']]; } },
  anions: { text: "氯離子,Cl⁻。每一個都被六個 Na⁺ 包圍。", facts: () => [['radius', `${M.ION['Cl−']} pm`], ["最近鄰", "6 個 Na⁺"], ["Na–Cl 距離", `${M.NACL_D} pm`]] },
  cations: { text: "鈉離子,Na⁺。比 Na 原子小(它失去了最外層),每一個都被六個 Cl⁻ 包圍。", facts: () => [['radius', `${M.ION['Na+']} pm`], ["最近鄰", "6 個 Cl⁻"]] },
  slip: { text: "把上面幾層滑動一個離子的距離,每個離子就會位於一個同電荷離子的正上方。排斥力使晶體裂開:這就是離子固體易碎的原因。", facts: s => { const h = M.shearAt(M.tOf(s, 'ionic')); return [['slip', `${h.s.toFixed(2)} ion`], ["同種電荷相對", h.s > 0.95 ? 'yes' : 'no']]; } },
  sea: { text: "屬於整塊金屬、在陽離子之間移動的價電子。它們能傳導電流與熱,也不論陽離子如何排列,都能把陽離子結合在一起。", facts: () => [['in', "銅、黃銅和鋼都是如此"]] },
  cu: { text: "純銅:只有一種大小的陽離子。一列原子滑過一個原子的距離後,排列仍然完全相同,所以金屬會彎曲而不會斷裂。", facts: () => [["Cu 半徑", `${M.RAD.Cu} pm`]] },
  brass: { text: "黃銅:鋅原子取代晶格位置上的銅原子。兩者大小相近,所以晶格幾乎不變。", facts: () => [["Zn 半徑", `${M.RAD.Zn} pm`], ["與 Cu 的差", `${(M.radiusDiff("Cu", "Zn") * 100).toFixed(1)}%`]] },
  steel: { text: "鋼:碳原子位於鐵原子之間的空隙中。它們鎖住各層,使原子列無法滑動:鋼比鐵更強、更硬,延展性較差。", facts: () => [["C 半徑", `${M.RAD.C} pm`], ["Fe 半徑", `${M.RAD.Fe} pm`]] },
  atomsL: { text: "O、C、O。碳的電負度最小,所以放在中間。", facts: () => [["價電子", `4 + 6 + 6 = ${M.CO2_E}`]] },
  bondpairs: { text: "鍵結電子對:每一對都同時計入所連接兩個原子的八隅體。在路易斯結構中以一條線表示。", facts: () => [["在 CO₂ 中", "4 對:兩個雙鍵"]] },
  lonepairs: { text: "孤對電子:只屬於一個原子的電子。", facts: () => [["最後,每個 O 上", "2 對"]] },
  moved: { text: "放好孤對電子後,碳只有四個電子。每個氧各拿出一對孤對電子形成第二個鍵,於是每個原子都有八個電子。", facts: s => [['step', `${M.lewisAt(M.tOf(s, 'lewis')).i + 1} of ${M.LEWIS.steps}`]] },
  nitrogen: { text: "氮:每種結構中都有一個雙鍵和兩個單鍵,八個鍵結電子,沒有孤對電子。", facts: () => [["形式電荷", `5 − 0 − 8/2 = ${sgn(M.FC_NO3.N)}`]] },
  oxygens: { text: "三個氧原子。形成雙鍵時形式電荷為 0,形成單鍵時為 −1;在混成結構中,每個為 −⅔。", facts: () => [["雙鍵結合", `6 − 4 − 4/2 = ${sgn(M.FC_NO3.Od)}`], ["單鍵結合", `6 − 6 − 2/2 = ${sgn(M.FC_NO3.Os)}`]] },
  sigmas: { text: "三個 N–O σ 鍵,存在於每一種共振結構中。", facts: () => [["σ 鍵", '3']] },
  pis: { text: "一對 π 電子。在每個結構中,它位於其中一個 N–O 鍵上;在真實的離子中,它分散在三個鍵上,每個鍵各佔三分之一。", facts: s => { const c = M.tOf(s, 'res'); return [0, 1, 2].map(k => [`鍵 ${k + 1} 的鍵級`, (1 + M.piWeight(c, k)).toFixed(2)]); } },
  centre: { text: "中心原子。它的電子域(鍵結與孤對電子皆算)會盡可能彼此遠離。", facts: s => { const S = nowS(s); return [['molecule', M.plain(S.f)], ['domains', `${S.n}`], ['hybridization', S.hyb || "超出 sp³:不在考試範圍"]]; } },
  bonded: { text: "與中心原子鍵結的原子。分子的形狀依這些原子的位置命名;孤對電子不會出現在名稱中。", facts: s => { const S = nowS(s); return [["鍵結原子", `${S.n - S.lone.length}`], ['shape', S.shape], ['angle', S.angle]]; } },
  lone: { text: "中心原子上的孤對電子。每一對佔一個電子域,且比鍵結電子對佔更大的空間,把鍵擠得更靠近。", facts: s => { const S = nowS(s); return [["孤對電子", `${S.lone.length}`], ['molecule', M.plain(S.f)]]; } },
  plates: { text: "兩片帶相反電荷的平板:之間有電場,方向由 + 指向 −。", facts: () => [] },
  water: { text: "水:彎曲形,104.5°。它的 O–H 鍵偶極矩相加成淨偶極矩,所以電場會使它轉動,直到 O 面向正極板。", facts: s => [["與電場的夾角", `${(M.waterTilt(M.tOf(s, 'polar')) * 180 / Math.PI).toFixed(0)}°`]] },
  dipole: { text: "水的淨偶極矩,指向帶 δ− 的氧。極性分子就是這樣逆著電場方向排列。", facts: () => [['polar', 'yes']] },
  co2: { text: "二氧化碳:直線形。它的兩個極性鍵互相抵消;沒有淨偶極矩,電場無法使它轉動。", facts: () => [['polar', 'no']] },
  bonddip: { text: "CO₂ 的兩個鍵偶極矩,各自指向 O。大小相等、方向相反:不論分子朝向何方,總和都為零。", facts: () => [["淨偶極矩", '0']] },
  pi: { text: "π 鍵:兩個 p 軌域並排重疊,一個葉瓣在 σ 鍵上方,一個在下方。只有軌域保持平行時才會重疊。", facts: s => { const tw = M.etheneTwist(M.tOf(s, 'sigma')); return [["乙烯的扭轉", `${(tw * 180 / Math.PI).toFixed(0)}°`], ["π 重疊,cos θ", Math.cos(tw).toFixed(2)]]; } },
  ethane: { text: "乙烷:所有的鍵都是 σ 鍵。兩端的 CH₃ 可以繞 C–C 鍵自由轉動。", facts: () => [['σ', '7'], ['π', '0'], ["每個 C", 'sp³']] },
  ethene: { text: "乙烯:C=C,一個 σ 鍵和一個 π 鍵。平面結構,每個 C 上的鍵角為 120°;π 鍵會抗拒扭轉。", facts: () => [['σ', '5'], ['π', '1'], ["每個 C", 'sp²']] },
  ethyne: { text: "乙炔:C≡C,一個 σ 鍵和兩個互相垂直的 π 鍵。直線形。", facts: () => [['σ', '3'], ['π', '2'], ["每個 C", 'sp']] },
};
