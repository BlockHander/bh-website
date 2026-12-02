// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "第2章", title: "美索不達米亞", sub: "兩條河之間的土地",
    body: `
      <p class="lede">世界上最早的城市出現在美索不達米亞,這個名字在希臘語裡的意思是「兩條河之間的土地」。這兩條河是 ${blue("底格里斯河和幼發拉底河")},位於今天的伊拉克。</p>
      <p>美索不達米亞位於 ${red("肥沃月彎")} 的東端,那是一道弧形的良田,從波斯灣一路彎到地中海沿岸。農耕在這裡開始,到了約 ${bce(-3500)},南方的農村已發展成城市,那片土地叫做<b>蘇美</b>。</p>
      <p>這一章要談:人們如何在乾燥的土地上耕種、蘇美城市的生活是什麼樣子、文字的發明,以及之後的帝國與法律。</p>`,
    cam: { target: camAt(42, 32), az: 0, el: 62, dist: 54 }, lit: 'crescent', look: { emp: 0 }, scene: 'map',
    fig: "肥沃月彎",
  },
  {
    kicker: '2.1', title: "兩條河之間的土地", sub: "洪水、淤泥與灌溉",
    body: `
      <p class="lede">美索不達米亞南部雨量很少。夏天炎熱乾燥。不過,因為有這兩條河,那裡的土壤卻能種出大豐收。</p>
      <ul class="rules">
        <li>每年春天,北方山上的雪融化,河水就會<b>氾濫</b>。洪水退去後留下一層肥沃的泥,叫做<b>淤泥</b>,讓土壤變得肥沃。</li>
        <li>但洪水很難預測。有些年太小;有些年卻沖走了田地和村莊。</li>
        <li>所以農夫築起<b>堤防</b>(沿著河岸的土牆)來擋住洪水,並挖<b>灌溉渠道</b>,在需要時把水引到田裡。</li>
      </ul>
      <p>挖渠道需要很多人一起工作,還需要有人規劃工程、調解用水的爭執,並清除渠道裡的淤泥。這種需要促成了領袖和政府的出現。</p>
      <p>在圖中,河水氾濫並留下淤泥;接著閘門打開,渠道把 ${red('water')} 送到田裡。</p>`,
    cam: { target: [ST.canal, 0, 0.8], az: -12, el: 36, dist: 38 }, lit: 'canals', look: { emp: 0 }, scene: 'canal',
    fig: "河流的一年",
  },
  {
    kicker: '2.2', title: "蘇美的城邦", sub: "城牆、神殿與社會階級",
    body: `
      <p class="lede">蘇美從來不是一個國家。它是一群<b>城邦</b>:每個城邦是一座城市加上周圍的農地,有自己的統治者、自己的軍隊和自己的神。烏魯克、烏爾和其他城邦常為了土地和水而打仗。</p>
      <ul class="rules">
        <li>每座城市都有一道厚厚的泥磚牆保護。烏魯克的城牆長約 ${M.URUK_WALL} 公里。</li>
        <li>城市中心矗立著<b>聖塔</b>,是一座巨大的階梯式神殿。蘇美人相信許多神掌管自然,每座城市都在頂端的神殿裡敬拜自己的神。烏爾的聖塔底部約 ${M.ZIG.base[0]} 乘 ${M.ZIG.base[1]} 公尺。</li>
        <li>歷史學家認為,許多城市起初由祭司領導。後來,戰爭領袖成為國王,並說是神選中了他們。</li>
      </ul>
      <table class="data">
        <tr><th>社會階級</th><th>做什麼</th></tr>
        ${M.CLASSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.city + 1.5, 0.6, 0], az: -10, el: 34, dist: 30 }, lit: 'ziggurat', look: { emp: 0 }, scene: 'city',
    fig: "一個蘇美城邦",
  },
  {
    kicker: '2.3', title: "文字與發明", sub: "楔形文字、輪子等",
    body: `
      <p class="lede">蘇美人在大約 ${bce(M.WRITING)} 發明了世界上最早的書寫系統之一。它起初是用來記帳:有多少穀物、多少隻羊、誰欠了什麼。</p>
      <p>稱為<b>書記</b>的書寫者把削尖的蘆葦桿(尖筆)壓進濕泥板,再讓泥板乾硬。每個記號都由楔形組成,所以這種文字叫<b>楔形文字</b>,字源是拉丁語的「楔子」。書記要在學校學習好幾年。後來,楔形文字記錄了法律、書信、禱詞和故事,例如關於烏魯克國王的<i>《吉爾伽美什史詩》</i>。</p>
      <table class="data">
        <tr><th>發明</th><th>用途</th></tr>
        ${M.INVENTIONS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.tablet - 1.4, 0.4, 1.2], az: 0, el: 40, dist: 20 }, lit: 'newwedge', look: { emp: 0 }, scene: 'tablet',
    fig: "壓進泥板的楔形",
  },
  {
    kicker: '2.4', title: "最早的帝國", sub: "阿卡德的薩爾貢與巴比倫的漢摩拉比",
    body: `
      <p class="lede"><b>帝國</b>是由一位統治者管理許多民族和地區的土地。美索不達米亞的第一個帝國是靠武力建立的。</p>
      <ul class="rules">
        <li>阿卡德的國王<b>薩爾貢</b>征服了蘇美的城邦和北方的土地。他的統治大約從 ${bce(M.SARGON.from)} 到 ${bce(M.SARGON.to)}(這些年代是傳統說法,並不確定)。他的阿卡德帝國是世界上最早的帝國之一。</li>
        <li>後來,<b>巴比倫</b>城興起。它的國王<b>漢摩拉比</b>(統治期約 ${bce(M.HAMMURABI.from)}–${bce(M.HAMMURABI.to)})征服了美索不達米亞大部分地區,讓巴比倫成為貿易大城。</li>
      </ul>
      <p>在這片開闊平坦、幾乎沒有天然屏障能擋住軍隊的土地上,帝國一再興起又衰亡。圖中依序呈現它們,時間為 ${red('red')}:先是蘇美的城邦,再來是各個帝國最強盛的時候(輪廓經過簡化)。</p>`,
    cam: { target: camAt(41, 32), az: 0, el: 62, dist: 54 }, lit: 'empires', look: { emp: 1 }, scene: 'map',
    fig: "美索不達米亞的帝國",
  },
  {
    kicker: '2.5', title: "漢摩拉比法典", sub: "成文法",
    body: `
      <p class="lede">漢摩拉比把約 ${M.HAMMURABI.laws} 條法律刻在一根石柱上,稱為<b>石柱</b>(stele),立起來讓人們看見。它在 ${M.HAMMURABI.found} 被發現,現在收藏在巴黎的羅浮宮。</p>
      <p>這些法律涉及貿易、農耕、家庭生活、傷害和犯罪。以下兩條出自舊譯本:</p>
      <blockquote>第 ${M.LAWS[0].n} 條:「${M.LAWS[0].text}」<br>第 ${M.LAWS[2].n} 條:「${M.LAWS[2].text}」</blockquote>
      <ul class="rules">
        <li>刑罰往往很嚴厲,而且和罪行相對應:「以眼還眼」。</li>
        <li>但這些法律並不平等。傷害貴族要付出的代價,比傷害平民或奴隸更高。</li>
        <li>因為法律被寫下來並公開,每個人都能知道規則,法官也被期待遵守。這個觀念,也就是依成文法來治理,至今仍然重要。</li>
      </ul>`,
    cam: { target: [ST.tablet + 4.6, 2.2, 0], az: -8, el: 14, dist: 14 }, lit: 'law', look: { emp: 0 }, scene: 'tablet',
    fig: "刻在石頭上的法律",
  },
  {
    kicker: '2.6', title: "後來的帝國與腓尼基人", sub: "亞述、再度興起的巴比倫,與字母",
    body: `
      <p class="lede">在接下來的一千年裡,新的帝國接連統治美索不達米亞。</p>
      <ul class="rules">
        <li>來自北方的<b>亞述人</b>建立了令人畏懼的軍隊,擁有鐵製武器、戰車和攻城機械。他們從首都尼尼微統治從美索不達米亞到埃及的土地,直到敵人在 ${bce(M.NINEVEH)} 摧毀了尼尼微。</li>
        <li>巴比倫再度興起。它的國王<b>尼布甲尼撒二世</b>(統治期 ${bce(M.NEBU.from)}–${bce(M.NEBU.to)})重建了這座城市,建造了藍釉的伊什塔爾門。${bce(M.CYRUS)},居魯士大帝率領的波斯人攻下了巴比倫。</li>
      </ul>
      <p>地中海沿岸住著<b>腓尼基人</b>,他們是來自泰爾和西頓等城市的海上商人。${blue("他們的船")} 載著貨物和想法渡過海洋。到了約 ${bce(M.ALPHABET.y)},他們使用一套有 ${M.ALPHABET.letters} 個字母的<b>字母系統</b>,每個字母代表一個音。這比楔形文字的幾百個符號容易學得多。希臘人借用它並加上母音,而你正在閱讀的字母,就是從他們的字母發展而來。</p>`,
    cam: { target: camAt(40, 31.5), az: 0, el: 62, dist: 54 }, lit: 'phoenicians', look: { emp: 1 }, scene: 'map',
    fig: "亞述、巴比倫與海上商人",
  },
];

export const PLATES = {
  land: { text: "西南亞,西邊是地中海,東南邊是波斯灣。", facts: () => [] },
  crescent: { text: "肥沃月彎:一彎由河水和雨水滋潤的土地,農耕就在這裡開始。", facts: () => [] },
  rivers: { text: "底格里斯河和幼發拉底河:兩條河都發源於今天土耳其的山區,流向波斯灣。", facts: () => [] },
  cities: { text: "美索不達米亞的一些大城市。", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  empires: { text: "各個帝國依序呈現它們最強盛的時候(輪廓經過簡化)。", facts: s => { const e = M.EMPIRES[M.empIndex(s.c)]; return [['shown', e.name], ['dates', `約${bce(e.from)}–${bce(e.to)}歲`]]; } },
  phoenicians: { text: "腓尼基的船在地中海上做買賣,載運雪松木材、紫色染布、玻璃,還有他們的字母。", facts: () => [['alphabet', `${M.ALPHABET.letters} 個字母,約在 ${bce(M.ALPHABET.y)}`]] },
  river: { text: "每年春天,北方山上的融雪讓河水上漲。", facts: s => [['now', M.yearStep(s.c)]] },
  canals: { text: "灌溉渠道:閘門讓河水流進主渠道,較小的渠道再把水送到每塊田。", facts: s => [['now', M.yearStep(s.c)]] },
  fields: { text: "大麥和小麥的田,由渠道灌溉。", facts: () => [] },
  silt: { text: "淤泥:洪水留下的細緻肥沃的泥。它讓美索不達米亞的土壤變得肥沃。", facts: () => [] },
  ziggurat: { text: "聖塔:位於城市中心、用泥磚建成的階梯式神殿,頂端有供奉這座城市之神的神殿。", facts: () => [["烏爾聖塔,底部", `約 ${M.ZIG.base[0]} × ${M.ZIG.base[1]} m`]] },
  citywall: { text: "一道厚厚的泥磚牆擋住了劫掠者和敵對的城邦。", facts: () => [["烏魯克的城牆", `長約 ${M.URUK_WALL} 公里`]] },
  homes: { text: "泥磚蓋的房子和工坊,沿著狹窄的街道擠在一起。", facts: () => [] },
  worshippers: { text: "人們把供品帶到神殿,神殿也儲存穀物並經營工坊。", facts: () => [] },
  classes: { text: "蘇美的社會階級,從頂端的少數人到耕田的多數人。", facts: () => M.CLASSES.map(([a, b]) => [a, b]) },
  tablet: { text: "泥板:趁濕時書寫,再曬乾或燒硬,就能長久保存。", facts: s => [["已壓出的楔形", `${Math.max(0, M.pressed(s.c))} of ${M.WEDGES}`]] },
  newwedge: { text: "書記把削尖的蘆葦桿一端壓進泥裡:每壓一下就成一個楔形。", facts: () => [["首次使用", `約 ${bce(M.WRITING)},用來記錄貨物`]] },
  wheel: { text: `輪子:約在 ${bce(M.WHEEL)} 已用於美索不達米亞,做陶器和造車。`, facts: () => [] },
  stele: { text: "漢摩拉比石柱:上方是國王站在正義之神沙馬什面前;法律刻在下方。", facts: () => [['laws', `about ${M.HAMMURABI.laws}`], ['found', `${M.HAMMURABI.found},在伊朗的蘇薩`]] },
  law: { text: "正在被宣讀的法律。", facts: s => { const L = M.lawNow(s.c); return [[`law ${L.n}`, L.text]]; } },
};
