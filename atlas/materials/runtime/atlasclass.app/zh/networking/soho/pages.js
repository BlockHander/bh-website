// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every fact from the AP Networking framework, Unit 2.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const P0 = M.PING_STATS[0], P1 = M.PING_STATS[1], [cA, cB, cC] = M.CLASSES;
const S = M.sohoById, wired = M.SOHO_LINKS.filter(l => l[2] === 'wired').length, wless = M.SOHO_LINKS.filter(l => l[2] === 'wireless').length;
const hexTable = tbl(['step', 'divide', 'quotient', 'remainder', "十六进制数字"], M.HEX_STEPS.map(([n, q, r], i) => [i + 1, `${n} ÷ 16`, q, r, M.hex(r)]));
const camTable = tbl(['device', "MAC 地址", 'port'], M.CAM.map(([d, m, p]) => [d, m, p]));
const classTable = tbl(['class', "网络 ID", "默认掩码", "主机地址数"], M.CLASSES.map(c => [c.cls, c.net > 1 ? `${c.net} octets` : "1 个八位组", c.mask, `${M.comma(c.hosts)}(约 ${c.cls === 'A' ? "17 百万" : c.cls === 'B' ? '65,000' : '254'})`]));
const kindTable = tbl(['kind', 'range', "用于"], [
  ...M.PRIVATE.map(([c, a, b]) => [`私有地址,${c} 类`, `${a}–${b}`, "仅在局域网内使用"]),
  ['APIPA', `${M.APIPA[0]}–${M.APIPA[1]}`, "没有 DHCP 服务器应答"],
  ['loopback', M.LOOPBACK, "设备自身,用于测试"],
  ['public', "其余正在使用的地址", "可从互联网访问"]]);
const mediaTable = tbl(['medium', 'cost', 'installation', 'speed', 'interference'], M.MEDIA.filter(m => m.id !== 'stp').map(m => [m.id === 'utp' ? "双绞线(UTP 或 STP)" : m.name, m.cost, m.install, m.speed, m.id === 'utp' ? "电磁干扰强的地方用 STP;大多数安装用 UTP" : m.emi]));
const ruleTable = tbl(['#', 'action', 'direction', 'protocol', 'port', 'for'], M.RULES.map((r, i) => [i + 1, ...r]));
const ipv4Table = tbl(['octet', 'bits', 'decimal'], M.IPV4_BITS.split('.').map((b, i) => [i + 1, b, M.fromBits(b)]));
const gwParts = M.GATEWAY_PARTS;

export const PAGES = [
  {
    kicker: "第 2 章", title: "管理我们共享的连接", sub: "家庭或小型办公网络",
    body: `
      <p class="lede">一条互联网连接,由家庭或小型办公室里的所有设备共享:这就是 <b>SOHO</b>(小型办公室/家庭办公室)网络。</p>
      <p>图中(假设数据),无线网关从 ISP 引入互联网并共享出去。交换机连接有线设备;${wless} 台设备无线接入。手机加载网页的同时,台式电脑在打印,笔记本电脑在把文件保存到网络存储,这一切同时发生在一个网络上。</p>
      <p>共享的设备多了,可能出错的地方也多了,需要规划的事情也多了:哪个地址属于谁、用哪条线缆或连接、要保护什么。</p>
      <p>这是 AP Networking 四个单元中的第 2 单元。第 1 单元管理一台设备的连接;本单元管理一个共享的网络:排查它的故障(2.1)、记录它及其地址(2.2)、升级它(2.3)、添加媒体服务器等功能并检查 AI 的建议(2.4),以及保护它的安全(2.5、2.6)。第 3 单元继续讲连接多得多的网络。</p>
`,
    cam: { target: [ST.soho - 0.4, 0.2, -0.8], az: -6, el: 40, dist: 40 }, lit: 'flows', look: { doc: 0 }, scene: 'soho',
    fig: "一个 SOHO 网络",
  },
  {
    kicker: '2.1', title: "常见修复办法与指示灯", sub: "排查我的 SOHO 网络故障",
    body: `
      <p class="lede">网络很慢或没有连接,是 SOHO 网络中的常见问题。它的任何一台设备和任何一处物理连接都可能是根源。</p>
      <p>许多问题可以用<b>常见的办法</b>解决:重启网络路由器或无线接入点;<b>重新插紧</b>(拔下再插上)松动或脱落的线缆;更换损坏的线缆或接头。如果这样还不能恢复,就继续收集诊断信息来排查。</p>
      <p>硬件故障或断开连接,会在路由器、交换机或接入点的<b>指示灯</b>上体现出来。要读懂它们,请查看设备的说明书或标签;通常是这样:</p>
      ${tbl(['light', "可能表示"], [["绿灯常亮或闪烁", "运行正常"], ["红色或橙色", "硬件问题或连接故障"], ['unlit', "端口或网线有故障,或网线被拔掉"]])}
      <p>如果指示灯是红色、橙色或不亮,就试试<b>换一根以太网线</b>,或者把线插到<b>另一个端口</b>。图中(蓝色代表绿灯),端口 ${M.LIGHTS.events[0].port + 1} 变红,换用 ${M.LIGHTS.events[0].fixWith} 后恢复;端口 ${M.LIGHTS.events[1].port + 1} 熄灭,通过 ${M.LIGHTS.events[1].fixWith} 恢复。</p>
`,
    cam: { target: [ST.lights + 0.4, 0.6, 0.6], az: -6, el: 30, dist: 36 }, lit: 'leds', look: {}, scene: 'lights',
    fig: "读懂交换机上的指示灯",
  },
  {
    kicker: '2.1', title: "用 ping 测试", sub: "响应时间与丢包",
    body: `
      <p class="lede">网络拥塞或硬件故障会让应用、网站和服务变慢或无法访问。命令行工具 <b>ping</b> 可以检查连通性和响应时间。</p>
      <p><code>ping ${M.PING.host}</code> 测试对外的连通性:它向谷歌的一台公共服务器发送请求,并为每个回复计时。</p>
      <p><b>响应时间超过 ${M.PING.slow} ms</b> 或<b>丢包</b>,可能表示拥塞或硬件问题。<b>没有响应,或丢包率 100%</b>,可能表示本地断开连接或出现故障。</p>
      <p>图中(时间为假设数据),通过 ${M.PING.runs[0].how} 连接的笔记本电脑收到 ${P0.received} / ${P0.sent} 个回复,丢包率 ${P0.loss}%,平均 ${P0.avg} ms:原因是拥塞或信号弱。</p>
      <p>如果响应时间超过 ${M.PING.slow} ms,或丢包率高于 1–2%,可以试试<b>用有线连接代替无线</b>、<b>暂停大型下载</b>,或<b>把设备移近接入点</b>。用以太网线接上之后,同一台笔记本电脑收到 ${P1.received} / ${P1.sent} 个回复,平均 ${P1.avg} ms。</p>
`,
    cam: { target: [ST.ping - 0.6, 1.4, 0.2], az: -4, el: 22, dist: 44 }, lit: 'echo', look: {}, scene: 'ping',
    fig: "ping 8.8.8.8,无线与有线",
  },
  {
    kicker: '2.1', title: "检查 IP 配置", sub: "APIPA 地址与环回地址",
    body: `
      <p class="lede">IP 配置不正确,会让设备无法通信。用 <b>ipconfig</b>(Windows)或 <b>ifconfig</b>(Linux)来检查。</p>
      <p>范围在 <b>${M.APIPA[0]}–${M.APIPA[1]}</b> 的地址是 <b>APIPA</b>(自动专用 IP 寻址)地址:说明在给设备分配地址时出了问题。修复办法是断开网络后重新连接,或者释放并更新地址:先 <code>ipconfig /release</code>,再 <code>ipconfig /renew</code>。</p>
      <p>图中(假设数据),笔记本电脑显示 ${M.IPC.apipa}。释放并更新之后,路由器上的 DHCP 服务器给它分配 ${M.IPC.ip},掩码 ${M.IPC.mask},网关 ${M.IPC.gw}。</p>
      <p>只有<b>环回</b>地址 ${M.LOOPBACK} 表示设备可能没有连接到任何网络:它只能把数据发给自己。确认它的 Wi-Fi 和网络适配器已启用,然后重启它。</p>
      <p>接着<b>验证</b>:设备能访问互联网或网络资源(共享驱动器、打印机、服务器),网站和服务加载没有延迟。如果不能,就收集新的诊断信息,尝试进一步的解决方案。</p>
`,
    cam: { target: [ST.ipcfg + 0.6, 1.4, 0.2], az: -4, el: 20, dist: 36 }, lit: 'ipccli', look: {}, scene: 'ipcfg',
    fig: "ipconfig, /release, /renew",
  },
  {
    kicker: '2.2', title: "节点、主机和 MAC 地址", sub: "记录我的网络",
    body: `
      <p class="lede"><b>节点</b>是连接到网络的任何设备。<b>主机</b>是发送或接收数据的节点,例如计算机或打印机;主机常被称为<b>终端设备</b>。交换机、路由器和接入点是节点,但不是主机。</p>
      <p>设备要连接网络,需要一块<b>网络接口卡</b>(NIC)。每块 NIC 都有一个 <b>MAC</b>(媒体访问控制)地址,也叫物理地址或硬件地址。它固化在 NIC 中,设备换到另一个网络时也保持不变。</p>
      <p>MAC 地址是一个 <b>${M.MAC_BITS} 位</b>的标识符,写成 ${M.HEX_DIGITS} 个十六进制数字。前一半是 <b>OUI</b>(组织唯一标识符),标明制造商(图中的蓝色);后一半标明设备(红色)。同一个地址的三种格式:</p>
      ${tbl(['format', 'example'], M.MAC_FORMATS.map((f, i) => [["无分隔符", 'colons', 'hyphens'][i], f]))}
      <p><b>十六进制</b>是 16 进制,数字为 0–9 和 A–F。一个十六进制数字代表 4 位,所以比二进制紧凑得多。从十进制转换时,除以 16,把余数记作一个十六进制数字,再把商继续除以 16,直到商为 0;然后从后往前读出这些数字。${M.HEX.n} 是 ${M.HEX_OUT}:</p>
      ${hexTable}
`,
    cam: { target: [ST.mac + 0.2, 1.0, 0.2], az: -4, el: 26, dist: 30 }, lit: 'oui', look: {}, scene: 'mac',
    fig: "一块 NIC 及其 MAC 地址",
  },
  {
    kicker: '2.2', title: "CAM 表", sub: "交换机如何找到设备",
    body: `
      <p class="lede">交换机把与它物理相连的设备的 MAC 地址,存放在它的<b>内容寻址存储器</b>(CAM)表中。</p>
      <p>这张表记录了每个 MAC 地址在哪个端口,所以交换机只把数据发到目标设备所在的端口,而不是向所有端口广播。课程框架中的例子:</p>
      ${camTable}
      <p>设备 A 向设备 B 发送数据时,交换机查找 B 的 MAC 地址,只把数据转发到端口 ${M.CAM[1][2]}。设备 C 永远看不到这些数据。图中 A 发给 B,然后 C 发给 A,每次表中都有一行亮起。</p>
`,
    cam: { target: [ST.cam + 0.6, 0.8, 0.4], az: -4, el: 32, dist: 32 }, lit: 'camtable', look: {}, scene: 'cam',
    fig: "一台交换机及其 CAM 表",
  },
  {
    kicker: '2.2', title: "IPv4 地址", sub: "32 位,分成四个八位组",
    body: `
      <p class="lede"><b>IP</b>(网际协议)地址是<b>逻辑</b>地址,分配给特定网络上的设备。设备换到另一个网络时,它的 IP 地址通常会变,MAC 地址则不会变。</p>
      <p><b>IPv4</b> 地址是一个 32 位的数,分成四段、每段 8 位,称为<b>八位组</b>。它用<b>点分十进制</b>书写:每个八位组写成 0 到 255 的十进制数,用句点隔开。</p>
      <p>要转换一个八位组,把它为 1 的各位的位权(128、64、32、16、8、4、2、1)加起来。课程框架中的例子,${M.IPV4_BITS},就是 ${M.IPV4}:</p>
      ${ipv4Table}
      <p>IPv4 地址有两部分:<b>网络 ID</b>,本地网络上的所有设备共用;以及<b>主机 ID</b>,用来标识网络上的每台设备。</p>
`,
    cam: { target: [ST.ipv4, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'bits', look: {}, scene: 'ipv4',
    fig: "从二进制位到点分十进制",
  },
  {
    kicker: '2.2', title: "地址类别与子网掩码", sub: "网络位与主机位",
    body: `
      <p class="lede">IPv4 地址的网络 ID 可以占 1–3 个八位组,取决于网络的<b>类别</b>。主机 ID 的大小决定网络能容纳多少台主机。</p>
      <p><b>分类编址</b>把 IPv4 地址空间分成五类。D 类和 E 类留作其他用途(组播和实验用途)。</p>
      ${classTable}
      <p>每个 IPv4 地址都配有一个<b>子网掩码</b>,标出网络位(掩码中的 1)和主机位(掩码中的 0)。掩码为 255.255.0.0 时,前两个八位组是网络位,后两个是主机位;掩码为 255.255.255.0 时,只有第四个八位组用于主机地址。</p>
      <p><i>h</i> 位的主机 ID 可给出 2<sup><i>h</i></sup> − 2 个主机地址:全 0 表示网络本身,全 1 是它的广播地址。C 类:2<sup>${cC.hostBits}</sup> − 2 = ${cC.hosts}。B 类:2<sup>${cB.hostBits}</sup> − 2 = ${M.comma(cB.hosts)}。A 类:2<sup>${cA.hostBits}</sup> − 2 = ${M.comma(cA.hosts)}。按第一个八位组看,A 类地址以 ${cA.first.join('–')} 开头,B 类以 ${cB.first.join('–')} 开头,C 类以 ${cC.first.join('–')} 开头。</p>
`,
    cam: { target: [ST.mask, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'maskblocks', look: {}, scene: 'mask',
    fig: "地址与它的掩码",
  },
  {
    kicker: '2.2', title: "公有、私有、APIPA 和环回", sub: "IPv4 地址的类型",
    body: `
      <p class="lede"><b>公有</b>地址是唯一的,由 ISP 分配。它标识一台可以直接从互联网访问的设备,用于在互联网上以及与其他网络通信。</p>
      <p><b>私有</b>地址只在局域网(LAN)内使用:互联网上的路由器会丢弃发往私有 IP 地址的任何数据。这增加了一层安全性,因为使用私有地址的设备无法从外部直接访问。</p>
      ${kindTable}
      <p>当 <b>DHCP</b>(动态主机配置协议)服务器(它自动完成 IP 的分配和配置)不可用或配置错误时,<b>APIPA</b> 会自动给主机分配地址。<b>环回</b>地址让设备把数据发给自己,用于测试;${M.LOOPBACK} 就是本机。</p>
      <p>图中(地址为假设数据),笔记本电脑的请求通过路由器的公有地址 ${M.KINDS.pub} 发出;从互联网发往私有地址 ${M.KINDS.stray} 的数据被丢弃;笔记本电脑 ping ${M.LOOPBACK},数据永远不会离开它。</p>
`,
    cam: { target: [ST.kinds + 0.2, 0.6, 0.2], az: -4, el: 34, dist: 38 }, lit: 'edge', look: {}, scene: 'kinds',
    fig: "内部私有,外部公有",
  },
  {
    kicker: '2.2', title: "ARP", sub: "从 IP 地址到 MAC 地址",
    body: `
      <p class="lede"><b>地址解析协议</b>(ARP)把设备的 IP 地址映射到它的 MAC 地址,使数据能送达正确的设备。</p>
      <p>要向同一本地网络上的另一台设备发送数据,设备必须知道对方的 MAC 地址。它向网络上的所有设备发送一个 <b>ARP 请求</b>,请求中带着它已知的目标 IP 地址。</p>
      <p>只有拥有该 IP 地址的设备才会应答,它发回包含自己 MAC 地址的 <b>ARP 回复</b>。</p>
      <p>图中(地址为假设数据),笔记本电脑 ${M.ARP.from[1]} 问所有设备:“谁有 ${M.ARP.target[1]}?”打印机回答:“${M.ARP.target[1]} 位于 ${M.ARP.target[2]}”,只发给笔记本电脑。台式电脑和 NAS 忽略这个请求。</p>
`,
    cam: { target: [ST.arp, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'arpreq', look: {}, scene: 'arp',
    fig: "一次 ARP 请求和回复",
  },
  {
    kicker: '2.2', title: "记录一个 SOHO 网络", sub: "设备、地址和连接",
    body: `
      <p class="lede"><b>网络拓扑图</b>在网络建成之前用于规划,建成之后用于记录。它画出路由器、交换机、接入点、服务器和终端设备,用<b>实线表示有线</b>连接、<b>虚线表示无线</b>连接,并标出每台设备的 MAC 地址和 IP 地址,以帮助排查故障和扩容。</p>
      <p>SOHO 网络在单个局域网上为少数用户服务。它通常包括路由器、交换机、接入点、终端设备、防火墙和布线:</p>
      ${tbl(['device', 'role'], [['router', "在本地网络与其他网络之间引导数据;常与调制解调器合为一体,通过 ISP 接入互联网"], ['switch', "连接有线设备,并管理局域网内的流量"], ["无线接入点(WAP)", "通过连接路由器或交换机提供无线连接"], ["无线网关", `把${gwParts.slice(0, 3).join(', ')}和${gwParts[3].replace('wireless access point', 'WAP')}合为一体的单台设备`], ['endpoints', "笔记本电脑、PC、打印机、NAS、服务器、3D 打印机、VoIP 电话、IoT 设备、手机"]])}
      <p><b>双绞线</b>(以太网)线缆是内部有线连接中最常见的。<b>同轴</b>电缆和<b>光纤</b>电缆则常被 ISP 用来从外部接入 SOHO 路由器。</p>
      <p>图中的拓扑:${wired} 条有线链路、${wless} 条无线链路,以及一条来自 ISP 的同轴线路。点击网关,可以把它拆成 ${gwParts.length} 个部分。</p>
`,
    cam: { target: [ST.soho, 0.2, -0.8], az: -4, el: 52, dist: 46 }, lit: 'gateway', look: { doc: 1 }, scene: 'soho',
    fig: "网络拓扑图",
  },
  {
    kicker: '2.3', title: "选择终端设备", sub: "升级我的网络",
    body: `
      <p class="lede">该添加哪种终端设备,取决于用户要做什么。</p>
      ${tbl(['endpoint', 'examples', "最适合"], [['computers', "台式电脑、笔记本电脑、服务器", "需要高度交互性、多任务处理或强大处理能力的任务:内容创作、软件开发、数据分析"], ["IoT 设备", "温控器、家用电器、智能电视、安防系统、健身手环、医疗监测仪", "自动执行任务、监测环境、播放流媒体、远程控制"], ["移动设备", "智能手机、平板电脑、掌上游戏设备", "灵活的随时随地通信、快速录入数据、移动访问应用"], ['specialized', "打印机和扫描仪、VoIP 电话、销售点(POS)终端", "文档;通过互联网的语音通话;交易和库存"]])}
      <p><b>物联网</b>(IoT)设备是能连接其他设备和互联网的日常物品。移动设备是通过无线方式连接的小巧轻便的终端设备。</p>
      <p>视频剪辑师需要计算机;商店需要 POS 终端;想在人到家之前就把暖气打开的家庭,需要智能温控器。</p>
`,
    cam: { target: [ST.endpoints, 0.6, 0.2], az: -4, el: 32, dist: 34 }, lit: 'ep0', look: {}, scene: 'endpoints',
    fig: "四种终端设备",
  },
  {
    kicker: '2.3', title: "传输介质", sub: "线缆或无线",
    body: `
      <p class="lede">为局域网选择介质,要权衡设备所在位置、性能需求、受干扰的敏感程度、安装难易程度和成本。最好的选择是在性能、可靠性和用户预算之间取得平衡。</p>
      ${mediaTable}
      <p><b>双绞线</b>分为<b>非屏蔽</b>(UTP)和<b>屏蔽</b>(STP)两种,屏蔽的抗干扰能力更好。它适合需要比无线更快、更稳定连接的设备:台式电脑、打印机、NAS。在电磁干扰(EMI)较强的地方,如暖通空调设备、荧光灯或其他发射无线电信号的电子设备附近,要用 STP。</p>
      <p><b>无线</b>适合需要移动的设备:手机、平板电脑、笔记本电脑、IoT 设备。<b>同轴</b>适合已经使用同轴接头的网络,常见于使用有线电视宽带的老建筑。<b>光纤</b>用于超高带宽、完全抗电磁干扰或追求最高稳定性的场合;SOHO 局域网内部很少使用。</p>
      <p>图中,每种介质都让一个脉冲经过一盏荧光灯:噪声在无线和 UTP 上最强,在 STP 和同轴上较弱,在光纤上则没有。</p>
`,
    cam: { target: [ST.media + 0.4, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'fiber', look: {}, scene: 'media',
    fig: "五种介质经过一个电磁干扰源",
  },
  {
    kicker: '2.3', title: "动态编址或静态编址", sub: "DHCP,或永不改变的地址",
    body: `
      <p class="lede"><b>动态</b> IP 地址是自动分配的,设备重新连接时或过了一定时间后可能会变。<b>静态</b> IP 地址则保持不变。</p>
      <p>动态编址适合需要灵活性、需要高效利用地址空间的网络。<b>DHCP</b> 自动完成分配和配置,只给当前已连接的设备分配地址。</p>
      <p>图中(假设数据),路由器分发的地址从 ${M.POOL.net}.${M.POOL.first} 到 ${M.POOL.net}.${M.POOL.last},共 ${M.POOL.size} 个。一台笔记本电脑、几部手机和一台访客平板电脑进进出出;每台都取最小的空闲地址,一台释放的地址会被下一台重用。</p>
      <p>静态编址用于需要固定地址的设备:服务器、打印机、远程服务、安防系统。这里的 ${M.STATIC.map(s => (s[0] === 'NAS' ? s[0] : s[0].toLowerCase())).join(', ').replace(/, ([^,]*)$/, ' and $1')} 保留 ${M.STATIC.map(s => s[1].split('.').pop()).join(', ').replace(/, ([^,]*)$/, ' and $1')},在地址池之外。动态编址适合移动或临时的设备:平板电脑、笔记本电脑、访客。</p>
      <p>在管理支持很少的情况下,动态编址更容易,所以在家庭和小型办公室中很常见。静态编址能做到精确控制,但需要手动设置并仔细记录,以避免 IP 地址冲突。</p>
`,
    cam: { target: [ST.dhcp + 0.4, 0.6, 0.2], az: -4, el: 34, dist: 36 }, lit: 'dyn', look: {}, scene: 'dhcp',
    fig: "一个 DHCP 地址池和三个静态地址",
  },
  {
    kicker: '2.4', title: "检查 AI 的建议", sub: "我的网络上的高级功能",
    body: `
      <p class="lede">AI 工具可以为 SOHO 网络提出设计、配置或修复建议。好的提示词会给出细节:用户数量、设备类型、互联网的用途和预算。含糊的提示词可能得到不切实际或过于复杂的建议。</p>
      <p>AI 的建议可能包含不现实的设备、过于复杂的方案和不正确的 IP 编址方案。有些在技术上准确,却不适合当前的网络。</p>
      <p>判断一条建议,要看它能否满足<b>性能</b>、<b>易于设置</b>、<b>无线覆盖</b>和<b>性价比</b>的需求。它应当保持小型办公室或家庭所期望的简单性,并且切合实际、安全、对用户友好。</p>
      <p>图中(假设数据),提示词是 ${M.AI.prompt.users} 个用户、${M.AI.prompt.devices}、$${M.AI.prompt.budget} 的预算。AI 建议了一台 48 端口的可管理交换机、三个吸顶式接入点、一台防火墙设备和一台机架式服务器:$${M.comma(M.AI.costS)},使用 ${M.AI.badNet},而它不是私有地址范围。一个无线网关加一台小型交换机,$${M.AI.costF},就能满足全部需求。</p>
`,
    cam: { target: [ST.ai, 1.0, 0.2], az: -4, el: 26, dist: 42 }, lit: 'aisug', look: {}, scene: 'ai',
    fig: "AI 的设计与需求对照",
  },
  {
    kicker: '2.4', title: "媒体服务器", sub: "本地文件、游戏和流媒体",
    body: `
      <p class="lede"><b>媒体服务器</b>是网络上的一台设备,它向其他设备推送流媒体内容、存储共享文件并托管多人游戏。本地媒体服务器比云服务或订阅服务更可控、访问更快、更保护隐私,而且往往更省钱。</p>
      <p>设置一台媒体服务器:</p>
      <ol>
        <li><b>选择一台主机设备</b>:计算机、游戏机或 NAS,要有足够的处理能力、存储空间和内存来响应其他设备的请求。把它接入网络;为了速度和可靠性,推荐使用有线连接。</li>
        <li><b>安装或启用文件共享软件</b>:用于流媒体播放、游戏托管或文件共享。</li>
        <li><b>把文件存放在主机上</b>,放进服务器软件共享的、有条理的文件夹里。</li>
        <li><b>给它设一个静态 IP 地址或主机名</b>,这样其他设备总能找到它。</li>
        <li><b>验证</b>:从另一台设备连接,打开共享的文件、媒体或游戏。</li>
      </ol>
      <p>图中(假设数据),位于 ${M.SERVER.ip} 的有线 NAS 共享 ${M.SERVER.folders.length} 个文件夹;电视播放一部电影,笔记本电脑打开一份文档,游戏机加入一局游戏。</p>
`,
    cam: { target: [ST.server + 0.2, 0.8, 0.2], az: -4, el: 32, dist: 34 }, lit: 'nasbox', look: {}, scene: 'server',
    fig: "作为媒体服务器的 NAS",
  },
  {
    kicker: '2.5', title: "安全漏洞", sub: "找出安全需求",
    body: `
      <p class="lede">没有适当安全控制措施的 SOHO 网络,面临<b>未经授权的访问</b>、<b>敏感数据暴露或丢失</b>以及<b>服务中断</b>(如互联网、文件共享或打印)的风险。弱密码、默认配置和无人监控的设备都会增加风险。</p>
      <p>路由器和接入点如果一直使用<b>默认</b>的用户名、密码或设置,而这些人尽皆知或很容易猜到,攻击者就能进来修改网络配置或禁用其安全控制措施。</p>
      <p>没有更新或没有加固的设备、<b>固件过时</b>的设备,或存在已知漏洞的<b>不可信设备</b>,可能导致数据丢失、设备被攻破或感染恶意软件。</p>
      <p>攻击者一旦进入,就可以<b>横向移动</b>到其他系统和设备,往往是通过不安全的 IoT 设备,或凭据薄弱、无人监控的陌生访客设备。图中,攻击者进入一台仍使用 ${M.LATERAL.weak} 的智能摄像头,再从那里移动到笔记本电脑,然后是 NAS:只有一个网络,毫无阻碍。</p>
`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'attack', look: { ctl: 0 }, scene: 'lateral',
    fig: "从摄像头出发的横向移动",
  },
  {
    kicker: '2.5', title: "安全控制措施", sub: "缓解这些漏洞",
    body: `
      <p class="lede">要选择一项控制措施,先要找出漏洞,以及它可能如何影响数据、设备或服务。SOHO 的漏洞往往来自错误配置、过时软件或不安全的设备。</p>
      ${tbl(['vulnerability', 'controls'], [["路由器和接入点的默认配置", "更改默认登录凭据;启用 WPA2 或 WPA3 无线加密;禁用 WPS"], ['firmware', "定期安装固件更新,以获得安全补丁;如果可用,启用自动更新"], ["IoT 设备", "更改它们的默认凭据;定期给固件和软件打补丁;把它们隔离在与关键设备和数据分开的网段中,以限制横向移动"], ["未知设备", "与主网络分开的访客网络:访客可以上网,内部设备和数据仍然保持隔离"]])}
      <p>图中,同样的攻击遇到了这些控制措施:IoT 设备在它们自己的网段上,访客在他们自己的网络上。即使从摄像头出发,攻击者也只能到达该网段的边缘;如果改掉了摄像头的默认密码,他根本就进不来。</p>
`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'segwall', look: { ctl: 1 }, scene: 'lateral',
    fig: "同一个网络,经过分段",
  },
  {
    kicker: '2.6', title: "防火墙与分段", sub: "落实防御",
    body: `
      <p class="lede"><b>防火墙</b>和<b>网络分段</b>是技术性控制措施,通过限制流量在网络中的流向来限制未经授权的访问。</p>
      <p>两者结合,可以创建安全<b>区域</b>,例如把访客流量与内部系统分开,这有助于阻止恶意软件或攻击者横向移动。</p>
      <p>防火墙通过应用评估 IP 地址、端口和协议的<b>规则</b>,限制允许进出网络的流量。允许的流量越少,数据暴露的风险越小。防火墙把数据包从上往下与它的规则对比,第一条匹配的规则起决定作用;最后一条规则拒绝其余一切。图中的规则(假设数据):</p>
      ${ruleTable}
      <p><b>分段</b>把网络划分成较小的网段:它隔离敏感的或高风险的设备和数据,减少不必要的流量,并创建不同的安全区域。</p>
`,
    cam: { target: [ST.firewall + 0.6, 0.8, 0.2], az: -4, el: 30, dist: 36 }, lit: 'fwrules', look: {}, scene: 'firewall',
    fig: "防火墙应用它的规则",
  },
  {
    kicker: '2.6', title: "给设备分组", sub: "为性能和安全而分段",
    body: `
      <p class="lede">分段是按共同的角色、安全风险等级或性能需求把设备分入不同区域。要权衡每台设备的功能、安全风险和性能要求。</p>
      ${tbl(["分组依据", 'to', "例如"], [['role', "简化故障排除和扩容", "安防摄像头系统;媒体设备(游戏机、流媒体服务器);家庭设备(笔记本电脑、平板电脑、手机)"], ["风险等级", "隔离有漏洞或不可信的设备,使威胁无法扩散", "需要高安全性的办公电脑和服务器;IoT 设备(温控器、音箱、智能电视),它们往往有漏洞;位于单独无线网段的访客设备"], ["性能需求", "优先处理高带宽或低延迟的流量", "用于在线游戏的游戏机和电脑;用于流媒体的媒体服务器;用于远程视频剪辑或渲染的设备"], ["用户类型", "减少不必要的流量,简化访问控制", "销售、会计等办公部门;教师、学生和技术人员"]])}
      <p>图中把同样的 ${M.ZDEV.length} 台设备(假设数据)${M.GROUPINGS.map(g => `by ${g.by}`).join(', then ')}分组。在不同方案下,一台设备可以属于不同的区域:智能电视按角色是媒体设备,按风险是常有漏洞的 IoT 设备,按性能是流媒体设备。</p>
`,
    cam: { target: [ST.zones, 0.4, 0.4], az: -4, el: 40, dist: 44 }, lit: 'zpads', look: {}, scene: 'zones',
    fig: "同样的设备,三种分组方式",
  },
];

const at = (s, k) => M.T(s, k);
const ledWord = { steady: "常亮(绿色)", flash: "闪烁(绿色)", red: 'red', off: 'unlit' };
export const PLATES = {
  net: { text: "一个 SOHO 网络:一个局域网,供少数用户使用,经由一条通往 ISP 的连接。", facts: () => [['endpoints', M.ENDPOINTS0.length], ["有线链路", wired], ["无线链路", wless]] },
  gateway: { text: `无线网关:把${gwParts.join(', ').replace(/, ([^,]*)$/, ' and $1')}合为一体的单台设备。`, facts: () => [["IP 地址", S('gw').ip], ["MAC 地址", S('gw').mac]] },
  flows: { text: "同时共用网络的流量:手机上网、一个打印任务、一个保存到 NAS 的文件。", facts: () => M.FLOWS.map(f => [S(f[0]).name, `to ${S(f[f.length - 1]).name}`]) },
  sw4: { text: "交换机:它连接有线设备,并管理局域网内的流量。每个端口都有一盏指示灯。", facts: () => [['ports', M.LIGHTS.ports]] },
  leds: { text: "指示灯:绿灯常亮或闪烁为正常;红色或橙色可能是硬件问题或连接故障;不亮可能是端口或网线有故障,或网线被拔掉。", facts: s => { const t = at(s, 'lights'); return Array.from({ length: M.LIGHTS.ports }, (_, p) => [`port ${p + 1}`, ledWord[M.ledAt(p, t)]]); } },
  cables: { text: "通往四台电脑的以太网线。常见的修复办法:重新插紧松动的线缆,更换损坏的线缆,试另一个端口。", facts: () => M.LIGHTS.events.map(e => [`port ${e.port + 1}`, e.fixWith]) },
  pinger: { text: "笔记本电脑、接入点,以及它与互联网之间的网关。", facts: s => [['connection', M.PING.runs[M.pingAt(at(s, 'ping')).r].how]] },
  echo: { text: `每个回显请求发往 ${M.PING.host},它的回复再传回来;往返过程会被计时。在规定时间内没有回复的请求视为丢失。`, facts: s => { const p = M.pingAt(at(s, 'ping')), st = M.PING_STATS[p.r]; return [['average', `${st.avg} ms`], ['loss', `${st.loss}%`], ['verdict', st.avg > M.PING.slow || st.loss > M.PING.lossOk ? "拥塞或硬件问题" : 'healthy']]; } },
  pingcli: { text: "命令提示符:每个请求的回复,然后是统计信息。", facts: s => { const st = M.PING_STATS[M.pingAt(at(s, 'ping')).r]; return [['sent', st.sent], ['received', st.received], ['lost', `${st.lost} (${st.loss}%)`]]; } },
  ipclaptop: { text: "一台没有正确地址的笔记本电脑:它没能连上 DHCP 服务器。", facts: s => [['address', M.ipcAt(at(s, 'ipcfg')).k >= 3 ? M.IPC.ip : M.IPC.apipa]] },
  dhcpsrv: { text: "路由器的 DHCP 服务器,自动完成 IP 的分配和配置。", facts: () => [['gives', `${M.IPC.ip} / ${M.IPC.mask}`], ['gateway', M.IPC.gw]] },
  ipccli: { text: "ipconfig 显示 IP 配置。169.254.x.x 范围内的地址是 APIPA:没有分配到地址。/release 和 /renew 会再次向 DHCP 请求。", facts: s => { const k = M.ipcAt(at(s, 'ipcfg')).k; return [['command', ['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][k]], ['address', k >= 3 ? M.IPC.ip : k >= 1 ? 'none' : M.IPC.apipa]]; } },
  lease: { text: "DHCP 服务器的应答:一个地址、一个子网掩码和一个默认网关。", facts: () => [["IPv4 地址", M.IPC.ip], ["子网掩码", M.IPC.mask], ["默认网关", M.IPC.gw]] },
  nic: { text: "网络接口卡:设备连接网络所需的部件。它的 MAC 地址固化在卡上。", facts: () => [["MAC 地址", M.MAC], ['bits', M.MAC_BITS]] },
  oui: { text: "前一半:组织唯一标识符,标识制造商。", facts: () => [['OUI', M.MAC_BYTES.slice(0, 3).join(':')], ['bits', M.MAC_BITS / 2]] },
  devid: { text: "后一半:标识具体的设备。", facts: s => { const k = M.macAt(at(s, 'mac')).k, b = M.MAC_BYTES[k]; return [["设备部分", M.MAC_BYTES.slice(3).join(':')], [`byte ${b}`, `${parseInt(b, 16)} = ${M.toBits(parseInt(b, 16))}`]]; } },
  camsw: { text: "交换机:它学习哪个 MAC 地址在哪个端口,并只把数据转发到那里。", facts: () => [["已用端口", M.CAM.length]] },
  camhosts: { text: "三台设备,各接在自己的端口上,各有自己的 MAC 地址。", facts: () => M.CAM.map(([d, m]) => [d, m]) },
  frame: { text: "从一台设备发往另一台设备的数据。交换机读取目的 MAC 地址。", facts: s => { const c = M.camAt(at(s, 'cam')); return [['from', c.from], ['to', c.to], ["从端口出去", M.CAM.find(r => r[0] === c.to)[2]]]; } },
  camtable: { text: "CAM 表(内容寻址存储器):MAC 地址对应端口。", facts: s => { const c = M.camAt(at(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return [["已查到", r[1]], ['port', r[2]]]; } },
  bits: { text: "IPv4 地址:32 位,分成四个 8 位的八位组。", facts: s => { const k = M.ipv4At(at(s, 'ipv4')).k, b = M.IPV4_BITS.split('.')[k]; return [[`octet ${k + 1}`, b], ['decimal', M.fromBits(b)]]; } },
  octetbox: { text: "每个八位组写成 0 到 255 的十进制数,四个之间用句点隔开。", facts: () => [["点分十进制", M.IPV4]] },
  ipblocks: { text: "逐个八位组看这个地址。", facts: s => { const [ip, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k]; return [['address', ip], ["网络 ID", M.networkId(ip, mk)]]; } },
  maskblocks: { text: "子网掩码:为 255 的八位组是网络位,为 0 的八位组是主机位。", facts: s => { const [, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return [['mask', mk], ['class', c.cls], ["主机地址数", M.comma(c.hosts)]]; } },
  lanpad: { text: "局域网:其中的设备使用私有地址,外部无法直接访问。", facts: () => [['laptop', M.KINDS.lan]] },
  edge: { text: "路由器:ISP 分配给它的公有地址,是互联网看到的那一个。", facts: () => [["公有地址", M.KINDS.pub]] },
  inet: { text: "互联网,其路由器会丢弃发往私有 IP 地址的任何数据。", facts: () => [["Web 服务器", M.KINDS.web]] },
  kpk: { text: "三次行程:出去到网络上、从互联网进来发往私有地址,以及发往环回地址。", facts: s => { const k = M.kindsAt(at(s, 'kinds')).k; return [['now', ["通过公有地址出去", "被丢弃:目的地是私有地址", `${M.LOOPBACK}:笔记本电脑本身`][k]]]; } },
  arplan: { text: "一个本地网络:一台交换机和四台设备。", facts: () => [['devices', M.ARP.hosts.length + 1]] },
  arpreq: { text: "ARP 请求,发给每台设备:“谁有这个 IP 地址?”", facts: () => [["询问", M.ARP.target[1]], ['from', M.ARP.from[1]]] },
  arprep: { text: "ARP 回复,来自拥有该 IP 地址的那一台设备:它的 MAC 地址。", facts: () => [[M.ARP.target[1], M.ARP.target[2]]] },
  ...Object.fromEntries(M.ENDPOINTS.map((g, i) => [`ep${i}`, { text: `${g.group[0].toUpperCase()}${g.group.slice(1)}:最适合${g.ideal}。`, facts: () => g.kinds.map(([, n], j) => [`${j + 1}`, n]) }])),
  ...Object.fromEntries(M.MEDIA.map(m => [m.id, { text: `${m.name}. ${m.emi[0].toUpperCase()}${m.emi.slice(1)}.`, facts: () => [['cost', m.cost], ['installation', m.install], ['speed', m.speed]] }])),
  emi: { text: "一盏荧光灯:电磁干扰(EMI)的来源,就像暖通空调设备或发射无线电信号的电子设备。", facts: () => [["受影响最大", "无线和 UTP"], ['immune', "光纤"]] },
  dhcpsrv2: { text: `路由器的 DHCP 服务器及其地址池:${M.POOL.net}.${M.POOL.first}–${M.POOL.last}。`, facts: s => [['pool', M.POOL.size], ["当前已租出", M.leasesAt(at(s, 'dhcp')).size]] },
  dyn: { text: "动态地址:只给当前连接的设备,设备离开后就被重用。", facts: s => [...M.leasesAt(at(s, 'dhcp'))].map(([d, n]) => [d, `${M.POOL.net}.${n}`]) },
  static: { text: "静态地址:手动设置,在地址池之外,所以总能在同一个地方找到这些设备。", facts: () => M.STATIC.map(([d, ip]) => [d, ip]) },
  aiprompt: { text: "好的提示词会写明用户、设备、互联网的用途和预算。", facts: () => [['users', M.AI.prompt.users], ['devices', M.AI.prompt.devices], ['budget', `$${M.AI.prompt.budget}`]] },
  aisug: { text: `AI 的建议:对大型办公室来说技术上没问题,但在这里过于复杂、超出预算,而且 ${M.AI.badNet} 不是私有地址范围。`, facts: () => [['cost', `$${M.comma(M.AI.costS)}`], ['devices', M.AI.suggested.length]] },
  aifit: { text: "合适的方案:一个无线网关加一台小型交换机。简单、现实,又在预算之内。", facts: () => [['cost', `$${M.AI.costF}`], ['devices', M.AI.fit.length]] },
  nasbox: { text: "主机:一台 NAS,有线接入网络,有静态地址,并共享了它的文件夹。", facts: s => { const k = M.serverAt(at(s, 'server')).k; return [["IP 地址", M.SERVER.ip], ["主机名", M.SERVER.name], ["已完成的步骤", `${k} of ${M.SERVER.steps.length}`]]; } },
  clients: { text: "网络上的其他设备,访问共享的媒体、文件和游戏。", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  streams: { text: "验证:其他设备能连上服务器,并打开它共享的内容。", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  latnet: { text: "一个家庭网络:一台路由器、一台笔记本电脑和一台 NAS、IoT 设备,以及访客的手机。", facts: () => [["IoT 设备", M.LATERAL.iot.join(', ')], ["主要设备", M.LATERAL.main.join(', ')], ['guest', M.LATERAL.guest.join(', ')]] },
  attack: { text: "攻击者的路径:从一台薄弱的 IoT 设备进入,然后横向移动到其余设备。", facts: s => { const d = M.latAt(at(s, 'lateral')).d; return [['reached', M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]], ["入口", M.LATERAL.weak]]; } },
  segwall: { text: "控制措施:IoT 设备隔离在自己的网段,单独的访客网络,并更改默认凭据。", facts: () => [["IoT 网段", "与关键设备分开"], ['guests', "它们自己的网络"], ['Wi-Fi', "WPA3,WPS 关闭"]] },
  fwall: { text: "防火墙,位于局域网与互联网之间。", facts: () => [['rules', M.RULES.length]] },
  fwrules: { text: "规则从上往下检查;第一条匹配的规则起决定作用。", facts: s => { const f = M.fwAt(at(s, 'firewall')); return [['packet', `${f.p[0]} ${f.p[1]} ${f.p[2]}`], ['matched', `rule ${f.rule + 1}`], ['action', M.RULES[f.rule][0]]]; } },
  fwpk: { text: "数据包遇到防火墙,每个数据包都有方向、协议和端口。", facts: () => M.FW_PACKETS.map((p, i) => [`${i + 1}`, `${p.join(' ')}: ${M.RULES[M.ruleFor(p)][0]}`]) },
  zpads: { text: "区域:位于各自网段中的设备组。", facts: s => { const g = M.GROUPINGS[M.zonesAt(at(s, 'zones')).k]; return [["分组依据", g.by], ...g.zones.map(([z, ds]) => [z, ds.length])]; } },
  zdevs: { text: `同样的 ${M.ZDEV.length} 台设备,在每种方案下的分组。`, facts: () => [['devices', M.ZDEV.length]] },
};
