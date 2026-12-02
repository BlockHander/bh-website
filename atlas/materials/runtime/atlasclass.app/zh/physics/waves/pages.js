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
    kicker: "第 18 章", title: "波、声与物理光学", sub: "波、干涉与光",
    body: `
      <p class="lede">波把能量从一处带到另一处,而它所经过的物质留在原地。拨动的弦、管中的空气和光本身,都是如此。</p>
      <p>图中,两端固定的弦振动成三个波腹。两列波沿弦朝相反的方向传播并叠加,使某些点始终不动。弦的下方,开管和闭管中的空气沿着管做同样的事。</p>
      <p>本章先讲什么是波、波走多快,然后跟随波到达边界、穿过偏振片、经过运动的波源。接着把波相加:拍、驻波,以及光穿过狭缝和在薄膜中形成的明暗条纹,这是光是波的证据。</p>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 34 }, lit: 'standing', look: {}, scene: 'stand',
    fig: "弦和两根管中的驻波",
  },
  {
    kicker: '18.1', title: "波脉冲与波的性质", sub: "能量移动,介质留在原地",
    body: `
      <p class="lede"><b>波</b>把能量和动量从一处带到另一处,而不带着物质一起走。介质的每一小块只移动一点然后回到原处;传播的是扰动。</p>
      <p><b>机械波</b>,如弦上的波或声音,需要介质来传播。<b>电磁波</b>则不需要:光以 <i>c</i> = ${sci(M.C_LIGHT)} m/s 穿过真空。</p>
      <p>在<b>横波</b>中,介质垂直于波的传播方向运动,就像图中的弦。在<b>纵波</b>中,介质沿这个方向来回运动,形成<b>密部</b>(介质挤在一起的地方)和<b>疏部</b>(介质散开的地方)。空气中的声音是纵波。</p>
      <p>波速由介质决定,而不是由摇动得多用力或多频繁决定。在张力为 <i>F</i><sub>T</sub>、单位长度质量为 <i>m</i>/ℓ 的弦上:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{F_T}{m/\ell}}`)}</div>
      <p><b>例题。</b>一根 <i>m</i>/ℓ = ${S.mu.toFixed(4)} kg/m 的弦,被拉紧到 ${f(S.FT)} N:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{${f(S.FT)}\ \text{N}}{${S.mu.toFixed(4)}\ \text{kg/m}}} = ${f(M.V_STRING)}\ \text{m/s}`)}</div>
      <p>张力变为四倍,波速加倍,为 ${f(M.V_STRING4, 0)} m/s。声音在 20 °C 的空气中约以 ${M.V_SOUND} m/s 传播,在更暖的空气中更快。</p>
      <p><b>振幅</b>是偏离静止位置的最大位移。振幅越大,携带的能量越多。对声音来说,振幅是压强在正常值上下摆动的幅度,它决定响度。</p>`,
    cam: { target: [ST.pulse, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'bit', look: {}, scene: 'pulse',
    fig: "横向脉冲与纵波",
  },
  {
    kicker: '18.2', title: "周期波", sub: "λ = v/f",
    body: `
      <p class="lede">重复自己运动的波源发出<b>周期波</b>。介质的每个点一遍又一遍地经历同样的循环。</p>
      <p><b>周期</b> <i>T</i> 是一次循环的时间,<b>频率</b> <i>f</i> 是每秒的循环次数:</p>
      <div class="eq">${tex(String.raw`T = \frac{1}{f}`)}</div>
      <p><b>波长</b> λ 是沿波一次循环的长度,即波峰到波峰的距离。在一个周期内波前进一个波长,所以</p>
      <div class="eq">${tex(String.raw`v = \frac{\lambda}{T} = \lambda f \qquad \lambda = \frac{v}{f}`)}</div>
      <p><b>例题。</b>14.1 中的弦(<i>v</i> = ${f(M.V_STRING)} m/s)以 ${f(M.PER.f)} Hz 摇动:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${f(M.V_STRING)}}{${f(M.PER.f)}} = ${M.PER_LAM.toFixed(2)}\ \text{m} \\ T &= \frac{1}{${f(M.PER.f)}} = ${M.PER_T.toFixed(4)}\ \text{s}\end{aligned}`)}</div>
      <p>两张图看起来相似,说的却是不同的事。位移随位置的变化,即整根弦的一张快照,显示 λ:${tex.inline(String.raw`y(x) = A\cos(2\pi x/\lambda)`)}。位移随时间的变化,针对一个点,显示 <i>T</i>:${tex.inline(String.raw`y(t) = A\cos(2\pi f t)`)}。</p>
      <p>波源决定频率;介质决定波速。所以对声音来说,<b>音调</b>较高就是频率较高、波长较短:一个 ${M.SOUND.f} Hz 的音叉在空气中产生的波长为 ${M.SOUND_LAM.toFixed(3)} m。振幅与频率无关,但在相同振幅下,频率较高的波携带的能量更多。</p>`,
    cam: { target: [ST.per, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'point', look: {}, scene: 'per',
    fig: "40.0 Hz 的波的快照与历史",
  },
  {
    kicker: '18.3', title: "波在边界处的行为", sub: "反射、透射,有时倒转",
    body: `
      <p class="lede">波到达两种介质的边界时,一部分被<b>反射</b>回来,一部分<b>透射</b>进入新的介质。</p>
      <p>进入波传播得<b>更慢</b>的介质(比如较重的弦)时,反射脉冲<b>倒转</b>着返回。进入传播得<b>更快</b>的介质时,它正立着返回。透射脉冲总是正立的。</p>
      <p>系在墙上的弦是慢介质的极端情形:末端不能移动,整个脉冲倒转着反射。末端可以自由滑动的弦,则使脉冲正立着反射。</p>
      <p><b>频率</b>在边界处不变:新的介质被旧的介质一次一次地带动。速度改变了,所以波长也随之改变。</p>
      <p><b>例题。</b>14.2 中 ${f(M.PER.f)} Hz 的波进入每米重 ${M.BND_MU} 倍的弦,张力相同:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v_2 &= \sqrt{\frac{${f(S.FT)}}{${M.BND_MU}(${S.mu.toFixed(4)})}} = ${f(M.V_HEAVY)}\ \text{m/s} \\ \lambda_2 &= \frac{${f(M.V_HEAVY)}}{${f(M.PER.f)}} = ${(M.V_HEAVY / M.PER.f).toFixed(2)}\ \text{m}\end{aligned}`)}</div>
      <p>速度减半,波长减半,频率仍是 ${f(M.PER.f)} Hz。图中,透射脉冲在慢弦上较窄,在快弦上较宽,原因相同。</p>`,
    cam: { target: [ST.bnd, 0, 0], az: 0, el: 5, dist: 28 }, lit: 'lightHeavy', look: {}, scene: 'bnd',
    fig: "脉冲遇到较重的弦,和较轻的弦",
  },
  {
    kicker: '18.4', title: "偏振", sub: "只有横波才能被偏振",
    body: `
      <p class="lede">在横波中,介质或场垂直于传播方向运动,而垂直可以指上下、左右,或两者之间的任何方向。只沿一个方向运动的波是<b>偏振</b>的。</p>
      <p>太阳或灯泡发出的光是<b>非偏振</b>的:它的电场在光束的横截面上朝各个方向,并且不断变化。<b>偏振片</b>只让沿它的透振方向的那一部分电场通过,所以射出的光沿该方向偏振,强度(单位面积的功率)较低。</p>
      <p>第二个偏振片,即<b>检偏器</b>,转到相同的透振方向时,让这束光通过。转开时,通过的光变少,转到垂直(90°)时,没有光通过。</p>
      <p>只有横波才能被偏振。光可以,这证明光是横波。声音则不能:它的空气只沿传播方向运动,没有可供选择的横向。</p>
      <p>从水面或路面反射的光是部分偏振的,主要是水平方向。偏振太阳镜的透振方向是竖直的,所以能挡掉那种大部分眩光,同时让其余景物通过。</p>`,
    cam: { target: [ST.pol + 0.4, 0, 0], az: 30, el: 18, dist: 30 }, lit: 'analyzer', look: {}, scene: 'pol',
    fig: "偏振片和转动的检偏器",
  },
  {
    kicker: '18.5', title: "电磁波", sub: "自己传播自己的场",
    body: `
      <p class="lede"><b>电磁波</b>是电场和磁场一起振荡。每个变化的场产生另一个场,所以波不需要介质。</p>
      <p>两个场彼此垂直,也都垂直于传播方向:电磁波是横波。它们同步地增强和减弱。在真空中,所有电磁波都以 <i>c</i> = ${sci(M.C_LIGHT)} m/s 传播,所以 λ = <i>c</i>/<i>f</i>。</p>
      <p><b>例题。</b>一个以 ${f(M.FM.f / 1e6, 0)} MHz 广播的 FM 电台,以及波长 ${nm(M.GREEN.lam)} nm 的绿光:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.FM.f)}} = ${M.FM_LAM.toFixed(2)}\ \text{m} \\ f &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.GREEN.lam)}} = ${sciT(M.GREEN_F)}\ \text{Hz}\end{aligned}`)}</div>
      <p><b>电磁波谱</b>是整个范围,按波长递减(频率递增)排列:</p>
      <p class="eq">${M.SPECTRUM.join(' → ')}</p>
      <p>可见光是中间的一条窄带,从红光(波长最长)经橙、黄、绿、蓝到紫光(波长最短)。重要的是顺序,而不是每个波段的确切边界。</p>`,
    cam: { target: [ST.em, -0.5, 0], az: 16, el: 12, dist: 30 }, lit: 'efield', look: {}, scene: 'em',
    fig: "电磁波与电磁波谱",
  },
  {
    kicker: '18.6', title: "多普勒效应", sub: "前方较高,后方较低",
    body: `
      <p class="lede">救护车的警笛在朝你驶来时听起来较高,经过并远去时音调降低。这种变化就是<b>多普勒效应</b>。</p>
      <p>波源每个周期发出一个波峰,每个波峰从发出时波源所在的位置起,以波速向外传播。朝着听者运动的波源,使每个新的波峰紧跟在前一个后面更近的地方,所以波峰挤在一起到达:波长较短,观测到的频率<b>较高</b>。在波源后面,它们是散开的:波长较长,频率<b>较低</b>。</p>
      <p>如果运动的是听者,情形也一样:朝着波源运动时,每秒到达听者的波峰更多。重要的是相对运动。靠近:较高;远离:较低。相对速度越大,变化越大。</p>
      <p>波源本身的频率并不改变。与它一起运动的听者听到的是真实的音调。</p>
      <p>光也表现出这种效应。远离我们的恒星或星系,其光向较长的波长移动(红移);靠近我们的则向较短的波长移动。</p>
      <p>图中,波源以最高达波速 ${f(M.DOP_RATIO, 2)} 倍的速度来回摆动。</p>`,
    cam: { target: [ST.dop, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'crests', look: {}, scene: 'dop',
    fig: "运动波源发出的波峰",
  },
  {
    kicker: '18.7', title: "波的干涉与拍", sub: "波相遇的地方就相加",
    body: `
      <p class="lede">两列波在同一介质中相遇时,每个点的位移是每列波单独引起的位移之和。这就是<b>叠加原理</b>。</p>
      <p>两个脉冲相撞,重叠时相加,然后不变地继续前进,就像对方从来没有在那里一样。两个波峰或两个波谷相遇的地方,位移相加:<b>干涉相长</b>。波峰遇到波谷的地方,它们抵消:<b>干涉相消</b>。</p>
      <p>两个频率略有不同的声音,时而同步,时而失步。同步时它们相加,声音响;失步时它们抵消,声音轻。响度以<b>拍频</b>起伏:</p>
      <div class="eq">${tex(String.raw`|f_\text{beat}| = |f_1 - f_2|`)}</div>
      <p><b>例题。</b>频率分别为 ${M.FORKS.f1} Hz 和 ${M.FORKS.f2} Hz 的音叉同时发声,每秒拍 ${M.FORKS_BEAT} 次。图中,${M.BEAT.f1} Hz 和 ${M.BEAT.f2} Hz 在所示的一秒内拍 ${M.BEAT_F} 次。</p>
      <p>音乐家就是这样调音的:把音与参考音同时发出,调整到拍变慢直到消失。拍告诉你两个频率的差,而不是哪一个更高;要知道哪个更高,就把其中一个稍微改变一点,看拍变快还是变慢。</p>`,
    cam: { target: [ST.sup, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'beats', look: {}, scene: 'sup',
    fig: "脉冲互相穿过,以及拍",
  },
  {
    kicker: '18.8', title: "驻波", sub: "波节、波腹与谐波",
    body: `
      <p class="lede">两列相同的波沿相反的方向传播,比如弦上的一列波和它在末端的反射波,叠加成<b>驻波</b>:一种在原地振荡而不传播的图样。</p>
      <p>在<b>波节</b>处,两列波总是抵消,介质从不运动。在波节中间的<b>波腹</b>处,介质运动得最大。相邻的波节相距半个波长。</p>
      <p>只有某些波长能够容纳。两端固定的弦在两端各有一个波节,所以它容纳整数个半波长,它的<b>谐波</b>是</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\lambda_n = \frac{2L}{n} \qquad f_n = \frac{nv}{2L} \\ n = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p><b>例题。</b>波速为 ${f(M.V_STRING)} m/s 的弦长 ${M.STAND.L.toFixed(2)} m。它的基频是 ${f(M.STAND_F1)} Hz,图中的三次谐波是 ${f(M.standF(3), 0)} Hz,λ = ${M.STAND_LAM.toFixed(3)} m。</p>
      <p>在管中,空气沿管来回运动。<b>开</b>口端是位移的波腹;<b>闭</b>口端是波节。两端开口的管与弦的情形相同(也与两端自由的弦相同):每个谐波都有,${tex.inline(String.raw`f_n = nv/2L`)}。一端闭口的管,一端是波节,另一端是波腹,所以它容纳奇数个四分之一波长:${tex.inline(String.raw`f_n = nv/4L`)},其中 <i>n</i> 只能取奇数。一端固定、另一端自由的弦也是如此。</p>
      <table class="data">
        <tr><th>管长 ${M.PIPE.L.toFixed(3)} m,<i>v</i> = ${M.V_SOUND} m/s</th><td><i>n</i> = 1</td><td>2</td><td>3</td></tr>
        <tr><th>两端开口 (Hz)</th><td>${f(M.OPEN_F(1), 0)}</td><td>${f(M.OPEN_F(2), 0)}</td><td>${f(M.OPEN_F(3), 0)}</td></tr>
        <tr><th>一端闭口 (Hz)</th><td>${f(M.CLOSED_F(1))}</td><td>无</td><td>${f(M.CLOSED_F(3))}</td></tr>
      </table>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 32 }, lit: 'nodes', look: {}, scene: 'stand',
    fig: "弦上和管中的驻波",
  },
  {
    kicker: '18.9', title: "衍射", sub: "波穿过缝隙、绕过边缘而扩散",
    body: `
      <p class="lede">波穿过开口或经过边缘时,会扩散到它后面的区域。这就是<b>衍射</b>。当开口与波长大小相近时,衍射最强。</p>
      <p>声音的波长约为一米,能绕过门口,所以你能绕着拐角听到声音。光的波长接近 ${nm(M.SS.lam)} nm,需要窄得多的狭缝,才容易看到它的扩散。</p>
      <p>光通过宽度为 <i>a</i> 的单缝,形成宽阔的亮中心,两侧是较暗的条带。当穿过狭缝的路程差 ${tex.inline(String.raw`\Delta D = a\sin\theta`)} 是波长的整数倍时,来自狭缝两半的光在相应的角度上抵消:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}a\sin\theta = m\lambda \qquad a\frac{y_\text{min}}{L} \approx m\lambda \\ m = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p>第二种形式对距离为 <i>L</i> 的屏使用了小角近似。</p>
      <p><b>例题。</b>波长 ${nm(M.SS.lam)} nm 的光通过宽 ${mm(M.SS.a, 4)} mm 的狭缝,射到 ${f(M.SS.L, 2)} m 远的屏上。第一暗纹在</p>
      <div class="eq">${tex(String.raw`\begin{aligned}y_1 &= \frac{\lambda L}{a} = \frac{(${sciT(M.SS.lam)})(${f(M.SS.L, 2)})}{${sciT(M.SS.a)}} \\ &= ${(M.SS_Y1 * 100).toFixed(2)}\ \text{cm}\end{aligned}`)}</div>
      <p>中央亮带从一个第一极小延伸到另一个,宽 ${(2 * M.SS_Y1 * 100).toFixed(2)} cm,是其他亮带的两倍宽。狭缝越窄,图样展得越宽。图样还取决于开口的形状:圆孔产生一个亮盘,周围有环。</p>`,
    cam: { target: [ST.slit + 2.2, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'slitScreen', look: {}, scene: 'slit',
    fig: "单缝及其条纹",
  },
  {
    kicker: '18.10', title: "双缝干涉与衍射光栅", sub: "d sin θ = mλ",
    body: `
      <p class="lede">光通过相距 <i>d</i> 的两条窄缝,从每条缝扩散出去并重叠。两条缝被同一列波照亮,所以它们像两个同步的波源,在屏上形成均匀分布的明暗<b>条纹</b>。</p>
      <p>要到达与轴成 θ 角的一点,来自一条缝的光比来自另一条缝的光多走 ${tex.inline(String.raw`\Delta D = d\sin\theta`)}。当它是波长的整数倍时,两列波同步到达,条纹是亮的:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}d\sin\theta = m\lambda \qquad d\frac{y_\text{max}}{L} \approx m\lambda \\ m = 0, 1, 2, \dots\end{gathered}`)}</div>
      <p>在它们中间,Δ<i>D</i> 是整数加半个波长的地方,它们抵消。亮纹均匀分布,Δ<i>y</i> = λ<i>L</i>/<i>d</i>,并且因为遵循每条缝的单缝图样而向两侧变暗。</p>
      <p><b>例题。</b>两缝相距 ${mm(M.DS.d, 3)} mm,光的波长 ${nm(M.DS.lam)} nm,屏在 ${f(M.DS.L, 2)} m 远:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta y &= \frac{(${sciT(M.DS.lam)})(${f(M.DS.L, 2)})}{${sciT(M.DS.d)}} \\ &= ${mm(M.DS_DY)}\ \text{mm}\end{aligned}`)}</div>
      <p>杨的双缝实验在 1801 年展示了这一点。粒子只会形成两条亮带;只有波才能相消而形成暗纹,所以这是光是波的证据。</p>
      <p><b>衍射光栅</b>有许多均匀分布的狭缝。它的亮极大出现在相同的角度,d sin θ = mλ,但更加尖锐、更亮。用白光时,中心(<i>m</i> = 0)仍是白色,每个更高的级次展开成光谱,紫光最靠近中心,红光离得最远。对于每毫米 ${M.GRATING.lines} 条刻线,一级红光(${nm(M.RED)} nm)在 ${f(M.gratingDeg(M.RED))}° 处,紫光(${nm(M.VIOLET)} nm)在 ${f(M.gratingDeg(M.VIOLET))}° 处。</p>`,
    cam: { target: [ST.dbl + 2.8, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'paths', look: {}, scene: 'dbl',
    fig: "双缝及其条纹",
  },
  {
    kicker: '18.11', title: "薄膜干涉", sub: "两次反射产生的颜色",
    body: `
      <p class="lede">肥皂泡或油膜的颜色,来自薄膜上表面反射的光与下表面反射的光发生干涉。</p>
      <p>从折射率<b>较高</b>的介质上反射,波会翻转:相位改变 180°,即半个周期。从折射率<b>较低</b>的介质上反射则不翻转,而光进入新的介质时从不翻转。</p>
      <p>在垂直入射时,第二次反射多走了穿过厚度为 <i>t</i> 的薄膜的 2<i>t</i> 的路程,薄膜中的波长是 λ/<i>n</i>。先数翻转的次数,再比较:如果恰好有一次反射翻转,当 2<i>t</i> 是 λ/<i>n</i> 的整数倍加半个时,两者同步到达;如果两次都翻转或都不翻转,则当 2<i>t</i> 是 λ/<i>n</i> 的整数倍时(Δ<i>D</i> = <i>m</i>λ)同步。</p>
      <p><b>例题。</b>一层肥皂膜(<i>n</i> = ${M.SOAP.n})两侧都是空气,所以只有上表面的反射翻转。能明亮反射 ${nm(M.SOAP.lam)} nm 光的最薄的膜,2<i>t</i> = ½(λ/<i>n</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{\lambda}{4n} = \frac{${nm(M.SOAP.lam)}\ \text{nm}}{4(${M.SOAP.n})} \\ &= ${(M.SOAP_T * 1e9).toFixed(1)}\ \text{nm}\end{aligned}`)}</div>
      <p>每种厚度加强一种不同的波长,所以厚度变化的薄膜呈现出彩色条带。比波长薄得多的膜几乎不反射:翻转的上表面反射与下表面反射抵消,肥皂泡在破裂前会变黑。</p>
      <p>透镜上的<b>增透膜</b>则相反。玻璃(<i>n</i> = ${M.AR.glass})上的氟化镁(<i>n</i> = ${M.AR.n}):两次反射都是从折射率较高的一侧反射,都翻转,当镀膜在膜中的厚度为四分之一波长时它们抵消,对 ${nm(M.AR.lam)} nm 的光,${tex.inline(String.raw`t = \lambda/4n`)} = ${(M.AR_T * 1e9).toFixed(1)} nm。</p>`,
    cam: { target: [ST.film - 0.3, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'sum', look: {}, scene: 'film',
    fig: "肥皂膜的两次反射",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
export const PLATES = {
  string: { text: "一根长弦,上面有一个脉冲在传播。脉冲经过时,弦的每一小段先上后下地移动;脉冲本身沿弦前进。", facts: s => [["脉冲位于", `${f(M.pulseX(s.c))}(作图单位)`], ["真实弦上的速度", `${f(M.V_STRING)} m/s`]] },
  bit: { text: "弦的一小段。脉冲经过时,它径直上升再下降,最后回到起点:波传递的是能量,而不是物质。", facts: s => [['height', `${f(M.pulseY(1.0, s.c), 2)}(作图单位)`]] },
  speed: { text: `波的速度。在弦上,它只取决于张力和单位长度的质量:${f(S.FT)} N 和 ${S.mu.toFixed(4)} kg/m 给出 ${f(M.V_STRING)} m/s。`, facts: () => [["v = √(F_T/(m/ℓ))", `${f(M.V_STRING)} m/s`]] },
  coils: { text: "一排线圈,像拉长的弹簧。每个线圈沿这一排来回运动;拥挤的地方(密部)和散开的地方(疏部)沿它传播。空气中的声音就是这种波。", facts: () => [['wavelength', "密部到密部"]] },
  coil: { text: "一个线圈。它在自己的位置附近振荡,从不随波前进。", facts: s => [['displacement', `${f(M.longXi(1.0, s.c), 2)}(作图单位)`]] },
  snapshot: { text: `某一时刻的整根弦:位移随位置的变化。波峰到波峰是一个波长,${M.PER_LAM.toFixed(2)} m。`, facts: () => [["λ = v/f", `${M.PER_LAM.toFixed(2)} m`], ['amplitude', cm(M.PER.A)]] },
  point: { text: `弦上的一个点,沿弦 ${M.PER_X0} m 处。它上下运动;不沿弦移动。`, facts: s => [['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  lambda: { text: "波长:波一次完整循环的长度,这里是从一个波峰到下一个波峰。", facts: () => [['λ', `${M.PER_LAM.toFixed(2)} m`]] },
  perV: { text: "波在每个周期前进一个波长,所以 v = λ/T = λf。", facts: () => [['v', `${f(M.V_STRING)} m/s`]] },
  history: { text: "标记点的位移随时间的变化。一次循环用一个周期。", facts: s => [['t', `${(M.perTime(s.c) * 1000).toFixed(1)} ms`], ['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  period: { text: "周期:一次循环的时间,T = 1/f。", facts: () => [['T', `${(M.PER_T * 1000).toFixed(1)} ms`], ['f', `${f(M.PER.f)} Hz`]] },
  amp: { text: "振幅:偏离静止位置的最大位移。它由弦被摇得多用力决定,而不是由频率决定。", facts: () => [['A', cm(M.PER.A)]] },
  lightHeavy: { text: "一根轻弦系在一根重弦上。脉冲在重弦上变慢,反射脉冲倒转着返回。", facts: () => [['reflected', `高度的 ${f(M.reflF(2, 1), 2)}(倒转)`], ['transmitted', `高度的 ${f(M.transF(2, 1), 2)}`]] },
  heavyLight: { text: "一根重弦系在一根轻弦上。脉冲在轻弦上变快,反射脉冲正立着返回。", facts: () => [['reflected', `高度的 ${f(M.reflF(1, 2), 2)}(正立)`], ['transmitted', `高度的 ${f(M.transF(1, 2), 2)}`]] },
  polarizer: { text: "一个透振方向竖直的偏振片。它让沿透振方向的那部分电场通过,吸收其余部分,所以射出的光是竖直偏振的,强度也较低。", facts: () => [['axis', 'vertical']] },
  analyzer: { text: "第二个偏振片,相对第一个转过 θ 角。转得越多,通过的光越少;转到 90° 时一点也没有。", facts: s => [['θ', `${f(M.polAngle(s.c), 0)}°`], ["通过的电场", `${(100 * M.polPass(s.c)).toFixed(0)}%`]] },
  field: { text: "光的电场,画成沿光束的箭头。在偏振片之前,它在光束的横截面上朝各个方向;之后,只沿透振方向。", facts: () => [['direction', "始终垂直于光束"]] },
  efield: { text: "电场:上下方向,垂直于传播方向。", facts: () => [["同步于", "磁场"]] },
  bfield: { text: "磁场:垂直于电场,也垂直于传播方向,并与电场同步地增强和减弱。", facts: () => [] },
  cdir: { text: "所有电磁波在真空中的速度都相同。", facts: () => [['c', `${sci(M.C_LIGHT)} m/s`]] },
  spectrum: { text: "电磁波谱,从最长的波长到最短的波长。可见光是从红到紫的那条窄带。", facts: () => [['order', M.SPECTRUM.join(', ')]] },
  source: { text: "一个来回摆动的声源。它自己的频率从不改变。", facts: s => [['velocity', `波速的 ${f(M.dopV(s.c) / M.DOP.v, 2)}`]] },
  crests: { text: "每个波峰从发出时波源所在的位置起,以圆的形式向外扩散。在运动的波源前方它们挤在一起;在后方它们散开。", facts: () => [["波峰间隔", `${M.DOP.Te} s(作图)`]] },
  earR: { text: "右边的一位听者。波源朝它运动时,波峰到达得更密:音调更高。", facts: s => [['hears', M.dopV(s.c) > 0.15 ? "比波源的音调高" : M.dopV(s.c) < -0.15 ? "比波源的音调低" : "波源自己的音调"]] },
  earL: { text: "左边的一位听者。波源远离它时,波峰到达得更稀疏:音调更低。", facts: s => [['hears', M.dopV(s.c) < -0.15 ? "比波源的音调高" : M.dopV(s.c) > 0.15 ? "比波源的音调低" : "波源自己的音调"]] },
  constructive: { text: "两个正立的脉冲相遇。重叠时弦的位移是它们的和,高度加倍;然后各自不变地继续前进。", facts: () => [["完全重叠时", "2 × 高度"]] },
  destructive: { text: "一个正立的脉冲和一个倒转的脉冲。完全重叠时它们抵消,弦瞬间变平;然后各自不变地继续前进。", facts: () => [["完全重叠时", '0']] },
  twoWaves: { text: `一秒内频率为 ${M.BEAT.f1} Hz 和 ${M.BEAT.f2} Hz 的两列波。它们起初同步,渐渐错开,又回到同步。`, facts: () => [['f₁', `${M.BEAT.f1} Hz`], ['f₂', `${M.BEAT.f2} Hz`]] },
  beats: { text: "它们的和。两列波同步的地方响,抵消的地方静:这就是拍。", facts: s => [["f_beat = |f₁ − f₂|", `${M.BEAT_F} Hz`], ['t', `${M.beatT(s.c).toFixed(2)} s`]] },
  standing: { text: `一根长 ${M.STAND.L.toFixed(2)} m、两端固定的弦,处于三次谐波:容纳三个半波长。`, facts: () => [['f₃', `${f(M.standF(3), 0)} Hz`], ["λ₃ = 2L/3", `${M.STAND_LAM.toFixed(3)} m`]] },
  nodes: { text: "波节,从不运动,相距半个波长。它们中间的波腹摆动得最大。", facts: () => [['nodes', `${M.STAND.n + 1}`], ['antinodes', `${M.STAND.n}`]] },
  openPipe: { text: "一根两端开口的管,处于基频。空气在开口端运动得最大(波腹),在中间根本不动(波节):容纳半个波长。", facts: () => [["f₁ = v/2L", `${f(M.OPEN_F(1), 0)} Hz`]] },
  closedPipe: { text: "一根一端闭口的管,处于基频。空气在闭口端不能运动(波节),在开口端运动得最大:容纳四分之一个波长。", facts: () => [["f₁ = v/4L", `${f(M.CLOSED_F(1))} Hz`], ["下一个谐波", `${f(M.CLOSED_F(3))} Hz (n = 3)`]] },
  slit: { text: "狭缝。图中它的宽度在变化:与波长相比越窄,波扩散得越宽。", facts: s => [['a', `${(M.slitA(s.c) / M.SLIT.lamD).toFixed(1)} λ`]] },
  slitWaves: { text: "笔直的波峰到达狭缝;过了狭缝后扩散成曲线,大部分在中央亮带之内。", facts: () => [] },
  slitScreen: { text: "屏和屏上的光强:宽阔的亮中心,以及 a sin θ = mλ 处的暗纹。", facts: s => [["第一暗纹", `θ = ${f(Math.asin(M.SLIT.lamD / M.slitA(s.c)) * 180 / Math.PI)}°`]] },
  slits: { text: "两条窄缝被同一列波照亮,所以它们发出同步的波。", facts: () => [['d', `${(M.DBL.d / M.DBL.lamD).toFixed(0)} λ(作图)`]] },
  dblWaves: { text: "两条缝发出的波峰。红色和蓝色波峰相交的地方,波相加;在它们之间,波峰遇到波谷而抵消。", facts: () => [] },
  dblScreen: { text: "均匀分布的亮纹,向边缘变暗,因为它们遵循每条缝自己的单缝图样。", facts: () => [] },
  paths: { text: "从每条缝到屏上一点的路径。路程差为波长整数倍的地方是亮的,多出半个波长的地方是暗的。", facts: s => { const d = M.dblPath(M.dblProbe(s.c)) / M.DBL.lamD; return [['ΔD', `${d.toFixed(2)} λ`], ['here', Math.abs(d - Math.round(d)) < 0.12 ? 'bright' : Math.abs(d - Math.round(d)) > 0.38 ? 'dark' : 'between']]; } },
  film: { text: `一层肥皂膜,n = ${M.SOAP.n},两侧都是空气。图中它的厚度在变化。`, facts: s => [['t', `${f(M.filmT(s.c), 0)} nm`], ['2nt', `${f(2 * M.FILM.n * M.filmT(s.c), 0)} nm`]] },
  rays: { text: "上表面反射的光(红色)翻转了:它是在折射率较高的一侧反射的。下表面反射的光(蓝色)没有翻转,但在膜中多走了 2t。", facts: () => [['flips', "1(仅上表面)"]] },
  sum: { text: `${M.FILM.lam} nm 的光的两次反射及其和。同步时,膜看起来是亮的;相差半个周期时,是暗的。`, facts: s => { const t = M.filmT(s.c); return [['lag', `${(M.filmLag(t) % 1).toFixed(2)} cycle`], ["反射的场", `最大值的 ${(100 * M.filmAmp(t)).toFixed(0)}%`]]; } },
};
