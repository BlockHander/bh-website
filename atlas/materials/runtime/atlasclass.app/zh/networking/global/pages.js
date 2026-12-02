// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, address and line of output comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const C = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const arrow = p => p.join(' → ');
const N = M.NAT, B6 = M.V6, E6 = M.V6EX;
const hopTrans = M.ROUTE0.length - 1, G_R = M.NET_R;

export const PAGES = [
  {
    kicker: "第 4 章", title: "管理全球连接", sub: "协议、路由，以及保卫大型网络",
    body: `
      <p class="lede">超市收银台的一笔刷卡支付不会留在店里。它经由商店的网关离开，穿过互联网服务提供商（ISP）运营的路由器，到达支付服务器；批准结果沿同一条路径返回。</p>
      <p>在图中（一家假想的商店），请求经过 ${hopTrans} 跳：${arrow(['checkout', 'gateway', "ISP 路由器", "ISP 路由器", "支付服务器"])}。这条路径上只要有一处断开，收银台就无法刷卡。</p>
      <p>本章是 AP Networking 的第 4 单元<b>管理全球连接</b>，也是课程四个单元中的最后一个。第 1–3 单元从一台设备出发，依次讲到共享的家庭或小型办公室网络，再到有许多设备的局域网；第 4 单元则把这些网络与世界其他部分连接起来。</p>
      <p>本章涵盖网络出故障或失效时会发生什么（4.1）、协议以及 OSI 和 TCP/IP 模型（4.2）、命令行和安全文件传输（4.3）、数据如何在网络之间传输（4.4）、监控和保卫大型网络（4.5），以及借助 IPv6 和冗余来设计可靠、可扩展的网络（4.6）。</p>`,
    cam: { target: [ST.open - 0.2, 0, 0.2], az: -6, el: 36, dist: 46 }, lit: 'pay0', look: {}, scene: 'open',
    fig: "一笔支付穿过互联网",
  },
  {
    kicker: '4.1', title: "CIA 三要素", sub: "机密性、完整性、可用性",
    body: `
      <p class="lede">机密性、完整性和可用性是安全、可靠的网络通信的基础，合称 <b>CIA 三要素</b>。</p>
      <p><b>机密性</b>指${M.CIA[0].means}。<b>完整性</b>指${M.CIA[1].means}。<b>可用性</b>指${M.CIA[2].means}。</p>
      ${tbl(["当这一项受到破坏时", "入侵的证据"], M.CIA.map(c => [`<b>${c.name}</b>`, c.signs.join('; ')]))}
      <p>对三要素的破坏常常<b>同时</b>发生，影响也更大。图中每根支柱依次失效，然后三根同时失效。在本单元情境中的杂货店里，价格错误和凭空出现的“缺货”属于完整性问题；支付不稳定属于可用性问题；若看到银行卡号离开网络，则属于机密性问题。</p>
      <p>要查清一起事件的全部范围，就要调查发生了什么、谁受到影响，以及数据或服务受到了怎样的影响，方法是查看${list(M.INVESTIGATE)}。</p>`,
    cam: { target: [ST.cia, 2.4, 0], az: -4, el: 12, dist: 38 }, lit: 'conf', look: {}, scene: 'cia',
    fig: "CIA 三要素",
  },
  {
    kicker: '4.1', title: "连接失败时", sub: "时间、系统与长期影响",
    body: `
      <p class="lede">网络连接支撑着各项基本任务：通信、数据访问和服务提供。连接不可靠时，用户和员工可能无法使用关键系统，从而造成延误、错误或效率损失。</p>
      <p>影响取决于中断发生的<b>时间</b>和受影响的<b>系统类型</b>。图中是一家假想商店某个星期六的情况，${M.TX_DAY} 笔刷卡支付，时间从 ${M.clock(M.HOURS.from)} 到 ${M.clock(M.HOURS.from + M.HOURS.tx.length)}。同样 ${M.OUT.len} 小时的中断，发生在上午晚些时候的高峰（${M.clock(M.OUT.peak)}–${M.clock(M.OUT.peak + M.OUT.len)}）会损失 ${M.MISS_PEAK} 笔支付，而发生在清闲的晚上（${M.clock(M.OUT.low)}–${M.clock(M.OUT.low + M.OUT.len)}）只损失 ${M.MISS_LOW} 笔：在活动高峰期发生的中断，比在使用量低的时段造成的影响更大。</p>
      <p>对应急响应、电力或供水这样的<b>关键基础设施</b>来说，任何时候的中断都可能造成严重后果。在食品供应链、医疗和军事等领域，连接中断可能造成严重的功能性后果或公共安全后果。</p>
      <p>长时间或反复的中断会带来<b>长期</b>后果：错过交易或效率下降造成的经济损失；让客户或投资者却步的声誉损害；以及公众信任的流失，对公共机构和关键服务尤其如此。</p>`,
    cam: { target: [ST.outage, 0.9, 0], az: -3, el: 6, dist: 34 }, lit: 'outwin', look: {}, scene: 'outage',
    fig: "一次中断，两个时段",
  },
  {
    kicker: '4.2', title: "找到目的地的协议", sub: "MAC 与 ARP、IP、DHCP、DNS",
    body: `
      <p class="lede"><b>网络协议</b>规定了一些规则，确保数据在传输过程中被识别并得到正确处理。有些协议用来标识设备和网络，使数据被送到正确的目的地。</p>
      ${tbl(["协议或地址", "作用"], [["MAC 地址和 ARP", "标识本地网络上的设备"], ["IP 地址", "标识本地和远程设备"], ['DHCP', "自动为设备分配 IP 地址"], ['DNS', "把域名转换成 IP 地址"]])}
      <p>图中跟踪的是一台笔记本电脑加入网络的过程。<b>DHCP</b>：它请求一个地址，DHCP 服务器（这里是网关路由器）分配 ${M.DHCP.ip}，子网掩码为 ${M.DHCP.mask}，网关为 ${M.DHCP.gw}，还有一台 DNS 服务器。</p>
      <p><b>DNS</b>：用户输入 ${M.DNS.name}；笔记本电脑询问 DNS 服务器，服务器回答谷歌的某个公共 IP 地址，例如 ${M.DNS.ip}（课程框架中的示例）。名称是给人看的；网络按地址进行路由。</p>
      <p><b>ARP</b>：要把帧交给网关，笔记本电脑需要知道网关的 MAC 地址。它向本地网络上的每台设备广播“谁有 ${M.DHCP.gw}？”，网关用 ${M.MAC.gw} 作答。</p>`,
    cam: { target: [ST.address - 0.8, 1.2, -1.4], az: -6, el: 30, dist: 54 }, lit: 'asks', look: {}, scene: 'address',
    fig: "DHCP、DNS 和 ARP",
  },
  {
    kicker: '4.2', title: "负责封装与提供服务的协议", sub: "ICMP、TCP 和 UDP；文件、网页和电子邮件",
    body: `
      <p class="lede">还有一些协议规定数据如何打包和校验。</p>
      <p><b>ICMP</b> 报告数据传输过程中的传输时间和错误；<b>ping</b> 和 <b>traceroute</b> 等工具就使用它。</p>
      <p><b>TCP</b>（传输控制协议）是<b>面向连接</b>的：它跟踪确认信息，并重发丢失的数据。需要完整、准确地传输时使用它。<b>UDP</b>（用户数据报协议）是<b>无连接</b>的：当速度比准确性更重要时使用，如流媒体或网络游戏。</p>
      <p>图中两条通道都丢了第 ${M.TU.lost + 1}（共 ${M.TU.n}）块。TCP 没有收到它的确认，于是再发一次，${M.TU.n} 块全部到达。UDP 不回传任何信息，也不重发：${M.TU.n} 块中到达 ${M.TU.n - 1} 块，但更快。</p>
      <p>还有一些协议规定了数据如何被请求、发送和接收，使用户能与内容和服务交互：</p>
      ${tbl(['protocol', "用于", 'port'], M.SERVICES)}`,
    cam: { target: [ST.proto - 0.2, 0.3, 0.2], az: -4, el: 36, dist: 44 }, lit: 'tcp', look: {}, scene: 'proto',
    fig: "TCP 会重发；UDP 不会",
  },
  {
    kicker: '4.2', title: "OSI 和 TCP/IP 模型", sub: "各层，以及数据在每一层的名称",
    body: `
      <p class="lede"><b>OSI</b>（开放系统互连）模型和 <b>TCP/IP</b> 模型描述了计算机如何在网络上通信，并为网络设备、协议和数据提供了共同的语言。</p>
      <p>OSI 模型按功能把协议分为七层。它们与 TCP/IP 的四层对应：OSI 第 1–2 层对应网络接入层，第 3 层对应网际层，第 4 层对应传输层，第 5–7 层（常称<b>高层</b>）对应应用层。</p>
      ${tbl(["OSI 层", 'includes', 'PDU', "TCP/IP 层"], M.OSI.map(([n, nm, pdu, has]) => [`${n} · ${nm}`, n >= 5 ? "高层：应用层协议，如 DNS、HTTPS" : has, pdu, M.tcpipOf(n)]))}
      <p><b>协议数据单元</b>（PDU）是通过网络发送的一个信息单位：数据加上发送它所需的协议信息。随着每一层给它<b>封装</b>更多信息，它也在逐层变化。图中数据（红色）沿发送方的协议栈向下：传输层首部构成<b>段</b>，网络层首部构成<b>数据包</b>，数据链路层首部和尾部构成<b>帧</b>，物理层再把它作为<b>比特</b>发送出去。TCP/IP 的网络接入层涵盖比特和帧。</p>`,
    cam: { target: [ST.osi - 0.2, 2.3, 0.4], az: -6, el: 12, dist: 38 }, lit: 'pdu', look: {}, scene: 'osi',
    fig: "沿协议栈向下：封装",
  },
  {
    kicker: '4.2', title: "逐层排查故障", sub: "自下而上、自上而下、从中间开始",
    body: `
      <p class="lede">OSI 和 TCP/IP 模型的分层可以用来组织故障排查。借助模型，可以把问题定位到某一层，比如物理层的线缆问题或传输层的防火墙问题，并说明从哪里开始、接下来检查什么。</p>
      ${tbl(['layer', 'includes'], M.TLAYERS.map(([a, b]) => [a, b]))}
      <p>采用哪种方法取决于症状：</p>
      ${tbl(['approach', 'starts'], M.APPROACH.map(([a, b]) => [a, b]))}
      <p>图中的故障是传输层的一条防火墙规则。自下而上的方法要检查 ${M.checksTo(M.APPROACH[0][2])} 层才能找到它；自上而下和从中间开始的方法各检查 ${M.checksTo(M.APPROACH[1][2])} 层。如果是网线被拔掉了，自下而上的方法会最先发现。网络指示灯不亮，说明应从底层开始；一个应用失灵而其他应用正常，则说明应从顶层开始。</p>`,
    cam: { target: [ST.trouble + 1.0, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'checker', look: {}, scene: 'trouble',
    fig: "穿过各层的三种方法",
  },
  {
    kicker: '4.3', title: "命令行", sub: "路径、提示符和工作目录",
    body: `
      <p class="lede"><b>GUI</b> 可能更直观，而 <b>CLI</b>（命令行界面）则使自动化和重复任务变得简单。许多设备只有 CLI：它比 GUI 占用的空间更小、消耗的处理能力更少，把更多资源留给用户的任务、应用和存储。</p>
      <p>在 <b>Linux</b> 中，位置从根目录 ${C('/')} 开始，后面是逐级嵌套的目录名。在 ${C('/home/user/Desktop')} 中，home 是根目录下的一个目录，user 在 home 里，Desktop 在 user 里。许多 shell 用美元符号 ${C('$')} 显示提示符；波浪号 ${C('~')} 表示当前用户的主目录：</p>
      ${pre([`${M.prompt('/home/user/Desktop')}`, `${M.prompt(M.HOME)}`])}
      <p>第一个在 Desktop 中等待输入，第二个在用户的主目录中等待输入。<b>命令提示符</b>（Command Prompt）是 Windows 专有的 CLI，路径以盘符开头，如 ${C(M.WIN.path)}，显示右尖括号时表示就绪：${C(M.WIN.prompt)}。</p>
      <p><b>绝对路径</b>从根目录（${C('/home/user/Desktop')}）开始；<b>相对路径</b>从工作目录开始：在 ${C(M.HOME)} 下，相对路径 ${C("Desktop")} 表示 ${C('/home/user/Desktop')}。图中的工作目录（红色）随着会话的进行而移动。</p>`,
    cam: { target: [ST.cli + 0.4, 1.9, 0], az: -2, el: 6, dist: 46 }, lit: 'cwd', look: {}, scene: 'cli',
    fig: "一个文件系统和一个会话",
  },
  {
    kicker: '4.3', title: "命令、选项和参数", sub: "cd、ls、dir、pwd、help 和 man",
    body: `
      <p class="lede">CLI 命令遵循同一种语法：<b>命令</b>、<b>选项</b>、<b>参数</b>。命令是要运行的程序；选项（也称开关或标志，常以短横线开头）改变它的工作方式或输出；参数给出它处理的对象，如文件或路径。</p>
      ${tbl(['command', "作用"], [[C('ls'), "列出工作目录，不含隐藏文件"], [C("ls -a"), "全部列出，隐藏的文件和目录也包括在内"], [C("ls user1"), "列出 user1 目录，不含隐藏文件"], [C("ls -a user1"), "列出 user1，隐藏的文件也包括在内"]])}
      <p>在目录间移动：${C('cd')} 切换工作目录，${C('ls')} 列出目录（Mac/Linux），${C('dir')} 查看目录（Windows），${C('pwd')} 显示工作目录（Mac/Linux）。加上 ${C('cd')} 之后：</p>
      ${tbl(['command', "移动到"], [[C("cd subdirectory_name"), "当前位置的一个子目录"], [C("cd .."), "朝根目录方向退一级"], [C("cd ~"), "主目录"], [C("cd /"), "根目录"]])}
      <p>图中的会话运行了 ${list(M.SESSION.map(s => C(s.c)))}。以点开头的名称，如 ${C('.bashrc')}，是隐藏的：只有加上 ${C('-a')} 才会显示。</p>
      <p>${C('help')} 给出命令的概览；${C('man')} 给出详细文档，包括每个选项及其用法。</p>`,
    cam: { target: [ST.cli + 4.6, 2.2, 0], az: -2, el: 6, dist: 28 }, lit: 'term', look: {}, scene: 'cli',
    fig: "一个会话，逐条命令",
  },
  {
    kicker: '4.3', title: "安全文件传输", sub: "SSH 和 SFTP",
    body: `
      <p class="lede"><b>SSH</b>（安全外壳）是在 CLI 中用来安全连接远程系统的协议。它对用户与远程设备之间交换的所有数据加密。</p>
      <p><b>SFTP</b>（安全文件传输协议）在设备之间传输文件。它用 SSH 建立连接，所以包括登录凭据在内的所有数据在传输途中都被加密。SSH 和 SFTP 都使用<b>端口 ${M.SFTP.port}</b>。</p>
      <p>会话以 ${C("sftp <remote_username>@<remote_hostname_or_IP_address>")} 开始。要连接到 ${M.SFTP.host} 上的用户 ${M.SFTP.user}（框架中的示例）：</p>
      ${pre(M.SFTP_LINES.map(([, l]) => l))}
      <p>然后用户输入密码；作为一项安全功能，输入时屏幕上不显示任何内容。在会话内，${C('ls')}、${C('cd')} 和 ${C('pwd')} 作用于<b>远程</b>设备。${C("get filename")} 把文件从远程设备<b>下载</b>到本地设备；${C("put filename")} 把文件从本地设备<b>上传</b>到远程设备。</p>`,
    cam: { target: [ST.sftp, 2.2, -0.6], az: -4, el: 14, dist: 42 }, lit: 'tunnel', look: {}, scene: 'sftp',
    fig: "基于 SSH 的 SFTP 会话",
  },
  {
    kicker: '4.4', title: "离开本地网络", sub: "默认网关和 NAT",
    body: `
      <p class="lede">为数据编址时，发送主机把自己的 IPv4 地址和子网掩码与目的地的相比较。如果目的地在<b>另一个网络</b>上，数据就要发往<b>默认网关</b>，并且必须经过一台或多台路由器。</p>
      <p>图中的笔记本电脑是 ${N.priv}，掩码为 ${N.mask}：它所在的网络是 ${M.netOf(N.priv, N.mask)}。网络服务器 ${N.server} 在网络 ${M.netOf(N.server, N.mask)} 上，这是另一个网络，所以数据包要发往网关 ${N.gw}。发往 ${N.peer}（网络 ${M.netOf(N.peer, N.mask)}）的数据包则会直接发给它。</p>
      <p><b>网络地址转换</b>（NAT）使使用私有 IP 地址的内部设备能够向外部设备发送和接收数据。网关把每个外发数据包的源地址换成它唯一的外部地址，因此许多设备共用一个公共 IP 地址。NAT 节省公共地址，并增加了一层安全性。</p>
      <p>在框架的示例中，数据离开时路由器把 ${N.priv} 换成它的公共地址 ${N.pub}。网络服务器的回复发往 ${N.pub}，路由器再把目的地址转换回 ${N.priv}，把数据送到正确的设备。</p>`,
    cam: { target: [ST.nat + 0.2, 0.6, 0], az: -4, el: 34, dist: 49 }, lit: 'natpk', look: {}, scene: 'nat',
    fig: "网关处的 NAT",
  },
  {
    kicker: '4.4', title: "路由表和度量值", sub: "度量值最低者胜出",
    body: `
      <p class="lede">路由器和具备路由功能的交换机用<b>路由表</b>来决定把数据包发往哪里：表中列出已知的网络以及到每个网络的最佳路径。<b>跳</b>是从一台路由器转发到另一台路由器的每一次转发；第一跳经过网关，之后的几跳往往经过 ISP 运营的路由器。到了目的网络，最后一台路由器按私有 IP 地址把数据包交给设备。</p>
      <p>路由表的一个条目包含目的网络的地址和子网掩码、下一跳的地址、通向下一跳的物理接口，以及<b>度量值</b>：对代价的度量，例如跳数或时间。图中 R1 到 ${M.DEST.net}/${M.prefix(M.DEST.mask)} 有两条路由：经过 R2（度量值 ${M.metricVia('R2', M.COST)}）和经过 R3（度量值 ${M.metricVia('R3', M.COST)}）。度量值较低者胜出：${arrow(M.BEST.p)}。</p>
      <p>路由可以<b>静态</b>设置，也可以由路由协议<b>动态</b>设置，路由协议规定路由器如何通信、如何选择路径。度量值反映距离、速度或带宽等情况，并随拥塞、故障或链路速度而变化。当 R3–R5 拥塞时，它的度量值升到 ${M.JAM.cost}，经过 R3 的路由代价为 ${M.metricVia('R3', M.COST_JAM)}，流量转而走 ${arrow(M.BEST_JAM.p)}。</p>
      ${tbl(['protocol', "选择依据"], [['RIP', "跳数：源与目的之间的路由器最少"], ['OSPF', "链路速度和带宽，必要时重新选路以使用最短路径"], ['BGP', "在由 ISP 运营的互联网各大部分之间路由数据包"], ['IS-IS', "链路状态，用来计算最可靠的路径"]])}
      <p>不同的协议计算度量值的方法不同：按跳数计算的 RIP 会始终把这些流量发往 ${arrow(M.FEWEST)}（${M.FEWEST.length - 1} 跳）。</p>`,
    cam: { target: [ST.rtable + 0.6, 1.4, -0.8], az: -4, el: 28, dist: 53 }, lit: 'rtab', look: {}, scene: 'rtable',
    fig: "一张路由表；度量值发生变化",
  },
  {
    kicker: '4.4', title: "追踪路由", sub: "traceroute 和 tracert",
    body: `
      <p class="lede"><b>traceroute</b>（Mac/Linux）和 <b>tracert</b>（Windows）是命令行工具，按每一跳的 IPv4 地址显示数据包从源网络到目的网络的路径。</p>
      <p>输出的每一行是一跳：它的 IP 地址或域名，以及到它的响应时间（这里是三次尝试）。</p>
      ${pre([`traceroute to ${M.TRACE.dest} (${M.TRACE.dest}), 30 hops max`, ...M.HOPS.map((_, i) => M.traceLine(i, false))])}
      <p>输出可以用来<b>数跳数</b>（这里是 ${M.HOPS.length} 跳）、找出<b>延迟</b>和找出<b>故障点</b>。响应时间在第 ${M.BIG_JUMP[0]} 跳大约跳升了 ${M.BIG_JUMP[1].toFixed(1)} ms：延迟出在第 ${M.BIG_JUMP[0] - 1} 跳与第 ${M.BIG_JUMP[0]} 跳之间的链路上（也许是一条长途链路）。图中的第二遍里，链路在第 ${M.TRACE.fail} 跳之后中断：第 ${M.TRACE.fail} 跳仍然有应答，之后的每一行都是 ${C('* * *')}，即没有回复。故障就在最后一个有应答的跳点之后。</p>`,
    cam: { target: [ST.trace, 2.0, -0.6], az: -4, el: 20, dist: 51 }, lit: 'tout', look: {}, scene: 'trace',
    fig: "traceroute，逐跳显示",
  },
  {
    kicker: '4.5', title: "被管理的网络内部的威胁", sub: "滥用、物理接触、横向移动",
    body: `
      <p class="lede">并非每种威胁都来自外部。在大型的被管理网络中，三种常见威胁的影响如下：</p>
      <p><b>用户的滥用。</b>未经授权的访问、数据暴露或服务中断，可能由意外或有意的滥用造成：有人访问超出其角色的资源、错误处理数据，或没有遵守安全流程。</p>
      <p><b>物理接触。</b>进入安全区域的人可以直接接触联网设备、窃取数据或破坏设备。<b>尾随</b>（tailgating）、<b>搭便车式进入</b>（piggybacking）以及笔记本电脑和服务器被盗，都绕过了物理访问控制，增加了内部受损的风险。</p>
      <p><b>横向移动。</b>当攻击者或恶意软件在网络中移动时，可能导致数据大范围泄露、服务中断或失去管理控制权。在缺少内部监控、访问控制边界或隔离措施的分段网络或大型网络中，这种情况更容易发生。</p>
      <p>图中，一台受感染的计算机在扁平网络中扩散到全部 ${M.LAT.n} 台。把网络在防火墙后分成两段后，同样的感染止步于 ${M.LAT.seg}：<b>网络分段</b>限制设备组之间的访问，并限制横向移动。</p>`,
    cam: { target: [ST.threat + 1.2, 0.4, 0], az: -4, el: 42, dist: 53 }, lit: 'fw', look: {}, scene: 'threat',
    fig: "横向移动被遏制",
  },
  {
    kicker: '4.5', title: "选择安全控制措施", sub: "政策、物理控制、访问",
    body: `
      <p class="lede">各组织会组合使用<b>安全控制措施</b>，以降低不同漏洞造成的影响。管理员权衡每种威胁发生的可能性和影响，选择成本合理、可扩展、适合所管理环境的控制措施。</p>
      <p><b>政策和规程</b>通过规定可接受的行为、规范系统和数据的使用方式，减少与用户相关的漏洞，从而减少错误配置、数据处理不当和不当访问：</p>
      ${tbl(['policy', 'defines'], M.POLICIES)}
      <p><b>物理控制</b>降低直接接触设备造成的影响：用围栏、摄像头和现场安保来威慑；用读卡器和门禁缓冲间来控制出入；把设备锁在安全的房间或服务器机柜里；给台式机和笔记本电脑装上线缆锁；以及培训员工识别并应对社会工程攻击。</p>
      <p><b>防范未经授权的访问：</b>强密码政策和账户锁定设置；<b>最小权限</b>原则；设备组之间的网络分段，以限制横向移动；用防火墙阻止未经授权的流量进入受保护的系统；以及用网络监控来发现可疑活动并发出警报。</p>`,
    cam: { target: [ST.threat + 4.8, 0.4, 0], az: -4, el: 40, dist: 40 }, lit: 'segd', look: {}, scene: 'threat',
    fig: "网段之间的防火墙",
  },
  {
    kicker: '4.5', title: "读懂 IDS 和 IPS 日志", sub: "威胁，以及并非攻击的问题",
    body: `
      <p class="lede"><b>IDS</b>（入侵检测系统）和 <b>IPS</b>（入侵防御系统）工具监视并分析流量，寻找可疑或恶意行为的迹象。IDS 监视流量，在检测到威胁时<b>发出警报</b>；IPS 检查流量，并能立即<b>拦截</b>可疑流量。</p>
      <p>图中，IDS 监视的是流量的一份副本，每遇到一个恶意数据包就发出一次警报；串联在线路中的 IPS 则把它们拦下。</p>
      <p>定期查看它们的日志，可以及早发现可疑活动，响应更快，也有助于完善安全政策、减少误报。一份假想的日志：</p>
      ${pre(M.LOG.map(([t, l, m]) => `${t}  ${l.padEnd(5)}  ${m}`))}
      ${tbl(["安全威胁的迹象", "性能或配置问题的迹象"], [["反复登录失败", "流量或数据包速率突然上升"], ["在营业时间之外的访问尝试", "频繁丢包或超时错误"], ["连接到已知的恶意 IP 地址", "协议被滥用或服务行为异常"], ["恶意软件特征码或可疑文件的警报", "反复连接失败或服务中断"], ["未经授权的网络扫描", '']])}
      <p>前 ${M.LOG.filter(l => l[3] === 'threat').length} 行提示有攻击者（红色）；后 ${M.LOG.filter(l => l[3] === 'performance').length} 行提示的是技术问题，不一定是谁造成的，但仍然影响可用性和可靠性（蓝色）。</p>`,
    cam: { target: [ST.ids, 1.8, -0.4], az: -4, el: 22, dist: 51 }, lit: 'ipswall', look: {}, scene: 'ids',
    fig: "IDS 发出警报；IPS 进行拦截",
  },
  {
    kicker: '4.5', title: "配置 VLAN", sub: "规划、ID、端口和检查",
    body: `
      <p class="lede"><b>VLAN</b>（虚拟局域网）按部门、用户角色或设备类型，在逻辑上把设备分成相互隔离的组。VLAN 限制广播流量、减少拥塞，并有助于限制对敏感系统的访问。不同 VLAN 中的设备除非启用了路由，否则无法通信。</p>
      <p>配置 VLAN 先要有一份<b>分段规划</b>，按功能或安全级别把用户或设备分组。每个 VLAN 有一个唯一的 <b>VLAN ID</b>，也可以起名字。设备通过连接到配置了该 ID 的交换机端口而加入某个 VLAN。框架中的家庭示例：</p>
      ${tbl(['VLAN', 'ports', 'devices'], M.VLANS.map(([id, , ps, d]) => [id, `${ps[0]}–${ps[ps.length - 1]}`, d]))}
      <p><b>接入端口</b>把一台设备连接到单个 VLAN；<b>中继端口</b>在交换机或路由器之间承载来自多个 VLAN 的流量。在交换机上，通过 CLI 或 GUI：创建 VLAN，给它指定 ID，并分配它的端口；连在这些端口上的设备会自动加入该 VLAN。</p>
      <p>验证时：同一 VLAN 中的设备应能互相访问，不同 VLAN 中的设备只有在配置了路由时才能互访，可用 ${C('ping')} 和 ${C('traceroute')} 来测试；${C("show vlan brief")} 列出每个 VLAN 及其端口。图中，各 VLAN 依次发出一次广播，只会到达它自己的端口。</p>`,
    cam: { target: [ST.vlan, 2.0, 0], az: -4, el: 22, dist: 46 }, lit: 'bcast', look: {}, scene: 'vlan',
    fig: "一台交换机上的四个 VLAN",
  },
  {
    kicker: '4.6', title: "IPv6", sub: "128 位，缩写书写",
    body: `
      <p class="lede"><b>IPv6</b> 的诞生，是为了支持联网设备的快速增长，并应对预计会出现的 IPv4 地址空间耗尽。</p>
      <p>一个 IPv6 地址有 <b>${B6.bits} 位</b>，通常分成 <b>${B6.hextets} 个十六位组</b>（hextet），每个 ${B6.per} 位，用十六进制书写，之间用冒号分隔。这样可以有 2<sup>${B6.bits}</sup> ≈ ${M.sci(M.SPACE6)} 个地址，足以让每台设备都有全球唯一、可路由的地址；IPv4 的 32 位只能有 2<sup>32</sup> = ${Number(M.SPACE4).toLocaleString('en-US')} 个。</p>
      <p><b>压缩</b>形式会去掉每个十六位组的前导零，并用两个冒号 ${C('::')} 代替一串全零的十六位组（一个地址中只能用一次，否则无法还原）。框架中的示例：</p>
      ${tbl(['full', 'compressed'], E6.map(a => [C(a), C(M.compress(a))]))}
      <p>图中每个地址先去掉前导零，然后它的零段（红色）收拢成 ${C('::')}。由于报头和路由过程得到简化，IPv6 传输数据也比 IPv4 更高效。</p>`,
    cam: { target: [ST.ipv6, 1.6, 0], az: -2, el: 4, dist: 32 }, lit: 'zrun', look: {}, scene: 'ipv6',
    fig: "一个压缩后的 IPv6 地址",
  },
  {
    kicker: '4.6', title: "为可靠性而设计", sub: "冗余、监控、控制措施、补丁",
    body: `
      <p class="lede"><b>冗余</b>通过准备好备用方案，在主系统出故障时仍能保持可靠。</p>
      <p>常见的策略有：用发电机或 <b>UPS</b>（不间断电源）提供备用电力；备用路由器和交换机；主 ISP 中断时使用移动网络或卫星互联网；以及定期备份关键数据。图中主路由器出故障，由备用路由器承载流量（蓝色）；ISP 中断，由移动链路承载；断电，由 UPS 让一切继续运行。</p>
      <p><b>监控和警报</b>工具通过快速发现故障或可疑活动来帮助保证可用性：图中每次故障都会发出警报。</p>
      <p>防火墙、入侵防御系统和访问控制等<b>安全控制措施</b>，降低了因攻击或错误配置而造成中断的风险。</p>
      <p>应用并记录<b>软件更新和补丁</b>，可以降低发生故障的风险，也能在确实发生中断时缩短恢复时间。</p>`,
    cam: { target: [ST.redund + 0.2, 0.8, 0], az: -4, el: 34, dist: 51 }, lit: 'flow', look: {}, scene: 'redund',
    fig: "接管工作的备份",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "一家商店的网络（收银终端、库存服务器、网关）连接到 ISP 路由器，并通过它们连接到支付服务器。", facts: () => [['devices', Object.keys(M.NET0.at).length], ['route', `${M.ROUTE0.length - 1} hops`]] },
  pay0: { text: "一笔刷卡支付发出（红色）和批准返回（蓝色），逐台路由器显示。", facts: () => [["单程跳数", M.ROUTE0.length - 1]] },
  conf: { text: `机密性：${M.CIA[0].means}。`, facts: () => M.CIA[0].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  integ: { text: `完整性：${M.CIA[1].means}。`, facts: () => M.CIA[1].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  avail: { text: `可用性：${M.CIA[2].means}。`, facts: () => M.CIA[2].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  triad: { text: "安全、可靠的网络通信依赖这三者。对它们的破坏往往同时发生，影响也更大。", facts: s => { const c = M.ciaAt(at(s, 'cia')); return [["现已损坏", c.on > 0.5 ? (c.k === 3 ? "三者皆有" : M.CIA[c.k].name) : 'none']]; } },
  txbars: { text: "一家假想商店在某个星期六每小时的刷卡支付笔数。", facts: () => [["全天", M.TX_DAY], ["最忙的一小时", `${M.clock(M.HOURS.from + M.HOURS.tx.indexOf(Math.max(...M.HOURS.tx)))}, ${Math.max(...M.HOURS.tx)}`]] },
  outwin: { text: `同样 ${M.OUT.len} 小时的中断，发生在两个不同时段。时间不同，影响不同。`, facts: () => [[`at ${M.clock(M.OUT.peak)}`, `${M.MISS_PEAK} missed`], [`at ${M.clock(M.OUT.low)}`, `${M.MISS_LOW} missed`]] },
  lan1: { text: "一个局域网（笔记本电脑、一部手机、兼作 DHCP 服务器的网关）和互联网上的一台 DNS 服务器。", facts: () => [['gateway', M.DHCP.gw], ["DNS 服务器", M.DHCP.dns]] },
  asks: { text: "DHCP 分配地址；DNS 把名称变成地址；ARP 找出与本地 IP 地址对应的 MAC 地址。", facts: s => { const a = M.addressAt(at(s, 'address')); return [['now', M.ADDR_STEPS[a.k][0]], ['', M.ADDR_STEPS[a.k][1]]]; } },
  card: { text: "笔记本电脑逐步了解到的信息。", facts: () => [["IP 地址", M.DHCP.ip], [M.DNS.name, M.DNS.ip], ["网关 MAC", M.MAC.gw]] },
  lanes2: { text: `每条通道：一个发送方、一条链路和一个接收方。第 ${M.TU.lost + 1} 块在两条通道上都丢了。`, facts: () => [['pieces', M.TU.n]] },
  tcp: { text: "TCP：面向连接。每个段都有确认；丢失的会被重发。适用于完整、准确的传输。", facts: () => [['delivered', `${M.TU.n} of ${M.TU.n}`], ["完成于", `${M.TCP_DONE.toFixed(1)} s`]] },
  udp: { text: "UDP：无连接。不确认，也不重发。适用于要求速度的场合：流媒体、网络游戏。", facts: () => [['delivered', `${M.TU.n - 1} of ${M.TU.n}`], ["完成于", `${M.UDP_DONE.toFixed(1)} s`]] },
  osi: { text: "OSI 模型：七层，按功能划分。", facts: () => M.OSI.map(([n, nm, pdu]) => [`${n} ${nm}`, pdu]) },
  tcpip: { text: "TCP/IP 模型：四层。网络接入层对应 OSI 第 1–2 层；网际层对应第 3 层；传输层对应第 4 层；应用层对应第 5–7 层。", facts: () => M.TCPIP.map(([nm, , pdu]) => [nm, pdu]) },
  pdu: { text: "协议数据单元：在传输层、网络层和数据链路层加上首部（数据链路层还加尾部），然后作为比特发送。", facts: s => { const o = M.osiAt(at(s, 'osi')); return [['layer', `${o.layer} · ${M.OSI[o.layer - 1][1]}`], ['PDU', M.OSI[o.layer - 1][2]]]; } },
  tstack: { text: "每一层有什么，从底层的线缆到顶层的软件。", facts: () => M.TLAYERS.map(([a, b]) => [a, b]) },
  checker: { text: "检查按方法规定的顺序一次一层地推进，直到找到故障。", facts: s => { const t = M.troubleAt(at(s, 'trouble')); return [['approach', M.APPROACH[t.k][0]], ["检查到故障所经过的层数", M.checksTo(M.APPROACH[t.k][2])]]; } },
  fs: { text: "一个 Linux 文件系统：根目录 /，以及嵌套在其中的目录。以点开头的名称是隐藏的。", facts: () => [["主目录", M.HOME], ["此处隐藏", '.bashrc, .profile']] },
  cwd: { text: "工作目录：命令运行的位置，也是相对路径的起点。", facts: s => { const c = M.cliAt(at(s, 'cli')), S = M.SESSION[c.k]; return [['now', c.move > 0.5 ? S.after : S.before]]; } },
  term: { text: "终端：显示工作目录的提示符、输入的命令，以及它的输出。", facts: s => { const c = M.cliAt(at(s, 'cli')); return [['command', M.SESSION[c.k].c], ['output', M.SESSION[c.k].out || "无：提示符会变化"]]; } },
  ends: { text: `本地设备，以及远程主机 ${M.SFTP.host}。`, facts: () => [['user', M.SFTP.user], ["远程主目录", M.SFTP.home]] },
  tunnel: { text: "一条 SSH 连接：包括凭据在内的所有数据，在两端之间都被加密。", facts: () => [['port', M.SFTP.port], ["使用者", "SSH 和 SFTP"]] },
  files: { text: "get 把文件从远程设备下载到本地设备；put 把文件从本地上传到远程。", facts: () => [['get', M.SFTP.get], ['put', M.SFTP.put]] },
  term2: { text: "在本地 CLI 中输入的 SFTP 会话。输入密码时不显示出来。", facts: () => [['connect', `sftp ${M.SFTP.user}@${M.SFTP.host}`]] },
  lan2: { text: `一个家庭网络 ${M.netOf(N.priv, N.mask)}/${M.prefix(N.mask)}，位于只有一个公共地址的网关之后。`, facts: () => [['private', `${N.priv}, ${N.peer}`], ['public', N.pub]] },
  natpk: { text: "外发时，网关把私有的源地址换成它的公共地址；入站时，再把目的地址转换回去。", facts: s => { const n = M.natAt(at(s, 'nat')); return [['now', n.back > 0 ? `回复给 ${N.pub} → ${N.priv}` : `来自 ${N.priv} → ${N.pub}`]]; } },
  rnet: { text: "由链路连接的路由器，每条链路都有度量值。度量值越低，路由越高效。", facts: () => G_R.links.filter(([, b]) => b !== 'D').map(([a, b]) => [`${a}–${b}`, M.COST[M.ekey(a, b)]]) },
  rpath: { text: "总度量值最低的路由。度量值变化时，它也会变。", facts: s => { const r = M.rtableAt(at(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return [['route', arrow(b.p)], ['metric', b.cost]]; } },
  rtab: { text: "R1 的路由表：同一个目的网络有两个条目。使用度量值较低的那个。", facts: s => { const j = M.rtableAt(at(s, 'rtable')).jam, c = j ? M.COST_JAM : M.COST; return [["经由 R2", M.metricVia('R2', c)], ["经由 R3", M.metricVia('R3', c)]]; } },
  hops: { text: "从你的计算机出发的路径：网关、ISP 路由器、目的地。", facts: () => [['hops', M.HOPS.length]] },
  tfail: { text: `一条在第 ${M.TRACE.fail} 跳之后中断的链路：再往后的跳点都不会应答。`, facts: () => [["最后一个应答的跳点", `${M.TRACE.fail}: ${M.HOPS[M.TRACE.fail - 1][0]}`]] },
  tout: { text: "traceroute 的输出：每跳一行，包含它的地址和三个响应时间。", facts: () => [['hops', M.HOPS.length], ["最大跳升", `第 ${M.BIG_JUMP[0]} 跳，+${M.BIG_JUMP[1].toFixed(1)} ms`]] },
  flat: { text: "扁平网络：网络内部没有任何东西能阻止受损的设备访问其他设备。", facts: s => [['compromised', `${M.infected(at(s, 'threat'), false)} of ${M.LAT.n}`]] },
  segd: { text: "同样的设备分成两个网段，中间有一道访问控制边界。", facts: s => [['compromised', `${M.infected(at(s, 'threat'), true)} of ${M.LAT.n}`]] },
  fw: { text: "网段之间的防火墙阻止未经授权的流量，把入侵控制在局部。", facts: () => [['limits', "横向移动"]] },
  line: { text: "从互联网到网络交换机的流量。", facts: () => [['packets', M.STREAM.n], ['malicious', M.STREAM.bad.length]] },
  idsbox: { text: "IDS 监视流量，在检测到威胁时发出警报。它不会拦截流量。", facts: () => [['action', 'alert']] },
  ipswall: { text: "IPS 串联在线路中检查流量，能立即拦截可疑流量。", facts: () => [['action', 'block']] },
  stream: { text: "数据包：正常的（纸色）和恶意的（红色）。", facts: () => [['malicious', M.STREAM.bad.map(i => `packet ${i + 1}`).join(', ')]] },
  log: { text: "日志行：威胁的迹象（红色）以及性能或配置问题的迹象（蓝色）。", facts: () => [['threat', M.LOG.filter(l => l[3] === 'threat').length], ['performance', M.LOG.filter(l => l[3] === 'performance').length]] },
  switch: { text: `一台有 ${M.PORTS} 个接入端口的交换机，每个端口都配置了 VLAN ID。`, facts: () => M.VLANS.map(([id, nm, ps]) => [`VLAN ${id} ${nm}`, `ports ${ps.join(', ')}`]) },
  vdevs: { text: "按功能分组的设备：办公、智能和物联网、媒体、家庭。", facts: () => M.VLANS.map(([id, , , d]) => [`VLAN ${id}`, d]) },
  bcast: { text: "广播只会到达发送方所在 VLAN 的端口。", facts: s => { const v = M.vlanAt(at(s, 'vlan')); return [["来自端口", v.from], ['VLAN', M.vlanOf(v.from)]]; } },
  vbrief: { text: "show vlan brief：每个 VLAN、它的名称和状态，以及它的端口。", facts: () => [['VLANs', M.VLANS.length]] },
  hextets: { text: `${B6.hextets} 个十六位组，每个 ${B6.per} 位，用十六进制表示。`, facts: s => { const v = M.ipv6At(at(s, 'ipv6')); return [['full', E6[v.k]], ['compressed', M.compress(E6[v.k])]]; } },
  zrun: { text: "最长的一串全零十六位组，被 :: 取代（每个地址只能用一次）。", facts: () => [['addresses', `2^${B6.bits}`]] },
  rnet2: { text: "一台交换机、两台路由器、两条通往互联网的路。", facts: () => [['routers', 2], ["出路", 2]] },
  ups: { text: "不间断电源：市电中断时提供备用电力。", facts: s => [['power', M.redundAt(at(s, 'redund')).k === 3 ? "来自 UPS" : 'mains']] },
  failpt: { text: "循环中这个阶段出故障的部分。", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['stage', M.FAILS[r.k][0]], ["接管的部分", M.FAILS[r.k][1]]]; } },
  flow: { text: "从网络到互联网的流量：走常规路径时是红色，走备用路径时是蓝色。", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['route', arrow(M.RED_ROUTES[r.k])]]; } },
};
