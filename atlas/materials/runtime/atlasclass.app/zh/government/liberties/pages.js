// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Dates, cases and numbers come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`, y = v => Math.floor(v);
const R = M.RELIG, B = M.BROWN, S = M.SEATS;
const incTable = `<table class="data"><tr><th>权利</th><th>案件</th><th>年份</th></tr>${M.INC.filter(r => ['speech', 'press', "信教自由", 'establishment', "非法证据排除规则", 'counsel', 'self-incrimination', "持有和携带武器", "过重罚金"].includes(r.right)).map(r => `<tr><td>${r.right} (${r.am})</td><td><i>${r.kase}</i></td><td>${r.year}</td></tr>`).join('')}</table>`;
const caseList = list => `<table class="data"><tr><th>案件</th><th>政府的做法</th><th>裁决</th></tr>${list.map(r => `<tr><td><i>${r.name}</i>, ${r.year}</td><td>${r.act}</td><td>${r.out}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "公民自由与公民权利", sub: "《权利法案》与平等保护",
    body: `
      <p class="lede">自由是对政府能对你做什么的限制。权利是政府会像对待其他所有人一样对待你的保证。</p>
      <p>在图中,联邦政府一次一个行动地向人民推进。每一次推进都被十块石板之一挡住:前十条修正案,即《权利法案》(<b>Bill of Rights</b>),于 ${M.RATIFIED} 批准。</p>
      <p><b>公民自由</b>是保护个人不受政府侵害的各项保护:发表言论、信仰宗教、出版、持有武器,以及被指控犯罪时受到公平对待。<b>公民权利</b>是防止歧视的保护:主要体现在第十四修正案的<b>平等保护条款</b>中,即无论种族、性别或其他群体身份如何,法律都平等对待所有人。</p>
      <p>两者都不是绝对的。最高法院逐案在每项自由与公共秩序和安全之间进行权衡,界线会随时间移动。本章依次讲述第一和第二修正案、《权利法案》如何开始约束各州、被告人的权利与隐私权,然后是赢得公民权利的运动、它们赢得的法律,以及有关平等保护和平权行动的案件。</p>
    `,
    cam: { target: [ST.bill, -1.2, 0.3], az: -10, el: 34, dist: 42 }, lit: 'a1', look: {}, scene: 'bill',
    fig: "对政府的十项限制",
  },
  {
    kicker: '3.1', title: "《权利法案》", sub: "对抗政府的自由权利",
    body: `
      <p class="lede">《权利法案》列出了联邦政府不得对个人做的事。</p>
      <p>反联邦主义者拒绝接受没有权利法案的宪法,联邦主义者则承诺补上。第一届国会提出了这些修正案;各州在 ${M.RATIFIED} 前批准了其中十条。点击石碑,了解它保护什么。</p>
      <ul>
        <li><b>I–IV</b>:表达与宗教自由、持有武器、住宅与人身(不受无理搜查和扣押)。</li>
        <li><b>V–VIII</b>:被告人的权利:正当程序,不受双重追诉,不被强迫自证其罪,获得由律师协助的迅速公开陪审团审判,不受残酷和异常的刑罚。</li>
        <li><b>IX</b>:列举某些权利,不得否定人民保有的其他权利。<b>X</b>:未授予联邦的权力,由各州或人民保留。</li>
      </ul>
      <p>按原文,《权利法案》只约束联邦政府:“<i>国会</i>不得制定……法律”。最高法院在 <i>Barron v. Baltimore</i>(1833)中即如此裁定。直到《第十四修正案》(1868)之后,法院才开始逐项权利地要求各州遵守(3.7)。</p>
      <p>法院通过<b>司法审查</b>保护这些自由:侵犯自由的法律会被裁定无效。考试会要求你指出情境涉及哪一条修正案,并说明如何用案例加以适用。</p>`,
    cam: { target: [ST.bill, -1.0, 0.5], az: 12, el: 30, dist: 38 }, lit: 'people', look: {}, scene: 'bill',
    fig: "前十条修正案",
  },
  {
    kicker: '3.2', title: "宗教自由", sub: "禁止设立国教与自由行使宗教",
    body: `
      <p class="lede">“国会不得制定关于确立宗教的法律,也不得禁止宗教的自由行使。”</p>
      <p>两个条款,方向相反。<b>确立条款</b>禁止政府资助或偏袒宗教(杰斐逊所说的“分离之墙”)。<b>自由行使条款</b>禁止政府惩罚宗教实践。政府必须走在两者之间的通道上:图中把每个案件带到法院划定的位置。</p>
      ${caseList(R)}
      <p><b><i>Engel v. Vitale</i></b>(必考):即使是自愿的、不属于特定教派、由州撰写并在公立学校带领的祈祷,也违反确立条款。<b><i>Wisconsin v. Yoder</i></b>(必考):威斯康星州不能强迫阿米什人的父母让孩子在八年级之后继续上学;阿米什人的生活方式比州在多一两年学校教育上的利益更重要。</p>
      <p>法院长期用 <i>Lemon</i> 三原则检验是否构成确立(世俗目的;主要效果既不促进也不抑制宗教;不过度牵连)。在 <i>Kennedy v. Bremerton School District</i>(2022)中,法院称其早已“摒弃 <i>Lemon</i>”:现在该条款要参照“历史实践和理解”来解读。辅导书可能仍在讲 <i>Lemon</i>;要了解它,也要知道它已不再是检验标准。</p>`,
    cam: { target: [ST.relig, -0.9, 0], az: -6, el: 30, dist: 38 }, lit: 'estab', look: {}, scene: 'relig',
    fig: "两堵墙之间",
  },
  {
    kicker: '3.3', title: "言论自由", sub: "象征性言论与校内言论",
    body: `
      <p class="lede">第一修正案保护的是表达,而不只是文字:为表明观点而佩戴、焚烧或展示某物,就是<b>象征性言论</b>。</p>
      <p>1965 年 12 月,爱荷华州得梅因的三名学生戴黑色臂章到学校,抗议越南战争,因此被停学。在 <b><i>Tinker v. Des Moines Independent Community School District</i></b>(${M.TINKER.year},${M.TINKER.vote},必考)中,法院裁定停学违宪:“很难说学生或教师一进校门就丧失了宪法赋予的言论或表达自由。”</p>
      <p>图中的学生戴着臂章走进校门,臂章原样未变。学校只有在学生言论会造成<b>严重干扰</b>学校秩序或侵犯他人权利时,才可限制;无声的臂章两者都没有。</p>
      <p>后来的案件划出了界限。学校可以惩罚集会上的下流言论(<i>Bethel v. Fraser</i>,1986),可以管控学校主办的报纸(<i>Hazelwood v. Kuhlmeier</i>,1988),也可以惩罚在学校活动中宣扬非法吸毒的言论(<i>Morse v. Frederick</i>,2007)。在校外,学校的权力较弱(<i>Mahanoy Area School District v. B.L.</i>,2021)。</p>
      <p>在校外,抗议时焚烧国旗受到保护(<i>Texas v. Johnson</i>,1989,5–4),就连针对公共议题的仇恨性纠察也受保护(<i>Snyder v. Phelps</i>,2011)。</p>`,
    cam: { target: [ST.gate, -0.4, 0], az: -22, el: 16, dist: 36 }, lit: 'students', look: {}, scene: 'gate',
    fig: "穿过校门",
  },
  {
    kicker: '3.3', title: "言论何时可被惩处", sub: "从“明显而即刻的危险”到“迫在眉睫的非法行为”",
    body: `
      <p class="lede">言论并非受到绝对保护。问题在于界线划在哪里,而法院移动过这条线。</p>
      <p>1917 年,查尔斯·申克邮寄传单,鼓动人们抵制征兵,并依 1917 年《间谍法》被定罪。在 <b><i>Schenck v. United States</i></b>(1919,必考)中,法院一致维持定罪:“每个案件的问题在于,所用的言辞,其使用的情境和性质,是否会造成<b>明显而即刻的危险</b>,引发国会有权防止的实质性祸害。”并且:“即便对言论自由给予最严格的保护,也不会保护一个人在剧院里谎称失火而引起恐慌。”</p>
      <p>这一标准让政府能惩罚范围很广的言论,即图中的红色区域。五十年后,<b><i>Brandenburg v. Ohio</i></b>(1969)收窄了它:鼓吹使用暴力或违法行为受到保护,“除非这种鼓吹旨在煽动或造成<b>迫在眉睫的非法行为</b>,并且很可能煽动或造成这种行为”。Brandenburg 是现行标准;<i>Schenck</i> 的标准是考试要求你说明的历史。</p>
      <p>其他一些言论从未受到保护,或受到的保护较少:真实威胁、淫秽内容、诽谤(书面的为 libel,口头的为 slander;对公职人员,只有明知故犯的“实际恶意”虚假陈述才可追究,<i>New York Times v. Sullivan</i>,1964),以及挑衅性言辞。政府还可以制定与内容无关的<b>时间、地点和方式</b>规则,例如游行许可。</p>`,
    cam: { target: [ST.tests, -1.3, 0], az: -8, el: 38, dist: 31 }, lit: 'zone', look: {}, scene: 'tests',
    fig: "范围在缩小",
  },
  {
    kicker: '3.4', title: "新闻自由", sub: "禁止事先限制",
    body: `      <p class="lede">政府可以对某些内容在发表之后加以惩处。但在发表之前就加以阻止,即<b>事先限制</b>,几乎从不被允许。</p>
      <p>${M.PRESS.dates[0]},《纽约时报》(<i>New York Times</i>)开始刊登<b>五角大楼文件</b>,这是国防部一份关于越南战争的机密历史记录。${M.PRESS.dates[1]},尼克松政府取得联邦法院命令,叫停这一系列报道,理由是它危害国家安全。《华盛顿邮报》(<i>Washington Post</i>)也被告上法庭。</p>
      <p>在<b><i>New York Times Co. v. United States</i></b>(${M.PRESS.dates[2]},${M.PRESS.vote},必学案例)中,最高法院以一份简短的不具名意见裁定报社胜诉:“任何事先限制表达的制度,来到本法院时都带着反对其合宪性的强烈推定”,而政府没有承担起沉重的举证责任。图中,红色的命令落在报社与读者之间,随后被撤销。</p>
      <p>该案以 <i>Near v. Minnesota</i>(1931)为基础,后者首次裁定州对新闻界的事先限制违宪。自由的新闻界使选民知情并制衡政府(即<b>监督者</b>),因此法院把阻止它的门槛定得很高;诽谤和其他损害可以事后处理。</p>`,
    cam: { target: [ST.press, -0.8, 0], az: -12, el: 18, dist: 42 }, lit: 'restraint', look: {}, scene: 'press',
    fig: "一项被撤销的限制",
  },
  {
    kicker: '3.5', title: "持有和携带武器的权利", sub: "Heller、McDonald、Bruen、Rahimi",
    body: `
      <p class="lede">“纪律良好的民兵是保障自由州安全所必需的,人民持有和携带武器的权利不得侵犯。”</p>
      <p>在美国历史的大部分时间里,法院很少谈及第二修正案。现在有四个案件界定了它;每当一个案件出现,图中网格的一个方格就会亮起。</p>
      <ul>
        <li><i>District of Columbia v. Heller</i>(2008,5–4):<b>个人</b>有权在家中持有手枪用于自卫,而不只是为了服民兵役。哥伦比亚特区属联邦,因此该裁决约束联邦政府。</li>
        <li><b><i>McDonald v. Chicago</i></b>(2010,5–4,必考):该权利通过《第十四修正案》被并入,约束各州和城市。芝加哥的手枪禁令被推翻。</li>
        <li><i>New York State Rifle &amp; Pistol Association v. Bruen</i>(2022,6–3):该权利延伸到在公共场所携带手枪;纽约不能要求申请执照须有“正当理由”。枪支法律必须符合美国管制枪械的历史传统。</li>
        <li><i>United States v. Rahimi</i>(2024,8–1):维持联邦法律,即缴除受家庭暴力限制令约束者的枪支。这项权利并非不受限制;有历史类比的限制是成立的(图中的蓝色)。</li>
      </ul>
      <p>这场争论是本章主题的缩影:个人自由对公共安全,由法院决定历史把界线划在哪里。</p>`,
    cam: { target: [ST.guns, -1.4, 0], az: -8, el: 36, dist: 32 }, lit: 'gunright', look: {}, scene: 'guns',
    fig: "该权利的适用范围",
  },
  {
    kicker: '3.6', title: "自由与秩序", sub: "在自由与公共安全之间权衡",
    body: `
      <p class="lede">每一起涉及公民自由的案件,都要在个人自由与政府维护秩序和安全的利益之间权衡。</p>
      <p>图中把案件逐个放到天平上,放在胜诉的一边:</p>
      <table class="data"><tr><th>案件</th><th>争议事项</th><th>胜诉方</th></tr>${M.BAL.map(k => `<tr><td><i>${k.name}</i>, ${k.year}</td><td>${k.t}</td><td>${k.w}</td></tr>`).join('')}</table>
      <p>政府需要多大的理由,取决于所涉的权利。若法律按内容限制言论,或涉及基本权利,则适用<b>严格审查</b>:政府必须为了compelling interest(迫切的政府利益),并以最窄的手段实现。对时间、地点和方式的内容中立规则,审查则较宽松。对于第二修正案,<i>Bruen</i> 案以历史与传统检验取代了这类权衡。</p>
      <p>考试会提到的两场争论:一是<b>第八修正案</b>与死刑(<i>Furman v. Georgia</i>,1972 年,判决当时的适用方式违宪;<i>Gregg v. Georgia</i>,1976 年,在新法规下重新允许),二是枪支管制和政府收集<b>数字元数据</b>(第二和第四修正案)究竟是促进公共安全,还是侵犯个人权利。</p>
      <p>战争和紧急状态曾使天平倾向秩序(<i>Schenck</i> 案;<i>Korematsu v. United States</i>,1944 年,日裔美国人拘禁获得支持)。在较平静的时期,最高法院常常转回保护自由。考试会要求你针对某个情境,说明裁决偏向了哪一方的利益以及原因。</p>`,
    cam: { target: [ST.balance, 0.4, 0], az: -4, el: 8, dist: 34 }, lit: 'balcase', look: {}, scene: 'balance',
    fig: "天平倾斜",
  },
  {
    kicker: '3.7', title: "选择性并入", sub: "权利法案适用于各州",
    body: `
      <p class="lede">第十四修正案(1868 年)规定,任何州都不得“未经正当法律程序,剥夺任何人的生命、自由或财产”。最高法院通过这一条款,把权利法案中的大部分权利逐项适用于各州。</p>
      <p>这一过程称为<b>选择性并入</b>:之所以是“选择性”,是因为最高法院在案件提出某项权利时才逐项审查,并判断它是否是美国司法制度的根本。图中在棋盘上展示一年的进程;每项权利在其案件出现时亮起。</p>
      ${incTable}
      <p><i>Gitlow v. New York</i>(1925 年)从言论自由开始。大多数刑事程序权利在 1960 年代的沃伦法院时期随之并入。<b><i>McDonald v. Chicago</i></b>(2010 年)并入了持枪权;<i>Timbs v. Indiana</i>(2019 年,9–0)并入了禁止过高罚款;<i>Ramos v. Louisiana</i>(2020 年)并入了严重犯罪须由陪审团一致裁决。</p>
      <p>有几项权利从未被并入:第三修正案(从未有案件出现)、第五修正案的大陪审团起诉(<i>Hurtado v. California</i>,1884 年)以及第七修正案的民事陪审团。各州可以不经大陪审团起诉,也可以不设陪审团审理民事诉讼。</p>
      <p>并入是联邦制的一次转变:它使联邦法院能够推翻侵犯自由的州法律。</p>`,
    cam: { target: [ST.incorp + 0.4, -0.2, 0], az: 0, el: 2, dist: 44 }, lit: 'incorporated', look: {}, scene: 'incorp',
    fig: "逐项权利,约束各州",
  },
  {
    kicker: '3.8', title: "被告人的权利", sub: "从搜查到量刑的正当程序",
    body: `
      <p class="lede">正当程序意味着,政府在剥夺任何人的生命、自由或财产之前,必须遵循公平的程序。对于被指控犯罪的人,有四条修正案具体规定了这些程序。</p>
      <ul>
        <li><b>第四修正案</b>:禁止不合理的搜查和扣押。根据<b>非法证据排除规则</b>,非法取得的证据不得在审判中使用;<i>Mapp v. Ohio</i>(1961 年)将其适用于各州。图中证据随之消失。</li>
        <li><b>第五修正案</b>:任何人“在任何刑事案件中,不得被迫自证其罪”。<i>Miranda v. Arizona</i>(1966 年,5–4):在羁押讯问之前,警方必须告知嫌疑人有权保持沉默并有权请律师(蓝色卡片)。</li>
        <li><b>第六修正案</b>:“获得律师协助的权利”。<b><i>Gideon v. Wainwright</i></b>(1963 年,9–0,必考):Clarence Gideon 请不起律师,在佛罗里达州因重罪受审时没有律师。最高法院裁定,各州必须为请不起律师的重罪被告提供律师,并推翻了 <i>Betts v. Brady</i>(1942 年)。图中一名律师来到被告身旁。</li>
        <li><b>第八修正案</b>:不得要求过高的保释金,不得处以过高的罚款,也不得施加残酷而不寻常的刑罚。</li>
      </ul>
      <p>这些例外在考试中同样重要:最高法院允许对非法证据排除规则设立“善意”例外(<i>United States v. Leon</i>,1984 年),并对 <i>Miranda</i> 规则设立公共安全例外(<i>New York v. Quarles</i>,1984 年)。两者都是在被告权利与公共安全之间取得平衡。</p>
      <p>第四修正案如今已延伸到数字生活:警方通常需要搜查令,才能搜查逮捕时扣押的手机(<i>Riley v. California</i>,2014 年);《爱国者法案》(2001 年)曾允许国家安全局大规模收集电话元数据,而《美国自由法案》(2015 年)终止了这种大规模收集。</p>`,
    cam: { target: [ST.accused, -0.6, 0], az: -10, el: 18, dist: 36 }, lit: 'accused', look: {}, scene: 'accused',
    fig: "搜查、讯问、审判、量刑",
  },
  {
    kicker: '3.9', title: "隐私权", sub: "Griswold、Roe、Casey 与 Dobbs",
    body: `
      <p class="lede">“隐私”一词并未出现在宪法中。隐私权是否包含在正当程序条款之中,是最高法院最具争议的问题之一。</p>
      <p>在 <i>Griswold v. Connecticut</i>(1965 年)中,最高法院推翻了禁止已婚夫妇使用避孕药具的法律,认为隐私权存在于数条修正案(第一、三、四、五、九条)的“半影”之中。</p>
      <p>这类权利是<b>未列举权利</b>。一些大法官认为它们隐含于预设了这些权利的修正案中;另一些则指向<b>第九修正案</b>,它规定列举某些权利不得否定人民保留的其他权利。利用正当程序条款保护这类权利免受任意立法侵害,称为<b>实质性正当程序</b>。</p>
      <p><b><i>Roe v. Wade</i></b>(1973 年,7–2)裁定,隐私权属于第十四修正案正当程序条款所保护的“自由”的一部分,涵盖女性决定堕胎的权利,并确立了三个孕期阶段的框架,规定各州何时可以管制。<i>Planned Parenthood v. Casey</i>(1992 年)保留了 Roe 案的核心,但以<b>不当负担</b>标准取代了孕期阶段划分。</p>
      <p><b>现行法律</b>:<i>Dobbs v. Jackson Women’s Health Organization</i>(2022 年 6 月 24 日)推翻了 <i>Roe</i> 和 <i>Casey</i>,就此问题以 5–4 作出裁决(维持密西西比州法律的表决为 6–3)。宪法并未赋予堕胎的权利;这一问题交还给人民及其民选代表。图中红色的保护在 2022 年终止,五十个州各自处理这一问题。</p>
      <p>从 2026 年秋季起,<i>Roe</i> 不再列入必考案例名单,但课程仍会提到 <i>Griswold</i>、<i>Roe</i> 和 <i>Dobbs</i>:要了解每个案件的裁决、推理(实质性正当程序与隐私),以及 <i>Dobbs</i> 推翻了 <i>Roe</i>。</p>`,
    cam: { target: [ST.privacy, -1.0, 0], az: 0, el: 4, dist: 35 }, lit: 'ribbon', look: {}, scene: 'privacy',
    fig: "一项被承认、随后被推翻的权利",
  },
  {
    kicker: '3.10', title: "平等保护", sub: "Brown v. Board of Education",
    body: `
      <p class="lede">第十四修正案禁止任何州“拒绝给予其管辖范围内的任何人法律的平等保护”。几十年来,最高法院对这一承诺的解读十分狭窄。</p>
      <p>在 <i>Plessy v. Ferguson</i>(${B.plessy},7–1)中,最高法院维持了路易斯安那州在火车车厢中实行隔离的法律:只要设施平等,隔离就合宪。“隔离但平等”成为种族隔离的法律依据,图中以红色表示。</p>
      <p>全国有色人种协进会(NAACP)在 Thurgood Marshall 的带领下,数十年来不断通过法庭提出挑战。在<b><i>Brown v. Board of Education</i></b>(${B.year},${B.vote},必考)中,首席大法官沃伦代表一致同意的最高法院写道:“隔离的教育设施本质上就是不平等的。”公立学校的种族隔离违反平等保护条款;<i>Plessy</i> 案在公共教育领域被推翻。</p>
      <p>墙倒下了,课桌却挪得很慢。一年后(<i>Brown II</i>,${B.ii}),最高法院命令“以审慎的速度”废除隔离,但许多南方州抵制了多年。执行靠的是总统(1957 年向小石城派出军队)、国会(1964 年《民权法案》切断对实行隔离学校的联邦经费)以及更多的诉讼。</p>
      <p>平等保护现在已不限于种族:以种族分类适用严格审查,以性别分类适用中度审查,其他大多数分类只需有合理依据。</p>`,
    cam: { target: [ST.brown, -1.0, 0], az: -10, el: 34, dist: 35 }, lit: 'wall', look: {}, scene: 'brown',
    fig: "从隔离到同处一室",
  },
  {
    kicker: '3.10', title: "《伯明翰监狱来信》", sub: "一场运动为直接行动提出的理由",
    body: `      <p class="lede">社会运动利用第一修正案的自由(言论、集会、请愿)来要求平等保护。</p>
      <p>1963 年 4 月,Martin Luther King Jr. 因违反法院命令、在阿拉巴马州伯明翰带领游行而被关进监狱。白人牧师们发表了一封信,称这些示威“不明智、不合时宜”。King 以<b>《伯明翰狱中书简》</b>作答,日期为 1963 年 4 月 16 日(必学文献):</p>
      <ul>
        <li>“任何地方的不公正,都是对所有地方公正的威胁。”</li>
        <li>“非暴力直接行动旨在制造这样一种危机、催生这样一种紧张,使一个一再拒绝谈判的社区被迫面对问题。”</li>
        <li>“我们从痛苦的经验中得知,自由从来不是压迫者自愿给予的;它必须由被压迫者去争取。”</li>
        <li>“人不仅有遵守正义之法的法律责任,也有道德责任。反过来,人也有不遵守不正义之法的道德责任。”</li>
      </ul>
      <p>论证是:种族隔离法不正义,等待已经失败,因此和平的<b>公民不服从</b>(公开接受处罚)是正当的。考试时,要把这封信与第十四修正案的承诺、第一修正案对抗议的保护,以及随后出台的法律联系起来(3.11)。</p>
      <p>图中展示了这条链条:运动的诉求(红色)抵达国会,成为法律(蓝色),并在最高法院接受检验。其他运动也走过同样的路径:妇女运动(全国妇女组织 National Organization for Women,成立于 1966 年)、反堕胎与支持堕胎选择权运动、残障人士权利运动、LGBTQ 权利运动。</p>`,
    cam: { target: [ST.chain - 2.5, -0.4, 0], az: -14, el: 14, dist: 33 }, lit: 'movement', look: {}, scene: 'chain',
    fig: "运动、法律、法院",
  },
  {
    kicker: '3.11', title: "政府的回应", sub: "民权法律与法院",
    body: `
      <p class="lede">三个部门都对民权运动作出了回应:国会立法,总统执法,法院维护这些法律。</p>
      <ul>
        <li><b>1964 年《民权法案》</b>(1964 年 7 月 2 日签署):禁止在公共场所(第二章)、接受联邦资金的项目中,以及在就业中(第七章)因种族、肤色、宗教、性别或原国籍而实行歧视。国会运用的是<b>商业权力</b>;最高法院在<i>Heart of Atlanta Motel v. United States</i>(1964)中支持了第二章。</li>
        <li><b>1965 年《选举权法案》</b>(1965 年 8 月 6 日),出台于塞尔马游行之后:在其覆盖的州中暂停使用识字测试(1970 年起在全国范围内禁止,1975 年成为永久性规定),并派遣联邦审查员登记选民。第 5 条要求有歧视历史的州在更改投票规则前先获得联邦<b>预先批准</b>;第 4(b) 条规定了哪些州适用的计算公式。该法在<i>South Carolina v. Katzenbach</i>(1966)中得到支持。</li>
        <li><b>第二十四修正案</b>(1964):联邦选举中不得征收人头税。</li>
        <li>1972 年《教育修正案》<b>第九条</b>:“在美国,任何人不得因性别而被排除在接受联邦财政援助的任何教育项目或活动之外、被剥夺其利益,或在其中受到歧视。”</li>
      </ul>
      <p><b>现行法律</b>:在<i>Shelby County v. Holder</i>(2013,5–4)中,最高法院认定第 4(b) 条的覆盖公式已经过时,将其废止。第 5 条仍然有效,但在国会制定新公式之前不覆盖任何州,因此预先批准已经停止。</p>
      <p>总统也采取行动:艾森豪威尔派兵使小石城中央高中实现种族融合(1957),行政命令也禁止联邦承包商实行歧视。</p>`,
    cam: { target: [ST.chain + 2, -0.4, 0], az: 10, el: 14, dist: 36 }, lit: 'congress', look: {}, scene: 'chain',
    fig: "诉求成为法律",
  },
  {
    kicker: '3.12', title: "多数人与少数人的权利", sub: "《解放黑奴宣言》及其后",
    body: `
      <p class="lede">多数人统治,但宪法和法院保护少数人不受多数人侵害。对此最长久的考验就是种族问题。</p>
      <p>1863 年 1 月 1 日,南北战争期间,林肯总统发布了<b>《解放黑奴宣言》</b>(必读文件)。他凭借总司令的战争权力,宣布当时处于叛乱状态的各州中所有被奴役的人“现在并且从此永远自由”。它只适用于仍在叛乱的地区,不适用于忠于联邦的蓄奴州,也不适用于联邦控制的田纳西,而且只有随着联邦军队推进才能执行。</p>
      <p>要让自由在各地永久确立,需要<b>第十三修正案</b>(1865):“奴隶制和强制劳役,除作为对依法定罪的犯罪的惩罚外,不得在美国境内存在。”第十四修正案(1868)承诺了公民身份、正当程序和平等保护;第十五修正案(1870)则保证不分种族的投票权。</p>
      <p>图中展示了这条时间线。这些承诺之后是<i>Plessy</i>(1896)和近一个世纪的种族隔离,然后才有<i>Brown</i>(1954)以及 1964 年和 1965 年的法律。写下来的权利,需要运动、国会和法院来使其落实。</p>
      <p>多数统治与少数权利之间的张力贯穿本单元:<i>Brown</i>推翻了多数人通过的种族隔离法;<i>Yoder</i>保护了一个宗教少数群体;<i>Tinker</i>保护了几名学生对抗学校董事会。</p>`,
    cam: { target: [ST.long, -1.2, 0], az: 0, el: 4, dist: 35 }, lit: 'emancipation', look: {}, scene: 'long',
    fig: "从解放黑奴到民权法律",
  },
  {
    kicker: '3.12', title: "种族与选区", sub: "Shaw v. Reno",
    body: `
      <p class="lede">划分选区以帮助少数群体选出自己的候选人,可以保护少数群体的权利,但按种族划分选民也会引发平等保护问题。</p>
      <p>1990 年人口普查后,北卡罗来纳州划出了第二个黑人占多数的选区,即第 12 选区:长约 160 英里,有些地方窄得不过和它沿着的公路一样宽。白人选民提起诉讼。在<b><i>Shaw v. Reno</i></b>(${M.SHAW.year},${M.SHAW.vote},必读)中,最高法院认定,如果一个选区形状怪异到只能用种族来解释,就是<b>种族选区划分不公</b>,须依平等保护条款接受严格审查。</p>
      <p>图中是一个假设的州,有 ${M.GRID.w * M.GRID.h} 个选区单元,其中 ${pc(M.SH_ALL)} 个主要是少数群体居住区(蓝色)。紧凑的选区中蓝色占 ${pc(M.SH_COMPACT)};沿着该群体居住带划出的选区中蓝色占 ${pc(M.SH_SNAKE)}。形状与种族合在一起,正是<i>Shaw</i>所关注的。</p>
      <p>张力在于:《选举权法案》禁止稀释少数群体的选票,这可能需要设立这类选区,而平等保护条款则限制以种族为依据划分选区。<b>现行法律</b>:在<i>Louisiana v. Callais</i>(4 月 29 日,${M.SHAW.callais},6–3)中,最高法院认定路易斯安那州的第二个黑人占多数的选区是违宪的种族选区划分不公,因为《选举权法案》第 2 条并不要求设立它,并对第 2 条何时要求设立此类选区设定了更严格的条件。</p>`,
    cam: { target: [ST.districts, -1.6, 0.6], az: -6, el: 50, dist: 31 }, lit: 'district', look: {}, scene: 'districts',
    fig: "按种族划定的选区",
  },
  {
    kicker: '3.13', title: "平权行动", sub: "从 Bakke 案到 Students for Fair Admissions 案",
    body: `
      <p class="lede"><b>平权行动</b>是指考虑种族、族裔、性别或其他特征的政策,目的是补救过去的歧视或差距,或使学校或职场更加多元。在平等保护之下,最高法院已对其加以限缩,在大学招生方面则已将其终结。</p>
      <ul>
        <li><i>Regents of the University of California v. Bakke</i>(${S.bakke}):加州大学戴维斯分校医学院在 ${S.n} 个名额中为特别招生项目保留了 ${S.reserved} 个。僵硬的种族<b>配额</b>违反平等保护;但种族可以作为众多因素之一(每个座位上的红色小片)。</li>
        <li><i>Grutter v. Bollinger</i>(${S.grutter},5–4):支持密歇根大学法学院的个案审查,即把种族作为促进多元的“加分项”。同一天,<i>Gratz v. Bollinger</i>推翻了该校本科学院为种族自动加分的做法。</li>
        <li><b>现行法律</b>:<i>Students for Fair Admissions v. Harvard</i>和<i>v. University of North Carolina</i>(6 月 29 日,${S.sffa};6–2 和 6–3)认定,考虑种族的招生项目违反平等保护条款(以及第六章)。大学仍可考虑申请人自己陈述的种族如何影响了其生活。</li>
      </ul>
      <p>图中,保留的座位在 ${S.bakke} 中下沉,每个座位上的小片在 ${S.sffa} 中消失。这场争论的一方是机会平等、对过去歧视的补救和多元,另一方是政府不应按种族给人分类的原则。</p>`,
    cam: { target: [ST.seats, -1.4, 0.4], az: -10, el: 44, dist: 29 }, lit: 'quota', look: {}, scene: 'seats',
    fig: "一个 100 人的班级",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const relNow = s => R[M.relAt(M.clk(s, 'relig')).k];
const gunNow = s => M.gunYear(M.clk(s, 'guns'));
const balNow = s => M.BAL[M.balAt(M.clk(s, 'balance')).k];
export const PLATES = {
  ...Object.fromEntries(M.AMEND.map(([n, short, text], i) => [`a${i + 1}`, { text, facts: () => [['amendment', n], ['protects', short.toLowerCase()], ['ratified', M.RATIFIED]] }])),
  gov: { text: "联邦政府。每一次蓝色的推进代表它的一项行动;每一项都被它所侵犯的修正案挡住。自由是对政府的限制。", facts: s => [["正在审理", `第 ${M.AMEND[M.billAt(M.clk(s, 'bill')).k][0]} 修正案`]] },
  people: { text: "《权利法案》所保护的个人。通过第十四修正案,其大部分保护现在对各州同样有效。", facts: () => [['amendments', `${M.AMEND.length}`], ['ratified', M.RATIFIED]] },
  estab: { text: "政府不得资助、出资支持或偏袒宗教。越过这堵墙的政府行为会被判定无效。", facts: () => [["在此被推翻的案件", R.filter(r => r.x === -1).map(r => r.name.split(' v. ')[0]).join(', ')], ["现行标准", "历史与传统(Kennedy,2022)"]] },
  freeex: { text: "政府不得禁止宗教活动。适用于所有人的中立法律通常是允许的(Smith 案);针对某种信仰的法律,或在缺乏足够强的理由时加重信仰负担的法律,则不被允许。", facts: () => [["在此被推翻的案件", R.filter(r => r.x === 1).map(r => r.name.split(' v. ')[0]).join(', ')]] },
  relcases: { text: "每个案件放在最高法院所定的位置:被判无效的靠在墙上,行为被允许的则放在通道里。", facts: s => { const r = relNow(s); return [['case', `${r.name}, ${r.year}`], ['action', r.act], ['ruling', r.out]]; } },
  gate: { text: "校门:学生进入校园后并不会“丧失其宪法权利”,但在校内,如果言论会严重扰乱学校秩序,学校可以加以限制。", facts: () => [['case', `Tinker v. Des Moines,${M.TINKER.year}`], ['vote', M.TINKER.vote]] },
  students: { text: "学生们,有些人佩戴黑色臂章抗议越南战争。臂章是象征性言论,沉默而平和:受到保护。", facts: () => [['armbands', `${M.TINKER.bands.length} of ${M.TINKER.n}`], ['test', "实质性干扰"]] },
  allspeech: { text: "所有言论默认受到保护。在红色区域之外,政府不得因言论的内容而惩罚它,无论它多么令人反感。", facts: () => [["同样不受保护", "真实威胁、淫秽、诽谤、挑衅性言辞(fighting words)"]] },
  zone: { text: "政府可以因其危险性而惩罚的言论。按 Schenck 案的“明显而即刻的危险”标准,这个区域很宽;按 Brandenburg 案,只包括针对并可能引发迫在眉睫的非法行为的言论。", facts: s => { const v = M.testYear(M.clk(s, 'tests')); return [['year', `${y(v)}`], ['test', M.testName(v)]]; } },
  pegs: { text: "四类言论,按它们离即刻引发非法行为有多近来排列。随着区域缩小,其中三类变为受保护;现在只有煽动人群发动攻击仍留在区域内。", facts: s => { const r = M.testR(M.testYear(M.clk(s, 'tests'))); return M.PEGS.map(p => [p.t, p.r < r ? 'punishable' : 'protected']); } },
  track: { text: "发表:从新闻界到读者。", facts: s => [['date', M.PRESS.dates[M.pressPhase(M.clk(s, 'press'))]]] },
  restraint: { text: "事先限制:在发表之前禁止出版的命令。它在合宪性上面临很强的反对推定,政府必须承担沉重的举证责任才能证明其正当。", facts: () => [['ordered', M.PRESS.dates[1]], ['lifted', M.PRESS.dates[2]]] },
  scotus: { text: "New York Times Co. v. United States:最高法院以简短的法庭意见(per curiam)裁定政府未能完成举证责任;报道得以恢复发表。", facts: () => [['decided', M.PRESS.dates[2]], ['vote', M.PRESS.vote]] },
  gungrid: { text: "权利约束谁(行)以及在何处(列)。", facts: () => [['rows', "联邦;州和地方"], ['columns', "在家中;在公共场所"]] },
  gunright: { text: "最高法院认定第二修正案适用的情形,每个方块按其案件的年份依次升高。", facts: s => { const v = gunNow(s), k = M.gunCase(v); return [['year', `${y(v)}`], ['latest', k ? `${k.name}, ${k.year}` : "暂无"]]; } },
  gunlimits: { text: "Rahimi(2024)维持了一项联邦法律,该法律剥夺受家庭暴力限制令约束者持枪的权利:有历史类比依据的规制是成立的。", facts: () => [['case', "United States v. Rahimi,2024"], ['vote', '8–1']] },
  guntime: { text: "界定现代第二修正案的四个案件。", facts: () => M.GUNCASES.map(k => [`${k.name}, ${k.year}`, k.vote]) },
  fulcrum: { text: "法院在自由与公共秩序和安全之间权衡。天平倾向哪一边,取决于权利、案情和时代。", facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ['prevailed', k.w]]; } },
  libpan: { text: "个人的自由。", facts: () => [["在此胜诉的案件", M.BAL.filter(k => k.side === 1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  ordpan: { text: "公共秩序与安全。", facts: () => [["在此胜诉的案件", M.BAL.filter(k => k.side === -1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  balcase: { text: "现在放上天平的案件,落在胜诉的一方。", facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ["面临风险", k.t], ['prevailed', k.w]]; } },
  fourteenth: { text: "1868 年批准的第十四修正案:“任何州也不得未经正当法律程序,剥夺任何人的生命、自由或财产。”这一条款是《权利法案》适用于各州的途径。", facts: () => [['ratified', `${M.FOURTEENTH}`]] },
  incorporated: { text: "每项权利从其案件裁定它约束各州的那一年起算。选择性:随案件出现,一次一项权利。", facts: s => { const v = M.incYear(M.clk(s, 'incorp')), l = M.incLast(v); return [['year', `${y(v)}`], ["已并入(所示)", `${M.incCount(v)} of ${M.INC.length}`], ['latest', l ? `${l.right}: ${l.kase}, ${l.year}` : '—']]; } },
  notinc: { text: "从未被纳入的权利:它们只约束联邦政府。", facts: () => M.NOT_INC.map(r => [`${r.am}: ${r.right}`, r.why]) },
  path: { text: "一起刑事案件,从搜查到量刑。在每个阶段,都有一条修正案保障正当程序。", facts: () => M.STAGES.map(st => [st.at, `第 ${st.am} 修正案`]) },
  ...Object.fromEntries(M.STAGES.map((st, k) => [`st${k}`, { text: `${st.at[0].toUpperCase() + st.at.slice(1)}: ${st.what}.`, facts: () => [['amendment', st.am], ['case', st.kase]] }])),
  accused: { text: "被告,连同非法获取的证据(被丢弃:非法证据排除规则)、米兰达警告(蓝色卡片),以及在审判时由州提供的律师。", facts: s => { const st = M.STAGES[M.accStage(M.accAt(M.clk(s, 'accused')).s)]; return [['stage', st.at], ['amendment', st.am], ['case', st.kase]]; } },
  ribbon: { text: "宪法上的堕胎权,从 Roe(1973)到 Dobbs(2022):在 Roe 的三阶段框架下较高,在 Casey 的“不当负担”标准下较低,后者允许更多监管。", facts: () => [['recognised', "Roe v. Wade,1973,7–2"], ['overruled', "Dobbs,2022 年 6 月 24 日"]] },
  griswold: { text: "Griswold v. Connecticut(1965):隐私权,保护已婚夫妇使用避孕用品。Dobbs 案并未推翻它。", facts: () => [['year', '1965']] },
  privcases: { text: "四个案件,按时间顺序。", facts: () => M.PRIV.map(p => [`${p.name}, ${p.year}`, p.t]) },
  states: { text: "自 Dobbs 案以来,由各州通过自己的法律和宪法来决定。", facts: () => [['states', '50']] },
  wall: { text: "“隔离但平等”:法律上的种族隔离,在 Plessy v. Ferguson(1896)中被维持,并在 Brown(1954)中被判定公立学校中的隔离违宪。", facts: s => { const b = M.brownAt(M.clk(s, 'brown')); return [['now', b.wall < 0.5 ? `Plessy, ${B.plessy}` : `Brown, ${B.year}`], ["Brown 案表决", B.vote]]; } },
  rooms: { text: "两所学校,两个群体的学生;Brown 案之后,变成一所。废除隔离进展缓慢:“以所有审慎的速度”(Brown II,1955)。", facts: () => [['pupils', '24'], ["Brown II", `${B.ii}`]] },
  movement: { text: "一场社会运动:游行、抵制、静坐和书信,借助第一修正案推动平等保护。", facts: s => [['now', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].move]] },
  congress: { text: "国会把诉求变成法律:《民权法案》(1964)、《选举权法案》(1965)、第九条(Title IX,1972)。", facts: s => [['law', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].law]] },
  court: { text: "最高法院裁定法律是否合宪,以及它的适用范围有多大。", facts: s => [['ruling', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].court]] },
  demand: { text: "诉求(红色)传到国会,再以法律(蓝色)的形式出来,等待法院检验。", facts: s => { const e = M.CHAIN[M.chainAt(M.clk(s, 'chain')).k]; return [['movement', e.move], ['law', e.law]]; } },
  events: { text: "从《权利法案》到民权法律的里程碑。灰色的 Plessy 是一次倒退。", facts: () => M.LONG.map(e => [`${e.year}`, e.t]) },
  emancipation: { text: "《解放黑奴宣言》(1863 年 1 月 1 日)解放了叛乱各州中的奴隶;第十三修正案(1865 年 12 月 6 日批准)在全美国废除了奴隶制。", facts: () => [['proclamation', "1863 年 1 月 1 日"], ["第13修正案", "1865 年 12 月 6 日"]] },
  voters: { text: `一个假想的州,有 ${M.GRID.w * M.GRID.h} 个选区;蓝色选区主要居住着一个少数群体,沿一条蜿蜒的带状区域分布。`, facts: () => [["蓝色选区", `${M.MINOR.size} of ${M.GRID.w * M.GRID.h}`], ['share', pc(M.SH_ALL)]] },
  district: { text: "一个有 24 个选区的选举区:先画得紧凑,再沿着带状区域划分。只能用种族来解释的形状,按 Shaw v. Reno 案属于种族选区划分不公(racial gerrymander)。", facts: () => [['compact', `${pc(M.SH_COMPACT)} blue`], ["按种族划定", `${pc(M.SH_SNAKE)} blue`]] },
  seats: { text: "一所医学院新生班的 100 个名额。", facts: s => [['year', `${M.seatsAt(M.clk(s, 'seats')).year}`]] },
  quota: { text: `加州大学戴维斯分校为特殊招生项目预留了 ${S.n} 个名额中的 ${S.reserved} 个。Bakke(1978)案否定了这一配额。`, facts: () => [['reserved', `${S.reserved} of ${S.n}`], ["被裁定无效", `${S.bakke}`]] },
  plus: { text: "把种族作为对每位申请人审查中的众多因素之一,曾被 Bakke 案和 Grutter 案允许,后被 SFFA v. Harvard(2023)案在大学招生中终止。", facts: () => [['allowed', `${S.bakke}–${S.sffa}`], ['ended', `${S.sffa} 年 6 月 29 日`]] },
};
