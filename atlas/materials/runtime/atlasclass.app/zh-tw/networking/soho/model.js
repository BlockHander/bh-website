// Managing my shared connections (AP Networking Unit 2): every number the pages quote and the figure draws. Addresses,
// ping times, prices and networks are hypothetical and say so; the ranges, classes, masks and media figures are the
// course framework's. Each scene reads one clock (seconds) through T(s, key), its time within its own loop; with
// reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { soho: 16, lights: 20, ping: 24, ipcfg: 20, mac: 18, cam: 16, ipv4: 16, mask: 18, kinds: 18, arp: 12, endpoints: 16, media: 12, dhcp: 24, ai: 16, server: 20, lateral: 18, firewall: 20, zones: 24 };
export const STILL = { soho: 5.2, lights: 6, ping: 9.6, ipcfg: 3.4, mac: 4.4, cam: 3.4, ipv4: 3.6, mask: 15, kinds: 3.2, arp: 4.2, endpoints: 2.4, media: 6, dhcp: 9, ai: 13, server: 18, lateral: 12, firewall: 3.6, zones: 5 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- addresses: parsing and the framework's rules ----------
export const octets = ip => ip.split('.').map(Number);
export const toBits = n => n.toString(2).padStart(8, '0');
export const fromBits = b => [...b].reduce((s, d) => s * 2 + +d, 0);
export const dotted = bits => bits.split('.').map(fromBits).join('.');
export const inRange = (ip, a, b) => { const v = s => octets(s).reduce((x, o) => x * 256 + o, 0); return v(ip) >= v(a) && v(ip) <= v(b); };
// 2.2.C: the framework's private, APIPA and loopback ranges (loopback as 127.0.0.0/8; 127.0.0.1 is the common one)
export const PRIVATE = [['A', '10.0.0.0', '10.255.255.255'], ['B', '172.16.0.0', '172.31.255.255'], ['C', '192.168.0.0', '192.168.255.255']];
export const APIPA = ['169.254.0.0', '169.254.255.255'];
export const LOOPBACK = '127.0.0.1';
export const kindOf = ip => inRange(ip, ...APIPA) ? 'APIPA' : octets(ip)[0] === 127 ? 'loopback' : PRIVATE.some(([, a, b]) => inRange(ip, a, b)) ? 'private' : 'public';
// 2.2.B: classful masks and host counts (two host IDs in every network are kept: all 0s names the network, all 1s is broadcast)
export const CLASSES = [
  { cls: 'A', mask: '255.0.0.0', net: 1, first: [1, 126] },
  { cls: 'B', mask: '255.255.0.0', net: 2, first: [128, 191] },
  { cls: 'C', mask: '255.255.255.0', net: 3, first: [192, 223] },
];
CLASSES.forEach(c => { c.hostBits = 32 - 8 * c.net; c.hosts = 2 ** c.hostBits - 2; });
export const netBits = mask => octets(mask).map(toBits).join('').split('').filter(b => b === '1').length;
export const networkId = (ip, mask) => { const a = octets(ip), m = octets(mask); return a.map((o, i) => o & m[i]).join('.'); };
export const hostsFor = mask => 2 ** (32 - netBits(mask)) - 2;
export const comma = n => n.toLocaleString('en-US');

// ---------- the opener and 2.2.D: a SOHO network (hypothetical addresses) ----------
// at: [x, z] on the table. wired links are solid, wireless dashed (2.2.D.1); the ISP line is coaxial
export const SOHO = [
  { id: 'isp', kind: 'isp', name: "ISP", at: [-7.2, -2.6] },
  { id: 'gw', kind: 'gateway', name: "無線閘道器", ip: '192.168.1.1', mac: '3C:84:6A:12:9E:01', at: [-3.4, -1.2] },
  { id: 'sw', kind: 'switch', name: "開關", mac: '3C:84:6A:40:11:7B', at: [1.2, -2.4] },
  { id: 'pc', kind: 'desktop', name: "桌上型電腦", ip: '192.168.1.10', mac: '00:1A:2B:3C:4D:5E', at: [-1.0, -4.8] },
  { id: 'pr', kind: 'printer', name: "印表機", ip: '192.168.1.20', mac: '00:80:77:5A:21:C3', at: [2.6, -5.0] },
  { id: 'nas', kind: 'nas', name: 'NAS', ip: '192.168.1.50', mac: '00:11:32:9B:0E:44', at: [5.6, -2.6] },
  { id: 'lt', kind: 'laptop', name: "筆電", ip: '192.168.1.101', mac: '8C:85:90:1D:6A:F2', at: [-5.2, 2.4] },
  { id: 'ph', kind: 'phone', name: "手機", ip: '192.168.1.102', mac: 'F0:99:B6:44:2C:08', at: [-1.6, 2.8] },
  { id: 'tv', kind: 'tv', name: "智慧電視", ip: '192.168.1.103', mac: 'A4:30:7A:6E:91:5D', at: [2.4, 1.8] },
];
export const SOHO_LINKS = [['isp', 'gw', 'coax'], ['gw', 'sw', 'wired'], ['sw', 'pc', 'wired'], ['sw', 'pr', 'wired'], ['sw', 'nas', 'wired'], ['gw', 'lt', 'wireless'], ['gw', 'ph', 'wireless'], ['gw', 'tv', 'wireless']];
export const sohoById = id => SOHO.find(d => d.id === id);
export const ENDPOINTS0 = SOHO.filter(d => d.ip && !['gateway'].includes(d.kind));
// three flows that share the network at once: a phone on the internet, a print job, a file to the NAS
export const FLOWS = [['ph', 'gw', 'isp'], ['pc', 'sw', 'pr'], ['lt', 'gw', 'sw', 'nas']];
export const FLOW_EVERY = 4;   // a packet leaves on each flow every 4 s; 4 divides the 16 s loop
// the wireless gateway, broken down (2.2.D.5): the four devices it combines
export const GATEWAY_PARTS = ['modem', 'router', 'switch', 'wireless access point'];

// ---------- 2.1 indicator lights on a switch: a cable goes bad and is replaced; one comes loose and is reseated ----------
export const LIGHTS = {
  ports: 4,
  events: [{ port: 2, fail: 3, fix: 8, state: 'red', fixWith: "換一條乙太網路線" }, { port: 3, fail: 11, fix: 16, state: 'off', fixWith: "重新插緊網路線" }],
  flashHz: 2,
};
export const ledAt = (port, t) => {
  const e = LIGHTS.events.find(x => x.port === port && t >= x.fail && t < x.fix);
  if (e) return e.state;
  return port === 1 ? 'flash' : 'steady';
};
export const LED_MEANS = { steady: "正常運作", flash: "正常運作(資料傳輸中)", red: "硬體問題或連線故障", off: "連接埠或網路線故障,或已拔掉" };

// ---------- 2.1 ping 8.8.8.8: far from the access point, then wired (hypothetical times) ----------
export const PING = {
  host: '8.8.8.8', slow: 100, lossOk: 2, ttl: 117, bytes: 32,
  runs: [{ how: "Wi-Fi,離存取點隔兩個房間", ms: [150, 210, null, 177] }, { how: "有線,透過乙太網路", ms: [12, 11, 13, 12] }],
  t0: 0.6, gap: 2.5, scale: 1 / 100,   // the figure: an echo every 2.5 s; 100 ms of round trip drawn as 1 s
};
export const pingStats = ms => {
  const got = ms.filter(x => x !== null), lost = ms.length - got.length;
  return { sent: ms.length, received: got.length, lost, loss: Math.round(100 * lost / ms.length), min: Math.min(...got), max: Math.max(...got), avg: Math.round(got.reduce((a, b) => a + b, 0) / got.length) };
};
export const PING_STATS = PING.runs.map(r => pingStats(r.ms));
export const replyLine = (ms, host = PING.host) => ms === null ? "Request timed out." : `Reply from ${host}: bytes=${PING.bytes} time=${ms}ms TTL=${PING.ttl}`;
// the run on screen, the echoes sent so far and the replies back
export const pingAt = t => {
  const r = t < RUN.ping / 2 ? 0 : 1, w = t - r * RUN.ping / 2, ms = PING.runs[r].ms;
  const echoes = ms.map((m, k) => { const s = PING.t0 + k * PING.gap, trip = m === null ? 2.2 : m * PING.scale; return { k, s, trip, lost: m === null, u: (w - s) / trip }; });
  const shown = echoes.filter(e => e.u >= 1 || (e.lost && w >= e.s + 2.2)).length;
  return { r, w, echoes, shown, done: w >= PING.t0 + ms.length * PING.gap };
};

// ---------- 2.1 ipconfig: an APIPA address, released and renewed from DHCP (hypothetical addresses) ----------
export const IPC = {
  apipa: '169.254.87.12', apipaMask: '255.255.0.0',
  ip: '192.168.1.23', mask: '255.255.255.0', gw: '192.168.1.1',
  steps: [0, 5, 7.5, 12, 16.5],   // ipconfig, /release, /renew (the DHCP exchange), ipconfig again, ping to verify
};
export const ipcAt = t => { const k = IPC.steps.filter(x => t >= x).length - 1; return { k, w: t - IPC.steps[k], dhcp: k === 2 ? ss(0.4, 3.6, t - IPC.steps[2]) : k > 2 ? 1 : 0, fade: gb(t / RUN.ipcfg, 0, 0.02, 0.97, 1) }; };

// ---------- 2.2.A MAC addresses and hexadecimal (the framework's example address) ----------
export const MAC = '6F:72:69:6F:6E:2A';
export const MAC_BYTES = MAC.split(':');
export const MAC_FORMATS = [MAC_BYTES.join(''), MAC_BYTES.join(':'), MAC_BYTES.join('-')];
export const MAC_BITS = MAC_BYTES.length * 8, HEX_DIGITS = MAC_BYTES.length * 2;
export const hex = n => n.toString(16).toUpperCase();
export const HEX = { n: 79 };
// decimal → hexadecimal by repeated division (the framework's method): [quotient, remainder] at each step
export const divSteps = n => { const out = []; do { out.push([n, Math.floor(n / 16), n % 16]); n = Math.floor(n / 16); } while (n > 0); return out; };
export const HEX_STEPS = divSteps(HEX.n), HEX_OUT = HEX_STEPS.map(([, , r]) => hex(r)).reverse().join('');
export const macAt = t => { const per = RUN.mac / MAC_BYTES.length, k = Math.min(MAC_BYTES.length - 1, Math.floor(t / per)); return { k, w: (t - k * per) / per, fmt: Math.min(2, Math.floor(t / (RUN.mac / 3))) }; };

// ---------- 2.2.A.5 the CAM table (the framework's example) ----------
export const CAM = [['A', '6D:6F:72:69:61:68', 1], ['B', '4F:72:69:6F:6E:2A', 2], ['C', '70:6F:6C:61:72:24', 3]];
export const CAM_SENDS = [['A', 'B'], ['C', 'A']];
export const camAt = t => { const per = RUN.cam / CAM_SENDS.length, k = Math.floor(t / per), w = (t - k * per) / per; return { k, from: CAM_SENDS[k][0], to: CAM_SENDS[k][1], inn: ss(0.12, 0.45, w), out: ss(0.5, 0.82, w), fade: gb(w, 0.04, 0.1, 0.9, 0.97) }; };

// ---------- 2.2.B IPv4: 32 bits, four octets (the framework's example) ----------
export const IPV4_BITS = '10001110.11111010.10111111.01001110';
export const IPV4 = dotted(IPV4_BITS);
export const PLACE = [128, 64, 32, 16, 8, 4, 2, 1];
export const ipv4At = t => { const per = RUN.ipv4 / 4, k = Math.min(3, Math.floor(t / per)), w = (t - k * per) / per; return { k, w, sum: ss(0.55, 0.75, w) }; };

// ---------- 2.2.B classes and subnet masks: one address of each class (hypothetical) ----------
export const MASKED = [['10.20.30.40', '255.0.0.0'], ['172.16.5.9', '255.255.0.0'], ['192.168.1.23', '255.255.255.0']];
export const maskAt = t => { const per = RUN.mask / MASKED.length, k = Math.min(2, Math.floor(t / per)), w = (t - k * per) / per; return { k, w, split: ss(0.2, 0.45, w), fade: gb(w, 0, 0.06, 0.94, 1) }; };

// ---------- 2.2.C kinds of address: out to the internet, in to a private address, and to itself ----------
export const KINDS = { lan: '192.168.1.23', pub: '203.0.113.7', web: '198.51.100.20', stray: '192.168.1.23' };
export const kindsAt = t => { const per = RUN.kinds / 3, k = Math.min(2, Math.floor(t / per)), w = (t - k * per) / per; return { k, w, go: ss(0.1, 0.7, w), fade: gb(w, 0.02, 0.08, 0.9, 0.98) }; };

// ---------- 2.2.B.6 ARP: who has 192.168.1.40? (hypothetical addresses) ----------
export const ARP = { from: ["筆電", '192.168.1.23', '8C:85:90:1D:6A:F2'], hosts: [["印表機", '192.168.1.40', '00:80:77:5A:21:C3'], ["桌上型電腦", '192.168.1.10', '00:1A:2B:3C:4D:5E'], ['NAS', '192.168.1.50', '00:11:32:9B:0E:44']] };
ARP.target = ARP.hosts[0];
export const arpAt = t => { const u = t / RUN.arp; return { req: ss(0.06, 0.4, u), rep: ss(0.48, 0.78, u), known: u > 0.8, fade: gb(u, 0, 0.03, 0.95, 1) }; };

// ---------- 2.3.A endpoints by what they are good for ----------
export const ENDPOINTS = [
  { group: 'computers', kinds: [['desktop', "Desktop"], ['laptop', "筆電"], ['server', "伺服器"]], ideal: "互動性、多工、處理能力" },
  { group: "IoT 裝置", kinds: [['thermostat', "恆溫器"], ['tv', "智慧電視"], ['camera', "監視攝影機"], ['watch', "健身追蹤器"]], ideal: "自動化、監控、串流、遠端控制" },
  { group: "行動裝置", kinds: [['phone', "智慧型手機"], ['tablet', "石板"], ['handheld', "掌上型遊戲機"]], ideal: "行動中的通訊與快速輸入資料" },
  { group: 'specialized', kinds: [['printer', "印表機"], ['voip', "VoIP 電話"], ['pos', "POS 終端機"]], ideal: "文件、語音通話、交易" },
];
export const epAt = t => { const per = RUN.endpoints / ENDPOINTS.length, k = Math.floor(t / per); return { k, w: (t - k * per) / per }; };

// ---------- 2.3.B transmission media (the framework's figures) ----------
export const MEDIA = [
  { id: 'utp', name: "雙絞線(UTP)", cost: 'affordable', install: 'easy', speed: "最高 10 Gbps,最長 100 m", emi: "足以應付大多數標準的安裝", noise: 1 },
  { id: 'stp', name: "雙絞線(STP)", cost: 'affordable', install: 'easy', speed: "最高 10 Gbps,最長 100 m", emi: "有遮蔽:適用於高電磁干擾的地方", noise: 0.3 },
  { id: 'coax', name: "同軸電纜", cost: 'moderate', install: "比雙絞線更硬、更難彎折", speed: "最高 1 Gbps;超過 450 m 損耗明顯", emi: "遮蔽效果比雙絞線更好", noise: 0.15 },
  { id: 'fiber', name: "光纖", cost: "最昂貴", install: "易碎,需要特殊工具", speed: "1–100 Gbps,最長 100 km", emi: "不受影響:傳的是光,不是電脈衝", noise: 0 },
  { id: 'wifi', name: "無線(Wi-Fi)", cost: 'affordable', install: "簡單,不需要網路線", speed: "500 Mbps–1 Gbps,視訊號而定", emi: "最容易受影響:牆壁、裝置、壅塞", noise: 1.3 },
];
export const MEDIA_GBPS = { utp: 10, coax: 1, fiberLo: 1, fiberHi: 100, wifiLo: 0.5, wifiHi: 1, utpM: 100, coaxM: 450, fiberKm: 100 };
export const PULSE = { every: 2, v: 5 };   // a pulse sets off down each medium every 2 s; 2 divides the 12 s loop

// ---------- 2.3.C dynamic and static addressing: a DHCP pool and three static devices (hypothetical) ----------
export const POOL = { net: '192.168.1', first: 100, last: 199 };
POOL.size = POOL.last - POOL.first + 1;
export const STATIC = [["印表機", '192.168.1.20'], ["監視攝影機", '192.168.1.30'], ['NAS', '192.168.1.50']];
// who joins and leaves the network, and when (s): [device, join, leave]
export const VISITS = [["筆電", 1, 11], ["手機", 4, 17], ["訪客平板", 7, 19], ["訪客手機", 13, 22]];
// the leases at time t, simulated: each device that joins takes the lowest free address in the pool; leaving frees it
export const leasesAt = t => {
  const ev = VISITS.flatMap(([d, a, b]) => [[a, 'join', d], [b, 'leave', d]]).sort((x, y) => x[0] - y[0] || (x[1] === 'leave' ? -1 : 1));
  const held = new Map();
  for (const [at, what, d] of ev) {
    if (at > t) break;
    if (what === 'leave') held.delete(d);
    else { let n = POOL.first; const used = new Set(held.values()); while (used.has(n)) n++; held.set(d, n); }
  }
  return held;
};

// ---------- 2.4.A an AI's SOHO suggestion, checked (hypothetical prices) ----------
export const AI = {
  prompt: { users: 4, devices: "4 台筆電、1 台印表機、2 支手機", use: "電子郵件、視訊通話、雲端檔案", budget: 400 },
  suggested: [["可管理的核心交換器,48 個連接埠", 1200], ["天花板存取點 × 3", 450], ["硬體防火牆設備", 600], ["機架式伺服器", 1500]],
  fit: [["無線閘道器", 180], ["8 埠交換器", 30]],
  badNet: '172.32.0.0',          // the suggestion's addressing: not a private range
  criteria: ['performance', "容易設定", "無線涵蓋範圍", 'cost-effectiveness'],
  verdict: [[true, true], [false, true], [true, true], [false, true]],   // [suggested, fit] meets the need?
};
AI.costS = AI.suggested.reduce((s, [, c]) => s + c, 0); AI.costF = AI.fit.reduce((s, [, c]) => s + c, 0);
export const aiAt = t => { const u = t / RUN.ai; return { k: Math.min(AI.criteria.length, Math.floor(ss(0.1, 0.8, u) * (AI.criteria.length + 0.001))), fade: gb(u, 0, 0.03, 0.96, 1) }; };

// ---------- 2.4.B a media server on the NAS (hypothetical) ----------
export const SERVER = {
  host: 'NAS', ip: '192.168.1.50', name: "media-nas", folders: ["電影", "音樂", "賽局", "Documents"],
  steps: ["選擇一台主機裝置", "啟用檔案共用軟體", "把檔案存放在共用資料夾", "給它靜態 IP 或主機名稱", "從另一台裝置驗證"],
  clients: [["智慧電視", "電影"], ["筆電", "Documents"], ["遊戲主機", "賽局"]],
};
export const serverAt = t => { const u = t / RUN.server, k = Math.min(SERVER.steps.length, Math.floor(ss(0.03, 0.62, u) * SERVER.steps.length + 0.0001)); return { k, flow: u > 0.66 && u < 0.97 ? (u - 0.66) / 0.31 : -1, fade: gb(u, 0, 0.02, 0.97, 1) }; };

// ---------- 2.5 lateral movement through an insecure IoT device; 2.5.B the controls that stop it ----------
export const LATERAL = { hops: ["網際網路層", "智慧攝影機", "筆電", 'NAS'], weak: "預設密碼 admin/admin", iot: ["智慧攝影機", "恆溫器"], main: ["筆電", 'NAS'], guest: ["訪客手機"] };
export const latAt = t => { const u = t / RUN.lateral; return { d: ss(0.08, 0.78, u) * (LATERAL.hops.length - 1), fade: gb(u, 0, 0.03, 0.94, 1) }; };

// ---------- 2.6.A firewall rules, checked top to bottom: the first match decides (hypothetical) ----------
export const RULES = [
  ['allow', 'out', 'TCP', 443, "瀏覽網頁(HTTPS)"],
  ['allow', 'out', 'UDP', 53, "名稱查詢(DNS)"],
  ['deny', 'in', 'TCP', 3389, "從外部進行遠端桌面"],
  ['deny', 'any', 'any', 'any', "其他所有流量"],
];
const hit = (r, p) => (r[1] === 'any' || r[1] === p[0]) && (r[2] === 'any' || r[2] === p[1]) && (r[3] === 'any' || r[3] === p[2]);
export const ruleFor = p => RULES.findIndex(r => hit(r, p));
// [direction, protocol, port]
export const FW_PACKETS = [['out', 'TCP', 443], ['in', 'TCP', 3389], ['out', 'UDP', 53], ['out', 'TCP', 23], ['in', 'TCP', 80]];
export const fwAt = t => { const per = RUN.firewall / FW_PACKETS.length, k = Math.floor(t / per), w = (t - k * per) / per; return { k, w, p: FW_PACKETS[k], rule: ruleFor(FW_PACKETS[k]), go: ss(0.08, 0.45, w), on: ss(0.5, 0.86, w), fade: gb(w, 0.02, 0.08, 0.92, 0.99) }; };

// ---------- 2.6.B grouping devices into zones: by role, by risk, by performance ----------
export const ZDEV = ["相機", "門鈴攝影機", "遊戲主機", "媒體伺服器", "智慧電視", "筆電", "石板", "手機", "辦公室電腦", "辦公室伺服器", "恆溫器", "智慧音箱", "訪客手機"];
export const GROUPINGS = [
  { by: 'role', zones: [["監視攝影機", ["相機", "門鈴攝影機"]], ["影音裝置", ["遊戲主機", "媒體伺服器", "智慧電視"]], ["家人的裝置", ["筆電", "石板", "手機"]]] },
  { by: "風險等級", zones: [["高安全性", ["辦公室電腦", "辦公室伺服器"]], ["IoT:往往有弱點", ["恆溫器", "智慧音箱", "智慧電視", "相機", "門鈴攝影機"]], ['guest', ["訪客手機"]]] },
  { by: "效能需求", zones: [["線上遊玩", ["遊戲主機", "筆電"]], ['streaming', ["媒體伺服器", "智慧電視"]], ["遠端影片剪輯", ["辦公室電腦"]]] },
];
// the zone a device is in under grouping g (3: everything else)
export const zoneOf = (g, d) => { const i = GROUPINGS[g].zones.findIndex(([, ds]) => ds.includes(d)); return i < 0 ? 3 : i; };
export const zonesAt = t => { const per = RUN.zones / GROUPINGS.length, k = Math.floor(t / per), w = (t - k * per) / per; return { k, prev: (k + GROUPINGS.length - 1) % GROUPINGS.length, move: ss(0, 0.25, w) }; };
