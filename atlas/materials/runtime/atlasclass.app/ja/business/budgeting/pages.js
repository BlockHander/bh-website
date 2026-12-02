// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const usd = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const usd0 = v => '$' + Math.round(v).toLocaleString('en-US');
const pc = (v, n = 1) => `${+(v * 100).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const camP = (key, el = 16, y = 0, dist = 28) => ({ target: [ST[key], y, 0], az: -6, el, dist });

const [A, Bp] = M.PLANS, [ana, ben] = M.SAVERS;
const stubTable = tbl(['line', "今回の給料", 'kind'], [["総支給額", usd(M.GROSS), ''],
  ...M.STUB.map(([n, v, k]) => [n, `−${usd(v)}`, k === 'pre' ? "任意、税引前" : 'mandatory']), ["<b>手取り</b>", `<b>${usd(M.NET)}</b>`, '']]);
const bracketTable = tbl(["課税所得", "その中のドルにかかる税率"], M.BRACKETS.map(([lo, r], i) => [i + 1 < M.BRACKETS.length ? `${usd0(lo)} to ${usd0(M.BRACKETS[i + 1][0])}` : `over ${usd0(lo)}`, pc(r, 0)]));
const egTax = x => M.BRACKETS.map(([lo, r], i) => { const hi = i + 1 < M.BRACKETS.length ? M.BRACKETS[i + 1][0] : Infinity; return x > lo ? `${pc(r, 0)} × ${usd0(Math.min(x, hi) - lo)}` : null; }).filter(Boolean).join(' + ');
const [x1, x2] = M.BR_EG;
const budgetTable = tbl(['line', "月額$", '', ''], [...M.BUDGET.map(([n, v, k, f]) => [n, usd0(v), k, f]), ['saving', usd(M.SAVE), '', ''], ["<b>手取り</b>", `<b>${usd(M.MONTH_NET)}</b>`, '', '']]);
const planTable = tbl(['', "年間保険料", 'deductible', "医療費なし", `医療費${usd0(M.DED_CROSS)}`, `医療費${usd0(3000)}`],
  M.PLANS.map(p => [p.name, usd0(12 * p.prem), usd0(p.ded), usd0(M.planCost(p, 0)), usd0(M.planCost(p, M.DED_CROSS)), usd0(M.planCost(p, 3000))]));
const loanTable = tbl(['offer', "$400を14日間借りるコスト", "年率で表すと"], M.LOANS.map(l => [l.name, usd(M.loanCost(l)), pc(M.loanApr(l), 0)]));
const collegeTable = tbl(["支払いの財源", "年$"], [...M.COLLEGE.map(([n, v]) => [n, usd0(v)]), ["<b>1年の費用</b>", `<b>${usd0(M.COLLEGE_COST)}</b>`]]);
const mortTable = tbl(['', "月々の返済額", 'payments', "利息の合計"], [[`${M.MORT.terms[0]} years`, usd(M.PAY30), 360, usd0(M.INT30)], [`${M.MORT.terms[1]} years`, usd(M.PAY15), 180, usd0(M.INT15)]]);
const assetTable = tbl(['asset', 'risk', "期待収益"], M.ASSETS.map(a => [a.name, a.insured ? "なし：保険あり" : `±${a.risk}ポイント`, `${a.ret}%`]));
const pathTable = tbl(["経過した年", ...[3, 10].map(String)], [['stocks', ...[3, 10].map(y => usd0(M.PATHS[0][y]))], ['bonds', ...[3, 10].map(y => usd0(M.PATHS[1][y]))], ["60/40の組み合わせ", ...[3, 10].map(y => usd0(M.PATHS[2][y]))]]);
const PCT_STOCK_FALL = 1 - M.PATHS[0][3] / M.PATHS[0][2], PCT_MIX_FALL = 1 - M.PATHS[2][3] / M.PATHS[2][2];

export const PAGES = [
  {
    kicker: "第6章", title: "個人の目標、予算、投資", sub: "給料から計画へ",
    body: `
      <p class="lede">家計の長期的な目標（学位、住宅、老後、贈り物）は、給料から支払われる。税金を引いた後、支出を引いた後、そして貯めたお金に時間が働きかけた後に残るお金で賄うのだ。</p>
      <p>この章では、仮想の労働者Mayaを、給与明細から計画までたどる。まず、彼女の手に届く前に給料から引かれるもの：所得税と給与税、そして彼女が選ぶ福利厚生。次に、残りのお金の使い道：予算、吸収しきれない損失に備える保険、何十年も先の目標のために投資する貯蓄。</p>
      <p>この図は、順番がなぜ大切かを示している。${ana.name}は${ana.from}から${ana.to - 1}まで毎年${usd0(M.CMP.per)}を貯めて、そこでやめる。${ben.name}は${ben.from}から${ben.to - 1}まで同じ額を貯める。仮に年${pc(M.CMP.rate, 0)}とすると、${ana.name}の払い込みは${usd0(M.PUT_IN[0])}で、${M.CMP.end}で${usd0(M.AT65[0])}になる。${ben.name}の払い込みは${usd0(M.PUT_IN[1])}で、${usd0(M.AT65[1])}にとどまる。早く始めた短い期間が、遅く始めた長い期間に勝つ。</p>
      <p>これはAP Business with Personal Financeの第5単元で、APテストの範囲外であり、テストの後に学ぶ場合もある。<b>Financial Advisor Project</b>を含む。架空の家計のアドバイザーになって、その収入、税金、支出、保険、投資を分析し、教育、住宅、老後、寄付の目標に向けた計画を提案する。</p>
      <p>この章に出てくる人物、計画、金利、収益は、出典が示されていない限りすべて仮のものである。何を買うべきかについての助言ではない。</p>`,
    cam: cam1('compound', -12, 8), lit: 'ana', look: {}, scene: 'compound',
    fig: "早く始めた短い期間、遅く始めた長い期間",
  },
  {
    kicker: '5.1', title: "個人が払う税金", sub: "所得税、キャピタルゲイン税、給与税、固定資産税、売上税",
    body: `
      <p class="lede">個人は連邦、州、地方の政府に税金を払う。税の種類と額は州によって異なる。</p>
      <ul>
        <li><b>所得税</b>：所得の一定の割合を政府に払う税。従業員の場合、給料のうち一部は雇用主によって<b>源泉徴収</b>され、納付される。年に1回、家計は<b>所得税申告書</b>を提出する。まだ納めるべき分があれば払い、源泉徴収が多すぎれば<b>還付金</b>を受け取る。自営業者には源泉徴収する雇用主がいないので、自分で税金を納める。たいていは四半期ごとの予定納税だ。</li>
        <li><b>キャピタルゲイン税</b>：<b>キャピタルゲイン</b>、つまり株式や家などの資産を買った値段より高く売ったときの利益にかかる税。同じ年次の申告書で報告され、たいていは所得より低い税率になる。1年を超えて保有した資産の連邦税率は、所得に応じて${M.LTCG.join('%, ')}%。</li>
        <li><b>給与税</b>：政府の特定の保険制度の財源にするため、賃金から源泉徴収される（次のページ）。</li>
        <li><b>固定資産税</b>：家、土地、地域によっては車の価値にかかる税で、郡や市から請求される。${usd0(M.PROP.value)}の家に${pc(M.PROP.rate)}の税がかかると、年${usd0(M.PROP_TAX)}になる。支払いは年1回、年2回、または毎月（住宅ローンの返済に含まれることが多い）。</li>
        <li><b>売上税</b>：買ったものの価格にかかる税で、店が徴収して州に納める。${pc(M.SALES.rate, 0)}なら、${usd0(M.SALES.price)}のジャケットは${usd(M.SALES.price + M.SALES_TAX)}になる。</li>
      </ul>
      <p>州によって違いがある。テキサスやフロリダのように賃金に税がかからない州もあれば、オレゴンやニューハンプシャーのように州の売上税がない州もある。どこに住むかで、払う額が変わる。</p>`,
    cam: camP('taxes', 14, 0, 27), lit: 'taxnow', look: {}, scene: 'taxes',
    fig: "5つの税金、5つの徴収者",
  },
  {
    kicker: '5.1', title: "給与税", sub: "社会保障とメディケア",
    body: `
      <p class="lede">一部の<b>給与税</b>は、政府の特定の保険制度の財源になる。給料のたびに源泉徴収され、雇用主が同額の半分を負担する。</p>
      <p>米国で最も大きいのはFICA税だ（IRS、2026年）：</p>
      <ul>
        <li><b>社会保障</b>は、退職給付、障害給付、遺族給付を支払う。賃金の${pc(M.FICA.ss)}を従業員が、${pc(M.FICA.ss)}を雇用主が負担する。年間の上限額までの賃金が対象だ（2026年は${usd0(M.FICA.base2026)}）。</li>
        <li><b>メディケア</b>は、主に65歳以上の人の医療保険。双方が全賃金の${pc(M.FICA.med, 2)}ずつ負担する（従業員は賃金が${usd0(M.FICA.addAt)}を超える部分について、さらに${pc(M.FICA.addMed)}を負担する）。</li>
      </ul>
      <p>したがって、従業員は賃金の${pc(M.FICA_EMP, 2)}を源泉徴収され、雇用主はその上にさらに${pc(M.FICA_EMP, 2)}を払う。<b>失業保険</b>は、仕事を失った労働者に支給されるもので、雇用主が連邦政府と州政府に払う給与税が財源だ。</p>
      <p><b>自営業者</b>や個人請負業者は従業員と雇用主の両方なので、両方の半分を自分で払う：${pc(M.FICA.ss * 2)} + ${pc(M.FICA.med * 2)} = ${pc(M.FICA_SELF)}で、純所得の大部分が対象になる。従業員と同じ報酬を提示された請負業者は、手取りが少なくなる。</p>
      <p>Mayaの${usd0(M.GROSS)}の給料では、社会保障とメディケアに${usd(M.SS)}と${usd(M.MED)}が取られる（${usd0(M.GROSS)}ではなく${usd0(M.FICA_W)}の${pc(M.FICA_EMP, 2)}だ。給与明細のとおり、健康保険料は対象外である）。</p>`,
    cam: cam1('fica'), lit: 'ss', look: {}, scene: 'fica',
    fig: "半分は本人から、半分は雇用主から",
  },
  {
    kicker: '5.1', title: "累進所得税", sub: "限界税率と平均税率",
    body: `
      <p class="lede">米国の連邦所得税と一部の州の所得税は<b>累進的</b>で、所得が高い家計ほど高い税率を払う。</p>
      <p>所得は<b>税率区分</b>ごとに課税される。各税率は、その区分の中にあるドルにだけ適用される。図では単純化した仮の税率表を使う（実際の連邦の税率表には、10%から37%までの7つの区分があり、毎年調整される）：</p>
      ${bracketTable}
      <p>課税所得${usd0(x1)}の納税額は、${egTax(x1)} = ${usd0(M.taxOn(x1))}。${usd0(x2)}の場合は、${egTax(x2)} = ${usd0(M.taxOn(x2))}。</p>
      <ul>
        <li><b>限界税率</b>は次の1ドルにかかる税率で、${usd0(x1)}では${pc(M.marginal(x1), 0)}、${usd0(x2)}では${pc(M.marginal(x2), 0)}。赤い階段がそれにあたる。</li>
        <li><b>平均税率</b>は、納税額の合計を課税所得で割ったもの：${pc(M.avgRate(x1))}と${pc(M.avgRate(x2))}。青い曲線で、いつも階段の下にある。</li>
      </ul>
      <p>納税額は、その所得までの階段の下の赤い面積だ。昇給で上の税率区分に入っても、増えるのは線を超えたドルにかかる税だけだ。たくさん稼いで、所得税を払った後の手元のお金が減ることはない。</p>
      <p>家計がいくら払うかは、所得と、<b>控除</b>および<b>税額控除</b>によって決まる（次のページ）。</p>`,
    cam: cam1('brackets'), lit: 'marg', look: {}, scene: 'brackets',
    fig: "それぞれの税率は、その区分のドルにだけ",
  },
  {
    kicker: '5.1', title: "控除と税額控除", sub: "所得が同じでも納税額が違うのはなぜか",
    body: `
      <p class="lede"><b>所得控除</b>は課税所得を減らし、その結果、納税額が減る。<b>税額控除</b>は納税額そのものを1ドルにつき1ドル減らす。</p>
      <p>家計が受けられる控除には、住宅ローンの利息、退職口座への拠出、慈善団体への寄付、支払った州税と地方税、一部の医療費などがある。多くの家計は、これらを項目ごとに並べる（項目別控除）代わりに、一律の<b>標準控除</b>を使う。ただし、項目の合計のほうが大きい場合は別だ。</p>
      <p>税額控除には、児童税額控除、児童・扶養者ケア税額控除、大学の費用に対する教育税額控除、政府が促したい特定の購入に対する税額控除などがある。</p>
      <p>単純化した税率表で、課税所得${usd0(M.CR.x)}の場合を考える。税額は${usd0(M.taxOn(M.CR.x))}。</p>
      <ul>
        <li>${usd0(M.CR.amt)}の<b>所得控除</b>（青）を受けると、課税所得は${usd0(M.CR.x - M.CR.amt)}になる。この分のドルは限界税率の${pc(M.marginal(M.CR.x), 0)}で課税されるはずだったので、税額は${pc(M.marginal(M.CR.x), 0)} × ${usd0(M.CR.amt)} = ${usd0(M.CR_DED)}減る。</li>
        <li>${usd0(M.CR.amt)}の<b>税額控除</b>（赤）は課税所得に手をつけず、税額から${usd0(M.CR_CRED)}をそのまま引く：${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR.amt)} = ${usd0(M.taxOn(M.CR.x) - M.CR.amt)}。</li>
      </ul>
      <p>同じ額なら、税額控除のほうが所得控除より価値が大きい。そして所得控除は、高い税率区分にいる家計ほど価値が大きい。だから、所得が同じ2つの家計でも、納税額は大きく違うことがある。</p>`,
    cam: cam1('credits'), lit: 'cred', look: {}, scene: 'credits',
    fig: "曲線に沿って、またはまっすぐ下へ",
  },
  {
    kicker: '5.1', title: "給与明細", sub: "総支給額、控除、手取り",
    body: `
      <p class="lede"><b>給与明細</b>には、<b>総支給額</b>、そこから引かれる<b>控除</b>、そして<b>手取り</b>（給料の振込額）が並ぶ。</p>
      <p><b>総支給額</b>は、給与期間中に稼いだすべてのお金だ。年俸を給与期間で割ったもの、働いた時間×時給、契約で決まった額、歩合などの方式によるものがある。Mayaは年${usd0(M.PAY.salary)}を2週間ごとに受け取る：${usd0(M.PAY.salary)} ÷ ${M.PAY.periods} = ${usd(M.GROSS)}。</p>
      ${stubTable}
      <ul>
        <li><b>強制控除</b>（赤）は法律で義務づけられ、雇用主が源泉徴収する：連邦・州・地方の所得税と給与税。彼女の場合：${usd(M.MANDATORY)}。</li>
        <li><b>任意控除</b>（青）は、本人が選んだ福利厚生の費用になる：健康保険、医療や扶養者ケアの貯蓄プラン、生命保険、退職貯蓄、労働組合費。彼女の場合：${usd(M.VOLUNTARY)}。</li>
      </ul>
      <p>一部の控除は<b>税引前</b>で、その所得は課税所得から除かれる。彼女の${usd0(M.K401)}の401(k)拠出は今は所得として課税されないので、連邦税約${pc(M.marginal(M.YEAR_TAXABLE), 0)}と州税${pc(M.PAY.state, 0)}、つまり${usd(M.K401_SAVE)}が節約になる。${usd0(M.K401)}を積み立てても、手取りは${usd(M.K401 - M.K401_SAVE)}しか減らない。これが貯蓄へのインセンティブだ。（彼女の健康保険料は、社会保障とメディケアの対象からも外れるが、401(k)は外れない。）</p>
      <p><b>手取り</b>の${usd(M.NET)}は、総支給額の${pc(M.NET / M.GROSS, 0)}だ。年末には申告で精算される：${M.PAY.periods} × ${usd0(M.FEDW)} = ${usd0(M.YEAR_WITHHELD)}が源泉徴収され、課税所得${usd0(M.YEAR_TAXABLE)}（${usd0(M.STD)}の標準控除の後）に対する納税額は${usd(M.YEAR_TAX)}なので、${usd(M.REFUND)}が還付される。</p>`,
    cam: cam1('stub'), lit: 'mand', look: {}, scene: 'stub',
    fig: "総支給額から手取りへ",
  },
  {
    kicker: '5.1', title: "予算", sub: "手取りの1か月を計画する",
    body: `
      <p class="lede"><b>予算</b>は、総支給額ではなく、家計が実際に受け取るお金である<b>手取り</b>から、支出と貯蓄を計画するものだ。</p>
      <p>Mayaの${usd(M.NET)}の給料${M.PAY.periods}回分は、月${usd(M.MONTH_NET)}になる（${usd(M.NET)} × ${M.PAY.periods} ÷ 12）。彼女の計画：</p>
      ${budgetTable}
      <ul>
        <li><b>必要な支出</b>（家賃、食費、交通費、保険、借金の返済）が先で、<b>欲しいもの</b>は削れる。彼女の必要な支出は${usd0(M.NEEDS)}で、手取りの${pc(M.NEEDS / M.MONTH_NET, 0)}。欲しいものは${usd0(M.WANTS)}。</li>
        <li><b>固定費</b>（家賃、保険、ローンの返済：${usd0(M.FIXED)}）は毎月同じ。<b>変動費</b>は増減し、予算を切り詰めるのは、ふつうここだ。</li>
        <li>残りの${usd(M.SAVE)}が<b>貯蓄</b>で、これは1回の給料から401(k)にすでに回している${usd0(M.K401)}とは別だ。給料日に自動振替で先に貯めると、使ってしまわずにすむ。</li>
      </ul>
      <p>よく使われる目安の<b>50/30/20</b>は、手取りの50%を必要な支出に、30%を欲しいものに、20%を貯蓄に回す。Mayaは家賃だけで手取りの${pc(M.RENT_SHARE, 0)}なので、必要な支出は50%をかなり超える。物価の高い都市では、この目安は法律ではなく、比べるための基準にすぎない。</p>
      <p>貯蓄は層になっている。まず<b>緊急資金</b>で、必要な支出の3〜6か月分が多い（彼女なら${usd0(M.EMERGENCY[0])}〜${usd0(M.EMERGENCY[1])}）。そのうえで、5.3の長期目標に進む。</p>`,
    cam: { target: [ST.budget + 0.1, -0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'saving', look: {}, scene: 'budget',
    fig: "手取りの内訳",
  },
  {
    kicker: '5.2', title: "保険の対象になるリスク", sub: "個人、財産、賠償責任のリスク",
    body: `
      <p class="lede">個人は、金銭的なリスクと身体的なリスクに直面する：高額な損害が出る自動車事故、働けなくなる病気。保険は、そのリスクの一部を、対価を払って保険会社に移す。</p>
      <p><b>保険の対象になるリスク</b>とは、事故や嵐のような偶然による損失の可能性のうち、<b>数量化できる</b>うえに<b>統計的に予測できる</b>ものだ。保険会社は、損失がどれくらい起こりやすく、いくらかかるかを見積もれる。（賭けや投資で損をすることは保険の対象にならない。偶然ではなく、自分で選んだことだからだ。）</p>
      <p>この図は、${M.POOL.n}人のドライバーという仮定のプールだ。それぞれ1年に${usd0(M.POOL.loss)}の損失が出る確率が${pc(M.POOL.p, 0)}なので、ドライバー1人あたりの期待損失は${pc(M.POOL.p, 0)} × ${usd0(M.POOL.loss)} = ${usd0(M.EXP_LOSS)}。どのドライバーが事故を起こすかは誰にもわからないが、${M.POOL.n}人全体ではおよそ${M.POOL.n * M.POOL.p}人が起こす。各人が${usd0(M.POOL.premium)}の保険料を払う：${usd0(M.POOL_IN)}が入り、${usd0(M.POOL_OUT)}が保険金として支払われ、${usd0(M.POOL_LEFT)}が保険会社の費用と利益として残る。ドライバーは、不確かな${usd0(M.POOL.loss)}を、確かな${usd0(M.POOL.premium)}と引き換えにする。</p>
      <p>保険の対象になるリスクは3種類ある：</p>
      <ul>
        ${M.RISKS.map(([k, d]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}のリスク</b>：${d}。</li>`).join('')}
      </ul>
      <p>賠償責任のリスクが最も大きいこともある。無謀な運転で停めてある車を傷つけたり歩行者にけがをさせたりすると、ドライバーは他人の損失に責任を負う。</p>`,
    cam: camP('pool', 22, -0.6, 27), lit: 'claims', look: {}, scene: 'pool',
    fig: "多くの人が、少数の人のために払う",
  },
  {
    kicker: '5.2', title: "保険の種類", sub: "保険料、保険金請求、補償",
    body: `
      <p class="lede">保険は、保険の対象になるリスクによる金銭的な損失から守ってくれる。買い手は、選んだ<b>補償</b>額の<b>保険契約</b>に対して<b>保険料</b>（年払い、半年払い、月払い）を払い、損失の後に払い戻しを受けるには<b>保険金請求</b>をする。</p>
      <ul>
        <li><b>健康保険</b>は、医学的に必要な治療、場合によっては予防医療の費用を払い戻す。従業員の福利厚生であることが多く、雇用主が保険料の一部または全部を払う。</li>
        <li><b>自動車保険</b>は、契約者の車の損害と、賠償責任補償として、ドライバーが他人に与えた損害やけがを補償する。</li>
        <li><b>住宅所有者保険</b>と<b>賃貸保険</b>は、住まい、または中にある持ち物と、訪問者の転倒など他人のけがに対する賠償責任を補償する。</li>
        <li><b>生命保険</b>は、被保険者が亡くなったとき、指定された<b>受取人</b>に一定額を支払う。失われた収入を補ったり、葬儀などの費用を払ったり、扶養家族の将来の必要に備えたりするためだ。</li>
        <li>車や家電のような高額な買い物の<b>延長保証</b>やサービス契約は、その1品に対する一種の保険として働く。</li>
      </ul>
      <p>図では、各保険が補償するリスクが青で示される：個人、財産、賠償責任。自動車保険は、その3つすべてを補償する保険だ。</p>
      <p>保険には<b>加入が義務づけられている</b>ものもあり、ルールは州や国によって違う。米国のほとんどの州は自動車の賠償責任保険を義務づけており、住宅ローンを貸す貸し手は、住宅所有者にその物件の保険をかけることを求める。</p>`,
    cam: camP('policies', 14, -0.2, 27), lit: 'polnow', look: {}, scene: 'policies',
    fig: "各保険が補償するもの",
  },
  {
    kicker: '5.2', title: "補償の選び方", sub: "保険料、免責額、リスク許容度",
    body: `
      <p class="lede">家計がどれだけの保険を必要とするかは、法的な要件、<b>リスク許容度</b>、<b>扶養家族</b>の数によって決まる。結局のところ、どれだけのリスクを自分で負うかを決めることだ。</p>
      <p><b>免責額</b>は、保険会社が支払う前に、契約者が損失のために自分で払う額だ。免責額が高いほど、保険料は安くなる。仮定の2つの医療保険プランで考える（単純化しているので、免責額を超えた分は、プランがすべて払う）：</p>
      ${planTable}
      <p>医療費がなければ、免責額が高いプランが${usd0(M.planCost(A, 0) - M.planCost(Bp, 0))}安い。医療費が大きければ、免責額が低いプランが${usd0(M.planCost(Bp, 3000) - M.planCost(A, 3000))}安い。医療費が${usd0(M.DED_CROSS)}のときは、どちらも同じ費用だ。</p>
      <ul>
        <li><b>リスク許容度が低い</b>人は、後で思わぬ費用が出るのを避けるために、保険料が高くても、より手厚い補償を買うかもしれない。</li>
        <li><b>リスク許容度が高い</b>人（とそれをまかなえる貯蓄がある人）は、緊急事態に自己負担が増えるかもしれないと知ったうえで、補償を少なくしたり、免責額を高くしたりするかもしれない。</li>
        <li>扶養家族がいる家計は、より多くを必要とする：家族の医療保険、保険をかける車の増加、家族を支える生命保険の増額。</li>
      </ul>
      <p>リスクの少ない行動をすると保険料は下がる：無事故の運転記録は自動車保険料を下げ、禁煙は生命保険料を下げる。そして、申込書にうそを書いたり、保険金請求を偽ったりするのは<b>保険金詐欺</b>で、犯罪だ。保険の販売者が保険契約やその給付内容を偽って説明することも同様だ。</p>`,
    cam: cam1('deduct'), lit: 'planB', look: {}, scene: 'deduct',
    fig: "今払うか、起きたときに払うか",
  },
  {
    kicker: '5.2', title: "詐欺から身を守る", sub: "略奪的貸付、フィッシング、個人情報の盗用",
    body: `
      <p class="lede">家計は、<b>略奪的貸付</b>（欺瞞や強引な営業手法）と、<b>詐欺</b>、つまりフィッシング、個人情報の盗用、オンライン詐欺によって、個人的・金銭的なリスクにさらされる。</p>
      <p>略奪的なローンは、コストを隠す。${M.LOAN.days}日間で${usd0(M.LOAN.amt)}を借りる、仮定の3つの方法：</p>
      ${loanTable}
      <p>ペイデイローンの手数料${usd0(M.LOANS[2].fee)}は小さく見えるが、2週間で${pc(M.LOANS[2].fee / M.LOAN.amt, 0)}にあたる：${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} × 365 ÷ ${M.LOAN.days} = 年${pc(M.PAYDAY_APR, 0)}。何度も借り換えると、手数料は返済よりも速く積み上がる。</p>
      <p>略奪的貸付から身を守るには：いくつかの貸し手の<b>ローン条件を比べる</b>（年率（APR）で比べる）、早く同意するよう迫られても<b>流されない</b>、署名する前に<b>非営利のクレジットカウンセラー</b>に相談する。</p>
      <p>詐欺から身を守るには：</p>
      <ul>
        <li>その話が信頼できるかを見きわめる：確実な収益、手数料が必要な賞品、急がせる期限は、警告のサインだ。</li>
        <li>予期していなかった電話、テキストメッセージ、メールに応じて、個人情報や金融情報を教えない（<b>フィッシング</b>）。自分が知っている番号で会社に連絡する。</li>
        <li>3つの信用情報機関で信用を<b>凍結</b>（法律により無料）すれば、誰も自分の名前で口座を開けない：<b>個人情報の盗用</b>だ。</li>
        <li>詐欺にあったら、届け出て、法律相談を受ける。</li>
      </ul>`,
    cam: cam1('fraud'), lit: 'payday', look: {}, scene: 'fraud',
    fig: "同じ$400、3つの価格",
  },
  {
    kicker: '5.3', title: "目標：教育と住宅", sub: "大学の費用の支払い、賃貸か購入か",
    body: `
      <p class="lede">長期的な目標には、<b>高等教育</b>（自分自身や扶養家族の）の費用、<b>住宅の購入</b>、<b>老後</b>への貯蓄がよく含まれる。前もって計画することで、無理なく賄えるようになる。</p>
      <p>どこで何を学ぶかは、キャリアの目標と使えるお金で決まる。大学の費用は、たいてい貯蓄、学生ローン、奨学金、給付金、ワークスタディを組み合わせて払う。仮定の1年：</p>
      ${collegeTable}
      <p>給付金と奨学金は返さなくてよいが、ローンは利息をつけて返さなければならない。<b>連邦学生ローン</b>は、<b>民間</b>ローンより金利が低く、返済が柔軟なことがあり、中には<b>利子補給つき</b>のものもある。学生が在学中は、政府が利息を払う。</p>
      <p>どこに住むか、賃貸か購入かは、好みとお金で決まる。住宅は、貯蓄（<b>頭金</b>）と、買い手が審査を通る必要のある<b>住宅ローン</b>で買う。毎月の返済額は、ローンの大きさ、返済期間、金利によって決まり、金利はローンの期間中<b>固定</b>か<b>変動</b>のどちらかだ。${usd0(M.HOME.price)}の家を頭金${pc(M.HOME.down, 0)}で買い、${usd0(M.LOAN_AMT)}を${pc(M.MORT.eg, 0)}で借りる場合：</p>
      ${mortTable}
      <p>15年ローンは毎月${usd0(M.PAY15 - M.PAY30)}多く払うが、利息の総額は${usd0(M.INT30 - M.INT15)}少ない。30年ローンでは、金利が1ポイント変わると、返済額は月約${usd0((M.payment(M.LOAN_AMT, 0.07, 30) - M.payment(M.LOAN_AMT, 0.05, 30)) / 2)}変わる。</p>`,
    cam: cam1('house'), lit: 'm30', look: {}, scene: 'house',
    fig: "返済額と金利",
  },
  {
    kicker: '5.3', title: "目標：老後と寄付", sub: "老後の収入源、自動貯蓄、慈善活動",
    body: `
      <p class="lede">いつ退職し、そのときどこに住むかは、好み、健康、使えるお金で決まる。老後の収入は、ふつう複数の収入源から同時に得る。</p>
      <ul>
        <li><b>社会保障</b>（米国）：62歳から受け取れる月々の給付で、受け取りを遅らせるほど増え、70歳まで増える。</li>
        <li><b>雇用主が提供する制度</b>（401(k)など）：給与からの天引きで積み立て、雇用主が同額を上乗せして拠出することも多い。</li>
        <li><b>個人の投資</b>：個人退職口座（IRA）など。</li>
        <li><b>引き続き得る収入</b>：パートタイムの仕事から。</li>
      </ul>
      <p>図の仮定の夫婦は、${M.RETIRE.map(([n, v]) => `${usd0(v)} from ${n.replace(/ \(.*\)/, '')}`).join(', ')}を受け取る：月${usd0(M.RET_TOTAL)}で、支出は${usd0(M.RET_NEED)}。貯蓄の層がなければ、社会保障だけでは${pc(M.RETIRE[0][1] / M.RET_NEED, 0)}しかまかなえない。</p>
      <p>貯蓄は、意志の力だけではむずかしい。<b>金融テクノロジー</b>は、その判断をなくしてくれる：退職プランへの<b>給与天引き</b>や、給料日ごとの、たとえば${usd0(M.AUTO.per)}の貯蓄への<b>自動振替</b>（年${usd0(M.AUTO.per * M.AUTO.periods)}になり、気づかないうちに貯まる）。</p>
      <p>家計を一緒にしているカップルは、お金を使う前に長期的な目標を話し合って合意しておくことで、対立を避ける。</p>
      <p><b>慈善活動</b>も目標の1つだ。どの団体を、どのように支援するか（1回限りの寄付、定期的な寄付、遺言に残す<b>遺贈</b>）は、非営利団体の使命と影響が寄付する人の価値観に合うかどうかで決まる。資格のある慈善団体への寄付は、税控除の対象になることもある。</p>`,
    cam: { target: [ST.retire + 0.3, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'r401', look: {}, scene: 'retire',
    fig: "4つの収入源",
  },
  {
    kicker: '5.3', title: "金融資産", sub: "リスクと期待収益",
    body: `
      <p class="lede">長期的な目標のために貯めたお金は、さまざまな<b>金融資産</b>で持つことができ、損失のリスクと期待収益は資産ごとに違う。期待収益が高くなるのは、リスクが高くなるときだけだ。</p>
      <ul>
        <li><b>預金口座</b>と<b>定期預金</b>（CD）：リスクが低い。預金は、預金者1人・金融機関1つあたり${usd0(M.FDIC)}まで連邦政府の保険で守られる（銀行はFDIC、信用組合はNCUA）。CDは決まった期間、決まった金利を支払う。収益は低い。</li>
        <li><b>債券</b>：政府や企業への貸付で、利息が支払われる。国債は最も安全なものの1つだ。</li>
        <li><b>株式</b>：企業の所有権の持ち分。株式の価値は事業の成否に左右されるので、リスクが高く、期待収益も高い。</li>
        <li><b>投資信託</b>：多くの投資家から集めたお金を、たくさんの株式や債券（またはその両方）に投資する。</li>
      </ul>
      ${assetTable}
      <p>この数字は例であり、データではない。本当なのは順序だ。保険のある預金（青）はリスクがゼロで収益が最も低く、1社の株式は最も大きく揺れる。たくさんの株式を組み入れたファンドは、1社の株式とほぼ同じ収益を、半分以下の揺れで期待できる。これが分散投資の最初のしるしだ（5.3、最後のページ）。</p>
      <p>株式や債券を買うには<b>ブローカー</b>が必要だ。<b>ディスカウント証券会社</b>は、<b>フルサービス</b>の会社より手数料が安く、助言は少ない。</p>`,
    cam: cam1('assets'), lit: 'asnow', look: {}, scene: 'assets',
    fig: "リスクと収益",
  },
  {
    kicker: '5.3', title: "複利", sub: "早く始めると有利なのはなぜか",
    body: `
      <p class="lede">若いうちに始めて資産を長く持ち続ける貯蓄者は、<b>複利</b>のおかげでより多く稼ぐ：毎年の収益が、それ以前のすべての年の収益にも生まれるのだ。</p>
      <p>仮に年${pc(M.CMP.rate, 0)}とすると、残高は毎年1.07倍に増える：${usd0(1000)}は10年で${usd0(1000 * 1.07 ** 10)}に、30年で${usd0(1000 * 1.07 ** 30)}になる。増え方は、最初はゆっくりで、終わりのほうで速くなる。</p>
      ${tbl(['', 'saves', "払い込む額", `${M.CMP.end}時点の額`], M.SAVERS.map((s, i) => [s.name, `年${usd0(M.CMP.per)}、${s.from}歳から${s.to - 1}歳`, usd0(M.PUT_IN[i]), usd0(M.AT65[i])]))}
      <p>${ana.name}は${ana.to}で貯めるのをやめ、${usd0(M.balance(ana, ana.to))}になり、それ以上は何も足さない。それが${M.CMP.end - ana.to}年間複利で増える：${usd0(M.balance(ana, ana.to))} × 1.07<sup>${M.CMP.end - ana.to}</sup> = ${usd0(M.AT65[0])}。${ben.name}は3倍の額を払い込むのに、${usd0(M.AT65[0] - M.AT65[1])}少なく終わる：お金が増える時間が短いからだ。</p>
      <p>簡単な確認：年<i>r</i>%の金利なら、お金はおよそ72 ÷ <i>r</i>年で2倍になる（<b>72の法則</b>）：7%なら、約${+(72 / 7).toFixed(1)}年ごとだ。</p>
      <p>複利は、借り手には逆に働く：借金の未払いの利息にも、利息がつくのだ。</p>`,
    cam: cam1('compound'), lit: 'ana', look: {}, scene: 'compound',
    fig: "時間が働いてくれる",
  },
  {
    kicker: '5.3', title: "収益を減らすもの", sub: "手数料、税金、インフレ、バイアス",
    body: `
      <p class="lede"><b>名目</b>収益は、投資家が手元に残す額ではない。手数料、税金、インフレがそれぞれ一部を取り、投資家自身のバイアスが、さらに多くを奪うこともある。</p>
      <ul>
        <li><b>手数料</b>：売買の取引手数料、ファンドの運用手数料、専門家の助言の手数料。毎年引かれるので、これも複利で効いてくる。${usd0(M.DRAG.P)}を${pc(M.DRAG.ret, 0)}で${M.DRAG.years}年運用すると、年${pc(M.DRAG.fee, 0)}の手数料で${usd0(M.D30[0])}が${usd0(M.D30[1])}に減る。</li>
        <li>利息、配当、キャピタルゲインにかかる<b>税金</b>。投資家は、資産の収益に課税されるかどうか、課税されるなら税率はいくらかを比べる：利息は所得として課税され、長期のキャピタルゲインは${M.LTCG.join(', ')}%。401(k)やIRAのような口座では、税を先送りしたり、避けたりできるものもある。</li>
        <li><b>インフレ</b>は、お金の購買力を下げる。<b>実質</b>（インフレ調整後）の収益は、名目収益からインフレ率を引いたものにほぼ等しい：(1.0${Math.round((M.DRAG.ret - M.DRAG.fee) * 100)} ÷ 1.0${Math.round(M.DRAG.infl * 100)}) − 1 = ${pc(M.REAL_RATE, 2)}。手数料と${pc(M.DRAG.infl, 0)}のインフレの後では、${usd0(M.D30[1])}は、今日の${usd0(M.D30[2])}で買えるものしか買えない（赤）。</li>
      </ul>
      <p>投資家は、資産を選ぶとき、名目収益と実質収益の両方を見る。</p>
      <p>よくある<b>行動バイアス</b>も、収益を損なう。<b>自信過剰</b>は、1つの株に大きく賭けるなど、投資家に不必要なリスクを取らせる。<b>損失回避</b>（同じ大きさの利益よりも損失を強く感じること）は、下落局面で売らせ、損失を確定させてしまう。</p>`,
    cam: cam1('drag'), lit: 'real', look: {}, scene: 'drag',
    fig: "名目、手数料後、実質",
  },
  {
    kicker: '5.3', title: "貯蓄と投資の計画", sub: "投資期間、リスク許容度、分散投資",
    body: `
      <p class="lede">長期的な目標を目指すために、家計は、お金を金融資産にどう分けるかを決める。それぞれの目標にいくらかかるか、給与期間ごとにいくら貯められるか、<b>投資期間</b>、<b>リスク許容度</b>、各資産の期待収益を考え合わせる。</p>
      <p>図では、仮定の収益で${usd0(10000)}を10年間追う。3年目に暴落が起こる：</p>
      ${pathTable}
      <ul>
        <li><b>投資期間が長い</b>と、よりリスクが高く収益も高い資産を持てる。下落の後、回復を待つ時間があるからだ：10年後には、株式ファンドが先にいる。</li>
        <li><b>投資期間が短い</b>と、より安全な資産が向いている。${M.MIX.need}年目に必要なお金は、株が${pc(PCT_STOCK_FALL, 0)}下がった直後に売らなければならないだろう。</li>
        <li>リスク許容度が低ければ、収益は低くても、保険のある預金やCDが向く。許容度が高ければ、株式や投資信託が向く。</li>
      </ul>
      <p><b>分散投資</b>は、リスクと期待収益が違う資産にお金を分ける。${pc(M.MIX_W, 0)}/${pc(1 - M.MIX_W, 0)}の組み合わせは、暴落でも${pc(PCT_MIX_FALL, 0)}しか下がらず、それでも${usd0(M.PATHS[2][10])}まで増えた：過度なリスクなしに、より高い長期収益が得られる。</p>
      <p>投資家は、成績を<b>ベンチマーク</b>と比べる。株価指数（米国の大企業500社のS&amp;P 500）や債券指数などだ。助けがほしい人は、免許、資格（Certified Financial Plannerなど）、学歴、経験、費用によって<b>ファイナンシャルアドバイザー</b>を選ぶ。</p>`,
    cam: cam1('mix'), lit: 'mixp', look: {}, scene: 'mix',
    fig: "暴落の中で",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tx = s => M.TAXES[M.taxesAt(M.clk(s, 'taxes')).k];
const brx = s => M.brX(M.clk(s, 'brackets'));
const dl = s => M.dedL(M.clk(s, 'deduct'));
const mr = s => M.mortRate(M.clk(s, 'house'));
const age = s => M.cmpAge(M.clk(s, 'compound'));
const dt = s => M.dragT(M.clk(s, 'drag'));
const mt = s => M.mixT(M.clk(s, 'mix'));
const asset = s => M.ASSETS[M.assetAt(M.clk(s, 'assets')).k];
const pol = s => M.POLICIES[M.polAt(M.clk(s, 'policies')).k];
const taxFacts = { income: () => [["Mayaの1年分の源泉徴収", usd0(M.YEAR_WITHHELD)], ['owed', usd(M.YEAR_TAX)], ['refund', usd(M.REFUND)]],
  gains: () => [["長期の連邦税率", `${M.LTCG.join(', ')}%`], ["短期の利益", "所得として課税"]],
  payroll: () => [['employee', pc(M.FICA_EMP, 2)], ['employer', pc(M.FICA_EMP, 2)], ['self-employed', pc(M.FICA_SELF)]],
  property: () => [["評価額", usd0(M.PROP.value)], ['rate', pc(M.PROP.rate)], ["1年", usd0(M.PROP_TAX)]],
  sales: () => [['price', usd(M.SALES.price)], ['rate', pc(M.SALES.rate, 0)], ['tax', usd(M.SALES_TAX)]] };
export const PLATES = {
  ...Object.fromEntries(M.TAXES.map(t => [`tx-${t.k}`, { text: `${t.name}：${t.on}に対して；${t.who}。`, facts: taxFacts[t.k] }])),
  taxnow: { text: "順番が来た税金が、台座から持ち上がる。", facts: s => [['tax', tx(s).name], ['on', tx(s).on], ['collected', tx(s).who]] },
  ss: { text: `社会保障：賃金の${pc(M.FICA.ss)}を従業員が、同額を雇用主が負担し、賃金上限額までが対象。自営業者は${pc(2 * M.FICA.ss)}。`, facts: () => [["Mayaの給料では", usd(M.SS)], ["賃金上限額、2026年", usd0(M.FICA.base2026)]] },
  med: { text: `メディケア：全賃金に対して双方が${pc(M.FICA.med, 2)}ずつ。自営業者は${pc(2 * M.FICA.med)}。`, facts: () => [["Mayaの給料では", usd(M.MED)], ["それを超える分の追加 " + usd0(M.FICA.addAt), pc(M.FICA.addMed)]] },
  marg: { text: "限界税率：課税所得の次の1ドルごとにかかる税率。各税率は、その区分の中だけに適用される。", facts: s => [['income', usd0(brx(s))], ["限界税率", pc(M.marginal(brx(s)), 0)]] },
  avg: { text: "平均税率：納税額の合計を課税所得で割ったもの。所得とともに上がるが、払っている最高の限界税率は超えない。", facts: s => [['income', usd0(brx(s))], ["平均変化率", pc(M.avgRate(brx(s)))]] },
  taxarea: { text: "納税額：限界税率の階段の下の面積を、区分ごとに足したもの。", facts: s => [["課税所得", usd0(brx(s))], ['tax', usd0(M.taxOn(brx(s)))]] },
  income: { text: "課税所得：税引前の控除と、標準控除または項目別控除を引いた後の所得。", facts: s => [['now', usd0(brx(s))]] },
  taxcurve: { text: "単純化した税率表での納税額。傾きが限界税率になる。", facts: () => [[usd0(M.CR.x), usd0(M.taxOn(M.CR.x))], [usd0(M.CR.x - M.CR.amt), usd0(M.taxOn(M.CR.x - M.CR.amt))]] },
  ded: { text: `${usd0(M.CR.amt)}の所得控除：課税所得が${usd0(M.CR.amt)}減るので、税額はそれに限界税率をかけた分だけ減る。`, facts: () => [["限界税率", pc(M.marginal(M.CR.x), 0)], ["節約できた税金", usd0(M.CR_DED)]] },
  cred: { text: `${usd0(M.CR.amt)}の税額控除：税額そのものが${usd0(M.CR.amt)}減る。`, facts: () => [["控除前の税額", usd0(M.taxOn(M.CR.x))], ["控除後の税額", usd0(M.taxOn(M.CR.x) - M.CR.amt)]] },
  crball: { text: "彼女の課税所得と税額、控除の前と後。", facts: () => [["課税所得", usd0(M.CR.x)], ['tax', usd0(M.taxOn(M.CR.x))]] },
  gross: { text: "総支給額：控除の前に、給与期間中に稼いだすべてのお金。", facts: () => [['salary', usd0(M.PAY.salary)], ["給与期間", M.PAY.periods], ["総支給額", usd(M.GROSS)]] },
  pre: { text: "彼女が選んだ任意控除で、どちらも税引前：課税される所得から除かれる。", facts: () => [['401(k)', usd(M.K401)], ["健康保険", usd(M.HEALTH)], ["節約できる所得税", usd(r(M.VOLUNTARY * (M.marginal(M.YEAR_TAXABLE) + M.PAY.state)))]] },
  mand: { text: "強制控除で、法律により源泉徴収される：所得税と給与税。", facts: () => M.STUB.filter(l => l[2] === 'tax').map(([n, v]) => [n, usd(v)]) },
  net: { text: "手取り：すべての控除の後に残る、給料の振込額。", facts: () => [["手取り", usd(M.NET)], ["総支給額に占める割合", pc(M.NET / M.GROSS, 0)], ["月", usd(M.MONTH_NET)]] },
  plan: { text: "Mayaの1か月の手取りの計画を1行ずつ：必要な支出は灰色、欲しいものは青。", facts: () => M.BUDGET.map(([n, v]) => [n, usd0(v)]) },
  saving: { text: "貯蓄：支出の後に残る額と、目安に従えば取り分けることになる額。", facts: () => [["彼女の計画", usd(M.SAVE)], ["手取りの20%", usd0(M.RULE[2] * M.MONTH_NET)]] },
  rule: { text: "50/30/20の目安を、彼女の手取りに当てはめたもの。", facts: () => [["必要な支出、50%", usd0(M.RULE[0] * M.MONTH_NET)], ["欲しいもの、30%", usd0(M.RULE[1] * M.MONTH_NET)], ["貯蓄、20%", usd0(M.RULE[2] * M.MONTH_NET)]] },
  drivers: { text: `${M.POOL.n}人のドライバーは、それぞれ、大きな損失が起こる同じ小さな確率に直面している。`, facts: () => [["損失の確率", pc(M.POOL.p, 0)], ["損失の大きさ", usd0(M.POOL.loss)], ["各会員の期待損失", usd0(M.EXP_LOSS)], ['premium', usd0(M.POOL.premium)]] },
  claims: { text: "今年、損失が起きたドライバー。プールが彼らの保険金を支払う。", facts: () => [['claims', M.HIT.length], ["支払われた額", usd0(M.POOL_OUT)]] },
  pool: { text: "保険会社のプール：全員からの保険料、少数への保険金。残りが費用と利益をまかなう。", facts: () => [["入ってくる保険料", usd0(M.POOL_IN)], ["出ていく保険金", usd0(M.POOL_OUT)], ['left', usd0(M.POOL_LEFT)]] },
  ...Object.fromEntries(M.POLICIES.map((p, i) => [`pol-${i}`, { text: `${p.name}保険：${p.what}。${p.note[0].toUpperCase() + p.note.slice(1)}。`, facts: () => M.RISKS.map(([r], j) => [`${r} risk`, p.covers[j] ? 'covered' : '–']) }])),
  polnow: { text: "順番が来た保険。", facts: s => [['policy', pol(s).name], ['covers', M.RISKS.filter((_, j) => pol(s).covers[j]).map(r => r[0]).join(', ')]] },
  planA: { text: `免責額が低い：保険料は月${usd0(A.prem)}で、医療費の最初の${usd0(A.ded)}を自分で払う。`, facts: s => [['bills', usd0(dl(s))], ["彼女の1年", usd0(M.planCost(A, dl(s)))]] },
  planB: { text: `免責額が高い：月${usd0(Bp.prem)}で、医療費の最初の${usd0(Bp.ded)}を自分で払う。`, facts: s => [['bills', usd0(dl(s))], ["彼女の1年", usd0(M.planCost(Bp, dl(s)))]] },
  cross: { text: "2つのプランの費用が同じになる点。それより下では免責額が高いほうが安く、それより上では免責額が低いほうが安い。", facts: () => [['bills', usd0(M.DED_CROSS)], ["どちらのプランでも", usd0(M.planCost(A, M.DED_CROSS))]] },
  loss: { text: "今年の医療費を、なしから大きな額まで動かす。", facts: s => [['bills', usd0(dl(s))], ["安いほうのプラン", M.planCost(A, dl(s)) < M.planCost(Bp, dl(s)) ? A.name : Bp.name]] },
  ...Object.fromEntries(['cu', 'card', 'payday'].map((k, i) => [k, { text: `${M.LOANS[i].name[0].toUpperCase() + M.LOANS[i].name.slice(1)}: ${M.LOANS[i].fee ? `2週間で一律${usd0(M.LOANS[i].fee)}の手数料` : `年間${pc(M.LOANS[i].apr, 0)}`}.`, facts: () => [["$400のコスト、14日間", usd(M.loanCost(M.LOANS[i]))], ["年率で表すと", pc(M.loanApr(M.LOANS[i]), 0)]] }])),
  m30: { text: `${usd0(M.LOAN_AMT)}に対する${M.MORT.terms[0]}年固定金利の住宅ローン。`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 30))], ["利息の合計", usd0(M.payment(M.LOAN_AMT, mr(s), 30) * 360 - M.LOAN_AMT)]] },
  m15: { text: `${usd0(M.LOAN_AMT)}に対する${M.MORT.terms[1]}年固定金利の住宅ローン。`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 15))], ["利息の合計", usd0(M.payment(M.LOAN_AMT, mr(s), 15) * 180 - M.LOAN_AMT)]] },
  rate: { text: "ローンの金利：高いほど、毎回の返済額が大きくなる。", facts: s => [['rate', pc(mr(s), 2)]] },
  ...Object.fromEntries(['rss', 'r401', 'rira', 'rwork'].map((k, i) => [k, { text: `${M.RETIRE[i][0][0].toUpperCase() + M.RETIRE[i][0].slice(1)}：夫婦の老後の収入源の1つ。`, facts: () => [["月", usd0(M.RETIRE[i][1])], ["収入に占める割合", pc(M.RETIRE[i][1] / M.RET_TOTAL, 0)]] }])),
  rneed: { text: "夫婦が老後に毎月使うと見込む額。", facts: () => [['spending', usd0(M.RET_NEED)], ['income', usd0(M.RET_TOTAL)], ["余裕分", usd0(M.RET_TOTAL - M.RET_NEED)]] },
  ...Object.fromEntries(M.ASSETS.map((a, i) => [`as-${i}`, { text: `${a.name[0].toUpperCase() + a.name.slice(1)}${a.insured ? `：${usd0(M.FDIC)}まで保険あり` : ''}. Illustrative numbers.`, facts: () => [['risk', a.insured ? 'none' : `±${a.risk}ポイント`], ["期待収益", `${a.ret}%`]] }])),
  asnow: { text: "順番が来た資産。", facts: s => [['asset', asset(s).name], ["期待収益", `${asset(s).ret}%`]] },
  ana: { text: `${ana.name}は${ana.from}から${ana.to - 1}まで毎年${usd0(M.CMP.per)}を貯め、その後は増えるに任せる。`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ana, age(s)))], ["拠出額", usd0(M.PUT_IN[0])]] },
  ben: { text: `${ben.name}は${ben.from}から${ben.to - 1}まで毎年${usd0(M.CMP.per)}を貯める。`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ben, age(s)))], ["拠出額", usd0(M.PUT_IN[1])]] },
  years: { text: "それぞれが預け入れをする年。", facts: () => M.SAVERS.map(sv => [sv.name, `${sv.from} to ${sv.to - 1}`]) },
  nom: { text: `名目収益：年${pc(M.DRAG.ret, 0)}。`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growNom(dt(s)))]] },
  fee: { text: `年${pc(M.DRAG.fee, 0)}の手数料の後：年${pc(M.DRAG.ret - M.DRAG.fee, 0)}。`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growFee(dt(s)))]] },
  real: { text: `手数料と${pc(M.DRAG.infl, 0)}のインフレの後、今日のドルで：年${pc(M.REAL_RATE, 2)}。`, facts: s => [['year', dt(s).toFixed(0)], ["今日これで買えるものと同じものが買える額", usd0(M.growReal(dt(s)))]] },
  stock: { text: "仮定の収益での株式ファンド。3年目に30%下落する。", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(0, mt(s)))]] },
  bond: { text: "仮定の収益での債券ファンド：収益は低いが、安定している。", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(1, mt(s)))]] },
  mixp: { text: `${pc(M.MIX_W, 0)}の株式と${pc(1 - M.MIX_W, 0)}の債券を毎年リバランスする：分散された組み合わせ。`, facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(2, mt(s)))]] },
  need3: { text: `投資期間が短い：お金は${M.MIX.need}年目の後、下落の直後に必要になる。`, facts: () => [['stocks', usd0(M.PATHS[0][3])], ['bonds', usd0(M.PATHS[1][3])], ['mix', usd0(M.PATHS[2][3])]] },
};
function r(x) { return M.r2(x); }
