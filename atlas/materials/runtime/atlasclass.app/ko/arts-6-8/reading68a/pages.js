// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every score is drawn by
// ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const L = ns => ns.map(M.letter).join(' ');
const beatsW = b => `${b} beat${b === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;

export const PAGES = [
  {
    kicker: "5장", title: "악보 읽기", sub: "종이 위의 음높이와 리듬",
    body: `
      <p class="lede">악보는 그래프입니다. 지면의 <b>위쪽</b>이 더 높은 음이고, <b>왼쪽에서 오른쪽</b>은 시간입니다.</p>
      <p>그림은 C장조 음계를 연주합니다. 음표는 하나씩 오선에서 한 단계 높이 놓이고, 그 음의 건반은 건반에서 오른쪽의 다음 흰 건반입니다.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4))} | ${q(M.C_SCALE.slice(4))}`, under: M.C_SCALE.map(M.letter), play: true, bpm: 100, label: "C4에서 C5까지의 C 장음계, 4분음표로" })}
      <p>음악은 음 이름을 7개만 씁니다. ${T.LETTERS.split('').join(' ')}, 그리고 다시 처음부터 시작합니다. 음계의 8번째 음은 한 <b>옥타브</b> 높은 C입니다.</p>
      <p>이 단원은 오선과 음자리표, 음표의 길이, 박자, 올림표와 내림표, 빠르기와 세기를 나타내는 말을 다룹니다. <b>재생</b>을 눌러 어떤 예든 들어 보거나, 그림의 한 부분을 열어 보세요.</p>`,
    cam: cam('open', 52, { dx: 0.4, dy: 2.4, az: -6, el: 16 }), lit: 'cscale', look: {}, scene: 'open',
    fig: "오선을 따라 올라가고, 건반을 따라 올라가기",
  },
  {
    kicker: '5.1', title: "오선과 음자리표", sub: "선, 칸, 높은음자리와 낮은음자리",
    body: `
      <p class="lede"><b>오선</b>은 선 5개와 칸 4개로 이루어져 있습니다. 선이나 칸 하나마다 음 이름 하나가 있습니다. 처음에 있는 <b>음자리표</b>가 어느 이름인지 알려 줍니다.</p>
      ${tbl(['clef', "선(아래에서 위로)", "칸(아래에서 위로)"], [['treble', `${L(M.LINES.treble)}: “${M.SAYINGS.treble[0]}”`, `${L(M.SPACES.treble)}: “${M.SAYINGS.treble[1]}”`], ['bass', `${L(M.LINES.bass)}: “${M.SAYINGS.bass[0]}”`, `${L(M.SPACES.bass)}: “${M.SAYINGS.bass[1]}”`]])}
      <p><b>높은음자리표</b>는 더 높은 소리를 위한 것입니다. 플루트, 바이올린, 가수의 선율, 피아노 연주자의 오른손입니다. <b>낮은음자리표</b>는 더 낮은 소리를 위한 것입니다. 튜바, 첼로, 피아노 연주자의 왼손입니다. 둘이 합쳐 <b>큰보표</b>가 됩니다.</p>
      <p><b>가온 C</b>는 높은음자리 오선 바로 아래, 낮은음자리 오선 바로 위에 있는 짧은 보조선, 곧 <b>덧줄</b> 위에 놓입니다.</p>`,
    cam: cam('staff', 42, { dy: 3.4, el: 6 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "두 음자리표의 선과 칸",
  },
  {
    kicker: '5.2', title: "음표의 길이", sub: "각 음표가 얼마나 지속되는가",
    body: `
      <p class="lede">음표의 모양은 얼마나 오래 지속되는지를 알려 주며, <b>박</b>으로 셉니다. 4분음표가 1박일 때:</p>
      ${tbl(['note', 'beats', "온음표 하나를 채우는 개수"], M.VALUES.map(v => [v.name, `${v.beats}`, `${M.count(v)}`]))}
      <p>각 음표의 길이는 바로 앞 음표의 절반입니다. 음표 뒤의 <b>점</b>은 그 음표 길이의 절반을 더합니다. 점2분음표는 ${M.dotted(2)}박 지속됩니다.</p>
      <p>모든 음표에는 같은 길이의 침묵인 <b>쉼표</b>가 짝으로 있습니다.</p>
      ${listen('C5w', { bpm: 90, text: "온음표" })} ${listen('C5q C5q C5q C5q', { bpm: 90, text: "4분음표 4개" })} ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 90, text: "8분음표 8개" })}`,
    cam: cam('values', 48, { dx: -1.5, dy: 3.6, el: 6 }), lit: 'v_q', look: {}, scene: 'values',
    fig: "쪼개진 온음표",
  },
  {
    kicker: '5.3', title: "박자와 박자표", sub: "마디로 묶인 박",
    body: `
      <p class="lede">박은 세로줄로 구분한 <b>마디</b>라는 묶음으로 나옵니다. 처음에 있는 <b>박자표</b>가 그것이 어떻게 묶이는지 알려 줍니다.</p>
      <ul class="rules"><li><b>위의 숫자:</b> 한 마디에 박이 몇 개 있는가.</li><li><b>아래의 숫자:</b> 어떤 음표가 1박인가(4는 4분음표를 뜻합니다).</li></ul>
      ${tbl(["박자표", "한 마디의 박 수", "느낌"], [['2/4', '2', "행진곡: 강 약"], ['3/4', '3', "왈츠: 강 약 약"], ['4/4', '4', "대부분의 팝 노래: 강 약 중강 약"]])}
      <p>각 마디의 첫 박, 곧 <b>센박</b>이 가장 강합니다. 그림에서 ${M.BEATS_RUN}박이 2/4, 3/4, 4/4의 ${M.MEASURES.join(', ')}마디를 이룹니다.</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 120, label: "3/4박자 2마디, 첫 박에 악센트" })}`,
    cam: cam('meter', 46, { dx: -2.5, dy: 3.2, el: 6 }), lit: 'm_3', look: {}, scene: 'meter',
    fig: "2박, 3박, 4박의 마디",
  },
  {
    kicker: '5.4', title: "올림표, 내림표, 조표", sub: "음을 반음씩 옮기기",
    body: `
      <p class="lede"><b>반음</b>은 건반에서 검은 건반이든 흰 건반이든 바로 다음 건반까지의 거리입니다.</p>
      <ul class="rules"><li><b>올림표(♯):</b> 음을 반음 올립니다. F♯은 F 바로 오른쪽의 검은 건반입니다.</li><li><b>내림표(♭):</b> 음을 반음 내립니다. B♭은 B 바로 왼쪽의 검은 건반입니다.</li><li><b>제자리표(♮):</b> 올림표나 내림표를 취소합니다.</li></ul>
      <p>음표 옆에 쓴 올림표나 내림표는 <b>임시표</b>이며, 그 마디가 끝날 때까지 이어집니다.</p>
      <p><b>조표</b>는 올림표나 내림표를 모든 줄의 처음에 놓아서, 곡 전체에 적용되게 합니다.</p>
      ${tbl(['key', "조표"], M.SIGS.map(k => [T.keyName(k), M.sigText(k)]))}`,
    cam: cam('acc', 50, { dy: 3, el: 8 }), lit: 'changed', look: {}, scene: 'acc',
    fig: "임시표와 조표",
  },
  {
    kicker: '5.5', title: "빠르기와 셈여림", sub: "얼마나 빠르게, 얼마나 세게",
    body: `
      <p class="lede"><b>빠르기</b>는 박의 속도입니다. 작곡가는 이를 이탈리아어 단어나 분당 박수로 씁니다.</p>
      ${tbl(['word', 'means', "예를 들면"], M.TEMPOS.map(([w, d, b]) => [w, d, `분당 ${b}박`]))}
      <p><b>셈여림</b>은 얼마나 세게 또는 여리게 연주하는가입니다.</p>
      ${tbl(['sign', "이탈리아어", 'means'], M.DYN)}
      <p><b>크레셴도</b>는 점점 세게, <b>데크레셴도</b>(또는 디미누엔도)는 점점 여리게 하라는 뜻입니다.</p>
      ${listen('{p} C5q {mp} D5q {mf} E5q {f} F5q {f} G5q {mf} F5q {mp} E5q {p} D5q', { bpm: 90, text: "크레셴도, 그다음 데크레셴도" })}`,
    cam: cam('expr', 50, { dy: 3, el: 6 }), lit: 'dynamics', look: {}, scene: 'expr',
    fig: "빠르기와 셈여림",
  },
];

export const PLATES = {
  keyboard: { text: "한 옥타브에 흰 건반 7개, 이름은 A부터 G까지, 그 사이에 검은 건반 5개.", facts: () => [["한 옥타브의 흰 건반", '7'], ["한 옥타브의 검은 건반 수", '5']] },
  staff0: { text: "높은음자리 오선.", facts: () => [['lines', '5'], ['spaces', '4']] },
  cscale: { text: "C에서 C까지의 C장조 음계.", facts: s => { const a = M.openAt(s); return [['notes', `${M.C_SCALE.length}`], ['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : '—']]; } },
  treble: { text: "높은 음을 위한 높은음자리표.", facts: () => [['lines', L(M.LINES.treble)], ['spaces', L(M.SPACES.treble)]] },
  bass: { text: "낮은 음을 위한 낮은음자리표.", facts: () => [['lines', L(M.LINES.bass)], ['spaces', L(M.SPACES.bass)]] },
  walker: { text: "오선 위의 음표: 선이나 칸이 음 이름을 알려 줍니다.", facts: s => { const [c, n, kind] = M.WALK[M.walkAt(s).k]; return [['clef', c], ["on a", kind], ['letter', M.letter(n)]]; } },
  ...Object.fromEntries(M.VALUES.map(v => [`v_${v.d}`, { text: `${v.name[0].toUpperCase() + v.name.slice(1)}: ${M.count(v)}개가 온음표 하나를 채움.`, facts: () => [["각각 박", `${v.beats}`], ["온음표 하나당", `${M.count(v)}`]] }])),
  ...Object.fromEntries(M.METERS.map((m, i) => [`m_${m.beats}`, { text: `${m.ts}: 한 마디에 ${m.beats}박, 첫 박이 셈.`, facts: s => [['now', `${m.beats}박 중 ${M.beatAt(s).b % m.beats + 1}번째`], ["그림의 마디 수", `${M.MEASURES[i]}`]] }])),
  staff4: { text: "높은음자리 오선.", facts: () => [['clef', 'treble']] },
  kb4: { text: "C에서 C까지 한 옥타브의 건반. 각 건반은 다음 건반과 반음 거리입니다.", facts: () => [["한 옥타브의 반음 수", '12']] },
  changed: { text: "임시표로 바뀐 음.", facts: s => { const [n, d] = M.ACC[M.accAt(s).k]; return [['note', T.show(n)], ['why', d]]; } },
  ...Object.fromEntries(M.SIGS.map(k => [`sig_${k}`, { text: `${T.keyName(k)}의 조표.`, facts: () => [['signature', M.sigText(k)]] }])),
  tempo: { text: "3가지 빠르기의 박 3개.", facts: () => M.TEMPOS.map(([w, , b]) => [w, `분당 ${b}회`]) },
  dynamics: { text: "음 8개, 점점 세졌다가 점점 여려짐.", facts: () => [['from', 'p'], ['to', 'f'], ["다시", 'p']] },
};
