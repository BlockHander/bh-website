// Chapter 4, page by page: machines and surges in water systems (hydropower, turbines, pumps, cavitation at the
// inlet, water hammer). Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const PL = M.PLANT, PE = M.PELTON, OP = M.OP, NP = M.NPSH, HM = M.HAMMER;

export const PAGES = [
  {
    kicker: "第 4 章", title: "水泵、水輪機與湧壓", sub: "交換水頭的機器",
    body: `
      <p class="lede">水系統靠<b>水頭</b>運轉:單位重量水的能量,以水柱高度的公尺數表示。水輪機從水流中取走水頭,把它變成軸功;水泵則把水頭加進水流。兩者都遵守流體力學中的能量方程式,只是多了一個機械項。</p>
      <p>這張圖是一座水力發電廠:水庫比尾水高 ${PL.H} m,壓力水管把 ${f(PL.Q, 0)} m³/s 的水送往水輪機與發電機。</p>
      <p>這一章要估算這座電廠的規模、依水頭挑選合適的水輪機、找出水泵在管路系統上的運轉點、避免它的入口沸騰,並說明為什麼猛然關上閥門會讓水管爆裂。</p>`,
    cam: cam('dam', 22, { az: -10, el: 6 }), lit: 'plant', look: {}, scene: 'dam',
    fig: "一座水庫、一條壓力水管與一部水輪機",
  },
  {
    kicker: '4.1', title: "水力發電", sub: "P = ηρgQH",
    body: `
      <p class="lede">每秒有質量 ρ<i>Q</i> 的水落下水頭 <i>H</i>,釋出 ρ<i>gQH</i> 的位能。水輪機與發電機把其中一個比例 η 轉成電能:</p>
      <div class="eq">${tex(String.raw`P = \eta\,\rho g Q H`)}</div>
      <p>當 <i>H</i> = ${PL.H} m、<i>Q</i> = ${f(PL.Q, 0)} m³/s、η = ${PL.eta} 時:水提供 ${f(PL.Pin / 1e6, 2)} MW,電廠輸出 ${f(PL.P / 1e6, 2)} MW。全年運轉,約為 ${f(PL.year / 1000, 1)} GWh。</p>
      <p>水頭與流量可以互換:同樣的功率,可以由 ${f(PL.Q / 2, 0)} m³/s 流過 ${PL.H * 2} m,或由 ${PL.Q * 10} m³/s 流過 ${PL.H / 10} m 得到。現代大型水輪機的效率可超過 90%。</p>
      <p>嚴格來說,<i>H</i> 是<b>淨水頭</b>:總落差減去壓力水管中的摩擦損失(流體力學中的達西–魏斯巴赫公式),設計者會把它控制在幾個百分點之內。</p>`,
    cam: cam('dam', 20, { az: -6, el: 4, dx: 0.6 }), lit: 'head', look: {}, scene: 'dam',
    fig: "水輪機所用的水頭",
  },
  {
    kicker: '4.2', title: "水輪機與水頭", sub: "佩爾頓、法蘭西斯、卡普蘭",
    body: `
      <p class="lede">高水頭產生快速的水柱與小流量;低水頭則產生緩慢而龐大的流量。每種情況需要不同的轉輪:</p>
      <table class="data"><tr><th></th><th>適用</th><th>方式</th></tr>
        ${M.TURBINES.map(([n, w, h]) => `<tr><td>${n}</td><td>${w}</td><td>${h}</td></tr>`).join('')}</table>
      <p><b>佩爾頓水輪</b>把水頭變成自由水柱。在 ${PE.H} m 的水頭下,水柱以 ${tex.inline(String.raw`v = \sqrt{2gH}`)} = ${f(PE.v, 1)} m/s 射出。每個水斗幾乎把水柱反向折回;作用在它上面的力正比於 <i>v</i> − <i>u</i>,功率正比於 <i>u</i>(<i>v</i> − <i>u</i>),當水斗以水柱速度的一半運動時功率最大:</p>
      <div class="eq">${tex(String.raw`u = \frac{v}{2} = ${f(PE.u, 1)}\text{ m/s}`)}</div>
      <p>此時水離開水斗時幾乎沒有速度:它的能量全都留了下來。在半徑 ${PE.R} m 的水輪上,這相當於 ${f(PE.rpm, 0)} rpm。</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 0.3, xlabel: "水斗速度 u / 水柱速度 v", ylabel: "功率,u(v − u) / v²", label: "水斗功率與水斗速度的關係:一條拋物線,峰值在水柱速度的一半", h: 130,
        series: [{ pts: sample(r => r * (1 - r), 0, 1) }], marks: [[0.5, 0.25, "u = v/2", 6, -6]] })}</div>
      <p class="hintline">圖中的水輪轉得非常慢。</p>`,
    cam: cam('pelton', 15, { az: -8, el: 6 }), lit: 'jet', look: {}, scene: 'pelton',
    fig: "推動佩爾頓水輪的水柱",
  },
  {
    kicker: '4.3', title: "水泵與系統", sub: "曲線相交處",
    body: `
      <p class="lede">離心泵輸送的流量越大,給出的水頭越小:它的<b>水泵曲線</b>從關閉水頭開始下降。管路系統輸送的流量越大,需要的水頭越多:靜揚程加上摩擦與配件損失,後者按 <i>Q</i>² 增長:</p>
      <div class="eq">${tex(String.raw`H_\text{pump} = ${M.PUMP.H0} - ${M.PUMP.a}Q^2, \qquad H_\text{system} = ${M.SYS.z} + ${M.SYS.k}\,Q^2`)}</div>
      <p>水泵運轉在兩條曲線相交之處,即<b>運轉點</b>:<i>Q</i> = ${f(OP.Q, 3)} m³/s,<i>H</i> = ${f(OP.H, 1)} m。不可能在其他地方運轉:在任何其他流量下,水泵給出的水頭都會多於或少於管路所需,流量就會改變,直到兩者一致。</p>
      <p>部分關閉閥門會增加損失,使系統曲線變陡,運轉點向左上方滑動:流量減少,水頭增加。流量就是這樣被節流的,這也是它浪費能量的原因。</p>
      <p class="hintline">閥門稍微關小,再重新打開。</p>`,
    cam: cam('curves', 20, { az: -6, el: 4 }), lit: 'op', look: {}, scene: 'curves',
    fig: "水泵曲線、系統曲線與兩者相交處",
  },
  {
    kicker: '4.4', title: "入口處的空蝕", sub: "淨正吸水頭",
    body: `
      <p class="lede">從下方把水吸上來的水泵,會降低自己入口處的壓力。若壓力降到蒸氣壓,水就會在那裡沸騰,水泵發生空蝕,損失水頭並侵蝕葉輪(第 3 章)。入口處高於蒸氣壓的可用水頭就是 <b>NPSH</b>:</p>
      <div class="eq">${tex(String.raw`\mathrm{NPSH}_A = \frac{p_\text{atm} - p_v}{\rho g} - z_s - h_{L}`)}</div>
      <p>大氣提供 ${f(NP.atm)} m 水柱;20 °C 時的蒸氣壓占去 ${f(NP.vap, 3)} m。水泵位於集水池上方 ${NP.lift} m,吸入損失 ${NP.loss} m,所以 NPSH<sub>A</sub> = ${f(NP.avail)} m。製造商說這部水泵需要 NPSH<sub>R</sub> = ${f(NP.req, 1)} m,因此是安全的,但揚程最多只能到 ${f(NP.maxLift)} m。</p>
      <p>無論多強的吸入式水泵,都無法把冷水抬高超過約 ${f(NP.atm - NP.vap, 0)} m:真正在推水的是大氣。深井因此把水泵裝在井底。</p>`,
    cam: cam('npsh', 19, { az: -6, el: 4 }), lit: 'margin', look: {}, scene: 'npsh',
    fig: "吸入揚程與它的水頭預算",
  },
  {
    kicker: '4.5', title: "水錘", sub: "讓一柱水突然停住",
    body: `
      <p class="lede">在長管末端瞬間關上閥門,貼著閥門的水會立刻停住。這個「停」無法同時傳到管路的其餘部分:它以管內聲速 <i>a</i> 的壓力波往上游傳播,使壓力升高一個<b>儒可夫斯基</b>增量:</p>
      <div class="eq">${tex(String.raw`\Delta p = \rho\, a\, \Delta V, \qquad \Delta H = \frac{a\,\Delta V}{g}`)}</div>
      <p>對於以 ${HM.V} m/s 流動的水,在 <i>a</i> ≈ ${HM.a} m/s 的鋼製輸水幹管中(小於純水中的 ${HM.aWater} m/s,因為管壁會膨脹),Δ<i>p</i> = ${f(HM.dp / 1e6, 2)} MPa,約為 ${f(HM.atm, 0)} 大氣壓,或 ${f(HM.dH, 0)} m 的水頭。</p>
      <p>波在 <i>L</i>/<i>a</i> = ${f(HM.L / HM.a, 1)} s 後抵達水庫,反射成壓力下降,再傳回來:壓力以週期 4<i>L</i>/<i>a</i> = ${f(HM.period, 0)} s 振盪,直到摩擦使它衰減。若關閉時間比 2<i>L</i>/<i>a</i> = ${f(HM.tc, 0)} s 更長,洩壓波會在閥門關閉前傳回來,湧壓就比較小;這就是大閥門要緩慢關閉,以及系統設有調壓槽的原因。</p>
      <p class="hintline">圖中放慢為 ${HM.slow}×,且不計摩擦。</p>`,
    cam: cam('hammer', 25, { az: -6, el: 4 }), lit: 'surge', look: {}, scene: 'hammer',
    fig: "沿幹管上下傳播的壓力湧升",
  },
];

export const PLATES = {
  plant: { text: `水從水庫經壓力水管落向水輪機,再流出到尾水。發電機裝在水輪機的軸上。`,
    facts: () => [['Q', `${f(PL.Q, 0)} m³/s`], ['H', `${PL.H} m`], ['η', PL.eta], ['P', `${f(PL.P / 1e6, 2)} MW`]] },
  head: { text: `水頭是從一個自由液面到另一個自由液面的落差。每一公尺都值每立方公尺水 ρg = ${f(PL.rho * M.G, 0)} J。`,
    facts: () => [['ρgQH', `${f(PL.Pin / 1e6, 2)} MW`], ["× η", `${f(PL.P / 1e6, 2)} MW`], ["滿載運轉一年", `${f(PL.year / 1000, 1)} GWh`]] },
  wheel: { text: `水斗被一道脊分成兩半,脊把水柱分開,並把每一半折回。`,
    facts: () => [['buckets', PE.buckets], ["水斗速度 u", `${f(PE.u, 1)} m/s`], ['radius', `${PE.R} m`], ['rpm', f(PE.rpm, 0)]] },
  jet: { text: `噴嘴把全部水頭轉成速度(忽略它的微小損失)。`,
    facts: () => [['H', `${PE.H} m`], ["v = √(2gH)", `${f(PE.v, 2)} m/s`], ["½v² = gH", `${f(PE.v ** 2 / 2, 0)} J/kg`]] },
  pump: { text: `這部水泵的曲線:在各種流量下它給出的水頭。`,
    facts: () => [["關閉水頭", `${M.PUMP.H0} m`], ["在 0.05 m³/s 時", `${f(M.pumpH(0.05), 1)} m`], ["在 0.10 m³/s 時", `${f(M.pumpH(0.1), 1)} m`]] },
  system: { text: `管路所需的水頭:提升到上方水槽的揚程,加上按 Q² 增長的損失。`,
    facts: () => [["靜揚程", `${M.SYS.z} m`], ["k(閥門全開)", M.SYS.k], ["在 0.10 m³/s 時", `${f(M.sysH(0.1), 1)} m`]] },
  op: { text: `水泵與系統一致之處。節流會讓它沿著水泵曲線上移。`,
    facts: () => [['Q', `${f(OP.Q, 3)} m³/s`], ['H', `${f(OP.H, 1)} m`], ["當 k = 3000 時", `${f(M.operating(3000).Q, 3)} m³/s,${f(M.operating(3000).H, 1)} m`]] },
  suction: { text: `水泵位於集水池上方;大氣把水沿吸入管推上來送到它那裡。`,
    facts: () => [["揚程(本課)", `${NP.lift} m`], ["吸入損失", `${NP.loss} m`]] },
  margin: { text: `藍色長條是可用的 NPSH;紅線是水泵所需的值。把水泵抬高,長條就會縮短,直到發生空蝕。`,
    facts: () => [['(p_atm)/ρg', `${f(NP.atm, 3)} m`], ['p_v/ρg', `${f(NP.vap, 3)} m`], ["在 4 m 時的 NPSH_A", `${f(NP.avail, 2)} m`], ["最高安全揚程", `${f(NP.maxLift, 2)} m`]] },
  main: { text: `一條從水庫通到閥門的長鋼製幹管。閥門關閉前,水以 ${HM.V} m/s 流動。`,
    facts: () => [['L', `${HM.L} m`], ['a', `${HM.a} m/s`], ['V', `${HM.V} m/s`], ['L/a', `${f(HM.L / HM.a, 2)} s`]] },
  surge: { text: `紅線是沿管路的水頭變化。每個波前之後,水已經停止(或倒流);波前以 a 的速度傳遞這個消息。`,
    facts: () => [["ΔH = aV/g", `${f(HM.dH, 1)} m`], ["Δp = ρaV", `${f(HM.dp / 1e6, 3)} MPa`], ["週期 4L/a", `${f(HM.period, 1)} s`]] },
};
