// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const pathNow = s => M.PATH[M.cycle(s, 'flow', M.PATH.length).k];
const aboNow = s => M.ABO[M.cycle(s, 'abo', M.ABO.length).k];
const condNow = s => { const k = M.condAt(M.clk(s, 'ecg') % (2 * M.BEAT)); return k < 0 ? "없음: 박동 사이" : M.COND[k].name; };
const receives = r => M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ');

export const PAGES = [
  {
    kicker: "6단원", title: "혈액, 심장, 혈관", sub: "혈액, 펌프로서의 심장, 혈관과 혈압, 림프와 면역",
    body: `
      <p class="lede">혈액은 액체 기질을 가진 결합조직입니다. 산소, 영양소, 호르몬, 노폐물, 열을 운반하고, 몸을 방어하며, 응고하여 스스로 새는 곳을 막습니다.</p>
      <p>혈액이 든 관을 돌리면 층이 나뉩니다. 그림이 그 결과를 보여 줍니다.</p>
      <ul>
        <li>맨 위의 <b>혈장</b>은 부피의 약 ${M.SPUN.plasma}%입니다.</li>
        <li>백혈구와 혈소판으로 된 얇은 <b>연층</b>은 ${M.SPUN.buffy}% 미만입니다.</li>
        <li>맨 아래의 <b>적혈구</b>는 약 ${M.SPUN.rbc}%입니다. 이 비율이 <b>적혈구 용적률</b>(헤마토크릿)입니다.</li>
      </ul>
      ${tbl(["혈장 부분", 'what', 'role'], M.PLASMA)}
      ${tbl(["유형 성분", "규모", 'role'], M.CELLS)}
      <p>모든 유형 성분은 붉은 골수의 줄기세포에서 만들어집니다(<b>조혈</b>). 이 단원은 혈액을 따라갑니다. 혈액의 세포, 혈액형, 혈액을 내보내는 심장, 혈액을 나르는 혈관, 그리고 새어 나온 것을 되돌리는 림프계를 배웁니다.</p>`,
    cam: { target: [ST.blood, 4.6, 0], az: -10, el: 6, dist: 34 }, lit: 'rbcLayer', look: {}, scene: 'blood',
    fig: "원심분리한 혈액",
  },
  {
    kicker: '6.1', title: "적혈구와 헤모글로빈", sub: "혈액이 산소를 나르는 방법",
    body: `
      <p class="lede">적혈구는 헤모글로빈이 든 주머니입니다. 성숙한 적혈구에는 핵과 미토콘드리아가 없어서 헤모글로빈이 들어갈 자리가 더 많고, 자기가 나르는 O₂를 전혀 쓰지 않습니다.</p>
      <p><b>헤모글로빈</b> 분자 하나에는 단백질 사슬이 ${M.RBC.hemes}개 있고, 각 사슬에는 철 원자가 있는 <b>헴</b> 부분이 있어 O₂ 한 분자씩 결합하므로, 헤모글로빈 하나는 최대 ${M.RBC.hemes}개의 O₂를 나릅니다. O₂가 많은 폐에서는 헤모글로빈이 O₂를 싣고, O₂가 적은 조직에서는 내놓습니다. 그림은 세포 하나를 왕복시킵니다.</p>
      <p>세포의 <b>양면오목 원반</b> 모양은 기체 교환을 위한 넓은 표면을 주고, 자기보다 좁은 모세혈관을 접혀서 지나갈 수 있게 합니다. 적혈구는 최대 ${M.RBC.life}일을 삽니다. 그 뒤 지라와 간의 대식세포가 이를 분해하고, 철을 재활용하며, 헴을 <b>빌리루빈</b>으로 바꾸어 간이 담즙으로 내보냅니다.</p>
      <p>적혈구 생산은 <b>에리트로포이에틴(EPO)</b>이 조절합니다. 높은 곳처럼 혈액의 O₂가 적을 때 콩팥이 내놓는 호르몬입니다. 적혈구나 헤모글로빈이 너무 적은 상태가 <b>빈혈</b>입니다.</p>`,
    cam: { target: [ST.rbc, 4.8, 0], az: -6, el: 8, dist: 36 }, lit: 'rbcCell', look: {}, scene: 'rbc',
    fig: "싣기와 내리기",
  },
  {
    kicker: '6.2', title: "혈액형", sub: "ABO식과 Rh식",
    body: `
      <p class="lede">적혈구 표면에는 사람마다 다른 분자인 <b>항원</b>이 있습니다. 수혈로 받는 사람에게 없는 항원을 가진 세포가 들어오면, 받는 사람의 항체가 이를 붙들어 서로 엉기게(응집) 하고 터뜨립니다.</p>
      ${tbl(['type', "적혈구의 항원", "혈장의 항체", "적혈구를 받을 수 있는 혈액형"], M.ABO.map(t => [t.type, t.antigens.join(' and ') || 'none', t.antibodies, receives(t)]))}
      <p>규칙은 이렇습니다. 주는 사람의 적혈구에는 받는 사람에게 없는 항원이 없어야 합니다. 그래서 O형(A나 B 항원이 없음)은 누구에게나 적혈구를 줄 수 있어 <b>만능 공여자</b>이고, AB형(항A도 항B도 없음)은 누구에게서나 받을 수 있어 <b>만능 수혜자</b>입니다. 그림은 각 혈액형을 차례로 밝힙니다.</p>
      <p><b>Rh</b>식은 항원(D) 하나를 더합니다. Rh 양성인 사람은 이 항원이 있고 Rh 음성인 사람은 없습니다. 항A와 항B와 달리 항Rh 항체는 노출된 뒤에야 만들어집니다. 예를 들어 Rh 음성인 어머니가 Rh 양성인 아기를 가졌을 때입니다. 이후 Rh 양성인 아기를 임신하면 공격받을 수 있고(신생아 용혈성 질환), 어머니에게 놓는 주사로 이를 막습니다.</p>`,
    cam: { target: [ST.abo, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'typeA', look: {}, scene: 'abo',
    fig: "A, B, AB, O",
  },
  {
    kicker: '6.3', title: "심장과 혈액의 경로", sub: "4개의 방, 4개의 판막, 2개의 순환",
    body: `
      <p class="lede">심장은 나란히 놓인 두 개의 펌프입니다. 오른쪽은 혈액을 폐로, 왼쪽은 나머지 몸으로 보냅니다.</p>
      <ol>${M.PATH.map(p => `<li><b>${p.name}:</b> ${p.say}.</li>`).join('')}</ol>
      <p>판막이 흐름을 한 방향으로 유지합니다. 심방과 심실 사이에는 <b>삼첨판</b>과 <b>승모판</b>(이첨판)이 있고, 혈액이 심실을 떠나는 곳에는 <b>폐동맥판</b>과 <b>대동맥판</b>의 반월판이 있습니다. 판막이 닫힐 때 심음이 납니다. “쿵”(방실판)과 “탁”(반월판)입니다.</p>
      <p><b>폐순환</b>은 짧고 압력이 낮습니다. <b>체순환</b>은 모든 기관에 닿으므로 왼심실의 벽이 훨씬 두껍습니다. 양쪽은 박동마다 같은 양을 내보냅니다. 심장 근육 자체는 <b>관상동맥</b>이 먹여 살립니다. 하나가 막히면 벽의 일부가 굶게 되는데, 이것이 심장마비(심근경색)입니다.</p>
      <p>그림은 혈액을 두 순환 모두를 따라 추적하며, O₂가 적은 곳은 파랑, 풍부한 곳은 빨강으로 그리고 각 경유지를 차례로 밝힙니다. 앞에서 본 모습이므로 심장의 오른쪽이 여러분의 왼쪽에 있습니다.</p>`,
    cam: { target: [ST.flow, 4.6, 0], az: -8, el: 6, dist: 46 }, lit: 'lv', look: {}, scene: 'flow',
    fig: "2개의 순환",
  },
  {
    kicker: '6.4', title: "심장 박동과 심전도", sub: "전도계",
    body: `
      <p class="lede">심장 근육은 스스로 뜁니다. 특수한 세포들이 리듬을 정하고 신호를 순서대로 퍼뜨리므로 심방이 심실보다 먼저 수축합니다.</p>
      ${tbl(['part', 'does'], M.COND.map(c => [c.name, c.say]))}
      <p>동방결절은 혼자라면 1분에 ${M.SA[0]}–${M.SA[1]}번 발화하지만, 쉴 때는 부교감 미주 신경이 이를 약 ${M.HR}번으로 늦춥니다. 방실결절이 약 ${M.AV_MS} ms 지연시켜 심방이 다 비워질 시간을 줍니다.</p>
      <p><b>심전도(ECG)</b>는 이 신호를 피부에서 기록합니다.</p>
      <ul>
        <li><b>P파:</b> 심방이 탈분극합니다(그다음 수축).</li>
        <li><b>QRS군:</b> 심실이 탈분극합니다(그다음 수축). 심방은 같은 시간에 재분극하는데 여기에 가려 보이지 않습니다.</li>
        <li><b>T파:</b> 심실이 재분극합니다.</li>
      </ul>
      <p>그림은 그래프(예시 모양, 분당 ${M.HR}회 박동)가 해당하는 파형을 그릴 때 전도계의 각 부분을 밝힙니다.</p>`,
    cam: { target: [ST.ecg, 6.2, 0], az: -6, el: 4, dist: 38 }, lit: 'sa', look: {}, scene: 'ecg',
    fig: "신호와 그래프",
  },
  {
    kicker: '6.5', title: "심장 주기와 심박출량", sub: "수축기, 이완기, 그리고 심장이 내보내는 양",
    body: `
      <p class="lede">한 번의 심장 박동, 즉 수축(<b>수축기</b>)과 이완(<b>이완기</b>)이 한 번의 심장 주기입니다. 분당 ${M.HR}회일 때 60/${M.HR} s = ${M.CC_MS} ms 걸립니다.</p>
      <ul>
        <li><b>심방 수축기,</b> 약 ${M.CC.atrial} ms: 심방이 심실을 마저 채웁니다.</li>
        <li><b>심실 수축기,</b> 약 ${M.CC.vsys} ms: 심실이 수축하고, 방실판이 닫히고, 반월판이 열려 혈액이 박출됩니다.</li>
        <li><b>이완기,</b> 약 ${M.CC.diast} ms: 방들이 이완하고 채워집니다. 채워지는 일은 대부분 여기서 수동적으로 일어납니다.</li>
      </ul>
      <p>왼심실은 약 ${M.EDV} mL까지 차고(<b>확장기말 용적</b>) 약 ${M.SV} mL를 내보내는데, 이것이 <b>1회 박출량</b>이며 약 ${M.ESV} mL가 남습니다. 그림은 한 주기 동안의 용적을 그립니다(예시 시간).</p>
      <p><b>심박출량</b>은 1분 동안 내보내는 양입니다.</p>
      <p class="eq">CO = HR × SV = ${M.HR} beats/min × ${M.SV} mL = ${M.HR * M.SV} mL/min ≈ ${M.CO} L/min</p>
      <p>1분마다 거의 전체 혈액량에 가깝습니다. 운동하면 심박수(교감 신경, 에피네프린)와 1회 박출량(더 강한 수축, 더 많은 채움인 <b>프랭크–스탈링</b> 기전)이 모두 늘어 몇 배로 오를 수 있습니다.</p>`,
    cam: { target: [ST.cycle, 5.8, 0], az: -6, el: 4, dist: 38 }, lit: 'lvVol', look: {}, scene: 'cycle',
    fig: "채우기와 비우기",
  },
  {
    kicker: '6.6', title: "혈관과 혈압", sub: "동맥, 모세혈관, 정맥, 수축기압, 이완기압, 평균압",
    body: `
      <p class="lede">동맥은 혈액을 심장에서 멀리 나르고, 정맥은 심장으로 되돌리며, 그 사이의 모세혈관은 조직과 물질 교환이 일어나는 곳입니다.</p>
      ${tbl(['vessel', 'wall', 'job'], M.VESSELS)}
      <p><b>혈압</b>은 혈액이 혈관벽에 가하는 힘입니다. 큰 동맥에서는 박동마다 오르내리며, 정상 성인의 값은 수축기압 대 이완기압으로 <b>${M.BP.sys}/${M.BP.dia} mm Hg</b>입니다. 혈류를 이끄는 평균 압력이 <b>평균 동맥압</b>입니다.</p>
      <p class="eq">MAP = diastolic + (systolic − diastolic)/3 = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg</p>
      <p>(이완기압의 비중이 더 큰 까닭은 심장이 이완기에 더 오래 머물기 때문입니다.) 압력은 순환을 따라 꾸준히 떨어지며, <b>소동맥</b>에서 가장 가파르게 떨어집니다. 소동맥의 근육벽이 각 기관이 받는 혈액량을 정합니다. 정맥에서는 압력이 낮으므로, 정맥은 판막과 둘레 골격근의 짜냄으로 혈액을 되돌립니다. 그림은 체순환을 따라 압력(예시 모양)이 박동마다 맥동하는 모습을 그립니다.</p>
      <p>오래 지속되는 높은 혈압(<b>고혈압</b>)은 심장에 부담을 주고 혈관을 손상시키며, 증상이 없는 경우가 많습니다.</p>`,
    cam: { target: [ST.bp, 5.6, 0], az: -6, el: 4, dist: 40 }, lit: 'pressure', look: {}, scene: 'bp',
    fig: "가는 길을 따라 변하는 압력",
  },
  {
    kicker: '6.7', title: "림프와 면역", sub: "림프계, 선천 방어와 적응 방어",
    body: `
      <p class="lede">모세혈관에서는 되돌아가는 것보다 조금 더 많은 액체가 새어 나옵니다. <b>림프계</b>는 이 액체를 모아(이제 <b>림프</b>라고 부릅니다) 심장 가까운 정맥에서 혈액으로 되돌립니다.</p>
      <p>가는 길에 림프는 이를 걸러 내는 <b>림프절</b>을 지납니다. 림프절의 림프구가 림프가 실어 온 병원체를 만나므로, 감염 때 림프절이 붓습니다. 그 밖의 림프 기관으로는 <b>지라</b>(혈액을 거르고 오래된 적혈구를 없앰), <b>가슴샘</b>(T 세포가 성숙함), 붉은 골수(모든 혈액 세포가 만들어짐)가 있습니다.</p>
      ${tbl(['defense', 'what', 'how'], M.DEFENSE)}
      <p>선천 방어는 몇 분에서 몇 시간 안에, 매번 같은 방식으로 반응합니다. 적응 반응은 처음에는 며칠이 걸리지만 특이적이고, <b>기억 세포</b>를 남기므로 두 번째 노출에는 빠르고 강하게 대응합니다. <b>백신</b>은 이를 이용합니다. 해가 없는 형태의 항원이 적응계를 미리 훈련시킵니다.</p>`,
    cam: { target: [ST.lymph - 0.6, 4.6, 0], az: -6, el: 8, dist: 46 }, lit: 'node', look: {}, scene: 'lymph',
    fig: "혈액으로 돌아가는 체액",
  },
];

const step = k => ({ text: `${M.PATH.find(p => p.key === k).name}: ${M.PATH.find(p => p.key === k).say}.`, facts: s => [["지금 표시 중", pathNow(s).name]] });
const cond = k => ({ text: `${M.COND.find(c => c.key === k).name}: ${M.COND.find(c => c.key === k).say}.`, facts: s => [["지금 작동 중", condNow(s)]] });
const typ = t => ({ text: `${t.type}형: 항원 ${t.antigens.join(' and ') || 'none'}, 혈장 항체 ${t.antibodies}.`, facts: () => [["받을 수 있는 혈액형", receives(t)]] });
export const PLATES = {
  tube: { text: "원심분리한 뒤의 혈액 관.", facts: () => [['plasma', `${M.SPUN.plasma}%`], ["연층", `${M.SPUN.buffy}% 미만`], ["적혈구", `${M.SPUN.rbc}%`]] },
  rbcLayer: { text: "가라앉은 적혈구: 적혈구 용적률.", facts: () => [['hematocrit', `약 ${M.SPUN.rbc}%`]] },
  buffy: { text: "연층: 백혈구와 혈소판.", facts: () => [["백혈구", "1 µL당 5000–10,000"]] },
  plasma: { text: "혈장: 대부분 물이며 단백질과 녹아 있는 용질이 있습니다.", facts: () => M.PLASMA.map(p => [p[0], p[1]]) },
  lungSide: { text: "O₂가 많은 폐의 폐포.", facts: () => [['hemoglobin', "O₂를 싣습니다"]] },
  tissueSide: { text: "O₂가 적은 몸 조직.", facts: () => [['hemoglobin', "O₂를 내놓습니다"]] },
  rbcCell: { text: "적혈구: 핵이 없는 양면오목 원반.", facts: () => [['lives', `최대 ${M.RBC.life}일`], ["조절하는 호르몬:", "에리트로포이에틴(EPO)"]] },
  hb: { text: "헤모글로빈의 헴 부분, 각각 철 원자가 있습니다.", facts: () => [["헤모글로빈당 O₂", `${M.RBC.hemes}까지`]] },
  o2: { text: "헤모글로빈에 결합한 산소.", facts: s => [["지금 채워진 자리", `${Math.round(M.loadAt(M.U(s, 'rbc')) * M.RBC.hemes)} of ${M.RBC.hemes}`]] },
  typeA: typ(M.ABO[0]), typeB: typ(M.ABO[1]), typeAB: typ(M.ABO[2]), typeO: typ(M.ABO[3]),
  antibodies: { text: "각 혈액형이 혈장에 지닌 항체: 자기에게 없는 항원에 대한 항체입니다.", facts: s => [["밝혀진 혈액형", aboNow(s).type]] },
  ra: step('ra'), rv: step('rv'), lungs: step('lungs'), la: step('la'), lv: step('lv'), bodyH: step('bodyH'),
  bloodFlow: { text: "두 순환을 도는 혈액: O₂가 적으면 파랑, 풍부하면 빨강.", facts: s => [["지금 표시 중", pathNow(s).name]] },
  heartC: { text: "투명하게 그린 심장.", facts: () => [["쉴 때의 호흡수", `분당 약 ${M.HR}회 박동`]] },
  sa: cond('sa'), av: cond('av'), his: cond('his'), purk: cond('purk'),
  ecgTrace: { text: "심전도: P파, QRS군, T파(예시 모양).", facts: s => [['now', M.ecgSay(M.clk(s, 'ecg') % (2 * M.BEAT))]] },
  lvVol: { text: "한 주기 동안 왼심실의 용적(예시 시간).", facts: () => [['end-diastolic', `약 ${M.EDV} mL`], ["1회 박출량", `약 ${M.SV} mL`], ['end-systolic', `약 ${M.ESV} mL`]] },
  phases: { text: "800 ms 한 주기의 세 단계.", facts: () => [["심방 수축기", `${M.CC.atrial} ms`], ["심실 수축기", `${M.CC.vsys} ms`], ['diastole', `${M.CC.diast} ms`]] },
  heartV: { text: "용적에 따라 부풀고 줄어드는 심실.", facts: () => [["심박출량", `${M.HR} × ${M.SV} mL ≈ ${M.CO} L/min`]] },
  artery: { text: `동맥: ${M.VESSELS[0][1]}.`, facts: () => [['job', M.VESSELS[0][2]]] },
  capillary: { text: `모세혈관: ${M.VESSELS[1][1]}.`, facts: () => [['job', M.VESSELS[1][2]]] },
  vein: { text: `정맥: ${M.VESSELS[2][1]}.`, facts: () => [['job', M.VESSELS[2][2]]] },
  pressure: { text: "체순환을 따라 변하는 압력(예시 모양): 동맥에서는 맥동하고 소동맥에서 가장 크게 떨어집니다.", facts: () => [['normal', `${M.BP.sys}/${M.BP.dia} mm Hg`]] },
  mapLine: { text: "평균 동맥압.", facts: () => [['MAP', `${Math.round(M.MAP)} mm Hg`]] },
  capBed: { text: "모세혈관: 되돌아오는 것보다 더 많은 액체가 새어 나옵니다.", facts: () => [["새어 나온 액체", "림프로 모입니다"]] },
  lymphVessel: { text: "판막이 있고 림프를 심장 쪽으로 나르는 림프관.", facts: () => [["흘러 들어가는 곳:", "심장 가까운 정맥"]] },
  node: { text: "림프를 거르는 림프절.", facts: () => [['swells', "감염 중"]] },
  lymphocytes: { text: "림프절의 림프구: B 세포와 T 세포.", facts: () => [["B 세포", 'antibodies'], ["T 세포", "조율하고, 감염된 세포를 죽입니다"]] },
  veinL: { text: "림프가 혈액으로 돌아오는 심장 가까운 정맥.", facts: () => [['vein', 'subclavian']] },
};
