// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const sg = (x, n = 1) => (x > 1e-9 ? '+' : '') + f(x, n);
const r0 = x => f(x, 0);
const { R, TK } = M;
const TAU = 2 * Math.PI;

export const PAGES = [
  {
    kicker: "第 10 章", title: "植物運輸與水勢", sub: "木質部、韌皮部與蒸發的拉力",
    body: `
      <p class="lede">植物沒有心臟，卻能把水從根部提升到幾十米高的葉，並把糖輸送到任何需要的地方。</p>
      <p>兩種組織負責運送。<b>木質部</b>把水與礦質離子從根部向上運送（圖中藍色）。<b>韌皮部</b>把糖（以蔗糖形式）從製造或儲存的地方運到使用的地方（紅色），向上到生長的芽，向下到根。</p>
      <p>兩者都不使用動物意義上的泵。水是從頂端被拉上去的，靠的是葉的蒸發。韌皮部中的汁液是從頂端被推出去的，靠的是糖裝載處積聚的壓力。</p>
      <p>本章依次追蹤水經過木質部、葉以及莖與根的組織；然後是糖經過韌皮部；最後是<b>水勢</b>，這個量決定了每一種情況下水往哪個方向移動。</p>`,
    cam: { target: [ST.plant, 0.6, 0], az: 14, el: 8, dist: 31 }, lit: 'water', look: {}, scene: 'plant',
    fig: "水向上，糖雙向",
  },
  {
    kicker: "B3.2 · IB Biology", title: "木質部導管", sub: "在張力下輸水的死亡管道",
    body: `
      <p class="lede">木質部導管是一列已經死亡並清空的細胞，只留下它們的細胞壁，形成一根長長的管道。</p>
      <table class="data">
        <tr><th>特徵</th><th>有什麼用</th></tr>
        <tr><td>端壁溶解</td><td>從根到葉是一根連續的管，所以水柱不會斷</td></tr>
        <tr><td>沒有細胞質或細胞核（已死亡）</td><td>沒有東西阻礙水流；導管自身不消耗能量</td></tr>
        <tr><td>壁上有環狀或螺旋狀的<b>木質素</b>加厚</td><td>堅硬：水處於張力下時，壁不會向內塌陷；環與螺旋仍讓幼莖能夠伸長</td></tr>
        <tr><td><b>紋孔</b>：木質素中的缺口</td><td>水可以向側面通到下一個導管，並通到葉細胞</td></tr>
        <tr><td>窄：直徑約 ${M.XYL_DIAM[0]}–${M.XYL_DIAM[1]} µm</td><td>在窄管中，與管壁的附著力能支撐更多的水柱</td></tr>
      </table>
      <p>木質素是沉積在纖維素壁中的一種堅硬、防水的聚合物。它使木材成為木質。</p>
      <p>木質部中的流動是單向的：向上，從根到葉。在圖中，水柱（藍色）穿過 ${M.XYL.elements} 個導管分子上升，經過它們原來端壁所在的邊緣。</p>
      <p>針葉樹與蕨類植物則用<b>管胞</b>輸水：較窄的死細胞，末端尖細並有紋孔，水通過紋孔從一個傳到下一個。</p>`,
    cam: { target: [ST.xylem + 0.3, 0, 0], az: 10, el: 10, dist: 27 }, lit: 'lignin', look: {}, scene: 'xylem',
    fig: "剖開的木質部導管",
  },
  {
    kicker: "B3.2 · IB Biology", title: "蒸騰作用", sub: "葉為了獲得二氧化碳而失去水",
    body: `
      <p class="lede"><b>蒸騰作用</b>是植物的葉與莖散失水蒸氣。這是光合作用的代價：讓 CO<sub>2</sub> 進入的氣孔也讓水出去。</p>
      <p>在葉內，水從海綿組織濕潤的細胞壁<b>蒸發</b>到氣室中。氣室是飽和的，外面的空氣通常不是，所以水蒸氣通過張開的氣孔向外<b>擴散</b>。從葉脈木質部穿過細胞壁抽取的水來補充它。</p>
      <p>蠟質的<b>角質層</b>阻止了其餘表面的大部分蒸發。<b>保衛細胞</b>開啟與關閉每個氣孔，光照下開得更大，乾旱時關閉（圖中的氣孔時而張開，時而變窄）。</p>
      <table class="data">
        <tr><th>因素</th><th>速率</th><th>原因</th></tr>
        ${M.FACTORS.map(([a, d, w]) => `<tr><td>${a} 增大</td><td>${d === 'up' ? 'rises' : 'falls'}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p><b>測量。</b><b>蒸騰計</b>測量被切下的枝條吸收的水量，這與它散失的水量接近。毛細管中的一個氣泡隨水被吸入而移動。</p>
      <p><b>例子。</b>氣泡在半徑為 ${M.POTO.r} mm 的毛細管中 ${M.POTO.min} 分鐘內移動了 ${M.POTO.dist} mm。吸收的體積是一個圓柱體：</p>
      <div class="eq">${tex(String.raw`V = \pi r^2 L = \pi(${M.POTO.r})^2(${M.POTO.dist}) = ${M.POTO_VOL.toFixed(1)}\ \text{mm}^3`)}</div>
      <p>所以速率是 ${M.POTO_VOL.toFixed(1)} ÷ ${M.POTO.min} = 每分鐘 ${f(M.POTO_RATE)} mm<sup>3</sup>（µL）。用風扇、燈或罩在枝條上的塑膠袋重複實驗，可以檢驗每個因素。</p>`,
    cam: { target: [ST.leaf + 0.3, -0.6, 0], az: 10, el: 12, dist: 41 }, lit: 'vapor', look: {}, scene: 'leaf',
    fig: "葉的剖面",
  },
  {
    kicker: "B3.2 · IB Biology", title: "內聚力與張力", sub: "水被從頂端拉上去",
    body: `
      <p class="lede">葉中的蒸發拉動木質部中的水，而且這個拉力一直傳到根部，因為水是聚在一起的。</p>
      <p><b>張力。</b>隨著水從葉細胞壁蒸發，更多的水從木質部被抽出來補充。木質部中的水處於<b>張力</b>之下：一種負壓，一種拉力。</p>
      <p><b>內聚力。</b>水分子是極性的，彼此形成氫鍵，所以水柱聚在一起，拉力沿它傳遞下去。圖中的分子鏈每 ${M.COH.run} s 被向上拉動一個間距。</p>
      <p><b>附著力。</b>水也與管壁親水的纖維素與木質素形成氫鍵，這有助於撐住水柱，並把水拉過葉細胞的壁。</p>
      <p>植物在這上面不消耗 ATP：能量來自太陽，使水蒸發。木質化的壁在這裡很重要，因為在張力下，軟管會被吸扁。</p>
      <p>水勢 Ψ（本章最後一頁）從土壤到空氣的每一步都下降，水沿著這個斜坡移動：</p>
      <table class="data">
        <tr>${M.PATH.map(([n]) => `<th>${n}</th>`).join('')}<th>空氣，${Math.round(M.RH * 100)}% 濕度</th></tr>
        <tr>${M.PATH.map(([, v]) => `<td>${f(v, 1)} MPa</td>`).join('')}<td>${f(M.PSI_AIR, 0)} MPa</td></tr>
      </table>
      <p>最大的落差在葉到空氣之間，這就是蒸發驅動水流的原因。（土壤到葉的數值是典型值；空氣的數值是根據它的濕度算出的。）</p>
      <p><b>拉力要多大?</b>撐住一段水柱，每 100 m 需要 ${f(1 / M.MPA_HEIGHT * 100, 3)} MPa（1 MPa 能承住 ${r0(M.MPA_HEIGHT)} m）。最高的活樹約 ${M.TREE} m，僅為了對抗重力，在它頂端就需要至少 ${f(M.TREE_MPA)} MPa 的張力。</p>`,
    cam: { target: [ST.coh - 0.1, 0, 0], az: 4, el: 6, dist: 37 }, lit: 'chain', look: {}, scene: 'coh',
    fig: "由內聚力維持的水柱",
  },
  {
    kicker: "B3.2 · IB Biology", title: "莖的剖面", sub: "一圈維管束",
    body: `
      <p class="lede">橫切一根雙子葉植物（闊葉開花植物）的幼莖，木質部與韌皮部一起位於<b>維管束</b>中，排成一圈。</p>
      <table class="data">
        <tr><th>組織</th><th>位置</th><th>作用</th></tr>
        <tr><td>表皮</td><td>最外層，一個細胞厚</td><td>保護；蠟質角質層減少水分散失</td></tr>
        <tr><td>皮層</td><td>在表皮與維管束之間</td><td>填充、支持、貯藏</td></tr>
        <tr><td>韌皮部</td><td>每個維管束的外側</td><td>運送汁液：蔗糖、胺基酸</td></tr>
        <tr><td>形成層</td><td>在韌皮部與木質部之間</td><td>分裂的細胞，產生新的木質部與韌皮部</td></tr>
        <tr><td>木質部</td><td>每個維管束的內側</td><td>把水與離子向上運送；它的木質素還支撐莖</td></tr>
        <tr><td>髓</td><td>中心</td><td>填充與貯藏</td></tr>
      </table>
      <p>圖中有 ${M.STEM.bundles} 個維管束：木質部為藍色，韌皮部為紅色。水從木質部向上升；韌皮部中的汁液雙向移動。</p>
      <p>靠近外側的一圈維管束能抵抗彎曲，就像空心管一樣。在根中，排列方式不同：木質部在中間（下一頁），這能抵抗拉力。</p>
      <p><b>畫平面圖。</b>只畫出各組織的輪廓，不畫單個細胞；保持比例；畫清晰的單線，並用直尺畫的線來標註。</p>`,
    cam: { target: [ST.stem, -0.8, 0], az: 16, el: 38, dist: 33 }, lit: 'sxylem', look: {}, scene: 'stem',
    fig: "雙子葉植物莖的橫切面",
  },
  {
    kicker: "B3.2 · IB Biology HL", title: "根與根壓", sub: "泵入離子，把水推上去",
    body: `
      <p class="lede">根從土壤中吸收水與礦質離子。它還能從下方把水推上木質部：這就是<b>根壓</b>。</p>
      <p><b>根的剖面。</b><b>表皮</b>長出<b>根毛</b>，即細長的延伸部分，使接觸土壤水的表面積成倍增加。裡面是寬闊的<b>皮層</b>。再往裡是一圈<b>內皮層</b>，它防水的凱氏帶迫使水與離子穿過它的細胞，由這些細胞控制什麼能進入。在中心，<b>木質部</b>形成星形，<b>韌皮部</b>位於它的各臂之間。</p>
      <p><b>吸收。</b>硝酸鹽與鉀之類的礦質離子被主動運輸進入根毛細胞，逆濃度梯度，消耗 ATP。這降低了內部的水勢，所以水透過滲透作用跟著進入。</p>
      <p><b>根壓。</b>木質部周圍的細胞主動把礦質離子泵入其中。木質部汁液的水勢現在比周圍的細胞低，所以水透過滲透作用進入。水只有一個方向可去，即向上，所以產生了正壓。</p>
      <table class="data">
        <tr><th>步驟</th><th></th></tr>
        ${M.ROOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>當蒸騰緩慢時，根壓很重要：在夜晚、在非常潮濕的空氣中，以及在春天葉片展開之前。它能把水以水滴的形式從葉緣推出來（<b>吐水</b>）。</p>
      <p>在忽略摩擦的情況下，典型的 ${M.ROOT.pressure} MPa 根壓只能承住 ${r0(M.ROOT_H)} m 高的水柱。高大的樹木依靠內聚力與張力。</p>`,
    cam: { target: [ST.root + 1.3, 0.8, 0], az: 0, el: 6, dist: 36 }, lit: 'ions', look: {}, scene: 'root',
    fig: "雙子葉植物根的橫切面",
  },
  {
    kicker: "B3.2 · IB Biology HL", title: "韌皮部", sub: "篩管與伴胞",
    body: `
      <p class="lede">韌皮部在一根活的管子裡運送糖與其他有機化合物，這根管子由兩種成對工作的細胞構成。</p>
      <p><b>篩管分子</b>首尾相連形成篩管。每個都是活的，但成熟時已失去細胞核、核糖體與大多數細胞器，只在壁邊保留薄薄一層細胞質。這樣管腔就暢通，汁液得以流動。</p>
      <p>它們的端壁是<b>篩板</b>，上面有大的孔。汁液通過這些孔從一個分子流到下一個。韌皮部受損時，這些孔會被迅速封住（用多糖胼胝質），所以汁液不會流失。</p>
      <p>每個篩管分子旁邊都有一個<b>伴胞</b>。伴胞保留著細胞核、核糖體與許多粒線體，為篩管分子提供蛋白質與 ATP。它的粒線體為蔗糖的<b>主動裝載</b>提供能量。</p>
      <p>兩者通過許多<b>胞間連絲</b>相連，這些是穿過壁的通道，在那裡它們的細胞質是連通的，所以蔗糖與蛋白質可以在兩者之間傳遞。</p>
      <table class="data">
        <tr><th></th><th>木質部導管</th><th>篩管</th></tr>
        <tr><td>細胞</td><td>死</td><td>活，無細胞核</td></tr>
        <tr><td>端壁</td><td>消失</td><td>篩板</td></tr>
        <tr><td>運送</td><td>水、礦質離子</td><td>蔗糖、胺基酸、激素</td></tr>
        <tr><td>方向</td><td>只向上</td><td>向上或向下，從源到庫</td></tr>
        <tr><td>驅動力</td><td>張力（與根壓）</td><td>主動裝載產生的壓力</td></tr>
      </table>`,
    cam: { target: [ST.phloem + 0.6, 0, 0], az: 14, el: 10, dist: 28 }, lit: 'companion', look: {}, scene: 'phloem',
    fig: "篩管與伴胞",
  },
  {
    kicker: "B3.2 · IB Biology HL", title: "有機物運輸", sub: "從源到庫的集流",
    body: `
      <p class="lede"><b>有機物運輸</b>是汁液經韌皮部從<b>源</b>（糖被製造或釋放的地方）移動到<b>庫</b>（糖被使用或儲存的地方）。</p>
      <p>源：進行光合作用的葉，以及釋放儲存物時的貯藏器官（馬鈴薯塊莖、甜菜根）。庫：根、生長中的枝條、花、果實、種子，以及正在積累養料的貯藏器官。塊莖在夏天是庫，到第二年春天則是源。</p>
      <table class="data">
        <tr><th>步驟</th><th></th></tr>
        ${M.FLOW_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>在源處</b>，伴胞用 ATP 把 H<sup>+</sup> 泵出；H<sup>+</sup> 透過協同轉運蛋白流回，同時帶著蔗糖逆其梯度進入。蔗糖通過胞間連絲進入篩管。它的溶質勢很低，所以水透過滲透作用從附近的木質部進入，使壓力升高。</p>
      <p><b>在庫處</b>，蔗糖被卸載，用於呼吸或轉化成澱粉。那裡的水勢升高，水離開進入木質部，壓力降低。</p>
      <p>汁液通過<b>集流</b>從高壓處移向低壓處，帶著溶解在其中的一切。示意數值，單位 MPa:</p>
      <table class="data">
        <tr><th>韌皮部</th><th>Ψ<sub>s</sub></th><th>Ψ<sub>p</sub></th><th>Ψ</th><th>旁邊的木質部</th></tr>
        <tr><td>源端</td><td>${f(M.SRC.psiS, 1)}</td><td>${sg(M.SRC.psiP)}</td><td>${f(M.SRC_PSI, 1)}</td><td>${f(M.SRC.xylem, 1)}</td></tr>
        <tr><td>庫端</td><td>${f(M.SNK.psiS, 1)}</td><td>${sg(M.SNK.psiP)}</td><td>${f(M.SNK_PSI, 1)}</td><td>${f(M.SNK.xylem, 1)}</td></tr>
      </table>
      <p>在源處，韌皮部的 Ψ（${f(M.SRC_PSI, 1)}）低於木質部的（${f(M.SRC.xylem, 1)}），所以水進入；在庫處，它高於木質部（${f(M.SNK_PSI, 1)} 對 ${f(M.SNK.xylem, 1)}），所以水離開。驅動水流的壓力差是 ${f(M.SRC.psiP, 1)} − ${f(M.SNK.psiP, 1)} = ${f(M.DRIVE, 1)} MPa。</p>
      <p><b>速率。</b>給一片葉提供 <sup>14</sup>CO<sub>2</sub>，它會製造出帶標記的蔗糖；${M.TRACER.min} 分鐘後，在莖下方 ${M.TRACER.dist} m 處檢測到標記：${M.TRACER.dist} ÷ (${M.TRACER.min}/60) = 每小時 ${f(M.TRACER_RATE)} m。蚜蟲的口器刺入單根篩管，表明汁液處於壓力下：在取食的蚜蟲身上切斷口針後，口針仍會不斷滲出汁液。</p>`,
    cam: { target: [ST.flow - 1.3, 0, 0], az: 6, el: 6, dist: 32 }, lit: 'sucrose', look: {}, scene: 'flow',
    fig: "源、韌皮部、庫",
  },
  {
    kicker: "D2.3 · IB Biology", title: "滲透作用與張力", sub: "水向溶質更多的一側移動",
    body: `
      <p class="lede">水是溶劑：極性的與帶電的溶質溶解在其中，是因為水分子聚集在它們周圍，透過氫鍵相連或被它們的電荷吸引（<b>溶劑化</b>）。</p>
      <p><b>滲透作用</b>是水穿過半透膜的淨移動，從溶質濃度較低的區域移向較高的區域。不能穿過膜的溶質決定方向。</p>
      <p>與細胞相比，溶液可以是<b>低滲</b>的（溶質濃度較低：水進入細胞）、<b>等滲</b>的（相同：無淨移動）或<b>高滲</b>的（較高：水離開）。圖中浴液在細胞的 ${M.TON.C0} M 上下，在 ${M.TON.lo} M 與 ${M.TON.hi} M 之間變化。</p>
      <table class="data">
        <tr><th></th><th>低滲</th><th>高滲</th></tr>
        <tr><td>無壁的細胞（紅細胞）</td><td>膨脹，可能漲破</td><td>皺縮，起皺</td></tr>
        <tr><td>有壁的細胞（植物細胞）</td><td>膨脹直到壁向回頂：<b>膨脹</b>（充盈）</td><td>原生質體脫離細胞壁：<b>質壁分離</b></td></tr>
      </table>
      <p>等滲溶液中的植物細胞是<b>鬆弛</b>的：沒有水的增加，也沒有對壁的推力。膨脹的細胞撐起葉與柔軟的莖；當它們變鬆弛時，植物就萎枯。</p>
      <p>動物細胞沒有壁，所以它們的周圍環境必須保持等滲：血漿與組織液受到調節，使細胞既不膨脹也不皺縮。淡水原生生物總是處在低滲的水中，用伸縮泡把多餘的水排出。</p>
      <p><b>在醫學中</b>，接觸組織的液體是等滲的。生理鹽水，${M.SALINE}% NaCl，濃度為 ${f(M.SALINE_M, 3)} mol/L；每個 NaCl 給出兩個離子，即 ${f(M.SALINE_OSM, 2)} mol/L 的粒子，與血漿大致相同。它用於靜脈輸液、衝洗傷口與眼睛，移植用的器官也保存在冷的等滲溶液中。</p>`,
    cam: { target: [ST.ton, 0, 0], az: 6, el: 8, dist: 37 }, lit: 'proto', look: {}, scene: 'ton',
    fig: "兩個處於變化浴液中的細胞",
  },
  {
    kicker: "D2.3 · IB Biology", title: "組織中的水分移動", sub: "蔗糖系列溶液中的馬鈴薯圓柱",
    body: `
      <p class="lede">一個經典實驗可以找出與某種植物組織處於平衡的溶質濃度。</p>
      <p><b>方法。</b>用打孔器切出大小相同的馬鈴薯圓柱，吸乾並稱重。把每個放進不同濃度的蔗糖溶液，在相同溫度下放置相同時間，然後吸乾再稱重。求質量變化的百分比：</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{\text{final} - \text{initial}}{\text{initial}} \times 100`)}</div>
      <p>用百分比變化而不是克數，因為各圓柱起始質量略有不同。每個濃度用幾個圓柱，取平均值。</p>
      <table class="data">
        <tr><th>蔗糖（M）</th>${M.POT.C.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>平均變化（%）</th>${M.POT.pct.map(p => `<td>${sg(p)}</td>`).join('')}</tr>
      </table>
      <p>（假設的全班資料。）在稀溶液中，組織透過滲透作用吸水；在濃溶液中，它失水。最佳擬合線是</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = ${f(M.POT_INT)} ${M.POT_SLOPE < 0 ? '-' : '+'} ${f(Math.abs(M.POT_SLOPE), 1)}\,C`)}</div>
      <p>它在 <i>C</i> = ${f(M.POT_INT)} ÷ ${f(Math.abs(M.POT_SLOPE), 1)} = <b>${f(M.POT_X0)} M</b> 處與零相交。這個濃度的溶液與馬鈴薯細胞等滲：沒有水的淨移動。</p>
      <p><b>例子。</b>一個 ${f(M.POT_MASS)} g 的圓柱在 ${M.POT.C[6]} M 蔗糖中損失其質量的 ${f(-M.POT.pct[6], 1)}%:${f(M.POT_MASS * -M.POT.pct[6] / 100)} g，剩下 ${f(M.POT_MASS * (1 + M.POT.pct[6] / 100))} g。</p>
      <p>控制變數：馬鈴薯、圓柱的大小、時間、溫度與吸乾的方法。吸得太用力或太輕，是最常見的誤差來源。</p>`,
    cam: { target: [ST.potato - 0.4, 1.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pcross', look: {}, scene: 'potato',
    fig: "質量變化與濃度的關係",
  },
  {
    kicker: "D2.3 · IB Biology HL", title: "水勢", sub: "Ψ = Ψs + Ψp",
    body: `
      <p class="lede"><b>水勢</b> Ψ（psi）是每單位體積水的位能，以大氣壓下的純水為參照，純水的 Ψ = 0。它的單位是千帕（kPa）或兆帕（MPa）。</p>
      <p>水總是從較高的水勢移向較低的水勢。有兩樣東西決定 Ψ:</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p`)}</div>
      <p><b>溶質勢</b> Ψ<sub>s</sub>：溶解的溶質束縛水並降低它的位能，所以純水的 Ψ<sub>s</sub> 為零，任何溶液的都是負的；溶質越多，越負。<b>壓力勢</b> Ψ<sub>p</sub>：壓力使它升高。在膨脹的細胞中，壁向回推內容物，它是正的；在鬆弛或質壁分離的細胞中為零；在處於張力下的木質部中為負。</p>
      <p>在圖中，右臂盛有 ${M.OSM.C} M 的蔗糖，Ψ<sub>s</sub> = ${r0(M.OSM_PSIS)} kPa。在沒有壓力時，它的 Ψ 低於純水的，水穿過膜進入它。壓下活塞使它的 Ψ<sub>p</sub> 升高；超過 ${r0(-M.OSM_PSIS)} kPa 時，它的 Ψ 高於零，水被迫流出。</p>
      <p><b>例 1。</b>一個植物細胞的 Ψ<sub>s</sub> = ${M.EX1.psiS} kPa,Ψ<sub>p</sub> = +${M.EX1.psiP} kPa，所以 Ψ = ${M.EX1_PSI} kPa。在 Ψ = ${M.EX1.bath} kPa 的溶液中它會失水，因為 ${M.EX1_PSI} > ${M.EX1.bath}；它不斷失去膨壓，直到它的 Ψ 降到與之相等。</p>
      <p><b>例 2。</b>細胞 A:Ψ<sub>s</sub> = ${M.EX2.A.psiS},Ψ<sub>p</sub> = +${M.EX2.A.psiP}，所以 Ψ = ${M.EX2_A} kPa。細胞 B:Ψ<sub>s</sub> = ${M.EX2.B.psiS},Ψ<sub>p</sub> = +${M.EX2.B.psiP}，所以 Ψ = ${M.EX2_B} kPa。水從 A 移向 B，儘管 A 含有更多溶質：它更高的壓力勢抵消了這一點。</p>
      <p><b>由濃度計算。</b>Ψ<sub>s</sub> 可以估算為 ${tex.inline(String.raw`\Psi_s = -iCRT`)}（蔗糖的 <i>i</i> = 1,<i>R</i> = ${R} L·kPa/(mol·K),<i>T</i> 的單位是克耳文）。在 ${TK - 273} °C 時，馬鈴薯的等滲濃度 ${f(M.POT_X0)} M 蔗糖給出</p>
      <div class="eq">${tex(String.raw`\Psi_s = -(1)(${t(M.POT_X0)})(${R})(${TK}) = ${t(M.POT_PSI, 0)}\ \text{kPa}`)}</div>
      <p>在該溶液中，細胞剛好處於質壁分離的臨界點，Ψ<sub>p</sub> = 0，所以這個組織的水勢約為 ${r0(M.POT_PSI)} kPa。</p>`,
    cam: { target: [ST.osm + 0.3, -0.8, 0], az: 4, el: 6, dist: 29 }, lit: 'piston', look: {}, scene: 'osm',
    fig: "溶質對壓力",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cellFacts = s => [['bath', `${f(M.bathC(s.c))} M`], ["相對於細胞的正常值", M.tonicity(M.bathC(s.c))]];
export const PLATES = {
  stem: { text: "莖把木質部與韌皮部並排放在維管束中，位於根與葉之間。", facts: () => [['xylem', "水、離子：向上"], ['phloem', "蔗糖：從源到庫"]] },
  leaves: { text: "葉是失去大部分水的地方（蒸騰作用），也是透過光合作用製造糖的地方：一個源。", facts: () => [['loses', "水蒸氣"], ['exports', 'sucrose']] },
  bud: { text: "生長中的芽是一個庫：它使用糖進行呼吸與生長，比它自己能製造的更快。", facts: () => [["從……獲得糖", "葉，經由韌皮部"]] },
  roots: { text: "根從土壤中吸收水與礦質離子，並且是糖的庫，它們使用或儲存糖。", facts: () => [["吸收", "水、離子"], ['receives', 'sucrose']] },
  water: { text: "水進入根，在木質部中上升，並以水蒸氣的形式離開葉。", facts: () => [["一個循環", `${M.PLANT.run} s`]] },
  sugar: { text: "葉中製造的蔗糖在韌皮部中運往各個庫：這裡是向下到根，向上到芽。", facts: () => [["移動了", "壓力驅動的集流"]] },
  vessel: { text: "一條木質部導管：細胞死亡並失去內容物與端壁，留下一根由纖維素與木質素構成的長管。", facts: () => [['living?', 'no'], ['diameter', `${M.XYL_DIAM[0]}–${M.XYL_DIAM[1]} µm`]] },
  lignin: { text: "呈環狀或螺旋狀沉積的木質素使壁變硬，所以在張力下不會向內塌陷。", facts: () => [["每個分子的環數（圖中）", `${M.XYL.rings - 1}`]] },
  endwall: { text: "一個導管分子與下一個相接的地方，端壁已經破裂，只留下一圈邊緣。", facts: () => [["分子（圖中）", `${M.XYL.elements}`]] },
  pits: { text: "紋孔：沒有木質素的區域，水從這裡在導管之間側向通過，並流到其他細胞。", facts: () => [] },
  column: { text: "水柱：從根到葉連續不斷，靠內聚力聚在一起，從頂端被拉上去。", facts: () => [["移動了", "蒸騰產生的張力"]] },
  flowup: { text: "木質部中的流動只有一個方向：向上。", facts: () => [] },
  epid: { text: "表皮及其蠟質角質層：幾乎不透水，所以水主要透過氣孔離開。", facts: () => [] },
  palisade: { text: "柵欄組織：擠滿葉綠體的高細胞，是光合作用的主要場所。", facts: () => [] },
  spongy: { text: "海綿組織：疏鬆排列的細胞，壁濕潤，圍繞著大的氣室。水從這些壁上蒸發。", facts: () => [] },
  vein: { text: "一條葉脈：木質部與韌皮部。木質部把水送來，補充蒸發掉的部分。", facts: () => [] },
  stoma: { text: "一個氣孔：兩個保衛細胞之間的小孔，光照下（為了 CO₂）它們把它打開，缺水時把它關閉。", facts: s => [['aperture', `最寬時的 ${Math.round((0.75 + 0.25 * Math.cos(TAU * s.c / M.LEAF.run)) * 100)}%`]] },
  vapor: { text: "水蒸氣從飽和的氣室透過氣孔擴散到外面較乾燥的空氣中。", facts: s => [["分子流出（自開始）", `${M.vaporOut(s.c)}`]] },
  ctube: { text: "導管：木質素使它不會被內部的張力吸扁。", facts: () => [] },
  chain: { text: "內聚力：每個水分子與它的鄰居以氫鍵相連，所以水柱聚在一起並傳遞拉力。", facts: () => [['bond', "氫鍵"]] },
  adhesion: { text: "附著力：水分子也與管壁親水的纖維素與木質素形成氫鍵。", facts: () => [] },
  pull: { text: "張力，一種負壓，由葉細胞的蒸發造成：蒸騰拉力。", facts: () => [["撐起 100 m", `${f(100 / M.MPA_HEIGHT, 2)} MPa`]] },
  gradient: { text: "水勢從土壤到葉下降（到空氣則陡得多），所以水朝那個方向移動。", facts: () => M.PATH.map(([n, v]) => [n, `${f(v, 1)} MPa`]).concat([['air', `${f(M.PSI_AIR, 0)} MPa`]]) },
  cortex: { text: "維管束外的皮層與維管束內的髓：用於填充與貯藏的薄壁細胞。", facts: () => [] },
  sepid: { text: "表皮：一層細胞，帶有蠟質角質層。", facts: () => [] },
  sxylem: { text: "木質部：每個維管束的內側。它向上運送水，並且因為木質化而支撐莖。", facts: () => [["維管束（圖中）", `${M.STEM.bundles}`]] },
  sphloem: { text: "韌皮部：每個維管束的外側。它雙向運送汁液。", facts: () => [] },
  cambium: { text: "形成層：一層薄薄的分裂細胞。它們向內產生新的木質部，向外產生新的韌皮部，所以莖變粗。", facts: () => [] },
  srise: { text: "水從被切斷的木質部中升起；蔗糖在韌皮部中雙向移動。", facts: () => [] },
  hair: { text: "表皮及其根毛：細長的延伸部分，大大增加了與土壤水接觸的面積。", facts: () => [] },
  rcortex: { text: "皮層：水與離子穿過細胞壁，並在細胞之間傳遞而穿過它。", facts: () => [] },
  endo: { text: "內皮層：它的凱氏帶塞住了細胞壁，所以水與離子必須穿過它的膜。", facts: () => [] },
  stele: { text: "中柱：木質部位於中央，呈星形，韌皮部在它的各臂之間。", facts: () => [] },
  ions: { text: "礦質離子：被主動運輸吸收並泵入木質部，降低木質部的水勢。", facts: s => [['now', M.rootStep(s.c)]] },
  rwater: { text: "水跟著離子進入木質部，透過滲透作用，從較高的水勢到較低的水勢。", facts: () => [] },
  rpress: { text: "根壓：進入木質部的水只有一個方向可去，即向上，所以產生了正壓。", facts: () => [['typical', `${M.ROOT.pressure} MPa`], ["能夠抬升", `${r0(M.ROOT_H)} m`]] },
  sieve: { text: "篩管分子：沒有細胞核的活細胞，首尾相連成一根管，管腔暢通。", facts: () => [['nucleus', "成熟時沒有"]] },
  plates: { text: "篩板：有孔的端壁。汁液通過這些孔流動；受損時孔被封住。", facts: () => [] },
  companion: { text: "伴胞：有細胞核、核糖體與許多粒線體。它們維持篩管的存活，並向篩管裝載蔗糖。", facts: () => [['loading', "主動運輸：H⁺–蔗糖協同轉運"]] },
  plasmo: { text: "胞間連絲：穿過壁、連接伴胞與篩管分子的通道。", facts: () => [] },
  sap: { text: "韌皮部汁液：主要是水中的蔗糖，還含有胺基酸與激素，在壓力下移動。", facts: () => [] },
  source: { text: "一個源：這裡是一個透過光合作用製造蔗糖並把它裝載進韌皮部的葉細胞。", facts: () => [["韌皮部 Ψp", `${sg(M.SRC.psiP)} MPa`], ["韌皮部 Ψ", `${f(M.SRC_PSI, 1)} MPa`]] },
  sink: { text: "一個庫：這裡是一個根細胞，在呼吸中使用蔗糖，或把它儲存為澱粉。", facts: () => [["韌皮部 Ψp", `${sg(M.SNK.psiP)} MPa`], ["韌皮部 Ψ", `${f(M.SNK_PSI, 1)} MPa`]] },
  phl: { text: "它們之間的篩管：源端壓力高，庫端壓力較低。", facts: () => [["壓力差", `${f(M.DRIVE, 1)} MPa`]] },
  xyl: { text: "旁邊的木質部：在源處水從它進入韌皮部，在庫處又回到它裡面。", facts: () => [] },
  sucrose: { text: "蔗糖：在源處裝載，透過集流運送，在庫處卸載。", facts: s => [['now', M.flowStep(s.c)]] },
  fwater: { text: "水：它透過滲透作用跟著蔗糖進入韌皮部，又在庫處離開。", facts: () => [] },
  massflow: { text: "集流：整個汁液一起沿壓力梯度向下移動。", facts: () => [["速率（示蹤）", `${f(M.TRACER_RATE)} m/h`]] },
  tbath: { text: "浴液：墨點越多，它的溶質濃度越高。", facts: cellFacts },
  twall: { text: "細胞壁：纖維素，堅固得足以抵抗膨脹的原生質體的壓力。", facts: s => [["施加其上的壓力", `${r0(M.plantPsiP(s.c))} kPa`]] },
  proto: { text: "原生質體：膜、細胞質與液泡（藍色）。膨脹時它充滿細胞壁，質壁分離時它脫離細胞壁。", facts: s => [['state', M.plantState(s.c)], ['volume', `${f(M.plantVol(s.c))} × 飽滿`], ["Ψp", `${r0(M.plantPsiP(s.c))} kPa`]] },
  rbc: { text: "紅細胞沒有壁：它在低滲浴液中膨脹，在高滲浴液中皺縮。", facts: s => [['volume', `${f(M.rbcVol(s.c))} × 正常`], ...cellFacts(s)] },
  tflow: { text: "水的淨移動：透過滲透作用，朝向溶質濃度較高的一側。", facts: s => [['now', M.cellC(s.c) > M.bathC(s.c) + 0.005 ? "進入細胞" : M.cellC(s.c) < M.bathC(s.c) - 0.005 ? "流出細胞" : 'none']] },
  pdata: { text: "每個點：一個濃度下各圓柱質量變化百分比的平均值（假設的全班資料）。", facts: () => M.POT.C.map((c, i) => [`${c} M`, `${sg(M.POT.pct[i])}%`]) },
  pfit: { text: "穿過各平均值的最小二乘線。", facts: () => [['intercept', `${sg(M.POT_INT)}%`], ['slope', `每 M ${f(M.POT_SLOPE, 1)}%`]] },
  pcross: { text: "直線與零相交之處：組織既不吸水也不失水。該溶液與它等滲。", facts: () => [['concentration', `${f(M.POT_X0)} M`], ["Ψ(HL)", `${r0(M.POT_PSI)} kPa`]] },
  cores: { text: "浸泡前後的圓柱（長度變化被誇大）：在稀溶液中變長，在濃溶液中變短。", facts: () => [] },
  utube: { text: "一個滲透計：被一層膜隔開的純水與蔗糖溶液。", facts: () => [] },
  membrane: { text: "一層半透膜：水能通過；蔗糖不能。", facts: () => [] },
  purewater: { text: "大氣壓下的純水：依定義 Ψ = 0。", facts: () => [['Ψ', "0 kPa"]] },
  solution: { text: "蔗糖溶液：它的溶質降低 Ψs；活塞的壓力升高 Ψp。", facts: s => [["Ψs", `${r0(M.OSM_PSIS)} kPa`], ["Ψp", `${sg(M.osmPsiP(s.c), 0)} kPa`], ['Ψ', `${r0(M.osmPsi(s.c))} kPa`]] },
  piston: { text: "活塞：對溶液施加的壓力，即正的壓力勢，就像細胞壁對膨脹的細胞所施加的那樣。", facts: s => [["Ψp", `${sg(M.osmPsiP(s.c), 0)} kPa`]] },
  omove: { text: "水從較高的 Ψ 流向較低的 Ψ：當溶液的 Ψ 低於零時流入溶液，當活塞把它推到零以上時流出。", facts: s => [['now', M.osmPsi(s.c) < -5 ? "進入溶液" : M.osmPsi(s.c) > 5 ? "流出溶液" : "無淨移動"]] },
};
