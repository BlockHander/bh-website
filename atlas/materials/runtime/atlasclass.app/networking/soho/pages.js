// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every fact from the AP Networking framework, Unit 2.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const P0 = M.PING_STATS[0], P1 = M.PING_STATS[1], [cA, cB, cC] = M.CLASSES;
const S = M.sohoById, wired = M.SOHO_LINKS.filter(l => l[2] === 'wired').length, wless = M.SOHO_LINKS.filter(l => l[2] === 'wireless').length;
const hexTable = tbl(['step', 'divide', 'quotient', 'remainder', 'hex digit'], M.HEX_STEPS.map(([n, q, r], i) => [i + 1, `${n} ÷ 16`, q, r, M.hex(r)]));
const camTable = tbl(['device', 'MAC address', 'port'], M.CAM.map(([d, m, p]) => [d, m, p]));
const classTable = tbl(['class', 'network ID', 'default mask', 'host addresses'], M.CLASSES.map(c => [c.cls, c.net > 1 ? `${c.net} octets` : '1 octet', c.mask, `${M.comma(c.hosts)} (about ${c.cls === 'A' ? '17 million' : c.cls === 'B' ? '65,000' : '254'})`]));
const kindTable = tbl(['kind', 'range', 'used for'], [
  ...M.PRIVATE.map(([c, a, b]) => [`private, class ${c}`, `${a}–${b}`, 'inside a LAN only']),
  ['APIPA', `${M.APIPA[0]}–${M.APIPA[1]}`, 'no DHCP server answered'],
  ['loopback', M.LOOPBACK, 'the device itself, for testing'],
  ['public', 'everything else in use', 'reachable from the internet']]);
const mediaTable = tbl(['medium', 'cost', 'installation', 'speed', 'interference'], M.MEDIA.filter(m => m.id !== 'stp').map(m => [m.id === 'utp' ? 'Twisted pair (UTP or STP)' : m.name, m.cost, m.install, m.speed, m.id === 'utp' ? 'STP for high EMI; UTP for most installations' : m.emi]));
const ruleTable = tbl(['#', 'action', 'direction', 'protocol', 'port', 'for'], M.RULES.map((r, i) => [i + 1, ...r]));
const ipv4Table = tbl(['octet', 'bits', 'decimal'], M.IPV4_BITS.split('.').map((b, i) => [i + 1, b, M.fromBits(b)]));
const gwParts = M.GATEWAY_PARTS;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Managing my shared connections', sub: 'a home or small-office network',
    body: `
      <p class="lede">One internet connection, shared by every device in a home or a small office: that is a <b>SOHO</b> (small office/home office) network.</p>
      <p>In the figure (hypothetical) a wireless gateway brings the internet in from the ISP and shares it. A switch joins the wired devices; ${wless} devices join without wires. While the phone loads a website, the desktop prints and the laptop saves a file to network storage, all at once, on one network.</p>
      <p>With many devices sharing it, more can go wrong, and more must be planned: whose address is whose, which cable or connection to use, what to secure.</p>
      <p>This is Unit 2 of AP Networking, second of four. Unit 1 managed one device’s connections; this unit manages a shared network: troubleshooting it (2.1), documenting it with its addresses (2.2), upgrading it (2.3), adding features such as a media server and checking an AI’s advice (2.4), and securing it (2.5, 2.6). Unit 3 goes on to networks with many more connections.</p>`,
    cam: { target: [ST.soho - 0.4, 0.2, -0.8], az: -6, el: 40, dist: 40 }, lit: 'flows', look: { doc: 0 }, scene: 'soho',
    fig: 'A SOHO network',
  },
  {
    kicker: '2.1', title: 'Common fixes and indicator lights', sub: 'troubleshooting my SOHO network',
    body: `
      <p class="lede">Slow or no network connectivity is a common issue in a SOHO network. Any of its devices and physical connections can be the source.</p>
      <p>Many issues are resolved by <b>common solutions</b>: restarting the network router or wireless access point; <b>reseating</b> (removing and reinserting) a loose or unplugged cable; replacing damaged cables or connectors. If that does not restore it, keep troubleshooting by gathering diagnostic information.</p>
      <p>A hardware failure or a disconnection shows in the <b>indicator lights</b> on the router, switch or access point. Check the device’s manual or label to read them; typically:</p>
      ${tbl(['light', 'may indicate'], [['steady or flashing green', 'normal operation'], ['red or orange', 'a hardware issue or connection failure'], ['unlit', 'a faulty port or cable, or an unplugged cable']])}
      <p>For red, orange or unlit lights, try <b>a different Ethernet cable</b>, or plug the cable into <b>a different port</b>. In the figure (blue stands for a green light) port ${M.LIGHTS.events[0].port + 1} turns red and is fixed with ${M.LIGHTS.events[0].fixWith}; port ${M.LIGHTS.events[1].port + 1} goes dark and is fixed by ${M.LIGHTS.events[1].fixWith}.</p>`,
    cam: { target: [ST.lights + 0.4, 0.6, 0.6], az: -6, el: 30, dist: 36 }, lit: 'leds', look: {}, scene: 'lights',
    fig: 'Reading the lights on a switch',
  },
  {
    kicker: '2.1', title: 'Testing with ping', sub: 'response times and lost packets',
    body: `
      <p class="lede">Network congestion or a hardware failure can make applications, websites and services slow or unreachable. The command-line tool <b>ping</b> checks connectivity and response times.</p>
      <p><code>ping ${M.PING.host}</code> tests external connectivity: it sends requests to one of Google’s public servers and times each reply.</p>
      <p><b>Response times over ${M.PING.slow} ms</b> or <b>lost packets</b> may indicate congestion or hardware issues. <b>No response, or 100% packet loss</b>, may indicate a local disconnection or failure.</p>
      <p>In the figure (hypothetical times) a laptop on ${M.PING.runs[0].how} gets ${P0.received} of ${P0.sent} replies, ${P0.loss}% loss, averaging ${P0.avg} ms: congestion or a weak signal.</p>
      <p>For response times over ${M.PING.slow} ms or more than 1–2% packet loss, try <b>a wired connection instead of wireless</b>, <b>pausing large downloads</b>, or <b>moving the device closer to the access point</b>. Plugged in by Ethernet, the same laptop gets ${P1.received} of ${P1.sent} replies averaging ${P1.avg} ms.</p>`,
    cam: { target: [ST.ping - 0.6, 1.4, 0.2], az: -4, el: 22, dist: 44 }, lit: 'echo', look: {}, scene: 'ping',
    fig: 'ping 8.8.8.8, wireless and wired',
  },
  {
    kicker: '2.1', title: 'Checking the IP configuration', sub: 'APIPA and loopback addresses',
    body: `
      <p class="lede">An incorrect IP configuration can keep a device from communicating. Check it with <b>ipconfig</b> (Windows) or <b>ifconfig</b> (Linux).</p>
      <p>An address in the range <b>${M.APIPA[0]}–${M.APIPA[1]}</b> is an <b>APIPA</b> (Automatic Private IP Addressing) address: there was a problem assigning the device an address. Fix it by disconnecting and reconnecting to the network, or by releasing and renewing the address: <code>ipconfig /release</code>, then <code>ipconfig /renew</code>.</p>
      <p>In the figure (hypothetical) the laptop shows ${M.IPC.apipa}. After the release and renew, the DHCP server on the router gives it ${M.IPC.ip}, mask ${M.IPC.mask}, gateway ${M.IPC.gw}.</p>
      <p>Only the <b>loopback</b> address ${M.LOOPBACK} means the device may not be connected to any network: it can send data only to itself. Make sure its Wi-Fi and network adapter are enabled, and restart it.</p>
      <p>Then <b>verify</b>: the device reaches the internet or network resources (shared drives, printers, servers), and websites and services load without delay. If not, gather new diagnostic information and try further solutions.</p>`,
    cam: { target: [ST.ipcfg + 0.6, 1.4, 0.2], az: -4, el: 20, dist: 36 }, lit: 'ipccli', look: {}, scene: 'ipcfg',
    fig: 'ipconfig, /release, /renew',
  },
  {
    kicker: '2.2', title: 'Nodes, hosts and MAC addresses', sub: 'documenting my network',
    body: `
      <p class="lede">A <b>node</b> is any device connected to a network. A <b>host</b> is a node that sends or receives data, such as a computer or a printer; hosts are often called <b>endpoints</b>. Switches, routers and access points are nodes but not hosts.</p>
      <p>A device needs a <b>network interface card</b> (NIC) to connect. Each NIC has a <b>MAC</b> (media access control) address, also called a physical or hardware address. It is hardcoded into the NIC and stays the same when the device moves to another network.</p>
      <p>A MAC address is a <b>${M.MAC_BITS}-bit</b> identifier, written as ${M.HEX_DIGITS} hexadecimal digits. The first half, the <b>OUI</b> (Organizationally Unique Identifier), names the manufacturer (blue in the figure); the second half names the device (red). The same address in its three formats:</p>
      ${tbl(['format', 'example'], M.MAC_FORMATS.map((f, i) => [['no separators', 'colons', 'hyphens'][i], f]))}
      <p><b>Hexadecimal</b> is base 16, with the digits 0–9 and A–F. One hex digit stands for 4 bits, so it is far more compact than binary. To convert from decimal, divide by 16, keep the remainder as a hex digit, divide the quotient again, until the quotient is 0; read the digits last to first. ${M.HEX.n} is ${M.HEX_OUT}:</p>
      ${hexTable}`,
    cam: { target: [ST.mac + 0.2, 1.0, 0.2], az: -4, el: 26, dist: 30 }, lit: 'oui', look: {}, scene: 'mac',
    fig: 'A NIC and its MAC address',
  },
  {
    kicker: '2.2', title: 'The CAM table', sub: 'how a switch finds a device',
    body: `
      <p class="lede">A switch stores the MAC addresses of the devices physically connected to it in its <b>content addressable memory</b> (CAM) table.</p>
      <p>The table says which port each MAC address is on, so the switch sends data only to the port of the device it is for, instead of broadcasting it to all ports. The framework’s example:</p>
      ${camTable}
      <p>When device A sends data to device B, the switch looks up B’s MAC address and forwards the data only to port ${M.CAM[1][2]}. Device C never sees it. In the figure A sends to B, then C sends to A, and each time one row of the table lights.</p>`,
    cam: { target: [ST.cam + 0.6, 0.8, 0.4], az: -4, el: 32, dist: 32 }, lit: 'camtable', look: {}, scene: 'cam',
    fig: 'A switch and its CAM table',
  },
  {
    kicker: '2.2', title: 'IPv4 addresses', sub: '32 bits in four octets',
    body: `
      <p class="lede">An <b>IP</b> (Internet Protocol) address is a <b>logical</b> address, assigned to a device on a specific network. When the device moves to another network, its IP address typically changes; its MAC address does not.</p>
      <p>An <b>IPv4</b> address is a 32-bit number divided into four 8-bit sections called <b>octets</b>. It is written in <b>dotted decimal</b>: each octet as a decimal number from 0 to 255, separated by periods.</p>
      <p>To convert an octet, add the place values (128, 64, 32, 16, 8, 4, 2, 1) of its 1 bits. The framework’s example, ${M.IPV4_BITS}, is ${M.IPV4}:</p>
      ${ipv4Table}
      <p>An IPv4 address has two parts: a <b>network ID</b>, shared by all devices on a local network, and a <b>host ID</b>, which identifies each device on it.</p>`,
    cam: { target: [ST.ipv4, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'bits', look: {}, scene: 'ipv4',
    fig: 'Bits to dotted decimal',
  },
  {
    kicker: '2.2', title: 'Classes and subnet masks', sub: 'network bits and host bits',
    body: `
      <p class="lede">The network ID of an IPv4 address may be 1–3 octets, depending on the <b>class</b> of the network. The size of the host ID sets how many hosts the network can hold.</p>
      <p><b>Classful addressing</b> divides the IPv4 address space into five classes. Classes D and E are reserved for other purposes (multicast and experimental use).</p>
      ${classTable}
      <p>Every IPv4 address is paired with a <b>subnet mask</b>, which marks the network bits (the mask’s 1s) and the host bits (its 0s). With 255.255.0.0 the first two octets are network bits and the last two are host bits; with 255.255.255.0 the fourth octet alone is for host addresses.</p>
      <p>A host ID of <i>h</i> bits gives 2<sup><i>h</i></sup> − 2 host addresses: all 0s names the network itself and all 1s is its broadcast address. Class C: 2<sup>${cC.hostBits}</sup> − 2 = ${cC.hosts}. Class B: 2<sup>${cB.hostBits}</sup> − 2 = ${M.comma(cB.hosts)}. Class A: 2<sup>${cA.hostBits}</sup> − 2 = ${M.comma(cA.hosts)}. By its first octet, a class A address starts ${cA.first.join('–')}, class B ${cB.first.join('–')}, class C ${cC.first.join('–')}.</p>`,
    cam: { target: [ST.mask, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'maskblocks', look: {}, scene: 'mask',
    fig: 'An address over its mask',
  },
  {
    kicker: '2.2', title: 'Public, private, APIPA and loopback', sub: 'types of IPv4 address',
    body: `
      <p class="lede">A <b>public</b> address is unique and assigned by the ISP. It identifies a device that is directly reachable from the internet and is used to communicate on the internet and with other networks.</p>
      <p><b>Private</b> addresses are used within a LAN (local area network) only: routers on the internet drop any data addressed to a private IP address. That adds a layer of security, since privately addressed devices cannot be accessed directly from outside.</p>
      ${kindTable}
      <p><b>APIPA</b> addresses hosts automatically when the <b>DHCP</b> (Dynamic Host Configuration Protocol) server, which automates IP assignment and configuration, is unavailable or misconfigured. <b>Loopback</b> addresses let a device send data to itself for testing; ${M.LOOPBACK} is the local machine.</p>
      <p>In the figure (hypothetical addresses) the laptop’s request leaves through the router’s public address ${M.KINDS.pub}; data from the internet addressed to ${M.KINDS.stray}, a private address, is dropped; and the laptop pings ${M.LOOPBACK}, which never leaves it.</p>`,
    cam: { target: [ST.kinds + 0.2, 0.6, 0.2], az: -4, el: 34, dist: 38 }, lit: 'edge', look: {}, scene: 'kinds',
    fig: 'Private inside, public outside',
  },
  {
    kicker: '2.2', title: 'ARP', sub: 'from an IP address to a MAC address',
    body: `
      <p class="lede">The <b>Address Resolution Protocol</b> (ARP) maps a device’s IP address to its MAC address, so that data are delivered to the right device.</p>
      <p>To send to another device on the same local network, a device must know its MAC address. It sends an <b>ARP request</b>, holding the destination IP address it knows, to all devices on the network.</p>
      <p>Only the device with that IP address answers, with an <b>ARP reply</b> that contains its MAC address.</p>
      <p>In the figure (hypothetical addresses) the laptop, ${M.ARP.from[1]}, asks everyone “who has ${M.ARP.target[1]}?”. The printer answers “${M.ARP.target[1]} is at ${M.ARP.target[2]}”, to the laptop alone. The desktop and the NAS ignore the request.</p>`,
    cam: { target: [ST.arp, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'arpreq', look: {}, scene: 'arp',
    fig: 'An ARP request and reply',
  },
  {
    kicker: '2.2', title: 'Documenting a SOHO network', sub: 'devices, addresses and connections',
    body: `
      <p class="lede">A <b>network diagram</b> plans a network before it is built and documents it after setup. It shows the routers, switches, access points, servers and endpoints, with <b>solid lines for wired</b> connections and <b>dashed lines for wireless</b> ones, and each device’s MAC and IP address, to help with troubleshooting and expansion.</p>
      <p>A SOHO network serves a few users on a single LAN. It commonly includes routers, switches, access points, endpoints, firewalls and cabling:</p>
      ${tbl(['device', 'role'], [['router', 'directs data between the local network and other networks; often combined with a modem, for internet access through an ISP'], ['switch', 'connects wired devices and manages traffic within the LAN'], ['wireless access point (WAP)', 'gives wireless connectivity, by connecting to a router or switch'], ['wireless gateway', `one device that combines a ${gwParts.slice(0, 3).join(', ')} and ${gwParts[3].replace('wireless access point', 'WAP')}`], ['endpoints', 'laptops, PCs, printers, NAS, servers, 3D printers, VoIP phones, IoT devices, mobile phones']])}
      <p><b>Twisted pair</b> (Ethernet) cable is the most common for internal wired connections. <b>Coaxial</b> and <b>fiber optic</b> cables are often used by ISPs to connect to the SOHO router from outside.</p>
      <p>The figure’s diagram: ${wired} wired links, ${wless} wireless, and a coaxial line from the ISP. Click the gateway to break it into its ${gwParts.length} parts.</p>`,
    cam: { target: [ST.soho, 0.2, -0.8], az: -4, el: 52, dist: 46 }, lit: 'gateway', look: { doc: 1 }, scene: 'soho',
    fig: 'The network diagram',
  },
  {
    kicker: '2.3', title: 'Choosing endpoints', sub: 'upgrading my network',
    body: `
      <p class="lede">Which endpoint to add depends on what its user needs to do.</p>
      ${tbl(['endpoint', 'examples', 'ideal for'], [['computers', 'desktops, laptops, servers', 'tasks that need high interactivity, multitasking or processing power: content creation, software development, data analysis'], ['IoT devices', 'thermostats, appliances, smart TVs, security systems, fitness trackers, medical monitors', 'automating tasks, monitoring environments, streaming media, remote control'], ['mobile devices', 'smartphones, tablets, handheld gaming devices', 'flexible, on-the-go communication, quick data entry, mobile access to applications'], ['specialized', 'printers and scanners, VoIP phones, point-of-sale (POS) terminals', 'documents; voice calls over the internet; transactions and inventory']])}
      <p><b>Internet of Things</b> (IoT) devices are everyday items able to connect to other devices and the internet. Mobile devices are small, lightweight endpoints that connect wirelessly.</p>
      <p>A video editor needs a computer; a store needs a POS terminal; a home that wants its heating on before anyone arrives needs a smart thermostat.</p>`,
    cam: { target: [ST.endpoints, 0.6, 0.2], az: -4, el: 32, dist: 34 }, lit: 'ep0', look: {}, scene: 'endpoints',
    fig: 'Four kinds of endpoint',
  },
  {
    kicker: '2.3', title: 'Transmission media', sub: 'cable or wireless',
    body: `
      <p class="lede">Choosing a medium for a LAN means weighing device location, performance needs, susceptibility to interference, ease of installation and cost. The best choice balances performance, reliability and budget for the users.</p>
      ${mediaTable}
      <p><b>Twisted pair</b> comes <b>unshielded</b> (UTP) or <b>shielded</b> (STP), which protects better against interference. It suits devices that need a faster, more stable connection than wireless: desktops, printers, NAS. Use STP where EMI (electromagnetic interference) is high, near HVAC equipment, fluorescent lighting or other electronics that emit radio signals.</p>
      <p><b>Wireless</b> suits devices that need mobility: phones, tablets, laptops, IoT. <b>Coaxial</b> fits networks that already use coaxial connectors, often in older buildings with cable internet. <b>Fiber optic</b> is for ultra-high bandwidth, complete EMI resistance or maximum stability; it is rarely used inside SOHO LANs.</p>
      <p>In the figure each medium carries a pulse past a fluorescent light: the noise is strongest on wireless and UTP, weaker on STP and coax, and none on fiber.</p>`,
    cam: { target: [ST.media + 0.4, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'fiber', look: {}, scene: 'media',
    fig: 'Five media past a source of EMI',
  },
  {
    kicker: '2.3', title: 'Dynamic or static addressing', sub: 'DHCP, or an address that never changes',
    body: `
      <p class="lede">A <b>dynamic</b> IP address is assigned automatically and may change when the device reconnects or after a set period. A <b>static</b> IP address stays the same.</p>
      <p>Dynamic addressing suits networks that need flexibility and efficient use of address space. <b>DHCP</b> automates assignment and configuration, giving addresses only to devices currently connected.</p>
      <p>In the figure (hypothetical) the router hands out addresses from ${M.POOL.net}.${M.POOL.first} to ${M.POOL.net}.${M.POOL.last}, ${M.POOL.size} in all. A laptop, phones and a guest tablet come and go; each takes the lowest free address, and an address freed by one is reused by the next.</p>
      <p>Static addressing is for devices that need a consistent address: servers, printers, remote services, security systems. Here the ${M.STATIC.map(s => (s[0] === 'NAS' ? s[0] : s[0].toLowerCase())).join(', ').replace(/, ([^,]*)$/, ' and $1')} keep ${M.STATIC.map(s => s[1].split('.').pop()).join(', ').replace(/, ([^,]*)$/, ' and $1')}, outside the pool. Dynamic suits mobile or temporary devices: tablets, laptops, guests.</p>
      <p>Dynamic addressing is easier with little administrative support, so it is common in homes and small offices. Static addressing gives precise control, but needs manual setup and careful tracking to avoid IP address conflicts.</p>`,
    cam: { target: [ST.dhcp + 0.4, 0.6, 0.2], az: -4, el: 34, dist: 36 }, lit: 'dyn', look: {}, scene: 'dhcp',
    fig: 'A DHCP pool and three static addresses',
  },
  {
    kicker: '2.4', title: 'Checking an AI’s suggestion', sub: 'advanced features on my network',
    body: `
      <p class="lede">AI tools can suggest a SOHO network design, configuration or fix. A useful prompt gives details: the number of users, the types of devices, how the internet is used and the budget. Vague prompts can lead to impractical or overly complex advice.</p>
      <p>AI suggestions may include unrealistic devices, overcomplicated setups and incorrect IP addressing schemes. Some are technically accurate but wrong for the network at hand.</p>
      <p>Judge a suggestion by whether it meets the needs for <b>performance</b>, <b>ease of setup</b>, <b>wireless coverage</b> and <b>cost-effectiveness</b>. It should keep the simplicity a small office or home expects, and be realistic, secure and user-friendly.</p>
      <p>In the figure (hypothetical) the prompt is ${M.AI.prompt.users} users, ${M.AI.prompt.devices}, a $${M.AI.prompt.budget} budget. The AI suggests a 48-port managed switch, three ceiling access points, a firewall appliance and a rack server: $${M.comma(M.AI.costS)}, on ${M.AI.badNet}, which is not a private range. A wireless gateway and a small switch, $${M.AI.costF}, meet every need.</p>`,
    cam: { target: [ST.ai, 1.0, 0.2], az: -4, el: 26, dist: 42 }, lit: 'aisug', look: {}, scene: 'ai',
    fig: 'An AI’s design against the needs',
  },
  {
    kicker: '2.4', title: 'A media server', sub: 'local files, games and streaming',
    body: `
      <p class="lede">A <b>media server</b> is a device on the network that streams content to other devices, stores shared files and hosts multiplayer games. A local one gives more control, faster access and more privacy than a cloud or subscription service, and often costs less.</p>
      <p>To set one up:</p>
      <ol>
        <li><b>Choose a host device</b>: a computer, gaming console or NAS, with enough processing power, storage and memory to answer the other devices’ requests. Connect it to the network; wired is recommended, for speed and reliability.</li>
        <li><b>Install or enable file-sharing software</b>: for media streaming, game hosting or file sharing.</li>
        <li><b>Store the files on the host</b>, in organized folders where the server software shares them.</li>
        <li><b>Give it a static IP address or a host name</b>, so other devices always find it.</li>
        <li><b>Verify</b>: connect from another device and open the shared files, media or games.</li>
      </ol>
      <p>In the figure (hypothetical) a wired NAS at ${M.SERVER.ip} shares ${M.SERVER.folders.length} folders; the TV streams a film, the laptop opens a document and the console joins a game.</p>`,
    cam: { target: [ST.server + 0.2, 0.8, 0.2], az: -4, el: 32, dist: 34 }, lit: 'nasbox', look: {}, scene: 'server',
    fig: 'A NAS as a media server',
  },
  {
    kicker: '2.5', title: 'Security vulnerabilities', sub: 'identifying security needs',
    body: `
      <p class="lede">A SOHO network without proper security controls risks <b>unauthorized access</b>, <b>exposure or loss of sensitive data</b>, and <b>disruption of services</b> such as internet, file sharing or printing. Weak passwords, default configurations and unmonitored devices raise the risk.</p>
      <p>Routers and access points left on <b>default</b> usernames, passwords or settings, widely known or easily guessed, let an adversary in to change the network’s configuration or disable its security controls.</p>
      <p>Devices that are not updated or secured, with <b>outdated firmware</b>, or <b>untrusted devices</b> with known vulnerabilities, can lead to data loss, device compromise or malware infection.</p>
      <p>Once in, an adversary can <b>move laterally</b> to other systems and devices, often through insecure IoT devices or unknown guest devices with weak credentials or unmonitored access. In the figure an adversary gets into a smart camera still on its ${M.LATERAL.weak}, and from there moves to the laptop and then the NAS: one network, nothing in the way.</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'attack', look: { ctl: 0 }, scene: 'lateral',
    fig: 'Lateral movement from a camera',
  },
  {
    kicker: '2.5', title: 'Security controls', sub: 'mitigating the vulnerabilities',
    body: `
      <p class="lede">To choose a control, first identify the vulnerability and how it could affect data, devices or services. SOHO vulnerabilities often come from misconfigurations, outdated software or insecure devices.</p>
      ${tbl(['vulnerability', 'controls'], [['default configurations on routers and access points', 'change the default login credentials; enable WPA2 or WPA3 wireless encryption; disable WPS'], ['firmware', 'install firmware updates regularly, for the security patches; enable automatic updates if available'], ['IoT devices', 'change their default credentials; patch firmware and software regularly; isolate them on a network segment separate from critical devices and data, to limit lateral movement'], ['unknown devices', 'a guest network separate from the main one: visitors reach the internet, internal devices and data stay isolated']])}
      <p>In the figure the same attack meets the controls: the IoT devices sit on their own segment and guests on their own network. Even from the camera, the adversary gets no further than the segment’s edge; with the camera’s default password changed, it would not have got in at all.</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'segwall', look: { ctl: 1 }, scene: 'lateral',
    fig: 'The same network, segmented',
  },
  {
    kicker: '2.6', title: 'Firewalls and segmentation', sub: 'applying defense',
    body: `
      <p class="lede"><b>Firewalls</b> and <b>network segmentation</b> are technical controls that limit unauthorized access by restricting how traffic flows through a network.</p>
      <p>Together they create <b>zones</b> of security, such as guest traffic kept apart from internal systems, which helps stop malware or adversaries moving laterally.</p>
      <p>A firewall limits the traffic allowed into or out of a network by applying <b>rules</b> that evaluate IP addresses, ports and protocols. Less traffic allowed means less risk of data exposure. A firewall checks a packet against its rules from the top, and the first rule that matches decides; a last rule denies everything else. The figure’s rules (hypothetical):</p>
      ${ruleTable}
      <p><b>Segmentation</b> divides a network into smaller segments: it isolates sensitive or high-risk devices and data, reduces unnecessary traffic and creates distinct security zones.</p>`,
    cam: { target: [ST.firewall + 0.6, 0.8, 0.2], az: -4, el: 30, dist: 36 }, lit: 'fwrules', look: {}, scene: 'firewall',
    fig: 'A firewall applying its rules',
  },
  {
    kicker: '2.6', title: 'Grouping devices', sub: 'segments for performance and security',
    body: `
      <p class="lede">Segmentation groups devices into zones by shared role, security risk level or performance needs. Weigh each device’s function, its security risks and its performance requirements.</p>
      ${tbl(['group by', 'to', 'for example'], [['role', 'simplify troubleshooting and expansion', 'security camera systems; media devices (game consoles, streaming servers); family devices (laptops, tablets, phones)'], ['risk level', 'isolate vulnerable or untrusted devices, so threats cannot spread', 'office computers and servers that need high security; IoT devices (thermostats, speakers, smart TVs), which are often vulnerable; guest devices on a separate wireless segment'], ['performance needs', 'prioritize high-bandwidth or low-latency traffic', 'consoles and computers for online play; media servers for streaming; devices for remote video editing or rendering'], ['type of user', 'reduce unnecessary traffic and simplify access control', 'office departments such as sales and accounting; teachers, students and technicians']])}
      <p>The figure groups the same ${M.ZDEV.length} devices (hypothetical) ${M.GROUPINGS.map(g => `by ${g.by}`).join(', then ')}. A device can belong to different zones under different plans: the smart TV is a media device by role, an often-vulnerable IoT device by risk, and a streaming device by performance.</p>`,
    cam: { target: [ST.zones, 0.4, 0.4], az: -4, el: 40, dist: 44 }, lit: 'zpads', look: {}, scene: 'zones',
    fig: 'The same devices, grouped three ways',
  },
];

const at = (s, k) => M.T(s, k);
const ledWord = { steady: 'steady (green)', flash: 'flashing (green)', red: 'red', off: 'unlit' };
export const PLATES = {
  net: { text: 'A SOHO network: one LAN for a few users, behind one connection to the ISP.', facts: () => [['endpoints', M.ENDPOINTS0.length], ['wired links', wired], ['wireless links', wless]] },
  gateway: { text: `A wireless gateway: one device that combines a ${gwParts.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`, facts: () => [['IP address', S('gw').ip], ['MAC address', S('gw').mac]] },
  flows: { text: 'Traffic sharing the network at once: a phone on the internet, a print job, a file saved to the NAS.', facts: () => M.FLOWS.map(f => [S(f[0]).name, `to ${S(f[f.length - 1]).name}`]) },
  sw4: { text: 'A switch: it connects wired devices and manages traffic within the LAN. Each port has an indicator light.', facts: () => [['ports', M.LIGHTS.ports]] },
  leds: { text: 'Indicator lights: steady or flashing green is normal; red or orange may be a hardware issue or connection failure; unlit may be a faulty port or cable, or an unplugged cable.', facts: s => { const t = at(s, 'lights'); return Array.from({ length: M.LIGHTS.ports }, (_, p) => [`port ${p + 1}`, ledWord[M.ledAt(p, t)]]); } },
  cables: { text: 'Ethernet cables to four computers. The common fixes: reseat a loose cable, replace a damaged one, try another port.', facts: () => M.LIGHTS.events.map(e => [`port ${e.port + 1}`, e.fixWith]) },
  pinger: { text: 'The laptop, the access point and the gateway between it and the internet.', facts: s => [['connection', M.PING.runs[M.pingAt(at(s, 'ping')).r].how]] },
  echo: { text: `Each echo request goes to ${M.PING.host} and its reply comes back; the round trip is timed. A request with no reply in time is lost.`, facts: s => { const p = M.pingAt(at(s, 'ping')), st = M.PING_STATS[p.r]; return [['average', `${st.avg} ms`], ['loss', `${st.loss}%`], ['verdict', st.avg > M.PING.slow || st.loss > M.PING.lossOk ? 'congestion or hardware issue' : 'healthy']]; } },
  pingcli: { text: 'The command prompt: the reply to each request, then the statistics.', facts: s => { const st = M.PING_STATS[M.pingAt(at(s, 'ping')).r]; return [['sent', st.sent], ['received', st.received], ['lost', `${st.lost} (${st.loss}%)`]]; } },
  ipclaptop: { text: 'A laptop with no proper address: it could not reach a DHCP server.', facts: s => [['address', M.ipcAt(at(s, 'ipcfg')).k >= 3 ? M.IPC.ip : M.IPC.apipa]] },
  dhcpsrv: { text: 'The router’s DHCP server, which automates IP assignment and configuration.', facts: () => [['gives', `${M.IPC.ip} / ${M.IPC.mask}`], ['gateway', M.IPC.gw]] },
  ipccli: { text: 'ipconfig shows the IP configuration. An address in 169.254.x.x is APIPA: no address was assigned. /release and /renew ask DHCP again.', facts: s => { const k = M.ipcAt(at(s, 'ipcfg')).k; return [['command', ['ipconfig', 'ipconfig /release', 'ipconfig /renew', 'ipconfig', `ping ${M.PING.host}`][k]], ['address', k >= 3 ? M.IPC.ip : k >= 1 ? 'none' : M.IPC.apipa]]; } },
  lease: { text: 'The DHCP server’s answer: an address, a subnet mask and a default gateway.', facts: () => [['IPv4 address', M.IPC.ip], ['subnet mask', M.IPC.mask], ['default gateway', M.IPC.gw]] },
  nic: { text: 'A network interface card: what a device needs to connect to a network. Its MAC address is hardcoded into it.', facts: () => [['MAC address', M.MAC], ['bits', M.MAC_BITS]] },
  oui: { text: 'The first half: the Organizationally Unique Identifier, which identifies the manufacturer.', facts: () => [['OUI', M.MAC_BYTES.slice(0, 3).join(':')], ['bits', M.MAC_BITS / 2]] },
  devid: { text: 'The second half: it identifies the specific device.', facts: s => { const k = M.macAt(at(s, 'mac')).k, b = M.MAC_BYTES[k]; return [['device part', M.MAC_BYTES.slice(3).join(':')], [`byte ${b}`, `${parseInt(b, 16)} = ${M.toBits(parseInt(b, 16))}`]]; } },
  camsw: { text: 'A switch: it learns which MAC address is on which port and forwards data only there.', facts: () => [['ports in use', M.CAM.length]] },
  camhosts: { text: 'Three devices, each on its own port, each with its own MAC address.', facts: () => M.CAM.map(([d, m]) => [d, m]) },
  frame: { text: 'Data from one device to another. The switch reads the destination MAC address.', facts: s => { const c = M.camAt(at(s, 'cam')); return [['from', c.from], ['to', c.to], ['out of port', M.CAM.find(r => r[0] === c.to)[2]]]; } },
  camtable: { text: 'The CAM table (content addressable memory): MAC address to port.', facts: s => { const c = M.camAt(at(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return [['looked up', r[1]], ['port', r[2]]]; } },
  bits: { text: 'An IPv4 address: 32 bits, in four octets of 8.', facts: s => { const k = M.ipv4At(at(s, 'ipv4')).k, b = M.IPV4_BITS.split('.')[k]; return [[`octet ${k + 1}`, b], ['decimal', M.fromBits(b)]]; } },
  octetbox: { text: 'Each octet written as a decimal number from 0 to 255, the four separated by periods.', facts: () => [['dotted decimal', M.IPV4]] },
  ipblocks: { text: 'The address, octet by octet.', facts: s => { const [ip, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k]; return [['address', ip], ['network ID', M.networkId(ip, mk)]]; } },
  maskblocks: { text: 'The subnet mask: its 255 octets are network bits, its 0 octets host bits.', facts: s => { const [, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return [['mask', mk], ['class', c.cls], ['host addresses', M.comma(c.hosts)]]; } },
  lanpad: { text: 'The LAN: its devices have private addresses, which cannot be reached directly from outside.', facts: () => [['laptop', M.KINDS.lan]] },
  edge: { text: 'The router: its public address, assigned by the ISP, is the one the internet sees.', facts: () => [['public address', M.KINDS.pub]] },
  inet: { text: 'The internet, whose routers drop any data addressed to a private IP address.', facts: () => [['web server', M.KINDS.web]] },
  kpk: { text: 'Three trips: out to the web, in from the internet to a private address, and to the loopback address.', facts: s => { const k = M.kindsAt(at(s, 'kinds')).k; return [['now', ['out through the public address', 'dropped: a private destination', `${M.LOOPBACK}: the laptop itself`][k]]]; } },
  arplan: { text: 'One local network: a switch and four devices.', facts: () => [['devices', M.ARP.hosts.length + 1]] },
  arpreq: { text: 'The ARP request, sent to every device: “who has this IP address?”', facts: () => [['asks for', M.ARP.target[1]], ['from', M.ARP.from[1]]] },
  arprep: { text: 'The ARP reply, from the one device with that IP address: its MAC address.', facts: () => [[M.ARP.target[1], M.ARP.target[2]]] },
  ...Object.fromEntries(M.ENDPOINTS.map((g, i) => [`ep${i}`, { text: `${g.group[0].toUpperCase()}${g.group.slice(1)}: ideal for ${g.ideal}.`, facts: () => g.kinds.map(([, n], j) => [`${j + 1}`, n]) }])),
  ...Object.fromEntries(M.MEDIA.map(m => [m.id, { text: `${m.name}. ${m.emi[0].toUpperCase()}${m.emi.slice(1)}.`, facts: () => [['cost', m.cost], ['installation', m.install], ['speed', m.speed]] }])),
  emi: { text: 'A fluorescent light: a source of electromagnetic interference (EMI), like HVAC equipment or electronics that emit radio signals.', facts: () => [['worst hit', 'wireless and UTP'], ['immune', 'fiber optic']] },
  dhcpsrv2: { text: `The router’s DHCP server and its pool: ${M.POOL.net}.${M.POOL.first}–${M.POOL.last}.`, facts: s => [['pool', M.POOL.size], ['leased now', M.leasesAt(at(s, 'dhcp')).size]] },
  dyn: { text: 'Dynamic addresses: given only to devices connected now, and reused once they leave.', facts: s => [...M.leasesAt(at(s, 'dhcp'))].map(([d, n]) => [d, `${M.POOL.net}.${n}`]) },
  static: { text: 'Static addresses: set by hand, outside the pool, so these devices are always found at the same place.', facts: () => M.STATIC.map(([d, ip]) => [d, ip]) },
  aiprompt: { text: 'A good prompt names the users, the devices, how the internet is used and the budget.', facts: () => [['users', M.AI.prompt.users], ['devices', M.AI.prompt.devices], ['budget', `$${M.AI.prompt.budget}`]] },
  aisug: { text: `The AI’s suggestion: technically sound for a large office, but overcomplicated and over budget here, and ${M.AI.badNet} is not a private range.`, facts: () => [['cost', `$${M.comma(M.AI.costS)}`], ['devices', M.AI.suggested.length]] },
  aifit: { text: 'What fits: a wireless gateway and a small switch. Simple, realistic and within budget.', facts: () => [['cost', `$${M.AI.costF}`], ['devices', M.AI.fit.length]] },
  nasbox: { text: 'The host: a NAS, wired to the network, with a static address and its folders shared.', facts: s => { const k = M.serverAt(at(s, 'server')).k; return [['IP address', M.SERVER.ip], ['host name', M.SERVER.name], ['steps done', `${k} of ${M.SERVER.steps.length}`]]; } },
  clients: { text: 'Other devices on the network, reaching the shared media, files and games.', facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  streams: { text: 'Verification: other devices reach the server and open what it shares.', facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  latnet: { text: 'A home network: a router, a laptop and a NAS, IoT devices and a guest’s phone.', facts: () => [['IoT devices', M.LATERAL.iot.join(', ')], ['main devices', M.LATERAL.main.join(', ')], ['guest', M.LATERAL.guest.join(', ')]] },
  attack: { text: 'The adversary’s path: in through a weak IoT device, then laterally to the rest.', facts: s => { const d = M.latAt(at(s, 'lateral')).d; return [['reached', M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]], ['way in', M.LATERAL.weak]]; } },
  segwall: { text: 'The controls: IoT devices isolated on their own segment, a separate guest network, and default credentials changed.', facts: () => [['IoT segment', 'separate from critical devices'], ['guests', 'their own network'], ['Wi-Fi', 'WPA3, WPS off']] },
  fwall: { text: 'The firewall, between the LAN and the internet.', facts: () => [['rules', M.RULES.length]] },
  fwrules: { text: 'The rules, checked from the top; the first one that matches decides.', facts: s => { const f = M.fwAt(at(s, 'firewall')); return [['packet', `${f.p[0]} ${f.p[1]} ${f.p[2]}`], ['matched', `rule ${f.rule + 1}`], ['action', M.RULES[f.rule][0]]]; } },
  fwpk: { text: 'Packets meeting the firewall, each with a direction, a protocol and a port.', facts: () => M.FW_PACKETS.map((p, i) => [`${i + 1}`, `${p.join(' ')}: ${M.RULES[M.ruleFor(p)][0]}`]) },
  zpads: { text: 'Zones: groups of devices on their own segments.', facts: s => { const g = M.GROUPINGS[M.zonesAt(at(s, 'zones')).k]; return [['grouped by', g.by], ...g.zones.map(([z, ds]) => [z, ds.length])]; } },
  zdevs: { text: `The same ${M.ZDEV.length} devices under each plan.`, facts: () => [['devices', M.ZDEV.length]] },
};
