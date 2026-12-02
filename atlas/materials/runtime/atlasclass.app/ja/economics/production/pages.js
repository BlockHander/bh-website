// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 61.44, 24, 0.5
const usd = v => `${v < -1e-9 ? '−' : ''}$${g(Math.abs(v))}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK, C = M.COST, K = M.CASES, [PR, BE, LO, SH] = K;
const n0 = M.MK.n0 * 1000, n1 = M.MK.n1 * 1000, farms = n => n.toLocaleString('en-US');
// the bakery's table, the farm's cost tables, and the profit table at the high price
const workTable = tbl(["労働者 <i>L</i>", ...W.map(r => r.L)], [["総生産物", ...W.map(r => r.tp)], ["限界生産物", '–', ...W.slice(1).map(r => f(r.mp, 0))], ["平均生産物", '–', ...W.slice(1).map(r => g(r.ap))]]);
const totTable = tbl(["<i>Q</i>(箱)", 'TFC', 'TVC', 'TC'], C.map(r => [r.q, r.fc, r.vc, r.tc]));
const avgTable = tbl(["<i>Q</i>", 'MC', 'AFC', 'AVC', 'ATC'], C.slice(1).map(r => [r.q, r.mc, g(r.afc), g(r.avc), g(r.atc)]));
const maxRows = C.slice(5).map(r => [r.q, M.MAXP * r.q, r.tc, M.MAXP * r.q - r.tc, M.MAXP, r.mc]);
const maxTable = tbl(["<i>Q</i>", 'TR', 'TC', 'profit', 'MR', 'MC'], maxRows);
const profTable = tbl(['price', `$${PR.P}`, `$${g(BE.P)}`, `$${LO.P}`], [['output', PR.q, BE.q, LO.q], ["総収入", PR.tr, BE.tr, LO.tr], ["明示的費用", PR.explicit, BE.explicit, LO.explicit], ["暗黙的費用", M.IMP, M.IMP, M.IMP],
  ["会計上の利潤", f(PR.acct, 0), f(BE.acct, 0), f(LO.acct, 0)], ["経済的利潤", f(PR.profit, 0), f(BE.profit, 0), f(LO.profit, 0)]]);
const mcw = L => M.PF.wage / W[L].mp;                 // the bakery's marginal cost of a loaf, hiring worker L

export const PAGES = [
  {
    kicker: "第3章", title: "生産、費用、そして完全競争モデル", sub: "費用と競争的な企業",
    body: `
      <p class="lede">企業は投入を産出に変え、その費用を払い、どれだけつくるかを選ぶ。完全競争市場では、価格を選ぶのではなく、市場が決める。</p>
<p>図の左は仮想のイチゴ市場、右はその ${farms(n0)} 軒の同一の農家のうちの1軒である。市場の供給と需要が価格を1箱 ${usd(BE.P)} に決める。青い破線がそれを農家に引き継ぎ、農家はその価格でなら好きなだけ売れるが、それより高い価格では1箱も売れない。農家は、価格が限界費用(赤)と交わるところ、1日 ${BE.q} 箱をつくる。</p>
<p>そこで需要が上がる。価格は ${usd(PR.P)} に跳ね上がり、農家はより多くつくり、経済的利潤(赤い長方形)を得る。その利潤が新しい農家を引き寄せ、供給は右にシフトし、価格は農家の平均総費用の最低点の ${usd(BE.P)} まで下がる。需要が下がると、損失が農家を押し出し、価格はふたたび戻る。</p>
<p>この章は、その図を一から組み立てる。労働者をもう1人雇うと産出がどれだけ増えるか(3.1)、短期の費用(3.2)と長期の費用(3.3)、経済学者が利潤で意味するもの(3.4)、企業がどう産出量を選ぶか(3.5)、いつ操業を停止し退出するか(3.6)、そして完全競争市場がなぜ効率的になるか(3.7)。これらのページの費用はすべて1軒の農家の費用表から来ているので、ページごとに数字が一致する。これはAP ミクロ経済学の単元3で、選択問題の22〜25%を占め、試験で最大の単元である。</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -4, el: 4, dist: 49 }, lit: 'frect', look: {}, scene: 'side',
    fig: "市場が価格を決め、農家はそれを受け取る",
  },
  {
    kicker: '3.1', title: "生産関数", sub: "投入が入り、産出が出る",
    body: `
      <p class="lede"><b>生産関数</b>は、投入の各組み合わせから企業がどれだけの産出を得るかを示す。</p>
<p>経済学者は、企業が何を変えられるかで時間を分ける。</p>
<ul>
<li><b>短期</b>には、少なくとも1つの投入が<b>固定</b>されている。たいていは資本、つまり建物や機械である。企業は、労働などの<b>可変</b>投入を変えて産出を変える。</li>
<li><b>長期</b>には、すべての投入が可変である。企業はより大きな工場を建てることも、閉じることもできる。固定された投入はない。</li>
</ul>
<p>短期は月数ではない。フードトラックは1週間で厨房を倍にできるが、製鉄所には何年もかかる。</p>
<p>仮想のパン屋には、1つの厨房とオーブン(固定)があり、パン職人を雇う(可変)。<b>総生産物</b>(TP)は、労働者数ごとの産出である。</p>
${workTable}
<p>図はTPに沿って、労働者を1人ずつ雇っていく(赤い段は、その労働者が加える分)。産出は最初は急に、その後ゆるやかに増え、労働者 ${M.TPMAX.L} 人でパン ${M.TPMAX.tp} 個の頂点に達し、${M.TPMAX.L + 1}人目が厨房を混雑させると減る。</p>`,
    cam: { target: [ST.prod + 0.2, -0.4, 0], az: -4, el: 4, dist: 35 }, lit: 'tp', look: {}, scene: 'prod',
    fig: "労働者を雇うにつれた総生産物",
  },
  {
    kicker: '3.1', title: "限界生産物と平均生産物", sub: "収穫逓減",
    body: `
      <p class="lede"><b>限界生産物</b>(MP)は、投入をもう1単位増やしたときの追加の産出で、MP = ΔTP ÷ ΔL である。<b>平均生産物</b>(AP)は投入1単位あたりの産出で、AP = TP ÷ L である。</p>
<p>パン屋の1人目の労働者はパンを ${W[1].mp} 個、2人目は ${W[2].mp} 個、3人目は ${W[3].mp} 個加える。労働者が<b>専門化</b>する(1人が混ぜ、1人が成形し、1人がオーブンを担当する)あいだ、MPは上がる。${M.DMR}人目は ${W[M.DMR].mp} しか加えず、その後 ${W[M.DMR + 1].mp}、${W[M.DMR + 2].mp}、${f(W[M.DMR + 3].mp, 0)} と続く。</p>
<p>その低下が<b>収穫逓減</b>である。他の投入を固定したままで1つの投入を増やしていくと、追加の1単位が加える産出は、やがて前の1単位より小さくなる。労働者は同じ厨房とオーブンを共有している。これは短期の考え方で、長期ならパン屋は2つ目の厨房を建てることができる。</p>
<p>下のグラフでは、MP(赤)は労働者数の中間にプロットされる。各労働者のMPは、その2点のあいだの変化だからである。そこから読み取れることが3つある。</p>
<ul>
<li>MPが正のあいだはTPが上がる。TPはMPがゼロに達するところで最大になり、負のMP(${M.PF.n}人目の労働者、${f(W[M.PF.n].mp, 0)})はTPを下げる。</li>
<li>MPがAPより上にあるときは平均を引き上げ、下にあるときは引き下げる。したがって<b>MPはAPの最大点でAPと交わる</b>。労働者 ${M.APMAX.L} 人で1人あたりパン ${g(M.APMAX.ap)} 個である。</li>
<li>収穫逓減は、MPが負になるところではなく、MPが頂点に達するところから始まる。</li>
</ul>`,
    cam: { target: [ST.prod + 0.2, -0.6, 0], az: 3, el: 3, dist: 35 }, lit: 'mp', look: {}, scene: 'prod',
    fig: "MPは上がり、逓減し、頂点でAPと交わる",
  },
  {
    kicker: '3.2', title: "固定費用、可変費用、総費用", sub: "短期の産出の費用",
    body: `
      <p class="lede">短期の企業の<b>総費用</b>は、<b>固定費用</b>に<b>可変費用</b>を加えたもの、TC = TFC + TVC である。</p>
<ul>
<li><b>固定費用</b>は産出量によって変わらない。土地の賃借料、保険、出荷小屋のローン。<i>ゼロを含む</i>どの産出量でも同じで、何も摘まない農家もそれを払う。</li>
<li><b>可変費用</b>は産出量とともに増える。摘み手の賃金、箱、燃料。産出がゼロなら可変費用もゼロ。</li>
</ul>
<p>ここからは、仮想のイチゴ農家を扱う。1日の費用は次のとおり。</p>
${totTable}
<p>TFCは ${usd(M.C.fc)} の水平な線である。TVCはゼロから始まり、最初はゆるやかに、その後は速く増える。TCはTVCを ${usd(M.C.fc)} だけ持ち上げたもので、2つの曲線はどの産出量でも同じ形、同じ傾きをもち、その差は常にTFCである。図の棒は、農家がつくっている産出量でこの2つの部分を積み上げる。</p>
<p>長期には固定費用はない。すべての費用が可変である(3.3)。</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: -4, el: 4, dist: 49 }, lit: 'totals', look: {}, scene: 'costs',
    fig: "TCはTVCをTFCだけ持ち上げたもの",
  },
  {
    kicker: '3.2', title: "平均費用と限界費用", sub: "MCは、AVCとATCの最低点で交わる",
    body: `
      <p class="lede"><b>限界費用</b>は、もう1単位の追加の費用で、MC = ΔTC ÷ ΔQ である。<b>平均費用</b>は1単位あたりの費用で、AFC = TFC ÷ Q、AVC = TVC ÷ Q、ATC = TC ÷ Q = AFC + AVC である。</p>
${avgTable}
<p>TFCは決して変わらないので、MCは ΔTVC ÷ ΔQ でもある。${C[7].q} 箱から ${C[8].q} 箱になると、TCは ${C[7].tc} → ${C[8].tc}、TVCは ${C[7].vc} → ${C[8].vc} と、どちらも ${C[8].mc} 上がる。</p>
<ul>
<li><b>AFC</b>はどの産出量でも下がる。同じ ${usd(M.C.fc)} をより多くの箱に分ける。</li>
<li><b>MC</b>は下がり、それから上がる。最低点は ${M.MCMIN.q} 箱(${usd(M.MCMIN.c)} が曲線上)。赤い点は表のMCで、産出量の中間にプロットされる。</li>
<li><b>AVC</b>と<b>ATC</b>はU字形である。その差はAFCなので、産出量が増えると狭まる。</li>
</ul>
<p>限界は平均を引っ張る。MCが平均より下にあるあいだは平均を引き下げ、上に出ると引き上げる。したがって<b>MCは、AVCとATCの最小点で交わる</b>。AVCは ${M.SHUT.q} 箱で ${usd(M.SHUT.c)}、ATCは ${M.BE.q} 箱で ${usd(M.BE.c)} である。試験ではそのように描こう。MCは各Uの底を通って上がり、AVCの底はATCの底の左下にある。</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: 3, el: 3, dist: 49 }, lit: 'mc', look: {}, scene: 'costs',
    fig: "MCは、AVCとATCの底を通る",
  },
  {
    kicker: '3.2', title: "限界費用が上がる理由", sub: "と、費用曲線をシフトさせるもの",
    body: `
      <p class="lede">限界費用は限界生産物の鏡像である。収穫逓減が、MC曲線を右上がりにする。</p>
<p>パン屋に戻ろう。労働者1人につき1日 ${usd(M.PF.wage)} かかる。パン1個の追加費用は、賃金をその労働者が加えるパンの数で割ったもの、MC = <i>w</i> ÷ MP である。</p>
<ul>
<li>3人目の労働者(MP ${W[3].mp})を雇う: ${M.PF.wage} ÷ ${W[3].mp} = パン1個あたり ${usd(mcw(3))}。</li>
<li>5人目(MP ${W[5].mp}): ${M.PF.wage} ÷ ${W[5].mp} = ${usd(mcw(5))}。</li>
<li>6人目(MP ${W[6].mp}): ${M.PF.wage} ÷ ${W[6].mp} = ${usd(mcw(6))}。</li>
</ul>
<p>MPが上がるとMCは下がる。これがMCの下がる部分で、労働者がそれぞれ1つの作業をうまくこなす<b>専門化と分業</b>から来る。MPが逓減すると、MCは上がる。</p>
<p>投入の費用や生産性が変わると、費用曲線はシフトする。図では、農家の曲線(灰色)に対して3つの場合を示す。</p>
<ul>
<li><b>可変投入の費用が上がる</b>(賃金が ${f(100 * (M.SHIFTS.cases[0].k - 1), 0)}% 上昇): MC、AVC、ATCが上へシフトする。AFCは動かない。</li>
<li><b>固定費用が上がる</b>(賃借料が1日 ${usd(M.SHIFTS.cases[1].df)} 上昇): AFCとATCだけが上へシフトする。MCとAVCは可変費用だけを数えるので、動かない。</li>
<li><b>生産性が上がる</b>(技術の向上、熟練した労働者): 箱1つあたりの投入が減るので、MC、AVC、ATCが下へシフトする。</li>
</ul>
<p>2つ目の場合はAPで人気がある。定額税や免許料は固定費用なので、MCは変わらず、したがって利潤を最大にする産出量(3.5)も変わらない。</p>`,
    cam: { target: [ST.shift + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'shifted', look: {}, scene: 'shift',
    fig: "賃金、賃借料、技術",
  },
  {
    kicker: '3.3', title: "長期の費用", sub: "規模の経済と最小効率規模",
    body: `
      <p class="lede">長期には、企業はすべての投入を変えられるので、すべての費用が可変である。工場の大きさを選ぶ。</p>
<p>工場の大きさごとに、固有の短期ATC曲線(灰色)がある。<b>長期平均総費用</b>曲線(LRATC、赤)は、企業がどの大きさでも選べるとき、各産出量での最も低い1単位あたりの費用である。すべての曲線の下を通り、それぞれに接する。</p>
<p>その形は<b>規模に関する収穫</b>から来る。すべての投入が同じ割合で増えたとき、産出がどうなるかである。</p>
<ul>
<li><b>規模に関して収穫逓増</b>: すべての投入を倍にすると、産出は倍を超える。1単位あたりの費用が下がる。<b>規模の経済</b>である。大きな企業は、労働者や管理者を専門化し、より大きく効率的な機械を使い、投入をまとめ買いできる。</li>
<li><b>規模に関して収穫一定</b>: 産出は倍になる。LRATCは水平。</li>
<li><b>規模に関して収穫逓減</b>: 産出は倍に満たない。1単位あたりの費用が上がる。<b>規模の不経済</b>である。非常に大きな企業は調整が難しく、管理者は下で起きていることを把握しきれなくなる。</li>
</ul>
<p>LRATCが最低点に達する最小の産出量が<b>最小効率規模</b>(MES)で、ここでは1日 ${M.LR.mes} 箱、1箱 ${usd(M.LR.min)} である。農家自身の工場(青、費用表から)は、まさにそこでLRATCに接する。</p>
<p>MESは、市場に何社が入るかを決める手がかりになる。買い手は ${usd(M.LR.min)} で1日 ${M.E0.Q.toFixed(0)} 千箱を求め、最小効率規模の農家 ${farms(n0)} 軒に十分な量である。完全競争が必要とする、小さな企業が多数ある状態である。MESが市場全体の需要に比べて大きい場合(航空機の製造など)には、低い費用で生産できる企業は少数にとどまり、市場は集中する(第4章)。</p>`,
    cam: { target: [ST.long + 0.2, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'lratc', look: {}, scene: 'long',
    fig: "あらゆる工場の大きさの下にあるLRATC",
  },
  {
    kicker: '3.4', title: "利潤の種類", sub: "会計上、経済的、正常",
    body: `
      <p class="lede">利潤は収入から費用を引いたものだが、どの費用か。会計士は<b>明示的費用</b>、つまり支払った貨幣を引く。経済学者は<b>暗黙的費用</b>、つまり所有者がすでに持つ資源の機会費用も引く。</p>
<ul>
<li><b>会計上の利潤</b> = 総収入 − 明示的費用。</li>
<li><b>経済的利潤</b> = 総収入 − 明示的費用 − 暗黙的費用 = 会計上の利潤 − 暗黙的費用。</li>
</ul>
<p>農家の所有者は自分で農場を働かせ、ほかの場所での1日 ${usd(M.IMPLICIT.wage)} の仕事をあきらめ、そこに入れた貯蓄から1日 ${usd(M.IMPLICIT.interest)} の利子が得られたはずである。その暗黙的費用、1日 ${usd(M.IMP)} は、農家の固定費用の一部である。3つの価格では次のとおり。</p>
${profTable}
<p>${usd(BE.P)} では、農家の会計上の利潤 ${usd(BE.acct)} は、暗黙的費用をちょうどまかなう。経済的利潤はゼロである。これが<b>正常利潤</b>で、所有者を次善の事業ではなくこの事業にちょうどつなぎとめる収益である。経済的利潤がゼロの企業は、ほかのどこでもできる最善と同じだけうまくいっている。</p>
<p>企業が反応するのは会計上の利潤ではなく<b>経済的</b>利潤である。${usd(LO.P)} では、農家は ${usd(-LO.acct)} の会計上の損失を示すが、その経済的損失 ${usd(-LO.profit)} が、ほかの場所のほうがうまくやれると所有者に伝える。事業は会計上は利潤を示しても、経済的には赤字でありうる。所有者は長期にはそこを離れる(3.6)。</p>`,
    cam: { target: [ST.profit, 0.5, 0], az: -3, el: 3, dist: 27 }, lit: 'econ', look: {}, scene: 'profit',
    fig: "収入、費用、2種類の利潤",
  },
  {
    kicker: '3.5', title: "利潤最大化", sub: "MR = MC のところで生産する",
    body: `
      <p class="lede">企業が最も多くの利潤を得るのは、<b>限界収入が限界費用に等しくなる</b>産出量、MR = MC のところである。</p>
<p><b>限界収入</b>は、もう1単位からの追加の収入、ΔTR ÷ ΔQ である。競争市場の農家は、すべての箱を市場価格で売るので、そのMRは価格、ここでは ${usd(M.MAXP)} である。</p>
<p>1箱ずつ考えよう。次の1箱が費用より収入を多く加える(MR &gt; MC)なら、つくれば利潤が増える。つくる。費用をより多く加えるなら(MR &lt; MC)、利潤が減る。つくらない。だから MR = MC になるまで増やす。</p>
${maxTable}
<p>${C[9].q}箱目は費用 ${usd(C[9].mc)} で収入 ${usd(M.MAXP)} をもたらす。つくる。${C[10].q}箱目は費用 ${usd(C[10].mc)} で、利潤は ${usd(maxRows[4][3])} から ${usd(maxRows[5][3])} に下がる。表では、MR ≥ MC となる最後の単位まで生産する。</p>
<p>左のグラフは、同じ答えを総額で示す。利潤はTRとTCの差(赤)で、2つの曲線が平行になる ${PR.q} 箱で最大になる。TRの傾きがMR、TCの傾きがMCである。</p>
<p>MR = MC は<i>最良</i>の産出量を見つけるが、利潤を約束するものではない。価格が低ければ、最良でも損失になりうる(3.6)。そしてMR = MC は、MCが上がっているところで成り立つ。MCがMRを下から上へ横切る前、MCが下がっているところでは、もう1単位が利潤をさらに増やす。</p>`,
    cam: { target: [ST.max + 0.5, 0, 0], az: -3, el: 3, dist: 48 }, lit: 'mprobe', look: {}, scene: 'max',
    fig: "最大の差は MR = MC のところ",
  },
  {
    kicker: '3.6', title: "生産か、操業停止か", sub: "短期の決定",
    body: `
      <p class="lede">短期には、企業は価格が平均可変費用をまかなうかぎり生産を続ける。価格が最小AVCを下回れば、操業を停止する。</p>
<p><b>操業停止</b>する企業は何も生産しないが、それでも固定費用は払うので、損失はTFCである。したがって問題は、生産するほうがそれより損失が小さいかどうかである。収入が可変費用をまかなうときはいつでもそうなる(TR ≥ TVC、つまり P ≥ AVC)。AVCを超える1ドルごとが、固定費用に回る。</p>
<ul>
<li><b>P &gt; ATC</b>(${usd(PR.P)}): 経済的利潤。${PR.q} 箱を生産する。</li>
<li><b>P = 最小ATC</b>(${usd(BE.P)}): <b>損益分岐点</b>、${BE.q} 箱。正常利潤、経済的利潤はゼロ。</li>
<li><b>最小AVC ≤ P &lt; ATC</b>(${usd(LO.P)}): 損失だが生産を続ける。${LO.q} 箱では、収入は ${usd(LO.tr)} で可変費用は ${usd(C[LO.q].vc)}、${usd(M.C.fc)} の固定費用に ${usd(LO.tr - C[LO.q].vc)} が回る。損失 ${usd(-LO.profit)} は、操業停止の ${usd(M.C.fc)} よりも小さい。</li>
<li><b>P &lt; 最小AVC</b>(${usd(SH.P)}): <b>操業停止</b>。どの産出量でも可変費用をまかなえず、箱が増えるごとに損失が深まる。${usd(M.C.fc)} を失うだけで、それ以上は失わない。</li>
</ul>
<p><b>操業停止点</b>はAVCの最小点(${M.SHUT.q} 箱、${usd(M.SHUT.c)})である。したがって企業の<b>短期供給曲線</b>は、最小AVCより上のMC曲線で、各価格で P = MC となる量を供給し、${usd(M.SHUT.c)} より下では何も供給しない。すべての農家のMCを足し合わせると、市場の供給曲線になる。</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'kpoints', look: {}, scene: 'firm',
    fig: "利潤、損益分岐、損失、操業停止",
  },
  {
    kicker: '3.6', title: "参入か退出か", sub: "長期の決定",
    body: `
      <p class="lede">長期には、参入や退出の障壁がなければ、企業は経済的利潤のある市場に参入し、経済的損失を予想する市場から退出する。</p>
<p>図のループを、すべての農家が私たちの農家と同じだとして見よう。</p>
<ol>
<li>市場は長期均衡から始まる。農家 ${farms(n0)} 軒、価格 ${usd(M.E0.P)}、1日 ${M.E0.Q.toFixed(0)} 千箱。どの農家も損益分岐。</li>
<li>需要が、どの価格でも ${M.MK.s} 千箱増える。短期には農家の数は固定されているので、価格は ${usd(M.ESR.P)} に上がり、各農家は ${PR.q} 箱をつくり、1日 ${usd(PR.profit)} の経済的利潤を得る。</li>
<li>その利潤はシグナルである。ここでは資源が他所より多く稼げる。新しい農家が<b>参入</b>し、市場供給が右へシフトして価格が下がり、ATCの最小点の ${usd(M.ELR.P)} に戻って利潤がなくなる。いまや ${farms(n1)} 軒の農家が ${M.ELR.Q.toFixed(0)} 千箱をつくる。</li>
<li>需要が元に戻る。産業が大きくなったので、価格は ${usd(M.ELO.P)} に下がる。各農家は1日 ${usd(-LO.profit)} の損失を出すが、AVCはまかなえるので、いまは生産を続ける。</li>
<li>長期には、損失が農家を<b>退出</b>に追い込む。価格がふたたび ${usd(M.E0.P)} になるまで、供給は左にシフトする。</li>
</ol>
<p>参入と退出は<b>市場供給曲線</b>を動かす。各企業は自分のMCに沿って滑るだけである。経済的利潤がゼロになったときにだけ止まるので、競争的な企業は長期には正常利潤しか得ない。</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: 3, el: 5, dist: 49 }, lit: 'msup', look: {}, scene: 'side',
    fig: "利潤は参入を呼び、損失は退出を促す",
  },
  {
    kicker: '3.7', title: "完全競争", sub: "価格受容者: P = MR = AR = D",
    body: `
      <p class="lede"><b>完全競争</b>市場では、多数の小さな企業が同一の製品を売り、参入や退出の障壁がない。1社も市場支配力を持たない。</p>
<ul>
<li><b>多数の売り手</b>。それぞれ市場価格を変えるには小さすぎる。そして多数の買い手。</li>
<li><b>同一(標準化された)製品</b>: ある農家のイチゴは、別の農家のものと同じ品質。</li>
<li><b>自由な参入と退出</b>、そして価格を知っている買い手と売り手。</li>
</ul>
<p>したがって、どの企業も<b>価格受容者</b>である。市場価格なら好きなだけ売れるが、それより高い価格では1つも売れない。買い手は隣の農家に行ってしまう。その需要曲線は<b>完全に弾力的</b>で、市場価格での水平な線である。</p>
<p>どの箱も同じ価格で売れるので、1箱ごとに収入にその価格が加わり(MR = P)、1箱あたりの収入もその価格である(AR = TR ÷ Q = P)。競争的な企業では、<b>P = MR = AR = D</b> で、1本の線になる。</p>
<p>AP試験では、図のように<b>並べた2つのグラフ</b>で描くことが求められる。左の市場は右下がりの需要と右上がりの供給を持ち、その交点が価格を決める。その価格を企業(右)に水平な MR = D の線として引き継ぎ、それがMCと交わる産出量に印をつける。市場の数量を <i>Q</i><sub>M</sub>、企業の数量を <i>Q</i><sub>F</sub> と記す。農家の ${BE.q} 箱は、市場の ${M.E0.Q.toFixed(0)} 千箱のごく小さな割合である。</p>
<p>価格は情報を伝える。市場価格は、買い手がもう1箱を何と評価するかを各農家に伝え、農家はその限界費用が価格に達するまで生産する。農家は、ほかには何も知る必要がない。</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -2, el: 3, dist: 49 }, lit: 'fprice', look: {}, scene: 'side',
    fig: "並べて描く: 市場と企業",
  },
  {
    kicker: '3.7', title: "グラフ上の利潤と損失", sub: "長方形: (P − ATC) × Q",
    body: `
      <p class="lede">企業のグラフでは、経済的利潤または損失は長方形になる。高さは選ばれた産出量での価格とATCの差、幅は産出量である。</p>
<p>利潤 = TR − TC = (P × Q) − (ATC × Q) = <b>(P − ATC) × Q</b>。色をつけるには、MR = MC となる Q を見つけ、その Q でのATCまで上がり、価格の線とそのATCのあいだ、ゼロから Q までの長方形を塗る。</p>
<ul>
<li>${usd(PR.P)} のとき: ${PR.q} 箱、ATC ${usd(PR.atc)}。利潤 (${usd(PR.P)} − ${usd(PR.atc)}) × ${PR.q} = ${usd(PR.profit)}。TR − TC = ${PR.tr} − ${PR.tc} と同じ。長方形はATCの上、価格の下にある。</li>
<li>${usd(BE.P)} のとき: ${BE.q} 箱、ATC ${usd(BE.atc)}。長方形はなし。経済的利潤はゼロ。</li>
<li>${usd(LO.P)} のとき: ${LO.q} 箱、ATC ${usd(LO.atc)}。損失 (${usd(LO.atc)} − ${usd(LO.P)}) × ${LO.q} = ${usd(-LO.profit)}。長方形はATCの下、価格の上にある。</li>
</ul>
<p>よくある間違い: P = ATC となる産出量や、ATCが最も低い産出量を使うこと(企業は MR = MC のところで生産する)。ATCではなくAVCまでの高さで測ること。ATCを誤った産出量で読むこと。</p>
<p>損失が出ても、農家は P ≥ AVC のときは生産する。${usd(LO.P)} では、${LO.q} 箱でのAVCは ${usd(LO.avc)} で価格を下回るので、生産すれば損失は ${usd(-LO.profit)}、操業を停止すれば ${usd(M.C.fc)} である。</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: 3, el: 3, dist: 28 }, lit: 'krect', look: {}, scene: 'firm',
    fig: "利潤または損失の長方形",
  },
  {
    kicker: '3.7', title: "長期均衡と効率性", sub: "P = MC = 最小ATC",
    body: `
      <p class="lede">長期均衡では、完全競争市場は<b>配分的に効率的</b>であり、かつ<b>生産的に効率的</b>で、どの企業も経済的利潤はゼロである。</p>
<ul>
<li><b>配分的効率性</b>: 市場は社会が最も評価する数量、最後の1単位の限界便益がその限界費用に等しいところをつくる。需要は買い手の限界便益、供給は企業の限界費用を測る。均衡では、価格は両方に等しい。<b>P = MB = MC</b>、ここでは ${M.E0.Q.toFixed(0)} 千箱で ${usd(M.E0.P)}。そこから外れると、赤い棒がその差である。均衡を超えれば、1箱の費用が買い手にとっての価値を上回り、手前なら、費用以上の価値がある箱がつくられない。</li>
<li><b>生産的効率性</b>: 財が可能な最低の費用、ATCの最小点でつくられる。長期には参入と退出が価格を最小ATCに押しやり、各企業はそこで生産する。<b>P = 最小ATC</b>、${usd(BE.atc)} で ${BE.q} 箱。ほかのどの産出量でも(農家の赤い棒)、1箱の費用はもっと高くなる。</li>
<li><b>経済的利潤ゼロ</b>: P = ATC。正常利潤のみ。</li>
</ul>
<p>3つはすべて1点で成り立つ。<b>P = MR = MC = 最小ATC</b>。配分的効率性は短期均衡でも成り立つ。どの企業もすでに P = MC のところで生産しているからである。生産的効率性は、参入と退出が価格を最小ATCにもたらす長期を待つ。</p>`,
    cam: { target: [ST.eff + 0.6, 0.2, 0], az: -3, el: 3, dist: 49 }, lit: 'elost', look: {}, scene: 'eff',
    fig: "P = MB = MC = 最小ATC",
  },
  {
    kicker: '3.7', title: "費用一定、逓増、逓減", sub: "長期供給曲線",
    body: `
      <p class="lede">参入のあとに価格がどこに落ち着くかは、産業の成長が企業の費用を変えるかどうかによる。<b>長期供給曲線</b>(LRS)は、長期均衡を結んだものである。</p>
<p>図では、需要がD<sub>0</sub>からD<sub>1</sub>に上がる。価格は、まず短期供給に沿って ${usd(M.ESR.P)} に跳ね上がり、それから企業が参入する。どこで終わるかは産業による。</p>
<ul>
<li><b>費用一定の産業</b>: 参入は投入価格を変えないので、各企業のATCは動かず、価格は ${usd(M.LRS.P[0])} に戻る。LRSは<b>水平</b>で、産出は ${M.LRS_Q[0].toFixed(0)} 千箱に増える。</li>
<li><b>費用逓増の産業</b>: 新しい企業が希少な投入(農地、摘み手)の価格をつり上げ、すべての企業の費用曲線を上へシフトさせる。新しい長期価格はより高く、${usd(M.LRS.P[1])}。LRSは<b>右上がり</b>で、産出は ${M.LRS_Q[1].toFixed(0)} 千。</li>
<li><b>費用逓減の産業</b>: 産業が大きくなると企業の費用が下がる。たとえば、特殊な投入の供給業者が成長して安くなる場合である。新しい価格はより低く、${usd(M.LRS.P[2])}。LRSは<b>右下がり</b>で、産出は ${M.LRS_Q[2].toFixed(0)} 千。</li>
</ul>
<p>どの場合も、企業は(新しい)ATCの最小点で、経済的利潤ゼロで終わる。長期価格は、産業がその長期費用のどこで動いているかで決まる。この章の大半は費用一定を仮定してきたが、希少な投入を使う多くの産業は費用逓増である。</p>`,
    cam: { target: [ST.lrs + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'lrs', look: {}, scene: 'lrs',
    fig: "水平、上昇、下降",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.clk(s, 'side'));
const firmP = s => M.firmP(M.clk(s, 'firm'));
const out = (P) => { const q = M.qStar(P); return [['price', usd(P)], ['output', `${f(q, 1)} crates`], ['profit', usd(M.profitAt(P, q))]]; };
const firmPlates = (K, P) => ({
  [`${K}cost`]: { text: `費用表から求めた農家の費用曲線。MC(赤)は最小点(${M.SHUT.q} 箱、${usd(M.SHUT.c)})でAVCと、最小点(${M.BE.q} 箱、${usd(M.BE.c)})でATCと交わる。`, facts: () => [["最小AVC", usd(M.SHUT.c)], ["最小ATC", usd(M.BE.c)], ["固定費用", usd(M.C.fc)]] },
  [`${K}price`]: { text: "農家が市場から受け取る価格: その需要、限界収入、平均収入で、1本の水平な線。この線がMCと交わるところで生産する。", facts: s => out(P(s)) },
  [`${K}rect`]: { text: "経済的利潤または損失: P = MC となる産出量での (P − ATC) × Q。ATCの上なら利潤、下なら損失。", facts: s => { const p = P(s), q = M.qStar(p); return [["P − ATC", q ? usd(p - M.atc(q)) : '–'], ["× Q", f(q, 1)], ["= 利潤", usd(M.profitAt(p, q))]]; } },
});
export const PLATES = {
  ...firmPlates('f', s => side(s).P), ...firmPlates('k', firmP), ...firmPlates('g', () => M.BE.c),
  mdem: { text: `イチゴの市場需要: Qd = ${M.MK.A} − P(1日あたり千箱)。好み、所得、その他の決定要因が変わるとシフトする。`, facts: s => [["シフト幅", `${f(side(s).s, 0)} 千箱`]] },
  msup: { text: "短期の市場供給: 最小AVCより上の各農家のMCに、農家の数を掛けたもの。参入で右へ、退出で左へシフトする。", facts: s => { const a = side(s); return [['farms', farms(Math.round(a.n * 1000))], ["各農家の生産量", `${f(a.q, 1)} crates`]]; } },
  meq: { text: "市場均衡: すべての農家が受け取る価格。", facts: s => { const a = side(s); return [['price', usd(a.P)], ['quantity', `${f(a.Q, 0)} 千箱`], ['now', a.phase]]; } },
  edem: { text: "市場需要: 買い手がもう1箱に払ってもよい額で、その限界便益。", facts: () => [["平衡時", usd(M.E0.P)]] },
  esup: { text: `市場供給: ${farms(n0)} 軒の農家の限界費用の合計。`, facts: () => [["平衡時", usd(M.E0.P)]] },
  eeq: { text: "長期均衡: P = MB = MC、配分的に効率的な数量。", facts: () => [['price', usd(M.E0.P)], ['quantity', `${M.E0.Q.toFixed(0)} 千箱`]] },
  elost: { text: "均衡から外れた探り。市場では限界便益と限界費用の差、農家ではATCが最小点よりどれだけ上にあるか。", facts: s => { const u = M.effU(M.clk(s, 'eff')), Q = M.E0.Q + M.EFF.dQ * u, q = M.BE.q + M.EFF.dq * u; return [["市場 Q", f(Q, 0)], ["MB − MC", usd((M.MK.A - Q) - M.pS(Q, M.MK.n0))], ["農家 Q", f(q, 1)], ['ATC', usd(M.atc(q))]]; } },
  tp: { text: "総生産物: 厨房が一定のとき、労働者数ごとのパン屋の産出。", facts: () => W.slice(1).map(r => [`${r.L} worker${r.L > 1 ? 's' : ''}`, `${r.tp} loaves`]) },
  mp: { text: "限界生産物: 労働者をもう1人増やしたときの追加のパン。上がり、逓減し、負になる。", facts: () => W.slice(1).map(r => [`worker ${r.L}`, f(r.mp, 0)]) },
  ap: { text: "平均生産物: 労働者1人あたりのパン。MPはその頂点でこれと交わる。", facts: () => [["最高のAP", `労働者 ${M.APMAX.L} 人で ${g(M.APMAX.ap)}`]] },
  workers: { text: "可変投入: 固定された大きさの厨房に1人ずつ雇われるパン職人。", facts: s => [['workers', f(M.prodL(M.clk(s, 'prod')), 1)], ['wage', `1日 ${usd(M.PF.wage)}`]] },
  totals: { text: `総固定費用、総可変費用、総費用。TCとTVCは同じ形で、${usd(M.C.fc)} だけ離れている。`, facts: () => [['TFC', usd(M.C.fc)], ["8でのTVC", usd(C[8].vc)], ["8でのTC", usd(C[8].tc)]] },
  stack: { text: "現在の産出量での総費用: 固定費用(灰色)の下に可変費用(青)。", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['TVC', usd(M.vc(q))], ['TFC', usd(M.C.fc)], ['TC', usd(M.tc(q))]]; } },
  mc: { text: "限界費用: TC(およびTVC)の傾き。赤い点: 表のMCで、産出量の中間。", facts: () => [["最低のMC", `${M.MCMIN.q} 箱で ${usd(M.MCMIN.c)}`], ["AVCと交わる", `${M.SHUT.q} crates`], ["ATCと交わる", `${M.BE.q} crates`]] },
  avgs: { text: "ATC(墨色)、AVC(青)、AFC(灰色)。ATCとAVCの差がAFC。", facts: s => { const q = Math.max(M.costQ(M.clk(s, 'costs')), 1); return [['Q', f(q, 1)], ['ATC', usd(M.atc(q))], ['AVC', usd(M.avc(q))], ['AFC', usd(M.afc(q))]]; } },
  mins: { text: "MCは、AVCとATCの最低点で交わる。", facts: () => [["最小AVC", `${usd(M.SHUT.c)} at ${M.SHUT.q}`], ["最小ATC", `${usd(M.BE.c)} at ${M.BE.q}`]] },
  probe: { text: "いまの産出量でのすべての1単位あたり費用。", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['MC', usd(M.mc(q))]]; } },
  ghost: { text: "変化前の農家の費用曲線。", facts: () => [["最小AVC", usd(M.SHUT.c)], ["最小ATC", usd(M.BE.c)]] },
  shifted: { text: "変化後の費用曲線。可変投入の価格はMC、AVC、ATCを動かし、固定費用はAFCとATCだけを動かす。", facts: s => { const a = M.shiftAt(M.clk(s, 'shift')); return [['now', M.SHIFTS.cases[a.i].name], ["8箱でのMC", usd(M.mc(8, a.k))], ["8箱でのATC", usd(M.atc(8, a.k, a.df))]]; } },
  lratc: { text: "長期平均総費用: すべての投入を変えられるとき、各産出量での1箱あたりの最も低い費用。", facts: () => [['lowest', usd(M.LR.min)], ['from', `${M.LR.mes} 箱(MES)`], ['to', `${M.LR.flat} crates`]] },
  plants: { text: "ほかの工場の大きさの短期ATC曲線。LRATCは下からそれぞれに接する。", facts: () => [["描かれた工場", M.LR.plants.join(', ')]] },
  farmplant: { text: "この農家の短期ATC(費用表から): その底は最小効率規模でLRATCに接する。", facts: () => [["最小ATC", `${M.BE.q} 箱で ${usd(M.BE.c)}`]] },
  mes: { text: "最小効率規模: 長期平均費用が最も低くなる最小の産出量。", facts: () => [['MES', `1日 ${M.LR.mes} 箱`], ['cost', usd(M.LR.min)]] },
  lrwalk: { text: "LRATCに沿って動く企業規模: 規模の経済、規模に関して収穫一定、そして規模の不経済。", facts: s => { const q = M.lrQ(M.clk(s, 'long')); return [['output', f(q, 1)], ['LRATC', usd(M.lratc(q))], ['', M.scaleOf(q)]]; } },
  revenue: { text: "総収入: 価格 × 数量。", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.tr)]) },
  costbars: { text: "経済的費用: 支払った明示的費用に、暗黙的費用(所有者があきらめた賃金と利子)を加えたもの。", facts: () => [['implicit', usd(M.IMP)], ["明示的 $87 のとき", usd(PR.explicit)]] },
  acct: { text: "会計上の利潤: 収入から明示的費用のみを引いたもの。", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.acct)]) },
  econ: { text: "経済的利潤: 収入から明示的費用と暗黙的費用を引いたもの。ゼロが正常利潤。", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.profit)]) },
  trtc: { text: `総収入(直線、傾き ${usd(M.MAXP)})と総費用。`, facts: () => [["9でのTR", usd(PR.tr)], ["9でのTC", usd(PR.tc)]] },
  gap: { text: "利潤: TRとTCの垂直方向の差で、その傾きMRとMCが等しいところで最大。", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['profit', usd(M.profitAt(M.MAXP, q))]]; } },
  mrmc: { text: "限界収入(価格)と限界費用。右上がりのMCの上で、両者が交わるところで生産する。", facts: () => [['MR', usd(M.MAXP)], ["MC = MR は", `${PR.q} crates`]] },
  mprobe: { text: "もう1箱: MR ≥ MC のあいだはつくる価値がある。", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['MR', usd(M.MAXP)], ['MC', usd(M.mc(q))]]; } },
  kpoints: { text: "損益分岐点(最小ATC)と操業停止点(最小AVC)。", facts: () => [['break-even', `${usd(M.BE.c)}、${M.BE.q} 箱`], ['shutdown', `${usd(M.SHUT.c)}、${M.SHUT.q} 箱`]] },
  ldem: { text: "需要が上がる前後の市場需要。", facts: () => [['shift', `${M.MK.s} 千箱`]] },
  lsup: { text: "もとの農家による短期供給。需要がそれに沿って上がると、まず価格が上がる。", facts: () => [["短期価格", usd(M.ESR.P)]] },
  lrs: { text: "長期供給: 参入の前後の長期均衡を通る。", facts: s => { const a = M.lrsAt(M.clk(s, 'lrs')); return [['now', M.LRS.name[a.i]], ["長期価格", usd(M.LRS.P[a.i])], ['output', `${M.LRS_Q[a.i]} thousand`]]; } },
};
