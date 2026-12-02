// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const jump = s => M.jumpAt(M.U(s, 'third'));
const sprintT = s => M.sprintT(M.U(s, 'sprint'));
const SHOE_LABEL = `体重 ${M.SHOE.m} kg の選手`;
const shotT = s => M.S_T * M.smooth(0.08, 0.74, M.U(s, 'flight'));

export const PAGES = [
  {
    kicker: "第11章", title: "スポーツにおける力", sub: "スカラーとベクトル、距離と変位",
    body: `
      <p class="lede">スポーツにおける動きはすべて、身体や物体が押されたり引かれたりしたものです。バイオメカニクスは、その運動をいくつかの量で記述します。まず各量について知るべきことは、向きがあるかどうかです。</p>
      <ul>
        <li><b>スカラー</b>は大きさだけをもちます。距離、速さ、質量、時間、エネルギーなど。</li>
        <li><b>ベクトル</b>は大きさと向きをもちます。変位、速度、加速度、力、運動量など。矢印で描きます。</li>
      </ul>
      <p><b>距離</b>は、たどった経路の長さです。<b>変位</b>は、始点から終点までの位置の直線的な変化で、向きをもちます。</p>
      <p>図では、ウィンガー（上から見た図、仮想データ）が東へ ${M.LEGS[0][0]} m、北へ ${M.LEGS[1][1]} m、西へ ${-M.LEGS[2][0]} m を ${M.RUN_S} 秒で走ります。距離は ${M.LEG_LEN.join(' + ')} = ${M.DIST} m だが、東向きと西向きの区間は打ち消し合うので、変位は北向きに ${M.DISP} m です。</p>
      <div class="eq">${tex(String.raw`\text{speed} = \frac{\text{distance}}{\text{time}} = \frac{${M.DIST}}{${M.RUN_S}} = ${f(M.SPEED_AVG, 1)}\ \text{m/s} \qquad \text{velocity} = \frac{\text{displacement}}{\text{time}} = \frac{${M.DISP}}{${M.RUN_S}} = ${f(M.VEL_AVG, 1)}\ \text{m/s north}`)}</div>
      <p>${M.LAP} m のトラック 1 周は、距離が ${M.LAP} m で変位がゼロなので、どんなに速く走っても 1 周の平均速度はゼロです。ベクトルは頭と尻をつないで足します。赤い変位の矢印は、3 つの区間の矢印の和です。</p>`,
    cam: { target: [ST.vectors - 1.9, 4.2, 0], az: -6, el: 8, dist: 50 }, lit: 'displacement', look: {}, scene: 'vectors',
    fig: "距離と変位",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "変位、速度、加速度：100 m走", sub: "区間タイム、速度–時間グラフ、そしてスプリンターが加速をやめるとき",
    body: `
      <p class="lede">100 m 走は、運動学の授業そのものです。スプリンターは静止から出発し、強く加速し、レースの後半はほぼ一定の速さで走ります。</p>
      <p><b>速度</b>は変位の変化の割合であり、<b>加速度</b>は速度の変化の割合です（m/s²）。速度–時間グラフでは、傾きが加速度、線の下の面積が変位です。</p>
      <p>この図は、標準的な指数関数型のスプリント曲線を使い、最高速度 ${M.SPRINT.vmax} m/s の仮想のエリートスプリンターをモデル化しています。このモデルから計算した 10 m ごとのタイムは次のとおりです。</p>
      ${tbl(['to', "時間 (s)", "10 m ごとのスプリット (s)", "平均の速さ (m/s)"], M.SPLITS.map(s => [`${s.x} m`, f(s.t, 2), f(s.split, 2), f(s.vbar, 2)]))}
      <p>最初の 10 m は ${f(M.SPLITS[0].split, 2)} 秒かかり、その後の 10 m は毎回それより短くなって、区間タイムは ${f(M.SPLITS[9].split, 2)} 秒付近に落ち着きます。走行時間の ${f(M.T100, 2)} 秒に反応時間 ${M.SPRINT.react} 秒を足すと、号砲からのタイムは ${f(M.TIME100, 2)} 秒になります。</p>
      <p>加速度はスタートで最大になり（ここでは ${f(M.A0, 1)} m/s²）、そのためブロックからのドライブ局面がとても重要です。50–60 m あたりまでにはほぼゼロになります。実際のスプリンターはその後、終盤でわずかに<i>減速</i>し、勝つのは最も減速しなかった選手であることが多いです。</p>`,
    cam: { target: [ST.sprint, 4.4, 0], az: -6, el: 8, dist: 62 }, lit: 'velocity', look: {}, scene: 'sprint',
    fig: "100 m のスプリント",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "ニュートンの第1法則と第2法則", sub: "慣性：スプリント開始時の F = ma",
    body: `
      <p class="lede">ニュートンの法則は、力と運動を結びつけます。最初の二つは、選手の速度がいつ、どれだけ変わるかを教えてくれます。</p>
      <p><b>第一法則（慣性）。</b>物体は、つり合っていない力（合力）がはたらかないかぎり、静止し続けるか、一定の速度で直線上を動き続けます。ペナルティスポットのボールは、蹴られるまでそこにとどまります。最高速度で走るスプリンターは、走り続けるために前向きの合力を必要とせず、抵抗とつり合うだけの力があればよいです。</p>
      <p><b>第二法則。</b>物体の加速度は、はたらく合力に比例し、同じ向きです。</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ma`)}</div>
      <p>図は、ブロックを離れるスプリンターの自由物体図です。重力（${f(M.W_SPRINT)} N）とトラックからの垂直抗力は鉛直方向でつり合うので、鉛直方向の加速度はありません。水平方向では、トラックがスパイクに及ぼす摩擦力がつり合っていません。質量 ${M.SPRINT.m} kg とモデルのスタート時の加速度 ${f(M.A0, 2)} m/s² から次のようになります。</p>
      <div class="eq">${tex(String.raw`F = ma = ${M.SPRINT.m} \times ${f(M.A0, 2)} = ${f(M.F_START)}\ \text{N}`)}</div>
      <p>速くなるにつれて合力は小さくなります。${M.T_1S} 秒後には ${f(M.F_1S)} N、${M.T_4S} 秒後には ${f(M.F_4S)} N です。速度（青）は上がり続けるが、上がり方はだんだん緩やかになります。体重の重い選手は、同じ加速度を得るのにより大きな力が要ります。これが慣性であり、質量で測ります。</p>`,
    cam: { target: [ST.newton - 3.4, 3.4, 0], az: -6, el: 8, dist: 46 }, lit: 'netforce', look: {}, scene: 'newton',
    fig: "スプリントのスタートの自由物体図",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "ニュートンの第三法則と床反力", sub: "ジャンプにおける作用と反作用",
    body: `
      <p class="lede">選手が加速できるのは、押し返してくるものを押すときだけです。押し返すものは、たいていは地面です。</p>
      <p><b>第三法則。</b>物体 A が物体 B に力を及ぼすと、B も A に大きさが等しく向きが逆の力を及ぼします。この二つの力は<i>別々の</i>物体にはたらくので、打ち消し合うことはありません。</p>
      <p>図では、ジャンパーが地面を下向きに押し（青）、地面は同じ大きさの力で彼女を上向きに押します。これが<b>床反力（GRF）</b>（赤）です。静止して立っているとき、GRF は体重の ${f(M.J_W)} N に等しく、合力はゼロです。</p>
      <p>跳ぶために、彼女はもっと強く押します。平均 GRF を仮に ${M.JUMP.F} N、時間を ${M.JUMP.push} 秒とすると次のようになります。</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ${M.JUMP.F} - ${f(M.J_W)} = ${f(M.J_NET)}\ \text{N} \qquad a = \frac{${f(M.J_NET)}}{${M.JUMP.m}} = ${f(M.J_A, 2)}\ \text{m/s}^2`)}</div>
      <div class="eq">${tex(String.raw`v = at = ${f(M.J_A, 2)} \times ${M.JUMP.push} = ${f(M.J_V, 2)}\ \text{m/s} \qquad h = \frac{v^2}{2g} = ${f(M.J_H, 2)}\ \text{m}`)}</div>
      <p>地球も彼女の押す力を受けるが、質量があまりに大きいので、その加速度は測れないほど小さいです。同じ法則が、水泳選手（水を後ろへ押す）、ボート選手（水をとらえるブレード）、スプリンター（トラックを後ろ下へ押すと、トラックが彼女を前上へ押す）を動かしています。</p>`,
    cam: { target: [ST.third - 0.4, 4.0, 0], az: -8, el: 8, dist: 40 }, lit: 'grf', look: {}, scene: 'third',
    fig: "ジャンプにおける作用と反作用",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "運動量と力積", sub: "柔らかい着地、硬い着地、そしてタックル",
    body: `
      <p class="lede">運動量は動いている質量であり、それを変えるには、ある時間にわたってはたらく力が要ります。その時間の長さが、必要な力の大きさを決めます。</p>
      <div class="eq">${tex(String.raw`p = mv \qquad \text{impulse} = F\,\Delta t = \Delta p`)}</div>
      <p><b>運動量</b>（kg m/s）はベクトルです。<b>力積</b>（N s）は力–時間グラフの下の面積で、運動量の変化に等しいです。</p>
      <p><b>着地。</b>質量 ${M.DROP.m} kg の選手が高さ ${M.DROP.h} m の箱から降り、${f(M.L_V, 2)} m/s で着地します。取り除くべき運動量は ${f(M.L_P)} kg m/s です。力積はどう着地しても同じだが、力は同じではありません。</p>
      ${tbl(['landing', "止まるまでの時間", "平均の追加の力"], [["かたく、脚を伸ばしたまま", `${M.DROP.stiff} s`, `${f(M.F_STIFF)} N`], ["やわらかく、膝と股関節を曲げて", `${M.DROP.soft} s`, `${f(M.F_SOFT)} N`]])}
      <p>図では、二つの力–時間曲線が同じ面積を囲んでいます。関節を曲げると、それが ${f(M.DROP.soft / M.DROP.stiff, 2)} 倍の長さに引き延ばされ、力は ${f(M.DROP.soft / M.DROP.stiff, 2)} 分の一になります。同じ考え方で、クラッシュマット、パッド入りのグローブ、ボールを捕るときに手を引いて「受け流す」動作も説明できます。（これらの力は体重に上乗せされます。）</p>
      <p><b>タックル。</b>衝突では、全体の運動量が保存されます。質量 ${M.TACKLE.m1} kg のフォワードが ${M.TACKLE.v1} m/s で走り、質量 ${M.TACKLE.m2} kg のバックが逆向きに ${-M.TACKLE.v2} m/s で走ってきて、二人はぶつかって一緒に動き出します。</p>
      <div class="eq">${tex(String.raw`v = \frac{${M.TACKLE.m1}\times${M.TACKLE.v1} + ${M.TACKLE.m2}\times(${M.TACKLE.v2})}{${M.TACKLE.m1}+${M.TACKLE.m2}} = \frac{${M.T_P1} - ${-M.T_P2}}{${M.TACKLE.m1 + M.TACKLE.m2}} = ${f(M.T_V, 2)}\ \text{m/s}`)}</div>
      <p>二人はフォワードの向きに動き続けます。運動量の大きいほうが衝突に勝つのです。</p>`,
    cam: { target: [ST.landing, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'soft', look: {}, scene: 'landing',
    fig: "同じ力積、2通りの着地",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "放物運動", sub: "砲丸投げの飛行",
    body: `
      <p class="lede">砲丸が手を離れると、選手はもうその経路を変えられません。重力だけ（重い砲丸では空気抵抗はごくわずか）が、落ちる場所を決めます。</p>
      <p>投射時の速度を、独立した二つの成分として扱います。</p>
      <ul>
        <li><b>水平方向：</b>水平方向の力はないので、水平方向の速度は一定のままです（第一法則）。図の点は等しい時間間隔で打たれており、横方向に等間隔に並びます。</li>
        <li><b>鉛直方向：</b>重力が砲丸を終始 ${M.G} m/s² で下向きに加速します（第二法則）。そのため、上昇中は遅くなり、頂点で上昇が止まり、下降中は速くなります。</li>
      </ul>
      <p>仮に、${M.SHOT.v} m/s、${M.SHOT.deg}°、高さ ${M.SHOT.h} m から投げたとすると次のようになります。</p>
      <div class="eq">${tex(String.raw`v_x = ${M.SHOT.v}\cos${M.SHOT.deg}^\circ = ${f(M.S_VX, 2)}\ \text{m/s} \qquad v_y = ${M.SHOT.v}\sin${M.SHOT.deg}^\circ = ${f(M.S_VY, 2)}\ \text{m/s}`)}</div>
      <p>砲丸は ${f(M.S_VY, 2)} / ${M.G} = ${f(M.S_TUP, 2)} 秒かけて高さ ${f(M.S_TOP, 2)} m の頂点まで上がり、全部で ${f(M.S_T, 2)} 秒後に着地します（${M.SHOT.h} + ${f(M.S_VY, 2)}<i>t</i> − ½ × ${M.G}<i>t</i>² = 0 を解く）。飛距離は、水平方向の速さに滞空時間をかけたものです。</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${f(M.S_VX, 2)} \times ${f(M.S_T, 2)} = ${f(M.S_R, 2)}\ \text{m}`)}</div>
      <p>経路は<b>放物線</b>です。走り幅跳びの選手の重心、投げたり蹴ったりしたボール、飛び込み選手は、空気抵抗が小さいかぎり、どれも放物線を描きます。</p>`,
    cam: { target: [ST.flight, 3.0, 0], az: -6, el: 6, dist: 58 }, lit: 'gravity', look: {}, scene: 'flight',
    fig: "砲丸の飛行",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "リリースの速さ、角度、高さ", sub: "投射体がどこまで飛ぶかを決めるもの",
    body: `
      <p class="lede">投射体の飛距離は、離れる瞬間の三つの要素、すなわち速さ、角度、高さで決まります。最も効くのは速さです。</p>
      <p>前のページの投擲（${M.SHOT.v} m/s、${M.SHOT.deg}°、${M.SHOT.h} m）から、要素を一つずつ変えてみます。</p>
      ${tbl(['release', "速さ (m/s)", 'angle', "高さ (m)", "射程 (m)"], M.CASES.map(c => [c.name, f(c.v, 1), `${c.deg}°`, f(c.h, 1), f(c.R, 2)]))}
      <ul>
        <li><b>速さ：</b>飛距離はおよそ速さの 2 乗に比例して伸びるので、1 m/s 速くなると ${f(M.CASES[1].R - M.CASES[0].R, 2)} m 加わります。投擲選手がパワーを鍛えるのはこのためです。</li>
        <li><b>角度：</b>投げ出す高さと着地の高さが同じなら、最適な角度は 45° です。着地点より高いところから投げ出すなら、最適な角度は 45° より<i>小さく</i>なります。この投擲では ${f(M.S_OPT, 1)}° で、${f(M.S_OPT_R, 2)} m になります。実際の砲丸投げの選手は 37° 近くで投げ出します。角度が浅いほうが速く押し出せるからです。</li>
        <li><b>高さ：</b>投げ出す位置が高いと滞空時間が長くなり、背の高い選手はわずかに有利です。</li>
      </ul>
      <p>走り幅跳びの選手は、45° よりずっと低い約 18–22° で踏み切ります。踏み切り速度（ここでは仮に ${M.LONG.v} m/s）では、足が接地する短い間に大きな鉛直速度を生み出せないので、水平方向の速さを保つのです。踏み切り角 ${M.LONG.deg}° で着地の高さが同じなら、重心は空中を ${f(M.LONG_R, 2)} m 進みます。公式記録の跳躍距離は、踏み切り板の手前の距離と着地点の後ろの距離を足したものです。</p>`,
    cam: { target: [ST.release, 4.0, 0], az: -6, el: 6, dist: 58 }, lit: 'angle', look: {}, scene: 'release',
    fig: "リリース角に対する射程",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "重心", sub: "重心の位置、背面跳び",
    body: `
      <p class="lede">重心は、物体の全質量がそこに集中しているとみなせる点です。重力は重心を通ってはたらき、空中では、手足がどう動いても重心は放物線を描きます。</p>
      <p>まっすぐ立った人の重心は、およそ腰の高さ、身長の約 55% のところにあり、仙骨のすぐ前にあります。体の形が変わるたびに動き、屈身や反り身のように、体の<i>外</i>にくることもあります。体の各部分の質量が体重に占める割合（概数）は次のとおりです。</p>
      ${tbl(['segment', "体質量に占める割合"], M.SEG.map(([n, x]) => [n, `${Math.round(100 * x)}%`]))}
      <p><b>背面跳び。</b>走り高跳びの選手は、頭から、バーに背を向けてバーを越え、体を反らせます。頭、腕、脚がバーの両側に垂れ下がるので、体のどの部分もバーの上を越えているのに、重心はバーの<i>下</i>を通ることができます。図では、反らせた体を円弧とみなしてモデル化すると、バーを越える瞬間、重心は ${M.FLOP.bar} m のバーより ${f(M.COM_BELOW * 100)} cm 下にあります。選手は、自分の重心が到達するどの高さよりも高いバーを越えるのです。</p>
      <p><b>安定性。</b>物体は、重心が低く、広い支持基底面の上にあるほど安定します。レスラーは身をかがめて足幅を広げます。セットの姿勢のスプリンターは、重心を支持基底面の縁近くまで大きく前に置き、前へ倒れ込むようにして走り出します。</p>`,
    cam: { target: [ST.com - 2, 3.4, 0], az: -14, el: 10, dist: 44 }, lit: 'center', look: {}, scene: 'com',
    fig: "バーの下を通る重心",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "衝突と反発係数", sub: "ボールのはずみやすさと、それが重要な理由",
    body: `
      <p class="lede">ボールが地面、ラケット、バットに当たると、運動エネルギーの一部が熱、音、変形として失われます。反発係数 <i>e</i> は、どれだけのはずみが残るかを表します。</p>
      <div class="eq">${tex(String.raw`e = \frac{\text{relative speed of separation}}{\text{relative speed of approach}} \qquad \text{dropped on a fixed surface: } e = \sqrt{\frac{h_{\text{bounce}}}{h_{\text{drop}}}}`)}</div>
      <p><i>e</i> は 0（完全非弾性：タックルのように物体がくっつく）から 1（完全弾性：エネルギーが失われない）までの値をとります。テニスのルールでは、ボールをコンクリートの上へ ${M.ITF.drop} cm の高さから落として検査し、跳ね上がる高さは ${M.ITF.lo} から ${M.ITF.hi} cm の間でなければなりません。つまり <i>e</i> は ${f(M.E_LO, 2)} から ${f(M.E_HI, 2)} の間です。図のボールは ${M.BALL.bounce} cm 跳ね返ります。</p>
      <div class="eq">${tex(String.raw`e = \sqrt{\frac{${M.BALL.bounce}}{${M.BALL.drop}}} = ${f(M.E_BALL, 2)} \qquad v_{\text{in}} = ${f(M.V_IN, 2)}\ \text{m/s} \rightarrow v_{\text{out}} = ${f(M.V_OUT, 2)}\ \text{m/s}`)}</div>
      <p>バウンドのたびに、前の高さの <i>e</i>² = ${f(M.E_BALL ** 2, 2)} まで上がります。つまり ${M.BALL.drop}、次に ${[1, 2, 3].map(n => f(M.heightN(n))).join(', ')} cm となります。</p>
      <p><i>e</i> は、両方の表面、衝突の速さ、温度によって決まります。スカッシュのボールは、冷えているとほとんど弾まないので、プレー前に温めます。クレーコートは芝よりもゆっくりした高いバウンドになります。ラケットのガット、バットの「スイートスポット」、ゴルフボールのコアは、どれもエネルギーをどれだけ返すかを軸に設計されています。</p>`,
    cam: { target: [ST.bounce - 0.5, 2.6, 0], az: -6, el: 6, dist: 58 }, lit: 'tennis', look: {}, scene: 'bounce',
    fig: "テニスボールのバウンド",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "摩擦力", sub: "静止摩擦と動摩擦、グリップとすべり",
    body: `
      <p class="lede">摩擦は、二つの面が互いに滑ろうとするのを妨げる力です。選手は地面を蹴るために摩擦を必要とするが、できるだけ小さくしたいときもあります。</p>
      <p>静止摩擦は、面を滑らせようとする力と、ある限界までつり合います。滑り出すと、動摩擦はほぼ一定で、少し小さくなります。</p>
      <div class="eq">${tex(String.raw`F_{\text{static}} \le \mu_s R \qquad F_{\text{kinetic}} = \mu_k R`)}</div>
      <p>ここで <i>R</i> は垂直抗力、μ は二つの面の摩擦係数です。図では、選手が質量 ${M.SLED.m} kg のトレーニング用そりを押しています（仮の係数 μ<sub>s</sub> = ${M.SLED.us}、μ<sub>k</sub> = ${M.SLED.uk}）。<i>R</i> = ${M.SLED.m} × ${M.G} = ${f(M.SLED_R)} N なので、次のようになります。</p>
      <ul>
        <li>そりは、押す力が μ<sub>s</sub><i>R</i> = ${f(M.F_SMAX)} N に達するまで動きません。静止摩擦は、押す力とともに大きくなります。</li>
        <li>滑り出すと、摩擦は μ<sub>k</sub><i>R</i> = ${f(M.F_K)} N に下がります。一定の速さで動かし続けるには、その分だけ押せばよいです（第一法則：合力がなければ加速度もない）。</li>
      </ul>
      <p>摩擦は、面の性質と押しつける強さで決まり、接触面積には依存しません。スポーツは摩擦を両方向に利用します。スパイク、スタッド、チョーク、ゴム底は μ を高めてグリップを得る（乾いたコート（μ<sub>s</sub> = ${M.SHOE.us}）では、${SHOE_LABEL} は滑るまでに最大 ${f(M.SHOE_F)} N の力で横に押せる）。一方、スキーにはワックスを塗り、カーリングのアイスは掃き、ボブスレーのランナーは磨いて、摩擦を下げます。</p>`,
    cam: { target: [ST.friction, 3.6, 0], az: -6, el: 8, dist: 56 }, lit: 'fric', look: {}, scene: 'friction',
    fig: "そりにはたらく摩擦",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "仕事、エネルギー、仕事率", sub: "ジャンプのエネルギーの出どころ",
    body: `
      <p class="lede">仕事は、力が物体をその向きに動かしたときになされ、パワーはその仕事がどれだけ速くなされるかです。爆発的なスポーツは、パワーが決め手となります。</p>
      <div class="eq">${tex(String.raw`W = Fd \qquad E_k = \tfrac12 mv^2 \qquad E_p = mgh \qquad P = \frac{W}{t} = Fv`)}</div>
      <p>第三法則のページのスクワットジャンプを考えます。質量 ${M.JUMP.m} kg、床反力 ${M.JUMP.F} N、時間 ${M.JUMP.push} 秒です。押している間に腰は ${f(M.J_D, 3)} m 上がるので、次のようになります。</p>
      <div class="eq">${tex(String.raw`W = ${M.JUMP.F} \times ${f(M.J_D, 3)} = ${f(M.W_PUSH)}\ \text{J} = \underbrace{${f(M.KE_TO)}\ \text{J}}_{E_k\ \text{at take-off}} + \underbrace{${f(M.PE_PUSH)}\ \text{J}}_{E_p\ \text{gained in the push}}`)}</div>
      <p>空中では運動エネルギーが位置エネルギーに変わり、彼女はさらに ${f(M.J_H, 2)} m 上がります。押す間の平均パワーは ${f(M.W_PUSH)} J / ${M.JUMP.push} s = ${f(M.P_AVG)} W で、踏み切りの瞬間（<i>Fv</i>）には ${f(M.P_PEAK)} W に達します。同じ仕事を半分の時間でこなせば、パワーは 2 倍になります。プライオメトリクスやオリンピックリフトのトレーニングが、<i>素早く</i>力を発揮することを目指すのはこのためです。</p>
      <p>エネルギーは保存されるが、形を変えます。棒高跳びの選手は約 ${M.VAULT.v} m/s で助走してきます。その運動エネルギーがすべて高さに変わるなら、重心を ${f(M.VAULT_H, 1)} m 持ち上げます（v²/2g）。これに踏み切り時の重心の高さと、ポールの先を押す分を加えると、選手が約 6 m を越える理由になります。</p>`,
    cam: { target: [ST.work, 3.6, 0], az: -6, el: 8, dist: 46 }, lit: 'workdone', look: {}, scene: 'work',
    fig: "ジャンプにおけるエネルギー",
  },
  {
    kicker: "B.2.2 · IB SEHS", title: "流体力学：抗力", sub: "空気と水は運動に抵抗し、速さが増すほどますます強くなる",
    body: `
      <p class="lede">空気も水も流体で、その中を動くものは抵抗を受けます。この抵抗（ドラッグ）は、自転車の選手や水泳選手、スキー選手が高速で受ける主な力です。</p>
      <p>抵抗は運動と反対向きにはたらきます。次の3つの形があります。</p>
      <ul>
        <li><b>表面（摩擦）抵抗</b>：流体が表面をこすることで生じます。なめらかなスーツ、剃った肌、スイムキャップで小さくなります。</li>
        <li><b>形状（圧力）抵抗</b>：体の後ろにできる低圧の渦（後流）による。<b>流線形</b>の形と小さな前面投影面積で小さくなります。</li>
        <li><b>造波抵抗</b>：水泳で、水面に波をつくるために使われるエネルギー。スタートやターンのあと深く泳ぐと小さくなります。</li>
      </ul>
      <div class="eq">${tex(String.raw`F_D = \tfrac12 \rho v^2 C_D A`)}</div>
      <p>ρ は流体の密度（空気は ${M.RHO} kg/m³、水は約800倍）、<i>v</i> は流体に対する速さ、<i>C</i><sub>D</sub> は抵抗係数（形で決まる）、<i>A</i> は前面投影面積です。抵抗は速さの<b>2乗</b>に比例して増えます。仮に ${M.V_RIDE} m/s で走る自転車の選手を考えます。</p>
      ${tbl(['position', "C<sub>D</sub>A (m²)", "抗力 (N)", "抗力に対する仕事率 (W)"], [['upright', M.CDA.upright, f(M.D_UP, 1), f(M.P_UP)], ['tucked', M.CDA.tuck, f(M.D_TUCK, 1), f(M.P_TUCK)]])}
      <p>必要な仕事率は「抵抗 × 速さ」なので、速さの<b>3乗</b>に比例して増えます。ここでは前かがみの姿勢で ${f(M.P_UP - M.P_TUCK)} W 節約できます。選手が身をかがめ、スキンスーツを着て、集団で走るのはこのためです。ほかの選手の後ろで走る<b>ドラフティング</b>は、抵抗を大きく減らします。</p>`,
    cam: { target: [ST.drag + 0.5, 3.0, 0], az: -6, el: 8, dist: 66 }, lit: 'dragf', look: {}, scene: 'drag',
    fig: "自転車選手にはたらく抗力",
  },
  {
    kicker: "B.2.2 · IB SEHS HL", title: "浮力、揚力、マグヌス効果", sub: "浮き、飛び、ボールを曲げる",
    body: `
      <p class="lede">流体は、物体を横や上に押すこともできます。水泳選手が浮かぶのも、円盤が滑空するのも、回転するボールが曲がるのも、このためです。</p>
      <p><b>浮力。</b>流体の中の物体は、押しのけた流体の重さに等しい力で上に押されます（アルキメデスの原理）。肺に空気をいっぱい入れると、体はより高く浮きます。浮力は<b>浮心</b>（胸のあたり）を通ってはたらき、重力は重心（腰の近く）を通ってはたらくので、脚は沈みやすく、体は回転します。強いキックが必要な理由の1つです。</p>
      <p><b>揚力</b>は流れに対して直角にはたらきます。<b>迎え角</b>をつけて投げた円盤や槍は、空気を下向きに押しやり、その反作用（第3法則）で上に押されて、飛距離がのびます。スキージャンプの選手がV字に開くのも同じ理由です。揚力は抵抗と同じ形で、½ρ<i>v</i>²<i>C</i><sub>L</sub><i>A</i> と表せます。</p>
      <p><b>マグヌス効果。</b>回転するボールは周りの空気を引きずるので、ボールから出ていく流れは片側に曲げられ、ボールは反対側に押されます（第3法則）。ボールは、表面の動く向きが、そばを流れる空気と同じ向きになっている側に押されます。トップスピンはテニスボールを落とし、バックスピンはゴルフボールを浮き上がらせ、横回転はフリーキックを曲げます。</p>
      <p>図（真上から見たもの、仮の数値）では、${M.KICK.m} kg のボールが横回転をかけられて ${M.KICK.v} m/s で蹴られます。<i>C</i><sub>L</sub> = ${M.KICK.cl} とすると、</p>
      <div class="eq">${tex(String.raw`F = \tfrac12 \rho C_L A v^2 = \tfrac12 \times ${M.RHO} \times ${M.KICK.cl} \times ${f(M.K_A, 4)} \times ${M.KICK.v}^2 = ${f(M.K_F, 2)}\ \text{N} \qquad a = \frac{F}{m} = ${f(M.K_ACC, 1)}\ \text{m/s}^2`)}</div>
      <p>ボールが ${M.KICK.dist} m 進むのにかかる ${f(M.K_T, 1)} s の間に、ボールは ½<i>at</i>² = ${f(M.K_BEND, 1)} m 曲がります。壁の外側に蹴り出されたボールがゴールに向かって曲がって戻ります。回転がなければ外れていたところです。</p>`,
    cam: { target: [ST.magnus - 0.5, 4.4, 0], az: -4, el: 8, dist: 56 }, lit: 'magnusf', look: {}, scene: 'magnus',
    fig: "フリーキックにおけるマグヌス効果",
  },
  {
    kicker: "B.2.3 · IB SEHS", title: "動作分析", sub: "局面、ビデオ分析、フォースプレート",
    body: `
      <p class="lede">バイオメカニクスの研究者は、1つの技能を局面に分け、それぞれを測定し、優れた技術のモデルと選手を比べます。測定の大半は2つの道具で行います。ビデオとフォースプレートです。</p>
      <p><b>局面。</b>ほとんどの技能は、<b>準備</b>（バックスイング、助走、跳ぶ前の沈み込み）、<b>実行</b>（動作そのもの）、<b>回復</b>（フォロースルー、着地）に分けられます。局面ごとに分析すると、力がどこで生まれ、どこで失われるかが見えてきます。</p>
      <p><b>ビデオ分析</b>は動きを撮影し、多くは関節にマーカーをつけて、角度・変位・速度をコマごとに測ります。フレームレートが限界を決めます。毎秒 ${M.FPS[0]} コマでは、${M.SPRINT.vmax} m/s で走る短距離選手はコマの間に ${f(100 * M.FRAME_MOVE[0])} cm 動き、毎秒 ${M.FPS[1]} コマでは ${f(100 * M.FRAME_MOVE[1], 1)} cm です。カメラ1台では1つの平面内の2次元データが得られ、複数台では3次元データが得られます。</p>
      <p><b>フォースプレート</b>は、床反力を毎秒何度も測ります。図は、仮の ${M.CMJ.m} kg の選手によるカウンタームーブメントジャンプで、力は体重を単位にしています。</p>
      ${tbl(['phase', "開始 (s)", "終了 (s)"], M.PHASES.map(p => [p.name, f(p.from, 2), f(p.to, 2)]))}
      <p>体重の線より下では彼女は下向きに加速し、上では上向きに加速します。開始から (F − W) × Δt を足し合わせると正味の力積が得られ、これを質量で割ると踏み切りの速度 ${f(M.CMJ_V, 2)} m/s が求まります。したがってジャンプの高さは ${f(M.CMJ_V, 2)}² / (2 × ${M.G}) = ${f(100 * M.CMJ_H)} cm、滞空時間は ${f(M.CMJ_FT, 2)} s です。力のピークは体重の ${f(M.PEAK_BW, 1)} 倍でした。</p>
      <p>コーチは同じデータを使って、左右の脚の差を見つけたり、疲労を追跡したり、けがからの復帰の準備ができているかを判断したりします。</p>`,
    cam: { target: [ST.analysis + 1.5, 2.8, 0], az: -6, el: 8, dist: 60 }, lit: 'trace', look: {}, scene: 'analysis',
    fig: "フォースプレートの記録",
  },
];

const jf = s => [['phase', jump(s).name], ['force', `${f(jump(s).F)} N`]];
export const PLATES = {
  legs: { text: "走りの各区間はベクトルで、大きさと向きをもちます。頭から尾へつなぐと、変位になります。", facts: () => M.LEGS.map(([x, y], i) => [`leg ${i + 1}`, `${Math.abs(x || y)} m ${x > 0 ? 'east' : x < 0 ? 'west' : 'north'}`]) },
  distance: { text: "距離：道のりの長さで、スカラー。", facts: () => [["全行程", `${M.DIST} m`], ["平均の速さ", `${f(M.SPEED_AVG, 1)} m/s`]] },
  displacement: { text: "変位：始点から終点までの直線で、ベクトル。", facts: () => [["全行程", `北へ ${M.DISP} m`], ["平均速度", `北へ ${f(M.VEL_AVG, 1)} m/s`]] },
  runner: { text: "ウイング選手を真上から見たところ（仮の例）。", facts: () => [['time', `${M.RUN_S} s`]] },
  lane: { text: "100 m のレーン。10 m ごとに印があり、通過するたびにスプリットタイムが表示されます。", facts: () => [["最初の 10 m", `${f(M.SPLITS[0].split, 2)} s`], ["最後の 10 m", `${f(M.SPLITS[9].split, 2)} s`]] },
  sprinter: { text: "仮のトップスプリンター：v = vmax(1 − e^(−t/τ))。", facts: s => [['time', `${f(Math.min(sprintT(s), M.T100), 2)} s`], ['position', `${f(Math.min(M.xAt(sprintT(s)), 100), 1)} m`]] },
  velocity: { text: "速度と時間の関係：傾きが加速度、面積が走った距離です。", facts: s => [['velocity', `${f(M.vAt(sprintT(s)), 2)} m/s`], ['acceleration', `${f(M.aAt(sprintT(s)), 2)} m/s²`]] },
  ground: { text: "トラックは上向き（垂直抗力）と前向き（スパイクにはたらく摩擦力）に押します。", facts: () => [["垂直抗力", `${f(M.W_SPRINT)} N`]] },
  athlete: { text: `スプリンター、${M.SPRINT.m} kg。`, facts: () => [['weight', `${f(M.W_SPRINT)} N`], ['inertia', "彼女の質量で決まる"]] },
  netforce: { text: "つり合っていない前向きの力。F = ma：トップスピードに近づくと小さくなります。", facts: () => [["開始時", `${f(M.F_START)} N`], [`${M.T_1S}秒後`, `${f(M.F_1S)} N`], [`${M.T_4S}秒後`, `${f(M.F_4S)} N`]] },
  weightreaction: { text: "重力と垂直抗力：つり合っているので、鉛直方向には加速しません。", facts: () => [['each', `${f(M.W_SPRINT)} N`]] },
  vel: { text: "合力がはたらいている間、速度は大きくなります。", facts: () => [["最高速度", `${M.SPRINT.vmax} m/s`]] },
  floor: { text: "地面：選手が地面を押すのとまったく同じ強さで、選手を押し返します。", facts: jf },
  jumper: { text: `スクワットジャンプをする ${M.JUMP.m} kg の選手（仮の数値）。`, facts: () => [['weight', `${f(M.J_W)} N`], ["跳躍の高さ", `${f(M.J_H, 2)} m`]] },
  grf: { text: "床反力：地面が選手に及ぼす力。体重より大きいと、選手は上向きに加速します。", facts: s => [['now', `${f(jump(s).F)} N`], ['net', `${f(jump(s).F - (jump(s).F > 0 ? M.J_W : 0))} N`]] },
  onground: { text: "選手が地面を押す力：床反力と大きさが等しく向きが反対で、地面にはたらきます。", facts: s => [['now', `${f(jump(s).F)} N、下向き`]] },
  jweight: { text: "重力：地球が選手を引く力で、一定です。", facts: () => [['weight', `${f(M.J_W)} N`]] },
  stiff: { text: "かたい着地は体を短い時間で止めるので、力が大きくなります。", facts: () => [['time', `${M.DROP.stiff} s`], ["平均の追加の力", `${f(M.F_STIFF)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  soft: { text: "やわらかい着地は関節を曲げ、同じ力積をより長い時間に分散させます。", facts: () => [['time', `${M.DROP.soft} s`], ["平均の追加の力", `${f(M.F_SOFT)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  thrower: { text: "投てき者：砲丸の飛び方はすべて、手を離す瞬間に決まります。", facts: () => [['speed', `${M.SHOT.v} m/s`], ['angle', `${M.SHOT.deg}°`], ['height', `${M.SHOT.h} m`]] },
  path: { text: "飛行の軌道は放物線です。等しい時間ごとの点は、横方向に等間隔に並びます。", facts: () => [['range', `${f(M.S_R, 2)} m`], ["滞空時間", `${f(M.S_T, 2)} s`], ['peak', `${f(M.S_TOP, 2)} m`]] },
  shot: { text: `${M.SHOT.m} kg の砲丸。`, facts: s => { const p = M.shotAt(shotT(s)); return [['time', `${f(shotT(s), 2)} s`], ['position', `横に ${f(p.x, 1)} m、上に ${f(Math.max(p.y, 0), 1)} m`]]; } },
  svel: { text: "速度と、その水平成分・鉛直成分。", facts: s => { const p = M.shotAt(shotT(s)); return [['horizontal', `${f(p.vx, 2)} m/s（一定）`], ['vertical', `${f(p.vy, 2)} m/s`]]; } },
  gravity: { text: "重力は飛行中にはたらく唯一の力で、鉛直方向の速度を毎秒 9.81 m/s ずつ変えます。", facts: () => [['weight', `${f(M.SHOT.m * M.G, 1)} N`], ['acceleration', `${M.G} m/s²、下向き`]] },
  ghosts: { text: "同じ投てきを 30° と 45° で手を離した場合。", facts: () => [['30°', `${f(M.rangeOf(M.SHOT.v, 30, M.SHOT.h), 2)} m`], ['45°', `${f(M.rangeOf(M.SHOT.v, 45, M.SHOT.h), 2)} m`]] },
  optimum: { text: "地面より高い位置から投げるとき、最適な角度は 45° より小さくなります。", facts: () => [['optimum', `${f(M.S_OPT, 1)}°`], ['range', `${f(M.S_OPT_R, 2)} m`]] },
  angle: { text: "投射角を変化させたところ。速さと高さは一定です。", facts: s => { const d = M.sweepDeg(M.U(s, 'release')); return [['angle', `${f(d)}°`], ['range', `${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m`]]; } },
  bar: { text: "横から見たバー。", facts: () => [['height', `${M.FLOP.bar} m`]] },
  arch: { text: "反らせた体：頭と脚は、バーの両側で下に垂れます。", facts: () => [["次のようにモデル化される", "円弧"]] },
  center: { text: "重心：空中では放物線を描き、ここではバーの下を通ります。", facts: () => [["バーを越える瞬間に", `${f(M.COM_Y, 2)} m 上 `], ["バーより下にある量", `${f(M.COM_BELOW * 100)} cm`]] },
  stander: { text: "まっすぐ立つと、重心は腰の近くにあります。", facts: () => [['about', "身長の 55%"]] },
  ruler: { text: "テニスボールの反発試験：コンクリートの上に落とし、ボールの下端まで測ります。", facts: () => [['drop', `${M.ITF.drop} cm`], ["許される跳ね返り", `${M.ITF.lo}〜${M.ITF.hi} cm`]] },
  tennis: { text: "ボール：バウンドするたびに、速さの一部しか戻りません。", facts: () => [['e', f(M.E_BALL, 2)], ["入射と出射の速さ", `${f(M.V_IN, 2)}, ${f(M.V_OUT, 2)} m/s`]] },
  heights: { text: "高さと時間の関係：各バウンドは、1つ前のバウンドの e² の高さに達します。", facts: () => [1, 2, 3].map(n => [`bounce ${n}`, `${f(M.heightN(n))} cm`]) },
  turf: { text: "表面：そりの底面とあわせて μ を決めます。", facts: () => [['μs', `${M.SLED.us}`], ['μk', `${M.SLED.uk}`]] },
  sled: { text: `${M.SLED.m} kg のそり。`, facts: () => [["垂直抗力", `${f(M.SLED_R)} N`]] },
  push: { text: "選手の押す力。", facts: s => [['now', `${f(M.pushAt(M.U(s, 'friction')))} N`]] },
  fric: { text: "摩擦力：静止している間は押す力に等しく、滑り出すと動摩擦の値になります。", facts: s => [['now', `${f(M.frictionAt(M.U(s, 'friction')))} N`], ['state', M.slipAt(M.U(s, 'friction')) ? 'kinetic' : 'static']] },
  limits: { text: "静止摩擦の限界と動摩擦力。", facts: () => [["μs R", `${f(M.F_SMAX)} N`], ["μk R", `${f(M.F_K)} N`]] },
  wjumper: { text: "第3法則のページのスクワットジャンプ。", facts: () => [["踏み切り速度", `${f(M.J_V, 2)} m/s`], ["押す距離", `${f(M.J_D, 3)} m`]] },
  workdone: { text: "床反力がする仕事：力 × 距離。", facts: () => [['work', `${f(M.W_PUSH)} J`], ["平均仕事率", `${f(M.P_AVG)} W`]] },
  ke: { text: "運動エネルギー：½mv²。", facts: () => [["踏み切りのとき", `${f(M.KE_TO)} J`]] },
  pe: { text: "スクワットの最下点から得た位置エネルギー：mgh。", facts: () => [["踏み切りのとき", `${f(M.PE_PUSH)} J`], ["最高点", `${f(M.PE_PUSH + M.PE_TOP)} J`]] },
  cyclist: { text: "低く身をかがめた選手：前面投影面積が小さく、C<sub>D</sub>A も小さくなります。", facts: () => [["C<sub>D</sub>A", `${M.CDA.tuck} m²`]] },
  bike: { text: "自転車：車輪とクランクは速さに合わせて回ります。", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  dragf: { text: "かがんだときの抵抗：½ρv²C<sub>D</sub>A。速さが2倍になると4倍になります。", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['speed', `${f(v, 1)} m/s`], ['drag', `${f(M.dragOf(M.CDA.tuck, v), 1)} N`], ['power', `${f(M.dragOf(M.CDA.tuck, v) * v)} W`]]; } },
  upright: { text: "体を起こした同じ自転車選手。", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['drag', `${f(M.dragOf(M.CDA.upright, v), 1)} N`]]; } },
  speed: { text: "速度：静止した空気に対する速さ。", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  wall: { text: "守備側の壁。", facts: () => [['distance', `${M.WALL} m`], ["ボールが通過する", `横に ${f(-M.K_WALL_Y, 1)} m`]] },
  goal: { text: "ゴールの口。", facts: () => [['width', `${2 * M.GOAL_HALF} m`]] },
  straight: { text: "回転がなければ、ボールは打ち出した方向にまっすぐ飛びます。", facts: () => [["ゴールからそれる量", `中心から ${f(M.K_BEND, 1)} m`]] },
  kick: { text: "回転するボールと曲がる軌道。", facts: () => [['speed', `${M.KICK.v} m/s`], ['bend', `${f(M.K_BEND, 1)} m`]] },
  magnusf: { text: "マグヌス力：軌道に対して直角で、表面が通り過ぎる空気と同じ向きに動く側に向かいます。", facts: () => [['force', `${f(M.K_F, 2)} N`], ["横方向の加速度", `${f(M.K_ACC, 1)} m/s²`]] },
  kvel: { text: "ボールの速度。", facts: () => [['speed', `${M.KICK.v} m/s`]] },
  plate: { text: "フォースプレート：かたい板の下にひずみゲージまたは圧電センサーがあります。", facts: () => [['measures', "床反力"]] },
  cmjumper: { text: `${M.CMJ.m} kg の選手、カウンタームーブメントジャンプ（仮の波形）。`, facts: () => [["跳躍の高さ", `${f(100 * M.CMJ_H)} cm`]] },
  trace: { text: "力と時間の関係。体重より上の面積から下の面積を引いたものが、正味の力積です。", facts: () => [["踏み切り速度", `${f(M.CMJ_V, 2)} m/s`], ["滞空時間", `${f(M.CMJ_FT, 2)} s`], ['peak', `${f(M.PEAK_BW, 1)} × 体重`]] },
  bodyweight: { text: "体重の線。", facts: () => [["体重", `${f(M.CMJ_W)} N`]] },
};
