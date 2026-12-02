// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, query result, path, permission string, digest and log line comes from model.js. Every
// person, organization, file, address and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const rowsN = n => (n === 1 ? "1 行" : `${n} rows`);
const Q_OK = M.query(M.SQL_OK), Q_BAD = M.query(M.SQL_BAD);
const own = M.reach(false).filter(Boolean).length;
const hours = `${M.clock(M.HOURS[0])}–${M.clock(M.HOURS[1])}`;
const reqRow = ([p, o], j) => [M.clock(M.REQ_HOUR(j)), M.PEOPLE[p][0], M.PEOPLE[p][1], M.OBJECTS[o][0], M.REQ_OUT[j] ? `被${M.REQ_OUT[j]}拒绝` : 'allowed'];
const blpRow = ([op, o]) => [`${op} ${M.LEVELS[o]}`, M.blp(op, M.SUBJ, o) ? 'allowed' : op === 'read' ? "已拒绝：不可向上读" : "已拒绝：不可向下写"];
const numRows = M.NUM_SEQ.map(s => [c(`chmod ${s} test`), c(M.rwx(M.fromOctal(s))), ['owner', 'group', 'other'].map((w, i) => `${w} ${M.rwx(M.fromOctal(s)).slice(3 * i, 3 * i + 3)}`).join(', ')]);
const symRows = M.SYM_SEQ.map((cmd, i) => [c(`chmod ${cmd} ${M.PFILE.name}`), c(M.rwx(i ? M.SYM_MODES[i - 1] : M.SYM_START)), c(M.rwx(M.SYM_MODES[i])), M.octal(M.SYM_MODES[i])]);
const keyRows = [1, 2, 3, 8].map(n => [n, n0(M.keyspace(n)), n0(M.avgGuess(n))]);
const flagged = M.LOG.map((r, i) => [i + 1, M.LOG_TAGS[i]]).filter(r => r[1]);

export const PAGES = [
  {
    kicker: "第 5 章", title: "保护应用程序与数据安全", sub: "针对数据、访问控制、密码学与检测的攻击",
    body: `
      <p class="lede">登录表单会要求输入姓名。如果应用程序把输入的内容原样粘贴进数据库查询，输入的内容就会<b>成为查询的一部分</b>。</p>
      <p>在图中（一个假设的应用和一张 ${M.USERS.length} 行的 users 表），输入“${esc(M.SQL_OK)}”会生成查询</p>
      ${pre([Q_OK], { b: [0] })}
      <p>并返回${rowsN(M.SQL_ROWS_OK.length)}。输入 ${c(M.SQL_BAD)} 则生成</p>
      ${pre([Q_BAD], { r: [0] })}
      <p>引号提前结束了名字，${c("OR '1'='1'")} 对每一行都成立，而 ${c(';--')} 结束了这条语句，并把其余部分变成注释。数据库返回全部 ${M.SQL_ROWS_BAD.length} 行。</p>
      <p>本章是 AP Cybersecurity 的第 5 单元，<b>保护应用程序与数据安全</b>（约 30 个课时）：攻击者如何攻击应用程序与数据（5.1）、管理控制与访问控制（5.2）、用对称密码学保护存储的数据（5.3）、非对称密码学（5.4）、保护应用程序（5.5），以及在日志中检测针对数据和应用程序的攻击（5.6）。</p>
      <p>考试按技能而非单元分配权重：分析风险、缓解风险和检测攻击，各占 25–40%。其自由回答题的结尾会要求你在 Web 服务器日志中找出一种应用程序攻击，并指出显示该攻击的日志行。</p>`,
    cam: { target: [ST.sqli - 0.6, 2.6, 0], az: -4, el: 12, dist: 50 }, lit: 'query', look: {}, scene: 'sqli',
    fig: "一个输入框，两种查询",
  },
  {
    kicker: '5.1', title: "文件、账户与薄弱的访问控制", sub: "攻击者能够触及的范围",
    body: `
      <p class="lede">窃取、篡改数据或阻止他人访问数据，往往是攻击者的最终目标。有三种弱点会让数据拱手交出。</p>
      <p><b>未加密的文件。</b>只要能接触到存放文件的设备或硬盘，攻击者就能读取任何未加密的文件。</p>
      <p><b>拥有管理权限的用户。</b>计算机上有普通用户和管理员用户。管理员用户可以控制系统设置，通常能访问任何文件或应用程序。如果给普通用户授予了管理权限，而攻击者攻陷了该用户的账户，攻击者就在系统上获得了提升的权限。</p>
      <p>图中（假设情形）显示同一个账户 sam 被攻陷两次。作为普通用户，它只能访问 sam 自己的 ${own} 个文件。作为管理员，同一个被盗账户可以访问全部 ${M.FILES.length} 个文件，包括人力资源部的薪资表和系统设置。</p>
      <p><b>薄弱的访问控制设置。</b>访问控制配置薄弱时，许多用户可以查看（有时还能编辑）与自己无关的文件。攻击者利用这一点窃取或销毁文件，或破坏应用程序的运行。</p>
    `,
    cam: { target: [ST.files + 0.4, 1.2, 0], az: -4, el: 16, dist: 54 }, lit: 'acct', look: {}, scene: 'files',
    fig: "一个普通账户与一个管理员账户",
  },
  {
    kicker: '5.1', title: "输入、验证与 SQL 注入", sub: "当键入的字符改变了程序",
    body: `
      <p class="lede">应用程序是在计算机上执行指令的程序：它们是<b>可执行数据</b>。有些在用户的计算机上本地运行；另一些，如 Web 应用程序，则在服务器上运行，通过网络访问。</p>
      <p>许多应用程序通过开放式字段接收输入，用户可以键入任何字符。开发者应当检查输入是否符合预期（要求填写物品数量时就应是一个数字），并拒绝任何超出预期范围的内容。在处理之前先核实输入，称为<b>数据验证</b>。跳过这一步的应用程序容易遭受<b>注入类攻击</b>：在字段中键入意料之外的字符串，以改变程序的行为。</p>
      <p><b>结构化查询语言（SQL）</b>用于从数据库请求信息并对其进行修改。如果应用程序用未经验证或未经净化的输入来构造查询，就容易遭受 <b>SQL 注入</b>：把 SQL 命令和控制字符放进输入字段。</p>
      <p>其结果可能是<b>机密性</b>遭到破坏，即应用程序返回了超出应有范围的内容（图中本应返回 ${M.SQL_ROWS_OK.length} 行，却返回了 ${M.SQL_ROWS_BAD.length} 行），或是<b>完整性</b>遭到破坏，即数据库中的数据被修改或删除。</p>
      <p>无论在字段中还是在日志里，明显的迹象有：引号、恒为真的条件（如 ${c("OR 1=1")}）、双连字符 ${c('--')}，以及 WHERE、FROM 和 IN 等 SQL 控制词。</p>
    `,
    cam: { target: [ST.sqli + 2.2, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'users', look: {}, scene: 'sqli',
    fig: "返回了每一行",
  },
  {
    kicker: '5.1', title: "跨站脚本", sub: "在别人浏览器中运行的脚本",
    body: `
      <p class="lede">网站用 HTML 编写，许多还用 JavaScript 生成动态内容。JavaScript <b>在访问者的浏览器中</b>运行，因此能触及存放在浏览器里的敏感数据：用户名、密码、加密密钥。</p>
      <p><b>跨站脚本（XSS）</b>攻击把恶意代码注入网站，随后用户的浏览器会运行它。图中（假设的网站和访问者）展示了两种类型，用无害的替身 ${c(M.XSS.script)} 代表：</p>
      <p><b>反射型（I 型）。</b>代码嵌在链接里。访问者点击链接，网站把代码回显在页面中，那一位访问者的浏览器便运行它：每点击一次，就有 ${M.XSS_VICTIMS.reflected} 名受害者。</p>
      <p><b>存储型（II 型）。</b>代码通过评论框、论坛帖子或访客记录被插入网站本身。每个访问该页面的用户都会运行它：图中所有 ${M.XSS_VICTIMS.stored} 名访问者都中招。</p>
      <p>无论哪种方式，都是网站没有验证它所接收的内容。在输入或日志中，标志是可疑的标签，尤其是 ${c('<script>…</script>')}。</p>
    `,
    cam: { target: [ST.xss - 1.0, 2.0, 0], az: -6, el: 22, dist: 50 }, lit: 'visitors', look: {}, scene: 'xss',
    fig: "通过链接反射，在评论中存储",
  },
  {
    kicker: '5.1', title: "缓冲区溢出", sub: "输入的内容超过了为它预留的内存",
    body: `
      <p class="lede">应用程序接收输入时，会把它写入<b>缓冲区</b>：内存中大小固定的一块指定区域。</p>
      <p>图中缓冲区可容纳 ${M.BUF.size} 字节。“${M.BUF.ok}”（${M.BUF.ok.length} 字节）放得下。而 ${M.BUF.bad.length} 字节的输入放不下：最后 ${M.BUF.over} 字节会<b>溢出到相邻内存</b>，覆盖程序存放在那里的任何内容。</p>
      <p><b>缓冲区溢出攻击</b>是故意向内存写入超出分配量的数据。它可能使系统崩溃，或使系统执行超出程序安全策略范围的代码，让攻击者得以访问、修改或删除文件。</p>
      <p>防御办法是在写入前检查输入的长度（边界检查）：${M.BUF.bad.length} &gt; ${M.BUF.size}，所以该输入被拒绝。</p>
      <p>对于 Web 应用程序，溢出企图表现为某个字段异常地长：URL、Cookie、查询字符串，或整个请求。在最后一页图中的日志里，有一个请求携带了 ${n0(M.LONG)} 字节的用户名。</p>
    `,
    cam: { target: [ST.buf + 0.6, 1.4, 0], az: -4, el: 12, dist: 42 }, lit: 'adjacent', look: {}, scene: 'buf',
    fig: "十二个字节塞进八个字节",
  },
  {
    kicker: '5.1', title: "目录遍历", sub: "爬出 Web 文件夹的路径",
    body: `
      <p class="lede">运行 Web 应用程序的文件存放在服务器的目录中。浏览器通过 HTTP <b>GET 请求</b>来获取其中一个文件，也就是访问服务器文件系统中某处的文件。</p>
      <p>CED 中的例子：服务器把网站的图片放在 ${c(M.BASE + '/')}。攻击者把对某张图片的请求改成 ${c(M.REQ_BAD)}。</p>
      ${pre([M.GET(M.REQ_OK), M.GET(M.REQ_BAD)], { b: [0], r: [1] })}
      <p>每个 ${c('..')} 都会向上移动一级目录。从 ${c(M.BASE)} 出发，其中 ${M.UPS} 个会爬到 ${M.WALK_BAD.slice(1, M.UPS + 1).map(c).join(' → ')}，也就是根目录；从那里路径再向下通往 ${c(M.WALK_BAD.at(-1))}，这个文件列出了设备上每一个已授权的用户名。</p>
      <p>在<b>目录遍历攻击</b>中，攻击者修改 URL 和 GET 请求，以访问服务器文件系统中的敏感数据。服务器日志中的标志是含有 ${c('../')} 序列的路径。防御办法是验证：算出路径真正指向哪里（${c(M.WALK_BAD.at(-1))}），拒绝任何位于 Web 根目录之外的请求，并让 Web 服务器只拥有其所需的最小访问权限。</p>
    `,
    cam: { target: [ST.trav - 0.6, 4.0, 0], az: -4, el: 6, dist: 42 }, lit: 'req', look: {}, scene: 'trav',
    fig: "向上三级目录，再向下到 passwd",
  },
  {
    kicker: '5.1', title: "数据面临的风险", sub: "机密性、完整性、可用性",
    body: `
      <p class="lede">数据安全风险可能危及 CIA 三要素的每一个部分。</p>
      <p><b>机密性</b>：未经授权的人可以访问敏感数据；<b>完整性</b>：数据可能被操纵，偏离其原本的状态；<b>可用性</b>：数据可能被销毁或加密，使其他人无法访问。图中三个假设的文件各自遭受其中一种。</p>
      <p>风险有多高，取决于数据有多敏感，以及漏洞被利用的可能性有多大。CED 中的例子：</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(r => [r[0], r[1], r[2]]))}
      <p>高风险通常涉及高度敏感的数据（例如受法律或法规管辖的数据），并且被极可能发生的漏洞利用所暴露。中等风险涉及敏感数据，但加密不够强或访问控制不够严格。低风险涉及敏感度较低的信息，密钥较短或访问控制较松。</p>
    `,
    cam: { target: [ST.cia, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'integ', look: {}, scene: 'cia',
    fig: "被读取、被篡改、被锁住",
  },
  {
    kicker: '5.2', title: "静态数据、传输中的数据、使用中的数据", sub: "数据所处的状态决定了如何保护它",
    body: `
      <p class="lede">组织根据所收集、存储、处理和传输的数据类型，以及数据所处的<b>状态</b>来采取安全控制措施。</p>
      <p><b>静态数据</b>存储在硬盘上。要保护实体硬盘不被毁坏或盗走；对数据加密，使窃贼无法立刻读取。</p>
      <p><b>传输中的数据</b>正从一台设备发送到另一台设备。在电缆等物理介质上传输时，要保护好介质；对数据加密，使截获者无法立刻读取。</p>
      <p><b>使用中的数据</b>正被软件或人处理。访问控制限制谁或什么能以不同方式（查看或编辑）使用这些数据。数据<b>必须解密后才能使用</b>，所以图中的挂锁在笔记本电脑处被打开，由访问控制接手。</p>
    `,
    cam: { target: [ST.states + 0.2, 0.8, 0], az: -4, el: 20, dist: 46 }, lit: 'transit', look: {}, scene: 'states',
    fig: "一个文件的三种状态",
  },
  {
    kicker: '5.2', title: "受监管的数据与管理控制", sub: "PII、PHI、PCI；密码学与 Web 应用程序策略",
    body: `
      <p class="lede">组织按敏感程度对数据分类，越敏感的数据，安全防护越强。法律法规要求某些数据必须按特定规则存储、传输和处理。</p>
      ${tbl(['kind', 'includes', 'rule'], [
        ["<b>PII</b>，个人身份信息", "姓名、签名、电话号码、地址、生物特征数据、社会安全号码、出生日期、电子邮件地址", "《1974 年隐私法》；针对 13 岁以下儿童的 COPPA（1998）"],
        ["<b>PHI</b>，受保护的健康信息", "检测结果、治疗记录、医院记录、医生就诊笔记、医疗服务提供者的付款记录", "HIPAA（1996）"],
        ["<b>PCI</b>，支付卡信息", "姓名、账号、有效期、地址、CVV 码", 'PCI-DSS']])}
      <p>图中把一条假设记录的 ${M.FIELDS.length} 个字段分了类。收集受监管数据的组织会给这些数据加<b>标签</b>，并制定符合存储、传输和处理规则的策略。</p>
      <p>这里适用两项管理控制。<b>密码学策略</b>规定可接受的加密方式：用于特定用途的获批算法、最短或最长的密钥长度，以及生成和存储密钥的要求。<b>Web 应用程序安全策略</b>规定应用程序何时需要进行安全评估、按风险级别修复漏洞的期限，以及评估的实施方式（特定的工具或框架）。</p>
    `,
    cam: { target: [ST.labels + 1.0, 2.2, 0], az: -4, el: 12, dist: 50 }, lit: 'recordbox', look: {}, scene: 'labels',
    fig: "一条记录，三类受监管的数据",
  },
  {
    kicker: '5.2', title: "访问控制模型", sub: "RBAC、RuBAC、DAC 与最小权限",
    body: `
      <p class="lede">访问控制规定哪些用户或应用程序（<b>主体</b>）可以对哪些文件或应用程序（<b>客体</b>）进行访问、修改、添加或删除（<b>操作</b>）。访问控制模型说明这一点是如何决定的。</p>
      <p><b>基于角色的访问控制（RBAC）</b>给每个主体分配一个角色，并规定哪些角色对哪些客体拥有哪种访问权限：只有会计人员可以使用工资软件。</p>
      <p><b>基于规则的访问控制（RuBAC）</b>检查一组规则，并据此允许或拒绝访问。它通常叠加在另一种模型之上。图中（假设情形），一条规则规定在当地时间 ${hours} 之外关闭工资软件，即使是会计人员也不例外：</p>
      ${tbl(['time', 'subject', 'role', 'object', 'result'], M.REQS.map(reqRow))}
      <p><b>自主访问控制（DAC）</b>允许主体为自己拥有的客体设定其他主体的访问权限；管理员（超级用户）可以覆盖这些设定。CED 中的例子：Bob 创建了一个文件，允许 Alice 编辑，允许 Frank 仅查看，并拒绝其他所有人。</p>
      <p>无论采用哪种模型，都适用<b>最小权限原则</b>：只给每个实体履行其职能所需的访问权限，不多给。</p>
    `,
    cam: { target: [ST.models - 0.6, 1.4, 0], az: -4, el: 34, dist: 50 }, lit: 'rubac', look: {}, scene: 'models',
    fig: "先检查角色，再检查规则",
  },
  {
    kicker: '5.2', title: "强制访问控制", sub: "Bell-LaPadula：向上写，向下读",
    body: `
      <p class="lede"><b>强制访问控制（MAC）</b>通过严格的规则规定每个级别的主体可以对高于、等于和低于其级别的客体做什么。级别由外部管理员分配。</p>
      <p><b>Bell-LaPadula 模型</b>是政府和军队常用的一种 MAC 模型。它有两条性质：</p>
      <p><b>简单安全性质</b>：主体不得读取高于其级别的客体。<b>* （星）安全性质</b>：主体不得向低于其级别的客体写入。合起来就是：<b>向上写，向下读</b>（WURD）。</p>
      <p>图中的主体获准访问 ${M.LEVELS[M.SUBJ]} 级：</p>
      ${tbl(['operation', 'result'], M.BLP_OPS.map(blpRow))}
      <p>向下读不会泄露任何高于主体许可级别的内容；向上写则不会把机密复制到许可级别较低的主体能够读到的地方。</p>
    `,
    cam: { target: [ST.blp + 0.4, 3.0, 0], az: -6, el: 8, dist: 40 }, lit: 'op', look: {}, scene: 'blp',
    fig: "向下读，向上写",
  },
  {
    kicker: '5.2', title: "Linux 权限：ls -l 与 chmod", sub: "九个位，三个数字",
    body: `
      <p class="lede"><b>授权</b>是授予某个实体对某项资源的某种访问类型。在 Linux 上，每个文件有三种访问类型，顺序固定：<b>r</b>（read，读取：查看内容）、<b>w</b>（write，写入：做出修改）、<b>x</b>（execute，执行：运行程序）。${c('-')} 表示缺少的那一项：只有读取和执行就写作 ${c('r-x')}。</p>
      <p>权限针对三类实体设置，顺序固定：文件的<b>所有者</b>、所属<b>用户组</b>，以及所有<b>其他</b>用户，连写、不加空格，如 ${c('rwxrwxrwx')}。${c("ls -l")} 会显示它们；末尾的 ${c('+')} 表示还设置了更多权限，可用 ${c('getfacl')} 查看。</p>
      <p>${c('chmod')} 用来修改它们。在<b>数字方式</b> ${c("chmod ### filename")} 中，每一位数字（所有者、用户组、其他）都由读取 4、写入 2、执行 1 相加得到；0 表示没有任何权限。所以 3 是写入加执行，5 是读取加执行，6 是读取加写入，7 是三者全有。</p>
      ${tbl(['command', "ls -l 显示的内容", 'meaning'], numRows)}
      <p>图中在一个假设的文件 ${c(M.PFILE.name)} 上运行这些命令：每个发生变化的位都会变红。</p>
    `,
    cam: { target: [ST.perms, 2.8, 0], az: -4, el: 8, dist: 34 }, lit: 'bits9', look: { sym: 0 }, scene: 'perms',
    fig: "用数字使用 chmod",
  },
  {
    kicker: '5.2', title: "chmod 的符号方式", sub: "每次添加或移除一项权限",
    body: `
      <p class="lede"><b>符号方式</b>是 ${c("chmod entity+permission filename")}（移除则用 ${c('-')}）。</p>
      <p>实体：${c('u')} 表示所有者，${c('g')} 表示用户组，${c('o')} 表示其他用户，${c('a')} 表示所有人。权限：${c('r')}、${c('w')}、${c('x')}。实体和权限可以合并在一条命令里：${c("chmod ug+rx testfile")} 为所有者和用户组添加读取与执行权限。</p>
      <p>图中从 ${c(M.rwx(M.SYM_START))}（${M.octal(M.SYM_START)}）处的 ${c(M.PFILE.name)} 开始，并运行：</p>
      ${tbl(['command', 'before', 'after', 'octal'], symRows)}
      <p>+ 只会添加，− 只会移除，所以已经设置（或已经清除）的位保持不变。</p>
      <p>按最小权限原则检查权限：${c(M.rwx(M.fromOctal('777')))}（777）让系统上的每个用户都能修改并运行该文件，几乎没有哪个文件需要这样。</p>
    `,
    cam: { target: [ST.perms, 2.8, 0], az: 4, el: 8, dist: 34 }, lit: 'term', look: { sym: 1 }, scene: 'perms',
    fig: "用符号使用 chmod",
  },
  {
    kicker: '5.3', title: "对称加密与 AES", sub: "一把密钥既加锁又开锁",
    body: `
      <p class="lede">密码学的目的是隐藏信息。加密算法把信息（<b>明文</b>）与预先确定的<b>密钥</b>结合，生成<b>密文</b>；解密则把这一过程倒过来。</p>
      <p>可能的密钥数量称为<b>密钥空间</b>：密钥空间越大，攻击者靠碰运气找到正确密钥所需的时间就越长。<b>对称</b>算法用同一个密钥加密和解密；<b>非对称</b>算法则使用两个不同的密钥。</p>
      <p><b>分组</b>加密处理固定大小的数据块，每个输入块产生一个输出块；<b>流</b>加密则连续处理输入，一次一个元素。</p>
      <p>最常见的对称算法是<b>高级加密标准（AES）</b>，用于 Wi-Fi、网页浏览、磁盘加密，也内置于处理器中。它是一种分组密码，分组为 ${M.AES.bits} 位（${M.AES.block} 字节），密钥为 ${list(M.AES.keys.map(String))} 位：密钥越长越安全，但速度越慢。图中 ${M.AES.len} 字节的消息（假设）占满 ${M.AES.blocks} 个分组，最后一个分组有填充。</p>
      <p>加密可以在命令行中完成，也可以用 AES Crypt 之类的软件或网页工具完成。用 OpenSSL 时（密钥由所给的密码派生）：</p>
      ${pre([M.OSSL_ENC, M.OSSL_DEC])}
    `,
    cam: { target: [ST.aes, 2.0, 0], az: -4, el: 10, dist: 46 }, lit: 'aeskey', look: {}, scene: 'aes',
    fig: "三个分组，一个密钥",
  },
  {
    kicker: '5.4', title: "非对称加密", sub: "一个公钥和一个私钥",
    body: `
      <p class="lede">非对称加密让人们<b>无需事先约定共享的秘密密钥</b>就能安全通信。</p>
      <p>每个将要接收数据的实体先生成一个<b>密钥对</b>：两个长度相等的二进制串，一起生成，互为数学上的逆运算。任何一个密钥都可以加密，但只有密钥对中的另一个密钥才能解密。</p>
      <p>其中一个是<b>公钥</b>，公开发布，任何人都可以查看和使用。另一个是<b>私钥</b>，必须安全保存。如果私钥暴露、被共享、被盗、被破坏或遭到泄露，就必须删除这对密钥并重新生成：安全性全系于私钥。</p>
      <p>要安全地发送信息，发送方用<b>接收方的公钥</b>加密。只有持有匹配私钥的接收方才能解密。图中窃听者同样拿到了公钥，但这没有用。</p>
      <p>常见的非对称算法有 <b>RSA</b> 和<b>椭圆曲线密码学（ECC）</b>，它们用于数字签名和数字证书等。用 OpenSSL：生成 2048 位 RSA 密钥对，提取公钥，用它加密，再用私钥解密：</p>
      ${pre(M.OSSL_RSA)}
    `,
    cam: { target: [ST.pair + 0.6, 1.8, 0.8], az: -4, el: 18, dist: 54 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "用公钥锁上，用私钥打开",
  },
  {
    kicker: '5.4', title: "密钥长度", sub: "每增加 1 位，密钥空间翻倍",
    body: `
      <p class="lede">密钥越长，密钥空间越大。<i>n</i> 位密钥的密钥空间是 2<sup><i>n</i></sup>。</p>
      <p>攻击者随机猜测，平均需要猜 2<sup><i>n</i></sup>/2 = 2<sup><i>n</i>−1</sup> 次才能找到密钥：也就是密钥空间的一半。图中每个立方体是一个可能的密钥；每增加 1 位，方块就翻倍，而搜索（蓝色）在走到一半时找到正确的密钥（红色）。</p>
      ${tbl(["位数 <i>n</i>", "密钥数 2<sup><i>n</i></sup>", "平均猜测次数 2<sup><i>n</i>−1</sup>"], keyRows)}
      <p>对 AES 来说，2<sup>${M.AES.keys[0]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[0]))}，2<sup>${M.AES.keys[2]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[2]))}。</p>
      <p>密钥越长越安全，但加密和解密花的时间也越多。计算机猜测的速度不断提高，所以推荐的密钥长度会不时上调。</p>
      <p>密钥长度只能在<b>同一种算法内部</b>比较：AES 256 位密钥比 AES 128 位密钥更安全，RSA 4096 位密钥比 RSA 2048 位密钥更安全，但 RSA 密钥和 AES 密钥不能按长度比较。</p>
    `,
    cam: { target: [ST.keys + 1.4, 2.6, 0], az: -8, el: 18, dist: 40 }, lit: 'space', look: {}, scene: 'keys',
    fig: "一个不断翻倍的密钥空间",
  },
  {
    kicker: '5.5', title: "安全始于设计；净化输入", sub: "把安全内建于产品，并清理用户键入的内容",
    body: `
      <p class="lede"><b>安全源于设计</b>（Secure by design）是一项倡议，要求企业在产品开发的每个阶段（包括设计阶段）都内建安全：安全是一种设计原则，而不只是一项技术功能。</p>
      <p>它的三条原则：企业应<b>对客户的安全成果负责</b>，打造满足客户安全需求的产品；<b>践行彻底的透明与问责</b>，迅速分享安全消息和更新；<b>建立组织架构与领导力</b>，以安全优先的姿态行事。</p>
      <p>其中包括<b>默认安全</b>（secure by default）：安全功能开箱即用，用户无需开启任何设置，软件和设备就能安全使用。</p>
      <p>应用程序处理输入时，通常会用特殊的<b>控制字符</b>把输入包起来：单引号、双引号和分号。程序应让输入经过一个函数，检查其是否符合预期标准且不含控制字符。该函数可以通过删除可能有害的字符来<b>净化</b>输入，也可以向用户报错并要求重新输入。这可以防御 SQL 注入、XSS 和目录遍历。</p>
      ${tbl(['typed', "净化之后", 'result'], M.SAN_IN.map((s, k) => [c(s), c(M.SAN_OUT[k]), k === 2 ? "显示为文本，不含脚本" : rowsN(M.SAN_ROWS[k])]))}
    `,
    cam: { target: [ST.san - 0.6, 1.8, 0.4], az: -4, el: 14, dist: 44 }, lit: 'sanitizer', look: {}, scene: 'san',
    fig: "控制字符已被移除",
  },
  {
    kicker: '5.6', title: "检测针对数据的攻击", sub: "记账、蜜罐与 DLP",
    body: `
      <p class="lede">设备会跟踪并记录数据何时被谁访问。记录并监控用户活动称为<b>记账</b>（accounting）。</p>
      <p>分析这些日志可以发现试图访问、复制、移动或删除数据的攻击者。可疑的活动包括：访问通常不会被访问的文件、访问超出用户常规模式（时段、地点、设备类型）的文件，以及试图删除或复制敏感文件。在图中假设的日志里：</p>
      ${pre(M.ACCESS.map(M.accessLine), { r: M.ACCESS.map((r, i) => (r[0] >= '20' ? i : -1)).filter(i => i >= 0) })}
      <p><b>蜜罐</b>是一个看起来很有价值（银行卡号、PII、密码）、实际却只含假数据的文件。没有任何正当理由去打开它，所以任何访问都是恶意活动的迹象，并会触发警报：这里是第 ${M.ALERT_AT + 1} 行，${c(M.HONEY)}。</p>
      <p>选择检测性控制措施要权衡<b>成本</b>（蜜罐和哈希校验成本低廉；第三方的<b>数据防泄漏（DLP）</b>服务在整个组织范围内监控数据的访问、使用和传输，能力强，但成本更高）、数据的<b>敏感度或关键程度</b>（更可能成为目标的数据值得更严密的监控），以及数据的<b>分类</b>（隐私、教育、医疗或金融数据往往有法定的监控要求）。</p>
      <p>时机很重要。DLP 工具、蜜罐和实时自动化日志分析会在攻击<b>发生时</b>发出警报；日志分析需要自动化才能跟上。回溯式日志分析和哈希校验则在攻击<b>发生后</b>才发现。它们都可能漏掉：哈希只能检测出被改动的数据，查不出被查看或被原样窃取的数据；而蜜罐也抓不到从不碰它的攻击者。</p>
    `,
    cam: { target: [ST.honey - 0.8, 2.2, 0], az: -4, el: 10, dist: 54 }, lit: 'honeyfile', look: {}, scene: 'honey',
    fig: "午夜被打开的蜜罐",
  },
  {
    kicker: '5.6', title: "验证文件的哈希", sub: "摘要变了，说明文件变了",
    body: `
      <p class="lede">密码学哈希函数是<b>可重复的</b>：相同的输入总是得到相同的输出。所以可以先对文件做哈希并记录摘要，之后再对文件做一次哈希。如果两次摘要不同，说明文件在这期间被改动过。</p>
      <p>图中一份假设的 ${c(M.HFILE.name)} 内容为“${esc(M.HFILE.before)}”。记录下它的 SHA-256 摘要：</p>
      ${pre([M.H_BEFORE.slice(0, 32), M.H_BEFORE.slice(32)], { b: [0, 1] })}
      <p>有人改动了一个字符，把 $1,200 改成 $9,200。再次做哈希：</p>
      ${pre([M.H_AFTER.slice(0, 32), M.H_AFTER.slice(32)], { r: [0, 1] })}
      <p>两个摘要的 64 个十六进制数字中，只有 ${M.H_SAME} 个在相同位置上相同：文件已被改动。</p>
      <p>哈希可以在命令行、网站或专用软件上计算：</p>
      ${tbl(['shell', 'command'], M.HASH_CMDS.map(([sh, cmd]) => [sh, c(cmd)]))}
    `,
    cam: { target: [ST.hash + 0.4, 2.4, 0], az: -4, el: 8, dist: 46 }, lit: 'digests', look: {}, scene: 'hash',
    fig: "改动一个字符，摘要就变了",
  },
  {
    kicker: '5.6', title: "阅读 Web 服务器日志", sub: "每种应用程序攻击都会留下痕迹",
    body: `
      <p class="lede">通过查看记录用户输入的应用程序日志和服务器日志，可以发现应用程序攻击。图中的日志（假设，共 ${M.LOG.length} 个请求）每种攻击各有一条：</p>
      ${pre(M.LOG.map(M.logLine), { r: M.LOG_TAGS.map((t, i) => (t ? i : -1)).filter(i => i >= 0) })}
      ${tbl(['attack', 'indicator', 'line'], M.INDICATORS.slice().reverse().map(([nm, , what]) => [nm, esc(what), flagged.filter(f => f[1] === nm).map(f => f[0]).join(', ')]))}
      <p><b>SQL 注入</b>：单引号或双引号、像 ${c("OR 1=1")} 这样的布尔条件、双连字符 ${c('--')}（SQL 中的注释），或大写的 SQL 控制词，如 WHERE、IN、FROM。</p>
      <p><b>XSS</b>：用户输入中的可疑标签，尤其是 ${c('<script>…</script>')}。</p>
      <p><b>目录遍历</b>：路径中含有 ${c('../')} 序列的 GET 请求。</p>
      <p><b>缓冲区溢出</b>：URL、Cookie、查询字符串或整个请求中的超长字符串。这里是一个 ${n0(M.LONG)} 字节的用户名，因超过 ${M.URL_MAX} 字节（假设的上限）而被标记。</p>
    `,
    cam: { target: [ST.logs - 1.4, 2.4, 0], az: -2, el: 4, dist: 44 }, lit: 'weblog', look: {}, scene: 'logs',
    fig: "访问日志，逐个攻击来看",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  form: { text: "一个开放式输入框：用户可以键入任何字符。不经验证，这些字符会全部进入查询。", facts: s => [['typed', esc(M.sqliAt(at(s, 'sqli')).input)]] },
  query: { text: "应用程序构造的查询：输入被粘贴在两个引号之间。", facts: s => [['query', c(M.query(M.sqliAt(at(s, 'sqli')).input))]] },
  users: { text: `users 表（${M.USERS.length} 行假设数据）。返回的行向前滑出。`, facts: s => { const q = M.sqliAt(at(s, 'sqli')); return [['returned', `${q.rows.length} of ${M.USERS.length}`]]; } },
  drive6: { text: "一块存放着未加密文件的硬盘：任何能接触到这块硬盘的人都能读取这些文件。", facts: () => M.FILES.map(([o, f]) => [o, f]) },
  acct: { text: "被攻陷的账户。它的权限决定了攻击者能触及什么。", facts: s => { const f = M.filesAt(at(s, 'files')); return [['privileges', f.admin ? 'administrative' : 'standard'], ["可访问的文件", M.reach(f.admin).filter(Boolean).length]]; } },
  site5: { text: "网站。它的评论板接受任何人发布的内容，不加验证。", facts: s => [["已存储的脚本", M.xssAt(at(s, 'xss')).stored ? 'yes' : 'no']] },
  adv5: { text: "攻击者精心构造脚本，并通过链接或存储的评论把它送到受害者那里。", facts: () => [['script', c(M.XSS.script)]] },
  visitors: { text: "访问者的浏览器。脚本在这里运行，可以访问浏览器所存储的内容。", facts: s => { const x = M.xssAt(at(s, 'xss')); return [['kind', x.stored ? "存储型（II 型）" : "反射型（I 型）"], ["运行了脚本", x.run.filter(r => r > 0.5).length]]; } },
  buffer: { text: `缓冲区：${M.BUF.size} 字节，大小固定。`, facts: s => [['written', `${Math.min(M.bufAt(at(s, 'buf')).shown.length, M.BUF.size)} / ${M.BUF.size} 字节`]] },
  adjacent: { text: "紧挨缓冲区之后的内存，存放着程序所依赖的其他数据。溢出会覆盖它。", facts: s => [['overwritten', `${Math.max(0, M.bufAt(at(s, 'buf')).shown.length - M.BUF.size)} bytes`]] },
  bufin: { text: "输入。边界检查会在写入前把它的长度与缓冲区的长度相比较。", facts: s => { const b = M.bufAt(at(s, 'buf')); return [['length', b.input.length], ['buffer', M.BUF.size]]; } },
  tree: { text: "服务器的文件系统，从根目录开始。", facts: () => [['images', c(M.BASE)], ['target', c(M.WALK_BAD.at(-1))]] },
  webroot: { text: "Web 根目录：文件系统中网站唯一应当提供服务的部分。", facts: () => [["Web 根目录", c(M.BASE.split('/').slice(0, 3).join('/'))]] },
  req: { text: "所请求的路径，一次追踪一段。每个 .. 向上爬一级目录。", facts: s => { const v = M.travAt(at(s, 'trav')); return [['request', c(v.bad ? M.REQ_BAD : M.REQ_OK)], ["解决到", c(v.path.at(-1))]]; } },
  conf: { text: "机密性丧失：文件被未经授权的人读取。", facts: () => [['file', M.CIA[0][2]]] },
  integ: { text: "完整性丧失：文件被篡改，偏离了原本的状态。", facts: () => [['file', M.CIA[1][2]]] },
  avail: { text: "可用性丧失：文件被销毁或加密，其他人无法使用。", facts: () => [['file', M.CIA[2][2]]] },
  rest: { text: "静态数据：存储在硬盘上。保护硬盘；对数据加密。", facts: () => [["保护方式", M.STATES[0][2]]] },
  transit: { text: "传输中的数据：从一台设备发送到另一台设备。保护传输介质；对数据加密。", facts: () => [["保护方式", M.STATES[1][2]]] },
  use: { text: "使用中的数据：被软件或人处理。它必须是未加密的，所以由访问控制来保护。", facts: () => [["保护方式", M.STATES[2][2]]] },
  data: { text: "同一份数据处于各个状态；挂锁代表它的加密。", facts: s => { const d = M.statesAt(at(s, 'states')); return [['state', d.open > 0.5 ? "使用中" : d.go2 > 0.01 ? "传输中" : "静止"]]; } },
  recordbox: { text: "一条假设的客户记录。", facts: () => M.FIELDS.map(([f, k]) => [f, k]) },
  binPII: { text: "个人身份信息：能识别出某个人的数据。", facts: () => [['rule', M.LAWS.PII[1]]] },
  binPHI: { text: "受保护的健康信息：健康状况、治疗以及医疗费用支付的信息。", facts: () => [['rule', M.LAWS.PHI[1]]] },
  binPCI: { text: "支付卡信息：处理银行卡支付所需的信息。", facts: () => [['rule', M.LAWS.PCI[1]]] },
  people: { text: "主体，各被分配一个角色（假设）。", facts: () => M.PEOPLE.map(([n, r]) => [n, r]) },
  rbac: { text: "角色检查：会计人员可以使用工资软件，工程师可以使用设计文件。", facts: () => M.OBJECTS.map(([o, r]) => [o, `${r}s`]) },
  rubac: { text: `叠加其上的一条规则：无论什么角色，当地时间 ${hours} 之外都不能访问工资软件。`, facts: s => { const h = M.modelsAt(at(s, 'models')).h; return [["当地时间", M.clock(h)], ['rule', M.inHours(h) ? 'open' : 'closed']]; } },
  objs: { text: "被保护的客体。", facts: () => M.OBJECTS.map(([o, r]) => [o, `role: ${r}`]) },
  levels: { text: "由管理员分配的分级，从 Unclassified 到 Top Secret。", facts: () => M.LEVELS.map((l, i) => [i + 1, l]) },
  subject: { text: `主体，获准访问 ${M.LEVELS[M.SUBJ]} 级。`, facts: () => [["可读取", M.LEVELS.filter((l, i) => M.blp('read', M.SUBJ, i)).join(', ')], ["可写入", M.LEVELS.filter((l, i) => M.blp('write', M.SUBJ, i)).join(', ')]] },
  op: { text: "每次一个操作：信息向下流向主体（读取）或从主体向上流出（写入）。", facts: s => { const b = M.blpAt(at(s, 'blp')); return [['operation', `${b.op[0]} ${M.LEVELS[b.op[1]]}`], ['result', b.ok ? 'allowed' : 'refused']]; } },
  bits9: { text: "九个权限位：所有者、用户组和其他用户各有 r w x。每组相加得到一个八进制数字（4 + 2 + 1）。", facts: s => { const p = M.permsAt(at(s, 'perms'), false); return [['permissions', c(M.rwx(p.mode))], ['octal', M.octal(p.mode)]]; } },
  term: { text: "终端：chmod 命令，以及显示结果的 ls -l。", facts: s => { const p = M.permsAt(at(s, 'perms'), true); return [['command', c(p.cmd)], ["ls -l", c(M.rwx(p.mode))]]; } },
  plain: { text: `明文，${M.AES.len} 字节，被切分为 ${M.AES.block} 字节的分组；最后一个分组有填充。`, facts: () => M.AES.chunks.map((ch, i) => [`block ${i + 1}`, esc(ch)]) },
  aesenc: { text: "AES 加密：输入每个明文分组和密钥，输出一个密文分组。", facts: () => [['block', `${M.AES.bits} bits`], ['command', c(M.OSSL_ENC)]] },
  aesdec: { text: "用同一个密钥进行 AES 解密，得到明文。", facts: () => [['command', c(M.OSSL_DEC)]] },
  aeskey: { text: "两台机器共用的同一个密钥：对称加密。", facts: () => [["密钥长度", M.AES.keys.join(', ') + ' bits']] },
  sender: { text: "发送方用接收方的公钥加密。", facts: () => [['uses', "接收方的公钥"]] },
  receiver: { text: "接收方生成密钥对，公布公钥，保管私钥。", facts: () => [['command', c(M.OSSL_RSA[0])]] },
  eve: { text: "窃听者也可以拿到公钥。但它无法解密自己加密出来的内容。", facts: () => [["能解密", 'no']] },
  pubkey: { text: "公钥：公开发布，任何人都可以用它加密。", facts: () => [['shared', "所有人都有"]] },
  privkey: { text: "私钥：安全保存。一旦暴露，就删除这对密钥并重新生成。", facts: () => [['shared', "无人持有"]] },
  msg5: { text: "消息：用公钥锁住后即为密文。", facts: s => [['state', M.pairAt(at(s, 'pair')).open > 0.5 ? 'decrypted' : M.pairAt(at(s, 'pair')).lock > 0.5 ? 'encrypted' : 'plaintext']] },
  space: { text: "密钥空间：每个可能的密钥对应一个立方体。蓝色立方体已被猜过；红色的那个就是密钥。", facts: s => { const n = M.keysAt(at(s, 'keys')).n; return [['bits', n], ['keys', M.keyspace(n)], ["平均猜测次数", M.avgGuess(n)]]; } },
  sanin: { text: "原样键入的输入。控制字符用红色标出。", facts: s => [['input', c(M.SAN_IN[M.sanAt(at(s, 'san')).k])]] },
  sanitizer: { text: "一个验证函数：在使用输入之前，先移除可能有害的字符。", facts: () => [['removes', [...M.CONTROL, ...M.TAGS].map(c).join(' ')]] },
  sanout: { text: "应用程序实际使用的内容。", facts: s => { const k = M.sanAt(at(s, 'san')).k; return [['output', c(M.SAN_OUT[k])]]; } },
  acclog: { text: "文件共享的访问日志：记账。红色的行不在正常模式之内。", facts: () => M.ACCESS.map(r => [r[0], `${r[1]} ${r[2]} ${r[3]}`]) },
  share: { text: "文件共享（假设）。", facts: () => [['files', M.SHARE.length]] },
  honeyfile: { text: "蜜罐：它看起来很有价值，但数据是假的，所以没有人有理由打开它。", facts: s => [['alert', M.honeyAt(at(s, 'honey')).alarm > 0.5 ? `被 ${M.ACCESS[M.ALERT_AT][1]} 打开` : "暂无"]] },
  hfile: { text: "被检查的文件。", facts: () => [['before', esc(M.HFILE.before)], ['after', esc(M.HFILE.after)]] },
  hasher5: { text: "SHA-256：可重复，所以未改动的文件总是得到已记录的摘要。", facts: () => [['digest', "256 位，64 个十六进制数字"]] },
  digests: { text: "已记录的摘要和新的摘要。红色数字表示不同。", facts: () => [['recorded', c(M.H_BEFORE.slice(0, 16) + '…')], ['now', c(M.H_AFTER.slice(0, 16) + '…')], ["相同的数字", `64 份中的 ${M.H_SAME} 份`]] },
  weblog: { text: "Web 服务器的访问日志（假设）。带有攻击迹象的行会变红。", facts: () => flagged.map(([n, t]) => [`line ${n}`, t]) },
  scanner: { text: "检查：对每一行测试每种攻击的迹象。", facts: () => M.INDICATORS.map(([nm, , w]) => [nm, esc(w)]) },
};
