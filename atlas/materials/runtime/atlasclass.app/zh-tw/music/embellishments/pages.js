// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, chords and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST, cellAt } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const rnHtml = r => r.replace(/o/, '°').replace(/(\d)(\d)$/, '<sup>$1</sup><sub>$2</sub>').replace(/(\d)$/, '<sup>$1</sup>');
// a grand-staff score from an upper voice, a bass and [onset, numeral] pairs (numerals under the columns they start on)
function grand({ up, lo, rn = [] }, label, o = {}) {
  const on = new Set([...M.voice(up), ...M.voice(lo)].map(e => e.t)), cols = [...on].sort((a, b) => a - b);
  const under = cols.map(t => rn.find(([t0]) => Math.abs(t0 - t) < 1e-6)?.[1] ?? '');
  return score({ staves: [{ clef: 'treble', voices: [{ notes: up }] }, { clef: 'bass', voices: [{ notes: lo }] }], time: o.time ?? '4/4', key: o.key, under: o.under ?? under, play: true, bpm: o.bpm ?? 66, label });
}
const ex = k => grand(M.G[k], `C 大調中的${M.G[k].title}：${M.G[k].ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ') || "I、IV、V、I 之下持續的 C"}`);
const n0 = k => M.G[k].ncts[0];
// one voice of the harmonic sequence, a bar to each pair
const hv = v => M.HSEQ.map((c, i) => c[v] + 'h' + (i % 2 && i < M.HSEQ.length - 1 ? ' |' : '')).join(' ');
const how = n => `${M.moveWord(n.in)} 進，${M.moveWord(n.out)} 出`;
const cam = (k, dist = 20) => { const [x, y] = cellAt(M.G[k].at); return { target: [x, y + 0.2, 0], az: -3, el: 8, dist }; };
const pair = (a, b, dist = 30) => { const [x1, y1] = cellAt(M.G[a].at), [x2, y2] = cellAt(M.G[b].at); return { target: [(x1 + x2) / 2, (y1 + y2) / 2 + 1.4, 0], az: -3, el: 8, dist }; };
const SUS2 = k => { const S = M.SUS_TYPES.find(x => x.fig === k), [u, l] = [S.up, S.lo];
  const tokU = S.held === 'up' ? `${u[0]}h_ ${u[1]}q! ${u[2]}q` : `${u[0]}h ${u[1]}h`, tokL = S.held === 'up' ? `${l[0]}h ${l[1]}h` : `${l[0]}h_ ${l[1]}q! ${l[2]}q`;
  return grand({ up: tokU, lo: tokL, rn: [[0, S.rn[0]], [2, S.rn[1]]] }, `${S.fig} 掛留音：數字 ${S.figs.join(', ')}`, { under: S.held === 'up' ? [S.rn[0], `${S.rn[1]}  ${S.figs[1]}`, `${S.figs[2]}`] : [S.rn[0], `${S.figs[1]}`, `${S.rn[2]}  ${S.figs[2]}`] }); };

export const PAGES = [
  {
    kicker: "第 6 章", title: "裝飾音與動機", sub: "非和弦音、掛留音、動機與模進",
    body: `
      <p class="lede">如果旋律只唱和弦音，聽起來就像一首稜角被磨平的聖詩曲調。作曲家用不屬於和弦的音來裝飾和弦音：這就是<b>裝飾音</b>。</p>
      <p>這是一段樸素的旋律，在 I–IV–V–I 之上每拍一個和弦音：</p>
      ${grand({ up: M.OPEN_PLAIN, lo: M.OPEN.lo, rn: M.OPEN.rn }, "C 大調 I、IV、V、I 之上由和弦音組成的樸素旋律")}
      <p>這是同一段旋律加了裝飾後的樣子，就像圖中播放的那樣。紅色的音不在它們所對應的和弦之內：</p>
      ${grand(M.OPEN, `加了裝飾的旋律：${M.OPEN.ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ')}`, { bpm: 60 })}
      <p>${sh(M.OPEN.ncts[0].n)}提早到達，在它的和弦之前（<b>先現音</b>）；${sh(M.OPEN.ncts[1].n)}填補兩個和弦音之間的空隙（<b>經過音</b>）；${sh(M.OPEN.ncts[2].n)}延續到最後的主和弦並與之衝突，然後才安定下來（<b>${M.OPEN.ncts[2].fig} 掛留音</b>）。</p>
      <p>本章依進入與離開的方式為每一種常見的裝飾音命名，接著探討旋律的組成模式：<b>動機</b>及其變形，以及<b>旋律模進</b>與<b>和聲模進</b>。</p>`,
    cam: { target: [ST.open + 0.4, 1.9, 0], az: -4, el: 8, dist: 44 }, lit: 'open', look: { rhythm: 0 }, scene: 'open',
    fig: "一段旋律，三種裝飾",
  },
  {
    kicker: '6.1', title: "經過音", sub: "非和弦音；介於兩個和弦音之間的級進",
    body: `
      <p class="lede"><b>非和弦音</b>（或稱非和聲音）是與它同時響起的和弦之外的音。大多數依<b>進入</b>方式（從前一個音）、<b>解決</b>方式（到後一個音）以及在拍子中的位置來分類。</p>
      <p><b>經過音</b>（P）填補相隔三度的兩個不同和弦音之間的空間：級進進入，並<b>朝同一方向</b>級進離開。它可以上行或下行。</p>
      ${ex('pt')}
      <p>上面的 ${sh(n0('pt').n)} 落在拍子的後半，介於兩拍之間：它是<b>輕拍</b>的，也是最常見的一種。把它移到拍子上，也就是 ${n0('apt').chord} 和弦開始的位置，它就成為<b>重拍經過音</b>：不協和音與新和弦同時響起，並在半拍後解決進入和弦。</p>
      ${ex('apt')}
      <p>幾個相關的詞：<b>裝飾</b>或<b>華飾音</b>用來裝點一個音（<b>顫音</b>是把一個音與它上方的音快速交替）；<b>預備</b>是非和弦音之前的音，<b>解決</b>是它所移向的和弦音。</p>
      <p>要在樂譜中找出非和弦音，先說出和弦名稱，再把每個旋律音與它對照。和弦之外的音就是非和弦音；再從兩側的音為它命名。</p>`,
    cam: pair('pt', 'apt', 50), lit: 'pt', look: {}, scene: 'nct',
    fig: "輕拍與重拍的經過音",
  },
  {
    kicker: '6.1', title: "鄰音", sub: "級進離開，再級進回來",
    body: `
      <p class="lede"><b>鄰音</b>（N）級進離開一個和弦音，然後直接回到它：級進進入，<b>朝相反方向</b>級進離開，所以開始與結束在同一個音高。</p>
      <ul>
        <li><b>上鄰音</b>（UN）：在和弦音上方一個級進。這裡 ${sh(n0('nt').n)} 裝飾 ${sh(M.voice(M.G.nt.up)[0].notes[0])}。</li>
        <li><b>下鄰音</b>（LN）：在下方一個級進。這裡是 ${sh(M.G.nt.ncts[1].n)}。</li>
      </ul>
      ${ex('nt')}
      <p>上面兩者都是輕拍的（在拍子的後半），這是常態。<b>重拍鄰音</b>在拍子上響起，並在其後解決。</p>
      <p>在小調中，通往主音的下鄰音通常是升高的導音（A 小調中是 G♯ 而不是 G），在下方半音。</p>
      ${score({ clef: 'treble', key: 'G', time: '3/4', notes: "G4q A4e! G4e F#4e! G4e | B4q C5e! B4e A4q | G4h.", play: true, bpm: 80, label: "G 大調：G4 周圍的上鄰音與下鄰音，B4 周圍的上鄰音" })}
      <p>經過音與鄰音是你最常遇到的兩種，也是考試要求你在自己的低音線中寫出的僅有兩種。</p>`,
    cam: cam('nt', 30), lit: 'nt', look: {}, scene: 'nct',
    fig: "上鄰音與下鄰音",
  },
  {
    kicker: '6.2', title: "寫出經過音與鄰音", sub: "用八分音符讓聖詠風格的低音線活潑起來",
    body: `
      <p class="lede">在 18 世紀聖詠風格中作低音線時，骨架是四分音符，每拍一個和弦。少量的八分音符作為<b>輕拍經過音或鄰音</b>，能讓它流動起來。</p>
      <p>它們在三個地方聽起來最好：</p>
      <ul>
        <li>對著<b>持續的女高音</b>：一個女高音四分音符之下有兩個低音八分音符，一個聲部在動，另一個保持不動。</li>
        <li>與女高音成<b>平行三度或六度</b>（十度），兩個聲部一起經過。</li>
        <li>在<b>聲部交換</b>中：女高音與低音交換兩個和弦音（I<sup>6</sup> 到 I），各自以經過音填補三度。</li>
      </ul>
      ${grand(M.BASSLINE, "帶有經過音的低音線：先在持續的 E 之下，再與女高音聲部交換", { bpm: 72 })}
      <p>圖中，第 1 小節的低音在持續的女高音 ${sh(M.voice(M.BASSLINE.up)[0].notes[0])} 之下上行 ${M.voice(M.BASSLINE.lo).slice(0, 5).map(e => sh(e.notes[0])).join('–')}；第 2 小節的低音下行 ${M.voice(M.BASSLINE.lo).slice(5, 8).map(e => sh(e.notes[0])).join('–')}，而女高音上行 ${M.voice(M.BASSLINE.up).slice(2, 5).map(e => sh(e.notes[0])).join('–')}：這是聲部交換。</p>
      <p>平行十度：經過音一起移動，相隔十度。</p>
      ${grand({ up: "C5e B4e! A4q G4q G4q", lo: "A2e G2e! F2q E2q G2q", rn: [[0, 'vi'], [1, 'IV'], [2, 'I6'], [3, 'V']] }, "女高音與低音中成平行十度的經過音", { bpm: 72 })}
      <p>讓它們保持輕拍（不在拍子上），並檢查八分音符與女高音之間有沒有平行五度和八度，要把拍子上的音和經過音都算進去。</p>`,
    cam: { target: [ST.bass, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'bassline', look: {}, scene: 'bass',
    fig: "會經過的低音線",
  },
  {
    kicker: '6.3', title: "倚音與逸音", sub: "一次跳進與一次級進，順序相反",
    body: `
      <p class="lede">有兩種非和弦音結合了跳進與級進。哪一個先出現，就能區分它們。</p>
      <p><b>倚音</b>（APP）以<b>跳進</b>進入，並以<b>級進</b>解決，通常朝相反方向。它通常是重拍的：落在拍子上，與和弦相衝，並傾向它的解決音。</p>
      ${ex('app')}
      <p>這裡 ${sh(n0('app').n)} 在 ${n0('app').chord} 和弦之上跳進，並級進下行到 ${sh(M.voice(M.G.app.up)[2].notes[0])}。</p>
      <p><b>逸音</b>（ET，或 échappée）則相反：以<b>級進</b>進入，並以<b>跳進</b>離開，通常朝相反方向。它通常是輕拍的，是離開旋律線的一個小彈跳。</p>
      ${ex('et')}
      <p>這裡 ${sh(n0('et').n)} 從 ${sh(M.voice(M.G.et.up)[0].notes[0])} 級進上行，並跳進下行到 ${sh(M.voice(M.G.et.up)[2].notes[0])}，這是在終止式裝飾 ${deg(2)}–${deg(1)} 的常見方式。</p>
      <p>聽聽跳進的位置：是進入不協和音（倚音），還是離開它（逸音）。</p>`,
    cam: pair('app', 'et', 50), lit: 'app', look: {}, scene: 'nct',
    fig: "跳進而入，或跳進而出",
  },
  {
    kicker: '6.3', title: "先現音與持續音", sub: "提早到達；留在原處",
    body: `
      <p class="lede"><b>先現音</b>（ANT）提早奏出下一個和弦的某個音，就在該和弦到來之前。它（通常）以級進進入，並在和弦跟上時以<b>重複同一音高</b>離開。</p>
      ${ex('ant')}
      <p>${sh(n0('ant').n)}在 ${n0('ant').chord} 之上響起（此時它是不協和的），然後在主和弦到來時重複。先現音是輕拍的，在終止式中非常常見，往往落在主音上。</p>
      <p><b>持續音</b>（PED）是在上方和聲變化的同時持續（或重複）的一個音，其中有些和聲並不包含它。它在開始與結束時協和，中間則不協和。持續音最常出現在低音，落在主音或屬音上。</p>
      ${ex('ped')}
      <p>持續的 ${sh(M.PEDAL.n)} 屬於 I 和 IV（C 之上的 F A C），但與 ${M.PEDAL.against.join(' and ')} 衝突。位於上方聲部的持續音叫<b>倒置持續音</b>。</p>`,
    cam: pair('ant', 'ped', 50), lit: 'ant', look: {}, scene: 'nct',
    fig: "提早出現，並且持續",
  },
  {
    kicker: '6.3', title: "分辨非和弦音", sub: "進入、解決、重拍",
    body: `
      <p class="lede">本章的每一個非和弦音都能透過三個問題命名：它如何進入，如何離開，是否落在拍子上？</p>
      ${tbl(["非和弦音", "進入方式", "離開方式", 'usually'], [
        ["經過音（P）", 'step', "級進，同方向", "輕拍（也可能重拍）"],
        ["鄰音（UN、LN）", 'step', "級進，回到同一個音", 'unaccented'],
        ["倚音（APP）", 'leap', "級進，通常相反方向", 'accented'],
        ["逸音（ET）", 'step', "跳進，通常相反方向", 'unaccented'],
        ["先現音（ANT）", "級進（或跳進）", "同音", 'unaccented'],
        ["掛留音（SUS）", "同音（持續）", "向下級進", 'accented'],
        ["延留音（RET）", "同音（持續）", "向上級進", 'accented'],
        ["持續音（PED）", "同音（持續）", "同音", "持續經過數個和弦"],
      ])}
      <p>圖中把它們並排排列；每一個中，藍色弧線是進入與解決。在 C 大調中對著這些和弦：</p>
      ${tbl(['example', 'note', 'against', 'in', 'out', 'beat'], M.GALLERY.filter(g => !g.pedal).flatMap(g => M.G[g.key].ncts.map(n => [n.name, sh(n.n), n.chord, M.moveWord(n.in), M.moveWord(n.out), n.accented ? 'on' : 'off'])))}
      <p>考試時，先檢查和弦：和弦內的音不論怎麼移動都不是非和弦音。然後看兩側的音型，最後看拍子。</p>`,
    cam: { target: [ST.nct, 0.6, 0], az: -2, el: 6, dist: 88 }, lit: 'et', look: {}, scene: 'nct',
    fig: "九種裝飾音",
  },
  {
    kicker: '6.4', title: "掛留音", sub: "預備、掛留、解決；4–3、7–6、9–8、2–3",
    body: `
      <p class="lede"><b>掛留音</b>把一個音從一個和弦持續到下一個和弦，在新和弦中它是不協和的，然後它向下級進解決。不協和來自另一個聲部移動而這個聲部不動。</p>
      <ol>
        <li><b>預備</b>：這個音在第一個和弦中是協和音（和弦音）。</li>
        <li><b>掛留</b>：和弦改變時它被連結或持續；此時它是不協和音，落在強拍上。</li>
        <li><b>解決</b>：它下行一個級進，成為新和弦的和弦音。</li>
      </ol>
      <p>掛留音以低音之上的兩個音程數字命名：先是不協和音，再是它的解決。四種常見的是：</p>
      ${tbl(['suspension', "數字（預備、掛留、解決）", "被掛留的聲部"], M.SUS_TYPES.map(S => [S.fig, S.figs.join(', '), S.held === 'up' ? "上方聲部" : "低音"]))}
      ${SUS2('4–3')} ${SUS2('7–6')}
      ${SUS2('9–8')} ${SUS2('2–3')}
      <p>在 <b>2–3</b> 中，被掛留的是低音聲部：它保持不動，上方聲部移動而成二度，然後低音下行一個級進成三度。9–8 算作九度（不是二度），並解決到低音之上的八度；圖中依序轉過這四種。</p>`,
    cam: { target: [ST.sus, 2.4, 0], az: -3, el: 8, dist: 38 }, lit: 'suspension', look: {}, scene: 'sus',
    fig: "持續、衝突、解決",
  },
  {
    kicker: '6.4', title: "寫出掛留音", sub: "數字低音、四聲部、重新擊奏與連鎖",
    body: `
      <p class="lede">在數字低音或羅馬數字的和聲進行中，阿拉伯數字可以要求使用掛留音：低音音符之下的 <b>4–3</b> 表示它之上的四度移動到三度，也就是 4–3 掛留音。</p>
      ${score({ clef: 'bass', time: '4/4', notes: "C3h G2q G2q | C3w", under: ['', '4', '3', ''], play: true, bpm: 66, label: "數字低音：G 之下，先 4 再 3" })}
      <p>以四個聲部實現時，女高音在 I 上預備 C，在低音移到 G 時持續它，並在 V 上解決到 B：</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.SUS_SATB.S, stem: 'up' }, { notes: M.SUS_SATB.A, stem: 'down' }] }, { clef: 'bass', voices: [{ notes: M.SUS_SATB.T, stem: 'up' }, { notes: M.SUS_SATB.B, stem: 'down' }] }],
        time: '4/4', under: ['I', "V  4", '3', 'I'], play: true, bpm: 66, label: "四個聲部：I，V 帶有女高音的 4–3 掛留音，I" })}
      <p>寫的時候：</p>
      <ul>
        <li>把它預備為協和音，長度至少與掛留音相同，並放在較弱的拍子上。</li>
        <li>把掛留音放在較強的拍子上；<b>向下級進</b>解決。</li>
        <li>不要在其他聲部重複解決音（9–8 中的低音除外），這樣在掛留音解決之前就不會聽到它。</li>
      </ul>
      <p><b>重新擊奏的掛留音</b>是再次彈奏持續的音，而不是用連結線連結。它仍然是掛留音：同樣的預備、同樣的音高、同樣的解決。</p>
      ${grand({ up: M.CHAIN_REART, lo: M.CHAIN.lo, rn: M.CHAIN.rn }, "重新擊奏的 7–6 掛留音連鎖", { bpm: 72 })}
      <p>在<b>掛留音連鎖</b>中，每個解決成為下一個的預備。圖中在級進下行的低音之上連續播放三個 7–6 掛留音：${M.CHAIN.ncts.map(n => `${sh(n.n)} (${n.fig})`).join(', ')}。</p>`,
    cam: { target: [ST.chain, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "7–6 掛留音連鎖",
  },
  {
    kicker: '6.4', title: "延留音", sub: "向上解決的掛留音",
    body: `
      <p class="lede"><b>延留音</b>（RET），也稱<b>向上解決的掛留音</b>，與掛留音一樣預備並持續，但向上級進<b>解決</b>。</p>
      ${ex('ret')}
      <p>這裡導音 ${sh(n0('ret').n)} 從 V 持續到 I，是新低音之上的 ${n0('ret').fig.split('–')[0]} 度音，然後才上行到 ${sh(M.voice(M.G.ret.up)[2].notes[0])}：這是 ${n0('ret').fig} 延留音。圖中它位於 4–3 掛留音之下：同樣的三個步驟，最後一步方向相反。</p>
      <p>最常見的延留音正是這一種：導音在通往主音的路上被延遲（7–8），或者和弦的三音從下方被延遲（上方聲部的 2–3）。</p>
      ${listen(M.playOf(M.G.sus.up, M.G.sus.lo), { bpm: 66, text: "掛留音（向下解決）" })} ${listen(M.playOf(M.G.ret.up, M.G.ret.lo), { bpm: 66, text: "延留音（向上解決）" })}
      <p>在 AP 考試中，你要寫的是掛留音，而延留音只需辨認。</p>`,
    cam: pair('sus', 'ret', 48), lit: 'ret', look: {}, scene: 'nct',
    fig: "向下解決，向上解決",
  },
  {
    kicker: '6.5', title: "動機", sub: "重複、移位、反行、逆行",
    body: `
      <p class="lede"><b>動機</b>是一個簡短的旋律或節奏想法，在樂曲中反覆出現並被發展。樂句由動機構成；作曲家以稱為<b>動機</b>（或主題）<b>變形</b>的手法變化它們。</p>
      <p>圖中的動機：向上兩個級進，再往下一個跳進：</p>
      ${score({ clef: 'treble', time: '2/4', notes: M.MOTIVE, play: true, bpm: 80, label: "動機：C D E，下行到 G" })}
      <p>有些手法只改變音高；有些同時改變音高與節奏：</p>
      ${tbl(['procedure', "改變的是什麼", "動機變成"], M.PITCH_SET.map(k => [M.X[k].name, M.X[k].what, M.X[k].ns.map(x => sh(x.n)).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: M.PITCH_SET.map(k => M.X[k].tokens).join(' | '), under: M.PITCH_SET.flatMap(k => M.X[k].ns.map((_, i) => i ? '' : M.X[k].name.toLowerCase())), play: true, bpm: 80, label: "動機的重複、移位、反行與逆行" })}
      <p><b>重複</b>是逐字重現。<b>移位</b>把每個音移動相同的音程（這裡在調內；若立即重複，就成為模進，見 6.6）。<b>旋律反行</b>把每個音程上下顛倒：上行一個級進變成下行一個級進。<b>逆行</b>把動機倒著演奏，音高與節奏都倒過來。</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 0 }, scene: 'motive',
    fig: "變形的動機",
  },
  {
    kicker: '6.5', title: "節奏變形", sub: "擴大、縮小、分裂、延伸",
    body: `
      <p class="lede">有兩種手法只改變節奏。<b>擴大</b>拉長每個時值，通常加倍；<b>縮小</b>縮短每個時值，通常減半。音高不變。</p>
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.augmentation.tokens} | ${M.X.diminution.tokens} rq`, play: true, bpm: 80, label: "動機的擴大，然後是縮小" })}
      <p>另外兩種改變它的長度。<b>分裂</b>取動機的一部分（片段）單獨發展，常常重複它；<b>延伸</b>藉由加入音符來拉長動機，通常在結尾。</p>
      ${tbl(['procedure', "改變的是什麼", "動機變成"], M.RHYTHM_SET.map(k => [M.X[k].name, M.X[k].what, M.voice(M.X[k].tokens).map(e => `${sh(e.notes[0])}<sub>${e.d}</sub>`).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.fragmentation.tokens} | ${M.X.extension.tokens}`, play: true, bpm: 80, label: "動機的分裂，然後是延伸" })}
      <p>上面的時值：<sub>s</sub> 十六分音符，<sub>e</sub> 八分音符，<sub>q</sub> 四分音符，<sub>h</sub> 二分音符。考試時你會聽到或看到一個動機和後面的一段樂句，並說出手法名稱。先檢查音高（相同、移動、上下顛倒、倒著走），再檢查節奏（較長、較短），最後檢查長度（截短、加長）。</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 1 }, scene: 'motive',
    fig: "較長、較短、截短、延伸",
  },
  {
    kicker: '6.6', title: "旋律模進", sub: "一個片段在另一個音高層次上重複",
    body: `
      <p class="lede"><b>旋律模進</b>是一個旋律片段，緊接著它的一次或多次移位。移位的音程通常保持不變：下行一個級進的模進會繼續下行一個級進。</p>
      ${score({ clef: 'treble', time: '3/4', notes: M.SEQ_ALL, under: [...M.SEQ.flatMap((_, k) => M.voice(M.SEQ_SEG).map((e, i) => i ? '' : `${k + 1}`)), '', '', ''], play: true, bpm: 96, label: "一個片段 G F E C，然後同樣的片段低一個級進出現兩次，最後是終止式" })}
      <p>這裡片段 ${M.voice(M.SEQ[0]).map(e => sh(e.notes[0])).join(' ')} 之後是 ${M.SEQ.slice(1).map(s => M.voice(s).map(e => sh(e.notes[0])).join(' ')).join(', then ')}：每次陳述都低一個級進。</p>
      <ul>
        <li>模進通常有兩三次陳述，很少更多：再多就開始聽起來機械。</li>
        <li>在調內，音程會依音階調整（<b>自然音</b>或調性模進：大三度可能變成小三度）。如果每個音程連同臨時記號都完全保留，就是<b>實</b>模進。</li>
        <li>模進不是重複：片段必須移到新的音高層次。</li>
      </ul>
      <p>旋律模進常常建立在和聲模進之上，見下一頁。</p>`,
    cam: { target: [ST.mseq, 1.6, 0], az: -3, el: 6, dist: 54 }, lit: 'mseq', look: {}, scene: 'mseq',
    fig: "低一個級進，兩次",
  },
  {
    kicker: '6.7', title: "和聲模進", sub: "和弦模式在另一個音高層次上重複；五度下行",
    body: `
      <p class="lede"><b>和聲模進</b>是一段和弦，緊接著它的一次或多次移位，同樣通常以固定的音程。</p>
      <p>最常見的是<b>五度下行模進</b>（循環進行）：每個根音下行五度（或上行四度）到下一個。在 C 大調中，I–IV 這一對向下移動一個級進，共三次：</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: hv(0), stem: 'up' }, { notes: hv(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: hv(2), stem: 'up' }, { notes: hv(3), stem: 'down' }] }],
        time: '2/2', under: M.HSEQ_RN, play: true, bpm: 88, label: `五度下行模進：${M.HSEQ_RN.join(' ')}` })}
      <p>根音：${M.HSEQ.map(c => sh(M.rootOf(c))).join(' → ')}。前兩個和弦的模式，連同各聲部，每次低一個級進重複。</p>
      <p>在模進之中，這個模式會壓過一些慣常的做法：這裡 vii° 處於原位，嚴格的聲部配置加倍了它的根音，也就是導音。兩者都被接受，因為模進的邏輯引領著耳朵。</p>
      <p>其他和聲模進把模式上移一個級進（例如交替原位與第一轉位，即上行 5–6），或下移一個三度。注意聽一個短的和弦模式不斷地在高一級或低一級重新開始；女高音常常同時形成旋律模進。</p>`,
    cam: { target: [ST.hseq + 0.6, 1.2, 0], az: -3, el: 6, dist: 56 }, lit: 'hseq', look: {}, scene: 'hseq',
    fig: "五度下行",
  },
];

const nfacts = k => () => { const n = n0(k); return [['note', T.show(n.n)], ['against', `${n.chord} (${M.chordTones(n.chord).map(sh).join(' ')})`], ['approached', M.moveWord(n.in)], ['left', M.moveWord(n.out)], ['beat', n.accented ? "在拍子上（重拍）" : "在拍子之間（輕拍）"], ...n.fig ? [['figures', n.fig]] : []]; };
export const PLATES = {
  open: { text: "由和弦音組成並加了裝飾的旋律：每個紅色的音都與一個它不屬於的和弦同時響起，並依它如何到達與離開來命名。", facts: () => M.OPEN.ncts.map(n => [T.show(n.n), `${n.name}${n.fig ? ` ${n.fig}` : ''}, ${how(n)}`]) },
  pt: { text: "經過音填補兩個和弦音之間的三度：級進進入，朝同一方向繼續級進。在拍子之間時是輕拍的。", facts: nfacts('pt') },
  apt: { text: "重拍經過音落在拍子上，與新和弦同時響起，然後才級進進入它。", facts: nfacts('apt') },
  nt: { text: "鄰音離開和弦音級進走開，再直接回來：在它上方（上鄰音）或下方（下鄰音）。", facts: () => M.G.nt.ncts.map(n => [n.name, `${T.show(n.n)}, ${how(n)}`]) },
  app: { text: "倚音在拍子上跳進不協和音，並以級進解決，通常朝相反方向。", facts: nfacts('app') },
  et: { text: "逸音離開和弦音級進走開，不在拍子上，然後朝另一方向跳進到下一個和弦。", facts: nfacts('et') },
  sus: { text: "掛留音：作為和弦音預備，在低音改變時持續（此時不協和），向下級進解決。", facts: nfacts('sus') },
  ant: { text: "先現音提早奏出下一個和弦的音；和弦到來時，這個音再重複一次。", facts: nfacts('ant') },
  ped: { text: "持續音：一個音在變化的和聲之下持續。它屬於上方的某些和弦，並與其他和弦衝突。", facts: () => [['held', T.show(M.PEDAL.n)], ["上方的和弦", M.G.ped.rn.map(([, r]) => r).join(' – ')], ["與之不協和", M.PEDAL.against.join(', ')]] },
  ret: { text: "延留音是向上解決的掛留音：這裡是導音持續到主和弦之中。", facts: nfacts('ret') },
  bassline: { text: "四分音符被八分音符經過音活潑化：第 1 小節在持續的女高音之下，第 2 小節是聲部交換。", facts: () => [["低音經過音", M.BASSLINE.loN.map(n => T.show(n.n)).join(', ')], ["女高音經過音", M.BASSLINE.upN.map(n => T.show(n.n)).join(', ')], ['all', "輕拍，級進–級進"]] },
  susstaff: { text: "掛留音以低音為參照來量度：數字是低音之上的音程，複音程要化簡（9–8 中的 9 除外）。", facts: () => [["上方譜表", 'treble'], ["下方譜表", 'bass']] },
  suspension: { text: "預備（協和音）、掛留（持續的音，此時與新低音不協和）、解決（下行一個級進）。圖中輪流轉過四種。", facts: s => { const a = M.susAt(s); return [['type', a.T.fig], ['now', M.PHASE[a.ph]], ['figures', a.T.figs.join(', ')], ["被持續的聲部", a.T.held === 'up' ? 'upper' : 'bass']]; } },
  chain: { text: "掛留音連鎖：每個解決音持續下去，成為下一個預備，位於級進下行的低音之上。", facts: () => M.CHAIN.ncts.map(n => [T.show(n.n), `${n.fig} over ${n.chord}`]) },
  motive: { text: "動機：一個反覆出現並被發展的簡短想法。向上兩個級進，然後往下一個六度跳進。", facts: () => [['notes', M.voice(M.MOTIVE).map(e => T.show(e.notes[0])).join(' ')], ['rhythm', "八分、八分、四分、四分"]] },
  transformed: { text: "變形的動機。每個音從它在動機中的位置，滑向手法讓它到達的位置。", facts: s => { const a = M.motiveAt(s, false); return [['procedure', a.x.name], ["改變的是什麼", a.x.what], ['notes', a.x.ns.map(x => T.show(x.n)).join(' ')]]; } },
  mseq: { text: "旋律模進：先是片段，然後是低一個級進的同樣片段，接著再一次。", facts: s => { const a = M.seqAt(s); return [['statement', a.k < M.SEQ.length ? `${a.k + 1} of ${M.SEQ.length}` : 'cadence'], ['interval', "每次下行一個級進"]]; } },
  statements: { text: "同一個片段的三次陳述，每次低一個自然音級進。", facts: () => M.SEQ.map((s, k) => [`statement ${k + 1}`, M.voice(s).map(e => sh(e.notes[0])).join(' ')]) },
  hseq: { text: "五度下行模進：I–IV 這一對及其向下一個級進的移位。", facts: s => { const a = M.hseqAt(s), k = Math.min(a.k, M.HSEQ.length - 1); return [['chord', M.HSEQ_RN[k]], ['root', sh(M.rootOf(M.HSEQ[k]))], ['pair', `4 個中的 ${Math.floor(k / 2) + 1} 個`]]; } },
  roots: { text: "根音輪流下行五度、上行四度，所以每個和弦的根音都比下一個的根音高五度。", facts: () => [['roots', M.HSEQ.map(c => sh(M.rootOf(c))).join(' ')]] },
};
