// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => x < 0.01 ? x.toFixed(4) : x.toFixed(3);
const O = M.ONE, F = M.FILL, PD = M.PD, W = M.WRONG, TT = M.TT, A = TT.A, B = TT.B;
const xb = String.raw`\bar{x}`;
const row = (vals, n = 1) => vals.map(v => `<td>${f(v, n)}</td>`).join('');
const FILL_ROWS = [M.FILLD.slice(0, 8), M.FILLD.slice(8)];
const nOut = M.COND_OUT.length;

export const PAGES = [
  {
    kicker: "第7章", title: "平均の推測", sub: "μ に関する t 手法",
    body: `
      <p class="lede">標本平均は母平均のよい推定値ですが、あくまで推定値です。平均の推測は、標本だけを使って、その推定がどれほどよいかを示します。</p>
      <p>この図はシミュレーションなので、今回は真の値がわかっています。母平均 <i>μ</i> = ${M.CAP.mu}、標準偏差 ${M.CAP.sigma} の母集団です。大きさ ${M.CAP.n} の無作為標本を何度も取り、各標本だけから区間 <i>x̄</i> ± <i>t</i>*·<i>s</i>/√<i>n</i> をつくります。</p>
      <p>区間は標本ごとに動きます。${M.CAP.reps} 個のうち ${M.CAP_HITS} 個が <i>μ</i> を含み、外れたものは赤で示されます。長い目で見ると ${M.CAP.C * 100}% が含み、これが「95% 信頼」の意味です。</p>
      <p>この章の内容：なぜ <i>z</i> ではなく <i>t</i> なのか（7.1）、1つの平均に対する信頼区間と有意性検定（7.2～7.5、対応のあるデータを含む）、2つの平均の差に対する同様の手法（7.6～7.9）、そして手法の選び方（7.10）。</p>`,
    cam: { target: [ST.cap + 0.3, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'intervals', look: {}, scene: 'cap',
    fig: "20個の標本、20個の区間",
  },
  {
    kicker: '7.1', title: "t 分布", sub: "誤差を心配すべき？",
    body: `
      <p class="lede"><i>x̄</i> を標準化するには <i>σ</i> が必要ですが、実際にはほとんどの場合わかりません。そこで標本の <i>s</i> を代わりに使うと、<i>z</i> よりもばらつきの大きい統計量になります。これが <b><i>t</i> 分布</b>に従います。</p>
      <p>無作為標本では、<i>x̄</i> の平均は <i>μ</i>、標準偏差は <i>σ</i>/√<i>n</i> です。<i>σ</i> の代わりに <i>s</i> を使うと、<i>x̄</i> の<b>標準誤差</b>は <i>s</i>/√<i>n</i> となり、次のようになります。</p>
      <div class="eq">${tex(String.raw`t = \frac{${xb} - \mu}{s/\sqrt{n}}, \qquad df = n - 1`)}</div>
      <p><i>s</i> も標本ごとに変わり、小さい標本では小さくなりすぎることがよくあります。そのため、<i>t</i> は <i>z</i> よりも 0 から大きく離れやすくなります。<i>t</i> 分布は 0 を中心とする左右対称の釣り鐘型で、標準正規分布より<b>裾が厚く</b>なっています。形は<b>自由度</b>で決まります。<i>df</i> が大きくなると、<i>s</i> が <i>σ</i> をより正確に表すようになり、曲線は正規分布に近づきます。</p>
      <table class="data">
        <tr><th><i>df</i></th>${M.TTABLE.map(([d]) => `<td>${d}</td>`).join('')}<td>∞ (<i>z</i>)</td></tr>
        <tr><th>95% の <i>t</i>*</th>${M.TTABLE.map(([, t]) => `<td>${t.toFixed(3)}</td>`).join('')}<td>${M.Z95.toFixed(3)}</td></tr>
      </table>
      <p>図では、<i>df</i> = 4 のとき P(|<i>t</i>| > ${M.TD.beyond}) = ${M.tailBeyond(M.TD.beyond, 4).toFixed(3)} で、<i>z</i> の場合は ${M.normBeyond(M.TD.beyond).toFixed(3)} です。小さい標本で <i>z</i>* = ${M.Z95.toFixed(2)} を使うと、区間が狭くなりすぎます。つまり、<i>μ</i> を含む頻度が主張より低くなります。<i>t</i>* はそれを補正します。</p>
      <p><b>誤りは常に起こりえます。</b>区間が <i>μ</i> を外すことがあります。検定が正しい帰無仮説を棄却する（第1種の誤り）ことも、誤った帰無仮説を棄却しない（第2種の誤り）こともあります。方法からわかるのは、誤りがどれくらいの頻度で起こるかであり、今回起こったかどうかではありません。</p>
    `,
    cam: { target: [ST.tdist, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'tails', look: {}, scene: 'tdist',
    fig: "正規分布より裾が重い",
  },
  {
    kicker: '7.2', title: "μ の信頼区間", sub: "統計量 ± (臨界値)(標準誤差)",
    body: `
      <p class="lede"><b>1標本 <i>t</i> 区間</b>は、1つの無作為標本から母平均 <i>μ</i> を推定します。</p>
      <p>コーヒーマシンは ${F.mu0} mL を注ぐように設定されています。無作為に選んだ ${F.n} 杯の量 (mL) は次のとおりです。</p>
      <table class="data">${FILL_ROWS.map(r => `<tr>${row(r)}</tr>`).join('')}</table>
      <p><i>x̄</i> = ${f(O.xbar)} mL、<i>s</i> = ${f(O.s)} mL です。<i>df</i> = ${O.df} のとき、信頼度 95% の <i>t</i>* は ${O.ts.toFixed(3)} です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${xb} \pm t^*\frac{s}{\sqrt{n}} &= ${f(O.xbar)} \pm ${O.ts.toFixed(3)}\cdot\frac{${f(O.s)}}{\sqrt{${F.n}}} \\ &= ${f(O.xbar)} \pm ${f(O.me)} \\ &= (${f(O.lo)},\ ${f(O.hi)})\ \text{mL}\end{aligned}`)}</div>
      <p>図では、青い球が <i>x̄</i>、濃い棒が左右に標準誤差1つ分、赤い棒が区間全体で、左右に <i>t</i>* 個分の標準誤差を表します。</p>
      <p><b>文脈に沿って解釈しましょう。</b>${f(O.lo)} mL から ${f(O.hi)} mL までの区間が、このマシンが注ぐすべてのカップの真の平均量を含んでいると、95% の信頼度で言えます。</p>
      <p><b>誤差の範囲</b> <i>t</i>*·<i>s</i>/√<i>n</i> は、信頼度が高いほど大きくなり（90%：±${f(M.ONE90.me)}、99%：±${f(M.ONE99.me)}）、<i>n</i> が大きいほど 1/√<i>n</i> のように小さくなります。標本が4倍になると、誤差の範囲は半分になります。</p>
    `,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'ci1', look: {}, scene: 'one',
    fig: "x̄ ± t* 標準誤差",
  },
  {
    kicker: '7.2', title: "条件の確認", sub: "無作為性、10%、そして正規性または大きな標本",
    body: `
      <p class="lede"><i>t</i>区間・検定が信頼できるのは、3つの条件が成り立つときだけです。計算の前に、それぞれを文脈に即して述べます。</p>
      <p><b>ランダム。</b>データはランダム標本またはランダム化実験から得られています。</p>
      <p><b>10%。</b>非復元抽出のとき、<i>n</i> ≤ 母集団の10%であれば、観測値はほぼ独立です。</p>
      <p><b>正規性/大標本。</b>母集団がほぼ正規分布であるか、<i>n</i> ≥ 30です。<i>n</i> < 30で母集団の形が不明なら、標本をグラフにします。強い歪みや外れ値があってはいけません。</p>
      <p>この図には、同じ目盛りの上に3つの標本があります。</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th>標本</th><th>正規性/大標本？</th></tr>
        <tr><td>A</td><td>${M.COND.A.length}</td><td>ほぼ対称で、外れ値なし</td><td>はい</td></tr>
        <tr><td>B</td><td>${M.COND.B.length}</td><td>右に強く歪み、外れ値が${nOut}個</td><td>いいえ</td></tr>
        <tr><td>C</td><td>${M.COND.C.length}</td><td>右に歪む</td><td>はい、<i>n</i> ≥ 30</td></tr>
      </table>
      <p>Bでは<i>Q</i><sub>1</sub> = ${f(M.COND_5.q1)}、<i>Q</i><sub>3</sub> = ${f(M.COND_5.q3)}なので、${f(M.COND_5.q3)} + 1.5(${f(M.COND_F.iqr)}) = ${f(M.COND_F.hi)}を超えるものは外れ値で、${M.COND_OUT.map(v => f(v, 1)).join(', ')}がそうです。値が${M.COND.B.length}個しかないと、<i>x̄</i>と<i>s</i>はそれに引っ張られ、<i>t</i>の手順は安全ではありません。Cも歪んでいますが、値が${M.COND.C.length}個あるので、中心極限定理により<i>x̄</i>の標本分布は正規分布に近くなります。</p>
      <p>コーヒーカップでは${F.n} < 30ですが、ドットプロットに強い歪みも外れ値もないので、7.2の区間は有効です。</p>`,
    cam: { target: [ST.cond, 0.5, 0], az: 0, el: 3, dist: 32 }, lit: 'skewed', look: {}, scene: 'cond',
    fig: "t が扱える標本はどれ？",
  },
  {
    kicker: '7.3', title: "区間で主張を正当化する", sub: "μ のもっともらしい値",
    body: `
      <p class="lede">信頼区間は、<i>μ</i> のもっともらしい値を示す。区間の外にある主張値はもっともらしくない。区間の中にあるものはもっともらしいが、証明されたわけではない。</p>
      <p>この機械の製造元は、平均で ${F.mu0} mL を注ぐと主張している。95% 区間の ${f(O.lo)} から ${f(O.hi)} mL は ${F.mu0}（青い線）を含まない。もっともらしい値はすべてそれより下にある。この区間は、機械が平均で ${F.mu0} mL より少なく注ぐという説得力のある証拠になる。</p>
      <p>信頼度 99% では、区間は ${f(M.ONE99.lo)} から ${f(M.ONE99.hi)} mL である。これは ${F.mu0} を含むので、この水準では主張はもっともらしい。信頼度を高くすると区間は広がり、除外される値は少なくなる。</p>
      <p><b>「95% 信頼できる」の意味。</b>最初の図のように、この方法は、起こりうるすべての無作為標本の 95% で <i>μ</i> を捉える。この1つの区間は、<i>μ</i> を捉えているか、いないかのどちらかで、どちらかはわからない。</p>
      <p><b>よくある間違い。</b></p>
      <ul>
        <li>「<i>μ</i> が ${f(O.lo)} と ${f(O.hi)} の間にある確率は 95% である。」違う：<i>μ</i> は固定されていて、確率は方法についてのものである。</li>
        <li>「カップの 95% は ${f(O.lo)} から ${f(O.hi)} mL の量が入っている。」違う：区間は<i>平均</i>についてのもので、ずっとばらつきの大きい個々のカップについてのものではない。</li>
        <li>「250 は 99% 区間に入っているので、平均は 250 である。」違う：それはもっともらしい多くの値の1つにすぎない。</li>
      </ul>
    `,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'mu0', look: {}, scene: 'one',
    fig: "250は妥当な平均か？",
  },
  {
    kicker: '7.4', title: "μ の検定の設定", sub: "母平均に関する仮説",
    body: `
      <p class="lede"><b>1標本 <i>t</i> 検定</b>は、母平均の主張値 <i>μ</i><sub>0</sub> に反する説得力のある証拠を標本が与えるかどうかを調べます。</p>
      <p>品質検査員は、マシンが目標からどちらの方向にであれずれているかを調べます。</p>
      <div class="eq">${tex(String.raw`H_0\!: \mu = ${F.mu0} \qquad H_a\!: \mu \ne ${F.mu0}`)}</div>
      <p>ここで <i>μ</i> は、このマシンが注ぐすべてのカップの真の平均量 (mL) です。仮説は母数 <i>μ</i> についてのもので、<i>x̄</i> についてではなく、データを見る前に決めます。量が足りないことだけが問題なら、<i>H</i><sub>a</sub>: <i>μ</i> < ${F.mu0} は片側仮説になります。</p>
      <p>有意水準 <i>α</i> = 0.05 も事前に決めます。これは第1種の誤り、つまり <i>H</i><sub>0</sub> が真のときにそれを棄却する確率です。</p>
      <p>条件は区間の場合と同じです。無作為標本であること。${F.n} 杯が注がれた全カップの 10% 未満であること。${F.n} < 30 なので、標本に強い歪みや外れ値がないこと。</p>
      <p>この検定が答える問いは次のとおりです。標本平均 ${f(O.xbar)} mL（青）は ${F.mu0} より小さい。標準誤差で数えて、偶然だけで説明するのが考えにくいほど、十分に小さいだろうか。</p>
    `,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'xbar1', look: {}, scene: 'one',
    fig: "x̄ は250からどれだけ離れているか？",
  },
  {
    kicker: '7.5', title: "μ の検定の実施", sub: "t 統計量とその p 値",
    body: `
      <p class="lede">検定統計量は、<i>x̄</i> が <i>μ</i><sub>0</sub> から標準誤差いくつ分離れているかを表します。<b>p値</b>は、<i>H</i><sub>0</sub> が真だと仮定したとき、少なくともその程度に極端な結果が得られる確率です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb} - \mu_0}{s/\sqrt{n}} = \frac{${f(O.xbar)} - ${F.mu0}}{${f(O.s)}/\sqrt{${F.n}}} \\ &= ${f(M.T1)}, \quad df = ${O.df}\end{aligned}`)}</div>
      <p><i>H</i><sub>a</sub>: <i>μ</i> ≠ ${F.mu0} では両側の裾を数えます（赤）。p値 = 2P(<i>t</i> ≤ ${f(M.T1)}) = ${p3(M.P1)} です。</p>
      <p><b>文脈に沿って結論を述べましょう。</b>${p3(M.P1)} < <i>α</i> = 0.05 なので、<i>H</i><sub>0</sub> を棄却します。このマシンが注ぐすべてのカップの真の平均量が ${F.mu0} mL ではないという、説得力のある証拠があります。</p>
      <p><b>p値の解釈：</b>真の平均が ${F.mu0} mL だと仮定すると、${F.n} 杯の無作為標本で、標本平均が ${F.mu0} から ${f(O.xbar)} mL 以上離れる（どちらの方向でも）ことが偶然だけで起こる確率は ${p3(M.P1)} です。</p>
      <p>この検定は、${F.mu0} を除外した 7.3 の 95% 区間と一致します。<i>α</i> = 0.05 の両側検定は、95% 区間が除外する値をちょうど棄却します。<i>α</i> = 0.01 では、${F.mu0} が 99% 区間に入るので、棄却しません。</p>
      <p>棄却しないことは <i>H</i><sub>0</sub> が真であることを示しません。証拠が説得力をもたないというだけです。</p>
    `,
    cam: { target: [ST.one + 5.5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'pval1', look: {}, scene: 'one',
    fig: "p 値：両側",
  },
  {
    kicker: '7.5', title: "対応のあるデータ", sub: "差の1つの標本",
    body: `      <p class="lede">各個体を2回測定した場合や、個体が対応のあるペアになっている場合は、<b>差</b>を分析します。差は1つの標本になるので、1標本の <i>t</i> 手法が使えます。</p>
      <p>無作為に選ばれた ${M.PAIR.n} 人の生徒が、短期講座の前後に読む速さのテスト（1分あたりの語数）を受けます。図では、各生徒が、前（灰色）から後（黒）までを結ぶ棒で表されています。棒は0から始まるようにスライドし、その長さが差 <i>d</i> = 後 − 前 になります。</p>
      <table class="data">
        <tr><th>前</th>${M.BEFORE.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th>後</th>${M.AFTER.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th><i>d</i></th>${M.DIFF.map(v => `<td>${f(v, 0)}</td>`).join('')}</tr>
      </table>
      <p><i>x̄</i><sub><i>d</i></sub> = ${f(PD.xbar)}、<i>s</i><sub><i>d</i></sub> = ${f(PD.s)}。<i>H</i><sub>0</sub>: <i>μ</i><sub><i>d</i></sub> = 0 を対立仮説 <i>H</i><sub>a</sub>: <i>μ</i><sub><i>d</i></sub> > 0 に対して検定します。ここで <i>μ</i><sub><i>d</i></sub> は、このような生徒の真の平均の伸びです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb}_d - 0}{s_d/\sqrt{n}} = \frac{${f(PD.xbar)}}{${f(PD.s)}/\sqrt{${PD.n}}} \\ &= ${f(M.T_PAIR)}, \quad df = ${PD.df}\end{aligned}`)}</div>
      <p>p値 = ${p3(M.P_PAIR)}：この講座が読む速さの平均を高めるという説得力のある証拠があります。<i>μ</i><sub><i>d</i></sub> の95%信頼区間は、1分あたり ${f(PD.lo)} 語から ${f(PD.hi)} 語です（赤）。</p>
      <p>条件は差について確認します。無作為標本であること、${PD.n} がこのような生徒全体の10%未満であること、そして ${PD.n} < 30 なので、差のドットプロットに強い歪みや外れ値がないことです。</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'diffs', look: {}, scene: 'paired',
    fig: "ペアが差になる",
  },
  {
    kicker: '7.6', title: "μ₁ − μ₂ の信頼区間", sub: "2つの独立な標本",
    body: `      <p class="lede">2つの母集団（または2つの処理）の平均を比べるには、<i>μ</i><sub>1</sub> − <i>μ</i><sub>2</sub> の<b>2標本 <i>t</i> 区間</b>を使います。</p>
      <p>ある検証者が、同じ懐中電灯で2つのブランドの電池を無作為標本で試します（点灯時間、単位は時間）。</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th><i>x̄</i> (h)</th><th><i>s</i> (h)</th></tr>
        <tr><td>ブランドA</td><td>${A.n}</td><td>${f(A.xbar)}</td><td>${f(A.s)}</td></tr>
        <tr><td>ブランドB</td><td>${B.n}</td><td>${f(B.xbar)}</td><td>${f(B.s)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}SE &= \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}} \\ &= \sqrt{\frac{${f(A.s)}^2}{${A.n}} + \frac{${f(B.s)}^2}{${B.n}}} = ${TT.se.toFixed(3)} \\[4pt] &(${xb}_1 - ${xb}_2) \pm t^*\,SE \\ &= ${f(TT.d)} \pm ${TT.ts.toFixed(3)}(${TT.se.toFixed(3)}) \\ &= (${f(TT.lo)},\ ${f(TT.hi)})\ \text{h}\end{aligned}`)}</div>
      <p><b>自由度。</b>テクノロジーでは専用の式を使い、ここでは <i>df</i> = ${TT.df.toFixed(1)} となるので、<i>t</i>* = ${TT.ts.toFixed(3)} です。使わない場合は、小さいほうの <i>n</i> − 1 = ${TT.dfc}、<i>t</i>* = ${TT.tsc.toFixed(3)} を保守的に選びます。区間はやや広くなり、(${f(M.CI_C[0])}, ${f(M.CI_C[1])}) です。どちらを使ったかを必ず書きましょう。</p>
      <p><b>条件：</b>独立な2つの無作為標本（または無作為割り当てで作った2つの群）であること。各 <i>n</i> が母集団の10%以下であること。各 <i>n</i> ≥ 30、またはどちらの標本にも強い歪みや外れ値がないこと。</p>
      <p><b>解釈：</b>${f(TT.lo)} 時間から ${f(TT.hi)} 時間の区間は、電池の平均寿命の真の差（ブランドA − ブランドB）を捉えていると、95%の信頼度で言えます。</p>`,
    cam: { target: [ST.two - 4, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'diffCI', look: {}, scene: 'two',
    fig: "2つの標本、1つの差",
  },
  {
    kicker: '7.7', title: "μ₁ − μ₂ に関する主張の正当化", sub: "0はどこに入るか？",
    body: `      <p class="lede">平均の差では、注目する値はたいてい0、つまり差がないことです。0が区間の外にあれば、その区間は差があるという説得力のある証拠になります。</p>
      <p><b>主張1：ブランドAのほうが平均して長持ちする。</b>${f(TT.lo)} から ${f(TT.hi)} 時間までのどの値も正なので、0はもっともらしくありません。<i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0、つまりブランドAのほうが平均して長持ちするという説得力のある証拠があります。</p>
      <p><b>主張2：ブランドAは平均して少なくとも ${M.TWO.claim} 時間長持ちする。</b>${M.TWO.claim} は区間の中にあるのでもっともらしいですが、それよりずっと小さい ${f(TT.lo)} までの値もそうです。この区間は、この主張を支持する説得力のある証拠にも、反対する証拠にもなりません。</p>
      <p>符号は引き算の順序とあわせて読みましょう。A − B が ${f(TT.lo)} から ${f(TT.hi)} というのは、B − A が ${f(-TT.hi)} から ${f(-TT.lo)} というのと同じ内容です。</p>
      <p>結論は、標本を取った母集団の平均についてのものです。データが無作為化実験から得られたものなら因果関係についても言えますが、無作為標本からでは言えません。</p>`,
    cam: { target: [ST.two - 4, -0.8, 0], az: 0, el: 3, dist: 27 }, lit: 'claims2', look: {}, scene: 'two',
    fig: "0は外、2は内",
  },
  {
    kicker: '7.8', title: "μ₁ − μ₂ の検定の設定", sub: "対応あり？ 2標本？",
    body: `      <p class="lede">まず、データがどのように得られたかを判断します。各個体に2回の測定がある場合や対応のあるペアの場合は、差に対する<b>対応のある <i>t</i> 検定</b>を使い、独立な2つの群の場合は<b>2標本 <i>t</i> 検定</b>を使います。</p>
      <p>独立な2つの群の場合：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&H_0\!: \mu_1 - \mu_2 = 0 \\ &H_a\!: \mu_1 - \mu_2 > 0,\ < 0 \text{ or } \ne 0\end{aligned}`)}</div>
      <p>文脈に沿って <i>μ</i><sub>1</sub> と <i>μ</i><sub>2</sub> を定義し、どちらからどちらを引くかを述べます。ペアの場合、母数は平均の差 <i>μ</i><sub><i>d</i></sub> ただ1つです。</p>
      <p><b>なぜ重要か。</b>7.5 の読む速さのデータを、誤って独立な2標本として扱った場合：</p>
      <table class="data">
        <tr><th></th><th><i>SE</i></th><th><i>t</i></th><th>p値</th></tr>
        <tr><td>対応あり（正しい）</td><td>${f(PD.se)}</td><td>${f(M.T_PAIR)}</td><td>${p3(M.P_PAIR)}</td></tr>
        <tr><td>2標本（誤り）</td><td>${f(W.se)}</td><td>${f(M.T_WRONG)}</td><td>${p3(M.P_WRONG)}</td></tr>
      </table>
      <p>平均も差 ${f(W.d)} も同じです。しかし、生徒どうしの違い（<i>s</i> ≈ 1分あたり ${f(W.B.s, 0)} 語）は、1人の生徒の変化（<i>s</i><sub><i>d</i></sub> = ${f(PD.s)}）よりはるかに大きいのです。2標本の分析では、この生徒間のばらつきをすべて雑音として数えますが、ペアにすればそれが取り除かれます。図では、青い区間が誤った分析、赤い区間が正しい分析です。</p>
      <p>2標本の手法では群が独立である必要もありますが、1人の生徒の前後の得点は独立ではありません。</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'twoCI', look: {}, scene: 'paired',
    fig: "同じデータ、2つの分析",
  },
  {
    kicker: '7.9', title: "μ₁ − μ₂ の検定の実施", sub: "2標本 t 検定",
    body: `      <p class="lede">検定統計量は、標本平均の差から <i>H</i><sub>0</sub> のもとでの値を引き、標準誤差の何個分かで表したものです。</p>
      <p>7.6 の検証者は、ブランドAのほうが長持ちするかどうかを事前に問いました。<i>H</i><sub>0</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> = 0、<i>H</i><sub>a</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0 で、各 <i>μ</i> はこの懐中電灯でのそのブランドの真の平均寿命、有意水準は <i>α</i> = 0.05 です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{(${xb}_A - ${xb}_B) - 0}{\sqrt{\dfrac{s_A^2}{n_A} + \dfrac{s_B^2}{n_B}}} \\ &= \frac{${f(A.xbar)} - ${f(B.xbar)}}{${TT.se.toFixed(3)}} = ${f(M.T2)}\end{aligned}`)}</div>
      <p><i>df</i> = ${TT.df.toFixed(1)}（テクノロジー）のとき、p値は P(<i>t</i> ≥ ${f(M.T2)}) = ${p3(M.P2)} で、赤い裾の部分です（隅に拡大表示）。保守的な <i>df</i> = ${TT.dfc} では ${p3(M.P2C)} です。どちらでも0.05未満です。</p>
      <p><b>結論：</b><i>H</i><sub>0</sub> を棄却します。この懐中電灯では、ブランドAの電池はブランドBより平均して長持ちするという説得力のある証拠があります。</p>
      <p>2つの標準偏差をプールしてはいけません。AP のコースでは上のプールしない標準誤差を使います。また、1標本検定を2回行って比べるのもいけません。問いは差についてなので、手法も差に対するものでなければなりません。</p>`,
    cam: { target: [ST.two + 7, 0.6, 0], az: 0, el: 3, dist: 28 }, lit: 'pval2', look: {}, scene: 'two',
    fig: "A のほうが長持ちか？",
  },
  {
    kicker: '7.10', title: "手法の選択", sub: "選択し、実行し、伝える",
    body: `      <p class="lede">作業の大半は手法の選択にあります。順に考えましょう。どんな母数か、標本はいくつか、推定か検定か。</p>
      <p><b>平均か比率か。</b>量的データ（各個体の測定値）なら平均 <i>μ</i> と <i>t</i> を使います。質的データ（はい・いいえ）なら比率 <i>p</i> と <i>z</i> を使います（第6章）。平均で <i>t</i> を使うのは、<i>σ</i> を <i>s</i> で推定するからです。</p>
      <p><b>1標本か、対応ありか、2標本か。</b>対応のあるデータは差の1標本です。独立な2標本や2つの処理群には、2標本の手法を使います。</p>
      <p><b>区間か検定か。</b>「推定する」や「どのくらい」は区間を求め、「説得力のある証拠があるか」は検定を行います。</p>
      <table class="data">
        <tr><th>手法</th><th>標準誤差</th><th><i>df</i></th></tr>
        <tr><td>1標本 <i>t</i></td><td><i>s</i>/√<i>n</i></td><td><i>n</i> − 1</td></tr>
        <tr><td>対応あり <i>t</i></td><td><i>s</i><sub><i>d</i></sub>/√<i>n</i></td><td><i>n</i> − 1（ペア数）</td></tr>
        <tr><td>2標本 <i>t</i></td><td>√(<i>s</i><sub>1</sub><sup>2</sup>/<i>n</i><sub>1</sub> + <i>s</i><sub>2</sub><sup>2</sup>/<i>n</i><sub>2</sub>)</td><td>テクノロジー、または小さいほうの <i>n</i> − 1</td></tr>
      </table>
      <p><b>そして伝えます。</b>4つのステップで行います。<b>State（述べる）</b>：文脈に沿って母数と仮説（または信頼水準）を述べる。<b>Plan（計画）</b>：手法を挙げ、無作為性、10%条件、正規性または大標本を確認する。<b>Do（実行）</b>：統計量、<i>df</i>、p値または区間を求める。<b>Conclude（結論）</b>：文脈に沿って <i>α</i> と結びつけて結論を述べ、デザインが許す以上のことは主張しない。</p>`,
    cam: { target: [ST.choose + 0.6, 1.6, 0], az: 0, el: 3, dist: 45 }, lit: 'path', look: {}, scene: 'choose',
    fig: "どの手法？",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cap = s => M.capAt(M.clk(s, 'cap'));
const df = s => M.dfAt(M.clk(s, 'tdist'));
export const PLATES = {
  pop: { text: `母集団。これがわかるのはシミュレーションだからです。正規分布で、平均 ${M.CAP.mu}、標準偏差 ${M.CAP.sigma}。現実では、見ることのできないものです。`, facts: () => [['μ', `${M.CAP.mu}`], ['σ', `${M.CAP.sigma}`]] },
  sample0: { text: `母集団からの大きさ ${M.CAP.n} の無作為標本と、その平均 x̄（青）。新しい標本ごとに x̄ も s も変わります。`,
    facts: s => { const a = cap(s), c = M.CAPS[Math.min(a.k, M.CAP.reps - 1)]; return [['sample', `${Math.min(a.k, M.CAP.reps - 1) + 1}`], ['x̄', f(c.xbar)], ['s', f(c.s)]]; } },
  intervals: { text: `標本ごとの95% t 区間 x̄ ± t*·s/√n、t* = ${M.CAPS[0].ts.toFixed(3)}（df = ${M.CAP.n - 1}）。黒は μ を捉え、赤は外れています。多数の標本では、95%が捉えます。`,
    facts: s => { const a = cap(s), hit = M.CAPS.slice(0, a.done).filter(c => c.hit).length; return [['intervals', `${a.done}`], ["μ を含む", `${hit}`], ['miss', `${a.done - hit}`]]; } },
  mu: { text: "母平均 μ。すべての区間が捉えようとしている母数です。μ は動かず、動くのは区間です。", facts: () => [['μ', `${M.CAP.mu}`]] },
  normal: { text: "標準正規曲線。σ が既知のときの z = (x̄ − μ)/(σ/√n) の分布です。", facts: () => [['P(|z| > 2)', M.normBeyond(2).toFixed(3)], ["z* (95%)", M.Z95.toFixed(3)]] },
  tcurve: { text: "現在の自由度の t 分布。0を中心とした対称な分布で、正規分布より裾が重くなります。df が大きくなると正規分布に近づきます。",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ['P(|t| > 2)', M.tailBeyond(2, d).toFixed(3)]]; } },
  tails: { text: "外側の5%。±t* より外側です。自由度が小さいと t* は遠くにあり、df が大きくなると z* = 1.96 に近づきます。",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ["t* (95%)", M.tStarOf(d).toFixed(3)], ['z*', M.Z95.toFixed(3)]]; } },
  symm: { text: `標本A：${M.COND.A.length} 個の値で、ほぼ対称、外れ値なし。小さい標本ですが、t 手法は安全に使えます。`, facts: () => [['n', `${M.COND.A.length}`], ['Normal/Large', 'met']] },
  skewed: { text: `標本B：値は ${M.COND.B.length} 個だけで、右に強く歪んでおり、Q₃ + 1.5·IQR を超える外れ値（赤）がある。正規性／大標本の条件を満たさない。t は使わない。`,
    facts: () => [["Q₁, Q₃", `${f(M.COND_5.q1)}, ${f(M.COND_5.q3)}`], ["上側フェンス", f(M.COND_F.hi)], ['outlier', M.COND_OUT.map(v => f(v, 1)).join(', ')]] },
  large: { text: `標本C：これも右に歪んでいるが、n = ${M.COND.C.length} ≥ 30 なので、x̄ の標本分布は正規分布に近い（中心極限定理）。`, facts: () => [['n', `${M.COND.C.length}`], ['Normal/Large', 'met']] },
  sample1: { text: `機械から無作為に選んだ ${F.n} 個のカップ：容量（mL）。`, facts: () => [['n', `${F.n}`], ['x̄', `${f(O.xbar)} mL`], ['s', `${f(O.s)} mL`]] },
  xbar1: { text: "標本平均 x̄：μ の点推定値であり、区間の中心。", facts: () => [['x̄', `${f(O.xbar)} mL`], ["SE = s/√n", `${O.se.toFixed(3)} mL`], ["x̄ − 250", `${f(O.xbar - F.mu0)} mL`]] },
  ci1: { text: `95% 信頼区間：x̄ ± t*·SE。濃い棒は両側に SE 1つ分、赤い棒は両側に t* = ${O.ts.toFixed(3)} SE 分。`, facts: () => [['SE', `${O.se.toFixed(3)} mL`], ['t*', O.ts.toFixed(3)], ['margin', `${f(O.me)} mL`], ['interval', `${f(O.lo)} to ${f(O.hi)}`]] },
  mu0: { text: `主張された平均 ${F.mu0} mL。95% 信頼区間の外にあるので、μ のもっともらしい値ではない。`, facts: () => [['μ₀', `${F.mu0} mL`], ["95% 信頼区間", `${f(O.lo)} to ${f(O.hi)}`], ["99% 信頼区間", `${f(M.ONE99.lo)} to ${f(M.ONE99.hi)}`]] },
  tcurve1: { text: `df = ${O.df} の t 分布：μ が本当に ${F.mu0} であるとき、t = (x̄ − ${F.mu0})/SE が標本ごとにどうばらつくか。`, facts: () => [['df', `${O.df}`]] },
  pval1: { text: "この標本の t の位置と p 値：Hₐ が両側なので、両側のすそでそれより外側の面積。", facts: () => [['t', f(M.T1)], ['p-value', p3(M.P1)], ['α', '0.05']] },
  pairs: { text: "各棒が生徒1人：事前（灰色）と事後（黒）。生徒どうしの差は大きいが、1人ひとりの変化は小さい。", facts: () => [['students', `${PD.n}`], ["変更前の SD", f(W.B.s)], ["変更後の SD", f(W.A.s)]] },
  diffs: { text: "同じ棒を、それぞれ 0 から始まるようにずらしたもの：長さがその生徒の差、事後 − 事前。これらの差が、分析する1つの標本。", facts: () => [['x̄_d', f(PD.xbar)], ['s_d', f(PD.s)], ['t', f(M.T_PAIR)], ['p-value', p3(M.P_PAIR)]] },
  pairedCI: { text: "平均差 μ_d の対応のある 95% 信頼区間。0 はその大きく外にある。", facts: () => [['interval', `${f(PD.lo)} to ${f(PD.hi)}`], ['SE', f(PD.se)]] },
  twoCI: { text: "誤った分析：同じデータを2つの独立な標本として扱う。標準誤差に生徒間のばらつきがすべて含まれるため、区間が広くなり 0 を含んでしまう。", facts: () => [['interval', `${f(W.lo)} to ${f(W.hi)}`], ['SE', f(W.se)], ['p-value', p3(M.P_WRONG)]] },
  brandA: { text: `ブランドAの電池 ${A.n} 個の寿命と、その平均（青い棒）。`, facts: () => [['n', `${A.n}`], ['x̄', `${f(A.xbar)} h`], ['s', `${f(A.s)} h`]] },
  brandB: { text: `ブランドBの電池 ${B.n} 個の寿命と、その平均（青い棒）。`, facts: () => [['n', `${B.n}`], ['x̄', `${f(B.xbar)} h`], ['s', `${f(B.s)} h`]] },
  diffCI: { text: "μ_A − μ_B の 95% 2標本 t 区間：標本平均の差 ± t*·SE。", facts: () => [["x̄_A − x̄_B", `${f(TT.d)} h`], ['SE', TT.se.toFixed(3)], ['df', TT.df.toFixed(1)], ['interval', `${f(TT.lo)} to ${f(TT.hi)}`]] },
  claims2: { text: `区間に照らした2つの主張：0（差なし）は区間の外にあるので、もっともらしくない。${M.TWO.claim} 時間は区間の中にあるので、もっともらしいが、確定したわけではない。`, facts: () => [['0', 'outside'], [`${M.TWO.claim} h`, 'inside']] },
  tcurve2: { text: `2標本の式による、df = ${TT.df.toFixed(1)} の t 分布。`, facts: () => [['df', TT.df.toFixed(1)], ["保守的な df", `${TT.dfc}`]] },
  pval2: { text: "2標本 t の位置と p 値：Hₐ が μ_A − μ_B > 0 なので、それより上側の面積。", facts: () => [['t', f(M.T2)], ['p-value', p3(M.P2)], ["df = " + TT.dfc, p3(M.P2C)]] },
  tree: { text: "手法を選ぶための問い：どんな種類のデータか（つまりどの母数か）、次にデータがどのように得られたか。", facts: () => [['quantitative', "平均、t"], ['categorical', "比率、z"]] },
  path: { text: "この例が問いをたどる道すじと、最後にたどり着く手法。", facts: s => { const { k } = M.chooseAt(M.clk(s, 'choose')); return [['example', M.CHOOSE.ex[k][0]], ['procedure', M.NODE[M.CHOOSE.ex[k][1][2]]]]; } },
};
