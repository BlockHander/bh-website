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
    kicker: "3장", title: "3화음과 7화음", sub: "화음의 종류, 로마 숫자, 전위, 숫자 저음",
    body: `
      <p class="lede">화음은 세 개 이상의 음이 함께 들리는 것이다. 이 과정에서 배우는 음악에서 화음은 3도를 쌓아 만들며, 네 가지 기호로 어떤 화음이든 나타낼 수 있다. 근음, 종류(화음의 질), 조 안에서의 음계 위 도수, 그리고 베이스에 어느 음이 있는지이다.</p>
      <p>그림은 C 장조의 화음 네 개를 연주한다. 각 화음은 오선 위의 쌓인 음(모든 음이 바로 아래 음의 윗줄 또는 윗간에 놓인다)과 건반 위의 눌린 건반으로 나타나며, 근음은 빨간색이다.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${ch(M.OPEN[0].notes, 'h')} ${ch(M.OPEN[1].notes, 'h')} | ${ch(M.OPEN[2].notes, 'h')} ${ch(M.OPEN[3].notes, 'h')} | ${ch(M.OPEN[0].notes)}`, under: [...M.OPEN_PROG, 'I'], play: true, bpm: 72, label: "C 장조에서 I, vi, IV, V7, I를 온음표와 2분음표로 쌓고 로마 숫자를 붙인 것" })}
      <p>이 장에서는 화음을 세 가지 방식으로 부른다. <b>종류</b>(장, 단, 감, 증, 그리고 다섯 가지 7화음)는 쌓인 음정을 설명한다. <b>로마 숫자</b>는 근음의 음계 위 도수를 나타내고, 대소문자와 기호로 화음의 종류도 나타낸다. 바로크 시대의 약식 표기인 숫자 저음에서 나온 <b>아라비아 숫자</b>는 베이스에 어떤 화음 구성음이 있는지 보여 준다.</p>
      <p>시험은 이 세 가지를 모두 악보와 청음으로 묻는다. 객관식 문제의 약 절반이 듣는 문제이고, 화성 받아쓰기와 숫자 저음 문제는 로마 숫자와 숫자로 답한다.</p>`,
    cam: { target: [ST.open + 0.2, 1.4, 0], az: -4, el: 18, dist: 56 }, lit: 'progression', look: {}, scene: 'open',
    fig: "3도로 쌓은 화음 네 개",
  },
  {
    kicker: '3.1', title: "화음이란 무엇인가", sub: "3도 쌓기, 근음, 3음, 5음, 7음",
    body: `
      <p class="lede"><b>화음</b>은 세 개 이상의 음이 함께 울리는 것이다. 이 말은 차례로 들리지만 귀가 하나로 묶어 듣는 음들, 대개 <b>아르페지오</b>(화음을 한 음씩 연주하는 것)도 포함한다.</p>
      <p>서양 음악에는 기본적으로 두 종류가 있으며, 둘 다 <b>3도 쌓기</b>, 즉 오선의 이웃한 줄끼리 또는 이웃한 간끼리의 음으로 만든다.</p>
      <ul>
        <li><b>3화음</b>은 서로 다른 세 음으로 이루어진다. 3도에 3도를 더한 것이다.</li>
        <li><b>7화음</b>은 네 음으로 이루어진다. 맨 위에 3도가 하나 더 있다.</li>
      </ul>
      <p>이렇게 쌓으면 각 <b>화음 구성음</b>에 이름이 생긴다. 화음이 시작되는 맨 아래 음이 <b>근음</b>이고, 그 위로 <b>3음</b>, <b>5음</b>, 그리고 7화음에서는 <b>7음</b>이 오며, 이름은 근음 위의 음정에서 따온다. 그림에서 ${names(G7)}은(는) ${sh(G7[0])}에서 쌓여 올라간다: ${M.STACK_IVL.slice(1).map((iv, i) => `${M.ROLES[i + 1]} ${sh(G7[i + 1])}은(는) 그 위 ${iv.long}이다`).join(', ')}.</p>
      ${score({ clef: 'treble', notes: `${CTRI.map(n => n + 'q').join(' ')} ${ch(CTRI, 'h')} | ${G7.map(n => n + 'q').join(' ')} ${ch(G7)}`, under: ['root', 'third', 'fifth', 'triad', 'root', 'third', 'fifth', 'seventh', "7화음"], play: true, bpm: 88, label: "C 장3화음과 G 7화음을 각각 아르페지오로 연주한 뒤 함께 울린다" })}
      <p>화음이 어떻게 벌려 놓이거나 재배열되어도 구성음의 이름은 음에 그대로 붙어 있다. ${sh(G7[0])}은(는) 어떤 옥타브, 어떤 성부에 있어도 이 화음의 근음이다. 같은 음이름이 두 번 나오는 중복음은 구성음을 늘리지 않는다.</p>`,
    cam: { target: [ST.stack + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'members', look: {}, scene: 'stack',
    fig: "근음, 3음, 5음, 7음",
  },
  {
    kicker: '3.1', title: "3화음의 종류", sub: "장, 단, 감, 증",
    body: `
      <p class="lede">3화음의 두 3도는 각각 장3도(반음 4개) 또는 단3도(반음 3개)가 될 수 있다. 이 네 가지 조합이 3화음의 네 가지 <b>종류</b>이며, 저마다 고유한 소리를 낸다.</p>
      ${tbl(['quality', 'symbol', "아래 3도", "위 3도", 'fifth', "C 위"], M.TRIADS.map(t => [t.name, { M: 'M', m: 'm', d: "d 또는 °", A: "A 또는 +" }[t.q], t.thirds[0].name, t.thirds[1].name, t.fifth.name, names(t.notes)]))}
      <p>장3화음과 단3화음은 완전5도를 공유하고 3음에서 다르다. 장3화음은 아래에 장3도가, 단3화음은 아래에 단3도가 있다. 감3화음은 단3도 두 개를 쌓으므로 5음이 감5도이고, 증3화음은 장3도 두 개를 쌓으므로 5음이 증5도이다. 그림은 근음을 C에 두고 3도만 바꾸며, 3도는 오선 옆의 블록으로 커졌다 작아진다.</p>
      ${score({ clef: 'treble', notes: M.TRIADS.map(t => ch(t.notes, 'h')).join(' '), under: M.TRIADS.map(t => t.name), play: true, bpm: 60, label: "C 위의 장, 단, 감, 증 3화음" })}
      <p>귀로 들으면 장3화음은 밝고 안정적이고, 단3화음은 더 어둡지만 여전히 안정적이다. 감3화음은 불협화음인 5음 때문에 긴장되며, 증3화음은 여러 방향으로 갈 수 있을 것처럼 불안정하다.</p>
      <p>리드 시트에서는 근음의 음이름과 종류의 약어로 3화음을 나타낸다: ${M.TRIADS.map(t => `<b>${M.leadSym('C', t.q)}</b> (C ${t.name})`).join(', ')}. 감3화음은 C°로도, 증3화음은 Caug로도 쓴다.</p>
      ${listen(M.TRIADS.map(t => ch(t.notes, 'h')).reverse().join(' '), { bpm: 60, text: "같은 네 개를 거꾸로 배열한 것" })}`,
    cam: { target: [ST.quality - 1.0, 1.2, 0], az: -4, el: 16, dist: 50 }, lit: 'thirds', look: {}, scene: 'quality',
    fig: "두 개의 3도, 네 가지 종류",
  },
  {
    kicker: '3.2', title: "장조의 온음계적 3화음", sub: "모든 음계 도수 위의 3화음, 로마 숫자",
    body: `
      <p class="lede">조의 음계 각 도수 위에 그 조의 음만으로 쌓은 3화음을 <b>온음계적</b> 3화음이라고 한다. 한 조에는 일곱 개가 있으며, <b>로마 숫자</b>는 각 화음을 근음의 도수로 나타낸다.</p>
      <p>대소문자가 종류를 보여 준다. 장3화음은 <b>대문자</b>, 단3화음은 <b>소문자</b>이며, °가 붙은 소문자는 감3화음, +가 붙은 대문자는 증3화음이다. 모든 장조에서 패턴은 같다.</p>
      ${tbl(['degree', ...M.MAJOR.map(c => deg(c.d))], [['triad', ...M.MAJOR.map(c => rn(c.num))], ['quality', ...M.MAJOR.map(c => c.q)], ["D 장조에서", ...M.MAJOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MAJ_KEY, notes: M.MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MAJOR.map(c => c.num), play: true, bpm: 80, label: "D 장조의 온음계적 3화음 일곱 개와 그 로마 숫자" })}
      <p>장3화음 셋(I, IV, V), 단3화음 셋(ii, iii, vi), 감3화음 하나(vii°). 종류는 조가 아니라 음계의 반음이 어디에 있느냐에서 결정된다. C 장조는 흰 건반만으로도 같은 패턴이 나온다.</p>
      <p>화음은 근음의 음계 위 도수 이름으로도 부른다. <b>으뜸</b>화음(I), <b>위으뜸</b>화음(ii), <b>가온</b>화음(iii), <b>버금딸림</b>화음(IV), <b>딸림</b>화음(V), <b>버금가온</b>화음(vi), <b>이끈음</b>화음(vii°)이다.</p>`,
    cam: { target: [ST.major - 0.2, 1.6, 0], az: -3, el: 16, dist: 62 }, lit: 'majorTriads', look: {}, scene: 'major',
    fig: "D 장조의 3화음",
  },
  {
    kicker: '3.2', title: "단조의 온음계적 3화음", sub: "올린 이끈음이 V를 장3화음으로, vii°를 감3화음으로 만든다",
    body: `
      <p class="lede">단조는 음계의 형태를 둘 이상 쓴다. ${deg(5)}와(과) ${deg(7)} 위의 화음은 보통 화성 단음계의 <b>올린 이끈음</b>을 쓰고, 나머지는 자연 단음계에서 온다.</p>
      ${tbl(['degree', ...M.MINOR.map(c => deg(c.d))], [['triad', ...M.MINOR.map(c => rn(c.num))], ['quality', ...M.MINOR.map(c => c.q)], ["D 단조에서", ...M.MINOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MIN_KEY, notes: M.MINOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MINOR.map(c => c.num), play: true, bpm: 80, label: "D 단조의 온음계적 3화음 일곱 개. V와 vii는 C 샤프를 쓰며 vii는 감3화음이다" })}
      <p>D 단조에서 이끈음은 ${sh(M.LT_MINOR)}이며, 조표에 없으므로 임시표로 적는다. 이것이 딸림화음을 <b>장3화음</b>(${names(T.roman(M.MIN_KEY, 'V').notes)})으로 만들어, 장조의 V처럼 으뜸화음으로 끌린다. 또 ${deg(7)} 위의 3화음은 <b>감3화음</b>(${names(T.roman(M.MIN_KEY, 'viio').notes)}), 곧 이끈음 3화음이 된다.</p>
      <p>음을 올리지 않으면 자연 단음계에서는 단3화음 <b>v</b>(${names(M.NATURAL_V.notes)})가 되고, 서브토닉 ${sh(M.SUBTONIC)} 위에는 장3화음 <b>VII</b>(${names(M.NATURAL_VII.notes)})가 생긴다. 둘 다 쓰이지만 드물다. 단3화음 v에는 이끈음이 없고, VII는 대개 III로 이어진다.</p>
      ${listen(`${ch(M.NATURAL_V.notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'V').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')}`, { bpm: 72, text: "v–i, 그다음 V–i" })}
      <p>가온화음은 보통 자연 ${deg(7)}을(를) 쓰므로 장3화음(III)으로 남는다. 올린 음을 쓰면 증3화음(${names(M.III_AUG)})이 되는데 이는 드물다. 그래서 단조에서는 i, ii°, III, iv, V, VI, vii°이다.</p>`,
    cam: { target: [ST.minor - 0.2, 1.8, 0], az: -3, el: 16, dist: 62 }, lit: 'minorTriads', look: {}, scene: 'minor',
    fig: "D 단조의 3화음",
  },
  {
    kicker: '3.3', title: "전위", sub: "기본 위치, 제1전위, 제2전위",
    body: `
      <p class="lede">화음의 음은 어떤 순서와 간격으로 배열해도 된다. 중요한 것은 가장 낮은 음인 <b>베이스</b>이며, 이것이 화음의 <b>위치</b>를 결정한다.</p>
      <ul>
        <li><b>기본 위치</b>: 근음이 베이스에 있다.</li>
        <li><b>제1전위</b>: 3음이 베이스에 있다.</li>
        <li><b>제2전위</b>: 5음이 베이스에 있다.</li>
      </ul>
      <p>그림은 E 단3화음의 가장 낮은 음을 한 옥타브 올려 전위시킨다: ${INV.map((p, i) => `${p.slice().sort((a, b) => T.midi(a) - T.midi(b)).map(sh).join('–')} (${M.INV_NAMES[i]})`).join(', then ')}. 화음은 매번 E 단3화음으로 같고, 베이스만 바뀐다.</p>
      ${score({ clef: 'treble', notes: INV.map(p => ch(p, 'h')).join(' '), under: INV_NUM, play: true, bpm: 72, label: "기본 위치, 제1전위, 제2전위의 E 단3화음" })}
      <p>중요한 것은 베이스뿐이다. 위의 음은 어떤 순서나 옥타브에 있어도 화음의 위치는 그대로이다.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B4', 'E5'], 'h')} ${ch(['E4', 'B4', 'G5'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "G2h G3h" }] }], under: ['i6', 'i6'], play: true, bpm: 72, label: "G가 베이스에 있는 E 단3화음을 두 가지로 배치한 것: 둘 다 제1전위" })}
      <p>전위는 기본 위치보다 가볍게 들리며, 제2전위는 가장 불안정하다. 위치를 찾으려면 화음을 3도로 쌓아 근음을 찾은 뒤 어느 구성음이 가장 낮은지 본다.</p>`,
    cam: { target: [ST.inversion + 0.4, 1.6, 0], az: -4, el: 18, dist: 46 }, lit: 'inv', look: {}, scene: 'inversion',
    fig: "3화음 하나, 베이스 셋",
  },
  {
    kicker: '3.3', title: "숫자 저음", sub: "아라비아 숫자: 베이스 위의 음정",
    body: `
      <p class="lede">바로크 작곡가들은 베이스 선율만 쓰고 그 아래에 숫자를 붙였으며, 건반 연주자가 화음을 채웠다. 이 숫자, 곧 <b>도수 기호</b>는 베이스 위의 음정이며, 우리는 지금도 전위를 나타내는 데 쓴다.</p>
      <p>각 숫자는 베이스에서 화음 구성음까지의 음정을 음이름 기준으로 센다. 옥타브는 상관없다. 십도는 3으로, 십이도는 5로 센다(어느 옥타브 동치든 좋다). 그림에서는 ${names(M.FIG_UP)} 세 음이 가만히 있고 베이스가 움직이며, 그 위의 음정이 숫자가 된다.</p>
      ${tbl(['bass', ...M.FIG_UP.map(n => `${sh(n)}까지`), 'figure', 'position'], M.FIGS.map((f, i) => [sh(f.bass), ...f.each.map(e => `${e.iv.name} → ${e.fig}`), fig(f.figs), M.INV_NAMES[i]]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FIG_BASS.map(() => ch(M.FIG_UP, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.FIG_BASS.map(b => b + 'h').join(' ') }] }], under: M.FIGS.map(f => fig(f.figs)), play: true, bpm: 66, label: "G 베이스 위의 D, G, B, 그다음 B, 그다음 D: 숫자 5/3, 6/3, 6/4" })}
      <p>전체 숫자는 핵심만 남겨 줄여서 로마 숫자 뒤에 쓴다.</p>
      ${tbl(['position', "전체 숫자", 'written', "G의 G 장3화음"], [["기본 위치", '5/3', 'none', rn('I')], ["제1전위", '6/3', '6', rn('I6')], ["제2전위", '6/4', '6/4', rn('I64')]])}
      <p>그래서 숫자 하나에 모든 것이 담긴다. C 조의 V<sup>6</sup>은 3음 B가 베이스에 있는 G 장3화음(V)이다. 로마 숫자와 숫자를 합치면 근음의 음계 위 도수, 화음의 종류, 베이스 음이 모두 정해진다.</p>`,
    cam: { target: [ST.figures - 1.0, 0.8, 0], az: -3, el: 8, dist: 40 }, lit: 'figs', look: {}, scene: 'figures',
    fig: "베이스 위의 음정",
  },
  {
    kicker: '3.3', title: "숫자 저음 실현하기", sub: "숫자에 붙는 임시표, 리드 시트 기호",
    body: `
      <p class="lede">숫자 저음을 <b>실현한다</b>는 것은 그것이 뜻하는 화음을 하나하나 만드는 것이다. 숫자를 각 베이스 음 위의 음정으로 읽고, 조에 맞게 음이름을 붙이고, 화음에 로마 숫자를 붙인다.</p>
      <p>조표의 음을 바꾸는 기호가 두 가지 있다.</p>
      <ul>
        <li><b>빗금</b>이나 <b>플러스</b>가 붙은 숫자(6+)는 그 음을 반음 올린다.</li>
        <li>숫자 없이 <b>임시표만</b> 있으면 베이스 위의 <b>3음</b>에 적용된다. A 아래의 ♯는 C♯를 뜻한다.</li>
      </ul>
      <p>그림은 D 단조(플랫 한 개)의 이 베이스 선율을 화음별로 실현한다.</p>
      ${score({ clef: 'bass', key: M.REAL_KEY, notes: M.REAL.map(c => c.bass + 'h').join(' '), under: M.REAL.map(c => c.fig === '' ? '' : c.fig), play: true, bpm: 80, label: "D 단조의 숫자 저음: D, 올린 6이 붙은 E, 6이 붙은 F, G, 샤프가 붙은 A, D" })}
      ${tbl(['bass', 'figure', 'means', 'chord', 'numeral'], M.REAL.map(c => [sh(c.bass), c.fig || "없음(5/3)", c.fig === '6+' ? "3도와 올린 6도" : c.fig === '♯' ? "올린 3도와 5도" : c.fig === '6' ? "3도와 6도" : "3도와 5도", names(c.pcs.map(n => n + '4')), rn(c.num)]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.REAL.map(c => ch(c.up, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.REAL.map(c => c.bass + 'h').join(' ') }] }], key: M.REAL_KEY, under: M.REAL.map(c => c.num), over: M.REAL.map(c => c.sym), play: true, bpm: 80, label: "D 단조에서의 실현: i, vii 감 6, i6, iv, V, i, 위에 리드 시트 기호" })}
      <p>올린 음은 이끈음 ${sh(M.LT_MINOR)}이다. 숫자가 화성 단음계에 필요하지만 조표에 없는 음을 채워 준다.</p>
      <p>대중음악과 재즈에서 선율 위에 인쇄되는 <b>리드 시트 기호</b>는 조와 상관없이 근음의 음이름과 화음의 종류로 화음을 나타낸다. Dm은 D 단3화음, A는 A 장3화음이다. 베이스가 근음이 아닐 때는 빗금으로 베이스를 덧붙인다. Dm/F는 F 위의 D 단3화음으로, D 단조의 i<sup>6</sup>과 같은 화음이다.</p>`,
    cam: { target: [ST.realize + 0.2, 0.8, 0], az: -2, el: 6, dist: 60 }, lit: 'realization', look: {}, scene: 'realize',
    fig: "실현된 숫자 저음",
  },
  {
    kicker: '3.4', title: "7화음의 종류", sub: "장7, 속7, 단7, 반감7, 감7화음",
    body: `
      <p class="lede">7화음은 3화음 위에 3도를 하나 더 쌓은 것으로, 근음 위에 7도가 있다. 그 종류는 3화음의 종류와 7도의 크기 둘 다에 달려 있다.</p>
      ${tbl(['name', 'symbol', 'triad', 'seventh', "E 위"], M.SEVENTHS.map(c => [c.name, `${M.SEV_ABBR[c.q]}`, QN[c.triad], c.seventh.name, names(c.notes)]))}
      <p>두 글자 이름도 같은 방식으로 읽는다. 첫 글자는 3화음, 둘째 글자는 7도이다. <b>장-장</b>(MM7 또는 M7): 장3화음과 장7도. <b>장-단</b>(Mm7): 장3화음과 단7도로, ${deg(5)} 위에 쌓여 딸림화음으로 기능하면 <b>속7화음</b>이라고 한다. <b>단-단</b>(mm7 또는 m7). <b>반감</b>(ø7, 감-단): 감3화음과 단7도. <b>감7</b>(°7, 감-감): 감3화음과 감7도로, 단3도 세 개를 쌓은 것이다.</p>
      ${score({ clef: 'treble', notes: M.SEVENTHS.map(c => ch(c.notes, 'h')).join(' '), under: M.SEVENTHS.map(c => M.SEV_ABBR[c.q]), play: true, bpm: 60, label: "E 위의 7화음 다섯 종류" })}
      <p>귀로 들을 때는 먼저 7도를 들어 보자. 장7도는 옥타브보다 반음 아래의 날카롭고 가까운 불협화음이고, 단7도는 더 부드럽다. 그다음 아래의 3화음을 듣는다. 같은 단3도로 쌓인 감7화음은 가장 긴장되고 가장 대칭적이다.</p>`,
    cam: { target: [ST.sevenths - 1.0, 1.0, 0], az: -4, el: 16, dist: 52 }, lit: 'thirds7', look: {}, scene: 'sevenths',
    fig: "3도 셋, 종류 다섯",
  },
  {
    kicker: '3.4', title: "온음계적 7화음", sub: "속7화음, 불협화음으로서의 7도",
    body: `
      <p class="lede">음계의 모든 도수 위에 7화음을 쌓으면 그 조의 온음계적 7화음이 된다. 이름은 3화음처럼 붙이되 숫자 뒤에 7을 붙인다.</p>
      ${tbl(['', ...[1, 2, 3, 4, 5, 6, 7].map(deg)], [['major', ...M.SEV_MAJOR.map(c => rn(c.num))], ['quality', ...M.SEV_MAJOR.map(c => M.SEV_ABBR[c.q])], ['minor', ...M.SEV_MINOR.map(c => rn(c.num))], ['quality', ...M.SEV_MINOR.map(c => M.SEV_ABBR[c.q])]])}
      ${score({ clef: 'treble', notes: M.SEV_MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.SEV_MAJOR.map(c => c.num), play: true, bpm: 72, label: "C 장조의 온음계적 7화음" })}
      <p>장조와 단조(올린 이끈음 사용) 모두에서 ${deg(5)} 위의 화음은 장-단7화음, 곧 <b>속7화음</b> V<sup>7</sup>이다. 이끈음 7화음은 장조에서는 반감7화음(vii<sup>ø7</sup>), 단조에서는 감7화음(vii<sup>°7</sup>)이다. 위으뜸 7화음은 장조에서는 단7화음(ii<sup>7</sup>), 단조에서는 반감7화음(ii<sup>ø7</sup>)이다.</p>
      <p>근음 위의 7도는 불협화음이므로 화음의 7음은 <b>화음 불협음</b>이다. 보통 순차 하행으로 <b>해결</b>하려는 자연스러운 끌림을 가진 구성음이다. C 조의 V<sup>7</sup>–I(그림)에서는 7음 ${sh(M.RES_SEVENTH)}이(가) ${sh(T.transpose(M.RES_SEVENTH, '-m2'))}(으)로 내려가고, 이끈음 ${sh(M.RES_LT)}은(는) C로 올라간다.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(M.RES_FROM.up, 'h')} ${ch(M.RES_TO.up, 'h')}` }] }, { clef: 'bass', voices: [{ notes: `${M.RES_FROM.bass}h ${M.RES_TO.bass}h` }] }], under: ['V7', 'I'], play: true, bpm: 60, label: "C 장조의 V7에서 I로: F는 E로 내려가고 B는 C로 올라간다" })}`,
    cam: { target: [ST.resolve - 1.0, 0.6, 0], az: -3, el: 8, dist: 38 }, lit: 'chordal7', look: {}, scene: 'resolve',
    fig: "7음이 내려간다",
  },
  {
    kicker: '3.5', title: "7화음의 전위와 숫자", sub: '7, 6/5, 4/3, 4/2',
    body: `
      <p class="lede">구성음이 네 개이므로 7화음은 3화음보다 위치가 하나 더 있다. 7음이 베이스에 있는 <b>제3전위</b>이다.</p>
      ${tbl(['bass', 'position', "전체 숫자", 'written', "C 조의 G7"], SEVPOS.map((p, i) => [M.ROLES[i], M.INV_NAMES[i], ['7/5/3', '6/5/3', '6/4/3', '6/4/2'][i], T.figParts(T.SEVENTH_FIGS[i]).join('/'), rn(M.SEV_INV_NUMS[i])]))}
      <p>적는 숫자는 근음과 7음의 위치를 알려 주는 음정을 남긴다. 제1전위에서는 7음이 베이스 위 <b>5</b>도, 근음이 <b>6</b>도이다. 제2전위에서는 7음이 <b>3</b>도, 근음이 <b>4</b>도이다. 제3전위에서는 근음이 베이스 위 <b>2</b>도(7음 자체)이고 3음이 <b>4</b>도이다.</p>
      ${score({ clef: 'bass', notes: SEVPOS.map(p => ch(p, 'h')).join(' '), under: M.SEV_INV_NUMS, play: true, bpm: 66, label: "베이스 보표 위의 G7 기본 위치, 제1, 제2, 제3전위" })}
      <p>그림은 G7을 네 가지 위치로 돌리며, 베이스는 빨간색이다. 모든 전위에 나타나는 2도(G에 대한 F)에 주목하자. 뒤집은 7도는 2도이다.</p>
      <p>7음이 반드시 내려가야 하므로 V<sup>4</sup><sub>2</sub>(베이스에 7음)는 I<sup>6</sup>으로 해결되며, 베이스는 으뜸화음의 3음으로 내려간다.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'G4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F2h E2h" }] }], under: ['V42', 'I6'], play: true, bpm: 60, label: "C 조에서 V4/2가 I6으로 해결: 베이스의 F가 E로 내려간다" })}`,
    cam: { target: [ST.seventhinv + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'sevInv', look: {}, scene: 'seventhinv',
    fig: "G7, 베이스 넷",
  },
  {
    kicker: '3.5', title: "어떤 화음이든 이름 붙이기", sub: "근음, 종류, 음계 위 도수, 베이스를 악보와 귀로",
    body: `
      <p class="lede">이 장의 모든 이름은 같은 질문에 답한다. 근음은 무엇인가, 종류는 무엇인가, 근음은 조의 몇 번째 도수인가, 베이스에는 어느 구성음이 있는가?</p>
      <p>음에서 이름으로.</p>
      <ol>
        <li>음을 3도로 쌓도록 다시 배열한다(음이름이 줄 하나 또는 간 하나씩 떨어져 있다). 쌓은 것의 맨 아래가 <b>근음</b>이다.</li>
        <li>3도(와 7도)의 크기를 재어 <b>종류</b>를 정한다.</li>
        <li>조 안에서 근음의 도수를 찾아 <b>로마 숫자</b>를 붙이고, 종류에 맞게 대소문자를 쓴다.</li>
        <li>가장 낮은 구성음이 무엇인지 보고 <b>숫자</b>를 정한다.</li>
      </ol>
      <p>이름에서 음으로는 거꾸로 간다. ${sh(DIM43.bass)} 위의 4/3 위치 반감7화음: 4/3에서 베이스는 5음이므로 근음은 그 아래 감5도인 ${sh(DIM43_ROOT)}이다. ${names(DIM43_NOTES)}을(를) 쌓고 맨 아래에 ${sh(DIM43.bass)}을(를) 두면, C 장조에서는 ${rn(DIM43_NUM)}이다.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'A4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F3h E3h" }] }], under: [DIM43_NUM, 'I6'], play: true, bpm: 60, label: "C 조에서 F 위의 vii 반감 4/3이 I6으로 진행" })}
      <p>귀로는 베이스를 따라가야 한다. 각 화음의 가장 낮은 음을 불러 보고 그것이 근음인지 판단한다. 그다음 종류, 곧 장인지 단인지, 7도가 있는지 없는지를 듣는다. 진행에서는 문맥이 선택지를 좁혀 준다. 장조에서 장3화음은 I, IV, V이다.</p>
      ${listen(`${ch(['C3', 'E4', 'G4', 'C5'], 'h')} ${ch(['F3', 'A4', 'C5', 'D5'], 'h')} ${ch(['G3', 'B3', 'D4', 'F4'], 'h')} ${ch(['C3', 'C4', 'E4', 'G4'], 'h')}`, { bpm: 60, text: "연주: C 조의 I, ii⁶₅, V⁷, I" })}`,
    cam: { target: [ST.seventhinv + 0.4, 0.2, 0.6], az: 8, el: 26, dist: 42 }, lit: 'keysSI', look: {}, scene: 'seventhinv',
    fig: "근음, 종류, 베이스",
  },
];

export const PLATES = {
  progression: { text: "C 장조의 화음 네 개를 각각 3도 쌓기로 적은 것이다. 기본 위치에서는 근음이 가장 낮은 음이므로 각 화음의 이름은 쌓은 것의 맨 아래에 있다.", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['chord', rn(c.num)], ['notes', names(c.notes)], ['quality', QN[c.quality]]]; } },
  keys0: { text: "울리는 화음이 눌린 모습이며 근음은 빨간색이다. 3도 쌓기는 매번 음이름을 하나씩 건너뛴다. C, E, G는 D와 F를 건너뛴다.", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['keys', names(c.notes)]]; } },
  members: { text: "3도로 쌓은 화음의 구성음. 각 음은 어느 옥타브나 성부에 있든 근음 위의 음정으로 이름이 붙는다.", facts: () => M.STACK.map((n, i) => [M.ROLES[i], `${sh(n)}${i ? ` (${M.STACK_IVL[i].name})` : ''}`]) },
  keysStack: { text: "건반에서 3도 쌓기는 음이름을 하나 걸러 쓴다. G, B, D, F는 A, C, E를 건너뛴다.", facts: () => [['letters', M.STACK.map(n => T.name(n)).join(' ')]] },
  triad: { text: "근음은 C 하나이고 3음과 5음만 움직인다. 종류마다 3도 쌍이 다르다.", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [['quality', c.name], ['notes', names(c.notes)], ["리드 시트", M.leadSym('C', c.q)]]; } },
  thirds: { text: "3화음의 두 3도를 블록으로 나타낸 것이며, 높이는 각각의 반음 수이다. 장3도는 4, 단3도는 3이다. 둘을 합치면 5도가 된다. 완전5도는 반음 7개, 감5도는 6개, 증5도는 8개이다.", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [["아래 3도", `${c.thirds[0].name} (${c.thirds[0].semis})`], ["위 3도", `${c.thirds[1].name} (${c.thirds[1].semis})`], ['fifth', `${c.fifth.name} (${c.fifth.semis})`]]; } },
  keysQ: { text: "장3화음과 단3화음은 건반 하나, 곧 반음 하나 차이의 3음이 다르다.", facts: s => [['keys', names(M.TRIADS[M.qualityAt(s).k].notes)]] },
  majorTriads: { text: "D 장조의 3화음 일곱 개. 1도부터 7도까지이며 모든 음이 조에서 나온다. 대문자는 장3화음, 소문자는 단3화음, °는 감3화음이다.", facts: s => { const c = M.MAJOR[M.diatAt(s, 'major').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MAJOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMaj: { text: "건반 위의 D 장조 3화음. F♯와 C♯는 조표에서 온다.", facts: s => [['keys', names(M.MAJOR[M.diatAt(s, 'major').k].notes)]] },
  minorTriads: { text: "D 단조의 3화음 일곱 개. V와 vii°는 화성 단음계의 올린 이끈음 C♯(파란색)를 쓰고, 나머지는 자연 단음계를 쓴다.", facts: s => { const c = M.MINOR[M.diatAt(s, 'minor').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MINOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMin: { text: "D 단조: 조표의 B♭, V와 vii°에는 임시표로 붙은 C♯.", facts: s => [['keys', names(M.MINOR[M.diatAt(s, 'minor').k].notes)]] },
  inv: { text: "같은 E 단3화음의 세 가지 위치. 베이스에 있는 구성음(빨간색)이 위치의 이름이 된다.", facts: s => { const a = M.inversionAt(s, 'inversion', M.INV_TRIAD); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)}(${M.ROLES[a.k]})`], ['figure', ['5/3', '6', '6/4'][a.k]]]; } },
  keysInv: { text: "눌린 가장 낮은 건반인 베이스는 빨간색이고, 화음의 나머지는 파란색이다.", facts: s => [['keys', names(M.inversionAt(s, 'inversion', M.INV_TRIAD).now)]] },
  upper: { text: "G 장3화음의 세 음이 제자리에 머물고 그 아래에서 베이스가 바뀐다.", facts: () => [['notes', names(M.FIG_UP)]] },
  fbass: { text: "베이스가 G 장3화음의 구성음을 차례로 맡는다. 근음, 3음, 5음.", facts: s => { const k = M.figAt(s).k; return [['bass', sh(M.FIG_BASS[k])], ['member', M.ROLES[k]]]; } },
  figs: { text: "베이스에서 위로 잰 각 위쪽 음의 음정이며 음이름으로 센다. 옥타브는 버리므로 십도는 3, 십이도는 5가 된다. 남은 것이 숫자이다.", facts: s => { const f = M.FIGS[M.figAt(s).k]; return [...f.each.map(e => [`${sh(f.bass)}에서 ${sh(e.n)}까지`, `${e.iv.long} → ${e.fig}`]), ['figure', fig(f.figs)]]; } },
  fbline: { text: "주어진 것: D 단조의 베이스 선율과 그 아래의 숫자. 숫자가 없으면 5/3 화음, 6+는 6음을 올리고, ♯만 있으면 3음을 올린다.", facts: () => M.REAL.map(c => [sh(c.bass), c.fig || '(5/3)']) },
  realization: { text: "베이스와 숫자로 만든 각 화음, 위 세 성부. 올린 음(파란색)은 이끈음 C♯이다.", facts: s => { const c = M.REAL[M.realAt(s).k]; return [["베이스, 숫자", `${sh(c.bass)}, ${c.fig || '5/3'}`], ['chord', names(c.pcs.map(n => n + '4'))], ['numeral', rn(c.num)], ["리드 시트", c.sym]]; } },
  seventh: { text: "E 위의 7화음: 근음 위의 3화음과 7도. 종류는 다섯, 근음은 하나.", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['quality', `${c.name} (${M.SEV_ABBR[c.q]})`], ['notes', names(c.notes)], ['triad', QN[c.triad]], ['seventh', c.seventh.long]]; } },
  thirds7: { text: "화음의 세 3도를 블록으로 나타낸 것: 빨간색은 장(반음 4개), 파란색은 단(반음 3개). 옆의 막대는 7도로, 반음 11개, 10개 또는 9개이다.", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['thirds', c.thirds.map(t => t.name).join(' + ')], ['seventh', `${c.seventh.name}(반음 ${c.seventh.semis}개)`]]; } },
  keysS: { text: "건반 위의 다섯 종류: 위의 음이 한 번에 반음씩 내려간다.", facts: s => [['keys', names(M.SEVENTHS[M.seventhAt(s).k].notes)]] },
  v7: { text: "C 장조의 V7에서 I로. 7음(빨간색)은 한 음 내려가고, 이끈음(파란색)은 으뜸음으로 올라가며, 베이스는 G에서 C로 도약한다.", facts: () => [['V7', names([M.RES_FROM.bass, ...M.RES_FROM.up])], ['I', names([M.RES_TO.bass, ...M.RES_TO.up])]] },
  chordal7: { text: "화음 7음은 화음에 속한 불협음이다. 해결이 기대되며, 거의 언제나 순차 하행으로 해결한다.", facts: () => [["V7의 7음", sh(M.RES_SEVENTH)], ["해결 음", sh(T.transpose(M.RES_SEVENTH, '-m2'))], ["G 위의 음정", T.interval(M.RES_FROM.bass, M.RES_SEVENTH).long]] },
  sevInv: { text: "네 가지 위치의 G7. 전위할 때마다 가장 낮은 음이 한 옥타브 올라가고, 베이스(빨간색)가 위치와 숫자의 이름이 된다.", facts: s => { const a = M.inversionAt(s, 'seventhinv', M.SEV_INV); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)}(${M.ROLES[a.k]})`], ['numeral', rn(M.SEV_INV_NUMS[a.k])]]; } },
  keysSI: { text: "빨간색 베이스 건반: G, B, D, 그리고 V⁴₂에서는 화음의 7음 F.", facts: s => [['keys', names(M.inversionAt(s, 'seventhinv', M.SEV_INV).now)]] },
};
