// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const G = M.GENE, cod = s => M.codons(s).join(' ');
const sp = s => s.match(/.{1,3}/g).join(' ');
const mutRow = m => {
  const wc = M.codons(M.MUT.wt), mc = M.codons(m.seq), j = Math.floor(m.at / 3);
  return `<tr><td>${m.name}</td><td>${wc[j]} → ${mc[j]}</td><td>${m.protein.join('-')}${m.protein.length < M.WT_PROTEIN.length ? ' (stop)' : ''}</td></tr>`;
};
const gelRows = M.LADDER.map(bp => `<td>${M.migrate(bp).toFixed(1)}</td>`).join('');

export const PAGES = [
  {
    kicker: "6단원", title: "유전자 발현과 조절", sub: "DNA에서 단백질까지",
    body: `
      <p class="lede">유전자는 염기 서열이 RNA, 그리고 대개 단백질을 나타내는 DNA 조각이다. 유전자를 발현하는 데는 두 단계가 필요하다. DNA에서 RNA로 가는 <b>전사</b>와, RNA에서 단백질로 가는 <b>번역</b>이다.</p>
      <p>그림은 회전하는 이중 나선의 한 부분이다. 두 가닥은 가운데의 염기쌍으로 서로 붙어 있으며, 이 염기들의 순서가 곧 정보이다.</p>
      <p>이 단원은 그 정보를 따라간다. DNA가 어떻게 구성되고(6.1) 복제되는지(6.2), 유전자가 어떻게 RNA(6.3)와 단백질(6.4)로 읽히는지, 세포가 어떤 유전자를 읽을지 어떻게 정하는지(6.5, 6.6), 서열이 바뀌면 어떤 일이 생기는지(6.7), 실험실에서 DNA를 어떻게 자르고 복사하고 분리하는지(6.8)를 다룬다.</p>`,
    cam: { target: [ST.dna, 0.2, 0], az: 14, el: 10, dist: 32 }, lit: 'pairs', look: {}, scene: 'dna',
    fig: "이중 나선",
  },
  {
    kicker: '6.1', title: "DNA와 RNA", sub: "DNA와 RNA의 구조",
    body: `
      <p class="lede">DNA, 그리고 일부 바이러스에서는 RNA가 세포의 유전 정보이다. 둘 다 <b>뉴클레오타이드</b>의 사슬이며, 뉴클레오타이드는 당, 인산, 질소 염기로 이루어진다.</p>
      <p>당과 인산이 번갈아 이어져 <b>뼈대</b>를 이룬다. 각 가닥에는 방향이 있다. 인산이 자유로운 <b>5′</b> 말단과, 당에 자유로운 –OH가 있는 <b>3′</b> 말단이다. DNA의 두 가닥은 서로 반대 방향으로 달리며(<b>반평행</b>), 꼬여서 이중 나선을 이룬다.</p>
      <p>염기는 수소 결합으로 가운데에서 짝을 짓는다. <b>A는 T와</b>(결합 2개), <b>G는 C와</b>(결합 3개) 짝을 이룬다. A와 G는 고리가 두 개인 <b>퓨린</b>이고, C, T, U는 고리가 하나인 <b>피리미딘</b>이다. 모든 염기쌍은 퓨린 하나와 피리미딘 하나로 이루어지므로 나선의 너비는 일정하며(약 2 nm), 염기쌍 ${M.HELIX.turn}개마다 한 바퀴 돈다.</p>
      <p><b>샤가프의 법칙.</b> 염기쌍 때문에 이중 가닥 DNA에서는 A = T, G = C이다. 시료에서 A가 ${M.CHARGAFF.A}%이면 T도 ${M.CHARGAFF.T}%이고, 나머지 ${100 - 2 * M.CHARGAFF.A}%는 똑같이 나뉘어 G가 ${M.CHARGAFF.G}%, C가 ${M.CHARGAFF.C}%이다.</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>당</td><td>디옥시리보스</td><td>리보스</td></tr>
        <tr><td>염기</td><td>A, T, G, C</td><td>A, U, G, C</td></tr>
        <tr><td>가닥</td><td>두 가닥, 이중 나선</td><td>대개 한 가닥</td></tr>
      </table>
      <p>원핵생물은 DNA를 하나의 <b>원형</b> 염색체에 보관하고, 진핵생물은 핵 안에서 히스톤 단백질에 감긴 여러 개의 <b>선형</b> 염색체에 보관한다. 둘 다 <b>플라스미드</b>를 가질 수 있다. 플라스미드는 염색체 밖에 있는 작은 원형 이중 가닥 DNA이다.</p>`,
    cam: { target: [ST.dna, -0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'backbone', look: {}, scene: 'dna',
    fig: "DNA와 RNA 가닥 하나",
  },
  {
    kicker: '6.2', title: "DNA 복제하기", sub: "복제",
    body: `
      <p class="lede">복제는 <b>반보존적</b>이다. 새로 생기는 이중 나선은 각각 기존 가닥 하나를 유지하고, 그것을 주형으로 염기쌍을 맺어 만든 새 가닥 하나를 얻는다.</p>
      <p><b>복제 분기점</b>에서 <b>헬리케이스</b>가 부모 나선을 풀며 염기 사이의 수소 결합을 끊는다. 분기점 앞쪽의 <b>토포이소머레이스</b>는 풀리면서 생기는 꼬임을 풀어 준다.</p>
      <p><b>DNA 중합효소</b>는 가닥의 3′ 말단에만 뉴클레오타이드를 붙이므로, 새 가닥은 5′→3′ 방향으로만 길어진다. 또한 아무것도 없는 상태에서는 가닥을 시작하지 못하고, 그 위에 이어 붙일 짧은 <b>RNA 프라이머</b>(파랑)가 필요하다.</p>
      <p>두 주형은 서로 반대 방향으로 달리므로, 새 가닥 두 개(빨강)는 다르게 만들어진다.</p>
      <table class="data">
        <tr><th></th><th>선도 가닥</th><th>지연 가닥</th></tr>
        <tr><td>방향</td><td>분기점 쪽으로</td><td>분기점에서 멀어지는 쪽으로</td></tr>
        <tr><td>합성</td><td>연속적으로, 프라이머 하나</td><td>조각으로, 조각마다 프라이머</td></tr>
      </table>
      <p>지연 가닥의 조각이 <b>오카자키 절편</b>이다. 이 조각의 RNA 프라이머는 DNA로 바뀌고, <b>DNA 연결효소</b>가 조각 사이의 틈을 이어 하나의 연속된 가닥으로 만든다.</p>
      <p>DNA 중합효소는 교정도 하므로 복제 오류는 드물지만 0은 아니다. 남은 오류가 돌연변이이다(6.7).</p>`,
    cam: { target: [ST.fork, 0, 0], az: -4, el: 8, dist: 42 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "복제 분기점",
  },
  {
    kicker: '6.3', title: "DNA에서 RNA로", sub: "전사와 RNA 가공",
    body: `
      <p class="lede"><b>전사</b>에서는 RNA 중합효소가 유전자 부위의 DNA를 열고 한 가닥의 RNA 사본을 만든다.</p>
      <p>RNA 중합효소는 <b>프로모터</b>에 결합하여 <b>주형 가닥</b>을 3′→5′ 방향으로 읽고, A는 U, T는 A, G는 C, C는 G와 짝지으며 RNA를 5′→3′ 방향으로 만든다. 종결 부위에서 멈춘다. RNA는 다른 가닥인 <b>암호화 가닥</b>의 서열과 같으며, T 대신 U가 쓰인다.</p>
      <table class="data">
        <tr><th>암호화 가닥 5′→3′</th><td>${sp(G.coding)}</td></tr>
        <tr><th>주형 가닥 3′→5′</th><td>${sp(G.template)}</td></tr>
        <tr><th>mRNA 5′→3′</th><td>${cod(G.mrna)}</td></tr>
      </table>
      <p>단백질을 만드는 데는 세 종류의 RNA가 관여한다. <b>mRNA</b>는 유전자의 정보를 전달하고, <b>tRNA</b>는 아미노산을 가져오며, <b>rRNA</b>는 리보솜의 중심을 이룬다.</p>
      <p><b>가공.</b> 진핵생물에서는 처음 만들어진 전사체인 pre-mRNA가 핵을 떠나기 전에 변형된다. <b>5′ 캡</b>(변형된 구아닌 뉴클레오타이드)과 <b>폴리 A 꼬리</b>가 붙어 mRNA를 보호하고 번역을 돕고, <b>인트론</b>은 잘려 나가며 <b>엑손</b>은 이어진다. 아래 pre-mRNA는 뉴클레오타이드 ${M.PRE_NT}개이고, 엑손의 합은 ${M.EXON_NT}개이다.</p>
      <p><b>선택적 스플라이싱</b>으로 하나의 유전자에서 어떤 엑손을 남기느냐에 따라 서로 다른 mRNA, 따라서 서로 다른 단백질이 만들어질 수 있다.</p>`,
    cam: { target: [ST.tx, -0.2, 0], az: -4, el: 6, dist: 38 }, lit: 'transcript', look: {}, scene: 'tx',
    fig: "전사 후 스플라이싱",
  },
  {
    kicker: '6.4', title: "RNA에서 단백질로", sub: "번역",
    body: `      <p class="lede"><b>번역</b>에서는 리보솜이 mRNA를 세 염기씩 읽으며, 아미노산 하나마다 <b>코돈</b> 하나를 읽습니다.</p>
      <p><b>개시.</b> 소단위체가 mRNA에 결합해 <b>개시 코돈</b> AUG를 찾습니다. 메싸이오닌을 운반하는 첫 tRNA가 여기에 짝짓고, 대단위체가 합류합니다.</p>
      <p><b>신장.</b> 각 tRNA에는 코돈 하나와 짝짓는 <b>안티코돈</b>이 있고, 그 코돈에 해당하는 아미노산을 운반합니다. 새 tRNA가 A 자리로 들어오면, 리보솜은 자라는 사슬을 그 아미노산에 <b>펩타이드 결합</b>으로 연결합니다. 그다음 리보솜이 3′ 말단 쪽으로 코돈 하나만큼 이동하고, 빈 tRNA는 E 자리에서 떠납니다.</p>
      <p><b>종결.</b> <b>종결 코돈</b>(UAA, UAG, UGA)에서는 짝짓는 tRNA가 없고, 방출 인자가 폴리펩타이드를 떼어 냅니다.</p>
      <table class="data">
        <tr><th>mRNA</th>${M.codons(G.mrna).map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>아미노산</th>${M.codons(G.mrna).map(c => `<td>${M.CODE[c]}</td>`).join('')}</tr>
      </table>
      <p>코드는 유전 암호표로 읽으며, 거의 <b>보편적</b>입니다. 세균과 사람에서 같은 코돈이 같은 아미노산을 뜻하므로, 사람의 유전자를 세균에서 발현시킬 수 있습니다. 또한 암호는 중복되어 있어, 20가지 아미노산에 코돈이 61개입니다.</p>
      <p>원핵생물에서는 mRNA가 아직 전사되는 중에 리보솜이 번역을 시작합니다. HIV 같은 <b>레트로바이러스</b>는 먼저 정보의 흐름을 거꾸로 돌립니다. 역전사효소가 바이러스 RNA를 DNA로 복사하고, 이 DNA가 숙주의 유전체에 끼어 들어갑니다.</p>`,
    cam: { target: [ST.tl, 0.9, 0], az: -6, el: 8, dist: 34 }, lit: 'trna', look: {}, scene: 'tl',
    fig: "mRNA를 따라 이동하는 리보솜",
  },
  {
    kicker: '6.5', title: "유전자 켜기와 끄기", sub: "유전자 발현 조절",
    body: `
      <p class="lede">세포는 모든 유전자를 항상 발현하지 않습니다. DNA의 <b>조절 서열</b>에 <b>조절 단백질</b>이 결합하여 전사를 늘리거나 줄입니다.</p>
      <p><i>E. coli</i>의 <b><i>lac</i> 오페론</b>은 <b>오페론</b>입니다. 하나의 일(젖당 이용)을 하는 유전자들이 하나의 프로모터와 하나의 <b>작동 유전자</b> 아래에서 하나의 mRNA로 전사됩니다. 이 오페론은 <b>유도성</b>이며 평소에는 꺼져 있습니다.</p>
      <table class="data">
        <tr><th>조건</th><th>억제 단백질</th><th><i>lacZYA</i></th></tr>
        ${M.LAC_CASES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p><b>억제 단백질</b>은 별도의 유전자 <i>lacI</i>가 만들며, 작동 유전자에 붙어 RNA 중합효소를 막습니다. 젖당이 있으면 젖당에서 만들어진 알로락토스가 억제 단백질에 결합해 모양을 바꿉니다. 억제 단백질이 떨어지면 유전자가 전사됩니다. (포도당도 부족할 때 전사가 가장 활발합니다.)</p>
      <p><b><i>trp</i> 오페론</b>은 <b>억제성</b>이며 평소에는 켜져 있습니다. 이 오페론의 억제 단백질은 비활성 상태로 만들어집니다. 트립토판이 충분하면 트립토판이 억제 단백질에 결합하고, 억제 단백질이 작동 유전자에 붙어 트립토판을 만드는 유전자가 꺼집니다.</p>
      <p><b>후성유전적 변화</b>는 염기서열을 바꾸지 않고 유전자를 조절합니다. 히스톤의 <b>아세틸화</b>는 히스톤에 감긴 DNA를 느슨하게 하여 전사를 가능하게 하고, DNA의 <b>메틸화</b>는 대개 유전자를 침묵시킵니다. 이러한 표지는 되돌릴 수 있으며, 세포가 분열할 때 전달될 수 있습니다.</p>
    `,
    cam: { target: [ST.lac, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "lac 오페론",
  },
  {
    kicker: '6.6', title: "하나의 유전체, 여러 종류의 세포", sub: "유전자 발현과 세포 분화",
    body: `      <p class="lede">우리 몸의 거의 모든 세포는 같은 유전자를 가지고 있습니다. 세포가 서로 다른 것은 서로 다른 유전자를 발현하기 때문입니다.</p>
      <p>진핵생물의 유전자는 <b>전사 인자</b>에 의해 켜집니다. 일반 인자는 RNA 중합효소가 <b>프로모터</b>에 결합하도록 돕습니다. 특이적 <b>활성자</b>는 수천 염기 떨어져 있기도 한 <b>인핸서</b>에 결합합니다. DNA가 휘어 활성자가 프로모터의 전사 장치에 닿으면 전사가 늘어납니다. 억제자는 결합하여 이를 막습니다.</p>
      <p>그림에서는 염색질이 응축되어 침묵 상태입니다. 아세틸기(빨강)가 히스톤을 느슨하게 하고, 활성자(파랑)가 인핸서에 결합하며, DNA가 고리를 이루고, mRNA가 만들어집니다.</p>
      <table class="data">
        <tr><th>세포</th>${M.TISSUES.genes.map(g => `<th>${g}</th>`).join('')}</tr>
        ${Object.entries(M.TISSUES.cells).map(([c, on]) => `<tr><td>${c}</td>${on.map(x => `<td>${x ? 'on' : '—'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>세포 유형마다 고유한 전사 인자 집합이 있고, 따라서 활성 유전자와 단백질도 고유합니다. 조절 서열을 공유하는 유전자들은 같은 인자에 반응하므로, 신호 하나로 전체 프로그램을 한꺼번에 켤 수 있습니다.</p>
      <p>발현은 전사 이후에도 조절됩니다. (마이크로RNA 같은) <b>작은 RNA</b>가 특정 mRNA와 짝지어 번역을 막거나 그 mRNA를 분해시킵니다.</p>`,
    cam: { target: [ST.spec, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'enhancer', look: {}, scene: 'spec',
    fig: "인핸서가 고리를 만들어 프로모터에 접근한다",
  },
  {
    kicker: '6.7', title: "염기 서열이 바뀔 때", sub: "돌연변이",
    body: `      <p class="lede"><b>돌연변이</b>는 DNA 서열의 변화입니다. 유전자가 만드는 단백질을 바꿀 수 있고, 따라서 표현형도 바꿀 수 있습니다.</p>
      <p>그림은 ${M.WT_PROTEIN.join('-')}을(를) 암호화하는 mRNA ${cod(M.MUT.wt)}에 돌연변이를 일으킵니다.</p>
      <table class="data">
        <tr><th>돌연변이</th><th>코돈</th><th>단백질</th></tr>
        ${M.MUTANTS.map(mutRow).join('')}
      </table>
      <p><b>침묵</b> 치환은 코돈을 같은 아미노산의 다른 코돈으로 바꿉니다. <b>missense(과오)</b> 치환은 아미노산 하나를 바꿉니다. GAG → GUG, 글루탐산이 발린으로 바뀌는 것이 헤모글로빈의 낫 모양 적혈구 돌연변이입니다. <b>넌센스</b> 치환은 종결 코돈을 만들어 단백질을 짧게 끊습니다. 염기 하나의 삽입이나 결실은 <b>틀 이동</b>입니다. 그 뒤의 모든 코돈이 잘못된 틀로 읽힙니다.</p>
      <p>돌연변이는 복제나 복구의 오류, 방사선과 화학 물질에서 생깁니다. 생물에게 무엇이 필요한지와는 무관하게 무작위로 일어나며, 그 효과는 환경에 따라 해롭거나 중립적이거나 유익할 수 있습니다. 돌연변이는 유전적 변이의 근원입니다.</p>
      <p>염색체 전체도 변합니다. 감수 분열에서의 <b>비분리</b>는 배우자에 염색체가 하나 더 있거나 없게 하며, 21번 세염색체성(다운 증후군)이 그 예입니다. 세균은 유전자를 수평으로도 얻습니다. <b>형질 전환</b>(DNA를 흡수), <b>형질 도입</b>(바이러스가 운반), <b>접합</b>(세포 간 전달), <b>전위</b>(유전체 안에서 유전자가 이동)가 있습니다.</p>`,
    cam: { target: [ST.mut - 0.5, 0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'mutant', look: {}, scene: 'mut',
    fig: "한 유전자의 네 가지 돌연변이",
  },
  {
    kicker: '6.8', title: "DNA 읽기와 복제하기", sub: "생명공학",
    body: `      <p class="lede">DNA의 본질에서 나온 네 가지 실험 방법이 있습니다.</p>
      <p><b>젤 전기영동</b>은 DNA를 크기별로 분리합니다. DNA는 (인산 때문에) 음전하를 띠므로 전기장에서 + 쪽으로 이동합니다. 젤은 긴 조각을 짧은 조각보다 더 붙잡으므로 가장 짧은 조각이 가장 멀리 갑니다. 크기를 아는 <b>사다리</b>를 시료 옆에서 함께 전개합니다. 이동 거리는 크기의 로그에 따라 일정하게 줄어듭니다.</p>
      <table class="data">
        <tr><th>크기(bp)</th>${M.LADDER.map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>거리(mm)</th>${gelRows}</tr>
      </table>
      <p>웰에서 ${M.UNKNOWN.d} mm 떨어진 밴드는 500 bp와 300 bp 밴드 사이에 있으며, 직선에서 읽으면 약 ${Math.round(M.sizeAt(M.UNKNOWN.d) / 10) * 10} bp입니다. 그림에서 범죄 현장 시료의 밴드는 용의자 2의 밴드와 일치합니다.</p>
      <p><b>PCR</b>(중합효소 연쇄 반응)은 선택한 DNA 구간을 복제합니다. ${M.PCR.steps[0][1]} °C로 가열해 가닥을 분리하고, 약 ${M.PCR.steps[1][1]} °C로 식혀 프라이머가 표적 양쪽에 결합하게 한 다음, ${M.PCR.steps[2][1]} °C에서 내열성 DNA 중합효소가 이를 연장합니다. 한 주기마다 표적이 두 배가 되어, ${M.PCR.cycles}주기면 한 개가 ${M.copies(M.PCR.cycles)}개가 되고, 30주기면 약 ${(M.copies(30) / 1e9).toFixed(2)}십억 개가 됩니다.</p>
      <p><b>세균 형질 전환</b>은 유전자를 플라스미드에 실어 세균에 넣습니다. 흔히 항생제 내성 유전자를 함께 넣어, 항생제가 든 배지에서 형질 전환된 세포만 자라게 합니다.</p>
      <p><b>DNA 염기서열 분석</b>은 염기의 순서를 읽습니다.</p>`,
    cam: { target: [ST.bio + 0.6, 0, 0], az: -4, el: 6, dist: 36 }, lit: 'bands', look: {}, scene: 'bio',
    fig: "젤과 PCR 증폭",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const deg = c => `${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
const tlNow = s => { const S = M.tlState(s.c), c = M.codons(G.mrna); return { S, A: S.stage === 'init' ? '—' : c[S.p + 1], chain: G.protein.slice(0, S.chain).join('-') }; };
const lacNow = s => M.lacState(s.c);
const specNow = s => M.specState(s.c);
export const PLATES = {
  backbone: { text: "각 뼈대는 당, 인산, 당, 인산의 순서로 이어집니다. 인산은 음전하를 띱니다. 한 가닥은 왼쪽에서 오른쪽으로 5′→3′ 방향이고, 다른 가닥은 오른쪽에서 왼쪽입니다.", facts: s => [['strands', "2, 역평행"], ['turned', deg(s.c)]] },
  pairs: { text: "A는 T와 수소 결합 두 개로, G는 C와 수소 결합 세 개로 짝짓습니다. 각 쌍은 퓨린(A, G: 고리 두 개)과 피리미딘(T, C: 고리 한 개)으로 이루어집니다.", facts: () => [["표시된 염기쌍", M.HELIX.seq.length], ["한 바퀴당", M.HELIX.turn], ["염기쌍당 상승 거리", `${M.HELIX.rise} nm`]] },
  rna: { text: "RNA는 보통 단일 가닥입니다. 데옥시리보스 대신 리보스를, 티민 대신 유라실(U)을 가집니다. 짝이 되는 가닥과 짝짓는 대신 스스로 접힙니다.", facts: () => [['sequence', M.GENE.mrna.slice(0, 14)], ['strands', 1]] },
  parent: { text: "풀린 두 개의 원래 가닥입니다. 각각이 주형이며, 그 염기가 맞은편에 어떤 뉴클레오타이드가 붙을지 결정합니다.", facts: () => [["표시된 주형 염기", 'grey'], ["각 새 이중나선에 보존됨", "기존 가닥 1개"]] },
  leading: { text: "복제 분기점 쪽으로, 하나의 프라이머에서 연속적으로 만들어지는 가닥입니다. 주형은 분기점 쪽으로 3′→5′ 방향입니다.", facts: () => [['grows', "5′→3′, 분기점 쪽으로"], ['primers', '1']] },
  lagging: { text: "분기점에서 멀어지는 방향으로, 짧은 오카자키 절편으로 만들어지는 가닥입니다. 절편마다 자기 프라이머가 있고, 나중에 연결효소가 이어 붙입니다.", facts: s => { const k = Math.floor(s.c / M.FORK.T), o = M.okazaki(k, s.c); return [['grows', "5′→3′, 분기점에서 멀어지는 방향"], ["가장 최근의 조각", `${Math.round(100 * (o.right - o.left) / M.FORK.frag)}% 합성됨`]]; } },
  primer: { text: "DNA 중합효소는 새 가닥을 시작하지 못하고 기존 가닥을 연장할 수만 있습니다. 짧은 RNA 프라이머가 연장할 3′ 말단을 제공합니다. 프라이머는 나중에 DNA로 대체됩니다.", facts: () => [["구성 물질", 'RNA'], ["지연 가닥에서", "조각마다 하나씩"]] },
  pol: { text: "DNA 중합효소는 새 가닥의 3′ 말단에 뉴클레오타이드를 하나씩 주형과 맞추어 붙이고, 진행하면서 교정합니다.", facts: () => [['direction', "새 가닥 5′→3′"], ['needs', "주형과 프라이머"]] },
  helicase: { text: "헬리카제는 분기점에서 이중 나선을 풀고, 염기쌍 사이의 수소 결합을 끊어 가닥을 분리합니다.", facts: () => [['breaks', "염기 사이의 수소 결합"]] },
  topo: { text: "풀리면 분기점 앞쪽의 DNA가 과도하게 꼬입니다. 토포아이소머레이스가 이를 자르고, 꼬임을 풀고, 다시 연결하여 긴장을 해소합니다.", facts: () => [['acts', "분기점 앞쪽"]] },
  ligase: { text: "프라이머가 대체되고 나면 두 절편 사이의 뼈대에 틈이 남습니다. DNA 연결효소가 공유 결합으로 이 틈을 메웁니다.", facts: () => [['joins', "오카자키 단편"]] },
  template: { text: "유전자의 한 가닥만 읽힙니다. 바로 3′→5′ 방향의 주형 가닥입니다. 다른 가닥인 암호화 가닥은 U 대신 T가 있다는 점만 빼면 RNA와 서열이 같습니다.", facts: () => [["암호화 가닥 5′→3′", sp(G.coding)], ["주형 가닥 3′→5′", sp(G.template)]] },
  rnap: { text: "RNA 중합효소는 프로모터에 결합해 DNA의 거품 모양 열린 부분을 만들고, RNA 뉴클레오타이드를 5′→3′ 방향으로 붙입니다. DNA 중합효소와 달리 프라이머가 필요 없습니다.", facts: s => { const t = M.txState(s.c); return [["만들어진 RNA", `${G.mrna.length} nt 중 ${Math.round(t.u * G.mrna.length)} nt`]]; } },
  transcript: { text: "RNA는 5′ 말단부터 자랍니다. 새 뉴클레오타이드는 붙는 동안 주형과 짝짓고, 그다음 RNA가 떨어져 나갑니다.", facts: s => { const t = M.txState(s.c), k = Math.round(t.u * G.mrna.length); return [["지금까지", G.mrna.slice(0, k) || '—']]; } },
  splice: { text: "진핵생물의 전구체 mRNA는 핵에서 가공됩니다. 5′ 캡과 폴리A 꼬리가 붙고, 인트론이 잘려 나가며 엑손이 이어집니다.", facts: s => [['pre-mRNA', `${M.PRE_NT} nt`], ["유지된 엑손", `${M.EXON_NT} nt`], ["제거된 인트론", `${M.PRE_NT - M.EXON_NT} nt`], ['spliced', `${Math.round(100 * M.spliceU(s.c))}%`]] },
  mrna: { text: "개시 코돈 AUG부터 5′→3′ 방향으로, 겹치지 않는 세 염기 코돈 단위로 읽히는 메시지입니다.", facts: () => [['codons', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "rRNA와 단백질로 이루어진 두 개의 소단위체입니다. A 자리는 들어오는 tRNA를 받고, P 자리는 사슬이 붙은 tRNA를 잡고 있으며, E 자리는 출구입니다.", facts: s => { const n = tlNow(s); return [['stage', { init: 'initiation', elong: 'elongation', term: 'termination' }[n.S.stage]], ["A 자리의 코돈", n.A]]; } },
  trna: { text: "각 tRNA는 아미노산 하나를 운반하며, 그 아미노산의 코돈과 상보적인 안티코돈을 가집니다.", facts: s => { const n = tlNow(s); return [["A 자리의 코돈", n.A], ['brings', n.A === '—' ? '—' : M.CODE[n.A] === 'Stop' ? "없음: 방출 인자" : M.CODE[n.A]]]; } },
  chain: { text: "폴리펩타이드는 아미노(N) 말단에서부터 길어진다. 각 아미노산은 리보솜에서 만들어지는 펩타이드 결합으로 사슬에 연결된다.", facts: s => [["지금까지", tlNow(s).chain]] },
  lacdna: { text: "lac 오페론: 프로모터와 작동 부위(오퍼레이터) 다음에 lacZ, lacY, lacA가 이어지며, 모두 하나의 mRNA로 함께 전사된다. lacI는 자신의 프로모터를 가지고 억제 단백질을 만든다.", facts: s => [['transcription', lacNow(s).txOn ? 'on' : 'off']] },
  operator: { text: "프로모터와 유전자 사이에 있는 짧은 DNA 염기서열이다. 억제 단백질이 여기에 결합하면 RNA 중합효소는 지나갈 수 없다.", facts: s => [['repressor', lacNow(s).off > 0.5 ? 'off' : 'bound']] },
  lacgenes: { text: "lacZ는 β-갈락토시다제(젖당을 포도당과 갈락토스로 분해)를, lacY는 퍼미에이스(젖당을 세포 안으로 들임)를, lacA는 아세틸기 전달효소를 암호화한다.", facts: s => [["전사 중", lacNow(s).txOn ? 'yes' : 'no']] },
  repressor: { text: "lacI가 항상 만든다. 혼자일 때는 작동 부위에 결합한다. 알로락토스가 결합하면 모양이 바뀌어 작동 부위에서 떨어진다.", facts: s => { const L = lacNow(s); return [["알로락토스 결합됨", L.bound ? 'yes' : 'no'], ["작동자에 결합", L.off > 0.5 ? 'no' : 'yes']]; } },
  lactose: { text: "젖당이 들어오면 그중 일부가 유도물질인 알로락토스로 바뀐다. 이것이 오페론을 켜는 신호이다.", facts: s => [['lactose', lacNow(s).lact > 0.5 ? 'present' : 'absent']] },
  lacpol: { text: "RNA 중합효소는 프로모터에 결합하며, 작동 부위가 비어 있을 때만 유전자 쪽으로 이동할 수 있다.", facts: s => [['transcribing', lacNow(s).txOn ? 'yes' : 'no']] },
  lacmrna: { text: "하나의 mRNA가 세 유전자를 모두 가지고 있으므로(다시스트론성) 그 단백질들이 함께 만들어진다.", facts: () => [["그 위의 유전자", "lacZ, lacY, lacA"]] },
  chromatin: { text: "진핵생물에서 DNA는 히스톤 단백질을 감아 뉴클레오솜을 이룬다. 단단히 뭉친 염색질에는 RNA 중합효소가 접근하기 어렵다.", facts: s => [['state', specNow(s).open > 0.5 ? 'loosened' : 'condensed']] },
  acetyl: { text: "히스톤에 아세틸기가 붙으면 DNA를 붙잡는 힘이 약해져 염색질이 느슨해지고 유전자가 전사될 수 있다. 이는 후성유전적 변화로, 되돌릴 수 있으며 염기서열은 바뀌지 않는다.", facts: s => [['acetylated', specNow(s).open > 0.5 ? 'yes' : 'no']] },
  enhancer: { text: "특정 전사 인자인 활성자가 유전자에서 멀리 떨어진 인핸서에 결합한다. DNA가 고리를 이루어 프로모터의 중합효소 복합체와 접촉할 수 있게 된다.", facts: s => [["활성자 결합됨", specNow(s).loop > 0.5 ? 'yes' : 'no'], ["DNA 고리 형성", `${Math.round(100 * specNow(s).loop)}%`]] },
  specpol: { text: "RNA 중합효소와 일반 전사 인자가 프로모터에 모인다. 활성자가 없으면 전사가 느리거나 거의 일어나지 않는다.", facts: s => [['transcribing', specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  specmrna: { text: "이 유전자의 mRNA는 활성자가 있는 세포에서, 그리고 염색질이 열려 있는 동안에만 만들어진다.", facts: s => [["지금 만들어진 것", specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  codons: { text: "정상 mRNA를 AUG부터 코돈 단위로 나눈 것이다.", facts: () => [['codons', cod(M.MUT.wt)], ['protein', M.WT_PROTEIN.join('-')]] },
  mutant: { text: "염기 하나가 바뀌거나 하나가 추가된 같은 mRNA이다. 빨간 염기가 돌연변이이다.", facts: s => { const m = M.mutState(s.c).m; return [['mutation', m.name], ['sequence', cod(m.seq)]]; } },
  protein: { text: "각 구슬은 아미노산 하나이며, 빨간 구슬은 정상 단백질과 다른 것이다.", facts: s => { const m = M.mutState(s.c).m; return [['normal', M.WT_PROTEIN.join('-')], ['mutant', m.protein.join('-')]]; } },
  gel: { text: "시료는 − 쪽 끝의 홈(웰)에 넣는다. 전류를 흘리면 음전하를 띤 DNA가 젤의 그물망을 통과해 + 쪽 끝으로 이동한다.", facts: s => [['run', `${Math.round(100 * M.gelU(s.c))}%`]] },
  bands: { text: "각 띠는 길이가 같은 많은 DNA 조각으로 이루어져 있다. 짧은 조각일수록 더 멀리 이동한다.", facts: () => M.LANES.slice(1).map(L => [L.name, L.bands.join(', ') + ' bp']) },
  ladder: { text: "길이를 아는 조각들을 같은 젤에서 함께 전개하여 다른 조각들의 크기를 읽는 데 쓴다.", facts: () => M.LADDER.map(b => [`${b} bp`, `${M.migrate(b).toFixed(1)} mm`]) },
  pcr: { text: "가열해서 가닥을 분리하고, 식혀서 프라이머를 결합시키고, 따뜻하게 하여 중합효소가 연장하게 한다. 한 주기마다 표적이 두 배가 된다.", facts: s => { const n = Math.min(Math.floor(M.pcrCycle(s.c)), M.PCR.cycles); return [['cycles', n], ['copies', M.copies(n)]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/genes.mjs
