// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, k = M.k, Tn = M.TURN, P = M.PRINT, I = M.INJ, G = M.GLUE, C = M.CNC, Co = M.COST, Tk = M.TAKT, D = M.DFA;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第8章", title: "製造と生産", sub: "設計が製品になるまで",
    body: `
      <p class="lede">どんな製品も、三つのことの組み合わせでつくられます。材料を削り取る、材料を加える、材料を形に成形する、そして部品を接合します。</p>
      <p>この章では、こうした<b>製造技術</b>を見ていきます。<b>除去加工</b>（旋削、フライス加工、穴あけ）、<b>付加加工</b>（3D プリント）、<b>成形加工</b>（鋳造、射出成形、真空成形、押出成形）、<b>接合</b>、そして <b>CNC</b> 機械と <b>CAD/CAM</b> がコンピュータのモデルと機械をどう結ぶかです。</p>
      <p>次に<b>生産システム</b>を扱います。単品生産、バッチ生産、大量生産、連続生産。生産数とともに 1 個あたりの費用が下がるしくみと、計算で求める<b>損益分岐点</b>。<b>リーン</b>生産、<b>ジャストインタイム</b>、<b>自動化</b>です。最後は<b>製造のための設計</b>で、つくりやすく、組み立てやすく、安くできるように製品を設計します。</p>`,
    cam: { target: [ST.wasting, 2.6, 0], az: 24, el: 16, dist: 48 }, lit: 'tool', look: {}, scene: 'wasting',
    fig: "旋盤で削った棒材",
  },
  {
    kicker: "A4.1 · IB デザインテクノロジー HL", title: "除去加工", sub: "材料を削り取る",
    body: `
      <p class="lede"><b>除去加工</b>（切削加工）は、材料を取り除いて形をつくります。のこぎりでの切断、穴あけ、旋盤での<b>旋削</b>、<b>フライス加工</b>、ルーター加工、レーザー切断などがあります。</p>
      ${tbl(['process', "切削のしかた", 'makes'], [["<b>旋削</b>", "工作物が回転し、工具が沿って送られる", "丸い部品：軸、ピン、つまみ"], ["<b>フライス加工</b>", "回転する多刃のカッターが、固定された加工物の上を動く", "平面、溝、ポケット"], ["<b>穴あけ</b>", "回転するドリルの刃が突き刺さる", 'holes'], ["<b>レーザー切断</b>", "集光したビームが線状に溶かすか焼く", "板から切り出す平らな輪郭"]])}
      <p>直径 ${Tn.D0} mm のアルミニウムの棒を、${Tn.L} mm の長さにわたって ${Tn.D1} mm まで細く削ると、</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi}{4}(${Tn.D0}^2 - ${Tn.D1}^2)\times${Tn.L} = ${k(Tn.Vcut)}\ \text{mm}^3`)}</div>
      <p>つまり、その長さの棒の ${r0(Tn.frac * 100)}% が<b>切りくず</b>になります。毎分 ${Tn.n} 回転では、表面は工具の前を π × ${Tn.D0 / 1000} m × ${Tn.n} = ${r0(Tn.v)} m/分で通ります。これが切削速度です。</p>
      <p>除去加工は正確で、仕上げがきれいで、ほとんどどんな固体にも使え、材料も手に入れやすいです。しかし、複雑な形には時間がかかり、材料が無駄になります（金属の切りくずは、少なくともリサイクルできる）。</p>`,
    cam: { target: [ST.wasting, 2.8, 0], az: 16, el: 12, dist: 40 }, lit: 'swarf', look: {}, scene: 'wasting',
    fig: "棒材を削って細くする",
  },
  {
    kicker: "A4.1 · IB デザインテクノロジー HL", title: "Addition（付加）", sub: "1層ずつ積み上げる",
    body: `
      <p class="lede"><b>付加製造</b>（3D プリント）は、CAD モデルから、部品を薄い層ずつ積み上げてつくります。部品が必要とするところにだけ材料を置きます。</p>
      ${tbl(['process', "しくみ", 'materials'], [["<b>FDM</b>", "加熱したノズルが、プラスチックの糸を押し出す", "PLA、ABS、PETG"], ["<b>SLA</b>", "レーザーまたは光で液体樹脂を硬化させる", "光硬化性樹脂"], ["<b>SLS</b>", "レーザーが粉末の層を融着させる", "ナイロン、金属粉末"]])}
      <p>プリントの時間は、おもに層の数で決まります。高さ ${P.h} mm の部品を ${P.layer} mm の層でつくると、${P.h} ÷ ${P.layer} = ${P.layers} 層が必要で、1 層におよそ ${P.perLayer} 秒かかるので、</p>
      <div class="eq">${tex(String.raw`t = ${P.layers}\times${P.perLayer}\ \text{s} = ${k(P.layers * P.perLayer)}\ \text{s} = ${f(P.time, 1)}\ \text{h}`)}</div>
      <p>層の高さを半分にすると、時間は倍になるが、曲面の段差はなめらかになります。</p>
      <p>付加加工は工具が要らないので、部品ごとに違うものをつくれます。試作品、1 点もの、切削や成形ではできない複雑な内部構造に理想的です。1 個あたりは遅く、層があるために、層をまたぐ方向では部品が弱くなり、仕上げは切削や成形より粗いです。</p>`,
    cam: { target: [ST.additive, 3.2, 0], az: 24, el: 18, dist: 38 }, lit: 'printed', look: {}, scene: 'additive',
    fig: "1層ずつ造形した部品",
  },
  {
    kicker: "A4.1 · IB デザインテクノロジー HL", title: "鋳造と成形", sub: "液状の材料を型に流して固める",
    body: `
      <p class="lede"><b>成形加工</b>は、材料を取り除かずに形をつくります。溶かして型の中で固めたり、柔らかくして、押す、吹き込む、引くなどして形にしたりします。</p>
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(0, 4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p>図は<b>射出成形</b>の 1 サイクルを示します。型が閉じてしめつけられ、スクリューが溶けたプラスチックを押し込み、部品が冷えて固まり、型が開いて、ピンが部品を押し出します。サイクルが ${I.cycle} 秒で、${I.cavities} キャビティの型なら、</p>
      <div class="eq">${tex(String.raw`\frac{3600\ \text{s}}{${I.cycle}\ \text{s}}\times${I.cavities} = ${k(I.perHour)}\ \text{parts an hour}`)}</div>
      <p>つくれます。鋼の金型は精密で高価（数千ドルから数十万ドル）なので、射出成形は、生産数が多いときにだけ採算が合います。そのあとは、部品が安く、正確で、型から出てきたままで仕上がっており、クリップやボスなどの形状を組み立てる必要もありません。</p>`,
    cam: { target: [ST.molding - 3, 3, 0], az: 14, el: 12, dist: 50 }, lit: 'melt', look: {}, scene: 'molding',
    fig: "射出成形の1サイクル",
  },
  {
    kicker: "A4.1 · IB デザインテクノロジー HL", title: "真空成形と押出成形", sub: "板と形材",
    body: `
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p><b>真空成形</b>: 熱可塑性のシート（HIPS、PETG、アクリル）をはさんで固定し、柔らかくなるまで加熱して、<b>型</b>（フォーマー）を押し上げます。下側の空気を吸い出すと、シートが型にぴったり引き寄せられます。型には、部品を持ち上げて外せるように、<b>抜き勾配</b>（側面のテーパー）と丸い角が必要で、深い形ではシートが薄くなります。金型の費用は安く（木材や MDF でもよい）、トレー、包装、カバーなどの少量生産に向きます。</p>
      <p><b>押出成形</b>は、材料を、形をつけた<b>口金</b>（ダイ）から押し出します。チューブから歯みがき粉を出すのと同じで、全体が同じ断面の長い部品ができます。プラスチックの管、窓枠、アルミニウムの形材、ゴムのシールは押出成形でつくられ、そのあと長さに切られます。連続的で、毎分 ${M.EXT.speed} m なら、そのラインは 1 時間に ${M.EXT.perHour} m をつくります。</p>
      <p><b>曲げ加工</b>と<b>プレス加工</b>も、熱を使わずに（金属）、あるいは熱を使って（アクリルの線曲げ）、板を成形します。</p>`,
    cam: { target: [ST.vacuum - 0.5, 3, 0], az: 18, el: 14, dist: 52 }, lit: 'sheet', look: {}, scene: 'vacuum',
    fig: "真空成形と押出成形",
  },
  {
    kicker: "A4.1 · IB デザインテクノロジー HL", title: "接合", sub: "永久的なものと一時的なもの",
    body: `
      ${tbl(['method', 'type', 'notes'], M.JOINS.map(([n, t, d]) => [`<b>${n}</b>`, t, d]))}
      <p><b>永久</b>接合は、壊さずには分解できません。<b>一時的</b>接合は、保守、アップグレード、製品の寿命が尽きたときのリサイクルのために分解できます。設計者が、接着剤よりもねじやクリップをますます選ぶ理由です。</p>
      <p>接着接合は、接着剤が広い面積で<b>せん断</b>に働くように設計されます。重なりが ${G.w} × ${G.l} mm の重ね継手で、せん断でおよそ ${G.tau} MPa に耐えるエポキシなら、</p>
      <div class="eq">${tex(String.raw`F = \tau A = ${G.tau}\ \text{N/mm}^2\times(${G.w}\times${G.l})\ \text{mm}^2 = ${k(G.F)}\ \text{N}`)}</div>
      <p>に耐えます。重なりを倍にすれば、倍になります。接着剤は<b>はく離</b>には弱いので、接合部はそれを避ける形にします。</p>`,
    cam: { target: [ST.joining, 2.4, 0], az: 16, el: 18, dist: 50 }, lit: 'glue', look: {}, scene: 'joining',
    fig: "リベット、ボルト、接着接合",
  },
  {
    kicker: "A4.1 · IB デザインテクノロジー HL", title: "CNCとCAD/CAM", sub: "モデルから機械へ",
    body: `
      <p class="lede"><b>CAD</b>（コンピュータ支援設計）は部品をモデル化します。<b>CAM</b>（コンピュータ支援製造）ソフトウェアは、そのモデルを<b>工具経路</b>に変え、<b>G コード</b>として書き出します。これは番号つきの動きで、ルーター、フライス盤、旋盤、レーザーカッター、3D プリンターなどの <b>CNC</b>（コンピュータ数値制御）機械が従います。</p>
      <p><code>G01 X200 Y0 Z−2 F${C.feed}</code> のような行は、X = 200、Y = 0 mm へ、深さ 2 mm で、毎分 ${C.feed} mm の送りで、直線に動くことを意味します。</p>
      <p>図は、${C.w} × ${C.h} mm の長方形を、深さ ${C.depth} mm まで、${C.step} mm ずつのパスで切ります。各パスは、周囲の ${C.per} mm を一周します。</p>
      <div class="eq">${tex(String.raw`t = \frac{${C.depth}}{${C.step}}\times\frac{${C.per}\ \text{mm}}{${C.feed}\ \text{mm/min}} = ${C.passes}\times${f(C.per / C.feed, 1)} = ${f(C.time, 1)}\ \text{min}`)}</div>
      <p>CNC は正確で、<b>再現性</b>があります。百番目の部品が最初の部品と一致します。プログラムは編集して再利用でき、1 人の作業者が複数の機械を動かせ、複雑な形にも特別な技能は要りません。機械は高価で、段取りとプログラミングに時間がかかるので、ごく少数の単純な部品は、今でも手でつくられることがあります。</p>`,
    cam: { target: [ST.cnc, 1.6, 0], az: 18, el: 40, dist: 40 }, lit: 'groove', look: {}, scene: 'cnc',
    fig: "何回かに分けて削るCNCルーター",
  },
  {
    kicker: "B4.1 · IB デザインテクノロジー HL", title: "生産の規模", sub: "1個ずつ、バッチ、大量、連続",
    body: `
      ${tbl(['scale', "それは何か", 'examples'], M.SCALES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>規模が大きくなると、工具、機械、段取りの固定費がより多くの品物で分け合われるので、1 個あたりの費用は下がります。しかし、システムは柔軟でなくなります。</p>
      <ul>
        <li><b>単品生産</b>: 熟練した労働、汎用の工具、1 個あたりの費用は高く、依頼主の望みどおりのものができます。</li>
        <li><b>バッチ生産</b>: 治具、型板、金型で、バッチごとの作業が速くなります。バッチの間にラインを組み直すので、停止時間の費用がかかります。</li>
        <li><b>大量生産</b>: 専用の機械、生産ライン、半熟練者や自動化された作業。投資は莫大だが、1 個あたりの費用はきわめて低いです。</li>
        <li><b>連続生産</b>: 工場は止まらずに動きます。炉や製紙機械を止めて再び動かすには、費用がかかりすぎるからです。</li>
      </ul>`,
    cam: { target: [ST.scales - 1, 3.6, 0], az: 0, el: 12, dist: 54 }, lit: 's_mass', look: {}, scene: 'scales',
    fig: "4つの生産規模",
  },
  {
    kicker: "B4.1 · IB デザインテクノロジー HL", title: "コストと数量", sub: "損益分岐点のグラフ",
    body: `
      <p class="lede">どの工程にも、1 回だけ払う<b>固定費</b>（工具、段取り）と、部品ごとに払う<b>変動費</b>（材料、機械の時間、労働）があります。部品 1 個あたりの費用は</p>
      <div class="eq">${tex(String.raw`\text{cost per part} = \frac{\text{fixed cost}}{n} + \text{variable cost}`)}</div>
      <p>です。プラスチックの筐体を例にとります（仮想の数値）。<b>3D プリント</b>は、準備におよそ $${Co.fdm[0]}、部品 1 個につき $${Co.fdm[1]}。<b>射出成形</b>は、$${k(Co.inj[0])} の金型を用意し、そのあと部品 1 個につき $${f(Co.inj[1], 2)}。部品が 100 個のとき、1 個あたりの費用は $${f(M.perUnit(Co.fdm, 100), 2)} と $${f(M.perUnit(Co.inj, 100), 2)}、5,000 個のときは $${f(M.perUnit(Co.fdm, 5000), 2)} と $${f(M.perUnit(Co.inj, 5000), 2)} になります。合計が等しくなるところが損益分岐点です。</p>
      <div class="eq">${tex(String.raw`${Co.fdm[0]} + ${Co.fdm[1]}n = ${Co.inj[0]} + ${Co.inj[1]}n \;\Rightarrow\; n = \frac{${Co.inj[0]} - ${Co.fdm[0]}}{${Co.fdm[1]} - ${Co.inj[1]}} \approx ${k(Co.n)}`)}</div>
      <p>1 個あたりおよそ $${f(Co.c, 2)} のところです。およそ ${k(Co.n)} 個より少ないと、プリントのほうが安く、それより多いと成形が勝ち、金型の費用がさらに分け合われるにつれて、安くなり続けます。だから、試作品や少量のものはプリントや切削でつくり、大量生産する部品は成形でつくります。</p>`,
    cam: { target: [ST.breakeven, 4.6, 0], az: 0, el: 4, dist: 52 }, lit: 'beven', look: {}, scene: 'breakeven',
    fig: "数量に対する部品1個あたりのコスト",
  },
  {
    kicker: "B4.1 · IB デザインテクノロジー HL", title: "リーン生産、JIT、自動化", sub: "生産を効率化する",
    body: `
      <p class="lede"><b>リーン生産</b>は、トヨタ生産方式から生まれました。価値を加えずに費用だけを加えるものを、すべて取り除きます。七つのムダがあるとされます。${M.WASTES.join(', ')}。</p>
      <p><b>ジャストインタイム</b>（JIT）は、倉庫にではなく、必要なときに部品を届けます。在庫に縛られるお金は少なく、不具合はすぐに見つかるが、納品が遅れるとラインが止まります。<b>かんばん</b>は、部品がさらに必要になったときに知らせるカードです。<b>タクトタイム</b>は、ラインのペースを需要に合わせます。</p>
      <div class="eq">${tex(String.raw`\text{takt} = \frac{\text{time available}}{\text{units needed}} = \frac{${Tk.shift}\times3600\ \text{s}}{${Tk.demand}} = ${r0(Tk.t)}\ \text{s per unit}`)}</div>
      <p><b>自動化</b>は、機械や<b>ロボット</b>を、繰り返しの多い、精密な、重い、あるいは危険な仕事に使います。自動車の車体の溶接、塗装、パレット積みなどです。ロボットは一日中、一定の品質で働くが、購入やプログラミングに費用がかかり、仕事を置き換えることもあります。<b>協働ロボット</b>は、人のそばで安全に働きます。図では、ロボットが、必要なちょうどそのときに 1 つ届けるコンベヤーから部品を 1 つずつ拾い、パレットに置きます。</p>`,
    cam: { target: [ST.lean + 2.4, 2.4, -1.4], az: 30, el: 20, dist: 44 }, lit: 'robot', look: {}, scene: 'lean',
    fig: "ピック・アンド・プレースを行うロボット",
  },
  {
    kicker: "C4.1 · IB デザインテクノロジー HL", title: "製造のための設計", sub: "部品を減らし、組み立てを楽にする",
    body: `
      <p class="lede"><b>製造のための設計</b>（DfM）は、製品を、つくりやすく安くつくれる形にします。<b>組立のための設計</b>（DfA）は、組み立てが速くできるようにします。製品の費用の大部分は、設計の段階での決定によって決まります。</p>
      <ul>
        <li><b>部品数を減らす</b>: 部品をまとめます。ねじを足す代わりに、クリップを成形でつくります。</li>
        <li><b>工程に合わせて設計する</b>: 成形では抜き勾配と均一な肉厚、穴あけでは標準の穴の大きさ、選んだ工程でつくれる形にします。</li>
        <li><b>材料に合わせて設計する</b>: 標準の寸法の素材を使います。材料の種類を減らすと、リサイクルもしやすくなります。</li>
        <li><b>組立に合わせて設計する</b>: 1 通りにしか合わない、対称な部品やはっきり向きのある部品、自分で位置が決まる形状、1 方向（上から下）からの組み立て。</li>
      </ul>
      <p>図の筐体（時間は典型的な見積もり）は、部品が ${D.nBefore} 個で、組み立てに ${D.tBefore} 秒かかっていました。成形したスナップフックでつくり直すと、${D.nAfter} 個になり、${D.tAfter} 秒で済みます。年間 ${k(D.units)} 台なら、節約できる時間は</p>
      <div class="eq">${tex(String.raw`\frac{(${D.tBefore} - ${D.tAfter})\ \text{s}\times${k(D.units)}}{3600} = ${k(D.hours)}\ \text{h} \approx \$${k(D.saving)}\ \text{at}\ \$${D.rate}/\text{h}`)}</div>
      <p>です。スナップフィットは、より複雑な金型が必要で、その費用は 1 回だけ払います。分解のための設計は、逆の問いも立てます。修理やリサイクルのために分解できるか、です。</p>`,
    cam: { target: [ST.dfm, 1.2, 0], az: 16, el: 18, dist: 50 }, lit: 'after', look: {}, scene: 'dfm',
    fig: "8つの部品を2つに再設計",
  },
];

export const PLATES = {
  lathe: { text: "旋盤。チャックが加工物をつかんで回します。", facts: () => [['speed', `${Tn.n} rpm`], ["切削速度", `${r0(Tn.v)} m/min`]] },
  bar: { text: `直径 ${Tn.D0} mm のアルミニウムの棒。`, facts: s => [['turned', `${Tn.L} mm の ${r0(100 * M.cutAt(M.U(s, 'wasting')))}%`]] },
  tool: { text: "切削工具。回転する棒に沿って送られます。", facts: () => [["切込み深さ", `${(Tn.D0 - Tn.D1) / 2} mm`]] },
  swarf: { text: "切りくず。削り取られた材料のかけら。除去加工の廃棄物。", facts: () => [['removed', `${k(Tn.Vcut)} mm³`], ['share', `${r0(Tn.frac * 100)}%`]] },
  printer: { text: "FDM方式の3Dプリンター。", facts: () => [['layer', `${P.layer} mm`]] },
  nozzle: { text: "プリントヘッドが各層をなぞる。", facts: s => [['layer', `${r0(P.layers * M.printAt(M.U(s, 'additive')))} of ${P.layers}`]] },
  printed: { text: "1層ずつ造形される部品。", facts: s => [['height', `${f(P.h * M.printAt(M.U(s, 'additive')), 1)} mm`], ["造形時間", `${f(P.time, 1)} h`]] },
  barrel: { text: "加熱されたバレルとスクリュー。溶かして射出します。", facts: () => [] },
  mold: { text: "鋼の金型：2つの半型。", facts: s => [['stage', M.stageAt(M.U(s, 'molding'))]] },
  melt: { text: "成形品。溶けたプラスチックがキャビティの中で固まったもの。", facts: () => [['cycle', `${I.cycle} s`], ["1時間あたりの部品数", k(I.perHour)]] },
  ejector: { text: "エジェクターピンが部品を押し出す。", facts: () => [] },
  former: { text: "側面に抜き勾配のある成形型。", facts: () => [] },
  sheet: { text: "熱可塑性のシート。加熱され、真空で型にかぶせられます。", facts: () => [] },
  heater: { text: "ヒーター。", facts: () => [] },
  extrusion: { text: "押出成形のコの字形の形材。全体が 1 つの断面。", facts: () => [['speed', `${M.EXT.speed} m/min`], ["1時間", `${M.EXT.perHour} m`]] },
  rivet: { text: "リベット：永久的な接合。", facts: () => [] },
  bolt: { text: "ナットとボルト：一時的な接合。", facts: () => [] },
  glue: { text: "せん断を受ける、接着した重ね継手。", facts: () => [['area', `${f(G.A, 1)} mm²`], ['strength', `${k(G.F)} N`]] },
  stock: { text: "ベッドに固定された素材。", facts: () => [] },
  groove: { text: "パスごとに深くなる切削。", facts: s => [['pass', `${Math.min(Math.floor(M.U(s, 'cnc') / 0.9 * C.passes), C.passes - 1) + 1} of ${C.passes}`], ['time', `${f(C.time, 1)} min`]] },
  spindle: { text: "スピンドルとカッター。G コードで動かされます。", facts: () => [['feed', `${C.feed} mm/min`]] },
  ...Object.fromEntries(M.SCALES.map(([n, d, e]) => [`s_${n}`, { text: `${cap(n)}生産：${d}。`, facts: () => [['examples', e]] }])),
  c_fdm: { text: "3D プリント。固定費は低く、部品 1 個あたりの費用は高いです。", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.fdm, n), 2)}`]]; } },
  c_inj: { text: "射出成形。固定費は高く、部品 1 個あたりの費用は低いです。", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.inj, n), 2)}`]]; } },
  beven: { text: "損益分岐点。どちらも部品 1 個あたりの費用が同じになります。", facts: () => [['parts', k(Co.n)], ['each', `$${f(Co.c, 2)}`]] },
  volume: { text: "検討対象の体積。", facts: s => [['parts', k(M.nAt(M.U(s, 'breakeven')))]] },
  robot: { text: "産業用ロボットアーム。", facts: () => [['takt', `${r0(Tk.t)} s`]] },
  conveyor: { text: "部品をジャストインタイムで届けるコンベヤー。", facts: () => [] },
  pallet: { text: "ロボットが積み込むパレット。", facts: () => [] },
  before: { text: "元のエンクロージャ。", facts: () => D.before.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]) },
  after: { text: "組立のためにつくり直した形。ベースにスナップフックが成形されています。", facts: () => [...D.after.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]), ["1年あたりの節約額", `${k(D.hours)} h`]] },
};
