// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const { money, pc } = M;
const m2 = v => money(v, 2);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cap = s => s[0].toUpperCase() + s.slice(1);
const P = M.PAY, S = M.SI, I = M.INC, L = M.LIFE, F = M.INF, G = M.GOAL, LN = M.LOAN, C = M.CARD;

const apyTable = tbl(['compounded', ...M.FREQ.map(([n]) => n)], [["APR 6%のときの APY", ...M.APYS.map(a => pc(a, 3))]]);
const dblTable = tbl(['rate', ...M.DBL.map(r => pc(r, 0))], [["72の法則", ...M.DBL72.map(y => `${y} years`)], ['exactly', ...M.DBL.map(r => `${M.dblExact(r).toFixed(1)} years`)]]);
const vehTable = tbl(['', ...M.VEH.map(v => v.name)], [
  ['APY', ...M.VEH.map(v => pc(v.apy, 2))],
  ["開設の最低額", ...M.VEH.map(v => money(v.min))],
  ["月額の手数料", ...M.VEH.map(v => v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none')],
  ['access', "いつでも引き出せる", "いつでも引き出せる、小切手も一部可", `${M.VEH[2].lock}か月は引き出せない。中途解約の違約金あり`],
  [`${money(M.VEH_BIG)}で1年間`, ...M.VEH.map(v => `${money(M.vehNet(v, M.VEH_BIG), 2)}`)],
  [`${money(M.VEH_SMALL)}で1年間`, ...M.VEH.map(v => `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${money(Math.abs(M.vehNet(v, M.VEH_SMALL)), 2)}`)]]);
const kindTable = tbl(['loan', 'APR', `${money(M.KIND_PRINC)}あたりの1年目の利息`], M.KINDS.map(([n, r, s]) => [`${n} (${s ? 'secured' : 'unsecured'})`, pc(r, 1), money(M.kindInt(r))]));
const tierTable = tbl(["FICOスコア", ...M.TIERS.map(t => `${t[0]}–${t[1] - 1}`)], [['range', ...M.TIERS.map(t => t[2])], ["提示される APR", ...M.TIERS.map(t => pc(t[3], 0))]]);
const termTable = tbl(['term', "月々の返済額", "利息の合計"], M.TERMS.map(t => [`${t.n} months`, m2(t.pay), m2(t.int)]));
const cardTable = tbl(['paying', "最初の支払い", "完済までの月数", "利息の合計"], [
  [`最低額（${pc(C.minPct, 0)}、最低${money(C.floor)}）`, m2(M.CARD_M1), `${M.CARD_MIN.months}（${Math.floor(M.CARD_MIN.months / 12)}年${M.CARD_MIN.months % 12}か月）`, m2(M.CARD_MIN.interest)],
  [`${money(C.fixed)}/月`, m2(C.fixed), `${M.CARD_FIX.months}`, m2(M.CARD_FIX.interest)]]);
const carTable = tbl(['', "頭金", 'borrowed', 'APR', "月々の返済額", "利息の合計"], M.CAR_CASES.map(c => [c.name, money(c.down), money(c.P), pc(c.r, 0), m2(c.pay), m2(c.int)]));

export const PAGES = [
  {
    kicker: "第3章", title: "個人の貯蓄と借入", sub: "得る利息、払う利息",
    body: `
<p class="lede">利息は、時間にわたるお金の値段だ。貯める人はそれを受け取り、借りる人はそれを払う。同じ計算が、どちら向きにも働く。</p>
<p>図は、年${pc(M.OPEN.apr, 0)}、毎月複利の口座に、月${money(M.OPEN.d)}を${M.OPEN.years}年間入れ続ける場合を示す。積立元本は${money(M.OPEN_IN)}（青）。残高は${money(M.OPEN_END)}に達する。残りの${money(M.OPEN_INT)}は利息（赤）で、その大半は、それまでの利息についた利息だ。</p>
<p>これを逆にすると、年${pc(C.apr, 0)}のクレジットカードの残高も、借りた人に不利な形で同じように増えていく。${money(C.B)}の残高に最低額だけを払い続けると、${Math.floor(M.CARD_MIN.months / 12)}年かかり、利息は${money(M.CARD_MIN.interest)}になる。</p>
<p>この章では、ひとりの消費者を追って金融システムを見ていく。まず<b>貯める人</b>として、いくら貯めて、どこに置くかを選ぶ。次に<b>借りる人</b>として、ローンを選び、信用を築き、借金を管理する。</p>
<p>ここは AP Business with Personal Finance の第3単元、パート1。第3単元のパート1と2を合わせて、選択問題の25–35%を占める。Personal Finance の記述問題では、家計の数字を読み取り、目標に届く方法を提案することが求められる。</p>`,
    cam: cam1('open', -10, 6), lit: 'interest', look: {}, scene: 'open',
    fig: "預金と、その利息",
  },
  {
    kicker: '3.1', title: "人が貯める理由", sub: "収入、支出、目標",
    body: `
<p class="lede">ほとんどの消費者は、企業、非営利団体、政府といった組織で働いて<b>収入を得る</b>。ほかに、自営、賃貸不動産、政府の制度、投資、退職金口座から収入を得る人もいる。</p>
<p>収入は、問題やニーズ、欲求に応える製品に使われ、使わなかった分は<b>貯蓄</b>にできる。図は、仮想の1か月の手取り${money(P.net)}を分ける。${money(P.spend)}を使い、${money(M.SAVE)}を貯める。貯蓄は${pc(M.SAVE_RATE, 0)}だ。</p>
<p>人は次のために貯める。</p>
<ul>
<li><b>将来の大きな買い物</b>：車、家、大学の学費。</li>
<li><b>緊急時</b>：失業、病気、車の修理。</li>
<li><b>退職</b>：働くのをやめたあとの収入源。</li>
</ul>
<p>${money(M.SAVE)}は毎月3つに分ける。${P.goals.map(([n, a]) => `${money(a)} から ${n} へ`).join(', ')}。${P.months}か月後には、${P.goals.map(([n, a]) => `${money(a * P.months)}`).join(', ')}になる。</p>
<p>目標を決めて貯めるほうが、残ったものを貯めるより楽だ。目標が、金額、期日、続ける理由を与えてくれる。</p>`,
    cam: { target: [ST.save - 0.4, 0, 0], az: -8, el: 14, dist: 40 }, lit: 'saving', look: {}, scene: 'save',
    fig: "1か月の給料と、3つの目標",
  },
  {
    kicker: '3.1', title: "単利と複利", sub: "貯蓄は、利息を生む資産を築く",
    body: `
<p class="lede">貯めたお金は個人の<b>資産</b>であり、<b>利息</b>を生むことがある。利息とは、お金を使わせてもらうことに対して銀行や信用組合が払うお金で、現在または将来の収入源になる。</p>
<p>貯める人が得る利息は、<b>金利</b>、<b>貯めた額</b>、<b>貯蓄手段の種類</b>（この章の後半）、そして金利を上げ下げする<b>経済の状況</b>で決まる。</p>
<p><b>単利</b>は、元本だけに対して払われる。${money(S.P)}を${pc(S.r, 0)}で預けると、毎年${money(S.P * S.r)}、${S.years}年後には${money(M.SI_SIMPLE)}になる。</p>
<p><b>複利</b>は、すでに得た利息を含む残高全体に対して払われる。1年目は${money(S.P)}が${money(S.P * S.r)}を生み、${m2(M.SI_Y1)}になる。2年目は${m2(M.SI_Y1 * S.r)}を生み、${m2(M.SI_Y2)}になる。${S.years}年後は次のとおり。</p>
<div class="eq">${money(S.P)} × (1 + ${S.r})<sup>${S.years}</sup> = ${m2(M.SI_COMP)}</div>
<p>一般に、<i>A</i> = <i>P</i>(1 + <i>r</i>/<i>n</i>)<sup><i>nt</i></sup> で、<i>P</i> は元本、<i>r</i> は年利、<i>n</i> は1年に利息が複利計算される回数、<i>t</i> は年数だ。赤い帯は利息についた利息で、${S.years}年目には${m2(M.SI_COMP - M.SI_SIMPLE)}になる。仕事の大半は時間がしてくれる。だから早く始めることが大事なのだ。</p>`,
    cam: cam1('interest'), lit: 'compound', look: {}, scene: 'interest',
    fig: "単利と複利の比較",
  },
  {
    kicker: '3.1', title: "APR、APY、時間", sub: "利息が複利計算される頻度と、お金が倍になるまでの時間",
    body: `
<p class="lede">口座の利率は、2通りの言い方ができる。<b>APR</b>（年率）は、複利計算の前の年間の利率だ。<b>APY</b>（年利回り）は、複利を含めて、残高が実際に1年で得るものだ。</p>
<div class="eq">APY = (1 + APR/<i>n</i>)<sup><i>n</i></sup> − 1</div>
${apyTable}
<p>利息が複利計算される頻度が高いほど、同じ APR でも APY は高くなる。普通預金や定期預金（CD）は APY を掲げるので、条件を直接比べられる。ローンやクレジットカードは APR で示される。</p>
<p><b>72の法則</b>は、お金が倍になるまでの時間を見積もる。72を、パーセントで表した年利で割る。図は、${money(S.P)}を3つの利率で増やす。</p>
${dblTable}
<p>利率を2倍にすると、倍になるまでの時間はおよそ半分になる。働く一生にわたると、その差は大きい。${pc(M.DBL[1], 0)}なら、${4 * M.DBL72[1]}年でお金はおよそ4回倍になり、最初の16倍になる。${pc(M.DBL[0], 0)}では、2回だけだ。</p>`,
    cam: cam1('apy'), lit: 'r1', look: {}, scene: 'apy',
    fig: "3%、6%、9%での倍増",
  },
  {
    kicker: '3.1', title: "貯める動機づけ", sub: "自動積立、退職貯蓄制度、医療貯蓄口座",
    body: `
<p class="lede">制度によって、貯めるのを楽にしたり、安くしたりできる。</p>
<ul>
<li><b>自動積立プラン</b>は、給料日ごとに決まった額を、使われる前に貯蓄へ移す。</li>
<li>雇用主の401(k)やIRAのような<b>退職貯蓄制度</b>は、退職に備えて貯めるときに、税金を節約できるようにする。多くの雇用主は<b>マッチング拠出</b>を上乗せする。</li>
<li><b>医療貯蓄口座</b>（HSA）は、医療関連の支出のために取っておいたお金について、税金を節約できるようにする。</li>
</ul>
<p>仮想の例として、ある従業員が給料のたびに${money(I.contrib)}を税引き前の退職貯蓄制度に入れるとする。この${money(I.contrib)}には${pc(I.tax, 0)}の所得税がかからないので、手取りは${money(M.INC_TAKE)}しか減らない。${money(I.contrib)} − ${pc(I.tax, 0)} × ${money(I.contrib)} だ。</p>
<p>雇用主は、拠出の${pc(I.match, 0)}、${money(M.INC_MATCH)}をマッチングする。すると、手取り${money(M.INC_TAKE)}の犠牲で${money(M.INC_TOTAL)}が貯蓄に入る。手放した1ドルあたり、ほぼ${(M.INC_TOTAL / M.INC_TAKE).toFixed(1)}ドルが貯まる。</p>
<p>マッチングを受け取らないのは、お金を置き去りにすることだ。だから、予算に少しでも余裕のある家計は、たいてい、満額のマッチングを受けられるだけは拠出する。</p>`,
    cam: cam1('incent'), lit: 'match', look: {}, scene: 'incent',
    fig: "$200の拠出",
  },
  {
    kicker: '3.1', title: "貯蓄の壁", sub: "収入、支出、そして心",
    body: `
<p class="lede">貯蓄を妨げる壁には、お金にまつわるものがある。<b>収入が安定しない</b>こと（季節労働、ギグワーク、歩合）や、<b>収入を上回る経常的な支出</b>で、貯めるお金が残らない。</p>
<p>ほかに、心理的なものもある。</p>
<ul>
<li><b>即時の満足</b>：今の報酬のほうが、あとのもっと大きな報酬より大きく感じられる。</li>
<li><b>衝動買い</b>：計画にない買い物が計画を押しのける。</li>
<li><b>ライフスタイルのインフレ</b>：収入が増えると支出も増えるので、昇給が貯蓄にならない。</li>
</ul>
<p>図は、年収${money(L.inc0)}で、毎年${pc(L.g, 0)}昇給する仮想の従業員を追う。支出は${money(L.spend0)}から始まる。支出が収入に歩調を合わせて増えると（赤）、1年目に貯まるのは${money(L.inc0 - L.spend0)}、${L.years}年間で${money(M.LIFE_SAVED_A)}だ。支出の伸びを${pc(L.held, 0)}、つまりほぼ物価の上昇ペースに抑えると（青）、昇給の大半が貯蓄に回り、同じ${L.years}年間で${money(M.LIFE_SAVED_B)}になる。</p>
<p>貯蓄の自動化、目標の設定、計画外の買い物の前に待つことは、どれもこうした力に逆らう働きをする。</p>`,
    cam: cam1('barrier'), lit: 'lifestyle', look: {}, scene: 'barrier',
    fig: "ライフスタイルのインフレ",
  },
  {
    kicker: '3.1', title: "PESTEL の要因と貯蓄", sub: "経済、インフレ、税金、法律",
    body: `
<p class="lede">家計の外にある要因は、貯蓄にどれだけの価値があるかも、貯めることがどれだけ難しいかも変える。</p>
<p><b>経済的要因。</b>経済の安定と成績は、収入と生活費に影響する。景気が弱いと収入を失うことがあり、強いと生活費が上がることがある。どちらでも、必要な支出を引いたあとに貯められる額が減りうる。</p>
<p><b>インフレ</b>は、商品やサービスの価格の上昇で、貯蓄の<b>購買力</b>を削る。同じドルでも、あとでは買えるものが減る。図では、${money(F.P)}を年${pc(F.rate, 0)}の口座に置き、物価が年${pc(F.infl, 0)}上がる。${F.years}年後、残高は${money(M.INF_NOM)}（青）だが、買えるものは今の${money(M.INF_REAL)}で買えるものと同じだ（赤）。この予想される損失は、貯蓄する気をくじいたり、貯める人をより高い利回りの手段へ向かわせたりする。</p>
<p><b>政治的要因。</b>政府の税制は、貯蓄を後押しできる。退職、医療、育児などの目的で指定の口座に入れた分を、課税所得から除いてよい場合がある。</p>
<p><b>法的要因。</b>政府機関は、商業銀行や信用組合のような金融機関を規制して、消費者を守り、金融機関を安定させる。FDIC は銀行の預金を、NCUA は信用組合の預金を保険で守り、Consumer Financial Protection Bureau（消費者金融保護局）は消費者金融の法律を執行する。</p>`,
    cam: cam1('pestel'), lit: 'real', look: {}, scene: 'pestel',
    fig: "ドルと、それで買えるもの",
  },
  {
    kicker: '3.1', title: "貯蓄計画", sub: "いくら、何のために、いつまでに",
    body: `
<p class="lede">消費者がいくら貯めるかは、個人的・経済的な<b>目標</b>と、現在の<b>収入と支出</b>で決まる。目標がはっきりしていて、壁が少ない人は、より多く貯める傾向がある。</p>
<p>計画は、目標を月々の金額に変える。仮想の貯める人が、${G.months}か月後に車の頭金${money(G.amt)}がほしい。口座は年利${pc(G.apr, 0)}（APR）、毎月複利だ。利息は月あたり${pc(G.apr, 0)} ÷ 12なので、毎月の積立額は</p>
<div class="eq">${money(G.amt)} × <i>i</i> ÷ ((1 + <i>i</i>)<sup>${G.months}</sup> − 1) = ${m2(M.GOAL_DEP)}</div>
<p>積立元本は合計${m2(M.GOAL_IN)}（青）で、利息が${m2(M.GOAL_INT)}を加える（赤）。利息がなければ、月${m2(G.amt / G.months)}が必要になる。期間が短いと、利息のできる仕事はほとんどない。短期の目標の大半は、貯める人自身の積立だ。</p>
<p><b>緊急用の積立</b>は、たいてい最初に作る。よくある目安は、必要不可欠な支出の${M.EMERG.lo}〜${M.EMERG.hi}か月分だ。必需の支出が月${money(M.EMERG.essentials)}なら${money(M.EMERG.lo * M.EMERG.essentials)}〜${money(M.EMERG.hi * M.EMERG.essentials)}で、すぐに安全に引き出せる場所に置く。</p>
<p>そのうえで計画は、予算を確かめる。支出を引いたあとの収入から、月${m2(M.GOAL_DEP)}を出せるか。出せなければ、目標の金額、期日、または支出を変えなければならない。</p>`,
    cam: cam1('plan'), lit: 'pdep', look: {}, scene: 'plan',
    fig: "目標に向けた積立",
  },
  {
    kicker: '3.1', title: "貯蓄手段", sub: "普通預金、マネーマーケット口座、定期預金（CD）",
    body: `
<p class="lede">消費者は、貯める額、目標、期間、PESTEL の要因、そして銀行や信用組合が提供する<b>貯蓄手段</b>のメリットとコストによって、貯蓄をどう、どこに置くかを選ぶ。</p>
<ul>
<li><b>普通預金口座</b>は、ふつう利息がつく預金口座だ。月額の手数料がかかることがある。</li>
<li><b>マネーマーケット口座</b>も似ているが、最低預入額が大きく、月額の手数料が高いことがある。その代わり利率が高く、現金を引き出しやすい。</li>
<li><b>定期預金</b>（CD）は、3つの中で利率がふつう最も高く、月額の手数料もかからないが、お金は一定の期間、たいてい1か月から5年、引き出せなくなる。最低預入額も大きいのがふつうだ。</li>
</ul>
<p>ある銀行の仮想の条件を挙げる。</p>
${vehTable}
<p>トレードオフは、利率が高いほど最低額が高いか、引き出しにくいことだ。${money(M.VEH_BIG)}なら、CDが最も多く稼ぐ。${money(M.VEH_SMALL)}だと、マネーマーケット口座の最低額に届かず、手数料が利息を上回り、お金を寝かせておけるのでなければ、普通預金口座が勝つ。</p>
<p>消費者は、リスク、場所、便利さ、評判も比べる。3つとも<b>連邦政府の保険つき</b>だ。銀行が破綻しても、預金者は、1人の預金者、1つの銀行、1つの所有区分あたり${money(M.FDIC.limit)}までは預金を失わない。1つの銀行に1人の名義で${money(M.FDIC.bal)}を預けている人は、${money(M.FDIC_OVER)}が保険の対象外になる。</p>`,
    cam: cam1('vehicles'), lit: 'v-mma', look: {}, scene: 'vehicles',
    fig: "1年間の利息から手数料を引いたもの",
  },
  {
    kicker: '3.1', title: "当座預金、決済アプリ、暗号資産", sub: "残りのお金がある場所",
    body: `
<p class="lede">貯蓄でないお金は、<b>現金</b>か、同じく連邦政府の保険つきの預金口座である<b>当座預金口座</b>に置かれることがある。</p>
<p>当座預金口座は、頻繁な取引のために作られている。入金、出金、デビットカードでの買い物、支払いだ。利息はふつう、ほとんどつかないか全くつかず、月額の維持手数料や、残高を超えて使ったときの<b>当座貸越手数料</b>などがかかることがある。消費者は、手数料、引き出しやすさ（ATM、オンラインバンキング）、日々の支出での便利さで選ぶ。</p>
<p>貯蓄を次のものに置く人もいる。</p>
<ul>
<li><b>モバイル決済アカウント</b>：お金を使いやすくする。</li>
<li><b>暗号資産の口座</b>：利用者は資産として値上がりすることを期待するが、価格が急落することもある。</li>
</ul>
<p>保険のある金融機関が提供するものでなければ、これらは<b>連邦政府の保険の対象外</b>で、ふつう利息はつかない。</p>
<p>図は、お金を置ける場所を、引き出しやすさと利息の多さで並べている。青は保険あり、赤は保険なしだ。両方で一番という手段はない。引き出しやすいほど、利息は少ない。家計はたいてい、お金を分散させる。支出用には当座預金、緊急用の積立には普通預金、当分使わないお金にはCDやマネーマーケット口座だ。</p>`,
    cam: cam1('access'), lit: 'uninsured', look: {}, scene: 'access',
    fig: "引き出しやすさと利息",
  },
  {
    kicker: '3.2', title: "人が借りる理由と、貸す人", sub: "銀行、信用組合、その他の貸し手",
    body: `
<p class="lede">消費者は、たいてい、今の収入と貯蓄より高い商品やサービス、たとえば車、家、大学の学費を買うために借りる。緊急事態に対応するため、買い物のあいだ貯蓄を手つかずに保つため、あるいは便利さのために借りることもある。</p>
<p><b>商業銀行</b>と<b>信用組合</b>は、貯める人から受け入れた預金を元手に、消費者、企業、非営利団体、政府に貸す。図では、預金が貯める人から入り（青）、借り手への貸付として出ていく（赤）。借り手は利息をつけて返し、銀行は貯める人にそれより低い利率を払って、差額を手元に残す。</p>
<p>貸し出した預金が${money(M.BANK.amt)}で、${pc(M.BANK.dep, 0)}を払い、${pc(M.BANK.loan, 0)}を取る仮想の銀行は、貯める人に年${money(M.BANK_PAYS)}を払い、${money(M.BANK_EARNS)}を受け取る。差の${money(M.BANK_SPREAD)}が、経費、返済されない貸付の損失、そして利益を賄う。</p>
<p>その他の貸し手。</p>
<ul>
<li><b>クレジットカード会社</b>。</li>
<li><b>小売店</b>：店のカードと、レジでの分割払い。</li>
<li><b>住宅ローンの貸し手</b>：住宅向け。</li>
<li><b>オルタナティブ金融サービス</b>：ペイデイローン、小切手換金サービス、即日の税還付で、高いコストでお金を前貸しする。</li>
</ul>`,
    cam: { target: [ST.lend, 0.4, -1], az: -6, el: 30, dist: 42 }, lit: 'bank', look: {}, scene: 'lend',
    fig: "預金が貸付になる",
  },
  {
    kicker: '3.2', title: "担保つき債務と無担保債務", sub: "負債、利息、担保",
    body: `
<p class="lede">借入は、個人の<b>負債</b>、つまり借金を生む。ローンは、利息をつけて返さなければならない。</p>
<p>利率と返済の条件は、次によって変わる。</p>
<ul>
<li><b>貸し手</b>。</li>
<li><b>ローンの種類</b>。</li>
<li><b>借入額</b>。</li>
<li>借り手の<b>信用履歴</b>。</li>
</ul>
<p>車や家のように<b>担保</b>になりうるものを買うためのローンは<b>担保つきローン</b>だ。借り手が返さなければ、貸し手は車や家を取り上げられる。貸し手のリスクは小さいので、担保つきローンは、<b>無担保</b>の一般的な消費者ローンより、ふつう利率が低い。</p>
<p>信用がよい借り手1人の、仮想の APR を挙げる。</p>
${kindTable}
<p>同じ${money(M.KIND_PRINC)}でも、住宅ローンなら年${money(M.kindInt(M.KINDS[0][1]))}、クレジットカードの残高なら${money(M.kindInt(M.KINDS[3][1]))}かかる。この差があるから、大きな買い物をカードで払って残高を持ち越すのは、最も高くつく借り方の1つなのだ。</p>`,
    cam: cam1('secured'), lit: 'secured', look: {}, scene: 'secured',
    fig: "ローンの種類ごとの APR",
  },
  {
    kicker: '3.2', title: "消費者保護", sub: "明確な条件、公正な取り立て、平等な機会",
    body: `
<p class="lede">消費者保護法は、貸し手に信用の条件をはっきり明示することを求め、債務の取り立て方を規制し、差別的な貸付を禁じている。</p>
<ul>
<li><b>Truth in Lending Act</b>（貸付真実法、1968年）は、貸し手に、借り手が署名する前に、信用のコストを標準の表示枠で開示するよう求める。${money(LN.P)}を${pc(LN.apr, 0)}で${LN.n}か月借りる仮想の自動車ローンの場合を図に示す。<b>APR</b>は${pc(LN.apr, 2)}、<b>金融費用</b>は${m2(M.LOAN_INT)}、<b>融資額</b>は${m2(LN.P)}、<b>支払総額</b>は${m2(M.LOAN_TOTAL)}だ。</li>
<li><b>Fair Debt Collection Practices Act</b>（公正債権回収法、1977年）は、債権回収業者にできることを制限する。嫌がらせ、脅し、虚偽の発言は禁止で、不適切な時間帯の電話もできない。</li>
<li><b>Equal Credit Opportunity Act</b>（信用機会均等法、1974年、1976年に拡大）は、貸し手が、人種、肌の色、宗教、出身国、性別、婚姻状況、年齢、または収入が公的扶助によるものであることを理由に差別することを禁じる。</li>
</ul>
<p>この開示によって、条件が比べられるようになる。同じ額の2つのローンは、手数料や条件が違っても、APR と金融費用で並べて比較できる。</p>`,
    cam: { target: [ST.protect, -0.4, 0], az: -4, el: 14, dist: 37 }, lit: 'apr', look: {}, scene: 'protect',
    fig: "Truth in Lending（貸付真実法）の表示枠",
  },
  {
    kicker: '3.2', title: "信用力", sub: "貸し手が債務不履行のリスクをどう判断するか",
    body: `
<p class="lede">貸し手は、借り手が<b>債務不履行</b>、つまりローンを返さないリスクを負う。だから貸し手は、リスクの低い人に貸したがる。既存の借金が少なく、収入と貯蓄が多く、ローンをきちんと期日どおりに返してきた履歴がある人だ。</p>
<p>借り手の<b>信用力</b>を判断するために、貸し手は収入、貯蓄、既存の借金の情報を集め、借り手の<b>信用報告書</b>、つまり過去の信用の利用記録を読む。</p>
<p>指標の1つが<b>負債収入比率</b>で、月々の借金の返済額を月の総収入で割ったものだ。月収${money(M.DTI.gross)}で借金の返済が月${money(M.DTI.debt)}の借り手の比率は${pc(M.DTI_R, 0)}になる。低いほど、借り手には新しい返済を引き受ける余裕がある。</p>
<p>リスクの高い借り手にも貸す貸し手は、より高い利率を取る。図は、FICO のスコア帯ごとの仮想の自動車ローン金利を示す。</p>
${tierTable}
<p>オルタナティブ金融サービスは、最もリスクの高い借り手に、最も高いコストで貸す。借りた${money(M.PAYDAY.per)}につき手数料${money(M.PAYDAY.fee)}で${M.PAYDAY.days}日間のペイデイローンは、APR が ${M.PAYDAY.fee} ÷ ${M.PAYDAY.per} × 365 ÷ ${M.PAYDAY.days} = ${pc(M.PAYDAY_APR, 0)} になる。</p>`,
    cam: cam1('credit'), lit: 'you', look: {}, scene: 'credit',
    fig: "よいスコアで、低い利率",
  },
  {
    kicker: '3.2', title: "信用情報報告書とスコア", sub: "信用情報機関が記録するものと、それを見る人",
    body: `
<p class="lede"><b>信用情報機関</b>（信用調査会社）が信用報告書を作る。全国規模の3社は、Equifax、Experian、TransUnion だ。</p>
<p>各社は、消費者が金融機関と取引するたびに情報を集める。口座の開設、銀行ローンの借入、クレジットカードの申込み、支払い（または支払いの遅れ）だ。報告書には、消費者の口座、残高、利用限度額、支払い履歴、最近の信用の申込みが並ぶ。</p>
<p>報告書には、消費者の過去の信用の利用をまとめた<b>信用スコア</b>が含まれるか、その土台になる。最も広く使われる FICO スコアは、300から850までだ。FICO が5つの要素につける一般的な比重は次のとおり。</p>
<ul>${M.FICO.map(([n, w]) => `<li><b>${n}</b>: ${pc(w, 0)}</li>`).join('')}</ul>
<p>「借入額」には<b>信用利用率</b>が含まれる。残高を利用限度額で割ったものだ。限度額${money(M.UTIL.limit)}に対して残高${money(M.UTIL.bal)}なら、利用率は${pc(M.UTIL_R, 0)}。残高を減らすと比率が下がり、スコアが上がりやすくなる。</p>
<p>報告書は、見込みのある<b>貸し手</b>、<b>雇用主</b>、<b>家主</b>、<b>保険会社</b>、<b>政府機関</b>と共有されることがある。消費者は、AnnualCreditReport.com で各社から自分の報告書を最大で週に1回無料で入手し、その中の誤りに異議を申し立てられる。</p>`,
    cam: { target: [ST.score, 0.2, 0], az: -3, el: 4, dist: 31 }, lit: 'f0', look: {}, scene: 'score',
    fig: "FICOスコアの構成",
  },
  {
    kicker: '3.2', title: "ローンの支払い", sub: "分割返済と、債務の重さ",
    body: `
<p class="lede"><b>分割返済</b>のローンは、毎月同じ額で返済される。毎回の支払いは、まず残っている残高にかかるその月の利息を賄い、残りが元本の返済に回る。</p>
<div class="eq">返済額 = <i>P</i> × <i>i</i> ÷ (1 − (1 + <i>i</i>)<sup>−<i>n</i></sup>)</div>
<p><i>P</i> は借入額、<i>i</i> は APR ÷ 12、<i>n</i> は月数だ。${money(LN.P)}を${pc(LN.apr, 0)}で${LN.n}か月借りると、返済額は${m2(M.LOAN_PAY)}になる。最初の月の利息は ${money(LN.P)} × ${pc(LN.apr, 0)} ÷ 12 = ${m2(M.LOAN_FIRST.int)} なので、残高を減らすのは${m2(M.LOAN_FIRST.prin)}だけ。最後の返済では、利息は${m2(M.LOAN_LAST.int)}になる。借り手が払う総額は${m2(M.LOAN_TOTAL)}で、そのうち${m2(M.LOAN_INT)}が利息だ。</p>
<p><b>借金が大きいほど、利率が高いほど、毎月の返済額は高くなる</b>。ローンが2倍なら月${m2(M.LOAN_X2)}、同じローンを${pc(M.LOAN_HI.apr, 0)}なら${m2(M.LOAN_HI.pay)}だ。期間が長いと返済額は下がるが、利息の総額は増える。</p>
${termTable}
<p>借金が多いと、家計の財務を傷つける。返済に、貯めたり他の支出に使ったりできたはずの収入が取られる。収入を失ったときや、返済が払える額を超えたときに、借り手は返済に苦しむことがある。</p>`,
    cam: { target: [ST.loan + 0.1, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'lint', look: {}, scene: 'loan',
    fig: "毎回の支払いと残高",
  },
  {
    kicker: '3.2', title: "クレジットカード", sub: "最低支払額と、高金利の借金を先に返すこと",
    body: `
<p class="lede">クレジットカードは回転式のローンだ。持ち主は限度額まで借り、返し、また借りられる。支払期日を過ぎて持ち越した残高には、ふつう高い無担保の利率で利息がかかる。</p>
<p>カードが求めるのは<b>最低支払額</b>だけだ。仮想の例で、残高${money(C.B)}、APR ${pc(C.apr, 0)}（月${pc(M.CARD_I, 0)}）、最低支払額は残高の${pc(C.minPct, 0)}か${money(C.floor)}の多いほう、新しい買い物はなしとする。</p>
${cardTable}
<p>最初の月の利息は${money(M.CARD_INT1)}なので、${m2(M.CARD_M1)}の最低額の大半は利息に回る。残高が減ると、最低額も減っていく。月${money(C.fixed)}を払えば${M.CARD_FIX.months}か月で完済でき、利息は${m2(M.CARD_MIN.interest - M.CARD_FIX.interest)}節約できる。</p>
<p>借り手は、高い信用スコアを保ち、よりよい条件を探し、クレジットカードの残高のような<b>高金利の借金</b>を<b>できるだけ早く返す</b>ことで、借金の影響を抑える。借金がいくつかあるときは、いちばん金利の高いものに余分なお金を先に回す（<b>アバランチ法</b>）と、利息が最も少なくて済む。</p>`,
    cam: cam1('card'), lit: 'minpay', look: {}, scene: 'card',
    fig: "最低額と月$150の比較",
  },
  {
    kicker: '3.2', title: "よりよい条件と、抜け出す道", sub: "信用スコア、頭金、債務の救済",
    body: `
<p class="lede">消費者は、<b>期日どおりに支払い</b>、<b>既存の借金を返し</b>、<b>クレジットカードを控えめに使う</b>ことで、信用スコアを上げられる。</p>
<p>よりよい条件（低い利率と手数料）は、よりよいスコア、複数の貸し手の<b>オファーの比較</b>、そして車や家のような大きな買い物の<b>頭金</b>から生まれる。頭金とは、価格のために払う収入や貯蓄のことで、借りる額が減り、貸し手のリスクも小さくなる。${money(M.CAR.price)}の車を${M.CAR.n}か月で買う仮想の例を挙げる。</p>
${carTable}
<p>よいスコアで利息が${money(M.CAR_CASES[0].int - M.CAR_CASES[1].int)}節約できる。さらに${pc(M.CAR.down, 0)}の頭金で${money(M.CAR_CASES[1].int - M.CAR_CASES[2].int)}多く節約でき、返済額は月${m2(M.CAR_CASES[1].pay - M.CAR_CASES[2].pay)}下がる。</p>
<p>返せない借金には結果がついてくる。延滞料、取り立て、スコアの低下、そして車の差し押さえのような財産の押収だ。借り手は<b>債務管理の支援</b>を求められる。たとえば、非営利の信用カウンセラーが月々の支払いを1本にまとめ、ときには低い利率にしてくれる。</p>
<p>最後の手段である<b>破産</b>は、一部の借金をなくし、残りに返済計画を立てる法的な手続きだ。Chapter 7 は一部の資産を売って、残るほとんどの借金を免除する。Chapter 13 は3〜5年の返済計画を立てる。ほとんどの学生ローンや養育費のような一部の借金は、ふつう免除されず、破産は信用報告書に最長10年残ることがある。</p>`,
    cam: cam1('terms'), lit: 'tint', look: {}, scene: 'terms',
    fig: "車のコスト",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const c = s => M.clk(s);
const yrOf = (s, n, a = 0.04, b = 0.8) => n * M.grow(c(s), a, b);
export const PLATES = {
  deposits: { text: `毎月${money(M.OPEN.d)}を積み立てる：年${money(M.OPEN.d * 12)}。各棒は${M.OPEN.step}年ごとの終わりの残高で、青はそのなかの積立元本。`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['year', y.toFixed(1)], ["ここまでの積立", money(M.openIn(y))]]; } },
  interest: { text: "利息：積立元本と、すでに得た利息に対して払われる。約25年後に、積立元本を上回る。", facts: s => { const y = yrOf(s, M.OPEN.years); return [["ここまでの利子", money(M.openBal(y) - M.openIn(y))], [`${M.OPEN.years}年後`, money(M.OPEN_INT)]]; } },
  balance: { text: `残高：積立元本に利息を加えたもの。APR ${pc(M.OPEN.apr, 0)}、毎月複利。`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['balance', money(M.openBal(y))], [`${M.OPEN.years}年後`, money(M.OPEN_END)]]; } },
  pay: { text: "手取り収入：収入から税金などの控除を引いて残るもの。", facts: () => [["月", money(P.net)]] },
  spend: { text: "必要なものと欲しいものへの支出。使わなかった分はすべて貯蓄にできる。", facts: () => [["月", money(P.spend)], ['share', pc(P.spend / P.net, 0)]] },
  saving: { text: "毎月の給料から取り分けた部分を、3つの目標に分けたもの。", facts: () => [["月", money(M.SAVE)], ["手取り収入に占める割合", pc(M.SAVE_RATE, 0)], ...P.goals.map(([n, a]) => [n, money(a)])] },
  ...Object.fromEntries(P.goals.map(([n, a], i) => [`g${i}`, { text: `${n}に向けた貯蓄が、月ごとに増えていく。グラスは1年分の貯蓄。`, facts: s => { const m = Math.min(P.months, Math.floor(P.months * M.grow(c(s), 0.03, 0.85) + 1e-6)); return [["月", money(a)], ["ここまでの貯蓄", money(a * m)], [`${P.months}か月後`, money(a * P.months)]]; } }])),
  simple: { text: `単利：毎年、元の${money(S.P)}の${pc(S.r, 0)}で、利息には決してかからない。`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.simple(S.P, S.r, y))]]; } },
  compound: { text: `複利：毎年、利息を含む残高全体の${pc(S.r, 0)}。`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.fv(S.P, S.r, 1, y))]]; } },
  ioi: { text: "それまでの利息についた利息：複利と単利の差。", facts: s => { const y = yrOf(s, S.years); return [["現在の差", m2(M.fv(S.P, S.r, 1, y) - M.simple(S.P, S.r, y))], [`${S.years}年目まで`, m2(M.SI_COMP - M.SI_SIMPLE)]]; } },
  ...Object.fromEntries(M.DBL.map((r, i) => [`r${i}`, { text: `${money(S.P)}が年${pc(r, 0)}で増えていく。毎年複利。`, facts: () => [["72の法則", `${M.DBL72[i]} years`], ["正確に倍になる時間", `${M.dblExact(r).toFixed(2)} years`], ["24年後", m2(S.P * (1 + r) ** 24)]] }])),
  take: { text: "従業員自身のお金：拠出額から、それで節約できる所得税を引いたもの。これが手取りの減る額だ。", facts: () => [['contribution', money(I.contrib)], ["手取りの減少", money(M.INC_TAKE)]] },
  taxsave: { text: `納めずに済む所得税：拠出額は、${pc(I.tax, 0)}の税率の課税所得から除かれる。`, facts: () => [["節約できた税金", money(M.INC_TAXSAVE)]] },
  match: { text: `雇用主のマッチング拠出：従業員が入れた額の${pc(I.match, 0)}。`, facts: () => [['match', money(M.INC_MATCH)], ["貯蓄の合計", money(M.INC_TOTAL)], ["手放した$1あたりの貯蓄", `$${(M.INC_TOTAL / M.INC_TAKE).toFixed(2)}`]] },
  income: { text: `収入：年${money(L.inc0)}、毎年${pc(L.g, 0)}ずつ上がる。`, facts: s => { const y = yrOf(s, L.years); return [['year', y.toFixed(1)], ['income', money(M.lifeInc(y))]]; } },
  lifestyle: { text: "昇給のたびに増える支出：ライフスタイルのインフレ。赤い帯が貯蓄にあたる。", facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeA(y))], ["今年の貯蓄", money(M.lifeInc(y) - M.lifeA(y))], [`${L.years}年間の貯蓄`, money(M.LIFE_SAVED_A)]]; } },
  held: { text: `支出の伸びを${pc(L.held, 0)}に抑える。青い帯は、昇給が貯蓄に足す分。`, facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeB(y))], ["今年の貯蓄", money(M.lifeInc(y) - M.lifeB(y))], [`${L.years}年間の貯蓄`, money(M.LIFE_SAVED_B)]]; } },
  nominal: { text: `ドルでの残高：${money(F.P)}が年${pc(F.rate, 0)}を稼ぐ。`, facts: s => { const y = yrOf(s, F.years); return [['year', y.toFixed(1)], ['balance', money(M.infNom(y))]]; } },
  real: { text: `残高で買えるもの。今のドルで、物価が年${pc(F.infl, 0)}上がる場合。`, facts: s => { const y = yrOf(s, F.years); return [["購買力", money(M.infReal(y))], [`${F.years}年後`, money(M.INF_REAL)]]; } },
  lost: { text: "失われた購買力：利息より速く上がる物価。", facts: s => { const y = yrOf(s, F.years); return [["ここまでの損失", money(M.infNom(y) - M.infReal(y))]]; } },
  pdep: { text: "貯める人自身の積立。月に1回。", facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [['deposit', m2(M.GOAL_DEP)], ["ここまでの積立", m2(M.GOAL_DEP * m)]]; } },
  pint: { text: `APR ${pc(G.apr, 0)}、毎月複利の、残高にかかる利息。`, facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [["ここまでの利子", m2(M.goalBal(m) - M.GOAL_DEP * m)], [`${G.months}か月後`, m2(M.GOAL_INT)]]; } },
  goal: { text: "目標：車の頭金。", facts: () => [['amount', money(G.amt)], ['time', `${G.months} months`], ["必要な積立額", `${m2(M.GOAL_DEP)}/月`]] },
  ...Object.fromEntries(M.VEH.map(v => [`v-${v.key}`, { text: `${v.name}：${money(M.VEH_BIG)}と${money(M.VEH_SMALL)}についての、1年間の利息から手数料を引いたもの。`, facts: () => [['APY', pc(v.apy, 2)], ["開設の最低額", money(v.min)], ["月額の手数料", v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none'], [`on ${money(M.VEH_BIG)}`, m2(M.vehNet(v, M.VEH_BIG))], [`on ${money(M.VEH_SMALL)}`, `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${m2(Math.abs(M.vehNet(v, M.VEH_SMALL)))}`]] }])),
  insured: { text: `連邦政府の保険つきの預金：保険のある銀行や信用組合の当座預金、普通預金、マネーマーケット口座、CD。1人の預金者、1つの機関、1つの所有区分あたり${money(M.FDIC.limit)}まで。`, facts: () => M.SPOTS.filter(p => p.ins).map(p => [p.name, 'insured']) },
  uninsured: { text: "連邦政府の保険の対象外で、ふつう利息もつかない：現金、モバイル決済アカウントや暗号資産の残高。保険のある機関が預かる場合を除く。", facts: () => M.SPOTS.filter(p => !p.ins).map(p => [p.name, "保険なし"]) },
  savers: { text: "貯める人はお金を預け、その利息を受け取る。", facts: () => [["支払われる利率", pc(M.BANK.dep, 0)], [`${money(M.BANK.amt)}で1年間`, money(M.BANK_PAYS)]] },
  borrowers: { text: "借り手はローンを受け取り、利息をつけて返す。", facts: () => [["課される利率", pc(M.BANK.loan, 0)], [`${money(M.BANK.amt)}で1年間`, money(M.BANK_EARNS)]] },
  bank: { text: "銀行や信用組合は、受け入れた預金を貸し出す。利率の差が、経費、損失、利益を賄う。", facts: () => [['spread', money(M.BANK_SPREAD)], ["預金の額", money(M.BANK.amt)]] },
  others: { text: "その他の貸し手：クレジットカード会社、小売店、住宅ローンの貸し手、オルタナティブ金融サービス（ペイデイローン、小切手換金、即日の税還付）。灰色で示す。", facts: () => M.LENDERS.map(n => [n, '']) },
  secured: { text: "担保つきローン：担保に裏づけられ、返済されなければ、貸し手は家や車を取り上げられる。", facts: () => M.KINDS.filter(k => k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  unsecured: { text: "無担保ローン：借り手の約束だけに裏づけられるので、利率が高い。", facts: () => M.KINDS.filter(k => !k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  apr: { text: "年率（APR）：手数料を含む信用のコストを、年率で表したもの。オファーを比べるときの数字。", facts: () => [['APR', pc(LN.apr, 2)]] },
  fincharge: { text: "金融費用：その信用にかかるドルの額。利息と手数料のすべて。", facts: () => [["金融費用", m2(M.LOAN_INT)]] },
  financed: { text: "融資額：実際に提供される信用。", facts: () => [["融資額", m2(LN.P)]] },
  totalpay: { text: "支払総額：予定された支払いをすべて終えたとき、借り手が払っている額。", facts: () => [['payments', `${LN.n} × ${m2(M.LOAN_PAY)}`], ['total', m2(M.LOAN_TOTAL)]] },
  laws: { text: "連邦の消費者信用法：Truth in Lending Act（貸付真実法、1968年）、Equal Credit Opportunity Act（信用機会均等法、1974年）、Fair Debt Collection Practices Act（公正債権回収法、1977年）。", facts: () => [["条件を開示する", "Truth in Lending Act"], ["公正に取り立てる", "Fair Debt Collection Practices Act"], ["差別の禁止", "Equal Credit Opportunity Act"]] },
  tiers: { text: "FICO の5つのスコア帯ごとの仮想の自動車ローンの APR：借り手のリスクが高いほど、利率も高い。", facts: () => M.TIERS.map(t => [`${t[2]} (${t[0]}–${t[1] - 1})`, pc(t[3], 0)]) },
  you: { text: "スコア帯を上がっていく借り手。", facts: s => { const sc = 300 + 549 * M.grow(c(s), 0.04, 0.8), t = M.TIERS.find(x => sc < x[1]) || M.TIERS.at(-1); return [['score', `${Math.round(sc)}`], ['range', t[2]], ["提示される APR", pc(t[3], 0)]]; } },
  ...Object.fromEntries(M.FICO.map(([n, w], i) => [`f${i}`, { text: `${cap(n)}: ${["過去の請求書を期日どおりに払ったかどうか。延滞、取り立て、破産はマイナスになる", "どれだけ借りているか、使える信用のうちどれだけを使っているか", "口座を開いてからどれだけ経つか", "最近、いくつの口座を開いたか、申し込んだか", "信用の種類の多さ：カード、分割払いのローン、住宅ローン"][i]}.`, facts: () => [['weight', pc(w, 0)]] }])),
  lprin: { text: "毎回の支払いのうち、残高を減らす部分。最初は小さく、利息が減るにつれて大きくなる。", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['principal', m2(r.prin)]]; } },
  lint: { text: `利息：まだ残っている残高にかかる APR ÷ 12。月${pc(M.LOAN_I, 3)}。`, facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['interest', m2(r.int)], ["合計", m2(M.LOAN_INT)]]; } },
  lbal: { text: "残っている残高。最初はゆっくり、支払いの中で元本に回る分が増えるほど速く減る。", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [["経過した月", `${r.k}`], ['balance', m2(r.bal)]]; } },
  minpay: { text: `最低額だけを払う：残高の${pc(C.minPct, 0)}、最低${money(C.floor)}。残高が減ると、支払いも減る。`, facts: () => [['months', `${M.CARD_MIN.months}`], ["利息の合計", m2(M.CARD_MIN.interest)]] },
  fixpay: { text: `毎月${money(C.fixed)}を払う。`, facts: () => [['months', `${M.CARD_FIX.months}`], ["利息の合計", m2(M.CARD_FIX.interest)]] },
  down: { text: "貯蓄からの頭金：借りる額が減り、利息も減る。", facts: () => M.CAR_CASES.map(k => [k.name, money(k.down)]) },
  borrowed: { text: "借入額：価格から頭金を引いたもの。", facts: () => M.CAR_CASES.map(k => [k.name, money(k.P)]) },
  tint: { text: `${M.CAR.n}か月間に払う利息。`, facts: () => M.CAR_CASES.map(k => [k.name, `${m2(k.int)} at ${pc(k.r, 0)}`]) },
};
