// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every organization, person, log and dollar figure is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const usd = v => `$${v.toLocaleString('en-US')}`;
const R = M.RESP;
const cap = s => s[0].toUpperCase() + s.slice(1);
const pre = lines => `<pre class="code">${lines.join('\n')}</pre>`;
const logLines = M.DOORLOG.map(([t, b, s], i) => (M.FLAGGED.includes(i) ? `<span class="r">${t}  door SRV-1  badge ${b}  open ${s.toFixed(1)} s</span>` : `${t}  door SRV-1  badge ${b}  open ${s.toFixed(1)} s`));
const flagged = M.FLAGGED.map(i => M.DOORLOG[i]);
const [rHigh, rMod, rLow] = M.PRISK;

export const PAGES = [
  {
    kicker: "第 2 章", title: "保护场所安全", sub: "风险、控制措施与物理安全",
    body: `
      <p class="lede">能接触到设备的攻击者，可以绕过保护该设备的许多技术控制措施。保护实体空间是第一层防御。</p>
      <p>图中是一间办公室（假设）。一名员工从大厅刷卡进门；一名攻击者紧跟在后面，趁门关上之前走了进去。没有人监视走廊，而服务器机房的门没有锁。${M.ADV[M.ADV.length - 2][0]} 秒后，攻击者就站在了服务器旁边，既没有猜密码，也没有越过防火墙。</p>
      <p>要看出一个空间的弱点，就要像攻击者一样思考：这里什么有价值，谁会想要它，哪个弱点能让他们得手？</p>
      <p>本章是 AP Cybersecurity 的第 2 单元“保护场所安全”。它首先阐述整门课都会用到的思路（2.1）：谁在攻击以及如何攻击、如何评估和管理风险，以及如何选择安全控制措施。然后把它们应用到一栋建筑上：物理攻击与漏洞（2.2）、保护一个空间（2.3）和检测物理入侵（2.4）。考试按技能而非单元分配权重：分析风险、缓解风险和检测攻击各占选择题部分的 25–40%。</p>
    `,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 58, dist: 54 }, lit: 'people', look: {}, scene: 'plan',
    fig: "通过尾随进入办公室",
  },
  {
    kicker: '2.1', title: "社会工程", sub: "刻意施加的压力",
    body: `
      <p class="lede">社会工程师利用心理手段操纵目标采取他们想要的行动：说出密码、扶住门、插入 U 盘。</p>
      <p>图中的消息（假设）使用了七种手段，逐个亮起：</p>
      <ul>
        <li><b>借口</b>（Pretexting）：联系目标的一个可信理由（邮箱迁移）。</li>
        <li><b>权威</b>：冒充对目标有权力的人，或转达此人的指示（首席信息官）。</li>
        <li><b>恐吓</b>：说明要求得不到满足时的负面后果（被锁定并上报）。</li>
        <li><b>从众</b>：社会压力，让目标相信其他人都在这么做。</li>
        <li><b>稀缺</b>：一种数量有限的感觉（只剩 10 个名额）。</li>
        <li><b>熟悉</b>：假装是目标身边的人，或认识这样的人，借用信任。</li>
        <li><b>紧迫</b>：要求迅速行动以避免负面后果的最后期限（今天下午 3 点）。</li>
      </ul>
      <p>这些手段是相互配合的。紧迫和恐吓让人没有时间去核实；权威和熟悉则让核实显得失礼。</p>
    `,
    cam: { target: [ST.pressure + 1.2, 1.6, 0], az: -2, el: 8, dist: 34 }, lit: 'cue', look: {}, scene: 'pressure',
    fig: "一条消息中的七种手段",
  },
  {
    kicker: '2.1', title: "攻击者", sub: "谁在攻击，为什么",
    body: `
      <p class="lede">知道谁可能发起攻击以及为什么，防御者就能明白他们会追逐什么、会有多拼命。</p>
      <p><b>脚本小子</b>是低技能的攻击者，他们使用他人开发的工具，却不理解工具的原理。他们的动机往往是贪婪或渴望成名。</p>
      <p><b>黑客活动分子</b>的动机是社会、政治或个人事业。他们入侵计算机和网络以支持自己的事业，或阻止他们所认为的危害，认为自己的目标可以为非法手段辩护。</p>
      <p><b>内部人员</b>是一类特殊的威胁，因为他们本来就拥有合法的凭据以及对系统和数据的访问权限：图中内部人员就站在墙内。他们可能被恶意的第三方招募，动机可能是贪婪或报复。</p>
      <p><b>网络恐怖分子</b>的动机是政治或信仰，试图扰乱整个社区、地区或国家，例如攻击电网、水处理厂或其他民用基础设施。他们或独立行动，或为政府或犯罪组织效力。</p>
      <p><b>跨国犯罪组织</b>追求经济利益，主要手段是部署勒索软件，以及窃取企业知识产权（IP）到非法市场出售。</p>
    `,
    cam: { target: [ST.foes + 0.4, 0.6, 0.6], az: -4, el: 30, dist: 44 }, lit: 'foes', look: {}, scene: 'foes',
    fig: "五类攻击者",
  },
  {
    kicker: '2.1', title: "攻击的各个阶段", sub: "从侦察到不留痕迹",
    body: `
      <p class="lede">网络攻击的目的是干扰、损害、窃取或摧毁设备、网络或数据。攻击者分阶段行事，不过并非每次攻击都会用到所有阶段。</p>
      ${tbl(['phase', "攻击者做什么"], M.PHASES.map(([p, d]) => [cap(p), d]))}
      <p>在<b>侦察</b>阶段，攻击者尽可能多地收集目标的信息，通常是开源情报（OSINT）：员工页面、社交媒体帖子、招聘广告。在<b>初始访问</b>阶段，他们在一台计算机上立足，通常是通过社会工程，或通过被泄露的或薄弱的凭据。</p>
      <p>为了保持这一访问而不必重新获取，他们建立<b>持久化</b>，常借助远程访问木马（RAT）或 rootkit 之类的恶意软件，用命令与控制（C2）协议接收命令并回传输出。</p>
      <p>在<b>横向移动</b>阶段，他们通过访问权限更高的计算机和账户来提升权限。<b>采取行动</b>时，他们收集目标数据并将其外泄、干扰服务或销毁数据。最后，许多人会试图<b>躲避检测</b>，方法是删除或编辑日志文件，并抹去自己植入的文件。</p>
    `,
    cam: { target: [ST.phases + 0.2, 0, -0.4], az: -4, el: 40, dist: 46 }, lit: 'intrusion', look: {}, scene: 'phases',
    fig: "一次攻击，逐阶段来看",
  },
  {
    kicker: '2.1', title: "资产、威胁与漏洞", sub: "是什么构成了风险",
    body: `
      <p class="lede">当威胁能够利用漏洞危及资产时，就产生了<b>风险</b>。</p>
      <p><b>资产</b>是任何有价值的东西：${M.ASSETS.slice(0, -1).join(', ')}和${M.ASSETS[M.ASSETS.length - 1]}。这里是一台存放客户数据的服务器。</p>
      <p><b>威胁</b>是可能造成伤害的因素：人类攻击者或自然灾害。<b>漏洞</b>是可能使资产被危及的弱点或缺陷：这里是一扇没有锁的门。</p>
      <p>图的前半部分，三者对上了：威胁穿过没上锁的门，到达服务器。后半部分，一把锁消除了漏洞，同样的威胁在门口被拦住。资产的价值一如既往，攻击者的决心也不减，但这条路被堵死了。</p>
      <p>所以风险评估从列出资产、每项资产面临的威胁，以及威胁可能用来对付它们的具体漏洞开始。</p>
    `,
    cam: { target: [ST.triple + 0.2, 0.4, 0.2], az: -6, el: 42, dist: 28 }, lit: 'vuln', look: {}, scene: 'triple',
    fig: "一个威胁，一个漏洞，一项资产",
  },
  {
    kicker: '2.1', title: "可能性与严重程度", sub: "风险评估的两个因素",
    body: `
      <p class="lede">风险评估考虑两个因素：针对某个具体漏洞发起攻击的<b>可能性</b>，以及攻击一旦发生所预计损害的<b>严重程度</b>。</p>
      <p>可能性取决于<b>目标的价值</b>（攻击者会追逐他们认为有价值的东西）、<b>所需的技能</b>（文档详尽的漏洞利用所需技能较低，所以更多攻击者都能实施）以及<b>可能的攻击者的动机和能力</b>（有技能、有动机的攻击者能实施更复杂的漏洞利用）。</p>
      <p>严重程度通常用<b>经济成本</b>来衡量，其中可以包括声誉和运营方面的影响。</p>
      <p><b>定性</b>评估用文字给每项风险评级。图中把一家兽医诊所（假设）的 ${M.RISKS.length} 项风险放在可能性对严重程度的网格上；每个格子的评级综合了两者，从${M.RATINGS[0]}到${M.RATINGS[M.RATINGS.length - 1]}：</p>
      ${tbl(['risk', 'likelihood', 'severity', 'rating'], M.RISKS.map(r => [`${r.n}. ${r.name}`, M.LIKE[r.l], M.SEV[r.s], r.rate]))}
      <p>动机即使没有利润也会提高可能性：反对诊所政策的黑客活动分子，从篡改它的网站上得不到任何好处，但对他们来说，这仍是价值很高的目标。</p>
    `,
    cam: { target: [ST.matrix + 0.6, 2.2, 0], az: -2, el: 10, dist: 34 }, lit: 'risks', look: { quant: 0 }, scene: 'matrix',
    fig: "一张定性风险矩阵",
  },
  {
    kicker: '2.1', title: "风险的评级与记录", sub: "定性或定量",
    body: `
      <p class="lede">风险评估的结果可以是<b>定性</b>的（低、中、高、严重；或“很可能，影响大”），也可以是<b>定量</b>的：1–10 这样的刻度上的一个数字，或像每年损失多少美元这样可量化的影响。</p>
      <p>图中为同样的 ${M.RISKS.length} 项风险给出定量评级，即每年的估计损失（假设），用每根柱子的高度表示。数字使风险易于比较和排序：</p>
      ${tbl(['risk', 'qualitative', 'quantitative'], M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, r.rate, `每年 ${usd(r.loss)}`]))}
      <p>风险评估文档应当包括：</p>
      <ul>
        <li>易受攻击的资产及其价值；</li>
        <li>对资产可能面临的威胁的描述；</li>
        <li>针对具体资产的具体漏洞的详细信息，以及它们会如何被利用；</li>
        <li>资产一旦被危及，损害（经济、运营、声誉方面）的严重程度及其发生可能性的说明；</li>
        <li>每项风险的最终评级，定量或定性。</li>
      </ul>
    `,
    cam: { target: [ST.matrix + 0.6, 2.4, 0], az: -14, el: 22, dist: 36 }, lit: 'losses', look: { quant: 1 }, scene: 'matrix',
    fig: "同样的风险，以美元计",
  },
  {
    kicker: '2.1', title: "管理风险", sub: "规避、转移、缓解、接受",
    body: `
      <p class="lede">风险一经识别和评估，组织有四种选择：<b>规避</b>、<b>转移</b>、<b>缓解</b>或<b>接受</b>。</p>
      <p>图中跟踪一项风险（假设）：存有客户记录的员工笔记本电脑，因失窃造成的损失估计每年 ${usd(R.start)}。</p>
      <p><b>规避</b>是停止产生风险的活动。员工需要笔记本电脑来工作，如果某项活动是组织使命的关键部分，就无法规避。</p>
      <p><b>转移</b>是把负担转给另一个实体，例如保险公司、政府或消费者。一份保险承担了其中的 ${usd(R.transfer)}。</p>
      <p><b>缓解</b>是实施安全控制措施，以降低风险的可能性或影响。加密和线缆锁消除了 ${usd(R.mitigate)}。</p>
      <p>剩下的部分，${usd(R.start)} − ${usd(R.transfer)} − ${usd(R.mitigate)} = ${usd(R.residual)}，就是<b>剩余风险</b>：组织愿意<b>接受</b>的风险水平。接受就是承认绝对的安全无法实现。</p>
      <p>为了节省资金和员工时间，组织偏好成本效益高、易于安装和维护的控制措施。<b>成本效益高</b>的控制措施，其安装和维护成本低于攻击造成的预期损失：这里的控制措施每年花费 ${usd(R.control)}，消除了 ${usd(R.mitigate)} 的预期损失。</p>
    `,
    cam: { target: [ST.respond + 0.2, 1.4, 0], az: -4, el: 16, dist: 44 }, lit: 'riskcol', look: {}, scene: 'respond',
    fig: "一项风险，四种应对",
  },
  {
    kicker: '2.1', title: "CIA 三要素", sub: "控制措施保护什么",
    body: `
      <p class="lede">每项安全控制措施至少针对三项原则之一：<b>机密性</b>、<b>完整性</b>和<b>可用性</b>。</p>
      ${tbl(['principle', "确保", "没有它"], M.CIA.map(([p, a, b]) => [cap(p), a, b]))}
      <p>图中取一条客户记录，逐条破坏每项原则。当副本被送到无权查看的人手里，机密性就失效了。当某个值被改动，完整性就失效了：余额本来是 ${M.CIA_VAL[0]}，现在显示 ${M.CIA_VAL[1]}，这条记录不再可信。当记录还在，授权用户却无法访问它时，可用性就失效了。</p>
      <p>说出受影响的原则，有助于选择控制措施：加密保护机密性，哈希校验检测完整性的丧失，备用电源保护可用性。</p>
    `,
    cam: { target: [ST.cia, 0.8, 0.2], az: -4, el: 30, dist: 30 }, lit: 'cia', look: {}, scene: 'cia',
    fig: "机密性、完整性、可用性",
  },
  {
    kicker: '2.1', title: "控制措施的类型与功能", sub: "控制措施是什么，又起什么作用",
    body: `
      <p class="lede">安全控制措施可以按<b>类型</b>（它们是什么）和<b>功能</b>（它们起什么作用）分类。</p>
      <p>按类型：<b>物理</b>控制措施在实体空间中提供安全（锁、围栏、摄像头、防撞柱、保安）；<b>技术</b>控制措施在数字空间中提供安全（防火墙、反恶意软件、加密）；<b>管理</b>控制措施是规定应当具备何种安全措施的规则、指南、策略和程序（密码策略、定期访问审查、事件响应计划，即 IRP）。</p>
      <p>按功能：<b>预防性</b>控制措施针对潜在漏洞，阻止攻击者发动攻击（锁、加密）；<b>检测性</b>控制措施帮助在攻击发生时识别它们（入侵检测系统，IDS；摄像头；安全信息与事件管理，即 SIEM 系统）；<b>纠正性</b>控制措施修复问题并帮助把系统恢复到可运行状态（修补漏洞、修理损坏的读卡器、入侵防御系统，即 IPS）。</p>
      <p>每项控制措施都既有类型，也有功能。摄像头是物理的、检测性的；加密是技术的、预防性的。图中在每个格子里放了一个例子。</p>
    `,
    cam: { target: [ST.grid + 0.6, 1.8, 0], az: -2, el: 8, dist: 36 }, lit: 'ctl', look: {}, scene: 'grid',
    fig: "按类型和功能划分的控制措施",
  },
  {
    kicker: '2.1', title: "纵深防御", sub: "分层防护，一处失效并不意味着结束",
    body: `
      <p class="lede"><b>纵深防御</b>策略，即分层防御，使用多种类型的安全控制措施来保护敏感数据和系统。</p>
      <p>这些层可以包括${M.LAYERS.slice(0, -1).join(', ')}和${M.LAYERS[M.LAYERS.length - 1]}。图中数据位于中心，每一圈是一层。</p>
      <p>攻击者突破了最前面的 ${M.STOP} 层：当${M.PASS[0]}时，人员层失效；一旦他们${M.PASS[1]}，就越过了物理层；当攻击者${M.PASS[2]}时，就越过了网络层。${M.LAYERS[M.STOP]}层（${M.STOPPED_BY}）拦住了他们，而应用程序层和数据层从未被触及。</p>
      <p>分层是必要的，原因有两个。不同的威胁各自需要最适合缓解它们的控制措施：保安对钓鱼毫无作用，垃圾邮件过滤器对尾随者毫无作用。而且当一项控制措施被绕过时，另一项仍可能阻止访问或限制损害：这种策略具有<b>韧性</b>。</p>
    `,
    cam: { target: [ST.rings, 0, 0.6], az: -4, el: 46, dist: 36 }, lit: 'rings', look: {}, scene: 'rings',
    fig: "围绕数据的六层防线",
  },
  {
    kicker: '2.2', title: "搭便车与尾随", sub: "穿过别人打开的门",
    body: `
      <p class="lede">攻击者在物理攻击中常常使用社会工程。有两种攻击能让他们穿过已获授权者打开的门。</p>
      <p><b>尾随</b>（tailgating）是紧跟在已获授权的人身后，<b>在对方不察觉、不知情的情况下</b>进入受限区域。图的前半部分，员工刷卡进门，头也没回。</p>
      <p><b>搭便车</b>（piggybacking）是利用社会工程操纵已获授权者<b>准许</b>其进入。后半部分，攻击者抱着一个大箱子，员工为他扶住了门。</p>
      <p>常见的搭便车手段：拿着大件物品，让已获授权者扶住门；假装是忘带访问令牌的已授权人员；或假装是需要进入某个区域检查或维修的维修工人。</p>
      <p>区别在于已授权者是否知情：不知情是尾随；被说服是搭便车。</p>
    `,
    cam: { target: [ST.door - 1.8, 0.6, 0], az: -8, el: 34, dist: 30 }, lit: 'pawns', look: {}, scene: 'door',
    fig: "先是尾随，再是搭便车",
  },
  {
    kicker: '2.2', title: "肩窥、翻垃圾、卡片克隆", sub: "偷取留在视线之内的东西",
    body: `
      <p class="lede">还有三种物理攻击，专门收集目标暴露在外的东西。</p>
      <p><b>肩窥</b>：攻击者在用户访问敏感信息时观察，以便日后使用。有时他们用摄像机录下目标，留待之后分析。图中攻击者读出了桌前输入的 PIN。</p>
      <p><b>翻垃圾</b>：攻击者翻找目标的实体垃圾，寻找有助于达成目标的信息：便利贴上的密码、组织结构图、为编造借口而取得的供应商发票。</p>
      <p><b>卡片克隆</b>：攻击者复制已授权用户的门禁卡，从而可以访问该用户有权访问的所有资源。副本带有相同的卡号 ${M.BADGE_ID}，所以门分辨不出副本和原件。</p>
    `,
    cam: { target: [ST.snoop, 0.6, 0.6], az: -4, el: 26, dist: 38 }, lit: 'surf', look: {}, scene: 'snoop',
    fig: "三种偷取视线所及之物的方式",
  },
  {
    kicker: '2.2', title: "物理漏洞", sub: "损失、损坏、中断、毁灭",
    body: `
      <p class="lede"><b>威胁</b>包括试图造成伤害或破坏的人类攻击者，以及自然灾害。<b>漏洞</b>是可能使资产被危及的弱点或缺陷。</p>
      <p>常见的危害：未经授权访问敏感数据或受限的实体空间；服务中断；数字或实体资源被盗或被毁；以及数据被未经授权地修改。</p>
      <p><b>端口。</b>能够物理接触设备及其端口的攻击者，可以插入键盘记录器或装有恶意软件的外部驱动器，从而收集用户的数据，甚至夺取设备的控制权。他们还可以在物理上毁坏设备，使设备及其数据和服务不可用。</p>
      <p><b>电源。</b>攻击者切断设备电源时，设备及其服务就不可用了。他们可能损坏配电箱里的保险丝或断路器、拔掉或剪断线缆，或破坏变电站和变压器。</p>
      <p><b>灾害。</b>自然灾害可能损坏或毁掉计算机和数据，并中断计算机提供的数字服务。</p>
      <p>而进入存放敏感信息区域的攻击者，可以直接偷走或复制这些信息。</p>
    `,
    cam: { target: [ST.ports - 0.9, 0.8, 0.4], az: -6, el: 26, dist: 36 }, lit: 'workstation', look: {}, scene: 'ports',
    fig: "一个端口、一个断路器、一场水灾",
  },
  {
    kicker: '2.2', title: "评估物理风险", sub: "高、中、低",
    body: `
      <p class="lede">物理接触设备可以让攻击者绕过许多技术控制措施和安全层。所以物理漏洞要像其他风险一样加以评估和记录。</p>
      <p><b>高</b>风险出现在敏感信息或系统暴露于实体空间，而访问没有得到充分限制和控制时。办公室中的例子：${rHigh[2]}。</p>
      <p><b>中</b>风险出现在组织中不关键或不敏感的部分未受保护，因而可能为攻击者对其他资源的初始访问提供立足点时。办公室中的例子：${rMod[2]}。</p>
      <p><b>低</b>风险出现在易受攻击的资产价值很低，且漏洞不太可能被利用时。办公室中的例子：${rLow[2]}。</p>
      <p>接待员的计算机里没有重要的东西，但它是一条入口：让它成为中等风险的，是它所连接的东西。</p>
    `,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 64, dist: 54 }, lit: 'riskzones', look: { risk: 1 }, scene: 'planrisk',
    fig: "办公室里的物理风险",
  },
  {
    kicker: '2.3', title: "管理控制", sub: "培训与工作站策略",
    body: `
      <p class="lede">许多物理防护属于管理层面：人们遵守的规则。其中有两项最重要。</p>
      <p><b>安全意识培训</b>教员工如何为安全出力：识别钓鱼等社会工程企图、不带别人刷卡进入受限区域，以及防止设备被盗。</p>
      <p><b>工作站安全策略</b>规定了保护实体工作场所的措施。它可以根据工作站处理的数据类型分级。图中这张桌子违反了每一条规则，然后策略被逐条应用：</p>
      <ul>${M.POLICY.map(([r]) => `<li>${cap(r)}${r.startsWith('clear') ? " （有时称为清洁桌面策略）" : r.startsWith('a privacy') ? "，或其他物理屏障，使他人看不到屏幕" : r.startsWith('lock') ? " 无人看管，以防未经授权的访问" : ''}.</li>`).join('')}</ul>
    `,
    cam: { target: [ST.desk + 0.2, 1.2, 0.4], az: -8, el: 22, dist: 22 }, lit: 'policy', look: {}, scene: 'desk',
    fig: "一台工作站，应用策略前后",
  },
  {
    kicker: '2.3', title: "物理控制措施", sub: "威慑、预防，以及一次放行一人",
    body: `
      <p class="lede">选择控制措施时，防御者要考虑攻击者可能如何利用漏洞发动攻击，以及如何预防、检测或纠正这种攻击。</p>
      <p>建筑物周围的<b>围栏、大门和防撞柱</b>能威慑攻击者，使其不敢尝试物理进入。门、服务器机柜和计算机上的<b>锁</b>能防止设备被访问或被盗。<b>读卡器</b>记录哪些门禁卡在何时用于哪些入口，并拒绝未授权的门禁卡。</p>
      <p><b>访问控制隔离门厅</b>（两道门，同一时间只开一道）和<b>旋转栅门</b>能防止已授权者有意或无意地放进未授权者。图中两个人凭一张卡进入；门厅里有两个人时，内门不会打开，攻击者只好离开。</p>
      <p>组织可以<b>禁用 USB 端口</b>，使外部驱动器无法加载恶意软件。<b>不间断电源</b>（UPS）在停电时为设备提供备用电力；<b>发电机</b>为整栋建筑或一组关键设备供电。</p>
      <p>缓解措施按风险的<b>严重程度</b>和缓解措施的<b>成本</b>排定优先级（假设的数字）：</p>
      ${tbl(['risk', 'severity', 'mitigation', 'cost'], M.MITIGATIONS.map(m => [m.risk, M.SEV_WORD[m.sev], m.fix, m.cost ? usd(m.cost) : 'none']))}
    `,
    cam: { target: [ST.site - 1.6, 0.4, 0.4], az: -6, el: 46, dist: 36 }, lit: 'vestibule', look: {}, scene: 'site',
    fig: "隔离门厅一次放行一人",
  },
  {
    kicker: '2.4', title: "检测物理攻击", sub: "摄像头、传感器、保安和人员",
    body: `
      <p class="lede">检测性控制措施只有放对位置才有用。</p>
      <p><b>摄像头</b>记录攻击者活动的影像；画面应当被录制和监控，录像有助于事件发生后的调查。要从覆盖范围和角度考虑，把摄像头放在攻击者够不到的地方，并让它能拍到有用的东西。出入口通常是被监视的地方：这里是入口、后门和服务器机房。</p>
      <p><b>运动传感器</b>在有物体移动时通知安保。把它们放在不该有人通行的地方，比如服务器机房，或存放敏感物品且很少有人能进入的地方。在繁忙的区域，它们会引发太多误报，真正的警报也就不太会被当回事。它们与<b>摄像头配合</b>使用效果最好：服务器机房的传感器触发时，服务器机房的摄像头可以确认入侵。</p>
      <p><b>保安</b>监视一个区域并做出响应。<b>固定岗</b>保安为某个区域、入口或高价值物品提供持续的保护，在人流汇聚之处（入口大门、主入口和大厅、通往更高安全区域的入口）最为有效。<b>巡逻</b>保安更难让人预判，会制造时间压力，适合边界和室外区域。</p>
      <p>在该空间工作的<b>员工</b>往往最先注意到不属于这里的人，并能通知安保。</p>
    `,
    cam: { target: [ST.plan + 0.8, 0, 0.4], az: -4, el: 60, dist: 60 }, lit: 'motion', look: { detect: 1 }, scene: 'plandetect',
    fig: "摄像头、一个运动传感器、两名保安",
  },
  {
    kicker: '2.4', title: "日志中的检测", sub: "门开得太久",
    body: `
      <p class="lede">当员工必须刷卡才能打开受限的门时，传感器可以记录门保持打开的时间。门开启的时间比正常更长，是搭便车或尾随的迹象。</p>
      <p>服务器机房门一天的日志（假设）：</p>
      ${pre(logLines)}
      <p>典型的一次开门大约持续 ${M.NORMAL_OPEN.toFixed(1)} 秒（中位数）。有 ${flagged.length === 2 ? "两个" : flagged.length} 次开门（在 ${flagged.map(r => r[0]).join(' and ')}）持续了 ${flagged.map(r => `${r[2].toFixed(1)} s`).join(' and ')}，超过了为审查设定的 ${M.OPEN_LIMIT} 秒上限，并且两次都使用了门禁卡 ${flagged[0][1]}：一张卡，却用了不止一个人通过的时间。</p>
      <p>然后防御者转向摄像头。一旦检测到入侵，实时和录制的影像可以追踪攻击者的路径和行动，而与人脸识别软件配合的摄像头，可以在未授权者进入受控区域时发出警报。</p>
    `,
    cam: { target: [ST.doorlog + 0.4, 2.2, 0], az: -2, el: 6, dist: 32 }, lit: 'logbars', look: {}, scene: 'doorlog',
    fig: "根据刷卡日志统计的开门时长",
  },
];

const at = (s, k) => M.T(s, k);
const where = t => M.inServerRoom(M.kf(M.ADV, t)) ? "服务器机房" : "途中";
export const PLATES = {
  office: { text: "一间办公室（假设）：一个大厅、刷卡门后的开放式办公区、一条走廊、一间档案室和一间服务器机房。", facts: () => [['rooms', M.ROOMS.length], ['desks', M.DESKS.length]] },
  serverroom: { text: "资产：存放客户数据的服务器。它的门没有锁，门外的走廊无人监视。", facts: () => [['racks', M.RACKS.length], ["门锁", 'none']] },
  badgedoor: { text: "一扇刷卡门：一张卡就能打开它，但它看不出有多少人走了进去。", facts: s => [['door', M.kf(M.D1_OPEN, at(s, 'plan'))[0] > 0.05 ? 'open' : 'shut']] },
  people: { text: "一名员工（蓝色）和一名紧跟其后、未被察觉的攻击者（红色）。", facts: s => [['now', M.planPhase(at(s, 'plan'))]] },
  riskzones: { text: "物理风险的三个 CED 级别，放置在这间办公室中。", facts: () => M.PRISK.map(([lvl, room]) => [room, lvl]) },
  cameras: { text: "设在出入口和服务器机房的摄像头，每个都标出了它在地面上的视野。", facts: s => { const t = at(s, 'plandetect'), p = M.kf(M.ADV, t); return M.CAMS.map(c => [c[0], M.inCam(c, p) ? "拍到了攻击者" : '—']); } },
  motion: { text: "一个设在不该有人走动之处的运动传感器：服务器机房。它与该房间的摄像头配合，用来核实警报。", facts: s => { const t = at(s, 'plandetect'); return [['sensor', t >= M.T_MOTION && t < M.PLAN_FADE[1] ? "检测到移动" : 'quiet'], ['camera', t >= M.T_VERIFY && t < M.PLAN_FADE[1] ? "入侵已核实" : '—']]; } },
  guards: { text: "一名固定岗保安在人流汇聚之处，一名巡逻保安在周边巡逻。", facts: () => [['stationary', 'lobby'], ['patrolling', "室外，每圈一个循环"]] },
  message: { text: "一条由社会工程手段构成的消息（假设）。", facts: () => [['tactics', M.CUES.length]] },
  cue: { text: "亮起那一行所用的手段。", facts: s => { const p = M.pressureAt(at(s, 'pressure')), c = M.PRESSURE[p.line]; return [['tactic', c[0]], ['how', c[2]]]; } },
  org: { text: "组织：城墙之内的一切，只有凭凭据才能进入。", facts: () => [['inside', "内部人员"]] },
  foes: { text: "五类攻击者，各有典型的动机。", facts: s => { const f = M.FOES[M.foesAt(at(s, 'foes')).k]; return [['type', f[0]], ['motive', f[1]], ['note', f[2]]]; } },
  netp: { text: "一个小型网络（假设）：路由器后面有两台工作站、一台管理服务器、一台数据服务器和一台日志服务器。", facts: () => [['devices', Object.keys(M.NETP.at).length - 1]] },
  intrusion: { text: "攻击者的进展，一次一个阶段。", facts: s => { const p = M.phasesAt(at(s, 'phases')); return [['phase', `${M.PHASES.length} 个中的 ${p.k + 1} 个：${M.PHASES[p.k][0]}`], ['doing', M.PHASES[p.k][1]]]; } },
  logs: { text: "日志服务器对所发生之事的记录，直到攻击者将其编辑。", facts: () => [['entries', M.LOGS.length]] },
  asset: { text: "资产：一台存放客户数据的服务器。", facts: () => [['asset', 'data']] },
  vuln: { text: "漏洞：一扇没有锁的门。装上锁，这条入口就被堵死了。", facts: s => [['door', M.tripleAt(at(s, 'triple')).open ? "没有锁" : 'locked']] },
  threat: { text: "威胁：一名想要这些数据的攻击者。", facts: s => [["到达资产", M.tripleAt(at(s, 'triple')).hit ? "是：风险成为现实" : 'no']] },
  lock: { text: "一把锁：一种预防性物理控制措施，消除了漏洞。", facts: () => [['type', 'physical'], ['function', 'preventative']] },
  matrix: { text: "横轴为可能性，纵轴为严重程度。每个格子的定性评级综合了两者。", facts: () => [['scale', M.RATINGS.join(', ')]] },
  risks: { text: "一家兽医诊所（假设）面临的风险，每项按其可能性和严重程度放置。", facts: s => { const r = M.RISKS[M.matrixAt(at(s, 'matrix')).lit]; return [['risk', `${r.n}. ${r.name}`], ['likelihood', M.LIKE[r.l]], ['severity', M.SEV[r.s]], ['rating', r.rate]]; } },
  losses: { text: "定量评级：每项风险每年的估计损失（假设），用其柱子的高度表示。", facts: () => M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, `${usd(r.loss)}`]) },
  stations: { text: "管理风险的四种方式，按得到剩余风险的顺序排列。", facts: () => [['options', M.RESPONSES.join(', ')]] },
  riskcol: { text: `风险：估计每年 ${usd(R.start)}（假设）。它的高度是剩下的部分。`, facts: s => { const r = M.respondAt(at(s, 'respond')); return [['at', M.RESPONSES[r.station]], ["剩余风险", `每年 ${usd(Math.round(r.left / 1000) * 1000)}`]]; } },
  insurer: { text: "转移：由保险公司承担一部分负担。", facts: () => [['transferred', usd(R.transfer)]] },
  control: { text: "缓解：加密和线缆锁。", facts: () => [['removes', usd(R.mitigate)], ['costs', `每年 ${usd(R.control)}`], ["成本效益高", M.COST_EFFECTIVE ? 'yes' : 'no']] },
  record: { text: "一条客户记录（假设）。", facts: () => [['balance', M.CIA_VAL[0]]] },
  cia: { text: "机密性、完整性和可用性，被逐一破坏。", facts: s => { const c = M.CIA[M.ciaAt(at(s, 'cia')).k]; return [['principle', c[0]], ['ensures', c[1]], ["没有它", c[2]]]; } },
  ctlgrid: { text: "侧边是三种类型的控制措施，横向是三种功能。", facts: () => [['types', M.TYPES.join(', ')], ['functions', M.FUNCS.join(', ')]] },
  ctl: { text: "每种类型和功能各一个例子。", facts: s => { const c = M.CONTROLS[M.gridAt(at(s, 'grid')).k]; return [['control', c[2]], ['type', M.TYPES[c[0]]], ['function', M.FUNCS[c[1]]]]; } },
  rings: { text: "围绕数据的六层防线。", facts: () => M.LAYERS.map((l, i) => [`${i + 1}`, l]) },
  intruder: { text: "攻击者，由外向内推进。", facts: s => { const r = M.ringsAt(at(s, 'rings')); return [["已通过的层", `${Math.min(r.crossed, M.STOP)} of ${M.LAYERS.length}`], ["被拦下于", r.halted ? `${M.LAYERS[M.STOP]}层` : '—']]; } },
  door1: { text: "通往受限区域的刷卡门，配有读卡器。", facts: s => [['door', M.doorAt(at(s, 'door')).door > 0.05 ? 'open' : 'shut']] },
  pawns: { text: "员工（蓝色）和攻击者（红色）。", facts: s => { const d = M.doorAt(at(s, 'door')); return [['attack', d.piggy ? 'piggybacking' : 'tailgating'], ['employee', d.piggy ? "扶住了门：被说服" : 'unaware']]; } },
  surf: { text: "肩窥：读取用户键入或看到的内容。", facts: () => [["看到的内容", `PIN ${M.PIN}`]] },
  dumpster: { text: "翻垃圾：垃圾里仍然有信息。", facts: () => [['found', "便利贴上的密码"]] },
  clone: { text: "卡片克隆：读取卡号并写入一张空白卡。", facts: () => [["卡号", M.BADGE_ID], ["副本能打开", "原件能打开的一切"]] },
  workstation: { text: "一台 USB 端口外露的工作站。", facts: s => [["已插入", M.portsAt(at(s, 'ports')).k === 0 ? "带有恶意软件的 U 盘" : '—']] },
  power: { text: "为一台服务器供电的配电箱。", facts: s => { const p = M.portsAt(at(s, 'ports')); return [['server', p.k === 1 && p.on > 0.5 ? "不可用：没有电" : 'running']]; } },
  flood: { text: "一场自然灾害：水涌到了设备处。", facts: () => [['threat', "自然灾害"]] },
  desk: { text: "开放式办公室里的一张桌子。", facts: () => [['rules', M.POLICY.length]] },
  policy: { text: "工作站安全策略，逐条应用。", facts: s => { const d = M.deskAt(at(s, 'desk')); return M.POLICY.map(([r], i) => [r, d.fix[i] > 0.5 ? 'done' : "尚未"]); } },
  perimeter: { text: "围栏、大门和防撞柱：起威慑作用的物理控制措施。", facts: () => [['function', "威慑、预防"]] },
  vestibule: { text: "访问控制隔离门厅：只有外门关闭且里面只有一个人时，内门才会打开。", facts: s => { const v = M.vestAt(at(s, 'site')); return [['inside', v.two ? "两个人：内门保持锁闭" : "一个人或没人"]]; } },
  vestpeople: { text: "一名员工（蓝色）和一名攻击者（红色）试图凭同一张卡跟着进入。", facts: () => [['badges', 1]] },
  logbars: { text: "服务器机房的门每次刷卡后敞开了多久（假设）。红色：超过了审查上限。", facts: () => [['openings', M.DOORLOG.length], ['flagged', M.FLAGGED.length], ['median', `${M.NORMAL_OPEN.toFixed(1)} s`]] },
  limit: { text: `审查上限：${M.OPEN_LIMIT} 秒。`, facts: () => [['limit', `${M.OPEN_LIMIT} s`]] },
};
