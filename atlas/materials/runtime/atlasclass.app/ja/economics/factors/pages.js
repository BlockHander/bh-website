// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.35, 4, 4.77
const usd = v => `$${g(v)}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WAGE, P = M.PRICE, H = M.HIRE, E0 = M.E0, SE = M.SHIFT_END, MO = M.MONO, CO = M.COMP, B = M.BEST;
const Ls = M.TP.map((_, L) => L);
// the hiring table: every page reads it
const hireTable = tbl(['workers', "総生産物", 'MP', "総収入", 'MRP'], Ls.map(L => [L, M.TP[L], L ? M.MP[L - 1] : '–', `$${M.TR[L]}`, L ? `$${M.MRP[L - 1]}` : '–']));
const mrTable = tbl(['workers', 'MP', "それらの箱のMR", "MRP = MP × MR", "MP × P"], M.MP.map((m, i) => [i + 1, m, usd(M.MR[i]), `$${M.MRP_MR[i]}`, `$${M.MRP[i]}`]));
const costTable = tbl(['workers', "MP<sub>L</sub>", "MP<sub>L</sub>/<i>W</i>", '', 'machines', "MP<sub>K</sub>", "MP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, m, g(M.perL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? M.MPK[i] : '', i < M.MPK.length ? g(M.perK[i]) : '']));
const profitTable = tbl(['workers', "MRP<sub>L</sub>", "MRP<sub>L</sub>/<i>W</i>", '', 'machines', "MRP<sub>K</sub>", "MRP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, `$${M.MRP[i]}`, g(M.revL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? `$${M.MRPK[i]}` : '', i < M.MPK.length ? g(M.revK[i]) : '']));
const monoTable = tbl(['workers', "賃金(供給)", "総費用", 'MRC', 'MRP'], M.MRC.map((c, i) => [i + 1, `$${M.sW(i + 1)}`, `$${M.TC[i + 1]}`, `$${c}`, `$${M.MRP[i]}`]));
const F1 = M.FLOOR_END[1], F2 = M.FLOOR_END[2];

export const PAGES = [
  {
    kicker: "第5章", title: "要素市場", sub: "賃金と労働需要",
    body: `
      <p class="lede">企業は財を売るが、買いもする。労働者、機械、土地である。こうした購入は<b>生産要素市場</b>で行われ、その価格は賃金、利子、地代である。</p>
<p>図は、イチゴ摘みの仮想の市場と、そこで雇う ${M.FIRMS} 軒の農家のうちの1軒である。左では、労働の需要と供給が賃金を1日 ${usd(E0.W)} に決める。右では、農家はその賃金を所与として受け取る。農家にとって、労働は ${usd(E0.W)} で、好きなだけ供給される。次の労働者が賃金より少ない収入しかもたらさなくなるまで雇う。${H} 人である。農作業をしたい人が増えると、市場の供給が右へシフトして賃金が下がり、農家はより多く雇う。</p>
<p>この2つのグラフの組が、この章である。労働者の価値は、その<b>限界収入生産物</b>、つまり追加でつくる生産量にその販売価格を掛けたものである。企業は、それが労働者にかかる費用、すなわち<b>限界資源費用</b>に等しくなるまで雇う。競争的な労働市場では、その費用は賃金である。1社だけが雇い手の<b>買い手独占</b>では賃金より大きくなり、企業は雇う人数を減らし、賃金も低くなる。</p>
<p>これはAP ミクロ経済学の単元5で、選択問題の10〜13%を占める。単元3の費用曲線と限界の考え方で動くが、ひとつ変わる点がある。企業が今度は買い手になる。</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -8, el: 6, dist: 42 }, lit: 'firmwage', look: {}, scene: 'side',
    fig: "市場が賃金を決め、農家はそれを受け取る",
  },
  {
    kicker: '5.1', title: "要素市場", sub: "派生需要と、誰が誰に払うか",
    body: `
      <p class="lede">生産要素市場では、生産物市場の役割が逆になる。<b>家計が売り</b>手となって生産要素を提供し、<b>企業が買い</b>手となる。</p>
<p>各要素は固有の価格を得る。<b>労働</b>には<b>賃金</b>、<b>資本</b>には<b>利子</b>、<b>土地</b>には<b>地代</b>が支払われる。これらの価格はシグナルである。看護師の高い賃金は、学生に看護師になる訓練を受けるよう伝え、高い地代は、地主にその用途に土地を使うよう伝える。</p>
<p>企業が労働者を求めるのは、その人自身のためではなく、その人がつくるもののためである。労働に対する企業の需要は<b>派生需要</b>で、その生産物への需要から派生する。イチゴを欲しがる人がいなければ、イチゴ摘みを欲しがる人もいない。企業が雇うかどうかは、3つのことで決まる。労働者がどれだけ生産的か、つくるものの価格、そしてその労働者にかかる費用である。</p>
<p>どの市場でも同じように、他の条件が等しいとき、</p>
<ul>
<li>賃金が上がると、労働の<b>需要量</b>は減る。雇う価値があるには、各労働者が企業にもっと稼がせなければならないからである。</li>
<li>賃金が上がると、労働の<b>供給量</b>は増える。高い賃金は、ほかの仕事や余暇から人を引き寄せる。</li>
</ul>
<p>図は、賃金を均衡 ${usd(E0.W)} から外して固定している。それより上では、農家が雇いたい人数より働きたい人のほうが多く、労働の超過供給、つまり失業がある。それより下では、農家は人手が足りない。どちらでも、その差が賃金を元に押し戻す。</p>`,
    cam: { target: [ST.labor + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'lgap', look: {}, scene: 'labor',
    fig: "労働の需要と供給",
  },
  {
    kicker: '5.1', title: "総生産物と限界生産物", sub: "各労働者が加えるもの",
    body: `
      <p class="lede">労働の<b>限界生産物</b>(MP)とは、他の投入量をすべて固定したまま、労働者をもう1人雇ったときの総生産物の変化である。</p>
<p>農家の畑と設備は一定である。雇用の表は次のとおり。</p>
${hireTable}
<p>最初の労働者は1日に ${M.MP[0]} 箱を摘む。2人目は ${M.MP[1]} を加え、総生産物は ${M.TP[1]} から ${M.TP[2]} になる。それ以降の労働者が加える量は少なくなる。${M.MP.join(', ')}。これが<b>収穫逓減</b>(単元3)で、畑が一定なので、新しい摘み手ほど、働く場所も、摘む株も少ない。</p>
<p>図は、総生産物に沿って労働者を1人ずつたどる。青は労働者をもう1人。赤はその労働者が加える箱で、段階ごとに短くなる。右では、その段差が棒になる。限界生産物は下がり、その低下が労働需要を右下がりにする。</p>
<p>最後の2つの列は価格をつけたもので、次のページで扱う。</p>`,
    cam: { target: [ST.tp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'tpsteps', look: {}, scene: 'tp',
    fig: "1人増えるごとに、増える分が小さくなる",
  },
  {
    kicker: '5.1', title: "限界収入生産物", sub: "MRP = MP × P",
    body: `
      <p class="lede">労働者の<b>限界収入生産物</b>(MRP)とは、その労働者を雇うことによる総収入の変化で、MRP = ΔTR ÷ ΔL である。限界生産物に限界収入を掛けたもの、MRP = MP × MR に等しい。</p>
<p>農家は完全競争市場で売っていて、何箱売っても1箱 ${usd(P)} なので、限界収入は価格であり、MRP = MP × P となる。(これは<b>限界生産物の価値</b>、VMP<sub>L</sub> = MP<sub>L</sub> × P ともいう。)</p>
<p>2人目の労働者は ${M.MP[1]} 箱を加える。${M.MP[1]} × ${usd(P)} = ${usd(M.MRP[1])}。表では、総収入は ${usd(M.TR[1])} から ${usd(M.TR[2])} へ増え、同じ ${usd(M.MRP[1])} である。各労働者のMRPは ${M.MRP.map(v => usd(v)).join(', ')}。</p>
<p>図は、限界生産物(箱)の青い棒を、価格を掛けることでMRP(ドル)の赤い棒に変える。形は同じで単位が変わる。MPが下がるので、MRPも下がる。</p>
<p>MRP曲線は、企業の<b>労働需要曲線</b>である。各労働者が企業にとってどれだけの価値があるか、したがって各賃金でいくら雇うかを示す。イチゴの価格が上がるか、労働者の生産性が高まれば、どの棒も高くなる。</p>`,
    cam: { target: [ST.mrp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'mrpb', look: { mr: 0 }, scene: 'mrp',
    fig: "MPに価格を掛ける",
  },
  {
    kicker: '5.1', title: "限界資源費用", sub: "労働者をもう1人雇う費用",
    body: `
      <p class="lede"><b>限界資源費用</b>(MRC。限界要素費用、MFCともいう)とは、生産要素をもう1単位雇うことによる総費用の変化で、MRC = ΔTC ÷ ΔL である。</p>
<p>農家は、摘み手を雇う ${M.FIRMS} 軒のうちの1軒である。賃金を動かすには小さすぎるので、1日 ${usd(W)} で1人でも7人でも雇える。したがって、どの労働者も費用をちょうど ${usd(W)} だけ増やす。MRC = <i>W</i> である。</p>
<p>労働者を1人ずつ比べよう。図は、1人ずつ順に指し示す。</p>
<ul>
<li>労働者1: MRP ${usd(M.MRP[0])}、MRC ${usd(W)}。利潤に ${usd(M.MRP[0] - W)} を加える。雇う。</li>
<li>労働者 ${H}: MRP ${usd(M.MRP[H - 1])} = MRC。雇っても利潤は変わらない。慣例では、企業はこの人を雇い、MRP ≥ MRC となる最後の労働者とする。</li>
<li>労働者 ${H + 1}: MRP ${usd(M.MRP[H])} &lt; ${usd(W)}。農家に ${usd(W - M.MRP[H])} の損失を与える。雇わない。</li>
</ul>
<p>雇われた各棒は2つに分かれる。賃金までの青は、労働者に支払われるもの。その上の赤は、賃金を超えて利潤に加える分で、合計では1日 ${M.MRP.slice(0, H).map(v => usd(v - W)).join(' + ')} = ${usd(M.GAIN)} である。</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -3, el: 3, dist: 29 }, lit: 'hcheck', look: { sweep: 0 }, scene: 'hire',
    fig: "MRPとMRCを、労働者ごとに",
  },
  {
    kicker: '5.2', title: "労働需要のシフト", sub: "生産物価格と生産性",
    body: `
      <p class="lede">賃金の変化は、企業を労働需要曲線<b>に沿って</b>動かす。どの賃金でもMRPを変えるような要因が変われば、曲線が<b>シフト</b>する。</p>
<p>MRP = MP × P なので、どちらかの部分が変わると労働需要がシフトする。</p>
<ul>
<li><b>生産物の価格。</b>労働需要は生産物への需要から派生する。イチゴがより高く売れれば、どの摘み手のMRPも上がり、摘み手への需要は右へシフトする。安くしか売れなければ、左へシフトする。</li>
<li><b>生産性。</b>より良い道具、使える資本の増加、訓練の増加。各労働者がより多くつくるので、MPとMRPが上がり、需要は右へシフトする。</li>
<li><b>他の投入要素の価格。</b>摘み手に代わる機械が安くなれば、農家は機械を増やし摘み手を減らす(代替財)。摘み手が使う機械が安くなれば、農家は両方を増やす(補完財)。</li>
<li>市場で雇う<b>企業の数</b>。</li>
</ul>
<p>図では、需要はどの賃金でも ${M.SH * 100} 人分動く。右へ: 賃金は ${usd(SE.dUp.W)}、雇用は ${SE.dUp.L * 100} に上がる。左へ: 賃金は ${usd(SE.dDown.W)}、雇用は ${SE.dDown.L * 100} に下がる。需要がシフトすると、賃金と雇用は<b>同じ</b>方向に動く。</p>`,
    cam: { target: [ST.ld + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ld1', look: {}, scene: 'ld',
    fig: "労働需要がシフトする",
  },
  {
    kicker: '5.2', title: "労働供給のシフト", sub: "この仕事をしたい人",
    body: `
      <p class="lede">各賃金で、その仕事をする意思のある人の数が変わると、労働供給が<b>シフト</b>する。その決定要因は次のとおり。</p>
<ul>
<li><b>移民</b>と生産年齢人口の規模。その<b>年齢分布</b>(退職者の波は供給を左へシフトさせる)。</li>
<li><b>教育と訓練</b>: 訓練を受けた看護師が増えれば、看護師の供給は右へシフトする。</li>
<li><b>労働条件</b>: より安全で快適な仕事は、同じ賃金でより多くの人を引き寄せる。</li>
<li><b>代替的な選択肢</b>: 労働者ができるほかの仕事の賃金が上がれば、この仕事への供給は左へシフトする。</li>
<li><b>余暇の選好</b>と、誰がどんな仕事をするかについての<b>文化的な期待</b>。</li>
</ul>
<p>図では、供給はどの賃金でも ${M.SH * 100} 人分動く。右へ(農作業をしたい人が増えた場合など): 賃金は ${usd(SE.sUp.W)} に下がり、雇用は ${SE.sUp.L * 100} に増える。左へ: 賃金は ${usd(SE.sDown.W)} に上がり、雇用は ${SE.sDown.L * 100} に減る。供給がシフトすると、賃金と雇用は<b>反対</b>の方向に動く。</p>
<p>賃金そのものの変化は、どちらも起こさない。供給曲線に沿った動き、つまり労働の供給量の変化である。</p>`,
    cam: { target: [ST.ls + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ls1', look: {}, scene: 'ls',
    fig: "労働供給がシフトする",
  },
  {
    kicker: '5.3', title: "完全競争の労働市場", sub: "市場が賃金を決め、企業はそれを受け取る",
    body: `
      <p class="lede"><b>完全競争の労働市場</b>では、多くの企業が同じ種類の労働者を雇い、多くの労働者がそれを提供する。1社では賃金を動かせない。どの企業も<b>賃金受容者</b>である。</p>
<p>AP試験では、2つのグラフを並べて描く。左は市場で、右下がりの需要 <i>D</i><sub>L</sub> と右上がりの供給 <i>S</i><sub>L</sub> が、賃金 <i>W</i>* = ${usd(E0.W)}、労働者 ${E0.L * 100} 人で交わる。右は1社で、その賃金なら好きなだけ雇えるので、企業への労働供給は <i>W</i>* で<b>水平</b>になり、これは企業のMRCでもある。ラベルは <i>S</i> = MRC = <i>W</i> である。</p>
<p>企業は、その需要であるMRPがその線と交わるところまで雇う。<b>MRP = MRC = <i>W</i></b> である。それは ${H} 人で、${M.FIRMS} 軒の農家を合わせると ${M.FIRMS * H} 人を雇い、これが市場の量になる。</p>
<p>図では、市場の供給が右へシフトする。賃金は ${usd(SE.sUp.W)} に下がり、農家の赤い線もそれに合わせて下がり、農家は ${M.lOf(SE.sUp.W)} 人を雇う。左へシフトすると、賃金は ${usd(SE.sDown.W)} に上がり、雇うのは ${M.lOf(SE.sDown.W)} 人になる。市場が賃金を変え、企業は雇う人数を変える。</p>
<p>企業は、生産物市場で価格を決められる場合でも、労働市場では賃金を受け取る側でありうる。地域の独占企業でも、レジ係は相場の賃金で雇える。</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -3, el: 3, dist: 42 }, lit: 'market', look: {}, scene: 'side',
    fig: "市場と企業を並べて",
  },
  {
    kicker: '5.3', title: "何人雇うか", sub: "MRPは企業の労働需要",
    body: `
      <p class="lede">完全競争の労働市場の企業は、労働の限界収入生産物が市場賃金以上であるかぎり労働者を雇い、MRP = <i>W</i> のところで止める。</p>
<p>図は賃金を変えて、農家に選ばせる。</p>
${tbl(['wage', ...M.HIRE_STOPS.map(w => usd(w))], [["雇われた労働者", ...M.HIRE_STOPS.map(w => M.hires(w))]])}
<p>どの賃金でも、農家はMRPの棒を、賃金以上の最後の1本まで順に雇っていく。したがって、各賃金での雇用数はMRP曲線から読み取れる。<b>MRPは企業の労働需要曲線</b>であり、限界生産物が下がるので右下がりになる。</p>
<p>これより1人少なく雇うと、MRPが賃金を上回る労働者をあきらめることになり、利潤を失う。1人多く雇うと、MRPが賃金を下回る労働者を加えることになり、やはり利潤を失う。要素市場での利潤最大化のルールは、生産物市場でのMR = MCと同じ限界のルール(単元3)を、投入要素の側から見たものである。</p>
<p>試験では、MRPが賃金以上である最後の労働者を探す。賃金 ${usd(W)} なら、それは労働者 ${H} で、そのMRPは ${usd(M.MRP[H - 1])}、労働者 ${H + 1} のMRPは ${usd(M.MRP[H])} である。</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -4, el: 4, dist: 29 }, lit: 'hgain', look: { sweep: 1 }, scene: 'hire',
    fig: "賃金が下がり、農家はより多く雇う",
  },
  {
    kicker: '5.3', title: "企業が価格を決めるとき", sub: "MRP = MP × MR",
    body: `
      <p class="lede">企業がより多く売るために価格を下げなければならないなら、限界収入は価格を下回り、MRPは MP × MR となる。MP × P よりも低く、より速く下がる。</p>
<p>(仮想として)農家がその種類のベリーの唯一の売り手で、より多くの箱を売るには価格を下げなければならないとしよう。労働者はこれまでと同じだけ摘むが、箱が増えるごとに収入は小さくなる。</p>
${mrTable}
<p>赤い棒は MP × MR で、灰色の影は以前の MP × P である。市場賃金 ${usd(W)} では、農家が雇うのは ${H} 人ではなく ${M.HIRE_MR} 人(MRP ${usd(M.MRP_MR[M.HIRE_MR - 1])})になる。雇う人数が増えるほど、売るもの全体にかかる価格が下がり、${M.HIRE_MR} 人のとき、1箱 ${usd(M.TR_MR[1] / M.TP[1])} から ${usd(M.TR_MR[M.HIRE_MR] / M.TP[M.HIRE_MR])} になる。</p>
<p>ルールは変わらず、MRP = MRC のところで雇う。MRPをMRで計算するだけである。この企業は依然として賃金受容者である。<b>生産物</b>市場では不完全競争、<b>労働</b>市場では完全競争であり、この2つは別の問題である。</p>`,
    cam: { target: [ST.mrp + 4.2, 0.3, 0], az: -3, el: 3, dist: 29 }, lit: 'mrb', look: { mr: 1 }, scene: 'mrp',
    fig: "MPにMRを掛ける",
  },
  {
    kicker: '5.3', title: "費用最小の組み合わせ", sub: "MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>",
    body: `
      <p class="lede">最も低い費用で生産するには、企業は、各投入に使った最後の1ドルが同じ限界生産物をもたらすように投入を使う。MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>。</p>
<p>ここで農家は、1日 <i>r</i> = ${usd(M.RENT)} で摘み取り機械も借りられる。各投入の限界生産物と、1ドルあたりの限界生産物(AP試験の表では、それぞれ別に載る)。</p>
${costTable}
<p>なぜ等しいのか。MP<sub>L</sub>/<i>W</i> が ${g(M.perL[0])}、MP<sub>K</sub>/<i>r</i> が ${g(M.perK[2])} だったとしよう。機械から労働者へ1ドルを動かすと、失う箱より得る箱のほうが多い。同じ産出量で、費用は下がる。各投入の最後の1ドルが同じ産出量を買うときにはじめて、切り替えて得られるものがなくなる。</p>
<p>図は、両方の投入にまたがって水準を下げていき、それぞれの投入をその水準まで使う。1ドルあたり ${g(M.COST_STOPS[0])} 箱では、労働者 ${M.useAt(M.perL, M.COST_STOPS[0])} 人と機械 ${M.useAt(M.perK, M.COST_STOPS[0])} 台。${g(M.COST_STOPS[1])} では ${M.useAt(M.perL, M.COST_STOPS[1])} と ${M.useAt(M.perK, M.COST_STOPS[1])}。${g(M.COST_STOPS[2])} では ${M.useAt(M.perL, M.COST_STOPS[2])} と ${M.useAt(M.perK, M.COST_STOPS[2])}。どれも、その産出量をつくる最小費用の方法である。どれが最良かは箱の価格による。それが次のページである。</p>`,
    cam: { target: [ST.cost - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'costline', look: {}, scene: 'cost',
    fig: "各投入の最後の1ドル",
  },
  {
    kicker: '5.3', title: "利潤最大化の組み合わせ", sub: "MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1",
    body: `
      <p class="lede">利潤を最大にするには、企業は各投入を、そのMRPが価格に等しくなるまで使う。MRP<sub>L</sub> = <i>W</i>、MRP<sub>K</sub> = <i>r</i>。両辺を割ると、MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1 となる。</p>
<p>各限界生産物に箱の価格 ${usd(P)} を掛ける。</p>
${profitTable}
<p>比が1を超えるとは、その投入に使った最後の1ドルが1ドル以上を取り戻したということで、より多く使う。1を下回れば、より少なく使う。農家は両方で1のところで止まる。<b>労働者 ${B.L} 人</b>(MRP ${usd(M.MRP[B.L - 1])} = 賃金)と<b>機械 ${B.K} 台</b>(MRP ${usd(M.MRPK[B.K - 1])} = 賃借料)。</p>
<p>利潤を最大にする組み合わせはすべて費用最小でもある。労働者 ${B.L} 人と機械 ${B.K} 台では、MP<sub>L</sub>/<i>W</i> = ${M.MP[B.L - 1]}/${W} = ${g(M.perL[B.L - 1])}、MP<sub>K</sub>/<i>r</i> = ${M.MPK[B.K - 1]}/${M.RENT} = ${g(M.perK[B.K - 1])} である。しかし、費用最小の組み合わせがすべて利潤を最大にするわけではない。労働者 ${M.useAt(M.perL, M.COST_STOPS[0])} 人と機械 ${M.useAt(M.perK, M.COST_STOPS[0])} 台では、比は ${g(M.PROFIT_STOPS[0])} で等しいが、どの投入もまだ費用以上を返しているので、農家は規模を広げるべきである。</p>`,
    cam: { target: [ST.profit - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'profitline', look: {}, scene: 'profit',
    fig: "どの投入も、比が1になる",
  },
  {
    kicker: '5.4', title: "買い手独占", sub: "労働の買い手が1人",
    body: `
      <p class="lede"><b>買い手独占</b>とは、買い手が1つだけの市場で、ここでは町に1社だけの雇い手である。右上がりの労働供給をそのまま相手にするので、労働者をもう1人雇うには賃金を、全員に対して上げなければならない。</p>
<p>町の労働供給は仮想で、<i>L</i> 人を引き寄せるには、雇い手は全員に、1日 ${usd(M.SUP.a)} + ${usd(M.SUP.b)} × <i>L</i> を払わなければならない。</p>
${monoTable}
<p>4人目の労働者には ${usd(M.sW(4))} が必要で、すでにいる3人も ${usd(M.sW(3))} から ${usd(M.sW(4))} に上げなければならない。総費用は ${usd(M.TC[3])} から ${usd(M.TC[4])} になる。4人目のMRCは ${usd(M.MRC[3])} で、その賃金に、昇給 3 × ${usd(M.SUP.b)} を加えたものである。</p>
<p>図は、各棒をそのようにつくる。青は供給曲線から読む新しい労働者の賃金、その上の赤は、ほかの全員への昇給である。棒の先端は<b>MRC曲線</b>をなぞり、それは供給曲線より<b>上</b>にあって、2倍の速さで上がる。買い手独占では、労働者の限界資源費用は、その賃金より大きい。</p>
<p>(最初の労働者では両者は等しい。昇給する相手がいないからである。)</p>`,
    cam: { target: [ST.mono + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'mraise', look: {}, scene: 'mono',
    fig: "賃金と、全員の昇給",
  },
  {
    kicker: '5.4', title: "労働者は少なく、賃金は低く", sub: "買い手独占の結果",
    body: `
      <p class="lede">買い手独占者は<b>MRP = MRC</b> のところで雇い、その人数を引き寄せる最低の賃金を、<b>供給曲線</b>まで下ろして読んで払う。</p>
<p>前のページの表から(MRPは前の農家のもの)。</p>
<ul>
<li>MRP ≥ MRC のあいだ雇う。労働者 ${MO.L} はMRPが ${usd(M.MRP[MO.L - 1])}、MRCが ${usd(MO.mrc)}。労働者 ${MO.L + 1} はMRPが ${usd(M.MRP[MO.L])} だがMRCが ${usd(M.MRC[MO.L])}。したがって <i>Q</i><sub>m</sub> = ${MO.L}。</li>
<li>賃金: ${MO.L} 人は ${usd(MO.W)} で来るので、<i>W</i><sub>m</sub> = ${usd(MO.W)} であり、${usd(MO.mrc)} ではない。</li>
</ul>
<p>同じ供給に直面する競争的な労働市場なら、MRPが供給と交わるところ、つまり ${usd(CO.W)} で ${CO.L} 人に落ち着く。買い手独占は、<b>より少ない労働者</b>(${CO.L} に対して ${MO.L})を<b>より低い賃金</b>(${usd(CO.W)} に対して ${usd(MO.W)})で雇う。${MO.L}人目の労働者は ${usd(M.MRP[MO.L - 1])} をもたらすが、賃金は ${usd(MO.W)} である。</p>
<p>作図: MRPは右下がり、供給は右上がり、MRCは供給から始まってその上へ上がる。MRP = MRC の下に <i>Q</i><sub>m</sub> を印し、そこからまっすぐ供給まで下ろして <i>W</i><sub>m</sub> を求める。最もよくある間違いは、賃金をMRCやMRPから読んでしまうことである。</p>`,
    cam: { target: [ST.monoeq + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'qmono', look: {}, scene: 'monoeq',
    fig: "MRP = MRC、賃金は供給から",
  },
  {
    kicker: '5.4', title: "最低賃金", sub: "買い手独占と競争市場で",
    body: `
      <p class="lede">買い手独占の賃金を上回る最低賃金は、買い手独占者のMRCを変える。最低賃金で働く意思のある人数までは、どの労働者の費用もちょうど最低賃金になる。うまく設定すれば、賃金と雇用の<b>両方</b>が上がる。</p>
<p>最低賃金が ${usd(M.FLOORS[1])} のとき、雇い手は誰の賃金も上げずに ${F1.willing} 人まで雇える。そこまではMRCは ${usd(M.FLOORS[1])} で水平である。MRPがそれと交わるところで雇い、<b>${usd(F1.W)} で ${F1.L} 人</b>となる。これは最低賃金がない場合の ${usd(MO.W)} で ${MO.L} 人より多い。これが競争的な結果である。</p>
<p>高すぎると、下限は雇用を減らす。${usd(M.FLOORS[2])} では ${F2.willing} 人が働きたがるが、労働者 ${F2.L} の後でMRPが ${usd(M.FLOORS[2])} を下回る。雇われるのは ${F2.L} 人で、${F2.willing - F2.L} 人は仕事を得られない。下限が全くない場合よりは多くを雇わず、賃金は高くなるだけである。さらに高い最低賃金なら、買い手独占のときより雇用は減る。雇用が最大になるのは、最低賃金がMRPと供給が交わる賃金 ${usd(CO.W)} のときである。</p>
<p>この範囲は<b>完全競争</b>の労働市場にはない。均衡(5.1)を上回って効力のある最低賃金は、労働の供給量を増やし、需要量を減らす。雇用は減り、労働の超過供給、すなわち失業が生じる。</p>`,
    cam: { target: [ST.minw + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'ffloor', look: {}, scene: 'minw',
    fig: "賃金の下限",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.U(s, 'side'));
const shiftFacts = (key, isD) => s => { const sh = M.shiftAt(M.U(s, key)), a = M.SH * sh.g * sh.sgn, e = isD ? M.mkt(a, 0) : M.mkt(0, a); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["シフト幅", `${g(a * 100)} workers`]]; };
const hireW = (s, sweep) => sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : W;
const lv = (s, key, stops) => M.stepThrough(M.U(s, key), stops).x;
export const PLATES = {
  market: { text: "イチゴ摘みの市場: 需要は農家のMRP曲線の合計で、供給は各賃金で摘む意思のある人々。両者が交わるところが、すべての農家が支払う賃金を決める。", facts: s => { const e = side(s); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["供給のシフト幅", `${g(e.b * 100)} workers`]]; } },
  firmwage: { text: "農家が受け取る賃金: 市場賃金なら好きなだけ雇えるので水平。農家への労働供給であり、限界資源費用でもある。", facts: s => [["S = MRC = W", usd(side(s).W)]] },
  firmmrp: { text: "農家の労働需要: 各労働者の限界収入生産物、MP × P。限界生産物が下がるので右下がり。", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  firmhire: { text: "農家は MRP = MRC = W のところで雇う。", facts: s => [['wage', usd(side(s).W)], ["雇われた労働者", g(side(s).l)]] },
  lmkt: { text: "労働需要は右下がり: 賃金が高ければ、各労働者のMRPで取り戻さなければならない。供給は右上がり: 賃金が高いほど、より多くの人がその仕事に引き寄せられる。", facts: () => [["均衡賃金", usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  lgap: { text: "均衡を上回って固定された賃金では、雇われる人数より働きたい人のほうが多く、労働の超過供給(失業)が生じる。下回れば、企業は人手が足りない。矢印は賃金にかかる圧力。", facts: s => { const w = M.heldW(M.U(s, 'labor')); return [['wage', usd(w)], ["労働需要量", `${g(M.qD(w) * 100)}`], ["労働供給量", `${g(M.qS(w) * 100)}`]]; } },
  lwage: { text: "均衡から外して固定した賃金と、それが各曲線と交わるところ。", facts: s => [['wage', usd(M.heldW(M.U(s, 'labor')))]] },
  tpcurve: { text: "総生産物: 一定の畑で、労働者数ごとに1日に摘まれる箱。増えていくが、増え方はますます小さくなる。", facts: () => M.TP.map((q, L) => [`${L} workers`, `${q} crates`]) },
  tpsteps: { text: "2点のあいだ: 労働者をもう1人(青)と、その労働者が加える箱(赤)、すなわち限界生産物。赤の段差は短くなる。収穫逓減。", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `+${m} 箱`]) },
  tpwalker: { text: "農家の労働者数と生産量、労働者1人ずつ。", facts: s => { const x = M.tpX(M.U(s, 'tp')); return [['workers', g(x)], ["1日あたりの箱", g(M.tpOf(x))]]; } },
  mpbars: { text: "各労働者の限界生産物(1日あたりの箱)。下がっていく。", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mpb: { text: "限界生産物: 各労働者が加える箱。", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mrpb: { text: `限界収入生産物: 各労働者の限界生産物に、箱の価格 $${P} を掛けたもの。その労働者を雇うことによる総収入の変化。`, facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × $${P} = ${usd(v)}`]) },
  mrpghost: { text: "MP × P。農家が決して下がらない価格で売る場合。", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  mrb: { text: "農家がより多く売るために価格を下げなければならない場合のMRP: MP × MR。MP × P より低い。", facts: () => M.MRP_MR.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × ${usd(M.MR[i])} = ${usd(v)}`]) },
  mrwage: { text: "市場賃金: MRPがこれ以上のあいだ雇う。", facts: () => [['wage', usd(W)], ["雇用、MP × P", `${H}`], ["雇用、MP × MR", `${M.HIRE_MR}`]] },
  hmrp: { text: "MRP曲線: 農家が各労働者に支払ってもよい最大の額。したがって農家の労働需要曲線。", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hgain: { text: "雇われた各労働者について、MRPのうち賃金を上回る部分: 農家の利潤に加わる分。", facts: s => { const w = hireW(s, true), n = M.hires(w); return [['wage', usd(w)], ['hired', `${n}`], ["賃金を超えて加わる分", usd(M.MRP.slice(0, n).reduce((a, v) => a + v - w, 0))]]; } },
  hpaid: { text: "雇われた各労働者について、MRPのうち賃金として本人に支払われる部分。", facts: () => [["MRC = W", "市場賃金、すべての労働者に"]] },
  hghost: { text: "雇われない労働者: MRPが賃金を下回る。", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hwage: { text: "賃金: 競争的な労働市場では、すべての労働者の限界資源費用。", facts: () => [['MRC', "= W"]] },
  hcheck: { text: "検討中の労働者: MRPがMRC以上なら雇う。", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${usd(v)} ${v >= W ? '≥' : '<'} ${usd(W)}`]) },
  ld0: { text: "シフト前の需要、供給、均衡。", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ld1: { text: "労働需要: 生産物の価格、生産性、他の投入要素の価格、企業の数でシフトする。", facts: shiftFacts('ld', true) },
  ldeq: { text: "新しい均衡: 需要がシフトしたあとは、賃金と雇用が同じ方向に動く。", facts: shiftFacts('ld', true) },
  ls0: { text: "シフト前の需要、供給、均衡。", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ls1: { text: "労働供給: 移民、教育、労働条件、年齢分布、他の選択肢、余暇の選好、文化的な期待でシフトする。", facts: shiftFacts('ls', false) },
  lseq: { text: "新しい均衡: 供給がシフトしたあとは、賃金と雇用が反対の方向に動く。", facts: shiftFacts('ls', false) },
  costL: { text: `各労働者の、賃金1ドルあたりの限界生産物($${W})。赤: この水準で使われる労働者。`, facts: () => M.perL.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]}/${W} = ${g(v)}`]) },
  costK: { text: `各機械の、賃借料1ドルあたりの限界生産物($${M.RENT})。青: この水準で使われる機械。`, facts: () => M.perK.map((v, i) => [`machine ${i + 1}`, `${M.MPK[i]}/${M.RENT} = ${g(v)}`]) },
  costline: { text: "最後の1ドルの限界生産物。両方の投入で等しい: 費用最小のルール。", facts: s => { const l = lv(s, 'cost', M.COST_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.perL, l)}`], ['machines', `${M.useAt(M.perK, l)}`]]; } },
  profitL: { text: `各労働者の、賃金1ドルあたりのMRP($${W})。1を超えれば、費用以上を取り戻す。`, facts: () => M.revL.map((v, i) => [`worker ${i + 1}`, `${M.MRP[i]}/${W} = ${g(v)}`]) },
  profitK: { text: `各機械の、賃借料1ドルあたりのMRP($${M.RENT})。`, facts: () => M.revK.map((v, i) => [`machine ${i + 1}`, `${M.MRPK[i]}/${M.RENT} = ${g(v)}`]) },
  profitline: { text: "各投入に使った最後の1ドルからの収入。利潤は、両方で1になるところで最大。", facts: s => { const l = lv(s, 'profit', M.PROFIT_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.revL, l)}`], ['machines', `${M.useAt(M.revK, l)}`]]; } },
  msup: { text: `町の唯一の雇い手への労働供給: L 人を引き寄せるには、全員に1日 $${M.SUP.a} + $${M.SUP.b}L を払わなければならない。`, facts: () => M.MRC.map((_, i) => [`${i + 1} workers`, usd(M.sW(i + 1))]) },
  mmrc: { text: "限界資源費用: 労働者をもう1人雇うことによる賃金総額の変化。雇うたびに全員の賃金が上がるため、供給より上にある。", facts: () => M.MRC.map((c, i) => [`worker ${i + 1}`, usd(c)]) },
  mwage: { text: "供給曲線から読む、新しい労働者の賃金。", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ["その人の賃金", usd(M.sW(n))]]; } },
  mraise: { text: "もう1人雇ったとき、すでに働いている全員に支払われる昇給。賃金にこれを加えたものがMRC。", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ['raises', `${n - 1} × $${M.SUP.b} = ${usd((n - 1) * M.SUP.b)}`], ['MRC', usd(M.MRC[n - 1])]]; } },
  qcurves: { text: "農家のMRP(労働需要)と、町の労働供給。", facts: () => [["MRPが供給と交わる", `${CO.L} workers, ${usd(CO.W)}`]] },
  qmrc: { text: "MRC: 供給より上。買い手独占者はMRPと交わるところで雇う。", facts: () => [["MRP = MRC", `${MO.L} workers, ${usd(MO.mrc)}`]] },
  qmono: { text: "買い手独占はMRP = MRCのところで雇い、賃金は供給から読んだ額を払う。", facts: () => [['workers', `${MO.L}`], ['wage', usd(MO.W)], ["最後の労働者のMRP", usd(M.MRP[MO.L - 1])]] },
  qcomp: { text: "同じ供給での競争的な結果: MRPが供給と交わるところ。", facts: () => [['workers', `${CO.L}`], ['wage', usd(CO.W)]] },
  qmove: { text: "競争的な結果から買い手独占へ: 労働者は少なく、賃金は低く。", facts: () => [['workers', `${CO.L} → ${MO.L}`], ['wage', `${usd(CO.W)} → ${usd(MO.W)}`]] },
  fcurves: { text: "買い手独占のMRP、労働供給、そして下限がない場合のMRC。", facts: () => [["下限なし", `${usd(MO.W)} で ${MO.L} 人`]] },
  ffloor: { text: "最低賃金。供給と交わるところまでは、どの労働者の費用もちょうど最低賃金: 新しいMRC。", facts: () => M.FLOORS.slice(1).map((w, i) => [`minimum ${usd(w)}`, `${g(M.FLOOR_END[i + 1].L)} hired`]) },
  fgap: { text: "最低賃金で働く意思があるが、雇い手が雇わない人々: その人たちにとってはMRPが最低賃金を下回る。", facts: () => [[`at ${usd(M.FLOORS[2])}`, `仕事のない人 ${g(F2.willing - F2.L)}`]] },
  fpt: { text: "MRPが新しいMRCと交わるところでの、雇用と支払われる賃金。", facts: s => { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return [['hired', g(o.L)], ['wage', usd(o.W)]]; } },
};
