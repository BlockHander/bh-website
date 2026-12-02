// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Scales, steps, altered degrees, cadences and letters come from model.js (and ../theory.js); every score is
// drawn by ../score.js and plays. The examples are written for this book.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen, parseVoice } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const N = M.NAME;
// a scale with its altered degrees marked red (the ! mark)
const marked = (tonic, m) => { const alt = new Set(M.altered(m).map(a => a.deg)); return T.scale(tonic, m).map((n, i) => `${n}w${alt.has(i % 7 + 1) ? '!' : ''}`).join(' '); };
const altWords = m => M.altered(m).map(a => `${a.dir > 0 ? 'raised' : 'lowered'} ${deg(a.deg)}`).join(' and ');
// phrases on a grand staff: melody over bass, the chords under each half-note onset, letters and cadences over the phrase
function phrases(ks, label, { bpm = 100 } = {}) {
  const mel = ks.map(k => M.PHRASES[k].mel).join(' | '), bass = ks.map(k => M.PHRASES[k].bass).join(' | '), ls = M.letters(ks);
  const on = src => { let t = 0; return parseVoice(src).filter(e => !e.bar).map(e => { const o = t; t += e.dur; return o; }); };
  const cols = [...new Set([...on(mel), ...on(bass)])].sort((a, b) => a - b), P = M.PHRASE_LEN;
  const chords = ks.flatMap(k => M.PHRASES[k].chords);
  const under = cols.map(t => t % 2 === 0 ? chords[t / 2] : '');
  const over = cols.map((t, i) => t % P === 0 ? ls[t / P] : (cols[i + 1] ?? Infinity) % P === 0 || i === cols.length - 1 ? M.cadence(ks[Math.floor(t / P)]) : '');
  return score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: mel }] }, { clef: 'bass', voices: [{ notes: bass }] }], under, over, play: true, bpm, label });
}

export const PAGES = [
  {
    kicker: "第 8 章", title: "調式與曲式", sub: "七種調式；樂句、樂段與樂曲的各個段落",
    body: `
      <p class="lede">彈奏從 C 到 C 的白鍵，你聽到的是大音階。彈奏同樣的琴鍵，從 D 到 D，你聽到的卻是另一種聲音：半音的位置移動了，所以音階有了不同的形狀與不同的音響。</p>
      <p>這七個音階，每個白鍵一個，就是<b>調式</b>。圖中讓主音沿著白鍵往上走：半音（藍色）始終位於 E–F 與 B–C 之間，但它們落在每個調式的不同級數上。</p>
      ${score({ clef: 'treble', notes: q(M.whiteScale('ionian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "白鍵上從 C 到 C：C 伊奧尼亞，即大音階" })}
      ${score({ clef: 'treble', notes: q(M.whiteScale('dorian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "白鍵上從 D 到 D：D 多利安" })}
      <p>本章後半談<b>曲式</b>：樂句之間如何相互關聯（字母 a、a′、b），兩個樂句如何構成<b>樂段</b>，以及從引子到尾聲，整首樂曲各個段落的名稱。</p>
      <p>考試對聽到的音樂與寫出的音樂都會考這兩方面。請對每個範例按<b>播放</b>，並在圖中打開拆解來聆聽。</p>`,
    cam: { target: [ST.ladder - 0.6, 2.2, 0.6], az: -4, el: 20, dist: 66 }, lit: 'ladder', look: {}, scene: 'ladder',
    fig: "七個主音，一組琴鍵",
  },
  {
    kicker: '8.1', title: "七種調式", sub: "伊奧尼亞、多利安、弗里吉安、利底亞、混合利底亞、愛奧利安、洛克利安",
    body: `
      <p class="lede"><b>調式</b>是有自己全音與半音模式的七音音階。七種調式就是白鍵音階的七種起始方式。</p>
      ${tbl(['mode', "白鍵", 'steps', 'third'], M.MODES.map(m => [N(m), `${M.WHITE[M.MODES.indexOf(m)]} to ${M.WHITE[M.MODES.indexOf(m)]}`, M.steps(M.whiteScale(m)).join(' '), M.family(m)]))}
      <p>其中兩種是大家熟悉的：<b>伊奧尼亞</b>就是大音階，<b>愛奧利安</b>就是自然小音階。每個調式都恰好有兩個半音；改變的是它們落在哪些級數之間。</p>
      <p>依序聆聽白鍵的各個調式：</p>
      <p>${M.MODES.map(m => listen(q(M.whiteScale(m)), { bpm: 150, text: N(m) })).join(' ')}</p>
      <p>任何調式都可以從任何音高開始。在其他主音上的調式，使用它在其中是同一級數的那個大音階的音：多利安是大調從 ${deg(2)} 開始的音階，所以 G 多利安有 ${sh(M.parentMajor('G4', 'dorian') + '4')} 大調的音（一個降記號），而 E 混合利底亞是從 ${deg(5)} 開始的音階，使用 ${sh(M.parentMajor('E4', 'mixolydian') + '4')} 大調的音。</p>
      ${score({ clef: 'treble', notes: q(M.modeScale('G4', 'dorian')), play: true, bpm: 120, label: "G 多利安：G A B 降記號 C D E F G" })}
      <p>所以光看調號並不能指出調式：一個降記號可以是 F 大調、D 小調、G 多利安或其他任何一個。由主音決定。</p>`,
    cam: { target: [ST.ladder - 0.2, 1.0, 2.6], az: 0, el: 34, dist: 50 }, lit: 'whitekeys', look: {}, scene: 'ladder',
    fig: "主音往上爬；半音不動",
  },
  {
    kicker: '8.1', title: "有大三度的調式", sub: "伊奧尼亞、利底亞、混合利底亞，與大音階對照",
    body: `
      <p class="lede">有三種調式在主音之上有大三度，所以聽起來是大調。每一種最容易的學法，是把它當成最多改變一個級數的大音階。</p>
      ${tbl(['mode', "與大調比較", `on ${sh(M.BRIGHT.tonic)}`], M.BRIGHT.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "相同", T.scale(M.BRIGHT.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>利底亞</b>升高 ${deg(4)}：從主音到 ${deg(4)} 是增四度，聲音明亮而漂浮。</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'lydian'), play: true, bpm: 120, label: "C 利底亞，升高的第四級 F 升記號，為紅色" })}
      <p><b>混合利底亞</b>降低 ${deg(7)}：沒有導音，降低的七級上的和弦（♭VII）常直接走向 I，這是民謠與搖滾中常見的音響。</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'mixolydian'), play: true, bpm: 120, label: "C 混合利底亞，降低的第七級 B 降記號，為紅色" })}
      <p>一段 G 混合利底亞的旋律：注意聽 G 大調會有 F♯ 的地方出現的是 F♮。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "G4q B4q D5q B4q | C5q E5q D5q B4q | A4q F4q! G4q A4q | F4q! D4q G4h", play: true, bpm: 104, label: "一段 G 混合利底亞的旋律；其 F 還原音為紅色" })}
      <p>圖中，上方的譜表是 C 大調，下方是該調式；不同的級數為紅色，它所取代的音為藍色。</p>`,
    cam: { target: [ST.bright - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'brightMode', look: {}, scene: 'bright',
    fig: "利底亞與混合利底亞對照大調",
  },
  {
    kicker: '8.1', title: "有小三度的調式", sub: "愛奧利安、多利安、弗里吉安、洛克利安，與自然小調對照",
    body: `
      <p class="lede">有四種調式在主音之上有小三度，聽起來是小調。把每一種與同一主音的自然小音階（愛奧利安）比較。</p>
      ${tbl(['mode', "與自然小調比較", `on ${sh(M.DARK.tonic)}`], M.DARK.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "相同", T.scale(M.DARK.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>多利安</b>升高 ${deg(6)}：帶有大六度的小音階，比自然小調更明亮。</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'dorian'), play: true, bpm: 120, label: "A 多利安，升高的第六級 F 升記號，為紅色" })}
      <p><b>弗里吉安</b>降低 ${deg(2)}：主音正上方有一個半音，是許多西班牙與佛朗明哥音樂中聽到的暗沉音響。</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'phrygian'), play: true, bpm: 120, label: "A 弗里吉安，降低的第二級 B 降記號，為紅色" })}
      <p><b>洛克利安</b>同時降低 ${deg(2)} 與 ${deg(5)}。它的主三和弦是減三和弦，所以它是最不穩定的調式，在真實音樂中也最罕見。</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'locrian'), play: true, bpm: 120, label: "A 洛克利安，降低的第二級與第五級 B 降記號與 E 降記號，為紅色" })}
      <p>由最明亮到最暗，每個調式比前一個再多降低一級：${M.BY_BRIGHT.map(N).join(', ')}。</p>`,
    cam: { target: [ST.dark - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'darkMode', look: {}, scene: 'dark',
    fig: "多利安、弗里吉安、洛克利安對照小調",
  },
  {
    kicker: '8.1', title: "為旋律的調式命名", sub: "主音、三音、特徵音級",
    body: `
      <p class="lede">要為一個樂段（聽到的或寫出的）的調式命名，依序找出三件事。</p>
      <ol>
        <li><b>主音。</b>旋律安定下來的音高：通常是最後一個音，常是第一個音，也是它不斷回到的那個音。</li>
        <li><b>三音。</b>主音之上的大三度表示伊奧尼亞、利底亞或混合利底亞；小三度則表示愛奧利安、多利安、弗里吉安或洛克利安。</li>
        <li><b>特徵音級。</b>與同主音大調或自然小調比較：升高的 ${deg(4)} 是利底亞，降低的 ${deg(7)} 是混合利底亞，升高的 ${deg(6)} 是多利安，降低的 ${deg(2)} 是弗里吉安。</li>
      </ol>
      ${score({ clef: 'treble', time: '4/4', notes: M.FIND.notes.split(' ').map(t => t === '|' ? t : M.degOf(parseVoice(t)[0].notes[0], M.FIND.tonic) === 6 ? t + '!' : t).join(' '), under: M.FIND_NOTES.map(n => `${M.degOf(n, M.FIND.tonic)}`), play: true, bpm: 100, label: "以 D 為中心、B 為還原音（紅色）的旋律" })}
      <p>這段旋律以 D 開始並結束，而 D–F 是小三度：這是小調式。D 自然小調會有 B♭；這裡每個 B 都是還原音（紅色），即升高的 ${deg(6)}。調式是 D ${N(M.FIND_MODE[0])}。</p>
      <p>留意調號：調式音樂常用其所用音的大音階調號來寫，或用主音一般的大調或小調調號再加臨時記號。不論哪種，決定調式的都是主音與各級數，而不是調號。</p>
      ${score({ clef: 'treble', key: 'F', time: '3/4', notes: "G4q A4q Bb4q | D5h C5q | Bb4q A4q F4q | G4h.", play: true, bpm: 96, label: "以 G 為中心、帶有一個降記號的旋律：G 多利安" })}
      <p>只有一個降記號，但旋律以 G 為中心並在那裡結束，帶有 B♭（小三度）與 E♮（相對 G 小調升高的 ${deg(6)}）：G 多利安。</p>`,
    cam: { target: [ST.find + 0.4, 1.6, 0], az: -2, el: 6, dist: 70 }, lit: 'melody', look: {}, scene: 'find',
    fig: "先找出終止音，再找特徵音",
  },
  {
    kicker: '8.2', title: "樂句與它們的字母", sub: "a a, a a′, a b",
    body: `
      <p class="lede"><b>樂句</b>是以終止式結束的一個音樂思想。聽起來相似的樂句使音樂統一而易於記住；不同的樂句則帶來變化與對比。</p>
      <p>樂句依旋律來比較，並以小寫字母標示：</p>
      <ul>
        <li><b>a a</b>：一個樂句及其逐字重複。</li>
        <li><b>a a′</b>（「a 撇」）：一個樂句及其變化的重複，通常開頭相同、結尾改變。</li>
        <li><b>a b</b>：兩個旋律上對比的樂句。</li>
      </ul>
      ${phrases(M.ROW.slice(0, 2), "樂句 a，然後是 a 撇：第一小節相同，結尾是新的")}
      ${phrases(M.ROW.slice(2), "樂句 b，然後再回到 a")}
      <p>圖中的四個樂句標為 ${M.ROW_L.map(l => `<i>${l}</i>`).join(' ')}。樂句 2 開頭與樂句 1 相同但結尾不同，所以是 <i>a′</i>；樂句 3 有新的旋律，是 <i>b</i>；樂句 4 完全重複樂句 1，所以又是 <i>a</i>。</p>
      <p>字母描述的是旋律。兩個樂句可以旋律相同、卻以不同的終止式結束（a a′），也可以終止式相同、卻仍是 a b。</p>`,
    cam: { target: [ST.letters, 0.6, 0], az: -2, el: 6, dist: 84 }, lit: 'ph1', look: {}, scene: 'letters',
    fig: "a, a′, b, a",
  },
  {
    kicker: '8.2', title: "樂段", sub: "前句與後句",
    body: `
      <p class="lede">兩個樂句可以結合成一個<b>樂段</b>：第一個是<b>前句</b>，以未完成的終止式結束；第二個是<b>後句</b>，以完成的終止式作答。</p>
      <p>就像問題與回答，前句停在未完成的音響上，最常見的是 V 上的<b>半終止</b>，而後句以正格終止安定下來，最常見的是<b>完全正格終止</b>。</p>
      ${phrases(M.PARALLEL, "C 大調的樂段：前句結束在 V，半終止；後句 V7 到 I 結束，完全正格終止")}
      <p>這裡前句結束在 V（${M.PHRASES.a.chords.slice(-2).join('–')}）：${M.CAD_NAME[M.cadence('a')]}。後句結束時${M.PHRASES.a2.chords.slice(-2).join('–')}，旋律停在 ${deg(1)}：${M.CAD_NAME[M.cadence('a2')]}。第二個終止式比第一個更強，所以這兩個樂句構成一個樂段。</p>
      <p>判斷標準是終止式。如果兩個樂句都以完成的方式結束，或第二個結束得比第一個弱，這兩個樂句就不是樂段。</p>
      <p>圖中每個樂句都帶著它的終止式：藍色表示未完成，紅色表示完成。</p>`,
    cam: { target: [ST.period, 4.0, 0], az: -2, el: 6, dist: 58 }, lit: 'parallel', look: {}, scene: 'period',
    fig: "問，然後答",
  },
  {
    kicker: '8.2', title: "平行樂段與對比樂段", sub: "比較開頭",
    body: `
      <p class="lede">當樂段的兩個樂句旋律相似時，它是<b>平行</b>的；旋律不同時，它是<b>對比</b>的。</p>
      <ul>
        <li>在<b>平行樂段</b>中，後句的開頭與前句相同，然後改變以到達更強的終止式：<i>a a′</i>。</li>
        <li>在<b>對比樂段</b>中，後句有不同的旋律：<i>a b</i>。</li>
      </ul>
      ${phrases(M.CONTRAST, "對比樂段：後句以新的旋律開始，並以完全正格終止結束")}
      <p>這個後句從 A 開始並下行，而前句是從 E 上行到 C：這是新的旋律，所以這個樂段是${M.periodKind(M.CONTRAST)}。它的終止式與平行樂段相同：${M.cadence('a')}，然後是 ${M.cadence('b')}。</p>
      <p>聽每個樂句的第一、二小節：如果後句以前句的曲調開始，這個樂段就是平行的。不論哪種，結尾都會不同，因為終止式必須如此。</p>`,
    cam: { target: [ST.period, -0.6, 0], az: -2, el: 6, dist: 70 }, lit: 'contrasting', look: {}, scene: 'period',
    fig: "上方平行，下方對比",
  },
  {
    kicker: '8.2', title: "樂句群與雙樂段", sub: "樂句屬於同一組、卻不是一個樂段",
    body: `
      <p class="lede">並非每一對或每一組樂句都是樂段。更大的組合以同樣的標準命名，也就是終止式的強度。</p>
      <ul>
        <li><b>樂句群</b>是屬於同一組、但不能配成前句與後句的三個或更多樂句：常在結尾一個完成的終止式之前，有數個未完成的終止式。</li>
        <li><b>雙樂段</b>是兩對共四個樂句，其中結束第二樂句的終止式比結束第四樂句的終止式更弱：整體是一個由兩樂句各半構成的樂段。</li>
        <li>兩個都以完成方式結束的樂句是<b>樂句對</b>，不是樂段：第一個沒有提出問題。</li>
      </ul>
      ${phrases(M.GROUP, "三個樂句：半終止、半終止、完全正格終止")}
      <p>這三個樂句以 ${M.GROUP.map(k => M.cadence(k)).join(', ')} 結束：兩個未完成的結尾，然後是一個完成的終止式。它們標為 ${M.GROUP_L.map(l => `<i>${l}</i>`).join(' ')}，合起來構成一個樂句群。</p>
      <p>各教科書對其中一些名稱的說法不同；考試要求你辨認樂段（平行與對比）以及字母 a、a′、b。</p>`,
    cam: { target: [ST.group, 0.6, 0], az: -2, el: 6, dist: 74 }, lit: 'group', look: {}, scene: 'group',
    fig: "三個樂句，一個結論",
  },
  {
    kicker: '8.3', title: "歌曲的段落", sub: "前奏、主歌、副歌、疊句、間奏、橋段",
    body: `
      <p class="lede">較長的樂曲由段落構成，常見的段落都有名稱。考試中這些名稱用來指出摘錄中的位置（「在橋段……」）；你不會被要求自己標出段落。</p>
      <ul>
        <li><b>前奏</b>：主要素材之前的開頭樂段，確立調、速度與情緒。</li>
        <li><b>主歌</b>：音樂每次回來都配上新歌詞的段落。</li>
        <li><b>副歌</b>：以相同的音樂和相同的歌詞回來的段落，通常是歌曲的主要想法。</li>
        <li><b>疊句</b>：在每段主歌結尾回來的一兩行歌詞與音樂；這個詞也用來指整個副歌。</li>
        <li><b>間奏</b>：主要段落之間的樂段，通常是器樂。</li>
        <li><b>橋段</b>：形成對比的段落，通常只出現一次，引領回到熟悉的素材。</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', key: 'G', notes: "D4q G4q G4q A4q | B4q A4q G4q E4q | D4q E4q G4q A4q | B4h A4h | B4q D5q D5q B4q | G4w", over: ['verse', ...Array(13).fill(''), 'refrain'], play: true, bpm: 104, label: "以兩小節疊句結束的主歌" })}
      <p>圖中的歌曲有 ${M.count(M.SONG, 'verse')} 段主歌、${M.count(M.SONG, 'chorus')} 段副歌（藍色：會回來的段落）、一段間奏、一段橋段和一段尾聲，共 ${M.bars(M.SONG)} 小節；紅色方塊是正在播放的段落。</p>`,
    cam: { target: [ST.form, 2.0, 0], az: -2, el: 6, dist: 82 }, lit: 'song', look: {}, scene: 'form',
    fig: "一首歌，逐段來看",
  },
  {
    kicker: '8.3', title: "尾聲與小尾聲", sub: "段落的結尾與樂曲的結尾",
    body: `
      <p class="lede">有兩種段落用來收束。<b>尾聲</b>（coda，義大利文，「尾巴」）結束整首樂曲或樂章；<b>小尾聲</b>（codetta，「小尾巴」）結束其中的一個段落。</p>
      <ul>
        <li><b>小尾聲</b>出現在一個段落的最後終止式之後並確認它，常藉由重複該終止式或持續主音，然後進入下一個段落或反覆。</li>
        <li><b>尾聲</b>出現在最後一個主要段落與樂曲最後的結構性終止式之後。它可以是幾個和弦，也可以是很長的樂段，但不增加新的主要段落。</li>
      </ul>
      ${score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: `${M.PHRASES.a2.mel} | B4h C5h | B4h C5h | C5w` }] }, { clef: 'bass', voices: [{ notes: `${M.PHRASES.a2.bass} | G2h C3h | G2h C3h | C3w` }] }],
        under: ['I', '', '', '', 'V7', '', 'I', 'V', 'I', 'V', 'I', 'I'], over: ['', '', '', '', '', '', 'PAC', 'codetta'], play: true, bpm: 100, label: "樂句以完全正格終止結束，接著是重複 V 到 I 的小尾聲" })}
      <p>樂句以完全正格終止結束；其後的三個小節沒有加入任何新東西，只是重複 V–I 並安定在主音上：這是小尾聲。</p>
      <p>圖中下方的時間軸是一首兩部分的樂曲，${M.PIECE.map(([n]) => n).join(', ')}：它的第一個 A 段落以小尾聲結束，A 再現之後接著尾聲，共 ${M.bars(M.PIECE)} 小節。</p>`,
    cam: { target: [ST.form, -2.6, 0], az: -2, el: 6, dist: 74 }, lit: 'piece', look: {}, scene: 'form',
    fig: "小尾聲結束一個段落；尾聲結束整首樂曲",
  },
];

const cmp = key => s => { const a = M.cmpAt(s, key); return [['mode', `${sh(a.C.tonic)} ${N(a.m)}`], ["與……比較", M.refName(a.m)], ["不同之處在於", M.altText(a.m) || "沒有級數"], ['notes', T.scale(a.C.tonic, a.m).slice(0, 7).map(sh).join(' ')]]; };
const ph = (ks, ls) => () => [...ks.map((k, i) => [`樂句 ${i + 1}（${ls[i]}）`, M.CAD_NAME[M.cadence(k)]])];
export const PLATES = {
  whitekeys: { text: "白鍵的兩個半音位於固定的位置，E–F 與 B–C。不論你把哪個琴鍵稱為主音，這些半音都不動，所以每個起始琴鍵給出不同的步進模式：不同的調式。", facts: () => [["半音數", "E–F、B–C"], ["每個八度的白鍵數", '7']] },
  ladder: { text: "從每個主音起的八個白鍵：C 伊奧尼亞、D 多利安、E 弗里吉安、F 利底亞、G 混合利底亞、A 愛奧利安、B 洛克利安。步進之所以改變，是因為半音落在不同的級數。", facts: s => { const a = M.ladderAt(s); return [['mode', `${sh(a.sc[0])} ${N(a.m)}`], ['steps', M.steps(a.sc).join(' ')], ['third', a.m && M.family(a.m)]]; } },
  brightRef: { text: "C 大調，有大三度調式的參照：伊奧尼亞完全相同，利底亞升高 4̂，混合利底亞降低 7̂。", facts: () => [['notes', T.scale(M.BRIGHT.tonic, 'major').slice(0, 7).map(sh).join(' ')]] },
  brightMode: { text: "C 上的一個大三度調式，與 C 大調不同的級數為紅色。", facts: cmp('bright') },
  darkRef: { text: "A 自然小調（愛奧利安），有小三度調式的參照：多利安升高 6̂，弗里吉安降低 2̂，洛克利安降低 2̂ 與 5̂。", facts: () => [['notes', T.scale(M.DARK.tonic, 'natural').slice(0, 7).map(sh).join(' ')]] },
  darkMode: { text: "A 上的一個小三度調式，與 A 自然小調不同的級數為紅色。", facts: cmp('dark') },
  melody: { text: "旋律以 D 開始並結束（藍色），它的三音是 F（小調），而它的 B 是還原音（紅色），相對 D 小調是升高的 6̂：D 多利安。", facts: () => [['final', sh(M.FIND.tonic)], ['third', T.interval(M.FIND.tonic, 'F4').long], ["特徵音級", "B♮，升高的 6̂"], ['mode', `D ${N(M.FIND_MODE[0])}`]] },
  ...Object.fromEntries(M.ROW.map((k, i) => [`ph${i}`, { text: "一個樂句，其旋律畫成一條線（越高表示音高越高），終止式則是結尾的標籤。它的字母將其旋律與其他樂句比較。", facts: () => [['letter', M.ROW_L[i]], ['cadence', M.CAD_NAME[M.cadence(k)]], ['chords', M.PHRASES[k].chords.join(' ')]] }])),
  parallel: { text: "平行樂段：前句以半終止結束，後句以相同方式開始並以完全正格終止結束。", facts: ph(M.PARALLEL, M.letters(M.PARALLEL)) },
  contrasting: { text: "對比樂段：終止式相同，但後句有新的旋律。", facts: ph(M.CONTRAST, M.letters(M.CONTRAST)) },
  group: { text: "屬於同一組的三個樂句，只有最後一個終止式是完成的：這是樂句群，不是樂段。", facts: ph(M.GROUP, M.GROUP_L) },
  song: { text: "歌曲形式：前奏、主歌與副歌各兩次（之間有間奏）、橋段、最後的副歌與尾聲。副歌（藍色）以相同的歌詞與音樂回來。", facts: s => { const a = M.sectionAt(M.SONG, M.U(s, 'form')); return [['now', M.SONG[a.i][0]], ['measures', `${M.SONG[a.i][1]}`], ['total', `${M.bars(M.SONG)} measures`]]; } },
  piece: { text: "一首兩部分的樂曲：A，以小尾聲收束；對比的 B；再回到 A，以結束樂曲的尾聲收束。", facts: s => { const a = M.sectionAt(M.PIECE, M.U(s, 'form')); return [['now', M.PIECE[a.i][0]], ['measures', `${M.PIECE[a.i][1]}`], ['total', `${M.bars(M.PIECE)} measures`]]; } },
};
