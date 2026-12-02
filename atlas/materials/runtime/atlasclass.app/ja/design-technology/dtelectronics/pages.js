// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DIV, L = M.LDR, N = M.NTC, Tr = M.TR, A = M.ADC, P = M.PWM, Le = M.LED, Pk = M.PACK, Fa = M.FAN;
const cap = s => s[0].toUpperCase() + s.slice(1);
const tt = (fn, two = true) => (two ? M.INPUTS : [[0], [1]]).map(r => [...r.map(String), String(fn(...r))]);

export const PAGES = [
  {
    kicker: "第7章", title: "電子システム", sub: "感知し、判断し、動作する",
    body: `
      <p class="lede">常夜灯、サーモスタット、スマートフォン、ロボット掃除機は、どれも同じ三つのことをしています。何かを感知し、何をするかを決め、動作します。</p>
      <p>この章では、電子製品を、入力、処理、出力からなる<b>システム</b>として、<b>フィードバック</b>のあるものとないものについて扱います。<b>分圧器</b>に入れた<b>センサー</b>から入力をつくり、<b>トランジスタ</b>で負荷を入り切りし、<b>論理ゲート</b>と<b>マイクロコントローラ</b>（その <b>ADC</b> 入力と <b>PWM</b> 出力）で判断し、（LED に必ず必要な抵抗も使って）<b>アクチュエータ</b>を駆動し、すべてを<b>電池</b>で動かします。</p>
      <p>最後に、温室のファンの閉ループ制御器を設計します。</p>`,
    cam: { target: [ST.ipo, 2.4, 0], az: 10, el: 12, dist: 58 }, lit: 'b_process', look: {}, scene: 'ipo',
    fig: "入力、処理、出力",
  },
  {
    kicker: "A3.4 · IB デザインテクノロジー HL", title: "システムと制御", sub: "入力、処理、出力。開ループと閉ループ",
    body: `
      <p class="lede"><b>システム</b>はブロックで描かれます。<b>入力</b>（センサーやスイッチ）は、世界の変化を電気信号に変えます。<b>処理</b>は何をするかを決めます。<b>出力</b>（アクチュエータ）は、世界に働きかけます。</p>
      ${tbl(['control', "しくみ", 'examples'], M.LOOPS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p><b>開ループ</b>のトースターは、パンの様子にかかわらず、決まった時間だけ加熱します。単純で安いが、自分で補正できません。<b>閉ループ</b>のサーモスタットは、部屋を測り、設定温度を保つようにヒーターを入り切りします。出力が入力へ<b>フィードバック</b>されます。</p>
      <p>閉ループは費用がかかる（センサーと、より多くの処理が必要）が、ドアが開けっぱなしになるなどの外乱にも対処できます。図では、信号がまず 1 回ブロックを通り抜け（開ループ）、次にフィードバック経路を通ってもう一度めぐります（閉ループ）。</p>`,
    cam: { target: [ST.ipo, 2.2, 0], az: 0, el: 8, dist: 56 }, lit: 'feedback', look: {}, scene: 'ipo',
    fig: "開ループ、そして閉ループ",
  },
  {
    kicker: "A3.4 · IB デザインテクノロジー HL", title: "分圧器", sub: "抵抗を電圧に変える",
    body: `
      <p class="lede">ほとんどのセンサーは<b>抵抗</b>が変わるが、処理回路には変化する<b>電圧</b>が必要です。電源につないだ 2 つの直列の抵抗は、電圧を抵抗の比に分けます。これが<b>分圧器</b>です。</p>
      <div class="eq">${tex(String.raw`V_\text{out} = V_\text{in}\times\frac{R_2}{R_1 + R_2}`)}</div>
      <p>ここで <i>V</i><sub>out</sub> は、下側の抵抗 <i>R</i><sub>2</sub> の両端でとります。電源が ${D.vin} V、<i>R</i><sub>1</sub> = ${D.r1} kΩ、<i>R</i><sub>2</sub> = ${D.r2} kΩ のとき：</p>
      <div class="eq">${tex(String.raw`V_\text{out} = ${D.vin}\times\frac{${D.r2}}{${D.r1} + ${D.r2}} = ${f(D.vout, 2)}\ \text{V}`)}</div>
      <p>図では、<i>R</i><sub>2</sub> は可変抵抗で、${M.DIV_R2[0]} kΩ から ${M.DIV_R2[1]} kΩ まで変わります。<i>R</i><sub>1</sub> に比べて大きいほど、電源のうち分けられる割合が大きくなります。<i>V</i><sub>out</sub> は ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[0]), 2)} V から ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[1]), 2)} V へ上がります。2 つが等しいとき、<i>V</i><sub>out</sub> は電源の半分になります。</p>`,
    cam: { target: [ST.divider - 0.5, 3.8, 0], az: 0, el: 6, dist: 42 }, lit: 'meter', look: {}, scene: 'divider',
    fig: "分圧器とその出力",
  },
  {
    kicker: "A3.4 · IB デザインテクノロジー HL", title: "センサー", sub: "LDR、サーミスタ、スイッチ",
    body: `
      <p class="lede">センサーを分圧器に入れると、出力電圧が外の世界に合わせて変わります。</p>
      <p><b>光依存抵抗</b>（LDR）は、暗いところでおよそ ${L.dark} kΩ から、明るい光の中でおよそ ${L.bright} kΩ まで下がります。LDR を ${L.rf} kΩ の抵抗の下側に置き、${L.vin} V の電源につなぐと：</p>
      <div class="eq">${tex(String.raw`\text{bright: } ${L.vin}\times\frac{${L.bright}}{${L.rf}+${L.bright}} = ${f(L.vBright, 2)}\ \text{V}, \qquad \text{dark: } ${L.vin}\times\frac{${L.dark}}{${L.rf}+${L.dark}} = ${f(L.vDark, 2)}\ \text{V}`)}</div>
      <p>したがって <i>V</i><sub>out</sub> は暗いところで高くなります。常夜灯の入力です。2 つを入れ替えると、明るいところで高くなります。</p>
      <p><b>NTC サーミスタ</b>の抵抗は、温まると下がります。25 °C で ${N.r25} kΩ、50 °C で ${f(M.ntcR(50), 2)} kΩ です。${N.rf} kΩ の抵抗の上側に置くと、<i>V</i><sub>out</sub> は温度とともに ${f(M.ntcV(25), 2)} V から ${f(M.ntcV(50), 2)} V へ上がります。火災報知器やファン制御器の入力です。</p>
      ${tbl(['switch', "操作のしかた"], M.SWITCHES.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p>スイッチはオンとオフの 2 つの状態だけを与えます。ディジタル入力です。分圧器は範囲を与えます。アナログ入力です。</p>`,
    cam: { target: [ST.sensors + 0.3, 3.8, 0], az: 0, el: 6, dist: 46 }, lit: 'ldr', look: {}, scene: 'sensors',
    fig: "分圧器の中のLDR",
  },
  {
    kicker: "A3.4 · IB デザインテクノロジー HL", title: "スイッチとしてのトランジスタ", sub: "小さな電流で大きな電流を切り替える",
    body: `
      <p class="lede">センサーの分圧器が供給できる電流はごくわずかで、ランプを点けたりモーターを回したりするには足りません。<b>トランジスタ</b>は、その小さな電流を使って、より大きな電流を入り切りします。</p>
      <p><b>NPN バイポーラトランジスタ</b>では、<b>ベース</b>（B）に流れこむ電流によって、<i>h</i><sub>FE</sub> 倍までの電流を、<b>コレクタ</b>（C）から<b>エミッタ</b>（E）へ流せます。ベースの電圧がおよそ ${Tr.vbe} V より低いと、ベース電流は流れず、トランジスタはオフです。</p>
      <p>ここでは、${Tr.vs} V の電源が、${Tr.rl} Ω の抵抗を通して赤色 LED（${Tr.vf} V）を駆動します。完全にオン（トランジスタに残るのはおよそ ${Tr.vce} V）のとき、LED には</p>
      <div class="eq">${tex(String.raw`I_C = \frac{${Tr.vs} - ${Tr.vf} - ${Tr.vce}}{${Tr.rl}} = ${f(Tr.isat, 1)}\ \text{mA}`)}</div>
      <p>が流れます。<i>h</i><sub>FE</sub> = ${Tr.hfe} なら、必要なベース電流は ${f(Tr.ibNeed, 3)} mA で、${Tr.rb} kΩ のベース抵抗を通すには</p>
      <div class="eq">${tex(String.raw`V_\text{in} = ${Tr.vbe} + ${f(Tr.ibNeed, 3)}\ \text{mA}\times${Tr.rb}\ \text{k}\Omega = ${f(Tr.vinNeed, 2)}\ \text{V}`)}</div>
      <p>が必要です。それ以上では、トランジスタは<b>飽和</b>し、閉じたスイッチになります。LDR の分圧器が暗いところで出す ${f(L.vDark, 2)} V は十分です。<b>MOSFET</b> は、電圧だけで切り替わって同じ働きをし、入力電流はほとんど要らず、モーターのような大きな負荷に向きます。</p>`,
    cam: { target: [ST.transistor - 2, 3.8, 0], az: 0, el: 6, dist: 48 }, lit: 'npn', look: {}, scene: 'transistor',
    fig: "LEDを切り替えるトランジスタ",
  },
  {
    kicker: "A3.4 · IB デザインテクノロジー HL", title: "論理ゲート", sub: "1と0からの判断",
    body: `
      <p class="lede">ディジタル信号には 2 つの状態があります。<b>1</b>（高、オン）と <b>0</b>（低、オフ）です。<b>論理ゲート</b>はそれらを組み合わせます。<b>真理値表</b>は、入力のすべての組み合わせに対する出力を並べます。</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR'], M.INPUTS.map(([a, b]) => [a, b, M.GATES.AND(a, b), M.GATES.OR(a, b), M.GATES.NAND(a, b), M.GATES.NOR(a, b), M.GATES.XOR(a, b)].map(String)))}
      ${tbl(['A', 'NOT'], tt(M.GATES.NOT, false))}
      <p><b>AND</b> は両方の入力が 1 のときだけ 1、<b>OR</b> はどちらかが 1 のとき 1、<b>NOT</b> は反転します。<b>NAND</b> と <b>NOR</b> は、AND と OR に NOT を続けたもの、<b>XOR</b> は入力が異なるとき 1 になります。</p>
      <p>ゲートを組み合わせて判断をつくります。車の室内灯は、運転席のドア OR 助手席のドアが開いているときに点きます。プレス機は、ガードが閉じている AND ボタンが押されているときだけ動きます。警報は、（ドアが開いている OR 窓が壊れている） AND 警報がセットされているときに鳴ります。どんな論理も NAND ゲートだけでつくれ、チップはそのようにつくられます。</p>`,
    cam: { target: [ST.logic + 0.4, 2.4, 0], az: 0, el: 6, dist: 40 }, lit: 'g_AND', look: {}, scene: 'logic',
    fig: "AND、OR、NOTゲート",
  },
  {
    kicker: "B3.4 · IB デザインテクノロジー HL", title: "マイクロコントローラ", sub: "プログラム可能な処理：ADCとPWM",
    body: `
      <p class="lede"><b>マイクロコントローラ</b>は、1 つのチップにプロセッサ、メモリ、入出力ピンをもつ小さなコンピュータです。その動作はプログラムなので、安価な 1 つのチップがゲートの基板を置き換え、設計はコードを書き換えて変えられます。</p>
      <p><b>アナログ・ディジタル変換器</b>（ADC）は、電圧を数として読み取ります。${A.bits} ビットの ADC と ${A.vref} V の基準では、0 から ${A.vref} V を 2<sup>${A.bits}</sup> = ${A.levels} 段階に分け、1 段階はおよそ ${f(A.step, 2)} mV です。分圧器の ${f(A.vin, 2)} V は、次のように読み取られます。</p>
      <div class="eq">${tex(String.raw`\frac{${f(A.vin, 2)}}{${A.vref}}\times${A.levels - 1} \approx ${A.read}`)}</div>
      <p>マイクロコントローラの出力はディジタルで、オンかオフです。LED を暗くしたりモーターを遅くしたりするには、<b>パルス幅変調</b>（PWM）を使います。出力をすばやくオンオフし、<b>デューティ比</b>、つまり各周期のうちオンである割合を変えます。${P.f} Hz では各周期は ${P.period} ms で、デューティ比 ${r0(P.duty * 100)}% なら、各周期のうち ${P.on} ms がオンで、平均は</p>
      <div class="eq">${tex(String.raw`V_\text{avg} = ${r0(P.duty * 100)}\%\times${P.v}\ \text{V} = ${f(P.avg, 2)}\ \text{V}`)}</div>
      <p>になります。LED は、目に見えないほど速く点滅するので、暗く見えます。モーターは、慣性がパルスをならして、遅い回転になります。スイッチは常に完全なオンか完全なオフなので、電力はほとんど無駄になりません。</p>`,
    cam: { target: [ST.micro + 0.2, 3.6, 0], az: 0, el: 6, dist: 50 }, lit: 'pwm', look: {}, scene: 'micro',
    fig: "PWM：デューティ比と平均電圧",
  },
  {
    kicker: "B3.4 · IB デザインテクノロジー HL", title: "アクチュエータ", sub: "モーター、サーボ、LED",
    body: `
      ${tbl(['actuator', "働き"], M.ACTUATORS.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p><b>LED</b> には<b>直列抵抗</b>が必要です。順方向電圧に達すると、電流が急に増えて、焼き切れてしまいます。抵抗が電源の残りを受け持ち、電流を決めます。赤色 LED（${Le.vf} V）を ${Le.vs} V の電源から ${Le.i} mA で動かすには：</p>
      <div class="eq">${tex(String.raw`R = \frac{V_s - V_f}{I} = \frac{${Le.vs} - ${Le.vf}}{${Le.i / 1000}} = ${r0(Le.r)}\ \Omega`)}</div>
      <p>抵抗には標準の値（E12 系列）があるので、次に大きい値の ${Le.e12} Ω を選びます。電流は最大値を安全に下回り、${f(Le.i2, 1)} mA になります。抵抗で消費される電力は <i>I</i>²<i>R</i> = ${f(Le.p, 3)} W で、¼ W の抵抗なら問題ありません。</p>
      <p>ホビー用の<b>サーボ</b>は、20 ms ごとに送られるパルスで決まる角度を保ちます。図では、${M.SERVO.min} ms のパルスが 0°、${M.SERVO.max} ms が ${M.SERVO.deg}° で、${f((M.SERVO.min + M.SERVO.max) / 2, 1)} ms なら中央の ${r0(M.servoDeg((M.SERVO.min + M.SERVO.max) / 2))}° になります。モーター、ソレノイド、リレーは大きな電流を流し、切るときに電圧のスパイクを生じるので、保護ダイオードをつけたトランジスタを通して駆動します。</p>`,
    cam: { target: [ST.actuators - 1, 3.2, 0], az: 0, el: 6, dist: 48 }, lit: 'rseries', look: {}, scene: 'actuators',
    fig: "抵抗付きのLEDとサーボ",
  },
  {
    kicker: "B3.4 · IB デザインテクノロジー HL", title: "電源", sub: "電池、容量、寿命",
    body: `
      <p class="lede">携帯できる製品は<b>セル</b>で動きます。<b>電池</b>（バッテリー）は、いくつかのセルをまとめたものです。<b>直列</b>のセルは電圧が足し合わされ、<b>並列</b>のセルは電圧を保ったまま容量が足し合わされます。</p>
      ${tbl(['cell', 'voltage', 'type', "代表的な容量（mAh）"], M.CELLS.map(([n, v, t, c]) => [n, `${v} V`, t, `${c}`]))}
      <p>${Pk.v} V の単三（AA）セルを四つ直列にすると、${Pk.n} × ${Pk.v} = ${Pk.V} V になり、容量は ${Pk.mah} mAh のままです。mAh で表す<b>容量</b>は電流 × 時間なので、${Pk.i} mA を使う機器は、</p>
      <div class="eq">${tex(String.raw`t = \frac{\text{capacity}}{\text{current}} = \frac{${Pk.mah}\ \text{mAh}}{${Pk.i}\ \text{mA}} = ${Pk.hours}\ \text{h}`)}</div>
      <p>だけ動きます（実際にはもっと短いです。大電流や低温では容量が下がる）。蓄えられるエネルギーは ${Pk.V} V × ${Pk.mah / 1000} Ah = ${Pk.wh} Wh です。</p>
      <p>電源を選ぶときは、電圧、容量、大きさと質量、費用、充電できるか、安全性（リチウムイオン電池には保護回路が必要）、廃棄を比べます。据え置きの製品には、アダプターを通した商用電源が向き、屋外のものには、太陽電池と充電池が向きます。</p>`,
    cam: { target: [ST.power + 2.5, 4, 0], az: 0, el: 6, dist: 50 }, lit: 'packv', look: {}, scene: 'power',
    fig: "直列につないだ電池と、消耗していく電池",
  },
  {
    kicker: "B3.4 · IB デザインテクノロジー HL", title: "電子システムの選択", sub: "温室の換気扇コントローラ",
    body: `
      <p class="lede">温室は過熱してはなりません。閉ループ制御器は、暑すぎるときにファンをオンにし、冷えたらまたオフにします。</p>
      <ul>
        <li><b>入力</b>: ${N.rf} kΩ の抵抗の上に NTC サーミスタを置き、${N.vin} V をかけます。${Fa.on} °C ではサーミスタは ${f(Fa.r, 2)} kΩ で、<i>V</i><sub>out</sub> = ${N.vin} × ${N.rf} ÷ (${f(Fa.r, 2)} + ${N.rf}) = ${f(Fa.v, 2)} V になります。</li>
        <li><b>処理</b>: マイクロコントローラが、${A.bits} ビットの ADC で読み取ると ${Fa.adc} になり、${Fa.off} °C では ${Fa.adcOff} になります。</li>
        <li><b>出力</b>: ファンを入り切りする MOSFET（商用電源のファンならリレー）。</li>
      </ul>
      <p>ファンが 1 つの温度でオンオフするなら、空気の温度がそのあたりにあるかぎり、ファンはパタパタと入り切りを繰り返すことになります。そこでプログラムは 2 つのしきい値を使います。<b>${Fa.on} °C でオン、${Fa.off} °C でオフ</b>で、この差を<b>ヒステリシス</b>といいます。図は、ファンがオフのときに温度が上がり、オンのときに下がる様子を、2 本の線の間にえがきます。</p>
      <p>コンパレータとトランジスタの固定回路ではなくマイクロコントローラを選ぶのは、しきい値をコードで変えられ、データを記録したり表示を加えたりでき、費用も安いからです。純粋なアナログ回路のほうが、つくるのも認証を受けるのも簡単でしょう。どちらにしても、設計者は、センサーの範囲、アクチュエータの電流、電源、製品の環境（湿気、熱）を確かめます。</p>`,
    cam: { target: [ST.choose, 4.4, 0], az: 0, el: 6, dist: 52 }, lit: 'temp', look: {}, scene: 'choose',
    fig: "二つのしきい値の間に保たれる温室の温度",
  },
];

export const PLATES = {
  b_input: { text: "入力。センサーやスイッチが、世界の変化を信号に変えます。", facts: () => [['examples', "LDR、サーミスタ、スイッチ、マイク"]] },
  b_process: { text: "処理。出力が何をするかを決めます。", facts: () => [['examples', "トランジスタ、論理ゲート、マイクロコントローラ"]] },
  b_output: { text: "出力。アクチュエータが世界に働きかけます。", facts: () => [['examples', "モーター、LED、ブザー、ヒーター"]] },
  signal: { text: "ブロックからブロックへ伝わる信号。", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? 'open' : 'closed']] },
  feedback: { text: "フィードバック。出力が測られて戻されるので、システムは自分で補正できます。", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? "開：なし" : 'closed']] },
  battery: { text: "電源。", facts: () => [['V_in', `${D.vin} V`]] },
  dwires: { text: "直列回路。同じ電流が両方の抵抗を流れます。", facts: s => [['current', `${f(D.vin / (D.r1 + M.r2At(M.U(s, 'divider'))), 3)} mA`]] },
  r1: { text: "R1、上側の固定抵抗。", facts: () => [['R1', `${D.r1} kΩ`]] },
  r2: { text: "R2、下側の可変抵抗。", facts: s => [['R2', `${f(M.r2At(M.U(s, 'divider')), 1)} kΩ`]] },
  meter: { text: "R2 の両端の V_out: V_in × R2 ÷ (R1 + R2)。", facts: s => [['V_out', `${f(M.vdiv(D.vin, D.r1, M.r2At(M.U(s, 'divider'))), 2)} V`]] },
  supply5: { text: "電源。", facts: () => [['V_in', `${L.vin} V`]] },
  rfixed: { text: "分圧器の上側にある固定抵抗。", facts: () => [['R', `${L.rf} kΩ`]] },
  ldr: { text: "光依存抵抗。光が強くなると抵抗が下がります。", facts: s => [["現在の R", `${f(M.ldrR(M.lightAt(M.U(s, 'sensors'))), 1)} kΩ`], ['range', `${L.bright}–${L.dark} kΩ`]] },
  lamp: { text: "LDRに当たる光。", facts: s => [['light', `${r0(100 * M.lightAt(M.U(s, 'sensors')))}%`]] },
  vldr: { text: "LDR の両端の V_out。暗いと高く、明るいと低いです。", facts: s => [['V_out', `${f(M.vdiv(L.vin, L.rf, M.ldrR(M.lightAt(M.U(s, 'sensors')))), 2)} V`]] },
  npn: { text: "NPN トランジスタ。ベース電流がコレクタ電流を入り切りします。", facts: s => { const v = M.vinAt(M.U(s, 'transistor')), { ib, ic } = M.trAt(v); return [['V_in', `${f(v, 2)} V`], ['I_B', `${f(ib, 3)} mA`], ['I_C', `${f(ic, 1)} mA`]]; } },
  twires: { text: "コレクタ回路。電源、抵抗、LED、トランジスタ。", facts: () => [['supply', `${Tr.vs} V`], ['resistor', `${Tr.rl} Ω`]] },
  tled: { text: "コレクタ電流で点灯するLED。", facts: () => [["全点灯", `${f(Tr.isat, 1)} mA`]] },
  tin: { text: "入力電圧とベース抵抗。", facts: () => [['R_B', `${Tr.rb} kΩ`], ["それ以上で全点灯", `${f(Tr.vinNeed, 2)} V`]] },
  ...Object.fromEntries(['AND', 'OR', 'NOT'].map(n => [`g_${n}`, { text: `${n} ゲート。`, facts: s => { const [a, b] = M.logicAt(M.U(s, 'logic')); return n === 'NOT' ? [['A', `${a}`], ['Q', `${M.GATES.NOT(a)}`]] : [['A', `${a}`], ['B', `${b}`], ['Q', `${M.GATES[n](a, b)}`]]; } }])),
  mcu: { text: "マイクロコントローラ。1 つのチップにプロセッサ、メモリ、入出力ピンがあります。", facts: () => [['ADC', `${A.bits} ビット、${A.levels} 段階`]] },
  pled: { text: "PWM で駆動される LED。明るさはデューティ比に従います。", facts: s => [['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  pwm: { text: "PWM 信号。周波数は一定で、デューティ比が変わります。", facts: s => [['frequency', `${P.f} Hz`], ['period', `${P.period} ms`], ['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  avg: { text: "平均電圧：デューティ比 × 5 V。", facts: s => [['average', `${f(P.v * M.dutyAt(M.U(s, 'micro')), 2)} V`]] },
  ledckt: { text: "LED の回路。電源、直列抵抗、LED。", facts: () => [['supply', `${Le.vs} V`]] },
  rseries: { text: "直列抵抗が LED の電流を決めます。", facts: () => [['calculated', `${r0(Le.r)} Ω`], ["選択値（E12）", `${Le.e12} Ω`], ['power', `${f(Le.p, 3)} W`]] },
  red_led: { text: "赤色LED。", facts: () => [['V_f', `${Le.vf} V`], ['I', `${f(Le.i2, 1)} mA`]] },
  servo: { text: "サーボ。角度は制御パルスの幅で決まります。", facts: s => { const ms = M.pulseAt(M.U(s, 'actuators')); return [['pulse', `${f(ms, 2)} ms`], ['angle', `${r0(M.servoDeg(ms))}°`]]; } },
  dial: { text: "サーボの角度の範囲。", facts: () => [['range', `0–${M.SERVO.deg}°`]] },
  cells: { text: "直列につないだ単3電池：電圧が足し合わされる。", facts: s => [['cells', `${M.cellsAt(M.U(s, 'power'))}`]] },
  packv: { text: "電池パックの電圧。", facts: s => [['V', `${f(Pk.v * M.cellsAt(M.U(s, 'power')), 1)} V`], ['capacity', `${Pk.mah} mAh`]] },
  drain: { text: "機器が一定の電流を流し続けるにつれて残る電荷。", facts: () => [['current', `${Pk.i} mA`], ['life', `${Pk.hours} h`]] },
  temp: { text: "温室の温度。ファンがオフなら上がり、オンなら下がります。", facts: s => [['now', `${f(M.tempAt(M.U(s, 'choose')), 1)} °C`], ['fan', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  ontemp: { text: `ファンは ${Fa.on} °C でオンになります。`, facts: () => [['V_out', `${f(Fa.v, 2)} V`], ['ADC', `${Fa.adc}`]] },
  offtemp: { text: `ファンは ${Fa.off} °C でオフになります。`, facts: () => [['V_out', `${f(Fa.voff, 2)} V`], ['ADC', `${Fa.adcOff}`]] },
  fan: { text: "ファン、システムの出力。", facts: s => [['state', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  bead: { text: "NTC サーミスタのビーズ。システムのセンサー。", facts: s => [['R', `${f(M.ntcR(M.tempAt(M.U(s, 'choose'))), 2)} kΩ`]] },
};
