// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const day = s => M.cycDay(s.c);

export const PAGES = [
  {
    kicker: "第12章", title: "再生", sub: "有性生殖と無性生殖による新しい個体のつくり方",
    body: `
      <p class="lede">いま生きているすべての生物は、それぞれ生殖に成功してきた、途切れることのない祖先の系列の子孫です。この章は、その方法についてです。</p>
      <p>図では、精子（青）が卵（赤）に向かって泳いでいます。受精させるのは1つだけで、そうしてできた細胞は、両親から1組ずつの染色体をもちます。</p>
      <p>この章は、有性生殖がなぜ<b>減数分裂</b>を必要とするのかから始まり、続いてヒトの生殖器系、卵と精子、<b>月経周期</b>を動かすホルモンへ進みます。そのあと受精と体外受精、そして被子植物での同じ物語、つまり受粉、受精、種子、発芽を見ます。HLの2ページが章を締めくくります。妊娠のホルモンと、出産を進める正のフィードバックです。</p>`,
    cam: { target: [ST.open + 0.3, 0.2, 0], az: 8, el: 10, dist: 30 }, lit: 'sperm', look: {}, scene: 'open',
    fig: "卵に向かって泳ぐ精子",
  },
  {
    kicker: "D3.1 · IB 生物", title: "有性生殖と無性生殖", sub: "親は1個体か2個体か",
    body: `
      <p class="lede"><b>無性</b>生殖では、1つの親が体細胞分裂で子をつくるので、子は親ともたがいとも遺伝的に同一です。<b>クローン</b>です。<b>有性</b>生殖では2つの配偶子が融合し、子は両親とも、たがいとも異なります。</p>
      <table class="data">
        <tr><th></th><th>無性</th><th>有性</th></tr>
        <tr><td>親</td><td>1個体</td><td>ふつう2個体</td></tr>
        <tr><td>細胞分裂</td><td>体細胞分裂</td><td>配偶子をつくる減数分裂</td></tr>
        <tr><td>子</td><td>同一</td><td>遺伝的に多様</td></tr>
        <tr><td>速さ</td><td>速い：どの個体も生殖できる</td><td>より遅い：相手が必要で、直接子をつくるのは半分だけ</td></tr>
      </table>
      <p>無性生殖は速く、相手を必要とせず、安定した環境によく適した生物は、その適応をそのまま受け渡します。例：分裂する細菌、出芽する酵母、イチゴのほふく茎、夏のアブラムシ。</p>
      <p>有性生殖は遅く、コストもかかりますが、それがつくる<b>変異</b>のおかげで、環境の変化、たとえば新しい病気が、クローンの集団を全滅させるときにも、生き残る子がいるかもしれません。これが、有性生殖がこれほど一般的な理由についてのふつうの説明です。</p>`,
    cam: { target: [ST.modes + 0.25, 0.4, 0], az: 0, el: 8, dist: 35 }, lit: 'sexual', look: {}, scene: 'modes',
    fig: "クローンと新しい組み合わせ",
  },
  {
    kicker: "D3.1 · IB 生物", title: "有性生殖における減数分裂", sub: "染色体数を半分にする",
    body: `
      <p class="lede">2つの二倍体の細胞がそのまま融合すると、染色体数は世代ごとに倍になってしまいます。<b>減数分裂</b>がそれを防ぎます。数を半分にするので、配偶子は<b>一倍体</b>になり、受精で二倍体の数が戻ります。</p>
      <div class="eq">${tex(String.raw`\underbrace{n}_{\text{egg}} + \underbrace{n}_{\text{sperm}} = \underbrace{2n}_{\text{zygote}}\qquad n = ${M.HUMAN.n}\ \text{in humans}`)}</div>
      <p>図では、${M.MEI.pairs} 対の<b>相同染色体</b>（赤は母親由来、青は父親由来）をもつ細胞が2回分裂します。</p>
      <ul>
        <li><b>減数分裂I</b>：相同染色体が対合して部分を交換し（<b>乗換え</b>）、そのあと対が分離します。各対はほかの対とは独立に並ぶので、どの相同染色体がどの細胞に行くかは無作為です。<b>独立の法則（独立組み合わせ）</b>です。</li>
        <li><b>減数分裂II</b>：各染色体の姉妹染色分体が分離し、4つの一倍体細胞ができます。</li>
      </ul>
      <p>独立組み合わせだけでも、2<sup>n</sup> 種類の配偶子ができます。ヒトでは：</p>
      <div class="eq">${tex(String.raw`2^{${M.HUMAN.n}} = ${big(M.COMBOS).replace(/,/g, '{,}')}`)}</div>
      <p>そして2人の親は、乗換えがさらに増やす前の段階で、約 ${f(M.ZYGOTES / 1e13, 1)} × 10<sup>13</sup> 種類の異なる接合子をつくれます。無作為の受精、つまりどの精子がどの卵に出会うかは、多様性をさらに掛け合わせます。</p>`,
    cam: { target: [ST.meiosis, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "減数分裂：相同染色体2対",
  },
  {
    kicker: "D3.1 · IB 生物", title: "男性の生殖器系", sub: "精子をつくり、送り出す",
    body: `
      <p class="lede">男性の生殖器系は精子を膨大な数つくり、貯え、液を加えて、女性の生殖器系へ送り届けます。</p>
      <table class="data">
        <tr><th>部位</th><th>はたらき</th></tr>
        <tr><td>精巣</td><td>細管の中で減数分裂により精子をつくり、テストステロンを分泌する</td></tr>
        <tr><td>陰嚢</td><td>精巣を体の外に、約 ${f(M.SCROTUM.body - M.SCROTUM.testes, 1)} °C 低い温度で保つ。精子の生産に必要</td></tr>
        <tr><td>精巣上体</td><td>精子が成熟し、貯えられる、巻いた管</td></tr>
        <tr><td>精管</td><td>射精のときに精子を尿道へ運ぶ</td></tr>
        <tr><td>精嚢と前立腺</td><td>液を加える：エネルギー源の果糖、粘液、腟の酸を中和するアルカリ。精子と液を合わせたものが<b>精液</b></td></tr>
        <tr><td>尿道と陰茎</td><td>精液を（それ以外のときは尿を）体外に運び出す</td></tr>
      </table>
      <p>図では、精子は精巣を出て、精巣上体と精管を通り、精管が尿道につながるところで液を集め、陰茎から出ていきます。</p>
      <p>精巣から出る<b>テストステロン</b>は、出生前に男性の生殖器系の発達を始め、思春期の変化を起こし、精子の生産を続けさせます。</p>`,
    cam: { target: [ST.male + 0.1, -0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'testis', look: {}, scene: 'male',
    fig: "男性の生殖器系",
  },
  {
    kicker: "D3.1 · IB 生物", title: "女性の生殖器系", sub: "卵と、胚が育つ場所",
    body: `
      <p class="lede">女性の生殖器系は卵を放出し、精子を受け入れ、卵が受精すれば、9か月間、胚を守り、育てます。</p>
      <table class="data">
        <tr><th>部位</th><th>はたらき</th></tr>
        <tr><td>卵巣</td><td>そこで卵胞が成熟する。周期ごとに1つが卵を放出する。エストラジオールとプロゲステロンを分泌する</td></tr>
        <tr><td>輸卵管</td><td>卵を受け止め、線毛と筋肉で子宮へ送る。受精はここで起こる</td></tr>
        <tr><td>子宮</td><td>厚い筋肉の壁が内膜、つまり<b>子宮内膜</b>を取り囲み、そこに胚が着床する</td></tr>
        <tr><td>子宮頸部</td><td>子宮の首の部分。出産まで胎児を内にとどめる</td></tr>
        <tr><td>腟</td><td>陰茎と精子を受け入れる。産道</td></tr>
      </table>
      <p>図では、右の卵巣の卵胞がふくらんで破れ（<b>排卵</b>）、卵が輸卵管に運び込まれ、卵胞の残りが<b>黄体</b>になります。</p>
      <p>女の子は、生涯にわたってもつことになるすべての卵、約百万個を、減数分裂の途中の細胞として生まれながらにもっています。約 ${M.OVULATIONS.from} 歳から ${M.OVULATIONS.to} 歳まで、約 ${M.CYCLE_DAYS} 日に1回の排卵で、放出される卵は最大でも次のとおりです。</p>
      <div class="eq">${tex(String.raw`\frac{(${M.OVULATIONS.to} - ${M.OVULATIONS.from}) \times 365.25}{${M.CYCLE_DAYS}} \approx ${M.LIFETIME_EGGS}\ \text{eggs}`)}</div>`,
    cam: { target: [ST.female, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'ovary', look: {}, scene: 'female',
    fig: "女性の生殖器系",
  },
  {
    kicker: "D3.1 · IB 生物", title: "卵と精子", sub: "大きく異なる2つの配偶子",
    body: `
      <p class="lede">どちらの配偶子も一倍体ですが、役割は正反対につくられています。卵は養分をもち、とどまります。精子はほとんど何ももたず、泳ぎます。</p>
      <table class="data">
        <tr><th></th><th>卵</th><th>精子</th></tr>
        <tr><td>大きさ</td><td>直径約 ${M.EGG.d} µm</td><td>長さ約 ${M.SPERM.length} µm、頭部 ${M.SPERM.head[0]} µm</td></tr>
        <tr><td>数</td><td>ふつう周期ごとに1個</td><td>1回の射精あたり数千万個</td></tr>
        <tr><td>動き</td><td>輸卵管に運ばれる</td><td>べん毛で泳ぐ</td></tr>
        <tr><td>特別な構造</td><td>養分をたくわえた細胞質、表層粒、透明帯、濾胞細胞</td><td>酵素をもつ先体、ミトコンドリアのある中片、わずかな細胞質</td></tr>
      </table>
      <p>卵を球、精子の頭部を ${M.SPERM.head[0]} × ${M.SPERM.head[1]} × ${M.SPERM.head[1]} µm の楕円体として扱います。</p>
      <div class="eq">${tex(String.raw`\frac{V_{\text{egg}}}{V_{\text{head}}} = \frac{\tfrac43\pi(${M.EGG.d / 2})^3}{\tfrac43\pi(${M.SPERM.head[0] / 2})(${M.SPERM.head[1] / 2})^2} \approx ${big(M.VOL_RATIO).replace(/,/g, '{,}')}`)}</div>
      <p>したがって、接合子の細胞質と細胞小器官のほとんどすべては、ミトコンドリアを含めて、卵に由来します。精子が提供するのは、その核と、最初の分裂を組織する中心小体です。</p>`,
    cam: { target: [ST.gametes, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'acrosome', look: {}, scene: 'gametes',
    fig: "卵と、同じ縮尺で拡大した精子",
  },
  {
    kicker: "D3.1 · IB 生物", title: "月経周期", sub: "4つのホルモン、1つの周期",
    body: `
      <p class="lede">約 ${M.CYCLE_DAYS} 日ごとに、卵巣は卵を成熟させて放出し、子宮は胚を受け入れるために内膜を整えます。4つのホルモンが両者を調整します。</p>
      <table class="data">
        <tr><th>ホルモン</th><th>分泌源</th><th>作用</th></tr>
        ${M.HORMONES.map(([h, from, eff]) => `<tr><td>${h}</td><td>${from}</td><td>${eff}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>月経</b>（0–5 日目）：子宮内膜がはがれ落ちます。FSHが上昇しています。</li>
        <li><b>卵胞期</b>：FSHが卵胞を成長させ、卵胞がエストラジオールを分泌して、子宮内膜をつくり直します。</li>
        <li><b>排卵</b>（約 ${M.OVULATION_DAY} 日目）：高いエストラジオールがLH（とFSH）の急上昇を引き起こし、卵胞が卵を放出します。</li>
        <li><b>黄体期</b>：黄体がプロゲステロンを分泌し、子宮内膜を厚く保ちます。胚が着床しなければ、黄体は崩壊し、プロゲステロンが下がり、ふたたび月経が始まります。</li>
      </ul>
      <p>図の曲線は相対的なレベルで、説明のために描いたものです。実際のレベルは人により、周期ごとに異なります。</p>`,
    cam: { target: [ST.cycle, -0.4, 0], az: 0, el: 3, dist: 35 }, lit: 'lhc', look: {}, scene: 'cycle',
    fig: "1周期にわたるホルモンと子宮内膜",
  },
  {
    kicker: "D3.1 · IB 生物", title: "月経周期におけるフィードバック", sub: "負、次に正、そしてまた負",
    body: `
      <p class="lede">周期が自動的に回るのは、卵巣のホルモンが、卵巣を制御する下垂体にフィードバックするからです。</p>
      <p>視床下部がGnRHを分泌し、それが脳下垂体前葉にFSHとLHを放出させます。これらは血液で卵巣に届きます。</p>
      <table class="data">
        <tr><th>日数</th><th>ホルモン</th><th>フィードバック</th><th>結果</th></tr>
        <tr><td>0–11</td><td>エストラジオール（低）</td><td>負</td><td>FSHが抑えられるので、ふつう卵胞は1つだけ成熟する</td></tr>
        <tr><td>11–14</td><td>エストラジオール（高）</td><td>正</td><td>LHの急上昇、そして排卵</td></tr>
        <tr><td>14–28</td><td>プロゲステロン</td><td>負</td><td>FSHとLHは低いまま：内膜が胚を待つ間、新しい卵胞はできない</td></tr>
      </table>
      <p><b>負のフィードバック</b>はレベルを一定に保ちます。上昇が、それを引き下げる応答を引き起こします。<b>正のフィードバック</b>は変化を増幅するので、LHの急上昇のような突然の出来事を生み、ほかの何かによって終わらせなければなりません。ここでは排卵そのものです。</p>
      <p>黄体が死ぬと、プロゲステロンが下がり、抑制が解け、FSHが上昇して、次の周期が始まります。</p>`,
    cam: { target: [ST.feedback + 0.4, 0.0, 0], az: 0, el: 6, dist: 31 }, lit: 'feedbackarrow', look: {}, scene: 'feedback',
    fig: "周期を通じたホルモンのフィードバック",
  },
  {
    kicker: "D3.1 · IB 生物", title: "受精", sub: "1個の精子、1個の卵",
    body: `
      <p class="lede">受精は、精子と卵の融合です。ヒトでは輸卵管で、ふつう排卵から1日以内に起こります。</p>
      <table class="data">
        <tr><th>段階</th><th></th></tr>
        ${M.FERT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>精子は卵のまわりに集まります。1つが透明帯に結合すると、その<b>先体</b>が酵素を放出し、通り道を消化します。そのあと精子の膜が卵の膜と融合し、その核が入ります。</p>
      <p><b>多精受精</b>、つまり2つ目の精子の侵入は、3組の染色体をもつ接合子をつくり、正常には発生できません。<b>表層反応</b>がこれを防ぎます。表層粒がエキソサイトーシスで内容物を放出し、その酵素が透明帯を変化させて、ほかの精子が結合も通過もできなくなります。</p>
      <p>その後、卵は減数分裂IIを完了します。ヒトでは2つの核は直接融合せず、膜が壊れて、両方の染色体の組が最初の体細胞分裂の紡錘体に加わり、二倍体の接合子になります。</p>`,
    cam: { target: [ST.fert + 0.2, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'fzona', look: {}, scene: 'fert',
    fig: "受精と表層反応",
  },
  {
    kicker: "D3.1 · IB 生物", title: "体外受精", sub: "体外での受精",
    body: `
      <p class="lede"><b>体外受精（IVF）</b>は、卵と精子を皿の中（「in vitro」、ガラスの中）で出会わせ、胚を子宮に戻すことで、不妊症を治療します。</p>
      <ol>
        <li><b>ダウンレギュレーション</b>：薬で女性自身の周期を止め、タイミングを制御できるようにします。</li>
        <li><b>過排卵</b>：FSHの注射で多くの卵胞を同時に成熟させ、hCG（LHのようにはたらく）の注射で成熟を仕上げます。</li>
        <li>細い針で卵胞から卵を採取します。</li>
        <li>卵を精子と混ぜるか、精子を各卵に注入します（ICSI）。</li>
        <li>胚を数日間培養し、1つ、ときには2つを、内膜を支えるプロゲステロンとともに子宮に戻します。</li>
      </ol>
      <p>すべての卵がうまくいくわけではありません。ある例示的な周期では：</p>
      <table class="data">
        <tr><th>段階</th><th>数</th></tr>
        ${M.IVF_STAGES.map(([s, n]) => `<tr><td>${s}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>つまり、成熟した ${M.IVF.mature} 個の卵のうち ${M.IVF.fertilized} 個、${Math.round(M.IVF.fertilized / M.IVF.mature * 100)}% が受精し、そのうち半分が5日目に達しました。余った胚は、のちの試みのために凍結できます。</p>`,
    cam: { target: [ST.ivf - 0.2, -0.5, 0], az: 0, el: 16, dist: 33 }, lit: 'ivfbars', look: {}, scene: 'ivf',
    fig: "1回の体外受精周期で卵から胚へ",
  },
  {
    kicker: "D3.1 · IB 生物", title: "花と受粉", sub: "被子植物の有性生殖",
    body: `
      <p class="lede">花は植物の生殖器官です。ほとんどは両方の部分をもちます。<b>雄しべ</b>（雄）は、花糸の先に葯がついたもので、<b>心皮</b>（雌）は、柱頭、花柱、胚珠を含む子房からなります。</p>
      <p><b>受粉</b>は、葯から柱頭への花粉の移動で、ふつう昆虫や風によって行われます。昆虫が受粉する花は、鮮やかな花弁、香り、蜜をもちます。風が受粉する花は小さく地味で、羽毛状の柱頭と、大量につくられる軽い花粉をもちます。</p>
      <p>図では、別の植物からの花粉粒（青）が柱頭（赤）に着き、花柱の中を<b>花粉管</b>を伸ばしていきます。花粉管は雄性配偶子の核を胚珠へ運び、そこで雌性配偶子を受精させます。その後、胚珠は種子に、子房は果実になります。</p>
      <p><b>自家受粉</b>（同じ植物の柱頭への花粉）は確実ですが、変異の少ない近親交配の子になります。<b>他家受粉</b>（別の植物からの花粉）は遺伝子を混ぜます。多くの植物は自家受粉を防ぎます。葯と柱頭の成熟する時期が違う、雄花と雌花が別の株にある、あるいは<b>自家不和合性</b>の遺伝子が、同じ植物の柱頭で花粉管が伸びるのを止める、などです。</p>`,
    cam: { target: [ST.flower - 0.3, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'stigma', look: {}, scene: 'flower',
    fig: "受粉と花粉管",
  },
  {
    kicker: "D3.1 · IB 生物", title: "種子：散布と発芽", sub: "胚珠から芽生えへ",
    body: `
      <p class="lede">種子は、栄養をたくわえた胚の植物体が、丈夫な殻、<b>種皮</b>の中に入ったものです。生長に適した条件になるまで、休眠したまま待てます。</p>
      <p><b>散布</b>は、種子を親から遠くへ広げるので、芽生えは親とも互いとも競争せず、種が新しい場所に到達できます。果実はそのために適応しています。風のための翼や落下傘（図のように）、毛皮にひっかかる鉤、動物が食べて種子が糞とともに出される多肉質の果実、はじけ開くさや。</p>
      <p><b>発芽</b>には水、酸素、適した温度が必要です（光、あるいは先に寒さにあうことが必要な種子もあります）。まず水が吸収されます。それが胚を活性化し、胚はホルモンのジベレリンをつくり、これがアミラーゼの合成を引き起こします。アミラーゼは子葉のデンプンをマルトースに消化し、それが好気呼吸と成長に使われます。最初に<b>幼根</b>が下向きに成長し、次に<b>幼芽</b>が光に向かって上に伸び、最初の葉が開きます。</p>
      <p>計算例：クラスの試験では、${M.GERM.sown} 個の種子のうち ${M.GERM.germinated} 個が発芽しました。</p>
      <div class="eq">${tex(String.raw`\frac{${M.GERM.germinated}}{${M.GERM.sown}} \times 100 = ${f(M.GERM_PCT, 1)}\%`)}</div>`,
    cam: { target: [ST.seed + 0.3, 0.3, 0], az: 0, el: 6, dist: 33 }, lit: 'radicle', look: {}, scene: 'seed',
    fig: "発芽する種子と翼のある果実",
  },
  {
    kicker: "D3.1 · IB 生物 HL", title: "妊娠中のホルモン", sub: "hCG、そして胎盤",
    body: `
      <p class="lede">胚が着床したら、黄体は死んではいけません。死ぬとプロゲステロンが下がり、子宮内膜が胚とともにはがれ落ちてしまいます。</p>
      <p>胚はこれを防ぎます。受精の約1週間後から、その外側の細胞が<b>hCG</b>（ヒト絨毛性ゴナドトロピン）を分泌します。hCGはLHのようにはたらき、黄体にプロゲステロンとエストロゲンを出し続けさせます。hCGは尿に出てきて、妊娠検査が検出するのはこれです。</p>
      <p>hCGは（最終月経から数えて）${M.PREG.hcgPeak} 週ごろにピークに達し、その後下がります。${M.PREG.shift[0]}–${M.PREG.shift[1]} 週までには<b>胎盤</b>がプロゲステロンとエストロゲンの産生を引き継ぎ、黄体はもう必要ありません。</p>
      <ul>
        <li><b>プロゲステロン</b>は子宮内膜をそのまま保ち、子宮の筋肉の収縮を止め、エストロゲンとともにFSHとLHを抑えるので、それ以上卵は放出されません。</li>
        <li><b>エストロゲン</b>は子宮の筋肉と乳房の乳腺の成長を促し、終わりごろには子宮をオキシトシンに対してより敏感にします。</li>
      </ul>
      <p>図のレベルは相対的で、説明のためのものです。</p>`,
    cam: { target: [ST.preg, -0.2, 0], az: 0, el: 3, dist: 32 }, lit: 'hcgc', look: {}, scene: 'preg',
    fig: "40週間のホルモン濃度",
  },
  {
    kicker: "D3.1 · IB 生物 HL", title: "出産と正のフィードバック", sub: "オキシトシン",
    body: `
      <p class="lede">出産は<b>正のフィードバック</b>によって進みます。子宮の収縮ごとに、より強い収縮が引き起こされ、赤ちゃんが生まれるまで続きます。</p>
      <ol>
        <li>出産が近づくと、プロゲステロンによる子宮の抑制が弱まり、エストロゲンが子宮をオキシトシンに敏感にしています。</li>
        <li>胎児の頭が子宮頸部を押し、引き伸ばします。そこにある伸展受容器が神経インパルスを視床下部に送ります。</li>
        <li><b>脳下垂体後葉</b>が<b>オキシトシン</b>を血液中に放出します。</li>
        <li>オキシトシンは子宮壁の平滑筋を収縮させ、頭を子宮頸部にさらに強く押しつけます。</li>
        <li>伸展が増えるとオキシトシンも増え、収縮はより強く、より頻繁になります。</li>
      </ol>
      <p>図では、各ラウンドで収縮が ${M.BIRTH.gain} 倍強くなる（例示的な数値）ので、k ラウンド後には最初の ${M.BIRTH.gain}<sup>k</sup> 倍になります。</p>
      <div class="eq">${tex(String.raw`${M.BIRTH.gain}^{${M.BIRTH.rounds - 1}} = ${f(M.strength(M.BIRTH.rounds - 1), 2)}`)}</div>
      <p>正のフィードバックは何も一定に保てません。何かが止めるまで進み続けます。ここではそれが出産そのものです。赤ちゃんが出ると子宮頸部はもう引き伸ばされず、インパルスが止まり、オキシトシンが減ります。</p>`,
    cam: { target: [ST.birth + 0.6, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'oxyt', look: {}, scene: 'birth',
    fig: "オキシトシンのフィードバックループ",
  },
];

const cyc = s => [['day', f(day(s), 0)], ['phase', M.phaseOf(day(s))]];
export const PLATES = {
  egg: { text: "卵：養分をたくわえた大きな一倍体の細胞で、透明帯の内側にある。", facts: () => [['diameter', `約${M.EGG.d} µm`]] },
  sperm: { text: "精子：べん毛を振って泳ぐ小さな一倍体の細胞。多くが卵に達し、1つが受精させる。", facts: () => [['length', `約${M.SPERM.length} µm`]] },
  asexual: { text: "無性生殖：1つの親が体細胞分裂で分裂する。子は親とまったく同じ染色体をもつ：クローン。", facts: s => [['now', M.modeStep(s.c)]] },
  sexual: { text: "有性生殖：2つの親が、それぞれ配偶子を通じて1組ずつ染色体を与える。", facts: s => [['now', M.modeStep(s.c)]] },
  gametes: { text: "配偶子：減数分裂でつくられる一倍体の細胞。染色体を1組ずつもつ。", facts: () => [] },
  offspring: { text: "子：各親から1組ずつなので、どちらとも似ていない。", facts: () => [] },
  meicell: { text: "分裂する細胞：二倍体の細胞1個、減数分裂Iのあと2個、減数分裂IIのあと4つの一倍体細胞。", facts: s => [['now', M.meiStep(s.c)]] },
  homologs: { text: "染色体：長いものと短いものの2対の相同染色体で、各対の一方ずつが各親由来。それぞれ2本の姉妹染色分体からなる。", facts: s => [['now', M.meiStep(s.c)], ["配偶子の種類（n = 2）", `${M.combos(M.MEI.pairs)}`]] },
  bladder: { text: "膀胱は尿をためる。そこから出る尿道は生殖器系と共有される。", facts: () => [] },
  scrotum: { text: "陰嚢は精巣を体腔の外に、体よりやや低い温度で保つ。", facts: () => [['testes', `約${M.SCROTUM.testes} °C`], ['body', `${M.SCROTUM.body} °C`]] },
  testis: { text: "精巣：精子は細管の中で減数分裂によってつくられ、細管の間の細胞がテストステロンを分泌する。", facts: () => [] },
  epididymis: { text: "精巣上体：長く巻いた管で、精子が成熟し、泳ぐ能力を得て、貯えられる。", facts: () => [] },
  spermduct: { text: "精管（輸精管）：射精のときに精子を尿道へ送る筋肉の管。", facts: () => [] },
  vesicle: { text: "精嚢：果糖に富む液を分泌し、精子はそれを呼吸に使う。", facts: () => [] },
  prostate: { text: "前立腺：腟の酸を中和するのを助けるアルカリ性の液を加える。", facts: () => [] },
  urethra: { text: "尿道は陰茎の中を通り、精液を体外へ運ぶ。", facts: () => [] },
  msperm: { text: "経路上の精子：精巣、精巣上体、精管、尿道。", facts: () => [] },
  uterus: { text: "子宮：内膜である子宮内膜を囲む、平滑筋の厚い壁。", facts: () => [] },
  endometrium: { text: "子宮内膜：血管に富む内膜。周期ごとに厚くなり、胚が着床しなければ月経ではがれ落ちる。", facts: () => [['thickness', `約 ${M.ENDO.low}–${M.ENDO.high} mm（例示）`]] },
  cervix: { text: "子宮頸部：子宮の首にある筋肉の輪。", facts: () => [] },
  vagina: { text: "腟：子宮頸部から外に通じる筋肉の管。", facts: () => [] },
  oviduct: { text: "輸卵管：その卵管采が卵を捕らえ、線毛と筋肉が子宮へ向かって運ぶ。受精はここで起こる。", facts: () => [] },
  ovary: { text: "卵巣：卵胞が成熟して卵を放出し、卵胞はその後黄体になる。", facts: () => [["一生のうちに放出される卵の数", `最大でも約 ${M.LIFETIME_EGGS}`]] },
  fegg: { text: "排卵で放出され、輸卵管を下っていく卵。", facts: () => [] },
  egg2: { text: "卵：その細胞質には、養分と、胚が最初に使う細胞小器官の大部分がある。", facts: () => [['diameter', `約${M.EGG.d} µm`], ["精子の頭部に対する体積", `約 ${big(M.VOL_RATIO)} 倍`]] },
  eggnuc: { text: "卵の一倍体の核：23本の染色体で、そのうち1本はX。", facts: () => [] },
  cortical: { text: "表層粒：細胞膜のすぐ下の小胞。受精のときに酵素を放出し、透明帯を硬くする。", facts: () => [] },
  zona: { text: "透明帯：精子が結合し、消化して通り抜けなければならない糖タンパク質の層。", facts: () => [] },
  corona: { text: "放線冠：排卵後も卵のまわりに残る濾胞細胞。", facts: () => [] },
  scalesperm: { text: "卵と同じ縮尺で描いた精子。", facts: () => [['length', `約${M.SPERM.length} µm`]] },
  spermhead: { text: "精子の頭部：細胞質がごくわずかな一倍体の核。23本の染色体で、XまたはY。", facts: () => [['head', `約 ${M.SPERM.head[0]} × ${M.SPERM.head[1]} µm`]] },
  acrosome: { text: "先体：核の上にある、加水分解酵素の大きな小胞。透明帯を消化するために放出される。", facts: () => [] },
  midpiece: { text: "中片：好気呼吸でべん毛のためにATPをつくるミトコンドリアのらせん。", facts: () => [] },
  flagellum: { text: "尾部（べん毛）：互いにすべり合う微小管で、尾部が振動し、精子が泳ぐ。", facts: () => [] },
  fshc: { text: "FSH：卵胞を成長させる。低いエストラジオールが抑える。周期の終わりにプロゲステロンが下がると、再び上昇する。", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))]] },
  lhc: { text: "LH：周期の大半は低い。高いエストラジオールによる急上昇が排卵と黄体の形成を引き起こす。", facts: s => [...cyc(s), ['LH', f(M.lh(day(s)))]] },
  e2c: { text: "エストラジオール：成長する卵胞が分泌する。子宮内膜をつくり直し、ピークでLHの急上昇を引き起こす。", facts: s => [...cyc(s), ['estradiol', f(M.estradiol(day(s)))]] },
  progc: { text: "プロゲステロン：黄体が分泌する。子宮内膜を厚く保ち、FSHとLHを抑える。", facts: s => [...cyc(s), ['progesterone', f(M.progesterone(day(s)))]] },
  endo: { text: "子宮内膜：月経ではがれ落ち、エストラジオールのもとで再構築され、プロゲステロンで厚く保たれる。", facts: s => [...cyc(s), ['thickness', `${f(M.endometrium(day(s)), 1)} mm`]] },
  today: { text: "示された周期の日。月経の初日から数える。", facts: cyc },
  hypothalamus: { text: "視床下部：GnRHを分泌し、それが下垂体にFSHとLHを放出させる。", facts: () => [] },
  pituitary: { text: "脳下垂体前葉：FSHとLHを分泌する。その量は卵巣からのフィードバックで決まる。", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  ovary2: { text: "卵巣：周期の前半は卵胞、後半は黄体。", facts: cyc },
  uterus2: { text: "子宮：その内膜はエストラジオールとプロゲステロンに従う。", facts: s => [['endometrium', `${f(M.endometrium(day(s)), 1)} mm`]] },
  fsharrows: { text: "視床下部からGnRH、下垂体から卵巣へFSHとLH。矢印の強さはレベルに対応する。", facts: s => [['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  feedbackarrow: { text: "フィードバック：卵巣のホルモンが下垂体に作用を戻す。周期の大半は負、排卵の直前は正。", facts: s => { const [h, k] = M.feedbackOf(day(s)); return [...cyc(s), ['hormone', h], ['feedback', k]]; } },
  fegg2: { text: "卵：二次卵母細胞で、精子が入るまで減数分裂IIで止まっている。", facts: s => [['now', M.fertStep(s.c)]] },
  fzona: { text: "透明帯：先体の酵素に消化されて1つの精子を通し、その後、表層反応で硬くなる。", facts: s => [['now', M.fertStep(s.c)]] },
  fsperm: { text: "卵のところの精子。最初に融合したものが入り、ほかは締め出される。", facts: s => [['now', M.fertStep(s.c)]] },
  acro: { text: "先体反応：先体が酵素を透明帯に放出する。", facts: () => [] },
  cgran: { text: "表層反応：表層粒がエキソサイトーシスで酵素を放出して透明帯を変化させ、多精受精を防ぐ。", facts: () => [] },
  pronuclei: { text: "それぞれの配偶子に由来する2組の一倍体染色体が合わさる：接合子は二倍体。", facts: () => [['chromosomes', `${M.HUMAN.n} + ${M.HUMAN.n} = ${2 * M.HUMAN.n}`]] },
  dish2: { text: "培養皿：卵と精子を体外で出会わせる。", facts: () => [] },
  ivfeggs: { text: "卵、そして胚。各段階で一部が脱落する。", facts: s => { const [n, k] = M.IVF_STAGES[M.ivfStage(s.c)]; return [['stage', n], ['number', `${k}`]]; } },
  ivfbars: { text: "ある例示的な体外受精の周期で、各段階に達する数。", facts: s => M.IVF_STAGES.map(([n, k]) => [n, `${k}`]) },
  petals: { text: "花弁：昆虫が受粉する花では、昆虫を引き寄せるために大きく色がついている。", facts: () => [] },
  sepals: { text: "がく片：つぼみのとき花を守っていた。", facts: () => [] },
  fovary: { text: "子房：胚珠を含む。受精のあと果実に発達する。", facts: () => [] },
  ovules: { text: "胚珠：それぞれが雌性配偶子を含む。受精した胚珠は種子になる。", facts: s => [['now', M.flowerStep(s.c)]] },
  style: { text: "花柱：柱頭を支える。花粉管がその中を伸びる。", facts: () => [] },
  stigma: { text: "柱頭：花粉が着いて発芽する粘着性の表面。", facts: s => [['now', M.flowerStep(s.c)]] },
  stamen: { text: "雄しべ：それぞれ花糸の先に、花粉をつくる葯がある。", facts: () => [] },
  other: { text: "別の植物の雄しべ：その花粉が他家受粉をもたらす。", facts: () => [] },
  pollen: { text: "花粉粒：雄性配偶子の核を含む。", facts: s => [['now', M.flowerStep(s.c)]] },
  ptube: { text: "花粉管：粒から花柱を伸びて胚珠に入り、雄性配偶子を運ぶ。", facts: s => [['now', M.flowerStep(s.c)]] },
  soil: { text: "土壌：発芽に必要な水と空気（酸素）を供給する。", facts: () => [] },
  testa: { text: "種皮：種子の殻。胚を守り、種子が水を吸うと裂ける。", facts: s => [['now', M.seedStep(s.c)]] },
  cotyledons: { text: "子葉：デンプンを貯える種子の葉。光合成ができるようになるまで、アミラーゼで消化されて芽生えを養う。", facts: s => [['now', M.seedStep(s.c)]] },
  radicle: { text: "幼根：胚の根。最初に出て下へ伸び、芽生えを固定し、水を吸収する。", facts: s => [['now', M.seedStep(s.c)]] },
  plumule: { text: "幼芽：胚の茎・葉。光に向かって上へ伸び、そこで最初の葉が開く。", facts: s => [['now', M.seedStep(s.c)]] },
  water: { text: "最初に水が吸収される：細胞に水を戻し、胚の酵素を活性化する。", facts: () => [] },
  winged: { text: "翼のある果実が風に回されて親から遠ざかる：風による散布。", facts: () => [] },
  shift: { text: "胎盤が、プロゲステロンとエストロゲンの供給源として黄体から引き継ぐ。", facts: () => [['weeks', `${M.PREG.shift[0]}–${M.PREG.shift[1]}`]] },
  hcgc: { text: "hCG：胚、のちに胎盤が分泌する。妊娠初期に黄体を生かし続ける。妊娠検査はこれを検出する。", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["hCG（相対値）", f(M.hcg(w))]]; } },
  progpc: { text: "プロゲステロン：妊娠中ずっと高い。子宮内膜を維持し、子宮の収縮を止める。", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["プロゲステロン（相対値）", f(M.progP(w))]]; } },
  estpc: { text: "エストロゲン：妊娠を通じて上昇する。子宮の筋肉と乳房を成長させ、子宮をオキシトシンに備えさせる。", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["エストロゲン（相対値）", f(M.estrogenP(w))]]; } },
  brain: { text: "視床下部：子宮頸部から神経インパルスを受け取り、脳下垂体後葉に信号を送る。", facts: () => [] },
  pituitary2: { text: "脳下垂体後葉：視床下部でつくられたオキシトシンを血液中に放出する。", facts: () => [] },
  uterus3: { text: "子宮壁：オキシトシンに応答して収縮する平滑筋。", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ['strength', f(M.strength(M.birthRound(s.c)))]] },
  fetus: { text: "頭を下にした胎児。収縮のたびにその頭が子宮頸部を押す。", facts: () => [] },
  cervix2: { text: "子宮頸部：ここの伸展受容器が頭の圧力を検出する。", facts: () => [] },
  nerve: { text: "伸展受容器から視床下部への神経インパルス：伸展が増えるほど、インパルスが増える。", facts: () => [] },
  oxyt: { text: "オキシトシン：血液で子宮に運ばれ、筋肉を収縮させる。収縮が強いほど放出が増える：正のフィードバック。", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ["収縮の強さ", f(M.strength(M.birthRound(s.c)))]] },
  strength: { text: `ラウンドごとの収縮の強さ、毎回 ×${M.BIRTH.gain}（例示）。`, facts: () => Array.from({ length: M.BIRTH.rounds }, (_, k) => [`round ${k + 1}`, f(M.strength(k))]) },
};
export const PRACTICE = {};   // the paid questions are in problems/reproduction.mjs
