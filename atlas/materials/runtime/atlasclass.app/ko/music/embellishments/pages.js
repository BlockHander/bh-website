// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, chords and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST, cellAt } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const rnHtml = r => r.replace(/o/, '°').replace(/(\d)(\d)$/, '<sup>$1</sup><sub>$2</sub>').replace(/(\d)$/, '<sup>$1</sup>');
// a grand-staff score from an upper voice, a bass and [onset, numeral] pairs (numerals under the columns they start on)
function grand({ up, lo, rn = [] }, label, o = {}) {
  const on = new Set([...M.voice(up), ...M.voice(lo)].map(e => e.t)), cols = [...on].sort((a, b) => a - b);
  const under = cols.map(t => rn.find(([t0]) => Math.abs(t0 - t) < 1e-6)?.[1] ?? '');
  return score({ staves: [{ clef: 'treble', voices: [{ notes: up }] }, { clef: 'bass', voices: [{ notes: lo }] }], time: o.time ?? '4/4', key: o.key, under: o.under ?? under, play: true, bpm: o.bpm ?? 66, label });
}
const ex = k => grand(M.G[k], `C 장조의 ${M.G[k].title}: ${M.G[k].ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ') || "I, IV, V, I 아래에 길게 지속되는 C"}`);
const n0 = k => M.G[k].ncts[0];
// one voice of the harmonic sequence, a bar to each pair
const hv = v => M.HSEQ.map((c, i) => c[v] + 'h' + (i % 2 && i < M.HSEQ.length - 1 ? ' |' : '')).join(' ');
const how = n => `${M.moveWord(n.in)}에서 들어와 ${M.moveWord(n.out)}로 나간다`;
const cam = (k, dist = 20) => { const [x, y] = cellAt(M.G[k].at); return { target: [x, y + 0.2, 0], az: -3, el: 8, dist }; };
const pair = (a, b, dist = 30) => { const [x1, y1] = cellAt(M.G[a].at), [x2, y2] = cellAt(M.G[b].at); return { target: [(x1 + x2) / 2, (y1 + y2) / 2 + 1.4, 0], az: -3, el: 8, dist }; };
const SUS2 = k => { const S = M.SUS_TYPES.find(x => x.fig === k), [u, l] = [S.up, S.lo];
  const tokU = S.held === 'up' ? `${u[0]}h_ ${u[1]}q! ${u[2]}q` : `${u[0]}h ${u[1]}h`, tokL = S.held === 'up' ? `${l[0]}h ${l[1]}h` : `${l[0]}h_ ${l[1]}q! ${l[2]}q`;
  return grand({ up: tokU, lo: tokL, rn: [[0, S.rn[0]], [2, S.rn[1]]] }, `${S.fig} 계류음: 숫자 ${S.figs.join(', ')}`, { under: S.held === 'up' ? [S.rn[0], `${S.rn[1]}  ${S.figs[1]}`, `${S.figs[2]}`] : [S.rn[0], `${S.figs[1]}`, `${S.rn[2]}  ${S.figs[2]}`] }); };

export const PAGES = [
  {
    kicker: "6단원", title: "장식음과 동기", sub: "비화성음, 계류음, 동기, 시퀀스",
    body: `
      <p class="lede">화음 구성음만 노래하는 선율은 모서리를 깎아 낸 찬송가 곡조처럼 들릴 것이다. 작곡가들은 화음에 속하지 않는 음, 곧 <b>꾸밈음</b>으로 화음 구성음을 장식한다.</p>
      <p>다음은 I–IV–V–I 위에 박마다 화음 구성음 하나씩으로 된 평범한 선율이다.</p>
      ${grand({ up: M.OPEN_PLAIN, lo: M.OPEN.lo, rn: M.OPEN.rn }, "C 장조의 I, IV, V, I 위에 화음 구성음으로 이루어진 평범한 선율")}
      <p>그림이 연주하는 것처럼 같은 선율을 꾸민 모습이다. 빨간색 음은 함께 울리는 화음에 속하지 않는다.</p>
      ${grand(M.OPEN, `꾸민 선율: ${M.OPEN.ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ')}`, { bpm: 60 })}
      <p>${sh(M.OPEN.ncts[0].n)}은(는) 자기 화음보다 일찍 도착한다(<b>앞당김음</b>). ${sh(M.OPEN.ncts[1].n)}은(는) 두 화음 구성음 사이의 틈을 채운다(<b>경과음</b>). ${sh(M.OPEN.ncts[2].n)}은(는) 마지막 으뜸화음까지 이어져 그것과 부딪치다가 해결된다(<b>${M.OPEN.ncts[2].fig} 계류음</b>).</p>
      <p>이 장에서는 흔한 꾸밈음을 들어가고 나가는 방식으로 하나하나 이름 붙이고, 이어서 선율을 이루는 패턴인 <b>동기</b>와 그 변형, <b>선율</b> 시퀀스와 <b>화성</b> 시퀀스를 다룬다.</p>`,
    cam: { target: [ST.open + 0.4, 1.9, 0], az: -4, el: 8, dist: 44 }, lit: 'open', look: { rhythm: 0 }, scene: 'open',
    fig: "선율 하나, 꾸밈음 셋",
  },
  {
    kicker: '6.1', title: "경과음", sub: "비화성음, 두 화음 구성음 사이의 순차 진행",
    body: `
      <p class="lede"><b>비화성음</b>은 함께 울리는 화음 밖의 음이다. 대부분 <b>들어가는</b> 방식(앞의 음에서)과 <b>해결되는</b> 방식(뒤의 음으로), 그리고 박에서의 위치로 분류한다.</p>
      <p><b>경과음</b>(P)은 3도 떨어진 서로 다른 두 화음 구성음 사이를 채운다. 순차로 들어가 <b>같은 방향</b>으로 순차 진행해 나간다. 위로도 아래로도 지나갈 수 있다.</p>
      ${ex('pt')}
      <p>위의 ${sh(n0('pt').n)}은(는) 박과 박 사이, 박의 뒤쪽 절반에 놓인다. <b>약박</b>이며 흔한 종류이다. 이것을 ${n0('apt').chord} 화음이 시작되는 박 위로 옮기면 <b>강박 경과음</b>이 된다. 불협음이 새 화음과 함께 울리고 반 박 뒤에 그 화음 속으로 해결된다.</p>
      ${ex('apt')}
      <p>관련된 용어가 몇 가지 있다. <b>꾸밈음</b> 또는 <b>장식음</b>은 음을 장식한다(<b>트릴</b>은 한 음과 그 위의 음을 빠르게 번갈아 연주한다). <b>준비</b>는 비화성음 앞의 음이고 <b>해결</b>은 그것이 향하는 화음 구성음이다.</p>
      <p>악보에서 비화성음을 찾으려면 먼저 화음의 이름을 붙이고, 각 선율 음을 그 화음과 비교한다. 화음 밖의 음이 비화성음이다. 양옆의 음을 보고 이름을 붙인다.</p>`,
    cam: pair('pt', 'apt', 50), lit: 'pt', look: {}, scene: 'nct',
    fig: "약박과 강박의 경과음",
  },
  {
    kicker: '6.1', title: "보조음", sub: "한 음 벗어났다가 되돌아오기",
    body: `
      <p class="lede"><b>보조음</b>(N)은 화음 구성음에서 순차로 벗어났다가 곧바로 되돌아온다. 순차로 들어가 <b>반대 방향</b>으로 순차 진행해 나가므로 같은 음에서 시작해 같은 음으로 끝난다.</p>
      <ul>
        <li><b>윗보조음</b>(UN): 화음 구성음의 한 음 위. 여기서는 ${sh(n0('nt').n)}이(가) ${sh(M.voice(M.G.nt.up)[0].notes[0])}을(를) 장식한다.</li>
        <li><b>아랫보조음</b>(LN): 한 음 아래. 여기서는 ${sh(M.G.nt.ncts[1].n)}.</li>
      </ul>
      ${ex('nt')}
      <p>위의 둘은 모두 약박(박의 뒤쪽 절반)에 있으며 이것이 일반적이다. <b>강박 보조음</b>은 박 위에서 울리고 그 뒤에 해결된다.</p>
      <p>단조에서 으뜸음에 대한 아랫보조음은 보통 반음 아래의 올린 이끈음이다(A 단조에서는 G가 아니라 G♯).</p>
      ${score({ clef: 'treble', key: 'G', time: '3/4', notes: "G4q A4e! G4e F#4e! G4e | B4q C5e! B4e A4q | G4h.", play: true, bpm: 80, label: "G 장조: G4 주위의 윗보조음과 아랫보조음, B4 주위의 윗보조음" })}
      <p>경과음과 보조음은 가장 자주 만나는 두 가지이며, 시험에서 직접 쓴 베이스 선율에 넣으라고 요구하는 것도 이 둘뿐이다.</p>`,
    cam: cam('nt', 30), lit: 'nt', look: {}, scene: 'nct',
    fig: "윗보조음과 아랫보조음",
  },
  {
    kicker: '6.2', title: "경과음과 보조음 쓰기", sub: "8분음표로 코랄 베이스 선율에 생기를 더하기",
    body: `
      <p class="lede">18세기 코랄 양식으로 베이스 선율을 지을 때 뼈대는 박마다 화음 하나씩의 4분음표이다. <b>약박의 경과음이나 보조음</b>으로 쓰는 8분음표 몇 개가 선율을 계속 움직이게 한다.</p>
      <p>세 군데에서 가장 잘 어울린다.</p>
      <ul>
        <li><b>길게 늘인 소프라노</b>와 함께: 소프라노 4분음표 하나 아래에 베이스 8분음표 둘. 한 성부가 움직이는 동안 다른 성부는 머문다.</li>
        <li>소프라노와 <b>평행 3도나 6도</b>(10도): 두 성부가 함께 지나간다.</li>
        <li><b>성부 교환</b>: 소프라노와 베이스가 화음 구성음 두 개를 맞바꾸며(I<sup>6</sup>에서 I로), 각각 경과음으로 3도 사이를 채운다.</li>
      </ul>
      ${grand(M.BASSLINE, "경과음이 있는 베이스 선율: 길게 늘인 E 아래, 그다음 소프라노와의 성부 교환", { bpm: 72 })}
      <p>그림에서 1마디의 베이스는 길게 늘인 소프라노 ${sh(M.voice(M.BASSLINE.up)[0].notes[0])} 아래에서 ${M.voice(M.BASSLINE.lo).slice(0, 5).map(e => sh(e.notes[0])).join('–')}(으)로 오르고, 2마디에서는 베이스가 ${M.voice(M.BASSLINE.lo).slice(5, 8).map(e => sh(e.notes[0])).join('–')}(으)로 내려가는 동안 소프라노가 ${M.voice(M.BASSLINE.up).slice(2, 5).map(e => sh(e.notes[0])).join('–')}(으)로 올라간다. 이것이 성부 교환이다.</p>
      <p>평행 10도: 경과음이 10도 간격을 유지하며 함께 움직인다.</p>
      ${grand({ up: "C5e B4e! A4q G4q G4q", lo: "A2e G2e! F2q E2q G2q", rn: [[0, 'vi'], [1, 'IV'], [2, 'I6'], [3, 'V']] }, "소프라노와 베이스에서 평행 10도로 진행하는 경과음", { bpm: 72 })}
      <p>약박(박이 아닌 곳)에 두고, 박 위의 음과 경과음을 모두 세어 소프라노와의 평행 5도와 평행 8도가 없는지 8분음표를 확인한다.</p>`,
    cam: { target: [ST.bass, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'bassline', look: {}, scene: 'bass',
    fig: "경과하는 베이스 선율",
  },
  {
    kicker: '6.3', title: "앞꾸밈음과 이탈음", sub: "도약 하나와 순차 하나, 순서는 반대",
    body: `
      <p class="lede">두 가지 비화성음은 도약과 순차를 결합한다. 어느 쪽이 먼저 오느냐로 둘을 구분한다.</p>
      <p><b>앞꾸밈음</b>(APP)은 <b>도약</b>으로 들어가 <b>순차</b>로 해결되며, 보통 반대 방향으로 해결된다. 대개 강박이다. 박 위에서 화음과 부딪치며 해결을 향해 기댄다.</p>
      ${ex('app')}
      <p>여기서는 ${sh(n0('app').n)}이(가) ${n0('app').chord} 화음 위로 도약해 들어와 ${sh(M.voice(M.G.app.up)[2].notes[0])}(으)로 순차 하행한다.</p>
      <p><b>이탈음</b>(ET, échappée)은 그 반대이다. <b>순차</b>로 들어가 <b>도약</b>으로 나가며, 보통 반대 방향이다. 대개 약박이며 선율에서 살짝 튕겨 나가는 음이다.</p>
      ${ex('et')}
      <p>여기서는 ${sh(n0('et').n)}이(가) ${sh(M.voice(M.G.et.up)[0].notes[0])}에서 순차 상행하고 ${sh(M.voice(M.G.et.up)[2].notes[0])}(으)로 도약 하행한다. 종지에서 ${deg(2)}–${deg(1)}을(를) 장식하는 흔한 방법이다.</p>
      <p>도약에 귀를 기울이자. 불협음으로 들어가는 도약(앞꾸밈음)인지, 불협음에서 나오는 도약(이탈음)인지 듣는다.</p>`,
    cam: pair('app', 'et', 50), lit: 'app', look: {}, scene: 'nct',
    fig: "도약해 들어오는가, 도약해 나가는가",
  },
  {
    kicker: '6.3', title: "앞당김음과 지속음", sub: "일찍 도착하기, 제자리에 머물기",
    body: `
      <p class="lede"><b>앞당김음</b>(ANT)은 다음 화음의 음을 그 화음이 도착하기 직전에 미리 울린다. (보통) 순차로 들어가며, 화음이 따라잡았을 때 <b>같은 음을 반복</b>하며 나간다.</p>
      ${ex('ant')}
      <p>${sh(n0('ant').n)}은(는) ${n0('ant').chord} 위에서 울리고(불협음이다), 으뜸화음이 도착할 때 반복된다. 앞당김음은 약박이며 종지에서 매우 흔하고 흔히 으뜸음에 놓인다.</p>
      <p><b>지속음</b>(PED)은 그 위의 화성이 바뀌는 동안 유지(또는 반복)되는 음으로, 일부 화음에는 포함되지 않는다. 시작과 끝에서는 협화음이고 그 사이에서는 불협음이다. 지속음은 대개 베이스에 있고 으뜸음이나 딸림음이다.</p>
      ${ex('ped')}
      <p>길게 지속된 ${sh(M.PEDAL.n)}은(는) I과 IV(C 위의 F A C)에는 속하지만 ${M.PEDAL.against.join(' and ')}과(와) 부딪친다. 위 성부의 지속음은 <b>도치 지속음</b>이다.</p>`,
    cam: pair('ant', 'ped', 50), lit: 'ant', look: {}, scene: 'nct',
    fig: "일찍 오고 머무는",
  },
  {
    kicker: '6.3', title: "비화성음 분류하기", sub: "들어가는 방식, 해결, 강세",
    body: `
      <p class="lede">이 장의 모든 비화성음은 세 가지 질문으로 이름을 붙일 수 있다. 어떻게 들어가는가, 어떻게 나가는가, 박 위에 놓이는가?</p>
      ${tbl(["비화성음", "들어가는 방식", "나가는 방식", 'usually'], [
        ["경과음(P)", 'step', "순차, 같은 방향", "약박(강박도 가능)"],
        ["보조음(UN, LN)", 'step', "순차, 같은 음으로 되돌아옴", 'unaccented'],
        ["앞꾸밈음(APP)", 'leap', "순차, 보통 반대 방향", 'accented'],
        ["이탈음(ET)", 'step', "도약, 보통 반대 방향", 'unaccented'],
        ["앞당김음(ANT)", "순차(또는 도약)", "같은 음", 'unaccented'],
        ["계류음(SUS)", "같은 음(유지)", "순차 하행", 'accented'],
        ["지연음(RET)", "같은 음(유지)", "순차 상행", 'accented'],
        ["지속음(PED)", "같은 음(유지)", "같은 음", "여러 화음에 걸쳐 유지"],
      ])}
      <p>그림은 이들을 나란히 보여 주며, 각각에서 파란 호는 들어감과 해결을 나타낸다. 이 화음들 위의 C 장조에서는 다음과 같다.</p>
      ${tbl(['example', 'note', 'against', 'in', 'out', 'beat'], M.GALLERY.filter(g => !g.pedal).flatMap(g => M.G[g.key].ncts.map(n => [n.name, sh(n.n), n.chord, M.moveWord(n.in), M.moveWord(n.out), n.accented ? 'on' : 'off'])))}
      <p>시험에서는 먼저 화음을 확인하자. 화음 안의 음은 어떻게 움직여도 비화성음이 아니다. 그다음 양옆의 진행을 읽고, 마지막으로 박을 본다.</p>`,
    cam: { target: [ST.nct, 0.6, 0], az: -2, el: 6, dist: 88 }, lit: 'et', look: {}, scene: 'nct',
    fig: "꾸밈음 아홉 가지",
  },
  {
    kicker: '6.4', title: "계류음", sub: "준비, 계류, 해결. 4–3, 7–6, 9–8, 2–3",
    body: `
      <p class="lede"><b>계류음</b>은 한 화음에서 다음 화음으로 음을 이어 가 불협음이 되게 한 뒤 순차 하행으로 해결한다. 불협은 이 성부가 머무는 동안 다른 성부가 움직여서 생긴다.</p>
      <ol>
        <li><b>준비</b>: 첫 번째 화음에서 협화음(화음 구성음)으로 울린다.</li>
        <li><b>계류</b>: 화음이 바뀌는 동안 붙임줄로 이어 가거나 유지한다. 이제 강박에서 불협음이 된다.</li>
        <li><b>해결</b>: 새 화음의 화음 구성음으로 한 음 내려간다.</li>
      </ol>
      <p>계류음은 베이스 위의 두 음정 숫자, 곧 불협음과 그 해결로 이름 붙인다. 흔한 네 가지는 다음과 같다.</p>
      ${tbl(['suspension', "숫자(준비, 계류, 해결)", "계류하는 성부"], M.SUS_TYPES.map(S => [S.fig, S.figs.join(', '), S.held === 'up' ? "위 성부" : "베이스"]))}
      ${SUS2('4–3')} ${SUS2('7–6')}
      ${SUS2('9–8')} ${SUS2('2–3')}
      <p><b>2–3</b>에서는 베이스가 계류하는 성부이다. 베이스가 머무는 동안 위 성부가 움직여 2도를 만들고, 그다음 베이스가 한 음 내려가 3도를 만든다. 9–8은 (2도가 아니라) 9도로 세며 베이스 위 옥타브로 해결된다. 그림은 네 가지를 차례로 돌려 보여 준다.</p>`,
    cam: { target: [ST.sus, 2.4, 0], az: -3, el: 8, dist: 38 }, lit: 'suspension', look: {}, scene: 'sus',
    fig: "머물고, 부딪치고, 해결한다",
  },
  {
    kicker: '6.4', title: "계류음 쓰기", sub: "숫자 저음, 4성부, 재타건, 연쇄",
    body: `
      <p class="lede">숫자 저음이나 로마 숫자 진행에서 아라비아 숫자가 계류음을 요구할 수 있다. 베이스 음 아래의 <b>4–3</b>은 그 위의 4도가 3도로 움직이는 4–3 계류음을 뜻한다.</p>
      ${score({ clef: 'bass', time: '4/4', notes: "C3h G2q G2q | C3w", under: ['', '4', '3', ''], play: true, bpm: 66, label: "숫자 저음: G 아래, 4 그다음 3" })}
      <p>4성부로 실현하면, 소프라노는 I 위에서 C를 준비하고 베이스가 G로 움직이는 동안 그것을 유지했다가 V 위에서 B로 해결한다.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.SUS_SATB.S, stem: 'up' }, { notes: M.SUS_SATB.A, stem: 'down' }] }, { clef: 'bass', voices: [{ notes: M.SUS_SATB.T, stem: 'up' }, { notes: M.SUS_SATB.B, stem: 'down' }] }],
        time: '4/4', under: ['I', "V  4", '3', 'I'], play: true, bpm: 66, label: "4성부: I, 소프라노에 4–3 계류음이 있는 V, I" })}
      <p>직접 쓸 때는 다음과 같이 한다.</p>
      <ul>
        <li>약박에서 협화음으로 계류음 이상의 길이로 준비한다.</li>
        <li>계류음은 강박에 두고 <b>순차 하행</b>으로 해결한다.</li>
        <li>해결음은 다른 성부에서 중복하지 않는다(9–8의 베이스는 예외). 계류음이 해결되기 전에 그 음이 들리지 않도록 하기 위해서이다.</li>
      </ul>
      <p><b>재타건 계류음</b>은 붙임줄 대신 유지된 음을 다시 친다. 그래도 계류음이다. 준비, 음높이, 해결이 같다.</p>
      ${grand({ up: M.CHAIN_REART, lo: M.CHAIN.lo, rn: M.CHAIN.rn }, "재타건된 7–6 계류음의 연쇄", { bpm: 72 })}
      <p><b>계류음의 연쇄</b>에서는 각 해결이 다음 계류음의 준비가 된다. 그림은 순차 하행하는 베이스 위에서 7–6 계류음 세 개를 연달아 연주한다: ${M.CHAIN.ncts.map(n => `${sh(n.n)} (${n.fig})`).join(', ')}.</p>`,
    cam: { target: [ST.chain, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "7–6 계류음의 연쇄",
  },
  {
    kicker: '6.4', title: "지연음", sub: "상행 해결하는 계류음",
    body: `
      <p class="lede"><b>지연음</b>(RET)은 <b>상행 해결 계류음</b>이라고도 하며, 계류음처럼 준비되고 유지되지만 순차로 <b>상행</b>하며 해결된다.</p>
      ${ex('ret')}
      <p>여기서는 이끈음 ${sh(n0('ret').n)}이(가) V에서 I까지 유지되어 새 베이스 위 ${n0('ret').fig.split('–')[0]}도에 있다가 그제야 ${sh(M.voice(M.G.ret.up)[2].notes[0])}(으)로 올라간다: ${n0('ret').fig} 지연음. 그림에서는 4–3 계류음 아래에 놓인다. 같은 세 단계이지만 마지막이 반대 방향으로 간다.</p>
      <p>가장 흔한 지연음이 바로 이것으로, 으뜸음으로 가는 길에서 늦춰진 이끈음(7–8)이거나, 아래에서 늦춰진 화음의 3음(위 성부의 2–3)이다.</p>
      ${listen(M.playOf(M.G.sus.up, M.G.sus.lo), { bpm: 66, text: "계류음(하행 해결)" })} ${listen(M.playOf(M.G.ret.up, M.G.ret.lo), { bpm: 66, text: "지연음(상행 해결)" })}
      <p>AP 시험에서는 계류음은 쓰지만 지연음은 알아보기만 한다.</p>`,
    cam: pair('sus', 'ret', 48), lit: 'ret', look: {}, scene: 'nct',
    fig: "하행 해결과 상행 해결",
  },
  {
    kicker: '6.5', title: "동기", sub: "반복, 조옮김, 도치, 역행",
    body: `
      <p class="lede"><b>동기</b>는 악곡 속에서 되풀이되고 발전되는 짧은 선율 또는 리듬 아이디어이다. 악구는 동기로 만들어지며, 작곡가는 <b>동기</b>(또는 주제) <b>변형</b>이라는 방법으로 이를 변화시킨다.</p>
      <p>그림의 동기는 두 음 상행 뒤에 도약 하행이다.</p>
      ${score({ clef: 'treble', time: '2/4', notes: M.MOTIVE, play: true, bpm: 80, label: "동기: C D E, 그리고 G로 하행" })}
      <p>음높이만 바꾸는 방법도 있고, 음높이와 리듬을 함께 바꾸는 방법도 있다.</p>
      ${tbl(['procedure', "바뀌는 것", "동기가 된다"], M.PITCH_SET.map(k => [M.X[k].name, M.X[k].what, M.X[k].ns.map(x => sh(x.n)).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: M.PITCH_SET.map(k => M.X[k].tokens).join(' | '), under: M.PITCH_SET.flatMap(k => M.X[k].ns.map((_, i) => i ? '' : M.X[k].name.toLowerCase())), play: true, bpm: 80, label: "동기의 반복, 조옮김, 도치, 역행" })}
      <p><b>반복</b>은 그대로 되풀이하는 것이다. <b>조옮김</b>은 모든 음을 같은 음정만큼 옮긴다(여기서는 조 안에서이며, 바로 이어서 반복하면 시퀀스가 된다, 6.6). <b>선율 도치</b>는 각 음정을 뒤집는다. 한 음 상행이 한 음 하행이 된다. <b>역행</b>은 동기를 음높이와 리듬 모두 거꾸로 연주한다.</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 0 }, scene: 'motive',
    fig: "변형된 동기",
  },
  {
    kicker: '6.5', title: "리듬 변형", sub: "확대, 축소, 분할, 확장",
    body: `
      <p class="lede">리듬만 바꾸는 방법이 둘 있다. <b>확대</b>는 모든 음가를 늘리며 보통 두 배로 한다. <b>축소</b>는 모든 음가를 줄이며 보통 절반으로 한다. 음높이는 그대로이다.</p>
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.augmentation.tokens} | ${M.X.diminution.tokens} rq`, play: true, bpm: 80, label: "확대된 동기, 그다음 축소된 동기" })}
      <p>길이를 바꾸는 방법이 둘 더 있다. <b>분할</b>은 동기의 일부(조각)만 가져와 그것만 발전시키며 흔히 반복한다. <b>확장</b>은 대개 끝에 음을 더해 동기를 늘린다.</p>
      ${tbl(['procedure', "바뀌는 것", "동기가 된다"], M.RHYTHM_SET.map(k => [M.X[k].name, M.X[k].what, M.voice(M.X[k].tokens).map(e => `${sh(e.notes[0])}<sub>${e.d}</sub>`).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.fragmentation.tokens} | ${M.X.extension.tokens}`, play: true, bpm: 80, label: "분할, 그다음 동기의 확장" })}
      <p>위의 음가: <sub>s</sub> 16분음표, <sub>e</sub> 8분음표, <sub>q</sub> 4분음표, <sub>h</sub> 2분음표. 시험에서는 동기와 뒤의 악절을 듣거나 보고 방법의 이름을 댄다. 먼저 음높이(같은지, 옮겼는지, 뒤집었는지, 거꾸로인지), 그다음 리듬(더 긴지, 더 짧은지), 그다음 길이(잘렸는지, 늘었는지)를 확인하자.</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 1 }, scene: 'motive',
    fig: "더 길게, 더 짧게, 잘라서, 늘려서",
  },
  {
    kicker: '6.6', title: "선율 시퀀스", sub: "다른 음높이에서 반복되는 부분",
    body: `
      <p class="lede"><b>선율 시퀀스</b>는 선율의 한 부분 바로 뒤에 그것을 조옮김한 것이 한 번 이상 이어지는 것이다. 조옮김 음정은 보통 일정하게 유지된다. 한 음씩 내려가는 시퀀스는 계속 한 음씩 내려간다.</p>
      ${score({ clef: 'treble', time: '3/4', notes: M.SEQ_ALL, under: [...M.SEQ.flatMap((_, k) => M.voice(M.SEQ_SEG).map((e, i) => i ? '' : `${k + 1}`)), '', '', ''], play: true, bpm: 96, label: "부분 G F E C, 그다음 한 음 낮게 두 번, 그다음 종지" })}
      <p>여기서는 부분 ${M.voice(M.SEQ[0]).map(e => sh(e.notes[0])).join(' ')} 뒤에 ${M.SEQ.slice(1).map(s => M.voice(s).map(e => sh(e.notes[0])).join(' ')).join(', then ')}이(가) 이어진다. 각 제시가 한 음씩 낮다.</p>
      <ul>
        <li>시퀀스는 보통 제시가 두세 번이며 더 많은 경우는 드물다. 그 이상이면 기계적으로 들리기 시작한다.</li>
        <li>조 안에서는 음정이 음계에 맞게 조정된다(<b>온음계적</b> 또는 조성적 시퀀스: 장3도가 단3도로 바뀔 수 있다). 임시표까지 포함해 모든 음정을 정확히 유지하면 <b>실음</b> 시퀀스이다.</li>
        <li>시퀀스는 반복이 아니다. 부분이 새로운 음높이로 옮겨 가야 한다.</li>
      </ul>
      <p>선율 시퀀스는 흔히 화성 시퀀스 위에 얹힌다. 다음 페이지에서 다룬다.</p>`,
    cam: { target: [ST.mseq, 1.6, 0], az: -3, el: 6, dist: 54 }, lit: 'mseq', look: {}, scene: 'mseq',
    fig: "한 음씩 낮게, 두 번",
  },
  {
    kicker: '6.7', title: "화성 시퀀스", sub: "다른 음높이에서 반복되는 화음 패턴, 하행 5도",
    body: `
      <p class="lede"><b>화성 시퀀스</b>는 화음의 한 부분 바로 뒤에 그것을 조옮김한 것이 한 번 이상 이어지는 것이며, 역시 보통 일정한 음정으로 옮긴다.</p>
      <p>가장 흔한 것은 <b>하행 5도 시퀀스</b>(순환 진행)로, 각 근음이 다음 근음으로 5도 내려가거나 4도 올라간다. C 장조에서 I–IV 쌍이 한 음씩 세 번 내려간다.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: hv(0), stem: 'up' }, { notes: hv(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: hv(2), stem: 'up' }, { notes: hv(3), stem: 'down' }] }],
        time: '2/2', under: M.HSEQ_RN, play: true, bpm: 88, label: `하행 5도 시퀀스: ${M.HSEQ_RN.join(' ')}` })}
      <p>근음: ${M.HSEQ.map(c => sh(M.rootOf(c))).join(' → ')}. 처음 두 화음의 패턴이 성부까지 그대로 한 음 낮게 매번 반복된다.</p>
      <p>시퀀스 안에서는 패턴이 일부 일반적 습관보다 우선한다. 여기서는 vii°가 기본 위치에 놓이고, 엄격한 배치에서는 근음, 곧 이끈음을 중복한다. 시퀀스의 논리가 귀를 이끌므로 둘 다 허용된다.</p>
      <p>다른 화성 시퀀스는 패턴을 한 음 위로(예를 들어 기본 위치와 제1전위를 번갈아 쓰는 상행 5–6) 또는 3도 아래로 옮긴다. 한 음 높거나 낮게 계속 다시 시작하는 짧은 화음 패턴을 들어 보자. 소프라노가 동시에 선율 시퀀스를 만드는 경우가 많다.</p>`,
    cam: { target: [ST.hseq + 0.6, 1.2, 0], az: -3, el: 6, dist: 56 }, lit: 'hseq', look: {}, scene: 'hseq',
    fig: "하행 5도",
  },
];

const nfacts = k => () => { const n = n0(k); return [['note', T.show(n.n)], ['against', `${n.chord} (${M.chordTones(n.chord).map(sh).join(' ')})`], ['approached', M.moveWord(n.in)], ['left', M.moveWord(n.out)], ['beat', n.accented ? "박 위(강박)" : "박과 박 사이(약박)"], ...n.fig ? [['figures', n.fig]] : []]; };
export const PLATES = {
  open: { text: "화음 구성음으로 이루어진 선율을 꾸민 것: 빨간색 음은 각각 자기에게 속하지 않는 화음과 함께 울리며, 들어오고 나가는 방식으로 이름이 붙는다.", facts: () => M.OPEN.ncts.map(n => [T.show(n.n), `${n.name}${n.fig ? ` ${n.fig}` : ''}, ${how(n)}`]) },
  pt: { text: "경과음은 두 화음 구성음 사이의 3도를 채운다. 순차로 들어와 같은 방향으로 계속 나아간다. 박과 박 사이에서는 약박이다.", facts: nfacts('pt') },
  apt: { text: "강박 경과음은 박 위에 놓여, 새 화음과 함께 울린 뒤 그 화음 속으로 진행한다.", facts: nfacts('apt') },
  nt: { text: "보조음은 화음 구성음에서 한 음 벗어났다가 곧바로 되돌아온다. 위(윗보조음)나 아래(아랫보조음)에 있다.", facts: () => M.G.nt.ncts.map(n => [n.name, `${T.show(n.n)}, ${how(n)}`]) },
  app: { text: "앞꾸밈음은 강박에서 불협음으로 도약해 들어와 순차로 해결되며, 보통 반대 방향이다.", facts: nfacts('app') },
  et: { text: "이탈음은 약박에서 화음 구성음으로부터 순차로 벗어난 뒤 반대 방향으로 도약해 다음 화음으로 간다.", facts: nfacts('et') },
  sus: { text: "계류음: 화음 구성음으로 준비되고, 베이스가 바뀌는 동안 유지되어(이제 불협음) 순차 하행으로 해결된다.", facts: nfacts('sus') },
  ant: { text: "앞당김음은 다음 화음의 음을 일찍 울린다. 화음이 도착하면 그 음이 반복된다.", facts: nfacts('ant') },
  ped: { text: "지속음: 바뀌는 화성 아래에서 한 음이 유지된다. 위의 일부 화음에는 속하고 다른 화음과는 부딪친다.", facts: () => [['held', T.show(M.PEDAL.n)], ["위의 화음", M.G.ped.rn.map(([, r]) => r).join(' – ')], ["불협을 이루는 대상", M.PEDAL.against.join(', ')]] },
  ret: { text: "지연음은 상행 해결하는 계류음이다. 여기서는 이끈음이 으뜸화음까지 유지된다.", facts: nfacts('ret') },
  bassline: { text: "8분음표 경과음으로 활기를 더한 4분음표. 1마디에서는 길게 늘인 소프라노 아래, 2마디에서는 성부 교환.", facts: () => [["베이스 경과음", M.BASSLINE.loN.map(n => T.show(n.n)).join(', ')], ["소프라노 경과음", M.BASSLINE.upN.map(n => T.show(n.n)).join(', ')], ['all', "약박, 순차–순차"]] },
  susstaff: { text: "계류음은 베이스를 기준으로 잰다. 숫자는 베이스 위의 음정이며 겹음정은 줄여서 쓴다(9–8의 9는 예외).", facts: () => [["위 보표", 'treble'], ["아래 보표", 'bass']] },
  suspension: { text: "준비(협화음), 계류(유지된 음, 새 베이스에 대해 이제 불협음), 해결(한 음 하행). 그림에서 네 종류가 차례로 돈다.", facts: s => { const a = M.susAt(s); return [['type', a.T.fig], ['now', M.PHASE[a.ph]], ['figures', a.T.figs.join(', ')], ["유지되는 성부", a.T.held === 'up' ? 'upper' : 'bass']]; } },
  chain: { text: "계류음의 연쇄: 각 해결음이 유지되어 다음 준비가 되며, 순차 하행하는 베이스 위에서 이어진다.", facts: () => M.CHAIN.ncts.map(n => [T.show(n.n), `${n.fig} over ${n.chord}`]) },
  motive: { text: "동기: 되풀이되고 발전되는 짧은 아이디어. 두 음 상행한 뒤 6도 도약 하행한다.", facts: () => [['notes', M.voice(M.MOTIVE).map(e => T.show(e.notes[0])).join(' ')], ['rhythm', "8분음표, 8분음표, 4분음표, 4분음표"]] },
  transformed: { text: "변형된 동기. 각 음이 동기에서의 위치에서 방법이 정하는 위치로 미끄러진다.", facts: s => { const a = M.motiveAt(s, false); return [['procedure', a.x.name], ["바뀌는 것", a.x.what], ['notes', a.x.ns.map(x => T.show(x.n)).join(' ')]]; } },
  mseq: { text: "선율 시퀀스: 부분, 그다음 한 음 낮게 같은 것, 그다음 다시.", facts: s => { const a = M.seqAt(s); return [['statement', a.k < M.SEQ.length ? `${a.k + 1} of ${M.SEQ.length}` : 'cadence'], ['interval', "매번 한 음씩 내려간다"]]; } },
  statements: { text: "한 부분의 세 번의 제시, 각각 온음계로 한 음씩 낮다.", facts: () => M.SEQ.map((s, k) => [`statement ${k + 1}`, M.voice(s).map(e => sh(e.notes[0])).join(' ')]) },
  hseq: { text: "하행 5도 시퀀스: I–IV 쌍과 한 음씩 내려가는 그 조옮김.", facts: s => { const a = M.hseqAt(s), k = Math.min(a.k, M.HSEQ.length - 1); return [['chord', M.HSEQ_RN[k]], ['root', sh(M.rootOf(M.HSEQ[k]))], ['pair', `4개 중 ${Math.floor(k / 2) + 1}개`]]; } },
  roots: { text: "근음이 번갈아 5도 내려가고 4도 올라가므로 모든 화음의 근음은 다음 화음의 근음보다 5도 위이다.", facts: () => [['roots', M.HSEQ.map(c => sh(M.rootOf(c))).join(' ')]] },
};
