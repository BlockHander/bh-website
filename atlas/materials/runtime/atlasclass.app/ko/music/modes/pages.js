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
    kicker: "8장", title: "선법과 형식", sub: "일곱 선법, 악구, 악절, 곡의 구획",
    body: `
      <p class="lede">C에서 C까지 흰 건반을 치면 장음계가 들린다. 같은 건반을 D에서 D까지 치면 다른 소리가 들린다. 반음의 위치가 달라져 음계의 모양과 소리가 달라진 것이다.</p>
      <p>흰 건반마다 하나씩, 이 일곱 음계가 <b>선법</b>이다. 그림은 흰 건반을 따라 으뜸음을 올려 간다. 반음(파란색)은 E–F와 B–C 사이에 머물지만 선법마다 서로 다른 도수 사이에 놓인다.</p>
      ${score({ clef: 'treble', notes: q(M.whiteScale('ionian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "흰 건반의 C에서 C까지: C 이오니아, 장음계" })}
      ${score({ clef: 'treble', notes: q(M.whiteScale('dorian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "흰 건반의 D에서 D까지: D 도리아" })}
      <p>이 장의 후반부는 <b>형식</b>을 다룬다. 악구들이 서로 어떻게 관련되는지(a, a′, b라는 이름), 두 악구가 어떻게 하나의 <b>악절</b>을 이루는지, 그리고 서주에서 코다까지 곡 전체 구획의 이름이다.</p>
      <p>시험은 둘 다 듣는 음악과 쓰인 음악으로 묻는다. 모든 예시에서 <b>재생</b>을 누르고, 그림에서 분해를 열어 소리를 들어 보자.</p>`,
    cam: { target: [ST.ladder - 0.6, 2.2, 0.6], az: -4, el: 20, dist: 66 }, lit: 'ladder', look: {}, scene: 'ladder',
    fig: "일곱 개의 으뜸음, 한 벌의 건반",
  },
  {
    kicker: '8.1', title: "일곱 선법", sub: "이오니아, 도리아, 프리기아, 리디아, 믹솔리디아, 에올리아, 로크리아",
    body: `
      <p class="lede"><b>선법</b>은 온음과 반음의 고유한 패턴을 가진 일곱 음 음계이다. 일곱 선법은 흰 건반 음계를 시작하는 일곱 가지 방법이다.</p>
      ${tbl(['mode', "흰 건반", 'steps', 'third'], M.MODES.map(m => [N(m), `${M.WHITE[M.MODES.indexOf(m)]} to ${M.WHITE[M.MODES.indexOf(m)]}`, M.steps(M.whiteScale(m)).join(' '), M.family(m)]))}
      <p>두 가지는 익숙하다. <b>이오니아</b>는 장음계이고 <b>에올리아</b>는 자연 단음계이다. 모든 선법에는 정확히 반음이 두 개 있으며, 바뀌는 것은 그 반음이 어느 도수 사이에 놓이느냐이다.</p>
      <p>흰 건반 선법을 차례로 들어 보자.</p>
      <p>${M.MODES.map(m => listen(q(M.whiteScale(m)), { bpm: 150, text: N(m) })).join(' ')}</p>
      <p>어떤 선법이든 어떤 음에서든 시작할 수 있다. 다른 으뜸음 위의 선법은 그 음이 같은 도수인 장음계의 음들을 쓴다. 도리아는 장조의 ${deg(2)}에서 시작하는 음계이므로 G 도리아는 ${sh(M.parentMajor('G4', 'dorian') + '4')} 장조(플랫 하나)의 음을 가지며, ${deg(5)}에서 시작하는 E 믹솔리디아는 ${sh(M.parentMajor('E4', 'mixolydian') + '4')} 장조의 음을 가진다.</p>
      ${score({ clef: 'treble', notes: q(M.modeScale('G4', 'dorian')), play: true, bpm: 120, label: "G 도리아: G A B 플랫 C D E F G" })}
      <p>그래서 조표만으로는 선법을 알 수 없다. 플랫 하나는 F 장조, D 단조, G 도리아, 또는 그 밖의 어느 것이든 될 수 있다. 으뜸음이 결정한다.</p>`,
    cam: { target: [ST.ladder - 0.2, 1.0, 2.6], az: 0, el: 34, dist: 50 }, lit: 'whitekeys', look: {}, scene: 'ladder',
    fig: "으뜸음이 올라가고, 반음은 제자리에 머문다",
  },
  {
    kicker: '8.1', title: "장3도를 가진 선법", sub: "이오니아, 리디아, 믹솔리디아를 장음계와 비교",
    body: `
      <p class="lede">세 선법은 으뜸음 위에 장3도가 있어서 장조처럼 들린다. 각각 장음계에서 많아야 한 도수만 바꾼 것으로 배우는 것이 가장 쉽다.</p>
      ${tbl(['mode', "장조와 비교", `on ${sh(M.BRIGHT.tonic)}`], M.BRIGHT.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "같다", T.scale(M.BRIGHT.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>리디아</b>는 ${deg(4)}을(를) 올린다. 으뜸음에서 ${deg(4)}까지는 증4도이며, 밝고 떠다니는 소리이다.</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'lydian'), play: true, bpm: 120, label: "올린 4도 음 F 샤프가 빨간색인 C 리디아" })}
      <p><b>믹솔리디아</b>는 ${deg(7)}을(를) 내린다. 이끈음이 없고, 낮춘 7도 위의 화음(♭VII)이 흔히 곧바로 I로 간다. 민속음악과 록에서 흔한 소리이다.</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'mixolydian'), play: true, bpm: 120, label: "낮춘 7도 음 B 플랫이 빨간색인 C 믹솔리디아" })}
      <p>G 믹솔리디아의 선율: G 장조에서는 F♯가 올 자리에 F♮가 오는지 들어 보자.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "G4q B4q D5q B4q | C5q E5q D5q B4q | A4q F4q! G4q A4q | F4q! D4q G4h", play: true, bpm: 104, label: "G 믹솔리디아의 선율. F 제자리표가 빨간색이다" })}
      <p>그림에서 위쪽 보표는 C 장조이고 아래쪽은 선법이다. 다른 도수는 빨간색이고 그 음이 대체한 음은 파란색이다.</p>`,
    cam: { target: [ST.bright - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'brightMode', look: {}, scene: 'bright',
    fig: "장조와 비교한 리디아와 믹솔리디아",
  },
  {
    kicker: '8.1', title: "단3도를 가진 선법", sub: "자연 단음계와 비교한 에올리아, 도리아, 프리기아, 로크리아",
    body: `
      <p class="lede">네 선법은 으뜸음 위에 단3도가 있어서 단조처럼 들린다. 각각을 같은 으뜸음 위의 자연 단음계(에올리아)와 비교해 보자.</p>
      ${tbl(['mode', "자연 단음계와 비교", `on ${sh(M.DARK.tonic)}`], M.DARK.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "같다", T.scale(M.DARK.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>도리아</b>는 ${deg(6)}을(를) 올린다. 장6도를 가진 단음계로, 자연 단음계보다 밝다.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'dorian'), play: true, bpm: 120, label: "올린 6도 음 F 샤프가 빨간색인 A 도리아" })}
      <p><b>프리기아</b>는 ${deg(2)}을(를) 내린다. 으뜸음 바로 위에 반음이 있어서 어두운 소리가 나며, 스페인 음악과 플라멩코에서 많이 들린다.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'phrygian'), play: true, bpm: 120, label: "낮춘 2도 음 B 플랫이 빨간색인 A 프리기아" })}
      <p><b>로크리아</b>는 ${deg(2)}와(과) ${deg(5)} 둘 다 내린다. 으뜸 3화음이 감3화음이므로 가장 불안정한 선법이며 실제 음악에서는 가장 드물다.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'locrian'), play: true, bpm: 120, label: "낮춘 2도와 5도 음 B 플랫과 E 플랫이 빨간색인 A 로크리아" })}
      <p>가장 밝은 것부터 어두운 것까지 순서대로, 선법마다 한 도수씩 더 낮춘다. ${M.BY_BRIGHT.map(N).join(', ')}.</p>`,
    cam: { target: [ST.dark - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'darkMode', look: {}, scene: 'dark',
    fig: "단조와 비교한 도리아, 프리기아, 로크리아",
  },
  {
    kicker: '8.1', title: "선율의 선법 이름 붙이기", sub: "으뜸음, 3음, 결정적인 도수",
    body: `
      <p class="lede">듣거나 쓰인 악절의 선법을 알아내려면 세 가지를 순서대로 찾는다.</p>
      <ol>
        <li><b>으뜸음.</b> 선율이 안정되는 음이다. 대개 마지막 음이고 흔히 첫 음이며, 계속 되돌아가는 음이다.</li>
        <li><b>3음.</b> 으뜸음 위의 장3도이면 이오니아, 리디아, 믹솔리디아이고, 단3도이면 에올리아, 도리아, 프리기아, 로크리아이다.</li>
        <li><b>결정적인 도수.</b> 같은으뜸조의 장조 또는 자연 단음계와 비교한다. 올린 ${deg(4)}은 리디아, 낮춘 ${deg(7)}은 믹솔리디아, 올린 ${deg(6)}은 도리아, 낮춘 ${deg(2)}은 프리기아이다.</li>
      </ol>
      ${score({ clef: 'treble', time: '4/4', notes: M.FIND.notes.split(' ').map(t => t === '|' ? t : M.degOf(parseVoice(t)[0].notes[0], M.FIND.tonic) === 6 ? t + '!' : t).join(' '), under: M.FIND_NOTES.map(n => `${M.degOf(n, M.FIND.tonic)}`), play: true, bpm: 100, label: "B 제자리표가 빨간색인 D 위의 선율" })}
      <p>이 선율은 D에서 시작해 D로 끝나며 D–F는 단3도이므로 단조 선법이다. D 자연 단음계에는 B♭이 있어야 하지만 여기서는 모든 B가 제자리음(빨간색)이다. 올린 ${deg(6)}이다. 선법은 D ${N(M.FIND_MODE[0])}이다.</p>
      <p>조표를 주의하자. 선법 음악은 흔히 그 음들이 속한 장음계의 조표로, 또는 으뜸음의 보통 장조나 단조 조표에 임시표를 붙여 적는다. 어느 쪽이든 조표가 아니라 으뜸음과 도수가 결정한다.</p>
      ${score({ clef: 'treble', key: 'F', time: '3/4', notes: "G4q A4q Bb4q | D5h C5q | Bb4q A4q F4q | G4h.", play: true, bpm: 96, label: "G를 중심으로 하는 플랫 하나의 선율: G 도리아" })}
      <p>플랫 하나이지만 선율은 G를 중심으로 하며 G에서 끝난다. B♭(단3도)과 E♮(G 단조에 대해 올린 ${deg(6)})가 있으므로 G 도리아이다.</p>`,
    cam: { target: [ST.find + 0.4, 1.6, 0], az: -2, el: 6, dist: 70 }, lit: 'melody', look: {}, scene: 'find',
    fig: "피날리스를 찾고, 그다음 결정적인 음을 찾는다",
  },
  {
    kicker: '8.2', title: "악구와 그 알파벳 표기", sub: "a a, a a′, a b",
    body: `
      <p class="lede"><b>악구</b>는 종지로 끝나는 하나의 음악적 생각이다. 비슷하게 들리는 악구는 음악을 통일감 있고 기억하기 쉽게 만들고, 서로 다른 악구는 변화와 대조를 준다.</p>
      <p>악구는 선율로 비교하며 소문자로 이름을 붙인다.</p>
      <ul>
        <li><b>a a</b>: 악구와 그 그대로의 반복.</li>
        <li><b>a a′</b>(“a 프라임”): 악구와 변형된 반복. 대개 시작은 같고 끝이 바뀐다.</li>
        <li><b>a b</b>: 선율이 대조되는 두 악구.</li>
      </ul>
      ${phrases(M.ROW.slice(0, 2), "악구 a, 그다음 a 프라임: 첫 마디는 같고 끝이 새롭다")}
      ${phrases(M.ROW.slice(2), "악구 b, 그다음 다시 a")}
      <p>그림의 네 악구는 ${M.ROW_L.map(l => `<i>${l}</i>`).join(' ')}(으)로 표기한다. 2번째 악구는 1번째 악구처럼 시작하지만 끝이 다르므로 <i>a′</i>이다. 3번째 악구는 새 선율이므로 <i>b</i>이다. 4번째 악구는 1번째 악구를 그대로 반복하므로 다시 <i>a</i>이다.</p>
      <p>알파벳은 선율을 나타낸다. 두 악구가 같은 선율을 공유하면서 서로 다른 종지로 끝날 수 있고(a a′), 같은 종지를 공유하면서도 a b일 수 있다.</p>`,
    cam: { target: [ST.letters, 0.6, 0], az: -2, el: 6, dist: 84 }, lit: 'ph1', look: {}, scene: 'letters',
    fig: "a, a′, b, a",
  },
  {
    kicker: '8.2', title: "악절", sub: "앞 악구와 뒤 악구",
    body: `
      <p class="lede">두 악구는 하나의 <b>악절</b>로 합쳐질 수 있다. 첫 번째인 <b>앞 악구</b>는 미완결 종지로 끝나고, 두 번째인 <b>뒤 악구</b>는 완결 종지로 그에 답한다.</p>
      <p>질문과 대답처럼 앞 악구는 끝나지 않은 소리에서 멈추며, 대개 V 위의 <b>반종지</b>이다. 뒤 악구는 정격 종지로 쉬며, 대개 <b>완전 정격 종지</b>이다.</p>
      ${phrases(M.PARALLEL, "C 장조의 악절: 앞 악구는 V의 반종지로 끝나고, 뒤 악구는 V7에서 I로 완전 정격 종지로 끝난다")}
      <p>여기서 앞 악구는 V(${M.PHRASES.a.chords.slice(-2).join('–')})에서 끝난다. ${M.CAD_NAME[M.cadence('a')]}. 뒤 악구는 ${M.PHRASES.a2.chords.slice(-2).join('–')}으로 끝나며 선율에는 ${deg(1)}이(가) 있다. ${M.CAD_NAME[M.cadence('a2')]}. 두 번째 종지가 첫 번째보다 강하므로 두 악구는 하나의 악절을 이룬다.</p>
      <p>시험대는 종지이다. 두 악구가 모두 완결로 끝나거나, 두 번째가 첫 번째보다 약하게 끝나면 두 악구는 악절이 아니다.</p>
      <p>그림에서 각 악구는 종지를 달고 있다. 파란색은 미완결, 빨간색은 완결이다.</p>`,
    cam: { target: [ST.period, 4.0, 0], az: -2, el: 6, dist: 58 }, lit: 'parallel', look: {}, scene: 'period',
    fig: "질문 그다음 대답",
  },
  {
    kicker: '8.2', title: "병행 악절과 대조 악절", sub: "시작 부분을 비교한다",
    body: `
      <p class="lede">두 악구의 선율이 비슷하면 악절이 <b>병행</b>이고, 선율이 다르면 <b>대조</b>이다.</p>
      <ul>
        <li><b>병행 악절</b>에서는 뒤 악구가 앞 악구처럼 시작했다가 바뀌어 더 강한 종지에 이른다: <i>a a′</i>.</li>
        <li><b>대조 악절</b>에서는 뒤 악구가 다른 선율을 가진다: <i>a b</i>.</li>
      </ul>
      ${phrases(M.CONTRAST, "대조 악절: 뒤 악구가 새 선율로 시작해 완전 정격 종지로 끝난다")}
      <p>이 뒤 악구는 A에서 시작해 내려간다. 앞 악구가 E에서 C로 올라간 것과 다르다. 새 선율이므로 이 악절은 ${M.periodKind(M.CONTRAST)}이다. 종지는 병행 악절과 같다. ${M.cadence('a')}, 그다음 ${M.cadence('b')}.</p>
      <p>각 악구의 첫 한두 마디를 들어 보자. 뒤 악구가 앞 악구의 곡조로 시작하면 병행 악절이다. 종지가 달라야 하므로 어느 쪽이든 끝은 다를 것이다.</p>`,
    cam: { target: [ST.period, -0.6, 0], az: -2, el: 6, dist: 70 }, lit: 'contrasting', look: {}, scene: 'period',
    fig: "위는 병행, 아래는 대조",
  },
  {
    kicker: '8.2', title: "악구군과 겹악절", sub: "악구들이 함께 속하지만 하나의 악절은 아닐 때",
    body: `
      <p class="lede">악구의 모든 쌍이나 묶음이 악절은 아니다. 더 큰 묶음도 같은 시험, 곧 종지의 강도로 이름이 붙는다.</p>
      <ul>
        <li><b>악구군</b>은 서로 속하지만 앞 악구와 뒤 악구로 짝을 이루지 않는 셋 이상의 악구이다. 흔히 끝에서 완결 종지가 하나 나오기 전에 미완결 종지가 여럿 있다.</li>
        <li><b>겹악절</b>은 두 쌍으로 이루어진 네 악구로, 두 번째 악구를 끝내는 종지가 네 번째 악구를 끝내는 종지보다 약하다. 전체가 두 악구씩의 반쪽으로 이루어진 악절이다.</li>
        <li>둘 다 완결로 끝나는 두 악구는 악절이 아니라 <b>악구 쌍</b>이다. 첫 번째가 질문을 하지 않는다.</li>
      </ul>
      ${phrases(M.GROUP, "악구 셋: 반종지, 반종지, 완전 정격 종지")}
      <p>이 세 악구는 ${M.GROUP.map(k => M.cadence(k)).join(', ')}(으)로 끝난다. 미완결 끝 두 번과 완결 종지 한 번이다. ${M.GROUP_L.map(l => `<i>${l}</i>`).join(' ')}(으)로 표기하며 함께 악구군을 이룬다.</p>
      <p>교과서마다 이 이름들 가운데 일부는 다르게 부른다. 시험은 악절(병행과 대조)과 알파벳 a, a′, b를 알아보라고 요구한다.</p>`,
    cam: { target: [ST.group, 0.6, 0], az: -2, el: 6, dist: 74 }, lit: 'group', look: {}, scene: 'group',
    fig: "악구 셋, 결론 하나",
  },
  {
    kicker: '8.3', title: "노래의 구획", sub: "서주, 절, 후렴구, 되풀이 구절, 간주, 브리지",
    body: `
      <p class="lede">긴 곡은 구획으로 이루어지며 흔한 구획에는 이름이 있다. 시험에서는 이 이름이 발췌곡의 한 곳을 가리킨다(“브리지에서…”). 구획의 이름을 직접 붙이라고 하지는 않는다.</p>
      <ul>
        <li><b>서주</b>: 주요 재료 앞의 도입 구절로, 조, 빠르기, 분위기를 정한다.</li>
        <li><b>절</b>: 음악은 돌아오고 가사는 매번 새로운 구획.</li>
        <li><b>후렴구(코러스)</b>: 같은 음악과 같은 가사로 돌아오는 구획으로, 대개 노래의 주된 생각이다.</li>
        <li><b>되풀이 구절(리프레인)</b>: 각 절의 끝에 돌아오는 한두 줄의 가사와 음악. 후렴구 전체를 가리키는 데도 쓴다.</li>
        <li><b>간주</b>: 주요 구획 사이의 구절로, 흔히 악기만 연주한다.</li>
        <li><b>브리지</b>: 대개 한 번 나오는 대조적인 구획으로, 익숙한 재료로 되돌아가게 한다.</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', key: 'G', notes: "D4q G4q G4q A4q | B4q A4q G4q E4q | D4q E4q G4q A4q | B4h A4h | B4q D5q D5q B4q | G4w", over: ['verse', ...Array(13).fill(''), 'refrain'], play: true, bpm: 104, label: "2마디짜리 되풀이 구절로 끝나는 절" })}
      <p>그림의 노래에는 절 ${M.count(M.SONG, 'verse')}개, 후렴구 ${M.count(M.SONG, 'chorus')}개(파란색: 되돌아오는 구획), 간주, 브리지, 코다가 있으며 모두 ${M.bars(M.SONG)}마디이다. 빨간 블록은 지금 연주되는 구획이다.</p>`,
    cam: { target: [ST.form, 2.0, 0], az: -2, el: 6, dist: 82 }, lit: 'song', look: {}, scene: 'form',
    fig: "노래의 구획별 살펴보기",
  },
  {
    kicker: '8.3', title: "코다와 코데타", sub: "구획의 끝과 곡의 끝",
    body: `
      <p class="lede">두 구획이 마무리를 짓는다. <b>코다</b>(이탈리아어로 “꼬리”)는 곡 전체 또는 악장을 끝내고, <b>코데타</b>(“작은 꼬리”)는 그 안의 한 구획을 끝낸다.</p>
      <ul>
        <li><b>코데타</b>는 구획의 마지막 종지 뒤에 와서 그것을 확인한다. 흔히 종지를 반복하거나 으뜸음을 유지하며, 다음 구획이나 되풀이가 이어진다.</li>
        <li><b>코다</b>는 마지막 주요 구획과 곡의 마지막 구조적 종지 뒤에 온다. 화음 몇 개일 수도, 긴 구절일 수도 있지만 새로운 주요 구획을 더하지는 않는다.</li>
      </ul>
      ${score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: `${M.PHRASES.a2.mel} | B4h C5h | B4h C5h | C5w` }] }, { clef: 'bass', voices: [{ notes: `${M.PHRASES.a2.bass} | G2h C3h | G2h C3h | C3w` }] }],
        under: ['I', '', '', '', 'V7', '', 'I', 'V', 'I', 'V', 'I', 'I'], over: ['', '', '', '', '', '', 'PAC', 'codetta'], play: true, bpm: 100, label: "완전 정격 종지로 끝나는 악구, 그다음 V에서 I를 반복하는 코데타" })}
      <p>악구는 완전 정격 종지로 닫히고 그 뒤의 세 마디는 새로운 것을 더하지 않고 V–I를 반복하며 으뜸음에서 쉰다. 코데타이다.</p>
      <p>그림의 아래쪽 시간선은 두 구획, ${M.PIECE.map(([n]) => n).join(', ')}(으)로 된 곡이다. 첫 번째 A 구획은 코데타로 끝나고, A가 되돌아온 뒤에 코다가 이어지며 모두 ${M.bars(M.PIECE)}마디이다.</p>`,
    cam: { target: [ST.form, -2.6, 0], az: -2, el: 6, dist: 74 }, lit: 'piece', look: {}, scene: 'form',
    fig: "코데타는 구획을, 코다는 곡을 끝낸다",
  },
];

const cmp = key => s => { const a = M.cmpAt(s, key); return [['mode', `${sh(a.C.tonic)} ${N(a.m)}`], ["비교 대상", M.refName(a.m)], ["다른 곳", M.altText(a.m) || "다른 도수 없음"], ['notes', T.scale(a.C.tonic, a.m).slice(0, 7).map(sh).join(' ')]]; };
const ph = (ks, ls) => () => [...ks.map((k, i) => [`악구 ${i + 1}(${ls[i]})`, M.CAD_NAME[M.cadence(k)]])];
export const PLATES = {
  whitekeys: { text: "흰 건반에는 반음 두 개가 고정된 자리, E–F와 B–C에 있다. 어느 건반을 으뜸음이라 부르든 그 반음은 그대로이므로 시작 건반마다 음 사이의 패턴이 달라지고, 다른 선법이 된다.", facts: () => [["반음", "E–F, B–C"], ["한 옥타브의 흰 건반", '7']] },
  ladder: { text: "각 으뜸음에서 시작하는 흰 건반 여덟 개: C 이오니아, D 도리아, E 프리기아, F 리디아, G 믹솔리디아, A 에올리아, B 로크리아. 반음이 서로 다른 도수에 놓이므로 음 사이의 간격이 바뀐다.", facts: s => { const a = M.ladderAt(s); return [['mode', `${sh(a.sc[0])} ${N(a.m)}`], ['steps', M.steps(a.sc).join(' ')], ['third', a.m && M.family(a.m)]]; } },
  brightRef: { text: "장3도를 가진 선법의 기준인 C 장조: 이오니아는 동일하고, 리디아는 4̂를 올리고, 믹솔리디아는 7̂를 내린다.", facts: () => [['notes', T.scale(M.BRIGHT.tonic, 'major').slice(0, 7).map(sh).join(' ')]] },
  brightMode: { text: "C 위의 장3도 선법. C 장조와 다른 도수는 빨간색.", facts: cmp('bright') },
  darkRef: { text: "단3도를 가진 선법의 기준인 A 자연 단음계(에올리아): 도리아는 6̂를 올리고, 프리기아는 2̂를 내리고, 로크리아는 2̂와 5̂를 내린다.", facts: () => [['notes', T.scale(M.DARK.tonic, 'natural').slice(0, 7).map(sh).join(' ')]] },
  darkMode: { text: "A 위의 단3도 선법. A 자연 단음계와 다른 도수는 빨간색.", facts: cmp('dark') },
  melody: { text: "선율은 D(파란색)에서 시작하고 끝나며, 3음은 F(단조), B는 제자리음(빨간색)으로 D 단조에 대해 올린 6̂이다: D 도리아.", facts: () => [['final', sh(M.FIND.tonic)], ['third', T.interval(M.FIND.tonic, 'F4').long], ["결정적인 도수", "B♮, 올린 6̂"], ['mode', `D ${N(M.FIND_MODE[0])}`]] },
  ...Object.fromEntries(M.ROW.map((k, i) => [`ph${i}`, { text: "선율을 선으로 그린 악구(음이 높을수록 위)와 끝의 꼬리표로 나타낸 종지. 알파벳은 그 악구의 선율을 다른 악구와 비교한다.", facts: () => [['letter', M.ROW_L[i]], ['cadence', M.CAD_NAME[M.cadence(k)]], ['chords', M.PHRASES[k].chords.join(' ')]] }])),
  parallel: { text: "병행 악절: 앞 악구는 반종지로 끝나고, 뒤 악구는 같은 방식으로 시작해 완전 정격 종지로 끝난다.", facts: ph(M.PARALLEL, M.letters(M.PARALLEL)) },
  contrasting: { text: "대조 악절: 종지는 같지만 뒤 악구가 새로운 선율을 가진다.", facts: ph(M.CONTRAST, M.letters(M.CONTRAST)) },
  group: { text: "함께 속한 세 악구, 마지막 종지만 완결: 악절이 아니라 악구군.", facts: ph(M.GROUP, M.GROUP_L) },
  song: { text: "노래 형식: 서주, 절과 후렴구 두 번(그 사이 간주), 브리지, 마지막 후렴구, 코다. 후렴구(파란색)는 같은 가사와 음악으로 돌아온다.", facts: s => { const a = M.sectionAt(M.SONG, M.U(s, 'form')); return [['now', M.SONG[a.i][0]], ['measures', `${M.SONG[a.i][1]}`], ['total', `${M.bars(M.SONG)} measures`]]; } },
  piece: { text: "두 구획으로 된 곡: A는 코데타로 닫히고, 대조되는 B, 다시 A는 곡을 끝내는 코다로 닫힌다.", facts: s => { const a = M.sectionAt(M.PIECE, M.U(s, 'form')); return [['now', M.PIECE[a.i][0]], ['measures', `${M.PIECE[a.i][1]}`], ['total', `${M.bars(M.PIECE)} measures`]]; } },
};
