// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals and counts come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const q = s => s.split(' ').map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const SIG = k => { const n = T.count(k); return n ? `${Math.abs(n)} ${n > 0 ? 'sharp' : 'flat'}${Math.abs(n) > 1 ? 's' : ''}` : 'none'; };

export const PAGES = [
  {
    kicker: "1장", title: "음악의 기초 I", sub: "음높이, 장음계와 조, 리듬, 박자, 그리고 표현",
    body: `
      <p class="lede">음악은 두 차원으로 조직된 소리입니다. 음높이(얼마나 높고 낮은가)와 시간(언제, 얼마나 오래)입니다. 악보는 이 둘을 한꺼번에 적습니다.</p>
      <p>도해는 C 장음계를 연주합니다. 건반이 눌릴 때마다 음표는 오선보에서 한 단계씩 올라갑니다. 악보에서 위로 갈수록 높은 음이고, 오른쪽으로 갈수록 나중입니다.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4).join(' '))} | ${q(M.C_SCALE.slice(4).join(' '))}`, under: M.C_SCALE.map(n => sh(n)), play: true, bpm: 100, label: "C4에서 C5까지의 C 장음계, 4분음표로" })}
      <p>이 장은 나머지 과정의 바탕이 되는 기초를 다룹니다. 오선보에서 음높이 읽기, 반음과 온음, 장음계와 조표, 음표의 길이, 박자와 박자표, 리듬 패턴, 그리고 템포·셈여림·아티큘레이션의 표현 기호입니다.</p>
      <p>AP 시험의 절반 정도는 듣기입니다. 음악을 듣고 들은 것을 알아내거나 적습니다. 이 책의 모든 예시는 소리가 납니다. <b>재생</b>을 누르고, 도해에서 분해를 열어 들어 보세요.</p>`,
    cam: { target: [ST.keys + 0.4, 2.4, 0], az: -6, el: 16, dist: 54 }, lit: 'cscale', look: {}, scene: 'keys',
    fig: "오선을 따라 올라가고, 건반을 따라 올라가기",
  },
  {
    kicker: '1.1', title: "음높이와 오선보", sub: "음이름, 음자리표, 큰보표",
    body: `
      <p class="lede">음높이는 특정한 진동수를 가진 음입니다. 오선보에서는 선과 칸 위의 위치로 나타내고, 음자리표는 각 선이 어느 음이름인지 알려 줍니다.</p>
      <p>음높이는 일곱 가지 음이름 <b>A B C D E F G</b>를 쓰고, 그다음엔 되풀이됩니다. 같은 음이름이 다시 나올 때까지의 거리가 <b>옥타브</b>이고, 높은 쪽은 진동수가 두 배입니다(A4는 ${M.A4_HZ} Hz, A5는 ${2 * M.A4_HZ} Hz).</p>
      <ul>
        <li><b>높은음자리표</b>(G 음자리표): 말린 부분이 둘째 줄 G4를 감쌉니다. 아래에서부터 줄: ${M.LINES.treble.map(sh).join(' ')}, 칸: ${M.SPACES.treble.map(sh).join(' ')}.</li>
        <li><b>낮은음자리표</b>(F 음자리표): 두 점이 넷째 줄 F3을 사이에 둡니다. 줄: ${M.LINES.bass.map(sh).join(' ')}, 칸: ${M.SPACES.bass.map(sh).join(' ')}.</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: q(M.LINES.treble.join(' ')) }] }], under: M.LINES.treble.map(sh), play: true, label: "높은음자리 오선의 다섯 줄: E G B D F" })}
      ${score({ staves: [{ clef: 'bass', voices: [{ notes: q(M.LINES.bass.join(' ')) }] }], under: M.LINES.bass.map(sh), play: true, label: "낮은음자리 오선의 다섯 줄: G B D F A" })}
      <p>오선 밖의 음은 짧은 <b>덧줄</b> 위에 놓입니다. 가온 C, 즉 C4는 높은음자리 오선 아래 덧줄 하나, 또는 낮은음자리 오선 위 덧줄 하나에 놓이며, 같은 음높이이고 같은 건반입니다. 두 오선을 묶은 것이 피아노 음악의 <b>큰보표</b>입니다.</p>
      <p>도해는 음 하나를 높은음자리 오선에서 올라가게 하고 낮은음자리 오선에서 내려가게 합니다. 음의 이름표는 과학적 음높이 표기법에 따라 음이름, 임시표, 옥타브 숫자를 보여 주며, 옥타브 숫자는 C마다 올라갑니다(B3은 C4 바로 아래).</p>`,
    cam: { target: [ST.clefs + 2.6, 0.6, 0], az: -4, el: 10, dist: 60 }, lit: 'walker', look: {}, scene: 'clefs',
    fig: "하나의 음높이, 두 가지 음자리표",
  },
  {
    kicker: '1.1', title: "임시표와 C 음자리표", sub: "샤프, 플랫, 내추럴, 이명동음; 알토 음자리표와 테너 음자리표",
    body: `
      <p class="lede">임시표는 음이름의 음높이를 올리거나 내립니다. <b>샤프</b>(♯)는 반음 올리고, <b>플랫</b>(♭)은 반음 내리며, <b>내추럴</b>(♮)은 둘 중 어느 쪽이든 취소합니다.</p>
      <p>임시표는 같은 줄이나 칸의 음표 머리 <b>왼쪽</b>에 적지만, 읽을 때는 음이름 뒤에 말합니다(F♯, B♭). 그 줄이나 칸에서는 마디선까지 유지됩니다.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "F4q F#4q F#4q Fn4q | Bb4q B4q Bb4h", play: true, label: "F, 올림 F, 올림 F, 제자리 F; 내림 B, 제자리 B, 내림 B" })}
      <p><b>이명동음</b>은 한 음높이를 두 가지로 적은 것입니다. C♯과 D♭, F♯과 G♭, E♯과 F가 그 예입니다. 어느 표기가 맞는지는 맥락(조, 음계, 화음)에 따라 달라집니다.</p>
      <p><b>C 음자리표</b>는 가온 C를 중심으로 합니다. <b>알토 음자리표</b>는 C4를 가운뎃줄에 놓고(비올라 악보), <b>테너 음자리표</b>는 넷째 줄에 놓습니다(높은 첼로, 바순, 트롬본 악보). 도해에서 알토 오선의 파란 온음표가 가온 C이며, 높은음자리와 낮은음자리 오선 사이 덧줄의 C와 같은 음높이입니다.</p>
      ${score({ clef: 'alto', notes: q(M.LINES.alto.join(' ')), under: M.LINES.alto.map(sh), play: true, timbre: 'strings', label: "알토 오선의 다섯 줄: F A C E G" })}
      <p>시험에서는 음을 음이름(과 임시표)으로 부르고 올바른 옥타브에 놓아야 합니다. 선율을 한 옥타브 높게 적으면 다른 음높이입니다.</p>`,
    cam: { target: [ST.clefs + 10.5, 3.2, 0], az: 4, el: 8, dist: 24 }, lit: 'alto', look: {}, scene: 'clefs',
    fig: "세 가지 음자리표로 본 가온 C",
  },
  {
    kicker: '1.2', title: "리듬 길이", sub: "음표와 쉼표, 점과 붙임줄",
    body: `
      <p class="lede">음표의 모양이 길이를 알려 줍니다. 각 길이는 앞의 것의 절반입니다. 온음표 하나는 2분음표 둘, 4분음표 넷, 8분음표 여덟, 또는 16분음표 열여섯과 길이가 같습니다.</p>
      ${tbl(['note', "온음표에 대한 비율", "4/4에서의 박 수"], M.VALUES.map(v => [v.name, v.n === 1 ? '1' : `1/${v.n}`, `${v.beats}`]))}
      <p>온음표는 속이 빈 머리이고, 2분음표는 기둥이 붙고, 4분음표는 머리가 채워지고, 8분음표는 꼬리가 하나, 16분음표는 둘입니다. 이웃한 음표의 꼬리는 <b>보</b>로 이어집니다. 모든 길이에는 같은 길이의 침묵인 <b>쉼표</b>가 짝으로 있습니다.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5w | C5h C5h | C5q C5q C5q C5q | C5e C5e C5e C5e C5e C5e C5e C5e", play: true, bpm: 72, label: "온음표, 2분음표, 4분음표, 8분음표의 한 마디씩" })}
      <p>음을 더 길게 만드는 방법은 두 가지입니다.</p>
      <ul>
        <li><b>점</b>은 그 음표 자체 길이의 절반을 더합니다. 점2분음표는 2 + 1 = ${M.dotted('h')}박이고, 점4분음표는 ${M.dotted('q')}박입니다. <b>겹점</b>은 절반에 이어 그 절반의 절반을 더합니다. 겹점2분음표는 ${M.doubleDotted('h')}박입니다.</li>
        <li><b>붙임줄</b>은 같은 음높이의 두 음을 둘을 합한 길이의 한 소리로 잇고, 점과 달리 마디선을 넘을 수 있습니다.</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "G4h. | G4q. A4e B4q | C5h_ C5e B4e | A4h. ", play: true, bpm: 88, label: "점2분음표, 점4분음표와 8분음표, 붙임줄" })}`,
    cam: { target: [ST.values - 1.0, 2.6, 0], az: -2, el: 6, dist: 50 }, lit: 'quarter', look: {}, scene: 'values',
    fig: "나뉜 온음표 하나",
  },
  {
    kicker: '1.3', title: "반음과 온음", sub: "서양 음악에서 가장 작은 거리",
    body: `
      <p class="lede"><b>반음</b>(세미톤)은 두 음높이 사이에서 가장 작은 거리입니다. 건반에서 검은 건반이든 흰 건반이든 바로 다음 건반까지입니다. <b>온음</b>(홀톤)은 반음 둘입니다.</p>
      <p>이웃한 흰 건반 대부분은 사이에 검은 건반이 있어서 온음 간격입니다(C–D, F–G). 두 쌍은 그렇지 않습니다. <b>E–F</b>와 <b>B–C</b>는 사이에 검은 건반이 없어서 반음입니다. 모든 검은 건반은 양옆의 흰 건반과 반음 사이입니다.</p>
      ${score({ clef: 'treble', notes: "E4h F4h | B4h C5h | C4h D4h | F#4h G#4h", play: true, under: ['half', '', 'half', '', 'whole', '', 'whole', ''], label: "반음 E–F와 B–C; 온음 C–D와 올림 F–올림 G" })}
      <p>도해는 각 간격을 차례로 보여 줍니다. 반음은 빨간 호, 온음은 파란 호입니다. E에서 F♯은 검은 건반을 쓰지만 온음입니다. 그 안에 반음이 둘(E–F, F–F♯) 들어 있기 때문입니다.</p>
      <p>반음은 두 음이름(E–F, <b>diatonic</b>, 곧 온음계적)으로 적을 수도 있고, 한 음이름과 임시표(F–F♯, <b>chromatic</b>, 곧 반음계적)로 적을 수도 있습니다. 소리는 같습니다.</p>`,
    cam: { target: [ST.steps + 0.5, 1.8, 0], az: -4, el: 26, dist: 30 }, lit: 'step', look: {}, scene: 'steps',
    fig: "반음, 온음",
  },
  {
    kicker: '1.4', title: "장음계", sub: "온음, 온음, 반음, 온음, 온음, 온음, 반음",
    body: `
      <p class="lede">장음계는 으뜸음에서 그 옥타브 위까지 여덟 음이며, 음이름을 한 번씩 쓰고, 3음과 4음 사이 및 7음과 8음 사이를 제외한 모든 간격이 온음입니다.</p>
      ${tex(M.PATTERN.join('\\;'))}
      <p>C에서는 이 패턴이 흰 건반만으로 이루어집니다. 다른 음에서 시작하면 반음의 자리를 지키기 위해 샤프나 플랫이 필요합니다. 도해는 D 장음계를 쌓습니다. D–E는 온음, E–F♯도 온음(그래서 F를 올려야 함), F♯–G는 반음, 이어서 G–A, A–B, B–C♯이 온음(그래서 C를 올려야 함), C♯–D는 반음입니다.</p>
      ${score({ clef: 'treble', notes: q(M.SCALE.join(' ')), under: M.PATTERN.map(w => w === 'H' ? 'half' : 'whole').concat(['']).map((w, i) => i ? M.PATTERN[i - 1] === 'H' ? 'H' : 'W' : ''), play: true, bpm: 120, label: "온음과 반음이 있는 D 장음계" })}
      <p>어떤 으뜸음의 장음계든 적는 방법은 이렇습니다. 일곱 음이름을 차례로 쓰고, 모든 간격이 패턴에 맞을 때까지 샤프나 플랫을 붙입니다. 음이름은 한 번씩만 나오므로 한 음계에 G♭과 G가 섞이는 일은 없습니다.</p>`,
    cam: { target: [ST.scale + 2.2, 2.0, -0.6], az: -4, el: 22, dist: 46 }, lit: 'pattern', look: {}, scene: 'scale',
    fig: "D 장조, 단계별로",
  },
  {
    kicker: '1.4', title: "음계의 음 이름", sub: "으뜸음, 위으뜸음, 가온음, 버금딸림음, 딸림음, 버금가온음, 이끈음",
    body: `
      <p class="lede">음계의 모든 음에는 <b>으뜸음</b>, 곧 음악이 돌아오는 중심음 위에서의 자리를 나타내는 번호와 이름이 있습니다.</p>
      ${tbl(['degree', 'name', "D 장조에서"], T.DEGREES.map((d, i) => [deg(i + 1), d, sh(M.SCALE[i])]))}
      <p>이름은 각 음이 어디에 있는지를 설명합니다. <b>딸림음</b>(${deg(5)})은 으뜸음 위로 5도, <b>버금딸림음</b>(${deg(4)})은 으뜸음 아래로 5도입니다. <b>가온음</b>(${deg(3)})은 으뜸음에서 딸림음까지의 중간이고, <b>버금가온음</b>(${deg(6)})은 으뜸음에서 버금딸림음까지 내려가는 중간입니다. <b>이끈음</b>(${deg(7)})은 으뜸음보다 반음 아래에 있으며 으뜸음으로 끌려 올라갑니다.</p>
      ${score({ clef: 'treble', notes: `${q(M.SCALE.slice(0, 7).join(' '))} D5h`, under: ['1', '2', '3', '4', '5', '6', '7', '1'], play: true, bpm: 100, label: "음 번호가 표시된 D 장음계" })}
      <p>${deg(7)}이 으뜸음보다 온음 아래일 때(다음 장의 자연단음계처럼)에는 <b>아래으뜸음</b>이라고 부릅니다.</p>
      <p>끌림을 들어 보세요. 음계를 연주하다가 ${deg(7)}에서 멈춥니다. 이끈음은 으뜸음이 뒤따를 때까지 끝나지 않은 것처럼 들립니다.</p>
      ${listen(`${q(M.SCALE.slice(0, 7).join(' '))} rh`, { bpm: 100, text: "이끈음에서 멈추며 연주" })}`,
    cam: { target: [ST.scale + 2.2, 1.4, 0.2], az: 2, el: 26, dist: 40 }, lit: 'dscale', look: {}, scene: 'scale',
    fig: "일곱 음, 하나의 으뜸음",
  },
  {
    kicker: '1.5', title: "장조와 조표", sub: "샤프와 플랫의 순서; 5도권",
    body: `
      <p class="lede">장음계로 만들어진 음악은 <b>그 조</b>입니다. 샤프나 플랫을 매번 적는 대신, 악보는 모든 오선의 맨 앞에 한 번만 <b>조표</b>로 적습니다.</p>
      <p>샤프는 항상 <b>${T.SHARPS.join(' ')}</b> 순서로 붙고, 플랫은 그 반대인 <b>${T.FLATS.join(' ')}</b> 순서로 붙습니다. 샤프가 셋인 조는 처음 셋, 곧 F♯, C♯, G♯을 가집니다.</p>
      ${score({ clef: 'treble', key: 'E', notes: q(T.scale('E4').join(' ')), play: true, bpm: 120, label: "E 장조: 조표에 샤프 네 개, 그리고 그 음계" })}
      <p>조표 읽는 법은 이렇습니다.</p>
      <ul>
        <li><b>샤프</b>: 장조는 마지막 샤프보다 반음 위입니다. 마지막 샤프가 G♯이면 A 장조(${SIG('A')})입니다.</li>
        <li><b>플랫</b>: 장조는 끝에서 두 번째 플랫입니다. 플랫 B♭ E♭ A♭이면 E♭ 장조입니다. 플랫 하나는 F 장조입니다.</li>
      </ul>
      <p>그 조에 속하는 음은 <b>diatonic</b>(온음계적)이고, 조 밖의 음은 악보에 임시표가 필요하며 <b>chromatic</b>(반음계적)입니다.</p>
      <p><b>5도권</b>은 시계 방향으로 한 조씩 갈 때마다 5도 높아지고 샤프가 하나 늘어나(또는 플랫이 하나 줄어들도록) 조를 배열한 것입니다. 이웃한 조는 한 음만 빼고 모든 음을 공유합니다. 그만큼 가까운 관계입니다. 맨 아래에서 F♯(샤프 여섯)과 G♭(플랫 여섯)은 이명동음 조로, 피아노에서는 같은 건반입니다.</p>
      ${tbl(['sharps', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["장조", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(n)))]])}
      ${tbl(['flats', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["장조", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(-n)))]])}`,
    cam: { target: [ST.circle, 0.3, 0], az: 0, el: 4, dist: 48 }, lit: 'circle', look: {}, scene: 'circle',
    fig: "5도권",
  },
  {
    kicker: '1.6', title: "단순 박 나눔과 복합 박 나눔", sub: "박을 둘로, 박을 셋으로",
    body: `
      <p class="lede"><b>박</b>은 발로 맞추는 맥박입니다. 더 빠른 맥박은 박을 나누고, 더 느린 맥박은 박을 묶습니다. 이 모두가 <b>박자</b>입니다. 나눔, 박, 마디의 세 가지 맥박 속도가 동시에 있습니다.</p>
      <ul>
        <li><b>단순</b> 박자: 각 박이 <b>둘</b>로 나뉩니다. 2/4에서 박은 4분음표이고, 8분음표 둘로 나뉩니다.</li>
        <li><b>복합</b> 박자: 각 박이 <b>셋</b>으로 나뉩니다. 6/8에서 박은 점4분음표이고, 8분음표 셋으로 나뉩니다.</li>
      </ul>
      <p>도해의 두 줄은 박이 같고(빨강), 나눔만 다릅니다(파랑). 소리 내어 세어 보세요. "one-and, two-and"와 "one-and-a, two-and-a"를 비교해 봅니다.</p>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e C5e G4e G4e | C5q G4q", play: true, bpm: 72, label: "단순 2박자: 박이 둘로 나뉨" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e C5e C5e G4e G4e G4e | C5q. G4q.", play: true, bpm: 72, label: "복합 2박자: 박이 셋으로 나뉨" })}
      <p>시험에서는 발췌곡을 듣고 박이 둘로 나뉘는지 셋으로 나뉘는지 말해야 합니다. 선율의 리듬 너머, 그 밑에 깔린 일정한 나눔에 귀를 기울이세요.</p>`,
    cam: { target: [ST.division, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'compound', look: {}, scene: 'division',
    fig: "한 박에 둘, 한 박에 셋",
  },
  {
    kicker: '1.7', title: "박자와 박자표", sub: "2박자, 3박자, 4박자; 두 숫자의 뜻",
    body: `
      <p class="lede">박은 마디로 묶이고, 각 마디의 첫 박인 <b>센박</b>이 가장 강합니다. 마디에 두 박이면 <b>2박자</b>, 세 박이면 <b>3박자</b>, 네 박이면 <b>4박자</b>입니다.</p>
      <p>박자에는 두 가지 이름이 있습니다. 단순 또는 복합(박이 나뉘는 방식)과 2박자, 3박자, 4박자(박이 묶이는 방식)입니다. 3/4는 단순 3박자이고, 6/8은 복합 2박자입니다.</p>
      <p><b>박자표</b>는 이 둘을 모두 담고 있습니다.</p>
      <ul>
        <li>윗숫자가 <b>2, 3 또는 4</b>: 단순 박자이며, 박의 수를 셉니다. 아랫숫자는 한 박을 차지하는 음표입니다(4는 4분음표, 8은 8분음표, 2는 2분음표).</li>
        <li>윗숫자가 <b>6, 9 또는 12</b>: 복합 박자입니다. 3으로 나누면 박의 수(2, 3, 4)가 됩니다. 아랫숫자는 <i>나눔</i>이고, 박은 그것 셋, 곧 점음표입니다.</li>
      </ul>
      ${tbl(["박자표", 'meter', "마디당 박 수", "박"], M.METERS.map(m => [m.ts, `${m.kind} ${m.type}`, `${m.beats}`, m.kind === 'compound' ? (m.d === 8 ? "점4분음표" : m.d === 4 ? "점2분음표" : "점8분음표") : (m.d === 4 ? 'quarter' : m.d === 8 ? 'eighth' : 'half')]))}
      <p><b>C</b>(보통 박자)는 4/4를 뜻하고, C에 세로선을 그은 <b>얼라 브레베</b>(cut time)는 2/2를 뜻합니다.</p>
      <p>도해에서 블록의 높이는 각 박의 세기입니다. 센박이 가장 강하고, 4/4에서는 3박이 2박과 4박보다 조금 강합니다.</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 100, label: "3/4박자: 강, 약, 약" })}`,
    cam: { target: [ST.meter - 0.6, 0.8, 0], az: -2, el: 8, dist: 38 }, lit: 'meter', look: {}, scene: 'meter',
    fig: "강박과 약박",
  },
  {
    kicker: '1.8', title: "리듬 패턴", sub: "한 박 채우기; 박이 보이게 하는 묶음; 스윙",
    body: `
      <p class="lede">한 박을 채우는 방법은 몇 가지뿐입니다. 눈과 귀로 익혀 두면 리듬을 읽고 쓰는 일이 패턴을 알아보는 일이 됩니다.</p>
      <p>4분음표가 한 박인 단순 박자에서는 4분음표 하나, 8분음표 둘, 16분음표 넷, 8분음표 하나와 16분음표 둘(또는 16분음표 둘과 8분음표 하나), 그리고 <b>점음표 리듬</b>인 점8분음표와 16분음표(긴 음 다음 짧은 음)가 있습니다.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5s C5s C5s C5s C5e. C5s | C5e C5s C5s C5s C5s C5e C5s C5e. C5q", play: true, bpm: 72, label: "단순 박자의 박 패턴" })}
      <p>점4분음표가 한 박인 복합 박자에서는 점4분음표 하나, 4분음표와 8분음표, 8분음표와 4분음표, 8분음표 셋, 그리고 점8분음표, 16분음표, 8분음표가 있습니다.</p>
      ${score({ clef: 'treble', time: '6/8', notes: "C5q. C5q C5e | C5e C5q C5e C5e C5e | C5e. C5s C5e C5q.", play: true, bpm: 66, label: "복합 박자의 박 패턴" })}
      <p>리듬을 적을 때는 모든 박이 보이도록 보를 묶고 나눕니다. 보는 박 안에서 묶고 박을 가로지르지 않으며, 4/4 마디의 가운데(2박과 3박 사이)를 가로질러서도 안 됩니다.</p>
      <p><b>스윙</b>은 악보에서 벗어나는 연주 방식입니다. 같게 적힌 8분음표 둘을 긴 음 다음 짧은 음으로, 두 번째를 늦게 연주합니다. 도해의 아래쪽 줄에서 적힌 음표 쌍은 균등하고, 스윙 쌍은 박의 3분의 2와 3분의 1에 가깝습니다.</p>
      ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 120, text: "고른 8분음표" })} ${listen('C5q3 C5e3 C5q3 C5e3 C5q3 C5e3 C5q3 C5e3', { bpm: 120, text: "스윙 8분음표" })}`,
    cam: { target: [ST.patterns, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'beats8', look: {}, scene: 'patterns',
    fig: "한 박을 채우는 방법",
  },
  {
    kicker: '1.9', title: "템포", sub: "이탈리아어 용어, 메트로놈 기호, 속도 변화",
    body: `
      <p class="lede">템포는 박의 속도입니다. 단어나 메트로놈 숫자, 또는 둘 다로 표시하며, 대개 곡이나 악절의 처음에 놓입니다.</p>
      ${tbl(['speed', 'terms'], M.TEMPOS.map(t => [t.group, t.terms.map(x => `<i>${x}</i>`).join(', ')]))}
      <p><b>메트로놈 기호</b>는 박을 이루는 음표와 분당 박 수를 나타냅니다. “4분음표 = 88”은 분당 88박입니다. 도해는 같은 ${M.RUN.tempo}초 동안 세 가지 기호가 똑딱이는 모습을 보여 줍니다. ${M.TEMPO_SHOW.map(t => `${t.bpm}에서 ${M.tempoBeats(t.bpm)}박`).join(', ')}.</p>
      <p>템포의 변화는 이렇습니다.</p>
      <ul>${M.CHANGES.map(([it, en]) => `<li><i>${it}</i>: ${en}</li>`).join('')}</ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q D5q E5q F5q | G5h G5h", play: true, bpm: 52, label: "느린 템포의 선율" })}
      ${listen('C5q D5q E5q F5q G5h G5h', { bpm: 152, text: "같은 선율을 allegro로" })}`,
    cam: { target: [ST.tempo - 1.2, 0.4, 0], az: -2, el: 6, dist: 40 }, lit: 'andante', look: {}, scene: 'tempo',
    fig: "세 가지 템포, 12초",
  },
  {
    kicker: '1.10', title: "셈여림과 아티큘레이션", sub: "얼마나 세게; 음이 어떻게 시작하고 끝나는가",
    body: `
      <p class="lede"><b>셈여림</b>은 크고 작음을 말하며, 언제나 주변 음악에 대한 상대적인 것입니다.</p>
      ${tbl(['mark', "이탈리아어", 'meaning'], M.DYNAMICS.map(([m, it, en]) => [`<b><i>${m}</i></b>`, `<i>${it}</i>`, en]))}
      <ul>
        <li>점진적 변화: <i>crescendo</i>(점점 세게)와 <i>decrescendo</i> 또는 <i>diminuendo</i>(점점 여리게)이며, 단어, 약어(<i>cresc.</i>, <i>dim.</i>), 또는 헤어핀(&lt; &gt;)으로 적습니다.</li>
        <li>갑작스러운 변화: <i>subito</i>("갑자기")이며, <i>subito p</i>가 그 예입니다. <b>단계적 셈여림</b>은 점진적 변화 없이 센 악절과 여린 악절 사이를 오가며, 바로크 음악에 많습니다.</li>
        <li>한 음에 주는 <b>셈여림 악센트</b>: <i>sf</i> 또는 <i>sfz</i>(<i>sforzando</i>).</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "{pp} C5q D5q E5q F5q | {f} G5q A5q G5q F5q | {p} E5w", play: true, bpm: 96, label: "pianissimo로 표시한 악구, 다음 forte, 다음 piano" })}
      <p><b>아티큘레이션</b>은 음이 어떻게 시작하고(어택) 끝나는지, 이웃한 음이 얼마나 이어지는지를 말합니다. <b>이음줄</b>이나 <b>legato</b>는 부드럽게 잇고, <b>staccato</b> 점은 짧게 끊고, <b>tenuto</b> 선은 각 음을 온전한 길이로 끌고, <b>악센트</b>(&gt;)와 더 강한 <b>marcato</b>(^)는 음을 더 세게 시작합니다. <b>트레몰로</b>는 한 음높이를 빠르게 되풀이하는 것입니다.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q' D5q' E5q' F5q' | G5q> F5q> E5q- D5q- | C5w", play: true, bpm: 100, label: "스타카토, 악센트, 테누토가 붙은 4분음표" })}
      <p>도해에서 각 블록의 너비는 음이 울리는 시간이고, 높이는 음을 시작하는 세기입니다.</p>`,
    cam: { target: [ST.dynamics, 1.0, 0], az: -2, el: 6, dist: 46 }, lit: 'dyn', look: {}, scene: 'dynamics',
    fig: "세기, 여림, 그리고 음의 시작",
  },
];

const f1 = x => x.toFixed(1);
export const PLATES = {
  keyboard: { text: "모든 건반은 하나의 음높이입니다. 흰 건반은 일곱 음이름이고, 각 검은 건반은 온음 떨어진 두 흰 건반 사이에 있으며 둘 모두의 이름으로 불립니다(C♯ 또는 D♭). 검은 건반 둘과 셋의 패턴이 옥타브마다 되풀이됩니다.", facts: () => [["옥타브당 건반 수", "12 (흰 건반 7, 검은 건반 5)"], ['shown', "C3에서 C6"]] },
  staff: { text: "다섯 줄과 네 칸. 각 줄과 칸은 음계의 한 단계이고, 음자리표가 어느 곳이 어느 음이름인지 정합니다.", facts: () => [['lines', '5'], ['spaces', '4'], ['clef', "높은음자리표 (G 음자리표)"]] },
  cscale: { text: "C 장음계는 흰 건반만 씁니다. 반음은 흰 건반 사이에 검은 건반이 없는 곳, 곧 E–F와 B–C에 놓입니다.", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : 'rest'], ['frequency', a.k >= 0 ? `${f1(T.freq(M.C_SCALE[a.k]))} Hz` : '–']]; } },
  treble: { text: "높은음자리표, 곧 G 음자리표는 양식화된 G로, 말린 부분이 이름이 된 줄인 가온 C 위의 G, 곧 G4를 감쌉니다. 높은 음역의 목소리와 악기(소프라노, 바이올린, 플루트, 피아노의 오른손)에 쓰입니다.", facts: () => [['names', "G4 (둘째 줄)"], ['lines', M.LINES.treble.map(sh).join(' ')]] },
  bass: { text: "낮은음자리표, 곧 F 음자리표는 양식화된 F로, 두 점이 가온 C 아래의 F, 곧 F3을 사이에 둡니다. 낮은 음역의 목소리와 악기(베이스, 첼로, 튜바, 피아노의 왼손)에 쓰입니다.", facts: () => [['names', "F3 (넷째 줄)"], ['lines', M.LINES.bass.map(sh).join(' ')]] },
  alto: { text: "C 음자리표는 두 곡선이 만나는 곳이 가온 C입니다. 알토 음자리표로서는 가운뎃줄에 놓이며 비올라의 음자리표이고, 넷째 줄로 옮기면 테너 음자리표입니다.", facts: () => [["알토: 가운뎃줄", 'C4'], ["테너: 넷째 줄", 'C4'], ["알토 오선의 줄", M.LINES.alto.map(sh).join(' ')]] },
  walker: { text: "음높이를 세 가지로 읽기: 오선보에서의 위치, 과학적 음높이 표기법의 이름(음이름, 임시표, 옥타브), 그리고 진동수. 옥타브 숫자는 C마다 올라갑니다.", facts: s => { const a = M.walkAt(s); return [['note', T.show(a.n)], ['frequency', `${f1(M.hz(a.n))} Hz`], ['staff', T.parse(a.n).dia >= T.parse('C4').dia && a.k < 5 ? 'treble' : 'bass']]; } },
  kb11: { text: "같은 음높이를 건반으로 본 것. 가온 C는 피아노 건반의 한가운데 근처에 있으며 C4입니다.", facts: () => [["가온 C", `C4, ${f1(T.freq('C4'))} Hz`], ['A4', `${M.A4_HZ} Hz`]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.d === 'w' ? 'whole' : v.d === 'h' ? 'half' : v.d === 'q' ? 'quarter' : v.d === 'e' ? 'eighth' : 'sixteenth',
    { text: `${v.name}의 길이는 ${v.n === 1 ? "4분음표 네 박" : `온음표의 1/${v.n}`}입니다. 그 쉼표는 같은 길이의 침묵입니다.`, facts: () => [["온음표 하나에", `${v.n}`], ["박 (4분음표가 한 박)", `${v.beats}`], ['dotted', `${v.beats * 1.5} beats`]] }])),
  kb13: { text: "반음 열두 개가 한 옥타브입니다. E와 F 사이, B와 C 사이에는 검은 건반이 없습니다. 그 흰 건반들은 반음 사이입니다.", facts: () => [["한 옥타브당 반음", '12'], ["흰 건반 사이의 반음", "E–F, B–C"]] },
  step: { text: "반음: 한 건반에서 바로 다음 건반까지. 온음: 반음 둘, 건반 하나를 건너뜀.", facts: s => { const p = M.STEPS[M.stepAt(s).k]; return [['from', T.show(p.a)], ['to', T.show(p.b)], ["반음", `${M.semis(p.a, p.b)}`], ['so', `${p.kind} 음정`]]; } },
  kb14: { text: "D 장조는 3–4음 사이와 7–8음 사이에 반음을 두기 위해 검은 건반 둘, F♯과 C♯이 필요합니다.", facts: () => [['sharps', "F♯, C♯"]] },
  dscale: { text: "D 장조: D에서 D까지 음이름을 한 번씩, 장음계의 간격 패턴으로. 두 샤프가 그 조표입니다.", facts: s => { const a = M.scaleAt(s); return [['note', T.show(M.SCALE[a.k])], ['degree', `${a.k % 7 + 1} (${T.DEGREES[a.k % 7]})`]]; } },
  pattern: { text: "장음계의 간격: 온 온 반 온 온 온 반. 반음은 3음과 4음 사이, 7음과 8음 사이.", facts: () => [['pattern', M.PATTERN.join(' ')], ["반음", `${M.PATTERN.filter(x => x === 'H').length}`], ["온음", `${M.PATTERN.filter(x => x === 'W').length}`]] },
  circle: { text: "시계 방향으로 한 조씩 갈 때마다 바로 앞 조의 완전 5도 위이고 샤프가 하나 늘며, 시계 반대 방향으로는 5도 아래이고 플랫이 하나 늡니다. 이웃한 조는 임시표가 하나 다릅니다.", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['signature', SIG(k)], ["5도 위", T.keyName(M.CIRCLE[(M.CIRCLE.indexOf(k) + 1) % 12])]]; } },
  sig: { text: "조표는 샤프를 F C G D A E B 순서로, 또는 플랫을 B E A D G C F 순서로, 음자리표에서 해당하는 줄과 칸에 적습니다.", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['accidentals', T.signature(k).map(a => sh(a + '4')).join(' ') || 'none']]; } },
  simple: { text: "단순 박자: 박이 같은 두 부분으로 나뉩니다. 2/4, 3/4, 4/4.", facts: () => [['example', '2/4'], ['beat', 'quarter'], ['division', "8분음표 둘"]] },
  compound: { text: "복합 박자: 박이 셋으로 나뉩니다. 박은 점음표입니다. 6/8, 9/8, 12/8.", facts: () => [['example', '6/8'], ['beat', "점4분음표"], ['division', "8분음표 셋"]] },
  meter: { text: "박자: 나눔, 박, 마디가 함께 맥박칩니다. 센박이 가장 강합니다.", facts: s => { const m = M.meterAt(s).m; return [["박자표", m.ts], ['meter', `${m.kind} ${m.type}`], ['beats', `${m.beats}`]]; } },
  beats8: { text: "4분음표 한 박을 채우는 흔한 네 가지 방법. 각각 합하면 한 박이 됩니다.", facts: () => M.PATTERNS.simple.slice(0, 4).map(p => [p.map(v => (v.endsWith('.') ? 'dotted ' : '') + M.VALUES.find(x => x.d === v[0]).name).join(' + '), `${M.patternLen(p)} beat`]) },
  swing: { text: "스윙: 같게 적힌 8분음표를 긴 음 다음 짧은 음으로 연주. 정확한 비율은 양식과 템포에 따라 다릅니다.", facts: () => [['written', "박의 ½ + ½"], ["스윙 (약)", "박의 ⅔ + ⅓"]] },
  ...Object.fromEntries(M.TEMPO_SHOW.map(t => [t.it, { text: `4분음표 = ${t.bpm}에서의 ${t.it[0].toUpperCase() + t.it.slice(1)}: 분당 ${t.bpm}박, ${(60 / t.bpm).toFixed(2)}초마다 한 박.`, facts: () => [["분당 박동수", `${t.bpm}`], [`${M.RUN.tempo}초 동안의 박 수`, `${M.tempoBeats(t.bpm)}`]] }])),
  dyn: { text: "시간에 따른 음량: pianissimo, fortissimo까지 crescendo, 갑작스러운(subito) piano, 다시 pianissimo로 diminuendo. 높이는 상대적이며 데시벨이 아닙니다.", facts: s => [['now', M.dynWord(M.U(s, 'dynamics'))]] },
  artic: { text: "아티큘레이션은 각 음의 모양을 만듭니다. legato는 잇고, tenuto는 온전한 길이로 끌고, staccato는 짧게 하고, 악센트와 marcato는 더 세게 칩니다.", facts: () => M.ARTIC.map(a => [a.name, a.len >= 0.95 ? "온전한 길이" : a.len < 0.5 ? 'short' : "조금 떼어서"]) },
};
