// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Steps and counts come from model.js. Every quotation is verbatim from the public-domain text fetched
// from the URL in the comment beside it; drafts and examples marked as written for Atlas are ours.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off from the text, with its source
const q = (t, who) => `<blockquote style="margin: 14px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></blockquote>`;
// an Atlas-written example, set off the same way but marked as ours
const ex = (t, who = "為 Atlas 編寫") => q(t, who);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.COMPONENTS, CX = M.CONTEXTS;

export const PAGES = [
  {
    kicker: "第 1 章", title: "修辭情境", sub: "作者、受眾、急迫情境、目的",
    body: `
      <p class="lede">No one writes into a vacuum. Something happens, someone decides to answer it, and they shape what they say for the particular people who will read or hear it.</p>
      <p>The figure is that idea as a paper diorama. A red spark, the <b>exigence</b>, sets it off. The <b>writer</b> at the desk produces a <b>message</b>, a sheet that travels toward a ring, the <b>purpose</b>, and on to an <b>audience</b> of pawns, who turn to face it. All of it stands on a floor: the <b>context</b>, the time, place and occasion.</p>
      <p>AP English Language calls this whole arrangement the <b>rhetorical situation</b>, and the course is built on one enduring understanding about it: individuals write within a particular situation and make strategic writing choices based on that situation.</p>
      <p>This chapter takes each component apart, then turns to the two things the exam asks you to do with them. As a reader, you identify the situation and explain how an argument shows an understanding of its audience’s beliefs, values or needs. As a writer, you write introductions and conclusions that fit the situation and make choices that show you understand your own audience.</p>
      <p>On the exam, rhetorical situation reading and writing questions are each 11–14% of the multiple-choice section, and both the rhetorical analysis and the argument essay ask you to demonstrate an understanding of the rhetorical situation.</p>`,
    cam: { target: [ST.stage, 2.4, 0], az: -8, el: 14, dist: 46 }, lit: 'message', look: {}, scene: 'stage',
    fig: "一個修辭情境",
  },
  {
    kicker: "1.A · 六個組成要素", title: "修辭情境", sub: "急迫情境、作者、訊息、目的、受眾、時空背景",
    body: `
      <p class="lede">一篇文本的修辭情境，總括來說指的是六樣東西：急迫情境、目的、受眾、作者、時空背景和訊息。</p>
      ${tbl(['component', 'ask'], C.map(c => [`<b>${c.name}</b>`, c.q]))}
      <p>來看一個真實的案例。1862 年 8 月，內戰開打十六個月後，<i>New York Tribune</i> 的編輯霍勒斯·格里利刊出一封致林肯總統的公開信，要求他採取行動對付奴隸制。林肯公開回覆：</p>
      ${q("I have just read yours of the 19th instant, addressed to myself through the “New York Tribune.” … As to the policy I “seem to be pursuing,” as you say, I have not meant to leave any one in doubt. I would save the Union. I would save it in the shortest way under the Constitution.", "亞伯拉罕·林肯，致霍勒斯·格里利的信，1862 年 8 月 22 日")}
      ${tbl(['', "在這封信中"], [['exigence', "格里利的公開信，指責他政策不明確"], ['writer', "總統，寫信給一位老朋友兼批評者"], ['message', "他唯一的目標是拯救聯邦"], ['purpose', "公開地消除外界對他政策的疑慮"], ['audience', "格里利，以及看著這件事的報紙讀者"], ['context', "1862 年 8 月，戰事不順；以刊登出來的方式回覆"]])}
      <p>這些要素彼此依存。因為格里利是<i>透過</i>報紙寫信，林肯真正的受眾也包括大眾，而公眾受眾會影響一位總統能說什麼。這就是 “strategic writing choices based on that situation” 的意思。</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt (Speeches & Letters of Abraham Lincoln, 1832-1865)
    cam: { target: [ST.stage, 2.2, 0], az: 10, el: 18, dist: 44 }, lit: 'audience', look: {}, scene: 'stage',
    fig: "六個要素，一個情境",
  },
  {
    kicker: "1.A · 急迫情境", title: "急迫情境（exigence）", sub: "促成一篇文本的原因",
    body: `
      <p class="lede"><b>急迫情境</b>（exigence）是修辭情境中激發、刺激、挑起或促使作者創作文本的那個部分。</p>
      <p>它通常很具體：一件事、一場危機、一項決定、另一篇文本、一次發言的邀請。圖中，一件事向外發出漣漪。漣漪傳到每個人身上，但只有作者回應，一篇文本就從書桌上升起。</p>
      <p>1917 年 4 月 2 日，伍德羅·威爾遜在對國會特別會期的演說開頭，就點出了他的急迫情境：</p>
      ${q("I have called the Congress into extraordinary session because there are serious, very serious, choices of policy to be made, and made immediately, which it was neither right nor constitutionally permissible that I should assume the responsibility of making. On the 3rd of February last, I officially laid before you the extraordinary announcement of the Imperial German government that on and after the 1st day of February it was its purpose to put aside all restraints of law or of humanity and use its submarines to sink every vessel that sought to approach either the ports of Great Britain and Ireland or the western coasts of Europe …", "伍德羅·威爾遜，對國會的演說，1917 年 4 月 2 日")}
      <p>急迫情境是德國的無限制潛艇戰，以及它逼出的那項決定。它不等於主題（與德國開戰），也不等於目的（要求國會宣戰）。</p>
      <ul>
        <li><b>急迫情境</b>回答<i>為什麼是現在？</i>它出現在文本之前。</li>
        <li><b>目的</b>回答<i>為了什麼？</i>它是文本希望促成的事。</li>
        <li><b>時空背景</b>回答<i>在何時、何地、什麼場合？</i>它環繞著文本。</li>
      </ul>
      <p>考試中關於急迫情境的題目，常有一個干擾選項：它對那個時期為真，卻不是促成<i>這篇</i>文本的原因。要找出作者所回應的起因，通常會在題首說明或開頭幾行裡點明。</p>`,
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.spark - 1.5, 1.4, 0], az: -10, el: 26, dist: 42 }, lit: 'event', look: {}, scene: 'spark',
    fig: "一件需要回應的事",
  },
  {
    kicker: "1.A · 目的與訊息", title: "目的與訊息", sub: "作者希望達成什麼，以及文本說了什麼",
    body: `
      <p class="lede">一篇文本的<b>目的</b>是作者希望藉它達成的事。作者在一篇文本中可以有不只一個目的。<b>訊息</b>是文本所傳達的主旨。</p>
      <p>目的要用動詞來陳述：告知、說明、說服、反駁、辯護、號召、安慰、促使受眾行動。圖中把一則訊息對準三個環；它碰到的每一個環都會保持亮著，因為一篇文本可以同時做好幾件事。</p>
      <p>林肯回覆格里利的信，用一句話說出了它的訊息：</p>
      ${q("My paramount object in this struggle is to save the Union, and not either to save or to destroy slavery. If I could save the Union without freeing any slave, I would do it; if I could save it by freeing all the slaves, I would do it; and if I could save it by freeing some and leaving others alone, I would also do that.", "亞伯拉罕·林肯，致霍勒斯·格里利的信，1862 年 8 月 22 日")}
      <p>而且信的結尾點出了兩個目的，一個是公務上的，一個是個人的：</p>
      ${q("I have here stated my purpose according to my views of official duty, and I intend no modification of my oft-expressed personal wish that all men everywhere could be free.", "同一封信")}
      <p>讀一讀時空背景，層次就浮現了。林肯那年 7 月已經向內閣讀過解放宣言的草稿；在這封信一個月後的 9 月，他發布了初步宣言。其中一個目的是回覆格里利。許多歷史學家認為，另一個目的是讓大眾有所準備：如果解放奴隸能拯救聯邦，他剛剛已經說過他會這麼做。</p>
      <p>考試中，一個好的目的陳述會指出行動、受眾和效果：“to reassure anxious depositors that reopened banks are safe,” 而不是 “to talk about banks.”</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt
    cam: { target: [ST.aim, 1.6, 0], az: -12, el: 16, dist: 42 }, lit: 'aims', look: {}, scene: 'aim',
    fig: "一則訊息，不只一個目標",
  },
  {
    kicker: "1.A · 受眾", title: "觀眾", sub: "共同與個別的信念、價值觀、需求和背景",
    body: `
      <p class="lede">一篇文本的<b>受眾</b>，有共同的、也有個別的信念、價值觀、需求和背景。</p>
      <p>圖中替每個棋子配上一枚徽章，代表它所重視的東西。有些徽章是全場共有的（藍色）；有些屬於某個人或某個群體（灰色）。作者可以指望共有的那些，而必須設法處理其餘的。</p>
      <p>約翰·F·甘迺迪的就職演說（1961 年 1 月 20 日）面對的受眾極其龐大，他當著大家的面，把受眾一群一群地區分開來：</p>
      ${q("To those old allies whose cultural and spiritual origins we share, we pledge the loyalty of faithful friends. … To those new states whom we welcome to the ranks of the free, we pledge our word that one form of colonial control shall not have passed away merely to be replaced by a far more iron tyranny. … Finally, to those nations who would make themselves our adversary, we offer not a pledge but a request: that both sides begin anew the quest for peace …", "約翰·F·甘迺迪，就職演說，1961 年 1 月 20 日")}
      <p>每個群體都得到它所需要的：盟友得到忠誠；新獨立的國家得到不會出現新 “tyranny” 的承諾；對手得到的是請求，而不是保證。底下貫穿著他們全都被假定共有的東西：想在核子時代活下去的願望。</p>
      <ul>
        <li><b>目標受眾</b>是作者對話的對象或心中所想的對象；一篇文本可以有主要受眾，以及在旁聆聽的其他人。</li>
        <li>題首說明裡的受眾（“delivered to the graduating class of a women’s college”）就是證據。代名詞也是：<i>we</i>、<i>you</i>、“my fellow citizens.”</li>
        <li>問問這群受眾已經相信什麼、重視什麼、需要什麼，以及他們帶著什麼背景來面對這個主題。</li>
      </ul>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    cam: { target: [ST.crowd, 0.8, 0.6], az: -6, el: 22, dist: 35 }, lit: 'values', look: { appeal: 0 }, scene: 'crowd',
    fig: "一群受眾，與他們的價值",
  },
  {
    kicker: "1.A · 時空背景", title: "脈絡", sub: "時間、地點與場合",
    body: `
      <p class="lede">作者在特定的<b>時空背景</b>中創作文本，其中包括時間、地點與場合。</p>
      ${tbl(['', 'time', 'place', 'occasion'], CX.map(c => [c.who, c.time, c.place, c.occasion]))}
      <p>圖中把同一則訊息帶過這三種時空背景，它在每一種背景裡都改變了樣子。同一位總統，相隔八天，聽起來就不一樣。在國會山莊，於大蕭條最深處就職的富蘭克林·羅斯福對著典禮說話：</p>
      ${q("This is a day of national consecration. And I am certain that on this day my fellow Americans expect that on my induction into the Presidency I will address them with a candor and a decision which the present situation of our people impels.", "富蘭克林·D·羅斯福，第一次就職演說，1933 年 3 月 4 日")}
      <p>在廣播裡，關閉了全國所有銀行之後，他對家中的家庭說話：</p>
      ${q("First of all let me state the simple fact that when you deposit money in a bank the bank does not put the money into a safe deposit vault.", "富蘭克林·D·羅斯福，爐邊談話，1933 年 3 月 12 日")}
      <p>場合會設定期待。就職典禮需要莊重、屬於全國的語言（“consecration”）；對憂心的存戶所做的廣播談話，則需要淺顯的說明（“the simple fact”）。每一種文本也都有其<b>慣例</b>：書信有稱呼，演說可以直接對聽眾說話，社論要表明立場。時空背景也包括當時正在發生的事：銀行擠兌、戰爭、這篇文本所加入的辯論。</p>`,
    // inaugural: https://millercenter.org/the-presidency/presidential-speeches/march-4-1933-first-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.context, 0.4, 0], az: -4, el: 24, dist: 41 }, lit: 'now', look: {}, scene: 'context',
    fig: "同一類訊息，三種時空背景",
  },
  {
    kicker: "1.A · 作者", title: "作者", sub: "位置、關係與可信度",
    body: `
      <p class="lede"><b>作者</b>是創作文本的人，而作者的位置（角色、經驗、與受眾的關係）會塑造受眾如何聽取它。</p>
      <p>作者在句法和用詞上的選擇，會影響受眾如何看待他，也可能影響受眾在多大程度上接受論證。圖中，作者站在一塊塊「聲望」方塊上；受眾的信任是右邊的長條。一個帶偏見的詞落下，把最上面那塊撞歪了。</p>
      <p>德懷特·艾森豪在告別演說的開頭，就端出他的聲望：</p>
      ${q("Three days from now, after half a century in the service of our country, I shall lay down the responsibilities of office as, in traditional and solemn ceremony, the authority of the Presidency is vested in my successor.", "Dwight D. Eisenhower, farewell address, January 17, 1961")}
      <p>這份聲望正是這場演說的重點。這位曾指揮盟軍登陸歐洲的將軍，接著警告要防範 “the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.” 這話出自軍方的批評者口中是意料中的事；出自他口中卻是新聞。接近結尾時，他再次倚重這份聲望：“As one who has witnessed the horror and the lingering sadness of war …”</p>
      <ul>
        <li><b>可信度</b>是這群受眾在這個主題上有多信任這位作者。它可以來自經驗、職位或專業，來自共同的價值觀，或來自對另一方的公允。</li>
        <li>用字可能反映作者的<b>偏見</b>，並可能影響他在特定受眾面前的可信度：一個嘲諷的標籤也許能討好同意的讀者，卻會失去作者需要的那些人。</li>
        <li>作者與文本的聲音可以不同。諷刺作家可以用他所鄙視的發言者的口吻寫作（見閱讀題那一頁）。</li>
      </ul>`,
    // Eisenhower: https://millercenter.org/the-presidency/presidential-speeches/january-17-1961-farewell-address
    cam: { target: [ST.writer + 1.2, 1.6, 0], az: -10, el: 14, dist: 35 }, lit: 'standing', look: {}, scene: 'writer',
    fig: "聲望，以及一個用詞對它造成的影響",
  },
  {
    kicker: "1.B · 信念、價值觀、需求", title: "對著受眾的價值觀寫作", sub: "論證如何顯示它了解自己的受眾",
    body: `
      <p class="lede">Writers’ perceptions of an audience’s values, beliefs, needs and background guide the choices they make. To achieve a purpose, writers make choices in an attempt to relate to an intended audience’s emotions and values.</p>
      <p>The figure passes a message across the room carrying one value (blue). Those who hold it turn toward it; the rest turn away. The exam asks you to explain how an argument does that: which belief, value or need it reaches for, and with what choice.</p>
      <p>In 1792 Mary Wollstonecraft dedicated <i>A Vindication of the Rights of Woman</i> to Talleyrand, a French statesman whose recent report on national education gave girls far less schooling than boys:</p>
      ${q("Having read with great pleasure a pamphlet, which you have lately published, on National Education, I dedicate this volume to you, the first dedication that I have ever written, to induce you to read it with attention; and, because I think that you will understand me, which I do not suppose many pert witlings will, who may ridicule the arguments they are unable to answer.", "瑪麗·沃斯通克拉夫特，A Vindication of the Rights of Woman 的獻詞，1792 年")}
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
    fig: "一項訴求碰上了它的價值",
  },
  {
    kicker: "1.B · 比較與用字", title: "比較、用詞與偏見", sub: "貼近受眾，或失去受眾",
    body: `
      <p class="lede">作者可以運用<b>比較</b>（明喻、隱喻、類比、軼事）來試圖貼近受眾。有效的比較必須是受眾共有且理解的，才能推進作者的目的。</p>
      <p>圖中把一個比較像木板一樣從作者架向受眾。如果受眾這一側沒有可以倚靠的東西，它就會掉下去；若架在共同經驗（藍色橋墩）上，它就撐得住，訊息得以通過。</p>
      <p>羅斯福的爐邊談話，用每位聽眾都有的畫面平息了一場銀行恐慌：</p>
      ${q("I can assure you that it is safer to keep your money in a reopened bank than under the mattress.", "富蘭克林·D·羅斯福，爐邊談話，1933 年 3 月 12 日")}
      <p>每個人都知道床墊。若拿債券市場來比喻，也許正確，但對大多數人毫無用處。1895 年，布克·T·華盛頓在亞特蘭大博覽會的演說，是建立在聽眾能想像出畫面的一則軼事上：</p>
      ${q("A ship lost at sea for many days suddenly sighted a friendly vessel. From the mast of the unfortunate vessel was seen a signal, “Water, water; we die of thirst!” The answer from the friendly vessel at once came back, “Cast down your bucket where you are.”", "布克·T·華盛頓，在亞特蘭大博覽會的演說，1895 年 9 月 18 日")}
      <p>用字的道理也一樣。作者在用詞和句法上的選擇，會影響受眾如何看待他，而用字可能反映偏見，並影響在特定受眾面前的可信度。羅斯福把恐慌性提款稱為 “hoarding”，並說它 “has become an exceedingly unfashionable pastime”：這是個輕巧、略帶嘲諷的說法，既讓這種行為蒙羞，又不侮辱聽眾。</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Washington: https://www.gutenberg.org/cache/epub/2376/pg2376.txt (Up From Slavery, chapter XIV)
    cam: { target: [ST.bridge, 1.8, 0], az: -10, el: 14, dist: 40 }, lit: 'plank', look: {}, scene: 'bridge',
    fig: "比較需要一個橋墩",
  },
  {
    kicker: "1.B · 一則訊息，兩群受眾", title: "一則訊息，兩群受眾", sub: "為讀者而選的證據、組織和語言",
    body: `
      <p class="lede">Because audiences are unique and dynamic, writers must consider the perspectives, contexts and needs of the intended audience when making choices of evidence, organization and language.</p>
      <p>Roosevelt named his two audiences in his first sentence, and chose the larger one:</p>
      ${q("I want to talk for a few minutes with the people of the United States about banking—with the comparatively few who understand the mechanics of banking but more particularly with the overwhelming majority who use banks for the making of deposits and the drawing of checks.", "富蘭克林·D·羅斯福，爐邊談話，1933 年 3 月 12 日")}
      <p>The figure splits one claim (red) into two versions and sends each to its room. Here is one claim written for Atlas twice:</p>
      ${ex("Our district should start high school at 8:30 instead of 7:25. Pushing the first bell back an hour would cost about $40,000 a year in bus contracts; the attendance and grade gains in districts that made the change suggest the cost would be repaid.", "給學校董事會的版本（為 Atlas 編寫）")}
      ${ex("What if first period started after the sun came up? An 8:30 start means an extra hour of sleep on school nights, and that hour would show up in how you feel, and in your grades, by spring.", "給學生的版本（為 Atlas 編寫）")}
      ${tbl(['', "學校董事會", 'students'], [['evidence', "成本，其他學區的成果", "他們自己的睡眠與早晨"], ['organization', "先講主張，再講成本與回報", "先提問題，再講改變"], ['language', "正式，第三人稱", "直接，第二人稱"]])}
      <p>The claim never changes; everything around it does. Showing that you see why (what each audience needs to be persuaded) is the core of the skill, as a reader and as a writer.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.two, 1.2, 0], az: -4, el: 16, dist: 41 }, lit: 'versions', look: {}, scene: 'two',
    fig: "一項主張，兩個版本",
  },
  {
    kicker: "1.A · 閱讀題", title: "關於情境的閱讀題", sub: "考試如何問作者、受眾、急迫情境和目的",
    body: `
      <p class="lede">每一組閱讀題都以題首說明開頭：“The following passage is excerpted from …”. 它會點出作者、日期，常常還有受眾和場合。把它當作文本的一部分來讀。</p>
      <p>關於情境的題目有幾種固定的形式：</p>
      <ul>
        <li>Which of the following best describes the writer’s <b>exigence</b>?</li>
        <li>The writer’s <b>primary purpose</b> in the passage is to …</li>
        <li>The <b>audience</b> of the passage is most likely …</li>
        <li>The writer refers to X most likely in order to …（以受眾來說明的一項選擇）</li>
        <li>The writer’s attitude toward the audience is best described as …</li>
      </ul>
      <p>正確答案符合<i>整篇</i>文本。錯誤的選項則以常見的方式失敗：太窄（只對一個段落成立）、太廣（對任何文本都成立）、為真但不是促成這篇文本的原因、受眾錯誤，或是文本從未支持的極端用語。</p>
      <p>當發言的聲音不是作者本人的時候，目的題最難。強納森·斯威夫特的 <i>A Modest Proposal</i>（1729 年）以一位冷靜的改革者的聲音開頭：</p>
      ${q("It is a melancholy object to those, who walk through this great town, or travel in the country, when they see the streets, the roads, and cabbin-doors crowded with beggars of the female sex, followed by three, four, or six children, all in rags, and importuning every passenger for an alms.", "強納森·斯威夫特，A Modest Proposal，1729 年")}
      <p>發言者的目的是建議窮人把嬰兒賣來當食物。斯威夫特的目的正好相反：震撼讀者，讓他們看清有權勢者早已如何對待愛爾蘭的窮人。當題目問作者的目的時，指的是斯威夫特的。</p>`,
    // Swift: https://www.gutenberg.org/cache/epub/1080/pg1080.txt
    cam: { target: [ST.stage + 0.5, 2.4, 0], az: -18, el: 10, dist: 46 }, lit: 'purpose', look: {}, scene: 'stage',
    fig: "對每一篇文本都要問的六個問題",
  },
  {
    kicker: "2.A · 引言", title: "寫一篇引言", sub: "引導方向、吸引注意、聚焦",
    body: `
      <p class="lede">論證的<b>引言</b>向受眾介紹論證的主題和／或作者。引言可以提出論證的論點。</p>
      <p>引言可以透過引文、引人入勝的陳述、軼事、問題、統計、數據、帶有背景的資訊或情境，來引導方向、吸引注意和／或聚焦受眾。圖中，讀者踏上引言，走過三個台階（引導方向、吸引注意、聚焦）和論點，然後主體才開始。</p>
      <p>亨利·大衛·梭羅以一句引文開啟 “Civil Disobedience”（1849 年），接著把它推得比原本倡導者的本意更遠：</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” …", "亨利·大衛·梭羅，Civil Disobedience，1849 年")}
      <p>這句耳熟能詳的格言，引導了知道它的讀者；轉折（“not at all”）吸引了他們；他開頭的其餘部分則聚焦在手邊的案例，也就是墨西哥戰爭。</p>
      <p>在考試中，作文的引言很短：兩到四句，交代主題的情境，並以一個站得住腳的論點作結。在修辭分析中，它交代文本的情境：</p>
      ${ex("Days after ordering every bank in the country closed, Franklin Roosevelt went on the radio to explain why it was safe to put money back. Speaking to “the overwhelming majority who use banks” rather than to bankers, he trades financial terms for plain facts and household images, so that by the end the panic itself, not the banks, seems the thing to fear.", "一篇學生寫的引言（為 Atlas 編寫）")}
      <p>略過那些可以用來開頭任何作文的開場（“Throughout history, people have …”）。問問這群受眾最先需要什麼：背景、關心的理由，還是主張本身，以及論點放在前面還是留到最後效果更好。</p>`,
    // Thoreau: https://www.gutenberg.org/cache/epub/71/pg71.txt
    cam: { target: [ST.frame - 3, 1.0, 0], az: -16, el: 18, dist: 32 }, lit: 'intro', look: {}, scene: 'frame',
    fig: "被引入：引導方向、吸引注意、聚焦",
  },
  {
    kicker: "2.A · 結論", title: "寫一篇結論", sub: "統一的結尾",
    body: `
      <p class="lede">論證的<b>結論</b>把論證帶到一個統一的結尾。結論可以提出論證的論點。</p>
      <p>它可以透過下列方式吸引和／或聚焦受眾：說明論證在更廣脈絡中的意義、建立關聯、呼籲受眾行動、建議改變行為或態度、提出解決辦法、留給受眾一個動人的畫面、說明其意涵、摘要論證，或回扣引言。圖中，讀者抵達之後，一道弧線把結尾連回起點，一支箭頭指向作文之外。</p>
      <p>三種結尾，各是這份清單中的一項選擇：</p>
      ${q("And so, my fellow Americans: ask not what your country can do for you—ask what you can do for your country.", "約翰·F·甘迺迪，就職演說，1961 年：呼籲行動")}
      ${q("It is your problem no less than it is mine. Together we cannot fail.", "富蘭克林·D·羅斯福，爐邊談話，1933 年：態度的改變，由大家共有")}
      ${q("To such a task we can dedicate our lives and our fortunes, everything that we are and everything that we have, with the pride of those who know that the day has come when America is privileged to spend her blood and her might for the principles that gave her birth and happiness and the peace which she has treasured. God helping her, she can do no other.", "伍德羅·威爾遜，戰爭咨文，1917 年：放在最大的脈絡中看其意義")}
      <p>在考試中，只重複論點的結論得不到額外的分數。把論證放進更廣的脈絡中，說明其意涵或限制的結論，則是論證題評分標準 C 列所指出的展現深度見解（sophistication）的方式之一。針對上學時間那篇作文的結論，可以回到引言中那個天還黑的 7:25 公車站，只是現在是日出時分。</p>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.frame + 1, 1.6, 0], az: 12, el: 18, dist: 38 }, lit: 'outro', look: {}, scene: 'frame',
    fig: "被帶出去，並回到起點",
  },
  {
    kicker: "2.B · 為受眾而寫", title: "展現對受眾的理解", sub: "共同立場、反對意見與語域",
    body: `
      <p class="lede">Now turn it around: you are the writer, and your choices must show that you understand your audience’s beliefs, values or needs.</p>
      <p>Before you write, ask: who is the audience, what do they already know, what do they value, what will make them doubt me, and how do I want them to see me? The figure shows three answers at work.</p>
      <ul>
        <li><b>Common ground.</b> Start from a value you share with skeptics (the blue floor under both sides): “We all want students to be safe on the way to school.” A reader who agrees with your premise is halfway to your claim.</li>
        <li><b>Anticipate objections.</b> Name the strongest reason a reader might reject you, and answer it before they raise it (the blue blocks stopping the red arrows). A <b>concession</b> grants what is true in it; a <b>rebuttal</b> shows why it does not decide the question.</li>
        <li><b>Register and diction.</b> Choose a level of formality and words that build credibility with this reader. Avoid slang where it would undercut a serious point; don’t define terms the audience already uses, and do define ones it doesn’t.</li>
        <li><b>Evidence they trust.</b> Budget figures for a board, a teacher’s observation for parents, an experience students recognize for students.</li>
      </ul>
      ${ex("Some parents worry that a later start would push sports and jobs into the evening. That cost is real: practices would end about an hour later. But the districts that changed kept their athletic seasons by moving practices, not canceling them, and an athlete who sleeps eight hours plays better than one who sleeps six.", "預先提出、讓步並回應的反對意見(為 Atlas 撰寫)")}
      <p>On the argument and synthesis essays, this is also how you show complexity: an essay that sees what a thoughtful opponent would say and answers it reads as an argument made to real people.</p>`,
    cam: { target: [ST.objection, 1.2, 0], az: -12, el: 18, dist: 34 }, lit: 'answer', look: {}, scene: 'objection',
    fig: "在反對意見落下之前先回應",
  },
  {
    kicker: "2.B · 寫作題", title: "情境相關的寫作題", sub: "哪個選項最符合這個目的與這群讀者",
    body: `
      <p class="lede">寫作題會給你一篇附有編號句子的草稿,要你修改它。情境題問的都是同一件事:對這群讀者而言,哪個選項最能達成作者想要的效果?</p>
      <p>題幹會點出目標。常見的形式如下:</p>
      <ul>
        <li>Which of the following sentences, if placed before sentence 1, would both capture the audience’s interest and provide the most effective introduction to the topic?</li>
        <li>The writer wants to appeal to an audience of [parents, city officials, scientists]. Which version of sentence 4 best achieves this purpose?</li>
        <li>Which choice most effectively concludes the paragraph by emphasizing the significance of the argument?</li>
        <li>The writer wants to address a likely objection from readers who … Which sentence best accomplishes this goal?</li>
      </ul>
      <p>解題步驟如下。第一,在題幹中劃出目標:讀者與任務。第二,讀空格前後的句子。第三,用目標的<i>兩個</i>部分去檢驗每個選項:圖中有四個句子輪流嘗試填入空格,只有一個合適。誘答選項通常是好句子,但做錯了事:有趣卻離題、正確卻乏味、對錯的讀者有說服力,或是題幹要求談重要性,它卻只是重述。</p>
      ${ex("(1) Our city spends $2.1 million a year cleaning up litter. (2) A ten-cent deposit on bottles and cans would cut that cost. (3) Michigan, which pays a ten-cent deposit, has one of the highest container return rates in the country. (4) ______", "學生草稿(為 Atlas 撰寫)")}
      <p>如果作者想以訴求擔心預算的市議員作結,最好的第 4 句會回到城市的金錢(“every container returned is one the city does not pay to pick up”),而不是公園的美,即使那是真的。</p>
`,
    cam: { target: [ST.fit, 0.4, 0.6], az: -6, el: 26, dist: 30 }, lit: 'cands', look: {}, scene: 'fit',
    fig: "四個選項,一個空格",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const comp = k => C.find(c => c.key === k);
const plate = k => ({ text: `${comp(k).name}: ${comp(k).text}.`, facts: () => [['ask', comp(k).q]] });
export const PLATES = {
  exigence: plate('exigence'), writer: plate('writer'), message: plate('message'), purpose: plate('purpose'), audience: plate('audience'), context: plate('context'),
  world: { text: "作者周圍的世界,事件在其中發生在每個人身上。", facts: () => [["見圖中", "漣漪向外擴散的地面"]] },
  event: { text: "起因(exigence):促使、刺激、引發或推動作者創作文本的事物。", facts: () => [['examples', "一個事件、一場危機、一項決定、另一篇文本、一份邀請"], ['asks', "為什麼是現在?"]] },
  writer2: { text: "作者,以文本回應起因的人。", facts: () => [["見圖中", "漣漪到達時,一張紙升起"]] },
  text: { text: "文本:作者為回應起因而寫出的東西。", facts: s => [['now', M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "尚未被促動" : "正在寫作"]] },
  others: { text: "旁觀者。同一個事件也傳到他們那裡,但他們沒有回應:起因屬於一個情境,而不只是屬於一個事件。", facts: () => [['bystanders', '6']] },
  floor2: { text: "情境:一位作者、一則訊息,以及作者希望它發揮的作用。", facts: () => [['aims', `${M.AIMS.length}`]] },
  writer4: { text: "作者,決定文本用來做什麼的人。", facts: () => [['purpose', "作者希望達成的事"]] },
  aims: { text: "目的:一篇文本可以有不止一個目的。訊息到達的每個圓環,在這一輪剩下的時間都會保持亮著。", facts: s => { const a = M.AIMS[M.turn(s, 'aim', M.AIMS.length).k]; return [['now', a.name], ["也就是說", a.verb]]; } },
  message2: { text: "訊息:文本傳達的主要想法。紅色長條是它的主張。", facts: () => [["一則訊息", "多個目的"]] },
  floor3: { text: "受眾聚集的空間。", facts: () => [['groups', `${M.GROUPS.length}`]] },
  audience2: { text: "受眾:共有的與個別的信念、價值觀、需求和背景。", facts: () => [['people', `${M.CROWD_N}`], ['groups', `${M.GROUPS.length}`]] },
  values: { text: "每個徽章是一個人所持有的價值。藍色:這則訊息所訴求的價值。灰色:其他價值。", facts: () => [["持有藍色價值的人", `${M.SHARE} of ${M.CROWD_N}`]] },
  appeal: { text: "訴求:觸及受眾所持有的信念、價值或需求的選擇。持有它的人會轉向它。", facts: () => [["說服的方式", "ethos(人格)、logos(理性)、pathos(情感)"]] },
  occasion: { text: "三種脈絡:每一種都有時間、地點和場合。", facts: () => CX.map(c => [c.who.split(' ').pop(), `${c.time}, ${c.occasion}`]) },
  now: { text: "目前的脈絡(紅色):訊息此刻所處的情境。", facts: s => { const c = CX[M.ctxAt(s).k]; return [['time', c.time], ['place', c.place], ['occasion', c.occasion], ['form', c.form]]; } },
  listeners: { text: "每個脈絡帶來的受眾:國會山莊前的群眾、守在收音機旁的家庭、報紙讀者。", facts: () => [["每個脈絡", "圖中有 3 個"]] },
  message3: { text: "訊息,隨每個脈絡而改變形式:正式、平實、簡短。", facts: s => [['now', CX[M.ctxAt(s).k].form]] },
  floor4: { text: "一位作者和一群受眾。", facts: () => [['audience', "圖中有 8 個"]] },
  standing: { text: "作者的立場,由經驗、身分,以及與受眾共有的利害關係所建立。", facts: () => M.STANDING.map((n, i) => [`block ${i + 1}`, n]) },
  writer3: { text: "作者,透過受眾對他的了解和文本所顯示的內容而被感知。", facts: s => [['now', M.writerStep(M.U(s, 'writer'))]] },
  bias: { text: "帶有感情色彩的詞:流露出偏見的用字,可能讓作者失去最需要爭取的讀者的信任。", facts: () => [['example', "對另一方的嘲諷稱呼"]] },
  audience3: { text: "受眾,正在判斷在這個主題上能多信任這位作者。", facts: () => [["他們衡量", "立場、公平、用字"]] },
  cred: { text: "可信度:這群受眾對這位作者的信任程度。它隨立場而上升,隨帶有感情色彩的詞而下降。", facts: s => { const p = M.writerU(M.U(s, 'writer')); return [['credibility', `${Math.round(100 * Math.max(0, (smoothIn(M.U(s, 'writer')) - 0.55 * p.tip) * (1 - p.out)))}%`]]; } },
  banks: { text: "作者與受眾,雙方所知之間有一道落差。", facts: () => [["橋", "一個比喻"]] },
  pier: { text: "共同基礎:受眾已經知道或親身經歷過的事。比喻必須建立在它之上。", facts: () => [['example', "一張床墊、海上的一艘船"]] },
  plank: { text: "比喻:明喻、隱喻、類比或軼事,從作者的想法鋪向受眾的經驗。", facts: s => [['now', M.BRIDGES[M.bridgeAt(s).k].name], ['holds', M.BRIDGES[M.bridgeAt(s).k].holds ? 'yes' : 'no']] },
  message4: { text: "訊息,透過一個站得住腳的比喻而跨越。", facts: () => [['crosses', "只在共同基礎上"]] },
  floor5: { text: "兩個房間,兩群受眾。", facts: () => M.AUDS.map(a => [a.name, a.wants]) },
  claim: { text: "主張:兩個版本中相同的立場。", facts: () => [['changes', 'never']] },
  versions: { text: "兩個版本:圍繞同一個主張,為各自的受眾選擇證據、組織和語言。", facts: () => M.AUDS.map(a => [a.name, `${a.register}; ${a.wants}`]) },
  board: { text: "學校董事會:它收到的版本先提出主張,然後是成本與成果。", facts: () => [['register', M.AUDS[0].register]] },
  students: { text: "學生:他們收到的版本以一個關於他們自己早晨的問題開頭。", facts: () => [['register', M.AUDS[1].register]] },
  intro: { text: "引言:引導、吸引並聚焦受眾,方式有引文、引人好奇的陳述、軼事、問題、統計數據、背景或情境。", facts: () => [['steps', M.INTRO.join(', ')]] },
  thesis: { text: "論旨(thesis)。這裡它結束引言;論證文也可以把它留到結論。", facts: () => [['where', "引言或結論"]] },
  body: { text: "本論:推理脈絡,一段一段展開(第 3 章)。", facts: () => [['paragraphs', `圖中有 ${M.BODY_N} 個`]] },
  outro: { text: "結論:一個統一的結尾,說明重要性、建立連結、呼籲行動、留下一個意象,或呼應引言。", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "重新開始"]] },
  reader: { text: "讀者,由引言帶入,由結論帶出。", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "重新開始"]] },
  ground: { text: "共同立場:作者與持懷疑態度的讀者共有的價值,位於論證雙方之下。", facts: () => [['example', "we all want students safe on the way to school"]] },
  argument: { text: "作者的論證:它的各項主張,立場穩固。", facts: () => [['claims', '3']] },
  skeptics: { text: "持懷疑態度的讀者:論證最需要爭取的那部分受眾。", facts: () => [['objections', `${M.OBJ.n}`]] },
  objectionA: { text: "反對意見:讀者懷疑這個論證的理由。", facts: s => [['now', M.OBJECTIONS[M.objAt(s).k]]] },
  answer: { text: "在反對意見落下之前給出的回應:對其中屬實部分的讓步,以及反駁。", facts: s => [['now', M.ANSWERS[M.objAt(s).k]]] },
  draft: { text: "一份草稿,逐句排列,有一處要填空。", facts: () => [['sentences', "4 個,缺一個"]] },
  gap: { text: "空格:什麼合適,由題幹的目的與受眾決定,而不是由哪個句子整體上最好決定。", facts: () => [['test', "目標的兩個部分"]] },
  cands: { text: "四個選項。一個符合目的與受眾;其他的是好句子,卻做錯了事。", facts: s => { const i = [0, 1, 3, 2][M.fitAt(s).k]; return [['trying', `(${M.CANDS[i]})`], ['fits', i === M.FIT_KEY ? 'yes' : 'no']]; } },
};
function smoothIn(u) { return M.smooth(0.04, 0.42, u); }
