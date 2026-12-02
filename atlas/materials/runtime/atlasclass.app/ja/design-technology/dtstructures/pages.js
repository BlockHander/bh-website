// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.SHELF, R = M.ROD, Fo = M.FOS, Tr = M.TRUSS, St = M.STOOL, B = M.BEAM;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [FLAT, EDGE, IB] = M.SECTIONS;
const thDeg = Tr.th * 180 / Math.PI;

export const PAGES = [
  {
    kicker: "第5章", title: "構造", sub: "製品が荷重を支える仕組み",
    body: `
      <p class="lede">棚、椅子、自転車のフレーム、ボトルは、どれも構造です。壊れたり、たわみすぎたりせずに、荷重を地面まで伝えます。</p>
      <p>この章は、構造の中を通る荷重を追います。<b>荷重</b>を、静的と動的、死荷重と活荷重に分け、それが部材の中に生み出す五種類の<b>力</b>に名前をつけます。そうした力が何をするかを、<b>応力</b>、<b>ひずみ</b>、<b>ヤング率</b>で測り、<b>安全率</b>を組みこみます。</p>
      <p>次に形を見ます。<b>骨組み</b>、<b>シェル</b>、<b>塊</b>の構造、<b>三角形</b>が骨組みを剛にする理由、単純な<b>トラス</b>の中の力の求め方、同じ重さの板より <b>I 形断面</b>の梁のほうが剛性が高い理由、そして設計者が製品のために構造をどう選ぶかです。</p>`,
    cam: { target: [ST.loads, 3, 0], az: 16, el: 16, dist: 46 }, lit: 'books', look: {}, scene: 'loads',
    fig: "荷重を受ける棚",
  },
  {
    kicker: "A3.2 · IB デザインテクノロジー HL", title: "荷重", sub: "静荷重と動荷重、固定荷重と積載荷重",
    body: `
      <p class="lede"><b>荷重</b>は、構造が支えなければならない力です。荷重は、変化するかどうか、そしてどこから来るかという、二通りに分けられます。</p>
      ${tbl(['load', "それは何か", "この棚にかかるもの"], [
        ["<b>静的</b>", "一定である、または変化がごくゆっくりで、一定として扱える", "板、その上に立てた本"],
        ["<b>動的</b>", "速く変わります。衝撃、振動、突風、動く荷重", "その上に落とされた箱"],
        ["<b>死荷重</b>", "構造自身の重さと、それに固定されたもの。いつもある", `板、${S.m} kg`],
        ["<b>活荷重</b>", "来たり去ったりする荷重。人、中身、雪、車両", `本、${S.books} kg`],
      ])}
      <p>長さ ${S.L} m の棚の質量は ${S.m} kg で、死荷重は ${S.m} × ${M.G} = ${f(S.Wd, 1)} N です。${S.books} kg の本は、活荷重 ${f(S.Wl, 1)} N を加えます。本が中央にあれば、各ブラケットは、合計の半分で押し上げます。</p>
      <div class="eq">${tex(String.raw`R = \frac{W_\text{dead} + W_\text{live}}{2} = \frac{${f(S.Wd, 1)} + ${f(S.Wl, 1)}}{2} = ${f(S.R, 1)}\ \text{N}`)}</div>
      <p>荷重が急にかかると動的になります。質量 ${S.box} kg の箱（${f(S.Wb, 1)} N）を、棚に触れる瞬間に放すと、同じ箱をそっと下ろしたときの<b>二倍</b>だけ、最初は棚が曲がります。まるで ${f(S.peak, 1)} N の重さがあるかのようで、そのあと振動しながら静的な値に落ち着きます。高いところから落とせば、さらに強くぶつかります。だから設計者は、活荷重に動的係数をかけます。</p>`,
    cam: { target: [ST.loads, 3.2, 0], az: 0, el: 10, dist: 40 }, lit: 'dropbox', look: {}, scene: 'loads',
    fig: "棚にかかる固定荷重、積載荷重、動荷重",
  },
  {
    kicker: "A3.2 · IB デザインテクノロジー HL", title: "部材にはたらく力", sub: "引張り、圧縮、せん断、ねじり、曲げ",
    body: `
      <p class="lede">構造の内部では、荷重が各<b>部材</b>の中に内力を生み出します。五つの種類があります。</p>
      ${tbl(['force', "働き", 'examples'], M.FORCES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>部材は、受け持つ力で呼ばれることが多いです。<b>引張り材</b>（タイ）は引張りを受け、<b>圧縮材</b>（ストラット）は圧縮を受けます。引っ張られる部材は座屈しないので、引張り材は細くてよく、ケーブルでもよいです。圧縮材は、細長い部材だと、材料自体が押しつぶされるずっと前に横に曲がって<b>座屈</b>するので、太くずんぐりしているか、補強されていなければなりません。</p>
      <p><b>曲げ</b>は、最初の二つを組み合わせたものです。図の梁では、上の面が縮んで圧縮を受け、下の面が伸びて引張りを受けます。その中間の<b>中立軸</b>に沿っては、どちらもありません。そのため、中立軸から遠い材料が仕事の大部分をします。この章の後半で、I 形断面がそれを利用します。</p>`,
    cam: { target: [ST.forces, 2.8, 0], az: 6, el: 10, dist: 52 }, lit: 'bending', look: {}, scene: 'forces',
    fig: "5つの力",
  },
  {
    kicker: "A3.2 · IB デザインテクノロジー HL", title: "応力、ひずみ、剛性", sub: "σ = F/A, ε = ΔL/L, E = σ/ε",
    body: `
      <p class="lede">同じ材料でできた、太い棒と細い棒は、同じ荷重を、ずいぶん違うかたちで支えます。<b>応力</b>は、大きさの違いをなくします。断面の 1 平方ミリメートルあたりにかかる力です。</p>
      <p>直径 ${R.d} mm、長さ ${R.L / 1000} m のアルミニウムの吊り棒が、${R.F} N を支えます。</p>
      <div class="eq">${tex(String.raw`A = \frac{\pi d^2}{4} = \frac{\pi (${R.d})^2}{4} = ${f(R.A, 1)}\ \text{mm}^2, \qquad \sigma = \frac{F}{A} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p><b>ひずみ</b>は、伸びを長さに対する割合で表したもので、ε = Δ<i>L</i>/<i>L</i> です。材料が弾性の範囲にあるうちは、応力とひずみは比例し、その比が<b>ヤング率</b> <i>E</i>、つまり材料の剛性です。アルミニウムでは <i>E</i> ≈ ${R.E} GPa = ${R.E * 1000} MPa:</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\sigma}{E} = \frac{${f(R.sigma, 1)}}{${R.E * 1000}} = ${f(R.eps * 1000, 3)}\times10^{-3}, \qquad \Delta L = \varepsilon L = ${f(R.eps * 1000, 3)}\times10^{-3}\times${R.L} = ${f(R.dL, 2)}\ \text{mm}`)}</div>
      <p>グラフでは、棒は傾き <i>E</i> の直線をのぼります。<b>降伏強さ</b>、およそ ${R.sy} MPa は、その直線の終わりです。それを超えて荷重をかけると、荷重を外しても、棒は伸びたままになります。</p>`,
    cam: { target: [ST.stress - 1.4, 4.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rod', look: {}, scene: 'stress',
    fig: "つり棒とその応力–ひずみ線",
  },
  {
    kicker: "A3.2 · IB デザインテクノロジー HL", title: "安全率", sub: "破壊よりずっと低い値で設計する",
    body: `
      <p class="lede">実際の荷重は予想より大きく、材料には欠陥があり、計算は単純化しています。だから、構造は、使用荷重の数倍でだけ壊れるように設計します。その比が<b>安全率</b>です。</p>
      <div class="eq">${tex(String.raw`\text{FoS} = \frac{\text{failure stress}}{\text{working stress}} = \frac{\text{failure load}}{\text{working load}}`)}</div>
      <p>直径 ${R.d} mm の吊り棒では、安全率 = ${R.sy} ÷ ${f(R.sigma, 1)} = <b>${f(Fo.now, 2)}</b> です。要求書が安全率 ${Fo.need} を求めるなら、使用応力は最大でも ${R.sy} ÷ ${Fo.need} = ${f(R.sy / Fo.need, 1)} MPa で、したがって棒には</p>
      <div class="eq">${tex(String.raw`A \ge \frac{F \times \text{FoS}}{\sigma_y} = \frac{${R.F}\times${Fo.need}}{${R.sy}} = ${f(Fo.Areq, 1)}\ \text{mm}^2 \;\Rightarrow\; d \ge ${f(Fo.dreq, 2)}\ \text{mm}`)}</div>
      <p>が必要です。次に大きい標準寸法は ${Fo.d2} mm で、応力は ${f(Fo.s2, 1)} MPa、安全率は ${f(Fo.fos2, 2)} です。</p>
      ${tbl(['use', "代表的な安全率"], M.FOS_TYPICAL)}
      <p>安全率を高くすると、材料、質量、お金がかかります。低くするには、より確かなデータ、テスト、品質管理が必要になります。航空機は、荷重と材料がよく知られ、厳しく検査されるので、低い安全率を使えます。</p>`,
    cam: { target: [ST.fos - 1, 3.6, 0], az: 0, el: 6, dist: 40 }, lit: 'margin', look: {}, scene: 'fos',
    fig: "降伏強さに対する使用応力",
  },
  {
    kicker: "B3.2 · IB デザインテクノロジー HL", title: "骨組み、殻、塊", sub: "荷重を支える3つの方法",
    body: `
      <p class="lede">自然のものも人がつくったものも、構造は、荷重を三通りのうちのどれかで支え、多くの製品はそれらを組み合わせています。</p>
      ${tbl(['structure', "荷重の支え方", 'examples'], M.KINDS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <ul>
        <li><b>骨組み</b>は材料が少なくて済みます。荷重は、細長い部材に沿って接合部へ伝わります。軽く、市販の管、棒、形材からつくりやすいが、すべての接合部を設計しなければなりません。</li>
        <li><b>シェル</b>は薄く湾曲しています。曲面が荷重を殻全体に広げるので、薄い板が剛くなります。成形やプレスでつくる製品（ボトル、ヘルメット、車体）に向くが、鋭い点荷重に弱く、座屈したりへこんだりしえます。</li>
        <li><b>塊</b>の構造は、転倒や滑りに抵抗するのに、自分の重さに頼ります。単純で長持ちするが、重く、材料を多く使います。</li>
      </ul>
      <p>自動車は、シェルの車体と、ロッカーパネルや柱でできた骨組みを組み合わせています。モニタースタンドは、骨組みの腕の下にある、塊のベースです。</p>`,
    cam: { target: [ST.kinds, 2.4, 0], az: 10, el: 16, dist: 56 }, lit: 'frame', look: {}, scene: 'kinds',
    fig: "骨組み、殻、塊",
  },
  {
    kicker: "A3.2 · IB デザインテクノロジー HL", title: "三角形分割", sub: "骨組みが三角形でできている理由",
    body: `
      <p class="lede">ピンでつないだ部材の長方形は、構造ではなく<b>機構</b>です。横から押すと、角度は変わるが、各部材の長さは変わらないので、傾いて平行四辺形になります（<b>変形</b>する）。</p>
      <p><b>三角形</b>には、それができません。長さの決まった三辺が、三つの角をすべて決めるので、ピンでつないだ部材の三角形は剛です。<b>対角</b>の筋かいを 1 本入れると、正方形が二つの三角形になり、横からの荷重は、接合部を曲げるのではなく、対角線に沿って押す力や引く力として受けとめられます。</p>
      <p>図では、両方の枠が同じ横荷重を受けます。四角い枠は最大で ${M.RACK}° まで傾き、筋かいのある枠は動きません。</p>
      <p>三角形に分ける工夫は、いたるところにあります。自転車のフレームのダイヤモンド形（二つの三角形）、棚や足場の筋かい、門の筋かい、屋根のトラス、クレーンの格子。剛接合（溶接や接着）でも変形を止められるが、そうすると曲げに抵抗しなければならず、筋かいより多くの材料が要ります。</p>`,
    cam: { target: [ST.triang + 0.6, 2.8, 0], az: 0, el: 8, dist: 40 }, lit: 'diagonal', look: {}, scene: 'triang',
    fig: "変形する四角い枠と、変形しない筋かいのある枠",
  },
  {
    kicker: "A3.2 · IB デザインテクノロジー HL", title: "単純なトラス", sub: "部材にはたらく力を求める",
    body: `
      <p class="lede"><b>トラス</b>は、三角形に組んだ骨組みで、部材は引張りか圧縮だけを受けます。単純なトラスの力は、各接合部での力のつり合いから求まります。</p>
      <p>長さ ${f(Tr.raft, 1)} m の二本の垂木が、長さ ${Tr.L} m の引張り材の ${Tr.h} m 上で出会います。したがって、各垂木は、tan θ = ${Tr.h} ÷ ${Tr.L / 2} の θ（θ = ${f(thDeg, 1)}°、sin θ = ${f(Math.sin(Tr.th), 2)}、cos θ = ${f(Math.cos(Tr.th), 2)}）で上がります。荷重 <i>P</i> = ${Tr.P} kN が頂点から下がります。</p>
      <p>対称性から、各支えは <i>P</i>/2 = ${f(Tr.R, 1)} kN で押し上げます。支えの接合部では、垂木の垂直成分が、その反力とつり合わなければなりません。</p>
      <div class="eq">${tex(String.raw`F_\text{rafter}\sin\theta = \frac{P}{2} \;\Rightarrow\; F_\text{rafter} = \frac{${f(Tr.R, 1)}}{${f(Math.sin(Tr.th), 2)}} = ${f(Tr.Fr, 1)}\ \text{kN (compression)}`)}</div>
      <p>そして、その水平成分は、引張り材とつり合います。</p>
      <div class="eq">${tex(String.raw`F_\text{tie} = F_\text{rafter}\cos\theta = ${f(Tr.Fr, 1)}\times${f(Math.cos(Tr.th), 2)} = ${f(Tr.Ft, 1)}\ \text{kN (tension)}`)}</div>
      <p>垂木は接合部を押し（矢印は接合部へ向かう）、引張り材は引きます（矢印は離れる）。各部材の力は、荷重の分担より大きく、ここでは ${f(Tr.Fr / Tr.R, 2)} 倍です。屋根が平らなほど、sin θ は小さく、力は大きくなります。引張り材は鋼の棒でよいです。圧縮を受ける垂木は、座屈に耐えなければならないので、より深くつくります。</p>`,
    cam: { target: [ST.truss, 3, 0], az: 0, el: 6, dist: 34 }, lit: 'rafters', look: {}, scene: 'truss',
    fig: "荷重を受ける2本の垂木のトラス",
  },
  {
    kicker: "B3.2 · IB デザインテクノロジー HL", title: "梁とI形断面", sub: "同じ材料を、剛くなる形にする",
    body: `
      <p class="lede">梁は、曲がることで、すき間をまたいで荷重を支えます。どれだけ曲がるかは、材料（<i>E</i>）、スパン、そして<b>断面の形</b>で決まり、断面の形は<b>断面二次モーメント</b> <i>I</i> で測ります。</p>
      <p><i>I</i> は、材料の各部分の、中立軸からの距離の二乗とともに大きくなります。曲げ応力が最も大きい、上下の面に近い材料は、いちばん効きます。中央に近い材料は、ほとんど役に立ちません。幅 <i>b</i>、深さ <i>h</i> の長方形では <i>I</i> = <i>bh</i>³/12 なので、深さを倍にすると、梁の剛性は八倍になります。</p>
      <p>図は、どれも断面積が同じ ${FLAT.area} mm²（つまり質量も同じ）の三本のアルミニウムの梁を、スパン ${B.L} mm で、${B.F} N の荷重で曲げます。</p>
      ${tbl(['section', "<i>I</i> (mm⁴)", "平板より剛い", "たわみ (mm)"], M.SECTIONS.map(s => [s.n, s.I.toLocaleString('en-US'), `${r0(s.ratio)}×`, f(s.d, 2)]))}
      <p>δ = <i>FL</i>³/(48<i>EI</i>) を使います。板を縦にすると、剛性は ${r0(EDGE.ratio)} 倍になります。I 形断面は、面積の大部分を、軸から遠い二つの<b>フランジ</b>に置き、細い<b>ウェブ</b>でつなぎ、材料を増やさずに、さらに ${r0(IB.ratio)} 倍剛くなります。箱形断面や管も同じように働き、ねじれにも抵抗します。骨組みに管が使われるのは、そのためです。</p>`,
    cam: { target: [ST.beams - 1, 3.3, 0], az: 20, el: 14, dist: 42 }, lit: 'ibeam', look: {}, scene: 'beams',
    fig: "断面積が同じ3本の梁",
  },
  {
    kicker: "B3.2 · IB デザインテクノロジー HL", title: "構造を選ぶ", sub: "キャンプ用の腰かけ",
    body: `
      <p class="lede">構造を選ぶとは、荷重の伝え方を、製品に求められることに合わせることです。荷重（とその変わり方）、質量、大きさ、費用、使える材料と工程、利用者の扱い方です。</p>
      <p>キャンプ用のスツールは、大人を支え、持ち運べるほど軽く、小さくたためなければなりません。<b>骨組み</b>が向いています。座面によって三角形に組まれた、三本のアルミニウムの管の脚と、引張りだけを受ける<b>布</b>の座面です。三本脚は、でこぼこの地面でも、必ずしっかり立ちます。</p>
      <p>質量 ${St.m} kg の利用者が勢いよく座り、一瞬だけ荷重が倍になる場合（動的係数 ${St.dyn}）について、脚を確かめます。各脚は、垂直から ${St.ang}° 傾いています。</p>
      <div class="eq">${tex(String.raw`F_\text{leg} = \frac{${St.dyn}\times${St.m}\times${M.G}}{${St.legs}\cos ${St.ang}^\circ} = ${r0(St.leg)}\ \text{N}, \qquad \sigma = \frac{${r0(St.leg)}}{${f(St.A, 1)}\ \text{mm}^2} = ${f(St.sigma, 1)}\ \text{MPa}`)}</div>
      <p>外径 ${St.D} mm、肉厚 ${St.t} mm の管です。アルミニウムの ${R.sy} MPa に対して、圧縮破壊についての安全率はおよそ ${r0(St.fos)} です。本当の限界は、細長い脚の座屈と、接合部の強さであり、プロトタイプでそれをテストします。</p>
      <ul>
        <li><b>骨組み</b>: 軽く、平らにたため、市販の管から安くつくれます。接合部の設計が必要。</li>
        <li><b>シェル</b>: 成形したプラスチックのスツール。積み重ねられ、部品は 1 つだが、持ち運ぶにはかさばります。</li>
        <li><b>塊</b>: 丸太の座面。安定していて単純だが、持ち運ぶには重すぎます。</li>
      </ul>`,
    cam: { target: [ST.choose, 3.6, 0], az: 24, el: 16, dist: 30 }, lit: 'legs', look: {}, scene: 'choose',
    fig: "座る人を支える三脚の腰かけ",
  },
];

const load = s => { const a = M.shelfAt(M.U(s, 'loads')); return S.Wd + S.Wl * a.books + S.Wb * a.ring; };
export const PLATES = {
  shelf: { text: `棚板。長さ ${S.L} m、${S.m} kg。その重さは死荷重で、長さに沿って広がります。`, facts: s => [["固定荷重", `${f(S.Wd, 1)} N`], ["現在の合計", `${r0(load(s))} N`]] },
  brackets: { text: "二つのブラケットが、棚を壁と床へ伝えます。", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  deadload: { text: "死荷重。構造自身の重さ。変わりません。", facts: () => [['board', `${f(S.Wd, 1)} N`]] },
  books: { text: "活荷重。本。載せたり下ろしたりします。", facts: () => [['books', `${f(S.Wl, 1)} N`]] },
  dropbox: { text: "落とされた箱は動的荷重。棚は静的なたわみの二倍まで行き過ぎ、それから振動しながら落ち着きます。", facts: s => [['box', `${f(S.Wb, 1)} N`], ['peak', `${f(S.peak, 1)} N`], ['now', `${r0(S.Wb * M.shelfAt(M.U(s, 'loads')).ring)} N`]] },
  reactions: { text: "各ブラケットは、全荷重の半分ずつで押し上げます。", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  ...Object.fromEntries(M.FORCES.map(([n, d, e]) => [n, { text: `${cap(n)} ${d}.`, facts: () => [['examples', e]] }])),
  rod: { text: `アルミニウムの吊り棒。直径 ${R.d} mm。伸びを 200 倍に拡大して描いてあります。`, facts: s => { const F = R.F * M.sweep(M.U(s, 'stress'), 0, 1), sg = F / R.A; return [['F', `${r0(F)} N`], ['σ', `${f(sg, 1)} MPa`], ['ΔL', `${f(sg / (R.E * 1000) * R.L, 2)} mm`]]; } },
  beamtop: { text: "ロッドをつり下げる梁。", facts: () => [] },
  weight: { text: "ロッドにかかる荷重。", facts: () => [['maximum', `${R.F} N`]] },
  ssline: { text: "応力とひずみ。降伏強さまでは、傾き E の直線。", facts: () => [['E', `${R.E} GPa`], ['yield', `${R.sy} MPa`]] },
  working: { text: "同じ荷重を受ける各棒の使用応力 F/A。", facts: () => [[`${R.d} mm`, `${f(R.sigma, 1)} MPa`], [`${Fo.d2} mm`, `${f(Fo.s2, 1)} MPa`]] },
  margin: { text: "使用応力と降伏の間の余裕。安全率 = 降伏 ÷ 使用。", facts: () => [[`${R.d} mm`, `FoS ${f(Fo.now, 2)}`], [`${Fo.d2} mm`, `FoS ${f(Fo.fos2, 2)}`]] },
  yieldline: { text: "6061-T6 アルミニウムの降伏強さ（典型値）。", facts: () => [['σ_y', `${R.sy} MPa`]] },
  need: { text: `安全率 ${Fo.need} を保つ、最大の使用応力。`, facts: () => [['limit', `${f(R.sy / Fo.need, 1)} MPa`], ["最小のロッド", `${f(Fo.dreq, 2)} mm`]] },
  sections: { text: "二本の棒を端から見たところ。面積は直径の二乗で増えます。", facts: () => [[`${R.d} mm`, `${f(R.A, 1)} mm²`], [`${Fo.d2} mm`, `${f(Fo.A2, 1)} mm²`]] },
  ...Object.fromEntries(M.KINDS.map(([n, d, e]) => [n, { text: `${n}構造：${d}。`, facts: () => [['examples', e]] }])),
  kload: { text: "各構造に順に荷重を押しつけます。", facts: s => [['on', M.KINDS[M.cycle(s, 'kinds', 3).k][0]]] },
  square: { text: "部材が四つとピン接合が四つ。どの部材の長さも変えずに、形が変わりえます。", facts: s => [['lean', `${r0(M.RACK * M.sweep(M.U(s, 'triang'), 0, 1))}°`]] },
  braced: { text: "同じ正方形を二つの三角形に分けたもの。形が保たれます。", facts: () => [['lean', '0°']] },
  diagonal: { text: "対角の筋かいです。1 本の部材で枠が剛になります。こちらに押されると圧縮材、反対に押されると引張り材。", facts: () => [] },
  push: { text: "両方の骨組みに同じ横荷重。", facts: () => [] },
  rafters: { text: "垂木は、圧縮で荷重を支えまで伝えます。", facts: s => [['force', `${f(Tr.Fr * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN 圧縮`], ["全荷重時", `${f(Tr.Fr, 1)} kN`]] },
  tie: { text: "引張り材は、垂木の足元を引張りでつなぎ止めます。", facts: s => [['force', `${f(Tr.Ft * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN 引張り`], ["全荷重時", `${f(Tr.Ft, 1)} kN`]] },
  supports: { text: "一端はピン、他端はローラーで、トラスが自由に伸び縮みできます。", facts: s => [['each', `${f(Tr.R * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  apexload: { text: "頂点にかかる荷重。", facts: s => [['P', `${f(Tr.P * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  ...Object.fromEntries(M.SECTIONS.map(x => [x.k, { text: `${cap(x.n)}: 断面積 ${x.area} mm²。`, facts: () => [['I', `${x.I.toLocaleString('en-US')} mm⁴`], ['deflection', `${f(x.d, 2)} mm`]] }])),
  bsupports: { text: "各梁の両端の下の支え。", facts: () => [['span', `${B.L} mm`]] },
  bload: { text: "各梁の中央にかかる同じ荷重。", facts: () => [['F', `${B.F} N`]] },
  legs: { text: `アルミニウムの管の脚が三本。${St.D} mm × ${St.t} mm、圧縮を受けます。`, facts: s => [["現在の脚1本あたり", `${r0(St.W * M.sitAt(M.U(s, 'choose')) / St.legs / Math.cos(St.ang * Math.PI / 180))} N`], ['design', `${r0(St.leg)} N`]] },
  seat: { text: "脚の間の、引張りを受ける布の座面。", facts: () => [] },
  sitter: { text: `質量 ${St.m} kg の座る人。勢いよく座ると、一瞬、荷重が倍になります。`, facts: s => [["現在の荷重", `${r0(St.W * M.sitAt(M.U(s, 'choose')))} N`]] },
};
