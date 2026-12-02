// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every passage is quoted verbatim from a public-domain text fetched for this chapter (URL beside it);
// sentences without a source were written for Atlas and the page says so. Figure words and weights come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

// a passage, set off, with its source on the line below
const q = (t, who) => `<blockquote>${t}<span class="who">${who}</span></blockquote>`;
const E = M.EXAM, J = M.JOINTS, C = M.COMPARE;
const PAINE = "Thomas Paine, <i>The American Crisis</i>, No. I, December 1776";   // https://www.gutenberg.org/cache/epub/3741/pg3741.txt
const DOUG = "Frederick Douglass, <i>Narrative of the Life of Frederick Douglass</i>, 1845, chapter VI";   // https://www.gutenberg.org/cache/epub/23/pg23.txt
const FDR33 = "Franklin D. Roosevelt, first inaugural address, March 4, 1933";   // https://www.presidency.ucsb.edu/documents/inaugural-address-8
const FDR41 = "Franklin D. Roosevelt, address to Congress, December 8, 1941";   // https://www.presidency.ucsb.edu/documents/address-congress-requesting-declaration-war-with-japan
const JFK = "John F. Kennedy, inaugural address, January 20, 1961";   // https://www.presidency.ucsb.edu/documents/inaugural-address-2
const EMER = "Ralph Waldo Emerson, “Self-Reliance,” 1841";   // https://www.gutenberg.org/cache/epub/2944/pg2944.txt
const WALDEN = "Henry David Thoreau, <i>Walden</i>, 1854";   // https://www.gutenberg.org/cache/epub/205/pg205.txt
const SWIFT = "Jonathan Swift, <i>A Modest Proposal</i>, 1729";   // https://www.gutenberg.org/cache/epub/1080/pg1080.txt
const scaleTable = `<table class="data"><tr><th>단어</th><th>함축</th></tr>${M.SCALE.map(s => `<tr><td>${s.w}</td><td>${M.feel(s.c)}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>부호</th><th>두 부분에 대해 말해 주는 것</th></tr>${J.map(j => `<tr><td>${j.mark} (${j.sign.trim()})</td><td>${j.job}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "4장", title: 'Style', sub: "어휘 선택, 비교, 구문, 부호",
    body: `
      <p class="lede">Two writers can make the same claim and sound nothing alike. The difference is <b>style</b>: the mix of word choice, syntax and conventions a writer uses.</p>
      <p>The figure runs one sentence, written for Atlas, through all three. A single word changes, “approved” to “forced through”, and the council goes from doing its job to bullying. The dependent clause moves from the front to the back. The comma marks where the opening clause ends, and goes when the clause moves.</p>
      <p>The course frames every one of these as a choice. Its enduring understanding for style: the rhetorical situation informs the strategic stylistic choices that writers make. A writer picks a word, a comparison or a sentence shape because of the audience, the purpose and the moment. Your job, reading, is to explain the choice by its effect on that audience; writing, it is to make choices that serve your own purpose.</p>
      <p>This chapter covers the four style skills in order: word choice and comparisons, clauses and how they combine, and grammar and punctuation.</p>
      <p>On the exam, style is two of the eight skill categories in the multiple-choice section: ${E.stlRead} of it reading style, ${E.stlWrite} writing style. In the essays, analysis of style is part of row B, and row C (sophistication) can be earned by “employing a style that is consistently vivid and persuasive.”</p>`,
    cam: { target: [ST.row, 1.4, 0], az: -8, el: 18, dist: 46 }, lit: 'word', look: {}, scene: 'row',
    fig: "문장 하나, 세 가지 선택",
  },
  {
    kicker: "7.A · 사전적 의미와 함축", title: "어휘 선택: 단어가 뜻하는 것과 암시하는 것", sub: "사전적 의미, 함축, 그리고 독자가 느끼는 필자의 인상",
    body: `
      <p class="lede">단어에는 사전적 뜻인 <b>사전적 의미(denotation)</b>와, 거기에 따라붙는 느낌과 연상인 <b>함축(connotation)</b>이 모두 있습니다.</p>
      <p>그림은 사전적 의미가 같은 단어 다섯 개(${M.DENOTE})를 척도 위에 놓습니다. 누군가를 thrifty라고 하면 칭찬이고, stingy라고 하면 같은 습관을 탓하는 것입니다. 단어가 어디에 놓이는지는 독자의 판단이지만, 순서는 분명합니다.</p>
      ${scaleTable}
      <p><b>어휘 선택(diction)</b>은 필자의 단어 고르기입니다. Paine은 워싱턴의 군대가 뉴저지를 가로질러 후퇴하던 때 쓴 첫 <i>Crisis</i> 글을 유명한 두 구절로 엽니다.</p>
      ${q("THESE are the times that try men’s souls. The summer soldier and the sunshine patriot will, in this crisis, shrink from the service of their country; but he that stands it now, deserves the love and thanks of man and woman.", PAINE)}
      <p>summer soldier는 사전적 의미로는 여름에 복무하는 사람입니다. 일을 하는 것은 함축입니다. 쉬울 때만 복무하는 사람이라는 뜻입니다. “Sunshine patriot”도 애국심에 대해 같은 말을 하고, “shrink”는 후퇴를 작고 비겁해 보이게 합니다.</p>
      <p>어휘 선택은 고쳐 쓴 흔적에서 가장 잘 드러납니다. 국립 문서 보관소(National Archives)에는 Roosevelt의 전쟁 메시지 타자 초고가 보관되어 있는데, 첫 줄은 “a date which will live in world history”였습니다. 그는 손으로 고쳤습니다. 그가 한 연설은 이렇습니다.</p>
      ${q("Yesterday, December 7, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked by naval and air forces of the Empire of Japan.", FDR41)}
      <p>두 버전 모두 그 날짜가 기억되리라는 뜻입니다. 오직 “infamy”만이 불명예로 기억되리라는 뜻이며, 그 불명예를 일본에 돌립니다.</p>
`,
    cam: { target: [ST.scale, 1.2, 0], az: -6, el: 18, dist: 50 }, lit: 'pointer', look: {}, scene: 'scale',
    fig: "뜻 하나, 느낌 다섯",
  },
  {
    kicker: "7.A · 서술하는 단어와 정확한 단어", title: "서술하는 단어와 정확한 단어", sub: "편을 드는 수식어, 해석을 하나로 모으는 단어",
    body: `
      <p class="lede">형용사와 부사 같은 서술하는 단어는 두 가지를 동시에 합니다. 설명하는 대상을 한정하거나 수식하고, 그것에 대한 필자의 관점을 전합니다.</p>
      <p>Roosevelt는 진주만이 공격받았다고만 말할 수도 있었습니다. 그는 “suddenly and deliberately” 공격받았다고 말했습니다. “Suddenly”는 서술하고, “deliberately”는 비난합니다. 같은 연설 뒤에서 그는 의회에 “since the unprovoked and dastardly attack by Japan”이라며 선전 포고를 요청했습니다. 형용사 두 개가 의회의 표결 전에 사건의 도덕적 성격을 정해 버립니다.</p>
      <p><b>정확한</b> 단어 선택은 혼동을 줄이고 청중이 필자의 관점을 알아보도록 도울 수 있습니다. 모호한 단어는 독자가 여러 뜻 중에서 고르게 놓아두고, 정확한 단어는 독자 대신 골라 줍니다. 그림은 Atlas를 위해 쓴 문장 하나에 동사 세 개를 넣어 봅니다. “The school ___ phones in class.”</p>
      <ul>${M.PRECISE.verbs.map(v => `<li>“${v.w}”: ${v.n.length === 1 ? "해석 하나" : `${v.n.length} readings`} (${v.n.map(i => M.PRECISE.readings[i]).join('; ')})</li>`).join('')}</ul>
      <p>그 규칙을 두고 논증하는 필자는 독자가 어떤 규칙인지 알아야 합니다. “Changed”는 그것을 감추고, “banned”는 그것을 밝히며 필자가 어느 편인지도 밝힙니다.</p>
      <p>어휘 선택을 분석할 때는 그 단어를 인용하고, 사전적 의미 너머로 무엇을 암시하는지 말하고, 그것이 논증에 무슨 역할을 하는지 말하세요. 예를 들어 “deliberately”는 공격을 범죄로 바꾸고, 그래서 전쟁은 선택이 아니라 대응이 됩니다.</p>
`,
    cam: { target: [ST.precise - 0.3, 2.6, 0], az: -8, el: 16, dist: 58 }, lit: 'verb', look: {}, scene: 'precise',
    fig: "모호한 동사, 정확한 동사",
  },
  {
    kicker: "7.A · 어조", title: "어조: 필자의 태도", sub: "단어 선택과 그 함축에서 읽어 냄",
    body: `
      <p class="lede">필자의 <b>어조</b>는 주제에 대한 필자의 태도나 감정이며, 단어 선택과 글쓰기 문체로 전달됩니다.</p>
      <p>독자는 단어 선택에서, 특히 단어의 긍정적, 부정적, 그 밖의 함축에서 어조를 짐작합니다. Roosevelt는 전국에서 은행이 무너지던 1933년 3월에 취임했습니다.</p>
      ${q(M.FDR33, FDR33)}
      <p>그림은 이 글의 단어와 구 9개를 저울에 답니다. 긍정적 함축이 ${M.TONE_POS}(truth, boldness, endurance, revival), 부정적 함축이 ${M.TONE_NEG}(shrinking, terror, paralysis)입니다. 저울대는 자신감 쪽으로 기웁니다. 그것이 어조, 즉 솔직하고 단호함입니다. 그는 두려움을 이름 붙인 다음 “nameless, unreasoning, unjustified”라며 물리칩니다.</p>
      <p>시험에서처럼 정확한 단어로 어조의 이름을 붙이세요. “긍정적”이 아니라 <i>resolute</i>(단호한), <i>reverent</i>(경건한), <i>admiring</i>(감탄하는), <i>urgent</i>(다급한)처럼, “부정적”이 아니라 <i>indignant</i>(분개한), <i>contemptuous</i>(경멸하는), <i>sardonic</i>(냉소적인), <i>grave</i>(엄중한), <i>wry</i>(비꼬는)처럼 말입니다. 그리고 무엇에 대한 것인지도 말하세요. Roosevelt는 나라에 대해서는 자신감이 있고 두려움에 대해서는 경멸합니다.</p>
      <p>그림의 무게는 측정값이 아니라 독자의 판단입니다. 어조에 대한 주장을 강하게 하는 것은 증거입니다. 인용한 단어와, 그 단어가 암시하는 것입니다.</p>
`,
    cam: { target: [ST.tone, 5.0, 0], az: -6, el: 10, dist: 56 }, lit: 'positive', look: {}, scene: 'tone',
    fig: "저울에 달아 본 어조",
  },
  {
    kicker: "7.A · 어조의 변화", title: "어조의 변화와 아이러니", sub: "태도가 바뀔 때, 그리고 반대로 말할 때",
    body: `
      <p class="lede">글의 한 부분에서 다른 부분으로 필자의 어조가 바뀌는 것은 필자가 주제에 대한 자신의 관점을 한정하거나, 다듬거나, 다시 생각했음을 시사할 수 있습니다.</p>
      <p>Douglass는 볼티모어에서 새 안주인이 된 Sophia Auld를 처음 알았을 때의 모습으로 묘사합니다(일부 문장은 생략).</p>
      ${q(`${M.SHIFT.slice(0, M.HINGE).map(s => s.t).join(' … ')}<br><br>${M.SHIFT.slice(M.HINGE).map(s => s.t).join(' ')}`, DOUG)}
      <p>그림은 문장 7개 위에 어조를 선으로 그립니다. 선은 따뜻하게 이어지다가 경첩이 되는 “But, alas!”에서 꺾여 떨어집니다. 이 변화가 곧 논증입니다. 노예제가 그녀를 타락시켰다는 것입니다. 같은 얼굴, 목소리, 눈이 마지막 문장에서 모두 변한 모습으로 돌아오므로(“that cheerful eye … that voice … that angelic face”), 독자는 한 사람에게 일어나는 변화를 지켜보게 됩니다.</p>
      <p>어조의 변화는 <i>but</i>, <i>yet</i>, <i>still</i>, <i>however</i> 같은 단어, 새 문단, 어휘 선택의 수준이 바뀌는 곳에서 찾으세요.</p>
      <p><b>아이러니</b>: 필자는 문체 선택으로 복합적이거나 아이러니한 관점을 드러낼 수 있습니다. 아이러니는 논증과 독자의 기대나 가치관 사이의 차이에서 생길 수 있습니다. Swift는 침착하고 공공심 있는 기획자의 목소리로, 아일랜드의 빈민이 자식을 식량으로 팔자고 제안했습니다.</p>
      ${q("I shall now therefore humbly propose my own thoughts, which I hope will not be liable to the least objection.", SWIFT)}
      <p>“Humbly”와 “not … the least objection”은 분별 있는 사람의 어휘 선택입니다. 그러나 제안은 끔찍합니다. 공손한 어조와 공포 사이의 간격이 곧 공격입니다. 가난한 사람을 이미 상품처럼 대하던 사회를 겨냥한 것입니다.</p>
`,
    cam: { target: [ST.shift - 0.8, 2.2, 0], az: -6, el: 14, dist: 58 }, lit: 'hinge', look: {}, scene: 'shift',
    fig: "“But, alas!”에서 어조가 꺾임",
  },
  {
    kicker: "7.A · 비교", title: "비교: 직유, 은유, 유추", sub: "청중이 아는 것을 모르는 것으로 옮기기",
    body: `
      <p class="lede">비교는 필자의 주제를 청중이 이미 아는 것 옆에 놓아서, 익숙한 것에 대한 청중의 감정이 건너가게 합니다.</p>
      <ul>
        <li><b>직유</b>(${C[0].how}): “${C[0].text}”(${C[0].who}). 그림은 지옥에서 폭정까지 널빤지를 놓습니다. 건너가는 특성은 Paine이 독자에게 전쟁에 대해 느끼게 하고 싶은 것입니다. 악한 것에 맞선 싸움이며 오래 걸릴 것이라는 느낌입니다.</li>
        <li><b>은유</b>(${C[1].how}): “${C[1].text}, in which the members agree, for the better securing of his bread to each shareholder, to surrender the liberty and culture of the eater”(${C[1].who}). 사회는 공동체이기를 그치고 여러분의 자유를 점심과 맞바꾸는 사업체가 됩니다.</li>
        <li><b>유추</b>(${C[2].how}): “${C[2].text} …”(${C[2].who}). 그림은 둘을 가만히 있지 않는 작은 부분들이라는 같은 무늬로 분해합니다.</li>
      </ul>
      <p>이 과정은 일화도 비교에 넣습니다. 더 큰 사례를 대신하는 짧은 이야기입니다.</p>
      <p>효과적인 비교는 필자의 목적을 이루기 위해 청중이 공유하고 이해해야 합니다. 1854년 Thoreau의 독자는 국경이 바뀌는 수십 개 국가의 느슨한 연맹인 독일 연방을 알았지만, 오늘날 대부분의 독자는 찾아봐야 하므로 유추의 힘이 약해집니다. 1933년 Roosevelt는 예수가 그들을 내쫓은 복음서 이야기를 아는 청중에게 “the money changers have fled from their high seats in the temple of our civilization”이라고 말할 수 있었습니다.</p>
      <p>비교를 분석하려면 두 대상의 이름을 말하고, 건너가는 특성의 이름을 말하고, 그 특성이 그 청중에게 목적을 어떻게 이루는지 말하세요.</p>
`,
    cam: { target: [ST.compare, 2.6, 0], az: -8, el: 14, dist: 54 }, lit: 'bridge', look: {}, scene: 'compare',
    fig: "다리를 건너는 것",
  },
  {
    kicker: "7.A · 구문", title: "구문: 길이, 형태, 순서", sub: "병렬, 반복, 대조, 짧은 문장, 질문",
    body: `
      <p class="lede"><b>구문</b>은 단어를 구, 절, 문장으로 배열하는 것입니다. 어휘 선택처럼 구문도 어조를 전합니다.</p>
      <ul>
        <li><b>병렬 구조</b>는 비중이 같은 생각에 같은 문법 형태를 줍니다. Kennedy: “we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe to assure the survival and the success of liberty”(${JFK}). 그림에서 구 다섯 개는 같은 형태의 줄 다섯 개입니다. 이 형태는 다짐을 전면적으로 들리게 하고, 반복되는 “any”는 그것을 끝없게 만듭니다.</li>
        <li>연속된 문장의 첫머리에서 하는 <b>반복</b>(수사학에서는 anaphora)은 압력을 쌓습니다. 진주만 다음 날의 Roosevelt: “Last night Japanese forces attacked Hong Kong. Last night Japanese forces attacked Guam. Last night Japanese forces attacked the Philippine Islands.” 문장마다 새로운 공격이고, 반복은 그것들을 하나의 작전으로 만듭니다.</li>
        <li><b>대조(antithesis)</b>는 맞서는 생각을 병렬 형태로 놓습니다. Douglass: “What he most dreaded, that I most desired. What he most loved, that I most hated.” <b>교차 대구(chiasmus)</b>는 두 번째에서 순서를 뒤집습니다. “ask not what your country can do for you—ask what you can do for your country.” 그림은 짝이 되는 단어를 엇갈려 이어 줍니다.</li>
        <li><b>문장 길이</b>. 긴 문장들 뒤에 짧은 문장은 세게 꽂힙니다. Roosevelt: “Hostilities exist.”</li>
        <li><b>수사 의문문</b>은 독자가 스스로 대답하게 합니다. Emerson: “Is it so bad then to be misunderstood?” 그는 오해받은 사람들의 목록으로 답합니다. Pythagoras, Socrates, Jesus, Luther, Copernicus, Galileo, Newton.</li>
        <li><b>도치된 순서</b>는 뜻밖의 자리에 무게를 둡니다. Roosevelt: “But always will our whole Nation remember the character of the onslaught against us.”</li>
      </ul>
      <p>시험에서는 기법의 이름을 대는 데서 멈추지 마세요. 그 형태가 하는 일을 말하세요. 대등한 무게, 쌓아 올림, 대조, 강조입니다.</p>
`,
    cam: { target: [ST.parallel + 0.2, 2.4, 0], az: -6, el: 14, dist: 62 }, lit: 'repeat', look: {}, scene: 'parallel',
    fig: "구 다섯 개, 형태는 하나",
  },
  {
    kicker: "7.B · 독립절과 종속절", title: "독립절과 종속절", sub: "홀로 설 수 있는 것과 기대야 하는 것",
    body: `
      <p class="lede">필자는 문장으로 생각을 표현합니다. 문장은 절로 이루어지며, 그중 적어도 하나는 독립절이어야 합니다.</p>
      <p><b>절</b>은 주어와 동사가 있는 단어 묶음입니다. <b>독립절</b>은 문장으로 홀로 설 수 있습니다. <b>종속절</b>도 주어와 동사가 있지만, 다른 절에 기대게 만드는 단어로 시작합니다. 종속 접속사(<i>although</i>, <i>because</i>, <i>when</i>, <i>if</i>, <i>since</i>, <i>whilst</i>)나 관계 대명사(<i>who</i>, <i>which</i>, <i>that</i>)입니다. 종속절만 따로 문장 부호를 찍어 문장으로 쓰면 <b>문장 조각(fragment)</b>입니다.</p>
      ${q(M.CLAUSE.full, DOUG)}
      <p>그림에서 “I was gladdened”는 주어와 동사라는 두 발로 홀로 섭니다. “Whilst I was saddened”에도 주어와 동사가 있지만 “whilst”가 그것을 주절에 걸어 놓고 있어서, 떨어져 나오면 쓰러집니다. 문장의 핵심 내용은 독립절에 있습니다. Douglass가 잃은 것이 아니라 얻은 것입니다.</p>
      <p>문장 유형은 네 가지입니다.</p>
      <table class="data"><tr><th>유형</th><th>절</th></tr><tr><td>단문(simple)</td><td>독립절 하나</td></tr><tr><td>중문(compound)</td><td>독립절 둘 이상</td></tr><tr><td>복문(complex)</td><td>독립절 하나, 종속절 하나 이상</td></tr><tr><td>중복문(compound-complex)</td><td>독립절 둘 이상, 종속절 하나 이상</td></tr></table>
      <p>이 과정은 복잡한 절 구조를 읽고 분석하게 하지만, 시간제한이 있는 에세이에서 직접 쓰도록 요구하지는 않습니다. 명료한 문장이 점수를 받고, 분석을 더 낫게 하지 않는 화려한 문장은 받지 못합니다.</p>
`,
    cam: { target: [ST.clauses, 1.8, 0], az: -10, el: 14, dist: 46 }, lit: 'dependent', look: {}, scene: 'clauses',
    fig: "하나는 서고, 하나는 매달림",
  },
  {
    kicker: "7.B · 등위와 종속", title: "등위와 종속", sub: "대등한 생각, 그리고 조건이 붙은 핵심 생각",
    body: `
      <p class="lede">종속과 등위는 문장 안에서 생각 사이에 의도한 관계를 나타내는 데 쓰입니다.</p>
      <p><b>등위</b>는 대등 접속사(<i>for, and, nor, but, or, yet, so</i>)나 세미콜론으로 같은 서열의 절을 잇습니다. 필자는 생각 사이의 균형이나 평등을 보여 줄 때 흔히 이것을 씁니다. <b>종속</b>은 한 절을 다른 절에 기대게 합니다. 필자는 불균형이나 불평등을 보여 줄 때 흔히 이것을 씁니다. 독립절은 핵심 생각을, 종속절은 그 조건, 원인, 때, 양보를 담습니다.</p>
      <p>그림은 Atlas를 위해 쓴 두 절을 받침대 위에 올리고 핵심 생각에 붉은 모자를 씌웁니다.</p>
      <ul>${M.BAL_STATES.map(b => `<li>“${b.text}” 핵심 생각: ${b.main}.</li>`).join('')}</ul>
      <p>같은 사실, 세 가지 논증입니다. 첫째는 양쪽에 공정합니다. 둘째는 안심시킵니다. 셋째는 경고합니다. 어느 절이 주절인가가 필자가 무엇을 믿게 하고 싶은지를 독자에게 알려 줍니다.</p>
      <p>Paine은 균형을 맞춥니다. “Tyranny, like hell, is not easily conquered; yet we have this consolation with us, that the harder the conflict, the more glorious the triumph.” 어느 쪽도 이기지 않습니다. 고난과 위안이 함께 붙들려 있고, 이것이 그가 병사들에게서 필요로 하는 분위기입니다. Douglass는 종속시킵니다. 스승을 잃은 일은 “whilst”절에, 거기서 얻은 가르침은 주절에 있습니다.</p>
`,
    cam: { target: [ST.balance, 3.0, 0], az: -8, el: 12, dist: 46 }, lit: 'main', look: {}, scene: 'balance',
    fig: "어느 절이 더 높이 서는가",
  },
  {
    kicker: "7.B · 강조를 위한 배열", title: "배치: 도미문과 산개문", sub: "주절이 가는 곳, 그리고 문장이 내려앉는 곳",
    body: `
      <p class="lede">문장 안의 절, 구, 단어의 배열은 생각을 강조할 수 있고, 글 안의 문장 배열도 그렇습니다.</p>
      <p>문장의 끝은 강세 위치입니다. 마지막에 오는 것이 독자가 가져가는 것입니다. 그림은 Atlas를 위해 쓴 같은 조각들을 두 가지 순서 사이에서 옮깁니다.</p>
      <ul>
        <li><b>도미문(periodic sentence)</b>은 주절을 끝까지 붙들어 둡니다. “Through three days of rain, against every forecast, while the town slept, the dam held.” 세부가 긴장을 쌓고 주절이 그것을 풉니다.</li>
        <li><b>산개문(cumulative sentence, loose sentence)</b>은 주절을 먼저 말하고 그 뒤에 세부가 쌓이게 둡니다. “The dam held through three days of rain, against every forecast, while the town slept.”</li>
      </ul>
      <p>Roosevelt의 전쟁 메시지는 도미문의 순서를 써서 승리가 마지막 말이 되게 합니다.</p>
      ${q("No matter how long it may take us to overcome this premeditated invasion, the American people in their righteous might will win through to absolute victory.", FDR41)}
      <p>Kennedy의 취임 연설은 산개문의 순서를 써서 한 세대를 구 하나씩 묘사합니다.</p>
      ${q("Let the word go forth from this time and place, to friend and foe alike, that the torch has been passed to a new generation of Americans—born in this century, tempered by war, disciplined by a hard and bitter peace, proud of our ancient heritage …", JFK)}
      <p>같은 논리가 문장들 사이에서도 적용됩니다. Emerson은 문단을 가장 짧고 인용하기 좋은 문장으로 끝맺습니다. “To be great is to be misunderstood.” 기억되기를 바라는 생각을 문장의 끝과 문단의 끝에 두세요.</p>
`,
    cam: { target: [ST.order + 0.4, 1.4, 0], az: -6, el: 18, dist: 62 }, lit: 'mainclause', look: {}, scene: 'order',
    fig: "주절이 마지막 또는 처음",
  },
  {
    kicker: "7.C · 잇는 부호", title: "관계를 보여 주는 부호", sub: "세미콜론, 콜론, 대시, 쉼표",
    body: `
      <p class="lede">필자는 문장 안에서 생각 사이의 관계를 보여 주기 위해 부호를 전략적으로 씁니다. 두 절 사이에 놓이는 부호는 그 둘이 어떤 관계인지에 대한 주장입니다.</p>
      ${jointTable}
      <p>그림은 실제 절 쌍 네 개를 부호 하나씩으로 잇습니다.</p>
      <ul>${J.map(j => `<li><b>${j.mark}</b>: “${j.a}${j.sign === '—' ? '—' : `${j.sign} `}${j.b} …” (${j.who})</li>`).join('')}</ul>
      <p>Paine의 콜론은 지켜진 약속입니다. 뒤따르는 절이 우리가 값싸게 얻은 것을 왜 가볍게 여기는지 설명합니다. Roosevelt의 대시는 무게를 뒤따르는 형용사 세 개에 던집니다. 세미콜론은 두 절이 대등한 짝이라고 말하고, 그러면 Paine의 “yet”이 둘째 절을 첫째에 맞서게 합니다.</p>
      <p>콜론은 목록이나 연속을 이끌 수도 있으며, Paine은 힘을 주려고 이를 쌓아 올립니다.</p>
      ${q("I call not upon a few, but upon all: not on this state or that state, but on every state: up and help us; lay your shoulders to the wheel …", PAINE)}
      <p>직접 글을 쓸 때 피해야 할 오류가 둘 있습니다. <b>쉼표 이음(comma splice)</b>은 독립절 두 개를 쉼표만으로 잇는 것입니다(“The bridge is old, it is safe”). 그리고 종속절 앞의 세미콜론입니다(“The bridge is safe; although it is old”). 첫째는 세미콜론, 마침표, 또는 쉼표와 접속사로 고치고, 둘째는 쉼표로 고치세요.</p>
`,
    cam: { target: [ST.joints - 0.5, 4.2, 0], az: -6, el: 10, dist: 54 }, lit: 'colon', look: {}, scene: 'joints',
    fig: "절 사이의 네 이음매",
  },
  {
    kicker: "7.C · 끼어드는 말과 강조", title: "괄호, 대시, 그 밖의 부호", sub: "곁말, 따옴표, 이탤릭체, 대문자",
    body: `
      <p class="lede">부호(쉼표, 콜론, 세미콜론, 대시, 하이픈, 괄호, 따옴표, 문장 끝 부호)는 명확히 하고, 정리하고, 강조하고, 목적을 나타내고, 정보를 보충하고, 어조에 기여함으로써 필자의 목적을 이끕니다.</p>
      <p><b>삽입 요소</b>는 설명하는 대상을 이해하는 데 필수적이지는 않지만, 문장에 끼어들어 청중의 필요에 답하거나 필자의 목적을 이끄는 추가 정보를 줍니다. 시험해 보는 방법은 곁말을 들어내도 문장이 여전히 선다는 것입니다. 그림은 Atlas를 위해 쓴 문장으로 이를 해 보인 다음, 곁말을 세 가지 방식으로 다시 끼워 넣습니다.</p>
      <ul>${M.PAREN.marks.map(m => `<li><b>${m.name}</b>: ${m.loud}</li>`).join('')}</ul>
      <p>“The new law, passed without a hearing, takes effect today”는 알려 줍니다. “The new law—passed without a hearing—takes effect today”는 비난합니다.</p>
      <p>Paine은 한 문장에 거의 모든 도구를 씁니다.</p>
      ${q("Britain, with an army to enforce her tyranny, has declared that she has a right (not only to TAX) but “to BIND us in ALL CASES WHATSOEVER,” and if being bound in that manner, is not slavery, then is there not such a thing as slavery upon earth.", PAINE)}
      <p>쉼표는 군대를 따로 떼어 놓고, 괄호는 세금을 더 작은 만행인 것처럼 따로 떼어 놓습니다. 따옴표는 “to bind us in all cases whatsoever”가 의회 자신의 표현(1766년의 선언법)임을 보여 주므로 비난이 영국 자신의 말로 이루어집니다. 대문자는 그것을 외칩니다.</p>
      <p>이탤릭체나 굵은 글씨 같은 일부 디자인 요소는 강조를 만듭니다. Thoreau는 단어 둘을 이탤릭체로 써서 의심을 부드럽게 들리게 하면서 반대 뜻을 전합니다. most men “have <i>somewhat hastily</i> concluded that it is the chief end of man here to ‘glorify God and enjoy him forever.’” 문장 끝 부호도 어조를 전합니다. “Simplicity, simplicity, simplicity!”</p>
`,
    cam: { target: [ST.paren, 1.8, 0], az: -8, el: 16, dist: 46 }, lit: 'aside', look: {}, scene: 'paren',
    fig: "들어냈다가 다시 끼워 넣은 곁말",
  },
  {
    kicker: "8.C · 문법과 표기 규칙", title: "명료함을 위한 문법과 표기 규칙", sub: "수식어, 수 일치, 지시, 병렬 형태",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions of language enable clear communication. An error is a place where the reader has to stop and guess.</p>
      <p><b>Modifiers</b>, whether words, phrases or clauses, qualify, clarify or specify information about the thing with which they are associated. To reduce ambiguity, modifiers should be placed closest to the word, phrase or clause they are meant to modify. The figure shows a sentence written for Atlas:</p>
      <ul>
        <li><b>Dangling</b>: “Rushing to class, my phone fell out of my bag.” The opening phrase attaches to the first noun after it, so the phone was rushing.</li>
        <li><b>Fixed</b>: “Rushing to class, I dropped my phone.” The person who rushed comes right after the phrase.</li>
        <li><b>Misplaced</b>: “The council only approved the park on Tuesday” could mean it did nothing else, or approved nothing else, or did so on no other day. Put <i>only</i> beside what it limits: “approved only the park.”</li>
      </ul>
      <p>The other conventions the exam tests:</p>
      <ul>
        <li><b>Subject–verb agreement</b>, across words in between: “The list of demands <i>was</i> long,” not “were” (the subject is <i>list</i>).</li>
        <li><b>Pronoun reference</b>: “When the mayor met the senator, she agreed” leaves two candidates for <i>she</i>. Name the person.</li>
        <li><b>Parallel form</b>: items in a series take the same grammatical form. “The plan saves money, cuts traffic, and it would be popular” breaks the pattern; “saves money, cuts traffic, and wins votes” keeps it.</li>
        <li><b>Sentence boundaries</b>: no fragments, no comma splices (see the page on punctuation that shows relationships).</li>
      </ul>`,
    cam: { target: [ST.modifier, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "수식어가 제 명사를 찾음",
  },
  {
    kicker: "8.A · 나만의 문체", title: "문체를 갖춘 글쓰기", sub: "논증에 맞는 단어, 비교, 문장",
    body: `
      <p class="lede">The writing skills turn the reading skills around: strategically use words, comparisons and syntax to convey a specific tone or style in an argument, and write sentences that clearly convey ideas and arguments.</p>
      <p><b>Words.</b> Choose for denotation first, then connotation, then effect on this audience. A student draft, written for Atlas, arguing for a later school start to the school board: “The board’s ridiculous schedule is torturing students.” The connotations are strong and the audience is the board: it will stop listening. “The current schedule costs students sleep they need” makes the same claim in words the board can accept. Precise words also do the arguing: “costs sleep” is a claim you can support; “torturing” is one you cannot.</p>
      <p><b>Comparisons.</b> Use one the audience already shares, and only when it carries a quality your argument needs. Comparing a first-period class to “a meeting at 3 a.m.” works for a board of adults who work days.</p>
      <p><b>Sentences.</b> Put each main idea in an independent clause. Subordinate what is background or concession (“Although later start times cost money to schedule buses, …”). Use coordination when two ideas really are equal. End sentences and paragraphs on the point you want remembered.</p>
      <p><b>In your essays.</b> When you analyze a writer’s style (Question 2, rhetorical analysis), every observation needs three parts: the choice (quoted), its effect, and how that effect serves the writer’s purpose with that audience. “Douglass shifts from warm to bitter diction at ‘But, alas!’ so that his readers watch slavery corrupt a kind woman, and see that it harms the enslaver too.” Naming a device without the purpose earns little.</p>`,
    cam: { target: [ST.precise + 1, 2.6, 0], az: 12, el: 22, dist: 52 }, lit: 'readings', look: {}, scene: 'precise',
    fig: "그것을 말해 주는 단어 고르기",
  },
  {
    kicker: "7.A · 읽기 문제", title: "문체에 관한 읽기 문제", sub: "“the shift in tone”, “the parallel structure emphasizes”",
    body: `
      <p class="lede">1부는 ${E.minutes}분 동안 문제 ${E.mcq}개로 이루어지고, 그중 ${E.reading}개는 읽기 지문 문제입니다. 문체 문제는 단어, 문장, 형태 하나를 짚어 주고 그것이 무슨 일을 하는지 묻습니다.</p>
      <p>흔한 질문 형태는 다음과 같습니다.</p>
      <ul>
        <li>“The writer’s use of the word ‘___’ (line 12) primarily serves to …”</li>
        <li>“The shift in tone in the third paragraph reflects …”</li>
        <li>“The parallel structure of lines 20–23 emphasizes …”</li>
        <li>“In context, lines 30–34 (‘…’) could be used to support which claim about the writer’s tone?”</li>
        <li>“The writer places the dependent clause at the beginning of the sentence most likely to …”</li>
      </ul>
      <p>풀이 방법입니다.</p>
      <ol>
        <li><b>그 부분을 찾아 주변 문장을 다시 읽으세요.</b> 단어의 함축과 변화의 의미는 맥락에 달려 있습니다.</li>
        <li>선택지를 보기 전에 <b>선택의 이름을 직접 붙여 보세요.</b> “warm diction turning dark”, “three parallel clauses”, “a concession first” 같은 식입니다.</li>
        <li><b>목적과 연결하세요.</b> 정답은 이 지문에서의 기능을 말합니다. 강조하고, 대조하고, 양보하고, 비난한다는 식입니다.</li>
      </ol>
      <p>오답이 만들어지는 방식입니다. 설명은 맞는데 기능이 틀린 것, 증거에 비해 너무 극단적인 어조 단어(<i>disappointed</i>인 글에 <i>furious</i>), 반만 맞은 것(변화의 앞부분은 맞고 뒷부분은 아님), 지문이 한 번도 하지 않은 주장입니다.</p>
`,
    cam: { target: [ST.shift - 0.4, 2.2, 0], az: 10, el: 20, dist: 58 }, lit: 'toneline', look: {}, scene: 'shift',
    fig: "태도가 바뀌는 곳",
  },
  {
    kicker: "8.A · 쓰기 문제", title: "문체에 관한 쓰기 문제", sub: "“which version best”, “which punctuation”",
    body: `
      <p class="lede">1부의 나머지 ${E.writing}개 문제는 번호가 매겨진 문장이 있는 학생 초고를 주고, 필자라면 어떻게 고칠지 묻습니다.</p>
      <p>흔한 질문 형태는 다음과 같습니다.</p>
      <ul>
        <li>“In sentence 4 (reproduced below), which of the following versions of the underlined text best conveys the writer’s concern … ?” 선택지 (A)는 “(as it is now)”입니다.</li>
        <li>“The writer wants to combine sentences 6 and 7. Which version best shows that the second idea is a result of the first?”</li>
        <li>“Which choice most effectively maintains the formal tone of the passage?”</li>
        <li>“The writer wants to emphasize the final example. Which punctuation …?”</li>
      </ul>
      <p>풀이 방법입니다. 그림이 각 버전을 빈자리에 넣어 보는 것과 같습니다.</p>
      <ol>
        <li><b>먼저 질문에서 목표를 읽으세요.</b> 모든 문제는 하나를 밝힙니다. 어조, 관계, 강조, 목적입니다. 그것이 유일하게 중요한 기준이며, 네 버전이 모두 문법에 맞을 수도 있습니다.</li>
        <li><b>각 버전을 목표에 대어 보세요.</b> 너무 많이 말하거나(주장을 덧붙임) 너무 적게 말하는(관계를 잃음) 버전은 잘 읽혀도 탈락합니다.</li>
        <li><b>“(as it is now)”도 후보로 두세요.</b> 이것도 실제 선택지이고, 원문이 가장 좋은 버전일 때도 있습니다.</li>
        <li><b>초고에 맞추세요.</b> 정답 버전은 필자의 청중, 문체 수준, 추론 흐름에 맞습니다.</li>
      </ol>
`,
    cam: { target: [ST.slot, 1.2, 1.4], az: -6, el: 30, dist: 44 }, lit: 'versions', look: {}, scene: 'slot',
    fig: "들어맞는 버전",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cyc = (s, k, n) => M.cycle(s, k, n).k;
export const PLATES = {
  sentence: { text: "Atlas를 위해 쓴 문장: 종속절, 쉼표, 독립절.", facts: s => [['now', M.rowStep(M.U(s, 'row'))]] },
  depclause: { text: "종속절: 주어와 동사(“the debate ended”)가 있지만 “after”가 주절에 기대게 합니다. 앞에 올 수도 뒤에 올 수도 있습니다.", facts: () => [['words', M.ROW.dep.join(' ')]] },
  word: { text: "단어 선택: 같은 행위, 두 가지 태도. “Approved”는 중립적이고 “forced through”는 비난합니다.", facts: s => [['now', M.rowU(M.U(s, 'row')).flip > 0.5 ? M.ROW.swap : M.ROW.main[M.ROW.at]]] },
  rowcomma: { text: "도입하는 종속절 뒤의 쉼표는 그 절이 끝나고 주절이 시작되는 곳을 표시합니다.", facts: s => [['shown', M.rowU(M.U(s, 'row')).comma > 0.5 ? "예: 절이 앞에 옴" : "아니요: 절이 뒤에 옴"]] },
  scale: { text: "부정에서 중립을 거쳐 긍정으로 가는 함축의 척도. 위치는 독자의 판단이고, 중요한 것은 순서입니다.", facts: () => M.SCALE.map(w => [w.w, M.feel(w.c)]) },
  denotation: { text: "사전적 의미: 다섯 단어가 모두 공유하는 사전적 뜻.", facts: () => [['meaning', M.DENOTE]] },
  cards: { text: "사전적 의미는 하나, 단어는 다섯. 각각 묘사된 사람에 대해 다른 태도를 담고 있습니다.", facts: () => [['words', M.SCALE.map(w => w.w).join(', ')]] },
  pointer: { text: "지금 저울에 오른 단어와 그 함축이 놓인 자리.", facts: s => { const w = M.SCALE[cyc(s, 'scale', M.SCALE.length)]; return [['word', w.w], ['connotation', M.feel(w.c)]]; } },
  psentence: { text: "Atlas를 위해 쓴 문장, 동사 자리가 비어 있음.", facts: () => [['frame', `${M.PRECISE.before} ___ ${M.PRECISE.after}`]] },
  verb: { text: "동사. 모호한 동사는 독자가 여러 해석 중에서 고르게 놓아두고, 정확한 동사는 독자 대신 골라 줍니다.", facts: s => { const v = M.PRECISE.verbs[cyc(s, 'precise', M.PRECISE.verbs.length)]; return [['verb', v.w], ['readings', `${v.n.length} of ${M.PRECISE.readings.length}`]]; } },
  readings: { text: "독자가 그 문장의 뜻으로 받아들일 수 있는 것.", facts: () => M.PRECISE.readings.map((r, i) => [`${i + 1}`, r]) },
  balance: { text: "어조를 재는 저울: 한쪽에 긍정적 함축, 다른 쪽에 부정적 함축. 기울기가 곧 독자가 판단하는 태도입니다.", facts: s => { const n = M.toneN(M.U(s, 'tone')); return [['weighed', `${n} of ${M.TONE_W.length}`], ['net', `${M.toneNet(n)}`]]; } },
  positive: { text: "Roosevelt의 첫 취임 연설에서 긍정적 함축을 지닌 단어: truth, boldness, endurance, revival.", facts: () => M.TONE_W.filter(t => t.v > 0).map(t => ['', t.w]) },
  negative: { text: "부정적 함축을 지닌 단어: Roosevelt가 물리치려고 이름 붙이는 것.", facts: () => M.TONE_W.filter(t => t.v < 0).map(t => ['', t.w]) },
  passage: { text: "Douglass의 Narrative 6장에 나오는 문장 7개. 각 블록의 길이는 문장의 길이와 같습니다(사이의 일부 문장은 생략).", facts: s => { const k = Math.min(M.SHIFT.length - 1, Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length)); return [['reading', `sentence ${k + 1}`], ['', M.SHIFT[k].t]]; } },
  hinge: { text: "“But, alas!”: 어조가 감탄에서 슬픔과 비난으로 바뀌는 문장.", facts: () => [['sentence', `${M.HINGE + 1} of ${M.SHIFT.length}`], ['', M.SHIFT[M.HINGE].t]] },
  toneline: { text: "독자가 듣는 어조. 선 위쪽은 따뜻하고 아래쪽은 어둡습니다. 독자의 판단을 그린 것입니다.", facts: () => [["전환 전", "감탄하는, 따뜻한"], ['after', "쓰라린, 슬퍼하는"]] },
  cmpbase: { text: "나란히 놓인 두 대상: 필자의 주제와 청중이 이미 아는 것.", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['subject', c.a], ['familiar', c.b]]; } },
  subject: { text: "주제: 필자가 청중이 다르게 보기를 바라는 것.", facts: s => [['now', C[cyc(s, 'compare', C.length)].a]] },
  image: { text: "익숙한 대상: 그 특성과 그것에 대한 청중의 감정이 건너갑니다.", facts: s => [['now', C[cyc(s, 'compare', C.length)].b]] },
  bridge: { text: "비교 자체: 직유는 like라고 하고, 은유는 is라고 하며, 유추는 관계 전체를 건네줍니다.", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['kind', c.name], ['', `“${c.text}”`], ['source', c.who]]; } },
  parallel: { text: "병렬 구조: 같은 문법 형태의 구 다섯 개, 동사 + “any” + 명사.", facts: () => M.PAR.map((g, i) => [`${i + 1}`, g.join(' ')]) },
  repeat: { text: "반복되는 단어 “any”: 다짐을 끝없게 만듭니다.", facts: () => [['times', `${M.PAR.length}`]] },
  chiasmus: { text: "순서를 뒤집은 대조(교차 대구): “your country”와 “you”가 자리를 바꿉니다.", facts: () => [['first', M.CHI.a.join(' ')], ['second', M.CHI.b.join(' ')]] },
  ground: { text: "홀로 서기: 문장이 할 수 있어야 하는 일.", facts: () => [['needs', "적어도 독립절 하나"]] },
  independent: { text: "독립절: 주어와 동사가 있고 다른 절에 기대게 하는 것이 없습니다. 그 자체로 문장이 될 수 있습니다.", facts: () => [['clause', M.CLAUSE.main.join(' ')]] },
  dependent: { text: "종속절: 주어와 동사가 있지만 “whilst”가 주절에 의존하게 만듭니다. 홀로 있으면 문장 조각입니다.", facts: s => { const p = M.clauseU(M.U(s, 'clauses')); return [['clause', M.CLAUSE.dep.join(' ')], ['now', p.drop > 0.5 && p.back < 0.5 ? "떨어져 나옴: 문장 조각" : 'attached']]; } },
  pedestals: { text: "문장에서 각 절의 무게: 등위에서는 대등하고, 종속에서는 대등하지 않습니다.", facts: s => [['now', M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].text]] },
  clausepair: { text: "Atlas를 위해 쓴 독립적인 두 생각.", facts: () => [['first', M.BAL.a], ['second', M.BAL.b]] },
  main: { text: "핵심 생각: 문장이 가장 강하게 주장하는 절. 종속에서는 독립절입니다.", facts: s => [["핵심 생각", M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].main]] },
  conj: { text: "잇는 단어: 등위 접속사는 절을 대등하게 유지하고, 종속 접속사는 서열을 매깁니다.", facts: () => [['coordinating', "for, and, nor, but, or, yet, so"], ['subordinating', "although, because, when, if, since, while"]] },
  orderline: { text: "첫 단어에서 마지막 단어까지의 문장. 끝이 강세 위치입니다.", facts: s => [['order', M.orderW(M.U(s, 'order')) < 0.5 ? 'periodic' : 'cumulative']] },
  mainclause: { text: "주절, 곧 독립절. 마지막에 오면 긴장을 푸는 것이고, 처음에 오면 뒤따르는 것의 틀이 됩니다.", facts: () => [['clause', M.ORDER.main]] },
  modifiers: { text: "수식어: 구 둘과 종속절 하나가 세부를 더합니다.", facts: () => M.ORDER.mods.map((m, i) => [`${i + 1}`, m]) },
  jbase: { text: "문장 넷, 각각 서로 다른 부호로 이어진 두 부분.", facts: () => J.map(j => [j.mark, j.who]) },
  ...Object.fromEntries(J.map(j => [j.key, { text: `${j.mark}: ${j.job}.`, facts: () => [['before', j.a], ['after', j.b], ['writer', j.who]] }])),
  host: { text: "Atlas를 위해 쓴, 곁말을 뺀 문장: 여전히 완결됨.", facts: () => [['sentence', [...M.PAREN.before, ...M.PAREN.after].join(' ')]] },
  aside: { text: "삽입 요소: 문장에 끼어드는 추가 정보. 필수는 아니지만 청중의 필요에 답하거나 목적을 이끌 수 있습니다.", facts: () => [['aside', M.PAREN.aside.join(' ')]] },
  pmarks: { text: "곁말을 따로 떼어 놓는 부호. 같은 단어, 다른 음량.", facts: s => { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return [['now', m.name], ['effect', m.loud]]; } },
  modifier: { text: "수식어: 첫머리의 구는 뒤따르는 첫 명사를 설명합니다. 설명하는 대상을 바로 뒤에 두세요.", facts: s => [['phrase', M.MOD.mod], ["붙는 대상", M.modU(M.U(s, 'modifier')).fix < 0.5 ? M.MOD.bad[0] : M.MOD.good[0]]] },
  dangling: { text: "현수 버전: 구가 휴대전화에 붙음.", facts: () => [['sentence', `Rushing to class, ${M.MOD.bad.join(' ')}.`]] },
  fixed: { text: "고친 버전: 서두르는 사람이 구 바로 뒤에 옴.", facts: () => [['sentence', `Rushing to class, ${M.MOD.good.join(' ')}.`]] },
  slotsentence: { text: "학생 초고의 문장. 밑줄 친 부분을 고칠 수 있게 비워 둠.", facts: () => [['test', "질문이 밝히는 목표"]] },
  versions: { text: "네 가지 버전. 질문이 요구하는 일을 하는 것은 하나뿐이고, 나머지는 너무 많이 말하거나 너무 적게 말합니다.", facts: s => { const i = [0, 1, 3, 2][M.slotAt(s).k]; return [['trying', `(${'ABCD'[i]})`], ['fits', i === M.SLOT.key ? 'yes' : 'no']]; } },
};
