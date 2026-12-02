// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { canal: 0, ts: 0 };

export const PAGES = [
  {
    kicker: "第 10 章", title: "中世紀的中國與蒙古人", sub: "從隋到明",
    body: `
      <p class="lede">漢朝在 220 CE 滅亡後,中國分裂了 350 多年。後來在 ${M.REUNIFY},它又統一了,接下來的一千年裡,大部分時間它都是地球上最富庶、最有創造力的土地。</p>
      <p>這一章要追蹤那段時期的各個朝代:<b>隋</b>、<b>唐</b>、<b>宋</b>、蒙古人建立的<b>元</b>,以及<b>明</b>。圖中顯示每個朝代統治的土地,以 ${red('red')} 表示,年代從 ${D.sui.a} 推移到 ${D.ming.b} CE。</p>
      ${rows(['dynasty', 'ruled'], M.DYN.map(d => [d.name, `${d.a}–${d.b}`]))}`,
    cam: { target: camAt('map', 104, 34), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: L0, scene: 'map',
    fig: "中世紀中國的各個朝代",
  },
  {
    kicker: '10.1', title: "中國再度統一", sub: "隋朝與大運河",
    body: `
      <p class="lede"><b>隋</b>朝只維持了不到 40 年(${D.sui.a}–${D.sui.b}),但它讓中國重新合而為一。它的軍隊在 ${M.REUNIFY} 統一了南北。</p>
      <ul class="rules">
        <li>隋朝最偉大的工程是${blue("大運河")}。數百萬名被強徵的勞工開鑿運河,把北方的黃河與南方的長江連起來。運河在 ${M.CANAL.done} 前完工。</li>
        <li>富庶多雨的南方出產的稻米與其他穀物,現在可以用船向北運送,供應首都與軍隊。運河把中國的南北兩半緊緊連在一起。</li>
        <li>這項工程極其殘酷,隋朝又在朝鮮打了耗費龐大的戰爭。沉重的賦稅與徭役引發叛亂,隋朝在 ${D.sui.b} 滅亡。</li>
      </ul>
      <p>後來的朝代修復並延長了運河。其中有些河段至今仍在使用,它是人類修建過最長的運河之一。</p>`,
    cam: { target: camAt('map', 114, 35), az: 0, el: 62, dist: 46 }, lit: 'canal', look: { ...L0, canal: 1 }, scene: 'canal',
    fig: "大運河",
  },
  {
    kicker: '10.2', title: "唐朝與宋朝", sub: "兩個黃金時代",
    body: `
      <p class="lede">${blue("唐")}(${D.tang.a}–${D.tang.b})建立了一個遼闊的帝國,沿著絲路深入中亞。它的首都長安,人口可能有一百萬,或許是當時世界上最大的城市。</p>
      <ul class="rules">
        <li><b>武則天</b>從 ${M.WU[0]} 統治到 ${M.WU[1]},是中國歷史上唯一以自己的名義登基的女皇帝。</li>
        <li>從印度傳入的<b>佛教</b>廣為流傳。李白、杜甫等詩人寫下的詩,至今仍被人背誦。</li>
      </ul>
      <p>唐朝滅亡後,中國再度分裂,直到${red("宋")}(${D.song.a}–${D.song.b})。宋朝統治的土地較小,在 ${M.SONG_SOUTH} 失去北方給入侵者,並把首都南遷到杭州。但它比以前任何一個朝代都更富庶。</p>
      <ul class="rules">
        <li>約在 ${M.CHAMPA} 從占城(位於越南)引進了一種成熟很快的稻米,讓農民一年可以收成兩次。中國的人口增加到大約 ${M.SONG_PEOPLE} 百萬。</li>
        <li>貿易在擁擠的城市中蓬勃發展,沿著運河與海路進行,新的發明也不斷傳開。</li>
      </ul>`,
    cam: { target: camAt('map', 103, 33), az: 0, el: 62, dist: 66 }, lit: 'song', look: { ...L0, ts: 1 }, scene: 'ts',
    fig: "約 750 年的唐朝,約 1100 年的宋朝",
  },
  {
    kicker: '10.3', title: "科舉與理學", sub: "由受過教育的人治理國家",
    body: `
      <p class="lede">為了管理龐大的帝國,中國的皇帝需要成千上萬名有能力的官員。他們用<b>科舉考試</b>選拔許多人才,這是針對儒家經典的高難度筆試。</p>
      <ul class="rules">
        <li>科舉始於隋朝,在唐朝擴大,到宋朝成為進入政府的主要管道。它一直持續到 ${M.EXAM.end}。</li>
        <li>共有三個層級,就像圖中所示。每一關只有少數考生能通過。</li>
        <li>原則上,任何男子都能憑才能而不是出身晉升。實際上,多年的讀書花費很大,所以大多數考上的人都來自富裕家庭。女子不能參加考試。</li>
      </ul>
      <p>宋朝的思想家把儒家教導與佛教、道教的想法融合起來,形成<b>理學</b>(Neo-Confucianism,新儒學)。它最偉大的老師<b>朱熹</b>(${M.EXAM.zhuxi[0]}–${M.EXAM.zhuxi[1]}),教導人們讀書、修養自己,並對家庭與君主盡責。從 ${M.EXAM.texts} 起,他的著作成為官方考試的教材。</p>`,
    cam: { target: [ST.exam, 1.2, 0], az: 0, el: 24, dist: 30 }, lit: 'passers', look: L0, scene: 'exam',
    fig: "三個層級的考試",
  },
  {
    kicker: '10.4', title: "改變世界的發明", sub: "印刷術、指南針、火藥與紙幣",
    body: `
      <p class="lede">中世紀的中國給了世界一些最重要的發明,比歐洲早了好幾個世紀。</p>
      <ul class="rules">
        <li><b>印刷術</b>:印刷工人把整頁文字刻在木板上,塗上墨,再把紙壓上去。現存最早有年代記載的印刷書籍,是一部名為《金剛經》(Diamond Sutra)的佛教經典,製作於 ${M.DIAMOND}。${M.BISHENG} 年代,一位名叫畢昇的印刷工匠用黏土製成活字。</li>
        <li><b>指南針</b>是一根被磁化、指向南北的針,讓水手在雲層遮住太陽與星星時也能找到方向。中國的船隻約在 ${M.COMPASS} 就已使用。</li>
        <li><b>火藥</b>很可能是尋找藥物的人發現的。最早的書面配方出現在 ${M.POWDER};不久就被用於煙火、火箭箭、炸彈和火箭。</li>
        <li><b>紙幣</b>約從 ${M.MONEY} 起由政府印製,比成串沉重的銅錢輕便得多。</li>
      </ul>
      <p>其中許多發明後來沿著貿易路線傳到歐洲,並幫助改變了歐洲。</p>`,
    cam: { target: [ST.inv - 0.3, 1.0, 0], az: 0, el: 26, dist: 37 }, lit: 'print', look: L0, scene: 'inv',
    fig: "四大發明",
  },
  {
    kicker: '10.5', title: "蒙古帝國", sub: "成吉思汗與忽必烈",
    body: `
      <p class="lede">在中國北方的草原上,住著<b>蒙古人</b>,他們是遊牧的牧民,也是優秀的騎手。${M.MONGOL.genghis[0]},一位名叫鐵木真的領袖統一了他們,並取得<b>成吉思汗</b>的稱號,意思是「全世界的統治者」。</p>
      <ul class="rules">
        <li>他的軍隊迅速而紀律嚴明,由騎射手組成,征服了華北、中亞與波斯,經常摧毀抵抗的城市。${M.MONGOL.genghis[1]}他去世後,他的兒子與孫子繼續向俄羅斯推進,並在 ${M.MONGOL.baghdad} 攻下巴格達。</li>
        <li>${red("蒙古帝國")}成為世界上前所未見的最大陸上帝國。蒙古人維護貿易道路的安全,讓貨物與思想得以在中國與歐洲之間流動。</li>
        <li>成吉思汗的孫子<b>忽必烈</b>在 ${M.MONGOL.yuan} 把自己的王朝命名為<b>元</b>,並在 ${M.MONGOL.songEnd} 完成對宋朝的征服。外族首次統治整個中國,並從新的首都大都(今日的北京)發號施令。</li>
        <li>威尼斯人<b>馬可·波羅</b>說他曾為忽必烈服務多年。他的書讓歐洲人驚嘆不已。</li>
      </ul>
      <p>元朝不到一百年就結束了。叛軍在 ${M.MONGOL.yuanEnd} 把蒙古人趕出中國。</p>`,
    cam: { target: camAt('mongol', 76, 40), az: 0, el: 62, dist: 84 }, lit: 'empire', look: L0, scene: 'mongol',
    fig: "蒙古帝國擴張",
  },
  {
    kicker: '10.6', title: "明朝與鄭和", sub: "偉大的航行,然後轉向內顧",
    body: `
      <p class="lede">趕走蒙古人的叛軍領袖建立了<b>明</b>朝(${D.ming.a}–${D.ming.b})。明朝用石頭與磚重建了長城,並在北京建造了皇帝的宮殿<b>紫禁城</b>(${M.ZHENG.city[0]}–${M.ZHENG.city[1]})。</p>
      <ul class="rules">
        <li>從 ${M.ZHENG.from} 到 ${M.ZHENG.to},海軍統帥<b>鄭和</b>率領 ${M.ZHENG.voyages} 次偉大的航行,橫渡印度洋,前往東南亞、印度、阿拉伯和東非。</li>
        <li>他的第一支艦隊有 ${M.ZHENG.ships} 艘巨大的「寶船」、超過 ${M.ZHENG.small} 艘較小的船,以及約 ${k(M.ZHENG.men)} 名船員。歷史學家至今仍在爭論最大的船有多大,但它們比幾十年後哥倫布的船大得多。</li>
        <li>艦隊載著絲綢與瓷器出航,帶著禮物、使節,甚至一隻來自非洲的長頸鹿回國,以展現明朝皇帝的威力。</li>
      </ul>
      <p>後來航行停止了。官員說花費太大,而且帝國需要防守北方邊界。明朝限制與外國人的貿易,轉向內顧,而這時歐洲的水手正開始探索世界。</p>`,
    cam: { target: camAt('sea', 78, 10), az: 0, el: 62, dist: 80 }, lit: 'voyage', look: L0, scene: 'sea',
    fig: "鄭和下西洋",
  },
];

export const PLATES = {
  land: { text: "東亞:中國位於北邊的草原、西邊的山脈與東邊的大海之間。", facts: () => [] },
  dyn: { text: "執政朝代所掌握的土地。輪廓經過簡化。", facts: s => { const y = M.yearOf(s.c); return [['year', `${Math.round(y)} CE`], ['ruling', M.dynName(y)]]; } },
  tang: { text: "約 750 年的唐朝,國勢最盛,勢力延伸到中亞。", facts: () => [['ruled', `${D.tang.a}–${D.tang.b}`], ['capital', 'Chang’an']] },
  song: { text: "約 1100 年的宋朝:帝國較小,但富庶、擁擠又富有發明力。", facts: () => [['ruled', `${D.song.a}–${D.song.b}`], ['capital', `開封;${M.SONG_SOUTH}起為杭州`]] },
  rivers: { text: "黃河與長江。", facts: () => [] },
  canal: { text: "大運河,連接黃河與長江,讓南方的糧食能運到北方。", facts: () => [['finished', `by ${M.CANAL.done}`], ["建造者", "隋朝,動用徭役"]] },
  cities: { text: "各朝代的首都,以及運河沿岸的城市。", facts: () => Object.values(M.CITY).map(([n]) => [n, '']) },
  levels: { text: "科舉有三個層級,一關比一關難。", facts: () => M.LEVELS },
  candidates: { text: "考生多年研讀儒家經典。圖中的數字是模型,不是真實人數。", facts: () => [["見圖中", `${M.TAKERS.join(' → ')}`]] },
  passers: { text: "少數通過的人得到政府職位,也為家族帶來極大榮耀。", facts: s => [['now', M.onLevel(2, s.c) > 0.5 ? "殿試時" : M.onLevel(1, s.c) > 0.5 ? "京城考試時" : "地方考試時"]] },
  cells: { text: "在考場裡,考生一連幾天坐在一排排狹小的號舍中寫文章。", facts: () => [] },
  print: { text: "雕版印刷:把整頁文字刻在一塊板上,塗墨後壓在紙上。", facts: () => [["《金剛經》", `${M.DIAMOND}`], ["活字印刷", `${M.BISHENG} 年代,畢昇`]] },
  compass: { text: "磁化的針會轉向,指向南北。", facts: () => [["用於海上", `約在 ${M.COMPASS}`]] },
  powder: { text: "火藥:硝石、硫磺與木炭的混合物,燃燒得非常快。", facts: () => [["最早的配方寫成", `${M.POWDER}`]] },
  money: { text: "紙幣:政府承諾兌現的印刷票據,取代沉重的成串銅錢。", facts: s => [["政府發行的票據", `約始於 ${M.MONEY}`], ['shown', M.notes(s.c) > 0.5 ? "一張紙幣" : "一串銅錢"]] },
  steppe: { text: "草原:橫跨亞洲的大片草地,是遊牧的蒙古人的家鄉。", facts: () => [] },
  empire: { text: "蒙古帝國。這裡的擴張過程經過簡化:實際上它是經由許多次戰役逐步擴大的。", facts: s => { const y = M.mYear(s.c), e = M.mEvent(y); return [['year', `${Math.round(y)}`], ...(e ? [[`${e[0]}`, e[1]]] : [])]; } },
  mplaces: { text: "蒙古的首都哈拉和林,以及蒙古人攻下的城市。", facts: () => M.M_EVENTS.map(([y, t]) => [`${y}`, t]) },
  ocean: { text: "印度洋,在鄭和之前很久就有貿易路線橫越其上。", facts: () => [] },
  voyage: { text: "正在進行的航行。", facts: s => { const i = M.voyI(s.c); return [['voyage', `${i + 1} of ${M.ZHENG.voyages}`], ["出發", `${M.VOY[i][0]}`], ['farthest', M.REACH[M.VOY[i][1]]]]; } },
  reached: { text: "先前的航行到達的路線。", facts: () => [] },
  fleet: { text: "寶船艦隊。", facts: () => [["寶船(第一次航行)", `${M.ZHENG.ships}`], ['men', `about ${k(M.ZHENG.men)}`]] },
  ports: { text: "艦隊造訪過的一些港口。", facts: () => [] },
};
