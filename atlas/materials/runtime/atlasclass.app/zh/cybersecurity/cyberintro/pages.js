// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every person, message, network and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const sci = v => { const e = Math.floor(Math.log10(v)); return `${(v / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };
const time = s => s < 86400 ? `${(s / 3600).toFixed(1)} hours` : `${sci(s / M.YEAR_S)} years`;
const n0 = v => Math.round(v).toLocaleString('en-US');
const [KP, KF, KR] = M.KINDS;
const lst = a => `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;

export const PAGES = [
  {
    kicker: "第1章", title: "安全入门", sub: "社会工程、密码、公共 Wi-Fi 与 AI",
    body: `
      <p class="lede">攻击者很少直接硬攻系统。他们会找最容易的入口：一个能被说动而采取行动的人、一个能被猜出的密码、一个能被伪造的网络。</p>
      <p>图中依次对同一个目标施展三种途径。一条为诱使目标点击而设计的<b>消息</b>（社会工程）；对弱密码的一连串<b>猜测</b>（弱身份验证）；以及一个名字几乎和咖啡馆一样的<b>伪造 Wi-Fi 网络</b>，它把目标的流量转给攻击者（公共 Wi-Fi）。</p>
      <p>本章是 AP Cybersecurity 的第 1 单元，在课程框架中约占 ${M.PERIODS} 个课时。内容包括社会工程（1.1）、密码攻击的迹象与更强的身份验证（1.2）、攻击者以及对公共网络的攻击（1.3）、攻击者如何使用 AI（1.4），以及防御者如何使用 AI（1.5）。</p>
      <p>本单元开启课程的三项技能：解释漏洞如何产生<b>风险</b>、找到<b>缓解</b>风险的办法，以及根据日志中可疑活动的迹象（称为<b>入侵指标</b>，IoC）<b>检测</b>攻击。考试按技能而非单元分配权重：${lst(M.SKILLS)} 各占选择题部分的 ${M.SKILL_W}。</p>
    `,
    cam: { target: [ST.open - 0.2, 1.2, -0.6], az: -4, el: 26, dist: 44 }, lit: 'adversary', look: {}, scene: 'open',
    fig: "三种攻击途径",
  },
  {
    kicker: '1.1', title: "社会工程", sub: "操纵的是人，而不是机器",
    body: `
      <p class="lede"><b>社会工程</b>攻击利用心理手段来操纵用户，使其泄露敏感信息、下载恶意文件或点击恶意链接。</p>
      <p>让目标泄露信息称为<b>诱导</b>（elicitation）。另外两种行为，则是让攻击者得以进入目标的设备，或进入目标会输入密码的页面。</p>
      <p>社会工程可以当面进行，但更多是通过<b>电子邮件</b>、<b>短信</b>或<b>社交媒体消息</b>。图中沿每个渠道各发出一条消息，并显示它想要的行为：通过${M.CHANNELS[0][1]}，${M.ACTIONS[0]}；通过${M.CHANNELS[1][1]}，${M.ACTIONS[1]}；通过${M.CHANNELS[2][1]}，${M.ACTIONS[2]}。</p>
      <p>这不需要任何技术缺陷：只要目标照消息的要求去做，攻击就能奏效。所以防御要从识别消息开始。</p>
    `,
    cam: { target: [ST.se - 0.2, 2.2, 0], az: -4, el: 8, dist: 40 }, lit: 'channels', look: {}, scene: 'se',
    fig: "三个渠道，三种行为",
  },
  {
    kicker: '1.1', title: "恐吓与紧迫感", sub: "人们为什么先行动后思考",
    body: `
      <p class="lede">攻击者常用两种心理手段。<b>恐吓</b>是以负面后果威胁目标，迫使其服从。<b>紧迫感</b>是制造理由，让目标必须迅速行动。</p>
      <p>两者都依赖常见的心理学原理。恐吓利用了人天生厌恶负面后果的特点：通过强调这些后果，攻击者用<b>恐惧</b>促使目标行动。紧迫感利用了人对有时间限制的需求会迅速做出反应的天性：感到被迫立即回复的目标<b>不会花时间</b>去考虑这一行为是否合理或安全。</p>
      <p>图中依次点亮一封假设的钓鱼邮件的各个线索：</p>
      ${pre(M.EMAIL)}
      <p>紧迫感：“${M.DEADLINE_H} 小时内”，出现在主题中，正文里又出现一次。恐吓：账户将被“永久删除”，文件将“丢失”。还有另外两个迹象：发件人的域名 <code>papertrai1-support.example</code> 用数字 1 代替字母 l，仿冒真正的 <code>papertrail.example</code>，而链接指向的正是这个相似域名。</p>
      <p>安全的做法是慢下来：不要用消息中的链接；自己去访问真正的网站或应用，并核实。</p>
    `,
    cam: { target: [ST.cues + 0.9, 2.4, 0], az: 0, el: 6, dist: 50 }, lit: 'cuetags', look: {}, scene: 'cues',
    fig: "钓鱼邮件的线索",
  },
  {
    kicker: '1.1', title: "受害者失去什么", sub: "信息、验证码和对设备的控制",
    body: `
      <p class="lede">社会工程攻击造成的损害取决于受害者交出了什么。</p>
      <p>可能导致冒充的<b>个人信息</b>：姓名、电话号码、地址、工作单位、宠物的名字、生日。很多网站正是用这些信息作为验证身份的<b>验证问题</b>。图中受害者的${M.INFO.map(([k]) => k).join(', ')}落到了攻击者手里，攻击者用“${M.CHALLENGE.a}”回答了“${M.CHALLENGE.q}”。</p>
      <p><b>安全信息</b>，如<b>一次性密码</b>（OTP）或登录验证码。拿到验证码 ${M.OTP}，攻击者就能<b>以受害者的身份</b>登录某项服务。</p>
      <p><b>恶意软件。</b>一次下载或点击就可能在设备上安装恶意软件，窃取 Web 浏览器中的信息（这里是${lst(M.STOLEN)}），或把受害者引向一个会获取其登录凭据的网站。</p>
    `,
    cam: { target: [ST.impact, 2.2, 0], az: 0, el: 8, dist: 36 }, lit: 'handed', look: {}, scene: 'impact',
    fig: "信息、验证码、恶意软件",
  },
  {
    kicker: '1.2', title: "密码攻击的迹象", sub: "阅读账户的登录日志",
    body: `
      <p class="lede">在<b>在线密码攻击</b>中，攻击者尝试用常见密码、常见的密码模式或被盗的密码登录某台设备或某项服务。</p>
      <p>在登录日志中，它的迹象有：<b>短时间内大量失败的尝试</b>、<b>异常时间</b>的登录尝试，以及来自<b>未知设备</b>的尝试。</p>
      <p>一个假设账户的活动：</p>
      ${pre([M.LOG_HEAD, ...M.LOG.map(M.logLine)])}
      <p>机主从一台已知的笔记本电脑登录，时间在${M.HOME.ip}，集中在周末和晚上（图中的蓝色）。随后，在某个周二的清晨，${M.ATTACK.ip} 处的一台未知设备发起了 ${M.failsFrom(M.ATTACK.ip)} 次失败的尝试，间隔 ${M.ATTACK.every} 秒，从第一次到最后一次共 ${M.BURST_S} 秒：所有迹象同时出现（红色）。紧接着的那次成功是日志中最糟糕的一行：攻击得手了，这个账户不再只属于机主一个人。</p>
      <p>如此规律的突发是脚本，而不是人在键入。按 IP 地址和每分钟统计失败次数，防御者就能发现它。</p>
    `,
    cam: { target: [ST.log - 1.6, 3.2, 0], az: 0, el: 4, dist: 64 }, lit: 'burst', look: {}, scene: 'log',
    fig: "突然激增的登录失败",
  },
  {
    kicker: '1.2', title: "弱身份验证", sub: "模式，以及由一个人的生活构建的字典",
    body: `
      <p class="lede">很多人设置密码时遵循常见的模式，攻击者对此一清二楚。</p>
      <p>这些模式有：以一两个单词开头，加一个两位数（常是年份），在末尾放一个特殊字符；包含家人或宠物的名字；包含对本人有特殊意义的日期。</p>
      <p>所以攻击者会根据收集到的目标个人信息（生日、纪念日、宠物和家人的名字）建立一个可能密码的<b>字典</b>，再由<b>自动化工具</b>逐个提交。</p>
      <p>图中攻击者知道一个假设目标的宠物（${M.TARGET.pet}）、姐妹（${M.TARGET.sister}）以及出生年月（${M.TARGET.month}/${M.TARGET.born}）。${D()} 生成了 ${M.DICT.length} 个候选密码。目标的密码 ${M.SECRET} 完全符合这种模式：它是第 ${M.HIT + 1} 次猜测。</p>
    `,
    cam: { target: [ST.dict - 0.9, 2.6, 0], az: 0, el: 6, dist: 52 }, lit: 'dictionary', look: {}, scene: 'dict',
    fig: "由个人信息建立的字典",
  },
  {
    kicker: '1.2', title: "长、随机且唯一", sub: "字典找不到的密码",
    body: `
      <p class="lede">用户应当创建<b>长</b>、<b>随机</b>且<b>唯一</b>的密码，并避免使用名字、日期，或其他对本人有特殊意义的词语或数字。</p>
      <p>又长又随机，会让猜测无望。图中统计了攻击者必须尝试的密码数量（对数刻度），假设每秒猜测 ${M.RATE.toLocaleString('en-US')} 次；平均来说，猜到一半时就会碰上正确的那个：</p>
      ${tbl(['password', 'possible', "平均用时"], M.KINDS.map(k => [`${k.name}<br><code>${esc(k.ex)}</code>`, `${k.how} = ${sci(k.count)}`, time(M.avgSeconds(k))]))}
      <p>这种模式在 ${time(M.avgSeconds(KP))} 内就被攻破，而由目标自己的词语构成的字典则小得多。五个随机单词大约需要 ${time(M.avgSeconds(KF))}。</p>
      <p><b>唯一</b>很重要，因为被盗的密码会被拿到其他网站上去试：在已遭泄露的网站上用过的密码，根本不用猜。</p>
      <p><b>密码管理器</b>可以生成并保存强密码（比如那种 16 个随机字符的密码），用户也可以为自己的账户设置长而唯一的<b>口令短语</b>。</p>
    `,
    cam: { target: [ST.strength + 0.2, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'krandom', look: {}, scene: 'strength',
    fig: "要试多少个密码",
  },
  {
    kicker: '1.2', title: "多因素身份验证", sub: "只有密码是不够的",
    body: `
      <p class="lede">只要有条件，用户就应当启用<b>多因素身份验证</b>（MFA），它除密码之外，还要求提供额外的身份证明，例如一次性验证码。</p>
      <p>MFA 是额外的一层安全：仅凭猜出、被钓走或被盗的密码，已经打不开账户了。</p>
      <p>图中同一个登录表单运行了两次。拿着被盗密码的攻击者通过了第一步，随后被要求输入发送到机主手机上的验证码，而攻击者没有这个验证码：被拒绝。机主输入同样的密码，再输入手机上的验证码（${M.MFA_CODE}，假设）：登录成功。</p>
      <p>MFA 也是 1.1 中的攻击要索取一次性验证码的原因之一。把验证码念给攻击者的受害者，连第二因素也一并交了出去：真正的服务从来不会索要它。</p>
    `,
    cam: { target: [ST.mfa - 0.2, 2.0, 0], az: 0, el: 8, dist: 28 }, lit: 'factor', look: {}, scene: 'mfa',
    fig: "先是被盗的密码，再是验证码",
  },
  {
    kicker: '1.3', title: "攻击者", sub: "技能与动机",
    body: `
      <p class="lede">可以按<b>技能水平</b>给攻击者分类。</p>
      <p><b>低技能攻击者</b>依赖他人开发、可以在网上买到的恶意网络工具。他们使用的工具利用的是<b>已知漏洞</b>。</p>
      <p><b>高技能攻击者</b>可以开发新的恶意网络工具，或修改现有工具，以适应新的防御技术和工具。他们还能发现没有文档记录的漏洞，称为<b>零日漏洞</b>。</p>
      <p>图中低技能攻击者买来一个工具，对系统 ${M.KNOWN_VULNS} 个已知漏洞中的一个下手；高技能攻击者则自己开发工具，并找到一个无人登记过的漏洞。</p>
      <p>攻击者的<b>动机</b>也多种多样：${lst(M.MOTIVES)}。攻击者是谁、为什么出手，能让防御者知道他们可能攻击什么、攻击得多猛。</p>
    `,
    cam: { target: [ST.adv - 1.4, 2.2, 0], az: 0, el: 10, dist: 50 }, lit: 'highskill', look: {}, scene: 'adv',
    fig: "低技能与高技能",
  },
  {
    kicker: '1.3', title: "恶意双胞胎", sub: "一个外观相似的无线网络",
    body: `
      <p class="lede">在<b>恶意双胞胎</b>攻击中，攻击者架设自己的无线接入点（WAP），其服务集标识符（SSID，即网络名称）与目标网络相似或相同。</p>
      <p>受害者可能在不知情的情况下选择并连接到这个恶意双胞胎，使攻击者得以截获其网络流量。图中咖啡馆的网络（假设）名为“${M.SSID.real}”；紧挨着它的攻击者的网络名为“${M.SSID.twin}”。笔记本电脑加入了这个双胞胎，每个数据包都经过攻击者之手。</p>
      <p>攻击者能读到什么，取决于协议。它<b>无法读取使用 HTTPS 等加密协议的流量</b>：这些数据包保持密封。而未加密的 <b>DNS 查询</b>（笔记本电脑询问 ${M.DNSQ} 在哪里）可以被读取，并显示受害者访问了哪些网站。</p>
      <p>防御办法：核实你要加入的任何无线网络的名称是否与你打算加入的网络名称<b>完全一致</b>。伪造的网络还可能显示一个假的登录页面（强制门户），索要账户密码；不要给它。</p>
    `,
    cam: { target: [ST.twin - 0.6, 1.2, 0.4], az: -4, el: 30, dist: 44 }, lit: 'eviltwin', look: {}, scene: 'twin',
    fig: "一个恶意双胞胎",
  },
  {
    kicker: '1.3', title: "干扰与战争驾驶", sub: "另外两种无线攻击",
    body: `
      <p class="lede">在<b>干扰</b>攻击中，攻击者用与无线网络同一频率范围的强电磁（EM）信号淹没某个区域。</p>
      <p>干扰信号会阻止接入点（AP）与其用户之间的正常流量。阻止用户访问资源的攻击称为<b>拒绝服务</b>（DoS）攻击。图的左侧，干扰器开启期间，用户的流量就中断了。</p>
      <p>在<b>战争驾驶</b>攻击中，攻击者一边开车或步行绕着目标转，一边试图探测无线网络的<b>信标</b>，也就是接入点发出的通告。</p>
      <p>探测到的信号会告诉攻击者所用无线网络的类型（这里是假设的“${M.BEACON.ssid}”，${M.BEACON.security}），并显示信号延伸到<b>建筑物外部</b>的位置。图的右侧，汽车在绕行约 ${Math.round(M.HEARD_FRAC * 100)}% 的路程上能听到员工网络，全部在围墙之外：攻击者无需进入就能在这些地方展开行动。</p>
    `,
    cam: { target: [ST.jam + 1.0, 0.6, 0], az: -2, el: 38, dist: 64 }, lit: 'jammer', look: {}, scene: 'jam',
    fig: "一个干扰器；一辆监听信标的汽车",
  },
  {
    kicker: '1.3', title: "保护公共 Wi-Fi 上的数据", sub: "加密与 VPN",
    body: `
      <p class="lede">大多数互联网协议都经过加密，以保护网络流量。但并非所有协议都加密，所以个人在选择是否加入未加密的 Wi-Fi 网络时，可以权衡<b>自己数据的敏感程度</b>。</p>
      <p>某些数据，如 <b>DNS 查询</b>，在未加密的网络上可能很脆弱：附近的任何人或网络的所有者，都可能得知正在访问哪些网站。</p>
      <p>个人可以考虑使用<b>虚拟专用网络</b>（VPN），它会把所有流量加密后送到 VPN 运营商的系统。图中流量在隧道内经过咖啡馆的接入点和服务提供商，它们只能看到加密的数据。</p>
      <p>VPN 并不会让流量对所有人都不可见。流量在 VPN 服务器处被解密：<b>VPN 提供商可以查看流量</b>。VPN 把信任从咖啡馆和服务提供商转移到了 VPN 运营商身上。</p>
      <p>综合起来，习惯是：只加入名称与你想加入的网络完全一致的网络，优先选择 HTTPS 等加密连接，数据重要时使用 VPN。</p>
    `,
    cam: { target: [ST.vpn, 0.8, 0], az: -4, el: 20, dist: 50 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "一条 VPN 隧道",
  },
  {
    kicker: '1.4', title: "AI 克隆的声音", sub: "冒充与共享暗号",
    body: `
      <p class="lede">攻击者可以使用 AI 驱动的工具，利用某人现有的<b>声音和图像样本</b>，创建此人的数字化身。</p>
      <p>借助这类工具，攻击者可以在电话里，甚至视频通话中冒充某人，造成经济损失，或导致敏感信息、隐私信息被泄露。随着越来越多的组织采用<b>声纹身份验证</b>，声音冒充的潜在影响更大。</p>
      <p>图中（假设）一位青少年的声音，只需来自 ${M.POSTS} 条公开视频的 ${M.VOICE_S} 秒样本，工具就足以将它克隆出来。克隆的声音打电话给一位亲戚，惊慌失措地要保释金。</p>
      <p>防护办法：与亲密的朋友和亲人约定<b>共享暗号</b>，也就是只有你们两人知道的一个暗语或短语，以便在重大情形下互相确认身份。亲戚索要这个暗号，克隆的声音答不上来。</p>
      <p>还要启用 <b>MFA</b>：如果攻击者克隆声音来进入使用声纹验证的系统，要求第二因素仍能把他们挡在外面。</p>
    `,
    cam: { target: [ST.clone - 1.4, 2.6, 0], az: 0, el: 6, dist: 50 }, lit: 'fakecall', look: {}, scene: 'clone',
    fig: "克隆的声音打来电话",
  },
  {
    kicker: '1.4', title: "攻击中的生成式 AI", sub: "钓鱼、泄露、投毒与侦察",
    body: `
      <p class="lede">生成式 AI 工具，如<b>大语言模型</b>（LLM），能在多个方面帮助攻击者。</p>
      <p><b>用任何语言钓鱼。</b>语言不自然曾经是识破非母语者所写钓鱼内容的一个办法。有了 LLM，任何目标语言的消息读起来都像母语者写的，这条线索就没有了。</p>
      <p><b>套取信息。</b>攻击者可以构造提示词，从 LLM 中套取安全信息或敏感信息；这些信息可能来自<b>用户输入</b>，也可能来自训练模型所用的大型数据集。<b>投毒。</b>攻击者可以发布或修改带有虚假信息的网站，使其被纳入 LLM 的训练集，模型随后重复这些信息（图中是一个虚假的求助热线号码）。</p>
      <p><b>侦察与代码。</b>AI 工具可以扫描互联网，收集目标在社交媒体和公共网站上发布的内容；AI 编程工具还能帮助编写新的恶意软件、修改应用程序代码使其做出恶意行为，或在大型代码库中找出漏洞。</p>
      <p>防护办法：不要向聊天机器人或虚拟助手等 AI 工具输入个人数据或敏感数据（有些工具会把用户输入再用于训练），并认真评估 AI 的输出，用信誉良好、稳定、非 AI 的来源加以核实。</p>
    `,
    cam: { target: [ST.llm - 1.0, 2.8, 0], az: 0, el: 6, dist: 50 }, lit: 'llm', look: {}, scene: 'llm',
    fig: "被用来对付自己用户的 LLM",
  },
  {
    kicker: '1.5', title: "防御中的 AI，由审核人把关", sub: "配置、代码与检测规则",
    body: `
      <p class="lede">防御者同样使用 AI 驱动的工具，规则始终一致：建议被采用之前，要由内行的人审核。</p>
      <p>AI 工具可以审查防火墙规则、访问控制等<b>安全配置</b>，并推荐更安全的选项：由内行的<b>安全技术员</b>检查。它们可以分析<b>应用程序代码</b>以找出漏洞并推荐缓解措施：由内行的<b>程序员</b>审核。它们还可以为<b>自动化检测系统提出规则</b>：加入之前由内行的<b>检测工程师</b>审核。</p>
      <p>图中（假设）一个工具提出了 ${M.RECS.length} 条建议：</p>
      ${tbl(['recommendation', "审核人", 'result'], M.RECS.map(r => [`${r.kind}: ${r.text}`, r.who, r.ok ? 'approved' : 'rejected']))}
      <p>其中 ${M.APPLIED} 条是合理的，会进入在线系统。最后一条会让所有用户都无法访问文件服务器，所以技术员否决了它。工具速度快；审核人则知道系统是做什么用的。</p>
    `,
    cam: { target: [ST.review - 0.8, 2.2, 0], az: 0, el: 10, dist: 46 }, lit: 'reviewer', look: {}, scene: 'review',
    fig: "每条建议都经过审核",
  },
  {
    kicker: '1.5', title: "更快、更准确的检测", sub: "数百万个事件，少数几条警报",
    body: `
      <p class="lede">网络上每天发生的数百万个数字事件中，有一些很可能是攻击者在行动。人类不可能把它们全部仔细检查一遍。</p>
      <p>一个假设的网络每天记录 ${n0(M.EVENTS)} 个事件。一位分析员每分钟仔细查看一个，一个 ${M.SHIFT_H} 小时的班次能看 ${M.PER_SHIFT} 个：要 ${n0(M.DAYS_ALL)} 个班次才能看完一天的事件。</p>
      <p>AI 驱动的工具可以经过<b>训练</b>，快速分析数字事件，把很可能是恶意的和无害的区分开。如果工具标记了其中的 ${(M.FLAG_RATE * 100).toFixed(2)}%，那就是每天 ${n0(M.FLAGGED)} 个：正好是一位分析员一个班次的量。</p>
      <p>这些工具可以被设定为在检测到很可能是恶意的活动时向人类网络安全人员发出<b>警报</b>，或根据活动类型采取<b>具体的纠正措施</b>：图中是封锁地址 ${M.BLOCKED_IP}。</p>
      <p>这样，威胁检测与响应团队就能发现恶意活动并迅速介入，防止数字基础设施和数据遭受损失、伤害、破坏与毁灭。</p>
    `,
    cam: { target: [ST.triage - 2.4, 1.6, 0], az: 0, el: 14, dist: 46 }, lit: 'sorter', look: {}, scene: 'triage',
    fig: "事件被筛成警报",
  },
];
function D() { return `${M.D_WORDS.length} 个单词 × ${M.D_NUMS.length} 个数字（${M.D_NUMS.join(', ')}）× ${M.D_SYMS.length} 个符号（${M.D_SYMS.join(' ')}）`; }

const at = (s, k) => M.U(s, k);
export const PLATES = {
  target: { text: "目标：一个人和一台笔记本电脑。每种途径都通过这个人、一个密码或网络起作用。", facts: () => [['avenues', M.AVENUES.length]] },
  adversary: { text: "攻击者：尝试最容易的入口。", facts: s => [['now', M.AVENUES[M.openAt(at(s, 'open')).k][2]]] },
  msg: { text: "社会工程：一条设计用来让目标点击、下载或泄露信息的消息。", facts: () => [["单元主题", '1.1']] },
  login: { text: "弱身份验证：自动化工具不断猜测，直到猜中密码。", facts: () => [["单元主题", '1.2']] },
  wifi: { text: "公共 Wi-Fi：一个名字像咖啡馆网络、由攻击者运营的网络。", facts: () => [['real', `“${M.SSID.real}”`], ['fake', `“${M.SSID.twin}”`]] },
  seadv: { text: "攻击者用心理手段对目标的行为施加影响。", facts: () => [['tactics', "恐吓、紧迫感"]] },
  victim: { text: "目标被要求采取一个行动。", facts: () => M.ACTIONS.map((a, i) => [`${i + 1}`, a]) },
  channels: { text: "社会工程常通过电子邮件、短信或社交媒体消息进行；也可以当面进行。", facts: s => [['now', M.CHANNELS[M.seAt(at(s, 'se')).k][1]]] },
  action: { text: "攻击者想要的：信息（诱导）、一次恶意下载，或对恶意链接的一次点击。", facts: s => [['now', M.ACTIONS[M.seAt(at(s, 'se')).k]]] },
  email: { text: "一封假设的钓鱼邮件。其中的服务和两个域名都是虚构的（.example 专门保留给示例使用）。", facts: () => [['sender', 'papertrai1-support.example'], ["真实域名", 'papertrail.example']] },
  cuetags: { text: "迹象：紧迫感和恐吓（手段）、一个相似的发件人和一个相似的链接。", facts: s => { const c = M.CUES[M.cuesAt(at(s, 'cues')).k]; return [['cue', c.kind], ['what', c.what]]; } },
  clock: { text: "紧迫感：要求立刻行动的理由，让人来不及停下来核实。", facts: () => [['deadline', `${M.DEADLINE_H} hours`]] },
  victim2: { text: "受害者交出了某些东西：信息、验证码，或一次运行恶意软件的点击。", facts: s => [['now', M.IMPACTS[M.impactAt(at(s, 'impact')).k]]] },
  adv2: { text: "攻击者随后冒充受害者行事。", facts: () => [["验证问题的答案", M.CHALLENGE.a], ["一次性验证码", M.OTP]] },
  account: { text: "受害者的账户：验证问题和一次性验证码挡在账户与攻击者之间，直到受害者把它们交出去。", facts: () => [['challenge', M.CHALLENGE.q]] },
  handed: { text: "交出了什么，决定了影响：冒充、以受害者身份登录，或设备运行了恶意软件。", facts: () => [['information', M.INFO.map(([k]) => k).join(', ')], ['code', M.OTP], ['malware', M.MALWARE]] },
  logbook: { text: "一个假设账户的登录日志：日期和时间、IP 地址、设备、结果。", facts: () => [['entries', M.LOG.length], ['failed', M.LOG.filter(e => !e.ok).length]] },
  burst: { text: "在线密码攻击的迹象同时出现：短时间内大量失败、发生在异常时段、来自未知设备。", facts: () => [["IP 地址", M.ATTACK.ip], ["失败的尝试", M.failsFrom(M.ATTACK.ip)], ['over', `${M.BURST_S} s`], ['then', "一次成功"]] },
  known: { text: "机主自己的登录：一台已知的笔记本电脑，在晚上和周末。", facts: () => [["IP 地址", M.HOME.ip], ['device', "一台已知的笔记本电脑"]] },
  personal: { text: "收集到的目标个人信息（假设）。", facts: () => [['pet', M.TARGET.pet], ['sister', M.TARGET.sister], ['born', `${M.TARGET.month}/${M.TARGET.born}`]] },
  pattern: { text: "常见的模式：一两个单词，一个两位数（常是年份），末尾一个特殊字符。", facts: () => [['example', M.SECRET]] },
  dictionary: { text: "目标的单词、数字和常见符号的所有组合。", facts: () => [['candidates', M.DICT.length], ["正确的那个", `number ${M.HIT + 1}`]] },
  tool: { text: "自动化工具逐个提交候选密码。", facts: s => { const d = M.dictAt(at(s, 'dict')); return [["目前已猜测的次数", d.open ? M.HIT + 1 : Math.max(0, d.guess + 1)]]; } },
  tlogin: { text: "目标的登录。猜到匹配的那个就会打开。", facts: s => [['state', M.dictAt(at(s, 'dict')).open ? `被 ${M.SECRET} 打开` : 'locked']] },
  kpattern: { text: `常见的模式：${KP.how}。`, facts: () => [['possible', sci(KP.count)], ["平均用时", time(M.avgSeconds(KP))]] },
  kphrase: { text: `由五个随机单词组成的口令短语：${KF.how.replace(/<[^>]+>/g, '')}。`, facts: () => [['possible', sci(KF.count)], ["平均用时", time(M.avgSeconds(KF))]] },
  krandom: { text: "十六个随机字符，就像密码管理器会生成的那样。", facts: () => [['possible', sci(KR.count)], ["平均用时", time(M.avgSeconds(KR))]] },
  form: { text: "带 MFA 的登录：先输入密码，再输入一次性验证码。", facts: s => { const m = M.mfaAt(at(s, 'mfa')); return [['who', m.side ? 'owner' : 'adversary'], ['result', m.end > 0.5 ? (m.side ? "已登录" : 'denied') : '…']]; } },
  mfaadv: { text: "拿着被盗密码的攻击者。没有第二因素，这还不够。", facts: () => [['has', 'password'], ['lacks', "验证码"]] },
  owner: { text: "机主拥有两个因素：密码，以及接收验证码的手机。", facts: () => [['code', M.MFA_CODE]] },
  factor: { text: "第二因素：发送到机主手机上的一次性验证码，是额外的身份证明。", facts: () => [['code', M.MFA_CODE]] },
  system: { text: "一个有已知漏洞的系统，以及一个没有文档记录的漏洞。", facts: () => [['known', M.KNOWN_VULNS], ['undocumented', 1]] },
  zeroday: { text: "零日漏洞：由高技能攻击者发现的、没有文档记录的漏洞。", facts: () => [['documented', 'no']] },
  lowskill: { text: "低技能：依赖他人制作、可以在网上买到的工具，这些工具利用已知漏洞。", facts: () => [['tool', 'bought'], ['target', "已知漏洞"]] },
  highskill: { text: "高技能：自己开发或修改工具，以适应新的防御，并能发现零日漏洞。", facts: () => [['tool', "自己开发或修改"], ['target', "也有零日漏洞"]] },
  twinlaptop: { text: "顾客的笔记本电脑：它按名称加入被告知的网络。", facts: () => M.NEARBY.map((n, i) => [`network ${i + 1}`, n]) },
  realap: { text: "咖啡馆真正的接入点（假设）。", facts: () => [['SSID', M.SSID.real]] },
  eviltwin: { text: "恶意双胞胎：攻击者自己的接入点，SSID 相似。通过它发送的一切都可能被截获。", facts: () => [['SSID', M.SSID.twin], ["区别在于", "一个连字符"]] },
  internet: { text: "互联网的其余部分：双胞胎把流量继续转发出去，所以受害者毫无察觉。", facts: () => [] },
  traffic: { text: "HTTPS 数据包保持密封：攻击者读不了。未加密的 DNS 查询则可以被读取。", facts: s => { const u = at(s, 'twin'); let k = -1; for (let j = 0; j < M.TWIN_PK; j++) if (M.twinPacket(u, j) >= 0) k = j; return [['packet', k < 0 ? '—' : M.isHttps(k) ? "HTTPS：不可读" : `DNS: ${M.DNSQ}`]]; } },
  jamnet: { text: "一个无线网络：一个接入点和它的用户设备。", facts: s => [['traffic', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'blocked' : 'flowing']] },
  jammer: { text: "干扰器用网络频率范围内的强电磁信号淹没该区域：拒绝服务。", facts: s => [['jamming', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'on' : 'off']] },
  building: { text: "目标建筑物。其员工网络的信号延伸到了围墙之外（阴影部分）。", facts: () => [['SSID', M.BEACON.ssid], ['security', M.BEACON.security]] },
  wardriver: { text: "战争驾驶者绕着目标行驶，监听信标。", facts: s => { const p = M.lapPoint(at(s, 'jam')); return [['beacon', M.heard(p) ? 'heard' : "未听到"], ["听到信号的路程占比", `${Math.round(M.HEARD_FRAC * 100)}%`]]; } },
  hops: { text: "你的流量通往网站的路径：咖啡馆的接入点、服务提供商、VPN 服务器。", facts: () => M.VPN_HOPS.map(([, n], i) => [`${i + 1}`, n]) },
  tunnel: { text: "VPN 把所有流量一直加密到 VPN 运营商的系统。", facts: () => [["加密范围到", "咖啡馆、服务提供商"], ["可读位置", "VPN 服务器"]] },
  vpnpk: { text: "你的流量：在隧道内是密封的，经过 VPN 服务器之后就可读，包括 VPN 提供商。", facts: () => [] },
  posts: { text: "公开的视频帖子：任何人都能收集到的声音样本（假设）。", facts: () => [...M.SAMPLE_S.map((v, i) => [`post ${i + 1}`, `${v} s`]), ['total', `${M.VOICE_S} s`]] },
  voicetool: { text: "一个 AI 驱动的工具，根据样本创建声音的数字副本。", facts: () => [] },
  fakecall: { text: "克隆的声音打电话给一位亲戚，向他要钱。", facts: () => [["听起来像", "和目标一模一样"]] },
  relative: { text: "亲戚听到的是熟悉的声音，所以声音本身证明不了什么。", facts: () => [] },
  secret: { text: "共享暗号：只有两人知道的一个词或短语，在重大通话中被问到。", facts: () => [["克隆体知道它", 'no']] },
  llm: { text: "大语言模型：用大型数据集训练，有些工具还用用户的提示词来训练。", facts: s => [['step', M.LLM_STEPS[M.llmAt(at(s, 'llm')).k]]] },
  webpages: { text: "可能成为训练数据的网页。其中一个被植入了虚假信息。", facts: () => [['planted', M.FALSE_FACT]] },
  prompt: { text: "用户含个人数据的提示词，有些工具会保留下来用于训练。", facts: () => [['typed', M.PROMPT_SECRET]] },
  llmadv: { text: "攻击者构造提示词，把敏感信息重新套出来。", facts: () => [] },
  phish: { text: "由 LLM 撰写的钓鱼内容：任何语言都很流畅，所以不自然的措辞再也不会露馅。", facts: () => M.LANGS.map(([l, t]) => [l, t]) },
  aitool: { text: "一个 AI 驱动的工具，正在审查防火墙规则、访问控制、代码和检测规则。", facts: () => [['recommendations', M.RECS.length]] },
  reviewer: { text: "每条建议在被采用之前，都由内行的人检查。", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [['reviewer', r.who], ['decision', r.ok ? 'approved' : 'rejected']]; } },
  production: { text: "在线系统：只有经过审核、获批的更改才能进入。", facts: () => [['applied', `${M.APPLIED} of ${M.RECS.length}`]] },
  rec: { text: "一条正在传递的建议。", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [[r.kind, r.text]]; } },
  events: { text: "网络记录的事件：登录、连接、文件读取（假设的数字）。", facts: () => [["每天", n0(M.EVENTS)], ["读完所有事件所需的分析员班次", n0(M.DAYS_ALL)]] },
  sorter: { text: "一个经过训练的 AI 驱动工具，能快速把很可能是恶意的事件与无害的事件区分开。", facts: () => [['flagged', `${(M.FLAG_RATE * 100).toFixed(2)}%`], ["每天的警报数", n0(M.FLAGGED)]] },
  alerts: { text: "被判定为很可能是恶意的事件，作为警报送出。", facts: () => [["每天", n0(M.FLAGGED)]] },
  analyst: { text: "安全分析员：一个班次可以检查几百个事件，而不是数百万个。", facts: () => [["每个班次", M.PER_SHIFT]] },
  response: { text: "工具对某类活动自行采取的纠正措施：封锁来源。", facts: () => [['blocked', M.BLOCKED_IP]] },
};
