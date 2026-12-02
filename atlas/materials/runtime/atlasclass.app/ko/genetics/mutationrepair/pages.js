// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const codons = s => s.match(/.{1,3}/g).join(' ');

export const PAGES = [
  {
    kicker: "6단원", title: "돌연변이와 복구", sub: "DNA가 어떻게 변하고, 세포가 어떻게 고치는가",
    body: `
      <p class="lede">DNA는 오류가 매우 적게 복사되지만 오류가 전혀 없지는 않으며, 화학 물질, 방사선, 그리고 DNA 자체의 불안정성 때문에 날마다 손상됩니다. 염기서열의 변화가 다음 세대로 전달되면 <b>돌연변이</b>라고 합니다.</p>
      <p>돌연변이는 진화의 원료이자 유전병과 암의 원인입니다. 이 장은 돌연변이를 염기 하나에서 염색체 전체 세트까지 크기별로 나누고, 유전학자들이 돌연변이가 무작위로 생김을 어떻게 증명했는지, 어떤 화학 물질이 돌연변이를 일으키는지 어떻게 검사하는지 보여 줍니다. 그리고 오류율을 10억 분의 1 가까이로 유지하는 수선 체계를 따라갑니다.</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: -10, el: 8, dist: 27 }, lit: 'mrnaMut', look: {}, scene: 'subst',
    fig: "코돈 하나, 돌연변이 네 가지",
  },
  {
    kicker: '6.1', title: "점 돌연변이", sub: "염기 하나가 바뀌거나 추가되거나 사라짐",
    body: `
      <p class="lede">그림은 사람 β-글로빈 mRNA의 앞부분 ${codons(M.HBB)}과 그것이 암호화하는 단백질을 보여 줍니다. 첫 메싸이오닌은 제거되므로 여섯 번째 아미노산은 GAG가 암호화하는 글루탐산입니다.</p>
      <table class="data">
        <tr><th>돌연변이</th><th>6번 코돈</th><th>그 이후의 단백질</th></tr>
        ${M.MUTS.map(m => `<tr><td>${m.name}</td><td>${m.seq.slice(M.AT6, M.AT6 + 3)}</td><td>${m.protein.slice(6).join('-')}</td></tr>`).join('')}
      </table>
      <p><b>침묵</b>(동의) 돌연변이는 코돈을 같은 아미노산의 다른 코돈으로 바꾸며, 대개 세 번째 염기에서 일어납니다. <b>과오</b> 돌연변이는 아미노산을 바꿉니다. GAG → GUG, 곧 글루탐산이 발린으로 바뀌는 것이 낫 모양 적혈구 돌연변이입니다. 발린 때문에 산소가 빠진 헤모글로빈이 서로 달라붙어 긴 섬유를 이루고, 이것이 적혈구를 낫 모양으로 휘게 합니다. <b>넌센스</b> 돌연변이는 종결 코돈을 만들어 단백질을 짧게 자릅니다. 3의 배수가 아닌 수의 염기가 삽입되거나 결실되면 <b>틀이동</b>이며, 그 뒤의 모든 코돈이 잘못된 틀로 읽히다가 대개 종결 코돈이 나올 때까지 이어집니다.</p>
      <p>염기 치환은 두 종류입니다. <b>전이</b>는 퓨린을 퓨린으로(A ↔ G), 피리미딘을 피리미딘으로(C ↔ T) 바꿉니다. <b>전환</b>은 퓨린을 피리미딘으로, 또는 그 반대로 바꿉니다. 가능한 ${M.SUBS.length}가지 변화 중 ${M.N_TRANSITIONS}가지가 전이이고 ${M.N_TRANSVERSIONS}가지가 전환이지만, 실제 유전체에서는 전이가 더 흔합니다. 전이를 일으키는 잘못된 짝짓기가 이중나선에 더 잘 맞기 때문입니다.</p>
      <p><b>정방향</b> 돌연변이는 야생형을 바꾸고, <b>역방향</b> 돌연변이(복귀)는 야생형을 되돌립니다. 다른 곳에서 일어난 <b>억제</b> 돌연변이는 첫 돌연변이를 되돌리지 않으면서 그 효과를 가립니다.</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: 0, el: 3, dist: 26 }, lit: 'protein', look: {}, scene: 'subst',
    fig: "침묵, 과오, 넌센스, 틀이동",
  },
  {
    kicker: '6.2', title: "돌연변이는 무작위로 일어난다", sub: "변동 검정",
    body: `
      <p class="lede">바이러스에 노출된 세균 중에는 곧 저항성 세포가 나타납니다. 바이러스가 저항성을 일으켰을까요, 아니면 저항성 돌연변이체가 이미 있었을까요? 1943년 살바도르 루리아와 막스 델브뤼크는 분산을 비교하는 검정으로 이 문제에 답했습니다.</p>
      <p>바이러스가 저항성을 유도한다면 크기가 같은 모든 배양액에서 저항성 집락의 수가 우연에 의한 변동만 있을 뿐 거의 같아야 하므로 분산이 평균에 가까울 것입니다. 돌연변이가 증식하는 동안 무작위로 일어난다면, 일찍 돌연변이가 생긴 배양액은 저항성 자손으로 가득 차고(<b>잭팟</b>) 대부분의 배양액에는 하나도 없어서 분산이 평균보다 훨씬 큽니다.</p>
      <p>그림은 이들이 얻은 것과 같은 양상의 가상 개수를 씁니다. 별도의 배양액 스무 개를 각각 파지와 함께 평판에 깔았더니 평균은 ${M.mean(M.CULTURES)}, 분산은 ${Math.round(M.variance(M.CULTURES))}이었습니다. 큰 배양액 하나에서 시료 스무 개를 취했더니 평균은 ${M.mean(M.SAMPLES)}, 분산은 ${M.variance(M.SAMPLES).toFixed(1)}으로, 표본추출만으로 예상되는 값이었습니다. 돌연변이는 바이러스보다 먼저 있었습니다. 조슈아와 에스터 레더버그는 1952년 복제 평판법으로 같은 결과를 보였습니다. 선택을 한 번도 받지 않은 평판의 복사본에서도 저항성 집락이 같은 위치에 있었습니다.</p>
      <p>배양액으로부터 <b>돌연변이율</b>도 구할 수 있습니다. 돌연변이는 무작위로 생기므로 배양액당 개수는 푸아송 분포를 따르고, 돌연변이가 없는 배양액의 비율은 P₀ = e<sup>−m</sup>입니다. 여기서 P₀ = ${M.CULTURES.filter(x => x === 0).length}/${M.CULTURES.length}이므로 m = −ln ${M.P0} = 배양액당 돌연변이 ${M.M_MUT.toFixed(2)}개입니다. 각 배양액이 자란 세포 수 ${sci(M.FLUCT.cells)}로 나누면 비율은 세포 분열당 약 ${sci(M.MU)}입니다.</p>`,
    cam: { target: [ST.fluct - 0.4, -0.6, 0], az: 0, el: 3, dist: 27 }, lit: 'cultures', look: {}, scene: 'fluct',
    fig: "잭팟과 표본추출 잡음",
  },
  {
    kicker: '6.3', title: "돌연변이원", sub: "그리고 에임스 검사",
    body: `
      <p class="lede">외부 원인 없이 생기는 돌연변이는 <b>자발적</b>입니다. 복제 오류, 드문 형태의 염기, 염기 상실이나 C가 U로 바뀌는 탈아미노화 같은 손상이 원인입니다. <b>돌연변이원</b>은 그 비율을 높입니다.</p>
      <table class="data">
        <tr><th>종류</th><th>예</th><th>작용</th></tr>
        ${M.MUTAGENS.map(([k, e, w]) => `<tr><td>${k}</td><td>${e}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>발암 물질은 대부분 돌연변이원이므로 브루스 에임스는 이를 바탕으로 빠른 검사를 만들었습니다. <i>his</i> 유전자에 돌연변이가 있는 <i>Salmonella</i> 균주는 히스티딘을 만들지 못해 히스티딘 없이는 자라지 못합니다. 히스티딘이 흔적만 든 배지에 깔면 세포가 <i>his</i><sup>+</sup>로 복귀 돌연변이를 일으킨 경우에만 집락을 이룹니다. 어떤 균주는 염기 치환으로, 다른 균주는 틀이동으로 복귀하므로, 이 검사로 화학 물질이 어떤 종류의 돌연변이를 일으키는지 알 수 있습니다.</p>
      <p>많은 화학 물질은 간 효소가 처리한 뒤에야 돌연변이원이 되므로 쥐 간 추출물(S9)을 넣습니다. 그림의 가상 평판에서 대조군에는 복귀 돌연변이 집락이 ${M.AMES.control}개, 시험 물질에는 ${M.AMES.test}개로 ${M.FOLD.toFixed(2)}배입니다. 흔한 기준은 대조군의 ${M.AMES.rule}배 이상이고 용량이 늘수록 커지면 양성으로 봅니다.</p>`,
    cam: { target: [ST.ames, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'testPlate', look: {}, scene: 'ames',
    fig: "복귀 돌연변이체: 대조군과 시험군",
  },
  {
    kicker: '6.4', title: "DNA 수선", sub: "교정, 불일치 수선, 절제",
    body: `
      <p class="lede">중합효소는 대부분 옳은 염기를 고르며, 놓친 오류의 대부분은 이후의 여러 체계가 잡아냅니다.</p>
      <table class="data">
        <tr><th>단계</th><th>염기당 오류</th></tr>
        ${M.FIDELITY.map(([s, r]) => `<tr><td>${s}</td><td>약 10<sup>${Math.log10(r)}</sup></td></tr>`).join('')}
      </table>
      <p><b>교정:</b> 중합효소의 3′→5′ 엑소뉴클레이스가 방금 붙은 잘못된 염기를 제거합니다. <b>불일치 수선</b>은 복제 뒤에 남은 불일치를 고칩니다. <i>E. coli</i>에서는 MutS가 불일치를 찾고, 새 가닥은 GATC 부위가 아직 메틸화되지 않았으므로 구별되어 오래된 가닥의 염기가 유지됩니다.</p>
      <p><b>직접 복구</b>는 손상을 그 자리에서 되돌립니다. 광회복효소는 빛을 이용해 티민 이합체를 끊고, 메틸전이효소는 O⁶-메틸구아닌에서 알킬기를 떼어 냅니다. <b>염기 절제 수선</b>은 우라실 같은 손상된 염기 하나를 제거하는 글리코실레이스에서 시작합니다. 그림의 <b>뉴클레오타이드 절제 수선</b>은 자외선이 만드는 <b>티민 이합체</b>처럼 이중나선을 일그러뜨리는 부피가 큰 손상을 처리합니다. <i>E. coli</i>에서는 UvrABC 단백질이 손상된 가닥을 ${M.NER.cut[1] - M.NER.cut[0]}개 뉴클레오타이드 간격으로 양쪽에서 자르고, 헬리케이스가 그 조각을 제거하며, DNA 중합효소 I이 다른 가닥을 이용해 틈을 메우고, 리가아제가 봉합합니다. 사람은 다른 단백질들로 24개에서 32개의 뉴클레오타이드를 잘라 내며, 그중 하나가 없는 사람은 햇빛에 극도로 민감하고 피부암이 생기는 <b>색소성 건피증</b>에 걸립니다.</p>
      <p>두 가닥이 모두 끊어진 곳은 염기 몇 개를 잃을 수 있는 <b>비상동 말단 접합</b>이나 자매 염색분체를 복사하는 <b>상동 재조합</b>으로 이어집니다. 불일치 수선의 유전적 결함은 린치 증후군을, 재조합(BRCA1, BRCA2)의 결함은 유방암과 난소암을 일으킵니다.</p>`,
    cam: { target: [ST.repair, 0.6, 0], az: 0, el: 3, dist: 26 }, lit: 'patch', look: {}, scene: 'repair',
    fig: "뉴클레오타이드 절제 수선",
  },
  {
    kicker: '6.5', title: "염색체 재배열", sub: "결실, 중복, 역위, 전좌",
    body: `
      <p class="lede">더 큰 돌연변이는 염색체의 구조를 바꿉니다. 그림은 염색체 분절을 A부터 G까지로 표시하고, 동원체는 D와 E 사이에 있습니다.</p>
      <table class="data">
        <tr><th>재배열</th><th>새로운 순서</th></tr>
        ${M.MODES.map(m => `<tr><td>${m.name}</td><td>${m.order.replace('|', '•').replace(/[a-z]/g, c => `<b>${c.toUpperCase()}</b>`)}</td></tr>`).join('')}
      </table>
      <p><b>결실</b>은 분절을 잃는 것이며, 큰 결실은 이형접합자에서도 대개 해롭습니다. 일부 유전자는 사본 하나만으로는 양이 부족하기 때문입니다. 묘성 증후군은 5번 염색체 짧은 팔의 결실입니다. <b>중복</b>은 분절을 반복시킵니다. 중복된 유전자는 자유롭게 변할 수 있고, 글로빈 같은 유전자군이 그렇게 생겨났습니다.</p>
      <p><b>역위</b>는 분절을 뒤집습니다(표에서 굵게 표시). <b>동원체 비포함</b> 역위는 한쪽 팔 안에 있고, <b>동원체 포함</b> 역위는 동원체를 포함하여 팔의 길이를 바꿀 수 있습니다. 역위는 아무것도 잃지 않지만, 이형접합자에서 고리 안쪽에 교차가 일어나면 조각이 모자라거나 남는 생식세포가 생깁니다. 그래서 재조합형 자손이 사라지고 역위 속의 유전자들은 함께 유전됩니다.</p>
      <p><b>전좌</b>는 분절을 다른 염색체로 옮깁니다. 상호 전좌에서는 두 염색체가 끝부분을 맞바꿉니다. 9번과 22번 염색체가 맞바뀐 필라델피아 염색체는 <i>BCR</i>와 <i>ABL</i>을 융합시켜 만성 골수성 백혈병을 일으킵니다. 로버트슨 전좌는 말단동원체 염색체 두 개를 동원체에서 융합시키며, 다운 증후군의 몇 퍼센트가 이것이 원인입니다.</p>`,
    cam: { target: [ST.rearr, 0.3, 0], az: 0, el: 3, dist: 26 }, lit: 'moved', look: {}, scene: 'rearr',
    fig: "한 염색체의 다섯 가지 배열",
  },
  {
    kicker: '6.6', title: "이수성과 배수성", sub: "염색체 수의 변화",
    body: `
      <p class="lede">그림의 생물은 염색체 종류가 ${M.PLOIDY.n}가지입니다. 정상 이배체는 각 종류를 두 개씩 가지며, 2<i>n</i> = ${M.count(0)}입니다.</p>
      <table class="data">
        <tr><th>핵형</th><th>염색체</th><th>수</th></tr>
        ${M.KARYO.map((k, i) => `<tr><td>${k.name}</td><td>${k.label}</td><td>${M.count(i)}</td></tr>`).join('')}
      </table>
      <p><b>이수성</b>은 염색체가 하나씩 늘거나 줄어드는 것으로, 대개 감수 분열에서 상동 염색체나 자매 염색분체가 분리되지 않는 <b>비분리</b> 때문에 생깁니다. 사람에서는 대부분 태어나기 전에 치명적입니다. 다운 증후군은 21번 삼염색체성(${M.HUMAN.trisomy21}개의 염색체)이며, 어머니의 나이에 따라 위험이 급격히 높아집니다. 터너 증후군은 45,X(${M.HUMAN.turner}개)로, 사람에서 살아남는 유일한 일염색체성입니다. 클라인펠터 증후군은 47,XXY(${M.HUMAN.klinefelter}개)입니다. X 염색체는 하나만 남기고 불활성화되므로, X 염색체의 과잉이나 결핍은 상염색체보다 잘 견딥니다.</p>
      <p><b>배수성</b>은 염색체 세트가 통째로 늘어나는 것입니다. 동물에서는 드물지만 식물에서는 흔합니다. <b>동질 배수체</b>는 자기 세트를 두 배로 늘리고, <b>이질 배수체</b>는 두 종의 세트를 합칩니다. 빵밀은 조상 세 종의 이질 육배체로, 2<i>n</i> = ${M.WHEAT.ploidy}<i>x</i> = ${M.WHEAT.ploidy * M.WHEAT.x}입니다. 삼배체는 세 세트를 감수 분열에서 고르게 나눌 수 없으므로 대개 불임입니다. 그래서 흔한 바나나(3<i>x</i> = ${M.BANANA.ploidy * M.BANANA.x})와 씨 없는 수박에는 씨가 없습니다.</p>`,
    cam: { target: [ST.ploidy, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'karyotype', look: {}, scene: 'ploidy',
    fig: "정배수체, 이수체, 배수체",
  },
];

export const PLATES = {
  mrnaMut: { text: "β-글로빈 mRNA의 처음 아홉 개 코돈입니다. 바뀐 염기는 더 굵게 그렸습니다.", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['mutation', m.name], ["6번 코돈", m.seq.slice(M.AT6, M.AT6 + 3)]]; } },
  protein: { text: "mRNA가 암호화하는 아미노산으로, 하나에 구슬 하나입니다. 돌연변이로 바뀐 것은 빨간색입니다.", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['protein', m.protein.join('-')]]; } },
  cultures: { text: "별도 배양액 20개에서 얻은 저항성 집락(가상): 대부분 없고, 잭팟이 몇 개 있습니다.", facts: () => [['mean', `${M.mean(M.CULTURES)}`], ['variance', `${Math.round(M.variance(M.CULTURES))}`], ["집락이 없는 배양액", `${M.CULTURES.filter(x => x === 0).length} of ${M.CULTURES.length}`]] },
  samples: { text: "한 배양액에서 취한 시료 20개의 저항성 집락(가상): 표본추출 잡음뿐입니다.", facts: () => [['mean', `${M.mean(M.SAMPLES)}`], ['variance', M.variance(M.SAMPLES).toFixed(1)]] },
  control: { text: "대조군 평판: 화학 물질을 넣지 않은 his⁻ Salmonella입니다. 집락 하나하나가 자발적 복귀 돌연변이체입니다.", facts: () => [['colonies', `${M.AMES.control}`]] },
  testPlate: { text: "시험 화학 물질과 간 추출물을 넣은 평판입니다.", facts: () => [['colonies', `${M.AMES.test}`], ["대조군의 배수", M.FOLD.toFixed(2)]] },
  dnaRepair: { text: "수선되는 DNA입니다. 위는 손상된 가닥, 아래는 온전한 주형입니다.", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  dimer: { text: "자외선이 이웃한 티민 두 개를 이어 붙여 만든 사이클로뷰테인 이합체입니다. 이중나선을 구부리고 복제를 막습니다.", facts: () => [["만드는 곳:", "자외선"]] },
  excised: { text: "이합체 주위에서 잘려 나와 헬리케이스가 제거한 조각입니다.", facts: () => [['length', `뉴클레오타이드 ${M.NER.cut[1] - M.NER.cut[0]}개(E. coli)`]] },
  patch: { text: "온전한 가닥을 바탕으로 DNA 중합효소 I이 만든 새 DNA(빨강)로, 리가아제가 봉합합니다.", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  segments: { text: "염색체의 분절 A부터 G까지이며, 동원체(검정)는 D와 E 사이에 있습니다.", facts: s => [['arrangement', M.MODES[M.rearrAt(s.c)].name]] },
  moved: { text: "재배열로 바뀐 분절입니다. 두 배가 되었거나, 뒤집혔거나, 틈 옆에 놓였습니다.", facts: s => { const m = M.MODES[M.rearrAt(s.c)]; return [['order', m.order.replace('|', '•')], ["동원체를 포함", M.pericentric(m.order) ? 'yes' : 'no']]; } },
  karyotype: { text: "종류별로 분류한 세포의 염색체입니다. 세 종류이고 각각 몇 개씩 있습니다.", facts: s => { const k = M.karyoAt(s.c); return [['karyotype', `${M.KARYO[k].name}, ${M.KARYO[k].label}`], ['chromosomes', `${M.count(k)}`]]; } },
  extra: { text: "삼염색체성의 여분 염색체입니다. 비분리로 생긴 2번 염색체 세 개입니다.", facts: () => [["사람의 예", `21번 삼염색체성, 염색체 ${M.HUMAN.trisomy21}개`]] },
};
