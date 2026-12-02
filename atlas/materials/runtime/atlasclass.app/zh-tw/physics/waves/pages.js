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
    kicker: "第 18 章", title: "波、聲與物理光學", sub: "波、干涉與光",
    body: `
      <p class="lede">波把能量從一個地方帶到另一個地方,而它所經過的物質仍留在原處。被撥動的弦、管中的空氣,以及光本身,都是如此。</p>
      <p>圖中,兩端固定的弦振動成三個環。兩個波沿著它朝相反方向前進並疊加,使得有些點完全不動。在它下方,開管與閉管中的空氣沿著管子做同樣的事。</p>
      <p>本章從波是什麼以及它有多快開始,接著追蹤波到界面、穿過偏振片,以及經過移動的波源。然後把波加在一起:拍、駐波,以及光通過狹縫與薄膜時形成的明暗條紋,這證明了光是波。</p>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 34 }, lit: 'standing', look: {}, scene: 'stand',
    fig: "一條弦與兩根管中的駐波",
  },
  {
    kicker: '18.1', title: "波脈衝與波的性質", sub: "能量移動,介質留在原處",
    body: `
      <p class="lede"><b>波</b>把能量和動量從一個地方帶到另一個地方,而不會帶著物質一起走。介質的每一小部分只移動一點點就回來;傳播的是擾動。</p>
      <p><b>力學波</b>,例如弦上的波或聲音,需要介質才能傳播。<b>電磁波</b>則不需要:光以 <i>c</i> = ${sci(M.C_LIGHT)} m/s 穿過真空。</p>
      <p>在<b>橫波</b>中,介質垂直於波的傳播方向運動,就像圖中的弦。在<b>縱波</b>中,介質沿著那個方向來回運動,形成<b>密部</b>(介質擠在一起的地方)與<b>疏部</b>(介質散開的地方)。空氣中的聲音是縱波。</p>
      <p>波的速率由介質決定,而不是由搖動得多用力或多頻繁決定。在張力為 <i>F</i><sub>T</sub>、每單位長度質量為 <i>m</i>/ℓ 的弦上:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{F_T}{m/\ell}}`)}</div>
      <p><b>例題。</b>一條 <i>m</i>/ℓ = ${S.mu.toFixed(4)} kg/m 的弦,張力為 ${f(S.FT)} N:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{${f(S.FT)}\ \text{N}}{${S.mu.toFixed(4)}\ \text{kg/m}}} = ${f(M.V_STRING)}\ \text{m/s}`)}</div>
      <p>張力變為四倍,速率加倍,成為 ${f(M.V_STRING4, 0)} m/s。聲音在 20 °C 的空氣中約以 ${M.V_SOUND} m/s 傳播,在較暖的空氣中更快。</p>
      <p><b>振幅</b>是離開靜止位置的最大位移。振幅愈大,攜帶的能量愈多。對聲音而言,振幅是壓力在正常值上下擺動的幅度,它決定響度。</p>`,
    cam: { target: [ST.pulse, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'bit', look: {}, scene: 'pulse',
    fig: "橫向脈衝與縱波",
  },
  {
    kicker: '18.2', title: "週期波", sub: "λ = v/f",
    body: `
      <p class="lede">重複自己運動的波源會發出<b>週期波</b>。介質的每一點都一遍又一遍地經歷同一個循環。</p>
      <p><b>週期</b> <i>T</i> 是一個循環的時間,<b>頻率</b> <i>f</i> 是每秒的循環數:</p>
      <div class="eq">${tex(String.raw`T = \frac{1}{f}`)}</div>
      <p><b>波長</b> λ 是沿著波一個循環的長度,從波峰到波峰。在一個週期內,波前進一個波長,所以</p>
      <div class="eq">${tex(String.raw`v = \frac{\lambda}{T} = \lambda f \qquad \lambda = \frac{v}{f}`)}</div>
      <p><b>例題。</b>14.1 的弦(<i>v</i> = ${f(M.V_STRING)} m/s)以 ${f(M.PER.f)} Hz 搖動:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${f(M.V_STRING)}}{${f(M.PER.f)}} = ${M.PER_LAM.toFixed(2)}\ \text{m} \\ T &= \frac{1}{${f(M.PER.f)}} = ${M.PER_T.toFixed(4)}\ \text{s}\end{aligned}`)}</div>
      <p>兩張圖看起來很像,說的卻是不同的事。位移對位置,是整條弦的快照,顯示 λ:${tex.inline(String.raw`y(x) = A\cos(2\pi x/\lambda)`)}。位移對時間,針對一個點,顯示 <i>T</i>:${tex.inline(String.raw`y(t) = A\cos(2\pi f t)`)}。</p>
      <p>波源決定頻率;介質決定速率。所以對聲音而言,較高的<b>音調</b>就是較高的頻率與較短的波長:${M.SOUND.f} Hz 的音叉在空氣中產生長 ${M.SOUND_LAM.toFixed(3)} m 的波。振幅不取決於頻率,但在相同的振幅下,頻率較高的波攜帶較多能量。</p>`,
    cam: { target: [ST.per, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'point', look: {}, scene: 'per',
    fig: "40.0 Hz 的波的快照與歷程",
  },
  {
    kicker: '18.3', title: "波在界面的行為", sub: "反射、透射,有時倒轉",
    body: `
      <p class="lede">波到達兩種介質的界面時,一部分被<b>反射</b>回來,一部分<b>透射</b>進入新的介質。</p>
      <p>進入波傳播得<b>較慢</b>的介質(例如較重的弦)時,反射的脈衝會<b>倒轉</b>回來。進入傳播得<b>較快</b>的介質時,則以正立回來。透射的脈衝永遠是正立的。</p>
      <p>綁在牆上的弦是慢介質的極端情況:端點無法移動,整個脈衝都倒轉反射。端點可以自由滑動的弦,則以正立反射。</p>
      <p><b>頻率</b>在界面上不會改變:新的介質被舊的介質一個循環接一個循環地搖動。速率改變了,所以波長也隨之改變。</p>
      <p><b>例題。</b>14.2 的 ${f(M.PER.f)} Hz 的波,進入每公尺重 ${M.BND_MU} 倍、張力相同的弦:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v_2 &= \sqrt{\frac{${f(S.FT)}}{${M.BND_MU}(${S.mu.toFixed(4)})}} = ${f(M.V_HEAVY)}\ \text{m/s} \\ \lambda_2 &= \frac{${f(M.V_HEAVY)}}{${f(M.PER.f)}} = ${(M.V_HEAVY / M.PER.f).toFixed(2)}\ \text{m}\end{aligned}`)}</div>
      <p>速率減半,波長減半,頻率仍是 ${f(M.PER.f)} Hz。圖中,透射的脈衝在慢弦上較窄,在快弦上較寬,原因相同。</p>`,
    cam: { target: [ST.bnd, 0, 0], az: 0, el: 5, dist: 28 }, lit: 'lightHeavy', look: {}, scene: 'bnd',
    fig: "脈衝遇到較重的弦,與較輕的弦",
  },
  {
    kicker: '18.4', title: "偏振", sub: "只有橫波能被偏振",
    body: `
      <p class="lede">在橫波中,介質或場是垂直於傳播方向運動的,而垂直可以指上下、左右,或兩者之間的任何方向。只朝一個方向運動的波稱為<b>偏振</b>波。</p>
      <p>來自太陽或燈泡的光是<b>非偏振</b>的:它的電場在光束中朝各個方向指,而且一直在變。<b>偏振片</b>只讓沿著它的軸的那部分電場通過,所以出來的光沿著那個軸偏振,強度(單位面積的功率)較低。</p>
      <p>第二片偏振片,也就是<b>檢偏器</b>,轉到相同的軸時,會讓那束光通過。轉開時,通過的較少,在 90° 交叉時則完全不通過。</p>
      <p>只有橫波能被偏振。光可以,這證明光是橫波。聲音不行:它的空氣只沿著傳播方向運動,所以沒有橫向可以選擇。</p>
      <p>從水面或馬路反射的光是部分偏振的,主要是左右方向。偏光太陽眼鏡的軸是垂直的,所以能擋掉大部分這種眩光,同時讓其餘的景象通過。</p>`,
    cam: { target: [ST.pol + 0.4, 0, 0], az: 30, el: 18, dist: 30 }, lit: 'analyzer', look: {}, scene: 'pol',
    fig: "一片偏振片與旋轉的檢偏器",
  },
  {
    kicker: '18.5', title: "電磁波", sub: "自己攜帶自己的場",
    body: `
      <p class="lede"><b>電磁波</b>是電場與磁場一起振盪。每個變化的場產生另一個場,所以這種波不需要介質。</p>
      <p>兩個場彼此垂直,也都垂直於傳播方向:電磁波是橫波。它們同步升降。在真空中,所有電磁波都以 <i>c</i> = ${sci(M.C_LIGHT)} m/s 傳播,所以 λ = <i>c</i>/<i>f</i>。</p>
      <p><b>例題。</b>一個以 ${f(M.FM.f / 1e6, 0)} MHz 廣播的 FM 電台,以及波長 ${nm(M.GREEN.lam)} nm 的綠光:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.FM.f)}} = ${M.FM_LAM.toFixed(2)}\ \text{m} \\ f &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.GREEN.lam)}} = ${sciT(M.GREEN_F)}\ \text{Hz}\end{aligned}`)}</div>
      <p><b>電磁波譜</b>是完整的範圍,依波長遞減(頻率遞增)的順序排列:</p>
      <p class="eq">${M.SPECTRUM.join(' → ')}</p>
      <p>可見光是中間的一條窄帶,從紅光(波長最長)經過橙、黃、綠、藍到紫光(波長最短)。重要的是順序,而不是各個波段確切的邊界。</p>`,
    cam: { target: [ST.em, -0.5, 0], az: 16, el: 12, dist: 30 }, lit: 'efield', look: {}, scene: 'em',
    fig: "電磁波與電磁波譜",
  },
  {
    kicker: '18.6', title: "都卜勒效應", sub: "前方較高,後方較低",
    body: `
      <p class="lede">救護車的警笛在朝你駛來時聽起來較高,經過並遠離時音調下降。這個變化就是<b>都卜勒效應</b>。</p>
      <p>波源每個週期發出一個波峰,每個波峰都從它發出時波源所在的位置,以波速向外擴散。朝向聽者移動的波源,使每個新波峰緊跟在上一個之後,所以波峰擠在一起到達:波長較短,觀察到的頻率<b>較高</b>。在波源後方,它們散開:波長較長,頻率<b>較低</b>。</p>
      <p>如果移動的是聽者,也會發生同樣的事:朝向波源移動時,每秒有更多波峰到達聽者。重要的是相對運動。接近:較高;遠離:較低。相對速率愈大,頻移愈大。</p>
      <p>波源本身的頻率並沒有改變。與它一起移動的聽者聽到的是真正的音調。</p>
      <p>光也有這種效應。遠離我們的恆星或星系,它的光移向較長的波長(紅移);接近的則移向較短的波長。</p>
      <p>圖中,波源以最高達波速 ${f(M.DOP_RATIO, 2)} 倍的速率來回擺動。</p>`,
    cam: { target: [ST.dop, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'crests', look: {}, scene: 'dop',
    fig: "移動的波源發出的波峰",
  },
  {
    kicker: '18.7', title: "波的干涉與拍", sub: "波在相遇處相加",
    body: `
      <p class="lede">兩個波在同一介質中相遇時,每一點的位移是每個波單獨造成的位移之和。這就是<b>疊加原理</b>。</p>
      <p>兩個脈衝互相碰上,重疊時相加,然後不變地繼續前進,彷彿另一個從沒有出現過。兩個波峰或兩個波谷相遇的地方,位移相加:<b>建設性干涉</b>。波峰遇到波谷的地方,它們相互抵消:<b>破壞性干涉</b>。</p>
      <p>頻率略有不同的兩個聲音,會時而同步、時而不同步。同步時它們相加,聲音很大;不同步時它們抵消,聲音很小。響度以<b>拍頻</b>起伏:</p>
      <div class="eq">${tex(String.raw`|f_\text{beat}| = |f_1 - f_2|`)}</div>
      <p><b>例題。</b>${M.FORKS.f1} Hz 與 ${M.FORKS.f2} Hz 的音叉一起發聲,每秒拍 ${M.FORKS_BEAT} 次。圖中,${M.BEAT.f1} Hz 與 ${M.BEAT.f2} Hz 在所示的一秒內拍 ${M.BEAT_F} 次。</p>
      <p>音樂家這樣調音:把音與參考音一起發出,並調整到拍變慢然後停止。拍告訴你兩個頻率之差,而不是哪一個較高;要知道哪個較高,把其中一個稍微改變,看拍變快還是變慢。</p>`,
    cam: { target: [ST.sup, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'beats', look: {}, scene: 'sup',
    fig: "互相穿過的脈衝,以及拍",
  },
  {
    kicker: '18.8', title: "駐波", sub: "節點、腹點與諧波",
    body: `
      <p class="lede">兩個沿相反方向行進的相同的波,例如弦上的一個波與它從端點的反射,相加成<b>駐波</b>:一個在原地振盪而不前進的圖樣。</p>
      <p>在<b>節點</b>,兩個波永遠相互抵消,介質從不移動。在兩節點正中間的<b>腹點</b>,介質移動得最多。相鄰的節點相距半個波長。</p>
      <p>只有某些波長能放得下。兩端固定的弦兩端各有一個節點,所以它容納整數個半波長,它的<b>諧波</b>是</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\lambda_n = \frac{2L}{n} \qquad f_n = \frac{nv}{2L} \\ n = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p><b>例題。</b>波速 ${f(M.V_STRING)} m/s 的弦長 ${M.STAND.L.toFixed(2)} m。它的基頻是 ${f(M.STAND_F1)} Hz,圖中的第三諧波是 ${f(M.standF(3), 0)} Hz,λ = ${M.STAND_LAM.toFixed(3)} m。</p>
      <p>在管中,空氣沿著管子來回運動。<b>開</b>口端是位移的腹點;<b>閉</b>口端是節點。兩端都開的管子與弦的行為相同(也和兩端都自由的弦相同):所有的諧波都有,${tex.inline(String.raw`f_n = nv/2L`)}。一端閉的管子,一端是節點、另一端是腹點,所以它容納奇數個四分之一波長:${tex.inline(String.raw`f_n = nv/4L`)},其中 <i>n</i> 只能是奇數。一端固定、另一端自由的弦也是如此。</p>
      <table class="data">
        <tr><th>管長 ${M.PIPE.L.toFixed(3)} m,<i>v</i> = ${M.V_SOUND} m/s</th><td><i>n</i> = 1</td><td>2</td><td>3</td></tr>
        <tr><th>兩端皆開 (Hz)</th><td>${f(M.OPEN_F(1), 0)}</td><td>${f(M.OPEN_F(2), 0)}</td><td>${f(M.OPEN_F(3), 0)}</td></tr>
        <tr><th>一端閉 (Hz)</th><td>${f(M.CLOSED_F(1))}</td><td>無</td><td>${f(M.CLOSED_F(3))}</td></tr>
      </table>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 32 }, lit: 'nodes', look: {}, scene: 'stand',
    fig: "弦上與管中的駐波",
  },
  {
    kicker: '18.9', title: "繞射", sub: "波穿過縫隙並繞過邊緣而散開",
    body: `
      <p class="lede">波穿過開口或經過邊緣時,會散開到它後方的區域。這就是<b>繞射</b>。當開口的大小與波長相近時,繞射最強。</p>
      <p>聲音的波長約一公尺,會繞過門口,所以你能聽到轉角後的聲音。光的波長接近 ${nm(M.SS.lam)} nm,需要窄得多的狹縫,才容易看到散開的現象。</p>
      <p>光通過寬度為 <i>a</i> 的單狹縫時,形成寬闊的亮中央帶,兩旁是較暗的帶。狹縫兩半部分的光,在通過狹縫的光程差 ${tex.inline(String.raw`\Delta D = a\sin\theta`)} 為波長的整數倍的角度處相互抵消:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}a\sin\theta = m\lambda \qquad a\frac{y_\text{min}}{L} \approx m\lambda \\ m = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p>第二種形式對距離為 <i>L</i> 的屏幕使用小角度近似。</p>
      <p><b>例題。</b>波長 ${nm(M.SS.lam)} nm 的光通過寬 ${mm(M.SS.a, 4)} mm 的狹縫,照到 ${f(M.SS.L, 2)} m 外的屏幕上。第一暗紋位於</p>
      <div class="eq">${tex(String.raw`\begin{aligned}y_1 &= \frac{\lambda L}{a} = \frac{(${sciT(M.SS.lam)})(${f(M.SS.L, 2)})}{${sciT(M.SS.a)}} \\ &= ${(M.SS_Y1 * 100).toFixed(2)}\ \text{cm}\end{aligned}`)}</div>
      <p>中央亮帶從一個第一極小值延伸到另一個,寬 ${(2 * M.SS_Y1 * 100).toFixed(2)} cm,是其他亮帶的兩倍寬。狹縫愈窄,圖樣散得愈寬。圖樣也取決於開口的形狀:圓孔形成一個亮盤,周圍環繞著環。</p>`,
    cam: { target: [ST.slit + 2.2, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'slitScreen', look: {}, scene: 'slit',
    fig: "單狹縫與它的條紋",
  },
  {
    kicker: '18.10', title: "雙狹縫干涉與繞射光柵", sub: "d sin θ = mλ",
    body: `
      <p class="lede">光通過相距 <i>d</i> 的兩條窄狹縫,各自擴散並重疊。兩條狹縫被同一個波照亮,所以它們像是兩個同步的波源,在屏幕上形成等間隔的明暗<b>條紋</b>。</p>
      <p>為了到達角度 θ 的一點,從一條狹縫來的光比從另一條來的光多走 ${tex.inline(String.raw`\Delta D = d\sin\theta`)}。當這是波長的整數倍時,波同步到達,條紋是亮的:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}d\sin\theta = m\lambda \qquad d\frac{y_\text{max}}{L} \approx m\lambda \\ m = 0, 1, 2, \dots\end{gathered}`)}</div>
      <p>在正中間,Δ<i>D</i> 為整數加上半個波長處,它們相互抵消。亮紋是等間隔的,Δ<i>y</i> = λ<i>L</i>/<i>d</i>,並且因為遵循每條狹縫的單狹縫圖樣,往兩側逐漸變暗。</p>
      <p><b>例題。</b>兩條狹縫相距 ${mm(M.DS.d, 3)} mm,${nm(M.DS.lam)} nm 的光,屏幕在 ${f(M.DS.L, 2)} m 外:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta y &= \frac{(${sciT(M.DS.lam)})(${f(M.DS.L, 2)})}{${sciT(M.DS.d)}} \\ &= ${mm(M.DS_DY)}\ \text{mm}\end{aligned}`)}</div>
      <p>楊格的雙狹縫實驗在 1801 年顯示了這一點。粒子只會形成兩條亮帶;只有波才能相互抵消而形成暗紋,所以這是光是波的證據。</p>
      <p><b>繞射光柵</b>有許多等間隔的狹縫。它的亮極大值位在相同的角度,d sin θ = mλ,但是更銳利、更亮。用白光時,中央(<i>m</i> = 0)仍是白色,每個較高的級數展開成一條光譜,紫光最靠近中央,紅光離得最遠。對於每 mm ${M.GRATING.lines} 條線,一級紅光(${nm(M.RED)} nm)在 ${f(M.gratingDeg(M.RED))}°,紫光(${nm(M.VIOLET)} nm)在 ${f(M.gratingDeg(M.VIOLET))}°。</p>`,
    cam: { target: [ST.dbl + 2.8, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'paths', look: {}, scene: 'dbl',
    fig: "兩條狹縫與它們的條紋",
  },
  {
    kicker: '18.11', title: "薄膜干涉", sub: "兩次反射產生的顏色",
    body: `
      <p class="lede">肥皂泡或浮油的顏色,來自薄膜上表面反射的光與下表面反射的光互相干涉。</p>
      <p>從折射率<b>較高</b>的介質反射時,波會翻轉:180° 的相位改變,即半個循環。從折射率<b>較低</b>的介質反射則不翻轉,而光進入新的介質時,永遠不會翻轉。</p>
      <p>在垂直入射時,第二次反射在厚度為 <i>t</i> 的薄膜中多走了 2<i>t</i>,那裡的波長是 λ/<i>n</i>。先數翻轉的次數,再比較:如果恰有一次反射翻轉,當 2<i>t</i> 是 λ/<i>n</i> 的整數倍加半個時,兩者同步到達;如果兩次都翻轉或都不翻轉,當 2<i>t</i> 是 λ/<i>n</i> 的整數倍時同步(Δ<i>D</i> = <i>m</i>λ)。</p>
      <p><b>例題。</b>肥皂膜(<i>n</i> = ${M.SOAP.n})兩側都是空氣,所以只有上表面的反射翻轉。能明亮地反射 ${nm(M.SOAP.lam)} nm 光的最薄的膜,2<i>t</i> = ½(λ/<i>n</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{\lambda}{4n} = \frac{${nm(M.SOAP.lam)}\ \text{nm}}{4(${M.SOAP.n})} \\ &= ${(M.SOAP_T * 1e9).toFixed(1)}\ \text{nm}\end{aligned}`)}</div>
      <p>每個厚度加強不同的波長,所以厚度變化的膜會呈現彩色的帶。比波長薄得多的膜幾乎不反射:翻轉的上表面反射抵消了下表面的反射,所以泡泡在破掉之前會變暗。</p>
      <p>透鏡上的<b>抗反射鍍膜</b>則剛好相反。氟化鎂(<i>n</i> = ${M.AR.n})鍍在玻璃(<i>n</i> = ${M.AR.glass})上:兩次反射都發生在折射率較高的介質上,兩次都翻轉,當鍍膜在鍍膜內的厚度為四分之一波長時它們就相互抵消,對 ${nm(M.AR.lam)} nm 的光是 ${tex.inline(String.raw`t = \lambda/4n`)} = ${(M.AR_T * 1e9).toFixed(1)} nm。</p>`,
    cam: { target: [ST.film - 0.3, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'sum', look: {}, scene: 'film',
    fig: "肥皂膜的兩次反射",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
export const PLATES = {
  string: { text: "一條長弦,上面有一個脈衝在前進。脈衝經過時,弦的每一小段先向上再向下運動;脈衝本身則沿著弦前進。", facts: s => [["脈衝位於", `${f(M.pulseX(s.c))}(畫面單位)`], ["真實弦上的速率", `${f(M.V_STRING)} m/s`]] },
  bit: { text: "弦的一小段。脈衝經過時,它直上直下,最後回到原來的位置:波攜帶的是能量,而不是物質。", facts: s => [['height', `${f(M.pulseY(1.0, s.c), 2)}(畫面單位)`]] },
  speed: { text: `波的速度。在弦上,它只取決於張力與每單位長度的質量:${f(S.FT)} N 與 ${S.mu.toFixed(4)} kg/m 得到 ${f(M.V_STRING)} m/s。`, facts: () => [["v = √(F_T/(m/ℓ))", `${f(M.V_STRING)} m/s`]] },
  coils: { text: "一排線圈,像一條拉長的彈簧。每一個沿著這排來回運動;擠在一起的地方(密部)與散開的地方(疏部)沿著它前進。空氣中的聲音就是這種波。", facts: () => [['wavelength', "密部到密部"]] },
  coil: { text: "一個線圈。它在自己的位置附近振盪,永遠不會隨著波前進。", facts: s => [['displacement', `${f(M.longXi(1.0, s.c), 2)}(畫面單位)`]] },
  snapshot: { text: `整條弦在某一瞬間:位移對位置。波峰到波峰是一個波長,${M.PER_LAM.toFixed(2)} m。`, facts: () => [["λ = v/f", `${M.PER_LAM.toFixed(2)} m`], ['amplitude', cm(M.PER.A)]] },
  point: { text: `弦上的一點,位在 ${M.PER_X0} m 處。它上下運動;不沿著弦運動。`, facts: s => [['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  lambda: { text: "波長:波的一個完整循環的長度,這裡是從一個波峰到下一個波峰。", facts: () => [['λ', `${M.PER_LAM.toFixed(2)} m`]] },
  perV: { text: "波在每個週期內前進一個波長,所以 v = λ/T = λf。", facts: () => [['v', `${f(M.V_STRING)} m/s`]] },
  history: { text: "標記點的位移對時間。一個循環需要一個週期。", facts: s => [['t', `${(M.perTime(s.c) * 1000).toFixed(1)} ms`], ['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  period: { text: "週期:一個循環的時間,T = 1/f。", facts: () => [['T', `${(M.PER_T * 1000).toFixed(1)} ms`], ['f', `${f(M.PER.f)} Hz`]] },
  amp: { text: "振幅:離開靜止位置的最大位移。它由弦被搖動得多用力決定,而不是由頻率決定。", facts: () => [['A', cm(M.PER.A)]] },
  lightHeavy: { text: "輕弦綁在重弦上。脈衝在重弦上變慢,反射回來時是倒轉的。", facts: () => [['reflected', `${f(M.reflF(2, 1), 2)} 的高度(倒轉)`], ['transmitted', `${f(M.transF(2, 1), 2)} 的高度`]] },
  heavyLight: { text: "重弦綁在輕弦上。脈衝在輕弦上變快,反射回來時是正立的。", facts: () => [['reflected', `${f(M.reflF(1, 2), 2)} 的高度(正立)`], ['transmitted', `${f(M.transF(1, 2), 2)} 的高度`]] },
  polarizer: { text: "一片軸為垂直方向的偏振片。它讓沿著軸的那部分電場通過,吸收其餘的,所以離開它的光是垂直偏振的,而且強度較低。", facts: () => [['axis', 'vertical']] },
  analyzer: { text: "第二片偏振片,從第一片轉過 θ。轉得愈多,通過的光愈少;在 90° 時完全沒有光通過。", facts: s => [['θ', `${f(M.polAngle(s.c), 0)}°`], ["通過的電場", `${(100 * M.polPass(s.c)).toFixed(0)}%`]] },
  field: { text: "光的電場,畫成沿著光束的箭頭。在偏振片之前,它在光束中朝各個方向指;之後,只沿著軸。", facts: () => [['direction', "永遠垂直於光束"]] },
  efield: { text: "電場:上下方向,垂直於傳播方向。", facts: () => [["同步於", "磁場"]] },
  bfield: { text: "磁場:垂直於電場,也垂直於傳播方向,隨電場一起升降。", facts: () => [] },
  cdir: { text: "每個電磁波在真空中都以相同的速率傳播。", facts: () => [['c', `${sci(M.C_LIGHT)} m/s`]] },
  spectrum: { text: "電磁波譜,從最長的波長到最短的波長。可見光是從紅到紫的那條窄帶。", facts: () => [['order', M.SPECTRUM.join(', ')]] },
  source: { text: "一個來回擺動的聲源。它自己的頻率永遠不變。", facts: s => [['velocity', `波速的 ${f(M.dopV(s.c) / M.DOP.v, 2)}`]] },
  crests: { text: "每個波峰從它發出時波源所在的位置,以圓形向外擴散。在移動的波源前方它們擠在一起;在後方它們散開。", facts: () => [["每個波峰相隔", `${M.DOP.Te} s(畫面)`]] },
  earR: { text: "右邊的聽者。波源朝它移動時,波峰到達得更緊密:音調較高。", facts: s => [['hears', M.dopV(s.c) > 0.15 ? "比波源高" : M.dopV(s.c) < -0.15 ? "比波源低" : "波源本身的音調"]] },
  earL: { text: "左邊的聽者。波源遠離它時,波峰到達得更分散:音調較低。", facts: s => [['hears', M.dopV(s.c) < -0.15 ? "比波源高" : M.dopV(s.c) > 0.15 ? "比波源低" : "波源本身的音調"]] },
  constructive: { text: "兩個正立的脈衝相遇。重疊時,弦的位移是兩者之和,高度為兩倍;之後各自不變地繼續前進。", facts: () => [["完全重疊時", "2 × 高度"]] },
  destructive: { text: "一個正立的脈衝與一個倒立的脈衝。完全重疊時它們相互抵消,弦暫時是平的;之後各自不變地繼續前進。", facts: () => [["完全重疊時", '0']] },
  twoWaves: { text: `${M.BEAT.f1} Hz 與 ${M.BEAT.f2} Hz 的兩個波,在一秒內。它們一開始同步,漸漸錯開,又回到同步。`, facts: () => [['f₁', `${M.BEAT.f1} Hz`], ['f₂', `${M.BEAT.f2} Hz`]] },
  beats: { text: "它們的和。兩者同步處很響,相互抵消處則靜默:拍。", facts: s => [["f_beat = |f₁ − f₂|", `${M.BEAT_F} Hz`], ['t', `${M.beatT(s.c).toFixed(2)} s`]] },
  standing: { text: `一條長 ${M.STAND.L.toFixed(2)} m、兩端固定的弦,處於第三諧波:放得下三個半波長。`, facts: () => [['f₃', `${f(M.standF(3), 0)} Hz`], ["λ₃ = 2L/3", `${M.STAND_LAM.toFixed(3)} m`]] },
  nodes: { text: "節點,永遠不動,相距半個波長。腹點在它們正中間,擺動得最多。", facts: () => [['nodes', `${M.STAND.n + 1}`], ['antinodes', `${M.STAND.n}`]] },
  openPipe: { text: "一根兩端都開的管子,處於基頻。空氣在開口端移動得最多(腹點),在中間完全不動(節點):放得下半個波長。", facts: () => [["f₁ = v/2L", `${f(M.OPEN_F(1), 0)} Hz`]] },
  closedPipe: { text: "一根一端閉的管子,處於基頻。空氣在閉口端無法移動(節點),在開口端移動得最多:放得下四分之一個波長。", facts: () => [["f₁ = v/4L", `${f(M.CLOSED_F(1))} Hz`], ["下一個諧波", `${f(M.CLOSED_F(3))} Hz (n = 3)`]] },
  slit: { text: "狹縫。圖中它的寬度會改變:與波長相比愈窄,波散得愈寬。", facts: s => [['a', `${(M.slitA(s.c) / M.SLIT.lamD).toFixed(1)} λ`]] },
  slitWaves: { text: "筆直的波峰到達狹縫;通過之後,它們散成弧形,大多落在中央亮帶內。", facts: () => [] },
  slitScreen: { text: "屏幕與其上的強度:寬闊的亮中央,以及 a sin θ = mλ 處的暗紋。", facts: s => [["第一暗紋", `θ = ${f(Math.asin(M.SLIT.lamD / M.slitA(s.c)) * 180 / Math.PI)}°`]] },
  slits: { text: "兩條窄狹縫被同一個波照亮,所以它們發出的波是同步的。", facts: () => [['d', `${(M.DBL.d / M.DBL.lamD).toFixed(0)} λ(畫面)`]] },
  dblWaves: { text: "來自兩條狹縫的波峰。紅色與藍色波峰交會之處,波相加;在它們之間,波峰遇到波谷而相互抵消。", facts: () => [] },
  dblScreen: { text: "等間隔的亮紋,往邊緣逐漸變暗,因為它們遵循每條狹縫自己的單狹縫圖樣。", facts: () => [] },
  paths: { text: "從每條狹縫到屏幕上一點的路徑。路徑相差波長的整數倍處是亮的,再多相差半個波長處是暗的。", facts: s => { const d = M.dblPath(M.dblProbe(s.c)) / M.DBL.lamD; return [['ΔD', `${d.toFixed(2)} λ`], ['here', Math.abs(d - Math.round(d)) < 0.12 ? 'bright' : Math.abs(d - Math.round(d)) > 0.38 ? 'dark' : 'between']]; } },
  film: { text: `一層肥皂膜,n = ${M.SOAP.n},兩側都是空氣。圖中它的厚度會改變。`, facts: s => [['t', `${f(M.filmT(s.c), 0)} nm`], ['2nt', `${f(2 * M.FILM.n * M.filmT(s.c), 0)} nm`]] },
  rays: { text: "在上表面反射的光(紅色)翻轉了:它從折射率較高的介質反射。在下表面反射的光(藍色)沒有翻轉,但在膜內多走了 2t。", facts: () => [['flips', "1(只有上表面)"]] },
  sum: { text: `${M.FILM.lam} nm 的光的兩次反射,以及它們的和。同步時,薄膜看起來是亮的;相差半個循環時,是暗的。`, facts: s => { const t = M.filmT(s.c); return [['lag', `${(M.filmLag(t) % 1).toFixed(2)} cycle`], ["反射的場", `最大值的 ${(100 * M.filmAmp(t)).toFixed(0)}%`]]; } },
};
