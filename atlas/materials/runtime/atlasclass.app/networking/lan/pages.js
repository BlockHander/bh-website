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
  return s1 && s2 ? `${b} and ${c} are both on the same network as ${a}` : s1 ? `${b} is on the same network as ${a}, and ${c} is not`
    : s2 ? `${b} is on a different network from ${a}, and ${c} is on the same one` : `${b} and ${c} are both on different networks from ${a}`;
};
const aclTable = rules => tbl(['rule', 'action', 'direction', 'protocol', 'port', 'from'], rules.map(([n, a, pr, p]) => [n, a, 'inbound', pr, p, 'ALL']));
const firstHit = (proto, port) => M.ACL[M.firstMatch(M.ACL, proto, port)];

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Managing many connections', sub: 'planning, building, securing and fixing a segmented LAN',
    body: `
      <p class="lede">A school hosts a gaming tournament: players, coaches, staff, judges and spectators, all on one network, with a livestream that must not drop.</p>
      <p>One flat network would put a spectator’s phone beside the server that runs the stream. So the network is <b>segmented</b>: players, staff and guests each get their own part, with its own range of addresses, joined by a router.</p>
      <p>In the figure (a hypothetical event) a player’s PC sends to the stream PC: through the players’ switch, up to the router, down to the staff switch. Then a guest’s phone reaches the internet through its own wireless network, never touching the staff segment.</p>
      <p>This is Unit 3 of AP Networking, the third of four units: from one device (Unit 1) and a small office or home network (Unit 2) to a <b>local area network with many segments</b>, before the global networks of Unit 4. It plans a network (3.1), builds it with switches and topologies (3.2), configures and verifies addresses and wireless access (3.3), secures its boundaries (3.4) and its traffic (3.5), and documents and troubleshoots it (3.6).</p>`,
    cam: { target: [ST.lan + 4.6, 0.4, 0.6], az: -6, el: 36, dist: 77 }, lit: 'lanpk', look: { ai: 0, doc: 0 }, scene: 'lan',
    fig: 'A segmented event network',
  },
  {
    kicker: '3.1', title: 'Choosing the endpoint devices', sub: 'the device follows the user’s role',
    body: `
      <p class="lede">The devices a segmented network needs depend on each <b>user role</b> and the <b>performance</b> it requires. Several different types of devices are often needed.</p>
      ${tbl(['role at the event', 'device', 'because'], M.ROLES.map(([r, d, w]) => [r, d, w]))}
      <p><b>Laptops</b> suit users who work across several browser-based platforms, type a lot, or multitask across applications. <b>Tablets and smartphones</b> suit mobile access to forms or dashboards, to view and update data quickly.</p>
      <p>Where high frame rates and low input latency matter (esports, cybersecurity competitions, video editing and rendering, large data analysis) the work needs <b>gaming consoles, desktops or high-performance laptops</b>.</p>
      <p><b>Management workstations and local servers</b> should be desktops or high-performance laptops with <b>wired Ethernet ports</b>, for reliable, consistent access to administrative tools such as file hosting and streaming. The bars in the figure show the performance each role needs.</p>`,
    cam: { target: [ST.roles + 0.4, 0.8, 0.2], az: -4, el: 26, dist: 42 }, lit: 'rolesHi', look: {}, scene: 'roles',
    fig: 'A device for each role',
  },
  {
    kicker: '3.1', title: 'Wired or wireless, and how many', sub: 'access points, switch ports, a router',
    body: `
      <p class="lede">Which connection a device gets depends on its primary function and the performance it needs.</p>
      <p><b>Wireless</b> gives scalable access to many devices. Use it for a <b>guest network</b> (visitors who need basic internet access but must not reach internal resources), an <b>internal network</b> for standard users, and an <b>administrator network</b> for secure, mobile access to administrative tools and data.</p>
      <p>One wireless access point (<b>WAP</b>) typically supports ${M.WAP.mobileLo}–${M.WAP.mobileHi} mobile devices or up to ${M.WAP.computers} computers or laptops. Signal strength falls with distance and with obstacles such as walls or EMI, so large or irregular spaces may need several. Planned at ${M.WAP.mobileLo} each, the event’s ${E.phones} spectator phones need ${E.phones} ÷ ${M.WAP.mobileLo} = ${M.WAPS_GUEST} WAPs (${M.WAPS_GUEST_HI} at ${M.WAP.mobileHi} each); staff laptops and judges’ tablets need ${M.WAPS_STAFF} more.</p>
      <p><b>Wired</b> connections are for devices that need high reliability, low latency or large data transfers: the players’ gaming computers, and the management workstations, server and livestream equipment. Each wired connection needs a <b>port on a switch</b>, so count the wired devices, the ports on each switch, the cables (number and length) and the switches:</p>
      ${tbl(['', 'count'], [['wired devices', `${E.gaming} + ${E.server} + ${E.stream} + ${E.mgmt} = ${M.WIRED}`], ['WAPs, each on a port', M.WAPS], ['ports needed', M.PORTS], [`free ports per ${M.SW.ports}-port switch (1 uplink)`, M.SW_FREE], ['switches', `⌈${M.PORTS} ÷ ${M.SW_FREE}⌉ = ${M.SWITCHES}`]])}
      <p><b>Routers</b> connect the segments and direct data between them by IP address. Every device in a segmented network is given a <b>default gateway</b>, the router, so it can send to other segments or to the internet.</p>`,
    cam: { target: [ST.count - 0.6, 0.6, 0.4], az: -4, el: 32, dist: 46 }, lit: 'switches', look: {}, scene: 'count',
    fig: 'Counting WAPs, ports and switches',
  },
  {
    kicker: '3.2', title: 'How data travel through segments', sub: 'switch or gateway: the host decides',
    body: `
      <p class="lede">A <b>segmented network</b> divides devices into groups to improve performance, management and security. Each segment has its own range of IP addresses, typically for a user type, a function or a resource. Segments can be made physically, with hardware, or logically, with software configuration.</p>
      <p>To send data, a host builds a <b>packet</b> whose header holds the source IP address, the destination IP address and other information for routing it. The host compares its own IPv4 address and subnet mask with the destination:</p>
      <p>If the destination is on the <b>same segment</b>, the data go directly to the destination’s <b>MAC address</b> through a switch. In the figure ${TR.src}/${TR.p} sends to ${TR.near}: same network, so the switch delivers it.</p>
      <p>If the destination is on a <b>different network or segment</b>, the data go to the <b>default gateway</b>, the router (${TR.gw}). The router’s <b>routing table</b> lists the routes packets can take; it compares the destination address with its entries and forwards the packet to a switch on the right segment, which delivers it. ${TR.far} matches ${M.RTABLE[M.lookup(TR.far)][0]}, so it leaves by ${M.RTABLE[M.lookup(TR.far)][1]}:</p>
      ${tbl(['destination', 'send to'], M.RTABLE)}`,
    cam: { target: [ST.travel - 1.0, 1, 0], az: -4, el: 30, dist: 42 }, lit: 'rtable', look: {}, scene: 'travel',
    fig: 'Same segment, other segment',
  },
  {
    kicker: '3.2', title: 'Ways to segment', sub: 'hardware, VLANs, subnets, SSIDs',
    body: `
      <p class="lede">Group devices, applications and services by their <b>sensitivity</b>, <b>access requirements</b> and <b>traffic needs</b>. Separating guest access, IoT devices, user workstations and internal services cuts congestion from broadcast messages and limits an adversary’s ability to move laterally.</p>
      ${tbl(['method', 'how', 'use it when'], [
        ['physical', 'separate switches, routers or cabling build isolated subnetworks', 'maximum isolation and security are needed: restricted zones, separate departments. Strong, but more complex and costly'],
        ['VLANs', 'ports on one switch are assigned to different virtual LANs', 'departments, device types or user roles share hardware; no extra hardware needed'],
        ['subnetting', 'a large network is divided into smaller address ranges', 'firewalls must enforce rules between IP groups, or broadcasts must be contained'],
        ['multiple SSIDs', 'each wireless network name goes to its own VLAN or subnet', 'groups such as staff and guests need separate wireless access']])}
      <p>On the left of the figure is the framework’s office: computers, VoIP phones and printers on one <b>managed switch</b>, their ports in ${M.VLANS.length} VLANs (${M.VLANS.map(v => `${v.id} ${v.name}`).join(', ')}). They share the hardware, but each VLAN’s frames reach only its own ports.</p>
      <p>On the right, a testing lab on its own switch and router, cabled to nothing else: <b>physical segmentation</b>, as in the framework’s university example.</p>`,
    cam: { target: [ST.seg + 1.2, 0.6, 0.6], az: -4, el: 32, dist: 40 }, lit: 'vlans', look: {}, scene: 'seg',
    fig: 'VLANs on one switch; a separate lab',
  },
  {
    kicker: '3.2', title: 'Wired topologies', sub: 'star, mesh and hybrid',
    body: `
      <p class="lede">A <b>topology</b> is chosen for a network’s needs: <b>reliability</b>, <b>cost</b> and <b>ease of maintenance</b>. Modern networks typically use star, mesh and hybrid; bus and ring are generally avoided for their limited fault tolerance and scalability.</p>
      <p>In a <b>star</b>, each node connects indirectly to every other through a central device, typically a switch. All data pass through it, so the network is easy to scale and troubleshoot. In a <b>mesh</b>, each node connects directly to every other: many paths, high fault tolerance, but more cabling, devices and management. ${M.TOPO_N} nodes need ${M.STAR_LINKS} cables as a star and ${M.TOPO_N} × ${M.TOPO_N - 1} ÷ 2 = ${M.MESH_LINKS} as a full mesh.</p>
      ${tbl(['', 'star', 'mesh'], [['reliability', 'nodes connect independently, but the central switch is a single point of failure', 'more reliable: other paths carry on when one connection fails'], ['cost', 'relatively cost-effective: minimal cabling and hardware', 'more expensive and complex: many connections and cables'], ['setup and upkeep', 'easy to install, scale and troubleshoot; ideal with limited resources', 'more complex to install, scale and maintain; ideal with dedicated support']])}
      <p>In the figure one cable fails in each: the star loses one node, the mesh loses nothing. Then the star’s switch fails, and every node is cut off. A <b>hybrid</b> combines star and mesh to balance performance, reliability and cost, common in large LANs whose segments have different needs.</p>`,
    cam: { target: [ST.topo, 0.4, 0.4], az: -4, el: 40, dist: 42 }, lit: 'mesh', look: {}, scene: 'topo',
    fig: 'Star and mesh, one failure each',
  },
  {
    kicker: '3.2', title: 'Checking an AI-generated design', sub: 'useful ideas, verified before use',
    body: `
      <p class="lede">AI tools can suggest topologies, segmentation strategies and devices for a segmented LAN. Their output is only as good as the prompt, and it must be checked.</p>
      <p>A prompt should state the <b>technical requirements</b>: traffic flow, security policies, redundancy needs and physical layout constraints. An incomplete prompt may give a flawed or partial design.</p>
      <p>AI suggestions may have <b>missing or incomplete segments</b>, may meet only some of the requirements, or may use devices or connections that are not the best solution. A suggestion can be technically accurate yet add <b>unnecessary complexity or cost</b>.</p>
      <p>In the figure an AI was asked for the event network but the prompt never mentioned spectators. Its design is accurate for players and staff, and has <b>no guest segment</b>: spectators’ phones would have to join the staff wireless network.</p>
      <p>AI tools are valuable for generating ideas and spotting areas of concern or improvement. But evaluate and verify any output against the network’s needs, goals and constraints <b>before implementing it</b>.</p>`,
    cam: { target: [ST.lan + 2.6, 0.4, 0.6], az: -6, el: 36, dist: 54 }, lit: 'languest', look: { ai: 1, doc: 0 }, scene: 'lan',
    fig: 'An AI design with a segment missing',
  },
  {
    kicker: '3.3', title: 'Static and dynamic addresses', sub: 'set by hand, or leased by DHCP',
    body: `
      <p class="lede">A <b>static</b> IP address is assigned manually. A <b>dynamic</b> address is <b>leased</b> by a DHCP server, which manages a pool of available addresses.</p>
      <p>To set a static address on a host, open its network settings and enter the <b>IP address</b>, <b>subnet mask</b> and <b>default gateway</b>. Every IP address in a LAN must be <b>unique</b> and <b>within the network’s address range</b>. The figure’s server is static, ${PL.static}.</p>
      <p>The <b>DHCP server</b>, usually built into a router or switch, assigns hosts addresses from its pool automatically. To configure a pool, open the device’s web interface or CLI, then:</p>
      ${tbl(['setting', 'in the figure (hypothetical)'], [['address range of the pool', `${PL.first} – ${PL.last}`], ['subnet mask', PL.mask], ['default gateway', PL.gw], ['network address', PL.net], ['lease (renewal frequency)', `${PL.lease} hours`]])}
      <p>On a host, DHCP is turned on by choosing to <b>obtain an IP address automatically</b> in its network settings.</p>
      <p>Then <b>verify</b> that the IP configuration, subnet mask, default gateway and MAC address match the intended settings, with ${code('ipconfig')}, ${code('ifconfig')} or the network settings. The MAC address may be shown as “Physical Address,” “Hardware Address” or “Ether Address.”</p>`,
    cam: { target: [ST.dhcp + 1.2, 1.2, 0], az: -4, el: 24, dist: 40 }, lit: 'pool', look: {}, scene: 'dhcp',
    fig: 'A DHCP pool leasing addresses',
  },
  {
    kicker: '3.3', title: 'Same network or not?', sub: 'network bits, host bits and the mask',
    body: `
      <p class="lede">An IPv4 address is 32 bits. Dotted decimal writes it as four <b>octets</b> of eight bits, each converted to a decimal number from 0 to 255: ${M.CMP[0]} is ${oct(M.CMP[0])}.</p>
      <p>The 32 bits divide into <b>network bits</b> and <b>host bits</b>. The <b>subnet mask</b> paired with the address says which are which: a run of ones (the network bits) followed by a run of zeros (the host bits). <b>CIDR notation</b> writes a slash and the number of ones:</p>
      ${tbl(['CIDR', 'mask in binary', 'dotted decimal'], [24, 16, 26].map(p => [`/${p}`, `<span style="font-size:.86em">${M.bits32(M.maskNum(p)).match(/.{8}/g).join('.')}</span>`, M.mask(p)]))}
      <p>Two IPv4 addresses are on the <b>same network</b> when their network bits and masks match. Compare the network portion of each address under the mask; if it is the same, so is the network.</p>
      <p>With ${M.mask(24)}, the first three octets are network bits: ${M.CMP[0]} and ${M.CMP[1]} share 192.168.1 and are on the same network, while ${M.CMP[2]} (192.168.2) is not. The figure tries all three masks on those addresses. Under /16 only 192.168 is compared: ${verdict(16)}. Under /26 the network bits run two bits into the last octet, where 10 and 20 both begin 00: ${verdict(26)}.</p>`,
    cam: { target: [ST.mask - 0.8, 2.0, 0], az: -2, el: 8, dist: 42 }, lit: 'maskrow', look: {}, scene: 'mask',
    fig: 'Comparing network bits',
  },
  {
    kicker: '3.3', title: 'Connecting and configuring a LAN', sub: 'design first, then build and verify',
    body: `
      <p class="lede">The network design comes <b>before</b> any device is connected: identify the devices, cabling and network needs, then choose the topology and settings.</p>
      ${tbl(['to build it you need', 'for'], [['appropriate cabling', 'connecting devices'], ['cable or wire stripper', 'removing the insulation jacket'], ['connectors such as RJ45', 'connecting Ethernet cables to devices'], ['crimping tool', 'attaching connectors to cables'], ['cable management and labeling tools', 'organizing and securing cables and power cords'], ['network devices and endpoints', 'the network itself'], ['safety glasses and gloves', 'personal safety']])}
      <p>A <b>switch</b>’s password, IP address and subnet mask can be set by hand in the CLI or the GUI of its <b>management console</b>, reached through a <b>console cable</b>. The figure types a Cisco-style example.</p>
      <p>A <b>router</b> (or gateway) is needed to reach external networks, including the internet. It is configured with an IP address and subnet mask to act as the <b>default gateway</b> for the local devices. A <b>WAP</b>, or the wireless features of a wireless router, adds wireless access; it is given an SSID, wireless security settings, an IP address and a subnet mask.</p>
      <p><b>Endpoints</b> get IP addresses and masks that fit the network, one at a time (static) or automatically (DHCP). Then verify with ${code('ping')}, which sends <b>ICMP</b> packets to an address; a connected device answers. ${code(`ping ${M.GW1}`)} tests the path to the gateway.</p>`,
    cam: { target: [ST.build - 1.6, 1.2, 0.4], az: -4, el: 26, dist: 46 }, lit: 'console', look: {}, scene: 'build',
    fig: 'Configure, connect, verify',
  },
  {
    kicker: '3.3', title: 'An internal and a guest wireless network', sub: 'two SSIDs on one access point',
    body: `
      <p class="lede">Most WAPs can create a <b>guest network</b>: internet access without access to the internal network, a level of protection for the main network.</p>
      <p>Configure the <b>internal</b> wireless network <b>first</b>, to be sure its settings are right and internal devices and resources can communicate: an SSID with a strong password, <b>WPA2 or WPA3</b> encryption, and <b>WPS disabled</b>.</p>
      <p>Then enable the guest network in the router’s or access point’s settings, usually reached by typing the device’s IP address into a web browser and logging in with the administrator credentials. It is configured like any wireless network, with a <b>separate SSID</b>, a strong password and WPA2 or WPA3.</p>
      ${tbl(['SSID', 'security', 'for'], M.SSIDS.map(s => [s.name, s.sec, s.role]))}
      <p>Further measures on a guest network: <b>limit the number of devices</b>, <b>disable access to the internal network</b>, set <b>access hours or session time limits</b>, and turn on a <b>captive portal</b> where users log in and agree to terms of use.</p>
      <p><b>Verify</b> it by connecting a device: as in the figure, it should reach the internet but not internal resources.</p>`,
    cam: { target: [ST.guest - 0.6, 0.8, 0], az: -4, el: 30, dist: 40 }, lit: 'guestnet', look: {}, scene: 'guest',
    fig: 'Guest out to the internet, not in',
  },
  {
    kicker: '3.4', title: 'Threats and controls in a segmented LAN', sub: 'least privilege, segment by segment',
    body: `
      <p class="lede">Many user types and devices bring three common impacts: <b>unauthorized access</b>, <b>unverified device connections</b> and <b>data exposure</b>. Access controls keep data’s confidentiality, integrity and availability.</p>
      <p>Unauthorized access to administrative systems or confidential data happens when user groups, devices or resources are <b>not properly separated</b>; that can also disrupt shared resources or productivity. Weak wireless security (simple passwords, outdated encryption such as <b>WEP</b>, or none) exposes data. <b>Unknown devices</b> may intercept traffic, spread malware or bypass controls. Where firewall rules are weak or misconfigured, an adversary may <b>move laterally</b> across segments.</p>
      <p>Controls follow the <b>principle of least privilege</b>: users and devices get only the minimum access they need.</p>
      ${tbl(['to limit', 'controls'], [['unauthorized access', 'isolated guest wireless networks; distinct IP ranges or DHCP pools per device group; physical segmentation'], ['weak wireless security', 'a unique SSID for the segment; strong passwords; WPA2 or WPA3'], ['unknown devices', 'MAC address filtering; setting unused ports to down; DHCP reservations for known devices only'], ['lateral movement', 'only essential services (such as printing) cross segments; deny-by-default rules between subnets']])}
      <p>In the figure an unknown laptop plugs into a live, unused port and slips through a misconfigured gap toward the admin server. Then the controls go on: the port is set down, the gap is closed by deny-by-default, and only printing still crosses.</p>`,
    cam: { target: [ST.threat - 0.2, 0.6, 0.4], az: -4, el: 38, dist: 40 }, lit: 'walls', look: {}, scene: 'threat',
    fig: 'Lateral movement, then blocked',
  },
  {
    kicker: '3.4', title: 'Subnetting', sub: 'host bits lent to the network',
    body: `
      <p class="lede"><b>Subnetting</b> divides a network into smaller sections called <b>subnets</b>, which helps with congestion, security and management. Host bits are re-assigned as network bits, so each subnet has fewer host addresses.</p>
      <p>${SB.net}/${SB.p} has ${SB.bits} host bits: 2<sup>${SB.bits}</sup> = ${SB.total} addresses. The first is the <b>network address</b>, which identifies the subnet; the last is the <b>broadcast address</b>, which reaches every device in it. The <b>usable host range</b> lies between: ${SB.usable} addresses. A network with <i>n</i> host bits holds 2<sup><i>n</i></sup> − 2 hosts.</p>
      <p>Changing the mask to ${M.mask(SB.half)} (/${SB.half}) makes two subnets: ${SB.net} – ${M.SUB_HALVES[0].bc} and ${M.SUB_HALVES[1].net} – ${M.SUB_HALVES[1].bc}, each with its own network and broadcast address.</p>
      <p>The right size is the <b>smallest</b> block that fits all the hosts <b>plus two</b> reserved addresses:</p>
      ${tbl(['subnet', 'hosts', 'addresses needed', 'block', 'host bits', 'mask', 'range'], [[`A`, A.h, A.h + 2, A.size, A.n, `/${A.p}`, `${A.net} – ${A.bc}`], [`B`, B.h, B.h + 2, B.size, B.n, `/${B.p}`, `${B.net} – ${B.bc}`]])}
      <p>Subnets can then be assigned to VLANs or segments as zones of security. Each needs a <b>non-overlapping</b> range and mask, configured on routers or switches through the CLI or network settings. Afterwards, verify connectivity between devices on the same subnet.</p>`,
    cam: { target: [ST.subnet + 0.2, 0.4, 0.6], az: -4, el: 52, dist: 36 }, lit: 'grid', look: {}, scene: 'subnet',
    fig: 'One network, two subnets, sized subnets',
  },
  {
    kicker: '3.5', title: 'MAC filtering', sub: 'and the MAC flood it prevents',
    body: `
      <p class="lede"><b>MAC filtering</b> allows only approved MAC addresses. A switch port can be set to permit a limited or specific set of MAC addresses; all others are denied.</p>
      <p>Limiting the number and range of MAC addresses on a physical switch port keeps <b>unauthorized devices</b> from physically connecting to the network.</p>
      <p>A switch learns which MAC address is on which port and keeps them in its <b>CAM table</b>, so it sends each frame only to the port it is for. In <b>MAC flooding</b>, a device sends so many unique MAC addresses that the CAM table overflows and runs out of memory.</p>
      <p>The switch may then fail into a <b>fail-open</b> state and broadcast all traffic to all nodes: congestion, and data meant for other devices can be <b>intercepted</b>. In the figure the table holds ${M.CAM.size} entries (real switches hold thousands); the flood from port ${M.CAM.attacker} fills it, and a frame for port 3 comes out of every port.</p>
      <p>MAC filtering prevents this: with port ${M.CAM.attacker} limited to one approved address, the made-up addresses are dropped at the port and never reach the table.</p>`,
    cam: { target: [ST.mac - 0.4, 1.2, 0.2], az: -4, el: 26, dist: 38 }, lit: 'cam', look: {}, scene: 'mac',
    fig: 'A CAM table flooded, then a filtered port',
  },
  {
    kicker: '3.5', title: 'Choosing a firewall', sub: 'how deep it looks, and what it guards',
    body: `
      <p class="lede"><b>Firewalls</b> create areas of different access levels and stop unauthorized access or movement between zones. To choose one, ask what level of <b>inspection</b> is needed (simple filtering or deep packet inspection), whether it guards a <b>device, a zone or the whole organization</b>, and whether the network is exposed to the internet, holds sensitive data, or has untrusted users or devices.</p>
      ${tbl(['filtering', 'what it does', 'suits'], M.FW_LEVEL)}
      ${tbl(['placement', 'protects'], M.FW_PLACE)}
      <p>A <b>perimeter</b> firewall handles high traffic volumes and applies broad policies to all incoming and outgoing traffic. Internal firewalls can create a <b>screened subnet</b> (a <b>DMZ</b>) between public networks and internal resources: a lower-security zone that hosts public-facing services.</p>
      <p>In the figure a request from the internet reaches the web server in the screened subnet; a packet from that zone toward the internal LAN is stopped by the internal firewall; a laptop that moves between networks carries its own host-based firewall.</p>`,
    cam: { target: [ST.fw - 1.2, 0.8, 0.6], az: -4, el: 32, dist: 46 }, lit: 'perimeter', look: {}, scene: 'fw',
    fig: 'Perimeter, screened subnet, internal',
  },
  {
    kicker: '3.5', title: 'Firewall rules', sub: 'access control lists, top to bottom',
    body: `
      <p class="lede">Firewalls <b>permit or deny</b> inbound and outbound traffic by rules. A list of rules is an <b>access control list (ACL)</b>. It is checked <b>in order, top to bottom</b>, and the <b>first rule that matches</b> is applied.</p>
      <p>A typical rule gives the <b>direction</b> on an interface (inbound or outbound), the <b>criterion</b> (IP addresses, logical port, service or application) and the <b>action</b> (permit or deny). Common ports:</p>
      ${tbl(['protocol', 'port', ''], [...M.PORTS_OK.map(r => [...r]), ...M.PORTS_BAD.map(([a, p, d]) => [a, p, `${d}: vulnerable`])])}
      <p>An ACL should close unused and vulnerable ports while keeping needed services. The framework’s example keeps 443, 22 and 53 and closes 80 and 23:</p>
      ${aclTable(M.ACL)}
      <p>The figure sends one packet of each kind through it: HTTPS meets rule ${firstHit('TCP', 443)[0]}, Telnet rule ${firstHit('TCP', 23)[0]}, DNS rule ${firstHit('UDP', 53)[0]}.</p>
      <p><b>Order matters</b>; put specific rules above broad ones. ${M.ORDER.map(([n, a, pr, p]) => `${n} ${a} ${pr} ${p}`).join(', then ')} allows SSH and denies all other inbound TCP. Reversed, the broad deny matches first and SSH is denied too. Afterwards, verify that intended access works and unauthorized access is blocked, for example with ${code('ping')} to other segments.</p>`,
    cam: { target: [ST.acl - 1.2, 1.4, 0], az: -4, el: 22, dist: 38 }, lit: 'aclrules', look: {}, scene: 'acl',
    fig: 'An ACL, first match wins',
  },
  {
    kicker: '3.6', title: 'Documenting the network', sub: 'so the next person can fix it',
    body: `
      <p class="lede"><b>Documentation</b> makes a network efficient to manage and troubleshoot. It should be complete and clear for all users, and <b>updated whenever something changes</b>.</p>
      <p>A <b>visual diagram</b> shows the topology, with physical and logical segmentation, labeled devices, and wired and wireless connections. The figure is the event network drawn that way: cables as solid lines, wireless links as rings.</p>
      <p>Devices get <b>consistent, clear names and roles</b> (${['R', 'S1', 'sv', 'Ws'].map(k => M.DOC[k][0]).join(', ')}) to help identify them and troubleshoot.</p>
      <p>The <b>IP addressing scheme</b> is recorded, with every statically addressed device identified, and segments with their own <b>firewall rules or access control requirements</b> are noted:</p>
      ${tbl(['segment', 'VLAN', 'network', 'gateway', 'static devices', 'access rules'], [
        [P.name, P.vlan, `${P.net}/${P.p}`, P.gw, M.DOC.S1[0], 'to staff: stream traffic only'],
        [S.name, S.vlan, `${S.net}/${S.p}`, S.gw, ['S2', 'sv', 'st', 'mg', 'Ws'].map(k => M.DOC[k][0]).join(', '), 'admin tools: management PCs only'],
        [G.name, G.vlan, `${G.net}/${G.p}`, G.gw, M.DOC.Wg[0], 'internet only; no internal access']])}`,
    cam: { target: [ST.lan + 1.8, 0.6, 0.6], az: -6, el: 40, dist: 60 }, lit: 'lanrouter', look: { ai: 0, doc: 1 }, scene: 'lan',
    fig: 'The network, labeled',
  },
  {
    kicker: '3.6', title: 'Diagnosing and fixing a segmented LAN', sub: 'find the cause, fix it, verify',
    body: `
      <p class="lede">Common issues: devices that <b>fail to connect</b>, <b>limited access</b> to internal resources, <b>slow performance</b>. Try common solutions first: restart the router, switch or WAP; restart affected devices; disconnect and reconnect; check the SSID and password. If that fails, gather diagnostic information.</p>
      ${tbl(['cause', 'how to identify it', 'solutions'], [
        ['DHCP server down or pool exhausted', `the IP configuration shows an <b>APIPA</b> address (169.254.x.x), which cannot reach outside the local network`, 'restart the DHCP server; expand the pool’s range; shorten the lease so addresses recycle faster'],
        ['missing or wrong gateway or mask', 'compare the IP configuration with the network’s settings', 'assign the right gateway and mask; make sure the DHCP settings include the network information'],
        ['firewall rules or restrictions', `${code('ping')} internal and external addresses`, 'put allow rules before broad denies; check denies; check direction, ports and protocols; allow needed outbound traffic'],
        ['weak signal or interference', `a wireless signal analyzer: below ${M.neg(M.SIGNAL.limit)} dBm the WAP is too far or blocked; high noise means EMI`, 'move the WAP; remove obstructions; move it away from microwaves and Bluetooth devices'],
        ['unstable power', `a power analyzer: below ${M.POWER.lo} V or above ${M.POWER.hi} V on a ${M.POWER.nominal} V system; brief dropouts on many devices point to a shared or overloaded circuit`, 'move devices to another circuit; install a UPS']])}
      <p>Short outages under 5 seconds may raise no software alert yet disrupt routing tables or DHCP leases. The figure’s power log shows ${M.POWER.dips} brief dips below ${M.POWER.lo} V in ${M.POWER.log.length} seconds.</p>
      <p>Finally, <b>verify</b>: devices keep a stable connection and reach internal and external resources as needed.</p>`,
    cam: { target: [ST.fix + 0.6, 1.0, 0.2], az: -4, el: 28, dist: 58 }, lit: 'fixwifi', look: {}, scene: 'fix',
    fig: 'Three faults, found and fixed',
  },
];

const at = (s, k) => M.T(s, k);
const yes = b => (b ? 'yes' : 'no');
export const PLATES = {
  lanrouter: { text: 'The router joins the segments and the internet. Every device’s default gateway is its address on that device’s segment.', facts: () => M.SEGS.map(s => [`gateway, ${s.name.toLowerCase()}`, s.gw]) },
  lanplayers: { text: `The players’ segment: gaming PCs, wired to their own switch, VLAN ${P.vlan}.`, facts: () => [['network', `${P.net}/${P.p}`], ['gaming PCs at the event', E.gaming]] },
  lanstaff: { text: `The staff segment: the server, stream and management PCs wired; coaches and judges on the staff WAP. VLAN ${S.vlan}.`, facts: () => [['network', `${S.net}/${S.p}`], ['static', `${M.DOC.sv[0]} ${M.DOC.sv[1].split(' ')[0]}`]] },
  languest: { text: 'The guest segment: spectators’ phones on their own wireless network, internet only.', facts: () => [['network', `${G.net}/${G.p}`], ['in the AI’s design', 'missing']] },
  aimiss: { text: 'Where the guest segment should be. The prompt never mentioned spectators, so the AI’s design has nowhere for their phones but the staff network.', facts: () => [['segments in the design', `${M.SEGS.length - 1} of ${M.SEGS.length}`], ['missing', 'guest wireless network']] },
  topopk: { text: 'A packet from node 1 to node 4. In the star it always crosses the switch; in the mesh it goes direct, or around a failed cable.', facts: s => { const t = M.topoAt(at(s, 'topo')); return [['star', t.hub > 0.5 ? 'no path' : 'via the switch'], ['mesh', t.cut > 0.5 ? 'rerouted' : 'direct']]; } },
  lanpk: { text: 'Traffic across the network: a player’s PC to the stream PC through the router; a guest’s phone straight out to the internet.', facts: s => { const l = M.lanAt(at(s, 'lan')); return [['now', l.k ? 'guest phone → internet' : 'player PC → stream PC'], ['crosses the router', 'yes']]; } },
  roles: { text: 'Each role’s device, chosen for what the user does and the performance it needs.', facts: () => M.ROLES.map(([r, d]) => [r, d]) },
  rolesHi: { text: 'High-performance, wired devices: players need high frame rates and low input latency; management needs reliable access.', facts: () => M.ROLES.filter(r => r[5]).map(([r, d]) => [r, `${d}, wired`]) },
  waps: { text: `Spectators’ phones joining WAPs, ${M.WAP.mobileLo} to each (the low end of ${M.WAP.mobileLo}–${M.WAP.mobileHi}).`, facts: s => [['phones', `${M.countAt(at(s, 'count')).phones} of ${E.phones}`], ['guest WAPs', M.WAPS_GUEST]] },
  switches: { text: `${M.SW.ports}-port switches. Every wired device and every WAP takes a port; one port on each switch is its uplink to the router.`, facts: s => [['ports in use', `${M.countAt(at(s, 'count')).ports} of ${M.PORTS}`], ['switches', M.SWITCHES]] },
  gw: { text: 'The router: it joins the switches’ segments, and is every device’s default gateway.', facts: () => [['uplinks', M.SWITCHES]] },
  segA: { text: `Segment ${network(TR.src)}: the sender and a neighbor on one switch.`, facts: () => [['sender', `${TR.src}/${TR.p}`], ['neighbor', TR.near]] },
  segB: { text: 'The other segment: its own switch and its own range.', facts: () => [['server', TR.far]] },
  rtable: { text: 'The router and its routing table. The destination address is compared with each entry; the packet leaves toward the matching segment.', facts: () => M.RTABLE.map(([d, p]) => [d, p]) },
  frame: { text: 'The packet: source and destination IP addresses in its header.', facts: s => { const r = M.travelAt(at(s, 'travel')); const dst = r.k ? TR.far : TR.near; return [['from', TR.src], ['to', dst], ['same network', yes(M.sameNet(TR.src, dst, TR.p))], ['goes to', r.k ? `the gateway ${TR.gw}` : 'its MAC, through the switch']]; } },
  vlans: { text: 'One managed switch, its ports assigned to VLANs. Shared hardware, logically separate traffic.', facts: () => M.VLANS.map(v => [`VLAN ${v.id}`, v.name]) },
  vlanframes: { text: 'A frame reaches only the ports of its own VLAN.', facts: s => [['VLAN now', `${M.VLANS[M.segAt(at(s, 'seg')).v].id}`]] },
  physical: { text: 'A lab with its own switch and router, separate from the rest: physical segmentation, the strongest separation, at more cost.', facts: () => [['shared hardware', 'none']] },
  star: { text: 'A star: every node on a central switch. Cheap and easy to troubleshoot; the switch is a single point of failure.', facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.STAR_LINKS], ['nodes cut off', t.hub > 0.5 ? M.TOPO_N : t.cut > 0.5 ? 1 : 0]]; } },
  mesh: { text: 'A full mesh: every node cabled to every other. Failures route around; more cabling and management.', facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.MESH_LINKS], ['cables failed', t.hub > 0.5 ? M.MESH_CUT.length : t.cut > 0.5 ? 1 : 0], ['nodes cut off', 0]]; } },
  dhcpsrv: { text: 'The router’s DHCP server: it leases addresses from its pool, with the mask and gateway.', facts: () => [['mask', PL.mask], ['gateway', PL.gw], ['lease', `${PL.lease} h`]] },
  pool: { text: 'The pool: a range of addresses to lease. The server outside it has a static address.', facts: s => [['pool', `${PL.first} – ${PL.last}`], ['leased', `${M.dhcpAt(at(s, 'dhcp')).got} of ${PL.size}`], ['static server', PL.static]] },
  leases: { text: 'Hosts set to obtain an address automatically, each leased the next free one.', facts: s => [['hosts', M.dhcpAt(at(s, 'dhcp')).got]] },
  ipcfg: { text: 'ipconfig on the first host: check the address, mask, gateway and MAC against the plan.', facts: () => [['IPv4', M.POOL_ADDR[0]], ['Physical Address', M.MAC1]] },
  bits: { text: 'The three addresses, bit by bit. Under the mask’s ones, the network bits are compared.', facts: () => M.CMP.map((a, i) => [`address ${i + 1}`, a]) },
  maskrow: { text: 'The subnet mask: ones for network bits, zeros for host bits.', facts: s => { const m = M.maskAt(at(s, 'mask')); return [['CIDR', `/${m.p}`], ['mask', M.mask(m.p)], ['1 and 2', M.sameNet(M.CMP[0], M.CMP[1], m.p) ? 'same network' : 'different'], ['1 and 3', M.sameNet(M.CMP[0], M.CMP[2], m.p) ? 'same network' : 'different']]; } },
  console: { text: 'A laptop on the switch’s console cable, setting its password, IP address and mask in the CLI.', facts: () => [['switch IP', M.SW_IP], ['mask', M.mask(24)]] },
  lanhw: { text: 'The LAN: router (the gateway), switch, WAP and endpoints, configured in order after the design.', facts: s => [['step', M.STEPS[M.buildAt(at(s, 'build')).step]]] },
  ping: { text: 'Verification: ping sends ICMP packets; the gateway replies.', facts: () => [['target', M.GW1]] },
  ssids: { text: 'One WAP, two SSIDs: internal and guest, each with its own password and encryption.', facts: () => M.SSIDS.map(s => [s.name, s.sec]) },
  guestnet: { text: 'A guest’s phone: out to the internet, but turned back at the internal network.', facts: s => { const g = M.guestAt(at(s, 'guest')); return [['internet', g.a > 0.9 ? 'reached' : 'on its way'], ['internal server', g.bounce > 0.5 ? 'blocked' : '—']]; } },
  internal: { text: 'The internal network: configured first, WPA3, WPS off.', facts: () => [['SSID', M.SSIDS[0].name]] },
  guestcfg: { text: 'The guest network’s extra limits.', facts: () => [['devices at most', M.GUEST.devices], ['hours', M.GUEST.hours], ['captive portal', 'on'], ['internal access', 'off']] },
  segs: { text: 'Three segments: guests, users and admin, each with its own range.', facts: () => [['segments', 3]] },
  intruder: { text: 'An unknown device on an unused port, then moving laterally through a weak rule.', facts: s => [['port', M.threatAt(at(s, 'threat')).ctl > 0.5 ? 'set down' : 'up (unused)']] },
  walls: { text: 'The boundaries between segments. Misconfigured, they leave a gap; deny-by-default closes it, and only essential services cross.', facts: s => { const t = M.threatAt(at(s, 'threat')); return [['between subnets', t.ctl > 0.5 ? 'deny by default' : 'gap: weak rule'], ['allowed across', t.ctl > 0.5 ? 'printing only' : 'anything']]; } },
  grid: { text: `${SB.net}/${SB.p}: ${SB.total} addresses, one tile each. Red: network addresses. Blue: broadcast addresses.`, facts: s => { const k = M.subnetAt(at(s, 'subnet')).k; return k === 0 ? [['addresses', SB.total], ['usable', SB.usable]] : k === 1 ? [['mask', `/${SB.half}`], ['subnets', 2], ['usable each', M.usable(32 - SB.half)]] : [['A', `${A.net}/${A.p}: ${M.usable(A.n)} usable for ${A.h}`], ['B', `${B.net}/${B.p}: ${M.usable(B.n)} usable for ${B.h}`]]; } },
  camsw: { text: 'A switch: three known hosts, and an attacker on port 4.', facts: () => M.CAM.legit.map(([p, m]) => [`port ${p}`, m]) },
  cam: { text: `The CAM table: MAC address → port. ${M.CAM.size} entries here.`, facts: s => { const m = M.macAt(at(s, 'mac')); return [['entries', `${M.camRows(m).length} of ${M.CAM.size}`], ['state', m.sec > 0.5 ? 'port 4 filtered' : m.flood > 0.99 ? 'full: fail-open' : 'normal']]; } },
  flood: { text: 'Frames from port 4, each from a made-up MAC address.', facts: () => [['from port', M.CAM.attacker]] },
  perimeter: { text: 'The perimeter firewall: between the internet and the internal network; the first line of defense, broad rules for all traffic.', facts: () => [['typical type', 'stateful or NGFW']] },
  dmz: { text: 'The screened subnet (DMZ): a lower-security zone for public-facing services.', facts: () => [['hosts', 'the public web server']] },
  internalfw: { text: 'An internal firewall: isolates the sensitive LAN and stops lateral movement from the screened subnet.', facts: () => [['from the DMZ to the LAN', 'denied']] },
  hostfw: { text: 'A host-based firewall: software on a laptop that moves between networks.', facts: () => [['protects', 'one device']] },
  aclwall: { text: 'The firewall applying the ACL to inbound traffic.', facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${pr} ${p}`], ['result', r[1]]]; } },
  aclrules: { text: 'The ACL, read top to bottom; the first matching rule decides.', facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${nm}: ${pr} ${p}`], ['first match', `rule ${r[0]}`], ['action', r[1]]]; } },
  aclpk: { text: 'Inbound packets, one service each.', facts: () => M.ACL_PK.map(([pr, p, n]) => [n, `${pr} ${p}`]) },
  fixdhcp: { text: `A full pool: the next host gives itself an APIPA address. Expanding the pool by ${M.FIX_POOL.grow} fixes it.`, facts: () => [['before', M.APIPA], ['after', M.add(M.POOL.first, M.POOL.size)]] },
  fixwifi: { text: `A laptop behind a wall: ${M.neg(M.SIGNAL.far)} dBm, below ${M.neg(M.SIGNAL.limit)}. Moving the WAP brings it to ${M.neg(M.SIGNAL.moved)} dBm.`, facts: s => { const f = M.fixAt(at(s, 'fix')); return [['signal', `${M.neg(f.k === 1 && f.fix > 0.5 ? M.SIGNAL.moved : M.SIGNAL.far)} dBm`], ['weak below', `${M.neg(M.SIGNAL.limit)} dBm`]]; } },
  fixpower: { text: `A power log of a ${M.POWER.nominal} V circuit, one reading a second; a UPS steadies it.`, facts: () => [['dips out of range', M.POWER.dips], ['range', `${M.POWER.lo}–${M.POWER.hi} V`]] },
};
function network(a) { return M.network(a, TR.p); }
