// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const g2 = x => +x.toFixed(2);
const n = M.CHUNKS.length, B = M.BW, U = M.TU, R = M.RED, S = M.SP, D = M.DIST;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const arrived = M.ORDER.map(i => i + 1);
// the packet that overtakes another on the TCP/UDP page, and the one it overtakes
const passer = M.TU_ORDER.find((i, k) => M.TU_ORDER.slice(k + 1).some(j => j < i)), passed = Math.min(...M.TU_ORDER.slice(M.TU_ORDER.indexOf(passer) + 1));
const linkName = k => k.split('-').sort((a, b) => a === 'A' ? -1 : b === 'A' ? 1 : a === 'B' ? 1 : b === 'B' ? -1 : a < b ? -1 : 1).join('–');
const [fa, fb] = M.FAIL.link.split('-');
const parTable = tbl(['processors', 'parallel time', 'speedup'], S.ns.map(k => [k, `${M.spTime(k)} s`, g2(M.SP_ONE / M.spTime(k))]));
const pathsTable = tbl(['path', 'hops'], M.PATHS1.map(p => [M.pathText(p), p.length - 1]));

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Computer systems and networks', sub: 'the Internet, fault tolerance and parallelism',
    body: `
      <p class="lede">A message sent across the Internet is not sent whole. It is cut into packets, and each packet finds its own way.</p>
      <p>In the figure a computer sends “${M.MSG}” to a server in ${n} packets of ${M.CHUNK} characters, each numbered. The routers between them pass each packet on along whatever route is open, so the packets spread over different paths. Longer paths take longer: they arrive in the order ${arrived.join(', ')}.</p>
      <p>The receiver does not need them in order. Each packet carries its number, so the receiver puts the chunks back in order and has the message again.</p>
      <p>This chapter is Big Idea 4 of AP Computer Science Principles, Computer Systems and Networks: 11–15% of the multiple-choice exam. It covers how devices form networks and how the Internet carries data (4.1), how a network keeps working when parts of it fail (4.2), and how many processors, or many computers, solve a problem faster than one (4.3).</p>`,
    cam: { target: [ST.packets + 0.4, 0, 0.6], az: -6, el: 34, dist: 40 }, lit: 'pk0', look: {}, scene: 'packets',
    fig: 'A message in packets',
  },
  {
    kicker: '4.1', title: 'Devices, systems and networks', sub: 'what works together',
    body: `
      <p class="lede">A <b>computing device</b> is a physical artifact that can run a program: a computer, a tablet, a server, a router, a smart sensor.</p>
      <p>A <b>computing system</b> is a group of computing devices and programs working together for a common purpose.</p>
      <p>A <b>computer network</b> is a group of interconnected computing devices capable of sending or receiving data. A network is a <b>type of computing system</b>: its devices and programs work together to move data.</p>
      <p>The figure builds one. First ${M.DEVICES.length} separate devices, each able to run a program; then links between them, and data moving along the links: a network; then the whole as one system with a purpose.</p>
      <p>A router counts as a computing device too. Its program decides where each piece of data it receives goes next.</p>`,
    cam: { target: [ST.devices - 0.4, 0.6, -0.3], az: -6, el: 30, dist: 34 }, lit: 'devlinks', look: {}, scene: 'devices',
    fig: 'Devices, a network, a system',
  },
  {
    kicker: '4.1', title: 'Paths and routing', sub: 'from sender to receiver',
    body: `
      <p class="lede">A <b>path</b> between two devices on a network is a sequence of directly connected devices that begins at the sender and ends at the receiver.</p>
      <p>Every neighbor in the sequence must share a link. In the figure A → C → E → B is a path; A → E → B is not, because A and E are not directly connected.</p>
      <p>This small network has ${M.PATHS1.length} paths from A to B that do not visit any device twice. The figure sends a packet down each in turn:</p>
      ${pathsTable}
      <p><b>Routing</b> is the process of finding a path from sender to receiver. Here the routers could use any of the ${M.PATHS1.length}; more paths give the network more choices, which matters when something breaks (4.2).</p>`,
    cam: { target: [ST.routing, 0.4, 0.3], az: -6, el: 36, dist: 30 }, lit: 'path1', look: {}, scene: 'routing',
    fig: 'Every path from A to B',
  },
  {
    kicker: '4.1', title: 'Bandwidth', sub: 'how much data per second',
    body: `
      <p class="lede">The <b>bandwidth</b> of a computer network is the maximum amount of data that can be sent in a fixed amount of time. It is usually measured in <b>bits per second</b>.</p>
      <p>Larger amounts use prefixes: a megabit is a million bits, so a link of ${B.wide} megabits per second (${B.wide} Mbps) can carry at most ${B.wide} million bits each second.</p>
      <p>The figure sends the same ${B.file}-megabit file (hypothetical) over two links, each tile a megabit. The ${B.wide} Mbps link sends it in ${B.file} ÷ ${B.wide} = ${M.BW_WIDE} s; the ${B.narrow} Mbps link needs ${B.file} ÷ ${B.narrow} = ${M.BW_NARROW} s.</p>
      <p>Bandwidth is like the width of a pipe, not the speed of what flows in it. In the figure every tile takes the same ${B.travel} s to cross either link; the wider link simply carries ${B.wide / B.narrow} times as many at once.</p>`,
    cam: { target: [ST.bw + 0.3, 0.2, 0.2], az: -4, el: 36, dist: 40 }, lit: 'pipes', look: {}, scene: 'bw',
    fig: 'Bandwidth: two links, one file',
  },
  {
    kicker: '4.1', title: 'The Internet', sub: 'a network of networks',
    body: `
      <p class="lede">The <b>Internet</b> is a computer network consisting of interconnected networks that use standardized, open (nonproprietary) communication protocols.</p>
      <p>A <b>protocol</b> is an agreed-upon set of rules that specify the behavior of a system. Two devices that follow the same protocols can exchange data, whoever made them.</p>
      <p>In the figure a home network, a school network and a business network (hypothetical) are each joined, through routers, to the others. None of them is the Internet; together, linked and speaking the same protocols, they are part of it.</p>
      <p>Because the Internet’s protocols are <b>open</b>, anyone can build a device that follows them, which lets users easily connect additional devices to the Internet.</p>
      <p><b>Access</b> to the Internet depends on the ability to connect a computing device to an Internet-connected device. The phone in the figure gets on by connecting to the home router, which is already connected; then it can reach the school’s server.</p>`,
    cam: { target: [ST.internet + 0.4, 0.2, 0.6], az: -4, el: 38, dist: 40 }, lit: 'inet', look: { grow: 0 }, scene: 'internet',
    fig: 'Networks joined into the Internet',
  },
  {
    kicker: '4.1', title: 'Dynamic routing and scale', sub: 'no route fixed in advance',
    body: `
      <p class="lede">Routing on the Internet is usually <b>dynamic</b>: it is not specified in advance.</p>
      <p>No one plans a packet’s whole route before it leaves. Each router it reaches passes it on toward its destination by a link that works now; the next packet may go another way. In the figure the route lights up behind the packet as it goes, hop by hop: ${M.routeText2(M.ROUTE2N)}.</p>
      <p>The <b>scalability</b> of a system is its capacity to change in size and scale to meet new demands. The Internet was designed to be scalable.</p>
      <p>Here a whole new network joins: one new router, linked to two routers already in place, connects it, and every device on it can reach every other device, with no change to the rest. The network grew from ${M.DEVICES2(M.NET2_OLD)} devices to ${M.DEVICES2(M.NET2)}, and routing simply finds paths through the new part.</p>
      <p>Open protocols (anyone can connect), dynamic routing (no central plan of routes) and many redundant paths (4.2) are what let the Internet keep growing.</p>`,
    cam: { target: [ST.internet + 1.6, 0.2, 0.6], az: -4, el: 38, dist: 46 }, lit: 'inetpk', look: { grow: 1 }, scene: 'internet',
    fig: 'A new network joins',
  },
  {
    kicker: '4.1', title: 'Packets', sub: 'chunks of data, with metadata',
    body: `
      <p class="lede">Information is passed through the Internet as a <b>data stream</b>. Data streams contain chunks of data, which are encapsulated in <b>packets</b>.</p>
      <p>A packet contains a chunk of data and <b>metadata</b>: data about the data, used for routing the packet between its origin and destination on the Internet, and for reassembling the data at the end.</p>
      <p>In the figure “${M.MSG}” is cut into ${n} chunks. Each chunk (red) is wrapped with a header of metadata (blue): where the packet is going, where it came from, and its number, “packet 3 of ${n}” for the third. Routers read the destination; the receiver reads the numbers.</p>
      <p>Because each packet travels on its own, packets may arrive at the destination <b>in order</b>, <b>out of order</b>, or <b>not at all</b>. The numbers let the receiver fix the order and notice what is missing.</p>`,
    cam: { target: [ST.packet + 0.2, 0.6, 0.5], az: -4, el: 22, dist: 28 }, lit: 'header', look: {}, scene: 'packet',
    fig: 'Chunks into packets',
  },
  {
    kicker: '4.1', title: 'IP, TCP and UDP', sub: 'three common protocols',
    body: `
      <p class="lede">IP, TCP and UDP are common protocols used on the Internet.</p>
      <p><b>IP</b> (the Internet Protocol) sets how devices on the Internet are addressed and how packets get from one address to another, router by router. It does not promise that they arrive, or arrive in order.</p>
      <p><b>TCP</b> (the Transmission Control Protocol) works on top of IP to make delivery <b>reliable</b>. It numbers the packets, the receiver acknowledges what it gets, and any packet that goes missing is sent again; the data is handed on complete and in order.</p>
      <p><b>UDP</b> (the User Datagram Protocol) also works on top of IP but adds no such checks: packets are sent and handed on as they come. It is <b>faster</b>, with no guarantee: live video and calls often use it, where a late packet is no better than a lost one.</p>
      <p>In the figure both lanes lose packet ${U.lost + 1}, and packet ${passer + 1} overtakes packet ${passed + 1}. UDP hands on ${U.n - 1} of ${U.n} packets, in the order ${M.TU_ORDER.map(i => i + 1).join(', ')}, and is done at ${g2(M.UDP_DONE)} s. TCP waits, the receiver reports what it has, packet ${U.lost + 1} is resent, and all ${U.n} are delivered in order at ${g2(M.TCP_DONE)} s.</p>`,
    cam: { target: [ST.tcp + 0.6, 0.2, 0.6], az: -4, el: 34, dist: 42 }, lit: 'tcp', look: {}, scene: 'tcp',
    fig: 'TCP and UDP, one packet lost',
  },
  {
    kicker: '4.1', title: 'The Web and the Internet', sub: 'not the same thing',
    body: `
      <p class="lede">The <b>World Wide Web</b> is a system of linked pages, programs and files. The <b>Internet</b> is the network of networks it runs on.</p>
      <p><b>HTTP</b> (the Hypertext Transfer Protocol) is a protocol used by the World Wide Web. Clicking a link sends an <b>HTTP request</b> for the linked page to the server that stores it; the server sends the page back in an <b>HTTP response</b>.</p>
      <p>The World Wide Web <b>uses</b> the Internet: the request and the response travel as packets, through routers, like any other data. In the figure the pages and the link between them float above the network; the request and response go down into it and through it.</p>
      <p>So the Web is one thing that runs on the Internet, not the Internet itself. Email, video calls and online games also use the Internet without being part of the Web.</p>`,
    cam: { target: [ST.web + 0.2, 1.2, 0.2], az: -6, el: 22, dist: 34 }, lit: 'www', look: {}, scene: 'web',
    fig: 'The Web on the Internet',
  },
  {
    kicker: '4.2', title: 'Fault tolerance', sub: 'working through failures',
    body: `
      <p class="lede">When a system can support failures and still continue to function, it is called <b>fault-tolerant</b>. The Internet has been engineered to be fault-tolerant, with abstractions for routing and transmitting data.</p>
      <p>Fault tolerance matters because the elements of complex systems fail at unexpected times, often in groups: a cable is cut, a router loses power, a storm takes out a region. Fault tolerance lets users continue to use the network.</p>
      <p>If a particular device or connection on the Internet fails, <b>subsequent data will be sent via a different route</b>, if possible. In the figure packets go ${M.pathText(M.ROUTE4)}. Then link ${fa}–${fb} fails. The packet on it is lost; packets that had not reached it yet are sent on by another route from the router where they are, and every one after goes ${M.pathText(M.ROUTE4F)} (blue). When the link is repaired, the first route is used again.</p>
      <p>It is only possible because there was another route. A network with a single path between two devices has no fault tolerance for that pair.</p>`,
    cam: { target: [ST.fault + 0.5, 0.2, 0.3], az: -6, el: 36, dist: 36 }, lit: 'reroute', look: {}, scene: 'fault',
    fig: 'A link fails; the data reroute',
  },
  {
    kicker: '4.2', title: 'Redundancy', sub: 'spare paths, at a cost',
    body: `
      <p class="lede"><b>Redundancy</b> is the inclusion of extra components that can be used to mitigate failure of a system if other components fail.</p>
      <p>One way to accomplish network redundancy is by having <b>more than one path</b> between any two connected devices. The figure shows the same six devices twice, and fails each link in turn.</p>
      <p>On the left, with ${R[0].links} links, there is ${R[0].paths} path from A to B. Each of its ${R[0].critical.length} links (${list(R[0].critical.map(linkName))}, red) is a <b>single point of failure</b>: if any one fails, A and B are cut off. A failure of ${list(M.NETL.links.map(l => M.ekey(...l)).filter(k => !R[0].critical.includes(k)).map(linkName))} does not matter to A and B.</p>
      <p>On the right, with ${R[1].links} links, there are ${R[1].paths} paths, and no single failure cuts A off from B: at least ${R[1].cut} links must fail. To find a network’s weak points, remove one link (or device) at a time and ask whether the two devices can still reach each other.</p>
      <p>Redundancy often requires <b>additional resources</b> (here ${R[1].links - R[0].links} more links to build and run) but provides the benefit of fault tolerance. The redundancy of routing options between two points increases the reliability of the Internet and helps it scale to more devices and more people.</p>`,
    cam: { target: [ST.redund, 0.4, 0.2], az: -4, el: 38, dist: 42 }, lit: 'morelinks', look: {}, scene: 'redund',
    fig: 'Fewer links, more links',
  },
  {
    kicker: '4.3', title: 'Sequential and parallel computing', sub: 'one at a time, or at once',
    body: `
      <p class="lede"><b>Sequential computing</b> is a computational model in which operations are performed in order, one at a time. <b>Parallel computing</b> breaks a program into multiple smaller sequential computing operations, some of which are performed simultaneously.</p>
      <p>Efficiency can be compared by the time two solutions take to perform the same task. A hypothetical job: three independent tasks, A (${M.TASKS[0][1]} s), B (${M.TASKS[1][1]} s) and C (${M.TASKS[2][1]} s), then a step that combines their results (${M.COMBINE} s), which must wait for all three.</p>
      <p>A <b>sequential solution takes as long as the sum of all of its steps</b>: ${M.TASKS.map(t => t[1]).join(' + ')} + ${M.COMBINE} = ${M.SEQ_TIME} s.</p>
      <p>A <b>parallel solution takes as long as its sequential tasks plus the longest of its parallel tasks</b>. With three processors, A, B and C run at once, then the combine: ${Math.max(...M.TASKS.map(t => t[1]))} + ${M.COMBINE} = ${M.PAR3} s.</p>
      <p>So parallel computing consists of a <b>parallel portion</b> (A, B, C) and a <b>sequential portion</b> (combine). With only two processors, the best plan puts A on one and B then C on the other: max(${M.TASKS[0][1]}, ${M.TASKS[1][1]} + ${M.TASKS[2][1]}) + ${M.COMBINE} = ${M.PAR2} s.</p>`,
    cam: { target: [ST.par + 0.2, 1.4, 0], az: -4, el: 6, dist: 26 }, lit: 'parrows', look: {}, scene: 'par',
    fig: 'The same job, sequential and parallel',
  },
  {
    kicker: '4.3', title: 'Speedup', sub: 'and why it levels off',
    body: `
      <p class="lede">The <b>speedup</b> of a parallel solution is the time it took to complete the task sequentially divided by the time it took in parallel.</p>
      <p>For the last page’s job: ${M.SEQ_TIME} ÷ ${M.PAR3} = ${g2(M.speedup(M.SEQ_TIME, M.PAR3))} with three processors, and ${M.SEQ_TIME} ÷ ${M.PAR2} = ${g2(M.speedup(M.SEQ_TIME, M.PAR2))} with two.</p>
      <p>Solutions that use parallel computing can scale more effectively than sequential ones: more processors, less time. But the figure shows the limit. A hypothetical job has ${S.tasks} equal tasks of ${S.each} s between ${S.before} s of setup and ${S.after} s of combining that cannot be split:</p>
      ${parTable}
      <p>When increasing the use of parallel computing in a solution, the efficiency of the solution is still <b>limited by the sequential portion</b>. Even with endless processors this job takes at least ${S.seq} s, so its speedup stays below ${M.SP_ONE} ÷ ${S.seq} = ${M.SP_CAP}. At some point, adding parallel portions no longer meaningfully increases efficiency.</p>`,
    cam: { target: [ST.speed - 0.3, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'spcurve', look: {}, scene: 'speed',
    fig: 'Speedup levels off',
  },
  {
    kicker: '4.3', title: 'Distributed computing', sub: 'many computers, one problem',
    body: `
      <p class="lede"><b>Distributed computing</b> is a computational model in which multiple devices are used to run a program.</p>
      <p>Where parallel computing shares the work among processors, distributed computing shares it among whole computers connected by a network, each with its own processors and storage.</p>
      <p>That allows problems to be solved that <b>could not be solved on a single computer</b>, because of either the processing time or the storage needs involved: data too large to fit on one machine can be split across many.</p>
      <p>It also allows much larger problems to be solved <b>quicker</b> than one computer could. In the figure (hypothetical) a job that takes ${D.hours} hours on one computer is split into ${D.parts} parts. Each computer works on its part for ${D.each} hours, all at the same time; combining the results takes ${D.combine} hour more: ${D.total} hours, a speedup of ${g2(D.one / D.total)}.</p>
      <p>The same rule as in parallel computing applies: the time is the sequential step (here, combining the results) plus the longest of the parts done at once.</p>`,
    cam: { target: [ST.dist - 0.2, 0.8, 0.8], az: -4, el: 32, dist: 36 }, lit: 'workers', look: {}, scene: 'dist',
    fig: 'One job across eight computers',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: 'A network: a sender, a receiver and routers, joined by links. There are many paths between the sender and the receiver.', facts: () => [['devices', Object.keys(M.NET0.at).length], ['links', M.NET0.links.length]] },
  pk0: { text: `The message “${M.MSG}”, in ${n} numbered packets. Each takes its own route; longer routes arrive later.`, facts: s => { const t = at(s, 'packets'); return [['sent', `${M.SENT.filter(x => x <= t).length} of ${n}`], ['arrived', `${M.ARRIVE.filter(x => x <= t).length} of ${n}`], ['arrival order', arrived.join(', ')]]; } },
  tray: { text: 'The receiver holds the packets in the order they arrive, then uses their numbers to put the chunks back in order.', facts: s => [['message', at(s, 'packets') > M.T_SORT + 1.2 ? `“${M.MSG}”` : 'not yet in order']] },
  devs: { text: 'Computing devices: physical artifacts that can run a program. The CED’s examples: computers, tablets, servers, routers and smart sensors.', facts: () => M.DEVICES.map(([, nm], i) => [`${i + 1}`, nm]) },
  devlinks: { text: 'A computer network: interconnected computing devices capable of sending or receiving data.', facts: () => [['devices', M.DEVICES.length], ['links', M.DEV_LINKS.length]] },
  devsys: { text: 'A computing system: devices and programs working together for a common purpose. A network is a type of computing system.', facts: () => [['a network is', 'a computing system']] },
  net1: { text: 'Six devices and seven links. A path may only step between devices that share a link.', facts: () => [['paths from A to B', M.PATHS1.length], ['fewest hops', M.PATHS1[0].length - 1]] },
  path1: { text: 'A path: a sequence of directly connected devices from the sender to the receiver. Routing is finding one.', facts: s => { const r = M.routingAt(at(s, 'routing')); return [['path', `${r.k + 1} of ${M.PATHS1.length}`], ['devices', M.pathText(r.p)], ['hops', r.p.length - 1]]; } },
  pipes: { text: 'Two links of different bandwidth: the most data each can carry in a second.', facts: () => [['wide link', `${B.wide} Mbps`], ['narrow link', `${B.narrow} Mbps`]] },
  bits: { text: `The same ${B.file}-megabit file on each link, one tile per megabit (hypothetical).`, facts: s => { const t = at(s, 'bw'); return [[`at ${B.wide} Mbps`, `${M.received(B.wide, t)} of ${B.file} Mb`], [`at ${B.narrow} Mbps`, `${M.received(B.narrow, t)} of ${B.file} Mb`]]; } },
  inet: { text: 'Local networks joined through routers into one network of networks, all using the same open protocols.', facts: () => [['networks joined', M.LOCAL.length - 1], ['the phone', 'connects through the home router']] },
  inetpk: { text: 'A packet crossing from one network to another. No one fixed its route in advance: each router passes it on.', facts: () => [['to the school', M.routeText2(M.ROUTE2)], ['to the new network', M.routeText2(M.ROUTE2N)]] },
  stream: { text: `The data stream: “${M.MSG}”, cut into chunks of ${M.CHUNK} characters.`, facts: () => [['chunks', n]] },
  header: { text: 'The metadata wrapped around each chunk: the destination and origin, for routing, and the packet’s number, for reassembly.', facts: s => { const p = M.packetAt(at(s, 'packet')); return [['packets made', `${Math.min(p.k, n)} of ${n}`], ['header holds', 'to, from, number']]; } },
  lanes: { text: `Each lane is a sender, routers and a receiver. On the way packet ${U.lost + 1} is lost and packet ${passer + 1} overtakes packet ${passed + 1}.`, facts: () => [['packets', U.n], ['lost', `packet ${U.lost + 1}`]] },
  tcp: { text: 'TCP: the receiver reports what arrived, the missing packet is resent, and the data is handed on complete and in order.', facts: () => [['delivered', `all ${U.n}, in order`], ['done at', `${g2(M.TCP_DONE)} s`]] },
  udp: { text: 'UDP: packets are handed on as they come. Nothing is resent, so it is faster but may lose data.', facts: () => [['delivered', `${U.n - 1} of ${U.n}: ${M.TU_ORDER.map(i => i + 1).join(', ')}`], ['done at', `${g2(M.UDP_DONE)} s`]] },
  webnet: { text: 'The Internet: devices and routers, joined. Everything the Web sends travels through it as packets.', facts: () => [['route of the request', M.pathText(M.REQ)]] },
  www: { text: 'The World Wide Web: a system of linked pages, programs and files, stored on servers and reached through the Internet.', facts: () => [['pages', 2], ['links', 1]] },
  http: { text: 'HTTP, a protocol of the Web: the browser’s request for a page and the server’s response with it.', facts: s => { const w = M.webAt(at(s, 'web')); return [['now', w.page2 > 0.5 ? 'page 2 shown' : w.res > 0 ? 'response on its way' : w.req > 0 ? 'request on its way' : 'page 1 shown']]; } },
  net4: { text: 'Seven devices with more than one path from A to B: redundancy.', facts: () => [['paths from A to B', M.paths(M.NET4, 'A', 'B').length], ['links', M.NET4.links.length]] },
  broken: { text: `Link ${fa}–${fb}: it fails during the loop, then is repaired.`, facts: s => [['state', M.failed(at(s, 'fault')) ? 'failed' : 'working']] },
  reroute: { text: 'Red: the route in use. Blue: the route the data take once the link has failed. A packet on the link when it failed is lost.', facts: s => [['route now', M.pathText(M.failed(at(s, 'fault')) ? M.ROUTE4F : M.ROUTE4)]] },
  fewlinks: { text: 'Fewer links: cheaper, but one path, and several links whose failure alone cuts A off from B (red).', facts: () => [['links', R[0].links], ['paths A to B', R[0].paths], ['single points of failure', list(R[0].critical.map(linkName))]] },
  morelinks: { text: 'More links: more cost, more paths, and no single failure disconnects A and B.', facts: () => [['links', R[1].links], ['paths A to B', R[1].paths], ['fewest failures to cut A from B', R[1].cut]] },
  cutmark: { text: 'The link failing now. Is there still a path from A to B?', facts: s => { const r = M.redundAt(at(s, 'redund')); return [['network', r.side ? 'more links' : 'fewer links'], ['failed link', linkName(r.link)], ['A to B', M.connected(r.side ? M.NETR : M.NETL, 'A', 'B', [r.link]) ? 'still connected' : 'cut off']]; } },
  seqrow: { text: 'Sequential: every step in order on one processor. Its time is the sum of the steps.', facts: () => [['time', `${M.SEQ_TIME} s`]] },
  parrows: { text: 'Parallel: A, B and C at once on three processors, then the sequential combine step. Its time is the longest parallel task plus the sequential part.', facts: () => [['time', `${M.PAR3} s`], ['speedup', g2(M.speedup(M.SEQ_TIME, M.PAR3))]] },
  gantt: { text: `${S.tasks} tasks of ${S.each} s dealt across the processors, between the sequential steps.`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['time', `${M.spTime(k)} s`]]; } },
  spcurve: { text: `Speedup for each number of processors. It rises, then levels off below ${M.SP_CAP}: the ${S.seq} s sequential part never shrinks.`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['speedup', g2(M.SP_ONE / M.spTime(k))], ['limit', M.SP_CAP]]; } },
  workers: { text: 'Eight computers on a network, each running part of the program on part of the data at the same time.', facts: () => [['computers', D.parts], ['hours each', D.each]] },
  coord: { text: 'The coordinator splits the job, sends out the parts, and combines the results: the sequential part.', facts: () => [['combining', `${D.combine} h`]] },
  job: { text: `A job too slow for one computer: ${D.hours} hours (hypothetical). In parts across eight it takes ${D.total} hours.`, facts: () => [['one computer', `${D.one} h`], ['distributed', `${D.total} h`], ['speedup', g2(D.one / D.total)]] },
};
