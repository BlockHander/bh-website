// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const f = M.f;
const TS_EX = M.tend(M.NACH, M.PS_EX), DRIVE_P = M.DRIVE_EX.h * M.DRIVE_EX.d;
const lastW = M.CET.weeks;

export const PAGES = [
  {
    kicker: "14장", title: "스포츠 심리학", sub: "성격: 특성과 상황",
    body: `
      <p class="lede">성격은 한 사람을 고유하게 만들고 생각하고 느끼고 행동하는 경향을 빚는 특징의 모음입니다. 스포츠 심리학자들은 성격이 누가 운동을 하고 누가 성공하는지를 예측하는지 묻습니다.</p>
      <ul>
        <li><b>특성 이론</b>은 행동이 사람 안의 안정적이고 지속적인 특성에서 나온다고 봅니다. 아이젠크는 두 차원을 설명했습니다. <b>내향성-외향성</b>과 <b>안정성-신경증</b>입니다. 네 모서리는 옛 기질과 맞아떨어집니다.</li>
      </ul>
      ${tbl(['type', 'meaning'], M.QUADS.map(q => [q.name, q.is]))}
      <p>특성 이론은 행동을 잘 예측하지 못합니다. 특성은 어떤 사람이 보통 하는 일을 나타낼 뿐, 어느 날 무엇을 할지를 나타내지는 않습니다. 훈련에서는 침착한 선수가 결승에서는 공격적일 수 있습니다.</p>
      <p><b>상호작용론</b>은 둘을 합칩니다. 행동은 사람과 환경의 함수이며 <b>B = f(P, E)</b>입니다. 그림에서 파란 점은 가상의 럭비 선수의 특성 위치이고, 빨간 점은 ${M.SITUATIONS.length}가지 상황 각각에서 나타나는 행동입니다. 코치는 성격 검사에만 의존하지 않고 선수가 압박에서 어떻게 반응할지 예측할 때 이 관점을 씁니다.</p>`,
    cam: { target: [ST.traits + 1, 5.2, 0], az: -6, el: 8, dist: 54 }, lit: 'behavior', look: {}, scene: 'traits',
    fig: "특성과 상황",
  },
  {
    kicker: "C.1.1 · IB SEHS HL", title: "성격 배우기", sub: "사회 학습과 성격 변화",
    body: `
      <p class="lede">사회 학습 이론(반두라)은 행동이, 성격이라고 부르는 것의 상당 부분을 포함해, 다른 사람을 보고 강화받는 것을 따라 하며 학습된다고 말합니다.</p>
      ${tbl(['process', "일어나는 일"], M.BANDURA.map(b => [b.name, b.is]))}
      <p>그림에서 파란 호는 숙련된 모델의 샷입니다. 관찰자는 주의를 기울이고, 기억하고, 재현해 보고, 계속 시도할 동기를 얻습니다. 시도마다 이전 오차의 ${f(100 * M.MISS_R)}%가 남으므로 네 번째에는 오차가 첫 시도의 ${f(100 * M.miss(3) / M.MISS0)}%입니다(예시).</p>
      <p>모델은 <b>지위가 높고</b>(프로 선수, 주장), 관찰자와 <b>닮고</b>(나이, 성별, 종목), 하는 일로 <b>보상받을</b> 때 가장 많이 모방됩니다. 공격성, 스포츠맨십, 샷 전 루틴이 팀에 퍼지는 방식이 이것입니다.</p>
      <p><b>성격 변화</b>: 특성은 꽤 안정적이지만 고정된 것은 아닙니다. 성격은 성숙, 새로운 역할과 경험(주장이 됨, 부상), 사회 학습으로 바뀔 수 있습니다. 오랫동안 운동을 하면 성실성이나 정서적 안정성 같은 특성이 길러질 수 있지만, 그런 특성을 가진 사람이 운동을 선택하는 것과 구별하기는 어렵습니다.</p>`,
    cam: { target: [ST.social - 1.5, 5, 0], az: -6, el: 8, dist: 60 }, lit: 'observer', look: {}, scene: 'social',
    fig: "사회 학습",
  },
  {
    kicker: "C.1.2 · IB SEHS", title: "정신적 강인함", sub: "4C",
    body: `
      <p class="lede">정신력은 선수가 압박 속에서도 계속 잘 수행하고, 좌절을 이겨 내며, 도전을 다루게 하는 태도와 가치의 집합입니다. 널리 쓰이는 한 모형은 이를 네 요소, 곧 4C로 설명합니다.</p>
      ${tbl(['component', 'meaning'], M.FOURC.map(c => [c.name, c.is]))}
      <p>그림은 압박이 커질 때 가상의 두 선수를 비교합니다. 둘 다 최고의 ${f(100 * M.TOUGH.top)}%에서 시작하며, 압박이 최대일 때 더 강인한 선수는 여전히 ${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%에 이르고 덜 강인한 선수는 ${f(100 * M.toughPerf(M.TOUGH.lo, 1))}%입니다(예시).</p>
      <p>정신력은 일부는 타고난 성향이고 일부는 길러집니다. 압박의 경험, 지지하는 코칭, 목표 설정, 심상, 자기 대화 같은 심리 기술로 기를 수 있습니다. 정직한 자기 보고에 의존하는 설문지로 측정합니다.</p>`,
    cam: { target: [ST.tough, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'toughcurve', look: {}, scene: 'tough',
    fig: "압박 속에서의 수행",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "자기 충족적 예언", sub: "현실이 되는 기대",
    body: `
      <p class="lede">자기충족적 예언은 스스로를 현실로 만드는 기대입니다. 선수에 대한 코치의 믿음이 선수를 대하는 방식을 바꾸고, 그 대우가 선수를 바꿉니다.</p>
      ${tbl(['stage', "일어나는 일"], M.PROPHECY.map(p => [p.name, p.is]))}
      <p>그림에서 가상의 두 선수는 같은 점수 ${M.PROPH.start}에서 시작합니다. 한 선수는 잘할 것이라는 기대를 받아 순환 한 바퀴마다 ${M.PROPH.up}점씩 오르고, 다른 선수는 어려워할 것이라는 기대를 받아 ${M.PROPH.down}점씩 떨어집니다. ${M.PROPH.laps}바퀴 뒤 두 선수는 ${M.prophHi(M.PROPH.laps)}와 ${M.prophLo(M.PROPH.laps)}에 있으며, 믿음에서 시작된 ${M.prophHi(M.PROPH.laps) - M.prophLo(M.PROPH.laps)}점의 차이가 생겼습니다(예시).</p>
      <p>선수가 스스로 그렇게 만들기도 합니다. 실패를 예상하는 선수는 훈련을 덜 하고 더 빨리 포기할 수 있습니다. 코치는 증거를 바탕으로 기대를 정하고, 모든 선수에게 피드백과 노력에 대한 칭찬을 주고, 첫인상을 되돌아봄으로써 이 부정적인 순환을 피할 수 있습니다.</p>
      <p><b>건강 결과</b>: 정신력은 스트레스에 더 잘 대처하는 것, 더 낮은 불안과 우울, 재활 이행도가 더 좋은 것과 관련이 있습니다. 하지만 통증이나 괴로움을 인정하지 못하게 하는 “강인한” 문화는 선수가 부상과 정신 건강 문제를 숨기게 만들 수 있습니다.</p>`,
    cam: { target: [ST.prophecy - 0.5, 5.4, 0], az: -6, el: 8, dist: 58 }, lit: 'loop', look: {}, scene: 'prophecy',
    fig: "자기 충족적 예언",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "귀인 이론", sub: "승리와 패배 설명하기",
    body: `
      <p class="lede">귀인은 사람들이 결과에 대해 내놓는 이유입니다. 와이너는 이를 <b>원인의 소재</b>(내적 또는 외적), <b>안정성</b>(안정적 또는 불안정), <b>통제 가능성</b>으로 분류했습니다.</p>
      ${tbl(['cause', 'locus', 'stability', 'control'], M.CAUSES.map(c => [c.name, c.locus, c.stab, c.ctrl]))}
      <p>그림은 각 설명을 해당하는 칸으로 보냅니다. 선수들은 <b>자기 고양 편향</b>을 보이는 경향이 있습니다. 승리는 내적 원인(능력, 노력)으로, 패배는 외적 원인(운, 상대)으로 돌리며, 이는 자존감을 지켜 줍니다.</p>
      <p>귀인은 다음에 일어날 일을 빚습니다. 패배를 <b>안정적인</b> 원인으로 돌리면 다음에도 같은 결과를 예상하게 됩니다. 패배를 <b>내적이고 안정적이며 통제할 수 없는</b> 원인(“나는 그냥 충분히 잘하지 못해”)으로 계속 돌리면 <b>학습된 무기력</b>, 곧 실패가 피할 수 없다는 믿음에 이를 수 있습니다. <b>귀인 재훈련</b>은 선수에게 실패를 통제 가능하고 불안정한 원인, 주로 노력과 전략으로 설명하도록 가르쳐 동기를 살려 둡니다.</p>`,
    cam: { target: [ST.attrib - 1, 6, 0], az: -6, el: 8, dist: 56 }, lit: 'event', look: {}, scene: 'attrib',
    fig: "와이너의 귀인",
  },
  {
    kicker: "C.3.1 · IB SEHS", title: "성취 동기", sub: "성공을 추구할까, 실패를 피할까",
    body: `
      <p class="lede">동기는 노력의 방향과 강도입니다. 앳킨슨의 성취 동기 이론은 모든 선수가 두 가지 동기를 동시에 가진다고 말합니다. <b>성취 욕구</b>(NAch, Ms)와 <b>실패 회피 욕구</b>(NAF, Maf)입니다.</p>
      <p>과제에 다가가는 경향은 동기, 성공 확률 Ps, 성공의 유인 가치 1 − Ps(어려운 과제를 이기면 기분이 더 좋음)에 달려 있습니다.</p>
      <p class="eq">T = (Ms − Maf) × Ps × (1 − Ps)</p>
      <p>풀이 예: Ms = ${M.NACH.ms}이고 Maf = ${M.NACH.maf}인 선수가 Ps = ${M.PS_EX}인 과제를 마주합니다. T = ${f(M.NACH.ms - M.NACH.maf, 1)} × ${M.PS_EX} × ${f(1 - M.PS_EX, 1)} = ${f(TS_EX, 3)}. Ps = 0.5에서는 ${f(M.tend(M.NACH, 0.5), 3)}이며, 이 선수가 느끼는 가장 큰 값입니다.</p>
      <ul>
        <li><b>높은 NAch</b>(빨강): 도전을 찾고, 성공 확률이 50:50에 가까운 과제를 좋아하며, 실패 뒤에도 끈질기게 하고, 위험을 감수하고, 피드백을 반깁니다.</li>
        <li><b>높은 NAF</b>(파랑): T가 음수이고, 50:50에서 가장 꺼립니다. 그래서 아주 쉬운 과제(성공이 확실함)나 불가능하게 어려운 과제(실패해도 부끄럽지 않음)를 고르고 빨리 포기합니다.</li>
      </ul>
      <p>코치는 알맞고 달성 가능한 난이도의 과제를 주고, 노력을 보상하고, 실패에 대한 처벌을 줄여 NAch를 높입니다.</p>`,
    cam: { target: [ST.achieve - 0.5, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'nach', look: {}, scene: 'achieve',
    fig: "성취 동기",
  },
  {
    kicker: "C.3.1 · IB SEHS HL", title: "과제 지향과 자아 지향", sub: "무엇을 성공으로 보는가",
    body: `
      <p class="lede">성취 목표 이론은 선수마다 성공을 판단하는 방식이 다르다고 말합니다. <b>과제 지향</b> 선수는 자기 자신과 비교해 판단합니다. 배우기, 나아지기, 개인 최고 기록입니다. <b>자아 지향</b> 선수는 다른 사람과 비교해 판단합니다. 이기기, 라이벌 앞서기, 더 유능해 보이기입니다. 둘은 독립적이어서 한 선수가 둘 다 높을 수 있습니다.</p>
      <p>그림은 가상의 5000 m 러너가 치른 ${M.RACES.length}번의 경기로 이루어진 한 시즌을 보여 줍니다. 기록은 ${M.mmss(M.RACES[0].t)}에서 ${M.mmss(M.RACES[M.RACES.length - 1].t)}로 ${M.GAIN} s 좋아졌지만, 출전 선수들이 더 강해져서 순위는 ${M.RACES[0].place}에서 ${M.RACES[M.RACES.length - 1].place}로 밀립니다.</p>
      <ul>
        <li>과제 지향(빨강)으로 읽으면 시즌은 꾸준한 성공입니다.</li>
        <li>자아 지향(파랑)으로 읽으면 실패처럼 보이며, 지각된 능력이 낮으면 불안, 도전 회피, 중도 포기로 이어집니다.</li>
      </ul>
      <p>과제 지향은 끈기, 노력, 즐거움, 스포츠맨십과, 높은 자아 지향은 특히 자신감이 낮을 때 불안과 부정행위의 높은 위험과 관련됩니다. 과제 지향과 자아 지향이 모두 높은 것이 엘리트 선수의 흔한 프로필입니다.</p>`,
    cam: { target: [ST.orient - 1, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'times', look: {}, scene: 'orient',
    fig: "한 시즌, 두 가지 해석",
  },
  {
    kicker: "C.3.2 · IB SEHS", title: "자기 결정성", sub: "내재적 동기와 외재적 동기",
    body: `
      <p class="lede"><b>내재적 동기</b>는 안에서 옵니다. 활동의 즐거움, 흥미, 도전을 위해 하는 것입니다. <b>외재적 동기</b>는 밖에서 옵니다. 보상, 트로피, 칭찬, 돈, 또는 처벌을 피하는 것입니다.</p>
      <p>자기결정 이론(데시와 라이언)은 동기를 얼마나 자기결정적인지에 따른 <b>연속선</b>으로 봅니다.</p>
      ${tbl(['regulation', "선수가 운동하는 이유…"], M.SDT.map(r => [r.name, r.is]))}
      <p>내재적인 끝으로 가는 움직임은 세 가지 <b>기본 심리 욕구</b>에 달려 있습니다. <b>자율성</b>(선택), <b>유능감</b>(할 수 있다는 느낌), <b>관계성</b>(소속감)입니다. 그림에서는 세 욕구가 한 시즌 동안 채워지고, 선수의 동기가 그에 따라 연속선을 미끄러집니다.</p>
      <p>더 자기결정적인 동기는 더 많은 노력, 끈기, 즐거움, 안녕감과 더 적은 중도 포기를 예측합니다. 코치는 선택지를 주고, 이유를 설명하고, 정보를 주는 피드백을 하고, 팀의 유대를 쌓아 이를 뒷받침합니다.</p>`,
    cam: { target: [ST.sdt - 0.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'regmark', look: {}, scene: 'sdt',
    fig: "자기 결정성 연속체",
  },
  {
    kicker: "C.3.2 · IB SEHS HL", title: "여섯 가지 소이론", sub: "자기 결정 이론의 구성 요소",
    body: `
      <p class="lede">자기결정 이론은 동기의 한 부분씩을 설명하는 여섯 개의 하위 이론으로 이루어져 있습니다.</p>
      ${tbl(['mini-theory', 'explains'], M.MINI.map(m => [m.name, m.is]))}
      <p>그림은 <b>인지 평가 이론</b>이 작동하는 모습을 보여 줍니다. 가상의 두 집단이 흥미 점수 ${M.CET.start}에서 시작합니다. ${M.CET.reward}주차에 둘 다 같은 보상을 받습니다. 보상이 <b>정보적</b>으로(선수가 유능하다고 알려 줌) 느껴지는 집단에서는 흥미가 ${M.CET.info} 쪽으로 오르고, <b>통제적</b>으로(“이걸 위해 뛰는 거야”) 느껴지는 집단에서는 ${M.CET.ctrl} 쪽으로 떨어집니다. ${lastW}주차에는 각각 ${f(M.cet(M.CET.info, lastW))}과 ${f(M.cet(M.CET.ctrl, lastW))}에 이릅니다(예시).</p>
      <p>그러므로 같은 트로피, 장학금, 칭찬이라도 주어지고 받아들여지는 방식에 따라 내재적 동기를 높이거나 낮출 수 있습니다. <b>유기체적 통합 이론</b>은 부모의 인정을 받으려고 훈련하던 어린 선수가 점차 스스로 체력의 가치를 느끼게 되듯이, 외재적 이유가 어떻게 내면화되는지를 설명합니다.</p>`,
    cam: { target: [ST.mini - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'info', look: {}, scene: 'mini',
    fig: "인지 평가 이론",
  },
  {
    kicker: "C.3.3 · IB SEHS", title: "동기 분위기", sub: "숙달 또는 수행",
    body: `
      <p class="lede">동기 분위기는 코치(그리고 부모와 팀 동료)가 무엇을 성공으로 칠지에 대해 만드는 분위기입니다.</p>
      <ul>
        <li><b>숙달</b>(과제 관여) 분위기는 노력, 향상, 협력에 보상합니다. 실수는 배움의 일부이고 모든 선수에게 역할이 있습니다.</li>
        <li><b>수행</b>(자아 관여) 분위기는 이기는 것과 최고가 되는 것에 보상합니다. 실수는 벌을 받고, 관심은 가장 뛰어난 선수에게 쏠리며, 선수들은 서로 비교됩니다.</li>
      </ul>
      <p>그림에서 코치의 분위기가 둘 사이를 오가며 네 가지 결과가 뒤따릅니다(100점 만점의 예시 점수).</p>
      ${tbl(['outcome', "수행 분위기", "숙달 분위기"], M.OUTCOMES.map(o => [o.name, o.lo, o.hi]))}
      <p>숙달 분위기는 특히 어린 선수에게서 더 많은 즐거움, 노력, 끈기, 더 적은 불안과 중도 포기와 일관되게 관련됩니다. 이를 만드는 한 틀이 TARGET입니다. <b>T</b>asks(과제), <b>A</b>uthority(권한), <b>R</b>ecognition(인정), <b>G</b>rouping(집단 구성), <b>E</b>valuation(평가), <b>T</b>ime(시간)을 어떻게 짜느냐에 관한 것입니다.</p>`,
    cam: { target: [ST.climate - 0.5, 5.5, 0], az: -6, el: 8, dist: 60 }, lit: 'slider', look: {}, scene: 'climate',
    fig: "동기 분위기",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "각성과 불안", sub: "인지적 불안과 신체적 불안",
    body: `
      <p class="lede"><b>각성</b>은 깊은 잠에서 강한 흥분에 이르는 일반적인 신체적, 정신적 활성화입니다. 중립적입니다. <b>불안</b>은 높은 각성에 따라오는 걱정과 초조의 부정적인 정서 상태입니다.</p>
      <ul>
        <li><b>특성 불안</b>: 상황을 위협으로 보는 안정적인 경향. <b>상태 불안</b>: 지금 이 순간 얼마나 불안한지로, 순간마다 달라집니다.</li>
        <li><b>인지 불안</b>: 정신적인 부분으로, 수행에 대한 걱정과 부정적인 생각.</li>
        <li><b>신체 불안</b>: 신체적인 부분으로, 느껴지는 몸의 반응. 높아진 심박수, 속이 울렁거림, 땀 나는 손바닥, 근육 긴장.</li>
      </ul>
      <p>다차원 불안 이론은 둘이 서로 다르게 행동한다고 말합니다. 그림(예시)은 시합 전 한 주를 보여 줍니다. 인지 불안은 며칠 전부터 높고 천천히 오릅니다. 신체 불안은 시작 직전까지 낮다가 정점에 이르고, 경기가 시작되면 내려갑니다. 자신감은 일정하게 나타냈습니다.</p>
      <p>이 이론은 인지 불안이 커질수록 수행이 꾸준히 떨어지고, 신체 불안에는 역U 모양을 따르며, 자신감에는 올라간다고 예측합니다. 불안은 설문지(자기 보고), 생리 지표(심박수, 코르티솔), 관찰로 측정합니다.</p>`,
    cam: { target: [ST.anxiety - 0.5, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'cog', look: {}, scene: 'anxiety',
    fig: "경기 전 한 주",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "추동 이론과 역U자 가설", sub: "각성과 수행",
    body: `
      <p class="lede">각성을 수행과 연결하는 두 개의 오래된 이론이 있습니다.</p>
      <p><b>욕구 이론</b>: 수행 = 습관 × 욕구, <b>P = H × D</b>. 각성이 높아지면 <b>우세 반응</b>(가장 잘 학습된 반응)이 일어날 가능성이 높아집니다. 숙련자는 그 반응이 정확하므로 수행이 계속 오르고, 초보자는 그 반응이 틀리는 경우가 많아 각성이 오히려 나쁘게 작용합니다(왼쪽 그래프, 예시). 예: H = ${M.DRIVE_EX.h}, D = ${M.DRIVE_EX.d}이면 P = ${f(DRIVE_P, 2)}입니다. 이 이론은 아주 높은 각성에서 무너지는 숙련자를 설명하지 못합니다.</p>
      <p><b>역U 가설</b>: 각성이 중간 정도의 <b>최적</b> 수준까지 오르면 수행이 좋아지다가 그 뒤에는 떨어집니다. 최적점은 과제와 수행자에 따라 달라집니다(오른쪽 그래프).</p>
      ${tbl(['task', 'optimum', 'why'], M.TASKS.map(t => [t.name, t.opt < 0.4 ? 'low' : t.opt < 0.6 ? 'moderate' : 'high', t.is]))}
      <p>숙련자와 외향적인 사람은 초보자와 내향적인 사람보다 더 높은 각성을 견디는 경향이 있습니다. 비판점은, 정점 뒤의 하락을 완만하고 대칭으로 나타낸다는 것, 그리고 각성을 하나로 다루어 인지 불안과 신체 불안의 차이를 무시한다는 것입니다.</p>`,
    cam: { target: [ST.arousal - 0.5, 5.2, 0], az: -6, el: 8, dist: 74 }, lit: 'performer', look: {}, scene: 'arousal',
    fig: "추동 이론과 역U자 가설",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "카타스트로피 이론", sub: "수행이 무너질 때",
    body: `
      <p class="lede">파국 이론(하디와 페이지)은 역U 가설에 인지 불안을 더합니다. 수행은 생리적 각성 <i>그리고</i> 인지 불안에 함께 달려 있습니다.</p>
      <ul>
        <li><b>인지 불안이 낮으면</b>(회색) 각성과 수행은 완만한 역U를 따릅니다.</li>
        <li><b>인지 불안이 높으면</b>(빨강) 각성이 오를 때 처음에는 수행이 차분한 곡선보다도 높게 좋아집니다. 하지만 어느 지점을 넘으면 서서히 떨어지는 것이 아니라 갑자기 크게 떨어지는 <b>파국</b>이 일어납니다.</li>
      </ul>
      <p>그림에서 수행자를 따라가 보세요. 위쪽 곡선을 오르다가 각성 ${M.CAT.peak}에서 무너지고, 이어서 아래쪽 가지에 있습니다. 각성을 조금 낮춘다고 수행이 돌아오지 않습니다. 수행자가 위쪽 곡선으로 돌아오려면 각성이 붕괴 지점보다 훨씬 낮아져야 합니다(여기서는 ${M.CAT.back}). 이 지연을 <b>이력 현상</b>이라고 합니다.</p>
      <p>실전 교훈: 파국에서 선수는 회복하기 전에 몸을 이완하고(호흡, 근육 이완) 생각을 다시 짜야(걱정 줄이기) 합니다. 이는 숙련된 수행자가 압박에서 갑자기 무너지는 “초킹”을 설명합니다.</p>`,
    cam: { target: [ST.catastrophe, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'catperf', look: {}, scene: 'catastrophe',
    fig: "카타스트로피 이론",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "최적 기능 영역", sub: "개인별 영역(IZOF)",
    body: `
      <p class="lede">하닌의 개인별 최적 기능 영역(IZOF) 모형은 선수마다 가장 잘 수행하는 경기 전 불안의 <b>영역</b>이 따로 있다고 말합니다. 하나의 점이 아니라 대역이며, 낮은 곳부터 높은 곳까지 어디에든 있을 수 있습니다.</p>
      ${tbl(['athlete', "영역(20–80 척도)"], M.ATHLETES.map(a => [a.name, `${a.zone[0]}–${a.zone[1]}`]))}
      <p>그림에서 하나의 불안 수치가 가상의 세 선수의 눈금을 따라 움직이며, 각 점은 그 선수의 영역 안에서만 빨갛게 켜집니다. ${M.IZ_EX}이라는 수치는 ${M.ATHLETES.filter(a => M.inZone(a, M.IZ_EX)).map(a => a.name.toLowerCase()).join(', ')}에게는 이상적이지만, ${M.ATHLETES[0].name.toLowerCase()}에게는 너무 높고 ${M.ATHLETES[2].name.toLowerCase()}에게는 너무 낮습니다.</p>
      <p>역U와 달리 IZOF는 모두에게 중간 정도가 최적이라고 가정하지 않습니다. 코치는 선수의 최고와 최악의 수행 전 불안 점수로 각자의 영역을 찾고, 불안을 그 영역 안으로 올리거나 내리도록 돕습니다. 이후의 판은 불안만이 아니라 긍정적 정서와 부정적 정서도 포함합니다.</p>`,
    cam: { target: [ST.izof + 0.5, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'reading', look: {}, scene: 'izof',
    fig: "개인별 영역",
  },
  {
    kicker: "C.4.2 · IB SEHS", title: "대처", sub: "문제 중심과 정서 중심",
    body: `
      <p class="lede">스트레스는 선수가 자신에게 가해지는 요구가 이를 감당할 자원보다 크다고 지각할 때 생깁니다. 평가에 달려 있습니다. 같은 결승전이 한 선수에게는 위협이고 다른 선수에게는 도전입니다.</p>
      <p>그림에서는 요구(${M.DEMANDS.join(', ').toLowerCase()})가 저울대 한쪽에 쌓여 스트레스 쪽으로 기울고, 이어서 자원과 대처(${M.RESOURCES.join(', ').toLowerCase()})가 다시 수평으로 되돌립니다.</p>
      <p><b>대처</b>는 이 요구를 다루려는 의식적인 노력입니다.</p>
      ${tbl(['strategy', 'acts', 'examples'], M.COPE.map(c => [c.name, c.acts, c.ex]))}
      <p>대부분의 선수는 여러 가지를 섞어 씁니다. 대처 기술은 신체 기술처럼 배우고 연습할 수 있습니다. 예를 들어 경기에서 쓰기 전에 훈련 때 호흡 루틴을 미리 연습합니다.</p>`,
    cam: { target: [ST.coping, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'beam', look: {}, scene: 'coping',
    fig: "요구와 자원",
  },
  {
    kicker: "C.4.2 · IB SEHS HL", title: "상황에 맞는 대처", sub: "통제할 수 있는 스트레스 요인과 통제할 수 없는 스트레스 요인",
    body: `
      <p class="lede">모든 상황에서 가장 좋은 대처 전략은 없습니다. 효과는 스트레스 요인을 바꿀 수 있는지에 달려 있습니다. 이것이 <b>적합도</b> 개념입니다.</p>
      <ul>
        <li><b>통제할 수 있는</b> 요인(약한 기능, 상대의 전술을 모름): 원인에 직접 대응하면 없앨 수 있으므로 <b>문제 중심</b> 대처가 가장 효과적입니다.</li>
        <li><b>통제할 수 없는</b> 요인(날씨, 심판의 판정, 이미 일어난 부상): 원인은 바꿀 수 없어도 그에 대한 반응은 바꿀 수 있으므로 <b>정서 중심</b> 대처가 가장 효과적입니다.</li>
      </ul>
      <p>그림은 ${M.STRESSORS.length}개의 스트레스 요인을 차례로 분류합니다.</p>
      ${tbl(['stressor', 'controllable?', "가장 잘 맞음"], M.STRESSORS.map(z => [z.name, z.ctrl ? 'yes' : 'no', z.ctrl ? 'problem-focused' : 'emotion-focused']))}
      <p>어긋나면 실패하기 쉽습니다. 심판이 판정을 바꾸도록 따지는 것은 에너지를 낭비하고 좌절감만 키우며, 약한 서브를 두고 마음만 이완하면 서브는 약한 채로 남습니다. 대처의 효과는 스트레스를 줄이는지, 수행을 지키는지, 장기적인 건강에 좋은지로도 판단합니다. 회피는 잠깐은 도움이 되어도 장기적으로는 해로운 경우가 많습니다.</p>`,
    cam: { target: [ST.match - 1, 6, 0], az: -6, el: 8, dist: 60 }, lit: 'stressor', look: {}, scene: 'match',
    fig: "스트레스 요인에 맞춰 대처 고르기",
  },
  {
    kicker: "C.5.1 · IB SEHS", title: "목표 설정", sub: "세 수준의 SMART 목표",
    body: `
      <p class="lede">목표 설정은 주의를 이끌고, 노력을 끌어내며, 끈기를 높이고, 새 전략을 장려합니다. 목표는 <b>SMART</b>할 때 가장 쓸모 있습니다. ${M.SMART.map(s => s[1].toLowerCase()).join(', ')}.</p>
      ${tbl(['level', "평가 기준", "5000 m 선수의"], M.LEVELS.map(l => [l.name, l.is, l.ex]))}
      <p>결과 목표는 동기를 주지만 다른 사람에게 달려 있어서 그것만으로는 불안을 키울 수 있습니다. 수행 목표와 과정 목표는 선수가 통제할 수 있고 경기 중에 확인할 수 있습니다.</p>
      <p>풀이 예: ${M.RUN5K.d} m를 ${M.mmss(M.RUN5K.goal)}에 달린다는 목표 기록은 ${M.RUN5K.lap} m 트랙 ${M.LAPS}바퀴에 ${M.RUN5K.goal} s이므로, 과정 목표는 ${M.RUN5K.goal} ÷ ${M.LAPS} = 한 바퀴에 ${f(M.LAP_T, 1)} s, 또는 킬로미터당 ${f(M.KM_T)} s(${M.mmss(M.KM_T)})입니다. 그림에서 가상의 선수가 처음 ${M.SPLITS.length}바퀴의 랩 기록은 목표 페이스에서 ${f(Math.max(...M.SPLITS.map(t => Math.abs(t - M.LAP_T))), 1)} s 안에 머뭅니다.</p>
      <p>장기 목표는 단기 목표의 사다리를 거쳐 이루어지며, 목표는 적어 두고, 공유하고, 지지받고, 점검할 때 가장 잘 작동합니다.</p>`,
    cam: { target: [ST.goals - 1.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'splits', look: {}, scene: 'goals',
    fig: "랩별 목표 페이스",
  },
  {
    kicker: "C.5.1 · IB SEHS HL", title: "목표 설정의 역설", sub: "목표가 역효과를 낼 때와 그 조정",
    body: `
      <p class="lede">구체적이고 어려운 목표는 대체로 쉬운 목표나 “최선을 다하세요”보다 더 나은 수행으로 이어집니다. 그러나 같은 목표가 해가 될 수도 있습니다. 이 긴장이 목표 설정의 역설입니다.</p>
      <ul>
        <li>너무 쉬운 목표는 노력을 거의 끌어내지 못합니다.</li>
        <li>비현실적이 되는 목표는 헌신을 낮춥니다. 목표가 손에 닿지 않아 보이면 노력과 자신감이 떨어지고, 거듭 놓치면 동기가 손상됩니다.</li>
        <li>결과 목표는 불안을 높이고 주의를 기능이 아닌 결과로 좁힐 수 있습니다. 아직 배우는 복잡한 과제에서는 어려운 수행 목표가 학습을 늦추기도 합니다.</li>
      </ul>
      <p>그림(예시)은 목표 난이도를 훑습니다. 난이도가 오를수록 수행이 오르고 헌신은 높게 유지되다가, 난이도가 ${M.GOAL.knee}를 넘으면 헌신이 무너지며 수행이 떨어집니다.</p>
      <p><b>목표 조정</b>이 이 역설의 많은 부분을 풀어 줍니다. 목표를 정기적으로 점검하여 질병, 부상, 고원 뒤에는 낮추고, 빠른 진전 뒤에는 올리고, 불안이 높을 때는 과정 목표로 옮깁니다. 유연하고 점검되는 목표는 선수를 어렵지만 현실적인 영역에 머물게 합니다.</p>`,
    cam: { target: [ST.paradox, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'perf', look: {}, scene: 'paradox',
    fig: "목표 난이도와 헌신",
  },
  {
    kicker: "C.5.2 · IB SEHS HL", title: "심상", sub: "PETTLEP, 내부와 외부",
    body: `
      <p class="lede">심상은 보기, 듣기, 움직임을 느끼기(운동 감각), 심지어 냄새까지 모든 감각을 써서 마음속에 경험을 만들거나 다시 만드는 것입니다. 선수들은 기능을 배우고 연습하고, 전략을 짜고, 경기를 준비하고, 각성을 조절하고, 자신감을 쌓는 데 심상을 씁니다.</p>
      <p>움직임을 떠올리면 실제로 할 때와 같은 뇌 영역 여럿이 활성화되어 운동 프로그램이 강화되기 때문이기도 하고, 자신감과 불안에 미치는 효과 때문이기도 해서 심상이 효과를 냅니다.</p>
      <p><b>PETTLEP</b> 모형은 심상을 실제와 최대한 가깝게 만드는 일곱 가지 지침을 줍니다.</p>
      ${tbl(['', 'guideline'], M.PETTLEP.map(([n, is]) => [n, is]))}
      <p><b>관점</b>: <b>내적</b> 심상은 ${M.VIEWS[0].is}이고, <b>외적</b> 심상은 ${M.VIEWS[1].is}입니다. 그림에서는 관점이 선수의 눈에서 관찰자의 위치로 바깥으로 이동합니다. 내적 관점은 타이밍과 운동 감각 단서를 느끼는 데, 외적 관점은 자세와 모양(체조 선수의 라인)을 확인하는 데 알맞습니다. 실제 루틴이 ${M.SHOT.real} s 걸린다면 상상 속 루틴도 그래야 합니다(타이밍).</p>`,
    cam: { target: [ST.imagery - 0.5, 5.5, 0], az: -6, el: 8, dist: 62 }, lit: 'eye', look: {}, scene: 'imagery',
    fig: "심상",
  },
];

const fact = (t, ...facts) => ({ text: t, facts: () => facts });
export const PLATES = {
  eysenck: fact("아이젠크의 성격 두 차원.", ['across', "내향에서 외향으로"], ['up', "안정에서 신경증으로"]),
  trait: fact("특성: 선수가 보통 놓이는 위치.", ['position', `${M.TRAIT[0]}, ${M.TRAIT[1]}`]),
  behavior: { text: "행동: 상황에 따라 달라진 특성, B = f(P, E).", facts: s => [['situation', M.SITUATIONS[M.cycle(s, 'traits', 3).k].name]] },
  ...Object.fromEntries(M.SITUATIONS.map((st, i) => [`sit${i}`, fact(`${st.name}: 선수가 만나는 환경 하나.`, ['shift', `${st.d[0]}, ${st.d[1]}`])])),
  hoop: fact("링: 슛의 목표.", ['aim', "모델과 관찰자가 같습니다"]),
  model: fact("모델의 슛: 따라 할 행동.", ['model', "숙련되고, 지위가 높고, 비슷한 사람"]),
  observer: { text: "관찰자의 시도.", facts: s => { const k = M.cycle(s, 'social', 4).k; return [['attempt', k + 1], ['error', `첫 시도의 ${f(100 * M.miss(k) / M.MISS0)}%`]]; } },
  ...Object.fromEntries(M.BANDURA.map(b => [b.key, fact(`${b.name}: ${b.is}.`, ['process', b.name])])),
  toughcurve: fact("정신력이 강한 선수: 압박 속에서도 수행이 유지됩니다.", ["최대 압박일 때", `${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%`]),
  lesscurve: fact("정신력이 덜 강한 선수: 수행이 떨어집니다.", ["최대 압박일 때", `${f(100 * M.toughPerf(M.TOUGH.lo, 1))}%`]),
  ...Object.fromEntries(M.FOURC.map((c, i) => [`c${i}`, fact(`${c.name}: ${c.is}.`, ["다음 중 하나", "4C"])])),
  ...Object.fromEntries(M.PROPHECY.map(p => [p.key, fact(`${p.name}: ${p.is}.`, ['stage', p.name])])),
  loop: fact("순환: 한 바퀴를 돌 때마다 기대가 강해집니다.", ["표시된 랩", M.PROPH.laps]),
  scores: fact("같은 출발점에서 시작한 두 선수.", ['start', M.PROPH.start], ["헨레고리 이후", `${M.prophHi(M.PROPH.laps)} and ${M.prophLo(M.PROPH.laps)}`]),
  ...Object.fromEntries(M.CAUSES.map(c => [c.key, fact(`${c.name}: 하나의 귀인.`, ['locus', c.locus], ['stability', c.stab], ['control', c.ctrl])])),
  event: { text: "결과에 대한 선수의 설명.", facts: s => { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k]; return [['result', e.win ? 'win' : 'loss'], ['cause', M.CAUSES[e.cause].name]]; } },
  nach: fact("높은 성취 욕구.", ["Ms, Maf", `${M.NACH.ms}, ${M.NACH.maf}`], ["가장 강한 지점", "Ps = 0.5"]),
  naf: fact("높은 실패 회피 욕구.", ["Ms, Maf", `${M.NAF.ms}, ${M.NAF.maf}`], ["가장 덜 꺼림", "아주 쉽거나 아주 어려운 과제"]),
  times: fact("과제 지향: 그 선수의 기록.", ["향상된 정도", `${M.GAIN} s`]),
  places: fact("자아 지향: 그 선수의 순위.", ["첫 번째 경기", M.RACES[0].place], ["마지막 경기", M.RACES[M.RACES.length - 1].place]),
  ...Object.fromEntries(M.SDT.map((r, i) => [`reg${i}`, fact(`${r.name} 조절: ${r.is}.`, ['type', r.type])])),
  regmark: { text: "연속선 위의 선수의 동기.", facts: s => [['now', M.SDT[M.regIdx(M.regAt(M.U(s, 'sdt')))].name]] },
  needs: { text: "세 가지 기본 욕구.", facts: s => M.NEEDS.map((n, i) => [n.toLowerCase(), `${f(100 * M.needs(M.U(s, 'sdt'))[i])}% 충족`]) },
  info: fact("정보로 느껴지는 보상.", [`week ${lastW}`, f(M.cet(M.CET.info, lastW))]),
  ctrl: fact("통제로 느껴지는 보상.", [`week ${lastW}`, f(M.cet(M.CET.ctrl, lastW))]),
  reward: fact("보상이 주어집니다.", ['week', M.CET.reward]),
  slider: { text: "코치가 만드는 분위기.", facts: s => [['mastery', `${f(100 * M.climateAt(M.U(s, 'climate')))}%`]] },
  outcomes: { text: "선수들이 보고하는 것(예시).", facts: s => { const m = M.climateAt(M.U(s, 'climate')); return M.OUTCOMES.map(o => [o.name.toLowerCase(), f(M.outcome(o, m))]); } },
  cog: fact("인지적 불안: 걱정.", ['pattern', "며칠 전에는 높고 서서히 올라갑니다"]),
  som: fact("신체적 불안: 몸의 반응.", ['pattern', "출발 직전에 최고조에 이르렀다가 내려갑니다"]),
  conf: fact('Self-confidence.', ['here', 'steady']),
  today: { text: "오늘날.", facts: s => [["경기까지 남은 일수", f(-M.dayAt(M.U(s, 'anxiety')), 1)]] },
  drive: fact("추동 이론: P = H × D.", ['example', `${M.DRIVE_EX.h} × ${M.DRIVE_EX.d} = ${f(DRIVE_P, 2)}`]),
  invu: { text: "언급된 과제에 대한 역U자.", facts: s => { const t = M.TASKS[M.cycle(s, 'arousal', M.TASKS.length).k]; return [['task', t.name], ['optimum', t.is.split(': ')[1]]]; } },
  performer: fact("수행자의 각성이 오르내립니다.", ['best', "최적 지점에서"]),
  calm: fact("낮은 인지 불안: 완만한 역U.", ['peak', "중간 정도의 각성"]),
  upper: fact("높은 인지적 불안.", ["무너지는 지점", `arousal ${M.CAT.peak}`]),
  fall: fact("무너짐과 되돌아오는 길.", ["떨어지는 지점", M.CAT.peak], ["회복되는 지점", M.CAT.back]),
  catperf: { text: "높은 인지 불안 속의 수행자.", facts: s => [['arousal', f(M.catPath(M.U(s, 'catastrophe')).a, 2)]] },
  ...Object.fromEntries(M.ATHLETES.map((a, i) => [`ath${i}`, fact(`${a.name}: 최적 기능 영역.`, ['zone', `${a.zone[0]}–${a.zone[1]}`])])),
  reading: { text: "경기 전 불안 측정값.", facts: s => [['score', f(M.anxAt(M.U(s, 'izof')))]] },
  pivot: fact("선수의 평가.", ["스트레스는 다음일 때 생깁니다", "요구가 자원보다 클 때"]),
  beam: fact("요구와 자원의 균형.", ['coping', "이것을 맞춥니다"]),
  demands: fact("지각된 요구.", ['here', M.DEMANDS.length]),
  resources: fact("지각된 자원과 대처.", ['here', M.RESOURCES.length]),
  cellcp: fact("통제할 수 있는 스트레스 요인, 문제 중심 대처.", ['fit', 'good']),
  cellce: fact("통제할 수 있는 스트레스 요인, 정서 중심 대처.", ['fit', 'poor']),
  cellup: fact("통제할 수 없는 스트레스 요인, 문제 중심 대처.", ['fit', 'poor']),
  cellue: fact("통제할 수 없는 스트레스 요인, 정서 중심 대처.", ['fit', 'good']),
  stressor: { text: "스트레스 요인.", facts: s => { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return [['stressor', z.name], ['controllable', z.ctrl ? 'yes' : 'no']]; } },
  pace: fact("목표 페이스.", ["랩당", `${f(M.LAP_T, 1)} s`], ["km당", M.mmss(M.KM_T)]),
  splits: fact("그 선수의 랩 기록(가상).", ['laps', M.SPLITS.length]),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lvl${i}`, fact(`${l.name}: ${l.is}.`, ['example', l.ex])])),
  unreal: fact("비현실적인 목표.", ['beyond', `difficulty ${M.GOAL.knee}`]),
  perf: fact("목표 난이도에 따른 수행(예시).", ["가장 좋은 지점", `difficulty ${M.GOAL.knee}`]),
  commit: fact("목표에 대한 헌신.", ["이후 떨어짐", `difficulty ${M.GOAL.knee}`]),
  athlete: fact("자유투를 떠올리는 선수.", ['routine', `${M.SHOT.real} s`]),
  hoop2: fact("링.", ['imaged', "실제 경기장과 같게"]),
  ball: fact("떠올린 슛.", ['speed', "실제 시간"]),
  eye: { text: "심상의 관점.", facts: s => [['now', M.VIEWS[M.U(s, 'imagery') < 0.5 ? 0 : 1].name]] },
  ...Object.fromEntries(M.PETTLEP.map(([n, is], i) => [`pl${i}`, fact(`${n}: ${is}.`, ['letter', n[0]])])),
};
