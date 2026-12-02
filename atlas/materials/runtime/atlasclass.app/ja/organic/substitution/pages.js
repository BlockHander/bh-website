// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n = x => x.toLocaleString('en-US');
const ho = M.NUC.find(x => x.name === 'HO⁻').rate, iod = M.NUC.find(x => x.name === 'I⁻').rate, cl = M.NUC.find(x => x.name === 'Cl⁻').rate;

export const PAGES = [
  {
    kicker: "第5章", title: "置換反応と脱離反応", sub: "脱離基をもつ炭素で何が起こるか",
    body: `
      <p class="lede">ハロゲンと結合した炭素はわずかに正の電荷をもち、ハロゲン化物イオンは結合の電子をもって離れることができます。そのあと、2つのことが起こりえます。<b>求核剤</b>がハロゲン化物イオンの場所に入る（置換）か、<b>塩基</b>が隣の H を引き抜いて二重結合ができる（脱離）かです。</p>
      <p>図は最も単純な例、ブロモメタンで水酸化物イオンが臭化物イオンに置き換わる反応を、なめらかな1段階で示しています。</p>
      <p>どちらの反応にも2つの機構があり、律速段階に何が関わるかで名前がつきます。<b>SN2</b> と <b>E2</b>（2つの化学種、1段階）、<b>SN1</b> と <b>E1</b>（1つの化学種、カルボカチオンを経由）です。この章では、それぞれの機構、速度を決めるもの、そして与えられた基質と試薬がどの機構をとるかの見分け方を扱います。</p>`,
    cam: { target: [ST.sn2, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'nu', look: {}, scene: 'sn2',
    fig: "SN2 反応",
  },
  {
    kicker: '5.1', title: "SN2 反応", sub: "1段階、背面から",
    body: `
      <p class="lede"><b>SN2</b> は、置換（substitution）、求核的（nucleophilic）、二分子的（bimolecular）の略です。求核剤の非共有電子対が炭素を攻撃し、同時に脱離基が離れていきます。これがすべて1段階で起こります。</p>
      <div class="eq">${tex(String.raw`\text{HO}^- + \text{CH}_3\text{Br} \longrightarrow \text{CH}_3\text{OH} + \text{Br}^-`)}</div>
      <p><b>背面攻撃。</b>求核剤は、脱離基と反対側から、C–Br の反結合性軌道に入ります。<b>遷移状態</b>では、炭素は両方と部分的に結合し、残りの3つの基がその間で平らになっています。</p>
      <p><b>反転。</b>3つの基は、風にあおられた傘のように裏返ります。立体中心では配置が反転します（<b>ワルデン反転</b>）。(R)-2-ブロモブタンと水酸化物イオンからは、(S)-2-ブタノールができます。</p>
      <p><b>反応速度論。</b>2つの化学種がどちらも1つの遷移状態に含まれるので、速度は両方に依存します。</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{Nu}^-]`)}</div>
      <p>どちらかの濃度を2倍にすると、速度も2倍になります。エネルギー図には、山が1つあり、中間体はありません。</p>`,
    cam: { target: [ST.sn2, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'substrate', look: {}, scene: 'sn2',
    fig: "SN2：背面攻撃と反転",
  },
  {
    kicker: '5.2', title: "SN2 を速くするもの", sub: "基質、求核剤、脱離基、溶媒",
    body: `
      <p class="lede">SN2 の速度を決めるものは4つあります。</p>
      <p><b>基質。</b>求核剤は炭素の背面に届かなければなりません。そこにあるアルキル基は、どれも邪魔になります。メチル &gt; 第一級 &gt; 第二級の順で、第三級ハロゲン化物は SN2 ではまったく反応しません。ビニル型やアリール型のハロゲン化物も反応しません。</p>
      <p><b>求核剤。</b>CH<sub>3</sub>Br との反応で、水を基準にすると（棒グラフ、対数目盛）、水酸化物イオンは ${n(ho)}、塩化物イオンは ${n(cl)}、ヨウ化物イオンは ${n(iod)} です。陰イオンは、その中性の共役酸より強く（H<sub>2</sub>O より HO<sup>−</sup>）、水やアルコール中では、より大きくて分極しやすい原子が勝ちます（Cl<sup>−</sup> より I<sup>−</sup>）。</p>
      <p><b>脱離基。</b>よい脱離基は、それ自体で安定な弱い塩基です。TsO<sup>−</sup>（トシラート）&gt; I<sup>−</sup> &gt; Br<sup>−</sup> &gt; Cl<sup>−</sup> の順です。F<sup>−</sup>、HO<sup>−</sup>、RO<sup>−</sup>、NH<sub>2</sub><sup>−</sup> は塩基性が強すぎて脱離できません。アルコールは、OH がプロトン化されるか、トシラートに変えられてはじめて反応します。</p>
      <p><b>溶媒。</b>水やアルコールは、陰イオンの求核剤と水素結合してその働きを遅くします。極性非プロトン性溶媒（DMSO、DMF、アセトニトリル）は、陰イオンを取り囲まずに塩を溶かします。1-ブロモブタンとアジ化物イオンの反応は、メタノール中より HMPA 中のほうが ${n(M.SOLVENT.aprotic)} 倍速く進みます。</p>`,
    cam: { target: [ST.steric, -0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'tbu', look: {}, scene: 'steric',
    fig: "込み合いと求核剤",
  },
  {
    kicker: '5.3', title: "SN1 反応", sub: "2段階、カルボカチオンを経由",
    body: `
      <p class="lede"><b>SN1</b> は、置換（substitution）、求核的（nucleophilic）、単分子的（unimolecular）の略です。まず脱離基が単独で離れ、そのあとで求核剤がカルボカチオンに付加します。</p>
      <ol>
        <li><b>イオン化</b>（遅い）：(CH<sub>3</sub>)<sub>3</sub>C–Br → (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> + Br<sup>−</sup>。</li>
        <li><b>捕捉</b>（速い）：水がカルボカチオンに付加し、プロトンを失ってアルコールになります。</li>
      </ol>
      <p>遅い段階に関わるのは基質だけなので、次のようになります。</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]`)}</div>
      <p>求核剤の濃度は関係しません。エネルギー図には山が2つあり、その間の谷にカルボカチオンがあります。</p>
      <p><b>立体化学。</b>カルボカチオンは平らなので、求核剤はどちらの面にも付加できます。立体中心では、両方の配置の混合物ができ、ラセミ体に近くなります。離れていくハロゲン化物イオンが手前の面をまだ遮へいしているため、反転した側がわずかに多くなることもよくあります。</p>
      <p><b>SN1 に有利な条件</b>は、SN2 の逆です。第三級の基質（水中では、臭化 tert-ブチルは CH<sub>3</sub>Br より ${n(M.SN1_FACTOR.vsMethyl)} 倍以上速く反応します）、水やアルコールのような弱い求核剤、そしてイオンを安定化する極性プロトン性溶媒です。塩化 tert-ブチルは、エタノール中より水中のほうが ${n(M.SN1_FACTOR.solvent)} 倍速くイオン化します。</p>`,
    cam: { target: [ST.sn1, -0.6, 0], az: 0, el: 8, dist: 32 }, lit: 'cation', look: {}, scene: 'sn1',
    fig: "SN1：イオン化、そして捕捉",
  },
  {
    kicker: '5.4', title: "カルボカチオン", sub: "安定性と転位",
    body: `
      <p class="lede">カルボカチオンの炭素は sp² で平らであり、<b>空の p 軌道</b>をもちます。電子密度を供給するものはすべて、カチオンを安定化します。</p>
      <div class="eq">${tex(String.raw`3^\circ > 2^\circ > 1^\circ > \text{methyl}`)}</div>
      <p><b>超共役。</b>隣の炭素の C–H 結合は、空の軌道と向きがそろうと、電子対を少し分け与えます。メチル基1つあたり、そうした結合が3本あります。第三級カチオンには ${M.neighborCH(3)} 本、メチルカチオンにはありません（棒グラフ）。アルキル基は、σ 結合を通しても電子密度を押し込みます（誘起効果）。</p>
      <p><b>共鳴</b>が最も大きく寄与します。アリル型やベンジル型のカチオンは、電荷を複数の炭素に広げます。第一級のアリル型カチオンは、第二級のアルキルカチオンと同じくらい安定です。</p>
      <p><b>ハモンドの仮説。</b>吸熱的な段階の遷移状態は、エネルギーの高い生成物に似ています。したがって、カルボカチオンを安定化するものは、それができるときの障壁も下げます。カチオンが安定なほど、SN1 と E1 は速くなります。</p>
      <p><b>転位。</b>電荷をもっとよく担える炭素の隣にあるカルボカチオンは、水素（電子対とともに、<b>ヒドリド移動</b>）またはメチル基を移すことがあります。第三級の C–H の隣にある第二級カチオンは、第三級カチオンになります。SN1 と E1 の生成物は、転位したカチオンからできることがよくあります。</p>`,
    cam: { target: [ST.cation, -0.6, 0], az: 0, el: 8, dist: 44 }, lit: 'p', look: {}, scene: 'cation',
    fig: "メチルから第三級までのカルボカチオン",
  },
  {
    kicker: '5.5', title: "E2 反応", sub: "1段階、そしてザイツェフ則",
    body: `
      <p class="lede"><b>E2</b>（脱離、二分子的）では、塩基が脱離基の隣の炭素からプロトンを取り、そのときに C=C ができ、脱離基が離れます。これがすべて同時に起こります。</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{base}]`)}</div>
      <p><b>アンチペリプラナー。</b>H と脱離基は、C–C 結合の反対側で、同じ平面にあります。そのとき C–H の軌道が C–Br の反結合性軌道に流れ込む向きにそろい、残った2つの軌道が π 結合になります。シクロヘキサンでは、両方がアキシアルでなければなりません。</p>
      <p><b>C–H 結合は遅い段階で切れます。</b>その H を重水素に置き換えると、反応は ${M.E2.kie} 倍遅くなります（重水素同位体効果）。</p>
      <p><b>ザイツェフ則。</b>塩基が複数の炭素から H を取れるときは、通常、より多く置換された（より安定な）アルケンが優先します。2-ブロモ-2-メチルブタンとナトリウムエトキシドからは、2-メチル-2-ブテンが ${M.ZAITSEV.ethoxide.more}%、2-メチル-1-ブテンが ${M.ZAITSEV.ethoxide.less}% できます。</p>
      <p>かさ高い塩基の tert-ブトキシドカリウムは、より露出した CH<sub>3</sub> に届きやすいので、それが逆転します。置換の少ないアルケン（ホフマン生成物）が ${M.ZAITSEV.tbutoxide.less}% になります。</p>`,
    cam: { target: [ST.e2, -1.2, 0], az: 0, el: 8, dist: 32 }, lit: 'anti', look: {}, scene: 'e2',
    fig: "E2：アンチペリプラナー脱離",
  },
  {
    kicker: '5.6', title: "E1、そして経路の選び方", sub: "基質と試薬が決めること",
    body: `
      <p class="lede"><b>E1</b> は SN1 と同じように始まります。遅い段階で脱離基がイオン化します（速度 = <i>k</i>[RX]）。そのあと、弱い塩基（しばしば溶媒）がカルボカチオンの隣のプロトンを取り、π 結合ができます。ザイツェフ則に従い、SN1 と競争し、高温ほど有利になります。</p>
      <p><b>どの機構か。</b>まず基質、次に試薬から考えます。</p>
      <table class="data">
        <tr><th>基質</th><th>強塩基（HO<sup>−</sup>、RO<sup>−</sup>）</th><th>よい求核剤で弱塩基（I<sup>−</sup>、CN<sup>−</sup>、RS<sup>−</sup>）</th><th>弱い試薬（H<sub>2</sub>O、ROH）</th></tr>
        <tr><td>メチル</td><td>SN2</td><td>SN2</td><td>遅いか、反応しない</td></tr>
        <tr><td>第一級</td><td>SN2（かさ高い塩基なら E2）</td><td>SN2</td><td>遅いか、反応しない</td></tr>
        <tr><td>第二級</td><td>おもに E2</td><td>SN2</td><td>SN1 と E1、ゆっくり</td></tr>
        <tr><td>第三級</td><td>E2</td><td>SN1 と E1</td><td>SN1 と E1</td></tr>
      </table>
      <p>熱は、置換より脱離に有利に働きます。脱離は、使う分子より多くの分子をつくるからです。</p>`,
    cam: { target: [ST.e1, 0.2, 0], az: 30, el: 22, dist: 26 }, lit: 'proton', look: {}, scene: 'e1',
    fig: "E1：カルボカチオンからプロトンが離れる",
  },
];

const sn2u = s => M.sn2At(M.tOf(s, 'sn2')).u, sn1u = s => M.sn1At(M.tOf(s, 'sn1')).u;
export const PLATES = {
  substrate: { text: "ブロモメタン（3つの H と Br をもつ C、青）に、水酸化物イオン（O、赤）が背面から近づく。", facts: s => [['now', M.SN2.states[Math.round(sn2u(s))]], ["速度式", 'k[RX][Nu⁻]']] },
  nu: { text: "曲がった矢印：O の非共有電子対が C–O 結合をつくり、C–Br の電子対は臭化物イオンとともに離れる。", facts: () => [['arrows', '2'], ['steps', '1']] },
  sn2e: { text: "反応に沿ったエネルギー：遷移状態が1つで、中間体はない。", facts: s => [['progress', `${(50 * sn2u(s)).toFixed(0)}%`]] },
  sub0: { text: "ブロモメタン：炭素の背面をふさぐものがない。", facts: () => [['SN2', 'fastest']] },
  sub1: { text: "ブロモエタン、第一級ハロゲン化物：背面の近くにメチル基が1つ、それでも速い。", facts: () => [['SN2', 'fast']] },
  sub2: { text: "2-ブロモプロパン、第二級ハロゲン化物：2つのメチル基が背面を込み合わせる。", facts: () => [['SN2', 'slow']] },
  tbu: { text: "臭化 tert-ブチル：3つのメチル基が炭素の背面を塞ぐ。SN2 は起こらない。", facts: () => [['SN2', 'none'], ['SN1', 'fast']] },
  nucleophiles: { text: "各求核剤が CH₃Br から臭化物イオンを置き換える速さ。水を基準とした対数目盛。", facts: () => M.NUC.filter((_, k) => k % 2 === 0).map(x => [x.name, n(x.rate)]) },
  hydroxide: { text: "水酸化物イオン：陰イオンで、求核剤として水よりはるかに強い。", facts: () => [["相対速度", n(ho)]] },
  tbubr: { text: "水中の臭化 tert-ブチル。まず C–Br 結合が単独で切れ、そのあと水分子がカチオンに付加する。", facts: s => [['now', M.SN1.states[Math.round(sn1u(s))]], ["速度式", 'k[RX]']] },
  cation: { text: "tert-ブチルカチオン：平らで sp²。空の p 軌道が上下に開いている。", facts: () => [['charge', "C 上の +1"], ['faces', "2、同じように開いている"]] },
  sn1e: { text: "反応に沿ったエネルギー：最初の山、イオン化が最も高く、カルボカチオンは谷にある。", facts: () => [["遅い段階", 'ionization']] },
  methyl: { text: "メチルカチオン：助けになる隣の C–H 結合がない。不安定すぎて溶液中ではできない。", facts: () => [["C⁺ の隣の C–H", '0']] },
  primary: { text: "エチルカチオン、第一級：メチル基が1つで、隣に C–H 結合が3本。", facts: () => [["C⁺ の隣の C–H", '3']] },
  secondary: { text: "イソプロピルカチオン、第二級：隣に C–H 結合が6本。", facts: () => [["C⁺ の隣の C–H", '6']] },
  tertiary: { text: "tert-ブチルカチオン、第三級：隣に C–H 結合が9本で、4つの中で最も安定。", facts: () => [["C⁺ の隣の C–H", '9']] },
  p0: { text: "メチルカチオンの空の p 軌道。", facts: () => [] },
  p1: { text: "エチルカチオンの空の p 軌道。", facts: () => [] },
  p2: { text: "イソプロピルカチオンの空の p 軌道。", facts: () => [] },
  p: { text: "tert-ブチルカチオンの空の p 軌道：3つのメチル基の C–H 結合が、そこへ電子密度を傾ける。", facts: () => [] },
  count: { text: "カチオン性炭素の隣の炭素にある C–H 結合。アルキル基1つあたり3本。", facts: () => M.CATIONS.map(c => [c.name, `${M.neighborCH(c.alkyls)}`]) },
  bromoethane: { text: "ブロモエタンと水酸化物イオン。塩基が取る H（青）は、Br とアンチペリプラナー。", facts: () => [["二面角 H–C–C–Br", '180°'], ["速度式", 'k[RX][base]']] },
  anti: { text: "1段階で3本の矢印：塩基が H を取り、C–H の電子対が π 結合になり、C–Br の電子対は Br とともに離れる。", facts: () => [["同位体効果", `${M.E2.kie}`]] },
  e2e: { text: "反応に沿ったエネルギー：SN2 と同じく1段階。", facts: () => [] },
  tbucation: { text: "tert-ブチルカチオンと、塩基として働く水分子。", facts: () => [['product', '2-methylpropene']] },
  proton: { text: "空の p 軌道。それと向きがそろった C–H 結合が電子対を放し、π 結合をつくる。", facts: () => [] },
  arrows: { text: "2本の矢印：水の非共有電子対がプロトンを取り、C–H の電子対が C=C をつくる。", facts: () => [["速度式", "k[RX]：その前のイオン化が遅い"]] },
};
