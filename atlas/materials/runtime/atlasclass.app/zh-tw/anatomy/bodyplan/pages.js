// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const lvl = s => M.LEVELS[M.cycle(s, 'levels', M.LEVELS.length).k];
const term = s => M.TERMS[M.cycle(s, 'terms', M.TERMS.length).k];
const cav = k => M.CAVITIES.find(c => c.key === k);
const tis = k => M.TISSUES.find(t => t.key === k);
const sys = s => M.SYSTEMS[M.cycle(s, 'systems', M.SYSTEMS.length).k];
const tempU = s => M.U(s, 'negative');

export const PAGES = [
  {
    kicker: "第 1 章", title: "身體的架構", sub: "組織層次、解剖學用語與恆定性",
    body: `
      <p class="lede">解剖學研究身體的結構:有什麼、在哪裡。生理學研究身體的功能:各部分如何運作。兩者密不可分,因為一個部分的構造,正好說明它能做什麼。</p>
      <p>身體是分層建構的,每一層都由前一層組成。圖中以心臟為例,一層一層往上爬:</p>
      <ul>
        <li><b>化學層次</b>:原子,以及它們組成的分子(水、蛋白質)。</li>
        <li><b>細胞層次</b>:細胞,是有生命的最小單位。這裡是一個心肌細胞。</li>
        <li><b>組織層次</b>:一群相似的細胞共同完成一項任務:心肌組織。</li>
        <li><b>器官層次</b>:兩種以上的組織組成有特定功能的構造:心臟。</li>
        <li><b>器官系統層次</b>:一些器官一起運作:心血管系統,即心臟與血管。</li>
        <li><b>個體層次</b>:整個人,${M.SYSTEMS.length}個器官系統同時運作。</li>
      </ul>
      <p>這一章為全書打下基礎:解剖學家用來說明位置的用語、身體如何分成不同的區域與體腔、四種組織,以及<b>恆定性</b>,也就是每個系統都努力維持的穩定內在狀態。</p>`,
    cam: { target: [ST.levels + 1.5, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'organ', look: {}, scene: 'levels',
    fig: "組織層次",
  },
  {
    kicker: '1.1', title: "解剖學姿勢與方向用語", sub: "上、前、內側、近端、淺層,以及它們的相反詞",
    body: `
      <p class="lede">人躺下或轉身時,「上方」和「前面」就會改變。解剖學為了避免這種混亂,把每個身體都當作站在同一個固定姿勢來描述。</p>
      <p>在<b>解剖學姿勢</b>中,身體直立,面向前方,雙腳併攏,手臂垂在身側,手掌朝前。「右」和「左」永遠是那個人自己的右左,而不是觀看者的:圖中那個人的右側,在你的左邊。</p>
      ${tbl(['term', 'opposite', 'means', 'example'], M.TERMS.map(t => [t.a, t.b, t.say, t.ex]))}
      <p><b>近端</b>與<b>遠端</b>用於肢體(也用於一些管道,例如腎小管的各段):肩膀在手肘的近端,手指在手腕的遠端。在人體中,<b>前</b>與<b>腹側</b>意思相同(肚子那一側),<b>後</b>與<b>背側</b>意思相同(背的那一側)。</p>
      <p>這些用語是在比較兩個構造,所以句子要同時說出兩者:「膝蓋在髖部的遠端」是完整的敘述;「膝蓋在遠端」就不是。</p>`,
    cam: { target: [ST.terms, 5.2, 0], az: -32, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'terms',
    fig: "方向用語",
  },
  {
    kicker: '1.2', title: "切面與剖面", sub: "矢狀面、冠狀面與橫切面",
    body: `
      <p class="lede">為了看見身體內部,解剖學家與掃描儀會沿著稱為「切面」的平面,真的切開或在影像中切開身體。沿著切面切出來的截面,稱為剖面。</p>
      ${tbl(['plane', "把身體分成"], M.PLANES.map(p => [p.name, p.cuts]))}
      <ul>
        <li><b>矢狀面</b>由前往後垂直延伸。<b>正中矢狀面</b>(中線面)從正中間通過;其他的矢狀面稱為旁矢狀面。</li>
        <li><b>冠狀面</b>(又稱額狀面)從一側到另一側垂直延伸。</li>
        <li><b>橫切面</b>水平延伸。腹部的電腦斷層(CT)或磁振造影(MRI)「切片」,通常是橫切面。</li>
      </ul>
      <p>圖中讓每個切面依序掃過身體。同一個器官在不同的切面看起來不一樣,所以放射科醫師一定會說明影像是哪個切面。</p>`,
    cam: { target: [ST.planes, 5.0, 0], az: -38, el: 16, dist: 30 }, lit: 'plane', look: {}, scene: 'planes',
    fig: "三種切面",
  },
  {
    kicker: '1.3', title: "體腔與分區", sub: "背側腔與腹側腔;象限與區域",
    body: `
      <p class="lede">器官位在封閉的空間裡,這些空間稱為體腔。體腔保護器官,也讓器官能活動並改變大小,例如肺和胃。</p>
      <ul>
        <li><b>背側腔</b>(藍色)在後方:位於頭骨內的<b>顱腔</b>容納腦;位於脊柱內的<b>椎管</b>容納脊髓。兩者的內襯都是腦脊髓膜。</li>
        <li><b>腹側腔</b>(紅色)在前方,大得多。<b>橫膈膜</b>把它分成上方的<b>胸腔</b>(肺在各自的胸膜腔裡,心臟在心包腔裡,位於稱為縱隔的中間區域)與下方的<b>腹盆腔</b>:<b>腹腔</b>(胃、腸、肝、脾)在上,<b>骨盆腔</b>(膀胱、直腸、生殖器官)在下。</li>
      </ul>
      <p>薄薄的雙層<b>漿膜</b>襯在腹側腔內,並包覆腔內的器官:肺外有胸膜,心臟外有心包膜,腹部有腹膜。兩層之間的液體,讓器官能無摩擦地滑動。</p>
      <p>為了說明疼痛或器官的位置,臨床上會把腹部分成${M.QUADRANTS.length}個<b>象限</b>(${M.QUADRANTS.join(', ')}),或者更細地分成${M.REGIONS}個<b>區域</b>,排成三乘三的方格。闌尾炎的疼痛,典型上會集中在右下象限。</p>`,
    cam: { target: [ST.cavities, 5.6, 0], az: -62, el: 8, dist: 26 }, lit: 'thoracic', look: {}, scene: 'cavities',
    fig: "背側腔與腹側腔",
  },
  {
    kicker: '1.4', title: "四種組織", sub: "上皮組織、結締組織、肌肉組織與神經組織",
    body: `
      <p class="lede">身體裡的每個器官,都只由四種組織構成,只是比例與排列方式不同。</p>
      ${tbl(['tissue', 'does', 'examples'], M.TISSUES.map(t => [t.name, t.does, t.ex]))}
      <ul>
        <li><b>上皮組織</b>的細胞一個挨著一個排成片狀,細胞之間幾乎沒有東西,下方是<b>基底膜</b>。它本身沒有血管。上皮依層數(單層:一層;複層:多層)與細胞形狀(鱗狀:扁平;立方狀;柱狀:高柱形)來命名。</li>
        <li><b>結締組織</b>正好相反:少數細胞散布在大量的<b>細胞外基質</b>中,基質由蛋白質纖維(膠原纖維、彈性纖維、網狀纖維)與基質物質組成。基質決定了組織的性質:骨頭中堅硬,軟骨中有彈性,血液中是液體。</li>
        <li><b>肌肉組織</b>的細胞會縮短。骨骼肌受意識控制,牽動骨頭;心肌推動心臟跳動;平滑肌擠壓中空的器官與血管。</li>
        <li><b>神經組織</b>由傳導電訊號的神經元,以及支持它們的神經膠質細胞組成。</li>
      </ul>
      <p>胃同時有這四種組織:內襯的上皮、包覆連結的結締組織、攪動食物的平滑肌,以及控制它的神經。</p>`,
    cam: { target: [ST.tissues + 1.5, 1.2, 0], az: -8, el: 24, dist: 58 }, lit: 'epi', look: {}, scene: 'tissues',
    fig: "四種組織",
  },
  {
    kicker: '1.5', title: "恆定性與負回饋", sub: "設定點、受器、控制中心、效應器",
    body: `
      <p class="lede">外面的氣溫起起落落,餐點有時吃有時不吃,你有時奔跑有時靜坐。體內的體溫、血糖、血壓與血液 pH,卻維持在很窄的範圍內。把它們維持在這個範圍,就是<b>恆定性</b>。</p>
      <p>大部分的恆定靠<b>負回饋</b>來完成:某個變數發生變化,就會引發反應,把這個變數推回相反的方向。每個迴路都有相同的組成:</p>
      <ul>
        <li><b>刺激</b>:受控變數的變化。</li>
        <li><b>受器</b>(感應器)偵測到這個變化。</li>
        <li><b>控制中心</b>把它與<b>設定點</b>比較,並決定要做出什麼反應。以體溫來說,控制中心是下視丘,設定點接近 ${M.SET} °C。</li>
        <li><b>效應器</b>,也就是肌肉或腺體,負責執行反應。</li>
      </ul>
      <p>圖中演示了示意性的一小時。運動使身體升溫,趨近 ${M.TEMP.hot.toFixed(1)} °C:汗腺分泌汗水,皮膚血管擴張,散失熱量,體溫便回降。之後,寒冷使體溫降向 ${M.TEMP.cold.toFixed(1)} °C:骨骼肌顫抖,皮膚血管收縮,把熱量留住。不管是哪一種,反應都是<i>對抗</i>這個變化。</p>
      <p>由於校正是在變化發生之後才開始,受控變數不會剛好停在設定點上。它會在設定點附近的一小段範圍內上下擺動,這就是實驗報告上寫的正常範圍。</p>`,
    cam: { target: [ST.negative, 4.4, 0], az: -6, el: 8, dist: 52 }, lit: 'loop', look: {}, scene: 'negative',
    fig: "體溫維持在設定點",
  },
  {
    kicker: '1.5', title: "正回饋", sub: "反應會放大變化,直到某件事使它結束",
    body: `
      <p class="lede">在<b>正回饋</b>中,反應會把變數往同一個方向推得更遠。如果一直持續下去會很危險,所以身體只在必須快速完成的事件上使用它,而且要由迴路之外的某件事來結束它。</p>
      <p>分娩是典型的例子,圖中就演示了這個過程:</p>
      <ol>
        <li>胎兒的頭壓在子宮頸上,把它撐開。</li>
        <li>牽張受器把訊號傳給下視丘。</li>
        <li>腦下垂體後葉把<b>催產素</b>(藍色)釋放到血液中。</li>
        <li>催產素使子宮收縮得更用力,讓頭更用力地壓向子宮頸。</li>
      </ol>
      <p>圖中每一次宮縮的強度,都是前一次的${M.LABOR.grow}倍。迴路在胎兒出生時結束:拉扯停止,訊號也跟著停止。</p>
      <p>血液凝固是另一個例子:黏在破裂血管上的血小板會釋放化學物質,吸引更多血小板,直到血栓把破口封住。考試時,要問這個反應是減少變化(負回饋),還是增加變化(正回饋)。</p>`,
    cam: { target: [ST.positive, 4.6, 0], az: -6, el: 8, dist: 52 }, lit: 'ploop', look: {}, scene: 'positive',
    fig: "宮縮愈來愈強",
  },
  {
    kicker: '1.6', title: "器官系統", sub: "十一個系統,一個個體",
    body: `
      <p class="lede">本書接下來會一個系統一個系統地介紹身體。為了方便學習才把它們分開,但沒有任何一個系統是單獨運作的。</p>
      ${tbl(['system', "主要器官", "主要功能"], M.SYSTEMS.map(x => [x.name, x.organs, x.does]))}
      <p>以一次呼吸為例:呼吸系統帶入氧氣,心血管系統把氧氣送到肌肉,肌肉用它來牽動骨骼系統的一塊骨頭,這個動作是神經系統下的命令,而泌尿系統與呼吸系統稍後會清除廢物。每一個恆定迴路,也都是這樣跨越不同系統。</p>
      <p>有兩個系統負責身體的控制:<b>神經系統</b>,以電訊號進行,快速而精確;以及<b>內分泌系統</b>,以血液中的激素進行,較慢但作用廣泛。</p>`,
    cam: { target: [ST.systems, 4.6, 0], az: -6, el: 8, dist: 38 }, lit: 'osys', look: {}, scene: 'systems',
    fig: "十一個器官系統",
  },
];

const level = k => ({ text: `${M.LEVELS.find(l => l.key === k).name}層次:${M.LEVELS.find(l => l.key === k).ex}。`, facts: s => [["目前亮起", lvl(s).name]] });
const cavity = k => ({ text: `${cav(k).name.toLowerCase()},屬於${cav(k).side}腔的一部分。`, facts: () => [['holds', cav(k).holds]] });
const tissue = k => ({ text: `${tis(k).name}組織:${tis(k).does}。`, facts: () => [['examples', tis(k).ex]] });
export const PLATES = {
  chem: level('chem'), cell: level('cell'), tissue: level('tissue'), organ: level('organ'), system: level('system'), organism: level('organism'),
  person: { text: "解剖學姿勢中的身體:直立、面向前方、手臂垂在身側、手掌朝前。右與左是那個人自己的右左。", facts: () => [["用於", "所有方向用語"]] },
  pair: { text: "一組方向用語,彼此意思相反。", facts: s => [['red', term(s).a], ['blue', term(s).b], ['example', term(s).ex]] },
  personP: { text: "身體一次被一個切面切開。", facts: () => [['planes', M.PLANES.length]] },
  plane: { text: "一個切面。", facts: s => { const p = M.PLANES[M.cycle(s, 'planes', 3).k]; return [['plane', p.name], ["分成", p.cuts]]; } },
  shell: { text: "透視的體壁。背側腔為藍色,腹側腔為紅色。", facts: () => [["把腹側腔分隔開來的", "橫膈膜"]] },
  cranial: cavity('cranial'), vertebral: cavity('vertebral'), thoracic: cavity('thoracic'), abdominal: cavity('abdominal'), pelvic: cavity('pelvic'),
  diaphragm: { text: "橫膈膜:位於胸腔與腹盆腔之間的圓頂狀骨骼肌,是主要的呼吸肌。", facts: () => [['above', "胸腔"], ['below', "腹盆腔"]] },
  epi: tissue('epi'), conn: tissue('conn'), mus: tissue('mus'), nerv: tissue('nerv'),
  temp: { text: "一小時內的體溫(示意曲線):運動使它上升,寒冷使它下降,每次都被拉回設定點。", facts: s => [['now', `${M.tempAt(tempU(s)).toFixed(1)} °C`], ['effectors', M.effectorAt(tempU(s))]] },
  setpoint: { text: "下視丘用來比較的設定點。", facts: () => [['temperature', `約 ${M.SET} °C`]] },
  loop: { text: "負回饋迴路:反應與刺激相反。", facts: () => M.LOOP.map((n, i) => [n.toLowerCase(), M.LOOP_SAY[i]]) },
  contraction: { text: "分娩時每次宮縮的強度(示意):一次比一次更強,直到胎兒出生。", facts: s => [['now', M.laborStep(M.U(s, 'positive'))]] },
  ploop: { text: "正回饋迴路:反應使刺激增強。", facts: () => [["結束於", "胎兒出生"]] },
  oxytocin: { text: "催產素,由下視丘製造,由腦下垂體後葉釋放;它使子宮收縮。", facts: () => [['effect', "更強的宮縮"]] },
  personS: { text: "整個個體:每個系統一起運作。", facts: () => [['systems', M.SYSTEMS.length]] },
  osys: { text: "一次一個器官系統。", facts: s => [['system', sys(s).name], ['organs', sys(s).organs], ['does', sys(s).does]] },
};
