// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, bce = y => `${-y < 10000 ? -y : k(-y)} BCE`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "第 1 章", title: "早期人類與農業革命", sub: "從最早的人類到最早的城鎮",
    body: `
      <p class="lede">在人類歷史的絕大部分時間裡,沒有農場、沒有城鎮,也沒有文字。人們靠狩獵動物和採集野生植物生活,隨著季節遷移。</p>
      <p>我們這個物種,<i>Homo sapiens</i>(智人),大約在 ${k(M.SAPIENS)} 年前出現於非洲。大約從 ${k(M.LEAVE[0])} 到 ${k(M.LEAVE[1])} 年前,小群的人開始走出非洲。經過一段時間,他們到達了除南極洲以外的每一個大陸。</p>
      <p>接著,大約在 ${k(-M.FARMS[0].y + 2000)} 年前,幾個地方的人開始耕種。農業改變了後來的一切:它讓人們可以定居在一個地方、儲存食物、建立城鎮,最後建立城市和文明。</p>
      <p>圖中顯示這個擴散的過程:<span style="color:var(--blue)">藍色</span>是非洲,我們這個物種的家鄉,<span style="color:var(--red)">紅色</span>標出隨著年代推移,人們抵達的土地。</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'people', look: { city: 0 }, scene: 'spread',
    fig: "我們的物種走出非洲",
  },
  {
    kicker: '1.1', title: "我們如何知道過去的事", sub: "文物、地層和史料",
    body: `
      <p class="lede">人們還沒有留下文字記錄的時期,稱為<b>史前時代</b>。要了解它,我們研究人們留下來的東西。</p>
      <ul class="rules">
        <li><b>考古學家</b>挖掘並研究<b>文物</b>,也就是人們製造的東西,例如工具、陶器和珠寶。<b>化石</b>是生物保存下來的遺骸,例如骨頭。</li>
        <li>土壤會一<b>層</b>一層堆積起來。如果沒有被擾動過,越深的地層就越古老。圖中向下挖過 ${M.LAYERS.length} 層,從今天一直到約 ${k(M.LAYERS.at(-1).ya)} 年前。</li>
        <li>曾經有生命的東西,例如木頭、骨頭或種子,裡面的<b>碳 14</b> 會慢慢衰變。大約過了 ${k(M.C14)} 年,就會少掉一半,所以剩下的量可以告訴我們那樣東西有多古老。</li>
      </ul>
      <p>人們有了文字之後,歷史學家還可以閱讀<b>第一手史料</b>:當時在場的人留下的記錄,例如信件、法律和雕刻。<b>第二手史料</b>,像這本書,是後來研究過去的人寫成的。</p>
      <p>日期從<b>公元</b>開始算起。在它之前的年份是 <b>BCE</b>(「公元前」),數字往公元遞減:${bce(-3000)} 比 ${bce(-2000)} 早。在它之後的年份是 <b>CE</b>。</p>`,
    cam: { target: [ST.dig, -2.2, 0], az: 18, el: 16, dist: 30 }, lit: 'newfind', look: { city: 0 }, scene: 'dig',
    fig: "越深,越古老",
  },
  {
    kicker: '1.2', title: "舊石器時代", sub: "狩獵採集者",
    body: `
      <p class="lede"><b>舊石器時代</b>持續到約 ${k(M.ICE_END)} 年前最後一次冰河期結束為止。在那時期,人們是<b>狩獵採集者</b>。</p>
      <ul class="rules">
        <li>他們住在幾十個人組成的小群裡,跟著獸群遷移,尋找成熟的植物。</li>
        <li>他們用石頭、骨頭和木頭製作工具:矛頭、刮削器,還有用獸皮縫製衣服的針。</li>
        <li>他們用<b>火</b>來煮食物、取暖,也用來趕走野獸。</li>
        <li>他們有<b>語言</b>,可以計畫狩獵,並把知道的事傳下去。</li>
        <li>他們創作藝術。法國拉斯科洞穴裡的馬、鹿和公牛壁畫,大約有 ${k(M.LASCAUX)} 年的歷史。</li>
      </ul>
      <p>男人和女人常常做不同的工作,但群體裡每個人都要幫忙找食物。他們沒辦法儲存太多食物,所以很少有富人或窮人。</p>`,
    cam: { target: camAt('spread', 30, 5), az: 0, el: 64, dist: 44 }, lit: 'home', look: { city: 0 }, scene: 'spread',
    fig: "非洲,我們這個物種的家鄉",
  },
  {
    kicker: '1.3', title: "人類遍布世界", sub: "走出非洲",
    body: `
      <p class="lede">狩獵採集者的群體在幾萬年間,從非洲擴散到全世界。沒有人刻意要橫越一個大陸:每一代只是多走一點,追隨著動物和海岸。</p>
      <table class="data">
        <tr><th>地區</th><th>約在這個時間已有人類</th></tr>
        ${M.ARRIVE.slice(1).map(([r, y]) => `<tr><td>${r}</td><td>${k(y)} 年前</td></tr>`).join('')}
      </table>
      <p>冰河期時,大量的水被鎖在冰裡,所以海面比今天低。一座寬廣的陸橋,<b>白令陸橋</b>,把西伯利亞和阿拉斯加連在一起,人們就是從這裡走進美洲。許多科學家把那裡最古老的遺址之一,智利的蒙特維德,定在約 ${k(M.ARRIVE.at(-1)[1] - 500)} 年前,不過現在有些人主張它年輕得多。</p>
      <p>圖中的年代是取了大略的數字,隨著新遺址被發現,科學家對其中一些年代仍有爭論。</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'paths', look: { city: 0 }, scene: 'spread',
    fig: "除了南極洲以外的每個大陸",
  },
  {
    kicker: '1.4', title: "農業革命", sub: "新石器時代",
    body: `
      <p class="lede">冰河期結束時,幾個地方的人開始播種和飼養動物,而不再只是採集和狩獵。這個改變稱為<b>新石器革命</b>(Neolithic 的意思是「新石器時代」)。</p>
      <p>經過許多世代,農民挑選最好的植物的種子,並培育最溫馴的動物。植物和動物改變了,變得要依靠人類:它們被<b>馴化</b>了。狗被馴化得更早,那時人們還在狩獵。</p>
      <table class="data">
        <tr><th>地點</th><th>約在這個時間開始</th><th>種植和飼養的東西</th></tr>
        ${M.FARMS.map(f => `<tr><td>${f.where}</td><td>${bce(f.y)}</td><td>${f.crops}</td></tr>`).join('')}
      </table>
      <p>農業最早在西南亞的<b>肥沃月彎</b>開始,在其他地方則是各自獨立再發明一次。從每個地方,它再傳到鄰近的地區。</p>`,
    cam: { target: camAt('farm', 0, 8), az: 0, el: 62, dist: 72 }, lit: 'centers', look: { city: 0 }, scene: 'farm',
    fig: "農業一次又一次地開始",
  },
  {
    kicker: '1.5', title: "村落與剩餘糧食", sub: "定居在一個地方",
    body: `
      <p class="lede">農民必須留在田地附近,所以他們蓋起持久的房子,在<b>村落</b>定居下來。</p>
      <p>農業生產的食物可以比一家人需要的更多。多出來的食物就是<b>剩餘糧食</b>。圖中,村子一年收成 ${M.VILLAGE.harvest} 籃穀物,吃掉 ${M.VILLAGE.eat} 籃,所以每年儲存 ${M.SURPLUS} 籃(數字是編的)。</p>
      <ul class="rules">
        <li>剩餘糧食養活了不種田的人,所以有些人可以成為<b>專業工匠</b>:陶工、工具匠、織工、祭司。</li>
        <li>村落用剩餘糧食換取缺少的東西。恰塔霍裕克位在今天的土耳其,交易一種叫黑曜岩的鋒利火山玻璃。</li>
        <li>食物變多,人口也增加。有了需要保護的財產,人們就建造城牆:傑里科在約 ${bce(M.JERICHO)} 就有了石牆和塔。</li>
      </ul>
      <p>恰塔霍裕克約在 ${bce(M.CATAL)} 有人定居,住了好幾千人。泥磚房子緊緊挨在一起,人們在屋頂上行走,再用梯子爬進屋裡,就像圖中那樣。</p>`,
    cam: { target: [ST.village - 0.5, 0, 0], az: 0, el: 42, dist: 36 }, lit: 'surplus', look: { city: 0 }, scene: 'village',
    fig: "一個農耕村落和它的剩餘糧食",
  },
  {
    kicker: '1.6', title: "什麼造就一個文明", sub: "從村落到城市",
    body: `
      <p class="lede">經過幾千年,有些農耕村落發展成城市。<b>文明</b>是以城市為中心建立的複雜社會。</p>
      <p>大多數歷史學家會尋找這些特徵:${list(M.FEATURES)}。</p>
      <p>每一項都是從剩餘糧食發展出來的。需要領袖來組織城牆和運河這類大工程,也要解決紛爭。祭司在神殿主持敬拜。做不同工作、擁有不同財富的人,形成了<b>社會階級</b>。為了記錄穀物、稅收和貿易,人們發明了<b>文字</b>,可能最早出現在蘇美,約在 ${bce(M.WRITING)}。</p>
      <p>文字標誌著史前時代的結束。最早的文明出現在肥沃的河谷:底格里斯河和幼發拉底河、尼羅河、印度河和黃河。它們就是接下來的四章。</p>`,
    cam: { target: [ST.village + 2, 0, 0], az: -14, el: 36, dist: 34 }, lit: 'town', look: { city: 1 }, scene: 'village',
    fig: "村落變成城鎮",
  },
];

export const PLATES = {
  land: { text: "有著今天海岸線的世界。冰河期時,海面較低,有些陸橋是乾的。", facts: () => [] },
  home: { text: "非洲:我們這個物種最早出現的地方。摩洛哥傑貝爾依爾胡德出土的智人化石是最古老的,約有 300,000 年的歷史。", facts: () => [["最古老的化石", `約 ${k(M.SAPIENS)} 年前`]] },
  people: { text: "到這個時候人們已經抵達的土地。", facts: s => [["年前(取概數)", M.ya500(M.yaOf(s.c))], ["最新抵達的地區", M.regionNow(s.c)]] },
  paths: { text: "擴散的路線,簡化畫出:沿著海岸、河流和陸橋。", facts: s => [["年前(取概數)", M.ya500(M.yaOf(s.c))]] },
  layers: { text: "土壤的地層隨著時間堆積。如果沒有被擾動,越深的就越古老。", facts: () => M.LAYERS.map(L => [L.name, L.ya ? `約 ${k(L.ya)} 年前` : 'today']) },
  finds: { text: "文物:人們製造後留下的東西。每一件都依它所在的地層來定年代,如果曾經是活的生物,就用碳 14 來定。", facts: () => M.LAYERS.map(L => [L.name, L.find]) },
  newfind: { text: "現在正被挖出來的東西。", facts: s => { const L = M.LAYERS[M.digLayer(s.c)]; return [['layer', L.name], ['find', L.find], ['age', L.ya ? `約 ${k(L.ya)} 年` : 'today']]; } },
  archaeologist: { text: "考古學家在取出每件文物之前,都會精確記錄它的位置:它所在的位置就是證據。", facts: () => [] },
  farmland: { text: "世界地圖,顯示農業各自獨立開始的地方。", facts: () => [] },
  centers: { text: "農業各自獨立發明的地方,以及它傳播到的土地。", facts: s => [['year', M.bce(M.farmYear(s.c))], ["目前有農業的地方", `${M.farmsBy(s.c).length}`]] },
  fields: { text: "穀物的田地,每年播種、生長、收成。", facts: s => [['now', M.season(s.c)]] },
  houses: { text: "泥磚房子牆挨著牆,人們從屋頂用梯子進出,就像恰塔霍裕克那樣。", facts: () => [] },
  surplus: { text: "剩餘糧食:村子吃不完的食物,可以儲存或拿去交易。", facts: s => [["一年的收成", `${M.VILLAGE.harvest} baskets`], ["一年吃掉的", `${M.VILLAGE.eat} baskets`], ["目前儲存的", `${Math.floor(M.stored(s.c) + 1e-6)} baskets`]] },
  farmers: { text: "農民:農耕村落裡的大多數人在田裡工作。", facts: () => [] },
  specialists: { text: "專業工匠:由剩餘糧食養活的人,可以自由製作陶器、工具和布料,或是主持敬拜。", facts: () => [["這裡的職業", M.JOBS.join(', ')]] },
  town: { text: "村落發展成城市時,需要城牆、神殿,還有領袖來組織工作。", facts: () => [] },
};
