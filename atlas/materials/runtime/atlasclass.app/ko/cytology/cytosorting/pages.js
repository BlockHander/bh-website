// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "3장", title: "단백질 분류", sub: "신호 서열, 핵공, 그리고 소포체",
    body: `
      <p class="lede">사람의 세포는 약 1만 종류의 단백질을 만들며, 거의 모두 세포질의 리보솜에서 만들어집니다. 각 단백질은 알맞은 구획에 도착해야 하고, 저마다 자기 주소를 지니고 있습니다.</p>
      <p>주소는 <b>신호 서열</b>입니다. 수용체가 알아보는 짧은 아미노산 구간이지요. 귄터 블로벨은 소포체로 들어가는 단백질에서 이를 밝혀내 1999년 노벨상을 받았습니다.</p>
      <p>이 장에서는 구획의 지도를 그리고, 신호를 읽고, 세 가지 진입 경로를 따라갑니다. 핵공을 통과하는 경로, 단백질이 만들어지는 동안 소포체로 들어가는 경로, 만들어진 뒤 미토콘드리아로 들어가는 경로입니다.</p>`,
    cam: { target: [ST.comp, 0, 0], az: -10, el: 8, dist: 29 }, lit: 'cellComp', look: {}, scene: 'comp',
    fig: "세포의 구획",
  },
  {
    kicker: '3.1', title: "구획", sub: "방으로 이루어진 세포",
    body: `
      <p class="lede">진핵세포는 막으로 구획이 나뉘어 있고, 구획마다 고유한 단백질과 고유한 화학 환경이 있습니다. 리소좀은 산성이고, 소포체는 산화적이며, 세포질은 환원적입니다.</p>
      <p>부피가 약 ${big(M.CELL_VOL)} µm³인 간세포(hepatocyte)에서는 다음과 같습니다.</p>
      <table class="data">
        <tr><th>구획</th><th>부피 비율(%)</th></tr>
        ${M.VOLUME.map(([n, p]) => `<tr><td>${n}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p>여기에는 약 ${M.COUNTS.map(([n, k]) => `${big(k)} ${n}`).join(', ')}가 들어 있습니다. 부피의 ${M.VOLUME[1][1]}%를 미토콘드리아 ${big(M.COUNTS[0][1])}개가 나눠 가지므로, 미토콘드리아 하나는 약 ${f(M.MITO_VOL, 2)} µm³입니다.</p>
      <p>단백질은 세 가지 방식으로 구획 사이를 이동합니다.</p>
      <table class="data">
        <tr><th>방식</th><th>구획 사이</th><th>방법</th></tr>
        ${M.ROUTES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>소포체, 골지체, 엔도솜, 리소좀은 소낭으로 이어진 하나의 <b>내막계</b>를 이룹니다(4장). 미토콘드리아, 색소체, 퍼옥시좀은 따로 떨어져 있어서, 이들의 단백질은 세포질에서 곧바로 옵니다.</p>`,
    cam: { target: [ST.comp, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'volumes', look: {}, scene: 'comp',
    fig: "구획별 부피",
  },
  {
    kicker: '3.2', title: "신호 서열", sub: "아미노산으로 쓴 주소",
    body: `
      <p class="lede">신호는 정확한 글자가 아니라 성질로 읽힙니다. 소수성 잔기가 연속된 구간만 있으면 서로 다른 많은 소포체 신호가 작동합니다. 신호를 다른 단백질로 옮겨 붙이면 그 단백질은 신호가 가리키는 곳으로 갑니다.</p>
      <table class="data">
        <tr><th>목적지</th><th>사슬에서의 위치</th><th>예</th><th>정체</th></tr>
        ${M.SIGNALS.map(s => `<tr><td>${s.to}</td><td>${s.where}</td><td><code>${s.seq}</code></td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>예는 한 글자 부호로 쓴 것입니다. 소포체 신호 서열, KDEL(Lys-Asp-Glu-Leu), 효모 시토크롬 <i>c</i> 산화효소 소단위 IV의 전서열(양전하 잔기 ${M.POS(M.SIGNALS[2].seq)}개, 음전하 잔기 ${M.NEG(M.SIGNALS[2].seq)}개), SV40 바이러스 큰 T 항원의 핵 위치 신호(NLS), 그리고 퍼옥시좀의 SKL입니다.</p>
      <p>어떤 신호는 쓰고 나면 잘려 나가고(소포체 신호, 미토콘드리아 전서열), 어떤 신호는 계속 작동해야 하므로 남아 있습니다(NLS: 핵은 유사분열이 끝날 때마다 다시 만들어지고 그 단백질은 다시 들여와야 합니다). 신호가 없는 단백질은 세포질에 남습니다.</p>
      <p>실수에는 결과가 따릅니다. 제1형 원발성 고옥살산뇨증에서는 돌연변이 때문에 간 효소 AGT가 퍼옥시좀 신호 위에 미토콘드리아 신호까지 얻습니다. 그러면 이 효소는 미토콘드리아로 가서 일하지 못합니다.</p>`,
    cam: { target: [ST.signals, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'chains', look: {}, scene: 'signals',
    fig: "다섯 가지 신호, 다섯 가지 목적지",
  },
  {
    kicker: '3.3', title: "핵공", sub: "관문 수송과 Ran 회로",
    body: `
      <p class="lede">핵막은 두 겹의 막이며, 전형적인 포유류 세포에서는 ${M.NPC.pores}개의 <b>핵공 복합체</b>가 이 막을 뚫고 있습니다. 각 핵공(${M.NPC.mass}, 척추동물)은 약 ${M.NPC.nups}종류의 뉴클레오포린이 ${M.NPC.fold}회 대칭의 고리를 이루어 만들어집니다.</p>
      <p>작은 분자는 자유롭게 확산해 지나갑니다. 약 ${M.NPC.free} kDa를 넘으면, 무질서한 FG 반복 뉴클레오포린으로 이루어진 핵공의 그물을 통한 확산이 매우 느려지므로 단백질에는 안내자가 필요합니다. 화물의 NLS에 결합해 그물 사이로 미끄러져 지나가는 <b>핵 수송 수용체</b>(임포틴)입니다.</p>
      <p>수송을 한 방향으로 만드는 것은 작은 GTP 가수분해효소 <b>Ran</b>입니다. Ran의 교환 인자는 염색질에 있으므로 핵 속의 Ran은 대부분 Ran-GTP이고, GTP 가수분해효소 활성화 단백질은 세포질에 있으므로 거기의 Ran은 Ran-GDP입니다. 그림에서는 다음과 같습니다.</p>
      <table class="data">
        <tr><th>단계</th><th></th></tr>
        <tr><td>1</td><td>임포틴이 세포질에서 화물에 결합한다</td></tr>
        <tr><td>2</td><td>둘이 함께 핵공을 건넌다</td></tr>
        <tr><td>3</td><td>핵 속에서 Ran-GTP가 임포틴에 결합하고, 화물이 풀려난다</td></tr>
        <tr><td>4</td><td>임포틴–Ran-GTP가 세포질로 되돌아간다</td></tr>
        <tr><td>5</td><td>GTP가 가수분해되고, Ran-GDP가 임포틴을 놓아 다음 화물을 맞을 준비가 된다</td></tr>
      </table>
      <p>방출은 같은 회로가 반대로 돌아가는 것입니다. 엑스포틴은 핵 속에서 Ran-GTP와 함께 있을 때만 화물에 결합하고, 세포질에서 GTP가 가수분해되면 화물을 내려놓습니다. 어느 쪽이든 에너지는 GTP이고, 방향은 Ran-GTP가 어디에 있는지에서 나옵니다.</p>
      <p>수송량은 많습니다. 사람의 세포가 ${f(M.HIST.genome / 1e9)} × 10<sup>9</sup> 염기쌍을 복제하려면 새 히스톤이 약 ${f(M.HISTONES / 1e8)} × 10<sup>8</sup>개(${M.HIST.bp} bp당 ${M.HIST.perNuc}개) 필요하고, 이것을 ${M.HIST.sHours}시간 동안의 S기에 모두 들여와야 합니다. 핵공이 3,500개라면 핵공 하나당 1분에 히스톤 약 ${big(M.histPerPoreMin(3500))}개입니다.</p>`,
    cam: { target: [ST.pore, 0, 0], az: -14, el: 10, dist: 26 }, lit: 'importin', look: {}, scene: 'pore',
    fig: "핵공을 통한 수송",
  },
  {
    kicker: '3.4', title: "소포체로", sub: "번역과 동시에 일어나는 수송",
    body: `
      <p class="lede">소포체, 골지체, 리소좀, 원형질막으로 가거나 세포 밖으로 나가는 단백질은 모두 같은 방식으로 시작합니다. 아직 만들어지는 중에 소포체 속으로 꿰어 넣어집니다.</p>
      <p>N 말단 신호 서열이 리보솜에서 나오면 <b>신호 인식 입자</b>(SRP)가 여기에 결합해 번역을 멈춥니다. SRP는 리보솜을 소포체막의 <b>SRP 수용체</b>로 데려가고, 수용체는 이를 ${M.SEC61.helices}개의 나선으로 이루어진 구멍인 <b>Sec61 트랜슬로콘</b>에 넘깁니다. SRP가 떠나면 번역이 다시 시작되고, 사슬은 구멍을 곧장 통과해 소포체 내강으로 자라 들어갑니다. <b>신호 펩티다아제</b>가 신호를 잘라 냅니다.</p>
      <p>이 일을 하는 리보솜 때문에 “거친” 소포체가 거칠어 보입니다. 리보솜은 미리 정해져 있지 않습니다. 같은 리보솜이 만드는 단백질에 신호가 있느냐에 따라 세포질 단백질도, 소포체 단백질도 만듭니다.</p>
      <p>막 단백질도 같은 장치에서 만들어집니다. 두 번째 소수성 구간인 <b>정지-전달</b> 서열이 꿰어 넣기를 멈추게 하고, 트랜슬로콘이 옆으로 열려 그 구간을 이중층에 넣어 주면 그 구간은 막을 가로지르는 나선으로 남습니다. 사슬 안쪽의 <b>신호-닻</b> 서열은 어느 방향으로든 꿰어 넣기를 시작합니다. 시작 신호와 정지 신호가 번갈아 나오면 여러 번 막을 통과하는 단백질이 앞뒤로 짜여 들어가므로, 그 위상은 서열에 쓰여 있는 셈입니다.</p>
      <p>내강에서 새 단백질은 샤페론(BiP)이 접어 주고, 단백질 이황화 이성질화효소가 이황화 결합을 만들어 주며, 대부분은 Asn-X-Ser/Thr 서열의 아스파라긴에 당 14개로 된 N-연결 올리고당을 얻습니다. 잘못 접힌 단백질은 세포질로 되돌려 보내 프로테아좀에서 분해하고, 이런 단백질이 쌓이면 <b>펼쳐진 단백질 반응</b>이 번역을 늦추고 샤페론을 더 만듭니다.</p>`,
    cam: { target: [ST.srp, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'chainER', look: {}, scene: 'srp',
    fig: "소포체로 꿰어 들어가는 단백질",
  },
  {
    kicker: '3.5', title: "미토콘드리아와 퍼옥시좀", sub: "번역이 끝난 뒤의 수송",
    body: `
      <p class="lede">미토콘드리아는 자기만의 작은 유전체를 지니고 있습니다. 사람에서는 ${big(M.MITO.mtDNA)} 염기쌍에 유전자 ${M.MITO.genes}개이지만, 암호화하는 단백질은 ${M.MITO.mtProteins}개뿐입니다. 나머지 약 ${big(M.MITO.proteome)}개는 세포질에서 만들어져 들어옵니다. 미토콘드리아 단백질체의 ${f(M.IMPORTED * 100, 0)}%입니다.</p>
      <p>이들은 번역이 끝난 뒤 펼쳐진 채로 들어옵니다. 세포질 샤페론이 전구체가 접히지 않게 막아 주고, 전구체의 N 말단 <b>전서열</b>(한쪽 면에 양전하를 띤 양친매성 나선)을 외막의 <b>TOM</b> 복합체가 알아봅니다. 사슬은 TOM을 통과한 뒤 내막의 <b>TIM23</b>을 통과하는데, 여기서 두 가지 에너지원이 사슬을 끌어당깁니다.</p>
      <table class="data">
        <tr><th>에너지원</th><th>하는 일</th></tr>
        <tr><td>막전위(≈ ${M.DPSI} mV, 기질 쪽이 음)</td><td>양전하를 띤 전서열을 내막 건너편으로 끌어당긴다</td></tr>
        <tr><td>기질의 Hsp70이 쓰는 ATP</td><td>나머지 사슬을 톱니바퀴처럼 안으로 밀어 넣는다</td></tr>
      </table>
      <p>기질에서는 가공 펩티다아제가 전서열을 잘라 내고 단백질이 접힙니다. 같은 TOM 복합체를 거치는 다른 경로들은 단백질을 외막(β-배럴 삽입 장치), 막간 공간, 또는 내막에 넣습니다.</p>
      <p><b>퍼옥시좀</b>은 이미 접힌 단백질을, 심지어 올리고머 상태로도, 수용체 PEX5 자신이 만드는 구멍을 통해 들여옵니다. 신호는 C 말단의 SKL(PTS1) 또는 N 말단의 PTS2입니다. 젤베거 증후군에서는 퍼옥신 하나가 없어서 퍼옥시좀이 빈 껍데기가 되고, 초장쇄 지방산이 쌓입니다.</p>`,
    cam: { target: [ST.mito, 0, 0], az: -12, el: 8, dist: 26 }, lit: 'precursor', look: {}, scene: 'mito',
    fig: "두 겹의 막을 지나 기질로",
  },
];

export const PLATES = {
  cellComp: { text: "잘라서 연 세포: 핵, 그 둘레의 거친면 소포체, 골지체 층, 미토콘드리아, 그리고 작은 퍼옥시좀, 리소좀, 엔도솜.", facts: () => M.COUNTS.map(([n, k]) => [n, big(k)]) },
  volumes: { text: "그림이 진행되는 동안 세어 가는, 간세포 부피에서 각 구획이 차지하는 몫.", facts: () => M.VOLUME.slice(0, 5).map(([n, p]) => [n, `${p}%`]) },
  destinations: { text: "각 사슬이 향하는 곳: 소포체, 소포체로 되돌아감, 미토콘드리아, 핵, 퍼옥시좀.", facts: () => M.SIGNALS.map(s => [s.to, s.where]) },
  chains: { text: "빨간색으로 표시한 신호를 지닌 단백질 다섯 개: N 말단, C 말단, 또는 사슬 안쪽에 있다.", facts: s => { const g = M.SIGNALS[M.sigAt(s.c)]; return [['signal', g.seq], ['to', g.to], ['what', g.what]]; } },
  envelope: { text: "두 겹의 막. 바깥쪽 막은 소포체와 이어져 있고, 핵공마다 두 막이 맞붙어 있다.", facts: () => [["핵 하나당 핵공 수", M.NPC.pores]] },
  npc: { text: "무질서한 FG 반복으로 둘러싸인 중앙 통로 둘레의 뉴클레오포린 고리와 살.", facts: () => [['mass', M.NPC.mass], ["뉴클레오포린의 종류", `≈ ${M.NPC.nups}`], ['symmetry', `${M.NPC.fold}-fold`]] },
  importin: { text: "임포틴(파랑)이 NLS(빨강)를 지닌 화물을 핵공으로 실어 나르고, 핵 속에서 내려놓는다.", facts: s => [['step', M.poreStep(s.c)]] },
  ran: { text: "핵 속의 Ran-GTP가 임포틴을 화물에서 떼어 내고, 세포질에서 일어나는 GTP 가수분해가 임포틴을 다시 풀어 준다.", facts: () => [["GEF(Ran-GTP를 만듦)", "핵 속의 염색질 위"], ["GAP(Ran-GDP를 만듦)", "세포질에"]] },
  erMembrane: { text: "바깥쪽 핵막과 이어진 소포체막.", facts: () => [['lumen', "산화적이며 샤페론이 풍부함"]] },
  translocon: { text: "Sec61: 막을 관통하는 통로로, 쉴 때는 막혀 있고 나선이 이중층으로 들어가게 하는 옆문이 있다.", facts: () => [['helices', `${M.SEC61.helices}`]] },
  ribosome: { text: "mRNA를 번역하는 80S 리보솜. 트랜슬로콘에 도킹해서 사슬이 곧장 구멍으로 나간다.", facts: () => [['subunits', "60S + 40S"]] },
  srp: { text: "SRP는 신호가 나오는 대로 결합해 번역을 멈추고, 리보솜을 수용체로 데려간다.", facts: s => [['step', M.erStep(s.c)]] },
  chainER: { text: "자라는 사슬이 트랜슬로콘을 통과하고, 신호 펩티다아제가 내강에서 신호(빨강)를 떼어 낸다.", facts: s => [['step', M.erStep(s.c)]] },
  mitoMembranes: { text: "외막, 막간 공간, 그리고 바깥쪽이 양이고 기질 쪽이 음인 내막.", facts: () => [['voltage', `≈ ${M.DPSI} mV`]] },
  tomtim: { text: "접촉 부위에 나란히 놓인 TOM(외막)과 TIM23(내막).", facts: () => [['TOM', "외막 수송체(Translocase of the Outer Membrane)"], ['TIM', "내막 수송체(Translocase of the Inner Membrane)"]] },
  precursor: { text: "전서열(빨강)이 이끄는 펼쳐진 전구체. 기질에서는 전서열이 잘려 나가고 단백질이 접힌다.", facts: s => [['step', M.mitoStep(s.c)]] },
};
