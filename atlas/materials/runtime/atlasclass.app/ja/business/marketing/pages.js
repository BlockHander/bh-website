// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; every business in it is hypothetical except New Coke.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pct } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const list = a => a.length < 3 ? a.join(' and ') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
const cam = (key, { x = 0, y = 1, z = 0, az = 0, el = 24, dist = 34 } = {}) => ({ target: [ST[key] + x, y, z], az, el, dist });

const segTable = tbl(['', ...M.SEG_RIDE], M.SEG_AGE.map((a, i) => [a, ...M.SEG_RIDE.map((_, j) => `${M.SEGS.find(s => s.age === i && s.ride === j).n}`)]));
const cacTable = tbl(['advertising', 'marketing', 'sales', "新規顧客", 'CAC'], [[usd(M.ACQ.ads), usd(M.ACQ.marketing), usd(M.ACQ.sales), `${M.ACQ.customers}`, usd(M.CAC)]]);
const abTable = tbl(['page', 'visitors', 'orders', "注文率"], [['A', M.AB.a, M.AB.A], ['B', M.AB.b, M.AB.B]].map(([k, what, n]) => [`${k}: ${what}`, M.AB.visitors.toLocaleString('en-US'), `${n}`, pct(n / M.AB.visitors)]));
const sampTable = tbl(['', ...M.POP.map(p => p.k)], [['town', ...M.POP.map(p => `${p.n} (${pct(p.n / M.POP_N, 0)})`)], ["カフェの標本", ...M.SKEWED.map(String)], ["公平な標本", ...M.FAIR.map(String)]]);
const stratTable = tbl(['strategy', 'price', "単位あたりの利益"], M.STRATS.map(s => [s.k, usd(s.price), usd(s.price - M.UNIT)]));
const powTable = tbl(['', 'price', "販売数", 'revenue'], [['before', usd(M.POW.P0), M.POW.Q0.toLocaleString('en-US'), usd(M.REV.before)], ["値上げ後、反応が大きい顧客", usd(M.POW.P1), `${M.POW.elastic}`, usd(M.REV.elastic)], ["値上げ後、反応が小さい顧客", usd(M.POW.P1), `${M.POW.inelastic}`, usd(M.REV.inelastic)]]);
const chanTable = tbl(['channel', "メーカーの1個あたりの受取額", 'units', "メーカーの利益"], [["直接（自社のウェブサイト）", `${usd(M.DIRECT.price)} − ${usd(M.DIRECT.cost)} = ${usd(M.DIRECT_KEEP)}`, M.DIRECT.units.toLocaleString('en-US'), usd(M.DIRECT_PROFIT)], ["間接（卸売業者、小売業者）", usd(M.CHAIN[0][1]), M.INDIRECT.units.toLocaleString('en-US'), usd(M.INDIRECT_PROFIT)]]);

export const PAGES = [
  {
    kicker: "第2章", title: "マーケティング", sub: "顧客、調査、4つのP",
    body: `
      <p class="lede">毎年、企業は何千もの新製品を市場に出す。市場を席巻するものもあれば、ひっそり消えていくものもある。その違いの多くは、マーケティングにある。</p>
      <p><b>マーケティング</b>とは、顧客の問題、ニーズ、欲求を見つけ出し、製品を顧客に宣伝し、販売し、届けるために、企業が行うすべてのことだ。出発点は製品ではなく顧客：誰が買うのか、なぜ買うのか、いくらなら払うのか。</p>
      <p>この図は、中央に1人の<b>ターゲット顧客</b>を置き、そのまわりにマーケターが行う4つの決定を示す。しばしば4つのPと呼ばれるもので、<b>製品</b>（product）、その<b>価格</b>（price）、顧客がそれを手に入れる<b>流通</b>（place）、それを知らせる<b>販売促進</b>（promotion）だ。どれも、その顧客を念頭に置いて決める。</p>
      <p>この章は、コースの順序に沿って進む：顧客は誰で、どんなデータがその人たちを表すか（2.1）、顧客は何を買うかをどう決めるか（2.2）、企業は市場をどう調査して推測を検証するか（2.3）、そして4つのPを順に（2.4〜2.7）。</p>
      <p>これはAP Business with Personal Financeの第2単元で、試験の多肢選択問題の20〜30%を占める。問題には、読み取るべきデータが付いている：調査結果、売上表、グラフ、広告。</p>`,
    cam: cam('mix', { y: 0.8, el: 36, dist: 40 }), lit: 'target', look: {}, scene: 'mix',
    fig: "マーケティングミックス",
  },
  {
    kicker: '2.1', title: "顧客とそのデータ", sub: "誰に応えるか、そして知ることのリスク",
    body: `
      <p class="lede">顧客データは、マーケターが、どの顧客に応えるか、どの製品を作るか、どうすれば効果的かつ利益の出る形で売り込めるかを決める助けになる。</p>
      <p>マーケターは、2種類の特性を集める：</p>
      <ul>
        <li><b>人口統計的</b>：集団を表す測定できる特性で、${list(M.DEMO)}など。</li>
        <li><b>心理的</b>：認知や行動に関わる要因で、人々の${list(M.PSYCHO)}など。</li>
      </ul>
      <p>データは、デジタルツール（${list(M.SOURCES.filter(s => s.kind === 'digital').map(s => s.k))}）、従来型の調査（${list(M.SOURCES.filter(s => s.kind === 'traditional').map(s => s.k))}）、そしてデータを販売する他の企業から得られる。</p>
      <p>図では、顧客からそれぞれの出どころを通って、1つの保管場所に記録が流れ込む：青いタグは人口統計的、赤は心理的。</p>
      <p><b>リスク。</b>${list(M.SENSITIVE)}を集めて、まとめて、保管することは、顧客のプライバシーを侵害するおそれがある。特に、データが集められていること、どう使われるかを顧客が知らないときはそうだ。適切に守られていないデータは、<b>情報漏えい</b>で流出するおそれがある（図で赤い記録が保管場所から出ていくところ）。顧客は<b>詐欺</b>や<b>個人情報の盗用</b>にさらされる。</p>
      <p>だから企業は、データを使うメリットと、自らのリスクを比べる：顧客を失うこと、中核となる価値観に反すること、評判への傷。</p>
      <p><b>自分のお金のために：</b>購入に必要なデータだけを共有し、アカウントごとに強く異なるパスワードを使い、銀行やカードの明細に身に覚えのない請求がないか確認する。</p>`,
    cam: cam('data', { x: -1.5, y: 1.2, el: 32, dist: 64 }), lit: 'store', look: {}, scene: 'data',
    fig: "入ってくる記録、出ていく記録",
  },
  {
    kicker: '2.1', title: "セグメントとターゲット顧客", sub: "市場細分化と顧客プロファイル",
    body: `
      <p class="lede"><b>市場細分化</b>は、見込み客を、共通する人口統計的・心理的な特性によって<b>市場セグメント</b>に分ける。企業は、各グループが何を必要とし何を求めているか、そして自社の製品がどう応えられるかを見ることができる。</p>
      <p>仮定の自転車店が、${M.SEG_N}人の買い物客に調査して、年齢（人口統計的）と乗る理由（心理的）で分けた：</p>
      ${segTable}
      <p>店は<b>ターゲット顧客</b>を選ぶ。欲求、ニーズ、好みから、特定の製品を買う可能性が最も高い買い手だ。頑丈な通勤用の鍵とパンクしないタイヤなら、それは若い通勤者で、${M.SEG_N}人中${M.SEGS[M.TARGET].n}人。</p>
      <p><b>顧客プロファイル</b>は、ターゲットを人物像として表す：サンプルとなる1人の顧客を、人口統計的・心理的なデータと、その人の欲求、ニーズ、好みとともに描いた架空の説明だ。この店のプロファイルは、${M.PROFILE.age}の${M.PROFILE.name}：${list(M.PROFILE.lines)}。</p>
      <p>${M.PROFILE.name}のために製品、ブランド、価格、広告を設計するほうが、一度にみんなに訴えかけようとするより、たいていは効果的で、コストも低い。</p>`,
    cam: cam('seg', { y: 1, el: 44, dist: 52 }), lit: 'targetseg', look: {}, scene: 'seg',
    fig: "セグメントに分ける",
  },
  {
    kicker: '2.1', title: "顧客との関係", sub: "獲得コストと生涯価値",
    body: `
      <p class="lede">企業は、顧客と関係を築く。個別対応のサービス、よく買う人向けの<b>ポイント制度</b>、満足度調査などの<b>フィードバック</b>の機会によってだ。ソーシャルメディアとインターネットは、この3つをより簡単にする。</p>
      <p>強い関係は、2つの形で利益を高める。</p>
      <p><b>顧客獲得コスト（CAC）</b>が下がる。満足した顧客が新しい顧客を紹介してくれるからだ。CACは、顧客を獲得するためのマーケティング、広告、販売の総コストを、獲得した顧客の数で割ったものだ。仮定のコーヒー焙煎業者の1年：</p>
      ${cacTable}
      <p>${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = 顧客1人あたり${usd(M.CAC)}。紹介で、追加コストなしにさらに${M.ACQ.referred}人が来れば、CACは${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}に下がる。</p>
      <p><b>生涯価値</b>は上がる：顧客が、時間をかけて企業の製品に使うと見込まれる額だ。満足した顧客は<b>ブランドへの忠誠心</b>が高く、また買う。月に${usd(M.LTV.bag)}の袋を買う顧客は、年${usd(M.YEAR_SPEND)}を使う。${M.LTV.loyal}年続ければ生涯価値は${usd(M.LTV_LOYAL)}、${M.LTV.once}でやめれば${usd(M.LTV_ONCE)}だ。</p>
      <p>図は、その両方を描く：新規顧客で分けられるコストの棒と、年ごとに増えていく各顧客の支出。赤がロイヤルな顧客、青が1回だけの買い手だ。</p>`,
    cam: cam('cac', { x: -2, y: 0.6, el: 4, dist: 68 }), lit: 'loyal', look: {}, scene: 'cac',
    fig: "獲得にかかるコスト、維持して得る価値",
  },
  {
    kicker: '2.2', title: "消費者はどう決めるか", sub: "合理的な購買と習慣的な購買、そしてそれを形づくるもの",
    body: `
      <p class="lede">消費者は、基本的なニーズと欲求を満たすために、財やサービスを買う。競合する製品が同じニーズに応えるとき、選択は${list(M.RIVAL_BY)}で決まる。</p>
      <p>一部の決定、特に住宅の購入のような重大なものは、<b>合理的なプロセス</b>に従う：${list(M.RATIONAL)}。それを体系的に行う。買い手のニーズと欲求に最も合う製品が見つかるが、コストもかかる。何より情報収集に時間がかかる。通勤途中のコーヒーのような、より小さな決定の多くは、<b>習慣的</b>、つまりいつもの流れだ。図では、買い手は家には長い道を、コーヒーには短い道を通る。</p>
      <p>あらゆる購買を形づくる4種類の要因があり、買い手に向かう矢印がそれだ：</p>
      <ul>${M.INFLUENCES.map(f => `<li><b>${cap(f.k)}</b>（${f.eg}）は、${f.how}を形づくる。</li>`).join('')}</ul>
      <p>予算が限られている（個人的）買い物客が、友人の助言を信頼して（社会的）も、その日棚にあるのがそれだけだった（状況的）ために、慣れ親しんだブランド（学習、心理的要因）を買うことがある。</p>`,
    cam: cam('decide', { y: 1, el: 34, dist: 64 }), lit: 'buyer', look: {}, scene: 'decide',
    fig: "長い道、短い道",
  },
  {
    kicker: '2.2', title: "購買パターン", sub: "法律と技術がそれをどう変えるか",
    body: `
      <p class="lede"><b>購買パターン</b>とは、消費者がふだん買い物をする流れのことで、購入の<b>タイミング</b>、<b>頻度</b>、<b>数量</b>で表される。</p>
      <p>パターンは、人が住み、働く場所、所得、家族や友人のパターンによって決まる。図は、仮定の1世帯を${M.WEEKS}週間追う：1つの点が1回の購入で、その大きさがパックの数だ。</p>
      <p><b>技術</b>とイノベーションは、新しい製品と新しい買い方を手の届くものにする。${M.EVENTS[0][1]}と、世帯は、店で毎週1パックの買い方から、オンラインで隔週に2パックの買い方に切り替える：タイミング、頻度、数量が新しくなる。もっと大きなスケールでは、1990年代のインターネットと2010年代のスマートフォンが、人々の買い物、情報探し、娯楽探しの仕方を変えた。</p>
      <p><b>法律</b>は、消費者が何を、いつ、どこで買えるかを規制する。<b>消費者保護法</b>は、人々が詐欺的な製品や危険な製品を避ける助けになる。${M.EVENTS[1][1]}と、世帯は<b>代替品</b>に向かう：法的な制限は、しばしば代替製品を生む。消費者が、同じニーズと欲求を満たす新しい方法を見つけるからだ。</p>`,
    cam: cam('pattern', { x: -1.2, y: 0.2, el: 4, dist: 62 }), lit: 'buys', look: {}, scene: 'pattern',
    fig: "12週間の購買",
  },
  {
    kicker: '2.2', title: "影響力の原理", sub: "チャルディーニの7つと、それに基づく戦術",
    body: `
      <p class="lede">心理学者のロバート・チャルディーニは、<b>影響力の原理</b>を示した：人が頼みごとに応じてしまう心理的な要因だ。マーケターは、それを土台に販売戦術を組み立てる。</p>
      ${tbl(['principle', "人は…しがち", "マーケターの戦術"], M.CIALDINI.map(p => [`<b>${p.k}</b>`, p.rule, p.tactic]))}
      <p>試験では、戦術から原理を答える。「ラストチャンス」のバナーは希少性であって、社会的証明ではない。歯科医が歯みがき粉を勧めるのは権威であって、好意ではない。図では、1度に1つの原理が光る。</p>
      <p><b>買い手として</b>は、同じリストが防御になる：緊急性、無料のプレゼント、5つ星レビューの山は、決定を急がせるように作られている。競合する製品の価格と特徴を落ち着いて比べるのは、2.2の合理的なプロセスだ。</p>`,
    cam: cam('cialdini', { y: 1, el: 32, dist: 50 }), lit: 'principles', look: {}, scene: 'cialdini',
    fig: "7つのてこ",
  },
  {
    kicker: '2.3', title: "企業が市場調査をする理由", sub: "望ましい、実現可能、事業として成り立つ",
    body: `
      <p class="lede"><b>市場調査</b>は、市場、製品、顧客の行動についての詳しい情報を集めて、マーケティングの決定の指針にするものだ。</p>
      <p>調査者は、2種類のデータを集める：</p>
      <ul>
        <li><b>定量的</b>：測定して分析できる数字。いくつ、いくら、どれくらいの頻度かに答える：仮定のボトルメーカーの調査では、買い物客の${pct(M.QUANT.share, 0)}が、より軽いボトルにはもっと払うと答えた。</li>
        <li><b>定性的</b>：言葉や画像による記述。なぜ、どのようにかに答える：同じ買い物客の1人は、「${M.QUANT.quote}」と書いた。</li>
      </ul>
      <p><b>新製品</b>に本格的な資源をつぎ込む前に、企業は調査を使って、図の3つの円にあたる3つのことを確かめる：</p>
      <ul>${M.DFV.map(d => `<li><b>${cap(d.k)}</b>: ${d.test}.</li>`).join('')}</ul>
      <p>発売する価値のある製品は、3つがすべて重なるところにある。顧客が気に入っても、作るコストが顧客の払える額を超えるガジェットは、望ましく実現可能だが、事業としては成り立たない。</p>
      <p><b>既存の製品</b>を持つ企業も調査する：顧客の変わりゆくニーズと欲求を追い、イノベーションの機会を見つけ、<b>市場シェア</b>を維持または拡大する方法を計画するためだ。</p>`,
    cam: cam('dfv', { y: 0.6, el: 52, dist: 44 }), lit: 'overlap', look: {}, scene: 'dfv',
    fig: "3つが重なるところ",
  },
  {
    kicker: '2.3', title: "仮説の検証", sub: "二次調査と一次調査",
    body: `
      <p class="lede">企業は、顧客、競合他社、<b>PESTEL</b>の要因を含む市場の全体像について、2種類の調査から学ぶ。</p>
      <p><b>二次情報源の調査</b>は、他の人がすでに公表した情報を集める：政府、商業、学術の刊行物とデータベース。市場の規模（金額と顧客数）、トレンド、セグメント、顧客の決定を左右するもの、そして競合他社の詳細を網羅する。大がかりな一次調査より安いので、企業はたいてい、ここから始めて製品が事業として成り立つ可能性を判断する。</p>
      <p><b>一次情報源の調査</b>は、<b>ビジネス仮説</b>を検証するために新しいデータを集める：顧客、製品、市場についての仮定で、企業が行動方針を決める前に検証される。方法は、必要なデータによって決まる：</p>
      <ul>
        <li><b>アンケート調査</b>：集団の意見を反映した、大量の定量的データ。</li>
        <li><b>フォーカスグループ</b>と1対1の<b>インタビュー</b>：熱心な少数の顧客からの、深い定性的データで、追加の質問もできる。</li>
        <li><b>実験</b>と<b>観察</b>：顧客が言うことではなく、することを、管理された環境または自然な環境で見る。</li>
        <li><b>A/Bテスト</b>は実験の一種：事業として成り立つ2つの案に対する、実際の顧客の反応。</li>
      </ul>
      <p>仮定のオンラインストアは、割引より送料無料のほうがよく売れると推測し、訪問者の半分ずつに、チェックアウトページの各バージョンを見せた：</p>
      ${abTable}
      <p>バージョンBは訪問者の${pct(M.AB_RATE.B)}が購入に至り、Aは${pct(M.AB_RATE.A)}だった：証拠は仮説を支持している。</p>`,
    cam: cam('research', { x: -1, y: 0.8, el: 30, dist: 68 }), lit: 'abbars', look: {}, scene: 'research',
    fig: "6つの尋ね方",
  },
  {
    kicker: '2.3', title: "偏ったデータ", sub: "標本、中立的な質問、調査の限界",
    body: `
      <p class="lede">調査が役に立つのは、データが、企業が関心を持つ人々を反映している場合だけだ。2つのことがデータを偏らせる。</p>
      <p><b>標本。</b>標本は、十分に大きく、調べる集団と同じ構成でなければならない。仮定のジュースバーの町には、常連客が${M.POP_N}人いる。図の最初の標本である、キャンパスのカフェで${M.SAMPLE}人に調査すると、ほとんど学生ばかりになる。${M.SAMPLE}人の公平な標本は、各グループを比率に応じて選ぶ：</p>
      ${sampTable}
      <p><b>質問。</b>中立的な言い方は、回答者を特定の答えに誘導するのを避ける。「${M.LEADING.bad}」は「はい」を誘う。「${M.LEADING.good}」は誘わない。</p>
      <p><b>よい調査でも、見落とすことがある。</b>${M.NEWCOKE.year}、コカ・コーラは、大規模なブラインドテイスト調査で勝った、より甘い処方に自社の処方を置き換えた。多くの顧客は激怒した：調査が測ったのは一口の味であって、慣れ親しんだブランドへの愛着ではなかったのだ。${M.NEWCOKE.year}年7月、変更から3か月もたたないうちに、元の味がCoca-Cola Classicとして戻ってきた。</p>
      <p>企業は、顧客や市場がどう反応するかを、いつも予測できるわけではない。限られた、はっきりしない、矛盾したデータをもとに、イノベーションを起こし、行動しなければならないことも多く、テストを続ける必要がある。</p>`,
    cam: cam('bias', { x: -2.4, y: 0.8, el: 36, dist: 76 }), lit: 'sample', look: {}, scene: 'bias',
    fig: "町と同じ構成の標本",
  },
  {
    kicker: '2.3', title: "データの視覚化", sub: "主張に合ったグラフ",
    body: `
      <p class="lede">グラフは、利害関係者が調査データのパターン、トレンド、洞察を見て、証拠に基づく決定を下す助けになる。企業は、主張を最もよく示すグラフを選ぶ。</p>
      <p>図は、仮定の1つのジュース市場を4通りで示す：</p>
      <ul>${M.VIZ.map(v => `<li><b>${cap(v.k)}</b>：${v.shows}。ここでは、${v.what}。</li>`).join('')}</ul>
      <p>それぞれを、何を示せるかという点で読む。棒グラフは、昨年Citrus Co.の売上が最も多く${usd(M.RIVALS[0][1] * 1000)}だったことを示す。積み上げ棒グラフは、自社の売上合計が${usd(M.LINE_TOT[0] * 1000)}から${usd(M.LINE_TOT.at(-1) * 1000)}に増え、スムージーが${usd(M.LINES[1][1][0] * 1000)}から${usd(M.LINES[1][1].at(-1) * 1000)}へと最も速く伸びたことを示す。折れ線グラフは、顧客数が毎年増え、${M.CUSTOMERS[0].toLocaleString('en-US')}から${M.CUSTOMERS.at(-1).toLocaleString('en-US')}になったことを示す。円グラフは、自社の市場シェアを示す：${usd(M.RIVAL_TOT * 1000)}のうち${usd(M.RIVALS[1][1] * 1000)}で、${pct(M.SHARE[1][1])}。</p>
      <p>円グラフは時間にともなう変化を示せず、折れ線グラフは、1年の4つの事業を比べるには向かない。</p>`,
    cam: cam('viz', { x: -1.8, y: -1.8, el: 4, dist: 74 }), lit: 'stacked', look: {}, scene: 'viz',
    fig: "1つの市場、4つのグラフ",
  },
  {
    kicker: '2.4', title: "製品開発", sub: "アイデアから発売までの6つの段階",
    body: `
      <p class="lede"><b>製品開発</b>は、調査と反復によって製品を作ったり改良したりするもので、ふつう6つの段階で進む。それが図の台座だ。</p>
      <ol>
        <li><b>アイデア創出</b>：市場調査、技術の研究開発（R&amp;D）、ブレインストーミングを通じて、新しい製品や改良した製品のアイデアを出す。</li>
        <li><b>検証</b>：潜在的な顧客でアイデアを試す。多くは<b>MVP（実用最小限の製品）</b>を使い、これは、製品が<b>プロダクト・マーケット・フィット</b>（利益を出すのに十分な大きさの顧客の需要）に達するかを知るために作る基本的なバージョンだ。</li>
        <li><b>設計</b>：材料を調達し、<b>試作品</b>を作り、生産と配送のコストを見積もり、主要な特徴を決める：機能（どう動くか）、ユーザー体験、大きさ、色、品質。試作品へのフィードバックは、誰が買いそうか、特徴にどう反応するかを示す。</li>
        <li><b>メッセージング</b>：マーケティング戦略の全体。<b>価値提案</b>は、調査に基づいて、その製品が誰に役立ち、どんな問題やニーズに応え、代替品よりどこが優れているかを述べる。<b>製品のポジショニング</b>は、競合と比べて顧客がその製品をどう見るかを形づくる。</li>
        <li><b>生産</b>：設計のフィードバックを使って作る。生産工程とサプライチェーンを定め、生産量を需要に合わせる。</li>
        <li><b>発売</b>：注文を受け、最終的な製品を流通させ、ターゲットのセグメントに売り込む。</li>
      </ol>`,
    cam: cam('dev', { x: 0.8, y: 1, el: 30, dist: 66 }), lit: 'mvp', look: {}, scene: 'dev',
    fig: "6つの段階",
  },
  {
    kicker: '2.4', title: "ブランドと製品ライフサイクル", sub: "アイデンティティ、汎用品、各段階のマーケティング",
    body: `
      <p class="lede"><b>ブランディング</b>は、企業や製品のアイデンティティ、つまり<b>ブランド</b>をつくる：競合と区別し、認知を高め、ロイヤルティを築く。</p>
      <p>ブランドのアイデンティティは、企業のビジョンや製品の価値提案から生まれる：スピードを約束する配送サービスなら、動きを感じさせる名前とロゴを選ぶかもしれない。それは、名前、考え方、用語、シンボル、デザインによって運ばれ、しばしば<b>商標</b>として保護される。ブランドよりも節約を大事にする顧客もいるので、企業は<b>汎用品</b>も売る：図の棚では、ブランド品の${usd(M.BRAND.brand)}に対して${usd(M.BRAND.generic)}だ。</p>
      <p><b>製品ライフサイクル</b>は、顧客の需要が変わるのにともなって、開発が終わる導入から衰退までの製品の歩みをたどる。各段階で、マーケティングは競合に対応し、市場シェアを維持または拡大するために変わっていく：</p>
      ${tbl(['stage', 'sales', "マーケティングの重点"], M.PHASES.map(p => [`<b>${p.k}</b>`, p.sales, p.focus]))}
      <p>成長期には、売上が加速しながら増え、生産が増加し、競合が参入する。成熟期には、市場が飽和し、企業は自社のシェアを守る。衰退期には、顧客は競合製品や新しい代替品に移る。</p>`,
    cam: cam('plc', { x: -0.3, y: 0.6, el: 6, dist: 82 }), lit: 'cycle', look: {}, scene: 'plc',
    fig: "上昇、横ばい、衰退",
  },
  {
    kicker: '2.5', title: "価格戦略", sub: "コスト、価値、競合、浸透",
    body: `
      <p class="lede"><b>価格戦略</b>は、いくらに設定するかを決める。適切な価格は、企業の事業継続性にとって重要だ：顧客を引きつけて引き留め、売上と利益を生む。</p>
      <p>どの戦略も、製品を生産し流通させる<b>単位あたりコスト</b>から始まる。低い価格で市場シェアを獲得できることもあるが、価格が単位あたりコストと同じかそれ以下なら、その製品は利益が出ない。仮定の水筒は、1個あたり${usd(M.UNIT)}のコストがかかる：</p>
      ${stratTable}
      <ul>
        <li><b>コストベースの価格設定</b>は、顧客が感じる価値や競合の価格を考えずに、選んだ単位あたりの利益（価格から単位あたりコストを引いたもの）が得られるように価格を決める。建設業者のように、説明できる明確な単位あたりコストがある企業に向いている。</li>
        <li><b>競争ベースの価格設定</b>は、競合の価格に合わせて価格を決める（価格の追随）。自社の製品がよく差別化されていると考える企業は、プレミアムをつけることがある。そうでない企業は、単位あたりの利益を犠牲にしてシェアを獲得するために、競合と同じか安い価格にするかもしれない。</li>
        <li><b>バリューベースの価格設定</b>は、顧客がその製品にどれだけの価値があると思うかで価格を決める。大きく差別化された製品や、他にない価値をもつ製品が、最もよく使う。</li>
        <li><b>浸透価格</b>は、単位あたりコストを下回ることもある低い価格を設定して、後で引き上げる（ここでは${usd(M.PEN.later)}に）計画だ。価格に敏感な顧客を競合から引き寄せ、市場シェアを素早く伸ばす。</li>
      </ul>`,
    cam: cam('price', { x: 1, y: 0.6, el: 4, dist: 52 }), lit: 'pricebar', look: {}, scene: 'price',
    fig: "4つの価格、1つのコスト",
  },
  {
    kicker: '2.5', title: "価格決定力と法律", sub: "反応する顧客と、違法なこと",
    body: `
      <p class="lede"><b>価格決定力</b>とは、市場シェアを失う危険を冒さずに値上げできる力のことだ。</p>
      <p>差別化がほとんどなく競争が激しい市場の企業は、それをほとんど持たず、価格をできるだけ低く保たなければならないこともある。競争が穏やかな市場の企業や、大きく差別化された製品を持つ企業は、より多く持ち、より利益の出る価格を設定できる。</p>
      <p>価格決定力は、顧客が価格にどれだけ強く反応するかにも左右され、それは<b>需要の価格弾力性</b>で測られる。需要が弾力的（反応が大きい）なら、値上げは、顧客の購入が大きく減るので売上を減らすことがある。値下げは販売数を増やすかもしれないが、価格が下がった分を埋め合わせるほどではない。需要が非弾力的（反応が小さい）なら、企業はより安心して値上げできる。仮定の2つの売り手が、同じ価格を10%引き上げる：</p>
      ${powTable}
      <p>売上は価格 × 販売数：図の長方形だ。反応が大きい顧客の売り手は${usd(M.REV.before - M.REV.elastic)}を失い、もう一方は${usd(M.REV.inelastic - M.REV.before)}を得る。（試験では、弾力性の計算は求められない。）</p>
      <p><b>法律は価格決定力を制限する：</b></p>
      <ul>${M.LAWS.map(l => `<li><b>${cap(l.k)}</b>、つまり${l.what}ことは、${l.when}。</li>`).join('')}</ul>`,
    cam: cam('power', { y: 0.6, el: 4, dist: 62 }), lit: 'revel', look: {}, scene: 'power',
    fig: "同じ値上げ、2つの答え",
  },
  {
    kicker: '2.6', title: "流通とチャネル", sub: "直接と間接、そして選び方",
    body: `
      <p class="lede"><b>流通</b>（place）とは、顧客が製品をどこで、どのように手に入れるかのことだ：小売店、自社の店舗、会員制クラブ、またはオンライン。</p>
      <p>流通は、企業の<b>マーケティングチャネル</b>（または流通チャネル）によって決まる。これはサプライチェーンの最終段階で、完成した製品を最終顧客に届けるために必要なすべての人と企業のことだ。消費者向けの製品は、ウェブサイトや小売店のような<b>B2C（企業から消費者へ）</b>チャネルを通り、法人向けの製品は、産業用ディストリビューターのような<b>B2B（企業から企業へ）</b>チャネルを通る。処方薬や、健康や安全のリスクがある製品のように、法律により特定のチャネルを通さなければならない製品もある。</p>
      <p><b>直接チャネル</b>は、仲介者なしで企業と顧客をつなぐ。<b>間接チャネル</b>は、<b>卸売業者</b>や<b>小売業者</b>などの仲介者を通り、それぞれが安く買って高く売る。仮定のバックパックメーカーが、${usd(M.MAKE)}で作った${usd(M.CHAIN.at(-1)[1])}のバックパックを売る：</p>
      ${chanTable}
      <p>企業は、各チャネルのコストと見込める利益、それが顧客に与える体験、ターゲット顧客に届くかどうかを比べて選ぶ。直接チャネルは、価格と顧客体験のコントロールを保てるが、立ち上げに費用がかかり、届く人数が少なく、販売と流通の専門知識が必要になることがある。間接チャネルは、パートナーの専門知識とネットワークを借りることで、コストを抑え、より多くの顧客に届くが、ディストリビューターや棚のスペースをすでに競合が握っていることもある。</p>`,
    cam: cam('place', { y: 0.8, el: 32, dist: 66 }), lit: 'indirect', look: {}, scene: 'place',
    fig: "顧客への2つの道",
  },
  {
    kicker: '2.7', title: "販売促進", sub: "プロモーションミックスとデジタルマーケティング",
    body: `
      <p class="lede"><b>マーケティングキャンペーン</b>は、<b>プロモーションミックス</b>の5つの手段の一部またはすべてを使って、製品を宣伝する、まとまった取り組みだ。どの手段も、製品を差別化し、ブランドへの忠誠心を築き、売上と収益を高めるメッセージを伝える。</p>
      ${tbl(['tool', "例", "選ぶ理由"], M.TOOLS.map(t => [`<b>${t.k}</b>`, t.eg, t.when]))}
      <p>手段は、顧客がどう決めるかに合わせる。重大な購入には、詳しい対面のやりとりが必要なこともある：<b>セールストーク</b>は、製品の価値提案を述べる短いプレゼンテーションだ。日常的な購入は、マスメディアの広告やチラシで決まることもある。</p>
      <p><b>デジタルマーケティング</b>は、インターネットとデジタルツール（${list(M.DIGITAL)}）を使って、顧客とつながり、顧客に応える。21世紀の初め、企業はマーケティング予算を、新聞、雑誌、ラジオ、テレビの広告から、デジタルツールへ移した。デジタルなら、世界中のオーディエンスや絞り込んだセグメントに、より個別化した形で、低いコストで届けられる。</p>
      <p>また、<b>ビッグデータ</b>も集まる：顧客がどう反応するか、何をきっかけに買う可能性が高まるか。仮定の${M.EMAIL.sent.toLocaleString('en-US')}人の顧客へのメールは、開封${M.EMAIL.opened.toLocaleString('en-US')}件、クリック${M.EMAIL.clicked}件、注文${M.EMAIL.bought}件と報告してくる。人的販売でも小さな規模ならこれはできたが、テレビ広告や屋外広告では決してできなかった。</p>`,
    cam: cam('promo', { y: 1, el: 32, dist: 66 }), lit: 'tools', look: {}, scene: 'promo',
    fig: "顧客に届く5つの方法",
  },
];

// ---------- breakdowns: one per assembly ----------
const dat = s => M.dataNow(M.clk(s));
export const PLATES = {
  target: { text: "ターゲット顧客：マーケティングミックスのすべてが、この買い手を中心に設計される。", facts: () => [['decisions', M.MIX.map(m => m.k).join(', ')]] },
  mix: { text: "4つのP。それぞれが、ターゲット顧客を念頭に置いて行う決定の集まり。", facts: s => { const m = M.MIX[M.mixNow(M.clk(s)).k]; return [['now', m.k], ['decides', m.what], ['topic', m.topic]]; } },
  customers: { text: "顧客。それぞれが、人口統計的・心理的な特性の記録。", facts: () => [['demographic', M.DEMO.join(', ')], ['psychographic', M.PSYCHO.join(', ')]] },
  sources: { text: "顧客データの出どころ：デジタルツール、従来型の調査、データを販売する他の企業。", facts: s => [['now', dat(s).src.k], ['kind', dat(s).src.kind]] },
  store: { text: "企業が持つ顧客データの保管場所。守られていればマーケティングの指針になり、守られていなければ情報漏えいで流出しうる。", facts: s => [['state', dat(s).leak > 0.05 ? "漏えい：記録が流れ出る" : 'collecting']] },
  leak: { text: "情報漏えい：守られていない保管場所から記録が持ち出され、詐欺や個人情報の盗用にさらされる。", facts: () => [["危険にさらされる", M.SENSITIVE.join(', ')]] },
  shoppers: { text: `自転車店が調査した${M.SEG_N}人の買い物客を、年齢（人口統計的）と乗る理由（心理的）で分類。`, facts: () => M.SEGS.map(x => [`${M.SEG_AGE[x.age]}, ${M.SEG_RIDE[x.ride]}`, `${x.n}`]) },
  targetseg: { text: "ターゲットのセグメント：通勤用の鍵とタイヤを買う可能性が最も高い買い物客。", facts: () => [['segment', `${M.SEG_AGE[0]}, ${M.SEG_RIDE[0]}`], ['size', `${M.SEGS[M.TARGET].n} of ${M.SEG_N}`]] },
  profile: { text: "顧客プロファイル：ターゲットのセグメントを代表する、架空のサンプル顧客。", facts: () => [['name', `${M.PROFILE.name}, ${M.PROFILE.age}`], ...M.PROFILE.lines.map((l, i) => [i ? '' : 'notes', l])] },
  costs: { text: "その年の顧客獲得コスト：広告、マーケティング、販売。", facts: () => [['advertising', usd(M.ACQ.ads)], ['marketing', usd(M.ACQ.marketing)], ['sales', usd(M.ACQ.sales)], ['total', usd(M.ACQ_COST)]] },
  cacline: { text: "顧客獲得コスト：獲得コストの合計 ÷ 獲得した顧客数。", facts: () => [['CAC', `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)}`], ["紹介ありの場合", `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}`]] },
  loyal: { text: `ロイヤルな顧客の年ごとの支出：${M.LTV.loyal}年間、年${usd(M.YEAR_SPEND)}。`, facts: s => { const t = M.ltvT(M.clk(s)); return [['year', t.toFixed(1)], ["これまでの支出", usd(Math.round(M.spendAt(t, M.LTV.loyal)))], ["生涯価値", usd(M.LTV_LOYAL)]]; } },
  once: { text: "1回だけの顧客で、最初の1年の後に去る。", facts: () => [["生涯価値", usd(M.LTV_ONCE)]] },
  buyer: { text: "決めようとする消費者：大きな購入は体系的に、小さな購入は習慣で。", facts: s => { const d = M.decideNow(M.clk(s)); return [['now', d.half ? "コーヒー：習慣的" : "家：合理的"]]; } },
  rational: { text: "合理的なプロセス：体系的で、ニーズによく合うが、時間がかかる。", facts: () => M.RATIONAL.map((r, i) => [`${i + 1}`, r]) },
  habit: { text: "習慣的な購入：1つのステップで、探さない。", facts: () => [['e.g.', "通勤途中のコーヒー"]] },
  influences: { text: "消費者が何を買うかを形づくる4種類の要因。", facts: s => { const f = M.INFLUENCES[M.decideNow(M.clk(s)).inf.k]; return [['now', f.k], ["たとえば", f.eg], ['shape', f.how]]; } },
  buys: { text: "各購入：その週（タイミング）、どれくらいの頻度か（頻度）、その大きさ（数量）。", facts: s => { const w = M.weekAt(M.clk(s)); return [['week', `${Math.min(M.WEEKS, Math.max(1, Math.round(w)))}`], ['buying', M.ROWS[M.stretch(w)]]]; } },
  events: { text: "2つの外からの変化：新しい技術、そして新しい法律。", facts: () => M.EVENTS.map(e => [e[2], e[1]]) },
  principles: { text: "チャルディーニの7つの影響力の原理。", facts: s => { const p = M.CIALDINI[M.cialNow(M.clk(s)).k]; return [['principle', p.k], ['people', p.rule], ['tactic', p.tactic]]; } },
  shopper: { text: "戦術が狙う消費者。", facts: () => [] },
  circles: { text: "新製品の3つのテスト。", facts: () => M.DFV.map(d => [d.k, d.test]) },
  overlap: { text: "発売する価値のある製品：望ましく、実現可能で、事業として成り立つ、すべてを同時に満たす。", facts: () => [] },
  secondary: { text: "二次情報源：政府、商業、学術の刊行物とデータベース。", facts: () => [['gives', "市場の規模、トレンド、セグメント、競合"], ['cost', "一次調査より安い"]] },
  methods: { text: "一次調査の方法を、得られるデータで配置したもの：意見か行動か、少数を深くか、多数か。", facts: s => { const m = M.METHODS[M.methNow(M.clk(s)).k]; return [['method', m.k], ['gives', m.data]]; } },
  hyp: { text: "仮説：送料無料（B）は、割引（A）よりよく売れる。", facts: () => [["検証方法", "A/Bテスト"]] },
  abbars: { text: "A/Bテスト：訪問者の半分ずつに各バージョンを見せる。", facts: () => [['A', `${M.AB.visitors}のうち${M.AB.A}で${pct(M.AB_RATE.A)}`], ['B', `${M.AB.visitors}のうち${M.AB.B}で${pct(M.AB_RATE.B)}`]] },
  town: { text: `町の${M.POP_N}人の顧客：${M.POP.map(p => `${p.n} ${p.k}`).join(', ')}。`, facts: () => M.POP.map(p => [p.k, pct(p.n / M.POP_N, 0)]) },
  sample: { text: "10人の標本：最初は1つのカフェから（偏っている）、次に比率に応じて（公平）。", facts: s => { const h = M.sampNow(M.clk(s)).half, v = h ? M.FAIR : M.SKEWED; return [['sample', h ? 'fair' : 'café'], ...M.POP.map((p, i) => [p.k, `${v[i]}`])]; } },
  bar: { text: M.VIZ[0].what, facts: () => M.RIVALS.map(([k, v]) => [k, usd(v * 1000)]) },
  stacked: { text: M.VIZ[1].what, facts: () => M.YEARS.map((y, i) => [`${y}`, `${M.LINES.map(([k, v]) => `${k} ${v[i]}`).join(', ')}：${M.LINE_TOT[i]}千`]) },
  line: { text: M.VIZ[2].what, facts: () => M.YEARS.map((y, i) => [`${y}`, M.CUSTOMERS[i].toLocaleString('en-US')]) },
  pie: { text: M.VIZ[3].what, facts: () => M.SHARE.map(([k, v]) => [k, pct(v)]) },
  stages: { text: "製品開発の典型的な6つの段階。", facts: s => { const t = M.STAGES[M.devNow(M.clk(s)).k]; return [['stage', t.k], ['focus', t.focus]]; } },
  mvp: { text: "形になっていく製品：検証ではMVP、設計では試作品、生産では完成品。", facts: s => [['stage', M.STAGES[M.devNow(M.clk(s)).k].k]] },
  cycle: { text: "製品ライフサイクルを通した売上（仮定、年あたり千個）。", facts: s => { const t = M.plcT(M.clk(s)), p = M.phaseAt(t); return [['year', t.toFixed(1)], ['sales', `${Math.round(M.sales(t))} thousand`], ['stage', p.k], ['focus', p.focus]]; } },
  brand: { text: "ブランド：製品を区別し、ロイヤルティを築く名前とシンボル。", facts: () => [['price', usd(M.BRAND.brand)]] },
  generic: { text: "汎用品：ブランドのない同じ種類の製品で、節約を第一に考える顧客向け。", facts: () => [['price', usd(M.BRAND.generic)], ['saves', usd(M.SAVE)]] },
  unitcost: { text: "ボトル1本を生産し流通させる単位あたりコスト。これと同じかそれ以下の価格では、利益が出ない。", facts: () => [["単位あたりコスト", usd(M.UNIT)]] },
  pricebar: { text: "各戦略が決める価格：コストの線より上の赤は単位あたりの利益、下は損失。", facts: s => { const t = M.STRATS[M.priceNow(M.clk(s)).k]; return [['strategy', t.k], ["確定した時期", t.why], ['price', usd(t.price)], ["単位あたりの利益", usd(t.price - M.UNIT)]]; } },
  revel: { text: "顧客が反応しやすい（弾力的）場合の、値上げ前（灰色）と10%値上げ後の売上。", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.elastic)]] },
  revin: { text: "顧客が反応しにくい（非弾力的）場合の、同じ値上げ。", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.inelastic)]] },
  maker: { text: `メーカー：バックパック1個を作るのに${usd(M.MAKE)}。`, facts: () => [["直接の利益", usd(M.DIRECT_PROFIT)], ["間接の利益", usd(M.INDIRECT_PROFIT)]] },
  direct: { text: "直接チャネル：メーカー自身のウェブサイトから、そのまま顧客へ。", facts: () => [['price', usd(M.DIRECT.price)], ["チャネルのコスト", `1個あたり${usd(M.DIRECT.cost)}`], ['units', M.DIRECT.units.toLocaleString('en-US')]] },
  indirect: { text: "間接チャネル：メーカーと顧客の間に、卸売業者と小売業者。", facts: () => M.CHAIN.map(([k, p]) => [`${k}で販売`, usd(p)]) },
  buyers: { text: "最終顧客。", facts: () => [] },
  launchbuyers: { text: "ターゲットのセグメント：発売した製品の最初の顧客。", facts: () => [] },
  biz: { text: "キャンペーンを行う企業。", facts: () => [] },
  tools: { text: "プロモーションミックスの5つの手段。", facts: s => { const t = M.TOOLS[M.toolNow(M.clk(s)).k]; return [['tool', t.k], ['e.g.', t.eg], ['for', t.when]]; } },
  audience: { text: "見込み客。", facts: () => [["送信したメール", M.EMAIL.sent.toLocaleString('en-US')], ['opened', M.EMAIL.opened.toLocaleString('en-US')], ['clicked', `${M.EMAIL.clicked}`], ['bought', `${M.EMAIL.bought}`]] },
};
