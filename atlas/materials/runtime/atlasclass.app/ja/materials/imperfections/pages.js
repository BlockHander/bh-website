// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, and in TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const V = M.VAC, F1 = M.FICK1, CB = M.CARB;
const TK = V.tC + M.K0, D950 = M.CARB_D;

export const PAGES = [
  {
    kicker: "第2章", title: "欠陥と拡散", sub: "完全な結晶はなく、原子は動く",
    body: `
      <p class="lede">第1章の完全な結晶は、実在しません。実際の結晶には、必ず、欠けた原子、余分な原子、異種の原子、ずれた面があり、そうした欠陥が、結晶の振る舞いの多くを決めています。</p>
      <p>図は、そのうちの2つがはたらく様子を示します。左では、格子点が1つ空いています。<b>空孔</b>です。隣の原子（赤）が何度もそこへ跳び込み、空孔は反対側へさまよっていきます。右では、小さな原子（青）が大きな原子のあいだのすき間にあり、すき間から次のすき間へ跳びます。</p>
      <p>どちらも<b>拡散</b>、つまり固体の中を原子が動くことです。鋼の表面焼入れ、シリコンへのドーパントの入り方、熱い金属がゆっくり変化する理由は、これです。</p>
      <p>この章は、点、線、境界の不完全性を整理し、そのあと拡散を測ります。フィックの法則と、温度とともに拡散が急激に速くなるようすです。</p>
    `,
    cam: { target: [ST.vac, 0.2, 0], az: 0, el: 10, dist: 46 }, lit: 'jumper', look: {}, scene: 'vac',
    fig: "動く空孔と格子間原子",
  },
  {
    kicker: '2.1', title: "空孔", sub: "いくつの格子点が空いているか",
    body: `
      <p class="lede"><b>空孔</b>は、原子のない格子点です。空孔は製造のミスではありません。絶対零度より高い温度の結晶は、必ずいくらかもっています。空孔が加える乱れが、自由エネルギーを下げるからです。平衡での数は、温度とともに急激に増えます。</p>
      <div class="eq">${tex(String.raw`N_v = N\exp\!\left(-\frac{Q_v}{kT}\right)`)}</div>
      <p><i>N</i> は原子の格子点の数、<i>Q<sub>v</sub></i> は空孔1個をつくるエネルギー、<i>k</i> = ${(M.KB * 1e5).toFixed(2)} × 10<sup>−5</sup> eV/(atom·K) はボルツマン定数、<i>T</i> はケルビンです。</p>
      <p><b>例：${V.tC} °C の銅。</b><i>Q<sub>v</sub></i> = ${V.Qv} eV/atom。この温度で ρ = ${V.rho} g/cm<sup>3</sup>、<i>A</i> = ${V.A} g/mol。1立方メートルあたりの格子点の数は、</p>
      <div class="eq">${tex(String.raw`N = \frac{N_A\rho}{A} = \frac{(6.022\times10^{23})(${V.rho}\times10^{6}\ \text{g/m}^3)}{${V.A}\ \text{g/mol}} = ${sciT(M.VAC_N, 3)}\ \text{m}^{-3}`)}</div>
      <div class="eq">${tex(String.raw`N_v = (${sciT(M.VAC_N, 3)})\exp\!\left[-\frac{${V.Qv}}{(${(M.KB * 1e5).toFixed(2)}\times10^{-5})(${TK})}\right] = ${sciT(M.VAC_NV)}\ \text{m}^{-3}`)}</div>
      <p>格子点のおよそ ${sci(M.VAC_FR)} が空いていて、約${Math.round(1 / M.VAC_FR / 100) * 100}個に1個にあたります。室温での平衡の割合は ${sci(M.VAC_RT, 1)} に近い値です。原子が格子点のあいだのすき間に押し込まれることもあり、これが<b>自己格子間原子</b>ですが、格子を大きくゆがめるので、金属でははるかにまれです。</p>
    `,
    cam: { target: [ST.vacT, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'cu1000', look: {}, scene: 'vacT',
    fig: "温度に対する空孔",
  },
  {
    kicker: '2.2', title: "固体中の不純物", sub: "固溶体と、組成の数え方",
    body: `
      <p class="lede">純金属が使われることはまれで、ほとんどは、ほかの元素をわざと溶かし込んだ<b>合金</b>です。加えた原子が、新しい構造をつくらずに母体の結晶に収まるとき、それは<b>固溶体</b>になります。</p>
      <p><b>置換型</b>固溶体では、溶質原子（赤、左）が母体の原子の位置に入れ替わります。<b>ヒューム＝ロザリーの規則</b>は、それが広い範囲でうまくいく条件を示します。原子半径の差が約 ±${M.HR.size}% 以内、同じ結晶構造、似た電気陰性度、似た原子価です。</p>
      <table class="data">
        <tr><th>母体、溶質</th><th>半径の差</th><th>構造</th><th>電気陰性度</th><th>結果</th></tr>
        ${M.PAIRS.map(([a, b, r1, r2, st, en, v]) => `<tr><td>${a}, ${b}</td><td>${f(M.sizeDiff(r1, r2), 0)}%</td><td>${st}</td><td>${en}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p><b>侵入型</b>固溶体では、小さな原子（赤、右）が母体の原子のあいだのすき間に入ります。鉄の中の炭素が代表例です。格子をひずませるので、溶けるのはわずかですが、そのわずかな量が鋼をつくります。</p>
      <p>組成は、<b>重量パーセント</b>か<b>原子パーセント</b>で表します。重量パーセントから原子パーセントに変換するには、</p>
      <div class="eq">${tex(String.raw`C_1' = \frac{C_1A_2}{C_1A_2 + C_2A_1}\times100`)}</div>
      <p>アルミニウム中の銅 ${M.ALCU.C} wt% の場合：${tex.inline(String.raw`C'_\text{Cu} = \frac{(${M.ALCU.C})(${M.ALCU.A_al})}{(${M.ALCU.C})(${M.ALCU.A_al}) + (${100 - M.ALCU.C})(${M.ALCU.A_cu})}\times100 = ${f(M.ALCU_AT)}`)} at% Cu。銅原子のほうが重いので、重量から思うより原子の数は少なくなります。</p>
    `,
    cam: { target: [ST.solutes, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'subst', look: {}, scene: 'solutes',
    fig: "置換型と侵入型の固溶体",
  },
  {
    kicker: '2.3', title: "転位", sub: "線欠陥と、金属が曲がるしくみ",
    body: `
      <p class="lede"><b>転位</b>は線欠陥で、そのまわりで格子がずれている原子の列です。<b>刃状転位</b>では、余分な半面の原子面（赤）が結晶の中にくさび状に入り込み、転位線で終わります。転位線は ⊥ で表されます。</p>
      <p>結晶の上側を一方向に、下側を逆方向に押します（青）。転位は、上半分全体が一度にすべる必要がありません。かわりに、余分な半面のすぐ隣の結合が、1列ずつ相手を替え、転位は<b>すべり面</b>に沿って進みます。転位が結晶から出ると、上側は原子間隔1つ分だけ動いています。</p>
      <p>その間隔が<b>バーガースベクトル</b> <b><i>b</i></b> で、格子のひずみの大きさと向きです。刃状転位では <b><i>b</i></b> は線に垂直で、<b>らせん転位</b>では平行になり、面は線のまわりをスロープのようならせん状に巻きます。実際の転位の多くは<b>混合</b>です。FCC の銅では、<b><i>b</i></b> は面対角線の半分で、<i>a</i>√2/2 = ${f(M.BURGERS, 4)} nm です。</p>
      <p>1列ずつ動かすには、面全体をすべらせるのに必要な力のごく一部ですむので、実際の金属は、完全な結晶に必要な応力の数百分の1から数千分の1で降伏します。塑性変形とは、転位の運動<i>そのもの</i>です（第4章）。</p>
    `,
    cam: { target: [ST.edge, 0, 0], az: 0, el: 2, dist: 30 }, lit: 'halfplane', look: {}, scene: 'edge',
    fig: "すべる刃状転位",
  },
  {
    kicker: '2.4', title: "結晶粒界と結晶粒の大きさ", sub: "界面の欠陥と、その見え方",
    body: `
      <p class="lede">面の不完全性にはいくつかの種類があります。片側に隣の原子がない自由<b>表面</b>、向きの違う2つの結晶粒が出会う<b>結晶粒界</b>、そして片側の格子がもう一方の鏡像になる<b>双晶境界</b>です。</p>
      <p>結晶粒界の原子は結合がゆるいため、境界にはエネルギーがあり、内側の結晶粒よりも反応しやすくなります。金属を磨いて酸でエッチングすると、境界が最初に侵されます。顕微鏡では暗い線として見え（図）、囲まれた各形が1つの結晶粒です。</p>
      <p>結晶粒の大きさは <b>ASTM 粒度番号</b> <i>G</i> で表します。100 倍の拡大で、画像1平方インチあたり <i>n</i> 個の結晶粒があるとき、</p>
      <div class="eq">${tex(String.raw`n = 2^{G-1}`)}</div>
      <p><i>G</i> が大きいほど、結晶粒は多く、小さくなります。<i>G</i> = ${M.ASTM.G} のとき、100× で <i>n</i> = ${M.ASTM_N} grains/in<sup>2</sup> です。別の倍率 <i>M</i> では、(100/<i>M</i>)<sup>2</sup> をかけて換算します。${M.ASTM.mag}× では ${f(M.ASTM_NM, 1)} grains/in<sup>2</sup> です。</p>
    `,
    cam: { target: [ST.bounds + 0.6, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'onegrain', look: {}, scene: 'bounds',
    fig: "顕微鏡写真の結晶粒界",
  },
  {
    kicker: '2.5', title: "拡散の機構", sub: "原子が1つの格子点から次の格子点へ行くしくみ",
    body: `
      <p class="lede">原子は、自分の格子点のまわりで、1秒に何十億回も振動しています。ときどき、結合を切って跳べるだけのエネルギーを得ます。金属の拡散の大半は、2つの機構で起こります。</p>
      <p><b>空孔拡散</b>（左）：原子が、隣の空孔と場所を入れ替えます。原子と空孔は反対向きに流れます。母体の原子の動き（<b>自己拡散</b>）や、置換型の溶質の動きがこれで、その速さは空孔の数に依存し、空孔の数は温度とともに増えます（2.1）。</p>
      <p><b>侵入型拡散</b>（右）：炭素、水素、窒素のような小さな原子（青）が、1つの侵入型のすき間から次のすき間へ跳びます。跳び込める空きのすき間が常にあり、小さな原子は通り抜けやすいので、侵入型拡散はふつう空孔拡散よりずっと速くなります。</p>
      <p>どちらも<b>活性化エネルギー</b>、つまり途中で隣の原子のあいだを押し分けて通るためのエネルギーを必要とします。この1つの事実が、拡散が温度にこれほど急激に依存する理由です（2.8）。</p>
    `,
    cam: { target: [ST.vac, 0.2, 0], az: 12, el: 18, dist: 42 }, lit: 'interstitial', look: {}, scene: 'vac',
    fig: "空孔拡散と侵入型拡散",
  },
  {
    kicker: '2.6', title: "定常状態の拡散", sub: "フィックの第1法則",
    body: `
      <p class="lede">原子はあらゆる方向に跳びますが、片側に原子が多いところでは、その側から離れるほうへ跳ぶ原子のほうが、向かうほうへ跳ぶ原子より多くなります。正味の流れは、濃度勾配を下る向きです。</p>
      <p><b>拡散流束</b> <i>J</i> は、単位面積を単位時間に通過する質量（または原子の数）です。濃度分布が時間とともに変わらない<b>定常状態</b>では、<b>フィックの第1法則</b>が成り立ちます。</p>
      <div class="eq">${tex(String.raw`J = -D\frac{dC}{dx}`)}</div>
      <p><i>D</i> は<b>拡散係数</b>（m<sup>2</sup>/s）です。マイナス符号は、原子が濃度の低いほうへ流れることを表します。</p>
      <p><b>例。</b>炭素が 700 °C で鋼板の中を拡散します。そこで <i>D</i> = ${sci(F1.D, 1)} m<sup>2</sup>/s です。炭素の多い表面から ${F1.x[0] * 1e3} mm と ${F1.x[1] * 1e3} mm の深さで、濃度は ${F1.C[0]} と ${F1.C[1]} kg/m<sup>3</sup> です。</p>
      <div class="eq">${tex(String.raw`J = -(${sciT(F1.D, 1)})\,\frac{${F1.C[1]} - ${F1.C[0]}}{(${F1.x[1] * 1e3} - ${F1.x[0] * 1e3})\times10^{-3}} = ${sciT(M.J1)}\ \frac{\text{kg}}{\text{m}^2\cdot\text{s}}`)}</div>
      <p>水素の精製はこの原理で行われます。水素だけが薄いパラジウム板をすばやく拡散するので、反対側の気体は純粋になります。</p>
    `,
    cam: { target: [ST.fick1, -1, 0], az: 0, el: 6, dist: 34 }, lit: 'carbon', look: {}, scene: 'fick1',
    fig: "板の中の定常状態の拡散",
  },
  {
    kicker: '2.7', title: "非定常状態の拡散", sub: "フィックの第2法則と、表面硬化",
    body: `
      <p class="lede">実際の拡散の大半は定常ではなく、濃度分布が時間とともに変わります。そのときは<b>フィックの第2法則</b>が支配します。</p>
      <div class="eq">${tex(String.raw`\frac{\partial C}{\partial t} = D\,\frac{\partial^2 C}{\partial x^2}`)}</div>
      <p>初期濃度 <i>C</i><sub>0</sub> の厚い固体で、表面を <i>C<sub>s</sub></i> に保つとき、解には<b>誤差関数</b> erf が現れます。</p>
      <div class="eq">${tex(String.raw`\frac{C_x - C_0}{C_s - C_0} = 1 - \operatorname{erf}\!\left(\frac{x}{2\sqrt{Dt}}\right)`)}</div>
      <p><b>浸炭</b>は、炭素の多い気体に鋼を浸して、表面を硬くします。<b>例。</b>${CB.C0} wt% C の鋼を ${CB.tC} °C で、表面を ${CB.Cs} wt% C に保ちます。${CB.x * 1e3} mm の深さで ${CB.Cx} wt% C になるまでどれだけかかるでしょうか。${CB.tC} °C の FCC 鉄中の炭素では <i>D</i> = ${sci(D950, 3)} m<sup>2</sup>/s です（2.8 より）。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{${CB.Cx} - ${CB.C0}}{${CB.Cs} - ${CB.C0}} &= ${f(M.CARB_RATIO, 4)} = 1 - \operatorname{erf}(z)\\ \operatorname{erf}(z) &= ${f(1 - M.CARB_RATIO, 4)} \;\Rightarrow\; z = ${f(M.CARB_Z, 3)}\\ t &= \frac{x^2}{4Dz^2} = \frac{(${sciT(CB.x, 1)})^2}{4(${sciT(D950, 3)})(${f(M.CARB_Z, 3)})^2} = ${sciT(M.CARB_T, 3)}\ \text{s} \approx ${f(M.CARB_T / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>図は時計を進めます。赤い濃度分布が内部へ沈み込み、${f(M.CARB_T / 3600, 1)} h で ${CB.x * 1e3} mm（青）の深さで ${CB.Cx} wt% を超えます。深さは √(<i>Dt</i>) に比例して増えます。深さが2倍になるには、4倍の時間がかかります。</p>
    `,
    cam: { target: [ST.fick2, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'carb', look: {}, scene: 'fick2',
    fig: "鋼の中へ拡散する炭素",
  },
  {
    kicker: '2.8', title: "温度と拡散係数", sub: "D = D₀ exp(−Q_d/RT)",
    body: `
      <p class="lede">どのジャンプにも活性化エネルギーが必要なので、拡散係数は温度とともに指数関数的に増えます。</p>
      <div class="eq">${tex(String.raw`D = D_0\exp\!\left(-\frac{Q_d}{RT}\right),\qquad \log D = \log D_0 - \frac{Q_d}{2.3R}\left(\frac1T\right)`)}</div>
      <p>log <i>D</i> を 1/<i>T</i> に対してプロットすると、各組は直線になり、その傾きは −<i>Q<sub>d</sub></i>/2.3<i>R</i> です。傾きが急なほど、活性化エネルギーが大きくなります。</p>
      <table class="data">
        <tr><th>拡散する原子</th><th>母体</th><th><i>D</i><sub>0</sub> (m<sup>2</sup>/s)</th><th><i>Q<sub>d</sub></i> (kJ/mol)</th><th>900 °C での <i>D</i></th></tr>
        ${M.DIFF.map(d => `<tr><td>${d[0]}</td><td>${d[1]}</td><td>${sci(d[2], 2)}</td><td>${f(d[3] / 1000, 1)}</td><td>${sci(M.Dof(d, 900 + M.K0), 2)}</td></tr>`).join('')}
      </table>
      <p>侵入型の炭素は、鉄が自分の格子の中を拡散するよりも、何桁も速く拡散します。そして炭素は FCC 鉄よりも BCC 鉄の中のほうが速く動きます。BCC の格子のほうが密に詰まっていないからです。（900 °C では鉄は FCC で、その温度での BCC の行は、直線を外挿したものです。）</p>
      <p><b>例。</b>${CB.tC} °C の FCC 鉄中の炭素：</p>
      <div class="eq">${tex(String.raw`D = (2.3\times10^{-5})\exp\!\left[-\frac{148{,}000}{(8.314)(${CB.tC + M.K0})}\right] = ${sciT(D950, 3)}\ \text{m}^2/\text{s}`)}</div>
    `,
    cam: { target: [ST.arr, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'd1', look: {}, scene: 'arr',
    fig: "拡散のアレニウスプロット",
  },
];

export const PLATES = {
  vacancy: { text: "同じ原子が並ぶ格子で、1つの格子点が空いている。隣の原子が跳び込むたびに、空いた格子点が動く。", facts: () => [["空孔の割合、1000 °C の Cu", sci(M.VAC_FR)]] },
  jumper: { text: "いま跳んでいる原子：結合を切り、2つの隣のあいだを押し分けて通り、空孔に着地する。", facts: () => [['mechanism', "空孔拡散"]] },
  interstitial: { text: "大きな原子の格子のすき間にいる小さな原子が、すき間から次のすき間へ跳ぶ。空孔は不要。", facts: () => [['mechanism', "侵入型拡散"], ['examples', "金属中の C、H、N"]] },
  vcurve: { text: "銅（Q_v = 0.9 eV）の平衡の空孔の割合 exp(−Q_v/kT)、対数目盛。", facts: s => { const tc = M.vacTC(M.U(s, 'vacT')); return [['T', `${tc.toFixed(0)} °C`], ['N_v/N', sci(M.vacFrac(V.Qv, tc + M.K0))]]; } },
  cu1000: { text: "計算例：1000 °C の銅。", facts: () => [['N', `${sci(M.VAC_N, 3)} m⁻³`], ['N_v', `${sci(M.VAC_NV)} m⁻³`]] },
  subst: { text: "銅中のニッケル：大きさが近く、どちらも FCC で、電気陰性度と原子価も近い。どんな割合でも混ざる。", facts: () => [["半径の差", `${f(M.sizeDiff(0.1278, 0.1246), 1)}%`]] },
  inter: { text: "BCC 鉄中の炭素：炭素原子がすき間にいる。すき間は炭素原子より小さいので、溶けるのはごくわずか。", facts: () => [["最大溶解度", "0.022 wt% C"]] },
  crystal: { text: "転位線の方向から端を見た結晶：各点が原子の柱。", facts: () => [] },
  halfplane: { text: "余分な半面の原子面。その終わるところが転位線で、そのまわりの格子は上で圧縮され、下で引き伸ばされる。", facts: () => [["バーガースベクトル", "線に垂直（刃状）"], ["b、銅", `${f(M.BURGERS, 4)} nm`]] },
  shear: { text: "結晶にはたらくせん断応力。転位を、1列ずつ結合を切りかえながら、すべり面に沿って進ませる。", facts: () => [] },
  micro: { text: "顕微鏡で見たエッチングした金属の表面。境界のほうが速くエッチングされるので、暗い線として見える。", facts: () => [["ASTM G", "100× で 1 in² あたり n = 2^(G−1)"]] },
  onegrain: { text: "1つの結晶粒：単結晶で、四方を別の向きの結晶粒に囲まれている。", facts: () => [] },
  plate: { text: "片側に炭素の多い気体、反対側に炭素の少ない気体を置いた鋼板。濃度分布が変わらなくなるまで保つ。", facts: () => [['T', "700 °C"], ['D', `${sci(F1.D, 1)} m²/s`]] },
  carbon: { text: "板の中の炭素原子。左に多い。それぞれはでたらめに動くが、正味の流れは右向き。", facts: () => [] },
  profile: { text: "定常状態では、濃度は板を横切って直線的に下がる。2つの点が測定点。", facts: () => [['dC/dx', `${f((F1.C[1] - F1.C[0]) / ((F1.x[1] - F1.x[0]) * 1e3), 2)} kg/m³ / mm`]] },
  flux: { text: "流束：定常状態では、どの深さでも同じ。", facts: () => [['J', `${sci(M.J1)} kg/(m²·s)`]] },
  carb: { text: "1.20 wt% C に保った表面から鋼に入っていく炭素。濃度分布は誤差関数で、√(Dt) に比例して広がる。", facts: s => { const t = M.carbT(M.U(s, 'fick2')); return [['t', `${(t / 3600).toFixed(1)} h`], ["0.5 mm での C", `${f(M.conc(CB.x, t))} wt%`]]; } },
  target: { text: "目標：0.5 mm の深さで 0.80 wt% C。青い曲線は、それに達した瞬間の濃度分布。", facts: () => [['t', `${f(M.CARB_T / 3600, 1)} h`], ["950 °C での D", `${sci(D950, 3)} m²/s`]] },
  ...Object.fromEntries(M.DIFF.map((d, k) => [`d${k}`, { text: `${d[1]} 中を拡散する ${d[0]}：${d[4] ? 'interstitial' : "空孔による"}。`, facts: () => [['D₀', `${sci(d[2], 2)} m²/s`], ['Q_d', `${f(d[3] / 1000, 1)} kJ/mol`], ["900 °C での D", `${sci(M.Dof(d, 900 + M.K0), 2)} m²/s`]] }])),
};
