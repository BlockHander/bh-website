// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const S = Object.fromEntries(M.STORES.map(s => [s.key, s]));

export const PAGES = [
  {
    kicker: "第 7 章", title: "气候与碳循环", sub: "是什么决定了地球的温度,又是什么改变了它",
    body: `
      <p class="lede">地球的气候由一种平衡决定:以阳光形式到达的能量,与以热的形式离开的能量。任何改变这一平衡的因素,从地球轨道的形状到大气中的气体,都会改变气候。</p>
      <p>图中展示了这种平衡。阳光射入;约 ${pc(M.ALBEDO)} 被直接反射回去;其余的使地面升温,地面再以红外辐射的形式放出热量。空气中的气体吸收了其中大部分红外辐射,并把一部分送回地面,使地表比没有这些气体时暖和得多。</p>
      <p>本章先算出能量收支,再追踪碳在大气、海洋、植物和岩石之间的流动,看看过去是什么改变了气候,读一读 1959 年以来的二氧化碳记录,最后讲科学家如何预测到 2100 年的气候。</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'infrared', look: {}, scene: 'budget',
    fig: "地球的能量收支",
  },
  {
    kicker: '7.1', title: "地球的能量收支", sub: "阳光输入、热量输出与温室效应",
    body: `
      <p class="lede">在地球所处的距离上,阳光向正对太阳的表面输送 ${k(M.SOLAR)} W/m²。地球用一个面积为 πR² 的圆盘接收阳光,却把它分摊到一个正在自转、面积为 4πR² 的球面上,所以整个表面上的平均值是四分之一:</p>
      <div class="eq">${tex(String.raw`\frac{${k(M.SOLAR)}\ \text{W/m}^2}{4} \approx ${k(M.INCOMING)}\ \text{W/m}^2`)}</div>
      <p><b>反射。</b>云、冰、雪和明亮的地面把其中约 ${pc(M.ALBEDO)} 反射回去(这就是地球的<b>反照率</b>)。其余的被吸收:</p>
      <div class="eq">${tex(String.raw`${k(M.INCOMING)} \times (1 - ${M.ALBEDO}) \approx ${k(M.ABSORBED)}\ \text{W/m}^2`)}</div>
      <p><b>辐射。</b>温暖的物体以 σT⁴ 的功率辐射能量(斯特藩–玻尔兹曼定律)。如果地球没有大气,它会一直升温,直到辐射出的能量恰好等于吸收的能量:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${k(M.ABSORBED)}}{${M.SIGMA.toExponential(2).replace('e-8', '')} \times 10^{-8}}\right)^{1/4} \approx ${k(M.T_BARE)}\ \text{K} \;(${k(M.toC(M.T_BARE))}\ ^\circ\text{C})`)}</div>
      <p><b>温室效应。</b>地球的平均表面温度约为 ${M.T_REAL} K(${k(M.toC(M.T_REAL))} °C),比这高出约 ${k(M.GREENHOUSE)} °C。阳光能穿过空气,但地面放出的红外辐射会被<b>温室气体</b>(水蒸气、二氧化碳、甲烷、一氧化二氮)吸收,它们再把其中一部分向下重新辐射(蓝色箭头)。地表不断升温,直到逸入太空的热量再次与吸收的阳光相等。</p>
      <p><b>失去平衡。</b>增加温室气体会多留住一点热量,所以地球现在吸收的能量略多于辐射的能量,平均接近 1 W/m²。这些额外能量中约 90% 进入了海洋。</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'backrad', look: {}, scene: 'budget',
    fig: "地球的能量收支",
  },
  {
    kicker: '7.2', title: "碳循环", sub: "碳储存在哪里,又如何流动",
    body: `
      <p class="lede">碳在<b>大气圈</b>、<b>生物圈</b>、<b>水圈</b>和<b>岩石圈</b>之间流动。图中把每个碳库画成一个立方体,体积与其中的碳量成比例(单位为十亿吨碳,GtC;IPCC AR6,取整)。</p>
      <table class="data">
        <tr><th>碳库</th><th>GtC</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.gtc.toLocaleString('en-US')}</td></tr>`).join('')}
      </table>
      <p><b>自然的流量很大,但是平衡的。</b>植物每年通过光合作用吸收约 ${M.NATURAL.photosynthesis} GtC,呼吸和分解又把差不多同样多的碳还回去。海洋每年吸收和释放大约 ${M.NATURAL.oceanSwap} GtC。在数百万年的时间里,岩石风化和碳酸盐壳体的埋藏把碳送入岩石圈,火山又把它送回来。</p>
      <p><b>人类增加了一条单向的流。</b>2023 年,燃烧化石燃料释放了 ${M.HUMAN.fossil} GtC(约 ${k(M.HUMAN.fossil * M.CO2_GTC)} 十亿吨二氧化碳),砍伐土地又多释放了 ${M.HUMAN.landUse} GtC(《2024 年全球碳预算》)。这 ${F(M.EMITTED)} GtC 去了哪里?</p>
      <table class="data">
        <tr><th>去向</th><th>GtC</th><th>占比</th></tr>
        <tr><td>留在空气中</td><td>${M.SINKS.air}</td><td>${pc(M.SINKS.air / M.EMITTED)}</td></tr>
        <tr><td>进入海洋</td><td>${M.SINKS.ocean}</td><td>${pc(M.SINKS.ocean / M.EMITTED)}</td></tr>
        <tr><td>进入陆地植物和土壤</td><td>${M.SINKS.land}</td><td>${pc(M.SINKS.land / M.EMITTED)}</td></tr>
      </table>
      <p>空气中每一个 ppm(百万分之一)的 CO₂,约相当于 ${M.PPM_GTC} GtC,所以留在空气中的 ${M.SINKS.air} GtC 使浓度升高了</p>
      <div class="eq">${tex(String.raw`\frac{${M.SINKS.air}\ \text{GtC}}{${M.PPM_GTC}\ \text{GtC/ppm}} \approx ${F(M.PPM_RISE)}\ \text{ppm}`)}</div>
      <p>海洋吸收的碳会形成碳酸:与工业化之前相比,表层海水的酸度已经增加了约 0.1 个 pH 单位,这使珊瑚和贝类更难构建它们的壳。</p>`,
    cam: { target: [ST.carbon - 0.6, 0.2, 0], az: 0, el: 8, dist: 43 }, lit: 'human', look: {}, scene: 'carbon',
    fig: "按比例画出的各个碳库",
  },
  {
    kicker: '7.3', title: "气候为何变化", sub: "轨道、太阳、火山与温室气体",
    body: `
      <p class="lede">任何改变地球吸收阳光量、或改变热量逸出量的因素,都会改变气候。这些原因起作用的时间尺度差别很大。</p>
      <p><b>地球的轨道</b>(数万到数十万年)。三种缓慢的周期,即<b>米兰科维奇周期</b>,改变阳光在各个季节和纬度上的分布(图中画得有所夸大):</p>
      <table class="data">
        <tr><th>周期</th><th>变化的内容</th><th>范围</th><th>约每隔</th></tr>
        ${M.MILANK.map(m => `<tr><td>${m.name}</td><td>${m.what}</td><td>${m.range}</td><td>${m.period.toLocaleString('en-US')} 年</td></tr>`).join('')}
      </table>
      <p>它们掌控着冰期的节奏。在约 ${k(M.LGM.kyr * 1000)} 年前的末次冰盛期,地球平均约冷 ${M.LGM.colder} °C,海平面约低 ${M.LGM.sea} m。南极冰中封存的空气显示,在 ${k(M.ICE_CORE.kyr * 1000)} 年间,CO₂ 在冰期的约 ${M.ICE_CORE.lo} ppm 与暖期的 ${M.ICE_CORE.hi} ppm 之间摆动。轨道引发了每一次变化,CO₂ 又把它放大:这就是一种反馈。</p>
      <p><b>太阳</b>(从数年到数十亿年)。在 11 年的太阳黑子周期里,它的输出变化约 0.1%。在数十亿年间,它已变亮了约 30%。</p>
      <p><b>火山</b>(一两年)。大规模喷发会把硫酸盐液滴送入平流层,反射阳光:1991 年皮纳图博火山喷发后,地球降温约 0.5 °C,持续了一年左右。</p>
      <p><b>板块与生命</b>(数百万年乃至更久)。大陆的移动改变洋流以及冰能堆积的地方;造山运动加快风化,从而消耗 CO₂。</p>
      <p><b>温室气体</b>(数十年到数千年)。自 1800 年代以来,人类活动造成的 CO₂ 和其他气体的增加,已成为变化的主要原因。</p>`,
    cam: { target: [ST.milank - 0.4, 0.4, 0], az: 0, el: 28, dist: 36 }, lit: 'tilt', look: {}, scene: 'milank',
    fig: "地球的轨道和地轴,缓慢变化",
  },
  {
    kicker: '7.4', title: "二氧化碳的记录", sub: "基林曲线,从 1959 年到现在",
    body: `
      <p class="lede">1958 年,查尔斯·大卫·基林开始在夏威夷的火山冒纳罗亚测量二氧化碳,那里远离城市和森林。测量延续至今(NOAA)。图中画出了这些数据。</p>
      <table class="data">
        <tr><th>年份</th><th>CO₂(ppm,年平均值)</th></tr>
        ${M.MLO.map(([y, p]) => `<tr><td>${y}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p><b>在上升,而且越来越快。</b>从 ${M.MLO[0][0]} 年到 ${M.MLO[2][0]} 年,CO₂ 上升了 ${F(M.RISE)} ppm:</p>
      <div class="eq">${tex(String.raw`\frac{${M.MLO[1][1]} - ${M.MLO[0][1]}}{${M.MLO[1][0] - M.MLO[0][0]}\ \text{yr}} \approx ${F(M.RATE_EARLY)}\ \tfrac{\text{ppm}}{\text{yr}}, \quad \frac{${M.MLO[2][1]} - ${M.MLO[1][1]}}{${M.MLO[2][0] - M.MLO[1][0]}\ \text{yr}} \approx ${F(M.RATE_LATE)}\ \tfrac{\text{ppm}}{\text{yr}}`)}</div>
      <p>工业化之前约为 ${M.PRE} ppm(来自冰芯),所以现在空气中的 CO₂ 多了约 ${pc(M.MLO[2][1] / M.PRE - 1)},比 ${k(M.ICE_CORE.kyr * 1000)} 年冰芯记录中的任何时期都高。</p>
      <p><b>每年的锯齿形变化。</b>每年春夏,北半球的森林生长,把 CO₂ 吸下去;每年秋冬,分解又把它释放出来。浓度在 5 月前后达到峰值,在 9 月前后降到低谷,摆动幅度约 ${2 * M.SEASON} ppm:这是地球在呼吸。</p>
      <p><b>我们怎么知道它来自化石燃料。</b>化石碳已有数百万年的历史,所以它的放射性碳-14 已经全部衰变掉了,而且植物形成它时偏好较轻的碳-12。随着 CO₂ 上升,空气中碳-14 和碳-13 所占的比例都在下降,正如燃烧化石碳所预测的那样。空气中的氧也在略微下降,因为燃烧要消耗氧。</p>`,
    cam: { target: [ST.keeling, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keeling',
    fig: "基林曲线",
  },
  {
    kicker: '7.5', title: "预测气候", sub: "模型、情景与它们的预测",
    body: `
      <p class="lede"><b>气候模型</b>把大气、海洋、冰和陆地划分成一个 3D 网格,并按时间逐步推进物理定律:能量、运动、水和碳。科学家让模型去模拟过去,再与实测结果对照,以此检验模型。</p>
      <p><b>已经发生的。</b>${M.OBS.span} 年,地球表面比 1850–1900 年约暖 ${M.OBS.warm} °C;从 1901 年到 2018 年,海平面上升了约 ${M.OBS.sea} m,原因是海水膨胀以及冰川和冰盖融化(IPCC AR6)。</p>
      <p><b>可能发生的。</b>未来主要取决于还会排放多少 CO₂,所以模型要在不同的<b>情景</b>下运行。到 2081–2100 年的升温最佳估计如下(见图;曲线为示意):</p>
      <table class="data">
        <tr><th>情景</th><th>排放</th><th>升温(°C)</th></tr>
        ${M.SSP.map(s => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.warm}</td></tr>`).join('')}
      </table>
      <p>每个估计都有一个范围,主要是因为云和其他反馈的响应强度还不确定。无论哪种情景,海平面都会持续上升几个世纪,因为深海在缓慢变暖,冰盖也在作出响应。</p>
      <p><b>使用预测。</b>预测帮助社区做规划:更高的海堤、适合更热夏天的作物、应对更长干旱的蓄水设施。2015 年的《巴黎协定》设定了目标:把升温控制在远低于 2 °C,并力争 1.5 °C(虚线)。</p>`,
    cam: { target: [ST.forecast, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'ssp585', look: {}, scene: 'forecast',
    fig: "三种未来下到 2100 年的升温",
  },
];

const B = () => [["入射,取平均", `${k(M.INCOMING)} W/m²`], ['absorbed', `${k(M.ABSORBED)} W/m²`]];
export const PLATES = {
  // 7.1
  earth: { text: "地球吸收阳光,并以红外辐射的形式把同样多的能量辐射出去。", facts: () => [...B(), ['surface', `${M.T_REAL} K(${k(M.toC(M.T_REAL))} °C)`]] },
  atmos: { text: "大气:对阳光几乎透明,但其中的温室气体会吸收红外辐射。", facts: () => [["它造成的升温", `约${k(M.GREENHOUSE)} °C`]] },
  disc: { text: "阳光落在地球的横截面上,即一个面积为 πR² 的圆盘,却分摊到整个球面 4πR² 上。", facts: () => [['sunlight', `${k(M.SOLAR)} W/m²`], ['average', `${k(M.INCOMING)} W/m²`]] },
  sunlight: { text: "到达地球的阳光。", facts: () => [["在地球处", `${k(M.SOLAR)} W/m²`]] },
  reflected: { text: "被直接反射回太空的阳光所占的份额:地球的反照率。", facts: () => [['albedo', pc(M.ALBEDO)], ['reflected', `${k(M.INCOMING - M.ABSORBED)} W/m²`]] },
  infrared: { text: "温暖的地表辐射出的红外辐射。达到平衡时,它带走的能量与地球吸收的一样多。", facts: () => [["无大气时", `${k(M.T_BARE)} K`]] },
  backrad: { text: "被温室气体吸收并向下重新辐射的红外辐射。它使地表更暖。", facts: () => [["温室效应造成的升温", `约${k(M.GREENHOUSE)} °C`]] },
  // 7.2
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}:一个碳库。`, facts: () => [['carbon', `${s.gtc.toLocaleString('en-US')} GtC`]] }])),
  natural: { text: "自然交换:光合作用与呼吸作用,以及海洋吸收和释放 CO₂。每一项大致都是平衡的。", facts: () => [['photosynthesis', `约 ${M.NATURAL.photosynthesis} GtC/年`], ["海洋 ⇄ 空气", `约 ${M.NATURAL.oceanSwap} GtC/年`]] },
  human: { text: "来自化石燃料和土地砍伐的碳。约一半留在空气中;其余被海洋和陆地吸收。", facts: () => [["释放量(2023)", `${F(M.EMITTED)} GtC`], ["留在空气中", pc(M.AIRBORNE)], ["CO₂ 上升", `${F(M.PPM_RISE)} ppm`]] },
  // 7.3
  sun3: { text: "太阳,位于地球椭圆轨道的一个焦点上。", facts: () => [] },
  ecc: { text: "偏心率:轨道有多扁。这里画得比实际可能出现的扁得多。", facts: () => [['range', M.MILANK[0].range], ['cycle', `约 ${M.MILANK[0].period.toLocaleString('en-US')} 年`]] },
  earth3: { text: "地球。它的四季来自地轴倾斜,而不是与太阳的距离。", facts: () => [] },
  tilt: { text: "黄赤交角:地轴的倾斜程度。倾角越大,夏天越热,冬天越冷。这里画得比它的变化幅度陡 5×。", facts: s => [["现在的倾角(图中)", `${M.tiltAt(s.c).toFixed(1)}°`], ['today', `${M.TILT.now}°`]] },
  prec: { text: "岁差:地轴缓慢地绕一个圆摆动,改变了地球最接近太阳时处于哪个季节。", facts: () => [['cycle', `约 ${M.MILANK[2].period.toLocaleString('en-US')} 年`]] },
  // 7.4
  trend: { text: "冒纳罗亚的年平均值(NOAA),用一条平滑曲线穿过其中三个年平均值。", facts: () => M.MLO.map(([y, p]) => [`${y}`, `${p} ppm`]) },
  keel: { text: "CO₂ 随季节的变化:冬天上升,夏天下降,年复一年地升高(季节性摆动为示意)。", facts: s => { const t = M.keelT(s.c); return [['year', `${Math.floor(t)}`], ['CO₂', `${M.co2(t).toFixed(0)} ppm`]]; } },
  // 7.5
  observed: { text: "自 1850–1900 年以来观测到的升温(已平滑,形状为示意)。", facts: () => [[M.OBS.span, `${M.OBS.warm} °C`]] },
  ...Object.fromEntries(M.SSP.map(s => [s.key, { text: `${s.name}: ${s.what}.`, facts: () => [["到 2081–2100 年的升温", `${s.warm} °C`]] }])),
  paris: { text: "《巴黎协定》的目标:远低于 2 °C,力争 1.5 °C。", facts: () => [] },
};
