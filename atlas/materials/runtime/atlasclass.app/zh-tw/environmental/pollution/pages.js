// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 292.4, 8,776
const pct = x => `${Math.round(x * 100)}%`;
const S = M.SAG, W = M.WETLAND, G = M.GULF, T = M.TEST, D = M.DR;
const ppm = i => +M.ppm(i).toPrecision(2);
const mst = n => M.MSW.find(r => r[0] === n)[1];
const st = key => M.STAGES.find(s => s.key === key).bod;

export const PAGES = [
  {
    kicker: "第 8 章", title: "水域與陸地污染", sub: "我們釋放了什麼、它去了哪裡、它造成什麼影響",
    body: `
      <p class="lede">汙染是人類釋放的、會傷害生物或牠們居住場所的任何物質或能量。本章追蹤它進入水中、落在陸地上，再進入食物網和我們體內。</p>
      <p>圖中的金字塔是湖中的一個模型食物鏈。浮游植物帶有 ${ppm(0)} ppm（百萬分率）的持久性毒素。上面每一個階層所含的生物質量只有下一層的十分之一，但幾乎保留了牠所吃下的全部毒素。在這個模型中，濃度每上一階就上升 ${M.FACTOR} 倍，到頂端食魚的鳥體內達到 ${ppm(3)} ppm。</p>
      <p>本章從汙染從哪裡來、它對河流、濕地、湖泊與海岸造成什麼影響開始。接著談到作為荷爾蒙作用、持續存在數十年，或沿食物鏈濃縮的化學物質。然後是我們製造的廢棄物以及如何處理它：掩埋場、回收、汙水處理廠。最後談如何衡量毒性，以及汙染與病原體如何影響人類健康。</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 22, el: 14, dist: 45 }, lit: 'toxin', look: {}, scene: 'biomag',
    fig: "沿食物鏈往上的毒素",
  },
  {
    kicker: '8.1', title: "汙染的來源", sub: "點源與非點源",
    body: `
      <p class="lede">污染物到達水體或陸地,不是來自一個可以指出的地方,就是來自散布在整片地景上的許多地方。</p>
      <p><b>點源</b>是單一、可辨識的來源:工廠的排放管、污水處理廠的排放口、煙囪。圖中它是紅色的煙流,全部從一根管子離開。</p>
      <p><b>非點源</b>是分散的:污染來自廣大的區域,沒有單一的進入地點。雨水把肥料、糞肥與農藥從農田沖走,也把油污、融雪鹽、寵物排泄物與垃圾從街道和草坪沖走。營建工地的裸露土壤隨泥沙流失。圖中藍色的逕流沿著整片農田一路滲入。</p>
      <p><b>為什麼重要。</b>點源容易找到、測量與管制。根據美國《清潔水法》(1972),任何從點源排放到地表水的人,都需要許可證來限制其可排放的物質。非點源污染較難追蹤與控制,所以它現在是美國河川與湖泊受污染的較大原因。改變土地利用可以減少它:沿溪流設置植物緩衝帶、減少肥料、覆蓋作物,以及透水鋪面。</p>`,
    cam: { target: [ST.sources + 0.6, 0, 0.6], az: 18, el: 40, dist: 36 }, lit: 'pipe', look: {}, scene: 'sources',
    fig: "點源與非點源",
  },
  {
    kicker: '8.2', title: "人類對生態系的衝擊", sub: "耐受性、石油、泥沙、金屬與氧下垂",
    body: `
      <p class="lede">每個生物對某種污染物都有一個<b>耐受範圍</b>。超出最適範圍時,它承受壓力:生長減少、繁殖減少,超出極限就會死亡。</p>
      <p><b>氧下垂曲線</b>繪出溶氧(DO)與有機廢物來源(如污水排放口)下游距離的關係。分解廢物的微生物消耗氧氣;廢物的<b>生化需氧量</b>(BOD)就是它們將消耗的氧氣量。在排放口下游,氧氣被消耗的速度快於空氣補充的速度,DO 就下垂。隨著廢物被用盡,從空氣溶入的氧氣又占上風,河流便恢復。</p>
      <p><b>圖</b>是一條模型河流。在排放口,BOD 跳升到 ${S.L0} mg/L。氧氣在下游約 ${Math.round(M.SAG_XC)} km 處降到最低的 ${F(M.SAG_MIN)} mg/L,並從約 ${Math.round(M.SAG_LOW[0])} km 到 ${Math.round(M.SAG_LOW[1])} km 一直低於 ${M.FISH_MIN} mg/L(許多魚在此濃度下受到壓力)。魚在這一段離開或死亡;耐受力強的蠕蟲與細菌則興盛。</p>
      <p><b>其他衝擊。</b></p>
      <ul>
        <li><b>珊瑚礁</b>受到海洋暖化、泥沙逕流與破壞性漁法的損害。</li>
        <li><b>漏油事件</b>,如深水地平線(墨西哥灣,2010),以有毒的碳氫化合物以及塗覆鳥類羽毛與哺乳動物皮毛的方式殺死海洋生物。被沖上岸的油會損害漁業與觀光。</li>
        <li><b>死亡區</b>是海洋中由養分污染造成的低氧區域(8.5)。</li>
        <li>來自採礦、工業與燃燒化石燃料的<b>重金屬</b>可進入地下水與飲用水。燃煤會釋放<b>汞</b>,並沉降到水中。</li>
        <li>水中的<b>垃圾</b>會噎住並堵塞動物的腸道,也把有毒物質帶進食物鏈。</li>
        <li><b>泥沙</b>使水混濁,減少到達生產者的光線,也讓以視覺獵食的掠食者看不到獵物。沉降時,它還會悶死魚卵。</li>
      </ul>`,
    cam: { target: [ST.sag - 0.5, -0.2, 0], az: -6, el: 4, dist: 33 }, lit: 'docurve', look: {}, scene: 'sag',
    fig: "氧下垂曲線",
  },
  {
    kicker: '8.3', title: "內分泌干擾物", sub: "冒充荷爾蒙的化學物質",
    body: `
      <p class="lede">內分泌系統利用荷爾蒙控制生長、發育與生殖:荷爾蒙是作用於具有相符受體的細胞上的化學訊號。<b>內分泌干擾物</b>是干擾該系統的化學物質。</p>
      <p><b>圖解。</b>細胞只有在荷爾蒙(藍色)與牠的受體結合時才會回應;結合的受體會開啟基因。<b>類似物</b>(紅色)的形狀與荷爾蒙相近,足以與同一個受體結合,所以在身體並未要求時就啟動了反應。其他干擾物會<b>阻斷</b>受體,使真正的荷爾蒙無法作用,或改變身體製造或分解荷爾蒙的量。</p>
      <p><b>影響。</b>由於荷爾蒙引導發育,在錯誤的時間接觸小劑量也可能造成大影響。內分泌干擾物與先天缺陷、發育障礙,以及魚類與其他野生動物的性別失衡有關:在污水排放口與農業逕流下游,已發現睪丸中有卵細胞的雄魚。</p>
      <p><b>例子</b>包括除草劑草脅隆(atrazine)、殺蟲劑 DDT、多氯聯苯(PCB)、某些塑膠中的雙酚 A(BPA)、使塑膠變軟的鄰苯二甲酸酯,以及來自避孕藥、通過污水處理進入河流的合成雌激素。</p>`,
    cam: { target: [ST.endo, 0.4, 0], az: 0, el: 8, dist: 28 }, lit: 'mimic', look: {}, scene: 'endo',
    fig: "一種荷爾蒙及其類似物",
  },
  {
    kicker: '8.4', title: "人類對濕地與紅樹林的衝擊", sub: "我們排乾而失去的服務",
    body: `
      <p class="lede">濕地是一年中至少有一段時間被水浸透的土地:沼澤、濕原、泥沼。紅樹林是耐鹽的樹木,在熱帶海岸形成森林。</p>
      <p><b>生態系服務。</b>濕地淨化水質:植物與沉積物攔截污染物與養分,並減緩水流使泥沙沉降。它們儲存洪水並緩慢釋放,補注地下水,並為魚類、鳥類與無脊椎動物提供棲地與育幼場。紅樹林保護海岸免受風暴潮與侵蝕,其糾結的根系庇護幼魚。</p>
      <p><b>圖解。</b>一個暴潮浪穿過 ${M.WAVE.belt} m 的紅樹林。支柱根拖慢流動的水,在這個模型中,波浪到達海岸時只剩原本高度的 ${pct(M.WAVE.keep)}。在 ${M.WAVE.belt} m 的紅樹林上測得的減幅範圍從約 13% 到 66%。</p>
      <p><b>威脅。</b>濕地與紅樹林被排乾、填平以供商業開發與農場使用,被清除用來建蝦池,被水壩淹沒或截斷水源,並因過度捕撈以及來自農業逕流與工業的污染物而劣化。</p>
      <p><b>損失。</b>美國本土 48 州在 1780 年代約有 ${W.before} 百萬英畝的濕地,在 1980 年代約有 ${W.after} 百萬英畝:</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{${W.after} - ${W.before}}{${W.before}} \times 100 = -${Math.round(M.WETLAND_LOSS * 100)}\%`)}</div>`,
    cam: { target: [ST.wet + 1.2, 0.3, 0], az: 8, el: 12, dist: 38 }, lit: 'wave', look: {}, scene: 'wet',
    fig: "紅樹林減弱暴潮浪",
  },
  {
    kicker: '8.5', title: "優養化", sub: "水中的養分太多",
    body: `
      <p class="lede">優養化是指水中養分(主要是氮和磷)增多,導致藻類失控地生長,然後使水缺氧。</p>
      <p><b>過程</b>,如圖中一年的演變:</p>
      <ol>
        <li>逕流把肥料、糞肥(包括來自飼養場的)與污水中的硝酸鹽和磷酸鹽帶入水中。</li>
        <li>藻類不再受養分限制,大量繁殖。藻華遮蔽了扎根在下方的植物,使它們死亡。</li>
        <li>藻類死亡並下沉。細菌以有氧呼吸分解它們,耗盡溶氧。</li>
        <li>深水區變得<b>缺氧</b>(氧氣低於 ${M.EUTRO.hypoxic} mg/L)。魚離開或死亡;蛤等無法移動的動物則會死亡。在模型中,底層水的氧氣從 ${M.EUTRO.DOtop} 降到 ${F(M.EUTRO.DOlow)} mg/L。</li>
        <li>秋天,降溫與風暴使水混合,氧氣回來,直到下一個春天。</li>
      </ol>
      <p><b>貧養</b>的水養分少、氧氣多,通常清澈而深。<b>優養</b>的水養分豐富、因藻類而混濁,深處的氧氣很低。湖泊在數個世紀中會自然變得優養;人類的養分污染(<b>人為優養化</b>)則在數年內就造成這種情況。</p>
      <p><b>死亡區。</b>沿密西西比河帶下的養分,每年夏天都在墨西哥灣造成一個死亡區。2017 年它的面積為 ${k(G.y2017)} 平方英里,約 ${k(Math.round(G.y2017 * G.km2PerMi2 / 100) * 100)} km²,是有紀錄以來最大;聯邦與州政府工作小組設定的目標是 ${k(G.goal)} 平方英里。</p>
      <p><b>解決辦法:</b>減少並在適當時機施肥、設置緩衝帶並恢復能攔截養分的濕地、管理糞肥,以及去除氮和磷的污水處理廠(8.11)。</p>`,
    cam: { target: [ST.eutro - 0.8, -1.1, 0], az: 12, el: 16, dist: 35 }, lit: 'algae', look: {}, scene: 'eutro',
    fig: "一座湖泊的一年",
  },
  {
    kicker: '8.6', title: "熱污染", sub: "作為污染物的熱",
    body: `
      <p class="lede">熱污染是釋放到水中的熱,使水溫升高到足以危害生活其中的生物。</p>
      <p>發電廠與工廠從河川、湖泊和海洋取水來冷卻設備,再以較暖的狀態排回。沿溪砍除遮蔭的樹木,以及來自炙熱鋪面的逕流,也會使水變暖。</p>
      <p><b>暖水所含的氧氣較少。</b>圖中繪出淡水在每個溫度下所能含的最大氧氣量:</p>
      <table class="data">
        <tr><th>°C</th>${M.DO_TABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>O<sub>2</sub>(mg/L)</th>${M.DO_TABLE.map(([, d]) => `<td>${F(d)}</td>`).join('')}</tr>
      </table>
      <p>電廠上游 ${M.THERMAL.up} °C 的水可含 ${F(M.doSat(M.THERMAL.up))} mg/L;排放口下方 ${M.THERMAL.out} °C 的水只能含 ${F(M.doSat(M.THERMAL.out))} mg/L,少了 ${F(M.DROP)} mg/L。</p>
      <p>同時,較暖的水提高魚類與其他外溫動物的代謝率,使牠們在可得氧氣變少的時候,反而需要更多氧氣。溫度的突然改變可以直接致死:這叫做<b>熱衝擊</b>。</p>
      <p><b>解決辦法。</b>冷卻塔與冷卻池讓水在排回之前把熱散失到空氣中。</p>`,
    cam: { target: [ST.thermal + 0.2, -0.2, 0], az: -6, el: 4, dist: 32 }, lit: 'warm', look: {}, scene: 'thermal',
    fig: "氧的溶解度與溫度",
  },
  {
    kicker: '8.7', title: "持久性有機污染物", sub: "POP:被設計成持久,而它們也確實如此",
    body: `
      <p class="lede">持久性有機污染物(POP)是人工合成、以碳為基礎的化學物質,在環境中不易分解。</p>
      <p><b>什麼構成 POP。</b></p>
      <ul>
        <li><b>持久性:</b>它們抵抗光、化學反應與微生物的分解,可存留數年或數十年。</li>
        <li><b>脂溶性:</b>它們溶於脂肪與油,而不是水,所以儲存在動物的脂肪組織中而不是被排出,並在食物網中累積(8.8)。</li>
        <li><b>移動性:</b>它們隨風和水遠距離傳播。</li>
      </ul>
      <p><b>圖解。</b>有些 POP 在溫暖的地方蒸發,被風帶走,並在較冷的地方凝結。它們再次蒸發、再次跳躍,最終到達不再蒸發的寒冷地區。這就是為什麼 POP 會在北極累積,遠離它們被使用的地方,存在海豹、鯨魚與北極熊的脂肪中,以及吃牠們的人類體內。</p>
      <p><b>例子:</b>殺蟲劑 DDT;曾用於電氣設備的 PCB;以及燃燒某些廢物產生的副產品戴奧辛。POP 與癌症、神經系統與免疫系統受損,以及內分泌干擾有關(8.3)。</p>
      <p>《<b>斯德哥爾摩公約</b>》(${M.STOCKHOLM.signed}年簽署,${M.STOCKHOLM.force}年生效)在全世界禁止或限制 POP。它從 ${M.STOCKHOLM.first} 開始,之後又增加了更多。在其他方法都無效的地方,DDT 仍然被允許用於室內噴灑以對付瘧蚊。</p>`,
    cam: { target: [ST.pops, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'popmol', look: {}, scene: 'pops',
    fig: "持久性污染物跳躍到北極",
  },
  {
    kicker: '8.8', title: "生物累積與生物放大", sub: "濃度沿食物鏈成倍增加",
    body: `
      <p class="lede"><b>生物累積</b>是指一種物質在單一生物的一生中累積,當它攝取該物質的速度快於排除的速度時發生。<b>生物放大</b>是指濃度從一個營養階層到下一個營養階層的上升。</p>
      <p>兩者都需要持久而且脂溶性的物質,如 8.7 的 POP 和甲基汞。生物把它儲存在脂肪中。捕食者一生中吃許多獵物,並保留所有獵物中的毒素,但那些食物中的大部分能量以熱的形式散失(10% 定律)。所以毒素最終集中在少得多的身體質量中,濃度因此上升。</p>
      <p><b>圖</b>(假設數字)。每個立方體的體積是下一層的十分之一,卻含有同樣量的毒素(紅色),所以濃度在每個階層都乘以 ${M.FACTOR}:</p>
      <table class="data">
        <tr><th>階層</th><th>毒素(ppm)</th></tr>
        ${M.CHAIN.map((v, i) => `<tr><td>${v.name}</td><td>${ppm(i)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`${ppm(0)} \times ${M.FACTOR}^{3} = ${ppm(3)}\ \text{ppm}`)}</div>
      <p><b>實際數據。</b>1960 年代,在長島的一處河口,DDT 在水中約為 ${M.WOODWELL.water} ppm,在浮游生物中為 ${M.WOODWELL.plankton} ppm,在鸕鶿和秋沙鴨等食魚鳥類中則達到數十 ppm。</p>
      <p><b>影響。</b>DDT 使白頭海雕、魚鷹、遊隼和褐鵜鶘的蛋殼變得很薄,以致在親鳥身下破裂,牠們的族群因而崩潰。1972 年美國禁用 DDT 後,牠們恢復了。汞也會生物放大,所以劍旗魚、鯊魚和大西洋馬加鰆等體型大、壽命長的掠食性魚類含量最高,建議孕婦避免食用。</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 16, el: 12, dist: 44 }, lit: 'eaten', look: {}, scene: 'biomag',
    fig: "一座生物放大金字塔",
  },
  {
    kicker: '8.9', title: "固體廢棄物處置", sub: "掩埋場、焚化爐,以及它們的洩漏物",
    body: `
      <p class="lede">都市固體廢棄物(MSW)是來自住家、學校與企業的垃圾:紙、食物、庭園修剪物、塑膠、金屬、玻璃。2018 年,美國產生了 ${M.MSW_TOTAL} 百萬噸,約每人每天 ${F(M.LB_PER_DAY)} 磅,其中 ${pct(mst("掩埋") / M.MSW_TOTAL)} 進了掩埋場。</p>
      <p><b>衛生掩埋場</b>(如圖)的建造是為了讓廢棄物遠離水和空氣:</p>
      <ul>
        <li>由壓實的黏土與塑膠布構成的底部<b>襯墊</b>,使液體無法到達地下水;</li>
        <li>由碎石中的管線組成的<b>滲出水收集系統</b>。<b>滲出水</b>是浸透廢棄物並帶走其污染物的雨水與液體。它被抽出並處理;</li>
        <li>壓實廢棄物的<b>單元</b>,每天用土壤覆蓋,以防臭味、害蟲與垃圾被風吹散;</li>
        <li>收集<b>甲烷</b>的<b>氣體井</b>,甲烷是細菌在沒有氧氣的情況下分解廢棄物所產生的。甲烷是強效的溫室氣體,也可能爆炸;收集後,它被燃燒或用來發電;</li>
        <li>掩埋場填滿後,覆上黏土與土壤的<b>封蓋</b>。</li>
      </ul>
      <p><b>問題。</b>襯墊可能洩漏,讓滲出水進入地下水。被掩埋的廢棄物因為乾燥又缺氧,分解得非常緩慢:從舊掩埋場挖出的報紙仍然可以閱讀。掩埋場通常設在低收入社區附近。</p>
      <p><b>焚化</b>燃燒廢棄物,使其體積縮減約 80 到 90%,並產生可用來發電的熱。它會釋放空氣污染物,並留下有毒的灰燼,而這些灰燼本身還必須被掩埋。</p>
      <p><b>電子廢棄物</b>(舊手機與電腦)含有鉛、鎘和汞,可能在掩埋場中滲出。到達海洋的塑膠會聚集在太平洋垃圾帶等海洋環流中。</p>`,
    cam: { target: [ST.landfill, -1.6, 0], az: 8, el: 10, dist: 38 }, lit: 'methane', look: {}, scene: 'landfill',
    fig: "衛生掩埋場的剖面",
  },
  {
    kicker: '8.10', title: "廢棄物減量方法", sub: "減量、再使用、回收、堆肥",
    body: `
      <p class="lede">最好的廢棄物是從未產生的廢棄物。優先順序是<b>減量</b>,其次是<b>再使用</b>,再其次是<b>回收</b>。</p>
      <p><b>減量</b>是指少用:減少包裝、耐用的產品、只買需要的東西。<b>再使用</b>是指把東西原樣再次使用,像可重複填充的瓶子。兩者都節省了製造新東西所需的能量與材料。</p>
      <p><b>回收</b>是把廢棄物變成新產品的原料。它節省資源與能量:回收鋁比用礦石製鋁少用約 ${pct(M.ALUMINUM_SAVED)} 的能量。但收集、分類與再加工也要用能量,回收材料的品質常常較低,而且回收只有在該材料有市場的地方才行得通。</p>
      <p><b>堆肥</b>讓微生物在有氧條件下把廚餘與庭園廢棄物分解成土壤改良劑,而不是掩埋場的甲烷。廚餘與庭園廢棄物合計約占美國 MSW 的三分之一。</p>
      <p><b>電子廢棄物</b>可以被拆解,以回收金、銅和其他金屬,並讓重金屬遠離掩埋場。</p>
      <p><b>圖解。</b>2018 年美國 MSW 的去向(百萬噸):</p>
      <table class="data">
        ${M.MSW.map(([n, t]) => `<tr><td>${n}</td><td>${t}</td><td>${F(100 * t / M.MSW_TOTAL)}%</td></tr>`).join('')}
        <tr><th>總計</th><th>${M.MSW_TOTAL}</th><th>100%</th></tr>
      </table>
      <p><b>掩埋場的減害。</b>掩埋場產生的甲烷可以被收集並燃燒發電,而封閉的掩埋場在覆蓋後,可以變成公園與高爾夫球場。</p>`,
    cam: { target: [ST.msw - 0.3, -0.3, 0], az: -6, el: 4, dist: 30 }, lit: 'landfillbar', look: {}, scene: 'msw',
    fig: "2018 年美國廢棄物的去向",
  },
  {
    kicker: '8.11', title: "污水處理", sub: "初級、二級、三級",
    body: `
      <p class="lede">污水處理在廢水排回河川、湖泊或海洋之前,去除其中的固體、有機物、養分與病原體。</p>
      <ol>
        <li><b>初級處理</b>是物理性的。濾網攔住大型物體;然後水在槽中靜置,固體沉降成<b>污泥</b>,油脂則浮起而被撈除。</li>
        <li><b>二級處理</b>是生物性的。空氣被打入水中,好氧細菌吃掉溶解的有機物。然後細菌在第二個槽中沉降。</li>
        <li><b>三級處理</b>使用生態或化學程序,如人工濕地或化學藥劑,去除剩餘的物質,尤其是會造成優養化的氮和磷。</li>
        <li>使用氯、紫外線或臭氧進行<b>消毒</b>,在水排放之前殺死病原體。</li>
      </ol>
      <p><b>圖</b>追蹤水的 BOD(8.2)通過一座典型處理廠的變化:原水 ${M.RAW_BOD} mg/L,初級沉澱後 ${st('primary')} mg/L,二級處理後 ${st('secondary')} mg/L。去除率為</p>
      <div class="eq">${tex(String.raw`\frac{${M.RAW_BOD} - ${st('secondary')}}{${M.RAW_BOD}} \times 100 = ${Math.round(100 * (M.RAW_BOD - st('secondary')) / M.RAW_BOD)}\%`)}</div>
      <p>美國的處理廠必須至少達到二級處理:每月平均 BOD 不超過 ${M.SEC_STD.bod} mg/L,且至少去除 ${pct(M.SEC_STD.removal)}。</p>
      <p><b>污泥</b>由細菌消化,產生可作為處理廠燃料的甲烷。之後它被掩埋、焚燒,或在夠乾淨時作為肥料撒在田裡。<b>問題:</b>下大雨時,下水道同時輸送雨水的老舊城市會發生溢流,把未處理的污水送入河中。處理也無法去除所有的藥物與其他化學物質。</p>`,
    cam: { target: [ST.sewage + 0.8, 0, 0], az: 0, el: 26, dist: 58 }, lit: 'organic', look: {}, scene: 'sewage',
    fig: "一座污水處理廠",
  },
  {
    kicker: '8.12', title: "致死劑量 50%(LD50)", sub: "殺死一半的劑量",
    body: `
      <p class="lede">LD50 是殺死 50% 試驗族群的化學物質劑量。它是衡量某種物質急性毒性的標準指標。</p>
      <p>它以每公斤體重給出,通常以每公斤毫克(mg/kg)表示,以便在不同體型的動物之間比較。<b>LD50 越低,化學物質的毒性越強</b>:較少的量就能致死。</p>
      <p><b>圖</b>(一種假設的農藥)。五組各 ${T.n} 隻大鼠,給予 ${T.doses[0]} 到 ${k(T.doses[T.doses.length - 1])} mg/kg 的劑量,14 天後計算死亡數:</p>
      <table class="data">
        <tr><th>劑量(mg/kg)</th>${T.doses.map(d => `<td>${k(d)}</td>`).join('')}</tr>
        <tr><th>死亡數</th>${T.deaths.map(d => `<td>${d}</td>`).join('')}</tr>
        <tr><th>死亡 %</th>${T.deaths.map(d => `<td>${Math.round(100 * d / T.n)}</td>`).join('')}</tr>
      </table>
      <p>一半的大鼠在 ${M.LD50_TEST} mg/kg 時死亡:這就是 LD50。</p>
      <p><b>大鼠的一些口服 LD50:</b></p>
      <table class="data">
        ${M.LD50S.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)} mg/kg</td></tr>`).join('')}
      </table>
      <p><b>換算。</b>對於敏感度相同的 70 kg 動物,咖啡因的 LD50 將是</p>
      <div class="eq">${tex(String.raw`${M.LD50S[2][1]}\ \tfrac{\text{mg}}{\text{kg}} \times 70\ \text{kg} = ${k(M.LD50S[2][1] * 70)}\ \text{mg} \approx ${F(M.LD50S[2][1] * 70 / 1000)}\ \text{g}`)}</div>
      <p>將動物的結果應用於人類並不確定,因為不同物種吸收與分解化學物質的方式各不相同。倫理禁止在人類身上做這類試驗,所以毒理學家依靠動物試驗、細胞培養以及意外暴露的數據。</p>`,
    cam: { target: [ST.ld50 + 0.8, -0.7, 0.4], az: -4, el: 16, dist: 33 }, lit: 'deaths', look: {}, scene: 'ld50',
    fig: "一次 LD50 試驗",
  },
  {
    kicker: '8.13', title: "劑量反應曲線", sub: "效應如何隨劑量增加",
    body: `
      <p class="lede">劑量反應曲線描述隨著劑量上升,化學物質對生物的影響,或族群中的死亡率。</p>
      <p>以劑量的對數作圖時,曲線呈 S 形。在低劑量時測不到任何效應;效應首次出現的劑量是<b>閾值</b>。之後反應急遽上升,並在幾乎所有個體都有反應時趨於平緩。</p>
      <p><b>解讀圖</b>(一種假設的藥物):</p>
      <ul>
        <li><b>ED50</b>(有效劑量 50%)是族群中一半出現預期效應的劑量:${D.ED50} mg/kg(藍色);</li>
        <li><b>LD50</b> 是一半死亡之處:${D.LD50} mg/kg(紅色);</li>
        <li>低於約 ${Math.round(M.LETHAL_1)} mg/kg 時,死亡的少於 1%:這是致死閾值。</li>
      </ul>
      <p>兩條曲線之間的差距越大,藥物越安全。一種衡量方式是治療指數:</p>
      <div class="eq">${tex(String.raw`\frac{\text{LD}_{50}}{\text{ED}_{50}} = \frac{${D.LD50}}{${D.ED50}} = ${M.TI}`)}</div>
      <p>LD50 衡量的是單次大劑量造成的<b>急性</b>毒性。小劑量長期累積造成的<b>慢性</b>效應,如癌症或器官損傷,則需要其他研究。</p>
      <p>劑量反應數據也用來訂定安全限值。主管機關找出在動物身上沒有觀察到效應的最高劑量,再除以安全係數(通常是 100),以考慮物種之間與人與人之間的差異。</p>`,
    cam: { target: [ST.dose, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'ldcurve', look: {}, scene: 'dose',
    fig: "劑量反應曲線",
  },
  {
    kicker: '8.14', title: "污染與人體健康", sub: "暴露、因與果",
    body: `
      <p class="lede">要確立污染物與人類健康問題之間的因果關係可能很困難,因為人們同時暴露於許多化學物質與污染物。</p>
      <p><b>為什麼困難。</b>影響可能在暴露數十年後才出現。飲食、吸菸、基因與收入也會影響健康。兩種化學物質一起作用造成的傷害,可能超過各自單獨造成的傷害總和(<b>協同作用</b>)。而刻意讓人暴露的實驗是不合倫理的,所以科學家依靠<b>流行病學</b>:比較暴露較多與較少的族群的健康。</p>
      <p><b>暴露途徑</b>(如圖):吸入(紅色)、隨水和食物吞下(藍色),以及經由皮膚吸收(灰色)。</p>
      <ul>
        <li><b>痢疾</b>是一種造成嚴重腹瀉的腸道感染,由溪流與河川中未經處理的污水引起。</li>
        <li><b>間皮瘤</b>是肺部與胸腔內襯的癌症,主要由吸入曾用於隔熱與建材的<b>石綿</b>纖維所引起。</li>
        <li>來自光化學煙霧的<b>對流層臭氧</b>刺激呼吸道、降低肺功能,並使氣喘惡化。</li>
        <li><b>鉛</b>損害神經系統,對兒童尤其如此。在密西根州弗林特,2014 年水源的改變腐蝕了舊的鉛管。</li>
        <li>來自一家化工廠的<b>汞</b>,毒害了 1950 年代吃日本水俣灣魚類的人。</li>
      </ul>`,
    cam: { target: [ST.health, -0.2, 0], az: 0, el: 6, dist: 23 }, lit: 'inhaled', look: {}, scene: 'health',
    fig: "暴露途徑",
  },
  {
    kicker: '8.15', title: "病原體與傳染病", sub: "生物性的病因,以及它們如何傳播",
    body: `
      <p class="lede">病原體是引起疾病的生物或病毒。病原體會適應,利用新的機會感染並在人類族群中傳播。</p>
      <p><b>它們在哪裡傳播。</b>特定的病原體可出現在許多環境中,無論衛生條件看起來如何。貧困、低收入的地區往往缺乏安全的廢物處理,飲用水也受到污染,這有助於傳染病傳播。隨著氣候變遷使溫暖的熱帶型氣候帶向北和向南擴張,由蚊子等<b>病媒</b>攜帶的疾病也隨之擴散。</p>
      <p><b>圖解。</b>瘧疾是由寄生蟲瘧原蟲(<i>Plasmodium</i>)引起的,由瘧蚊(<i>Anopheles</i>)在人與人之間傳播。蚊子叮咬受感染的人時吸入寄生蟲,並在下一次叮咬時傳給別人。2022 年約有 ${Math.round(M.MALARIA.cases / 1e6)} 百萬病例和 ${k(M.MALARIA.deaths)} 人死亡,其中 ${pct(M.MALARIA.africa)} 的病例在非洲,大部分在撒哈拉以南非洲。</p>
      <table class="data">
        <tr><th>疾病</th><th>病因</th><th>如何傳播</th></tr>
        <tr><td>鼠疫</td><td>細菌</td><td>受感染跳蚤的叮咬;接觸受感染的體液或組織</td></tr>
        <tr><td>結核病</td><td>細菌</td><td>咳到空氣中;攻擊肺部</td></tr>
        <tr><td>瘧疾</td><td>寄生蟲</td><td>受感染蚊子的叮咬</td></tr>
        <tr><td>西尼羅病毒</td><td>病毒</td><td>受感染蚊子的叮咬</td></tr>
        <tr><td>SARS</td><td>病毒</td><td>吸入空氣中的飛沫;一種肺炎</td></tr>
        <tr><td>MERS</td><td>病毒</td><td>從動物(駱駝)傳給人類;呼吸道</td></tr>
        <tr><td>茲卡病毒</td><td>病毒</td><td>受感染蚊子的叮咬;也可經性接觸傳播</td></tr>
        <tr><td>霍亂</td><td>細菌</td><td>受污水污染的水</td></tr>
      </table>`,
    cam: { target: [ST.vector, -0.4, 0], az: 0, el: 8, dist: 25 }, lit: 'parasites', look: {}, scene: 'vector',
    fig: "一隻帶有瘧疾的蚊子",
  },
];

const wv = s => M.waveAt(s.c);
const bn = s => M.boundNow(s.c);
export const PLATES = {
  // 8.1
  river: { text: "河流會把進入的一切帶往下游,所以一處的污染會影響其下的每一個地方。", facts: () => [] },
  banks: { text: "兩岸的土地:對岸是一座工廠,近岸是農田。", facts: () => [] },
  factory: { text: "一座在製程中用水的工廠。它排放的東西從一根管子離開。", facts: () => [] },
  pipe: { text: "點源:污染進入的單一可辨識地點。容易採樣,而且依據《清潔水法》,它需要許可證來限制可排放的物質。", facts: () => [] },
  fields: { text: "肥料、糞肥與農藥散布在整片田地上。沒有單一的地方把它們帶入河中。", facts: () => [] },
  plume: { text: "從管子排出的排放物,往下游移動時擴散並被稀釋。", facts: () => [] },
  runoff: { text: "非點源:雨水把污染物從廣大的區域沖走,沿著整條河岸進入河中。", facts: () => [] },
  // 8.2
  docurve: { text: "排放口下游的溶氧。在微生物耗氧的速度快於空氣溶入速度之處下垂,然後恢復。", facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['DO', `${F(M.DO(x))} mg/L`], ['lowest', `${Math.round(M.SAG_XC)} km 處 ${F(M.SAG_MIN)} mg/L`]]; } },
  bodcurve: { text: "生化需氧量:微生物分解廢物所要消耗的氧氣。它在排放口最高,並隨著廢物被消耗而下降。", facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['BOD', `${F(M.bod(x))} mg/L`]]; } },
  outfall: { text: "污水排放口,一個點源。上游的河水是乾淨的;排放口以下,BOD 躍升。", facts: () => [["上游的 BOD", `${S.Lup} mg/L`], ["混合後的 BOD", `${S.L0} mg/L`]] },
  fishline: { text: `${M.FISH_MIN} mg/L:低於這個濃度時,許多魚受到壓力。氧下垂使河流在數十公里內都低於這條線。`, facts: () => [["低於這條線", `${Math.round(M.SAG_LOW[0])}–${Math.round(M.SAG_LOW[1])} km`]] },
  // 8.3
  cell: { text: "一個標的細胞。只有具有某種荷爾蒙受體的細胞才會對它產生反應。", facts: s => [['receptors', `${M.ENDO.receptors}`], ["現已結合", `${bn(s).hormone + bn(s).mimic}`]] },
  nucleus: { text: "抓住荷爾蒙的受體,在這裡開啟或關閉特定的基因。", facts: () => [] },
  receptors: { text: "每個受體只適合一種形狀的分子。形狀與荷爾蒙夠像的類似物也適合。", facts: s => [["結合荷爾蒙", `${bn(s).hormone}`], ["結合類似物", `${bn(s).mimic}`]] },
  hormone: { text: "天然荷爾蒙,由身體在適當的時間以適當的量製造。", facts: () => [] },
  mimic: { text: "作為類似物的內分泌干擾物:它與受體結合,在身體並未要求時啟動反應。", facts: s => [["現已結合", `${bn(s).mimic}`]] },
  signal: { text: "反應:基因被開啟。荷爾蒙引導生長、發育與生殖,所以在錯誤的時間發出錯誤的訊號,可能造成先天缺陷或改變性發育。", facts: () => [] },
  // 8.4
  shore: { text: "海岸後方的家園與農場,由紅樹林保護而免受風暴浪與侵蝕。", facts: () => [] },
  sea: { text: "沿海淺水。", facts: () => [] },
  mangroves: { text: "紅樹林:耐鹽的樹木。除了保護海岸之外,它們還攔截泥沙、過濾污染物,並庇護幼魚。", facts: () => [["森林寬度", `${M.WAVE.belt} m`]] },
  roots: { text: "支柱根向下彎曲插入泥中。它們糾結的根系拖慢流動的水,吸走波浪的能量。", facts: () => [] },
  wave: { text: `一個暴潮浪。在這個模型中,它在森林裡穩定地降低高度,走了 ${M.WAVE.belt} m 後只剩 ${pct(M.WAVE.keep)} 的高度。`, facts: s => { const w = wv(s); return [["進入森林", w.d < 0 ? "仍在海上" : `${Math.round(Math.min(w.d, M.WAVE.belt))} m`], ['height', `${F(w.H, 2)} m`]]; } },
  // 8.5
  lake: { text: "一座湖:上方是受光照的表層水,下方是冷的深水,只能靠混合獲得氧氣。", facts: s => [["底層氧氣", `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  field: { text: "施肥的農地。春雨把硝酸鹽和磷酸鹽沖入湖中。", facts: () => [] },
  nutrients: { text: "硝酸鹽和磷酸鹽。它們在水中通常很稀少,限制了藻類能生長的量;加入後,藻類就能大量繁殖。", facts: () => [] },
  algae: { text: "藻華。它遮蔽下方的植物,死亡時還會餵養耗盡氧氣的分解者。", facts: s => [['bloom', pct(M.bloom(M.eutroU(s.c)))]] },
  decay: { text: "死亡的藻類下沉。分解它們的細菌在有氧呼吸中耗氧,速度快於深水中的混合所能補充的速度。", facts: () => [] },
  oxygen: { text: `溶氧。低於 ${M.EUTRO.hypoxic} mg/L 時,水處於缺氧狀態,大多數動物無法生存。`, facts: s => [["底層水", `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  fishes: { text: "魚如果能,就會游離缺氧的水;被困住的則死亡,造成魚群暴斃。", facts: () => [] },
  // 8.6
  sat: { text: "海平面的淡水在不同溫度下所能含的最大氧氣量。水越暖,所含越少。", facts: () => M.DO_TABLE.filter((_, i) => i % 2 === 0).map(([t, d]) => [`${t} °C`, `${F(d)} mg/L`]) },
  warm: { text: "被發電廠冷卻水加熱的河水。", facts: s => { const t = M.thermT(s.c); return [['temperature', `${F(t)} °C`], ["可以含有", `${F(M.doSat(t))} mg/L`]]; } },
  thermo: { text: "升溫也會加快魚的代謝,所以在水中氧氣變少的同時,牠們卻需要更多氧氣。", facts: s => [['temperature', `${F(M.thermT(s.c))} °C`]] },
  // 8.7
  earth: { text: "地球表面,從溫暖的熱帶到寒冷的北極。", facts: () => [] },
  ice: { text: "北極:太冷了,化學物質無法再次蒸發,所以它們留在那裡並進入食物網。", facts: () => [] },
  wind: { text: "風把蒸發的化學物質帶到遠離使用地點的地方。", facts: () => [] },
  popmol: { text: "一種持久性有機污染物。它抵抗分解、溶於脂肪,並隨風與水傳播。", facts: () => [["斯德哥爾摩公約", `${M.STOCKHOLM.signed}`]] },
  // 8.8
  toxin: { text: "毒素:持久而且脂溶性,所以被儲存而不是排出,並隨食物向上傳遞。", facts: () => [["每個階層的倍數", `× ${M.FACTOR}`]] },
  ...Object.fromEntries(M.CHAIN.map((v, i) => [`lv_${v.key}`, { text: `${v.name}: ${i ? `生物量是下一層的十分之一,卻含有牠所吃的一切的毒素。` : "生產者,從水中吸收毒素。"}`, facts: () => [['toxin', `${ppm(i)} ppm`], ["× 生產者的", `${M.FACTOR ** i}`]] }])),
  eaten: { text: "每個階層吃下一層。食物能量約 90% 以熱的形式散失,但幾乎所有毒素都被保留。", facts: () => [] },
  // 8.9
  groundwater: { text: "掩埋場下方的含水層。把滲出水擋在外面是襯墊的工作。", facts: () => [] },
  clayliner: { text: "壓實的黏土:水通過它非常緩慢。", facts: () => [] },
  plastic: { text: "黏土上的塑膠襯墊。兩者一起形成屏障;如果撕裂,滲出水就可能到達地下水。", facts: () => [] },
  leachpipes: { text: "碎石中的穿孔管收集掩埋場底部的滲出水,以便抽出並處理。", facts: () => [] },
  cells: { text: "廢棄物每天被攤開、壓實,並以土壤覆蓋,一個單元接一個單元。", facts: () => [["掩埋，美國 2018 年", `${mst("掩埋")} 百萬噸`]] },
  cap: { text: "掩埋場填滿後，用黏土蓋、襯墊和土壤把雨水擋在外面，並在上面種草。", facts: () => [] },
  wells: { text: "氣體井抽取掩埋場氣體（約一半是甲烷），用來燃燒排除或發電。", facts: () => [] },
  methane: { text: "甲烷，來自細菌在無氧條件下分解廢棄物。是溫室氣體，而且會爆炸。", facts: () => [] },
  leachate: { text: "滲出液：雨水和液體滲流穿過廢棄物，一路帶走污染物。", facts: () => [] },
  // 8.10
  landfillbar: { text: "掩埋：2018 年美國都市固體廢棄物的一半。", facts: () => [['tons', `${mst("掩埋")} million`], ['share', `${F(100 * mst("掩埋") / M.MSW_TOTAL)}%`]] },
  divertbars: { text: "未進入掩埋場：被回收、焚燒並回收能量、做成堆肥，或以其他方式處理，例如作為動物飼料。", facts: () => M.MSW.slice(1).map(([n, t]) => [n.toLowerCase(), `${t} 百萬噸`]) },
  // 8.11
  sewer: { text: "來自住家和企業的原污水：帶有人類排泄物、食物殘渣、肥皂和砂礫的水。", facts: () => [['BOD', `${M.RAW_BOD} mg/L`]] },
  screen: { text: "柵條攔污柵攔住破布、塑膠和樹枝。接著砂礫沉降下來。", facts: () => [] },
  primary: { text: "初級處理：緩慢的水使固體下沉為污泥，油脂則浮起被撇除。", facts: () => [["處理後的 BOD", `${st('primary')} mg/L`]] },
  aeration: { text: "二級處理：把空氣打入水中，供給好氧細菌，由它們分解溶解的有機物。", facts: () => [["處理後的 BOD", `${st('aeration')} mg/L`]] },
  secondary: { text: "細菌沉降為污泥；有些回到曝氣槽，維持槽內的菌量。", facts: () => [["處理後的 BOD", `${st('secondary')} mg/L`]] },
  disinfect: { text: "三級處理去除氮和磷；接著用氯、紫外線或臭氧殺死病原體。", facts: () => [] },
  effluent: { text: "處理過的水回到河裡。", facts: () => [["去除的 BOD", pct((M.RAW_BOD - st('secondary')) / M.RAW_BOD)]] },
  organic: { text: "水中的有機物，依其 BOD 繪製：在沉澱時略微減少，然後大部分被細菌分解。", facts: () => M.STAGES.slice(0, 4).map(s => [s.name.toLowerCase(), `${s.bod} mg/L`]) },
  solids: { text: "固體沉降為污泥，經消化後再掩埋、焚燒或施用到田裡。", facts: () => [] },
  air: { text: "打入的空氣：給好氧細菌的氧氣。", facts: () => [] },
  // 8.12
  rats: { text: `五組各 ${T.n} 隻大鼠，各給一個劑量。`, facts: () => [['groups', `${T.doses.length}`], ["每組大鼠數", `${T.n}`]] },
  deaths: { text: "每組的死亡數，14 天後計算。", facts: s => { const u = M.testU(s.c); return T.doses.map((d, i) => [`${k(d)} mg/kg`, `${M.deadNow(T.deaths[i], u)} of ${T.n}`]); } },
  points: { text: "每組的死亡百分比。", facts: () => T.doses.map((d, i) => [`${k(d)} mg/kg`, `${Math.round(100 * T.deaths[i] / T.n)}%`]) },
  fit: { text: "通過各點擬合出的平滑 S 形曲線。相對於劑量的對數，它以 LD50 為中心對稱。", facts: () => [] },
  ldmark: { text: "從 50% 向右讀到曲線，再向下讀到劑量：就是 LD50。", facts: () => [['LD50', `${M.LD50_TEST} mg/kg`]] },
  // 8.13
  edcurve: { text: "族群中出現預期效應的比例，相對於劑量。", facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['responding', pct(M.resp(d, D.ED50))]]; } },
  ldcurve: { text: "族群中死亡的比例，相對於劑量。", facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['dead', pct(M.resp(d, D.LD50))]]; } },
  threshold: { text: "致死閾值：低於此劑量，死亡數太少而無法測量。", facts: () => [['dose', `${Math.round(M.LETHAL_1)} mg/kg`]] },
  // 8.14
  body: { text: "一個同時接觸許多物質的人，這就是為什麼很難證明單一原因。", facts: () => [] },
  lungs: { text: "細懸浮微粒、臭氧和石綿纖維會深入肺部。", facts: () => [] },
  gut: { text: "吞下的水和食物會把病原體、鉛和汞帶進體內。", facts: () => [] },
  inhaled: { text: "吸入：懸浮微粒、對流層臭氧、石綿纖維、氡。", facts: () => [] },
  swallowed: { text: "吞入：被污水污染的水中的病原體（痢疾、霍亂）、舊水管中的鉛、魚體內的汞。", facts: () => [] },
  dermal: { text: "經由皮膚吸收：某些溶劑和農藥。", facts: () => [] },
  // 8.15
  personA: { text: "甲。受感染時，寄生蟲在血液中增殖。", facts: s => [['infected', M.infection(M.vecU(s.c)).a > 0.5 ? 'yes' : 'no']] },
  personB: { text: "乙，被蚊子下一次叮咬而感染。", facts: s => [['infected', M.infection(M.vecU(s.c)).b > 0.5 ? 'yes' : 'no']] },
  parasites: { text: "瘧原蟲，瘧疾的寄生蟲。它需要兩個宿主：在蚊子體內發育，在人類血液中增殖。", facts: () => [["2022 年病例數", `${Math.round(M.MALARIA.cases / 1e6)} million`], ["2022 年死亡數", k(M.MALARIA.deaths)]] },
  mosquito: { text: "瘧蚊（按蚊）：病媒。較溫暖的氣候讓這類蚊子能生活在離赤道更遠、海拔更高的地方。", facts: () => [] },
};
