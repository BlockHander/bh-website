// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const grade = s => M.GRADES[M.cycle(s, 'soft', 3).k];
const SESSION_TEXT = `${M.SESSION.min}분 세션을 ${M.SESSION.rpe}로 평가하면 ${M.SESSION.rpe} × ${M.SESSION.min} = ${M.SESSION_AU} 임의 단위(AU)`;
const week = s => M.weekAt(M.U(s, 'acwr'));

export const PAGES = [
  {
    kicker: "12장", title: "부상", sub: "내적 위험 요인과 외적 위험 요인",
    body: `
      <p class="lede">운동 중 부상의 대부분은 불운이 아닙니다. 조직에 걸린 부하가 조직이 견딜 수 있는 한도를 넘을 때 생기며, 선수의 안과 밖에 있는 여러 요인이 이 균형의 양쪽을 모두 바꿉니다.</p>
      <p><b>내인성</b> 위험 요인은 선수 자신에게 있고, <b>외인성</b> 위험 요인은 밖에서 옵니다. 그림은 각각을 차례로 밝혀 줍니다.</p>
      ${tbl(['factor', 'type', "중요한 이유"], M.RISKS.map(r => [r.name, r.kind, r.why]))}
      <p>요인들은 겹칩니다. 지친 선수(내인성)가 젖은 경기장(외인성)에서, 경기가 빽빽한 한 주의 끝(외인성)에 뛰면, 요인 하나만 볼 때보다 위험이 훨씬 높습니다. 이전 부상은 가장 강한 단일 예측 요인이며, 그래서 완전한 재활이 그토록 중요합니다.</p>
      <p>바꿀 수 있는 요인(체력, 기술, 부하, 장비, 경기장 바닥)도 있고 바꿀 수 없는 요인(나이, 성별, 이전 부상)도 있습니다. 예방은 앞의 요인에 집중하고, 뒤의 요인은 선별 검사로 찾아내어 위험한 선수에게 더 신경 쓰도록 합니다.</p>`,
    cam: { target: [ST.risk, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'previous', look: {}, scene: 'risk',
    fig: "부상의 위험 요인",
  },
  {
    kicker: "B.3.1 · IB SEHS HL", title: "급성 부상과 과사용 부상", sub: "큰 부하 한 번, 또는 작은 부하 여러 번",
    body: `
      <p class="lede">모든 조직에는 한계, 즉 무너지기 전까지 견딜 수 있는 부하가 있습니다. 부상이 급성인지 만성인지는 이 한계를 어떻게 넘었느냐에 따라 달라집니다.</p>
      <ul>
        <li><b>급성</b> 부상은 하나의 분명한 사건으로 갑자기 일어납니다. 한계를 훨씬 넘는 한 번의 부하(태클, 넘어짐, 어긋난 착지)가 원인입니다. 통증과 부기가 즉시 나타납니다. 염좌, 근육 좌상, 골절, 탈구, 뇌진탕은 대개 급성입니다.</li>
        <li><b>만성(과사용)</b> 부상은 한계 안에 충분히 드는 부하가 반복되며 서서히 쌓입니다. 세션 사이에 조직이 완전히 회복되지 못하면 한계가 조금씩 내려가, 평범한 부하도 감당하지 못하게 됩니다. 부상이 일어나는 단 한 순간은 없으며, 통증은 운동 중이나 운동 뒤에 약하게 시작해 점점 심해집니다.</li>
      </ul>
      <p>오른쪽 예시 패널에서는 매일의 세션이 조직에 새 한계의 ${M.REP.load}만큼 부하를 줍니다. 세션마다 한계가 ${M.REP.damage} 줄지만 하루의 회복으로 되찾는 것은 ${M.REP.repair}뿐이어서, 하루에 ${f(M.REP.damage - M.REP.repair, 3)}씩 순손실이 생깁니다. 한계는 (${M.CAP0} − ${M.REP.load}) ÷ ${f(M.REP.damage - M.REP.repair, 3)} = ${M.N_FAIL}번의 세션 만에 ${M.CAP0}에서 ${M.REP.load}로 떨어지고, ${M.N_FAIL}일째에는 평소의 세션이 부상을 일으킵니다.</p>
      ${tbl(["과사용 부상", "전형적인 사례"], M.OVERUSE.map(o => [o.name, o.ex]))}
      <p>과사용 부상은 대부분 훈련 실수에서 옵니다. 너무 많이, 너무 빨리, 너무 자주, 휴식은 너무 적게 하는 것입니다. 지구력 종목, 반복 동작이 많은 종목, 그리고 뼈와 힘줄 부착부가 자라는 어린 선수에게 흔합니다.</p>`,
    cam: { target: [ST.overuse - 0.4, 3.0, 0], az: -6, el: 8, dist: 60 }, lit: 'overuse', look: {}, scene: 'overuse',
    fig: "급성과 과사용의 비교",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "연부 조직 부상", sub: "염좌, 근육 손상, 타박상",
    body: `
      <p class="lede">연부 조직(인대, 근육, 힘줄)이 가장 자주 다칩니다. 부상 이름은 손상된 조직에 따라 붙습니다.</p>
      ${tbl(['injury', 'tissue', 'example'], M.SOFT.map(x => [x.name, x.tissue, x.ex]))}
      <p>염좌와 근육 좌상은 조직이 얼마나 찢어졌는지에 따라 <b>등급</b>을 나눕니다. 그림에서는 등급이 오를수록 인대와 근육-힘줄 단위의 콜라겐 섬유가 찢어집니다.</p>
      ${tbl(['grade', 'damage'], M.GRADES.map(g => [g.g, g.is]))}
      <p><b>타박상</b>은 멍입니다. 직접 맞은 충격으로 근육이 뼈에 눌리고, 출혈(혈종)이 조직에 번집니다. 깊은 허벅지 타박상을 너무 일찍 마사지하거나 따뜻하게 하면 근육 속에 뼈가 생길 수 있고(골화성 근염), 이것이 초기에 부드럽게 처치하는 이유 중 하나입니다.</p>
      <p>근육 좌상은 두 관절에 걸친 근육이 빠른 속도로 신장성 수축을 할 때 가장 흔합니다. 달리기에서는 햄스트링, 박차고 나갈 때는 종아리(비복근)입니다. 인대 염좌는 발이 안쪽으로 구르는(내번) 발목에서 가장 흔합니다.</p>`,
    cam: { target: [ST.soft - 1, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'sprain', look: {}, scene: 'soft',
    fig: "염좌, 근육 손상, 타박상",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "뼈 부상: 골절", sub: "뼈가 부러지는 방식, 그리고 부러진 모양으로 힘을 알 수 있는 이유",
    body: `
      <p class="lede">골절은 뼈가 부러진 것입니다. 힘의 방향과 종류는 골절의 모양에 흔적을 남깁니다.</p>
      ${tbl(['fracture', "겉모습과 원인"], M.FRACTURES.map(x => [x.name, x.is]))}
      <p>골절은 또 <b>폐쇄성</b>(단순)과 <b>개방성</b>(복합)으로도 나뉩니다. 폐쇄성은 ${M.OPEN_CLOSED.closed}, 개방성은 ${M.OPEN_CLOSED.open}.</p>
      <p>징후: 뼈의 한 지점의 통증, 부기, 변형, 기능 상실, 때로는 갈리는 느낌(염발음). X선으로 확인하며, 피로 골절은 2~3주 동안 보이지 않을 수 있고 MRI나 골 스캔으로는 더 일찍 찾습니다.</p>
      <p><b>피로 골절</b>은 과사용 부상입니다. 반복된 부하가 뼈가 재형성되는 속도보다 빠르게 미세 손상을 일으킵니다. 달리는 거리를 갑자기 늘린 러너(경골, 중족골)에게 흔하고, 에너지 가용성이 낮을 때, 또 여성 선수에서는 월경 이상(낮은 골밀도)이 있을 때 더 잘 생깁니다.</p>`,
    cam: { target: [ST.bone, 3.6, 0], az: -6, el: 8, dist: 64 }, lit: 'transverse', look: {}, scene: 'bone',
    fig: "골절의 종류",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "관절 부상", sub: "ACL, 반월판, 탈구",
    body: `
      <p class="lede">관절은 인대, 연골, 주위의 근육이 붙들고 있습니다. 관련된 조직이 천천히 낫거나 낫지 않기 때문에, 관절 부상은 한 시즌을 끝내기도 합니다.</p>
      <p><b>전방십자인대(ACL).</b> 무릎 안에서 ACL은 대퇴골 뒤쪽에서 경골 앞쪽으로 이어져, 경골이 대퇴골 아래에서 앞으로 미끄러지는 것을 막습니다(후방십자인대는 뒤로 미끄러지는 것을 막습니다). 그림에서는 임상(라크만) 검사처럼 경골을 앞으로 당겨 놓았습니다. ACL이 온전하면 약 ${M.KNEE.normal} mm 움직이고, 파열되면 훨씬 더 움직입니다(예시 수치). 관절계측기로 잰 좌우 차이가 ${M.SIDE_DIFF} mm 이상이면 파열을 의심합니다.</p>
      <p>ACL 파열의 대부분은 <b>비접촉성</b>이며, 다음 동작 중에 일어납니다.</p>
      <ul>${M.ACL_RISK.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>파열된 ACL은 저절로 낫지 않습니다. 방향 전환이 많은 종목으로 돌아가려는 선수는 보통 힘줄 이식으로 재건술을 받고, 9개월 이상 재활을 합니다. 무릎에 걸리는 부하를 퍼뜨리는 연골 완충재인 <b>반월상연골</b>도 비틀리면서 같이 찢어지는 일이 많습니다.</p>
      <p><b>탈구</b>: 관절의 뼈가 접촉을 완전히 잃고 어긋난 것입니다(일부만 어긋나면 아탈구). 가장 흔한 것은 어깨로, 뻗은 채 바깥으로 돌아간 팔로 넘어졌을 때 상완골두가 얕은 관절와에서 앞으로 밀려 나옵니다. 인대와 관절낭이 늘어나거나 찢어지므로 다시 일어날 수 있습니다.</p>`,
    cam: { target: [ST.knee + 0.4, 4.2, 0], az: -10, el: 8, dist: 40 }, lit: 'acl', look: {}, scene: 'knee',
    fig: "무릎의 ACL",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "뇌진탕", sub: "충격으로 생기는 뇌 손상: 단계적인 운동 복귀",
    body: `
      <p class="lede">뇌진탕은 머리를 맞거나, 머리를 흔드는 몸의 충격으로 생기는 뇌 손상입니다. 대부분은 의식을 잃지 않으며, 그래서 많은 경우가 놓칩니다.</p>
      <p>뇌는 두개골 안에서 뇌척수액에 떠 있습니다. 머리를 맞거나 갑자기 멈추면 두개골의 속도가 먼저 변하고, 뇌는 뒤처져 충격받은 쪽의 두개골에 부딪친 뒤(<b>충격부 손상</b>) 반대쪽으로 튕겨 부딪칩니다(<b>반대편 손상</b>). 머리가 회전하면 신경 섬유도 전단됩니다. 손상은 뇌세포가 작동하는 방식에 생기며, 보통의 촬영으로는 보이지 않습니다.</p>
      <p>징후와 증상은 곧바로 또는 몇 시간에 걸쳐 나타날 수 있습니다.</p>
      <ul>${M.SIGNS.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>원칙은 <b>"의심스러우면 쉬게 하라"</b>입니다. 뇌진탕이 의심되는 선수는 경기에서 빠지고 그날은 돌아오지 않습니다. 회복 전의 두 번째 충격은 훨씬 심각할 수 있습니다. 복귀는 단계적 전략을 따르며, 각 단계에 최소 ${M.STEP_H} 시간을 쓰고 증상이 돌아오면 한 단계 뒤로 물러납니다.</p>
      ${tbl(['step', 'stage', 'activity'], M.RTS.map(r => [r.step, r.name, r.is]))}
      <p>그러므로 모든 단계를 첫 시도에 통과하더라도, 운동 복귀는 1단계를 시작한 뒤 빨라야 ${M.MIN_DAYS}일째에 가능합니다. 어린이와 청소년은 보통 더 신중하게 관리합니다.</p>`,
    cam: { target: [ST.concussion + 1.2, 5.6, 0], az: -6, el: 8, dist: 36 }, lit: 'brain', look: {}, scene: 'concussion',
    fig: "직격 손상과 반대편 손상",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "부상 예방: 준비 운동과 그 밖의 것", sub: "따뜻한 근육이 덜 찢어지는 이유",
    body: `
      <p class="lede">예방은 바꿀 수 있는 위험 요인을 겨냥합니다. 가장 익숙한 것은 준비 운동이며, 조직 자체를 바꾸는 방식으로도 효과를 냅니다.</p>
      ${tbl(["준비 운동 부분", "하는 일"], M.WARMUP.map(w => [w.name, w.is]))}
      <p>따뜻한 근육-힘줄 단위는 더 잘 늘어납니다. 파괴되기 전까지 더 길게 늘어나고 더 많은 에너지를 흡수합니다. 그림은 실험실 시험에서 나타나는 양상을 예시 곡선으로 보여 줍니다. 각 응력-변형률 곡선 아래의 넓이가 파괴되기 전에 흡수한 에너지이고, 여기서는 따뜻한 근육이 ${f(100 * M.E_GAIN)}% 더 큽니다. 체온이 오르면 신경 전도와 반응 시간도 빨라집니다.</p>
      <p>그 밖의 예방 전략은 다음과 같습니다.</p>
      <ul>
        <li><b>체계적인 프로그램</b>: FIFA 11+(달리기, 근력, 플라이오메트릭, 균형 운동)처럼 꾸준히 하면 단체 종목의 부상이 줄어듭니다.</li>
        <li><b>근력 및 신경근 훈련</b>: 근육 좌상에는 햄스트링 신장성 운동(노르딕 컬), ACL 부상에는 착지와 방향 전환 기술.</li>
        <li><b>보호 장비</b>: 몸에 잘 맞는 헬멧, 마우스가드, 정강이 보호대, 보조기, 테이핑.</li>
        <li><b>규칙과 심판 판정</b>: 위험한 태클 금지, 뇌진탕 교체 선수.</li>
        <li><b>부하 관리</b>: 다음 페이지에서 다룹니다.</li>
      </ul>`,
    cam: { target: [ST.warm - 0.5, 4.0, 0], az: -6, el: 8, dist: 52 }, lit: 'warm', look: {}, scene: 'warm',
    fig: "차가운 근육과 따뜻한 근육을 파괴될 때까지 늘리기",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "부하 관리: 급성:만성 부하 비율", sub: "훈련 부하가 갑자기 늘면 부상 위험이 커지는 이유",
    body: `
      <p class="lede">열심히, 꾸준히 훈련하는 선수는 오히려 덜 다칩니다. 문제는 몸이 적응한 속도보다 빠르게 늘어나는 훈련 부하에서 생깁니다.</p>
      <p>코치는 내적 부하를 <b>세션 RPE</b>로 수치화합니다. 선수가 매긴 운동 자각도(0–10)에 세션 시간(분)을 곱한 값입니다. 예: ${SESSION_TEXT}.</p>
      <p><b>급성:만성 부하 비율(ACWR)</b>은 이번 주의 부하(급성)를 지난 4주의 주간 평균 부하(만성, 선수가 준비되어 있는 수준)와 비교합니다.</p>
      <div class="eq">${tex(String.raw`\text{ACWR} = \frac{\text{acute load (this week)}}{\text{chronic load (4-week average)}}`)}</div>
      <p>비율이 약 ${M.ZONE.lo}–${M.ZONE.hi}일 때 위험이 가장 낮다고 보고되었고("적정 구간"), 약 ${M.ZONE.danger}를 넘으면 위험이 급격히 커집니다. 그림의 가상 훈련 일지에서는 ${M.SPIKE_WEEK + 1}주차에 ${f(M.WEEKS[M.SPIKE_WEEK])} AU로 뜁니다.</p>
      <div class="eq">${tex(String.raw`\text{chronic} = \frac{${M.WEEKS.slice(M.SPIKE_WEEK - 3, M.SPIKE_WEEK + 1).join(' + ')}}{4} = ${f(M.SPIKE_CHRONIC)} \qquad \text{ACWR} = \frac{${M.WEEKS[M.SPIKE_WEEK]}}{${f(M.SPIKE_CHRONIC)}} = ${f(M.SPIKE_ACWR, 2)}`)}</div>
      ${tbl(['week', ...M.WEEKS.map((_, i) => i + 1)], [["부하(AU)", ...M.WEEKS], ['ACWR', ...M.WEEKS.map((_, i) => f(M.acwrAt(i), 2))]])}
      <p>비율이 ${f(M.SPIKE_ACWR, 2)}이면 선수는 위험 구간에 들어갑니다. 해결책은 부하를 서서히 올리는 것입니다(경험칙으로 주당 약 10%를 넘기지 않습니다). 또 만성 부하를 높게 유지하면 보호 효과가 있습니다. ACWR은 점검 도구이지 정확한 예측 도구가 아닙니다. 어떻게 계산하는 것이 가장 좋은지는 연구자들 사이에서 아직 논쟁 중입니다.</p>`,
    cam: { target: [ST.acwr, 5.0, 0], az: -6, el: 8, dist: 50 }, lit: 'ratio', look: {}, scene: 'acwr',
    fig: "급성:만성 부하 비율",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "응급 처치: PRICE에서 POLICE로", sub: "첫 며칠과 치유의 단계",
    body: `
      <p class="lede">연부 조직 부상 직후 몇 분과 며칠 동안 무엇을 하느냐가 손상을 제한하고 회복의 바탕을 만듭니다.</p>
      <p>전통적인 처치는 <b>PRICE</b>였습니다. ${M.PRICE.map(([k, n]) => `<b>${k}</b>${n.slice(1)}`).join(', ')}. 지금은 대부분 <b>POLICE</b>로 바뀌었습니다. ${M.POLICE.map(([k, n]) => `<b>${k}</b> ${n.toLowerCase()}`).join(', ')}.</p>
      <ul>
        <li><b>보호(Protection)</b>: 경기를 멈추고 첫날 정도는 부위를 보호합니다(목발, 보조기).</li>
        <li><b>적정 부하(Optimal loading)</b>가 휴식을 대신합니다. 일찍부터 통증 없이 부드럽게 움직이고 부하를 주면 새 콜라겐이 제대로 자리 잡고 뻣뻣해짐과 근육 손실을 막습니다. 완전한 휴식은 치유를 늦춥니다.</li>
        <li><b>얼음(Ice)</b>: 천을 대고 약 ${M.ICE.every}시간마다 ${M.ICE.min[0]}–${M.ICE.min[1]}분 하면 통증이 줄어듭니다.</li>
        <li><b>압박(Compression)</b>과 <b>거상(Elevation)</b>은 부기를 줄입니다.</li>
      </ul>
      <p>연부 조직은 서로 겹치는 세 단계로 낫습니다. 그림에는 로그 시간 눈금으로 나타나 있습니다.</p>
      ${tbl(['phase', 'roughly', "일어나는 일"], M.PHASES.map(p => [p.name, `${p.from || '0'}일째에서 ${p.to >= 365 ? "1년 이상" : `day ${p.to}`}일째`, p.is]))}
      <p>치료는 이 단계를 따릅니다. 염증기에는 보호하고, 회복기에는 부하를 점진적으로 늘리며, 재형성기에는 근력, 속도, 종목에 맞는 자극을 더해 흉터가 힘이 걸리는 방향으로 정렬되게 합니다.</p>`,
    cam: { target: [ST.healing - 1, 4.2, 0], az: -6, el: 8, dist: 56 }, lit: 'inflam', look: {}, scene: 'healing',
    fig: "치유의 단계",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "재활과 경기 복귀", sub: "단계는 달력이 아니라 기준으로 통과함",
    body: `
      <p class="lede">재활은 다친 선수를 완전한 기능으로 되돌리고 같은 부상이 다시 생길 가능성을 낮춥니다. 앞 단계가 끝나야만 다음 단계를 시작하는 일련의 단계입니다.</p>
      ${tbl(['stage', 'aim'], M.STAGES.map((s, i) => [`${i + 1}. ${s.name}`, s.is]))}
      <p>현대의 재활은 <b>기준 기반</b>입니다. 몇 주가 지났을 때가 아니라 목표(완전한 관절 가동 범위, 부기 없음, 반대쪽의 10% 이내 근력, 종목별 훈련 완수)를 충족했을 때 다음으로 넘어갑니다. 심리적 준비도 중요합니다. 재부상에 대한 두려움은 수행을 낮추고 위험을 높입니다.</p>
      <p>무릎 부상 뒤 복귀 검사로 흔히 쓰는 것이 한발 뛰기 검사의 <b>사지 대칭 지수</b>입니다. 가상의 선수가 다친 다리로 ${M.HOP.injured} m, 건강한 다리로 ${M.HOP.healthy} m를 뜁니다.</p>
      <div class="eq">${tex(String.raw`\text{LSI} = \frac{\text{injured}}{\text{healthy}} \times 100 = \frac{${M.HOP.injured}}{${M.HOP.healthy}} \times 100 = ${f(M.LSI, 1)}\%`)}</div>
      <p>통상 기준은 ${M.LSI_MIN}% 이상이므로 이 선수는 이 기준을 통과합니다. 경기 복귀의 최종 결정은 의료진, 코치, 선수가 함께 내리며, 종목의 위험과 시즌의 단계를 따져 봅니다.</p>`,
    cam: { target: [ST.rehab, 4.6, 0], az: -10, el: 10, dist: 48 }, lit: 'stage0', look: {}, scene: 'rehab',
    fig: "재활 단계",
  },
];

const risk = r => ({ text: `${r.name} (${r.kind}): ${r.why}.`, facts: () => [['type', r.kind], ["바꿀 수 있음", ['previous', 'age'].includes(r.key) ? 'no' : "예, 적어도 부분적으로"]] });
const frac = x => ({ text: `${x.name} 골절: ${x.is}.`, facts: () => [['type', x.name.toLowerCase()]] });
const phase = p => ({ text: `${p.name}: ${p.is}.`, facts: s => { const d = M.dayAt(M.U(s, 'healing')); return [['roughly', `${p.from}일째에서 ${p.to}일째`], ["현재 활동", `${Math.round(100 * M.activity(p, d))}%`]]; } });
const stage = (st, i) => ({ text: `${i + 1}단계, ${st.name.toLowerCase()}: ${st.is}.`, facts: () => [["통과함", i === M.STAGES.length - 1 ? `한발 뛰기 LSI ≥ ${M.LSI_MIN}%` : "기준을 충족함"]] });
export const PLATES = {
  athlete: { text: "선수: 내인성 요인은 선수의 일부입니다.", facts: () => [['intrinsic', `${M.RISKS.filter(r => r.kind === 'intrinsic').length} shown`], ['extrinsic', `${M.RISKS.filter(r => r.kind === 'extrinsic').length} shown`]] },
  ...Object.fromEntries(M.RISKS.map(r => [r.key, risk(r)])),
  acute: { text: "급성 부상: 한 번의 부하가 수용 능력을 넘음.", facts: () => [['load', `한계의 ${M.SPIKE}배`]] },
  overuse: { text: "과사용: 부하는 하나하나 한계 아래지만, 충분히 회복하지 못하면 한계가 닳아 내려갑니다.", facts: () => [["일일 부하", `새 한계의 ${M.REP.load}배`], ["하루 순손실", f(M.REP.damage - M.REP.repair, 3)], ["부상 당일", M.N_FAIL]] },
  sprain: { text: "염좌: 인대 섬유가 늘어나거나 찢어짐.", facts: s => [["현재 등급", grade(s).g], ['means', grade(s).is]] },
  strain: { text: "근육 좌상: 근육이나 힘줄 섬유가 늘어나거나 찢어짐.", facts: s => [["현재 등급", grade(s).g]] },
  contusion: { text: "타박상: 충격이 근육을 짓누르고 출혈이 번짐.", facts: () => [["다른 이름", "멍, \"다리 마비\""]] },
  ...Object.fromEntries(M.FRACTURES.map(x => [x.key, frac(x)])),
  femur: { text: "대퇴골과 그 관절융기, 앞쪽의 슬개골.", facts: () => [['joint', "무릎, 변형된 경첩 관절"]] },
  tibia: { text: "라크만 검사처럼 앞으로 당겨 놓은 경골.", facts: s => [['forward', `${f(M.transAt(M.U(s, 'knee')).mm, 1)} mm (예시)`]] },
  acl: { text: "ACL: 대퇴골 뒤쪽에서 경골 앞쪽으로 이어짐. 경골이 앞으로 미끄러지는 것을 막습니다.", facts: s => [['now', M.transAt(M.U(s, 'knee')).torn ? 'torn' : 'intact'], ["파열을 시사하는 것", `좌우 차이 ≥ ${M.SIDE_DIFF} mm`]] },
  pcl: { text: "후방십자인대(PCL): 경골이 뒤로 미끄러지는 것을 막습니다.", facts: () => [['crosses', "X자를 이루는 ACL"]] },
  pull: { text: "경골을 앞으로 당기는 힘.", facts: () => [['test', "라크만"]] },
  body: { text: "목과 어깨: 몸에 가해진 충격이 머리도 흔들 수 있습니다.", facts: () => [['rule', "의심스러우면 쉬게 하세요"]] },
  skull: { text: "두개골이 먼저 속도가 바뀝니다.", facts: () => [['inside', "뇌척수액"]] },
  brain: { text: "뇌가 뒤처졌다가 두개골에 부딪침: 충격부 손상, 이어서 반대편 손상.", facts: () => [['return', `${M.RTS.length}단계 점진적 복귀, 각 단계 ≥ ${M.STEP_H} h`]] },
  ball: { text: "충격.", facts: () => [["일 수 있음", "공, 팔꿈치, 땅"]] },
  cold: { text: "차가운 근육-힘줄 단위: 더 뻣뻣하고, 더 짧게 늘어나면 파괴됨.", facts: () => [["에서 파손됨", `${f(100 * M.CURVES.cold.fail)}% 늘어남`], ["흡수된 에너지", `${f(M.E_COLD, 2)} (illustrative)`]] },
  warm: { text: "따뜻한 근육-힘줄 단위: 더 길게 늘어나고, 파괴되기 전에 더 많은 에너지를 흡수함.", facts: () => [["에서 파손됨", `${f(100 * M.CURVES.warm.fail)}% 늘어남`], ["흡수된 에너지", `${f(M.E_WARM, 2)} (illustrative)`]] },
  weekly: { text: "주간 부하: 세션 RPE × 시간(분)의 합(가상 일지).", facts: s => [['week', week(s) + 1], ['load', `${M.WEEKS[week(s)]} AU`]] },
  chronic: { text: "만성 부하: 4주 이동 평균.", facts: s => [['now', `${f(M.chronicAt(week(s)))} AU`]] },
  zone: { text: "적정 구간과 위험선.", facts: () => [["적정 구간", `${M.ZONE.lo}–${M.ZONE.hi}`], ["위험 구간 위", M.ZONE.danger]] },
  ratio: { text: "급성:만성 부하 비율.", facts: s => [['week', week(s) + 1], ['ACWR', f(M.acwrAt(week(s)), 2)], ['zone', M.zoneOf(M.acwrAt(week(s)))]] },
  ...Object.fromEntries(M.PHASES.map(p => [p.key, phase(p)])),
  today: { text: "부상 후 시간, 로그 눈금.", facts: s => [['day', f(M.dayAt(M.U(s, 'healing')), 1)]] },
  police: { text: "POLICE: 보호, 적정 부하, 얼음, 압박, 거상.", facts: () => [['replaced', "PRICE(휴식이 적정 부하로 바뀜)"]] },
  ...Object.fromEntries(M.STAGES.map((st, i) => [`stage${i}`, stage(st, i)])),
  criteria: { text: "기준: 선수는 다음 단계에 필요한 동작을 할 수 있을 때 넘어갑니다.", facts: () => [['example', `한발 뛰기 LSI ≥ ${M.LSI_MIN}%`]] },
  rehabber: { text: "단계를 올라가는 선수.", facts: s => [['stage', `${M.stageAt(M.U(s, 'rehab')) + 1} of ${M.STAGES.length}`]] },
};
