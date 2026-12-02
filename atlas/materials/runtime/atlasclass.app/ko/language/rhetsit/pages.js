// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Steps and counts come from model.js. Every quotation is verbatim from the public-domain text fetched
// from the URL in the comment beside it; drafts and examples marked as written for Atlas are ours.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off from the text, with its source
const q = (t, who) => `<blockquote style="margin: 14px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></blockquote>`;
// an Atlas-written example, set off the same way but marked as ours
const ex = (t, who = "Atlas를 위해 씀") => q(t, who);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.COMPONENTS, CX = M.CONTEXTS;

export const PAGES = [
  {
    kicker: "1장", title: "수사적 상황", sub: "글쓴이, 청중, exigence(계기), 목적",
    body: `
      <p class="lede">No one writes into a vacuum. Something happens, someone decides to answer it, and they shape what they say for the particular people who will read or hear it.</p>
      <p>The figure is that idea as a paper diorama. A red spark, the <b>exigence</b>, sets it off. The <b>writer</b> at the desk produces a <b>message</b>, a sheet that travels toward a ring, the <b>purpose</b>, and on to an <b>audience</b> of pawns, who turn to face it. All of it stands on a floor: the <b>context</b>, the time, place and occasion.</p>
      <p>AP English Language calls this whole arrangement the <b>rhetorical situation</b>, and the course is built on one enduring understanding about it: individuals write within a particular situation and make strategic writing choices based on that situation.</p>
      <p>This chapter takes each component apart, then turns to the two things the exam asks you to do with them. As a reader, you identify the situation and explain how an argument shows an understanding of its audience’s beliefs, values or needs. As a writer, you write introductions and conclusions that fit the situation and make choices that show you understand your own audience.</p>
      <p>On the exam, rhetorical situation reading and writing questions are each 11–14% of the multiple-choice section, and both the rhetorical analysis and the argument essay ask you to demonstrate an understanding of the rhetorical situation.</p>`,
    cam: { target: [ST.stage, 2.4, 0], az: -8, el: 14, dist: 46 }, lit: 'message', look: {}, scene: 'stage',
    fig: "수사적 상황",
  },
  {
    kicker: "1.A · 여섯 가지 구성 요소", title: "수사적 상황", sub: "exigence(계기), 글쓴이, 메시지, 목적, 청중, 맥락",
    body: `
      <p class="lede">텍스트의 수사적 상황은 여섯 가지, 곧 exigence(계기), 목적, 청중, 글쓴이, 맥락, 메시지를 통틀어 가리킵니다.</p>
      ${tbl(['component', 'ask'], C.map(c => [`<b>${c.name}</b>`, c.q]))}
      <p>실제 사례를 하나 봅시다. 남북전쟁이 시작되고 열여섯 달이 지난 1862년 8월, <i>New York Tribune</i>의 편집자 호러스 그릴리는 링컨 대통령에게 노예제에 맞서 행동하라고 요구하는 공개 서한을 실었습니다. 링컨은 공개적으로 답했습니다.</p>
      ${q("I have just read yours of the 19th instant, addressed to myself through the “New York Tribune.” … As to the policy I “seem to be pursuing,” as you say, I have not meant to leave any one in doubt. I would save the Union. I would save it in the shortest way under the Constitution.", "Abraham Lincoln, letter to Horace Greeley, August 22, 1862")}
      ${tbl(['', "이 편지에서"], [['exigence', "그릴리가 불분명한 정책을 비판한 공개 서한"], ['writer', "오랜 친구이자 비판자에게 글을 쓰는 대통령"], ['message', "그의 유일한 목표는 연방을 지키는 것"], ['purpose', "자기 정책에 대한 의심을 공개적으로 끝내기 위해"], ['audience', "그릴리, 그리고 지켜보는 신문 독자들"], ['context', "1862년 8월, 전황이 좋지 않던 때. 지면을 통한 답신"]])}
      <p>구성 요소들은 서로 의존합니다. 그릴리가 신문을 <i>통해</i> 썼기 때문에 링컨의 진짜 청중은 대중이기도 했고, 대중이라는 청중이 대통령이 할 수 있는 말을 좌우했습니다. 이것이 “strategic writing choices based on that situation”의 뜻입니다.</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt (Speeches & Letters of Abraham Lincoln, 1832-1865)
    cam: { target: [ST.stage, 2.2, 0], az: 10, el: 18, dist: 44 }, lit: 'audience', look: {}, scene: 'stage',
    fig: "여섯 가지 구성 요소, 하나의 상황",
  },
  {
    kicker: "1.A · exigence(계기)", title: "Exigence(계기)", sub: "텍스트를 쓰게 하는 것",
    body: `
      <p class="lede"><b>exigence(계기)</b>는 수사적 상황의 일부로, 글쓴이에게 영감을 주고, 자극하고, 일으키거나 텍스트를 쓰도록 이끄는 것입니다.</p>
      <p>대개 구체적입니다. 사건, 위기, 결정, 다른 텍스트, 발언 요청 같은 것들입니다. 그림에서는 사건이 고리를 퍼뜨립니다. 고리는 모든 사람에게 닿지만 응답하는 사람은 글쓴이뿐이고, 책상에서 텍스트가 솟아오릅니다.</p>
      <p>1917년 4월 2일, 우드로 윌슨은 의회 특별 회기에서 한 연설을 자신의 exigence를 밝히며 시작했습니다.</p>
      ${q("I have called the Congress into extraordinary session because there are serious, very serious, choices of policy to be made, and made immediately, which it was neither right nor constitutionally permissible that I should assume the responsibility of making. On the 3rd of February last, I officially laid before you the extraordinary announcement of the Imperial German government that on and after the 1st day of February it was its purpose to put aside all restraints of law or of humanity and use its submarines to sink every vessel that sought to approach either the ports of Great Britain and Ireland or the western coasts of Europe …", "Woodrow Wilson, address to Congress, April 2, 1917")}
      <p>이 exigence는 독일의 무제한 잠수함전, 그리고 그것이 강요한 결정입니다. 이는 주제(독일과의 전쟁)나 목적(의회에 선전포고를 요청하는 것)과 같지 않습니다.</p>
      <ul>
        <li><b>Exigence</b>는 <i>왜 지금인가?</i>에 답합니다. 텍스트보다 앞서 있습니다.</li>
        <li><b>목적</b>은 <i>무엇을 위해서인가?</i>에 답합니다. 텍스트가 이루고자 하는 바입니다.</li>
        <li><b>맥락</b>은 <i>언제, 어디서, 어떤 자리에서인가?</i>에 답합니다. 텍스트를 둘러쌉니다.</li>
      </ul>
      <p>시험의 exigence 문제에는 흔히 그 시대에는 맞지만 <i>이</i> 텍스트를 쓰게 한 것은 아닌 오답 선택지가 있습니다. 글쓴이가 반응하는 원인을 찾으세요. 머리말이나 첫 줄에 밝혀져 있는 경우가 많습니다.</p>`,
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.spark - 1.5, 1.4, 0], az: -10, el: 26, dist: 42 }, lit: 'event', look: {}, scene: 'spark',
    fig: "답을 요구하는 사건",
  },
  {
    kicker: "1.A · 목적과 메시지", title: "목적과 메시지", sub: "글쓴이가 이루고자 하는 바, 그리고 텍스트가 말하는 것",
    body: `
      <p class="lede">텍스트의 <b>목적</b>은 글쓴이가 그것으로 이루고자 하는 바입니다. 한 텍스트에 목적이 둘 이상일 수도 있습니다. <b>메시지</b>는 텍스트가 전달하는 중심 생각입니다.</p>
      <p>목적은 동사로 진술하세요. 알리다, 설명하다, 설득하다, 반박하다, 옹호하다, 결집하다, 위로하다, 청중을 행동하게 하다. 그림은 하나의 메시지를 세 개의 고리를 향해 겨냥합니다. 닿은 고리는 계속 켜져 있는데, 하나의 텍스트가 여러 가지를 할 수 있기 때문입니다.</p>
      <p>링컨이 그릴리에게 쓴 답신은 메시지를 한 문장으로 말합니다.</p>
      ${q("My paramount object in this struggle is to save the Union, and not either to save or to destroy slavery. If I could save the Union without freeing any slave, I would do it; if I could save it by freeing all the slaves, I would do it; and if I could save it by freeing some and leaving others alone, I would also do that.", "Abraham Lincoln, letter to Horace Greeley, August 22, 1862")}
      <p>그리고 공적인 목적과 개인적인 목적, 두 가지 목적을 밝히며 끝납니다.</p>
      ${q("I have here stated my purpose according to my views of official duty, and I intend no modification of my oft-expressed personal wish that all men everywhere could be free.", "같은 편지")}
      <p>맥락을 읽으면 층이 드러납니다. 링컨은 그해 7월 이미 노예 해방 선언 초안을 내각에 읽어 준 상태였고, 이 편지 한 달 뒤인 9월에 예비 선언을 발표했습니다. 하나의 목적은 그릴리에게 답하는 것이었습니다. 또 하나는, 많은 역사가의 주장에 따르면, 대중을 준비시키는 것이었습니다. 노예를 해방하는 것이 연방을 지키는 길이라면, 그는 방금 그렇게 하겠다고 말한 셈입니다.</p>
      <p>시험에서 좋은 목적 진술은 행동, 청중, 효과를 밝힙니다. “to talk about banks”가 아니라 “to reassure anxious depositors that reopened banks are safe”처럼요.</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt
    cam: { target: [ST.aim, 1.6, 0], az: -12, el: 16, dist: 42 }, lit: 'aims', look: {}, scene: 'aim',
    fig: "하나의 메시지, 하나 이상의 목표",
  },
  {
    kicker: "1.A · 청중", title: "방청객", sub: "공유하는 믿음, 가치, 필요, 배경과 개인의 믿음, 가치, 필요, 배경",
    body: `
      <p class="lede">텍스트의 <b>청중</b>은 공유하는 믿음, 가치, 필요, 배경과 함께 개인적인 믿음, 가치, 필요, 배경도 지닙니다.</p>
      <p>그림은 말마다 그가 중시하는 것을 나타내는 배지를 달아 줍니다. 일부 배지는 방 안 모두가 공유하고(파란색), 다른 일부는 한 사람이나 한 집단에게만 속합니다(회색). 글쓴이는 공유하는 배지를 믿고 쓸 수 있으며, 나머지는 다뤄야 합니다.</p>
      <p>존 F. 케네디의 취임 연설(1961년 1월 20일)은 청중이 어마어마했고, 그는 그 청중을 집단별로 소리 내어 나누었습니다.</p>
      ${q("To those old allies whose cultural and spiritual origins we share, we pledge the loyalty of faithful friends. … To those new states whom we welcome to the ranks of the free, we pledge our word that one form of colonial control shall not have passed away merely to be replaced by a far more iron tyranny. … Finally, to those nations who would make themselves our adversary, we offer not a pledge but a request: that both sides begin anew the quest for peace …", "John F. Kennedy, inaugural address, January 20, 1961")}
      <p>각 집단은 필요한 것을 받습니다. 동맹국에는 충성, 새로 독립한 나라들에는 새로운 “tyranny”에 맞서는 약속, 적대국에는 서약이 아닌 요청입니다. 그 밑에는 모두가 공유한다고 가정된 것, 곧 핵 시대에서 살아남고자 하는 바람이 흐릅니다.</p>
      <ul>
        <li><b>의도된 청중</b>은 글쓴이가 말을 건네거나 염두에 두는 대상입니다. 텍스트에는 주된 청중과 곁에서 듣는 다른 청중이 있을 수 있습니다.</li>
        <li>머리말에 나오는 청중(“delivered to the graduating class of a women’s college”)은 근거입니다. 대명사도 마찬가지입니다. <i>we</i>, <i>you</i>, “my fellow citizens.”</li>
        <li>이 청중이 이미 무엇을 믿고, 무엇을 중시하고, 무엇을 필요로 하며, 그 주제에 어떤 배경을 가지고 오는지 물어보세요.</li>
      </ul>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    cam: { target: [ST.crowd, 0.8, 0.6], az: -6, el: 22, dist: 35 }, lit: 'values', look: { appeal: 0 }, scene: 'crowd',
    fig: "청중과 그들의 가치",
  },
  {
    kicker: "1.A · 맥락", title: "맥락", sub: "시간, 장소, 때와 상황",
    body: `
      <p class="lede">글쓴이는 시간, 장소, 때와 상황을 포함하는 특정한 <b>맥락</b> 안에서 텍스트를 만듭니다.</p>
      ${tbl(['', 'time', 'place', 'occasion'], CX.map(c => [c.who, c.time, c.place, c.occasion]))}
      <p>그림은 하나의 메시지를 그 세 가지 맥락에 걸쳐 나르며, 맥락마다 모양이 바뀝니다. 같은 대통령이 여드레 간격으로 다르게 들립니다. 대공황의 한복판에 취임한 프랭클린 루스벨트는 의사당에서 의식을 향해 말했습니다.</p>
      ${q("This is a day of national consecration. And I am certain that on this day my fellow Americans expect that on my induction into the Presidency I will address them with a candor and a decision which the present situation of our people impels.", "Franklin D. Roosevelt, first inaugural address, March 4, 1933")}
      <p>나라의 모든 은행을 닫은 뒤에는 라디오로 집에 있는 가족들에게 말했습니다.</p>
      ${q("First of all let me state the simple fact that when you deposit money in a bank the bank does not put the money into a safe deposit vault.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>때와 상황은 기대를 정합니다. 취임식에는 엄숙하고 국가적인 언어(“consecration”)가, 걱정하는 예금자들에게 하는 라디오 담화에는 쉬운 설명(“the simple fact”)이 어울립니다. 텍스트의 종류마다 <b>관습</b>도 있습니다. 편지에는 인사말이 있고, 연설은 청중에게 직접 말을 걸 수 있으며, 사설은 어느 한쪽 편을 듭니다. 맥락에는 그 당시 일어나던 일, 곧 예금 인출 사태, 전쟁, 텍스트가 뛰어드는 논쟁도 포함됩니다.</p>`,
    // inaugural: https://millercenter.org/the-presidency/presidential-speeches/march-4-1933-first-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.context, 0.4, 0], az: -4, el: 24, dist: 41 }, lit: 'now', look: {}, scene: 'context',
    fig: "같은 종류의 메시지, 세 가지 맥락",
  },
  {
    kicker: "1.A · 글쓴이", title: "글쓴이", sub: "입장, 관계, 신뢰성",
    body: `
      <p class="lede"><b>글쓴이</b>는 텍스트를 만드는 사람이며, 글쓴이의 입장(역할, 경험, 청중과의 관계)이 청중이 그것을 어떻게 듣는지를 좌우합니다.</p>
      <p>글쓴이의 문장 구조와 어휘 선택은 청중이 글쓴이를 어떻게 인식하는지에 영향을 주고, 청중이 논증을 얼마나 받아들이는지에도 영향을 줄 수 있습니다. 그림에서 글쓴이는 위상의 블록 위에 서 있고, 청중의 신뢰는 오른쪽의 막대입니다. 편향된 낱말이 떨어지면 맨 위 블록이 비뚤어집니다.</p>
      <p>드와이트 아이젠하워는 고별 연설을 자신의 위상으로 시작했습니다.</p>
      ${q("Three days from now, after half a century in the service of our country, I shall lay down the responsibilities of office as, in traditional and solemn ceremony, the authority of the Presidency is vested in my successor.", "Dwight D. Eisenhower, 고별 연설, January 17, 1961")}
      <p>그 위상이 연설의 요점입니다. 유럽 연합군 상륙을 지휘했던 장군이 “the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex”에 대해 경고했습니다. 군을 비판하는 사람이 했다면 예상된 일이었겠지만, 그의 입에서 나온 것은 뉴스였습니다. 그는 끝부분에서 다시 그것에 기댑니다. “As one who has witnessed the horror and the lingering sadness of war …”</p>
      <ul>
        <li><b>신뢰성</b>은 이 청중이 이 주제에 대해 이 글쓴이를 얼마나 믿는가입니다. 경험, 직위나 전문성, 공유하는 가치, 또는 상대편에 대한 공정함에서 생길 수 있습니다.</li>
        <li>낱말 선택은 글쓴이의 <b>편향</b>을 반영할 수 있고 특정 청중에게서의 신뢰성에 영향을 줄 수 있습니다. 비웃는 이름표는 동의하는 독자를 기쁘게 하면서 글쓴이에게 필요한 독자를 잃을 수 있습니다.</li>
        <li>글쓴이와 텍스트의 목소리는 다를 수 있습니다. 풍자 작가는 자신이 경멸하는 화자로 글을 쓸 수 있습니다(읽기 문제 페이지 참조).</li>
      </ul>`,
    // Eisenhower: https://millercenter.org/the-presidency/presidential-speeches/january-17-1961-farewell-address
    cam: { target: [ST.writer + 1.2, 1.6, 0], az: -10, el: 14, dist: 35 }, lit: 'standing', look: {}, scene: 'writer',
    fig: "위상, 그리고 낱말 하나가 그것에 미치는 영향",
  },
  {
    kicker: "1.B · 믿음, 가치, 필요", title: "청중의 가치를 향해 쓰기", sub: "논증이 청중을 이해하고 있음을 보여 주는 방식",
    body: `
      <p class="lede">Writers’ perceptions of an audience’s values, beliefs, needs and background guide the choices they make. To achieve a purpose, writers make choices in an attempt to relate to an intended audience’s emotions and values.</p>
      <p>The figure passes a message across the room carrying one value (blue). Those who hold it turn toward it; the rest turn away. The exam asks you to explain how an argument does that: which belief, value or need it reaches for, and with what choice.</p>
      <p>In 1792 Mary Wollstonecraft dedicated <i>A Vindication of the Rights of Woman</i> to Talleyrand, a French statesman whose recent report on national education gave girls far less schooling than boys:</p>
      ${q("Having read with great pleasure a pamphlet, which you have lately published, on National Education, I dedicate this volume to you, the first dedication that I have ever written, to induce you to read it with attention; and, because I think that you will understand me, which I do not suppose many pert witlings will, who may ridicule the arguments they are unable to answer.", "Mary Wollstonecraft, dedication of A Vindication of the Rights of Woman, 1792")}
      <p>She appeals to what he values: his own pamphlet, his reason, his place above “pert witlings.” Later she asks him to “weigh” her argument and insists “I plead for my sex, not for myself,” answering the suspicion that she writes from self-interest.</p>
      <p>Arguments seek to persuade or motivate action through <b>appeals</b>, the modes of persuasion:</p>
      <ul>
        <li>to the audience’s trust in the writer (<b>ethos</b>): her disinterested motive;</li>
        <li>to its reason (<b>logos</b>): his own principles of education, carried to their end;</li>
        <li>to its emotions and values (<b>pathos</b>): “the firm tone of humanity.”</li>
      </ul>
      <p>On the exam, a good answer connects a choice to the audience: not “she uses flattery,” but “she praises his pamphlet so that rejecting her argument would mean rejecting his own principles.”</p>`,
    // Wollstonecraft: https://www.gutenberg.org/cache/epub/3420/pg3420.txt
    cam: { target: [ST.crowd, 0.8, 1.0], az: 8, el: 18, dist: 35 }, lit: 'appeal', look: { appeal: 1 }, scene: 'crowd',
    fig: "호소가 가치를 만나다",
  },
  {
    kicker: "1.B · 비교와 낱말 선택", title: "비교, 어휘 선택, 편향", sub: "청중과 이어지거나, 청중을 잃거나",
    body: `
      <p class="lede">글쓴이는 청중과 이어지려는 시도로 <b>비교</b>(직유, 은유, 유비, 일화)를 할 수 있습니다. 효과적인 비교는 글쓴이의 목적을 앞으로 나아가게 하려면 청중이 공유하고 이해해야 합니다.</p>
      <p>그림은 비교를 글쓴이에서 청중으로 놓는 판자처럼 보여 줍니다. 청중 쪽에 기댈 것이 없으면 판자는 떨어지고, 공유하는 경험(파란 교각) 위에서는 버티며 메시지가 건너갑니다.</p>
      <p>루스벨트의 노변담화는 모든 청취자가 가진 이미지로 은행 공황을 끝냈습니다.</p>
      ${q("I can assure you that it is safer to keep your money in a reopened bank than under the mattress.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>누구나 매트리스를 알았습니다. 채권 시장에 빗댄 비교는 사실이었겠지만 대부분에게는 쓸모가 없었을 것입니다. 1895년 부커 T. 워싱턴은 애틀랜타 박람회 연설을 청중이 눈에 그려 볼 수 있는 일화 위에 세웠습니다.</p>
      ${q("A ship lost at sea for many days suddenly sighted a friendly vessel. From the mast of the unfortunate vessel was seen a signal, “Water, water; we die of thirst!” The answer from the friendly vessel at once came back, “Cast down your bucket where you are.”", "Booker T. Washington, address at the Atlanta Exposition, September 18, 1895")}
      <p>낱말 선택도 마찬가지로 작동합니다. 글쓴이의 어휘와 문장 구조 선택은 청중이 글쓴이를 어떻게 인식하는지에 영향을 주고, 낱말 선택은 편향을 반영하며 특정 청중에게서의 신뢰성에 영향을 줄 수 있습니다. 루스벨트는 공황으로 인한 인출을 “hoarding”이라고 부르고 그것이 “an exceedingly unfashionable pastime”이 되었다고 말합니다. 청취자를 모욕하지 않으면서 그 행동을 부끄럽게 만드는, 가볍고 약간 조롱 섞인 표현입니다.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Washington: https://www.gutenberg.org/cache/epub/2376/pg2376.txt (Up From Slavery, chapter XIV)
    cam: { target: [ST.bridge, 1.8, 0], az: -10, el: 14, dist: 40 }, lit: 'plank', look: {}, scene: 'bridge',
    fig: "비교에는 교각이 필요하다",
  },
  {
    kicker: "1.B · 하나의 메시지, 두 청중", title: "하나의 메시지, 두 청중", sub: "독자를 위해 고른 근거, 구성, 언어",
    body: `
      <p class="lede">Because audiences are unique and dynamic, writers must consider the perspectives, contexts and needs of the intended audience when making choices of evidence, organization and language.</p>
      <p>Roosevelt named his two audiences in his first sentence, and chose the larger one:</p>
      ${q("I want to talk for a few minutes with the people of the United States about banking—with the comparatively few who understand the mechanics of banking but more particularly with the overwhelming majority who use banks for the making of deposits and the drawing of checks.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>The figure splits one claim (red) into two versions and sends each to its room. Here is one claim written for Atlas twice:</p>
      ${ex("Our district should start high school at 8:30 instead of 7:25. Pushing the first bell back an hour would cost about $40,000 a year in bus contracts; the attendance and grade gains in districts that made the change suggest the cost would be repaid.", "교육위원회를 위한 글(Atlas를 위해 씀)")}
      ${ex("What if first period started after the sun came up? An 8:30 start means an extra hour of sleep on school nights, and that hour would show up in how you feel, and in your grades, by spring.", "학생들을 위한 글(Atlas를 위해 씀)")}
      ${tbl(['', "교육위원회", 'students'], [['evidence', "비용, 다른 학군의 결과", "자신의 수면과 아침"], ['organization', "주장을 먼저, 그다음 비용과 보상", "질문을 먼저, 그다음 변화"], ['language', "격식체, 3인칭", "직접적, 2인칭"]])}
      <p>The claim never changes; everything around it does. Showing that you see why (what each audience needs to be persuaded) is the core of the skill, as a reader and as a writer.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.two, 1.2, 0], az: -4, el: 16, dist: 41 }, lit: 'versions', look: {}, scene: 'two',
    fig: "하나의 주장, 두 가지 버전",
  },
  {
    kicker: "1.A · 읽기 문제", title: "상황에 관한 읽기 문제", sub: "시험이 글쓴이, 청중, exigence, 목적을 묻는 방식",
    body: `
      <p class="lede">모든 읽기 세트는 머리말(headnote)로 시작합니다. “The following passage is excerpted from …”. 여기에는 글쓴이, 날짜, 그리고 흔히 청중과 때와 상황이 나옵니다. 지문의 일부로 읽으세요.</p>
      <p>상황에 관한 문제는 몇 가지 고정된 형태를 띱니다.</p>
      <ul>
        <li>Which of the following best describes the writer’s <b>exigence</b>?</li>
        <li>The writer’s <b>primary purpose</b> in the passage is to …</li>
        <li>The <b>audience</b> of the passage is most likely …</li>
        <li>The writer refers to X most likely in order to … (청중으로 설명되는 선택)</li>
        <li>The writer’s attitude toward the audience is best described as …</li>
      </ul>
      <p>정답은 지문 <i>전체</i>에 들어맞습니다. 오답은 익숙한 방식으로 어긋납니다. 너무 좁거나(한 문단에만 맞음), 너무 넓거나(어떤 글에도 맞음), 맞는 말이지만 이 글을 쓰게 한 것이 아니거나, 청중이 틀렸거나, 지문이 전혀 뒷받침하지 않는 극단적인 낱말을 씁니다.</p>
      <p>목소리가 글쓴이의 것이 아닐 때 목적 문제가 가장 어렵습니다. 조너선 스위프트의 <i>A Modest Proposal</i>(1729)은 진지한 개혁가의 목소리로 시작합니다.</p>
      ${q("It is a melancholy object to those, who walk through this great town, or travel in the country, when they see the streets, the roads, and cabbin-doors crowded with beggars of the female sex, followed by three, four, or six children, all in rags, and importuning every passenger for an alms.", "Jonathan Swift, A Modest Proposal, 1729")}
      <p>화자의 목적은 가난한 이들이 자기 아기를 식량으로 팔자고 제안하는 것입니다. 스위프트의 목적은 그 반대입니다. 권력자들이 이미 아일랜드의 빈민을 어떻게 대하는지 독자가 깨닫도록 충격을 주는 것입니다. 문제가 글쓴이의 목적을 물으면 그것은 스위프트의 목적을 뜻합니다.</p>`,
    // Swift: https://www.gutenberg.org/cache/epub/1080/pg1080.txt
    cam: { target: [ST.stage + 0.5, 2.4, 0], az: -18, el: 10, dist: 46 }, lit: 'purpose', look: {}, scene: 'stage',
    fig: "모든 지문에 던질 여섯 가지 질문",
  },
  {
    kicker: "2.A · 서론", title: "서론 쓰기", sub: "방향 잡기, 끌어들이기, 초점 맞추기",
    body: `
      <p class="lede">논증의 <b>서론</b>은 논증의 주제나 글쓴이를 청중에게 소개합니다. 서론은 논증의 논지를 제시할 수도 있습니다.</p>
      <p>서론은 인용, 흥미로운 진술, 일화, 질문, 통계, 자료, 맥락화된 정보, 또는 시나리오를 제시하여 청중의 방향을 잡아 주거나(orient), 끌어들이거나(engage), 초점을 맞출(focus) 수 있습니다. 그림에서 독자는 서론에 올라서서 세 계단(방향 잡기, 끌어들이기, 초점 맞추기)과 논지를 지나고 나서야 본론이 시작됩니다.</p>
      <p>헨리 데이비드 소로는 “Civil Disobedience”(1849)를 인용으로 시작한 다음, 그 인용을 원래 말한 이들이 의도한 것보다 더 밀고 나갑니다.</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” …", "Henry David Thoreau, Civil Disobedience, 1849")}
      <p>익숙한 좌우명은 그것을 아는 독자의 방향을 잡아 주고, 반전(“not at all”)은 그들을 끌어들이며, 서두의 나머지는 당면한 사안인 멕시코 전쟁에 초점을 맞춥니다.</p>
      <p>시험에서 에세이 서론은 짧습니다. 주제를 자리매김하고 옹호할 수 있는 논지로 끝나는 두세 문장에서 네 문장입니다. 수사 분석에서는 텍스트를 자리매김합니다.</p>
      ${ex("Days after ordering every bank in the country closed, Franklin Roosevelt went on the radio to explain why it was safe to put money back. Speaking to “the overwhelming majority who use banks” rather than to bankers, he trades financial terms for plain facts and household images, so that by the end the panic itself, not the banks, seems the thing to fear.", "학생이 쓴 서론(Atlas를 위해 씀)")}
      <p>어떤 에세이에든 시작이 될 수 있는 도입(“Throughout history, people have …”)은 피하세요. 이 청중에게 먼저 필요한 것이 배경인지, 관심을 가질 이유인지, 아니면 주장 자체인지, 그리고 논지가 처음에 나오는 편이 나은지 끝까지 아껴 두는 편이 나은지 물어보세요.</p>`,
    // Thoreau: https://www.gutenberg.org/cache/epub/71/pg71.txt
    cam: { target: [ST.frame - 3, 1.0, 0], az: -16, el: 18, dist: 32 }, lit: 'intro', look: {}, scene: 'frame',
    fig: "이끌려 들어감: 방향 잡기, 끌어들이기, 초점 맞추기",
  },
  {
    kicker: "2.A · 결론", title: "결론 쓰기", sub: "통일된 마무리",
    body: `
      <p class="lede">논증의 <b>결론</b>은 논증을 통일된 끝으로 이끕니다. 결론은 논증의 논지를 제시할 수도 있습니다.</p>
      <p>결론은 더 넓은 맥락에서 논증의 의의를 설명하거나, 연결을 짓거나, 청중에게 행동을 촉구하거나, 행동이나 태도의 변화를 제안하거나, 해결책을 제안하거나, 설득력 있는 이미지를 청중에게 남기거나, 함의를 설명하거나, 논증을 요약하거나, 서론과 연결함으로써 청중을 끌어들이거나 초점을 맞출 수 있습니다. 그림에서 독자가 도착하면 호가 끝을 처음에 다시 이어 주고, 화살표가 에세이 너머를 가리킵니다.</p>
      <p>그 목록에서 고른 세 가지 선택으로 이루어진 세 가지 마무리입니다.</p>
      ${q("And so, my fellow Americans: ask not what your country can do for you—ask what you can do for your country.", "존 F. 케네디, 취임 연설, 1961년: 행동 촉구")}
      ${q("It is your problem no less than it is mine. Together we cannot fail.", "프랭클린 D. 루스벨트, 노변담화, 1933년: 태도의 변화, 함께하는")}
      ${q("To such a task we can dedicate our lives and our fortunes, everything that we are and everything that we have, with the pride of those who know that the day has come when America is privileged to spend her blood and her might for the principles that gave her birth and happiness and the peace which she has treasured. God helping her, she can do no other.", "우드로 윌슨, 전쟁 메시지, 1917년: 가장 큰 맥락에서의 의의")}
      <p>시험에서 논지를 되풀이할 뿐인 결론은 추가 점수를 받지 못합니다. 논증을 더 넓은 맥락에 놓아 함의나 한계를 설명하는 결론은, 논증 루브릭의 C행이 정교함을 보여 주는 방법으로 꼽는 것 중 하나입니다. 수업 시작 시간 에세이의 결론은 서론에 나온 어두운 7:25의 버스 정류장으로 돌아가되, 이번에는 해 뜰 무렵으로 끝낼 수 있습니다.</p>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.frame + 1, 1.6, 0], az: 12, el: 18, dist: 38 }, lit: 'outro', look: {}, scene: 'frame',
    fig: "이끌려 나오고, 다시 처음으로",
  },
  {
    kicker: "2.B · 청중을 위해 쓰기", title: "청중을 이해하고 있음을 보여 주기", sub: "공통 기반, 반론, 문체 수준",
    body: `
      <p class="lede">Now turn it around: you are the writer, and your choices must show that you understand your audience’s beliefs, values or needs.</p>
      <p>Before you write, ask: who is the audience, what do they already know, what do they value, what will make them doubt me, and how do I want them to see me? The figure shows three answers at work.</p>
      <ul>
        <li><b>Common ground.</b> Start from a value you share with skeptics (the blue floor under both sides): “We all want students to be safe on the way to school.” A reader who agrees with your premise is halfway to your claim.</li>
        <li><b>Anticipate objections.</b> Name the strongest reason a reader might reject you, and answer it before they raise it (the blue blocks stopping the red arrows). A <b>concession</b> grants what is true in it; a <b>rebuttal</b> shows why it does not decide the question.</li>
        <li><b>Register and diction.</b> Choose a level of formality and words that build credibility with this reader. Avoid slang where it would undercut a serious point; don’t define terms the audience already uses, and do define ones it doesn’t.</li>
        <li><b>Evidence they trust.</b> Budget figures for a board, a teacher’s observation for parents, an experience students recognize for students.</li>
      </ul>
      ${ex("Some parents worry that a later start would push sports and jobs into the evening. That cost is real: practices would end about an hour later. But the districts that changed kept their athletic seasons by moving practices, not canceling them, and an athlete who sleeps eight hours plays better than one who sleeps six.", "예상하고, 인정하고, 답한 반론 (Atlas에서 작성)")}
      <p>On the argument and synthesis essays, this is also how you show complexity: an essay that sees what a thoughtful opponent would say and answers it reads as an argument made to real people.</p>`,
    cam: { target: [ST.objection, 1.2, 0], az: -12, el: 18, dist: 34 }, lit: 'answer', look: {}, scene: 'objection',
    fig: "반론은 닿기 전에 답하기",
  },
  {
    kicker: "2.B · 쓰기 문제", title: "상황에 관한 쓰기 문제", sub: "이 목적과 이 청중에 가장 알맞은 선택지는 무엇인가",
    body: `
      <p class="lede">쓰기 문제는 번호가 매겨진 문장으로 된 초고를 주고 고쳐 쓰라고 합니다. 상황 문제는 모두 한 가지를 묻습니다. 이 청중에게 필자가 원하는 일을 해내는 선택지는 무엇인가?</p>
      <p>문제의 질문에는 목표가 드러나 있습니다. 대표적인 형태는 다음과 같습니다.</p>
      <ul>
        <li>Which of the following sentences, if placed before sentence 1, would both capture the audience’s interest and provide the most effective introduction to the topic?</li>
        <li>The writer wants to appeal to an audience of [parents, city officials, scientists]. Which version of sentence 4 best achieves this purpose?</li>
        <li>Which choice most effectively concludes the paragraph by emphasizing the significance of the argument?</li>
        <li>The writer wants to address a likely objection from readers who … Which sentence best accomplishes this goal?</li>
      </ul>
      <p>이렇게 풀어 보세요. 첫째, 질문에서 목표에 밑줄을 긋습니다. 청중과 해야 할 일입니다. 둘째, 빈칸 주변의 문장을 읽습니다. 셋째, 각 선택지를 목표의 <i>두</i> 부분에 모두 대어 봅니다. 그림에서는 문장 네 개가 빈칸에 들어가 보지만 맞는 것은 하나뿐입니다. 오답 선택지는 대개 좋은 문장이지만 엉뚱한 일을 합니다. 흥미롭지만 주제에서 벗어나 있거나, 정확하지만 딱딱하거나, 다른 청중에게나 설득력이 있거나, 질문이 의의를 요구하는데 내용을 되풀이하는 식입니다.</p>
      ${ex("(1) Our city spends $2.1 million a year cleaning up litter. (2) A ten-cent deposit on bottles and cans would cut that cost. (3) Michigan, which pays a ten-cent deposit, has one of the highest container return rates in the country. (4) ______", "학생의 초고 (Atlas에서 작성)")}
      <p>필자가 예산을 걱정하는 시의회 의원들에게 호소하며 글을 끝내고 싶다면, 가장 알맞은 문장 4는 공원의 아름다움이 아무리 사실이라 해도 그쪽으로 돌아가지 않고 도시의 돈으로 돌아갑니다(“every container returned is one the city does not pay to pick up”).</p>
`,
    cam: { target: [ST.fit, 0.4, 0.6], az: -6, el: 26, dist: 30 }, lit: 'cands', look: {}, scene: 'fit',
    fig: "선택지 넷, 빈칸 하나",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const comp = k => C.find(c => c.key === k);
const plate = k => ({ text: `${comp(k).name}: ${comp(k).text}.`, facts: () => [['ask', comp(k).q]] });
export const PLATES = {
  exigence: plate('exigence'), writer: plate('writer'), message: plate('message'), purpose: plate('purpose'), audience: plate('audience'), context: plate('context'),
  world: { text: "필자를 둘러싼 세계. 누구에게나 사건이 일어나는 곳입니다.", facts: () => [["그림에서", "고리가 퍼져 나가는 바닥"]] },
  event: { text: "계기(exigence): 필자가 글을 쓰도록 영감을 주고, 자극하고, 불러일으키고, 재촉하는 것.", facts: () => [['examples', "사건, 위기, 결정, 다른 글, 초대"], ['asks', "왜 지금인가?"]] },
  writer2: { text: "필자. 계기에 글로 답하는 사람입니다.", facts: () => [["그림에서", "고리가 닿으면 종이가 솟아오릅니다"]] },
  text: { text: "글. 필자가 계기에 대한 응답으로 만들어 내는 것입니다.", facts: s => [['now', M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "아직 글을 쓰도록 이끌리지 않음" : "쓰는 중"]] },
  others: { text: "구경하는 사람들. 같은 사건이 그들에게도 닿지만 그들은 답하지 않습니다. 계기는 사건만이 아니라 상황에 속합니다.", facts: () => [['bystanders', '6']] },
  floor2: { text: "상황: 필자, 메시지, 그리고 필자가 그 메시지로 하려는 일.", facts: () => [['aims', `${M.AIMS.length}`]] },
  writer4: { text: "필자. 글이 무엇을 위한 것인지 정하는 사람입니다.", facts: () => [['purpose', "글쓴이가 이루고자 하는 바"]] },
  aims: { text: "목적: 글은 목적이 하나 이상일 수 있습니다. 메시지가 닿은 고리는 남은 반복 동안 계속 불이 켜져 있습니다.", facts: s => { const a = M.AIMS[M.turn(s, 'aim', M.AIMS.length).k]; return [['now', a.name], ["즉", a.verb]]; } },
  message2: { text: "메시지: 글이 전하는 중심 생각. 붉은 띠가 그 주장입니다.", facts: () => [["메시지 하나", "여러 목적"]] },
  floor3: { text: "청중이 모이는 방.", facts: () => [['groups', `${M.GROUPS.length}`]] },
  audience2: { text: "청중: 개인의 신념, 가치관, 필요, 배경은 물론 공유하는 것까지 포함합니다.", facts: () => [['people', `${M.CROWD_N}`], ['groups', `${M.GROUPS.length}`]] },
  values: { text: "각 배지는 사람이 지닌 가치입니다. 파란색은 이 메시지가 호소하는 가치, 회색은 그 밖의 가치입니다.", facts: () => [["파란 가치를 지닌 사람", `${M.SHARE} of ${M.CROWD_N}`]] },
  appeal: { text: "호소: 청중이 지닌 신념, 가치, 필요에 닿으려는 선택. 그것을 지닌 사람들이 그쪽으로 돌아섭니다.", facts: () => [["설득의 방식", "에토스, 로고스, 파토스"]] },
  occasion: { text: "세 가지 맥락: 각각 시간, 장소, 행사가 있습니다.", facts: () => CX.map(c => [c.who.split(' ').pop(), `${c.time}, ${c.occasion}`]) },
  now: { text: "붉은색의 현재 맥락: 메시지가 지금 놓인 상황입니다.", facts: s => { const c = CX[M.ctxAt(s).k]; return [['time', c.time], ['place', c.place], ['occasion', c.occasion], ['form', c.form]]; } },
  listeners: { text: "맥락마다 달라지는 청중: 국회의사당의 군중, 라디오 앞의 가족들, 신문 독자들.", facts: () => [["맥락마다", "그림에서 3개"]] },
  message3: { text: "맥락마다 달라지는 메시지: 격식 있게, 평이하게, 간결하게.", facts: s => [['now', CX[M.ctxAt(s).k].form]] },
  floor4: { text: "필자와 청중.", facts: () => [['audience', "그림에서 8개"]] },
  standing: { text: "필자의 입지. 경험, 역할, 청중과 공유하는 이해관계로 쌓입니다.", facts: () => M.STANDING.map((n, i) => [`block ${i + 1}`, n]) },
  writer3: { text: "필자. 청중이 필자에 대해 아는 것과 글이 보여 주는 것을 통해 인식됩니다.", facts: s => [['now', M.writerStep(M.U(s, 'writer'))]] },
  bias: { text: "편향된 단어: 편향을 드러내는 단어 선택은 필자에게 가장 필요한 독자에게서 신뢰성을 잃게 할 수 있습니다.", facts: () => [['example', "상대편을 비웃는 딱지"]] },
  audience3: { text: "청중. 이 주제에서 이 필자를 얼마나 믿을지 판단합니다.", facts: () => [["청중이 저울질하는 것", "입지, 공정성, 단어 선택"]] },
  cred: { text: "신뢰성: 이 청중이 이 필자를 얼마나 믿는가. 입지가 높아지면 오르고 편향된 단어가 나오면 떨어집니다.", facts: s => { const p = M.writerU(M.U(s, 'writer')); return [['credibility', `${Math.round(100 * Math.max(0, (smoothIn(M.U(s, 'writer')) - 0.55 * p.tip) * (1 - p.out)))}%`]]; } },
  banks: { text: "필자와 청중. 한쪽이 아는 것과 다른 쪽이 아는 것 사이에 간격이 있습니다.", facts: () => [["다리", "비교"]] },
  pier: { text: "공유된 기반: 청중이 이미 알거나 겪어 본 것. 비교는 여기에 기대야 합니다.", facts: () => [['example', "매트리스, 바다 위의 배"]] },
  plank: { text: "비교: 직유, 은유, 유추, 일화. 필자의 생각에서 청중의 경험으로 놓은 다리입니다.", facts: s => [['now', M.BRIDGES[M.bridgeAt(s).k].name], ['holds', M.BRIDGES[M.bridgeAt(s).k].holds ? 'yes' : 'no']] },
  message4: { text: "성립하는 비교를 건너가는 메시지.", facts: () => [['crosses', "공유된 기반 위에서만"]] },
  floor5: { text: "두 개의 방, 두 청중.", facts: () => M.AUDS.map(a => [a.name, a.wants]) },
  claim: { text: "주장: 두 버전에서 같은 입장입니다.", facts: () => [['changes', 'never']] },
  versions: { text: "두 가지 버전: 하나의 주장을 두고 청중마다 달리 고른 증거, 구성, 언어.", facts: () => M.AUDS.map(a => [a.name, `${a.register}; ${a.wants}`]) },
  board: { text: "학교 이사회: 이사회가 받는 버전은 주장으로 시작하고, 이어 비용과 결과를 다룹니다.", facts: () => [['register', M.AUDS[0].register]] },
  students: { text: "학생: 학생이 받는 버전은 자기 자신의 아침에 관한 질문으로 시작합니다.", facts: () => [['register', M.AUDS[1].register]] },
  intro: { text: "도입부: 인용, 흥미를 끄는 진술, 일화, 질문, 통계, 배경 설명, 시나리오로 청중의 방향을 잡고, 관심을 끌고, 초점을 맞춥니다.", facts: () => [['steps', M.INTRO.join(', ')]] },
  thesis: { text: "논지. 여기서는 도입부를 닫습니다. 논증문에서는 대신 결론까지 아껴 둘 수도 있습니다.", facts: () => [['where', "도입부 또는 결론"]] },
  body: { text: "본문: 한 문단씩 쌓는 추론 흐름(3장).", facts: () => [['paragraphs', `그림에서 ${M.BODY_N}`]] },
  outro: { text: "결론: 의의를 설명하거나, 연결을 짓거나, 행동을 촉구하거나, 인상적인 이미지를 남기거나, 도입부로 돌아가 하나로 마무리하는 끝맺음.", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "다시 시작"]] },
  reader: { text: "독자. 도입부가 이끌어 들이고 결론이 이끌어 냅니다.", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "다시 시작"]] },
  ground: { text: "공통 기반: 논증의 양쪽 아래에서, 필자가 회의적인 독자와 공유하는 가치.", facts: () => [['example', "we all want students safe on the way to school"]] },
  argument: { text: "필자의 논증: 주장들이 서 있는 자리.", facts: () => [['claims', '3']] },
  skeptics: { text: "회의적인 독자: 논증이 가장 먼저 설득해야 하는 청중의 일부.", facts: () => [['objections', `${M.OBJ.n}`]] },
  objectionA: { text: "반론: 논증을 의심하는 독자의 이유.", facts: s => [['now', M.OBJECTIONS[M.objAt(s).k]]] },
  answer: { text: "반론이 닿기 전에 주는 답: 그 안의 옳은 부분을 인정하는 양보와 반박.", facts: s => [['now', M.ANSWERS[M.objAt(s).k]]] },
  draft: { text: "한 곳을 채워야 하는 문장별 초고.", facts: () => [['sentences', "4, 하나가 빠짐"]] },
  gap: { text: "빈칸: 무엇이 맞는지는 일반적으로 어느 문장이 가장 좋은가가 아니라 질문이 제시한 목적과 청중이 정합니다.", facts: () => [['test', "목표의 두 부분 모두"]] },
  cands: { text: "선택지 넷. 목적과 청중에 맞는 것은 하나이고, 나머지는 엉뚱한 일을 하는 좋은 문장들입니다.", facts: s => { const i = [0, 1, 3, 2][M.fitAt(s).k]; return [['trying', `(${M.CANDS[i]})`], ['fits', i === M.FIT_KEY ? 'yes' : 'no']]; } },
};
function smoothIn(u) { return M.smooth(0.04, 0.42, u); }
