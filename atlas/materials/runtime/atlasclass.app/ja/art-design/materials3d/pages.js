// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design CED's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = M.pc;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const fam = k => M.FAMILIES.find(f => f.key === k);
const famTable = `<table class="data"><tr><th>工程</th><th>することは</th></tr>${M.FAMILIES.map(f => `<tr><td>${f.name}</td><td>${f.verb}: ${f.what}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>接合</th><th>何で保持するか</th><th>外せるか</th></tr>${M.JOINTS.map(j => `<tr><td>${j.name}</td><td>${j.holds}</td><td>${j.apart === null ? 'depends' : j.apart ? 'yes' : 'no'}</td></tr>`).join('')}</table>`;
const handTable = `<table class="data"><tr><th>方法</th><th>やり方</th></tr>${M.HAND.map(h => `<tr><td>${h.name}</td><td>${h.how}</td></tr>`).join('')}</table>`;
const fireTable = `<table class="data"><tr><th>段階</th><th>粘土の状態</th></tr>${M.FIRE_STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);

export const PAGES = [
  {
    kicker: "第3章", title: "材料と技法", sub: "塑造、彫刻、鋳造、構成",
    body: `
      <p class="lede">どの立体作品も、何かでつくられ、何らかの方法でつくられ、何かについてつくられています。CEDはこの3つの要素を挙げ、ポートフォリオのすべてのページで使います。</p>
      ${q(`${M.EK.materials} ${M.EK.processes} ${M.EK.ideas}`, 'CED')}
      <p>図では、4つの制作台が1つの形を4通りの方法でつくります。彫刻の工程のほとんどは、この系統のどれかに属するか、それらを組み合わせたものです。</p>
      ${famTable}
      <p>ポートフォリオはほぼどんな素材も受け付けます。「Figurative or nonfigurative sculpture, architectural models, metal work, ceramics, glasswork, installation, performance, assemblage, and 3-D fabric/fiber arts are among the possibilities for submission.」この章では制作台ごとに、各工程が素材に何をするか、立体に何ができるようになるか、そしてSelected Worksの各画像で求められる記入欄、<b>素材</b>(${M.SW.materials} 文字)と<b>工程</b>(${M.SW.processes})で、どう正確に名づけるかを見ていきます。</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 24, dist: 96 }, lit: 'cast', look: {}, scene: 'four',
    fig: "形をつくる4つの方法",
  },
  {
    kicker: '3.1', title: "付加: 塑造", sub: "やわらかい素材から形を盛り上げる",
    body: `
      <p class="lede"><b>付加</b>の工程は、素材を足して形をつくります。粘土を押し付ける、蝋を盛る、積む、重ねるなどです。</p>
      <p>図では、${M.ADD.n} 個の粘土の塊が足元から上へ輪になって1つずつ押し付けられ、塊に合わさるときに少しずつ平らにされます。これが<b>塑造</b>で、やわらかく可塑性のある素材を手と道具(ループ、へら、木製の塑造用具)で扱います。</p>
      <ul>
        <li><b>塑造の素材</b>: 水性粘土、乾かない油粘土(プラスティシン)、蝋、張り子、構造の上に盛った石こう。</li>
        <li><b>選ぶ理由</b>: いつでも足せて、取り戻せて、考えを変えられます。塑造は試行と修正に向いていて、形を何度も押し、切り、つくり直せます。</li>
        <li><b>残るもの</b>: 道具の跡や指紋は実際の質感です。意図して残すか、なめらかにします。</li>
      </ul>
      <p>塑造は別の工程の最初の段階になることも多く、粘土の原型は型の<b>陽型</b>(後の鋳造を参照)や、別の素材でつくる大きな作品のマケット(小さな習作)になります。</p>`,
    cam: { target: [ST.add, 1.6, 0], az: -14, el: 16, dist: 24 }, lit: 'lumps', look: {}, scene: 'add',
    fig: "塊ごとに盛り上げる",
  },
  {
    kicker: '3.2', title: "除去: 彫る", sub: "形が残るまで素材を取り除く",
    body: `
      <p class="lede"><b>除去</b>の工程は、素材を取り去って形をつくります。石や木を彫る、発泡材を切る、やすりをかける、研ぐ、磨くなどです。</p>
      <p>図では、${M.BLOCK_N} 個の立方体のブロックが石を表します。彫る人は外側から内側へ進め、削りくず(赤)が落ちていきます。形とは残ったもので、${M.KEPT} 個の立方体です。${M.BLOCK_N} 個のうち ${M.REMOVED} 個、ブロックの ${pc(M.REMOVED_SHARE)} が床に落ちます。</p>
      <ul>
        <li><b>彫る素材</b>: 凍石、アラバスター、石灰岩、大理石、木、石こうのブロック、発泡材、硬い蝋。</li>
        <li><b>やり直しはききません。</b>切った跡は消えないので、彫る人は計画します。ブロックのすべての面にデッサンを描き、手本にする模型をつくり、細部の前に大きな量塊を荒彫りします。</li>
        <li><b>ブロックが形を制限します。</b>形はブロックより大きくできず、突き出た細い部分は折れやすいので、彫った作品は引き締まった量塊になりがちです。</li>
        <li><b>機械でも彫れます</b>: CNCルーターやフライス盤は、コンピューターの経路に沿って素材を除きます。これも除去です。</li>
      </ul>
      <p>2つの制作台を比べましょう。塑造は修正に向き、彫刻は計画に報います。どちらもSustained Investigationで、実践、試行、修正を示せます。彫刻では、端材のブロックでの試しや、切る前のデッサンで示します。</p>`,
    cam: { target: [ST.carve, 1.6, 0], az: -14, el: 16, dist: 26 }, lit: 'chips', look: {}, scene: 'carve',
    fig: "形ではないものすべて",
  },
  {
    kicker: '3.3', title: "構成と組み立て", sub: "部品の接合: ほぞ、ツメ、重ね、ピン、接着、溶接",
    body: `
      <p class="lede"><b>Construction</b> makes a form from separate parts joined together: cardboard planes, wood, wire, sheet metal, found things. How the parts join is part of the work: <b>connection</b> is one of the 3-D principles the CED lists.</p>
      <p>In the figure, six joints close and open on one bench. Red marks what does the joining.</p>
      ${jointTable}
      <ul>
        <li><b>Interlocking joints</b> (slot, tab) need no fasteners or glue, so planes can be assembled flat and taken apart again. Cardboard and laser-cut sheets often use them.</li>
        <li><b>Fastened joints</b> (pins, dowels, rivets, screws, bolts) can hold moving parts: in the figure, the upper bar can still swing on its pin.</li>
        <li><b>Bonded joints</b> (glue, welding, soldering) are permanent. Welding melts metal so the two parts fuse into one; it needs training and supervision.</li>
      </ul>
      <p>A joint can be hidden or shown. Exposed bolts, stitched seams or a visible weld bead are choices a viewer reads, and worth naming in the processes field.</p>`,
    cam: { target: [ST.joints, 0.9, 0], az: -10, el: 30, dist: 40 }, lit: 'slot', look: {}, scene: 'joints',
    fig: "2つの部品をつなぐ6つの方法",
  },
  {
    kicker: '3.4', title: "鋳造と型", sub: "陽型、陰型、流し込み、鋳造した像",
    body: `
      <p class="lede"><b>鋳造</b>は、形を新しい素材で複製します。原型のまわりに型をつくり、流し込んだ液体が原型の形に固まります。</p>
      <p>図では、粘土の<b>陽型</b>(原型)が台の上に立っています。2つの型(青)が原型を囲んでできます。この型が<b>陰型</b>で、形の形をしたくぼみです。型が開き、原型が取り出されて脇に置かれ、型は空のくぼみのまま再び閉じます。液体の素材が流し込まれ(赤)、固まって、型が開くと<b>鋳造した像</b>が現れます。</p>
      <ul>
        <li><b>型の素材</b>: 石こう、シリコーンゴム、アルギン酸塩。金属には耐熱性の鋳物砂や石こう系鋳型材。</li>
        <li><b>鋳造の素材</b>: 石こう、コンクリート、樹脂、蝋、スリップ(液状の粘土)、鋳造所で溶かして流すブロンズやアルミニウムなどの金属。</li>
        <li><b>2つ割りの型</b>なら、曲線のある形を型を壊さずに取り出せます。深いアンダーカットのある形には、さらに多くの型か、柔軟な型が必要です。</li>
        <li><b>1つの型から多くの像</b>: 繰り返し使える型で、複製のエディションや、組み立てる同じ単位の組をつくれます。</li>
        <li><b>ロストワックス鋳造</b>: 蝋の陽型を鋳型材で覆い、蝋を溶かし出し、溶けた金属が残った空間を満たします。</li>
      </ul>
      <p>鋳造は、ある素材を別の素材に変えます。アイデアはその変化に宿ることがあります(やわらかいものを硬く鋳造する、溶ける氷で鋳造した物体など)。</p>`,
    cam: { target: [ST.cast - 1.6, 2.2, 0.6], az: -8, el: 14, dist: 40 }, lit: 'cast', look: {}, scene: 'cast',
    fig: "陽型、陰型、鋳造した像",
  },
  {
    kicker: '3.5', title: "芯材と構造", sub: "量塊を支えるもの",
    body: `
      <p class="lede"><b>芯材</b>は内側の骨組みで、たいてい土台に立てた針金、棒、木で、塑造の間やわらかい素材を支えます。</p>
      <p>図では、針金(赤)が土台から立ち上がり、形が伸びるところで枝分かれし、針金が埋まるまで粘土(透けて描かれています)が押し付けられます。針金がなければ、伸びた腕は自重でたれたり折れたりします。</p>
      <ul>
        <li><b>量塊には支えが必要です。</b>やわらかい素材は自分だけでは短い張り出ししか保てません。芯材があれば、形は伸び、傾き、細い一点でバランスをとれます。</li>
        <li><b>芯材の素材</b>: アルミ製の芯材用針金(やわらかく曲げやすい)、鉄の棒、木、金網、内側のかさ増しと素材節約のための丸めた新聞紙やアルミホイル。</li>
        <li><b>焼成する粘土</b>は、金属の芯材を中に入れたままにできません。中空につくるか、取り外せる芯材でつくり、粘土が乾く前に抜きます。</li>
        <li><b>芯材のない構造</b>: 形そのものの形で立たせられます。折り目やリブが面を固くし、広い底が重心を下げ、三角形が枠のゆがみを防ぎます。</li>
      </ul>
      <p>構造はそれ自体が3Dの技能です。CEDの要素には<b>マッス</b>と<b>占める空間/占めない空間</b>があり、空間に張り出す形は、解くべき構造の問題です。</p>`,
    cam: { target: [ST.armature, 2.2, 0], az: -16, el: 12, dist: 26 }, lit: 'armature', look: {}, scene: 'armature',
    fig: "粘土のための骨組み",
  },
  {
    kicker: '3.6', title: "陶芸: 粘土でつくる", sub: "つまみ、紐づくり、板づくり、ろくろ",
    body: `
      <p class="lede">陶芸は粘土を成形し、焼いて永久のものにします。形をつくる4つの方法があります。</p>
      ${handTable}
      <p>図では、${M.COIL.n} 本の紐が回転台の上に積まれ、広がってからすぼまって壺の形になり、内も外もなめらかに1つの壁にならされます。紐づくりの壁は、ならさずに、紐を質感やリズムとして見せることもできます。</p>
      <ul>
        <li><b>粘土と粘土をつなぐ</b>: 両方の面に傷をつけ(ひっかく)、スリップ(水でゆるめた粘土)を塗って、押し合わせます。傷をつけずスリップを塗らない接合は、粘土が乾くときにひび割れがちです。</li>
        <li><b>革硬(かわかた)</b>: 一部乾いた粘土。形を保てるほど硬く、まだ彫る、削る、つなぐことができます。</li>
        <li><b>荒練り(菊練り)</b>は、つくる前に粘土を均一にこね、気泡を抜きます。</li>
        <li><b>均一な壁</b>: 厚い部分と薄い部分は乾き方も焼け方も違うので、塊は焼く前に均一な厚さにくり抜きます。</li>
      </ul>
      <p>陶芸は工程を組み合わせます。挽いた形を切る、変形させる、彫る、板で足す、他の形と組み立てる、といったことができます。</p>`,
    cam: { target: [ST.coil, 2.3, 0], az: -12, el: 20, dist: 26 }, lit: 'coils', look: {}, scene: 'coil',
    fig: "紐づくりの壺",
  },
  {
    kicker: '3.7', title: "陶芸: 乾燥、焼成、収縮", sub: "生地、素焼き、釉薬、すべての長さが縮む",
    body: `
      <p class="lede">粘土は乾くときと焼くときに縮むので、作品は窯から、つくったときより小さくなって出てきます。</p>
      ${fireTable}
      <p>図では、1つの壺が4つの段階をすべて通り、そばにつくったときの大きさのうすい輪郭が示されます。壺はあらゆる方向に<b>${pc(M.SHRINK)}</b>縮みます。${pc(M.SHRINK)}は炻器(せっき)粘土の一般的な合計値です。粘土の種類ごとに値が異なり、販売元が示していて、粘土と焼成温度によって変わります。</p>
      <ul>
        <li><b>すべての長さ</b>は 1 − ${M.SHRINK} = ${M.LIN} 倍になります。高さ ${M.POT.h} in につくった壺は ${f1(M.POT_FIRED)} in で出てきます。</li>
        <li><b>体積</b>は3乗で変わります。${M.LIN}<sup>3</sup> = ${f2(M.VOL)} なので、壺の容量はおよそ ${pc(M.VOL_LOSS)} 減ります。</li>
        <li><b>大きさを合わせるには</b>割ります。仕上がりを ${M.TARGET} in にするには、湿った状態で ${M.TARGET} ÷ ${M.LIN} = ${f2(M.MAKE_AT)} in の高さにつくります。(${M.TARGET} × ${1 + M.SHRINK} ではありません。それだと湿った状態で ${f1(M.TARGET * (1 + M.SHRINK))} in になり、焼成後は ${M.TARGET} in 未満の壺になります。)</li>
      </ul>
      <p>ポートフォリオの寸法(高さ × 幅 × 奥行き、インチ)は、焼成後の完成した作品のものです。</p>`,
    cam: { target: [ST.fire, 2.0, 0], az: -10, el: 12, dist: 26 }, lit: 'pot', look: {}, scene: 'fire',
    fig: "すべての長さが縮む",
  },
  {
    kicker: '3.8', title: "ファイバーとソフトスカルプチャー", sub: "織る、結ぶ、縫う、詰める",
    body: `
      <p class="lede">ファイバーの工程は、糸、毛糸、布、ロープ、紙、フェルトなど、柔軟で、垂れ、掛かり、折れ、伸びる素材から形をつくります。</p>
      <p>図では、枠織機が ${M.WEAVE.warp} 本の<b>縦糸</b>をぴんと張っています(青)。<b>横糸</b>(赤)は1段ずつそれらを横切り、1本の上、次の下を通ります。新しい段は前の段が上を通ったところを下に通り、これで布が固定されます。${M.WEAVE.rows} 段で織りの帯ができます。</p>
      <ul>
        <li><b>ファイバーの工程</b>: 織る、結ぶ・マクラメ、編む・かぎ針、フェルト、巻く・かごづくり、縫う、キルト、染める。</li>
        <li><b>ソフトスカルプチャー</b>は布を縫って形にし、詰め物(綿、発泡材、砂)を入れます。形は吊るし方、積み方、扱い方によって変わります。</li>
        <li><b>ファイバーが見せる要素</b>: 実際の<b>質感</b>、<b>層</b>、<b>不透明度と透明度</b>(粗い織りは光を通す)、空間の中の<b>線</b>(糸は線)、そして動いたり垂れたりするときの<b>時間</b>。</li>
      </ul>
      <p>CEDは、提出できるものの中に「3-D fabric/fiber arts」を挙げています。重力はファイバーアーティストの芯材です。やわらかい形がどう掛かるかは決定の1つなので、意図した掛かり方で撮影してください。</p>`,
    cam: { target: [ST.fiber, 2.9, 0], az: -10, el: 8, dist: 30 }, lit: 'weft', look: {}, scene: 'fiber',
    fig: "上、下",
  },
  {
    kicker: '3.9', title: "拾い物とアッサンブラージュ", sub: "日用品が作品になる",
    body: `
      <p class="lede"><b>アッサンブラージュ</b>は拾い物、つまり芸術としてつくられたのではないものを集めて接合し、新しい形にした3D作品です。</p>
      ${q("従来、芸術やデザインの制作に使われてきたものを超えて素材・工程・アイデアを探究すると、考え方やつくり方の可能性が広がります。多様な思想家やつくり手が使う素材・工程・アイデアを調べることは、芸術家やデザイナーの選択に役立ちます。", 'CED')}
      <p>図では、${M.FOUND.length} 個の物が床に散らばっています(木箱の板、ブリキ缶、ふた、ボール、パイプの切れ端、漏斗、ゴムの輪)。順に台座に浮かび上がって積み重なり、まとまった形になり、赤い針金が接合部を縛ります。</p>
      <ul>
        <li><b>拾い物は意味を連れてきます</b>: 何に使われていたか、どこから来たか、どれほど使い込まれているか。その履歴がアイデアの一部になります。</li>
        <li><b>変容こそが核心です。</b>選ぶ、切る、組み合わせる、接合する、塗る、置くことで、物が作品になります。工程の欄には、物に何をしたかを書いてください。</li>
        <li><b>他人の作品は拾い物ではありません。</b>既存の写真、画像、作品を使う場合は出典を示し、「[e]xtend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.」としなければなりません。</li>
      </ul>`,
    cam: { target: [ST.found, 1.8, 0], az: -10, el: 16, dist: 38 }, lit: 'objects', look: {}, scene: 'found',
    fig: "拾って、組み立てる",
  },
  {
    kicker: '3.10', title: "デジタル・ファブリケーション", sub: "3Dプリント、レーザーカット、Digital Toolsの欄",
    body: `
      <p class="lede">デジタル・ファブリケーションは、コンピューターのファイルから物理的な形をつくります。付加(3Dプリンター)でも除去(レーザーカッター、CNCルーター)でもありえます。</p>
      <p>図では、プリンターのノズル(青)が溶けたプラスチックで各層の輪郭をなぞり、形は1層ずつ立ち上がります。一般的な層の厚さ ${M.PRINT.layer} mm では、高さ ${M.PRINT.h} mm の造形物は ${M.PRINT.h} ÷ ${M.PRINT.layer} = ${M.LAYERS} 層、${M.PRINT.fine} mm では ${M.LAYERS_FINE} 層です。層が細かいほど段差は目立ちませんが、時間がかかります。図は ${M.PRINT.drawn} 枚のスライスを描き、それぞれが ${M.PER_DRAWN} 層を表します。</p>
      <ul>
        <li><b>3Dプリント</b>(ここではフィラメント方式)はPLAなどのプラスチックを溶かして層を積みます。層の線は質感として残すことも、削ることも、塗りつぶすこともできます。</li>
        <li><b>レーザーカット</b>は平らな板(段ボール、合板、アクリル)を描いた線に沿って切ります。部品はその後、よくほぞやツメの接合で組み立てます。</li>
        <li><b>ファイルは作品ではありません。</b>ポートフォリオでは、あなたがつくって撮影したもの、つまりモデリングの判断、試し、組み立て、仕上げが評価されます。</li>
      </ul>
      <p>すべての画像に<b>Digital Tools</b>の欄(${M.SW.digital} 文字、両方のセクションにあり)があります。ソフトウェアと機械の名前、それらで何をしたかを書いてください(「modeled in CAD software; printed in PLA at ${M.PRINT.layer} mm layers; sanded and painted by hand」)。ルーブリックの用語では、AIは素材ではありません。「AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.」</p>`,
    cam: { target: [ST.print, 1.8, 0], az: -12, el: 18, dist: 24 }, lit: 'layers', look: {}, scene: 'print',
    fig: "1層ずつ",
  },
  {
    kicker: '3.11', title: "本来の属性と解釈される属性", sub: "素材が何であるか、そして何を意味するか",
    body: `
      <p class="lede">素材を選ぶことは、2つのことを同時に選ぶことです。物理的な性質と、連想されるものです。</p>
      ${q("探究する素材・工程・アイデアを選ぶことは、経験、興味、素材や道具が手に入るかどうかに基づく意図的なものでありえます。選択は、試行と発見に開かれた自発的なものでも、問い、仮説、目標に焦点を当てた戦略的なものでもありえます。芸術家やデザイナーは、本来の(観察できる、物理的な)属性と、解釈される(芸術家/デザイナーや鑑賞者の個人的・文化的な視点を含む、文脈で決まる)属性を考慮します。", 'CED')}
      <p>図では、風化した1本の梁(赤)が、積まれた角材から、ラベルカードのついた台座へ移ります。その<b>本来の</b>属性はそのまま持ち運ばれます: ${M.INHERENT.join(', ')}。変わるのは読まれ方(青)で、積まれた中では材木、台座の上では彫刻です。文脈が<b>解釈される</b>属性を変えたのです。</p>
      <ul>
        <li><b>本来の属性</b>(観察できる、物理的なもの): 重さ、硬さ、柔軟性、透明度、色、表面、切断や溶接のしやすさ。</li>
        <li><b>解釈される属性</b>(文脈で決まるもの): 素材が何と結びつくか、その歴史、費用、文化や鑑賞者にとっての意味。鋼は産業、金は富、子どもの毛布は安らぎとして読まれることがあります。</li>
      </ul>
      ${q("探究する要素を1つ選ぶと、他の要素についての問いが生まれることがあります。たとえば、探究する素材を選ぶと、工程についての問い(その素材はどう使えるか?)や、アイデアについての問い(その素材にはどんな概念や含意が結びついているか?)につながることがあります。", 'CED')}`,
    cam: { target: [ST.attr, 1.8, 0], az: -8, el: 12, dist: 38 }, lit: 'beam', look: {}, scene: 'attr',
    fig: "同じ梁、2通りの読み方",
  },
  {
    kicker: '3.12', title: "関連なし、関連あり、統合", sub: "素材・工程・アイデアがどう結びつくか",
    body: `
      <p class="lede">ポートフォリオの両セクションの目標は<b>統合</b>、つまり素材、工程、アイデアが1つの決定になっている作品です。</p>
      ${q("芸術作品やデザイン作品をつくるために使う素材・工程・アイデアは、作品の中で視覚的に関連がなかったり、つながっていなかったりすることがあります。関連していたり、つながっていたりすることも、統合されていることもあります。芸術作品やデザイン作品の素材・工程・アイデアの統合は、これらの要素が一体化や融合している視覚的な証拠によって示されます。", 'CED')}
      <p>図では、3つの要素が1つの土台の上で離れた状態から始まります。素材(立方体)、工程(青い支柱)、アイデア(赤い球)です。関連なしでは、ただ並んでいるだけです。関連ありでは、線で結ばれます。統合では、1つの形に溶け合い、どれかを取り去れば他も変わってしまいます。</p>
      <p>ルーブリックの用語は、統合を「the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result」と定義します。Selected Worksのルーブリックでは、基準Cは次のとおりです。</p>
      <table class="data"><tr><th>得点</th><th>素材・工程・アイデアの視覚的な関係</th></tr>${M.RUBRIC_C.map((t, i) => `<tr><td>${i + 1}</td><td>${t}</td></tr>`).join('')}</table>
      <p>仮の例: 干ばつをテーマに、焼かずに乾くにまかせてひび割れさせた粘土でつくった作品。素材(生の粘土)、工程(焼かずに乾燥させる)、アイデア(干ばつ)が1つのものになっています。同じアイデアを発泡材で彫って茶色に塗っても、関連ありにとどまります。</p>`,
    cam: { target: [ST.synth, 1.4, 0], az: -10, el: 14, dist: 30 }, lit: 'links', look: {}, scene: 'synth',
    fig: "3つの要素、1つの形",
  },
  {
    kicker: '3.13', title: "素材と工程の書き方", sub: "具体的な言葉、文字数の制限内で、まとめ",
    body: `
      <p class="lede">The written fields are scored with the images, so the words have to match what the work shows.</p>
      <p>The CED: “When identifying materials, processes, and ideas of a work of art or design in writing, it is important to:”</p>
      <ul><li>“Begin by carefully and methodically observing the work of art or design”</li><li>“Consider which components are used, as well as why and how they are used”</li><li>“Use clear, concise words to provide essential information about materials, processes, and ideas”</li></ul>
      <table class="data"><tr><th>field (characters, with spaces)</th><th>Selected Works</th><th>Sustained Investigation</th></tr>
        <tr><td>Materials</td><td>${M.SW.materials}</td><td>${M.SI.materials}</td></tr><tr><td>Processes</td><td>${M.SW.processes}</td><td>${M.SI.processes}</td></tr>
        <tr><td>Digital Tools</td><td>${M.SW.digital}</td><td>${M.SI.digital}</td></tr><tr><td>Ideas visually evident</td><td>${M.SW.ideas}</td><td>(in the two prompts)</td></tr></table>
      <ul>
        <li><b>Specific beats general</b>: “reclaimed cedar fence boards, steel wire” says more than “wood”; “coil-built, scored and slipped, pit-fired” says more than “ceramics”.</li>
        <li><b>Name the family and the step</b>: modeled, carved, cast (and in what mold), constructed (with what joint), fired (how).</li>
      </ul>
      <p>The chapter in one line each: modeling <b>adds</b>, carving <b>removes</b>, casting <b>replaces</b>, construction <b>joins</b>. Armatures hold mass up; clay shrinks (${pc(M.SHRINK)} is a typical total); fiber hangs; found objects bring their history; digital tools go in their own field. Choose for inherent and interpreted attributes, and aim for a work where material, process and idea are synthesized.</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 26, dist: 98 }, lit: 'form', look: {}, scene: 'four',
    fig: "足す、取り除く、置き換える、接合する",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const J = k => M.JOINTS.find(j => j.key === k);
const jf = k => () => [["保持するもの", J(k).holds], ["外せる", J(k).apart === null ? "固定のしかたによる" : J(k).apart ? 'yes' : 'no']];
export const PLATES = {
  addbase: { text: "塑造台: 回転台なので、形をあらゆる側面から扱える。", facts: () => [['process', fam('add').name]] },
  lumps: { text: "塑造は付加の工程: やわらかい素材を押し付け、手で整える。", facts: s => [["塊を付ける", `${M.addCount(M.U(s, 'add'))} of ${M.ADD.n}`], ["修正できる", "はい: 足す、取る、形を変える"]] },
  carvebase: { text: "彫刻台。", facts: () => [['process', fam('carve').name]] },
  form: { text: "形: 彫る人が残すもの。ずっとブロックの中にあった。", facts: () => [['kept', `${M.BLOCK_N} 個のうち ${M.KEPT} 個の立方体`]] },
  block: { text: "彫る前のブロック: 形がなりうる最大。", facts: () => [['cubes', `${M.BLOCK_N} (${M.CARVE.nx} × ${M.CARVE.ny} × ${M.CARVE.nz})`]] },
  chips: { text: "除去: 素材を外側から内側へ取り除く。切った跡は戻せない。", facts: s => [['removed', `${M.carvedNow(M.U(s, 'carve'))} of ${M.REMOVED}`], ["ブロックに対する割合", pc(M.REMOVED_SHARE)]] },
  castbase: { text: "鋳造台。", facts: () => [['process', fam('cast').name]] },
  positive: { text: "陽型: 原型となる形。ここでは粘土で塑造した。型はそのまわりにつくる。", facts: () => [["別名", "原型、パターン"]] },
  mold: { text: "型、陰型: 陽型の形をしたくぼみ。開けるように2つ割り。", facts: () => [["型の素材", "石こう、シリコーンゴム、アルギン酸塩"]] },
  cast: { text: "鋳造した像: 新しい素材でできた、もう1つの陽型。", facts: s => [['now', M.castStep(M.U(s, 'cast'))], ["鋳造の素材", "石こう、樹脂、コンクリート、蝋、スリップ、金属"]] },
  jointbase: { text: "1つの作業台に6つの接合。赤は接合をはたらかせる部分。", facts: () => [['joints', M.JOINTS.map(j => j.name.toLowerCase()).join(', ')]] },
  slot: { text: "ほぞ接合: 2つの切れ込みがかみ合う。接着剤は不要。", facts: jf('slot') },
  tab: { text: "ツメ接合: 舌状の部分を切れ込みに通して平らに折る。", facts: jf('tab') },
  lap: { text: "重ね接合: 2つの部品を重ね、その重なりを固定する。", facts: jf('lap') },
  pin: { text: "ピン接合: 両方の部品を貫く丸棒、リベット、ボルト。回転できるようにもできる。", facts: jf('pin') },
  glue: { text: "接着接合: 接着剤の層が面を結ぶ。", facts: jf('glue') },
  weld: { text: "溶接: 継ぎ目で金属を溶かし、部品を融合させる。", facts: jf('weld') },
  armbase: { text: "芯材を固定する土台。", facts: () => [['often', "パイプや支柱つきの合板"]] },
  armature: { text: "芯材: 張り出す部分で粘土を支える針金の骨組み。", facts: s => [['now', M.armStep(M.U(s, 'armature'))], ['materials', "芯材用針金、棒、木、アルミホイル、金網"]] },
  clay: { text: "粘土は針金が見えるよう透けて描かれている。その量塊を芯材が支える。", facts: () => [['lumps', `${M.ARM.lumps}`]] },
  bat: { text: "回転台: 手で回して、壺のまわり全体を扱う。", facts: () => [['not', "ろくろ(電動ではなく、挽かない)"]] },
  coils: { text: "紐: 粘土のひもを積み、傷をつけ、スリップを塗って接合する。", facts: s => [['coils', `${M.coilCount(M.U(s, 'coil'))} of ${M.COIL.n}`]] },
  wall: { text: "紐を内も外もならして1つの壁にする。", facts: () => [['methods', M.HAND.map(h => h.name.toLowerCase()).join(', ')]] },
  shelf: { text: "窯の棚。", facts: () => [['firings', "素焼き、そして釉薬"]] },
  pot: { text: "1つの壺の4つの段階。すべての長さが縮む。ここの合計は一般的な値で、決まりではない。", facts: s => { const st = M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))]; return [['stage', st.name], ['', st.what], ['made', `${M.POT.h} in`], ['fired', `${f1(M.POT_FIRED)} in(${pc(M.SHRINK)} 小さい)`]]; } },
  ghost: { text: "比較のための、つくったときの壺の輪郭。", facts: () => [["焼成後の体積", `元の ${pc(M.VOL)}`]] },
  kiln: { text: "素焼きと釉薬焼成のための窯。", facts: () => [['bisque', "硬く、多孔質"], ['glaze', "ガラス質の層、最終的な大きさ"]] },
  loom: { text: "枠織機: 横糸を織る間、縦糸をぴんと張って保つ。", facts: () => [["縦糸", `${M.WEAVE.warp}`]] },
  warp: { text: "縦糸: 織機に縦方向に張られた糸。", facts: () => [['threads', `${M.WEAVE.warp}`]] },
  weft: { text: "横糸: 縦糸を横切り、1本の上、次の下を通り、段ごとに交互にする。", facts: s => [['rows', `${M.rowsNow(M.U(s, 'fiber'))} of ${M.WEAVE.rows}`]] },
  foundfloor: { text: "工房の床。物が集められた場所。", facts: () => [['objects', `${M.FOUND.length}`]] },
  foundplinth: { text: "アッサンブラージュを組み立てる台座。", facts: () => [['', "台座は物を切り離して見られるようにする"]] },
  objects: { text: "拾い物: 別の目的でつくられた日用品。形と歴史で選ばれた。", facts: () => [['objects', M.FOUND.map(f => f.name.slice(2).toLowerCase()).join(', ')]] },
  binding: { text: "接合部を縛る針金: アッサンブラージュでは、物のつなぎ方もあなたがつくったものの一部。", facts: () => [['joins', "針金、ボルト、接着剤、溶接"]] },
  bed: { text: "造形台: 最初の層がくっつく。", facts: () => [["層の厚さ", `${M.PRINT.layer} mm`]] },
  layers: { text: "印刷された層。それぞれがノズルがなぞった形の薄いスライス。", facts: s => [['layer', `${M.printLayer(M.U(s, 'print'))} of ${M.LAYERS}`], ["描かれた各スライス", `${M.PER_DRAWN} layers`], ["0.1 mm の場合", `${M.LAYERS_FINE} layers`]] },
  nozzle: { text: "ノズル: 各層の経路に沿って溶けたプラスチックを置く。", facts: () => [['material', "プラスチックのフィラメント(例: PLA)"]] },
  attrfloor: { text: "床: 左は材木置き場、右はギャラリー。", facts: () => [['context', 'changes'], ["梁", "ない"]] },
  pile: { text: "積まれた角材: ここでは梁は建築材料として読まれる。", facts: () => [["見え方", 'lumber']] },
  attrplinth: { text: "台座とラベルカード: 鑑賞者に見るよう告げる文脈。", facts: () => [["見え方", "彫刻"]] },
  beam: { text: "1本の梁。本来の属性はどこでも同じだが、解釈される属性は文脈で変わる。", facts: s => [['inherent', M.INHERENT.join(', ')], ['now', M.attrPlace(M.U(s, 'attr'))]] },
  synthbase: { text: "1つの作品と、その3つの要素。", facts: () => [['components', "素材、工程、アイデア"]] },
  material: { text: "素材: 「physical substances that artists and designers use」。", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  process: { text: "工程: 「physical and conceptual activities … involved with making」。", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  idea: { text: "アイデア: 「concepts used to make works of art and design」。", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  links: { text: "要素間の目に見える関係。統合はそれらを1つの結果にまとめる。", facts: s => { const k = M.synStage(M.U(s, 'synth')); return [['now', M.SYN[k].name], ['CED', M.SYN[k].text]]; } },
};
