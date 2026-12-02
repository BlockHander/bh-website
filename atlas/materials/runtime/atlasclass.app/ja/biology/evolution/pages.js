// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Topic numbers follow the 2025 AP Biology framework (Unit 7).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), pc = x => `${Math.round(x * 100)}%`;
const Mo = M.MOTH, Dr = M.DRUG, A = M.ART;
const smallFix = M.DRIFT_SMALL.map(M.fixedAt), smallEnd = M.DRIFT_SMALL.map(l => l[M.DRIFT.gens]);
const largeEnd = M.DRIFT_LARGE.map(l => l[M.DRIFT.gens]);
const hx = M.hw(M.HWX_P), hc = M.hw(M.HWC_P);

export const PAGES = [
  {
    kicker: "第7章", title: "自然選択", sub: "集団が世代を経てどう変化するか",
    body: `
      <p class="lede">集団の遺伝的構成が世代間で変化することを、進化といいます。自然選択は、ある遺伝する形質をもつ個体が、ほかより多くの子を残すことで生じる変化です。</p>
      <p>図では、ガがすすで黒ずんだ樹皮にとまっています。鳥は明るい色のガをすぐ見つけて食べ、黒いガは見つけにくいのです。生き残ったガが繁殖し、子は親に似ます。世代を重ねるにつれて黒い型が広がります：最初は ${Mo.n} 匹中 ${M.MOTHS[0].n} 匹でしたが、${Mo.gens} 世代後には ${M.MOTHS[Mo.gens].n} になります。</p>
      <p>体の色を変えたガはいません。選択は個体に作用しますが、進化するのは<b>集団</b>です。</p>
      <p>この章では、選択のしくみと選択が作用する対象、対立遺伝子頻度を変えるほかの要因（遺伝的浮動、遺伝子流動、突然変異）、進化していない集団のモデルであるハーディ・ワインベルグの法則、進化と共通祖先の証拠、系統樹の読み方、新しい種のでき方、生命がどのように始まったかを扱います。</p>`,
    cam: { target: [ST.moths + 0.5, 0.3, 0], az: 10, el: 6, dist: 32 }, lit: 'moths', look: {}, scene: 'moths',
    fig: "暗い樹皮のガ",
  },
  {
    kicker: '7.1', title: "自然選択入門", sub: "変異、遺伝、過剰生産、差異のある成功",
    body: `
      <p class="lede">自然選択は、どんな集団にも当てはまる4つの観察から導かれます。</p>
      <table class="data">
        <tr><th>1</th><td>個体の形質には<b>変異</b>がある。</td></tr>
        <tr><th>2</th><td>その変異の一部は<b>遺伝する</b>：遺伝子によって親から子へ伝わる。</td></tr>
        <tr><th>3</th><td>生き残れる数より多くの子が生まれるので、個体は限られた資源をめぐって<b>競争</b>する。</td></tr>
        <tr><th>4</th><td>遺伝する形質が環境により適している個体は、より多く生き残り、より多く繁殖する。</td></tr>
      </table>
      <p>こうして、有利な遺伝形質は次の世代でより一般的になります。どの形質が有利かを決めるのは<b>環境</b>で、環境が変われば選択の向きも変わります。</p>
      <p><b>オオシモフリエダシャク。</b>産業革命期のイギリスでは、すすで木の幹が黒ずみ、黒い型が増えました。大気汚染が減ると幹は明るくなり、明るい型が戻ってきました。</p>
      <p><b>モデル。</b>鳥が各世代で明るいガの ${pc(Mo.s)} を食べ、黒いガは食べないとします。黒い個体の割合が <i>f</i> のとき、生存個体のうち黒い個体の割合は</p>
      <div class="eq">${tex(String.raw`f' = \frac{f}{f + (1-f)(1-${Mo.s})}`)}</div>
      <table class="data">
        <tr><th>世代</th>${[0, 2, 4, 6, 8].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>黒色、期待値</th>${[0, 2, 4, 6, 8].map(g => `<td>${f2(M.MOTH_F[g])}</td>`).join('')}</tr>
        <tr><th>黒色、図の値</th>${[0, 2, 4, 6, 8].map(g => `<td>${M.MOTHS[g].n}/${Mo.n}</td>`).join('')}</tr>
      </table>
      <p>選択はでたらめではありませんが、選択がふるい分ける変異はランダムな突然変異で生じます。黒いほうが有利だからといって、ガが黒くなることはできません。</p>`,
    cam: { target: [ST.moths + 0.6, 0.3, 0], az: -12, el: 4, dist: 31 }, lit: 'freq', look: {}, scene: 'moths',
    fig: "暗色型が広がる",
  },
  {
    kicker: '7.2', title: "自然選択は表現型に働く", sub: "方向性選択、安定化選択、分断化選択",
    body: `
      <p class="lede">選択は生物が示す形質である<b>表現型</b>に作用し、それを通じて、その形質をつくる遺伝子に作用します。選択圧は環境から生じます：捕食者、気候、食物、病気、競争相手などです。</p>
      <p>各パネルで、灰色は選択前の形質の分布、青は各形質値の生存と繁殖のしやすさ、赤は ${M.SEL.gens} 世代後の集団を表します。</p>
      <table class="data">
        <tr><th>選択</th><th>有利になるもの</th><th>集団</th></tr>
        <tr><td><b>方向性</b></td><td>一方の極端</td><td>平均がそちらへ移る</td></tr>
        <tr><td><b>安定化</b></td><td>中間</td><td>変異が狭まる</td></tr>
        <tr><td><b>分断化</b></td><td>両方の極端</td><td>2つの型に分かれていく</td></tr>
      </table>
      <p><b>方向性選択。</b>ガラパゴスで干ばつにより大きくて硬い種子が主に残ると、くちばしが深いオオガラパゴスフィンチのほうがよく生き残り、次の世代のくちばしの平均の深さは大きくなりました。</p>
      <p><b>安定化選択。</b>ヒトの赤ちゃんは、出生時体重が非常に軽い場合や非常に重い場合、中程度の場合より生存率が低いことが歴史的に知られています。</p>
      <p><b>分断化選択。</b>あるアフリカのフィンチでは、くちばしの小さい鳥は柔らかい種子を食べ、くちばしの大きい鳥は硬い種子を割ります。中間のくちばしはどちらも得意ではありません。</p>
      <p><b>性選択</b>は、クジャクの尾のように、生存を難しくしても配偶相手を得やすくする形質を有利にします。</p>`,
    cam: { target: [ST.sel + 0.1, 0.65, 0], az: -6, el: 3, dist: 30 }, lit: 'directional', look: {}, scene: 'sel',
    fig: "集団を変える3つの方法",
  },
  {
    kicker: '7.3', title: "人為選択", sub: "人間が交配する個体を選ぶ",
    body: `
      <p class="lede"><b>人為選択</b>では、人が望む形質を選び、どの個体を繁殖させるかを決めます。しくみは自然選択と同じですが、選択をおこなうのは人間です。</p>
      <p>育種家は各世代で、作物の背の高い上位 ${pc(A.keep)} を親として残します。世代 0 では作物の平均が ${A.m0} cm で、残した植物はすべて ${M.artCut(0).toFixed(1)} cm 以上、残した植物の平均は ${(A.m0 + M.ART_GAIN).toFixed(1)} cm です。その子の平均は ${M.ART_MEAN[1].toFixed(1)} cm で、親より低くなります。背丈の変異の一部は、遺伝子ではなく土や水に由来するからです。</p>
      <table class="data">
        <tr><th>世代</th>${M.ART_MEAN.map((_, g) => `<td>${g}</td>`).join('')}</tr>
        <tr><th>平均の高さ（cm）</th>${M.ART_MEAN.map(m => `<td>${m.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>選択は、すでに存在し遺伝する変異をふるい分けるだけです。</p>
      <p><b>1つの野生種から、たくさんの作物。</b>野生のキャベツの仲間 <i>Brassica oleracea</i> は、次のように育種されました：</p>
      <table class="data">
        <tr><th>選ばれた部分</th><th>作物</th></tr>
        <tr><td>葉</td><td>ケール</td></tr>
        <tr><td>頂芽</td><td>キャベツ</td></tr>
        <tr><td>側芽</td><td>芽キャベツ</td></tr>
        <tr><td>花と茎</td><td>ブロッコリー</td></tr>
        <tr><td>茎</td><td>コールラビ</td></tr>
      </table>
      <p>すべてオオカミから生まれたイヌの品種も、もう1つの例です。その大きな違いは、数千年のうちに生じました。</p>`,
    cam: { target: [ST.art + 0.3, 0.45, 0], az: -8, el: 4, dist: 26 }, lit: 'chosen', look: {}, scene: 'art',
    fig: "背の高い上位5分の1から繁殖させる",
  },
  {
    kicker: '7.4', title: "集団遺伝学", sub: "遺伝的浮動、ボトルネック、創始者効果、遺伝子流動",
    body: `      <p class="lede">進化とは、集団の<b>対立遺伝子頻度</b>が変化することです。自然選択はその原因の1つで、ほかに偶然、移住、突然変異があります。</p>
      <p><b>突然変異</b>は新しい対立遺伝子の源であり、ほかのすべての原因にとっての原材料です。</p>
      <p><b>遺伝的浮動</b>は、世代から世代へ対立遺伝子頻度がランダムに変化することです。どの個体が繁殖するかは、一部が偶然で決まるためです。小さな集団ほど強くはたらきます。図では、すべての集団が <i>p</i> = ${M.DRIFT.p0} から始まります：</p>
      <table class="data">
        <tr><th></th><th><i>N</i> = ${M.DRIFT.small}</th><th><i>N</i> = ${M.DRIFT.large}</th></tr>
        <tr><td>第 ${M.DRIFT.gens} 世代までに対立遺伝子が失われた、または固定した集団</td><td>${M.DRIFT.lines} 中 ${M.nFixed(M.DRIFT_SMALL, M.DRIFT.gens)}</td><td>${M.DRIFT.lines} 中 ${M.nFixed(M.DRIFT_LARGE, M.DRIFT.gens)}</td></tr>
        <tr><td>第 ${M.DRIFT.gens} 世代の <i>p</i></td><td>${smallEnd.join(', ')}</td><td>${f2(Math.min(...largeEnd))} ～ ${f2(Math.max(...largeEnd))}</td></tr>
      </table>
      <p>浮動は適応度を考慮しません。有害な対立遺伝子が固定したり、有益なものが失われたりすることがあります。浮動は集団内の遺伝的変異を減らします。</p>
      <p>浮動の例は2つあります。<b>ボトルネック</b>：災害や乱獲で集団が少数の生存個体にまで減り、その対立遺伝子がもとの集団を代表しないことがあります。<b>創始者効果</b>：少数の個体が新しい場所に移り住み、新しい集団はその個体の対立遺伝子だけをもちます。</p>
      <p><b>遺伝子流動</b>は、移動する個体や配偶子によって集団間で対立遺伝子が移動することです。集団どうしを似たものにします。</p>`,
    cam: { target: [ST.drift + 0.3, 0.3, 0], az: -6, el: 3, dist: 25 }, lit: 'small', look: {}, scene: 'drift',
    fig: "小さな集団と大きな集団での遺伝的浮動",
  },
  {
    kicker: '7.5', title: "ハーディ・ワインベルグ平衡", sub: "進化していない集団",
    body: `      <p class="lede">2つの対立遺伝子をもつ遺伝子で、<i>A</i> の頻度を <i>p</i>、<i>a</i> の頻度を <i>q</i> とします。すると</p>
      <div class="eq">${tex(String.raw`\begin{gathered}p + q = 1 \\ p^2 + 2pq + q^2 = 1\end{gathered}`)}</div>
      <p>配偶子がランダムに結合するなら、<i>AA</i> の子は両親から <i>A</i> を受け取る必要があり、確率は <i>p</i>² です。<i>aa</i> は <i>q</i>²、<i>Aa</i> は <i>pq</i> の2通りで 2<i>pq</i> です。これが図の正方形です。次の5つの条件が成り立てば、対立遺伝子頻度は世代を超えて変わりません：</p>
      <table class="data">
        <tr><td>大きな集団</td><td>浮動なし</td></tr>
        <tr><td>移住なし</td><td>遺伝子流動なし</td></tr>
        <tr><td>突然変異なし</td><td>新しい対立遺伝子なし</td></tr>
        <tr><td>任意交配</td><td>配偶者選択なし</td></tr>
        <tr><td>自然選択なし</td><td>適応度が等しい</td></tr>
      </table>
      <p>現実の集団が5つすべてを満たすことはまれです。この式は帰無モデルで、これからずれる集団は進化しています。</p>
      <p><b>例。</b>白い花は劣性です。平衡状態の集団で、${M.HWX.n} 本中 ${M.HWX.white} 本が白い花です：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q^2 &= ${M.HWX.white / M.HWX.n} \;\Rightarrow\; q = ${f2(M.HWX_Q)} \\ p &= 1 - q = ${f2(M.HWX_P)} \\ 2pq &= 2(${f2(M.HWX_P)})(${f2(M.HWX_Q)}) = ${f2(hx.Aa)}\end{aligned}`)}</div>
      <p>したがって、${M.HWX.n} 本中約 ${Math.round(hx.Aa * M.HWX.n)} 本は紫の花ですが白の対立遺伝子をもち、${Math.round(hx.AA * M.HWX.n)} 本は <i>AA</i> です。必ず <i>q</i>² から始めましょう。劣性の表現型は、直接観察できる唯一の遺伝子型です。</p>
      <p><b>検定。</b>数えたところ、<i>AA</i> が ${M.HWC.AA}、<i>Aa</i> が ${M.HWC.Aa}、<i>aa</i> が ${M.HWC.aa} でした。すると <i>p</i> = (2·${M.HWC.AA} + ${M.HWC.Aa})/${2 * M.HWC_N} = ${f2(M.HWC_P)} で、平衡では ${Math.round(hc.AA * M.HWC_N)}、${Math.round(hc.Aa * M.HWC_N)}、${Math.round(hc.aa * M.HWC_N)} と予測されます。ヘテロ接合体が少なすぎます。非任意交配など、何かがはたらいています。差が偶然より大きいかどうかは、カイ二乗検定でわかります。</p>`,
    cam: { target: [ST.hw + 0.1, -0.05, 0], az: 16, el: 8, dist: 23 }, lit: 'Aa', look: {}, scene: 'hw',
    fig: "p² + 2pq + q² = 1",
  },
  {
    kicker: '7.6', title: "進化の証拠", sub: "化石・解剖学・分子・地理",
    body: `      <p class="lede">進化は、互いに一致する、独立した複数の種類の証拠によって裏づけられています。</p>
      <p><b>相同器官</b>は起源が同じですが、はたらきは異なることがあります。図では、ヒト、ネコ、クジラ、コウモリの前肢が、同じ骨で同じ順に作られています。上腕の骨1本、前腕の骨2本、手首の骨、5本の指です。似ているのは共通祖先から受け継いだからで、はたらきが似ているからではありません。</p>
      <p><b>相似器官</b>は似たはたらきをしますが、独立に進化しました。鳥と昆虫の翅がその例です。これは<b>収斂進化</b>であり、近縁である証拠にはなりません。</p>
      <p><b>痕跡器官</b>は、祖先では機能していた構造が縮小して残ったものです。クジラの小さな腰の骨などがあります。</p>
      <p><b>化石。</b>深い地層ほど一般に古く、その化石は時間にともなう変化を示します。<b>放射年代測定</b>は絶対年代を与えます。カリウム40の半減期は ${M.K40.half} 十億年です。カリウム40が ${pc(M.K40.left)} 残っている岩石は ${Math.log2(1 / M.K40.left)} 半減期を経ており、約 ${M.K40_AGE} 十億年前のものです。</p>
      <p><b>分子の証拠。</b>2つの種のDNAやタンパク質の配列が似ているほど、共通祖先をもったのが最近です。電子伝達系のタンパク質であるシトクロム c は、ヒトとチンパンジーでアミノ酸配列が同一です。</p>
      <p><b>生物地理学。</b>島の種は、ガラパゴス諸島のように、最も近い大陸の種に最もよく似ています。</p>`,
    cam: { target: [ST.limb + 0.6, 0.4, 0], az: -4, el: 3, dist: 31 }, lit: 'humerus', look: {}, scene: 'limb',
    fig: "1組の骨格、4つの用途",
  },
  {
    kicker: '7.7', title: "共通祖先", sub: "すべての生きた細胞に共通するもの",
    body: `      <p class="lede">すべての生物に共通する特徴は、共通祖先から受け継いだと考えるのが最もよく説明できます。</p>
      <p><b>3つのドメインすべて</b>（細菌、古細菌、真核生物）に共通するもの：</p>
      <table class="data">
        <tr><td>DNAとRNA</td><td>遺伝情報を運ぶ</td></tr>
        <tr><td>遺伝暗号</td><td>わずかな例外を除き、同じコドンが同じアミノ酸を指定する</td></tr>
        <tr><td>リボソーム</td><td>mRNAをタンパク質に翻訳する</td></tr>
        <tr><td>中心的な代謝経路</td><td>たとえば解糖系</td></tr>
        <tr><td>細胞膜</td><td>リン脂質二重層</td></tr>
      </table>
      <p>だからこそ、細菌に入れたヒトの遺伝子から、ヒトのタンパク質が翻訳されます。</p>
      <p><b>すべての真核生物</b>には、細菌にはない共通の特徴もあります。これは1つの真核生物の祖先から進化した証拠です：</p>
      <table class="data">
        <tr><td>膜で囲まれた細胞小器官</td><td>核、ミトコンドリア</td></tr>
        <tr><td>線状の染色体</td><td>細菌には環状の染色体が1本ある</td></tr>
        <tr><td>イントロンをもつ遺伝子</td><td>翻訳の前にRNAから取り除かれる</td></tr>
      </table>
      <p>図では、赤い脈動が1つの祖先から各細胞へ流れます。リボソームとそれが読む暗号は、3回別々に作られたのではなく、受け継がれたものです。</p>`,
    cam: { target: [ST.cells - 0.05, 0.35, 0], az: -4, el: 8, dist: 29 }, lit: 'ribo', look: {}, scene: 'cells',
    fig: "3つの細胞、1つの祖先",
  },
  {
    kicker: '7.8', title: "続く進化", sub: "目の前で進化する耐性",
    body: `      <p class="lede">すべての種は進化し続けています。世代が短く選択が強い場合は、数年で見ることができます。</p>
      <p><b>抗生物質耐性。</b>培養液には ${Dr.n} 個の細胞のうち ${M.BUGS[0].n} 個の耐性細胞があります。処理のたびに、感受性の細胞の ${pc(Dr.kill)} が死にますが、耐性の細胞は死にません。生き残った細胞が分裂して、シャーレを再び満たします。</p>
      <table class="data">
        <tr><th>回数</th>${M.DRUG_F.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>耐性細胞、予測値</th>${M.DRUG_F.map(r => `<td>${pc(r)}</td>`).join('')}</tr>
        <tr><th>耐性細胞、図の値</th>${M.BUGS.map(b => `<td>${b.n}</td>`).join('')}</tr>
      </table>
      <p>抗生物質が耐性を引き起こすのではありません。耐性の対立遺伝子は、それ以前にランダムな突然変異で生じていました。薬は、ほかをすべて殺すことでそれらを選択します。</p>
      <p>同じことが、昆虫と殺虫剤、雑草と除草剤、腫瘍細胞と化学療法、HIVと抗ウイルス薬でも起こります。インフルエンザは変化が速く、ワクチンは毎年作り直されます。新しい宿主に感染するように進化した病原体は、<b>新興感染症</b>を引き起こします。</p>
      <p>化石記録とゲノムには、より長い時間にわたる同じ変化の連続が記録されています。</p>`,
    cam: { target: [ST.dish, -0.35, 0.5], az: 0, el: 46, dist: 23 }, lit: 'colony', look: {}, scene: 'dish',
    fig: "抗生物質の投与回数",
  },
  {
    kicker: '7.9', title: "系統学", sub: "系統樹の読み方と作り方",
    body: `      <p class="lede"><b>系統樹</b>または<b>分岐図</b>は、グループどうしが由来によってどう関係しているかについての仮説です。</p>
      <p>各<b>節</b>は、その先にあるすべてのものの最も近い共通祖先です。共有する節が新しいほど、2つのグループはより近縁です。節を中心に枝を回転させても、何も変わりません。</p>
      <p><b>クレード</b>（単系統群）は、1つの祖先とそのすべての子孫です。クレードは<b>共有派生形質</b>、つまり共通祖先で生じた形質によって定義されます。ここでは、赤い棒が形質の生じた位置を示します：</p>
      <table class="data">
        <tr><th></th>${M.TAXA.map(t => `<th>${t}</th>`).join('')}</tr>
        ${M.TRAITS.map((tr, t) => `<tr><td>${tr}</td>${M.HAS[t].map(h => `<td>${h ? '+' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p><b>外群</b>であるナメクジウオは、これらの形質をどれももちません。外群は、どの状態が祖先的かを示します。変化が最も少ない最も単純な系統樹が好まれます（<b>最節約法</b>）。</p>
      <p>系統樹は形態から、そしてより確実にはDNAやタンパク質の配列から作られます。分岐図は分岐の順序だけを示しますが、系統樹では枝の長さを時間や変化の量に合わせることがあります。<b>分子時計</b>は、一定の突然変異速度を使って、系統がいつ分かれたかを推定します。</p>
      <p>系統樹ははしごではありません。ヒョウはマグロより進化しているわけではありません。現存するすべてのグループは、同じ長さだけ進化してきました。</p>`,
    cam: { target: [ST.tree - 0.4, 0.3, 0], az: -4, el: 3, dist: 29 }, lit: 'traits', look: {}, scene: 'tree',
    fig: "脊椎動物の分岐図",
  },
  {
    kicker: '7.10', title: "種分化", sub: "1つの種が2つになる",
    body: `      <p class="lede"><b>生物学的種概念</b>では、種とは、自然状態で互いに交配でき、生存力と繁殖力のある子を残せるが、ほかの集団とはそれができない集団のことである。</p>
      <p>集団が<b>生殖的に隔離</b>されると、新しい種が生じる。隔離のしくみ：</p>
      <table class="data">
        <tr><th>接合前隔離</th><td>生息場所、時期、求愛行動、交尾器の形の不一致、融合しない配偶子</td></tr>
        <tr><th>接合後隔離</th><td>生存できない雑種、不妊の雑種（ウマとロバから生まれるラバ）、子が繁殖できない雑種</td></tr>
      </table>
      <p><b>異所的種分化</b>（図）：地理的な障壁が集団を分ける。遺伝子流動がないので、2つの集団は突然変異、遺伝的浮動、自然選択によって分かれていく。障壁がなくなっても交配しなければ、2つの種である。</p>
      <p><b>同所的種分化</b>は障壁なしで起こる。植物では、減数分裂の誤りによって<b>倍数体</b>の子ができ、もとの種と繁殖力のある雑種をつくれないことがある。1世代で新しい種ができる。</p>
      <p><b>進化の速さ。</b><b>漸進説</b>では、種はゆっくり着実に変化する。<b>断続平衡説</b>では、長い停滞が急速な変化で破られる。<b>適応放散</b>とは、新しい生息場所や資源が現れたときに、1つの祖先から多くの種が急速に生じることで、ガラパゴスフィンチがその例である。</p>`,
    cam: { target: [ST.spec, -0.9, 0.5], az: 4, el: 40, dist: 26.5 }, lit: 'barrier', look: {}, scene: 'spec',
    fig: "障壁が集団を分ける",
  },
  {
    kicker: '7.11', title: "集団内の変異と適応度", sub: "多様性は集団の保険",
    body: `      <p class="lede">集団の遺伝的変異は、環境の変化をどれだけ生き延びられるかを左右する。自然選択がはたらくのは、すでに存在する対立遺伝子だけである。</p>
      <p>図では、立ち枯れ病が2つの畑を横切る。クローンの畑では、どの植物も同じ遺伝子型で、1本も生き残らない。多様な畑では、${M.PLOT_N}本のうち${M.RESIST_N}本が抵抗性をもち、残って畑に種を落とす。</p>
      <p>1840年代のアイルランドで、これが実際に起きた。栽培されていたジャガイモはクローンで増やされており、ジャガイモ疫病がそのほとんどを枯らして、飢饉を招いた。</p>
      <p><b>適応度</b>は繁殖の成功度で、繁殖できるまで生き残る子の数を、ほかの個体と比べたものである。強さや寿命ではない。<b>相対適応度</b>は、各遺伝子型の成功度を最も高いものの値で割ったものである：</p>
      <table class="data">
        <tr><th>遺伝子型</th>${Object.keys(M.FITX).map(g => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr><th>子の数</th>${Object.values(M.FITX).map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>相対適応度</th>${Object.values(M.FITX_W).map(w => `<td>${f2(w)}</td>`).join('')}</tr>
      </table>
      <p>適応度は環境に依存する。マラリアが多い地域では、鎌状赤血球の対立遺伝子をヘテロでもつ人がマラリアに抵抗でき、適応度が最も高い。マラリアがない地域では、同じ対立遺伝子は不利益をもたらすだけである。このような<b>ヘテロ接合体優位</b>によって、両方の対立遺伝子が集団に保たれる。</p>`,
    cam: { target: [ST.blight, -0.55, 0.5], az: 0, el: 30, dist: 25 }, lit: 'diverse', look: {}, scene: 'blight',
    fig: "クローンの畑と多様な畑での立ち枯れ病",
  },
  {
    kicker: '7.12', title: "地球上の生命の起源", sub: "単純な分子から細胞へ",
    body: `      <p class="lede">地球は約${M.ORIGIN.earth}億年前に形成された。表面は約${M.ORIGIN.hostile}億年前まで生命にとって過酷すぎ、生命の最古の化石証拠は約${M.ORIGIN.fossil}億年前のものである。</p>
      <p><b>生命なしでできる有機分子。</b>${M.ORIGIN.year}に、スタンリー・ミラーとハロルド・ユーリーは、メタン（CH<sub>4</sub>）、アンモニア（NH<sub>3</sub>）、水素（H<sub>2</sub>）を入れたフラスコに水を沸騰させて送り込み、雷に見立てた放電を行い、生成物を冷やした。1週間以内にアミノ酸ができた。このような実験は、エネルギーが与えられれば、無機分子から有機の単量体が生じうることを示している。</p>
      <p>有機分子は、深海の熱水噴出孔の近くでできたか、隕石によって運ばれてきた可能性もある。</p>
      <p>段階のモデル：</p>
      <table class="data">
        <tr><th>1</th><td>単量体（アミノ酸、ヌクレオチド）の非生物的合成</td></tr>
        <tr><th>2</th><td>単量体が、たとえば熱い岩石や粘土の上で重合して高分子になる</td></tr>
        <tr><th>3</th><td>高分子が膜に包まれる：内部に化学反応をもつ<b>プロトセル</b></td></tr>
        <tr><th>4</th><td>自己複製する分子によって遺伝が可能になる</td></tr>
      </table>
      <p><b>RNAワールド。</b>RNAは情報を保存でき、反応を触媒（リボザイム）もできるので、DNAやタンパク質がその役割を引き継ぐ前の最初の遺伝物質だった可能性がある。</p>`,
    cam: { target: [ST.origin, 0.15, 0], az: -4, el: 3, dist: 28 }, lit: 'molecules', look: {}, scene: 'origin',
    fig: "ミラー・ユーリーの実験",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mothNow = s => { const { k, u, held } = M.mothAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const drugNow = s => { const { k, u, held } = M.drugAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const selFacts = k => s => { const u = M.selU(s.c); return [['generation', `${M.selGen(s.c)}`], ...(k === 'directional' ? [["平均の変化", `${f2(M.SEL.shift * u)} SD`]] : k === 'stabilizing' ? [['spread', `開始時の${f2(1 - (1 - M.SEL.narrow) * u)}倍`]] : [["ピークの位置", `±${f2(M.SEL.split * u)} SD`]])]; };
const hwFacts = s => { const G = M.hw(M.hwP(s.c)); return [['p', f2(G.p)], ['q', f2(G.q)], ['p²', f3(G.AA)], ['2pq', f3(G.Aa)], ['q²', f3(G.aa)]]; };
export const PLATES = {
  trunk: { text: "すすで黒ずんだ樹皮。この上では、明るい色のガは鳥に目立ち、暗い色のガは目立たない。どちらの色が有利になるかは、環境が決める。", facts: () => [["各世代で捕食される数", `明るい色のガは${pc(Mo.s)}、暗い色のガはなし`]] },
  moths: { text: "集団。体色は遺伝し、子は親の色を受け継ぐ。赤く変わるガは、鳥に見つかった明るい色のガで、空いた場所は生き残ったガの子で埋まる。", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ['dark', `${M.MOTHS[g].n} of ${Mo.n}`], ['light', `${Mo.n - M.MOTHS[g].n}`]]; } },
  freq: { text: "世代ごとの暗い色のガの割合。灰色：モデルの予測。赤：このガたちの実際の結果。両方の型が多いときに増加が最も速い。", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ["暗色型（実測）", f2(M.MOTHS[g].n / Mo.n)], ["暗色型（期待値）", f2(M.MOTH_F[g])]]; } },
  fitness: { text: "各形質値の相対適応度：その値をもつ個体が、この環境でどれだけ生き残り繁殖できるか。自然選択は、集団を高い部分のほうへ作り変える。", facts: () => [['scale', "盤の上ほど適応度が高い"]] },
  before: { text: "開始時の形質の分布：ほとんどの個体は中央付近にあり、両端にはわずかしかいない。", facts: () => [['shape', "釣鐘型曲線"]] },
  directional: { text: "方向性選択：一方の極端が有利になるので、分布全体がその方向へ動く。", facts: selFacts('directional') },
  stabilizing: { text: "安定化選択：中間の値が有利で、両端は不利になるので、平均は変わらずに変異が小さくなる。", facts: selFacts('stabilizing') },
  disruptive: { text: "分断化選択：中間より両端が有利になるので、集団は2つの型に分かれていく。", facts: selFacts('disruptive') },
  crop: { text: "現在の世代の作物の草丈。灰色の線は、作物の開始時の位置。", facts: s => { const { k } = M.artAt(s.c); return [['generation', `${k}`], ['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["ばらつき（SD）", `${A.sd} cm`]]; } },
  chosen: { text: `最も背の高い${pc(A.keep)}が親として残される。繁殖するのはそれらだけで、残りは除かれる。`, facts: s => { const { k } = M.artAt(s.c); return [['cut-off', `${M.artCut(k).toFixed(1)} cm`], ["親の平均", `${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`], ["子の平均", `${M.ART_MEAN[Math.min(k + 1, A.gens)].toFixed(1)} cm`]]; } },
  mean: { text: "作物の平均草丈。世代ごとに、親の優位の半分、つまり遺伝する分だけ上がる。", facts: s => { const { k } = M.artAt(s.c); return [['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["1世代あたりの増加", `${(A.pass * M.ART_GAIN).toFixed(1)} cm`]]; } },
  small: { text: `${M.DRIFT.small}個体（遺伝子コピー${2 * M.DRIFT.small}個）からなる6つの集団。偶然だけで p が上下し、対立遺伝子は固定（p = 1）されるか失われる（p = 0）。`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["固定または消失", `${M.nFixed(M.DRIFT_SMALL, g)} of ${M.DRIFT.lines}`], ["最初に到達した世代", `${Math.min(...smallFix)}`]]; } },
  large: { text: `${M.DRIFT.large}個体からなる6つの集団。同じ偶然でも、ずっと多くの個体で平均されるので、p はわずかしか動かない。`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["p の範囲", `${f2(Math.min(...M.DRIFT_LARGE.map(l => l[g])))} to ${f2(Math.max(...M.DRIFT_LARGE.map(l => l[g])))}`]]; } },
  pool: { text: "遺伝子プール：配偶子の中の対立遺伝子頻度。赤は A（p）、青は a（q）で、p + q = 1。上側が精子、左側が卵。", facts: hwFacts },
  AA: { text: "優性ホモ接合体：A の精子が A の卵と出会う。p × p。", facts: hwFacts },
  Aa: { text: "ヘテロ接合体：A の精子と a の卵、または a の精子と A の卵。それぞれ pq の長方形が2つで、2pq。", facts: hwFacts },
  aa: { text: "劣性ホモ接合体：q × q。a が劣性のとき、見た目で数えられる唯一の遺伝子型なので、問題はここから始まる。", facts: hwFacts },
  humerus: { text: "上腕骨：これらの哺乳類すべてに共通する上肢の1本の骨で、肢のはたらきにかかわらず存在する。", facts: s => { const L = M.limbAt(s.c); return [['now', L.name], ['use', (L.u < 0.5 ? L.from : L.to).use]]; } },
  forearm: { text: "橈骨と尺骨：前腕の2本の骨。コウモリの翼では長く、クジラの胸びれでは短くて幅広い。", facts: s => [['now', M.limbAt(s.c).name]] },
  wrist: { text: "手根骨（手首の骨）：どの肢でも同じ位置にある。", facts: s => [['now', M.limbAt(s.c).name]] },
  digits: { text: "中手骨と指骨：5本の指。コウモリでは翼を支えるので長く広がり、ネコの足では短い。", facts: s => [['now', M.limbAt(s.c).name]] },
  membrane: { text: "細胞膜はリン脂質二重層で、すべての細胞を包む。植物細胞と細菌には、異なる材料でできた細胞壁もある。", facts: () => [['in', "3つすべて"]] },
  dna: { text: "DNAは3つすべての遺伝物質である。細菌の1本の染色体は環状で細胞質にあり、真核生物の線状の染色体は核の中にある。", facts: () => [['DNA', "3つすべて"], ['nucleus', "真核生物のみ"]] },
  organelles: { text: "ミトコンドリア：膜に包まれた細胞小器官。真核生物にはあり、細菌にはない。すべての真核生物が1つの祖先を共有する証拠である。", facts: () => [['in', "植物細胞と動物細胞"]] },
  ribo: { text: "リボソームは、すべての生きた細胞で、同じ遺伝暗号を読み取って mRNA をタンパク質に翻訳する。", facts: () => [['bacterium', `${M.CELLS.ribo[0]} shown`], ['plant', `${M.CELLS.ribo[1]} shown`], ['animal', `${M.CELLS.ribo[2]} shown`]] },
  ancestor: { text: "共通祖先とそこから分かれた系統。真核生物どうしは、細菌とよりも近い時代に共通祖先をもつ。", facts: () => [["すべてが受け継ぐ", "DNA、遺伝暗号、リボソーム、膜"]] },
  dish: { text: "寒天の培養皿。毎回、抗生物質を加えて洗い流し、生き残った細菌が再び増える。", facts: () => [['cells', `${Dr.n}`]] },
  colony: { text: "細菌。灰色の細胞は感受性で、赤い細胞は以前に突然変異で生じた抵抗性の対立遺伝子をもつ。分裂した細胞は自分の型を引き継ぐ。", facts: s => { const k = drugNow(s); return [['round', `${k}`], ['resistant', `${M.BUGS[k].n} of ${Dr.n}`], ['expected', pc(M.DRUG_F[k])]]; } },
  drug: { text: `抗生物質は毎回、感受性の細胞の${pc(Dr.kill)}を殺し、抵抗性の細胞は殺さない。選択はするが、突然変異は起こさない。`, facts: () => [['kills', `感受性の${pc(Dr.kill)}`]] },
  stem: { text: "ヒョウにつながる系統と、ほかの系統がそこから分かれた節。どの節も共通祖先である。", facts: s => [["到達した時間", `${f2(M.treeS(s.c) / M.TREE.top)}の位置`]] },
  outgroup: { text: "ナメクジウオ：背骨のない脊索動物。外群として、派生形質をもたないので、それぞれの祖先的な状態を示す。", facts: () => [["派生形質", "0 / 5"]] },
  branches: { text: "先端の分類群は、現生の生物群である。マグロとヒョウは同じだけ現代的で、系統樹が示すのは系統が分かれたのがどれだけ昔かであり、どちらが高等かではない。", facts: () => M.TAXA.slice(1).map((t, i) => [t, `5つの形質のうち${i + 1}`]) },
  traits: { text: "共有派生形質。それぞれ、それをもつ単系統群のすぐ下の枝で1回獲得された。", facts: () => M.TRAITS.map((t, i) => [t, M.TAXA.slice(i + 1).join(', ')]) },
  popA: { text: "西側の半分。東からの遺伝子流動がないので、自身の突然変異、遺伝的浮動、自然選択によって一方向に変わる（赤）。", facts: s => [['now', M.specAt(s.c).phase]] },
  popB: { text: "東側の半分。独自の方向に変わっていく（青）。", facts: s => [['now', M.specAt(s.c).phase]] },
  barrier: { text: "動物が渡れない川：遺伝子流動がない。川がなくなると2つの集団は出会うが、もう交配しない。2つの種になったのである。", facts: s => [['barrier', `${pc(M.specAt(s.c).wall)} up`], ['divergence', pc(M.specAt(s.c).div)]] },
  mono: { text: "クローンの畑：どの植物も同じ遺伝子型なので、1本を枯らす病原体は全部を枯らす。", facts: () => [['resistant', `${M.PLOT_N}のうち0`]] },
  diverse: { text: "多様な畑：遺伝子型がさまざま。抵抗性をもつもの（青）があるので、集団は立ち枯れ病を生き延びる。", facts: () => [['resistant', `${M.RESIST_N} of ${M.PLOT_N}`]] },
  blight: { text: "病原体の前線。抵抗性の対立遺伝子をもたない植物だけを枯らす。", facts: s => [["野原全体で", pc(M.clamp01(M.blightAt(s.c).front))]] },
  ocean: { text: "沸騰フラスコは初期の海を表した。加熱すると水蒸気が気体のフラスコに送られた。", facts: () => [['contents', 'water']] },
  atmosphere: { text: "気体のフラスコ：メタン、アンモニア、水素と水蒸気で、還元的な大気。電極間の放電が、雷のようにエネルギーを与えた。", facts: () => [['gases', "CH₄、NH₃、H₂、H₂O"], ['energy', "放電"]] },
  condenser: { text: "冷却器が気体を冷やし、水と新しくできた分子が雨のように液体となって戻った。", facts: () => [['role', 'cooling']] },
  trap: { text: "ここで試料を採取しました。試料には、開始時には存在しなかったアミノ酸などの有機化合物が含まれていました。", facts: () => [['found', "アミノ酸"]] },
  molecules: { text: "分子が循環しています。灰色：最初の気体と水。赤：放電で生じ、水中へ運ばれた有機分子。", facts: () => [['experiment', `${M.ORIGIN.year}`]] },
};
