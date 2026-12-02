// The chapter, page by page (engineering thermodynamics, chapter 4: mass and energy in control volumes): text on the
// left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const T = M.TURB, A = M.AIR;

export const PAGES = [
  {
    kicker: "第 4 章", title: "控制體積", sub: "流經各種裝置的質量與能量",
    body: `
      <p class="lede">多數工程裝置都有流體流過:渦輪機、壓縮機、泵、噴嘴、閥、熱交換器。要追著同一團流體穿過它們並不方便。改為在裝置外畫一個<b>控制體積</b>,計算穿過其表面的量就好。</p>
      <p>蒸汽以 ${T.P1 / 1000} MPa、${T.T1} °C 進入渦輪機,每秒 ${T.m} 公斤。它通過一排排葉片膨脹,推動葉片轉動,最後以 ${T.P2} kPa 的濕混合物離開。每公斤蒸汽帶入 ${f(M.H1, 1)} kJ 的焓,帶出 ${f(M.H2, 1)} kJ;相差的 ${f(M.W_T, 1)} kJ 透過軸以功的形式輸出。在 ${T.m} kg/s 下,這就是 ${f(M.POWER, 2)} MW。</p>
      <p>本章把質量與能量這兩條守恆定律推廣到開放系統。有了它們,每種常見裝置都只需一兩行代數式加上一張性質表就能解決。</p>`,
    cam: { target: [ST.turbine + 0.4, -0.4, 0], az: 6, el: 8, dist: 35 }, lit: 'hbars', look: {}, scene: 'turbine',
    fig: "蒸汽渦輪機",
  },
  {
    kicker: '4.1', title: "質量守恆", sub: "流進多少,就流出多少",
    body: `
      <p class="lede">質量不能被創造或消滅,所以對控制體積而言,內部質量的改變只來自流進與流出的量:</p>
      <div class="eq">${tex(String.raw`\dot m_\text{in} - \dot m_\text{out} = \frac{dm_\text{CV}}{dt}`)}</div>
      <p>流體以平均速率 <i>V</i>、密度 ρ 通過截面積 <i>A</i> 的橫截面,其<b>質量流率</b>為</p>
      <div class="eq">${tex(String.raw`\dot m = \rho V A = \frac{VA}{v}`)}</div>
      <p>而<b>體積流率</b>為 <i>V̇</i> = <i>VA</i>。多數裝置在<b>穩定流動</b>下運轉:內部不隨時間改變,所以 Σ<i>ṁ</i><sub>in</sub> = Σ<i>ṁ</i><sub>out</sub>。只有一個入口與一個出口時,ρ<sub>1</sub><i>V</i><sub>1</sub><i>A</i><sub>1</sub> = ρ<sub>2</sub><i>V</i><sub>2</sub><i>A</i><sub>2</sub>。</p>
      <p><b>例題。</b>水(ρ = ${M.RHO_W} kg/m³)以 ${f(M.PIPE.V1, 1)} m/s 流過直徑 ${M.PIPE.d1 * 100} cm 的管子,管子再縮窄到 ${M.PIPE.d2 * 100} cm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m &= (${M.RHO_W})(${f(M.PIPE.V1, 1)})\frac{\pi(${M.PIPE.d1})^2}{4} \\ &= ${f(M.MDOT, 3)}\ \text{kg/s} \\ V_2 &= V_1\frac{A_1}{A_2} = ${f(M.PIPE.V1, 1)}\left(\frac{${M.PIPE.d1 * 100}}{${M.PIPE.d2 * 100}}\right)^2 \\ &= ${f(M.V2, 1)}\ \text{m/s}\end{aligned}`)}</div>
      <p>直徑減半,面積就變成四分之一,所以水流速度變成四倍。液體幾乎不可壓縮,所以體積流率也守恆;氣體的密度會改變,守恆的只有質量流率。</p>`,
    cam: { target: [ST.mass - 0.5, -0.4, 0], az: 8, el: 12, dist: 24 }, lit: 'sections', look: {}, scene: 'mass',
    fig: "質量相等,流得更快",
  },
  {
    kicker: '4.2', title: "流動功與穩定流動能量方程式", sub: "為什麼會出現焓",
    body: `
      <p class="lede">流體不會自己進入控制體積:是它後面的流體把它推進去。這個推動就是功,稱為<b>流動功</b>。體積為 <i>V</i>、壓力為 <i>P</i> 的一團流體,被力 <i>PA</i> 推過距離 <i>L</i>,所以功是 <i>PAL</i> = <i>PV</i>,換成單位質量就是</p>
      <div class="eq">${tex(String.raw`w_\text{flow} = Pv`)}</div>
      <p>因此每公斤穿過表面的流體,除了帶進它的內能 <i>u</i>,還帶進 <i>Pv</i>,兩者合稱<b>焓</b> <i>h</i> = <i>u</i> + <i>Pv</i>,再加上它的動能與位能。對 ${M.FW.T} K 的空氣,<i>Pv</i> = <i>RT</i> = (${A.R})(${M.FW.T}) = ${f(M.FLOWWORK, 1)} kJ/kg。焓是描述流動物質最自然的性質,這就是性質表要列出它的原因。</p>
      <p>有了這些,一個只有一個入口與一個出口的穩定流動裝置,其能量守恆式為</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q - \dot W = \dot m\Big[&h_2 - h_1 + \frac{V_2^2 - V_1^2}{2} \\ &+ g(z_2 - z_1)\Big]\end{aligned}`)}</div>
      <p><i>Q̇</i> 是流入裝置的熱率,<i>Ẇ</i> 是它輸出的功率(軸功或電功)。換成單位質量,<i>q</i> − <i>w</i> = Δ<i>h</i> + Δke + Δpe。注意單位:<i>V</i>²/2 在 m²/s² 下是 J/kg,所以要除以 1000,才能與單位為 kJ/kg 的 <i>h</i> 相加。</p>
      <p>若裝置有多股流體,就對每個出口減去每個入口,把 <i>ṁθ</i> 加總,其中 θ = <i>h</i> + <i>V</i>²/2 + <i>gz</i>。</p>`,
    cam: { target: [ST.flow - 1.5, -0.4, 0], az: 10, el: 10, dist: 22 }, lit: 'imagpiston', look: {}, scene: 'flow',
    fig: "流動功",
  },
  {
    kicker: '4.3', title: "噴嘴與擴壓器", sub: "以焓換取速度",
    body: `
      <p class="lede"><b>噴嘴</b>以犧牲流體的壓力與焓為代價使流體加速;<b>擴壓器</b>則使流體減速並提高壓力。火箭、噴射引擎、水管與渦輪機的各級都會用到它們。</p>
      <p>沒有軸,所以 <i>Ẇ</i> = 0。流體通過得太快,來不及交換多少熱,所以 <i>Q̇</i> ≈ 0,而且 Δpe ≈ 0。動能正是重點,所以要保留:</p>
      <div class="eq">${tex(String.raw`h_1 + \frac{V_1^2}{2} = h_2 + \frac{V_2^2}{2}`)}</div>
      <p><b>例題。</b>空氣以 ${M.NOZ.T1} K、${M.NOZ.V1} m/s 進入絕熱噴嘴,以 ${M.NOZ.V2} m/s 離開。取 Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>,<i>c</i><sub>p</sub> = ${A.cp} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= T_1 - \frac{V_2^2 - V_1^2}{2c_p} \\ &= ${M.NOZ.T1} - \frac{${M.NOZ.V2}^2 - ${M.NOZ.V1}^2}{2(${Math.round(A.cp * 1000)})} \\ &= ${f(M.NOZ_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>空氣降溫 ${f(M.NOZ.T1 - M.NOZ_T2, 1)} K:它的焓減少了 ${f(M.NOZ_DKE, 1)} kJ/kg,正是動能增加的量。(注意 ${A.cp * 1000} 使用 J/(kg·K),以便與 m²/s² 配合。)</p>
      <p>亞音速噴嘴是收縮的,如這裡所示。超過音速後規則反轉,超音速噴嘴必須擴張,這就是火箭噴嘴在喉部之後呈鐘形的原因。</p>`,
    cam: { target: [ST.nozzle - 2.5, -0.3, 0], az: 0, el: 6, dist: 22 }, lit: 'tcurve', look: {}, scene: 'nozzle',
    fig: "空氣通過噴嘴",
  },
  {
    kicker: '4.4', title: "渦輪機與壓縮機", sub: "透過軸傳遞的功",
    body: `
      <p class="lede"><b>渦輪機</b>藉由旋轉的葉片從流動的流體中取出功:發電廠的蒸汽渦輪機、噴射引擎的燃氣渦輪機、水壩裡的水力渦輪機。<b>壓縮機</b>、<b>泵</b>與<b>風機</b>則相反,它們輸入軸功來提高流體的壓力。</p>
      <p>熱傳通常比軸功小得多,動能與位能的變化也是,所以對每一公斤而言</p>
      <div class="eq">${tex(String.raw`w_\text{out} = h_1 - h_2 \qquad w_\text{in} = h_2 - h_1`)}</div>
      <p><b>例題:渦輪機。</b>蒸汽以 ${T.P1 / 1000} MPa、${T.T1} °C 進入:由過熱蒸汽表查得 <i>h</i><sub>1</sub> = ${M.T_IN.h} kJ/kg。在 ${T.P2} kPa、乾度 ${T.x2} 離開:<i>h</i><sub>2</sub> = <i>h</i><sub>f</sub> + <i>xh</i><sub>fg</sub> = ${M.T_OUT.hf} + ${T.x2}(${M.T_OUT.hfg}) = ${f(M.H2, 1)} kJ/kg。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w &= ${M.T_IN.h} - ${f(M.H2, 1)} \\ &= ${f(M.W_T, 1)}\ \text{kJ/kg} \\ \dot W &= (${T.m})(${f(M.W_T, 1)}) = ${f(M.POWER * 1000, 0)}\ \text{kW} \\ &= ${f(M.POWER, 2)}\ \text{MW}\end{aligned}`)}</div>
      <p><b>例題:壓縮機。</b>空氣以 100 kPa、${M.COMP.T1} K 進入,以 ${M.COMP.T2} K 離開;<i>ṁ</i> = ${M.COMP.m} kg/s。於是 <i>w</i><sub>in</sub> = <i>c</i><sub>p</sub>(<i>T</i><sub>2</sub> − <i>T</i><sub>1</sub>) = (${A.cp})(${M.COMP.T2 - M.COMP.T1}) = ${f(M.W_C, 1)} kJ/kg,<i>Ẇ</i><sub>in</sub> = ${f(M.POWER_C, 1)} kW。</p>
      <p>這些出口狀態是否已達到最佳,是第二定律要回答的問題(第 6 章,等熵效率)。</p>`,
    cam: { target: [ST.turbine + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'shaft', look: {}, scene: 'turbine',
    fig: "蒸汽產生的功",
  },
  {
    kicker: '4.5', title: "節流閥", sub: "焓不變的壓降",
    body: `
      <p class="lede"><b>節流閥</b>是任何使流體壓力驟降的阻礙:半關的閥、多孔塞、細長的毛細管。它不做功,又小又快,所以幾乎不交換熱,動能的變化通常也很小。所以</p>
      <div class="eq">${tex(String.raw`h_2 = h_1`)}</div>
      <p>對理想氣體而言,<i>h</i> 不變就是 <i>T</i> 不變。但對接近飽和的液體,壓力下降會使一部分沸騰(也就是<b>閃化</b>),沸騰所需的能量來自流體本身,因此流體會大幅降溫。每台冰箱與冷氣機都靠這一點運作。</p>
      <p><b>例題。</b>R-134a 以飽和液體離開冷凝器,壓力 ${M.THR.P1} kPa(${f(M.THR_T1, 2)} °C,<i>h</i><sub>1</sub> = ${M.THR_H} kJ/kg),被節流到 ${M.THR.P2} kPa,此時 <i>T</i><sub>sat</sub> = ${f(M.THR_T2, 2)} °C,<i>h</i><sub>f</sub> = ${M.R120.hf},<i>h</i><sub>g</sub> = ${M.R120.hg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_2 &= \frac{h_2 - h_f}{h_g - h_f} \\ &= \frac{${M.THR_H} - ${M.R120.hf}}{${M.R120.hg} - ${M.R120.hf}} = ${f(M.THR_X, 3)}\end{aligned}`)}</div>
      <p>有三分之一閃化成蒸氣,溫度下降 ${f(M.THR_T1 - M.THR_T2, 1)} K,卻完全沒有移除任何熱。(這些焓值採用 IIR 參考狀態;採用其他參考狀態的表,每個值都會平移一個常數,所以乾度的結果相同。)</p>`,
    cam: { target: [ST.valve - 0.6, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'temps', look: {}, scene: 'valve',
    fig: "被節流的冷媒",
  },
  {
    kicker: '4.6', title: "混合室與熱交換器", sub: "不只一股流體",
    body: `
      <p class="lede"><b>混合室</b>把多股流體合為一股,就像淋浴龍頭裡的冷水與熱水。沒有功,而且(若有隔熱)沒有熱,能量方程式說明流出的焓等於流入的焓:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_1h_1 + \dot m_2h_2 &= \dot m_3h_3 \\ \dot m_3 &= \dot m_1 + \dot m_2\end{aligned}`)}</div>
      <p><b>例題。</b>${M.MIX.Tc} °C 的冷水以 ${M.MIX.mc} kg/s 流入。要加入多少 ${M.MIX.Th} °C 的熱水,才能得到 ${M.MIX.T3} °C 的水流?對液態水,<i>h</i> ≈ <i>c</i><i>T</i> + 常數,所以</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_h(${M.MIX.Th} - ${M.MIX.T3}) &= \dot m_c(${M.MIX.T3} - ${M.MIX.Tc}) \\ \dot m_h &= \frac{(${M.MIX.mc})(${M.MIX.T3 - M.MIX.Tc})}{${M.MIX.Th - M.MIX.T3}} \\ &= ${f(M.MIX_MH, 2)}\ \text{kg/s}\end{aligned}`)}</div>
      <p>於是流出 ${f(M.MIX_M3, 2)} kg/s。熱水流放出的熱,恰好就是冷水流吸收的熱。</p>
      <p><b>熱交換器</b>做同樣的交換但不混合:兩股流體分別在壁的兩側流過。選整個熱交換器作為控制體積,沒有熱穿過其表面;選其中一種流體,就會出現穿過壁的熱。</p>
      <p><b>例題。</b>${M.HX.mo} kg/s 的油(<i>c</i> = ${f(M.HX.co, 1)} kJ/(kg·K))由 ${M.HX.To1} °C 冷卻到 ${M.HX.To2} °C,水則由 ${M.HX.Tw1} °C 升溫到 ${M.HX.Tw2} °C。油放出 <i>Q̇</i> = (${M.HX.mo})(${f(M.HX.co, 1)})(${M.HX.To1 - M.HX.To2}) = ${f(M.HX_Q, 0)} kW,所以水需要 <i>ṁ</i> = ${f(M.HX_Q, 0)}/((${M.HX.cw})(${M.HX.Tw2 - M.HX.Tw1})) = ${f(M.HX_MW, 2)} kg/s。</p>`,
    cam: { target: [ST.mixer - 0.4, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'mbars', look: {}, scene: 'mixer',
    fig: "兩股合成一股",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  turbine: { text: "蒸汽推動一排排彎曲的葉片,使轉子轉動。它的壓力與溫度一級一級下降,所以葉片越靠近出口越長。", facts: () => [['in', `${T.P1 / 1000} MPa,${T.T1} °C`], ['out', `${T.P2} kPa,x = ${T.x2}`]] },
  shaft: { text: "功經由軸送到發電機。穩定流動:每秒的功率相同。", facts: () => [['w', `${f(M.W_T, 1)} kJ/kg`], ['Ẇ', `${f(M.POWER, 2)} MW`]] },
  steam: { text: `每秒有 ${T.m} kg 的蒸汽,從頂部管道進入,從排氣口流出。穩定流動:流出的質量與流入的相同。`, facts: () => [['ṁ', `${T.m} kg/s`]] },
  cs: { text: "繞著渦輪機畫出的控制面。質量在入口與出口穿過它;功則在軸穿出之處穿過。", facts: () => [['crossing', "質量、功"]] },
  hbars: { text: "每公斤帶入 h₁,帶出 h₂。若沒有熱損失,而且速度與高度的變化很小,兩者的差就是軸功。", facts: () => [['h₁', `${M.T_IN.h} kJ/kg`], ['h₂', `${f(M.H2, 1)} kJ/kg`], ["w = h₁ − h₂", `${f(M.W_T, 1)} kJ/kg`]] },
  pipe: { text: "管子縮窄到直徑的一半:面積變成四分之一。", facts: () => [['A₁', `${f(M.area(M.PIPE.d1) * 1e4, 3)} cm²`], ['A₂', `${f(M.area(M.PIPE.d2) * 1e4, 3)} cm²`]] },
  water: { text: "水穩定地流動。相鄰的珠子之間,各處的質量都相同;水加速的地方,珠子就拉開距離。", facts: () => [['ṁ', `${f(M.MDOT, 3)} kg/s`], ['V̇', `${f(M.VDOT * 1000, 3)} L/s`]] },
  sections: { text: "兩個橫截面。每秒穿過兩者的質量相同:ρV₁A₁ = ρV₂A₂。", facts: () => [['V₁', `${f(M.PIPE.V1, 1)} m/s`], ['V₂', `${f(M.V2, 1)} m/s`]] },
  inlet: { text: "通向控制體積的管子,裡面充滿壓力為 P 的流體。", facts: () => [['P', "流體在入口處的壓力"]] },
  cvbox: { text: "流體流入的裝置,位於它的控制面之內。", facts: () => [['boundary', "固定在空間中"]] },
  plug: { text: "一團即將穿過控制面的流體。它帶著 u、ke 與 pe 一起進入,並被後面的流體推進去。", facts: () => [["它帶進的能量", "u + Pv + V²/2 + gz = h + V²/2 + gz"]] },
  imagpiston: { text: "上游的流體就像一個活塞,以力 PA 推著這團流體走過它的長度:所做的功是 PV。", facts: () => [["流動功", "每公斤的 Pv"], ["300 K 的空氣", `${f(M.FLOWWORK, 1)} kJ/kg`]] },
  nozzle: { text: "絕熱噴嘴:沒有功,沒有熱。動能增加時,焓下降。", facts: () => [["T₁ → T₂", `${M.NOZ.T1} → ${f(M.NOZ_T2, 1)} K`], ["V₁ → V₂", `${M.NOZ.V1} → ${M.NOZ.V2} m/s`]] },
  jet: { text: "噴嘴變窄時,空氣加速;珠子被拉開。", facts: () => [["Δke", `${f(M.NOZ_DKE, 1)} kJ/kg`]] },
  vcurve: { text: "空氣沿著噴嘴的速度。", facts: () => [['inlet', `${M.NOZ.V1} m/s`], ['exit', `${M.NOZ.V2} m/s`]] },
  tcurve: { text: "空氣沿著噴嘴的溫度,隨速度上升而下降:c_pΔT = −Δ(V²/2)。", facts: () => [['inlet', `${M.NOZ.T1} K`], ['exit', `${f(M.NOZ_T2, 1)} K`]] },
  valve: { text: "一個半關的閥。冷媒擠過去,壓力下降,卻沒有做功,也沒有交換熱。", facts: () => [['P', `${M.THR.P1} → ${M.THR.P2} kPa`], ['h', 'unchanged']] },
  r134a: { text: "飽和液體進入。通過閥之後,它的壓力低於飽和壓力,所以有一部分閃化成蒸氣。", facts: () => [['x₂', f(M.THR_X, 3)]] },
  temps: { text: "兩側的溫度。形成的蒸氣從其餘的流體吸收汽化熱。", facts: () => [['T₁', `${f(M.THR_T1, 2)} °C`], ['T₂', `${f(M.THR_T2, 2)} °C`]] },
  chamber: { text: "一個隔熱的腔室,兩股流體在此混合。沒有功,也沒有熱:流入的焓等於流出的焓。", facts: () => [['outlet', `${M.MIX.T3} °C`]] },
  cold: { text: "冷的那一股。", facts: () => [['ṁ', `${M.MIX.mc} kg/s`], ['T', `${M.MIX.Tc} °C`]] },
  hot: { text: "熱的那一股,其流量的大小使混合後的溫度為 40 °C。", facts: () => [['ṁ', `${f(M.MIX_MH, 2)} kg/s`], ['T', `${M.MIX.Th} °C`]] },
  mixed: { text: "混合後的流體:兩股流量之和,溫度介於兩者之間。", facts: () => [['ṁ', `${f(M.MIX_M3, 2)} kg/s`], ['T', `${M.MIX.T3} °C`]] },
  mbars: { text: "每一股的質量流率:出口帶走兩者之和。", facts: () => [["冷 + 熱", `${M.MIX.mc} + ${f(M.MIX_MH, 2)} = ${f(M.MIX_M3, 2)} kg/s`]] },
};
