// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every voicing, numeral, interval and error comes from model.js (computed with ../theory.js); every score is
// drawn by ../score.js and plays. The voice-leading rules are the CED's (PIT-4, PIT-2, PIT-3, FOR-1) and the AP scoring
// guidelines' Definitions of Common Voice-Leading Errors (DCVLE).
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n);
const rn = M.rnHTML;
const prog = e => e.nums.map(rn).join('–');
// a four-voice (or soprano–bass) example on a grand staff: soprano and alto on the treble staff, tenor and bass on the
// bass staff; mark(v, i) → '!' (red) or '~' (blue) for voice v's note in chord i
function satb(e, { d = 'h', mark = () => '', under = e.nums, label, bpm = 60, time, over } = {}) {
  const n = e.chords[0].length, dur = i => e.durs?.[i] ?? d, bar = i => e.bars?.includes(i) ? ' |' : '';
  const line = v => e.chords.map((c, i) => c[v] + dur(i) + mark(v, i) + bar(i)).join(' ');
  const staves = n === 4 ? [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }]
    : [{ clef: 'treble', voices: [{ notes: line(0) }] }, { clef: 'bass', voices: [{ notes: line(1) }] }];
  return score({ staves, key: e.key, time, under, over, play: true, bpm, label: label ?? `${e.keyName}의 ${prog(e).replace(/<[^>]+>/g, '')}, ${n === 4 ? "네 성부" : "소프라노와 베이스"}` });
}
const pairMark = (e, err) => { const vs = err.voices.split('').map(v => 'SATB'.indexOf(v)); return (v, i) => vs.includes(v) ? '!' : ''; };
const tendMark = e => (v, i) => { const t = e.tend.find(x => x.v === v && (x.at === i || x.at + 1 === i)); return t ? (t.kind === 'seventh' ? '!' : '~') : ''; };
const P = M.PHRASE, CP = M.CP, [EA0, , , , EA4] = M.ERRORS_A, [, EB1, EB2] = M.ERRORS_B;
const [PAC, IAC, IAC6, PIC] = M.CAD_A, [HC, PHC, PC, DC] = M.CAD_B, [S0, S1, S2] = M.SEVENTH, [I65, I43, I42] = M.INV_A, [LT7, LT43, LTH] = M.INV_B;
const cpE = { key: M.CP_KEY, keyName: T.keyName(M.CP_KEY), chords: CP.chords, nums: CP.nums };
const motE = { key: 'C', keyName: "C 장조", chords: M.MOTIONS.flatMap(m => m.chords), nums: M.MOTIONS.flatMap(m => [m.name, '']), bars: [1, 3, 5] };
const ivText = e => e.ivs ? e.ivs.map(i => `${i.gen}`) : null;

export const PAGES = [
  {
    kicker: "4장", title: "화음 기능, 종지, 악구", sub: "대위법과 4성부 성부 진행",
    body: `
      <p class="lede">코랄의 화음은 동시에 울리는 네 선율, 곧 소프라노, 알토, 테너, 베이스입니다. <b>성부 진행</b>은 화성이 바뀔 때 그 선율 각각이 다음 음으로 움직이는 방식입니다.</p>
      <p>도해는 ${P.keyName}의 악구를 연주합니다. ${prog(P)}. 각 성부는 다음 음높이로 미끄러지며 자기 음을 뒤에 남기고, 막대가 각 성부의 음을 하나의 선으로 잇습니다. 소프라노의 선, 곧 선율은 파란색입니다.</p>
      ${satb(P, { label: `${P.keyName}의 4성부 악구: ${P.nums.join(', ')}` })}
      <p>화음에는 역할이 있습니다. ${rn('I')}은 집인 <b>으뜸</b>이고, ${rn('IV')}는 멀어지게 하는 <b>프리도미넌트</b>이며, ${rn('V')}는 으뜸으로 끌어당기는 <b>딸림</b>입니다. 악구는 기본형의 V–I과 소프라노의 ${deg(1)}로 끝납니다. 가장 강한 종결 방식인 <b>완전 정격종지</b>입니다.</p>
      <p>이 장은 18세기 성부 쓰기의 관습(바흐 코랄의 양식)을 따릅니다. 먼저 소프라노와 베이스의 두 성부, 이어서 간격, 중복, 진행 규칙이 있는 네 성부, 그다음 화음 기능과 악구를 닫는 종지, 마지막으로 경향음이 해결되어야 하는 7화음입니다.</p>
      <p>시험에서는 이 기술을 직접 평가합니다. 숫자 저음과 로마 숫자로 네 성부를 쓰고, 선율에 베이스 선율을 붙이고, 들은 진행의 소프라노와 베이스를 기보하고, 성부 진행의 오류를 찾아냅니다. 오류마다 정해진 감점이 있으며, 이 장은 각 오류를 빨간색으로 표시합니다.</p>`,
    cam: { target: [ST.phrase, 2.6, 0], az: -4, el: 8, dist: 58 }, lit: 'chorale', look: {}, scene: 'phrase',
    fig: "네 성부, 한 악구",
  },
  {
    kicker: '4.1', title: "성부 진행과 진행 방향", sub: "평행, 유사, 사진행, 반진행",
    body: `
      <p class="lede">성부 진행은 각 성부가 한 화음에서 다음 화음으로 어떻게 움직이는지를 설명합니다. 모든 화음을 올바르게 표기하고, 배치하고, 중복해야 하며, 각 선율을 매끄럽게 하고, 성부의 독립성을 지키며, 경향음을 양식이 기대하는 대로 해결해야 합니다(화음의 7음은 순차로 내려갑니다).</p>
      <p>두 성부 사이에서, 한 화음에서 다음 화음으로의 움직임은 네 가지 진행 중 하나입니다.</p>
      <ul>
        <li><b>평행 진행</b>: 두 성부가 같은 방향으로 같은 선율 음정만큼 움직입니다.</li>
        <li><b>유사 진행</b>: 두 성부가 같은 방향으로 다른 음정만큼 움직입니다.</li>
        <li><b>사진행</b>: 한 성부는 음을 유지하고 다른 성부가 움직입니다.</li>
        <li><b>반진행</b>: 두 성부가 반대 방향으로 움직입니다.</li>
      </ul>
      ${satb(motE, { label: "C 장조의 소프라노와 베이스: 평행, 유사, 사진행, 반진행" })}
      <p>도해는 같은 C 장조 소리(${sh(M.MOTIONS[0].b[0])} 위의 ${sh(M.MOTIONS[0].s[0])}, 10도)에서 각각을 시작해 두 성부를 움직이며, 화살표는 각 성부가 간 방향을 보여 줍니다.</p>
      <p>반진행과 사진행은 성부를 가장 독립적으로 들리게 합니다. 3도, 6도, 10도의 평행 진행은 괜찮지만 바깥 성부 사이의 움직임은 변화를 주어야 합니다. 평행 3도나 평행 6도는 연속 세 번을 넘지 않아야 합니다. <i>완전</i> 음정, 곧 5도와 8도의 병행은 오류입니다(4.2). 두 성부가 하나로 합쳐지기 때문입니다.</p>`,
    cam: { target: [ST.motion + 0.4, 2.8, 0], az: -4, el: 8, dist: 40 }, lit: 'motion', look: {}, scene: 'motion',
    fig: "네 가지 진행",
  },
  {
    kicker: '4.1', title: "소프라노–베이스 대위법", sub: "먼저 좋은 바깥 성부 둘",
    body: `
      <p class="lede">소프라노와 베이스는 청자가 가장 잘 듣는 성부입니다. 위의 선율과 아래의 화성의 토대입니다. 성부 쓰기는 튼튼한 바깥 성부 한 쌍에서 시작합니다.</p>
      ${satb(cpE, { d: 'q', over: CP.ivs.map(i => `${i.gen}`), label: `${T.keyName(M.CP_KEY)}의 소프라노와 베이스, 박마다 베이스 위의 음정을 표시`, bpm: 72 })}
      <p>오선 위에는 박마다 두 성부 사이의 음정이 있으며, 겹음정은 단순음정으로 줄여 나타냅니다(10도는 3으로 셉니다). 관습은 다음과 같습니다.</p>
      <ul>
        <li><b>선율.</b> 위 성부는 대부분 순차로 움직입니다. 선율 음정은 장2도와 단2도, 장3도와 단3도, 완전4도와 완전5도이며, 증음정이나 감음정은 없고 5도보다 큰 것도 없습니다.</li>
        <li><b>화성.</b> 음 대 음에서 바깥 성부는 협화음정을 이룹니다. 3도, 6도, 10도이며, 변화를 위해 완전5도와 8도도 씁니다. 베이스에 대한 4도는 6-4 패턴(종지, 이웃음, 경과)에서만 통합니다.</li>
        <li><b>독립성.</b> 진행에 변화를 주고, 반진행을 충분히 씁니다. 완전5도나 8도는 같은 두 성부 사이에서 평행이든 반진행이든 같은 음정으로 이어지면 안 됩니다.</li>
        <li>소프라노나 베이스의 <b>이끈음</b>은 절대 중복하지 않으며 순차 상행으로 으뜸으로 해결됩니다.</li>
        <li><b>반음계적 음</b>은 문맥 속에서는 괜찮지만 <b>교차 관계</b>를 피하세요. 한 성부의 변화하지 않은 음(F) 바로 뒤에 다른 성부에서 그 변화한 형태(F♯)가 오는 것입니다.</li>
      </ul>
      <p>이 한 쌍의 음정은 ${CP.ivs.map(i => i.gen).join(', ')}이고, 진행은 ${[...new Set(CP.motions)].join(', ')}입니다. 끝은 ${deg(5)}–${deg(1)} 위의 ${deg(2)}–${deg(1)}로, ${CP.cad.name} 종지입니다.</p>`,
    cam: { target: [ST.cp + 1.5, 2.6, 0], az: -3, el: 6, dist: 84 }, lit: 'cpsop', look: {}, scene: 'cp',
    fig: "두 성부, 음정 하나씩",
  },
  {
    kicker: '4.1', title: "베이스 선율, 암시된 화성, 악구", sub: "베이스 선율이 화음에 대해 말해 주는 것; 악구가 끝나는 곳",
    body: `
      <p class="lede">베이스 선율은, 특히 선율 아래에서는 화음 전체를 암시합니다. 로마 숫자로 이름을 붙이고 전위는 아라비아 숫자로 나타냅니다. 분석은 모든 음이 그것이 부르는 화음으로 설명될 때에만 맞습니다.</p>
      ${satb(cpE, { d: 'q', label: `같은 소프라노와 베이스, 그리고 그들이 암시하는 화성`, bpm: 72 })}
      <p>위의 한 쌍 아래에서 ${CP.b.map((n, i) => `${T.show(n, false)} (${rn(CP.nums[i])})`).join(', ')}: 박마다 소프라노 음은 베이스가 암시하는 화음에 속합니다. 암시된 진행을 강하게 유지하려면 다음을 지킵니다.</p>
      <ul>
        <li>으뜸, 위으뜸, 버금딸림, 딸림 3화음(${rn('I')}, ${rn('ii')}, ${rn('IV')}, ${rn('V')})이면 무난한 진행으로 충분합니다.</li>
        <li>같은 화음을 같은 위치로 되풀이하는 것은 센박에서 약박으로 갈 때만 합니다(악구는 약박의 반복으로 시작할 수 있음).</li>
        <li>베이스는 위 성부보다 더 많이 도약합니다. 허용되는 도약은 3도, 완전4도와 5도, 6도와 8도, 그리고 해결된다면 하행 감5도입니다. 8도 도약 뒤에는 방향을 바꾸고, 같은 방향의 두 도약은 3화음을 그려야 합니다. 순차와 도약, 상행과 하행의 균형을 맞춥니다.</li>
        <li>베이스의 반복음은 센박에서 시작합니다(악구의 시작이거나 계류일 때는 예외).</li>
        <li>리듬: 코랄에서 베이스는 대부분 4분음표로 움직이며 2분음표와 8분음표가 조금 섞입니다. 4/4에서 2분음표뿐인 베이스는 전형적이지 않습니다.</li>
      </ul>
      <p>음악은 <b>악구</b>, 곧 <b>종지</b>로 끝나는 완결된 음악적 생각으로 이루어집니다. 종지는 음악에 구두점을 찍는 쉼의 지점입니다. 4마디와 8마디 악구가 표준입니다. 베이스 선율은 모든 악구 끝에서 종지를 암시하며, 마지막은 완전 정격종지여야 합니다(4.3).</p>
      <p>화성 받아쓰기를 할 때는 소프라노를 정확한 옥타브로 적으세요. 베이스는 한 옥타브가 달라도 인정됩니다. 적은 모든 음은 로마 숫자로 설명되어야 합니다.</p>
      ${listen(CP.b.map(n => n + 'q').join(' '), { bpm: 72, text: "베이스 선율만 연주" })}`,
    cam: { target: [ST.cp + 1.5, 1.6, 0], az: 3, el: 10, dist: 80 }, lit: 'cpbass', look: {}, scene: 'cp',
    fig: "베이스가 화음을 암시함",
  },
  {
    kicker: '4.2', title: "네 성부: SATB", sub: "음역, 간격, 밀집 배치와 개방 배치",
    body: `
      <p class="lede">선율은 있는 위치에 따라 이름이 붙습니다. 높은 쪽부터 <b>소프라노, 알토, 테너, 베이스</b>(SATB)입니다. 코랄 화성 붙이기와 숫자 저음 연습은 이 4성부 짜임새로 씁니다.</p>
      <p>큰보표에서 소프라노와 알토는 높은음자리 오선을 함께 쓰고(소프라노는 기둥이 위로, 알토는 아래로), 테너와 베이스는 낮은음자리 오선을 함께 씁니다(테너는 위로, 베이스는 아래로). 각 성부는 자기 음역을 지킵니다.</p>
      ${tbl(['voice', 'range'], 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(sh).join('–')]))}
      <p>그 음역 안에서 작곡가는 화음 구성음을 자유롭게 배분할 수 있으며, 같은 화음이 여러 <b>배치</b>를 갖게 됩니다. 두 규칙이 이를 다스립니다.</p>
      <ul>
        <li><b>간격.</b> 이웃한 위 성부(소프라노–알토, 알토–테너)는 한 옥타브 이내입니다. 테너와 베이스는 더 멀어도 됩니다.</li>
        <li><b>순서.</b> 소프라노가 알토 위, 알토가 테너 위, 테너가 베이스 위에 있게 합니다. <b>성부 교차</b>는 없어야 합니다.</li>
      </ul>
      <p><b>밀집 배치</b>에서는 세 위 성부가 화음 구성음이 허용하는 만큼 가깝게 붙어 있습니다. 이웃한 성부 사이에 들어갈 화음 구성음이 없습니다. 그 밖의 간격은 모두 <b>개방 배치</b>입니다. 도해는 C의 ${rn('I')}을 두 방식으로 보여 주며, 이웃한 위 성부 사이의 간격은 파란색입니다.</p>
      ${satb({ key: 'C', keyName: "C 장조", chords: M.SPACING.map(e => e.chords[0]), nums: ['I', 'I'] }, { under: M.SPACING.map(e => e.name), label: "C 장조: 밀집 배치, 이어서 개방 배치" })}`,
    cam: { target: [ST.ranges + 0.6, 2.8, 0], az: -4, el: 8, dist: 56 }, lit: 'ranges', look: {}, scene: 'ranges',
    fig: "네 음역, 두 가지 배치",
  },
  {
    kicker: '4.2', title: "표기와 중복", sub: "네 성부, 세 화음 구성음",
    body: `
      <p class="lede">3화음은 음이 셋이고 코랄은 네 성부이므로, 화음 구성음 하나가 <b>중복</b>됩니다. 어느 것을 중복하는지는 관습에 따르며, 이끈음과 화음의 7음은 결코 중복하지 않습니다.</p>
      <p>먼저 모든 화음을 필요한 임시표와 함께 올바르게 표기하세요. 단조에서 ${rn('V')}와 ${rn('viio')}는 올린 이끈음이 필요한데, 조표에는 그것이 없습니다. 그다음 중복합니다.</p>
      <ul>
        <li>3화음에서는 성부 진행이 허락하는 한 <b>근음</b>을 중복합니다. 더 잘 이어질 때는 3음이나 5음을 중복할 수 있습니다.</li>
        <li>언제나 <b>경향음이 아닌 음</b>을 중복합니다. 이끈음도, 화음의 7음도 결코 아닙니다.</li>
        <li><b>6-4</b> 화음에서는 베이스를 중복합니다.</li>
        <li>기본형 7화음에서 5음을 생략하면 근음을 중복합니다.</li>
        <li>완전한 기본형 V7 뒤의 으뜸은 근음 셋과 3음 하나를 가지고 5음이 없을 수 있습니다.</li>
      </ul>
      <p>기본형 3화음에서는 5음(3음은 결코 아님)을 생략할 수 있습니다. 모든 전위 화음은 완전하게 표기합니다.</p>
      ${satb({ key: 'C', keyName: "C 장조", chords: M.DOUBLING.map(e => e.chords[0]), nums: M.DOUBLING.map(e => e.nums[0]) }, { d: 'w', mark: (v, i) => M.tendency(M.DOUBLING[i], M.DOUBLING[i].chords[0][v]) ? '~' : M.DOUBLING[i].count[M.DOUBLING[i].members[v]] > 1 ? '!' : '', bpm: 50, label: "C 장조의 화음 여섯 개, 중복음은 빨간색, 경향음은 파란색" })}
      <p>도해에서 각 성부는 자기가 노래하는 화음 구성음의 통에 떨어집니다. 두 성부가 든 통(빨간색)이 중복된 구성음이며, 파란 말은 경향음으로 언제나 통 안에 혼자 있습니다.</p>
      ${tbl(['chord', "배치 (S A T B)", 'members'], M.DOUBLING.map(e => [rn(e.nums[0]), e.chords[0].map(sh).join(' '), M.MEMBERS.map((m, i) => e.count[i] ? `${m}${e.count[i] > 1 ? ` ×${e.count[i]}` : ''}` : '').filter(Boolean).join(', ')]))}`,
    cam: { target: [ST.doubling + 0.6, 3.0, 0], az: -4, el: 10, dist: 52 }, lit: 'members', look: {}, scene: 'doubling',
    fig: "성부가 화음 구성음으로",
  },
  {
    kicker: '4.2', title: "병행 5도와 8도", sub: "완전 음정은 같은 성부 사이에서 되풀이되면 안 됨",
    body: `
      <p class="lede">두 성부가 완전5도를 이루면, 다음에는 또 다른 완전5도가 아닌 음정으로 움직여야 합니다. 8도나 1도도 마찬가지입니다. 완전 협화음정이 연속되면 성부가 하나처럼 들려서 선율이 사라집니다.</p>
      <p>규칙은 세 경우에 적용되며, 각각 시험에서 0점인 연결입니다.</p>
      <ul>
        <li><b>병행 5도와 8도</b>: 화음마다 같은 완전 음정이 이어지고 성부가 같은 방향으로 움직입니다.</li>
        <li><b>반진행 5도와 8도</b>: 서로 반대 방향으로 움직여서 같은 음정에 이릅니다(5도에서 12도로, 8도에서 15도로).</li>
        <li><b>박과 박 사이</b>의 5도와 8도: 사이에 화음이 하나 끼어 있어도 이어지는 박에서 나타납니다.</li>
      </ul>
      ${satb(EA0, { mark: pairMark(EA0, EA0.errors[0]), label: `테너와 베이스 사이에 병행 5도가 있는 ${EA0.nums.join(' to ')}` })}
      <p>위에서 ${prog(EA0)}은 테너와 베이스가 5도로 두 번 이어집니다. ${EA0.chords.map(c => `${T.show(c[2])} over ${T.show(c[3])}`).join(', then ')}. 고친 것(도해의 마지막)은 소프라노의 공통음 ${T.show(EA4.chords[0][0], false)}을 유지하고 알토와 테너를 새 화음의 가장 가까운 음으로 순차 진행하여, 테너가 5도 위가 아니라 3도 위에 도착하게 합니다.</p>
      ${satb(EA4, { label: `병행이 없는 ${EA4.nums.join(' to ')}` })}
      <p>세 가지 습관이 대부분의 병행을 막습니다. 공통음은 같은 성부에 유지하고, 위 성부는 가장 가까운 화음 구성음으로 순차 진행하고, 베이스와 반대로(반진행으로) 움직이게 합니다. 완전5도는 감5도로 움직일 수 있고, 어느 성부도 움직이지 않고 유지되는 5도는 병행이 아닙니다.</p>
      <p>도해는 이 책의 이론 코드가 모든 배치를 점검하는 방식으로 각 예를 점검합니다. 두 화음에서 모든 성부 쌍을 비교합니다. ${M.ERRORS_A.filter(e => e.errors.length).map(e => `${e.name}: ${e.errors.map(M.errText).join(', ')}`).join('; ')}.</p>`,
    cam: { target: [ST.errorsA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errA', look: {}, scene: 'errorsA',
    fig: "병행, 표시됨",
  },
  {
    kicker: '4.2', title: "숨은 5도, 겹침, 교차, 간격", sub: "모든 연결에서 하는 다른 점검",
    body: `
      <p class="lede">Beyond parallels, a handful of other errors cost points on the exam (each 1 of 2 points for the connection, unless otherwise noted).</p>
      <ul>
        <li><b>Hidden (direct) fifths and octaves.</b> The outer voices move in similar motion into a perfect fifth or octave. Acceptable when the soprano moves by step; an error when the soprano leaps.</li>
        <li><b>Unequal fifths.</b> A diminished fifth moving to a perfect fifth. Rising, it is allowed only between upper voices passing from I to I<sup>6</sup> (I–V<sup>4</sup><sub style="margin-left:-.55em">3</sub>–I<sup>6</sup>, I–vii°<sup>6</sup>–I<sup>6</sup>); falling, it is allowed between upper voices; with the bass, never. A perfect fifth may always move to a diminished one. The diminished fifth's natural resolution is inward, to a third.</li>
        <li><b>Overlapping voices.</b> A voice moves past where its neighbour just was: the lower voice above the upper voice's previous note, or the upper below the lower's.</li>
        <li><b>Crossed voices</b>, within one chord: a lower voice above a higher one.</li>
        <li><b>Spacing</b>: more than an octave between adjacent upper voices.</li>
        <li><b>Melodic leaps</b> that are augmented (an augmented second), a tritone, or larger than a fifth in an upper voice: 0 points.</li>
      </ul>
      ${satb(EB1, { mark: pairMark(EB1, EB1.errors[0]), label: `${EB1.nums.join(' to ')}: 숨은 8도, 소프라노가 베이스와 8도가 되도록 도약해 올라감` })}
      <p>Above, soprano and bass rise together into an octave, ${EB1.chords.map(c => `${T.show(c[0], false)}/${T.show(c[3], false)}`).join(' to ')}, the soprano by leap: hidden octaves. Below, the alto leaps up to ${T.show(EB2.chords[1][1])}, above the note the soprano just sang (${T.show(EB2.chords[0][0])}): overlapping voices.</p>
      ${satb(EB2, { mark: pairMark(EB2, EB2.errors[0]), label: `${EB2.nums.join(' to ')}: 알토가 소프라노와 겹침` })}
      <p>The figure runs five examples, each with exactly one error: ${M.ERRORS_B.map(e => e.name).join(', ')}.</p>`,
    cam: { target: [ST.errorsB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errB', look: {}, scene: 'errorsB',
    fig: "숨은 5도, 겹침, 교차",
  },
  {
    kicker: '4.3', title: "화성 진행과 기능", sub: "으뜸, 프리도미넌트, 딸림; 화성 리듬",
    body: `
      <p class="lede">음악은 음높이가 중심음인 으뜸을 둘러싸고 조직되고 다른 모든 음이 정해진 위계로 그것과 관계를 맺을 때 <b>조성적</b>입니다. 이것은 대략 1650년에서 1900년까지의 서양 음악 체계, 곧 <b>공통 관습</b>이며, 그 이후의 많은 대중음악, 민속음악, 재즈의 체계이기도 합니다.</p>
      <p><b>화성 진행</b>은 한 악절 아래의 화음 순서이며, 로마 숫자로 적습니다(전위는 아라비아 숫자로). 조성 음악에서 각 화음은 진행 속에서의 역할인 <b>기능</b>을 가집니다.</p>
      ${tbl(['function', "화음 (장조)", 'role'], [["으뜸 (T)", M.FN_TILES.T.map(rn).join(', '), "안정, 집"], ["프리도미넌트 (PD)", M.FN_TILES.PD.map(rn).join(', '), "딸림으로 이끎"], ["딸림 (D)", M.FN_TILES.D.map(rn).join(', '), "으뜸으로 해결되는 긴장"]])}
      <p>조를 확립하는 가장 기본적인 진행은 <b>으뜸–딸림–으뜸</b>입니다. 프리도미넌트를 더하면 악구 모델 T–PD–D–T가 됩니다. 도해의 말은 ${M.FN_PATH.map(rn).join('–')}을 뛰어 지나갑니다.</p>
      <p>공통 관습의 진행은 이 규범을 따릅니다. 일부 대중음악에서 흔한 V에서 IV로 가는 것처럼 이를 거스르는 것을 <b>역진행</b>이라고 하며 피합니다.</p>
      <p><b>화성 리듬</b>은 화음이 바뀌는 속도입니다. 아래에서는 화음이 한 마디에 한 번 바뀌다가 세 번째 마디에서는 두 번 바뀝니다. 흔히 그렇듯 화성 리듬이 종지를 향해 빨라집니다.</p>
      ${satb(M.HR, { time: '4/4', label: `C 장조의 ${M.HR.nums.join(', ')}: 한 마디에 화음 하나, 이어서 둘` })}`,
    cam: { target: [ST.function, 0.4, 0], az: -3, el: 8, dist: 56 }, lit: 'fnpath', look: {}, scene: 'function',
    fig: "으뜸, 프리도미넌트, 딸림",
  },
  {
    kicker: '4.3', title: "정격종지", sub: "V에서 I로: 완전과 불완전",
    body: `
      <p class="lede"><b>종지</b>는 악구를 끝맺는 쉼의 지점이며, 몇 가지 표준 화음 공식으로 만들어집니다. 종지는 <b>종결감이 있거나</b>(완전 정격, 변격) <b>없습니다</b>(반, 불완전 정격, 거짓).</p>
      <ul>
        <li><b>완전 정격종지</b>(PAC): 둘 다 기본형인 V(또는 V7)에서 I로, 끝에 소프라노가 ${deg(1)}입니다. 가장 강한 종결이며, 곡의 마지막 종지는 이것이어야 합니다.</li>
        <li><b>불완전 정격종지</b>(IAC): 이것도 V에서 I로 가지만, 화음 하나가 전위이거나 소프라노가 ${deg(3)} 또는 ${deg(5)}로 끝납니다.</li>
      </ul>
      ${satb(PAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `${PAC.keyName}의 완전 정격종지` })}
      ${satb(IAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `${IAC.keyName}의 불완전 정격종지, 소프라노가 ${IAC.sopDeg}음으로 끝남` })}
      <p>두 번째는 맨 위에 ${deg(IAC.sopDeg)}로 끝나고, 도해의 세 번째 ${prog(IAC6)}는 딸림을 제1전위로 놓습니다. 둘 다 불완전합니다. 얼마나 덜 종결된 것처럼 들리는지 들어 보세요.</p>
      <p>단조 곡은 장조 으뜸으로 끝날 수 있습니다. <b>피카르디 3도</b>로, 올린 3음(${PIC.keyName}의 ${T.show(PIC.chords[1][1], false)})이 마지막 화음을 끌어올립니다.</p>
      ${satb(PIC, { mark: (v, i) => i === 1 && v === 1 ? '!' : '', label: `${PIC.keyName}의 피카르디 3도: V에서 장3화음 I로` })}`,
    cam: { target: [ST.cadA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadA', look: {}, scene: 'cadA',
    fig: "V에서 I로",
  },
  {
    kicker: '4.3', title: "반종지, 변격종지, 거짓종지", sub: "V로 끝남; IV에서 I로; V에서 vi로",
    body: `
      <p class="lede">다른 종지는 으뜸에 못 미쳐 멈추거나 다른 방식으로 으뜸에 이릅니다.</p>
      <ul>
        <li><b>반종지</b>(HC): 악구가 어떤 화음(${rn('I')}, ${rn('IV')}, ${rn('ii6')}…)에서 접근하든 V로 끝납니다. 질문처럼 들립니다.</li>
        <li><b>프리지아 반종지</b>: 단조에서 ${rn('iv6')}–${rn('V')}. 베이스가 ${deg(6)}에서 ${deg(5)}으로 반음 내려가고 소프라노는 올라갑니다.</li>
        <li><b>변격종지</b>(PC): ${rn('IV')}–${rn('I')}(단조에서 ${rn('iv')}–${rn('i')}), 흔히 완전 정격종지 뒤에 덧붙이는 찬송가의 “아멘” 끝맺음입니다. 종결감이 있습니다.</li>
        <li><b>거짓종지</b>(DC): ${rn('V')}가 ${rn('I')} 대신 ${rn('vi')}(단조에서 ${rn('VI')})로 갑니다. 이끈음은 여전히 으뜸으로 올라가는데, 여기서 으뜸은 ${rn('vi')}의 3음이어서 그 3음이 중복되고, 다른 위 성부는 내려갑니다.</li>
      </ul>
      ${satb(HC, { mark: (v, i) => i === 1 ? '!' : '', label: `${HC.keyName}의 반종지` })}
      ${satb(PHC, { mark: (v, i) => v === 3 ? '~' : '', label: `${PHC.keyName}의 프리지아 반종지` })}
      ${satb(PC, { label: `${PC.keyName}의 변격종지` })}
      ${satb(DC, { mark: (v, i) => i === 1 && v === 1 ? '~' : '', label: `${DC.keyName}의 거짓종지` })}
      <p>여섯 종지 가운데 완전 정격종지와 변격종지만 종결감이 있습니다. 종지는 악구의 끝을 표시하며, 악구가 끝나는 방식이 곡의 형식을 만듭니다.</p>`,
    cam: { target: [ST.cadB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadB', look: {}, scene: 'cadB',
    fig: "반종지, 변격종지, 거짓종지",
  },
  {
    kicker: '4.4', title: "4성부의 7화음", sub: "V7: 표기, 중복, 생략된 5음",
    body: `
      <p class="lede">7화음은 네 성부에 음이 넷이므로, 5음을 생략하는 경우가 아니면 중복할 것이 없습니다.</p>
      <ul>
        <li>기본형 딸림7화음의 <b>5음</b>은 성부 진행에 도움이 되면 생략할 수 있으며, 그때는 근음을 중복합니다. 3음이나 7음은 절대 생략하지 않습니다.</li>
        <li>전위된 7화음은 언제나 완전합니다(4.5).</li>
        <li>경향음인 이끈음이나 화음의 7음은 절대 중복하지 않습니다.</li>
      </ul>
      <p>기본형 V7에서 I로 가는 데는 정해진 맞바꿈이 있습니다. 7음이 ${deg(3)}로 내려가고 이끈음이 ${deg(1)}로 올라갈 때, <b>완전한</b> V7은 <b>불완전한</b> I(근음 셋과 3음 하나)로 이어지고, <b>불완전한</b> V7(근음 중복, 5음 없음)은 완전한 I로 이어집니다.</p>
      ${satb(S0, { mark: tendMark(S0), label: `${S0.keyName}의 ${S0.nums.join(', ')}: 불완전한 V7에서 완전한 I로` })}
      ${satb(S1, { mark: tendMark(S1), label: `${S1.keyName}의 ${S1.nums.join(', ')}: 완전한 V7에서 불완전한 I로` })}
      <p>이 악보들과 도해에서 7음과 그 해결은 빨간색, 이끈음과 그 해결은 파란색입니다. ${S0.tend.map(t => `${t.kind} ${T.show(t.from, false)}이 ${T.show(t.to, false)}로 감`).join('; ')}.</p>`,
    cam: { target: [ST.seventh, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "V7에서 I로",
  },
  {
    kicker: '4.4', title: "7음에 접근하고 해결하기", sub: "공통음이나 순차로 들어가서, 한 음 내려가며 나옴",
    body: `
      <p class="lede">화음의 7음은 불협화음이며, 양식은 그 앞뒤를 모두 신중하게 다룹니다. 성부가 어떻게 그 음에 이르는지, 그다음 어디로 가는지입니다.</p>
      <ul>
        <li>7음에 <b>접근</b>할 때는 공통음(앞 화음에서 이어진 음, 곧 준비된 7음)이나 순차로 합니다. 둘 다 안 되면 상행 도약이 가능하고, 드물게 3도 하행 도약도 가능합니다. 7음으로 4도 이상 하행 도약하면 1점이 감점됩니다.</li>
        <li>7음을 순차 하행으로 <b>해결</b>합니다. 해결되지 않은 7음, 또는 다른 방식으로 해결된 7음은 0점인 연결입니다.</li>
        <li>두 가지 예외: ${rn('I')}–${rn('V43')}–${rn('I6')}에서는 7음이 베이스와 평행 10도로 순차 상행할 수 있습니다. 그리고 7음이 내려가기 전에 다음 화음까지 유지될 수 있습니다(${rn('ii7')}에서 종지 6-4 화음으로 가는 경우처럼).</li>
      </ul>
      ${satb(S2, { mark: tendMark(S2), label: `${S2.keyName}의 ${S2.nums.join(', ')}: 공통음으로 준비된 7음` })}
      <p>위에서 ${rn('V7')}의 7음 ${T.show(S2.sevenths[0].from, false)}은 이미 ${rn('IV')}(${M.VOICE_NAMES['SATB'[S2.sevenths[0].v]]}에서)에서 울리고 있으며 ${T.show(S2.sevenths[0].to, false)}로 내려갑니다.</p>
      <p>바깥 성부의 이끈음은 으뜸으로 올라가야 합니다. 안쪽 성부에서는 으뜸 화음이 완전하도록 ${deg(5)}로 내려갈 수도 있습니다.</p>
      ${satb(M.V43_UP, { mark: tendMark(M.V43_UP), label: `${M.V43_UP.keyName}의 ${M.V43_UP.nums.join(', ')}: 소프라노에서 7음이 올라감` })}
      <p>예외: 베이스의 ${M.V43_UP.chords.map(c => T.show(c[3], false)).join('–')} 위 소프라노의 ${M.V43_UP.chords.map(c => T.show(c[0], false)).join('–')}로, 7음이 두 으뜸 화음 사이에서 올라갑니다.</p>`,
    cam: { target: [ST.seventh + 0.4, 3.4, 0], az: 4, el: 10, dist: 44 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "7음이 내려간다",
  },
  {
    kicker: '4.5', title: "전위된 딸림7화음", sub: "V65, V43, V42: 순차로 움직이는 베이스",
    body: `
      <p class="lede">전위된 7화음은 화음 사이에서 베이스가 순차로 움직이게 해 주므로 더 긴 진행에 나타납니다. 그 앞뒤의 성부 진행은 매끄러우며 도약이 거의 없거나 없습니다.</p>
      ${tbl(['figure', 'bass', "보통의 해결"], [[rn('V65'), `3음 ${deg(7)}(이끈음)`, `${deg(1)}으로 올라감: ${rn('I')}`], [rn('V43'), `5음 ${deg(2)}`, `${deg(1)} 또는 ${deg(3)}으로: ${rn('I')} 또는 ${rn('I6')}`], [rn('V42'), `7음 ${deg(4)}`, `${deg(3)}으로 내려감: ${rn('I6')}`]])}
      <p>전위된 7화음은 네 음 모두 완전하게 표기합니다. 경향음은 각각 한 번씩만 나오고 중복되지 않으며, 경향대로 해결됩니다. 7음은 한 음 내려가고 이끈음은 올라갑니다.</p>
      ${satb(I65, { mark: tendMark(I65), label: `${I65.keyName}의 ${I65.nums.join(', ')}` })}
      ${satb(I43, { mark: tendMark(I43), label: `${I43.keyName}의 ${I43.nums.join(', ')}` })}
      ${satb(I42, { mark: tendMark(I42), label: `${I42.keyName}의 ${I42.nums.join(', ')}` })}
      <p>${rn('V42')}에서는 7음이 베이스에 있으므로 베이스가 내려가야 합니다. ${T.show(I42.chords[1][3], false)}에서 ${T.show(I42.chords[2][3], false)}로, 그래서 ${rn('V42')}이 ${rn('I6')}로 갑니다. ${rn('V65')}에서는 이끈음이 바깥 성부인 베이스에 있으므로 베이스가 으뜸으로 올라가야 합니다.</p>`,
    cam: { target: [ST.invA, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invA',
    fig: "V7의 세 가지 전위",
  },
  {
    kicker: '4.5', title: "이끈음 7화음", sub: "vii°7과 viiø7",
    body: `
      <p class="lede">이끈음 위에 세운 7화음에는 <b>감7화음</b>(${rn('viio7')})과 <b>반감7화음</b>(${rn('viiø7')})의 두 형태가 있습니다. 단조에서 올린 이끈음을 쓰면 감7화음이고, 장조에서는 반감7화음입니다(장조의 감7화음은 단조에서 ${tex.inline('\\flat\\hat{6}')}를 빌려 옵니다).</p>
      ${tbl(['key', 'chord', 'notes', 'quality'], [[LT7.keyName, rn('viio7'), T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LT7.key, 'viio7').quality]], [LTH.keyName, rn('viiø7'), T.roman(LTH.key, 'viiø7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LTH.key, 'viiø7').quality]]])}
      <p>두 가지 기능이 있습니다.</p>
      <ul>
        <li><b>딸림</b>: V나 V7을 대신합니다. 근음이 없는 V7입니다. ${LT7.keyName}에서 ${T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' ')}는 V7(${T.roman(LT7.key, 'V7').names.map(n => T.show(n + '4', false)).join(' ')})과 세 음을 공유합니다.</li>
        <li><b>으뜸의 연장</b>: 두 으뜸 화음 사이에서 순차 성부 진행으로 ${rn('i')}–${rn('viio43')}–${rn('i6')}처럼 쓰입니다.</li>
      </ul>
      ${satb(LT7, { mark: tendMark(LT7), label: `${LT7.keyName}의 ${LT7.nums.join(', ')}` })}
      ${satb(LT43, { mark: tendMark(LT43), label: `${LT43.keyName}의 ${LT43.nums.join(', ')}` })}
      <p>딸림처럼 해결합니다. 근음(이끈음)은 으뜸으로 올라가고, 7음은 순차로 내려가며, 그 감5도는 안쪽으로 3도로 모입니다. 모든 전위는 완전하게 표기하고 경향음은 중복하지 않습니다.</p>
      <p>${rn('viiø7')}–${rn('I')}에서 ${deg(2)}와 ${deg(6)}를 주의하세요. ${deg(6)}가 ${deg(2)} 위 5도에 있고 둘 다 ${deg(5)}와 ${deg(1)}로 내려가면 병행 5도가 됩니다. 대신 ${deg(2)}을 ${deg(3)}로 올리세요.</p>
      ${satb(LTH, { mark: tendMark(LTH), label: `${LTH.keyName}의 ${LTH.nums.join(', ')}` })}`,
    cam: { target: [ST.invB, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'ltsev', look: {}, scene: 'invB',
    fig: "이끈음 7화음",
  },
];

const names = e => e.chords.map(c => c.map(n => T.show(n, false)).join(' ')).join(' → ');
export const PLATES = {
  chorale: { text: `${P.keyName}의 ${prog(P)}을 지나는 네 성부. 각 성부는 다음 화음의 가장 가까운 음으로 움직이고, 소프라노는 ${P.chords.map(c => T.show(c[0], false)).join('–')}에서 으뜸으로 올라갑니다.`, facts: () => [['progression', P.nums.join(' – ')], ['functions', P.fns.join(' – ')], ['cadence', P.cad.name], ['errors', `${P.errors.length}`]] },
  motion: { text: "한 화음에서 다음 화음으로 움직이는 두 성부: 평행(같은 방향, 같은 음정), 유사(같은 방향), 사진행(한쪽은 유지), 반진행(반대 방향).", facts: s => { const m = M.pick(s, 'motion', M.MOTIONS).ex; return [['motion', m.name], ['soprano', m.s.map(n => T.show(n)).join(' → ')], ['bass', m.b.map(n => T.show(n)).join(' → ')], ['intervals', m.ivs.map(i => i.long).join(' → ')]]; } },
  cpsop: { text: "소프라노: 대부분 순차, 3도나 4도 도약이 조금, 2̂–1̂로 끝남.", facts: () => [['notes', CP.s.map(n => T.show(n)).join(' ')], ["베이스 위의 음정", CP.ivs.map(i => i.gen).join(' ')]] },
  cpbass: { text: "베이스 선율: 소프라노보다 도약이 많고(여기서는 4도), 각 음은 암시된 화음의 근음이거나 베이스.", facts: () => [['notes', CP.b.map(n => T.show(n)).join(' ')], ['implies', CP.nums.join(' ')], ['cadence', CP.cad.name]] },
  voicing: { text: "같은 으뜸 화음을 밀집 배치(위 성부가 가능한 한 가깝게)와 개방 배치로.", facts: () => M.SPACING.map(e => [e.name, e.chords[0].map(n => T.show(n)).join(' ')]) },
  ranges: { text: "각 성부는 자기 음역을 지키고, 위 성부는 이웃한 성부와 한 옥타브 이내에 있습니다.", facts: () => 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(n => T.show(n)).join('–')]) },
  dchord: { text: "오선 위의 화음, 중복된 구성음은 빨간색, 경향음은 파란색.", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['chord', `C의 ${e.nums[0]}`], ["S A T B", e.chords[0].map(n => T.show(n)).join(' ')]]; } },
  members: { text: "각 성부는 자기가 노래하는 구성음의 통에 떨어집니다. 한 통에 둘이면 중복이며, 경향음(파란색)은 결코 중복되지 않습니다.", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['rule', e.name], ...M.MEMBERS.map((m, i) => [m, `${e.count[i]}`]).filter(r => r[1] !== '0')]; } },
  errA: { text: "두 화음에서 모든 성부 쌍을 비교합니다. 같은 완전5도나 8도가 성부가 움직인 뒤에도 같은 방향이든 반대 방향이든 두 번 나오면 오류입니다.", facts: s => { const e = M.pick(s, 'errorsA', M.ERRORS_A).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ') || 'none']]; } },
  errB: { text: "그 밖의 점검: 바깥 성부의 숨은 5도와 8도, 겹침, 교차, 간격.", facts: s => { const e = M.pick(s, 'errorsB', M.ERRORS_B).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ')]]; } },
  fnT: { text: "으뜸 기능: I, 그리고 그 음을 공유하는 화음(vi, iii). 안정.", facts: () => [['chords', M.FN_TILES.T.join(', ')]] },
  fnPD: { text: "프리도미넌트 기능: 딸림으로 이끄는 IV와 ii.", facts: () => [['chords', M.FN_TILES.PD.join(', ')]] },
  fnD: { text: "딸림 기능: V, V7, vii°는 모두 이끈음을 가지며, 이끈음이 으뜸으로 끌립니다.", facts: () => [['chords', M.FN_TILES.D.join(', ')]] },
  fnpath: { text: "기능을 지나는 악구: 으뜸, 프리도미넌트, 딸림, 으뜸. D에서 PD로 되돌아가는 것(V에서 IV)은 역진행입니다.", facts: s => { const f = M.fnAt(s), n = M.FN_PATH[f.k]; return [['chord', n], ['function', M.FN_NAMES[M.fnOf(n)]], ['path', M.FN_PATH.map(M.fnOf).join(' ')]]; } },
  cadA: { text: "정격종지: V에서 I로. 둘 다 기본형이고 소프라노가 1̂로 끝나면 완전, 아니면 불완전.", facts: s => { const e = M.pick(s, 'cadA', M.CAD_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ["소프라노가 끝나는 음", `${e.sopDeg}̂`]]; } },
  cadB: { text: "반종지(V로 끝남), 프리지아 반종지(단조의 iv6–V), 변격종지(IV–I), 거짓종지(V–vi).", facts: s => { const e = M.pick(s, 'cadB', M.CAD_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ['conclusive', e.cad.conclusive ? 'yes' : 'no']]; } },
  v7: { text: "해결되는 딸림7화음: 7음은 한 음 내려가고 이끈음은 으뜸으로 올라감.", facts: s => { const e = M.pick(s, 'seventh', M.SEVENTH).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  inv: { text: "V65, V43, V42: 완전하며, 각각 베이스가 순차로 움직임.", facts: s => { const e = M.pick(s, 'invA', M.INV_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['bass', e.chords.map(c => T.show(c[3])).join(' → ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  ltsev: { text: "이끈음 7화음: 딸림의 대용(또는 으뜸의 연장). 근음은 올라가고 7음은 내려감.", facts: s => { const e = M.pick(s, 'invB', M.INV_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
};
