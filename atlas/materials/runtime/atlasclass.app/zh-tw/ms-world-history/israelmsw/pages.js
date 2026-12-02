// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js. Religious tradition is told as tradition ("according to
// the Hebrew Bible"); dates are historians' and marked "about" where they are approximate.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const yr = M.yr;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { abe: 0, king: 0, exile: 0 };

export const PAGES = [
  {
    kicker: "第 4 章", title: "古以色列與猶太教", sub: "希伯來人與對唯一的神的信仰",
    body: `
      <p class="lede">在埃及和美索不達米亞兩大河谷之間,沿著地中海有一條狹長的土地。古時候,它叫做 ${red("迦南")}。</p>
      <p>那裡住著一個小民族,<b>希伯來人</b>,後來稱為<b>以色列人</b>,再後來稱為<b>猶太人</b>。他們的王國從來不大,強大的帝國一次又一次地征服他們。但他們的宗教,也就是敬拜唯一神的<b>猶太教</b>,已經延續了約 3,000 年。它影響了另外兩個世界宗教,基督教和伊斯蘭教。</p>
      <p>我們所知的許多事情來自<b>希伯來聖經</b>,猶太教的聖書。這一章依《聖經》的說法來講它的故事,而歷史則依歷史學家和考古學家所定的年代來講。</p>`,
    cam: { target: camAt('map', 38, 32), az: 0, el: 62, dist: 62 }, lit: 'canaan', look: L0, scene: 'map',
    fig: "迦南,位於兩個河谷之間",
  },
  {
    kicker: '4.1', title: "亞伯拉罕與希伯來人", sub: "一段旅程與一個應許",
    body: `
      <p class="lede">根據希伯來聖經,希伯來人的故事從<b>亞伯拉罕</b>開始,他是美索不達米亞烏爾城的牧人。</p>
      <ul class="rules">
        <li>《創世記》說,神吩咐亞伯拉罕離開家鄉,前往一塊新土地,${red("迦南")}。亞伯拉罕帶著家人和羊群出發,先往北到哈蘭,再往南走。</li>
        <li>神與亞伯拉罕立了<b>約</b>,也就是一個有約束力的應許:如果他和他的後代對神忠誠,神就會把這塊土地賜給他們,並使他們成為一個大國。</li>
        <li>亞伯拉罕的孫子雅各也叫做<b>以色列</b>。《聖經》說,他的十二個兒子成了以色列十二支派的始祖。</li>
      </ul>
      <p>在《聖經》之外,沒有發現任何關於亞伯拉罕的記錄,所以歷史學家無法確定他的年代;傳統把他放在約 4,000 年前。最早提到一個叫「以色列」的民族,是在一塊埃及石碑上,即梅倫普塔赫石碑,約在 ${yr(M.STELE)}。</p>`,
    cam: { target: camAt('map', 40.5, 33.5), az: 0, el: 62, dist: 50 }, lit: 'abraham', look: { ...L0, abe: 1 }, scene: 'map',
    fig: "亞伯拉罕的旅程,依《創世記》的說法",
  },
  {
    kicker: '4.2', title: "摩西與十誡", sub: "出埃及",
    body: `
      <p class="lede">希伯來聖經說,在一次饑荒時,雅各一家搬到了埃及。後來,以色列人在那裡被奴役。</p>
      <ul class="rules">
        <li>《出埃及記》講述神如何揀選<b>摩西</b>,帶領他們離開埃及。這趟走向自由的旅程稱為<b>出埃及</b>。猶太人每年春天的<b>逾越節</b>都會紀念它。</li>
        <li>在路上,在西奈山,《聖經》說神把<b>十誡</b>賜給摩西,刻在兩塊石板上。以色列人在曠野漂流了 40 年,才到達迦南。</li>
      </ul>
      <p>圖中顯示的是十誡的簡短版。前幾條誡命談的是對神的責任;其餘的談的是如何對待別人。(猶太教和基督教的傳統,編號方式略有不同。)考古學家沒有找到出埃及的直接證據,歷史學家對這個故事有多少是真實發生的也有爭論,但它是猶太信仰的核心。</p>`,
    cam: { target: [ST.tab, 2.2, 0], az: 0, el: 12, dist: 21 }, lit: 'law', look: L0, scene: 'tab',
    fig: "兩塊石板",
  },
  {
    kicker: '4.3', title: "唯一的神與妥拉", sub: "猶太教的信仰",
    body: `
      <p class="lede">大多數古代民族敬拜許多神。以色列人則漸漸只敬拜一位神。相信只有一位神,稱為<b>一神論</b>。</p>
      <ul class="rules">
        <li>猶太人相信神是全能的,無所不在,並且在乎人怎麼做。神是看不見的,所以猶太教禁止製作偶像。</li>
        <li><b>妥拉</b>,也就是摩西五經,包含猶太教的律法和早期歷史。它的各卷是 ${M.BOOKS.join(', ')}。它是手寫在卷軸上的,在<b>猶太會堂</b>,也就是祈禱和研讀的地方,大聲誦讀。</li>
        <li>妥拉是希伯來聖經,也就是<b>塔納赫</b>,三個部分中的第一部分。</li>
      </ul>
      ${rows(['part', "它包含什麼"], M.TANAKH)}
      <p>猶太教教導<b>正義</b>和<b>公義</b>:公平地對待別人,幫助窮人和外來的旅人,並在第七天,也就是<b>安息日</b>休息。以賽亞和耶利米等先知警告那些違反這些律法的統治者。</p>`,
    cam: { target: [ST.scroll + 1, 1.6, 0], az: 0, el: 14, dist: 27 }, lit: 'book', look: L0, scene: 'scroll',
    fig: "一卷妥拉經卷",
  },
  {
    kicker: '4.4', title: "以色列與猶大王國", sub: "大衛、所羅門和分裂成兩半的王國",
    body: `
      <p class="lede">《聖經》說,十二個支派請求立一位王來團結他們,對抗敵人。第一位是掃羅。下一位<b>大衛</b>,約在 ${yr(M.DAVID)},以<b>耶路撒冷</b>為首都。</p>
      <ul class="rules">
        <li>大衛的兒子<b>所羅門</b>以智慧聞名,他在耶路撒冷建造了第一座偉大的<b>聖殿</b>,是以色列人敬拜的中心,約在 ${yr(M.SOLOMON)}。</li>
        <li>所羅門死後,約在 ${yr(M.SPLIT)},王國分裂成兩半:北方是 ${blue("以色列")},首都在撒馬利亞;南方是 ${red("猶大")},首都是耶路撒冷。「猶太人」這個名稱就來自猶大。</li>
        <li>約在 ${yr(M.ASSYRIA)},亞述帝國征服了以色列,把許多人民帶走。他們被記為「十個失落的支派」。</li>
      </ul>
      <p>歷史學家和考古學家仍然在爭論,大衛和所羅門的王國究竟有多大、多富有。它們的年代主要來自《聖經》,再對照埃及、亞述和巴比倫的記錄來檢驗。</p>`,
    cam: { target: camAt('map', 36.2, 32), az: 0, el: 62, dist: 36 }, lit: 'judah', look: { ...L0, king: 1 }, scene: 'king',
    fig: "一個王國變成兩個",
  },
  {
    kicker: '4.5', title: "流亡與回歸", sub: "巴比倫與第二聖殿",
    body: `
      <p class="lede">猶大比以色列多撐了一個多世紀。接著,巴比倫人來了。</p>
      <ul class="rules">
        <li>${yr(M.EXILE.fall)} 時,巴比倫國王尼布甲尼撒二世摧毀了耶路撒冷和聖殿,把數千名猶大人帶到巴比倫。這就是<b>巴比倫之囚</b>。</li>
        <li>流亡者遠離家鄉,又沒有聖殿,他們靠聚在一起祈禱、研讀律法和守安息日來保持信仰。猶太教變成一個可以在任何地方實行的宗教。</li>
        <li>${yr(M.EXILE.cyrus)} 時,波斯國王<b>居魯士大帝</b>征服了巴比倫,讓流亡者回家。許多人回去,建造了<b>第二聖殿</b>,約在 ${yr(M.EXILE.temple2)} 完工。</li>
      </ul>
      <p>不是每個人都回去了。許多猶太人留在巴比倫,那裡的大型社群在接下來的 2,500 年裡一直存在。</p>`,
    cam: { target: camAt('map', 40, 33.5), az: 0, el: 62, dist: 50 }, lit: 'exile', look: { ...L0, exile: 1 }, scene: 'exile',
    fig: "前往巴比倫再回來",
  },
  {
    kicker: '4.6', title: "猶太人大流散", sub: "遠離家鄉的猶太人社群",
    body: `
      <p class="lede">到了羅馬時代,猶太人已經住在整個地中海周圍和東方的城市裡。住在家鄉以外的猶太人,稱為<b>大流散</b>(diaspora),這是個希臘詞,意思是「分散」。</p>
      <ul class="rules">
        <li>猶地亞落入羅馬統治。公元 66 年,猶太人起義。${M.TEMPLE_FALL} CE,羅馬人攻下耶路撒冷,摧毀了第二聖殿。聖殿從此沒有重建過。</li>
        <li>又一次起義失敗之後(${M.BAR_KOKHBA[0]}–${M.BAR_KOKHBA[1]} CE),羅馬人禁止猶太人進入耶路撒冷,更多猶太人離開了那片土地。</li>
        <li>沒有了聖殿,猶太人的生活就以會堂、家庭和<b>拉比</b>(研究猶太律法的學者)的教導為中心。他們的討論被寫在<b>《塔木德》</b>裡。</li>
      </ul>
      <p>不論住在哪裡,猶太人社群都保持著他們的信仰、律法和用於祈禱的希伯來語,將近 2,000 年。</p>`,
    cam: { target: camAt('dias', 24, 37), az: 0, el: 62, dist: 80 }, lit: 'diaspora', look: L0, scene: 'dias',
    fig: "猶太人大流散",
  },
  {
    kicker: '4.7', title: "猶太教的影響", sub: "對基督教、伊斯蘭教和世界的影響",
    body: `
      <p class="lede">猶太教是敬拜亞伯拉罕所信的唯一的神的三個宗教中最古老的。另外兩個是從它發展出來的。</p>
      ${rows(['faith', 'began', "與猶太教的關聯"], M.FAITHS.map(f => [f.name, f.name === 'Judaism' ? "3,000 多年前" : `about ${yr(f.from)}`, f.what]))}
      <ul class="rules">
        <li><b>基督教</b>起源於猶太人之中。耶穌是一位猶太教師,他最早的追隨者都是猶太人。基督徒保留希伯來聖經,作為他們《聖經》的<b>舊約</b>。</li>
        <li><b>伊斯蘭教</b>教導說,亞伯拉罕、摩西和其他希伯來先知都是唯一的神的使者,《古蘭經》也講述了他們的許多故事。</li>
        <li>希伯來聖經中的一些思想,例如每個人都有價值、法律連國王也要遵守,以及每週有一天休息,影響了世界上許多地方的法律和信仰。</li>
      </ul>`,
    cam: { target: [ST.roots, 0, -1.8], az: 0, el: 40, dist: 46 }, lit: 'judaism', look: L0, scene: 'roots',
    fig: "同一個根的三種信仰",
  },
];

export const PLATES = {
  land: { text: "西南亞和埃及:西邊是尼羅河,東邊是底格里斯河和幼發拉底河,中間是阿拉伯沙漠。", facts: () => [] },
  rivers: { text: "尼羅河,以及幼發拉底河和底格里斯河:最早文明所在的河谷,位在迦南的兩側。", facts: () => [] },
  canaan: { text: "迦南:約旦河和地中海之間的土地,位於埃及和美索不達米亞的交會處。", facts: () => [] },
  kingdom: { text: "掃羅、大衛和所羅門的統一王國,依《聖經》的描述(輪廓經過簡化)。", facts: () => [["《大衛》", `about ${yr(M.DAVID)}`], ["第一聖殿", `about ${yr(M.SOLOMON)}`]] },
  israel: { text: "以色列王國,在北方,分裂之後。", facts: s => [['capital', "撒馬利亞"], ['now', M.kingStage(M.kingYear(s.c))], ["被亞述攻陷", `about ${yr(M.ASSYRIA)}`]] },
  judah: { text: "猶大王國,在南方,有耶路撒冷和聖殿。", facts: s => [['capital', "耶路撒冷"], ['year', `about ${yr(Math.round(M.kingYear(s.c) / 10) * 10)}`], ["被巴比倫攻陷", yr(M.EXILE.fall)]] },
  abraham: { text: "亞伯拉罕從烏爾到迦南的旅程,依《創世記》的說法。歷史學家在《聖經》之外沒有這件事的記錄。", facts: () => [['from', "烏爾,在美索不達米亞"], ["途經", "哈蘭"], ['to', "迦南"]] },
  exile: { text: "流亡之路:從耶路撒冷出發,沿著肥沃月彎繞過沙漠,到巴比倫。", facts: s => { const y = M.exYear(s.c); return [['year', `about ${yr(Math.round(y))}`], ['now', M.exStage(y)]]; } },
  places: { text: "故事和歷史中的地方。", facts: () => [["烏爾", "亞伯拉罕的家鄉城市,《創世記》這樣說"], ["耶路撒冷", "大衛和猶大的首都"], ["撒馬利亞", "以色列的首都"], ["巴比倫", "流亡者被帶去的地方"], ["尼尼微", "亞述的首都"]] },
  sinai: { text: "西奈山,《聖經》說摩西在這裡領受誡命。它確實的位置不確定。", facts: () => [] },
  tablets: { text: "刻在兩塊石板上的十誡。", facts: () => M.TEN.map((t, i) => [`${i + 1}`, t]) },
  law: { text: "正在讀的誡命。", facts: s => [['number', `${M.tabStep(s.c) + 1} of ${M.TEN.length}`], ['commandment', M.TEN[M.tabStep(s.c)]]] },
  scroll: { text: "一卷妥拉經卷:摩西的五卷書,用希伯來文手寫在羊皮紙上。", facts: () => M.BOOKS.map((b, i) => [`book ${i + 1}`, b]) },
  book: { text: "經卷翻開的那一卷書。", facts: s => [['book', M.BOOKS[M.bookAt(s.c)]]] },
  tanakh: { text: "希伯來聖經,即塔納赫(Tanakh):它的名稱由三個部分的首字母組成。", facts: () => M.TANAKH },
  diasland: { text: "羅馬統治下的地中海世界。", facts: () => [] },
  jerusalem: { text: "耶路撒冷,第二聖殿在這裡矗立,直到羅馬人摧毀它。", facts: () => [["聖殿被毀", `${M.TEMPLE_FALL} CE`], ["起義被鎮壓", `${M.BAR_KOKHBA[1]} CE`]] },
  diaspora: { text: "大流散(diaspora):住在家鄉以外的猶太人,這是個希臘詞,意思是「分散」。", facts: () => [] },
  communities: { text: "羅馬時代及之後的一些猶太人社群。", facts: () => M.COMMUNITIES.map(([n]) => [n, '']) },
  timeline: { text: "敬拜亞伯拉罕所信的唯一的神的三個信仰,放在同一條時間軸上。", facts: s => [['year', yr(Math.round(M.rootsYear(s.c) / 10) * 10)]] },
  judaism: { text: "猶太教:三者中最古老的。", facts: () => [['begins', "3,000 多年前"]] },
  daughters: { text: "基督教和伊斯蘭教都從猶太教對唯一的神的信仰發展而來。", facts: () => M.FAITHS.slice(1).map(f => [f.name, `約始於 ${yr(f.from)}`]) },
};
