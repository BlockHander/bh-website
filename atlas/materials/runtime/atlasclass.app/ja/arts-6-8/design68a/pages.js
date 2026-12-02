// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const dl = xs => `<ul class="rules">${xs.map(([k, v]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${v}.</li>`).join('')}</ul>`;

export const PAGES = [
  {
    kicker: "第1章", title: "デザインの要素と原則", sub: "作品の部分と、その配置のしかた",
    body: `
      <p class="lede">洞くつの壁画からゲームのポスターまで、どんな作品も、同じいくつかの部分でできています。芸術家はそれを<b>美術の要素</b>とよびます。</p>
      ${dl(M.ELEMENTS)}
      <p><b>デザインの原則</b>は、芸術家がそれらの要素を配置する方法です。何を目立たせるか、何をくり返すか、重さをどこに置くか。この章では、強調、統一と変化、コントラスト、バランス、プロポーションの5つを順に見ていきます。</p>
      <p>言葉を知ることには、2つのはたらきがあります。作品をつくるとき、目的をもって計画できます。作品を見るとき、見えるものと、それがうまくはたらく理由を説明できます。</p>
    `,
    cam: cam('open', 44, { dy: 1.6, el: 10 }), lit: 'e_color', look: {}, scene: 'open',
    fig: "7つの要素",
  },
  {
    kicker: '1.1', title: "強調", sub: "焦点：目が最初に見るもの",
    body: `
      <p class="lede"><b>強調</b>は、作品の1つの部分を目立たせます。その部分が<b>焦点</b>です。</p>
      <p>目は、まず<b>ちがう</b>ものへ向かいます。この図では、${M.CELLS - 1} 個の円盤が同じで、1つだけがちがいます。それを、順に3つの方法でちがうものにします。</p>
      ${dl(M.WAYS.map(([k, v]) => [`by ${k}`, v]))}
      <p>画家は、光、色、配置で同じことをします。焦点は、まん中よりも堅苦しくなく感じられる、中心から少しずらして、3分の1ほどのところに置かれることがよくあります。</p>
      <p>焦点が1つなら、はっきりします。5つのものが全部注目をうばおうとすると、どれも勝てません。</p>
    `,
    cam: cam('emph', 46, { dy: 3.2 }), lit: 'focal', look: {}, scene: 'emph',
    fig: "焦点になった1つの円盤",
  },
  {
    kicker: '1.2', title: "統一と変化", sub: "まとまりと、おもしろさを保つこと",
    body: `
      <p class="lede"><b>統一</b>は、作品のすべての部分がまとまっているという感じです。<b>変化</b>は、おもしろさを保つために、ちがいを使うことです。</p>
      <p>この図は、1つのモチーフ、正方形を ${M.MOTIFS} 回くり返します。すべて同じなら、まとまっていますが退屈です。次に、正方形の大きさが変わり、回転し、1つは色が変わります。それでも、形を共有しているので、1つの仲間に見えます。</p>
      <p>統一をつくる方法：形、色、線をくり返す。限られた配色を使う。ものをそろえる。変化を加える方法：大きさ、向き、色、質感を変える。</p>
      <p>統一が多すぎると退屈で、変化が多すぎると混乱します。多くのすぐれた作品は、そのあいだにあります。</p>
    `,
    cam: cam('unity', 50, { dy: 2.6 }), lit: 'variant', look: {}, scene: 'unity',
    fig: "モチーフ：同じものから変化へ",
  },
  {
    kicker: '1.3', title: "コントラスト", sub: "強いちがいを、となり合わせに",
    body: `
      <p class="lede"><b>コントラスト</b>は、となり合わせに置かれた2つのもののあいだの強いちがいです。明と暗、大と小、あらいとなめらか、暖と寒。</p>
      <p>明度のコントラストがいちばん強いものです。<b>明度スケール</b>は白から黒へ段階的にならびます。これは ${M.STEPS} 段階です。この図の黒い正方形は黒のままで、後ろの背景が白から黒へ段階的に変わります。</p>
      <p>白い背景では、正方形は ${M.contrastOf(0, M.FIG_STEP)} 段階はなれていて、とび出して見えます。黒い背景では、${M.contrastOf(M.FIG_STEP, M.FIG_STEP)} 段階しかはなれていないので、見えなくなります。</p>
      <p>だから、芸術家はまず明度を確かめます。絵を目を細めて見ると、コントラストがいちばん大きい部分に目が止まります。</p>
    `,
    cam: cam('contrast', 44, { dy: 3.2 }), lit: 'figure', look: {}, scene: 'contrast',
    fig: "変わる背景の上の黒い正方形",
  },
  {
    kicker: '1.4', title: "天秤", sub: "左右対称と非対称",
    body: `
      <p class="lede"><b>バランス</b>は、視覚的な重さが作品全体にどう分けられているかで、どちらの側もたおれそうに感じられないようにすることです。</p>
      <p><b>左右対称</b>のバランスは、ちょうちょうのように、片側をもう片側に写します。同じ重さの2つの形が、中央から同じ距離にあります。落ち着いて、あらたまった感じがします。</p>
      <p><b>非対称</b>のバランスは、シーソーのように、ちがうものを使いながら、それでもつり合って感じられます。小さくて暗い形は、大きさから想像するより視覚的な重さがあるので、より遠くに置けば、大きくて明るい形とつり合えます。この図では、片側の ${M.ASYM.big.w} × ${M.ASYM.big.d} と、反対側の ${M.ASYM.small.w} × ${M.ASYM.small.d} は、どちらも ${M.torque(M.ASYM.big)} になります。</p>
      <p>暗い明度、鮮やかな色、細かい描写、孤立は、どれも視覚的な重さを加えます。非対称のバランスのほうが、たいてい生き生きと感じられます。</p>
    `,
    cam: cam('balance', 46, { dy: 3 }), lit: 'right', look: {}, scene: 'balance',
    fig: "視覚的な重さのシーソー",
  },
  {
    kicker: '1.5', title: "プロポーションとスケール", sub: "部分と部分、そして大きさと世界",
    body: `
      <p class="lede"><b>プロポーション</b>は、1つの部分の大きさを、別の部分や全体とくらべたものです。<b>スケール</b>は、ものの大きさを、予想される大きさや人間の体とくらべたものです。</p>
      <p>芸術家は、体を自分の頭の大きさではかります。大人の人物は、約 <b>${M.HEADS} 頭身</b>です（実際の人は、約7から8まで差があります）。目は、頭の<b>半分</b>の高さにあり、初心者が描くよりも低い位置です。</p>
      <p>わざとプロポーションをくずすのも、1つの道具です。マンガは、キャラクターを幼く、またはおもしろく見せるために、大きな頭をつけます。橋ほどの大きさのスプーンのような、身近なものの巨大な彫刻は、そのスケールで私たちをおどろかせます。</p>
    `,
    cam: cam('prop', 34, { dy: 3.8 }), lit: 'heads', look: {}, scene: 'prop',
    fig: "7½頭身の人物",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.ELEMENTS.map(([k, v]) => [`e_${k}`, { text: `${k[0].toUpperCase() + k.slice(1)}: ${v}.`, facts: () => [['kind', "美術の要素"]] }])),
  grid: { text: `${M.CELLS - 1} 個の円盤、すべて同じ。同じであることが、1つのちがう円盤を目立たせる。`, facts: () => [['discs', `${M.CELLS - 1}`], ['size', "変わらない"], ['value', 'dark']] },
  focal: { text: "焦点：ちがう円盤。", facts: s => [["ちがいをつくるもの", M.WAYS[M.emphAt(s).k][0]], ['place', "中心からずれている"]] },
  motif: { text: `${M.MOTIFS} 回くり返された正方形。くり返しは、統一をつくる最も単純な方法。`, facts: () => [['shape', 'square'], ['repeats', `${M.MOTIFS}`]] },
  variant: { text: "1つのタイルは形を保ったまま色が変わる：統一された仲間の中の変化。", facts: () => [['changes', 'color'], ['keeps', 'shape']] },
  scale7: { text: `白から黒までの ${M.STEPS} 段階の明度スケール。`, facts: () => [['steps', `${M.STEPS}`], ['ends', "白と黒"]] },
  ground: { text: "背景（地）は、白から黒へ、そしてもどる。", facts: s => [["背景の段階", `${M.groundAt(s)} of ${M.STEPS - 1}`]] },
  figure: { text: "黒い正方形。どれだけ目立つかは、後ろの背景による。", facts: s => [["その段階", `${M.FIG_STEP}`], ["段階のへだたり", `${M.contrastOf(M.groundAt(s), M.FIG_STEP)}`]] },
  beam: { text: "絵の中央を、シーソーの支点として描いたもの。", facts: () => [["水平になるのは", "重さ × 距離が同じ"]] },
  left: { text: "左側：非対称の配置では、中央に近い大きくて明るい形。", facts: () => [["重さ × 距離", `${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.torque(M.ASYM.big)}`]] },
  right: { text: "右側：中央から遠い小さくて暗い形。", facts: () => [["重さ × 距離", `${M.ASYM.small.w} × ${M.ASYM.small.d} = ${M.torque(M.ASYM.small)}`]] },
  figure7: { text: `立っている大人の人物。約 ${M.HEADS} 頭身。`, facts: () => [['height', `${M.HEADS} heads`], ['eyes', "頭の半分の高さ"]] },
  heads: { text: "ものさしとして使う頭：人物のそばに頭をつみ重ねて、プロポーションを確かめる。", facts: s => [['counted', `${M.headsAt(s)} heads`]] },
};
