// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f1 = x => x.toFixed(1), pc = x => `${x.toFixed(1)}%`;
const T = M.TRUE_P, E = M.MOE, PS = M.PHAT.sample, PB = M.PHAT.bias;
const miss = PS.findIndex(p => Math.abs(p - T) > E);
const trust = y => M.TRUST.find(([x]) => Math.floor(x) === y)[1];
const W = M.WORD, R = M.ROUNDS;
const moeRow = `<table class="data"><tr><th>样本量 <i>n</i></th>${M.MOEN.marks.map(n => `<td>${n.toLocaleString('en-US')}</td>`).join('')}</tr><tr><th>误差范围</th>${M.MOEN.marks.map(n => `<td>±${f1(M.moe(n))}</td>`).join('')}</tr></table>`;
const splitTable = `<table class="data"><tr><th></th>${['national', 'states', 'private'].map(h => `<th>${h}</th>`).join('')}</tr>${M.SPLIT.map(s => `<tr><th>${s.name}</th>${s.n.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
// Adam Smith, The Wealth of Nations (1776), quoted from the Project Gutenberg text (ebook 3300)
const SMITH1 = "我们期望得到晚餐,并非出于屠夫、酿酒师或面包师的恩惠,而是出于他们对自身利益的考虑。";
const SMITH2 = "他只想着自己的收益;在这一点上,正如在许多其他情形中一样,他被一只看不见的手引导着,去促成一个并非出自他本意的目的。";

export const PAGES = [
  {
    kicker: "第 4 章", title: "美国的政治意识形态与信念", sub: "美国人相信什么、如何形成这些信念,以及我们如何得知",
    body: `
      <p class="lede">公众舆论是公众对政府和政治的看法。政治意识形态是一套关于政府应当做什么的前后一致的信念。</p>
      <p>没有人能询问每一位选民,所以舆论是通过询问少数人来衡量的。图中是一个假设的由 ${M.N_POP.toLocaleString('en-US')} 名选民组成的选民群体,每人一个球;红球代表认可总统工作表现的人,共 ${pc(T)} 个。民调员随机挑出其中 ${M.POLL.n} 人,将他们在托盘中分类,并报告认可者的占比。</p>
      <p>每个样本仅凭偶然都会与真实值略有偏差。反复抽样,估计值会堆积在 ${pc(T)} 附近,${M.POLL.k} 个中有 ${M.HITS.sample} 个落在其 ±${f1(E)} 个百分点之内,即蓝色阴影带。这个 ±${f1(E)} 就是民调的<b>误差范围</b>。</p>
      <p>本章从大多数美国人共有的价值观(4.1)以及其中一项价值观背后亚当·斯密的经济思想讲起。接着讲人们如何形成信念(4.2 至 4.4),民调如何衡量舆论以及如何评判民调(4.5、4.6),以及自由派、保守派和自由意志主义意识形态如何塑造政党及其经济与社会政策(4.7 至 4.10)。</p>`,
    cam: { target: [ST.sample - 1.5, -0.4, 0], az: -6, el: 20, dist: 41 }, lit: 'estimates', look: {}, scene: 'sample',
    fig: "随机样本及其误差范围",
  },
  {
    kicker: '4.1', title: "美国人对政府的态度", sub: "共同的核心价值观,有不同的解读",
    body: `
      <p class="lede">大多数美国人共有一套<b>核心价值观</b>。他们对这些价值观要求政府做什么则有分歧。</p>
      <p>AP 框架列出了四项:</p>
      <ul>
        <li><b>个人主义</b>:每个人都能通过自己的选择塑造自己的生活和命运。</li>
        <li><b>机会平等</b>:所有人都有平等的竞争机会。这不是<i>结果</i>平等:起跑公平,但不一定同时到达终点。</li>
        <li><b>自由企业</b>:追求自身利益、竞争、资源的有效配置,以及政府对市场的有限监管,正如亚当·斯密在《国富论》(<i>The Wealth of Nations</i>)中所主张的(见下一页)。</li>
        <li><b>法治</b>:每个人,即使是掌权者,都必须遵守同样的法律,并对其负责。在 <i>United States v. Nixon</i>(1974)案中,最高法院一致裁定总统必须交出水门事件的录音带。</li>
      </ul>
      <p>这些价值观建立在宪法所体现的<b>有限政府</b>理念之上(第 1 章):政府的权力是被列举、被划分、被制衡的。</p>
      <p>对同一价值观的不同<b>解读</b>会带来对政府的不同看法。对一位公民来说,机会平等意味着政府应当资助学校和职业培训,让每个人站在同一起点;对另一位公民来说,则意味着政府只应清除法律障碍,然后退到一边。两者都主张同一价值观。考试题常描述这样的情境,并问它体现了哪项价值观。</p>`,
    cam: { target: [ST.values, 0.2, 0], az: -10, el: 10, dist: 37 }, lit: 'free', look: {}, scene: 'values',
    fig: "四项核心价值观",
  },
  {
    kicker: '4.1', title: "亚当·斯密与自由企业", sub: "自身利益与竞争,由一只看不见的手引导",
    body: `<p class="lede">在《国富论》(<i>The Wealth of Nations</i>,1776 年)中,苏格兰哲学家亚当·斯密主张:使国家富裕的是自由市场,而不是政府的指令。</p>
      <p>交换靠<b>自利</b>运转。出自第一篇第二章:</p>
      <blockquote>“${SMITH1}”</blockquote>
      <p><b>竞争</b>让自利不至于失控。图中(价格为假设)A 面包店每个面包定价 $${M.MKT.pHigh.toFixed(2)},B 面包店只收 $${M.MKT.pB.toFixed(2)}。顾客都去了 B。为了把顾客赢回来,A 必须把价格降到 $${M.MKT.pB.toFixed(2)}。没有官员来定价:每位面包师为了获利,最终都把顾客服务好了。劳动力、面粉和烤炉流向最能用好它们的人:这就是<b>资源的有效配置</b>。</p>
      <p>出自第四篇第二章,谈商人投资自己的资本:“${SMITH2}”</p>
      <p>斯密并不是要取消政府。在第四篇第九章中,他给君主规定了三项职责:抵御其他国家的侵略,“严格的司法管理”(法院与法治),以及兴办某些私人不会兴建的公共工程和公共机构。除此之外,他主张<b>政府对市场的监管应当有限</b>。</p>
      <p>斯密的原则构成了<b>自由企业</b>,这是核心价值观之一。保守派和自由意志主义者最倚重这些原则;自由派接受市场,但主张加强监管来纠正市场失灵(4.9)。</p>`,
    cam: { target: [ST.market, -0.4, 0], az: -6, el: 18, dist: 38 }, lit: 'bakeryA', look: {}, scene: 'market',
    fig: "竞争决定价格",
  },
  {
    kicker: '4.2', title: "政治社会化", sub: "人们如何形成自己的政治信念",
    body: `<p class="lede"><b>政治社会化</b>是个人形成政治信念、价值观、意见和行为的过程。</p>
      <p>没有人生来就有意识形态。它是从一个人周围的<b>社会化机构</b>那里学来的,也就是图中的各个圆环:</p>
      <ul>
        <li><b>家庭</b>:最先,通常也最有影响力,尤其是对政党认同。孩子长大后常常和父母支持同一个政党。</li>
        <li><b>学校</b>:公民课、效忠誓词、学生自治会,以及养成遵守规则和参加选举的习惯。</li>
        <li><b>同伴</b>:朋友和同事,在青少年期和成年期更重要。</li>
        <li><b>媒体</b>:新闻、娱乐和社交媒体;人们越来越倾向于选择与自己观点一致的信息来源。</li>
        <li><b>社会环境</b>,包括公民组织和宗教组织:教会、童子军、工会、俱乐部。</li>
      </ul>
      <p>图中跟随一个人,从 ${M.SOC.a0} 岁到 ${M.SOC.a1} 岁。每个蓝色信息的大小表示该机构在那个年龄说话的力度:早年家庭的声音最大,之后是同伴和媒体,20 岁时还有一次来自重大<b>事件</b>的冲击(4.4)。</p>
      <p>社会化也发生在国家层面。美国的政治文化由其民主理想、原则和核心价值观所界定,并通过<b>全球化</b>(贸易、旅行、移民、互联网)既影响了其他国家的价值观,也受到它们的影响。</p>`,
    cam: { target: [ST.social, -1.4, 0], az: -4, el: 34, dist: 38 }, lit: 'person', look: {}, scene: 'social',
    fig: "社会化的媒介",
  },
  {
    kicker: '4.3', title: "意识形态的变化", sub: "代际效应与生命周期效应",
    body: `<p class="lede">两个社会因素塑造一个人意识形态的发展:出生的时间,以及人生所处的阶段。</p>
      <ul>
        <li><b>世代效应</b>:同龄人共同经历的事。年轻时遇到的事件可以给整整一代人留下终身印记。在大萧条和新政时期成年的美国人,此后几十年都倾向于民主党。</li>
        <li><b>生命周期效应</b>:人在不同人生阶段遇到的经历:第一份工作、纳税、买房、养育子女、靠社会保障和医疗保险退休。无论哪一代,关注的问题都会随阶段而变。</li>
      </ul>
      <p>图是假设的。自称保守的人所占比例随年龄缓慢上升,对所有人都是如此:这是生命周期效应。在 ${M.COH.event} 年发生了一件重大事件。对于 ${M.COH.A} 年出生、当时 ${M.COH.event - M.COH.A} 岁的人来说,只是短暂的下降,之后观点恢复。对于 ${M.COH.B} 年出生、当时 ${M.COH.event - M.COH.B} 岁的人来说,红色曲线在其余的人生中一直低了 ${M.COH.shift} 个百分点:这是世代效应。</p>
      <p>要区分两者,就比较<i>同一年龄</i>的各个群体。如果一个群体只在年轻时不同,后来趋于一致,那就是生命周期效应。如果某一代人在每个年龄都不同,那就是世代效应。考试中的数据题常给出这类图:描述趋势,再说明它体现哪种效应。</p>`,
    cam: { target: [ST.cohort, 0, 0], az: -4, el: 4, dist: 29 }, lit: 'cohortB', look: {}, scene: 'cohort',
    fig: "两个逐渐变老的同期群",
  },
  {
    kicker: '4.4', title: "政治事件与意识形态", sub: "战争、丑闻、袭击与危机",
    body: `
      <p class="lede">重大政治事件会影响个人的政治态度,这就是政治社会化的作用;而社会化反过来塑造意识形态。</p>
      <p>这张图用的是真实数据。自 1958 年以来,调查一直在问美国人,他们有多常相信华盛顿的政府会做正确的事。红线是回答“几乎总是”或“大多数时候”的比例。</p>
      <ul>
        <li>${M.TRUST_PEAK.year} 年为 ${M.TRUST_PEAK.v}%,${M.TRUST_FIRST.year} 年为 ${trust(1958)}%。随后是越南战争、城市骚乱和<b>水门事件</b>:1974 年为 ${trust(1974)}%,1980 年为 ${trust(1980)}%。</li>
        <li>部分回升:1984 年为 ${trust(1984)}%,2000 年为 ${trust(2000)}%。</li>
        <li><b>9·11 袭击</b>之后,出现了团结在国旗之下的现象:盖洛普在 ${M.GALLUP_2001.when} 年测得 ${M.GALLUP_2001.v}%,2002 年的选举调查为 ${trust(2002)}%。</li>
        <li>在伊拉克战争和 2008 年<b>金融危机</b>中一路下降:2008 年为 ${trust(2008)}%。自 2012 年以来一直在 20% 左右;${M.TRUST_LAST.when} 年为 ${M.TRUST_LAST.v}%。</li>
      </ul>
      <p>事件对不同人的影响并不均等。在水门事件期间成年的一代人,很早就学会了不信任(这是一种代际效应,见 4.3)。丑闻或战争也可能使整个政党分裂:越南战争使民主党在 1968 年分裂。</p>
      <p>要注意数据的局限。这些数据来自不同的机构:到 2012 年为美国全国选举研究(ANES),之后为皮尤研究中心,后者自 2020 年起在线上开展调查。资料来源:皮尤研究中心,“Public Trust in Government: 1958–2025”(2025 年 12 月)。</p>`,
    cam: { target: [ST.trust, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'trustline', look: {}, scene: 'trust',
    fig: "1958 年以来对政府的信任",
  },
  {
    kicker: '4.5', title: "测量民意", sub: "科学的民意调查",
    body: `
      <p class="lede"><b>科学民意调查</b>向精心挑选的样本提出措辞严谨的问题,并只报告它所能支持的结论。</p>
      <p>AP 课程框架列出了四种类型:</p>
      <ul>
        <li><b>意见调查</b>衡量人们对各种议题的看法:对总统的支持度、对某项法案的支持。</li>
        <li><b>基准调查</b>建立对某位候选人的基线看法,通常在竞选活动开始时进行。</li>
        <li><b>跟踪调查</b>追踪竞选期间人们对候选人看法的变化,每隔几天就询问一个新的样本。</li>
        <li><b>出口民调</b>在选民离开投票站时询问他们,了解他们为什么那样投票。(入场民调则在选民到达时进行同样的调查,如艾奥瓦州的党团会议。)</li>
      </ul>
      <p>核心是<b>随机样本</b>:总体中的每个成员都有同等的被选中机会,因此样本具有<b>代表性</b>。一次大约 1,000 名随机抽取的成年人的<b>大规模调查</b>,就能描述一个拥有超过 250 million 成年人的国家。<b>焦点小组</b>是十几个人在主持人带领下的讨论,能说明人们为什么那样想,但样本太小、挑选的人也太有针对性,无法衡量有多少人这样想。</p>
      <p>即使是完美的随机样本,也会有一点偏差:这就是<b>抽样误差</b>。图中抽取了 ${M.POLL.k} 个大小为 ${M.POLL.n} 的随机样本;它们在真实值 ${pc(T)} 附近,从 ${pc(Math.min(...PS))} 到 ${pc(Math.max(...PS))} 不等。样本 ${miss + 1}(${pc(PS[miss])})落在区间之外:大约每 20 个样本中就有 1 个。</p>`,
    cam: { target: [ST.sample - 1.4, -0.4, 0], az: 14, el: 16, dist: 46 }, lit: 'draw', look: {}, scene: 'sample',
    fig: "每个样本都有一点偏差",
  },
  {
    kicker: '4.5', title: "误差范围", sub: "随机样本可能偏离多远",
    body: `<p class="lede"><b>误差范围</b>表示,仅由于抽样,民调结果可能偏离真实值多远。</p>
      <p>民调机构报告 95% 的误差范围:每 100 个样本中,有 95 个的结果会落在其中。对于来自 <i>n</i> 人随机样本的百分比,它最大可以达到</p>
      <div class="eq">误差范围 = ±1.96 × √(0.25 / <i>n</i>) ≈ ±1 / √<i>n</i></div>
      ${moeRow}
      <p>一项 1,000 人的全国民调,报告的误差为 ±${f1(M.moe(1000))} 个百分点。样本更大会有帮助,但很慢:要使误差范围减半,样本就要增加到四倍。图中,随着样本塔从 ${M.MOEN.lo} 位受访者增长到 ${M.MOEN.hi.toLocaleString('en-US')} 位,围绕 ${M.MOEN.phat}% 这一结果的区间从 ±${f1(M.moe(M.MOEN.lo))} 缩小到 ±${f1(M.moe(M.MOEN.hi))}。总体的大小几乎无关紧要:1,000 人描述一座城市和描述一个国家的效果差不多。</p>
      <p>读结果时要结合误差范围。如果一项 1,000 人的民调中,候选人 A 为 48%,B 为 46%,那么 2 个百分点的领先小于误差范围:这场竞争是<b>统计上的平局</b>,难分胜负。(两位候选人之间<i>差距</i>的误差范围比任何一方的支持率的误差范围还要大。)</p>
      <p>误差范围只涵盖抽样误差。它无法说明样本有偏、问题带倾向性或回答不实的情况:见接下来的两页。</p>`,
    cam: { target: [ST.moe - 1.4, 0, 0], az: -6, el: 6, dist: 43 }, lit: 'interval', look: {}, scene: 'moe',
    fig: "样本量扩大到四倍,误差范围减半",
  },
  {
    kicker: '4.6', title: "评估民调数据:调查了谁", sub: "有偏样本",
    body: `      <p class="lede">民调的好坏取决于样本。系统性地漏掉某些人的样本是<b>有偏的</b>,样本量再大也无法弥补。</p>
      <p>图中仍是同一个假设的选民群体,但采用了低成本的方式来调查:<b>自愿参与</b>的网络民调,只有部分人能看到并作答,即蓝色条带。这些选民的支持率较低:${pc(M.OPTIN_P)},而总体为 ${pc(T)}。二十个样本量为 ${M.POLL.n} 的自愿参与样本紧紧聚集在 ${pc(M.OPTIN_P)} 附近。全部 ${M.POLL.k} 个样本与真实值的偏差都远大于误差范围,只有 ${M.HITS.bias} 个落在该区间内。精确,却是错的。</p>
      <p>经典案例是 1936 年。《文学文摘》(<i>Literary Digest</i>)寄出约 10 million 张选票,名单主要来自车主、电话用户和它自己的读者,收回约 2.4 million 张。它预测 Alf Landon 会击败 Franklin Roosevelt。结果 Roosevelt 赢得了 60.8% 的普选票和 48 个州中的 46 个。样本很大,但在大萧条时期,名单偏向较富裕的美国人,而且选择作答的人并不具有代表性。</p>
      <p>要留意:</p>
      <ul>
        <li><b>自选样本</b>:电话打入、网站和社交媒体民调只能听到选择作答的人,他们通常积极性最高。</li>
        <li><b>无应答</b>:如果拒绝作答的人与作答的人不同,随机样本就会变成有偏样本。好的民调机构会对结果加权,使其与总体已知的构成相符。</li>
        <li><b>总体是谁?</b>所有成年人、登记选民和可能投票的选民,给出的答案可能不同。</li>
      </ul>`,
    cam: { target: [ST.bias - 2.0, -0.6, 0], az: 4, el: 22, dist: 39 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "自愿参与的民调会漏掉一些人",
  },
  {
    kicker: '4.5–4.6', title: "评估民调数据:问了什么,又声称了什么", sub: "措辞、可靠性与真实性",
    body: `
      <p class="lede">采用<b>中立表述</b>的民调更精确:措辞具体、没有倾向。用词的细微变化就可能让大量答案发生改变。</p>
      <p>综合社会调查(General Social Survey)长期以来让一半样本回答关于“福利”的支出,另一半回答关于“对穷人的援助”的支出。认为对穷人的援助支出太少的人要多得多。在图中(假设的人数),${W.n} 人中,第一种措辞下有 ${W.yesA} 人认为支出太少,第二种措辞下有 ${W.yesB} 人,移动的是同一批人,在两座塔之间转移。<b>诱导性问题</b>(“你难道不同意……吗?”)或片面的信息会故意造成同样的效果;<b>推销式民调</b>(push poll)是伪装成民调的竞选广告。</p>
      <p>判断一项民调的说法,可以看:</p>
      <ul>
        <li><b>可靠性</b>:同样的方法能否给出一致的结果?对照同一问题的其他民调。</li>
        <li><b>真实性</b>:受访者说的是真话吗?人们会夸大自己做过受社会认可的事,比如投票。</li>
        <li><b>报道准确</b>:标题是否符合数据,并说明了误差范围和样本?</li>
      </ul>
      <p>民调之所以重要,是因为民意是政治影响力的来源:候选人用它来制定计划,国会议员用它来判断某个议题得到多少支持。它们也可能误导。1980 年民调显示竞争胶着;罗纳德·里根以约 10 个百分点击败吉米·卡特。2016 年全国民调接近希拉里·克林顿 2 个百分点的普选票优势,但密歇根、宾夕法尼亚和威斯康星三州的民调没有预料到唐纳德·特朗普在这些州的险胜,也就错过了选举人团的结果。</p>`,
    cam: { target: [ST.wording, 0, 0], az: -6, el: 12, dist: 28 }, lit: 'card', look: {}, scene: 'wording',
    fig: "同样的人,不同的措辞",
  },
  {
    kicker: '4.7', title: "政党的意识形态", sub: "自由派、保守派与自由意志主义者",
    body: `
      <p class="lede"><b>政治意识形态</b>反复回答同一个问题:政府该做多少,又该在哪些方面做?</p>
      <p>两个维度可以归类大多数美国人。左右方向是政府在<b>经济</b>中的角色;前后方向是政府在<b>个人和社会生活</b>中的角色。</p>
      <ul>
        <li><b>自由派</b>主张政府在经济中多采取行动(监管、社会福利项目、对高收入者征税)以促进平等,同时主张政府少管个人行为。</li>
        <li><b>保守派</b>主张政府少干预经济(降低税收、减少监管、自由市场),并更多支持传统价值观和社会秩序。</li>
        <li><b>自由意志主义者</b>主张在两方面都要小政府:自由市场和最大限度的个人自由,政府只限于保护财产和个人权利。</li>
      </ul>
      <p><b>民主党</b>的政纲总体上更接近自由派立场,<b>共和党</b>的政纲则更接近保守派立场。自由意志主义者有自己的小党,不过许多人投票给共和党。政党政纲影响政策辩论:它们列出各党要推动的议题和解决办法。</p>
      <p>在图中,每个议题都会抬升回答“是”的选民。“${M.ISSUES[0].q}”抬升左侧,“${M.ISSUES[1].q}”抬升后方,“${M.ISSUES[2].q}”抬升右侧。自由派和自由意志主义者在一些社会问题上意见一致,保守派和自由意志主义者在许多经济问题上意见一致。这张图是简化的;现实中的选民没有这么整齐,许多人是没有一贯意识形态的温和派。</p>`,
    cam: { target: [ST.ideo - 0.4, -1.0, 0.3], az: -8, el: 38, dist: 34 }, lit: 'dem', look: {}, scene: 'ideo',
    fig: "意识形态的两个维度",
  },
  {
    kicker: '4.8', title: "意识形态与政策制定", sub: "谁参与,以及自由与秩序之争",
    body: `      <p class="lede">美国是民主国家,社会多元,因此任何时候的公共政策,反映的都是<b>选择参与</b>的公民的态度和信念。</p>
      <p>在图中(假设数据),年轻公民偏自由派,年长公民偏保守派。年长的美国人投票率高得多,所以选民群体(上层架子)比全体公民更偏保守。政策,即红色指针,跟随投票者。当青年投票率在 ${Math.round(100 * M.TO.youngLo)}% 和 ${Math.round(100 * M.TO.youngHi)}% 之间变动时,指针随之移动。投票的群体得到政策;社会保障等面向年长美国人的项目难以削减,部分原因就在于此。</p>
      <p>美国政策中还有第二条主线:在<b>个人自由</b>与政府促进<b>稳定和秩序</b>的努力之间取得平衡。</p>
      <ul>
        <li>9/11 袭击之后,<b>《爱国者法案》(USA PATRIOT Act)</b>(2001)以安全为名扩大了政府的监控权力。<b>《美国自由法案》(USA FREEDOM Act)</b>(2015)终止了国家安全局(National Security Agency)对美国人通话记录的大规模收集,使天平回摆向自由。</li>
        <li><b>《个人责任与工作机会协调法案》(Personal Responsibility and Work Opportunity Reconciliation Act)</b>(1996)以对各州的整笔拨款和工作要求取代了福利的法定权利:由共和党国会通过,民主党总统签署。</li>
        <li>关于《梦想法案》(DREAM Act)、官方国家语言,以及多元文化主义与同化之争的辩论,都围绕着是什么把多元社会维系在一起。</li>
      </ul>
      <p>随着这些价值被赋予不同的权重,也随着参与的公民不同,政策会随时间而变化。</p>`,
    cam: { target: [ST.turnout - 1.2, 0.4, 0], az: -6, el: 12, dist: 42 }, lit: 'policy', look: {}, scene: 'turnout',
    fig: "政策随选民而变",
  },
  {
    kicker: '4.9', title: "意识形态与经济政策", sub: "监管,以及凯恩斯主义与供给学派的财政政策之争",
    body: `      <p class="lede">各种意识形态对政府在<b>监管市场</b>中的角色看法不同:自由派主张更多监管,保守派主张更少,自由意志主义者主张除保护财产权和自愿交易之外,几乎不要或完全不要监管。</p>
      <p>最常见的例子是最低工资。自由派倾向于支持提高最低工资,以帮助低薪工人;保守派和自由意志主义者倾向于反对,认为这会增加成本,导致雇主少雇人。遗产税也是如此:自由派为其辩护,认为它限制了继承带来的不平等;保守派则称之为对储蓄和家族企业征收的“死亡税”。</p>
      <p><b>财政政策</b>,即征税和支出,由国会和总统制定。有两种主张:</p>
      <ul>
        <li><b>凯恩斯主义</b>(源自 John Maynard Keynes):在经济衰退时,政府应增加支出或减税来提振需求,即使需要借债。花出去的每一美元都会成为某人的收入,其中一部分会再次被花掉。在图中(假设数据),${f1(R[0])} 的支出变成 ${R.slice(1).map(f1).join(', then ')}:每一轮都在缩小,但加总起来趋向 ${M.FIS.inject} × ${M.MULT} = ${M.FIS.inject * M.MULT}。2009 年的《美国复苏与再投资法案》(American Recovery and Reinvestment Act)是凯恩斯式的,通过时估计包含 $787 billion 的支出和减税(国会预算办公室后来估计约为 $830 billion)。自由派通常支持这种做法。</li>
        <li><b>供给学派</b>:降低税率(尤其是收入和投资方面的税率)并减少监管,让人们更多地工作、储蓄和投资;经济的产能随之增长(红色堆叠)。支持者认为增长可以弥补大部分减少的税收。Ronald Reagan 1981 年的《经济复苏税法》(Economic Recovery Tax Act)把最高所得税率从 70% 降到 50%。保守派通常支持这种做法。</li>
      </ul>
      <p>两者都是财政政策:区别在于是通过<i>需求</i>还是通过<i>生产激励</i>来起作用。</p>`,
    cam: { target: [ST.fiscal, -1.0, 0.3], az: -4, el: 28, dist: 50 }, lit: 'supply', look: {}, scene: 'fiscal',
    fig: "两种财政政策理论",
  },
  {
    kicker: '4.9', title: "货币政策与美联储", sub: "由独立机构设定的利率",
    body: `      <p class="lede"><b>货币政策</b>是美联储为影响利率而采取的行动,利率又会影响整体经济状况。</p>
      <p><b>联邦储备系统</b>(简称美联储)是美国的中央银行,由国会通过1913年的《联邦储备法》设立。它是一个<b>独立机构</b>:七名理事由总统任命、参议院确认,任期14年,其决策无需国会或总统批准。依法,它追求<b>充分就业</b>和<b>物价稳定</b>(法规还加上了适度的长期利率)。</p>
      <p>其下的联邦公开市场委员会为<b>联邦基金利率</b>(银行之间隔夜拆借的利率)设定目标,其他利率随之变动。</p>
      <ul>
        <li><b>下调目标</b>(衰退时):购房、购车和购买设备的贷款变便宜,借款和支出增加,就业也随之增加。在图中(假设数据),目标从 ${M.FED.hi}% 降到 ${M.FED.lo}%,贷款流动得更快。</li>
        <li><b>上调目标</b>(通胀过高时):借款放缓,支出和物价也随之放缓。</li>
      </ul>
      <p>如今,美联储主要通过向银行准备金支付的利息来引导利率,并辅以公开市场操作(买卖政府债券)和贴现率。准备金要求是旧教科书中的工具,自2020年3月起已为 0%。</p>
      <p>考试时要把两者分清:<b>财政</b>政策属于国会和总统,涉及税收与支出;<b>货币</b>政策属于美联储,涉及利率。让美联储不受选举影响,使它能做出不受欢迎的决定,例如在选举前加息,但批评者质疑,非民选官员是否应拥有如此大的权力。</p>`,
    cam: { target: [ST.fed, -0.6, 0], az: -4, el: 12, dist: 38 }, lit: 'rate', look: {}, scene: 'fed',
    fig: "美联储调整利率,借贷随之变化",
  },
  {
    kicker: '4.10', title: "意识形态与社会政策", sub: "哪一级政府(如果有)应当采取行动?",
    body: `      <p class="lede">在教育和公共卫生等社会议题上,各种意识形态对政府应当作为多少、以及<i>由哪一级</i>政府来作为,看法不同。</p>
      <ul>
        <li><b>自由派</b>意识形态通常主张联邦政府更多参与,留给各州的更少:全国统一标准和全国性拨款。</li>
        <li><b>保守派</b>意识形态通常主张联邦政府少参与,更多留给各州,因为各州离民众更近,可以尝试不同的做法。</li>
        <li><b>自由意志主义</b>意识形态通常主张联邦和州政府都少参与,除非是为了保护私有财产或个人自由。</li>
      </ul>
      <p>图中把 ${M.LV.tokens} 份教育和公共卫生的责任,按三种观点来划分(示意性划分):</p>
      ${splitTable}
      <p>政策趋势反映的是哪种观点在各政党中占上风。《不让一个孩子掉队法》(2002年)以全国统一的考试规则扩大了联邦在学校中的作用;《每个学生都成功法》(2015年)又把大部分权力交还给各州。《平价医疗法案》(2010年)扩大了联邦在医疗保险中的作用。</p>
      <p>法院常常决定由哪一级政府行动。<i>Zelman v. Simmons-Harris</i>(2002年)支持克利夫兰的择校券,可用于宗教学校。<i>Obergefell v. Hodges</i>(2015年)以同性婚姻的全国性权利取代了各州不同的婚姻法。<b>隐私与个人自由</b>:<i>Roe v. Wade</i>(1973年)从第十四修正案的自由中解读出隐私权,以保护堕胎权,<i>Planned Parenthood v. Casey</i>(1992年)保留了其核心内容。二者均被<i>Dobbs v. Jackson Women’s Health Organization</i>(2022年)推翻,该案把堕胎政策交还给各州及其民选代表。</p>`,
    cam: { target: [ST.levels, -0.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'tokens', look: {}, scene: 'levels',
    fig: "联邦、州,或都不",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pollFacts = key => s => { const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k]; return [['sample', `${k + 1} of ${M.POLL.k}`], ['n', `${M.POLL.n}`], ['p̂', pc(p)], ['interval', `${f1(p - E)} 到 ${f1(p + E)}%`], ["真实占比", pc(T)]]; };
const mkt = s => M.mktAt(M.clk(s, 'market'));
const socW = (key) => s => { const age = M.socAge(M.clk(s, 'social')); return [['age', `${Math.round(age)}`], ["当前影响力", `${Math.round(100 * M.weight(key, age))}%`]]; };
const yr = s => M.cohYear(M.clk(s, 'cohort'));
const ideoFacts = g => () => { const v = M.VOTERS.filter(x => x.g === g || (g === 'mod' && x.g === 'com')); return [['voters', `${v.length}`], ...M.ISSUES.map((I, k) => [I.q, `${Math.round(100 * v.filter(x => M.yes(x, k)).length / v.length)}% 赞成`])]; };
const fis = s => M.fisAt(M.clk(s, 'fiscal'));
const rate = s => M.fedRate(M.clk(s, 'fed'));
const lv = s => M.SPLIT[M.lvAt(M.clk(s, 'levels')).k];
export const PLATES = {
  electorate: { text: `一个假设的选民群体,共 ${M.N_POP.toLocaleString('en-US')} 名选民,每人一个球(在真实民调中,每个球代表数千人)。红色表示赞成。左翼的赞成率高于右翼。`, facts: () => [['voters', M.N_POP.toLocaleString('en-US')], ['approve', pc(T)]] },
  draw: { text: `简单随机样本:${M.POLL.n} 名选民,每次抽取时每位选民被选中的可能性相同。在托盘中排序,赞成者在前,因此红色部分的宽度就是样本的比例。`, facts: pollFacts('sample') },
  estimates: { text: `每个样本的估计值,每个样本一个点。蓝色带是真实比例 ± 误差范围;约 95% 的随机样本落在其中。`, facts: () => [['samples', `${M.POLL.k}`], ["在区间内", `${M.HITS.sample}`], ['margin', `±${f1(E)} 个百分点`]] },
  optin_pop: { text: "同一个选民群体。右翼选民的赞成率较低,而自愿参与的民调恰恰听到的是他们的声音。", facts: () => [["赞成,全部", pc(T)], ["赞成,已联系到的", pc(M.OPTIN_P)]] },
  reach: { text: `自愿参与的在线民调能触达的选民:右侧 ${M.POP.reach} 列。其他人完全没有被询问的机会。`, facts: () => [['reached', `${M.POP.reach * M.POP.rows} of ${M.N_POP}`], ["他们的支持率", pc(M.OPTIN_P)]] },
  optin_draw: { text: `${M.POLL.n} 份回答,全部来自被触达的列。样本很大,但来源不对。`, facts: pollFacts('bias') },
  optin_est: { text: "自愿参与的估计值紧密聚集,却远离真实值:这就是偏差。它们的离散程度很小,所以误差范围看起来让人放心,但它只衡量随机性,不衡量谁被排除在外。", facts: () => [["平均估计值", pc(PB.reduce((a, b) => a + b) / PB.length)], ['truth', pc(T)], ["在区间内", `${M.HITS.bias} of ${M.POLL.k}`]] },
  roof: { text: "对政府角色的看法建立在共同的核心价值观之上;对同样的价值观有不同的解读,就会形成不同的看法。", facts: () => [["核心价值观", M.VALUES.map(v => v.name).join(', ')]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.key, { text: `${v.name}: ${v.def}.`, facts: () => [] }])),
  bakeryA: { text: "面包店 A 出于自身利益,尝试提高价格。顾客转向 B,于是 A 降价跟进:决定价格的是竞争,而不是政府的命令。", facts: s => [["A 的价格", `$${mkt(s).pA.toFixed(2)}`], ["A 店的买家", `${Math.round(mkt(s).nA)}`]] },
  bakeryB: { text: "面包店 B 按现行价格出售。正是它带来的竞争约束着 A。", facts: s => [["B 的价格", `$${mkt(s).pB.toFixed(2)}`], ["B 店的买家", `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  buyers: { text: "每位买家出于自身利益,去面包更便宜的地方。他们合在一起,比任何规定都更有效地推动着面包师。", facts: s => [["在 A 店", `${Math.round(mkt(s).nA)}`], ["在 B 店", `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  person: { text: "一个正在成长的人。传到他们那里的各种信息,是其政治信念的原材料。", facts: s => [['age', `${Math.round(M.socAge(M.clk(s, 'social')))}`]] },
  family: { text: "家庭:社会化的第一个媒介,通常也是最强的,尤其是对政党认同而言。", facts: socW('family') },
  school: { text: "学校:公民课、效忠誓词、班干部选举;在学生时期影响最强。", facts: socW('school') },
  peers: { text: "同伴:朋友和同事,在青春期和成年期影响上升。", facts: socW('peers') },
  civic: { text: "社会环境,包括公民和宗教组织:教会团体、童子军、工会、俱乐部。", facts: socW('civic') },
  media: { text: "媒体:新闻、娱乐和社交媒体,人们越来越多地选择与自己观点一致的内容。", facts: socW('media') },
  events: { text: "重大事件与更广阔的世界:战争、袭击、丑闻;以及通过全球化传来的其他国家的价值观。", facts: socW('events') },
  cohortA: { text: `出生于 ${M.COH.A} 年的一代人(假设数据)。事件发生在他们 ${M.COH.event - M.COH.A} 岁时:他们的看法先下降后恢复。他们随年龄缓慢上升,是生命周期效应。`, facts: s => { const a = Math.min(yr(s) - M.COH.A, 80); return [['age', `${Math.round(a)}`], ['conservative', pc(M.cohA(a))]]; } },
  cohortB: { text: `出生于 ${M.COH.B} 年的一代人(假设数据)。事件发生在他们 ${M.COH.event - M.COH.B} 岁时,使他们终生降低 ${M.COH.shift} 个百分点:这是代际效应。`, facts: s => { const a = yr(s) - M.COH.B; return a < 18 ? [['age', `${Math.round(a)}`]] : [['age', `${Math.round(a)}`], ['conservative', pc(M.cohB(a))], ['born ' + M.COH.A + " 在该年龄段", pc(M.cohA(a))]]; } },
  trustline: { text: "认为华盛顿的联邦政府几乎总是或大多数时候会做正确的事的人所占比例。美国全国选举研究(American National Election Studies)1958–2012年;皮尤研究中心(Pew Research Center)2013–2025年。", facts: s => { const x = M.trustX(M.clk(s, 'trust')); return [['year', `${Math.floor(x)}`], ['trust', `${Math.round(M.trustAt(x))}%`], ['peak', `${M.TRUST_PEAK.year} 年为 ${M.TRUST_PEAK.v}%`], ['latest', `${M.TRUST_LAST.v}%, ${M.TRUST_LAST.when}`]]; } },
  flags: { text: "影响信任的事件:越南战争、水门事件、9/11 袭击、2008 年金融危机。", facts: () => M.EVENTS.map(e => [e.name, `${Math.floor(e.x)}`]) },
  gallup: { text: "团结在国旗周围效应:9/11 袭击后的几周内,信任度跃升到几十年来的最高水平。", facts: () => [["盖洛普", `${M.GALLUP_2001.v}%, ${M.GALLUP_2001.when}`], ["NES,2000", `${trust(2000)}%`], ["NES,2002", `${trust(2002)}%`]] },
  moecurve: { text: "随机样本中百分比的 95% 误差范围,在最大时(50–50 的分布):1.96·√(0.25/n),接近 1/√n。", facts: s => { const n = M.moeN(M.clk(s, 'moe')); return [['n', n.toLocaleString('en-US')], ['margin', `±${f1(M.moe(n))} 个百分点`]]; } },
  tower: { text: "样本,每块代表 100 名受访者。", facts: s => [['respondents', M.moeN(M.clk(s, 'moe')).toLocaleString('en-US')]] },
  interval: { text: `一个假设的结果 ${M.MOEN.phat}%,加减误差范围:真实值可能所在的区间。`, facts: s => { const e = M.moe(M.moeN(M.clk(s, 'moe'))); return [['interval', `${f1(M.MOEN.phat - e)}% 到 ${f1(M.MOEN.phat + e)}%`]]; } },
  card: { text: "同一个支出问题的两种措辞。具体、中立的措辞使民调更精确;带倾向的用词会改变答案。", facts: s => [["正在询问", M.wordAt(M.clk(s, 'wording')) < 0.5 ? "“对穷人的援助”" : '“welfare”']] },
  toolittle: { text: "认为支出太少的人。", facts: s => [["太少", `${M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB} of ${W.n}`]] },
  other: { text: "认为支出恰当或太多的人。", facts: s => [['other', `${W.n - (M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB)} of ${W.n}`]] },
  liberal: { text: "自由派:经济中政府作用更大,个人生活中政府作用更小。", facts: ideoFacts('lib') },
  conservative: { text: "保守派:经济中政府作用更小,更支持传统价值观与秩序。", facts: ideoFacts('con') },
  libertarian: { text: "自由意志主义者:无论经济还是个人生活,政府作用都很小。", facts: ideoFacts('lbt') },
  moderate: { text: "温和派,在两方面都接近中间;以及希望两方面政府作用都更大的人(有时称为社群主义者或民粹主义者)。", facts: ideoFacts('mod') },
  dem: { text: "民主党的政纲通常更接近自由派立场。", facts: () => [] },
  rep: { text: "共和党的政纲通常更接近保守派立场。", facts: () => [] },
  young: { text: "30 岁以下的公民(假设数据),倾向自由派。他们的投票率起伏不定;当他们不去投票时,政策就会偏离他们。", facts: s => [['turnout', `${Math.round(100 * M.youngTurnout(M.clk(s, 'turnout')))}%`]] },
  old: { text: "65 岁及以上的公民(假设数据),倾向保守派,投票率稳定且很高。", facts: () => [['turnout', `${Math.round(100 * M.TO.old)}%`]] },
  policy: { text: "政策追随的是投票者的平均立场,而不是全体公民的平均立场。", facts: s => [['policy', M.policyAt(M.youngTurnout(M.clk(s, 'turnout'))).toFixed(2)], ["所有公民", M.ALL_MEAN.toFixed(2)], ['scale', "−1 自由派 … 1 保守派"]] },
  keynes: { text: `凯恩斯主义财政政策:政府支出(或对消费者减税)引发一轮轮支出。每一轮中有 ${M.FIS.mpc * 100}% 被再次花掉,各轮加起来是第一轮的 ${M.MULT} 倍。`, facts: s => { const a = fis(s); return [['round', `${a.lap + 1}`], ["本轮", f1(R[a.lap])], ["累计总额", f1(M.spentBy(a.t))], ["最终", `${M.FIS.inject * M.MULT}`]]; } },
  supply: { text: "供给学派财政政策:降低税率,留下更多可用于储蓄和投资的资金;新增资本提高经济的产出能力。", facts: s => [["投资轮数", `${Math.min(Math.floor(fis(s).t + 0.001), M.FIS.laps)}`]] },
  fomc: { text: "联邦储备系统,一个独立机构。其联邦公开市场委员会设定联邦基金利率的目标,追求充分就业和物价稳定。", facts: () => [['created', "1913 年《联邦储备法》(Federal Reserve Act)"], ['governors', "7 人,任期 14 年"]] },
  rate: { text: "目标利率(假设数值)。为应对衰退而下调,为抑制通胀而上调。", facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  bank: { text: "银行按随美联储目标变动的利率借入和贷出资金。", facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  economy: { text: "家庭和企业借款购买住房、汽车和设备。信贷更便宜,借款和支出更多。", facts: s => [['borrowing', `最快速度的 ${Math.round(100 * M.flow(rate(s)))}%`]] },
  loans: { text: "流出的贷款:利率低时粗,利率高时细。", facts: s => [['borrowing', `最快速度的 ${Math.round(100 * M.flow(rate(s)))}%`]] },
  national: { text: "联邦政府:国会、总统,以及教育部等联邦机构。", facts: s => [["当前占比", `${lv(s).n[0]} of ${M.LV.tokens}`]] },
  states: { text: "50 个州,它们管理着大多数学校和公共卫生部门。", facts: s => [["当前占比", `${lv(s).n[1]} of ${M.LV.tokens}`]] },
  private: { text: "个人、家庭和市场:交由私人选择,政府只保护财产和自由。", facts: s => [["当前占比", `${lv(s).n[2]} of ${M.LV.tokens}`]] },
  tokens: { text: "教育和公共卫生的责任份额,随观点的变化而移动(示意性划分)。", facts: s => [['view', lv(s).name], ["国家 · 各州 · 私人", lv(s).n.join(' · ')]] },
};
