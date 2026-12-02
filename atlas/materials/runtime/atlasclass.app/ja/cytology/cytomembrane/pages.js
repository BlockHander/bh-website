// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const conc = x => x < 0.01 ? `${x * 1000} µM` : `${x} mM`;

export const PAGES = [
  {
    kicker: "第2章", title: "膜と膜電位", sub: "脂質二重層、イオンの濃度勾配、ネルンストの式",
    body: `
      <p class="lede">どの細胞も、分子2つ分の厚さの脂の膜に包まれています。この膜は内側を保ち、必要なものを通し、膜をはさんで電圧を保っていて、この電圧が細胞のはたらきの多くを支えています。</p>
      <p>この章では膜を順に組み立てていきます。脂質とその動き方、そこに埋め込まれたタンパク質、ナトリウムとカリウムの濃度勾配をつくるポンプ、そしてその濃度勾配をあらゆる動物細胞の静止膜電位に変える電気化学です。</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: -12, el: 22, dist: 30 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "二重層の一部",
  },
  {
    kicker: '2.1', title: "脂質二重層", sub: "2次元の流体",
    body: `
      <p class="lede">リン脂質は<b>両親媒性</b>です。親水性の頭部と、疎水性の脂肪酸の尾が2本あります。水の中では、何の助けもなく、尾を真ん中に隠した、厚さおよそ${M.BI.thick} nmの二重層に集まります。</p>
      <p>2つの層は同じではありません。形質膜では：</p>
      <table class="data">
        <tr><th>脂質</th><th>場所</th><th>備考</th></tr>
        ${M.LIPIDS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>この非対称性は、特定の脂質を膜の反対側へ動かす酵素（フリッパーゼ）によって保たれています。細胞がアポトーシスで死ぬとき、ホスファチジルセリンが外側の面に現れ、マクロファージに食べさせるシグナルになります。糖脂質は外側の層にしかありません。</p>
      <p>同じ層の中では、脂質は自由に動きます。リン脂質は1秒間に約10<sup>7</sup>回、隣の分子と場所を入れ替えます。その横方向の拡散係数はおよそ<i>D</i> = ${M.BI.D} µm²/sで、2次元では、時間<i>t</i>の間にさまよう典型的な距離は次のとおりです。</p>
      <div class="eq">${tex(String.raw`r_{\text{rms}} = \sqrt{4Dt} = \sqrt{4 \times ${M.BI.D} \times 1}\ \mu\text{m} = ${M.RMS_1S}\ \mu\text{m in one second}`)}</div>
      <p>したがって、幅20 µmの細胞を横切るには約${M.CELL_CROSS}秒かかります。一方の層からもう一方の層へ移ること（フリップフロップ）はまれです。フリッパーゼがなければ、ほとんどのリン脂質で月に1回未満です。極性のある頭部が、油のような中心部を横切らなければならないからです。</p>
      <p>流動性は尾によって決まります。短い尾や<i>シス</i>型の二重結合（折れ曲がり）は二重層を流動的に保ち、長い飽和の尾は密に詰まって硬くします。コレステロールは、動物の形質膜ではリン脂質1分子につきおよそ1分子で、すき間を埋め、二重層を変形しにくく、透過しにくくします。</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 0, el: 25, dist: 27 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "自分の層の中を動き回る脂質",
  },
  {
    kicker: '2.2', title: "膜タンパク質", sub: "タンパク質は二重層にどう収まるか",
    body: `
      <p class="lede">障壁をつくるのは脂質で、はたらくのはタンパク質です。輸送、シグナル伝達、固定などを担います。形質膜は、質量でおよそ半分がタンパク質です。</p>
      <p><b>内在性</b>（膜貫通）タンパク質は二重層を貫きます。膜を貫く部分は、極性のある主鎖を油のような中心部から隠さなければならず、それには2通りの方法があります。<b>αヘリックス</b>は自分の主鎖どうしで水素結合をつくります。1残基あたり軸方向に${M.HELIX.rise} nm進むので、${M.HELIX.core} nmの疎水性の中心部を貫くには、次の数の</p>
      <div class="eq">${tex(String.raw`\frac{${M.HELIX.core}\ \text{nm}}{${M.HELIX.rise}\ \text{nm per residue}} = ${M.RESIDUES}\ \text{residues}`)}</div>
      <p>おもに疎水性の残基が必要です。タンパク質は1回貫通する（1回貫通型。多くの受容体など）ことも、何度も貫通する（多回貫通型。Gタンパク質共役受容体の7本のヘリックスなど）こともあります。<b>βバレル</b>はβストランドを筒状に丸めたもので、細菌やミトコンドリアの外膜のポーリンなどがあります。</p>
      <p><b>ハイドロパシープロット</b>は、配列だけからヘリックスを見つけます。約${M.HYD.window}残基のウィンドウで各残基の疎水性を平均し、しきい値（カイト–ドゥーリトルのスケールでおよそ${M.HYD.threshold}）を超える区間を探します。図のタンパク質は架空の例で、超える区間が1つあるので、おそらく1回貫通型です。</p>
      <p><b>表在性</b>タンパク質は、表面や他のタンパク質に結合し、塩洗浄で外れます。<b>脂質アンカー型</b>タンパク質は、脂肪酸やGPIアンカーでぶら下がっています。内在性タンパク質を取り出すには、疎水性の区間の周りで脂質に代わる界面活性剤が必要です。形質膜の外側の面は、タンパク質と脂質についた糖で覆われていて、これを糖衣（グリコカリックス）といいます。</p>`,
    cam: { target: [ST.prot, 0.4, 0], az: -8, el: 10, dist: 30 }, lit: 'hydropathy', look: {}, scene: 'prot',
    fig: "膜への収まり方の4通り",
  },
  {
    kicker: '2.3', title: "イオンの濃度勾配", sub: "Na⁺/K⁺ポンプ",
    body: `
      <p class="lede">細胞の内側と外側は、別々の溶液です。哺乳類の典型的な濃度は次のとおりです。</p>
      <table class="data">
        <tr><th>イオン</th><th>外</th><th>内</th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${conc(v.out)}</td><td>${conc(v.in)}</td></tr>`).join('')}
      </table>
      <p>ナトリウムとカリウムの濃度勾配は<b>Na⁺/K⁺ポンプ</b>（Na⁺/K⁺-ATPase）がつくります。これは<b>P型ポンプ</b>で、ATPで自分自身をリン酸化し、そのリン酸が結合部位の向く側を切り替えます。1サイクルは次のとおりです。</p>
      <div class="eq">${tex(String.raw`3\,\text{Na}^+_{\text{in}} + 2\,\text{K}^+_{\text{out}} + \text{ATP} \longrightarrow 3\,\text{Na}^+_{\text{out}} + 2\,\text{K}^+_{\text{in}} + \text{ADP} + \text{P}_i`)}</div>
      <p>出ていく電荷は3つ、入ってくる電荷は2つなので、ポンプ自体が小さな電流をつくります。つまり<b>起電性</b>で、1サイクルあたり${M.NET_CHARGE}の正電荷が出ていきます。典型的な動物細胞のATPの${M.PUMP.share}を使い、神経細胞ではもっと多く使います。ウアバインとジゴキシンがこれを阻害します。</p>
      <p>濃度勾配は蓄えられたエネルギーです。Na⁺が流れ込む力は<b>共役輸送体</b>を動かします。小腸の上皮にあるNa⁺–グルコース共輸送体は、グルコースを自身の濃度勾配に逆らって運び、Na⁺–Ca²⁺交換体はCa²⁺を外へ押し出します。カルシウムは専用のポンプによって細胞の内側で10,000倍低く保たれ、少量のCa²⁺が流入するだけでシグナルとして働けます。</p>`,
    cam: { target: [ST.pump, 0, 0], az: -10, el: 8, dist: 28 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "はたらくNa⁺/K⁺ポンプ",
  },
  {
    kicker: '2.4', title: "ネルンスト電位", sub: "濃度勾配と電圧がつり合うとき",
    body: `
      <p class="lede">膜がK⁺だけを通すとしましょう。K⁺は濃度勾配に沿って外へ漏れ出し、正の電荷を運び去るので、内側は負になります。やがて電圧が、濃度勾配が押し出す力と同じ強さでK⁺を引き戻すところまで進みます。</p>
      <p>このつり合いがそのイオンの<b>平衡電位</b>で、ネルンストの式（外側に対する内側）で与えられます。</p>
      <div class="eq">${tex(String.raw`E = \frac{RT}{zF}\ln\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}} = \frac{${f(M.SLOPE)}\ \text{mV}}{z}\log_{10}\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}}\quad (37\ ^\circ\text{C})`)}</div>
      <p>2.3の濃度では：</p>
      <table class="data">
        <tr><th>イオン</th><th><i>z</i></th><th>外/内</th><th><i>E</i></th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${v.z > 0 ? '+' : '−'}${Math.abs(v.z)}</td><td>${big(v.out / v.in) || f(v.out / v.in, 3)}</td><td>${f(M.E[k], 0)} mV</td></tr>`).join('')}
      </table>
      <p>電圧をつくるのに必要なイオンはごくわずかです。膜は約${M.CAP * 1e6} µF/cm²のコンデンサーで、幅20 µmの細胞が−70 mVのとき、分離している電荷は約${f(M.IONS_MOVED / 1e6)}百万個のイオンに当たります。内側にはK⁺がおよそ${f(M.K_HELD / 1e11)} × 10<sup>11</sup>個あるので、100,000個につき約${f(M.IONS_MOVED / M.K_HELD * 1e5)}個です。濃度はほとんど変わりません。</p>
      <p>図では、外側のK⁺濃度が内側と等しい状態から百分の一まで下がります。十倍下がるごとに<i>E</i><sub>K</sub>は${f(M.SLOPE)} mVずつ動きます。</p>`,
    cam: { target: [ST.nernst, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'nernstLine', look: {}, scene: 'nernst',
    fig: "K⁺の濃度比とE_K",
  },
  {
    kicker: '2.5', title: "静止膜電位", sub: "ゴールドマンの式",
    body: `
      <p class="lede">実際の膜は2種類以上のイオンを漏らすので、その電圧はそれぞれの平衡電位の間に落ち着き、最も透過しやすいイオンの電位に近くなります。</p>
      <p><b>ゴールドマン–ホジキン–カッツの式</b>は、各イオンを透過性<i>P</i>で重みづけします（陰イオンは内側と外側を入れ替える）。</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\ \text{mV}\,\log_{10}\frac{P_K[\text{K}^+]_o + P_{Na}[\text{Na}^+]_o + P_{Cl}[\text{Cl}^-]_i}{P_K[\text{K}^+]_i + P_{Na}[\text{Na}^+]_i + P_{Cl}[\text{Cl}^-]_o}`)}</div>
      <p>静止時にはK⁺の漏れチャネルが優勢で、<i>P</i><sub>K</sub> : <i>P</i><sub>Na</sub> : <i>P</i><sub>Cl</sub> ≈ ${M.P.K} : ${M.P.Na} : ${M.P.Cl}です。2.3の濃度では、</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\log_{10}\frac{${M.IONS['K⁺'].out} + ${M.P.Na}(${M.IONS['Na⁺'].out}) + ${M.P.Cl}(${M.IONS['Cl⁻'].in})}{${M.IONS['K⁺'].in} + ${M.P.Na}(${M.IONS['Na⁺'].in}) + ${M.P.Cl}(${M.IONS['Cl⁻'].out})} = ${f(M.VREST)}\ \text{mV}`)}</div>
      <p>となり、<i>E</i><sub>K</sub>（${f(M.EK, 0)} mV）に近いものの、Na⁺の漏れで少し上に引き上げられます。図では<i>P</i><sub>Na</sub>/<i>P</i><sub>K</sub>を百分の一から百まで動かします。電圧は<i>E</i><sub>K</sub>の近くから<i>E</i><sub>Na</sub>の近くまで上がります。これが活動電位です。電位依存性Na⁺チャネルが開いて<i>P</i><sub>Na</sub>が<i>P</i><sub>K</sub>の約20倍に跳ね上がり、膜はおよそ${f(M.VPEAK, 0)} mVまで振れ、そのあとK⁺チャネルが元に戻します。</p>
      <p>ポンプが直接、静止膜電位をつくるわけではありません（起電性の寄与は数ミリボルトです）。ポンプは、漏れチャネルが電圧に変える濃度勾配を保っています。</p>`,
    cam: { target: [ST.ghk, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'goldman', look: {}, scene: 'ghk',
    fig: "透過性と電圧",
  },
  {
    kicker: '2.6', title: "イオンチャネル", sub: "ゲートのある孔を1つずつ",
    body: `
      <p class="lede">チャネルは水で満たされた孔で、開いているとき、特定の種類のイオンだけを速く通します。チャネルはでたらめに開いたり閉じたりしますが、その確率は<b>ゲート</b>によって決まります。</p>
      <table class="data">
        <tr><th>ゲートを動かすもの</th><th>例</th></tr>
        <tr><td>電圧</td><td>活動電位のNa⁺チャネルとK⁺チャネル</td></tr>
        <tr><td>リガンド</td><td>筋肉のアセチルコリン受容体</td></tr>
        <tr><td>伸展</td><td>耳の有毛細胞や触覚のチャネル（Piezo）</td></tr>
      </table>
      <p>K⁺チャネルの<b>選択性フィルター</b>は、主鎖のカルボニル酸素が輪になって並んだもので、K⁺が入るときに失う水の代わりになる間隔で配置されています。より小さいNa⁺はこれにうまく合わず、入れないので、このチャネルはK⁺をNa⁺より約10,000倍通しやすいのです（ロデリック・マッキノン、2003年ノーベル化学賞）。</p>
      <p><b>パッチクランプ</b>（エルヴィン・ネーアーとベルト・ザクマン、1991年ノーベル賞）は、チャネルを1つだけ含む膜の小さな一片にガラスのピペットを密着させ、その電流を記録します。電流は、0と一定の大きさの間を行き来する階段状になります。その大きさは、駆動力<i>V</i> − <i>E</i>とオームの法則に従います。コンダクタンス${M.CH.g * 1e12} pSのK⁺チャネルを${M.CH.V * 1000} mVに保つと：</p>
      <div class="eq">${tex(String.raw`i = \gamma (V - E_K) = ${M.CH.g * 1e12}\ \text{pS} \times (${M.CH.V * 1000} - (${f(M.EK, 0)}))\ \text{mV} \approx ${f(M.I1 * 1e12, 2)}\ \text{pA}`)}</div>
      <p>これは1秒あたり約${f(M.PER_S / 1e6)}百万個のK⁺イオン（<i>i</i>/<i>e</i>）に当たります。図の仮の記録では、チャネルは${f(M.P_OPEN * 100, 0)}%の時間だけ開いています。細胞の電流は、こうしたチャネルが何千個も足し合わされたものです。</p>`,
    cam: { target: [ST.chan, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'record', look: {}, scene: 'chan',
    fig: "1つのチャネル、1つの電流",
  },
];

export const PLATES = {
  bilayer: { text: "頭部は両側で水に面し、尾は真ん中で出会う。脂質は揺れ動き、それぞれの層の中で場所を入れ替える。", facts: () => [['thickness', `${M.BI.thick} nm`], ['flip-flop', "フリッパーゼがなければまれ"]] },
  wanderer: { text: "外側の層で拡散する赤いリン脂質と、内側の層で拡散する青いリン脂質。どちらも層を移らない。", facts: () => [['D', `${M.BI.D} µm²/s`], ["1秒で", `≈ ${M.RMS_1S} µm`], ["20 µmを横切るのに", `≈ ${M.CELL_CROSS} 秒`]] },
  single: { text: "おもに疎水性の残基でできた1本のαヘリックスが、二重層を1回貫く。", facts: () => [["貫くのに必要な残基数", `≈ ${M.RESIDUES}`], ["1残基あたりの上昇", `${M.HELIX.rise} nm`]] },
  multi: { text: "Gタンパク質共役受容体のように、7本のヘリックスが束になる。ループが交互の面でそれらをつなぐ。", facts: () => [['crossings', '7']] },
  betabarrel: { text: "βストランドが横に並んで水素結合し、筒状に丸まる。外側を向く残基は疎水性。", facts: () => [["使われるもの", "外膜のポーリン"]] },
  periph: { text: "他のタンパク質や脂質の頭部によって、細胞質側の面に保持される。塩洗浄で外れる。", facts: () => [["二重層を貫く", 'no']] },
  hydropathy: { text: "スライドするウィンドウで平均したハイドロパシー。しきい値を超える区間が、膜を貫くヘリックスの有力な候補。このタンパク質は架空のもの。", facts: s => { const i = Math.round(M.HYD.n * M.phase(s.c, M.PROT.run)); return [['residue', `${i}`], ['hydropathy', f(M.hydro(i), 2)], ['threshold', `${M.HYD.threshold}`]]; } },
  pump: { text: "1サイクル：内側で3個のNa⁺が結合し、ATPがポンプをリン酸化し、ポンプが外向きになってNa⁺を放出し、2個のK⁺が結合し、リン酸が外れて、元の向きに戻る。", facts: s => [['step', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`], ["1サイクルで外へ出る正味の電荷", `+${M.NET_CHARGE}`]] },
  gradients: { text: "結果：Na⁺（赤）は外側に、K⁺（青）は内側に濃縮される。", facts: () => [['Na⁺', `外 ${M.IONS['Na⁺'].out}、内 ${M.IONS['Na⁺'].in}（mM）`], ['K⁺', `外 ${M.IONS['K⁺'].out}、内 ${M.IONS['K⁺'].in}（mM）`]] },
  nernstLine: { text: "K⁺の濃度勾配とちょうどつり合う電圧：体温では、濃度比が十倍ごとに61.5 mV。", facts: s => { const r = M.ratioAt(s.c); return [['out/in', f(r, 3)], ['E_K', `${f(M.SLOPE * Math.log10(r))} mV`]]; } },
  kSides: { text: "K⁺だけを通す膜。内側のK⁺は140 mMで、外側はそれより低い。", facts: s => [['outside', `${f(140 * M.ratioAt(s.c))} mM`], ['inside', "140 mM"]] },
  equilibria: { text: "K⁺とNa⁺がそれぞれ平衡になる電位。", facts: () => [['E_K', `${f(M.EK)} mV`], ['E_Na', `${f(M.ENA)} mV`]] },
  goldman: { text: "P_Na/P_Kが変わるときのゴールドマン電圧：K⁺が優勢ならE_Kの近く、Na⁺が優勢ならE_Naの近く。", facts: s => { const p = M.pNaAt(s.c); return [['P_Na/P_K', f(p, 2)], ['V_m', `${f(M.ghk(p))} mV`], ["静止", `${f(M.VREST)} mV`]]; } },
  channel: { text: "4つのサブユニットが中心の孔を囲む。下のゲートはでたらめに開閉する。", facts: s => [['state', M.isOpen(M.phase(s.c, M.CH.run)) ? 'open' : 'shut'], ['conductance', `${M.CH.g * 1e12} pS`]] },
  record: { text: "時間とともに変わる1つのチャネルの電流：開いている間は約1 pA、閉じている間は0。", facts: () => [["開いたときの電流", `${f(M.I1 * 1e12, 2)} pA`], ["1秒あたりのイオン数", `${f(M.PER_S / 1e6)} million`], ['open', `時間の${f(M.P_OPEN * 100, 0)}%`]] },
};
