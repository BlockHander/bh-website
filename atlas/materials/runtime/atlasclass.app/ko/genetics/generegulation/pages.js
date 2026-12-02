// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every rule and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const yes = b => b ? '+' : '−';

export const PAGES = [
  {
    kicker: "5장", title: "유전자 발현 조절", sub: "유전자를 켜고 끄기",
    body: `
      <p class="lede">우리 몸의 모든 세포는 같은 유전자를 가지고 있다. 간세포와 뉴런이 다른 것은 서로 다른 유전자를 쓰기 때문이며, 세균은 필요할 때 유전자를 켜고 필요 없을 때 꺼서 살아간다.</p>
      <p>대부분의 조절은 전사에 작용한다. 유전자 가까이에 결합한 단백질이 그곳에서 RNA 중합효소가 전사를 시작할지 정한다. 이 단원은 이것이 처음 밝혀진 체계인 <i>E. coli</i>의 <i>lac</i> 오페론에서 시작하여 약화, 진핵생물의 인핸서, 그리고 세포가 자손에게 전달하는 후성 유전 표지로 넘어간다.</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: -10, el: 8, dist: 26 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "lac 오페론",
  },
  {
    kicker: '5.1', title: "lac 오페론", sub: "억제 단백질에 의한 음성 조절",
    body: `
      <p class="lede"><i>E. coli</i>는 젖당이 있을 때만 젖당을 이용하는 효소를 만든다. 프랑수아 자코브와 자크 모노는 1961년 그 방식을 설명했다.</p>
      <p>세 유전자 <i>lacZ</i>(젖당을 분해하는 β-갈락토시데이스), <i>lacY</i>(젖당을 들여오는 퍼미에이스), <i>lacA</i>(아세틸기 전이효소)는 나란히 놓여 있으며 하나의 프로모터에서 하나의 mRNA로 함께 전사된다. 이처럼 한 조절을 받는 유전자들이 <b>오페론</b>을 이룬다.</p>
      <p>이들 옆의 <i>lacI</i>는 <b>Lac 억제 단백질</b>을 항상 만든다. 억제 단백질은 프로모터와 겹치는 서열인 <b>작동 부위</b>에 결합하여 RNA 중합효소를 막는다. 오페론은 꺼져 있다.</p>
      <p>젖당이 들어오면 그중 일부가 <b>알로락토스</b>, 즉 <b>유도 물질</b>로 바뀐다. 유도 물질은 억제 단백질에 결합하여 모양을 바꿔 작동 부위에서 떨어지게 한다. 그러면 RNA 중합효소가 <i>lacZYA</i>를 전사한다. 젖당이 다 쓰이면 억제 단백질이 다시 결합한다.</p>
      <table class="data">
        <tr><th>유전자 또는 부위</th><th>정체</th></tr>
        ${M.GENES.map(g => `<tr><td>${g.length > 1 ? `<i>${g}</i>` : g}</td><td>${M.PRODUCTS[g] ?? (g === 'P' ? 'promoter' : 'operator')}</td></tr>`).join('')}
      </table>
      <p>이것이 <b>음성</b> 조절이다. 조절자가 전사를 끄고, 유도 물질이 그 조절자를 끈다. 실험실에서는 분해되지 않으면서 오페론을 유도하는 IPTG를 흔히 사용한다.</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: 0, el: 3, dist: 25 }, lit: 'lactose', look: {}, scene: 'lac',
    fig: "젖당이 억제 단백질을 떼어 낸다",
  },
  {
    kicker: '5.2', title: "돌연변이체와 부분 이배체", sub: "시스와 트랜스",
    body: `
      <p class="lede">자코브와 모노는 F′ 플라스미드에 실린 <i>lac</i> 영역의 두 번째 사본을 세포에 넣어 부분 이배체를 만들고, 어떤 돌연변이가 우성인지 물어서 각 부분의 역할을 밝혔다.</p>
      <p>단백질처럼 확산하는 산물은 어느 사본에도 작용할 수 있다. 이는 <b>트랜스</b>로 작용한다. DNA 부위는 같은 분자 위의 유전자에만 작용한다. 이는 <b>시스</b>로 작용한다.</p>
      <table class="data">
        <tr><th>유전자형</th><th>β-gal, 유도 물질 없음</th><th>유도 물질 있음</th></tr>
        ${M.MERO.map(g => { const k = M.parse(g); return `<tr><td>${M.pretty(g)}</td><td>${yes(M.betaGal(k, false))}</td><td>${yes(M.betaGal(k, true))}</td></tr>`; }).join('')}
      </table>
      <p><b><i>I</i><sup>−</sup></b>는 억제 단백질을 만들지 못하므로 오페론이 항상 켜져 있는 <b>구성적</b> 상태가 된다. 다른 사본에 <i>I</i><sup>+</sup>가 있으면 다시 유도성이 된다. 정상 억제 단백질이 확산해 가기 때문이다. <i>I</i><sup>−</sup>는 열성이며, <i>lacI</i>는 트랜스로 작용한다.</p>
      <p><b><i>O</i><sup>c</sup></b>는 억제 단백질이 결합하지 못하므로 자신의 오페론이 항상 켜져 있다. 그림에서 염색체는 <i>Z</i>가 망가진 <i>O</i><sup>c</sup>를, F′는 정상 오페론을 가지고 있어서 유도 물질이 없으면 β-갈락토시데이스가 전혀 만들어지지 않는다. <i>O</i><sup>c</sup>는 바로 옆의 유전자만 풀어 준다. DNA 부위가 그렇듯 작동 부위는 시스로 작용한다.</p>
      <p><b><i>I</i><sup>s</sup></b>는 유도 물질에 결합하지 못하는 억제 단백질을 만들므로 작동 부위에서 결코 떨어지지 않는다. <i>I</i><sup>+</sup>가 있어도 오페론은 유도되지 않는다. 유전자를 영구히 꺼 버리는 우성의 트랜스 작용 돌연변이는 억제 단백질이 있다는 표시이다.</p>`,
    cam: { target: [ST.mero - 0.6, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'chromo', look: {}, scene: 'mero',
    fig: "Oᶜ는 자기 사본에만 작용한다",
  },
  {
    kicker: '5.3', title: "이화 산물 억제", sub: "CAP에 의한 양성 조절",
    body: `
      <p class="lede">포도당과 젖당이 모두 있으면 <i>E. coli</i>는 포도당을 먼저 사용한다. <i>lac</i> 프로모터는 약해서 제대로 작동하려면 활성자가 필요하다.</p>
      <p>활성자는 <b>CAP</b>(이화 산물 활성화 단백질, CRP라고도 함)이다. CAP은 <b>고리형 AMP</b>를 붙잡고 있을 때만 <i>lac</i> 프로모터 바로 상류의 DNA에 결합하여 RNA 중합효소의 결합을 돕는다. 포도당이 수송되면 cAMP가 낮게 유지되고, 포도당이 떨어지면 cAMP가 높아진다.</p>
      <table class="data">
        <tr><th>포도당</th><th>젖당</th><th>cAMP</th><th>lacZYA</th></tr>
        ${M.CONDS.map(c => `<tr><td>${yes(c.glucose)}</td><td>${yes(c.lactose)}</td><td>${c.cAMP}</td><td>${c.say}</td></tr>`).join('')}
      </table>
      <p>스위치 둘, 신호 둘이다. 억제 단백질은 “젖당이 있는가?”에 답하고, CAP은 “더 좋은 것이 있는가?”에 답한다. 오페론은 포도당 없이 젖당만 있을 때 완전히 켜진다. 이것이 <b>양성</b> 조절이다. 조절자가 활성일 때 전사를 켠다.</p>
      <p>두 당이 섞인 배지에서 자라는 세포는 두 번의 생장기를 보이고, 그 사이에 전환하는 동안 잠시 멈춘다. 이것이 모노가 1941년 관찰한 <b>이상 생장</b>(diauxie)이며, 이 연구 전체의 출발점이 된 관찰이다.</p>`,
    cam: { target: [ST.cap, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'capBars', look: {}, scene: 'cap',
    fig: "포도당과 젖당이 함께 있을 때",
  },
  {
    kicker: '5.4', title: "약화", sub: "trp 오페론은 자신의 선도 서열을 읽는다",
    body: `
      <p class="lede"><i>trp</i> 오페론은 트립토판을 만드는 효소를 만들며, 트립토판이 충분할 때는 꺼져야 한다. 억제 단백질이 이 일의 일부를 한다. 억제 단백질은 트립토판을 붙잡고 있을 때만 작동 부위에 결합한다. 찰스 얀오프스키는 번역을 통해 작동하는 두 번째 조절을 발견했다.</p>
      <p>첫 번째 유전자 <i>trpE</i> 앞에서 mRNA는 ${M.TRP.leader}개 뉴클레오타이드의 <b>선도 서열</b>을 가지며, 여기에는 짝을 이룰 수 있는 네 영역이 있다. 1과 2, 2와 3, 또는 3과 4가 짝을 이룬다. 3:4 머리핀 구조 뒤에 U가 이어지면 <b>종결자</b>가 된다. 영역 1은 트립토판 두 개가 연달아 있는 아미노산 ${M.TRP.peptide.length}개의 선도 펩타이드를 암호화하며, 트립토판은 ${M.TRP_W.join(' and ')}번째 위치에 있다.</p>
      <p>세균에서는 선도 서열이 아직 만들어지는 중에 리보솜이 중합효소 바로 뒤에서 그 번역을 시작한다.</p>
      <table class="data">
        <tr><th>트립토판</th><th>리보솜</th><th>머리핀</th><th>결과</th></tr>
        <tr><td>충분함</td><td>영역 1을 지나 읽으며 영역 2를 덮는다</td><td>3:4</td><td>전사가 멈춘다</td></tr>
        <tr><td>부족함</td><td>영역 1의 Trp 코돈에서 멈춘다</td><td>2:3</td><td>종결자 없음: <i>trpEDCBA</i>가 만들어진다</td></tr>
      </table>
      <p>리보솜이 감지기이다. 리보솜은 Trp이 결합한 tRNA<sup>Trp</sup>가 부족할 때만 Trp 코돈에서 기다린다. 억제와 약화가 함께 작용하여 오페론의 산출량을 수백 배까지 바꾼다. 약화에는 전사와 번역이 짝지어 있어야 하므로 이것은 세균에만 있는 방식이다.</p>`,
    cam: { target: [ST.trp, 0.3, 0], az: 0, el: 3, dist: 23 }, lit: 'leader', look: {}, scene: 'trp',
    fig: "어떤 머리핀 구조가 만들어지는가",
  },
  {
    kicker: '5.5', title: "진핵생물의 조절", sub: "인핸서와 조합",
    body: `
      <p class="lede">진핵생물의 유전자는 활성화되지 않으면 대개 꺼져 있으며, 그 스위치는 멀리 떨어져 있을 수 있다.</p>
      <p><b>인핸서</b>는 활성자가 결합하여 전사를 높이는 DNA 부위이다. 상류, 하류, 또는 인트론 안에 있을 수 있고 방향도 상관없으며, 때로는 아주 멀리 떨어져 있다. <i>Sonic hedgehog</i> 유전자의 팔다리 인핸서는 그 유전자에서 약 백만 염기쌍 떨어져 있다. 그 사이의 DNA가 고리를 지어 빠져나가므로, 인핸서에 붙은 활성자가 프로모터의 <b>매개자</b>(Mediator) 복합체와 RNA 중합효소 II에 닿는다.</p>
      <p>활성자에는 DNA 결합 도메인과 활성화 도메인이 있으며, 두 도메인은 단백질끼리 바꿔도 기능한다. 많은 활성자가 염색질을 여는 효소를 불러 모은다. 억제자는 <b>사일런서</b>에 결합한다. <b>절연체</b>는 인핸서가 엉뚱한 유전자에 닿지 못하게 한다.</p>
      <p>조절은 <b>조합적</b>이다. 유전자는 몇 가지 인자가 알맞게 조합된 세포에서 켜지므로, 수천 개의 전사 인자로 수백 종류의 세포를 규정할 수 있다.</p>
      <p>전사 이후에도 조절은 계속된다. 어느 엑손이 스플라이싱되는지(4.3), mRNA가 얼마나 오래 유지되는지, 번역되는지가 그것이다. 작은 RNA가 이 일의 상당 부분을 한다. 길이가 약 22개 뉴클레오타이드인 <b>마이크로 RNA</b>는 단백질 복합체(RISC)를 자신과 부분적으로 일치하는 mRNA로 이끌어 그 mRNA를 억제한다. 1998년 앤드루 파이어와 크레이그 멜로는 이중 가닥 RNA가 일치하는 유전자를 침묵시킨다는 것(RNA 간섭)을 보였고, 빅터 앰브로스와 게리 러브컨은 1993년 선충에서 최초의 마이크로 RNA인 <i>lin-4</i>를 발견했다.</p>`,
    cam: { target: [ST.enh, 0.4, 0], az: 0, el: 3, dist: 26.5 }, lit: 'activator', look: {}, scene: 'enh',
    fig: "인핸서가 고리를 만들어 프로모터에 접근한다",
  },
  {
    kicker: '5.6', title: "후성 유전학", sub: "세포가 물려주는 표지",
    body: `
      <p class="lede">유전자의 일부 상태, 즉 켜짐이나 꺼짐은 DNA 서열이 바뀌지 않아도 세포가 분열할 때 복사된다. 이처럼 유전되는 표지를 <b>후성 유전적</b> 표지라고 한다.</p>
      <p><b>DNA 메틸화:</b> CG 쌍의 사이토신에 메틸기가 붙는 것으로, 대개 유전자를 침묵시킨다. 복제 뒤에 효소가 옛 가닥의 메틸기를 읽고 새 가닥에 같은 메틸기를 붙이므로 이 양상이 유전된다. <b>히스톤 표지:</b> 아세틸화는 염색질을 느슨하게 하며 활성과 함께 나타난다. 일부 메틸화는 염색질을 응축시킨다.</p>
      <p><b>X 불활성화.</b> 암컷 포유류는 X 염색체가 두 개이고 수컷은 한 개이다. 1961년 메리 라이언은 초기 배아에서 각 세포가 X 하나를 무작위로 꺼 버리고, 그 후손은 모두 같은 X를 꺼진 상태로 유지한다고 제안했다. 불활성 X는 <b>바소체</b>로 응축된다. X 염색체가 <i>n</i>개인 세포에는 바소체가 <i>n</i> − 1개 있다. 긴 비암호화 RNA인 <i>Xist</i>가 자신이 나온 X를 덮어 침묵시킨다.</p>
      <p>그림은 X 연관 털색 유전자에 대해 이형 접합인 고양이로, <i>X</i><sup>O</sup>(주황)와 <i>X</i><sup>o</sup>(검정)를 가진다. 각 얼룩은 배아 세포 하나의 클론이며, 그림에서는 털의 ${Math.round(M.ORANGE_SHARE * 100)}%가 주황색이 되었다. (실제 삼색 고양이는 다른 유전자에 의한 흰 얼룩도 있다.) 삼색 고양이는 거의 모두 암컷이며, 드문 수컷은 XXY이다.</p>
      <p><b>유전체 각인:</b> 일부 유전자는 한쪽 부모에게서 온 사본에서만 발현되며, 이는 난자나 정자에서 메틸화로 정해진다. 생쥐와 사람에서 <i>Igf2</i>는 아버지의 염색체에서, <i>H19</i>는 어머니의 염색체에서 발현된다. 15번 염색체의 한 영역에서 아버지 쪽 사본을 잃으면 프래더–윌리 증후군이, 어머니 쪽 사본을 잃으면 엔젤만 증후군이 생긴다.</p>`,
    cam: { target: [ST.xi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'coat', look: {}, scene: 'xi',
    fig: "무작위 X 불활성화",
  },
];

export const PLATES = {
  lacDNA: { text: "lac 영역: 자신의 프로모터를 가진 lacI, 그다음 오페론의 프로모터, 작동 부위, 세 유전자.", facts: () => M.GENES.filter(g => M.PRODUCTS[g]).map(g => [g, M.PRODUCTS[g]]) },
  repressor: { text: "Lac 억제 단백질, 사량체. 작동 부위에서는 전사를 막고, 유도 물질이 결합하면 떨어진다.", facts: s => [["작동자에 결합", M.lacState(s.c).off > 0.5 ? 'no' : 'yes']] },
  lactose: { text: "젖당에서 만들어진 알로락토스는 억제 단백질에 결합하여 모양을 바꾼다.", facts: s => [['lactose', M.lacState(s.c).lactose > 0.5 ? 'present' : 'absent']] },
  rnapLac: { text: "lacZ, lacY, lacA를 하나의 mRNA로 전사하는 RNA 중합효소.", facts: s => [['transcribing', M.lacState(s.c).tx ? 'yes' : 'no']] },
  chromo: { text: "염색체의 lac 영역: I⁺ Oᶜ Z⁻. 작동 부위가 억제 단백질에 결합하지 못하므로 망가진 lacZ가 계속 전사된다.", facts: () => [['genotype', "I⁺ Oᶜ Z⁻"], ['makes', "항상 비활성 단백질"]] },
  fprime: { text: "F′ 플라스미드의 lac 영역: 정상이므로 유도 물질이 더해질 때까지 억제된다.", facts: s => [['genotype', "I⁺ O⁺ Z⁺"], ['inducer', M.induced(s.c) ? 'present' : 'absent']] },
  meroRep: { text: "어느 lacI 유전자에서 나온 억제 단백질이든 세포 안을 확산하며 모든 O⁺에 결합할 수 있지만 Oᶜ에는 결합하지 못한다.", facts: () => [['acts', "트랜스로"]] },
  enzyme: { text: "두 lacZ 유전자가 만드는 것: Z⁻에서는 회색의 비활성 단백질, Z⁺에서는 빨간 β-갈락토시데이스.", facts: s => [['β-galactosidase', M.betaGal(M.parse(M.FIG_MERO), M.induced(s.c)) ? 'made' : 'none']] },
  capBars: { text: "네 가지 조건에서의 lacZYA 전사: 젖당이 있고 포도당이 없을 때만 높다.", facts: () => M.CONDS.map(c => [`포도당 ${yes(c.glucose)}, 젖당 ${yes(c.lactose)}`, c.say.split(':')[0]]) },
  signals: { text: "포도당(흰색), 젖당(회색), CAP–cAMP(파랑). CAP–cAMP는 포도당이 없을 때만 프로모터 가까이에 결합한다.", facts: () => [["포도당 있음", "cAMP 낮음"], ["포도당 없음", "cAMP 높음"]] },
  leader: { text: "trp 선도 서열: 영역 1(검정, Trp 코돈 두 개 포함), 2(파랑), 3(빨강), 4(회색). 3:4는 종결자이고, 2:3은 이를 막는다.", facts: s => { const S = M.trpState(s.c); return [['tryptophan', S.mode === 'high' ? 'plenty' : 'scarce'], ['hairpin', S.h34 > 0.5 ? '3:4' : S.h23 > 0.5 ? '2:3' : 'forming']]; } },
  trpRibo: { text: "중합효소 바로 뒤에서 선도 펩타이드를 번역하는 리보솜. 리보솜이 멈추는 위치가 어떤 머리핀 구조가 만들어지는지를 정한다.", facts: () => [["선도 펩타이드", M.TRP.peptide], ["Trp 위치", M.TRP_W.join(', ')]] },
  trpPol: { text: "선도 서열을 만드는 RNA 중합효소. 3:4 머리핀 구조는 중합효소가 떨어지게 한다.", facts: s => [['outcome', M.trpState(s.c).end]] },
  enhDNA: { text: "프로모터에서 멀리 상류에 인핸서가 있는 DNA. 그 사이의 DNA는 고리를 지어 빠져나간다.", facts: () => [["인핸서에서 프로모터까지", "~10⁶ bp일 수 있다"]] },
  activator: { text: "인핸서 위의 활성자. 고리를 통해 매개자와 중합효소에 닿는다.", facts: s => [['bound', M.enhState(s.c).bind > 0.5 ? 'yes' : 'no']] },
  machinery: { text: "프로모터의 RNA 중합효소 II, 일반 전사 인자, 매개자.", facts: s => [['transcribing', M.enhState(s.c).tx ? 'yes' : 'no']] },
  coat: { text: "털: 세포의 활성 X가 주황색 대립유전자를 가진 곳은 주황색, 검정색 대립유전자를 가진 곳은 검정색이다.", facts: () => [['cells', `${M.PATCH.cells.length}`], ['orange', `${Math.round(M.ORANGE_SHARE * 100)}%`], ["시조 세포", `${M.XI.founders}`]] },
  nucleus: { text: "털 세포의 핵: X 하나는 활성이고 다른 하나는 바소체로 응축되어 있다.", facts: () => [["바소체, XX", `${M.BARR(2)}`], ['XXX', `${M.BARR(3)}`], ['XY', `${M.BARR(1)}`]] },
};
