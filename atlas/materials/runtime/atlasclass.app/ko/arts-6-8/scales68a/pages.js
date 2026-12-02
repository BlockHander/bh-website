// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes, steps and counts come from model.js (and ../theory.js); every score plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T, sh } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 14 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const L = ns => ns.map(sh).join(' ');
const sc = (ns, label) => score({ clef: 'treble', notes: `${q(ns.slice(0, 4))} | ${q(ns.slice(4))}`, under: ns.map(sh), play: true, bpm: 110, label });

export const PAGES = [
  {
    kicker: "6단원", title: "음계, 음정, 화음", sub: "선율과 화성의 기본 요소",
    body: `
      <p class="lede"><b>음계</b>는 시작 음에서 한 옥타브 위의 같은 이름의 음까지 차례로 올라가는 음의 모음입니다. 대부분의 선율은 음계 하나로 만들어집니다.</p>
      <p>음 사이의 거리에는 두 가지 크기가 있습니다. <b>반음</b>(H)은 한 건반에서 바로 다음 건반까지이고, <b>온음</b>(W)은 건반 하나를 건너뜁니다. <b>장음계</b>는 항상 같은 패턴을 씁니다.</p>
      <p class="lede">${M.MAJOR.join(' ')}</p>
      ${sc(M.C_MAJ, "C 장음계")}
      <p>C에서 시작하면 이 패턴은 흰 건반만 씁니다. 반음은 사이에 검은 건반이 없는 곳에 놓입니다: ${sh(M.C_MAJ[2])}–${sh(M.C_MAJ[3])}, ${sh(M.C_MAJ[6])}–${sh(M.C_MAJ[7])}.</p>`,
    cam: cam('scale', 52, { dy: 2.6 }), lit: 'scale', look: {}, scene: 'scale',
    fig: "한 단계씩 보는 C장조 음계",
  },
  {
    kicker: '6.1', title: "다른 조의 장음계", sub: "같은 패턴, 새로운 시작 음",
    body: `
      <p class="lede">장음계의 패턴은 어느 음에서 시작해도 여전히 “장조”로 들리며, 다만 더 높거나 낮을 뿐입니다. 하지만 검은 건반이 필요할 수 있습니다.</p>
      <p>G에서 시작할 때, 패턴: ${M.MAJOR.join(' ')}, 음: ${L(M.G_MAJ)}. 7번째 음은 F가 아니라 <b>${sh(M.black(M.G_MAJ)[0])}</b>. 그래야 그 앞에는 온음, 뒤에는 반음이 옵니다.</p>
      ${sc(M.G_MAJ, "G장조 음계")}
      <p>그래서 G장조의 조표에는 올림표가 1개 있습니다. D장조에는 2개가 필요합니다: ${M.black(M.D_MAJ).map(sh).join(' and ')}.</p>
      <p>어느 조든 첫 음인 <b>으뜸음</b>은 집처럼 느껴집니다. 으뜸음으로 끝나는 선율은 끝난 것처럼 들립니다.</p>`,
    cam: cam('gmaj', 52, { dy: 2.6 }), lit: 'gmaj', look: {}, scene: 'gmaj',
    fig: "G장조에는 F♯이 필요함",
  },
  {
    kicker: '6.2', title: "단음계", sub: "다른 패턴, 더 어두운 소리",
    body: `
      <p class="lede"><b>자연 단음계</b>는 다른 음 간격 패턴을 씁니다.</p>
      <p class="lede">${M.MINOR.join(' ')}</p>
      ${sc(M.A_MIN, "A 자연 단음계")}
      <p>3번째 음이 장음계보다 반음 낮아서 단조 특유의 소리가 납니다. 많은 사람이 장조는 밝게, 단조는 더 어둡거나 슬프게 듣지만, 어느 쪽 음악이든 즐겁거나 슬플 수 있습니다.</p>
      <p>A단조는 C장조와 같은 음을 쓰며, 시작하는 음만 ${sh(M.A_MIN[0])}입니다. 이처럼 조표가 같은 조를 <b>나란한조</b>라고 합니다. A단조는 C장조의 나란한 단조입니다.</p>`,
    cam: cam('minor', 52, { dy: 2.6 }), lit: 'minor', look: {}, scene: 'minor',
    fig: "A 자연 단음계",
  },
  {
    kicker: '6.3', title: "음정", sub: "두 음 사이의 거리",
    body: `
      <p class="lede"><b>음정</b>은 두 음 사이의 거리입니다. 이름을 붙이려면 아래 음에서 위 음까지 음 이름을 처음과 끝을 모두 포함해 셉니다.</p>
      ${tbl(["C에서 위로", "센 음 이름 수", 'interval', "반음"], M.IVL_TO.map(n => { const i = M.ivlOf(M.IVL_FROM, n); return [sh(n), `${i.size}`, M.NUMBER[i.size], `${i.semis}`]; }))}
      <p>C에서 E까지는 C, D, E, 곧 음 이름 3개이므로 3도입니다. 두 음을 함께 연주하면 <b>화성적</b> 음정이고, 하나씩 차례로 연주하면 <b>선율적</b> 음정입니다.</p>
      <p>같은 도수의 음정은 반음의 수로 구별합니다. <b>장3도</b>는 반음 ${M.M3}개, <b>단3도</b>는 반음 ${M.m3}개에 걸칩니다.</p>
      ${listen(M.IVL_TO.map(n => `[${M.IVL_FROM} ${n}]h`).join(' '), { bpm: 70, text: "C에서 위로 올라가는 모든 음정" })}`,
    cam: cam('ivl', 44, { dy: 2.6 }), lit: 'top', look: {}, scene: 'ivl',
    fig: "C에서 위로 올라가는 음정",
  },
  {
    kicker: '6.4', title: "3화음", sub: "3도로 쌓은 음 3개",
    body: `
      <p class="lede"><b>화음</b>은 세 개 이상의 음이 함께 울리는 것입니다. 기본 화음은 <b>3화음</b>입니다. <b>근음</b>, 그 위 3도의 음, 그 위 5도의 음으로 이루어집니다.</p>
      <p>오선 위에서 기본 위치의 3화음은 눈사람처럼 보입니다. 세 음이 연속한 선 3개, 또는 칸 3개에 놓입니다.</p>
      ${tbl(['triad', 'notes', "3도, 반음으로"], M.TRIADS.map(t => [M.triadName(t), L(t.notes), M.thirds(t).join(' + ')]))}
      <p><b>장3화음</b>은 아래에 장3도, 그 위에 단3도를 쌓은 것입니다(${M.M3} + ${M.m3}). <b>단3화음</b>은 그 반대입니다(${M.m3} + ${M.M3}).</p>
      ${listen(M.TRIADS.map(t => `[${t.notes.join(' ')}]h`).join(' '), { bpm: 80, text: "장3화음과 단3화음" })}`,
    cam: cam('triad', 44, { dy: 2.6 }), lit: 'triads', look: {}, scene: 'triad',
    fig: "장3화음과 단3화음",
  },
  {
    kicker: '6.5', title: "주요 화음", sub: "I, IV, V",
    body: `
      <p class="lede">음계의 음마다 3화음을 쌓으면 그 조의 화음이 됩니다. 화음은 음계에서의 위치에 따라 로마 숫자로 이름 붙입니다.</p>
      <p>그중 셋이 대부분의 일을 합니다. C장조에서는 다음과 같습니다.</p>
      ${tbl(['chord', "쌓은 음", 'notes'], M.PRIMARY.map(c => [c.num, `${M.NUMBER[c.d] ?? '1st'} 음, ${sh(c.notes[0])}`, L(c.notes)]))}
      <p>셋을 합치면 음계의 모든 음(${M.covered.map(n => T.show(n + '4', false)).join(' ')})이 들어 있어서, 그 조의 거의 모든 간단한 선율에 화성을 붙일 수 있습니다. 수많은 민요, 록, 컨트리 노래가 I, IV, V만 씁니다.</p>
      ${listen(M.PROG.map(i => `[${M.PRIMARY[i].notes.join(' ')}]h`).join(' '), { bpm: 80, text: "I – IV – V – I" })}`,
    cam: cam('prim', 40, { dy: 3.6, el: 10 }), lit: 'primary', look: {}, scene: 'prim',
    fig: "C장조의 I, IV, V",
  },
];

const staffP = { text: "높은음자리 오선.", facts: () => [['lines', '5']] };
const kbP = { text: "건반: 각 건반은 다음 건반과 반음 거리입니다.", facts: () => [["한 옥타브의 반음 수", '12']] };
export const PLATES = {
  ...Object.fromEntries(['scale', 'gmaj', 'minor', 'ivl', 'triad'].flatMap(k => [[`staff_${k}`, staffP], [`kb_${k}`, kbP]])), kb_prim: kbP,
  scale: { text: "C장조 음계.", facts: () => [['notes', L(M.C_MAJ)], ['steps', M.MAJOR.join(' ')]] },
  gmaj: { text: "G장조 음계.", facts: () => [['notes', L(M.G_MAJ)], ["검은 건반", M.black(M.G_MAJ).map(sh).join(', ')]] },
  minor: { text: "A 자연 단음계.", facts: () => [['notes', L(M.A_MIN)], ['steps', M.MINOR.join(' ')]] },
  bottom: { text: "여기 모든 음정의 아래 음: C.", facts: () => [['note', T.show(M.IVL_FROM)]] },
  top: { text: "위 음은 매번 한 단계씩 높아집니다.", facts: s => { const n = M.IVL_TO[M.ivlAt(s).k], i = M.ivlOf(M.IVL_FROM, n); return [["위 음", sh(n)], ['interval', M.NUMBER[i.size]], ["반음", `${i.semis}`]]; } },
  triads: { text: "3화음: 근음, 3음, 5음.", facts: s => { const t = M.TRIADS[M.triadAt(s).k]; return [['chord', M.triadName(t)], ['notes', L(t.notes)], ['thirds', M.thirds(t).join(' + ')]]; } },
  primary: { text: "C장조의 세 가지 주요 화음.", facts: () => M.PRIMARY.map(c => [c.num, L(c.notes)]) },
};
