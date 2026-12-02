// The chapter, page by page (engineering thermodynamics, chapter 4: mass and energy in control volumes): text on the
// left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const T = M.TURB, A = M.AIR;

export const PAGES = [
  {
    kicker: "第4章", title: "検査体積 ", sub: "装置を通る質量とエネルギー",
    body: `
      <p class="lede">工学で扱う装置の多くは、中を流体が流れます。タービン、圧縮機、ポンプ、ノズル、弁、熱交換器などです。装置を通り抜ける一定量の流体を追いかけるのは面倒です。そこで、装置のまわりに<b>検査体積</b>を描き、その表面を横切るものを数えます。</p>
      <p>蒸気は ${T.P1 / 1000} MPa、${T.T1} °C でタービンに入り、毎秒 ${T.m} キログラムが流れ込みます。蒸気は何段もの羽根を押して回しながら膨張し、${T.P2} kPa の湿り蒸気になって出ていきます。キログラムあたり入口で ${f(M.H1, 1)} kJ、出口で ${f(M.H2, 1)} kJ のエンタルピーを持ち、その差の ${f(M.W_T, 1)} kJ が軸の仕事として出ていきます。${T.m} kg/s なら ${f(M.POWER, 2)} MW です。</p>
      <p>この章では、質量とエネルギーの二つの保存則を開いた系へ広げます。これを使うと、よく見る装置はどれも、ごく短い計算と物性表で扱えるようになります。</p>`,
    cam: { target: [ST.turbine + 0.4, -0.4, 0], az: 6, el: 8, dist: 35 }, lit: 'hbars', look: {}, scene: 'turbine',
    fig: "蒸気タービン",
  },
  {
    kicker: '4.1', title: "質量保存 ", sub: "入った分だけ出ていく",
    body: `
      <p class="lede">質量は生まれることも消えることもないので、検査体積の中の質量が変わるのは、出入りする分だけです。</p>
      <div class="eq">${tex(String.raw`\dot m_\text{in} - \dot m_\text{out} = \frac{dm_\text{CV}}{dt}`)}</div>
      <p>断面積 <i>A</i> の断面を、密度 ρ の流体が平均の速さ <i>V</i> で流れるとき、<b>質量流量</b>は</p>
      <div class="eq">${tex(String.raw`\dot m = \rho V A = \frac{VA}{v}`)}</div>
      <p>であり、<b>体積流量</b>は <i>V̇</i> = <i>VA</i> です。多くの装置は<b>定常流れ</b>で動きます。中の状態が時間とともに変わらないので、Σ<i>ṁ</i><sub>in</sub> = Σ<i>ṁ</i><sub>out</sub> となります。入口と出口が一つずつなら、ρ<sub>1</sub><i>V</i><sub>1</sub><i>A</i><sub>1</sub> = ρ<sub>2</sub><i>V</i><sub>2</sub><i>A</i><sub>2</sub> です。</p>
      <p><b>例。</b>水（ρ = ${M.RHO_W} kg/m³）が、直径 ${M.PIPE.d1 * 100} cm の管の中を ${f(M.PIPE.V1, 1)} m/s で流れ、管は ${M.PIPE.d2 * 100} cm まで細くなります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m &= (${M.RHO_W})(${f(M.PIPE.V1, 1)})\frac{\pi(${M.PIPE.d1})^2}{4} \\ &= ${f(M.MDOT, 3)}\ \text{kg/s} \\ V_2 &= V_1\frac{A_1}{A_2} = ${f(M.PIPE.V1, 1)}\left(\frac{${M.PIPE.d1 * 100}}{${M.PIPE.d2 * 100}}\right)^2 \\ &= ${f(M.V2, 1)}\ \text{m/s}\end{aligned}`)}</div>
      <p>直径が半分になると面積は四分の一になるので、水の速さは四倍になります。液体はほとんど圧縮できないので、体積流量も保存されます。密度が変わる気体では、保存されるのは質量流量だけです。</p>`,
    cam: { target: [ST.mass - 0.5, -0.4, 0], az: 8, el: 12, dist: 24 }, lit: 'sections', look: {}, scene: 'mass',
    fig: "同じ質量で、速くなる流れ",
  },
  {
    kicker: '4.2', title: "流れ仕事と定常流のエネルギー式", sub: "エンタルピーが現れる理由",
    body: `
      <p class="lede">流体は自分では検査体積に入りません。後ろの流体が押し込むのです。この押す働きが仕事で、<b>流れ仕事</b>といいます。体積 <i>V</i>、圧力 <i>P</i> の流体の塊が、力 <i>PA</i> で距離 <i>L</i> だけ押し込まれるとき、仕事は <i>PAL</i> = <i>PV</i> で、単位質量あたりでは</p>
      <div class="eq">${tex(String.raw`w_\text{flow} = Pv`)}</div>
      <p>です。したがって、検査面を横切るキログラムごとに、内部エネルギー <i>u</i> と <i>Pv</i> が持ち込まれます。この二つを合わせたものが<b>エンタルピー</b> <i>h</i> = <i>u</i> + <i>Pv</i> で、これに運動エネルギーと位置エネルギーが加わります。${M.FW.T} K の空気では、<i>Pv</i> = <i>RT</i> = (${A.R})(${M.FW.T}) = ${f(M.FLOWWORK, 1)} kJ/kg です。エンタルピーは流れるものにとって自然な量であり、表に載っているのもそのためです。</p>
      <p>これを使うと、入口と出口が一つずつの定常流れ装置のエネルギー保存は、次のようになります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q - \dot W = \dot m\Big[&h_2 - h_1 + \frac{V_2^2 - V_1^2}{2} \\ &+ g(z_2 - z_1)\Big]\end{aligned}`)}</div>
      <p><i>Q̇</i> は装置に入る熱の割合、<i>Ẇ</i> は装置が出す動力（軸動力または電力）です。単位質量あたりでは、<i>q</i> − <i>w</i> = Δ<i>h</i> + Δke + Δpe となります。単位に注意しましょう。m²/s² で表した <i>V</i>²/2 は J/kg なので、kJ/kg で表した <i>h</i> に足すには 1000 で割ります。</p>
      <p>流れが複数ある装置では、θ = <i>h</i> + <i>V</i>²/2 + <i>gz</i> として、すべての出口の <i>ṁθ</i> の和からすべての入口の和を引きます。</p>`,
    cam: { target: [ST.flow - 1.5, -0.4, 0], az: 10, el: 10, dist: 22 }, lit: 'imagpiston', look: {}, scene: 'flow',
    fig: "流れ仕事",
  },
  {
    kicker: '4.3', title: "ノズルとディフューザ", sub: "エンタルピーを速さに変える",
    body: `
      <p class="lede"><b>ノズル</b>は、圧力とエンタルピーを犠牲にして流体を加速します。<b>ディフューザ</b>は流体を減速して圧力を上げます。ロケット、ジェットエンジン、庭のホース、タービンの段に使われます。</p>
      <p>軸がないので <i>Ẇ</i> = 0 です。流体は速く通り抜けるので熱はほとんどやり取りされず、<i>Q̇</i> ≈ 0、Δpe ≈ 0 です。運動エネルギーこそが要点なので、これは残します。</p>
      <div class="eq">${tex(String.raw`h_1 + \frac{V_1^2}{2} = h_2 + \frac{V_2^2}{2}`)}</div>
      <p><b>例。</b>空気が断熱ノズルに ${M.NOZ.T1} K、${M.NOZ.V1} m/s で入り、${M.NOZ.V2} m/s で出ていきます。Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>、<i>c</i><sub>p</sub> = ${A.cp} kJ/(kg·K) とすると、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= T_1 - \frac{V_2^2 - V_1^2}{2c_p} \\ &= ${M.NOZ.T1} - \frac{${M.NOZ.V2}^2 - ${M.NOZ.V1}^2}{2(${Math.round(A.cp * 1000)})} \\ &= ${f(M.NOZ_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>空気は ${f(M.NOZ.T1 - M.NOZ_T2, 1)} K 冷えます。エンタルピーが減った ${f(M.NOZ_DKE, 1)} kJ/kg は、運動エネルギーが増えた分に等しくなります。（m²/s² に合わせて、${A.cp * 1000} を J/(kg·K) で書いている点に注意。）</p>
      <p>亜音速のノズルは、ここで見たように先細です。音速を超えると規則が逆になり、超音速ノズルは末広でなければなりません。ロケットのノズルが、のど部より先でベル形になっているのはこのためです。</p>`,
    cam: { target: [ST.nozzle - 2.5, -0.3, 0], az: 0, el: 6, dist: 22 }, lit: 'tcurve', look: {}, scene: 'nozzle',
    fig: "ノズルを通る空気",
  },
  {
    kicker: '4.4', title: "タービンと圧縮機", sub: "軸を通した仕事",
    body: `
      <p class="lede"><b>タービン</b>は、回転する羽根によって流れる流体から仕事を取り出します。発電所の蒸気タービン、ジェットエンジンのガスタービン、ダムの水力タービンなどです。<b>圧縮機</b>、<b>ポンプ</b>、<b>ファン</b>はその逆で、軸仕事を加えて流体の圧力を上げます。</p>
      <p>熱の移動は軸仕事に比べて通常は小さく、運動エネルギーと位置エネルギーの変化も小さいので、一キログラムあたりでは</p>
      <div class="eq">${tex(String.raw`w_\text{out} = h_1 - h_2 \qquad w_\text{in} = h_2 - h_1`)}</div>
      <p><b>例：タービン。</b>蒸気が ${T.P1 / 1000} MPa、${T.T1} °C で入ります。過熱蒸気表から <i>h</i><sub>1</sub> = ${M.T_IN.h} kJ/kg。出口は ${T.P2} kPa、乾き度 ${T.x2} で、<i>h</i><sub>2</sub> = <i>h</i><sub>f</sub> + <i>xh</i><sub>fg</sub> = ${M.T_OUT.hf} + ${T.x2}(${M.T_OUT.hfg}) = ${f(M.H2, 1)} kJ/kg です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w &= ${M.T_IN.h} - ${f(M.H2, 1)} \\ &= ${f(M.W_T, 1)}\ \text{kJ/kg} \\ \dot W &= (${T.m})(${f(M.W_T, 1)}) = ${f(M.POWER * 1000, 0)}\ \text{kW} \\ &= ${f(M.POWER, 2)}\ \text{MW}\end{aligned}`)}</div>
      <p><b>例：圧縮機。</b>空気が 100 kPa、${M.COMP.T1} K で入り、${M.COMP.T2} K で出ていきます。<i>ṁ</i> = ${M.COMP.m} kg/s です。すると <i>w</i><sub>in</sub> = <i>c</i><sub>p</sub>(<i>T</i><sub>2</sub> − <i>T</i><sub>1</sub>) = (${A.cp})(${M.COMP.T2 - M.COMP.T1}) = ${f(M.W_C, 1)} kJ/kg、<i>Ẇ</i><sub>in</sub> = ${f(M.POWER_C, 1)} kW です。</p>
      <p>出口の状態が、可能な限り良いものかどうかは、熱力学第二法則の問いです（第6章、等エントロピー効率）。</p>`,
    cam: { target: [ST.turbine + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'shaft', look: {}, scene: 'turbine',
    fig: "蒸気から取り出す仕事",
  },
  {
    kicker: '4.5', title: "絞り弁", sub: "エンタルピー一定での圧力低下",
    body: `
      <p class="lede"><b>絞り弁</b>とは、流体の圧力を急に下げる狭まりのことです。半開きの弁、多孔質の栓、長い毛細管などがあります。仕事はせず、小さくて速いので熱もほとんどやり取りせず、運動エネルギーの変化も通常は小さいので、</p>
      <div class="eq">${tex(String.raw`h_2 = h_1`)}</div>
      <p>となります。理想気体では、<i>h</i> が一定なら <i>T</i> も一定です。しかし飽和に近い液体では、圧力が下がると一部が沸騰し（<b>フラッシュ</b>します）、沸騰に必要なエネルギーは流体自身から出るので、流体は大きく冷えます。冷蔵庫もエアコンも、これに頼っています。</p>
      <p><b>例。</b>R-134a が凝縮器を飽和液として ${M.THR.P1} kPa（${f(M.THR_T1, 2)} °C、<i>h</i><sub>1</sub> = ${M.THR_H} kJ/kg）で出て、${M.THR.P2} kPa まで絞られます。そこでは <i>T</i><sub>sat</sub> = ${f(M.THR_T2, 2)} °C、<i>h</i><sub>f</sub> = ${M.R120.hf}、<i>h</i><sub>g</sub> = ${M.R120.hg} kJ/kg です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_2 &= \frac{h_2 - h_f}{h_g - h_f} \\ &= \frac{${M.THR_H} - ${M.R120.hf}}{${M.R120.hg} - ${M.R120.hf}} = ${f(M.THR_X, 3)}\end{aligned}`)}</div>
      <p>三分の一が蒸気にフラッシュし、熱をまったく取り除かなくても温度は ${f(M.THR_T1 - M.THR_T2, 1)} K 下がります。（これらのエンタルピーは IIR の基準状態によるものです。別の基準で作られた表では、すべての値が一定量ずれて載っているだけなので、乾き度は同じになります。）</p>`,
    cam: { target: [ST.valve - 0.6, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'temps', look: {}, scene: 'valve',
    fig: "絞られる冷媒",
  },
  {
    kicker: '4.6', title: "混合室と熱交換器", sub: "流れが二つ以上あるとき",
    body: `
      <p class="lede"><b>混合室</b>は、複数の流れを一つにまとめます。シャワーの混合弁で温水と冷水が合わさるのがその例です。仕事がなく、（断熱されていれば）熱もないとき、エネルギーの式から、出ていくエンタルピーは入ってくるエンタルピーに等しくなります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_1h_1 + \dot m_2h_2 &= \dot m_3h_3 \\ \dot m_3 &= \dot m_1 + \dot m_2\end{aligned}`)}</div>
      <p><b>例。</b>${M.MIX.Tc} °C の冷水が ${M.MIX.mc} kg/s で流れ込みます。${M.MIX.T3} °C の流れにするには、${M.MIX.Th} °C の温水がどれだけ必要でしょうか。液体の水では <i>h</i> ≈ <i>c</i><i>T</i> + 定数なので、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_h(${M.MIX.Th} - ${M.MIX.T3}) &= \dot m_c(${M.MIX.T3} - ${M.MIX.Tc}) \\ \dot m_h &= \frac{(${M.MIX.mc})(${M.MIX.T3 - M.MIX.Tc})}{${M.MIX.Th - M.MIX.T3}} \\ &= ${f(M.MIX_MH, 2)}\ \text{kg/s}\end{aligned}`)}</div>
      <p>となり、${f(M.MIX_M3, 2)} kg/s が出てきます。温水の流れが放出する熱は、冷水の流れが受け取る熱にちょうど等しくなります。</p>
      <p><b>熱交換器</b>は、混ぜずに同じ熱のやり取りをします。流れは壁の両側を通ります。熱交換器全体を検査体積に選べば、検査面を横切る熱はありません。一方の流体だけを選べば、壁を通る熱が現れます。</p>
      <p><b>例。</b>${M.HX.mo} kg/s の油（<i>c</i> = ${f(M.HX.co, 1)} kJ/(kg·K)）が、${M.HX.Tw1} °C から ${M.HX.Tw2} °C に温まる水によって、${M.HX.To1} °C から ${M.HX.To2} °C まで冷やされます。油が放出する熱は <i>Q̇</i> = (${M.HX.mo})(${f(M.HX.co, 1)})(${M.HX.To1 - M.HX.To2}) = ${f(M.HX_Q, 0)} kW なので、水に必要な流量は <i>ṁ</i> = ${f(M.HX_Q, 0)}/((${M.HX.cw})(${M.HX.Tw2 - M.HX.Tw1})) = ${f(M.HX_MW, 2)} kg/s です。</p>`,
    cam: { target: [ST.mixer - 0.4, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'mbars', look: {}, scene: 'mixer',
    fig: "二つの流れが一つに",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  turbine: { text: "蒸気は何列もの曲がった羽根を押し、ロータを回します。圧力と温度は段ごとに下がるので、羽根は出口に向かって長くなります。", facts: () => [['in', `${T.P1 / 1000} MPa、${T.T1} °C`], ['out', `${T.P2} kPa、x = ${T.x2}`]] },
  shaft: { text: "仕事は軸を通って発電機へ出ていきます。定常流れでは、毎秒同じ動力です。", facts: () => [['w', `${f(M.W_T, 1)} kJ/kg`], ['Ẇ', `${f(M.POWER, 2)} MW`]] },
  steam: { text: `毎秒 ${T.m} kg の蒸気が、上の管から入り、排気口から出ます。定常流れでは、入る質量と同じだけが出ていきます。`, facts: () => [['ṁ', `${T.m} kg/s`]] },
  cs: { text: "タービンのまわりに描いた検査面。入口と出口で質量が横切り、軸が貫く所で仕事が横切ります。", facts: () => [['crossing', "質量、仕事"]] },
  hbars: { text: "キログラムごとに h₁ が入り、h₂ が出ていきます。熱の損失がなく、速さと高さの変化が小さければ、その差が軸仕事です。", facts: () => [['h₁', `${M.T_IN.h} kJ/kg`], ['h₂', `${f(M.H2, 1)} kJ/kg`], ["w = h₁ − h₂", `${f(M.W_T, 1)} kJ/kg`]] },
  pipe: { text: "直径が半分になる管：面積は四分の一。", facts: () => [['A₁', `${f(M.area(M.PIPE.d1) * 1e4, 3)} cm²`], ['A₂', `${f(M.area(M.PIPE.d2) * 1e4, 3)} cm²`]] },
  water: { text: "定常に流れる水。隣り合う玉の間の質量はどこでも同じで、水が速くなる所では玉の間隔が開きます。", facts: () => [['ṁ', `${f(M.MDOT, 3)} kg/s`], ['V̇', `${f(M.VDOT * 1000, 3)} L/s`]] },
  sections: { text: "二つの断面。毎秒、同じ質量が各断面を横切ります：ρV₁A₁ = ρV₂A₂。", facts: () => [['V₁', `${f(M.PIPE.V1, 1)} m/s`], ['V₂', `${f(M.V2, 1)} m/s`]] },
  inlet: { text: "検査体積へつながる管。圧力 P の流体で満たされています。", facts: () => [['P', "入口での流体の圧力"]] },
  cvbox: { text: "流体が流れ込む装置。検査面の内側にあります。", facts: () => [['boundary', "空間に固定"]] },
  plug: { text: "検査面を横切ろうとしている流体の塊。u、ke、pe を持ち込み、後ろの流体に押し込まれます。", facts: () => [["持ち込むエネルギー", "u + Pv + V²/2 + gz = h + V²/2 + gz"]] },
  imagpiston: { text: "上流の流体は、塊を押し込むピストンのように働きます。力 PA が塊の長さの分だけ働いて、仕事 PV になります。", facts: () => [["流れ仕事", "kg あたりの Pv"], ["300 K の空気", `${f(M.FLOWWORK, 1)} kJ/kg`]] },
  nozzle: { text: "断熱ノズル：仕事も熱もありません。運動エネルギーが増えると、エンタルピーが減ります。", facts: () => [["T₁ → T₂", `${M.NOZ.T1} → ${f(M.NOZ_T2, 1)} K`], ["V₁ → V₂", `${M.NOZ.V1} → ${M.NOZ.V2} m/s`]] },
  jet: { text: "ノズルが狭まると空気は速くなり、玉の間隔が開きます。", facts: () => [["Δke", `${f(M.NOZ_DKE, 1)} kJ/kg`]] },
  vcurve: { text: "ノズルに沿った空気の速さ。", facts: () => [['inlet', `${M.NOZ.V1} m/s`], ['exit', `${M.NOZ.V2} m/s`]] },
  tcurve: { text: "ノズルに沿った空気の温度。速さが上がると下がります：c_pΔT = −Δ(V²/2)。", facts: () => [['inlet', `${M.NOZ.T1} K`], ['exit', `${f(M.NOZ_T2, 1)} K`]] },
  valve: { text: "半開きの弁。冷媒は、仕事も熱のやり取りもなく、圧力を失いながら押し通されます。", facts: () => [['P', `${M.THR.P1} → ${M.THR.P2} kPa`], ['h', 'unchanged']] },
  r134a: { text: "入口は飽和液。弁を過ぎると圧力が飽和圧力より低くなり、一部が蒸気にフラッシュします。", facts: () => [['x₂', f(M.THR_X, 3)]] },
  temps: { text: "両側の温度。できた蒸気は、蒸発熱を残りの流体から奪います。", facts: () => [['T₁', `${f(M.THR_T1, 2)} °C`], ['T₂', `${f(M.THR_T2, 2)} °C`]] },
  chamber: { text: "二つの流れが混ざる断熱された室。仕事も熱もなく、入るエンタルピーと出るエンタルピーは等しい。", facts: () => [['outlet', `${M.MIX.T3} °C`]] },
  cold: { text: "冷たい流れ。", facts: () => [['ṁ', `${M.MIX.mc} kg/s`], ['T', `${M.MIX.Tc} °C`]] },
  hot: { text: "温かい流れ。混合後が 40 °C になるように量を決めます。", facts: () => [['ṁ', `${f(M.MIX_MH, 2)} kg/s`], ['T', `${M.MIX.Th} °C`]] },
  mixed: { text: "混合した流れ。二つの流量の和で、温度は二つの温度の間になります。", facts: () => [['ṁ', `${f(M.MIX_M3, 2)} kg/s`], ['T', `${M.MIX.T3} °C`]] },
  mbars: { text: "各流れの質量流量。出口は、その和を運びます。", facts: () => [["冷＋温", `${M.MIX.mc} + ${f(M.MIX_MH, 2)} = ${f(M.MIX_M3, 2)} kg/s`]] },
};
