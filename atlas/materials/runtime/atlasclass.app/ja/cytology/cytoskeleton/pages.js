// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第5章", title: "細胞骨格", sub: "フィラメント、動的不安定性、モーター",
    body: `
      <p class="lede">細胞には骨格がありますが、固定されたものではありません。3種類のタンパク質フィラメントが絶えず組み立てられ、分解されていて、そのおかげで細胞は形を保ち、形を変え、這い、分裂し、ものを場所から場所へ運べます。</p>
      <p>そのうち2つ、アクチンフィラメントと微小管は、極性があって動的で、モータータンパク質がその上を歩きます。3つ目の中間径フィラメントは、張力を受け止めるロープです。この章では、サブユニットからそれぞれを組み立て、その上にモーターを載せます。</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -18, el: 10, dist: 26 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "3種類のフィラメントをスケールどおりに",
  },
  {
    kicker: '5.1', title: "3種類のフィラメント", sub: "アクチン、中間径フィラメント、微小管",
    body: `
      <p class="lede">どのフィラメントも、1種類のタンパク質サブユニットのポリマーで、たくさんの弱い結合で保たれているので、フィラメントの途中が切れることなく、端でサブユニットが付いたり外れたりできます。</p>
      <table class="data">
        <tr><th>フィラメント</th><th>幅</th><th>サブユニット</th><th>極性</th><th>モーター</th></tr>
        ${M.FILAMENTS.map(x => `<tr><td>${x.name}</td><td>${x.d} nm</td><td>${x.sub}</td><td>${x.polar}</td><td>${x.motor}</td></tr>`).join('')}
      </table>
      <p><b>アクチンフィラメント</b>は、球状アクチンの2本の鎖が互いにねじれ合ったもので、フィラメントに沿ってサブユニット1個あたり${M.ACTIN_RISE} nmです。1マイクロメートルにおよそ${big(M.ACTIN_PER_UM)}個のサブユニットが並びます。形質膜の下の細胞皮質、微絨毛、這う細胞の先導端、細胞を分ける収縮環をつくります。</p>
      <p><b>微小管</b>は${M.MT.pf}本のプロトフィラメントでできた中空の管で、各プロトフィラメントはαβ-チューブリン二量体が長さ${M.MT.dimer} nmずつ一列に並んだものです。1マイクロメートルには${M.MT.pf} × 1,000/${M.MT.dimer} = ${big(M.MT_PER_UM)}個の二量体が入ります。どの二量体も同じ向きで、β-チューブリンが<b>プラス端</b>を向くので、管には極性があります。中心体から放射状に伸び、紡錘体をつくり、長距離輸送の線路になります。</p>
      <p><b>中間径フィラメント</b>は、長いコイルドコイルのタンパク質でできたロープで、ずらして束ねてあるので、極性がなく、モーターもありません。最も丈夫で、皮膚や毛のケラチン、軸索の神経フィラメント、核膜の下の核ラミンなどがあります。ケラチン5または14の変異は、単純型表皮水疱症の皮膚を、触れただけで水ぶくれにします。ラミンAの変異は早老症を起こします。</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "アクチン、中間径フィラメント、微小管",
  },
  {
    kicker: '5.2', title: "アクチンの重合", sub: "臨界濃度とトレッドミル",
    body: `
      <p class="lede">フィラメントの端は、遊離の単量体の濃度<i>c</i>に比例した速さでサブユニットを獲得し、一定の速さで失います。その差が成長の速さです。</p>
      <div class="eq">${tex(String.raw`\frac{dn}{dt} = k_{\text{on}}\,c - k_{\text{off}}, \qquad C_c = \frac{k_{\text{off}}}{k_{\text{on}}}`)}</div>
      <p><b>臨界濃度</b><i>C</i><sub>c</sub>より上では端は伸び、下では縮みます。ATP-アクチンについて（ポラード、1986年）：</p>
      <table class="data">
        <tr><th>端</th><th><i>k</i><sub>on</sub> (µM⁻¹ s⁻¹)</th><th><i>k</i><sub>off</sub> (s⁻¹)</th><th><i>C</i><sub>c</sub></th></tr>
        <tr><td>プラス（刺端）</td><td>${M.ENDS.plus.kon}</td><td>${M.ENDS.plus.koff}</td><td>${f(M.CC_PLUS, 2)} µM</td></tr>
        <tr><td>マイナス（尖端）</td><td>${M.ENDS.minus.kon}</td><td>${M.ENDS.minus.koff}</td><td>${f(M.CC_MINUS, 2)} µM</td></tr>
      </table>
      <p>2つの端が違うのは、サブユニットが結合した後まもなくATPを加水分解するからです。2つの臨界濃度の間では、プラス端は伸び、マイナス端は縮みます。その間のある1つの濃度では、獲得と損失がちょうど等しくなり、フィラメントは長さを保ったまま、サブユニットがその中を流れていきます。これが<b>トレッドミル</b>です。</p>
      <div class="eq">${tex(String.raw`k^+_{\text{on}}c - k^+_{\text{off}} = k^-_{\text{off}} - k^-_{\text{on}}c \;\Rightarrow\; c = \frac{${M.ENDS.plus.koff} + ${M.ENDS.minus.koff}}{${M.ENDS.plus.kon} + ${M.ENDS.minus.kon}} = ${f(M.C_TREAD, 2)}\ \mu\text{M}`)}</div>
      <p>ここで各端は、1秒間に${f(M.FLUX, 2)}個のサブユニットを入れ替えます。細胞の中では、タンパク質がこれを操ります。プロフィリンは単量体をプラス端に供給し、Arp2/3複合体は70°で枝分かれを始め、フォルミンは枝のない長いケーブルをつくり、コフィリンは古いADP型フィラメントを切り、キャッピングタンパク質はプラス端を止めます。這う細胞の前方では、枝分かれした網目が膜に押しつけて重合し、細胞を前に押し出します。</p>`,
    cam: { target: [ST.tread, 0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'treadmill', look: {}, scene: 'tread',
    fig: "各端の速さとトレッドミル",
  },
  {
    kicker: '5.3', title: "動的不安定性", sub: "伸びては崩れる微小管",
    body: `
      <p class="lede">微小管は、一定の長さに落ち着きません。しばらくは着実に伸び、それから突然、急速に縮み、救済されてまた伸びることもあります。ティム・ミッチソンとマーク・キルシュナーは1984年に、これを<b>動的不安定性</b>と名づけました。</p>
      <p>スイッチはGTPです。チューブリン二量体はGTPをつけて結合し、まもなくそれを加水分解します。成長が加水分解に先行しているあいだ、端は<b>GTPキャップ</b>を保ち、まっすぐなままです。キャップが失われると、その下のGDP-チューブリンは丸まりたがるので外側へはがれ、微小管はばらばらになります。これが<b>カタストロフィー</b>です。キャップを取り戻すことが<b>レスキュー</b>です。</p>
      <p>間期の細胞での典型的な速さは、伸びるときに毎分${M.DYN.grow} µm、縮むときに毎分${M.DYN.shrink} µm程度です（図の記録はこれを使っていますが、細部は作ったものです）。毎分${M.DYN.grow} µmで伸びると、次の長さが加わります。</p>
      <div class="eq">${tex(String.raw`\frac{${M.DYN.grow}\,000\ \text{nm/min}}{60\ \text{s/min} \times ${M.MT.dimer}\ \text{nm}} \times ${M.MT.pf} = ${big(M.DIMERS_S)}\ \text{dimers per second}`)}</div>
      <p>この不規則さが肝心です。中心体から出る微小管は、あらゆる方向に細胞を探り、有糸分裂中の動原体のように、何かがその端を安定させた場所でだけ生き残ります。いくつかの抗がん剤は、これを凍結させたり阻害したりして効きます。</p>
      <table class="data">
        <tr><th>薬</th><th>作用</th><th>用途</th></tr>
        ${M.DRUGS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>分裂する細胞が最も強く影響を受けます。長さを変えられない紡錘体では、染色体を引き離せないからです。</p>`,
    cam: { target: [ST.dyn, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'lengthRecord', look: {}, scene: 'dyn',
    fig: "1本の微小管の一生",
  },
  {
    kicker: '5.4', title: "モータータンパク質", sub: "キネシン、ダイニン、ミオシン",
    body: `
      <p class="lede">モータータンパク質は、ATPをフィラメントに沿った歩みに変えます。それぞれが線路に結合し、ATPを加水分解すると形を変えて離れ、これを何度も、常に一方向にくり返します。</p>
      <table class="data">
        <tr><th>モーター</th><th>線路</th><th>方向</th><th>はたらき</th></tr>
        <tr><td>キネシン（大部分）</td><td>微小管</td><td>プラス端へ</td><td>軸索に沿って外へ。紡錘体</td></tr>
        <tr><td>ダイニン</td><td>微小管</td><td>マイナス端へ</td><td>細胞体へ戻る。繊毛</td></tr>
        <tr><td>ミオシン</td><td>アクチン</td><td>（多くは）プラス端へ</td><td>収縮。小胞の運搬</td></tr>
      </table>
      <p><b>キネシン-1</b>は交互に足を出して歩きます。2つの頭が交代で動き、後ろの頭が結合している頭を追い越して16 nm前へ振り出し、そのあいだに積荷はATP1個につき${M.KIN.step} nm、ちょうどチューブリン二量体1個分進みます。毎秒約${M.KIN.speed} µmでは、次のようになります。</p>
      <div class="eq">${tex(String.raw`\frac{${M.KIN.speed * 1000}\ \text{nm/s}}{${M.KIN.step}\ \text{nm per step}} = ${M.STEPS_S}\ \text{steps (and ATP) per second}`)}</div>
      <p>モーターが最も重要なのは、長い細胞です。脚の運動ニューロンの軸索は長さ${M.AXON.length / 1000} mにもなり、そのタンパク質のほとんどは細胞体でつくられます。キネシンによる速い軸索輸送は、小胞を1日におよそ${M.AXON.fast} mm運びます。全長を行くには${f(M.FAST_DAYS)}日です。細胞骨格タンパク質の遅い輸送は、1日におよそ${M.AXON.slow} mmで、約${f(M.SLOW_YEARS)}年かかります。</p>
      <p>1個のキネシンは、外れるまでに約百歩進めるので、1個のモーターで小胞を微小管に沿って何マイクロメートルも運べます。ダイニンは、より大きく規則性が低く、しばしば集団ではたらきます。</p>`,
    cam: { target: [ST.kin, 0.6, 0], az: -10, el: 8, dist: 25 }, lit: 'kinesin', look: {}, scene: 'kin',
    fig: "プラス端へ歩くキネシン",
  },
  {
    kicker: '5.5', title: "繊毛", sub: "9 + 2構造の軸糸",
    body: `
      <p class="lede">繊毛と鞭毛は、微小管でできたむちです。その芯である<b>軸糸</b>は、原生生物でも、精子でも、気道でも同じで、中心の1対のまわりに${M.CIL.doublets}本の二連微小管が並ぶ「9 + 2」の配列です。</p>
      <p>各二連微小管には<b>軸糸ダイニン</b>の腕が並び、隣の二連微小管の上をマイナス端へ向かって歩きます。二連微小管が自由なら互いにすべり合うはずですが、ネキシンで結ばれ、基部で固定されているので、すべれず、すべりが曲がりに変わります。交互の側で起こる曲がりが打つ動きをつくります。硬い有効打と、丸まった回復打です。</p>
      <p>気道を覆う細胞には約${M.CILIA_PER_CELL}本の繊毛があり、毎秒約${M.CIL.beat}回、波のように打って、ほこりや細菌をとらえた粘液の層を喉へ押し上げます。</p>
      <p><b>原発性線毛機能不全症</b>（カルタゲナー症候群）では、ダイニンの腕に欠陥があります。患者は慢性の副鼻腔や肺の感染症にかかり、男性は精子が泳げないため多くは不妊になり、約半数は臓器が鏡像の側にあります（内臓逆位）。初期胚の繊毛が、どちらが左かを決めるからです。</p>
      <p>ほとんどすべてのヒト細胞は、1本の<b>一次繊毛</b>（9 + 0、中心の対なし、モーターなし）ももっています。これは打たず、感知します。Hedgehogなどのシグナルの受容体を集め、腎臓の尿細管では流れを感じ取ります。その欠陥は多発性嚢胞腎を起こします。</p>`,
    cam: { target: [ST.cil, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'axoneme', look: {}, scene: 'cil',
    fig: "軸糸と打つ動き",
  },
];

export const PLATES = {
  actin: { text: "アクチンサブユニットの2本の鎖が互いにねじれ合う。プラス（刺）端は右。", facts: () => [['width', "7 nm"], ["1 µmあたり", `≈ ${big(M.ACTIN_PER_UM)}個のサブユニット`]] },
  ifil: { text: "8本のコイルドコイルの四量体がロープ状に巻かれる：極性なし、モーターなし、大きな引っ張り強度。", facts: () => [['width', "10 nm"], ['examples', "ケラチン、ビメンチン、ラミン"]] },
  mt: { text: "中空の芯のまわりにαβ-チューブリンの13本のプロトフィラメント（αは灰色、βは白）。プラス端は右。", facts: () => [['width', "25 nm"], ['protofilaments', `${M.MT.pf}`], ["1 µmあたりの二量体", big(M.MT_PER_UM)]] },
  plusEnd: { text: "遊離のATP-アクチンに対する刺端の成長速度：付加も解離も速く、臨界濃度が低い。", facts: () => [['k_on', `${M.ENDS.plus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.plus.koff} s⁻¹`], ["Cc", `${f(M.CC_PLUS, 2)} µM`]] },
  minusEnd: { text: "尖端：付加が遅く、臨界濃度が高い。", facts: () => [['k_on', `${M.ENDS.minus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.minus.koff} s⁻¹`], ["Cc", `${f(M.CC_MINUS, 2)} µM`]] },
  treadmill: { text: "トレッドミル濃度では、マイナス端から1個が離れるたびに、サブユニット（赤、ATP-アクチン）が1個プラス端に付く：フィラメントは長さを保ったまま動く。", facts: () => [['concentration', `${f(M.C_TREAD, 2)} µM`], ['flux', `${f(M.FLUX, 2)} subunits/s`]] },
  centrosome: { text: "中心体：微小管を開始し、そのマイナス端を保持するγ-チューブリン環状複合体の雲の中にある、1対の中心小体。", facts: () => [['nucleator', "γ-チューブリン環状複合体"]] },
  dynMT: { text: "GTPキャップ（赤）をもって伸びる微小管。キャップを失うと、プロトフィラメントが外へ丸まり、急速に縮む。", facts: s => { const u = M.phase(s.c, M.DYN.run); return [['state', M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : 'gone'], ['length', `${f(M.lengthAt(u), 2)} µm`]]; } },
  lengthRecord: { text: "1回の経過での長さ：成長、カタストロフィー、急速な短縮、レスキュー、成長、そして最後の崩壊。", facts: () => [['growth', `${M.DYN.grow} µm/min`], ['shrinkage', `${M.DYN.shrink} µm/min`]] },
  track: { text: "微小管の線路。線は8 nmのチューブリン二量体の区切りを示す。", facts: () => [["プラス端", 'right']] },
  kinesin: { text: "キネシン-1：コイルドコイルの柄でつながれた2つの頭。ATP1個ごとに、後ろの頭が16 nm、積荷が8 nm動く。", facts: s => [["進んだ歩数", `${M.kinStepAt(s.c) % 8}`], ['speed', `${M.KIN.speed} µm/s`], ["毎秒の歩数", `${M.STEPS_S}`]] },
  cargoVes: { text: "速い軸索輸送のように、プラス端へ運ばれる小胞。", facts: () => [["速い輸送", `${M.AXON.fast} mm/day`], ["長さ1 mの軸索を進むと", `${f(M.FAST_DAYS)} days`]] },
  axoneme: { text: "繊毛膜の内側で、2本の中心微小管のまわりに9組の二連微小管（AとBの微小管）。", facts: () => [['pattern', '9 + 2'], ["一次繊毛", '9 + 0']] },
  dyneinArms: { text: "各二連微小管の外側と内側のダイニンの腕が、隣の二連微小管の上を歩く。結ばれた二連微小管はすべらず曲がる。", facts: () => [['direction', "マイナス端へ"]] },
  beat: { text: "運動性の繊毛：まっすぐな有効打、そのあと丸まった回復打で、粘液を運ぶ。", facts: () => [["毎秒の打つ回数", `≈ ${M.CIL.beat}`], ["気道の細胞あたりの繊毛数", `≈ ${M.CILIA_PER_CELL}`]] },
};
