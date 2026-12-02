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
const parTable = tbl(['processors', "并行用时", 'speedup'], S.ns.map(k => [k, `${M.spTime(k)} s`, g2(M.SP_ONE / M.spTime(k))]));
const pathsTable = tbl(['path', 'hops'], M.PATHS1.map(p => [M.pathText(p), p.length - 1]));

export const PAGES = [
  {
    kicker: "第 4 章", title: "计算机系统与网络", sub: "互联网、容错与并行",
    body: `
      <p class="lede">通过互联网发送的消息不是整条发出的。它被切成数据包，每个数据包各自寻找路径。</p>
      <p>在图中，一台计算机把“${M.MSG}”分成 ${n} 个数据包发给服务器，每个包 ${M.CHUNK} 个字符，并各自编号。它们之间的路由器沿着任何畅通的路线转发每个数据包，所以数据包分散到不同的路径上。路径越长，用时越久：它们按 ${arrived.join(', ')} 的顺序到达。</p>
      <p>接收方并不需要它们按顺序到达。每个数据包都带着自己的编号，所以接收方可以把数据块重新排好顺序，得到完整的消息。</p>
      <p>本章是 AP Computer Science Principles 的大概念 4：计算机系统与网络，占选择题考试的 11–15%。内容包括设备如何组成网络、互联网如何传输数据（4.1），网络在部分失效时如何继续工作（4.2），以及多个处理器或多台计算机如何比一台更快地解决问题（4.3）。</p>`,
    cam: { target: [ST.packets + 0.4, 0, 0.6], az: -6, el: 34, dist: 40 }, lit: 'pk0', look: {}, scene: 'packets',
    fig: "数据包中的消息",
  },
  {
    kicker: '4.1', title: "设备、系统与网络", sub: "协同工作的部分",
    body: `
      <p class="lede"><b>计算设备</b>是能够运行程序的物理实体：计算机、平板电脑、服务器、路由器、智能传感器。</p>
      <p><b>计算系统</b>是为共同目的而协同工作的一组计算设备和程序。</p>
      <p><b>计算机网络</b>是一组相互连接、能够发送或接收数据的计算设备。网络是一种<b>计算系统</b>：它的设备和程序协同工作来传输数据。</p>
      <p>图中逐步搭建了一个网络。先是 ${M.DEVICES.length} 台独立的设备，每台都能运行程序；然后是它们之间的链路，以及沿链路移动的数据：这是一个网络；最后是作为一个有明确目的的整体系统。</p>
      <p>路由器也算计算设备。它的程序决定收到的每份数据下一步去往哪里。</p>`,
    cam: { target: [ST.devices - 0.4, 0.6, -0.3], az: -6, el: 30, dist: 34 }, lit: 'devlinks', look: {}, scene: 'devices',
    fig: "设备、网络、系统",
  },
  {
    kicker: '4.1', title: "路径与路由", sub: "从发送方到接收方",
    body: `
      <p class="lede">网络中两台设备之间的<b>路径</b>是一串直接相连的设备，从发送方开始，到接收方结束。</p>
      <p>序列中每一对相邻设备都必须共享一条链路。在图中，A → C → E → B 是一条路径；A → E → B 不是，因为 A 和 E 并不直接相连。</p>
      <p>这个小网络里，从 A 到 B 且不重复经过任何设备的路径有 ${M.PATHS1.length} 条。图中依次让一个数据包走过每一条：</p>
      ${pathsTable}
      <p><b>路由</b>是寻找从发送方到接收方的路径的过程。这里路由器可以使用这 ${M.PATHS1.length} 条路径中的任何一条；路径越多，网络的选择就越多，这在出现故障时很重要（4.2）。</p>`,
    cam: { target: [ST.routing, 0.4, 0.3], az: -6, el: 36, dist: 30 }, lit: 'path1', look: {}, scene: 'routing',
    fig: "从 A 到 B 的每一条路径",
  },
  {
    kicker: '4.1', title: "带宽", sub: "每秒传输多少数据",
    body: `
      <p class="lede">计算机网络的<b>带宽</b>是在固定时间内能够发送的最大数据量，通常以<b>比特每秒</b>为单位。</p>
      <p>较大的数量使用前缀：一兆比特是一百万比特，所以速率为每秒 ${B.wide} 兆比特（${B.wide} Mbps）的链路，每秒最多能传输 ${B.wide} 百万比特。</p>
      <p>图中通过两条链路发送同一个 ${B.file} 兆比特的文件（假设），每个方块代表一兆比特。${B.wide} Mbps 的链路用 ${B.file} ÷ ${B.wide} = ${M.BW_WIDE} s 发完；${B.narrow} Mbps 的链路需要 ${B.file} ÷ ${B.narrow} = ${M.BW_NARROW} s。</p>
      <p>带宽就像管道的宽度，而不是流过管道的东西的速度。图中每个方块穿过任一链路都要同样的 ${B.travel} s；更宽的链路只是同时能容纳 ${B.wide / B.narrow} 倍的方块。</p>`,
    cam: { target: [ST.bw + 0.3, 0.2, 0.2], az: -4, el: 36, dist: 40 }, lit: 'pipes', look: {}, scene: 'bw',
    fig: "带宽：两条链路，一个文件",
  },
  {
    kicker: '4.1', title: "互联网", sub: "网络的网络",
    body: `
      <p class="lede"><b>互联网</b>是由相互连接的网络组成的计算机网络，这些网络使用标准化的、开放的（非专有的）通信协议。</p>
      <p><b>协议</b>是一套约定好的、规定系统行为的规则。遵循相同协议的两台设备，无论由谁制造，都可以交换数据。</p>
      <p>图中的家庭网络、学校网络和企业网络（假设）各自通过路由器与其他网络相连。它们中任何一个都不是互联网；连接在一起并使用相同的协议，它们才是互联网的一部分。</p>
      <p>因为互联网的协议是<b>开放</b>的，任何人都可以制造遵循这些协议的设备，用户因此能轻松地把更多设备接入互联网。</p>
      <p><b>接入</b>互联网取决于能否把计算设备连接到一台已联网的设备。图中的手机通过连接已经联网的家用路由器上网，然后就能访问学校的服务器。</p>`,
    cam: { target: [ST.internet + 0.4, 0.2, 0.6], az: -4, el: 38, dist: 40 }, lit: 'inet', look: { grow: 0 }, scene: 'internet',
    fig: "网络连接成互联网",
  },
  {
    kicker: '4.1', title: "动态路由与规模", sub: "没有预先固定的路线",
    body: `
      <p class="lede">互联网上的路由通常是<b>动态</b>的：不是事先规定好的。</p>
      <p>没有人会在数据包出发前规划好它的整条路线。它到达的每台路由器，都会通过当前可用的链路把它转发向目的地；下一个数据包可能走另一条路。图中，路线在数据包经过时一跳一跳地亮起：${M.routeText2(M.ROUTE2N)}。</p>
      <p>系统的<b>可扩展性</b>是指它改变规模以满足新需求的能力。互联网在设计时就具有可扩展性。</p>
      <p>这里，一个全新的网络加入进来：一台新路由器与已有的两台路由器相连，把它接入，其上每台设备都能到达其他每台设备，而其余部分无需任何改动。网络从 ${M.DEVICES2(M.NET2_OLD)} 台设备增长到 ${M.DEVICES2(M.NET2)} 台，路由只需找到穿过新部分的路径。</p>
      <p>开放的协议（任何人都能接入）、动态路由（没有集中的路线规划）和大量冗余路径（4.2）使互联网得以不断增长。</p>`,
    cam: { target: [ST.internet + 1.6, 0.2, 0.6], az: -4, el: 38, dist: 46 }, lit: 'inetpk', look: { grow: 1 }, scene: 'internet',
    fig: "一个新网络加入",
  },
  {
    kicker: '4.1', title: "数据包", sub: "带有元数据的数据块",
    body: `
      <p class="lede">信息以<b>数据流</b>的形式在互联网上传递。数据流包含若干数据块，这些数据块被封装在<b>数据包</b>中。</p>
      <p>数据包包含一个数据块和<b>元数据</b>：关于数据的数据，用于在互联网上把数据包从起点路由到终点，并在最后重新组装数据。</p>
      <p>图中，“${M.MSG}”被切成 ${n} 个数据块。每个数据块（红色）都被包上一个元数据包头（蓝色）：要去哪里、从哪里来，以及它的编号，例如第三个是“第 3 个，共 ${n} 个”。路由器读取目的地；接收方读取编号。</p>
      <p>由于每个数据包各自行进，数据包到达目的地时可能<b>按顺序</b>、<b>乱序</b>，或者<b>根本没到</b>。编号让接收方能够理顺顺序，并发现缺了什么。</p>`,
    cam: { target: [ST.packet + 0.2, 0.6, 0.5], az: -4, el: 22, dist: 28 }, lit: 'header', look: {}, scene: 'packet',
    fig: "数据块变成数据包",
  },
  {
    kicker: '4.1', title: "IP、TCP 和 UDP", sub: "三种常见协议",
    body: `
      <p class="lede">IP、TCP 和 UDP 是互联网上常用的协议。</p>
      <p><b>IP</b>（Internet Protocol，网际协议）规定互联网上设备如何编址，以及数据包如何经由一个个路由器从一个地址到达另一个地址。它不保证数据包一定到达，也不保证按顺序到达。</p>
      <p><b>TCP</b>（Transmission Control Protocol，传输控制协议）建立在 IP 之上，使传输<b>可靠</b>。它给数据包编号，接收方确认收到的内容，任何丢失的数据包都会被重新发送；数据完整且按顺序地交给上层。</p>
      <p><b>UDP</b>（User Datagram Protocol，用户数据报协议）同样建立在 IP 之上，但不做这些检查：数据包来一个发一个、来一个交一个。它<b>更快</b>，但没有保证：直播视频和通话常常使用它，因为迟到的数据包和丢失的数据包没什么两样。</p>
      <p>图中两条通道都丢失了数据包 ${U.lost + 1}，并且数据包 ${passer + 1} 超过了数据包 ${passed + 1}。UDP 交付了 ${U.n} 个数据包中的 ${U.n - 1} 个，顺序为 ${M.TU_ORDER.map(i => i + 1).join(', ')}，在 ${g2(M.UDP_DONE)} s 时完成。TCP 则等待，接收方报告自己已收到的内容，数据包 ${U.lost + 1} 被重发，全部 ${U.n} 个在 ${g2(M.TCP_DONE)} s 时按顺序送达。</p>`,
    cam: { target: [ST.tcp + 0.6, 0.2, 0.6], az: -4, el: 34, dist: 42 }, lit: 'tcp', look: {}, scene: 'tcp',
    fig: "TCP 与 UDP，丢失一个数据包",
  },
  {
    kicker: '4.1', title: "万维网与互联网", sub: "不是一回事",
    body: `
      <p class="lede"><b>万维网</b>是由相互链接的页面、程序和文件组成的系统。<b>互联网</b>是它所运行的网络的网络。</p>
      <p><b>HTTP</b>（Hypertext Transfer Protocol，超文本传输协议）是万维网使用的一种协议。点击链接会向存放该页面的服务器发送对该页面的 <b>HTTP 请求</b>；服务器再以 <b>HTTP 响应</b>把页面送回。</p>
      <p>万维网<b>使用</b>互联网：请求和响应像其他数据一样，以数据包的形式经过路由器传输。图中，页面以及它们之间的链接悬浮在网络之上；请求和响应则下沉进入网络并穿过它。</p>
      <p>所以万维网只是运行在互联网上的一种东西，而不是互联网本身。电子邮件、视频通话和网络游戏同样使用互联网，却不属于万维网。</p>`,
    cam: { target: [ST.web + 0.2, 1.2, 0.2], az: -6, el: 22, dist: 34 }, lit: 'www', look: {}, scene: 'web',
    fig: "互联网上的万维网",
  },
  {
    kicker: '4.2', title: "容错", sub: "出现故障仍能工作",
    body: `
      <p class="lede">当系统在出现故障时仍能继续运行，就称为<b>容错</b>的。互联网在工程上被设计成容错的，其路由和数据传输都建立在抽象之上。</p>
      <p>容错很重要，因为复杂系统的各个部分会在意想不到的时候失效，而且常常是成批失效：电缆被切断，路由器断电，风暴摧毁一个地区。容错让用户能继续使用网络。</p>
      <p>如果互联网上某台设备或某条连接失效，<b>后续的数据会尽可能经由另一条路线发送</b>。图中数据包先走 ${M.pathText(M.ROUTE4)}。然后链路 ${fa}–${fb} 失效。链路上的数据包丢失；尚未到达它的数据包，在当前所在的路由器上被改走另一条路线，之后的每一个都走 ${M.pathText(M.ROUTE4F)}（蓝色）。链路修复后，又重新使用第一条路线。</p>
      <p>这之所以可能，是因为存在另一条路线。两台设备之间只有一条路径的网络，对这一对设备没有容错能力。</p>`,
    cam: { target: [ST.fault + 0.5, 0.2, 0.3], az: -6, el: 36, dist: 36 }, lit: 'reroute', look: {}, scene: 'fault',
    fig: "一条链路失效；数据改道",
  },
  {
    kicker: '4.2', title: "冗余", sub: "备用路径，需要成本",
    body: `
      <p class="lede"><b>冗余</b>是指加入额外的组件，在其他组件失效时可用来减轻系统的故障影响。</p>
      <p>实现网络冗余的一种方法是在任意两台相连的设备之间设置<b>不止一条路径</b>。图中把同样的六台设备画了两次，并依次让每条链路失效。</p>
      <p>左边有 ${R[0].links} 条链路，从 A 到 B 有 ${R[0].paths} 条路径。它的每条链路（${R[0].critical.length} 条，${list(R[0].critical.map(linkName))}，红色）都是<b>单点故障</b>：任何一条失效，A 和 B 就被隔断。${list(M.NETL.links.map(l => M.ekey(...l)).filter(k => !R[0].critical.includes(k)).map(linkName))} 失效则对 A 和 B 没有影响。</p>
      <p>右边有 ${R[1].links} 条链路，有 ${R[1].paths} 条路径，任何单一故障都不会把 A 与 B 隔断：至少要有 ${R[1].cut} 条链路失效才行。要找出网络的薄弱点，可以每次移除一条链路（或一台设备），然后问两台设备是否仍能互相到达。</p>
      <p>冗余通常需要<b>额外的资源</b>（这里是多建设并运行 ${R[1].links - R[0].links} 条链路），但换来了容错的好处。两点之间路由选择的冗余提高了互联网的可靠性，并帮助它扩展到更多设备和更多人。</p>`,
    cam: { target: [ST.redund, 0.4, 0.2], az: -4, el: 38, dist: 42 }, lit: 'morelinks', look: {}, scene: 'redund',
    fig: "链路少，链路多",
  },
  {
    kicker: '4.3', title: "顺序计算与并行计算", sub: "一次一个，或同时进行",
    body: `
      <p class="lede"><b>顺序计算</b>是一种计算模型，其中各项操作按顺序一次执行一个。<b>并行计算</b>把程序拆分为多个较小的顺序计算操作，其中一些同时执行。</p>
      <p>可以通过两种解决方案完成同一任务所用的时间来比较效率。一项假设的工作：三个相互独立的任务 A（${M.TASKS[0][1]} s）、B（${M.TASKS[1][1]} s）和 C（${M.TASKS[2][1]} s），然后是一个合并它们结果的步骤（${M.COMBINE} s），它必须等待这三个任务全部完成。</p>
      <p><b>顺序解决方案所用的时间等于它所有步骤之和</b>：${M.TASKS.map(t => t[1]).join(' + ')} + ${M.COMBINE} = ${M.SEQ_TIME} s。</p>
      <p><b>并行解决方案所用的时间等于它的顺序任务加上并行任务中最长的一个</b>。有三个处理器时，A、B、C 同时运行，然后合并：${Math.max(...M.TASKS.map(t => t[1]))} + ${M.COMBINE} = ${M.PAR3} s。</p>
      <p>所以并行计算由<b>并行部分</b>（A、B、C）和<b>顺序部分</b>（合并）组成。只有两个处理器时，最佳安排是 A 放在一个上，B 再 C 放在另一个上：max(${M.TASKS[0][1]}, ${M.TASKS[1][1]} + ${M.TASKS[2][1]}) + ${M.COMBINE} = ${M.PAR2} s。</p>`,
    cam: { target: [ST.par + 0.2, 1.4, 0], az: -4, el: 6, dist: 26 }, lit: 'parrows', look: {}, scene: 'par',
    fig: "同一项工作，顺序与并行",
  },
  {
    kicker: '4.3', title: "加速比", sub: "以及它为什么趋于平缓",
    body: `
      <p class="lede">并行解决方案的<b>加速比</b>是顺序完成任务所用的时间除以并行完成所用的时间。</p>
      <p>对上一页的工作：三个处理器时为 ${M.SEQ_TIME} ÷ ${M.PAR3} = ${g2(M.speedup(M.SEQ_TIME, M.PAR3))}，两个处理器时为 ${M.SEQ_TIME} ÷ ${M.PAR2} = ${g2(M.speedup(M.SEQ_TIME, M.PAR2))}。</p>
      <p>使用并行计算的解决方案比顺序方案扩展得更有效：处理器越多，用时越少。但图中显示了其极限。一项假设的工作有 ${S.tasks} 个相等的任务，每个 ${S.each} s，前后有 ${S.before} s 的准备和 ${S.after} s 无法拆分的合并：</p>
      ${parTable}
      <p>在解决方案中增加并行计算的使用时，方案的效率仍然<b>受限于其顺序部分</b>。即使有无穷多个处理器，这项工作也至少需要 ${S.seq} s，所以它的加速比始终低于 ${M.SP_ONE} ÷ ${S.seq} = ${M.SP_CAP}。到了某个程度，再增加并行部分已不能显著提高效率。</p>`,
    cam: { target: [ST.speed - 0.3, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'spcurve', look: {}, scene: 'speed',
    fig: "加速比趋于平缓",
  },
  {
    kicker: '4.3', title: "分布式计算", sub: "许多台计算机，一个问题",
    body: `
      <p class="lede"><b>分布式计算</b>是一种计算模型，其中使用多台设备来运行一个程序。</p>
      <p>并行计算是在处理器之间分担工作，而分布式计算是在通过网络连接的整台计算机之间分担工作，每台计算机都有自己的处理器和存储。</p>
      <p>这使得一些<b>在单台计算机上无法解决</b>的问题得以解决，原因要么是所需的处理时间，要么是所需的存储空间：太大而无法放进一台机器的数据，可以拆分到许多台机器上。</p>
      <p>它也使得大得多的问题可以比单台计算机<b>更快</b>地解决。图中（假设）一项在一台计算机上需要 ${D.hours} 小时的工作被分成 ${D.parts} 部分。每台计算机同时处理自己的那一部分 ${D.each} 小时；合并结果再花 ${D.combine} 小时：共 ${D.total} 小时，加速比为 ${g2(D.one / D.total)}。</p>
      <p>适用与并行计算相同的规则：用时等于顺序步骤（这里是合并结果）加上同时进行的各部分中最长的一个。</p>`,
    cam: { target: [ST.dist - 0.2, 0.8, 0.8], az: -4, el: 32, dist: 36 }, lit: 'workers', look: {}, scene: 'dist',
    fig: "一项工作分到八台计算机上",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "一个网络：一个发送方、一个接收方和若干路由器，由链路连接。发送方与接收方之间有许多条路径。", facts: () => [['devices', Object.keys(M.NET0.at).length], ['links', M.NET0.links.length]] },
  pk0: { text: `消息“${M.MSG}”，分成 ${n} 个编号的数据包。每个数据包走自己的路线；路线越长到得越晚。`, facts: s => { const t = at(s, 'packets'); return [['sent', `${M.SENT.filter(x => x <= t).length} of ${n}`], ['arrived', `${M.ARRIVE.filter(x => x <= t).length} of ${n}`], ["到达顺序", arrived.join(', ')]]; } },
  tray: { text: "接收方按数据包到达的顺序保存它们，然后根据编号把数据块重新排好顺序。", facts: s => [['message', at(s, 'packets') > M.T_SORT + 1.2 ? `“${M.MSG}”` : "尚未排好顺序"]] },
  devs: { text: "计算设备：能够运行程序的物理实体。课程与考试说明（CED）中的例子：计算机、平板电脑、服务器、路由器和智能传感器。", facts: () => M.DEVICES.map(([, nm], i) => [`${i + 1}`, nm]) },
  devlinks: { text: "计算机网络：相互连接、能够发送或接收数据的计算设备。", facts: () => [['devices', M.DEVICES.length], ['links', M.DEV_LINKS.length]] },
  devsys: { text: "计算系统：为共同目的而协同工作的设备和程序。网络是一种计算系统。", facts: () => [["网络是", "计算系统"]] },
  net1: { text: "六台设备和七条链路。路径只能在共享链路的设备之间前进。", facts: () => [["从 A 到 B 的路径", M.PATHS1.length], ["跳数最少", M.PATHS1[0].length - 1]] },
  path1: { text: "路径：从发送方到接收方的一串直接相连的设备。路由就是找到其中一条。", facts: s => { const r = M.routingAt(at(s, 'routing')); return [['path', `${r.k + 1} of ${M.PATHS1.length}`], ['devices', M.pathText(r.p)], ['hops', r.p.length - 1]]; } },
  pipes: { text: "两条带宽不同的链路：每条每秒最多能传输的数据量。", facts: () => [["宽链路", `${B.wide} Mbps`], ["窄链路", `${B.narrow} Mbps`]] },
  bits: { text: `同一个 ${B.file} 兆比特的文件走过每条链路，每兆比特一个方块（假设）。`, facts: s => { const t = at(s, 'bw'); return [[`在 ${B.wide} Mbps 时`, `${M.received(B.wide, t)} / ${B.file} Mb`], [`在 ${B.narrow} Mbps 时`, `${M.received(B.narrow, t)} / ${B.file} Mb`]]; } },
  inet: { text: "局域网通过路由器连接成一个网络的网络，全都使用相同的开放协议。", facts: () => [["已连接的网络", M.LOCAL.length - 1], ["手机", "通过家用路由器连接"]] },
  inetpk: { text: "一个数据包从一个网络穿到另一个网络。没有人事先固定它的路线：每台路由器把它转发出去。", facts: () => [["去往学校", M.routeText2(M.ROUTE2)], ["去往新网络", M.routeText2(M.ROUTE2N)]] },
  stream: { text: `数据流：“${M.MSG}”，被切成每块 ${M.CHUNK} 个字符的数据块。`, facts: () => [['chunks', n]] },
  header: { text: "包在每个数据块外的元数据：目的地和来源（用于路由），以及数据包的编号（用于重新组装）。", facts: s => { const p = M.packetAt(at(s, 'packet')); return [["已生成的数据包", `${Math.min(p.k, n)} of ${n}`], ["包头包含", "目的地、来源、编号"]]; } },
  lanes: { text: `每条通道都有一个发送方、若干路由器和一个接收方。途中数据包 ${U.lost + 1} 丢失，数据包 ${passer + 1} 超过了数据包 ${passed + 1}。`, facts: () => [['packets', U.n], ['lost', `packet ${U.lost + 1}`]] },
  tcp: { text: "TCP：接收方报告收到了什么，丢失的数据包被重发，数据完整且按顺序地交给上层。", facts: () => [['delivered', `全部 ${U.n} 个，按顺序`], ["完成于", `${g2(M.TCP_DONE)} s`]] },
  udp: { text: "UDP：数据包来一个交一个。不会重发任何东西，所以更快，但可能丢失数据。", facts: () => [['delivered', `${U.n} 个中的 ${U.n - 1} 个：${M.TU_ORDER.map(i => i + 1).join(', ')}`], ["完成于", `${g2(M.UDP_DONE)} s`]] },
  webnet: { text: "互联网：设备和路由器相连。万维网发送的一切都以数据包的形式经过它。", facts: () => [["请求的路线", M.pathText(M.REQ)]] },
  www: { text: "万维网：由相互链接的页面、程序和文件组成的系统，存放在服务器上，通过互联网访问。", facts: () => [['pages', 2], ['links', 1]] },
  http: { text: "HTTP，万维网的一种协议：浏览器对页面的请求，以及服务器带着页面的响应。", facts: s => { const w = M.webAt(at(s, 'web')); return [['now', w.page2 > 0.5 ? "显示第 2 页" : w.res > 0 ? "响应在途中" : w.req > 0 ? "请求在途中" : "显示第 1 页"]]; } },
  net4: { text: "七台设备，从 A 到 B 有不止一条路径：冗余。", facts: () => [["从 A 到 B 的路径", M.paths(M.NET4, 'A', 'B').length], ['links', M.NET4.links.length]] },
  broken: { text: `链路 ${fa}–${fb}：它在循环中失效，然后被修复。`, facts: s => [['state', M.failed(at(s, 'fault')) ? 'failed' : 'working']] },
  reroute: { text: "红色：正在使用的路线。蓝色：链路失效后数据所走的路线。链路失效时在其上的数据包会丢失。", facts: s => [["当前路线", M.pathText(M.failed(at(s, 'fault')) ? M.ROUTE4F : M.ROUTE4)]] },
  fewlinks: { text: "链路少：成本低，但只有一条路径，并且有几条链路单独失效就会把 A 与 B 隔断（红色）。", facts: () => [['links', R[0].links], ["A 到 B 的路径", R[0].paths], ["单点故障", list(R[0].critical.map(linkName))]] },
  morelinks: { text: "链路多：成本更高，路径更多，并且任何单一故障都不会使 A 和 B 断开。", facts: () => [['links', R[1].links], ["A 到 B 的路径", R[1].paths], ["隔断 A 与 B 所需的最少故障数", R[1].cut]] },
  cutmark: { text: "现在失效的链路。从 A 到 B 还有路径吗？", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['network', r.side ? "链路多" : "链路少"], ["失效的链路", linkName(r.link)], ["A 到 B", M.connected(r.side ? M.NETR : M.NETL, 'A', 'B', [r.link]) ? "仍然连通" : "被隔断"]]; } },
  seqrow: { text: "顺序：所有步骤在一个处理器上依次进行。用时是各步骤之和。", facts: () => [['time', `${M.SEQ_TIME} s`]] },
  parrows: { text: "并行：A、B、C 在三个处理器上同时进行，然后是顺序的合并步骤。用时是最长的并行任务加上顺序部分。", facts: () => [['time', `${M.PAR3} s`], ['speedup', g2(M.speedup(M.SEQ_TIME, M.PAR3))]] },
  gantt: { text: `${S.tasks} 个任务，每个 ${S.each} s，在顺序步骤之间分配给各个处理器。`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['time', `${M.spTime(k)} s`]]; } },
  spcurve: { text: `每种处理器数量下的加速比。它先上升，然后在 ${M.SP_CAP} 以下趋于平缓：${S.seq} s 的顺序部分永远不会缩短。`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['speedup', g2(M.SP_ONE / M.spTime(k))], ['limit', M.SP_CAP]]; } },
  workers: { text: "网络上的八台计算机，每台同时对一部分数据运行程序的一部分。", facts: () => [['computers', D.parts], ["每台小时数", D.each]] },
  coord: { text: "协调者拆分工作，把各部分发出去，再合并结果：这是顺序部分。", facts: () => [['combining', `${D.combine} h`]] },
  job: { text: `一项对一台计算机来说太慢的工作：${D.hours} 小时（假设）。分到八台上，只需 ${D.total} 小时。`, facts: () => [["一台计算机", `${D.one} h`], ['distributed', `${D.total} h`], ['speedup', g2(D.one / D.total)]] },
};
