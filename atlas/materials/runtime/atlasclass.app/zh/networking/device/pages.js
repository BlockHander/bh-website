// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const r0 = Math.round;
const H = `${M.HIGH[0]}–${M.HIGH[1]}%`;
const S = M.STORE, L = M.LOCK;
const sup = n => [...String(n)].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10${sup(e)}`; };
const span = M.span;
const pwRows = M.PWS.map(p => [`<code>${p}</code>`, p.length, `${M.poolOf(p)}${sup(p.length)} ≈ ${sci(M.combos(p))}`, span(M.worst(p))]);
const procRows = M.PROCS.map(([n, c, r]) => [n, `${c}%`, `${r.toFixed(1)} GB`]);

export const PAGES = [
  {
    kicker: "第1章", title: "管理我的连接", sub: "一台设备:修复它、连接它、保护它",
    body: `
      <p class="lede">你打开笔记本电脑,想完成一个项目,再看一部剧。应用很慢,视频一直卡顿。你从哪里开始?</p>
      <p>不要靠猜。图中逐项检查笔记本电脑的读数:CPU ${M.G0.cpu}%、内存 ${M.G0.ram}%、剩余存储空间 ${M.G0.free}%、Wi-Fi ${M.G0.bars} / 4 格(假设数据)。只有内存超出了正常范围。关闭不需要的应用后,内存降到 ${M.G0.ramFixed}%,视频就能播放了。</p>
      <p>这就是本章的思路:用诊断工具找出根本原因,用行之有效的最简单办法修复,然后确认已经修好。</p>
      <p>这是 AP Networking 的第 1 单元,<b>管理我的连接</b>,四个单元中的第一个。每个单元的范围都更大一层:这里是一台设备,接着是几个人共用的小型办公或家庭网络(第 2 单元),然后是有众多连接的网络(第 3 单元),最后是网络与网络之间的全球连接(第 4 单元)。每个单元都在各自的规模上进行故障排除、配置和安全防护。</p>
      <p>第 1 单元有四个主题:排查设备故障(1.1),把它连接到无线网络并充分发挥其性能(1.2),它的安全可能出什么问题(1.3),以及加固它(1.4)。</p>
`,
    cam: { target: [ST.device - 0.9, 3.4, 0], az: -4, el: 22, dist: 50 }, lit: 'gauges0', look: {}, scene: 'device',
    fig: "一台运行缓慢的笔记本电脑,逐项检查",
  },
  {
    kicker: '1.1', title: "故障排除流程", sub: "收集、推断、排序、实施、验证",
    body: `
      <p class="lede">用户常常遇到设备和网络变慢或连不上的情况。原因很少显而易见,因为计算机及其网络由许多层相互依赖的硬件和软件构成。</p>
      <p><b>先做快速修复。</b>许多问题用简单、常见的办法就能消除,比如重启或检查物理连接。在启动完整流程之前先试这些办法:能节省时间、精力和资源。</p>
      <p><b>1. 收集信息</b>以确定问题:用户反映了什么、什么停止工作、问题在什么情况下出现。</p>
      <p><b>2. 建立可能原因的推断</b>,使用诊断工具和技术。缩小原因范围,也就缩小了解决方案的范围。许多设备都有内置的故障排除工具,可以检查设置。</p>
      <p><b>3. 为各种可能的解决方案排序</b>,依据时间、难度和费用,并先测试简单、不影响使用的方案:</p>
      ${tbl(['solution', 'time', 'difficulty', 'expense'], M.RANKED)}
      <p><b>4. 实施</b>所选的解决方案,然后<b>5. 验证</b>设备或系统是否正常运行。</p>
      <p>如果没有,可能存在<b>不止一个问题</b>,也可能是根本原因判断错了。继续往下做:实施下一个方案,<b>记录</b>每一步,再次验证。图中,靠近接入点还不够;游戏机的大型更新也在占用带宽。</p>
`,
    cam: { target: [ST.process, 4.0, 0], az: -4, el: 24, dist: 42 }, lit: 'case', look: {}, scene: 'process',
    fig: "排查一个案例",
  },
  {
    kicker: '1.1', title: "把 AI 当作故障排除工具", sub: "有帮助,但总要核实",
    body: `
      <p class="lede">AI 工具可以让故障排除更快,但它们是与传统诊断方法和人的判断<b>配合</b>使用,而不是取而代之。</p>
      <p>AI 工具可以用来:</p>
      <ul>
        <li>根据错误信息和用户反映的现象规律,<b>提出可能的原因</b>;</li>
        <li>通过分析诊断数据、错误信息和系统行为,<b>找出合适的解决方案</b>;</li>
        <li>针对常见问题<b>帮助实施解决方案</b>,并根据诊断数据给出建议和验证方法。</li>
      </ul>
      <p>图中(假设数据)一个照片编辑器卡死,读数显示硬盘剩余 ${r0(M.FREE_PCT)}%(${S.free} GB / ${S.size} GB)。AI 工具读取错误信息和读数,认为原因是存储空间不足,并给出修复办法:删除临时文件,把照片移到云存储。</p>
      <p>建议在<b>人工验证</b>之前不算修复。释放了 ${S.temp} GB 临时文件、移走了 ${S.moved} GB 照片之后,硬盘剩余 ${S.after} GB,即 ${r0(M.AFTER_PCT)}%,使用者确认编辑器能正常打开文件。</p>
`,
    cam: { target: [ST.ai, 3.4, 0.6], az: -4, el: 14, dist: 46 }, lit: 'aitool', look: {}, scene: 'ai',
    fig: "一条 AI 建议,经过验证",
  },
  {
    kicker: '1.1', title: "CPU 和内存", sub: "读懂任务管理器",
    body: `
      <p class="lede">终端设备上的常见问题:网络很慢或没有网络连接、文件打开很慢,以及应用响应缓慢、卡死或崩溃。</p>
      <p>常见的办法往往能解决问题:<b>重启设备</b>、<b>关闭不必要的应用</b>,或<b>断开网络后重新连接</b>。如果不行,再收集诊断信息。</p>
      <p><b>CPU</b>(中央处理器,即处理器)或<b>内存</b>(RAM,随机存取存储器,即短期记忆)占用过高,会让应用变慢或没有响应。<b>任务管理器</b>会显示每个进程的占用量:</p>
      <ul>
        <li>CPU 占用持续高于 ${H}:处理器过载。</li>
        <li>内存占用持续高于 ${H}:能让应用顺畅运行的短期内存所剩无几。</li>
      </ul>
      <p>图中(一台假设的、有 ${M.RAM_GB} GB 内存的笔记本电脑)一个视频编辑器已停止响应:</p>
      ${tbl(['process', 'CPU', 'RAM'], procRows)}
      <p>合计:CPU ${M.CPU_ALL}%,内存 ${M.RAM_ALL} GB / ${M.RAM_GB} GB,即 ${M.RAM_ALL_PCT}%。CPU 占用过高的解决办法是<b>结束占用高或无响应的任务</b>。结束编辑器后,CPU 为 ${M.CPU_END}%,内存为 ${M.RAM_END} GB,即 ${r0(M.RAM_END_PCT)}%。</p>
      <p>内存占用过高的解决办法包括删除临时文件,如果问题仍然存在,就<b>增加内存</b>。</p>
`,
    cam: { target: [ST.taskmgr - 0.6, 3.8, 0], az: -4, el: 14, dist: 34 }, lit: 'cpu', look: {}, scene: 'taskmgr',
    fig: "一个任务管理器",
  },
  {
    kicker: '1.1', title: "存储空间、信号和发热", sub: "另外三个原因及其修复办法",
    body: `
      <p class="lede">并非每次变慢都是处理器的问题。还有三项读数要检查,每一项都有各自的修复办法。</p>
      <p><b>存储空间。</b>剩余存储空间太少,会拖慢文件访问并使应用性能下降。系统存储剩余低于 <b>${M.LOW_STORE}%</b>,说明设备可能没有足够的空间可靠运行。修复办法:删除临时文件以及不用的文件和应用;把文件转移到外部存储或云存储;如果问题仍然存在,就增加存储容量。</p>
      <p><b>无线信号。</b>信号弱,或与接入点的连接中断,会让应用加载不出内容或无法同步数据。通知栏中的<b>网络图标</b>会显示信号强度和连接状态。修复办法:核对网络名称和密码;靠近无线接入点。图中,笔记本电脑越走越远,信号格随之减少(距离为假设数据)。</p>
      <p><b>发热。</b>设备过热时,为了保护自己,可能会变慢、意外关机或失去连接。原因:通风不良、处理器长时间过载、放在炎热或阳光直射的地方。许多设备会发出温度警告,或降低性能来散热。修复办法:检查通风是否良好、结束占用高的任务、把设备移到更凉爽或避开阳光直射的地方。</p>
      <p>任何修复之后都要<b>验证</b>:应用响应正常,互联网和网络资源都能访问。</p>
`,
    cam: { target: [ST.meters + 0.2, 3.8, 0.6], az: -4, el: 22, dist: 46 }, lit: 'signal', look: {}, scene: 'meters',
    fig: "存储空间、信号、发热",
  },
  {
    kicker: '1.2', title: "加入无线网络", sub: "适配器、SSID、密码、检查",
    body: `
      <p class="lede">四个步骤就能让设备接入无线网络,最后一步是检查。</p>
      <p><b>1. 启用无线功能。</b>打开 Wi-Fi,或确保无线网卡处于启用状态。</p>
      <p><b>2. 找到网络。</b>你需要知道它的名称,即<b>服务集标识符(SSID)</b>,如果网络设有密码,还要知道密码。可用的网络列在设备的网络设置里,通常从通知区域或设置菜单打开。只连接<b>可信</b>的网络:陌生或没有保护的网络可能让别人访问你的数据或设备。</p>
      <p><b>3. 连接。</b>从列表中选择 SSID。如果网络受保护,设备会要求输入密码。密码<b>区分大小写</b>:图中“${M.WRONG}”被拒绝,“${M.PASS}”被接受。</p>
      <p><b>4. 验证。</b>查看网络图标有没有错误,并确认可以访问互联网和网络资源。</p>
`,
    cam: { target: [ST.join + 0.2, 3.8, 0], az: -4, el: 20, dist: 36 }, lit: 'ssids', look: {}, scene: 'join',
    fig: "加入 HomeNet",
  },
  {
    kicker: '1.2', title: "按任务需要提速", sub: "带宽、信号强度、设备性能",
    body: `
      <p class="lede">办公、看视频和玩游戏对设备和网络的要求各不相同。用户可以采取一些措施,改善限制自己的这三个方面。</p>
      <p><b>带宽</b>是指单位时间内能通过网络传输的数据量,它决定连接的速度。用户可以<b>断开其他设备</b>、<b>暂停大型更新或下载</b>来腾出带宽。图中(假设数据,并简化为平均分配),一条 ${M.LINK} Mbps 的连接由 ${M.SHARE_DEV.length} 台设备共享,每台得到 ${M.SHARE_ALL} Mbps;暂停更新、关掉手机后,笔记本电脑得到 ${M.SHARE_FEW} Mbps。</p>
      <p><b>连接强度</b>关系到可靠性:信号弱会造成延迟。改善办法:靠近路由器或无线接入点、减少墙壁等实体物体造成的干扰,或者在有条件时改用<b>有线以太网</b>连接。</p>
      <p><b>设备的处理能力和存储</b>在高负荷任务中很重要。改善办法:关闭不用的应用和浏览器标签页,删除不用的或临时的文件和应用。</p>
`,
    cam: { target: [ST.share + 1.6, 3.0, 0], az: -4, el: 34, dist: 42 }, lit: 'lanes', look: {}, scene: 'share',
    fig: "一条连接,共同使用",
  },
  {
    kicker: '1.3', title: "一次攻击的代价", sub: "数据、金钱、声誉、设备本身",
    body: `
      <p class="lede">数字攻击和物理攻击都瞄准一件事:对账户、数据或设备的<b>未经授权的访问</b>。</p>
      <p>未经授权的访问可能暴露敏感信息或个人信息:财务记录、健康数据和<b>个人身份信息(PII)</b>。被暴露的数据可能被泄露或出售。</p>
      <p>从被攻破的账户或暴露的凭据中得到的信息,可被用来实施<b>欺诈</b>、购物或申请贷款。受害者可能信用评分受损、背上并非自己借下的债务,或长期遭到身份盗用。</p>
      <p>对<b>小型企业或组织</b>来说,未经授权的访问会损害声誉并扰乱运营。客户信息泄露、从其账户发出不专业的消息或服务中断,都会导致失去信任、负面报道和客户流失。</p>
      <p><b>恶意软件</b>会让设备行为异常、变慢、崩溃或无法使用。它能让攻击者访问文件、监视活动,或远程控制设备。被感染的设备还会把恶意软件传播到其他系统,如图所示。</p>
`,
    cam: { target: [ST.attack, 3.2, 0.8], az: -4, el: 30, dist: 44 }, lit: 'stolen', look: {}, scene: 'attack',
    fig: "数据外泄,恶意软件入侵",
  },
  {
    kicker: '1.3', title: "安全控制措施", sub: "针对每种漏洞的控制措施",
    body: `
      <p class="lede">设置<b>安全控制措施</b>是为了缓解漏洞。选择哪一种,要先弄清设备的具体漏洞,以及它可能造成什么后果。</p>
      ${tbl(['vulnerability', 'controls'], [
        ["弱身份验证", "更难猜到的强密码;<b>多因素身份验证(MFA)</b>,在密码之外再加一层验证;<b>生物识别</b>,如指纹扫描和面部识别,利用独一无二的身体特征"],
        ['phishing', "用电子邮件过滤拦截恶意邮件;培训用户识别并报告网络钓鱼"],
        ["肩窥", "防窥屏,使显示内容只有正对屏幕才看得见;把屏幕摆在远离人流的地方"],
        ['malware', "安装并定期更新杀毒和反恶意软件;让操作系统和应用保持更新,以修补已知漏洞"],
      ])}
      <p><b>网络钓鱼</b>是攻击者发送具有欺骗性的信息,例如伪造的电子邮件、虚假网站或紧急消息,诱骗用户泄露凭据或下载恶意软件。</p>
      <p><b>肩窥</b>是指未经授权的人观看或记录用户的屏幕或键盘,以收集信息。</p>
      <p>图中,没有控制措施时,每种威胁都能到达笔记本电脑。为每种威胁各设一项控制措施后,威胁就都被拦下。</p>
`,
    cam: { target: [ST.controls - 2.0, 3.2, 0], az: -4, el: 34, dist: 46 }, lit: 'walls', look: {}, scene: 'controls',
    fig: "四种威胁,四种控制措施",
  },
  {
    kicker: '1.4', title: "强密码", sub: "复杂度和长度",
    body: `
      <p class="lede"><b>复杂</b>密码至少包含常被要求的四类字符中每一类的一个字符:大写字母(A–Z,${M.SETS.upper.length} 个)、小写字母(a–z,${M.SETS.lower.length} 个)、数字(0–9,${M.SETS.digit.length} 个)和特殊字符(<code>${M.SETS.special.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>,${M.SETS.special.length} 个)。</p>
      <p>包含每一类字符的密码,比只含一两类字符的密码难猜得多。<b>最小长度</b>是指每个密码至少要有一定数量的字符。密码越长、越复杂,自动化工具找出它所需的时间就越长。</p>
      <p>图中把它算了出来。从 <i>s</i> 种可能的字符中取出、长度为 <i>n</i> 的密码,共有 <i>s</i><sup><i>n</i></sup> 种组合。对一个假设的、每秒尝试 ${sci(M.RATE)} 次的工具,最坏情况是:</p>
      ${tbl(['password', 'length', 'combinations', "最坏情况"], pwRows)}
      <p>还有一条规则:强密码不应包含<b>常见或容易猜到的词</b>,也不应包含出生日期、宠物名字或用户名等个人信息。“sunshine”是一个常见单词,所以按词表猜测的工具立刻就能找到它,远远用不上它的字母所允许的 ${span(M.worst('sunshine'))}。</p>
`,
    cam: { target: [ST.pw - 2.0, 3.0, 0], az: -2, el: 8, dist: 36 }, lit: 'pwbars', look: {}, scene: 'pw',
    fig: "各密码的组合数",
  },
  {
    kicker: '1.4', title: "锁定与口令短语", sub: "拖慢猜测者",
    body: `
      <p class="lede">在一定次数的无效登录尝试之后设置<b>锁定期</b>,能阻止攻击者连续不断地猜密码。</p>
      <p>许多组织在 ${M.LOCK_RANGE[0]}–${M.LOCK_RANGE[1]} 次无效尝试后锁定账户。锁定时长各不相同。图中(假设数据),账户在错 ${L.after} 次后锁定 ${L.minutes} 分钟,所以猜测者一天最多猜 ${L.after} × ${24 * 60 / L.minutes} = ${M.PER_DAY} 次。试遍全部 ${M.PIN.toLocaleString('en-US')} 个四位数 PIN 最多需要 ${(M.PIN / M.PER_DAY).toFixed(1)} 天,而不是几秒钟。</p>
      <p>图中的工具先尝试常见密码和用户自己的名字,所以密码不能包含这些内容。</p>
      <p><b>口令短语</b>是一串单词或一句话,用户容易记住,攻击者却很难猜到,例如“${M.PWS[M.PWS.length - 1]}”。口令短语通常比密码更长,可能的组合总数更多,因此更能抵御自动化攻击(上一页表格的最后一行)。</p>
`,
    cam: { target: [ST.lock, 3.8, 0], az: -4, el: 18, dist: 38 }, lit: 'padlock', look: {}, scene: 'lock',
    fig: "错五次即锁定",
  },
  {
    kicker: '1.4', title: "每个账户的安全习惯", sub: "网络钓鱼、网络、更新、重复使用、默认设置、设置",
    body: `
      <p class="lede">设备和账户层面的习惯,可以防止网络钓鱼、凭据被攻破和数据丢失。</p>
      <p><b>网络钓鱼。</b>核实消息来源,对电子邮件或消息保持谨慎,尤其是索要敏感信息的:检查发件人的电子邮件地址,点击前先<b>把鼠标悬停在链接上</b>,看它指向哪里,并通过官方网站或电话直接联系相关机构。</p>
      <p><b>不可信的网络。</b>传输敏感数据时使用安全连接:通过<b>虚拟专用网络(VPN)</b>等安全网络连接,避免使用陌生的公共网络,并确认网站使用能加密流量的 <b>HTTPS</b>。</p>
      <p><b>更新。</b>让软件(应用和操作系统)和<b>固件</b>(控制硬件部件的嵌入式软件)保持最新,并启用自动更新,这样已知漏洞就会被修补。</p>
      <p><b>重复使用。</b>每个账户使用强度高且<b>各不相同的密码</b>,这样一组凭据被攻破,也打不开其他账户。图中游戏网站被攻破:如果到处用同一个密码,泄露出来的密码也能打开电子邮件和银行账户。</p>
      <p><b>默认设置。</b>在设置时更改默认用户名和密码,路由器和摄像头尤其如此。智能音箱和温控器等物联网(IoT)设备,出厂时的默认设置往往不安全。</p>
      <p><b>设置。</b>启用 MFA;启用屏幕锁定,并设置强 PIN、密码或生物识别;关闭自动连接开放或公共无线网络的功能;不用时关闭应用权限。</p>
`,
    cam: { target: [ST.reuse - 0.8, 3.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'leak', look: {}, scene: 'reuse',
    fig: "一次泄露,三个账户",
  },
  {
    kicker: '1.4', title: "保护无线网络", sub: "加密、WPS、SSID、密码",
    body: `
      <p class="lede">无线网络很方便,但范围内的任何人都可以尝试加入,或截获网络传送的内容:未经授权的访问和数据拦截。</p>
      <p>数据在发送前<b>加密</b>,攻击者截获后就难读得多。把路由器或无线接入点配置为<b>可用的最高加密级别</b>:</p>
      ${tbl(["安全模式", "要用吗?"], M.MODES.map(([m, ok], i) => [m, ok ? (M.MODE_NOTE[i] === 'recommended' ? "<b>推荐</b>" : "最低要求") : "不要:不安全"]))}
      <p>应当禁用 <b>Wi-Fi 保护设置(WPS)</b>。</p>
      <p><b>独一无二的 SSID</b> 和强身份验证,能防止未经授权的用户通过攻破密码进入网络;受密码保护的网络应使用<b>长、复杂且独一无二</b>的密码。</p>
      <p>图中,窃听者依次在每种模式下截获同一份流量的副本。没有加密,或使用 WEP 或 WPA 时,里面的登录信息可以被读出;使用 WPA2 或 WPA3 时,副本只是一堆乱码。</p>
`,
    cam: { target: [ST.wpa - 0.8, 4.0, 0.4], az: -4, el: 22, dist: 44 }, lit: 'wpaset', look: {}, scene: 'wpa',
    fig: "加密,或不加密",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  laptop0: { text: "有问题的设备:应用响应缓慢,视频一直卡顿。", facts: s => [['now', M.deviceAt(at(s, 'device')).spin ? 'buffering' : "播放流畅"]] },
  ap0: { text: "笔记本电脑通过它连接的无线接入点。这里它的信号没问题:4 格中有 3 格。", facts: () => [['Wi-Fi', `${M.G0.bars} / 4 格`]] },
  gauges0: { text: `逐项检查的诊断读数。CPU 和内存持续高于 ${H} 即为过高;剩余存储空间低于 ${M.LOW_STORE}% 即为过低。`, facts: s => { const f = M.deviceAt(at(s, 'device')).fix; return [['CPU', `${M.G0.cpu}%`], ['RAM', `${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * f)}%`], ["剩余存储空间", `${M.G0.free}%`]]; } },
  steps: { text: "先做快速修复;然后收集信息、建立可能原因的推断、为解决方案排序、实施一个方案、验证。", facts: () => [['steps', M.STEPS.length - 1], ["在它们之前", "快速修复"]] },
  case: { text: "按流程走完一个案例:视频一直卡顿。原因有两个。", facts: s => { const p = M.processAt(at(s, 'process')); return [['step', M.STEPS[p.at]], ["最后一条记录", M.NOTES[Math.max(0, p.notes - 1)]]]; } },
  notes: { text: "记录:每一步操作及其结果,这样下一个方案就从已知情况出发。", facts: s => [['notes', `${Math.min(M.processAt(at(s, 'process')).notes, M.NOTES.length)} of ${M.NOTES.length}`]] },
  loopback: { text: "如果验证未通过:可能存在不止一个问题,或原因判断有误。实施下一个方案,再次验证。", facts: () => [["第二个原因", "另一台设备上的大型更新"]] },
  log: { text: "诊断数据:错误信息和读数,即 AI 工具据以工作的输入。", facts: () => [["剩余存储空间", `${r0(M.FREE_PCT)}%`]] },
  aitool: { text: "AI 工具根据诊断数据提出可能的原因和解决方案。它只是辅助,不做决定。", facts: () => [["建议的原因", "存储空间不足"]] },
  human: { text: "人的判断:建议的修复办法要先应用并人工检查,才能结案。", facts: () => [["修复后的剩余存储空间", `${r0(M.AFTER_PCT)}%`], ['verified', "由人完成"]] },
  procs: { text: "任务管理器列出每个正在运行的进程及其占用的 CPU 和内存。选中一个并结束该任务。", facts: s => { const t = M.taskAt(at(s, 'taskmgr')); return [['VideoEdit', t.on > 0.02 ? "未响应" : 'ended']]; } },
  cpu: { text: `CPU 占用:持续高于 ${H},处理器就过载了。修复办法:结束占用高或无响应的任务。`, facts: s => [['CPU', `${r0(M.taskAt(at(s, 'taskmgr')).cpu)}%`]] },
  ram: { text: `内存占用:持续高于 ${H},短期内存所剩无几。修复办法:删除临时文件;如果问题仍然存在,就增加内存。`, facts: s => [['RAM', `${r0(M.taskAt(at(s, 'taskmgr')).ram)}%,共 ${M.RAM_GB} GB`]] },
  storage: { text: `剩余存储空间低于 ${M.LOW_STORE}%:文件访问变慢,应用性能下降。修复办法:删除临时文件和不用的文件,把文件转移到外部存储或云存储,增加存储容量。`, facts: s => [['free', `${r0(M.metersAt(at(s, 'meters')).free)}%`]] },
  signal: { text: "信号强度随距离增加而减弱,中间有墙时也会减弱。修复办法:靠近接入点,或核对网络名称和密码。", facts: s => { const m = M.metersAt(at(s, 'meters')); return [['distance', `${m.d.toFixed(1)} m(假设数据)`], ['bars', `${m.bars} / 4`]]; } },
  heat: { text: "过热:设备为了保护自己,会变慢或关机。修复办法:改善通风、结束占用高的任务、换到更凉爽的地方。", facts: s => [['vent', M.metersAt(at(s, 'meters')).vent > 0.5 ? 'clear' : 'blocked']] },
  ap: { text: "接入点广播它的 SSID,即网络的名称,供设备发现。", facts: () => [['SSID', M.SSIDS[0][0]], ['protected', 'yes']] },
  ssids: { text: "网络设置中的可用网络。选择可信的网络;避开陌生或开放的网络。", facts: () => M.SSIDS.map(([n, sec]) => [n, sec ? 'secured' : 'open']) },
  joiner: { text: "笔记本电脑:无线网卡已启用,选好 SSID,密码输入完全正确(区分大小写),连接已验证。", facts: s => { const j = M.joinAt(at(s, 'join')); return [['status', j.verify > 0.5 ? "已连接,已验证" : j.wrong > 0.5 ? "密码错误" : j.on > 0.5 ? "Wi-Fi 已开" : "Wi-Fi 已关"]]; } },
  router1: { text: `家用路由器及其 ${M.LINK} Mbps 的连接(假设数据):所有设备共享的带宽。`, facts: () => [['connection', `${M.LINK} Mbps`]] },
  lanes: { text: "每台活动设备都占用一部分带宽。设备越少、没有大型下载,留给重要任务的就越多。", facts: s => { const n = M.shareAt(at(s, 'share')).n; return [["活动设备", r0(n)], ["笔记本电脑的份额", `${r0(M.LINK / n)} Mbps`]]; } },
  hogs: { text: "其他占用带宽的需求:一台游戏机正在下载大型更新,还有一部手机现在并不需要联网。", facts: () => [['fix', "暂停更新,断开手机"]] },
  victim: { text: "设备以及其上的数据:账户、文件和个人信息。", facts: () => M.DATA.map((d, i) => [`${i + 1}`, d]) },
  stolen: { text: "被暴露数据的副本,被泄露或出售,然后被用来以受害者的名义实施欺诈、购物或贷款。", facts: () => [['harm', "信用受损、债务、身份被盗用"]] },
  attacker: { text: "攻击者通过数字手段或物理手段获得了未经授权的访问。", facts: () => [['goal', "账户、数据、设备"]] },
  malware: { text: "恶意软件:行为异常、变慢、崩溃;访问文件、监视、远程控制;传播到其他系统。", facts: s => [['spread', M.attackAt(at(s, 'attack')).spread > 0.99 ? "另外两台设备" : "尚未"]] },
  threats: { text: "一台设备面临的四种常见威胁。", facts: () => M.THREATS.map(([a], i) => [`${i + 1}`, a]) },
  walls: { text: "为每种漏洞配一项安全控制措施:选择哪一项,取决于弄清漏洞是什么以及可能造成什么后果。", facts: () => M.THREATS.map(([a, c]) => [a, c]) },
  protected: { text: "这些控制措施所保护的设备。", facts: s => [['controls', M.controlsAt(at(s, 'controls')).walls > 0.5 ? "就位" : 'none']] },
  charsets: { text: "四类字符集:复杂密码在每一类中至少有一个字符。", facts: () => Object.keys(M.SETS).map(k => [M.SET_NAMES[k], M.SETS[k].length]) },
  pwbars: { text: "组合数:可能的字符种数的长度次方。10 的幂:网格每向右一格,数量就多 10¹⁰ 倍。", facts: s => { const p = M.PWS[M.pwAt(at(s, 'pw')).k]; return [['password', p], ['combinations', sci(M.combos(p))], ["最坏情况", span(M.worst(p))]]; } },
  guesses: { text: "自动化工具在猜测:先猜常见密码和个人信息。", facts: s => [["猜中的次数", M.lockAt(at(s, 'lock')).hits]] },
  login: { text: `登录系统会统计无效尝试次数,达到 ${L.after} 次就锁定。`, facts: s => [["无效尝试", `${M.lockAt(at(s, 'lock')).tried} of ${L.after}`]] },
  padlock: { text: `锁定:${L.minutes} 分钟内不能再猜(假设数据),所以一天最多 ${M.PER_DAY} 次。`, facts: s => [['account', M.lockAt(at(s, 'lock')).locked ? 'locked' : "可被反复尝试"]] },
  accounts: { text: "三个账户。三个账户用同一个密码时,一个被攻破就全被攻破;密码各不相同时,影响只止于一个账户。", facts: s => [['passwords', M.reuseAt(at(s, 'reuse')).unique ? 'unique' : "三个都一样"]] },
  leak: { text: "从被攻破的网站泄露出来的密码,被攻击者拿去试用户的其他账户。", facts: s => [['opens', M.reuseAt(at(s, 'reuse')).unique ? "仅游戏网站" : "全部三个账户"]] },
  air: { text: "无线流量通过空气传播:范围内的任何人都能截获一份副本。", facts: () => [['between', "接入点和笔记本电脑"]] },
  snoop: { text: "窃听者截获的副本:网络开放或使用 WEP、WPA 时可以读出,使用 WPA2 或 WPA3 时只是乱码。", facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['readable', M.MODES[k][1] ? 'no' : 'yes']]; } },
  wpaset: { text: "路由器的无线安全设置:使用可用的最高级别加密(WPA3;至少 WPA2),关闭 WPS,使用独一无二的 SSID 和长而复杂的密码。", facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['verdict', M.MODE_NOTE[k]]]; } },
};
