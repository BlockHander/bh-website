// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const jump = s => M.jumpAt(M.U(s, 'third'));
const sprintT = s => M.sprintT(M.U(s, 'sprint'));
const SHOE_LABEL = `${M.SHOE.m} kg 的球員`;
const shotT = s => M.S_T * M.smooth(0.08, 0.74, M.U(s, 'flight'));

export const PAGES = [
  {
    kicker: "第 11 章", title: "運動中的力", sub: "標量與向量；路程與位移",
    body: `
      <p class="lede">體育中的每個動作，都是一個身體或物體在被推與被拉。生物力學用幾個量來描述這種運動，而對每個量首先要知道的是它有沒有方向。</p>
      <ul>
        <li><b>標量</b>只有大小：路程、速率、質量、時間、能量。</li>
        <li><b>向量</b>有大小與方向：位移、速度、加速度、力、動量。它畫成一個箭頭。</li>
      </ul>
      <p><b>路程</b>是走過的路徑的長度。<b>位移</b>是位置從起點到終點的直線變化，帶有它的方向。</p>
      <p>圖中，一位邊鋒（從上方看，假想）在 ${M.RUN_S} s 內向東跑 ${M.LEGS[0][0]} m，向北跑 ${M.LEGS[1][1]} m，向西跑 ${-M.LEGS[2][0]} m。路程是 ${M.LEG_LEN.join(' + ')} = ${M.DIST} m，但向東與向西的兩段相互抵消，所以位移是向北 ${M.DISP} m。</p>
      <div class="eq">${tex(String.raw`\text{speed} = \frac{\text{distance}}{\text{time}} = \frac{${M.DIST}}{${M.RUN_S}} = ${f(M.SPEED_AVG, 1)}\ \text{m/s} \qquad \text{velocity} = \frac{\text{displacement}}{\text{time}} = \frac{${M.DISP}}{${M.RUN_S}} = ${f(M.VEL_AVG, 1)}\ \text{m/s north}`)}</div>
      <p>在一條 ${M.LAP} m 的跑道上跑一圈，路程是 ${M.LAP} m，位移為零，所以不管跑得多快，這一圈的平均速度都是零。向量依首尾相接相加：紅色的位移箭頭是三段跑動箭頭之和。</p>`,
    cam: { target: [ST.vectors - 1.9, 4.2, 0], az: -6, el: 8, dist: 50 }, lit: 'displacement', look: {}, scene: 'vectors',
    fig: "距離與位移",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "位移、速度、加速度：100 m", sub: "分段時間、速度-時間圖，以及短跑運動員何時停止加速",
    body: `
      <p class="lede">100 m 比賽是一堂完整的運動學課。短跑運動員從靜止開始，用力加速，並在比賽的後半段以幾乎恆定的速度跑。</p>
      <p><b>速度</b>是位移的變化率；<b>加速度</b>是速度的變化率（m/s²）。在速度-時間圖上，斜率是加速度，線下的面積是位移。</p>
      <p>圖中用標準的指數衝刺曲線為一位假想的精英短跑運動員建模，最高速度 ${M.SPRINT.vmax} m/s。由這個模型算出的每 10 m 所用的時間：</p>
      ${tbl(['to', "時間 (s)", "10 m 分段用時（s）", "平均速率（m/s）"], M.SPLITS.map(s => [`${s.x} m`, f(s.t, 2), f(s.split, 2), f(s.vbar, 2)]))}
      <p>第一個 10 m 用 ${f(M.SPLITS[0].split, 2)} s；之後每個 10 m 用的時間更少，直到分段時間穩定在約 ${f(M.SPLITS[9].split, 2)} s。把 ${M.SPRINT.react} s 的反應時間加到 ${f(M.T100, 2)} s 的跑步時間上，從發令槍算起的時間是 ${f(M.TIME100, 2)} s。</p>
      <p>加速度在起點最大（這裡是 ${f(M.A0, 1)} m/s²），這就是為什麼離開起跑器的加速階段如此重要；到約 50–60 m 時，它幾乎為零。真實的短跑運動員接著在接近終點時會略微<i>減速</i>，而獲勝者往往是減速最少的那一位。</p>`,
    cam: { target: [ST.sprint, 4.4, 0], az: -6, el: 8, dist: 62 }, lit: 'velocity', look: {}, scene: 'sprint',
    fig: "一次 100 m 短跑",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "牛頓第一與第二定律", sub: "慣性；衝刺開始時的 F = ma",
    body: `
      <p class="lede">牛頓定律把力與運動聯繫起來。前兩條說明運動員的速度何時改變、改變多少。</p>
      <p><b>第一定律（慣性）。</b>物體保持靜止，或沿直線做勻速運動，除非有不平衡的（合）力作用在它上面。點球點上的球會待在那裡，直到被踢；全速奔跑的短跑運動員不需要向前的合力就能繼續前進，只需要足夠抵消阻力的力。</p>
      <p><b>第二定律。</b>物體的加速度與作用在它上面的合力成正比，方向相同：</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ma`)}</div>
      <p>圖中是離開起跑器的短跑運動員的受力圖。重力（${f(M.W_SPRINT)} N）與跑道的法向反作用力在垂直方向上平衡，所以垂直方向沒有加速度。在水平方向上，跑道對她釘鞋的摩擦力是不平衡的。質量為 ${M.SPRINT.m} kg，依模型的起始加速度 ${f(M.A0, 2)} m/s²:</p>
      <div class="eq">${tex(String.raw`F = ma = ${M.SPRINT.m} \times ${f(M.A0, 2)} = ${f(M.F_START)}\ \text{N}`)}</div>
      <p>隨著她加速，合力減小：${M.T_1S} s 後為 ${f(M.F_1S)} N,${M.T_4S} s 後為 ${f(M.F_4S)} N。她的速度（藍色）持續上升，但越來越慢。更重的運動員要得到同樣的加速度，需要更大的力：這就是慣性，用質量來度量。</p>`,
    cam: { target: [ST.newton - 3.4, 3.4, 0], az: -6, el: 8, dist: 46 }, lit: 'netforce', look: {}, scene: 'newton',
    fig: "起跑的受力分析圖",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "牛頓第三定律與地面反作用力", sub: "跳躍中的作用與反作用",
    body: `
      <p class="lede">運動員只有推某個東西，而它反過來推他，才能加速。反過來推的東西通常是地面。</p>
      <p><b>第三定律。</b>當物體 A 對物體 B 施加一個力時，B 對 A 施加一個大小相等、方向相反的力。這兩個力作用在<i>不同的</i>物體上，所以它們永遠不會相互抵消。</p>
      <p>圖中，跳躍者向下推地面（藍色）；地面以同樣大小的力向上推她，即<b>地面反作用力（GRF）</b>（紅色）。靜止站立時，GRF 等於她的重力 ${f(M.J_W)} N，合力為零。</p>
      <p>要跳起來，她推得更用力。假想的平均 GRF 為 ${M.JUMP.F} N，持續 ${M.JUMP.push} s:</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ${M.JUMP.F} - ${f(M.J_W)} = ${f(M.J_NET)}\ \text{N} \qquad a = \frac{${f(M.J_NET)}}{${M.JUMP.m}} = ${f(M.J_A, 2)}\ \text{m/s}^2`)}</div>
      <div class="eq">${tex(String.raw`v = at = ${f(M.J_A, 2)} \times ${M.JUMP.push} = ${f(M.J_V, 2)}\ \text{m/s} \qquad h = \frac{v^2}{2g} = ${f(M.J_H, 2)}\ \text{m}`)}</div>
      <p>地球也感受到她的推力，但它的質量太大，加速度小到無法測量。同樣的定律推動著游泳者（把水向後推）、賽艇運動員（槳葉劃水）與短跑運動員（向後並向下蹬跑道，跑道把她向前並向上推）。</p>`,
    cam: { target: [ST.third - 0.4, 4.0, 0], az: -8, el: 8, dist: 40 }, lit: 'grf', look: {}, scene: 'third',
    fig: "跳躍中的作用與反作用",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "動量與衝量", sub: "柔軟著地、僵硬著地與擒抱",
    body: `
      <p class="lede">動量是運動中的質量，改變它需要一個力作用一段時間。這段時間有多長，決定了力必須有多大。</p>
      <div class="eq">${tex(String.raw`p = mv \qquad \text{impulse} = F\,\Delta t = \Delta p`)}</div>
      <p><b>動量</b>（kg m/s）是向量。<b>衝量</b>（N s）是力-時間圖下的面積，等於動量的變化。</p>
      <p><b>著地。</b>一位 ${M.DROP.m} kg 的運動員從 ${M.DROP.h} m 高的箱子上走下，以 ${f(M.L_V, 2)} m/s 著地，需要消除 ${f(M.L_P)} kg m/s 的動量。無論她怎樣著地，衝量都相同，但力不同：</p>
      ${tbl(['landing', "停下所需時間", "平均額外力"], [["僵硬，腿伸直", `${M.DROP.stiff} s`, `${f(M.F_STIFF)} N`], ["柔和，膝與髖彎曲", `${M.DROP.soft} s`, `${f(M.F_SOFT)} N`]])}
      <p>圖中兩條力-時間曲線圍成的面積相同；彎曲關節把它分散到長 ${f(M.DROP.soft / M.DROP.stiff, 2)} 倍的時間裡，所以力小 ${f(M.DROP.soft / M.DROP.stiff, 2)} 倍。同樣的道理解釋了護墊、軟手套，以及接球時用手“緩衝”。（這些力是在體重之外的。）</p>
      <p><b>擒抱。</b>碰撞中總動量守恆。一位 ${M.TACKLE.m1} kg 的前鋒以 ${M.TACKLE.v1} m/s 奔跑，遇到一位 ${M.TACKLE.m2} kg 的後衛以 ${-M.TACKLE.v2} m/s 從相反方向跑來，兩人一起移動：</p>
      <div class="eq">${tex(String.raw`v = \frac{${M.TACKLE.m1}\times${M.TACKLE.v1} + ${M.TACKLE.m2}\times(${M.TACKLE.v2})}{${M.TACKLE.m1}+${M.TACKLE.m2}} = \frac{${M.T_P1} - ${-M.T_P2}}{${M.TACKLE.m1 + M.TACKLE.m2}} = ${f(M.T_V, 2)}\ \text{m/s}`)}</div>
      <p>這一對繼續沿前鋒的方向移動：動量更大的一方贏得這次碰撞。</p>`,
    cam: { target: [ST.landing, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'soft', look: {}, scene: 'landing',
    fig: "相同的衝量，兩種落地方式",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "拋體運動", sub: "鉛球的飛行",
    body: `
      <p class="lede">鉛球一旦離開手，運動員就再也不能改變它的路徑。只有重力（對重的鉛球來說，空氣阻力很小）決定它落在哪裡。</p>
      <p>把出手速度看作兩個獨立的部分：</p>
      <ul>
        <li><b>水平方向</b>：沒有水平方向的力，所以水平速度保持不變（第一定律）。圖中等時間間隔的點，在水平方向上間距相等。</li>
        <li><b>垂直方向</b>：重力始終以 ${M.G} m/s² 使鉛球向下加速（第二定律），所以它上升時變慢，在頂點停止上升，下落時變快。</li>
      </ul>
      <p>一次假想的投擲，速度 ${M.SHOT.v} m/s，角度 ${M.SHOT.deg}°，出手高度 ${M.SHOT.h} m:</p>
      <div class="eq">${tex(String.raw`v_x = ${M.SHOT.v}\cos${M.SHOT.deg}^\circ = ${f(M.S_VX, 2)}\ \text{m/s} \qquad v_y = ${M.SHOT.v}\sin${M.SHOT.deg}^\circ = ${f(M.S_VY, 2)}\ \text{m/s}`)}</div>
      <p>它上升 ${f(M.S_VY, 2)} / ${M.G} = ${f(M.S_TUP, 2)} s，到達 ${f(M.S_TOP, 2)} m 的最高點，總共 ${f(M.S_T, 2)} s 後落地（解 ${M.SHOT.h} + ${f(M.S_VY, 2)}<i>t</i> − ½ × ${M.G}<i>t</i>² = 0）。射程是水平速度乘以飛行時間：</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${f(M.S_VX, 2)} \times ${f(M.S_T, 2)} = ${f(M.S_R, 2)}\ \text{m}`)}</div>
      <p>路徑是一條<b>拋物線</b>。跳遠執動員的質心、投出或踢出的球，以及跳水運動員，只要空氣阻力很小，都沿著一條拋物線運動。</p>`,
    cam: { target: [ST.flight, 3.0, 0], az: -6, el: 6, dist: 58 }, lit: 'gravity', look: {}, scene: 'flight',
    fig: "鉛球的飛行軌跡",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "出手速度、角度與高度", sub: "是什麼決定拋射體飛多遠",
    body: `
      <p class="lede">出手瞬間的三件事決定了拋射體的射程：它的速度、角度與高度。速度最重要。</p>
      <p>從上一頁的投擲（${M.SHOT.v} m/s,${M.SHOT.deg}°,${M.SHOT.h} m）出發，一次只改變一個因素：</p>
      ${tbl(['release', "速率 (m/s)", 'angle', "高度 (m)", "射程（m）"], M.CASES.map(c => [c.name, f(c.v, 1), `${c.deg}°`, f(c.h, 1), f(c.R, 2)]))}
      <ul>
        <li><b>速度</b>：射程大致隨速度的平方增長，所以多 1 m/s 就多 ${f(M.CASES[1].R - M.CASES[0].R, 2)} m。這就是投擲者要訓練爆發力的原因。</li>
        <li><b>角度</b>：出手點與落點同高時，最佳角度是 45°。出手點高於落點時，最佳角度<i>小於</i> 45°：這次投擲是 ${f(M.S_OPT, 1)}°，射程 ${f(M.S_OPT_R, 2)} m。實際中，鉛球運動員的出手角度更接近 37°，因為他們在更平的角度上可以推得更快。</li>
        <li><b>高度</b>：更高的出手點使飛行更久；高個子的投擲者佔一點便宜。</li>
      </ul>
      <p>跳遠執動員的起跳角約為 18–22°，遠低於 45°：在起跳速度下（這裡假想為 ${M.LONG.v} m/s），他們在腳短暫接觸地面的時間裡無法產生很大的垂直速度，所以保持水平速度。起跳角 ${M.LONG.deg}°、落點同高時，質心在空中飛行 ${f(M.LONG_R, 2)} m；測得的成績要再加上起跳板之前與落地點之後的距離。</p>`,
    cam: { target: [ST.release, 4.0, 0], az: -6, el: 6, dist: 58 }, lit: 'angle', look: {}, scene: 'release',
    fig: "射程與出手角度的關係",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "質心", sub: "平衡點；福斯貝里背越式跳高",
    body: `
      <p class="lede">質心是可以把物體的全部質量看作集中在那裡的點。重力通過它起作用，在空中，無論四肢怎麼動，它都沿拋物線運動。</p>
      <p>人直立時，質心大約在髖部的高度，約為身高的 55%，位於薦骨的前方。只要身體改變形狀，它就會移動，而且它可以位於身體<i>之外</i>，就像在降體或弓身時那樣。各肢段的質量，佔體重的比例（近似）是：</p>
      ${tbl(['segment', "佔體重的份額"], M.SEG.map(([n, x]) => [n, `${Math.round(100 * x)}%`]))}
      <p><b>福斯貝里跳高。</b>跳高運動員頭先過桿，背對橫桿，然後弓身。頭、臂與腿在桿的兩側垂在桿的下方，所以質心可以從桿<i>下面</i>透過，而身體的每個部分都從上面過去。圖中，把弓起的身體建模為一條圓弧，越桿時質心在 ${M.FLOP.bar} m 的橫桿下方 ${f(M.COM_BELOW * 100)} cm。運動員越過的橫桿，比他們的質心曾經到達的高度還要高。</p>
      <p><b>穩定性。</b>當質心低、且位於寬闊的支撐面之上時，物體更穩定：摔跤運動員蹲下來並加寬站姿；處於預備姿勢的短跑運動員把質心放在很靠前的位置，靠近支撐面的邊緣，以便向前倒入跑動。</p>`,
    cam: { target: [ST.com - 2, 3.4, 0], az: -14, el: 10, dist: 44 }, lit: 'center', look: {}, scene: 'com',
    fig: "橫桿下方的質心",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "碰撞與恢復係數", sub: "球有多彈，以及為什麼這很重要",
    body: `
      <p class="lede">當球撞擊地面、球拍或球棒時，它的一部分動能以熱、聲音與形變的形式損失。恢復係數 <i>e</i> 度量還剩多少彈性。</p>
      <div class="eq">${tex(String.raw`e = \frac{\text{relative speed of separation}}{\text{relative speed of approach}} \qquad \text{dropped on a fixed surface: } e = \sqrt{\frac{h_{\text{bounce}}}{h_{\text{drop}}}}`)}</div>
      <p><i>e</i> 從 0（完全非彈性：物體黏在一起，如擒抱）到 1（完全彈性：沒有能量損失）。網球規則通過把球從 ${M.ITF.drop} cm 高處落到混凝土上來檢驗；它們必須反彈到 ${M.ITF.lo} 到 ${M.ITF.hi} cm 之間，也就是 <i>e</i> 在 ${f(M.E_LO, 2)} 到 ${f(M.E_HI, 2)} 之間。圖中的球反彈 ${M.BALL.bounce} cm:</p>
      <div class="eq">${tex(String.raw`e = \sqrt{\frac{${M.BALL.bounce}}{${M.BALL.drop}}} = ${f(M.E_BALL, 2)} \qquad v_{\text{in}} = ${f(M.V_IN, 2)}\ \text{m/s} \rightarrow v_{\text{out}} = ${f(M.V_OUT, 2)}\ \text{m/s}`)}</div>
      <p>每次彈跳達到前一次高度的 <i>e</i>² = ${f(M.E_BALL ** 2, 2)}:${M.BALL.drop}，然後是 ${[1, 2, 3].map(n => f(M.heightN(n))).join(', ')} cm。</p>
      <p><i>e</i> 取決於兩個表面、撞擊的速度與溫度。壁球在比賽前要加熱，因為冷的幾乎不彈；紅土場地給出比草地更慢、更高的彈跳；球拍的拍線、球棒的“甜區”和高爾夫球的球芯，全都是圍繞它們回還多少能量來設計的。</p>`,
    cam: { target: [ST.bounce - 0.5, 2.6, 0], az: -6, el: 6, dist: 58 }, lit: 'tennis', look: {}, scene: 'bounce',
    fig: "一個網球的彈跳",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "摩擦力", sub: "靜摩擦與動摩擦；抓地與打滑",
    body: `
      <p class="lede">摩擦力是兩個表面之間阻礙它們相互滑動的力。運動員需要它來蹬地，有時則希望它儘可能小。</p>
      <p>靜摩擦力與試圖使表面滑動的力相等，直到一個極限；一旦滑動，動摩擦力大致恆定，而且略小一些：</p>
      <div class="eq">${tex(String.raw`F_{\text{static}} \le \mu_s R \qquad F_{\text{kinetic}} = \mu_k R`)}</div>
      <p>其中 <i>R</i> 是法向反作用力，μ 是這兩個表面的摩擦係數。圖中一位運動員推一架 ${M.SLED.m} kg 的訓練雪橇（假想的係數 μ<sub>s</sub> = ${M.SLED.us},μ<sub>k</sub> = ${M.SLED.uk}）。<i>R</i> = ${M.SLED.m} × ${M.G} = ${f(M.SLED_R)} N，所以：</p>
      <ul>
        <li>在推力達到 μ<sub>s</sub><i>R</i> = ${f(M.F_SMAX)} N 之前，雪橇不會動：靜摩擦力隨推力而增大。</li>
        <li>一旦滑動，摩擦力降到 μ<sub>k</sub><i>R</i> = ${f(M.F_K)} N。要使它以恆定速度運動，她只需要這麼大的推力（第一定律：沒有合力，就沒有加速度）。</li>
      </ul>
      <p>摩擦力取決於表面以及它們被壓在一起的力度，而不取決於接觸面積。體育運動兩個方向都在調節它：釘鞋、鞋釘、鎂粉與橡膠鞋底提高 μ 以增加抓地力（在 μ<sub>s</sub> = ${M.SHOE.us} 的乾燥球場上，${SHOE_LABEL} 在打滑之前可以側向推出最多 ${f(M.SHOE_F)} N 的力），而滑雪板要打蠟、冰壺的冰面要刷、雪車的滑刃要拋光，以降低它。</p>`,
    cam: { target: [ST.friction, 3.6, 0], az: -6, el: 8, dist: 56 }, lit: 'fric', look: {}, scene: 'friction',
    fig: "雪橇上的摩擦",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "功、能量與功率", sub: "跳躍的能量從哪裡來",
    body: `
      <p class="lede">當力使物體沿力的方向移動時，就做了功；功率是做功有多快。爆發性的運動靠的是功率。</p>
      <div class="eq">${tex(String.raw`W = Fd \qquad E_k = \tfrac12 mv^2 \qquad E_p = mgh \qquad P = \frac{W}{t} = Fv`)}</div>
      <p>以第三定律那一頁的深蹲跳為例：${M.JUMP.m} kg,${M.JUMP.F} N 的地面反作用力，持續 ${M.JUMP.push} s。蹬地過程中髖部上升 ${f(M.J_D, 3)} m，所以：</p>
      <div class="eq">${tex(String.raw`W = ${M.JUMP.F} \times ${f(M.J_D, 3)} = ${f(M.W_PUSH)}\ \text{J} = \underbrace{${f(M.KE_TO)}\ \text{J}}_{E_k\ \text{at take-off}} + \underbrace{${f(M.PE_PUSH)}\ \text{J}}_{E_p\ \text{gained in the push}}`)}</div>
      <p>在空中，動能變成位能，使她再升高 ${f(M.J_H, 2)} m。蹬地的平均功率是 ${f(M.W_PUSH)} J / ${M.JUMP.push} s = ${f(M.P_AVG)} W，在起跳時（<i>Fv</i>）達到 ${f(M.P_PEAK)} W。同樣的功在一半的時間內完成，功率就會加倍：這就是為什麼增強式訓練與奧林匹克舉重訓練的目標是<i>快速</i>施力。</p>
      <p>能量守恆，但改變形式。撐桿跳運動員以約 ${M.VAULT.v} m/s 助跑；如果所有這些動能都變成高度，它會使質心升高 ${f(M.VAULT_H, 1)} m（v²/2g）。再加上質心起跳時的高度，以及從桿頂推離的一推，這就是撐桿跳運動員能越過約 6 m 的原因。</p>`,
    cam: { target: [ST.work, 3.6, 0], az: -6, el: 8, dist: 46 }, lit: 'workdone', look: {}, scene: 'work',
    fig: "跳躍中的能量",
  },
  {
    kicker: "B.2.2 · IB SEHS", title: "流體力學：阻力", sub: "空氣與水阻礙運動，而且速度越大，阻礙越強",
    body: `
      <p class="lede">空氣與水都是流體，任何在其中運動的物體都會受到阻礙。這種阻礙就是阻力，它是腳踏車手、游泳運動員與滑雪者在高速運動時要對抗的主要力。</p>
      <p>阻力的方向與運動方向相反，分為三種：</p>
      <ul>
        <li><b>表面（皮膚）阻力</b>：流體沿物體表面摩擦產生；穿光滑的泳衣、剪去體毛、戴泳帽可以減小。</li>
        <li><b>形狀（壓差）阻力</b>：物體身後低壓的尾流產生；採用<b>流線型</b>的外形並減小迎風面積可以減小。</li>
        <li><b>興波阻力</b>：游泳時在水面製造波浪所消耗的能量；出發或轉身後潛得更深可以減小。</li>
      </ul>
      <div class="eq">${tex(String.raw`F_D = \tfrac12 \rho v^2 C_D A`)}</div>
      <p>ρ 是流體的密度（空氣 ${M.RHO} kg/m³；水大約是它的 800 倍），<i>v</i> 是相對於流體的速率，<i>C</i><sub>D</sub> 是阻力係數（取決於形狀），<i>A</i> 是迎風面積。阻力與速率的<b>平方</b>成正比。以一位假設的腳踏車手在 ${M.V_RIDE} m/s 時為例：</p>
      ${tbl(['position', "C<sub>D</sub>A (m²)", "阻力 (N)", "功率與阻力（W）"], [['upright', M.CDA.upright, f(M.D_UP, 1), f(M.P_UP)], ['tucked', M.CDA.tuck, f(M.D_TUCK, 1), f(M.P_TUCK)]])}
      <p>所需功率等於阻力乘以速率，因此與速率的<b>立方</b>成正比。這裡壓低身體可節省 ${f(M.P_UP - M.P_TUCK)} W，這就是車手要俯身、穿緊身騎行服、結伴騎行的原因：<b>跟騎</b>在另一名車手的尾流中，阻力會大幅減小。</p>`,
    cam: { target: [ST.drag + 0.5, 3.0, 0], az: -6, el: 8, dist: 66 }, lit: 'dragf', look: {}, scene: 'drag',
    fig: "腳踏車手受到的阻力",
  },
  {
    kicker: "B.2.2 · IB SEHS HL", title: "浮力、升力與馬格努斯效應", sub: "漂浮、飛行與讓球曲彎",
    body: `
      <p class="lede">流體還能對物體施加側向與向上的力。游泳者因此能漂浮，鐵餅因此能滑翔，旋轉的球因此會曲彎。</p>
      <p><b>浮力。</b>流體中的物體會受到向上的力，大小等於它排開的流體的重力（阿基米德原理）。肺裡吸滿空氣會讓游泳者浮得更高。浮力通過<b>浮心</b>（在胸部）起作用，重力通過質心（靠近髖部）起作用，所以雙腿容易下沉，身體因此發生轉動：這是需要有力打腿的原因之一。</p>
      <p><b>升力</b>與氣流方向垂直。以一定<b>攻角</b>投出的鐵餅或標槍會把空氣向下偏轉，自己則被向上推（第三定律），飛行距離因此變長；跳臺滑雪運動員把身體展開成 V 形，也是同樣的原因。升力與阻力的形式相同，為 ½ρ<i>v</i>²<i>C</i><sub>L</sub><i>A</i>。</p>
      <p><b>馬格努斯效應。</b>旋轉的球會帶著空氣一起轉動，於是離開球的氣流向一側偏轉，球則被推向另一側（第三定律）。球被推向其表面運動方向與迎面氣流方向相同的那一側。上旋球使網球下墜；後旋球使高爾夫球上升；側旋球使任意球曲彎。</p>
      <p>在圖中（從上方俯視，數值為假設）一個 ${M.KICK.m} kg 的球以 ${M.KICK.v} m/s 的速度被踢出並帶有側旋。取 <i>C</i><sub>L</sub> = ${M.KICK.cl}：</p>
      <div class="eq">${tex(String.raw`F = \tfrac12 \rho C_L A v^2 = \tfrac12 \times ${M.RHO} \times ${M.KICK.cl} \times ${f(M.K_A, 4)} \times ${M.KICK.v}^2 = ${f(M.K_F, 2)}\ \text{N} \qquad a = \frac{F}{m} = ${f(M.K_ACC, 1)}\ \text{m/s}^2`)}</div>
      <p>球飛行 ${M.KICK.dist} m 需要 ${f(M.K_T, 1)} s，在這段時間裡它被彎出 ½<i>at</i>² = ${f(M.K_BEND, 1)} m：球從人牆外側踢出，又曲回到目標上；如果不旋轉，它就會偏出。</p>`,
    cam: { target: [ST.magnus - 0.5, 4.4, 0], az: -4, el: 8, dist: 56 }, lit: 'magnusf', look: {}, scene: 'magnus',
    fig: "任意球上的馬格努斯效應",
  },
  {
    kicker: "B.2.3 · IB SEHS", title: "動作分析", sub: "階段劃分、影片分析與測力板",
    body: `
      <p class="lede">生物力學專家把一項技能分成幾個階段，逐一測量，再把運動員與良好技術的模型相比較。主要有兩種測量工具：影片與測力板。</p>
      <p><b>階段。</b>大多數技能可分為<b>準備</b>（後擺、助跑、起跳前的下蹲）、<b>執行</b>（動作本身）與<b>恢復</b>（隨揮、落地）。分別分析它們，就能看出力在哪裡產生、在哪裡損失。</p>
      <p><b>影片分析</b>拍攝動作，常常在關節上貼標記點，再逐框測量角度、位移與速度。框率會限制它的精度：在每秒 ${M.FPS[0]} 框時，以 ${M.SPRINT.vmax} m/s 奔跑的短跑運動員每框之間移動 ${f(100 * M.FRAME_MOVE[0])} cm；在每秒 ${M.FPS[1]} 框時，則是 ${f(100 * M.FRAME_MOVE[1], 1)} cm。一台攝像機只能得到二維資料，即一個平面內的資料；幾台攝像機合起來才能得到三維資料。</p>
      <p><b>測力板</b>每秒多次測量地面反作用力。圖中是一位假設的 ${M.CMJ.m} kg 運動員的反向跳，力以體重為單位：</p>
      ${tbl(['phase', "從（s）", "到（s）"], M.PHASES.map(p => [p.name, f(p.from, 2), f(p.to, 2)]))}
      <p>在體重線以下，她向下加速；在體重線以上，她向上加速。從起點開始累加 (F − W) × Δt，就得到淨衝量，再除以質量就得到起跳速度：${f(M.CMJ_V, 2)} m/s，因此跳躍高度為 ${f(M.CMJ_V, 2)}² / (2 × ${M.G}) = ${f(100 * M.CMJ_H)} cm，騰空時間為 ${f(M.CMJ_FT, 2)} s。峰值力是體重的 ${f(M.PEAK_BW, 1)} 倍。</p>
      <p>教練也用同樣的資料來發現雙腿之間的不對稱、跟蹤疲勞程度，並判斷運動員是否可以傷癒復出。</p>`,
    cam: { target: [ST.analysis + 1.5, 2.8, 0], az: -6, el: 8, dist: 60 }, lit: 'trace', look: {}, scene: 'analysis',
    fig: "一條測力板曲線",
  },
];

const jf = s => [['phase', jump(s).name], ['force', `${f(jump(s).F)} N`]];
export const PLATES = {
  legs: { text: "這次跑步的每一段都是一個向量：有大小，也有方向。首尾相接地相加，就得到位移。", facts: () => M.LEGS.map(([x, y], i) => [`leg ${i + 1}`, `${Math.abs(x || y)} m ${x > 0 ? 'east' : x < 0 ? 'west' : 'north'}`]) },
  distance: { text: "路程：路徑的長度，是標量。", facts: () => [["全程", `${M.DIST} m`], ["平均速度", `${f(M.SPEED_AVG, 1)} m/s`]] },
  displacement: { text: "位移：從起點到終點的直線，是向量。", facts: () => [["全程", `${M.DISP} m 向北`], ["平均速度", `向北 ${f(M.VEL_AVG, 1)} m/s`]] },
  runner: { text: "從上方看到的邊鋒球員（假設）。", facts: () => [['time', `${M.RUN_S} s`]] },
  lane: { text: "100 m 的跑道，每 10 m 做一個標記；經過每個標記時顯示分段用時。", facts: () => [["最初 10 m", `${f(M.SPLITS[0].split, 2)} s`], ["最後 10 m", `${f(M.SPLITS[9].split, 2)} s`]] },
  sprinter: { text: "一位假設的精英短跑運動員：v = vmax（1 − e^（−t/τ））。", facts: s => [['time', `${f(Math.min(sprintT(s), M.T100), 2)} s`], ['position', `${f(Math.min(M.xAt(sprintT(s)), 100), 1)} m`]] },
  velocity: { text: "速度隨時間變化：斜率是加速度，面積是跑過的路程。", facts: s => [['velocity', `${f(M.vAt(sprintT(s)), 2)} m/s`], ['acceleration', `${f(M.aAt(sprintT(s)), 2)} m/s²`]] },
  ground: { text: "跑道向上推（正向力），也向前推（對釘鞋的摩擦力）。", facts: () => [["法向反作用力", `${f(M.W_SPRINT)} N`]] },
  athlete: { text: `這位短跑運動員，${M.SPRINT.m} kg。`, facts: () => [['weight', `${f(M.W_SPRINT)} N`], ['inertia', "由她的質量決定"]] },
  netforce: { text: "向前的非平衡力。F = ma：她接近最大速度時，這個力會變小。", facts: () => [["一開始", `${f(M.F_START)} N`], [`${M.T_1S} 秒後`, `${f(M.F_1S)} N`], [`${M.T_4S} 秒後`, `${f(M.F_4S)} N`]] },
  weightreaction: { text: "重力與正向力：二者平衡，所以垂直方向沒有加速度。", facts: () => [['each', `${f(M.W_SPRINT)} N`]] },
  vel: { text: "她的速度，在有淨力作用時不斷增大。", facts: () => [["最高速度", `${M.SPRINT.vmax} m/s`]] },
  floor: { text: "地面：它對運動員的推力與運動員對它的推力大小完全相等，方向相反。", facts: jf },
  jumper: { text: `一位 ${M.JUMP.m} kg 的運動員在做深蹲跳（假設的數值）。`, facts: () => [['weight', `${f(M.J_W)} N`], ["跳躍高度", `${f(M.J_H, 2)} m`]] },
  grf: { text: "地面反作用力：地面對運動員的力。大於體重時，她向上加速。", facts: s => [['now', `${f(jump(s).F)} N`], ['net', `${f(jump(s).F - (jump(s).F > 0 ? M.J_W : 0))} N`]] },
  onground: { text: "運動員對地面的推力：與地面反作用力大小相等、方向相反，作用在地面上。", facts: s => [['now', `${f(jump(s).F)} N，向下`]] },
  jweight: { text: "重力：地球對運動員的拉力，保持不變。", facts: () => [['weight', `${f(M.J_W)} N`]] },
  stiff: { text: "僵硬的落地使身體在很短時間內停下來，所以力很大。", facts: () => [['time', `${M.DROP.stiff} s`], ["平均額外力", `${f(M.F_STIFF)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  soft: { text: "柔與的落地會彎曲關節，把同樣的衝量分散到更長的時間裡。", facts: () => [['time', `${M.DROP.soft} s`], ["平均額外力", `${f(M.F_SOFT)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  thrower: { text: "投擲者：鉛球的整個飛行軌跡在出手時就已決定。", facts: () => [['speed', `${M.SHOT.v} m/s`], ['angle', `${M.SHOT.deg}°`], ['height', `${M.SHOT.h} m`]] },
  path: { text: "飛行路徑，一條拋物線。相等時間間隔的點在水平方向上間距相等。", facts: () => [['range', `${f(M.S_R, 2)} m`], ["飛行時間", `${f(M.S_T, 2)} s`], ['peak', `${f(M.S_TOP, 2)} m`]] },
  shot: { text: `${M.SHOT.m} kg 的鉛球。`, facts: s => { const p = M.shotAt(shotT(s)); return [['time', `${f(shotT(s), 2)} s`], ['position', `水平 ${f(p.x, 1)} m，向上 ${f(Math.max(p.y, 0), 1)} m`]]; } },
  svel: { text: "速度及其水平與垂直分量。", facts: s => { const p = M.shotAt(shotT(s)); return [['horizontal', `${f(p.vx, 2)} m/s（不變）`], ['vertical', `${f(p.vy, 2)} m/s`]]; } },
  gravity: { text: "重力，是飛行中唯一的力：它使垂直速度每秒改變 9.81 m/s。", facts: () => [['weight', `${f(M.SHOT.m * M.G, 1)} N`], ['acceleration', `${M.G} m/s² 向下`]] },
  ghosts: { text: "同樣的投擲，分別以 30° 與 45° 出手。", facts: () => [['30°', `${f(M.rangeOf(M.SHOT.v, 30, M.SHOT.h), 2)} m`], ['45°', `${f(M.rangeOf(M.SHOT.v, 45, M.SHOT.h), 2)} m`]] },
  optimum: { text: "從高於地面處出手時，最佳角度小於 45°。", facts: () => [['optimum', `${f(M.S_OPT, 1)}°`], ['range', `${f(M.S_OPT_R, 2)} m`]] },
  angle: { text: "出手角度在變化；速度與高度保持不變。", facts: s => { const d = M.sweepDeg(M.U(s, 'release')); return [['angle', `${f(d)}°`], ['range', `${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m`]]; } },
  bar: { text: "橫桿，從端面看。", facts: () => [['height', `${M.FLOP.bar} m`]] },
  arch: { text: "拱起的身體：頭與雙腿在橫桿兩側下垂於桿下。", facts: () => [["被建模為", "一段圓弧"]] },
  center: { text: "質心：它在空中沿拋物線運動，在這裡從橫桿下方經過。", facts: () => [["在越過時", `上方 ${f(M.COM_Y, 2)} m`], ["在橫桿下方", `${f(M.COM_BELOW * 100)} cm`]] },
  stander: { text: "直立時，質心靠近髖部。", facts: () => [['about', "身高的 55%"]] },
  ruler: { text: "網球的回彈測試：從混凝土地面上方落下，測量到球的底部。", facts: () => [['drop', `${M.ITF.drop} cm`], ["允許的回彈", `${M.ITF.lo}–${M.ITF.hi} cm`]] },
  tennis: { text: "球：每次彈跳只能回覆一部分速率。", facts: () => [['e', f(M.E_BALL, 2)], ["入射速度，出射速度", `${f(M.V_IN, 2)}, ${f(M.V_OUT, 2)} m/s`]] },
  heights: { text: "高度隨時間變化：每次彈跳的高度是上一次的 e² 倍。", facts: () => [1, 2, 3].map(n => [`bounce ${n}`, `${f(M.heightN(n))} cm`]) },
  turf: { text: "表面；它與雪橇底部共同決定 μ。", facts: () => [['μs', `${M.SLED.us}`], ['μk', `${M.SLED.uk}`]] },
  sled: { text: `一個 ${M.SLED.m} kg 的雪橇。`, facts: () => [["法向反作用力", `${f(M.SLED_R)} N`]] },
  push: { text: "運動員的推力。", facts: s => [['now', `${f(M.pushAt(M.U(s, 'friction')))} N`]] },
  fric: { text: "摩擦力：靜止時等於推力，滑動時則取動摩擦力的值。", facts: s => [['now', `${f(M.frictionAt(M.U(s, 'friction')))} N`], ['state', M.slipAt(M.U(s, 'friction')) ? 'kinetic' : 'static']] },
  limits: { text: "最大靜摩擦力與動摩擦力。", facts: () => [["μs R", `${f(M.F_SMAX)} N`], ["μk R", `${f(M.F_K)} N`]] },
  wjumper: { text: "第三定律那一頁的深蹲跳。", facts: () => [["起跳速度", `${f(M.J_V, 2)} m/s`], ["推蹬距離", `${f(M.J_D, 3)} m`]] },
  workdone: { text: "地面反作用力做的功：力 × 距離。", facts: () => [['work', `${f(M.W_PUSH)} J`], ["平均功率", `${f(M.P_AVG)} W`]] },
  ke: { text: "動能：½mv²。", facts: () => [["在起跳時", `${f(M.KE_TO)} J`]] },
  pe: { text: "從下蹲最低點起獲得的位能：mgh。", facts: () => [["在起跳時", `${f(M.PE_PUSH)} J`], ["在最高點", `${f(M.PE_PUSH + M.PE_TOP)} J`]] },
  cyclist: { text: "車手壓低身體：迎風面積更小，C<sub>D</sub>A 更小。", facts: () => [["C<sub>D</sub>A", `${M.CDA.tuck} m²`]] },
  bike: { text: "腳踏車；車輪與曲柄隨速度轉動。", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  dragf: { text: "壓低身體時的阻力：½ρv²C<sub>D</sub>A。速率加倍，阻力變為四倍。", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['speed', `${f(v, 1)} m/s`], ['drag', `${f(M.dragOf(M.CDA.tuck, v), 1)} N`], ['power', `${f(M.dragOf(M.CDA.tuck, v) * v)} W`]]; } },
  upright: { text: "同一名騎手坐直身體。", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['drag', `${f(M.dragOf(M.CDA.upright, v), 1)} N`]]; } },
  speed: { text: "速度：穿過靜止空氣的速率。", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  wall: { text: "防守人牆。", facts: () => [['distance', `${M.WALL} m`], ["球越過它", `向側面 ${f(-M.K_WALL_Y, 1)} m`]] },
  goal: { text: "球門。", facts: () => [['width', `${2 * M.GOAL_HALF} m`]] },
  straight: { text: "沒有旋轉時，球會沿發射方向筆直飛出。", facts: () => [["偏離目標", `距中心 ${f(M.K_BEND, 1)} m`]] },
  kick: { text: "旋轉的球及其彎曲的路徑。", facts: () => [['speed', `${M.KICK.v} m/s`], ['bend', `${f(M.K_BEND, 1)} m`]] },
  magnusf: { text: "馬格努斯力，與路徑垂直，指向表面運動方向與迎面氣流相同的那一側。", facts: () => [['force', `${f(M.K_F, 2)} N`], ["側向加速度", `${f(M.K_ACC, 1)} m/s²`]] },
  kvel: { text: "球的速度。", facts: () => [['speed', `${M.KICK.v} m/s`]] },
  plate: { text: "測力板：硬質平板下裝有應變片或壓電感測器。", facts: () => [['measures', "地面反作用力"]] },
  cmjumper: { text: `一位 ${M.CMJ.m} kg 的運動員做反向跳（假設的曲線）。`, facts: () => [["跳躍高度", `${f(100 * M.CMJ_H)} cm`]] },
  trace: { text: "力隨時間變化。體重線以上的面積減去體重線以下的面積，就是淨衝量。", facts: () => [["起跳速度", `${f(M.CMJ_V, 2)} m/s`], ["飛行時間", `${f(M.CMJ_FT, 2)} s`], ['peak', `${f(M.PEAK_BW, 1)} × 體重`]] },
  bodyweight: { text: "體重線。", facts: () => [["體重", `${f(M.CMJ_W)} N`]] },
};
