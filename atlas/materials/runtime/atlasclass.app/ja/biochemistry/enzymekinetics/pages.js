// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return e === 0 ? `${+m.toFixed(1)}` : `${+m.toFixed(1)} × 10<sup>${e}</sup>`; };
const B = M.BAR, K = M.MM;
const ddG = B.uncat - B.cat, up = M.speedup(ddG);
const S4 = 4 * K.Km, v4 = M.v(S4);
const alphaI = 1 + 10 / M.KI;                       // [I] = 10 µM against Ki = 10 µM: α = 2
const kmApp = alphaI * K.Km;

export const PAGES = [
  {
    kicker: "第3章", title: "酵素", sub: "どれだけ速く進み、どう遅くするか",
    body: `
      <p class="lede">細胞内のほとんどすべての反応は、酵素によって触媒されます。酵素がなければ、多くの反応は何年もかかります。酵素があれば、ミリ秒です。</p>
      <p>図は、1つの反応の自由エネルギーを、基質（S）から生成物（P）までたどっています。灰色は酵素がない経路、赤は酵素がある経路です。どちらも同じ高さから始まり、同じ高さで終わります。酵素が変えるのは反応の速さであって、どこまで進むかではありません。</p>
      <p>この章では、酵素がどのように障壁を下げるかを問い、その結果を測ります。<b>ミカエリス・メンテンの式</b>は、速度が基質濃度にどう依存するかを表し、あらゆる酵素を特徴づける2つの定数 <i>K</i><sub>m</sub> と <i>V</i><sub>max</sub> をもちます。別の形でプロットすると、これらの定数から、多くの薬を含む<b>阻害剤</b>がどう働くかがわかります。章の最後は、単純な式に従わない酵素、つまり代謝経路を制御する<b>アロステリック</b>酵素です。</p>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'cat', look: {}, scene: 'barrier',
    fig: "障壁を越える2つの経路",
  },
  {
    kicker: '3.1', title: "壁を低くする", sub: "遷移状態に結合する",
    body: `
      <p class="lede">反応の速度は、障壁の高さ、つまり活性化エネルギー Δ<i>G</i><sup>‡</sup> によって決まります。酵素は、基質よりも遷移状態に強く結合することで、これを下げます。</p>
      <p>速度定数は障壁に対して指数関数的に減少するので、${M.T} K では、障壁が ${f1(M.perTenfold)} kJ/mol 下がるごとに反応は10倍速くなります。</p>
      <div class="eq">${tex(String.raw`\frac{k_\text{cat}}{k_\text{uncat}} = e^{\Delta\Delta G^\ddagger/RT}, \qquad RT = ${f2(M.RT)}\ \text{kJ/mol}`)}</div>
      <p><b>例題。</b>図では、酵素が障壁を ${B.uncat} から ${B.cat} kJ/mol へ、${ddG} kJ/mol 下げています。速度は <i>e</i><sup>${ddG}/${f2(M.RT)}</sup> ≈ ${sci(up)} 倍になります。実際の酵素は、反応を 10<sup>6</sup> 倍から 10<sup>17</sup> 倍に速めます。</p>
      <p>全体の Δ<i>G</i>（ここでは ${B.dG} kJ/mol）は変わらないので、平衡も変わりません。酵素は正反応と逆反応を同じ倍率で速めます。</p>
      <p>活性部位がそれを行うしくみ：</p>
      <ul>
        <li><b>結合エネルギー。</b>基質との多くの弱い相互作用は、遷移状態でようやく完全に形成され、ゆがみの代償を払い、反応する基を正しい位置に保ちます。</li>
        <li><b>酸塩基触媒。</b>ヒスチジンなどの側鎖がプロトンを与えたり受け取ったりします。</li>
        <li><b>共有結合触媒。</b>側鎖が基質と短寿命の共有結合をつくります。キモトリプシンでは、Ser195 がペプチド結合を攻撃し、その結合は His57 と Asp102 によって反応しやすくなります。これが<b>触媒三残基</b>です。</li>
        <li><b>金属イオン</b>は基質の向きを定め、電荷を安定化します。</li>
      </ul>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'ea', look: {}, scene: 'barrier',
    fig: "低くなった活性化エネルギー",
  },
  {
    kicker: '3.2', title: "ミカエリス・メンテン速度論", sub: "基質濃度に対する速度",
    body: `
      <p class="lede">酵素は基質に結合し、それから変換します：E + S ⇌ ES → E + P。[S] が上がるにつれて働く酵素が増え、すべてが働くようになると速度は頭打ちになります。</p>
      <div class="eq">${tex(String.raw`v_0 = \frac{V_\text{max}[\mathrm{S}]}{K_m + [\mathrm{S}]}`)}</div>
      <p><i>v</i><sub>0</sub> は<b>初速度</b>で、生成物があまり蓄積する前に測ります。<b><i>V</i><sub>max</sub></b> は、すべての酵素分子が使われているときの速度です。<b><i>K</i><sub>m</sub></b>（ミカエリス定数）は、<i>V</i><sub>max</sub> の半分の速度を与える基質濃度です。[S] = <i>K</i><sub>m</sub> とすると <i>v</i><sub>0</sub> = <i>V</i><sub>max</sub>/2 になります。</p>
      <p>この式は<b>定常状態の仮定</b>に基づきます。[ES] は、生成する速さと分解する速さが等しいので一定に保たれます。このとき <i>K</i><sub>m</sub> = (<i>k</i><sub>−1</sub> + <i>k</i><sub>2</sub>)/<i>k</i><sub>1</sub> です。<i>k</i><sub>2</sub> が <i>k</i><sub>−1</sub> よりずっと小さいとき、<i>K</i><sub>m</sub> は ES の解離定数に近づき、<i>K</i><sub>m</sub> が低いことは強い結合を意味します。一般には、純粋な親和性ではありません。</p>
      <ul>
        <li>[S] が <i>K</i><sub>m</sub> よりずっと小さいとき、速度はほぼ [S] に比例します（1次）。</li>
        <li>[S] が <i>K</i><sub>m</sub> よりずっと大きいとき、速度は [S] によらずほぼ <i>V</i><sub>max</sub> です（0次）。</li>
      </ul>
      <p><b>例題。</b>図の酵素（仮想）は <i>K</i><sub>m</sub> = ${K.Km} µM、<i>V</i><sub>max</sub> = ${K.Vmax} µM/s です。[S] = ${S4} µM、つまり <i>K</i><sub>m</sub> の4倍のとき、<i>v</i><sub>0</sub> = ${K.Vmax} × ${S4}/(${K.Km} + ${S4}) = ${f1(v4)} µM/s で、<i>V</i><sub>max</sub> の ${Math.round(v4 / K.Vmax * 100)}% です。</p>`,
    cam: { target: [ST.mm, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'km', look: {}, scene: 'mm',
    fig: "ミカエリス・メンテン曲線",
  },
  {
    kicker: '3.3', title: "回転数と効率", sub: "kcat と kcat/Km",
    body: `
      <p class="lede"><i>V</i><sub>max</sub> は、存在する酵素の量に依存します。それを割り算で除くと、酵素そのものの性質が得られます。1つの活性部位が1秒間に何個の基質を変換するかです。</p>
      <div class="eq">${tex(String.raw`k_\text{cat} = \frac{V_\text{max}}{[\mathrm{E}]_t}`)}</div>
      <p><i>k</i><sub>cat</sub> は<b>代謝回転数</b>です。<b>例題。</b>図の <i>V</i><sub>max</sub> ${K.Vmax} µM/s と酵素 ${M.E_TOTAL} µM から、<i>k</i><sub>cat</sub> = ${K.Vmax}/${M.E_TOTAL} = ${M.kcat.toLocaleString('en-US')} s<sup>−1</sup> となります。酵素1分子が1秒に ${M.kcat.toLocaleString('en-US')} 個の生成物をつくり、${1000 / M.kcat} ミリ秒に1個の割合です。</p>
      <table class="data">
        <tr><th>酵素</th><th>基質</th><th><i>k</i><sub>cat</sub>（s<sup>−1</sup>）</th></tr>
        ${M.KCAT.map(([e, s, k]) => `<tr><td>${e}</td><td>${s}</td><td>${sci(k)}</td></tr>`).join('')}
      </table>
      <p>細胞内では、基質は通常 <i>K</i><sub>m</sub> をかなり下回ります。そこでは速度は <i>v</i><sub>0</sub> = (<i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub>)[E][S] となるので、<b>特異性定数</b>である <b><i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub></b> は、基質が少ないときに酵素がどれだけよく働くかを表し、2つの基質に対する酵素の好みを比べるのに使えます。</p>
      <p>この値は、酵素と基質が拡散で出会う速さ、約 10<sup>8</sup> から 10<sup>9</sup> M<sup>−1</sup>s<sup>−1</sup> を超えられません。アセチルコリンエステラーゼ、炭酸脱水酵素、フマラーゼ、トリオースリン酸イソメラーゼなど、いくつかの酵素はこれに近く、触れた基質のほぼすべてを変換します。これらは<b>触媒的に完全</b>です。</p>`,
    cam: { target: [ST.es + 1, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'site', look: {}, scene: 'es',
    fig: "1つの活性部位、回転する",
  },
  {
    kicker: '3.4', title: "二重逆数プロット", sub: "ラインウィーバー・バーク",
    body: `
      <p class="lede">ミカエリス・メンテンの式の両辺の逆数をとると、曲線は直線になり、<i>K</i><sub>m</sub> と <i>V</i><sub>max</sub> が読み取りやすくなります。</p>
      <div class="eq">${tex(String.raw`\frac{1}{v_0} = \frac{K_m}{V_\text{max}}\cdot\frac{1}{[\mathrm{S}]} + \frac{1}{V_\text{max}}`)}</div>
      <p>1/<i>v</i><sub>0</sub> を 1/[S] に対してプロットします。</p>
      <ul>
        <li><b>y 切片</b>は 1/<i>V</i><sub>max</sub>（基質が無限大のとき）</li>
        <li><b>x 切片</b>は −1/<i>K</i><sub>m</sub></li>
        <li><b>傾き</b>は <i>K</i><sub>m</sub>/<i>V</i><sub>max</sub></li>
      </ul>
      <p>図の酵素では、y 切片 1/${K.Vmax} = ${f2(1 / K.Vmax)} s/µM、x 切片 −1/${K.Km} = ${f2(-1 / K.Km)} µM<sup>−1</sup>、傾き ${K.Km}/${K.Vmax} = ${f2(K.Km / K.Vmax)} s です。</p>
      <p>このプロットには弱点があります。[S] が最も低い点は精度が最も低く、最も遠くに位置するため、直線を最も大きく引っ張ります。現在では、<i>K</i><sub>m</sub> と <i>V</i><sub>max</sub> はコンピュータで曲線に直接フィッティングして求めます。二重逆数プロットが残っているのは、阻害剤がどう働くかが一目でわかるからで、それは次のページで扱います。</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'none', look: {}, scene: 'lb',
    fig: "逆数をとると直線になる",
  },
  {
    kicker: '3.5', title: "阻害剤", sub: "競合、不競合、混合、不可逆",
    body: `
      <p class="lede">可逆的阻害剤は、酵素に結合し、また離れます。どこに結合するかで、どの定数が変わるかが決まり、種類ごとに二重逆数プロットに固有の特徴が現れます。</p>
      <p><i>α</i> = 1 + [I]/<i>K</i><sub>I</sub>（E への結合）、<i>α</i>′ = 1 + [I]/<i>K</i><sub>I</sub>′（ES への結合）と定義します。</p>
      <table class="data">
        <tr><th>阻害剤</th><th>結合先</th><th>見かけの <i>K</i><sub>m</sub></th><th>見かけの <i>V</i><sub>max</sub></th><th>直線</th></tr>
        <tr><td>競合</td><td>E（活性部位）</td><td><i>αK</i><sub>m</sub></td><td>変わらない</td><td>y 軸上で交わる</td></tr>
        <tr><td>不競合</td><td>ES のみ</td><td><i>K</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>平行</td></tr>
        <tr><td>混合</td><td>E と ES</td><td><i>αK</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>y 軸の左で交わる</td></tr>
      </table>
      <p><b>競合</b>阻害剤は、基質に負けさせることができます。[S] が十分高ければ、酵素は <i>V</i><sub>max</sub> に達します。メタノール中毒はこの方法で治療され、エタノールがアルコールデヒドロゲナーゼをめぐって競合します。<i>α</i> = <i>α</i>′ の混合阻害は<b>非競合</b>阻害と呼ばれ、<i>V</i><sub>max</sub> は下がりますが <i>K</i><sub>m</sub> は変わりません。</p>
      <p><b>例題。</b><i>K</i><sub>I</sub> = ${M.KI} µM の競合阻害剤が 10 µM 存在するとき、<i>α</i> = 1 + 10/${M.KI} = ${alphaI} です。見かけの <i>K</i><sub>m</sub> は2倍の ${kmApp} µM になり、<i>V</i><sub>max</sub> は ${K.Vmax} µM/s のままです。</p>
      <p><b>不可逆</b>阻害剤は共有結合するか、あまりに強く結合して離れません。アスピリンはシクロオキシゲナーゼのセリンをアセチル化し、ペニシリンは細菌の細胞壁をつくるトランスペプチダーゼをアシル化します。</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'comp', look: {}, scene: 'lb',
    fig: "阻害剤は直線をどう動かすか",
  },
  {
    kicker: '3.6', title: "調節酵素", sub: "アロステリック制御と共有結合によるスイッチ",
    body: `
      <p class="lede">経路を制御する酵素は、ミカエリス・メンテン速度論に従いません。その曲線はシグモイドで、ほかの分子がそれをずらします。</p>
      <p><b>アロステリック</b>酵素は、通常、複数のサブユニットと活性部位をもち、ヘモグロビンのヘムのように協同して働きます。速度は狭い [S] の範囲で急に上がるので、基質のわずかな変化が速度の大きな変化を生みます。曲線が双曲線ではないので、半最大濃度は <i>K</i><sub>m</sub> ではなく <i>K</i><sub>0.5</sub> と呼びます。</p>
      <p><b>エフェクター</b>（修飾因子）は、活性部位から離れた<b>調節部位</b>に結合します。活性化因子は活性型を安定化して曲線を左へずらし、阻害剤は右へずらします。図（仮想の数値）では、<i>K</i><sub>0.5</sub> は ${M.ALLO.act} から ${M.ALLO.inh} mM の間を動きます。基質が ${M.ALLO.K} mM のとき、基質をまったく変えなくても、速度は <i>V</i><sub>max</sub> の ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.act) * 100)}% から ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.inh) * 100)}% まで変わります。</p>
      <p>阻害剤が経路自身の最終産物であることもよくあり、これは<b>フィードバック阻害</b>です。<i>E. coli</i> では、ピリミジン経路の最終産物である CTP が、最初の決定段階であるアスパラギン酸トランスカルバモイラーゼを阻害し、ATP はそれを活性化して、プリンとピリミジンの供給のバランスを保ちます。</p>
      <p>酵素は<b>共有結合による修飾</b>でも切り替えられます。とくに、キナーゼによるセリン、トレオニン、チロシンのリン酸化（ホスファターゼで除去）、不活性な<b>チモーゲン</b>を切断して活性酵素にすること（トリプシノーゲンからトリプシン）、そして細胞がつくる酵素の量を変えることです。</p>`,
    cam: { target: [ST.allo, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'effector', look: {}, scene: 'allo',
    fig: "エフェクターが曲線をずらす",
  },
];

export const PLATES = {
  uncat: { text: "酵素のない反応：障壁が高いので、1秒間に越える分子は少ない。", facts: () => [["Ea", `${B.uncat} kJ/mol`]] },
  cat: { text: "活性部位での同じ反応：酵素が遷移状態に強く結合するので、障壁は低くなる。", facts: () => [["Ea", `${B.cat} kJ/mol`], ["速くなる倍率", sci(up)]] },
  ea: { text: "活性化エネルギー。反応物から各山の頂上まで測る。", facts: () => [["低下量", `${ddG} kJ/mol`], ["10倍ごと", `${f1(M.perTenfold)} kJ/mol`]] },
  dg: { text: "全体の自由エネルギー変化：酵素では変わらないので、平衡も変わらない。", facts: () => [['ΔG', `${B.dG} kJ/mol`]] },
  mmCurve: { text: "各基質濃度での初速度。双曲線で、低い [S] では1次、高い [S] では0次。", facts: s => { const S = M.sNow(s.c); return [['[S]', `${f1(S)} µM`], ['v₀', `${f1(M.v(S))} µM/s`]]; } },
  vmax: { text: "Vmax：すべての酵素が働いている。曲線は近づくが、決して到達しない。", facts: () => [["Vmax", `${K.Vmax} µM/s`]] },
  km: { text: "Km：Vmax の半分を与える基質濃度。", facts: () => [["Km", `${K.Km} µM`]] },
  enzyme: { text: "酵素1分子。大部分は、活性部位の形を保つ足場。", facts: () => [["ここまでの回転数", `${LIVE.made}`]] },
  site: { text: "活性部位：基質に結合して触媒する側鎖が並んだポケット。", facts: () => [["図中", `${M.ES.step} 秒に1回転`]] },
  substrates: { text: "基質（青）が拡散して入り、結合する。生成物（赤）が放出され、部位は再び空く。", facts: () => [] },
  none: { text: "二重逆数プロット上の、阻害されていない酵素。", facts: () => [['slope', `${f2(K.Km / K.Vmax)} s`], ['y-intercept', `${f2(1 / K.Vmax)} s/µM`], ['x-intercept', `${f2(-1 / K.Km)} µM⁻¹`]] },
  comp: { text: "競合阻害剤：遊離酵素の活性部位に結合する。見かけの Km は α 倍に上がり、Vmax は変わらないので、直線は y 軸上で交わる。", facts: s => [['α', f2(M.alphaNow(s.c))], ["見かけの Km", `${f1(M.alphaNow(s.c) * K.Km)} µM`]] },
  uncomp: { text: "不競合阻害剤：ES 複合体にだけ結合する。Km と Vmax はどちらも α′ 分の1になるので、傾きは変わらず、直線は平行になる。", facts: s => [['α′', f2(M.alphaNow(s.c))], ["見かけの Vmax", `${f1(K.Vmax / M.alphaNow(s.c))} µM/s`]] },
  noEff: { text: "エフェクターが結合していないアロステリック酵素：シグモイド曲線。", facts: () => [['K0.5', `${M.ALLO.K} mM`]] },
  effector: { text: "エフェクターが結合した同じ酵素。活性化因子は K0.5 を下げ、阻害剤は上げる。", facts: s => [["現在の K0.5", `${f1(M.kNow(s.c))} mM`]] },
};
