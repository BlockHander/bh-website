// The chapter, page by page (engineering thermodynamics, chapter 7: power and refrigeration cycles): text on the left,
// and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.AIR, O = M.OT_S, D = M.DI_S, K0 = M.K0;
const RK_CARNOT = 1 - (M.RK_T1 + K0) / (M.RK.T3 + K0);
const VC_CARNOT = 1 / ((M.VC_T3 + K0) / (M.VC_T1 + K0) - 1);
const OT_MEP = M.OT_W / (O[0].v - O[1].v);

export const PAGES = [
  {
    kicker: "第7章", title: "動力サイクルと冷凍サイクル", sub: "世界を動かす機械",
    body: `
      <p class="lede">世界の電力のほとんどは、サイクルを巡る作動流体から生まれます。石炭、原子力、太陽熱の発電所では水と蒸気、ガスタービンでは空気と燃焼ガスです。自動車のエンジンは、各シリンダーで毎分数千回もサイクルを回しています。冷蔵庫やエアコンは、そのサイクルを逆向きに回します。</p>
      <p>これまでの章で道具はそろいました。物性表、各装置に対する熱力学第一法則、そして第二法則の限界です。この章では、それらを組み合わせて古典的な<b>理想サイクル</b>を扱います。どれも不可逆性を取り除いたモデルなので、解析は簡単で、そこから得られる教訓もはっきりしています。</p>
      <ul><li>ピストンエンジンの<b>オットー</b>サイクルと<b>ディーゼル</b>サイクル</li><li>ガスタービンの<b>ブレイトン</b>サイクル</li><li>図に描かれた、蒸気動力プラントの<b>ランキン</b>サイクル</li><li><b>蒸気圧縮冷凍</b>サイクル</li></ul>
      <p>どのサイクルでも、問いは同じです。どれだけの熱が入り、どれだけの仕事が出て、何が効率を決めるのか。</p>`,
    cam: { target: [ST.rankine - 6.8, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'plant', look: {}, scene: 'rankine',
    fig: "蒸気発電所",
  },
  {
    kicker: '7.1', title: "オットーサイクル", sub: "理想的な火花点火エンジン",
    body: `
      <p class="lede">実際のエンジンは空気中で燃料を燃やし、生成物を排気します。<b>空気標準の仮定</b>では、それを一定質量の空気（理想気体）が、内部可逆な過程からなる閉じたサイクルを巡るものに置き換え、燃焼は加熱、排気は放熱として扱います。ここでは比熱は一定で、室温の値を使います（<i>c</i><sub>v</sub> = ${A.cv}、<i>k</i> = ${A.k}）。</p>
      <p>ガソリンエンジンでは、火花が非常に速く飛ぶので、熱はほぼ一定の体積のもとで加わります。<b>オットーサイクル</b>は次のとおりです。</p>
      <ol><li><b>1→2</b> 等エントロピー圧縮</li><li><b>2→3</b> 等体積加熱</li><li><b>3→4</b> 等エントロピー膨張（動力行程）</li><li><b>4→1</b> 等体積放熱</li></ol>
      <p>効率は<b>圧縮比</b> <i>r</i> = <i>v</i><sub>1</sub>/<i>v</i><sub>2</sub> だけで決まります。</p>
      <div class="eq">${tex(String.raw`\eta_\text{Otto} = 1 - \frac{1}{r^{\,k-1}}`)}</div>
      <p><b>例。</b><i>r</i> = ${M.OT.r}、圧縮の始めの空気は ${M.OT.P1} kPa、${M.OT.T1} K で、${M.OT.qin} kJ/kg の熱を加えます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.OT.T1}(${M.OT.r})^{0.4} = ${f(O[1].T, 1)}\ \text{K} \\ T_3 &= T_2 + \frac{${M.OT.qin}}{${A.cv}} = ${f(O[2].T, 0)}\ \text{K} \\ T_4 &= T_3 / ${M.OT.r}^{0.4} = ${f(O[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.OT_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.OT_QOUT, 1)}}{${M.OT.qin}} = ${f(100 * M.OT_ETA, 1)}\%\end{aligned}`)}</div>
      <p>これは 1 − 1/${M.OT.r}<sup>0.4</sup> からの予想どおりです。最高圧力は ${f(O[2].P / 1000, 2)} MPa です。<b>平均有効圧力</b>とは、一行程で同じ仕事をするような一定の圧力のことで、<i>w</i>/(<i>v</i><sub>1</sub> − <i>v</i><sub>2</sub>) = ${f(OT_MEP, 0)} kPa です。</p>
      <p><i>r</i> が高いほど効率は高くなります。しかし、そうすると燃料と空気の混合気が火花より先に自然着火してしまい（<b>ノッキング</b>）、ガソリンエンジンは 8 から 12 程度に抑えられます。</p>`,
    cam: { target: [ST.otto - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'otLoop', look: {}, scene: 'otto',
    fig: "オットーサイクル",
  },
  {
    kicker: '7.2', title: "ディーゼルサイクル", sub: "圧縮着火",
    body: `
      <p class="lede">ディーゼルエンジンは空気だけを圧縮し、行程の頂点で噴射した燃料が自然に着火するほど高温にします。燃料はピストンが下がり始めるときに燃えるので、理想的な<b>ディーゼルサイクル</b>では熱が<b>一定の圧力</b>のもとで加わります。残りの三つの過程はオットーサイクルと同じです。</p>
      <p>燃料が燃えている間にピストンがどれだけ動くかを表す<b>締切比</b> <i>r</i><sub>c</sub> = <i>v</i><sub>3</sub>/<i>v</i><sub>2</sub> を使うと、</p>
      <div class="eq">${tex(String.raw`\eta_\text{Diesel} = 1 - \frac{r_c^{\,k} - 1}{k\,(r_c - 1)\,r^{\,k-1}}`)}</div>
      <p>となります。最後の因子は常に 1 より大きいので、同じ <i>r</i> ならディーゼルサイクルはオットーサイクルより効率が低くなります。しかしノッキングを心配する必要がないので、ディーゼルは <i>r</i> = 12 から 24 で動かされ、結果的により効率が高くなります。</p>
      <p><b>例。</b><i>r</i> = ${M.DI.r}、<i>r</i><sub>c</sub> = ${M.DI.rc}、始めは ${M.DI.P1} kPa、${M.DI.T1} K とします。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.DI.T1}(${M.DI.r})^{0.4} = ${f(D[1].T, 1)}\ \text{K} \\ T_3 &= r_c T_2 = ${f(D[2].T, 1)}\ \text{K} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.DI_QIN, 1)}\ \text{kJ/kg} \\ T_4 &= T_3 (r_c/r)^{0.4} = ${f(D[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.DI_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.DI_QOUT, 1)}}{${f(M.DI_QIN, 1)}} = ${f(100 * M.DI_ETA, 1)}\%\end{aligned}`)}</div>
      <p>公式でも同じ ${f(100 * M.etaDiesel(M.DI.r, M.DI.rc), 1)}% になります。頂点での圧力は ${f(D[1].P / 1000, 2)} MPa で、燃料が燃えている間はその圧力のままです。</p>`,
    cam: { target: [ST.diesel - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'diLoop', look: {}, scene: 'diesel',
    fig: "ディーゼルサイクル",
  },
  {
    kicker: '7.3', title: "ブレイトンサイクル", sub: "ガスタービンとジェットエンジン",
    body: `
      <p class="lede">ガスタービンは定常流れの機械です。圧縮機が空気を圧縮し、燃焼室で燃料がその中で燃え、高温のガスがタービンで膨張して、圧縮機と、同じ軸につながった発電機やプロペラの両方を駆動します。この開いた流れを閉じたサイクルとして扱うと、理想的な<b>ブレイトンサイクル</b>になります。</p>
      <ol><li><b>1→2</b> 等エントロピー圧縮</li><li><b>2→3</b> 等圧加熱</li><li><b>3→4</b> 等エントロピー膨張</li><li><b>4→1</b> 等圧放熱</li></ol>
      <p><b>圧力比</b> <i>r</i><sub>p</sub> = <i>P</i><sub>2</sub>/<i>P</i><sub>1</sub> を使うと、</p>
      <div class="eq">${tex(String.raw`\eta_\text{Brayton} = 1 - \frac{1}{r_p^{\,(k-1)/k}}`)}</div>
      <p><b>例。</b><i>r</i><sub>p</sub> = ${M.BR.rp}、入口の空気は ${M.BR.T1} K、タービン入口は ${M.BR.T3} K とします。各装置は第4章の定常流れ装置で、<i>w</i> = Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i> です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.BR.T1}(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T2, 1)}\ \text{K} \\ T_4 &= ${M.BR.T3}/(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T4, 1)}\ \text{K} \\ w_C &= c_p(T_2 - T_1) = ${f(M.BR_WC, 1)}\ \text{kJ/kg} \\ w_T &= c_p(T_3 - T_4) = ${f(M.BR_WT, 1)}\ \text{kJ/kg} \\ w_\text{net} &= w_T - w_C = ${f(M.BR_W, 1)}\ \text{kJ/kg} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.BR_QIN, 1)}\ \text{kJ/kg} \\ \eta &= ${f(M.BR_W, 1)}/${f(M.BR_QIN, 1)} = ${f(100 * M.BR_ETA, 1)}\%\end{aligned}`)}</div>
      <p>空気が ${M.BR.m} kg/s なら、プラントは ${f(M.BR_POWER, 2)} MW を出力します。<b>仕事比</b>（バックワーク比）<i>w</i><sub>C</sub>/<i>w</i><sub>T</sub> = ${f(100 * M.BR_BWR, 1)}% に注目してください。タービンが生み出す仕事のほぼ半分が、そのまま圧縮機に戻されます。蒸気プラントのポンプが使うのは、その百分の一にも満たない割合です。だからガスタービンには非常に効率のよい圧縮機とタービンが必要で、それが作れるようになるまでは実用になりませんでした。</p>`,
    cam: { target: [ST.brayton - 1.5, 0, 0], az: 0, el: 8, dist: 42 }, lit: 'bwork', look: {}, scene: 'brayton',
    fig: "ガスタービン",
  },
  {
    kicker: '7.4', title: "ランキンサイクル", sub: "理想的な蒸気動力プラント",
    body: `
      <p class="lede">蒸気プラントは、液体の水をポンプで高圧にし、沸騰させて過熱し、その蒸気をタービンで膨張させ、凝縮させて液体に戻します。液体をポンプで送るのにはほとんど仕事がいらず、これが蒸気サイクルの大きな利点です。理想的な<b>ランキンサイクル</b>は次のとおりです。</p>
      <ol><li><b>1→2</b> 等エントロピーのポンプ送水</li><li><b>2→3</b> ボイラーでの等圧加熱</li><li><b>3→4</b> タービンでの等エントロピー膨張</li><li><b>4→1</b> 復水器での等圧放熱</li></ol>
      <p><b>例。</b>蒸気が ${M.RK.PH / 1000} MPa、${M.RK.T3} °C でタービンに入り、復水器は ${M.RK.PL} kPa です。表から、<i>h</i><sub>1</sub> = ${f(M.RK_H1, 2)}、<i>h</i><sub>3</sub> = ${f(M.RK_H3, 1)} kJ/kg、<i>s</i><sub>3</sub> = ${M.RK_S3} kJ/(kg·K) です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_P &= v_1(P_2 - P_1) \\ &= (0.00101)(${M.RK.PH} - ${M.RK.PL}) \\ &= ${f(M.RK_WP, 2)}\ \text{kJ/kg} \\ x_4 &= \frac{s_3 - s_f}{s_{fg}} \\ &= \frac{${M.RK_S3} - 0.6492}{7.4996} = ${f(M.RK_X4, 4)} \\ h_4 &= 191.81 + (${f(M.RK_X4, 4)})(2392.1) \\ &= ${f(M.RK_H4, 1)}\ \text{kJ/kg} \\ q_\text{in} &= h_3 - h_2 = ${f(M.RK_QIN, 1)}\ \text{kJ/kg} \\ w_T &= h_3 - h_4 = ${f(M.RK_WT, 1)}\ \text{kJ/kg} \\ \eta &= \frac{w_T - w_P}{q_\text{in}} = \frac{${f(M.RK_W, 1)}}{${f(M.RK_QIN, 1)}} = ${f(100 * M.RK_ETA, 1)}\%\end{aligned}`)}</div>
      <p>${M.RK.m} kg/s なら ${f(M.RK_POWER, 1)} MW です。同じ高温と低温の間で動くカルノー機関なら ${f(100 * RK_CARNOT, 1)}% に達します。熱の大部分は、水がまだ ${M.RK.T3} °C よりずっと低い間に加えられているからです。</p>
      <p>実際のプラントは、<b>復水器の圧力を下げる</b>、<b>ボイラーの圧力と過熱温度を上げる</b>、タービンの途中で蒸気を<b>再熱</b>する、そして<b>再生</b>（タービンから抽気した蒸気で給水を予熱する）ことで、効率を上げます。出口の乾き度も重要です。約 90% を下回ると、水滴がタービンの最後の羽根を侵食します。</p>`,
    cam: { target: [ST.rankine - 3.6, -0.2, 0], az: 0, el: 5, dist: 47 }, lit: 'rcycle', look: {}, scene: 'rankine',
    fig: "ランキンサイクル",
  },
  {
    kicker: '7.5', title: "蒸気圧縮冷凍", sub: "どの冷蔵庫にもあるサイクル",
    body: `
      <p class="lede">蒸気動力サイクルを逆向きにし、タービンを安価な弁に置き換えると、<b>理想蒸気圧縮冷凍サイクル</b>になります。ほぼすべての冷蔵庫、エアコン、ヒートポンプに使われているサイクルです。</p>
      <ol><li><b>1→2</b> 飽和蒸気が等エントロピーで圧縮され、過熱蒸気になって出る</li><li><b>2→3</b> 等圧で凝縮し、部屋へ熱を捨てる</li><li><b>3→4</b> 液体が膨張弁で<b>絞られ</b>（<i>h</i><sub>4</sub> = <i>h</i><sub>3</sub>）、冷たい液と蒸気の混合物になる</li><li><b>4→1</b> 等圧で蒸発し、冷やす空間から熱を奪う</li></ol>
      <p><b>例。</b>R-134a が ${M.VC.PL / 1000} MPa と ${M.VC.PH / 1000} MPa の間を ${M.VC.m} kg/s で流れます。R-134a の表から、<i>h</i><sub>1</sub> = ${M.VC.PL / 1000} MPa での <i>h</i><sub>g</sub> = ${M.VC_H1} kJ/kg。${M.VC.PH / 1000} MPa で <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub> として、<i>h</i><sub>2</sub> = ${M.VC_H2} kJ/kg。<i>h</i><sub>3</sub> = ${M.VC.PH / 1000} MPa での <i>h</i><sub>f</sub> = ${M.VC_H3} kJ/kg = <i>h</i><sub>4</sub> です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q_L &= \dot m (h_1 - h_4) \\ &= ${M.VC.m}(${f(M.VC_H1 - M.VC_H4, 2)}) = ${f(M.VC_QL, 2)}\ \text{kW} \\ \dot W_\text{in} &= \dot m (h_2 - h_1) \\ &= ${M.VC.m}(${f(M.VC_H2 - M.VC_H1, 2)}) = ${f(M.VC_W, 2)}\ \text{kW} \\ \dot Q_H &= \dot m (h_2 - h_3) = ${f(M.VC_QH, 2)}\ \text{kW} \\ \text{COP}_R &= \frac{${f(M.VC_QL, 2)}}{${f(M.VC_W, 2)}} = ${f(M.VC_COP, 2)}\end{aligned}`)}</div>
      <p>冷媒自身の温度 ${f(M.VC_T1, 1)} °C と ${f(M.VC_T3, 1)} °C の間で動く可逆冷凍機なら、${f(VC_CARNOT, 2)} に達します。理想サイクルがカルノーに及ばないのは、絞りと、圧縮機を出る過熱蒸気のところです。絞りが残されているのは、そのわずかな仕事を回収するタービンは、得られる分よりはるかに高くつくからです。</p>
      <p>ここでのエンタルピーは IIR の基準を使っています（0 °C の飽和液で <i>h</i> = 200 kJ/kg）。別の基準の表では、すべての <i>h</i> が同じ定数だけずれるので、上の差はどれも変わりません。</p>`,
    cam: { target: [ST.vcr - 3.1, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'vbars', look: {}, scene: 'vcr',
    fig: "冷蔵庫のサイクル",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pvPlates = (key, S, legs, run, extra) => ({
  [`${key}Gas`]: { text: "燃料と空気の混合気と排気の代わりになる一キログラムの空気：空気標準モデル。", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ['v', `${f(st.v, 3)} m³/kg`]]; } },
  [`${key}Piston`]: { text: "ピストンは下死点（体積が最大）と上死点（最小）の間を動きます。", facts: () => [["v₁ / v₂", f(S[0].v / S[1].v, 0)]] },
  [`${key}Heat`]: { text: "加熱は燃焼の代わり、放熱は排気の代わり。", facts: s => [['now', ['compressing', "加えた熱", 'expanding', "排熱"][M.cycleAt(legs, s.c, run).i]]] },
  [`${key}Work`]: { text: "P–v 線図で、ループが囲む面積が、サイクルあたりの正味の仕事です。", facts: () => extra.work },
  [`${key}Now`]: { text: "時計回りに進む、いまの状態。", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`]]; } },
  [`${key}Loop`]: { text: extra.loop, facts: () => S.map((st, i) => [`state ${i + 1}`, `${st.T.toFixed(0)} K、${st.P.toFixed(0)} kPa`]) },
});

export const PLATES = {
  ...pvPlates('ot', O, M.OT_LEGS, M.OT.run, { loop: "オットーサイクル：圧縮、等体積加熱、膨張、等体積放熱。", work: [['w_net', `${f(M.OT_W, 1)} kJ/kg`], ['η', `${f(100 * M.OT_ETA, 1)}%`]] }),
  ...pvPlates('di', D, M.DI_LEGS, M.DI.run, { loop: "ディーゼルサイクル：オットーサイクルに似ているが、熱は等圧で加わる。", work: [['w_net', `${f(M.DI_W, 1)} kJ/kg`], ['η', `${f(100 * M.DI_ETA, 1)}%`]] }),
  compressor: { text: "圧力を十倍にする軸流圧縮機。理想的には等エントロピー。", facts: () => [['T₂', `${f(M.BR_T2, 1)} K`], ['w_C', `${f(M.BR_WC, 1)} kJ/kg`]] },
  combustor: { text: "圧縮された空気の中で、ほぼ一定の圧力のもとで燃料が燃える。", facts: () => [['q_in', `${f(M.BR_QIN, 1)} kJ/kg`], ['T₃', `${M.BR.T3} K`]] },
  turbine: { text: "高温のガスはタービンを通って膨張し、大気圧まで戻る。", facts: () => [['T₄', `${f(M.BR_T4, 1)} K`], ['w_T', `${f(M.BR_WT, 1)} kJ/kg`]] },
  shaft: { text: "軸は一本：タービンが圧縮機を駆動し、残りが発電機を駆動する。", facts: () => [["仕事比", `${f(100 * M.BR_BWR, 1)}%`], ["正味の動力", `${f(M.BR_POWER, 2)} MW`]] },
  airflow: { text: "空気が吸い込まれ、圧縮され、加熱され、排気される。理想サイクルでは、等圧放熱でループを閉じる。", facts: () => [['ṁ', `${M.BR.m} kg/s`]] },
  bwork: { text: "タービンの仕事、圧縮機の仕事（タービンから取り戻される）、そして残る正味の仕事。", facts: () => [['w_T', `${f(M.BR_WT, 1)}`], ['w_C', `${f(M.BR_WC, 1)}`], ['w_net', `${f(M.BR_W, 1)} kJ/kg`]] },
  plant: { text: "ループとしての蒸気動力プラント：同じ水がぐるぐる巡る。", facts: () => [['ṁ', `${M.RK.m} kg/s`], ["正味の動力", `${f(M.RK_POWER, 1)} MW`]] },
  boiler: { text: "ボイラーは圧縮液を加熱し、沸騰させ、蒸気を過熱する。すべて 3 MPa で行う。", facts: () => [['q_in', `${f(M.RK_QIN, 1)} kJ/kg`], ["沸騰温度", `${M.RK_TB} °C`]] },
  rturbine: { text: "タービンは蒸気を復水器の圧力まで膨張させる。理想的にはエントロピー一定。", facts: () => [['w_T', `${f(M.RK_WT, 1)} kJ/kg`], ["出口の乾き度", f(M.RK_X4, 4)]] },
  condenser: { text: "復水器は湿った排気を液体に戻し、冷却水へ熱を捨てる。", facts: () => [['q_out', `${f(M.RK_QOUT, 1)} kJ/kg`], ['T', `${f(M.RK_T1, 2)} °C`]] },
  pump: { text: "ポンプは液体をボイラーの圧力まで上げる。液体は体積が小さいので、これは安上がり。", facts: () => [['w_P', `${f(M.RK_WP, 2)} kJ/kg`]] },
  rflows: { text: "ボイラーで熱が入り、タービンで仕事が出て、復水器で熱が出て、ポンプでわずかな仕事が入る。", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`]] },
  rdome: { text: "水の T–s 線図。温度はケルビン。", facts: () => [["臨界点", "647.1 K"]] },
  rcycle: { text: "T–s 線図上の理想ランキンサイクル。ポンプの区間は短すぎて見えない。加熱は液体線に沿い、沸騰はドームを横切り、過熱は 3 MPa の等圧線を上り、タービンはまっすぐ下る。", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`], ["カルノー、同じ温度範囲", `${f(100 * RK_CARNOT, 1)}%`]] },
  rnow: { text: "サイクルを一周する、いまの水。", facts: () => [['loop', "ポンプ → ボイラー → タービン → 復水器"]] },
  vloop: { text: "四つの機器を循環する R-134a。", facts: () => [['ṁ', `${M.VC.m} kg/s`]] },
  vcomp: { text: "圧縮機は飽和蒸気を取り込み、復水器の圧力の過熱蒸気にして送り出す。", facts: () => [["h₁ → h₂", `${M.VC_H1} → ${M.VC_H2} kJ/kg`], ['Ẇ', `${f(M.VC_W, 2)} kW`]] },
  vcond: { text: "凝縮器のコイルは、たいてい冷蔵庫の背面にあり、台所へ熱を捨てる。", facts: () => [['Q̇_H', `${f(M.VC_QH, 2)} kW`]] },
  valve: { text: "膨張弁またはキャピラリーチューブ：絞りなので、エンタルピーは変わらず、圧力と温度が下がる。", facts: () => [['h', `${M.VC_H3} kJ/kg`], ["通過後の乾き度", f(M.VC_X4, 3)]] },
  vevap: { text: "冷やす空間の中にある蒸発器：冷媒が沸騰し、熱を吸収する。", facts: () => [['Q̇_L', `${f(M.VC_QL, 2)} kW`], ['T', `${f(M.VC_T1, 2)} °C`]] },
  vbars: { text: "取り除いた熱＋圧縮機の動力＝捨てた熱。", facts: () => [['COP_R', f(M.VC_COP, 2)], ["カルノーの限界", f(VC_CARNOT, 2)]] },
};
