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
    under, play: true, bpm, label: label ?? `${KEY(p.key)}：${p.chords.map(c => c.rn).join(', ')}，四声部` });
}
const fnOf = rn => ({ I: 'tonic', i: 'tonic', vi: "主和弦或下属功能和弦", VI: "主和弦或下属功能和弦", iii: "主和弦（少见）", III: "关系大调", IV: 'predominant', iv: 'predominant', ii: 'predominant', iio: 'predominant', V: 'dominant', viio: 'dominant' })[rn];
// the triads that hold a scale degree (major key): for harmonizing a soprano note
const HARM_KEY = 'C', TRIADS = ['I', 'ii', 'iii', 'IV', 'V', 'vi'];
const holders = d => { const n = T.name(T.keyScale(HARM_KEY)[d - 1]); return TRIADS.filter(rn => M.holds(HARM_KEY, rn).includes(n)); };
const Q7 = (k, rn) => T.QUALITY_NAMES[T.roman(k, rn).quality];

export const PAGES = [
  {
    kicker: "第 5 章", title: "和弦进行", sub: "下属功能、vi 和 iii、终止式，以及四六和弦",
    body: `
      <p class="lede">调内的和弦各有职责。主和弦是家；属和弦把音乐拉回主和弦；<b>下属功能和弦</b>（predominant）通向属和弦。乐句按这个顺序穿过它们：主和弦、下属功能和弦、属和弦、主和弦（T–PD–D–T）。</p>
      <p>图中按功能把${KEY(M.MAP_KEY)}的和弦分成四列，并带着四个乐句走过其中：${M.PHRASES.map(p => p.path.map(([, rn]) => R(rn)).join(' – ')).join('; ')}。每一步都向右移动，或停留在自己的列内：18 世纪风格的和弦进行很少从属功能倒退回下属功能。</p>
      ${tbl(['function', "和弦（大调）", "和弦（小调）"], [["主功能（T）", `${R('I')}；${R('vi')}作替代；${R('iii')}（少见）`, `${R('i')}; ${R('VI')}; ${R('III')}`], ["下属功能（PD）", `${R('IV')}、${R('ii')}（及其七和弦）；${R('vi')}（较弱）`, `${R('iv')}, ${R('iio6')}`], ["属功能（D）", `${R('V')}, ${R('V7')}, ${R('viio')}`, `${R('V')}, ${R('V7')}, ${R('viio')}`]])}
      ${listen(M.PHRASES.map(ph => ph.path.map(([, rn]) => `[${M.tileNotes(rn).map(n => T.transpose(n, '-P8')).join(' ')}]q`).join(' ') + ' rq').join(' '), { bpm: 84, text: "播放四个乐句" })}
      <p>本章在上一章的主-属乐句中加入下属功能和弦：IV 和 ii、它们的七和弦、下中音和弦与中音和弦、使用下属功能和弦的终止式，以及二转位三和弦，即<b>四六和弦</b>，可以出现的四种方式。</p>`,
    cam: { target: [ST.map, -0.6, 0], az: -4, el: 10, dist: 66 }, lit: 'map', look: {}, scene: 'map',
    fig: "主和弦、下属功能和弦、属和弦、主和弦",
  },
  {
    kicker: '5.1', title: "下属功能", sub: "IV 和 ii 通向属和弦",
    body: `
      <p class="lede">乐句可以直接从主和弦到属和弦再回来（T–D–T）。在属和弦之前插入<b>下属功能和弦</b>（T–PD–D–T），会先离主和弦更远，因此经过属和弦的回归更强地确立了调性。</p>
      <p>两个下属功能和弦是<b>下属和弦</b>${R('IV')}（C 大调中的${spell('C', 'IV')}）和<b>上主和弦</b>${R('ii')}（${spell('C', 'ii')}）。它们共有${deg(4)}和${deg(6)}，而且通常都把${deg(4)}放在低音，低音随后在属和弦之下上行级进到${deg(5)}：原位的${R('IV')}，或第一转位的${R('ii')}即${R('ii6')}。</p>
      ${satb(M.PREDOM, { label: "C 大调：I、IV、ii6、V、I，四声部" })}
      <p>这里下属功能区包含两个和弦：${R('IV')}在同一个低音 F 之上进行到${R('ii6')}，只有高音声部变化（C 到 D）。作曲家就是这样工作的：T–PD–D–T 的<b>背景</b>在<b>表层</b>（前景）上由更多的和弦来充实，每个功能区都以遵循调性音乐惯例的多种组合来扩展。</p>
      <ul>
        <li>${R('IV')}–${R('V')}没有共同音：让上方声部下行，与上行的低音反向进行，以避免平行五度和八度。</li>
        <li>在${R('ii6')}中，重复低音（${deg(4)}），即和弦的三音。</li>
        <li>顺序是关键：属和弦通常不会退回到下属功能和弦（${R('V')}–${R('IV')}是<b>逆行进行</b>，在 18 世纪风格中要避免）。</li>
      </ul>`,
    cam: { target: [ST.predom, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMajor', look: {}, scene: 'predom',
    fig: "C 大调中的下属功能和弦",
  },
  {
    kicker: '5.1', title: "小调中的下属功能和弦，以及在旋律之下", sub: "iv 与 ii°⁶；为高音声部的音选择下属功能和弦",
    body: `
      <p class="lede">在小调中，下属功能和弦是<b>${R('iv')}</b>（小三和弦）和<b>${R('iio')}</b>（减三和弦）。${R('iio')}几乎总是用第一转位${R('iio6')}，这样它的减五度就不会出现在低音。</p>
      ${satb(M.IV_MINOR, { label: "A 小调：i、iv、V、i，四声部" })}
      ${satb(M.PREDOM_MINOR, { label: "A 小调：i、ii°6、V、i，四声部" })}
      <p>在${KEY('a')}中，${R('iv')}是${spell('a', 'iv')}，${R('iio6')}是 D 上的${spell('a', 'iio')}。两者都保持${deg(6)}，即 F，它在属和弦中下行半音到${deg(5)}，即 E（图中为蓝色）。绝不要把${deg(6)}上行到升高的导音 G♯：这种旋律上的增二度是声部进行的错误。</p>
      <p><b>为旋律配和声。</b>选择包含高音声部那个音的下属功能和弦。在大调中：</p>
      ${tbl(['soprano', "保持它的下属功能和弦", "其他三和弦"], [4, 6, 2, 1].map(d => [deg(d), holders(d).filter(r => ['IV', 'ii'].includes(r)).map(R).join(', ') || '–', holders(d).filter(r => !['IV', 'ii'].includes(r)).map(R).join(', ')]))}
      <p>属和弦之前的高音声部${deg(4)}或${deg(6)}自然地配${R('IV')}或${R('ii')}；${deg(2)}配${R('ii')}；${deg(1)}配${R('IV')}。然后低音，通常是${deg(4)}，上行到${deg(5)}来配 V。</p>`,
    cam: { target: [ST.predom, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMinor', look: {}, scene: 'predom',
    fig: "A 小调中的 ii°⁶",
  },
  {
    kicker: '5.2', title: "下中音", sub: "vi：主功能的替代，或较弱的下属功能",
    body: `
      <p class="lede">下中音三和弦${R('vi')}（小调中为${R('VI')}）与主和弦共有两个音，与下属和弦也共有两个音。它可以代替主和弦，或自身作为较弱的下属功能继续通向下属功能和弦。</p>
      ${tbl(['chord', `in ${KEY('G')}`, "与 vi 共有"], ['I', 'vi', 'IV'].map(rn => [R(rn), spell('G', rn), rn === 'vi' ? '–' : M.holds('G', rn).filter(n => M.holds('G', 'vi').includes(n)).map(n => sh(n + '4')).join(', ')]))}
      <p>它通常的位置在主和弦与下属功能和弦之间，低音以三度下行，${deg(1)}–${deg(6)}–${deg(4)}：${prog(M.VI)}。</p>
      ${satb(M.VI, { label: "G 大调：I、vi、IV、V、I，四声部" })}
      <p>从${R('I')}到${R('vi')}，两个上方声部保持共同音，一个声部级进上行；从${R('vi')}到${R('IV')}，同样有两个声部保持。在小调中，${R('VI')}是建立在降低的${deg(6)}上的大三和弦（A 小调中为${spell('a', 'VI')}），作用相同。</p>
      <p>因为${R('vi')}可以被听作主和弦，所以进行到它而不是${R('I')}的属和弦会让人感到意外：见下一页。</p>`,
    cam: { target: [ST.vi, 1.8, 0], az: -4, el: 6, dist: 40 }, lit: 'viProg', look: {}, scene: 'vi',
    fig: "I – vi – IV – V – I",
  },
  {
    kicker: '5.2', title: "阻碍进行", sub: "V 到 vi，而不是 V 到 I",
    body: `
      <p class="lede">有些进行很有特色，因此有了名称。在<b>阻碍进行</b>中，属和弦进行到主和弦以外的和弦，几乎总是下中音和弦：大调中为${R('V')}–${R('vi')}，小调中为${R('V')}–${R('VI')}。</p>
      ${satb(M.DECEPTIVE, { label: "D 大调：I、IV、V、vi，四声部" })}
      <p>本应从${deg(5)}下行到${deg(1)}的低音，级进上行到${deg(6)}（图中为红色）；虚影和弦就是耳朵所预期的${R('I')}。上方声部的表现就像主和弦到来了一样：</p>
      <ul>
        <li>导音上行到${deg(1)}（蓝色），${deg(2)}下行到${deg(1)}；</li>
        <li>其余声部下行，因此${R('vi')}的<b>三音</b>（主音）被重复；</li>
        <li>上方声部与上行的低音反向进行，这样避免了平行五度和八度。</li>
      </ul>
      <p>在小调中，重复三音更为重要：导音如果不上行到主音，而去别处，就会形成增二度。</p>
      ${satb(M.DECEPTIVE_MINOR, { label: "A 小调：i、iv、V、VI，四声部" })}`,
    cam: { target: [ST.deceptive + 0.6, 1.8, 0], az: -4, el: 6, dist: 42 }, lit: 'decProg', look: {}, scene: 'deceptive',
    fig: "V – vi，以及没有到来的 I",
  },
  {
    kicker: '5.3', title: "下属功能七和弦", sub: "ii⁷ 和 IV⁷：经过准备并下行的七音",
    body: `
      <p class="lede">在下属功能三和弦上加一个七音，并不改变它的功能。${R('ii7')}及其第一转位${R('ii65')}（低音为${deg(4)}，如${R('IV')}和${R('ii6')}）最为常见；${R('IV7')}也会出现。</p>
      ${tbl(['chord', "在大调中", "在小调中"], [['ii7', 'iiø7'], ['IV7', 'iv7']].map(([maj, min]) => [`${R(maj)} / ${R(min.replace('ø7', 'ø7'))}`, `${Q7('F', maj)}：F 大调中的${spell('F', maj)}`, `${Q7('a', min)}：A 小调中的${spell('a', min)}`]))}
      <p>与大多数七和弦一样，<b>和弦七音下行级进解决</b>。它通常还要经过<b>准备</b>：同一个音高在同一声部中已在前一个和弦里出现。在例子中，次中音的 F 从${R('I')}保持而来，并在${R('V')}中下行到 E。</p>
      ${satb(M.SEVENTH, { label: "F 大调：I、ii65、V、I，四声部；次中音的 F 保持，然后下行到 E" })}
      <p>七音也可以被<b>保留</b>：在同一声部中保持到下一个和弦，然后才解决。当${R('ii7')}或${R('ii65')}进行到终止四六和弦时就会这样，七音成为低音上方的四度音，然后下行（5.6）：</p>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C 大调：I、ii65、V 六四五三、I；高音声部的 C 保持，然后下行到 B" })}`,
    cam: { target: [ST.seventh, 1.8, 0], az: -4, el: 6, dist: 38 }, lit: 'sevProg', look: {}, scene: 'seventh',
    fig: "ii⁶₅：七音保持，然后下行",
  },
  {
    kicker: '5.4', title: "中音", sub: "iii，在大调中少见；III，小调中的关系大调",
    body: `
      <p class="lede">中音三和弦在 18 世纪的和弦进行中很少使用。在大调中，${R('iii')}（C 大调中为${spell('C', 'iii')}）与主和弦共有两个音，与属和弦也共有两个音，因此它既不明确地离开主和弦，也不推动向属和弦的进行。</p>
      <p>当${R('iii')}确实出现时，它通常在高音声部从${deg(1)}下行向${deg(6)}时为${deg(7)}配和声，然后进行到${R('IV')}或${R('vi')}（图中为蓝色）：</p>
      ${satb(M.MEDIANT, { label: "C 大调：I、iii、IV、V、I，四声部" })}
      <p>在小调中，中音和弦更常见。${R('III')}是建立在降低的${deg(3)}上的大三和弦，用自然${deg(7)}构成（A 小调中为${spell('a', 'III')}，还原 G，而不是 G♯），它是<b>关系大调</b>的主三和弦。进行到${R('III')}的小调乐句会倾向那个调。</p>
      ${satb(M.MEDIANT_MINOR, { label: "A 小调：i、III、iv、V、i，四声部" })}`,
    cam: { target: [ST.mediant, -0.6, 0], az: -4, el: 6, dist: 68 }, lit: 'iiiMajor', look: {}, scene: 'mediant',
    fig: "C 大调中的 iii；A 小调中的 III",
  },
  {
    kicker: '5.5', title: "终止式与下属功能", sub: "变格终止、弗里吉亚半终止和阻碍终止",
    body: `
      <p class="lede">正格终止（${R('V')}–${R('I')}）和半终止（停在${R('V')}上）用属和弦结束乐句。另外三种终止式涉及下属功能和弦，或者替换了主和弦。</p>
      <ul>
        <li><b>变格终止</b>：${R('IV')}–${R('I')}（小调中为${R('iv')}–${R('i')}）。下属功能和弦直接到主和弦；它常常紧接在正格终止之后，作为简短的延伸。</li>
        <li><b>弗里吉亚半终止</b>：${R('iv6')}–${R('V')}，<b>只用于小调</b>。低音下行半音，${deg(6)}到${deg(5)}，而高音声部常常上行到${deg(5)}，外声部从六度向外扩展到八度。低音的半音下行让人想起弗里吉亚调式，因此得名。</li>
        <li><b>阻碍终止</b>：乐句结尾处的${R('V')}–${R('vi')}（${R('V')}–${R('VI')}）。它在应当出现主和弦的地方放上一个非主和弦，从而回避了正格终止的${R('V')}–${R('I')}，所以乐句必须继续。</li>
      </ul>
      ${M.CADENCES.map(c => satb(c.p, { label: `${KEY(c.p.key)}中的${c.name}终止：${c.p.chords.map(x => x.rn).join(', ')}` })).join(' ')}
      <p>在考试中，根据最后两个和弦来辨认终止式：听低音。下行五度（或上行四度）到主音是正格终止；${deg(4)}到${deg(1)}是变格终止；在小调中半音下行到${deg(5)}是弗里吉亚终止；从${deg(5)}级进上行到${deg(6)}是阻碍终止。</p>`,
    cam: { target: [ST.cadences, 1.8, 0], az: -4, el: 6, dist: 44 }, lit: 'cadences', look: {}, scene: 'cadences',
    fig: "变格终止、弗里吉亚半终止、阻碍终止",
  },
  {
    kicker: '5.6', title: "终止四六和弦", sub: "V⁶₄–⁵₃：属和弦之上的双重挂留",
    body: `
      <p class="lede">第二转位的三和弦，即<b>四六和弦</b>，低音是它的五音，上方有一个四度。由于那个四度与低音构成不协和，四六和弦只出现在四种情况下：<b>终止</b>、<b>持续音</b>（辅助）、<b>经过</b>和<b>琶音</b>。</p>
      <p><b>终止四六和弦</b>紧接在属和弦之前，常常出现在终止式处。它的音是主三和弦的音，但并不起主和弦的作用：在属和弦自己的低音上，它的六度和四度级进下行到${R('V')}的五度和三度。它是属和弦的装饰，是一个双重挂留。</p>
      ${satb(M.CAD64, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'IV', 'V64', '5/3', 'I'], label: "G 大调：I、IV、V 六四五三、I；低音 D 保持，B 下行到 A，G 下行到升 F" })}
      <p>在${KEY('G')}中，在保持的低音 D 之上：六度${sh(M.SUSP[0].from)}下行到${sh(M.SUSP[0].to)}；四度${sh(M.SUSP[1].from)}下行到${sh(M.SUSP[1].to)}。因此它的标记是${R('V')}，数字为 <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub>：一个属和弦，上方声部在运动。</p>
      <p>它位于<b>更强的拍</b>上，强于它解决到的${R('V')}：这里在第 1 拍，${R('V')}在第 3 拍。</p>`,
    cam: { target: [ST.cad64, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'susp', look: {}, scene: 'cad64',
    fig: "六到五，四到三",
  },
  {
    kicker: '5.6', title: "写作终止四六和弦", sub: "进入、重复、解决、数字低音",
    body: `
      <p class="lede">终止四六和弦跟在下属功能和弦（${R('IV')}、${R('ii6')}、${R('ii65')}）之后，并在同一个低音上解决到${R('V')}或${R('V7')}。</p>
      <ul>
        <li><b>重复低音</b>，${deg(5)}，即保持进入${R('V')}的那个音。</li>
        <li><b>低音上方的六度和四度总是下行级进解决</b>，到五度和三度；重复低音的那个声部通常保持。</li>
        <li>把它放在比${R('V')}更强的拍上。</li>
        <li>在<b>数字低音</b>中，一个低音下面的 <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub> 恰恰表示这一点：6 移到 5，4 移到 3。</li>
      </ul>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C 大调：I、ii65、V 六四五三、I，四声部" })}
      <p>从${R('ii65')}开始，和弦七音 C 可以保持进入四六和弦，在那里它是 G 上方的四度，然后与其余声部的解决一起下行到 B（图中为红色）。七音仍然下行级进解决；只是被延迟了。</p>
      <p>常见错误：四六和弦在弱拍上，后面的${R('V')}却在强拍上；四度上行而不是下行；以及把四六和弦当作主和弦，进行到${R('IV')}或${R('vi')}而不是${R('V')}。</p>`,
    cam: { target: [ST.cad64, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'retained', look: {}, scene: 'cad64',
    fig: "ii⁶₅ 进入 V⁶₄–⁵₃",
  },
  {
    kicker: '5.7', title: "经过四六和弦", sub: "为低音中的经过音配和声",
    body: `
      <p class="lede"><b>经过四六和弦</b>为低音中三个音的音阶片段的中间音配和声，无论上行还是下行：这个低音是经过音，四六和弦就建立在它上面。</p>
      ${satb(M.PASSING, { durs: ['h', 'q', 'h.'], time: '3/4', label: "C 大调：I、V 四六、I6；低音上行 C、D、E" })}
      <p>在${prog(M.PASSING)}中，低音在改变转位的主和弦之下爬升${M.PASSING.chords.map(c => sh(c.n[3])).join('–')}；${R('V64')}（${spell('C', 'V')}）填补空隙。反过来，${R('I6')}–${R('V64')}–${R('I')}则是下行。</p>
      <ul>
        <li>它落在<b>弱拍</b>上。</li>
        <li><b>重复和弦的五音</b>：即低音。</li>
        <li><b>所有声部都级进</b>（或保持共同音）。</li>
      </ul>
      <p>同一个低音经过音也可以用${R('viio6')}来配和声：${R('I')}–${R('viio6')}–${R('I6')}。</p>`,
    cam: { target: [ST.passing, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'passing', look: {}, scene: 'passing',
    fig: "经过低音之上的四六和弦",
  },
  {
    kicker: '5.7', title: "持续音四六和弦", sub: "在保持的低音上的辅助音运动",
    body: `
      <p class="lede">在<b>持续音</b>（或<b>辅助</b>）<b>四六和弦</b>中，低音不动，而原位三和弦的三音和五音级进上行到它们的上方邻音，再回来。</p>
      ${satb(M.PEDAL, { durs: ['q', 'q', 'h'], time: '4/4', label: "C 大调：I、IV 四六、I，在保持的 C 上" })}
      <p>在主音 C 之上，E 上行到 F，G 上行到 A，形成${R('IV64')}（低音为 C 时是${spell('C', 'IV')}），然后两者都落回。在属音低音上，同样的运动给出${R('V')}–${R('I64')}–${R('V')}。</p>
      <ul>
        <li>四六和弦通常落在<b>弱拍</b>上，处于同一个和弦的两次陈述之间。</li>
        <li>低音保持（持续音），并在四六和弦中被重复。</li>
        <li>只有两个邻音声部移动；另一个上方声部保持。</li>
      </ul>`,
    cam: { target: [ST.pedal, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'pedal', look: {}, scene: 'pedal',
    fig: "持续音上的邻音",
  },
  {
    kicker: '5.7', title: "琶音四六和弦", sub: "低音琶音式地奏出一个和弦",
    body: `
      <p class="lede"><b>琶音四六和弦</b>是低音勾勒三和弦、上方声部保持时的副产品：当低音到达五音时，和弦有一瞬间处于第二转位，但并没有新的和声到来。</p>
      ${satb(M.ARPEG, { durs: ['q', 'q', 'q', 'q'], time: '4/4', label: "C 大调：I、I6、I 四六、I；低音琶音 C、E、G" })}
      <p>低音可以琶音式地奏出整个三和弦，如上图，也可以在根音和五音之间交替，如华尔兹或进行曲的伴奏：</p>
      ${score({ key: 'C', time: '3/4', staves: [{ clef: 'treble', voices: [{ notes: "rq [E4 G4 C5]q [E4 G4 C5]q | rq [E4 G4 C5]q [E4 G4 C5]q | rq [F4 G4 B4]q [F4 G4 B4]q | rq [E4 G4 C5]h" }] }, { clef: 'bass', voices: [{ notes: "C3q rq rq | G2q rq rq | G2q rq rq | C3q rh" }] }], under: ['I', '', '', 'I64', '', '', 'V7', '', '', 'I'], play: true, bpm: 132, label: "华尔兹：低音在 C 大调和弦下于 C 与 G 之间交替，然后 V7 到 I" })}
      <p>四种四六和弦并列比较：</p>
      ${tbl(['type', 'bass', 'beat', "上方声部"], [['cadential', "保持进入 V（5̂）", 'strong', "6 和 4 下行到 5 和 3"], ['passing', "经过音（级进、级进）", 'weak', "级进；五音被重复"], ["持续音（辅助）", 'held', 'weak', "上方邻音，再回来"], ['arpeggiated', "在一个和弦内跳进", 'any', 'hold']].map(r => [`<b>${r[0]}</b>`, r[1].replace('5̂', deg(5)), r[2], r[3]]))}`,
    cam: { target: [ST.arpeggiated, 1.8, 0], az: -4, el: 6, dist: 34 }, lit: 'arpeggiated', look: {}, scene: 'arpeggiated',
    fig: "一个和弦，其低音为琶音",
  },
];

// the chord sounding in a scene's progression, for the plates
const nowIn = (s, key, p, from = 0, span = 0.75) => { const k = M.colAt(s, key, p.chords.length, from, span).k; return k >= 0 ? p.chords[k] : null; };
const nowFacts = (s, key, p, from, span) => { const c = nowIn(s, key, p, from, span); return c ? [['now', R(c.rn)], ["音（S A T B）", c.n.map(sh).join(' ')], ['function', /64$/.test(c.rn) ? "四六和弦：装饰性的" : fnOf(c.rn.replace(/\d+$/, '')) ?? '–']] : [['now', 'rest']]; };
const progFacts = p => [['key', KEY(p.key)], ['progression', prog(p)], ["声部进行错误", `${M.errors(p).length}`]];
export const PLATES = {
  map: { text: "C 大调的和弦按功能分类。主和弦是家；下属功能和弦把音乐引开并引向属和弦；属功能和弦把音乐引回主和弦。vi 位于主功能列，但可以作为较弱的下属功能继续进行；iii 很少使用。乐句从左向右进行，结束在 I，或在阻碍进行中结束在 vi。", facts: s => { const a = M.phraseAt(s); return [['phrase', a.p.name], ['now', a.j >= 0 ? R(a.p.path[a.j][1]) : 'rest'], ['notes', a.j >= 0 ? T.roman(M.MAP_KEY, a.p.path[a.j][1]).names.map(n => sh(n + '4')).join(' ') : '–']]; } },
  flow: { text: "功能的通常顺序：主功能、下属功能、属功能、主功能。在同一列内移动没有问题；从属功能退回下属功能（逆行进行）在 18 世纪风格中要避免。", facts: () => [['order', "T → PD → D → T"], ['avoided', "D → PD"]] },
  pdMajor: { text: "连续两个下属功能和弦：IV，然后是同一低音 F 上的 ii⁶（只有高音声部移动，C 到 D），然后是 V 和 I。在 ii⁶ 中，低音即和弦的三音被重复。", facts: s => [...nowFacts(s, 'predom', M.PREDOM, 0, 0.375), ...progFacts(M.PREDOM)] },
  pdMinor: { text: "A 小调中的 ii°⁶：D 上的 B D F，其三音被重复。中音声部的 F（6̂）下行半音到 V 中的 E。", facts: s => [...nowFacts(s, 'predom', M.PREDOM_MINOR, 0.5, 0.375), ...progFacts(M.PREDOM_MINOR)] },
  viProg: { text: "G 大调中的 I – vi – IV – V – I。低音以三度从 G 下行到 E 再到 C；每一步中，两个上方声部保持它们的共同音。", facts: s => [...nowFacts(s, 'vi', M.VI), ...progFacts(M.VI)] },
  decProg: { text: "阻碍进行。V 进行到 vi：低音级进上行，而不是下行五度；导音仍然上行到主音，vi 的三音 D 被重复。虚影是预期的 I。", facts: s => [...nowFacts(s, 'deceptive', M.DECEPTIVE), ["在 vi 中被重复", sh(M.DECEPTIVE.chords[3].n[0]) + " （三音）"]] },
  sevProg: { text: "F 大调中的 ii⁶₅：B♭ 上的 G B♭ D F。七音 F 在次中音声部中经过准备（从 I 保持而来），并下行级进解决到 V 中的 E。", facts: s => [...nowFacts(s, 'seventh', M.SEVENTH), ['seventh', `${sh(M.SEVENTH.chords[1].n[M.SEV_VOICE])} → ${sh(M.SEVENTH.chords[2].n[M.SEV_VOICE])}`], ['quality', Q7('F', 'ii7')]] },
  iiiMajor: { text: "当高音声部 C、B、A 下行时，iii 为导音配和声；它继续进行到 IV。在 18 世纪风格中少见。", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT, 0, 0.375), ['iii', spell('C', 'iii')]] },
  iiiMinor: { text: "A 小调中的 III 是 C 大调：关系大调的主音，用自然 7̂（G，不是 G♯）构成。", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT_MINOR, 0.5, 0.375), ['III', spell('a', 'III')], ["关系大调", KEY(T.relative('a'))]] },
  cadences: { text: "三种终止式：C 大调中的变格终止 IV–I；A 小调中的弗里吉亚半终止 iv⁶–V（低音 F 到 E，半音，红色）；C 大调中的阻碍终止 V–vi（低音 G 上行到 A，蓝色）。", facts: s => { const all = M.CADENCES.flatMap(c => c.p.chords.map(x => ({ ...x, name: c.name }))), k = M.colAt(s, 'cadences', all.length).k; return [['now', k >= 0 ? `${R(all[k].rn)} (${all[k].name})` : 'rest'], ...M.CADENCES.map(c => [c.name, prog(c.p)])]; } },
  cad64: { text: "G 大调中的 I – IV – V⁶₄–⁵₃ – I。四六和弦的音是 G、B 和 D，即主三和弦，但在 D 之上它起装饰过的属和弦的作用。", facts: s => [...nowFacts(s, 'cad64', M.CAD64, 0, 0.375), ...progFacts(M.CAD64)] },
  susp: { text: "双重挂留：在保持的低音 D 之上，六度（B）下行到五度（A），四度（G）下行到三度（F♯）。两者都下行级进解决。", facts: () => [...M.SUSP.map(x => [`${x.fig} → ${x.res}`, `${sh(x.from)} → ${sh(x.to)}`]), ['bass', `${sh(M.CAD64.chords[M.CAD].n[3])}，保持并重复`]] },
  retained: { text: "ii⁶₅ 进入 C 大调的终止四六和弦：高音声部的 C 是 ii⁶₅ 的七音，作为 G 上方的四度被保持，然后下行到 B。", facts: s => [...nowFacts(s, 'cad64', M.RETAINED, 0.5, 0.375), ...progFacts(M.RETAINED)] },
  passing: { text: "经过四六和弦：I – V⁶₄ – I⁶。低音经过 C–D–E；四六和弦建立在经过音上，其五音（D）被重复，每个声部级进或保持。", facts: s => [...nowFacts(s, 'passing', M.PASSING), ['bass', M.PASSING.chords.map(c => sh(c.n[3])).join(' – ')]] },
  pedal: { text: "持续音四六和弦：I – IV⁶₄ – I，在保持的 C 上。E 和 G 上行到 F 和 A，再回来。", facts: s => [...nowFacts(s, 'pedal', M.PEDAL), ['bass', `${sh(M.PEDAL.chords[0].n[3])}，保持`]] },
  arpeggiated: { text: "琶音四六和弦：一个主和弦，其低音跳进 C–E–G，而上方声部保持。四六和弦只是低音到达 G 的那一刻。", facts: s => [...nowFacts(s, 'arpeggiated', M.ARPEG), ['bass', M.ARPEG.chords.map(c => sh(c.n[3])).join(' – ')]] },
};
