// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const B = Object.fromEntries(M.BATTLES.map(b => [b.key, b]));

export const PAGES = [
  {
    kicker: "第 7 章", title: "古希臘", sub: "城邦、民主和偉大的思想",
    body: `
      <p class="lede">古希臘從來不是一個國家。它是數百個小小的獨立城邦,共用同一種語言、同樣的神、故事和奧林匹克運動會,彼此之間也常常打仗。</p>
      <p>大約從 800 到 300 BCE,這些小城市產生了世界至今仍在使用的思想:<b>民主</b>、歷史寫作、戲劇、哲學,以及新的科學、藝術和建築。</p>
      <p>圖中以<span style="color:var(--red)">紅色</span>顯示希臘世界:希臘本土、愛琴海的島嶼和小亞細亞(今天的土耳其)的海岸,船隻載著移民前往新的殖民地。</p>`,
    cam: { target: camAt('sea', 19.5, 38.8), az: 0, el: 62, dist: 58 }, lit: 'greeks', look: { war: 0 }, scene: 'sea',
    fig: "希臘世界",
  },
  {
    kicker: '7.1', title: "山、海與城邦", sub: "為什麼希臘是許多城市,而不是一個國家",
    body: `
      <p class="lede">希臘是個多岩石山脈、河流短、平坦農地少、島嶼多達數百個的地方。山和海把各個群體隔開,所以每一個都發展成自己的<b>城邦</b>(polis)。</p>
      <ul class="rules">
        <li>城邦包括一座城市和周圍的農地,有自己的政府、法律和軍隊。城市中心有一座高處的堡壘山丘,叫做<b>衛城</b>,還有一個市場兼集會的地方,叫做<b>廣場</b>(agora)。</li>
        <li>好的農地稀少,所以希臘人轉向大海捕魚,並買賣橄欖油、葡萄酒和陶器。</li>
        <li>城邦變得太擁擠時,就派移民到地中海和黑海各地建立<b>殖民地</b>,例如敘拉古(約 ${yr(M.COLONIES[0].y)})和拜占庭(約 ${yr(M.COLONIES[3].y)})。</li>
      </ul>
      <p>更早的民族也住過這裡:克里特島上的<b>米諾斯人</b>(約 ${span(...M.EARLY.minoan)})和本土好戰的<b>邁錫尼人</b>(約 ${span(...M.EARLY.mycenae)})。後來的希臘人講述他們那個時代的故事,像荷馬《<i>伊利亞德</i>》裡的特洛伊戰爭。按照傳統,第一屆奧林匹克運動會在 ${yr(M.OLYMPICS)} 舉行。</p>`,
    cam: { target: camAt('sea', 18, 39), az: 0, el: 62, dist: 56 }, lit: 'colonies', look: { war: 0 }, scene: 'sea',
    fig: "城邦與殖民地",
  },
  {
    kicker: '7.2', title: "雅典", sub: "第一個民主制度",
    body: `
      <p class="lede">早期的希臘城市由國王統治,後來由少數富有的家族統治。${yr(M.ATHENS.cleisthenes)} 時,雅典的領袖<b>克里斯提尼</b>把權力交給公民。這就是<b>民主</b>的開始,意思是「由人民統治」。</p>
      <ul class="rules">
        <li>這是<b>直接民主</b>:公民在<b>公民大會</b>上親自投票決定法律。公民大會一年約開 ${M.ATHENS.meetings} 次,在一座叫普尼克斯的山丘上舉行。任何公民都可以發言。</li>
        <li>由 ${M.ATHENS.tribes} 個部族每年抽籤選出的<b>${M.ATHENS.council} 人議事會</b>,負責準備公民大會要處理的事務。審判則由數百名公民組成的陪審團決定。</li>
        <li>每年一次,公民大會可以<b>放逐</b>一位危險的領袖,把他送走十年,不過投票的人數至少要有 ${k(M.ATHENS.quorum)} 票。</li>
      </ul>
      <p>但只有父母是雅典人的自由成年男性(在 ${yr(M.ATHENS.citizenLaw)} 之後,要父母雙方都是)才是公民。女性、奴隸和住在雅典的外邦人,加起來占了大多數人,卻不能投票。圖中,<span style="color:var(--red)">紅色</span>的公民在投票,他們後面的人不能投票。</p>`,
    cam: { target: [ST.polis - 5.5, 0.4, 0.4], az: 0, el: 34, dist: 24 }, lit: 'hands', look: { war: 0 }, scene: 'athens',
    fig: "公民大會投票",
  },
  {
    kicker: '7.3', title: "斯巴達", sub: "為戰爭而建的城邦",
    body: `
      <p class="lede">斯巴達位於希臘南部,成為希臘最強的軍隊,並把整個生活方式都圍繞軍隊來建立。</p>
      <ul class="rules">
        <li>斯巴達由 <b>${M.SPARTA.kings} 位國王</b>統治,他們帶領軍隊;還有一個由 ${M.SPARTA.elders} 位年過 ${M.SPARTA.elderAge} 歲的人組成的<b>長老會議</b>;以及每年選出、負責日常事務的 <b>${M.SPARTA.ephors} 位監察官</b>。斯巴達男性組成的公民大會,負責批准或否決長老會議的計畫。</li>
        <li>男孩到 ${M.SPARTA.school} 歲就離開家,接受士兵訓練。他們過著艱苦的生活,吃得很少,好讓他們堅強又服從。男人一生大部分時間都在軍隊服役。</li>
        <li>斯巴達的女性被要求健康強壯。她們可以擁有土地,比雅典的女性有更多自由。</li>
        <li>工作由<b>希洛人</b>來做,他們是替斯巴達耕種土地的奴隸。他們的人數遠遠超過斯巴達人,斯巴達人害怕他們反抗。</li>
      </ul>
      <p>雅典重視貿易、藝術和辯論;斯巴達重視紀律、服從和戰爭。</p>`,
    cam: { target: [ST.polis + 5.5, 0.4, 0], az: 0, el: 34, dist: 24 }, lit: 'kings', look: { war: 0 }, scene: 'sparta',
    fig: "國王、長老、士兵和希洛人",
  },
  {
    kicker: '7.4', title: "與波斯的戰爭,以及彼此之間的戰爭", sub: `${span(B.marathon.y, M.WAR.pelop[1])}`,
    body: `
      <p class="lede"><b>波斯帝國</b>是當時最大的帝國,統治著小亞細亞的希臘城市。這些城市在雅典的幫助下反叛,波斯就入侵希臘。</p>
      <ul class="rules">
        <li><b>馬拉松</b>,${yr(B.marathon.y)}:大流士王的軍隊在雅典附近登陸,人數較少的雅典人打敗了他們。傳說有一位跑者把消息傳回雅典。</li>
        <li><b>溫泉關</b>,${yr(B.thermopylae.y)}:大流士的兒子薛西斯率領大軍入侵。在一條狹窄的隘道中,約 300 名斯巴達人和盟友擋住了他們好幾天,最後戰死。</li>
        <li><b>薩拉米斯</b>,${yr(B.salamis.y)}:雅典海軍困住並擊沉了大部分波斯艦隊。一年後,希臘人在普拉提亞的陸戰中獲勝,波斯放棄了。</li>
      </ul>
      <p>戰後,雅典領導了一個城市聯盟,叫做<b>提洛同盟</b>(${yr(M.WAR.league)}),並因此變得富有、強大。斯巴達和盟友害怕雅典,${yr(M.WAR.pelop[0])} 時<b>伯羅奔尼撒戰爭</b>爆發。戰爭持續到 ${yr(M.WAR.pelop[1])},由斯巴達獲勝。這場長期戰爭使希臘城市變得衰弱。</p>`,
    cam: { target: camAt('sea', 25, 39), az: 0, el: 62, dist: 38 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: "波斯戰爭",
  },
  {
    kicker: '7.5', title: "黃金時代", sub: "伯里克利、帕德嫩神殿和哲學家",
    body: `
      <p class="lede">波斯戰爭之後的幾年,在領袖<b>伯里克利</b>(他從約 ${span(...M.PARTH.pericles)} 起領導雅典)的帶領下,雅典迎來了黃金時代。</p>
      <ul class="rules">
        <li>雅典重建了神廟。供奉雅典娜的<b>帕德嫩神殿</b>建於 ${span(...M.PARTH.built)},每一端有 ${M.PARTH.cols} 根柱子,每一側有 ${M.PARTH.side} 根,就像圖中那樣。</li>
        <li>作家為劇場創造了<b>悲劇</b>和<b>喜劇</b>。希羅多德寫了最早的歷史書之一,記錄波斯戰爭;希波克拉底教導人們,疾病有自然的原因,不是詛咒。</li>
      </ul>
      <p>希臘的<b>哲學家</b>,意思是「愛智者」,用理性來探問人應該怎麼生活:</p>
      <table class="data">
        <tr><th>人物</th><th>生存年代</th><th>以什麼聞名</th></tr>
        ${M.TEACHERS.slice(0, 3).map(([n, l, w]) => `<tr><td>${n}</td><td>${l}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>蘇格拉底在 ${yr(-399)} 受審,被判處死刑。他的學生柏拉圖把他的思想寫了下來,而柏拉圖的學生亞里斯多德教導了馬其頓的一位年輕王子:亞歷山大。</p>`,
    cam: { target: [ST.golden + 1, 0.8, 0], az: -16, el: 28, dist: 40 }, lit: 'newcol', look: { war: 0 }, scene: 'golden',
    fig: "帕德嫩神殿升起",
  },
  {
    kicker: '7.6', title: "亞歷山大大帝", sub: "希臘文化向東傳播",
    body: `
      <p class="lede">希臘北方有<b>馬其頓</b>王國。它的國王腓力二世在 ${yr(M.ALEX.chaeronea)} 的喀羅尼亞戰役中,征服了已經衰弱的希臘城市。</p>
      <p>他的兒子<b>亞歷山大</b>20 歲就成為國王,統治了 ${span(...M.ALEX.reign)}。${yr(M.MARCH[0][3])} 時,他入侵波斯帝國。在大約十年的戰爭中,他征服了從埃及到印度邊緣的全部土地,而且從沒輸過一場仗。他疲憊的士兵不肯再往前走,他在 ${yr(M.ALEX.reign[1])} 死於巴比倫,享年 ${M.ALEX.age} 歲。</p>
      <p>他的將軍們把帝國分成幾個王國,但希臘文化卻傳遍了這些地方。這種混合了希臘、波斯、埃及和印度風格的文化,稱為<b>希臘化</b>文化。它最偉大的城市是埃及的<b>亞歷山卓</b>,那裡有一座龐大的圖書館,歐幾里得就在那裡寫下他的幾何學。</p>`,
    cam: { target: camAt('alex', 48, 32), az: 0, el: 62, dist: 62 }, lit: 'march', look: { war: 0 }, scene: 'alex',
    fig: "亞歷山大的遠征",
  },
];

export const PLATES = {
  sealand: { text: "地中海東部:山、島嶼和海。", facts: () => [] },
  greeks: { text: "希臘的土地:本土、愛琴海諸島和小亞細亞的海岸。", facts: () => [['city-states', "數百個,每個都是獨立的"]] },
  persia: { text: "波斯帝國,統治範圍從小亞細亞和埃及一直到印度。", facts: () => [["入侵希臘的國王", "大流士一世、薛西斯"]] },
  poleis: { text: "幾個主要的城邦。", facts: () => M.POLEIS.map(([n]) => [n, '']) },
  colonies: { text: "希臘殖民地:由老城市的移民建立的新城市。", facts: () => M.COLONIES.map(c => [c.name, `從 ${c.from} 出發,約 ${yr(c.y)}`]) },
  armies: { text: "波斯的入侵:大流士在 490 BCE 走海路,薛西斯在 480 BCE 陸海並進。", facts: () => [] },
  battles: { text: "波斯戰爭中的幾場大戰役。", facts: () => M.BATTLES.map(b => [`${b.name}, ${yr(b.y)}`, b.win]) },
  voters: { text: "公民:父母是雅典人的自由成年男性。只有他們可以在公民大會投票。", facts: () => [["公民大會的集會", `每年約 ${M.ATHENS.meetings} 箱`]] },
  speaker: { text: "任何公民都可以從講台上對公民大會發言。", facts: () => [] },
  hands: { text: "公民大會以舉手表決;多數決定結果。", facts: s => { const v = M.voteCount(s.c); return v ? [['for', `${v.yes}`], ['against', `${v.no}`], ['result', v.yes > v.no ? 'passed' : 'failed']] : [['now', 'debate']]; } },
  nonvoters: { text: "女性、奴隸和外邦人:雅典的大多數人,他們都不能投票。", facts: () => [] },
  kings: { text: "斯巴達同時有兩位國王,來自兩個王室家族。他們帶領軍隊。", facts: () => [['kings', `${M.SPARTA.kings}`]] },
  elders: { text: "長老會議提出法律,並審判重大罪行。", facts: () => [['members', `${M.SPARTA.elders} 位年過 ${M.SPARTA.elderAge} 歲的男性,再加上國王`]] },
  ephors: { text: "監察官每年選出,管理日常事務,甚至可以審判國王。", facts: () => [['ephors', `${M.SPARTA.ephors}`]] },
  soldiers: { text: "斯巴達的重步兵,是以緊密方陣作戰的步兵,這種方陣叫做密集方陣。", facts: () => [["訓練從這個年紀開始", `${M.SPARTA.school}`]] },
  helots: { text: "希洛人:耕種糧食給斯巴達的奴隸農民,人數遠遠超過斯巴達人。", facts: () => [] },
  parthenon: { text: "帕德嫩神殿,雅典娜的神廟,位在雅典衛城上。", facts: s => [['built', span(...M.PARTH.built)], ["已立起的柱子(圖)", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  newcol: { text: "一根正在升高的柱子,由堆疊的大理石柱鼓砌成。", facts: s => [["已立起的柱子", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  roof: { text: "飾帶、山牆和屋頂,在雕刻家菲迪亞斯的主持下刻上了眾神和英雄。", facts: () => [] },
  teachers: { text: "一條老師的鏈:每一位都教了下一位。", facts: () => M.TEACHERS.map(([n, l]) => [n, l]) },
  alexland: { text: "從希臘到印度的土地。", facts: () => [] },
  persempire: { text: "被亞歷山大征服之前的波斯帝國。", facts: () => [] },
  empire: { text: "亞歷山大的帝國,隨著他的遠征而擴大。", facts: s => { const st = M.stopAt(M.marchU(s.c)); return [['reached', st[0]], ['year', yr(st[3])]]; } },
  march: { text: "亞歷山大的遠征,從馬其頓到印度,再回到巴比倫。", facts: () => [['reign', span(...M.ALEX.reign)], ["去世時年紀", `${M.ALEX.age}`]] },
  alexcities: { text: "沿途的城市。亞歷山大建立了許多叫做亞歷山卓的城市。", facts: () => [] },
};
