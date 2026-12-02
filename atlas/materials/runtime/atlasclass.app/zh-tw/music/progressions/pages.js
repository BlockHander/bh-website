// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every chord and numeral comes from model.js (and ../theory.js); every four-part example is one model.js
// progression (checked with T.vlErrors), drawn by ../score.js on a grand staff and played.
import * as M from './model.js';
import { ST, rnHtml } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const sh = n => T.show(n, false);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const KEY = k => T.keyName(k);
const spell = (k, rn) => T.roman(k, rn).names.map(n => sh(n + '4')).join('–');
const R = rnHtml;
const prog = p => p.chords.map(c => R(c.rn)).join(' – ');
// a progression on a grand staff (S and A in the treble, T and B in the bass), each chord one value of `durs`,
// barlines where the meter's measures end
function satb(p, { durs = p.chords.map(() => 'w'), time = null, under = p.chords.map(c => c.rn), label, bpm = 72 } = {}) {
  const bar = time ? T.meter(time).bar : 4, len = d => T.DUR[d[0]] * (d.endsWith('.') ? 1.5 : 1);
  const line = v => { let t = 0; return p.chords.map((c, i) => { t += len(durs[i]); const end = i < p.chords.length - 1 && Math.abs(t % bar) < 1e-6; return `${c.n[v]}${durs[i]}${end ? ' |' : ''}`; }).join(' '); };
  return score({ key: p.key, time, staves: [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }],
    under, play: true, bpm, label: label ?? `${KEY(p.key)}：${p.chords.map(c => c.rn).join(', ')}，四聲部` });
}
const fnOf = rn => ({ I: 'tonic', i: 'tonic', vi: "主功能或屬前功能", VI: "主功能或屬前功能", iii: "主功能（少見）", III: "關係大調", IV: 'predominant', iv: 'predominant', ii: 'predominant', iio: 'predominant', V: 'dominant', viio: 'dominant' })[rn];
// the triads that hold a scale degree (major key): for harmonizing a soprano note
const HARM_KEY = 'C', TRIADS = ['I', 'ii', 'iii', 'IV', 'V', 'vi'];
const holders = d => { const n = T.name(T.keyScale(HARM_KEY)[d - 1]); return TRIADS.filter(rn => M.holds(HARM_KEY, rn).includes(n)); };
const Q7 = (k, rn) => T.QUALITY_NAMES[T.roman(k, rn).quality];

export const PAGES = [
  {
    kicker: "第 5 章", title: "和弦進行", sub: "屬前功能、vi 與 iii、終止式，以及四六和弦",
    body: `
      <p class="lede">調內的和弦各有任務。主和弦是家；屬和弦拉回主和弦；<b>屬前和弦</b>通往屬和弦。樂句依這個順序經過它們：主、屬前、屬、主（T–PD–D–T）。</p>
      <p>圖形依功能把 ${KEY(M.MAP_KEY)} 的和弦排成四欄，並讓四個樂句走過：${M.PHRASES.map(p => p.path.map(([, rn]) => R(rn)).join(' – ')).join('; ')}。每一步向右移動，或留在同一欄：18 世紀風格的和弦進行很少從屬和弦倒退回屬前和弦。</p>
      ${tbl(['function', "和弦（大調）", "和弦（小調）"], [["主（T）", `${R('I')}；${R('vi')} 作為替代；${R('iii')}（少見）`, `${R('i')}; ${R('VI')}; ${R('III')}`], ["屬前（PD）", `${R('IV')}、${R('ii')}（及其七和弦）；${R('vi')}（較弱）`, `${R('iv')}, ${R('iio6')}`], ["屬（D）", `${R('V')}, ${R('V7')}, ${R('viio')}`, `${R('V')}, ${R('V7')}, ${R('viio')}`]])}
      ${listen(M.PHRASES.map(ph => ph.path.map(([, rn]) => `[${M.tileNotes(rn).map(n => T.transpose(n, '-P8')).join(' ')}]q`).join(' ') + ' rq').join(' '), { bpm: 84, text: "播放四個樂句" })}
      <p>本章把屬前和弦加入上一章的主–屬樂句：IV 與 ii、它們的七和弦、下中音與中音和弦、使用屬前和弦的終止式，以及第二轉位三和弦，即<b>四六和弦</b>，可能出現的四種方式。</p>`,
    cam: { target: [ST.map, -0.6, 0], az: -4, el: 10, dist: 66 }, lit: 'map', look: {}, scene: 'map',
    fig: "主、屬前、屬、主",
  },
  {
    kicker: '5.1', title: "屬前功能", sub: "IV 與 ii 通往屬和弦",
    body: `
      <p class="lede">樂句可以從主和弦直接到屬和弦再回來（T–D–T）。在屬和弦之前插入<b>屬前和弦</b>（T–PD–D–T），會先離主和弦更遠，因此經由屬和弦的回歸能更強烈地確立調性。</p>
      <p>兩個屬前和弦是<b>下屬和弦</b> ${R('IV')}（C 大調中的 ${spell('C', 'IV')}）與<b>上主和弦</b> ${R('ii')}（${spell('C', 'ii')}）。它們共有 ${deg(4)} 與 ${deg(6)}，而且通常都把 ${deg(4)} 放在低音，然後低音在屬和弦下方上行一級到 ${deg(5)}：原位的 ${R('IV')}，第一轉位的 ${R('ii')} 則為 ${R('ii6')}。</p>
      ${satb(M.PREDOM, { label: "C 大調：I、IV、ii6、V、I，四聲部" })}
      <p>這裡的屬前區有兩個和弦：${R('IV')} 移到 ${R('ii6')}，低音同樣是 F，只有女高音聲部改變（C 到 D）。作曲家就是這樣工作：T–PD–D–T 的<b>背景</b>在<b>表層</b>（前景）由更多和弦填充，每個區域都以許多符合調性音樂慣例的組合來擴展。</p>
      <ul>
        <li>${R('IV')}–${R('V')} 沒有共同音：讓上方聲部下行，與上行的低音反向進行，以避免平行五度與八度。</li>
        <li>在 ${R('ii6')} 中，重複低音（${deg(4)}），也就是和弦的三音。</li>
        <li>順序才是重點：屬和弦通常不會回到屬前和弦（${R('V')}–${R('IV')} 是<b>逆進行</b>，18 世紀風格中應避免）。</li>
      </ul>`,
    cam: { target: [ST.predom, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMajor', look: {}, scene: 'predom',
    fig: "C 大調中的屬前和弦",
  },
  {
    kicker: '5.1', title: "小調中的屬前和弦，以及旋律之下", sub: "iv 與 ii°⁶；為女高音音符選擇屬前和弦",
    body: `
      <p class="lede">在小調中，屬前和弦是<b>${R('iv')}</b>（小三和弦）與<b>${R('iio')}</b>（減三和弦）。${R('iio')} 幾乎總是用第一轉位 ${R('iio6')}，使它的減五度不出現在低音。</p>
      ${satb(M.IV_MINOR, { label: "A 小調：i、iv、V、i，四聲部" })}
      ${satb(M.PREDOM_MINOR, { label: "A 小調：i、ii°6、V、i，四聲部" })}
      <p>在 ${KEY('a')} 中，${R('iv')} 是 ${spell('a', 'iv')}，${R('iio6')} 是 D 上的 ${spell('a', 'iio')}。兩者都保持 ${deg(6)}，即 F，它在屬和弦中下行半音到 ${deg(5)}，即 E（圖形中的藍色）。千萬不要把 ${deg(6)} 上行到升高的導音 G♯：那樣的旋律性增二度是聲部進行的錯誤。</p>
      <p><b>為旋律配和聲。</b>選擇包含女高音音符的屬前和弦。在大調中：</p>
      ${tbl(['soprano', "含有該音的屬前和弦", "其他三和弦"], [4, 6, 2, 1].map(d => [deg(d), holders(d).filter(r => ['IV', 'ii'].includes(r)).map(R).join(', ') || '–', holders(d).filter(r => !['IV', 'ii'].includes(r)).map(R).join(', ')]))}
      <p>屬和弦之前的女高音 ${deg(4)} 或 ${deg(6)} 自然配 ${R('IV')} 或 ${R('ii')}；${deg(2)} 配 ${R('ii')}；${deg(1)} 配 ${R('IV')}。然後低音，通常是 ${deg(4)}，上行到 ${deg(5)} 作為 V。</p>`,
    cam: { target: [ST.predom, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMinor', look: {}, scene: 'predom',
    fig: "A 小調中的 ii°⁶",
  },
  {
    kicker: '5.2', title: "下中音", sub: "vi：主和弦的替代，或較弱的屬前和弦",
    body: `
      <p class="lede">下中音三和弦 ${R('vi')}（小調中為 ${R('VI')}）與主和弦共有兩個音，與下屬和弦也共有兩個音。它可以代替主和弦，或是繼續通往屬前和弦，而它自身就是較弱的屬前和弦。</p>
      ${tbl(['chord', `in ${KEY('G')}`, "與 vi 共有"], ['I', 'vi', 'IV'].map(rn => [R(rn), spell('G', rn), rn === 'vi' ? '–' : M.holds('G', rn).filter(n => M.holds('G', 'vi').includes(n)).map(n => sh(n + '4')).join(', ')]))}
      <p>它通常的位置在主和弦與屬前和弦之間，低音以三度下行，${deg(1)}–${deg(6)}–${deg(4)}：${prog(M.VI)}。</p>
      ${satb(M.VI, { label: "G 大調：I、vi、IV、V、I，四聲部" })}
      <p>從 ${R('I')} 到 ${R('vi')}，兩個上方聲部保持共同音，一個聲部上行一級；從 ${R('vi')} 到 ${R('IV')}，兩個聲部同樣保持。在小調中，${R('VI')} 是建在降低的 ${deg(6)}（A 小調中的 ${spell('a', 'VI')}）上的大三和弦，作用相同。</p>
      <p>由於 ${R('vi')} 可以被聽成主和弦，屬和弦若進行到它而不是 ${R('I')}，聽起來就像一個驚喜：見下一頁。</p>`,
    cam: { target: [ST.vi, 1.8, 0], az: -4, el: 6, dist: 40 }, lit: 'viProg', look: {}, scene: 'vi',
    fig: "I – vi – IV – V – I",
  },
  {
    kicker: '5.2', title: "阻礙進行", sub: "V 到 vi，而不是 V 到 I",
    body: `
      <p class="lede">有些和弦進行特色鮮明，足以命名。在<b>阻礙進行</b>中，屬和弦進行到主和弦以外的和弦，幾乎總是下中音：大調為 ${R('V')}–${R('vi')}，小調為 ${R('V')}–${R('VI')}。</p>
      ${satb(M.DECEPTIVE, { label: "D 大調：I、IV、V、vi，四聲部" })}
      <p>低音原本應從 ${deg(5)} 下行到 ${deg(1)}，卻上行一級到 ${deg(6)}（圖形中的紅色）；幽靈和弦是耳朵所預期的 ${R('I')}。上方聲部的行為就像主和弦已經到來：</p>
      <ul>
        <li>導音上行到 ${deg(1)}（藍色），而 ${deg(2)} 下行到 ${deg(1)}；</li>
        <li>其餘聲部下行，所以 ${R('vi')} 的<b>三音</b>（主音）被重複；</li>
        <li>上方聲部與上行的低音反向進行，以避免平行五度與八度。</li>
      </ul>
      <p>在小調中，重複三音更重要：導音若不上行到主音，而去其他任何地方，都會形成增二度。</p>
      ${satb(M.DECEPTIVE_MINOR, { label: "A 小調：i、iv、V、VI，四聲部" })}`,
    cam: { target: [ST.deceptive + 0.6, 1.8, 0], az: -4, el: 6, dist: 42 }, lit: 'decProg', look: {}, scene: 'deceptive',
    fig: "V – vi，以及沒有到來的 I",
  },
  {
    kicker: '5.3', title: "屬前七和弦", sub: "ii⁷ 與 IV⁷：先預備再下行的七音",
    body: `
      <p class="lede">在屬前三和弦上加七音，並不改變它的功能。${R('ii7')} 及其第一轉位 ${R('ii65')}（低音為 ${deg(4)}，如同 ${R('IV')} 與 ${R('ii6')}）最為常見；${R('IV7')} 也會出現。</p>
      ${tbl(['chord', "在大調中", "在小調中"], [['ii7', 'iiø7'], ['IV7', 'iv7']].map(([maj, min]) => [`${R(maj)} / ${R(min.replace('ø7', 'ø7'))}`, `${Q7('F', maj)}：F 調中的 ${spell('F', maj)}`, `${Q7('a', min)}：A 小調中的 ${spell('a', min)}`]))}
      <p>和大多數七和弦一樣，<b>和弦七音要級進下行解決</b>。它通常也需要<b>預備</b>：前一個和弦的同一聲部中發出相同的音高。在這個例子中，次中音聲部的 F 從 ${R('I')} 保持，並在 ${R('V')} 中下行到 E。</p>
      ${satb(M.SEVENTH, { label: "F 大調：I、ii65、V、I，四聲部；次中音聲部的 F 保持，然後下行到 E" })}
      <p>七音也可以<b>保留</b>：在同一聲部中保持到下一個和弦，之後才解決。當 ${R('ii7')} 或 ${R('ii65')} 進行到終止四六和弦時就會這樣，七音在其中成為低音之上的四度音，然後下行（5.6）：</p>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C 大調：I、ii65、V 四六 五三、I；女高音聲部的 C 保持，然後下行到 B" })}`,
    cam: { target: [ST.seventh, 1.8, 0], az: -4, el: 6, dist: 38 }, lit: 'sevProg', look: {}, scene: 'seventh',
    fig: "ii⁶₅：七音保持，然後下行",
  },
  {
    kicker: '5.4', title: "中音", sub: "iii 在大調中少見；III 是小調中的關係大調",
    body: `
      <p class="lede">中音三和弦在 18 世紀的和弦進行中很少使用。在大調中，${R('iii')}（C 大調中的 ${spell('C', 'iii')}）與主和弦共有兩個音，與屬和弦也共有兩個音，所以它既不明確地離開家，也不推向家。</p>
      <p>${R('iii')} 出現時，通常是在女高音從 ${deg(1)} 往 ${deg(6)} 下行時配 ${deg(7)}，並繼續進行到 ${R('IV')} 或 ${R('vi')}（圖形中的藍色）：</p>
      ${satb(M.MEDIANT, { label: "C 大調：I、iii、IV、V、I，四聲部" })}
      <p>在小調中，中音比較常見。${R('III')} 是建在降低的 ${deg(3)} 上的大三和弦，使用自然的 ${deg(7)} 構成（A 小調中的 ${spell('a', 'III')}，G 還原，不是 G♯），它也是<b>關係大調</b>的主三和弦。進行到 ${R('III')} 的小調樂句會傾向那個調。</p>
      ${satb(M.MEDIANT_MINOR, { label: "A 小調：i、III、iv、V、i，四聲部" })}`,
    cam: { target: [ST.mediant, -0.6, 0], az: -4, el: 6, dist: 68 }, lit: 'iiiMajor', look: {}, scene: 'mediant',
    fig: "C 大調中的 iii；A 小調中的 III",
  },
  {
    kicker: '5.5', title: "終止式與屬前功能", sub: "變格終止、弗里幾亞半終止與阻礙終止",
    body: `
      <p class="lede">正格終止（${R('V')}–${R('I')}）與半終止（結束在 ${R('V')}）以屬和弦結束樂句。另外三種終止式涉及屬前和弦，或取代主和弦。</p>
      <ul>
        <li><b>變格終止</b>：${R('IV')}–${R('I')}（小調為 ${R('iv')}–${R('i')}）。屬前和弦直接到主和弦；它常接在正格終止之後，作為簡短的延伸。</li>
        <li><b>弗里幾亞半終止</b>：${R('iv6')}–${R('V')}，<b>只用於小調</b>。低音下行半音，${deg(6)} 到 ${deg(5)}，女高音則常上行到 ${deg(5)}，外聲部從六度向外擴到八度。低音的半音下行讓人想起弗里幾亞調式，因此得名。</li>
        <li><b>阻礙終止</b>：樂句結尾的 ${R('V')}–${R('vi')}（${R('V')}–${R('VI')}）。它避開正格終止的 ${R('V')}–${R('I')}，在該有主和弦的地方放一個非主和弦，所以樂句必須繼續。</li>
      </ul>
      ${M.CADENCES.map(c => satb(c.p, { label: `${KEY(c.p.key)}中的${c.name}終止：${c.p.chords.map(x => x.rn).join(', ')}` })).join(' ')}
      <p>考試時，從最後兩個和弦判斷終止式的名稱：聽低音。低音下行五度（或上行四度）到主音是正格；${deg(4)} 到 ${deg(1)} 是變格；在小調中下行半音到 ${deg(5)} 是弗里幾亞；從 ${deg(5)} 上行一級到 ${deg(6)} 是阻礙。</p>`,
    cam: { target: [ST.cadences, 1.8, 0], az: -4, el: 6, dist: 44 }, lit: 'cadences', look: {}, scene: 'cadences',
    fig: "變格、弗里幾亞半終止、阻礙",
  },
  {
    kicker: '5.6', title: "終止四六和弦", sub: "V⁶₄–⁵₃：屬和弦上的雙重掛留",
    body: `
      <p class="lede">第二轉位的三和弦，即<b>四六和弦</b>，低音是五音，其上有一個四度音。因為那個四度音與低音形成不協和，四六和弦只出現在四種情境：<b>終止</b>、<b>持續音</b>（鄰音）、<b>經過</b>與<b>琶音</b>。</p>
      <p><b>終止四六</b>出現在屬和弦之前，常在終止處。它的音是主三和弦的音，但它的作用不是主和弦：在屬和弦自己的低音之上，它的六度與四度級進下行到 ${R('V')} 的五度與三度。它是屬和弦的裝飾，一種雙重掛留。</p>
      ${satb(M.CAD64, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'IV', 'V64', '5/3', 'I'], label: "G 大調：I、IV、V 四六 五三、I；低音 D 保持，B 下行到 A，G 下行到升 F" })}
      <p>在 ${KEY('G')} 中，低音 D 保持不動：六度音 ${sh(M.SUSP[0].from)} 下行到 ${sh(M.SUSP[0].to)}；四度音 ${sh(M.SUSP[1].from)} 下行到 ${sh(M.SUSP[1].to)}。因此它的標記是 ${R('V')}，數字為 <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub>：一個屬和弦，其上方聲部在移動。</p>
      <p>它位於比它所解決到的 ${R('V')} <b>更強的拍</b>上：這裡在第 1 拍，${R('V')} 在第 3 拍。</p>`,
    cam: { target: [ST.cad64, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'susp', look: {}, scene: 'cad64',
    fig: "六到五，四到三",
  },
  {
    kicker: '5.6', title: "寫作終止四六", sub: "進入、重複、解決、數字低音",
    body: `
      <p class="lede">終止四六接在屬前和弦（${R('IV')}、${R('ii6')}、${R('ii65')}）之後，並在同一個低音上解決到 ${R('V')} 或 ${R('V7')}。</p>
      <ul>
        <li><b>重複低音</b>，${deg(5)}，也就是保持到 ${R('V')} 的那個音。</li>
        <li><b>低音之上的六度與四度音一律級進下行解決</b>，到五度與三度；重複低音的聲部通常保持。</li>
        <li>把它放在比 ${R('V')} 更強的拍上。</li>
        <li>在<b>數字低音</b>中，同一個低音下的 <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub> 正是這個意思：6 移到 5，4 移到 3。</li>
      </ul>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C 大調：I、ii65、V 四六 五三、I，四聲部" })}
      <p>從 ${R('ii65')} 開始，和弦七音 C 可以保持進入四六和弦，在那裡它是 G 之上的四度音，然後與其餘的解決一起下行到 B（圖形中的紅色）。七音仍然級進下行解決；只是延遲了。</p>
      <p>常見錯誤：四六和弦出現在弱拍，後面接在強拍上的 ${R('V')}；四度音上行而不是下行；以及把四六當作主和弦，接著進行到 ${R('IV')} 或 ${R('vi')}，而不是 ${R('V')}。</p>`,
    cam: { target: [ST.cad64, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'retained', look: {}, scene: 'cad64',
    fig: "ii⁶₅ 進入 V⁶₄–⁵₃",
  },
  {
    kicker: '5.7', title: "經過四六", sub: "為低音的經過音配和聲",
    body: `
      <p class="lede"><b>經過四六</b>為低音中三音音階片段（上行或下行）的中間音配和聲：該低音是經過音，四六和弦就建在它上面。</p>
      ${satb(M.PASSING, { durs: ['h', 'q', 'h.'], time: '3/4', label: "C 大調：I、V 四六、I6；低音上行 C、D、E" })}
      <p>在 ${prog(M.PASSING)} 中，低音在一個改變轉位的主和弦之下爬升 ${M.PASSING.chords.map(c => sh(c.n[3])).join('–')}；${R('V64')}（${spell('C', 'V')}）填補空隙。反過來，${R('I6')}–${R('V64')}–${R('I')} 則是下行。</p>
      <ul>
        <li>它出現在<b>弱拍</b>。</li>
        <li><b>重複和弦的五音</b>：即低音。</li>
        <li><b>所有聲部級進</b>（或保持共同音）。</li>
      </ul>
      <p>同樣的低音經過音也可以改用 ${R('viio6')} 配和聲：${R('I')}–${R('viio6')}–${R('I6')}。</p>`,
    cam: { target: [ST.passing, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'passing', look: {}, scene: 'passing',
    fig: "經過低音之上的四六",
  },
  {
    kicker: '5.7', title: "持續音四六", sub: "持續低音之上的鄰音進行",
    body: `
      <p class="lede">在<b>持續音</b>（或<b>鄰音</b>）<b>四六</b>中，低音不動，而原位三和弦的三音與五音級進上行到它們的上鄰音，再回來。</p>
      ${satb(M.PEDAL, { durs: ['q', 'q', 'h'], time: '4/4', label: "C 大調：保持 C 低音之上的 I、IV 四六、I" })}
      <p>在主音 C 之上，E 上行到 F，G 上行到 A，形成 ${R('IV64')}（低音為 C 的 ${spell('C', 'IV')}），然後兩者都下行回去。在屬音低音之上，同樣的進行得到 ${R('V')}–${R('I64')}–${R('V')}。</p>
      <ul>
        <li>四六和弦通常出現在<b>弱拍</b>，位於同一和弦的兩次出現之間。</li>
        <li>低音保持不動（持續音），並在四六和弦中被重複。</li>
        <li>只有兩個鄰音聲部移動；另一個上方聲部保持。</li>
      </ul>`,
    cam: { target: [ST.pedal, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'pedal', look: {}, scene: 'pedal',
    fig: "持續音之上的鄰音",
  },
  {
    kicker: '5.7', title: "琶音四六", sub: "低音琶音化一個和弦",
    body: `
      <p class="lede"><b>琶音四六</b>是低音勾勒三和弦、而上方聲部保持不動時產生的副產品：當低音到達五音時，和弦暫時處於第二轉位，但並沒有新的和聲出現。</p>
      ${satb(M.ARPEG, { durs: ['q', 'q', 'q', 'q'], time: '4/4', label: "C 大調：I、I6、I 四六、I；低音琶音 C、E、G" })}
      <p>低音可以琶音整個三和弦，如上所示，也可以在根音與五音之間交替，如華爾滋或進行曲的伴奏：</p>
      ${score({ key: 'C', time: '3/4', staves: [{ clef: 'treble', voices: [{ notes: "rq [E4 G4 C5]q [E4 G4 C5]q | rq [E4 G4 C5]q [E4 G4 C5]q | rq [F4 G4 B4]q [F4 G4 B4]q | rq [E4 G4 C5]h" }] }, { clef: 'bass', voices: [{ notes: "C3q rq rq | G2q rq rq | G2q rq rq | C3q rh" }] }], under: ['I', '', '', 'I64', '', '', 'V7', '', '', 'I'], play: true, bpm: 132, label: "華爾滋：低音在 C 大調和弦之下於 C 與 G 之間交替，然後 V7 到 I" })}
      <p>四種四六和弦並排：</p>
      ${tbl(['type', 'bass', 'beat', "上方聲部"], [['cadential', "保持進入 V（5̂）", 'strong', "6 與 4 下行到 5 與 3"], ['passing', "經過音（級進、級進）", 'weak', "級進；重複五音"], ["持續音（鄰音）", 'held', 'weak', "上鄰音並回來"], ['arpeggiated', "在一個和弦之內跳進", 'any', 'hold']].map(r => [`<b>${r[0]}</b>`, r[1].replace('5̂', deg(5)), r[2], r[3]]))}`,
    cam: { target: [ST.arpeggiated, 1.8, 0], az: -4, el: 6, dist: 34 }, lit: 'arpeggiated', look: {}, scene: 'arpeggiated',
    fig: "一個和弦，其低音被琶音化",
  },
];

// the chord sounding in a scene's progression, for the plates
const nowIn = (s, key, p, from = 0, span = 0.75) => { const k = M.colAt(s, key, p.chords.length, from, span).k; return k >= 0 ? p.chords[k] : null; };
const nowFacts = (s, key, p, from, span) => { const c = nowIn(s, key, p, from, span); return c ? [['now', R(c.rn)], ["音符（S A T B）", c.n.map(sh).join(' ')], ['function', /64$/.test(c.rn) ? "四六和弦：裝飾性的" : fnOf(c.rn.replace(/\d+$/, '')) ?? '–']] : [['now', 'rest']]; };
const progFacts = p => [['key', KEY(p.key)], ['progression', prog(p)], ["聲部進行錯誤", `${M.errors(p).length}`]];
export const PLATES = {
  map: { text: "依功能排列的 C 大調和弦。主和弦是家；屬前和弦離開主和弦並走向屬和弦；屬和弦帶回主和弦。vi 位於主和弦欄，但可以作為較弱的屬前和弦繼續進行；iii 很少使用。樂句由左向右移動，結束在 I，或在阻礙進行中結束在 vi。", facts: s => { const a = M.phraseAt(s); return [['phrase', a.p.name], ['now', a.j >= 0 ? R(a.p.path[a.j][1]) : 'rest'], ['notes', a.j >= 0 ? T.roman(M.MAP_KEY, a.p.path[a.j][1]).names.map(n => sh(n + '4')).join(' ') : '–']]; } },
  flow: { text: "功能的通常順序：主、屬前、屬、主。在同一欄內移動沒有問題；從屬和弦退回屬前和弦（逆進行）在 18 世紀風格中應避免。", facts: () => [['order', "T → PD → D → T"], ['avoided', "D → PD"]] },
  pdMajor: { text: "連續兩個屬前和弦：IV，然後在同一個 F 低音上接 ii⁶（只有女高音聲部移動，C 到 D），然後 V 與 I。在 ii⁶ 中，重複低音，也就是和弦的三音。", facts: s => [...nowFacts(s, 'predom', M.PREDOM, 0, 0.375), ...progFacts(M.PREDOM)] },
  pdMinor: { text: "A 小調中的 ii°⁶：D 上的 B D F，其三音被重複。次女高音聲部的 F，6̂，在 V 中下行半音到 E。", facts: s => [...nowFacts(s, 'predom', M.PREDOM_MINOR, 0.5, 0.375), ...progFacts(M.PREDOM_MINOR)] },
  viProg: { text: "G 大調中的 I – vi – IV – V – I。低音以三度從 G 下行到 E 再到 C；每一步中有兩個上方聲部保持共同音。", facts: s => [...nowFacts(s, 'vi', M.VI), ...progFacts(M.VI)] },
  decProg: { text: "阻礙進行。V 進行到 vi：低音上行一級，而不是下行五度；導音仍然上行到主音，而 vi 的三音 D 被重複。幽靈是預期中的 I。", facts: s => [...nowFacts(s, 'deceptive', M.DECEPTIVE), ["在 vi 中被重複", sh(M.DECEPTIVE.chords[3].n[0]) + "（三音）"]] },
  sevProg: { text: "F 大調中的 ii⁶₅：B♭ 上的 G B♭ D F。七音 F 在次中音聲部中預備（從 I 保持），並在 V 中級進下行解決到 E。", facts: s => [...nowFacts(s, 'seventh', M.SEVENTH), ['seventh', `${sh(M.SEVENTH.chords[1].n[M.SEV_VOICE])} → ${sh(M.SEVENTH.chords[2].n[M.SEV_VOICE])}`], ['quality', Q7('F', 'ii7')]] },
  iiiMajor: { text: "iii 在女高音按 C、B、A 下行時為導音配和聲；接著進行到 IV。在 18 世紀風格中少見。", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT, 0, 0.375), ['iii', spell('C', 'iii')]] },
  iiiMinor: { text: "A 小調中的 III 是 C 大調：關係大調的主和弦，使用自然的 7̂ 構成（G，不是 G♯）。", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT_MINOR, 0.5, 0.375), ['III', spell('a', 'III')], ["關係大調", KEY(T.relative('a'))]] },
  cadences: { text: "三種終止式：C 大調的變格 IV–I；A 小調的弗里幾亞半終止 iv⁶–V（低音 F 到 E，半音，以紅色標示）；C 大調的阻礙 V–vi（低音 G 上行到 A，以藍色標示）。", facts: s => { const all = M.CADENCES.flatMap(c => c.p.chords.map(x => ({ ...x, name: c.name }))), k = M.colAt(s, 'cadences', all.length).k; return [['now', k >= 0 ? `${R(all[k].rn)} (${all[k].name})` : 'rest'], ...M.CADENCES.map(c => [c.name, prog(c.p)])]; } },
  cad64: { text: "G 大調中的 I – IV – V⁶₄–⁵₃ – I。四六和弦的音是 G、B 與 D，即主三和弦，但在 D 之上，它的作用是被裝飾的屬和弦。", facts: s => [...nowFacts(s, 'cad64', M.CAD64, 0, 0.375), ...progFacts(M.CAD64)] },
  susp: { text: "雙重掛留：在保持的 D 低音之上，六度音（B）下行到五度音（A），四度音（G）下行到三度音（F♯）。兩者都級進下行解決。", facts: () => [...M.SUSP.map(x => [`${x.fig} → ${x.res}`, `${sh(x.from)} → ${sh(x.to)}`]), ['bass', `${sh(M.CAD64.chords[M.CAD].n[3])}，保持並被重複`]] },
  retained: { text: "ii⁶₅ 進入 C 大調的終止四六：女高音的 C，即 ii⁶₅ 的七音，作為 G 之上的四度音保持，然後下行到 B。", facts: s => [...nowFacts(s, 'cad64', M.RETAINED, 0.5, 0.375), ...progFacts(M.RETAINED)] },
  passing: { text: "經過四六：I – V⁶₄ – I⁶。低音經過 C–D–E；四六和弦位於經過音上，其五音（D）被重複，每個聲部皆級進或保持。", facts: s => [...nowFacts(s, 'passing', M.PASSING), ['bass', M.PASSING.chords.map(c => sh(c.n[3])).join(' – ')]] },
  pedal: { text: "持續音四六：保持 C 低音之上的 I – IV⁶₄ – I。E 與 G 上行到 F 與 A，再回來。", facts: s => [...nowFacts(s, 'pedal', M.PEDAL), ['bass', `${sh(M.PEDAL.chords[0].n[3])}，保持`]] },
  arpeggiated: { text: "琶音四六：一個主和弦，其低音以 C–E–G 跳進，而上方聲部保持。四六和弦只是低音到達 G 的那一刻。", facts: s => [...nowFacts(s, 'arpeggiated', M.ARPEG), ['bass', M.ARPEG.chords.map(c => sh(c.n[3])).join(' – ')]] },
};
