// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course and
// Exam Description, effective Fall 2026), with the spaces its text extraction lost put back.
import * as M from './model.js';
import { ST } from './world.js';

const { pc } = M;
const n0 = n => n.toLocaleString('en-US');
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const EL = M.ELEMENTS, PR = M.PRINCIPLES, F = M.FRAME, SP = M.SPACE, LY = M.LAYER, TX = M.TEX;
const SPACE_MAX = M.voidShare(SP.wMax), RING = M.frameSection(0), BARS = M.frameSection(F.s / 2);
const elTable = `<table class="data"><tr><th></th><th>要素</th><th>図の中では</th></tr>${[
  "台座の上の球", "空間に引かれた針金", "寝かせた平らな正方形", "立てた薄い板", "積み重ねた四枚の板",
  "立方体", "透明な空間を囲む開いた枠", "重くて暗いブロック", "穴を囲む輪", "手で感じられる畝",
  "青い立方体", "明るいものから暗いものへの四段階", "球を隠す板", "球を見せる透明な板", "回る羽根",
].map((d, i) => `<tr><td>${i + 1}</td><td>${EL[i]}</td><td>${d}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第1章", title: "3-Dデザインの要素", sub: "点、線、面、形態、ボリューム、マッス、空間",
    body: `
      <p class="lede">A drawing sits on a flat surface and is seen from one place. A sculpture stands in the same room as you: it has a back, it takes up space, and you have to move to see all of it.</p>
      <p>The CED names the parts of the visual language you are scored on in the 3-D portfolio:</p>
      ${q(`3-Dのスキル：三次元の要素と原則の応用——${M.CED_3D}`, 'CED')}
      <p>Before the semicolon are the <b>elements</b> (${EL.length} of them), the raw parts a work is made of. After it are the <b>principles</b> (${PR.length}), the ways those parts are arranged; they are Chapter 2. Set the list beside the 2-D portfolio's and three elements are new: <b>${M.ADDED.join('</b>, <b>')}</b>. They are what 3-D adds: a form holds space, has weight, and has space around and through it.</p>
      <ul>
        <li><b>In the round</b>: a freestanding work, finished on every side, meant to be walked around.</li>
        <li><b>Relief</b>: forms raised from a background plane, seen from the front. In <b>high relief</b> they stand far out (half a cylinder, half a ball); in <b>low relief</b> (bas-relief) they barely rise.</li>
      </ul>
      <p>In the figure, a viewer (blue) walks all the way round a form in the round, and it changes at every step: the red ring is a hole from the side and a thin edge from the front. The second viewer can only pace in front of the relief. One photograph cannot show a form in the round, which is why the Selected Works asks for two views of each work.</p>`,
    cam: { target: [ST.round - 0.6, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'inround', look: {}, scene: 'round',
    fig: "丸彫りとレリーフ",
  },
  {
    kicker: '1.1', title: "点と線", sub: "実際の線、暗示された線、輪郭線；空間に描く針金",
    body: `
      <p class="lede"><b>点</b>は位置です。線が始まり、止まり、曲がり、ほかの線と交わる場所です。<b>線</b>は動いた点で、3-Dでは実際にある物です。針金、棒、縁、糸などです。</p>
      <ul>
        <li><b>実際の線</b>：曲げた針金、棒、ひも、溶接した棒など、物としての線。長さがあり厚みはほとんどないので、空間を埋めずに示します。</li>
        <li><b>暗示された線</b>：並んだ別々のもの（玉の列、視線、指さす身ぶり）を、鑑賞者の目がつないで見る線。</li>
        <li><b>輪郭線</b>：立体が向こうへ回り込む縁。歩くと動きます。どの方向から見るかで、見える縁は表面の別の部分だからです。</li>
      </ul>
      <p>図では、赤い針金が空間に線を描き、また引っ込みます。赤い点は両端を示します。手前には杭に載った青い玉が${M.LINE.beads}個あり、触れ合っていないのに、上昇する一本の線として読めます。これが暗示された線です。</p>
      <p>アレクサンダー・カルダーは1920年代から1930年代に、空間に描くドローイングと評された針金の人物像をつくりました。1931年にはマルセル・デュシャンが、彼の動く作品を<i>モビール</i>と名づけました。自分の制作では、針金を切らずに一本で曲げて形をつくり、線が読めるように無地の壁の前で撮影してみましょう。</p>`,
    cam: { target: [ST.line, 2.4, 0], az: -10, el: 12, dist: 30 }, lit: 'wire', look: {}, scene: 'line',
    fig: "空間を貫いて描かれた線",
  },
  {
    kicker: '1.2', title: "形と面", sub: "曲げ、折り、スロットを入れた平らな板",
    body: `
      <p class="lede"><b>形</b>は輪郭をもった平らな領域です。正方形、葉っぱ、切り抜きなどです。<b>面</b>は空間の中の平らな表面で、厚紙、板金、合板、紙などでできた形であり、表、裏、縁をもちます。</p>
      <p>平らに寝かせた面一枚は、まだほとんど絵のままです。変化を加えると3-Dになります。</p>
      <ul>
        <li>面を<b>曲げる</b>と、自立して片側に空間を囲みます。</li>
        <li>折り目で<b>折る</b>と、二つの半分が角度をもって出会います。折るたびに縁が生まれ、それが線として読めます。</li>
        <li>二枚の面に<b>スロット</b>を入れる（それぞれ反対側から半分まで切る）と、接着剤なしで十字に組み合わさって立ちます。</li>
      </ul>
      <p>図では、左に曲がった板が立っています。中央では赤い板が折り目に沿って${M.FOLD.max}°まで折れ、また平らに戻ります。右では青い面が白い面に、スロットどうしを合わせて落ちていきます。面の習作（折った紙、スロットを入れた厚紙）は、大きくつくる前に形を試す手早く安い方法です。</p>`,
    cam: { target: [ST.plane, 1.8, 0], az: -20, el: 18, dist: 34 }, lit: 'fold', look: {}, scene: 'plane',
    fig: "曲げ、折り、スロットを入れた面",
  },
  {
    kicker: '1.3', title: "形態とボリューム", sub: "閉じた形態と開いた形態、幾何学的形態と有機的形態",
    body: `
      <p class="lede"><b>形態</b>は高さ、幅、奥行きをもつ三次元のものです。<b>ボリューム</b>は、形態が占める、または囲む空間の量です。</p>
      <ul>
        <li><b>閉じた形態</b>：連続した外側の表面があり、目で中や向こうを見通せないもの（立方体、石）。</li>
        <li><b>開いた形態</b>：空間が中や向こうへ通り抜けるもの。縁、棒、すき間でできています（枠、かご、針金のドローイング）。</li>
        <li><b>幾何学的形態</b>：測れて規則的なもの。立方体、円柱、円錐、球。</li>
        <li><b>有機的形態</b>：成長したもののように不規則でなめらかなもの。小石、骨、貝殻。</li>
      </ul>
      <p>図では、三つの作品が台座の上で回ります。閉じた幾何学的な立方体、閉じた有機的な形態、十二本の縁でできた開いた形態です。三つとも同じ想像上の箱に収まります。赤い空間が開いた形態を満たします。${M.FORM.side} cmの立方体が囲むボリュームは、${M.FORM.side} × ${M.FORM.side} × ${M.FORM.side} = ${n0(M.FORM_VOL)} cm³で、中実でも縁だけでも同じです。ボリュームは決められた空間であり、そのうちどれだけが材料かがマッスで、次のページで扱います。</p>`,
    cam: { target: [ST.form, 2, 0], az: -8, el: 16, dist: 40 }, lit: 'volume', look: {}, scene: 'form',
    fig: "閉じた形態、開いた形態、囲まれたボリューム",
  },
  {
    kicker: '1.4', title: "マッス", sub: "かさ、密度、見た目の重さ",
    body: `
      <p class="lede"><b>マッス</b>は、形態にどれだけ中実の材料があるか、そしてどれだけ重く見えるかというかさのことです。同じボリュームを囲んでいても、マッスが大きく違う作品があります。</p>
      <p>図では、中実のブロック（赤）と枠（青）は外側が同じで、どの辺も${F.s} cmです。切断面が前から奥へ進み、また戻りながら、各深さで中に何があるかを見せます。中実のブロックは全体が材料です。枠は${F.t} cm角の棒十二本で、材料は全部で${n0(M.FRAME_VOL)} cm³、中実の${n0(M.FORM_VOL)} cm³のわずか${pc(M.FRAME_SHARE)}です。面を切ると輪（正方形の${pc(RING)}）が見え、中央を切ると四つの棒の端（${pc(BARS)}）が見えます。</p>
      <ul>
        <li><b>実際の重さ</b>は材料で決まります。同じブロックでも、発泡材、木、ブロンズで違います。</li>
        <li><b>見た目の重さ</b>は目が読み取るものです。暗くて密で閉じた低い形は重く見え、淡くて開いた、持ち上げられた、あるいは穴のあいた形は、実際の重さにかかわらず軽く見えます。</li>
      </ul>
      <p>作品について書くときは、意図したマッスを言葉にしましょう。「ブロック」より「重く感じられる、密で閉じたブロック」のほうが多くを伝えます。</p>`,
    cam: { target: [ST.mass - 0.4, 2, 0], az: -24, el: 18, dist: 30 }, lit: 'solid', look: {}, scene: 'mass',
    fig: "同じボリュームでも違うマッス",
  },
  {
    kicker: '1.5', title: "占める空間と占めない空間", sub: "ポジティブスペースとネガティブスペース、空洞と開口部",
    body: `
      <p class="lede">3-Dの作品には二種類の空間があります。<b>占める空間</b>（ポジティブスペース）は材料がある場所です。<b>占めない空間</b>（ネガティブスペース）は作品のまわり、間、内部を通る空間で、これも作品の一部です。</p>
      <ul>
        <li><b>空洞</b>は形態を貫く開口部で、目が通り抜けて向こうのものが見えます。</li>
        <li>部品の<b>間</b>の空間（ほとんど触れそうな二つの立体）や、作品の<b>まわり</b>の空間（部屋を背景にしたシルエット）も、固い部分と同じように作者が形づくるものです。</li>
      </ul>
      <p>図では、${SP.side} cmのブロックに正方形の空洞が開き、幅${SP.wMax} cmまで広がってまた閉じます。いちばん広いとき、開口部は${SP.wMax} × ${SP.wMax} = ${SP.wMax * SP.wMax} cm²で、正面の${SP.side} × ${SP.side} = ${SP.side * SP.side} cm²のうち、正面の${pc(SPACE_MAX)}が占めない空間、${pc(1 - SPACE_MAX)}が占める空間です。</p>
      <p>1931年にバーバラ・ヘップワースは小さな彫刻に穴をあけました（<i>Pierced Form</i>）。穴のあいた形態は彼女の作品の中心となり、のちにヘンリー・ムーアの作品でも中心となりました。石膏か発泡材のブロックで試してみましょう。開口部を一つ切り、空洞が目の高さに重なる角度から作品を撮影します。</p>`,
    cam: { target: [ST.space, 2.6, 0], az: -16, el: 10, dist: 26 }, lit: 'unoccupied', look: {}, scene: 'space',
    fig: "マッスを貫く空洞",
  },
  {
    kicker: '1.6', title: "層", sub: "積み重ねた断面、重なり合う部分",
    body: `
      <p class="lede"><b>層</b>は、段を重ねてつくる作品の一段です。積んだ厚紙の一枚、レンガの一段、別の板に掛けた板などです。</p>
      <ul>
        <li><b>積み重ねた断面</b>：平らな材料から各断面の輪郭を切り出して積みます。断面の縁が、地図の等高線のように形を段々に上っていきます。</li>
        <li><b>重なり合う層</b>：面や板を前後に置き、鑑賞者が手前のものを通して、またはそれを避けて次のものを見るようにします。</li>
        <li>3Dプリントも、薄い層を一枚ずつ重ねて同じように形をつくります。</li>
      </ul>
      <p>図では、厚さ${LY.th} mmの板${LY.n}枚が一枚ずつ落ち（落ちている間は赤）、高さ${LY.n} × ${LY.th} = ${M.LAYER_H} mmのドームになります。半径は${M.LAYER_R[0]} cmから${M.LAYER_R[LY.n - 1]} cmへ小さくなり、段になった縁が形のつくり方を示します。層は構造であり、同時に見た目でもあります。</p>`,
    cam: { target: [ST.layer, 2, 0], az: -10, el: 18, dist: 26 }, lit: 'layers', look: {}, scene: 'layer',
    fig: "積み重なって形になる層",
  },
  {
    kicker: '1.7', title: "質感", sub: "実際の質感と暗示された質感",
    body: `
      <p class="lede"><b>質感</b>は表面の性質です。ざらざら、なめらか、畝がある、柔らかい、磨かれているなど。</p>
      <ul>
        <li><b>実際の質感</b>は物理的にそこにあり、指先で感じられます（彫った溝、かき目をつけた粘土、織った繊維、さび）。</li>
        <li><b>暗示された質感</b>は見た目だけです。なめらかな表面に絵の具、印刷、釉薬で質感があるように見せたものです。</li>
      </ul>
      <p>図では、同じ幅の二つの表面を針（赤）が進みます。幅${M.TEX_W} mmに畝が${TX.ridges}本あります。左では、本物の${TX.r} mmの畝が針を${TX.r} mm持ち上げてまた落とし、上のトレース（${TX.trace}倍の高さで描画）がすべての凹凸を記録します。右では同じ畝が描かれているだけで、トレースは平らです。指では見つからない質感を、目は読み取ります。</p>
      <p>3-Dの質感は光でも変わります。実際の質感は小さな影を落とすので、質感のある作品は真正面ではなく横から光を当てて撮影しましょう。</p>`,
    cam: { target: [ST.texture, 2, 0], az: -8, el: 24, dist: 28 }, lit: 'actual', look: {}, scene: 'texture',
    fig: "感じられる質感と、見える質感",
  },
  {
    kicker: '1.8', title: "色と明度", sub: "固有色と、光に向かって回る立体の明度",
    body: `
      <p class="lede"><b>色</b>は色相（赤、青）とその強さです。<b>明度</b>は明るさ、暗さの度合いです。3-Dの立体では、明度は塗るだけでなく光がつくります。</p>
      <ul>
        <li><b>固有色</b>：材料や塗料そのものの色。赤い粘土、白い石膏、緑青の銅など。</li>
        <li>光に向いた面は明るく、光に背を向けた面は暗くなります。立体が回ると、固有色は同じまま、それぞれの面があらゆる明度を通ります。</li>
      </ul>
      <p>図では、白い立方体と赤い立方体が、固定された光（青い矢印）の下で一回転します。面Aは最初あなたの方を向いていて、光から${M.faceOff(0)}°、最も明るい明度の${pc(M.faceValue(0))}です。光にまっすぐ向くと最も明るく、背を向けると最も暗くなります。赤い立方体は終始赤いままで、固有色は一つ、明度はさまざまです。奥の明度スケールは、明るいものから暗いものへ四段階で並びます。</p>
      <p>つまり3-Dでの色の選択には、材料自体の色、あとから加える表面（塗料、釉薬、緑青）、そして作品を展示し撮影するときに光がどこに当たるかが含まれます。</p>`,
    cam: { target: [ST.value, 1.8, 1], az: -6, el: 14, dist: 32 }, lit: 'redCube', look: {}, scene: 'value',
    fig: "一つの固有色、さまざまな明度",
  },
  {
    kicker: '1.9', title: "不透明と透明", sub: "表面が隠すもの、見せるもの",
    body: `
      <p class="lede"><b>不透明度</b>は、材料が光と視線をどれだけさえぎるかです。<b>不透明</b>な材料（木、粘土、金属）は向こうを隠します。<b>半透明</b>な材料（すりガラス状のアクリル、薄紙、薄い布）は光を通しますが向こうをぼかします。<b>透明</b>な材料（透明なガラス、透明なアクリル、水）は、向こうまでそのまま見えます。</p>
      <p>図では、箱の壁が完全な不透明から${pc(M.OPA.lo)}の不透明度まで変わり、また戻ります。中の赤い立体は、隠れ、ちらりと見え、はっきり見えるようになります。立体自体は何も変わらず、変わるのは、まわりの表面が何を見せるかだけです。</p>
      <ul>
        <li>透明や半透明の層は、鑑賞者にいくつもの奥行きを一度に見せ、光を通して空間に色をつけます。</li>
        <li>不透明な外皮は内側を秘密にでき、そこに開けた一つの開口部（空洞、窓）が、何が見えるかを決めます。</li>
      </ul>
      <p>半透明の作品を撮影するときは、通り抜ける光が見えるよう、後ろか横から照らしましょう。</p>`,
    cam: { target: [ST.opacity, 2, 0], az: -14, el: 14, dist: 26 }, lit: 'walls', look: {}, scene: 'opacity',
    fig: "不透明から透明へ",
  },
  {
    kicker: '1.10', title: "時間", sub: "動く作品、はかない作品、パフォーマンスの作品；鑑賞者の歩み",
    body: `
      <p class="lede"><b>時間</b>は3-Dの作品がいちばん自然に使う要素です。鑑賞者は時間をかけて作品に出会うからです。</p>
      <ul>
        <li><b>動く（キネティック）</b>作品は、風、水、モーター、手で触れることで動きます。図では、赤い羽根が${M.TIME.vane}秒で一回転します。</li>
        <li><b>はかない（エフェメラル）</b>作品は、変化したり消えたりするようにつくられます。氷、砂、葉、食べ物、雨の中の白墨の線など。図では、氷のかたまりが溶けて${pc(1 - M.TIME.melt)}だけが残ります。アンディ・ゴールズワージーは、溶けたり、風に飛ばされたり、朽ちたりする氷、葉、石の作品を屋外でつくり、その多くは彼の写真としてだけ残ります。</li>
        <li><b>パフォーマンスとインスタレーション</b>は鑑賞者がそこにいる間に展開し、鑑賞者の通り道も作品の一部になります。</li>
        <li>動かない作品でさえ、見るには時間がかかります。丸彫りのまわりを歩くこと（冒頭の図）は、一連の視点の連なりです。</li>
      </ul>
      <p>CEDは、3-Dの作品として動画や映画からの静止画を認めています。動いたり溶けたりする作品では、変化が見える画像を選びましょう。前と後、あるいは動きの二つの時点の作品です。</p>`,
    cam: { target: [ST.time - 0.4, 2.6, 0], az: -8, el: 12, dist: 34 }, lit: 'vane', look: {}, scene: 'time',
    fig: "動く作品、溶ける作品",
  },
  {
    kicker: '1.11', title: "十五の要素すべてと、それが採点される場所", sub: "3-Dスキルの視覚的な裏づけ",
    body: `
      <p class="lede">The ${EL.length} elements the CED lists, each as a small work. In the figure each in turn steps up on a red plinth.</p>
      ${elTable}
      <p>The elements are not a checklist to tick in one work: they are the vocabulary for describing and making decisions. They are scored as visual evidence of 3-D skills, in row D of the Sustained Investigation and criterion B of the Selected Works:</p>
      ${q("初歩的から中程度の2-D/3-D/ドローイングのスキルの視覚的な裏づけ。 · 中程度から良好な2-D/3-D/ドローイングのスキルの視覚的な裏づけ。 · 良好から高度な2-D/3-D/ドローイングのスキルの視覚的な裏づけ。", "Sustained Investigation、行D、得点 1 · 2 · 3")}
      <p>The CED lists what making skilled work includes: selecting specific skills to develop, developing them through practice, experimentation and revision, and identifying them in a work with visual evidence from the work. In practice: name the element you are working on (“the void”, “the layers”), make it visible, and show it in your images.</p>`,
    cam: { target: [ST.sampler, 0.6, 0.4], az: -4, el: 38, dist: 46 }, lit: 'elements', look: {}, scene: 'sampler',
    fig: "十五の要素",
  },
];

const deg = s => Math.round(M.faceAz(M.clk(s, 'value')));
export const PLATES = {
  gallery: { text: "部屋の床。作品は鑑賞者とそれを共有する。", facts: () => [['viewers', '2']] },
  relief: { text: "レリーフ：背景の面から立体を浮き上がらせ、正面から見るためのもの。高肉彫りは大きく突き出し、浅浮き彫りはほとんど盛り上がらない。", facts: () => [["見る方向", "正面"], ['back', "面に付いている"]] },
  inround: { text: "丸彫り：自立し、どの面も仕上げられている。横から見ると輪は穴に、正面から見ると細い縁に見える。", facts: s => [["鑑賞者の位置", `${Math.round(M.viewAz(M.U(s, 'round')))}°`]] },
  viewer: { text: "鑑賞者：一人は丸彫りのまわりをぐるりと歩き、もう一人はレリーフの前を行き来することしかできない。", facts: s => [['walk', `360°のうち${Math.round(M.viewAz(M.U(s, 'round')))}°`], ["1周", `${M.RUN.round} s`]] },
  wire: { text: "実際の線：長さがあり厚みはほとんどない針金で、空間を埋めずに示す。", facts: s => { const l = M.lineU(M.U(s, 'line')); return [['drawn', pc(l.head - l.tail)]]; } },
  points: { text: "点：線が始まる場所と、いま先端がある場所。", facts: () => [['points', '2']] },
  beads: { text: "暗示された線：並んだ別々の玉を、目がつなぐ。", facts: () => [['beads', `${M.LINE.beads}`], ['touching', 'none']] },
  bent: { text: "曲げた面：曲がると自立し、内側に空間を抱える。", facts: () => [['joins', 'none']] },
  fold: { text: "折った面：折り目が一つ、二つの半分が角度をもって出会う。折り目は線として読める。", facts: s => [['fold', `${Math.round(M.foldDeg(M.U(s, 'plane')))}°`], ['most', `${M.FOLD.max}°`]] },
  slot: { text: "スロットを入れた面：それぞれ反対側の縁から半分まで切り、接着剤なしで十字に組み合わさる。", facts: s => [['engaged', pc(M.slotU(M.U(s, 'plane')))]] },
  closed: { text: "閉じた形態：連続した外側の表面がある。立方体は幾何学的、小石のような形は有機的。", facts: () => [['size', `${M.FORM.side} cm`]] },
  frame: { text: "開いた形態：十二本の縁だけで面はなく、空間が通り抜ける。", facts: () => [['edges', '12']] },
  volume: { text: "ボリューム：開いた形態が囲む空間で、中実の立方体と同じ。", facts: s => [['filled', `${n0(Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))))} cm³`], ['whole', `${n0(M.FORM_VOL)} cm³`]] },
  section: { text: "切断面：正面から奥へ進み、その深さで各ブロックの中に何があるかを見せる。", facts: s => { const z = M.cutZ(M.clk(s, 'mass')); return [['depth', `${Math.round(z)} cm`], ['solid', "材料100%"], ['frame', pc(M.frameSection(z))]]; } },
  solid: { text: "中実のブロック：全体が材料。すべてがマッス。", facts: () => [['material', `${n0(M.FORM_VOL)} cm³`]] },
  lattice: { text: "角棒の枠：外側の大きさは同じで、マッスは十分の一。", facts: () => [['bars', `12本、${F.t} cm角`], ['material', `${n0(M.FRAME_VOL)} cm³`], ["中実に対して", pc(M.FRAME_SHARE)]] },
  occupied: { text: "占める空間：ブロックの材料がある場所。", facts: s => [['occupied', pc(1 - M.voidShare(M.voidW(M.U(s, 'space'))))]] },
  unoccupied: { text: "占めない空間：ブロックを貫く空洞。何もないが形態の一部。", facts: s => { const w = M.voidW(M.U(s, 'space')); return [['opening', `${w.toFixed(1)} cm四方`], ["正面に対して", pc(M.voidShare(w))]]; } },
  layers: { text: "層：だんだん小さくなる円に切った板を積む。段になった縁が形のつくり方を示す。", facts: s => { const k = M.layersDown(M.U(s, 'layer')); return [['placed', `${k} of ${LY.n}`], ['height', `${k * LY.th} mm`]]; } },
  stylus: { text: "指先のような針：表面が本当に上がっているところでだけ上がる。上のトレースがその高さを記録する。", facts: s => { const x = M.stylusX(M.clk(s, 'texture')); return [['along', `${Math.round(x)} mm`], ['height', `${M.texH(x).toFixed(1)} mm`]]; } },
  actual: { text: "実際の質感：手で感じられる本物の畝。", facts: () => [['ridges', `${TX.ridges}`], ['each', `高さ${TX.r} mm`]] },
  implied: { text: "暗示された質感：同じ畝が描かれているだけで、表面はなめらか。", facts: () => [['height', "0 mm"]] },
  scale: { text: "明度スケール：明るいものから暗いものへの四段階。", facts: () => [['steps', '4']] },
  whiteCube: { text: "白い立方体：色相がないので、回ると明度だけが変わる。", facts: s => [['turned', `${deg(s)}°`], ["面A", pc(M.faceValue(deg(s)))]] },
  redCube: { text: "赤い立方体：固有色はどの面も赤。光に向いたり背を向けたりするにつれて、各面の明度が変わる。", facts: s => [['turned', `${deg(s)}°`], ["面Aの光との角度", `${M.faceOff(deg(s))}°`], ["面Aの明度", pc(M.faceValue(deg(s)))]] },
  light: { text: "光：左前方で固定。各面は、光にどれだけまっすぐ向くかで照らされる。", facts: () => [['moves', 'never']] },
  inner: { text: "中の立体：決して変わらない。変わるのはまわりの壁だけ。", facts: () => [['parts', "円柱と球"]] },
  walls: { text: "壁：一つの材料で、不透明度が不透明から半透明、ほぼ透明へと変わる。", facts: s => { const o = M.wallOpacity(M.clk(s, 'opacity')); return [['opacity', pc(o)], ['', M.opaWord(o)]]; } },
  vane: { text: "動く（キネティック）作品：軸の上で回る羽根。", facts: () => [["一回転", `${M.TIME.vane} s`]] },
  ice: { text: "はかない（エフェメラル）作品：受け皿の上で溶けていく氷のかたまり。", facts: s => [['left', pc(M.iceLeft(M.U(s, 'time')))]] },
  elements: { text: 'The fifteen elements, in the CED’s order, each as a small work.', facts: s => [['now', `${M.sampleAt(s) + 1}. ${EL[M.sampleAt(s)]}`]] },
};
