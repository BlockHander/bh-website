// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DENS, R = M.ROD, C = M.CONC, S = M.STIFF, P = M.PAN, W = M.WIRE;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [ST_T, AL_T, CF_T] = M.TUBES;
const strain = E => f(M.SIG / E, 2);

export const PAGES = [
  {
    kicker: "第3章", title: "素材", sub: "性質、種類、選定",
    body: `
      <p class="lede">どんな製品も、材料の選択です。自転車のフレーム、マグカップ、スマートフォンのケース、シャツは、それぞれ、果たすべき役割、費用、そのあとどうなるかに応じて選んだ材料を使っています。</p>
      <p>設計者は、材料を、金属、高分子、セラミックス、複合材料、木材、繊維製品、スマート材料といういくつかの<b>種類</b>に分けます。それぞれの種類の中の材料は構造を共有し、したがって、性質の一群も共有します。</p>
      <p>この章では、材料の試験室と同じやり方で、これらの性質を測ります。<b>密度</b>、<b>強さ</b>、<b>剛性</b>、<b>靭性</b>、<b>硬さ</b>、<b>伝導率</b>で、それぞれに計算例があります。そして、それらを使って、製品の材料を<b>選ぶ</b>。すべての種類を 1 ページに載せた性質のチャートを使い、結果を費用、入手のしやすさ、持続可能性と比べます。</p>`,
    cam: { target: [ST.classes, 1.4, 0], az: 0, el: 20, dist: 66 }, lit: 'classmark', look: {}, scene: 'classes',
    fig: "7種類の材料",
  },
  {
    kicker: "A3.1 · IB デザインテクノロジー", title: "材料の種類", sub: "金属、高分子、セラミックス、複合材料、木材、繊維製品",
    body: `
      ${tbl(['class', 'examples', "代表的な性質"], [
        ["<b>金属</b>", "鉄系：軟鋼、ステンレス鋼、鋳鉄。非鉄：アルミニウム、銅、チタン。真鍮などの合金", "強く、剛性が高く、靭性があり、延性があり、熱と電気を通す"],
        ["<b>高分子</b>", "熱可塑性樹脂：PP、PET、ABS、PLA、アクリル。熱硬化性樹脂：エポキシ、メラミン、ポリエステル樹脂", "軽く、成形が安く、絶縁性があります。剛性は低い"],
        ["<b>セラミックス</b>", "陶器、ガラス、アルミナ、コンクリート", "硬く、剛性が高く、耐熱性があります。もろいです。引張りに弱い"],
        ["<b>複合材料</b>", "CFRP、GFRP、鉄筋コンクリート、合板", "目的に合わせてつくられます。強い繊維が荷重を支え、基材がそれを保持する"],
        ["<b>木材</b>", "広葉樹（オーク、ブナ）、針葉樹（マツ）、加工した板材（MDF、合板）", "軽く、再生できます。性質は木目に左右される"],
        ["<b>繊維製品</b>", "天然繊維（綿、羊毛、絹）と合成繊維（ポリエステル、ナイロン）", "柔軟で軽いです。織られたり編まれたりして布になる"],
      ])}
      <p>図は、2 種類のポリマーを加熱します。<b>熱可塑性樹脂</b>は、長い分子鎖が、弱い力だけで互いに結びついています。${M.TEMP.room} °C から ${M.TEMP.hot} °C へ向けて温めると、分子鎖が互いに滑り、プラスチックは柔らかくなり、何度でも成形し直せるので、リサイクルできます。<b>熱硬化性樹脂</b>は、分子鎖が強い架橋でつながって固まります。熱ではそれを元に戻せないので、硬いまま（焦げるまで）で、溶かし直せません。やかんの取っ手や電気の部品が熱硬化性樹脂なのは、そのためです。</p>`,
    cam: { target: [ST.plastics, 3, 0], az: 0, el: 12, dist: 58 }, lit: 'xlinks', look: {}, scene: 'plastics',
    fig: "加熱した熱可塑性樹脂と熱硬化性樹脂",
  },
  {
    kicker: "A3.1 · IB デザインテクノロジー", title: "スマート材料", sub: "刺激に応答する性質",
    body: `
      <p class="lede"><b>スマート材料</b>は、温度、光、応力、電場といった周囲の変化に応じて性質の 1 つを変え、刺激がなくなると元に戻ります。</p>
      ${tbl(['material', 'stimulus', 'response', "使われた場面"], [
        ["<b>形状記憶合金</b>（ニチノール）", 'temperature', "記憶させた形に戻る", "眼鏡のフレーム、アクチュエータ、ステント"],
        ["<b>サーモクロミック顔料</b>", 'temperature', "changes color", "やかん、ベビースプーン、マグカップ"],
        ["<b>フォトクロミック</b>", "紫外線", 'darkens', "日光で色がつくレンズ"],
        ["<b>圧電</b>", 'stress', "電圧を生じる（電圧を加えると曲がる）", "ガスライター、センサー、ブザー"],
        ["<b>電気粘性流体と磁気粘性流体</b>", "電場または磁場", "ほぼ固体になるまで粘り気が増す", "自動車のサスペンションのダンパー"],
        ["<b>QTC</b>（量子トンネル複合材料）", 'pressure', "絶縁体が導体になる", "タッチスイッチ"],
      ])}
      <p>図では、ニチノールのばねが冷えているときに押しつぶされ、荷重を外してもつぶれたままです。<b>オーステナイト終了</b>温度、ここではおよそ ${M.SMA.af} °C を超えて加熱すると、結晶構造が元に戻り、ばねは覚えさせた長さに戻ります。小さなアクチュエータをモーターなしで動かせるほどの、実際の力を出します。隣のサーモクロミックのタイルは、同じ温まり方で色が変わります。</p>`,
    cam: { target: [ST.sma, 2, 0], az: 18, el: 14, dist: 42 }, lit: 'spring', look: {}, scene: 'sma',
    fig: "形状記憶ばねとサーモクロミックのタイル",
  },
  {
    kicker: "A3.1 · IB デザインテクノロジー", title: "密度と強度", sub: "体積あたりの質量。材料が耐えられる応力",
    body: `
      <p class="lede"><b>密度</b>は、単位体積あたりの質量です。${D.a} × ${D.b} × ${D.c} mm のアルミニウムのブロックの質量が ${D.m} g のとき：</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V} = \frac{${D.m}\ \text{g}}{${D.V}\ \text{cm}^3} = ${f(D.rho, 1)}\ \text{g/cm}^3`)}</div>
      <p><b>応力</b>は、断面の単位面積あたりにかかる力で、σ = <i>F</i>/<i>A</i>、単位は N/mm²（= MPa）です。直径 ${R.d} mm のアルミニウムの棒を ${R.F} N で引くと：</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A} = \frac{${R.F}\ \text{N}}{\pi (${R.d}\ \text{mm})^2/4} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p>材料の<b>強さ</b>は、壊れるまでに耐えられる応力で、荷重の向きによって変わることがあります。<b>引張強さ</b>は引っ張りに、<b>圧縮強さ</b>は押しつぶしに抵抗します。コンクリートは典型的な例で、圧縮では約 ${C.comp} MPa でつぶれるが、引張りでは約 ${C.tens} MPa でひびが入ります。図では、どちらの ${C.d} mm の試験片も、断面積は同じ ${r0(C.A)} mm² です。引張りを受ける棒は ${f(C.Ft, 1)} kN でひびが入り、円柱は、その十倍の ${f(C.Fc, 1)} kN に耐えてからつぶれます。そのため、コンクリートの梁は、引っ張られるところに鉄筋で補強されます。</p>`,
    cam: { target: [ST.strength - 2, 2.4, 0], az: 12, el: 14, dist: 60 }, lit: 'tensbar', look: {}, scene: 'strength',
    fig: "圧縮と引張を受けるコンクリート",
  },
  {
    kicker: "A3.1 · IB デザインテクノロジー", title: "剛性", sub: "ヤング率、E = σ/ε",
    body: `
      <p class="lede"><b>剛性</b>は、荷重を受けたときの、曲がりや伸びへの抵抗です。<b>ヤング率</b> <i>E</i> で測り、材料がまだ弾性の範囲にある（荷重を除くと元に戻る）間の、応力と<b>ひずみ</b>の比です。</p>
      <p>ひずみは長さの変化の割合で、ε = Δ<i>L</i>/<i>L</i>、単位はありません。長さ ${S.L} mm の鋼のタイが、${S.sigma} MPa の応力で ${S.dL} mm 伸びるとき：</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\Delta L}{L} = \frac{${S.dL}}{${S.L}} = ${S.eps}, \qquad E = \frac{\sigma}{\varepsilon} = \frac{${S.sigma}\ \text{MPa}}{${S.eps}} = ${r0(S.E * 1000)}\ \text{MPa} = ${S.E}\ \text{GPa}`)}</div>
      ${tbl(['material', "<i>E</i> (GPa)"], M.MODS.map(([n, e]) => [n, `${e}`]))}
      <p>図では、三本の棒に同じ応力がかかり、${M.SIG} MPa まで上がります。σ と ε のグラフでは、各材料は傾きが <i>E</i> の直線になります。傾きが急なほど剛性が高いです。${M.SIG} MPa では、鋼のひずみは ${strain(200)} × 10⁻³、CFRP は ${strain(110)} × 10⁻³、アルミニウムは ${strain(70)} × 10⁻³ で、鋼のほぼ三倍です。（棒の伸びは拡大して描いてあります。）<b>弾性</b>とはこの元に戻る性質であり、弾性限度を超えると、材料は<b>塑性</b>によって、永久に変形します。</p>`,
    cam: { target: [ST.stiff - 0.8, 2.4, 0], az: 0, el: 8, dist: 58 }, lit: 'e_steel', look: {}, scene: 'stiff',
    fig: "同じ応力を受ける3つの材料",
  },
  {
    kicker: "A3.1 · IB デザインテクノロジー", title: "靭性、延性、硬さ", sub: "材料が壊れる仕組み",
    body: `
      <p class="lede"><b>靭性</b>は、材料が破断するまでに吸収するエネルギーで、応力–ひずみ曲線の下の面積です。靭性のある材料は、ひび割れや衝撃に強いです。<b>もろい</b>材料は、ほとんど前ぶれなく折れます。</p>
      <p>図は 2 本の曲線を描きます（例示のための値）。<b>延性</b>のある金属は ${M.DUCT.sy} MPa で降伏し、加工硬化して ${M.DUCT.su} MPa に達し、破断するまでに ${M.PCT_EL}% 伸びます。<b>延性</b>とは、このように、たとえば針金のように、壊れずに引き延ばせる能力で、伸びの百分率で表します。セラミックスは、ひずみがわずか ${f(M.BRIT.ef * 1000, 2)} × 10⁻³ で、${M.BRIT.sf} MPa で破断します。セラミックスの強さはほとんど同じだが、曲線の下の面積は</p>
      <div class="eq">${tex(String.raw`\text{ductile: } \approx ${r0(M.TOUGH_D)}\ \text{MJ/m}^3, \qquad \text{brittle: } \tfrac12 (${M.BRIT.sf})(${f(M.BRIT.ef, 5)}) = ${f(M.TOUGH_B, 2)}\ \text{MJ/m}^3`)}</div>
      <p>なので、金属はおよそ ${r0(M.TOUGH_D / M.TOUGH_B)} 倍の靭性があります。<b>展性</b>は、それに対応する、圧縮でたたいたり圧延したりして形にできる能力です。</p>
      <p><b>硬さ</b>は、ひっかき、摩耗、へこみへの抵抗です。決まった荷重で硬い圧子を押し込み、へこみを測って試験します。</p>
      ${tbl(['test', "圧子と、測定される量"], M.HARD.map(([t, d]) => [`<b>${t}</b>`, d]))}`,
    cam: { target: [ST.tough - 2, 2.2, 0], az: 8, el: 10, dist: 58 }, lit: 'toughness', look: {}, scene: 'tough',
    fig: "面積としての靭性と、硬さ試験",
  },
  {
    kicker: "A3.1 · IB デザインテクノロジー", title: "熱伝導率と電気伝導率", sub: "熱と電流の伝わりやすさ",
    body: `
      <p class="lede"><b>熱伝導率</b> <i>k</i> は、材料の中を熱がどれだけ流れやすいかを表します。<b>電気抵抗率</b> ρ は、材料が電流にどれだけ強く逆らうかを表します（その逆数が電気伝導率である）。</p>
      ${tbl(['material', "<i>k</i> (W/m K)", "抵抗率 (Ω m)"], M.COND.map(([n, k, , rho]) => [n, `${k}`, rho < 1 ? `${f(rho * 1e8, 1)} × 10⁻⁸` : `約 10¹²`]).concat(M.MORE_K.map(([n, k]) => [n, `${k}`, 'insulator'])))}
      <p>図では、四本の長さ 200 mm の棒が、1 つの熱いブロックの上に立っています。熱は、各棒に沿っておよそ 2√(α<i>t</i>) まで届きます。α は熱拡散率です。${M.HEAT_T} 秒後には、${M.COND.map(([n, , a]) => `${n} に沿って ${r0(M.front(a, M.HEAT_T) * 1000)} mm`).join(', ')} まで伝わっています。</p>
      <p>厚さ ${P.L * 1000} mm、面積 ${P.A} m² の鍋底を、両面の温度差 ${P.dT} °C で流れる熱は：</p>
      <div class="eq">${tex(String.raw`P = \frac{kA\Delta T}{L} = \frac{${P.k}\times${P.A}\times${P.dT}}{${P.L}} = ${r0(P.P)}\ \text{W}`)}</div>
      <p>そして、断面積 ${f(W.A * 1e6, 1)} mm² の銅線 ${W.L} m の抵抗は、<i>R</i> = ρ<i>L</i>/<i>A</i> から：</p>
      <div class="eq">${tex(String.raw`R = \frac{(1.7\times10^{-8})(${W.L})}{${f(W.A * 1e6, 1)}\times10^{-6}} = ${f(W.R, 3)}\ \Omega`)}</div>
      <p>だから、鍋は金属で、取っ手は高分子か木材でできています。電線は、PVC で被覆した銅です。</p>`,
    cam: { target: [ST.conduct + 1, 1.8, 0], az: 0, el: 22, dist: 52 }, lit: 'fronts', look: {}, scene: 'conduct',
    fig: "4本の棒に沿って広がる熱",
  },
  {
    kicker: "B3.1 · IB デザインテクノロジー", title: "材料特性チャート", sub: "すべての材料を1枚に",
    body: `
      <p class="lede"><b>アシュビー図</b>は、すべての材料について、ある性質を別の性質に対して、一度にプロットします。フォームと鋼がどちらも収まるように、軸は対数です。材料の各族は、等級によって違いがあるので、1 つのバブルを満たします。</p>
      <p>図は、ヤング率を密度に対してプロットします。金属は右上（剛性が高く重い）、高分子は中ほど、エラストマーとフォームは左下にあります。木材は 2 つのバブルをもち、木目に沿った方向は、木目を横切る方向より、十倍以上剛性が高いです。</p>
      <p>対数軸では、傾き 1 の直線が、等しい<b>比剛性</b> <i>E</i>/ρ の材料を結びます。赤いガイドラインは <i>E</i>/ρ = ${M.GUIDE.lo} から ${M.GUIDE.hi} まで動きます。その上にきて青くなるバブルはすべて、重さのわりに、その線より剛性が高いです。各バブルの中央での比剛性は：</p>
      ${tbl(['material', "<i>E</i>/ρ (GPa per Mg/m³)"], [0, 1, 2, 4, 6, 9, 11].map(i => [M.ASHBY[i][0], f(M.specific(M.ASHBY[i]), 1)]))}
      <p>鋼、アルミニウム、チタンはすべて ${r0(M.specific(M.ASHBY[0]))} 付近になります。重さが同じなら、引張りでの剛性はほぼ等しいです。CFRP は二倍以上よく、1 グラムが問題になるところに使われる理由です。強さ、費用、内包エネルギー、伝導率のチャートも、同じように読みます。</p>`,
    cam: { target: [ST.ashby, 1, 0], az: 0, el: 4, dist: 46 }, lit: 'guide', look: {}, scene: 'ashby',
    fig: "密度に対するヤング率",
  },
  {
    kicker: "B3.1 · IB デザインテクノロジー", title: "材料の選定", sub: "自転車のダウンチューブ",
    body: `
      <p class="lede">材料の選択は、部品が何をしなければならないかから始まります。自転車のパイプは、<b>剛性が高く</b>（乗る人の下でたわまない）、<b>軽く</b>なければなりません。直径は、フレームの設計で決まっています。</p>
      <p>直径 <i>D</i>、肉厚 <i>t</i> の薄肉のパイプでは、曲げ剛性は <i>E t</i> に比例します。したがって、剛性を同じにするには、<i>E</i> が小さいほど肉厚を厚くしなければならず、<i>t</i> ∝ 1/<i>E</i> で、質量 ρπ<i>DtL</i> は ρ/<i>E</i> に比例します。最も軽いパイプは、<i>E</i>/ρ が最も高い材料で、チャートからそのまま読み取れます。</p>
      <p>直径 ${M.TUBE.D} mm、長さ ${M.TUBE.L * 1000} mm、鋼の肉厚 ${M.TUBE.t0} mm のパイプを基準にとります。</p>
      ${tbl(['material', "<i>E</i> (GPa)", "肉厚 (mm)", "質量 (g)"], M.TUBES.map(T => [T.n, `${T.E}`, f(T.t, 2), f(T.m * 1000, 0)]))}
      <div class="eq">${tex(String.raw`m_\text{steel} = \rho\pi D t L = ${ST_T.rho}\times\pi\times${M.TUBE.D / 1000}\times${f(ST_T.t / 1000, 3)}\times${M.TUBE.L} = ${f(ST_T.m, 3)}\ \text{kg}`)}</div>
      <p>三本のパイプは、同じ荷重で、まったく同じだけ曲がります。アルミニウムの肉厚は ${f(AL_T.t, 2)} mm だが、質量 ${f(AL_T.m * 1000, 0)} g は、<i>E</i>/ρ が等しいことから予想されるとおり、鋼とほぼ同じです。CFRP のパイプは ${f(CF_T.m * 1000, 0)} g で、${r0(100 * (1 - CF_T.m / ST_T.m))}% 軽いです。（実際には、アルミニウムのパイプは、そのかわりに太くつくられ、その方が有利です。）</p>`,
    cam: { target: [ST.tubes - 2.6, 2.4, 0], az: 14, el: 10, dist: 58 }, lit: 'tube_CFRP', look: {}, scene: 'tubes',
    fig: "剛性が等しい3本の管",
  },
  {
    kicker: "B3.1 · IB デザインテクノロジー", title: "コスト、入手しやすさ、持続可能性", sub: "選択の残りの要素",
    body: `
      <p class="lede">性質は選択肢を絞ります。最終的な決定では、<b>費用</b>、<b>入手のしやすさ</b>、<b>持続可能性</b>も比べます。</p>
      <p>1 キログラムあたりで、CFRP の価格は鋼の約 ${CF_T.cost} 倍で、<b>内包エネルギー</b>（取り出して加工するのに使われるエネルギー）は ${r0(CF_T.ee / ST_T.ee)} 倍です。しかし、設計で使うのはキログラムではなく、パイプです。各パイプの質量をかけると（大まかな典型的な値）：</p>
      ${tbl(['tube', "質量 (g)", "内包エネルギー (MJ)", "価格($)"], M.TUBES.map(T => [T.n, f(T.m * 1000, 0), f(T.energy, 1), f(T.price, 2)]))}
      <p>軽い CFRP のパイプは、いまではアルミニウムより少ないエネルギーで済むが、鋼よりはまだ多く、価格ははるかに高いままです。街乗りの自転車なら鋼、競技用の自転車なら CFRP を選ぶかもしれません。</p>
      <ul>
        <li><b>費用</b>: 原材料に加えて加工費。安くても形をつくりにくい材料は、結局、高くつくことがあります。</li>
        <li><b>入手のしやすさ</b>: 素材の形と寸法、少数の国からの供給（一部の金属は重要原材料である）、納期、最小注文数。</li>
        <li><b>持続可能性</b>: 内包エネルギーと炭素、再生できるか、リサイクルできるか（鋼とアルミニウムはよくリサイクルでき、熱硬化性樹脂と CFRP はほとんどできない）、毒性、製品の寿命。</li>
        <li><b>美しさと文化</b>: 見た目、手ざわり、受け取られ方、使う人が信頼するもの。</li>
      </ul>`,
    cam: { target: [ST.impact, 1.2, 0], az: 0, el: 4, dist: 56 }, lit: 'pertube', look: {}, scene: 'impact',
    fig: "1キログラムあたりと管1本あたり",
  },
];

const cls = M.CLASSES.reduce((a, [n, sub, ex]) => ({ ...a, [n === 'smart materials' ? 'smart' : n]: { text: `${cap(n)}: ${sub}.`, facts: () => [['sample', ex]] } }), {});
export const PLATES = {
  ...cls,
  classmark: { text: "輪が、1 つの種類から次の種類へ移ります。", facts: s => [['class', M.CLASSES[M.cycle(s, 'classes', 7).k][0]]] },
  tplastic: { text: "熱可塑性樹脂。長い分子鎖が弱い力で保たれています。加熱すると互いに滑り、試料は柔らかくなってたるみます。", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`]] },
  tset: { text: "熱硬化性樹脂。同じ分子鎖が架橋されています。加熱してもほとんど動きません。", facts: () => [['remoldable', 'no']] },
  xlinks: { text: "架橋。樹脂が硬化するときにできる強い共有結合。熱硬化性樹脂が溶かし直せない理由です。", facts: () => [] },
  hotplate: { text: "両方の試料の下にホットプレート。", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`], ['range', `${M.TEMP.room}–${M.TEMP.hot} °C`]] },
  spring: { text: "ニチノールのばね。冷えているときに変形させ、変態点を超えて加熱すると、覚えさせた形に戻ります。", facts: s => [['heat', `${r0(100 * M.smaAt(M.U(s, 'sma')).heat)}%`], ['A_f', `${M.SMA.af} °C`]] },
  press: { text: "荷重が冷えたばねをつぶす。", facts: () => [] },
  heater: { text: "ばねの下にヒーター。", facts: () => [] },
  thermo: { text: "サーモクロミックのタイル。温まると顔料の色が変わります。", facts: () => [] },
  compcyl: { text: `コンクリートの円柱。直径 ${C.d} mm、圧縮を受けます。`, facts: s => [['load', `${r0(C.Fc * M.loadAt(M.U(s, 'strength')))} kN`], ["つぶれる荷重", `${f(C.Fc, 1)} kN`]] },
  platens: { text: "試験機の鋼製プラテン。", facts: () => [] },
  tensbar: { text: `同じ断面のコンクリートの棒。引張りを受けます。荷重が十分の一でひびが入ります。`, facts: () => [["ひび割れる荷重", `${f(C.Ft, 1)} kN`], ["引張強さ", `${C.tens} MPa`]] },
  loads: { text: "荷重。円柱を押し、棒を引きます。", facts: () => [['area', `${r0(C.A)} mm²`]] },
  block: { text: "はかりの上のアルミニウムブロック。", facts: () => [['volume', `${D.V} cm³`], ['mass', `${D.m} g`], ['density', `${f(D.rho, 1)} g/cm³`]] },
  ...Object.fromEntries(M.ELINES.map(([n, E]) => [`e_${n}`, { text: `${cap(n)}: その応力–ひずみの直線の傾きは E = ${E} GPa。`, facts: s => { const sg = M.sweep(M.U(s, 'stiff'), 0, M.SIG); return [['σ', `${r0(sg)} MPa`], ['ε', `${f(sg / E, 2)} × 10⁻³`]]; } }])),
  wall: { text: "棒の左端を支える剛体の支え。", facts: () => [] },
  ductile: { text: "延性のある金属（例示）。降伏、加工硬化、くびれ、破断。", facts: () => [['yield', `${M.DUCT.sy} MPa`], ["引張強さ", `${M.DUCT.su} MPa`], ['elongation', `${M.PCT_EL}%`]] },
  toughness: { text: "曲線の下の面積。単位体積あたりに吸収されるエネルギー。", facts: () => [['ductile', `${r0(M.TOUGH_D)} MJ/m³`], ['brittle', `${f(M.TOUGH_B, 2)} MJ/m³`]] },
  brittle: { text: "もろいセラミックス。破断まで直線。", facts: () => [["破断する荷重", `${M.BRIT.sf} MPa`], ['strain', `${f(M.BRIT.ef * 1000, 2)} × 10⁻³`]] },
  indenter: { text: "ビッカース試験。ダイヤモンドの角すいを押し込み、へこみの対角線の長さから硬さを求めます。", facts: () => [] },
  hot: { text: "各棒の片端を熱する熱いブロック。", facts: () => [] },
  fronts: { text: "熱が各棒に沿ってどこまで届いたか。およそ 2√(αt)。", facts: s => { const t = M.HEAT_T * M.smooth(0.02, 0.85, M.U(s, 'conduct')); return M.COND.map(([n, , a]) => [n, `${r0(Math.min(M.front(a, t) * 1000, 200))} mm`]); } },
  ...Object.fromEntries(M.COND.map(([n, k, a, rho], i) => [`bar_${i}`, { text: `${n} の棒、長さ 200 mm。`, facts: () => [['k', `${k} W/m K`], ['α', `${f(a * 1e6, 2)} mm²/s`]] }])),
  bubbles: { text: "各材料の族を、密度と弾性率の範囲を表すバブルとして示したもの。", facts: () => [] },
  beats: { text: "ガイドラインより上のバブル。重さのわりに剛性が高いです。", facts: s => { const c = M.guideAt(M.U(s, 'ashby')); return [["勝る値 E/ρ = " + f(c, 0), M.ASHBY.filter(r => M.specific(r) > c).map(r => r[0]).join(', ')]]; } },
  guide: { text: "ガイドライン E/ρ = c。対数軸で傾き 1。", facts: s => [['c', f(M.guideAt(M.U(s, 'ashby')), 0)]] },
  supports: { text: "各管の両端の支え。", facts: () => [['span', `${M.TUBE.L * 1000} mm`]] },
  tload: { text: "各パイプの中央にかかる同じ荷重。どれも同じだけ曲がります（拡大して描いてある）。", facts: () => [] },
  ...Object.fromEntries(M.TUBES.map(T => [`tube_${T.n}`, { text: `${T.n} のパイプ。直径 ${M.TUBE.D} mm。`, facts: () => [['E', `${T.E} GPa`], ['wall', `${f(T.t, 2)} mm`], ['mass', `${f(T.m * 1000, 0)} g`]] }])),
  massbars: { text: "各管の質量。", facts: () => M.TUBES.map(T => [T.n, `${f(T.m * 1000, 0)} g`]) },
  perkg: { text: "1 キログラムあたりの内包エネルギーと価格（大まかな典型的な値）。", facts: () => M.TUBES.map(T => [T.n, `${T.ee} MJ/kg、$${f(T.cost, 1)}/kg`]) },
  pertube: { text: "パイプ 1 本あたり。1 キログラムあたりの値に、パイプの質量をかけたもの。", facts: () => M.TUBES.map(T => [T.n, `${f(T.energy, 1)} MJ、$${f(T.price, 2)}`]) },
};
