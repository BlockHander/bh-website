// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Chords and spellings come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T, rn, spell } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const kn = k => T.keyName(k);
// a four-voice score: soprano and alto on the treble staff, tenor and bass on the bass staff, numerals under
const satb = (chords, nums, { key, d = 'h', label, bpm = 66, marks = [] } = {}) => score({
  key, play: true, bpm, label, under: nums,
  staves: [{ clef: 'treble', voices: [0, 1].map(v => ({ notes: chords.map((c, i) => c[v] + d + (marks[i]?.[v] ?? '')).join(' '), stem: v ? 'down' : 'up' })) },
    { clef: 'bass', voices: [2, 3].map(v => ({ notes: chords.map((c, i) => c[v] + d + (marks[i]?.[v] ?? '')).join(' '), stem: v === 2 ? 'up' : 'down' })) }],
});
// chords in one staff, one per half note: pairs of applied chord and target
const pairs = (k, nums, { clef = 'treble', label, oct = 4 } = {}) => score({
  clef, key: k, play: true, bpm: 72, label, under: nums,
  notes: nums.map(n => M.tok(T.roman(k, n).notes.map(x => T.note({ ...T.parse(x), oct: T.parse(x).oct - T.parse(T.roman(k, n).notes[0]).oct + oct })), 'h')).join(' '),
});

const { G_PHRASE } = M;
const G_PLAIN = G_PHRASE.satb.map(c => c.map(n => (n === 'C#5' ? 'C5' : n)));
const LAD = M.LADDER;

export const PAGES = [
  {
    kicker: "7장", title: "부차 기능", sub: "부속 딸림화음과 부속 이끈음 화음, 그리고 쓰는 법",
    body: `
      <p class="lede">으뜸이 아닌 화음도 잠시 으뜸처럼 들리게 만들 수 있습니다. 그 화음 자신의 딸림을, 그 화음의 조에서 빌려 와 앞에 놓으면 됩니다.</p>
      <p>도해는 C 장조 악구를 연주합니다. 세 번째 화음 D–F♯–A–C는 이 조에 속하지 않습니다. F♯이 반음계적 음이기 때문입니다. 이것은 G의 딸림7화음이어서, V7이 I로 끌리듯 G로 끌리고, 그 순간 G가 집처럼 들립니다. 이어서 악구는 C로 돌아옵니다.</p>
      ${satb(M.OPEN.satb, M.OPEN.nums, { label: "C 장조: 4성부로 I, IV, V의 V 6-5, V, I, 베이스가 F, 올림 F, G로 상행" })}
      <p>이것이 <b>으뜸화</b>(tonicization)이고, 이를 일으키는 화음은 <b>부속 기능</b>을 가집니다. <b>부속 딸림화음</b>(응용 딸림화음, V/x 또는 V7/x)이거나 <b>부속 이끈음 화음</b>(vii°/x, vii°7/x 또는 viiø7/x)입니다. 빗금 뒤의 로마 숫자는 으뜸화되는 화음을 가리킵니다. V<sup>6</sup><sub>5</sub>/V는 “V의 V 6-5”라고 읽습니다.</p>
      <p>이 장은 어떤 조에서든 부속 화음을 표기하는 법, 음악에서 부속 화음을 듣고 찾는 법, 으뜸화와 조의 변화(전조)를 구별하는 법, 그리고 4성부로 쓰는 법을 다룹니다.</p>`,
    cam: { target: [ST.open + 0.2, -0.9, 0.6], az: -3, el: 10, dist: 50 }, lit: 'applied', look: { lt: 0 }, scene: 'open',
    fig: "부속 딸림화음과 그 목표",
  },
  {
    kicker: '7.1', title: "으뜸화", sub: "변화한 음계음으로 만드는 일시적 으뜸",
    body: `
      <p class="lede">작품을 시작하고 끝내는 조가 <b>으뜸</b>(주) 조입니다. 다른 화음도 마치 일시적 으뜸인 것처럼 들리게 만들 수 있으며, 그 과정이 <b>으뜸화</b>입니다.</p>
      <p>C 장조에서 G를 으뜸처럼 들리게 하려면, 음악에는 F 대신 G의 이끈음 F♯이 필요합니다. 이 변화한 음계음(${deg(4)}이 ♯${deg(4)}로 올라감)은 악보에 임시표로 나타나며, 가장 먼저 눈과 귀에 들어오는 것입니다. 도해에서 F가 F♯으로 미끄러지고 G가 일시적 으뜸으로 올라갑니다.</p>
      <p>으뜸화는 <b>국지적이고 짧습니다</b>. 화음 한두 개 동안 이어지고, 새 조의 뚜렷한 종지가 없으며, 주조는 바뀌지 않습니다. 음악은 여전히 C 장조이고, 분석도 C에서 이루어지며, 빗금 숫자가 빌려 온 화음을 표시합니다.</p>
      <p>${kn('G')}의 두 악구를 비교해 보세요. 첫째는 온음계적입니다. I, IV, ii, V. 둘째에서는 한 음이 C에서 C♯으로 바뀌고, ii가 V/V가 됩니다. V에서의 반종지가 이제 으뜸에 도착하는 작은 도착처럼 들립니다.</p>
      ${listen(M.prog(G_PLAIN), { bpm: 66, text: "온음계적: I IV ii V" })}
      ${satb(G_PHRASE.satb, G_PHRASE.nums, { key: 'G', label: "G 장조: 4성부로 I, IV, V의 V, V, 소프라노가 B, C, 올림 C, D로 상행" })}`,
    cam: { target: [ST.tonic + 0.2, 0.9, 0], az: -4, el: 22, dist: 26 }, lit: 'tmp', look: { lt: 0 }, scene: 'tonic',
    fig: "F가 F♯이 되고 G가 으뜸이 됨",
  },
  {
    kicker: '7.1', title: "부속 딸림화음", sub: "V/x와 V7/x: 장3화음 또는 단3화음의 딸림",
    body: `
      <p class="lede">화음을 으뜸화하는 가장 흔한 방법은 그 화음 자신의 딸림을 앞에 놓는 것, 곧 <b>부속</b>(또는 <b>응용</b>) <b>딸림화음</b>입니다. V/V(“V의 V”)는 딸림의 딸림입니다.</p>
      <p>C 장조에서 V는 G–B–D입니다. 그 자신의 딸림은 D–F♯–A(V/V), 7음을 더하면 D–F♯–A–C(V7/V)입니다. V/V는 V가 I로 해결되는 것과 똑같이 V로 해결되며, 딸림에서 으뜸으로 가는 진행의 힘을 빌려 새롭고 일시적인 으뜸을 내세웁니다.</p>
      <p>V는 가장 자주 으뜸화되는 화음이지만, <b>모든 장3화음과 단3화음</b>이 으뜸화될 수 있습니다. V/ii는 ii로, V/IV는 IV로, V/vi는 vi로 해결됩니다. 감3화음은 잠시라도 으뜸이 될 수 없으므로, 장조의 vii°(와 단조의 ii°)는 결코 으뜸화되지 않습니다. 도해는 C 장조의 다섯 목표를 차례로 보여 주며, 각각의 위에 그 V7이 놓입니다.</p>
      ${tbl(['target', 'V/x', 'V7/x'], LAD.map(l => [`${rn(l.t)} (${spell(M.KEY, l.t)})`, `${rn('V/' + l.t)}: ${spell(M.KEY, 'V/' + l.t)}`, `${rn('V7/' + l.t)}: ${spell(M.KEY, 'V7/' + l.t)}`]))}
      ${pairs(M.KEY, LAD.flatMap(l => [`V7/${l.t}`, l.t]), { label: "C 장조: 각 부속 딸림7화음과 그 목표 ii, iii, IV, V, vi가 이어짐" })}
      <p>장조의 V/IV는 으뜸 3화음 그 자체이며, 7음(C에서 B♭)만이 그것을 부속 화음처럼 들리게 합니다. 부속 딸림화음은 거의 항상 임시표가 필요하며, 3화음이나 딸림7화음으로 나타나고, 문맥에 맞는 어떤 전위로도 쓰입니다. V<sup>6</sup>/V, V<sup>6</sup><sub>5</sub>/V, V<sup>4</sup><sub>2</sub>/IV입니다.</p>`,
    cam: { target: [ST.ladder, -0.2, 0], az: 0, el: 6, dist: 66 }, lit: 'diatonic', look: { lt: 0 }, scene: 'ladder',
    fig: "각 목표와 그 딸림",
  },
  {
    kicker: '7.1', title: "부속 딸림화음 표기하기", sub: "5도 위, 장3화음, 단7도",
    body: `
      <p class="lede">V7/x를 표기하려면, 목표 화음 x의 근음을 찾고, 완전 5도 위로 가서, 거기에 딸림7화음(장3화음과 단7도)을 쌓습니다. 임시표는 필요한 대로 붙습니다.</p>
      <ol>
        <li>목표를 찾습니다. ${kn("Eb")}에서 V는 ${spell("Eb", 'V')}입니다.</li>
        <li>그 근음에서 완전 5도 위로 갑니다. ${sh(T.roman("Eb", 'V').notes[0])} → ${sh(T.roman("Eb", 'V7/V').notes[0])}.</li>
        <li>장3화음과 단7도를 쌓습니다. ${spell("Eb", 'V7/V')}.</li>
      </ol>
      <p>두 가지 변화음이 나타납니다.</p>
      <ul>
        <li>화음의 3음은 목표의 근음보다 반음 아래의 <b>일시적 이끈음</b>입니다. 대개 올린 음, 곧 샤프이거나 플랫 조에서는 <b>내추럴</b>입니다(E♭ 장조의 V7/V에서 A♮, V7/vi에서 B♮).</li>
        <li>7음은 때로 내린 음이 필요합니다. C의 V7/IV는 ${spell('C', 'V7/IV')}이며 B♭(플랫, 또는 샤프 조에서는 내추럴)이 있습니다.</li>
      </ul>
      ${pairs("Eb", ['V7/V', 'V', 'V7/vi', 'vi', 'V7/ii', 'ii'], { label: "E♭ 장조: V의 V7에서 V로, vi의 V7에서 vi로, ii의 V7에서 ii로, 내추럴과 플랫 사용" })}
      <p>단조에서 목표는 장3화음과 단3화음인 III, iv, V, VI, VII입니다(ii°는 감3화음). ${kn('g')}에서: ${['V7/III', 'V7/iv', 'V7/VI'].map(n => `${rn(n)} = ${spell('g', n)}`).join('; ')}.</p>
      <p>전위는 베이스를 따릅니다. 일시적 이끈음이 베이스에 있으면 V<sup>6</sup>/x 또는 V<sup>6</sup><sub>5</sub>/x이고, 7음이 베이스에 있으면 V<sup>4</sup><sub>2</sub>/x입니다.</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: -2, el: 6, dist: 52 }, lit: 'vx', look: { lt: 0 }, scene: 'ladder',
    fig: "V7/x, 각 목표 위에 표기",
  },
  {
    kicker: '7.1', title: "으뜸화인가, 전조인가?", sub: "부속 딸림화음을 듣고 찾기",
    body: `
      <p class="lede">으뜸화는 순간적입니다. 화음 한두 개일 뿐이고 새 조의 뚜렷한 종지가 없습니다. 새 조가 종지로 확인되고 음악이 거기에 머물면 조가 바뀐 것이며, 이것이 <b>전조</b>입니다.</p>
      <p>도해의 두 줄은 비슷하게 시작합니다. 첫째 줄에서는 G가 화음 두 개 동안 으뜸화되고 악구는 C의 종지로 닫힙니다. 조는 한 번도 바뀌지 않았습니다. 둘째 줄에서는 음악이 G에 자리 잡고 G의 완전 정격 종지로 그것을 확인합니다.</p>
      ${listen(M.prog(M.MODUL.tonic.nums.map((n, i) => M.voiced(M.MODUL.tonic.keys[i], n)), 'q'), { bpm: 84, text: "으뜸화: C로 돌아옴" })}
      ${listen(M.prog(M.MODUL.modul.nums.map((n, i) => M.voiced(M.MODUL.modul.keys[i], n)), 'q'), { bpm: 84, text: "전조: G의 종지" })}
      <p>부속 딸림화음을 찾는 법은 이렇습니다.</p>
      <ul>
        <li><b>악보에서는</b> 조표에 없는 임시표(그리고 단조의 올린 ${deg(6)}와 ${deg(7)}이 아닌 것)를 찾습니다. 반음으로 올라가는 샤프나 내추럴은 대개 일시적 이끈음이므로, 그것이 이끄는 화음을 찾습니다.</li>
        <li><b>귀로는</b> 위로 반음 끌리는 반음계적 음을 들어 봅니다. 흔히 베이스에 있으며(V<sup>6</sup>/V → V 아래의 ♯${deg(4)} → ${deg(5)}), 단화음이 나올 자리에 장화음이 나오는 경우(ii가 V/V가 되는 것, iii가 V/vi가 되는 것)도 단서입니다.</li>
        <li>그다음 목표를 말합니다. 부속 화음이 해결되는 화음입니다. 부속 화음은 그 목표의 V 또는 V7입니다.</li>
      </ul>`,
    cam: { target: [ST.modul, -0.3, 0], az: 0, el: 6, dist: 62 }, lit: 'tonicrow', look: { lt: 0 }, scene: 'modul',
    fig: "G의 화음 둘, 또는 곡의 나머지",
  },
  {
    kicker: '7.2', title: "부속 딸림화음의 성부 진행", sub: "일시적 이끈음은 올라가고, 7음은 내려감",
    body: `
      <p class="lede">부속 딸림화음은 다른 딸림화음과 똑같이 성부를 진행합니다. V와 V7의 모든 중복 규칙과 성부 진행 규칙이, 으뜸화되는 화음을 기준으로 적용됩니다.</p>
      <ul>
        <li><b>일시적 이끈음</b>(V/x의 3음)은 목표의 근음으로 <b>반음 올라가 해결</b>되며, <b>절대 중복하지 않습니다</b>.</li>
        <li>V7/x의 <b>화음의 7음</b>은 <b>순차 하행으로 해결</b>됩니다.</li>
        <li>V7 → I와 마찬가지로, 완전한 V7/x는 불완전한 목표(근음 세 개, 5음 생략)로, 불완전한 V7/x(5음 생략, 근음 중복)는 완전한 목표로 해결됩니다.</li>
        <li>언제나처럼 병행 5도와 8도를 피합니다. 인접한 화음의 다른 성부에서 F와 F♯이 따로 나오는 것(교차 관계)을 피하고, 내추럴 형태를 가졌던 성부에 반음계적 음을 둡니다(한 성부에서 F, 같은 성부에서 다음에 F♯).</li>
      </ul>
      ${satb(M.SATB72.satb, M.SATB72.nums, { label: "C 장조: 4성부로 I, V의 V7, V, I; 올림 F는 G로 올라가고 C는 B로 내려감", marks: [[], ['~', '!', '', ''], ['~', '!', '', '']] })}
      <p>도해에서 각 성부는 음높이를 가로지르는 선입니다. 알토의 F♯(빨간색)은 반음 올라가 G가 되고, 소프라노의 C, 곧 7음(파란색)은 내려가 B가 됩니다. 다른 성부는 가장 가까운 음을 취합니다.</p>`,
    cam: { target: [ST.satb, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt72', look: { lt: 0 }, scene: 'satb',
    fig: "4성부의 V7/V → V",
  },
  {
    kicker: '7.2', title: "부속 딸림화음을 암시하기", sub: "♯4̂ → 5̂ 아래의 베이스 선율",
    body: `
      <p class="lede">주어진 선율 아래에 베이스 선율을 쓸 때, 두 선율은 화음을 암시합니다. 선율의 반음계적 음은 으뜸화를 암시할 수 있습니다.</p>
      <p>가장 흔한 경우는 ♯${deg(4)}이 ${deg(5)}로 올라가는 것입니다. C 장조에서 F♯에서 G로 가는 것은 G의 이끈음이 G의 으뜸으로 가는 것이므로, V/V(또는 V7/V)에서 V로 가는 것을 암시합니다. F♯에는 D의 베이스(기본형의 V/V)로 화성을 붙이고, 베이스에도 F♯을 두어서는 안 됩니다. 일시적 이끈음이 중복되기 때문입니다.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.BASS72.sop.map((n, i) => n + 'q' + (i === 4 ? '!' : '')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.BASS72.bass.map(n => n + 'q').join(' ') }] }],
        time: '3/4', under: M.BASS72.nums, play: true, bpm: 76, label: "C 장조, 베이스 C B C F D G 위의 소프라노 E D C A 올림 F G: I, V6, I, IV, V의 V, V" })}
      <p>같은 생각이 베이스에서도 통합니다. ${deg(4)}, ♯${deg(4)}, ${deg(5)}(F, F♯, G)의 베이스 선율은 일시적 이끈음을 베이스에 두어 V<sup>6</sup>/V 또는 V<sup>6</sup><sub>5</sub>/V가 되며, 이 장의 첫 악구가 그렇습니다. 다른 반음계적 음은 다른 목표를 가리킵니다. ♯${deg(1)} → ${deg(2)}은 V/ii를, ♯${deg(5)} → ${deg(6)}는 V/vi를, ♭${deg(7)} → ${deg(6)}은 V7/IV의 7음을 암시합니다.</p>
      <p>암시된 화성은 로마 숫자와 아라비아 숫자로 표시하고, 부속 화음은 빗금을 씁니다(V/V, V<sup>6</sup>/V).</p>`,
    cam: { target: [ST.bass, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'sharp4', look: { lt: 0 }, scene: 'bass',
    fig: "베이스 위의 ♯4̂ → 5̂",
  },
  {
    kicker: '7.3', title: "부속 이끈음 화음", sub: "vii°/x, vii°7/x, viiø7/x",
    body: `
      <p class="lede">화음은 그 자신의 이끈음 화음으로도 으뜸화될 수 있습니다. <b>부속</b>(응용) <b>이끈음 화음</b>이며 부속 감7화음이라고도 합니다. 그 근음은 으뜸화되는 화음의 이끈음입니다.</p>
      <p>C 장조의 vii°7/V는 G를 으뜸화합니다. 그 근음은 G의 이끈음 F♯(C의 ♯${deg(4)})이고, 단3도 세 개를 쌓습니다. ${spell(M.KEY, 'viio7/V')}. vii°7/ii는 ii(D 단조)를 으뜸화하며 C♯, 곧 ♯${deg(1)} 위에 세워집니다.</p>
      <ul>
        <li><b>감7화음</b>(vii°7/x, 단3도 세 개)은 <b>어떤</b> 장3화음이나 단3화음도 으뜸화할 수 있습니다.</li>
        <li><b>반감7화음</b>(viiø7/x, 맨 위가 장3도)은 장조에서만 자연스럽게 나타나므로 <b>장</b>3화음만 으뜸화할 수 있습니다. viiø7/V(${spell(M.KEY, 'viiø7/V')})와 viiø7/IV는 가능하지만 viiø7/ii는 결코 안 됩니다.</li>
        <li>3화음인 vii°/x는 온음계적 vii°처럼 <b>제1전위</b>로만 씁니다. vii°<sup>6</sup>/x입니다. 7화음은 문맥에 필요한 어떤 전위든 쓸 수 있습니다.</li>
      </ul>
      ${pairs(M.KEY, ['viio7/V', 'V', 'viiø7/V', 'V', 'viio6/ii', 'ii'], { label: "C 장조: V의 감7화음 vii에서 V로, V의 반감7화음 vii에서 V로, ii의 vii 감6에서 ii로" })}
      <p>귀로 들으면 감7화음은 긴장되고 대칭적인 소리가 납니다. 모든 3도가 같은 크기입니다. 그 긴장이 화음의 근음보다 반음 위에 근음이 있는 장3화음이나 단3화음으로 해결되는 것을 들어 보세요.</p>`,
    cam: { target: [ST.lt - 2.6, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'dim7', look: { lt: 0 }, scene: 'lt',
    fig: "올림 F 위의 단3도 세 개",
  },
  {
    kicker: '7.3', title: "부속 이끈음 화음 표기하기", sub: "반음 아래로 내려가서 3도를 쌓기",
    body: `
      <p class="lede">vii°7/x를 표기하려면, 목표의 근음을 찾고, 단2도 아래로 내려가 그 이끈음을 찾은 뒤, 단3도 세 개를 쌓습니다. viiø7/x는 마지막 3도를 장3도로 만듭니다.</p>
      <p>이끈음은 항상 목표의 근음보다 반음 아래이며, 다음 음이름 아래로 적습니다. E♭의 이끈음은 D입니다(C♯이 아님). 그 위의 감7도는 5음에서 단3도 위가 되며 흔히 플랫이 붙습니다. C의 vii°7/V에서는 E♭, vii°7/IV에서는 D♭입니다.</p>
      ${tbl(['target', 'vii°7/x', "viiø7/x (장3화음 목표만)"], LAD.map(l => [rn(l.t), spell(M.KEY, 'viio7/' + l.t), l.tgt.quality === 'M' ? spell(M.KEY, 'viiø7/' + l.t) : '—']))}
      <p>${kn(M.MINOR)}에서는 감7화음 형태가 모든 목표에 쓰입니다. ${M.minorTargets(M.MINOR).map(n => `${rn('viio7/' + n)} = ${spell(M.MINOR, 'viio7/' + n)}`).join('; ')}.</p>
      ${pairs(M.MINOR, ['viio7/iv', 'iv', 'viio7/V', 'V'], { label: "A 단조: iv의 vii 감7에서 iv로, V의 vii 감7에서 V로", oct: 4 })}
      <p>이제 도해는 각 목표 위에 vii°7/x를 올려 놓습니다. 이것은 V7/x와 세 음을 공유합니다. vii°7/V(F♯ A C E♭)는 근음이 없는 V7/V(D F♯ A C)에 맨 위에 E♭이 더해진 것입니다. 둘 다 같은 일시적 이끈음을 통해 같은 목표로 이끕니다.</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: 2, el: 6, dist: 52 }, lit: 'viix', look: { lt: 1 }, scene: 'ladder',
    fig: "vii°7/x, 각 목표 위에 표기",
  },
  {
    kicker: '7.4', title: "부속 이끈음 화음의 성부 진행", sub: "모든 성부가 순차로 움직임",
    body: `
      <p class="lede">부속 이끈음 화음은 목표를 기준으로, 온음계적 vii°와 vii°7을 쓰듯이 성부를 진행합니다. 같은 중복과 해결이 적용됩니다.</p>
      <ul>
        <li>근음인 <b>일시적 이끈음</b>은 반음 올라가 목표의 근음이 됩니다. 중복하지 마세요.</li>
        <li><b>7음</b>은 <b>순차 하행으로 해결</b>됩니다(C의 vii°7/V에서 E♭은 D로).</li>
        <li>5음은 보통 순차로 내려가고, 3음은 올라가거나 내려갈 수 있습니다(여기서는 A가 G로 내려가므로 C의 이끈음 B는 V에서 중복되지 않습니다).</li>
        <li>3화음 vii°<sup>6</sup>/x는 vii°<sup>6</sup>처럼 3음(베이스)을 중복합니다.</li>
      </ul>
      ${satb(M.SATB74.satb, M.SATB74.nums, { label: "C 장조: 4성부로 IV, V의 vii 감7, V, I; 올림 F는 G로 올라가고 내림 E는 D로 내려감", marks: [[], ['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>도해에서 vii°7/V의 모든 성부는 V로 순차 진행합니다. F♯(베이스)은 G로 올라가고, E♭(테너)은 D로, C(소프라노)는 B로, A(알토)는 G로 내려갑니다.</p>`,
    cam: { target: [ST.ltvl, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt74', look: { lt: 0 }, scene: 'ltvl',
    fig: "4성부의 vii°7/V → V",
  },
  {
    kicker: '7.4', title: "부속 화음의 오류", sub: "해결되지 않은 경향음, 중복, 병행",
    body: `
      <p class="lede">부속 화음의 오류 대부분은 그 변화음이 경향음임을 잊어서 생깁니다.</p>
      <ul>
        <li><b>일시적 이끈음이 올라가지 않거나</b>(여기서는 F♯이 D로 내려감) 중복됩니다.</li>
        <li><b>7음이 내려가지 않고</b> 도약하거나 올라갑니다(여기서는 E♭이 G로 도약).</li>
        <li><b>병행 5도 또는 8도</b>, 특히 V/x와 그 목표가 모두 기본형이고 근음이 5도 떨어져 있을 때입니다.</li>
        <li><b>잘못된 표기</b>: 이끈음을 이명동음으로 적거나(F♯ 대신 G♭) 화음을 엉뚱한 음 위에 세우는 것입니다.</li>
      </ul>
      ${satb(M.ERRORS.wrong, M.ERRORS.nums, { d: 'w', label: "틀림: V의 vii 감7에서 V로, 7음이 올라가며 도약하고 이끈음이 내려감", marks: [['', '', '!', '!'], ['', '', '!', '!']] })}
      ${satb(M.ERRORS.right, M.ERRORS.nums, { d: 'w', label: "바름: 7음은 D로 내려가고 이끈음은 G로 올라감", marks: [['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>위의 두 버전은 같은 화음을 씁니다. 시험에서는 각 부속 화음을 점검하세요. 이끈음이 다음 화음의 근음보다 반음 아래에 있고, 실제로 그리로 가는가? 7음은 순차로 내려가는가?</p>`,
    cam: { target: [ST.errors - 1.4, 2.4, 0], az: -2, el: 8, dist: 54 }, lit: 'wrong', look: { lt: 0 }, scene: 'errors',
    fig: "옳고 그름",
  },
];

const ladderNum = s => M.LADDER[M.ladderAt(s).k];
export const PLATES = {
  prog: { text: "V를 잠시 으뜸화하는 C 장조 악구: IV, 이어서 베이스에 올림 F가 있는 V⁶₅/V, 그다음 V. 베이스는 F, 올림 F, G로 반음씩 올라갑니다.", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['key', "C 장조"], ['now', n ? rn(n) : 'rest'], ["반음계적 음", 'F♯']]; } },
  applied: { text: "V⁶₅/V는 G의 딸림7화음 제1전위입니다. 그 3음 올림 F는 G의 이끈음이고, 7음 C는 B로 내려갑니다.", facts: () => [['notes', spell(M.KEY, 'V65/V')], ['bass', "F♯ (3음)"], ["해결 음", `V: ${spell(M.KEY, 'V')}`]] },
  target: { text: "V, 으뜸화되는 화음입니다. 자신의 딸림이 앞에 놓이면 잠시 으뜸처럼 들리고, 다음 화음 I가 C를 되돌려 놓습니다.", facts: () => [['notes', spell(M.KEY, 'V')], ['quality', 'major']] },
  kbo: { text: "건반 위에 놓인 악구의 각 화음. 부속 화음의 건반은 빨간색, 그 목표의 건반은 파란색입니다.", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['chord', n ? rn(n) : 'rest'], ['keys', n ? M.OPEN.satb[M.openAt(s).k].map(x => T.show(x)).join(' ') : '–']]; } },
  kbt: { text: "C 장조는 흰 건반만 씁니다. C 장조에서 검은 건반은 반음계적 음, 곧 변화한 음계음입니다.", facts: () => [["C 장조", T.keyScale(M.KEY).slice(0, 7).map(sh).join(' ')]] },
  ckey: { text: "주조: 곡이 시작하고 끝나는 으뜸입니다. 으뜸화는 이것을 바꾸지 않습니다.", facts: () => [['tonic', 'C'], ['signature', "샤프도 플랫도 없음"]] },
  tmp: { text: "F를 F♯으로 올리면 G 주변의 음이 G 장조의 음이 되어 G가 으뜸처럼 들립니다. F♯은 C에서는 ♯4̂이고 G에서는 이끈음입니다.", facts: s => [["변화한 음", `${M.TON_ALTER.from} → ${sh(M.TON_ALTER.to + '4')}`], ["일시적 으뜸", M.TON_LOCAL], ['now', M.tonicAt(s).g > 0.5 ? "G 으뜸화" : "C 장조"]] },
  diatonic: { text: "C 장조의 일곱 3화음. 그중 장3화음과 단3화음 다섯 개는 으뜸화될 수 있습니다. I는 이미 으뜸이고, vii°는 감3화음이어서 으뜸화될 수 없습니다.", facts: s => [["지금의 목표", rn(ladderNum(s).t)], ['tonicizable', M.TARGETS.map(rn).join(' ')], ['not', "vii° (감3화음)"]] },
  vx: { text: "V7/x: 근음이 목표의 근음보다 완전 5도 위인 딸림7화음. 그 3음이 일시적 이끈음입니다(임시표가 필요하면 빨간색).", facts: s => { const l = ladderNum(s); return [['chord', rn('V7/' + l.t)], ['notes', spell(M.KEY, 'V7/' + l.t)], ["해결 음", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  viix: { text: "vii°7/x: 근음이 목표의 이끈음, 곧 근음보다 반음 아래인 감7화음.", facts: s => { const l = ladderNum(s); return [['chord', rn('viio7/' + l.t)], ['notes', spell(M.KEY, 'viio7/' + l.t)], ["해결 음", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  tonicrow: { text: "으뜸화: C의 V7/V와 V. G는 화음 둘 동안 으뜸처럼 들리지만 G의 종지는 없으며, 악구는 C의 V7–I로 끝납니다.", facts: () => [['key', "처음부터 끝까지 C 장조"], ['tonicized', "V (G)"], ['cadence', "C에서"]] },
  modrow: { text: "전조: V7/V 뒤에 음악이 G에 머물며 G의 완전 정격 종지로 그것을 확인합니다. 조가 바뀌었습니다.", facts: () => [['from', "C 장조"], ['to', "G 장조"], ['cadence', "G의 V7–I"]] },
  satb72: { text: "4성부로 I, V7/V, V, I. 완전한 V7이 I로 해결되듯, 완전한 V7/V는 불완전한 V(근음 세 개)로 해결됩니다.", facts: () => [['V7/V', spell(M.KEY, 'V7/V')], ["errors (vlErrors)", `${T.vlErrors(M.SATB72.satb, M.KEY).length}`]] },
  lt72: { text: "F♯, 일시적 이끈음은 반음 올라가 V의 근음 G가 됩니다. 절대 중복하지 마세요.", facts: () => [['from', "F♯4 (알토)"], ['to', 'G4'], ['interval', T.interval('F#4', 'G4').long]] },
  sev72: { text: "C, V7/V의 7음은 순차로 내려가 V의 3음 B가 됩니다.", facts: () => [['from', "C5 (소프라노)"], ['to', 'B4'], ['interval', T.interval('C5', 'B4').long]] },
  twovoice: { text: "I, V⁶, I, IV, V/V, V를 암시하는 소프라노와 베이스 선율: 으뜸화된 V에서의 반종지.", facts: () => [['soprano', M.BASS72.sop.map(x => T.show(x)).join(' ')], ['bass', M.BASS72.bass.map(x => T.show(x)).join(' ')]] },
  sharp4: { text: "♯4̂ → 5̂: C 장조에서 F♯에서 G로. 선율이 G의 이끈음을 빌려 오며, 이는 V/V → V를 암시합니다.", facts: () => [['♯4̂', 'F♯'], ['5̂', 'G'], ['implied', "V/V → V"]] },
  kblt: { text: "건반 위의 부속 이끈음 화음, 그리고 V. F♯과 E♭은 둘 다 C 장조 밖의 음입니다.", facts: s => [['now', M.ltAt(s).half ? rn('viiø7/V') : rn('viio7/V')]] },
  stack: { text: "아래 세 음 F♯ A C는 감3화음입니다. G의 이끈음 위에 쌓은 단3도 두 개입니다.", facts: () => [['root', 'F♯'], ['thirds', "m3 + m3"], ["바깥 음정", "감5도"]] },
  dim7: { text: "vii°7/V: 단3도 세 개, F♯ A C E♭. 7음 E♭은 근음 위의 감7도입니다.", facts: () => [['notes', spell(M.KEY, 'viio7/V')], ['quality', "감7화음"], ['tonicizes', "V (장3화음) 또는 모든 단3화음"]] },
  half7: { text: "viiø7/V: F♯ A C E, 맨 위가 장3도. 반감7 부속 화음은 장3화음만 으뜸화합니다.", facts: () => [['notes', spell(M.KEY, 'viiø7/V')], ['quality', "반감7화음"], ['tonicizes', "장3화음만"]] },
  satb74: { text: "4성부로 IV, vii°7/V, V, I. 부속 화음의 모든 성부가 순차로 움직입니다.", facts: () => [['vii°7/V', spell(M.KEY, 'viio7/V')], ["errors (vlErrors)", `${T.vlErrors(M.SATB74.satb, M.KEY).length}`]] },
  lt74: { text: "F♯, 베이스에서 반음 올라가 G로: 일시적 이끈음이 V의 근음으로 갑니다.", facts: () => [['from', 'F♯3'], ['to', 'G3']] },
  sev74: { text: "E♭, vii°7/V의 7음은 반음 내려가 D, 곧 V의 5음이 됩니다.", facts: () => [['from', "E♭4 (테너)"], ['to', 'D4'], ['interval', T.interval('Eb4', 'D4').long]] },
  right: { text: "바름: F♯은 G로 올라가고, E♭은 D로 내려가고, C는 B로 내려가고, A는 G로 내려갑니다.", facts: () => [["이끈음", "F♯ → G"], ['seventh', "E♭ → D"]] },
  wrong: { text: "틀림: 일시적 이끈음 F♯이 3도 내려가 D가 되고, 7음 E♭이 G로 도약해 올라갑니다. 두 경향음 모두 해결되지 않았습니다.", facts: () => [["이끈음", "F♯ → D (G로 올라가야 함)"], ['seventh', "E♭ → G (D로 내려가야 함)"]] },
};
