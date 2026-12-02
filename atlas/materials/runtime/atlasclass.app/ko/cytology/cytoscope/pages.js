// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const nm = m => f(m * 1e9, 0);

export const PAGES = [
  {
    kicker: "1장", title: "세포 관찰", sub: "현미경, 분해능, 분획",
    body: `
      <p class="lede">세포가 하는 거의 모든 일은 눈에 보이기엔 너무 작은 규모에서 일어납니다. 세포 생물학은 무엇보다 사람이 들여다볼 수 있게 해 준 도구들의 역사입니다.</p>
      <p>로버트 훅은 1665년 코르크의 “세포”에 이름을 붙였습니다. 안토니 판 레이우엔훅은 몇 년 뒤 렌즈 하나로 살아 있는 세균을 보았습니다. 1839년에는 마티아스 슐라이덴과 테오도어 슈반이 모든 식물과 동물이 세포로 이루어져 있다고 결론지었고, 1855년 루돌프 피르호는 모든 세포는 다른 세포에서 나온다고 덧붙였습니다.</p>
      <p>이 장은 세포를 어떻게 보고 분해하는지를 다룹니다. 세포 속 대상들이 얼마나 큰지, 광학 현미경이 왜 마이크로미터의 5분의 1보다 훨씬 작은 것을 보여 주지 못하는지, 형광 표지가 어떻게 한 종류의 단백질만 밝히는지, 전자가 어떻게 그 한계를 넘는지, 그리고 원심 분리기가 어떻게 부서진 세포의 부분들을 크기별로 가르는지를 살펴봅니다.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 8, dist: 31 }, lit: 'things', look: {}, scene: 'scale',
    fig: "막에서 난자까지",
  },
  {
    kicker: '1.1', title: "세포의 규모", sub: "나노미터에서 마이크로미터까지",
    body: `
      <p class="lede">세포와 그 속의 구조는 열 배씩 다섯 단계에 걸쳐 있습니다. 열 배 단계마다 같은 폭을 주는 눈금자, 즉 <b>로그 눈금</b>이 이들을 나란히 놓을 수 있는 유일한 방법입니다.</p>
      <table class="data">
        <tr><th>대상</th><th>전형적인 크기</th><th></th></tr>
        ${M.THINGS.map(t => `<tr><td>${t.name}</td><td>${M.fmtSize(t.size)}</td><td>${t.note}</td></tr>`).join('')}
      </table>
      <p>단위: 1밀리미터(mm) = 1,000마이크로미터(µm)이고, 1 µm = 1,000나노미터(nm)입니다. 적혈구 약 ${big(M.RBC_PER_MM)}개를 나란히 놓으면 1밀리미터가 됩니다.</p>
      <p>기구마다 구별해 낼 수 있는 가장 작은 세부가 있으며, 이를 <b>분해능</b>이라 합니다. 눈금자 아래의 막대가 이를 보여 줍니다. 맨눈은 약 ${M.fmtSize(M.LIMITS[0][1])}, 광학 현미경은 약 ${M.fmtSize(M.LIMITS[1][1])}, 전자 현미경은 생물 단면에서 약 ${M.fmtSize(M.LIMITS[2][1])}입니다. 그래서 광학 현미경은 세포, 핵, 비교적 큰 세포 소기관을 보여 주지만, 리보솜, 막, 바이러스를 보려면 전자가 필요합니다.</p>
      <p>대부분의 세포가 작은 데는 이유가 있습니다. 세포가 들여오고 내보내는 모든 것은 표면을 지나는데, 부피는 표면보다 빠르게 커집니다. 세균은 길이가 몇 마이크로미터이고, 대부분의 동물 세포는 지름이 10~30 µm입니다.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: 0, el: 3, dist: 29 }, lit: 'things', look: {}, scene: 'scale',
    fig: "세포의 로그 눈금자",
  },
  {
    kicker: '1.2', title: "광학 현미경의 한계", sub: "회절과 분해능",
    body: `
      <p class="lede">렌즈는 빛을 한 점에 모을 수 없습니다. 렌즈의 둥근 구멍을 지나는 빛은 회절로 퍼지므로, 시료의 각 점은 둘레에 희미한 고리가 있는 작고 밝은 원반, 즉 <b>에어리 무늬</b>로 상이 맺힙니다.</p>
      <p>두 점은 그 원반이 너무 많이 겹치지 않을 때만 구별됩니다. 일반적인 규칙인 <b>레일리 기준</b>은 한 원반의 중심이 다른 원반의 첫 번째 어두운 고리에 놓일 때를 한계로 잡습니다.</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61\,\lambda}{\mathrm{NA}}, \qquad \mathrm{NA} = n \sin\theta`)}</div>
      <p>여기서 λ는 파장이고 NA는 렌즈의 <b>개구수</b>입니다. 개구수는 렌즈와 시료 사이 매질의 굴절률 <i>n</i>과 렌즈가 모으는 빛 원뿔의 반각 θ의 사인을 곱한 값입니다. 좋은 유침 대물렌즈(기름, <i>n</i> = ${M.RES.oil})는 NA = ${M.RES.NA}에 이릅니다. ${nm(M.RES.lambda)} nm의 초록빛에서는:</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61 \times ${nm(M.RES.lambda)}\ \text{nm}}{${M.RES.NA}} \approx ${nm(M.D_LIMIT)}\ \text{nm}`)}</div>
      <p>건식 렌즈(공기, NA ${0.95})는 ${nm(M.D_DRY)} nm를 줍니다. 그림에서는 두 점이 서로 가까워집니다. 레일리 거리에서는 합쳐진 상(빨강)의 두 봉우리 사이가 여전히 ${f(M.DIP_RAYLEIGH * 100, 0)}% 패이고, 더 가까워지면 그 패임이 사라져 두 점이 하나로 보입니다.</p>
      <p>배율로는 이것을 해결할 수 없습니다. 흐릿한 상을 키우면 더 큰 흐림일 뿐이며, 이를 “빈 배율”이라 합니다. <i>d</i>를 줄이는 것은 더 짧은 파장이나 더 큰 개구뿐입니다. 초해상도 방법(STED, PALM, STORM, 2014년 노벨 화학상)은 형광 분자를 켰다 껐다 해서 이웃한 분자가 동시에 빛나지 않게 함으로써 이 한계를 피해 갑니다.</p>`,
    cam: { target: [ST.res, 0, 0], az: 0, el: 3, dist: 27 }, lit: 'airySum', look: {}, scene: 'res',
    fig: "분해되는 두 점과 분해되지 않는 두 점",
  },
  {
    kicker: '1.3', title: "형광", sub: "한 종류의 분자를 밝히기",
    body: `
      <p class="lede">형광 분자는 한 색의 빛을 흡수하고, 몇 나노초 뒤 더 긴 파장의 빛을 내놓습니다. 방출된 색만 보면 어두운 배경 속에서 그 분자가 어디 있는지 알 수 있습니다.</p>
      <p>해파리 <i>Aequorea victoria</i>에서 얻은 녹색 형광 단백질(GFP)이 이것을 일상적인 일로 만들었습니다. GFP 유전자를 어떤 단백질의 유전자에든 붙일 수 있어, 살아 있는 세포가 스스로 표지된 사본을 만듭니다. 흔히 쓰는 형태인 EGFP는 ${M.FLUOR.ex} nm(파랑)에서 가장 잘 흡수하고 ${M.FLUOR.em} nm(초록)에서 가장 강하게 방출합니다. 시모무라 오사무, 마틴 챌피, 로저 첸이 이 공로로 2008년 노벨 화학상을 함께 받았습니다.</p>
      <p>방출된 광자는 흡수된 광자보다 에너지가 적습니다. 그 사이에 분자가 이완하면서 일부를 잃기 때문입니다. <i>E</i> = <i>hc</i>/λ이고 <i>hc</i> = ${M.HC} eV·nm일 때:</p>
      <div class="eq">${tex(String.raw`E_{${M.FLUOR.ex}} = \frac{${M.HC}}{${M.FLUOR.ex}} = ${f(M.eV(M.FLUOR.ex))}\ \text{eV}, \qquad E_{${M.FLUOR.em}} = ${f(M.eV(M.FLUOR.em))}\ \text{eV}`)}</div>
      <p>두 봉우리 사이의 ${M.STOKES} nm 간격이 <b>스토크스 이동</b>입니다. 현미경이 두 빛을 가를 수 있는 것은 이 덕분입니다. 필터 큐브는 시료에는 ${M.FILTER.ex.join('–')} nm만 보내고 눈이나 카메라에는 ${M.FILTER.em.join('–')} nm만 돌려보내며, ${M.FILTER.mirror} nm 아래는 반사하고 그 위는 통과시키는 거울을 거칩니다.</p>
      <p><b>공초점</b> 현미경은 초점면 위아래의 빛을 막는 핀홀을 더해, 두꺼운 세포를 광학 절편으로 찍어 3차원으로 쌓을 수 있습니다. 형광 염료가 달린 항체(면역 형광)도 같은 방식으로 고정된 세포 속 단백질을 표지합니다.</p>`,
    cam: { target: [ST.fluor, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'emit', look: {}, scene: 'fluor',
    fig: "GFP의 스펙트럼과 필터 큐브",
  },
  {
    kicker: '1.4', title: "전자 현미경", sub: "더 짧은 파장",
    body: `
      <p class="lede">전자는 파동처럼 행동하며, 드브로이 파장은 λ = <i>h</i>/<i>p</i>입니다. 큰 전압으로 가속하면 그 파장은 빛보다 수천 배 짧습니다.</p>
      <p>전압 <i>V</i>로 가속된 전자의 운동량은 운동 에너지 <i>eV</i>에서 구합니다. 100 kV에서는 빛의 절반쯤 되는 속력이므로 작은 상대론적 항을 포함합니다.</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{\sqrt{2 m_e e V\left(1 + \frac{eV}{2 m_e c^2}\right)}} = ${f(M.L100 * 1e12)}\ \text{pm at } ${M.EM.kV}\ \text{kV}`)}</div>
      <p>(보정 없이는 ${f(M.L100C * 1e12)} pm.) 이는 ${nm(M.RES.lambda)} nm 빛보다 약 ${big(M.RATIO / 1000)},000배 짧습니다. 전자 렌즈는 자기장으로 빔을 굽히는 코일이며 유리보다 훨씬 불완전해서 개구가 아주 작습니다. 실제 투과 전자 현미경은 생물 단면에서 약 ${f(M.EM_RES * 1e9, 1)} nm를 분해합니다. 빛보다 천 배 좋은 것이지, 십만 배가 아닙니다.</p>
      <table class="data">
        <tr><th>방법</th><th>보여 주는 것</th></tr>
        <tr><td>투과 전자 현미경 (TEM)</td><td>중금속(오스뮴, 우라늄, 납)으로 염색한 두께 50–100 nm의 얇은 절편을 통과한 전자</td></tr>
        <tr><td>주사 전자 현미경 (SEM)</td><td>금속으로 코팅한 표면에서 산란된 전자: 3차원처럼 보이는 표면</td></tr>
        <tr><td>저온 전자 현미경 (cryo-EM)</td><td>얇은 얼음에 얼린 염색하지 않은 분자. 수천 장의 상을 평균 내어 3차원 지도로 만든다 (2017년 노벨상)</td></tr>
      </table>
      <p>경통은 진공으로 유지됩니다. 공기가 빔을 산란시키기 때문이므로, 시료는 고정하거나 얼려야 하며 전자 현미경으로는 살아 있는 세포를 볼 수 없습니다. 현재 가장 좋은 cryo-EM 지도는 약 ${f(M.CRYO_RES * 1e10, 1)} Å에 이르며, 개별 원자의 위치를 정할 수 있을 정도입니다.</p>`,
    cam: { target: [ST.em, 0, 0], az: -14, el: 6, dist: 24 }, lit: 'beam', look: {}, scene: 'em',
    fig: "투과 전자 현미경",
  },
  {
    kicker: '1.5', title: "세포 분해하기", sub: "분별 원심 분리",
    body: `
      <p class="lede">소기관이 하는 일을 알아내려면 그것을 정제합니다. 세포를 완충된 설탕 용액에서 깨뜨려(균질화) 열고, 원심 분리기가 조각들을 가라앉는 속도에 따라 가릅니다.</p>
      <p>회전하는 회전자는 시험관 속 내용물을 마치 중력이 수천 배 센 것처럼 바깥으로 밉니다. <b>상대 원심력</b>은 ω²<i>r</i>/<i>g</i>입니다. <i>r</i>을 센티미터로, 속도를 분당 회전수로 쓰면:</p>
      <div class="eq">${tex(String.raw`\text{RCF} = 1.118 \times 10^{-5}\; r\,(\text{rpm})^2 = 1.118\times10^{-5} \times ${M.SPIN.r} \times ${big(M.SPIN.rpm)}^2 = ${big(M.RCF)} \times g`)}</div>
      <p>크고 밀도 높은 입자가 먼저 바닥에 닿습니다. <b>분별 원심 분리</b>는 균질액을 돌린 뒤 침전물 위의 액체(상층액)를 따라 내고, 그것을 더 세게, 더 오래 돌립니다.</p>
      <table class="data">
        <tr><th>회전</th><th>시간</th><th>침전물</th></tr>
        ${M.STEPS.map(s => `<tr><td>${big(s.g)} × <i>g</i></td><td>${s.time}</td><td>${s.pellet}</td></tr>`).join('')}
      </table>
      <p>각 침전물은 농축된 것이지 순수한 것이 아닙니다. 다음 단계인 <b>밀도 기울기 원심 분리</b>는 시료를 설탕 기울기 위에 얹고, 각 입자가 용액의 밀도가 자신과 같아지는 곳에 자리 잡을 때까지 돌립니다. 알베르 클로드, 크리스티앙 드 뒤브, 조지 팰레이드는 이렇게, 그리고 전자 현미경으로 세포를 분획한 공로로 1974년 노벨상을 함께 받았습니다. 드 뒤브는 리소좀과 퍼옥시좀을 찾았고, 팰레이드는 분비 단백질의 경로를 밝혔습니다.</p>
      <p>입자가 가라앉는 속도를 가속도로 나눈 값이 <b>침강 계수</b>이며 단위는 스베드베리(S, 10<sup>−13</sup> s)입니다. 진핵생물 리보솜은 80S이고 그 소단위는 60S와 40S입니다. 가라앉는 속도는 질량뿐 아니라 모양에도 달려 있으므로 S 값은 더해지지 않습니다.</p>`,
    cam: { target: [ST.spin, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'tubes', look: {}, scene: 'spin',
    fig: "네 번의 회전, 네 가지 침전물",
  },
];

export const PLATES = {
  ruler: { text: "로그 눈금: 표시된 눈금마다 앞의 것의 열 배이므로, 나노미터와 밀리미터가 한 눈금자에 들어갑니다.", facts: () => [["왼쪽 끝", "1 nm"], ["오른쪽 끝", "1 mm"], ['span', "백만 배"]] },
  things: { text: "각 대상은 전형적인 크기에 놓여 있으며, 화살표가 작은 것부터 차례로 찾아갑니다.", facts: s => { const t = M.THINGS[M.thingAt(s.c)]; return [["보임", t.name.replace(/<[^>]+>/g, '')], ['size', M.fmtSize(t.size)], ['note', t.note]]; } },
  limits: { text: "각 막대는 기구가 구별하는 가장 작은 세부에서 밀리미터까지 이어집니다. 그 기구가 보여 줄 수 있는 범위입니다.", facts: () => M.LIMITS.map(([n, m]) => [n, M.fmtSize(m)]) },
  airyA: { text: "각 점은 에어리 무늬로 상이 맺힙니다. 가운데 원반과 희미한 고리. 첫 번째 어두운 고리는 레일리 거리 하나만큼 바깥에 있습니다.", facts: s => [['separation', `레일리 거리 ${f(M.sepAt(s.c))}`], ["레일리 거리", `${nm(M.D_LIMIT)} nm (λ ${nm(M.RES.lambda)} nm, NA ${M.RES.NA})`]] },
  airySum: { text: "두 상이 더해집니다. 두 봉우리 사이가 패여 있으면 두 점이 분해된 것이고, 레일리 거리보다 가까워지면 메워집니다.", facts: s => [['dip', `${f(M.dip(M.sepAt(s.c)) * 100, 0)}%`], ["한계에서의 패임", `${f(M.DIP_RAYLEIGH * 100, 0)}%`]] },
  excite: { text: "EGFP가 각 파장을 얼마나 강하게 흡수하는지. 파랑에서 최대.", facts: () => [['peak', `${M.FLUOR.ex} nm`], ["광자 에너지", `${f(M.eV(M.FLUOR.ex))} eV`]] },
  emit: { text: "EGFP가 돌려주는 빛. 더 긴 파장, 더 낮은 에너지.", facts: () => [['peak', `${M.FLUOR.em} nm`], ["광자 에너지", `${f(M.eV(M.FLUOR.em))} eV`], ["스토크스 이동", `${M.STOKES} nm`]] },
  filters: { text: "여기 필터는 파란 대역만 세포에 닿게 하고, 방출 필터는 초록 대역만 카메라에 닿게 합니다.", facts: () => [['in', `${M.FILTER.ex.join('–')} nm`], ['out', `${M.FILTER.em.join('–')} nm`]] },
  gfp: { text: "GFP: 열한 개의 β 가닥으로 된 깡통 속에, 자기 아미노산 세 개로 만들어진 발광 발색단이 들어 있다.", facts: () => [['from', "Aequorea victoria"], ['size', "아미노산 238개"]] },
  gun: { text: "가열 음극 또는 전계 방출 음극이 전자를 내놓고, 양극이 100 kV로 이를 가속합니다.", facts: () => [['wavelength', `${f(M.L100 * 1e12)} pm`], ["초록빛과 비교", `${big(M.RATIO)}배 더 짧음`]] },
  lenses: { text: "자기장으로 빔을 모으는 코일: 집광 렌즈는 시료에, 대물 렌즈와 투사 렌즈는 확대된 상에 모읍니다.", facts: () => [['resolution', `단면에서 ≈ ${f(M.EM_RES * 1e9, 1)} nm`]] },
  specimen: { text: "전자가 통과할 만큼 얇게 고정하고 포매한 절편으로, 전자를 산란시키는 중금속으로 염색합니다.", facts: () => [['thickness', "50–100 nm"], ['stains', "오스뮴, 우라늄, 납"]] },
  screen: { text: "산란된 전자가 없는 곳은 어둡게 보입니다. 염색의 음화입니다.", facts: () => [['detector', "형광 스크린 또는 카메라"]] },
  beam: { text: "렌즈마다 초점이 맞춰져 날아가는 전자. 경통은 공기가 전자를 산란시키지 않도록 진공입니다.", facts: () => [['voltage', `${M.EM.kV} kV`], ['speed', "빛 속력의 절반쯤"]] },
  rotor: { text: "회전자가 시험관을 바깥으로 젖히면 내용물은 중력의 ω²r/g배를 느끼고, 침전물은 바깥쪽 끝에 쌓입니다.", facts: () => [['radius', `${M.SPIN.r} cm`], ['speed', `${big(M.SPIN.rpm)} rpm`], ['RCF', `${big(M.RCF)} × g`]] },
  tubes: { text: "각 회전의 상층액은 더 세고 긴 회전으로 넘어가며, 각 침전물에는 앞선 것보다 더 작은 입자가 들어 있습니다.", facts: s => { const st = M.STEPS[M.stepAt(s.c)]; return [['spin', `${big(st.g)} × g, ${st.time}`], ['pellet', st.pellet]]; } },
};
