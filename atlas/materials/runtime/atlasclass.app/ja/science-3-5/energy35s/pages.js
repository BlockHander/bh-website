// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const best = M.DESIGNS.find(d => d[0] === M.BEST);

export const PAGES = [
  {
    kicker: "第4章", title: "エネルギー", sub: "動き・衝突・回路・資源",
    body: `
      <p class="lede"><b>エネルギー</b>は、ものを動かし、光らせ、あたため、音を出すもとになるものです。使ってなくなることはありません。場所から場所へ移り、かたちを変えます。</p>
      <p>図では、2つのボールが2つの坂をころがり下りて、2つの紙コップに当たります。高いところから放したボールは、下で速く動いているので、コップをより遠くまで押します。</p>`,
    cam: { target: [ST.ramp - 3, 1.2, 0], az: -22, el: 18, dist: 34 }, lit: 'high1', look: {}, scene: 'ramp',
    fig: "2つのボール、2つの坂",
  },
  {
    kicker: "4.1 · 4年生", title: "速さとエネルギー", sub: "速く動くほど、エネルギーは大きい",
    body: `
      <p class="lede">動いているものには<b>運動のエネルギー</b>があります。速く動くほど、エネルギーは大きくなります。</p>
      <p>坂の高いところから放したボールは、下に着いたときに速く動いています。わたせるエネルギーが大きいので、コップをより遠くまで押します。あるクラスがためしました（作った結果です）。</p>
      ${rows(["放した高さ", "コップがすべった長さ"], M.RAMP_TEST.map(([h, d]) => [`高さ ${h} cm`, `${d} cm`]))}
      <p>きまりを見つけましょう。${M.RAMP_TEST[1][0] - M.RAMP_TEST[0][0]} cm 高くするごとに、コップは ${M.PER10} cm 遠くまですべります。</p>`,
    cam: { target: [ST.ramp - 3, 1, 0], az: 0, el: 26, dist: 32 }, lit: 'cupHigh1', look: {}, scene: 'ramp',
    fig: "30 cm から放した場合と 10 cm から放した場合",
  },
  {
    kicker: "4.2 · 4年生", title: "衝突のエネルギー", sub: "ものがぶつかると、エネルギーが移って変わる",
    body: `
      <p class="lede">2つのものが<b>ぶつかる</b>と、エネルギーは一方からもう一方へ移ります。</p>
      <p>赤いボールがころがって、青いボールに当たります。赤いボールは止まります。青いボールはころがっていきます。エネルギーが青いボールに移ったのです。</p>
      <p>カチッという音も聞こえます。エネルギーの一部は<b>音</b>に、少しは<b>熱</b>に変わりました。棒グラフは、作った単位でそれを数えています。赤いボールは ${M.E_BEFORE} をもっていました。当たったあと、青いボールは ${M.E_AFTER} をもち、${M.E_LOST} は音と熱になりました。なくなったものはありません。</p>`,
    cam: { target: [ST.crash - 1, 1, -1.2], az: -10, el: 22, dist: 30 }, lit: 'sound2', look: {}, scene: 'crash',
    fig: "ボールが止まっているボールに当たる",
  },
  {
    kicker: "4.3 · 4年生", title: "動いていくエネルギー", sub: "音・光・熱・電流",
    body: `
      <p class="lede">エネルギーは場所から場所へ移ります。<b>音</b>、<b>光</b>、<b>熱</b>、<b>電流</b>として伝わることができます。</p>
      <p>図は<b>回路</b>です。電池、導線、スイッチ、豆電球がひとつの輪になっています。スイッチを入れると、輪がつながります。電流が電池から豆電球へエネルギーを運び、豆電球は光と熱を出します。</p>
      <p>スイッチを切ると、輪が切れます。電流は止まり、豆電球は消えます。</p>
      <p>導線は、発電所から家へ、同じようにエネルギーを運びます。</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -14, el: 46, dist: 22 }, lit: 'current3', look: {}, scene: 'circuit',
    fig: "電池・スイッチ・豆電球",
  },
  {
    kicker: "4.4 · 4年生", title: "エネルギーを変える", sub: "エネルギーを変える道具を設計する",
    body: `
      <p class="lede">多くの道具は、エネルギーをある形から別の形に変えます。扇風機は電気のエネルギーを動きに変えます。電灯は光に変えます。</p>
      <p>あるクラスが、日光で動く扇風機を設計します。<b>ソーラーパネル</b>は光を電気のエネルギーに変え、<b>モーター</b>はそれを動きに変えます。クラスの条件と制約は次のとおりです（作った数です）。</p>
      <ul class="rules">
        <li>条件：扇風機が日光で1分に ${M.NEED.turns} 回以上まわる。</li>
        <li>制約：パネルの値段が $${M.NEED.cost} 以下。</li>
      </ul>
      ${rows(['design', 'panel', "1分の回転数", 'cost'], M.DESIGNS.map(([n, p, t, c]) => [n, p, String(t), `$${c}`]))}
      <p>条件と制約の両方に合うのは、デザイン ${M.BEST} だけです。</p>`,
    cam: { target: [ST.device - 1, 2, 0], az: -12, el: 12, dist: 24 }, lit: 'fan4', look: {}, scene: 'device',
    fig: "ソーラーパネルが扇風機を回す",
  },
  {
    kicker: '4.5 · Grade 4', title: "エネルギー資源", sub: "再生可能と再生不可能",
    body: `
      <p class="lede">わたしたちが使うエネルギーは、<b>自然の資源</b>から来ます。</p>
      <ul class="rules">
        <li><b>再生不可能</b>な資源は、なくなります。石油・天然ガス・石炭は<b>化石燃料</b>で、大昔の植物や動物から、何百万年もかけてできました。原子力発電所の燃料は、岩石からほり出されます。</li>
        <li><b>再生可能</b>な資源は、自然にもとにもどります。日光、風、流れる水、木やほかの植物です。</li>
      </ul>
      ${rows(['source', "アメリカのエネルギーの割合、2023年"], M.SOURCES.map(S => [S.name, `${S.pct}%`]))}
      <p>化石燃料は、この国が使ったエネルギーの約 ${M.FOSSIL}% をまかないました。燃やすと、けむりやガスが空気中に出て、ほり出すと土地が変わります。再生可能エネルギーは汚れが少ないですが、つくる場所の土地を変えることもあります。</p>
      <p class="small">割合はアメリカ合衆国エネルギー情報局（U.S. Energy Information Administration）のもので、四捨五入しているため、合計がちょうど 100% にならないことがあります。</p>`,
    cam: { target: [ST.sources, 3, 0], az: 0, el: 8, dist: 32 }, lit: 'renew5', look: {}, scene: 'sources',
    fig: "アメリカのエネルギーはどこから来たか、2023年",
  },
];

export const PLATES = {
  floor1: { text: "平らな床。ぶつかったあと、コップがここをすべる。", facts: () => [] },
  high1: { text: `${M.HIGH[0]} cm の高さから放したボール。下では速く動いている。`, facts: s => [["いまの速さ", `${M.lane(s.c, M.HIGH[0] / 10, M.HIGH[1] / 5).v.toFixed(1)}（図の単位）`]] },
  low1: { text: `${M.LOW[0]} cm の高さから放したボール。下ではおそく動いている。`, facts: s => [["いまの速さ", `${M.lane(s.c, M.LOW[0] / 10, M.LOW[1] / 5).v.toFixed(1)}（図の単位）`]] },
  cupHigh1: { text: "速いボールが当たったコップ。大きなエネルギーで、より遠くまで押される。", facts: () => [['slid', `${M.HIGH[1]} cm`]] },
  cupLow1: { text: "おそいボールが当たったコップ。すべる道のりは短い。", facts: () => [['slid', `${M.LOW[1]} cm`]] },
  floor2: { text: "なめらかな床。ボールは直線にころがる。", facts: () => [] },
  ballA2: { text: "ころがるボール。ぶつかるまで運動のエネルギーをもっている。", facts: s => [['energy', `${M.bars2(s.c)[0]} units`]] },
  ballB2: { text: "当たられるボール。エネルギーが移って、ころがっていく。", facts: s => [['energy', `${M.bars2(s.c)[1]} units`]] },
  sound2: { text: "カチッという音。エネルギーの一部は音に、少しは熱に変わった。", facts: () => [["音と熱", `${M.E_LOST} unit`]] },
  bars2: { text: "作った単位で表したエネルギー。合計は、前と後で同じ。", facts: s => { const [a, b, l] = M.bars2(s.c); return [["ころがるボール", String(a)], ["当たられたボール", String(b)], ["音と熱", String(l)], ['total', String(a + b + l)]]; } },
  board3: { text: "回路をのせた板。", facts: () => [] },
  battery3: { text: "電池はエネルギーをためていて、電流を輪のまわりに送り出す。", facts: () => [] },
  wires3: { text: "導線：電流の通り道。ぐるっと一周する。", facts: () => [] },
  switch3: { text: "スイッチは、輪をつなげたり切ったりする。", facts: s => [['switch', M.isOn(s.c) ? 'closed' : 'open']] },
  bulb3: { text: "豆電球。電流が細い線を熱して、光らせる。", facts: s => [['bulb', M.isOn(s.c) ? 'on' : 'off']] },
  light3: { text: "光と熱：豆電球から出ていくエネルギー。", facts: () => [] },
  current3: { text: "電流は、輪がつながっているときだけ流れる。", facts: s => [['current', M.isOn(s.c) ? 'flowing' : 'stopped']] },
  table4: { text: "クラスが扇風機をためす台。", facts: () => [] },
  sun4: { text: "太陽：光のエネルギーのもと。", facts: () => [] },
  rays4: { text: "日光がパネルにエネルギーを運ぶ。", facts: () => [] },
  panel4: { text: "ソーラーパネルは、光のエネルギーを電気のエネルギーに変える。", facts: () => [['design', `${M.BEST}, ${best[1]}`]] },
  wire4: { text: "導線が電流をモーターへ運ぶ。", facts: () => [] },
  motor4: { text: "モーターは、電気のエネルギーを動きに変える。", facts: () => [] },
  fan4: { text: `回っている扇風機。デザイン ${M.BEST} は1分に ${best[2]} 回まわる。`, facts: () => [["1分の回転数", String(best[2])], ['cost', `$${best[3]}`]] },
  base5: { text: "それぞれの棒は、2023年にアメリカが使った全エネルギーのうち、ひとつのもとの割合。", facts: () => [["化石燃料から", `${M.FOSSIL}%`]] },
  ...Object.fromEntries(M.SOURCES.map(S => [`${S.key}5`, { text: `${S.name[0].toUpperCase() + S.name.slice(1)}: ${S.kind}.`, facts: () => [['share', `${S.pct}%`]] }])),
};
