// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);       // the same, for inside tex
const P = M.PROFILE, G = M.RESP.glycolysis, K = M.RESP.krebs, Cv = M.CALVIN, Q = M.Q10EX;
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: "第3章", title: "細胞のエネルギー代謝", sub: "酵素、光、呼吸",
    body: `
      <p class="lede">細胞は高度に秩序立ったシステムで、秩序を保つにはエネルギーが要ります。あらゆる生物はエネルギーを絶えず必要とし、酵素が進める反応を通してそれを得ています。</p>
      <p>左では<b>葉緑体</b>が光エネルギーをとらえてグルコースに蓄え、O<sub>2</sub> を放出します。右では<b>ミトコンドリア</b>がその O<sub>2</sub> を使ってグルコースを CO<sub>2</sub> と H<sub>2</sub>O に分解し、放出されたエネルギーを細胞が使う分子、<b>ATP</b> に蓄えます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2} \\ &\rightarrow 6\,\mathrm{CO_2} + 6\,\mathrm{H_2O}\end{aligned}`)}</div>
      <p>光合成は、この式を光の力で逆向きに進めます。物質は循環しますが、エネルギーは循環しません。光として入り、熱として出ていきます。</p>
      <p>この章では、各段階を速くする酵素、ATP が仕事の代金を支払えるようにする共役、そして光合成と細胞呼吸という2つの経路を分解して見ていきます。</p>
      `,
    cam: { target: [ST.open - 0.4, 0.4, 0], az: 0, el: 10, dist: 41 }, lit: 'fuel', look: {}, scene: 'open',
    fig: "物質は循環し、エネルギーは流れる",
  },
  {
    kicker: '3.1', title: "酵素", sub: "1種類の基質に合った形のポケット",
    body: `      <p class="lede"><b>酵素</b>は、自分自身は消費されることなく1つの反応を速める触媒で、ほとんどの場合タンパク質です。</p>
      <p>酵素が作用する分子を<b>基質</b>といいます。基質は<b>活性部位</b>に結合します。活性部位は、折りたたまれたタンパク質にあるくぼみで、アミノ酸の側鎖が並んでいます。反応が起こるには、基質の<b>形と電荷</b>が活性部位に適合していなければなりません。正に帯電した側鎖は基質の負に帯電した部分を引きつけ、無極性の部分は基質の無極性の部分を保持します。</p>
      <p>そのため酵素は<b>特異的</b>です。図の青い分子は形が合わないので、そばを通り過ぎるだけで何も起こりません。</p>
      <p>基質が結合すると、酵素はわずかに形を変えて基質を包み込みます。これが<b>誘導適合</b>です。酵素–基質複合体は切れるべき結合にひずみを与え、生成物が放出されて、酵素は変化しないまま次の基質を受け入れられるようになります。</p>
      <p>活性部位の形はタンパク質の3次元の折りたたみで決まるので、折りたたみを変えるものは酵素のはたらきも変えます（3.2）。</p>`,
    cam: { target: [ST.enzyme, 0.2, 0], az: 14, el: 10, dist: 25 }, lit: 'site', look: {}, scene: 'enzyme',
    fig: "結合、適合、反応、放出",
  },
  {
    kicker: '3.1', title: "壁を低くする", sub: "活性化エネルギー",
    body: `      <p class="lede">エネルギーを放出する反応でも、まず山を越えなければなりません。その山の高さが<b>活性化エネルギー</b> <i>E</i><sub>a</sub> です。</p>
      <p>図は反応の進行に沿った自由エネルギー <i>G</i> を表しています。酵素がないとき（黒）、<i>E</i><sub>a</sub> = ${P.Ea} kJ/mol です。越えるのに十分なエネルギーをもつ分子は少なく、反応は遅くなります。酵素があるとき（赤）は <i>E</i><sub>a</sub> = ${P.EaCat} kJ/mol の経路ができ、はるかに多くの分子が越えられます。</p>
      <table class="data">
        <tr><th></th><th>酵素なし</th><th>酵素あり</th></tr>
        <tr><td>活性化エネルギー (kJ/mol)</td><td>${P.Ea}</td><td>${P.EaCat}</td></tr>
        <tr><td>反応の Δ<i>G</i> (kJ/mol)</td><td>${f(P.dG, 0)}</td><td>${f(P.dG, 0)}</td></tr>
      </table>
      <p>これらの障壁では、体温で触媒された反応は約 ${sci(M.SPEEDUP)} 倍速く進みます。</p>
      <p>酵素が変えて<b>いない</b>ものは、反応物と生成物のエネルギーです。そのため Δ<i>G</i> は同じで、反応の進む向きも変わりません。酵素は、もともと起こる反応を速めるだけです。エネルギーを必要とする反応をひとりでに進ませることはできません。</p>`,
    cam: { target: [ST.profile, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'cat', look: {}, scene: 'profile',
    fig: "同じ反応で、山が低くなる",
  },
  {
    kicker: '3.2', title: "温度と pH", sub: "酵素ごとに最適な条件がある",
    body: `
      <p class="lede">酵素は、<b>最適</b>温度と最適 pH で最も速くはたらきます。そこから離れると、速度は下がります。</p>
      <p><b>温度。</b>温度が上がると分子が速く動き、より頻繁に、より大きなエネルギーで衝突します。最適温度より低いと速度は上がり、多くの場合 10 °C ごとに約 ${M.TEMP.q10} 倍になります。最適温度を超えると、熱がタンパク質の形を保つ水素結合やその他の弱い相互作用を切り、活性部位の形が失われて、速度は急激に下がります。これが<b>変性</b>です。図では最適温度は約 ${Math.round(M.T_OPT)} °C で、ヒトの酵素の典型的な値です。</p>
      <p><b>Q<sub>10</sub>。</b>10 °C の間に速度が変化する倍率です。ある反応が ${Q.T1} °C で ${Q.r1} μmol/min、${Q.T2} °C で ${Q.r2} μmol/min の速度で進むとき：</p>
      <div class="eq">${tex(String.raw`Q_{10} = \left(\frac{R_2}{R_1}\right)^{10/(T_2 - T_1)} = \left(\frac{${Q.r2}}{${Q.r1}}\right)^{10/${Q.T2 - Q.T1}} = ${M.Q10_EX.toFixed(1)}`)}</div>
      <p><b>pH。</b>H<sup>+</sup> の濃度は側鎖の電荷を変え、それによってタンパク質の折りたたみと活性部位の電荷が変わります。ペプシンは胃ではたらき（最適 pH ${M.PH.pepsin}）、トリプシンは小腸ではたらきます（最適 pH ${M.PH.trypsin}）。</p>
      <p>変性は、元に戻る場合もあります。条件が戻ると形が戻り、活性も戻ります。</p>
`,
    cam: { target: [ST.temp + 0.9, 0.2, 0], az: 0, el: 3, dist: 37 }, lit: 'tempCurve', look: {}, scene: 'temp',
    fig: "温度・pH と反応速度",
  },
  {
    kicker: '3.2', title: "濃度と阻害剤", sub: "活性部位を占めるもの",
    body: `
      <p class="lede">基質が増えると、その時点で占有される活性部位が増えるので反応速度は上がります。ほぼすべての部位が使われると、速度は <b>V<sub>max</sub></b>（ここでは ${M.MM.Vmax} μmol/min）で頭打ちになります。</p>
      <p>この段階で反応を速くできるのは、<b>酵素</b>を増やすことだけです。基質が過剰なとき、反応速度は酵素濃度に比例します。生成物がたまると、正味の反応も遅くなります。</p>
      <p><b>阻害剤</b>は反応速度を下げます。</p>
      <table class="data">
        <tr><th></th><th>結合する場所</th><th>基質を増やすと</th></tr>
        <tr><td>競争的阻害</td><td>活性部位</td><td>阻害剤に打ち勝つ：V<sub>max</sub> は同じ</td></tr>
        <tr><td>非競争的阻害</td><td>別の部位（アロステリック部位）</td><td>効果なし：V<sub>max</sub> が低下</td></tr>
      </table>
      <p><b>競争的阻害剤</b>は基質に似た形をしていて、活性部位を奪います。[S] が高いと基質がほとんどの部位を獲得するので、青の曲線は ${M.MM.Vmax} に向かって上がり続けます。<b>非競争的阻害剤</b>は<b>アロステリック部位</b>に結合し、酵素の形を変えて活性部位がはたらかないようにします。赤の曲線は、基質をいくら加えても ${M.MM.VmaxNon} で頭打ちになります。</p>
      <p>細胞はこのしくみを利用しています。代謝経路の最終産物が、その経路の最初の酵素をアロステリックに阻害することがよくあります（<b>フィードバック阻害</b>）。また、多くの酵素は、はたらく形をとるために<b>補因子</b>（Mg<sup>2+</sup> などの金属イオン）や<b>補酵素</b>（多くはビタミン由来の有機分子）を必要とします。</p>
      `,
    cam: { target: [ST.inhib - 1.7, -1.4, 0], az: 0, el: 3, dist: 39 }, lit: 'compEnz', look: {}, scene: 'inhib',
    fig: "[S] と反応速度、および2種類の阻害剤",
  },
  {
    kicker: '3.3', title: "細胞のエネルギー", sub: "ATP は、自然には進まない反応を進める",
    body: `
      <p class="lede">生命は秩序をもっていますが、秩序はひとりでには保たれません。生物は<b>絶えずエネルギーを取り入れる</b>必要があります。エネルギーは連続した経路で受け渡され、各段階で一部が熱として失われます。</p>
      <p>これは熱力学第二法則に反しません。細胞は秩序が高まる一方で、熱や単純な分子（CO<sub>2</sub>、H<sub>2</sub>O）が放出されて周囲の乱雑さは増します。エネルギーの供給が止まると、秩序は失われ、生物は死にます。</p>
      <p>Δ<i>G</i> &lt; 0 の反応はエネルギーを放出し（<b>発エルゴン反応</b>）、自発的に進みます。Δ<i>G</i> &gt; 0 の反応はエネルギーを必要とします（<b>吸エルゴン反応</b>）。細胞は、吸エルゴン反応を発エルゴン反応（たいていは <b>ATP</b> の加水分解）と<b>共役</b>させて進めます。</p>
      <p><b>例。</b>グルタミン酸とアンモニアからグルタミンをつくる反応：</p>
      <table class="data">
        <tr><th>反応</th><th>Δ<i>G</i> (kJ/mol)</th></tr>
        <tr><td>グルタミン酸 + NH<sub>3</sub> → グルタミン</td><td>+${M.COUPLE.glu}</td></tr>
        <tr><td>ATP + H<sub>2</sub>O → ADP + P<sub>i</sub></td><td>${f(M.COUPLE.atp)}</td></tr>
        <tr><td>共役後</td><td>${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)}</td></tr>
      </table>
      <p>この共役は化学的なものです。ATP が末端のリン酸をグルタミン酸に渡し、リン酸化されたグルタミン酸は不安定になって NH<sub>3</sub> と反応し、リン酸が外れます。この組み合わせは Δ<i>G</i> &lt; 0 なので、反応は進みます。</p>
      `,
    cam: { target: [ST.couple, 0.0, 0], az: 0, el: 3, dist: 42 }, lit: 'barNet', look: {}, scene: 'couple',
    fig: "共役：ATP がグルタミンの合成を進める",
  },
  {
    kicker: '3.4', title: "明反応", sub: "光、電子伝達系、プロトン勾配",
    body: `
      <p class="lede">葉緑体のチラコイド膜で、光エネルギーが ATP と NADPH の化学エネルギーに変わる。</p>
      <p><b>光の捕捉。</b><b>光化学系 II</b> と <b>光化学系 I</b> のクロロフィルが光を吸収し、電子をより高いエネルギー準位に励起する。ほかの色素（クロロフィル <i>b</i>、カロテノイド）は別の波長を吸収してエネルギーを渡す。この分子の多様さが、植物が使える光の範囲を広げる。</p>
      <p><b>電子伝達系。</b>励起された電子は PS II を離れ、運搬体を通って PS I に移り、そこで再び励起され、さらに NADP<sup>+</sup> に渡されて <b>NADPH</b> ができる。PS II は水を分解して電子を補う：2 H<sub>2</sub>O → 4 H<sup>+</sup> + 4 e<sup>−</sup> + O<sub>2</sub>。O<sub>2</sub> はここから生じる。</p>
      <p><b>化学浸透。</b>電子のエネルギーで H<sup>+</sup> がチラコイド内腔に汲み込まれ、水の分解でもさらに増える。内腔は約 pH ${M.PH_THY.lumen}、ストロマは約 pH ${M.PH_THY.stroma}：内側の H<sup>+</sup> は ${M.PH_FOLD.toLocaleString('en')} 倍多い。H<sup>+</sup> は <b>ATP 合成酵素</b>を通ってしか外へ流れ出せない。その流れが回転子を回し、回転によってストロマ側で ADP と P<sub>i</sub> から ATP ができる。</p>
      <p>光合成は原核生物（シアノバクテリア）で最初に進化し、その O<sub>2</sub> が地球の大気を変えた。葉緑体はそのような細胞に由来する。</p>
    `,
    cam: { target: [ST.light, -0.4, 0], az: -12, el: 8, dist: 44 }, lit: 'eT', look: {}, scene: 'light',
    fig: "チラコイド膜",
  },
  {
    kicker: '3.4', title: "カルビン回路", sub: "糖に固定された炭素",
    body: `
      <p class="lede">ストロマでは、明反応でできた ATP と NADPH が<b>カルビン回路</b>を動かし、CO<sub>2</sub> から糖をつくります。</p>
      <p><b>固定。</b>酵素ルビスコが CO<sub>2</sub> を炭素 5 個の受容体（RuBP）に結合させ、できた生成物は炭素 3 個の分子 2 つに分かれます。</p>
      <p><b>還元。</b>ATP と NADPH の電子により、それらは炭素 3 個の糖 <b>G3P</b> になります。</p>
      <p><b>再生。</b>G3P の大部分は、さらに ATP を使って組み替えられ、受容体に戻ります。これで回路は続けて回れます。残りは回路を出て、グルコースなどの分子になります。</p>
      <p><b>数の収支。</b>炭素は保存されるので、炭素 3 個の G3P を 1 つ取り出すには、回路は CO<sub>2</sub> を ${Cv.co2} 個固定しなければなりません：</p>
      <table class="data">
        <tr><th></th><th>CO<sub>2</sub></th><th>ATP</th><th>NADPH</th></tr>
        <tr><td>G3P 1 個あたり</td><td>${Cv.co2}</td><td>${Cv.atpReduce} + ${Cv.atpRegen} = ${M.CALVIN_ATP}</td><td>${Cv.nadph}</td></tr>
        <tr><td>グルコース 1 個あたり（G3P 2 個）</td><td>${M.PER_GLUCOSE.co2}</td><td>${M.PER_GLUCOSE.atp}</td><td>${M.PER_GLUCOSE.nadph}</td></tr>
      </table>
      <p>明反応とカルビン回路は互いに依存しています。回路は ADP と NADP<sup>+</sup> を膜に返し、膜がそれを再び充電します。暗所では ATP と NADPH が尽きて、回路は止まります。中間体の名前は炭素の動きを追うためにここに載せたもので、試験では問われません。</p>
      `,
    cam: { target: [ST.calvin + 0.6, -0.2, 0], az: 0, el: 3, dist: 38 }, lit: 'rubisco', look: {}, scene: 'calvin',
    fig: "カルビン回路を巡る炭素",
  },
  {
    kicker: '3.5', title: "解糖系とクエン酸回路", sub: "グルコースを分解する",
    body: `
      <p class="lede">細胞呼吸は、グルコースのエネルギーを段階的に取り出します。最初の段階では、炭素を CO<sub>2</sub> として取り除き、電子を運搬体に積み込みます。</p>
      <p><b>解糖系</b>は細胞質基質で、グルコースを炭素 3 個の<b>ピルビン酸</b> 2 分子に分けます。ATP を ${G.atpIn} 個使い、${G.atpOut} 個つくるので、正味 ${G.atpOut - G.atpIn} ATP です。また、NAD<sup>+</sup> ${G.nadh} 個を NADH にします。O<sub>2</sub> は必要ありません。</p>
      <p><b>ピルビン酸の酸化。</b>ピルビン酸はミトコンドリアのマトリックスに運ばれ、<b>アセチル CoA</b> に変換されます。このとき CO<sub>2</sub> が 1 つ放出され、NADH が 1 つできます。</p>
      <p><b>クレブス回路</b>はマトリックスで、アセチル基を酸化して 2 つの CO<sub>2</sub> にし、ATP、NADH、FADH<sub>2</sub> をつくります。グルコース 1 分子あたり 2 回転します。</p>
      <table class="data">
        <tr><th>グルコース 1 分子あたり</th><th>ATP</th><th>NADH</th><th>FADH<sub>2</sub></th><th>CO<sub>2</sub></th></tr>
        <tr><td>解糖系</td><td>${G.atpOut - G.atpIn}</td><td>${G.nadh}</td><td>0</td><td>0</td></tr>
        <tr><td>ピルビン酸の酸化</td><td>0</td><td>${M.RESP.oxidation.nadh}</td><td>0</td><td>${M.RESP.oxidation.co2}</td></tr>
        <tr><td>クレブス回路</td><td>${K.atp}</td><td>${K.nadh}</td><td>${K.fadh2}</td><td>${K.co2}</td></tr>
        <tr><td>合計</td><td>${M.SUBSTRATE_ATP}</td><td>${M.NADH_TOTAL}</td><td>${M.FADH2_TOTAL}</td><td>${M.CO2_TOTAL}</td></tr>
      </table>
      <p>グルコースの 6 個の炭素はすべて、全体の反応式にある 6 CO<sub>2</sub> として出ていきます。ここまでにつくられた ATP は ${M.SUBSTRATE_ATP} 個だけで、エネルギーの大部分は、${M.NADH_TOTAL + M.FADH2_TOTAL} 個の電子を積んだ運搬体にあります。</p>
      `,
    cam: { target: [ST.krebs - 0.6, 0.4, 0], az: 0, el: 3, dist: 42 }, lit: 'krebs', look: {}, scene: 'krebs',
    fig: "グルコースから CO₂ まで（グルコース1分子あたり）",
  },
  {
    kicker: '3.5', title: "酸化的リン酸化", sub: "電子伝達系、勾配、ATP 合成酵素",
    body: `
      <p class="lede">NADH と FADH<sub>2</sub> は、ミトコンドリア内膜にある<b>電子伝達系</b>に電子を渡します。原核生物では、電子伝達系は細胞膜にあります。</p>
      <p>電子は伝達体から伝達体へ渡され、渡るたびにより強く保持されます。放出されるエネルギーで、H<sup>+</sup> がマトリックスから膜間腔へくみ出されます。最後に、<b>O<sub>2</sub> が最終電子受容体</b>として電子と H<sup>+</sup> を受け取り、水になります。一部の原核生物は、硫酸イオンや硝酸イオンなど別の最終受容体を使います。</p>
      <p>この勾配によって H<sup>+</sup> が ATP 合成酵素を通って戻り、酵素が回転して ATP をつくります。これが<b>化学浸透</b>で、葉緑体と同じしくみです。内膜が折りたたまれた<b>クリステ</b>は、多くの電子伝達系が収まる場所を与えます。</p>
      <p><b>収量。</b>NADH 1 分子あたり約 ${M.RESP.perNADH} ATP、FADH<sub>2</sub> 1 分子あたり約 ${M.RESP.perFADH2} ATP：</p>
      <div class="eq">${tex(String.raw`${M.NADH_TOTAL}(${M.RESP.perNADH}) + ${M.FADH2_TOTAL}(${M.RESP.perFADH2}) + ${M.SUBSTRATE_ATP} = ${M.ATP_TOTAL}\ \text{ATP}`)}</div>
      <p>これは、グルコースの ${M.GLUCOSE_KJ} kJ/mol のうち約 ${Math.round(M.EFFICIENCY * 100)}% が ATP として保たれることを意味します（${M.ATP_TOTAL} × ${M.ATP_KJ} kJ/mol）。残りは熱になります。O<sub>2</sub> がないと、電子伝達系は詰まって止まります。</p>
      <p><b>脱共役。</b>H<sup>+</sup> が ATP 合成酵素を通らずに膜を越えて漏れ戻ると、電子伝達は続きますが、勾配のエネルギーは熱として放出されます。褐色脂肪は、恒温動物の体を温めるために、これをあえて行います。</p>
      `,
    cam: { target: [ST.etc, 0.6, 0], az: -12, el: 8, dist: 44 }, lit: 'synthM', look: {}, scene: 'etc',
    fig: "ミトコンドリア内膜",
  },
  {
    kicker: '3.5', title: "発酵", sub: "酸素なしでの ATP 合成",
    body: `      <p class="lede">O<sub>2</sub> がなくても、NAD<sup>+</sup> があれば、解糖系はグルコース1分子あたり ${M.FERM.atp} ATP をつくり続けられます。</p>
      <p>解糖系は NAD<sup>+</sup> を NADH に変えます。O<sub>2</sub> がなく電子伝達系が空にならないと、NADH はそこで電子を渡せず、細胞はまもなく NAD<sup>+</sup> を使い果たします。<b>発酵</b>がそれを再生します。ピルビン酸（またはその生成物）が NADH の電子を受け取ります。</p>
      <table class="data">
        <tr><th></th><th>ピルビン酸の変化先</th><th>おもな場所</th></tr>
        <tr><td>乳酸発酵</td><td>乳酸</td><td>筋細胞、一部の細菌</td></tr>
        <tr><td>アルコール発酵</td><td>エタノール + CO<sub>2</sub></td><td>酵母、一部の細菌</td></tr>
      </table>
      <p>発酵そのものは ATP をつくりません。解糖系を続けさせるためのしくみです。O<sub>2</sub> があれば、同じグルコースから約 ${M.ATP_TOTAL} ATP が得られ、${M.AEROBIC_FOLD} 倍になります。発酵する細胞は、同じ ATP を得るために、はるかに速くグルコースを消費しなければなりません。</p>
      <p>解糖系はほぼすべての生物にあり、O<sub>2</sub> も膜で包まれた細胞小器官も必要としません。大気中に O<sub>2</sub> が現れる前に、早くから進化した証拠です。</p>`,
    cam: { target: [ST.ferment - 0.4, 0.2, 0], az: 0, el: 3, dist: 43 }, lit: 'nadLoop', look: {}, scene: 'ferment',
    fig: "NAD⁺ の再生",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const syn = s => [["ローターの回転数", (s.c / M.SYN.turn).toFixed(1)], ["合成された ATP", `${M.atpMade(s.c)}`], ["1回転あたりの ATP", `${M.SYN.atpPerTurn}`]];
export const PLATES = {
  chloroplast: { text: "植物や藻類の光合成を行う細胞小器官。二重の膜に包まれた内部では、チラコイドが積み重なって明反応を担い、そのまわりの液体であるストロマがカルビン回路を担います。", facts: () => [['makes', "グルコース、O₂"], ['uses', "光、CO₂、H₂O"]] },
  mitochondrion: { text: "好気呼吸を行う細胞小器官。クエン酸回路はマトリックスで進み、電子伝達系と ATP 合成酵素は折りたたまれた内膜にあります。", facts: () => [['makes', "ATP、CO₂、H₂O"], ['uses', "グルコース、O₂"], ["グルコースあたりの ATP", `about ${M.ATP_TOTAL}`]] },
  sun: { text: "光はエネルギーの入力です。再利用はされません。エネルギーは最終的に熱になるので、この循環には光が絶えず必要です。", facts: () => [] },
  fuel: { text: "光合成の生成物は、呼吸の反応物です。", facts: () => [['equation', "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O"]] },
  exhaust: { text: "呼吸の生成物は、光合成の反応物です。炭素原子はこの循環を回ります。", facts: () => [] },
  atpOpen: { text: "呼吸はグルコースのエネルギーの一部を ATP として保存します。細胞はそれを、分子の合成、イオンの輸送、運動などの仕事に使います。", facts: () => [["ATP として保持される割合", `約 ${Math.round(M.EFFICIENCY * 100)}%`]] },
  enzyme: { text: "ポケットのある形に折りたたまれたタンパク質。消費されることはなく、反応のたびに別の基質を受け取ります。", facts: s => [['now', M.enzStage(M.enzU(s.c))], ["触媒される反応数", `${M.turnovers(s.c)}`]] },
  site: { text: "活性部位：基質の形と側鎖の電荷に合ったポケット。基質が結合すると、そのまわりをわずかに閉じます（誘導適合）。", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  substrate: { text: "基質が結合してひずみ、2つの生成物に分かれて、活性部位から離れます。", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  wrong: { text: "形や電荷が合わない分子は結合できないので、酵素は何もしません。これが特異性です。", facts: () => [] },
  uncat: { text: "酵素がないと、分子は高い障壁を越えなければなりません。越えるだけのエネルギーをもつ分子は一度に少ないので、反応は遅くなります。", facts: () => [['Eₐ', `${P.Ea} kJ/mol`]] },
  cat: { text: "酵素があると障壁が低くなり、1秒あたりにはるかに多くの分子が越えます。始状態と終状態は変わりません。", facts: () => [['Eₐ', `${P.EaCat} kJ/mol`], ["速くなる倍率", sci(M.SPEEDUP).replace(/<\/?sup>/g, '')]] },
  dG: { text: "反応物から生成物への自由エネルギー変化。負なら、反応はエネルギーを放出します。酵素はこれを変えません。", facts: () => [['ΔG', `${f(P.dG, 0)} kJ/mol`]] },
  tempCurve: { text: "最適温度より低いところでは、温度が高いほど衝突が速くなります。最適温度を超えると、酵素は変性して反応速度が急落します。", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['rate', `最大値の ${M.rateT(T).toFixed(2)}`], ['optimum', `${Math.round(M.T_OPT)} °C`]]; } },
  denature: { text: "熱はタンパク質の折りたたみを支える弱い結合を切ります。活性部位の形が失われ、基質に結合できなくなります。", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['state', T > M.TEMP.Tm ? 'denaturing' : 'folded']]; } },
  pepsin: { text: "胃にあるタンパク質分解酵素。胃の pH は約 2 です。", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.pepsin).toFixed(2)]]; } },
  trypsin: { text: "小腸にあるタンパク質分解酵素。小腸の pH は約 8 です。", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.trypsin).toFixed(2)]]; } },
  mmNone: { text: "阻害剤がないとき、反応速度は [S] とともに上がり、活性部位が埋まるにつれて頭打ちになります。", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNone(S).toFixed(2)} μmol/min`]]; } },
  mmComp: { text: "競争阻害剤：[S] が低いと遅くなりますが、[S] が高いと基質が活性部位を獲得し、反応速度は同じ Vmax に近づきます。", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vComp(S).toFixed(2)} μmol/min`]]; } },
  mmNon: { text: "非競争阻害剤：[S] に関係なく、一定の割合の酵素が働かなくなるので、上限が低くなります。", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNon(S).toFixed(2)} μmol/min`], ["Vmax", `${M.MM.VmaxNon} μmol/min`]]; } },
  compEnz: { text: "阻害剤は基質に似ていて、活性部位を占めます。阻害剤が離れると基質が入れます。両者は競合します。", facts: () => [] },
  nonEnz: { text: "阻害剤は活性部位から離れたアロステリック部位に結合し、酵素の形が変わります。基質はもう合いません。", facts: () => [] },
  atp: { text: "アデノシン三リン酸。3つのリン酸は互いに反発し合い、最後の1つを別の分子に移すとエネルギーが放出されます。", facts: s => [['now', M.coupleStage(M.coupleU(s.c))], ["ATP → ADP + Pᵢ", `${f(M.COUPLE.atp)} kJ/mol`]] },
  glu: { text: "グルタミン酸が ATP のリン酸を受け取り、次にアンモニアがそれと置き換わって、グルタミンができます。", facts: s => [['now', M.coupleStage(M.coupleU(s.c))]] },
  barGlu: { text: "この反応は単独ではエネルギーを必要とし（ΔG > 0）、進みません。", facts: () => [['ΔG', `+${M.COUPLE.glu} kJ/mol`]] },
  barAtp: { text: "ATP を加水分解するとエネルギーが放出されます（ΔG < 0）。", facts: () => [['ΔG', `${f(M.COUPLE.atp)} kJ/mol`]] },
  barNet: { text: "共役すると ΔG は足し合わされます。合計は負になるので、共役した反応は進みます。", facts: () => [['ΔG', `${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)} kJ/mol`]] },
  membT: { text: "チラコイド膜：H⁺ が通れないリン脂質二重層。通れるのは ATP 合成酵素だけです。そのおかげで濃度勾配ができます。", facts: () => [["ルーメンの pH", `≈ ${M.PH_THY.lumen}`], ["ストロマの pH", `≈ ${M.PH_THY.stroma}`]] },
  psii: { text: "光化学系 II：色素が光を吸収して電子を励起し、電子は電子伝達系へ出ていきます。失った電子は水から取り戻し、O₂ と H⁺ をルーメンに放出します。", facts: () => [['gives', "励起された電子、O₂、H⁺"]] },
  cyt: { text: "シトクロム複合体は、電子を PS II から PS I のほうへ渡し、そのエネルギーで H⁺ をルーメンにくみ込みます。", facts: () => [] },
  psi: { text: "光化学系 I は再び光を吸収して電子を再励起し、NADP⁺ を還元できるだけのエネルギーを与えます。", facts: () => [] },
  ndpr: { text: "NADP⁺ 還元酵素は2個の電子と H⁺ を NADP⁺ に付加し、ストロマ側で NADPH をつくります。", facts: () => [] },
  synthT: { text: "ATP 合成酵素：H⁺ が濃度勾配に沿ってルーメンからストロマへ流れ、ローターを回します。回る軸が頭部で ATP をつくります。", facts: syn },
  eT: { text: "水からの電子：PS II で光により励起され、電子伝達系を通り、PS I で再び励起されて、NADP⁺ へ向かいます。", facts: () => [['from', 'H₂O'], ['to', "NADP⁺ → NADPH"]] },
  hT: { text: "H⁺ はルーメンにたまります。シトクロムのポンプと水の分解によるものです。戻れるのは ATP 合成酵素を通るときだけです。", facts: () => [["ルーメン内の H⁺ が増える", `${M.PH_FOLD.toLocaleString('en')}×`]] },
  photons: { text: "クロロフィルと補助色素が吸収する光。", facts: () => [] },
  waterT: { text: "PS II は失った電子を補うために水を分解します。光合成で放出される O₂ は、CO₂ ではなく水に由来します。", facts: () => [["2 H₂O →", "4 H⁺ + 4 e⁻ + O₂"]] },
  nadphT: { text: "還元された電子伝達体 NADPH は、ATP とともにカルビン回路へ向かいます。", facts: () => [] },
  cycle: { text: "ストロマにあるカルビン回路。炭素骨格が回ります。炭素5個の受容体が CO₂ を取り込み、炭素3個の糖になり、再び組み立てられます。", facts: () => [["G3P あたり", `${Cv.co2} CO₂、${M.CALVIN_ATP} ATP、${Cv.nadph} NADPH`]] },
  rubisco: { text: "ルビスコは CO₂ を固定します。炭素5個の受容体に CO₂ を結合させます。おそらく地球上で最も多いタンパク質です。", facts: () => [] },
  co2in: { text: "空気中の CO₂ が、気孔を通ってストロマに入ります。", facts: () => [["グルコースあたり", `${M.PER_GLUCOSE.co2}`]] },
  energyIn: { text: "明反応でできた ATP と NADPH が、還元と再生に使われます。", facts: () => [["グルコースあたりの ATP", `${M.PER_GLUCOSE.atp}`], ["グルコースあたりの NADPH", `${M.PER_GLUCOSE.nadph}`]] },
  g3p: { text: "G3P：回路が外へ送り出す炭素3個の糖。2個でグルコースになり、スクロース、デンプン、アミノ酸、脂質の材料にもなります。", facts: () => [] },
  membK: { text: "ミトコンドリアの外膜と内膜。ピルビン酸は両方を通ってマトリックスへ運ばれます。", facts: () => [] },
  glycolysis: { text: "解糖系は細胞質ゾルで、グルコース（C6）を2個のピルビン酸（それぞれ C3）に分解します。ATP は2個消費され、4個生成され、NADH が2個できます。", facts: s => { const v = M.respTally(M.respU(s.c)); return [["ここまでの正味の ATP", `${v.atp}`], ["ここまでの NADH", `${v.nadh}`]]; } },
  oxid: { text: "各ピルビン酸は炭素を1個 CO₂ として失い、残った炭素2個のアセチル基がアセチル CoA としてクエン酸回路に入ります。", facts: () => [["グルコースあたり", "2 CO₂、2 NADH"]] },
  krebs: { text: "アセチル基は炭素4個の受容体と結合します。回路を一周する間に、炭素2個が CO₂ として出ていき、受容体が再生されます。アセチル CoA 1個につき1回、グルコース1分子につき2回まわります。", facts: s => { const v = M.respTally(M.respU(s.c)); return [["ここまでの ATP", `${v.atp}`], ["ここまでの NADH", `${v.nadh}`], ["ここまでの FADH₂", `${v.fadh2}`], ["ここまでの CO₂", `${v.co2}`]]; } },
  membM: { text: "ミトコンドリアの内膜。ATP 合成酵素を通る以外、H⁺ を通しません。", facts: () => [] },
  cI: { text: "複合体 I は NADH から電子2個を受け取り、H⁺ をマトリックスの外へくみ出します。", facts: () => [] },
  cII: { text: "複合体 II は FADH₂ から電子を受け取りますが、H⁺ はくみ出しません。そのため FADH₂ から得られる ATP は NADH より少なくなります。", facts: () => [["FADH₂ あたりの ATP", `≈ ${M.RESP.perFADH2}`], ["NADH あたりの ATP", `≈ ${M.RESP.perNADH}`]] },
  cIII: { text: "複合体 III は電子を次へ渡し、H⁺ をくみ出します。", facts: () => [] },
  cIV: { text: "複合体 IV は電子を O₂ に渡し、O₂ は H⁺ と結びついて水になります。H⁺ もくみ出します。シアン化物はこれを阻害し、電子伝達系全体が止まります。", facts: () => [] },
  synthM: { text: "ATP 合成酵素：H⁺ がマトリックスへ流れ戻ってローターを回し、頭部が ADP と Pᵢ から ATP をつくります。", facts: syn },
  eM: { text: "NADH（複合体 I）と FADH₂（複合体 II）からの電子が、電子伝達系を下って O₂ へ向かいます。", facts: () => [] },
  hM: { text: "膜間腔にくみ出された H⁺。ATP 合成酵素を通って戻るときに、細胞の ATP の大部分がつくられます。", facts: () => [] },
  oxygen: { text: "O₂ は最終的な電子受容体です。O₂ がなければ電子は行き場を失い、電子伝達系が詰まって、H⁺ のくみ出しが止まります。", facts: () => [] },
  nadhM: { text: "解糖系、ピルビン酸の酸化、クエン酸回路でできた、電子を運んでいる伝達体。", facts: () => [["グルコースあたりの NADH", `${M.NADH_TOTAL}`], ["グルコースあたりの FADH₂", `${M.FADH2_TOTAL}`]] },
  mitoM: { text: "上の膜は、1つのクリステの小さな一部です。", facts: () => [] },
  fermGly: { text: "NAD⁺ が使える限り、解糖系は O₂ がなくても進み、グルコース1分子あたり 2 ATP をつくります。", facts: () => [["グルコースあたりの ATP", `${M.FERM.atp}`]] },
  fermStation: { text: "発酵：ピルビン酸が NADH の電子を受け取り、乳酸になります（酵母ではエタノールと CO₂）。", facts: () => [["ここで合成される ATP", '0']] },
  nadLoop: { text: "同じ NAD⁺ 分子が循環します。解糖系で電子を受け取り、発酵で電子を渡します。この循環がなければ解糖系は止まります。", facts: () => [] },
  yieldBars: { text: "グルコース1分子あたりの ATP：発酵と好気呼吸の比較。", facts: () => [['fermentation', `${M.FERM.atp}`], ['aerobic', `≈ ${M.ATP_TOTAL}`], ['ratio', `${M.AEROBIC_FOLD}×`]] },
};
