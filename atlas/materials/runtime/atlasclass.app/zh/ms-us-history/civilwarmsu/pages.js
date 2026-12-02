// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const MAP = { target: NP(-86, 36), az: 0, el: 58, dist: 68 };

export const PAGES = [
  {
    kicker: "第 9 章", title: "南北战争", sub: '1861–1865',
    body: `
      <p class="lede">从 1861 年到 1865 年,美国人自相残杀,打了一场国家历史上最惨烈的战争。</p>
      <p>地图上显示了双方:<b>联邦</b>(蓝色)和<b>邦联</b>(红色),邦联是脱离联邦的十一个州。图钉标出本章里的战役和地点,蓝色表示联邦获胜,红色表示邦联获胜。</p>
      <p>这场战争一开始是为了保住联邦,后来也成了为结束奴隶制而战。战争的结果是联邦得以恢复,四百万人获得自由。</p>`,
    cam: MAP, lit: 'confederacy', look: {}, scene: 'map',
    fig: "联邦和邦联",
  },
  {
    kicker: '9.1', title: "萨姆特堡和双方的实力", sub: "1861 年 4 月",
    body: `
      <p class="lede">${M.SUMTER},邦联的炮火轰击了萨姆特堡。这是南卡罗来纳州查尔斯顿港内的一座联邦要塞。战争开始了。</p>
      <p>林肯号召志愿兵去平定叛乱,又有四个州加入了邦联,它们是弗吉尼亚、阿肯色、北卡罗来纳和田纳西。</p>
      <p>北方在军队需要的几乎每一样东西上都占优势:北方约有 ${M.SIDES.unionPop} 百万人,南方约有 ${M.SIDES.csaPop} 百万人,其中约 ${M.SIDES.enslaved} 百万是奴隶,不允许参战。北方生产了全国约 ${M.SIDES.unionMfg}% 的工厂产品,还拥有大部分铁路。</p>
      <p>南方也有别的优势。它只需要守住自己的土地,不必去征服别人,士兵是为自己的家园而战。它还有<b>罗伯特·E·李</b>这样有本事的将领。它还希望购买它棉花的英国能帮助自己。</p>`,
    cam: { target: [ST.sides, 2.8, 0], az: 0, el: 12, dist: 36 }, lit: 'unionres', look: {}, scene: 'sides',
    fig: "1861 年的双方",
  },
  {
    kicker: '9.2', title: "战略和早期战役", sub: '1861–1862',
    body: `
      <p class="lede">联邦的计划是像一条巨蟒那样把南方勒紧:这就是<b>蟒蛇计划</b>。</p>
      <ul class="rules">
        <li>海军<b>封锁</b>南方的港口,不让棉花运出去,也不让武器运进来(蓝色的船)。</li>
        <li>控制<b>密西西比河</b>,把邦联切成两半(蓝色的线)。</li>
        <li>攻占邦联的首都、弗吉尼亚州的里士满。</li>
      </ul>
      <p>这场战争并不快。第一次布尔溪战役(1861 年 7 月)中,联邦士兵逃回了华盛顿。${M.PLACES[2][1]},在马里兰州的<b>安蒂特姆</b>,约有 ${k(M.ANTIETAM.casualties)} 人阵亡、受伤或失踪,这是美国历史上最血腥的一天。李的军队撤回弗吉尼亚,这给了林肯一直在等的机会。</p>`,
    cam: MAP, lit: 'blockade', look: { anaconda: 1 }, scene: 'map',
    fig: "蟒蛇计划",
  },
  {
    kicker: '9.3', title: "《解放奴隶宣言》", sub: M.EP.date,
    body: `
      <p class="lede">安蒂特姆战役之后,林肯宣布:${M.EP.date},他将解放仍在叛乱的各州里的奴隶。</p>
      <p>《宣言》宣布:</p>
      <blockquote>“${M.FREE}.”</blockquote>
      <p>它只适用于邦联各州(红色)。留在联邦一边的边境州(深色)里的奴隶没有被解放,因为林肯不敢冒失去它们的风险。起初获得自由的人不多,因为联邦军队并不控制南方。但联邦军队每推进一步,就带来一份自由,这场战争也变成了反对奴隶制的战争。</p>
      <p>《宣言》还允许黑人加入联邦的陆军和海军。约有 ${k(M.EP.soldiers)} 名黑人士兵在陆军服役,约占陆军的 ${M.EP.share}%,例如马萨诸塞第 54 团。</p>`,
    cam: MAP, lit: 'confederacy', look: { emancip: 1 }, scene: 'map',
    fig: "《宣言》适用的地方",
  },
  {
    kicker: '9.4', title: "葛底斯堡和维克斯堡", sub: "转折点,1863 年 7 月",
    body: `
      <p class="lede">1863 年 7 月,联邦在相隔一天的时间里赢得了两场大胜利。</p>
      <p>在宾夕法尼亚州的<b>葛底斯堡</b>(${M.PLACES[3][1]}),李对北方的入侵被挡住了,他再也没有入侵过。在密西西比州的<b>维克斯堡</b>,尤利西斯·S·格兰特的长期围攻在 ${M.PLACES[4][1]} 结束,联邦控制了整条密西西比河。邦联被切成了两半。</p>
      <p>${M.GA.date},林肯在葛底斯堡的新公墓发表演说。他的演说只有约两分钟。开头是:</p>
      <blockquote>“${M.SCORE}”</blockquote>
      <p>“Four score and seven years”就是 87 年:${1863} − 87 = ${M.scoreYear()},也就是《独立宣言》发表的那一年。林肯最后请美国人下定决心:</p>
      <blockquote>“${M.PEOPLE}”</blockquote>`,
    cam: { target: NP(-84, 37), az: 0, el: 58, dist: 54 }, lit: 'battles', look: {}, scene: 'map',
    fig: "葛底斯堡和维克斯堡,1863 年 7 月",
  },
  {
    kicker: '9.5', title: "战争的结束", sub: '1864–1865',
    body: `
      <p class="lede">林肯任命格兰特为联邦全军总司令。格兰特在弗吉尼亚不停地和李作战,威廉·特库姆塞·谢尔曼将军则率军穿过佐治亚州。</p>
      <p>谢尔曼在 1864 年 9 月攻占亚特兰大,帮助林肯在 ${M.END.reelected} 赢得连任。随后他的军队向海边的萨凡纳进军,沿途破坏铁路、农场和物资,这就是<b>总体战</b>:目标是南方继续作战的能力,而不只是它的军队(蓝色的线)。</p>
      <p>${M.END.appomattox},李在弗吉尼亚州的<b>阿波马托克斯县府</b>向格兰特投降。五天后,${M.END.shot},林肯在福特剧院被约翰·威尔克斯·布思开枪射击,第二天早晨去世。</p>
      <p>这场战争保住了联邦,也结束了奴隶制。它的代价非常惨重:按长期使用的统计,约有 ${k(M.END.deaths)} 名士兵死亡,2011 年的一项研究估计约有 ${k(M.END.newer)} 名。南方大部分地区成了废墟。</p>`,
    cam: { target: NP(-81, 35), az: 0, el: 58, dist: 46 }, lit: 'march', look: { end: 1 }, scene: 'map',
    fig: "谢尔曼的进军和阿波马托克斯",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "北美洲的纸质浮雕图。", facts: () => [] },
  confederacy: { text: "美利坚联盟国(邦联):脱离联邦的十一个州。", facts: () => [['states', `${M.SIDES.csaStates}`], ['capital', "弗吉尼亚州里士满"], ['president', "杰斐逊·戴维斯"]] },
  union: { text: "联邦:留在联邦的各州,以及西部的领地。", facts: () => [['states', `${M.SIDES.unionStates}`], ['president', "亚伯拉罕·林肯"]] },
  border: { text: "边境州:留在联邦的蓄奴州。《解放奴隶宣言》不适用于这些州。", facts: () => [] },
  blockade: { text: "蟒蛇计划:封锁海岸,夺取密西西比河。", facts: () => [["密西西比河在联邦手中", M.PLACES[4][1]]] },
  battles: { text: "战争的战役和地点。", facts: () => M.PLACES.map(([n, d]) => [n, d]) },
  march: { text: "谢尔曼从亚特兰大到海边、再向北穿过两个卡罗来纳州的进军路线。", facts: () => [['began', "1864 年 11 月"]] },
  resources: { text: "1861 年双方的人口和工厂产品。", facts: () => [] },
  unionres: { text: "联邦。", facts: () => [['people', `约 ${M.SIDES.unionPop} 百万`], ["工厂产品", `约 ${M.SIDES.unionMfg}%`]] },
  csares: { text: "邦联。柱形里颜色较深的部分是奴隶。", facts: () => [['people', `约 ${M.SIDES.csaPop} 百万`], ['enslaved', `约 ${M.SIDES.enslaved} 百万`], ["工厂产品", `约 ${100 - M.SIDES.unionMfg}%`]] },
};
