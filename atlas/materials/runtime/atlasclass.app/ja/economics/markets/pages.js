// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 1.33
const usd = v => `$${v.toFixed(2)}`, $ = v => `$${g(v)}`;
const pc = v => `${g(Math.abs(v) * 100).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E0 = M.E0, MK = M.MK, G = M.GRP;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cam2 = (key, az = -3, el = 3) => ({ target: [ST[key], 0.2, 0], az, el, dist: 37 });

const sumP = [2, 4, 6, 8];
const sumTable = tbl(['price', ...sumP.map(usd)], [[G[0].name, ...sumP.map(p => M.qg(0, p))], [G[1].name, ...sumP.map(p => M.qg(1, p))], ['market', ...sumP.map(p => M.qd(p))]]);
const supP = [2, 3, 4, 5, 6];
const supTable = tbl(['price', ...supP.map(usd)], [["供給量", ...supP.map(p => M.qs(p))]]);
const trP = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const trTable = tbl(["<i>P</i>", ...trP.map(p => `$${p}`)], [["<i>Q</i><sub>d</sub>", ...trP.map(p => M.qd(p))], ['TR', ...trP.map(p => M.TR(p))]]);
const [[a1, a2], [m1, m2], [b1, b2]] = M.PED.cases;
const UP = M.UP, CE = M.CEIL, FL = M.FLOOR, TX = M.TX, SB = M.SB, QT = M.QT, FR = M.FREE, TF = M.TARIFF, EX = M.EXPORT;
const tariffP = M.TRD.pw + M.TRD.tariff;
const dwlMake = (tariffP - M.TRD.pw) * (M.qs(tariffP) - M.qs(M.TRD.pw)) / 2, dwlBuy = (tariffP - M.TRD.pw) * (M.qd(M.TRD.pw) - M.qd(tariffP)) / 2;
const incTable = tbl(['good', `所得が ${M.INC.dI}% 増えたときの需要量`, "所得弾力性", ''], M.INC.goods.map(([n, q], i) => [n, `${q > 0 ? '+' : '−'}${Math.abs(q)}%`, g(M.INC_E[i]).toString().replace('-', '−'), M.INC_E[i] < 0 ? 'inferior' : M.INC_E[i] > 1 ? "正常財、ぜいたく品" : "正常財、必需品"]));
const crossTable = tbl(['good', `${M.CROSS.of} が ${M.CROSS.dP}% 上がったときの需要量`, "交差価格弾力性", ''], M.CROSS.goods.map(([n, q], i) => [n, q ? `${q > 0 ? '+' : '−'}${Math.abs(q)}%` : '0%', g(M.CROSS_E[i]).toString().replace('-', '−'), M.CROSS_E[i] > 0 ? 'substitute' : M.CROSS_E[i] < 0 ? 'complement' : 'unrelated']));
const surpTable = (rows) => tbl(['', "消費者余剰", "生産者余剰", 'government', "死荷重"], rows.map(r => r.map((c, i) => i ? (typeof c === 'number' ? `$${g(c)}` : c) : c)));

export const PAGES = [
  {
    kicker: "第2章", title: "需要と供給", sub: "価格、弾力性、余剰",
    body: `
      <p class="lede">市場価格は誰が決めるのでもないのに、誰がその財を手に入れ、誰がつくるかに答えを出す。</p>
<p>図は、大学町のピザ1切れの仮想の市場である。価格は1切れあたりのドル、数量は週あたり千切れ。買い手の需要は右下がり、売り手の供給は右上がりで、${usd(E0.P)}、${E0.Q} 千切れで交わる。</p>
<p>最初の1切れから ${E0.Q} 千切れ目まで、順にたどろう。どの1切れも、支払われた ${usd(E0.P)} より高く評価する買い手がいて(赤: <b>消費者余剰</b>)、受け取った ${usd(E0.P)} より低い費用でつくれる売り手がいた(青: <b>生産者余剰</b>)。この2つの面積が、市場がそこにいる人々にとってもつ価値である。</p>
<p>この章はその図をつくり、それを使う。買い手と売り手が価格にどれだけ反応するか(<b>弾力性</b>)、何が均衡を動かすか、そして税、価格統制、補助金、割当、関税が2つの面積に何をするかである。答えの多くは、ひとつの形、<b>死荷重</b>の三角形に行き着く。</p>
<p>これはAP ミクロ経済学の単元2で、選択問題の20〜25%を占め、記述問題の多くが描かれるグラフでもある。</p>`,
    cam: cam1('surplus', -14, 8), lit: 'cs', look: {}, scene: 'surplus',
    fig: "市場の価値",
  },
  {
    kicker: '2.1', title: "要求", sub: "需要の法則と市場需要",
    body: `
      <p class="lede"><b>需要</b>とは、他の条件が等しいとき、各価格で買い手が買おうとし、買える数量である。<b>需要の法則</b>: その財自身の価格が変わると、需要量は反対方向に変わる。</p>
<p>買い手は、価格などの<b>インセンティブ</b>に、所得、時間、法律や規制といった<b>制約</b>のもとで反応する。そして市場には<b>財産権</b>が必要である。売り手に売る権利のない1切れや、買い手に持ち続ける権利のない1切れに、誰も支払わない。</p>
<p>需要曲線が右下がりになる理由は次のとおり。</p>
<ul>
<li><b>代替効果</b>: 1切れが高くなると、ハンバーガーやサンドイッチが相対的に安くなるので、買い手は乗り換える。</li>
<li><b>所得効果</b>: 1切れが高くなると、同じ所得で買える量が減る。</li>
<li><b>限界効用逓減</b>: 1切れ増えるごとに、満足は前の1切れより小さく増えるので、買い手は量が増えるほど払う額が小さくなる。そのため需要曲線は<b>限界便益</b>曲線でもある。</li>
</ul>
<p>価格の変化は、買い手を曲線<b>に沿って</b>動かす。需要量の変化であって、シフトではない。</p>
<p><b>市場需要</b>は、すべての買い手の需要の合計で、各価格で数量を横に足し合わせる。図は、各価格で2つのグループ(赤と青)を足し合わせる。</p>
${sumTable}`,
    cam: cam1('demand'), lit: 'sum', look: {}, scene: 'demand',
    fig: "横に足し合わせた市場需要",
  },
  {
    kicker: '2.1', title: "需要のシフト", sub: "需要の決定要因",
    body: `
      <p class="lede">その財自身の価格以外の何かが変わると、需要曲線全体がシフトする。<b>需要の増加</b>(右)か<b>減少</b>(左)である。</p>
<p><b>需要の決定要因</b>は次のとおり。</p>
<ul>
<li><b>好み</b>と選好。</li>
<li><b>所得</b>: 所得が増えると、<b>正常財</b>への需要は増え、<b>下級財</b>(プライベートブランド、バスの利用)への需要は減る。</li>
<li><b>関連財の価格</b>: <b>代替財</b>が高くなれば需要は増え、<b>補完財</b>が高くなれば需要は減る。</li>
<li>将来の価格や所得に対する<b>予想</b>。</li>
<li><b>買い手の数</b>。</li>
</ul>
<p>図では、価格は ${usd(E0.P)} のまま、曲線がどちらかへ ${M.DSH.by} 千切れ分動く。${usd(E0.P)} での需要量は ${E0.Q} から ${M.qd(E0.P, M.DSH.by)} または ${M.qd(E0.P, -M.DSH.by)} になる。図はそのたびに原因を示す。</p>
<p>「需要」は曲線全体で、「需要量」はその上の1点である。どの答えでも区別しておこう。決定要因は需要を変え、価格は需要量を変える。</p>`,
    cam: cam1('dshift'), lit: 'd1', look: {}, scene: 'dshift',
    fig: "曲線そのものが動く",
  },
  {
    kicker: '2.2', title: "供給", sub: "供給の法則と、それをシフトさせる要因",
    body: `
      <p class="lede"><b>供給</b>とは、各価格で売り手が売ろうとし、売れる数量である。<b>供給の法則</b>: 自身の価格が変わると、供給量は同じ方向に変わる。供給曲線に沿った動きである。</p>
${supTable}
<p>価格が高いほど、1切れ増えるごとの費用が大きくなっても、より多く生産する価値が出る。<b>市場供給</b>は各価格におけるすべての売り手の供給の合計で、需要と同様に横に足し合わせ、右上がりになる。</p>
<p>売り手はインセンティブと技術に反応する。<b>供給の決定要因</b>が曲線をシフトさせる。</p>
<ul>
<li><b>投入要素の価格</b>: チーズの値上がりや賃金の上昇は供給を左へシフトさせる。</li>
<li><b>技術</b>と生産性: より速いオーブンは右へシフトさせる。</li>
<li><b>売り手の数</b>。</li>
<li>1単位ごとの<b>税と補助金</b>、そして規制(2.8)。</li>
<li>同じ資源で売り手がつくれる<b>ほかの財の価格</b>。</li>
<li>将来の価格に対する<b>予想</b>。</li>
</ul>
<p>図では、まず価格が動き(S に沿って)、それから曲線が ${usd(E0.P)} で、どちらへも ${M.SUP.shift} 千切れ分ずつシフトする。供給の増加は右へのシフトで、グラフでは下へのシフトにも見える。各数量がより低い価格で供給されるからである。</p>`,
    cam: cam1('supply'), lit: 's1', look: {}, scene: 'supply',
    fig: "曲線に沿って、そしてシフト",
  },
  {
    kicker: '2.3', title: "需要の価格弾力性", sub: "中点法",
    body: `
      <p class="lede"><b>需要の価格弾力性</b>は、需要量が価格にどれだけ強く反応するかを測る。需要量の変化率を価格の変化率で割ったものである。</p>
<p>価格がどちらに動いても同じ答えを得るために、APは<b>中点法</b>を使う。各変化は、2つの値の平均に対する割合として取られる。</p>
<div class="eq"><i>E</i><sub>d</sub> = %Δ<i>Q</i><sub>d</sub> ÷ %Δ<i>P</i></div>
<p>$${b1} から $${b2} になると、需要量は ${M.qd(b1)} から ${M.qd(b2)} に減る。−${M.qd(b1) - M.qd(b2)} ÷ ${(M.qd(b1) + M.qd(b2)) / 2} = −${pc(M.pct(M.qd(b1), M.qd(b2)))}、これに対して価格上昇は 1 ÷ ${(b1 + b2) / 2} = ${pc(M.pct(b1, b2))} である。|<i>E</i><sub>d</sub>| = ${g(M.PED_E[2])}。$${a1} から $${a2} への同じ$1の上昇では ${g(M.PED_E[0])} になる。</p>
<p>需要の弾力性は負だが、大きさで読む。1より大きい: <b>弾力的</b>。1より小さい: <b>非弾力的</b>。ちょうど1: <b>単位弾力的</b>で、価格と数量が比例して変わる。0は<b>完全に非弾力的</b>(垂直な曲線)、無限大は<b>完全に弾力的</b>(水平)。</p>
<p><b>傾きは弾力性ではない。</b>この直線は全体にわたって ${MK.b} 千切れごとに$1下がるが、上半分は弾力的で下半分は非弾力的である。直線の高いところでは、$1の変化は価格に対して小さな割合で、${MK.b} 千の変化は小さな数量に対して大きな割合になる。中点の ${usd(M.PUNIT)} では、単位弾力的である。</p>
<p>需要は、<b>近い代替財</b>が多いほど、その財が予算に占める割合が大きいほど、必需品ではなくぜいたく品であるほど、調整の期間が長いほど、弾力的になる。</p>`,
    cam: cam1('ped'), lit: 'step', look: {}, scene: 'ped',
    fig: "上は弾力的、下は非弾力的",
  },
  {
    kicker: '2.3', title: "総収入テスト", sub: "価格の変化が支出に何をするか",
    body: `
      <p class="lede"><b>総収入</b>は価格 × 数量で、売り手の収入であり、買い手の支出(<b>総支出</b>)でもある。価格が変わったときにそれがどちらへ動くかは、需要の弾力性による。</p>
${trTable}
<ul>
<li><b>非弾力的</b>な需要: 価格と総収入は<b>同じ</b>方向に動く。$${a1} から $${a2} になると、数量は価格の上昇より小さな割合で減り、TRは $${M.TRT[0][0]} から $${M.TRT[0][1]} 千になる。</li>
<li><b>弾力的</b>な需要: <b>反対</b>の方向に動く。$${b1} から $${b2} になると、TRは $${M.TRT[2][0]} から $${M.TRT[2][1]} 千になる。</li>
<li><b>単位弾力的</b>: 価格が少し変わってもTRは変わらず、最大のまま。${usd(M.PUNIT)} のとき $${M.TRMAX} 千。</li>
</ul>
<p>図の赤い長方形がTRで、高さが価格、幅が数量である。価格を上げると高さが増え、幅が減る。どちらが勝つかは弾力性による。右では、売れる切れ数が弾力的な範囲で増えるあいだTRは上がり、需要が単位弾力的なところで頂点に達し、非弾力的な範囲では下がる。</p>
<p>したがって、非弾力的な需要に直面する売り手は価格を上げて、弾力的な需要に直面する売り手は価格を下げて、より多く稼ぐ。豊作が農家をかえって苦しくしうるのもそのためである。食料への需要は非弾力的だからである。</p>`,
    cam: cam2('tr'), lit: 'trrect', look: {}, scene: 'tr',
    fig: "価格 × 数量",
  },
  {
    kicker: '2.4', title: "供給の価格弾力性", sub: "売り手がどこまで反応するか",
    body: `
      <p class="lede"><b>供給の価格弾力性</b>は、供給量の変化率を価格の変化率で割ったものである。供給は右上がりなので正になる。</p>
<p>基準は同じく1で、それより上なら供給は<b>弾力的</b>、下なら<b>非弾力的</b>、ちょうどなら<b>単位弾力的</b>。ピザ市場では、${usd(M.PES_STEP[0])} から ${usd(M.PES_STEP[1])} への上昇で供給量が ${M.qs(M.PES_STEP[0])} から ${M.qs(M.PES_STEP[1])} に上がる。中点法では ${pc(M.pct(M.qs(M.PES_STEP[0]), M.qs(M.PES_STEP[1])))} ÷ ${pc(M.pct(...M.PES_STEP))} = ${g(M.PES_MID)} で、弾力的である。</p>
<p>図は、(${E0.Q}, ${usd(E0.P)}) を通る供給の直線を回す。垂直なら、数量はまったく変わらない。<b>完全に非弾力的</b>(今夜のスタジアムの座席)。水平なら、売り手はその価格でどんな量でも供給し、それより低ければ何も供給しない。<b>完全に弾力的</b>。その中間では、直線の供給は原点を通れば単位弾力的、価格軸と交われば弾力的、数量軸と交われば非弾力的である。</p>
<p>売り手が投入要素や産出量を切り替えやすいほど、供給は弾力的になる。</p>
<ul>
<li>必要な<b>投入要素</b>が手に入り、価格を押し上げずにほかの用途から回せるとき。</li>
<li><b>期間が長い</b>とき。1週間なら、ピザ店はシフトを増やせる。1年なら、オーブンや新しいピザ店まで増やせる。</li>
<li>余った生産能力があるとき、あるいは財を貯蔵できるとき。</li>
</ul>`,
    cam: cam1('pes'), lit: 'pivot', look: {}, scene: 'pes',
    fig: "垂直から水平へ",
  },
  {
    kicker: '2.5', title: "そのほかの弾力性", sub: "所得と交差価格",
    body: `
      <p class="lede">弾力性は、その財自身の価格に限らず、需要または供給のどの決定要因についても測れる。重要なのは次の2つである。</p>
<p><b>需要の所得弾力性</b> = 需要量の変化率 ÷ 所得の変化率。その符号で正常財と下級財が分かれる。正なら<b>正常財</b>、負なら<b>下級財</b>。1より大きければ、需要は所得より速く伸びる。ぜいたく品である。仮想の調査で、所得が ${M.INC.dI}% 増えたあとの結果。</p>
${incTable}
<p><b>需要の交差価格弾力性</b> = ある財の需要量の変化率 ÷ 別の財の価格の変化率。正: <b>代替財</b>(高くなったほうの財から、買い手がこちらに移る)。負: <b>補完財</b>(一緒に使うので、一方が高くなると両方の需要が減る)。ゼロ: <b>無関係</b>。${M.CROSS.of} が ${M.CROSS.dP}% 上がったとき、</p>
${crossTable}
<p>これらについても、価格弾力性と同じく、<i>数量</i>の変化率を<i>原因</i>の変化率で割る。ここでは符号だけを残す。それが答えである。</p>`,
    cam: { target: [ST.other, 0.1, 0], az: -2, el: 2, dist: 32 }, lit: 'income', look: {}, scene: 'other',
    fig: "符号が財を分ける",
  },
  {
    kicker: '2.6', title: "消費者余剰と生産者余剰", sub: "均衡と、取引の価値",
    body: `
      <p class="lede"><b>均衡</b>価格では、需要量と供給量が等しい。買い手が買いたい量と売り手が売りたい量がちょうど一致し、市場は清算される。</p>
<p>ここでは <i>P</i>* = ${usd(E0.P)}、<i>Q</i>* = ${E0.Q} 千である。${MK.a} − ${MK.b}(${E0.P}) = ${E0.Q} = ${MK.c < 0 ? '−' : ''}${Math.abs(MK.c)} + ${MK.d}(${E0.P})。価格は情報を運ぶ。価格の上昇は、売り手にはもっとつくるように、買い手には節約するように伝え、資源を最も評価される場所に向かわせる。</p>
<p><b>消費者余剰</b>は、買い手が払ってもよかった額から実際に払った額を引いたもので、需要の下で価格の上にある面積である。図は1切れずつたどる。赤い線のそれぞれが買い手1人の余剰で、${usd(E0.P)} の上にある需要の高さ(払ってもよい最大の額)である。</p>
<div class="eq">CS = ½ × ${E0.Q} × (${g(M.CHOKE)} − ${E0.P}) = $${M.CS0} 千</div>
<p><b>生産者余剰</b>は、売り手が受け取る額から受け入れてもよい最低額を引いたもので、供給の上で価格の下にある面積である。</p>
<div class="eq">PS = ½ × ${E0.Q} × (${E0.P} − ${g(M.FLOOR0)}) = $${M.PS0} 千</div>
<p>数量は週あたり千切れなので、面積は週あたり千ドルである。各三角形の高さは価格軸から読む。価格から、曲線がその軸と交わるところまでである。</p>`,
    cam: cam1('surplus'), lit: 'ps', look: {}, scene: 'surplus',
    fig: "余剰を1切れずつ",
  },
  {
    kicker: '2.6', title: "均衡は効率的", sub: "総余剰と死荷重",
    body: `
      <p class="lede"><b>総余剰</b>、すなわち消費者余剰と生産者余剰の合計は、競争均衡で最大になる。市場の失敗がなければ、完全競争市場は<b>効率的</b>である。</p>
<p>需要を各1切れの<b>限界便益</b>、供給をその<b>限界費用</b>として読もう。<i>Q</i>* までのどの1切れも、買い手にとってはつくる費用以上の価値があり、曲線のあいだの差を総余剰に加える。<i>Q</i>* を超えると、1切れごとの費用が価値を上回る。</p>
<ul>
<li><i>Q</i>* = ${E0.Q} では、総余剰は $${M.TS0} 千で、可能な最大。</li>
<li>${M.EFF_LO} では少なすぎる: $${g(M.tsAt(M.EFF_LO))} 千。つくる価値があった ${M.EFF_LO} から ${E0.Q} までの切れがつくられない。</li>
<li>${M.EFF_HI} では多すぎる: やはり $${g(M.tsAt(M.EFF_HI))} 千。余分な切れは価値を壊す。</li>
</ul>
<p>どちらの側でも失われる余剰、ここでは $${g(M.TS0 - M.tsAt(M.EFF_LO))} 千が<b>死荷重</b>で、曲線のあいだの赤い三角形である。誰のものにもならない。この章の残りは、この三角形ひとつで政策の費用を測る。</p>
<p>ここでの効率性は<b>配分的効率性</b>、つまり限界便益が限界費用に等しくなる数量を意味する。買い手と売り手のあいだの分け方が公平かどうかについては、何も言っていない。</p>`,
    cam: cam1('eff'), lit: 'dwl', look: {}, scene: 'eff',
    fig: "少なすぎる、または多すぎる",
  },
  {
    kicker: '2.7', title: "不均衡と均衡の変化", sub: "不足、超過、弾力性",
    body: `
      <p class="lede">均衡を外れると、市場は<b>不均衡</b>にあり、市場の力が価格を元に押し戻す。決定要因の変化は、均衡そのものを動かす。</p>
<ul>
<li><b>不足</b>: 均衡より低い価格では、需要量が供給量を上回る。買い手が価格をつり上げる。</li>
<li><b>超過</b>: 均衡より高い価格では、供給量が需要量を上回る。売り手が価格を下げる。</li>
</ul>
<p>図では、2つの市場で、需要がどの価格でも ${M.CHG.by} 千切れ分増える。古い ${usd(E0.P)} では、どちらも ${M.CHG.by} の不足となり、それがなくなるまで価格は上がる。どこまで上がるかは供給による。</p>
<ul>
<li><b>弾力的</b>な供給(左): 売り手は容易に産出量を増やす。価格は ${usd(M.CHG_EQ[0].P)} までしか上がらず、数量は ${g(M.CHG_EQ[0].Q)} に増える。</li>
<li><b>非弾力的</b>な供給(右): 価格は ${usd(M.CHG_EQ[1].P)} に上がり、数量は ${g(M.CHG_EQ[1].Q)} までしか増えない。</li>
</ul>
<p>シフトは消費者余剰と生産者余剰も変える。ピザそのものの需要が ${M.CHG.by} 増えれば、均衡は ${usd(UP.P)}、${UP.Q} 千に動く。消費者余剰は(新しい需要曲線の下で測って)$${M.CS0} 千から $${g(M.CS_UP)} 千に、生産者余剰は $${M.PS0} 千から $${g(M.PS_UP)} 千になる。</p>
<p>どのグラフでも、曲線をシフトさせ、古い価格と数量と新しい価格と数量に印をつけ、変化を軸から読む。変化の大きさは、需要と供給の弾力性による。</p>`,
    cam: cam2('change'), lit: 'shortage', look: {}, scene: 'change',
    fig: "同じシフト、2つの供給",
  },
  {
    kicker: '2.8', title: "価格上限と価格下限", sub: "法定価格と、その費用",
    body: `
      <p class="lede"><b>価格上限</b>は法定の最高価格、<b>価格下限</b>は法定の最低価格である。どちらも<b>拘束力がある</b>ときだけ意味を持つ。均衡価格を下回る上限、上回る下限である。</p>
<p>上限 ${usd(M.CTL.ceil)}(家賃統制がその一例): 需要量 ${CE.Qd}、供給量 ${CE.Qs} で、${CE.Qd - CE.Qs} の<b>不足</b>。売り手に売らせることはできないので、売れるのは ${CE.Q} 千切れだけである。</p>
<p>下限 ${usd(M.CTL.floor)}(最低賃金がその一例で、労働市場でのもの): 供給量 ${FL.Qs}、需要量 ${FL.Qd} で、${FL.Qs - FL.Qd} の<b>超過</b>。買われるのは ${FL.Q} 千だけである。</p>
${surpTable([["統制なし", M.CS0, M.PS0, '–', 0], [`ceiling ${usd(M.CTL.ceil)}`, CE.cs, CE.ps, '–', CE.dwl], [`floor ${usd(M.CTL.floor)}`, FL.cs, FL.ps, '–', FL.dwl]])}
<p>上限は、1切れを手に入れられる買い手を助けるが(消費者余剰は $${M.CS0} 千から $${g(CE.cs)} 千に増える)、売り手の犠牲による。${CE.Q} から ${E0.Q} 千のあいだの切れは失われ、死荷重は $${g(CE.dwl)} 千である。下限は余剰を逆の方向に動かし、$${g(FL.dwl)} 千を失う。(表は、切れが最も高く評価する買い手に行くと仮定している。行列や運があれば、上限の費用はもっと大きくなる。)</p>
<p>すでに効率的な数量が生産されている市場に課された価格統制、数量統制、税、補助金は、配分的効率性を<b>下げる</b>ことしかできない。死荷重はその損失で、買い手と売り手がともに負担する。</p>`,
    cam: cam1('control'), lit: 'ctlgap', look: {}, scene: 'control',
    fig: "上限、そして下限",
  },
  {
    kicker: '2.8', title: "税", sub: "従量税と、その死荷重",
    body: `
      <p class="lede"><b>従量</b>(個別消費)<b>税</b>は、買い手が払う価格と売り手の手取りのあいだにくさびを打ち込む。税はインセンティブを変える。ここでは供給をシフトさせる。</p>
<p>売り手に1切れあたり ${usd(M.TAX.t)} の税を課す。どの数量を供給するにも、いまは ${usd(M.TAX.t)} 多く必要なので、供給は税の分だけ<b>上へ</b>シフトする。新しい均衡は、シフトした曲線が需要と交わるところである。</p>
<ul>
<li>数量は ${E0.Q} から ${g(TX.Q)} 千に減る。</li>
<li>買い手は需要から読んだ <i>P</i><sub>b</sub> = ${usd(TX.Pb)} を払う。</li>
<li>売り手の手取りは、もとの供給から読んで <i>P</i><sub>s</sub> = ${usd(TX.Pb)} − ${usd(M.TAX.t)} = ${usd(TX.Ps)} である。</li>
</ul>
<p><b>税収</b> = 税 × 数量 = ${usd(M.TAX.t)} × ${g(TX.Q)} 千 = $${g(TX.gov)} 千で、2つの価格のあいだの長方形である。赤い三角形が死荷重で、½ × ${M.TAX.t} × (${E0.Q} − ${g(TX.Q)}) = $${g(TX.dwl)} 千である。</p>
${surpTable([["課税なし", M.CS0, M.PS0, '–', 0], [`tax ${usd(M.TAX.t)}`, TX.cs, TX.ps, `+$${g(TX.gov)}`, TX.dwl]])}
<p>確かめよう。${g(TX.cs)} + ${g(TX.ps)} + ${g(TX.gov)} + ${g(TX.dwl)} = ${g(TX.cs + TX.ps + TX.gov + TX.dwl)} で、もとの総余剰である。買い手と売り手は、政府が徴収する以上のものを失う。</p>
<p>代わりに買い手に課税すると、需要が ${usd(M.TAX.t)} だけ下にシフトし、同じ数量、同じ2つの価格、同じ面積になる。誰が小切手を切るかは、誰が負担するかを決めない。</p>`,
    cam: cam1('tax'), lit: 'taxs', look: {}, scene: 'tax',
    fig: "くさび",
  },
  {
    kicker: '2.8', title: "税の帰着", sub: "弾力性の低い側がより多く払う",
    body: `
      <p class="lede">税の<b>帰着</b>、つまり誰が負担するかは、需要と供給の弾力性による。価格への反応が小さい側、つまり弾力性の低い側が、税をより多く負担する。</p>
<p>ピザ市場では、${usd(M.TAX.t)} の税のうち、買い手は ${usd(TX.Pb - E0.P)} 多く払い(${usd(E0.P)} → ${usd(TX.Pb)})、売り手の手取りは ${usd(E0.P - TX.Ps)} 減る(${usd(E0.P)} → ${usd(TX.Ps)})。ここでは供給のほうがなだらかで弾力的な曲線なので、買い手がより大きな割合を負担する。</p>
<p>図は、同じ点から始まる2つの市場に、同じ ${usd(M.INCID.t)} の税を課す。</p>
<ul>
<li><b>非弾力的な需要</b>(左): 買い手には代替財が少なく、買い続ける。買い手が ${usd(M.INC_EQ[0].Pb - E0.P)}、売り手が ${usd(E0.P - M.INC_EQ[0].Ps)} を負担する。</li>
<li><b>弾力的な需要</b>(右): 買い手は容易に離れ、それができない売り手が ${usd(E0.P - M.INC_EQ[1].Ps)} を吸収し、買い手は ${usd(M.INC_EQ[1].Pb - E0.P)} を払う。</li>
</ul>
<p>両極端では、完全に非弾力的な需要は税の全額を買い手に、完全に非弾力的な供給は全額を売り手に負わせる。どちらでも数量は減らず、<b>死荷重はない</b>。政府がガソリンやたばこのような財に課税するのはそのためで、非弾力的な需要なら、取引を減らさずに税収が得られる。</p>
<p>補助金も同じように分かれる。弾力性の低い側が、より多くの利益を得る。</p>`,
    cam: { target: [ST.incid - 0.7, 0.2, 0], az: -3, el: 3, dist: 37 }, lit: 'shares', look: {}, scene: 'incid',
    fig: "同じ税、2通りの分かれ方",
  },
  {
    kicker: '2.8', title: "補助金と割当", sub: "多すぎと少なすぎ",
    body: `
      <p class="lede"><b>従量補助金</b>は売り手に1単位ごとに支払い、供給を補助金の分だけ下(右)へシフトさせる。<b>割当</b>は、売ってよい数量に上限を設ける。</p>
<p>1切れあたり ${usd(M.SUBQ.s)} の補助金: 数量は ${g(SB.Q)} 千に増え、買い手は ${usd(SB.Pb)} を払い、売り手は ${usd(SB.Ps)} を受け取る。政府には ${usd(M.SUBQ.s)} × ${g(SB.Q)} = $${g(-SB.gov)} 千かかり、税収が利益だったのと同じく、政策の費用である。</p>
<p>消費者余剰は $${g(SB.cs)}、生産者余剰は $${g(SB.ps)} 千に増える。合わせて $${g(SB.cs + SB.ps - M.TS0)} 千の増加だが、支出した $${g(-SB.gov)} 千より少ない。その差の $${g(SB.dwl)} 千が死荷重である。${E0.Q} を超える切れは、買い手の評価より高い費用がかかる。</p>
<p>${M.SUBQ.quota} 千切れの割当: 買い手は価格を ${usd(QT.Pb)} につり上げ、その価格では ${QT.Q} しか欲しがらない。売り手はその数量なら ${usd(QT.Ps)} で供給する。その差に数量を掛けた $${g(QT.rent)} 千は、売る権利を持つ人のものとなり、<b>割当レント</b>と呼ばれる。死荷重は $${g(QT.dwl)} 千で、${usd(M.TAX.t)} の税と同じである。同じ切れを減らすからである。</p>
${surpTable([['subsidy', SB.cs, SB.ps, `−$${g(-SB.gov)}`, SB.dwl], ['quota', QT.cs, QT.ps, '–', QT.dwl]])}
<p>APが問うのは、割当が数量、価格、余剰に何をするかであり、そのグラフを描くことは求められない。</p>`,
    cam: cam1('subq'), lit: 'sub', look: {}, scene: 'subq',
    fig: "補助金、そして割当",
  },
  {
    kicker: '2.9', title: "国際貿易", sub: "世界価格、輸入、輸出",
    body: `
      <p class="lede">貿易に開かれると、小国は<b>世界価格</b>を所与として受け取る。その価格で好きなだけ買うことも売ることもできる。国内の需要量と供給量のあいだの差は、貿易で埋められる。</p>
<p>貿易をしない場合、ピザ市場は ${usd(E0.P)} に落ち着く。ここで世界価格が、それを下回る ${usd(M.TRD.pw)} だとしよう。国内価格は ${usd(M.TRD.pw)} に下がる。買い手は ${FR.Qd} 千を欲しがり、国内の売り手は ${FR.Qs} しかつくらず、<b>輸入</b>は ${FR.imp} 千になる。</p>
<p>世界価格が ${usd(E0.P)} を上回る ${usd(M.TRD.hi)} なら、価格はそこまで上がる。国内の売り手は ${EX.Qs} をつくり、買い手は ${EX.Qd} を取り、国は ${-EX.imp} を<b>輸出</b>する。</p>
${surpTable([['closed', M.CS0, M.PS0, '–', '–'], [`${usd(M.TRD.pw)} での輸入`, FR.cs, FR.ps, '–', '–'], [`${usd(M.TRD.hi)} での輸出`, EX.cs, EX.ps, '–', '–']])}
<p>輸入では、買い手の得が国内の売り手の損を上回る。総余剰は $${M.TS0} 千から $${g(FR.ts)} 千に増える。輸出では、売り手の得が買い手の損を上回る。$${g(EX.ts)} 千である。どちらでも国全体は得をするが、市場の片側は損をする。貿易政策が争われるのはそのためである。</p>`,
    cam: cam1('trade'), lit: 'imports', look: {}, scene: 'trade',
    fig: "輸入、関税、輸出",
  },
  {
    kicker: '2.9', title: "関税と割当", sub: "国内の売り手を守り、その代償を払う",
    body: `
      <p class="lede"><b>関税</b>は輸入品への税で、輸入<b>割当</b>は輸入量の制限である。どちらも国内価格を上げ、国内の売り手を助けるが、買い手に助ける以上の費用を負わせる。</p>
<p>世界価格 ${usd(M.TRD.pw)} に対する ${usd(M.TRD.tariff)} の関税は、国内価格を ${usd(tariffP)} に上げる。国内生産は ${FR.Qs} から ${TF.Qs} に増え、消費は ${FR.Qd} から ${TF.Qd} に減り、輸入は ${FR.imp} から ${TF.imp} に減る。</p>
${surpTable([["自由貿易", FR.cs, FR.ps, '–', '–'], [`tariff ${usd(M.TRD.tariff)}`, TF.cs, TF.ps, `+$${g(TF.gov)}`, M.TARIFF_DWL]])}
<ul>
<li>消費者余剰は $${g(FR.cs - TF.cs)} 千減る。</li>
<li>生産者余剰は $${g(TF.ps - FR.ps)} 千増える。</li>
<li>政府は ${usd(M.TRD.tariff)} × 輸入 ${TF.imp} = $${g(TF.gov)} 千を徴収する。</li>
<li>2つの赤い三角形は失われる。世界価格より費用のかかる切れを国内でつくることによる $${g(dwlMake)} 千と、買い手がもう買わなくなった切れによる $${g(dwlBuy)} 千である。死荷重は $${g(M.TARIFF_DWL)} 千。</li>
</ul>
<p>${TF.imp} 千の輸入割当なら、価格は同じ ${usd(tariffP)} に上がり、数量、消費者余剰、総余剰の変化も同じになる。違いは、$${g(TF.gov)} 千の長方形が政府ではなく、輸入免許を持つ人のものになることである。</p>`,
    cam: cam1('trade', 4, 5), lit: 'tariff', look: {}, scene: 'trade',
    fig: "関税の費用",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const demP = s => M.demP(M.clk(s, 'demand'));
const sup = s => M.supAt(M.clk(s, 'supply'));
const ped = s => M.pedAt(M.clk(s, 'ped'));
const trp = s => M.trP(M.clk(s, 'tr'));
const sq = s => M.surpQ(M.clk(s, 'surplus'));
const eq = s => M.effQ(M.clk(s, 'eff'));
const ctl = s => M.control(M.ctlAt(M.clk(s, 'control')).P);
const tw = s => M.wedge(M.TAX.t * M.taxG(M.clk(s, 'tax')));
const trd = s => { const t = M.trdAt(M.clk(s, 'trade')); return M.open(t.P, t.pw); };
const chgFacts = i => s => { const e = M.chgAt(M.clk(s, 'change'), i); return [["P* での供給の弾力性", g(M.CHG_PES[i])], ["現在の価格", usd(e.P)], ["最終", `${usd(M.CHG_EQ[i].P)}、${g(M.CHG_EQ[i].Q)} 千`]]; };
export const PLATES = {
  groups: { text: `2つの買い手グループ。それぞれ固有の需要がある。${G[0].name}(Qd = ${G[0].a} − ${G[0].b}P)と ${G[1].name}(Qd = ${G[1].a} − ${G[1].b}P)。`, facts: s => G.map((x, i) => [x.name, `${M.qg(i, demP(s)).toFixed(0)} thousand`]) },
  mdemand: { text: `市場需要: 各価格で、グループの数量の合計。Qd = ${MK.a} − ${MK.b}P。`, facts: s => [['price', usd(demP(s))], ["需要量", `${M.qd(demP(s)).toFixed(0)} thousand`]] },
  sum: { text: "水平方向の合計: 価格を固定して、数量を横に足し合わせる。赤は学生の数量、青は会社員の数量。", facts: s => [['price', usd(demP(s))], ['sum', `${M.qg(0, demP(s)).toFixed(0)} + ${M.qg(1, demP(s)).toFixed(0)} = ${M.qd(demP(s)).toFixed(0)}`]] },
  d0: { text: "ピザ1切れのもとの需要。", facts: () => [[`at ${usd(E0.P)}`, `${E0.Q} thousand`]] },
  d1: { text: "決定要因(好み、所得、関連財の価格、予想、買い手の数)が変化したあとの需要。", facts: s => { const e = M.dshAt(M.clk(s, 'dshift')); return [['cause', M.DSH.cases[e.k][1]], ["シフト幅", `${e.sh.toFixed(0)} thousand`]]; } },
  atp: { text: `${usd(E0.P)} での需要量: 価格は変わっておらず、需要が変わった。`, facts: s => [[`at ${usd(E0.P)}`, `${M.qd(E0.P, M.dshAt(M.clk(s, 'dshift')).sh).toFixed(0)} thousand`]] },
  s0: { text: `もとの供給: Qs = ${MK.d}P − ${-MK.c}。`, facts: () => supP.map(p => [usd(p), `${M.qs(p)} thousand`]) },
  s1: { text: "決定要因(投入要素の価格、技術、売り手の数、税と補助金、他の財の価格、予想)が変化したあとの供給。", facts: s => [["シフト幅", `${sup(s).shift.toFixed(0)} thousand`]] },
  spt: { text: "価格と供給量：供給曲線上の1点。", facts: s => [['price', usd(sup(s).P)], ["供給量", `${M.qs(sup(s).P, sup(s).shift).toFixed(0)} thousand`]] },
  elastic: { text: `直線の需要の上半分: ${usd(M.PUNIT)} より上では需要は弾力的。`, facts: () => [[`$${b1} → $${b2}`, `|E| = ${g(M.PED_E[2])}`]] },
  inelastic: { text: `下半分: ${usd(M.PUNIT)} より下では、傾きは同じでも需要は非弾力的。`, facts: () => [[`$${a1} → $${a2}`, `|E| = ${g(M.PED_E[0])}`]] },
  unit: { text: "直線の需要の中点。需要は単位弾力的で、総収入は最大。", facts: () => [['price', usd(M.PUNIT)], ['quantity', `${M.qd(M.PUNIT)} thousand`], ["総収入", `$${M.TRMAX} 千`]] },
  step: { text: "$1の価格上昇を中点法で測ったもの: 数量の変化を平均数量で割り、価格の変化を平均価格で割ったもので割る。", facts: s => { const e = ped(s); return [['price', `$${e.P1} → $${e.P2}`], ['quantity', `${M.qd(e.P1)} → ${M.qd(e.P2)}`], ['|E|', `${g(M.PED_E[e.k])}: ${M.ELAS(M.PED_E[e.k])}`]]; } },
  trd: { text: `ピザ1切れの需要: Qd = ${MK.a} − ${MK.b}P。`, facts: s => [['price', usd(trp(s))], ['quantity', `${M.qd(trp(s)).toFixed(0)} thousand`]] },
  trrect: { text: "総収入: 価格の下の、売れた数量までの長方形。価格 × 数量。", facts: s => [["P × Q", `${usd(trp(s))} × ${M.qd(trp(s)).toFixed(0)}`], ['TR', `$${M.TR(trp(s)).toFixed(0)} 千`]] },
  trcurve: { text: "各数量での総収入: 弾力的な範囲では上がり、需要が単位弾力的なところで頂点に達し、非弾力的な範囲では下がる。", facts: s => [["現在のTR", `$${M.TR(trp(s)).toFixed(0)} 千`], ['maximum', `${usd(M.PUNIT)} で $${M.TRMAX} 千`]] },
  unitray: { text: "原点を通る直線: それに沿って、供給量は価格に比例して変わる。どこでも単位弾力的。", facts: () => [['elasticity', '1']] },
  pivot: { text: "1点を通って回る供給の直線。傾きが急なほどその点で弾力性が低く、垂直なら完全に非弾力的、水平なら完全に弾力的。", facts: s => { const e = M.pesAt(M.clk(s, 'pes')).e; return [["その点での Es", e === Infinity ? '∞' : g(e)]]; } },
  pespt: { text: "各供給の直線の弾力性を測る点。", facts: () => [['Q', `${E0.Q} thousand`], ['P', usd(E0.P)], ["ここでのピザ市場自身の供給", g(M.PES_MKT)]] },
  income: { text: `所得が ${M.INC.dI}% 上がった後の、仮想の調査による所得弾力性。正: 正常財。負: 下級財。1より大きい: ぜいたく品。`, facts: () => M.INC.goods.map(([n], i) => [n, g(M.INC_E[i])]) },
  cross: { text: `${M.CROSS.of} の価格が ${M.CROSS.dP}% 上がった後の交差価格弾力性。正: 代替財。負: 補完財。ゼロ: 無関係。`, facts: () => M.CROSS.goods.map(([n], i) => [n, g(M.CROSS_E[i])]) },
  mkt: { text: `ピザ1切れの需要(Qd = ${MK.a} − ${MK.b}P)と供給(Qs = ${MK.d}P − ${-MK.c})。`, facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  cs: { text: "消費者余剰: 各1切れについて、買い手が払ってもよい最大の額(需要の高さ)から価格を引いたもの。赤い線は1切れ分。", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["買い手にとっての価値", usd(M.pd(sq(s)))], ["ここまでのCS", `$${M.csAt(sq(s), E0.P).toFixed(0)} 千`], ["合計", `$${M.CS0} 千`]] },
  ps: { text: "生産者余剰: 各1切れについて、価格から売り手が受け入れてもよい最低額(供給の高さ)を引いたもの。青い線は1切れ分。", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["売り手にとっての費用", usd(M.ps(sq(s)))], ["ここまでのPS", `$${M.psAt(sq(s), E0.P).toFixed(0)} 千`], ["合計", `$${M.PS0} 千`]] },
  eqpt: { text: "均衡: 需要量が供給量に等しく、市場は清算される。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  effmkt: { text: "需要は限界便益、供給は限界費用として読む。", facts: () => [["MB = MC は", `${E0.Q} thousand`]] },
  ts: { text: "総余剰: 消費者余剰と生産者余剰の合計で、取引されたすべての切れにわたる曲線のあいだの差。", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["総余剰", `$${M.tsAt(eq(s)).toFixed(0)} 千`], ["可能な最大", `$${M.TS0} 千`]] },
  dwl: { text: "死荷重: Q* より少ない(左)または多い(右)切れを取引することで、誰も得られない余剰。", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["死荷重", `$${(M.TS0 - M.tsAt(eq(s))).toFixed(0)} 千`]] },
  qline: { text: "均衡から離され、また戻される取引数量。", facts: s => [['Q', `${eq(s).toFixed(0)} thousand`]] },
  shortage: { text: `需要が ${M.CHG.by} 千増えたあと、その前の価格での不足は解消する。買い手が価格をつり上げる。`, facts: s => [0, 1].map(i => { const e = M.chgAt(M.clk(s, 'change'), i); return [i ? "非弾力的な供給" : "弾力的な供給", `${usd(e.P)} で不足 ${Math.max(0, e.Qd - e.Qs).toFixed(0)}`]; }) },
  chg0: { text: "弾力的な供給の市場: 売り手が容易に産出量を増やすので、需要が増えると数量は大きく、価格は少し上がる。", facts: chgFacts(0) },
  chg1: { text: "非弾力的な供給の市場: 産出量を増やしにくいので、需要が増えると価格は大きく、数量は少し上がる。", facts: chgFacts(1) },
  ctlmkt: { text: "ピザ1切れの需要と供給。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  ctlsurp: { text: "法定価格でなお取引される切れの、消費者余剰(青)と生産者余剰(灰色)。", facts: s => [['CS', `$${g(ctl(s).cs)} 千`], ['PS', `$${g(ctl(s).ps)} 千`]] },
  ctldwl: { text: "死荷重: 買い手が費用以上に評価するのに、法定価格のせいで取引されなくなる切れ。", facts: s => [['DWL', `$${g(ctl(s).dwl)} 千`]] },
  ctl: { text: "法定価格: P* を下回る上限(拘束力あり)、そしてそれを上回る下限(拘束力あり)。", facts: s => [['price', usd(ctl(s).P)], ["需要量", g(ctl(s).Qd)], ["供給量", g(ctl(s).Qs)]] },
  ctlgap: { text: "法定価格が開けたままにする差: 上限では不足、下限では超過。価格はそれを埋めるために動けない。", facts: s => { const c = ctl(s), d = c.Qd - c.Qs; return [[d > 0 ? 'shortage' : d < 0 ? 'surplus' : 'gap', `${g(Math.abs(d))} thousand`]]; } },
  taxmkt: { text: "課税前の需要と供給。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  taxs: { text: `供給に税を加えたもの: 各数量を供給するために売り手が必要とする価格に、${usd(M.TAX.t)} を加えたもの。`, facts: s => { const w = tw(s); return [["現在の税", usd(w.t)], ["買い手が払う", usd(w.Pb)], ["売り手の手取り", usd(w.Ps)], ['quantity', `${g(w.Q)} thousand`]]; } },
  taxsurp: { text: "課税後に買い手(青)と売り手(灰色)の手元に残るもの。", facts: s => [['CS', `$${g(tw(s).cs)} 千`], ['PS', `$${g(tw(s).ps)} 千`]] },
  taxrev: { text: "税収: 税に、なお売れる数量を掛けたもの。買い手が払う価格と売り手の手取りのあいだ。", facts: s => [['revenue', `$${g(tw(s).gov)} 千`]] },
  taxdwl: { text: "死荷重: 税が止める取引。買い手にとっての価値が売り手の費用を上回る。", facts: s => [['DWL', `$${g(tw(s).dwl)} 千`]] },
  shares: { text: "税は、買い手が払う額の上昇(赤)と売り手の手取りの低下(青)に分かれる。弾力性の低い側がより多く負担する。", facts: () => M.INCID.cases.map((c, i) => [c.name, `買い手 ${usd(M.INC_EQ[i].Pb - E0.P)}、売り手 ${usd(E0.P - M.INC_EQ[i].Ps)}`]) },
  inc0: { text: "急な需要: 価格が上がっても買い手はほとんど減らさない。", facts: () => [["買い手が払う", usd(M.INC_EQ[0].Pb)], ["売り手の手取り", usd(M.INC_EQ[0].Ps)]] },
  inc1: { text: "なだらかな需要: 買い手は大きく減らすので、払う価格はほとんど上がらない。", facts: () => [["買い手が払う", usd(M.INC_EQ[1].Pb)], ["売り手の手取り", usd(M.INC_EQ[1].Ps)]] },
  sqmkt: { text: "ピザ1切れの需要と供給。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  sub: { text: `1切れあたり ${usd(M.SUBQ.s)} の補助金: 供給はその分だけ下に動く。濃い長方形は政府が払う額。`, facts: () => [['quantity', `${g(SB.Q)} thousand`], ["買い手が払う", usd(SB.Pb)], ["売り手の受取額", usd(SB.Ps)], ['cost', `$${g(-SB.gov)} 千`]] },
  quota: { text: `${M.SUBQ.quota} 千切れの割当。濃い長方形は割当レントで、売ってよい人のもの。`, facts: () => [["買い手が払う", usd(QT.Pb)], ["売り手が受け入れる額", usd(QT.Ps)], ["割当レント", `$${g(QT.rent)} 千`]] },
  sqdwl: { text: "死荷重: 補助金では、買い手の評価より費用がかかる切れ。割当では、つくる価値があるのにつくられない切れ。", facts: () => [['subsidy', `$${g(SB.dwl)} 千`], ['quota', `$${g(QT.dwl)} 千`]] },
  trdmkt: { text: "貿易前の国内の需要と供給。", facts: () => [["閉鎖時の P*", usd(E0.P)], ["閉鎖時の Q*", `${E0.Q} thousand`]] },
  world: { text: "世界価格: 小国はこれを所与として受け取る。関税があれば、国内価格は世界価格に関税を加えたもの。", facts: s => { const t = M.trdAt(M.clk(s, 'trade')); return [["世界価格", usd(t.pw)], ["国内価格", usd(t.P)]]; } },
  tsurp: { text: "現在の価格での、国内の消費者余剰(青)と生産者余剰(灰色)。", facts: s => [['CS', `$${g(trd(s).cs)} 千`], ['PS', `$${g(trd(s).ps)} 千`]] },
  imports: { text: "世界価格での、国内の需要量と供給量の差: 閉鎖時の価格より下では輸入、上では輸出。", facts: s => { const o = trd(s); return [["需要量", g(o.Qd)], ["供給量", g(o.Qs)], [o.imp >= 0 ? 'imports' : 'exports', g(Math.abs(o.imp))]]; } },
  tariff: { text: "関税の収入の長方形と、死荷重の2つの三角形。", facts: () => [['revenue', `$${g(TF.gov)} 千`], ["DWL、生産", `$${g(dwlMake)} 千`], ["DWL、消費", `$${g(dwlBuy)} 千`]] },
};
