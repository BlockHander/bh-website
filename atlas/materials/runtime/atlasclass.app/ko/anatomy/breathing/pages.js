// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const aw = k => M.AIRWAY.find(a => a.key === k);
const awNow = s => M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k];
const sat = p => Math.round(M.satAt(p));
const ex = { p1: M.ATM, v1: M.BOY.v0, v2: M.BOY.v0 + M.BOY.dv };

export const PAGES = [
  {
    kicker: "7장", title: "호흡과 기체 교환", sub: "기도, 호흡의 원리, 폐 용적, 기체 교환과 운반, 조절",
    body: `
      <p class="lede">모든 세포는 O₂를 꾸준히 공급받아야 하고 CO₂를 내보내야 합니다. 호흡계는 공기를 혈액 가까이로 가져오고, 순환계는 세포로 또 세포에서 기체를 운반합니다.</p>
      <p>공기는 하나의 길을 따라가며, 그림은 이를 위에서부터 차례로 밝힙니다.</p>
      ${tbl(['part', 'does', 'zone'], M.AIRWAY.map(a => [a.name, a.does, a.zone]))}
      <p>코에서 가장 작은 세기관지까지의 <b>전도 구역</b>은 공기를 옮기고, 깨끗하게 하고, 데우고, 축이기만 합니다. 안쪽 점막은 먼지를 점액에 붙잡고, 섬모가 점액을 목구멍으로 쓸어 올려 삼키게 합니다(<b>점액섬모 에스컬레이터</b>). 흡연은 이것을 마비시킵니다. 기체 교환은 <b>호흡 구역</b>에서만 일어납니다. 가장 작은 세기관지, 폐포관, 폐포가 호흡 구역입니다.</p>`,
    cam: { target: [ST.airway, 6.4, 0], az: -10, el: 6, dist: 30 }, lit: 'trachea', look: {}, scene: 'airway',
    fig: "코에서 폐포까지",
  },
  {
    kicker: '7.1', title: "폐포", sub: "공기와 혈액이 만나는 곳",
    body: `
      <p class="lede">폐에는 수억 개의 폐포가 있고, 폐포마다 모세혈관이 감싸고 있습니다. 이들이 함께 기체 교환을 위한 넓고 얇은 표면을 이룹니다.</p>
      ${tbl(['cell', 'where', 'does'], M.ALV_CELLS)}
      <p>폐포벽과 모세혈관벽을 합친 <b>호흡막</b>은 아주 얇아서, 기체가 단순한 <b>확산</b>으로 눈 깜짝할 사이에 통과합니다. 그림에서 O₂는 혈액으로 들어가고 CO₂는 밖으로 나옵니다.</p>
      <p>폐포 안쪽을 덮은 물은 표면 장력 때문에 폐포를 쪼그라들게 하려는 힘이 있습니다. <b>계면활성제</b>가 이를 낮춥니다. 아주 일찍 태어난 아기는 계면활성제를 아직 충분히 만들지 못해 숨 쉴 때마다 폐포가 쪼그라들 수 있습니다(호흡 곤란 증후군). 호흡막을 두껍게 하거나(폐렴의 체액) 폐포를 파괴하는(폐기종) 것은 기체 교환을 느리게 합니다.</p>`,
    cam: { target: [ST.alveolus, 5.6, 0], az: -8, el: 8, dist: 30 }, lit: 'capA', look: {}, scene: 'alveolus',
    fig: "공기와 혈액이 만나다",
  },
  {
    kicker: '7.2', title: "우리는 어떻게 숨 쉬는가", sub: "보일 법칙, 가로막, 압력 차이",
    body: `
      <p class="lede">공기는 압력이 높은 곳에서 낮은 곳으로 흐릅니다. 호흡은 가슴의 부피를 바꾸어 폐 속 압력을 바꾸는 방식으로 일어납니다.</p>
      <p><b>보일 법칙:</b> 온도가 일정할 때 일정한 양의 기체에서 압력과 부피는 반비례합니다.</p>
      <p class="eq">P₁V₁ = P₂V₂</p>
      <p>${ex.p1} mm Hg의 공기 ${ex.v1} L를 ${ex.v2} L로 늘리면 압력은 ${ex.p1} × ${ex.v1}/${ex.v2} ≈ ${Math.round(M.BOYLE(ex.p1, ex.v1, ex.v2))} mm Hg로 떨어집니다. 폐는 거기까지 가지 않습니다. 압력이 바깥 공기보다 조금만 낮아져도 공기가 곧바로 밀려 들어오기 때문입니다. 그림에서는 공기가 들어오는 동안 압력이 ${M.ATM}보다 1~2 mm Hg 낮습니다.</p>
      <ul>
        <li><b>들숨</b>(능동): <b>가로막</b>이 수축하여 평평해지고, 바깥갈비사이근이 갈비뼈를 들어 올립니다. 가슴이 커지고, 가슴막 사이의 액체로 가슴벽에 붙어 있는 폐도 함께 부풉니다. 안쪽 압력이 대기압보다 낮아져 공기가 들어옵니다.</li>
        <li><b>날숨</b>(안정 시, 수동): 근육이 이완하고, 탄력 있는 폐가 줄어들어 부피가 작아지고, 압력이 대기압보다 높아져 공기가 나갑니다. 힘주어 내쉴 때는 배근육과 속갈비사이근을 씁니다.</li>
      </ul>`,
    cam: { target: [ST.boyle, 5.2, 0], az: -10, el: 6, dist: 40 }, lit: 'diaphragm', look: {}, scene: 'boyle',
    fig: "부피 증가, 압력 감소",
  },
  {
    kicker: '7.3', title: "폐 용적", sub: "1회 호흡량, 예비량, 폐활량",
    body: `
      <p class="lede"><b>폐활량계</b>는 드나드는 공기의 양을 잽니다. 그림은 전형적인 성인 남성의 폐활량 기록을 그립니다. 조용한 호흡, 가장 깊게 들이쉼, 가장 깊게 내쉼이 나옵니다.</p>
      ${tbl(['volume', 'what', 'about'], [["1회 호흡량(TV)", "조용한 숨 한 번", `${M.VOL.tv} mL`], ["들숨 예비량(IRV)", "더 들이쉴 수 있는 공기", `${M.VOL.irv} mL`], ["날숨 예비량(ERV)", "더 내쉴 수 있는 공기", `${M.VOL.erv} mL`], ["잔기량(RV)", "언제나 남아 있는 공기", `${M.VOL.rv} mL`]])}
      <p>용량은 용적들의 합입니다.</p>
      <p class="eq">폐활량 = TV + IRV + ERV = ${M.VOL.tv} + ${M.VOL.irv} + ${M.VOL.erv} = ${M.VC} mL</p>
      <p class="eq">총폐용량 = 폐활량 + RV = ${M.VC} + ${M.VOL.rv} = ${M.TLC} mL</p>
      <p>폐활량은 보통 4000–5000 mL이며, 여성은 더 작습니다(총폐용량 약 4200 mL). 가슴이 폐를 완전히 비울 만큼 쥐어짤 수 없으므로 잔기량은 내쉬어지지 않습니다. 잔기량은 폐포를 열어 두어 숨과 숨 사이에도 기체 교환이 이어지게 합니다.</p>`,
    cam: { target: [ST.spiro + 0.6, 4.4, 0], az: -6, el: 4, dist: 52 }, lit: 'spiro', look: {}, scene: 'spiro',
    fig: "폐활량 기록",
  },
  {
    kicker: '7.4', title: "기체 교환", sub: "분압과 확산",
    body: `
      <p class="lede">혼합 기체에서 각 기체는 전체 압력 중 자기 몫을 냅니다. 이것이 <b>분압</b>입니다(돌턴 법칙). 기체는 분압이 높은 쪽에서 낮은 쪽으로 확산합니다.</p>
      <p>공기의 약 ${M.O2_FRAC * 100}%가 O₂이므로 해수면에서 PO₂ = ${M.O2_FRAC} × ${M.ATM} ≈ ${M.PP.air.o2} mm Hg입니다. 폐포에서는 새 공기가 이미 있던 공기와 섞이므로 더 낮아 약 ${M.PP.alv.o2}입니다.</p>
      ${tbl(['', "PO₂ (mm Hg)", "PCO₂ (mm Hg)"], [["폐에 도착하는 혈액", M.PP.venous.o2, M.PP.venous.co2], ["폐포 공기", M.PP.alv.o2, M.PP.alv.co2], ["폐를 떠나는 혈액", `about ${M.PP.arterial.o2}`, M.PP.arterial.co2]])}
      <p>폐에서(<b>외호흡</b>) O₂는 ${M.PP.alv.o2} − ${M.PP.venous.o2} = ${M.PP.alv.o2 - M.PP.venous.o2} mm Hg의 기울기를 따라 혈액으로 들어갑니다. CO₂는 ${M.PP.venous.co2 - M.PP.alv.co2} mm Hg의 기울기만으로 나오지만, CO₂는 훨씬 잘 녹고 확산되므로 교환이 따라갑니다. 조직에서(<b>내호흡</b>)는 기울기가 반대가 되어 O₂는 혈액을 떠나고 CO₂는 혈액으로 들어갑니다.</p>`,
    cam: { target: [ST.gas, 2.8, 0], az: -6, el: 6, dist: 40 }, lit: 'ppBars', look: {}, scene: 'gas',
    fig: "기울기를 따라",
  },
  {
    kicker: '7.5', title: "O₂와 CO₂의 운반", sub: "헤모글로빈 포화도, 탄산수소 이온",
    body: `
      <p class="lede">O₂는 혈장에 거의 녹지 않습니다. 거의 전부가 헤모글로빈에 실려 가며, 헤모글로빈이 얼마나 나르는지는 주변 PO₂에 달려 있습니다.</p>
      <p>그림은 <b>산소 해리 곡선</b>을 그립니다. S자 모양이 중요합니다.</p>
      <ul>
        <li>폐의 PO₂인 약 ${M.PP.arterial.o2} mm Hg에서 헤모글로빈은 약 ${sat(M.PP.arterial.o2)}% 포화되고 곡선이 평평하므로, 폐포 PO₂가 꽤 떨어져도 운반량은 거의 줄지 않습니다.</li>
        <li>쉬고 있는 조직의 ${M.PP.venous.o2} mm Hg에서도 여전히 약 ${sat(M.PP.venous.o2)}% 포화되어 있습니다. 혈액은 여유분을 가지고 돌아옵니다. 곡선이 가파른 곳에서는 일하는 근육처럼 PO₂가 조금만 더 떨어져도 O₂가 많이 방출됩니다.</li>
      </ul>
      <p>CO₂ 증가, 산 증가(pH 낮아짐), 온도 상승은 모두 열심히 일하는 조직의 신호이며, 곡선을 오른쪽으로 옮깁니다(<b>보어 효과</b>). 헤모글로빈이 O₂를 필요한 곳에서 더 많이 내놓는 것입니다. 파란 곡선은 오른쪽으로 이동한 모습의 예시입니다.</p>
      ${tbl(["CO₂의 운반 형태", 'share'], M.CO2T)}
      <p>CO₂의 대부분은 적혈구 안에서 <b>탄산 무수화효소</b>의 도움으로 빠르게 탄산수소 이온이 됩니다: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. 폐에서는 이 반응이 거꾸로 일어나 CO₂가 날숨으로 나갑니다.</p>`,
    cam: { target: [ST.curve, 4.6, 0], az: -6, el: 4, dist: 34 }, lit: 'ohCurve', look: {}, scene: 'curve',
    fig: "S자 곡선",
  },
  {
    kicker: '7.6', title: "호흡 조절", sub: "뇌줄기와 화학 수용기",
    body: `
      <p class="lede">호흡은 생각하지 않아도 계속되며, 연수와 뇌교에 있는 <b>호흡 중추</b>가 정합니다. 호흡 중추는 가로막(횡격막 신경을 통해)과 갈비사이근에 규칙적인 신호를 보냅니다. 쉬고 있는 성인은 1분에 약 ${M.RATE[0]}~${M.RATE[1]}번 숨을 쉽니다.</p>
      <p>호흡을 조절하는 가장 강한 신호는 O₂가 아니라 <b>CO₂</b>입니다. CO₂는 혈액과 뇌척수액에서 산(H⁺)을 만듭니다. 연수의 <b>중추 화학 수용기</b>와 대동맥과 목동맥의 <b>말초 화학 수용기</b>가 이를 감지하고, 연수는 남는 CO₂가 빠져나갈 때까지 호흡을 빠르고 깊게 합니다. 말초 화학 수용기는 O₂가 크게 줄어들 때도 반응합니다.</p>
      <p>그림은 숨 참기를 보여 줍니다. CO₂가 오르고, 숨 쉬고 싶은 욕구가 커지며, 호흡이 다시 시작되면 CO₂가 약 40 mm Hg로 돌아올 때까지 빠르고 깊게 숨 쉽니다. 이것은 음성 되먹임이며, 일부러 숨을 참아 정신을 잃을 수 없는 까닭입니다. 그 전에 숨 쉬려는 충동이 이깁니다.</p>
      <p><b>과호흡</b>(필요 이상으로 빠르게 숨 쉬기)은 CO₂를 너무 많이 내보내 혈액의 pH를 높이고, 어지러움과 저림을 일으킬 수 있습니다.</p>`,
    cam: { target: [ST.control + 0.4, 5.4, 0], az: -6, el: 6, dist: 46 }, lit: 'chemo', look: {}, scene: 'control',
    fig: "CO₂가 이끈다",
  },
];

const way = k => ({ text: `${aw(k).name}: ${aw(k).does}.`, facts: s => [['zone', aw(k).zone], ["지금 표시 중", awNow(s).name]] });
export const PLATES = {
  headB: { text: "투명하게 그린 머리와 가슴.", facts: () => [['lungs', "오른쪽(3엽)과 왼쪽(2엽)"]] },
  nose: way('nose'), pharynx: way('pharynx'), larynx: way('larynx'), trachea: way('trachea'), bronchi: way('bronchi'), bronchioles: way('bronchioles'), alveoli: way('alveoli'),
  alveolusA: { text: "폐포 하나.", facts: () => [["교환 방식:", 'diffusion']] },
  alvCells: { text: "폐포벽의 세포들.", facts: () => M.ALV_CELLS.map(c => [c[0], c[2]]) },
  capA: { text: "폐포를 감싼 폐 모세혈관.", facts: () => [["도착하는 PO₂", `${M.PP.venous.o2} mm Hg`], ["떠나는 PO₂", `약 ${M.PP.arterial.o2} mm Hg`]] },
  gasesA: { text: "O₂는 혈액으로, CO₂는 밖으로 확산됩니다.", facts: () => [['membrane', "폐포벽 + 모세혈관벽"]] },
  chest: { text: "가슴안.", facts: () => [['law', "P₁V₁ = P₂V₂"]] },
  lungsB: { text: "가슴과 함께 부풀고 줄어드는 폐.", facts: s => [["현재 부피", `${(M.BOY.v0 + M.BOY.dv * M.breathAt(M.U(s, 'boyle'))).toFixed(2)} L (예시)`]] },
  diaphragm: { text: "가로막: 호흡의 주된 근육.", facts: s => [['now', Math.sin(2 * Math.PI * M.U(s, 'boyle')) > 0 ? "수축 중: 숨을 들이쉼" : "이완 중: 숨을 내쉼"]] },
  airB: { text: "압력 기울기를 따라 움직이는 공기.", facts: s => [["현재 안쪽 압력", `${M.pressNow(M.U(s, 'boyle')).toFixed(1)} mm Hg`], ['outside', `${M.ATM} mm Hg`]] },
  spiro: { text: "폐활량 기록(예시 시간).", facts: s => { const t = M.U(s, 'spiro') * M.SP.span; return [["현재 폐 속 공기의 부피", `${Math.round(M.spAt(t))} mL`]]; } },
  volBars: { text: "쌓아 올린 4가지 폐 용적.", facts: () => [["폐활량", `${M.VC} mL`], ["총폐용량", `${M.TLC} mL`]] },
  alvAir: { text: "폐포 공기.", facts: () => [['PO₂', `${M.PP.alv.o2} mm Hg`], ['PCO₂', `${M.PP.alv.co2} mm Hg`]] },
  capG: { text: "폐 모세혈관 속 혈액: 몸의 정맥에서 심장 왼쪽으로 흐릅니다.", facts: () => [['arriving', `PO₂ ${M.PP.venous.o2}, PCO₂ ${M.PP.venous.co2}`], ['leaving', `PO₂ 약 ${M.PP.arterial.o2}, PCO₂ ${M.PP.arterial.co2}`]] },
  gasesG: { text: "O₂와 CO₂가 각자의 기울기를 따라 확산됩니다.", facts: () => [["O₂ 기울기", `${M.PP.alv.o2 - M.PP.venous.o2} mm Hg`], ["CO₂ 기울기", `${M.PP.venous.co2 - M.PP.alv.co2} mm Hg`]] },
  ppBars: { text: "O₂(빨강)와 CO₂(파랑)의 분압.", facts: () => [["해수면의 공기, PO₂", `약 ${M.PP.air.o2} mm Hg`]] },
  ohCurve: { text: "산소 해리 곡선.", facts: () => [[`${M.PP.arterial.o2} mm Hg일 때`, `약 ${sat(M.PP.arterial.o2)}%`], [`${M.PP.venous.o2} mm Hg일 때`, `약 ${sat(M.PP.venous.o2)}%`]] },
  shifted: { text: "오른쪽으로 이동한 곡선(예시): 보어 효과.", facts: () => [["원인:", "CO₂ 증가, pH 낮아짐, 온도 상승"]] },
  ohPoints: { text: "폐와 쉬고 있는 조직에서의 포화도.", facts: () => [["쉴 때 내놓는 양", `약 ${sat(M.PP.arterial.o2) - sat(M.PP.venous.o2)} 퍼센트포인트`]] },
  medullaB: { text: "연수와 뇌교의 호흡 중추.", facts: () => [["쉴 때의 호흡수", `1분에 약 ${M.RATE[0]}–${M.RATE[1]}회`]] },
  chemo: { text: "화학 수용기: 중추(연수)와 말초(대동맥체와 목동맥체).", facts: () => [["주된 신호", "CO₂, H⁺로 감지됨"]] },
  lungsC: { text: "연수가 정한 속도로 호흡하는 폐.", facts: s => { const c = M.ctlAt(M.U(s, 'control')); return [["현재 환율", c.rate ? `${Math.round(c.rate)} breaths/min` : 'holding']]; } },
  co2Meter: { text: "혈액 PCO₂(예시 반복 그래프).", facts: s => [['now', `${M.ctlAt(M.U(s, 'control')).co2.toFixed(0)} mm Hg`], ['normal', "약 40 mm Hg"]] },
};
