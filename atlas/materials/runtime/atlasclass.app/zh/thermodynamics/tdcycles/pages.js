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
    kicker: "第 7 章", title: "动力循环与制冷循环", sub: "驱动世界的机器",
    body: `
      <p class="lede">世界上几乎所有的电力都来自让工质走一个循环:燃煤、核能和太阳能热发电厂用水和蒸汽,燃气轮机用空气和燃烧气体。汽车发动机的每个气缸每分钟要走成千上万个循环。冰箱和空调则让循环反向运行。</p>
      <p>前面几章提供了全部工具:性质表、各种设备的第一定律,以及第二定律的限制。本章把它们用到经典的<b>理想循环</b>上。每个循环都是去掉了不可逆因素的模型,因此分析简单,结论清楚:</p>
      <ul><li>活塞发动机的<b>奥托</b>循环和<b>狄塞尔</b>循环;</li><li>燃气轮机的<b>布雷顿</b>循环;</li><li>蒸汽发电厂的<b>朗肯</b>循环,图中所画的就是它;</li><li><b>蒸气压缩制冷</b>循环。</li></ul>
      <p>对每个循环,问的都是同样的问题:吸入多少热量,输出多少功,效率由什么决定。</p>`,
    cam: { target: [ST.rankine - 6.8, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'plant', look: {}, scene: 'rankine',
    fig: "一座蒸汽发电厂",
  },
  {
    kicker: '7.1', title: "奥托循环", sub: "理想的火花点火发动机",
    body: `
      <p class="lede">真实的发动机在空气中燃烧燃料并排出产物;<b>空气标准假设</b>把这一切换成一团定质量的空气,把它看作理想气体,让它走一个由内部可逆过程组成的闭合循环,燃烧看作吸热,排气看作放热。这里比热取常数,按室温取值(<i>c</i><sub>v</sub> = ${A.cv},<i>k</i> = ${A.k})。</p>
      <p>在汽油机里,火花点火极快,所以热量几乎是在体积不变的情况下加入的。<b>奥托循环</b>如下:</p>
      <ol><li><b>1→2</b> 等熵压缩;</li><li><b>2→3</b> 等容吸热;</li><li><b>3→4</b> 等熵膨胀,即做功冲程;</li><li><b>4→1</b> 等容放热。</li></ol>
      <p>它的效率只取决于<b>压缩比</b> <i>r</i> = <i>v</i><sub>1</sub>/<i>v</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Otto} = 1 - \frac{1}{r^{\,k-1}}`)}</div>
      <p><b>例题。</b><i>r</i> = ${M.OT.r},压缩开始时空气为 ${M.OT.P1} kPa、${M.OT.T1} K,加入 ${M.OT.qin} kJ/kg 的热量。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.OT.T1}(${M.OT.r})^{0.4} = ${f(O[1].T, 1)}\ \text{K} \\ T_3 &= T_2 + \frac{${M.OT.qin}}{${A.cv}} = ${f(O[2].T, 0)}\ \text{K} \\ T_4 &= T_3 / ${M.OT.r}^{0.4} = ${f(O[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.OT_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.OT_QOUT, 1)}}{${M.OT.qin}} = ${f(100 * M.OT_ETA, 1)}\%\end{aligned}`)}</div>
      <p>与 1 − 1/${M.OT.r}<sup>0.4</sup> 的预测一致。峰值压强为 ${f(O[2].P / 1000, 2)} MPa。<b>平均有效压强</b>是在一个冲程内能做同样功的恒定压强,等于 <i>w</i>/(<i>v</i><sub>1</sub> − <i>v</i><sub>2</sub>) = ${f(OT_MEP, 0)} kPa。</p>
      <p><i>r</i> 越高,效率越高,但燃料与空气的混合气会在火花点火之前自行着火(<b>爆震</b>),所以汽油机的压缩比限制在 8 到 12 左右。</p>`,
    cam: { target: [ST.otto - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'otLoop', look: {}, scene: 'otto',
    fig: "奥托循环",
  },
  {
    kicker: '7.2', title: "狄塞尔循环", sub: "压燃",
    body: `
      <p class="lede">柴油机只压缩空气,把它压得很热,在冲程顶部喷入的燃料会自行着火。燃料在活塞开始下行时燃烧,所以在理想的<b>狄塞尔循环</b>中,热量是在<b>等压</b>下加入的;其余三段与奥托循环相同。</p>
      <p>设<b>预胀比</b> <i>r</i><sub>c</sub> = <i>v</i><sub>3</sub>/<i>v</i><sub>2</sub>,它表示燃料燃烧期间活塞走了多远:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Diesel} = 1 - \frac{r_c^{\,k} - 1}{k\,(r_c - 1)\,r^{\,k-1}}`)}</div>
      <p>最后一个因子总是大于 1,所以在相同的 <i>r</i> 下,狄塞尔循环的效率低于奥托循环。但由于不必担心爆震,柴油机的 <i>r</i> 可取 12 到 24,最终效率反而更高。</p>
      <p><b>例题。</b><i>r</i> = ${M.DI.r},<i>r</i><sub>c</sub> = ${M.DI.rc},起始状态为 ${M.DI.P1} kPa、${M.DI.T1} K。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.DI.T1}(${M.DI.r})^{0.4} = ${f(D[1].T, 1)}\ \text{K} \\ T_3 &= r_c T_2 = ${f(D[2].T, 1)}\ \text{K} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.DI_QIN, 1)}\ \text{kJ/kg} \\ T_4 &= T_3 (r_c/r)^{0.4} = ${f(D[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.DI_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.DI_QOUT, 1)}}{${f(M.DI_QIN, 1)}} = ${f(100 * M.DI_ETA, 1)}\%\end{aligned}`)}</div>
      <p>公式给出同样的 ${f(100 * M.etaDiesel(M.DI.r, M.DI.rc), 1)}%。顶部的压强为 ${f(D[1].P / 1000, 2)} MPa,并在燃料燃烧期间保持不变。</p>`,
    cam: { target: [ST.diesel - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'diLoop', look: {}, scene: 'diesel',
    fig: "狄塞尔循环",
  },
  {
    kicker: '7.3', title: "布雷顿循环", sub: "燃气轮机与喷气发动机",
    body: `
      <p class="lede">燃气轮机是一台稳定流动的机器:压气机压缩空气,燃料在燃烧室里燃烧,高温燃气在涡轮中膨胀,涡轮既带动压气机,又通过同一根轴带动发电机或螺旋桨。把这个开口回路当作闭合回路来建模,就得到理想的<b>布雷顿循环</b>:</p>
      <ol><li><b>1→2</b> 等熵压缩;</li><li><b>2→3</b> 等压吸热;</li><li><b>3→4</b> 等熵膨胀;</li><li><b>4→1</b> 等压放热。</li></ol>
      <p>设<b>压力比</b> <i>r</i><sub>p</sub> = <i>P</i><sub>2</sub>/<i>P</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Brayton} = 1 - \frac{1}{r_p^{\,(k-1)/k}}`)}</div>
      <p><b>例题。</b><i>r</i><sub>p</sub> = ${M.BR.rp},进气温度 ${M.BR.T1} K,涡轮入口温度 ${M.BR.T3} K。每个设备都是第 4 章的稳定流动设备,<i>w</i> = Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.BR.T1}(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T2, 1)}\ \text{K} \\ T_4 &= ${M.BR.T3}/(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T4, 1)}\ \text{K} \\ w_C &= c_p(T_2 - T_1) = ${f(M.BR_WC, 1)}\ \text{kJ/kg} \\ w_T &= c_p(T_3 - T_4) = ${f(M.BR_WT, 1)}\ \text{kJ/kg} \\ w_\text{net} &= w_T - w_C = ${f(M.BR_W, 1)}\ \text{kJ/kg} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.BR_QIN, 1)}\ \text{kJ/kg} \\ \eta &= ${f(M.BR_W, 1)}/${f(M.BR_QIN, 1)} = ${f(100 * M.BR_ETA, 1)}\%\end{aligned}`)}</div>
      <p>空气流量为 ${M.BR.m} kg/s 时,装置输出 ${f(M.BR_POWER, 2)} MW。注意<b>回功比</b> <i>w</i><sub>C</sub>/<i>w</i><sub>T</sub> = ${f(100 * M.BR_BWR, 1)}%:涡轮产生的功有近一半直接送回了压气机。蒸汽装置的泵只占百分之几的零头。这就是燃气轮机需要效率极高的压气机和涡轮的原因,也是在它们出现之前燃气轮机并不实用的原因。</p>`,
    cam: { target: [ST.brayton - 1.5, 0, 0], az: 0, el: 8, dist: 42 }, lit: 'bwork', look: {}, scene: 'brayton',
    fig: "燃气轮机",
  },
  {
    kicker: '7.4', title: "朗肯循环", sub: "理想的蒸汽发电厂",
    body: `
      <p class="lede">蒸汽发电厂把液态水泵到高压,把它加热沸腾并过热,让蒸汽在汽轮机中膨胀,再凝结回液体。泵送液体几乎不耗功,这正是蒸气循环的巨大优势。理想的<b>朗肯循环</b>如下:</p>
      <ol><li><b>1→2</b> 等熵泵送;</li><li><b>2→3</b> 在锅炉中等压吸热;</li><li><b>3→4</b> 在汽轮机中等熵膨胀;</li><li><b>4→1</b> 在冷凝器中等压放热。</li></ol>
      <p><b>例题。</b>蒸汽以 ${M.RK.PH / 1000} MPa、${M.RK.T3} °C 进入汽轮机;冷凝器压强为 ${M.RK.PL} kPa。查表得:<i>h</i><sub>1</sub> = ${f(M.RK_H1, 2)},<i>h</i><sub>3</sub> = ${f(M.RK_H3, 1)} kJ/kg,<i>s</i><sub>3</sub> = ${M.RK_S3} kJ/(kg·K)。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_P &= v_1(P_2 - P_1) \\ &= (0.00101)(${M.RK.PH} - ${M.RK.PL}) \\ &= ${f(M.RK_WP, 2)}\ \text{kJ/kg} \\ x_4 &= \frac{s_3 - s_f}{s_{fg}} \\ &= \frac{${M.RK_S3} - 0.6492}{7.4996} = ${f(M.RK_X4, 4)} \\ h_4 &= 191.81 + (${f(M.RK_X4, 4)})(2392.1) \\ &= ${f(M.RK_H4, 1)}\ \text{kJ/kg} \\ q_\text{in} &= h_3 - h_2 = ${f(M.RK_QIN, 1)}\ \text{kJ/kg} \\ w_T &= h_3 - h_4 = ${f(M.RK_WT, 1)}\ \text{kJ/kg} \\ \eta &= \frac{w_T - w_P}{q_\text{in}} = \frac{${f(M.RK_W, 1)}}{${f(M.RK_QIN, 1)}} = ${f(100 * M.RK_ETA, 1)}\%\end{aligned}`)}</div>
      <p>流量为 ${M.RK.m} kg/s 时就是 ${f(M.RK_POWER, 1)} MW。在同样的最高和最低温度之间工作的卡诺热机,效率可达 ${f(100 * RK_CARNOT, 1)}%:大部分热量是在水温远低于 ${M.RK.T3} °C 时加入的。</p>
      <p>实际电厂用以下办法提高效率:<b>降低冷凝器压强</b>,<b>提高锅炉压强和过热温度</b>,在汽轮机中途对蒸汽<b>再热</b>,以及<b>回热</b>:用从汽轮机抽出的蒸汽预热给水。排气干度也很重要:低于约 90% 时,水滴会侵蚀汽轮机最后几级叶片。</p>`,
    cam: { target: [ST.rankine - 3.6, -0.2, 0], az: 0, el: 5, dist: 47 }, lit: 'rcycle', look: {}, scene: 'rankine',
    fig: "朗肯循环",
  },
  {
    kicker: '7.5', title: "蒸气压缩制冷", sub: "每台冰箱里的循环",
    body: `
      <p class="lede">把蒸气动力循环倒过来,再用一个便宜的阀门取代涡轮,就得到<b>理想蒸气压缩制冷循环</b>,几乎每台冰箱、空调和热泵里都是这种循环:</p>
      <ol><li><b>1→2</b> 饱和蒸气被等熵压缩,离开时成为过热蒸气;</li><li><b>2→3</b> 它在等压下冷凝,向室内放出热量;</li><li><b>3→4</b> 液体通过膨胀阀被<b>节流</b>,<i>h</i><sub>4</sub> = <i>h</i><sub>3</sub>,变成低温的液气混合物;</li><li><b>4→1</b> 它在等压下蒸发,从低温空间吸热。</li></ol>
      <p><b>例题。</b>R-134a 在 ${M.VC.PL / 1000} 与 ${M.VC.PH / 1000} MPa 之间运行,流量 ${M.VC.m} kg/s。查 R-134a 表:<i>h</i><sub>1</sub> = ${M.VC.PL / 1000} MPa 下的 <i>h</i><sub>g</sub> = ${M.VC_H1} kJ/kg;在 ${M.VC.PH / 1000} MPa、<i>s</i><sub>2</sub> = <i>s</i><sub>1</sub> 时,<i>h</i><sub>2</sub> = ${M.VC_H2} kJ/kg;<i>h</i><sub>3</sub> = ${M.VC.PH / 1000} MPa 下的 <i>h</i><sub>f</sub> = ${M.VC_H3} kJ/kg = <i>h</i><sub>4</sub>。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q_L &= \dot m (h_1 - h_4) \\ &= ${M.VC.m}(${f(M.VC_H1 - M.VC_H4, 2)}) = ${f(M.VC_QL, 2)}\ \text{kW} \\ \dot W_\text{in} &= \dot m (h_2 - h_1) \\ &= ${M.VC.m}(${f(M.VC_H2 - M.VC_H1, 2)}) = ${f(M.VC_W, 2)}\ \text{kW} \\ \dot Q_H &= \dot m (h_2 - h_3) = ${f(M.VC_QH, 2)}\ \text{kW} \\ \text{COP}_R &= \frac{${f(M.VC_QL, 2)}}{${f(M.VC_W, 2)}} = ${f(M.VC_COP, 2)}\end{aligned}`)}</div>
      <p>在制冷剂自身的两个温度 ${f(M.VC_T1, 1)} °C 和 ${f(M.VC_T3, 1)} °C 之间工作的可逆制冷机,可达 ${f(VC_CARNOT, 2)}。理想循环相对卡诺循环的损失出在节流阀和离开压缩机的过热蒸气上;节流阀之所以保留,是因为用涡轮去回收那一点点功,花费远比节省的多。</p>
      <p>这里的焓采用 IIR 参考状态(0 °C 饱和液体的 <i>h</i> = 200 kJ/kg)。采用其他参考状态的表会把每个 <i>h</i> 平移同一个常数,所以上面每个差值都不变。</p>`,
    cam: { target: [ST.vcr - 3.1, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'vbars', look: {}, scene: 'vcr',
    fig: "冰箱的循环",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pvPlates = (key, S, legs, run, extra) => ({
  [`${key}Gas`]: { text: "一千克空气,代表燃料与空气的混合气和排出的废气:这就是空气标准模型。", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ['v', `${f(st.v, 3)} m³/kg`]]; } },
  [`${key}Piston`]: { text: "活塞在下止点(体积最大)和上止点(体积最小)之间运动。", facts: () => [["v₁ / v₂", f(S[0].v / S[1].v, 0)]] },
  [`${key}Heat`]: { text: "吸入的热量代表燃烧;放出的热量代表排气。", facts: s => [['now', ['compressing', "吸收的热量", 'expanding', "放出的热量"][M.cycleAt(legs, s.c, run).i]]] },
  [`${key}Work`]: { text: "P–v 图上循环所围的面积就是每个循环的净功。", facts: () => extra.work },
  [`${key}Now`]: { text: "此刻的状态,按顺时针方向走。", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`]]; } },
  [`${key}Loop`]: { text: extra.loop, facts: () => S.map((st, i) => [`state ${i + 1}`, `${st.T.toFixed(0)} K, ${st.P.toFixed(0)} kPa`]) },
});

export const PLATES = {
  ...pvPlates('ot', O, M.OT_LEGS, M.OT.run, { loop: "奥托循环:压缩、等容吸热、膨胀、等容放热。", work: [['w_net', `${f(M.OT_W, 1)} kJ/kg`], ['η', `${f(100 * M.OT_ETA, 1)}%`]] }),
  ...pvPlates('di', D, M.DI_LEGS, M.DI.run, { loop: "狄塞尔循环:与奥托循环相似,但热量是在等压下加入的。", work: [['w_net', `${f(M.DI_W, 1)} kJ/kg`], ['η', `${f(100 * M.DI_ETA, 1)}%`]] }),
  compressor: { text: "一台轴流压气机,把压强提高到十倍。理想情况下是等熵的。", facts: () => [['T₂', `${f(M.BR_T2, 1)} K`], ['w_C', `${f(M.BR_WC, 1)} kJ/kg`]] },
  combustor: { text: "燃料在压缩后的空气中近似等压燃烧。", facts: () => [['q_in', `${f(M.BR_QIN, 1)} kJ/kg`], ['T₃', `${M.BR.T3} K`]] },
  turbine: { text: "高温燃气在涡轮中膨胀,压强回到大气压。", facts: () => [['T₄', `${f(M.BR_T4, 1)} K`], ['w_T', `${f(M.BR_WT, 1)} kJ/kg`]] },
  shaft: { text: "一根轴:涡轮带动压气机,剩下的功带动发电机。", facts: () => [["回功比", `${f(100 * M.BR_BWR, 1)}%`], ["净功率", `${f(M.BR_POWER, 2)} MW`]] },
  airflow: { text: "空气被吸入、压缩、加热并排出。理想循环用一个等压放热过程把回路闭合起来。", facts: () => [['ṁ', `${M.BR.m} kg/s`]] },
  bwork: { text: "涡轮功、压气机功(从涡轮取回)以及剩下的净功。", facts: () => [['w_T', `${f(M.BR_WT, 1)}`], ['w_C', `${f(M.BR_WC, 1)}`], ['w_net', `${f(M.BR_W, 1)} kJ/kg`]] },
  plant: { text: "蒸汽发电厂是一个回路:同一份水周而复始地流动。", facts: () => [['ṁ', `${M.RK.m} kg/s`], ["净功率", `${f(M.RK_POWER, 1)} MW`]] },
  boiler: { text: "锅炉把压缩液体加热、沸腾,再使蒸汽过热,全程都在 3 MPa 下进行。", facts: () => [['q_in', `${f(M.RK_QIN, 1)} kJ/kg`], ["沸腾温度", `${M.RK_TB} °C`]] },
  rturbine: { text: "汽轮机把蒸汽膨胀到冷凝器压强,理想情况下熵保持不变。", facts: () => [['w_T', `${f(M.RK_WT, 1)} kJ/kg`], ["出口干度", f(M.RK_X4, 4)]] },
  condenser: { text: "冷凝器把湿蒸汽重新变回液体,把热量放给冷却水。", facts: () => [['q_out', `${f(M.RK_QOUT, 1)} kJ/kg`], ['T', `${f(M.RK_T1, 2)} °C`]] },
  pump: { text: "泵把液体升压到锅炉压强。液体体积小,所以这很省功。", facts: () => [['w_P', `${f(M.RK_WP, 2)} kJ/kg`]] },
  rflows: { text: "锅炉吸热,汽轮机输出功,冷凝器放热,泵输入少许功。", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`]] },
  rdome: { text: "水的 T–s 图,温度以开尔文为单位。", facts: () => [["临界点", "647.1 K"]] },
  rcycle: { text: "T–s 图上的理想朗肯循环。泵所在的一段太短,看不出来;加热沿着液线进行,沸腾横穿饱和域,过热沿 3 MPa 等压线上升,汽轮机则笔直下降。", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`], ["卡诺循环,同样的 T 范围", `${f(100 * RK_CARNOT, 1)}%`]] },
  rnow: { text: "水此刻的状态,绕循环一周。", facts: () => [['loop', "泵 → 锅炉 → 汽轮机 → 冷凝器"]] },
  vloop: { text: "R-134a 在四个部件中循环流动。", facts: () => [['ṁ', `${M.VC.m} kg/s`]] },
  vcomp: { text: "压缩机吸入饱和蒸气,在冷凝器压强下送出过热蒸气。", facts: () => [["h₁ → h₂", `${M.VC_H1} → ${M.VC_H2} kJ/kg`], ['Ẇ', `${f(M.VC_W, 2)} kW`]] },
  vcond: { text: "冷凝器盘管,通常在冰箱背面,把热量排到厨房里。", facts: () => [['Q̇_H', `${f(M.VC_QH, 2)} kW`]] },
  valve: { text: "膨胀阀或毛细管:一种节流装置,所以焓不变,而压强和温度下降。", facts: () => [['h', `${M.VC_H3} kJ/kg`], ["节流后的干度", f(M.VC_X4, 3)]] },
  vevap: { text: "蒸发器位于冷藏空间内:制冷剂沸腾并吸热。", facts: () => [['Q̇_L', `${f(M.VC_QL, 2)} kW`], ['T', `${f(M.VC_T1, 2)} °C`]] },
  vbars: { text: "吸收的热量加上压缩机功率,等于放出的热量。", facts: () => [['COP_R', f(M.VC_COP, 2)], ["卡诺极限", f(VC_CARNOT, 2)]] },
};
