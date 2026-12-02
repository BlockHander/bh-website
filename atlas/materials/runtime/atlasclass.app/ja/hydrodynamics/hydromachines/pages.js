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
    kicker: "第4章", title: "ポンプ、水車、サージ", sub: "落差をやりとりする機械",
    body: `
      <p class="lede">水のシステムは<b>水頭</b>で動きます。水頭とは、単位重量あたりのエネルギーで、水の高さ（メートル）で表します。水車は流れから水頭を取り出して軸の仕事に変え、ポンプは水頭を加えます。どちらも、流体の章のエネルギー式に機械の項を加えたものに従います。</p>
      <p>図は水力発電所です。放水位より ${PL.H} m 高い貯水池と、${f(PL.Q, 0)} m³/s の水を水車と発電機へ落とす水圧管が描かれています。</p>
      <p>この章では、その発電所の出力を見積もり、落差に合った水車を選び、ポンプが管路系のどこで運転されるかを求め、吸込口で水が沸騰しないようにし、弁を急に閉じると管が破裂しうる理由を示します。</p>`,
    cam: cam('dam', 22, { az: -10, el: 6 }), lit: 'plant', look: {}, scene: 'dam',
    fig: "貯水池、水圧管、水車",
  },
  {
    kicker: '4.1', title: "水力", sub: "P = ηρgQH",
    body: `
      <p class="lede">毎秒、質量 ρ<i>Q</i> の水が落差 <i>H</i> を落ち、位置エネルギー ρ<i>gQH</i> を手放します。水車と発電機は、そのうち割合 η を電気に変えます。</p>
      <div class="eq">${tex(String.raw`P = \eta\,\rho g Q H`)}</div>
      <p><i>H</i> = ${PL.H} m、<i>Q</i> = ${f(PL.Q, 0)} m³/s、η = ${PL.eta} のとき、水がもつ出力は ${f(PL.Pin / 1e6, 2)} MW、発電所が実際に出すのは ${f(PL.P / 1e6, 2)} MW です。1年間運転すると、約 ${f(PL.year / 1000, 1)} GWh になります。</p>
      <p>落差と流量はトレードオフです。同じ出力は、${f(PL.Q / 2, 0)} m³/s を ${PL.H * 2} m で、または ${PL.Q * 10} m³/s を ${PL.H / 10} m で得られます。大型の最新の水車は、90%を超える効率に達します。</p>
      <p>厳密には <i>H</i> は<b>有効落差</b>で、総落差から水圧管の摩擦損失（流体の章のダルシー・ワイスバッハの式）を引いたものです。設計者はこれを数パーセントに抑えます。</p>`,
    cam: cam('dam', 20, { az: -6, el: 4, dx: 0.6 }), lit: 'head', look: {}, scene: 'dam',
    fig: "水車が使う落差",
  },
  {
    kicker: '4.2', title: "水車と落差", sub: "ペルトン、フランシス、カプラン",
    body: `
      <p class="lede">高い落差では噴流は速く流量は少なく、低い落差では流れは遅く非常に大きくなります。それぞれに適したランナーがあります。</p>
      <table class="data"><tr><th></th><th>適する条件</th><th>しくみ</th></tr>
        ${M.TURBINES.map(([n, w, h]) => `<tr><td>${n}</td><td>${w}</td><td>${h}</td></tr>`).join('')}</table>
      <p><b>ペルトン水車</b>は落差を自由噴流に変えます。${PE.H} m の落差で、噴流は ${tex.inline(String.raw`v = \sqrt{2gH}`)} = ${f(PE.v, 1)} m/s で出ます。各バケットは噴流をほぼ折り返し、バケットにはたらく力は <i>v</i> − <i>u</i> に、動力は <i>u</i>(<i>v</i> − <i>u</i>) に比例します。これはバケットが噴流の半分の速さで動くとき最大になります。</p>
      <div class="eq">${tex(String.raw`u = \frac{v}{2} = ${f(PE.u, 1)}\text{ m/s}`)}</div>
      <p>このとき水はほとんど速さを残さずにバケットを離れます。エネルギーはすべて水車に渡されたのです。半径 ${PE.R} m なら、それは ${f(PE.rpm, 0)} rpm です。</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 0.3, xlabel: "バケット速度 u / 噴流速度 v", ylabel: "動力、u(v − u) / v²", label: "バケット速度に対するバケットへの動力：噴流速度の半分で頂点をもつ放物線", h: 130,
        series: [{ pts: sample(r => r * (1 - r), 0, 1) }], marks: [[0.5, 0.25, "u = v/2", 6, -6]] })}</div>
      <p class="hintline">水車はとてもゆっくり回して見せています。</p>`,
    cam: cam('pelton', 15, { az: -8, el: 6 }), lit: 'jet', look: {}, scene: 'pelton',
    fig: "ペルトン水車を回す噴流",
  },
  {
    kicker: '4.3', title: "ポンプと管路系", sub: "曲線が交わる所",
    body: `
      <p class="lede">遠心ポンプは、送る流量が多いほど出せる水頭が小さくなります。<b>ポンプ曲線</b>は締切水頭から下がっていきます。管路系は、運ぶ流量が多いほど多くの水頭を必要とします。静的な揚程に、<i>Q</i>² に比例して増える摩擦損失と継手損失が加わります。</p>
      <div class="eq">${tex(String.raw`H_\text{pump} = ${M.PUMP.H0} - ${M.PUMP.a}Q^2, \qquad H_\text{system} = ${M.SYS.z} + ${M.SYS.k}\,Q^2`)}</div>
      <p>ポンプは二つの曲線が交わる点、<b>運転点</b>で動きます。<i>Q</i> = ${f(OP.Q, 3)} m³/s、<i>H</i> = ${f(OP.H, 1)} m です。ほかの点はありえません。ほかの流量では、ポンプが出す水頭は管路が必要とする水頭より多いか少ないかになり、両者が一致するまで流量が変わります。</p>
      <p>弁を少し閉じると損失が増え、管路系曲線が急になり、運転点は左上へ動きます。流量は減り、水頭は増えます。これが流量の絞り調整で、エネルギーを無駄にする理由です。</p>
      <p class="hintline">弁は少し閉じて、また開きます。</p>`,
    cam: cam('curves', 20, { az: -6, el: 4 }), lit: 'op', look: {}, scene: 'curves',
    fig: "ポンプ曲線、管路系曲線と、その交点",
  },
  {
    kicker: '4.4', title: "吸込口でのキャビテーション", sub: "有効吸込ヘッド",
    body: `
      <p class="lede">水を下から吸い上げるポンプは、自分の吸込口の圧力を下げます。それが蒸気圧まで下がると、そこで水が沸騰してポンプはキャビテーションを起こし、水頭を失って羽根車を傷めます（3章）。吸込口で蒸気圧より上にある水頭が <b>NPSH</b> です。</p>
      <div class="eq">${tex(String.raw`\mathrm{NPSH}_A = \frac{p_\text{atm} - p_v}{\rho g} - z_s - h_{L}`)}</div>
      <p>大気は水柱 ${f(NP.atm)} m を支え、20 °C の蒸気圧が ${f(NP.vap, 3)} m を取ります。ポンプが吸込み槽より ${NP.lift} m 上にあり、吸込側の損失が ${NP.loss} m なら、NPSH<sub>A</sub> = ${f(NP.avail)} m です。メーカーによれば、このポンプは NPSH<sub>R</sub> = ${f(NP.req, 1)} m を必要とするので安全ですが、それは揚程が ${f(NP.maxLift)} m までのときだけです。</p>
      <p>どんなに強力な吸込ポンプでも、冷たい水を約 ${f(NP.atm - NP.vap, 0)} m より高くは吸い上げられません。押しているのは大気だからです。深い井戸では、ポンプを底に置きます。</p>`,
    cam: cam('npsh', 19, { az: -6, el: 4 }), lit: 'margin', look: {}, scene: 'npsh',
    fig: "吸込み揚程と水頭の収支",
  },
  {
    kicker: '4.5', title: "水撃", sub: "水の柱を止める",
    body: `
      <p class="lede">長い管の端で弁を瞬時に閉じると、弁に当たった水はぴたりと止まります。その停止は管のほかの部分には一度に伝わりません。圧力波として、管内の音速 <i>a</i> で上流へ進み、<b>ジューコフスキー</b>の圧力上昇を生みます。</p>
      <div class="eq">${tex(String.raw`\Delta p = \rho\, a\, \Delta V, \qquad \Delta H = \frac{a\,\Delta V}{g}`)}</div>
      <p>水が ${HM.V} m/s で流れる鋼管の本管で <i>a</i> ≈ ${HM.a} m/s（水だけの ${HM.aWater} m/s より小さいのは、管壁が伸びるため）なら、Δ<i>p</i> = ${f(HM.dp / 1e6, 2)} MPa、約 ${f(HM.atm, 0)} 気圧、水頭にして ${f(HM.dH, 0)} m です。</p>
      <p>波は <i>L</i>/<i>a</i> = ${f(HM.L / HM.a, 1)} s後に貯水池へ届き、圧力の低下となって反射して戻ってきます。圧力は周期 4<i>L</i>/<i>a</i> = ${f(HM.period, 0)} s で、摩擦で減衰するまで振動します。2<i>L</i>/<i>a</i> = ${f(HM.tc, 0)} s より遅く閉じれば、弁が閉じきる前に解放波が戻るので、サージは小さくなります。大きな弁がゆっくり閉じるのも、システムにサージタンクがあるのも、そのためです。</p>
      <p class="hintline">実際より ${HM.slow}× ゆっくり、摩擦なしで表示しています。</p>`,
    cam: cam('hammer', 25, { az: -6, el: 4 }), lit: 'surge', look: {}, scene: 'hammer',
    fig: "本管を駆け上がる圧力サージ",
  },
];

export const PLATES = {
  plant: { text: `水は貯水池から水圧管を通って水車へ落ち、放水位へ出ていきます。発電機は水車の軸に載っています。`,
    facts: () => [['Q', `${f(PL.Q, 0)} m³/s`], ['H', `${PL.H} m`], ['η', PL.eta], ['P', `${f(PL.P / 1e6, 2)} MW`]] },
  head: { text: `水頭は、一方の自由水面からもう一方までの落差です。その1メートルごとに、水1立方メートルあたり ρg = ${f(PL.rho * M.G, 0)} J の価値があります。`,
    facts: () => [['ρgQH', `${f(PL.Pin / 1e6, 2)} MW`], ["× η", `${f(PL.P / 1e6, 2)} MW`], ["全出力で1年間", `${f(PL.year / 1000, 1)} GWh`]] },
  wheel: { text: `バケットは、噴流を二つに分けて各半分を折り返す稜線で二分されています。`,
    facts: () => [['buckets', PE.buckets], ["バケット速度 u", `${f(PE.u, 1)} m/s`], ['radius', `${PE.R} m`], ['rpm', f(PE.rpm, 0)]] },
  jet: { text: `ノズルは水頭のすべてを速さに変えます（小さな損失は無視）。`,
    facts: () => [['H', `${PE.H} m`], ["v = √(2gH)", `${f(PE.v, 2)} m/s`], ["½v² = gH", `${f(PE.v ** 2 / 2, 0)} J/kg`]] },
  pump: { text: `このポンプの曲線：各流量で出せる水頭。`,
    facts: () => [["締切水頭", `${M.PUMP.H0} m`], ["0.05 m³/s のとき", `${f(M.pumpH(0.05), 1)} m`], ["0.10 m³/s のとき", `${f(M.pumpH(0.1), 1)} m`]] },
  system: { text: `管路が必要とする水頭：上のタンクまでの揚程に、Q² で増える損失を加えたもの。`,
    facts: () => [["静的揚程", `${M.SYS.z} m`], ["k（弁全開）", M.SYS.k], ["0.10 m³/s のとき", `${f(M.sysH(0.1), 1)} m`]] },
  op: { text: `ポンプと管路系が一致する点。絞ると、ポンプ曲線に沿って上へ動きます。`,
    facts: () => [['Q', `${f(OP.Q, 3)} m³/s`], ['H', `${f(OP.H, 1)} m`], ["k = 3000 のとき", `${f(M.operating(3000).Q, 3)} m³/s、${f(M.operating(3000).H, 1)} m のとき`]] },
  suction: { text: `ポンプは吸込み槽より上にあり、大気が水を吸込管を通してポンプまで押し上げます。`,
    facts: () => [["揚程（レッスン）", `${NP.lift} m`], ["吸込損失", `${NP.loss} m`]] },
  margin: { text: `青い棒が有効 NPSH、赤い線がポンプの必要値です。ポンプを上げると棒が縮み、ついにキャビテーションを起こします。`,
    facts: () => [['(p_atm)/ρg', `${f(NP.atm, 3)} m`], ['p_v/ρg', `${f(NP.vap, 3)} m`], ["4 m のときの NPSH_A", `${f(NP.avail, 2)} m`], ["安全な最大揚程", `${f(NP.maxLift, 2)} m`]] },
  main: { text: `貯水池から弁まで続く長い鋼管の本管。弁が閉じる前、水は ${HM.V} m/s で流れています。`,
    facts: () => [['L', `${HM.L} m`], ['a', `${HM.a} m/s`], ['V', `${HM.V} m/s`], ['L/a', `${f(HM.L / HM.a, 2)} s`]] },
  surge: { text: `赤い線は管に沿った水頭の変化です。各波面の後ろでは水は止まって（または逆流して）います。波面はその知らせを a の速さで運びます。`,
    facts: () => [["ΔH = aV/g", `${f(HM.dH, 1)} m`], ["Δp = ρaV", `${f(HM.dp / 1e6, 3)} MPa`], ["周期 4L/a", `${f(HM.period, 1)} s`]] },
};
