// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const a1 = M.observed(1), a50 = M.observed(0.5);

export const PAGES = [
  {
    kicker: "第4章", title: "立体化学", sub: "分子とその鏡像",
    body: `
      <p class="lede">あなたの両手は互いに鏡像で、どう回しても左手を右手の手袋に合わせることはできません。多くの分子も同じです。原子も結合も同じなのに、2つの異なる化合物なのです。</p>
      <p>図は、ブロモクロロフルオロメタン CHFClBr とその鏡像を示しています。右側は連続して回転しますが、どんな角度でも左側とは重なりません。</p>
      <p>このような対は、においや味が違い、薬としての働きも違います。出会う酵素や受容体自体がキラルだからです。この章では、キラリティーと立体中心、R と S による命名、旋光性、2つの立体中心をもつ分子（ジアステレオマーとメソ化合物）、そしてアルケンの cis–trans 異性体を扱います。</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'right', look: {}, scene: 'mirror',
    fig: "CHFClBr とその鏡像",
  },
  {
    kicker: '4.1', title: "キラリティー", sub: "重ね合わせられない鏡像",
    body: `
      <p class="lede">分子が鏡像と重ね合わせられないとき、その分子は<b>キラル</b>です。この2つの鏡像の形が<b>鏡像異性体</b>（エナンチオマー）です。</p>
      <p>ふつうの原因は<b>立体中心</b>（キラル中心）です。4つの異なる基と結合した sp³ 炭素のことです。CHFClBr の炭素には H、F、Cl、Br がついています。どれか2つの基を入れ替えると、鏡像異性体になります。</p>
      <p><b>鏡面</b>（分子を、互いに鏡像になる2つの半分に分ける面）をもつ分子は<b>アキラル</b>で、その鏡像と重なります。CH<sub>2</sub>ClBr には同じ H が2つあるので、C、Cl、Br を通る面が鏡面になります。化合物は1つで、鏡像異性体はありません。</p>
      <p>鏡像異性体は、ふつうの溶媒中での沸点、融点、密度、溶解度がすべて同じです。違うのは、ほかのキラルなものとの相互作用だけで、たとえば平面偏光（4.3）や、酵素のようなキラルな分子との相互作用です。(R)-カルボンはスペアミントの、(S)-カルボンはキャラウェイの香りがします。</p>
      <p><b>立体中心の見つけ方。</b>4つの異なる基をもつ sp³ 炭素を探します。CH<sub>2</sub>、CH<sub>3</sub>、sp² 炭素は立体中心になりません。最初の原子だけでなく、基全体を比べます。2-ブタノールでは、C2 に H、OH、CH<sub>3</sub>、CH<sub>2</sub>CH<sub>3</sub> がついていて、4つとも異なる基です。</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 28 }, lit: 'plane', look: {}, scene: 'mirror',
    fig: "CHFClBr の鏡像異性体",
  },
  {
    kicker: '4.2', title: "立体中心の命名：R と S", sub: "カーン・インゴルド・プレログ則",
    body: `
      <p class="lede">各立体中心には、カーン・インゴルド・プレログ（CIP）則によって <b>R</b> または <b>S</b> の記号がつきます。</p>
      <ol>
        <li><b>4つの基に順位をつけます。</b>立体中心に直接ついた原子の原子番号で決め、大きいほうが優先順位が高くなります。2-ブタノールでは、O（${M.Z.O}）が1番目、H（${M.Z.H}）が最後です。</li>
        <li><b>同順位なら</b>、1つ外側の原子で比べます。エチル基の最初の炭素には (C, H, H)、メチル基には (H, H, H) がついています。最初に差が出る点で C が H に勝つので、エチル基がメチル基より上位です。</li>
        <li><b>二重結合は2回数えます。</b>C=O は、C が2つの O と結合しているものとして扱います。</li>
        <li><b>分子を回して</b>、最下位（4番目）が自分から遠ざかる向きにし、1 → 2 → 3 とたどります。時計回りなら <b>R</b>（<i>rectus</i>、右）、反時計回りなら <b>S</b>（<i>sinister</i>、左）です。</li>
      </ol>
      <p>図では、H（青）が紙面の奥を向いています。OH → エチル基 → メチル基は反時計回りなので、<b>(${M.CIP.label})-2-ブタノール</b>です。</p>
      <p><b>近道。</b>最下位が手前を向いているときは、いつもどおりにたどって、答えを逆にします。くさび線と破線で描いた図では、どれか2つの基を入れ替えると、R と S が入れ替わります。</p>
      <p>R と S は命名規則から決まるもので、その化合物が光をどちらに回すかとは無関係です。(S)-2-ブタノールは (+) ですが、ほかの S 化合物は (−) のこともあります。</p>`,
    cam: { target: [ST.cip, 0, 0], az: 0, el: 0, dist: 26 }, lit: 'sweep', look: {}, scene: 'cip',
    fig: "(S)-2-ブタノールの立体の決め方",
  },
  {
    kicker: '4.3', title: "旋光性", sub: "光の面を回す",
    body: `
      <p class="lede">キラルな化合物は、平面偏光の面を回転させます。鏡像異性体は、同じ大きさで逆向きに回転させます。時計回りが (+)、右旋性で、反時計回りが (−)、左旋性です。</p>
      <p><b>旋光計</b>は、観測された旋光度 α を測ります。これは光が通る試料の量に依存するので、<b>比旋光度</b>として報告します。</p>
      <div class="eq">${tex(String.raw`[\alpha] = \frac{\alpha}{l\,c} \qquad (l \text{ in dm},\ c \text{ in g/mL})`)}</div>
      <p>(S)-2-ブタノールの [α] は、そのままで約 +${M.ROT.spec}° です。純粋な液体を入れた ${M.ROT.l} dm のセル（密度 ${M.ROT.d} g/mL）では、α = ${M.ROT.spec} × ${M.ROT.l} × ${M.ROT.d} = +${a1.toFixed(1)}° になります。図では、見えるように回転を四倍にして描いています。</p>
      <p>鏡像異性体の 50:50 混合物、つまり<b>ラセミ体</b>は、光をまったく回転させません。片方が多い混合物には<b>鏡像異性体過剰率</b>があります。</p>
      <div class="eq">${tex(String.raw`ee = \frac{\alpha_\text{observed}}{\alpha_\text{pure}} \times 100\% = \%\,\text{major} - \%\,\text{minor}`)}</div>
      <p>75% S と 25% R は ee 50% で、同じセルで光を半分だけ回し、+${a50.toFixed(1)}° になります。</p>`,
    cam: { target: [ST.polar, 0, 0], az: 24, el: 16, dist: 26 }, lit: 'light', look: {}, scene: 'polar',
    fig: "旋光計",
  },
  {
    kicker: '4.4', title: "ジアステレオマーとメソ化合物", sub: "2つの立体中心",
    body: `
      <p class="lede"><i>n</i> 個の立体中心をもつ分子には、最大で 2<sup><i>n</i></sup> 個の立体異性体があります。酒石酸には立体中心が2つあるので、最大で ${M.maxStereo(2)} 個です。RR、SS、RS、SR です。</p>
      <ul>
        <li><b>(R,R) と (S,S)</b> は互いに鏡像で、鏡像異性体です。ブドウに含まれる天然の酒石酸は (R,R) です。</li>
        <li><b>(R,S) と (S,R)</b> は、実は同じ化合物です。2つの半分が互いに鏡像なので、分子全体が内部に鏡面（赤）をもち、立体中心があるのにアキラルです。これが<b>メソ化合物</b>です。酒石酸の立体異性体は、4つではなく3つです。</li>
        <li>(R,R) とメソ体は、鏡像ではない立体異性体で、<b>ジアステレオマー</b>です。</li>
      </ul>
      <p>ジアステレオマーは、鏡像異性体と違い、融点、溶解度、NMR スペクトルなどの物理的性質が異なります。ふつうの方法で分離できます。ラセミ体を<b>分割</b>するのはこのためです。キラルな化合物の一方の鏡像異性体と反応させて2つのジアステレオマーにし、それらを分離してから、キラルな相手を再び取り外します。</p>
      <p><b>見分け方。</b>2つの立体異性体の記号を比べます。すべての中心が反転していれば（RR と SS）鏡像異性体、一部だけ反転していれば（RR と RS）ジアステレオマーです。</p>`,
    cam: { target: [ST.tart, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'mesoplane', look: {}, scene: 'tart',
    fig: "3つの酒石酸",
  },
  {
    kicker: '4.5', title: "アルケンの立体異性体：cis、trans、E、Z", sub: "二重結合のまわりは回らない",
    body: `
      <p class="lede">π 結合は、壊れずにねじれることはできません（1.2）。そのため、C=C 上の基は、どちらか一方の側に固定されます。</p>
      <p>2-ブテンには2つの化合物があります。<b>cis</b>：メチル基が同じ側（沸点 ${M.BUTENE[0].bp} °C）。<b>trans</b>：反対側（沸点 ${M.BUTENE[1].bp} °C）。この2つはジアステレオマーで、鏡像ではない立体異性体です。</p>
      <p>アルケンに cis–trans 異性体があるのは、二重結合の各炭素に、2つの異なる基がついている場合だけです。プロペン（CH<sub>3</sub>CH=CH<sub>2</sub>）にはありません。一方の炭素に H が2つあるからです。</p>
      <p>3つまたは4つの異なる基をもつアルケンでは、cis と trans があいまいです。<b>E/Z</b> 方式では、かわりに CIP の順位を使います。各炭素の2つの基に順位をつけ、優先順位の高い2つの基が同じ側にあれば <b>Z</b>（<i>zusammen</i>、一緒）、反対側にあれば <b>E</b>（<i>entgegen</i>、反対）です。cis-2-ブテンは (Z)-2-ブテンです。</p>
      <p>環にも cis–trans があります。cis-1,2-ジメチルシクロヘキサンは、2つのメチル基が環の同じ面にあります（3.5）。</p>`,
    cam: { target: [ST.ez, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'cisbutene', look: {}, scene: 'ez',
    fig: "cis- と trans-2-ブテン",
  },
];

export const PLATES = {
  left: { text: "ブロモクロロフルオロメタン。炭素（赤）には、4つの異なる原子がついている：立体中心。", facts: () => [['groups', "H、F、Cl、Br"], ['label', 'R']] },
  right: { text: "回転する、その鏡像。どちらを向けても、少なくとも2つの原子が、左のものでは別の原子がある場所にくる。", facts: s => [['turned', `${((M.mirrorTurn(M.tOf(s, 'mirror')) * 180 / Math.PI) % 360).toFixed(0)}°`], ['label', 'S']] },
  plane: { text: "鏡。右側のすべての原子は、左側の原子の映った像。", facts: () => [] },
  butanol: { text: "(S)-2-ブタノール。C–H（青）がまっすぐ奥へ向くように回してある。", facts: () => M.CIP.names.map((n, k) => [`priority ${k + 1}`, n]) },
  sweep: { text: "矢印は優先順位 1 → 2 → 3 をたどる。4 を奥にして反時計回り：S。", facts: () => [['direction', 'counterclockwise'], ['label', M.CIP.label]] },
  away: { text: "最下位の基 H は、規則どおり、見る人から遠ざかる向き。", facts: () => [["原子番号", `${M.Z.H}`]] },
  tube: { text: "液体を入れた 1 dm のセル。光は1つの面に偏光して入る。", facts: () => [['l', `${M.ROT.l} dm`], ["c（そのまま）", `${M.ROT.d} g/mL`]] },
  mols: { text: "試料の分子：S（灰色の中心）と R（青い中心）が、この試料の割合で含まれる。", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')); return [['sample', x.name], ['ee', `${Math.abs(100 * x.ee).toFixed(0)}%`]]; } },
  light: { text: "キラルな試料を光が通るにつれて回る偏光面（見やすいよう 4× で描いている）。", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')), a = M.observed(x.ee); return [["観測された α", `${a < -0.01 ? '−' : '+'}${Math.abs(a).toFixed(1)}°`]]; } },
  rrtart: { text: "(2R,3R)-酒石酸：キラル。天然の形。", facts: () => [['stereocenters', "2（赤）"], ['labels', "R, R"]] },
  sstart: { text: "(2S,3S)-酒石酸：(R,R) の鏡像異性体。", facts: () => [['labels', "S, S"]] },
  mesotart: { text: "メソ酒石酸。鏡面が見えるよう重なり形で描いてある。立体中心は2つだが、アキラル。", facts: () => [['labels', "R, S"], ["光学活性", 'no']] },
  mesoplane: { text: "内部の鏡面：上半分が下半分に映る。", facts: () => [] },
  cisbutene: { text: "cis-2-ブテン、(Z)：2つのメチル基（赤）が二重結合の同じ側にある。", facts: () => [['bp', `${M.BUTENE[0].bp} °C`]] },
  transbutene: { text: "trans-2-ブテン、(E)：メチル基が反対側にある。", facts: () => [['bp', `${M.BUTENE[1].bp} °C`]] },
};
