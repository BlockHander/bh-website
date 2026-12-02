// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, L = M.LEVER, Bl = M.BELL, S = M.SPUR, C = M.COMP, W = M.WORM, Rk = M.RACK, Bt = M.BELT, Bk = M.BIKE, Tk = M.TACKLE, Gb = M.GEARBOX, Cr = M.CAR;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第6章", title: "機構", sub: "運動と力を変える",
    body: `
      <p class="lede">機構は、入力の動きと力を受けとり、製品が必要とする出力に変えます。速くしたり遅くしたり、強くしたり弱くしたり、回転にしたり直線にしたり、こちらへ向けたりあちらへ向けたりします。</p>
      <p>この章は、四種類の<b>運動</b>から始め、次に最も単純な機構である<b>てこ</b>と、すべての機構に共通する考え方、つまり<b>機械的利益</b>、<b>速度比</b>、<b>効率</b>を扱います。</p>
      <p>続いて、<b>リンク機構</b>、<b>歯車</b>（平歯車、中間歯車、複合歯車、ウォーム、ラックとピニオン、かさ歯車）、<b>ベルトとチェーン</b>、<b>カム</b>を、それぞれ計算例とともに扱い、最後に製品のための機構を選びます。</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 10, el: 14, dist: 54 }, lit: 'rotary', look: {}, scene: 'motion',
    fig: "四種類の動き",
  },
  {
    kicker: "A3.3 · IB デザインテクノロジー HL", title: "運動の種類", sub: "直線、回転、往復、揺動",
    body: `
      ${tbl(['motion', "それは何か", 'examples'], M.MOTIONS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>ほとんどの機械は、ある種類の運動を入力として受けとり、別の運動を出力します。電気モーターは<b>回転</b>運動を出します。機構は、それをジグソーの刃の<b>往復</b>運動（クランクとスライダー）、車の窓の<b>直線</b>運動（ラックとピニオン）、ワイパーの<b>揺動</b>運動（クランクとロッカー）に変えることができます。</p>
      <p>どの機構も、力と距離を交換します。出力の力を入力より大きくできるが、それは、動く距離を短くすることによってだけです。だから、入力した仕事、つまり力 × 距離は、取り出した仕事より小さくはなりません。</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 0, el: 8, dist: 50 }, lit: 'reciprocating', look: {}, scene: 'motion',
    fig: "直線、回転、往復、揺動",
  },
  {
    kicker: "A3.3 · IB デザインテクノロジー HL", title: "てこ", sub: "機械的利益と速度比",
    body: `
      <p class="lede"><b>てこ</b>は、<b>支点</b>というピボットのまわりに回る、硬い棒です。ある点に加えた<b>力</b>（力点の力）が、別の点で<b>荷重</b>を動かします。</p>
      ${tbl(['class', 'arrangement', 'examples'], M.CLASSES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>支点のまわりのモーメントを考えると、力 × その距離 = 荷重 × その距離です。支点から力点側が ${L.a} m、荷重側が ${L.b} m のバールが、${L.load} N の荷重を持ち上げるのに必要な力は</p>
      <div class="eq">${tex(String.raw`E = \frac{${L.load}\times${L.b}}{${L.a}} = ${f(L.effort, 0)}\ \text{N}, \qquad \text{MA} = \frac{\text{load}}{\text{effort}} = \frac{${L.load}}{${f(L.effort, 0)}} = ${f(L.MA, 0)}`)}</div>
      <p>です。<b>機械的利益</b>（MA）は、荷重 ÷ 力です。<b>速度比</b>（VR）は、力が動く距離 ÷ 荷重が動く距離で、ここでは力の側の端が ${f(L.MA, 0)} 倍遠くまで振れるので、VR も ${f(L.MA, 0)} です。摩擦がなければ MA = VR で、実際の機構では MA のほうが小さいです。</p>
      <p>第2種のてこは、MA が常に 1 より大きいです。第3種のてこは、MA が 1 より小さいです。力をあきらめて、距離と速さを得ます。前腕がそうです。</p>`,
    cam: { target: [ST.lever + 1.6, 4.4, 0], az: 0, el: 8, dist: 44 }, lit: 'effort', look: {}, scene: 'lever',
    fig: "第1種のてこと、第2種・第3種",
  },
  {
    kicker: "A3.3 · IB デザインテクノロジー HL", title: "リンク機構", sub: "ベルクランクと平行運動",
    body: `
      <p class="lede"><b>リンク機構</b>は、ピボットでつながれた、硬いリンクの組です。動きを必要な場所へ運び、その向き、大きさ、力を変えられます。</p>
      ${tbl(['linkage', "働き", 'examples'], M.LINKS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p><b>ベルクランク</b>は、角にピボットがある L 字形のてこです。図では、入力側の腕が ${Bl.a} mm、出力側の腕が ${Bl.b} mm です。${Bl.F} N の力で ${Bl.x} mm 押すと、</p>
      <div class="eq">${tex(String.raw`F_\text{out} = ${Bl.F}\times\frac{${Bl.a}}{${Bl.b}} = ${f(Bl.Fout, 0)}\ \text{N}, \qquad x_\text{out} = ${Bl.x}\times\frac{${Bl.b}}{${Bl.a}} = ${f(Bl.xout, 0)}\ \text{mm}`)}</div>
      <p>が、入力に対して直角の向きに出ます。摩擦を無視すれば、入力と出力の仕事は等しく、${Bl.F} × ${Bl.x} = ${f(Bl.Fout, 0)} × ${f(Bl.xout, 0)} N mm です。</p>
      <p>右の<b>平行リンク</b>は、両端で同じ間隔のピボットをもつ、2 本の等しいリンクを使います。4 つのピボットは常に平行四辺形をなすので、トレーは、箱から出てくるあいだも水平のままです。</p>`,
    cam: { target: [ST.link, 3.4, 0], az: 0, el: 8, dist: 56 }, lit: 'bellcrank', look: {}, scene: 'link',
    fig: "ベルクランクと平行リンク機構",
  },
  {
    kicker: "A3.3 · IB デザインテクノロジー HL", title: "歯車", sub: "速度比、アイドラー、トルク",
    body: `
      <p class="lede"><b>平歯車</b>は、平行な軸についた歯のある車輪です。かみ合う歯はすべらないので、駆動は正確で、2 つの歯車は互いに逆向きに回ります。</p>
      <p>駆動歯車の歯は 1 本ずつ、従動歯車の歯を 1 本ずつ押すので、回転の速さは、歯数に反比例します。</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on driven}}{\text{teeth on driver}} = \frac{${S.z2}}{${S.z1}} = ${f(S.VR, 0)}, \qquad n_\text{out} = \frac{${S.n1}}{${f(S.VR, 0)}} = ${r0(S.n2)}\ \text{rpm}`)}</div>
      <p>出力は ${f(S.VR, 0)} 倍遅く回り、摩擦を無視すると、<b>トルク</b>（回す力）は ${f(S.VR, 0)} 倍になります。小さな歯車が大きな歯車を駆動すると、力のために減速され、大きな歯車が小さな歯車を駆動すると、速さのために増速されます。</p>
      <p>間にある ${S.zi} 歯の歯車は<b>中間歯車</b>（アイドラ）です。毎分 ${r0(S.ni)} 回転するが、比からは消えます（${S.zi}/${S.z1} × ${S.z2}/${S.zi} = ${S.z2}/${S.z1}）。従動歯車を駆動歯車と<b>同じ</b>向きに回したり、軸と軸の間のすき間を渡したりするのに使います。</p>`,
    cam: { target: [ST.gears + 1.2, 4.2, 0], az: 0, el: 6, dist: 52 }, lit: 'driven', look: {}, scene: 'gears',
    fig: "駆動歯車、アイドラー、従動歯車",
  },
  {
    kicker: "B3.3 · IB デザインテクノロジー HL", title: "複合歯車列", sub: "小さな空間で大きな比を得る",
    body: `
      <p class="lede">平歯車 1 対では、従動歯車が巨大にならないかぎり、6:1 よりずっと大きくすることはまずできません。<b>複合歯車列</b>は、2 つの歯車を 1 本の軸にのせ、比がかけ合わされるようにします。</p>
      <p>図では、モーターのピニオン A（${C.A} 歯）が B（${C.B} 歯）を駆動します。B の軸に固定された C（${C.C} 歯）が D（${C.D} 歯）を駆動します。B と C はいっしょに回ります。</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{B}{A}\times\frac{D}{C} = \frac{${C.B}}{${C.A}}\times\frac{${C.D}}{${C.C}} = ${f(C.VR1, 0)}\times${f(C.VR2, 0)} = ${f(C.VR, 0)}`)}</div>
      <div class="eq">${tex(String.raw`n_D = \frac{${C.n}\ \text{rpm}}{${f(C.VR, 0)}} = ${r0(C.nD)}\ \text{rpm}`)}</div>
      <p>中間の軸は ${C.n} ÷ ${f(C.VR1, 0)} = ${r0(C.nB)} rpm で回ります。同じ比にするには、1 対だけなら ${C.A * C.VR} 歯の歯車が必要になります。かみ合う 1 対ごとに回転の向きが逆になるので、2 対を経ると、D はモーターと同じ向きに回ります。時計、ミキサー、電動ドライバー、ギアボックスは複合歯車列です。</p>`,
    cam: { target: [ST.compound + 1.5, 4.6, 0], az: 20, el: 10, dist: 54 }, lit: 'gBC', look: {}, scene: 'compound',
    fig: "2段の複合歯車列",
  },
  {
    kicker: "A3.3 · IB デザインテクノロジー HL", title: "ウォーム、ラック、かさ歯車", sub: "軸や運動を変える歯車",
    body: `
      ${tbl(['gear', "働き", "使われた場面"], [
        ["<b>ウォームとウォームホイール</b>", "ねじのようなウォームが、90° の軸にあるホイールを駆動します。1 段で大きな減速ができます。たいていは逆向きには駆動できない（セルフロック）", "ギターのペグ、門、ホイスト"],
        ["<b>ラックとピニオン</b>", "歯のある棒にかみ合って回るピニオン。回転 ↔ 直線", "自動車のステアリング、ボール盤、スライド式の門"],
        ["<b>かさ歯車</b>", "円すい形の歯車。軸が角度をなし、たいていは 90°", "手回しドリル、自動車のデファレンシャル"],
      ])}
      <p>条数が 1 の<b>ウォーム</b>は、1 回転につきホイールを歯 1 つ分だけ進めるので、${W.z} 歯のホイールなら</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on wheel}}{\text{starts on worm}} = \frac{${W.z}}{${W.starts}} = ${W.VR}, \qquad ${W.n}\ \text{rpm} \to ${r0(W.nout)}\ \text{rpm}`)}</div>
      <p>その代償が効率です。ウォームはホイールの歯の上を滑るので、入力の多くが熱として失われます。</p>
      <p><b>ラックとピニオン</b>は、1 回転につき、ピニオンの基準円の円周 1 つ分だけラックを動かします。モジュール ${Rk.m} mm の ${Rk.z} 歯のピニオンは、基準円直径が ${Rk.z} × ${Rk.m} = ${Rk.d} mm です。</p>
      <div class="eq">${tex(String.raw`\text{travel per turn} = \pi d = \pi\times${Rk.d} = ${f(Rk.travel, 1)}\ \text{mm}`)}</div>`,
    cam: { target: [ST.special - 1, 3.8, 0], az: 14, el: 10, dist: 60 }, lit: 'worm', look: {}, scene: 'special',
    fig: "ウォームとウォームホイール、ラックとピニオン、かさ歯車の対",
  },
  {
    kicker: "A3.3 · IB デザインテクノロジー HL", title: "滑車、ベルト、チェーン", sub: "離れた軸どうしの駆動",
    body: `
      <p class="lede"><b>ベルト</b>は、離れた軸についた 2 つのプーリーをつなぎます。両方のへりがベルトの速さで動くので、回転の速さは直径に反比例します。</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{driven diameter}}{\text{driver diameter}} = \frac{${Bt.d2}}{${Bt.d1}} = ${f(Bt.VR, 0)}, \qquad n_\text{out} = \frac{${Bt.n1}}{${f(Bt.VR, 0)}} = ${r0(Bt.n2)}\ \text{rpm}`)}</div>
      <p>ベルトは静かで安く、潤滑が要らず、衝撃を吸収します。平ベルトや V ベルトは、過負荷になると<b>すべる</b>ことがあります。機械は守られるが、比は正確でなくなります。歯付き（タイミング）ベルトはすべらないので、3D プリンターのように、軸がそろって動かなければならないところに使われます。</p>
      <p><b>チェーンとスプロケット</b>も、歯を使って同じように働くので、すべりません。自転車では、${Bk.ring} 歯のチェーンリングが ${Bk.sprocket} 歯のスプロケットを駆動し、ペダル 1 回転につき後輪が ${f(Bk.turns, 0)} 回転します。直径 ${Bk.wheel} m の車輪は、そのとき</p>
      <div class="eq">${tex(String.raw`${f(Bk.turns, 0)}\times\pi\times${Bk.wheel} = ${f(Bk.dist, 2)}\ \text{m per turn of the pedals}`)}</div>
      <p>進みます。ここでは、比が<i>増速</i>です。力をあきらめて、速さを得ます。</p>`,
    cam: { target: [ST.belt - 0.2, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'belt', look: {}, scene: 'belt',
    fig: "ベルト駆動",
  },
  {
    kicker: "A3.3 · IB デザインテクノロジー HL", title: "カムとフォロワー", sub: "回転運動を、時間配分のある上下運動に変える",
    body: `
      <p class="lede"><b>カム</b>は、回転する軸についた、形のある円板です。縁にのった<b>フォロワー</b>は、カムが回るにつれて上がったり下がったりします。回転運動を、設計者が描いたとおりの時間配分をもつ往復運動に変えます。</p>
      ${tbl(['cam', "フォロワーの動き"], [["<b>偏心</b>（中心がずれた円）", "なめらかで連続した上昇と下降"], ["<b>洋なし形</b>", "長い<b>休止</b>（動かない時間）のあと、上昇と下降"], ["<b>かたつむり形（ドロップ）</b>", "ゆっくり上がり、急に落ちます。回る向きは 1 方向だけ"], ["<b>ハート形</b>", "一定の速さでなめらかに上がり、下がる"]])}
      <p>図の洋なし形のカムは、基礎円の直径が ${M.CAM.R0} mm で、突起が<b>ナイフエッジ</b>のフォロワーを ${M.CAM.lift} mm 持ち上げます。その<b>変位線図</b>は、カムの角度に対するフォロワーの上がりを示します。180° の休止、90° の上昇、90° の下降です。カムの 1 回転が 1 サイクルです。</p>
      <p>フォロワーには、<b>ナイフエッジ</b>（精密だがすぐすり減る）、<b>ローラー</b>（摩擦が小さく、速いカム向き）、<b>平面</b>があります。重力かばねで、カムに押しつけておきます。カムは、自動車のエンジンのバルブのタイミングを決め、多くのからくりやおもちゃを動かします。</p>`,
    cam: { target: [ST.cam + 1.5, 4.2, 0], az: 0, el: 6, dist: 54 }, lit: 'cam', look: {}, scene: 'cam',
    fig: "洋ナシ形カムと変位のグラフ",
  },
  {
    kicker: "A3.3 · IB デザインテクノロジー HL", title: "効率", sub: "仕事の出力を入力で割る",
    body: `
      <p class="lede">摩擦、曲がり、すべりによって、どの機構でも、入力した仕事の一部が、おもに熱として無駄になります。<b>効率</b>は、役に立つ仕事として出てくる割合です。</p>
      <div class="eq">${tex(String.raw`\eta = \frac{\text{useful work out}}{\text{work in}} = \frac{\text{MA}}{\text{VR}}`)}</div>
      <p>図の滑車装置では、動滑車を支えるロープが ${Tk.n} 本あるので、VR = ${Tk.VR} です。${Tk.effort} N の力で ${Tk.load} N を持ち上げます。</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${Tk.load}}{${Tk.effort}} = ${f(Tk.MA, 1)}, \qquad \eta = \frac{${f(Tk.MA, 1)}}{${Tk.VR}} = ${r0(Tk.eff * 100)}\%`)}</div>
      <p>荷物を ${Tk.h} m 持ち上げるには、ロープを ${f(Tk.n * Tk.h, 1)} m 引きます。入力の仕事は ${Tk.effort} × ${f(Tk.n * Tk.h, 1)} = ${r0(Tk.win)} J、取り出す役に立つ仕事は ${Tk.load} × ${Tk.h} = ${r0(Tk.wout)} J です。残りの ${r0(Tk.win - Tk.wout)} J は、滑車の軸受けとロープを温めます。</p>
      <p>同じことが仕事率にも当てはまります。${Gb.pin} W を入力して ${Gb.pout} W を出力するギアボックスは、効率が ${r0(Gb.eff * 100)}% です。潤滑、玉軸受け、段数を減らすことで、効率が上がります。</p>`,
    cam: { target: [ST.eff - 0.5, 5, 0], az: 0, el: 6, dist: 52 }, lit: 'work', look: {}, scene: 'eff',
    fig: "滑車装置とその仕事",
  },
  {
    kicker: "B3.3 · IB デザインテクノロジー HL", title: "機構の選択", sub: "ミニカーのギアボックス",
    body: `
      <p class="lede">機構を選ぶには、製品が必要とする動きと、使える動きから始めます。運動の種類、速さと力、向き、空間、費用、騒音、効率です。</p>
      <p>おもちゃの車の小さなモーターは毎分 ${Cr.motor} 回転で動きます。車輪はおよそ毎分 ${Cr.wheel} 回転で回したいです。必要な比は</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{${Cr.motor}}{${Cr.wheel}} = ${f(Cr.VR, 0)}`)}</div>
      ${tbl(['option', 'for', 'against'], [
        [`<b>ウォームとウォームホイール</b>、${f(Cr.VR, 0)} 歯`, "1 段で小型。駆動を 90° 曲げて車軸へ伝える", `効率が低いです（典型的にはおよそ ${r0(Cr.worm * 100)}%）。電池が減る`],
        [`<b>複合平歯車</b>、${Cr.p}→${Cr.g1} と ${Cr.p}→${Cr.g2}`, `${Cr.VR1} × ${Cr.VR2} = ${f(Cr.VR1 * Cr.VR2, 0)}。効率はおよそ ${r0(Cr.eff2 * 100)}%（1 段あたり典型的に ${r0(Cr.spur * 100)}%）`, "部品が増え、平行な軸が必要"],
        ["<b>ベルト</b>", "静かで安く、すべることでモーターを守る", `${f(Cr.VR, 0)}:1 のプーリーは大きすぎる`],
      ])}
      <p>電池で動くおもちゃには、複合歯車列が勝ちます。安く成形した二段で比が得られ、エネルギーの無駄が少ないです。ウォームは、ガレージのドアやジャッキのように、ゆっくりした、セルフロックの駆動に向きます。そこでは、効率よりも、荷物が滑り戻らないことのほうが大切です。</p>`,
    cam: { target: [ST.choose + 1.4, 4.4, 0], az: 14, el: 8, dist: 48 }, lit: 'stage2', look: {}, scene: 'choose',
    fig: "車輪を駆動する2段のギアボックス",
  },
];

const Lth = s => M.leverAt(M.U(s, 'lever'));
export const PLATES = {
  ...Object.fromEntries(M.MOTIONS.map(([n, d, e]) => [n, { text: `${cap(n)}運動：${d}。`, facts: () => [['examples', e]] }])),
  fulcrum: { text: "支点：回転の中心。", facts: () => [] },
  crowbar: { text: "第1種のてこ。支点が力点と荷重の間にあります。", facts: s => [['tilt', `${f(Lth(s) * 180 / Math.PI, 0)}°`], ["MA = VR", f(L.MA, 0)]] },
  lload: { text: "支点に近い作用点の荷重。", facts: () => [['load', `${L.load} N`], ['arm', `${L.b} m`]] },
  effort: { text: "支点から遠い力点。力は六分の一、距離は六倍。", facts: () => [['effort', `${f(L.effort, 0)} N`], ['arm', `${L.a} m`]] },
  classes: { text: "第2種（荷重が中間）と第3種（力点が中間）。", facts: () => M.CLASSES.slice(1).map(([n, , e]) => [n, e]) },
  bellcrank: { text: "ベルクランク。L 字形のてこ。動きを 90° 曲げます。", facts: () => [['arms', `${Bl.a} mm、${Bl.b} mm`], ['force', `× ${f(Bl.a / Bl.b, 1)}`], ['distance', `× ${f(Bl.b / Bl.a, 0)}`]] },
  bellin: { text: "入力の押す力。", facts: () => [['force', `${Bl.F} N`], ['travel', `${Bl.x} mm`]] },
  bellout: { text: "出力の持ち上げる力。", facts: () => [['force', `${f(Bl.Fout, 0)} N`], ['travel', `${f(Bl.xout, 0)} mm`]] },
  parallel: { text: "平行リンク。4 つのピボットが常に平行四辺形をなすので、トレーは水平のままです。", facts: () => [] },
  driver: { text: "モーター軸についた駆動歯車。", facts: () => [['teeth', `${S.z1}`], ['speed', `${S.n1} rpm`]] },
  idler: { text: "中間歯車（アイドラ）。従動歯車の向きを逆にするが、比は変えません。", facts: () => [['teeth', `${S.zi}`], ['speed', `${r0(S.ni)} rpm`]] },
  driven: { text: "従動歯車。歯数は三倍、速さは三分の一。", facts: () => [['teeth', `${S.z2}`], ['speed', `${r0(S.n2)} rpm`], ['VR', f(S.VR, 0)]] },
  gframe: { text: "軸を保持するフレーム。", facts: () => [] },
  gA: { text: "歯車 A、モーターのピニオン。", facts: () => [['teeth', `${C.A}`], ['speed', `${C.n} rpm`]] },
  gBC: { text: "歯車 B と C は同じ軸を共有するので、いっしょに回ります。比がかけ合わされます。", facts: () => [['B', `${C.B} teeth`], ['C', `${C.C} teeth`], ['speed', `${r0(C.nB)} rpm`]] },
  gD: { text: "歯車 D、出力。", facts: () => [['teeth', `${C.D}`], ['speed', `${r0(C.nD)} rpm`], ['VR', f(C.VR, 0)]] },
  shafts: { text: "軸とモーター。", facts: () => [] },
  worm: { text: "ウォームとウォームホイール。条数が 1 のウォームが 1 回転するたびに、ホイールの歯が 1 つ進みます。", facts: () => [['VR', `${W.VR}`], ['speed', `${W.n} → ${r0(W.nout)} rpm`]] },
  rack: { text: "ラックとピニオン。回転運動が直線運動になります。", facts: () => [["ピッチ円直径", `${Rk.d} mm`], ["1回転あたりの移動量", `${f(Rk.travel, 1)} mm`]] },
  bevel: { text: "かさ歯車の対。2 つの円すい形の歯車が、駆動を 90° 曲げます。", facts: () => [['teeth', `${M.BEVEL.z} and ${M.BEVEL.z}`], ['VR', '1']] },
  pdriver: { text: "モーターについた小さな駆動プーリー。", facts: () => [['diameter', `${Bt.d1} mm`], ['speed', `${Bt.n1} rpm`]] },
  pdriven: { text: "大きな従動プーリー。", facts: () => [['diameter', `${Bt.d2} mm`], ['speed', `${r0(Bt.n2)} rpm`]] },
  belt: { text: "ベルト。ぐるりと 1 つの速さで動くので、両方のへりが同じ速さで動きます。", facts: () => [['VR', f(Bt.VR, 0)]] },
  cam: { text: "洋なし形のカム。休止のあと、上昇と下降。", facts: s => [['angle', `${r0(360 * M.U(s, 'cam'))}°`]] },
  follower: { text: "ナイフエッジのフォロワー。まっすぐ上下に動くように案内されています。", facts: s => [['lift', `${f(M.camTop(2 * Math.PI * M.U(s, 'cam')), 1)} mm`]] },
  liftgraph: { text: "変位線図。カムの角度に対するフォロワーの上がり。", facts: () => [['dwell', '180°'], ['rise', '90°'], ['fall', '90°']] },
  upper: { text: "定滑車。梁から吊るされた 2 つの滑車。", facts: () => [] },
  lower: { text: "動滑車と荷物。四本のロープで保持されます。", facts: s => [['lifted', `${f(Tk.h * M.hoistAt(M.U(s, 'eff')), 2)} m`]] },
  rope: { text: "荷重を四本が分け合うので、自由端は荷物の四倍遠くまで動きます。VR = 4。", facts: () => [['VR', `${Tk.VR}`]] },
  teffort: { text: "ロープの自由端にかかる力。", facts: () => [['effort', `${Tk.effort} N`], ['MA', f(Tk.MA, 1)]] },
  work: { text: "入力の仕事（力 × 引いた距離）と、取り出す役に立つ仕事（荷重 × 高さ）。", facts: s => { const w = M.hoistAt(M.U(s, 'eff')); return [['in', `${r0(Tk.win * w)} J`], ['out', `${r0(Tk.wout * w)} J`], ['efficiency', `${r0(Tk.eff * 100)}%`]]; } },
  motor: { text: "10 歯のピニオンをもつ小さな DC モーター。", facts: () => [['speed', `${Cr.motor} rpm`]] },
  stage1: { text: "第 1 段と、同じ軸にあるピニオン。", facts: () => [['VR', `${Cr.VR1}`], ['speed', `${r0(Cr.motor / Cr.VR1)} rpm`]] },
  stage2: { text: "第 2 段が、車軸と車輪を回します。", facts: () => [['VR', `${Cr.VR2}`], ['overall', f(Cr.VR, 0)], ['speed', `${Cr.wheel} rpm`]] },
};
