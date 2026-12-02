// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals, keys and rhythms come from model.js (and ../theory.js); every score is drawn by ../score.js
// and plays. Melodies are our own unless named.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const degs = ns => ns.map(deg).join(', ');
const q = (ns, d = 'q') => ns.map(n => n + d).join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const kn = k => T.keyName(k);
const ws = ns => M.steps(ns).map(x => x === 1 ? 'H' : x === 2 ? 'W' : 'W+H');
const nat = T.scale(M.MINOR_TONIC, 'natural'), harm = T.scale(M.MINOR_TONIC, 'harmonic'), mel = T.scale(M.MINOR_TONIC, 'melodic');
const dMaj = T.scale('D4', 'major');
const lowered = dMaj.map((n, i) => n !== nat[i] ? i + 1 : 0).filter(Boolean);       // 3, 6, 7
const IV = M.IVL_SHOW;
const ivRow = v => [`${sh(M.IVL_LOW)}–${sh(v.hi)}`, `<b>${v.iv}</b>`, M.longIv(v.iv), `${M.letters(M.IVL_LOW, v.hi)}`, `${M.halfSteps(M.IVL_LOW, v.hi)}`];
const cl = M.TRANSPOSERS[0];

export const PAGES = [
  {
    kicker: "第2章", title: "音樂基礎 II", sub: "小調、音程、旋律、音色、織體與節奏手法",
    body: `
      <p class="lede">第 1 章用全音與半音建立了大音階。本章加入小調式，精確量度任意兩個音高之間的距離，然後聆聽音樂是如何構成的：它的旋律、樂器、層次，以及與拍號相抗衡的節奏。</p>
      <p>圖中播放一段 D 小調的短旋律。從一個音移到下一個音，每一步都是一個<b>音程</b>，以它的大小與性質命名：${M.OPEN_IV.slice(0, 3).map(iv => `${iv} (${M.longIv(iv)})`).join(', ')}等等。</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, time: '4/4', notes: `${q(M.OPEN_MEL.slice(0, 4))} | ${q(M.OPEN_MEL.slice(4, 8))} | ${M.OPEN_MEL[8]}h ${M.OPEN_MEL[9]}h`, over: ['', ...M.OPEN_IV], play: true, bpm: 96, label: "一段 D 小調旋律，每一對音符之間的音程寫在上方" })}
      <p>本章涵蓋小音階與小調、各調之間的關係、其他音階、音程及其轉位、移調樂器、音色、旋律、織體，以及切分音與二對三節奏等節奏手法。考試要求你不只讀懂這些，還要聽得出來，所以每個範例都能播放。</p>`,
    cam: { target: [ST.open + 0.4, 2.2, 0], az: -6, el: 16, dist: 56 }, lit: 'omel', look: {}, scene: 'open',
    fig: "一段旋律，逐個音程來看",
  },
  {
    kicker: '2.1', title: "自然小音階", sub: "全 半 全 全 半 全 全；小調調號",
    body: `
      <p class="lede">小音階從主音到它的八度共有八個音，每個字母用一次，就像大音階一樣，但步進的模式不同。它的基本形式是<b>自然小</b>音階。</p>
      ${tex(ws(nat).join('\\;'))}
      <p>它的半音位於 ${deg(2)} 與 ${deg(3)} 之間，以及 ${deg(5)} 與 ${deg(6)} 之間。與同一主音的大音階相比，自然小調把 ${degs(lowered)} 降低半音：D 大調有 ${dMaj.map(sh).join(' ')}；D 小調有 ${nat.map(sh).join(' ')}。</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(nat), under: nat.map((_, i) => `${i % 7 + 1}`), play: true, bpm: 120, label: "D 自然小音階，調號中有一個降記號" })}
      <p>音階級數保持原來的名稱（主音、上主音、中音……），只有一處改變：在自然小調中，${deg(7)} 位於主音下方一個全音，所以它是<b>下主音</b>，而不是導音。</p>
      <p>每個小調都使用其自然小音階所需的調號：D 小調有 ${M.sigText('d')}（B♭），C 小調有 ${M.sigText('c')}，E 小調有 ${M.sigText('e')}。聽聽降低的 ${deg(3)} 造成的差別：</p>
      ${listen(`${q(dMaj.slice(0, 5))} D4h`, { bpm: 110, text: "D 大調：1 2 3 4 5 1" })} ${listen(`${q(nat.slice(0, 5))} D4h`, { bpm: 110, text: "D 小調：1 2 3 4 5 1" })}`,
    cam: { target: [ST.minor, 1.8, 0], az: -4, el: 16, dist: 66 }, lit: 'mscale', look: {}, scene: 'minor',
    fig: "D 小調的三種形式",
  },
  {
    kicker: '2.1', title: "和聲小調與旋律小調", sub: "升高 7̂，以及 6̂ 與 7̂，以得到導音",
    body: `
      <p class="lede">小調的音樂經常借用大音階的導音。自然小調的兩種變化形式就是這樣做的，旋律會使用全部三種形式。</p>
      <ul>
        <li><b>和聲小調</b>把 ${deg(7)} 升高半音（在 D 小調中，C 升為 C♯）。升高的 ${deg(7)} 是導音，在主音下方 ${M.longIv(M.LT('harmonic'))}。它在 ${deg(6)} 與 ${deg(7)} 之間留下一個<b>增二度</b>（B♭–C♯，${M.halfSteps('Bb4', 'C#5')} 個半音），這是此音階的特色音響。</li>
        <li><b>旋律小調</b>在上行時把 ${deg(6)} 與 ${deg(7)} 都升高（B♮ 與 C♯），使增二度變得平順；下行時回到自然小調（C♮、B♭），因為下行的旋律線不需要導音。</li>
      </ul>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(harm), under: ws(harm).concat('').map((w, i) => i ? ws(harm)[i - 1] : ''), play: true, bpm: 120, label: "D 和聲小調及其音階步進；B 降記號與 C 升記號之間有一個增二度" })}
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(M.formNotes('melodic')), play: true, bpm: 132, label: "D 旋律小調：上行用 B 還原記號與 C 升記號，下行用 C 還原記號與 B 降記號" })}
      <p>升高的音在樂譜中寫成臨時記號；調號仍是自然小調的調號。圖中以三種形式上行再下行地播放 D 小調，升高的音為藍色。</p>
      ${tbl(['form', 'up', 'down'], [['natural', T.scale(M.MINOR_TONIC, 'natural').map(sh).join(' '), "相同"], ['harmonic', harm.map(sh).join(' '), "相同"], ['melodic', mel.map(sh).join(' '), nat.slice().reverse().map(sh).join(' ')]])}`,
    cam: { target: [ST.minor + 0.6, 1.2, 0.6], az: 6, el: 24, dist: 58 }, lit: 'mkb', look: {}, scene: 'minor',
    fig: "自然、和聲、旋律",
  },
  {
    kicker: '2.2', title: "關係調", sub: "一個調號，一個大調與一個小調",
    body: `
      <p class="lede">每個調號都服務兩個調：一個大調和它的<b>關係小調</b>。它們共用全部七個音，但主音不同。D 大調與 B 小調都有兩個升記號；它們的主音是 D 與 B。</p>
      <p>關係小調的主音是大音階的 ${deg(6)}，在大調主音下方一個小三度。圖中先播放 G 大調，再播放 E 小調：同樣的七個琴鍵、一個升記號，但主音不同。</p>
      ${score({ clef: 'treble', key: M.REL_MAJOR, time: '4/4', notes: "G4q B4q D5q B4q | C5q A4q F#4q A4q | G4h. rq", play: true, bpm: 100, label: "G 大調的一個樂句：一個升記號，結束在 G" })}
      ${score({ clef: 'treble', key: M.REL_MINOR, time: '4/4', notes: "E4q G4q B4q G4q | A4q F#4q D#4q F#4q | E4h. rq", play: true, bpm: 100, label: "E 小調的一個樂句：同樣一個升記號，升高的 D 升記號，結束在 E" })}
      <p>所以光看調號並不能確定是哪個調。要看音樂在哪裡安定下來，尤其是第一個和最後一個音與和弦，並留意小調升高的 ${deg(7)}：只有一個升記號的樂曲中出現 D♯，就指向 E 小調。</p>
      ${tbl(['signature', ...[0, 1, 2, 3, 4].map(n => n ? `${n}♯` : 'none'), ...[1, 2, 3, 4].map(n => `${n}♭`)], [['major', ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.fromCount(n) + '4'))], ["關係小調", ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.key(T.fromCount(n, 'minor')).tonic + '4').toLowerCase())]])}
      <p>小調的調號寫法與它的關係大調完全相同：C 小調有三個降記號，F♯ 小調有三個升記號。</p>
      ${score({ clef: 'bass', key: 'c', notes: q(T.keyScale('c', 'natural', 2).slice(0, 5)) + ' C3h', play: true, bpm: 110, label: "低音譜號中的 C 小調：三個降記號" })}
      <p>大調與小調是一個調的兩種<b>調式</b>。從 G 大調到 G 小調是<b>調式轉換</b>；轉到關係小調則是轉調。在考試的聽力部分，可能會問你音樂是否從大調移到它的關係小調，但不會要你說出調名。</p>`,
    cam: { target: [ST.relative - 0.4, 1.4, 0], az: -4, el: 12, dist: 56 }, lit: 'rmin', look: {}, scene: 'relative',
    fig: "兩個調，一個調號",
  },
  {
    kicker: '2.3', title: "調與調的關係", sub: "同主音調、近關係調、遠關係調",
    body: `
      <p class="lede">當音樂轉到新調時，新調與舊調的關係決定了它看起來走了多遠。調號會告訴你。</p>
      <ul>
        <li><b>同主音調</b>共用主音但不共用調號：D 大調（${M.sigText('D')}）與 D 小調（${M.sigText('d')}）。</li>
        <li><b>近關係調</b>的調號與原調相差不超過一個升降記號。以 D 大調而言：${M.closeOf('D').map(kn).join(', ')}。音樂最常轉到這些調。關係調一定是其中之一。</li>
        <li><b>遠關係調</b>相差超過一個升降記號。同主音調一定是遠關係調：D 大調到 D 小調相差三個升降記號。</li>
      </ul>
      <p>找出近關係調的第二種方法：它們是以原調的大三和弦與小三和弦為主和弦的調。在 D 大調中，它們位於 ${M.CLOSE_DEG.map(c => `${deg(c.d)} (${kn(c.key)})`).join(', ')}。</p>
      ${tbl(["從 D 大調到", 'signature', 'difference', 'relationship'], M.TARGETS.map(t => { const r = M.relation(M.HOME, t); return [kn(t), M.sigText(t), `${r.d}`, `${r.kind ? r.kind + ', ' : ''}${r.close ? 'closely' : 'distantly'} related`]; }))}
      <p>圖中，大調依調號順序排在上方，關係小調在下方；D 大調是藍色，有底色的帶包含與它相差一個升降記號之內的每個調。小調的運作方式相同：A 小調的近關係調是 ${M.closeOf('a').map(kn).join(', ')}。</p>
      ${listen(`D4q F#4q A4q D5q A4q F#4q D4h ${q(['D4', 'F4', 'A4', 'D5', 'A4', 'F4'])} D4h`, { bpm: 120, text: "D 大調，然後 D 小調：調式轉換" })}`,
    cam: { target: [ST.related - 0.6, 0.0, 0], az: -2, el: 6, dist: 54 }, lit: 'rtiles', look: {}, scene: 'related',
    fig: "D 大調周圍的調",
  },
  {
    kicker: '2.4', title: "其他音階", sub: "半音階、全音音階、五聲音階",
    body: `
      <p class="lede">除了大調與小調之外，另有三種音階也常用來構成旋律。</p>
      <ul>
        <li><b>半音階</b>有全部十二個音高，每個與下一個相差半音。它通常上行時用升記號拼寫，下行時用降記號拼寫。</li>
        <li><b>全音音階</b>有六個音，每個與下一個相差一個全音。因為沒有半音，沒有任何一個音聽起來像主音，所以音樂彷彿漂浮不定。</li>
        <li><b>五聲音階</b>有五個音高，取自大音階或小音階。<b>大調五聲音階</b>是大音階的 ${degs([1, 2, 3, 5, 6])}；<b>小調五聲音階</b>是自然小音階的 ${degs([1, 3, 4, 5, 7])}。由於沒有半音，它是許多民謠曲調使用的音階。鋼琴的黑鍵就是其中一種：${T.scale('Gb4', 'pentatonic').slice(0, 5).map(sh).join(' ')}。</li>
      </ul>
      ${M.OTHER.map(o => score({ clef: 'treble', notes: q(o.notes, 'e'), beam: false, play: true, bpm: 132, label: `C 上的${o.title.toLowerCase()}音階` }) + `<p style="margin-top:-6px"><b>${o.title}</b> on C: ${o.notes.slice(0, -1).map(sh).join(' ')} (${ws(o.notes).join(' ')})</p>`).join('')}`,
    cam: { target: [ST.scales - 0.2, 1.8, 0], az: -4, el: 16, dist: 50 }, lit: 'oscale', look: {}, scene: 'scales',
    fig: "C 上的另外四種音階",
  },
  {
    kicker: '2.5', title: "音程的大小與性質", sub: "數字母；數半音",
    body: `
      <p class="lede"><b>音程</b>是兩個音高之間的距離，以它的<b>大小</b>（二度、三度、五度……）與<b>性質</b>（純、大、小、增或減）命名：大二度、減七度。</p>
      <p><b>大小</b>：從下方的音到上方的音，數出字母名稱，兩端都包含。C 到 E 是 C、D、E：三度，不論有什麼臨時記號。圖中的藍點數著線和間。</p>
      <p><b>性質</b>：數半音。同度、四度、五度和八度是<b>純</b>音程；二度、三度、六度和七度是<b>大</b>或<b>小</b>音程（小的比大的少半音）。比純或大音程多一個半音是<b>增</b>音程；比純或小音程少一個半音是<b>減</b>音程。</p>
      ${tbl(['notes', 'interval', 'name', 'letters', "半音數"], IV.map(ivRow))}
      <p>一個捷徑：大音階中位於下方音之上的每個音，與它構成大音程或純音程（C 到 ${T.scale('C4').slice(1).map(sh).join(', ')}：${M.MAJOR_ABOVE.slice(1).join(', ')}）。把上方的音與音階比較，再調整。</p>
      ${score({ clef: 'treble', notes: IV.map(v => `[${M.IVL_LOW} ${v.hi}]h`).join(' '), over: IV.map(v => v.iv), play: true, bpm: 100, label: "中央 C 之上的十三個音程，從小二度到八度" })}
      <p>有些音程有自己的名稱：<b>同度</b>（或稱一度），兩個音在同一音高；以及<b>三全音</b>，六個半音，即增四度或減五度。這兩者是<b>等音音程</b>：聽起來一樣，但拼寫不同。D 上到 G♯ 是${M.longIv(M.ivName('D4', 'G#4'))}；D 上到 A♭ 是${M.longIv(M.ivName('D4', 'Ab4'))}。</p>`,
    cam: { target: [ST.ivl - 0.4, 1.2, 0], az: -4, el: 14, dist: 46 }, lit: 'istaff', look: {}, scene: 'ivl',
    fig: "C 之上的大小與性質",
  },
  {
    kicker: '2.5', title: "和聲音程與旋律音程；協和", sub: "同時或依序；級進與跳進；穩定與不穩定",
    body: `
      <p class="lede"><b>和聲音程</b>同時奏出它的兩個音；<b>旋律音程</b>則一個接著一個奏出。</p>
      ${score({ clef: 'treble', notes: "C4h E4h [C4 E4]w", under: ['melodic', '', 'harmonic'], play: true, bpm: 80, label: "大三度，先旋律後和聲" })}
      <p>旋律音程有兩種：<b>級進</b>移到下一個字母名稱（C 上行到 D），<b>跳進</b>則是更大的任何移動（C 上行到 E）。</p>
      <p><b>協和</b>音程是穩定的：沒有自然的移動傾向。<b>不協和</b>音程不穩定，傾向於移動，也就是<b>解決</b>到較穩定的音響。</p>
      ${tbl(['', 'intervals'], [["完全協和音程", "同度、純五度、八度"], ["不完全協和音程", "大小三度與大小六度"], ['dissonances', "二度、七度、增音程與減音程（三全音）"], ['depends', "純四度：在低音之上是不協和的，在上方聲部之間是協和的"]])}
      <p>三全音顯示了不協和音的拉力。圖中，減五度（${M.RESOLVE[0].from.map(sh).join('–')}）<b>向內</b>解決，每個音各移動半音，到達三度（${M.RESOLVE[0].to.map(sh).join('–')}）；它的轉位，增四度（${M.RESOLVE[1].from.map(sh).join('–')}），則<b>向外</b>解決到六度（${M.RESOLVE[1].to.map(sh).join('–')}）。</p>
      ${score({ clef: 'treble', notes: M.RESOLVE.flatMap(r => [`[${r.from.join(' ')}]h!`, `[${r.to.join(' ')}]h~`]).join(' '), under: M.RESOLVE.flatMap(r => [M.ivName(...r.from), M.ivName(...r.to)]), play: true, bpm: 60, label: "減五度向內解決到大三度；增四度向外解決到小六度" })}`,
    cam: { target: [ST.conso, 1.0, 0], az: -4, el: 14, dist: 52 }, lit: 'cdis', look: {}, scene: 'conso',
    fig: "三全音的解決",
  },
  {
    kicker: '2.6', title: "音程的轉位與複音程", sub: "加起來是九的音程大小；超過八度的音程",
    body: `
      <p class="lede">要把音程<b>轉位</b>，就把它的下方音升高一個八度（或把上方音降低一個八度）。音程與它的轉位合起來構成純八度。</p>
      <ul>
        <li>兩者的大小加起來總是<b>九</b>：二度轉位成七度，三度轉位成六度，四度轉位成五度。</li>
        <li>性質互換：${M.INV_RULES.map(([a, b]) => a === b ? `<b>${a}</b>仍是${b}` : `<b>${a}</b>變成${b}`).join(', ')}。</li>
      </ul>
      ${tbl(['interval', 'inversion', 'sizes'], M.INV_STAGES.filter(g => g.kind === 'invert').map(g => [`${sh(g.lo)}–${sh(g.hi)}: ${M.longIv(g.iv)}`, `${sh(g.hi)}–${sh(g.lo)}: ${M.longIv(g.inv)}`, `${T.ivl(g.iv).size} + ${T.ivl(g.inv).size} = 9`]))}
      ${score({ clef: 'treble', notes: M.INV_STAGES.filter(g => g.kind === 'invert').map(g => `[${g.lo} ${g.hi}]h [${g.hi} ${T.transpose(g.lo, 'P8')}]h`).join(' | '), over: M.INV_STAGES.filter(g => g.kind === 'invert').flatMap(g => [g.iv, g.inv]), play: true, bpm: 80, label: "中央 C 之上的四個音程及其轉位" })}
      <p>轉位是為大音程命名的快速方法：C 上行到 A 很難數，但它的轉位 A 上行到 C 是小三度，所以 C–A 是大六度。</p>
      <p>不超過八度的音程是<b>單音程</b>。加上一個八度，音程就成為<b>複音程</b>：大小增加七，性質不變。大三度加八度是<b>${M.longIv(M.INV_STAGES[4].inv)}</b>；純五度加八度是${M.longIv(T.interval('C4', 'G5').name)}；大二度加八度是${M.longIv(T.interval('C4', 'D5').name)}。複音程含有與其單音程相同的音級，只是在不同的八度，所以兩者聽起來相似。</p>
      ${score({ clef: 'treble', notes: `[${M.COMPOUND.lo} ${M.COMPOUND.hi}]h [${M.COMPOUND.lo} ${T.transpose(M.COMPOUND.hi, 'P8')}]h`, over: [M.INV_STAGES[4].iv, M.INV_STAGES[4].inv], play: true, bpm: 70, label: "中央 C 之上的大三度與大十度" })}`,
    cam: { target: [ST.invert, 3.6, 0], az: -3, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invert',
    fig: "上行一個八度",
  },
  {
    kicker: '2.7', title: "移調樂器", sub: "記譜音高與實際發聲（音樂會）音高",
    body: `
      <p class="lede"><b>移調樂器</b>發出的音高與它的聲部上寫的不同。管樂隊與管弦樂團的總譜常含有好幾種，所以在分析和聲之前，必須先把它們的音轉換成<b>音樂會音高</b>。</p>
      <p>${cl.name.replace('Clarinet', 'clarinet')}發出的音比記譜音低${M.longIv(cl.iv)}：記譜 ${T.show(M.WRITTEN)} 發出 ${T.show(cl.sounds)}。要找出音樂會音高，就把每個記譜音依移調關係往下移；要由音樂會音高寫出聲部，就把每個音往上移。調號也跟著移。</p>
      ${tbl(['instrument', 'sounds', "記譜 C5 發出"], [...M.TRANSPOSERS.map(t => [`${t.name}（也可為${t.also}）`, `低${M.longIv(t.iv)}`, T.show(t.sounds)])])}
      <p>樂器的名稱就是它記譜 C 的音樂會音高。有些樂器只做八度移調：${M.OCTAVE_T.slice(0, 3).map(([i, d]) => `${i} sounds ${d}`).join(', ')}比記譜音。</p>
      <p>B♭ 調單簧管演奏這段音樂會音高的 C 大調旋律時，讀的是高一個大二度的譜，也就是 ${kn(T.name(M.toWrite('C4', cl.iv)))}：</p>
      ${score({ clef: 'treble', key: 'C', time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, timbre: 'clarinet', label: "C 大調的音樂會音高旋律" })}
      ${score({ clef: 'treble', key: T.name(M.toWrite('C4', cl.iv)), time: '4/4', notes: M.transTokens(M.MT_TUNE, cl.iv), label: "同一段旋律為 B 降記號單簧管而寫，高一個大二度，在 D 大調" })}
      ${listen(M.MT_TUNE, { bpm: 110, timbre: 'clarinet', text: "單簧管聲部，如實際發出的音" })}
      <p>記譜的聲部與音樂會音高的旋律聽起來相同。考試中，移調關係一定會註明（例如「B♭ 調單簧管，實際發聲比記譜低一個大二度」）；你不需要背，只要運用即可，不過以八度移調的樂器（如低音提琴）可能不會標示。</p>`,
    cam: { target: [ST.transpose, 1.6, 0], az: -3, el: 12, dist: 58 }, lit: 'tsound', look: {}, scene: 'transpose',
    fig: "記譜的 C，三種發聲",
  },
  {
    kicker: '2.8', title: "音色", sub: "聲音的色彩；樂器家族與合奏編制",
    body: `
      <p class="lede"><b>音色</b>是讓長笛和小號在同一個音高上聽起來不同的特質。它來自聲音的產生方式：弓拉的弦、振動的簧片、振動的嘴唇、被敲擊的弦。</p>
      <p>每個有音高的聲音都是基音與較高<b>分音</b>的混合；混合方式，以及聲音如何開始與衰減，構成了音色。圖中顯示本書合成器為六種音色所用的配方。它們是<b>合成的近似</b>，不是錄音：足以聽出音色的不同，但不是真正管弦樂團的聲音。</p>
      <p>${M.TIMBRES.map(tb => listen(M.TIMBRE_TUNE, { bpm: 96, timbre: tb.key, text: tb.name })).join(' ')}</p>
      ${tbl(['family', 'members'], M.FAMILIES.map(([f, m]) => [f, m]))}
      <p><b>管樂</b>是木管與銅管的合稱。<b>節奏組</b>（爵士樂團的核心）包含一件和聲樂器如鋼琴或吉他、一件低音樂器（通常是低音提琴），以及通常一套鼓組。在巴洛克時期的<b>通奏低音</b>中，一件和聲樂器（常是大鍵琴）與一件低音樂器（如大提琴）提供聲音的核心。人聲也有音色：由高到低有女高音、女低音、男高音和男低音。</p>
      <p>一些標準的<b>演出編制</b>：弦樂團、弦樂四重奏（兩把小提琴、中提琴、大提琴）、SATB 合唱團、銅管五重奏、爵士三重奏、鋼琴獨奏。</p>
      <p>音色也會隨<b>音區</b>而變，音區是樂器所用音域的一部分。它最舒適的音區是它的<b>常用音域</b>；作曲家有時為了效果而走到極端。</p>
      ${listen(M.transTokens(M.TIMBRE_TUNE, '-P8'), { bpm: 96, timbre: 'clarinet', text: "單簧管，低音區" })} ${listen(M.TIMBRE_TUNE, { bpm: 96, timbre: 'clarinet', text: "單簧管，中音區" })}`,
    cam: { target: [ST.timbre, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'tclarinet', look: {}, scene: 'timbre',
    fig: "六種音色，逐個分音來看",
  },
  {
    kicker: '2.9', title: "旋律特徵", sub: "輪廓、級進與跳進進行、音區與音域、動機、歌詞配置",
    body: `
      <p class="lede"><b>旋律</b>是音高與節奏的結合：時間中依序排列的音高，構成一個音樂陳述。旋律來自音階與調式，通常由動機與樂句構成。</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: M.MELODY.split(' | ').slice(0, 4).join(' | '), label: "我們自己在 G 大調中的一段旋律，第 1 到 4 小節" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, notes: M.MELODY.split(' | ').slice(4).join(' | '), play: true, bpm: 110, label: "第 5 到 7 小節；按播放可聽整段旋律" }).replace(/data-play="[^"]*"/, `data-play="${M.MELODY}"`)}
      <ul>
        <li><b>輪廓</b>是它的形狀：音高的升降。這一段爬升到最高點 ${T.show(M.MEL_HI)}，在第 3 小節，然後回落。</li>
        <li><b>級進進行</b>以級進移動；<b>跳進進行</b>以跳進移動。這段旋律大多是級進：${M.STEPS_N} 個級進與 ${M.LEAPS_N} 個跳進（圖中分別為藍色與紅色）。</li>
        <li><b>音區</b>是旋律或其一部分的高低；<b>音域</b>是從最低到最高音的跨度：這裡是 ${T.show(M.MEL_LO)} 到 ${T.show(M.MEL_HI)}，一個${M.longIv(M.MEL_RANGE)}。</li>
        <li><b>動機</b>是反覆出現並被發展的簡短想法。第 1 小節（${M.MOTIVE.map(sh).join(' ')}）在第 3 小節（${M.MOTIVE_UP.map(sh).join(' ')}）高四度重現，在第 5 小節再次出現。動機可以只發展它的音高、只發展它的節奏，或兩者一起發展。</li>
      </ul>
      <p>在聲樂中，歌詞配置在旋律上。每個音節一個音是<b>音節式</b>；一個音節上有數個音是<b>花唱式</b>，每一段這樣的樂句稱為<b>花唱</b>。</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4q A4q B4q G4q | D5h B4h", under: ["唱", 'we', 'a', 'new', 'song', 'now'], play: true, bpm: 100, label: "音節式：每個音節一個音" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4e A4e B4e C5e D5e C5e B4e A4e | B4h G4h", under: ['Glo—', '', '', '', '', '', '', '', 'ri-', 'a'], play: true, bpm: 100, label: "花唱式：音節 Glo 上有八個音" })}`,
    cam: { target: [ST.melody + 1.0, 0.6, 0], az: -3, el: 4, dist: 62 }, lit: 'mel', look: {}, scene: 'melody',
    fig: "輪廓、級進與跳進",
  },
  {
    kicker: '2.10', title: "旋律移調", sub: "同一首曲調在新的音高層次",
    body: `
      <p class="lede">把旋律<b>移調</b>，就是把它移到新的音高層次，同時保持音程與節奏。它是同一首曲調，更高或更低，通常在新的調。</p>
      <p>把 C 大調旋律上移一個全音（大二度），就是 D 大調：</p>
      ${score({ clef: 'treble', key: M.MT_KEY, time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, label: "C 大調的一段旋律" })}
      ${score({ clef: 'treble', key: M.MT_KEY2, time: '4/4', notes: M.MT_UP, play: true, bpm: 110, label: "同一旋律上移大二度，移調到 D 大調" })}
      <p>相鄰音之間的每個音程都沒有改變（${M.MT_IVS.join(', ')}），所以曲調仍可辨認為同一首。</p>
      <p>一個可靠的方法：</p>
      <ol>
        <li>寫出新調的調號（從 C 上移一個大二度：${kn(M.MT_KEY2)}、${M.sigText(M.MT_KEY2)}）。</li>
        <li>把每個音移動相同數量的字母名稱（二度：上移一個字母），保持節奏。</li>
        <li>檢查每個臨時記號：原曲中升高的音，在複本中也升高。C 中的 ${sh('F#4')} 變成 D 中的 ${sh(T.transpose('F#4', M.MT_IV))}。</li>
      </ol>
      <p>同一旋律下移一個小三度，就在 ${kn(T.name(T.transpose('C4', '-m3')))}：</p>
      ${score({ clef: 'treble', key: T.name(T.transpose('C4', '-m3')), time: '4/4', notes: M.transTokens(M.MT_TUNE, '-m3'), play: true, bpm: 110, label: "旋律下移小三度，移調到 A 大調" })}`,
    cam: { target: [ST.mtrans + 0.6, 3.2, 0], az: -3, el: 8, dist: 54 }, lit: 'td', look: {}, scene: 'mtrans',
    fig: "上移一個全音",
  },
  {
    kicker: '2.11', title: "織體類型", sub: "單音音樂、主調音樂、複音音樂、支聲複音",
    body: `
      <p class="lede"><b>織體</b>是音樂的各個層次如何結合成一個聲音。它取決於有多少條旋律線、這些線是什麼類型，以及它們如何配合；音色、音符的密度與間距，以及涵蓋的音域也會影響它。</p>
      <ul>
        <li><b>單音音樂</b>：單一旋律線，獨自存在，或以同度或八度加倍。</li>
        <li><b>主調音樂</b>：一條旋律由和弦支持。在<b>和弦式主調音樂</b>中，每個聲部以相同的節奏移動，如聖詩；在<b>旋律加伴奏</b>中，和弦在曲調之下以自己的模式移動。</li>
        <li><b>複音音樂</b>：同時有兩條或更多獨立的旋律線。當各線輪流採用同一個想法時是<b>模仿式</b>，否則是<b>非模仿式</b>。創作複音音樂，以及由此產生的織體，稱為<b>對位</b>（對位的）。</li>
        <li><b>支聲複音</b>：兩位或更多演奏者同時演奏同一旋律的不同版本，其中一個也許加了裝飾。</li>
      </ul>
      <p>這些詞有名詞與形容詞形式：主調音樂，主調的樂段。<b>卡農</b>是從頭到尾的嚴格模仿；<b>呼喊與回應</b>是領唱者的樂句與群體的回答交替。</p>
      ${M.TEXTURES.map(x => score({ staves: x.voices.length === 3 ? [{ clef: 'treble', voices: [{ notes: x.voices[0], stem: 'up' }, { notes: x.voices[1], stem: 'down' }] }, { clef: 'bass', voices: [{ notes: x.voices[2] }] }] : [{ clef: 'treble', voices: x.voices.map((v, i) => ({ notes: v, stem: x.voices.length > 1 ? (i ? 'down' : 'up') : 'auto' })) }], time: '4/4', play: true, bpm: 100, label: `${x.name}: ${x.sub}` }) + `<p style="margin-top:-6px"><b>${x.name}</b>: ${x.sub}</p>`).join('')}`,
    cam: { target: [ST.texture - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'xhomo', look: {}, scene: 'texture',
    fig: "一首曲調，四種織體",
  },
  {
    kicker: '2.12', title: "織體手法", sub: "阿爾貝蒂低音、行走低音、頑固音型、模仿等等",
    body: `
      <p class="lede">除了類型之外，織體還以構成它的手法來描述。</p>
      <ul>
        <li><b>阿爾貝蒂低音</b>：把每個和弦拆成低、高、中、高的模式的伴奏，常見於古典時期的鍵盤音樂。</li>
        <li><b>行走低音</b>：由平穩、均勻的音（通常是四分音符）組成的低音線，多半是級進，常見於爵士樂與許多巴洛克音樂。</li>
        <li><b>頑固音型</b>：一個短的模式反覆不斷地出現，常在低音。</li>
        <li><b>模仿</b>：一個聲部重複另一個聲部剛陳述的想法；<b>卡農</b>則從頭到尾保持這樣做。<b>對旋律</b>是與主旋律對置的第二條旋律。</li>
        <li><b>加倍</b>：兩個聲部演奏同一條旋律線，以同度或八度。<b>獨奏</b>是一位演奏者；<b>齊奏組</b>是作為特別突出的一組一起演奏的聲部；<b>全奏</b>是所有人。<b>伴奏</b>是支持旋律的素材。</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "阿爾貝蒂低音：旋律之下的 C G E G" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[1].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[1].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "持續和弦之下以四分音符進行的行走低音" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[2].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[2].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "頑固音型：同一個一小節的低音音型出現兩次" })}
      <p><i>Frère Jacques</i> 是一首法國民謠輪唱曲，也是卡農：第二聲部晚一小節以相同的曲調進入。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "作為卡農的 Frère Jacques：第二聲部晚一小節進入，低一個八度" })}`,
    cam: { target: [ST.devices - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'dalb', look: {}, scene: 'devices',
    fig: "四種織體手法",
  },
  {
    kicker: '2.13', title: "切分音、二對三節奏與複節奏", sub: "與拍號相抗衡的節奏",
    body: `
      <p class="lede">有些節奏手法藉由挑戰拍號的規律性來使音樂生動。</p>
      <p><b>切分音</b>把重音放在弱拍或拍子的弱的部分。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5e G4q> G4q> G4q> C5e | C5q G4e> G4q> G4e> C5q", play: true, bpm: 96, label: "切分音：重音音符從拍子之外開始" })}
      <p><b>二對三節奏</b>是節奏與拍號之間 3 比 2 比例的任何安排：兩個音的時間裡有三個相等的音，或三個音的時間裡有兩個音。它常見的形式是</p>
      <ul>
        <li>三拍子的兩個小節以強弱、強弱、強弱而不是強弱弱、強弱弱來加重音（橫跨兩個 3/4 拍小節的三個二分音符：圖中的第二列），常在終止式之前；或者</li>
        <li>複二拍子（6/8）的小節與聽起來像單三拍子（3/4）的小節相鄰，八分音符的脈動保持不變。</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q | C5h> A4q_ | A4q F4h> | G4h.", play: true, bpm: 100, label: "兩個 3/4 拍小節，然後是二對三節奏：橫跨兩個小節的三個二分音符" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e> G4e G4e C5e> G4e G4e | C5e> G4e C5e> G4e C5e> G4e", play: true, bpm: 180, label: "六個八分音符分成兩組三個，再分成三組兩個" })}
      <p>如果不是一個接著一個、而是同時聽到，這兩種分組就構成<b>複節奏</b>（或<b>交錯節奏</b>）：同時有兩個或更多節奏，彼此並非出自對方，也不根植於同一個拍號。三對二是最常見的。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: "C5q3 C5q3 C5q3 | C5q3 C5q3 C5q3" }] }, { clef: 'bass', voices: [{ notes: "C3q C3q | C3q C3q" }] }], time: '2/4', play: true, bpm: 72, label: "三對二：四分音符三連音對四分音符" })}`,
    cam: { target: [ST.hemiola - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'hhem', look: {}, scene: 'hemiola',
    fig: "對拍號的重音",
  },
  {
    kicker: '2.13', title: "重音、弱起、延長記號；不規則節奏", sub: "時值重音、弱起、延長記號、借用劃分、不對稱與變換拍號",
    body: `
      <p class="lede">還有三種手法影響節奏的感受。</p>
      <ul>
        <li><b>時值重音</b>是一個音單單因為比周圍的音長而得到的強調。</li>
        <li><b>弱起</b>（anacrusis，起拍）是樂句第一個強拍之前的一個或數個音。</li>
        <li>音符或休止符上方的<b>延長記號</b>（𝄐）表示將它持續得比其時值更長。</li>
      </ul>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '3/4', notes: "D4q | G4q G4e A4e B4q | A4h. | B4e C5e D5h | G4h.^", play: true, bpm: 100, label: "以一拍的弱起開始的旋律，以長音作為時值重音，結束在延長記號上" })}
      <p>拍子本身也可以被不規則地劃分或分組：</p>
      <ul>
        <li><b>借用劃分</b>：在單拍子中使用複拍子的劃分，兩個音的時間裡有三個音（<b>三連音</b>），或在複拍子中使用單拍子的劃分，三個音的時間裡有兩個音（<b>二連音</b>）。整拍也可以借用：兩個四分音符的時間裡有三個四分音符三連音。把拍子分成五個、七個等等的是<b>不規則劃分</b>。</li>
        <li>在<b>對稱拍號</b>中，重音在每個脈動層次上規則地重現。<b>不對稱</b>（不規則）拍號的拍子長度不等：5/8 把八分音符分成 3 + 2 或 2 + 3。</li>
        <li>常常改變的拍號，例如一小節 3/4 接著一小節 4/4，構成<b>變換</b>（混合）拍號。</li>
      </ul>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e G4e C5e3 G4e3 G4e3 | C5e3 G4e3 G4e3 C5q", play: true, bpm: 72, label: "借用到 2/4 拍中的三連音" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e G4e G4e C5e. G4e. | C5q. C5q.", play: true, bpm: 150, label: "借用到 6/8 拍中的二連音：三個八分音符的時間裡有兩個附點八分音符" })}
      ${score({ clef: 'treble', time: '5/8', notes: "C5e> G4e G4e C5e> G4e | C5e> G4e G4e C5e> G4e", beam: false, play: true, bpm: 200, label: "五八拍，分成三加二" })}`,
    cam: { target: [ST.irregular - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'q58', look: {}, scene: 'irregular',
    fig: "不規則的拍子",
  },
];

export const PLATES = {
  okb: { text: "每個八度十二個琴鍵：每個琴鍵與鄰近的琴鍵相差半音，所以音程的半音數可以逐鍵數出來。", facts: () => [["顯示的音域", "C4 至 E5"], ["每個八度的半音數", '12']] },
  omel: { text: "我們自己在 D 小調中的一段旋律，使用和聲小調升高的導音（C♯）。", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.OPEN_MEL[a.k]) : 'rest'], ['key', kn(M.MINOR_KEY)], ['signature', M.sigText(M.MINOR_KEY)]]; } },
  oiv: { text: "音程指出從一個音到下一個音的距離：大小由字母名稱決定，性質由半音決定。", facts: s => { const a = M.openAt(s); return a.k > 0 ? [['from', T.show(M.OPEN_MEL[a.k - 1])], ['to', T.show(M.OPEN_MEL[a.k])], ['interval', M.longIv(M.OPEN_IV[a.k - 1])], ["半音數", `${Math.abs(M.halfSteps(M.OPEN_MEL[a.k - 1], M.OPEN_MEL[a.k]))}`]] : [['intervals', M.OPEN_IV.join(' ')]]; } },
  mscale: { text: "D 小調的三種形式。自然小調保留調號中的音；和聲小調升高 7̂（C♯）；旋律小調上行時升高 6̂ 與 7̂（B♮、C♯），下行時為自然小調。", facts: s => { const a = M.minorAt(s), f = M.MINOR_SHOW[a.f]; return [['form', M.FORMS[a.f]], ['note', a.k >= 0 ? T.show(f.notes[a.k]) : 'rest'], ["上行的 6̂ 與 7̂", M.sixSeven(M.FORMS[a.f]).map(sh).join(', ')], ["7̂ 到 1̂", M.longIv(M.LT(M.FORMS[a.f]))]]; } },
  mkb: { text: "和聲小調與旋律小調中升高的音為藍色：B♮ 與 C♯。升高的 7̂ 是導音，在主音下方半音。", facts: () => [["自然 6̂、7̂", M.sixSeven('natural').map(sh).join(', ')], ["升高 6̂、7̂", M.sixSeven('melodic').map(sh).join(', ')], ["B♭ 到 C♯", M.longIv(M.ivName('Bb4', 'C#5'))]] },
  rmaj: { text: "G 大調：一個升記號 F♯；它的主音是 G。", facts: () => [['scale', M.REL_SCALES[0].map(sh).join(' ')], ['signature', M.sigText(M.REL_MAJOR)]] },
  rmin: { text: "E 小調，G 大調的關係小調：同樣一個升記號，主音是 E，在 G 下方一個小三度。", facts: () => [['scale', M.REL_SCALES[1].map(sh).join(' ')], ['signature', M.sigText(M.REL_MINOR)], ["G 下行到 E", M.longIv(M.ivName('E4', 'G4'))]] },
  rkb: { text: "兩個音階使用相同的七個琴鍵；只有主音，也就是音樂歸於安定之處，不同。", facts: s => { const a = M.relAt(s); return [['playing', kn(a.h ? M.REL_MINOR : M.REL_MAJOR)], ['note', a.k >= 0 ? T.show(M.REL_SCALES[a.h][a.k]) : 'rest']]; } },
  rband: { text: "與 D 大調調號相差不超過一個升降記號的每個調（一個、兩個或三個升記號），也就是 D 大調的樂段最常轉往的調。", facts: () => [["近關係調", M.CLOSE.map(kn).join(', ')]] },
  rtiles: { text: "依調號順序排列的調：大調在上，關係小調在下。沿著這一列的距離，就是升降記號的距離。", facts: s => { const t = M.TARGETS[M.relatedAt(s).k], r = M.relation(M.HOME, t); return [['key', kn(t)], ['signature', M.sigText(t)], ["與 D 大調相距", `${r.d} accidental${r.d === 1 ? '' : 's'}`], ['so', `${r.close ? 'closely' : 'distantly'} related${r.kind ? ` (${r.kind})` : ''}`]]; } },
  rhome: { text: "D 大調，主調：兩個升記號。它的同主音小調 D 小調有一個降記號；它的關係小調 B 小調有兩個升記號。", facts: () => [['signature', M.sigText(M.HOME)], ['relative', kn(T.relative(M.HOME))], ['parallel', kn(T.parallel(M.HOME))]] },
  oscale: { text: "半音階：每個半音。全音音階：每個全音。五聲音階：取自大音階或小音階的五個音，沒有半音。", facts: s => { const o = M.OTHER[M.scalesAt(s).k]; return [['scale', o.title], ['notes', `${o.notes.length - 1}`], ['steps', ws(o.notes).join(' ')]]; } },
  skb: { text: "一個八度，C 到 C：十二個半音。", facts: () => [["半音數", '12'], ["全音數", '6']] },
  istaff: { text: "音程的大小是它的字母名稱數，兩端的音都包含：藍點。臨時記號不改變大小。", facts: s => { const v = IV[M.ivlAt(s).k]; return [['notes', `${T.show(M.IVL_LOW)}–${T.show(v.hi)}`], ['letters', `${M.letters(M.IVL_LOW, v.hi)}`], ['interval', M.longIv(v.iv)]]; } },
  ikb: { text: "性質取決於半音：從下方的音到上方的音，數出琴鍵。", facts: s => { const v = IV[M.ivlAt(s).k]; return [["半音數", `${M.halfSteps(M.IVL_LOW, v.hi)}`], ['interval', v.iv]]; } },
  cdis: { text: "三全音（增四度或減五度）是不協和的：不穩定，傾向解決。每個音各移動半音。", facts: () => M.RESOLVE.map(r => [`${r.from.map(sh).join('–')} (${M.ivName(...r.from)})`, `→ ${r.to.map(sh).join('–')} (${M.ivName(...r.to)})`]) },
  ccon: { text: "三度與六度是不完全協和音程：穩定的音響，不需要移動。", facts: () => [['consonant', M.CONSO.join(', ')]] },
  ckb: { text: "每個聲部以半音解決：減五度向內，增四度向外。", facts: s => { const k = M.consoAt(s).k, d = M.RESOLVE.flatMap(r => [r.from, r.to])[k]; return [['now', d.map(sh).join('–')], ['interval', M.longIv(M.ivName(...d))]]; } },
  inv: { text: "轉位：下方的音升高一個八度。純的仍是純，大與小互換，增與減互換，大小加起來是九。複音程：加一個八度，大小加七。", facts: s => { const g = M.INV_STAGES[M.invAt(s).k]; return [['interval', M.longIv(g.iv)], [g.kind === 'invert' ? 'inversion' : "加八度", M.longIv(g.inv)], ["半音數", `${T.interval(g.lo, g.hi).semis} → ${g.kind === 'invert' ? 12 - T.interval(g.lo, g.hi).semis : T.interval(g.lo, g.hi).semis + 12}`]]; } },
  twrit: { text: "聲部顯示的是記譜音高：演奏者讀到並按指的音。", facts: () => [['written', T.show(M.WRITTEN)]] },
  tsound: { text: "音樂會音高是實際發出的聲音：記譜的音依樂器的移調關係往下移。", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [['instrument', t.name], ['written', T.show(M.WRITTEN)], ['sounds', T.show(t.sounds)], ['transposition', `${M.longIv(t.iv)} lower`]]; } },
  tkb: { text: "記譜的調為紅色；實際發聲的調為藍色，依移調關係在它之下。", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [["向下半音數", `${M.halfSteps(t.sounds, M.WRITTEN)}`]]; } },
  ...Object.fromEntries(M.TIMBRES.map(tb => ['t' + tb.key, { text: `本書的合成${tb.name.toLowerCase()}：${tb.p.length} 個分音，相對強度如下，${tb.decay ? "起音快、然後衰減，像被敲擊的弦" : "音符持續期間保持全強度"}。這是近似，不是錄音。`,
    facts: () => [['family', tb.family], ['partials', `${tb.p.length}`], ['strongest', `partial ${tb.p.indexOf(Math.max(...tb.p)) + 1}`], ['attack', `${(tb.a * 1000).toFixed(0)} ms`]] }])),
  mel: { text: "以音高對時間畫出的旋律：它的輪廓。藍色連線是級進（級進進行），紅色是跳進（跳進進行）。", facts: s => { const q = M.melodyAt(s), e = M.MEL.find(x => q >= x.t && q < x.t + x.d); return [['now', e ? T.show(e.n) : 'rest'], ['steps', `${M.STEPS_N}`], ['leaps', `${M.LEAPS_N}`], ['range', `${T.show(M.MEL_LO)}–${T.show(M.MEL_HI)}`]]; } },
  mrange: { text: "音域：從最低音到最高音的跨度。", facts: () => [['lowest', T.show(M.MEL_LO)], ['highest', T.show(M.MEL_HI)], ['span', M.longIv(M.MEL_RANGE)]] },
  mmotive: { text: "動機（向上四度跳進，然後級進上行）被陳述、高四度重複，然後再陳述一次。", facts: () => [["第 1 小節", M.MOTIVE.map(sh).join(' ')], ["第 3 小節", M.MOTIVE_UP.map(sh).join(' ')], ["移動了", M.longIv(M.ivName(M.MOTIVE[0], M.MOTIVE_UP[0]))]] },
  tc: { text: "C 大調的曲調。", facts: () => [['notes', M.MT_NOTES.map(sh).join(' ')]] },
  td: { text: "上移一個大二度：每個音高一個字母，現在的調是 D 大調，每個音程與節奏都不變。", facts: s => { const a = M.mtransAt(s); return [['notes', M.MT_NOTES2.map(sh).join(' ')], ['intervals', M.MT_IVS.join(' ')], ['now', a.k >= 0 ? T.show((a.h ? M.MT_NOTES2 : M.MT_NOTES)[a.k]) : 'rest']]; } },
  ...Object.fromEntries([...M.TEXTURES, ...M.DEVICES].map(x => [x.key, { text: `${x.name}：${x.sub}。紅色是現在正在發聲的旋律，藍色是其他聲部。`, facts: () => [['voices', `${x.voices.length}`], ['notes', `${x.roll.notes.length}`]] }])),
  ...Object.fromEntries(M.HEMIOLA.map(h => [h.key, { text: `${h.name}：${h.sub}。較高的方塊是重音。`, facts: () => [['notes', `${h.cells.length}${h.cells2 ? ` against ${h.cells2.length}` : ''}`], ['span', "兩個 3/4 拍小節"]] }])),
  ...Object.fromEntries(M.IRREG.map(g => [g.key, { text: `${g.name}：${g.sub}。上方：拍子；下方：它們的劃分。`, facts: () => [['beats', g.beats.map(b => +b.toFixed(2)).join(' + ') + ' eighths'], ['divisions', `${g.divs.length}`]] }])),
};
