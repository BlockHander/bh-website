// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const range = r => `${r[0]}° 至 ${r[1]}°`;
const FX = [2, 4, 6, 8, 10];

export const PAGES = [
  {
    kicker: "第 10 章", title: "運動與槓桿", sub: "平面、關節與身體的槓桿",
    body: `
      <p class="lede">要精確地描述一個動作，每個人都得從同一個姿勢出發，使用同樣的詞。這個姿勢就是<b>解剖學姿勢</b>：直立，面朝前方，雙腳並攏，雙臂放在身體兩側，<b>掌心向前</b>。</p>
      <p>每個方位用語都描述一個部位相對於另一個部位的位置，就好像身體處在這個姿勢，不管它實際上在做什麼。它們是成對的反義詞：</p>
      ${tbl(['term', 'means', 'example'], M.DIRS.map(d => [d.pair.join(' / '), d.is, d.ex]))}
      <p>近端與遠端用於四肢；上與下用於頭部與軀幹。再列出幾對：</p>
      ${tbl(['term', 'means'], M.MORE_DIRS)}
      <p>本章先說明身體運動所在的面與各關節處的運動，然後把骨骼與肌肉當作<b>槓桿</b>：肌肉拉動骨骼，骨骼繞著關節轉動。</p>`,
    cam: { target: [ST.position, 4.8, 0], az: 28, el: 10, dist: 34 }, lit: 'dirs', look: {}, scene: 'position',
    fig: "解剖學姿勢",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "平面與軸", sub: "穿過身體的三個切面，以及運動所繞的軸線",
    body: `
      <p class="lede">三個相互垂直的假想<b>面</b>穿過身體。大多數運動發生在其中某一個面內，繞著與該面垂直的<b>軸</b>轉動。</p>
      ${tbl(['plane', "把身體分成", 'axis', 'movements'], M.PLANES.map(p => [p.name, p.divides, p.axis, p.moves]))}
      <p>圖中依次講解每個面：手臂向前抬起發生在<b>矢狀</b>面，繞著穿過兩肩的左右向軸轉動；手臂向側面抬起發生在<b>額狀</b>面，繞著前後向軸轉動；整個身體繞著垂直軸在<b>橫斷</b>面內旋轉。</p>
      ${tbl(['plane', "運動中的例子"], M.PLANES.map(p => [p.name, p.ex]))}
      <p>實際的運動動作往往結合多個面：網球發球三個面都用到。一次分析一個關節，問題就容易處理。</p>`,
    cam: { target: [ST.planes, 4.8, 0], az: 36, el: 16, dist: 40 }, lit: 'axis', look: {}, scene: 'planes',
    fig: "平面與軸",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "屈與伸", sub: "彎曲與伸直，在矢狀面內",
    body: `
      <p class="lede"><b>屈</b>減小關節處的角度；<b>伸</b>增大它，回到解剖學姿勢的方向。兩者都發生在矢狀面內。</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["降", "延伸", "背降", "蹠降"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>圖中從側面觀察，依次經過四個關節。這些角度是從解剖學姿勢算起的典般範圍，不是每個人都能達到的極限：</p>
      ${tbl(['movement', 'joint', "一般範圍"], M.SAGITTAL.map(j => [j.name, j.joint, j.key === 'ankle' ? `${-j.range[0]}° 跖屈至 ${j.range[1]}° 背屈` : `屈 0° 至 ${j.range[1]}°`]))}
      <p>在肩部，屈使手臂向前抬起；在膝部，屈使腳跟靠近臀部。在踝部，術語有所不同：把腳背向小腿方向抬起是<b>背屈</b>，把腳趾指出去，如踮起腳尖，是<b>跖屈</b>。</p>
      <p>踢球動作依順序展示了這一對：腿向後擺時膝關節降，向前擺過時則伸。</p>`,
    cam: { target: [ST.flex, 4.8, 0], az: 0, el: 6, dist: 32 }, lit: 'flexbody', look: {}, scene: 'flex',
    fig: "屈與伸",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "外展、旋轉與環轉", sub: "遠離正中線、繞長軸、畫圓錐",
    body: `
      <p class="lede">額狀面內的運動使肢體離開或回到身體的正中線；旋轉則使身體某一部分繞自身的長軸轉動。</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["外展", "內收", "轉動", "環轉"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>圖中從正面觀察：</p>
      ${tbl(['movement', "一般範圍"], M.FRONTAL.map(j => [j.name, j.key === 'neckrot' ? `各向約 ${j.range[1]}°` : j.key === 'circum' ? "完整一圈" : range(j.range)]))}
      <p>肩部<b>外展</b>使手臂向側面抬起，如開合跳；<b>內收</b>使它回到原位。頭部的旋轉是在橫斷面內繞垂直軸轉動。<b>環轉</b>並不是新的方向：它把屈曲、外展、伸與內收串聯起來，使手畫出一個圓，手臂掃出一個圓錐。它需要球窩關節，如肩關節或髖關節，或者能在兩個面內運動的關節。</p>`,
    cam: { target: [ST.abduct, 5.2, 0], az: 18, el: 10, dist: 34 }, lit: 'abbody', look: {}, scene: 'abduct',
    fig: "外展與環轉",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "更多動作術語", sub: "前臂、足與肩帶",
    body: `
      <p class="lede">有些關節有自己獨特的運動，也有自己的名稱。</p>
      ${tbl(['movement', 'means'], M.OTHER.map(o => [o.name, o.is]))}
      <p>圖中肘部彎曲到 90°，這樣就能看清前臂的轉動。手掌向上時前臂<b>旋後</b>（像手托著湯）；手掌向下時則是<b>旋前</b>。橈骨越過尺骨滾動來完成這個動作，所以這是肘部與腕部的旋轉，不是肩部的。</p>
      <p>腳底向內轉時，足<b>內翻</b>，這是大多數踝關節扭傷背後的動作；向外轉時則是<b>外翻</b>。肩帶在帶肩時<b>上提</b>，放下時<b>下沉</b>。</p>
      ${tbl(['term', 'means'], M.MORE_MOVES)}`,
    cam: { target: [ST.other, 4.8, 0], az: 24, el: 14, dist: 32 }, lit: 'otbody', look: {}, scene: 'other',
    fig: "旋前、內翻、上提",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "分析一個動作：深蹲", sub: "逐個關節，逐個階段",
    body: `
      <p class="lede">運動分析要為每個關節、每個階段指出動作、動作所在的面，以及驅動它的肌肉。</p>
      ${tbl(['joint', "下蹲", "起身", 'plane', "主要肌肉"], M.SQUAT.map(j => [j.joint, j.down, j.up, j.plane, j.agonist]))}
      <p>在這個示意的深蹲中，最低位置時髖屈 ${M.SQ.hip}°，膝屈 ${M.SQ.knee}°，踝背屈 ${M.SQ.ankle}°。三個關節都在矢狀面內運動，所以像圖中那樣從側面觀察，就能看到整個動作。</p>
      <p>下蹲時，將要伸直關節的肌肉在負荷下被拉長：這是控制下降的<b>離心</b>收縮。起身時，同樣的肌肉縮短：這是<b>向心</b>收縮。降是重力完成的；伸肌在兩個階段都在工作。</p>
      <p>手臂向前伸（肩屈），使質心在髖部後移時仍保持在雙腳上方。</p>`,
    cam: { target: [ST.squat, 4.6, 0], az: 0, el: 6, dist: 32 }, lit: 'joints', look: {}, scene: 'squat',
    fig: "一次深蹲",
  },
  {
    kicker: "B.1.1 · IB SEHS HL", title: "人體測量學與人機工程設計", sub: "測量人體，使器材與人相適應",
    body: `
      <p class="lede"><b>人體測量學</b>是測量身體的大小與比例：身高、肢體長度、伸展範圍、圍度。<b>人類工效學</b>用這些測量資料來設計適合使用者的器材、服裝和空間。</p>
      <p>人群中的身體尺寸通常服從常態分布，所以用<b>百分位數</b>表示：第 5 百分位數就是有 5% 的人低於的那個值。對於平均身高 ${M.STAT.mean} cm、標準差 ${M.STAT.sd} cm 的一個假設人群：</p>
      ${tbl(['percentile', ...M.PCTS.map(p => `${p}th`)], [['z', ...M.PCTS.map(p => f(M.Z[p], 3))], ["身高(cm)", ...M.PCTS.map(p => f(M.statureAt(p), 1))]])}
      <div class="eq">${tex(String.raw`x = \mu + z\sigma = ${M.STAT.mean} + (${f(M.Z[95], 3)})(${M.STAT.sd}) = ${f(M.statureAt(95), 1)}\ \text{cm}`)}</div>
      <p>設計者通常以適合<b>第 5 到第 95 百分位數</b>為目標，即 90% 的使用者：門洞依高個子使用者來定尺寸（淨空），操作件或擱板依矮個子來定（夠得到）。一種尺寸無法適合所有人時，設計就做成<b>可調節</b>的，比如汽車座椅或劃船機的腳踏板。</p>
      <p>在體育中，腳踏車座是根據騎行者的襠長來調的。一條常用的經驗法則是，把車座頂部放在五通中心上方 ${M.SEAT.k} × 襠長處：襠長 ${M.SEAT.inseam} cm 時，${M.SEAT.k} × ${M.SEAT.inseam} = ${f(M.SEAT_CM, 1)} cm。球拍握把尺寸、鞋楦與少年器材（更短的球棒、更小的球、更低的球網）則是另外一些人體測量學的選擇。</p>`,
    cam: { target: [ST.anthro - 1, 5.2, 0], az: 0, el: 6, dist: 64 }, lit: 'range', look: {}, scene: 'anthro',
    fig: "五種身高",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "槓桿的三個類別", sub: "支點、阻力與動力，三種排列順序",
    body: `
      <p class="lede"><b>槓桿</b>是繞一個固定點，即<b>支點</b>轉動的剛性桿。在一處施加的<b>動力</b>使另一處的<b>阻力</b>（負荷）移動。在身體中，骨骼是桿，關節是支點，肌肉提供動力；阻力是身體該部分的重力加上它拿著的任何東西。</p>
      <p>三者中哪一個居中，決定了槓桿的類別：</p>
      ${tbl(['class', 'arrangement', "在身體之內", "在身體之外"], M.CLASSES.map(c => [c.name, c.order, c.body, c.other]))}
      <p>一種記憶方法：<b>${M.MNEMONIC}</b>。</p>
      <p>圖中每根槓桿依次繞著自己的支點擺動：紅色箭頭是動力，藍色箭頭與方塊是阻力。身體中的大多數槓桿是第三類槓桿，肌肉附著在靠近關節的位置。</p>`,
    cam: { target: [ST.classes, 6.4, 0], az: 0, el: 4, dist: 52 }, lit: 'first', look: {}, scene: 'classes',
    fig: "三個類別",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "機械利益", sub: "動力臂除以阻力臂",
    body: `
      <p class="lede">每個力都以一個<b>力矩</b>使槓桿轉動：力 × 它到支點的垂直距離。這個距離就是力的<b>力臂</b>：動力的是<b>動力臂</b>，阻力的是<b>阻力臂</b>。兩個力矩相等時，槓桿平衡：</p>
      <div class="eq">${tex(String.raw`\text{effort} \times \text{effort arm} = \text{load} \times \text{load arm}`)}</div>
      <p><b>機械利益</b>比較的是兩個力臂：</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{\text{effort arm}}{\text{load arm}} = \frac{\text{load}}{\text{effort}}`)}</div>
      <p>圖中，一個支點沿著 ${M.BEAM.len * M.BEAM.cm} cm 長的桿滑動，桿的一端有 ${M.BEAM.load} N 的阻力：</p>
      ${tbl(["阻力臂(cm)", "動力臂(cm)", 'MA', "動力(N)"], FX.map(x => [f(x * M.BEAM.cm), f((M.BEAM.len - x) * M.BEAM.cm), f(M.maAt(x), 2), f(M.effortAt(x), 1)]))}
      <p>MA 大於 1 時，小的動力就能移動大的阻力，但動力移動的距離要比阻力更遠。MA 小於 1 時，動力必須比阻力大，但阻力移動得比動力作用點更遠、更快：這換來了<b>速度與活動幅度</b>。第二類槓桿的 MA 總是大於 1，第三類槓桿的 MA 總是小於 1，第一類槓桿的 MA 則可大可小。</p>`,
    cam: { target: [ST.ma, 4.2, 0], az: 0, el: 8, dist: 46 }, lit: 'fulcrum', look: {}, scene: 'ma',
    fig: "一個滑動的支點",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "第一類：點頭", sub: "頭骨在寰椎上保持平衡",
    body: `
      <p class="lede">顱骨在第一頸椎，即寰椎上擺動，位置在<b>寰枕關節</b>：這就是支點。頭部的質心在它的前方，所以頭部的重力（阻力）使臉有向下傾的趨勢。頸部的伸肌向下拉顱骨後部（動力），把頭托住。支點居中：第一類槓桿。</p>
      <p>取假設但符合實際的尺寸：一個 ${M.NECK.kg} kg 的頭，重力作用在關節前方 ${M.NECK.load} cm 處，伸肌作用在關節後方 ${M.NECK.effort} cm 處。</p>
      <div class="eq">${tex(String.raw`W = mg = ${M.NECK.kg} \times ${M.G} = ${f(M.NECK_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.NECK.effort} = ${f(M.NECK_W, 1)} \times ${M.NECK.load} \;\Rightarrow\; E = ${f(M.NECK_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.NECK.effort}}{${M.NECK.load}} = ${f(M.NECK_MA)}`)}</div>
      <p>肱三頭肌伸直肘部是另一個第一類槓桿：肘關節位於肱三頭肌止於鷹嘴的位置與手中的阻力之間。它的動力臂很短，所以 MA 小於 1。</p>`,
    cam: { target: [ST.neck, 2.6, 0], az: 0, el: 6, dist: 44 }, lit: 'extensors', look: {}, scene: 'neck',
    fig: "頸部上的頭",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "第二類：踮起腳尖", sub: "腳繞著前腳掌轉動",
    body: `
      <p class="lede">在提踵時，腳以<b>前腳掌</b>為支點轉動（支點）。體重通過踝關節向下作用（阻力），腓腸肌與比目魚肌通過跟腱向上拉腳跟（動力）。阻力居中：第二類槓桿。</p>
      <p>對一位假設的 ${M.CALF.kg} kg 運動員單腳站立，踝關節在前腳掌後方 ${M.CALF.load} cm，跟腱止點在前腳掌後方 ${M.CALF.effort} cm：</p>
      <div class="eq">${tex(String.raw`W = ${M.CALF.kg} \times ${M.G} = ${f(M.CALF_W)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CALF.effort} = ${f(M.CALF_W)} \times ${M.CALF.load} \;\Rightarrow\; E = ${f(M.CALF_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CALF.effort}}{${M.CALF.load}} = ${f(M.CALF_MA, 2)}`)}</div>
      <p>動力臂總是比阻力臂長，所以 MA 大於 1：小腿肌肉能抬起比自身拉力更大的阻力。代價是距離：腳跟必須比踝關節升得更高。</p>
      <p>這是簡化的教科書模型；生物力學專家也會把踝關節當作支點來分析同一個動作，但通常教的版本把它當作第二類槓桿。</p>`,
    cam: { target: [ST.calf, 3.2, 0], az: 0, el: 8, dist: 40 }, lit: 'calfmuscle', look: {}, scene: 'calf',
    fig: "提踵",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "第三類：肱二頭肌彎舉", sub: "大的力用來換取速度與範圍",
    body: `
      <p class="lede">肘是支點，肱二頭肌拉著它下方不遠處的橈骨（動力），手中的重物是阻力。動力居中：第三類槓桿，這是身體中最常見的一種。</p>
      <p>取假設的尺寸：一個 ${M.CURL.kg} kg 的啞鈴握在離肘 ${M.CURL.load} cm 處，肱二頭肌止點離肘 ${M.CURL.effort} cm，前臂保持水平：</p>
      <div class="eq">${tex(String.raw`W = ${M.CURL.kg} \times ${M.G} = ${f(M.CURL_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CURL.effort} = ${f(M.CURL_W, 1)} \times ${M.CURL.load} \;\Rightarrow\; E = ${f(M.CURL_E)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CURL.effort}}{${M.CURL.load}} = ${f(M.CURL_MA, 3)}`)}</div>
      <p>肱二頭肌的拉力是啞鈴重力的 ${f(M.CURL_E / M.CURL_W, 2)} 倍（不計前臂自身的重力）。好處體現在圖中的兩條弧線上：肘從 ${M.CURL_ANG[0]}° 降到 ${M.CURL_ANG[1]}° 時，手移動的距離是止點的 ${f(M.CURL_SPEED, 2)} 倍，用時相同，所以速度是止點的 ${f(M.CURL_SPEED, 2)} 倍。肌肉短短的一次收縮，變成手長而快的一次揮掃：這正是投擲或揮拍所需要的。</p>
      <p>力臂是垂直距離，所以會隨關節角度變化；這些數值在前臂水平、肱二頭肌垂直向上拉時成立。</p>`,
    cam: { target: [ST.curl, 7, 0], az: 0, el: 6, dist: 58 }, lit: 'biceps', look: {}, scene: 'curl',
    fig: "一次肱二頭肌彎舉",
  },
];

const pct = p => ({ text: `一個假設的身高分布的第 ${p} 百分位數。`, facts: () => [['stature', `${f(M.statureAt(p), 1)} cm`], ['z', f(M.Z[p], 3)]] });
export const PLATES = {
  posbody: { text: "解剖學姿勢：所有方位用語與運動術語的參考姿勢。", facts: () => [['palms', 'forward'], ['feet', "並攏，面朝前"]] },
  dirs: { text: "成對的方位用語，從解剖學姿勢來讀。", facts: () => M.DIRS.map(d => [d.pair.join(' / '), d.is]) },
  plbody: { text: "身體，每次在一個面內運動。", facts: () => M.PLANES.map(p => [p.name, p.ex]) },
  sagittal: { text: "矢狀面把身體分成左與右。", facts: () => [['axis', M.PLANES[0].axis], ['movements', M.PLANES[0].moves]] },
  frontal: { text: "額狀面把身體分成前與後。", facts: () => [['axis', M.PLANES[1].axis], ['movements', M.PLANES[1].moves]] },
  transverse: { text: "橫斷面把身體分成上與下。", facts: () => [['axis', M.PLANES[2].axis], ['movements', M.PLANES[2].moves]] },
  axis: { text: "運動所繞的軸，與運動所在的面垂直。", facts: () => M.PLANES.map(p => [p.name, p.axis]) },
  flexbody: { text: "屈與伸，從側面觀察。", facts: s => { const t = M.flexAt(s); return [['joint', t.j.joint], ['movement', t.verb], ['angle', `${Math.round(Math.abs(t.ang))}°`]]; } },
  abbody: { text: "外展、內收、旋轉與環轉，從正面觀察。", facts: s => { const t = M.abductAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  cone: { text: "環轉時，手畫出一個圓；手臂掃出一個圓錐。", facts: () => [['combines', "屈曲、外展、伸、內收"]] },
  otbody: { text: "有各自名稱的動作。", facts: s => { const t = M.otherAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  sqbody: { text: "從側面看到的深蹲（示意的角度）。", facts: s => { const t = M.squatAt(s); return [['phase', t.down ? "向下（離心）" : "向上（向心）"]]; } },
  joints: { text: "髖、膝與踝：三個關節都在矢狀面內運動。", facts: s => { const t = M.squatAt(s); return [["髖屈", `${Math.round(t.hip)}°`], ["膝屈", `${Math.round(t.knee)}°`], ['dorsiflexion', `${Math.round(t.ankle)}°`]]; } },
  p5: pct(5), p25: pct(25), p50: pct(50), p75: pct(75), p95: pct(95),
  range: { text: "通常的設計範圍：第 5 到第 95 百分位數。", facts: () => [['from', `${f(M.statureAt(5), 1)} cm`], ['to', `${f(M.statureAt(95), 1)} cm`], ['fits', "90% 的使用者"]] },
  ruler: { text: "身高，單位 cm。", facts: () => [['mean', `${M.STAT.mean} cm`], ["標準差", `${M.STAT.sd} cm`]] },
  first: { text: `第一類：${M.CLASSES[0].order}。`, facts: () => [["在身體之內", M.CLASSES[0].body], ['MA', "大於 1 或小於 1"]] },
  second: { text: `第二類：${M.CLASSES[1].order}。`, facts: () => [["在身體之內", M.CLASSES[1].body], ['MA', "總是大於 1"]] },
  third: { text: `第三類：${M.CLASSES[2].order}。`, facts: () => [["在身體之內", M.CLASSES[2].body], ['MA', "總是小於 1"]] },
  beam: { text: `一根 ${M.BEAM.len * M.BEAM.cm} cm 的槓桿，一端有 ${M.BEAM.load} N 的阻力。`, facts: () => [['load', `${M.BEAM.load} N`]] },
  fulcrum: { text: "支點，沿桿滑動。", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["抗力臂", `${f(x * M.BEAM.cm)} cm`], ['MA', f(M.maAt(x), 2)]]; } },
  forces: { text: "平衡負載所需的動力。", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [['load', `${M.BEAM.load} N`], ['effort', `${f(M.effortAt(x), 1)} N`]]; } },
  arms: { text: "動力臂（紅色）與阻力臂（藍色），都從支點量起。", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["施力臂", `${f((M.BEAM.len - x) * M.BEAM.cm)} cm`], ["抗力臂", `${f(x * M.BEAM.cm)} cm`]]; } },
  skull: { text: "頭部：它的重力是阻力（假設）。", facts: () => [['mass', `${M.NECK.kg} kg`], ['weight', `${f(M.NECK_W, 1)} N`]] },
  cervical: { text: "寰枕關節，位於顱骨與寰椎之間：支點。", facts: () => [['class', 'first']] },
  extensors: { text: "頸部伸肌提供動力。", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ["施力臂", `${M.NECK.effort} cm`]] },
  neckforces: { text: "頭上的動力與阻力。", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ['load', `${f(M.NECK_W, 1)} N`]] },
  neckarms: { text: "頭部的槓桿臂。", facts: () => [["施力臂", `${M.NECK.effort} cm`], ["抗力臂", `${M.NECK.load} cm`], ['MA', f(M.NECK_MA)]] },
  calffoot: { text: "作為槓桿的腳，繞前腳掌轉動。", facts: () => [["抗力臂", `${M.CALF.load} cm`], ['class', 'second']] },
  calfmuscle: { text: "腓腸肌與比目魚肌，通過跟腱用力。", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ["施力臂", `${M.CALF.effort} cm`]] },
  calfforces: { text: "單腳提踵時的動力與阻力（假設）。", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ['load', `${f(M.CALF_W)} N`]] },
  calfarms: { text: "腳的槓桿臂。", facts: () => [["施力臂", `${M.CALF.effort} cm`], ["抗力臂", `${M.CALF.load} cm`], ['MA', f(M.CALF_MA, 2)]] },
  upperarm: { text: "上臂，以及肘：支點。", facts: s => [["肘角", `${Math.round(M.curlAt(M.U(s, 'curl')))}°`]] },
  forearm: { text: "前臂：槓桿。", facts: () => [["抗力臂", `${M.CURL.load} cm`]] },
  dumbbell: { text: "啞鈴：阻力（假設）。", facts: () => [['mass', `${M.CURL.kg} kg`], ['weight', `${f(M.CURL_W, 1)} N`]] },
  biceps: { text: "肱二頭肌：動力，止點靠近肘部。", facts: () => [["施力臂", `${M.CURL.effort} cm`], ['effort', `${f(M.CURL_E)} N`]] },
  curlforces: { text: "前臂水平時的動力與阻力。", facts: () => [['effort', `${f(M.CURL_E)} N`], ['load', `${f(M.CURL_W, 1)} N`], ['MA', f(M.CURL_MA, 3)]] },
  paths: { text: "手與肱二頭肌止點畫出的弧線。", facts: () => [["手 ÷ 止點", `${f(M.CURL_SPEED, 2)} ×`]] },
};
