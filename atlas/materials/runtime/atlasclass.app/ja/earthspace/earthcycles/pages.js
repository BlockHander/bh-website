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
    kicker: "第6章", title: "水、岩石、フィードバック", sub: "水が惑星をどう形づくるか、そして地球のシステムがどう押し返すか",
    body: `
      <p class="lede">地球の表面は、相互に作用する4つのシステムによって形づくられる。岩石の<b>地圏</b>、水の<b>水圏</b>、空気の<b>大気圏</b>、生命の<b>生物圏</b>である。水がそれらを結びつける。</p>
      <p>図はそのごく小さな一例を示している。水が岩の割れ目にしみ込む。凍ると膨張して割れ目をこじ開け、融けるとさらに深くしみ込み、また凍る。何度も冬を重ねるうちに、この<b>凍結破砕</b>が大きな岩を割り、崖の下に砕けた岩の斜面をつくる。</p>
      <p>この章は、水をとても特異にしている性質から始まり、水が岩石を砕き、堆積物を運び、海洋・大気・氷・地面のあいだを循環するようすを追い、最後に<b>フィードバック</b>を扱う。あるシステムの変化が、ほかのシステムの変化を引き起こし、最初の変化を強めたり弱めたりすることである。</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'icewedge', look: {}, scene: 'frost',
    fig: "凍結破砕",
  },
  {
    kicker: '6.1', title: "水の特異な性質", sub: "氷が浮かぶ理由と、海洋が気候を安定させる理由",
    body: `
      <p class="lede">水分子は折れ曲がった形で、酸素の側がわずかに負、水素の側がわずかに正の電荷を帯びているので、水分子どうしは<b>水素結合</b>で引き合う。水の特異なふるまいのほとんどは、これに由来する。</p>
      <p><b>氷は浮く。</b>ほとんどの物質は固体のときに最も密度が大きい。水は4 °Cの液体のときに最も密度が大きい（曲線）。凍るとき、水素結合が分子をすき間の多い格子に固定し、同じ質量が約${pc(M.EXPAND)}だけ大きな体積を占める。氷（${M.ICE} g/cm³）は、淡水では約${pc(M.SUNK_FRESH)}が水面下にある状態で浮く（海水では約${pc(M.SUNK_SEA)}）。湖は上から凍り、氷が下の水を断熱するので、生物は冬を越せる。</p>
      <p><b>水は熱をたくわえる。</b>比熱は${M.CP.water} J/(g·°C)で、花こう岩（${M.CP.granite}）の約${F(M.CP_RATIO)}倍である。同じ日光でも岩石は水の5倍温まるので、海洋はゆっくり温まりゆっくり冷え、沿岸の気候は内陸より穏やかになる。氷が融けるには${M.LATENT.melt} J/g、水が蒸発するには${k(M.LATENT.boil)} J/gが必要で、その熱は雲の中で水蒸気が凝結するときに再び放出され、嵐の動力となり、熱を熱帯から極へ運ぶ。</p>
      <p><b>水は溶かす。</b>電荷をもつ両端が鉱物からイオンを引き出すので、川は溶けた塩類を海へ運び、水は岩石を非常に効果的に風化させる（6.2ページ）。</p>
      <p><b>水は流れ、表面張力をもつ。</b>毛細管現象で土壌や割れ目にしみ込み、堆積物を運び、氷河として凍ったときには谷を削ってU字谷にする。</p>`,
    cam: { target: [ST.water, -0.8, 0], az: 0, el: 4, dist: 39 }, lit: 'peak', look: {}, scene: 'water',
    fig: "水の密度と浮かぶ氷",
  },
  {
    kicker: '6.2', title: "水は岩石を砕く", sub: "風化：物理的風化と化学的風化",
    body: `
      <p class="lede"><b>風化</b>は、岩石をその場で砕く。そのほとんどは水がもたらす。</p>
      <p><b>物理的風化</b>は、岩石の成分を変えずに、より小さな破片に砕く。<b>凍結破砕</b>（図）では、割れ目の中で水が凍って約${pc(M.EXPAND)}膨張し、氷が壁を押し広げ、凍結と融解を繰り返すたびに割れ目が少しずつ開く。気温が0 °Cをたびたび横切る山地や冷温帯の気候で最も速い。水は、粒子を運んで岩石にこすりつけること（摩耗）でも岩石をすり減らし、植物の根も割れ目をこじ開ける。</p>
      <p><b>化学的風化</b>は、鉱物そのものを変える。雨水は二酸化炭素を吸収して弱い酸である炭酸になり、石灰岩を溶かす。</p>
      <div class="eq">${tex(String.raw`\text{CaCO}_3 + \text{H}_2\text{O} + \text{CO}_2 \rightarrow \text{Ca}^{2+} + 2\,\text{HCO}_3^{-}`)}</div>
      <p>何千年もかけて、これが洞窟やドリーネをうがつ。水はまた、花こう岩の最も一般的な鉱物である長石を粘土に変え、水に溶けた酸素は鉄を含む鉱物を赤くさびさせる（酸化）。</p>
      <p>この2つは協力してはたらく。物理的風化が岩石をより表面積の大きい小さな破片に砕き、そこを水が化学的に攻める。化学的風化は暖かく湿った場所で最も速く、熱帯の土壌がこれほど深いのはそのためである。</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'wedge', look: {}, scene: 'frost',
    fig: "凍結破砕",
  },
  {
    kicker: '6.3', title: "水は堆積物を運び、選り分ける", sub: "侵食、堆積、岩石循環",
    body: `
      <p class="lede"><b>侵食</b>は、風化した物質を水、風、氷、重力によって運び去る。そのほとんどは流れる水によるもので、運べる量は流れの速さで決まる。</p>
      <table class="data">
        <tr><th>堆積物</th><th>粒径（mm）</th><th>手ざわり</th></tr>
        ${M.GRAINS.map(([n, d, f]) => `<tr><td>${n}</td><td>${d}</td><td>${f}</td></tr>`).join('')}
      </table>
      <p><b>図について。</b>速く急な川は、あらゆる大きさの粒を運ぶ。湖に入ると遅くなり、運んだものを順に落とす。まず河口の近くで礫、次に砂、さらに沖でシルト、そして最も細かい粘土は水がほとんど動かない場所でだけ落ちる。この<b>選別</b>が三角州をつくり、堆積物を粒の大きさごとに層にする。洪水は流れが速く、ほかの時期には動かない大きな岩も動かせる。</p>
      <p><b>岩石循環。</b>さらに多くの層の下に埋もれると、堆積物は押し固められ、<b>堆積岩</b>として固結する。礫からは礫岩、砂からは砂岩、泥からは頁岩ができる。地下深くの熱と圧力は、どんな岩石も<b>変成岩</b>に変えることができ（頁岩はスレートに、石灰岩は大理石に）、融けてまた冷えた岩石は花こう岩や玄武岩のような<b>火成岩</b>になる。隆起がすべてを地表に戻し、再び風化される。この循環の深い側はプレートテクトニクスが、表面の側は水が動かしている。</p>`,
    cam: { target: [ST.stream, 0.2, 0], az: 8, el: 14, dist: 42 }, lit: 'gravel', look: {}, scene: 'stream',
    fig: "荷を選り分ける川",
  },
  {
    kicker: '6.4', title: "水の循環", sub: "地球の水がどこにあり、どう動くか",
    body: `
      <p class="lede">地球には約${k(M.TOTAL / 1e6)}百万km³の水がある。そのほとんどは海洋にあり、淡水は約${pc(M.FRESH, 1)}しかなく、その大部分は凍っているか地下にある。</p>
      <table class="data">
        <tr><th>貯蔵庫</th><th>km³</th><th>割合</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.km3.toLocaleString('en-US')}</td><td>${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%</td></tr>`).join('')}
      </table>
      <p><b>図</b>は各貯蔵庫を、体積が水の量に比例する立方体で描いているので、海洋はほかを圧倒する。太陽光が主に海洋から水を蒸発させ、水蒸気は上昇して冷え、凝結して雲になり、雨や雪として降り、川や地下水を通って戻る。</p>
      <p><b>どれくらいの速さか。</b>毎年、海洋から約${k(M.FLOWS.oceanEvap * 1000)} km³、陸と植物から${k(M.FLOWS.landEvap * 1000)} km³が蒸発する一方、大気中にはどの瞬間でも${k(S.air.km3)} km³しかない。したがって、水分子が大気中にとどまるのはおよそ次の時間である。</p>
      <div class="eq">${tex(String.raw`\frac{${k(S.air.km3)}\ \text{km}^3}{${k((M.FLOWS.oceanEvap + M.FLOWS.landEvap) * 1000)}\ \text{km}^3/\text{yr}} \times 365\ \tfrac{\text{days}}{\text{yr}} \approx ${Math.round(M.AIR_DAYS)}\ \text{days}`)}</div>
      <p>同じ考え方で、水分子が海洋にとどまる平均は約${k(Math.round(M.OCEAN_YEARS / 100) * 100)}年になる。川は毎年約${k(M.FLOWS.runoff * 1000)} km³を陸から海へ戻し、陸に余分に降る雨とつり合う。</p>`,
    cam: { target: [ST.cycle - 0.6, 0.4, 0], az: 0, el: 8, dist: 42 }, lit: 'flows', look: {}, scene: 'cycle',
    fig: "水循環。体積に比例した縮尺",
  },
  {
    kicker: '6.5', title: "地球のシステムのフィードバック", sub: "自分自身を強めたり弱めたりする変化",
    body: `
      <p class="lede"><b>フィードバック</b>は輪である。地球システムのある部分の変化がほかの場所に変化を起こし、それが戻ってきて最初の変化に影響する。<b>正のフィードバック</b>はそれを強め、<b>負のフィードバック</b>は弱める。</p>
      <p>図の<b>氷とアルベドのフィードバック</b>（正）。<b>アルベド</b>は、表面が反射する太陽光の割合である。新雪では約${pc(M.ALBEDO.snow)}、海氷では${pc(M.ALBEDO.ice)}、開けた海ではわずか${pc(M.ALBEDO.ocean)}である。${M.SUN_EX} W/m²の太陽光のもとで（仮想）、</p>
      <div class="eq">${tex(String.raw`\text{ice: } ${M.SUN_EX}(1 - ${M.ALBEDO.ice}) = ${M.ICE_ABS}\ \text{W/m}^2`)}</div>
      <div class="eq">${tex(String.raw`\text{ocean: } ${M.SUN_EX}(1 - ${M.ALBEDO.ocean}) = ${M.SEA_ABS}\ \text{W/m}^2`)}</div>
      <p>となり、開けた水面は${F(M.FEED_RATIO)}倍吸収する。北極が温まって氷が少し融けると、暗い水がより多くの太陽光を吸収し、さらに温まって、さらに氷が融ける。北極の9月の海氷は、衛星による記録が始まった1979年以降、10年あたり約${M.SEAICE_TREND}%のペースで縮小していて、北極は世界平均の数倍の速さで温暖化している。</p>
      <p><b>ほかのフィードバック。</b>暖かい空気はより多くの水蒸気を含み、水蒸気自体が温室効果ガスである（正）。永久凍土が融けると二酸化炭素とメタンが放出される（正）。数十万年のあいだには、化学的風化が温度調節器としてはたらく（負）。暖かく湿った気候では岩石の風化が速まり、大気から二酸化炭素を取り除いて惑星を冷やす。</p>
      <p><b>システムどうしの相互作用。</b>フィードバックはシステムをまたぐ。干ばつで植物が失われる（生物圏）と、土壌が侵食にさらされ（地圏）、しみ込む雨が減る（水圏）。ダムの建設、森林の伐採、土地の舗装も、こうした連鎖を引き起こす。</p>`,
    cam: { target: [ST.feedback - 0.4, 0.8, 0], az: 10, el: 14, dist: 39 }, lit: 'absorbed', look: {}, scene: 'feedback',
    fig: "氷とアルベドのフィードバック",
  },
];

export const PLATES = {
  // 6.1
  density: { text: "0から20 °Cでの液体の水の密度（CRC Handbook）。4 °Cでピークに達し、その後は下がる。", facts: s => { const T = M.waterT(s.c); return [['temperature', `${F(T)} °C`], ['density', `${M.rhoAt(T).toFixed(5)} g/cm³`]]; } },
  peak: { text: "水は4 °Cで最も密度が大きい。冬、4 °Cの水は湖の底に沈み、それより冷たい水と氷は上にとどまる。", facts: () => [['density', `${M.RHO[2][1]} g/cm³`]] },
  glass: { text: "0 °C付近の液体の水。", facts: () => [['density', `${M.RHO[0][1]} g/cm³`]] },
  ice: { text: "氷が浮くのは、すき間の多い結晶格子のために液体の水より密度が小さいからである。", facts: () => [['density', `${M.ICE} g/cm³`], ["水面下", pc(M.SUNK_FRESH)]] },
  // 6.2
  rock: { text: "割れ目に沿って割れた岩：凍るたびに割れ目がさらに開く。", facts: () => [] },
  wedge: { text: "割れ目にしみ込む液体の水。", facts: s => [['stage', M.phaseOf(M.frostU(s.c))]] },
  icewedge: { text: "氷：同じ水が約9%大きな体積を占め、壁を押す。", facts: () => [['expansion', pc(M.EXPAND, 1)]] },
  // 6.3
  channel: { text: "急な川。速い水は、より大きな粒を持ち上げて転がせる。", facts: () => [] },
  lake: { text: "川が静かな水に入ると遅くなり、運んできたものを落とす。", facts: () => [] },
  ...Object.fromEntries(M.GRAINS.map(([n, d]) => [n, { text: `${n[0].toUpperCase() + n.slice(1)}：${d} mm。${n === 'gravel' ? "最も重い粒が、河口の近くで最初に落ちる。" : n === 'clay' ? "最も細かい粒は、静かな水の遠い沖で最後に沈む。" : "粗い粒と細かい粒の中間に沈む。"}`, facts: () => [['size', `${d} mm`]] }])),
  // 6.4
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}.`, facts: () => [['volume', `${s.km3.toLocaleString('en-US')} km³`], ['share', `${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%`]] }])),
  flows: { text: "水は蒸発し、凝結し、雨や雪として降り、海へ流れ戻る。", facts: () => [["海洋からの蒸発", `${k(M.FLOWS.oceanEvap * 1000)} km³/yr`], ['runoff', `${k(M.FLOWS.runoff * 1000)} km³/yr`], ["大気中にとどまる時間", `約${Math.round(M.AIR_DAYS)}日`]] },
  // 6.5
  ocean5: { text: "開けた海は暗く、当たった太陽光の大部分を吸収する。", facts: () => [['albedo', `${M.ALBEDO.ocean}`], ['absorbed', `${M.SEA_ABS} W/m²`]] },
  seaice: { text: "海氷は明るく、太陽光の多くを宇宙へ反射する。", facts: s => [['albedo', `${M.ALBEDO.ice}`], ['cover', pc(M.iceFrac(s.c))]] },
  sunin: { text: "入ってくる太陽光と、各表面が反射する割合（戻る矢印）。", facts: () => [['sunlight', `${M.SUN_EX} W/m²`]] },
  absorbed: { text: "吸収される平均のエネルギー。氷が後退すると増え、水を温めてさらに氷を融かす。これが正のフィードバックである。", facts: s => [['absorbed', `${k(M.meanAbs(M.iceFrac(s.c)))} W/m²`]] },
};
