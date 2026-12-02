// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course
// and Exam Description, effective Fall 2026). The CED lists the principles without defining them: the one-line
// meanings here are the book's, in the ordinary studio sense.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const n0 = n => Math.round(n).toLocaleString('en-US');
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const Q = M.MAQ, K = Q.k, BIG = M.scaled(K), MB = M.MOB, T = M.TIP;
const sumTable = `<table class="data"><tr><th>原則</th><th>内容</th><th>3-Dでの現れ方</th></tr>${M.PRINCIPLES.map(p => `<tr><td><b>${p.name}</b></td><td>${p.gloss}</td><td>${p.how}</td></tr>`).join('')}</table>`;
const scaleTable = `<table class="data"><tr><th></th><th>マケット</th><th>×${K}</th><th>倍率</th></tr><tr><td>高さ</td><td>${n0(100 * Q.h)} cm</td><td>${f1(BIG.h)} m</td><td>×${K}</td></tr><tr><td>表面積</td><td>${M.MAQ_AREA.toFixed(3)} m²</td><td>${f1(BIG.area)} m²</td><td>×${K * K}</td></tr><tr><td>体積、重さ</td><td>${Q.kg} kg</td><td>${n0(BIG.kg)} kg</td><td>×${n0(K ** 3)}</td></tr></table>`;
const comAt = L => f1(M.comX(L)), MIDL = (T.from + M.TIP_L) / 2;

export const PAGES = [
  {
    kicker: "第2章", title: "3-Dデザインの原則", sub: "統一、リズム、バランス、スケール、階層",
    body: `
      <p class="lede">要素は彫刻を作っている材料です。線、面、立体、マッス、空間がそれにあたります。原則はそれらの部分をどう配置するかで、鑑賞者が実際に反応するのはその配置です。</p>
      <p>図では、同じ${M.COMPOSE.parts}個の立体が台座の上に散らばっていて、やがて一つの構成に集まります。${M.COMPOSE.cubes}個の立方体が一列に並び（反復）、その上に面が渡されて遠い端に球がのり（バランス）、目が最初に向かう背の高い赤い柱が一本立ちます。何も足していません。変わったのは配置だけです。</p>
      <p>CEDは、3-Dポートフォリオが示す技能として、要素と原則を一つの一覧にしています。</p>
      ${q(`3-Dのスキル：三次元の要素と原則の応用——${M.CED_LIST}`, 'CED')}
      <p>セミコロンの後ろの十三が原則で、この章では一つずつ扱います。統一と変化、リズムと反復、動き、比例、スケール、バランス（視覚的・物理的）、強調とコントラスト、つながり、並置、階層です。</p>
      <p>これらは得点に関わります。Sustained Investigationでは、D行（2-D/3-D/Drawing Skills）がセクションの${pc(M.ROW_D.weight)}を占め、Selected Worksでは、基準Bが3-D技能の視覚的な証拠を求めます。用語の筆記テストはありません。証拠は作品と、その写真の中にあります。</p>`,
    cam: { target: [ST.compose, 2.0, 0], az: -14, el: 16, dist: 44 }, lit: 'col', look: {}, scene: 'compose',
    fig: "同じ立体を配置したもの",
  },
  {
    kicker: '2.1', title: "統一と変化", sub: "違いによって生き生きとした一つの全体",
    body: `
      <p class="lede"><b>統一</b>は、各部分が一つの作品に属しているという感覚です。<b>変化</b>は、その作品をおもしろく保つ違いです。この二つは互いに引き合い、優れた作品は両方を保ちます。</p>
      <p>図は、格子上の${M.UNITY.n}個のユニットで、一つの流れを三つの状態で繰り返します。</p>
      <ul>
        <li><b>変化のない統一：</b>九つの同じブロック。整っていますが退屈で、目は一瞬で全体をとらえて去ってしまいます。</li>
        <li><b>変化のある統一：</b>高さが変わり、ユニットが回り、一つ（赤）はとくに大きく変わりますが、格子、素材、青い共通の帽子は保たれます。この帽子が全体をつなぎます。</li>
        <li><b>統一のない変化：</b>ユニットは散らばり、帽子ははずれます。共通するものがなく、まとめるものがありません。</li>
      </ul>
      <p>3-Dで統一をつくる方法：全体に同じ素材や表面処理を使う、同じ形やモジュールを繰り返す、一貫した接合、共通の色、格子や軸。変化を加える方法：そのうち一つについて、大きさ、角度、間隔、形、質感、色を変え、ほかは保ちます。</p>
      <p>制作では、作品が退屈なら、いくつかの部分の性質を一つ変えます。散らかって感じるなら、各部分にもう一つ共通点を持たせます。</p>`,
    cam: { target: [ST.unity, 1.6, 0], az: -20, el: 28, dist: 42 }, lit: 'caps', look: {}, scene: 'unity',
    fig: "九つのユニット：同じ、変化あり、ばらばら",
  },
  {
    kicker: '2.2', title: "リズムと反復", sub: "ユニット、間隔、そのあいだの拍",
    body: `
      <p class="lede"><b>反復</b>は、同じ要素をもう一度使うことです。<b>リズム</b>は、反復が時間に及ぼすものです。目がユニットからユニットへ動くとき、間隔が決める拍を感じます。</p>
      <p>図では、${M.FINS}枚のフィンが板の上に立っています。赤いフィンが拍で、目と同じように列に沿って進みます。床の青い棒が間隔です。同じフィンから三つのリズムができます。</p>
      <ul>
        <li><b>規則的：</b>${M.RHYTHMS[0].text}。柱廊や柵のように、穏やかで安定しています。</li>
        <li><b>交互：</b>${M.RHYTHMS[1].text}。高いフィン、次に低いフィン、短い隙間、次に長い隙間。</li>
        <li><b>漸進的：</b>${M.RHYTHMS[2].text}。高さは${f1(M.RHYTHMS[2].h(0))}から${f1(M.RHYTHMS[2].h(M.FINS - 1))}ユニットまで、隙間も広がります。拍は速まり、または高まり、目を一方向に運びます。</li>
      </ul>
      <p>3-Dでは、間隔は実際の空いた空間なので、リズムはユニットそのものと同じくらい、ユニットのあいだの占めない空間にも関わります。並んだ立体の横を歩くと、鑑賞者は時間の中でもリズムを感じます。</p>
      <p>反復は制作の方法でもあります。一つの型から鋳造したモジュール、全体で同じ接合、一本の帯を五十通りに曲げること。反復は手軽に統一を生み、その中の変化がおもしろさになります。</p>`,
    cam: { target: [ST.rhythm, 1.4, 0], az: -18, el: 16, dist: 44 }, lit: 'beat', look: {}, scene: 'rhythm',
    fig: "十二枚のフィン、三つのリズム",
  },
  {
    kicker: '2.3', title: "動き(ムーブメント)", sub: "実際の質感と暗示された質感",
    body: `
      <p class="lede">彫刻は二通りに動けます。作品そのものが動くか、鑑賞者の目を動かすかです。</p>
      <ul>
        <li><b>実際の動き：</b>空気、水、モーター、鑑賞者が触れること、または重力で、部分が物理的に動きます。動く作品は<b>キネティック</b>と呼ばれます。図では、赤い羽根が車軸の上で${M.VANE_T}秒に一回転します。</li>
        <li><b>暗示された動き：</b>作品は静止していますが、線、縁、並びが目を経路に沿って導きます。図では、青いらせん状のスロープが柱を${M.SPIRAL.turns}回巻き上がり、青い点は、それを登る目です。</li>
      </ul>
      <p>暗示された動きは、対角線や曲線（垂直線や水平線より）、一段ずつ変わっていく立体の並び（漸進的リズム）、傾いたり身ぶりの途中でとらえられたように見える立体、そして、たどるには歩き回らねばならないらせんや巻きつく経路から生まれます。</p>
      <p>3-Dでの動きには、つねに鑑賞者自身の動きが含まれます。丸彫りは歩いて見るもので、一歩ごとに見えるものが変わります。3-DのSelected Worksが各作品について二つの視点を求める理由の一つです。</p>`,
    cam: { target: [ST.movement, 2.6, 0], az: -10, el: 14, dist: 40 }, lit: 'vane', look: {}, scene: 'movement',
    fig: "回る羽根、導くらせん",
  },
  {
    kicker: '2.4', title: "比例", sub: "部分どうし、全体との関係ではかる",
    body: `
      <p class="lede"><b>比例</b>は、作品の中での大きさの関係です。ある部分の高さと幅、頭と体、土台と支えるものなどです。</p>
      <p>図では、一つの赤いブロックが幅（これを1とします）を保ったまま、同じ幅の青い立方体の隣で、高さが四つの比を通ります。</p>
      <ul>
        ${M.RATIOS.map(r => `<li><b>${r.name}</b>：高さは幅の${f2(r.r)}倍。</li>`).join('')}
      </ul>
      <p>同じブロックでも比によって見え方が変わります。立方体は安定して動きがなく、幅の二倍の高さのブロックは立ち上がり、三倍の高さになると細い柱になります。<b>黄金比</b>、(1 + √5) ÷ 2 ≈ ${f2(M.PHI)}は、デザイナーが長く使い、論じてきた比例の一つですが、決まりではなく選択です。</p>
      <p>3-Dの比例は三次元です。正面からは背が高く細くても、側面からは幅広いことがあります。比例は複数の視点から確かめます。</p>
      <p>誇張や変形した比例も道具です。一つの部分（手、取っ手、土台）を大きくすると、それが主題になります。</p>`,
    cam: { target: [ST.proportion, 2.4, 0], az: -16, el: 14, dist: 34 }, lit: 'block', look: {}, scene: 'proportion',
    fig: "一つの幅、四つの高さ",
  },
  {
    kicker: '2.5', title: "はかり", sub: "体に対する大きさ、そして二乗三乗の法則",
    body: `
      <p class="lede"><b>スケール</b>は、ほかのものに対する大きさで、彫刻の場合そのほかのものは多くの場合人体です。比例は作品の内側、スケールは鑑賞者に対する作品です。</p>
      <p>手に持つ作品、そばに立つ作品、下を歩く作品は、比例が同じでも違う体験です。図では、${M.HUMAN} mの鑑賞者が作品の隣に立っています。</p>
      <p><b>マケットからモニュメントへ。</b><b>マケット</b>は、計画した作品の小さな模型です。拡大すると、寸法は均等には増えません。長さは倍率<i>k</i>倍、表面積は<i>k</i>²倍、体積（同じ素材なら重さも）は<i>k</i>³倍です。これが<b>二乗三乗の法則</b>です。図は、重さ${Q.kg} kgの架空の${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cmの中身の詰まったマケットを×${K}に拡大します。</p>
      ${scaleTable}
      <p>つまり、${K}倍の高さは、やすりをかけたり塗ったり緑青をつけたりする表面が${K * K}倍、運ぶ重さが${n0(K ** 3)}倍になります。マケットを支える細い脚は、モニュメントを支えられません。重さが${n0(K ** 3)}に増えるのに、支える役の脚の断面積は${K * K}にしか増えないからです。大きな作品は、中を空洞にしたり、心棒の上に作ったり、単に拡大するのではなく設計し直したりします。</p>`,
    cam: { target: [ST.scale, 3.2, 0], az: -12, el: 10, dist: 36 }, lit: 'maq', look: {}, scene: 'scale',
    fig: "×10に拡大したマケット",
  },
  {
    kicker: '2.6', title: "視覚的バランス", sub: "対称、非対称、放射",
    body: `
      <p class="lede"><b>バランス</b>は、部分どうしの均衡の感覚で、どちらかの側が重く見えることがありません。3-Dでは視覚的でも物理的でもあり、このページは視覚的なほうです。</p>
      <p>図では、同じ七つの立体が青い軸のまわりに並び替わります。</p>
      <ul>
        <li><b>対称</b>（フォーマル）のバランス：${M.BAL[0].text}。安定していて、落ち着いた、かしこまった印象です。</li>
        <li><b>非対称</b>（インフォーマル）のバランス：${M.BAL[1].text}。ここでは大きな赤い立体が軸の近くの片側にあり、いくつかの小さな立体が反対側の遠くにあります。軸の近くの大きな重さが、遠くの小さな重さとつり合います。シーソーと同じです。</li>
        <li><b>放射</b>のバランス：${M.BAL[2].text}。スポークや花びらのようで、丸彫りでは多くの側から同じに見えます。</li>
      </ul>
      <p><b>視覚的な重さ</b>は大きさだけではありません。暗い、彩度が高い、密である、質感が多い、複雑である、孤立している部分は重く見えます。小さな赤い立体が、大きな淡い立体とつり合うこともあります。</p>
      <p>彫刻はどの側からもバランスを持ちます。作品を回して（または歩き回って）、それぞれの視点で確かめます。</p>`,
    cam: { target: [ST.balance, 1.6, 0], az: -10, el: 30, dist: 50 }, lit: 'lead', look: {}, scene: 'balance',
    fig: "七つの立体、三つのバランス",
  },
  {
    kicker: '2.7', title: "物理的バランス：モビール", sub: "重さ掛ける距離、両側で",
    body: `
      <p class="lede">吊るされた彫刻は、一方の側の重さの回す働きが、もう一方の側と等しいときにつり合います。それぞれの回す働き（<b>トルク</b>）は、重さ × 吊り点からの距離です。</p>
      <p>図（架空の重さ）では、青い${MB.m1} gの錘が支点の左${MB.d1} cmに吊られています。赤い${MB.m2} gの錘は右${MB.from} cmから始まり、外へ滑ります。</p>
      <ul>
        <li>左：${MB.m1} g × ${MB.d1} cm = ${n0(M.torque(MB.m1, MB.d1))} g·cm。</li>
        <li>右${MB.from} cmのとき：${MB.m2} g × ${MB.from} cm = ${n0(M.torque(MB.m2, MB.from))} g·cm。足りないので梁は左に傾きます。</li>
        <li>右${n0(M.MOB_BAL)} cmのとき：${MB.m2} × ${n0(M.MOB_BAL)} = ${n0(M.torque(MB.m2, M.MOB_BAL))} g·cm。梁は水平に吊られます。</li>
      </ul>
      <p>法則は<i>m</i>₁<i>d</i>₁ = <i>m</i>₂<i>d</i>₂ で、つり合いの点は<i>d</i>₂ = <i>m</i>₁<i>d</i>₁ ÷ <i>m</i>₂ です。軽い部分はより遠くに置かなければなりません。三倍軽い部分は三倍遠くに置きます。多段のモビールは下から順につり合わせます。下の梁と、そこから下がるすべてが、一つの錘として上の梁にかかります。</p>
      <p>物理的バランスは、非対称バランスを文字通りにしたものでもあります。図のモビールは、いびつなのに水平です。</p>`,
    cam: { target: [ST.mobile + 0.8, 4.2, 0], az: 0, el: 6, dist: 38 }, lit: 'm2', look: {}, scene: 'mobile',
    fig: "トルクが等しく、梁は水平",
  },
  {
    kicker: '2.8', title: "土台の上にある重心", sub: "自立する作品が立つ理由、倒れる理由",
    body: `
      <p class="lede">自立する彫刻は、<b>重心</b>（全体の重さが働くとみなせる点）が土台の上にあるあいだ立っています。重心が土台の縁を越えると、作品は倒れます。</p>
      <p>図（架空の質量）では、${T.post} kgの支柱が幅${2 * T.edge} cmの土台の中央に立っています。赤い腕はcmあたり${T.perCm} kgで、上から右へ伸びていきます。青い点が重心で、床へ垂線が下ろされています。中心線からの距離は、各部分の位置を質量で重みづけした平均です。</p>
      <p style="text-align:center"><i>x</i> = (${T.post} × 0 + ${T.perCm}<i>L</i> × <i>L</i>/2) ÷ (${T.post} + ${T.perCm}<i>L</i>)</p>
      <ul>
        <li>腕${T.from} cm：<i>x</i> = ${comAt(T.from)} cm。${T.edge} cmの縁のずっと内側です。</li>
        <li>腕${n0(MIDL)} cm：<i>x</i> = ${comAt(MIDL)} cm。まだ立っています。</li>
        <li>腕${n0(M.TIP_L)} cm：<i>x</i> = ${comAt(M.TIP_L)} cm。ちょうど縁の真上です。これ以上長いと倒れます。</li>
      </ul>
      <p>制作での対策は、どれも重心を土台の上に戻すか、その下の土台を広げるものです。土台を広くまたは重くする、反対側に釣り合いの錘をつける、低い所に重い素材、高い所に軽い素材を使う、床にボルトで留めた隠しアンカーを使う。</p>
      <p>ありえなさそうに見える片持ちの構造は、鑑賞者が重さの位置を感じ取るからこそ、強い視覚効果を持ちます。</p>`,
    cam: { target: [ST.tip + 1.0, 2.4, 0], az: -8, el: 8, dist: 34 }, lit: 'com', look: {}, scene: 'tip',
    fig: "重心が縁に届く",
  },
  {
    kicker: '2.9', title: "強調とコントラスト", sub: "焦点と、それをつくるもの",
    body: `
      <p class="lede"><b>強調</b>は、一つの部分を支配的にし、目が最初に向かう焦点にします。<b>コントラスト</b>は部分どうしの強い違いで、強調をつくる通常の方法です。</p>
      <p>図では、${M.FIELD.n * M.FIELD.n}個の同じ立方体では目の休む場所がありません。そこで一つの立方体を、コントラストを一つずつ変えていきます。</p>
      <ul>
        <li><b>色</b>：赤に変わると、もう焦点になります。</li>
        <li><b>大きさ</b>：×${M.SIZE_K}に大きくなります。</li>
        <li><b>形</b>：立方体の中の球になります。</li>
      </ul>
      <p>コントラストを加えるたびに、強調が強まります。3-Dでのほかのコントラスト：明度（明暗）、質感（磨いたものと粗いもの）、素材（ガラスと石）、不透明度と透明度、マッスと空洞、静止と動き。配置も強調をつくります。いちばん高い、中央の、孤立した部分が目を引きます。</p>
      <p>焦点は一つなら明確ですが、いくつも競うと打ち消し合います。鑑賞者に最初に何を見せたいかを決め、あとはすべてそれを支えるようにします。</p>`,
    cam: { target: [ST.emphasis, 0.8, 0], az: -18, el: 38, dist: 42 }, lit: 'focal', look: {}, scene: 'emphasis',
    fig: "二十五個の中の一つの立方体",
  },
  {
    kicker: '2.10', title: "接続", sub: "部分がどう接合し、関係するか",
    body: `
      <p class="lede"><b>つながり</b>は、作品の各部分が互いにどう接合し、関係するかです。物理的には部分が出会う場所で、視覚的には目が結びつける場所です。</p>
      <p>図では、棒と青いブロックが順に四通りの関係になり、赤がつながりを示します。</p>
      <ul>
        ${M.JOINS.map(j => `<li><b>${j.name}</b>: ${j.text}.</li>`).join('')}
      </ul>
      <p>それぞれ言っていることが違います。縁をそろえた隙間は緊張と軽さ、接するのは出会い、貫入は二つの立体を一つにし、橋渡しは、それ自体が意味を持ちうる第三の要素を加えます。</p>
      <p>接合部は作品の一部です。見える溶接、縛り、ピン、スロットは鑑賞者が読み取る決断で、隠された接合は部分が一緒に育ったように見せます。ルーブリックは関連する考えを採点し、‘Visual Relationships: connections between the visual components included in a student’s works of art and design’（CED、ルーブリックの用語）と呼び、その最も強い形を総合（synthesis）と呼んでいます。</p>
      <p>接合部を実際にどう作るか（スロット、タブ、重ね継ぎ、ピン、接着剤、溶接）は第3章にあります。</p>`,
    cam: { target: [ST.connect, 1.6, 0], az: -16, el: 16, dist: 38 }, lit: 'joint', look: {}, scene: 'connect',
    fig: "そろえる、接する、貫入する、橋渡しする",
  },
  {
    kicker: '2.11', title: "並置", sub: "似ていないものを並べる",
    body: `
      <p class="lede"><b>並置</b>は、異なるものを隣に置いて、その違い自体を主題にすることです。それぞれが相手をより見えやすくします。</p>
      <p>図では、赤い立方体が順に次のものの隣に立ちます。</p>
      <ul>
        ${M.PAIRS.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}
      </ul>
      <p>二つの立方体は互いにほとんど何も語りません。柔らかい塊の隣の立方体は硬く見え、塊はより柔らかく見えます。立方体を小さくすると、塊は実際より大きく見えます。</p>
      <p>3-D作品でよくある並置：幾何学的と有機的、粗いと磨いた、重いと軽い、自然のものと製造されたもの、古いと新しい、ファウンド・オブジェと作ったもの、硬い形の中の柔らかい素材。並置は強調の点でコントラストと異なります。コントラストは一つの部分を際立たせ、並置は二つのものを対話させ、意味は組み合わせから生まれます。</p>`,
    cam: { target: [ST.juxta, 1.8, 0], az: -10, el: 12, dist: 38 }, lit: 'geo', look: {}, scene: 'juxta',
    fig: "何が何の隣に立つか",
  },
  {
    kicker: '2.12', title: "ヒエラルキー(階層)", sub: "重要度の順序",
    body: `
      <p class="lede"><b>階層</b>は、部分に順位をつけます。鑑賞者がどれを最初に、二番目に、最後に見るかです。強調は一つの焦点を選び、階層はすべてを順序づけます。</p>
      <p>図では、三つの段階が、目が読む順に立ち上がります。</p>
      <ul>
        ${M.LEVELS.map(l => `<li><b>${l.name}</b> (${l.n}): ${l.text}.</li>`).join('')}
      </ul>
      <p>階層の道具はほかの原則です。スケール（大きいほど上位）、位置（高い、中央、段の上、手前）、コントラスト（赤い立体）、孤立、ディテール（最も手をかけた部分が最上位）。支配的な立体の下の段は、小さな台座と同じように働きます。持ち上げることは、それが大切だと伝えることです。</p>
      <p>作品の階層は、クラスメートに一番目、二番目、三番目にどこを見たかを聞いて確かめます。答えが意図した順でなければ、部分の大きさ、位置、コントラストを変えます。</p>`,
    cam: { target: [ST.hierarchy, 2.0, 0], az: -14, el: 18, dist: 42 }, lit: 'dominant', look: {}, scene: 'hierarchy',
    fig: "支配的、副次的、従属的",
  },
  {
    kicker: '2.13', title: "十三の原則、証拠として", sub: "D行と基準Bが見ているもの",
    body: `
      <p class="lede">原則は、決断のための語彙です。ポートフォリオは、作品の中の視覚的な証拠として、その決断を採点します。</p>
      ${sumTable}
      ${q("Making work that shows visual evidence of skills is a goal of the AP 2-D Art and Design, AP 3-D Art and Design, and AP Drawing portfolios.", 'CED')}
      <p>Sustained InvestigationのD行はセクションの${pc(M.ROW_D.weight)}を占め、次の判定規則を使います。</p>
      ${q("Does the visual evidence include some works with good (proficient) skills? If no, award 1 point. If yes, move to criteria for score point 2. Does the visual evidence include some works with advanced (highly developed) skills? If no, award 2 points. If yes, move to criteria for score point 3. Does the visual evidence across all works include a range of good to advanced skills? If no, award 2 points. If yes, award 3 points.", "CED、Sustained Investigation rubric、D行")}
      <p>図は原則を一つずつ照らします。制作では、作品ごとにいくつか選んで意図的に押し進め、証拠が見えるように作品を撮影します。</p>`,
    cam: { target: [ST.summary, 1.2, 0], az: -8, el: 26, dist: 40 }, lit: 'current', look: {}, scene: 'summary',
    fig: "十三の原則",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const unity = s => M.unityStep(M.U(s, 'unity'));
const rh = s => M.RHYTHMS[M.rhythmAt(s).k];
const k = s => M.scaleK(M.U(s, 'scale'));
const d2 = s => M.mobD(M.U(s, 'mobile'));
const L = s => M.armL(M.U(s, 'tip'));
export const PLATES = {
  plinth0: { text: "台座：作品が立つ地面であり、作品の提示の一部。", facts: () => [["その上の立体", `${M.COMPOSE.parts}`]] },
  col: { text: "柱：いちばん高く、赤く、端にある。大きさ、色、位置による強調。", facts: () => [['principle', 'emphasis']] },
  cubes: { text: "等しい三つの立方体が等しい間隔で：反復と規則的なリズム。", facts: () => [['units', `${M.COMPOSE.cubes}`], ['principle', 'repetition']] },
  plane: { text: "立方体に渡された面が球を支える：構成のバランス。", facts: () => [['principle', 'balance']] },
  ball: { text: "球：直線的な立体の中の丸い立体で、面の端の重り。", facts: () => [['principle', "バランス、コントラスト"]] },
  units: { text: "一つの格子上の九つのユニット。高さと角度は変わるが、格子が崩れるまでは全体をまとめている。", facts: s => [['now', unity(s)], ['units', `${M.UNITY.n}`]] },
  accent: { text: "最も変化したユニット：最も高く、最も回っている。変化がここで最も強い。", facts: () => [['height', `${f1(Math.max(...M.UNITY.h))}（土台${f1(M.UNITY.base)}）`]] },
  caps: { text: "共通の帽子：すべてのユニットが持つ一つの要素。これがあるかぎり、変化したユニットも一つの作品として読める。", facts: s => [['now', unity(s)]] },
  fins: { text: "十二枚のフィン：一つのユニットの反復。高さと間隔がリズムを決める。", facts: s => [['rhythm', rh(s).name], ['', rh(s).text]] },
  beat: { text: "拍：列に沿って進むときの目の位置。", facts: s => [['rhythm', rh(s).name]] },
  intervals: { text: "間隔：ユニットのあいだの空いた空間で、フィンと同じくらいリズムの一部。", facts: s => { const l = M.LAYOUTS[M.rhythmAt(s).k]; return [["最初の隙間", f2(l[1].x - l[0].x)], ["最後の隙間", f2(l[M.FINS - 1].x - l[M.FINS - 2].x)]]; } },
  vane: { text: `羽根：実際の動き。キネティックな作品は物理的に動き、ここでは${M.VANE_T}秒に一回転する。`, facts: () => [["一回転", `${M.VANE_T} s`], ['kind', "実際（キネティック）"]] },
  spiral: { text: "らせん状のスロープ：暗示された動き。何も動かないが、曲線が目を上へ、ぐるりと運ぶ。", facts: () => [['turns', `${M.SPIRAL.turns}`], ['kind', 'implied']] },
  block: { text: "ブロック：一つの幅、四つの高さ。比例は大きさではなく比。", facts: s => [["高さ : 幅", `${f2(M.propAt(s).r)} : 1`]] },
  ref: { text: "同じ幅の立方体：1 : 1の基準。", facts: () => [['ratio', '1 : 1']] },
  maq: { text: "拡大したマケット。長さはk倍、表面積はk²倍、体積と重さはk³倍になる。", facts: s => { const S = M.scaled(k(s)); return [['k', f1(k(s))], ['height', `${f2(S.h)} m`], ['surface', `${f2(S.area)} m²`], ['weight', `${n0(S.kg)} kg`]]; } },
  orig: { text: `マケット：架空の中身の詰まった習作、${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm。`, facts: () => [['height', `${n0(100 * Q.h)} cm`], ['weight', `${Q.kg} kg`]] },
  viewer: { text: "鑑賞者：すべての作品がそれに対して測られる体。", facts: () => [['height', `${M.HUMAN} m`]] },
  forms: { text: "六つの小さな立体が軸のまわりに並び替えられる。", facts: s => [['now', M.BAL[M.balAt(s).k].name]] },
  lead: { text: "最大の立体：最も重く見える部分で、ほかがそれとつり合う。", facts: s => [['now', M.BAL[M.balAt(s).k].name], ['', M.BAL[M.balAt(s).k].text]] },
  axis: { text: "バランスの軸：視覚的な重さがそれを中心につり合う線。", facts: () => [['kinds', "対称、非対称、放射"]] },
  beam: { text: "梁は一つの支点から吊られる。両側のトルクが等しいとき水平になる。", facts: s => [['left', `${n0(M.torque(MB.m1, MB.d1))} g·cm`], ['right', `${n0(M.torque(MB.m2, d2(s)))} g·cm`]] },
  m1: { text: `固定された錘、架空の${MB.m1} g、${MB.d1} cmの位置。`, facts: () => [['torque', `${MB.m1} × ${MB.d1} = ${n0(M.torque(MB.m1, MB.d1))} g·cm`]] },
  m2: { text: "動く錘：軽いので、より遠くに吊らなければならない。", facts: s => [['distance', `${f1(d2(s))} cm`], ['torque', `${n0(M.torque(MB.m2, d2(s)))} g·cm`], ["釣り合う位置", `${n0(M.MOB_BAL)} cm`]] },
  post: { text: "支柱とその土台。土台の縁が、重心が越えてはならない限界。", facts: () => [['post', `${T.post} kg`], ["土台の縁", `中心から${T.edge} cm`]] },
  arm: { text: "腕：外へ伸び、重心も一緒に運ぶ。", facts: s => [['length', `${f1(L(s))} cm`], ['mass', `${f2(T.perCm * L(s))} kg`]] },
  com: { text: "重心とその垂線。土台の上なら作品は立ち、縁を越えると倒れる。", facts: s => [["中心から", `${f1(M.comX(L(s)))} cm`], ['edge', `${T.edge} cm`], ["越えて倒れる", `腕${n0(M.TIP_L)} cm`]] },
  field: { text: "場：同じ立方体、コントラストなし、焦点なし。", facts: () => [['cubes', `${M.FIELD.n * M.FIELD.n}`]] },
  focal: { text: "焦点：一つだけ違う立方体。まず色、次に大きさ、次に形で。", facts: s => [['now', M.emphStep(M.U(s, 'emphasis'))]] },
  partA: { text: "棒：ブロックに出会うために動く部分。", facts: s => [['now', M.JOINS[M.joinAt(s).k].name]] },
  partB: { text: "ブロック：二つ目の部分。", facts: () => [["関係のしかた", `${M.JOINS.length}`]] },
  joint: { text: "つながり：部分が接する、または貫入するところの継ぎ目、橋渡しされるところの架け渡し。", facts: s => [['now', M.JOINS[M.joinAt(s).k].name], ['', M.JOINS[M.joinAt(s).k].text]] },
  geo: { text: "立方体：幾何学的。有機的な塊の隣では、より硬く正確に見える。", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  organic: { text: "有機的な塊：不規則で丸みがあり、立方体の反対。", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  dominant: { text: "支配的な立体：最大、持ち上げられ、中央で、赤い。最初に見える。", facts: () => [['level', "1 / 3"]] },
  subdominant: { text: "副次的な立体：中くらいの大きさで、支配的な立体の隣。二番目に見える。", facts: () => [['level', "3のうち2"], ['forms', `${M.LEVELS[1].n}`]] },
  subordinate: { text: "従属的な立体：小さく、低く、端にある。最後に見える。", facts: () => [['level', "3 / 3"], ['forms', `${M.LEVELS[2].n}`]] },
  pedestals: { text: "CEDの順に並べた十三の原則。", facts: () => [['principles', `${M.PRINCIPLES.length}`]] },
  current: { text: "いま照らされている原則。", facts: s => { const p = M.PRINCIPLES[M.sumAt(s).k]; return [['principle', p.name], ["それは何か", p.gloss], ["3-Dでは", p.how]]; } },
};
