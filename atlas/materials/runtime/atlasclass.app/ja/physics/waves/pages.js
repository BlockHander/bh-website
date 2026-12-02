// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
// a × 10ⁿ, in HTML and in tex
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const nm = x => (x * 1e9).toFixed(0), mm = (x, n = 2) => (x * 1e3).toFixed(n);
const S = M.STRING;

export const PAGES = [
  {
    kicker: "第18章", title: "波、音、波動光学", sub: "波、干渉、光",
    body: `
      <p class="lede">波は、伝わる物質は元の場所にとどめたまま、エネルギーをある場所から別の場所へ運びます。はじいた弦、管の中の空気、そして光そのものも、そうなっています。</p>
      <p>図では、両端を固定した弦が3つの腹をつくって振動しています。2つの波が弦に沿って反対向きに進み、足し合わさって、まったく動かない点ができます。その下では、開管と閉管の中の空気が、管に沿って同じことをしています。</p>
      <p>この章は、波とは何か、どれだけ速く進むかから始め、波が境界へ進むようす、偏光子を通るようす、動く波源の横を通るようすを追います。そのあと波を足し合わせます。うなり、定常波、そしてスリットや薄膜を通った光がつくる明暗の縞で、これは光が波であることの証拠です。</p>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 34 }, lit: 'standing', look: {}, scene: 'stand',
    fig: "定常波になった弦と2本の管",
  },
  {
    kicker: '18.1', title: "パルス波と波の性質", sub: "エネルギーは動き、媒質はとどまる",
    body: `
      <p class="lede"><b>波</b>は、物質を一緒に運ぶことなく、エネルギーと運動量をある場所から別の場所へ運びます。媒質の各部分は少し動いてまた戻り、伝わっていくのは乱れのほうです。</p>
      <p>弦を伝わる波や音のような<b>力学的な波</b>は、伝わるための媒質を必要とします。<b>電磁波</b>は必要とせず、光は <i>c</i> = ${sci(M.C_LIGHT)} m/s で何もない空間を横切ります。</p>
      <p><b>横波</b>では、図の弦のように、媒質が波の進む向きに垂直に動きます。<b>縦波</b>では、その向きに沿って前後に動き、媒質が詰まった<b>密</b>の部分と、広がった<b>疎</b>の部分ができます。空気中の音は縦波です。</p>
      <p>波の速さを決めるのは媒質で、波をどれだけ強く、またはどれだけ頻繁に揺らすかではありません。張力 <i>F</i><sub>T</sub>、単位長さあたりの質量 <i>m</i>/ℓ の弦では、次のとおりです。</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{F_T}{m/\ell}}`)}</div>
      <p><b>例。</b><i>m</i>/ℓ = ${S.mu.toFixed(4)} kg/m の弦を ${f(S.FT)} N で張ります。</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{${f(S.FT)}\ \text{N}}{${S.mu.toFixed(4)}\ \text{kg/m}}} = ${f(M.V_STRING)}\ \text{m/s}`)}</div>
      <p>張力を4倍にすると速さは2倍の ${f(M.V_STRING4, 0)} m/s になります。音は 20 °C の空気中でおよそ ${M.V_SOUND} m/s で進み、暖かい空気中ではさらに速くなります。</p>
      <p><b>振幅</b>は、静止位置からの最大の変位です。振幅が大きいほど、運ぶエネルギーも大きくなります。音の場合、振幅は圧力が通常の値の上下にどれだけ振れるかで、音の大きさを決めます。</p>`,
    cam: { target: [ST.pulse, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'bit', look: {}, scene: 'pulse',
    fig: "横波のパルスと縦波",
  },
  {
    kicker: '18.2', title: "周期波", sub: "λ = v/f",
    body: `
      <p class="lede">動きをくり返す波源は、<b>周期波</b>を送り出します。媒質の各点は、同じ周期を何度もくり返します。</p>
      <p><b>周期</b> <i>T</i> は1回の振動にかかる時間で、<b>振動数</b> <i>f</i> は1秒あたりの振動の回数です。</p>
      <div class="eq">${tex(String.raw`T = \frac{1}{f}`)}</div>
      <p><b>波長</b> λ は、波に沿った1回の振動の長さで、山から山までです。1周期の間に波は1波長だけ進むので、次のようになります。</p>
      <div class="eq">${tex(String.raw`v = \frac{\lambda}{T} = \lambda f \qquad \lambda = \frac{v}{f}`)}</div>
      <p><b>例。</b>14.1 の弦（<i>v</i> = ${f(M.V_STRING)} m/s）を ${f(M.PER.f)} Hz で揺らします。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${f(M.V_STRING)}}{${f(M.PER.f)}} = ${M.PER_LAM.toFixed(2)}\ \text{m} \\ T &= \frac{1}{${f(M.PER.f)}} = ${M.PER_T.toFixed(4)}\ \text{s}\end{aligned}`)}</div>
      <p>2つのグラフはよく似ていますが、示すことは違います。変位と位置のグラフは、弦全体のスナップショットで、λ を示します：${tex.inline(String.raw`y(x) = A\cos(2\pi x/\lambda)`)}。変位と時間のグラフは、1つの点について、<i>T</i> を示します：${tex.inline(String.raw`y(t) = A\cos(2\pi f t)`)}。</p>
      <p>振動数を決めるのは波源で、速さを決めるのは媒質です。だから音では、<b>音の高さ</b>が高いとは、振動数が高く、波長が短いことです。${M.SOUND.f} Hz の音叉は、空気中で長さ ${M.SOUND_LAM.toFixed(3)} m の波をつくります。振幅は振動数に依存しませんが、同じ振幅なら、振動数が高い波のほうが運ぶエネルギーは大きくなります。</p>`,
    cam: { target: [ST.per, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'point', look: {}, scene: 'per',
    fig: "40.0 Hz の波のスナップショットと時間変化",
  },
  {
    kicker: '18.3', title: "波の境界でのふるまい", sub: "反射し、透過し、ときに反転する",
    body: `
      <p class="lede">波が2つの媒質の境界に届くと、一部は<b>反射</b>されて戻り、一部は新しい媒質へ<b>透過</b>します。</p>
      <p>波がより<b>遅く</b>進む媒質（たとえば重い弦）へ入るとき、反射したパルスは<b>反転</b>して戻ってきます。より<b>速く</b>進む媒質へ入るときは、正立のまま戻ってきます。透過したパルスはいつも正立です。</p>
      <p>壁に結んだ弦は、遅い媒質の極端な場合です。端は動けず、パルス全体が反転して反射します。端が自由に滑る弦では、正立のまま反射します。</p>
      <p><b>振動数</b>は境界で変わりません。新しい媒質は、古い媒質に1周期ずつ揺らされるからです。速さは変わるので、波長もそれに応じて変わります。</p>
      <p><b>例。</b>14.2 の ${f(M.PER.f)} Hz の波が、同じ張力で、1メートルあたり ${M.BND_MU} 倍重い弦に移ります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v_2 &= \sqrt{\frac{${f(S.FT)}}{${M.BND_MU}(${S.mu.toFixed(4)})}} = ${f(M.V_HEAVY)}\ \text{m/s} \\ \lambda_2 &= \frac{${f(M.V_HEAVY)}}{${f(M.PER.f)}} = ${(M.V_HEAVY / M.PER.f).toFixed(2)}\ \text{m}\end{aligned}`)}</div>
      <p>速さは半分、波長も半分で、${f(M.PER.f)} Hz は同じままです。図でも同じ理由で、透過したパルスは遅い弦では細く、速い弦では太くなっています。</p>`,
    cam: { target: [ST.bnd, 0, 0], az: 0, el: 5, dist: 28 }, lit: 'lightHeavy', look: {}, scene: 'bnd',
    fig: "パルスが重い弦と、軽い弦に出会う",
  },
  {
    kicker: '18.4', title: "偏光", sub: "偏光できるのは横波だけ",
    body: `
      <p class="lede">横波では、媒質または場が進行方向を横切って動きます。横切るとは、上下でも左右でも、その間のどれでもよいということです。1つの向きだけに動く波は<b>偏光</b>しています。</p>
      <p>太陽や電球の光は<b>偏光していません</b>。電場は光線を横切るあらゆる向きを向き、たえず変わっています。<b>偏光子</b>は、その軸に沿った電場の成分だけを通すので、出てくる光はその軸に沿って偏光し、強度（単位面積あたりのパワー）は小さくなります。</p>
      <p>2枚目の偏光子である<b>検光子</b>は、同じ軸に向けるとその光を通します。ずらすと通る光は減り、90° にすると何も通りません。</p>
      <p>偏光できるのは横波だけです。光は偏光できるので、光が横波である証拠になります。音は偏光できません。空気は進む向きにだけ動くので、横切る向きがないのです。</p>
      <p>水面や道路で反射した光は、部分的に偏光していて、おもに左右に振動しています。偏光サングラスは軸が鉛直なので、そのまぶしさの多くを遮り、ほかの景色は通します。</p>`,
    cam: { target: [ST.pol + 0.4, 0, 0], az: 30, el: 18, dist: 30 }, lit: 'analyzer', look: {}, scene: 'pol',
    fig: "偏光子と回転する検光子",
  },
  {
    kicker: '18.5', title: "電磁波", sub: "自分で進んでいく場",
    body: `
      <p class="lede"><b>電磁波</b>は、電場と磁場がともに振動するものです。変化する一方の場がもう一方をつくるので、波には媒質が必要ありません。</p>
      <p>2つの場は、互いに、また進行方向にも垂直です。電磁波は横波です。2つの場は歩調をそろえて増減します。真空中では、すべての電磁波が <i>c</i> = ${sci(M.C_LIGHT)} m/s で進むので、λ = <i>c</i>/<i>f</i> です。</p>
      <p><b>例。</b>${f(M.FM.f / 1e6, 0)} MHz で放送する FM ラジオ局と、波長 ${nm(M.GREEN.lam)} nm の緑色の光です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.FM.f)}} = ${M.FM_LAM.toFixed(2)}\ \text{m} \\ f &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.GREEN.lam)}} = ${sciT(M.GREEN_F)}\ \text{Hz}\end{aligned}`)}</div>
      <p><b>電磁スペクトル</b>は、波長の長いほうから短いほうへ（振動数の低いほうから高いほうへ）並べた全範囲です。</p>
      <p class="eq">${M.SPECTRUM.join(' → ')}</p>
      <p>可視光は中ほどの狭い帯で、赤（波長がもっとも長い）から、オレンジ、黄、緑、青を経て、紫（もっとも短い）までです。大切なのは順序であって、各帯の正確な境目ではありません。</p>`,
    cam: { target: [ST.em, -0.5, 0], az: 16, el: 12, dist: 30 }, lit: 'efield', look: {}, scene: 'em',
    fig: "電磁波とスペクトル",
  },
  {
    kicker: '18.6', title: "ドップラー効果", sub: "前は高く、後ろは低く",
    body: `
      <p class="lede">救急車のサイレンは、近づいてくるときは高く聞こえ、通り過ぎて遠ざかると低くなります。この変化が<b>ドップラー効果</b>です。</p>
      <p>波源は1周期に山を1つ送り出し、山はそれぞれ、送り出したときの波源の位置から、波の速さで広がります。聞き手に近づく波源は、新しい山を直前の山のすぐ後ろに置くので、山は詰まって届きます。波長が短く、観測される振動数は<b>高く</b>なります。波源の後ろでは山が広がります。波長が長く、振動数は<b>低く</b>なります。</p>
      <p>聞き手のほうが動く場合も同じです。波源に向かって動くと、毎秒、聞き手に届く山が増えます。大切なのは相対運動です。近づくと高く、遠ざかると低くなります。相対速度が大きいほど、ずれも大きくなります。</p>
      <p>波源自身の振動数は変わりません。一緒に動く聞き手には、本来の音の高さが聞こえます。</p>
      <p>光にもこの効果が現れます。私たちから遠ざかる星や銀河の光は長い波長のほうへずれ（赤方偏移）、近づくものは短い波長のほうへずれます。</p>
      <p>図では、波源が波の速さの最大 ${f(M.DOP_RATIO, 2)} 倍で前後に振れています。</p>`,
    cam: { target: [ST.dop, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'crests', look: {}, scene: 'dop',
    fig: "動く波源からの山",
  },
  {
    kicker: '18.7', title: "波の干渉とうなり", sub: "波は出会ったところで足し合わされる",
    body: `
      <p class="lede">2つの波が同じ媒質の中で出会うと、各点の変位は、それぞれの波が単独でつくる変位の和になります。これが<b>重ね合わせの原理</b>です。</p>
      <p>2つのパルスは、ぶつかり、重なっている間は足し合わされ、まるで相手がいなかったかのようにそのまま通り過ぎます。2つの山、または2つの谷が出会うところでは、変位が足し合わされます。<b>強め合う干渉</b>です。山と谷が出会うところでは、打ち消し合います。<b>弱め合う干渉</b>です。</p>
      <p>わずかに振動数の異なる2つの音は、そろったりずれたりをくり返します。そろっているときは足し合わされて音が大きく、ずれているときは打ち消し合って音が小さくなります。音の大きさは<b>うなりの振動数</b>で増減します。</p>
      <div class="eq">${tex(String.raw`|f_\text{beat}| = |f_1 - f_2|`)}</div>
      <p><b>例。</b>${M.FORKS.f1} Hz と ${M.FORKS.f2} Hz の音叉を一緒に鳴らすと、毎秒 ${M.FORKS_BEAT} 回のうなりが生じます。図では、${M.BEAT.f1} Hz と ${M.BEAT.f2} Hz が、示された1秒間に ${M.BEAT_F} 回のうなりを生じます。</p>
      <p>音楽家はこうして調律します。基準の音と合わせて音を出し、うなりが遅くなって止まるまで調整します。うなりからわかるのは2つの振動数の差であって、どちらが高いかではありません。それを知るには、一方をわずかに変えて、うなりが速くなるか遅くなるかを見ます。</p>`,
    cam: { target: [ST.sup, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'beats', look: {}, scene: 'sup',
    fig: "互いに通り抜けるパルスと、うなり",
  },
  {
    kicker: '18.8', title: "定常波", sub: "節、腹、倍振動",
    body: `
      <p class="lede">弦を伝わる波とその端での反射のように、反対向きに進む2つの同じ波は足し合わされて<b>定常波</b>になります。進まずにその場で振動するパターンです。</p>
      <p><b>節</b>では2つの波がつねに打ち消し合い、媒質は決して動きません。節と節の中間の<b>腹</b>では、もっとも大きく動きます。隣り合う節は半波長ずつ離れています。</p>
      <p>収まる波長は限られます。両端を固定した弦は、両端が節なので、半波長の整数倍が収まり、その<b>倍振動</b>は次のとおりです。</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\lambda_n = \frac{2L}{n} \qquad f_n = \frac{nv}{2L} \\ n = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p><b>例。</b>${f(M.V_STRING)} m/s の弦の長さは ${M.STAND.L.toFixed(2)} m です。基本振動は ${f(M.STAND_F1)} Hz で、図の第3倍振動は ${f(M.standF(3), 0)} Hz、λ = ${M.STAND_LAM.toFixed(3)} m です。</p>
      <p>管の中では、空気が管に沿って前後に動きます。<b>開いた</b>端は変位の腹で、<b>閉じた</b>端は節です。両端が開いた管は弦と同じようにふるまいます（両端が自由な弦と同じです）。すべての倍振動が出ます：${tex.inline(String.raw`f_n = nv/2L`)}。一方の端が閉じた管は、片方の端が節、もう片方が腹なので、4分の1波長の奇数倍が収まります：${tex.inline(String.raw`f_n = nv/4L`)}、<i>n</i> は奇数のみです。一方の端が固定され、もう一方が自由な弦も同じです。</p>
      <table class="data">
        <tr><th>管 ${M.PIPE.L.toFixed(3)} m、<i>v</i> = ${M.V_SOUND} m/s</th><td><i>n</i> = 1</td><td>2</td><td>3</td></tr>
        <tr><th>両端が開いた管 (Hz)</th><td>${f(M.OPEN_F(1), 0)}</td><td>${f(M.OPEN_F(2), 0)}</td><td>${f(M.OPEN_F(3), 0)}</td></tr>
        <tr><th>一端が閉じた管 (Hz)</th><td>${f(M.CLOSED_F(1))}</td><td>なし</td><td>${f(M.CLOSED_F(3))}</td></tr>
      </table>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 32 }, lit: 'nodes', look: {}, scene: 'stand',
    fig: "弦と管の中の定常波",
  },
  {
    kicker: '18.9', title: "回折", sub: "波はすき間を通って、縁を回り込んで広がる",
    body: `
      <p class="lede">波が開口を通り抜けたり、縁を通り過ぎたりすると、その後ろの領域へ広がります。これが<b>回折</b>です。開口が波長と同じくらいの大きさのときに、もっとも強く起こります。</p>
      <p>波長がおよそ1メートルの音は、戸口で曲がるので、角の向こうの音が聞こえます。波長が ${nm(M.SS.lam)} nm 付近の光では、広がりがはっきり見えるようになるのに、はるかに狭いスリットが必要です。</p>
      <p>幅 <i>a</i> の単スリットを通った光は、広くて明るい中央と、その横の暗い帯をつくります。スリットの両半分からの光は、スリットを横切る経路差 ${tex.inline(String.raw`\Delta D = a\sin\theta`)} が波長の整数倍になる角度で、打ち消し合います。</p>
      <div class="eq">${tex(String.raw`\begin{gathered}a\sin\theta = m\lambda \qquad a\frac{y_\text{min}}{L} \approx m\lambda \\ m = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p>2番目の形は、距離 <i>L</i> だけ離れたスクリーンに対する小角近似を使っています。</p>
      <p><b>例。</b>波長 ${nm(M.SS.lam)} nm の光が、幅 ${mm(M.SS.a, 4)} mm のスリットを通って、${f(M.SS.L, 2)} m 離れたスクリーンに当たります。最初の暗線の位置は次のとおりです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}y_1 &= \frac{\lambda L}{a} = \frac{(${sciT(M.SS.lam)})(${f(M.SS.L, 2)})}{${sciT(M.SS.a)}} \\ &= ${(M.SS_Y1 * 100).toFixed(2)}\ \text{cm}\end{aligned}`)}</div>
      <p>中央の明るい帯は、一方の最初の極小からもう一方まで、${(2 * M.SS_Y1 * 100).toFixed(2)} cm の幅があり、ほかの帯の2倍です。スリットが狭いほど、パターンは広く広がります。パターンは開口の形にもよります。丸い穴は、まわりに輪のある明るい円盤をつくります。</p>`,
    cam: { target: [ST.slit + 2.2, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'slitScreen', look: {}, scene: 'slit',
    fig: "単スリットとその縞",
  },
  {
    kicker: '18.10', title: "二重スリット干渉と回折格子", sub: "d sin θ = mλ",
    body: `
      <p class="lede">距離 <i>d</i> だけ離れた2つの細いスリットを通った光は、それぞれから広がって重なります。2つのスリットは同じ波で照らされるので、そろった2つの波源として働き、スクリーン上に等間隔の明暗の<b>縞</b>をつくります。</p>
      <p>角度 θ の点に届くには、一方のスリットからの光が他方より ${tex.inline(String.raw`\Delta D = d\sin\theta`)} だけ長く進みます。その差が波長の整数倍になる場所では、波がそろって届き、縞は明るくなります。</p>
      <div class="eq">${tex(String.raw`\begin{gathered}d\sin\theta = m\lambda \qquad d\frac{y_\text{max}}{L} \approx m\lambda \\ m = 0, 1, 2, \dots\end{gathered}`)}</div>
      <p>中間、つまりΔ<i>D</i> が整数に半波長を加えた値になるところでは、打ち消し合います。明るい縞は等間隔 Δ<i>y</i> = λ<i>L</i>/<i>d</i> で並び、それぞれのスリットの単スリットのパターンに従って、横にいくほど暗くなります。</p>
      <p><b>例。</b>スリットの間隔 ${mm(M.DS.d, 3)} mm、波長 ${nm(M.DS.lam)} nm の光、${f(M.DS.L, 2)} m 離れたスクリーンです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta y &= \frac{(${sciT(M.DS.lam)})(${f(M.DS.L, 2)})}{${sciT(M.DS.d)}} \\ &= ${mm(M.DS_DY)}\ \text{mm}\end{aligned}`)}</div>
      <p>ヤングの二重スリットの実験は、1801年にこれを示しました。粒子なら明るい帯が2本できるだけです。暗い縞をつくるように打ち消し合えるのは波だけなので、これは光が波である証拠です。</p>
      <p><b>回折格子</b>には、等間隔のスリットがたくさんあります。明るい極大は同じ角度、d sin θ = mλ にできますが、はるかに鋭く明るくなります。白色光では、中央（<i>m</i> = 0）は白いままで、高い次数ほどスペクトルに広がり、紫が中央にもっとも近く、赤がもっとも外側になります。1 mm あたり ${M.GRATING.lines} 本の格子では、1次の赤（${nm(M.RED)} nm）は ${f(M.gratingDeg(M.RED))}°、紫（${nm(M.VIOLET)} nm）は ${f(M.gratingDeg(M.VIOLET))}° にあります。</p>`,
    cam: { target: [ST.dbl + 2.8, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'paths', look: {}, scene: 'dbl',
    fig: "2つのスリットとその縞",
  },
  {
    kicker: '18.11', title: "薄膜干渉", sub: "2つの反射がつくる色",
    body: `
      <p class="lede">シャボン玉や油膜の色は、膜の上の面で反射した光と、下の面で反射した光が干渉することで生まれます。</p>
      <p><b>より大きな</b>屈折率の媒質で反射すると、波が反転します。位相が 180°、つまり半周期変わります。<b>より小さな</b>屈折率の媒質での反射は反転せず、新しい媒質へ入る光が反転することもありません。</p>
      <p>垂直入射では、2番目の反射は、厚さ <i>t</i> の膜の中を余分に 2<i>t</i> 進みます。膜の中の波長は λ/<i>n</i> です。反転の数を数えてから比べます。反射の一方だけが反転するなら、2<i>t</i> が λ/<i>n</i> の整数倍に半分を加えた値のときに2つの波がそろいます。両方が反転するか、どちらも反転しないなら、2<i>t</i> が λ/<i>n</i> の整数倍のとき（Δ<i>D</i> = <i>m</i>λ）です。</p>
      <p><b>例。</b>シャボン膜（<i>n</i> = ${M.SOAP.n}）は両側が空気なので、上の反射だけが反転します。波長 ${nm(M.SOAP.lam)} nm の光を明るく反射するもっとも薄い膜は、2<i>t</i> = ½(λ/<i>n</i>) です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{\lambda}{4n} = \frac{${nm(M.SOAP.lam)}\ \text{nm}}{4(${M.SOAP.n})} \\ &= ${(M.SOAP_T * 1e9).toFixed(1)}\ \text{nm}\end{aligned}`)}</div>
      <p>厚さごとに強められる波長が異なるので、厚さが変化する膜には色の帯が現れます。波長よりはるかに薄い膜は、ほとんど何も反射しません。反転した上の反射が下の反射を打ち消すからで、シャボン玉は割れる直前に暗くなります。</p>
      <p>レンズの<b>反射防止膜</b>は、逆の働きをします。ガラス（<i>n</i> = ${M.AR.glass}）の上のフッ化マグネシウム（<i>n</i> = ${M.AR.n}）では、どちらの反射もより大きな屈折率の面で起こるため、どちらも反転し、膜の厚さが膜の中での4分の1波長のとき、打ち消し合います。波長 ${nm(M.AR.lam)} nm の光では ${tex.inline(String.raw`t = \lambda/4n`)} = ${(M.AR_T * 1e9).toFixed(1)} nm です。</p>`,
    cam: { target: [ST.film - 0.3, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'sum', look: {}, scene: 'film',
    fig: "シャボン膜からの2つの反射",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
export const PLATES = {
  string: { text: "1つのパルスが走る長い弦。パルスが通るとき、弦の各部分は上へ、続いて下へ動き、パルスそのものは先へ進みます。", facts: s => [["パルスの位置：", `${f(M.pulseX(s.c))}（描画上の単位）`], ["実際の弦での速さ", `${f(M.V_STRING)} m/s`]] },
  bit: { text: "弦の一部分。パルスが通るとき、まっすぐ上がって下がり、はじめの位置で終わります。波が運ぶのはエネルギーであり、物質ではありません。", facts: s => [['height', `${f(M.pulseY(1.0, s.c), 2)}（描画上の単位）`]] },
  speed: { text: `波の速度。弦では、張力と単位長さあたりの質量だけで決まります。${f(S.FT)} N と ${S.mu.toFixed(4)} kg/m からは ${f(M.V_STRING)} m/s になります。`, facts: () => [["v = √(F_T/(m/ℓ))", `${f(M.V_STRING)} m/s`]] },
  coils: { text: "引き伸ばしたばねのようなコイルの列。それぞれが列に沿って前後に動き、詰まった場所（密）と広がった場所（疎）が列に沿って伝わります。空気中の音は、この種類の波です。", facts: () => [['wavelength', "密から密まで"]] },
  coil: { text: "1つのコイル。自分の位置のまわりで振動し、波と一緒に進むことはありません。", facts: s => [['displacement', `${f(M.longXi(1.0, s.c), 2)}（描画上の単位）`]] },
  snapshot: { text: `ある瞬間の弦全体：変位と位置のグラフ。山から山までが1波長で、${M.PER_LAM.toFixed(2)} m です。`, facts: () => [["λ = v/f", `${M.PER_LAM.toFixed(2)} m`], ['amplitude', cm(M.PER.A)]] },
  point: { text: `弦の1点、${M.PER_X0} m の位置。上下に動き、弦に沿っては動きません。`, facts: s => [['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  lambda: { text: "波長：波の1回分の振動の長さ。ここでは、1つの山から次の山まで。", facts: () => [['λ', `${M.PER_LAM.toFixed(2)} m`]] },
  perV: { text: "波は1周期に1波長だけ進むので、v = λ/T = λf です。", facts: () => [['v', `${f(M.V_STRING)} m/s`]] },
  history: { text: "印をつけた点の変位と時間のグラフ。1回の振動に、1周期かかります。", facts: s => [['t', `${(M.perTime(s.c) * 1000).toFixed(1)} ms`], ['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  period: { text: "周期：1回の振動にかかる時間、T = 1/f。", facts: () => [['T', `${(M.PER_T * 1000).toFixed(1)} ms`], ['f', `${f(M.PER.f)} Hz`]] },
  amp: { text: "振幅：静止位置からの最大の変位。弦をどれだけ強く揺らすかで決まり、振動数では決まりません。", facts: () => [['A', cm(M.PER.A)]] },
  lightHeavy: { text: "軽い弦が重い弦に結ばれています。パルスは重い弦で遅くなり、反射は反転して戻ってきます。", facts: () => [['reflected', `高さの ${f(M.reflF(2, 1), 2)}（反転）`], ['transmitted', `高さの ${f(M.transF(2, 1), 2)}`]] },
  heavyLight: { text: "重い弦が軽い弦に結ばれています。パルスは軽い弦で速くなり、反射は正立のまま戻ってきます。", facts: () => [['reflected', `高さの ${f(M.reflF(1, 2), 2)}（正立）`], ['transmitted', `高さの ${f(M.transF(1, 2), 2)}`]] },
  polarizer: { text: "軸が鉛直な偏光子。軸に沿った電場の成分は通し、残りは吸収するので、出てくる光は鉛直に偏光し、強度が小さくなります。", facts: () => [['axis', 'vertical']] },
  analyzer: { text: "1枚目から θ だけ回した2枚目の偏光子。回すほど通る光は減り、90° では何も通りません。", facts: s => [['θ', `${f(M.polAngle(s.c), 0)}°`], ["通る電場", `${(100 * M.polPass(s.c)).toFixed(0)}%`]] },
  field: { text: "光の電場を、光線に沿った矢印として描いたもの。偏光子の前では光線を横切るあらゆる向きを向き、後では軸に沿ってだけ向きます。", facts: () => [['direction', "つねに光線に垂直"]] },
  efield: { text: "電場：進行方向を横切る、上下方向。", facts: () => [["歩調をそろえて", "磁場"]] },
  bfield: { text: "磁場：電場にも進行方向にも垂直で、電場とともに増減します。", facts: () => [] },
  cdir: { text: "真空中では、どの電磁波も同じ速さで進みます。", facts: () => [['c', `${sci(M.C_LIGHT)} m/s`]] },
  spectrum: { text: "電磁スペクトル。波長のもっとも長いものから短いものまで。可視光は、赤から紫までの狭い帯です。", facts: () => [['order', M.SPECTRUM.join(', ')]] },
  source: { text: "前後に振れる音源。その振動数は変わりません。", facts: s => [['velocity', `波の速さの ${f(M.dopV(s.c) / M.DOP.v, 2)}`]] },
  crests: { text: "山はそれぞれ、送り出されたときの波源の位置から円形に広がります。動く波源の前では山が詰まり、後ろでは広がります。", facts: () => [["山の間隔：", `${M.DOP.Te} s（描画上）`]] },
  earR: { text: "右にいる聞き手。波源が近づく間は、山が詰まって届きます。音は高くなります。", facts: s => [['hears', M.dopV(s.c) > 0.15 ? "波源より高い" : M.dopV(s.c) < -0.15 ? "波源より低い" : "波源自身の音の高さ"]] },
  earL: { text: "左にいる聞き手。波源が遠ざかる間は、山の間隔が広がって届きます。音は低くなります。", facts: s => [['hears', M.dopV(s.c) < -0.15 ? "波源より高い" : M.dopV(s.c) > 0.15 ? "波源より低い" : "波源自身の音の高さ"]] },
  constructive: { text: "2つの正立のパルスが出会います。重なっている間、弦の変位はその和で、2倍の高さになり、そのあと、それぞれはそのまま進みます。", facts: () => [["完全に重なったとき", "高さの2倍"]] },
  destructive: { text: "正立のパルスと反転したパルス。完全に重なったときは打ち消し合って弦が一瞬平らになり、そのあと、それぞれはそのまま進みます。", facts: () => [["完全に重なったとき", '0']] },
  twoWaves: { text: `${M.BEAT.f1} Hz と ${M.BEAT.f2} Hz の2つの波の1秒間。はじめはそろっていて、ずれていき、またそろいます。`, facts: () => [['f₁', `${M.BEAT.f1} Hz`], ['f₂', `${M.BEAT.f2} Hz`]] },
  beats: { text: "その和。2つがそろっているところは大きく、打ち消し合うところは静かになります。これがうなりです。", facts: s => [["f_beat = |f₁ − f₂|", `${M.BEAT_F} Hz`], ['t', `${M.beatT(s.c).toFixed(2)} s`]] },
  standing: { text: `両端を固定した長さ ${M.STAND.L.toFixed(2)} m の弦が第3倍振動をしています。半波長が3つ収まります。`, facts: () => [['f₃', `${f(M.standF(3), 0)} Hz`], ["λ₃ = 2L/3", `${M.STAND_LAM.toFixed(3)} m`]] },
  nodes: { text: "決して動かない節は、半波長ずつ離れています。その中間の腹がもっとも大きく振れます。", facts: () => [['nodes', `${M.STAND.n + 1}`], ['antinodes', `${M.STAND.n}`]] },
  openPipe: { text: "両端が開いた管の基本振動。空気は開いた端（腹）でもっとも大きく動き、中央（節）ではまったく動きません。半波長が収まります。", facts: () => [["f₁ = v/2L", `${f(M.OPEN_F(1), 0)} Hz`]] },
  closedPipe: { text: "一端が閉じた管の基本振動。空気は閉じた端（節）では動けず、開いた端でもっとも大きく動きます。4分の1波長が収まります。", facts: () => [["f₁ = v/4L", `${f(M.CLOSED_F(1))} Hz`], ["次の倍振動", `${f(M.CLOSED_F(3))} Hz (n = 3)`]] },
  slit: { text: "スリット。図では幅が変わります。波長に比べて狭いほど、波は広く広がります。", facts: s => [['a', `${(M.slitA(s.c) / M.SLIT.lamD).toFixed(1)} λ`]] },
  slitWaves: { text: "まっすぐな山がスリットに届き、通り抜けると曲線になって広がります。大部分は中央の明るい帯の中です。", facts: () => [] },
  slitScreen: { text: "スクリーンとその上の強度：広くて明るい中央と、a sin θ = mλ のところにある暗線。", facts: s => [["最初の暗線", `θ = ${f(Math.asin(M.SLIT.lamD / M.slitA(s.c)) * 180 / Math.PI)}°`]] },
  slits: { text: "同じ波で照らされた2つの細いスリットは、そろった波を送り出します。", facts: () => [['d', `${(M.DBL.d / M.DBL.lamD).toFixed(0)} λ（描画上）`]] },
  dblWaves: { text: "2つのスリットからの山。赤と青の山が交わるところで波は足し合わされ、その間では山と谷が出会って打ち消し合います。", facts: () => [] },
  dblScreen: { text: "等間隔の明るい縞。端にいくほど暗くなり、それぞれのスリットの単スリットのパターンに従います。", facts: () => [] },
  paths: { text: "各スリットからスクリーン上の1点までの経路。差が波長の整数倍のところは明るく、そこからさらに半波長ずれたところは暗くなります。", facts: s => { const d = M.dblPath(M.dblProbe(s.c)) / M.DBL.lamD; return [['ΔD', `${d.toFixed(2)} λ`], ['here', Math.abs(d - Math.round(d)) < 0.12 ? 'bright' : Math.abs(d - Math.round(d)) > 0.38 ? 'dark' : 'between']]; } },
  film: { text: `両側が空気のシャボン膜、n = ${M.SOAP.n}。図では厚さが変わります。`, facts: s => [['t', `${f(M.filmT(s.c), 0)} nm`], ['2nt', `${f(2 * M.FILM.n * M.filmT(s.c), 0)} nm`]] },
  rays: { text: "上の面で反射した光（赤）は、より大きな屈折率で反射するので反転しています。下で反射した光（青）は反転しませんが、膜の中を余分に 2t 進みます。", facts: () => [['flips', "1（上の面のみ）"]] },
  sum: { text: `波長 ${M.FILM.lam} nm の光の2つの反射と、その和。そろっていれば膜は明るく見え、半周期ずれていれば暗く見えます。`, facts: s => { const t = M.filmT(s.c); return [['lag', `${(M.filmLag(t) % 1).toFixed(2)} cycle`], ["反射した電場", `最大の ${(100 * M.filmAmp(t)).toFixed(0)}%`]]; } },
};
