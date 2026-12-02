// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const ty = k => M.TYPES.find(t => t.key === k);
const lv = k => M.LEVELS.find(l => l.key === k);
const src = k => M.SOURCES.find(x => x.key === k);
const step = s => M.STEPS[M.stepAt(M.U(s, 'crossbridge'))].say;
const len = s => M.lenAt(M.U(s, 'sarcomere'));

export const PAGES = [
  {
    kicker: "第 3 章", title: "肌肉與運動", sub: "三種肌肉;肌肉如何收縮並移動骨骼",
    body: `
      <p class="lede">身體做的每一個動作,從心跳、短跑到食物在腸道中移動,都是肌肉組織在縮短。肌肉有三種,構造不同,各有各的任務。</p>
      ${tbl(['muscle', 'cells', 'control', 'found'], M.TYPES.map(t => [t.name, t.cells, t.control, t.where]))}
      <p><b>橫紋</b>肌(骨骼肌與心肌)在顯微鏡下看起來有條紋,因為它的收縮蛋白排列成重複的單位。<b>平滑</b>肌有同樣的蛋白質,但排列比較不規則,所以沒有條紋;它的收縮較慢,而且能長時間維持收縮。</p>
      <p>心肌細胞首尾由<b>閏盤</b>相連,閏盤讓電訊號直接從一個細胞傳到另一個細胞,所以心臟是一起收縮的。腸道中的平滑肌會自己以波動的方式收縮。</p>
      <p>人體有超過 ${M.MUSCLES} 條骨骼肌。除了移動骨骼,它們還維持姿勢、守住開口(括約肌),並產生身體大部分的熱:顫抖就是骨骼肌收縮來使身體變暖。</p>`,
    cam: { target: [ST.types, 2.0, 0], az: -10, el: 20, dist: 64 }, lit: 'skeletal', look: {}, scene: 'types',
    fig: "三種肌肉",
  },
  {
    kicker: '3.1', title: "骨骼肌的內部", sub: "肌肉、肌束、肌纖維、肌原纖維、肌節",
    body: `
      <p class="lede">骨骼肌是一束裡面還有一束,每一層都包著自己的結締組織,一路到進行拉動的蛋白質細絲。</p>
      ${tbl(['level', "它是什麼"], M.LEVELS.map(l => [l.name, l.is]))}
      <p>這些結締組織的包膜(包住每條肌纖維的肌內膜、包住每個肌束的肌束膜、包住整條肌肉的肌外膜),在兩端合在一起,形成<b>肌腱</b>,把肌肉連到骨骼上。肌肉拉動它的肌腱;它永遠不能推。</p>
      <p><b>肌纖維</b>是一個非常長的細胞,由許多胚胎細胞融合而成,所以有多個細胞核。它的細胞膜是<b>肌纖維膜</b>(肌鞘);膜的皺褶,也就是<b>橫小管</b>,把電訊號傳到肌纖維深處。包在每條肌原纖維外面的是<b>肌漿網</b>,儲存鈣離子。</p>
      <p>每條<b>肌原纖維</b>是首尾相連的一串<b>肌節</b>。肌節是收縮發生的地方,下一頁會打開一個來看。</p>`,
    cam: { target: [ST.hierarchy, 2.2, 0], az: -10, el: 16, dist: 84 }, lit: 'fiber', look: {}, scene: 'hierarchy',
    fig: "從肌肉到肌節",
  },
  {
    kicker: '3.2', title: "肌絲滑動", sub: "肌動蛋白、肌凝蛋白與肌節的各個帶",
    body: `
      <p class="lede">肌節縮短時,沒有任何一條肌絲變短。細肌絲滑過粗肌絲,把肌節的兩端拉近。</p>
      <ul>
        <li><b>細肌絲</b>(紅色)主要是<b>肌動蛋白</b>,固定在肌節兩端的 <b>Z 盤</b>上。</li>
        <li><b>粗肌絲</b>(藍色)是<b>肌凝蛋白</b>,由 <b>M 線</b>固定在中間。每個肌凝蛋白分子都有一個能抓住肌動蛋白的頭部。</li>
      </ul>
      <p>重疊的部分形成條紋。<b>A 帶</b>是粗肌絲的長度;<b>I 帶</b>在 Z 盤兩側,只有細肌絲;<b>H 區</b>在 A 帶中間,只有粗肌絲。</p>
      <p>圖中,當肌凝蛋白的頭部把細肌絲拉向 M 線時,Z 盤就靠攏。注意這些帶:<b>A 帶的長度不變</b>(粗肌絲沒有改變),而 <b>I 帶與 H 區縮小</b>,H 區在完全收縮時縮小到消失。1954 年做出的這項觀察,就是肌絲滑動模型的證據。</p>
      <p>每條肌原纖維上的每個肌節同時縮短,所以整條肌纖維就縮短了。</p>`,
    cam: { target: [ST.sarcomere, 3.6, 0], az: -8, el: 10, dist: 38 }, lit: 'thin', look: {}, scene: 'sarcomere',
    fig: "肌節縮短",
  },
  {
    kicker: '3.2', title: "從神經到橫橋", sub: "神經肌肉接合處、鈣與橫橋循環",
    body: `
      <p class="lede">骨骼肌只有在運動神經元下達指令時才會收縮,而這個指令必須轉變成肌絲上的化學事件。</p>
      <ol>
        <li>在<b>神經肌肉接合處</b>,運動神經元釋放<b>乙醯膽鹼(ACh)</b>,與肌纖維膜上的受體結合。</li>
        <li>這會在肌纖維中引發動作電位,沿著肌纖維膜與橫小管往下傳。</li>
        <li>肌漿網把<b>鈣離子(Ca²⁺)</b>釋放到肌絲之間。</li>
        <li>鈣與<b>肌鈣蛋白</b>結合,使<b>原肌球蛋白</b>離開肌動蛋白上的結合位置。</li>
        <li>肌凝蛋白頭部與肌動蛋白結合並拉動,就是圖中演示的循環。</li>
      </ol>
      ${tbl(["橫橋循環", ''], M.STEPS.map((x, i) => [`${i + 1}`, x.say]))}
      <p>ATP 不只是提供動力,也需要用來<i>釋放</i>頭部。人死後 ATP 耗盡,頭部會一直鎖在肌動蛋白上:這就是<b>屍僵</b>的僵硬。</p>
      <p>神經停止放電時,收縮就結束:乙醯膽鹼酯酶分解 ACh,鈣被泵回肌漿網(這也要用 ATP),原肌球蛋白再次蓋住結合位置。</p>`,
    cam: { target: [ST.crossbridge, 3.0, 0], az: -8, el: 8, dist: 46 }, lit: 'myosin', look: {}, scene: 'crossbridge',
    fig: "橫橋循環",
  },
  {
    kicker: '3.3', title: "單收縮、加成作用與強直收縮", sub: "肌肉如何調節力量;運動單位",
    body: `
      <p class="lede">纖維中的一個動作電位會引起一次<b>單收縮</b>:一次短暫的拉力,在不到一秒內升起又落下。平滑而有力的動作,來自單收縮的疊加,也來自動用更多的肌纖維。</p>
<p>這張圖畫出一條示意性的曲線,表示一秒內肌肉的張力,而刺激(藍色)愈來愈密集:</p>
<ul>
<li><b>單一單收縮</b>:每一次都有短短的<b>潛伏期</b>(上一頁的那些步驟)、<b>收縮期</b>和<b>舒張期</b>。刺激相隔很遠時,就會產生各自獨立的單收縮。</li>
<li><b>波形加成</b>:肌纖維還沒舒張就來了第二個刺激,它會疊加在第一個上,張力因此升得更高,因為鈣還沒有被清除。</li>
<li><b>強直收縮</b>:刺激快到肌纖維來不及舒張,張力升到平滑而穩定的最大值。幾乎每一個隨意運動都是一次短暫的強直收縮。</li>
</ul>
<p><b>運動單位</b>是一個運動神經元和它所控制的全部肌纖維。負責精細動作的肌肉(眼睛、手指)運動單位很小,只有幾條肌纖維;維持姿勢的大肌肉,運動單位則有數百到數千條。要用更大的力,神經系統會<b>徵召</b>更多、更大的運動單位。</p>
<p>即使在休息時,仍有少數運動單位一直在活動,使肌肉保持微微的緊實:這就是<b>肌張力</b>。</p>`,
    cam: { target: [ST.twitch, 3.0, 0], az: -6, el: 6, dist: 52 }, lit: 'tension', look: {}, scene: 'twitch',
    fig: "單收縮、加成、強直收縮",
  },
  {
    kicker: '3.4', title: "收縮所需的能量", sub: "磷酸肌酸、糖解作用、有氧呼吸;疲勞",
    body: `
      <p class="lede">運作中的肌肉很快就用掉 ATP,而一條肌纖維只儲存了幾秒鐘的量。它靠著在三種製造 ATP 的方式之間切換,才能持續工作。</p>
${tbl(['source', 'lasts'], M.SOURCES.map(x => [x.name, x.lasts]))}
<ul>
<li><b>磷酸肌酸</b>把它的磷酸基直接交給 ADP:這是最快的補充方式,短跑衝刺時就會用完。</li>
<li><b>無氧糖解作用</b>不用氧就把葡萄糖分解,每個葡萄糖產生 ${M.ATP_PER_GLUCOSE.anaerobic} 個 ATP 和<b>乳酸</b>。它很快,但很浪費。</li>
<li>粒線體中的<b>有氧呼吸</b>用氧把葡萄糖和脂肪酸完全氧化,每個葡萄糖約產生 ${M.ATP_PER_GLUCOSE.aerobic} 個 ATP。它啟動得慢,但供應了長時間運動幾乎全部的能量。</li>
</ul>
<p>這張圖畫出兩分鐘劇烈運動中的示意模式:每一種來源達到高峰後,就讓位給下一種。運動結束後,身體會繼續大口呼吸,以補回氧氣和磷酸肌酸,並清除乳酸(運動後過量氧耗,過去稱為氧債)。</p>
<p>肌纖維各不相同。<b>慢氧化型</b>肌纖維(紅色,因為有肌紅素和許多微血管)以有氧方式運作,不易疲勞:用於維持姿勢、長跑。<b>快糖解型</b>肌纖維(顏色較淡)收縮又強又快,但很快就累:用於衝刺、舉重。</p>`,
    cam: { target: [ST.energy, 2.4, 0], az: -6, el: 6, dist: 52 }, lit: 'cp', look: {}, scene: 'energy',
    fig: "ATP 從哪裡來",
  },
  {
    kicker: '3.5', title: "肌肉牽動骨骼", sub: "槓桿、起點與止點、拮抗肌",
    body: `
      <p class="lede">肌肉跨過關節拉動骨骼,使骨骼移動。骨骼是槓桿,關節是它的支點。</p>
<p>每條肌肉都有一個<b>起點</b>,是它附著在不動的那塊骨上的位置;還有一個<b>止點</b>,在會動的那塊骨上。肱二頭肌的起點在肩胛骨,止點在手肘下方的橈骨。</p>
${tbl(['lever', 'arrangement', 'example'], M.LEVERS.map(l => [l.cls, l.order, l.ex]))}
<p>圖中的前臂是<b>第三類槓桿</b>:施力(肱二頭肌,紅色)作用在支點(手肘)和抗力(藍色)之間。假設肱二頭肌的止點離手肘 ${M.ARM.effort} cm,手中拿著 ${M.ARM.kg} kg 的重物,距離手肘 ${M.ARM.load} cm。根據力矩平衡,施力 × ${M.ARM.effort} = 抗力 × ${M.ARM.load},所以肱二頭肌的拉力必須是重物重量的 ${M.ARM.load / M.ARM.effort} 倍:${Math.round(M.LOAD_N)} N × ${M.ARM.load / M.ARM.effort} = ${Math.round(M.EFFORT_N)} N,此時手臂水平。</p>
<p>這是機械上的劣勢(${M.ARM.effort}/${M.ARM.load} = ${M.MA}),但換來了速度和活動範圍:肌肉只要縮短一點點,手就能擺動很遠。</p>
<p>肌肉成對相對運作。做出動作的肌肉是<b>主動肌</b>(原動肌);做相反動作的是<b>拮抗肌</b>,它會放鬆。彎曲手肘時,肱二頭肌是主動肌,肱三頭肌是拮抗肌;伸直手肘時,兩者角色互換。<b>協同肌</b>則協助主動肌。</p>`,
    cam: { target: [ST.lever + 1, 5.4, 0], az: -6, el: 6, dist: 34 }, lit: 'biceps', look: {}, scene: 'lever',
    fig: "當作槓桿的前臂",
  },
];

const tissue = k => ({ text: `${ty(k).name}肌:${ty(k).cells}。`, facts: () => [['control', ty(k).control], ['found', ty(k).where]] });
const level = k => ({ text: `${lv(k).name}: ${lv(k).is}.`, facts: s => [["目前亮起", M.LEVELS[M.cycle(s, 'hierarchy', M.LEVELS.length).k].name]] });
const source = k => ({ text: `${src(k).name}:持續 ${src(k).lasts}。`, facts: s => { const t = M.SPAN * M.U(s, 'energy'); return [['time', `${Math.round(t)} s`], ["目前占比", `峰值的 ${Math.round(100 * src(k).f(t))}%`]]; } });
export const PLATES = {
  skeletal: tissue('skeletal'), cardiac: tissue('cardiac'), smooth: tissue('smooth'),
  muscle: level('muscle'), fascicle: level('fascicle'), fiber: level('fiber'), myofibril: level('myofibril'), sarcomere: level('sarcomere'),
  zdisc: { text: "Z 盤:肌節的邊界。肌節縮短時,它們會一起靠近。", facts: s => [['sarcomere', `${len(s).toFixed(2)}(示意單位)`]] },
  thick: { text: "粗肌絲:肌球蛋白,由 M 線固定在原位。它們的長度就是 A 帶,從不改變。", facts: () => [["A 帶", `${M.SARC.thick}(示意單位)`]] },
  thin: { text: "細肌絲:肌動蛋白,固定在 Z 盤上,朝 M 線滑動。", facts: s => { const b = M.bands(len(s)); return [["I 帶", b.I.toFixed(2)], ["H 區", b.H.toFixed(2)]]; } },
  actin: { text: "細肌絲:肌動蛋白珠,上面有肌球蛋白的結合位。", facts: s => [['now', step(s)]] },
  tropomyosin: { text: "原肌球蛋白蓋在結合位上;與它相連的肌鈣蛋白,在鈣結合時會把它移開。", facts: () => [["移動了", "Ca²⁺ 與肌鈣蛋白結合"]] },
  myosin: { text: "粗肌絲上的一個肌球蛋白頭:它與肌動蛋白結合、轉動、放開,再回到原來的位置。", facts: s => [['now', step(s)]] },
  ions: { text: "來自肌漿網的鈣離子啟動這個循環;ATP 讓每個頭得以釋放並重新復位。", facts: () => [["沒有 ATP 時", "肌球蛋白頭一直結合:屍僵"]] },
  tension: { text: "肌肉中的張力(示意):先是單收縮,然後是加成,再到強直收縮。", facts: s => { const t = M.U(s, 'twitch'); return [['time', `${t.toFixed(2)} s`], ['now', M.phaseAt(t)]]; } },
  stimuli: { text: "每一個刻度是一個傳到肌肉的動作電位。", facts: () => [['stimuli', `這一秒內有 ${M.STIM.length} 次`]] },
  atp: source('atp'), cp: source('cp'), glyco: source('glyco'), aero: source('aero'),
  now: { text: "這次用力已持續多久。", facts: s => [['time', `${Math.round(M.SPAN * M.U(s, 'energy'))} s`]] },
  humerus: { text: "上臂,肱二頭肌的起點就在這裡(在上方的肩胛骨)。", facts: () => [['bone', 'humerus']] },
  fulcrum: { text: "手肘:前臂轉動的支點。", facts: () => [['joint', 'hinge']] },
  forearm: { text: "前臂:一個第三類槓桿。", facts: () => [["施力臂", `${M.ARM.effort} cm`], ["抗力臂", `${M.ARM.load} cm`], ["機械利益", `${M.MA}`]] },
  load: { text: `手中拿著一個 ${M.ARM.kg} kg 的重物(假設)。`, facts: () => [['weight', `${Math.round(M.LOAD_N)} N`]] },
  biceps: { text: "肱二頭肌,是屈肘的主動肌。它的止點靠近支點,所以拉力比重物的重量大得多。", facts: () => [["所需施力", `${Math.round(M.EFFORT_N)} N,手臂水平`], ['antagonist', "肱三頭肌"]] },
};
