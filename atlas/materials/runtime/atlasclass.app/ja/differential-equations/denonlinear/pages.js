// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const [dRe, dIm] = M.eig2(M.jac(0))[0], [sU, sS] = M.eig2(M.jac(Math.PI)).map(e => e[0]).sort((a, b) => b - a);
const nodeEv = M.eig2(M.compJ(0.5, 0.5)).map(e => e[0]).sort((a, b) => b - a);

export const PAGES = [
  {
    kicker: "第7章", title: "非線形システム", sub: "平衡点、線形化、周期軌道",
    body: `
      <p class="lede">振り子は ${t(String.raw`\theta'' = -\sin\theta`)} に従います（長さを <i>g</i> に等しいとし、単位は任意）。ω = θ′ とおくとシステムとして、</p>
      <div class="eq">${tex(String.raw`\theta' = \omega, \qquad \omega' = -\sin\theta`)}</div>
      <p>正弦があるので<b>非線形</b>で、θ(<i>t</i>) の初等関数による公式はありません。それでも位相平面はすべてを示してくれます。${t(String.raw`\omega' = -\sin\theta`)} に ω を掛けて積分すると、エネルギー</p>
      <div class="eq">${tex(String.raw`E = \tfrac12\omega^2 - \cos\theta`)}</div>
      <p>がどの軌道に沿っても一定になるので、軌道はその等高線です。小さな揺れ（<i>E</i> &lt; 1）は、ぶら下がった静止点のまわりの閉じたループです。大きな揺れ（<i>E</i> &gt; 1）は頂上を越えて横へ走り去ります。振り子が回転するのです。その間にある青い線が<b>セパラトリクス</b> <i>E</i> = 1 で、ちょうど頂上に届く揺れです。</p>
      <p>2 rad から放すと、振り子が戻ってくるのに ${f(M.PEND_PER)} かかり、小さな揺れの ${f(M.SMALL_PER)} ではありません。大きな揺れは遅いのです。この章では、解かずにこうした図を読みます。平衡点（7.1）、捕食者（7.2）、競争者（7.3）、リミットサイクル（7.4）です。</p>`,
    cam: cam('pend', 31, { az: 10, el: 8, dx: -2.3 }), lit: 'pendRun', look: {}, scene: 'pend',
    fig: "位相平面の中の振り子",
  },
  {
    kicker: '7.1', title: "平衡点と線形化", sub: "不動点を拡大して見る",
    body: `
      <p class="lede">摩擦を加えます：${t(String.raw`\theta'' + 0.5\theta' + \sin\theta = 0`)}。システム ${t(String.raw`\theta' = \omega,\ \omega' = -0.5\omega - \sin\theta`)} には<b>平衡点</b>、つまり両方の変化率が消える点があり、ω = 0 かつ ${t(String.raw`\sin\theta = 0`)} の所にあります。ぶら下がった状態（θ = 0、2π）と、頂上でつり合った状態（θ = π）です。</p>
      <p>平衡点の近くでは、非線形システムは線形システムのように振る舞います。各変化率を接平面、つまり1次のテイラー項で置き換えます。偏導関数の行列が<b>ヤコビ行列</b>です。</p>
      <div class="eq">${tex(String.raw`J = \begin{pmatrix} \partial_\theta\theta' & \partial_\omega\theta' \\ \partial_\theta\omega' & \partial_\omega\omega' \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -\cos\theta & -0.5 \end{pmatrix}`)}</div>
      <ul>
        <li>(0, 0) では：${t(String.raw`\lambda^2 + 0.5\lambda + 1 = 0`)}、${t(String.raw`\lambda = ${f(dRe)} \pm ${f(Math.abs(dIm), 3)}i`)}。<b>渦状の沈点</b>で、揺れは減衰して消えます。</li>
        <li>(π, 0) では：${t(String.raw`\lambda^2 + 0.5\lambda - 1 = 0`)}、${t(String.raw`\lambda = ${f(sU, 3)},\ ${f(sS, 3).replace('−', '-')}`)}。<b>鞍点</b>で、頂上でつり合っていても落ちてしまいます。</li>
      </ul>
      <p>固有値の実部が 0 でないとき、線形の型はそのまま引き継がれます（ハートマン・グロブマンの定理）。中心では成り立ちません。小さな非線形項が、それをゆっくりした渦に変えうるからです。赤い振り子は頂上を1回越えて回り、1回転後の 2π で落ち着きます。</p>`,
    cam: cam('damped', 23, { az: -8 }), lit: 'dEq', look: {}, scene: 'damped',
    fig: "減衰のある振り子",
  },
  {
    kicker: '7.2', title: "捕食者と被食者", sub: "ロトカ・ヴォルテラ方程式",
    body: `
      <p class="lede">被食者 <i>x</i> は単独なら増え、捕食者 <i>y</i> は単独なら死に絶えます。出会いは <i>xy</i> に比例する率で起こり、捕食者を養い、被食者を減らします。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - 0.5y) \\ y' &= y(-0.75 + 0.25x) \end{aligned}`)}</div>
      <p>平衡点は鞍点の (0, 0) と (${M.LV_EQ.join(', ')}) で、後者では、それぞれの個体数がもう一方を一定に保ちます。そこでのヤコビ行列は ${t(String.raw`\begin{pmatrix} 0 & -1.5 \\ 0.5 & 0 \end{pmatrix}`)}、${t(String.raw`\lambda = \pm ${f(Math.sqrt(0.75), 3)}i`)} で、中心です。線形化だけでは信頼できません。</p>
      <p>方程式どうしを割って変数を分離すると決着がつきます。量</p>
      <div class="eq">${tex(String.raw`V = 0.25x - 0.75\ln x + 0.5y - \ln y`)}</div>
      <p>はどの解でも一定なので、軌道はその閉じた等高線です。個体数は永遠に循環します。被食者が急増し、捕食者が続き、被食者が激減し、捕食者が飢えます。右側では、被食者（青）が先にピークを迎え、捕食者（赤）がその後に続きます。</p>
      <p>(3, 4.5) からの赤い軌道は1周に ${f(M.LV_PER)} かかり、小さな軌道は ${t(String.raw`2\pi/\sqrt{0.75}`)} ≈ ${f(M.LV_SMALL_PER)} かかります。どの周期で平均しても、個体数は平衡点 (3, 2) に等しくなります。</p>`,
    cam: { ...pair('lv', 'lvT', 34), target: [(CENTER.lv[0] + CENTER.lvT[0]) / 2 - 0.6, CENTER.lv[1], 0] }, lit: 'lvRun', look: {}, scene: 'lv',
    fig: "捕食者と被食者",
  },
  {
    kicker: '7.3', title: "競争する種", sub: "共存か排除か",
    body: `
      <p class="lede">同じ餌を食べる2つの種は、それぞれロジスティックに増え、互いを押しのけます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - x - y) \\ y' &= y(0.75 - y - 0.5x) \end{aligned}`)}</div>
      <p>両方の変化率をゼロとおくと、4つの平衡点が得られます。そのヤコビ行列は次のとおりです。</p>
      <ul>
        <li>(0, 0)：λ = 1, 0.75、湧点。小さな個体数は増えます。</li>
        <li>(1, 0) と (0, 0.75)：鞍点（λ = −1, 0.25 と 0.25, −0.75）。どちらの種も単独のところに、もう一方が侵入できます。</li>
        <li>(0.5, 0.5)：λ = ${f(nodeEv[0], 3)}、${f(nodeEv[1], 3)}、<b>安定結節点</b>。</li>
      </ul>
      <p>両方の種が存在するどの軌道も (0.5, 0.5) に行き着きます。つまり<b>共存</b>します。赤い軌道は、<i>x</i> が環境収容力に近く、<i>y</i> が少数の状態から始まります。<i>y</i> が侵入し、両者は一緒に落ち着きます。</p>
      <p>結果は、各種が相手をどれだけ強く押さえつけるかで決まります。ここでは、どちらの種も自分の環境収容力にあっても、もう一方が侵入する余地を残します（単独種の点はどちらも鞍点）。そのため共存します。競争が強くなると、それらの点は安定になり、中間の点は鞍点になって、一方の種が勝ちます。どちらが勝つかは出発点しだいで、これを<b>競争排除</b>といいます。</p>`,
    cam: cam('compete', 23, { az: 6 }), lit: 'cEq', look: {}, scene: 'compete',
    fig: "2つの種が一緒に落ち着く",
  },
  {
    kicker: '7.4', title: "リミットサイクル", sub: "孤立した閉軌道",
    body: `
      <p class="lede">ファンデルポール振動子は、もとは真空管回路のモデルで、符号が変わる減衰をもちます。</p>
      <div class="eq">${tex(String.raw`x'' - (1 - x^2)x' + x = 0 \qquad\text{or}\qquad x' = y,\quad y' = (1 - x^2)y - x`)}</div>
      <p>|<i>x</i>| &lt; 1 では減衰は負でエネルギーを送り込み、|<i>x</i>| &gt; 1 では正でエネルギーを奪います。唯一の平衡点である原点では ${t(String.raw`J = \begin{pmatrix} 0 & 1 \\ -1 & 1 \end{pmatrix}`)} と ${t(String.raw`\lambda = \tfrac12 \pm ${f(Math.sqrt(0.75), 3)}i`)} で、渦状の湧点です。</p>
      <p>小さな振動は大きくなり、大きな振動は小さくなるので、どちらもその間にある1つの閉軌道、青い<b>リミットサイクル</b>に近づきます。中心の軌道と違って孤立しており、近くの軌道は内側からも外側からも、その上に渦を巻いて近づきます。出発点によらず、<i>x</i> は ±${f(M.VDP_AMP)} の間を、周期 ${f(M.VDP_PER)} で振れます。</p>
      <p><b>ポアンカレ・ベンディクソンの定理</b>は、平面で新しく現れるのはこれだけだと述べます。平衡点から離れたままの有界な軌道は、閉軌道に近づかなければなりません。3次元にはもっと多くの余地があり、カオスも含まれます。</p>`,
    cam: cam('cycle', 23, { az: -6 }), lit: 'limitCycle', look: {}, scene: 'cycle',
    fig: "ファンデルポールのリミットサイクル",
  },
];

const run = (tab, key, T, n = ['x', 'y']) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [[n[0], f(p[0])], [n[1], f(p[1])]]; };
export const PLATES = {
  pendField: { text: "各状態 (θ, ω) で、動く向きは (ω, −sin θ)。", facts: () => [['equilibria', "θ = 0, ±π, ±2π"]] },
  pendFamily: { text: "軌道はエネルギー ω²/2 − cos θ の等高線です：エネルギー 1 より下では閉じたループ、上では走り去る曲線です。", facts: () => [["描かれたエネルギー", M.PEND_E.filter(e => e !== 1).map(e => f(e, 1)).join(', ')]] },
  separatrix: { text: "エネルギーがちょうど 1：ω = ±2cos(θ/2)。頂上に着くまでに永遠にかかります。", facts: () => [["頂上は", "θ = ±π"]] },
  pendEq: { text: "ぶら下がった状態、θ = 0 と ±2π：中心。頂上でつり合った状態、θ = ±π：鞍点。", facts: () => [['stable', 'hanging'], ['unstable', "上にある方"]] },
  pendRun: { text: "2 rad から静止状態で放す：エネルギー −cos 2、閉じたループ1つ。", facts: s => { const p = M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER)); return [['θ', f(p[0])], ['ω', f(p[1])], ['period', f(M.PEND_PER)]]; } },
  pendulum: { text: "振り子そのもの。赤い点とともに揺れます。", facts: s => [['θ', f(M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER))[0])]] },
  dField: { text: "減衰のある場：摩擦がすべての矢印を ω = 0 のほうへ傾けます。", facts: () => [['damping', '0.5']] },
  dFamily: { text: "どの軌道も、ぶら下がった静止点へ渦を巻いて入っていきます。頂上を越えて回ってからのものもあります。", facts: () => [['sinks', "θ = 0, 2π"]] },
  dEq: { text: "(0, 0) と (2π, 0) に渦状の沈点、(π, 0) に鞍点。", facts: () => [["0 での λ", `${f(dRe)} ± ${f(Math.abs(dIm), 3)}i`], ["π での λ", `${f(sU, 3)}, ${f(sS, 3)}`]] },
  dRun: { text: "(0.8, 2.8) から：頂上を1回越えて回り、そのあと 2π で落ち着きます。", facts: run(M.D_TAB, 'damped', M.D_T, ['θ', 'ω']) },
  lvField: { text: "捕食者が 2 より少ないと被食者は増え、被食者が 3 より多いと捕食者は増えます。", facts: () => [['equilibrium', '(3, 2)']] },
  lvFamily: { text: "(3, 2) のまわりの閉軌道。V = 0.25x − 0.75 ln x + 0.5y − ln y の等高線です。", facts: () => [["小さな軌道の周期", f(M.LV_SMALL_PER)]] },
  lvEq: { text: "(3, 2)：中心で、どちらの個体数も一定。(0, 0)：鞍点。", facts: () => [["(3, 2) での λ", `±${f(Math.sqrt(0.75), 3)}i`]] },
  lvRun: { text: "(3, 4.5) からの1周期。V は一周を通して同じままです。", facts: s => { const p = M.pos(M.LV_TAB, M.loopT(M.clk(s, 'lv'), M.LV_PER)); return [['prey', f(p[0])], ['predators', f(p[1])], ['V', f(M.lvV(...p), 3)]]; } },
  lvTime: { text: "同じ周期を時間に対して表したもの：被食者（青）が先に増減し、捕食者（赤）が続きます。", facts: () => [['period', f(M.LV_PER)]] },
  cField: { text: "競争する2つの種の場。", facts: () => [['equilibria', '4']] },
  cFamily: { text: "両方の種が存在するとき、どの軌道も (0.5, 0.5) に行き着きます。", facts: () => [['outcome', 'coexistence']] },
  cEq: { text: "(0, 0) は湧点、(1, 0) と (0, 0.75) は鞍点（白抜き）、(0.5, 0.5) は安定結節点（塗りつぶし）。", facts: () => [["(0.5, 0.5) での λ", nodeEv.map(v => f(v, 3)).join(', ')]] },
  cRun: { text: "(1.3, 0.05) から：y が侵入し、両者は (0.5, 0.5) で落ち着きます。", facts: run(M.C_TAB, 'compete', M.C_T) },
  vField: { text: "ファンデルポールの場：x′ = y、y′ = (1 − x²)y − x。", facts: () => [["0 での λ", `0.50 ± ${f(Math.sqrt(0.75), 3)}i`]] },
  limitCycle: { text: "リミットサイクル：両側から近づかれる唯一の閉軌道。", facts: () => [['amplitude', f(M.VDP_AMP)], ['period', f(M.VDP_PER)]] },
  vIn: { text: "不安定な原点の近くの (0.1, 0) から：渦を巻いてサイクルへ出ていきます。", facts: run(M.VDP_TAB_IN, 'cycle', M.VDP_T) },
  vOut: { text: "外側の (−0.5, 3.4) から：巻きながらサイクルへ入っていきます。", facts: run(M.VDP_TAB_OUT, 'cycle', M.VDP_T) },
};
