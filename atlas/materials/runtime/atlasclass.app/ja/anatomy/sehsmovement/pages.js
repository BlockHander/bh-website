// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const range = r => `${r[0]}° から ${r[1]}°`;
const FX = [2, 4, 6, 8, 10];

export const PAGES = [
  {
    kicker: "第10章", title: "運動とてこ", sub: "面、関節、からだのてこ",
    body: `
      <p class="lede">動きを正確に述べるには、全員が同じ姿勢から始め、同じ言葉を使わなければなりません。その姿勢が<b>解剖学的立位</b>です。まっすぐ立ち、前を向き、足をそろえ、腕を体の横に下ろし、<b>手のひらを前に向けた</b>姿勢です。</p>
      <p>向きを表す用語はすべて、体が実際には何をしていても、その姿勢にあるものとして、ある部分が別の部分に対してどこにあるかを表します。これらは反対語の対になっています。</p>
      ${tbl(['term', 'means', 'example'], M.DIRS.map(d => [d.pair.join(' / '), d.is, d.ex]))}
      <p>近位と遠位は手足に、上方と下方は頭と体幹に使います。ほかにもいくつかの対があります。</p>
      ${tbl(['term', 'means'], M.MORE_DIRS)}
      <p>この章では、体が動く面、各関節での動きの名前を学び、そのあと骨と筋を<b>てこ</b>として扱います。筋が骨を引くと、骨は関節を中心に回ります。</p>`,
    cam: { target: [ST.position, 4.8, 0], az: 28, el: 10, dist: 34 }, lit: 'dirs', look: {}, scene: 'position',
    fig: "解剖学的正位",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "面と軸", sub: "体を通る3つの断面と、動きが回る軸",
    body: `
      <p class="lede">想像上の3つの<b>面</b>が、互いに直角に体を切っています。ほとんどの動きは、そのうちの1つの面の中で、その面に直角に通る<b>軸</b>を中心に回って起こります。</p>
      ${tbl(['plane', "体を区分する", 'axis', 'movements'], M.PLANES.map(p => [p.name, p.divides, p.axis, p.moves]))}
      <p>図は、面を順に取り上げます。腕を前に上げるのは<b>矢状面</b>で、両肩を通る左右方向の軸を中心に回ります。腕を横に上げるのは<b>前額面</b>で、前後方向の軸を中心に回ります。体全体が回るのは<b>横断面</b>で、鉛直の軸を中心に回ります。</p>
      ${tbl(['plane', "スポーツでの例"], M.PLANES.map(p => [p.name, p.ex]))}
      <p>実際のスポーツの動きは、面を組み合わせていることがよくあります。テニスのサーブは3つすべてを使います。関節を1つずつ分析すると、扱いやすくなります。</p>`,
    cam: { target: [ST.planes, 4.8, 0], az: 36, el: 16, dist: 40 }, lit: 'axis', look: {}, scene: 'planes',
    fig: "面と軸",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "屈曲と伸展", sub: "矢状面での、曲げることと伸ばすこと",
    body: `
      <p class="lede"><b>屈曲</b>は関節の角度を小さくし、<b>伸展</b>は角度を大きくして、解剖学的立位に戻します。どちらも矢状面で起こります。</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["屈曲", "拡張", "背屈", "底屈"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>図は、横から見て、4つの関節を順に見ていきます。角度は解剖学的立位からの典型的な範囲で、すべての人が達する限界ではありません。</p>
      ${tbl(['movement', 'joint', "典型的な範囲"], M.SAGITTAL.map(j => [j.name, j.joint, j.key === 'ankle' ? `底屈 ${-j.range[0]}° から背屈 ${j.range[1]}°` : `屈曲 0° から ${j.range[1]}°`]))}
      <p>肩では、屈曲で腕が前に上がり、膝では、屈曲でかかとがおしりに近づきます。足首では用語が変わります。足の甲をすねに近づけるのは<b>背屈</b>、つま先立ちのようにつま先を伸ばすのは<b>底屈</b>です。</p>
      <p>キックは、この対を順に示します。脚が後ろに振られるときに膝が屈曲し、振り抜くときに伸展します。</p>`,
    cam: { target: [ST.flex, 4.8, 0], az: 0, el: 6, dist: 32 }, lit: 'flexbody', look: {}, scene: 'flex',
    fig: "屈曲と伸展",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "外転、回旋、分回し", sub: "正中線から離れる、長軸のまわり、円すい状",
    body: `
      <p class="lede">前額面での動きは、手足を体の正中線から遠ざけたり、近づけたりします。回旋は、部分を自分の長軸を中心に回します。</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["外転", "内転", "剛体の回転", "分回し"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>図は、正面から見たものです。</p>
      ${tbl(['movement', "典型的な範囲"], M.FRONTAL.map(j => [j.name, j.key === 'neckrot' ? `左右それぞれ約 ${j.range[1]}°` : j.key === 'circum' ? "1周" : range(j.range)]))}
      <p>肩の<b>外転</b>は、ジャンピングジャックのように腕を横に上げ、<b>内転</b>は腕を戻します。頭の回旋は、鉛直の軸を中心に横断面で回ることです。<b>分回し</b>は新しい方向ではありません。屈曲、外転、伸展、内転をつないだもので、手が円を描き、腕が円すいをなぞります。これには、肩や股関節のような球関節、または2つの面で動く関節が必要です。</p>`,
    cam: { target: [ST.abduct, 5.2, 0], az: 18, el: 10, dist: 34 }, lit: 'abbody', look: {}, scene: 'abduct',
    fig: "外転と分回し",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "そのほかの動作用語", sub: "前腕、足、肩甲帯",
    body: `
      <p class="lede">関節によっては、その関節だけの動きがあり、それぞれに名前があります。</p>
      ${tbl(['movement', 'means'], M.OTHER.map(o => [o.name, o.is]))}
      <p>図では、前腕の回転が見えるように、肘が 90° に曲げられています。手のひらが上を向くと、前腕は<b>回外</b>しています（スープをのせられる手の形）。手のひらを下に向けると<b>回内</b>です。そのとき橈骨が尺骨の上で転がるので、これは肩ではなく、肘と手首での回旋です。</p>
      <p>足は、足の裏が内側を向くと<b>内がえし</b>します。足首の捻挫のほとんどの原因となる動きです。外側を向くと<b>外がえし</b>です。肩甲帯は、肩をすくめると<b>挙上</b>し、下げると<b>下制</b>します。</p>
      ${tbl(['term', 'means'], M.MORE_MOVES)}`,
    cam: { target: [ST.other, 4.8, 0], az: 24, el: 14, dist: 32 }, lit: 'otbody', look: {}, scene: 'other',
    fig: "回内、内がえし、挙上",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "動作の分析：スクワット", sub: "関節ごと、局面ごと",
    body: `
      <p class="lede">動作分析では、関節ごと、局面ごとに、その動き、動く面、それを動かす筋に名前をつけます。</p>
      ${tbl(['joint', "下りるとき", "上がるとき", 'plane', "おもな筋"], M.SQUAT.map(j => [j.joint, j.down, j.up, j.plane, j.agonist]))}
      <p>この例示のスクワットでは、最下点で股関節の屈曲が ${M.SQ.hip}°、膝の屈曲が ${M.SQ.knee}°、足首の背屈が ${M.SQ.ankle}° です。3つの関節はすべて矢状面で動くので、図のように横から見れば、動き全体がわかります。</p>
      <p>下りるとき、関節を伸ばす筋は負荷を受けながら長くなります。下降を制御する<b>伸張性</b>収縮です。上がるとき、同じ筋は短くなります。<b>短縮性</b>収縮です。曲げるのは重力で、伸ばす筋はどちらの局面でも働きます。</p>
      <p>腕は前に出て（肩の屈曲）、腰が後ろに動くときに重心を足の上に保ちます。</p>`,
    cam: { target: [ST.squat, 4.6, 0], az: 0, el: 6, dist: 32 }, lit: 'joints', look: {}, scene: 'squat',
    fig: "スクワット",
  },
  {
    kicker: "B.1.1 · IB SEHS HL", title: "人体計測と人間工学的設計", sub: "人を測って、用具をその人に合わせる",
    body: `
      <p class="lede"><b>人体計測</b>は、体の大きさと比率の測定です。身長、手足の長さ、リーチ、周囲径などです。<b>人間工学</b>は、その測定値を使って、使う人に合う用具、衣服、空間を設計します。</p>
      <p>集団の体の寸法は、ふつう正規分布に従うので、<b>パーセンタイル</b>で表します。5パーセンタイルとは、5% の人がそれより低い値のことです。平均身長が ${M.STAT.mean} cm、標準偏差が ${M.STAT.sd} cm の仮の集団では、</p>
      ${tbl(['percentile', ...M.PCTS.map(p => `${p}th`)], [['z', ...M.PCTS.map(p => f(M.Z[p], 3))], ["身長 (cm)", ...M.PCTS.map(p => f(M.statureAt(p), 1))]])}
      <div class="eq">${tex(String.raw`x = \mu + z\sigma = ${M.STAT.mean} + (${f(M.Z[95], 3)})(${M.STAT.sd}) = ${f(M.statureAt(95), 1)}\ \text{cm}`)}</div>
      <p>設計者はふつう、<b>5パーセンタイルから95パーセンタイル</b>、つまり使う人の 90% に合うことをめざします。出入り口は背の高い人（余裕）に合わせ、操作具や棚は背の低い人（届く範囲）に合わせます。1つの大きさで全員に合わないときは、車のシートやローイングマシンのフットストレッチャーのように、<b>調整できる</b>設計にします。</p>
      <p>スポーツでは、自転車のサドルは乗る人の股下から決めます。経験則の1つでは、サドルの上端をボトムブラケットの中心から、股下の ${M.SEAT.k} 倍の高さに置きます。股下が ${M.SEAT.inseam} cm なら、${M.SEAT.k} × ${M.SEAT.inseam} = ${f(M.SEAT_CM, 1)} cm です。ラケットのグリップサイズ、シューズの木型、ジュニア用具（短いバット、小さいボール、低いネット）も、人体計測にもとづく選択です。</p>`,
    cam: { target: [ST.anthro - 1, 5.2, 0], az: 0, el: 6, dist: 64 }, lit: 'range', look: {}, scene: 'anthro',
    fig: "5つの身長",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "てこの3つの種類", sub: "支点、作用点、力点：3通りの並び",
    body: `
      <p class="lede"><b>てこ</b>は、固定された点、つまり<b>支点</b>を中心に回る固い棒です。ある場所に加えた<b>力</b>（力点）が、別の場所の<b>負荷</b>（作用点、抵抗）を動かします。体では、骨が棒、関節が支点で、筋が力を出し、負荷は体の部分の重さと、持っているものの重さです。</p>
      <p>3つのうち、どれが真ん中にあるかで、種類が決まります。</p>
      ${tbl(['class', 'arrangement', "からだの中", "からだの外"], M.CLASSES.map(c => [c.name, c.order, c.body, c.other]))}
      <p>覚え方：<b>${M.MNEMONIC}</b>。</p>
      <p>図では、各てこが順に支点を中心にゆれます。赤い矢印は力、青い矢印とブロックは負荷です。体のてこのほとんどは第3種で、筋が関節の近くについています。</p>`,
    cam: { target: [ST.classes, 6.4, 0], az: 0, el: 4, dist: 52 }, lit: 'first', look: {}, scene: 'classes',
    fig: "3つの種類",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "機械的利益", sub: "力点アーム ÷ 作用点アーム",
    body: `
      <p class="lede">それぞれの力は、<b>モーメント</b>、つまり力 × 支点からの垂直距離で、てこを回します。その距離が力の<b>アーム</b>です。力に対しては<b>力のアーム</b>、負荷に対しては<b>負荷のアーム</b>です。2つのモーメントが等しいとき、てこはつり合います。</p>
      <div class="eq">${tex(String.raw`\text{effort} \times \text{effort arm} = \text{load} \times \text{load arm}`)}</div>
      <p><b>機械的利益</b>は、アームを比べたものです。</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{\text{effort arm}}{\text{load arm}} = \frac{\text{load}}{\text{effort}}`)}</div>
      <p>図では、支点が ${M.BEAM.len * M.BEAM.cm} cm の棒の上を動き、片方の端に ${M.BEAM.load} N の負荷がかかっています。</p>
      ${tbl(["作用点アーム (cm)", "力点アーム (cm)", 'MA', "力点の力 (N)"], FX.map(x => [f(x * M.BEAM.cm), f((M.BEAM.len - x) * M.BEAM.cm), f(M.maAt(x), 2), f(M.effortAt(x), 1)]))}
      <p>機械的利益が 1 より大きいと、小さな力で大きな負荷を動かせますが、力は負荷より長い距離を動かなければなりません。機械的利益が 1 より小さいと、力は負荷より大きくなければなりませんが、負荷は力がはたらく点より遠く、速く動きます。<b>速さと可動域</b>が得られるのです。第2種のてこの機械的利益は常に 1 より大きく、第3種は常に 1 より小さく、第1種はどちらにもなりえます。</p>`,
    cam: { target: [ST.ma, 4.2, 0], az: 0, el: 8, dist: 46 }, lit: 'fulcrum', look: {}, scene: 'ma',
    fig: "動く支点",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "第1種：頭でうなずく", sub: "環椎の上でつり合う頭蓋骨",
    body: `
      <p class="lede">頭蓋骨は、第1頸椎である環椎の上の<b>環椎後頭関節</b>（支点）でゆれます。頭の重心はその前にあるので、頭の重さ（負荷）は顔を下に傾けようとします。首の伸筋が頭蓋骨の後ろを下に引いて（力）、頭を支えます。支点が真ん中にあるので、第1種のてこです。</p>
      <p>仮の、しかし現実的な大きさで、${M.NECK.kg} kg の頭の重さが関節の ${M.NECK.load} cm 前にはたらき、伸筋が関節の ${M.NECK.effort} cm 後ろにはたらくとします。</p>
      <div class="eq">${tex(String.raw`W = mg = ${M.NECK.kg} \times ${M.G} = ${f(M.NECK_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.NECK.effort} = ${f(M.NECK_W, 1)} \times ${M.NECK.load} \;\Rightarrow\; E = ${f(M.NECK_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.NECK.effort}}{${M.NECK.load}} = ${f(M.NECK_MA)}`)}</div>
      <p>肘を伸ばす上腕三頭筋も、第1種のてこです。肘関節は、肘頭にある上腕三頭筋の付着部と、手の中の負荷の間にあります。力のアームが短いので、機械的利益は 1 より小さくなります。</p>`,
    cam: { target: [ST.neck, 2.6, 0], az: 0, el: 6, dist: 44 }, lit: 'extensors', look: {}, scene: 'neck',
    fig: "首の上の頭",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "第2種：つま先立ち", sub: "足指の付け根を中心に回る足",
    body: `
      <p class="lede">カーフレイズでは、足は<b>足の母指球のあたり</b>（支点）を軸に回ります。体重は足首を通って下向きにはたらき（負荷）、腓腹筋とヒラメ筋がアキレス腱を通してかかとを上に引きます（力）。負荷が真ん中にあるので、第2種のてこです。</p>
      <p>仮の ${M.CALF.kg} kg の選手が片足で立ち、足首が足の母指球から ${M.CALF.load} cm、アキレス腱の付着部が ${M.CALF.effort} cm 後ろにあるとします。</p>
      <div class="eq">${tex(String.raw`W = ${M.CALF.kg} \times ${M.G} = ${f(M.CALF_W)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CALF.effort} = ${f(M.CALF_W)} \times ${M.CALF.load} \;\Rightarrow\; E = ${f(M.CALF_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CALF.effort}}{${M.CALF.load}} = ${f(M.CALF_MA, 2)}`)}</div>
      <p>力のアームは常に負荷のアームより長いので、機械的利益は 1 より大きくなります。ふくらはぎの筋は、自分の引く力より大きな負荷を持ち上げます。その代わりに距離を払います。かかとは、足首より大きく上がらなければなりません。</p>
      <p>これは単純化した教科書のモデルです。バイオメカニクスの研究者は、同じ動きを足首を支点として分析することもありますが、ふつう教えられるのは第2種として扱う版です。</p>`,
    cam: { target: [ST.calf, 3.2, 0], az: 0, el: 8, dist: 40 }, lit: 'calfmuscle', look: {}, scene: 'calf',
    fig: "カーフレイズ",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "第3種：上腕二頭筋のカール", sub: "速さと可動範囲を得るために大きな力が必要",
    body: `
      <p class="lede">肘が支点で、上腕二頭筋はそのすぐ下の橈骨を引き（力）、手の中の重りが負荷です。力が真ん中にあるので、第3種のてこです。体で最もよく見られる種類です。</p>
      <p>仮の大きさで、${M.CURL.kg} kg のダンベルを肘から ${M.CURL.load} cm のところに持ち、上腕二頭筋が肘から ${M.CURL.effort} cm のところに付着していて、前腕が水平だとします。</p>
      <div class="eq">${tex(String.raw`W = ${M.CURL.kg} \times ${M.G} = ${f(M.CURL_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CURL.effort} = ${f(M.CURL_W, 1)} \times ${M.CURL.load} \;\Rightarrow\; E = ${f(M.CURL_E)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CURL.effort}}{${M.CURL.load}} = ${f(M.CURL_MA, 3)}`)}</div>
      <p>上腕二頭筋は、ダンベルの重さの ${f(M.CURL_E / M.CURL_W, 2)} 倍の力で引きます（前腕自身の重さは無視）。見返りは図の2つの弧に現れます。肘が ${M.CURL_ANG[0]}° から ${M.CURL_ANG[1]}° まで曲がるとき、手は付着部の ${f(M.CURL_SPEED, 2)} 倍の距離を、同じ時間で動くので、${f(M.CURL_SPEED, 2)} 倍の速さで動きます。筋のわずかな短縮が、手の長く速い振りに変わります。投げることやラケットを振ることに必要なものです。</p>
      <p>アームは垂直距離なので、関節の角度とともに変わります。ここの数値は、前腕が水平で、上腕二頭筋が鉛直に引くときのものです。</p>`,
    cam: { target: [ST.curl, 7, 0], az: 0, el: 6, dist: 58 }, lit: 'biceps', look: {}, scene: 'curl',
    fig: "上腕二頭筋のカール",
  },
];

const pct = p => ({ text: `仮の身長分布の ${p} パーセンタイル。`, facts: () => [['stature', `${f(M.statureAt(p), 1)} cm`], ['z', f(M.Z[p], 3)]] });
export const PLATES = {
  posbody: { text: "解剖学的立位：向きや動きを表すすべての用語の基準となる姿勢。", facts: () => [['palms', 'forward'], ['feet', "そろえて、前を向く"]] },
  dirs: { text: "向きを表す用語の対。解剖学的立位から読む。", facts: () => M.DIRS.map(d => [d.pair.join(' / '), d.is]) },
  plbody: { text: "1度に1つの面で動く体。", facts: () => M.PLANES.map(p => [p.name, p.ex]) },
  sagittal: { text: "矢状面は、体を左と右に分ける。", facts: () => [['axis', M.PLANES[0].axis], ['movements', M.PLANES[0].moves]] },
  frontal: { text: "前額面は、体を前と後ろに分ける。", facts: () => [['axis', M.PLANES[1].axis], ['movements', M.PLANES[1].moves]] },
  transverse: { text: "横断面は、体を上と下に分ける。", facts: () => [['axis', M.PLANES[2].axis], ['movements', M.PLANES[2].moves]] },
  axis: { text: "動きが回る軸。その面に対して直角。", facts: () => M.PLANES.map(p => [p.name, p.axis]) },
  flexbody: { text: "横から見た屈曲と伸展。", facts: s => { const t = M.flexAt(s); return [['joint', t.j.joint], ['movement', t.verb], ['angle', `${Math.round(Math.abs(t.ang))}°`]]; } },
  abbody: { text: "正面から見た外転、内転、回旋、分回し。", facts: s => { const t = M.abductAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  cone: { text: "分回しでは、手が円を描き、腕が円すいをなぞる。", facts: () => [['combines', "屈曲、外転、伸展、内転"]] },
  otbody: { text: "それぞれ固有の名前をもつ動き。", facts: s => { const t = M.otherAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  sqbody: { text: "横から見たスクワット（例示の角度）。", facts: s => { const t = M.squatAt(s); return [['phase', t.down ? "下げる（エキセントリック）" : "上げる（コンセントリック）"]]; } },
  joints: { text: "股関節、膝、足首：3つとも矢状面で動く。", facts: s => { const t = M.squatAt(s); return [["股関節の屈曲", `${Math.round(t.hip)}°`], ["膝関節の屈曲", `${Math.round(t.knee)}°`], ['dorsiflexion', `${Math.round(t.ankle)}°`]]; } },
  p5: pct(5), p25: pct(25), p50: pct(50), p75: pct(75), p95: pct(95),
  range: { text: "ふつうの設計範囲：5パーセンタイルから95パーセンタイル。", facts: () => [['from', `${f(M.statureAt(5), 1)} cm`], ['to', `${f(M.statureAt(95), 1)} cm`], ['fits', "ユーザーの 90%"]] },
  ruler: { text: "身長 (cm)。", facts: () => [['mean', `${M.STAT.mean} cm`], ["標準偏差", `${M.STAT.sd} cm`]] },
  first: { text: `第1種：${M.CLASSES[0].order}。`, facts: () => [["からだの中", M.CLASSES[0].body], ['MA', "1より大きいか小さいか"]] },
  second: { text: `第2種：${M.CLASSES[1].order}。`, facts: () => [["からだの中", M.CLASSES[1].body], ['MA', "常に 1 より大きい"]] },
  third: { text: `第3種：${M.CLASSES[2].order}。`, facts: () => [["からだの中", M.CLASSES[2].body], ['MA', "常に 1 より小さい"]] },
  beam: { text: `片端に ${M.BEAM.load} N の負荷がかかった ${M.BEAM.len * M.BEAM.cm} cm のてこ。`, facts: () => [['load', `${M.BEAM.load} N`]] },
  fulcrum: { text: "棒に沿って動く支点。", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["作用点までの距離", `${f(x * M.BEAM.cm)} cm`], ['MA', f(M.maAt(x), 2)]]; } },
  forces: { text: "荷重とつり合わせるのに必要な力。", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [['load', `${M.BEAM.load} N`], ['effort', `${f(M.effortAt(x), 1)} N`]]; } },
  arms: { text: "力のアーム（赤）と負荷のアーム（青）。どちらも支点から測る。", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["力点までの距離", `${f((M.BEAM.len - x) * M.BEAM.cm)} cm`], ["作用点までの距離", `${f(x * M.BEAM.cm)} cm`]]; } },
  skull: { text: "頭：その重さが負荷（仮の例）。", facts: () => [['mass', `${M.NECK.kg} kg`], ['weight', `${f(M.NECK_W, 1)} N`]] },
  cervical: { text: "頭蓋骨と環椎の間の環椎後頭関節：支点。", facts: () => [['class', 'first']] },
  extensors: { text: "頸部の伸筋が力を出す。", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ["力点までの距離", `${M.NECK.effort} cm`]] },
  neckforces: { text: "頭にはたらく力点の力と荷重。", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ['load', `${f(M.NECK_W, 1)} N`]] },
  neckarms: { text: "頭のてこのアーム。", facts: () => [["力点までの距離", `${M.NECK.effort} cm`], ["作用点までの距離", `${M.NECK.load} cm`], ['MA', f(M.NECK_MA)]] },
  calffoot: { text: "てことしての足。母指球を軸に回る。", facts: () => [["作用点までの距離", `${M.CALF.load} cm`], ['class', 'second']] },
  calfmuscle: { text: "アキレス腱を通して引く腓腹筋とヒラメ筋。", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ["力点までの距離", `${M.CALF.effort} cm`]] },
  calfforces: { text: "片足のカーフレイズでの力と負荷（仮の例）。", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ['load', `${f(M.CALF_W)} N`]] },
  calfarms: { text: "足のてこのアーム。", facts: () => [["力点までの距離", `${M.CALF.effort} cm`], ["作用点までの距離", `${M.CALF.load} cm`], ['MA', f(M.CALF_MA, 2)]] },
  upperarm: { text: "上腕と、肘：支点。", facts: s => [["肘の角度", `${Math.round(M.curlAt(M.U(s, 'curl')))}°`]] },
  forearm: { text: "前腕：てこ。", facts: () => [["作用点までの距離", `${M.CURL.load} cm`]] },
  dumbbell: { text: "ダンベル：荷重（仮想）。", facts: () => [['mass', `${M.CURL.kg} kg`], ['weight', `${f(M.CURL_W, 1)} N`]] },
  biceps: { text: "上腕二頭筋：力。肘の近くに付着。", facts: () => [["力点までの距離", `${M.CURL.effort} cm`], ['effort', `${f(M.CURL_E)} N`]] },
  curlforces: { text: "前腕が水平のときの力点の力と荷重。", facts: () => [['effort', `${f(M.CURL_E)} N`], ['load', `${f(M.CURL_W, 1)} N`], ['MA', f(M.CURL_MA, 3)]] },
  paths: { text: "手と上腕二頭筋の付着部が描く弧。", facts: () => [["手 ÷ 付着部", `${f(M.CURL_SPEED, 2)} ×`]] },
};
