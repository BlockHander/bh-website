// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const { ch } = M;
const sf = (x, n = 3) => +x.toPrecision(n) === Math.round(+x.toPrecision(n)) && Math.abs(x) >= 10 ** (n - 1) ? x.toFixed(0) : x.toPrecision(n);   // n significant figures
const m = f => M.molar(f).toFixed(2);
const S = M.STO, T = M.TITR, G = M.GAS;

export const PAGES = [
  {
    kicker: "第4章", title: "化学反応", sub: "反応式と化学量論",
    body: `
      <p class="lede">化学反応では、結合が切れて新しい結合ができ、原子は新しい物質に組み替わる。原子が生まれたり消えたりすることはなく、同じ原子が組み替わるだけである。</p>
      <p>箱の中では、窒素分子と水素分子がアンモニアになる。つり合いのとれた化学反応式 ${ch("N2 + 3H2 -> 2NH3")} は、N<sub>2</sub> 1個と H<sub>2</sub> 3個が反応して NH<sub>3</sub> 2個ができることを表す。箱には最初、N<sub>2</sub> が ${M.LIMIT.n2} 個、H<sub>2</sub> が ${M.LIMIT.h2} 個ある。NH<sub>3</sub> が ${M.LIMIT_NH3} 個できたところで水素がなくなり、N<sub>2</sub> が ${M.LIMIT_N2_LEFT} 個、反応する相手がないまま残る。</p>
      <p>この章では、化学変化と物理変化を区別し、実際に反応するイオンで反応を書き表し、粒子モデルを読み取る。反応式の係数を使って、グラム、気体のリットル、滴定での量を計算する。最後に、AP試験に出る3種類の反応を扱う：沈殿反応、酸塩基反応（プロトンが移動する）、酸化還元反応（電子が移動する）。</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: 22, el: 12, dist: 27 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "窒素と水素からアンモニアができる",
  },
  {
    kicker: '4.1', title: "反応の証拠", sub: "新しい物質になるのか、同じ物質が変化しただけなのか",
    body: `
      <p class="lede"><b>物理変化</b>は、状態・形・大きさなど物質の姿を変えるだけで、物質そのものは変わりません。<b>化学変化</b>は、性質の異なる新しい物質をつくります。</p>
      <p>左のビーカーでは、氷がとけます。液体の水もH<sub>2</sub>Oのままで、凍らせると氷にもどります。右のビーカーでは、マグネシウムのリボンが塩酸の中で泡を出しながら、少しずつ消えていきます。泡は水素で、それまでなかった気体です：${ch('Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)')}。</p>
      <p>反応が起きたかもしれないサインは、気体の発生、2つの溶液から固体ができること（<b>沈殿</b>）、色の変化、光、温度の変化です。どのサインにも物理変化でよく似たものがあるので、1つの観察だけでは反応の証明になりません。証拠は新しい物質です。</p>
      <table class="data">
        <tr><th>観察</th><th>化学変化</th><th>よく似た物理変化</th></tr>
        <tr><td>気体が生じる</td><td>Mgが酸と反応してH<sub>2</sub>が生じる</td><td>水が沸騰する</td></tr>
        <tr><td>固体が生じる</td><td>Ag<sup>+</sup> + Cl<sup>−</sup>からAgClが生じる</td><td>水が蒸発して食塩が結晶になる</td></tr>
        <tr><td>温度が変わる</td><td>メタンが燃える</td><td>水蒸気が凝縮して周囲を温める</td></tr>
        <tr><td>色が変わる</td><td>青いCu<sup>2+</sup>が亜鉛と反応してうすくなる</td><td>灰色のヨウ素の固体が昇華して紫色の蒸気になる</td></tr>
      </table>`,
    cam: { target: [ST.evid, 0.2, 0], az: 14, el: 10, dist: 19 }, lit: 'mg', look: {}, scene: 'evid',
    fig: "溶けて泡立つ",
  },
  {
    kicker: '4.2', title: "イオン反応式", sub: "反応するイオンだけ",
    body: `
      <p class="lede">多くの反応は、水中のイオンの間で起こります。イオン反応式は、変化するイオンだけを示します。</p>
      <p>硝酸銀水溶液と塩化ナトリウム水溶液を混ぜると、白い固体ができます。<b>化学反応式（分子式による式）</b>では、各化合物をそのまま書きます：</p>
      <div class="eq">${ch("AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)")}</div>
      <p>水に溶けるイオン性化合物、強酸、強塩基は<b>強電解質</b>で、水中ではばらばらのイオンとして存在します。<b>完全イオン反応式</b>では、そのように書きます：</p>
      <div class="eq">${ch("Ag^+(aq) + NO3^-(aq) + Na^+(aq) + Cl^-(aq) -> AgCl(s) + Na^+(aq) + NO3^-(aq)")}</div>
      <p>Na<sup>+</sup>とNO<sub>3</sub><sup>−</sup>は両辺で変わらずに現れます。これらの<b>傍観イオン</b>は消去され、<b>正味のイオン反応式</b>が残ります：</p>
      <div class="eq">${ch("Ag^+(aq) + Cl^-(aq) -> AgCl(s)")}</div>
      <p>図では、赤いAg<sup>+</sup>と墨色のCl<sup>−</sup>が対になり、格子になって沈みます。青いNa<sup>+</sup>と紙色のNO<sub>3</sub><sup>−</sup>は動き続けます。</p>
      <p>溶液中で強電解質でないもの、つまり固体、液体、気体、弱酸、弱塩基は、化学式のまま書きます。酢酸と水酸化ナトリウムの場合、正味のイオン反応式は${ch("CH3COOH(aq) + OH^-(aq) -> CH3COO^-(aq) + H2O(l)")}です。Na<sup>+</sup>、K<sup>+</sup>、NH<sub>4</sub><sup>+</sup>、NO<sub>3</sub><sup>−</sup>の塩はすべて溶けます。そのほかに必要な溶解度は、試験で示されます。正味のイオン反応式は、原子も電荷も両辺でつり合っていなければなりません。</p>`,
    cam: { target: [ST.ionic, 0.1, 0], az: 12, el: 12, dist: 20 }, lit: 'precip', look: {}, scene: 'ionic',
    fig: "沈殿ができ、観察イオンは漂う",
  },
  {
    kicker: '4.3', title: "反応の表し方", sub: "粒子図と係数のつり合った反応式",
    body: `
      <p class="lede">係数のつり合った反応式と粒子図は、同じことを表します。どの粒子が、どんな比で反応するか、そして反応後もすべての原子が残っていることです。</p>
      <p>一酸化炭素が燃えます：${ch("2CO(g) + O2(g) -> 2CO2(g)")}。係数は粒子の比で、2 : 1 : 2です。そのため箱には${M.MIX.co}個のCOと${M.MIX.o2}個のO<sub>2</sub>があり、${M.MIX_CO2}個のCO<sub>2</sub>ができます。O<sub>2</sub>は1個ずつ分かれ、2つの原子は別々の2個のCO<sub>2</sub>分子に入ります。</p>
      <table class="data">
        <tr><th></th><th>C原子</th><th>O原子</th></tr>
        <tr><td>反応前：${M.MIX.co} CO + ${M.MIX.o2} O<sub>2</sub></td><td>${M.MIX.co}</td><td>${M.MIX.co + 2 * M.MIX.o2}</td></tr>
        <tr><td>反応後：${M.MIX_CO2} CO<sub>2</sub></td><td>${M.MIX_CO2}</td><td>${2 * M.MIX_CO2}</td></tr>
      </table>
      <p>原子が保存されるので、質量も保存されます。${M.MIX.co} molのCOと${M.MIX.o2} molのO<sub>2</sub>の質量は、${M.MIX.co} × ${m('CO')} + ${M.MIX.o2} × ${m('O2')} = ${M.MIX_MASS.before.toFixed(2)} gです。${M.MIX_CO2} molのCO<sub>2</sub>の質量は、${M.MIX_CO2} × ${m('CO2')} = ${M.MIX_MASS.after.toFixed(2)} gです。</p>
      <p>反応式をつり合わせるときは、係数だけを変え、最も小さい整数比にします。添字を変えると別の物質になります。CO<sub>2</sub>はCOではありません。粒子図では、生成物を同じ原子で描き、余った反応物があればそれも含めます。</p>`,
    cam: { target: [ST.mix, 0.2, 0], az: 18, el: 12, dist: 22 }, lit: 'o2', look: {}, scene: 'mix',
    fig: "2CO + O₂ → 2CO₂、原子ごとに",
  },
  {
    kicker: '4.4', title: "物理変化と化学変化", sub: "粒子間の引力、または粒子内の結合",
    body: `
      <p class="lede">粒子のレベルでは、<b>化学的な過程</b>は化学結合を切ったりつくったりします。状態変化のような<b>物理的な過程</b>は、粒子間の引力だけを変えます。</p>
      <p>左では、水が沸騰しています。H<sub>2</sub>O分子は1つずつそのまま液体から出ていきます。分子間の水素結合は断ち切られますが、O–H結合はすべて残ります。右では、水が分解します：${ch("2H2O -> 2H2 + O2")}。O–H結合が切れ、H–H結合とO=O結合ができます。</p>
      <p>エネルギーを見ると、違いがわかります。1 molの水を蒸発させるのに${M.PHASE_E.vap} kJ必要です。1 molの水分子の両方のO–H結合を切るには、約2 × ${M.PHASE_E.OH} = ${2 * M.PHASE_E.OH} kJ必要で、20倍以上です。分子内の結合は、分子間の引力よりずっと強いのです。</p>
      <p>はっきり分けられない過程もあります。NaClが溶けると、Na<sup>+</sup>とCl<sup>−</sup>の間のイオン結合が切れ、水とのイオン–双極子間の新しい引力ができます。水を蒸発させるとNaClがもどるので物理変化だと考えることもできますし、結合が切れるので化学変化だと考えることもできます。よい解答は、ラベルだけでなく、その根拠を述べます。</p>`,
    cam: { target: [ST.phase, 0.2, 0], az: 6, el: 10, dist: 31 }, lit: 'split', look: {}, scene: 'phase',
    fig: "水の沸騰と分解",
  },
  {
    kicker: '4.5', title: "化学量論", sub: "物質量の比から量を求める",
    body: `
      <p class="lede">係数のつり合った反応式の係数は、物質量の比です。ある量から別の量を求めるには、物質量を経由します。質量 → 物質量 → 比 → 物質量 → 質量。</p>
      <p><b>限定反応物。</b>${S.mN2.toFixed(1)} gのN<sub>2</sub>と${S.mH2.toFixed(2)} gのH<sub>2</sub>が反応します：${ch("N2 + 3H2 -> 2NH3")}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{N}_2} &= \frac{${S.mN2.toFixed(1)}\ \text{g}}{${m('N2')}\ \text{g/mol}} = ${M.STO_n.N2.toFixed(3)}\ \text{mol} \\ n_{\text{H}_2} &= \frac{${S.mH2.toFixed(2)}\ \text{g}}{${m('H2')}\ \text{g/mol}} = ${M.STO_n.H2.toFixed(3)}\ \text{mol}\end{aligned}`)}</div>
      <p>N<sub>2</sub>には3 × ${M.STO_n.N2.toFixed(3)} = ${M.STO_need.toFixed(3)} molのH<sub>2</sub>が必要ですが、あるのは${M.STO_n.H2.toFixed(3)} molだけです。H<sub>2</sub>が<b>限定反応物</b>で、先になくなり、生成物の量を決めます。N<sub>2</sub>は<b>過剰</b>で、箱の中に残った分子と同じです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{NH}_3} &= ${M.STO_n.H2.toFixed(3)} \times \tfrac{2}{3} = ${M.STO_nNH3.toFixed(3)}\ \text{mol} \\ m_{\text{NH}_3} &= ${M.STO_nNH3.toFixed(3)} \times ${m('NH3')} = ${M.STO_mNH3.toFixed(1)}\ \text{g}\end{aligned}`)}</div>
      <p>${M.STO_mNH3.toFixed(1)} gが<b>理論収量</b>です。実際に${S.actual.toFixed(1)} g得られたなら、<b>収率</b>は${S.actual.toFixed(1)}/${M.STO_mNH3.toFixed(1)} × 100 = ${M.STO_pct.toFixed(1)}%です。残るN<sub>2</sub>は${M.STO_left.toFixed(1)} gです。</p>
      <p><b>気体の場合。</b>4.1ページの${G.mMg} gのMgは${M.GAS_nH2.toFixed(4)} molで、${M.GAS_nH2.toFixed(4)} molのH<sub>2</sub>が生じます（1 : 1）。${G.T} K、${G.P.toFixed(2)} atmでは、${tex.inline(String.raw`V = nRT/P = ${sf(M.GAS_V)}\ \text{L}`)}。溶液では、物質量 = モル濃度 × 体積（L）です。</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: -12, el: 8, dist: 22 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "水素が先になくなる",
  },
  {
    kicker: '4.6', title: "滴定入門", sub: "濃度を求める",
    body: `
      <p class="lede"><b>滴定</b>は、濃度のわかっている溶液（<b>滴定液</b>）を、ちょうど反応しきるまで加えて、物質（<b>分析対象</b>）の量を求める方法です。</p>
      <p>ビュレットには${T.cB.toFixed(3)} MのNaOHが入っています。フラスコには、濃度未知のHClが${T.Va.toFixed(2)} mL入っていて、指示薬のフェノールフタレインが数滴加えてあります。塩基を1滴加えるごとに、いくらかの酸が中和されます：${ch("H^+(aq) + OH^-(aq) -> H2O(l)")}。</p>
      <p><b>当量点</b>は、加えたOH<sup>−</sup>の物質量が、フラスコにあったH<sup>+</sup>の物質量と等しくなったときです。指示薬はピンク色に変わる<b>終点</b>で色が変わり、よい指示薬では終点は当量点のごく近くになります。ここでは終点が${T.Veq.toFixed(2)} mLで現れました：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{OH}^-} &= ${T.cB.toFixed(3)}\ \text{M} \times ${(T.Veq / 1000).toFixed(5)}\ \text{L} \\ &= ${(M.TITR_n / 1000).toFixed(5)}\ \text{mol} \\ [\text{HCl}] &= \frac{${(M.TITR_n / 1000).toFixed(5)}\ \text{mol}}{${(T.Va / 1000).toFixed(5)}\ \text{L}} = ${M.TITR_cA.toFixed(4)}\ \text{M}\end{aligned}`)}</div>
      <p>グラフは物質量を示しています。残った酸（墨色）は直線的に減り、${T.Veq.toFixed(2)} mLで0になります。それ以降は、反応する相手のない余分なOH<sup>−</sup>（青）がたまっていきます。</p>
      <p>比に注意しましょう。H<sub>2</sub>SO<sub>4</sub>のような2価の酸は、酸1分子につきOH<sup>−</sup>が2個必要です。</p>`,
    cam: { target: [ST.titr - 0.1, 1.4, 0], az: 6, el: 6, dist: 32 }, lit: 'flask', look: {}, scene: 'titr',
    fig: "NaOH を HCl に加え、終点まで",
  },
  {
    kicker: '4.7', title: "化学反応の種類", sub: "沈殿反応、酸塩基反応、酸化還元反応",
    body: `
      <p class="lede">AP Chemistryでは、何が移動するか、何ができるかで反応を分類します。不溶性の固体、プロトン、電子です。</p>
      <table class="data">
        <tr><th>種類</th><th>起こること</th><th>例</th></tr>
        <tr><td>沈殿反応</td><td>溶液中のイオンが結びついて不溶性の固体になる</td><td>${ch("Ag^+ + Cl^- -> AgCl(s)")}</td></tr>
        <tr><td>酸塩基反応</td><td>プロトンH<sup>+</sup>が酸から塩基へ移る</td><td>${ch("HCl + NH3 -> NH4^+ + Cl^-")}</td></tr>
        <tr><td>酸化還元反応</td><td>電子が移動し、酸化数が変わる</td><td>${ch("Zn + Cu^2+ -> Zn^2+ + Cu")}</td></tr>
      </table>
      <p>図ではメタンが燃えています：${ch("CH4 + 2O2 -> CO2 + 2H2O")}。<b>燃焼</b>は酸化還元反応です。炭素はCH<sub>4</sub>の−4からCO<sub>2</sub>の+4になるので、酸化されます。酸素はO<sub>2</sub>の0から−2になるので、還元されます。</p>
      <p>簡単な見分け方があります。ある元素が一方の辺では単体で、もう一方では化合物の中にあれば、その反応は酸化還元反応です。2つの溶液から固体ができ、酸化数が変わらなければ、沈殿反応です。酸が水酸化物、炭酸塩、アンモニアに出会うときのようにH<sup>+</sup>が移動するなら、酸塩基反応です。</p>`,
    cam: { target: [ST.types, 0.2, 0], az: 20, el: 12, dist: 22 }, lit: 'oxy', look: {}, scene: 'types',
    fig: "メタンの燃焼：酸化還元反応",
  },
  {
    kicker: '4.8', title: "酸塩基反応入門", sub: "ブレンステッド–ローリー：プロトンが移る",
    body: `
      <p class="lede"><b>ブレンステッド・ローリーの酸</b>はプロトン（H<sup>+</sup>）を与えます。<b>ブレンステッド・ローリーの塩基</b>は、非共有電子対を使ってプロトンを受け取ります。</p>
      <p>水中のアンモニア：</p>
      <div class="eq">${ch("NH3(aq) + H2O(l) <=> NH4^+(aq) + OH^-(aq)")}</div>
      <p>水はアンモニアにプロトンを与えるので、水が酸、アンモニアが塩基です。窒素の非共有電子対（青い部分）が新しい N–H 結合になります。逆反応もプロトンの移動です。NH<sub>4</sub><sup>+</sup> が OH<sup>−</sup> にプロトンを返します。両向きの矢印は、どちらの向きの反応も起こることを表しています。実際、アンモニアの大部分は NH<sub>3</sub> のまま残ります。</p>
      <p>酸と、H<sup>+</sup> を失ってできる塩基は<b>共役酸塩基対</b>で、H<sup>+</sup> がちょうど1個だけ異なります。ここでの対は H<sub>2</sub>O/OH<sup>−</sup> と NH<sub>4</sub><sup>+</sup>/NH<sub>3</sub> です。</p>
      <p>水は塩基としてもはたらきます。HCl とは、水がプロトンを受け取ります：${ch('HCl(aq) + H2O(l) -> H3O^+(aq) + Cl^-(aq)')}。H<sub>2</sub>O や HCO<sub>3</sub><sup>−</sup> のように、プロトンを与えることも受け取ることもできる化学種を<b>両性</b>といいます。水中では「H<sup>+</sup>」は H<sub>3</sub>O<sup>+</sup> を意味します。</p>`,
    cam: { target: [ST.proton - 0.2, 0.2, 0], az: 10, el: 10, dist: 17 }, lit: 'proton', look: {}, scene: 'proton',
    fig: "プロトンの移動",
  },
  {
    kicker: '4.9', title: "酸化還元反応", sub: "電子が移る",
    body: `
      <p class="lede"><b>酸化</b>は電子を失うことです。<b>還元</b>は電子を得ることです。両者は必ず同時に起こり、ある化学種が失った電子はすべて別の化学種が得ます。</p>
      <p>青い硫酸銅(II)水溶液に亜鉛板を入れます。表面の亜鉛原子は1個ごとに Cu<sup>2+</sup> イオンへ電子を2個与えます。亜鉛は Zn<sup>2+</sup> として溶け出し、銅の金属（図では墨色）が板に残ります：</p>
      <div class="eq">${ch("Zn(s) -> Zn^2+(aq) + 2e^-")}&emsp;酸化<br>${ch("Cu^2+(aq) + 2e^- -> Cu(s)")}&emsp;還元</div>
      <p>Cu<sup>2+</sup> は<b>酸化剤</b>です。電子を受け取り、還元されます。Zn は<b>還元剤</b>です。電子を与え、酸化されます。</p>
      <p><b>酸化数</b>は電子の出入りを追跡するためのものです。実際の電荷ではなく、帳簿上の数です。単体は 0、単原子イオンはその電荷になります。化合物中では、F は −1、H は非金属との化合物で +1、O はふつう −2 です。酸化数の合計は、その化学種の電荷に等しくなります。MnO<sub>4</sub><sup>−</sup> では、Mn + 4(−2) = −1 なので、Mn は +7 です。酸化では酸化数が増加し、還元では減少します。</p>
      <p><b>酸性溶液での係数合わせ。</b>各半反応で原子の数を合わせ、次に O を H<sub>2</sub>O で、H を H<sup>+</sup> で、電荷を電子で合わせます。そのあと、電子が消えるように半反応を何倍かして足します。Mn は +7 から +2 になり ${M.MNO4.e} 個の e<sup>−</sup> を受け取ります。Fe<sup>2+</sup> は1個ずつ電子を与えるので、${M.MNO4.Fe} 個必要です：</p>
      <div class="eq">${ch(`MnO4^- + ${M.MNO4.H}H^+ + ${M.MNO4.Fe}Fe^2+ -> Mn^2+ + ${M.MNO4.Fe}Fe^3+ + ${M.MNO4.W}H2O`)}</div>`,
    cam: { target: [ST.redox + 0.6, 0.0, 0], az: 16, el: 10, dist: 23 }, lit: 'electrons', look: {}, scene: 'redox',
    fig: "亜鉛が銅(II)に電子を渡す",
  },
];

const P = x => `${Math.round(100 * x)}%`;
export const PLATES = {
  ice: { text: "水の中で氷が融けるようす。分子は H₂O のままで、変わるのは配置だけです。固い格子から液体になります。凍ればもとに戻ります。これは物理変化です。", facts: s => [['melted', P(M.evid(s.c))], ['substance', "反応前後の H₂O"]] },
  mg: { text: "塩酸の中のマグネシウムのリボン。Mg 原子が溶液中で Mg²⁺ イオンになるため金属が消えます。新しい物質ができるので、化学変化（かつ酸化還元反応）です。", facts: s => [['reacted', P(M.evid(s.c))], ["発生した H₂", `${(1000 * M.GAS_nH2).toFixed(1)} ${(1000 * M.GAS_nH2 * M.evid(s.c)).toFixed(1)} mmol`]] },
  bubbles: { text: "反応で生じた水素ガス。気体の発生は反応の証拠にはなりますが、証明ではありません。沸騰する水も泡立ちます。ここでは、気体は新しい物質 H₂ です。", facts: () => [['gas', 'H₂'], ['from', `${M.GAS.mMg} g の Mg`], ["298 K、1 atm での体積", `${M.GAS_V.toFixed(3)} L`]] },
  precip: { text: "反応する Ag⁺ と Cl⁻。出会って固体の AgCl になり、沈みます。正味のイオン反応式は Ag⁺(aq) + Cl⁻(aq) → AgCl(s) です。", facts: s => [["生成した AgCl の単位", `${M.paired(s.c)} of ${M.IONIC.pairs}`]] },
  spect: { text: "Na⁺ と NO₃⁻ は見物イオンです。反応の前後で変化せず溶液中にあるので、正味のイオン反応式では消えます。", facts: () => [['Na⁺', `${M.IONIC.pairs}、全体に自由に存在`], ['NO₃⁻', `${M.IONIC.pairs}、全体に自由に存在`]] },
  co: { text: "一酸化炭素分子。それぞれ C と O をもったまま、O₂ からもう1個の O 原子を受け取ります。", facts: s => [["生成した CO₂", `${M.formed(s.c, M.MIX_CO2)} of ${M.MIX_CO2}`], ["C 原子", `反応の前後で ${M.MIX.co}`]] },
  o2: { text: "酸素分子。O₂ が1個ずつ分かれ、2個の原子が別々の2個の CO 分子と結びつきます。そのため、反応式では O₂ 1個に対して CO が2個です。", facts: () => [["O 原子", `反応前 ${M.MIX.co + 2 * M.MIX.o2}、反応後 ${2 * M.MIX_CO2}`], ["CO : O₂ : CO₂ の比", '2 : 1 : 2']] },
  boil: { text: "沸騰する水。H₂O 分子がそのまま液体から出ていきます。分子間の水素結合は切れますが、共有結合は切れません。物理変化です。", facts: s => [["蒸気中", `${M.formed(s.c, M.PHASE.boil)} of ${M.PHASE.boil}`], ["蒸発の ΔH", `${M.PHASE_E.vap} kJ/mol`]] },
  split: { text: "水の分解（電気分解など）。O–H 結合が切れ、H–H 結合と O=O 結合ができます。新しい物質ができるので、化学変化です。", facts: s => [["生成物の量", `6 個中 ${M.formed(s.c, 6)} 個（H₂ 4 個、O₂ 2 個）`], ["O–H 結合エンタルピー", `${M.PHASE_E.OH} kJ/mol`]] },
  n2: { text: "反応する窒素。N₂ 1個が NH₃ 2個分の N を供給します。", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["生成した NH₃", `${k} of ${M.LIMIT_NH3}`], ["使われた N₂", `${k / 2}`]]; } },
  h2: { text: "限定反応物の水素。N₂ 1個に対して H₂ が3個必要なので、9個の H₂ では N₂ 3個分しか足りません。", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["使われた H₂", `${1.5 * k} of ${M.LIMIT.h2}`], ["4個の N₂ すべてに必要な量", `${3 * M.LIMIT.n2}`]]; } },
  excess: { text: "過剰な反応物：水素がなくなったあとに N₂ が1個余ります。生成物の量は、こちらではなく限定反応物で決まります。", facts: () => [["余り", `${M.LIMIT_N2_LEFT} N₂`], ["グラムを使った例では", `${M.STO_left.toFixed(1)} g の N₂`]] },
  burette: { text: `ビュレットは滴定液、つまり ${M.TITR.cB.toFixed(3)} M の NaOH を加え、0.01 mL まで読み取ります。使った体積は、最終の目盛りから最初の目盛りを引いたものです。`, facts: s => { const v = M.titrV(s.c); return [["加えたNaOH", `${v.toFixed(2)} mL`], ["加えた OH⁻", `${(M.TITR.cB * v).toFixed(3)} mmol`]]; } },
  flask: { text: `分析対象の溶液：フェノールフタレインを加えた HCl ${M.TITR.Va.toFixed(2)} mL。フェノールフタレインは酸性では無色、塩基性ではピンク色です。終点で色が変わります。`, facts: s => { const v = M.titrV(s.c); return [["残った H⁺", `${M.acidLeft(v).toFixed(3)} mmol`], ['colour', v >= M.TITR.Veq ? 'pink' : 'colourless'], ['[HCl]', `${M.TITR_cA.toFixed(4)} M`]]; } },
  titgraph: { text: "加えた塩基の体積に対する物質量。酸は1 mL 加えるごとに 0.100 mmol ずつ減り、当量点で 0 になります。その後は OH⁻ がたまります。", facts: s => { const v = M.titrV(s.c); return [['V', `${v.toFixed(2)} mL`], ["残った酸", `${M.acidLeft(v).toFixed(3)} mmol`], ["過剰な OH⁻", `${M.baseXs(v).toFixed(3)} mmol`]]; } },
  ch4: { text: "燃料のメタン。炭素は −4 から +4 に酸化されます。水素は +1 のままで、水になります。", facts: s => [["生成物の量", `${M.formed(s.c, M.TYPES_N)} of ${M.TYPES_N}`], ['C', '−4 → +4']] },
  oxy: { text: "酸化剤の酸素。O 原子は、O₂ での 0 から CO₂ や H₂O での −2 になります。還元されます。", facts: () => [['O', '0 → −2'], ["CH₄ あたりの O₂", '2']] },
  water: { text: "酸としての水：アンモニアに H⁺ を与え、共役塩基の OH⁻ になります。", facts: s => [['now', M.hop(s.c) < 0.5 ? 'H₂O' : 'OH⁻'], ['pair', "H₂O / OH⁻"]] },
  ammonia: { text: "塩基としてのアンモニア：N の非共有電子対が H⁺ を受け取り、共役酸の NH₄⁺ ができます。", facts: s => [['now', M.hop(s.c) < 0.5 ? 'NH₃' : 'NH₄⁺'], ['pair', "NH₄⁺ / NH₃"]] },
  proton: { text: "プロトン H⁺：電子を失った水素原子。ブレンステッド・ローリーの酸塩基反応は、これがある化学種から別の化学種へ移ることです。どちらの向きにも起こります。", facts: s => [['on', M.hop(s.c) < 0.5 ? 'H₂O' : 'NH₃']] },
  zinc: { text: "金属亜鉛、還元剤。表面の原子はそれぞれ電子を2個失い、Zn²⁺(aq) として溶け出します。酸化：0 → +2。", facts: s => [["生成した Zn²⁺", `${M.redoxDone(s.c)}`]] },
  copper: { text: "銅(II)イオン、酸化剤（溶液を青くします）。それぞれ電子を2個得て金属銅になります。還元：+2 → 0。", facts: s => [["析出した Cu", `${M.redoxDone(s.c)}`]] },
  electrons: { text: "電子は、接している所で Zn から Cu²⁺ へ直接移ります。Zn は2個失い、Cu²⁺ は2個得るので、合計はつねに一致します。", facts: s => [["移動した電子", `${2 * M.redoxDone(s.c)}`]] },
};
