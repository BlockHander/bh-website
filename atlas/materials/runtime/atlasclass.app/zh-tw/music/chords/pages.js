// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Chords, numerals and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T, sh } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ch = (ns, d = 'w') => `[${ns.join(' ')}]${d}`;
const names = ns => ns.map(n => sh(n)).join(' ');
// a Roman numeral for reading: 'V65' → V⁶₅, 'viio7' → vii°⁷
export const rn = num => { const m = /^(.*?)(7|65|43|42|64|6)?$/.exec(num), base = m[1].replace(/o/g, '°'), f = T.figParts(m[2] ?? '');
  return base + (f.length === 2 ? `<sup>${f[0]}</sup><sub>${f[1]}</sub>` : f.length ? `<sup>${f[0]}</sup>` : ''); };
const QN = T.QUALITY_NAMES;
const fig = f => f.join('/');

// the examples the pages play
const G7 = M.STACK, CTRI = T.chord('C4', 'M');
const INV = M.positions(M.INV_TRIAD), INV_NUM = ['i', 'i6', 'i64'];             // E minor as i in E minor
const SEVPOS = M.sevPos;
const DIM43 = { bass: 'F3', q: 'ø7', inv: 2 };                                // spell: a half-diminished 4/3 chord over F
const DIM43_ROOT = T.transpose(DIM43.bass, '-d5'), DIM43_NOTES = T.chord(DIM43_ROOT, DIM43.q);   // F is the fifth: root a d5 below
const DIM43_NUM = T.analyze('C', [DIM43.bass, ...DIM43_NOTES.filter(n => T.name(n) !== T.name(DIM43.bass)).map(n => T.transpose(n, 'P8'))]);

export const PAGES = [
  {
    kicker: "第 3 章", title: "三和弦與七和弦", sub: "和弦性質、羅馬數字、轉位與數字低音",
    body: `
      <p class="lede">和弦是同時響起的三個或更多音高。在本課程所學的音樂中，和弦由三度疊成，四個記號便能說明任何一個和弦：它的根音、性質、在調中的級數，以及哪個音在低音。</p>
      <p>圖中播放 C 大調的四個和弦。每個和弦都是五線譜上的一疊音（每個音是上一個音之上的下一條線或下一個間），也是鍵盤上的一組琴鍵，根音為紅色。</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${ch(M.OPEN[0].notes, 'h')} ${ch(M.OPEN[1].notes, 'h')} | ${ch(M.OPEN[2].notes, 'h')} ${ch(M.OPEN[3].notes, 'h')} | ${ch(M.OPEN[0].notes)}`, under: [...M.OPEN_PROG, 'I'], play: true, bpm: 72, label: "C 大調中的 I、vi、IV、V7 和 I，以疊起的全音符與二分音符呈現，並標有羅馬數字" })}
      <p>本章用三種方式為和弦命名。<b>性質</b>（大、小、減、增；七和弦有五種）描述疊起來的各個音程。<b>羅馬數字</b>標示根音的級數，並以大小寫與符號表示性質。<b>阿拉伯數字</b>源自巴洛克時期稱為數字低音的速記法，標示哪個和弦成員在低音。</p>
      <p>考試三者都會考，包括記譜與聽辨：選擇題約有一半是聽力題，和聲聽寫與數字低音題則要用羅馬數字和數字作答。</p>`,
    cam: { target: [ST.open + 0.2, 1.4, 0], az: -4, el: 18, dist: 56 }, lit: 'progression', look: {}, scene: 'open',
    fig: "四個和弦，以三度疊成",
  },
  {
    kicker: '3.1', title: "和弦是什麼", sub: "疊起的三度；根音、三音、五音與七音",
    body: `
      <p class="lede"><b>和弦</b>是同時發聲的三個或更多音高。這個詞也包括先後聽到、但耳朵會把它們聽成一體的音高，最常見的是<b>琶音</b>（一次彈一個音的和弦）。</p>
      <p>西方音樂使用兩種基本和弦，兩者都由<b>疊起的三度</b>構成：也就是五線譜上相鄰的線，或相鄰的間上的音。</p>
      <ul>
        <li><b>三和弦</b>有三個不同的音高：一個三度再加一個三度。</li>
        <li><b>七和弦</b>有四個：再往上多疊一個三度。</li>
      </ul>
      <p>這樣疊起來之後，每個<b>和弦成員</b>都有名稱。最下面的音是和弦的建構基礎，叫<b>根音</b>；根音之上依次是<b>三音</b>、<b>五音</b>，七和弦中還有<b>七音</b>，名稱取自它們與根音的音程。圖中，${names(G7)}從${sh(G7[0])}往上疊起：${M.STACK_IVL.slice(1).map((iv, i) => `${M.ROLES[i + 1]} ${sh(G7[i + 1])} 是它之上的${iv.long}`).join(', ')}。</p>
      ${score({ clef: 'treble', notes: `${CTRI.map(n => n + 'q').join(' ')} ${ch(CTRI, 'h')} | ${G7.map(n => n + 'q').join(' ')} ${ch(G7)}`, under: ['root', 'third', 'fifth', 'triad', 'root', 'third', 'fifth', 'seventh', "七和弦"], play: true, bpm: 88, label: "C 大三和弦與 G 七和弦，各自先分解成琶音，再同時奏出" })}
      <p>無論和弦怎樣展開或重新排列，成員的名稱都跟著音走：${sh(G7[0])}在任何八度、任何聲部，都是這個和弦的根音。重複的音（同一個字母出現兩次）不會增加成員。</p>`,
    cam: { target: [ST.stack + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'members', look: {}, scene: 'stack',
    fig: "根音、三音、五音、七音",
  },
  {
    kicker: '3.1', title: "三和弦的性質", sub: "大、小、減、增",
    body: `
      <p class="lede">三和弦的兩個三度各自可以是大三度（四個半音）或小三度（三個半音）。這四種組合就是三和弦的四種<b>性質</b>，每一種都有自己的聲音。</p>
      ${tbl(['quality', 'symbol', "下方三度", "上方三度", 'fifth', "以 C 為根音"], M.TRIADS.map(t => [t.name, { M: 'M', m: 'm', d: "d 或 °", A: "A 或 +" }[t.q], t.thirds[0].name, t.thirds[1].name, t.fifth.name, names(t.notes)]))}
      <p>大三和弦與小三和弦有相同的純五度，差別在三音：大三和弦下方是大三度，小三和弦下方是小三度。減三和弦疊的是兩個小三度，所以它的五度是減五度；增三和弦疊的是兩個大三度，所以它的五度是增五度。圖中根音一直保持在 C，只改變三度，三度在五線譜旁以方塊的長短呈現。</p>
      ${score({ clef: 'treble', notes: M.TRIADS.map(t => ch(t.notes, 'h')).join(' '), under: M.TRIADS.map(t => t.name), play: true, bpm: 60, label: "以 C 為根音的大三和弦、小三和弦、減三和弦與增三和弦" })}
      <p>用耳朵聽：大三和弦明亮而穩定；小三和弦較暗，但仍然穩定；減三和弦因為不協和的五度而緊張；增三和弦則不安定，像是可以往好幾個方向走。</p>
      <p>樂譜和弦記號以根音的字母加上性質的縮寫來稱呼三和弦：${M.TRIADS.map(t => `<b>${M.leadSym('C', t.q)}</b>（C ${t.name}）`).join(', ')}。減三和弦也寫成 C°，增三和弦寫成 Caug。</p>
      ${listen(M.TRIADS.map(t => ch(t.notes, 'h')).reverse().join(' '), { bpm: 60, text: "同樣四個，順序顛倒" })}`,
    cam: { target: [ST.quality - 1.0, 1.2, 0], az: -4, el: 16, dist: 50 }, lit: 'thirds', look: {}, scene: 'quality',
    fig: "兩個三度，四種性質",
  },
  {
    kicker: '3.2', title: "大調中的自然三和弦", sub: "每個音階級數上都有一個三和弦；羅馬數字",
    body: `
      <p class="lede">在調的音階每一級上建構的三和弦，若只使用該調的音，就是<b>自然音</b>三和弦。一個調有七個自然音三和弦，<b>羅馬數字</b>依根音的級數為它們命名。</p>
      <p>大小寫表示性質：<b>大寫</b>是大三和弦，<b>小寫</b>是小三和弦；小寫加 ° 是減三和弦，大寫加 + 是增三和弦。每個大調的模式都一樣：</p>
      ${tbl(['degree', ...M.MAJOR.map(c => deg(c.d))], [['triad', ...M.MAJOR.map(c => rn(c.num))], ['quality', ...M.MAJOR.map(c => c.q)], ["在 D 大調中", ...M.MAJOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MAJ_KEY, notes: M.MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MAJOR.map(c => c.num), play: true, bpm: 80, label: "D 大調的七個自然音三和弦及其羅馬數字" })}
      <p>三個大三和弦（I、IV、V），三個小三和弦（ii、iii、vi），一個減三和弦（vii°）。性質取決於音階中半音的位置，而不是調：C 大調只用白鍵，也得到相同的模式。</p>
      <p>和弦也依根音的音階級數命名：<b>主和弦</b>（I）、<b>上主和弦</b>（ii）、<b>中音和弦</b>（iii）、<b>下屬和弦</b>（IV）、<b>屬和弦</b>（V）、<b>下中音和弦</b>（vi）和<b>導音三和弦</b>（vii°）。</p>`,
    cam: { target: [ST.major - 0.2, 1.6, 0], az: -3, el: 16, dist: 62 }, lit: 'majorTriads', look: {}, scene: 'major',
    fig: "D 大調的三和弦",
  },
  {
    kicker: '3.2', title: "小調中的自然音三和弦", sub: "升高的導音使 V 成為大三和弦、vii° 成為減三和弦",
    body: `
      <p class="lede">小調使用不只一種音階形式。${deg(5)}和${deg(7)}上的和弦通常採用和聲小調<b>升高的導音</b>；其餘的和弦來自自然小調。</p>
      ${tbl(['degree', ...M.MINOR.map(c => deg(c.d))], [['triad', ...M.MINOR.map(c => rn(c.num))], ['quality', ...M.MINOR.map(c => c.q)], ["在 D 小調中", ...M.MINOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MIN_KEY, notes: M.MINOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MINOR.map(c => c.num), play: true, bpm: 80, label: "D 小調的七個自然音三和弦，V 和 vii 減三和弦中帶有 C 升記號" })}
      <p>在 D 小調中，導音是 ${sh(M.LT_MINOR)}；它不在調號裡，所以寫成臨時記號。它使屬和弦成為<b>大</b>三和弦（${names(T.roman(M.MIN_KEY, 'V').notes)}），因此像大調中的 V 一樣被拉向主和弦；${deg(7)}上的三和弦則成為<b>減</b>三和弦（${names(T.roman(M.MIN_KEY, 'viio').notes)}），也就是導音三和弦。</p>
      <p>沒有升高的音時，自然小調在下主音 ${sh(M.SUBTONIC)} 上給出小三和弦 <b>v</b>（${names(M.NATURAL_V.notes)}）和大三和弦 <b>VII</b>（${names(M.NATURAL_VII.notes)}）。兩者都會出現，但較少見：小調的 v 沒有導音，VII 通常走向 III。</p>
      ${listen(`${ch(M.NATURAL_V.notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'V').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')}`, { bpm: 72, text: "v–i，然後 V–i" })}
      <p>中音和弦保持大三和弦（III），因為它通常使用自然的 ${deg(7)}；若用升高的音，就成了增三和弦（${names(M.III_AUG)}），這很少見。所以小調的三和弦是：i、ii°、III、iv、V、VI、vii°。</p>`,
    cam: { target: [ST.minor - 0.2, 1.8, 0], az: -3, el: 16, dist: 62 }, lit: 'minorTriads', look: {}, scene: 'minor',
    fig: "D 小調的三和弦",
  },
  {
    kicker: '3.3', title: "轉位", sub: "原位、第一轉位、第二轉位",
    body: `
      <p class="lede">和弦的音可以用任何順序和間距排列。重要的是<b>低音</b>，也就是最低的音：它決定和弦的<b>位置</b>。</p>
      <ul>
        <li><b>原位</b>：根音在低音。</li>
        <li><b>第一轉位</b>：三音在低音。</li>
        <li><b>第二轉位</b>：五音在低音。</li>
      </ul>
      <p>圖中把最低音升高一個八度，使 E 小三和弦轉位：${INV.map((p, i) => `${p.slice().sort((a, b) => T.midi(a) - T.midi(b)).map(sh).join('–')} (${M.INV_NAMES[i]})`).join(', then ')}。每次都是同一個和弦，E 小調；只有低音改變。</p>
      ${score({ clef: 'treble', notes: INV.map(p => ch(p, 'h')).join(' '), under: INV_NUM, play: true, bpm: 72, label: "原位、第一轉位與第二轉位的 E 小三和弦" })}
      <p>只有低音算數。上方的音可以是任何順序或八度，和弦的位置不變：</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B4', 'E5'], 'h')} ${ch(['E4', 'B4', 'G5'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "G2h G3h" }] }], under: ['i6', 'i6'], play: true, bpm: 72, label: "以 G 為低音的 E 小和弦，兩種排列方式：都是第一轉位" })}
      <p>轉位聽起來比原位輕盈，而第二轉位是其中最不穩定的。要判斷位置，先把和弦以三度拼出來找到根音，再看哪個成員最低。</p>`,
    cam: { target: [ST.inversion + 0.4, 1.6, 0], az: -4, el: 18, dist: 46 }, lit: 'inv', look: {}, scene: 'inversion',
    fig: "一個三和弦，三種低音",
  },
  {
    kicker: '3.3', title: "數字低音", sub: "阿拉伯數字：低音之上的音程",
    body: `
      <p class="lede">巴洛克作曲家只寫出一條低音線，下面標上數字，由鍵盤演奏者填上和弦。這些數字，也就是<b>數字低音記號</b>，是低音之上的音程；我們今天仍用它們來標示轉位。</p>
      <p>每個數字都依字母計算從低音往上到某個和弦成員的音程。八度不重要：十度算 3，十二度算 5（任何等同的八度都可以）。圖中，三個音 ${names(M.FIG_UP)} 保持不動而低音移動，它們在低音之上的音程就成為數字：</p>
      ${tbl(['bass', ...M.FIG_UP.map(n => `往上到 ${sh(n)}`), 'figure', 'position'], M.FIGS.map((f, i) => [sh(f.bass), ...f.each.map(e => `${e.iv.name} → ${e.fig}`), fig(f.figs), M.INV_NAMES[i]]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FIG_BASS.map(() => ch(M.FIG_UP, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.FIG_BASS.map(b => b + 'h').join(' ') }] }], under: M.FIGS.map(f => fig(f.figs)), play: true, bpm: 66, label: "G 低音之上的 D、G 和 B，接著 B 低音，再接著 D 低音：數字為 5/3、6/3 和 6/4" })}
      <p>完整的數字會縮短為必要的部分，寫在羅馬數字之後：</p>
      ${tbl(['position', "完整數字", 'written', "G 調中的 G 大調"], [["原位", '5/3', 'none', rn('I')], ["第一轉位", '6/3', '6', rn('I6')], ["第二轉位", '6/4', '6/4', rn('I64')]])}
      <p>所以一個羅馬數字就帶有全部資訊：C 大調中的 V<sup>6</sup> 是 G 大三和弦（V），其三音 B 在低音。羅馬數字和數字合起來，說明了根音的級數、性質與低音音名。</p>`,
    cam: { target: [ST.figures - 1.0, 0.8, 0], az: -3, el: 8, dist: 40 }, lit: 'figs', look: {}, scene: 'figures',
    fig: "低音之上的音程",
  },
  {
    kicker: '3.3', title: "實現數字低音", sub: "數字中的臨時記號；樂譜和弦記號",
    body: `
      <p class="lede"><b>實現</b>數字低音，就是建構它所暗示的每一個和弦：把數字讀成每個低音之上的音程，依調性拼寫，並為和弦標上羅馬數字。</p>
      <p>有兩種記號會使音與調號不同：</p>
      <ul>
        <li>帶有<b>斜線</b>或<b>加號</b>的數字（6+）把那個音升高半音。</li>
        <li><b>單獨的臨時記號</b>、沒有數字，作用於低音之上的<b>三音</b>：A 之下的 ♯ 表示 C♯。</li>
      </ul>
      <p>圖中把這條 D 小調（一個降記號）的低音線逐和弦實現出來：</p>
      ${score({ clef: 'bass', key: M.REAL_KEY, notes: M.REAL.map(c => c.bass + 'h').join(' '), under: M.REAL.map(c => c.fig === '' ? '' : c.fig), play: true, bpm: 80, label: "D 小調的數字低音：D、帶升高 6 的 E、帶 6 的 F、G、帶升記號的 A、D" })}
      ${tbl(['bass', 'figure', 'means', 'chord', 'numeral'], M.REAL.map(c => [sh(c.bass), c.fig || "無（5/3）", c.fig === '6+' ? "一個 3 度與一個升高的 6 度" : c.fig === '♯' ? "一個升高的 3 度與一個 5 度" : c.fig === '6' ? "一個 3 度與一個 6 度" : "一個 3 度與一個 5 度", names(c.pcs.map(n => n + '4')), rn(c.num)]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.REAL.map(c => ch(c.up, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.REAL.map(c => c.bass + 'h').join(' ') }] }], key: M.REAL_KEY, under: M.REAL.map(c => c.num), over: M.REAL.map(c => c.sym), play: true, bpm: 80, label: "D 小調中的實現：i、vii 減 6、i6、iv、V、i，上方標有樂譜和弦記號" })}
      <p>升高的音是導音 ${sh(M.LT_MINOR)}：數字補上了和聲小調所需、而調號沒有的音。</p>
      <p><b>樂譜和弦記號</b>印在流行音樂與爵士樂的旋律上方，以根音的字母和性質為和弦命名，與調性無關：Dm 是 D 小和弦，A 是 A 大和弦。當低音不是根音時，用斜線加上低音：Dm/F 是 F 上的 D 小三和弦，與 D 小調中的 i<sup>6</sup> 是同一個和弦。</p>`,
    cam: { target: [ST.realize + 0.2, 0.8, 0], az: -2, el: 6, dist: 60 }, lit: 'realization', look: {}, scene: 'realize',
    fig: "實現的數字低音",
  },
  {
    kicker: '3.4', title: "七和弦的性質", sub: "大七、屬七、小七、半減七與全減七和弦",
    body: `
      <p class="lede">七和弦是在三和弦上再疊一個三度，即根音之上的七度。它的性質取決於兩件事：三和弦的性質，以及七度的大小。</p>
      ${tbl(['name', 'symbol', 'triad', 'seventh', "以 E 為根音"], M.SEVENTHS.map(c => [c.name, `${M.SEV_ABBR[c.q]}`, QN[c.triad], c.seventh.name, names(c.notes)]))}
      <p>兩個字的名稱也這樣讀：第一個字是三和弦，第二個字是七度。<b>大大</b>（MM7 或 M7）：大三和弦加大七度。<b>大小</b>（Mm7）：大三和弦加小七度，建在 ${deg(5)} 上並具屬功能時稱為<b>屬七和弦</b>。<b>小小</b>（mm7 或 m7）。<b>半減</b>（ø7，減小）：減三和弦加小七度。<b>全減</b>（°7，減減）：減三和弦加減七度，疊起三個小三度。</p>
      ${score({ clef: 'treble', notes: M.SEVENTHS.map(c => ch(c.notes, 'h')).join(' '), under: M.SEVENTHS.map(c => M.SEV_ABBR[c.q]), play: true, bpm: 60, label: "E 上的五種七和弦性質" })}
      <p>用耳朵聽，先聽七度：大七度是比八度低半音的尖銳而緊貼的不協和音，小七度則較柔和。然後再聽下面的三和弦。由相等的小三度疊成的全減七和弦，是其中最緊張也最對稱的。</p>`,
    cam: { target: [ST.sevenths - 1.0, 1.0, 0], az: -4, el: 16, dist: 52 }, lit: 'thirds7', look: {}, scene: 'sevenths',
    fig: "三個三度，五種性質",
  },
  {
    kicker: '3.4', title: "自然音七和弦", sub: "屬七和弦；作為不協和音的七音",
    body: `
      <p class="lede">在音階的每一級上建立七和弦，就得到該調的自然音七和弦。它們的命名與三和弦相同，在羅馬數字後加上 7。</p>
      ${tbl(['', ...[1, 2, 3, 4, 5, 6, 7].map(deg)], [['major', ...M.SEV_MAJOR.map(c => rn(c.num))], ['quality', ...M.SEV_MAJOR.map(c => M.SEV_ABBR[c.q])], ['minor', ...M.SEV_MINOR.map(c => rn(c.num))], ['quality', ...M.SEV_MINOR.map(c => M.SEV_ABBR[c.q])]])}
      ${score({ clef: 'treble', notes: M.SEV_MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.SEV_MAJOR.map(c => c.num), play: true, bpm: 72, label: "C 大調的自然音七和弦" })}
      <p>無論大調或小調（採用升高的導音），${deg(5)}上的和弦都是大小七和弦：<b>屬七和弦</b>，V<sup>7</sup>。導音七和弦在大調中是半減七和弦（vii<sup>ø7</sup>），在小調中是全減七和弦（vii<sup>°7</sup>）。上主音七和弦在大調中是小七和弦（ii<sup>7</sup>），在小調中是半減七和弦（ii<sup>ø7</sup>）。</p>
      <p>根音之上的七度是不協和音，所以和弦七音是<b>和弦內的不協和音</b>：這個成員有著自然的<b>解決</b>傾向，通常是下行級進。在 C 大調的 V<sup>7</sup>–I（見圖）中，七音 ${sh(M.RES_SEVENTH)} 下行到 ${sh(T.transpose(M.RES_SEVENTH, '-m2'))}，而導音 ${sh(M.RES_LT)} 上行到 C。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(M.RES_FROM.up, 'h')} ${ch(M.RES_TO.up, 'h')}` }] }, { clef: 'bass', voices: [{ notes: `${M.RES_FROM.bass}h ${M.RES_TO.bass}h` }] }], under: ['V7', 'I'], play: true, bpm: 60, label: "C 大調的 V7 到 I：F 下行到 E，B 上行到 C" })}`,
    cam: { target: [ST.resolve - 1.0, 0.6, 0], az: -3, el: 8, dist: 38 }, lit: 'chordal7', look: {}, scene: 'resolve',
    fig: "七音下行",
  },
  {
    kicker: '3.5', title: "七和弦的轉位與數字", sub: '7, 6/5, 4/3, 4/2',
    body: `
      <p class="lede">七和弦有四個成員，所以比三和弦多一個位置：<b>第三轉位</b>，七音在低音。</p>
      ${tbl(['bass', 'position', "完整數字", 'written', "C 調中的 G7"], SEVPOS.map((p, i) => [M.ROLES[i], M.INV_NAMES[i], ['7/5/3', '6/5/3', '6/4/3', '6/4/2'][i], T.figParts(T.SEVENTH_FIGS[i]).join('/'), rn(M.SEV_INV_NUMS[i])]))}
      <p>寫出的數字保留可以確定根音和七音位置的音程。第一轉位中，七音是低音之上的 <b>5</b>，根音是 <b>6</b>；第二轉位中，七音是 <b>3</b>，根音是 <b>4</b>；第三轉位中，根音是低音之上的 <b>2</b>（也就是七音本身），三音是 <b>4</b>。</p>
      ${score({ clef: 'bass', notes: SEVPOS.map(p => ch(p, 'h')).join(' '), under: M.SEV_INV_NUMS, play: true, bpm: 66, label: "低音譜表上原位、第一、第二與第三轉位的 G7" })}
      <p>圖中讓 G7 走過它的四個位置，低音為紅色。請注意每個轉位中都出現的二度（F 對 G）：七度顛倒過來就是二度。</p>
      <p>因為七音必須下行，V<sup>4</sup><sub>2</sub>（七音在低音）解決到 I<sup>6</sup>，低音下行到主三和弦的三音：</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'G4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F2h E2h" }] }], under: ['V42', 'I6'], play: true, bpm: 60, label: "C 調中 V4/2 解決到 I6：低音的 F 下行到 E" })}`,
    cam: { target: [ST.seventhinv + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'sevInv', look: {}, scene: 'seventhinv',
    fig: "G7，四種低音",
  },
  {
    kicker: '3.5', title: "為任何和弦命名", sub: "根音、性質、級數與低音，在紙上和用耳朵",
    body: `
      <p class="lede">本章的每個標記都回答同樣的問題：根音是什麼，性質是什麼，根音在調的哪一級，以及哪個成員在低音？</p>
      <p>從音到標記：</p>
      <ol>
        <li>把這些音重新排成疊起的三度（音名相隔一條線或一個間）。疊起來的最底下就是<b>根音</b>。</li>
        <li>量出各個三度（和七度），判定<b>性質</b>。</li>
        <li>找出根音在調中的級數，得到<b>羅馬數字</b>，並依性質決定大小寫。</li>
        <li>看哪個成員最低，得到<b>數字</b>。</li>
      </ol>
      <p>從標記到音則反過來做。在 ${sh(DIM43.bass)} 之上的 4/3 位置半減七和弦：4/3 的低音是五音，所以根音在它下方一個減五度，也就是 ${sh(DIM43_ROOT)}。疊上 ${names(DIM43_NOTES)}，並把 ${sh(DIM43.bass)} 放在最底下：在 C 大調中就是 ${rn(DIM43_NUM)}。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'A4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F3h E3h" }] }], under: [DIM43_NUM, 'I6'], play: true, bpm: 60, label: "C 調中的 vii 半減 4/3，在 F 之上，進行到 I6" })}
      <p>用耳朵聽，要跟著低音：唱出每個和弦的最低音，判斷它是不是根音。接著判斷性質：大或小，有沒有七度。在和聲進行中，上下文會縮小選擇範圍：在大調中，大三和弦是 I、IV 或 V。</p>
      ${listen(`${ch(['C3', 'E4', 'G4', 'C5'], 'h')} ${ch(['F3', 'A4', 'C5', 'D5'], 'h')} ${ch(['G3', 'B3', 'D4', 'F4'], 'h')} ${ch(['C3', 'C4', 'E4', 'G4'], 'h')}`, { bpm: 60, text: "播放：C 大調中的 I、ii⁶₅、V⁷、I" })}`,
    cam: { target: [ST.seventhinv + 0.4, 0.2, 0.6], az: 8, el: 26, dist: 42 }, lit: 'keysSI', look: {}, scene: 'seventhinv',
    fig: "根音、性質、低音",
  },
];

export const PLATES = {
  progression: { text: "C 大調的四個和弦，各自寫成一疊三度。原位：根音是最低音，所以每個和弦的名稱都在它那一疊的最底部。", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['chord', rn(c.num)], ['notes', names(c.notes)], ['quality', QN[c.quality]]]; } },
  keys0: { text: "正在發聲、被按下的和弦：根音為紅色。疊起的三度每次都跳過一個音名：C、E、G 略去 D 和 F。", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['keys', names(c.notes)]]; } },
  members: { text: "和弦成員，從根音起以三度疊成。每個成員都以它與根音的音程命名，不論它在哪個八度或聲部。", facts: () => M.STACK.map((n, i) => [M.ROLES[i], `${sh(n)}${i ? ` (${M.STACK_IVL[i].name})` : ''}`]) },
  keysStack: { text: "在鍵盤上，一疊三度每隔一個音名：G、B、D、F 跳過 A、C 和 E。", facts: () => [['letters', M.STACK.map(n => T.name(n)).join(' ')]] },
  triad: { text: "同一個根音 C；只有三音與五音在動。每種性質是不同的一對三度。", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [['quality', c.name], ['notes', names(c.notes)], ["樂譜和弦記號", M.leadSym('C', c.q)]]; } },
  thirds: { text: "三和弦的兩個三度以方塊表示，方塊高度是各自的半音數：大三度是 4，小三度是 3。兩者合起來構成五度：純五度是 7 個半音，減五度是 6，增五度是 8。", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [["下方三度", `${c.thirds[0].name} (${c.thirds[0].semis})`], ["上方三度", `${c.thirds[1].name} (${c.thirds[1].semis})`], ['fifth', `${c.fifth.name} (${c.fifth.semis})`]]; } },
  keysQ: { text: "大三和弦與小三和弦只差一個琴鍵：三音，相差半音。", facts: s => [['keys', names(M.TRIADS[M.qualityAt(s).k].notes)]] },
  majorTriads: { text: "D 大調的七個三和弦，在第 1 到第 7 級上，每個音都來自該調。大寫數字是大三和弦，小寫是小三和弦，° 是減三和弦。", facts: s => { const c = M.MAJOR[M.diatAt(s, 'major').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MAJOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMaj: { text: "鍵盤上 D 大調的三和弦：F♯ 和 C♯ 來自調號。", facts: s => [['keys', names(M.MAJOR[M.diatAt(s, 'major').k].notes)]] },
  minorTriads: { text: "D 小調的七個三和弦。V 和 vii° 採用和聲小調升高的導音 C♯（藍色）；其餘使用自然小調。", facts: s => { const c = M.MINOR[M.diatAt(s, 'minor').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MINOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMin: { text: "D 小調：B♭ 來自調號，C♯ 在 V 和 vii° 中作為臨時記號加入。", facts: s => [['keys', names(M.MINOR[M.diatAt(s, 'minor').k].notes)]] },
  inv: { text: "同一個 E 小三和弦的三種位置。紅色的低音成員決定位置名稱。", facts: s => { const a = M.inversionAt(s, 'inversion', M.INV_TRIAD); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)}（${M.ROLES[a.k]}）`], ['figure', ['5/3', '6', '6/4'][a.k]]]; } },
  keysInv: { text: "低音，也就是被按下的最低琴鍵，為紅色；和弦的其餘部分為藍色。", facts: s => [['keys', names(M.inversionAt(s, 'inversion', M.INV_TRIAD).now)]] },
  upper: { text: "G 大三和弦的三個音保持原位，而低音在它們下方變動。", facts: () => [['notes', names(M.FIG_UP)]] },
  fbass: { text: "低音依序取 G 大三和弦的每個成員：根音、三音、五音。", facts: s => { const k = M.figAt(s).k; return [['bass', sh(M.FIG_BASS[k])], ['member', M.ROLES[k]]]; } },
  figs: { text: "每個上方的音依音名從低音往上量度；八度略去，所以十度算 3，十二度算 5。數字列出剩下的部分。", facts: s => { const f = M.FIGS[M.figAt(s).k]; return [...f.each.map(e => [`${sh(f.bass)} 往上到 ${sh(e.n)}`, `${e.iv.long} → ${e.fig}`]), ['figure', fig(f.figs)]]; } },
  fbline: { text: "已知條件：D 小調的一條低音線，下方標有數字。沒有數字表示 5/3 和弦；6+ 升高六音；單獨的 ♯ 升高三音。", facts: () => M.REAL.map(c => [sh(c.bass), c.fig || '(5/3)']) },
  realization: { text: "每個和弦由它的低音與數字建構，上方有三個聲部。升高的音（藍色）是導音 C♯。", facts: s => { const c = M.REAL[M.realAt(s).k]; return [["低音，數字", `${sh(c.bass)}, ${c.fig || '5/3'}`], ['chord', names(c.pcs.map(n => n + '4'))], ['numeral', rn(c.num)], ["樂譜和弦記號", c.sym]]; } },
  seventh: { text: "E 上的七和弦：一個三和弦，加上根音之上的七度。五種性質，同一個根音。", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['quality', `${c.name} (${M.SEV_ABBR[c.q]})`], ['notes', names(c.notes)], ['triad', QN[c.triad]], ['seventh', c.seventh.long]]; } },
  thirds7: { text: "和弦的三個三度以方塊表示：紅色是大三度（4 個半音），藍色是小三度（3 個半音）。旁邊的桿子是七度，11、10 或 9 個半音。", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['thirds', c.thirds.map(t => t.name).join(' + ')], ['seventh', `${c.seventh.name}（${c.seventh.semis} 個半音）`]]; } },
  keysS: { text: "鍵盤上的五種性質：上方的音每次下滑一個半音。", facts: s => [['keys', names(M.SEVENTHS[M.seventhAt(s).k].notes)]] },
  v7: { text: "C 大調的 V7 到 I。七音（紅色）下行級進，導音（藍色）上行到主音，低音從 G 跳到 C。", facts: () => [['V7', names([M.RES_FROM.bass, ...M.RES_FROM.up])], ['I', names([M.RES_TO.bass, ...M.RES_TO.up])]] },
  chordal7: { text: "和弦七音是屬於和弦的不協和音。它預期要解決，幾乎總是下行級進。", facts: () => [["V7 的七音", sh(M.RES_SEVENTH)], ["解決到", sh(T.transpose(M.RES_SEVENTH, '-m2'))], ["G 之上的音程", T.interval(M.RES_FROM.bass, M.RES_SEVENTH).long]] },
  sevInv: { text: "G7 的四個位置。每個轉位都把最低音升高一個八度；紅色的低音決定位置名稱與數字。", facts: s => { const a = M.inversionAt(s, 'seventhinv', M.SEV_INV); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)}（${M.ROLES[a.k]}）`], ['numeral', rn(M.SEV_INV_NUMS[a.k])]]; } },
  keysSI: { text: "紅色的低音琴鍵：G、B、D，然後是 F，也就是和弦的七音，構成 V⁴₂。", facts: s => [['keys', names(M.inversionAt(s, 'seventhinv', M.SEV_INV).now)]] },
};
