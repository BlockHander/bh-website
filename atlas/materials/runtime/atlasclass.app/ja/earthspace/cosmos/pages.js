// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${Math.round(100 * x)}%`;

export const PAGES = [
  {
    kicker: "第2章", title: "ビッグバン", sub: "宇宙が高温・高密度で膨張しながら始まったことの証拠",
    body: `
      <p class="lede">約${M.AGE}十億年前、宇宙は極めて高温・高密度で、それ以来、膨張しながら冷え続けてきた。これが<b>ビッグバン理論</b>で、主に3つの証拠に支えられている。</p>
      <p>1つ目は、遠い銀河の光が赤い側へ引き伸ばされていて、銀河が遠いほど大きく引き伸ばされていること。つまり銀河は互いに遠ざかり、空間が膨張している。2つ目は、空全体がマイクロ波でかすかに光っていること。初期宇宙の熱が冷めたなごりである。3つ目は、最も古い星やガスのほとんどが、高温の初期宇宙がつくるはずの比率の水素とヘリウムでできていること。</p>
      <p>図は1つ目を示している。銀河のシートが引き伸ばされていく。どれか1つの銀河を母銀河（赤）に選ぶと、ほかのすべての銀河がそこから遠ざかり、遠いものほど速い。</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'home', look: {}, scene: 'expand',
    fig: "膨張する宇宙",
  },
  {
    kicker: '2.1', title: "遠い銀河の光", sub: "スペクトルと、その輝線のずれ",
    body: `
      <p class="lede">星の光をスペクトルに広げると、原子が特定の波長を吸収するところに暗線が走る。元素ごとに固有のパターンがあり、バーコードのように、星や銀河が何でできているかを示す。</p>
      <p><b>図について。</b>上の帯は実験室の水素で、その輝線は静止時の波長にある。Hαは${M.LINES[0][1]} nm、Hβは${M.LINES[1][1]} nmなどである。下の帯は銀河のもの。パターンは同じなので、同じ水素だが、どの輝線も波長が長いほうにある。光が赤い端のほうへ引き伸ばされた。これが<b>赤方偏移</b>である。</p>
      <p>ずれの大きさは次の式で測る。</p>
      <div class="eq">${tex(String.raw`z = \frac{\lambda_{\text{seen}} - \lambda_{\text{rest}}}{\lambda_{\text{rest}}}`)}</div>
      <p>1つの銀河のどの輝線でも<i>z</i>は同じである。あまり遠くない銀河なら、その銀河が私たちから遠ざかる速さはおよそ${tex.inline(String.raw`v \approx cz`)}である。</p>
      <p><b>例</b>（仮想の銀河）。実験室で${M.EX.rest} nmのHαが、${M.EX.seen} nmに見えている。</p>
      <div class="eq">${tex(String.raw`z = \frac{${M.EX.seen} - ${M.EX.rest}}{${M.EX.rest}} = ${M.EX_Z.toFixed(4)}`)}</div>
      <div class="eq">${tex(String.raw`v \approx ${M.EX_Z.toFixed(4)} \times ${k(M.C_KMS)}\ \text{km/s} \approx ${k(M.EX_V)}\ \text{km/s}`)}</div>
      <p>アンドロメダ銀河のように、近くのいくつかの銀河は青方偏移していて、私たちに近づいている。しかし局所銀河群の外の銀河は、ほとんどすべて赤方偏移している。</p>`,
    cam: { target: [ST.spectra - 1.6, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'shift', look: {}, scene: 'spectra',
    fig: "赤い側へずれたスペクトル",
  },
  {
    kicker: '2.2', title: "ハッブルの法則", sub: "銀河は遠いほど速く遠ざかる",
    body: `
      <p class="lede">1929年、エドウィン・ハッブルは、ヴェスト・スライファーが測った赤方偏移と、ヘンリエッタ・リービットの変光星の方法で得た距離をもとに、銀河の速さを距離に対してプロットした。点は原点を通る直線に沿って並んだ。</p>
      <div class="eq">${tex(String.raw`v = H_0\, d`)}</div>
      <p>傾き<i>H</i><sub>0</sub>が<b>ハッブル定数</b>である。銀河までの距離はメガパーセク（1 Mpc ≈ ${(M.MPC_LY / 1e6).toFixed(2)}百万光年）で測り、現在の測定では<i>H</i><sub>0</sub>は1 Mpcあたり約${M.H0_LO}から${M.H0_HI} km/sの間になる。この章では${M.H0}を使う。（ハッブル自身の値は${M.H_1929}付近だった。距離が小さすぎたためである。）</p>
      <p><b>例。</b>2.1ページの銀河は、約${k(M.EX_V)} km/sで遠ざかっていて、距離は約${k(M.EX_V)} ÷ ${M.H0} ≈ ${k(M.EX_D)} Mpc、およそ${k(M.EX_D * M.MPC_LY / 1e6)}百万光年である。</p>
      <p><b>時間をさかのぼる。</b>すべての銀河がずっと今の速さで動いてきたとすると、それらが一緒にあった時から経った時間は、距離を速さで割った<i>d</i>/<i>v</i> = 1/<i>H</i><sub>0</sub>で、どの銀河でも同じになる。</p>
      <div class="eq">${tex(String.raw`\frac{1}{H_0} = \frac{${(M.MPC_KM / 1e19).toFixed(3)} \times 10^{19}\ \text{km}}{${M.H0}\ \text{km/s}} \approx ${F(M.AGE_H)}\ \text{Gyr}`)}</div>
      <p>膨張は一定ではなかった（重力が減速させ、ダークエネルギーがこの数十億年は加速させた）が、慎重に求めた答えは近い値になる。約${M.AGE}十億年である。</p>`,
    cam: { target: [ST.hubble, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'fit', look: {}, scene: 'hubble',
    fig: "ハッブルの法則",
  },
  {
    kicker: '2.3', title: "膨張する宇宙", sub: "中心も端もない：空間そのものが伸びる",
    body: `
      <p class="lede">ハッブルの法則は、私たちが中心にいるという意味ではない。空間そのものが一様に膨張しているなら、<i>どの</i>銀河から見ても、まさにこう見える。</p>
      <p><b>図について。</b>銀河が格子状に並んだシートが、すべての距離が2倍になるまで伸びる。母銀河から1歩離れていた銀河は2歩離れ、1歩動いたことになる。2歩離れていた銀河は4歩離れ、同じ時間に2歩動いたので、2倍の速さだったことになる。速さは距離に比例する。これがハッブルの法則である。ほかのどの銀河を母銀河にしても、矢印は同じに見える。</p>
      <p>膨らむパン生地の中のレーズンや、ふくらませる風船の上の点を考えよう。どのレーズンも中心ではなく、どのレーズンから見てもほかのすべてが遠ざかる。</p>
      <p>赤方偏移は、この伸びから生じる。膨張する空間を進む光は空間とともに引き伸ばされるので、長く旅した光ほど波長が大きくなっている。銀河自体と、その中の星や惑星は重力で束ねられていて、膨張しない。</p>
      <p><b>ビッグバン</b>は、空間のある1点での爆発ではなかった。約${M.AGE}十億年前の、空間全体がいたるところで同時に高温・高密度だった状態である。</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'gals', look: {}, scene: 'expand',
    fig: "どの銀河も、ほかのすべての銀河から遠ざかっている",
  },
  {
    kicker: '2.4', title: "宇宙マイクロ波背景放射", sub: "高温だった初期宇宙の残光",
    body: `
      <p class="lede">1965年、アーノ・ペンジアスとロバート・ウィルソンは、空のあらゆる方向から等しくやってくるかすかなマイクロ波のノイズを見つけた。それは、何年も前に予測されていたビッグバンの熱のなごり、<b>宇宙マイクロ波背景放射</b>（CMB）だった。</p>
      <p><b>どこから来るか。</b>最初のおよそ${k(M.REC_YR)}年のあいだ、宇宙は光を散乱する荷電粒子の光る霧だった。約${k(M.T_REC)} Kまで冷えると、電子と原子核が結びついて原子になり、霧が晴れて光が自由になった。それ以来、宇宙は約${k(Math.round(M.STRETCH / 100) * 100)}倍に膨張し、その光も一緒に引き伸ばされた。</p>
      <div class="eq">${tex(String.raw`T_{\text{today}} = \frac{${k(M.T_REC)}\ \text{K}}{${k(Math.round(M.STRETCH / 100) * 100)}} \approx ${M.T_CMB}\ \text{K}`)}</div>
      <p><b>図</b>は、各温度で光る物体のスペクトル（<b>黒体放射</b>）を示している。宇宙が冷えるにつれて、曲線は長い波長のほうへずれる。ウィーンの法則${tex.inline(String.raw`\lambda_{\text{peak}} = b/T`)}により、${k(M.T_REC)} Kの近赤外線から、今のピークが${M.peakMM(M.T_CMB).toFixed(2)} mm付近のマイクロ波へと動く。1990年にCOBE衛星がCMBのスペクトルを測定し、${M.T_CMB} Kの黒体放射とほぼ完全に一致することを見いだした。</p>
      <p>CMBはどの方向でも約${k(M.RIPPLE)}分の1の精度で同じである。その小さなゆらぎが、のちに重力がつくった銀河や銀河団の種になった。</p>`,
    cam: { target: [ST.cmb, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'today', look: {}, scene: 'cmb',
    fig: "冷えていく背景放射",
  },
  {
    kicker: '2.5', title: "最初の元素", sub: "4分の3が水素、4分の1がヘリウム",
    body: `
      <p class="lede">最初の数分間、宇宙は陽子と中性子が融合できるほど高温だったが、冷えるのが非常に速く、約${M.BBN.end}分後には融合が止まった。ヘリウムより重いものがつくられる時間はほとんどなかった。</p>
      <p>原子核が生き残れるようになった約${M.BBN.minutes}分の時点で、陽子7個に対して中性子が約1個あった。その中性子のほぼすべてが、ヘリウム4（陽子2個と中性子2個）に取り込まれた。<b>図</b>では中性子${M.NP.n}個と陽子${M.NP.p}個を考える。${M.NP.n}個の中性子が${M.NP.n}個の陽子と結びついて1個のヘリウム原子核になり、${M.NP.p - M.NP.n}個の陽子が水素として残る。質量比では次のようになる。</p>
      <div class="eq">${tex(String.raw`\text{helium} = \frac{4}{${M.NP.n + M.NP.p}} = ${pct(M.HE_MASS).replace('%', '\\%')}, \qquad \text{hydrogen} = ${pct(1 - M.HE_MASS).replace('%', '\\%')}`)}</div>
      <p>質量ではなく原子の数で数えると、ヘリウム原子核は4倍重いので、水素${Math.round(1 / M.HE_NUM)}個に対してヘリウムが約1個である。</p>
      <p><b>証拠。</b>ガス雲や最も古い星は、多くの星が自分の元素を加える前にできたもので、質量比で約${pct(1 - M.OBS_HE)}が水素、${pct(M.OBS_HE)}がヘリウムで、わずかなリチウムを含む。ビッグバン理論の予測どおりである。それより重いものはすべて、あとから星の中でつくられた（第1章）。</p>
      <p>銀河の赤方偏移、宇宙マイクロ波背景放射、最も軽い元素の存在量は、すべて同じ歴史を指している。宇宙は約${M.AGE}十億年前に高温・高密度で始まり、それ以来、膨張しながら冷え続けてきた。</p>`,
    cam: { target: [ST.abund + 0.2, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'helium', look: {}, scene: 'abund',
    fig: "最初の数分間",
  },
];

export const PLATES = {
  // 2.1
  lab: { text: "実験室で測った水素の可視光の線。ガスが動いていないときの静止波長。", facts: () => M.LINES.map(([n, l]) => [n, `${l} nm`]) },
  galaxy: { text: "遠い銀河の光に見える同じ線。すべて長い、より赤い波長のほうへずれている。", facts: s => [["Hαが見える位置", `${F(M.shifted(M.LINES[0][1], M.zAt(s.c)))} nm`]] },
  shift: { text: "赤方偏移z：各線の波長の変化を静止波長で割ったもの。1つの銀河ならどの線でも同じzになる。", facts: s => { const z = M.zAt(s.c); return [['z', z.toFixed(3)], ["遠ざかる速さ ≈ cz", `${k(z * M.C_KMS)} km/s`]]; } },
  far: { text: "私たちから遠ざかる銀河。その光は引き伸ばされ、長い波長になって届く。", facts: () => [] },
  // 2.2
  data: { text: "1つの点が1つの銀河を表す。距離は（出力がわかっている星や超新星の明るさから）、速さは（赤方偏移から）求める。仮想のデータ。", facts: () => [['galaxies', `${M.SURVEY.length}`]] },
  fit: { text: "原点を通る最もよくあてはまる直線。その傾きがハッブル定数である。", facts: () => [['H₀', `${M.H0} km/s毎Mpc`], ['1/H₀', `${F(M.AGE_H)}十億年`]] },
  probe: { text: "直線上の1つの銀河。その速さはH₀に距離をかけたものである。", facts: s => { const d = M.hubD(s.c); return [['distance', `${k(d)} Mpc`], ['speed', `${k(M.H0 * d)} km/s`]]; } },
  // 2.3
  space: { text: "空間の2次元の断面。どこでも一様に伸びていく。", facts: s => [["距離 ×", F(M.scale(s.c), 2)]] },
  gals: { text: "空間が伸びるにつれて運び去られる銀河。各矢印は母銀河からの距離に比例する。", facts: () => [] },
  home: { text: "母銀河：どの銀河でもよい。どの銀河から見ても、ほかのすべてが遠ざかり、遠いほど速い。", facts: () => [] },
  // 2.4
  spectrum: { text: "そのときの宇宙の温度での黒体放射のスペクトル。高温ほどピークは短い波長にくる。", facts: s => { const T = M.tempAt(s.c); return [['temperature', `${T >= 10 ? k(T) : T.toFixed(2)} K`], ['peak', `${M.peakMM(T) < 0.01 ? `${F(M.peakMM(T) * 1000, 2)} μm` : `${F(M.peakMM(T), 2)} mm`}`]]; } },
  today: { text: "今測定される宇宙マイクロ波背景放射：ほぼ完全な黒体放射。", facts: () => [['temperature', `${M.T_CMB} K`], ['peak', `${M.peakMM(M.T_CMB).toFixed(2)} mm`]] },
  // 2.5
  particles: { text: "最初の数分間の自由な陽子と中性子。自由な中性子は約15分で崩壊するので、余った中性子はすぐにヘリウムに取り込まれた。", facts: () => [["中性子 : 陽子", `${M.NP.n} : ${M.NP.p}`]] },
  helium: { text: "ヘリウム4の原子核：陽子2個と中性子2個が、生き残れるだけ強く結びついている。", facts: () => [["質量での割合", pct(M.HE_MASS)]] },
  share: { text: "質量でみた結果の組成。最も古いガスや星で観測される値と一致する。", facts: () => [['hydrogen', pct(1 - M.HE_MASS)], ['helium', pct(M.HE_MASS)]] },
};
