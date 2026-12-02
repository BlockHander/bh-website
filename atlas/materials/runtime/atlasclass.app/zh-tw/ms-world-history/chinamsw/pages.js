// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));

export const PAGES = [
  {
    kicker: "第 6 章", title: "古代中國", sub: "從黃河到漢帝國",
    body: `
      <p class="lede">中華文明在 3,000 多年前於黃河沿岸興起,至今不曾中斷,只是不斷變化。</p>
      <p>中國歷史上大部分時間由<b>王朝</b>統治,也就是權力由父母傳給子女的家族。這一章要追蹤最早的四個王朝:商、周、秦、漢。在它們的統治下,中國有了文字、偉大的老師、第一位皇帝,以及一個和羅馬一樣大的帝國。</p>
      <p>圖中以<span style="color:var(--red)">紅色</span>顯示每個王朝掌握的土地,年代從約 ${yr(D.shang.a)} 推移到 ${yr(D.han.b)}。看看周朝如何分裂成互相征戰的諸侯國,秦朝與漢朝又如何把它們合成一個帝國。</p>`,
    cam: { target: camAt(104, 33), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: { silk: 0 }, scene: 'map',
    fig: "古代中國的各個王朝",
  },
  {
    kicker: '6.1', title: "土地", sub: "兩條大河,以及山脈與沙漠築成的屏障",
    body: `
      <p class="lede">中國最早的文明在華北平原上興起,沿著長約 ${k(M.RIVERS.huang.km)} 公里的<b>黃河</b>(Huang He)發展。</p>
      <ul class="rules">
        <li>黃河帶著從沙漠吹來的黃色泥沙,稱為<b>黃土</b>(loess)。洪水把黃土鋪開,讓土壤肥沃,適合種小米和小麥。</li>
        <li>它的洪水也淹死許多人,沖走村莊,所以被稱為「中國之患」。要築堤、開渠來控制它,需要許多人的勞力,由統治者來組織。</li>
        <li>在南方,長約 ${k(M.RIVERS.yangtze.km)} 公里、亞洲最長的河流<b>長江</b>(Yangtze,Chang Jiang),灌溉著稻田。</li>
      </ul>
      <p>喜馬拉雅山脈、高聳的青藏高原、塔克拉瑪干沙漠與戈壁沙漠,以及太平洋,把中國與其他早期文明隔開。與外界隔絕的中國人發展出自己的方式,並把自己的土地視為<b>中國</b>(Middle Kingdom,中央之國),也就是世界的中心。</p>`,
    cam: { target: camAt(102, 33), az: 0, el: 62, dist: 72 }, lit: 'rivers', look: { silk: 0 }, scene: 'map',
    fig: "兩條大河,被屏障環繞",
  },
  {
    kicker: '6.2', title: "商朝與周朝", sub: "甲骨與天命",
    body: `
      <p class="lede"><b>商</b>朝從約 ${span(D.shang.a, D.shang.b)} 起統治黃河流域。商王同時也是祭司。</p>
      <ul class="rules">
        <li>為了向祖先詢問未來,商朝的祭司把問題刻在龜甲和牛的肩胛骨上,加熱到裂開,再解讀裂紋。這些<b>甲骨</b>(oracle bones)上有已知最古老的中文文字,其中許多字至今仍在使用。</li>
        <li>商朝的工匠為祭典鑄造精美的<b>青銅</b>器皿。</li>
      </ul>
      <p>約在 ${yr(D.zhou.a)},<b>周</b>推翻了商。為了解釋原因,他們教導說,上天賜給好的統治者統治的權利,稱為<b>天命</b>(Mandate of Heaven),也會從壞的統治者手中收回。水災、饑荒與叛亂,就是天命已失的徵兆。</p>
      <p>這個想法解釋了圖中的<b>朝代循環</b>(dynastic cycle),它在中國歷史上不斷重演。周朝統治的時間比其他任何朝代都長,直到 ${yr(D.zhou.end)},但在最後幾個世紀,諸侯互相攻戰,進入<b>戰國</b>(Warring States)時期(${span(...M.WARRING)})。</p>`,
    cam: { target: [ST.cycle, -0.3, 0], az: 0, el: 6, dist: 46 }, lit: 'now', look: { silk: 0 }, scene: 'cycle',
    fig: "朝代循環",
  },
  {
    kicker: '6.3', title: "孔子與其他思想家", sub: "如何恢復秩序",
    body: `
      <p class="lede">在動盪的周朝後期,思想家們探問如何恢復和平。最重要的是<b>孔子</b>(${span(...M.CONFUCIUS)}),他是一位老師,學生後來把他說的話收集成《<i>論語</i>》(Analects)。</p>
      <ul class="rules">
        <li><b>儒家</b>(Confucianism):當每個人都在五種關係中盡自己的本分,社會就有秩序,如圖所示。位在上的人應該仁慈並以身作則;位在下的人應該忠誠並尊敬對方。子女對父母要有<b>孝</b>(filial piety),也就是深深的尊敬與順從。統治者應該以好榜樣來治理,而不是用武力。</li>
        <li><b>道家</b>(Daoism),據說源自老師老子,他可能只是傳說人物:過簡單的生活,與自然和<b>道</b>(Dao,「路」)和諧相處。不要與無法改變的事對抗。</li>
        <li><b>法家</b>(Legalism):人是自私的,所以國家需要嚴格的法律、嚴厲的刑罰和強大的統治者。秦朝就是這樣統治的。</li>
      </ul>
      <p>儒家的思想塑造了中國的政府、家庭生活與學校,長達 2,000 多年。</p>`,
    cam: { target: [ST.five, 0.6, 0], az: 0, el: 18, dist: 56 }, lit: 'upward', look: { silk: 0 }, scene: 'five',
    fig: "五種關係",
  },
  {
    kicker: '6.4', title: "第一位皇帝", sub: "秦統一中國",
    body: `
      <p class="lede">${yr(M.QIN.unify)},秦國的國君征服了最後的對手,統一了中國。他取了新的稱號<b>始皇帝</b>(Shi Huangdi),意思是「第一位皇帝」。「中國」(China)這個名字可能來自「秦」。</p>
      <ul class="rules">
        <li>他用法家的想法來統治:嚴格的法律、嚴厲的刑罰,並焚燒他不喜歡的書。</li>
        <li>他讓整個帝國的一切都統一:一種<b>文字</b>書寫方式、一種<b>錢幣</b>(圓形,中間有方孔),以及一套<b>度量衡</b>。</li>
        <li>大批被強徵的勞工把舊有的城牆連成一道長城,以防北方的遊牧民族。今天的磚造長城是很久以後才建的,但沿用了同樣的想法。</li>
        <li>他的陵墓附近,有一支與真人等身大小的泥塑士兵組成的軍隊陪葬,每個士兵都有自己的面孔:據估計約有 ${k(M.QIN.army)} 個。農民在 ${M.QIN.found} 挖井時發現了它。</li>
      </ul>
      <p>許多人痛恨他的嚴酷統治。他在 ${yr(M.QIN.emperor[1])} 去世後不久,叛亂就爆發了,秦朝在 ${yr(M.QIN.end)} 滅亡。</p>`,
    cam: { target: [ST.qin, 0, -0.5], az: 0, el: 40, dist: 44 }, lit: 'wall', look: { silk: 0 }, scene: 'qin',
    fig: "長城、軍隊與錢幣",
  },
  {
    kicker: '6.5', title: "漢朝與絲路", sub: span(M.HAN.from, M.HAN.to),
    body: `
      <p class="lede"><b>漢</b>朝保留了秦朝統一的帝國,但統治較為寬和,延續了四個多世紀。今天大多數中國人仍稱自己為漢人。</p>
      <ul class="rules">
        <li>皇帝<b>武帝</b>(在位 ${span(...M.HAN.wudi)})把儒學定為政府的教導,並在 ${yr(M.HAN.academy)} 設立太學來培訓官員。選拔官員越來越看重學問,以儒家典籍來考核,越來越不看重家世。</li>
        <li>漢朝的發明包括<b>紙</b>(官員蔡倫在 ${yr(M.HAN.paper)} 報告了造紙的方法)、獨輪車,以及偵測地震的地動儀。</li>
        <li>${yr(M.HAN.census)} 的一次人口普查,記錄了約 ${M.HAN.people} 百萬人。</li>
      </ul>
      <p>從 ${yr(M.HAN.zhang)} 起,使節<b>張騫</b>前往中亞。他的報告開啟了後來稱為<b>絲路</b>(Silk Road)的貿易路線。絲綢向西運,馬匹、玻璃、黃金與新的食物向東傳來,後來佛教也循著同樣的道路傳入。</p>`,
    cam: { target: camAt(92, 36), az: 0, el: 62, dist: 66 }, lit: 'silk', look: { silk: 1 }, scene: 'silk',
    fig: "漢朝與絲路",
  },
];

export const PLATES = {
  land: { text: "東亞。中國的核心地帶位於兩條大河之間,被山脈、沙漠與大海隔絕。", facts: () => M.BARRIERS.map(([n]) => [n, 'barrier']) },
  dyn: { text: "執政朝代所掌握的土地。輪廓經過簡化。", facts: s => { const y = M.yearOf(s.c); return [['year', yr(y)], ['ruling', M.dynName(y)]]; } },
  rivers: { text: "黃河與長江。", facts: () => Object.values(M.RIVERS).map(r => [r.name, `約${k(r.km)}公里`]) },
  cities: { text: "早期王朝的首都,以及絲路上的停靠站。", facts: () => M.CITIES.map(([n]) => [n, '']) },
  silk: { text: "絲路:從漢朝首都向西橫越中亞的貿易路線網。", facts: () => [["向西", M.SILK.west.join(', ')], ["向東", M.SILK.east.join(', ')]] },
  ring: { text: "朝代循環:王朝興起、治理良好、衰退、滅亡,然後新的王朝取得天命。", facts: () => M.CYCLE.map((t, i) => [`${i + 1}`, t]) },
  now: { text: "目前顯示的循環階段。", facts: s => [['stage', M.CYCLE[M.cycStep(s.c)]]] },
  mandate: { text: "天命:相信上天讓好的統治者統治,並從壞的統治者手中收回這項權利。", facts: () => [["最先使用者", "周朝,用來解釋推翻商朝的原因"]] },
  above: { text: "在每一種關係中,位在上的人都應該仁慈並以身作則。", facts: () => M.FIVE.slice(0, 4).map(([a, b]) => [a, `超過 ${b}`]) },
  below: { text: "位在下的人應該忠誠並尊敬對方。朋友之間彼此平等,要互相信任。", facts: () => [] },
  upward: { text: "位在下的人對位在上的人的責任。", facts: () => M.FIVE.map(([a, b, , u]) => [`${b} to ${a}`, u]) },
  downward: { text: "位在上的人對位在下的人的責任。", facts: () => M.FIVE.map(([a, b, d]) => [`${a} to ${b}`, d]) },
  hills: { text: "北方邊界,農田與遊牧民族的草原在此相接。", facts: () => [] },
  wall: { text: "秦朝把舊有的城牆連成一道長城,大多用夯土築成,以防北方的遊牧民族。", facts: s => [["已築好的段數", `${M.WALL_N} 段中的 ${M.secsUp(s.c)} 段(圖中)`]] },
  army: { text: "兵馬俑:與真人等身大小的泥塑士兵,守衛著第一位皇帝的陵墓。", facts: () => [["士兵(估計)", `about ${k(M.QIN.army)}`], ['found', `${M.QIN.found}`]] },
  oldcoins: { text: "秦朝以前,每個國家都有自己的錢幣,形狀像鏟子、刀、貝殼或環。", facts: () => [["所示的類型", M.COINS.join(', ')]] },
  coin: { text: "秦朝的錢幣:一種中間有方孔的圓形青銅錢,通行全帝國。", facts: () => [['from', yr(M.QIN.unify)]] },
};
