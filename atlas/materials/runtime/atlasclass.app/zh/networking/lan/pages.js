// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E = M.EVENT, [P, S, G] = M.SEGS, TR = M.TR, SB = M.SUB, A = M.SUB_A, B = M.SUB_B, PL = M.POOL;
const code = s => `<code>${s}</code>`;
const oct = a => a.split('.').map(M.octBits).join('.');
// whole sentences, one per case, so each translates as a sentence
const verdict = p => {
  const [a, b, c] = M.CMP, s1 = M.sameNet(a, b, p), s2 = M.sameNet(a, c, p);
  return s1 && s2 ? `${b} 和 ${c} 都与 ${a} 在同一网络上` : s1 ? `${b} 与 ${a} 在同一网络上，而 ${c} 不在`
    : s2 ? `${b} 与 ${a} 在不同的网络上，而 ${c} 与它在同一网络上` : `${b} 和 ${c} 都与 ${a} 在不同的网络上`;
};
const aclTable = rules => tbl(['rule', 'action', 'direction', 'protocol', 'port', 'from'], rules.map(([n, a, pr, p]) => [n, a, 'inbound', pr, p, 'ALL']));
const firstHit = (proto, port) => M.ACL[M.firstMatch(M.ACL, proto, port)];

export const PAGES = [
  {
    kicker: "第 3 章", title: "管理众多连接", sub: "规划、搭建、保护和修复一个分段的局域网",
    body: `
      <p class="lede">一所学校举办电竞锦标赛：选手、教练、工作人员、评委和观众都在同一个网络上，还有一路绝不能中断的直播。</p>
      <p>如果只有一个扁平网络，观众的手机就会和运行直播的服务器挨在一起。所以网络要<b>分段</b>：选手、工作人员和访客各有自己的一部分，有各自的地址范围，由一台路由器连接起来。</p>
      <p>图中（一场假想的赛事）一名选手的 PC 向直播 PC 发送数据：经过选手的交换机，上到路由器，再下到工作人员的交换机。然后，一位访客的手机通过自己的无线网络连上互联网，完全碰不到工作人员的网段。</p>
      <p>这是 AP Networking 的第 3 单元，四个单元中的第三个：从一台设备（第 1 单元）和小型办公室或家庭网络（第 2 单元），到<b>有许多网段的局域网</b>，之后才是第 4 单元的全球网络。它规划网络（3.1），用交换机和拓扑搭建网络（3.2），配置并验证地址和无线接入（3.3），保护网络的边界（3.4）和流量（3.5），并为它编写文档、排查故障（3.6）。</p>`,
    cam: { target: [ST.lan + 4.6, 0.4, 0.6], az: -6, el: 36, dist: 77 }, lit: 'lanpk', look: { ai: 0, doc: 0 }, scene: 'lan',
    fig: "一个分段的赛事网络",
  },
  {
    kicker: '3.1', title: "选择终端设备", sub: "设备随用户的角色而定",
    body: `
      <p class="lede">分段网络需要什么设备，取决于每种<b>用户角色</b>和它所需的<b>性能</b>。往往需要好几种不同类型的设备。</p>
      ${tbl(["在赛事中的角色", 'device', 'because'], M.ROLES.map(([r, d, w]) => [r, d, w]))}
      <p><b>笔记本电脑</b>适合要在多个基于浏览器的平台间工作、大量打字或在多个应用间多任务处理的用户。<b>平板电脑和智能手机</b>适合用移动设备访问表单或仪表板，快速查看和更新数据。</p>
      <p>在高帧率和低输入延迟很重要的地方（电子竞技、网络安全竞赛、视频剪辑与渲染、大型数据分析），需要用<b>游戏主机、台式机或高性能笔记本电脑</b>。</p>
      <p><b>管理工作站和本地服务器</b>应当是带<b>有线以太网端口</b>的台式机或高性能笔记本电脑，以便可靠、稳定地使用文件托管和流媒体等管理工具。图中的条形显示每种角色所需的性能。</p>`,
    cam: { target: [ST.roles + 0.4, 0.8, 0.2], az: -4, el: 26, dist: 42 }, lit: 'rolesHi', look: {}, scene: 'roles',
    fig: "每种角色一种设备",
  },
  {
    kicker: '3.1', title: "有线还是无线，以及各需多少", sub: "接入点、交换机端口、一台路由器",
    body: `
      <p class="lede">设备采用哪种连接，取决于它的主要功能和所需的性能。</p>
      <p><b>无线</b>可以灵活扩展，接入许多设备。用它搭建<b>访客网络</b>（访客需要基本的互联网访问，但不能接触内部资源）、供普通用户使用的<b>内部网络</b>，以及供管理员安全、移动地访问管理工具和数据的<b>管理员网络</b>。</p>
      <p>一个无线接入点（<b>WAP</b>）通常可支持 ${M.WAP.mobileLo}–${M.WAP.mobileHi} 台移动设备，或最多 ${M.WAP.computers} 台计算机或笔记本电脑。信号强度随距离以及墙壁或电磁干扰（EMI）等障碍而减弱，所以面积大或形状不规则的空间可能需要好几个。按每个 ${M.WAP.mobileLo} 台来规划，赛事的 ${E.phones} 部观众手机需要 ${E.phones} ÷ ${M.WAP.mobileLo} = ${M.WAPS_GUEST} 个 WAP（${M.WAPS_GUEST_HI} 个，每个 ${M.WAP.mobileHi}）；工作人员的笔记本电脑和评委的平板电脑还需要 ${M.WAPS_STAFF} 个。</p>
      <p><b>有线</b>连接用于需要高可靠性、低延迟或大量数据传输的设备：选手的游戏电脑，以及管理工作站、服务器和直播设备。每条有线连接都需要交换机上的一个<b>端口</b>，所以要数清有线设备、每台交换机的端口、线缆（数量和长度）以及交换机：</p>
      ${tbl(['', 'count'], [["有线设备", `${E.gaming} + ${E.server} + ${E.stream} + ${E.mgmt} = ${M.WIRED}`], ["WAP，每个占一个端口", M.WAPS], ["所需端口", M.PORTS], [`每台 ${M.SW.ports} 口交换机的空闲端口（1 个上行链路）`, M.SW_FREE], ['switches', `⌈${M.PORTS} ÷ ${M.SW_FREE}⌉ = ${M.SWITCHES}`]])}
      <p><b>路由器</b>连接各个网段，并按 IP 地址在它们之间转发数据。分段网络中的每台设备都会被指定一个<b>默认网关</b>，也就是路由器，这样它才能向其他网段或互联网发送数据。</p>`,
    cam: { target: [ST.count - 0.6, 0.6, 0.4], az: -4, el: 32, dist: 46 }, lit: 'switches', look: {}, scene: 'count',
    fig: "数一数 WAP、端口和交换机",
  },
  {
    kicker: '3.2', title: "数据如何穿过各网段", sub: "交换机还是网关：由主机决定",
    body: `
      <p class="lede"><b>分段网络</b>把设备分成若干组，以改善性能、管理和安全。每个网段有自己的 IP 地址范围，通常对应一种用户类型、一项功能或一种资源。网段可以通过硬件在物理上划分，也可以通过软件配置在逻辑上划分。</p>
      <p>发送数据时，主机构建一个<b>数据包</b>，其首部包含源 IP 地址、目的 IP 地址以及用于路由的其他信息。主机把自己的 IPv4 地址和子网掩码与目的地比较：</p>
      <p>如果目的地在<b>同一网段</b>，数据就经交换机直接发往目的地的 <b>MAC 地址</b>。图中 ${TR.src}/${TR.p} 发送给 ${TR.near}：同一网络，所以由交换机送达。</p>
      <p>如果目的地在<b>另一个网络或网段</b>，数据就发往<b>默认网关</b>，即路由器（${TR.gw}）。路由器的<b>路由表</b>列出数据包可以走的路由；它把目的地址与表中的条目比较，把数据包转发给正确网段上的交换机，由交换机送达。${TR.far} 与 ${M.RTABLE[M.lookup(TR.far)][0]} 匹配，所以从 ${M.RTABLE[M.lookup(TR.far)][1]} 发出：</p>
      ${tbl(['destination', "发送给"], M.RTABLE)}`,
    cam: { target: [ST.travel - 1.0, 1, 0], az: -4, el: 30, dist: 42 }, lit: 'rtable', look: {}, scene: 'travel',
    fig: "同一网段，另一网段",
  },
  {
    kicker: '3.2', title: "划分网段的方法", sub: "硬件、VLAN、子网、SSID",
    body: `
      <p class="lede">按<b>敏感程度</b>、<b>访问要求</b>和<b>流量需求</b>，给设备、应用和服务分组。把访客访问、物联网设备、用户工作站和内部服务分开，可以减少广播消息造成的拥塞，并限制攻击者横向移动的能力。</p>
      ${tbl(['method', 'how', "适用情形"], [
        ['physical', "用独立的交换机、路由器或布线构建相互隔离的子网络", "需要最大程度的隔离和安全：受限区域、独立的部门。很强，但更复杂、成本更高"],
        ['VLANs', "一台交换机上的端口被分配到不同的虚拟局域网", "各部门、设备类型或用户角色共用硬件；不需要额外的硬件"],
        ['subnetting', "一个大型网络被划分成较小的地址范围", "必须用防火墙在各 IP 组之间执行规则，或者必须限制广播的范围"],
        ["多个 SSID", "每个无线网络名称对应各自的 VLAN 或子网", "像员工和访客这样的群体需要各自独立的无线访问"]])}
      <p>图的左边是框架中的办公室：计算机、VoIP 电话和打印机连在一台<b>可管理交换机</b>上，它们的端口分在 ${M.VLANS.length} 个 VLAN（${M.VLANS.map(v => `${v.id} ${v.name}`).join(', ')}）中。它们共用硬件，但每个 VLAN 的帧只会到达自己的端口。</p>
      <p>右边是一个测试实验室，有自己的交换机和路由器，不与其他任何设备连线：这就是<b>物理分段</b>，如同框架中的大学示例。</p>`,
    cam: { target: [ST.seg + 1.2, 0.6, 0.6], az: -4, el: 32, dist: 40 }, lit: 'vlans', look: {}, scene: 'seg',
    fig: "一台交换机上的多个 VLAN；一个独立的实验室",
  },
  {
    kicker: '3.2', title: "有线拓扑", sub: "星形、网状和混合",
    body: `
      <p class="lede"><b>拓扑</b>要根据网络的需要来选择：<b>可靠性</b>、<b>成本</b>和<b>易维护性</b>。现代网络通常采用星形、网状和混合拓扑；总线型和环形因容错能力和可扩展性有限，一般会避免使用。</p>
      <p>在<b>星形</b>拓扑中，每个节点通过一台中心设备（通常是交换机）与所有其他节点间接相连。所有数据都经过它，所以网络容易扩展和排查故障。在<b>网状</b>拓扑中，每个节点都与所有其他节点直接相连：路径多、容错能力强，但需要更多的线缆、设备和管理。${M.TOPO_N} 个节点作为星形需要 ${M.STAR_LINKS} 根线缆，作为全网状则需要 ${M.TOPO_N} × ${M.TOPO_N - 1} ÷ 2 = ${M.MESH_LINKS} 根。</p>
      ${tbl(['', 'star', 'mesh'], [['reliability', "各节点相互独立地连接，但中心交换机是单点故障", "更可靠：一条连接断掉时，其他路径继续工作"], ['cost', "成本相对较低：线缆和硬件最少", "更昂贵、更复杂：连接和线缆很多"], ["安装与维护", "容易安装、扩展和排查故障；资源有限时最理想", "安装、扩展和维护更复杂；有专门支持时最理想"]])}
      <p>图中每种拓扑各断一根线缆：星形失去一个节点，网状什么也没失去。然后星形的交换机出了故障，每个节点都被切断。<b>混合</b>拓扑把星形和网状结合起来，在性能、可靠性和成本之间取得平衡，常见于各网段需求不同的大型局域网。</p>`,
    cam: { target: [ST.topo, 0.4, 0.4], az: -4, el: 40, dist: 42 }, lit: 'mesh', look: {}, scene: 'topo',
    fig: "星形和网状，各出一次故障",
  },
  {
    kicker: '3.2', title: "检查 AI 生成的设计", sub: "有用的想法，使用前先核实",
    body: `
      <p class="lede">AI 工具可以为分段的局域网建议拓扑、分段策略和设备。它的输出质量取决于提示词，而且必须经过检查。</p>
      <p>提示词应当写明<b>技术要求</b>：流量走向、安全政策、冗余需求和物理布局的限制。不完整的提示词可能得出有缺陷或不完整的设计。</p>
      <p>AI 的建议可能有<b>缺失或不完整的网段</b>，可能只满足部分要求，也可能使用并非最佳方案的设备或连接。一个建议在技术上可能准确，却增加了<b>不必要的复杂度或成本</b>。</p>
      <p>图中，有人请 AI 设计赛事网络，但提示词里从未提到观众。它的设计对选手和工作人员来说是准确的，却<b>没有访客网段</b>：观众的手机只好加入工作人员的无线网络。</p>
      <p>AI 工具在产生想法、发现需要关注或改进之处方面很有价值。但对任何输出，都要对照网络的需求、目标和限制进行评估和验证，<b>然后再实施</b>。</p>`,
    cam: { target: [ST.lan + 2.6, 0.4, 0.6], az: -6, el: 36, dist: 54 }, lit: 'languest', look: { ai: 1, doc: 0 }, scene: 'lan',
    fig: "一个缺了网段的 AI 设计",
  },
  {
    kicker: '3.3', title: "静态地址和动态地址", sub: "手动设置，或由 DHCP 出租",
    body: `
      <p class="lede"><b>静态</b> IP 地址是手动分配的。<b>动态</b>地址由 DHCP 服务器<b>出租</b>，该服务器管理一个可用地址池。</p>
      <p>要在主机上设置静态地址，打开它的网络设置，输入 <b>IP 地址</b>、<b>子网掩码</b>和<b>默认网关</b>。局域网中的每个 IP 地址都必须<b>唯一</b>，并且<b>在网络的地址范围内</b>。图中的服务器使用静态地址 ${PL.static}。</p>
      <p><b>DHCP 服务器</b>通常内置在路由器或交换机中，自动从它的地址池里给主机分配地址。要配置地址池，打开设备的网页界面或 CLI，然后：</p>
      ${tbl(['setting', "图中的值（假想）"], [["地址池的地址范围", `${PL.first} – ${PL.last}`], ["子网掩码", PL.mask], ["默认网关", PL.gw], ["网络地址", PL.net], ["租约（续租频率）", `${PL.lease} hours`]])}
      <p>在主机上，要在网络设置中选择<b>自动获取 IP 地址</b>，才会启用 DHCP。</p>
      <p>然后<b>验证</b> IP 配置、子网掩码、默认网关和 MAC 地址是否与预期的设置相符，可用 ${code('ipconfig')}、${code('ifconfig')} 或网络设置。MAC 地址可能显示为“Physical Address”“Hardware Address”或“Ether Address”。</p>`,
    cam: { target: [ST.dhcp + 1.2, 1.2, 0], az: -4, el: 24, dist: 40 }, lit: 'pool', look: {}, scene: 'dhcp',
    fig: "DHCP 地址池出租地址",
  },
  {
    kicker: '3.3', title: "是否在同一个网络？", sub: "网络位、主机位和掩码",
    body: `
      <p class="lede">IPv4 地址有 32 位。点分十进制把它写成四个由八位组成的<b>八位组</b>，每个转换成 0 到 255 的十进制数：${M.CMP[0]} 就是 ${oct(M.CMP[0])}。</p>
      <p>这 32 位分成<b>网络位</b>和<b>主机位</b>。与地址配对的<b>子网掩码</b>说明哪些是网络位、哪些是主机位：先是一串 1（网络位），后面是一串 0（主机位）。<b>CIDR 表示法</b>写一个斜杠和 1 的个数：</p>
      ${tbl(['CIDR', "二进制的掩码", "点分十进制"], [24, 16, 26].map(p => [`/${p}`, `<span style="font-size:.86em">${M.bits32(M.maskNum(p)).match(/.{8}/g).join('.')}</span>`, M.mask(p)]))}
      <p>当两个 IPv4 地址的网络位和掩码相同时，它们在<b>同一个网络</b>上。在掩码下比较每个地址的网络部分；如果相同，网络就相同。</p>
      <p>用 ${M.mask(24)} 时，前三个八位组是网络位：${M.CMP[0]} 和 ${M.CMP[1]} 共用 192.168.1，在同一个网络上，而 ${M.CMP[2]}（192.168.2）则不在。图中用三种掩码分别尝试这几个地址。在 /16 下只比较 192.168：${verdict(16)}。在 /26 下，网络位延伸到最后一个八位组的两位，其中 10 和 20 都以 00 开头：${verdict(26)}。</p>`,
    cam: { target: [ST.mask - 0.8, 2.0, 0], az: -2, el: 8, dist: 42 }, lit: 'maskrow', look: {}, scene: 'mask',
    fig: "比较网络位",
  },
  {
    kicker: '3.3', title: "连接并配置局域网", sub: "先设计，再搭建和验证",
    body: `
      <p class="lede">网络设计要在连接任何设备<b>之前</b>完成：确定设备、布线和网络需求，然后选择拓扑和设置。</p>
      ${tbl(["搭建所需的东西", 'for'], [["合适的线缆", "连接设备"], ["剥线钳", "剥去绝缘外皮"], ["RJ45 等连接器", "把以太网线连接到设备"], ["压线钳", "把连接器装到线缆上"], ["线缆管理和标签工具", "整理并固定线缆和电源线"], ["网络设备和终端", "网络本身"], ["护目镜和手套", "人身安全"]])}
      <p><b>交换机</b>的密码、IP 地址和子网掩码，可以在其<b>管理控制台</b>的 CLI 或 GUI 中手动设置，管理控制台通过<b>控制台线缆</b>连接。图中输入的是 Cisco 风格的示例。</p>
      <p>要访问包括互联网在内的外部网络，需要一台<b>路由器</b>（或网关）。给它配置 IP 地址和子网掩码，让它充当本地设备的<b>默认网关</b>。<b>WAP</b>，或无线路由器的无线功能，提供无线接入；要给它设置 SSID、无线安全设置、IP 地址和子网掩码。</p>
      <p><b>终端</b>获得适合该网络的 IP 地址和掩码，可以逐台手动设置（静态），也可以自动获得（DHCP）。然后用 ${code('ping')} 验证，它向某个地址发送 <b>ICMP</b> 数据包；已连接的设备会作出应答。${code(`ping ${M.GW1}`)} 测试到网关的路径。</p>`,
    cam: { target: [ST.build - 1.6, 1.2, 0.4], az: -4, el: 26, dist: 46 }, lit: 'console', look: {}, scene: 'build',
    fig: "配置、连接、验证",
  },
  {
    kicker: '3.3', title: "一个内部无线网络和一个访客无线网络", sub: "一个接入点上的两个 SSID",
    body: `
      <p class="lede">大多数 WAP 都可以创建<b>访客网络</b>：可以上互联网，但不能访问内部网络，为主网络提供一层保护。</p>
      <p><b>先</b>配置<b>内部</b>无线网络，确保它的设置正确，内部设备和资源能够通信：一个带强密码的 SSID、<b>WPA2 或 WPA3</b> 加密，并<b>禁用 WPS</b>。</p>
      <p>然后在路由器或接入点的设置中启用访客网络，通常是在网页浏览器中输入设备的 IP 地址，并用管理员凭据登录。它的配置与任何无线网络一样，要有<b>单独的 SSID</b>、强密码以及 WPA2 或 WPA3。</p>
      ${tbl(['SSID', 'security', 'for'], M.SSIDS.map(s => [s.name, s.sec, s.role]))}
      <p>访客网络的其他措施：<b>限制设备数量</b>、<b>禁止访问内部网络</b>、设置<b>访问时段或会话时间限制</b>，并启用<b>强制门户</b>（captive portal），让用户登录并同意使用条款。</p>
      <p>连接一台设备来<b>验证</b>：如图所示，它应该能上互联网，但不能访问内部资源。</p>`,
    cam: { target: [ST.guest - 0.6, 0.8, 0], az: -4, el: 30, dist: 40 }, lit: 'guestnet', look: {}, scene: 'guest',
    fig: "访客可以出去上互联网，但进不来",
  },
  {
    kicker: '3.4', title: "分段局域网中的威胁与控制措施", sub: "最小权限，逐个网段落实",
    body: `
      <p class="lede">用户类型和设备种类繁多，会带来三种常见影响：<b>未经授权的访问</b>、<b>未经验证的设备连接</b>和<b>数据暴露</b>。访问控制用来保护数据的机密性、完整性和可用性。</p>
      <p>当用户组、设备或资源<b>没有被妥善分开</b>时，就会出现对管理系统或机密数据的未经授权访问；这也可能扰乱共享资源或影响工作效率。薄弱的无线安全（简单的密码、<b>WEP</b> 等过时的加密，或者没有加密）会暴露数据。<b>未知设备</b>可能截获流量、传播恶意软件或绕过控制措施。在防火墙规则薄弱或配置错误的地方，攻击者可能在各网段之间<b>横向移动</b>。</p>
      <p>控制措施遵循<b>最小权限原则</b>：用户和设备只获得所需的最低限度的访问权限。</p>
      ${tbl(["要限制的威胁", 'controls'], [["未经授权的访问", "隔离的访客无线网络；每个设备组使用不同的 IP 范围或 DHCP 地址池；物理分段"], ["薄弱的无线安全", "为网段设置唯一的 SSID；强密码；WPA2 或 WPA3"], ["未知设备", "MAC 地址过滤；把闲置端口设为关闭；DHCP 预留只用于已知设备"], ["横向移动", "只有必要的服务（如打印）可以跨网段；子网之间用默认拒绝规则"]])}
      <p>图中，一台未知的笔记本电脑插入一个仍然通电的闲置端口，从配置错误的缺口溜向管理服务器。然后启用控制措施：端口被设为关闭，缺口被默认拒绝规则堵上，只剩打印仍可跨网段。</p>`,
    cam: { target: [ST.threat - 0.2, 0.6, 0.4], az: -4, el: 38, dist: 40 }, lit: 'walls', look: {}, scene: 'threat',
    fig: "横向移动，然后被拦住",
  },
  {
    kicker: '3.4', title: "子网划分", sub: "主机位借给网络位",
    body: `
      <p class="lede"><b>子网划分</b>把网络分成较小的部分，称为<b>子网</b>，有助于缓解拥塞、提高安全性和便于管理。主机位被重新指定为网络位，所以每个子网的主机地址更少。</p>
      <p>${SB.net}/${SB.p} 有 ${SB.bits} 个主机位：2<sup>${SB.bits}</sup> = ${SB.total} 个地址。第一个是<b>网络地址</b>，用来标识子网；最后一个是<b>广播地址</b>，能到达子网中的每台设备。<b>可用主机范围</b>在两者之间：${SB.usable} 个地址。有 <i>n</i> 个主机位的网络可容纳 2<sup><i>n</i></sup> − 2 台主机。</p>
      <p>把掩码改为 ${M.mask(SB.half)}（/${SB.half}）会得到两个子网：${SB.net} – ${M.SUB_HALVES[0].bc} 和 ${M.SUB_HALVES[1].net} – ${M.SUB_HALVES[1].bc}，各有自己的网络地址和广播地址。</p>
      <p>合适的大小是能容纳所有主机<b>再加两个</b>保留地址的<b>最小</b>块：</p>
      ${tbl(['subnet', 'hosts', "所需地址", 'block', "主机位", 'mask', 'range'], [[`A`, A.h, A.h + 2, A.size, A.n, `/${A.p}`, `${A.net} – ${A.bc}`], [`B`, B.h, B.h + 2, B.size, B.n, `/${B.p}`, `${B.net} – ${B.bc}`]])}
      <p>然后可以把子网分配给 VLAN 或网段，作为安全区域。每个子网需要<b>互不重叠</b>的范围和掩码，通过 CLI 或网络设置在路由器或交换机上配置。之后，验证同一子网内设备之间的连通性。</p>`,
    cam: { target: [ST.subnet + 0.2, 0.4, 0.6], az: -4, el: 52, dist: 36 }, lit: 'grid', look: {}, scene: 'subnet',
    fig: "一个网络，两个子网，大小合适的子网",
  },
  {
    kicker: '3.5', title: "MAC 过滤", sub: "以及它所防范的 MAC 泛洪",
    body: `
      <p class="lede"><b>MAC 过滤</b>只允许获批的 MAC 地址。可以设置交换机端口只允许数量有限的或特定的一组 MAC 地址；其余的全部拒绝。</p>
      <p>限制物理交换机端口上 MAC 地址的数量和范围，可以防止<b>未经授权的设备</b>在物理上连接到网络。</p>
      <p>交换机会学习哪个 MAC 地址在哪个端口，并保存在它的 <b>CAM 表</b>里，这样它就只把每个帧发往目标所在的端口。在 <b>MAC 泛洪</b>中，某台设备发送大量互不相同的 MAC 地址，使 CAM 表溢出、内存耗尽。</p>
      <p>交换机随后可能进入<b>故障开放</b>（fail-open）状态，把所有流量广播给所有节点：造成拥塞，而且发往其他设备的数据可能被<b>截获</b>。图中的表有 ${M.CAM.size} 个条目（真实的交换机能容纳数千个）；来自端口 ${M.CAM.attacker} 的泛洪把它填满，发往端口 3 的帧从每个端口都发了出去。</p>
      <p>MAC 过滤可以防止这种情况：端口 ${M.CAM.attacker} 限制为一个获批的地址后，伪造的地址会在端口处被丢弃，根本进不了表。</p>`,
    cam: { target: [ST.mac - 0.4, 1.2, 0.2], az: -4, el: 26, dist: 38 }, lit: 'cam', look: {}, scene: 'mac',
    fig: "CAM 表被淹没，然后端口被过滤",
  },
  {
    kicker: '3.5', title: "选择防火墙", sub: "检查有多深，以及保护什么",
    body: `
      <p class="lede"><b>防火墙</b>创建不同访问级别的区域，并阻止未经授权的访问或区域之间的移动。选择防火墙时要问：需要什么级别的<b>检查</b>（简单过滤还是深度包检测），它保护的是<b>一台设备、一个区域还是整个组织</b>，以及网络是否暴露在互联网上、是否存有敏感数据、是否有不受信任的用户或设备。</p>
      ${tbl(['filtering', "作用", 'suits'], M.FW_LEVEL)}
      ${tbl(['placement', 'protects'], M.FW_PLACE)}
      <p><b>边界</b>防火墙处理大流量，对所有进出的流量实施宽泛的政策。内部防火墙可以在公共网络与内部资源之间建立<b>屏蔽子网</b>（<b>DMZ</b>）：这是一个安全级别较低的区域，用来放置面向公众的服务。</p>
      <p>图中，来自互联网的请求到达屏蔽子网中的网络服务器；从该区域发往内部局域网的数据包被内部防火墙拦下；在不同网络之间移动的笔记本电脑则带着自己的基于主机的防火墙。</p>`,
    cam: { target: [ST.fw - 1.2, 0.8, 0.6], az: -4, el: 32, dist: 46 }, lit: 'perimeter', look: {}, scene: 'fw',
    fig: "边界、屏蔽子网、内部",
  },
  {
    kicker: '3.5', title: "防火墙规则", sub: "访问控制列表，自上而下",
    body: `
      <p class="lede">防火墙按规则<b>允许或拒绝</b>入站和出站流量。一张规则列表就是<b>访问控制列表（ACL）</b>。它<b>按顺序自上而下</b>检查，应用<b>第一条匹配的规则</b>。</p>
      <p>一条典型的规则会给出接口上的<b>方向</b>（入站或出站）、<b>条件</b>（IP 地址、逻辑端口、服务或应用）和<b>动作</b>（允许或拒绝）。常见端口：</p>
      ${tbl(['protocol', 'port', ''], [...M.PORTS_OK.map(r => [...r]), ...M.PORTS_BAD.map(([a, p, d]) => [a, p, `${d}：有漏洞`])])}
      <p>ACL 应当关闭不用的和有漏洞的端口，同时保留所需的服务。框架中的示例保留 443、22 和 53，关闭 80 和 23：</p>
      ${aclTable(M.ACL)}
      <p>图中让每种数据包各通过一次：HTTPS 遇到规则 ${firstHit('TCP', 443)[0]}，Telnet 遇到规则 ${firstHit('TCP', 23)[0]}，DNS 遇到规则 ${firstHit('UDP', 53)[0]}。</p>
      <p><b>顺序很重要</b>；具体的规则放在宽泛的规则之上。${M.ORDER.map(([n, a, pr, p]) => `${n} ${a} ${pr} ${p}`).join(', then ')} 允许 SSH，并拒绝所有其他入站 TCP。顺序颠倒后，宽泛的拒绝规则先匹配，SSH 也会被拒绝。之后，验证预期的访问可用、未经授权的访问被拦截，例如用 ${code('ping')} 访问其他网段。</p>`,
    cam: { target: [ST.acl - 1.2, 1.4, 0], az: -4, el: 22, dist: 38 }, lit: 'aclrules', look: {}, scene: 'acl',
    fig: "一张 ACL，第一个匹配者生效",
  },
  {
    kicker: '3.6', title: "为网络编写文档", sub: "让下一个人能够修复它",
    body: `
      <p class="lede"><b>文档</b>使网络便于高效管理和排查故障。它应当完整、清晰，让所有用户都看得懂，并且<b>每当有变动就更新</b>。</p>
      <p><b>可视化示意图</b>显示拓扑，包括物理和逻辑分段、带标签的设备，以及有线和无线连接。图中就是这样画出的赛事网络：线缆用实线，无线连接用圆环。</p>
      <p>设备要有<b>一致、清晰的名称和角色</b>（${['R', 'S1', 'sv', "Ws"].map(k => M.DOC[k][0]).join(', ')}），以便识别和排查故障。</p>
      <p>要记录 <b>IP 地址规划</b>，标明每台静态编址的设备，并注明有各自<b>防火墙规则或访问控制要求</b>的网段：</p>
      ${tbl(['segment', 'VLAN', 'network', 'gateway', "静态设备", "访问规则"], [
        [P.name, P.vlan, `${P.net}/${P.p}`, P.gw, M.DOC.S1[0], "到工作人员网段：只允许直播流量"],
        [S.name, S.vlan, `${S.net}/${S.p}`, S.gw, ['S2', 'sv', 'st', 'mg', "Ws"].map(k => M.DOC[k][0]).join(', '), "管理工具：只限管理 PC"],
        [G.name, G.vlan, `${G.net}/${G.p}`, G.gw, M.DOC.Wg[0], "只能上互联网；不能访问内部"]])}`,
    cam: { target: [ST.lan + 1.8, 0.6, 0.6], az: -6, el: 40, dist: 60 }, lit: 'lanrouter', look: { ai: 0, doc: 1 }, scene: 'lan',
    fig: "带标签的网络",
  },
  {
    kicker: '3.6', title: "诊断并修复分段的局域网", sub: "找出原因，修复，验证",
    body: `
      <p class="lede">常见问题：设备<b>连接失败</b>、访问内部资源<b>受限</b>、<b>性能缓慢</b>。先试常见的办法：重启路由器、交换机或 WAP；重启受影响的设备；断开后重新连接；检查 SSID 和密码。如果不行，就收集诊断信息。</p>
      ${tbl(['cause', "如何识别", 'solutions'], [
        ["DHCP 服务器宕机或地址池耗尽", `IP 配置显示一个 <b>APIPA</b> 地址（169.254.x.x），它无法访问本地网络之外`, "重启 DHCP 服务器；扩大地址池的范围；缩短租期，让地址更快回收"],
        ["网关或掩码缺失或错误", "把 IP 配置与网络的设置比较", "指定正确的网关和掩码；确保 DHCP 设置包含网络信息"],
        ["防火墙规则或限制", `${code('ping')} 个内部和外部地址`, "把允许规则放在宽泛的拒绝规则之前；检查拒绝规则；检查方向、端口和协议；允许所需的出站流量"],
        ["信号弱或有干扰", `无线信号分析仪：低于 ${M.neg(M.SIGNAL.limit)} dBm 说明 WAP 太远或被遮挡；噪声大说明有 EMI`, "移动 WAP；清除障碍物；让它远离微波炉和蓝牙设备"],
        ["供电不稳", `电源分析仪：在 ${M.POWER.nominal} V 的系统中，低于 ${M.POWER.lo} V 或高于 ${M.POWER.hi} V；许多设备同时短暂掉线，说明共用的电路或电路过载`, "把设备移到另一条电路；安装 UPS"]])}
      <p>不到 5 秒的短暂中断，可能不会引发任何软件警报，却会扰乱路由表或 DHCP 租约。图中的电源日志显示，${M.POWER.log.length} 秒内有 ${M.POWER.dips} 次短暂跌到 ${M.POWER.lo} V 以下。</p>
      <p>最后要<b>验证</b>：设备保持稳定连接，并能按需访问内部和外部资源。</p>`,
    cam: { target: [ST.fix + 0.6, 1.0, 0.2], az: -4, el: 28, dist: 58 }, lit: 'fixwifi', look: {}, scene: 'fix',
    fig: "三个故障，找到并修复",
  },
];

const at = (s, k) => M.T(s, k);
const yes = b => (b ? 'yes' : 'no');
export const PLATES = {
  lanrouter: { text: "路由器连接各个网段和互联网。每台设备的默认网关，是路由器在该设备所在网段上的地址。", facts: () => M.SEGS.map(s => [`gateway, ${s.name.toLowerCase()}`, s.gw]) },
  lanplayers: { text: `选手网段：游戏 PC，有线连接到自己的交换机，VLAN ${P.vlan}。`, facts: () => [['network', `${P.net}/${P.p}`], ["赛事中的游戏 PC", E.gaming]] },
  lanstaff: { text: `工作人员网段：服务器、直播 PC 和管理 PC 用有线连接；教练和评委连接工作人员的 WAP。VLAN ${S.vlan}。`, facts: () => [['network', `${S.net}/${S.p}`], ['static', `${M.DOC.sv[0]} ${M.DOC.sv[1].split(' ')[0]}`]] },
  languest: { text: "访客网段：观众的手机在自己的无线网络上，只能上互联网。", facts: () => [['network', `${G.net}/${G.p}`], ["在 AI 的设计中", 'missing']] },
  aimiss: { text: "访客网段本应在的位置。提示词从未提到观众，所以 AI 的设计里，他们的手机除了工作人员网络无处可去。", facts: () => [["设计中的网段", `${M.SEGS.length - 1} of ${M.SEGS.length}`], ['missing', "访客无线网络"]] },
  topopk: { text: "一个数据包从节点 1 发往节点 4。在星形拓扑中它总要经过交换机；在网状拓扑中它直接过去，或绕过断掉的线缆。", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['star', t.hub > 0.5 ? "无路径" : "经由交换机"], ['mesh', t.cut > 0.5 ? 'rerouted' : 'direct']]; } },
  lanpk: { text: "整个网络中的流量：一名选手的 PC 经路由器发往直播 PC；一位访客的手机直接连出去上互联网。", facts: s => { const l = M.lanAt(at(s, 'lan')); return [['now', l.k ? "访客手机 → 互联网" : "选手 PC → 直播 PC"], ["经过路由器", 'yes']]; } },
  roles: { text: "每种角色的设备，根据用户的工作内容和所需性能来选择。", facts: () => M.ROLES.map(([r, d]) => [r, d]) },
  rolesHi: { text: "高性能的有线设备：选手需要高帧率和低输入延迟；管理需要可靠的访问。", facts: () => M.ROLES.filter(r => r[5]).map(([r, d]) => [r, `${d}，有线`]) },
  waps: { text: `观众的手机加入 WAP，每个 WAP ${M.WAP.mobileLo} 台（${M.WAP.mobileLo}–${M.WAP.mobileHi} 范围的低端）。`, facts: s => [['phones', `${M.countAt(at(s, 'count')).phones} of ${E.phones}`], ["访客 WAP", M.WAPS_GUEST]] },
  switches: { text: `${M.SW.ports} 口交换机。每台有线设备和每个 WAP 都占一个端口；每台交换机的一个端口是通往路由器的上行链路。`, facts: s => [["已用端口", `${M.countAt(at(s, 'count')).ports} of ${M.PORTS}`], ['switches', M.SWITCHES]] },
  gw: { text: "路由器：它连接各交换机所在的网段，是每台设备的默认网关。", facts: () => [['uplinks', M.SWITCHES]] },
  segA: { text: `网段 ${network(TR.src)}：发送方和同一台交换机上的一个邻居。`, facts: () => [['sender', `${TR.src}/${TR.p}`], ['neighbor', TR.near]] },
  segB: { text: "另一个网段：自己的交换机和自己的地址范围。", facts: () => [['server', TR.far]] },
  rtable: { text: "路由器及其路由表。目的地址与每个条目比较；数据包朝匹配的网段发出。", facts: () => M.RTABLE.map(([d, p]) => [d, p]) },
  frame: { text: "数据包：首部中有源 IP 地址和目的 IP 地址。", facts: s => { const r = M.travelAt(at(s, 'travel')); const dst = r.k ? TR.far : TR.near; return [['from', TR.src], ['to', dst], ["同一网络", yes(M.sameNet(TR.src, dst, TR.p))], ["发往", r.k ? `网关 ${TR.gw}` : "它的 MAC，经由交换机"]]; } },
  vlans: { text: "一台可管理交换机，端口分配给各个 VLAN。硬件共用，流量在逻辑上分开。", facts: () => M.VLANS.map(v => [`VLAN ${v.id}`, v.name]) },
  vlanframes: { text: "一个帧只会到达它所属 VLAN 的端口。", facts: s => [["当前 VLAN", `${M.VLANS[M.segAt(at(s, 'seg')).v].id}`]] },
  physical: { text: "一个有自己交换机和路由器、与其余部分分开的实验室：物理分段，隔离最强，但成本更高。", facts: () => [["共用的硬件", 'none']] },
  star: { text: "星形：每个节点都接在一台中心交换机上。便宜，容易排查故障；交换机是单点故障。", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.STAR_LINKS], ["被切断的节点", t.hub > 0.5 ? M.TOPO_N : t.cut > 0.5 ? 1 : 0]]; } },
  mesh: { text: "全网状：每个节点都与其他所有节点连线。故障可以绕过；需要更多线缆和管理。", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.MESH_LINKS], ["失效的线缆", t.hub > 0.5 ? M.MESH_CUT.length : t.cut > 0.5 ? 1 : 0], ["被切断的节点", 0]]; } },
  dhcpsrv: { text: "路由器的 DHCP 服务器：它从地址池中出租地址，同时给出掩码和网关。", facts: () => [['mask', PL.mask], ['gateway', PL.gw], ['lease', `${PL.lease} h`]] },
  pool: { text: "地址池：可供出租的一段地址。池外的服务器使用静态地址。", facts: s => [['pool', `${PL.first} – ${PL.last}`], ['leased', `${M.dhcpAt(at(s, 'dhcp')).got} of ${PL.size}`], ["静态服务器", PL.static]] },
  leases: { text: "设置为自动获取地址的主机，每台租到下一个空闲地址。", facts: s => [['hosts', M.dhcpAt(at(s, 'dhcp')).got]] },
  ipcfg: { text: "第一台主机上的 ipconfig：对照规划检查地址、掩码、网关和 MAC。", facts: () => [['IPv4', M.POOL_ADDR[0]], ["Physical Address", M.MAC1]] },
  bits: { text: "三个地址，逐位对照。在掩码中为 1 的位置，比较网络位。", facts: () => M.CMP.map((a, i) => [`address ${i + 1}`, a]) },
  maskrow: { text: "子网掩码：网络位为 1，主机位为 0。", facts: s => { const m = M.maskAt(at(s, 'mask')); return [['CIDR', `/${m.p}`], ['mask', M.mask(m.p)], ["1 和 2", M.sameNet(M.CMP[0], M.CMP[1], m.p) ? "同一网络" : 'different'], ["1 和 3", M.sameNet(M.CMP[0], M.CMP[2], m.p) ? "同一网络" : 'different']]; } },
  console: { text: "一台笔记本电脑接在交换机的控制台线缆上，在 CLI 中设置交换机的密码、IP 地址和掩码。", facts: () => [["交换机 IP", M.SW_IP], ['mask', M.mask(24)]] },
  lanhw: { text: "局域网：路由器（网关）、交换机、WAP 和终端，在设计之后按顺序配置。", facts: s => [['step', M.STEPS[M.buildAt(at(s, 'build')).step]]] },
  ping: { text: "验证：ping 发送 ICMP 数据包；网关作出回复。", facts: () => [['target', M.GW1]] },
  ssids: { text: "一个 WAP，两个 SSID：内部和访客，各有自己的密码和加密。", facts: () => M.SSIDS.map(s => [s.name, s.sec]) },
  guestnet: { text: "一位访客的手机：可以出去上互联网，但在内部网络处被挡回。", facts: s => { const g = M.guestAt(at(s, 'guest')); return [['internet', g.a > 0.9 ? 'reached' : "在途中"], ["内部服务器", g.bounce > 0.5 ? 'blocked' : '—']]; } },
  internal: { text: "内部网络：最先配置，WPA3，WPS 关闭。", facts: () => [['SSID', M.SSIDS[0].name]] },
  guestcfg: { text: "访客网络的额外限制。", facts: () => [["最多设备数", M.GUEST.devices], ['hours', M.GUEST.hours], ["强制门户", 'on'], ["内部访问", 'off']] },
  segs: { text: "三个网段：访客、用户和管理员，各有自己的范围。", facts: () => [['segments', 3]] },
  intruder: { text: "闲置端口上的一台未知设备，然后通过一条薄弱的规则横向移动。", facts: s => [['port', M.threatAt(at(s, 'threat')).ctl > 0.5 ? "设为关闭" : "开启（未使用）"]] },
  walls: { text: "网段之间的边界。配置错误时会留下缺口；默认拒绝把它堵上，只有必要的服务可以通过。", facts: s => { const t = M.threatAt(at(s, 'threat')); return [["子网之间", t.ctl > 0.5 ? "默认拒绝" : "缺口：薄弱的规则"], ["允许跨网段", t.ctl > 0.5 ? "仅限打印" : 'anything']]; } },
  grid: { text: `${SB.net}/${SB.p}: ${SB.total} addresses, one tile each. Red: network addresses. Blue: broadcast addresses.`, facts: s => { const k = M.subnetAt(at(s, 'subnet')).k; return k === 0 ? [['addresses', SB.total], ['usable', SB.usable]] : k === 1 ? [['mask', `/${SB.half}`], ['subnets', 2], ["每个子网可用", M.usable(32 - SB.half)]] : [['A', `${A.net}/${A.p}: ${M.usable(A.n)} usable for ${A.h}`], ['B', `${B.net}/${B.p}: ${M.usable(B.n)} usable for ${B.h}`]]; } },
  camsw: { text: "一台交换机：三台已知主机，以及端口 4 上的一个攻击者。", facts: () => M.CAM.legit.map(([p, m]) => [`port ${p}`, m]) },
  cam: { text: `CAM 表：MAC 地址 → 端口。这里有 ${M.CAM.size} 个条目。`, facts: s => { const m = M.macAt(at(s, 'mac')); return [['entries', `${M.camRows(m).length} of ${M.CAM.size}`], ['state', m.sec > 0.5 ? "端口 4 已过滤" : m.flood > 0.99 ? "已满：故障开放" : 'normal']]; } },
  flood: { text: "来自端口 4 的帧，每个都来自一个伪造的 MAC 地址。", facts: () => [["来自端口", M.CAM.attacker]] },
  perimeter: { text: "边界防火墙：位于互联网与内部网络之间；第一道防线，对所有流量实施宽泛的规则。", facts: () => [["典型类型", "状态检测防火墙或 NGFW"]] },
  dmz: { text: "屏蔽子网（DMZ）：安全级别较低的区域，用于面向公众的服务。", facts: () => [['hosts', "公共网络服务器"]] },
  internalfw: { text: "内部防火墙：隔离敏感的局域网，阻止从屏蔽子网发起的横向移动。", facts: () => [["从 DMZ 到局域网", 'denied']] },
  hostfw: { text: "基于主机的防火墙：装在在不同网络间移动的笔记本电脑上的软件。", facts: () => [['protects', "一台设备"]] },
  aclwall: { text: "防火墙对入站流量应用 ACL。", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${pr} ${p}`], ['result', r[1]]]; } },
  aclrules: { text: "ACL 自上而下读取；第一条匹配的规则起决定作用。", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${nm}: ${pr} ${p}`], ["首个匹配", `rule ${r[0]}`], ['action', r[1]]]; } },
  aclpk: { text: "入站数据包，每种服务一个。", facts: () => M.ACL_PK.map(([pr, p, n]) => [n, `${pr} ${p}`]) },
  fixdhcp: { text: `地址池已满：下一台主机给自己分配了 APIPA 地址。把地址池扩大 ${M.FIX_POOL.grow} 个即可解决。`, facts: () => [['before', M.APIPA], ['after', M.add(M.POOL.first, M.POOL.size)]] },
  fixwifi: { text: `墙后的一台笔记本电脑：${M.neg(M.SIGNAL.far)} dBm，低于 ${M.neg(M.SIGNAL.limit)}。移动 WAP 后升到 ${M.neg(M.SIGNAL.moved)} dBm。`, facts: s => { const f = M.fixAt(at(s, 'fix')); return [['signal', `${M.neg(f.k === 1 && f.fix > 0.5 ? M.SIGNAL.moved : M.SIGNAL.far)} dBm`], ["弱于", `${M.neg(M.SIGNAL.limit)} dBm`]]; } },
  fixpower: { text: `一条 ${M.POWER.nominal} V 电路的电源日志，每秒一次读数；UPS 让它稳定下来。`, facts: () => [["超出范围的跌落", M.POWER.dips], ['range', `${M.POWER.lo}–${M.POWER.hi} V`]] },
};
function network(a) { return M.network(a, TR.p); }
