// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const [A, B, C] = M.PLOTS.list, [NEAR, FAR] = M.ISLANDS, I = M.ISL, T = M.TOL, S = M.SEL, SEA = M.SEA, CK = M.CATSKILL;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.filter(n => n).forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };
const letters = ks => ks.map(j => 'ABCDE'[j]).join(', ');
const kept = [0, 1, 2, 3, 4].filter(j => M.shareAfter(j) > 0), lost = [0, 1, 2, 3, 4].filter(j => !M.shareAfter(j));

export const PAGES = [
  {
    kicker: "第2章", title: "生物世界:生物多樣性", sub: "多樣性、它的價值,以及它如何改變",
    body: `
      <p class="lede">生物多樣性是生命的多樣性:包括族群內的基因、群落內的物種,以及整片景觀中的棲地。</p>
      <p>這張圖是物種如何在島嶼上累積的模型。新物種從大陸抵達(藍色),其他物種則滅絕(紅色)。在靠近大陸的大島上,兩者在 ${NEAR.S} 種物種時達到平衡;在遙遠的小島上,則只有 ${FAR.S} 種。</p>
      <p>本章先從如何測量生物多樣性、為何它使生態系具有復原力,以及生態系免費給予人類什麼說起。接著探討是什麼限制了各個物種能在哪裡生存:島嶼、對環境條件的耐受度,以及從風暴到冰期的自然擾動。最後說明族群如何藉由天擇而適應,以及群落在受到干擾後如何經由演替重建。</p>`,
    cam: { target: [ST.island + 0.4, 1.4, 0], az: 0, el: 30, dist: 34 }, lit: 'nearIsl', look: {}, scene: 'island',
    fig: "島上的物種",
  },
  {
    kicker: '2.1', title: "生物多樣性簡介", sub: "基因、物種與棲地多樣性",
    body: `
      <p class="lede">生物多樣性可分為三個層次:族群內的<b>基因多樣性</b>、群落內的<b>物種多樣性</b>,以及生態系或景觀內的<b>棲地多樣性</b>。</p>
      <p><b>物種豐富度</b>是不同物種的數目。<b>物種均勻度</b>是個體在這些物種之間分布得多均勻,也就是它們的相對豐度。一個群落可以很豐富,卻不均勻。</p>
      <p><b>圖中所示。</b>學生在三個樣區中各計數 20 株植物,一次數一株。A 和 B 的豐富度相同,都是 ${M.richness(A.counts)} 種物種,但 A 的分布均勻(${A.counts.join(', ')}),B 則由其中一種佔優勢(${B.counts.join(', ')})。C 分布均勻,但只有 ${M.richness(C.counts)} 種。辛普森多樣性指數結合了豐富度與均勻度:</p>
      <div class="eq">${tex(String.raw`D = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(A.counts)} = ${F(M.simpson(A.counts))}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(B.counts)} = ${F(M.simpson(B.counts))}`)}</div>
      <p>C 分布均勻,但物種數只有一半,得分為 ${F(M.simpson(C.counts))}。這裡的 <i>n</i> 是某一物種的數量,<i>N</i> 是所有物種的總數量。這個指數是隨機選出兩株植物屬於不同物種的機率。</p>
      <p><b>為什麼重要。</b>物種較多的生態系在受到干擾後更有可能恢復:如果失去一個物種,其他物種可以填補它的角色。當棲地消失時,需要狹窄條件或單一食物的<b>特化種</b>最先消失,接著是<b>泛化種</b>。需要大片領域的物種,例如狼和大型貓科動物,也會減少。</p>`,
    cam: { target: [ST.plots, 0.6, 0.2], az: 0, el: 34, dist: 38 }, lit: 'tally', look: {}, scene: 'plots',
    fig: "計數三個樣區",
  },
  {
    kicker: '2.1', title: "基因多樣性與瓶頸效應", sub: "為什麼小族群很脆弱",
    body: `
      <p class="lede">族群的基因越多樣,就越能應對環境壓力,例如新的疾病、乾旱或氣溫上升:有些個體很可能帶有幫助牠們存活的等位基因。</p>
      <p><b>族群瓶頸</b>是族群大小因災難、疾病或過度獵捕而急遽下降。少數倖存者只帶有族群中的部分等位基因,而牠們所缺少的等位基因就此消失,即使族群之後恢復也一樣。</p>
      <p><b>圖中所示。</b>${M.BOT_N} 個個體帶有同一個基因的 ${M.ALLELES_BEFORE} 個等位基因,A 到 E(各用一種形狀表示),數量為 ${M.BOT.counts.join(', ')}。一場災難隨機殺死了除 ${M.SURV.length} 個之外的所有個體。倖存者帶有等位基因 ${letters(kept)}。牠們繁殖回到 ${M.BOT_N} 個,但其中每一個都只繼承 ${letters(kept)}:等位基因 ${letters(lost)} 消失了,儘管 ${letters(lost)} 曾佔原族群的 ${pct((M.BOT.counts[lost[0]] + M.BOT.counts[lost[1]]) / M.BOT_N)}。</p>
      <p><b>真實案例。</b>北象鼻海豹在 ${M.SEALS.lowYear} 被獵捕到大約只剩 ${M.SEALS.low} 隻。受到保護後,現在已超過 ${k(Math.floor(M.SEALS.now / 1e5) * 1e5)} 隻,但牠們的基因變異極少,所以一種新的疾病就可能威脅到全部。</p>
      <p>小族群也會因機會而在世代之間損失等位基因,而近親繁殖會使有害的隱性性狀更為常見。保育工作試圖讓族群保持龐大且彼此相連。</p>`,
    cam: { target: [ST.bottle, 0.2, 0.3], az: 0, el: 40, dist: 30 }, lit: 'lost', look: {}, scene: 'bottle',
    fig: "族群瓶頸",
  },
  {
    kicker: '2.2', title: "生態系服務", sub: "生態系為人類所做的事",
    body: `
      <p class="lede">生態系為人類提供益處,稱為<b>生態系服務</b>。它們分為四類。</p>
      <table class="data">
        <tr><th>服務</th><th>內容</th><th>例子</th></tr>
        <tr><td>供給</td><td>直接取自生態系的物品</td><td>食物、淡水、木材、纖維、藥物</td></tr>
        <tr><td>調節</td><td>來自自然過程調節的益處</td><td>碳儲存對氣候的調節、洪水控制、水與空氣的淨化</td></tr>
        <tr><td>文化</td><td>非物質的益處</td><td>休閒、觀光、精神價值、科學研究</td></tr>
        <tr><td>支持</td><td>其他所有服務所依賴的過程</td><td>養分循環、土壤形成、初級生產、棲地</td></tr>
      </table>
      <p>蜜蜂為作物授粉也是一種服務;有些分類將它列為調節服務,有些則列為支持服務。</p>
      <p><b>圖中所示。</b>雨落在兩個山坡上。在有森林的山坡上,樹葉、落葉層和根減慢了水流,大部分水滲入土壤(藍色),補充地下水,並緩慢且經過過濾地釋出。在這個模型中,只有 ${pct(M.RAIN.runoff.forest)} 成為逕流。在清除植被的山坡上,有 ${pct(M.RAIN.runoff.cleared)} 成為逕流,而且流得很快,把土壤(紅色)帶進溪流:造成洪水、混濁的水和表土流失。森林的洪水控制和水質淨化都是調節服務。</p>
      <p><b>服務具有經濟價值。</b>紐約市的飲用水來自卡茲奇山脈。1990 年代,市政府沒有興建預估要花 ${CK.plant[0]}–${CK.plant[1]} 十億美元的過濾廠,而是花了約 ${CK.protect} 十億美元保護集水區,讓森林和土壤來淨化水。</p>
      <p>人類活動,例如皆伐、排乾濕地和過度捕撈,會破壞生態系服務,造成生態與經濟上的後果。</p>`,
    cam: { target: [ST.services + 0.4, 1.4, 0], az: 24, el: 22, dist: 36 }, lit: 'infil', look: {}, scene: 'services',
    fig: "兩個山坡上的雨",
  },
  {
    kicker: '2.3', title: "島嶼生物地理學", sub: "島嶼的大小、距離,以及島上的物種",
    body: `
      <p class="lede"><b>島嶼生物地理學</b>研究生物在島嶼上的生態關係與分布,以及它們的群落如何建構。島上的每一個物種,都是在某個時候從別處抵達的,或是由抵達的物種演化而來。</p>
      <p><b>平衡模型。</b>物種從大陸的物種庫抵達島嶼,這裡的物種庫有 ${I.P} 種物種。島上已有的物種越少,抵達的物種中就越多是新的,所以<b>遷入率</b>隨物種累積而下降。島上的物種越多,可能滅絕的就越多,所以<b>滅絕率</b>上升。兩條線相交處,抵達與損失相互平衡,物種數維持穩定,儘管現存的是哪些物種一直在改變。</p>
      <ul>
        <li><b>距離:</b>近的島嶼會接收到更多抵達者。這裡的遷入起始值是近島每世紀 ${I.a.near} 種新物種,遠島則是 ${I.a.far} 種。</li>
        <li><b>大小:</b>大島有更多棲地和更大的族群,而大族群比較不容易滅絕。這裡每個物種的滅絕率在大島是每世紀 ${I.b.large},在小島則是 ${I.b.small}。</li>
      </ul>
      <p>近處的大島穩定在 ${NEAR.S} 種物種;遠處的小島則是 ${FAR.S} 種。其他的組合各為 ${M.eqS(I.a.near, I.b.small)} 種。</p>
      <p><b>物種與面積。</b>在大多數情況下,島越大,物種越多。面積增加到 10 倍,通常物種約增加到 ${Math.round(M.areaFactor(10))} 倍。</p>
      <p><b>島上的演化。</b>由於競爭者少,食物和領域也有限,島上的物種常演化為<b>特化種</b>,而且一個移入的物種可以輻射成許多物種(<b>適應輻射</b>),就像達爾文雀在加拉巴哥群島那樣。當<b>外來入侵種</b>(通常是泛化種)被引入並勝過牠們時,這些特化種就很脆弱。</p>
      <p>這個模型也適用於<b>棲地島嶼</b>:被農地包圍的一片森林碎塊、一座湖、一座山頂、一座國家公園。</p>`,
    cam: { target: [ST.island + 0.4, 1.8, -0.6], az: 0, el: 22, dist: 36 }, lit: 'immig', look: {}, scene: 'island',
    fig: "平衡模型",
  },
  {
    kicker: '2.4', title: "生態耐受性", sub: "一個物種能忍受的條件範圍",
    body: `
      <p class="lede"><b>生態耐受性</b>是生物在受傷或死亡之前能忍受的條件範圍,這些條件例如溫度、鹽度、流速和陽光。</p>
      <p>耐受性同時適用於個體和物種。在<b>最適範圍</b>內,生物生長和繁殖得最好,族群也最大。在兩側的<b>生理壓力區</b>,牠們能存活,但生長和繁殖較少,數量也較少。超過極限之後,在<b>無法耐受區</b>,牠們就會死亡。</p>
      <p><b>圖中所示。</b>一種假想的溪魚。牠的最適範圍是 ${T.s1}–${T.s2} °C;在 ${T.lo} 到 ${T.s1} °C 之間以及 ${T.s2} 到 ${T.hi} °C 之間會受到壓力,在低於 ${T.lo} °C 或高於 ${T.hi} °C 時無法存活。圖下方溪流中的魚,聚集在水最適合牠們的地方。</p>
      <p>處於最適範圍之外的生物,可能以移動、改變行為,或經過許多世代的適應來應對。一個物種的耐受極限,說明了牠為什麼住在某些地方:例如珊瑚只生活在夠溫暖、清澈且鹽度夠高的水中,而且當水溫持續比平常高出約 1 °C 時,牠們就會<b>白化</b>,排出為牠們提供養分的藻類。</p>
      <p>相對於生物需求最缺乏的那個因子,往往決定了極限(<b>限制因子</b>):許多湖泊中是磷,沙漠中則是水。</p>`,
    cam: { target: [ST.tol, 0.4, 0], az: 0, el: 12, dist: 31 }, lit: 'probe', look: {}, scene: 'tol',
    fig: "耐受曲線",
  },
  {
    kicker: '2.5', title: "生態系的自然擾動", sub: "週期性、偶發性與隨機,時間尺度從數天到地質年代",
    body: `
      <p class="lede">自然擾動對生態系造成的改變,可以和許多人為擾動一樣大,甚至更大。1980 年聖海倫火山的噴發,在幾分鐘內夷平了約 600 km² 的森林。</p>
      <p>地球系統的各種過程在許多時間尺度上運作,它們可以是:</p>
      <ul>
        <li><b>週期性的</b>,按固定間隔重複出現:潮汐、季節、冰期的循環;</li>
        <li><b>偶發性的</b>,不規則地重複出現:乾旱、每隔幾年一次的聖嬰現象、洪水;</li>
        <li><b>隨機的</b>,沒有規律:火山噴發、地震、隕石撞擊。</li>
      </ul>
      <p><b>地質時間尺度上的氣候。</b>地球的氣候因許多原因而改變:軌道的變化、火山活動、大陸的移動。在過去的幾十萬年間,冰期大約每 ${k(SEA.cycle)} 年來去一次。</p>
      <p><b>圖中所示。</b>當陸地上的冰原增長時,它們所含的水來自海洋,海平面因此下降。在末次冰期最盛時,約 ${k(SEA.lgm)} 年前,海平面比現在低約 ${-SEA.low} m。亞洲與阿拉斯加之間的白令海峽海底只有約 ${-SEA.sill} m 深,所以它變成了陸地,成為一座約 1,000 km 寬的橋。動物和人類由此進入北美洲;冰融化後,海面上升,又將它淹沒。</p>
      <p>重大的環境劇變會改變大範圍的棲地,而野生動物以遷徙來應對,包括短期的(季節性遷徙)和長期的(隨氣候變化而移動的分布範圍)。</p>`,
    cam: { target: [ST.sea - 2.2, -0.8, 0], az: 0, el: 20, dist: 42 }, lit: 'animals', look: {}, scene: 'sea',
    fig: "白令陸橋",
  },
  {
    kicker: '2.6', title: "適應", sub: "族群如何應對變化的環境",
    body: `
      <p class="lede">天擇作用於可遺傳的性狀,使族群透過基因層次上逐步的改變,經過許多世代而適應環境。</p>
      <p>適應的不是個體,而是族群。個體之間有差異,部分原因是牠們帶有不同的等位基因。性狀適合當前環境的個體存活和繁殖得更多,並把那些等位基因傳下去,所以下一代有更多這樣的等位基因。</p>
      <p><b>圖中所示。</b>假想的雀鳥,依據彼得與羅斯瑪麗·格蘭特夫婦在加拉巴哥群島達芙妮島的研究:1977 年的乾旱使當地留下的大多是大而硬的種子,倖存者的喙也更深。這裡有 ${S.N} 隻鳥,喙深平均為 ${F(S.mu0, 1)} mm。每一代中,喙最淺的 ${pct(1 - M.SURVIVE)} 咬不開種子而餓死(紅色)。倖存者的喙平均深了 ${F(M.S_DIFF)} mm。因為這個性狀只有部分可遺傳,牠們的後代(藍色)比父母那一代平均深了 ${F(M.RESP)} mm:</p>
      <table class="data">
        <tr><th>世代</th>${[0, 1, 2, 3, 4].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>平均喙深(mm)</th>${[0, 1, 2, 3, 4].map(g => `<td>${F(M.meanAt(g))}</td>`).join('')}</tr>
      </table>
      <p>環境的改變,無論突然或漸進,都可能威脅一個物種的存續。個體必須改變行為、遷移,否則就會死亡。族群只有在存在可遺傳的變異,而且改變相對於其世代時間夠慢時,才能適應。這就是為什麼世代短、族群龐大的細菌和昆蟲能很快演化出對抗生素和殺蟲劑的抗藥性,而體型大、繁殖慢的物種往往跟不上快速的變化。</p>`,
    cam: { target: [ST.select + 0.6, -0.4, 0], az: 0, el: 6, dist: 29 }, lit: 'starve', look: {}, scene: 'select',
    fig: "喙深的選汰",
  },
  {
    kicker: '2.7', title: "生態演替", sub: "初級演替,從裸岩開始",
    body: `
      <p class="lede"><b>生態演替</b>是組成群落的物種隨時間的變化。主要有兩種類型:初級演替與次級演替。</p>
      <p><b>初級演替</b>發生在原本沒有土壤、也沒有先前群落的地方:冰川退去後裸露的岩石、冷卻的熔岩流、新形成的火山島。這需要數百年或更久。</p>
      <p><b>圖中所示。</b><b>先驅物種</b>,也就是地衣和苔蘚(紅色),最先在裸岩上定居。牠們能耐受嚴酷、乾燥、養分貧乏的條件,並開始製造土壤:地衣的酸使岩石風化,牠們的遺骸則增加有機質。隨著土壤變深,草類和草本植物遷入,然後是灌木,接著是喜光的樹木,最後是耐陰的樹木,牠們的幼苗能在上層樹木的陰影下生長。每個階段都以讓下一個階段接手的方式改變條件。</p>
      <p>在演替過程中,隨著植物長大,<b>總生物量</b>上升。<b>物種豐富度</b>(藍色)往往在中間階段達到高峰,此時多個階段的物種重疊。<b>淨初級生產力</b>在年輕、快速生長的群落中很高,在成熟群落中則較低,因為成熟群落的呼吸作用用掉了光合作用所製造的大部分。</p>
      <p>早期演替物種的先驅成員常常遷入沒有被佔據的棲地,並隨著時間適應其特定條件,這可能導致新物種的產生,就像新形成的島嶼上那樣。</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 0, el: 16, dist: 38 }, lit: 'pioneers', look: { sec: 0 }, scene: 'succ',
    fig: "初級演替",
  },
  {
    kicker: '2.7', title: "次級演替、關鍵物種與指標物種", sub: "土壤仍在之處的再生",
    body: `
      <p class="lede"><b>次級演替</b>發生在擾動移除了群落、但留下土壤的地方:火災、洪水、颶風、伐木,或農田被廢棄之後。</p>
      <p><b>圖中所示。</b>一場火災(紅色樹樁)殺死了植物,但土壤(米色)還在,其中有種子、根和養分。這裡沒有地衣階段:草類和快速生長的草本植物在一年內回來,然後是灌木,再來是樹木。次級演替比初級演替快得多,只需數十年到約 ${M.SUCC.secondaryYears} 年就形成成熟森林,而不是數百年或更久。</p>
      <p>擾動會使演替重新開始,而由處於不同階段的斑塊所組成的景觀,比單一均勻的成熟森林擁有更多棲地,也有更多物種。</p>
      <p><b>關鍵物種</b>是指其活動在決定群落結構上扮演重要角色、影響遠超過其數量比例的物種。海獺吃海膽;在海獺被獵殺殆盡的地方,海膽把海帶林啃食殆盡,許多棲息在海帶中的物種也隨之消失。海狸也是一個例子,牠們的水壩把溪流變成池塘和濕地。移除一個關鍵物種可以徹底改變一個生態系。</p>
      <p><b>指標物種</b>是指其存在、豐度、稀少程度或化學組成,能顯示其環境品質的植物或動物。地衣對二氧化硫很敏感,所以牠們的消失意味著空氣受到污染。蜉蝣和石蠅的幼蟲需要乾淨、含氧充足的水,所以在溪流中發現牠們,表示水質良好。</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 14, el: 16, dist: 38 }, lit: 'soil', look: { sec: 1 }, scene: 'succ',
    fig: "次級演替",
  },
];

const tal = (L, s) => M.tally(L.counts, M.counted(s.c));
const plotPlate = L => ({ text: `${L.name}:${M.richness(L.counts)} 種物種共 ${L.counts.filter(n => n).join(', ')} 株植物。${L.counts[0] === 17 ? "豐富但不均勻:由一種物種佔優勢。" : M.richness(L.counts) === 2 ? "均勻,但只有兩種物種。" : "豐富又均勻。"}`,
  facts: s => [['richness', `${M.richness(L.counts)}`], ["辛普森指數", F(M.simpson(L.counts))], ["目前已計數", `20 個中有 ${M.counted(s.c)} 個`], ['tally', tal(L, s).slice(0, M.richness(L.counts)).join(' · ')]] });
const isl = (Ii, s) => [["目前的物種數", `${M.onIsland(Ii, s.c)}`], ['equilibrium', `${Ii.S}`], ['turnover', `每世紀 ${M.turnover(Ii)} 個物種`]];
const sec = () => [["原生演替，演變為森林", `~${k(M.SUCC.primaryYears)} 年或更久`], ["次生演替，演變為森林", `~${M.SUCC.secondaryYears} 年`]];
const sc = () => M.SUCC.now || 0, tNow = s => M.succT(s.c, sc());   // the scene's own setting: primary or secondary
export const PLATES = {
  sea: { text: "開闊水域：每個移入者都必須跨越的障礙，方式是飛行、游泳、漂流或被攜帶。", facts: () => [] },
  mainland: { text: `大陸：移入者的來源，在這個模型中有 ${I.P} 個物種。`, facts: () => [["物種庫", `${I.P}`]] },
  immig: { text: "移入：新物種抵達。隨著島上逐漸填滿，移入率會下降，因為已有更多抵達者在島上；靠近大陸的島嶼移入率較高。", facts: () => [["近處的空島", `每世紀 ${I.a.near} 個`], ["遠處的空島", `每世紀 ${I.a.far} 個`]] },
  extinct: { text: "滅絕：物種在島上消失。滅絕率隨島上物種數增加而上升，而且在小島上較高，因為小島上的族群較小。", facts: () => [["每個物種，大島", `每世紀 ${I.b.large} 個`], ["每個物種，小島", `每世紀 ${I.b.small} 個`]] },
  equil: { text: "當移入等於滅絕時，物種數量維持穩定，而物種本身仍在不斷更替。", facts: () => M.ISLANDS.map(Ii => [Ii.name.toLowerCase(), `${Ii.S} species`]) },
  nearIsl: { text: "近而大：許多移入、少數滅絕，所以能容納許多物種。", facts: s => isl(NEAR, s) },
  farIsl: { text: "遠而小：很少移入、頻繁滅絕，所以只容納少數物種。", facts: s => isl(FAR, s) },
  counter: { text: "一位學生依序記錄每一株植物。計數每一個個體，就能同時得到豐富度與均勻度。", facts: s => [["已計數的植物", `20 個中有 ${M.counted(s.c)} 個`]] },
  tally: { text: "計數結果：每個物種一欄。各欄高度相等表示群落均勻；單獨一欄很高則表示群落由單一物種主導。", facts: s => M.PLOTS.list.map(L => [L.name, tal(L, s).join(' · ')]) },
  plotA: plotPlate(A), plotB: plotPlate(B), plotC: plotPlate(C),
  trays: { text: "災難前（左）與恢復後（右）的同一個族群。狹窄的頸部就是瓶頸。", facts: () => [] },
  pop: { text: `災難前的族群：${M.BOT_N} 個個體，同一個基因的 ${M.ALLELES_BEFORE} 種等位基因，以形狀表示。`, facts: () => M.BOT.counts.map((n, j) => [`allele ${'ABCDE'[j]}`, `${n}`]) },
  lost: { text: `一場災難殺死了除 ${M.SURV.length} 之外的所有個體。哪些個體存活是偶然的，與哪些等位基因最好無關。`, facts: s => [['alive', `${M.botAlive(s.c)}`]] },
  young: { text: `族群重新成長到 ${M.BOT_N}，但每個新個體都繼承某個倖存者的等位基因：${letters(lost)} 種已永遠消失。`, facts: () => [["災難前的等位基因", `${M.ALLELES_BEFORE}`], ["災難後的等位基因", `${M.ALLELES_AFTER}`], ...kept.map(j => [`allele ${'ABCDE'[j]}`, pct(M.shareAfter(j))])] },
  forest: { text: "樹葉減緩雨水下落的力道，落葉覆蓋土壤，根系在土中開出通道，所以大部分的水都滲入土中。", facts: () => [['runoff', pct(M.RAIN.runoff.forest)]] },
  cleared: { text: "樹木被砍光後，雨水直接打在裸露的土壤上，封住土壤表面，並順著山坡流下，帶走土壤。", facts: () => [['runoff', pct(M.RAIN.runoff.cleared)]] },
  stream: { text: "溪流接收了逕流：清除林木後，溪水漲得更快，也變得混濁。", facts: () => [] },
  infil: { text: "滲入土壤的水被過濾，再緩慢地釋放到溪流和水井：這是洪水控制與水質淨化，屬於調節服務。", facts: () => [["滲入土中，森林", pct(1 - M.RAIN.runoff.forest)], ["滲入土中，已砍伐", pct(1 - M.RAIN.runoff.cleared)]] },
  runoff: { text: "裸露地面上的逕流侵蝕表土（紅色），並把它帶入溪流。", facts: () => [["逕流，森林", pct(M.RAIN.runoff.forest)], ["逕流，已砍伐", pct(M.RAIN.runoff.cleared)]] },
  optimal: { text: "最適範圍：魚類生長和繁殖最好的條件。", facts: () => [['range', `${T.s1}–${T.s2} °C`]] },
  stress: { text: "生理壓力區：魚能存活，但生長和繁殖較少，所以數量較少。", facts: () => [["冷側", `${T.lo}–${T.s1} °C`], ["暖側", `${T.s2}–${T.hi} °C`]] },
  intol: { text: "不耐受區：超過耐受極限，魚就會死亡。", facts: () => [['below', `${T.lo} °C`], ['above', `${T.hi} °C`]] },
  tcurve: { text: "相對豐度與溫度的關係：在最適範圍內呈平台，經過壓力區逐漸下降，到極限處降為零。", facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ["相對豐度", pct(M.perf(t))]]; } },
  probe: { text: "正在讀取的溫度，從冷到暖再返回掃過。", facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ['zone', M.zone(t)]]; } },
  fish: { text: `一個物種的 ${T.fish} 條魚。大多數位於最適範圍內；壓力區內較少；超過極限的則沒有。`, facts: () => [["在最適範圍內", `${M.FISH_T.filter(t => t >= T.s1 && t <= T.s2).length}`], ["在壓力區內", `${M.FISH_T.filter(t => t < T.s1 || t > T.s2).length}`]] },
  land: { text: `亞洲與阿拉斯加的剖面圖。白令海峽的海底僅比現今的海平面低約 ${-SEA.sill} m。`, facts: () => [["海峽底部", `−${-SEA.sill} m`]] },
  ocean: { text: "海洋：從海洋蒸發、以雪的形式降在陸地上的水儲存在冰原中，所以海平面下降。", facts: s => [["海平面", `${F(M.seaLevel(s.c), 0)} m`]] },
  ice: { text: "陸地上的冰原在冰期期間擴大，並在隨後溫暖的間冰期融化。", facts: s => [["冰川冰的比例", pct(M.iceShare(s.c))]] },
  animals: { text: "陸橋乾燥時越過的動物：一次因自然變化而得以實現的長期遷徙。", facts: s => [["海平面", `${F(M.seaLevel(s.c), 0)} m`], ['bridge', M.bridgeOpen(s.c) ? 'dry' : 'flooded']] },
  gen: { text: `這一代的喙深，${S.N} 隻鳥，以 ${S.bin} mm 為一組。`, facts: s => [['generation', `${M.selStage(s.c).g}`], ['mean', `${F(M.meanAt(M.selStage(s.c).g))} mm`]] },
  starve: { text: "選擇：乾旱時只剩下堅硬的種子，喙最淺的鳥無法咬開它們。", facts: () => [['survive', pct(M.SURVIVE)], ["倖存者的平均值，高於整體", `${F(M.S_DIFF)} mm`]] },
  kids: { text: "倖存者的後代。喙深有一部分可遺傳，所以只朝倖存者的平均值移動一部分。", facts: () => [['heritability', `${S.h2}`], ["每代的移動量", `${F(M.RESP)} mm`]] },
  beak: { text: "一隻鳥的喙，深度與這一代的平均值相同。", facts: s => [['generation', `${M.selStage(s.c).g}`]] },
  rock: { text: "裸露的岩石：沒有土壤，沒有種子。原生演替開始的地方。", facts: () => [] },
  soil: { text: "土壤由風化的岩石和每個階段的遺體累積而成。火災或洪水之後它依然存在，所以次生演替從有土壤開始。", facts: s => [["目前的深度", `成熟的 ${pct(M.soilDepth(tNow(s), sc()) / M.SUCC.soil)}`]] },
  ...Object.fromEntries(M.GROUPS.map(G => [G.key, { text: {
    pioneers: "先驅物種：在裸岩上定殖、使其風化並開始形成土壤的地衣與苔蘚。",
    grasses: "禾草與草本植物：需要一些土壤、生長快速而喜愛陽光的植物。",
    shrubs: "灌木：會遮蔽禾草的木本植物。",
    pines: "松樹等喜陽的樹木：它們在全日照下生長快速，但自己的幼苗無法在它們的樹蔭下生長。",
    hardwoods: "耐陰的樹木，如橡樹、楓樹和山毛櫸：它們的幼苗在林冠下生長，所以能作為成熟的森林持續存在。",
  }[G.key], facts: s => [['abundance', pct(M.groupOn(G, tNow(s), sc()))]] }])),
  burn: { text: "火災：它殺死植物，但留下土壤、種子和根，所以群落以次生演替重新生長。", facts: () => sec() },
  curves: { text: "總生物量（黑色）隨演替而上升。物種豐富度（藍色）在數個階段重疊之處達到高峰。", facts: s => [['stage', M.stageName(tNow(s), sc())], ['biomass', pct(M.biomass(tNow(s), sc()))]] },
};
