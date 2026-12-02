// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals, keys and rhythms come from model.js (and ../theory.js); every score is drawn by ../score.js
// and plays. Melodies are our own unless named.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const degs = ns => ns.map(deg).join(', ');
const q = (ns, d = 'q') => ns.map(n => n + d).join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const kn = k => T.keyName(k);
const ws = ns => M.steps(ns).map(x => x === 1 ? 'H' : x === 2 ? 'W' : 'W+H');
const nat = T.scale(M.MINOR_TONIC, 'natural'), harm = T.scale(M.MINOR_TONIC, 'harmonic'), mel = T.scale(M.MINOR_TONIC, 'melodic');
const dMaj = T.scale('D4', 'major');
const lowered = dMaj.map((n, i) => n !== nat[i] ? i + 1 : 0).filter(Boolean);       // 3, 6, 7
const IV = M.IVL_SHOW;
const ivRow = v => [`${sh(M.IVL_LOW)}–${sh(v.hi)}`, `<b>${v.iv}</b>`, M.longIv(v.iv), `${M.letters(M.IVL_LOW, v.hi)}`, `${M.halfSteps(M.IVL_LOW, v.hi)}`];
const cl = M.TRANSPOSERS[0];

export const PAGES = [
  {
    kicker: "2장", title: "음악의 기초 II", sub: "단조, 음정, 선율, 음색, 텍스처, 리듬 기법",
    body: `
      <p class="lede">1장에서는 온음과 반음으로 장음계를 만들었다. 이 장에서는 단조를 더하고, 두 음높이 사이의 거리를 정확하게 재며, 이어서 음악이 어떻게 만들어지는지 듣는다. 선율, 악기, 겹겹의 층, 그리고 박자에 맞서는 리듬이다.</p>
      <p>그림은 D 단조의 짧은 선율을 연주한다. 한 음에서 다음 음으로의 움직임은 모두 <b>음정</b>이며, 크기와 종류로 이름이 붙는다. ${M.OPEN_IV.slice(0, 3).map(iv => `${iv} (${M.longIv(iv)})`).join(', ')} 등이다.</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, time: '4/4', notes: `${q(M.OPEN_MEL.slice(0, 4))} | ${q(M.OPEN_MEL.slice(4, 8))} | ${M.OPEN_MEL[8]}h ${M.OPEN_MEL[9]}h`, over: ['', ...M.OPEN_IV], play: true, bpm: 96, label: "음 사이마다 음정을 위에 적은 D 단조 선율" })}
      <p>이 장에서는 단음계와 단조, 조들의 관계, 그 밖의 음계, 음정과 그 전위, 이조 악기, 음색, 선율, 텍스처, 그리고 당김음과 헤미올라 같은 리듬 기법을 다룬다. 시험은 이 모든 것을 읽는 것은 물론 듣고 알아내도록 요구하므로 모든 예시가 소리가 난다.</p>`,
    cam: { target: [ST.open + 0.4, 2.2, 0], az: -6, el: 16, dist: 56 }, lit: 'omel', look: {}, scene: 'open',
    fig: "음정 하나하나로 본 선율",
  },
  {
    kicker: '2.1', title: "자연 단음계", sub: "온 반 온 온 반 온 온. 단조의 조표",
    body: `
      <p class="lede">단음계는 으뜸음에서 옥타브까지 여덟 음이며, 장음계처럼 음이름을 한 번씩 쓰지만 음 사이의 간격 패턴이 다르다. 기본형이 <b>자연 단음계</b>이다.</p>
      ${tex(ws(nat).join('\\;'))}
      <p>반음은 ${deg(2)}와(과) ${deg(3)} 사이, 그리고 ${deg(5)}와(과) ${deg(6)} 사이에 있다. 같은 으뜸음의 장음계와 비교하면 자연 단음계는 ${degs(lowered)}을(를) 반음 낮춘다. D 장조에는 ${dMaj.map(sh).join(' ')}이(가) 있고 D 단조에는 ${nat.map(sh).join(' ')}이(가) 있다.</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(nat), under: nat.map((_, i) => `${i % 7 + 1}`), play: true, bpm: 120, label: "D 자연 단음계, 조표에 플랫 하나" })}
      <p>음계의 도수는 이름(으뜸음, 위으뜸음, 가온음 …)을 그대로 유지하지만 한 가지가 바뀐다. 자연 단음계에서 ${deg(7)}은(는) 으뜸음의 온음 아래에 있으므로 이끈음이 아니라 <b>서브토닉</b>이다.</p>
      <p>단조는 각각 자연 단음계에 필요한 조표를 쓴다. D 단조는 ${M.sigText('d')}(B♭), C 단조는 ${M.sigText('c')}, E 단조는 ${M.sigText('e')}이다. 낮춘 ${deg(3)}이(가) 만드는 차이를 들어 보자.</p>
      ${listen(`${q(dMaj.slice(0, 5))} D4h`, { bpm: 110, text: "D 장조: 1 2 3 4 5 1" })} ${listen(`${q(nat.slice(0, 5))} D4h`, { bpm: 110, text: "D 단조: 1 2 3 4 5 1" })}`,
    cam: { target: [ST.minor, 1.8, 0], az: -4, el: 16, dist: 66 }, lit: 'mscale', look: {}, scene: 'minor',
    fig: "D 단조의 세 가지 형태",
  },
  {
    kicker: '2.1', title: "화성 단음계와 가락 단음계", sub: "이끈음을 위해 7̂를 올리고, 6̂와 7̂를 올린다",
    body: `
      <p class="lede">단조의 음악은 흔히 장음계의 이끈음을 빌려 온다. 자연 단음계의 변형 두 가지가 이를 하며, 선율은 세 가지 형태를 모두 사용한다.</p>
      <ul>
        <li><b>화성 단음계</b>는 ${deg(7)}을(를) 반음 올린다(D 단조에서 C를 C♯로). 올린 ${deg(7)}은(는) 이끈음이며 으뜸음 ${M.longIv(M.LT('harmonic'))} 아래에 있다. ${deg(6)}와(과) ${deg(7)} 사이에 <b>증2도</b>(B♭–C♯, 반음 ${M.halfSteps('Bb4', 'C#5')}개)가 생기며 이것이 이 음계 특유의 소리이다.</li>
        <li><b>가락 단음계</b>는 올라갈 때 ${deg(6)}와(과) ${deg(7)} 둘 다 올리고(B♮와 C♯) 증2도를 매끄럽게 한다. 내려올 때는 자연 단음계(C♮, B♭)로 돌아간다. 하행 선율에는 이끈음이 필요하지 않기 때문이다.</li>
      </ul>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(harm), under: ws(harm).concat('').map((w, i) => i ? ws(harm)[i - 1] : ''), play: true, bpm: 120, label: "D 화성 단음계와 그 음정. B 플랫과 C 샤프 사이에 증2도" })}
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(M.formNotes('melodic')), play: true, bpm: 132, label: "D 가락 단음계: 올라갈 때는 B 제자리표와 C 샤프, 내려올 때는 C 제자리표와 B 플랫" })}
      <p>올린 음은 악보에 임시표로 적으며 조표는 자연 단음계의 것 그대로이다. 그림은 D 단조를 각 형태로 올라가고 내려가며 연주하고, 올린 음은 파란색이다.</p>
      ${tbl(['form', 'up', 'down'], [['natural', T.scale(M.MINOR_TONIC, 'natural').map(sh).join(' '), "같다"], ['harmonic', harm.map(sh).join(' '), "같다"], ['melodic', mel.map(sh).join(' '), nat.slice().reverse().map(sh).join(' ')]])}`,
    cam: { target: [ST.minor + 0.6, 1.2, 0.6], az: 6, el: 24, dist: 58 }, lit: 'mkb', look: {}, scene: 'minor',
    fig: "자연, 화성, 가락",
  },
  {
    kicker: '2.2', title: "나란한조", sub: "조표 하나, 장조와 단조",
    body: `
      <p class="lede">모든 조표는 두 조에 쓰인다. 장조와 그 <b>나란한 단조</b>이다. 일곱 음이 모두 같지만 으뜸음이 다르다. D 장조와 B 단조는 둘 다 샤프가 두 개이며, 으뜸음은 D와 B이다.</p>
      <p>나란한 단조의 으뜸음은 장음계의 ${deg(6)}이며, 장조의 으뜸음보다 단3도 아래이다. 그림은 G 장조와 E 단조를 차례로 연주한다. 같은 일곱 음, 샤프 하나이지만 으뜸음이 다르다.</p>
      ${score({ clef: 'treble', key: M.REL_MAJOR, time: '4/4', notes: "G4q B4q D5q B4q | C5q A4q F#4q A4q | G4h. rq", play: true, bpm: 100, label: "G 장조의 악구: 샤프 하나, G로 끝난다" })}
      ${score({ clef: 'treble', key: M.REL_MINOR, time: '4/4', notes: "E4q G4q B4q G4q | A4q F#4q D#4q F#4q | E4h. rq", play: true, bpm: 100, label: "E 단조의 악구: 같은 샤프 하나, 올린 D 샤프, E로 끝난다" })}
      <p>그러므로 조표만으로는 조를 알 수 없다. 음악이 어디에서 안정되는지, 특히 처음과 끝의 음과 화음, 그리고 단조의 올린 ${deg(7)}을(를) 살펴보자. 샤프 하나의 곡에 D♯가 있으면 E 단조를 가리킨다.</p>
      ${tbl(['signature', ...[0, 1, 2, 3, 4].map(n => n ? `${n}♯` : 'none'), ...[1, 2, 3, 4].map(n => `${n}♭`)], [['major', ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.fromCount(n) + '4'))], ["나란한 단조", ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.key(T.fromCount(n, 'minor')).tonic + '4').toLowerCase())]])}
      <p>단조의 조표는 나란한 장조와 똑같이 적는다. C 단조는 플랫 세 개, F♯ 단조는 샤프 세 개이다.</p>
      ${score({ clef: 'bass', key: 'c', notes: q(T.keyScale('c', 'natural', 2).slice(0, 5)) + ' C3h', play: true, bpm: 110, label: "낮은음자리표의 C 단조: 플랫 세 개" })}
      <p>장조와 단조는 조의 두 <b>선법</b>이다. G 장조에서 G 단조로 가는 것은 <b>선법의 변화</b>이고, 나란한 단조로 가는 것은 조의 변화이다. 시험의 청음 부분에서는 음악이 장조에서 나란한 단조로 옮겨 가는지 물을 수 있지만 조의 이름을 대라고 하지는 않는다.</p>`,
    cam: { target: [ST.relative - 0.4, 1.4, 0], az: -4, el: 12, dist: 56 }, lit: 'rmin', look: {}, scene: 'relative',
    fig: "조표 하나, 조 둘",
  },
  {
    kicker: '2.3', title: "조의 관계", sub: "같은으뜸조, 가까운 조, 먼 조",
    body: `
      <p class="lede">음악이 새로운 조로 옮겨 갈 때, 새 조와 원래 조의 관계가 얼마나 멀리 온 것처럼 느껴지는지를 정한다. 조표가 그것을 알려 준다.</p>
      <ul>
        <li><b>같은으뜸조</b>는 으뜸음은 같고 조표는 다르다. D 장조(${M.sigText('D')})와 D 단조(${M.sigText('d')}).</li>
        <li><b>가까운 조</b>는 조표가 원래 조와 임시표 하나 이내로 다르다. D 장조의 경우 ${M.closeOf('D').map(kn).join(', ')}이다. 음악이 가장 자주 옮겨 가는 조들이다. 나란한조는 언제나 그 안에 든다.</li>
        <li><b>먼 조</b>는 임시표 하나를 넘게 다르다. 같은으뜸조는 언제나 먼 조이다. D 장조에서 D 단조는 임시표 세 개 차이이다.</li>
      </ul>
      <p>가까운 조를 찾는 두 번째 방법이 있다. 으뜸화음이 원래 조의 장3화음과 단3화음인 조들이다. D 장조에서는 ${M.CLOSE_DEG.map(c => `${deg(c.d)} (${kn(c.key)})`).join(', ')} 위의 조들이다.</p>
      ${tbl(["D 장조에서", 'signature', 'difference', 'relationship'], M.TARGETS.map(t => { const r = M.relation(M.HOME, t); return [kn(t), M.sigText(t), `${r.d}`, `${r.kind ? r.kind + ', ' : ''}${r.close ? 'closely' : 'distantly'} related`]; }))}
      <p>그림에서 장조는 조표 순서대로 위쪽에, 나란한 단조는 아래쪽에 늘어서며, D 장조는 파란색이고 음영 띠에는 D 장조에서 임시표 하나 이내인 조들이 모두 있다. 단조도 같은 방식으로 작동한다. A 단조의 가까운 조는 ${M.closeOf('a').map(kn).join(', ')}이다.</p>
      ${listen(`D4q F#4q A4q D5q A4q F#4q D4h ${q(['D4', 'F4', 'A4', 'D5', 'A4', 'F4'])} D4h`, { bpm: 120, text: "D 장조, 그다음 D 단조: 선법의 변화" })}`,
    cam: { target: [ST.related - 0.6, 0.0, 0], az: -2, el: 6, dist: 54 }, lit: 'rtiles', look: {}, scene: 'related',
    fig: "D 장조 주변의 조들",
  },
  {
    kicker: '2.4', title: "그 밖의 음계", sub: "반음계, 온음음계, 5음 음계",
    body: `
      <p class="lede">장조와 단조 외에도 세 가지 음계가 선율의 재료로 자주 쓰인다.</p>
      <ul>
        <li><b>반음계</b>는 열두 음높이를 모두 갖추며, 각각 다음 음과 반음 간격이다. 보통 올라갈 때는 샤프로, 내려올 때는 플랫으로 적는다.</li>
        <li><b>온음음계</b>는 여섯 음으로 이루어지며 각각 다음 음과 온음 간격이다. 반음이 없어서 으뜸음처럼 들리는 음이 없고, 음악이 떠다니는 것처럼 느껴진다.</li>
        <li><b>5음 음계</b>는 장음계나 단음계에서 뽑은 다섯 음높이를 쓴다. <b>장조 5음 음계</b>는 장음계의 ${degs([1, 2, 3, 5, 6])}이고, <b>단조 5음 음계</b>는 자연 단음계의 ${degs([1, 3, 4, 5, 7])}이다. 반음이 없어서 많은 민요의 음계가 된다. 피아노의 검은 건반도 그 하나이다: ${T.scale('Gb4', 'pentatonic').slice(0, 5).map(sh).join(' ')}.</li>
      </ul>
      ${M.OTHER.map(o => score({ clef: 'treble', notes: q(o.notes, 'e'), beam: false, play: true, bpm: 132, label: `C 위의 ${o.title.toLowerCase()} 음계` }) + `<p style="margin-top:-6px"><b>${o.title}</b> on C: ${o.notes.slice(0, -1).map(sh).join(' ')} (${ws(o.notes).join(' ')})</p>`).join('')}`,
    cam: { target: [ST.scales - 0.2, 1.8, 0], az: -4, el: 16, dist: 50 }, lit: 'oscale', look: {}, scene: 'scales',
    fig: "C 위의 음계 네 가지 더",
  },
  {
    kicker: '2.5', title: "음정의 크기와 종류", sub: "음이름을 세고, 반음을 센다",
    body: `
      <p class="lede"><b>음정</b>은 두 음높이 사이의 거리이며, <b>크기</b>(2도, 3도, 5도 …)와 <b>종류</b>(완전, 장, 단, 증, 감)로 이름이 붙는다. 장2도, 감7도 등이다.</p>
      <p><b>크기</b>: 낮은 음에서 높은 음까지 음이름을 양 끝을 포함해 센다. C에서 E까지는 C, D, E이므로 임시표와 상관없이 3도이다. 그림에서 파란 점이 줄과 간을 센다.</p>
      <p><b>종류</b>: 반음을 센다. 1도, 4도, 5도, 8도는 <b>완전</b>음정이다. 2도, 3도, 6도, 7도는 <b>장</b>음정이거나 <b>단</b>음정(반음 작음)이다. 완전음정이나 장음정보다 반음 크면 <b>증</b>음정, 완전음정이나 단음정보다 반음 작으면 <b>감</b>음정이다.</p>
      ${tbl(['notes', 'interval', 'name', 'letters', "반음"], IV.map(ivRow))}
      <p>간단한 방법이 있다. 낮은 음 위의 장음계의 모든 음은 그 위의 장음정 또는 완전음정이다(C에서 ${T.scale('C4').slice(1).map(sh).join(', ')}까지: ${M.MAJOR_ABOVE.slice(1).join(', ')}). 높은 음을 그 음계와 비교하고 조정한다.</p>
      ${score({ clef: 'treble', notes: IV.map(v => `[${M.IVL_LOW} ${v.hi}]h`).join(' '), over: IV.map(v => v.iv), play: true, bpm: 100, label: "가온 C 위의 열세 가지 음정, 단2도부터 옥타브까지" })}
      <p>이름이 따로 있는 음정도 있다. <b>1도</b>(또는 프라임)는 같은 음높이의 두 음이고, <b>트라이톤</b>은 반음 6개로 이루어진 증4도 또는 감5도이다. 이 둘은 <b>이명동음</b>(enharmonic) 관계이다. 소리는 같지만 적는 방법이 다르다. D에서 G♯까지는 ${M.longIv(M.ivName('D4', 'G#4'))}이고 D에서 A♭까지는 ${M.longIv(M.ivName('D4', 'Ab4'))}이다.</p>`,
    cam: { target: [ST.ivl - 0.4, 1.2, 0], az: -4, el: 14, dist: 46 }, lit: 'istaff', look: {}, scene: 'ivl',
    fig: "C 위의 크기와 종류",
  },
  {
    kicker: '2.5', title: "화성적 음정과 가락적 음정, 협화", sub: "함께 또는 차례로, 순차와 도약, 안정과 불안정",
    body: `
      <p class="lede"><b>화성적 음정</b>은 두 음을 함께 울리고 <b>가락적 음정</b>은 한 음 뒤에 다른 음을 울린다.</p>
      ${score({ clef: 'treble', notes: "C4h E4h [C4 E4]w", under: ['melodic', '', 'harmonic'], play: true, bpm: 80, label: "장3도, 가락적으로 그다음 화성적으로" })}
      <p>가락적 음정에는 두 종류가 있다. <b>순차</b>는 다음 음이름으로 움직이고(C에서 D) <b>도약</b>은 그보다 큰 모든 움직임이다(C에서 E).</p>
      <p><b>협화</b>음정은 안정적이다. 움직이려는 자연스러운 경향이 없다. <b>불협화</b>음정은 불안정하며 더 안정된 소리로 움직이려, 곧 <b>해결</b>하려 한다.</p>
      ${tbl(['', 'intervals'], [["완전협화음정", "1도, 완전5도, 옥타브"], ["불완전협화음정", "장3도와 단3도, 장6도와 단6도"], ['dissonances', "2도, 7도, 증음정과 감음정(트라이톤)"], ['depends', "완전4도: 베이스 위에서는 불협화, 위 성부끼리는 협화"]])}
      <p>트라이톤은 불협화음의 끌림을 보여 준다. 그림에서 감5도(${M.RESOLVE[0].from.map(sh).join('–')})는 각 음이 반음씩 <b>안쪽</b>으로 움직여 3도(${M.RESOLVE[0].to.map(sh).join('–')})로 해결되고, 그 전위인 증4도(${M.RESOLVE[1].from.map(sh).join('–')})는 <b>바깥쪽</b>으로 해결되어 6도(${M.RESOLVE[1].to.map(sh).join('–')})가 된다.</p>
      ${score({ clef: 'treble', notes: M.RESOLVE.flatMap(r => [`[${r.from.join(' ')}]h!`, `[${r.to.join(' ')}]h~`]).join(' '), under: M.RESOLVE.flatMap(r => [M.ivName(...r.from), M.ivName(...r.to)]), play: true, bpm: 60, label: "안쪽으로 장3도에 해결되는 감5도와 바깥쪽으로 단6도에 해결되는 증4도" })}`,
    cam: { target: [ST.conso, 1.0, 0], az: -4, el: 14, dist: 52 }, lit: 'cdis', look: {}, scene: 'conso',
    fig: "트라이톤의 해결",
  },
  {
    kicker: '2.6', title: "음정의 전위와 겹음정", sub: "합이 9가 되는 크기, 옥타브를 넘는 음정",
    body: `
      <p class="lede">음정을 <b>전위</b>시키려면 낮은 음을 한 옥타브 올린다(또는 높은 음을 한 옥타브 내린다). 음정과 그 전위를 합치면 완전 옥타브가 된다.</p>
      <ul>
        <li>크기의 합은 언제나 <b>9</b>이다. 2도는 7도로, 3도는 6도로, 4도는 5도로 전위된다.</li>
        <li>종류는 서로 바뀐다. ${M.INV_RULES.map(([a, b]) => a === b ? `<b>${a}</b>은(는) ${b} 그대로` : `<b>${a}</b>은(는) ${b}(이)가 된다`).join(', ')}.</li>
      </ul>
      ${tbl(['interval', 'inversion', 'sizes'], M.INV_STAGES.filter(g => g.kind === 'invert').map(g => [`${sh(g.lo)}–${sh(g.hi)}: ${M.longIv(g.iv)}`, `${sh(g.hi)}–${sh(g.lo)}: ${M.longIv(g.inv)}`, `${T.ivl(g.iv).size} + ${T.ivl(g.inv).size} = 9`]))}
      ${score({ clef: 'treble', notes: M.INV_STAGES.filter(g => g.kind === 'invert').map(g => `[${g.lo} ${g.hi}]h [${g.hi} ${T.transpose(g.lo, 'P8')}]h`).join(' | '), over: M.INV_STAGES.filter(g => g.kind === 'invert').flatMap(g => [g.iv, g.inv]), play: true, bpm: 80, label: "가온 C 위의 음정 네 가지와 그 전위" })}
      <p>전위는 큰 음정의 이름을 빨리 붙이는 방법이다. C에서 A까지는 세기 어렵지만 그 전위인 A에서 C까지는 단3도이므로 C–A는 장6도이다.</p>
      <p>옥타브 이내의 음정은 <b>단순</b>음정이다. 옥타브를 더하면 <b>겹</b>음정이 되며, 크기는 7이 커지고 종류는 그대로이다. 장3도에 옥타브를 더하면 <b>${M.longIv(M.INV_STAGES[4].inv)}</b>, 완전5도에 옥타브를 더하면 ${M.longIv(T.interval('C4', 'G5').name)}, 장2도에 옥타브를 더하면 ${M.longIv(T.interval('C4', 'D5').name)}이다. 겹음정은 단순음정과 같은 음높이 종류를 다른 옥타브에 담고 있으므로 둘은 비슷하게 들린다.</p>
      ${score({ clef: 'treble', notes: `[${M.COMPOUND.lo} ${M.COMPOUND.hi}]h [${M.COMPOUND.lo} ${T.transpose(M.COMPOUND.hi, 'P8')}]h`, over: [M.INV_STAGES[4].iv, M.INV_STAGES[4].inv], play: true, bpm: 70, label: "가온 C 위의 장3도와 장10도" })}`,
    cam: { target: [ST.invert, 3.6, 0], az: -3, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invert',
    fig: "한 옥타브 위로",
  },
  {
    kicker: '2.7', title: "이조 악기", sub: "기보된 음높이와 실제 울리는(콘서트) 음높이",
    body: `
      <p class="lede"><b>이조 악기</b>는 파트에 적힌 음과 다른 음높이를 울린다. 밴드와 오케스트라의 악보에는 이조 악기가 여럿 있는 경우가 많으므로, 화성을 분석하기 전에 그 음들을 <b>콘서트 피치</b>로 바꿔야 한다.</p>
      <p>${cl.name.replace('Clarinet', 'clarinet')}은(는) 적힌 음보다 ${M.longIv(cl.iv)} 아래의 음을 울린다. 기보 ${T.show(M.WRITTEN)}은(는) ${T.show(cl.sounds)}(으)로 울린다. 콘서트 피치를 알려면 적힌 음을 이조 음정만큼 내리고, 콘서트 피치에서 파트를 쓰려면 각 음을 올린다. 조표도 함께 바뀐다.</p>
      ${tbl(['instrument', 'sounds', "기보된 C5는 다음으로 울린다"], [...M.TRANSPOSERS.map(t => [`${t.name}(또는 ${t.also})`, `${M.longIv(t.iv)} 아래`, T.show(t.sounds)])])}
      <p>악기의 이름은 그 악기에서 기보된 C의 콘서트 피치이다. 일부 악기는 옥타브로만 이조한다. 기보와 비교하면 다음과 같다: ${M.OCTAVE_T.slice(0, 3).map(([i, d]) => `${i} sounds ${d}`).join(', ')}.</p>
      <p>이 콘서트 피치의 C 장조 선율을 연주하는 B♭ 클라리넷은 장2도 위, ${kn(T.name(M.toWrite('C4', cl.iv)))}(으)로 읽는다.</p>
      ${score({ clef: 'treble', key: 'C', time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, timbre: 'clarinet', label: "C 장조의 콘서트 피치 선율" })}
      ${score({ clef: 'treble', key: T.name(M.toWrite('C4', cl.iv)), time: '4/4', notes: M.transTokens(M.MT_TUNE, cl.iv), label: "같은 선율을 B 플랫 클라리넷용으로 장2도 위, D 장조로 적은 것" })}
      ${listen(M.MT_TUNE, { bpm: 110, timbre: 'clarinet', text: "실제 울리는 클라리넷 파트" })}
      <p>기보된 파트와 콘서트 피치의 선율은 같은 소리가 난다. 시험에서는 이조 음정이 항상 주어지므로(예: “B♭ 클라리넷, 기보 음높이보다 장2도 아래로 울림”) 외울 필요 없이 적용하기만 하면 된다. 다만 콘트라베이스처럼 옥타브로 이조하는 악기는 표시되지 않을 수 있다.</p>`,
    cam: { target: [ST.transpose, 1.6, 0], az: -3, el: 12, dist: 58 }, lit: 'tsound', look: {}, scene: 'transpose',
    fig: "기보된 C, 세 가지 소리",
  },
  {
    kicker: '2.8', title: "음색", sub: "소리의 빛깔, 악기군과 앙상블",
    body: `
      <p class="lede"><b>음색</b>은 같은 음높이에서 플루트와 트럼펫이 다르게 들리게 하는 성질이다. 활로 켜는 현, 떨리는 리드, 진동하는 입술, 두드리는 현처럼 소리가 만들어지는 방식에서 나온다.</p>
      <p>음높이가 있는 모든 소리는 기본음과 더 높은 <b>부분음</b>의 혼합이며, 이 혼합과 소리가 시작되고 사라지는 방식이 음색을 만든다. 그림은 이 책의 신시사이저가 여섯 가지 음색에 쓰는 방식을 보여 준다. 이는 녹음이 아니라 <b>합성한 근사치</b>이며, 음색이 다르다는 것을 알 수 있을 만큼은 가깝지만 실제 오케스트라의 소리는 아니다.</p>
      <p>${M.TIMBRES.map(tb => listen(M.TIMBRE_TUNE, { bpm: 96, timbre: tb.key, text: tb.name })).join(' ')}</p>
      ${tbl(['family', 'members'], M.FAMILIES.map(([f, m]) => [f, m]))}
      <p><b>관악기</b>는 목관악기와 금관악기를 합친 것이다. <b>리듬 섹션</b>(재즈 앙상블의 중심)은 피아노나 기타 같은 화성 악기, 베이스 악기(보통 콘트라베이스), 그리고 대개 드럼 세트이다. 바로크의 <b>바소 콘티누오</b>에서는 화성 악기(흔히 하프시코드)와 베이스 악기(첼로 등)가 소리의 중심을 이룬다. 목소리도 음색이 있다. 높은 쪽에서 낮은 쪽으로 소프라노, 알토, 테너, 베이스이다.</p>
      <p>표준적인 <b>연주 편성</b>으로는 현악 오케스트라, 현악 사중주(바이올린 둘, 비올라, 첼로), SATB 합창, 금관 오중주, 재즈 트리오, 피아노 독주가 있다.</p>
      <p>음색은 악기 음역 가운데 쓰이는 부분인 <b>음구</b>(register)에 따라서도 바뀐다. 가장 편안한 음구는 <b>테시투라</b>이며, 작곡가는 효과를 위해 극단까지 가기도 한다.</p>
      ${listen(M.transTokens(M.TIMBRE_TUNE, '-P8'), { bpm: 96, timbre: 'clarinet', text: "클라리넷, 낮은 음구" })} ${listen(M.TIMBRE_TUNE, { bpm: 96, timbre: 'clarinet', text: "클라리넷, 가운데 음구" })}`,
    cam: { target: [ST.timbre, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'tclarinet', look: {}, scene: 'timbre',
    fig: "여섯 가지 음색을 부분음 하나하나로",
  },
  {
    kicker: '2.9', title: "선율의 특징", sub: "윤곽, 순차 진행과 도약 진행, 음구와 음역, 동기, 가사 붙이기",
    body: `
      <p class="lede"><b>선율</b>은 음높이와 리듬을 합친 것으로, 시간 속의 음높이의 연속이 음악적 진술을 이룬다. 선율은 음계와 선법에서 나오며 대개 동기와 악구로 만들어진다.</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: M.MELODY.split(' | ').slice(0, 4).join(' | '), label: "G 장조의 우리가 지은 선율, 1마디에서 4마디" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, notes: M.MELODY.split(' | ').slice(4).join(' | '), play: true, bpm: 110, label: "5마디에서 7마디. 재생하면 선율 전체가 울린다" }).replace(/data-play="[^"]*"/, `data-play="${M.MELODY}"`)}
      <ul>
        <li><b>윤곽</b>은 모양, 곧 음높이의 오르내림이다. 이 선율은 3마디에서 최고점 ${T.show(M.MEL_HI)}까지 올라간 뒤 다시 내려온다.</li>
        <li><b>순차 진행</b>은 한 음씩 움직이고 <b>도약 진행</b>은 도약으로 움직인다. 이 선율은 대부분 순차 진행이며 순차 ${M.STEPS_N}개와 도약 ${M.LEAPS_N}개(그림에서 파란색과 빨간색)로 이루어져 있다.</li>
        <li><b>음구</b>는 선율 또는 그 일부가 얼마나 높거나 낮은가이고, <b>음역</b>은 가장 낮은 음에서 가장 높은 음까지의 범위이다. 여기서는 ${T.show(M.MEL_LO)}에서 ${T.show(M.MEL_HI)}까지, ${M.longIv(M.MEL_RANGE)}이다.</li>
        <li><b>동기</b>는 되풀이되고 발전되는 짧은 아이디어이다. 1마디(${M.MOTIVE.map(sh).join(' ')})가 3마디에서 4도 높게(${M.MOTIVE_UP.map(sh).join(' ')}) 돌아오고 5마디에서 다시 나온다. 동기는 음높이만, 리듬만, 또는 둘 다 발전시킬 수 있다.</li>
      </ul>
      <p>성악에서는 가사를 선율에 붙인다. 음절마다 음 하나이면 <b>음절적</b>이고, 한 음절에 여러 음이 놓이면 <b>멜리스마적</b>이며 이런 구절을 <b>멜리스마</b>라고 한다.</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4q A4q B4q G4q | D5h B4h", under: ["노래", 'we', 'a', 'new', 'song', 'now'], play: true, bpm: 100, label: "음절적: 음절마다 음 하나" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4e A4e B4e C5e D5e C5e B4e A4e | B4h G4h", under: ['Glo—', '', '', '', '', '', '', '', 'ri-', 'a'], play: true, bpm: 100, label: "멜리스마적: Glo 음절에 음 여덟 개" })}`,
    cam: { target: [ST.melody + 1.0, 0.6, 0], az: -3, el: 4, dist: 62 }, lit: 'mel', look: {}, scene: 'melody',
    fig: "윤곽, 순차와 도약",
  },
  {
    kicker: '2.10', title: "선율의 조옮김", sub: "같은 곡조를 새 음높이에서",
    body: `
      <p class="lede">선율을 <b>조옮김</b>한다는 것은 음정과 리듬을 유지한 채 새 음높이로 옮기는 것이다. 같은 곡조가 더 높거나 낮고, 대개 새 조에 있다.</p>
      <p>온음 하나(장2도) 위로 조옮김한 C 장조 선율은 D 장조이다.</p>
      ${score({ clef: 'treble', key: M.MT_KEY, time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, label: "C 장조의 선율" })}
      ${score({ clef: 'treble', key: M.MT_KEY2, time: '4/4', notes: M.MT_UP, play: true, bpm: 110, label: "같은 선율을 장2도 위로 D 장조로 조옮김한 것" })}
      <p>이웃한 음 사이의 음정은 모두 그대로이므로(${M.MT_IVS.join(', ')}) 곡조가 같다는 것을 알아볼 수 있다.</p>
      <p>확실한 방법은 다음과 같다.</p>
      <ol>
        <li>새 조표를 적는다(C에서 장2도 위: ${kn(M.MT_KEY2)}, ${M.sigText(M.MT_KEY2)}).</li>
        <li>모든 음을 같은 수의 음이름만큼 옮긴다(2도: 음이름 하나 위로). 리듬은 그대로 둔다.</li>
        <li>임시표를 확인한다. 원곡에서 올린 음은 복사본에서도 올린다. C의 ${sh('F#4')}은(는) D에서 ${sh(T.transpose('F#4', M.MT_IV))}이(가) 된다.</li>
      </ol>
      <p>같은 선율을 단3도 아래로 옮기면 ${kn(T.name(T.transpose('C4', '-m3')))}이다.</p>
      ${score({ clef: 'treble', key: T.name(T.transpose('C4', '-m3')), time: '4/4', notes: M.transTokens(M.MT_TUNE, '-m3'), play: true, bpm: 110, label: "선율을 단3도 아래로 A 장조로 조옮김한 것" })}`,
    cam: { target: [ST.mtrans + 0.6, 3.2, 0], az: -3, el: 8, dist: 54 }, lit: 'td', look: {}, scene: 'mtrans',
    fig: "온음 하나 위로",
  },
  {
    kicker: '2.11', title: "텍스처의 종류", sub: "모노포니, 호모포니, 폴리포니, 헤테로포니",
    body: `
      <p class="lede"><b>텍스처</b>는 음악의 여러 층이 하나의 소리로 합쳐지는 방식이다. 선율이 몇 개인지, 어떤 종류의 선율인지, 서로 어떻게 맞물리는지에 달려 있으며, 음색, 음의 밀도와 간격, 음이 차지하는 음역도 텍스처를 이룬다.</p>
      <ul>
        <li><b>모노포니</b>: 홀로 있거나 동음 또는 옥타브로 겹친 하나의 선율.</li>
        <li><b>호모포니</b>: 화음이 받쳐 주는 하나의 선율. <b>화음적 호모포니</b>에서는 찬송가처럼 모든 성부가 같은 리듬으로 움직이고, <b>반주가 있는 선율</b>에서는 화음이 곡조 아래에서 자기만의 패턴으로 움직인다.</li>
        <li><b>폴리포니</b>: 독립된 둘 이상의 선율이 동시에 진행한다. 선율들이 같은 아이디어를 차례로 이어받으면 <b>모방적</b>이고, 그렇지 않으면 <b>비모방적</b>이다. 폴리포니 음악을 작곡하는 일과 그로 생기는 텍스처가 <b>대위법</b>이다.</li>
        <li><b>헤테로포니</b>: 둘 이상의 연주자가 같은 선율의 변형을 동시에 연주하며, 그중 하나는 장식이 있을 수 있다.</li>
      </ul>
      <p>용어는 명사와 형용사로 쓰인다. 호모포니, 호모포닉한 악절. <b>카논</b>은 처음부터 끝까지 엄격한 모방이고, <b>콜 앤드 리스폰스</b>는 선창자의 악구와 무리의 대답이 번갈아 나온다.</p>
      ${M.TEXTURES.map(x => score({ staves: x.voices.length === 3 ? [{ clef: 'treble', voices: [{ notes: x.voices[0], stem: 'up' }, { notes: x.voices[1], stem: 'down' }] }, { clef: 'bass', voices: [{ notes: x.voices[2] }] }] : [{ clef: 'treble', voices: x.voices.map((v, i) => ({ notes: v, stem: x.voices.length > 1 ? (i ? 'down' : 'up') : 'auto' })) }], time: '4/4', play: true, bpm: 100, label: `${x.name}: ${x.sub}` }) + `<p style="margin-top:-6px"><b>${x.name}</b>: ${x.sub}</p>`).join('')}`,
    cam: { target: [ST.texture - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'xhomo', look: {}, scene: 'texture',
    fig: "곡조 하나, 텍스처 넷",
  },
  {
    kicker: '2.12', title: "텍스처 기법", sub: "알베르티 베이스, 워킹 베이스, 오스티나토, 모방 등",
    body: `
      <p class="lede">종류 외에도 텍스처는 그것을 만드는 기법으로 설명한다.</p>
      <ul>
        <li><b>알베르티 베이스</b>: 화음을 낮은 음, 높은 음, 가운데 음, 높은 음의 패턴으로 나누는 반주로, 고전파 건반 음악에 흔하다.</li>
        <li><b>워킹 베이스</b>: 꾸준하고 고른 음(보통 4분음표)으로 이루어진 베이스 선율로 대부분 순차이며, 재즈와 많은 바로크 음악의 전형이다.</li>
        <li><b>오스티나토</b>: 짧은 패턴을 계속 되풀이하는 것으로, 흔히 베이스에 있다.</li>
        <li><b>모방</b>: 한 성부가 다른 성부가 방금 제시한 아이디어를 반복한다. <b>카논</b>은 이를 끝까지 이어 간다. <b>대선율</b>은 주선율에 맞서는 두 번째 선율이다.</li>
        <li><b>중복</b>: 두 파트가 같은 선율을 동음이나 옥타브로 연주한다. <b>솔로</b>는 연주자 한 명, <b>솔리</b>는 한 섹션이 주목받는 집단으로 함께 연주하는 것, <b>투티</b>는 모두이다. <b>반주</b>는 선율을 받쳐 주는 재료이다.</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "알베르티 베이스: 선율 아래의 C G E G" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[1].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[1].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "지속되는 화음 아래의 4분음표 워킹 베이스" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[2].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[2].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "오스티나토: 한 마디짜리 베이스 음형을 두 번" })}
      <p>프랑스 민요 돌림노래인 <i>Frère Jacques</i>는 카논이다. 두 번째 성부가 한 마디 뒤에 같은 곡조로 들어온다.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "카논으로서의 Frère Jacques: 두 번째 성부가 한 마디 뒤, 한 옥타브 아래에서 들어온다" })}`,
    cam: { target: [ST.devices - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'dalb', look: {}, scene: 'devices',
    fig: "텍스처 기법 네 가지",
  },
  {
    kicker: '2.13', title: "당김음, 헤미올라, 폴리리듬", sub: "박자에 맞서는 리듬",
    body: `
      <p class="lede">일부 리듬 기법은 박자의 규칙성에 도전하여 음악에 활기를 준다.</p>
      <p><b>당김음</b>은 약박이나 박의 약한 부분에 강세를 둔다.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5e G4q> G4q> G4q> C5e | C5q G4e> G4q> G4e> C5q", play: true, bpm: 96, label: "당김음: 박에서 벗어난 곳에서 시작하는 강세 음" })}
      <p><b>헤미올라</b>는 리듬과 박자를 3 대 2의 비율로 배열한 모든 것이다. 두 박 길이에 같은 음 셋, 또는 세 박 길이에 둘이다. 흔히 다음과 같이 나타난다.</p>
      <ul>
        <li>3박자 두 마디가 강-약-약, 강-약-약 대신 강-약, 강-약, 강-약으로 강세를 받는 경우(3/4박자 두 마디에 걸친 2분음표 세 개: 그림의 둘째 줄). 흔히 종지 직전이다.</li>
        <li>겹 2박자(6/8박자) 마디가 단순 3박자(3/4박자)처럼 들리는 마디 옆에 놓이고 8분음표의 맥박은 그대로인 경우.</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q | C5h> A4q_ | A4q F4h> | G4h.", play: true, bpm: 100, label: "3/4박자 두 마디, 그다음 헤미올라: 두 마디에 걸친 2분음표 세 개" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e> G4e G4e C5e> G4e G4e | C5e> G4e C5e> G4e C5e> G4e", play: true, bpm: 180, label: "8분음표 여섯 개를 둘씩 셋으로 묶고, 그다음 셋씩 둘로 묶은 것" })}
      <p>차례로 연주하지 않고 함께 들으면 두 묶음은 <b>폴리리듬</b>(또는 <b>크로스 리듬</b>)을 이룬다. 서로에게서 나오지 않고 같은 박자에 뿌리를 두지 않는 둘 이상의 리듬이 동시에 진행한다. 3 대 2가 가장 흔하다.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: "C5q3 C5q3 C5q3 | C5q3 C5q3 C5q3" }] }, { clef: 'bass', voices: [{ notes: "C3q C3q | C3q C3q" }] }], time: '2/4', play: true, bpm: 72, label: "2 대 3: 4분음표 위의 4분 셋잇단음표" })}`,
    cam: { target: [ST.hemiola - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'hhem', look: {}, scene: 'hemiola',
    fig: "박자에 맞서는 강세",
  },
  {
    kicker: '2.13', title: "강세, 못갖춘마디, 늘임표, 불규칙한 리듬", sub: "길이 강세, 못갖춘마디, 늘임표, 빌려 온 나눔, 비대칭과 변화하는 박자",
    body: `
      <p class="lede">리듬이 느껴지는 방식을 만드는 기법이 셋 더 있다.</p>
      <ul>
        <li><b>길이 강세(아고긱 악센트)</b>는 음이 주변의 음보다 길다는 이유만으로 얻는 강조이다.</li>
        <li><b>못갖춘마디</b>(아나크루시스, 도입음)는 악구의 첫 강박 앞에 놓인 음 하나 또는 여럿이다.</li>
        <li>음이나 쉼표 위의 <b>늘임표</b>(𝄐)는 제 길이보다 길게 늘이라는 뜻이다.</li>
      </ul>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '3/4', notes: "D4q | G4q G4e A4e B4q | A4h. | B4e C5e D5h | G4h.^", play: true, bpm: 100, label: "한 박짜리 못갖춘마디로 시작하고, 긴 음이 길이 강세가 되며, 늘임표로 끝나는 선율" })}
      <p>박 자체도 불규칙하게 나누거나 묶을 수 있다.</p>
      <ul>
        <li><b>빌려 온 나눔</b>: 단순박자 안의 겹나눔, 곧 두 박 길이에 셋(<b>셋잇단음표</b>), 또는 겹박자 안의 단순 나눔, 곧 세 박 길이에 둘(<b>둘잇단음표</b>). 온박 전체를 빌릴 수도 있다. 4분음표 두 개의 길이에 4분 셋잇단음표 셋. 박을 다섯, 일곱 등으로 나누는 것은 <b>불규칙 나눔</b>이다.</li>
        <li><b>대칭 박자</b>에서는 강세가 모든 맥박 수준에서 규칙적으로 되풀이된다. <b>비대칭</b>(불규칙) 박자는 길이가 다른 박을 가지며, 5/8박자는 8분음표를 3 + 2 또는 2 + 3으로 묶는다.</li>
        <li>3/4박자 마디 뒤에 4/4박자 마디가 오는 것처럼 박자표가 자주 바뀌면 <b>변화하는</b>(혼합) 박자가 된다.</li>
      </ul>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e G4e C5e3 G4e3 G4e3 | C5e3 G4e3 G4e3 C5q", play: true, bpm: 72, label: "2/4박자에 빌려 온 셋잇단음표" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e G4e G4e C5e. G4e. | C5q. C5q.", play: true, bpm: 150, label: "6/8박자에 빌려 온 둘잇단음표: 8분음표 셋의 길이에 점8분음표 둘" })}
      ${score({ clef: 'treble', time: '5/8', notes: "C5e> G4e G4e C5e> G4e | C5e> G4e G4e C5e> G4e", beam: false, play: true, bpm: 200, label: "5/8박자, 셋 더하기 둘로 묶음" })}`,
    cam: { target: [ST.irregular - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'q58', look: {}, scene: 'irregular',
    fig: "불규칙한 박",
  },
];

export const PLATES = {
  okb: { text: "한 옥타브에 열두 건반: 모든 건반이 이웃과 반음 간격이므로 음정의 반음은 건반 하나하나 세어 알 수 있다.", facts: () => [["표시된 음역", "C4 to E5"], ["한 옥타브당 반음", '12']] },
  omel: { text: "화성 단음계의 올린 이끈음(C♯)을 쓴 우리가 지은 D 단조 선율.", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.OPEN_MEL[a.k]) : 'rest'], ['key', kn(M.MINOR_KEY)], ['signature', M.sigText(M.MINOR_KEY)]]; } },
  oiv: { text: "음정은 한 음에서 다음 음까지의 거리를 나타낸다. 크기는 음이름으로, 종류는 반음으로 정한다.", facts: s => { const a = M.openAt(s); return a.k > 0 ? [['from', T.show(M.OPEN_MEL[a.k - 1])], ['to', T.show(M.OPEN_MEL[a.k])], ['interval', M.longIv(M.OPEN_IV[a.k - 1])], ["반음", `${Math.abs(M.halfSteps(M.OPEN_MEL[a.k - 1], M.OPEN_MEL[a.k]))}`]] : [['intervals', M.OPEN_IV.join(' ')]]; } },
  mscale: { text: "세 가지 형태의 D 단조. 자연 단음계는 조표의 음을 그대로 쓰고, 화성 단음계는 7̂(C♯)를 올리며, 가락 단음계는 올라갈 때 6̂와 7̂(B♮, C♯)를 올리고 내려올 때는 자연 단음계이다.", facts: s => { const a = M.minorAt(s), f = M.MINOR_SHOW[a.f]; return [['form', M.FORMS[a.f]], ['note', a.k >= 0 ? T.show(f.notes[a.k]) : 'rest'], ["올라갈 때의 6̂와 7̂", M.sixSeven(M.FORMS[a.f]).map(sh).join(', ')], ["7̂에서 1̂로", M.longIv(M.LT(M.FORMS[a.f]))]]; } },
  mkb: { text: "화성 단음계와 가락 단음계의 올린 음은 파란색이다. B♮와 C♯. 올린 7̂는 으뜸음의 반음 아래에 있는 이끈음이다.", facts: () => [["자연 6̂, 7̂", M.sixSeven('natural').map(sh).join(', ')], ["올린 6̂, 7̂", M.sixSeven('melodic').map(sh).join(', ')], ["B♭에서 C♯까지", M.longIv(M.ivName('Bb4', 'C#5'))]] },
  rmaj: { text: "G 장조: 샤프 하나, F♯. 으뜸음은 G.", facts: () => [['scale', M.REL_SCALES[0].map(sh).join(' ')], ['signature', M.sigText(M.REL_MAJOR)]] },
  rmin: { text: "G 장조의 나란한 단조인 E 단조: 같은 샤프 하나, 으뜸음은 G의 단3도 아래인 E.", facts: () => [['scale', M.REL_SCALES[1].map(sh).join(' ')], ['signature', M.sigText(M.REL_MINOR)], ["G에서 E로 내려감", M.longIv(M.ivName('E4', 'G4'))]] },
  rkb: { text: "두 음계는 같은 일곱 건반을 쓰며, 음악이 쉬는 으뜸음만 다르다.", facts: s => { const a = M.relAt(s); return [['playing', kn(a.h ? M.REL_MINOR : M.REL_MAJOR)], ['note', a.k >= 0 ? T.show(M.REL_SCALES[a.h][a.k]) : 'rest']]; } },
  rband: { text: "D 장조와 조표가 임시표 하나 이내로 다른 모든 조(샤프 하나, 둘 또는 셋). D 장조의 악절이 가장 자주 옮겨 가는 조들이다.", facts: () => [["가까운 조", M.CLOSE.map(kn).join(', ')]] },
  rtiles: { text: "조표 순으로 놓인 조들: 위쪽에 장조, 아래쪽에 나란한 단조. 줄을 따라 가는 거리가 임시표 수의 거리이다.", facts: s => { const t = M.TARGETS[M.relatedAt(s).k], r = M.relation(M.HOME, t); return [['key', kn(t)], ['signature', M.sigText(t)], ["D 장조와의 거리", `${r.d} accidental${r.d === 1 ? '' : 's'}`], ['so', `${r.close ? 'closely' : 'distantly'} related${r.kind ? ` (${r.kind})` : ''}`]]; } },
  rhome: { text: "으뜸조인 D 장조: 샤프 둘. 같은으뜸조인 D 단조는 플랫 하나이고, 나란한 단조인 B 단조는 샤프 둘이다.", facts: () => [['signature', M.sigText(M.HOME)], ['relative', kn(T.relative(M.HOME))], ['parallel', kn(T.parallel(M.HOME))]] },
  oscale: { text: "반음계: 모든 반음. 온음음계: 모든 온음. 5음 음계: 장음계나 단음계에서 뽑은 음 다섯 개, 반음 없음.", facts: s => { const o = M.OTHER[M.scalesAt(s).k]; return [['scale', o.title], ['notes', `${o.notes.length - 1}`], ['steps', ws(o.notes).join(' ')]]; } },
  skb: { text: "한 옥타브, C에서 C까지: 반음 열두 개.", facts: () => [["반음", '12'], ["온음", '6']] },
  istaff: { text: "음정의 크기는 양 끝 음을 포함해 센 음이름의 수이다. 파란 점이 그것이다. 임시표는 크기를 바꾸지 않는다.", facts: s => { const v = IV[M.ivlAt(s).k]; return [['notes', `${T.show(M.IVL_LOW)}–${T.show(v.hi)}`], ['letters', `${M.letters(M.IVL_LOW, v.hi)}`], ['interval', M.longIv(v.iv)]]; } },
  ikb: { text: "종류는 반음에 달려 있다. 낮은 음에서 높은 음까지 건반을 센다.", facts: s => { const v = IV[M.ivlAt(s).k]; return [["반음", `${M.halfSteps(M.IVL_LOW, v.hi)}`], ['interval', v.iv]]; } },
  cdis: { text: "트라이톤(증4도 또는 감5도)은 불협화이다. 불안정하며 해결하려는 경향이 있다. 각 음이 반음씩 움직인다.", facts: () => M.RESOLVE.map(r => [`${r.from.map(sh).join('–')} (${M.ivName(...r.from)})`, `→ ${r.to.map(sh).join('–')} (${M.ivName(...r.to)})`]) },
  ccon: { text: "3도와 6도는 불완전협화음정이다. 움직일 필요가 없는 안정된 소리이다.", facts: () => [['consonant', M.CONSO.join(', ')]] },
  ckb: { text: "각 성부가 반음으로 해결한다. 감5도에서는 안쪽으로, 증4도에서는 바깥쪽으로.", facts: s => { const k = M.consoAt(s).k, d = M.RESOLVE.flatMap(r => [r.from, r.to])[k]; return [['now', d.map(sh).join('–')], ['interval', M.longIv(M.ivName(...d))]]; } },
  inv: { text: "전위: 낮은 음을 한 옥타브 올린다. 완전은 완전으로 남고, 장과 단이 서로 바뀌고, 증과 감이 서로 바뀌며, 크기의 합은 9이다. 겹음정: 옥타브를 더하면 크기에 7이 더해진다.", facts: s => { const g = M.INV_STAGES[M.invAt(s).k]; return [['interval', M.longIv(g.iv)], [g.kind === 'invert' ? 'inversion' : "더하기 옥타브", M.longIv(g.inv)], ["반음", `${T.interval(g.lo, g.hi).semis} → ${g.kind === 'invert' ? 12 - T.interval(g.lo, g.hi).semis : T.interval(g.lo, g.hi).semis + 12}`]]; } },
  twrit: { text: "파트는 기보된 음높이를 보여 준다. 연주자가 읽고 운지하는 음이다.", facts: () => [['written', T.show(M.WRITTEN)]] },
  tsound: { text: "콘서트 피치는 실제 울리는 음이다. 기보된 음을 악기의 이조만큼 내린 것이다.", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [['instrument', t.name], ['written', T.show(M.WRITTEN)], ['sounds', T.show(t.sounds)], ['transposition', `${M.longIv(t.iv)} lower`]]; } },
  tkb: { text: "기보된 조는 빨간색이고, 울리는 조는 파란색으로 이조만큼 그 아래에 있다.", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [["반음 아래", `${M.halfSteps(t.sounds, M.WRITTEN)}`]]; } },
  ...Object.fromEntries(M.TIMBRES.map(tb => ['t' + tb.key, { text: `이 책의 합성된 ${tb.name.toLowerCase()}: 다음 상대 세기를 가진 부분음 ${tb.p.length}개, ${tb.decay ? "빠른 어택 뒤에 감쇠, 두드린 현처럼" : "음이 이어지는 동안 최대 세기로 유지"}. 근사치이며 녹음이 아니다.`,
    facts: () => [['family', tb.family], ['partials', `${tb.p.length}`], ['strongest', `partial ${tb.p.indexOf(Math.max(...tb.p)) + 1}`], ['attack', `${(tb.a * 1000).toFixed(0)} ms`]] }])),
  mel: { text: "시간에 따른 음높이로 그린 선율: 윤곽. 파란 선은 순차(순차 진행), 빨간 선은 도약(도약 진행)이다.", facts: s => { const q = M.melodyAt(s), e = M.MEL.find(x => q >= x.t && q < x.t + x.d); return [['now', e ? T.show(e.n) : 'rest'], ['steps', `${M.STEPS_N}`], ['leaps', `${M.LEAPS_N}`], ['range', `${T.show(M.MEL_LO)}–${T.show(M.MEL_HI)}`]]; } },
  mrange: { text: "음역: 가장 낮은 음에서 가장 높은 음까지의 범위.", facts: () => [['lowest', T.show(M.MEL_LO)], ['highest', T.show(M.MEL_HI)], ['span', M.longIv(M.MEL_RANGE)]] },
  mmotive: { text: "동기(4도 도약 상행 뒤 순차 상행)가 제시되고, 4도 높게 반복되고, 다시 제시된다.", facts: () => [["1마디", M.MOTIVE.map(sh).join(' ')], ["3마디", M.MOTIVE_UP.map(sh).join(' ')], ["옮긴 정도", M.longIv(M.ivName(M.MOTIVE[0], M.MOTIVE_UP[0]))]] },
  tc: { text: "C 장조의 곡조.", facts: () => [['notes', M.MT_NOTES.map(sh).join(' ')]] },
  td: { text: "장2도 위로 조옮김: 모든 음이 음이름 하나씩 높아지고, 조는 D 장조가 되며, 모든 음정과 리듬은 그대로이다.", facts: s => { const a = M.mtransAt(s); return [['notes', M.MT_NOTES2.map(sh).join(' ')], ['intervals', M.MT_IVS.join(' ')], ['now', a.k >= 0 ? T.show((a.h ? M.MT_NOTES2 : M.MT_NOTES)[a.k]) : 'rest']]; } },
  ...Object.fromEntries([...M.TEXTURES, ...M.DEVICES].map(x => [x.key, { text: `${x.name}: ${x.sub}. 빨간색은 지금 울리는 선율, 파란색은 다른 성부이다.`, facts: () => [['voices', `${x.voices.length}`], ['notes', `${x.roll.notes.length}`]] }])),
  ...Object.fromEntries(M.HEMIOLA.map(h => [h.key, { text: `${h.name}: ${h.sub}. 높은 블록이 강세 음이다.`, facts: () => [['notes', `${h.cells.length}${h.cells2 ? ` against ${h.cells2.length}` : ''}`], ['span', "3/4박자 두 마디"]] }])),
  ...Object.fromEntries(M.IRREG.map(g => [g.key, { text: `${g.name}: ${g.sub}. 위: 박, 아래: 박의 나눔.`, facts: () => [['beats', g.beats.map(b => +b.toFixed(2)).join(' + ') + ' eighths'], ['divisions', `${g.divs.length}`]] }])),
};
