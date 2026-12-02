// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const B = M.BUTANE, me = M.share(M.AVAL.Me), tb = M.share(M.AVAL.tBu);
const kj = kcal => (kcal * M.KCAL).toFixed(1);

export const PAGES = [
  {
    kicker: "第3章", title: "アルカンとシクロアルカン", sub: "鎖、環、いす形",
    body: `
      <p class="lede">アルカンは、炭素と水素が単結合だけでつながったものです。ほとんど何とも反応しないので、あらゆる官能基がぶら下がるための骨組みになります。それでも、その形は多くのことを決めます。</p>
      <p>単結合は回転するので、鎖はじっとしていません。炭素6個の環は<b>いす形</b>に折れ曲がり、室温では毎秒何万回も、2つのいす形の間で反転します。図ではそれを1回反転させます。赤（アキシアル）の結合はすべてエクアトリアルに、青の結合はすべてアキシアルになります。</p>
      <p>この章では、アルカンの命名、1本の結合に沿って見た鎖の立体配座（ニューマン投影式）、小さな環のひずみ、シクロヘキサンのいす形、そして大きな基がエクアトリアルに入る理由を扱います。</p>`,
    cam: { target: [ST.chair, 0, 0], az: 20, el: 22, dist: 30 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "いす形の間を反転するシクロヘキサン",
  },
  {
    kicker: '3.1', title: "アルカンの命名", sub: "IUPAC の規則、4つの段階",
    body: `
      <p class="lede">体系的な名前があれば、どの化学者も分子を描けます。アルカンの命名は4つの段階で行います。</p>
      <ol>
        <li><b>主鎖を見つける</b>：炭素が途切れずにつながった最も長い鎖です。その長さが語幹を決めます：${M.PREFIX.map((p, k) => `${p}- (${k + 1})`).join(', ')}、そのあとに -アン（-ane）。同じ長さの鎖が2本あるときは、枝の多いほうを選びます。</li>
        <li><b>番号をつける</b>：最初の枝の番号が小さくなる端から数えます。</li>
        <li><b>枝に名前をつける</b>（アルキル基：メチル、エチル、プロピル …）。それぞれに、結合している炭素の番号をつけます。同じものが2つなら ジ-（di-）、3つなら トリ-（tri-）。</li>
        <li><b>組み立てる</b>：枝はアルファベット順に並べ（ジ-、トリ- は無視します）、番号と文字の間はハイフン、番号と番号の間はコンマでつなぎます。</li>
      </ol>
      <p>図の分子は ${M.NAMED.formula} です。最も長い鎖は炭素6個（ヘキサン）です。左端から数えると枝は 2 と 4、右端から数えると 3 と 5 にあります。番号が小さいほうが選ばれ、名前は<b>${M.NAMED.name}</b>になります。エチルがメチルより先に来るのは、アルファベット順だからです。</p>
      <p>よく出る枝分かれした基には、専用の名前があります。イソプロピル、(CH<sub>3</sub>)<sub>2</sub>CH–。<i>tert</i>-ブチル、(CH<sub>3</sub>)<sub>3</sub>C–。環には cyclo-（シクロ）をつけます：シクロヘキサン、メチルシクロヘキサン。</p>`,
    cam: { target: [ST.name, 0.3, 0], az: 0, el: 10, dist: 34 }, lit: 'chain', look: {}, scene: 'name',
    fig: "4-エチル-2-メチルヘキサン",
  },
  {
    kicker: '3.2', title: "立体配座", sub: "1本の結合に沿って見たブタン",
    body: `
      <p class="lede">単結合のまわりで回転しても新しい化合物はできませんが、エネルギーは変わります。そのさまざまな形が<b>立体配座</b>です。</p>
      <p><b>ニューマン投影式</b>は、1本の C–C 結合をまっすぐ見通して描きます。手前の炭素の3本の結合は中心で出会い、奥の炭素は円で表され、その結合は円の後ろから出ています。</p>
      <p>エタンでは、<b>ねじれ形</b>（奥の結合が手前の結合の間にくる）は、<b>重なり形</b>（奥の結合が手前の結合の真後ろにくる）より ${M.ETHANE} kJ/mol 低くなります。これは、3組の結合が重なるための代償で、ねじれひずみといいます。</p>
      <p>C2–C3 のまわりで回したブタンには、もう少し言うべきことがあります。φ は、2つのメチル基の間の角度です。</p>
      <table class="data">
        <tr><th>φ</th><th>立体配座</th><th>エネルギー (kJ/mol)</th></tr>
        <tr><td>180°</td><td>アンチ</td><td>${B.anti}</td></tr>
        <tr><td>60°, 300°</td><td>ゴーシュ：メチル基が 60° 離れる</td><td>${B.gauche}</td></tr>
        <tr><td>120°, 240°</td><td>重なり形、CH<sub>3</sub> が H の後ろ</td><td>${B.eclH}</td></tr>
        <tr><td>0°</td><td>重なり形、CH<sub>3</sub> が CH<sub>3</sub> の後ろ</td><td>${B.eclMe}</td></tr>
      </table>
      <p>ゴーシュで高くなる分は<b>立体ひずみ</b>で、2つのメチル基が近すぎることによるものです。25 °C のブタンは、約 ${(100 * M.antiShare()).toFixed(0)}% がアンチ、${(100 * (1 - M.antiShare())).toFixed(0)}% がゴーシュです。ゴーシュ形が2つあるため、${tex.inline(String.raw`e^{-\Delta E/RT}`)} となります。障壁は低いので、回転が止まることはありません。</p>`,
    cam: { target: [ST.newman, 0, 0], az: 8, el: 8, dist: 30 }, lit: 'now', look: {}, scene: 'newman',
    fig: "C2–C3 に沿って見たブタンと、そのエネルギー",
  },
  {
    kicker: '3.3', title: "環ひずみ", sub: "3員環と4員環がひずんでいる理由",
    body: `
      <p class="lede">sp³ 炭素の結合間の角度は 109.5° が理想です。平らな3員環では 60°、4員環では 90° になってしまいます。</p>
      <table class="data">
        <tr><th>環</th><th>平面の環の角度</th><th>ひずみ (kJ/mol)</th></tr>
        ${M.RINGS.map(r => `<tr><td>${r.name}</td><td>${M.planarAngle(r.n)}°</td><td>${kj(r.kcal)}</td></tr>`).join('')}
      </table>
      <p>ひずみは燃焼で測ります。ひずんだ環の CH<sub>2</sub> 1つあたりが放出する熱は、長い鎖の CH<sub>2</sub> より多く、その超過分を環全体で合計したものがひずみエネルギーです。</p>
      <p>ひずみには3つの原因があり、それが足し合わされます。</p>
      <ul>
        <li><b>角ひずみ</b>：結合角が 109.5° から無理に曲げられること。シクロプロパンの結合は曲がった「バナナ結合」です。</li>
        <li><b>ねじれひずみ</b>：隣り合う炭素の C–H 結合が重なること。シクロプロパンは平面でなければならないので、すべてが重なります。シクロブタンとシクロペンタンは、しわを寄せるように折れて一部を和らげます。</li>
        <li><b>立体ひずみ</b>：環の向こう側で原子どうしが近づきすぎること。</li>
      </ul>
      <p>シクロヘキサンは、いす形に折れ曲がることでこの3つをすべて逃れます（3.4）。グルコースからステロイドまで、6員環が自然界のあちこちにあるのはそのためです。</p>`,
    cam: { target: [ST.rings, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'strain', look: {}, scene: 'rings',
    fig: "炭素3〜6個の環のひずみ",
  },
  {
    kicker: '3.4', title: "いす形", sub: "アキシアルとエクアトリアル",
    body: `
      <p class="lede">シクロヘキサンは平らではありません。炭素が交互に上下する<b>いす形</b>をとり、すべての角度は 109.5° 付近に、すべての C–H 結合はねじれ形に保たれます。つまり、ほぼひずみがありません。</p>
      <p>各炭素には、2種類の水素が1つずつあります。</p>
      <ul>
        <li><b>アキシアル</b>（赤）：環の軸に平行に、まっすぐ上か下を向きます。環に沿って、上下が交互になります。</li>
        <li><b>エクアトリアル</b>（青）：環の縁に沿って外向きに、少しだけ上か下に傾いて出ています。</li>
      </ul>
      <p>環は<b>反転</b>します。上にあった炭素は下がり、下にあった炭素は上がります。途中でエネルギーの高い形（半いす形とねじれ舟形）を通り、障壁は約 ${M.FLIP.barrier} kJ/mol です。室温では、これがひっきりなしに起こります。アキシアルの位置はすべてエクアトリアルに、エクアトリアルの位置はすべてアキシアルになりますが、上は上のままです。上を向いたアキシアルの水素は、少し上を向いたエクアトリアルの水素になります。</p>
      <p><b>いす形の描き方。</b>デッキチェアのようにずらした2本の平行線を描き、そのあと頭と足を描き加えます。アキシアル結合は垂直で、上下が交互になります。エクアトリアル結合は、それぞれ1つ置いた環の結合と平行です。</p>`,
    cam: { target: [ST.chair, 0, 0], az: 12, el: 18, dist: 28 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "反転で入れ替わるアキシアルとエクアトリアル",
  },
  {
    kicker: '3.5', title: "置換シクロヘキサン", sub: "大きな基はエクアトリアルに入る",
    body: `
      <p class="lede">シクロヘキサンにメチル基をつけると、2つのいす形は同じではなくなります。アキシアルのメチル基は、同じ側にある 3 位と 5 位の炭素のアキシアル水素の上にきます。<b>1,3-ジアキシアル相互作用</b>が2つできます。</p>
      <p>どちらも、ゴーシュブタンと同じ込み合いで、約 ${B.gauche} kJ/mol です。したがって、アキシアルのいす形は約 ${M.DIAXIAL} × ${B.gauche} = ${(M.DIAXIAL * B.gauche).toFixed(1)} kJ/mol 高くなります。実測値は ${kj(M.AVAL.Me)} kJ/mol（${M.AVAL.Me} kcal/mol）で、メチル基の<b>A値</b>といいます。</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{equatorial}]}{[\text{axial}]} = e^{\Delta G/RT} = e^{${kj(M.AVAL.Me)}/(0.008314 \times 298)} = ${me.K.toFixed(0)}`)}</div>
      <p>したがって、25 °C のメチルシクロヘキサンの ${(100 * me.eq).toFixed(0)}% は、メチル基がエクアトリアルです。<i>tert</i>-ブチル基（A値は約 ${M.AVAL.tBu} kcal/mol）は ${(100 * tb.eq).toFixed(2)}% がエクアトリアルで、環を固定します。</p>
      <p><b>置換基が2つの場合。</b><i>cis</i> は環の同じ側（どちらも上）、<i>trans</i> は反対側を意味します。どの異性体も、2つのいす形を描いて、大きい基、または多くの基がエクアトリアルになるほうを選びます。<i>trans</i>-1,4-ジメチルシクロヘキサンは両方をエクアトリアルにできますが、<i>cis</i> 異性体では必ず一方がアキシアルになります。</p>`,
    cam: { target: [ST.methyl, 0, 0], az: 16, el: 18, dist: 30 }, lit: 'diaxial', look: {}, scene: 'methyl',
    fig: "メチルシクロヘキサン、エクアトリアルとアキシアル",
  },
];

export const PLATES = {
  alkane: { text: "枝分かれしたアルカン、C₉H₂₀。炭素はすべて sp³ で、C–C 結合と C–H 結合だけ。", facts: () => [['name', M.NAMED.name], ['formula', M.NAMED.formula]] },
  chain: { text: "途切れずにつながった最長の鎖は炭素6個なので、母体はヘキサン。最初の枝に近い端から番号をつける。", facts: () => [['parent', 'hexane'], ['locants', "2（メチル）、4（エチル）"], ["逆向きに数えると", "3、5：大きいので誤り"]] },
  subs: { text: "枝：C2 にメチル基、C4 にエチル基。名前ではアルファベット順に並べる。", facts: () => [['methyl', 'C2'], ['ethyl', 'C4']] },
  front: { text: "ブタンの手前の炭素（C2）：3本の結合が投影図の中心で出会う。そのメチル基は青。", facts: () => [['substituents', "CH₃、H、H"]] },
  back: { text: "奥の炭素（C3）は円の後ろに隠れ、その結合は円の縁から出ている。回転して、赤いメチル基を一緒に回す。", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['conformation', M.confName(p)]]; } },
  curve: { text: "φ に対するエネルギー：アンチ（180°）とゴーシュ（60°、300°）で極小、結合が重なるところで極大。", facts: () => [['anti', `${B.anti}`], ['gauche', `${B.gauche} kJ/mol`], ["CH₃/H が重なり", `${B.eclH} kJ/mol`], ["CH₃/CH₃ が重なり", `${B.eclMe} kJ/mol`]] },
  now: { text: "曲線上の現在の立体配座。", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['E', `${M.butaneE(p).toFixed(1)} kJ/mol`]]; } },
  strain: { text: "各環のひずみエネルギー：CH₂ の数が同じでひずみのない鎖と比べた、燃焼熱の超過分。", facts: () => M.RINGS.map(r => [r.name, `${kj(r.kcal)} kJ/mol`]) },
  ...Object.fromEntries(M.RINGS.map(r => [r.key, { text: `${r.name[0].toUpperCase() + r.name.slice(1)}、(CH₂)${String.fromCharCode(0x2080 + r.n)}。`, facts: () => [["平面の環の角度", `${M.planarAngle(r.n)}°`], ['strain', `${kj(r.kcal)} kJ/mol`]] }])),
  ring: { text: "いす形のシクロヘキサン：3つの炭素が上、3つが下で、交互に並ぶ。C–C 結合はすべてねじれ形。", facts: s => [['now', M.flipU(M.tOf(s, 'chair')) < 0.5 ? "最初のいす形" : "反転後のいす形"]] },
  axial: { text: "最初アキシアルだった6個の水素：3つは上、3つは下で、交互に並ぶ。反転後はエクアトリアルになるが、同じ面にとどまる。", facts: () => [['count', '6'], ['direction', "環の軸に平行"]] },
  equatorial: { text: "最初エクアトリアルだった6個で、縁に沿って外向き。反転後はアキシアルになる。", facts: () => [['count', '6']] },
  mecy: { text: "2つのいす形の間を反転するメチルシクロヘキサン：メチル基がエクアトリアル、そのあとアキシアル。", facts: () => [["ΔG（A値）", `${kj(M.AVAL.Me)} kJ/mol`], ["25 °C での K", `${me.K.toFixed(0)}`], ['equatorial', `${(100 * me.eq).toFixed(0)}%`]] },
  diaxial: { text: "メチル基がアキシアルだと、同じ面にある C3 と C5 のアキシアル水素がそれに押される。ゴーシュブタンと同じ相互作用が2つある。", facts: () => [['interactions', `${M.DIAXIAL}`], ["それぞれ約", `${B.gauche} kJ/mol`]] },
};
