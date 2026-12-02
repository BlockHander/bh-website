// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every digest comes from model.js. Every person, password, device, address and log
// is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const [T0a, T0b] = M.TRY0;
const D5 = M.DIG5, h5 = M.HASH_BITS;
const rule = r => `${String(r[0]).padEnd(5)} ${String(r[1]).padEnd(3)} ${String(r[2]).padEnd(3)} port ${String(r[3]).padEnd(3)} ${String(r[4]).padEnd(11)} # ${r[5]}`;
const pk = p => `${p[0]} ${p[1]} port ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}`;
const ip = k => M.IP18.find(r => r.kind === k);
const [BF, SP, CS, UN] = ["在线猜测（暴力破解）", "密码喷洒", "撞库（凭据填充）", "异常登录"].map(ip);
const lineNo = e => M.LOG18.indexOf(e) + 1;
const linesOf = r => M.LOG18.filter(e => e.ip === r.ip).map(lineNo);
const span = a => `${a[0]}–${a[a.length - 1]}`;
const setRows = M.SETS.map(([nm, n]) => [nm, n, M.sci(n ** M.LEN12), M.human(M.secs(n ** M.LEN12))]);
const lenRows = M.LENS12.map(L => [L, M.sci(94 ** L), M.human(M.secs(94 ** L))]);
const fwRows = M.PKTS15.map((p, i) => [pk(p), `rule ${M.FW15[i] + 1}`, M.RULES15[M.FW15[i]][0]]);

export const PAGES = [
  {
    kicker: "第 4 章", title: "保护设备安全", sub: "恶意软件、哈希、身份验证与日志",
    body: `
      <p class="lede">设备从不需要知道你的密码。它只需要知道你的密码<b>哈希</b>成什么。</p>
      <p>图中（假设的用户），${T0a.u} 输入了她的密码。设备把它送入哈希函数，并将结果与为她存储的哈希比较：${c(M.short(T0a.h))}。两者匹配，设备解锁。</p>
      <p>随后有人尝试“${esc(T0b.p)}”，只差一个字母。它的哈希 ${c(M.short(T0b.h))} 和她的完全不同，所以登录失败。</p>
      <p>本章是 AP Cybersecurity 的第 4 单元，<b>保护设备安全</b>（约 23 个课时）：设备的种类以及攻击它们的恶意软件（4.1）、设备如何验证用户身份以及攻击者如何攻击密码（4.2）、如何保护设备（4.3），以及如何在日志中检测针对设备的攻击（4.4）。</p>
      <p>考试按技能而非单元分配权重：分析风险、缓解风险和检测攻击，各占 25–40%。其自由回答题“设备安全分析”会用到本单元的策略、日志和防火墙规则。</p>
    `,
    cam: { target: [ST.login + 0.6, 1.4, 0], az: -6, el: 18, dist: 40 }, lit: 'hasher0', look: {}, scene: 'login',
    fig: "通过哈希检查的登录",
  },
  {
    kicker: '4.1', title: "计算设备", sub: "服务器、个人计算机、手持设备、嵌入式设备",
    body: `
      <p class="lede">设备存储、处理和传输着全世界的数字数据。CED 把它们分为四类。</p>
      <p><b>服务器计算机</b>向其他计算机提供一种或多种服务（DNS、DHCP、FTP）。任何计算机都可以充当服务器；在企业中，服务器通常比个人计算机拥有更强的处理能力和更大的存储空间。</p>
      <p><b>个人计算机</b>是为一个人的工作或娱乐而设计的：文字处理、平面设计、网页浏览、媒体。它们包括台式机、笔记本电脑和上网本。</p>
      <p><b>手持计算机</b>（移动计算机、信息家电）体积更小，靠电池供电：平板电脑、智能手机，以及智能手表等可穿戴设备。</p>
      <p><b>嵌入式计算机</b>是机器的一部分，带有针对其专门部件的特定指令集。它们往往更慢、更便宜，存储极少。带有嵌入式计算机的日常设备常被称为<b>物联网（IoT）</b>设备：汽车、火车和飞机里的；关键基础设施中的（变电站的断路器、水处理厂的水泵）；医疗设备中的（输液泵、MRI 扫描仪、心脏起搏器、胰岛素泵）；以及洗衣机、咖啡机和恒温器。</p>
    `,
    cam: { target: [ST.devices + 0.4, 1.0, 0], az: -6, el: 20, dist: 42 }, lit: 'kembedded', look: {}, scene: 'devices',
    fig: "四类计算设备",
  },
  {
    kicker: '4.1', title: "恶意软件", sub: "恶意软件，按其行为分类",
    body: `
      <p class="lede"><b>恶意软件</b>是能够损坏或摧毁设备或网络，或让攻击者访问设备及其数据的恶意软件程序。它往往只是一个更大计划中的一件工具。</p>
      <p>图中展示了前两类的区别。<b>病毒</b>必须由用户执行或打开文件才能激活：同一个附件会到达全部 ${M.NPC} 台计算机，但只有用户打开它的那 ${M.infected(M.VIRUS_AT, M.RUN.malware)} 台才会被感染。<b>蠕虫</b>在计算机之间传播，<b>无需人为交互</b>：它自己就到达了全部 ${M.NPC} 台。</p>
      <p><b>木马</b>嵌入在看似无害的软件中；<b>远程访问木马（RAT）</b>让攻击者能够远程访问目标。<b>勒索软件</b>加密设备上的文件，并要求在限定时间内支付赎金以换取解密密钥。<b>间谍软件</b>追踪用户的操作并报告给攻击者；<b>键盘记录器</b>（软件或硬件）记录击键，从中可以提取用户名和密码。</p>
      <p><b>逻辑炸弹</b>只在满足设定条件时触发：某个日期和时间、某种类型或版本的操作系统、某种字符集。<b>Rootkit</b> 潜入操作系统，控制它的几乎每一个方面，并能让自己对检测不可见。</p>
      <p>大多数恶意软件是一个文件或一组文件。<b>无文件恶意软件</b>驻留在 RAM 中，并利用设备上已安装的合法程序。</p>
    `,
    cam: { target: [ST.malware, 0.4, 0], az: -4, el: 30, dist: 46 }, lit: 'worm', look: {}, scene: 'malware',
    fig: "蠕虫会传播；病毒会等待",
  },
  {
    kicker: '4.1', title: "设备漏洞", sub: "设备是如何被攻破的",
    body: `
      <p class="lede">下面每一种弱点，都会让攻击者造成损失、损坏、中断或破坏。</p>
      <p><b>未打补丁的软件。</b>攻击者针对已知漏洞开发漏洞利用程序。在未打补丁的设备上，漏洞利用可能使系统崩溃、监视用户、打开摄像头或麦克风，或者夺取控制权并窃取或销毁信息。</p>
      <p><b>弱身份验证。</b>攻击者猜测用户的密码，或用社会工程诱使用户说出密码。</p>
      <p><b>没有 BIOS 或 UEFI 密码。</b>攻击者可以启动进入权限更高的特殊模式（如恢复模式），或从外部驱动器加载自己的操作系统，修改或创建用户配置文件，包括更改密码。</p>
      <p><b>自动运行。</b>如果启用了自动运行，外部驱动器上的恶意软件会在驱动器插入的瞬间运行：就是图中循环末尾的那个驱动器。</p>
      <p><b>开放的端口。</b>攻击者可以利用开放的端口连接到设备。图中（假设）探测依次尝试端口 ${list(M.PORTS.map(p => p[0]))}；只有 ${M.OPEN_PORTS.join(', ')}（${M.PORTS.find(p => p[2])[1]}）是开放的，那就是入口。</p>
      <p><b>没有防火墙或防火墙配置错误</b>，就无法过滤掉旨在破坏设备或夺取其控制权的恶意数据；<b>没有反恶意软件</b>则让设备更容易被安装恶意软件。</p>
    `,
    cam: { target: [ST.weak - 1.2, 0.6, 0], az: -36, el: 24, dist: 42 }, lit: 'ports', look: {}, scene: 'weak',
    fig: "探测端口；一个自动运行的 U 盘",
  },
  {
    kicker: '4.1', title: "设备漏洞带来的风险", sub: "高、中、低",
    body: `
      <p class="lede">设备漏洞带来的风险，来自未经授权的访问或恶意软件，它们让攻击者能够冒充已授权用户、远程控制设备、加密其硬盘以勒索赎金，或清除设备数据。</p>
      <p>风险有多高，取决于设备的<b>关键程度</b>、它提供的服务和存储的数据，再结合该漏洞被利用的可能性。CED 中的三个例子，从高到低：</p>
      ${tbl(['risk', 'example', 'why'], [
        [M.RISKS[0][0], M.RISKS[0][1], "可能危及敏感数据或关键运营"],
        [M.RISKS[1][0], M.RISKS[1][1], "薄弱的身份验证要求"],
        [M.RISKS[2][0], M.RISKS[2][1], "即使被利用也影响甚微"],
      ])}
      <p><b>高</b>风险有可能危及敏感数据或关键运营。<b>中</b>风险源于薄弱的身份验证要求，或不太可能被利用的漏洞。<b>低</b>风险是即使被利用也影响甚微的漏洞。</p>
      <p>评估一台设备，就是记录每个漏洞的可能性和严重程度，然后先缓解最高的。</p>
    `,
    cam: { target: [ST.risk, 1.2, 0], az: -4, el: 16, dist: 38 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "三个漏洞，按风险排序",
  },
  {
    kicker: '4.2', title: "哈希函数", sub: "任意输入，固定长度的摘要",
    body: `
      <p class="lede"><b>密码学哈希函数</b>（消息摘要函数）接收任意长度的二进制数据，按一组固定的指令处理，输出一个固定长度的二进制串：<b>哈希</b>（也称校验和或消息摘要）。</p>
      <p>著名的哈希函数有：MD5；SHA-1、SHA-256 和 SHA-512（安全哈希算法）；NTHash；RIPEMD-160。图中使用 SHA-256，其摘要始终是 ${h5['SHA-256']} 位，写成 ${M.hexLen(h5['SHA-256'])} 个十六进制数字。</p>
      ${tbl(['input', 'SHA-256'], M.INPUTS5.map((s, i) => [esc(s), c(M.short(D5[i], 16))]))}
      <p>四条性质：<b>可重复</b>，相同的输入总是得到相同的哈希（两次都是“${M.INPUTS5[0]}”）；<b>长度固定</b>，${M.INPUTS5[0].length} 个字符或 ${M.INPUTS5[3].length} 都是 ${M.hexLen(h5['SHA-256'])} 个数字；<b>抗原像性</b>，已知哈希，无法推算出输入；<b>抗碰撞性</b>，很难找到两个哈希相同的输入。</p>
      <p>把“${M.INPUTS5[0]}”改成“${M.INPUTS5[1]}”，只改动一个字母，${M.hexLen(h5['SHA-256'])} 个数字中就有 ${M.DIFF5[1].length} 个发生变化（图中的红色）。所以哈希可以证明数据没有被改动：只要有任何改动，摘要就不同。</p>
    `,
    cam: { target: [ST.hash + 0.2, 0.8, 0], az: -4, el: 16, dist: 48 }, lit: 'digest5', look: {}, scene: 'hash',
    fig: "一个字母就能改变整个摘要",
  },
  {
    kicker: '4.2', title: "碰撞", sub: "输入比输出多",
    body: `
      <p class="lede"><i>n</i> 位的哈希有 2<sup><i>n</i></sup> 种可能的输出。可能的输入数量是无限的，所以两个不同的输入难免会产生相同的哈希：这就是<b>碰撞</b>。</p>
      <p>图中把它缩小到肉眼可见：一个 ${M.TOY_BITS} 位的玩具哈希（SHA-256 的第一个十六进制数字）只有 2<sup>${M.TOY_BITS}</sup> = ${M.TOY_OUT} 种输出。放入 ${M.WORDS6.length} 个单词，必然有某个输出被命中两次。这里很早就发生了：“${M.WORDS6[M.FIRST6]}”是第 ${M.FIRST6 + 1} 个单词，落在输出 ${M.BIN6[M.FIRST6]} 上，而这个输出已被“${M.WORDS6[M.PARTNER6]}”占用。</p>
      <p>真正的哈希有极其多的输出（SHA-256 有 2<sup>${h5['SHA-256']}</sup> 种），靠逐个尝试输入来找碰撞是不可能的。这就是<b>抗碰撞</b>的含义：碰撞存在，但很难找到。</p>
      <p>攻击者试图通过<b>强制碰撞</b>来攻破哈希函数。如果存在能为某个哈希函数强制产生碰撞的高效算法，该函数就会被<b>弃用</b>：不再用于安全场合。${list(M.DEPRECATED)} 已被弃用。</p>
      ${tbl(['hash', 'bits', 'outputs', ''], Object.entries(h5).map(([k, b]) => [k, b, `2<sup>${b}</sup>`, M.DEPRECATED.includes(k) ? 'deprecated' : '']))}
    `,
    cam: { target: [ST.collide, 1.4, 0], az: -4, el: 14, dist: 38 }, lit: 'balls6', look: {}, scene: 'collide',
    fig: "十七个单词，十六个输出",
  },
  {
    kicker: '4.2', title: "存储密码", sub: "哈希，并加盐",
    body: `
      <p class="lede">基于密码的服务绝不应以明文存储密码：攻击者一旦进入 user:password 目录，就会立刻知道每位用户的密码。</p>
      <p>正确的做法是把每个密码做哈希，存储<b>哈希值</b>。登录时，对输入的密码做哈希，与存储的哈希比较；若匹配，用户即通过验证（开篇图中所示）。</p>
      <p>哈希是可重复的，所以两位用户若密码相同，他们在目录中的哈希也会完全相同。图中（假设）${M.USERS7[0][0]} 和 ${M.USERS7[1][0]} 都选了“${M.PW7}”：两人存储的都是 ${c(M.short(M.PLAIN7[0]))}，破解一个就等于破解了两个。</p>
      <p>为防止这种情况，会将几个随机位（称为<b>盐</b>）与每位用户的密码一起做哈希。每位用户的盐都是唯一的，所以同一个密码会得到不同的哈希：</p>
      ${tbl(['user', 'salt', "SHA-256(盐 + 密码)"], M.USERS7.map(([u, s], i) => [u, c(s), c(M.short(M.SALTED7[i], 16))]))}
      <p>盐与哈希存放在一起；它不是秘密。它的作用是让每位用户的哈希各不相同。</p>
    `,
    cam: { target: [ST.salt, 0.8, 0], az: -4, el: 18, dist: 52 }, lit: 'salt7', look: {}, scene: 'salt',
    fig: "相同的密码，不同的盐",
  },
  {
    kicker: '4.2', title: "在线攻击与离线攻击", sub: "在门户处，或对着被盗的文件",
    body: `
      <p class="lede">如果攻击者获取了合法用户的密码，而组织又没有启用 MFA 或其他保护措施，攻击者就能以该用户的全部访问权限和权利行事。</p>
      <p>密码攻击分为<b>在线</b>和<b>离线</b>两种。<b>在线</b>攻击在正在运行的身份验证门户中尝试 user:password 组合。<b>离线</b>攻击则已经获取了 user:password 数据库，并在攻击者自己的计算机上对其发起攻击，这样就<b>绕过了任何账户锁定</b>。</p>
      <p>图中用同样的 ${M.GUESS8.length} 个常见密码（假设）以两种方式攻击 devon，他的密码是其中的最后一个。在门户处，账户在 ${M.LOCK} 次无效尝试后被锁定，所以第 ${M.HIT8 + 1} 次猜测根本没有试到。离线时，每个猜测都被哈希并与被盗的哈希比较，没有任何东西能中止这一过程，第 ${M.HIT8 + 1} 次猜测“${M.GUESS8[M.HIT8]}”匹配成功。</p>
      <p>哈希无法逆推；离线工具只是不断对候选密码做哈希，直到有一个与截获的哈希匹配，然后这个密码就能登录真正的账户。</p>
    `,
    cam: { target: [ST.onoff + 0.6, 0.8, 0], az: -4, el: 22, dist: 48 }, lit: 'offline8', look: {}, scene: 'onoff',
    fig: "被锁定的门户；被盗的哈希",
  },
  {
    kicker: '4.2', title: "喷洒与凭据填充", sub: "利用习惯的在线攻击",
    body: `
      <p class="lede">许多用户设置的密码很容易被猜到，而且尽管有警告，许多人仍在各处重复使用相同的密码（或其变体）。</p>
      <p><b>密码喷洒</b>是用一个常见密码去尝试许多不同的账户。图中（左，假设）“${M.SPRAY.pw}”对 ${M.SPRAY.users.length} 个账户各试一次，其中 ${M.SPRAY.weak} 个成功。每个账户只试一次，就不会超过各账户的锁定上限。</p>
      <p>有些服务和设备（交换机、路由器、IoT 设备）出厂时带有<b>默认的管理员用户名和密码</b>。<b>凭据填充</b>是用常见的默认凭据或被盗的账户凭据尝试访问。图中（右）一份默认凭据对的列表被拿到一台${M.STUFF.device}上逐一尝试；${c(M.STUFF.pairs[M.STUFF.works].join(':'))}从未被更改。</p>
      <p>被盗的凭据来自数据泄露：当某个组织的用户数据库被盗，用户名、电子邮件和密码就会被出售或在网上公布，攻击者往往一上来就拿目标泄露的凭据去试其他服务。重复使用让一次泄露变成了多次。</p>
    `,
    cam: { target: [ST.spray - 0.4, 0.6, 0], az: -4, el: 26, dist: 54 }, lit: 'spray9', look: {}, scene: 'spray',
    fig: "一个密码，多个账户；多组凭据，一台路由器",
  },
  {
    kicker: '4.2', title: "暴力破解、字典与彩虹表", sub: "针对哈希的离线攻击",
    body: `
      <p class="lede">离线攻击使用自动化的哈希破解工具：对可能的密码做哈希，并将每个结果与截获的哈希比较。</p>
      <p><b>暴力破解</b>攻击会测试用户<b>所有</b>可能的密码。${M.PIN.digits} 位的 PIN 有 ${M.PIN.base}<sup>${M.PIN.digits}</sup> = ${n0(M.PIN_ALL)} 种可能：最多猜 ${n0(M.PIN_ALL)} 次，平均 ${n0(M.PIN_AVG)} 次。<b>字典</b>攻击只测试一份<b>常见密码列表</b>，数量少得多，能找到列表上的任何密码。</p>
      <p><b>彩虹表</b>攻击会提前对一份常见密码列表做哈希，得到一张记录每个密码及其哈希的表，并<b>按哈希排序</b>。之后只需在表中查找截获的哈希。图中（假设）表里有 ${M.DICT10.length} 个密码；在 ${M.BREACH10.length} 个截获的哈希中，找到了 ${M.FOUND10.length} 个（${list(M.FOUND10.map(f => f.u))}）。${M.BREACH10.find(b => !M.look10(b.h)).u} 那个又长又随机的密码不在表里。</p>
      <p>盐能击败这张表。加上盐 ${c(M.SALT10)} 后，“monkey”的哈希变成 ${c(M.short(M.SALTED10))}，它不在任何预先计算的表里：攻击者得为每一种盐重建一张表。</p>
    `,
    cam: { target: [ST.crack - 1.6, 1.0, 0], az: -4, el: 12, dist: 44 }, lit: 'rainbow', look: {}, scene: 'crack',
    fig: "一次彩虹表查找",
  },
  {
    kicker: '4.2', title: "身份验证因素", sub: "知道的、拥有的、本身的、所在的",
    body: `
      <p class="lede"><b>身份验证机制</b>是核实用户身份的技术控制措施，使只有已授权的用户才能访问系统。用户提供的证明称为<b>因素</b>。</p>
      ${tbl(['factor', "它是什么", 'examples'], M.FACTORS.map(([k, w, e]) => [k, w, e]))}
      <p><b>知识因素</b>必须让攻击者难以猜到，这也可能让用户更难记住。<b>持有因素</b>是用户独有的物品；越难获取或复制，就越安全。<b>生物特征因素</b>测量身体（指纹、掌纹、人脸、虹膜或视网膜、声音），因为是个人独有的，所以很难复制。<b>位置因素</b>使用 Wi-Fi 信号、GPS、时区设置和 IP 地址，并以规则按位置允许或拒绝访问。</p>
      <p><b>多因素身份验证（MFA）</b>使用不止一个因素。它比单因素身份验证更安全，因为用户必须至少提供两个独立的因素。图中，门只有在密码（${M.FACTORS[M.MFA[0]][0]}）和用户手机上的验证码（${M.FACTORS[M.MFA[1]][0]}）都提供之后才会打开：仅有被盗的密码是不够的。</p>
    `,
    cam: { target: [ST.factors + 0.2, 1.0, 0], az: -4, el: 18, dist: 44 }, lit: 'mfa', look: {}, scene: 'factors',
    fig: "四类因素；两项才能打开",
  },
  {
    kicker: '4.2', title: "登录设置", sub: "复杂度、长度、有效期、历史记录、锁定",
    body: `
      <p class="lede">登录设置是在设备上配置的。每一项都会让密码攻击变慢，或让被破解的密码寿命变短。</p>
      <p><b>复杂度</b>：新密码必须从每个字符集中至少包含一个字符：大写字母（A–Z）、小写字母（a–z）、数字（0–9）以及 ${M.SPECIAL.length} 个特殊字符。字符集越多，每个字符的可能性越多。对于 ${M.LEN12} 个字符，且离线工具的假设速度为每秒 ${M.sci(M.RATE12)} 次猜测：</p>
      ${tbl(['sets', 'characters', `${M.LEN12} 个字符的密码`, "全部尝试一遍所需的时间"], setRows)}
      <p><b>最小长度</b>：每多一个字符，可能性又会成倍增加。在全部 ${M.SETS[3][1]} 种字符的情况下：</p>
      ${tbl(['length', 'passwords', "全部尝试一遍所需的时间"], lenRows)}
      <p><b>密码最长有效期</b>会促使用户每隔若干天更换一次，常见为 ${M.LOCKOUT.age.join(' or ')}；这可以把持有旧密码的攻击者挡在门外，不过一些国家标准建议不要强制更换，因为那会让人形成 PasswordFall2028 这样的规律。<b>密码历史记录</b>存储之前的 ${M.LOCKOUT.history.join('–')} 个哈希，使用户无法重复使用其中任何一个。<b>锁定</b>会在 ${M.LOCKOUT.after.join('–')} 次无效尝试之后将账户锁定一段时间，使攻击者无法在线无休止地猜测。</p>
    `,
    cam: { target: [ST.settings + 0.2, 1.6, 0], az: -4, el: 8, dist: 40 }, lit: 'bars12', look: {}, scene: 'settings',
    fig: "按字符集和按长度统计的可能密码数",
  },
  {
    kicker: '4.3', title: "设备安全策略", sub: "管理控制",
    body: `
      <p class="lede">策略是<b>管理控制</b>：关于如何使用组织设备的书面规则。</p>
      <p><b>可接受使用策略</b>说明用户在组织设备上被允许、被禁止或被要求做什么：封锁特定网站或某类网站（社交媒体、游戏）、要求保持软件更新、允许外围设备、禁止外部驱动器或介质。</p>
      <p><b>密码策略</b>规定对密码的要求：最小或最大长度；用户可保留一个密码的最短或最长时间；禁止重复使用；构造规则（不得使用字典单词、对字符集的要求）；以及建议使用安全的密码管理工具，而不是把密码写下来。</p>
      <p><b>软件安装策略</b>规定用户可以安装哪些软件（如果有的话），通常配有申请其角色所需软件的流程：禁止安装、申请流程、获批软件清单。</p>
      <p>图中各展示了一例（假设）。策略规定必须发生什么；登录设置和主机防火墙等技术控制措施，则是设备执行它的方式。</p>
    `,
    cam: { target: [ST.policy, 1.6, 0], az: -4, el: 8, dist: 54 }, lit: 'pol1', look: {}, scene: 'policy',
    fig: "三项策略",
  },
  {
    kicker: '4.3', title: "反恶意软件与更新", sub: "签名、隔离与补丁",
    body: `
      <p class="lede"><b>反恶意软件</b>（有时称为杀毒软件）隔离并移除可能破坏、监视或摧毁系统的恶意软件。</p>
      <p>恶意软件含有使其可被检测的标志，称为<b>签名</b>。软件维护一个恶意软件签名数据库，定期扫描设备上的文件，并将每个文件与数据库对照；匹配的文件会被隔离并移除。图中（假设）签名是文件的 SHA-256 哈希：在 ${M.FILES14.length} 个文件中，有 ${M.BAD14.filter(Boolean).length} 个匹配（${list(M.FILES14.filter((_, i) => M.BAD14[i]).map(f => c(f[0])))}），被送入隔离区。</p>
      <p>当操作系统或软件中发现漏洞时，厂商会修复它们并发送<b>更新</b>；较小的更新称为<b>补丁</b>。把操作系统和应用程序保持在最新版本，可以防止攻击者利用<b>已知</b>漏洞。</p>
      <p>图的右侧，同一个漏洞利用到达了两台笔记本电脑：一台仍是版本 ${M.PATCH.old}，被它控制；另一台已打补丁升级到 ${M.PATCH.fixed}，它所需要的漏洞已经不存在了。</p>
    `,
    cam: { target: [ST.antimal - 0.6, 0.8, 0], az: -4, el: 20, dist: 58 }, lit: 'scanner', look: {}, scene: 'antimal',
    fig: "一次签名扫描；一台已打补丁和一台未打补丁的笔记本电脑",
  },
  {
    kicker: '4.3', title: "基于主机的防火墙", sub: "规则按顺序执行，第一个匹配的生效",
    body: `
      <p class="lede"><b>基于主机的防火墙</b>允许或拒绝进出单台设备的流量，是额外的一层安全保护，以防主机处于被攻陷的网络上。</p>
      <p>它是设备上的软件，遵循一组规则，即 <b>ACL</b>，与网络防火墙类似。规则<b>按顺序应用，由第一条匹配的规则</b>决定结果。规则可以按源或目的端口或 IP 地址、服务、协议或应用程序来允许或拒绝。图中的笔记本电脑（假设，${M.HOST15}）：</p>
      ${pre(M.RULES15.map((r, i) => `${i + 1}  ${rule(r)}`))}
      ${tbl(['packet', "首个匹配", 'result'], fwRows)}
      <p>来自 ${M.PKTS15[2][3]} 的 SSH 数据包没有被规则 2 拦下，因为它不匹配该规则；它落到了默认拒绝。主机防火墙也可以阻止<b>出站</b>流量：规则 1 阻止出站 FTP，所以拥有远程访问权限的攻击者无法通过 FTP 把文件外传到自己的服务器。</p>
      <p>主机防火墙应当始终阻止设备不需要的端口和服务。</p>
    `,
    cam: { target: [ST.fw, 0.8, 0], az: -4, el: 18, dist: 50 }, lit: 'acl', look: {}, scene: 'fw',
    fig: "自上而下读取的 ACL",
  },
  {
    kicker: '4.4', title: "入侵指标", sub: "日志和文件揭示的内容",
    body: `
      <p class="lede">计算系统会记录系统进程和设置、登录尝试、文件下载尝试和用户操作。日志可以用来还原事件发生前后及发生期间的情形。</p>
      <p><b>入侵指标（IoC）</b>是攻击者已经入侵设备或网络的证据。<b>身份验证日志</b>记录每一次尝试的登录，所以对它们的分析可以发现企图发起的攻击。图中各展示了一例（假设）：</p>
      <p><b>基于主机的 IoC</b>，见于日志和配置设置：创建或修改了不寻常的文件、出现意外的进程或服务、配置设置被未经授权地更改、未经授权地安装或更新软件。</p>
      <p><b>基于文件的 IoC</b>，见于文件中（通常是可执行文件）：哈希与已知恶意软件匹配的文件（这里是 ${c(M.IOC_FILE.name)}，${c(M.short(M.IOC_FILE.hash, 16))}）、已知由某些恶意软件创建的文件名、与恶意活动相关的文件路径。</p>
      <p><b>基于行为的 IoC</b>，见于身份验证和访问日志：多次登录失败、异常的登录时间或位置、未经授权地尝试访问敏感数据、试图提升权限。</p>
    `,
    cam: { target: [ST.ioc, 1.4, 0], az: -4, el: 8, dist: 54 }, lit: 'ioc_file', look: {}, scene: 'ioc',
    fig: "主机、文件和行为类指标",
  },
  {
    kicker: '4.4', title: "选择检测方法", sub: "性能、成本、关键程度",
    body: `
      <p class="lede">检测工具要使用设备的内存和处理能力，所以选择时要权衡<b>性能</b>、<b>成本</b>以及设备的<b>敏感度或关键程度</b>。</p>
      <p><b>基于异常的</b>工具比<b>基于签名的</b>工具占用更多资源。图中（假设的单位）签名工具需要 ${M.TOOLS17.signature}，异常工具需要 ${M.TOOLS17.anomaly}：服务器和笔记本电脑两者都能运行，手机只能运行签名工具，而恒温器两种都不行，许多嵌入式设备也是如此。</p>
      <p><b>成本</b>：每台被监控设备都需要软件许可证。一些组织会从第三方购买<b>端点检测与响应（EDR）</b>：价格昂贵，但能对组织的各台设备采用统一的方法，通常配有集中的警报平台。</p>
      <p><b>关键程度</b>：存储敏感数据或提供关键服务的设备更可能成为目标，如有可能，适合采用<b>混合</b>模式，即两种方法并用：图中的服务器就是如此。</p>
      <p>评估一种方法的影响：签名检测<b>更快</b>，而耗费资源的工具会降低设备的性能。签名检测的<b>误报率低</b>，但<b>攻击者更容易绕过</b>。再从攻击的<b>阶段</b>来看，攻击者到达设备时已经越过了物理控制和网络控制；在那里检测并阻止他们，仍然可以保护敏感数据和关键服务。</p>
    `,
    cam: { target: [ST.choose, 1.4, 0], az: -4, el: 10, dist: 42 }, lit: 'ano17', look: {}, scene: 'choose',
    fig: "每台设备能运行什么",
  },
  {
    kicker: '4.4', title: "阅读认证日志", sub: "每种密码攻击都会留下一种模式",
    body: `
      <p class="lede">在线密码攻击可以在认证日志中检测出来。离线攻击则<b>不能</b>：它们发生在攻击者的计算机上。</p>
      <p>图中的日志（假设的主机 plant-hmi，${M.LOG18.length} 行）每种模式各有一例：</p>
      ${pre(M.LOG18.map((e, i) => `${String(i + 1).padStart(2)} ${M.logLine(e).replace('Nov 10 ', '').replace(' plant-hmi', '')}`), { r: M.LOG18.map((e, i) => (M.kindOf(e) === 'normal' ? -1 : i)).filter(i => i >= 0) })}
      <p><b>一个用户，多次错误密码</b>：第 ${span(linesOf(BF))} 行，来自 ${BF.ip} 的 ${BF.fails} 次针对 ${[...BF.users][0]} 的失败，在 ${BF.span} 秒内发生，是针对一个账户的在线攻击。</p>
      <p><b>密码喷洒</b>：许多用户在彼此相隔数秒内从同一个 IP 地址（或异常的 IP 地址）尝试登录。第 ${span(linesOf(SP))} 行：来自 ${SP.ip} 的 ${SP.users.size} 个账户，在 ${SP.span} 秒内。</p>
      <p><b>凭据填充</b>：短时间内接连尝试一系列默认的 user:password 组合，往往来自同一个 IP。第 ${span(linesOf(CS))} 行：来自 ${CS.ip} 的 ${list([...CS.users])}，在 ${CS.span} 秒内。</p>
      <p><b>被泄露的密码</b>：已授权用户从意外的位置或 IP 登录，或在异常的时间登录。第 ${linesOf(UN)[0]} 行：${[...UN.users][0]}，于 ${M.LOG18.find(e => e.ip === UN.ip).time} 从 ${UN.ip} 登录被接受。如果 user:password 哈希数据库被攻破，其中的每个密码都必须视为不安全，并强制所有用户重置。</p>
    `,
    cam: { target: [ST.authlog + 2.0, 0.6, 0], az: -2, el: 6, dist: 58 }, lit: 'log18', look: {}, scene: 'authlog',
    fig: "认证日志，逐个攻击来看",
  },
];

const at = (s, k) => M.T(s, k);
const PW = 'hypothetical';
export const PLATES = {
  portal0: { text: "登录：一个用户名，以及为它输入的密码。", facts: s => { const l = M.loginAt(at(s, 'login')), t = M.TRY0[l.k]; return [['user', t.u], ['typed', esc(t.p)]]; } },
  hasher0: { text: "哈希函数（SHA-256）：输入密码，输出一个固定长度的摘要。设备从不存储密码本身。", facts: s => { const t = M.TRY0[M.loginAt(at(s, 'login')).k]; return [['digest', c(M.short(t.h, 16))]]; } },
  table0: { text: `存储的哈希，每位用户一个（${PW} 位用户）。所键入内容的摘要与该用户那一行相比较。`, facts: () => M.STORED0.map(([u, h]) => [u, c(M.short(h))]) },
  lock0: { text: "设备：只有两个哈希完全匹配时才会解锁。", facts: s => { const l = M.loginAt(at(s, 'login')); return [['result', l.res > 0.5 ? (M.TRY0[l.k].ok ? "匹配：已解锁" : "不匹配：已锁定") : 'comparing']]; } },
  kserver: { text: M.KINDS[0][2][0].toUpperCase() + M.KINDS[0][2].slice(1) + "；通常比个人计算机拥有更强的处理能力和更大的存储空间。", facts: () => [['kind', 'server']] },
  kpersonal: { text: "为一个人设计：工作和娱乐。", facts: () => [['kind', "个人计算机"]] },
  khandheld: { text: "比个人计算机小，靠电池供电。", facts: () => [['kind', 'handheld']] },
  kembedded: { text: "属于某台机器一部分的计算机：较慢、较便宜、存储极少，带有特定的指令集。日常所见的都是 IoT 设备。", facts: () => [['kind', "嵌入式（IoT）"]] },
  worm: { text: "蠕虫自行在计算机之间传播，无需人为交互。", facts: s => [['infected', `${M.infected(M.WORM_AT, at(s, 'malware'))} of ${M.NPC}`], ["被打开的文件", 0]] },
  virus: { text: "病毒必须由用户执行或打开文件才能激活。同一个附件会到达每一台计算机。", facts: s => [['infected', `${M.infected(M.VIRUS_AT, at(s, 'malware'))} of ${M.NPC}`], ["收到的附件", M.NPC]] },
  laptop3: { text: "一台没有 BIOS/UEFI 密码且启用了自动运行的笔记本电脑（假设）。", facts: () => [['autorun', 'enabled']] },
  ports: { text: "笔记本电脑上的端口。关闭的端口会拒绝探测；开放的端口则让攻击者得以连接。", facts: () => M.PORTS.map(([p, nm, o]) => [`${p} ${nm}`, o ? 'open' : 'closed']) },
  probe: { text: "攻击者的探测，一次一个端口。", facts: s => { const w = M.weakAt(at(s, 'weak')); return [['probing', w.k >= 0 && w.k < M.PORTS.length ? `port ${M.PORTS[w.k][0]}` : '—']]; } },
  usb: { text: "一个带着恶意软件的外部驱动器。启用自动运行后，驱动器一插入就会运行。", facts: s => [['malware', M.weakAt(at(s, 'weak')).run ? 'running' : "尚未"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', "敏感数据、关键运营"]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', "弱身份验证"]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', "即使被利用也影响甚微"]] },
  inputs5: { text: "任意长度的输入。", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [['input', esc(M.INPUTS5[k])], ['characters', M.INPUTS5[k].length]]; } },
  hasher5: { text: "SHA-256：对每个输入都执行同样的指令。", facts: () => [['output', `${M.HASH_BITS['SHA-256']} bits`]] },
  digest5: { text: "摘要：始终是 64 个十六进制数字。红色数字表示与“apple”的摘要不同。", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [["变化的数字", `64 份中的 ${M.DIFF5[k].length} 份`]]; } },
  bins6: { text: `一个 ${M.TOY_BITS} 位玩具哈希的 ${M.TOY_OUT} 个输出。`, facts: () => [['outputs', `2^${M.TOY_BITS} = ${M.TOY_OUT}`]] },
  balls6: { text: "单词被放入其哈希所指向的输出中。第一个落在已被占用输出上的就是碰撞（红色）。", facts: s => { const n = M.collideAt(at(s, 'collide')); return [["放入的单词", n], ["第一次碰撞", n > M.FIRST6 ? `${M.WORDS6[M.FIRST6]} and ${M.WORDS6[M.PARTNER6]}` : "暂无"]]; } },
  salt7: { text: "每位用户一个唯一的随机盐，与密码一起做哈希。", facts: () => M.USERS7.map(([u, s]) => [u, c(s)]) },
  table7: { text: "存储的目录。没有盐时，相同的密码会显示为相同的哈希（红色）。", facts: s => { const st = M.saltAt(at(s, 'salt')); return [['salted', st.salted ? "是：哈希不同" : "否：哈希相同"]]; } },
  portal8: { text: `在线攻击：对运行中的登录门户进行猜测。账户在 ${M.LOCK} 次无效尝试后被锁定。`, facts: s => [['tried', `${M.triedOnline(at(s, 'onoff'))} of ${M.GUESS8.length}`], ['locked', M.triedOnline(at(s, 'onoff')) >= M.LOCK ? 'yes' : 'no']] },
  offline8: { text: "离线攻击：被盗的哈希在攻击者自己的计算机上。没有任何锁定；每个猜测都被哈希并比较。", facts: () => [["被盗的哈希", c(M.short(M.HASH8))], ['match', `guess ${M.HIT8 + 1}`]] },
  spray9: { text: `密码喷洒：用一个常见密码（“${M.SPRAY.pw}”）攻击许多账户，每个账户一次。`, facts: () => [['accounts', M.SPRAY.users.length], ["成功的有", M.SPRAY.weak]] },
  stuff9: { text: "凭据填充：在一台设备上尝试默认（或被盗）的 user:password 凭据对。", facts: () => [['pairs', M.STUFF.pairs.length], ['worked', c(M.STUFF.pairs[M.STUFF.works].join(':'))]] },
  rainbow: { text: "彩虹表：提前对常见密码做哈希，并按哈希排序，所以查找很快。", facts: () => [['passwords', M.DICT10.length]] },
  captured: { text: "从被攻破的数据库中截获的哈希，一次查找一个；最后一个加了盐。", facts: s => { const k = M.crackAt(at(s, 'crack')).k, b = M.BREACH10[k]; return [["仰望", b ? b.u : "加盐的哈希"], ['found', b ? (M.look10(b.h) ?? "不在表中") : "不在表中"]]; } },
  f_knowledge: { text: M.FACTORS[0][1] + ': ' + M.FACTORS[0][2] + '.', facts: () => [['factor', 'knowledge']] },
  f_possession: { text: M.FACTORS[1][1] + ': ' + M.FACTORS[1][2] + '.', facts: () => [['factor', 'possession']] },
  f_biometric: { text: M.FACTORS[2][1] + ': ' + M.FACTORS[2][2] + '.', facts: () => [['factor', 'biometric']] },
  f_location: { text: M.FACTORS[3][1] + ': ' + M.FACTORS[3][2] + '.', facts: () => [['factor', 'location']] },
  mfa: { text: "多因素身份验证：门需要两个独立的因素，一个密码和一个手机验证码。", facts: s => { const f = M.factorsAt(at(s, 'factors')); return [["已提供的因素", (f.one > 0.5) + (f.two > 0.5)], ['door', f.open > 0.5 ? 'open' : 'shut']]; } },
  bars12: { text: `随着字符集的增加，${M.LEN12} 个字符的密码共有多少种（高度：该数量的位数）。`, facts: () => M.SETS.map(([nm, n]) => [nm, M.sci(n ** M.LEN12)]) },
  lens12: { text: "随着长度的增加，使用全部 94 种字符时共有多少种密码。", facts: () => M.LENS12.map(L => [`${L} characters`, M.sci(94 ** L)]) },
  pol0: { text: "可接受使用：组织设备上允许、禁止或要求的事项。", facts: () => [['rules', M.POLICIES[0][1].length]] },
  pol1: { text: "密码：长度、有效期、重复使用、构造方式以及密码管理器。", facts: () => [['rules', M.POLICIES[1][1].length]] },
  pol2: { text: "软件安装：用户可以安装什么，以及如何申请更多。", facts: () => [['rules', M.POLICIES[2][1].length]] },
  scanner: { text: "扫描：把每个文件的签名（它的哈希）与数据库比对。", facts: s => { const k = M.antimalAt(at(s, 'antimal')).k; return [['scanning', k >= 0 && k < M.FILES14.length ? c(M.FILES14[k][0]) : '—']]; } },
  sigdb: { text: "签名数据库：已知恶意软件的哈希。", facts: () => M.SIG14.map((h, i) => [`${i + 1}`, c(M.short(h))]) },
  quar: { text: "隔离：匹配的文件被隔离，然后被移除。", facts: () => [['quarantined', M.BAD14.filter(Boolean).length]] },
  patch: { text: `同一个漏洞利用，分别对付版本 ${M.PATCH.old}（未打补丁）和 ${M.PATCH.fixed}（已打补丁）。`, facts: () => [['unpatched', "被控制"], ['patched', 'unaffected']] },
  acl: { text: "从上往下读取的 ACL。第一条与数据包匹配的规则决定结果；最后一条规则拒绝其余一切。", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['packet', pk(M.PKTS15[k])], ["首个匹配", `规则 ${M.FW15[k] + 1}：${M.RULES15[M.FW15[k]][0]}`]]; } },
  hostfw: { text: `围绕一台笔记本电脑的主机防火墙，${M.HOST15}：它过滤进出的流量。`, facts: () => [['host', M.HOST15]] },
  pkts15: { text: "进出的数据包。被允许的通过（蓝色）；被拒绝的在防火墙处停下（红色）。", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['result', M.RULES15[M.FW15[k]][0]]]; } },
  ioc_host: { text: "基于主机：见于日志和配置设置。", facts: () => M.IOCS[0][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  ioc_file: { text: "基于文件：见于文件中，通常是可执行文件。", facts: () => [['file', c(M.IOC_FILE.name)], ['hash', c(M.short(M.IOC_FILE.hash))], ["已知恶意软件", M.KNOWN16.includes(M.IOC_FILE.hash) ? 'yes' : 'no']] },
  ioc_behavior: { text: "基于行为：见于身份验证和访问日志。", facts: () => M.IOCS[2][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  dev17: { text: "四台设备，以及各自能为检测工具腾出的资源（假设的单位）。", facts: () => M.DEV17.map(([, nm, cap]) => [nm, cap]) },
  sig17: { text: `基于签名的工具：${M.TOOLS17.signature} 个单位。更快，误报少，更容易被绕过。`, facts: () => [["可运行于", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.signature).map(d => d[1]))]] },
  ano17: { text: `基于异常的工具：${M.TOOLS17.anomaly} 个单位。资源占用更多，能发现没有签名的威胁。`, facts: () => [["可运行于", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.anomaly).map(d => d[1]))]] },
  log18: { text: "认证日志，逐行来看。红色的行属于某种攻击模式。", facts: s => { const n = M.authAt(at(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return [['line', n], ['pattern', M.kindOf(e)]]; } },
  tally: { text: "按来源 IP 分组的尝试：失败次数、尝试的账户数、从第一次到最后一次的秒数。", facts: () => M.IP18.filter(r => r.kind !== 'normal').map(r => [r.ip, (r.users.size > 1 ? `${r.kind}：${r.fails} 次失败，${r.users.size} 个账户` : `${r.kind}：${r.fails} 次失败，1 个账户`)]) },
};
