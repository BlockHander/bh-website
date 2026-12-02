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
const rules = (rs, pre0 = 'Rule') => rs.map((r, i) => `${pre0} ${i + 1}: ${M.ruleText(r)}`);
const N = M.NET, A = M.ARP, F = M.FLOOD, D = M.DNS, Sm = M.SMURF, W = M.WIFI;
const [PK0, PK1, PK2] = M.NET_PK;
const full = M.macTable(M.RUN.flood * 0.8, false), safe = M.macTable(M.RUN.flood * 0.8, true);
const ai = [M.AI.lo, 50, M.AI.hi].map(th => [th, M.aiCounts(th)]);
const out = M.ANOM.today.map((v, i) => [i, v]).filter(([i]) => M.ANOM_OUT[i]);

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Securing networks', sub: 'attacks on networks, the controls that stop them, and how to detect them',
    body: `
      <p class="lede">Data moving between devices gives adversaries new openings. Defenders decide how a network is <b>divided</b>, where its <b>firewalls</b> stand, and what they <b>watch</b>.</p>
      <p>In the figure (a hypothetical organization) a web server sits in a <b>screened subnet</b> between two firewalls. Firewall A lets ${esc(PK0.name)} through (${M.pkText(PK0.p)}). It denies ${esc(PK1.name)}. And if the web server is ever compromised, Firewall B still denies ${esc(PK2.name)}.</p>
      <p>This chapter is Unit 3 of AP Cybersecurity, <b>Securing Networks</b> (about 26 class periods): common network attacks and the risk they pose (3.1), managerial controls and wireless security (3.2), segmentation (3.3), firewalls and their rules (3.4), and detecting network attacks with automated tools and log files (3.5).</p>
      <p>The exam is weighted by skill, not by unit: Analyze Risk, Mitigate Risk and Detect Attacks, 25–40% each. All three show up here: judging the risk from a network vulnerability, configuring a firewall, and finding an attack in a log.</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 34, dist: 60 }, lit: 'dmz', look: {}, scene: 'net',
    fig: 'A screened subnet between two firewalls',
  },
  {
    kicker: '3.1', title: 'ARP poisoning', sub: 'an on-path attack on the local network',
    body: `
      <p class="lede">The default gateway uses the <b>address resolution protocol (ARP)</b> to build a table that pairs each IP address with a MAC address. Frames go to whichever MAC the table names.</p>
      <p>In an <b>ARP poisoning</b> attack, an adversary sends falsified ARP packets to the default gateway. They link the target’s IP address to the adversary’s MAC address, so the adversary’s device receives traffic meant for the target. Faking a MAC address this way is <b>MAC spoofing</b>.</p>
      ${pre(['IP address      MAC address', `${A.gw.ip.padEnd(15)} ${A.gw.mac}`, `${A.target.ip.padEnd(15)} ${A.attacker.mac}`, `${A.attacker.ip.padEnd(15)} ${A.attacker.mac}`], { r: [2, 3] })}
      <p>In the figure (hypothetical), ${A.forged} forged replies say “${A.target.ip} is-at ${A.attacker.mac}”. The gateway’s row for the laptop now holds the adversary’s MAC, so frames for ${A.target.ip} detour through the adversary, who keeps a copy and sends them on.</p>
      <p>This is an <b>on-path attack</b> (man-in-the-middle): the adversary sits in a data stream between two parties, captures both sides’ data, and copies or alters it before sending it on. Each party thinks it is talking directly to the other.</p>
      <p>The tell is in the table: <b>two IP addresses paired with the same MAC</b>.</p>`,
    cam: { target: [ST.arp, 1.4, 0], az: -4, el: 22, dist: 50 }, lit: 'arpattacker', look: {}, scene: 'arp',
    fig: 'Forged replies rewrite the ARP table',
  },
  {
    kicker: '3.1', title: 'MAC flooding', sub: 'forcing a switch to broadcast',
    body: `
      <p class="lede">A switch learns which MAC address sits on which port and sends each frame out of one port only. Its MAC address table has a fixed size.</p>
      <p>In a <b>MAC flooding</b> attack, an adversary sends the switch many Ethernet frames, each from a different MAC address. In the figure (hypothetical) the table holds ${F.cap} addresses. The adversary on port ${F.port} sends ${F.fakes} frames from made-up addresses, so the real entries are pushed out (${full.rows.filter(r => r.fake).length} of ${F.cap} rows are fake).</p>
      <p>The switch no longer knows where PC 3 is. When PC 1 sends PC 3 a frame, the switch falls back to broadcasting: the frame goes out of <b>every</b> port, and the adversary gets a copy.</p>
      <p>Once frames are broadcast, the adversary can collect all of them, which could expose sensitive information. That is <b>eavesdropping</b> (or <b>sniffing</b>): capturing data in transit and recording and copying it.</p>
      <p>Adversaries who physically plug into an open data port can do this, launch DoS attacks, or spoof MAC addresses, unless <b>port security</b> is enabled on the switch (3.3).</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'flooder', look: { ps: 0 }, scene: 'flood',
    fig: 'A MAC table flooded with fake addresses',
  },
  {
    kicker: '3.1', title: 'DNS poisoning', sub: 'a planted record, a fake login page',
    body: `
      <p class="lede">Browsers ask a DNS server for the IP address of a name. Whatever record the server holds is where the browser goes.</p>
      <p>In a <b>DNS poisoning</b> attack, an adversary pretends to be an authoritative name server (NS) and plants a fake DNS record on a DNS server. Browsers asking for the name are redirected to a malicious website built to steal credentials.</p>
      ${pre([`before:  ${D.name}  A  ${D.real}`, `after:   ${D.name}  A  ${D.fake}`], { r: [1] })}
      <p>In the figure (hypothetical), the first visit reaches the real site at ${D.real}. Then the adversary plants a record pointing ${D.name} at ${D.fake}. The next lookup returns the fake address, and the user types a username and password into a look-alike page.</p>
      <p>That is <b>credential harvesting</b>: adversaries set up a fake login site that looks like the real one, users enter real credentials, and the adversaries capture and use them.</p>
      <p>DNS poisoning is hard to detect. One sign is on the real site’s side: an abrupt, otherwise unexplained <b>drop in traffic</b> to the organization’s website means its DNS records should be examined.</p>`,
    cam: { target: [ST.dns - 0.5, 1.4, 0], az: -4, el: 24, dist: 56 }, lit: 'fakesite', look: {}, scene: 'dns',
    fig: 'A planted DNS record',
  },
  {
    kicker: '3.1', title: 'Smurf attacks and denial of service', sub: 'one request, a reply from every device',
    body: `
      <p class="lede">A <b>denial of service (DoS)</b> attack makes a system or resource unavailable to authorized users. A <b>smurf attack</b> tries to do it with Internet Control Message Protocol (ICMP) requests.</p>
      <p>The adversary sends ICMP requests carrying the <b>victim’s</b> address as the source, to the network’s <b>broadcast address</b>. The gateway passes each request to every device on the network, and every device replies to the victim.</p>
      ${pre([`ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`], { r: [0, 1, 2] })}
      <p>In the figure (hypothetical) the network ${Sm.net} has ${Sm.hosts} devices. Each of the adversary’s ${Sm.sent} requests becomes ${Sm.hosts} replies, so the victim receives ${Sm.sent} × ${Sm.hosts} = ${M.SMURF_REPLIES}. On a real network with hundreds of devices, the flood can block legitimate messages.</p>
      <p>When multiple devices attack the same target at once, it is a <b>distributed denial of service (DDoS)</b> attack.</p>`,
    cam: { target: [ST.smurf + 0.6, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'smurfadv', look: {}, scene: 'smurf',
    fig: 'A smurf attack fans out',
  },
  {
    kicker: '3.1', title: 'How adversaries get in', sub: 'firewalls, ports, signals and lateral movement',
    body: `
      <p class="lede">Each network vulnerability lets an adversary steal, disrupt or destroy network communication.</p>
      <p><b>Missing or misconfigured firewalls</b>: adversaries can send malicious traffic in to flood the network (DoS), to map its internal structure, or to spoof a legitimate device.</p>
      <p><b>Lateral movement</b>: an adversary who has compromised one device often uses that access to compromise other devices on the local area network (LAN).</p>
      <p><b>Open data ports</b>: plugging into a switch port gives access to the LAN unless port security is enabled. An adversary can also plug a wireless access point into an open port, creating a <b>rogue access point</b>: direct wireless access to the LAN, maybe from outside the building, bypassing every firewall.</p>
      <p><b>Signals that leave the building</b>: in the figure (hypothetical) the access point reaches about ${W.reach} m, and an outsider ${M.WIFI_DOUT.toFixed(1)} m away hears its beacon frames (SSID ${c(W.ssid)}, ${W.enc}). From there an adversary can learn about the network and attempt eavesdropping and cryptographic attacks, including trying to break the wireless encryption.</p>
      <p><b>Networks that don’t authenticate devices and users</b> make it easier for adversaries to join and attack from inside.</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'outsider', look: { secure: 0 }, scene: 'wifi',
    fig: 'A signal leaking outside, and a rogue access point',
  },
  {
    kicker: '3.1', title: 'Risk from network vulnerabilities', sub: 'high, moderate, low',
    body: `
      <p class="lede">Network vulnerabilities can let adversaries intercept and alter data in transit, launch DoS attacks, or move laterally to more sensitive or critical systems: a risk to confidentiality, integrity and availability.</p>
      <p>Risk combines how likely an exploit is with how severe its impact would be. Exploiting a network vulnerability often takes advanced technical ability and knowledge, which lowers the likelihood. The CED’s three examples:</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(([lvl, ex, , , why]) => [lvl, ex, why]))}
      <p><b>High</b> risks let an adversary easily have a significant impact by capturing traffic, spoofing a legitimate device, or launching a DoS attack. <b>Moderate</b> risks might give adversaries information about systems or devices on the network. <b>Low</b> risks would be difficult to exploit and likely have minimal negative impact.</p>
      <p><b>Automated vulnerability scanners</b> check networks, devices and applications for known vulnerabilities and produce a report, often with each vulnerability’s severity and mitigation recommendations.</p>`,
    cam: { target: [ST.risk, 1.8, 0], az: -4, el: 16, dist: 44 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: 'Three network vulnerabilities, ranked',
  },
  {
    kicker: '3.2', title: 'Managerial controls', sub: 'router, switch, VPN and wireless policies',
    body: `
      <p class="lede">A security policy sets the <b>minimum configuration standard</b> for a kind of network equipment. These are managerial controls.</p>
      ${tbl(['policy', 'may include'], [
        ['Router security', 'banning local user accounts (logins go through an approved authentication server); disabling unnecessary services such as Telnet; requiring a firewall (possibly a separate device)'],
        ['Switch security', 'banning local user accounts; requiring port security; using MAC filtering'],
        ['VPN', 'which roles may use a VPN to reach the internal network; authentication requirements (a public/private key system or MFA); no split tunneling'],
        ['Wireless security', 'authenticating through an extensible authentication protocol (EAP) to an approved server; encrypting all wireless traffic with AES at a minimum key length; disabling beacon frames'],
      ])}
      <p>A <b>virtual private network (VPN)</b> carries a remote employee’s traffic to the organization through an encrypted tunnel. With <b>split tunneling</b> (dual tunneling), some of the laptop’s traffic goes straight to the internet outside the tunnel, as in the second half of the figure’s loop; the VPN policy prohibits it.</p>`,
    cam: { target: [ST.vpn, 1.6, 0], az: -4, el: 26, dist: 56 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: 'A VPN tunnel and a split tunnel',
  },
  {
    kicker: '3.2', title: 'Wireless security', sub: 'configuring an access point',
    body: `
      <p class="lede">The same building as before, with the access point configured. Every setting below is one the CED names.</p>
      <p><b>Disable beacon frames.</b> Turning off beacon broadcasting makes it harder for adversaries to find the network and learn its basic properties.</p>
      <p><b>Control direction and signal strength</b> so the signal doesn’t extend beyond the space it is meant to cover. In the figure the reach drops from ${W.reach} m to ${W.cut} m, inside the nearest wall (${M.WIFI_WALL} m away), and the outsider ${M.WIFI_DOUT.toFixed(1)} m away no longer hears it.</p>
      <p><b>Enable strong encryption</b> so intercepted wireless frames can’t be read. WEP, WPS and the original WPA have known vulnerabilities and are insecure; <b>WPA3</b> is currently the strongest. The figure moves from ${W.enc} to ${W.strong}.</p>
      <p><b>Enable MAC filtering</b> to keep unauthorized devices off the network, and <b>require users to authenticate</b> when they join.</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'wap', look: { secure: 1 }, scene: 'wifi',
    fig: 'The signal kept inside',
  },
  {
    kicker: '3.3', title: 'Network segmentation', sub: 'subnets, VLANs and screened subnets',
    body: `
      <p class="lede"><b>Network segmentation</b> divides a network into smaller, isolated segments or subnetworks (<b>subnets</b>).</p>
      <p>In the figure, malware on device 1 spreads one device at a time. On the flat network it reaches all ${M.SEG.n}. Split into ${M.SUBNETS.join(' and ')}, it reaches only the ${M.exposed(true)} in its own subnet. Dividing a network isolates traffic, so an attack on one subnet can’t reach devices on another, and a breach exposes fewer devices.</p>
      <p>Three techniques:</p>
      <p><b>Subnetting</b> creates subnets based on IP addressing.</p>
      <p><b>VLANs</b>: switches can logically separate devices that are physically connected to the same central switches.</p>
      <p>A <b>screened subnet</b> (demilitarized zone, DMZ), made with firewall zones and rules, sits between public networks like the internet and the internal network. It is usually a lower security zone and holds the organization’s public-facing resources, like the web server in this chapter’s first figure.</p>
      <p>Segments can get different policies and controls: higher security zones and lower security zones.</p>`,
    cam: { target: [ST.seg + 1, 0.6, 0], az: -4, el: 46, dist: 66 }, lit: 'segmented', look: {}, scene: 'seg',
    fig: 'A breach in a flat and a segmented network',
  },
  {
    kicker: '3.3', title: 'Port security', sub: 'a limit on addresses per switch port',
    body: `
      <p class="lede">Port security on a switch prevents MAC flooding by limiting how many addresses can be assigned to any single switch port.</p>
      <p>The same switch and the same ${F.fakes} fake frames as in 3.1, now with port security set to ${F.maxPerPort} addresses per port. Port ${F.port} learns ${F.maxPerPort} and then shuts; the rest are dropped.</p>
      ${tbl(['', 'rows used', 'fake rows', 'PC 3 still known?'], [
        ['no port security', `${full.rows.length} of ${F.cap}`, full.rows.filter(r => r.fake).length, full.rows.some(r => r.nm === 'PC 3') ? 'yes' : 'no: frames flooded'],
        [`port security (${F.maxPerPort} per port)`, `${safe.rows.length} of ${F.cap}`, safe.rows.filter(r => r.fake).length, safe.rows.some(r => r.nm === 'PC 3') ? 'yes: delivered to one port' : 'no'],
      ])}
      <p>The table never fills, so PC 1’s frame for PC 3 goes to PC 3’s port alone. A switch security policy (3.2) can require port security on every switch.</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'switch', look: { ps: 1 }, scene: 'flood',
    fig: 'Port security shuts the flooding port',
  },
  {
    kicker: '3.4', title: 'Kinds of firewall', sub: 'stateless, stateful, next-generation',
    body: `
      <p class="lede">A <b>firewall</b> allows or denies network traffic in or out of a network. It is software, hosted on a standalone device or built into another device such as a router.</p>
      <p>A <b>stateless</b> firewall filters on what is in packet headers: IP addresses, ports and protocols.</p>
      <p>A <b>stateful</b> firewall (dynamic packet filtering) also tracks the <b>state of connections</b> passing through it, so it can filter by connection-related rules: more control over what comes in and goes out.</p>
      <p>A <b>next-generation firewall (NGFW)</b> does both and adds advanced features: intrusion prevention, deep packet inspection, and filtering by application type.</p>
      ${tbl(['packet (hypothetical)', ...M.FW_TYPES.map(t => t[0])], M.FW_PKS.map(p => [esc(p.name), ...M.FW_TYPES.map((_, i) => (M.fwPass(i, p) ? 'passes' : '<b>dropped</b>'))]))}
      <p>Every packet in the figure has headers the rules allow. Only the stateful firewall and the NGFW notice that the forged reply belongs to no connection, and only the NGFW looks inside the allowed session.</p>`,
    cam: { target: [ST.fw + 0.4, 0.8, 0], az: -4, el: 34, dist: 52 }, lit: 'ngfw', look: {}, scene: 'fw',
    fig: 'Three firewalls, three packets',
  },
  {
    kicker: '3.4', title: 'Access control lists', sub: 'checked in order; the first match decides',
    body: `
      <p class="lede">Network administrators write an <b>access control list (ACL)</b>: the rules a firewall uses to permit or deny inbound and outbound traffic.</p>
      <p>A typical rule names the <b>direction</b> (inbound or outbound), the <b>criterion</b> (IP addresses, logical port, service or application) and the <b>action</b> (permit or deny). Rules are <b>checked in order</b>, and the first rule that matches is executed.</p>
      ${pre(rules(M.ACL))}
      ${tbl(['inbound packet', 'first match', 'result'], M.ACL_PK.map((p, i) => [M.pkText(p), `rule ${M.ACL_HIT[i] + 1}`, M.ACL[M.ACL_HIT[i]].act]))}
      <p>${M.ACL_PK[1].from} wants port 443, which rule 2 allows, but rule 1 matches first: its whole block ${M.ACL[0].from} is denied. The last rule denies anything no earlier rule allowed.</p>`,
    cam: { target: [ST.acl, 2.0, 0], az: -4, el: 16, dist: 50 }, lit: 'acltable', look: {}, scene: 'acl',
    fig: 'An ACL read from the top',
  },
  {
    kicker: '3.4', title: 'Rule order', sub: 'the same rules, a different result',
    body: `
      <p class="lede">Rules are applied in order, so changing the order of a set of rules can change which traffic is allowed or denied.</p>
      <p>The CED’s example allows SSH and denies other inbound TCP:</p>
      ${pre(rules(M.ORDER[0]))}
      <p>Reversed, the deny rule matches first and blocks <b>all</b> inbound TCP, SSH included:</p>
      ${pre(rules(M.ORDER[1]))}
      ${tbl(['packet', 'CED’s order', 'reversed'], M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p), M.decide(M.ORDER[1], p)]))}
      <p>The rule of thumb that follows: put the specific exceptions above the broad rules they are exceptions to, and give thought to the precedence of filtering priorities whenever a rule is added.</p>`,
    cam: { target: [ST.order + 0.4, 2.2, 0], az: -4, el: 16, dist: 62 }, lit: 'order2', look: {}, scene: 'order',
    fig: 'Two rules, two orders',
  },
  {
    kicker: '3.4', title: 'Placing and configuring firewalls', sub: 'a firewall for every segment and every way in',
    body: `
      <p class="lede">Each segment of a network should have a firewall to control data in and out of it, and so should every point of ingress and egress between the internal network and the public internet.</p>
      <p>Segments can need different security based on the data and services in them, so each firewall’s level of security is set independently. The requirements say which traffic, from which sources or to which destinations, is allowed or denied; the rules then filter on source or destination port or IP address, service, protocol or application.</p>
      <p><b>Firewall A</b> (hypothetical requirement: outsiders may reach the web server over HTTPS, nothing else):</p>
      ${pre(rules(M.FW_A))}
      <p><b>Firewall B</b> (only devices on the internal network ${N.lan} may reach the file server ${N.file}):</p>
      ${pre(rules(M.FW_B))}
      ${tbl(['packet', 'decided by', 'result'], M.NET_PK.map(k => [esc(k.name), `Firewall ${k.fw}, rule ${k.rule + 1}`, k.verdict]))}
      <p>The CED’s own examples read the same way: “Allow inbound TCP port 22 from ALL” lets in SSH from anywhere; “Deny inbound TCP port 80 from 192.168.1.0/24” blocks web traffic from 192.168.1.0 to 192.168.1.255.</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 46, dist: 62 }, lit: 'fwB', look: {}, scene: 'net',
    fig: 'Two firewalls, set independently',
  },
  {
    kicker: '3.5', title: 'Automated detection tools', sub: 'NIDS, NIPS and SIEM',
    body: `
      <p class="lede">Automated detection tools analyze data collected from the network and its devices (switches and routers, servers, firewalls, user computers), often gathered in <b>log files</b>.</p>
      <p>A <b>network intrusion detection system (NIDS)</b> analyzes that data to decide whether malicious activity is happening on the network. When it detects an attack, it <b>generates an alert</b>. In the figure, the NIDS watches a copy of the traffic: the malicious packet raises an alert but still reaches the server.</p>
      <p>A <b>network intrusion prevention system (NIPS)</b> does the same analysis and can also <b>mitigate or halt</b> the attack: closing ports, blocking specific IP or MAC addresses, or rejecting specific protocols. In the figure it sits in the path and stops the packet.</p>
      <p>A <b>security information and event management (SIEM)</b> system collects and analyzes data from many sources (firewalls, NIDS/NIPS, device logs, application logs) to find patterns that may indicate an attack, and raises an alert. Security analysts investigate each alert to decide whether it is a true threat, then follow standard operating procedures to resolve or escalate it.</p>`,
    cam: { target: [ST.ids + 0.8, 0.8, 0], az: -4, el: 34, dist: 62 }, lit: 'nips', look: {}, scene: 'ids',
    fig: 'A NIDS alerts, a NIPS blocks',
  },
  {
    kicker: '3.5', title: 'AI in threat detection', sub: 'a likelihood, and a threshold',
    body: `
      <p class="lede">Computers log every action users take, and firewalls, IDS, IPS and other sensors log all the traffic past them. A medium-sized organization logs millions, even tens of millions, of data points a day: more than any team of humans can analyze.</p>
      <p>Threat detection teams build AI algorithms that analyze large amounts of data and classify patterns as malicious or normal. These models are <b>probabilistic</b>: they report a percentage, the likelihood that something is malicious.</p>
      <p>Each organization sets its own <b>threshold</b> for the likelihood that triggers an alert. In the figure (hypothetical: ${M.AI.benign.length + M.AI.bad.length} events, ${M.AI.bad.length} of them attacks) the threshold sweeps from ${M.AI.lo}% to ${M.AI.hi}%:</p>
      ${tbl(['threshold', 'alerts', 'false alerts', 'attacks missed'], ai.map(([th, k]) => [`${th}%`, k.alerts, k.falseAlerts, k.missed]))}
      <p>Set it <b>too high</b> and real attacks go undetected. Set it <b>too low</b> and the security team is overwhelmed with false alerts.</p>`,
    cam: { target: [ST.ai + 0.4, 1.9, 0], az: -2, el: 8, dist: 46 }, lit: 'threshold', look: {}, scene: 'ai',
    fig: 'Scores against a sweeping threshold',
  },
  {
    kicker: '3.5', title: 'Signature, anomaly or hybrid', sub: 'choosing a detection method and weighing its impact',
    body: `
      <p class="lede"><b>Signature-based</b> detection compares data with a database of known indicators of compromise (IoCs), called <b>signatures</b>. <b>Anomaly-based</b> detection compares data with a <b>baseline</b> recorded on uncompromised systems and alerts on data types or volumes outside a tolerance range.</p>
      <p>In the figure, the signature checker catches the known attack (${M.SIG.pks[1][0]} is in its database) but misses the novel one: it has no signature yet. The anomaly chart (hypothetical, baseline ±${M.ANOM.tol * 100}%) flags hours ${list(out.map(([i]) => i + 1))}, at ${list(out.map(([, v]) => v))} against baselines of ${list(out.map(([i]) => M.ANOM.base[i]))}.</p>
      <p>Choosing a method, by the CED’s criteria:</p>
      ${tbl(['criterion', 'points to'], [
        ['high traffic volume', 'signature: more efficient, runs faster'],
        ['consistent traffic patterns', 'anomaly: it relies on them'],
        ['sensitive or critical data or services', 'hybrid: both methods combined'],
        ['novel attacks likely', 'anomaly (signatures can’t detect a new attack), when hybrid costs too much'],
      ])}
      <p>Weighing the impact: <b>speed</b>, signature is faster, so response is faster. <b>Cost</b>: anomaly needs more expensive hardware, and hybrid is the most expensive. <b>False positives</b>: signature has almost none; anomaly and hybrid have more, which wastes time and leads to <b>alert fatigue</b>, responders assuming alerts are false before investigating. <b>False negatives</b>: signature systems are easier to bypass, and a missed attack can lead to loss, harm, disruption or destruction. Signature databases must be kept updated with the latest IoCs.</p>`,
    cam: { target: [ST.sig - 0.5, 2.0, 0], az: -2, el: 14, dist: 66 }, lit: 'sigdb', look: {}, scene: 'sig',
    fig: 'A known attack caught, a novel one missed',
  },
  {
    kicker: '3.5', title: 'Indicators in the logs', sub: 'what each network attack leaves behind',
    body: `
      <p class="lede">Network IoCs turn up in network traffic, often in packet capture files: in source and destination IP addresses, ports and protocols.</p>
      ${pre(M.LOG.map(([t, l], i) => `${String(i + 1).padStart(2)}  ${t}  ${l}`), { r: M.IOC.flatMap(([ls]) => ls) })}
      ${tbl(['lines', 'indicator'], M.IOC.map(([ls, what]) => [ls.map(i => i + 1).join(', '), esc(what)]))}
      <p>The CED’s network IoCs: connections to known malicious IP addresses; <b>unauthorized network scans</b> (lines ${M.IOC[0][0].map(i => i + 1).join(', ')}: ports ${M.SCAN_PORTS.join(', ')} from one source in seconds); unusual spikes or slowdowns in traffic; and <b>mismatched port-application traffic</b>.</p>
      ${tbl(['attack', 'how it is detected'], [
        ['evil twin', 'regularly scan for SSIDs that look suspicious or similar to local legitimate ones; locate and disable the access point by signal triangulation'],
        ['jamming', 'no wireless device in one physical space can connect; scan for electromagnetic (EM) noise in the wireless range'],
        ['ARP poisoning', 'unusual ARP messages, especially duplicate MAC addresses; check the default gateway’s ARP table'],
        ['MAC flooding', 'an unexpected surge of Ethernet frames with different MAC addresses; check the switch’s MAC table'],
        ['DNS poisoning', 'hard to detect; an abrupt, unexplained drop in website traffic means examine the DNS records'],
        ['smurf', 'a sudden increase in ICMP requests sent to the broadcast address'],
      ])}`,
    cam: { target: [ST.log - 0.6, 2.4, 0], az: -2, el: 6, dist: 56 }, lit: 'netlog', look: {}, scene: 'log',
    fig: 'A network log, indicator by indicator',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  inet: { text: 'The public internet: customers and adversaries alike (hypothetical addresses).', facts: () => [['customer', N.customer], ['adversary', N.attacker]] },
  fwA: { text: 'Firewall A, between the internet and the screened subnet: only HTTPS to the web server gets in.', facts: () => rules(M.FW_A).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  dmz: { text: 'The screened subnet (DMZ): behind a firewall but still reachable from outside. It holds the public-facing web server, apart from the internal network.', facts: () => [['web server', N.web], ['zone', 'lower security']] },
  fwB: { text: 'Firewall B, in front of the LAN: stricter. Nothing that starts outside the LAN reaches the file server, even from the screened subnet.', facts: () => rules(M.FW_B).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  lan: { text: 'The internal LAN: staff computers and the file server with sensitive records.', facts: () => [['network', N.lan], ['file server', N.file]] },
  netpk: { text: 'Each packet is checked by each firewall it meets; the first matching rule decides.', facts: s => { const k = M.NET_PK[M.netAt(at(s, 'net')).k]; return [['packet', esc(k.name)], ['result', `${k.verdict} at Firewall ${k.fw}, rule ${k.rule + 1}`]]; } },
  gateway: { text: 'The default gateway and its ARP table: each IP address paired with a MAC address.', facts: s => [['row for the laptop', M.arpMac(at(s, 'arp'))]] },
  arplan: { text: 'The LAN: a switch joins the gateway, the laptop and the adversary’s device.', facts: () => [['laptop', `${A.target.ip} · ${A.target.mac}`]] },
  arpattacker: { text: 'The adversary sends falsified ARP replies linking the laptop’s IP to its own MAC (MAC spoofing), then copies frames and sends them on: an on-path attack.', facts: s => [['adversary', `${A.attacker.ip} · ${A.attacker.mac}`], ['copies kept', M.arpCopied(at(s, 'arp'))]] },
  arpframes: { text: 'Frames for the laptop. Each goes to whichever MAC the gateway’s table names when it leaves.', facts: s => [['table says', M.arpMac(at(s, 'arp'))]] },
  switch: { text: `The switch and its MAC address table (${F.cap} rows in this figure). With port security a port learns at most ${F.maxPerPort} addresses, then shuts.`, facts: s => { const t = M.macTable(at(s, 'flood'), false); return [['rows used', `${t.rows.length} of ${F.cap}`], ['fake rows', t.rows.filter(r => r.fake).length]]; } },
  floodpcs: { text: 'Three legitimate devices, each on its own port.', facts: () => F.legit.map(([nm, mac, p]) => [`${nm} · port ${p}`, mac]) },
  flooder: { text: `The adversary on port ${F.port}: frame after frame, each from a different made-up MAC address.`, facts: s => [['fake frames sent', M.macTable(at(s, 'flood'), false).sent]] },
  floodframe: { text: 'PC 1’s frame for PC 3: to one port if the switch knows where PC 3 is, out of every port if not.', facts: () => [['without port security', 'broadcast'], ['with port security', 'PC 3 only']] },
  browser: { text: 'The user’s laptop asks the DNS server for the name’s address, then visits whatever comes back.', facts: () => [['name', D.name]] },
  resolver: { text: 'The DNS server answers from its cached records.', facts: s => [['record', M.dnsAt(at(s, 'dns')).poisoned ? D.fake : D.real]] },
  realsite: { text: 'The real site. After the poisoning its traffic drops: a sign to examine DNS records.', facts: () => [['address', D.real]] },
  fakesite: { text: 'The look-alike site: a fake login page that captures the credentials users type (credential harvesting).', facts: () => [['address', D.fake]] },
  dnsadv: { text: 'The adversary pretends to be an authoritative name server and plants a fake record.', facts: () => [['planted', `${D.name} → ${D.fake}`]] },
  smurfadv: { text: 'The adversary sends ICMP requests to the broadcast address, with the victim’s address as the source.', facts: () => [['requests', Sm.sent], ['to', Sm.bcast]] },
  smurfgw: { text: 'The gateway passes each request for the broadcast address to every device on the network.', facts: () => [['devices', Sm.hosts]] },
  smurflan: { text: 'Every device answers the request, to the address it came from: the victim’s.', facts: () => [['network', Sm.net]] },
  victim: { text: 'The victim receives replies it never asked for, enough to block legitimate messages: a denial of service.', facts: s => [['replies', `${M.smurfAt(at(s, 'smurf')).replies} of ${M.SMURF_REPLIES}`]] },
  building: { text: 'The physical space the wireless network is meant to cover.', facts: () => [['nearest wall from the access point', `${M.WIFI_WALL} m`]] },
  wap: { text: 'The wireless access point. Configured: beacon frames off, power turned down, WPA3, MAC filtering and authentication.', facts: () => [['reach before', `${W.reach} m`], ['reach after', `${W.cut} m`]] },
  outsider: { text: 'An adversary outside the building, picking up the beacon frames: SSID and encryption protocol.', facts: () => [['distance', `${M.WIFI_DOUT.toFixed(1)} m`], ['hears it, before', M.hearsOutside(false) ? 'yes' : 'no'], ['hears it, after', M.hearsOutside(true) ? 'yes' : 'no']] },
  rogue: { text: 'A rogue access point plugged into an open network port: wireless access to the LAN that bypasses the firewalls.', facts: () => [['defense', 'port security, MAC filtering']] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', M.RISKS[0][4]]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', M.RISKS[1][4]]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', M.RISKS[2][4]]] },
  remote: { text: 'A remote employee’s laptop, on a network the organization doesn’t control.', facts: () => [['authentication', 'MFA or a key pair']] },
  vinet: { text: 'The public internet between the laptop and the office.', facts: () => [['traffic outside the tunnel', 'unprotected']] },
  tunnel: { text: 'The VPN tunnel: the laptop’s traffic, encrypted, to the office’s VPN gateway.', facts: () => [['gateway', M.VPN.office]] },
  office: { text: 'The office network, reached only through the VPN gateway.', facts: () => [['gateway', M.VPN.office]] },
  splitsite: { text: 'A public website. With split tunneling the laptop reaches it directly, outside the tunnel.', facts: s => [['split tunneling', M.vpnAt(at(s, 'vpn')).split > 0.5 ? 'on (prohibited)' : 'off']] },
  vpnpolicy: { text: 'The VPN policy: who may use the VPN, how they authenticate, and no split tunneling.', facts: () => [['kind', 'managerial control']] },
  flat: { text: 'A flat network: every device reachable from every other.', facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), false)} of ${M.SEG.n}`]] },
  segmented: { text: 'The same devices in two subnets, a firewall between them: the breach stays in one.', facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), true)} of ${M.SEG.n}`], ['subnets', M.SUBNETS.join(', ')]] },
  fwpk: { text: 'The same packet sent to all three firewalls.', facts: s => { const p = M.FW_PKS[M.fwAt(at(s, 'fw')).k]; return [['packet', esc(p.name)], ['headers allowed', p.header ? 'yes' : 'no'], ['in a connection', p.state ? 'yes' : 'no'], ['content clean', p.clean ? 'yes' : 'no']]; } },
  stateless: { text: 'A stateless firewall: filters on packet headers (IP addresses, ports, protocols).', facts: () => [['looks at', M.FW_TYPES[0][1]]] },
  stateful: { text: 'A stateful firewall (dynamic packet filtering): also tracks the state of each connection.', facts: () => [['looks at', M.FW_TYPES[1][1]]] },
  ngfw: { text: 'A next-generation firewall: stateless and stateful filtering plus intrusion prevention, deep packet inspection and filtering by application.', facts: () => [['looks at', M.FW_TYPES[2][1]]] },
  acltable: { text: 'The ACL, checked from the top. The first rule that matches is executed; the last rule denies everything else.', facts: s => { const a = M.aclAt(at(s, 'acl')); return [['packet', M.pkText(M.ACL_PK[a.k])], ['first match', `rule ${a.hit + 1}: ${M.ACL[a.hit].act}`]]; } },
  aclwall: { text: 'The firewall in front of the web server.', facts: () => [['rules', M.ACL.length]] },
  aclpk: { text: 'Inbound packets, one at a time.', facts: s => [['packet', M.pkText(M.ACL_PK[M.aclAt(at(s, 'acl')).k])]] },
  order1: { text: 'The CED’s order: allow SSH, then deny other inbound TCP.', facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p)]) },
  order2: { text: 'Reversed: the deny rule matches every TCP packet first, SSH included.', facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[1], p)]) },
  nids: { text: 'A NIDS analyzes a copy of the traffic and generates an alert. It does not stop the attack.', facts: () => [['response', 'alert']] },
  nips: { text: 'A NIPS sits in the path: it can close ports, block IP or MAC addresses, or reject protocols.', facts: () => [['response', 'block']] },
  siem: { text: 'A SIEM collects and analyzes data from many sources to find attack patterns; analysts investigate its alerts.', facts: () => [['sources', M.LOG_SOURCES.join(', ')]] },
  aiplot: { text: 'Events scored by an AI model: the likelihood each is malicious (hypothetical).', facts: () => [['normal events', M.AI.benign.length], ['attacks', M.AI.bad.length]] },
  threshold: { text: 'The alert threshold: events scored at or above it raise an alert.', facts: s => { const th = M.aiThreshold(at(s, 'ai')), k = M.aiCounts(th); return [['threshold', `${Math.round(th)}%`], ['false alerts', k.falseAlerts], ['attacks missed', k.missed]]; } },
  sigdb: { text: 'Signature-based detection: fast, almost no false positives, but blind to a new attack until its signature is added.', facts: () => [['signatures', M.SIG.db.join(', ')]] },
  anomaly: { text: `Anomaly-based detection: traffic against a baseline recorded on clean systems, with a ±${M.ANOM.tol * 100}% tolerance.`, facts: () => [['hours outside', out.map(([i]) => i + 1).join(', ')]] },
  netlog: { text: 'A network log (hypothetical). Each group of red lines is one indicator.', facts: s => [['indicator', esc(M.IOC[M.logAt(at(s, 'log')).k][1])]] },
};
