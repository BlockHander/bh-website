// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Sections, chords and dates come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "8장", title: "음악 양식과 형식", sub: "곡이 어떻게 만들어지는가, 그리고 양식은 어디에서 오는가",
    body: `
      <p class="lede"><b>형식</b>은 음악 작품의 설계도입니다. 곡의 부분들과 그것이 나오는 순서입니다.</p>
      <p>음악가들은 부분에 글자로 이름을 붙입니다. 같은 음악에는 같은 글자를, 새로운 음악에는 다음 글자를 붙입니다. “Twinkle, Twinkle”은 부분이 3개입니다.</p>
      ${tbl(['section', 'words'], M.TW_FORM.map(l => [l, M.TW_WORDS[l]]))}
      <p>그래서 이 곡의 형식은 <b>${M.TW_FORM.join(' ')}</b>입니다. 끝에서 A가 돌아오면 곡이 완결된 느낌이 듭니다.</p>
      ${listen(M.tokens(M.TW_FORM), { bpm: 140, text: "A B A" })}
      <p>형식을 듣는다는 것은 <b>반복</b>(무언가 돌아옴)과 <b>대비</b>(무언가 새로움)를 듣는 것입니다. 이 단원은 짧은 형식에서 한 곡 전체로, 그다음 역사 속 음악의 양식으로 나아갑니다.</p>`,
    cam: cam('open', 52, { dy: 2.4 }), lit: 'twinkleForm', look: {}, scene: 'open',
    fig: "A B A로 본 “Twinkle”",
  },
  {
    kicker: '8.1', title: "2부 형식과 3부 형식", sub: "A B, 그리고 A B A",
    body: `
      <p class="lede">가장 단순한 두 형식은 부분이 두 개 또는 세 개입니다.</p>
      ${tbl(['form', 'letters', "일어나는 일"], M.FORMS.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p><b>2부</b> 형식은 질문과 대답 같습니다. 각 부분은 흔히 되풀이됩니다. A A B B.</p>
      <p><b>3부</b> 형식은 샌드위치와 같습니다. 대비되는 B가 A 두 조각 사이에 놓입니다. 많은 자장가, 미뉴에트, 대중음악 발라드가 3부 형식입니다.</p>
      <p>둘을 구별하려면 끝부분을 들어 보세요. 처음의 음악이 돌아오나요?</p>`,
    cam: cam('binary', 40, { dy: 3.2 }), lit: 'f_ternary', look: {}, scene: 'binary',
    fig: "2부와 3부",
  },
  {
    kicker: '8.2', title: "론도, 그리고 주제와 변주", sub: "돌아오는 주제, 바뀌는 주제",
    body: `
      <p class="lede">더 긴 두 형식은 하나의 중심 주제를 둘러싸고 만들어집니다.</p>
      ${tbl(['form', 'letters', "일어나는 일"], M.LONG.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p><b>론도</b>에서 A는 후렴 같은 주제로, 계속 돌아오는 집입니다. B와 C는 잠깐 다녀오는 곁길입니다.</p>
      <p><b>주제와 변주</b>에서는 주제가 제시된 뒤, 새로운 리듬, 꾸밈음, 단조, 새로운 악기처럼 변화를 주며 되풀이됩니다. 밑에 깔린 선율은 여전히 알아볼 수 있습니다. 모차르트는 “Twinkle, Twinkle”의 선율으로 변주 12개를 썼습니다(K. 265, 약 1781–82년).</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.TW.A.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "주제, 첫 줄" })}
      ${score({ clef: 'treble', time: '4/4', notes: `${M.VARIATION.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "8분음표로 된 변주(이 책을 위해 쓴 것)" })}`,
    cam: cam('rondo', 56, { dy: 3.2 }), lit: 'variations', look: {}, scene: 'rondo',
    fig: "론도와 변주곡",
  },
  {
    kicker: '8.3', title: "절과 후렴", sub: "대부분의 대중가요의 형식",
    body: `
      <p class="lede">대부분의 팝, 록, 컨트리, 힙합 노래는 <b>절-후렴 형식</b>을 씁니다.</p>
      ${tbl(['section', "정의"], Object.entries(M.KINDS).map(([, d]) => d.split(': ')))}
      <p>전형적인 순서: ${M.SONG.map(s => s[0]).join(', ')}. 후렴이 ${M.choruses}번 나오므로, 모두가 기억하고 따라 부르는 부분입니다.</p>
      <p>절은 같은 음악을 쓰고 새로운 가사로 이야기를 전합니다. 브리지는 대비를 주어서 마지막 후렴이 새롭게 느껴지게 합니다. 글자로 나타내면 이 노래는, 도입부와 마무리를 빼고, ${M.SONG.map(s => s[1] === 'V' ? 'A' : s[1] === 'C' ? 'B' : s[1] === 'B' ? 'C' : '').filter(Boolean).join(' ')}입니다.</p>`,
    cam: cam('song', 66, { dy: 2.6 }), lit: 'songForm', look: {}, scene: 'song',
    fig: "절-후렴 형식의 노래",
  },
  {
    kicker: '8.4', title: "12마디 블루스", sub: "수천 곡 뒤에 있는 하나의 화음 패턴",
    body: `
      <p class="lede"><b>블루스</b>는 1800년대 후반과 1900년대 초 미국 남부에서 아프리카계 미국인의 노동요와 영가에서 자라났습니다. 가장 유명한 형식은 <b>12마디 블루스</b>로, 화음 3개만으로 12마디를 이룹니다.</p>
      ${tbl(['line', 'bars', 'chords'], [0, 1, 2].map(r => [`${r + 1}`, `${r * 4 + 1}–${r * 4 + 4}`, M.BLUES.slice(r * 4, r * 4 + 4).join(' ')]))}
      <p>${M.BLUES.length}마디 중 I이 ${M.bars('I')}마디, IV가 ${M.bars('IV')}마디, V가 ${M.bars('V')}마디를 차지합니다. 가사도 흔히 같은 줄을 따릅니다. 한 줄을 노래하고, 되풀이하고, 그다음 응답합니다.</p>
      <p>재즈, 로큰롤, 리듬 앤드 블루스가 모두 여기에서 자라났습니다. 초기 로큰롤 노래는 12마디 패턴을 거듭 썼습니다.</p>
      ${listen(M.bluesTokens(), { bpm: 160, text: "C장조의 12마디 블루스" })}`,
    cam: cam('blues', 54, { dy: 4.6 }), lit: 'blues', look: {}, scene: 'blues',
    fig: "12마디, 화음 3개",
  },
  {
    kicker: '8.5', title: "시대를 넘나드는 양식", sub: "시대와 장르",
    body: `
      <p class="lede"><b>양식</b> 또는 <b>장르</b>는 악기, 리듬, 형식, 그 음악을 즐기는 사람들처럼 특징을 공유하는 음악의 한 갈래입니다.</p>
      ${tbl(["서양 클래식 음악의 시대", 'about', 'composers'], M.ERAS.map(([n, a, b, w]) => [n, `${a}–${b === 2000 ? 'today' : b}`, w]))}
      ${tbl(["대중음악 양식", "형성된 때", 'where'], M.GENRES.map(([n, y, p]) => [n, n === 'the blues' ? "1800년대 후반–1900년대 초" : n === 'jazz' ? "1900년대 초" : `${Math.floor(y / 10) * 10}s`, p]))}
      <p>문화마다 저마다의 전통도 있습니다. 인도네시아의 징으로 이루어진 가믈란 악단, 멕시코의 마리아치, 서아프리카의 토킹 드럼. 낯선 음악을 만나면 이렇게 물어 보세요. 누가 만들었을까, 어떤 때를 위한 것일까, 어떤 악기와 리듬과 형식을 쓸까?</p>`,
    cam: cam('eras', 76, { dy: 2.2 }), lit: 'genres', look: {}, scene: 'eras',
    fig: "시대와 장르",
  },
];

export const PLATES = {
  twinkleForm: { text: "부분으로 나눈 “Twinkle, Twinkle”.", facts: () => [['form', M.TW_FORM.join(' ')], ['sections', `${M.TW_FORM.length}`]] },
  ...Object.fromEntries(M.FORMS.map(([n, ls, d]) => [`f_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)} 형식: ${d}.`, facts: () => [['letters', ls.join(' ')]] }])),
  rondoForm: { text: "론도 형식: 새로운 부분들 사이로 A 주제가 돌아옵니다.", facts: () => [['letters', M.RONDO.join(' ')], ["A가 들리는 횟수", `${M.RONDO.filter(l => l === 'A').length}`]] },
  variations: { text: "주제와 변주: 주제, 그다음 그 주제를 바꾼 것들.", facts: () => [['letters', M.VARS.join(' ')], ['variations', `${M.VARS.length - 1}`]] },
  songForm: { text: "절-후렴 형식의 노래, 각 부분을 지속 시간만큼 길게 그림.", facts: s => { const [n, k] = M.SONG[M.songAt(s).k]; return [['now', n], ['is', M.KINDS[k].split(': ')[1]]]; } },
  blues: { text: "12마디 블루스: 4마디짜리 3줄.", facts: s => { const k = M.barAt(s).k; return [['bar', `${k + 1} of ${M.BLUES.length}`], ['chord', M.BLUES[k]]]; } },
  eras: { text: "서양 클래식 음악의 시대, 어림잡은 연도로.", facts: () => M.ERAS.map(([n, a, b]) => [n, `${a}–${b === 2000 ? 'today' : b}`]) },
  genres: { text: "네 가지 대중음악 양식, 각각이 형성된 무렵.", facts: () => M.GENRES.map(([n, , p]) => [n, p]) },
};
