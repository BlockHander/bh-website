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
    kicker: 'Chapter 4', title: 'Managing our global connections', sub: 'protocols, routing and defending a large network',
    body: `
      <p class="lede">A card payment at a grocery store checkout does not stay in the store. It leaves through the store’s gateway, crosses routers run by Internet service providers, and reaches a payment server; the approval comes back the same way.</p>
      <p>In the figure (a hypothetical store) the request takes ${hopTrans} hops: ${arrow(['checkout', 'gateway', 'ISP router', 'ISP router', 'payment server'])}. If any part of that path breaks, the checkout stops taking cards.</p>
      <p>This chapter is Unit 4 of AP Networking, <b>Managing Our Global Connections</b>, the last of the course’s four units. Units 1–3 work outward from one device, to a shared home or small-office network, to a local network with many devices; Unit 4 joins those networks to the rest of the world.</p>
      <p>It covers what happens when networks break or fail (4.1), the protocols and the OSI and TCP/IP models (4.2), the command line and secure file transfer (4.3), how data travel between networks (4.4), monitoring and defending a large network (4.5), and designing for reliability and growth with IPv6 and redundancy (4.6).</p>`,
    cam: { target: [ST.open - 0.2, 0, 0.2], az: -6, el: 36, dist: 46 }, lit: 'pay0', look: {}, scene: 'open',
    fig: 'A payment crosses the Internet',
  },
  {
    kicker: '4.1', title: 'The CIA triad', sub: 'confidentiality, integrity, availability',
    body: `
      <p class="lede">Confidentiality, integrity and availability are the basis of secure and reliable network communication, and are together called the <b>CIA triad</b>.</p>
      <p><b>Confidentiality</b> means that ${M.CIA[0].means}. <b>Integrity</b> means that ${M.CIA[1].means}. <b>Availability</b> means that ${M.CIA[2].means}.</p>
      ${tbl(['when this is compromised', 'evidence of the breach'], M.CIA.map(c => [`<b>${c.name}</b>`, c.signs.join('; ')]))}
      <p>Violations of the triad often occur <b>together</b>, with greater impact. In the figure each pillar fails in turn, then all three at once. At the grocery store in the unit’s scenario, wrong prices and phantom out-of-stock items are integrity; unreliable payments are availability; card numbers seen leaving the network would be confidentiality.</p>
      <p>Finding the full scope of an incident means investigating what happened, who was affected and how data or services were impacted, by reviewing ${list(M.INVESTIGATE)}.</p>`,
    cam: { target: [ST.cia, 2.4, 0], az: -4, el: 12, dist: 38 }, lit: 'conf', look: {}, scene: 'cia',
    fig: 'The CIA triad',
  },
  {
    kicker: '4.1', title: 'When connectivity fails', sub: 'timing, the system, and the long term',
    body: `
      <p class="lede">Network connectivity supports essential tasks: communication, data access and service delivery. When it is unreliable, users and employees may lose access to essential systems, which leads to delays, errors or lost productivity.</p>
      <p>The impact depends on the <b>timing</b> of the disruption and the <b>type of system</b> affected. The figure is a hypothetical store’s Saturday, ${M.TX_DAY} card payments from ${M.clock(M.HOURS.from)} to ${M.clock(M.HOURS.from + M.HOURS.tx.length)}. The same ${M.OUT.len}-hour outage costs ${M.MISS_PEAK} payments at the late-morning peak (${M.clock(M.OUT.peak)}–${M.clock(M.OUT.peak + M.OUT.len)}) but ${M.MISS_LOW} in the quiet evening (${M.clock(M.OUT.low)}–${M.clock(M.OUT.low + M.OUT.len)}): outages during peak activity cause greater impacts than those in low-usage periods.</p>
      <p>For <b>critical infrastructure</b> such as emergency response, power or water, a disruption at any time can have severe consequences. In sectors such as the food supply chain, healthcare and the military, connectivity disruptions can cause serious functional or public safety consequences.</p>
      <p>Extended or repeated outages have <b>long-term</b> consequences: financial loss from missed transactions or reduced productivity; reputational damage that discourages customers or investors; and erosion of public trust, especially for public institutions and critical services.</p>`,
    cam: { target: [ST.outage, 0.9, 0], az: -3, el: 6, dist: 34 }, lit: 'outwin', look: {}, scene: 'outage',
    fig: 'One outage, two times of day',
  },
  {
    kicker: '4.2', title: 'Protocols that find the destination', sub: 'MAC and ARP, IP, DHCP, DNS',
    body: `
      <p class="lede"><b>Network protocols</b> define rules that ensure data are recognized and properly handled during transmission. Some identify devices and networks, so that data are directed to the correct destination.</p>
      ${tbl(['protocol or address', 'what it does'], [['MAC address and ARP', 'identify devices on a local network'], ['IP address', 'identifies local and remote devices'], ['DHCP', 'automatically assigns IP addresses to devices'], ['DNS', 'translates domain names into IP addresses']])}
      <p>The figure follows a laptop joining a network. <b>DHCP</b>: it asks for an address, and the DHCP server (here the gateway router) assigns ${M.DHCP.ip}, with a mask of ${M.DHCP.mask}, a gateway of ${M.DHCP.gw} and a DNS server.</p>
      <p><b>DNS</b>: the user types ${M.DNS.name}; the laptop asks a DNS server, which answers with one of Google’s public IP addresses, such as ${M.DNS.ip} (the course framework’s example). Names are for people; the network routes by address.</p>
      <p><b>ARP</b>: to hand a frame to the gateway, the laptop needs the gateway’s MAC address. It broadcasts “who has ${M.DHCP.gw}?” to every device on the local network, and the gateway answers with ${M.MAC.gw}.</p>`,
    cam: { target: [ST.address - 0.8, 1.2, -1.4], az: -6, el: 30, dist: 54 }, lit: 'asks', look: {}, scene: 'address',
    fig: 'DHCP, DNS and ARP',
  },
  {
    kicker: '4.2', title: 'Protocols that package and serve', sub: 'ICMP, TCP and UDP; files, web and email',
    body: `
      <p class="lede">Other protocols define how data are packaged and verified.</p>
      <p><b>ICMP</b> reports transmission time and errors during data transmission; tools such as <b>ping</b> and <b>traceroute</b> use it.</p>
      <p><b>TCP</b> (Transmission Control Protocol) is <b>connection-oriented</b>: it tracks acknowledgements and resends missing data. It is used when complete and accurate transmission is essential. <b>UDP</b> (User Datagram Protocol) is <b>connectionless</b>: it is used when speed matters more than accuracy, as in streaming or online gaming.</p>
      <p>In the figure both lanes lose piece ${M.TU.lost + 1} of ${M.TU.n}. TCP gets no acknowledgement for it and sends it again; all ${M.TU.n} arrive. UDP sends nothing back and resends nothing: ${M.TU.n - 1} of ${M.TU.n} arrive, sooner.</p>
      <p>Still other protocols let users interact with content and services by defining how data are requested, sent and received:</p>
      ${tbl(['protocol', 'used to', 'port'], M.SERVICES)}`,
    cam: { target: [ST.proto - 0.2, 0.3, 0.2], az: -4, el: 36, dist: 44 }, lit: 'tcp', look: {}, scene: 'proto',
    fig: 'TCP resends; UDP does not',
  },
  {
    kicker: '4.2', title: 'The OSI and TCP/IP models', sub: 'layers, and what the data are called at each',
    body: `
      <p class="lede">The <b>OSI</b> (Open Systems Interconnection) and <b>TCP/IP</b> models describe how computers communicate on a network, and give a common language for network devices, protocols and data.</p>
      <p>The OSI model organizes protocols into seven layers by function. They correspond to the four TCP/IP layers: OSI 1–2 to network access, 3 to internet, 4 to transport, and 5–7, often called the <b>upper layers</b>, to application.</p>
      ${tbl(['OSI layer', 'includes', 'PDU', 'TCP/IP layer'], M.OSI.map(([n, nm, pdu, has]) => [`${n} · ${nm}`, n >= 5 ? 'upper layers: application protocols, such as DNS, HTTPS' : has, pdu, M.tcpipOf(n)]))}
      <p>A <b>protocol data unit</b> (PDU) is a single unit of information sent over a network: the data plus the protocol information needed to send it. It changes at each layer as it is <b>encapsulated</b> with more information. In the figure the data (red) go down the sender’s stack: a transport header makes a <b>segment</b>, a network header a <b>packet</b>, a data link header and trailer a <b>frame</b>, and the physical layer sends it as <b>bits</b>. The TCP/IP network access layer covers bits and frames.</p>`,
    cam: { target: [ST.osi - 0.2, 2.3, 0.4], az: -6, el: 12, dist: 38 }, lit: 'pdu', look: {}, scene: 'osi',
    fig: 'Down the stack: encapsulation',
  },
  {
    kicker: '4.2', title: 'Troubleshooting layer by layer', sub: 'bottom-up, top-down, middle-out',
    body: `
      <p class="lede">The layers of the OSI and TCP/IP models can structure troubleshooting. Using the model isolates a problem to one layer, a cable problem at the physical layer or a firewall problem at the transport layer, and says where to begin and what to check next.</p>
      ${tbl(['layer', 'includes'], M.TLAYERS.map(([a, b]) => [a, b]))}
      <p>Which approach to take depends on the symptoms:</p>
      ${tbl(['approach', 'starts'], M.APPROACH.map(([a, b]) => [a, b]))}
      <p>In the figure the fault is a firewall rule, at the transport layer. Bottom-up checks ${M.checksTo(M.APPROACH[0][2])} layers to reach it; top-down and middle-out, ${M.checksTo(M.APPROACH[1][2])} each. Had the cable been unplugged, bottom-up would have found it first. A dead link light suggests starting at the bottom; one application failing while others work suggests the top.</p>`,
    cam: { target: [ST.trouble + 1.0, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'checker', look: {}, scene: 'trouble',
    fig: 'Three ways through the layers',
  },
  {
    kicker: '4.3', title: 'The command line', sub: 'paths, prompts and the working directory',
    body: `
      <p class="lede">A <b>GUI</b> can be more intuitive, but a <b>CLI</b> (command line interface) makes it simple to automate and repeat tasks. Many devices have only a CLI: it takes up less space and uses less processing power than a GUI, leaving more for the user’s tasks, applications and storage.</p>
      <p>In <b>Linux</b>, a location begins with the root directory, ${C('/')}, followed by the names of nested directories. In ${C('/home/user/Desktop')}, home is a directory in the root directory, user is in home, and Desktop is in user. Many shells show the prompt with a dollar sign, ${C('$')}; the tilde, ${C('~')}, means the current user’s home directory:</p>
      ${pre([`${M.prompt('/home/user/Desktop')}`, `${M.prompt(M.HOME)}`])}
      <p>The first is ready for input in Desktop, the second in the user’s home directory. <b>Command Prompt</b>, the proprietary Windows CLI, starts the path with a drive letter, as in ${C(M.WIN.path)}, and is ready when it shows a right-angle bracket: ${C(M.WIN.prompt)}.</p>
      <p>An <b>absolute path</b> starts at the root (${C('/home/user/Desktop')}); a <b>relative path</b> starts at the working directory: from ${C(M.HOME)}, the relative path ${C('Desktop')} means ${C('/home/user/Desktop')}. In the figure the working directory (red) moves as the session runs.</p>`,
    cam: { target: [ST.cli + 0.4, 1.9, 0], az: -2, el: 6, dist: 46 }, lit: 'cwd', look: {}, scene: 'cli',
    fig: 'A file system and a session',
  },
  {
    kicker: '4.3', title: 'Commands, options and arguments', sub: 'cd, ls, dir, pwd, help and man',
    body: `
      <p class="lede">CLI commands follow one syntax: <b>command</b>, <b>options</b>, <b>arguments</b>. The command is the program to run; options (also called switches or flags, often starting with a dash) change how it works or what it outputs; arguments give what it works on, such as a file or path.</p>
      ${tbl(['command', 'what it does'], [[C('ls'), 'lists the working directory, without hidden files'], [C('ls -a'), 'lists all of it, hidden files and directories too'], [C('ls user1'), 'lists the user1 directory, without hidden files'], [C('ls -a user1'), 'lists user1, hidden files too']])}
      <p>To move around: ${C('cd')} changes the working directory, ${C('ls')} lists a directory (Mac/Linux), ${C('dir')} views a directory (Windows), and ${C('pwd')} shows the working directory (Mac/Linux). With ${C('cd')}:</p>
      ${tbl(['command', 'moves to'], [[C('cd subdirectory_name'), 'a subdirectory of the current location'], [C('cd ..'), 'one step toward the root directory'], [C('cd ~'), 'the home directory'], [C('cd /'), 'the root directory']])}
      <p>The figure’s session runs ${list(M.SESSION.map(s => C(s.c)))}. Names starting with a dot, like ${C('.bashrc')}, are hidden: they appear only with ${C('-a')}.</p>
      <p>${C('help')} gives an overview of a command; ${C('man')} gives its detailed documentation, every option and its usage.</p>`,
    cam: { target: [ST.cli + 4.6, 2.2, 0], az: -2, el: 6, dist: 28 }, lit: 'term', look: {}, scene: 'cli',
    fig: 'A session, command by command',
  },
  {
    kicker: '4.3', title: 'Secure file transfer', sub: 'SSH and SFTP',
    body: `
      <p class="lede"><b>SSH</b> (Secure Shell) is a protocol used at the CLI to connect securely to remote systems. It encrypts all data exchanged between the user and the remote device.</p>
      <p><b>SFTP</b> (Secure File Transfer Protocol) transfers files between devices. It uses SSH for the connection, so all data, login credentials included, are encrypted on the way. SSH and SFTP both use <b>port ${M.SFTP.port}</b>.</p>
      <p>A session starts with ${C('sftp <remote_username>@<remote_hostname_or_IP_address>')}. To reach the user ${M.SFTP.user} at ${M.SFTP.host} (the framework’s example):</p>
      ${pre(M.SFTP_LINES.map(([, l]) => l))}
      <p>The user then enters the password; as a security feature, nothing is shown while it is typed. Inside the session ${C('ls')}, ${C('cd')} and ${C('pwd')} work on the <b>remote</b> device. ${C('get filename')} <b>downloads</b> a file from the remote device to the local one; ${C('put filename')} <b>uploads</b> one from the local device to the remote.</p>`,
    cam: { target: [ST.sftp, 2.2, -0.6], az: -4, el: 14, dist: 42 }, lit: 'tunnel', look: {}, scene: 'sftp',
    fig: 'An SFTP session over SSH',
  },
  {
    kicker: '4.4', title: 'Leaving the local network', sub: 'the default gateway and NAT',
    body: `
      <p class="lede">To address data, a sending host compares its own IPv4 address and subnet mask with the destination’s. If the destination is on a <b>different network</b>, the data go to the <b>default gateway</b> and must travel through one or more routers.</p>
      <p>The laptop in the figure is ${N.priv} with mask ${N.mask}: its network is ${M.netOf(N.priv, N.mask)}. The web server, ${N.server}, is on network ${M.netOf(N.server, N.mask)}, a different one, so the packet goes to the gateway, ${N.gw}. A packet for ${N.peer} (network ${M.netOf(N.peer, N.mask)}) would go straight to it.</p>
      <p><b>Network address translation</b> (NAT) lets internal devices with private IP addresses send data to and receive data from external devices. The gateway replaces the source address of each outgoing packet with its single external address, so many devices share one public IP address. NAT conserves public addresses and adds a layer of security.</p>
      <p>In the framework’s example the router replaces ${N.priv} with its public address ${N.pub} as traffic leaves. The web server’s reply is addressed to ${N.pub}, and the router translates the destination back to ${N.priv} to deliver it to the right device.</p>`,
    cam: { target: [ST.nat + 0.2, 0.6, 0], az: -4, el: 34, dist: 49 }, lit: 'natpk', look: {}, scene: 'nat',
    fig: 'NAT at the gateway',
  },
  {
    kicker: '4.4', title: 'Routing tables and metrics', sub: 'the lowest metric wins',
    body: `
      <p class="lede">Routers and routing-capable switches use a <b>routing table</b> to decide where to send packets: it lists known networks and the best path to each. A <b>hop</b> is each forward from one router to another; the first goes through the gateway, later ones often through routers run by ISPs. On the destination network, the last router delivers the packet to the device by its private IP address.</p>
      <p>A routing table entry holds the destination network’s address and subnet mask, the next hop’s address, the physical interface toward the next hop, and the <b>metric</b>: a measure of cost, such as hops or time. In the figure R1 has two routes to ${M.DEST.net}/${M.prefix(M.DEST.mask)}: via R2 (metric ${M.metricVia('R2', M.COST)}) and via R3 (metric ${M.metricVia('R3', M.COST)}). The lower metric wins: ${arrow(M.BEST.p)}.</p>
      <p>Routes are set <b>statically</b> or <b>dynamically</b> by a routing protocol, which sets how routers communicate and choose paths. Metrics reflect conditions such as distance, speed or bandwidth, and change over time with congestion, failures or link speed. When R3–R5 congests, its metric rises to ${M.JAM.cost}, the route via R3 costs ${M.metricVia('R3', M.COST_JAM)}, and traffic moves to ${arrow(M.BEST_JAM.p)}.</p>
      ${tbl(['protocol', 'chooses by'], [['RIP', 'hop count: the fewest routers between source and destination'], ['OSPF', 'link speed and bandwidth, rerouting as needed to use the shortest path'], ['BGP', 'routes packets between large sections of the Internet operated by ISPs'], ['IS-IS', 'link state, to calculate the most reliable path']])}
      <p>Different protocols calculate metrics differently: RIP, counting hops, would always send this traffic ${arrow(M.FEWEST)} (${M.FEWEST.length - 1} hops).</p>`,
    cam: { target: [ST.rtable + 0.6, 1.4, -0.8], az: -4, el: 28, dist: 53 }, lit: 'rtab', look: {}, scene: 'rtable',
    fig: 'A routing table; a metric changes',
  },
  {
    kicker: '4.4', title: 'Tracing a route', sub: 'traceroute and tracert',
    body: `
      <p class="lede"><b>traceroute</b> (Mac/Linux) and <b>tracert</b> (Windows) are command line tools that show a packet’s path from the source network to the destination network, by the IPv4 address of each hop.</p>
      <p>Each line of output is one hop: its IP address or domain name and the response time to it (here, three tries).</p>
      ${pre([`traceroute to ${M.TRACE.dest} (${M.TRACE.dest}), 30 hops max`, ...M.HOPS.map((_, i) => M.traceLine(i, false))])}
      <p>The output can be used to <b>count hops</b> (${M.HOPS.length} here), find <b>delays</b> and find <b>points of failure</b>. The response time jumps by about ${M.BIG_JUMP[1].toFixed(1)} ms at hop ${M.BIG_JUMP[0]}: the delay is on the link between hops ${M.BIG_JUMP[0] - 1} and ${M.BIG_JUMP[0]} (a long-distance link, perhaps). In the figure’s second pass a link fails after hop ${M.TRACE.fail}: hop ${M.TRACE.fail} still answers, and every line after it is ${C('* * *')}, no reply. The failure lies just past the last hop that answered.</p>`,
    cam: { target: [ST.trace, 2.0, -0.6], az: -4, el: 20, dist: 51 }, lit: 'tout', look: {}, scene: 'trace',
    fig: 'traceroute, hop by hop',
  },
  {
    kicker: '4.5', title: 'Threats inside a managed network', sub: 'misuse, physical access, lateral movement',
    body: `
      <p class="lede">Not every threat comes from outside. In a large managed network, the impacts of three common threats are:</p>
      <p><b>Misuse by users.</b> Unauthorized access, data exposure or disrupted services can come from accidental or intentional misuse: people accessing resources beyond their role, mishandling data, or not following secure procedures.</p>
      <p><b>Physical access.</b> Someone who gets into secure areas can reach network-connected devices directly, steal data or tamper with equipment. <b>Tailgating</b>, <b>piggybacking</b> and the theft of laptops and servers bypass physical access controls and raise the risk of internal compromise.</p>
      <p><b>Lateral movement.</b> When an adversary or malicious software moves across a network, the result can be widespread data compromise, service outages or loss of administrative control. It is more likely in segmented or large networks that lack internal monitoring, access control boundaries or containment.</p>
      <p>In the figure one infected computer spreads to all ${M.LAT.n} on a flat network. Split into two segments behind a firewall, the same infection stops at ${M.LAT.seg}: <b>segmentation</b> restricts access between device groups and limits lateral movement.</p>`,
    cam: { target: [ST.threat + 1.2, 0.4, 0], az: -4, el: 42, dist: 53 }, lit: 'fw', look: {}, scene: 'threat',
    fig: 'Lateral movement, contained',
  },
  {
    kicker: '4.5', title: 'Choosing security controls', sub: 'policies, physical controls, access',
    body: `
      <p class="lede">Organizations combine <b>security controls</b> to reduce the impact of different vulnerabilities. Administrators weigh the likelihood and impact of each threat and choose controls that are cost-effective, scalable and right for the managed environment.</p>
      <p><b>Policies and procedures</b> reduce user-related vulnerabilities by defining acceptable behaviour and standardizing how systems and data are used, cutting misconfiguration, mishandling and improper access:</p>
      ${tbl(['policy', 'defines'], M.POLICIES)}
      <p><b>Physical controls</b> reduce the impact of direct access to devices: fencing, cameras and on-site security to deter it; card readers and access control vestibules to control entry; devices locked in secure rooms or server cabinets; cable locks on desktops and laptops; and staff trained to recognize and respond to social engineering.</p>
      <p><b>Against unauthorized access:</b> strong password policies and account lockout settings; the principle of <b>least privilege</b>; segmentation between device groups to limit lateral movement; firewalls to block unauthorized traffic from protected systems; and network monitoring to detect and alert on suspicious activity.</p>`,
    cam: { target: [ST.threat + 4.8, 0.4, 0], az: -4, el: 40, dist: 40 }, lit: 'segd', look: {}, scene: 'threat',
    fig: 'A firewall between segments',
  },
  {
    kicker: '4.5', title: 'Reading IDS and IPS logs', sub: 'threats, and problems that are not attacks',
    body: `
      <p class="lede"><b>IDS</b> (intrusion detection system) and <b>IPS</b> (intrusion prevention system) tools monitor and analyze traffic for signs of suspicious or malicious behaviour. An IDS monitors traffic and <b>generates alerts</b> when it detects a threat; an IPS inspects traffic and can <b>block</b> suspicious traffic at once.</p>
      <p>In the figure the IDS watches a copy of the traffic and raises an alert at each malicious packet; the IPS, in line, stops them.</p>
      <p>Reviewing their logs regularly catches suspicious activity early, for a faster response, and helps refine security policies and cut false alerts. A hypothetical log:</p>
      ${pre(M.LOG.map(([t, l, m]) => `${t}  ${l.padEnd(5)}  ${m}`))}
      ${tbl(['indicators of a security threat', 'indicators of a performance or configuration issue'], [['repeated failed login attempts', 'sudden increases in traffic volume or packet rates'], ['access attempts outside business hours', 'frequent packet drops or timeout errors'], ['connections to known malicious IP addresses', 'misuse of protocols or unexpected service behaviour'], ['alerts for malware signatures or suspicious files', 'repeated failed connections or service disruptions'], ['unauthorized network scans', '']])}
      <p>The first ${M.LOG.filter(l => l[3] === 'threat').length} lines suggest an attacker (red); the last ${M.LOG.filter(l => l[3] === 'performance').length} suggest technical problems, not necessarily caused by anyone, that still affect availability and reliability (blue).</p>`,
    cam: { target: [ST.ids, 1.8, -0.4], az: -4, el: 22, dist: 51 }, lit: 'ipswall', look: {}, scene: 'ids',
    fig: 'An IDS alerts; an IPS blocks',
  },
  {
    kicker: '4.5', title: 'Configuring a VLAN', sub: 'a plan, IDs, ports, and a check',
    body: `
      <p class="lede">A <b>VLAN</b> (virtual LAN) logically separates devices into isolated groups by department, user role or device type. VLANs limit broadcast traffic, reduce congestion and help restrict access to sensitive systems. Devices in different VLANs cannot communicate unless routing is enabled.</p>
      <p>Configuring one starts with a <b>segmentation plan</b> grouping users or devices by function or security level. Each VLAN gets a unique <b>VLAN ID</b> and can be named. Devices join a VLAN by connecting to switch ports configured with its ID. The framework’s home example:</p>
      ${tbl(['VLAN', 'ports', 'devices'], M.VLANS.map(([id, , ps, d]) => [id, `${ps[0]}–${ps[ps.length - 1]}`, d]))}
      <p>An <b>access port</b> connects one device to a single VLAN; a <b>trunk port</b> carries traffic from many VLANs between switches or routers. On the switch, through the CLI or a GUI: create the VLAN, give it its ID, and assign its ports; devices on those ports join it automatically.</p>
      <p>To verify: devices on the same VLAN should reach each other, and devices on different VLANs only if routing is configured, which ${C('ping')} and ${C('traceroute')} test; ${C('show vlan brief')} lists each VLAN and its ports. In the figure a broadcast from each VLAN in turn reaches only its own ports.</p>`,
    cam: { target: [ST.vlan, 2.0, 0], az: -4, el: 22, dist: 46 }, lit: 'bcast', look: {}, scene: 'vlan',
    fig: 'Four VLANs on one switch',
  },
  {
    kicker: '4.6', title: 'IPv6', sub: '128 bits, written short',
    body: `
      <p class="lede"><b>IPv6</b> was created to support the rapid increase in internet-connected devices and to address the expected exhaustion of the IPv4 address space.</p>
      <p>An IPv6 address has <b>${B6.bits} bits</b>, usually grouped as <b>${B6.hextets} hextets</b> of ${B6.per} bits, written in hexadecimal and separated by colons. That allows 2<sup>${B6.bits}</sup> ≈ ${M.sci(M.SPACE6)} addresses, enough for every device to have a globally unique, routable address; IPv4’s 32 bits allow 2<sup>32</sup> = ${Number(M.SPACE4).toLocaleString('en-US')}.</p>
      <p>The <b>compressed</b> form drops leading zeros in each hextet and replaces a run of all-zero hextets with two colons, ${C('::')} (only once in an address, or it could not be read back). The framework’s examples:</p>
      ${tbl(['full', 'compressed'], E6.map(a => [C(a), C(M.compress(a))]))}
      <p>In the figure each address loses its leading zeros, then its zero run (red) closes up into ${C('::')}. IPv6 also transmits data more efficiently than IPv4, because of simplified headers and routing processes.</p>`,
    cam: { target: [ST.ipv6, 1.6, 0], az: -2, el: 4, dist: 32 }, lit: 'zrun', look: {}, scene: 'ipv6',
    fig: 'An IPv6 address, compressed',
  },
  {
    kicker: '4.6', title: 'Designing for reliability', sub: 'redundancy, monitoring, controls, patches',
    body: `
      <p class="lede"><b>Redundancy</b> improves reliability by keeping backup solutions ready in case a primary system fails.</p>
      <p>Common strategies: backup power through generators or a <b>UPS</b>; secondary routers and switches; mobile or satellite internet during a primary ISP outage; and regular backups of critical data. In the figure the primary router fails and the secondary carries the traffic (blue); the ISP goes down and a mobile link carries it; the power fails and the UPS keeps everything running.</p>
      <p><b>Monitoring and alerting</b> tools help ensure availability by detecting failures or suspicious activity quickly: each failure in the figure raises an alert.</p>
      <p><b>Security controls</b> such as firewalls, intrusion prevention systems and access controls reduce the risk of outages caused by attacks or misconfigurations.</p>
      <p>Applying and documenting <b>software updates and patches</b> reduces the risk of failure, and reduces recovery time if an outage does occur.</p>`,
    cam: { target: [ST.redund + 0.2, 0.8, 0], az: -4, el: 34, dist: 51 }, lit: 'flow', look: {}, scene: 'redund',
    fig: 'Backups that take over',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: 'A store’s network (checkout terminals, an inventory server, a gateway) joined to ISP routers and, through them, a payment server.', facts: () => [['devices', Object.keys(M.NET0.at).length], ['route', `${M.ROUTE0.length - 1} hops`]] },
  pay0: { text: 'A card payment going out (red) and the approval coming back (blue), router by router.', facts: () => [['hops each way', M.ROUTE0.length - 1]] },
  conf: { text: `Confidentiality: ${M.CIA[0].means}.`, facts: () => M.CIA[0].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  integ: { text: `Integrity: ${M.CIA[1].means}.`, facts: () => M.CIA[1].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  avail: { text: `Availability: ${M.CIA[2].means}.`, facts: () => M.CIA[2].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  triad: { text: 'Secure and reliable network communication rests on all three. Violations often come together, with greater impact.', facts: s => { const c = M.ciaAt(at(s, 'cia')); return [['broken now', c.on > 0.5 ? (c.k === 3 ? 'all three' : M.CIA[c.k].name) : 'none']]; } },
  txbars: { text: 'Card payments per hour at a hypothetical store on a Saturday.', facts: () => [['whole day', M.TX_DAY], ['busiest hour', `${M.clock(M.HOURS.from + M.HOURS.tx.indexOf(Math.max(...M.HOURS.tx)))}, ${Math.max(...M.HOURS.tx)}`]] },
  outwin: { text: `The same ${M.OUT.len}-hour outage at two times. Timing changes the impact.`, facts: () => [[`at ${M.clock(M.OUT.peak)}`, `${M.MISS_PEAK} missed`], [`at ${M.clock(M.OUT.low)}`, `${M.MISS_LOW} missed`]] },
  lan1: { text: 'A local network (laptops, a phone, a gateway that is also the DHCP server) and a DNS server on the Internet.', facts: () => [['gateway', M.DHCP.gw], ['DNS server', M.DHCP.dns]] },
  asks: { text: 'DHCP assigns an address; DNS turns a name into an address; ARP finds the MAC address that goes with a local IP address.', facts: s => { const a = M.addressAt(at(s, 'address')); return [['now', M.ADDR_STEPS[a.k][0]], ['', M.ADDR_STEPS[a.k][1]]]; } },
  card: { text: 'What the laptop learns, step by step.', facts: () => [['IP address', M.DHCP.ip], [M.DNS.name, M.DNS.ip], ['gateway MAC', M.MAC.gw]] },
  lanes2: { text: `Each lane: a sender, a link and a receiver. Piece ${M.TU.lost + 1} is lost on both.`, facts: () => [['pieces', M.TU.n]] },
  tcp: { text: 'TCP: connection-oriented. Each segment is acknowledged; a missing one is resent. For complete, accurate transfers.', facts: () => [['delivered', `${M.TU.n} of ${M.TU.n}`], ['done at', `${M.TCP_DONE.toFixed(1)} s`]] },
  udp: { text: 'UDP: connectionless. Nothing is acknowledged or resent. For speed: streaming, online gaming.', facts: () => [['delivered', `${M.TU.n - 1} of ${M.TU.n}`], ['done at', `${M.UDP_DONE.toFixed(1)} s`]] },
  osi: { text: 'The OSI model: seven layers, organized by function.', facts: () => M.OSI.map(([n, nm, pdu]) => [`${n} ${nm}`, pdu]) },
  tcpip: { text: 'The TCP/IP model: four layers. Network access is OSI 1–2; internet, 3; transport, 4; application, 5–7.', facts: () => M.TCPIP.map(([nm, , pdu]) => [nm, pdu]) },
  pdu: { text: 'The protocol data unit: wrapped with a header at the transport, network and data link layers (and a trailer at the data link), then sent as bits.', facts: s => { const o = M.osiAt(at(s, 'osi')); return [['layer', `${o.layer} · ${M.OSI[o.layer - 1][1]}`], ['PDU', M.OSI[o.layer - 1][2]]]; } },
  tstack: { text: 'What sits at each layer, from cables at the bottom to software at the top.', facts: () => M.TLAYERS.map(([a, b]) => [a, b]) },
  checker: { text: 'The check moves one layer at a time, in the order of the approach, until it finds the fault.', facts: s => { const t = M.troubleAt(at(s, 'trouble')); return [['approach', M.APPROACH[t.k][0]], ['layers checked to the fault', M.checksTo(M.APPROACH[t.k][2])]]; } },
  fs: { text: 'A Linux file system: the root directory, /, and the directories nested in it. Names starting with a dot are hidden.', facts: () => [['home directory', M.HOME], ['hidden here', '.bashrc, .profile']] },
  cwd: { text: 'The working directory: where commands run, and where relative paths start.', facts: s => { const c = M.cliAt(at(s, 'cli')), S = M.SESSION[c.k]; return [['now', c.move > 0.5 ? S.after : S.before]]; } },
  term: { text: 'The terminal: a prompt showing the working directory, the command typed, and its output.', facts: s => { const c = M.cliAt(at(s, 'cli')); return [['command', M.SESSION[c.k].c], ['output', M.SESSION[c.k].out || 'none: the prompt changes']]; } },
  ends: { text: `The local device, and the remote host ${M.SFTP.host}.`, facts: () => [['user', M.SFTP.user], ['remote home', M.SFTP.home]] },
  tunnel: { text: 'An SSH connection: all data, credentials included, encrypted between the two.', facts: () => [['port', M.SFTP.port], ['used by', 'SSH and SFTP']] },
  files: { text: 'get downloads from the remote device to the local one; put uploads from local to remote.', facts: () => [['get', M.SFTP.get], ['put', M.SFTP.put]] },
  term2: { text: 'The SFTP session, typed at the local CLI. The password is not shown as it is typed.', facts: () => [['connect', `sftp ${M.SFTP.user}@${M.SFTP.host}`]] },
  lan2: { text: `A home network, ${M.netOf(N.priv, N.mask)}/${M.prefix(N.mask)}, behind a gateway with one public address.`, facts: () => [['private', `${N.priv}, ${N.peer}`], ['public', N.pub]] },
  natpk: { text: 'Outgoing, the gateway replaces the private source address with its public one; incoming, it translates the destination back.', facts: s => { const n = M.natAt(at(s, 'nat')); return [['now', n.back > 0 ? `reply to ${N.pub} → ${N.priv}` : `from ${N.priv} → ${N.pub}`]]; } },
  rnet: { text: 'Routers joined by links, each with a metric. Lower metrics mean more efficient routes.', facts: () => G_R.links.filter(([, b]) => b !== 'D').map(([a, b]) => [`${a}–${b}`, M.COST[M.ekey(a, b)]]) },
  rpath: { text: 'The route with the lowest total metric. It changes when the metrics change.', facts: s => { const r = M.rtableAt(at(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return [['route', arrow(b.p)], ['metric', b.cost]]; } },
  rtab: { text: 'R1’s routing table: two entries for the same destination network. The one with the lower metric is used.', facts: s => { const j = M.rtableAt(at(s, 'rtable')).jam, c = j ? M.COST_JAM : M.COST; return [['via R2', M.metricVia('R2', c)], ['via R3', M.metricVia('R3', c)]]; } },
  hops: { text: 'The path from your computer: the gateway, ISP routers, the destination.', facts: () => [['hops', M.HOPS.length]] },
  tfail: { text: `A link that fails after hop ${M.TRACE.fail}: hops beyond it never answer.`, facts: () => [['last hop to answer', `${M.TRACE.fail}: ${M.HOPS[M.TRACE.fail - 1][0]}`]] },
  tout: { text: 'traceroute’s output: one line per hop, its address and three response times.', facts: () => [['hops', M.HOPS.length], ['biggest jump', `hop ${M.BIG_JUMP[0]}, +${M.BIG_JUMP[1].toFixed(1)} ms`]] },
  flat: { text: 'A flat network: nothing inside it stops a compromised device reaching the others.', facts: s => [['compromised', `${M.infected(at(s, 'threat'), false)} of ${M.LAT.n}`]] },
  segd: { text: 'The same devices in two segments, with an access control boundary between them.', facts: s => [['compromised', `${M.infected(at(s, 'threat'), true)} of ${M.LAT.n}`]] },
  fw: { text: 'A firewall between the segments blocks unauthorized traffic, containing the compromise.', facts: () => [['limits', 'lateral movement']] },
  line: { text: 'Traffic from the Internet to the network’s switch.', facts: () => [['packets', M.STREAM.n], ['malicious', M.STREAM.bad.length]] },
  idsbox: { text: 'An IDS monitors traffic and generates alerts when it detects a threat. It does not stop the traffic.', facts: () => [['action', 'alert']] },
  ipswall: { text: 'An IPS inspects traffic in line and can block suspicious traffic immediately.', facts: () => [['action', 'block']] },
  stream: { text: 'Packets: normal (paper) and malicious (red).', facts: () => [['malicious', M.STREAM.bad.map(i => `packet ${i + 1}`).join(', ')]] },
  log: { text: 'Log lines: indicators of threats (red) and of performance or configuration problems (blue).', facts: () => [['threat', M.LOG.filter(l => l[3] === 'threat').length], ['performance', M.LOG.filter(l => l[3] === 'performance').length]] },
  switch: { text: `A switch with ${M.PORTS} access ports, each configured with a VLAN ID.`, facts: () => M.VLANS.map(([id, nm, ps]) => [`VLAN ${id} ${nm}`, `ports ${ps.join(', ')}`]) },
  vdevs: { text: 'Devices grouped by function: office, smart and IoT, media, family.', facts: () => M.VLANS.map(([id, , , d]) => [`VLAN ${id}`, d]) },
  bcast: { text: 'A broadcast reaches only the ports of the sender’s VLAN.', facts: s => { const v = M.vlanAt(at(s, 'vlan')); return [['from port', v.from], ['VLAN', M.vlanOf(v.from)]]; } },
  vbrief: { text: 'show vlan brief: each VLAN, its name and status, and its ports.', facts: () => [['VLANs', M.VLANS.length]] },
  hextets: { text: `${B6.hextets} hextets of ${B6.per} bits each, in hexadecimal.`, facts: s => { const v = M.ipv6At(at(s, 'ipv6')); return [['full', E6[v.k]], ['compressed', M.compress(E6[v.k])]]; } },
  zrun: { text: 'The longest run of all-zero hextets, replaced by :: (once per address).', facts: () => [['addresses', `2^${B6.bits}`]] },
  rnet2: { text: 'A switch, two routers, two ways to the Internet.', facts: () => [['routers', 2], ['ways out', 2]] },
  ups: { text: 'An uninterruptible power supply: backup power when the mains fails.', facts: s => [['power', M.redundAt(at(s, 'redund')).k === 3 ? 'from the UPS' : 'mains']] },
  failpt: { text: 'The part that failed in this stage of the loop.', facts: s => { const r = M.redundAt(at(s, 'redund')); return [['stage', M.FAILS[r.k][0]], ['what takes over', M.FAILS[r.k][1]]]; } },
  flow: { text: 'Traffic from the network to the Internet: red on the usual path, blue on a backup.', facts: s => { const r = M.redundAt(at(s, 'redund')); return [['route', arrow(M.RED_ROUTES[r.k])]]; } },
};
