// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, address and rule comes from model.js. Every organization, address, MAC, name and log
// is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const rules = (rs, pre0 = "规则") => rs.map((r, i) => `${pre0} ${i + 1}: ${M.ruleText(r)}`);
const N = M.NET, A = M.ARP, F = M.FLOOD, D = M.DNS, Sm = M.SMURF, W = M.WIFI;
const [PK0, PK1, PK2] = M.NET_PK;
const full = M.macTable(M.RUN.flood * 0.8, false), safe = M.macTable(M.RUN.flood * 0.8, true);
const ai = [M.AI.lo, 50, M.AI.hi].map(th => [th, M.aiCounts(th)]);
const out = M.ANOM.today.map((v, i) => [i, v]).filter(([i]) => M.ANOM_OUT[i]);

export const PAGES = [
  {
    kicker: "第 3 章", title: "保护网络安全", sub: "针对网络的攻击、阻止它们的控制措施，以及如何检测它们",
    body: `
      <p class="lede">在设备之间移动的数据给攻击者提供了新的突破口。防御者要决定网络如何<b>划分</b>、<b>防火墙</b>设在何处，以及它们<b>监视</b>什么。</p>
      <p>图中（一个假设的组织），一台 Web 服务器位于两道防火墙之间的<b>屏蔽子网</b>中。防火墙 A 放行 ${esc(PK0.name)}（${M.pkText(PK0.p)}）。它拒绝 ${esc(PK1.name)}。而且如果这台 Web 服务器哪天被攻陷，防火墙 B 仍然会拒绝 ${esc(PK2.name)}。</p>
      <p>本章是 AP Cybersecurity 的第 3 单元，<b>保护网络安全</b>（约 26 个课时）：常见的网络攻击及其带来的风险（3.1）、管理控制与无线安全（3.2）、网络分段（3.3）、防火墙及其规则（3.4），以及用自动化工具和日志文件检测网络攻击（3.5）。</p>
      <p>考试按技能而非单元分配权重：分析风险、缓解风险和检测攻击，各占 25–40%。这三项在这里都有体现：判断网络漏洞带来的风险、配置防火墙，以及在日志中找出攻击。</p>
    `,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 34, dist: 60 }, lit: 'dmz', look: {}, scene: 'net',
    fig: "两道防火墙之间的屏蔽子网",
  },
  {
    kicker: '3.1', title: "ARP 投毒", sub: "局域网上的路径内攻击",
    body: `
      <p class="lede">默认网关使用<b>地址解析协议（ARP）</b>建立一张表，把每个 IP 地址与一个 MAC 地址配对。数据帧会发往表中所指的那个 MAC。</p>
      <p>在 <b>ARP 投毒</b>攻击中，攻击者向默认网关发送伪造的 ARP 数据包。它们把目标的 IP 地址与攻击者的 MAC 地址关联起来，于是攻击者的设备收到了本该发给目标的流量。以这种方式伪造 MAC 地址称为 <b>MAC 欺骗</b>。</p>
      ${pre(["IP 地址      MAC 地址", `${A.gw.ip.padEnd(15)} ${A.gw.mac}`, `${A.target.ip.padEnd(15)} ${A.attacker.mac}`, `${A.attacker.ip.padEnd(15)} ${A.attacker.mac}`], { r: [2, 3] })}
      <p>图中（假设），${A.forged} 条伪造的回复声称“${A.target.ip} is-at ${A.attacker.mac}”。网关中笔记本电脑那一行现在存的是攻击者的 MAC，所以发往 ${A.target.ip} 的数据帧绕道经过攻击者，攻击者留下副本后再转发出去。</p>
      <p>这是一种<b>路径内攻击</b>（中间人攻击）：攻击者位于两方之间的数据流中，截获双方的数据，在转发之前复制或篡改。双方都以为自己是在直接与对方通信。</p>
      <p>破绽就在表里：<b>两个 IP 地址对应同一个 MAC</b>。</p>
    `,
    cam: { target: [ST.arp, 1.4, 0], az: -4, el: 22, dist: 50 }, lit: 'arpattacker', look: {}, scene: 'arp',
    fig: "伪造的回复改写了 ARP 表",
  },
  {
    kicker: '3.1', title: "MAC 泛洪", sub: "迫使交换机进行广播",
    body: `
      <p class="lede">交换机会学习哪个 MAC 地址位于哪个端口，并让每个数据帧只从一个端口发出。它的 MAC 地址表大小是固定的。</p>
      <p>在 <b>MAC 泛洪</b>攻击中，攻击者向交换机发送大量以太网帧，每个帧来自不同的 MAC 地址。图中（假设）表里能容纳 ${F.cap} 个地址。端口 ${F.port} 上的攻击者用编造的地址发送了 ${F.fakes} 个帧，于是真实的表项被挤了出去（${F.cap} 行中有 ${full.rows.filter(r => r.fake).length} 行是假的）。</p>
      <p>交换机不再知道 PC 3 在哪里。PC 1 向 PC 3 发送数据帧时，交换机退回到广播方式：该帧从<b>每一个</b>端口发出，攻击者也得到一份副本。</p>
      <p>一旦数据帧被广播，攻击者就可以收集所有数据帧，这可能暴露敏感信息。这就是<b>窃听</b>（或<b>嗅探</b>）：截获传输中的数据，并记录、复制。</p>
      <p>实际接入开放数据端口的攻击者可以做到这一点，也可以发起 DoS 攻击或欺骗 MAC 地址，除非交换机上启用了<b>端口安全</b>（3.3）。</p>
    `,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'flooder', look: { ps: 0 }, scene: 'flood',
    fig: "被假地址填满的 MAC 表",
  },
  {
    kicker: '3.1', title: "DNS 投毒", sub: "被植入的记录，一个假的登录页面",
    body: `
      <p class="lede">浏览器会向 DNS 服务器询问某个名称对应的 IP 地址。服务器上存的是哪条记录，浏览器就去哪里。</p>
      <p>在 <b>DNS 投毒</b>攻击中，攻击者假冒权威名称服务器（NS），在 DNS 服务器上植入一条假的 DNS 记录。询问该名称的浏览器被重定向到一个为窃取凭据而建的恶意网站。</p>
      ${pre([`更改前：${D.name}  A  ${D.real}`, `更改后：${D.name}  A  ${D.fake}`], { r: [1] })}
      <p>图中（假设），第一次访问到达的是位于 ${D.real} 的真实网站。随后攻击者植入一条记录，把 ${D.name} 指向 ${D.fake}。下一次查询返回的就是假地址，用户在一个外观相似的页面上键入了用户名和密码。</p>
      <p>这就是<b>凭据收割</b>：攻击者架设一个看起来和真站点一样的假登录站点，用户输入真实凭据，攻击者截获并使用它们。</p>
      <p>DNS 投毒很难检测。有一个迹象出现在真实站点一侧：组织网站的流量突然出现无法解释的<b>下降</b>，就应当检查它的 DNS 记录。</p>
    `,
    cam: { target: [ST.dns - 0.5, 1.4, 0], az: -4, el: 24, dist: 56 }, lit: 'fakesite', look: {}, scene: 'dns',
    fig: "一条被植入的 DNS 记录",
  },
  {
    kicker: '3.1', title: "Smurf 攻击与拒绝服务", sub: "一个请求，每台设备都回复",
    body: `
      <p class="lede"><b>拒绝服务（DoS）</b>攻击使授权用户无法使用某个系统或资源。<b>Smurf 攻击</b>试图用互联网控制消息协议（ICMP）请求来做到这一点。</p>
      <p>攻击者向网络的<b>广播地址</b>发送 ICMP 请求，请求中的源地址是<b>受害者的</b>地址。网关把每个请求传给网络上的每台设备，而每台设备都向受害者回复。</p>
      ${pre([`ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`], { r: [0, 1, 2] })}
      <p>图中（假设），网络 ${Sm.net} 有 ${Sm.hosts} 台设备。攻击者的每一个请求（共 ${Sm.sent} 个）都变成 ${Sm.hosts} 个回复，所以受害者收到 ${Sm.sent} × ${Sm.hosts} = ${M.SMURF_REPLIES}。在有数百台设备的真实网络上，这种洪流会阻塞合法的消息。</p>
      <p>当多台设备同时攻击同一目标时，就是<b>分布式拒绝服务（DDoS）</b>攻击。</p>
    `,
    cam: { target: [ST.smurf + 0.6, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'smurfadv', look: {}, scene: 'smurf',
    fig: "一次 smurf 攻击向外扇出",
  },
  {
    kicker: '3.1', title: "攻击者如何进入", sub: "防火墙、端口、信号与横向移动",
    body: `
      <p class="lede">每个网络漏洞都能让攻击者窃取、干扰或破坏网络通信。</p>
      <p><b>缺失或配置错误的防火墙</b>：攻击者可以送入恶意流量来淹没网络（DoS）、探明其内部结构，或伪装成合法设备。</p>
      <p><b>横向移动</b>：已攻陷一台设备的攻击者，常常利用这一访问权限攻陷局域网（LAN）上的其他设备。</p>
      <p><b>开放的数据端口</b>：除非启用了端口安全，否则接入交换机端口就能访问 LAN。攻击者还可以把一个无线接入点插到开放端口上，造成<b>流氓接入点</b>：可能从建筑物外直接无线接入 LAN，绕过所有防火墙。</p>
      <p><b>泄漏到建筑物外的信号</b>：图中（假设）接入点的覆盖范围约 ${W.reach} 米，位于 ${M.WIFI_DOUT.toFixed(1)} 米外的外人能听到它的信标帧（SSID ${c(W.ssid)}，${W.enc}）。攻击者可以由此了解该网络，并尝试窃听和密码学攻击，包括试图破解无线加密。</p>
      <p><b>不对设备和用户进行身份验证的网络</b>让攻击者更容易加入并从内部发动攻击。</p>
    `,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'outsider', look: { secure: 0 }, scene: 'wifi',
    fig: "信号泄漏到外面，以及一个流氓接入点",
  },
  {
    kicker: '3.1', title: "网络漏洞带来的风险", sub: "高、中、低",
    body: `
      <p class="lede">网络漏洞可能让攻击者拦截和篡改传输中的数据、发起 DoS 攻击，或横向移动到更敏感或更关键的系统：对机密性、完整性和可用性构成风险。</p>
      <p>风险结合了漏洞被利用的可能性与其影响的严重程度。利用网络漏洞往往需要高深的技术能力和知识，这会降低可能性。CED 中的三个例子：</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(([lvl, ex, , , why]) => [lvl, ex, why]))}
      <p><b>高</b>风险让攻击者能轻而易举地造成重大影响，例如截获流量、伪装成合法设备或发起 DoS 攻击。<b>中</b>风险可能让攻击者获知网络上系统或设备的信息。<b>低</b>风险难以被利用，造成的负面影响也很可能极小。</p>
      <p><b>自动化漏洞扫描器</b>检查网络、设备和应用程序中的已知漏洞并生成报告，报告中通常列出每个漏洞的严重程度和缓解建议。</p>
    `,
    cam: { target: [ST.risk, 1.8, 0], az: -4, el: 16, dist: 44 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "三个网络漏洞，按风险排序",
  },
  {
    kicker: '3.2', title: "管理控制", sub: "路由器、交换机、VPN 与无线策略",
    body: `
      <p class="lede">安全策略为某一类网络设备设定<b>最低配置标准</b>。这些属于管理控制。</p>
      ${tbl(['policy', "可能包括"], [
        ["路由器安全", "禁止本地用户账户（登录通过获批的认证服务器进行）；禁用 Telnet 等不必要的服务；要求设置防火墙（可以是单独的设备）"],
        ["交换机安全", "禁止本地用户账户；要求启用端口安全；使用 MAC 过滤"],
        ['VPN', "哪些角色可以使用 VPN 访问内部网络；身份验证要求（公钥/私钥系统或 MFA）；禁止分流隧道"],
        ["无线安全", "通过可扩展认证协议（EAP）向获批的服务器进行认证；用不低于最小密钥长度的 AES 加密所有无线流量；禁用信标帧"],
      ])}
      <p><b>虚拟专用网络（VPN）</b>通过加密隧道把远程员工的流量送到组织。使用<b>分流隧道</b>（双隧道）时，笔记本电脑的部分流量会绕开隧道、直接进入互联网，如图中循环的后半段所示；VPN 策略禁止这样做。</p>
    `,
    cam: { target: [ST.vpn, 1.6, 0], az: -4, el: 26, dist: 56 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "一条 VPN 隧道和一条分流隧道",
  },
  {
    kicker: '3.2', title: "无线安全", sub: "配置一个接入点",
    body: `
      <p class="lede">还是之前那栋建筑，这次接入点已完成配置。下面每一项设置都是 CED 点名提到的。</p>
      <p><b>禁用信标帧。</b>关闭信标广播，攻击者就更难找到这个网络并了解它的基本属性。</p>
      <p><b>控制方向和信号强度</b>，使信号不超出它应覆盖的空间。图中覆盖范围从 ${W.reach} 米降到 ${W.cut} 米，位于最近一堵墙（距 ${M.WIFI_WALL} 米）之内，而 ${M.WIFI_DOUT.toFixed(1)} 米外的外人再也听不到它。</p>
      <p><b>启用强加密</b>，使被拦截的无线帧无法读取。WEP、WPS 和最初的 WPA 存在已知漏洞，不安全；<b>WPA3</b> 是目前最强的。图中从 ${W.enc} 换成了 ${W.strong}。</p>
      <p><b>启用 MAC 过滤</b>，把未经授权的设备挡在网络之外，并<b>要求用户在加入时进行身份验证</b>。</p>
    `,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'wap', look: { secure: 1 }, scene: 'wifi',
    fig: "信号被控制在室内",
  },
  {
    kicker: '3.3', title: "网络分段", sub: "子网、VLAN 与屏蔽子网",
    body: `
      <p class="lede"><b>网络分段</b>把网络划分为更小、相互隔离的段或子网络（<b>子网</b>）。</p>
      <p>图中，设备 1 上的恶意软件一次传播一台设备。在扁平网络中，它到达全部 ${M.SEG.n} 台。划分为 ${M.SUBNETS.join(' and ')} 之后，它只到达自己子网中的那 ${M.exposed(true)} 台。划分网络可以隔离流量，所以对一个子网的攻击无法到达另一个子网中的设备，一次入侵暴露的设备也更少。</p>
      <p>三种技术：</p>
      <p><b>子网划分</b>根据 IP 编址创建子网。</p>
      <p><b>VLAN</b>：交换机可以在逻辑上隔离物理上连接在同一些中心交换机上的设备。</p>
      <p><b>屏蔽子网</b>（非军事区，DMZ）由防火墙区域和规则构成，位于互联网等公共网络与内部网络之间。它通常是较低的安全区域，存放组织面向公众的资源，例如本章第一张图中的 Web 服务器。</p>
      <p>各个分段可以适用不同的策略和控制措施：较高安全区域和较低安全区域。</p>
    `,
    cam: { target: [ST.seg + 1, 0.6, 0], az: -4, el: 46, dist: 66 }, lit: 'segmented', look: {}, scene: 'seg',
    fig: "扁平网络与分段网络中的一次入侵",
  },
  {
    kicker: '3.3', title: "端口安全", sub: "限制每个交换机端口上的地址数",
    body: `
      <p class="lede">交换机上的端口安全通过限制每个交换机端口可分配的地址数量来防止 MAC 泛洪。</p>
      <p>与 3.1 中是同一台交换机、同样的 ${F.fakes} 个假帧，只是现在端口安全被设为每个端口 ${F.maxPerPort} 个地址。端口 ${F.port} 学到 ${F.maxPerPort} 个后就被关闭；其余的被丢弃。</p>
      ${tbl(['', "已用行数", "假行数", "是否仍知道 PC 3？"], [
        ["没有端口安全", `${full.rows.length} of ${F.cap}`, full.rows.filter(r => r.fake).length, full.rows.some(r => r.nm === 'PC 3') ? 'yes' : "否：数据帧被泛洪"],
        [`端口安全（每个端口 ${F.maxPerPort} 个）`, `${safe.rows.length} of ${F.cap}`, safe.rows.filter(r => r.fake).length, safe.rows.some(r => r.nm === 'PC 3') ? "是：只送达一个端口" : 'no'],
      ])}
      <p>表永远不会被填满，所以 PC 1 发给 PC 3 的数据帧只会送到 PC 3 的端口。交换机安全策略（3.2）可以要求每台交换机都启用端口安全。</p>
    `,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'switch', look: { ps: 1 }, scene: 'flood',
    fig: "端口安全关闭了泛洪的端口",
  },
  {
    kicker: '3.4', title: "防火墙的种类", sub: "无状态、有状态、下一代",
    body: `
      <p class="lede"><b>防火墙</b>允许或拒绝进出网络的流量。它是软件，可以部署在独立设备上，也可以内置于路由器等其他设备中。</p>
      <p><b>无状态</b>防火墙根据数据包报头中的内容进行过滤：IP 地址、端口和协议。</p>
      <p><b>有状态</b>防火墙（动态包过滤）还会跟踪通过它的<b>连接状态</b>，因此可以按与连接相关的规则过滤：对进出的内容有更多控制。</p>
      <p><b>下一代防火墙（NGFW）</b>两者兼备，并增加了高级功能：入侵防御、深度包检测，以及按应用类型过滤。</p>
      ${tbl(["数据包（假设）", ...M.FW_TYPES.map(t => t[0])], M.FW_PKS.map(p => [esc(p.name), ...M.FW_TYPES.map((_, i) => (M.fwPass(i, p) ? 'passes' : "<b>已丢弃</b>"))]))}
      <p>图中每个数据包的报头都是规则允许的。只有有状态防火墙和 NGFW 能发现那个伪造的回复不属于任何连接，也只有 NGFW 会查看被允许会话的内部。</p>
    `,
    cam: { target: [ST.fw + 0.4, 0.8, 0], az: -4, el: 34, dist: 52 }, lit: 'ngfw', look: {}, scene: 'fw',
    fig: "三种防火墙，三个数据包",
  },
  {
    kicker: '3.4', title: "访问控制列表", sub: "按顺序检查；第一个匹配的决定结果",
    body: `
      <p class="lede">网络管理员会编写<b>访问控制列表（ACL）</b>：防火墙用来允许或拒绝入站和出站流量的规则。</p>
      <p>一条典型规则会指明<b>方向</b>（入站或出站）、<b>条件</b>（IP 地址、逻辑端口、服务或应用程序）和<b>动作</b>（允许或拒绝）。规则<b>按顺序检查</b>，执行第一条匹配的规则。</p>
      ${pre(rules(M.ACL))}
      ${tbl(["入站数据包", "首个匹配", 'result'], M.ACL_PK.map((p, i) => [M.pkText(p), `rule ${M.ACL_HIT[i] + 1}`, M.ACL[M.ACL_HIT[i]].act]))}
      <p>${M.ACL_PK[1].from} 想要访问 443 端口，规则 2 允许这样做，但规则 1 先匹配：它的整个网段 ${M.ACL[0].from} 都被拒绝。最后一条规则拒绝之前没有任何规则允许的一切。</p>
    `,
    cam: { target: [ST.acl, 2.0, 0], az: -4, el: 16, dist: 50 }, lit: 'acltable', look: {}, scene: 'acl',
    fig: "从上往下读取的 ACL",
  },
  {
    kicker: '3.4', title: "规则顺序", sub: "同样的规则，不同的结果",
    body: `
      <p class="lede">规则按顺序应用，所以改变一组规则的顺序，就可能改变哪些流量被允许或拒绝。</p>
      <p>CED 中的例子允许 SSH，并拒绝其他入站 TCP：</p>
      ${pre(rules(M.ORDER[0]))}
      <p>顺序颠倒后，拒绝规则最先匹配，会阻止<b>所有</b>入站 TCP，包括 SSH：</p>
      ${pre(rules(M.ORDER[1]))}
      ${tbl(['packet', "CED 的顺序", 'reversed'], M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p), M.decide(M.ORDER[1], p)]))}
      <p>由此得出的经验法则：把具体的例外放在它们所属的宽泛规则之上，并且每当添加规则时，都要考虑过滤优先级的先后。</p>
    `,
    cam: { target: [ST.order + 0.4, 2.2, 0], az: -4, el: 16, dist: 62 }, lit: 'order2', look: {}, scene: 'order',
    fig: "两条规则，两种顺序",
  },
  {
    kicker: '3.4', title: "放置并配置防火墙", sub: "每个网段、每条入口都设一道防火墙",
    body: `
      <p class="lede">网络的每个网段都应有一道防火墙来控制进出该网段的数据，内部网络与公共互联网之间的每一个入口和出口也应如此。</p>
      <p>不同网段可能因其中的数据和服务不同而需要不同的安全性，所以每道防火墙的安全级别是独立设定的。需求规定哪些来源或去往哪些目的地的流量被允许或拒绝；规则再按源或目的端口或 IP 地址、服务、协议或应用程序进行过滤。</p>
      <p><b>防火墙 A</b>（假设的需求：外部人员可以通过 HTTPS 访问 Web 服务器，其他一概不行）：</p>
      ${pre(rules(M.FW_A))}
      <p><b>防火墙 B</b>（只有内部网络 ${N.lan} 上的设备才可以访问文件服务器 ${N.file}）：</p>
      ${pre(rules(M.FW_B))}
      ${tbl(['packet', "由谁决定", 'result'], M.NET_PK.map(k => [esc(k.name), `防火墙 ${k.fw}，规则 ${k.rule + 1}`, k.verdict]))}
      <p>CED 自己的例子读法相同：“Allow inbound TCP port 22 from ALL”允许来自任何地方的 SSH 进入；“Deny inbound TCP port 80 from 192.168.1.0/24”阻止来自 192.168.1.0 至 192.168.1.255 的 Web 流量。</p>
    `,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 46, dist: 62 }, lit: 'fwB', look: {}, scene: 'net',
    fig: "两道防火墙，各自独立设置",
  },
  {
    kicker: '3.5', title: "自动化检测工具", sub: "NIDS、NIPS 与 SIEM",
    body: `
      <p class="lede">自动化检测工具分析从网络及其设备（交换机和路由器、服务器、防火墙、用户计算机）收集的数据，这些数据常汇集在<b>日志文件</b>中。</p>
      <p><b>网络入侵检测系统（NIDS）</b>分析这些数据，判断网络上是否正在发生恶意活动。检测到攻击时，它会<b>生成警报</b>。图中 NIDS 监视的是流量的副本：恶意数据包触发了警报，但仍然到达了服务器。</p>
      <p><b>网络入侵防御系统（NIPS）</b>做同样的分析，还能<b>缓解或中止</b>攻击：关闭端口、封锁特定的 IP 或 MAC 地址，或拒绝特定的协议。图中它位于通路上，拦下了这个数据包。</p>
      <p><b>安全信息与事件管理（SIEM）</b>系统从许多来源（防火墙、NIDS/NIPS、设备日志、应用程序日志）收集并分析数据，寻找可能表明攻击的模式，并发出警报。安全分析员调查每条警报，判断它是否为真正的威胁，然后按标准操作流程予以解决或上报。</p>
    `,
    cam: { target: [ST.ids + 0.8, 0.8, 0], az: -4, el: 34, dist: 62 }, lit: 'nips', look: {}, scene: 'ids',
    fig: "NIDS 发出警报，NIPS 加以阻断",
  },
  {
    kicker: '3.5', title: "威胁检测中的 AI", sub: "一个概率，和一个阈值",
    body: `
      <p class="lede">计算机会记录用户的每一个操作，防火墙、IDS、IPS 和其他传感器会记录经过它们的所有流量。一个中等规模的组织每天要记录数百万甚至数千万个数据点：超出任何人类团队的分析能力。</p>
      <p>威胁检测团队构建 AI 算法，分析海量数据，并把模式分类为恶意或正常。这些模型是<b>概率性</b>的：它们给出一个百分比，即某件事是恶意的可能性。</p>
      <p>每个组织会为触发警报的可能性设定自己的<b>阈值</b>。图中（假设：${M.AI.benign.length + M.AI.bad.length} 个事件，其中 ${M.AI.bad.length} 个是攻击），阈值从 ${M.AI.lo}% 扫到 ${M.AI.hi}%：</p>
      ${tbl(['threshold', 'alerts', "误报", "漏掉的攻击"], ai.map(([th, k]) => [`${th}%`, k.alerts, k.falseAlerts, k.missed]))}
      <p>设得<b>太高</b>，真正的攻击会漏检。设得<b>太低</b>，安全团队会被虚假警报淹没。</p>
    `,
    cam: { target: [ST.ai + 0.4, 1.9, 0], az: -2, el: 8, dist: 46 }, lit: 'threshold', look: {}, scene: 'ai',
    fig: "评分与不断调整的阈值",
  },
  {
    kicker: '3.5', title: "签名、异常或混合", sub: "选择检测方法并权衡其影响",
    body: `
      <p class="lede"><b>基于签名的</b>检测将数据与已知入侵指标（IoC）数据库（称为<b>签名</b>）比对。<b>基于异常的</b>检测则将数据与在未被入侵的系统上记录的<b>基线</b>比对，并对超出容差范围的数据类型或数据量发出警报。</p>
      <p>图中，签名检查器抓住了已知攻击（${M.SIG.pks[1][0]} 在它的数据库中），却漏掉了新型攻击：它还没有对应的签名。异常图表（假设，基线 ±${M.ANOM.tol * 100}%）标记了第 ${list(out.map(([i]) => i + 1))} 小时，其值为 ${list(out.map(([, v]) => v))}，而基线为 ${list(out.map(([i]) => M.ANOM.base[i]))}。</p>
      <p>按 CED 的标准选择方法：</p>
      ${tbl(['criterion', "指向"], [
        ["流量很大", "签名：效率更高，运行更快"],
        ["流量模式稳定", "异常：依赖这一点"],
        ["敏感或关键的数据或服务", "混合：两种方法结合"],
        ["很可能出现新型攻击", "异常（签名检测不出新型攻击），当混合方式成本过高时"],
      ])}
      <p>权衡其影响：<b>速度</b>，签名检测更快，因此响应更快。<b>成本</b>：异常检测需要更昂贵的硬件，混合方式最贵。<b>误报</b>：签名检测几乎没有；异常检测和混合方式更多，会浪费时间，并导致<b>警报疲劳</b>，即响应人员在调查前就假定警报是假的。<b>漏报</b>：签名系统更容易被绕过，漏掉的攻击可能导致损失、伤害、中断或破坏。签名数据库必须随最新的 IoC 保持更新。</p>
    `,
    cam: { target: [ST.sig - 0.5, 2.0, 0], az: -2, el: 14, dist: 66 }, lit: 'sigdb', look: {}, scene: 'sig',
    fig: "已知攻击被抓住，新型攻击被漏掉",
  },
  {
    kicker: '3.5', title: "日志中的指标", sub: "每种网络攻击留下的痕迹",
    body: `
      <p class="lede">网络 IoC 出现在网络流量中，常见于数据包捕获文件：体现在源和目的 IP 地址、端口和协议上。</p>
      ${pre(M.LOG.map(([t, l], i) => `${String(i + 1).padStart(2)}  ${t}  ${l}`), { r: M.IOC.flatMap(([ls]) => ls) })}
      ${tbl(['lines', 'indicator'], M.IOC.map(([ls, what]) => [ls.map(i => i + 1).join(', '), esc(what)]))}
      <p>CED 中的网络 IoC 有：与已知恶意 IP 地址的连接；<b>未经授权的网络扫描</b>（第 ${M.IOC[0][0].map(i => i + 1).join(', ')} 行：一个来源在几秒内扫描端口 ${M.SCAN_PORTS.join(', ')}）；流量异常激增或变慢；以及<b>端口与应用程序不匹配的流量</b>。</p>
      ${tbl(['attack', "如何检测"], [
        ["恶意双胞胎", "定期扫描看起来可疑或与本地合法 SSID 相似的 SSID；通过信号三角定位找到并禁用该接入点"],
        ['jamming', "同一物理空间内没有无线设备能够连接；扫描无线频段内的电磁（EM）噪声"],
        ["ARP 投毒", "异常的 ARP 消息，尤其是重复的 MAC 地址；检查默认网关的 ARP 表"],
        ["MAC 泛洪", "带有不同 MAC 地址的以太网帧意外激增；检查交换机的 MAC 表"],
        ["DNS 投毒", "难以检测；网站流量突然出现无法解释的下降，就应检查 DNS 记录"],
        ['smurf', "发往广播地址的 ICMP 请求突然增多"],
      ])}
    `,
    cam: { target: [ST.log - 0.6, 2.4, 0], az: -2, el: 6, dist: 56 }, lit: 'netlog', look: {}, scene: 'log',
    fig: "一份网络日志，逐项指标来看",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  inet: { text: "公共互联网：顾客和攻击者都在其中（假设的地址）。", facts: () => [['customer', N.customer], ['adversary', N.attacker]] },
  fwA: { text: "防火墙 A，位于互联网与屏蔽子网之间：只有发往 Web 服务器的 HTTPS 能进入。", facts: () => rules(M.FW_A).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  dmz: { text: "屏蔽子网（DMZ）：位于防火墙之后，但仍可从外部访问。它存放面向公众的 Web 服务器，与内部网络分隔开。", facts: () => [["Web 服务器", N.web], ['zone', "较低安全级别"]] },
  fwB: { text: "防火墙 B，位于 LAN 之前：更严格。任何从 LAN 之外发起的流量都到不了文件服务器，即使来自屏蔽子网也不行。", facts: () => rules(M.FW_B).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  lan: { text: "内部 LAN：员工计算机和存放敏感记录的文件服务器。", facts: () => [['network', N.lan], ["文件服务器", N.file]] },
  netpk: { text: "每个数据包都要经过它遇到的每道防火墙检查；第一条匹配的规则决定结果。", facts: s => { const k = M.NET_PK[M.netAt(at(s, 'net')).k]; return [['packet', esc(k.name)], ['result', `${k.verdict} 于防火墙 ${k.fw}，规则 ${k.rule + 1}`]]; } },
  gateway: { text: "默认网关及其 ARP 表：每个 IP 地址与一个 MAC 地址配对。", facts: s => [["笔记本电脑那一行", M.arpMac(at(s, 'arp'))]] },
  arplan: { text: "LAN：一台交换机连接着网关、笔记本电脑和攻击者的设备。", facts: () => [['laptop', `${A.target.ip} · ${A.target.mac}`]] },
  arpattacker: { text: "攻击者发送伪造的 ARP 回复，把笔记本电脑的 IP 与自己的 MAC 关联起来（MAC 欺骗），然后复制数据帧并转发出去：这是路径内攻击。", facts: s => [['adversary', `${A.attacker.ip} · ${A.attacker.mac}`], ["保留的副本", M.arpCopied(at(s, 'arp'))]] },
  arpframes: { text: "发往笔记本电脑的数据帧。每个帧离开时，会发往网关表中所指的那个 MAC。", facts: s => [["表中所示", M.arpMac(at(s, 'arp'))]] },
  switch: { text: `交换机及其 MAC 地址表（此图中为 ${F.cap} 行）。启用端口安全后，一个端口最多学习 ${F.maxPerPort} 个地址，然后关闭。`, facts: s => { const t = M.macTable(at(s, 'flood'), false); return [["已用行数", `${t.rows.length} of ${F.cap}`], ["假行数", t.rows.filter(r => r.fake).length]]; } },
  floodpcs: { text: "三台合法设备，各自占用一个端口。", facts: () => F.legit.map(([nm, mac, p]) => [`${nm} · 端口 ${p}`, mac]) },
  flooder: { text: `端口 ${F.port} 上的攻击者：一个接一个的数据帧，每个都来自不同的编造 MAC 地址。`, facts: s => [["已发送的假帧", M.macTable(at(s, 'flood'), false).sent]] },
  floodframe: { text: "PC 1 发给 PC 3 的数据帧：如果交换机知道 PC 3 在哪里，就发往一个端口；否则从每个端口发出。", facts: () => [["没有端口安全", 'broadcast'], ["有端口安全", "仅 PC 3"]] },
  browser: { text: "用户的笔记本电脑向 DNS 服务器询问该名称的地址，然后访问返回的任何地址。", facts: () => [['name', D.name]] },
  resolver: { text: "DNS 服务器根据其缓存的记录作答。", facts: s => [['record', M.dnsAt(at(s, 'dns')).poisoned ? D.fake : D.real]] },
  realsite: { text: "真实站点。投毒之后它的流量下降：这是应当检查 DNS 记录的迹象。", facts: () => [['address', D.real]] },
  fakesite: { text: "外观相似的站点：一个假的登录页面，捕获用户键入的凭据（凭据收割）。", facts: () => [['address', D.fake]] },
  dnsadv: { text: "攻击者假冒权威名称服务器，并植入一条假记录。", facts: () => [['planted', `${D.name} → ${D.fake}`]] },
  smurfadv: { text: "攻击者向广播地址发送 ICMP 请求，源地址是受害者的地址。", facts: () => [['requests', Sm.sent], ['to', Sm.bcast]] },
  smurfgw: { text: "网关把发往广播地址的每个请求传给网络上的每台设备。", facts: () => [['devices', Sm.hosts]] },
  smurflan: { text: "每台设备都回复这个请求，回复发往请求来源的地址：也就是受害者的地址。", facts: () => [['network', Sm.net]] },
  victim: { text: "受害者收到了它从未请求的回复，数量之多足以阻塞合法的消息：这是一次拒绝服务。", facts: s => [['replies', `${M.smurfAt(at(s, 'smurf')).replies} of ${M.SMURF_REPLIES}`]] },
  building: { text: "无线网络应当覆盖的物理空间。", facts: () => [["离接入点最近的墙", `${M.WIFI_WALL} m`]] },
  wap: { text: "无线接入点。已配置：关闭信标帧、降低功率、WPA3、MAC 过滤和身份验证。", facts: () => [["之前的覆盖范围", `${W.reach} m`], ["之后的覆盖范围", `${W.cut} m`]] },
  outsider: { text: "建筑物外的一名攻击者，正在接收信标帧：SSID 和加密协议。", facts: () => [['distance', `${M.WIFI_DOUT.toFixed(1)} m`], ["之前能听到", M.hearsOutside(false) ? 'yes' : 'no'], ["之后能听到", M.hearsOutside(true) ? 'yes' : 'no']] },
  rogue: { text: "一个接在开放网络端口上的流氓接入点：绕过防火墙、通往 LAN 的无线通道。", facts: () => [['defense', "端口安全、MAC 过滤"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', M.RISKS[0][4]]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', M.RISKS[1][4]]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', M.RISKS[2][4]]] },
  remote: { text: "一位远程员工的笔记本电脑，位于组织无法控制的网络上。", facts: () => [['authentication', "MFA 或密钥对"]] },
  vinet: { text: "笔记本电脑与办公室之间的公共互联网。", facts: () => [["隧道之外的流量", 'unprotected']] },
  tunnel: { text: "VPN 隧道：笔记本电脑的流量，经加密后送往办公室的 VPN 网关。", facts: () => [['gateway', M.VPN.office]] },
  office: { text: "办公网络，只能通过 VPN 网关到达。", facts: () => [['gateway', M.VPN.office]] },
  splitsite: { text: "一个公共网站。使用分流隧道时，笔记本电脑在隧道之外直接访问它。", facts: s => [["分流隧道", M.vpnAt(at(s, 'vpn')).split > 0.5 ? "开启（被禁止）" : 'off']] },
  vpnpolicy: { text: "VPN 策略：谁可以使用 VPN、如何验证身份，以及禁止分流隧道。", facts: () => [['kind', "管理控制"]] },
  flat: { text: "一个扁平网络：每台设备都可以从其他任何设备到达。", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), false)} of ${M.SEG.n}`]] },
  segmented: { text: "同样的设备分在两个子网中，中间隔着一道防火墙：入侵只留在其中一个。", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), true)} of ${M.SEG.n}`], ['subnets', M.SUBNETS.join(', ')]] },
  fwpk: { text: "同一个数据包被发给全部三道防火墙。", facts: s => { const p = M.FW_PKS[M.fwAt(at(s, 'fw')).k]; return [['packet', esc(p.name)], ["报头被允许", p.header ? 'yes' : 'no'], ["属于某个连接", p.state ? 'yes' : 'no'], ["内容干净", p.clean ? 'yes' : 'no']]; } },
  stateless: { text: "无状态防火墙：根据数据包报头（IP 地址、端口、协议）过滤。", facts: () => [["查看", M.FW_TYPES[0][1]]] },
  stateful: { text: "有状态防火墙（动态包过滤）：还会跟踪每个连接的状态。", facts: () => [["查看", M.FW_TYPES[1][1]]] },
  ngfw: { text: "下一代防火墙：无状态加有状态的过滤，再加上入侵防御、深度包检测和按应用程序过滤。", facts: () => [["查看", M.FW_TYPES[2][1]]] },
  acltable: { text: "从上往下检查的 ACL。执行第一条匹配的规则；最后一条规则拒绝其余一切。", facts: s => { const a = M.aclAt(at(s, 'acl')); return [['packet', M.pkText(M.ACL_PK[a.k])], ["首个匹配", `规则 ${a.hit + 1}：${M.ACL[a.hit].act}`]]; } },
  aclwall: { text: "Web 服务器前面的防火墙。", facts: () => [['rules', M.ACL.length]] },
  aclpk: { text: "入站数据包，一次一个。", facts: s => [['packet', M.pkText(M.ACL_PK[M.aclAt(at(s, 'acl')).k])]] },
  order1: { text: "CED 的顺序：先允许 SSH，再拒绝其他入站 TCP。", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p)]) },
  order2: { text: "颠倒之后：拒绝规则先匹配每一个 TCP 数据包，包括 SSH。", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[1], p)]) },
  nids: { text: "NIDS 分析流量的副本并生成警报。它不会阻止攻击。", facts: () => [['response', 'alert']] },
  nips: { text: "NIPS 位于通路上：它可以关闭端口、封锁 IP 或 MAC 地址，或拒绝协议。", facts: () => [['response', 'block']] },
  siem: { text: "SIEM 从许多来源收集并分析数据以寻找攻击模式；分析员调查它发出的警报。", facts: () => [['sources', M.LOG_SOURCES.join(', ')]] },
  aiplot: { text: "由 AI 模型评分的事件：每个事件是恶意的可能性（假设）。", facts: () => [["正常事件", M.AI.benign.length], ['attacks', M.AI.bad.length]] },
  threshold: { text: "警报阈值：评分达到或超过阈值的事件会触发警报。", facts: s => { const th = M.aiThreshold(at(s, 'ai')), k = M.aiCounts(th); return [['threshold', `${Math.round(th)}%`], ["误报", k.falseAlerts], ["漏掉的攻击", k.missed]]; } },
  sigdb: { text: "基于签名的检测：快，几乎没有误报，但在加入签名之前对新型攻击视而不见。", facts: () => [['signatures', M.SIG.db.join(', ')]] },
  anomaly: { text: `基于异常的检测：将流量与在干净系统上记录的基线比较，容差为 ±${M.ANOM.tol * 100}%。`, facts: () => [["超出范围的小时数", out.map(([i]) => i + 1).join(', ')]] },
  netlog: { text: "一份网络日志（假设）。每组红色的行是一项指标。", facts: s => [['indicator', esc(M.IOC[M.logAt(at(s, 'log')).k][1])]] },
};
