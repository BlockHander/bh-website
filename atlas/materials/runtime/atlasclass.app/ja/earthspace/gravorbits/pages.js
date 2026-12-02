// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
// by position, not by name: the translated build renames the planets
const [MERCURY, VENUS, EARTH, MARS] = M.PLANETS;

export const PAGES = [
  {
    kicker: "第3章", title: "軌道と重力", sub: "惑星、月、人工衛星がどう動くか、そしてその理由",
    body: `
      <p class="lede">惑星は円を描いて一定の速さで動くわけではない。1600年代初め、ヨハネス・ケプラーは、ティコ・ブラーエによる火星の精密な観測をもとに、すべての惑星が従う3つの規則を見つけた。数十年後、アイザック・ニュートンは、その3つがすべて重力という1つの原因から出ることを示した。</p>
      <p>図は、つぶれた軌道を回る惑星を示している。惑星は太陽のそばを疾走し、遠い端ではのろのろと進むが、太陽と惑星を結ぶ線は、等しい時間のあいだに必ず同じ面積を掃く。太陽の近くの赤いくさび形と遠くの青いくさび形は、どちらも軌道の10分の1の時間で掃かれたものである。</p>
      <p>太陽系を動かす同じ法則が、月を軌道に乗せ、人工衛星を頭上にとどめている。そしてそれを使えば、太陽の質量を量ることもできる。</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'near', look: {}, scene: 'areas',
    fig: "等しい時間に等しい面積",
  },
  {
    kicker: '3.1', title: "ケプラーの第1法則", sub: "どの軌道も、太陽を1つの焦点とする楕円である",
    body: `
      <p class="lede"><b>楕円</b>は、2本のピンにかけたひもの輪で描く形である。2本のピン（<b>焦点</b>）までの距離の和は常に同じで、${tex.inline(String.raw`r_1 + r_2 = 2a`)}になる。ここで<i>a</i>は<b>長半径</b>、つまり最も長い幅の半分である。</p>
      <p><b>ケプラーの第1法則：</b>各惑星は、太陽を1つの焦点とする楕円上を動く。もう一方の焦点は空っぽである。最も近い点が<b>近日点</b>で、距離は${tex.inline(String.raw`a(1-e)`)}、最も遠い点が<b>遠日点</b>で、距離は${tex.inline(String.raw`a(1+e)`)}である。</p>
      <p><b>離心率</b><i>e</i>は、楕円がどれだけつぶれているかを表し、0（円）から1に向かって大きくなる。図の軌道は<i>e</i> = ${M.ELL.e}である。実際の惑星の軌道は円に近い。</p>
      <table class="data">
        <tr><th>軌道</th><th>離心率</th></tr>
        ${[VENUS, EARTH, MARS, MERCURY].map(p => `<tr><td>${p[0]}</td><td>${p[3]}</td></tr>`).join('')}
        <tr><td>ハレー彗星</td><td>${M.HALLEY.e}</td></tr>
      </table>
      <p><b>例。</b>地球の軌道は<i>a</i> = 1 AU（${sci(M.AU, 3)} m）、<i>e</i> = ${EARTH[3]}である。1月初めの近日点では${F(M.EARTH_PERI, 3)} AU、太陽から約${F(M.PERI_KM)}百万km、7月初めの遠日点では${F(M.EARTH_APH, 3)} AU、約${F(M.APH_KM)}百万kmである。この約3%の差が季節の原因ではない。北半球の冬に、地球は太陽に最も近づく。季節は、地球の地軸の傾きから生じる。</p>`,
    cam: { target: [ST.ellipse - 0.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'string', look: {}, scene: 'ellipse',
    fig: "楕円とその焦点",
  },
  {
    kicker: '3.2', title: "ケプラーの第2法則", sub: "等しい時間に等しい面積",
    body: `
      <p class="lede"><b>ケプラーの第2法則：</b>太陽と惑星を結ぶ線は、等しい時間間隔で等しい面積を掃く。</p>
      <p><b>図について。</b>どちらのくさび形も、軌道の10分の1の時間にその線が掃いた面積である。太陽の近くでは線が短いので、その面積を掃くには軌道の長い区間を進まなければならない。遠くでは線が長いので、短い区間で足りる。したがって惑星は近日点で最も速く、遠日点で最も遅い（矢印が速さを表す）。</p>
      <p>最速と最遅の速さの比は次のとおりである。</p>
      <div class="eq">${tex(String.raw`\frac{v_{\text{perihelion}}}{v_{\text{aphelion}}} = \frac{r_{\text{aphelion}}}{r_{\text{perihelion}}} = \frac{1 + e}{1 - e}`)}</div>
      <p>図の軌道（<i>e</i> = ${M.AREA.e}）では${F(M.SPEED_RATIO(M.AREA.e))}で、太陽の近くでは4倍速い。地球ではわずか${F(M.EARTH_V_RATIO, 3)}で、差は約${Math.round(100 * (M.EARTH_V_RATIO - 1))}%である。細長い楕円軌道の彗星は、数週間で太陽のそばを駆け抜け、遠くで数十年を過ごす。</p>
      <p><b>理由。</b>太陽の引力は常に太陽の方向をまっすぐ向いているので、惑星を速めたり遅くしたりはできても、太陽のまわりをねじるようには回せない。その結果、惑星の角運動量は一定に保たれ、それが「等しい時間に等しい面積」である。近日点へ向かって内側へ落ちていく惑星は、坂を転がる球のように速くなる。</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'planet2', look: {}, scene: 'areas',
    fig: "等しい時間に等しい面積",
  },
  {
    kicker: '3.3', title: "ケプラーの第3法則", sub: "大きな軌道ほど長くかかる。しかも規則がある",
    body: `
      <p class="lede"><b>ケプラーの第3法則：</b>惑星の公転周期の2乗は、長半径の3乗に比例する。<i>T</i>を年、<i>a</i>をAUで表すと、太陽を回るものはすべて次のようになる。</p>
      <div class="eq">${tex(String.raw`T^2 = a^3`)}</div>
      <table class="data">
        <tr><th>惑星</th><th><i>a</i>（AU）</th><th><i>T</i>（年）</th><th><i>T</i>² ÷ <i>a</i>³</th></tr>
        ${M.PLANETS.map(([n, a, T]) => `<tr><td>${n}</td><td>${a}</td><td>${T}</td><td>${F(T * T / a ** 3, 3)}</td></tr>`).join('')}
      </table>
      <p><b>図</b>はこれらを両対数グラフにプロットしていて、法則は傾き3/2の直線になる（log <i>T</i> = 1.5 log <i>a</i>だから）。どの惑星もその上にある。</p>
      <p><b>例。</b>火星の軌道は幅が${MARS[1]} AU（長半径）なので、その1年は${tex.inline(String.raw`${MARS[1]}^{3/2} \approx ${F(M.third(MARS[1]), 2)}`)}地球年で、実測の${MARS[2]}にとても近い。${M.EX3.a} AUを回る小惑星は${tex.inline(String.raw`${M.EX3.a}^{3/2} = ${M.third(M.EX3.a)}`)}年かかる。</p>
      <p>この規則は、同じ中心の天体を回るものすべてにあてはまる。木星の衛星は、それぞれ別の定数をもつ<i>T</i>² ∝ <i>a</i>³に従う。定数は中心の天体の質量で決まるからである（3.4ページ）。</p>`,
    cam: { target: [ST.third, 0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'law', look: {}, scene: 'third',
    fig: "ケプラーの第3法則",
  },
  {
    kicker: '3.4', title: "ニュートンの万有引力の法則", sub: "3つの法則の背後にある1つの力",
    body: `
      <p class="lede">ニュートンは、すべての質量がほかのすべての質量を、両方の質量に比例し、中心間の距離の2乗に反比例する力で引きつけると提案した。</p>
      <div class="eq">${tex(String.raw`F = \frac{G M m}{r^2}, \qquad G = ${sciT(M.G, 3)}\ \text{N}\,\text{m}^2/\text{kg}^2`)}</div>
      <p><b>図について。</b>2つの質量は、大きさが等しく向きが反対の力で引き合う（ニュートンの第3法則）。離れるにつれて力は急に小さくなり、距離が2倍で4分の1、3倍で9分の1になる。下の曲線がそれを示す。</p>
      <p><b>例。</b>太陽（${sci(M.M_SUN, 3)} kg）と地球（${sci(M.M_EARTH, 3)} kg）は、${sci(M.AU, 3)} m離れていて、約${sci(M.F_SUN_EARTH)} Nの力で引き合う。地球の表面、中心から${k(M.R_E)} kmにいる${M.W_EX.kg} kgの生徒は${k(M.WEIGHT)} Nで引かれる。これが体重である。</p>
      <p><b>ニュートンからケプラーへ。</b>円軌道では、重力が向心力${tex.inline(String.raw`GMm/r^2 = m v^2/r`)}をまかない、速さは円周を周期で割ったもの${tex.inline(String.raw`v = 2\pi r/T`)}である。この2つから次が得られる。</p>
      <div class="eq">${tex(String.raw`T^2 = \frac{4\pi^2}{GM}\, r^3`)}</div>
      <p>これがケプラーの第3法則で、定数は中心の質量<i>M</i>で決まる。逆にたどれば、どの軌道も、回っている相手の質量を量る。地球の軌道（<i>r</i> = 1 AU、<i>T</i> = 1年 = ${sci(M.YEAR, 3)} s）から太陽の質量が求まる。</p>
      <div class="eq">${tex(String.raw`M = \frac{4\pi^2 r^3}{G T^2} \approx ${sciT(M.M_SUN_CALC)}\ \text{kg}`)}</div>`,
    cam: { target: [ST.newton, -0.6, 0], az: 0, el: 4, dist: 26 }, lit: 'forces', look: {}, scene: 'newton',
    fig: "2つの質量のあいだの重力",
  },
  {
    kicker: '3.5', title: "人工衛星と月", sub: "地球のまわりを落ちつづける",
    body: `
      <p class="lede">人工衛星は常に地球へ向かって落ちているが、横方向にとても速く動くので、地球の表面が、衛星が落ちるのと同じ速さで下へ湾曲して離れていく。半径<i>r</i>（地球の中心から測る）の円軌道では、重力から速さと周期が決まる。</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r}{v}`)}</div>
      <p>地球では、<i>GM</i> = ${sci(M.GM_E, 3)} m³/s²である。</p>
      <p><b>低軌道。</b>国際宇宙ステーションは高度約${M.ISS.alt} kmを飛んでいて、<i>r</i> = ${k(M.R_E)} + ${M.ISS.alt} = ${k(M.ISS_R)} kmである。速さは${F(M.ISS_V / 1000, 2)} km/s、1周は${F(M.ISS_T / 60)}分で、1日に約${F(M.SIDEREAL_DAY / M.ISS_T)}周する。</p>
      <p><b>静止軌道。</b>赤道の上空で、地球が回る向きに、恒星日（${k(M.SIDEREAL_DAY)} s）に1回周回する衛星は、1つの地点の上にとどまる。ケプラーの第3法則がその半径を決める。</p>
      <div class="eq">${tex(String.raw`r = \left(\frac{GM\,T^2}{4\pi^2}\right)^{1/3} \approx ${k(M.GEO_R)}\ \text{km}`)}</div>
      <p>地表から約${k(M.GEO_ALT)} kmの高さである。気象衛星やテレビ衛星がそこにあり、速さはわずか${F(M.GEO_V / 1000, 2)} km/sである。<b>図</b>は縮尺どおりで、ステーションは地球のすぐ上をかすめ、静止衛星は赤道上の青い点とともに回る。</p>
      <p>月も同じ法則に従い、${k(M.MOON.a)} km離れて、${M.MOON.T}日に1回周回する。高い軌道ほど、常に遅く、周期が長い。</p>`,
    cam: { target: [ST.sats, 0, 0], az: 0, el: 8, dist: 46 }, lit: 'geo', look: {}, scene: 'sats',
    fig: "地球のまわりの2つの軌道、縮尺どおり",
  },
];

export const PLATES = {
  // 3.1
  orbit: { text: "楕円。形がわかるよう、惑星の軌道よりずっとつぶれた形で描いている。", facts: () => [['eccentricity', `${M.ELL.e}`]] },
  sun: { text: "太陽は楕円の1つの焦点にある。もう一方の焦点は空間上のただの点である。", facts: () => [] },
  planet: { text: "惑星。2つの焦点までの距離の和は常に同じ長さ、2aになる。", facts: s => { const p = M.kepler(M.frac(s.c / M.ELL.run), M.ELL.e), r1 = Math.hypot(p.x, p.y), r2 = Math.hypot(p.x + 2 * M.ELL.e, p.y); return [['r₁', `${F(r1, 2)} a`], ['r₂', `${F(r2, 2)} a`], ["r₁ + r₂", `${F(r1 + r2, 2)} a`]]; } },
  string: { text: "2本のピンにかけたひもの輪は、まさにこの形を描く。ひもの長さは変わらない。", facts: () => [] },
  // 3.2
  orbit2: { text: "離心率0.6の軌道。一部の彗星の軌道の形に近い。", facts: () => [] },
  near: { text: "近日点付近で軌道の10分の1の時間に掃く面積：半径は短く、弧は長い。", facts: () => [['time', "周期の1/10"]] },
  far: { text: "遠日点付近で軌道の10分の1の時間に掃く面積：半径は長く、弧は短い。面積は同じ。", facts: () => [['time', "周期の1/10"]] },
  planet2: { text: "惑星は太陽へ落ちるにつれて速くなり、離れていくにつれて遅くなる。", facts: s => { const r = M.rAt(M.frac(s.c / M.AREA.run), M.AREA.e); return [['distance', `${F(r, 2)} a`], ['speed', `平均の${F(M.speed(r), 2)}倍`]]; } },
  // 3.3
  law: { text: "T² = a³（年、AU）。両対数グラフでは傾き3/2の直線になる。", facts: () => [] },
  planets: { text: "8つの惑星。どれも直線のちょうど上にある。", facts: () => M.PLANETS.map(([n, a, T]) => [n, `${a} AU、${T}年`]) },
  probe3: { text: "太陽を回るあらゆる天体。地球に近い小惑星から遠い彗星まで。", facts: s => { const a = M.probeA(s.c); return [['a', `${F(a, 2)} AU`], ['T', `${F(M.third(a), 2)} yr`]]; } },
  // 3.4
  masses: { text: "任意の2つの質量。どちらも、相手に向かう同じ大きさの引力を受ける。", facts: s => [['separation', `${F(M.rNow(s.c), 2)} × 開始時`]] },
  forces: { text: "重力：大きさは等しく、向きは反対で、1/r²に従って弱まる。", facts: s => [['force', `${F(1 / M.rNow(s.c) ** 2, 2)} × 開始時`]] },
  curve: { text: "Fとrの関係：逆2乗の曲線。", facts: () => [["2rのとき", '1/4'], ["3rのとき", '1/9']] },
  // 3.5
  earth: { text: "2つの軌道と縮尺をそろえて描いた地球。", facts: () => [['radius', `${k(M.R_E)} km`], ['GM', `${sci(M.GM_E, 3)} m³/s²`]] },
  iss: { text: "低軌道の国際宇宙ステーション。", facts: () => [['altitude', `約${M.ISS.alt}km`], ['speed', `${F(M.ISS_V / 1000, 2)} km/s`], ['period', `${F(M.ISS_T / 60)} min`]] },
  geo: { text: "静止衛星：1恒星日に1周するので、赤道上の1点の上空にとどまる。（図ではステーションが1日に " + M.ISS_LAPS + " 周するが、実際は約 " + F(M.SIDEREAL_DAY / M.ISS_T) + '.)', facts: () => [['radius', `${k(M.GEO_R)} km`], ['altitude', `${k(M.GEO_ALT)} km`], ['speed', `${F(M.GEO_V / 1000, 2)} km/s`]] },
};
