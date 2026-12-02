// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => +x.toPrecision(3);
// 1.34 × 10<sup>−5</sup>
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const AB = M.AB, [AE, BE] = M.AB_EQ, [S1, S2] = M.DIR.starts;
const HX = M.HI.exps, HT = M.HI_TABLE, NS = M.NO_STEPS;
const H2 = "H<sub>2</sub>", I2 = "I<sub>2</sub>", N2O4 = "N<sub>2</sub>O<sub>4</sub>", NO2 = "NO<sub>2</sub>", AG = "Ag<sup>+</sup>", CL = "Cl<sup>−</sup>";
const ice = M.ICE, [eh, , ec] = M.HI_EQ[0];

export const PAGES = [
  {
    kicker: "第7章", title: "つり合いの位置", sub: "正反応と逆反応がつり合う",
    body: `
      <p class="lede">多くの反応は完全には進みません。反応は両方向に同時に進み、2つの向きの速さが釣り合ったところで落ち着きます。これが<b>化学平衡</b>です。</p>
      <p>容器には、最初 A（青）である分子が ${AB.N} 個入っています。A は B（赤）に変わり、B は A に戻ります：A ⇌ B。最初は正反応しか起こりません。B が増えるにつれて逆反応が速くなり、やがて A が B になる頻度と B が A になる頻度がちょうど等しくなります。</p>
      <p>それ以降、個数はほとんど変わらず、A は約 ${AB.N * AE} 個、B は約 ${AB.N * BE} 個のままですが、個々の分子は入れ替わり続けています。外から見ると何も変わりませんが、反応が止まったわけではありません。</p>
      <p>この章では、平衡を説明し、<i>Q</i> と <i>K</i> で測り、平衡時の量を計算し、平衡が変化にどう応じるかを予測し、さらに同じ考え方を水に溶ける塩に応用します。</p>
`,
    cam: { target: [ST.box + 0.9, -0.3, 0], az: 12, el: 9, dist: 39 }, lit: 'molB', look: {}, scene: 'box',
    fig: "密閉容器内の A ⇌ B",
  },
  {
    kicker: '7.1', title: "平衡は動的である", sub: "速さが等しく、量は一定",
    body: `
      <p class="lede">可逆変化は、正反応と逆反応の速さが等しくなると<b>平衡</b>に達します。そのとき量は一定になりますが、両方の変化は続いています。</p>
      <p>密閉した容器の中の水は蒸発と凝縮をくり返し、飽和溶液中の塩は溶解と沈殿をくり返し、液体の上の気体は溶解と放出をくり返します。いずれも、何も出入りしない閉鎖系でのみ定常状態に達します。</p>
      <p>図では、A ⇌ B が速さ <i>k</i><sub>f</sub>[A] で正方向に、速さ <i>k</i><sub>r</sub>[B] で逆方向に進み、</p>
      <table class="data">
        <tr><th><i>k</i><sub>f</sub></th><td>${AB.kf.toFixed(2)} s<sup>−1</sup></td><th><i>k</i><sub>r</sub></th><td>${AB.kr.toFixed(2)} s<sup>−1</sup></td></tr>
      </table>
      <p><i>t</i> = 0 では [A] = ${AB.total.toFixed(2)} M、[B] = 0 で、正反応の速さは ${f(M.rateF(AB.total), 3)} M/s、逆反応は 0 です。A が減ると正反応は遅くなり、B が増えると逆反応は速くなります。2つは ${f(M.RATE_EQ, 3)} M/s で一致し、そのとき [A] = ${f(AE)} M、[B] = ${f(BE)} M です。</p>
      <p>等しいのは<i>速さ</i>であり、<i>濃度</i>ではありません。ここでは B は A の3倍あります。平衡では反応物も生成物もすべて存在し、色・圧力・固体の質量などの観測できる性質はもう変化しません。</p>
`,
    cam: { target: [ST.box + 1.2, -0.6, 0], az: -6, el: 3, dist: 38 }, lit: 'rates', look: {}, scene: 'box',
    fig: "速さが一致し、濃度が一定になる",
  },
  {
    kicker: '7.2', title: "反応が進む向き", sub: "速い向きが優勢になり、速さが等しくなるまで続く",
    body: `
      <p class="lede">正反応の速さが逆反応より大きければ、全体として反応物が生成物に変わります。逆反応のほうが大きければ、生成物が反応物に変わります。等しければ正味の変化はなく、系は平衡にあります。</p>
      <p>図では同じ反応を、反対側から2回進めています：</p>
      <table class="data">
        <tr><th></th><th>[A]<sub>0</sub> (M)</th><th>[B]<sub>0</sub> (M)</th><th>正反応の速さ</th><th>逆反応の速さ</th><th>正味の変化</th></tr>
        <tr><td>実験 1</td><td>${S1[0]}</td><td>${S1[1]}</td><td>${f(M.rateF(S1[0]), 3)}</td><td>${f(M.rateR(S1[1]), 3)}</td><td>A → B</td></tr>
        <tr><td>実験 2</td><td>${S2[0]}</td><td>${S2[1]}</td><td>${f(M.rateF(S2[0]), 3)}</td><td>${f(M.rateR(S2[1]), 3)}</td><td>B → A</td></tr>
      </table>
      <p>速さの単位は M/s です。実験 1 では B が生じ、実験 2 では A が生じ、どちらも最後は [A] = ${f(AE)} M、[B] = ${f(BE)} M になります。同じ原子が同じ体積に同じ温度で存在すれば、どちらの向きからでも同じ平衡に達します。</p>
      <p>濃度－時間グラフでは、すべての曲線が水平になったところが平衡です。曲線が交わる必要はありません。交点は、2つの濃度がたまたま等しくなった瞬間を示すだけです。</p>
`,
    cam: { target: [ST.dir + 2.5, 2.3, 0], az: -6, el: 3, dist: 22 }, lit: 'run2', look: {}, scene: 'dir',
    fig: "2通りの出発、1つの平衡",
  },
  {
    kicker: '7.3', title: "反応商と K", sub: "混合物の現在地と、向かう先",
    body: `
      <p class="lede">反応 <i>a</i>A + <i>b</i>B ⇌ <i>c</i>C + <i>d</i>D について、<b>反応商</b>は、生成物を反応物で割ったもので、それぞれ係数を指数としてかける。</p>
      <div class="eq">${tex(String.raw`Q_c = \frac{[\mathrm{C}]^c[\mathrm{D}]^d}{[\mathrm{A}]^a[\mathrm{B}]^b}`)}</div>
      <p><i>Q</i> はいつでも求められる。平衡では一定の値になり、これが<b>平衡定数</b> <i>K</i> で、反応と温度だけで決まる。気体では、分圧を用いて <i>Q</i><sub>p</sub> と <i>K</i><sub>p</sub> が得られる。</p>
      <p><b>純粋な固体と純粋な液体は式に含めない</b>。溶媒としての水も同様で、これらの濃度は変化しないからである。CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g) では、<i>K</i><sub>c</sub> = [CO<sub>2</sub>]、<i>K</i><sub>p</sub> = <i>P</i><sub>CO<sub>2</sub></sub> となる。</p>
      <p><i>Q</i> と <i>K</i> を比べると、混合物がどちらへ進むかわかる。</p>
      <table class="data">
        <tr><td><i>Q</i> &lt; <i>K</i></td><td>生成物が少なすぎる：正反応が進む</td></tr>
        <tr><td><i>Q</i> &gt; <i>K</i></td><td>生成物が多すぎる：逆反応が進む</td></tr>
        <tr><td><i>Q</i> = <i>K</i></td><td>平衡：正味の変化なし</td></tr>
      </table>
      <p>図（対数目盛）では、実験1は <i>Q</i> = ${S1[1]}/${S1[0]} = ${f(M.Qab(S1), 3)} から始まって上昇し、実験2は ${f(M.Qab(S2), 0)} から始まって下降する。どちらも <i>K</i> = [B]/[A] = ${M.K_AB} で止まる。<i>K</i> の値は単位をつけずに書く。</p>`,
    cam: { target: [ST.dir + 2.5, -3.4, 0], az: -6, el: 3, dist: 22 }, lit: 'kline', look: {}, scene: 'q',
    fig: "Q は K に近づく",
  },
  {
    kicker: '7.4', title: "K を求める", sub: "平衡時に測定した量から",
    body: `
      <p class="lede">系が平衡に達したら、すべての濃度（または分圧）を測って式に代入すると、その結果が <i>K</i> です。</p>
      <p>430 °C での H<sub>2</sub>(g) + I<sub>2</sub>(g) ⇌ 2HI(g)。出発点の異なる3つの実験（M）：</p>
      <table class="data">
        <tr><th></th><th>開始時 [${H2}]、[${I2}]、[HI]</th><th>平衡時 [${H2}]、[${I2}]、[HI]</th><th><i>K</i><sub>c</sub></th></tr>
        ${HX.map((e, k) => `<tr><td>${k + 1}</td><td>${e.map(v => v.toFixed(3)).join(', ')}</td><td>${HT[k].join(', ')}</td><td>${f(M.kFrom(HT[k]), 1)}</td></tr>`).join('')}
      </table>
      <p>実験 1 では：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_c &= \frac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]} \\ &= \frac{(${HT[0][2]})^2}{(${HT[0][0]})(${HT[0][1]})} = ${f(M.kFrom(HT[0]), 1)}\end{aligned}`)}</div>
      <p>どの実験でも、データの精度の範囲で同じ <i>K</i> が得られます。最初の量が違っても、HI だけから始めても同じです。図の棒グラフは、これらの値に落ち着きます。</p>
      <p><b>圧力から求める場合。</b>平衡にある ${N2O4} と ${NO2} の入ったフラスコで <i>P</i><sub>NO<sub>2</sub></sub> = ${M.KP_EX.pNO2} atm、<i>P</i><sub>N<sub>2</sub>O<sub>4</sub></sub> = ${M.KP_EX.pN2O4} atm なら、<i>K</i><sub>p</sub> = ${M.KP_EX.pNO2}²/${M.KP_EX.pN2O4} = ${f(M.KP_EX.Kp)} です。</p>
`,
    cam: { target: [ST.hi + 2.7, 2.1, 0], az: -14, el: 10, dist: 21 }, lit: 'exp3', look: {}, scene: 'hi',
    fig: "3通りの出発、1つの K",
  },
  {
    kicker: '7.5', title: "K の大きさ", sub: "どちらの側に偏るか",
    body: `
      <p class="lede"><i>K</i> が大きいと平衡では生成物が有利で、<i>K</i> が小さいと反応物が有利です。</p>
      <p>A ⇌ B では、<i>K</i> = [B]/[A] は平衡での分子数の比です。各ボックスには ${M.MAG.N} が入っています：</p>
      <table class="data">
        <tr><th><i>K</i></th>${M.MAG.Ks.map((K, k) => `<td>${['9', '1', '1/9'][k]}</td>`).join('')}</tr>
        <tr><th>B : A</th>${M.MAG.Ks.map(K => `<td>${M.magB(K)} : ${M.MAG.N - M.magB(K)}</td>`).join('')}</tr>
      </table>
      <p>分子は A と B を1つずつ入れ替え続けるので、この比は保たれます。実際の <i>K</i> の値はもっと広い範囲に及びます：</p>
      <table class="data">
        <tr><th>反応、25 °C</th><th><i>K</i></th></tr>
        ${M.BIG.map(r => `<tr><td>${r.eq}</td><td>≈ 10<sup>${r.log10K < 0 ? '−' : ''}${Math.abs(Math.round(r.log10K))}</sup></td></tr>`).join('')}
        <tr><td>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq)</td><td>${sci(M.KSP.AgCl)}</td></tr>
      </table>
      <p><i>K</i> ≫ 1 のとき、反応はほぼ完全に進みます。<i>K</i> ≪ 1 のときは、生成物はほとんどできません。</p>
      <p><i>K</i> は速さについては何も教えてくれません。水素と酸素は混ぜたまま何年も置けますが、<i>K</i> が示すのは、行き着く先だけです。</p>
`,
    cam: { target: [ST.mag, 0.1, 0], az: 8, el: 13, dist: 36 }, lit: 'bigK', look: {}, scene: 'mag',
    fig: "K = 9、1、1/9",
  },
  {
    kicker: '7.6', title: "平衡の組み合わせ", sub: "逆にする、掛ける、足す",
    body: `
      <p class="lede">反応を逆にしたり、何倍かにしたり、足し合わせたりすると、平衡定数は3つの規則で変わります：</p>
      <table class="data">
        <tr><th>式の変更</th><th>新しい <i>K</i></th></tr>
        <tr><td>逆向きにする</td><td>1/<i>K</i></td></tr>
        <tr><td>すべての係数を <i>n</i> 倍する</td><td><i>K</i><sup><i>n</i></sup></td></tr>
        <tr><td>2つの式を足す</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub></td></tr>
      </table>
      <p>どれも式から導かれます。逆にすると分数が上下逆になります。係数を2倍にすると各項が2乗されます。足し合わせると2つの分数がまとまり、共通の化学種は打ち消されます。</p>
      <p><b>例。</b>(1) A ⇌ B、<i>K</i><sub>1</sub> = ${sci(M.PROPS.K1)}；(2) B ⇌ C、<i>K</i><sub>2</sub> = ${sci(M.PROPS.K2)}。</p>
      <table class="data">
        <tr><td>A ⇌ C</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub> = ${f(M.K_SUM)}</td></tr>
        <tr><td>B ⇌ A</td><td>1/<i>K</i><sub>1</sub> = ${sci(M.K_REV)}</td></tr>
        <tr><td>2A ⇌ 2B</td><td><i>K</i><sub>1</sub><sup>2</sup> = ${sci(M.K_POW)}</td></tr>
      </table>
      <p>図の対数目盛では、反応を足すと矢印がつながり、逆にすると矢印が反転し、2倍にすると同じ矢印がもう1本重なります。</p>
`,
    cam: { target: [ST.props + 1.1, 0.1, 0], az: -6, el: 3, dist: 22 }, lit: 'overall', look: {}, scene: 'props',
    fig: "対数目盛での K",
  },
  {
    kicker: '7.7', title: "平衡濃度", sub: "ICE 表",
    body: `      <p class="lede"><i>K</i> と初期量が分かっていれば、<b>ICE 表</b>（初期・変化・平衡）で平衡時の量を求められます。</p>
      <p>7.4 の実験 1 は、${H2} と ${I2} をそれぞれ ${HX[0][0].toFixed(3)} M ずつ入れて始めます。${H2} が <i>x</i> M 反応するとして、係数から変化量が決まります：</p>
      <table class="data">
        <tr><th></th><th>${H2}</th><th>${I2}</th><th>2HI</th></tr>
        <tr><td>I</td><td>${HX[0][0].toFixed(3)}</td><td>${HX[0][1].toFixed(3)}</td><td>0</td></tr>
        <tr><td>C</td><td>−<i>x</i></td><td>−<i>x</i></td><td>+2<i>x</i></td></tr>
        <tr><td>E</td><td>${HX[0][0].toFixed(3)} − <i>x</i></td><td>${HX[0][1].toFixed(3)} − <i>x</i></td><td>2<i>x</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${M.HI.K} &= \frac{(2x)^2}{(${HX[0][0].toFixed(3)} - x)^2} \\ \frac{2x}{${HX[0][0].toFixed(3)} - x} &= \sqrt{${M.HI.K}} = ${f(ice.rootK, 3)} \\ x &= ${f(ice.x, 4)}\end{aligned}`)}</div>
      <p>したがって [${H2}] = [${I2}] = ${p3(eh)} M、[HI] = ${p3(ec)} M となり、7.4 で測定された値と一致します。</p>
      <p><b><i>K</i> が小さいとき。</b>${N2O4}(g) ⇌ 2${NO2}(g)、<i>K</i><sub>c</sub> = ${sci(M.SMALL.K)}、${M.SMALL.n0.toFixed(2)} M の ${N2O4} から始めると：4<i>x</i><sup>2</sup>/(${M.SMALL.n0.toFixed(2)} − <i>x</i>) = <i>K</i>。ほとんど反応しないので ${M.SMALL.n0.toFixed(2)} − <i>x</i> ≈ ${M.SMALL.n0.toFixed(2)} とおくと、<i>x</i> ≈ ${tex.inline(String.raw`\sqrt{${sciT(M.SMALL.K)}/4}`)} = ${f(M.SMALL.xApprox, 4)}。これは ${M.SMALL.n0.toFixed(2)} の ${f(M.SMALL.pct, 1)}% で、近似を信頼できるほど小さい値です（厳密解は ${f(M.SMALL.xExact, 4)}）。</p>`,
    cam: { target: [ST.hi + 2.6, -5.2, 0], az: -6, el: 3, dist: 19 }, lit: 'change', look: {}, scene: 'ice',
    fig: "初期、変化、平衡",
  },
  {
    kicker: '7.8', title: "平衡を図で見る", sub: "粒子を数える",
    body: `      <p class="lede">密閉した箱の粒子図は、データのように読み取れます。各粒子の数を数えて <i>Q</i> を計算しましょう。</p>
      <p>A<sub>2</sub>(g) + B<sub>2</sub>(g) ⇌ 2AB(g) では、<i>Q</i> = [AB]²/([A<sub>2</sub>][B<sub>2</sub>]) です。各濃度は粒子数を体積で割ったものです。両辺の分子数が2個ずつなので体積は約分され、粒子数をそのまま代入できます：</p>
      <table class="data">
        <tr><th></th><th>A<sub>2</sub></th><th>B<sub>2</sub></th><th>AB</th><th><i>Q</i></th></tr>
        ${M.PART.boxes.map((b, k) => `<tr><td>${['start', 'equilibrium', "別の混合物"][k]}</td><td>${b[0]}</td><td>${b[1]}</td><td>${b[2]}</td><td>${M.qPart(b)}</td></tr>`).join('')}
      </table>
      <p>中央の箱は平衡にあります：${M.PART.boxes[1][2]}²/(${M.PART.boxes[1][0]} × ${M.PART.boxes[1][1]}) = ${M.K_PART} = <i>K</i>。どの箱にも A 原子が ${2 * M.PART.boxes[0][0]} 個、B 原子が ${2 * M.PART.boxes[0][1]} 個あり、並び方が違うだけです。</p>
      <p>左の箱（<i>Q</i> = 0 &lt; <i>K</i>）は AB をつくります。右の箱（<i>Q</i> = ${M.qPart(M.PART.boxes[2])} &gt; <i>K</i>）は AB が A<sub>2</sub> と B<sub>2</sub> に戻り、中央の箱と一致するまで AB が1組ずつ減ります。</p>
      <p>平衡状態の図には、生成物の粒子だけでなく必ず反応物の粒子も含まれます。それぞれの数は <i>K</i> の大きさを反映します。</p>`,
    cam: { target: [ST.part, 0, 0], az: 6, el: 12, dist: 37 }, lit: 'equil', look: {}, scene: 'part',
    fig: "A₂ + B₂ ⇌ 2AB、粒子の数",
  },
  {
    kicker: '7.9', title: "ルシャトリエの原理", sub: "平衡は押し返す",
    body: `      <p class="lede"><b>ルシャトリエの原理</b>：平衡にある系に変化を加えると、その変化を部分的に打ち消す向きに平衡が移動します。</p>
      <p>${N2O4}(g) ⇌ 2${NO2}(g) は Δ<i>H</i>° = +57.2 kJ/mol で、正反応は吸熱反応です。${NO2} は褐色、${N2O4} は無色なので、平衡の移動は色の変化として見えます。図では3つの変化（M）を加えます：</p>
      <table class="data">
        <tr><th>加える変化</th><th>移動</th><th>新しい [${N2O4}]、[${NO2}]</th></tr>
        <tr><td>${NO2} を加える</td><td>${N2O4} の向き</td><td>${f(NS.s1[0], 3)}、${f(NS.s1[1], 3)}</td></tr>
        <tr><td>体積を半分にする</td><td>気体分子の数が減る向き：${N2O4}</td><td>${f(NS.s2[0], 3)}、${f(NS.s2[1], 3)}</td></tr>
        <tr><td>温度を上げる</td><td>吸熱の向き：${NO2}</td><td>${f(NS.s3[0], 3)}、${f(NS.s3[1], 3)}</td></tr>
      </table>
      <p>加えた ${NO2} は一部しか消費されません。[${NO2}] は最初の値より高い所で落ち着きます。体積を半分にすると両方の濃度が2倍になり、その後の平衡移動で、増えた混み合いの一部が解消されます。</p>
      <p>そのほかの変化：</p>
      <table class="data">
        <tr><td>生成物を取り除く、または反応物を加える</td><td>生成物の向きに移動</td></tr>
        <tr><td>温度を下げる</td><td>発熱の向きに移動</td></tr>
        <tr><td>触媒を加える</td><td>移動しない。平衡に早く達する</td></tr>
        <tr><td>体積一定で不活性気体を加える</td><td>移動しない。濃度は変わらない</td></tr>
        <tr><td>両辺の気体の物質量が等しいときに体積を変える</td><td>移動しない</td></tr>
      </table>`,
    cam: { target: [ST.stress + 2.7, 2.2, 0], az: -6, el: 3, dist: 22 }, lit: 'no2', look: {}, scene: 'stress',
    fig: "3つの変化、3つの移動",
  },
  {
    kicker: '7.10', title: "Q から見るルシャトリエ", sub: "変化は Q または K を動かし、系はそれに従う",
    body: `      <p class="lede">7.9 の平衡移動はすべて 7.3 の規則に従います。変化を加えると <i>Q</i> ≠ <i>K</i> になり、再び一致するまで反応が進みます。</p>
      <p>${N2O4} ⇌ 2${NO2} では <i>Q</i> = [${NO2}]²/[${N2O4}] で、最初の温度での <i>K</i> は ${M.NO.K1.toFixed(2)} です。</p>
      <table class="data">
        <tr><th>加える変化</th><th>直後の <i>Q</i></th><th><i>K</i></th><th>結論</th></tr>
        <tr><td>${NO2} を加える</td><td>${f(NS.s1in[1], 2)}²/${f(NS.s1in[0], 2)} = ${f(M.Qno(...NS.s1in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>：逆反応</td></tr>
        <tr><td>体積を半分にする</td><td>${f(M.Qno(...NS.s2in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>：逆反応</td></tr>
        <tr><td>加熱する</td><td>${f(M.Qno(...NS.s2), 2)}</td><td>${M.NO.K2.toFixed(2)}</td><td><i>Q</i> &lt; <i>K</i>：正反応</td></tr>
      </table>
      <p>体積を半分にすると、すべての濃度が2倍になります。分子は2乗、分母は1乗なので <i>Q</i> は2倍になります：(2[${NO2}])²/(2[${N2O4}]) = 2<i>Q</i>。</p>
      <p>濃度や体積を変えると <i>Q</i> は変わりますが、<i>K</i> は変わりません。<i>K</i> が変わるのは温度を変えたときだけです。ここでは正反応が吸熱なので、加熱すると <i>K</i> が大きくなります。発熱反応では、加熱すると <i>K</i> が小さくなります。</p>`,
    cam: { target: [ST.stress + 2.7, -3.95, 0], az: -6, el: 3, dist: 22 }, lit: 'qno', look: {}, scene: 'qk',
    fig: "Q が K からずれ、そして戻る",
  },
  {
    kicker: '7.11', title: "溶解平衡", sub: "溶解度積 Ksp",
    body: `      <p class="lede"><b>飽和溶液</b>では、固体が溶ける速さと、イオンが固体の上で再結合する速さが等しくなっています。この平衡定数が<b>溶解度積</b> <i>K</i><sub>sp</sub> です。</p>
      <p>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq)。固体は式に含めません：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_{sp} &= [\mathrm{Ag^+}][\mathrm{Cl^-}] \\ &= ${sciT(M.KSP.AgCl)}\ \ \text{at }25\,{}^\circ\mathrm{C}\end{aligned}`)}</div>
      <p><b>モル溶解度</b> <i>s</i> は、1 L あたりに溶ける固体の物質量です。AgCl 1 mol から ${AG} と ${CL} が1 mol ずつ生じるので、<i>s</i>² = <i>K</i><sub>sp</sub>、<i>s</i> = ${sci(M.S_AGCL, 3)} M となります。</p>
      <p><b>比が異なる場合。</b>Ag<sub>2</sub>CrO<sub>4</sub>(s) ⇌ 2${AG}(aq) + CrO<sub>4</sub><sup>2−</sup>(aq)、<i>K</i><sub>sp</sub> = ${sci(M.KSP.Ag2CrO4)}。[CrO<sub>4</sub><sup>2−</sup>] = <i>s</i>、[${AG}] = 2<i>s</i> とおくと：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(2s)^2 s = 4s^3 &= ${sciT(M.KSP.Ag2CrO4)} \\ s &= ${sciT(M.S_AG2CRO4, 2)}\ \mathrm{M}\end{aligned}`)}</div>
      <p>Ag<sub>2</sub>CrO<sub>4</sub> は <i>K</i><sub>sp</sub> が小さいのに、より多く溶けます。<i>K</i><sub>sp</sub> で溶解度を比べてよいのは、イオンの比が同じ塩だけです。そうでなければ <i>s</i> を比べます。</p>
      <p>逆もできます。測定した溶解度から <i>K</i><sub>sp</sub> が求まります。</p>`,
    cam: { target: [ST.sat - 2.1, 0.2, 0], az: 10, el: 16, dist: 19 }, lit: 'ions', look: {}, scene: 'sat',
    fig: "AgCl の飽和溶液",
  },
  {
    kicker: '7.12', title: "共通イオン効果", sub: "すでに存在するイオンは溶解度を下げる",
    body: `      <p class="lede">塩は、そのイオンの一つをすでに含む溶液には溶けにくくなります。</p>
      <p>AgCl を水ではなく ${M.KSP.NaCl.toFixed(2)} M の NaCl に溶かします。NaCl 由来の ${CL} が、ルシャトリエの原理どおり AgCl(s) ⇌ ${AG} + ${CL} を固体の向きに押します。<i>K</i><sub>sp</sub> は変わりませんが、溶解度は変わります：</p>
      <table class="data">
        <tr><th></th><th>I</th><th>C</th><th>E</th></tr>
        <tr><td>[${AG}]</td><td>0</td><td>+<i>s</i></td><td><i>s</i></td></tr>
        <tr><td>[${CL}]</td><td>${M.KSP.NaCl.toFixed(2)}</td><td>+<i>s</i></td><td>${M.KSP.NaCl.toFixed(2)} + <i>s</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${sciT(M.KSP.AgCl)} &= s\,(${M.KSP.NaCl.toFixed(2)} + s) \approx ${M.KSP.NaCl.toFixed(2)}\,s \\ s &= ${sciT(M.S_COMMON)}\ \mathrm{M}\end{aligned}`)}</div>
      <p><i>s</i> はとても小さいので ${M.KSP.NaCl.toFixed(2)} + <i>s</i> ≈ ${M.KSP.NaCl.toFixed(2)} です。水中では <i>s</i> = ${sci(M.S_AGCL, 2)} M なので、共通イオンによって溶解度は約 ${Math.round(M.COMMON_RATIO / 100) * 100} 分の1になります。</p>
      <p>図の右のビーカーは ${CL} と Na<sup>+</sup> でいっぱいで、結晶から出た ${AG} はすぐにまた捕らえられます。</p>`,
    cam: { target: [ST.sat, 0.2, 0], az: 0, el: 14, dist: 28 }, lit: 'common', look: {}, scene: 'common',
    fig: "水中と NaCl 水溶液中の AgCl",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const conc = c => { const t = M.boxT(c), [a, b] = M.abConc(AB.total, 0, t); return { t, a, b }; };
const dirQ = (c, k) => { const t = M.dirT(c), y = M.abConc(...M.DIR.starts[k], t); return [['t', `${f(t, 1)} s`], ['[A]', `${f(y[0], 3)} M`], ['[B]', `${f(y[1], 3)} M`], ['Q', f(M.Qab(y), 3)], ["正反応 − 逆反応", `${f(M.rateF(y[0]) - M.rateR(y[1]), 3)} M/s`]]; };
const hiF = k => s => { const y = M.HI_RUNS[k](M.hiT(s.c)); return [['[H₂]', `${f(y[0], 4)} M`], ['[I₂]', `${f(y[1], 4)} M`], ['[HI]', `${f(y[2], 4)} M`], ["Qc", y[0] * y[1] > 1e-9 ? f(M.kFrom(y), 1) : '∞'], ["Kc", `${M.HI.K}`]]; };
const noF = s => { const t = M.noT(s.c), [n, d, K] = M.noAt(t); return [['t', `${f(t, 1)} s`], ['[N₂O₄]', `${f(n, 3)} M`], ['[NO₂]', `${f(d, 3)} M`], ['Q', f(M.Qno(n, d), 3)], ['K', f(K)]]; };
const magF = k => () => { const K = M.MAG.Ks[k], b = M.magB(K); return [['K', ['9', '1', '1/9'][k]], ['B', `${b}`], ['A', `${M.MAG.N - b}`], ['B/A', f(b / (M.MAG.N - b), 3)]]; };
const partF = k => () => { const b = M.PART.boxes[k]; return [['A₂', `${b[0]}`], ['B₂', `${b[1]}`], ['AB', `${b[2]}`], ["Q = AB²/(A₂·B₂)", `${M.qPart(b)}`], ['K', `${M.K_PART}`]]; };
const sciP = (x, n = 2) => sci(x, n).replace(/<sup>(.*?)<\/sup>/, (_, e) => e.replace(/[−\d]/g, ch => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['−0123456789'.indexOf(ch)]));
export const PLATES = {
  box: { text: `密閉した箱：何も出入りしないので、${AB.N} 分子は互いに変わり合うことしかできません。反応が可逆反応として平衡に達するには、閉じた系であることが必要です。`, facts: s => { const t = M.boxT(s.c), nb = M.countB(t); return [['t', `${f(t, 1)} s`], ['A', `${AB.N - nb}`], ['B', `${nb}`]]; } },
  molA: { text: "A の分子、つまり反応物です。それぞれがランダムに B に変わり、その確率は kf に比例します。A が多いほど、B は速くできます。", facts: s => { const { a } = conc(s.c); return [['[A]', `${f(a, 3)} M`], ["正反応の速さ kf[A]", `${f(M.rateF(a), 3)} M/s`]]; } },
  molB: { text: "B の分子、つまり生成物です。それぞれが kr に比例する確率で A に戻ります。変わったばかりの分子は、しばらく大きくふくらみます。", facts: s => { const { b } = conc(s.c); return [['[B]', `${f(b, 3)} M`], ["逆反応の速さ kr[B]", `${f(M.rateR(b), 3)} M/s`]]; } },
  conc: { text: "[A] は減り、[B] は増えて、どちらも破線のところで一定になります。平衡では濃度は変わりませんが、等しいとは限りません。", facts: s => { const { t, a, b } = conc(s.c); return [['t', `${f(t, 1)} s`], ['[A]', `${f(a, 3)} M`], ['[B]', `${f(b, 3)} M`], ["平衡時", `${f(AE)} M、${f(BE)} M`]]; } },
  rates: { text: "正反応の速さ kf[A] は A が減るにつれて下がり、逆反応の速さ kr[B] は B が増えるにつれて上がります。両者が一致すると正味の変化はなくなります。これが平衡です。", facts: s => { const { a, b } = conc(s.c); return [['forward', `${f(M.rateF(a), 3)} M/s`], ['reverse', `${f(M.rateR(b), 3)} M/s`], ["平衡時", `どちらも ${f(M.RATE_EQ, 3)} M/s`]]; } },
  run1: { text: "実験 1 は A が多い状態から始まります。正反応の速さのほうが大きいので B ができ、両者の速さが等しくなるまで続きます。", facts: s => dirQ(s.c, 0) },
  run2: { text: "実験 2 は B が多い状態から始まります。逆反応の速さのほうが大きいので A ができます。最後は実験 1 と同じ所に行き着きます。", facts: s => dirQ(s.c, 1) },
  kline: { text: `K は、平衡のときに Q がとる値で、この温度のこの反応では ${M.K_AB} です。線より下では Q < K で反応は正方向に進み、上では逆方向に進みます。`, facts: () => [["K = kf/kr", `${M.K_AB}`], ["平衡時の [B]/[A]", `${f(BE)}/${f(AE)}`]] },
  exp1: { text: "実験 1：H₂ と I₂ を同量入れ、HI はなし。Q が K に達するまで HI ができます。", facts: hiF(0) },
  exp2: { text: "実験 2：H₂ を I₂ の2倍入れます。I₂ はほぼすべて消費されますが、得られる K は同じです。", facts: hiF(1) },
  exp3: { text: "実験 3：HI だけを入れます。Q は最初は無限大で、反応は逆向きに進み、同じ K に行き着きます。", facts: hiF(2) },
  ice: { text: "実験 1 の時間変化。H₂ と I₂ は同じように減り（初期量も係数も等しい）、HI は2倍の速さで増えます。", facts: s => { const y = M.HI_RUNS[0](M.hiT(s.c)); return [["[H₂] = [I₂]", `${f(y[0], 4)} M`], ['[HI]', `${f(y[2], 4)} M`]]; } },
  change: { text: "ICE 表の C の行：係数比 1 : 1 : 2 に従って、H₂ と I₂ はそれぞれ x 減り、HI は 2x 増えます。", facts: () => [['x', `${f(ice.x, 4)} M`], ['2x', `${f(2 * ice.x, 4)} M`], ["平衡時の [H₂]", `${f(eh, 4)} M`]] },
  bigK: { text: "K = 9：平衡では A の9倍の B があります。生成物が有利です。", facts: magF(0) },
  oneK: { text: "K = 1：平衡では A と B が同量です。", facts: magF(1) },
  smallK: { text: "K = 1/9：B の9倍の A があります。反応物が有利ですが、生成物も必ずいくらかあります。", facts: magF(2) },
  step1: { text: "反応 (1)、A ⇌ B。その矢印は log K₁ です。反応を逆にすると符号が反転し、反応を2倍にすると値も2倍になります。", facts: () => [['K₁', sciP(M.PROPS.K1)], ["log K₁", f(Math.log10(M.PROPS.K1))]] },
  step2: { text: "反応 (2)、B ⇌ C、または反応 (1) をもう一つ。反応 (1) のあとに続けて加えます。", facts: () => [['K₂', sciP(M.PROPS.K2)], ["log K₂", f(Math.log10(M.PROPS.K2))]] },
  overall: { text: "全体の反応。対数目盛では、その K は上の矢印の和になる。反応を足し合わせると、K は掛け合わされる。", facts: s => [['now', ["A ⇌ C: K₁K₂", "B ⇌ A: 1/K₁", "2A ⇌ 2B: K₁²"][M.propPhase(s.c)]], ['K', [f(M.K_SUM), sciP(M.K_REV), sciP(M.K_POW)][M.propPhase(s.c)]]] },
  start: { text: "A₂ と B₂ だけ：Q = 0 で K より小さいので、AB が生成する。", facts: partF(0) },
  equil: { text: "平衡状態：Q = K となる分子数。分子は反応し続けているが、AB は分解する速さと同じ速さで生成する。", facts: partF(1) },
  other: { text: "同じ原子で AB が平衡のときより多い状態：Q > K なので、AB は分解して A₂ と B₂ になる。", facts: partF(2) },
  n2o4: { text: "N₂O₄、無色。NO₂ を加えたときと体積を半分にしたときに増え、混合気体を加熱すると減る。", facts: noF },
  no2: { text: "NO₂、褐色。N₂O₄ 1個から2個できるときに熱を吸収する。どの変化を加えても、系はその変化を一部打ち消す方向に動く。", facts: noF },
  qno: { text: "Q = [NO₂]²/[N₂O₄]。NO₂ を加えるか体積を半分にすると Q が K より大きくなる。その後、Q = K になるまで逆反応が進む。", facts: noF },
  kno: { text: "濃度や体積を変えても K は変わらない。加熱すると K は大きくなる。正反応が吸熱反応だからである。すると Q は K より小さくなり、NO₂ がさらに生成する。", facts: () => [["加熱前の K", f(M.NO.K1)], ["加熱後の K", f(M.NO.K2)], ['ΔH°', "+57.2 kJ/mol"]] },
  beaker: { text: "純水中の AgCl の飽和溶液：底に固体があり、溶液中にイオンがあって、溶解と沈殿が同じ速さで起こっている。", facts: () => [["Ksp", sciP(M.KSP.AgCl)], ["モル溶解度", `${sciP(M.S_AGCL, 3)} M`]] },
  solid: { text: "固体の AgCl、イオン結晶の格子。その「濃度」は変化しないので Ksp には含めない。固体が少しでも存在していれば、量はいくらでもよい。", facts: () => [["Ksp = [Ag⁺][Cl⁻]", sciP(M.KSP.AgCl)]] },
  ions: { text: "溶液中の Ag⁺（青）と Cl⁻（赤）。イオンは結晶から離れ、別のイオンが結晶に戻る。飽和溶液では、この2つの速さは等しい。", facts: () => [["[Ag⁺] = [Cl⁻] = s", `${sciP(M.S_AGCL, 3)} M`], ['[Ag⁺][Cl⁻]', sciP(M.KSP.AgCl)]] },
  beaker2: { text: "0.10 M NaCl 中の AgCl の飽和溶液。Ksp は同じだが、溶ける AgCl ははるかに少ない。", facts: () => [["Ksp", sciP(M.KSP.AgCl)], ['solubility', `${sciP(M.S_COMMON)} M`]] },
  solid2: { text: "NaCl 水溶液中の固体の AgCl。Ag⁺ が出ていっても、すぐに Cl⁻ と出会うので、離れるイオンは少なくなる。", facts: () => [["この場合の溶解度", `${sciP(M.S_COMMON)} M`], ["水中", `${sciP(M.S_AGCL)} M`]] },
  ions2: { text: "わずかな Ag⁺ イオン。NaCl によって [Cl⁻] が約 0.10 M に保たれるので、[Ag⁺] は Ksp/0.10 になる。", facts: () => [["[Ag⁺] = Ksp/[Cl⁻]", `${sciP(M.S_COMMON)} M`]] },
  common: { text: "溶けた NaCl 由来の Na⁺（灰色）と Cl⁻。Cl⁻ が共通イオンで、Na⁺ は関与しない。", facts: () => [['[Cl⁻]', `${M.KSP.NaCl.toFixed(2)} M`], ["溶解度の低下", `約 ${Math.round(M.COMMON_RATIO / 100) * 100} 倍`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/equilibrium.mjs
