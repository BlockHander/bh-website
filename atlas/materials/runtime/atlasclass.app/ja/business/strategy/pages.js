// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; Juniper Coffee and all its figures are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pc } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const F0 = M.FIN[0], F1 = M.FIN[1];
const finTable = tbl(['', F0.yr, F1.yr], [
  ['revenue', usd(F0.rev), usd(F1.rev)],
  ["売上原価（COGS）", usd(F0.cogs), usd(F1.cogs)],
  ["<b>売上総利益</b>", usd(F0.gp), usd(F1.gp)],
  ["売上総利益率", pc(F0.gpm), pc(F1.gpm)],
  ["営業費用", usd(F0.opex), usd(F1.opex)],
  ["<b>営業利益</b>", usd(F0.op), usd(F1.op)],
  ["営業利益率", pc(F0.opm), pc(F1.opm)],
  ["キャッシュフロー（現金の増減）", `+${usd(F0.cash)}`, `−${usd(-F1.cash)}`],
]);
const benchTable = tbl(['KPI', "今年", "昨年", 'industry'], M.BENCH.map(b => [b.k, b.fmt(b.v), b.fmt(b.last), b.fmt(b.ind)]));
const payTable = tbl(['scheme', "報酬の決め方", `${M.CROSS}単位での支払い`], [
  ["時給", `時給$${M.PAY.wage} × ${M.PAY.hours}時間`, usd(M.payHourly())],
  ["年俸", `年${usd(M.PAY.salary)} ÷ ${M.PAY.weeks}週`, usd(M.paySalary())],
  ["出来高給", `1個つくるごとに$${M.PAY.piece}`, usd(M.payPiece(M.CROSS))],
  ['commission', `基本給$${M.PAY.base} + 1個売るごとに$${M.PAY.comm}`, usd(M.payComm(M.CROSS))],
]);
const compTable = tbl(['', "1年"], [...M.COMP.map(c => [c.k, usd(c.v)]), ["<b>報酬総額</b>", `<b>${usd(M.COMP_TOTAL)}</b>`]]);
const roiTable = tbl(['', "投資の費用", "年間の追加利益", 'ROI'], M.ALT.map(a => [`<b>${a.k}</b>: ${a.name}`, usd(a.cost), usd(a.profit), pc(a.roi)]));
const matTable = tbl(['criterion', 'weight', "A：カフェ", "B：アプリ"], [...M.CRIT.map((c, i) => [c, M.W0[i].toFixed(1), `${M.SCORE.A[i]}`, `${M.SCORE.B[i]}`]),
  ["<b>重みつき合計</b>", '1.0', `<b>${M.TOT0.A.toFixed(1)}</b>`, `<b>${M.TOT0.B.toFixed(1)}</b>`]]);
const forceTable = tbl(['force', "強いのは", "弱いのは"], M.FORCES.map(f => [f.k, f.strong, f.weak]));
const swotTable = tbl(['', 'helpful', 'harmful'], [
  ["<b>内部</b>", `<b>強み</b>：${M.SWOT.filter(f => f.q === 0).map(f => f.k).join('; ')}`, `<b>弱み</b>：${M.SWOT.filter(f => f.q === 1).map(f => f.k).join('; ')}`],
  ["<b>外部</b>", `<b>機会</b>：${M.SWOT.filter(f => f.q === 2).map(f => f.k).join('; ')}`, `<b>脅威</b>：${M.SWOT.filter(f => f.q === 3).map(f => f.k).join('; ')}`],
]);

export const PAGES = [
  {
    kicker: "第5章", title: "経営と戦略", sub: "率いる、測る、決める",
    body: `
      <p class="lede">事業を立ち上げることは、始まりにすぎない。事業が動き出したら、リーダーはそれを管理しなければならない。仕事をする人々を組織し、事業の状況を測り、次にどこへ進むかを決める。</p>
      <p>この章では、1つの事業がそのすべてを通るようすを追う。${M.BIZ}は、${M.CAFES}店のカフェと、オフィスに届けるコーヒーの事業をもつ、仮想の地域の焙煎会社だ。図は、すべてのマネージャーが回すサイクルを、計画から評価まで、そして計画に戻るところまで示している。</p>
      <p>この章は、APコースの順序で4つの部分からなる：マネージャーが従業員をどう率い、雇い、報い、引き留めるか（4.1）、重要業績評価指標（KPI）とベンチマークが、事業が順調かどうかをどう示すか（4.2）、戦略をどう選び、PACEDモデルで意思決定をどう行うか（4.3）、そして市場とその中での事業の位置を判断する2つのフレームワーク、ポーターの5つの力とSWOT分析（4.4）。</p>
    `,
    cam: { target: [ST.cycle, 0.6, 0.4], az: 0, el: 50, dist: 46 }, lit: 'work', look: {}, scene: 'cycle',
    fig: "経営管理のサイクル",
  },
  {
    kicker: '4.1', title: "経営管理の機能", sub: "計画、組織化、指導、評価",
    body: `
      <p class="lede"><b>経営管理</b>（マネジメント）とは、事業が目標と目的を達成するために、<b>人的・財務的・物的な資源</b>をどう使うかを、計画し、組織し、指導し、評価するプロセスだ。</p>
      <ul>${M.FUNCS.map(f => `<li><b>${cap(f.k)}</b>：${f.what}。${M.BIZ}では：${f.eg}。</li>`).join('')}</ul>
      <p>経営管理は、1人の仕事ではない。あらゆる<b>階層</b>のマネージャーの決定、行動、リーダーシップが含まれる。事業全体の方向を定める経営幹部、部門を運営するマネージャー、日々の仕事を指揮する監督者だ。</p>
      <p><b>専門化された部門</b>（運営、マーケティング、財務、人事）を率いるマネージャーは、従業員の仕事を調整して、事業の<b>ビジョンと使命</b>に沿うようにする。図では、指示が1つの部門を赤で下に流れ、報告が青で上に戻ってくる。すべての部門が仕える使命の下でだ。</p>
    `,
    cam: { target: [ST.org - 1.2, 4.6, 0], az: 0, el: 6, dist: 60 }, lit: 'heads', look: {}, scene: 'org',
    fig: "組織図",
  },
  {
    kicker: '4.1', title: "リーダーシップとコミュニケーション", sub: "チーム、対立、動機づけ、フィードバック",
    body: `
      <p class="lede">リーダーとマネージャーは、時間の多くを他の人と話すことに使う。${M.STAKE.slice(0, -1).join(', ')}と${M.STAKE.at(-1)}だ。だから、ビジネスはリーダーシップとコミュニケーションのスキルを重んじる。</p>
      <p>おもな<b>リーダーシップのスキル</b>には、次のものがある。</p>
      <ul>${M.LEAD_SKILLS.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>動機づけが大切なのは、<b>やる気のある従業員</b>は生産性が高く、辞めにくく、顧客、同僚、チームと強い関係を築きやすいからだ。それらはすべて、事業の業績に表れる。</p>
      <p>リーダー、マネージャー、従業員のいずれにとっても、おもな<b>コミュニケーションのスキル</b>には、${M.TALK_SKILLS.slice(0, -1).join(', ')}、そして${M.TALK_SKILLS.at(-1)}がある。図では、マネージャーが利害関係者に1人ずつメッセージを送り（赤）、そのフィードバックを受け取る（青）。コミュニケーションは双方向だ。</p>
    `,
    cam: { target: [ST.talk, 1.0, 0.4], az: 0, el: 40, dist: 40 }, lit: 'manager', look: {}, scene: 'talk',
    fig: "マネージャーと利害関係者",
  },
  {
    kicker: '4.1', title: "中核的な能力に合わせた採用", sub: "誰が仕事をし、どう身につけるか",
    body: `
      <p class="lede">リーダーとマネージャーは、事業の<b>日々の仕事</b>をする従業員を雇う。製品を生産して提供し、顧客に向けてマーケティングを行い、販売し、財務を管理する仕事だ。</p>
      <p>仕事はそれぞれ異なるので、事業には、<b>さまざまな中核的な能力</b>、経験、背景をもつ従業員が必要だ。${M.BIZ}には、品質を管理できる焙煎士、接客できるバリスタ、オフィスと交渉できる営業担当者が必要だ。一部の仕事は、他社に<b>外部委託（アウトソーシング）</b>できる。とくに、事業の中核的な能力や運営活動の外にある仕事がそうだ。図では、給与計算と配達の運転が、壁の外にある。</p>
      <p>熟練した従業員を雇う、または育てることは、<b>存続可能性</b>に欠かせない。技能や訓練が足りない従業員は、欠陥のある製品をつくったり、質の悪いサービスをしたりして、事業は顧客、ブランドの評判、収益を失うことがある。まれな技能や、長い訓練を要する技能もあり、そうした人材は採用しにくい。</p>
      <p>訓練は、${M.TRAINING.slice(0, -1).join(', ')}や${M.TRAINING.at(-1)}から受けられる。</p>
    `,
    cam: { target: [ST.skills + 1.4, 0.5, 0.8], az: 0, el: 46, dist: 50 }, lit: 'tasks', look: {}, scene: 'skills',
    fig: "内と外の仕事",
  },
  {
    kicker: '4.1', title: "従業員への報酬", sub: "勤務形態と報酬制度",
    body: `
      <p class="lede">事業は、一部の従業員を<b>フルタイム</b>で、ほかを<b>パートタイム</b>、<b>臨時</b>、または<b>契約</b>で雇い、さまざまな方法で支払う。</p>
      ${payTable}
      <p>図は、仮想の1週間を描いている。時給と月給（年俸）は、生産量が変わっても変わらない。<b>出来高払い</b>（1個つくるごとに決まった額）と<b>歩合</b>（従業員が売った分の一定割合）は、生産量とともに増える。そのため努力に報いるが、暇な週にはあまり支払われない。この数字では、時給、出来高、歩合のすべてが、${M.CROSS}単位のとき${usd(M.payHourly())}を支払う。<b>利益分配</b>は、事業の利益の一部を従業員に支払う。${M.BIZ}の${usd(F1.op)}の営業利益の${pc(M.SHARE.pct)}を${M.SHARE.staff}人の従業員で分けると、1人あたり${usd(M.SHARE.pct * F1.op / M.SHARE.staff)}になる。</p>
      <p>事業がどの制度を使うかは、業界、職務、法的なルール（連邦の最低賃金は2009年から時給$${M.MIN_WAGE.toFixed(2)}で、多くの州はそれより高く定めている）、そしてよい従業員を獲得するために、どこまで<b>ライバルより高く出す</b>必要があるかによる。雇用主は一般に、<b>学歴、技能、生産性</b>を比べて給与を決める。</p>
    `,
    cam: { target: [ST.pay, 0.6, 0], az: 0, el: 4, dist: 54 }, lit: 'piece', look: {}, scene: 'pay',
    fig: "生産量に応じた週の給料",
  },
  {
    kicker: '4.1', title: "福利厚生と引き留め", sub: "報酬総額と、人を引き留めるとなぜ得なのか",
    body: `
      <p class="lede">給与は、賃金や月給だけではない。報酬には、<b>福利厚生</b>が含まれることがある。健康保険、退職貯蓄制度、健康貯蓄制度への拠出、障害保険、教育費の補助、有給休暇などだ。</p>
      ${compTable}
      <p>この仮想の店長の場合、福利厚生は${usd(M.COMP[0].v)}の給与に${usd(M.BENEFITS)}を加え、さらに有給休暇が${M.PTO_DAYS}日ある。</p>
      <p>事業は、従業員のやる気を引き出して引き留めるために、昇給、昇進、ボーナスなどの<b>インセンティブ</b>を使う。よい従業員を引き留めるほうが、新しい人を募集して訓練するよりも、たいてい費用が少なくてすむからだ。図では、マネージャーを入れ替えるのに${usd(M.REPLACE_TOTAL)}（${M.REPLACE.map(r => `${r.k} ${usd(r.v)}`).join(', ')}）かかるが、${M.KEEP[0].k.match(/\d+%/)[0]}の昇給とボーナスなら${usd(M.KEEP_TOTAL)}ですむ。</p>
      <p>報酬のすべてがお金とは限らない。事業は、${M.INTANGIBLE.slice(0, -1).join(', ')}や${M.INTANGIBLE.at(-1)}でも、従業員のやる気を引き出し、引き留める。</p>
    `,
    cam: { target: [ST.benefits + 0.6, 3.4, 0], az: -6, el: 10, dist: 40 }, lit: 'comp', look: {}, scene: 'benefits',
    fig: "報酬総額と、入れ替えと引き留めの比較",
  },
  {
    kicker: '4.2', title: "重要業績評価指標（KPI）", sub: "目標への進み具合を測るデータ",
    body: `
      <p class="lede"><b>重要業績評価指標</b>（KPI）とは、事業の業績、つまり短期・長期の目標への進み具合と、戦略がどれだけうまくいっているかを測るためのデータだ。</p>
      <p>マネージャーは、<b>使命と目標</b>、<b>収益性</b>、そして長期にわたって<b>競争力を保ち、存続できる</b>ことに結びつくKPIを選ぶ。だからKPIは、事業ごと、業界ごとに違う。コーヒーの焙煎会社はカップ数と配達数を追い、ソフトウェア会社は購読者数と停止時間を追う。</p>
      <p>図は、${M.BIZ}のダッシュボードだ。目標の種類ごとに1つのKPIを、その目標値と比べている。青いゲージは目標に達していて、赤いゲージは達していない。</p>
      ${tbl(['goal', 'KPI', 'result', 'target'], M.DASH.map(d => [d.k, d.kpi, d.fmt(d.v), d.fmt(d.target)]))}
      <p>KPIが役に立つのは、毎回同じ方法で測り、誰かがそれをもとに動くときだけだ。目標に届かなかったことは、ただの数字ではなく、経営陣への問いだ。</p>
    `,
    cam: { target: [ST.dash, 2.7, 0], az: 0, el: 6, dist: 54 }, lit: 'dashboard', look: {}, scene: 'dash',
    fig: "KPIダッシュボード",
  },
  {
    kicker: '4.2', title: "財務のKPI", sub: "収益、利益率、キャッシュフロー",
    body: `
      <p class="lede">事業は、収益、売上原価（COGS）、粗利益と粗利益率、営業費用、営業利益と営業利益率、キャッシュフローなどのKPIで、<b>財務の健全性</b>を監視する。</p>
      ${finTable}
      <p><b>粗利益</b> = 収益 − COGS。<b>粗利益率</b>は、これを収益で割った値だ：${usd(F1.gp)} ÷ ${usd(F1.rev)} = ${pc(F1.gpm)}。<b>営業利益</b>は、さらに営業費用（賃金、家賃、マーケティング）を引く：${usd(F1.gp)} − ${usd(F1.opex)} = ${usd(F1.op)}で、<b>営業利益率</b>は${pc(F1.opm)}になる。</p>
      <p>今年は両方の利益率が上がったので、売上1ドルあたりに残る利益が増えた。ところが<b>キャッシュフロー</b>はマイナスになった。${M.BIZ}が、2台目の焙煎機に現金で${usd(M.ROASTER)}を支払ったからだ。黒字の事業でも、現金が足りなくなることがある。だからマネージャーは、その両方を追う。</p>
    `,
    cam: { target: [ST.fin - 0.6, 0.7, 0], az: 0, el: 4, dist: 42 }, lit: 'opprofit', look: {}, scene: 'fin',
    fig: "2年分の収益を、分けて見る",
  },
  {
    kicker: '4.2', title: "顧客と運営のKPI", sub: "獲得コスト、生涯価値、納期どおりの配達",
    body: `
      <p class="lede">事業は、顧客獲得コスト、顧客生涯価値、満足度の評価、継続率、総売上、市場シェアなどのKPIで、<b>マーケティングと販売</b>の目標への進み具合を測る。</p>
      <ul>
        <li><b>顧客獲得コスト</b>（CAC）：マーケティング費用 ÷ 新規顧客 = ${usd(M.CUST.spend)} ÷ ${M.CUST.newCust.toLocaleString('en-US')} = ${usd(M.CAC)}。</li>
        <li><b>顧客生涯価値</b>（CLV）：顧客が取引の期間中に使うと見込まれる額。1回の注文$${M.CUST.order} × 年${M.CUST.visits}回の注文 × ${M.CUST.years}年 = ${usd(M.CLV)}。CLVがCACをはるかに上回れば、新しい顧客を獲得する価値がある。</li>
        <li><b>継続率</b>：ロイヤルティ会員${M.CUST.start.toLocaleString('en-US')}人のうち、1年後も買っているのは${M.CUST.kept}人で、${pc(M.RETAIN)}。<b>満足度</b>は5点中${M.CUST.sat.toFixed(1)}点。</li>
        <li><b>市場シェア</b>：${usd(M.MKT.size)}の地元市場のうち${usd(F1.rev)}で、${pc(M.SHARE_MKT)}。</li>
      </ul>
      <p><b>運営</b>の目標にも、それぞれのKPIがある。<b>単位あたりのコスト</b>（COGS ÷ カップ数 = 1杯${M.usd2(M.UNIT_COST)}）、<b>配達コスト</b>（1回の配達${M.usd2(M.DELIV_EACH)}）、<b>注文の正確さ</b>（${M.OPS.orders.toLocaleString('en-US')}件のうち${M.OPS.right.toLocaleString('en-US')}件が正しく、${pc(M.ACCURACY)}）、<b>納期どおりの配達の割合</b>（${pc(M.ON_TIME)}：図では、${M.GRID}回に${M.LATE}回が遅れる）だ。</p>
    `,
    cam: { target: [ST.cust - 0.2, 1.6, 0.4], az: 0, el: 32, dist: 44 }, lit: 'clv', look: {}, scene: 'cust',
    fig: "顧客1人のコストと価値、配達の件数",
  },
  {
    kicker: '4.2', title: "ベンチマーク", sub: "過去と比べ、業界と比べる",
    body: `
      <p class="lede"><b>ベンチマーク</b>とは、データを基準と比べるための基準点だ。事業自身の歴史にもとづく<b>内部</b>のものと、業界標準にもとづく<b>外部</b>のものがある。</p>
      ${benchTable}
      <p>事業は、知られている基準に照らして業績を判断するために、KPIをベンチマークと比べる。この2種類は、食い違うこともある。${M.BIZ}の粗利益率は、昨年（${pc(F0.gpm)}）を上回ったが、業界の${pc(M.BENCH[0].ind)}には届かない。納期どおりの割合は昨年より下がったが、業界よりはまだ高い。図では、墨色の目盛りが昨年、青い目盛りが業界で、赤い棒は業界のベンチマークを下回っている。</p>
      <p>方向も大切だ。たいていのKPIは高いほどよいが、顧客獲得コストのようなコストは、低いほどよい。だから、業界の${usd(M.BENCH[3].ind)}に対して${usd(M.CAC)}は、${usd(M.BENCH[3].last)}から上がったとしても、よい結果だ。</p>
    `,
    cam: { target: [ST.bench, 0.4, 0], az: 0, el: 4, dist: 48 }, lit: 'kpis', look: {}, scene: 'bench',
    fig: "4つのKPIと2つのベンチマーク",
  },
  {
    kicker: '4.3', title: "戦略と戦術", sub: "目標に届くための計画",
    body: `
      <p class="lede"><b>戦略</b>とは、目標を達成するための計画や方法だ。事業戦略は、<b>競争優位</b>、使命の達成、収益の増加、コストの削減、利益の増加といった目標に、事業がどう到達するかを述べる。</p>
      <p>事業が異なる戦略を追うのは、能力、競争環境、業界が違うからだ。${M.BIZ}の目標は、${M.GOAL.years}年で営業利益率を${pc(M.GOAL.from)}から${pc(M.GOAL.to)}に引き上げることで、その戦略は${M.STRAT}ことだ。</p>
      <p>明確な戦略があれば、事業は1つの目標や課題に<b>資源を動員し、そろえる</b>ことができ、成功しやすくなる。そして戦略は、決定と<b>戦術</b>、つまり戦略を前に進める行動の選択を導く。</p>
      <ul>${M.TACTICS.map(t => `<li>${t}</li>`).join('')}</ul>
      <p>戦略を定め、うまくいっているかを判断し、変更するために、事業は${M.DATA.slice(0, -1).join(', ')}と${M.DATA.at(-1)}の<b>データ</b>を見つけ、集め、追う。図では、結果が各戦術からデータを通って戦略へと流れる。</p>
    `,
    cam: { target: [ST.strat + 1.0, 3.8, 0], az: 0, el: 12, dist: 52 }, lit: 'tactics', look: {}, scene: 'strat',
    fig: "目標、戦略、戦術、データ",
  },
  {
    kicker: '4.3', title: "PACEDモデル", sub: "熟慮して決める方法",
    body: `
      <p class="lede">マネージャーも個人も、重要な決定には<b>熟慮のプロセス</b>を使うことが多い。問題を定義し、代替案を考え、基準を設け、代替案を評価して最善のものを決める。<b>PACEDモデル</b>は、その5つの手順に名前をつけている。</p>
      <ul>${M.PACED.map(p => `<li><b>${p.k}</b>: ${p.what}</li>`).join('')}</ul>
      <p>順序が大切だ。<b>基準を先に</b>決めてから評価すれば、マネージャーが先に選んでおいて、あとから理由を探すことを防げる。また、実際の<b>代替案</b>を少なくとも2つ挙げれば、最初に思いついた案に「はい」か「いいえ」で答えるだけの決定にならずにすむ。</p>
      <p>AP試験のビジネス意思決定の問題も、同じ手順をたどる。事業、問題または機会、2つの代替案が示され、基準、根拠にもとづく比較、そして提言が求められる。</p>
    `,
    cam: { target: [ST.paced, 0.6, 1.6], az: 0, el: 34, dist: 62 }, lit: 'choice', look: {}, scene: 'paced',
    fig: "問題、代替案、基準、評価、決定",
  },
  {
    kicker: '4.3', title: "意思決定の基準とROI", sub: "数値化できるコスト・便益と、数値化しにくいコスト・便益",
    body: `
      <p class="lede"><b>意思決定の基準</b>とは、決定のときに比べる主なコストと便益のことだ。生産コスト、総売上、利益への影響のように<b>数値化できる</b>ものもあれば、評判、使命、中核的価値観への影響のように<b>数値化しにくい（無形の）</b>ものもある。</p>
      <p>基準には、たいてい財務面のものが含まれる。どの選択肢が最大の<b>投資利益率</b>（ROI）、つまり投資が生む追加の利益を、その費用で割った値をもたらすか、ということだ。</p>
      ${roiTable}
      <p>AのROIは${usd(M.ALT[0].profit)} ÷ ${usd(M.ALT[0].cost)} = ${pc(M.ALT[0].roi)}、BのROIは${usd(M.ALT[1].profit)} ÷ ${usd(M.ALT[1].cost)} = ${pc(M.ALT[1].roi)}だ。Aのほうがドルでは多くの利益を加えるが、投資した1ドルあたりではBのほうが多く稼ぐ。</p>
      <p>ほかの基準には、次のようなものがある。</p>
      <ul>${M.CRIT_KINDS.map(([k, v]) => `<li><b>${k}</b>: ${v}</li>`).join('')}</ul>
    `,
    cam: { target: [ST.roi - 1.4, 0.6, 0], az: 0, el: 4, dist: 52 }, lit: 'roi', look: {}, scene: 'roi',
    fig: "費用、追加の利益、ROI",
  },
  {
    kicker: '4.3', title: "代替案を比べる", sub: "フレームワーク、トレードオフ、不完全なデータ",
    body: `
      <p class="lede">マネージャーは<b>戦略的フレームワーク</b>を使って代替案を評価する。これにより、事業は各選択肢の内部変数と外部変数を、長期的な目標や戦略に照らして体系的に比べられる。重みつき意思決定マトリックスは、もっとも単純なものの1つだ。</p>
      ${matTable}
      <p>各スコアに基準の重みをかけ、その積を足し合わせる。Aは${M.SCORE.A.map((v, i) => `${M.W0[i].toFixed(1)}×${v}`).join(' + ')} = ${M.TOT0.A.toFixed(1)}、Bは${M.TOT0.B.toFixed(1)}になる。僅差でBが勝つ。</p>
      <p>しかし基準どうしは<b>対立</b>するので、それぞれをどれだけ重視するかは誰かが決めなければならない。図では、ブランドと使命の重みが${M.W1[1].toFixed(1)}に上がり、ROIの重みが${M.W1[0].toFixed(1)}に下がる。Aの合計は${M.TOT1.A.toFixed(1)}に上がり、Bは${M.TOT1.B.toFixed(1)}に下がる。答えは、約3分の1進んだところで入れ替わる。</p>
      <p>マネージャーは、<b>限られた、または不完全なデータ</b>（ここでは予測利益と推測のスコア）をもとに、対立する基準に優先順位をつけなければならないことが多い。だから、慎重な決定でも間違いだったとわかることがある。よいプロセスは、考え方を見える形にするので、あとから確認でき、データが入ってくるたびに見直せる。</p>
    `,
    cam: { target: [ST.matrix + 0.6, 2.9, 0], az: 0, el: 6, dist: 50 }, lit: 'weights', look: {}, scene: 'matrix',
    fig: "重みつき意思決定マトリックス",
  },
  {
    kicker: '4.4', title: "ポーターの5つの力", sub: "その市場でどれだけ利益を上げにくいか",
    body: `
      <p class="lede"><b>ポーターの5つの力</b>は、ハーバード・ビジネス・スクールのマイケル・ポーターが1979年に<i>ハーバード・ビジネス・レビュー</i>誌で示したフレームワークで、市場の競争の激しさ、魅力、見込める収益性を判断するためのものだ。事業は、どの新しい市場に参入するか、どの価格戦略を採るかを決めるのに使うことがある。</p>
      <p>それぞれの力は、1つの集団の力が、事業の競争する能力をどう脅かしうるかを表している。</p>
      <ul>
        <li><b>競合他社との競争</b>：既存の事業どうしの競争がどれだけ激しいか。ライバルの数、製品の差別化の度合い、価格決定力の大きさで決まる。たいてい、もっとも強い力だ。</li>
        <li><b>新規参入の脅威</b>：新しい事業がどれだけ簡単に参入できるか。<b>参入障壁</b>で決まる。</li>
        <li><b>代替品の脅威</b>：顧客の同じニーズを満たすが、直接の競合ではない製品。カフェにとっての自宅でのコーヒー抽出がその例だ。</li>
        <li><b>買い手（顧客）の交渉力</b>：買い手が価格を引き下げさせる力。顧客の数、顧客獲得コスト、そして製品やブランドを変えるときの金銭的・心理的なコストである<b>スイッチングコスト</b>で決まる。</li>
        <li><b>売り手（供給者）の交渉力</b>：資源の提供者が、原材料や部品の価格といった投入コストを引き上げる力。資源市場の競争の度合いで、供給者の力の大きさが決まる。</li>
      </ul>
    `,
    cam: { target: [ST.forces, 0.6, 0.8], az: 0, el: 52, dist: 56 }, lit: 'f-0', look: {}, scene: 'forces',
    fig: "市場を取り巻く5つの力",
  },
  {
    kicker: '4.4', title: "5つの力を読む", sub: "力が強いと、魅力の低い市場",
    body: `
      <p class="lede">競争の力が強いと、見込める利益が減るので、市場の<b>魅力は低く</b>なる。力が弱いと、<b>魅力は高く</b>なる。</p>
      ${forceTable}
      <p>それぞれの力を判断するために、事業は次のように問う。直接の競合は何社あり、製品はどれくらい似ているか。参入障壁はどれくらい高いか。顧客は別の方法でどれだけ簡単にニーズを満たせるか。顧客は何人いて、1人あたりの割合はどれだけで、切り替えるのにいくらかかるか。使える供給者は何社あり、切り替えるのにどれだけかかるか。</p>
      <p>${M.BIZ}の地元のコーヒー市場は、${M.FORCES.map(f => `${f.short} ${f.v}`).join(', ')}で、それぞれ5点満点中、合計は25点中${M.FORCE_SUM}点だ。競争、参入、代替品は強い。顧客は多くて小口なので、力は弱い。供給者はその中間にある。図では、それぞれの力が弱から強へ順に広がり、中央のブロック、つまり残りの利益は、力が積み重なるにつれて小さくなる。</p>
    `,
    cam: { target: [ST.forces, 0.6, 0.8], az: 18, el: 40, dist: 52 }, lit: 'potential', look: { read: 1 }, scene: 'forces',
    fig: "それぞれの力、弱から強へ",
  },
  {
    kicker: '4.4', title: "SWOT分析", sub: "強み、弱み、機会、脅威",
    body: `
      <p class="lede"><b>SWOT分析</b>は、事業が目標を達成し、競争力を保つ力に影響する、内部要因と外部要因を評価するフレームワークだ。</p>
      <ul>
        <li><b>強み</b>（Strengths）は内部の優位点で、中核的な能力、ブランド認知度、知的財産、製品の品質、潤沢な資金、熟練した従業員、効率的なサプライチェーンなどだ。</li>
        <li><b>弱み</b>（Weaknesses）は内部の不利な点で、中核的な能力の欠如、低いブランド認知度、製品の欠陥、限られた資金、熟練した人材を採用しにくいこと、不十分な顧客サービス、時代遅れの技術、サプライチェーンのリスクなどだ。</li>
        <li><b>機会</b>（Opportunities）は、事業がコントロールできない外部要因で、事業の助けになりうるもの。市場の成長、競争の減少、新しい技術、政府の規制の好ましい変化などだ。</li>
        <li><b>脅威</b>（Threats）は、事業がコントロールできない外部要因で、事業に害を与えうるもの。投入コストの上昇、自然災害、不利な規制、顧客のニーズの満たし方を変える<b>破壊的イノベーション</b>などだ。</li>
      </ul>
      <p>要因を分類するテストは、2つの問いだ。事業の内側にあるのか外側にあるのか。プラスになるのかマイナスになるのか。図は、${M.BIZ}の要因を、1つずつ表に振り分けていく。</p>
    `,
    cam: { target: [ST.swot, 0.4, 1.2], az: 0, el: 58, dist: 44 }, lit: 'factors', look: {}, scene: 'swot',
    fig: "SWOTの表",
  },
  {
    kicker: '4.4', title: "SWOTを活用する", sub: "表から戦略へ",
    body: `
      <p class="lede">SWOT分析は、事業の<b>内部の能力</b>（財務的、物的、人的な資源と、ブランド認知度、評判、知的財産などの無形資産）を調べ、それぞれがライバル、業界のベンチマーク、過去の実績、外の世界と比べて強みなのか弱みなのかを判断する。</p>
      <p>また、<b>外部要因</b>（市場の潜在的な規模、顧客の好み、<b>PESTEL</b>要因、つまり${M.PESTEL.slice(0, -1).join(', ')}と${M.PESTEL.at(-1)}、そしてポーターの5つの力）を判断して、環境が有利かどうかを決める。</p>
      ${swotTable}
      <p>結果は戦略的な決定につながる。強みを<b>伸ばし</b>、弱みに<b>対処し</b>、機会を<b>活かし</b>、脅威に<b>備える</b>。${M.BIZ}の場合は次のとおり。</p>
      <ul>${M.QUAD.map((Q, q) => `<li>${cap(Q.act)} ${Q.k.toLowerCase()}: ${M.ACTIONS[q]}.</li>`).join('')}</ul>
    `,
    cam: { target: [ST.swot, 0.4, 0.8], az: 0, el: 62, dist: 78 }, lit: 'actions', look: { act: 1 }, scene: 'swot',
    fig: "SWOTから行動へ",
  },
];

export const PLATES = {
  functions: { text: "経営管理の4つの機能。1つのループ上の駅として並び、評価が計画に戻る。", facts: s => { const f = M.FUNCS[M.funcNow(M.clk(s)).k]; return [['now', f.k], ['what', f.what]]; } },
  resources: { text: "経営管理が動かすもの：人的資源（従業員）、財務的資源（お金）、物的資源（設備、建物）。", facts: () => M.RESOURCES.map(r => [r, r === 'human' ? 'employees' : r === 'financial' ? "お金、信用" : "焙煎機、カフェ、バン"]) },
  work: { text: "経営管理のはたらき。サイクルを一周する。", facts: s => [['function', M.FUNCS[M.funcNow(M.clk(s)).k].k]] },
  ceo: { text: "最高経営責任者は、事業全体を率い、所有者に対して責任を負う。", facts: () => [['level', 'executive']] },
  mission: { text: "すべての部門の仕事がそろえられる、ビジョンと使命。", facts: () => [['mission', M.ORG.mission]] },
  heads: { text: "部門のマネージャーは、専門化された部門を率い、従業員の仕事を調整する。", facts: s => { const d = M.ORG.depts[M.deptNow(M.clk(s)).k]; return [['department', d.k], ['manager', d.head], ['supervises', d.sup.join(', ')]]; } },
  supervisors: { text: "監督者は、自分に報告する従業員の日々の仕事を指揮する。", facts: () => [['level', "最前線"]] },
  links: { text: "報告の系統：それぞれの人が、上にいる1人のマネージャーに報告する。", facts: () => [] },
  flow: { text: "指示が部門を下に流れ（赤）、報告が上に戻ってくる（青）。", facts: s => [['department', M.ORG.depts[M.deptNow(M.clk(s)).k].k]] },
  manager: { text: "リーダーは、すべての利害関係者とコミュニケーションをとる。はっきり説得力をもって話し、聞き、フィードバックにもとづいて動く。", facts: () => M.LEAD_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  stakeholders: { text: "事業のリーダーが関わる人々。", facts: s => [['now', M.STAKE[M.stakeNow(M.clk(s)).k]]] },
  messages: { text: "メッセージが出て（赤）、フィードバックが返る（青）。", facts: () => M.TALK_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  firm: { text: `${M.BIZ}：自社で行う仕事に、中核的な能力がある。`, facts: () => [["内側の仕事", `${M.TASKS.filter(t => !t.out).length}`], ['outsourced', `${M.TASKS.filter(t => t.out).length}`]] },
  tasks: { text: "日々の仕事。それぞれの仕事に、必要な能力がある。", facts: s => { const t = M.TASKS[M.taskNow(M.clk(s)).k]; return [['task', t.k], ["担当者", t.who], ['competency', t.comp]]; } },
  staff: { text: "それぞれの仕事に必要な能力のために雇われた、または訓練された従業員。", facts: () => M.TRAINING.map((k, i) => [i ? '' : 'training', k]) },
  outsourced: { text: "中核的な能力の外にあり、他社から買う仕事。", facts: () => M.TASKS.filter(t => t.out).map(t => [t.k, t.who]) },
  paylines: { text: "時給（墨色）、月給（灰色）、歩合（青）の支払い。仮想の1週間。", facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['hourly', usd(M.payHourly())], ['salary', usd(M.paySalary())], ['commission', usd(M.payComm(q))]]; } },
  piece: { text: `出来高払い：1個つくるごとに$${M.PAY.piece}。忙しい週にもっとも多く、暇な週にもっとも少なく支払われる。`, facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['pay', usd(M.payPiece(q))]]; } },
  week: { text: "その週の生産量。暇な週から忙しい週まで。", facts: s => [['output', `${Math.round(M.payQ(M.clk(s)))} units`]] },
  comp: { text: "報酬総額：給与と福利厚生の合計。仮想の数字。", facts: () => M.COMP.map(c => [c.k, usd(c.v)]) },
  replace: { text: "辞めたマネージャーを入れ替えるのにかかる費用。仮想の数字。", facts: () => M.REPLACE.map(c => [c.k, usd(c.v)]) },
  keep: { text: "1人を引き留めるのにかかる費用：昇給とボーナス。仮想の数字。", facts: () => M.KEEP.map(c => [c.k, usd(c.v)]) },
  dashboard: { text: `${M.BIZ}のKPI。目標の種類ごとに1つ。`, facts: () => M.DASH.map(d => [d.k, `${d.fmt(d.v)}（目標${d.fmt(d.target)}）`]) },
  ...Object.fromEntries(M.DASH.map(d => [`g-${d.k}`, { text: `${d.k}の目標を、${d.kpi}で測る。${M.met(d) ? "目標達成。" : "目標未達。"}`, facts: () => [['KPI', d.kpi], ['result', d.fmt(d.v)], ['target', d.fmt(d.target)]] }])),
  stacks: { text: "各年の収益を、COGS、営業費用、営業利益に分けたもの。", facts: () => M.FIN.map(y => [y.yr, `収益${usd(y.rev)}、COGS ${usd(y.cogs)}、営業費用${usd(y.opex)}`]) },
  opprofit: { text: "営業利益：収益 − COGS − 営業費用。", facts: () => M.FIN.map(y => [y.yr, `${usd(y.op)}、利益率${pc(y.opm)}`]) },
  cash: { text: "キャッシュフロー：1年間の現金の変化。利益と現金は同じものではない。", facts: () => M.FIN.map(y => [y.yr, `${y.cash < 0 ? '−' : '+'}${usd(Math.abs(y.cash))}`]) },
  cac: { text: "顧客獲得コスト：マーケティング費用 ÷ 新規顧客。", facts: () => [['spending', usd(M.CUST.spend)], ["新規顧客", M.CUST.newCust.toLocaleString('en-US')], ['CAC', usd(M.CAC)]] },
  clv: { text: "顧客生涯価値：平均注文額 × 年あたりの注文回数 × 年数。ここでは年ごとに積み上げている。", facts: () => [['order', `$${M.CUST.order}`], ["1年", `${M.CUST.visits}`], ['years', `${M.CUST.years}`], ['CLV', usd(M.CLV)]] },
  deliveries: { text: `納期どおりの配達。${M.GRID}回ずつ。遅れたものが赤。`, facts: () => [["納期どおり", pc(M.ON_TIME)], ["注文の正確さ", pc(M.ACCURACY)], ["配達1回のコスト", M.usd2(M.DELIV_EACH)]] },
  kpis: { text: "今年のKPI。それぞれを、独自の目盛りで示す。", facts: s => { const b = M.BENCH[M.benchNow(M.clk(s)).k]; return [['KPI', b.k], ["今年", b.fmt(b.v)], ["昨年と比べて", M.beats(b, b.last) ? 'better' : 'worse'], ["業界と比べて", M.beats(b, b.ind) ? 'better' : 'worse']]; } },
  internal: { text: "内部のベンチマーク：事業自身の過去。", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.last)]) },
  external: { text: "外部のベンチマーク：業界標準。", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.ind)]) },
  goalflag: { text: "戦略が役立てる目標。", facts: () => [['now', pc(M.GOAL.from)], ['target', pc(M.GOAL.to)], ['within', `${M.GOAL.years} years`]] },
  strategy: { text: "戦略：事業が目標にどう到達するか。", facts: () => [['strategy', M.STRAT]] },
  tactics: { text: "戦術：戦略を実行する行動。", facts: s => [['now', M.TACTICS[M.tacNow(M.clk(s)).k]]] },
  data: { text: "戦略を定め、評価し、修正するデータ。", facts: () => M.DATA.map((d, i) => [i ? '' : 'on', d]) },
  paced: { text: "PACEDモデル：熟慮して決める5つの手順。", facts: () => M.PACED.map(p => [p.k, p.what]) },
  alts: { text: "テーブルにある2つの代替案。", facts: () => M.ALT.map(a => [a.k, a.name]) },
  choice: { text: "決定が、手順を順に進む。", facts: s => { const i = Math.min(Math.floor(M.pacedAt(M.clk(s))), 4); return [['step', M.PACED[i].k]]; } },
  costs: { text: "それぞれの代替案が、最初にかかる費用。", facts: () => M.ALT.map(a => [a.k, usd(a.cost)]) },
  profits: { text: "それぞれの代替案が、毎年追加すると予測される利益。", facts: () => M.ALT.map(a => [a.k, usd(a.profit)]) },
  roi: { text: "投資利益率：追加の利益 ÷ 投資の費用。", facts: () => M.ALT.map(a => [a.k, `${usd(a.profit)} ÷ ${usd(a.cost)} = ${pc(a.roi)}`]) },
  grid: { text: "それぞれの代替案を、各基準で1～5点で採点。5点が最良（リスクは、5点がもっともリスクが低い）。", facts: () => M.CRIT.map((c, i) => [c, `A ${M.SCORE.A[i]}、B ${M.SCORE.B[i]}`]) },
  weights: { text: "各基準をどれだけ重視するか。重みをROIからブランドに移すと、決定が入れ替わる。", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return M.CRIT.map((c, i) => [c, w[i].toFixed(2)]); } },
  totals: { text: "重みつき合計。高いほう（赤）が勝つ。", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return [['A', M.total('A', w).toFixed(2)], ['B', M.total('B', w).toFixed(2)]]; } },
  market: { text: `${M.BIZ}の地元のコーヒー市場：ジュニパー（青）とそのライバル。`, facts: () => [] },
  potential: { text: "5つの力が残す、これから稼げる利益。力が強まるにつれて小さくなる。", facts: () => [['forces', `25点中${M.FORCE_SUM}点`]] },
  ...Object.fromEntries(M.FORCES.map((f, i) => [`f-${i}`, { text: `${cap(f.k)}: ${f.why}.`, facts: () => [['rating', `5区中${f.v}区`], ["強いのは", f.strong], ["弱いのは", f.weak]] }])),
  swotboard: { text: "SWOT：行は事業の内側と外側、列はプラスとマイナス。", facts: () => M.QUAD.map(Q => [Q.k, `${Q.side}, ${Q.help ? 'helpful' : 'harmful'}`]) },
  factors: { text: `${M.BIZ}の要因を、それぞれの象限に振り分けたもの。`, facts: s => { const f = M.SWOT[M.swotNow(M.clk(s)).k]; return [['factor', f.k], ['quadrant', M.QUAD[f.q].k]]; } },
  actions: { text: "それぞれの象限をどう活かすか。", facts: () => M.QUAD.map((Q, q) => [Q.act, M.ACTIONS[q]]) },
};
