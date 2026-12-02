// The chapter, page by page (IB Chemistry Structure 2.4, from models to materials): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const S = k => M.SUBS.find(s => s.a + s.b === k);
const NaCl = S('NaCl'), AlCl = S('AlCl'), CuZn = S('CuZn');
const sol = k => M.SOLIDS.find(s => s.key === k);
const yes = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "第10章", title: "モデルから物質へ", sub: "三角形上の結合と、それが生み出すもの",
    body: `
      <p class="lede">イオン結合、共有結合、金属結合はモデルであり、理想化された極限です。現実の物質はそれらの間のどこかにあり、物質がどこに位置するかが、物質としてのふるまいを説明します。</p>
      <p>図は、その中間の地図、<b>結合の三角形</b>です。各物質の位置は、2つの数、つまり構成元素の電気陰性度の平均と差から求められます。赤いマーカーは食塩から黄銅まで歩きます。</p>
      <p>IB化学のこの章では、三角形を読み、結合を性質に結びつけ、そして意図してつくられる2種類の材料に進みます。金属を混ぜる合金と、小さな分子から付加重合と（HLでは）縮合重合でつくられる長い鎖、ポリマーです。</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "結合の三角形",
  },
  {
    kicker: "構造 2.4 · IB 化学", title: "結合の三角形", sub: "3つの箱ではなく、連続体",
    body: `
      <p class="lede">結合は連続体として記述するのが最適です。イオン結合、共有結合、金属結合はその3つの極限で、ほとんどの物質はそれらの間にあります。</p>
      <ul><li><b>イオン結合：</b>電子が移動し、イオンの格子ができる。電気陰性度が大きく異なる元素：金属と非金属。</li>
      <li><b>共有結合：</b>原子の間で電子が対になって共有される。電気陰性度が高く、似ている非金属。</li>
      <li><b>金属結合：</b>電子が陽イオンの格子全体に非局在化する。電気陰性度が低く、似ている金属。</li></ul>
      <p><b>結合の三角形</b>（ファン・アーケル–ケターラーの三角形）は、2元素からなる物質を、その2元素の電気陰性度 χ から求めた2つの座標で位置づけます。</p>
      <div class="eq">${tex(String.raw`\text{across: } \frac{\chi_a + \chi_b}{2} \qquad \text{up: } \Delta\chi = |\chi_a - \chi_b|`)}</div>
      <p>頂点は極限です。左下：セシウム、最も電気陰性度が低い元素（${f(M.TRI.lo, 1)}）で、純粋な金属結合。右下：フッ素、最も高い元素（${f(M.TRI.hi, 1)}）で、F<sub>2</sub> の純粋な共有結合。上端：フッ化セシウム、可能な最大の差（${f(M.TOP[1], 1)}）で、最もイオン性が高い。</p>
      <p>上へ行くほど、結合はよりイオン性になり、下端に沿っては金属から共有結合へと移ります。領域は互いに移り変わります。極性共有結合は中間の帯を占めます。図の線（Δχ ≈ ${f(M.ZONE.ionic, 1)} より上はイオン性）は、読み取りを助けるものにすぎません。</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'triangle', look: {}, scene: 'tri',
    fig: "3つの極限、1枚の地図",
  },
  {
    kicker: "構造 2.4 · IB 化学", title: "物質の位置を決める", sub: "2つの電気陰性度、1つの点",
    body: `
      <p class="lede">2元素からなる化合物を位置づけるには、各元素の電気陰性度を調べ（データ集では小数第1位まで示されています）、その平均と差を求めます。</p>
      <p><b>例。</b>塩化ナトリウム：χ(Na) = ${f(M.EN.Na, 1)}、χ(Cl) = ${f(M.EN.Cl, 1)}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{average} &= \frac{${f(M.EN.Na, 1)} + ${f(M.EN.Cl, 1)}}{2} = ${f(NaCl.avg, 2)} \\ \Delta\chi &= ${f(M.EN.Cl, 1)} - ${f(M.EN.Na, 1)} = ${f(NaCl.d, 1)}\end{aligned}`)}</div>
      <p>三角形の高い位置：イオン性です。</p>
      <p><b>例。</b>塩化アルミニウム：平均 (${f(M.EN.Al, 1)} + ${f(M.EN.Cl, 1)})/2 = ${f(AlCl.avg, 2)}、Δχ = ${f(AlCl.d, 1)}。金属と非金属ですが、極性共有結合の帯にあり、実際に AlCl<sub>3</sub> は低温で昇華し、Al<sub>2</sub>Cl<sub>6</sub> 分子をつくります。イオン性ではなく、共有結合性の物質としてふるまいます。</p>
      <table class="data">
        <tr><th>物質</th><th>平均 χ</th><th>Δχ</th><th>領域</th></tr>
        ${M.SUBS.map(s => `<tr><td>${s.f}</td><td>${f(s.avg, 2)}</td><td>${f(s.d, 1)}</td><td>${s.zone}</td></tr>`).join('')}
      </table>
      <p>単体では差は 0 で、下端にあります。黄銅（${CuZn.f}）のような合金は、左側の低い位置にあります。平均は ${f(CuZn.avg, 2)}、Δχ は ${f(CuZn.d, 1)}、金属性です。</p>`,
    cam: { target: [ST.tri + 0.6, 1.0, 0], az: 0, el: 4, dist: 27 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "横軸は平均、縦軸は差",
  },
  {
    kicker: "構造 2.4 · IB 化学", title: "結合から決まる性質", sub: "塩が融ける理由と銅が電気を通す理由",
    body: `
      <p class="lede">材料の性質は、その結合と構造から決まります。粒子を何が結びつけているか、そして中に電荷を運べる自由なものがあるかどうかです。</p>
      <table class="data">
        <tr><th>物質</th><th>結合と構造</th><th>融点 (°C)</th><th>固体での導電</th><th>液体での導電</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.f}</td><td>${s.type}</td><td>${s.mp}</td><td>${yes(s.solid)}</td><td>${yes(s.liquid)}</td></tr>`).join('')}
      </table>
      <ul><li><b>分子性共有結合</b>（I<sub>2</sub>）：各分子の内部は強い結合で、分子間は弱い分子間力。融点が低く、揮発しやすい。イオンも自由電子もないので、導電しない。</li>
      <li><b>イオン結合</b>（NaCl）：格子全体にわたる強い静電的引力。融点が高く、もろい。固体ではイオンが動けないので、融解したときか溶けたときにのみ導電する。</li>
      <li><b>金属結合</b>（Cu）：非局在化した電子の海の中の陽イオン。固体でも液体でも導電する。展性と延性がある。</li>
      <li><b>共有結合結晶</b>（SiO<sub>2</sub>）：すべての原子が、1つの巨大な構造の中で強い共有結合で保たれている。融点が非常に高く、硬く、溶けず、導電しない。</li></ul>
      <p>図では、4つをいっしょに加熱します。ヨウ素が ${sol('iodine').mp} °C で最初に融け、塩化ナトリウムが ${sol('salt').mp} °C で融け（その電球が点灯します。イオンが動けるようになったからです）、銅が ${sol('copper').mp} °C で融け（その電球は最初からついていました）、二酸化ケイ素は ${sol('silica').mp} °C でようやく融けます。</p>
      <p>材料はしばしばこのようにして選ばれます。三角形の中の位置が、用途が必要とする性質を予測します。</p>`,
    cam: { target: [ST.props, 0.4, 0], az: 4, el: 10, dist: 38 }, lit: 'salt', look: {}, scene: 'props',
    fig: "4つの固体をいっしょに加熱する",
  },
  {
    kicker: "構造 2.4 · IB 化学", title: "合金", sub: "金属を混ぜて性質を変える",
    body: `
      <p class="lede"><b>合金</b>は、金属とほかの金属、または非金属との混合物です。非局在化した電子も含めて金属結合が全体を結びつけているので、導電しますが、その性質は純金属とは異なります。</p>
      <p>純金属では、陽イオンはすべて同じ大きさで、規則的な層に詰まっています。力が加わると、金属結合を壊さずに1つの層が別の層の上をすべることができます。金属は展性と延性がありますが、やわらかいのです。</p>
      <p>合金では、異なる大きさの原子が層をゆがめます。層はもう隣の層に対してなめらかにすべれず、同じ力でも少ししか動きません。そのため合金はふつう、主成分の金属より<b>硬く、強い</b>のです。腐食に強いものもあり、多くは純金属より低い温度を含む範囲で融けます。</p>
      <table class="data">
        <tr><th>合金</th><th>成分</th><th>用途</th></tr>
        ${M.ALLOYS.map(a => `<tr><td>${a.name}</td><td>${a.of}</td><td>${a.use}</td></tr>`).join('')}
      </table>
      <p>加えられた原子は、金属自身の原子の一部に置き換わる（黄銅では銅 ${M.RAD.Cu} pm に対して亜鉛の半径 ${M.RAD.Zn} pm）か、はるかに小さければその間のすき間に入ります（鋼では鉄原子 ${M.RAD.Fe} pm の間に炭素 ${M.RAD.C} pm）。どちらの場合でも、層の規則性は失われます。</p>`,
    cam: { target: [ST.alloy, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'alloy', look: {}, scene: 'alloy',
    fig: "層がすべり、層がひっかかる",
  },
  {
    kicker: "構造 2.4 · IB 化学", title: "ポリマー", sub: "くり返し単位が連なった長い鎖",
    body: `
      <p class="lede"><b>ポリマー</b>は、<b>モノマー</b>と呼ばれる多数の小さな分子が共有結合でつながった、非常に大きな分子、高分子です。鎖の中でくり返される部分が<b>くり返し単位</b>です。</p>
      <p>天然のポリマーには、タンパク質（アミノ酸から）、デンプンとセルロース（グルコースから）、DNAがあります。合成ポリマー、つまりプラスチックには、ポリ（エテン）、PVC、ナイロン、ポリエステルがあります。</p>
      <p>ポリマーの試料は長さの異なる鎖の混合物なので、その相対分子質量は平均値です。</p>
      <p><b>例。</b>ポリ（エテン）は、エテン C<sub>2</sub>H<sub>4</sub>、<i>M</i><sub>r</sub> = ${f(M.M_ETHENE, 2)} からつくられます。<i>M</i><sub>r</sub> = ${M.PE_MR.toLocaleString('en-US')} の鎖には、およそ次の数が含まれます。</p>
      <div class="eq">${tex(String.raw`n = \frac{${M.PE_MR}}{${f(M.M_ETHENE, 2)}} \approx ${(Math.round(M.PE_N / 100) * 100).toLocaleString('en-US').replace(',', '{,}')}\ \text{monomers}`)}</div>
      <p>分子間力で互いに保たれた長くからまった鎖が、プラスチックに有用な性質、すなわち低い密度、強さ、柔軟性、薬品や腐食への抵抗性、電気絶縁性を与えます。</p>
      <p>同じ安定性が問題でもあります。ほとんどの合成ポリマーは生分解性ではありません。埋立地や海に何世紀も残り、燃やすと有毒な気体を出すことがあります。使用を減らすこと、再利用、そして（樹脂識別コードで分別して）リサイクルすることのすべてが役に立ちます。</p>`,
    cam: { target: [ST.chain, 0, 0], az: 0, el: 8, dist: 26 }, lit: 'chainP', look: {}, scene: 'chain',
    fig: "モノマーがつながって鎖になる",
  },
  {
    kicker: "構造 2.4 · IB 化学", title: "付加重合体", sub: "アルケンが二重結合を開く",
    body: `
      <p class="lede">炭素–炭素二重結合をもつモノマーは、原子を失わずに結合できます。各 C=C のπ結合が開き、その電子が隣のモノマーとの新しいσ結合をつくります。<b>付加重合</b>です。</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CH}_2 \longrightarrow \text{–}[\text{CH}_2\text{–CH}_2]_n\text{–}`)}</div>
      <p>ポリマーには C=C 二重結合はありません。鎖は C–C 単結合で保たれ、モノマーのすべての原子がまだ残っています。そのため、くり返し単位はモノマーと同じ原子をもち、同じ <i>M</i><sub>r</sub> をもちます。</p>
      <table class="data">
        <tr><th>モノマー</th><th>CH<sub>2</sub>=CHX の置換基 X</th><th>ポリマー</th><th>用途</th></tr>
        ${M.MONOMERS.map(m => `<tr><td>${m.name}</td><td>${m.X}</td><td>${m.poly}</td><td>${m.use}</td></tr>`).join('')}
      </table>
      <p>図では、3個のエテン分子（上）と3個のクロロエテン分子（下）が重合します。各π結合（赤）が開き、C–C 結合の長さは ${f(1.34, 2)} Å から ${f(1.54, 2)} Å に伸び、新しい結合がモノマーをつなぎます。</p>`,
    cam: { target: [ST.add, 2.4, 0], az: 0, el: 6, dist: 19 }, lit: 'piBonds', look: {}, scene: 'add',
    fig: "エテンの重合",
  },
  {
    kicker: "構造 2.4 · IB 化学", title: "くり返し単位とモノマー", sub: "ポリマーからさかのぼって読む",
    body: `
      <p class="lede">付加重合体のくり返し単位は炭素原子2個分の長さで、モノマーで二重結合していた2個の炭素と、その置換基すべてです。かっこでくくり、鎖の残りへの結合がかっこを横切るように描き、添え字 <i>n</i> をつけます。</p>
      <p><b>モノマーからポリマーへ。</b>C=C を水平にし、置換基を上と下に置いてモノマーを描きます。二重結合を単結合にし、両端から結合を1本ずつ出し、かっこでくくります。</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CHCl} \longrightarrow \text{–}[\text{CH}_2\text{–CHCl}]_n\text{–}`)}</div>
      <p><b>ポリマーからモノマーへ。</b>主鎖の中でくり返される炭素2個分の部分を見つけ、置換基とともに取り出し、2つの炭素の間に二重結合を戻します。–CH<sub>2</sub>–CH(CH<sub>3</sub>)–CH<sub>2</sub>–CH(CH<sub>3</sub>)– という鎖は、プロペン CH<sub>2</sub>=CHCH<sub>3</sub> からできています。</p>
      <p><b>例。</b>PVCの試料の平均 <i>M</i><sub>r</sub> は ${M.PVC_MR.toLocaleString('en-US')} です。クロロエテン C<sub>2</sub>H<sub>3</sub>Cl の <i>M</i><sub>r</sub> = ${f(M.M_VC, 2)} なので、各鎖には平均して ${M.PVC_MR.toLocaleString('en-US')}/${f(M.M_VC, 2)} = ${f(M.PVC_N, 0)} 個のくり返し単位が含まれます。</p>
      <p>置換基が違えば性質も違います。PVCの極性のある C–Cl 結合は、ポリ（エテン）の鎖どうしが引き合うより強く隣の鎖を引きつけるので、PVCはより硬く、より剛性があります。</p>`,
    cam: { target: [ST.add, -2.6, 0], az: 0, el: 6, dist: 19 }, lit: 'repeat', look: {}, scene: 'add',
    fig: "クロロエテンの重合",
  },
  {
    kicker: "構造 2.4 · IB 化学 HL", title: "縮合重合体：ポリエステル", sub: "結合1つごとに小さな分子が外れる",
    body: `
      <p class="lede"><b>縮合重合</b>では、それぞれ2つの官能基をもつモノマーが端から端へつながり、新しい結合のたびに小さな分子、ふつうは水（酸塩化物からは HCl）が放出されます。</p>
      <p>各モノマーは<i>両方の</i>端に官能基をもたなければなりません。そうすれば、鎖は両方向に成長し続けられます。</p>
      <p><b>ポリエステル</b>は<b>ジカルボン酸</b>と<b>ジオール</b>からできます。酸の –COOH とアルコールの –OH が反応します。酸は OH を、アルコールは H を失い、両者はいっしょに水として出ていき、<b>エステル結合</b> –COO– がモノマーをつなぎます。</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{HO–R'–OH} \longrightarrow \text{–}[\text{OC–R–COO–R'–O}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>例。</b>飲料ボトルやポリエステル繊維に使われるPETは、ベンゼン-1,4-ジカルボン酸（<i>M</i><sub>r</sub> ${f(M.TPA, 2)}）とエタン-1,2-ジオール（<i>M</i><sub>r</sub> ${f(M.DIOL, 2)}）からつくられます。くり返し単位1つが、水分子2個を失ってできます。</p>
      <div class="eq">${tex(String.raw`M_r(\text{unit}) = ${f(M.TPA, 2)} + ${f(M.DIOL, 2)} - 2(${f(M.M_WATER, 2)}) = ${f(M.PET_UNIT, 2)}`)}</div>
      <p>付加重合体とは違い、くり返し単位は、それをつくったモノマーより原子の数が少なくなります。</p>`,
    cam: { target: [ST.cond, 1.6, 0], az: 0, el: 6, dist: 22 }, lit: 'water', look: {}, scene: 'cond',
    fig: "エステル結合と水",
  },
  {
    kicker: "構造 2.4 · IB 化学 HL", title: "ポリアミドと加水分解", sub: "アミド結合の生成と切断",
    body: `
      <p class="lede"><b>ポリアミド</b>は、ジカルボン酸と<b>ジアミン</b>からできます。–COOH と –NH<sub>2</sub> が反応して水を失い、<b>アミド結合</b> –CONH– ができます。</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{H}_2\text{N–R'–NH}_2 \longrightarrow \text{–}[\text{OC–R–CONH–R'–NH}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>例。</b>ナイロン-6,6は、ヘキサン二酸（<i>M</i><sub>r</sub> ${f(M.ADIPIC, 2)}）とヘキサン-1,6-ジアミン（<i>M</i><sub>r</sub> ${f(M.DIAMINE, 2)}）からつくられます。どちらも炭素原子が6個で、これが名前の由来です。そのくり返し単位の <i>M</i><sub>r</sub> = ${f(M.ADIPIC, 2)} + ${f(M.DIAMINE, 2)} − 2(${f(M.M_WATER, 2)}) = ${f(M.NYLON_UNIT, 2)} なので、<i>M</i><sub>r</sub> ${M.NYLON_MR.toLocaleString('en-US')} の鎖には約 ${f(M.NYLON_N, 0)} 個含まれます。</p>
      <p>ある鎖の N–H と次の鎖の C=O の間の水素結合が、ポリアミドを強くします。ロープや布にはナイロン、防護ベストには（鎖にベンゼン環をもつ）ケブラーが使われます。</p>
      <p>タンパク質は天然のポリアミドです。アミノ酸がアミド（ペプチド）結合でつながっています。デンプンとセルロースは、グルコースの縮合重合体です。</p>
      <p>縮合は逆にできます。各結合に水を加える<b>加水分解</b>は、ふつう酸やアルカリや酵素を使って、ポリエステルやポリアミドをモノマーにまで分解します。図では、各ループの終わりにこれを行います。これがタンパク質が消化される仕組みで、縮合重合体が付加重合体より分解されやすい理由です。</p>`,
    cam: { target: [ST.cond, -3.2, 0], az: 0, el: 6, dist: 22 }, lit: 'links', look: {}, scene: 'cond',
    fig: "アミド結合の生成と加水分解",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now = s => M.triNow(M.tOf(s, 'tri'));
export const PLATES = {
  triangle: { text: "ファン・アーケル–ケターラーの結合の三角形。横軸：2つの元素の電気陰性度の平均。縦軸：その差。", facts: () => [["左下", `Cs（χ ${f(M.TRI.lo, 1)}）：金属性`], ["右下", `F（χ ${f(M.TRI.hi, 1)}）：共有結合性`], ['top', `CsF（Δχ ${f(M.TOP[1], 1)}）：イオン性`]] },
  ionicZone: { text: "電気陰性度の差が大きい：電子が移動し、格子の中にイオンができる。", facts: () => [['roughly', `Δχ が ${f(M.ZONE.ionic, 1)} より上`]] },
  metalZone: { text: "平均が低く差が小さい：金属が2つ、または1つ。電子は陽イオンの格子全体に非局在化する。", facts: () => [['roughly', `平均が ${f(M.ZONE.split, 1)} 未満、Δχ が ${f(M.ZONE.cov, 1)} 未満`]] },
  covZone: { text: "平均が高く差が小さい：非金属が電子対を共有する。", facts: () => [['roughly', `平均が ${f(M.ZONE.split, 1)} より上、Δχ が ${f(M.ZONE.cov, 1)} 未満`]] },
  subs: { text: "7つの物質、それぞれ2つの元素から位置が決まる。", facts: () => M.SUBS.map(s => [M.plain(s.f), `(${f(s.avg, 2)}, ${f(s.d, 1)}) ${s.zone}`]) },
  marker: { text: "マーカーがいま置かれている物質。", facts: s => { const S = now(s); return [['substance', `${S.name}, ${M.plain(S.f)}`], ["平均 χ", f(S.avg, 2)], ["Δχ", f(S.d, 1)], ['region', S.zone]]; } },
  ionModel: { text: "イオン性の極限：陽イオンと陰イオンが格子をつくり、あらゆる方向への静電的引力で保たれる。", facts: () => [['example', "CsF, NaCl"]] },
  metalModel: { text: "金属性の極限：どの原子にも属さない非局在化した電子の海の中の陽イオン。", facts: () => [['example', "Cs, Na"]] },
  covModel: { text: "共有結合性の極限：2つの同じ原子が等しく共有する電子対。", facts: () => [['example', "F₂, Cl₂"]] },
  plate: { text: "4つの試料の下のホットプレート。温度が上がったり下がったりする。", facts: s => [['temperature', `${M.heatT(M.tOf(s, 'props')).toFixed(0)} °C`]] },
  ...Object.fromEntries(M.SOLIDS.map(S => [S.key, { text: `${S.name[0].toUpperCase()}${S.name.slice(1)}：${S.type}。導電すると電球が点灯する。`, facts: s => { const T = M.heatT(M.tOf(s, 'props')); return [["融点", `${S.mp} °C`], ['now', M.molten(S, T) > 0.5 ? 'liquid' : 'solid'], ["現在の導電性", yes(M.conducts(S, T))]]; } }])),
  force: { text: "両方の試料の上の層に同じ力。", facts: () => [] },
  pure: { text: "純金属：同じ陽イオンが規則的な層になっている。押されると層がたがいにすべり、金属結合がつくり直される：展性と延性がある。", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy')).toFixed(2)} atom`]] },
  alloy: { text: "合金：異なる大きさの原子（青）が層をゆがめるので、層がたがいに簡単にはすべれない。より硬く、より強い。", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy'), M.ALLOY.jam).toFixed(2)} atom`]] },
  chainP: { text: "ポリマー：モノマーが共有結合で1本の長い鎖につながったもの。", facts: s => { const n = M.chainN(M.tOf(s, 'chain')); return [["つながったモノマー", `${n}`], ["Mr（ポリ（エテン）として）", `${(n * M.M_ETHENE).toFixed(0)}`]]; } },
  pool: { text: "モノマー：鎖に加わるのを待つ小さな分子（ここではエテン、CH₂=CH₂）。", facts: () => [["エテンの Mr", f(M.M_ETHENE, 2)]] },
  piBonds: { text: "各 C=C 二重結合のπ結合。付加重合で切れ、その電子がモノマー間の新しい結合をつくる。", facts: s => [["残ったπ結合", `${(100 * M.piLeft(M.tOf(s, 'add'))).toFixed(0)}%`]] },
  newBonds: { text: "各モノマーを次につなぐ新しい C–C σ結合。", facts: () => [["C–C の長さ", "1.54 Å"], ["C=C の長さ", "1.34 Å"]] },
  repeat: { text: "くり返し単位：1つのモノマーの2つの炭素と置換基をかっこでくくったもの。鎖への結合がかっこを横切る。", facts: () => [['poly(ethene)', '–[CH₂–CH₂]ₙ–'], ['PVC', '–[CH₂–CHCl]ₙ–']] },
  pe: { text: "エテンが重合してポリ（エテン）になる。", facts: () => [["モノマーの Mr", f(M.M_ETHENE, 2)], ["くり返し単位の Mr", f(M.M_ETHENE, 2)]] },
  pvc: { text: "クロロエテン（塩化ビニル）が重合してPVCになる。", facts: () => [["モノマーの Mr", f(M.M_VC, 2)], ["くり返し単位の Mr", f(M.M_VC, 2)]] },
  water: { text: "酸の OH と、アルコールまたはアミンの H がいっしょに水分子として出ていく：縮合。", facts: s => [["放出された水", M.waterOut(M.tOf(s, 'cond')) > 0.3 ? 'yes' : "まだ"], ["水の Mr", f(M.M_WATER, 2)]] },
  links: { text: "縮合がつくる結合：ポリエステルではエステル結合 –COO–、ポリアミドではアミド結合 –CONH–。加水分解がそれをまた切る。", facts: s => [['link', M.condU(M.tOf(s, 'cond')) > 0.95 ? 'formed' : "生成しない"]] },
  ester: { text: "エステル結合をつくるジカルボン酸（灰色）とジオール（白）。", facts: () => [["PETのくり返し単位の Mr", f(M.PET_UNIT, 2)]] },
  amide: { text: "アミド結合をつくるジカルボン酸（灰色）とジアミン（白）。", facts: () => [["ナイロン-6,6のくり返し単位の Mr", f(M.NYLON_UNIT, 2)]] },
};
