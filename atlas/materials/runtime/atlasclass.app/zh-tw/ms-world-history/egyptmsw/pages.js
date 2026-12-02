// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "古埃及與庫什", sub: "尼羅河上的王國",
    body: `
      <p class="lede">埃及大部分是沙漠。但${blue("尼羅河")}貫穿其中,兩岸有一條狹長的${red("肥沃的農田")}帶。世界上延續最久的文明之一,就在這條帶子上興起。</p>
      <p>埃及的國王稱為<b>法老</b>(pharaoh),統治了約 3,000 年。他們建造的金字塔和神殿至今仍然屹立,書記官則用<b>象形文字</b>(hieroglyphs)書寫。在南邊上游的努比亞,興起了另一個偉大的王國:<b>庫施</b>(Kush),它是埃及的貿易夥伴、對手,有一段時間還成為埃及的統治者。</p>`,
    cam: { target: camAt(32, 24), az: 0, el: 62, dist: 60 }, lit: 'upper', look: { unite: 0, kush: 0 }, scene: 'map',
    fig: "尼羅河與它的河谷",
  },
  {
    kicker: '3.1', title: "尼羅河的恩賜", sub: "洪水、黑土地與紅土地",
    body: `
      <p class="lede">尼羅河長約 ${k(M.NILE_KM)} 公里,是地球上最長的兩條河流之一。它<b>向北</b>流,從東非的山區流向地中海。</p>
      <p>每年夏天,遠在南方的雨水讓河水上漲,漫出河岸。水退之後,留下一層深色而肥沃的淤泥。希臘歷史學家希羅多德稱埃及為「尼羅河的贈禮」。</p>
      ${rows(['season', "發生了什麼"], [["阿凱特(Akhet)", "洪水期,6 月到 9 月"], ["佩雷特(Peret)", "在濕潤的淤泥中播種與生長"], ["謝穆(Shemu)", "收成,河水水位低的時候"]])}
      <p>埃及人把他們的農田稱為<b>凱美特</b>(Kemet),意思是「黑土地」,因為土壤是黑色的;周圍的沙漠則稱為「紅土地」。沙漠也保護埃及不受入侵者侵擾。一種稱為<b>桔槔</b>(shaduf)的工具,是一根掛著水桶的長桿,在乾季把河水提到田裡。</p>`,
    cam: { target: [ST.nile, 0.4, 0.4], az: 0, el: 30, dist: 26 }, lit: 'inundation', look: { unite: 0, kush: 0 }, scene: 'nile',
    fig: "尼羅河的一年",
  },
  {
    kicker: '3.2', title: "法老與統一的埃及", sub: "上埃及與下埃及合而為一",
    body: `
      <p class="lede">起初有兩個王國:${red("上埃及")},是南方狹長的河谷;以及${blue("下埃及")},是北方寬闊的三角洲。(它們是依河流命名的:上游是「上」。)約在 ${bce(M.UNITE)},上埃及的一位國王,後人記得他叫納爾邁(Narmer)或美尼斯(Menes),把兩者統一起來。</p>
      <p>從那時起,埃及的國王戴上雙王冠。後來他們被稱為<b>法老</b>,意思是「大宅」。埃及人相信法老是人間的神,維持秩序,也讓尼羅河泛濫。同一家族相繼的統治者稱為<b>王朝</b>(dynasty)。</p>
      ${rows(["從上方看", 'role'], M.CLASSES)}
      <p>大多數埃及人是農民。他們以農作物繳稅,當河水淹沒田地時,就替法老的建築工程做工。</p>`,
    cam: { target: camAt(31.5, 27.6), az: 0, el: 62, dist: 36 }, lit: 'lower', look: { unite: 1, kush: 0 }, scene: 'map',
    fig: "兩片土地合而為一",
  },
  {
    kicker: '3.3', title: "宗教與來世", sub: "許多神、木乃伊與稱量心臟",
    body: `
      <p class="lede">埃及人崇拜許多神,並相信人死後生命還會繼續,來世就像埃及本身一樣。</p>
      ${rows(['god', 'who'], M.GODS)}
      <ul class="rules">
        <li>要繼續活下去,身體必須保存下來。祭司製作<b>木乃伊</b>(mummy):取出內臟,用一種叫泡鹼(natron)的鹽把身體弄乾,再用亞麻布包起來。這大約需要 ${M.MUMMY_DAYS} 天。</li>
        <li>墓室裡放滿食物、家具和財寶,供來世使用,牆上還畫著祈禱文和咒語。</li>
        <li>在來世,阿努比斯神會稱量死者的${red('heart')},其中記錄著他們的所作所為,並與${blue("瑪亞特的羽毛")}對照。瑪亞特(Ma’at)是真理女神。心臟不比羽毛重的人,可以通過,進入幸福的來世。</li>
      </ul>`,
    cam: { target: [ST.pyr + 9.5, 1.6, 0], az: 0, el: 14, dist: 13 }, lit: 'heart', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "稱量心臟",
  },
  {
    kicker: '3.4', title: "金字塔", sub: "法老的陵墓",
    body: `
      <p class="lede">金字塔是古王國法老的陵墓。第一座,是左塞爾王的階梯金字塔,約建於 ${bce(M.DJOSER)}。</p>
      <p>最大的是吉薩的<b>大金字塔</b>(Great Pyramid),約在 ${bce(M.KHUFU.y)} 為胡夫建造。它高約 ${M.KHUFU.h} 公尺,每邊底部長約 ${M.KHUFU.base} 公尺,由約 ${(M.KHUFU.blocks / 1e6).toFixed(1)} 百萬塊石頭砌成。將近 4,000 年來,人類建造的東西沒有比它更高的。</p>
      <ul class="rules">
        <li>建造者把石塊一層一層堆疊,稱為<b>層</b>(course),用木橇沿著斜坡拖上去(圖中畫了 ${M.BUILD.courses} 層,而不是 200 多層)。</li>
        <li>完工後,光滑的白色外層石塊覆蓋了階梯。</li>
        <li>工人並不是人們以前以為的奴隸。專家估計,有 ${k(M.KHUFU.workers[0])} 到 ${k(M.KHUFU.workers[1])} 名領薪水的工人與農民,吃麵包、喝啤酒,花了大約 20 年建成。</li>
      </ul>
      <p>這麼大的工程,顯示法老擁有多大的權力:要規劃它,並供養、組織工人,需要一個強大的政府。</p>`,
    cam: { target: [ST.pyr + 1, 1.4, 0.6], az: 24, el: 28, dist: 34 }, lit: 'course', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "一層一層",
  },
  {
    kicker: '3.5', title: "象形文字與三個王國", sub: "文字,與 3,000 年的歷史",
    body: `
      <p class="lede">埃及的書記官用<b>象形文字</b>書寫,那是數百個圖形符號,寫在石頭上,也寫在<b>莎草紙</b>(papyrus)上,這是用尼羅河蘆葦做成的紙。</p>
      <p>一千多年來,沒有人能讀懂它們。後來在 ${M.ROSETTA.found},法國士兵發現了<b>羅塞塔石碑</b>(Rosetta Stone):上面刻著 ${bce(M.ROSETTA.decree)} 在 ${M.ROSETTA.scripts.join(', ')} 頒布的一道詔令。尚—弗朗索瓦·商博良(Jean-François Champollion)利用其中的希臘文,在 ${M.ROSETTA.read} 解讀出象形文字。</p>
      ${rows(['period', 'about', "以何聞名"], M.KINGDOMS.map(K => [K.name, `${bce(K.from)}–${bce(K.to)}`, K.what]))}
      <p>新王國的統治者包括<b>哈特謝普蘇特</b>(約 ${bce(M.HATSHEPSUT.from)}–${bce(M.HATSHEPSUT.to)}),她是少數女法老之一,以及建造阿布辛貝的<b>拉美西斯二世</b>(${bce(M.RAMSES.from)}–${bce(M.RAMSES.to)})。</p>`,
    cam: { target: [ST.time + 1.8, 1.2, 0], az: 0, el: 22, dist: 56 }, lit: 'rosetta', look: { unite: 0, kush: 0 }, scene: 'time',
    fig: "三個王國與一塊石碑",
  },
  {
    kicker: '3.6', title: "庫施王國", sub: "努比亞,在尼羅河上游",
    body: `
      <p class="lede">埃及南邊,越過稱為瀑布(cataracts)的急流,就是<b>努比亞</b>(Nubia)。那裡的${red("庫施")}王國因黃金、象牙、烏木和沿河貿易而致富。</p>
      <ul class="rules">
        <li>埃及和庫施貿易往來,也交戰了好幾個世紀。在新王國時期,埃及征服了庫施,庫施人也採用許多埃及的習俗與神。</li>
        <li>後來情勢逆轉。約在 ${bce(M.KUSH.piye)},庫施國王皮耶(Piye)向北進軍,征服了${blue("埃及")}。庫施的國王以法老的身分統治埃及,稱為第 25 王朝,直到亞述人在 600 年代 BCE 把他們趕回南方。</li>
        <li>庫施把首都南遷到<b>麥羅埃</b>(Meroë),那是煉鐵中心。庫施建造的金字塔比埃及還多,也發展出自己的文字。</li>
      </ul>
      <p>庫施一直延續到約 ${M.KUSH.end} CE,也就是離開埃及約一千年之後。</p>`,
    cam: { target: camAt(32, 23), az: 0, el: 62, dist: 56 }, lit: 'kush', look: { unite: 0, kush: 1 }, scene: 'map',
    fig: "庫施征服埃及",
  },
];

export const PLATES = {
  land: { text: "東北非:河流兩側都是沙漠。", facts: () => [] },
  nile: { text: "尼羅河,向北流入地中海。", facts: () => [['length', `約${k(M.NILE_KM)}公里`]] },
  upper: { text: "上埃及:南方狹長的河谷,位於上游。", facts: () => [] },
  lower: { text: "下埃及:北方寬闊潮濕的三角洲,河流在入海前分成許多支流。", facts: s => [['now', M.united(s.c) > 0.5 ? "與上埃及統一" : "一個獨立的王國"], ['united', `about ${bce(M.UNITE)}`]] },
  egypt: { text: "埃及,庫施在 700 年代 BCE 征服了它。", facts: () => [] },
  kush: { text: "庫施,位於埃及以南的努比亞:盛產黃金,後來以鐵聞名。", facts: () => [["征服埃及", `about ${bce(M.KUSH.piye)}`], ["延續到", `約 ${M.KUSH.end} CE`]] },
  places: { text: "尼羅河沿岸的一些重要地點。", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  desert: { text: "紅土地:幾乎不下雨的沙漠。它保護埃及不受入侵者侵擾。", facts: () => [] },
  blackland: { text: "黑土地:凱美特(Kemet),河岸黑色的肥沃農田。", facts: () => [] },
  silt: { text: "淤泥:洪水留下的泥,每年更新土壤。", facts: () => [] },
  river: { text: "尼羅河在平常的水位。", facts: () => [] },
  inundation: { text: "洪水:尼羅河每年夏天上漲,淹沒田地。", facts: s => [['now', M.season(s.c)]] },
  crops: { text: "小麥、大麥和亞麻,洪水退去時種在濕潤的淤泥中。", facts: () => [] },
  shaduf: { text: "桔槔(shaduf):立在柱子上的一根長桿,一端掛水桶,另一端掛重物,用來提水。", facts: () => [] },
  pyramid: { text: "吉薩的胡夫大金字塔。", facts: () => [['built', `about ${bce(M.KHUFU.y)}`], ['height', `約 ${M.KHUFU.h} m`], ['base', `每邊約 ${M.KHUFU.base} 公尺`], ['blocks', `約 ${(M.KHUFU.blocks / 1e6).toFixed(1)} million`]] },
  course: { text: "正在鋪設的一層:先鋪好一層石塊,再鋪下一層。", facts: s => [['course', `${Math.min(M.BUILD.courses, Math.floor(M.laid(s.c)) + 1)}／${M.BUILD.courses}（已畫出）`]] },
  ramp: { text: "用泥磚與碎石堆成的斜坡,隨金字塔增高而加高。工人團隊用木橇把每塊石頭拖上去。", facts: () => [] },
  scales: { text: "稱量心臟,出自《死者之書》:阿努比斯神掌管天平。", facts: () => [] },
  heart: { text: "心臟,埃及人相信它記錄著一個人的行為與想法。", facts: () => [] },
  feather: { text: "瑪亞特的羽毛:真理、正義與正確的秩序。", facts: () => [] },
  timeline: { text: "埃及的歷史,從約 3200 BCE 開始。", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  kingdoms: { text: "古王國、中王國與新王國:強大而統一的長期統治時期。", facts: () => M.KINGDOMS.map(K => [K.name, `約${bce(K.from)}–${bce(K.to)}歲`]) },
  events: { text: "埃及歷史上的一些事件。", facts: () => M.EVENTS.map(e => [`${e.c ? 'about ' : ''}${bce(e.y)}`, e.text]) },
  cursor: { text: "時間軸目前走到的年份。", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  rosetta: { text: "羅塞塔石碑:同一道詔令寫了三次,分別用象形文字、世俗體和希臘文。", facts: () => [['decree', bce(M.ROSETTA.decree)], ['found', `${M.ROSETTA.found}`], ['deciphered', `${M.ROSETTA.read},由商博良解讀`]] },
};
