// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const P = M.PKA, N = M.NAME;
const m = x => (x < 0 ? '−' : '') + Math.abs(x);
const ratio = (a, b) => { const x = 10 ** (P[a] - P[b]), e = 10 ** (Math.floor(Math.log10(x)) - 1); return (Math.round(x / e) * e).toLocaleString('en-US'); };   // two significant figures

export const PAGES = [
  {
    kicker: "第2章", title: "酸と塩基", sub: "プロトンはどこへ、なぜ動くのか",
    body: `
      <p class="lede">有機反応の多くは、プロトンの移動か、電子対が原子に向かって伸びることから始まります。酸塩基の化学は、そのどちらの最も単純な例であり、反応がどちらの向きに進むかを予測する練習の場です。</p>
      <p>図は、酢酸が水酸化物イオンにプロトンを渡すようすです。2本の曲がった矢印がすべてを語っています。塩基の非共有電子対が H を受け取り、O–H 結合の電子は、負電荷として酸の酸素に残ります。</p>
      <p>この章では、曲がった矢印を使ったブレンステッドの酸と塩基、p<i>K</i><sub>a</sub> の尺度とそこからの平衡の読み方、酸を強くする4つの要因（原子、共鳴、誘起効果、軌道）、そしてルイス酸とルイス塩基を扱います。</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'arrows', look: {}, scene: 'transfer',
    fig: "酸から塩基へ渡されるプロトン",
  },
  {
    kicker: '2.1', title: "ブレンステッドの酸と曲がった矢印", sub: "供与体、受容体、そして動く電子対",
    body: `
      <p class="lede">ブレンステッドの酸はプロトン H<sup>+</sup> を放出し、ブレンステッドの塩基は非共有電子対でそれを受け取ります。</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_3COOH + OH^- \rightleftharpoons CH_3COO^- + H_2O}`)}</div>
      <p>酸は<b>共役塩基</b>（酢酸イオン）になり、塩基は<b>共役酸</b>（水）になります。プロトン移動は、必ず2本の曲がった矢印で描きます。</p>
      <ol>
        <li>塩基の非共有電子対から、受け取る H へ。</li>
        <li>H–A 結合から A へ。A は両方の電子を保持します。</li>
      </ol>
      <p>矢印の根元は、必ず電子（非共有電子対か結合）にあり、原子やプロトンにはありません。矢印の先は、電子対の行き先を指します。そのあとで電荷を数えましょう。電子対を保持した酸素は、非共有電子対3組と結合1本をもつので、形式電荷は −1 です。</p>
      <p>有機分子は、さまざまな場所で酸にも塩基にもなります。カルボニル酸素、アルケンの π 結合、さらにはカルボニルの隣の C–H でさえ、条件がそろえばプロトンを受け取ったり放出したりします。矢印の使い方は、そのたびに同じです。</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 27 }, lit: 'base', look: {}, scene: 'transfer',
    fig: "酢酸と水酸化物イオン",
  },
  {
    kicker: '2.2', title: "pKa と平衡の向き", sub: "弱いほうの酸へ、下り坂",
    body: `
      <p class="lede">酸が強いほどプロトンを放出しやすく、p<i>K</i><sub>a</sub> は低くなります。</p>
      <div class="eq">${tex(String.raw`K_a = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]}, \qquad \mathrm{p}K_a = -\log K_a`)}</div>
      <p>p<i>K</i><sub>a</sub> の差が一つ分で、強さは十倍違います。酢酸（${P.acetic}）はエタノール（${P.ethanol}）より約 10<sup>${Math.round(P.ethanol - P.acetic)}</sup> 倍強い酸です。図のはしごは、HCl（${m(P.HCl)}）からメタン（約 ${P.CH4}）まで続きます。</p>
      <p>どの酸塩基反応も、両辺に酸があります。平衡は、<b>弱いほうの酸</b>（p<i>K</i><sub>a</sub> が高いほう）の側に偏り、次の関係が成り立ちます。</p>
      <div class="eq">${tex(String.raw`K_{eq} = 10^{\,\mathrm{p}K_a(\text{right}) - \mathrm{p}K_a(\text{left})}`)}</div>
      <p>酢酸と水酸化物イオンの場合は ${tex.inline(String.raw`K = 10^{${P.water} - ${P.acetic}} = 10^{${M.logK('acetic', 'water').toFixed(2)}}`)} で、ほぼ完全に進みます。アミドイオン（NH<sub>2</sub><sup>−</sup>、NH<sub>3</sub> から生じ、${P.NH3}）はエチンのプロトン（${P.ethyne}）を取れますが、水酸化物イオンには取れません。水（${P.water}）のほうがエチンより強い酸だからです。</p>
      <p>同じ規則から、強いほうの塩基は強いほうの酸の側にあることもわかります。弱い酸の共役塩基は、強い塩基です。</p>`,
    cam: { target: [ST.scale + 1.5, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pair', look: {}, scene: 'scale',
    fig: "pKa のはしご",
  },
  {
    kicker: '2.3', title: "電荷をもつ原子", sub: "周期を右へは電気陰性度、族を下へは大きさ",
    body: `
      <p class="lede">酸の強さを判断するには、その共役塩基を見ます。A<sup>−</sup> が安定なほど、HA は強い酸です。まず見るのは、負電荷をもつ原子です。</p>
      <p><b>周期を右へ</b>進むときは、電気陰性度が決め手です。電気陰性度の大きい原子ほど、負電荷をよく保持します。</p>
      <table class="data"><tr><th></th>${M.ROW.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.ROW.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>原子の EN</td>${M.ROW.map(r => `<td>${r.EN}</td>`).join('')}</tr></table>
      <p><b>族を下へ</b>進むときは、大きさが決め手で、電気陰性度より優先されます。大きなイオンは、電荷をより大きな体積に広げるからです。</p>
      <table class="data"><tr><th></th>${M.GROUP.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.GROUP.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>A<sup>−</sup> の半径 (pm)</td>${M.GROUP.map(r => `<td>${r.r}</td>`).join('')}</tr></table>
      <p>フッ素は最も電気陰性度の大きい原子ですが、HF（${P.HF}）はハロゲン化水素の中で最も弱い酸です。F<sup>−</sup> は小さく、電荷が集中しているからです。O と S でも同じで、チオール（RSH、p<i>K</i><sub>a</sub> は 10 付近）はアルコールより強い酸です。</p>
      <p>4つの要因を重要な順に覚える語呂合わせ：<b>A</b>tom（原子）、<b>R</b>esonance（共鳴）、<b>I</b>nduction（誘起効果）、<b>O</b>rbital（軌道）で、ARIO です。</p>`,
    cam: { target: [ST.ario + 0.3, 1.6, 0], az: 0, el: 4, dist: 36 }, lit: 'this', look: {}, scene: 'ario',
    fig: "第2周期と17族を下る方向の pKa",
  },
  {
    kicker: '2.4', title: "共鳴", sub: "電荷が分け合われると、電荷が和らぐ",
    body: `
      <p class="lede">エタノール、フェノール、酢酸は、どれも O–H からプロトンを失います。それぞれの p<i>K</i><sub>a</sub> は ${P.ethanol}、${P.phenol}、${P.acetic} で、共鳴だけで ${Math.floor(P.ethanol - P.acetic)} 桁以上の差が生じます。</p>
      <ul>
        <li><b>エトキシド</b> CH<sub>3</sub>CH<sub>2</sub>O<sup>−</sup>：酸素の隣に π 系がありません。電荷は1つの原子にとどまります。</li>
        <li><b>フェノキシド</b> C<sub>6</sub>H<sub>5</sub>O<sup>−</sup>：酸素の非共有電子対が環に流れ込みます。共鳴により、電荷は酸素と、2つのオルト位とパラ位の炭素にのります。</li>
        <li><b>酢酸イオン</b>：電荷は2つの酸素で均等に共有されます（1.3）。酸素は炭素より負電荷をよく保持するので、この共有はフェノキシドの場合より効果があります。</li>
      </ul>
      <p>電荷を分け合う原子が多く、またそれらの電気陰性度が大きいほど、塩基は安定になり、酸は強くなります。酢酸はフェノールより約 ${ratio('phenol', 'acetic')} 倍強く、フェノールはエタノールより約 ${ratio('ethanol', 'phenol')} 倍強い酸です。</p>
      <p>共鳴があるからこそ、カルボン酸は有機化学の酸であり、カルボニルの隣の C–H（アセトンで p<i>K</i><sub>a</sub> 約 ${P.acetone}）が酸性を示すのです。その共役塩基は、電荷を酸素にのせます（第11章）。</p>`,
    cam: { target: [ST.reso, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'q2', look: {}, scene: 'reso',
    fig: "エトキシド、フェノキシド、酢酸イオン",
  },
  {
    kicker: '2.5', title: "誘起効果と軌道", sub: "結合を通した引力、s 性",
    body: `
      <p class="lede">近くにある電気陰性度の大きい原子は、σ 結合を通して電子密度を自分のほうへ引き寄せます。この引力が<b>誘起効果</b>で、共役塩基の負電荷を、少し広く分散させます。</p>
      <table class="data"><tr><th>酸</th><th>p<i>K</i><sub>a</sub></th></tr>${M.INDUCT.map(I => `<tr><td>${N[I.k]}</td><td>${P[I.k]}</td></tr>`).join('')}</table>
      <p>塩素が1つ増えるごとに、酸は強くなります。トリクロロ酢酸は、酢酸より約 ${ratio('acetic', 'cl3acetic')} 倍強い酸です。誘起効果は距離とともに急速に弱まり、3〜4つ先の炭素にある塩素は、ほとんど影響しません。</p>
      <p><b>軌道。</b>電荷が炭素にあるときは、非共有電子対を保持する軌道が重要です。sp 軌道は 50% が s 性で、sp²（33%）や sp³（25%）より、原子核の近くに電子を保持します。</p>
      <table class="data"><tr><th>酸</th><th>陰イオンの軌道</th><th>p<i>K</i><sub>a</sub></th></tr>${M.ORBITAL.map(o => `<tr><td>${N[o.k]}</td><td>${o.hyb}（s 性 ${o.s}%）</td><td>約 ${P[o.k]}</td></tr>`).join('')}</table>
      <p>末端アルキンの H がアミドイオン NH<sub>2</sub><sup>−</sup> で取り除けて、アルケンの H では取り除けないのは、そのためです（第6章）。</p>`,
    cam: { target: [ST.induct, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pull', look: {}, scene: 'induct',
    fig: "酢酸を引っ張る塩素",
  },
  {
    kicker: '2.6', title: "ルイス酸とルイス塩基", sub: "電子対だけで、プロトンは関係ない",
    body: `
      <p class="lede"><b>ルイス塩基</b>は電子対を与え、<b>ルイス酸</b>は電子対を受け取ります。ブレンステッドの塩基はすべてルイス塩基であり、H<sup>+</sup> は数あるルイス酸のうちの1つです。</p>
      <p>三フッ化ホウ素 BF<sub>3</sub> のホウ素には価電子が6個しかなく、p 軌道が空です。アンモニアの非共有電子対がそこを満たして B–N 結合ができ、ホウ素は平面三角形から四面体形に変わります。形式電荷は B が −1、N が +1 です。</p>
      <p>何度も出てくるルイス酸は次のとおりです。</p>
      <ul>
        <li>BF<sub>3</sub>、AlCl<sub>3</sub>、FeBr<sub>3</sub>：芳香族置換のために、ハロゲンや塩化アシルを活性化します（第8章）。</li>
        <li>グリニャール試薬の Mg<sup>2+</sup> や Li<sup>+</sup> などの金属イオン：カルボニル酸素に配位します。</li>
        <li><b>カルボカチオン</b>：結合を3本もち、空の p 軌道をもつ炭素です（第5章と第6章）。</li>
      </ul>
      <p>反応機構の言葉では、ルイス塩基は<b>求核剤</b>（「原子核を好む」、電子に富む）、ルイス酸は<b>求電子剤</b>（電子に乏しい）です。この本のほとんどすべての極性反応は、1つの求核剤が1つの求電子剤を攻撃するもので、求核剤の電子対から求電子剤へ向かう曲がった矢印で描かれます。</p>`,
    cam: { target: [ST.lewis, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'lp', look: {}, scene: 'lewis',
    fig: "BF₃ がアンモニアの非共有電子対を受け取る",
  },
];

export const PLATES = {
  acid: { text: "酢酸 CH₃COOH。酸性なのは O–H の水素。共役塩基の酢酸イオンは、電荷を2つの酸素で共有する。", facts: () => [['pKa', `${P.acetic}`]] },
  base: { text: "水酸化物イオン HO⁻：負電荷をもつ酸素上の非共有電子対が、プロトンに向かって伸びる。", facts: () => [["その共役酸", `水、pKa ${P.water}`]] },
  charge: { text: "負電荷。移動の前は水酸化物イオンに、移動の後は酢酸イオンの酸素にある。", facts: s => [['on', M.xferU(M.tOf(s, 'transfer')).hop > 0.5 ? "酢酸イオンの O" : "水酸化物イオンの O"]] },
  arrows: { text: "矢印1：水酸化物イオンの非共有電子対から H へ。矢印2：O–H 結合から酸の酸素へ。酸素が電子対を保持する。", facts: () => [['arrows', '2'], ["生成される結合", "水の O–H"], ["切断される結合", "酸の O–H"]] },
  ladder: { text: "pKa で並べた酸。低いほど強い。共役塩基は逆で、はしごの上にある酸の塩基は強い。", facts: () => M.LADDER.map(k => [N[k], m(P[k])]) },
  pair: { text: "式の両辺の酸。矢印は強い酸から弱い酸へ向かい、平衡の進む向きを示す。", facts: s => { const p = M.pairNow(M.tOf(s, 'scale')); return [["左の酸", `${N[p.left]}, ${m(P[p.left])}`], ["右の酸", `${N[p.right]}, ${m(P[p.right])}`], ["log K", m(+M.logK(p.left, p.right).toFixed(2))]]; } },
  bars: { text: "第2周期（C、N、O、F）と17族を下る方向（F、Cl、Br、I）の単純な水素化物の pKa。", facts: () => M.ARIO.map(a => [N[a.k], m(P[a.k])]) },
  this: { text: "光っている酸と、その大きさどおりに描いた共役塩基。17族を下るほど陰イオンは大きくなり、電荷が広がり、酸は強くなる。", facts: s => { const a = M.arioNow(M.tOf(s, 'ario')); return [['acid', N[a.k]], ["共役塩基", a.base], ['pKa', m(P[a.k])]]; } },
  ethoxide: { text: "エトキシド：電荷は1つの酸素にあり、逃げ場がない。", facts: () => [["エタノールの pKa", `${P.ethanol}`]] },
  phenoxide: { text: "フェノキシド：電荷が酸素から環のオルト位とパラ位の炭素に広がる。", facts: () => [["フェノールの pKa", `${P.phenol}`]] },
  acetate: { text: "酢酸イオン：電荷が2つの酸素で均等に共有される。", facts: () => [["酢酸の pKa", `${P.acetic}`]] },
  q0: { text: "エトキシドの電荷は、すべて酸素にある。", facts: () => [["電荷を分け合う原子", '1']] },
  q1: { text: "フェノキシドの電荷：共鳴構造では、酸素と3つの環の炭素（オルト、オルト、パラ）。", facts: () => [["電荷を分け合う原子", '4']] },
  q2: { text: "酢酸イオンの電荷：それぞれの酸素に半分ずつ。", facts: () => [["電荷を分け合う原子", "2、両方の O"]] },
  chloro: { text: "カルボキシ基の隣の炭素に塩素が0〜3個ついた酢酸。", facts: s => { const I = M.indNow(M.tOf(s, 'induct')); return [['acid', N[I.k]], ['pKa', `${P[I.k]}`]]; } },
  pull: { text: "C–Cl 結合はどれも塩素のほうに分極している。その引力は σ 結合を伝わり、カルボキシラートから電子密度を引き寄せて、その電荷を落ち着かせる。", facts: s => [['chlorines', `${M.indNow(M.tOf(s, 'induct')).n}`]] },
  pka: { text: "塩素が0、1、2、3個のときの pKa。", facts: () => M.INDUCT.map(I => [N[I.k], `${P[I.k]}`]) },
  adduct: { text: "B–N 結合ができる前と後の三フッ化ホウ素とアンモニア。ホウ素は平面から四面体形になる。", facts: () => [["反応前の B", "価電子6個、sp²"], ["反応後の B", "sp³、形式電荷 −1"], ["反応後の N", "結合4本、形式電荷 +1"]] },
  lp: { text: "窒素の非共有電子対。ルイス塩基の電子。曲がった矢印が、それをホウ素の空の p 軌道へ運ぶ。", facts: () => [['donor', "N（ルイス塩基、求核剤）"], ['acceptor', "B（ルイス酸、求電子剤）"]] },
};
