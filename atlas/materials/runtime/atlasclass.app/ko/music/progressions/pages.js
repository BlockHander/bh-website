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
    under, play: true, bpm, label: label ?? `${KEY(p.key)}: ${p.chords.map(c => c.rn).join(', ')}, 4성부로` });
}
const fnOf = rn => ({ I: 'tonic', i: 'tonic', vi: "으뜸 또는 프리도미넌트", VI: "으뜸 또는 프리도미넌트", iii: "으뜸 (드묾)", III: "관계 장조", IV: 'predominant', iv: 'predominant', ii: 'predominant', iio: 'predominant', V: 'dominant', viio: 'dominant' })[rn];
// the triads that hold a scale degree (major key): for harmonizing a soprano note
const HARM_KEY = 'C', TRIADS = ['I', 'ii', 'iii', 'IV', 'V', 'vi'];
const holders = d => { const n = T.name(T.keyScale(HARM_KEY)[d - 1]); return TRIADS.filter(rn => M.holds(HARM_KEY, rn).includes(n)); };
const Q7 = (k, rn) => T.QUALITY_NAMES[T.roman(k, rn).quality];

export const PAGES = [
  {
    kicker: "5장", title: "화음 진행", sub: "프리도미넌트 기능, vi와 iii, 종지, 그리고 6-4 화음",
    body: `
      <p class="lede">조 안의 화음에는 저마다 맡은 역할이 있습니다. 으뜸은 집이고, 딸림은 그곳으로 끌어당기며, <b>프리도미넌트</b>는 딸림으로 이끕니다. 악구는 이 순서로 움직입니다. 으뜸, 프리도미넌트, 딸림, 으뜸(T–PD–D–T)입니다.</p>
      <p>도해는 ${KEY(M.MAP_KEY)}의 화음을 기능별로 네 열에 배치하고, 그 위로 네 악구를 걸어가게 합니다. ${M.PHRASES.map(p => p.path.map(([, rn]) => R(rn)).join(' – ')).join('; ')}. 모든 이동은 오른쪽으로 가거나 같은 열 안에 머뭅니다. 18세기 양식의 진행은 딸림에서 프리도미넌트로 거꾸로 가는 일이 드뭅니다.</p>
      ${tbl(['function', "화음 (장조)", "화음 (단조)"], [["으뜸 (T)", `${R('I')}; 대용으로 ${R('vi')}; ${R('iii')} (드묾)`, `${R('i')}; ${R('VI')}; ${R('III')}`], ["프리도미넌트 (PD)", `${R('IV')}, ${R('ii')} (그리고 그 7화음); ${R('vi')} (약함)`, `${R('iv')}, ${R('iio6')}`], ["딸림 (D)", `${R('V')}, ${R('V7')}, ${R('viio')}`, `${R('V')}, ${R('V7')}, ${R('viio')}`]])}
      ${listen(M.PHRASES.map(ph => ph.path.map(([, rn]) => `[${M.tileNotes(rn).map(n => T.transpose(n, '-P8')).join(' ')}]q`).join(' ') + ' rq').join(' '), { bpm: 84, text: "네 악구 연주" })}
      <p>이 장은 지난 장의 으뜸–딸림 악구에 프리도미넌트 화음을 더합니다. IV와 ii, 그 7화음, 버금가온화음과 가온화음, 프리도미넌트를 쓰는 종지, 그리고 제2전위 3화음인 <b>6-4 화음</b>이 나타날 수 있는 네 가지 방식입니다.</p>`,
    cam: { target: [ST.map, -0.6, 0], az: -4, el: 10, dist: 66 }, lit: 'map', look: {}, scene: 'map',
    fig: "으뜸, 프리도미넌트, 딸림, 으뜸",
  },
  {
    kicker: '5.1', title: "프리도미넌트 기능", sub: "IV와 ii는 딸림으로 이끕니다",
    body: `
      <p class="lede">악구는 으뜸에서 곧바로 딸림으로 갔다가 돌아올 수 있습니다(T–D–T). 딸림 앞에 <b>프리도미넌트</b>를 넣으면(T–PD–D–T) 먼저 으뜸에서 더 멀어지므로, 딸림을 거쳐 돌아올 때 조가 더 강하게 확립됩니다.</p>
      <p>두 프리도미넌트 화음은 <b>버금딸림화음</b> ${R('IV')}(C 장조에서 ${spell('C', 'IV')})과 <b>위으뜸화음</b> ${R('ii')}(${spell('C', 'ii')})입니다. 둘은 ${deg(4)}와 ${deg(6)}를 공유하고, 보통 베이스에 ${deg(4)}를 두며, 이 베이스는 딸림화음 아래에서 ${deg(5)}로 올라갑니다. 기본형의 ${R('IV')}, 제1전위의 ${R('ii')}는 ${R('ii6')}입니다.</p>
      ${satb(M.PREDOM, { label: "C 장조: 4성부로 I, IV, ii6, V, I" })}
      <p>여기서 프리도미넌트 구간에는 화음이 둘 있습니다. ${R('IV')}가 같은 베이스 F 위에서 ${R('ii6')}로 움직이고, 소프라노만 바뀝니다(C에서 D). 작곡가들은 이렇게 작업합니다. T–PD–D–T <b>배경</b>은 <b>표면</b>(전경)에서 더 많은 화음으로 채워지고, 각 구간은 조성 음악의 관습을 따르는 여러 조합으로 확장됩니다.</p>
      <ul>
        <li>${R('IV')}–${R('V')}에는 공통음이 없습니다. 병행 5도와 8도를 피하려면 올라가는 베이스와 반대로 위 성부를 내려가게 합니다.</li>
        <li>${R('ii6')}에서는 베이스(${deg(4)}), 곧 화음의 3음을 중복합니다.</li>
        <li>순서가 핵심입니다. 딸림은 보통 프리도미넌트로 되돌아가지 않습니다(${R('V')}–${R('IV')}는 <b>역진행</b>이며 18세기 양식에서는 피합니다).</li>
      </ul>`,
    cam: { target: [ST.predom, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMajor', look: {}, scene: 'predom',
    fig: "C 장조의 프리도미넌트",
  },
  {
    kicker: '5.1', title: "단조의 프리도미넌트, 그리고 선율 아래에서", sub: "iv와 ii°⁶; 소프라노 음에 맞춰 프리도미넌트 고르기",
    body: `
      <p class="lede">단조에서 프리도미넌트는 단3화음인 <b>${R('iv')}</b>와 감3화음인 <b>${R('iio')}</b>입니다. ${R('iio')}는 거의 항상 제1전위 ${R('iio6')}로 쓰며, 그렇게 하면 감5도가 베이스에 오지 않습니다.</p>
      ${satb(M.IV_MINOR, { label: "A 단조: 4성부로 i, iv, V, i" })}
      ${satb(M.PREDOM_MINOR, { label: "A 단조: 4성부로 i, ii°6, V, i" })}
      <p>${KEY('a')}에서 ${R('iv')}는 ${spell('a', 'iv')}이고 ${R('iio6')}는 D 위의 ${spell('a', 'iio')}입니다. 둘 다 ${deg(6)}, 곧 F를 붙들고 있으며, 이 음은 딸림화음에서 반음 내려가 ${deg(5)}, 곧 E가 됩니다(도해의 파란색). ${deg(6)}를 높인 이끈음 G♯까지 올리지 마세요. 그 선율적 증2도는 성부 진행의 오류입니다.</p>
      <p><b>선율에 화성 붙이기.</b> 소프라노 음을 포함하는 프리도미넌트를 고릅니다. 장조에서는 다음과 같습니다.</p>
      ${tbl(['soprano', "그 음을 붙들고 있는 프리도미넌트", "다른 3화음"], [4, 6, 2, 1].map(d => [deg(d), holders(d).filter(r => ['IV', 'ii'].includes(r)).map(R).join(', ') || '–', holders(d).filter(r => !['IV', 'ii'].includes(r)).map(R).join(', ')]))}
      <p>딸림 앞의 소프라노 ${deg(4)} 또는 ${deg(6)}에는 ${R('IV')} 또는 ${R('ii')}가 자연스럽고, ${deg(2)}에는 ${R('ii')}, ${deg(1)}에는 ${R('IV')}가 어울립니다. 그러면 보통 ${deg(4)}인 베이스가 V를 위해 ${deg(5)}로 올라갑니다.</p>`,
    cam: { target: [ST.predom, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMinor', look: {}, scene: 'predom',
    fig: "A 단조의 ii°⁶",
  },
  {
    kicker: '5.2', title: "버금가온화음", sub: "vi: 으뜸 대용 또는 약한 프리도미넌트",
    body: `
      <p class="lede">버금가온 3화음 ${R('vi')}(단조에서는 ${R('VI')})은 으뜸과 두 음, 버금딸림과 두 음을 공유합니다. 으뜸을 대신할 수도 있고, 그 자체로 더 약한 프리도미넌트로서 프리도미넌트로 이어질 수도 있습니다.</p>
      ${tbl(['chord', `in ${KEY('G')}`, "vi와 공유"], ['I', 'vi', 'IV'].map(rn => [R(rn), spell('G', rn), rn === 'vi' ? '–' : M.holds('G', rn).filter(n => M.holds('G', 'vi').includes(n)).map(n => sh(n + '4')).join(', ')]))}
      <p>보통 놓이는 자리는 으뜸과 프리도미넌트 사이이며, 베이스가 3도로 내려갑니다. ${deg(1)}–${deg(6)}–${deg(4)}: ${prog(M.VI)}.</p>
      ${satb(M.VI, { label: "G 장조: 4성부로 I, vi, IV, V, I" })}
      <p>${R('I')}에서 ${R('vi')}로 갈 때 두 위 성부는 공통음을 유지하고 하나가 위로 올라갑니다. ${R('vi')}에서 ${R('IV')}로 갈 때도 다시 둘이 유지됩니다. 단조에서 ${R('VI')}는 낮춘 ${deg(6)}(A 단조에서 ${spell('a', 'VI')}) 위의 장3화음이며 똑같이 작동합니다.</p>
      <p>${R('vi')}는 으뜸으로 들릴 수 있으므로, 딸림이 ${R('I')} 대신 그리로 가면 놀랍게 들립니다. 다음 페이지입니다.</p>`,
    cam: { target: [ST.vi, 1.8, 0], az: -4, el: 6, dist: 40 }, lit: 'viProg', look: {}, scene: 'vi',
    fig: "I – vi – IV – V – I",
  },
  {
    kicker: '5.2', title: "거짓 진행", sub: "V에서 I 대신 vi로",
    body: `
      <p class="lede">어떤 진행은 이름이 붙을 만큼 뚜렷합니다. <b>거짓 진행</b>에서는 딸림이 으뜸이 아닌 다른 화음, 거의 언제나 버금가온화음으로 갑니다. 장조에서는 ${R('V')}–${R('vi')}, 단조에서는 ${R('V')}–${R('VI')}입니다.</p>
      ${satb(M.DECEPTIVE, { label: "D 장조: 4성부로 I, IV, V, vi" })}
      <p>${deg(5)}에서 ${deg(1)}로 내려갔을 베이스가 ${deg(6)}로 올라갑니다(도해의 빨간색). 흐릿한 화음은 귀가 기대한 ${R('I')}입니다. 위 성부는 으뜸이 온 것처럼 움직입니다.</p>
      <ul>
        <li>이끈음은 ${deg(1)}로 올라가고(파란색), ${deg(2)}은 ${deg(1)}로 내려갑니다.</li>
        <li>남은 성부가 내려가므로 ${R('vi')}의 <b>3음</b>(으뜸음)이 중복됩니다.</li>
        <li>위 성부는 올라가는 베이스와 반대로 움직이며, 그래서 병행 5도와 8도를 피합니다.</li>
      </ul>
      <p>단조에서는 중복된 3음이 더 중요합니다. 이끈음을 으뜸으로 올리지 않고 다른 곳으로 보내면 증2도가 생깁니다.</p>
      ${satb(M.DECEPTIVE_MINOR, { label: "A 단조: 4성부로 i, iv, V, VI" })}`,
    cam: { target: [ST.deceptive + 0.6, 1.8, 0], az: -4, el: 6, dist: 42 }, lit: 'decProg', look: {}, scene: 'deceptive',
    fig: "V – vi, 그리고 오지 않은 I",
  },
  {
    kicker: '5.3', title: "프리도미넌트 7화음", sub: "ii⁷과 IV⁷: 준비되어 내려가는 7음",
    body: `
      <p class="lede">프리도미넌트 3화음에 7음을 더해도 기능은 달라지지 않습니다. ${R('ii7')}와 그 제1전위 ${R('ii65')}(${R('IV')}와 ${R('ii6')}처럼 베이스에 ${deg(4)})이 가장 흔하며, ${R('IV7')}도 나옵니다.</p>
      ${tbl(['chord', "장조에서", "단조에서"], [['ii7', 'iiø7'], ['IV7', 'iv7']].map(([maj, min]) => [`${R(maj)} / ${R(min.replace('ø7', 'ø7'))}`, `${Q7('F', maj)}: F에서의 ${spell('F', maj)}`, `${Q7('a', min)}: A 단조의 ${spell('a', min)}`]))}
      <p>대부분의 7화음처럼 <b>화음의 7음은 순차 하행으로 해결</b>됩니다. 보통 <b>준비</b>되기도 합니다. 앞 화음의 같은 성부에서 같은 음이 울립니다. 예에서는 테너의 F가 ${R('I')}에서 이어져 ${R('V')}에서 E로 내려갑니다.</p>
      ${satb(M.SEVENTH, { label: "F 장조: 4성부로 I, ii65, V, I; 테너 F가 유지되다가 E로 내려감" })}
      <p>7음은 <b>유지</b>될 수도 있습니다. 해결되기 전에 같은 성부에서 다음 화음까지 붙들고 있습니다. ${R('ii7')} 또는 ${R('ii65')}가 종지 6-4 화음으로 갈 때 이런 일이 생기는데, 이때 7음은 베이스 위의 4도가 되었다가 내려갑니다(5.6).</p>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C 장조: I, ii65, V 6-4 5-3, I; 소프라노 C가 유지되다가 B로 내려감" })}`,
    cam: { target: [ST.seventh, 1.8, 0], az: -4, el: 6, dist: 38 }, lit: 'sevProg', look: {}, scene: 'seventh',
    fig: "ii⁶₅: 7음을 붙들고, 이어서 내려감",
  },
  {
    kicker: '5.4', title: "가온화음", sub: "iii, 장조에서는 드묾; III, 단조의 관계 장조",
    body: `
      <p class="lede">가온 3화음은 18세기 진행에서 거의 쓰이지 않습니다. 장조에서 ${R('iii')}(C에서 ${spell('C', 'iii')})은 으뜸과 두 음, 딸림과 두 음을 공유하므로 집을 뚜렷이 떠나지도, 그쪽으로 몰아가지도 않습니다.</p>
      <p>${R('iii')}가 나올 때는 보통 소프라노가 ${deg(1)}에서 ${deg(6)}로 내려가는 동안 ${deg(7)}에 화성을 붙이고, 이어 ${R('IV')} 또는 ${R('vi')}로 움직입니다(도해의 파란색).</p>
      ${satb(M.MEDIANT, { label: "C 장조: 4성부로 I, iii, IV, V, I" })}
      <p>단조에서는 가온화음이 더 흔합니다. ${R('III')}는 낮춘 ${deg(3)} 위의 장3화음으로, 자연 ${deg(7)}(A 단조에서 ${spell('a', 'III')}, G♯이 아닌 제자리 G)으로 만들며 <b>관계 장조</b>의 으뜸 3화음입니다. ${R('III')}로 가는 단조 악구는 그 조 쪽으로 기웁니다.</p>
      ${satb(M.MEDIANT_MINOR, { label: "A 단조: 4성부로 i, III, iv, V, i" })}`,
    cam: { target: [ST.mediant, -0.6, 0], az: -4, el: 6, dist: 68 }, lit: 'iiiMajor', look: {}, scene: 'mediant',
    fig: "C 장조의 iii; A 단조의 III",
  },
  {
    kicker: '5.5', title: "종지와 프리도미넌트 기능", sub: "변격 종지, 프리지아 반종지, 거짓종지",
    body: `
      <p class="lede">정격 종지(${R('V')}–${R('I')})와 반종지(${R('V')}로 끝남)는 딸림으로 악구를 닫습니다. 프리도미넌트가 관여하거나 으뜸을 대신하는 종지가 셋 더 있습니다.</p>
      <ul>
        <li><b>변격 종지</b>: ${R('IV')}–${R('I')}(단조에서 ${R('iv')}–${R('i')}). 프리도미넌트가 곧바로 으뜸으로 갑니다. 정격 종지 뒤에 짧은 연장으로 자주 따라옵니다.</li>
        <li><b>프리지아 반종지</b>: ${R('iv6')}–${R('V')}, <b>단조에서만</b>. 베이스가 ${deg(6)}에서 ${deg(5)}으로 반음 내려가고, 소프라노는 종종 ${deg(5)}로 올라가 바깥 성부가 6도에서 8도로 벌어집니다. 베이스의 반음 하행이 프리지아 선법을 떠올리게 해서 이런 이름이 붙었습니다.</li>
        <li><b>거짓종지</b>: 악구 끝의 ${R('V')}–${R('vi')}(${R('V')}–${R('VI')}). 으뜸이 있어야 할 자리에 으뜸이 아닌 화음을 두어 정격 종지의 ${R('V')}–${R('I')}을 피하므로, 악구는 계속되어야 합니다.</li>
      </ul>
      ${M.CADENCES.map(c => satb(c.p, { label: `${KEY(c.p.key)}의 ${c.name} 종지: ${c.p.chords.map(x => x.rn).join(', ')}` })).join(' ')}
      <p>시험에서는 마지막 두 화음으로 종지를 말합니다. 베이스를 들어 보세요. 으뜸으로 5도 내려가면(또는 4도 올라가면) 정격이고, ${deg(4)}에서 ${deg(1)}으로 가면 변격이며, 단조에서 ${deg(5)}로 반음 내려가면 프리지아이고, ${deg(5)}에서 ${deg(6)}으로 한 음 올라가면 거짓입니다.</p>`,
    cam: { target: [ST.cadences, 1.8, 0], az: -4, el: 6, dist: 44 }, lit: 'cadences', look: {}, scene: 'cadences',
    fig: "변격, 프리지아 반, 거짓",
  },
  {
    kicker: '5.6', title: "종지 6-4 화음", sub: "V⁶₄–⁵₃: 딸림화음 위의 이중 계류",
    body: `
      <p class="lede">제2전위 3화음인 <b>6-4 화음</b>은 베이스에 5음이 있고 그 위에 4도가 있습니다. 이 4도는 베이스에 대해 불협화음이므로, 6-4 화음은 <b>종지</b>, <b>페달</b>(이웃음), <b>경과</b>, <b>아르페지오</b>의 네 맥락에서만 나타납니다.</p>
      <p><b>종지 6-4 화음</b>은 딸림 바로 앞에, 흔히 종지에서 옵니다. 음은 으뜸 3화음의 음이지만 으뜸으로 기능하지 않습니다. 딸림 자신의 베이스음 위에서 6도와 4도가 순차 하행으로 ${R('V')}의 5음과 3음에 이릅니다. 딸림화음의 꾸밈음, 곧 이중 계류입니다.</p>
      ${satb(M.CAD64, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'IV', 'V64', '5/3', 'I'], label: "G 장조: I, IV, V 6-4 5-3, I; 베이스 D가 유지되는 동안 B는 A로, G는 올림 F로 내려감" })}
      <p>${KEY('G')}에서는 붙든 베이스 D 위에서 6도인 ${sh(M.SUSP[0].from)}가 ${sh(M.SUSP[0].to)}로 내려가고, 4도인 ${sh(M.SUSP[1].from)}가 ${sh(M.SUSP[1].to)}로 내려갑니다. 그래서 ${R('V')}이라는 이름에 숫자 <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub>이 붙습니다. 위 성부가 움직이는 하나의 딸림입니다.</p>
      <p>이것은 해결되는 ${R('V')}보다 <b>더 센 박</b>에 놓입니다. 여기서는 1박에 놓이고 ${R('V')}는 3박에 있습니다.</p>`,
    cam: { target: [ST.cad64, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'susp', look: {}, scene: 'cad64',
    fig: "6도에서 5도로, 4도에서 3도로",
  },
  {
    kicker: '5.6', title: "종지 6-4 화음 쓰기", sub: "접근, 중복, 해결, 숫자 저음",
    body: `
      <p class="lede">종지 6-4 화음은 프리도미넌트(${R('IV')}, ${R('ii6')}, ${R('ii65')}) 뒤에 오며 같은 베이스음 위에서 ${R('V')} 또는 ${R('V7')}로 해결됩니다.</p>
      <ul>
        <li><b>베이스를 중복</b>합니다. ${deg(5)}는 ${R('V')}까지 이어지는 음입니다.</li>
        <li><b>베이스 위의 6도와 4도는 언제나 순차 하행으로 해결</b>되어 5도와 3도가 됩니다. 베이스를 중복한 성부는 보통 그대로 유지됩니다.</li>
        <li>${R('V')}보다 더 센 박에 놓습니다.</li>
        <li><b>숫자 저음</b>에서 한 베이스음 아래의 <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub>은 바로 이것을 뜻합니다. 6은 5로, 4는 3으로 움직입니다.</li>
      </ul>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C 장조: 4성부로 I, ii65, V 6-4 5-3, I" })}
      <p>${R('ii65')}에서는 화음의 7음 C를 6-4 화음까지 붙들 수 있습니다. 거기서 G 위의 4도가 되었다가 나머지 해결과 함께 B로 내려갑니다(도해의 빨간색). 7음은 여전히 순차 하행으로 해결되며, 다만 늦춰질 뿐입니다.</p>
      <p>흔한 오류: 약박의 6-4 화음 뒤에 센박의 ${R('V')}가 오는 것, 4도가 내려가지 않고 올라가는 것, 그리고 6-4 화음을 으뜸으로 다루어 ${R('V')} 대신 ${R('IV')} 또는 ${R('vi')}로 넘어가는 것입니다.</p>`,
    cam: { target: [ST.cad64, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'retained', look: {}, scene: 'cad64',
    fig: "ii⁶₅에서 V⁶₄–⁵₃로",
  },
  {
    kicker: '5.7', title: "경과 6-4 화음", sub: "베이스의 경과음에 화성 붙이기",
    body: `
      <p class="lede"><b>경과 6-4 화음</b>은 베이스에서 상행이든 하행이든 세 음으로 된 음계 조각의 가운데 음에 화성을 붙입니다. 베이스음은 경과음이고, 6-4 화음이 그 위에 세워집니다.</p>
      ${satb(M.PASSING, { durs: ['h', 'q', 'h.'], time: '3/4', label: "C 장조: I, V 6-4, I6; 베이스가 C, D, E로 상행" })}
      <p>${prog(M.PASSING)}에서는 전위가 바뀌는 으뜸 아래에서 베이스가 ${M.PASSING.chords.map(c => sh(c.n[3])).join('–')}로 올라가며, ${R('V64')}(${spell('C', 'V')})이 그 틈을 채웁니다. 반대인 ${R('I6')}–${R('V64')}–${R('I')}은 내려갑니다.</p>
      <ul>
        <li><b>약박</b>에 놓입니다.</li>
        <li>화음의 <b>5음을 중복</b>합니다. 곧 베이스입니다.</li>
        <li><b>모든 성부가 순차로 움직입니다</b>(또는 공통음을 유지합니다).</li>
      </ul>
      <p>같은 베이스 경과음에 ${R('viio6')}로 화성을 붙일 수도 있습니다. ${R('I')}–${R('viio6')}–${R('I6')}입니다.</p>`,
    cam: { target: [ST.passing, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'passing', look: {}, scene: 'passing',
    fig: "경과하는 베이스 위의 6-4 화음",
  },
  {
    kicker: '5.7', title: "페달 6-4 화음", sub: "유지되는 베이스 위의 이웃음 진행",
    body: `
      <p class="lede"><b>페달</b>(또는 <b>이웃음</b>) <b>6-4 화음</b>에서는 베이스가 그대로 있고 기본형 3화음의 3음과 5음이 위 이웃음으로 올라갔다가 돌아옵니다.</p>
      ${satb(M.PEDAL, { durs: ['q', 'q', 'h'], time: '4/4', label: "C 장조: 유지되는 C 위에서 I, IV 6-4, I" })}
      <p>으뜸 C 위에서 E가 F로, G가 A로 올라가 ${R('IV64')}(베이스가 C인 ${spell('C', 'IV')})이 되고, 이어 둘 다 되돌아옵니다. 딸림 베이스 위에서 같은 움직임은 ${R('V')}–${R('I64')}–${R('V')}가 됩니다.</p>
      <ul>
        <li>6-4 화음은 보통 같은 화음의 두 제시 사이, <b>약박</b>에 놓입니다.</li>
        <li>베이스는 유지되며(지속음), 6-4 화음에서 중복됩니다.</li>
        <li>두 이웃음 성부만 움직이고, 나머지 위 성부는 유지됩니다.</li>
      </ul>`,
    cam: { target: [ST.pedal, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'pedal', look: {}, scene: 'pedal',
    fig: "지속음 위의 이웃음",
  },
  {
    kicker: '5.7', title: "아르페지오 6-4 화음", sub: "베이스가 한 화음을 아르페지오로 연주",
    body: `
      <p class="lede"><b>아르페지오 6-4 화음</b>은 위 성부가 유지되는 동안 베이스가 3화음을 윤곽 짓는 데서 생기는 부산물입니다. 베이스가 5음에 이르면 화음은 잠시 제2전위가 되지만 새로운 화성이 온 것은 아닙니다.</p>
      ${satb(M.ARPEG, { durs: ['q', 'q', 'q', 'q'], time: '4/4', label: "C 장조: I, I6, I 6-4, I; 베이스가 C, E, G를 아르페지오로" })}
      <p>베이스는 위처럼 3화음 전체를 아르페지오로 연주할 수도 있고, 왈츠나 행진곡 반주처럼 근음과 5음을 번갈아 연주할 수도 있습니다.</p>
      ${score({ key: 'C', time: '3/4', staves: [{ clef: 'treble', voices: [{ notes: "rq [E4 G4 C5]q [E4 G4 C5]q | rq [E4 G4 C5]q [E4 G4 C5]q | rq [F4 G4 B4]q [F4 G4 B4]q | rq [E4 G4 C5]h" }] }, { clef: 'bass', voices: [{ notes: "C3q rq rq | G2q rq rq | G2q rq rq | C3q rh" }] }], under: ['I', '', '', 'I64', '', '', 'V7', '', '', 'I'], play: true, bpm: 132, label: "왈츠: C 장조 화음 아래에서 베이스가 C와 G를 번갈아 연주하다가 V7에서 I로" })}
      <p>네 가지 6-4 화음을 나란히 놓으면 이렇습니다.</p>
      ${tbl(['type', 'bass', 'beat', "위 성부"], [['cadential', "V(5̂)까지 유지", 'strong', "6도와 4도가 5도와 3도로 내려감"], ['passing', "경과음(순차, 순차)", 'weak', "순차 진행; 5음 중복"], ["페달(이웃음)", 'held', 'weak', "위 이웃음으로 올라갔다 돌아옴"], ['arpeggiated', "한 화음 안에서의 도약", 'any', 'hold']].map(r => [`<b>${r[0]}</b>`, r[1].replace('5̂', deg(5)), r[2], r[3]]))}`,
    cam: { target: [ST.arpeggiated, 1.8, 0], az: -4, el: 6, dist: 34 }, lit: 'arpeggiated', look: {}, scene: 'arpeggiated',
    fig: "한 화음, 아르페지오로 연주되는 베이스",
  },
];

// the chord sounding in a scene's progression, for the plates
const nowIn = (s, key, p, from = 0, span = 0.75) => { const k = M.colAt(s, key, p.chords.length, from, span).k; return k >= 0 ? p.chords[k] : null; };
const nowFacts = (s, key, p, from, span) => { const c = nowIn(s, key, p, from, span); return c ? [['now', R(c.rn)], ["음 (S A T B)", c.n.map(sh).join(' ')], ['function', /64$/.test(c.rn) ? "6-4 화음: 꾸밈" : fnOf(c.rn.replace(/\d+$/, '')) ?? '–']] : [['now', 'rest']]; };
const progFacts = p => [['key', KEY(p.key)], ['progression', prog(p)], ["성부 진행 오류", `${M.errors(p).length}`]];
export const PLATES = {
  map: { text: "C 장조의 화음을 기능별로 나타냈습니다. 으뜸화음은 집이고, 프리도미넌트 화음은 멀어져 딸림으로 향하며, 딸림화음은 으뜸으로 돌아옵니다. vi는 으뜸 열에 있지만 약한 프리도미넌트로 이어질 수 있고, iii는 거의 쓰이지 않습니다. 악구는 왼쪽에서 오른쪽으로 움직여 I로 끝나거나, 거짓 진행에서는 vi로 끝납니다.", facts: s => { const a = M.phraseAt(s); return [['phrase', a.p.name], ['now', a.j >= 0 ? R(a.p.path[a.j][1]) : 'rest'], ['notes', a.j >= 0 ? T.roman(M.MAP_KEY, a.p.path[a.j][1]).names.map(n => sh(n + '4')).join(' ') : '–']]; } },
  flow: { text: "기능의 일반적인 순서: 으뜸, 프리도미넌트, 딸림, 으뜸. 같은 열 안에서 움직이는 것은 괜찮지만, 딸림에서 프리도미넌트로 되돌아가는 것(역진행)은 18세기 양식에서 피합니다.", facts: () => [['order', "T → PD → D → T"], ['avoided', "D → PD"]] },
  pdMajor: { text: "프리도미넌트 둘이 연이어: IV, 이어서 같은 베이스 F 위의 ii⁶(소프라노만 C에서 D로 움직임), 그다음 V와 I. ii⁶에서는 화음의 3음인 베이스가 중복됩니다.", facts: s => [...nowFacts(s, 'predom', M.PREDOM, 0, 0.375), ...progFacts(M.PREDOM)] },
  pdMinor: { text: "A 단조의 ii°⁶: D 위에 B D F, 3음이 중복됩니다. 알토의 F, 6̂은 V에서 반음 내려가 E가 됩니다.", facts: s => [...nowFacts(s, 'predom', M.PREDOM_MINOR, 0.5, 0.375), ...progFacts(M.PREDOM_MINOR)] },
  viProg: { text: "G 장조의 I – vi – IV – V – I. 베이스가 G에서 E, C로 3도씩 내려가며, 각 단계에서 위 성부 둘은 공통음을 유지합니다.", facts: s => [...nowFacts(s, 'vi', M.VI), ...progFacts(M.VI)] },
  decProg: { text: "거짓 진행. V는 vi로 갑니다. 베이스는 5도 내려가는 대신 한 음 올라가고, 이끈음은 여전히 으뜸으로 올라가며, vi의 3음 D가 중복됩니다. 흐릿한 화음은 기대한 I입니다.", facts: s => [...nowFacts(s, 'deceptive', M.DECEPTIVE), ["vi에서 중복", sh(M.DECEPTIVE.chords[3].n[0]) + " (3음)"]] },
  sevProg: { text: "F 장조의 ii⁶₅: B♭ 위에 G B♭ D F. 7음 F는 테너에서 준비되고(I에서 유지됨) V에서 순차 하행으로 E로 해결됩니다.", facts: s => [...nowFacts(s, 'seventh', M.SEVENTH), ['seventh', `${sh(M.SEVENTH.chords[1].n[M.SEV_VOICE])} → ${sh(M.SEVENTH.chords[2].n[M.SEV_VOICE])}`], ['quality', Q7('F', 'ii7')]] },
  iiiMajor: { text: "iii는 소프라노가 C, B, A로 내려갈 때 이끈음에 화성을 붙이고 IV로 이어집니다. 18세기 양식에서는 드뭅니다.", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT, 0, 0.375), ['iii', spell('C', 'iii')]] },
  iiiMinor: { text: "A 단조의 III는 C 장조입니다. 자연 7̂(G♯이 아닌 G)로 만들어진 관계 장조의 으뜸입니다.", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT_MINOR, 0.5, 0.375), ['III', spell('a', 'III')], ["관계 장조", KEY(T.relative('a'))]] },
  cadences: { text: "세 가지 종지: C 장조의 변격 IV–I, A 단조의 프리지아 반종지 iv⁶–V(베이스 F에서 E로 반음, 빨간색), C 장조의 거짓종지 V–vi(베이스 G에서 A로 상행, 파란색).", facts: s => { const all = M.CADENCES.flatMap(c => c.p.chords.map(x => ({ ...x, name: c.name }))), k = M.colAt(s, 'cadences', all.length).k; return [['now', k >= 0 ? `${R(all[k].rn)} (${all[k].name})` : 'rest'], ...M.CADENCES.map(c => [c.name, prog(c.p)])]; } },
  cad64: { text: "G 장조의 I – IV – V⁶₄–⁵₃ – I. 6-4 화음의 음은 으뜸 3화음인 G, B, D이지만, D 위에서는 꾸며진 딸림으로 기능합니다.", facts: s => [...nowFacts(s, 'cad64', M.CAD64, 0, 0.375), ...progFacts(M.CAD64)] },
  susp: { text: "이중 계류: 붙든 베이스 D 위에서 6도(B)가 5도(A)로, 4도(G)가 3도(올림 F)로 내려갑니다. 둘 다 순차 하행으로 해결됩니다.", facts: () => [...M.SUSP.map(x => [`${x.fig} → ${x.res}`, `${sh(x.from)} → ${sh(x.to)}`]), ['bass', `${sh(M.CAD64.chords[M.CAD].n[3])}, 유지되고 중복됨`]] },
  retained: { text: "C 장조에서 ii⁶₅가 종지 6-4 화음으로: ii⁶₅의 7음인 소프라노의 C가 G 위의 4도로 유지되었다가 B로 내려갑니다.", facts: s => [...nowFacts(s, 'cad64', M.RETAINED, 0.5, 0.375), ...progFacts(M.RETAINED)] },
  passing: { text: "경과 6-4 화음: I – V⁶₄ – I⁶. 베이스는 C–D–E로 경과하며, 6-4 화음은 경과음 위에 놓이고 5음(D)이 중복되며 모든 성부가 순차이거나 유지됩니다.", facts: s => [...nowFacts(s, 'passing', M.PASSING), ['bass', M.PASSING.chords.map(c => sh(c.n[3])).join(' – ')]] },
  pedal: { text: "페달 6-4 화음: 유지되는 C 위의 I – IV⁶₄ – I. E와 G가 F와 A로 올라갔다가 돌아옵니다.", facts: s => [...nowFacts(s, 'pedal', M.PEDAL), ['bass', `${sh(M.PEDAL.chords[0].n[3])}, 유지됨`]] },
  arpeggiated: { text: "아르페지오 6-4 화음: 하나의 으뜸화음에서 위 성부가 유지되는 동안 베이스가 C–E–G로 도약합니다. 6-4 화음은 베이스가 G에 이르는 순간일 뿐입니다.", facts: s => [...nowFacts(s, 'arpeggiated', M.ARPEG), ['bass', M.ARPEG.chords.map(c => sh(c.n[3])).join(' – ')]] },
};
