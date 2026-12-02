// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from public-domain texts fetched for this
// chapter (the URL is beside each); the school-start-time argument and its evidence are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off, with its source
const q = (t, who) => `<blockquote>${t}<cite>${who}</cite></blockquote>`;
const N = M.EVIDENCE.length;
const evTable = `<table class="data"><tr><th>종류</th><th>주장 ‘${M.TOPIC}’에 대해</th></tr>${M.EVIDENCE.map(e => `<tr><td>${e.name}</td><td>${e.eg}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "2장", title: "주장과 근거", sub: "논지, 근거, 한정",
    body: `
      <p class="lede">An argument is a structure. It stands only if every part rests on something.</p>
      <p>The figure builds one from the ground up. Pieces of <b>evidence</b> go down first, each kind its own shape. On them stand <b>claims</b>, the reasons the writer gives. On the claims rests the <b>thesis</b> (red), the one main position the whole argument exists to defend.</p>
      <p>The College Board puts the idea in one sentence: writers make claims about subjects, rely on evidence that supports the reasoning that justifies the claim, and often acknowledge or respond to other, possibly opposing, arguments. This chapter takes each part of that sentence in turn:</p>
      <ul>
        <li>what a claim is, the ${N} kinds of evidence the course names, and when evidence is enough;</li>
        <li>the thesis, and how it can preview an argument’s structure;</li>
        <li>qualifying a claim with modifiers, counterarguments and alternative perspectives.</li>
      </ul>
      <p>These skills carry real weight. On the multiple-choice section, claims-and-evidence questions are ${M.WEIGHT.read} (reading) and ${M.WEIGHT.write} (writing). In all three essays, Row A of the rubric is the thesis point, and Row B, worth ${M.RUBRIC.rowB} of the ${M.RUBRIC.total} points, scores your evidence and commentary.</p>`,
    cam: { target: [ST.arch, 2.6, 0], az: -14, el: 14, dist: 46 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "논증을 바닥부터 지어 올리기",
  },
  {
    kicker: "3.A · 주장", title: "주장과 근거", sub: "옹호가 필요한 입장, 그리고 그것을 옹호하는 것",
    body: `
      <p class="lede">주장은 독자가 충분히 의심할 수 있는 입장입니다. 근거는 그 의심을 없애 주는 것입니다.</p>
      <p>필자는 옹호가 필요한 하나 이상의 주장으로 자신의 입장을 전하고, 그 주장을 근거나 추론으로 옹호합니다. 글에서 주장을 나머지와 가르는 시험은 두 가지입니다.</p>
      <ul>
        <li><b>주장은 따져 볼 수 있습니다.</b> ‘The first bell rings at 7:25’는 사실입니다. 시간표를 확인하면 끝납니다. ‘The first bell rings too early’는 주장입니다. 동의하지 않을 사람이 있을 수 있으니 뒷받침이 필요합니다.</li>
        <li><b>주장은 옹호가 필요합니다.</b> 효과적인 주장은 흥미를 불러일으키고 옹호를 요구합니다. 옹호나 정당화가 필요 없는, 누구나 아는 사실을 그냥 말하는 것과는 다릅니다.</li>
      </ul>
      <p>그림에서 붉은 기둥은 아래에 아무것도 없는 주장, 곧 흔들리는 의견입니다. 그러다 근거 블록 두 개가 미끄러져 들어오면 서게 됩니다.</p>
      <p>필자의 주장에는 크기가 있습니다. 논지가 가장 크며, 중심이 되는 포괄적인 주장입니다. 그 아래에 뒷받침하는 주장들이 있는데, 흔히 본론 문단의 주제문입니다. 문장 하나가 자기만의 작은 주장을 담을 수도 있습니다. 읽기 문제는 세 가지 크기의 주장을 모두 찾고, 그것을 뒷받침하려고 내놓은 근거와 구별하라고 요구합니다.</p>
      <p>구별할 것이 하나 더 있습니다. <b>추론</b>은 근거를 주장에 연결하는 생각입니다(‘because the body clock shifts later in the teenage years, an earlier bell cuts sleep’). 추론 없는 근거는 사실 더미이고, 근거 없는 추론은 논리적인 모양만 갖춘 의견입니다.</p>`,
    cam: { target: [ST.pillar, 2.6, 0], az: -12, el: 12, dist: 30 }, lit: 'claim1', look: {}, scene: 'pillar',
    fig: "주장, 그리고 그것이 딛고 선 것",
  },
  {
    kicker: "3.A · 근거의 종류", title: "근거의 종류", sub: "사실, 일화, 통계, 증언 …",
    body: `
      <p class="lede">이 과정은 근거의 종류를 ${N}가지로 꼽습니다. 그림에서는 종류마다 모양이 다르며, 차례로 솟아오릅니다.</p>
      <p>근거의 종류에는 사실, 일화, 유추, 통계, 사례, 세부 사항, 예시 자료, 전문가 의견, 개인적 관찰, 개인적 경험, 증언, 실험이 있을 수 있습니다. 같은 주장 ‘${M.TOPIC}’에 대해 종류마다 하나씩 보입니다(모두 Atlas가 쓴 것이며 인물과 수치는 가상입니다).</p>
      ${evTable}
      <p>헷갈리기 쉬운 짝이 몇 있습니다.</p>
      <ul>
        <li><b>일화</b>는 사건이 이어지는 이야기이고, <b>사례</b>는 이야기가 있든 없든 일반적인 요점의 한 경우입니다.</li>
        <li><b>개인적 관찰</b>은 필자가 다른 사람에게 일어나는 것을 본 것이고, <b>개인적 경험</b>은 필자 자신에게 일어난 일입니다.</li>
        <li><b>증언</b>은 목격자의 진술이고, <b>전문가 의견</b>은 훈련에서 나온 판단입니다. 두통으로 찾아온 횟수를 세는 보건 교사는 증언하고, 그 이유를 설명하는 수면 연구자는 의견을 줍니다.</li>
        <li><b>유추</b>는 그것만으로는 아무것도 증명하지 못합니다. 비교로 설명할 뿐이며, 그 비교가 내세우는 닮음만큼만 쓸모가 있습니다.</li>
      </ul>
      <p>시험에서는 한 지문이 어떤 종류의 근거를 쓰는지, 그리고 더 자주는 그 근거가 거기서 무슨 일을 하는지를 묻습니다.</p>`,
    cam: { target: [ST.kinds, 0.4, 0.6], az: -6, el: 46, dist: 44 }, lit: 'ev_statistic', look: {}, scene: 'kinds',
    fig: "열두 가지 근거",
  },
  {
    kicker: "3.A · 근거가 하는 일", title: "목적이 있는 근거", sub: "보여 주기, 분명히 하기, 분위기 만들기, 예 들기, 연상시키기, 확장하기",
    body: `
      <p class="lede">필자는 어떤 일을 시키려고 근거를 고릅니다. 근거마다 물어보세요. 이것이 여기서 무슨 일을 하는가?</p>
      <p>필자는 요점을 <b>보여 주고</b>(illustrate), <b>분명히 하고</b>(clarify), <b>분위기를 만들고</b>(set a mood), <b>예를 들고</b>(exemplify), <b>연상시키고</b>(associate), <b>확장하려고</b>(amplify) 근거를 전략적이고 의도적으로 씁니다. 전략적으로 고른 근거는 세 가지를 한꺼번에 합니다. 논증의 타당성과 추론을 강화하고, 독자의 감정과 가치관에 호소하고, 필자의 신뢰성을 높입니다.</p>
      <p>Jacob Riis는 1890년에 뉴욕의 공동주택이 거주자들을 죽이고 있다고 주장하면서 몇 문장 안에 세 종류의 근거를 씁니다.</p>
      ${q("In this block between Bayard, Park, Mulberry, and Baxter Streets, “the Bend” proper, the late Tenement House Commission counted 155 deaths of children in a specimen year (1882). Their per centage of the total mortality in the block was 68.28, while for the whole city the proportion was only 46.20. The infant mortality in any city or place as compared with the whole number of deaths is justly considered a good barometer of its general sanitary condition.", "Jacob Riis, <i>How the Other Half Lives</i> (1890), 5장 (각주 표시 생략)")}
      ${''}
      <ul>
        <li><b>통계</b>는 확장합니다. 68.28 대 46.20은 ‘many children die here’를 측정할 수 있고 비교할 수 있는 초과분으로 바꿉니다.</li>
        <li>출처인 정부 위원회는 신뢰성을 쌓습니다. 그 수치는 필자의 추측이 아닙니다.</li>
        <li>세 번째 문장은 근거가 아니라 추론입니다. 아이들의 죽음이 왜 한 동네의 건강을 재는 척도인지를 독자에게 말해 줍니다.</li>
      </ul>
      ${q("These figures speak for themselves, when it is shown that in the model tenement across the way at Nos. 48 and 50, where the same class of people live in greater swarms (161, according to the record), but under good management, and in decent quarters, the hearse called that year only twice, once for a baby.", "Riis, 5장")}
      <p>비교 대상은 신경 써서 골랐습니다. ‘the same class of people’이 더 붐비면서도 더 나은 건물에 사는 경우입니다. 세입자를 탓하려는 독자에게 답하고, 원인을 주거 환경에 못 박습니다. 영구차가 ‘only twice’만 왔다는 세부는 통계만으로는 만들 수 없는 분위기를 만듭니다.</p>`,
    cam: { target: [ST.kinds + 1.7, 0.8, 0], az: 16, el: 26, dist: 26 }, lit: 'ev_expert', look: {}, scene: 'kinds',
    fig: "종류마다 어디에 쓰이는가",
  },
  {
    kicker: "4.A · 충분한 근거", title: "충분하고, 요점에 맞게", sub: "관련 있고, 구체적이고, 충분함",
    body: `
      <p class="lede">효과적인 논증에는 충분한 근거가 들어 있습니다. 근거는 양과 질이 논증에 알맞은 뒷받침을 줄 때 충분합니다.</p>
      <p>양과 질이 모두 중요합니다. 약한 근거 세 개를 합쳐도 강한 근거 하나가 되지 않습니다. 근거를 하나씩 네 가지 질문으로 시험해 보세요.</p>
      <ul>
        <li><b>관련성</b>: 이 주장에 해당하는가, 아니면 그 옆의 다른 것에 해당하는가? 그림에서 주장 2는 ‘${M.SAG.claim}’입니다. 그 블록 하나(붉은색)는 ‘${M.SAG.weak}’입니다. 사실일 수는 있지만 도로가 아니라 돈에 관한 이야기입니다. 신중한 독자는 이를 제쳐 두고, 그림도 이를 빼냅니다. 그러면 주장은 너무 적은 근거 위에 남아 처지고, 논지도 함께 기웁니다.</li>
        <li><b>구체성</b>: 때, 장소, 수, 사람을 밝히는가? ‘Many students are tired’는 일반적이고, ‘in a survey of our ${M.SURVEY.n.toLocaleString('en-US')} students, ${Math.round(100 * M.SURVEY.under7)}% sleep under seven hours’는 구체적입니다.</li>
        <li><b>정확성과 신뢰성</b>: 사실인가, 그리고 출처는 알 만한 위치에 있는가?</li>
        <li><b>대표성</b>: 전형적인가, 아니면 두드러진 한 사례를 경향인 것처럼 꾸민 것인가? 충돌 사고 한 건은 일화이지 추세가 아닙니다.</li>
      </ul>
      <p>에세이 채점 기준표(B항목)도 같은 잣대를 씁니다. ‘mostly general’인 근거는 ${M.RUBRIC.rowB}점 만점에 ${M.RUBRIC.general}점을 받고, ‘specific evidence to support all claims in a line of reasoning’는 ${M.RUBRIC.specific}점이나 ${M.RUBRIC.rowB}점을 받으려면 필요합니다.</p>
      <p>그다음 관련 있고 구체적인 블록이 미끄러져 들어오면(파란색) 주장 2가 다시 수평으로 섭니다.</p>`,
    cam: { target: [ST.sag + 1, 2.6, 0], az: -18, el: 14, dist: 40 }, lit: 'weak', look: {}, scene: 'sag',
    fig: "관련 없는 블록 빼내기",
  },
  {
    kicker: "3.B · 논지", title: "Thesis", sub: "중심이 되는 포괄적인 주장",
    body: `
      <p class="lede">논지는 필자가 근거로 뒷받침되는 추론을 써서 옹호하거나 증명하려는 중심적이고 포괄적인 주장입니다.</p>
      <p>모든 논증에는 논지가 있지만, 모든 논증이 그것을 한 문장으로 밝히는 것은 아닙니다. 필자의 논지는 반드시 한 문장이거나 명시적인 진술이어야 하는 것은 아니며, 찾으려면 글을 꼼꼼히 읽어야 할 수도 있습니다. 직접 표현된 논지를 <b>논지문</b>(thesis statement)이라고 합니다.</p>
      <p>Henry David Thoreau의 ‘Civil Disobedience’(1849)는 유명한 표어로 시작하지만, 그 표어가 곧 그의 논지는 아닙니다.</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” and when men are prepared for it, that will be the kind of government which they will have.", "Henry David Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>몇 문단 뒤에 그는 자신이 실제로 주장할 것으로 그 표어를 좁힙니다.</p>
      ${q("But, to speak practically and as a citizen, unlike those who call themselves no-government men, I ask for, not at once no government, but <i>at once</i> a better government.", "Thoreau")}
      <p>논지를 찾으려면 물어보세요. 이 글의 나머지는 모두 무엇을 증명하려고 존재하는가? 논지는 흔히 서론에 있지만, 늦게 나올 수도, 두 문장에 걸쳐 있을 수도, 암시될 수도 있습니다. 논지는 주제(정부)도, 화제(우리에게 정부가 얼마나 필요한가)도 아니며, 그것에 대한 필자의 입장입니다.</p>`,
    cam: { target: [ST.arch, 4.0, 0], az: 10, el: 8, dist: 38 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "논지는 주장 위에 놓인다",
  },
  {
    kicker: "3.B · 구조 미리 보기", title: "미리 보여 주는 논지", sub: "앞으로 나올 주장들, 순서대로",
    body: `
      <p class="lede">논지문은 논증의 추론의 흐름, 곧 앞으로 나올 주장들과 그 순서를 미리 보여 줄 수 있습니다.</p>
      <p>그림에서 논지는 주장이 생기기도 전에 유령 기둥 세 개를 달고 있습니다. 약속입니다. 그다음 주장들이 그 안으로 솟아오릅니다. 첫째, 그다음, 마지막으로.</p>
      <p>Mary Wollstonecraft는 독자에게 자기 책이 어떻게 지어질지 알려 줍니다.</p>
      ${q("This discussion naturally divides the subject. I shall first consider women in the grand light of human creatures, who, in common with men, are placed on this earth to unfold their faculties; and afterwards I shall more particularly point out their peculiar designation.", "Mary Wollstonecraft, <i>A Vindication of the Rights of Woman</i> (1792), Introduction")}
      ${''}
      <p>John Stuart Mill도 한 장의 첫머리에서 똑같이 하면서, 같은 숨에 자신의 입장을 밝힙니다.</p>
      ${q("It is necessary to consider separately these two hypotheses, each of which has a distinct branch of the argument corresponding to it. We can never be sure that the opinion we are endeavouring to stifle is a false opinion; and if we were sure, stifling it would be an evil still.", "John Stuart Mill, <i>On Liberty</i> (1859), ch. 2")}
      ${''}
      <p>두 가설은 침묵당한 의견이 참일 수 있다는 것, 그리고 거짓이라 해도 그것을 침묵시키는 일이 해를 끼친다는 것입니다. 각각이 그 장의 한 갈래가 됩니다.</p>
      <p>미리 보여 주는 것은 허용될 뿐 필수는 아닙니다. CED는 분명히 말합니다. 논지문이 논증의 요점이나 분석할 측면, 쓸 구체적인 근거를 나열해야 한다는 뜻은 아닙니다. 나열만 하는 논지(‘This essay will discuss X, Y and Z’)는 입장을 취하지 않고 미리 보여 주기만 하므로 아무 점수도 받지 못합니다.</p>`,
    cam: { target: [ST.preview, 3.0, 0], az: -10, el: 12, dist: 42 }, lit: 'pthesis', look: {}, scene: 'preview',
    fig: "논지는 주장들을 약속한다",
  },
  {
    kicker: "4.B · 옹호할 만한 논지", title: "옹호가 필요한 논지", sub: "사실도, 과제문도, 양쪽 모두도 아님",
    body: `
      <p class="lede">모든 에세이에서 채점 기준표의 A항목은 일 점이며, 과제문에 대해 옹호할 만한 입장을 제시하는 논지입니다.</p>
      <p>그림은 하나의 과제문 ‘${M.PROMPT}’에 대해 후보 논지 네 개를 시험합니다. 그 아래에 주장이 필요한 것은 하나뿐입니다.</p>
      <ul>
        ${M.THESES.map(t => `<li>‘${t.text}’ <i>${t.kind}</i>.</li>`).join('')}
      </ul>
      <p>채점 기준표의 채점 지침은 이 점수를 놓치는 경우를 꼽습니다. 논지가 과제문을 되풀이할 뿐인 경우, 입장을 취하지 않거나 입장이 모호하거나 추론해야만 하는 경우, 옹호가 필요한 주장이 아니라 누구나 아는 사실을 말하는 경우, 장단점이 있다고만 말하는 경우입니다.</p>
      <p>점수를 받는 논지를 쓰려면 이렇게 하세요.</p>
      <ul>
        <li><b>과제문이 묻는 질문에 답하세요.</b> 여러분의 말로, 한쪽 편을 들어서.</li>
        <li><b>따져 볼 수 있게 쓰세요.</b> 합리적인 독자가 동의하지 않을 수 있어야 합니다.</li>
        <li>가능하면 <b>이유를 덧붙이세요</b>(‘because …’). 논지는 추론의 흐름을 세울 수 있지만, 점수를 받으려고 꼭 그래야 하는 것은 아닙니다.</li>
        <li><b>독자가 찾을 수 있는 곳에 두세요.</b> 어디에 있어도 되고, 문장들이 가까이 있다면 한 문장을 넘어도 되지만, 서론의 끝이 안전한 자리입니다.</li>
      </ul>
      <p>논지는 어정쩡하게 있지 않으면서도 복합적일 수 있습니다. ‘Later start times help most students, but only if bus routes are redrawn to match’는 입장을 취하고 그것을 한정합니다.</p>`,
    cam: { target: [ST.defend, 4.2, 0], az: -10, el: 12, dist: 44 }, lit: 'candidate', look: {}, scene: 'defend',
    fig: "떠받쳐야 하는 것은 하나뿐",
  },
  {
    kicker: "4.A · 주장, 근거, 해설", title: "본론 문단", sub: "주장, 근거, 그리고 둘을 잇는 해설",
    body: `
      <p class="lede">근거를 효과적으로 쓴다는 것은 해설로 근거와 그것이 뒷받침하는 주장 사이에 논리적 관계를 세우는 것입니다.</p>
      <p>본론 문단에는 세 가지 일하는 부분이 있고, 그림은 이를 쌓아 올립니다. 맨 위에 주장, 그 아래에 근거, 그리고 그 사이에 <b>해설</b>(붉은색)입니다. 해설이 없으면 주장은 근거 위에 붙지 못하고 떠 있습니다. 해설이 둘을 이어 줍니다.</p>
      <ol class="passage">
        <li><b>주장.</b> ${M.PARA.claim}</li>
        <li><b>근거.</b> ${M.PARA.evidence} (가상의 교육구)</li>
        <li><b>해설.</b> ${M.PARA.commentary}</li>
      </ol>
      <p>해설은 근거의 요약(‘This shows that crashes went down’)이 아닙니다. 해설은 <i>so what</i>에 답합니다. 이 근거가 왜 이 주장을 증명하는지, 무엇을 배제하는지, 독자가 이제 무엇을 믿어야 하는지입니다. 쓸 만한 시험이 있습니다. 근거를 가려 보세요. 남은 문장이 근거만으로는 말하지 못한 무언가를 여전히 설명한다면 그것이 해설입니다.</p>
      <p>B항목은 이를 바로 채점합니다. ‘summarizes the evidence but does not explain how the evidence supports the argument’인 답은 ${M.RUBRIC.general}점을 받고, ‘consistently explains how the evidence supports a line of reasoning’인 답은 ${M.RUBRIC.rowB}점을 받습니다.</p>
      <p>본론 문단의 대략적인 비율은 주장 하나, 근거 한두 개, 그리고 근거만큼 이상의 해설입니다.</p>`,
    cam: { target: [ST.para, 2.4, 0], az: -14, el: 12, dist: 30 }, lit: 'commentary', look: {}, scene: 'para',
    fig: "해설이 근거를 주장에 묶어 준다",
  },
  {
    kicker: "4.A · 자료 활용", title: "엮어 넣고 인용한 자료", sub: "인용하고, 바꿔 쓰고, 요약하되 모두 출처를 밝힘",
    body: `
      <p class="lede">필자는 하나 이상의 자료에서 가져온 인용, 바꿔 쓰기, 요약한 정보를 자기 생각 속에 문장 구조로 엮어 넣어 자료를 자기 논증과 관련짓습니다.</p>
      <p>그림에서는 가상의 자료 세 개가 각각 논증 속으로 실(붉은색)을 보내고, 실마다 끝에 출처 표시가 붙습니다. 자료를 가져오는 방법은 세 가지입니다.</p>
      <ul>
        <li><b>인용</b>: 자료의 정확한 말을 여러분의 문장 안에 넣습니다. Crash records show that the change ‘coincided with a decline’ (Source A).</li>
        <li><b>바꿔 쓰기</b>: 한 대목을 여러분의 말로 다시 쓰며, 원문과 길이가 비슷합니다.</li>
        <li><b>요약</b>: 자료의 중심 요지를 훨씬 짧게 씁니다.</li>
      </ul>
      <p>어떤 방법을 쓰든 필자는 해설로 자료를 자기 추론의 흐름에 알맞게 통합하며 자료를 소개하고, 다른 사람의 말, 생각, 이미지, 글, 그 밖의 지적 재산은 <b>출처 표기</b>(attribution), 인용, 참조로 밝혀야 합니다.</p>
      <p>자료를 고르는 법입니다(종합 에세이인 5장에서 자세히 다룹니다).</p>
      <ul>
        <li>어떤 자료는 다른 자료보다 더 믿을 만하고 신뢰할 수 있습니다. 누가 썼는지, 무엇을 아는지, 그로써 무엇을 얻는지 물어보세요.</li>
        <li><b>입장</b>과 <b>관점</b>은 다릅니다. 두 자료가 서로 다른 관점에서 같은 입장을 취할 수 있습니다. 교통안전 연구자와 버스를 운전하는 학부모는 각기 다른 이유로 등교 시각을 늦추는 데 찬성할 수 있습니다.</li>
        <li>가장 강한 논증은 자기 자료의 편향과 한계를 알아보고 그것을 감안합니다. 자료가 다른 입장을 얼마나 고려하는지는 그 자료가 얼마나 편향되어 있는지를 보여 줍니다.</li>
        <li><b>종합</b>은 다른 사람의 논증을 고려하고, 설명하고, 자기 논증에 통합하도록 요구합니다. 가장 관련 있는 정보를 고르고 알맞고 구체적인 자료를 논증의 일부로 결합하는 것이지, 자료를 하나씩 돌아보는 안내가 아닙니다.</li>
      </ul>`,
    cam: { target: [ST.sources, 1.6, 0], az: -8, el: 22, dist: 42 }, lit: 'cite', look: {}, scene: 'sources',
    fig: "모든 자료를 엮고 표시함",
  },
  {
    kicker: "3.C · 주장 한정하기", title: "수식어로 한정하기", sub: "주장을 근거가 감당할 수 있는 만큼으로 다듬기",
    body: `
      <p class="lede">논증은 대개 계속되는 담론의 일부이므로, 효과적인 논증은 주장, 추론, 근거를 절대적인 말로 표현하지 않는 경우가 많습니다.</p>
      <p>주제나 쟁점의 복합성을 이해하지 못하면 <b>지나친 단순화</b>나 <b>일반화</b>로 이어질 수 있습니다. 그림에서 주장 ‘${M.QUALIFY.absolute}’은 양쪽에서 뒷받침을 넘어 뻗어 있고, 지나친 부분(붉은색)이 처집니다. 수식어가 그것을 기둥이 떠받칠 수 있는 만큼으로 다듬습니다. ‘${M.QUALIFY.qualified}’</p>
      <p>필자는 논증의 범위를 한정하거나 제한하려고 단어, 구, 절을 전략적으로 <b>수식어</b>로 쓸 수 있습니다.</p>
      <table class="data">
        <tr><th>단어</th><td>${M.MODIFIERS.words.join(', ')}</td></tr>
        <tr><th>구</th><td>${M.MODIFIERS.phrases.join('; ')}</td></tr>
        <tr><th>절</th><td>${M.MODIFIERS.clauses.join('; ')}</td></tr>
      </table>
      <p>Thoreau는 ‘Civil Disobedience’ 첫머리에서 몇 줄 뒤에 정확하게 한정합니다.</p>
      ${q("Government is at best but an expedient; but most governments are usually, and all governments are sometimes, inexpedient.", "Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>‘At best’, ‘most … usually’, ‘all … sometimes’처럼 수식어마다 주장의 크기를 정확히 정합니다. ‘All governments are inexpedient’는 쉽게 논박할 수 있지만 ‘all governments are sometimes inexpedient’는 부정하기 어렵습니다.</p>
      <p>한정은 약화가 아닙니다. 한정된 주장은 필자가 온전히 옹호할 수 있는 주장이고, 절대적인 주장은 그것을 무너뜨리는 반례 하나를 불러들입니다. 지나친 한정(‘it might perhaps sometimes be possible’)은 반대쪽의 실패로, 중요하지 않을 만큼 작아진 주장입니다.</p>`,
    cam: { target: [ST.qualify, 3.6, 0], az: -10, el: 10, dist: 42 }, lit: 'overreach', look: {}, scene: 'qualify',
    fig: "뒷받침에 맞게 다듬음",
  },
  {
    kicker: "3.C · 반론", title: "반론, 인정, 재반박", sub: "상대편에게 답하기",
    body: `
      <p class="lede">필자는 반대 논증과 모순되는 근거를 논박하거나 반박하거나 인정할 때 신뢰성을 높입니다.</p>
      <p><b>반론</b>은 반대 주장이거나 여러분의 주장에 맞서는 근거입니다. 그림에서 반론은 옆에서 밀어붙입니다(붉은색). 필자는 세 가지로 답할 수 있으며, CED는 각각을 정의합니다.</p>
      <ul>
        <li><b>인정하기</b>(concede): 맞서는 입장이나 주장의 전부나 일부를 옳다고 받아들이거나, 다른 상황에서는 옳다고 동의하거나, 자기 논증의 한계를 인정합니다. 그림은 한 조각을 내어 줍니다.</li>
        <li><b>반박하기</b>(rebut): 논증과 그 근거에 대한 대조적인 관점을 내놓거나 대안적 근거를 제시해, 맞서는 주장의 전부나 일부가 타당하지 않다고 주장합니다. 그림은 받쳐 줍니다.</li>
        <li><b>논박하기</b>(refute): 근거를 사용해 맞서는 입장이나 주장의 전부나 일부가 타당하지 않음을 증명합니다. 반박은 답하고, 논박은 증명합니다.</li>
      </ul>
      <p>Thomas Paine은 1776년에 미국 독립을 주장하면서 두 문단 안에서 세 가지를 모두 합니다.</p>
      ${q("I have heard it asserted by some, that as America hath flourished under her former connexion with Great-Britain, that the same connexion is necessary towards her future happiness, and will always have the same effect. Nothing can be more fallacious than this kind of argument. We may as well assert that because a child has thrived upon milk, that it is never to have meat, or that the first twenty years of our lives is to become a precedent for the next twenty.", "Thomas Paine, <i>Common Sense</i> (1776)")}
      ${q("But she has protected us, say some. That she has engrossed us is true, and defended the continent at our expence as well as her own is admitted, and she would have defended Turkey from the same motive, viz. the sake of trade and dominion.", "Paine")}
      ${''}
      <p>‘I have heard it asserted by some’와 ‘say some’은 반론을 소개하고, ‘Nothing can be more fallacious’와 젖과 고기의 유추가 첫 번째 반론을 반박합니다. ‘Is true … is admitted’는 보호받았다는 사실을 인정하고, 방향 전환(‘from the same motive’)은 그 사실이 증명한다고 여겨진 것을 반박합니다. 영국은 미국이 아니라 자국의 무역을 보호했다는 것입니다.</p>
      <p>반론을 소개할 때 연결 표현을 쓸 수 있습니다. <i>some argue</i>, <i>critics claim</i>, <i>admittedly</i>, <i>granted</i>, <i>of course</i>, <i>it is true that</i>에 이어 방향 전환이 옵니다. <i>but</i>, <i>yet</i>, <i>however</i>, <i>even so</i>. 모든 논증이 반론을 명시적으로 다루는 것은 아닙니다.</p>`,
    cam: { target: [ST.counter - 2.5, 3.0, 0], az: -12, el: 12, dist: 46 }, lit: 'push', look: {}, scene: 'counter',
    fig: "밀어붙임, 내어 준 한 조각, 받침",
  },
  {
    kicker: "4.C · 자기 주장 한정하기", title: "자기 글에서 인정하기", sub: "한 점을 인정한 다음 방향을 돌리기",
    body: `
      <p class="lede">The exam asks you to qualify a claim using modifiers, counterarguments, or alternative perspectives. The most useful sentence shape for it is the concession followed by a turn.</p>
      <p>Dwight Eisenhower’s farewell address (1961) concedes and turns in two short sentences, about a defense industry he had helped build:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, Farewell Address, January 17, 1961")}
      ${q("In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.", "아이젠하워")}
      ${''}
      <p>The concession (‘imperative need’) costs him nothing he needs: he never argued against having a defense industry. The turn (‘Yet’) carries his real claim. And the modifiers in the second sentence set its size: not all influence, but ‘unwarranted influence’; not only influence someone seeks, but ‘whether sought or unsought’.</p>
      <p>Three moves for your own essays:</p>
      <ul>
        <li><b>Concede, then turn</b>: <i>Although</i> early start times let students work afternoon jobs, <i>the</i> lost sleep costs more than the extra hours earn.</li>
        <li><b>Set conditions</b>: Later start times help most, <i>provided</i> bus routes are redrawn.</li>
        <li><b>Name a perspective</b>: <i>For a student who drives to school</i>, the change is a matter of safety, not comfort.</li>
      </ul>
      <p>In the figure the rebuttal (blue) braces the structure after the concession has been given up. A concession you cannot answer is not a concession; it is the other side’s win. Concede only what you can afford, and always turn.</p>`,
    cam: { target: [ST.counter - 4, 2.8, 0], az: 18, el: 10, dist: 36 }, lit: 'brace', look: {}, scene: 'counter',
    fig: "감당할 수 있는 만큼 인정하고, 그다음 받치기",
  },
  {
    kicker: "3.C · 대안적 관점", title: "계속되는 대화", sub: "뒷받침하거나, 보완하거나, 모순되는 근거",
    body: `
      <p class="lede">주제에 대한 계속되는 대화에 효과적으로 들어선다는 것은 이미 고려되고 논의된 입장들을 다룬다는 뜻입니다.</p>
      <p>Mill은 상대편을 알아야 한다는 주장을 이후의 어느 필자보다 잘 펼칩니다.</p>
      ${q("He who knows only his own side of the case, knows little of that. His reasons may be good, and no one may have been able to refute them. But if he is equally unable to refute the reasons on the opposite side; if he does not so much as know what they are, he has no ground for preferring either opinion.", "John Stuart Mill, <i>On Liberty</i> (1859), ch. 2")}
      ${''}
      <p>근거와 자료는 필자의 논지를 <b>뒷받침하거나</b>, <b>보완하거나</b>, <b>모순되거나</b> 합니다. 그림에는 새 블록 세 개가 도착합니다.</p>
      <ul>
        ${M.NEWEV.map(e => `<li><b>${e.name}</b>: ${e.text}.</li>`).join('')}
      </ul>
      <p>뒷받침은 이미 한 주장에 무게를 더하고, 보완은 새로운 이유를 더하고, 모순은 논지에서 지나치게 주장한 부분 밑에 떨어져(붉은색) 처지게 합니다. 새 근거를 고려하고 사용하다 보면 논지문을 고치거나 추론의 흐름을 바꿔야 할 수도 있습니다. 그래서 ‘${M.REVISED.before}’은 ‘${M.REVISED.after}’이 됩니다.</p>
      <p><b>대안적 관점</b>은 쟁점을 보는 다른 방식(버스 기사의, 코치의, 야간 근무 학부모의 관점)이며, 반대 입장만을 가리키지 않습니다. 하나를 밝히고 여러분의 주장이 여전히 성립하는 곳, 또는 성립하지 않는 곳을 보이는 것은 주장을 한정하는 방법이며, 정교함 점수(C항목)가 보상하는 동작 중 하나입니다. ‘identifying and exploring complexities or tensions’입니다.</p>`,
    cam: { target: [ST.revise + 1.5, 3.0, 0], az: -14, el: 14, dist: 44 }, lit: 'rcontradict', look: {}, scene: 'revise',
    fig: "새 근거, 그리고 고친 논지",
  },
  {
    kicker: "3.A · 읽기 문제", title: "주장에 관한 읽기 문제", sub: "주장, 근거, 그리고 그것이 하는 일",
    body: `
      <p class="lede">1부의 약 절반은 지문 두 편에 대한 읽기 문제입니다. 주장과 근거에 관한 문제는 알아볼 수 있는 몇 가지 꼴로 나옵니다.</p>
      <ul>
        <li><b>주장 찾기</b>: ‘Which of the following best states the writer’s claim in lines 12–18?’ 또는 ‘the writer’s position on …’. 세부 하나나 화제가 아니라, 지문이 옹호하는 입장을 진술한 선택지를 고르세요.</li>
        <li><b>근거의 기능</b>: ‘The example in the third paragraph serves primarily to …’. 답은 근거가 무슨 말을 하는지뿐 아니라, 주장에 대해 무슨 일을 하는지(보여 준다, 뒷받침한다, 논박한다, 한정한다)를 가리킵니다.</li>
        <li><b>근거의 종류</b>: ‘In lines 20–24 the writer relies chiefly on …’ (일화, 통계, 전문가 증언, 유추).</li>
        <li><b>논지와 그 미리 보기</b>: ‘Which of the following best describes the overarching thesis?’ 또는 ‘The first paragraph prepares the reader for …’.</li>
        <li><b>한정</b>: ‘The writer qualifies the claim in line 9 by …’ 또는 ‘the phrase “at best” serves to …’ (제한하기, 인정하기, 알아주기).</li>
        <li><b>반론</b>: ‘In lines 30–35 the writer addresses the objection that …’, ‘the writer concedes that … but argues …’.</li>
      </ul>
      <p>도움이 되는 습관입니다.</p>
      <ul>
        <li>선택지를 읽기 전에, 그 줄들이 논증에서 무엇을 하고 있는지 자기 말로 말해 보세요.</li>
        <li>선택지가 지문에 대해 참이어도 그 문제에는 틀릴 수 있습니다. 다른 문단을 설명하거나, 근거가 하는 일이 아니라 근거가 말하는 내용을 설명하는 경우입니다.</li>
        <li>동사와 그 크기를 살피세요. ‘Proves’, ‘always’, ‘rejects entirely’는 대개 지문보다 강하고, ‘suggests’, ‘acknowledges’, ‘qualifies’는 신중한 필자와 맞는 경우가 많습니다.</li>
      </ul>`,
    cam: { target: [ST.arch, 2.4, 0], az: 24, el: 22, dist: 44 }, lit: 'claims', look: {}, scene: 'arch',
    fig: "각 부분과 그것이 담은 것을 찾기",
  },
  {
    kicker: "4.A · 쓰기 문제", title: "근거에 관한 쓰기 문제", sub: "주장을 가장 잘 뒷받침하는 근거",
    body: `
      <p class="lede">쓰기 문제는 문장에 번호가 붙은 학생의 초고를 주고, 필자의 의도대로 고치라고 합니다. 그중 주장과 근거에 관한 문제가 가장 흔한 편입니다.</p>
      <ul>
        <li><b>가장 잘 뒷받침함</b>: ‘The writer wants to add evidence to support the claim in sentence 4. Which of the following best accomplishes this goal?’ 답은 글의 화제 전반이 아니라 그 주장에 구체적이고 관련 있는 것입니다.</li>
        <li><b>입장을 가장 잘 세움</b>: ‘Which version of sentence 3 best establishes the writer’s position on the main argument?’ 초고 전체를 먼저 읽으세요. 맞는 문장은 나머지 초고가 옹호하는 주장을 진술합니다.</li>
        <li><b>인정을 확장하기</b> 또는 <b>반론 소개하기</b>: 답은 같은 쟁점에 대해 상대편의 주장을 공정하게 진술합니다.</li>
        <li><b>주장 한정하기</b>: 답은 초고의 근거가 정당화하는 수식어로 범위를 제한합니다.</li>
      </ul>
      <p>그림에서는 주장(붉은색) ‘${M.SAG.claim}’ 아래의 빈틈에 선택지 세 개가 제시됩니다.</p>
      <ul>
        ${M.CHOICES.map(c => `<li><b>${c.name}</b>: ‘${c.text}’</li>`).join('')}
      </ul>
      <p>너무 일반적인 블록은 화제에는 맞지만 주장에는 닿지 못합니다. 피곤한 것과 위험한 것은 같지 않습니다. 주장에서 벗어난 블록은 다른 이점에 관한 것입니다. 세 번째만 청소년 운전자와 안전에 관한 것이며 점수를 받을 만큼 구체적입니다.</p>
      <p>함정은 되풀이됩니다. 참이지만 주장에서 벗어난 선택지, 관련은 있지만 모호한 선택지, 생생하지만 대표성이 없는 선택지, 반대 입장을 뒷받침하는 선택지, 주장을 말만 바꿔 되풀이하는 선택지입니다.</p>`,
    cam: { target: [ST.choose + 3, 2.8, 0], az: -12, el: 14, dist: 36 }, lit: 'fit', look: {}, scene: 'choose',
    fig: "어느 블록이 주장에 맞는가?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kind = s => M.EVIDENCE[M.turn(s, 'kinds', N).k];
const evPlate = e => ({ text: `${e.name}: ${e.def}.`, facts: () => [["주로 쓰는 목적", e.use], ["예를 들면", e.eg]] });
export const PLATES = {
  evidence: { text: "근거: 주장들이 딛고 선 것. 여기서는 종류마다 모양이 다르며, 이 세 주장 아래에 여섯 종류의 근거가 여섯 개 있습니다.", facts: () => [["여기의 종류", M.ARCH.flat().map(k => M.EV[k].name.toLowerCase()).join(', ')]] },
  claims: { text: "주장: 논지가 참인 이유들이며, 각각 자기만의 옹호가 필요한 입장입니다. 에세이에서는 흔히 본론 문단의 주제문입니다.", facts: () => [['claims', `${M.ARCH.length}`], ["각각 딛고 선 것", "근거 2개"]] },
  thesis: { text: "논지: 논증 전체가 옹호하려고 존재하는 중심적이고 포괄적인 주장입니다. 근거 위가 아니라 주장들 위에 놓입니다.", facts: s => [['now', M.archStep(M.U(s, 'arch')) || "내려오는 중"]] },
  claim1: { text: "주장: 독자가 의심할 수 있는 입장입니다. 근거가 없으면 의견일 뿐입니다.", facts: s => [['now', M.pillarStep(M.U(s, 'pillar'))]] },
  support: { text: "그 근거: 여기서는 통계와 전문가의 의견입니다. 주장을 옹호하는 것은 근거나 추론입니다.", facts: () => [['kinds', "통계, 전문가 의견"]] },
  kinds: { text: `CED가 꼽는 ${N}가지 근거 종류이며, 타일 하나에 하나씩입니다. 차례로 솟아오릅니다.`, facts: s => [['now', kind(s).name], ['', kind(s).def]] },
  ...Object.fromEntries(M.EVIDENCE.map(e => [`ev_${e.key}`, evPlate(e)])),
  held: { text: "관련 있는 근거: 그 아래에 선 주장에 해당합니다.", facts: () => [['claim', M.SAG.claim]] },
  weak: { text: "관련 없는 근거: 사실일 수는 있지만 이 주장이 아닌 다른 것에 관한 근거입니다. 이를 빼도 주장에 필요한 것은 달라지지 않으며, 주장을 실제로 떠받친 것이 무엇인지 드러납니다.", facts: () => [["그것이 말하는 것", M.SAG.weak], ["주장이 다루는 것", "돈이 아니라 도로 안전"]] },
  strong: { text: "관련 있고 구체적인 근거: 이 주장에 관한 것이며 때, 장소, 수가 있습니다. 주장이 처음부터 필요로 한 것입니다.", facts: () => [['sufficient', "양과 질이 함께"]] },
  sagclaim: { text: "논지의 한 부분 아래에 있는 주장 둘. 주장은 가장 약한 뒷받침만큼만 수평이며, 논지도 함께 기웁니다.", facts: s => [['now', M.sagStep(M.U(s, 'sag'))]] },
  pthesis: { text: "미리 보여 주는 논지: 유령 기둥은 그것이 말한 순서대로 약속한 주장들입니다.", facts: () => [['order', M.PREVIEW.join(', ')], ['required?', "아니요: 논지는 미리 보여 줄 수 있지만 반드시 그래야 하는 것은 아님"]] },
  ppillars: { text: "논지가 약속한 자리로 솟아오르는 주장들. 추론의 흐름은 미리 보기를 따릅니다.", facts: s => [["제자리에", `${M.previewU(M.U(s, 'preview')).filter(v => v > 0.9).length} of ${M.PREVIEW.length}`]] },
  prompt: { text: "과제문. 논지는 이에 답해야 하며, 되풀이하지 않고 자기만의 입장으로 답해야 합니다.", facts: () => [['prompt', M.PROMPT]] },
  dpillars: { text: "주장과 근거: 옹호할 만한 논지만 이것이 필요합니다. 사실은 이미 땅 위에 서 있습니다.", facts: () => [["필요로 하는 쪽", "누군가 다툴 수 있는 입장"]] },
  candidate: { text: "A항목으로 시험하는 후보 논지.", facts: s => { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return [['thesis', t.text], ['verdict', t.kind]]; } },
  pclaim: { text: "주장: 주제문이며, 이 문단이 증명할 입장입니다.", facts: () => [['', M.PARA.claim]] },
  pevidence: { text: "근거: 구체적이고 관련 있는 뒷받침(여기서는 가상의 교육구의 충돌 사고 기록).", facts: () => [['', M.PARA.evidence]] },
  commentary: { text: "해설: 근거가 어떻게, 왜 주장을 증명하는지에 대한 필자의 설명. 이것이 없으면 주장은 떠 있습니다.", facts: () => [['', M.PARA.commentary]] },
  essay: { text: "여러분의 논증: 자료는 그 안에서 쓰이는 것이지, 그것을 대신하는 것이 아닙니다.", facts: () => [["인용한 자료", `${M.SOURCES.length}`]] },
  ...Object.fromEntries(M.SOURCES.map(sr => [`src${sr.key}`, { text: `${sr.name}: ${sr.what} (가상).`, facts: () => [["가져오는 방법", sr.mode], ['perspective', sr.perspective]] }])),
  cite: { text: "출처 표시: 모든 인용, 바꿔 쓰기, 요약은 자료에 귀속됩니다. 종합 에세이에서는 (Source A) 또는 자료에 대한 설명입니다.", facts: s => [['cited', `${Math.min(3, Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05))} of ${M.SOURCES.length}`]] },
  gap: { text: "뒷받침 하나가 모자란 주장이 빈틈 쪽으로 기울어 있음.", facts: () => [['claim', M.SAG.claim]] },
  ...Object.fromEntries(M.CHOICES.map(c => [c.key, { text: `${c.name}: ‘${c.text}’`, facts: () => [["맞는가?", c.key === 'fit' ? "예: 주장에 맞고 구체적임" : c.key === 'general' ? "아니요: 화제에는 맞지만 너무 모호해서 주장에 닿지 못함" : "아니요: 다른 이점에 관한 것"]] }])),
  qpillars: { text: "뒷받침: 근거 위에 놓인 주장 둘. 주장은 이만큼 넓을 수 있고 그 이상은 안 됩니다.", facts: () => [['evidence', "4개"]] },
  qslab: { text: "한정된 주장: 근거가 떠받칠 수 있는 만큼으로 수식어로 다듬었습니다.", facts: () => [['qualified', M.QUALIFY.qualified]] },
  overreach: { text: "지나친 확대: 뒷받침을 넘어 뻗은 절대적 주장. 반례 하나면 무너집니다.", facts: () => [['absolute', M.QUALIFY.absolute], ["다듬는 수단", M.MODIFIERS.words.slice(0, 5).join(', ')]] },
  cstruct: { text: "논증: 논지 아래의 주장 둘.", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  push: { text: "반론: 논지를 누르는 반대 주장 또는 모순되는 근거.", facts: () => [["소개하는 말", "some argue, critics claim, it is said"]] },
  concede: { text: "인정: 상대편의 일부를 옳다고 받아들이거나, 다른 상황에서는 옳다고 받아들이거나, 자기 논증의 한계를 인정하는 것.", facts: () => [['signals', "admittedly, granted, it is true that"]] },
  brace: { text: "재반박: 맞서는 주장의 전부나 일부가 타당하지 않음을 보이는 대조적인 관점이나 대안적 근거. 그것을 증명하는 근거가 있으면 논박입니다.", facts: () => [['signals', "but, yet, however, even so"]] },
  rthesis: { text: "새 근거 전후의 논지.", facts: s => { const p = M.reviseU(M.U(s, 'revise')); return [['now', p.fix > 0.5 && p.back < 0.5 ? M.REVISED.after : M.REVISED.before]]; } },
  rcut: { text: "논지가 지나치게 주장한 부분: “every” high school. 모순되는 근거가 그것이 성립하지 않는 곳을 보여 줍니다.", facts: () => [['before', M.REVISED.before], ['after', M.REVISED.after]] },
  ...Object.fromEntries(M.NEWEV.map(e => [`r${e.key}`, { text: `논지를 ${e.name.toLowerCase()} 새 근거.`, facts: () => [['', e.text]] }])),
};
