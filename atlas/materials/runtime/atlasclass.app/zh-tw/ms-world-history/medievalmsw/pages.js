// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const pct = x => `${Math.round(x * 100)}%`;

export const PAGES = [
  {
    kicker: "第 11 章", title: "中世紀的歐洲與日本", sub: "約 500–1350 年",
    body: `
      <p class="lede">西羅馬帝國在 476 年滅亡後,歐洲分裂成許多小王國。接下來的一千年稱為<b>中世紀</b>,也叫中古時期:介於古羅馬與近代世界之間的時代。</p>
      <p>沒有強大的中央政府,歐洲人便以土地和忠誠建立新秩序,稱為<b>封建制度</b>,而基督教會成為唯一遍及各地的組織。在歐亞大陸的另一端,日本向中國和朝鮮學習,再建立起自己的社會,有天皇、將軍和武士,和歐洲的領主與騎士驚人地相似。</p>
      <p>圖中呈現歐洲的樣貌:法蘭克國王<b>查理曼</b>在 ${red('red')} 以亞琛為首都建立帝國,以及他死後帝國分裂的過程。</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'empire', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "查理曼的帝國",
  },
  {
    kicker: '11.1', title: "羅馬之後的歐洲", sub: "查理曼的帝國",
    body: `
      <p class="lede">日耳曼人在舊羅馬的土地上建立王國。其中最強大的是<b>法蘭克人</b>,住在今天的法國和德國一帶。</p>
      <p><b>查理曼</b>在 ${M.CHARLES.king} 成為法蘭克國王。他征服了西歐大部分地區,並一路傳播基督教。${M.CHARLES.crowned} 的聖誕節,教宗良三世在羅馬為他加冕為皇帝:這是羅馬滅亡後,西歐第一次有了皇帝,而且是由教宗加冕的。</p>
      <ul class="rules">
        <li>他派官員去查看替他治理土地的貴族。</li>
        <li>他開辦學校,讓僧侶抄寫古書,因此許多古代學問得以保存。</li>
      </ul>
      <p>他在 ${M.CHARLES.died} 去世後,帝國沒能維持下去。${M.CHARLES.verdun} 的《凡爾登條約》中,他的三個孫子把帝國瓜分:${M.VERDUN.map(([n, , p]) => p === 'red' ? red(n) : p === 'blue' ? blue(n) : `${n} (gray)`).join(', ')}。西法蘭克和東法蘭克後來逐漸演變成法國和德國。同時,來自斯堪地那維亞的維京海盜襲擊海岸和河流沿岸,人們便轉向當地領主尋求保護。</p>`,
    cam: { target: camAt('eu', 7, 47), az: 0, el: 62, dist: 44 }, lit: 'verdun', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "凡爾登條約分割帝國",
  },
  {
    kicker: '11.2', title: "封建制度", sub: "以土地換忠誠",
    body: `
      <p class="lede"><b>封建制度</b>是一種交換的制度:以土地換取忠誠和兵役。</p>
      <table class="data">
        <tr><th>階級</th><th>角色</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.euWhat}</td></tr>`).join('')}
      </table>
      <p>授予土地的人是<b>領主</b>;接受土地的人是他的<b>封臣</b>,那塊土地叫<b>封地</b>。封臣要宣誓效忠,並答應為領主作戰。在圖中,${red('fiefs')} 沿著金字塔向下傳遞,而 ${blue('service')} 則向上回報。</p>
      <p>騎士從小就受訓,學習騎馬作戰,並要遵守一套榮譽準則,叫<b>騎士精神</b>:要勇敢、忠誠,並保護教會和弱者。</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'fiefs', look: { plague: 0, jp: 0 }, scene: 'feudal',
    fig: "封地向下,服務向上",
  },
  {
    kicker: '11.3', title: "莊園與教會", sub: "中世紀的日常生活",
    body: `
      <p class="lede">中世紀歐洲的大多數人是住在<b>莊園</b>裡的農民。莊園是領主的產業,有他的宅邸、村莊、田地、磨坊和教堂。</p>
      <ul class="rules">
        <li>許多農民是<b>農奴</b>。他們不是奴隸,但沒有領主的許可就不能離開莊園,而且除了耕自己的田,還要替領主耕田。</li>
        <li>在<b>三圃制</b>下,一塊田在秋天播種,一塊在春天播種,另一塊休耕讓土地休息。像圖中一樣,這些田每年輪流,所以土壤能保持肥沃。</li>
        <li>莊園幾乎自己生產所需的一切。貿易很少,錢也很少。</li>
      </ul>
      <p><b>羅馬天主教會</b>是生活的中心。由羅馬的教宗領導,神父為人施洗、證婚和主持葬禮。每個人都要向教會繳納<b>什一稅</b>,也就是收成的十分之一(${pct(M.TITHE)})。修道院裡的僧侶和修女祈禱、照顧病人,並用手抄寫書籍。</p>`,
    cam: { target: [ST.manor - 0.5, 0, 0], az: 0, el: 42, dist: 34 }, lit: 'church', look: { plague: 0, jp: 0 }, scene: 'manor',
    fig: "一座莊園與它的三塊田",
  },
  {
    kicker: '11.4', title: "十字軍東征", sub: "為聖地而戰",
    body: `
      <p class="lede">耶路撒冷是猶太教徒、基督徒和穆斯林共同的聖城。1000 年代,信奉伊斯蘭教的塞爾柱突厥人占領了西南亞大部分地區,威脅到拜占庭帝國。</p>
      <p>拜占庭皇帝向教宗求援。${M.CRUSADE.called},教宗烏爾班二世在法國的克萊蒙號召基督徒奪回聖地。成千上萬的人響應。這次<b>第一次十字軍東征</b>一路行軍,經過君士坦丁堡、安納托利亞和安提阿,在 ${M.CRUSADE.jerusalem} 攻下耶路撒冷,並殺害了城中許多人。</p>
      <p>十字軍在海岸沿線建立了幾個小型的 ${red("十字軍國家")}。後來的幾次十字軍大多失敗:穆斯林領袖薩拉丁在 ${M.CRUSADE.saladin} 奪回了耶路撒冷。</p>
      <p>十字軍東征讓基督徒和穆斯林之間留下長久的不信任,也使歐洲的猶太社群遭到攻擊。不過,它也促進了貿易:歐洲人回國後想要東方的香料、糖和絲綢,義大利的港口城市因運送這些貨物而致富。</p>`,
    cam: { target: camAt('cru', 20, 39), az: 0, el: 62, dist: 62 }, lit: 'crusade', look: { plague: 0, jp: 0 }, scene: 'cru',
    fig: "從克萊蒙到耶路撒冷,1095–1099",
  },
  {
    kicker: '11.5', title: "大憲章與黑死病", sub: "對國王的限制;一場改變歐洲的瘟疫",
    body: `
      <p class="lede">${M.MAGNA},英格蘭貴族迫使約翰王接受<b>大憲章</b>(「偉大的憲章」)。它規定國王也必須遵守法律:沒有議會的同意,他不能奪取財產或增加某些稅;自由人沒有經過合法審判,不能被關進監獄。</p>
      <p>1200 年代後期,英格蘭國王開始召集貴族和城鎮代表開會,這些會議後來成為<b>議會</b>。這些是邁向有限政府的早期步驟。</p>
      <p>接著災難降臨。<b>黑死病</b>是一種瘟疫,由老鼠身上的跳蚤傳播,也會人傳人。它在 1347 年隨著來自黑海的船隻抵達西西里。到了 1351 年,它已橫掃整個歐洲,如圖所示,奪走了大約三分之一到一半歐洲人的性命。</p>
      <p>死了這麼多人,勞工變得不夠。倖存的農民可以要求更好的工資,或搬到城鎮去,農奴制度因此削弱。許多人也對無法阻止瘟疫的教會失去信心。</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'plague', look: { plague: 1, jp: 0 }, scene: 'plague',
    fig: "黑死病,1347–1351",
  },
  {
    kicker: '11.6', title: "早期日本", sub: "向外學習並加以改造的島國",
    body: `
      <p class="lede">日本是位於朝鮮和中國沿海外的一串島嶼。它大約 ${pct(M.JAPAN.mountains)} 是山地,所以人們住在狹窄的平原和海岸邊,海既保護了他們,也養活了他們。</p>
      <ul class="rules">
        <li>日本最古老的宗教<b>神道教</b>敬拜<b>神靈</b>(kami),也就是山、樹、河等自然中的靈,以及祖先的靈。</li>
        <li>500 年代中期,<b>佛教</b>從朝鮮傳入。許多日本人同時信奉佛教和神道教。</li>
        <li><b>聖德太子</b>(${M.JAPAN.shotoku[0]}–${M.JAPAN.shotoku[1]})派學者前往中國。依傳統說法,他在 ${M.JAPAN.constitution} 寫下十七條憲法,是以佛教和儒家思想為基礎、給官員的規範。</li>
        <li>日本採用漢字,並仿照中國的規劃來建造首都。</li>
      </ul>
      <p>從 ${M.JAPAN.heian} 起是<b>平安時代</b>,位於平安京(今天的京都)的天皇宮廷崇尚詩歌、華美的服飾和禮儀。宮廷中的一位女士<b>紫式部</b>在 1000 年代初寫下<i>《源氏物語》</i>,常被稱為世界上第一部小說。</p>`,
    cam: { target: camAt('japan', 134, 37.5), az: 0, el: 62, dist: 44 }, lit: 'buddhism', look: { plague: 0, jp: 0 }, scene: 'japan',
    fig: "日本與來自朝鮮的路",
  },
  {
    kicker: '11.7', title: "將軍與武士", sub: "封建日本,以及它與歐洲的比較",
    body: `
      <p class="lede">宮廷裡的人享受詩歌時,鄉間的貴族卻建立起私人軍隊。${M.JAPAN.kamakura},在一場內戰之後,<b>源賴朝</b>在鎌倉建立了軍事政府。${M.JAPAN.shogun},天皇任命他為<b>將軍</b>,也就是最高的統帥。天皇依然在位,但在接下來的七個世紀裡,大部分時間是由將軍統治。</p>
      <p>日本的戰士叫<b>武士</b>。他們效忠於領主,遵守後來稱為<b>武士道</b>(「戰士之道」)的準則:忠於領主、勇敢,並把榮譽看得比生命更重。${M.JAPAN.mongols[0]} 和 ${M.JAPAN.mongols[1]},武士和大風暴擊退了蒙古的入侵。</p>
      <table class="data">
        <tr><th>歐洲</th><th>日本</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.jp}</td></tr>`).join('')}
      </table>
      <p>兩種制度都以土地換取忠誠和服務,也都有遵守榮譽準則的戰士階級。但日本的天皇即使沒有權力,仍被視為神聖;而且日本的佛教和神道教沒有像教宗那樣的單一領袖。</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'knights', look: { plague: 0, jp: 1 }, scene: 'feudal',
    fig: "封建日本",
  },
];

export const PLATES = {
  euland: { text: "歐洲,從愛爾蘭到俄羅斯平原。", facts: () => [] },
  empire: { text: "查理曼的帝國,從首都亞琛向外擴展。", facts: s => { const e = M.empEvent(s.c); return [['year', `${Math.round(M.empYear(s.c))} CE`], ['latest', e ? e[1] : "查理曼之前的法蘭克人"]]; } },
  verdun: { text: "《凡爾登條約》把帝國分給查理曼的三個孫子。", facts: () => M.VERDUN.map(([n, who]) => [n, who]) },
  plague: { text: "黑死病依序抵達各地。日期僅為示意。", facts: s => [['year', `${Math.floor(M.plagueYear(s.c))}`], ['deaths', "大約是歐洲人口的三分之一到一半"]] },
  magna: { text: "英格蘭,約翰王在蘭尼米德接受了大憲章。", facts: () => [['sealed', `${M.MAGNA}`]] },
  king: { text: "最上層:歐洲是國王;在日本,天皇在位,而將軍掌權。", facts: () => [["歐洲", M.RANKS[0].euWhat], ['Japan', M.RANKS[0].jpWhat]] },
  lords: { text: "歐洲的領主、日本的大名:大地主。", facts: () => [["歐洲", M.RANKS[1].euWhat], ['Japan', M.RANKS[1].jpWhat]] },
  knights: { text: "歐洲的騎士、日本的武士:發誓效忠領主的戰士。", facts: () => [["歐洲", M.RANKS[2].euWhat], ['Japan', M.RANKS[2].jpWhat]] },
  peasants: { text: "大多數人:耕種土地的農民。", facts: () => [["歐洲", M.RANKS[3].euWhat], ['Japan', M.RANKS[3].jpWhat]] },
  fiefs: { text: "封地:領主授予封臣的土地。", facts: s => [['now', M.feudStep(s.c)]] },
  service: { text: "封臣要回報的:忠誠、士兵、勞役和農作物。", facts: s => [['now', M.feudStep(s.c)]] },
  crops: { text: "三塊田:秋季作物、春季作物和休耕地,每年輪流。", facts: s => [0, 1, 2].map(f => [`field ${f + 1}`, M.FIELDS[M.fieldRole(f, M.manorYear(s.c))]]) },
  lordhouse: { text: "莊園宅邸,領主的家。", facts: () => [] },
  village: { text: "農奴的小屋。", facts: () => [] },
  church: { text: "教區教堂,每個家庭都要向它繳納什一稅。", facts: () => [['tithe', `收成的十分之一(${pct(M.TITHE)})`]] },
  mill: { text: "領主的磨坊。農奴要付穀物給他,才能磨自己的穀物。", facts: () => [] },
  serfs: { text: "農奴:被綁在莊園上,為領主耕田,也耕自己的田。", facts: () => [] },
  cruland: { text: "歐洲和西南亞,從法國到聖地。", facts: () => [] },
  crusade: { text: "第一次十字軍東征的路線。", facts: s => [['year', `${Math.floor(M.crusYear(s.c))}`]] },
  states: { text: "東地中海沿岸的十字軍國家。", facts: () => [["耶路撒冷被攻占", `${M.CRUSADE.jerusalem}`], ["被薩拉丁奪回", `${M.CRUSADE.saladin}`]] },
  byzantium: { text: "拜占庭帝國,也就是東羅馬帝國,首都是君士坦丁堡。", facts: () => [] },
  crucities: { text: "十字軍路上的各個地點。", facts: () => [] },
  jpland: { text: "日本、朝鮮和中國的邊緣。", facts: () => [] },
  japan: { text: "日本:四座主要島嶼和數千座小島。", facts: () => [['mountains', `約占土地的 ${pct(M.JAPAN.mountains)}`]] },
  korea: { text: "朝鮮,連接中國和日本的橋樑。", facts: () => [] },
  buddhism: { text: "佛教從朝鮮的百濟王國傳入。", facts: () => [['arrived', 'mid-500s']] },
  capitals: { text: "日本的首都:奈良,接著是平安京(京都),再來是將軍的鎌倉。", facts: s => { const e = M.jpEvent(s.c); return [['year', `${Math.round(M.jpYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
};
