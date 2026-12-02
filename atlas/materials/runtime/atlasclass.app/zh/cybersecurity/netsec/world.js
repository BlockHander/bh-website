// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Networks stand on the
// table: paper devices (laptops, servers, routers, switches, access points) joined by ink links, firewalls as walls,
// frames and packets as small blocks moving along the links, tables (ARP, MAC, DNS, ACL, logs) as boards of mono text.
// Color code: red is the subject of the idea: the attack and the attacker's packets, the poisoned row, the matching
// rule, the leaking signal, the indicator in the log. Blue is the second quantity: the defense (firewalls, tunnels,
// segments, baselines) and the legitimate traffic. Grey is a packet that was dropped or an attack that was missed.
// Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, dot, rod, setRod, V } from '../kit.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { net: 0, arp: 40, flood: 80, dns: 120, smurf: 160, wifi: 200, risk: 240, vpn: 280, seg: 320, fw: 360, acl: 400, order: 440, ids: 480, ai: 520, sig: 560, log: 600 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const R = s => `<span class="r">${s}</span>`, B = s => `<span class="b">${s}</span>`;
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const RED = () => shadeMat('red'), BLUE = () => shadeMat('blue'), PAPER = () => shadeMat('paper'), GREY = () => shadeMat('dark');
const LIFT = 0.14;                                       // links run just above the table; packets ride higher
const PH = 0.5;                                          // packet height
const moved = m => { m.userData.home = null; return m; };

// a device standing on the table at pos (its foot): laptop, server, router, switch, wap (access point), sensor, firewall
function device(parent, kind, pos, name, pal = 'paper', s = 1) {
  const g = new THREE.Group(); g.position.copy(pos); g.scale.setScalar(s); parent.add(g);
  const P = (geo, o) => part(g, geo, { pal, tone: 'mid', name, ...o });
  if (kind === 'laptop') { P(box(1.1, 0.07, 0.72, 0.02), { pos: [0, 0.035, 0.12] }); P(box(1.1, 0.74, 0.05, 0.02), { pos: [0, 0.4, -0.26], rot: [-0.2, 0, 0] }); }
  else if (kind === 'server') { P(box(0.8, 1.4, 0.72, 0.03), { pos: [0, 0.7, 0] }); for (let i = 0; i < 3; i++) P(box(0.56, 0.05, 0.02, 0.01), { pal: 'dark', pos: [0, 0.38 + 0.32 * i, 0.37] }); }
  else if (kind === 'switch') { P(box(2.2, 0.32, 0.8, 0.04), { pos: [0, 0.16, 0] }); for (let i = 0; i < 4; i++) P(box(0.22, 0.12, 0.02, 0.01), { pal: 'dark', pos: [-0.75 + 0.5 * i, 0.18, 0.41] }); }
  else if (kind === 'wap') { P(box(0.8, 0.2, 0.6, 0.05), { pos: [0, 0.1, 0] }); [-0.28, 0.28].forEach(x => P(cyl(0.03, 0.6, 8), { pal: 'ink', pos: [x, 0.5, -0.2] })); }
  else if (kind === 'sensor') { P(box(0.7, 0.5, 0.5, 0.05), { pos: [0, 0.25, 0] }); P(cyl(0.03, 0.4, 8), { pal: 'ink', pos: [0, 0.7, 0] }); }
  else if (kind === 'firewall') { P(box(0.34, 1.7, 2.6, 0.03), { pos: [0, 0.85, 0] }); for (let i = 1; i < 4; i++) P(box(0.36, 0.04, 2.62, 0.01), { pal: 'dark', tone: 'lo', pos: [0, 0.425 * i, 0] }); }
  else { P(cyl(0.4, 0.26, 32), { pos: [0, 0.13, 0] }); P(cyl(0.025, 0.42, 8), { pos: [-0.2, 0.46, -0.16] }); P(cyl(0.025, 0.42, 8), { pos: [0.2, 0.46, -0.16] }); }
  return g;
}
// recolor every solid of a device (an infected computer, a shut port)
const paint = (g, mat) => g.traverse(o => { if (o.isMesh) o.material = mat; });
// a link: an ink rod just above the table between two foot points
const link = (parent, a, b, name = "联系", pal = 'dark') => { const m = rod(parent, { r: 0.045, pal, tone: 'mid', name }); setRod(m, a.clone().setY(LIFT), b.clone().setY(LIFT)); return m; };
// a packet: a small block that update() moves
function packet(parent, name, pal = 'red', [w, h, d] = [0.5, 0.34, 0.3]) { const m = moved(part(parent, box(w, h, d, 0.04), { pal, tone: 'hi', name })); m.visible = false; return m; }
// a point a fraction u of the way along a polyline
const polyLen = pts => pts.slice(1).reduce((s, p, i) => s + p.distanceTo(pts[i]), 0);
function along(pts, u, out = V()) {
  let d = Math.min(Math.max(u, 0), 1) * polyLen(pts);
  for (let i = 0; i < pts.length - 1; i++) { const l = pts[i].distanceTo(pts[i + 1]); if (d <= l || i === pts.length - 2) return out.lerpVectors(pts[i], pts[i + 1], l ? Math.min(d / l, 1) : 0); d -= l; }
  return out.copy(pts[0]);
}
const up = (p, h = PH) => p.clone().setY(h);
const scaleIn = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };
// a standing board for text, its face toward the camera (+z), centred at c
const board = (parent, c, w, h, name) => part(parent, box(w, h, 0.08, 0.03), { pal: 'board', tone: 'lo', name, pos: c.toArray() });
// mono text lines down a board from (x, y): html(i) gives line i (null leaves it out)
const rows = (n, x, y, z, lh, html) => Array.from({ length: n }, (_, i) => ({ cls: 'code', html: '', at: () => (html(i) === null ? null : V(x, y - i * lh, z + 0.08)), text: () => html(i) ?? '' }));
// a flat zone on the table (a network segment), translucent
const pad = (parent, c, w, d, pal, name, opacity = 0.22) => part(parent, box(w, 0.04, d, 0.02), { pal, tone: 'faint', name, pos: [c.x, 0.02, c.z], mat: shadeMat(pal, { opacity }) });
// a solid with its own fading material
function fader(parent, geo, pal, name, opts = {}) {
  const mat = shadeMat(pal, { opacity: 0.999 });
  const m = moved(part(parent, geo, { pal, name, mat, ...opts }));
  m.fade = a => { mat.uniforms.uOpacity.value = a; m.visible = a > 0.02; };
  return m;
}
const ring = () => new THREE.TorusGeometry(1, 0.035, 6, 72).rotateX(Math.PI / 2);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 3.4: the internet, Firewall A, a screened subnet, Firewall B, the LAN ----------
  {
    const ox = ST.net, N = M.NET;
    const ig = asm('inet', root, { title: "互联网", sub: "公共且不受信任：顾客和攻击者都在其中" });
    const at = { customer: V(ox - 8.4, 0, -1.8), attacker: V(ox - 8.4, 0, 2.2), web: V(ox - 0.6, 0, 0.6), sw: V(ox + 5.4, 0, 0), file: V(ox + 8.2, 0, -1.8), pc1: V(ox + 8.2, 0, 1.4), pc2: V(ox + 5.4, 0, 2.8) };
    const fa = V(ox - 3.6, 0, 0), fb = V(ox + 2.6, 0, 0);
    device(ig, 'laptop', at.customer, `顾客 ${N.customer}`); device(ig, 'laptop', at.attacker, `攻击者 ${N.attacker}`, 'red');
    pad(ig, V(ox - 7.6, 0, 0.2), 4.4, 7.4, 'base', "互联网", 0.6);
    const ag = asm('fwA', root, { title: "防火墙 A", sub: "位于边缘：只有发往 Web 服务器的 HTTPS 能进入" });
    device(ag, 'firewall', fa, "防火墙 A", 'blue');
    const dg = asm('dmz', root, { title: "屏蔽子网（DMZ）", sub: "面向公众的服务器，较低的安全区域" });
    pad(dg, V(ox - 0.5, 0, 0.2), 5.0, 7.4, 'blue', "屏蔽子网");
    device(dg, 'server', at.web, `网络服务器 ${N.web}`);
    const bg = asm('fwB', root, { title: "防火墙 B", sub: "更严格：LAN 之外的任何东西都进不来" });
    device(bg, 'firewall', fb, "防火墙 B", 'blue');
    const lg = asm('lan', root, { title: "内部 LAN", sub: "私有：员工计算机和文件服务器" });
    pad(lg, V(ox + 6.6, 0, 0.2), 6.4, 7.4, 'base', "内部局域网", 0.6);
    device(lg, 'switch', at.sw, "开关"); device(lg, 'server', at.file, `文件服务器 ${N.file}`); device(lg, 'laptop', at.pc1, "员工的计算机"); device(lg, 'laptop', at.pc2, "员工的计算机");
    [at.file, at.pc1, at.pc2].forEach(p => link(lg, at.sw, p)); link(lg, fb, at.sw); link(dg, fa, at.web); link(dg, at.web, fb); link(ig, at.customer, fa); link(ig, at.attacker, fa);
    const pg = asm('netpk', root, { title: "流量", sub: "每个数据包都在它遇到的每道防火墙处接受检查" });
    const pk = packet(pg, "数据包", 'blue');
    // every route: start, the firewalls on the way, the destination
    const routes = M.NET_PK.map(k => k.from === 'web' ? [up(at.web), up(fb), up(at.sw), up(at.file)] : [up(at[k.from]), up(fa), ...(k.to === 'web' ? [up(at.web)] : [up(fb), up(at.sw), up(at.file)])]);
    // how far along its route each packet gets: denied ones stop at the firewall that decides
    const stopAt = routes.map((r, i) => M.NET_PK[i].verdict === 'ALLOW' ? 1 : polyLen(r.slice(0, 2)) / polyLen(r));
    let st = M.netAt(0);
    labels.push(mark("互联网", () => V(ox - 9.6, 0, 4.6), 'board'), mark("屏蔽子网（DMZ）", () => V(ox - 2.8, 0, 4.6), 'board'), mark("内部局域网", () => V(ox + 4.2, 0, 4.6), 'board'),
      mark("防火墙 A", () => fa.clone().add(V(0, 2.6, 0)), "vec blue"), mark("防火墙 B", () => fb.clone().add(V(0, 2.6, 0)), "vec blue"),
      mark(`customer ${N.customer}`, () => at.customer.clone().add(V(0, 1.3, 0)), 'val'), mark(`adversary ${N.attacker}`, () => at.attacker.clone().add(V(0, 1.3, 0)), "val red"),
      mark(`网络服务器 ${N.web}`, () => at.web.clone().add(V(0, -0.3, 1.6)), 'val'), mark(`文件服务器 ${N.file}`, () => at.file.clone().add(V(0, 1.9, 0)), 'val'),
      live(() => pk.visible ? pk.position.clone().add(V(0, 0.6, 0)) : null, () => M.pkText(M.NET_PK[st.k].p), 'val'),
      live(() => st.go >= stopAt[st.k] && M.NET_PK[st.k].verdict === 'DENY' ? (M.NET_PK[st.k].fw === 'A' ? fa : fb).clone().add(V(0, 3.7, 0)) : null, () => `拒绝：规则 ${M.NET_PK[st.k].rule + 1}`, "vec red"));
    ups.push(s => {
      st = M.netAt(M.T(s, 'net'));
      const K = M.NET_PK[st.k], u = Math.min(st.go, stopAt[st.k]);
      along(routes[st.k], u, pk.position);
      if (st.go > stopAt[st.k] && K.verdict === 'DENY') pk.position.y -= Math.min(0.4, (st.go - stopAt[st.k]) * 2);
      pk.material = K.verdict === 'ALLOW' ? BLUE() : st.go >= stopAt[st.k] ? GREY() : RED();
      scaleIn(pk, st.fade);
    });
  }

  // ---------- 3.1 ARP poisoning: forged replies rewrite the gateway's table; frames detour through the attacker ----------
  {
    const ox = ST.arp, A = M.ARP;
    const G = V(ox - 5.5, 0, -1.4), S = V(ox, 0, -1.4), Tg = V(ox + 5.5, 0, -1.4), Ad = V(ox, 0, 2.7);
    const gg = asm('gateway', root, { title: "默认网关", sub: "它的 ARP 表把 IP 地址与 MAC 地址配对" });
    device(gg, 'router', G, `默认网关 ${A.gw.ip}`, 'paper', 1.4);
    const tb = V(ox - 1.6, 3.4, -3.8);
    board(gg, tb, 7.2, 2.0, "ARP 表");
    const lg = asm('arplan', root, { title: "局域网", sub: "一台交换机，连接着网关、一台笔记本电脑和另一台设备" });
    device(lg, 'switch', S, "开关"); device(lg, 'laptop', Tg, `笔记本电脑 ${A.target.ip}`, 'paper', 1.4);
    link(lg, G, S); link(lg, S, Tg); link(lg, S, Ad);
    const ag = asm('arpattacker', root, { title: "攻击者", sub: "位于同一个 LAN 上，发送伪造的 ARP 回复" });
    device(ag, 'laptop', Ad, `攻击者 ${A.attacker.ip}`, 'red', 1.4);
    const fg = asm('arpframes', root, { title: "发往笔记本电脑的数据帧", sub: "发往表中所指的那个 MAC" });
    const frames = M.ARP_FRAMES.map((_, i) => packet(fg, `发往 ${A.target.ip} 的数据帧 ${i + 1}`, 'blue'));
    const forged = Array.from({ length: A.forged }, (_, i) => packet(ag, `伪造的 ARP 回复 ${i + 1}`, 'red', [0.36, 0.26, 0.26]));
    const real = packet(lg, "笔记本电脑自己的 ARP 回复", 'blue', [0.36, 0.26, 0.26]);
    const copies = M.ARP_FRAMES.map((_, i) => packet(ag, `数据帧 ${i + 1} 的副本`, 'red', [0.3, 0.12, 0.24]));
    const normal = [up(G), up(S), up(Tg)], detour = [up(G), up(S), up(Ad), up(S), up(Tg)], toG = [up(Ad), up(S), up(G)], back = [up(Tg), up(S), up(G)];
    let t = 0;
    const line = (ip, mac) => `${ip.padEnd(15)} ${mac}`;
    labels.push(mark("网关的 ARP 表", () => V(tb.x - 3.4, tb.y + 1.35, tb.z), 'board'),
      ...rows(4, tb.x - 3.3, tb.y + 0.6, tb.z, 0.42, i => {
        const p = M.arpAt(t).poisoned;
        return [`${'IP address'.padEnd(15)} 的 MAC 地址`, line(A.gw.ip, A.gw.mac), p ? R(line(A.target.ip, A.attacker.mac)) : line(A.target.ip, A.target.mac), p ? R(line(A.attacker.ip, A.attacker.mac)) : line(A.attacker.ip, A.attacker.mac)][i];
      }),
      live(() => M.arpAt(t).poisoned ? V(tb.x - 3.3, tb.y - 1.4, tb.z) : null, () => "两个 IP，一个 MAC", "vec red"),
      mark(`gateway ${A.gw.ip}`, () => G.clone().add(V(0, -0.4, 1.1)), 'val'), mark(`laptop ${A.target.ip}`, () => Tg.clone().add(V(0, -0.4, 1.1)), 'val'),
      mark(`adversary ${A.attacker.ip}`, () => Ad.clone().add(V(0, -0.4, 1.2)), "val red"),
      live(() => forged.some(m => m.visible) ? V(ox - 2.7, 1.4, 1.2) : null, () => `“${A.target.ip} is-at ${A.attacker.mac}”`, "val red"),
      live(() => real.visible ? V(ox + 2.7, 1.4, -0.4) : null, () => `“${A.target.ip} is-at ${A.target.mac}”`, 'val blue'),
      live(() => M.arpCopied(t) ? Ad.clone().add(V(0, -0.4, 2.2)) : null, () => `保留的副本：${M.arpCopied(t)} 份`, "val red"));
    ups.push(s => {
      t = M.T(s, 'arp');
      const st = M.arpAt(t), end = t > M.RUN.arp - 0.4;
      M.ARP_FRAMES.forEach((s0, i) => {
        const poisoned = M.arpAt(s0).poisoned, dur = M.ARP_FR.trip * (poisoned ? 2 : 1), p = (t - s0) / dur, m = frames[i];
        m.visible = p >= 0 && p <= 1 && !end;
        if (m.visible) along(poisoned ? detour : normal, p, m.position);
        m.material = poisoned && p > 0.5 ? RED() : BLUE();
        const c = copies[i], k = M.ARP_FRAMES.filter((x, j) => j < i && M.arpAt(x).poisoned).length;
        c.visible = poisoned && p >= 0.5 && !end; c.position.copy(Ad).add(V(1.3, 0.1 + k * 0.14, 0.2));
      });
      forged.forEach((m, i) => { const p = st.forge * A.forged - i; m.visible = p >= 0 && p <= 1; if (m.visible) along(toG, p, m.position); });
      real.visible = st.restore >= 0 && st.restore <= 1; if (real.visible) along(back, st.restore, real.position);
    });
  }

  // ---------- 3.1 MAC flooding, and 3.3 port security: a switch's table filled with fake addresses ----------
  {
    const ox = ST.flood, F = M.FLOOD, S = V(ox, 0, 0), run = M.RUN.flood;
    const sg = asm('switch', root, { title: "交换机", sub: `此图中它的 MAC 表容纳 ${F.cap} 个地址` });
    device(sg, 'switch', S, "开关", 'paper', 1.3);
    const port = i => S.clone().add(V(1.3 * (-0.75 + 0.5 * (i - 1)), 0, 0.55));
    const tb = V(ox, 3.3, -3.4), lh = 0.44;
    board(sg, tb, 6.2, 5.0, "MAC 地址表");
    const dg = asm('floodpcs', root, { title: "设备", sub: "各占一个交换机端口" });
    const pcs = [V(ox - 5.6, 0, 1.6), V(ox - 2.6, 0, 3.8), V(ox + 5.6, 0, 1.6)];
    pcs.forEach((p, i) => { device(dg, 'laptop', p, `${F.legit[i][0]}（端口 ${i + 1}）`, 'paper', 1.3); link(dg, port(i + 1), p); });
    const ag = asm('flooder', root, { title: "攻击者", sub: `在端口 ${F.port} 上，用编造的地址发送数据帧` });
    const Ad = V(ox + 2.8, 0, 4.0);
    device(ag, 'laptop', Ad, `攻击者（端口 ${F.port}）`, 'red', 1.3);
    link(ag, port(F.port), Ad);
    const fakes = M.FAKE_MACS.map(m => packet(ag, `来自假地址 ${m} 的数据帧`, 'red', [0.32, 0.22, 0.22]));
    const lock = packet(ag, "端口安全：端口已关闭", 'blue', [0.5, 0.5, 0.3]);
    const fr = asm('floodframe', root, { title: "一个从 PC 1 发往 PC 3 的数据帧", sub: "发往一个端口，或从每个端口发出" });
    const outs = ["发往 PC 3 的数据帧", "副本被泛洪到 PC 2", "副本被泛洪到攻击者"].map((nm, i) => packet(fr, nm, i === 2 ? 'red' : 'blue'));
    const dests = [pcs[2], pcs[1], Ad];
    let t = 0, ps = false, tab = M.macTable(0, false);
    labels.push(mark("MAC 地址表", () => V(tb.x - 2.8, tb.y + 2.85, tb.z), 'board'),
      mark("端口  MAC 地址", () => V(tb.x - 2.6, tb.y + 2.1, tb.z + 0.08), 'code'),
      ...rows(F.cap, tb.x - 2.6, tb.y + 2.1 - lh, tb.z, lh, i => { const r = tab.rows[i]; if (!r) return null; const l = `${String(r.port).padEnd(5)} ${r.mac}`; return r.fake ? R(l) : l; }),
      live(() => tab.full ? V(tb.x - 2.6, tb.y - 2.0, tb.z + 0.1) : null, () => R("表已满：PC 3 被遗忘"), 'code'),
      live(() => tab.shut ? V(tb.x - 2.6, tb.y - 2.0, tb.z + 0.1) : null, () => B(`端口 ${F.port} 已关闭：最多 ${F.maxPerPort} 个地址`), 'code'),
      ...pcs.map((p, i) => mark(`${F.legit[i][0]} · 端口 ${i + 1}`, () => p.clone().add(V(0, -0.3, 1.2)), 'val')),
      mark(`攻击者 · 端口 ${F.port}`, () => Ad.clone().add(V(0, -0.3, 1.2)), "val red"),
      live(() => fakes.some(m => m.visible) ? Ad.clone().add(V(2.4, 1.0, 0)) : null, () => `已发送的假帧：${tab.sent}`, "val red"));
    ups.push((s, look) => {
      t = M.T(s, 'flood'); ps = (look.ps || 0) > 0.5; tab = M.macTable(t, ps);
      const end = t / run > 0.9;
      fakes.forEach((m, i) => {
        const p = (t - (F.start * run + i * F.every)) / 0.6, blocked = ps && i >= F.maxPerPort;
        m.visible = p >= 0 && p <= 1 && !end;
        if (!m.visible) return;
        along([up(Ad), up(port(F.port))], Math.min(p * 1.4, 1), m.position);
        if (!blocked && p > 0.72) m.position.lerp(up(S, 0.6), (p - 0.72) / 0.28);
        m.material = blocked && p > 0.7 ? GREY() : RED();
      });
      lock.visible = tab.shut && !end; lock.position.copy(up(port(F.port), 0.5));
      const w = (t / run - M.FLOOD_FRAME.at) / M.FLOOD_FRAME.trip, known = M.pc3Known(t, ps);
      outs.forEach((m, i) => {
        m.visible = w >= 0 && w <= 1 && (i === 0 || !known);
        if (m.visible) along([up(pcs[0]), up(port(1)), up(S, 0.6), up(dests[i])], w, m.position);
      });
    });
  }

  // ---------- 3.1 DNS poisoning: a planted record sends the browser to a look-alike site ----------
  {
    const ox = ST.dns, D = M.DNS;
    const L = V(ox - 8, 0, 0.8), Rv = V(ox - 1.5, 0, -1.6), W = V(ox + 7, 0, -2.6), Fk = V(ox + 7, 0, 3), A = V(ox - 1.5, 0, 3.8);
    const lg = asm('browser', root, { title: "用户的计算机", sub: `询问 ${D.name} 在哪里，然后访问它` });
    device(lg, 'laptop', L, "用户的笔记本电脑", 'paper', 1.4);
    const rg = asm('resolver', root, { title: "DNS 服务器", sub: "根据其缓存的记录作答" });
    device(rg, 'server', Rv, "DNS 服务器", 'paper', 1.2);
    const tb = V(ox - 1.5, 3.8, -3.4);
    board(rg, tb, 7.4, 1.4, "缓存的 DNS 记录");
    const wg = asm('realsite', root, { title: `真实的 ${D.name}`, sub: `${D.real}，银行自己的服务器` });
    device(wg, 'server', W, `真实站点 ${D.real}`, 'blue', 1.2);
    const fg = asm('fakesite', root, { title: "外观相似的站点", sub: `${D.fake}：一个收割凭据的假登录页面` });
    device(fg, 'server', Fk, `外观相似的站点 ${D.fake}`, 'red', 1.2);
    const ag = asm('dnsadv', root, { title: "攻击者", sub: "假冒权威名称服务器" });
    device(ag, 'laptop', A, "攻击者", 'red', 1.2);
    [W, Fk].forEach(p => link(lg, L, p)); link(lg, L, Rv); link(ag, A, Rv);
    const q = packet(lg, "DNS 查询与应答", 'blue', [0.36, 0.26, 0.26]), visit = packet(lg, "Web 请求", 'blue'), plant = packet(ag, "伪造的 DNS 记录", 'red'), creds = packet(lg, "键入的用户名和密码", 'red', [0.6, 0.06, 0.44]);
    let st = M.dnsAt(0);
    const rec = ip => `${D.name}  A  ${ip}  TTL ${D.ttl}`;
    labels.push(mark("DNS 服务器的缓存", () => V(tb.x - 3.5, tb.y + 1.05, tb.z), 'board'),
      live(() => V(tb.x - 3.4, tb.y, tb.z + 0.08), () => st.poisoned ? R(esc(rec(D.fake))) : esc(rec(D.real)), 'code'),
      mark(`真实站点 ${D.real}`, () => W.clone().add(V(0, 2.2, 0)), 'val blue'), mark(`look-alike ${D.fake}`, () => Fk.clone().add(V(0, -0.4, 1.5)), "val red"),
      mark('user', () => L.clone().add(V(0, -0.3, 1.4)), 'val'), mark('adversary', () => A.clone().add(V(0, -0.3, 1.3)), "val red"),
      live(() => q.visible ? q.position.clone().add(V(0, 0.6, 0)) : null, () => (q.userData.ans ? `${D.name} is ${st.poisoned ? D.fake : D.real}` : `${D.name} 在哪里？`), 'val'),
      live(() => plant.visible ? plant.position.clone().add(V(0, 0.6, 0)) : null, () => `“${D.name} 是 ${D.fake}”`, "val red"),
      live(() => creds.visible ? creds.position.clone().add(V(0, 0.6, 0)) : null, () => "用户名 + 密码", "val red"));
    ups.push(s => {
      st = M.dnsAt(M.T(s, 'dns'));
      const inr = k => st.ph(k) >= 0 && st.ph(k) <= 1, p = k => st.ph(k);
      const look = inr('look1') ? p('look1') : inr('look2') ? p('look2') : -1;
      q.visible = look >= 0; q.userData.ans = look > 0.5;
      if (q.visible) { along([up(L), up(Rv), up(L)], look, q.position); q.material = look > 0.5 && st.poisoned ? RED() : BLUE(); }
      const v = inr('visit1') ? p('visit1') : inr('visit2') ? p('visit2') : -1;
      visit.visible = v >= 0;
      if (visit.visible) { const to = st.poisoned ? Fk : W; along([up(L), up(to)], v, visit.position); visit.material = st.poisoned ? RED() : BLUE(); }
      plant.visible = inr('plant'); if (plant.visible) along([up(A), up(Rv)], p('plant'), plant.position);
      creds.visible = inr('creds'); if (creds.visible) along([up(L, 0.9), up(Fk, 0.9)], p('creds'), creds.position);
    });
  }

  // ---------- 3.1 smurf attack: one spoofed ICMP request to the broadcast address, a reply from every device ----------
  {
    const ox = ST.smurf, Sm = M.SMURF;
    const A = V(ox - 9, 0, 2.6), G = V(ox - 5, 0, 0), Vc = V(ox + 9.4, 0, 0);
    const hosts = Array.from({ length: Sm.hosts }, (_, j) => V(ox - 1.8 + 2.2 * (j % 4), 0, j < 4 ? -2.2 : 2.2));
    const ag = asm('smurfadv', root, { title: "攻击者", sub: `发送 ICMP 请求，源地址是受害者的地址 ${Sm.victim}` });
    device(ag, 'laptop', A, "攻击者", 'red', 1.3);
    const gg = asm('smurfgw', root, { title: "网络的网关", sub: `把发往 ${Sm.bcast} 的请求传给每台设备` });
    device(gg, 'router', G, "网关", 'paper', 1.4);
    const lg = asm('smurflan', root, { title: `网络 ${Sm.net}`, sub: `${Sm.hosts} 台设备，每台都会回复` });
    pad(lg, V(ox + 1.5, 0, 0), 9.6, 7.6, 'base', `网络 ${Sm.net}`, 0.6);
    hosts.forEach((h, j) => { device(lg, 'laptop', h, `设备 192.168.5.${10 + j}`); link(lg, G, h); });
    const vg = asm('victim', root, { title: "受害者", sub: `${Sm.victim}：被它从未请求的回复淹没` });
    device(vg, 'server', Vc, `受害者 ${Sm.victim}`, 'blue', 1.3);
    link(ag, A, G);
    const req = packet(ag, "发往广播地址的 ICMP 回显请求", 'red');
    const fan = hosts.map((_, j) => packet(gg, `请求被传给设备 ${j + 1}`, 'red', [0.3, 0.22, 0.22]));
    const rep = hosts.map((_, j) => packet(lg, `来自设备 ${j + 1} 的回显回复`, 'red', [0.3, 0.22, 0.22]));
    const pile = Array.from({ length: M.SMURF_REPLIES }, (_, i) => moved(part(vg, box(0.3, 0.2, 0.26, 0.03), { pal: 'red', tone: 'mid', name: "回复堆积到受害者身上", pos: [Vc.x + 1.0 + 0.36 * Math.floor(i / 8), 0.1 + 0.22 * (i % 8), Vc.z + 0.9] })));
    let st = M.smurfAt(0);
    labels.push(mark(`network ${Sm.net}`, () => V(ox - 3.2, 0, 4.4), 'board'),
      mark('adversary', () => A.clone().add(V(0, -0.3, 1.3)), "val red"), mark('gateway', () => G.clone().add(V(0, -0.3, 1.3)), 'val'),
      mark(`victim ${Sm.victim}`, () => Vc.clone().add(V(0, 2.3, 0)), 'val blue'),
      live(() => req.visible ? req.position.clone().add(V(0, 0.7, 0)) : null, () => `ICMP echo-request ${Sm.victim} → ${Sm.bcast}`, "val red"),
      live(() => st.replies ? Vc.clone().add(V(1.4, 2.6 + 0.0, 0.9)) : null, () => `replies: ${st.replies}`, "val red"));
    ups.push(s => {
      st = M.smurfAt(M.T(s, 'smurf'));
      const w = st.w, a = (w - 0) / 0.3, b = (w - 0.3) / 0.2, c = (w - 0.5) / 0.25;
      req.visible = a >= 0 && a <= 1; if (req.visible) along([up(A), up(G)], a, req.position);
      fan.forEach((m, j) => { m.visible = b >= 0 && b <= 1; if (m.visible) along([up(G), up(hosts[j])], b, m.position); });
      rep.forEach((m, j) => { m.visible = c >= 0 && c <= 1; if (m.visible) along([up(hosts[j], 0.9), up(Vc, 1.4)], c, m.position); });
      pile.forEach((m, i) => { m.visible = i < st.replies && st.fade > 0.5; });
    });
  }

  // ---------- 3.1 and 3.2 wireless: a building, its access point, an outsider, an open port ----------
  {
    const ox = ST.wifi, Wf = M.WIFI, wl = Wf.wall, P = ([x, z]) => V(ox + x, 0, z);
    const bg = asm('building', root, { title: "建筑物", sub: "网络应当覆盖的物理空间" });
    pad(bg, V(ox, 0, 0), 2 * wl, 2 * wl, 'base', "地面", 0.7);
    [[0, -wl, 2 * wl, 0.2], [0, wl, 2 * wl, 0.2], [-wl, 0, 0.2, 2 * wl], [wl, 0, 0.2, 2 * wl]].forEach(([x, z, w, d]) => part(bg, box(w, 0.9, d, 0.02), { pal: 'paper', tone: 'lo', name: "墙", pos: [ox + x, 0.45, z] }));
    device(bg, 'laptop', P(Wf.inside), "员工笔记本电脑", 'paper', 1.2);
    const wg = asm('wap', root, { title: "无线接入点", sub: `SSID ${Wf.ssid}` });
    device(wg, 'wap', P(Wf.ap), "无线接入点", 'paper', 1.4);
    const reach = fader(wg, cyl(1, 0.03, 72), 'red', "信号覆盖范围", { tone: 'faint' });
    reach.position.set(ox + Wf.ap[0], 0.06, Wf.ap[1]);
    const rings = [0, 1].map(i => fader(wg, ring(), 'red', `信标帧 ${i + 1}`, { tone: 'lo' }));
    const og = asm('outsider', root, { title: "外人", sub: "站在物理空间之外" });
    device(og, 'laptop', P(Wf.out), "外人", 'red', 1.2);
    const rg = asm('rogue', root, { title: "恶意接入点", sub: "接在一个开放的网络端口上" });
    const jack = V(ox + Wf.jack[0] + 0.15, 0, Wf.jack[1]), rogue = V(ox + Wf.jack[0] + 1.4, 0, Wf.jack[1]);
    part(rg, box(0.12, 0.3, 0.4, 0.02), { pal: 'dark', tone: 'mid', name: "开放的网络端口", pos: [jack.x, 0.3, jack.z] });
    const rogueG = device(rg, 'wap', rogue, "恶意接入点", 'red', 1.1);
    const rlink = link(rg, jack, rogue, "接入开放端口的线缆");
    const rreach = fader(rg, cyl(1, 0.03, 72), 'red', "流氓信号的覆盖范围", { tone: 'faint' });
    rreach.position.set(rogue.x, 0.05, rogue.z); rreach.scale.set(3.2, 1, 3.2);
    let sec = 0, st = M.wifiAt(0);
    labels.push(mark("在建筑物内", () => V(ox - wl + 0.3, 0, wl + 0.6), 'board'),
      live(() => P(Wf.ap).add(V(0, 1.9, 0)), () => `${Wf.ssid} · ${sec > 0.5 ? Wf.strong : Wf.enc}`, 'val'),
      live(() => P(Wf.out).add(V(0, 1.6, 0)), () => M.hearsOutside(sec > 0.5) ? R(`外人能听到 ${Wf.ssid}`) : "外人：没有信号", 'val'),
      live(() => sec < 0.5 ? rogue.clone().add(V(0, 1.6, 0)) : null, () => "流氓接入点", "val red"),
      live(() => sec > 0.5 ? P(Wf.ap).add(V(0, 2.6, 0)) : null, () => B("关闭信标 · 降低功率 · WPA3"), 'val'));
    ups.push((s, look) => {
      sec = look.secure || 0; st = M.wifiAt(M.T(s, 'wifi'));
      const r = M.wifiReach(sec);
      reach.scale.set(r, 1, r);
      rings.forEach((m, i) => { const u = M.frac(st.ring + i / 2); m.scale.set(u * r, 1, u * r); m.position.set(ox + Wf.ap[0], 0.4, Wf.ap[1]); m.fade((1 - u) * (1 - sec) * 0.9); });
      const on = 1 - sec;
      rogueG.visible = on > 0.5; rlink.visible = on > 0.5; rreach.fade(on * 0.16);
    });
    // the reach disc turns blue once the signal stays inside the walls
    const blueReach = fader(wg, cyl(1, 0.03, 72), 'blue', "已调低的信号覆盖范围", { tone: 'faint' });
    blueReach.position.copy(reach.position).setY(0.07);
    ups.push((s, look) => { const secure = (look.secure || 0) > 0.5, r = M.wifiReach(look.secure || 0); reach.fade(secure ? 0 : 0.16); blueReach.scale.set(r, 1, r); blueReach.fade(secure ? 0.2 : 0); });
  }

  // ---------- 3.1 risk: the CED's three examples, on plinths as high as their risk ----------
  {
    const ox = ST.risk, xs = [-5, 0, 5], keys = ['riskhigh', 'riskmod', 'risklow'];
    const plinths = M.RISKS.map(([lvl, ex, h, kind], i) => {
      const g = asm(keys[i], root, { title: `${lvl}风险`, sub: ex });
      const p = moved(part(g, box(2.6, h, 2.2, 0.04), { pal: 'paper', tone: 'mid', name: `${lvl}风险`, pos: [ox + xs[i], h / 2, 0] }));
      device(g, kind, V(ox + xs[i], h, 0), ex, 'paper', kind === 'firewall' ? 0.8 : 1.2);
      return p;
    });
    let st = M.riskAt(0);
    labels.push(...M.RISKS.map(([lvl], i) => live(() => V(ox + xs[i] - 1.0, -0.4, 1.6), () => (st.k === i ? R(lvl) : lvl), 'board')),
      ...M.RISKS.map(([, , h, , why], i) => mark(why, () => V(ox + xs[i], h + 2.4, 0), 'mark')));
    ups.push(s => { st = M.riskAt(M.T(s, 'risk')); plinths.forEach((p, i) => { p.material = i === st.k ? RED() : PAPER(); }); });
  }

  // ---------- 3.2 a VPN: traffic inside the tunnel, and split tunneling going around it ----------
  {
    const ox = ST.vpn, H = V(ox - 8.5, 0, 0.6), O = V(ox + 5.6, 0, 0.6), Sv = V(ox + 8.6, 0, 0.6), W = V(ox - 1.5, 0, 4.6);
    const hg = asm('remote', root, { title: "一名远程办公的员工", sub: "在家中或酒店的网络上" });
    device(hg, 'laptop', H, "远程笔记本电脑", 'paper', 1.4);
    const ig = asm('vinet', root, { title: "公共互联网", sub: "路径上的任何人都能读到未受保护的流量" });
    pad(ig, V(ox - 1.5, 0, 1.6), 10, 8.4, 'base', "公共互联网", 0.6);
    const tg = asm('tunnel', root, { title: "VPN 隧道", sub: "已加密，从笔记本电脑到办公室" });
    const tube = part(tg, cyl(0.5, O.x - H.x - 1.2, 32).rotateZ(Math.PI / 2), { pal: 'blue', tone: 'lo', name: "VPN 隧道", pos: [(H.x + O.x) / 2, PH, H.z], mat: shadeMat('blue', { opacity: 0.25 }) });
    const og = asm('office', root, { title: "办公网络", sub: `其 VPN 网关位于 ${M.VPN.office}` });
    device(og, 'firewall', O, "办公室 VPN 网关", 'blue'); device(og, 'server', Sv, "内部文件服务器"); link(og, O, Sv);
    const wg = asm('splitsite', root, { title: "互联网上的一个网站", sub: "隧道被分流时直接访问" });
    device(wg, 'server', W, "公共网站", 'paper', 1.1);
    const pg = asm('vpnpolicy', root, { title: "VPN 策略", sub: "一项管理控制（假设）" });
    const tb = V(ox + 5.6, 3.6, -3.6);
    board(pg, tb, 7.6, 2.4, "VPN 策略");
    const n = Math.floor((M.RUN.vpn - 1) / M.VPN.every), trip = 0.9, starts = Array.from({ length: n }, (_, i) => 0.3 + i * M.VPN.every);
    const pks = starts.map((_, i) => packet(pg, `数据包 ${i + 1}`, 'blue', [0.42, 0.3, 0.3]));
    let t = 0, sp = 0;
    const pol = ["只有列出的角色可以使用 VPN", "用 MFA 或密钥对登录", "禁止分流隧道"];
    labels.push(mark("VPN 策略", () => V(tb.x - 3.6, tb.y + 1.5, tb.z), 'board'),
      ...rows(3, tb.x - 3.5, tb.y + 0.6, tb.z, 0.5, i => i === 2 && sp > 0.5 ? R(`· ${pol[i]}`) : `· ${pol[i]}`),
      mark("远程笔记本电脑", () => H.clone().add(V(0, -0.3, 1.4)), 'val'), mark(`office ${M.VPN.office}`, () => O.clone().add(V(0, 2.3, 0)), 'val blue'),
      mark("VPN 隧道", () => V(ox - 1.5, 1.4, H.z), "vec blue"),
      live(() => sp > 0.5 ? W.clone().add(V(0, 2.0, 0)) : null, () => "分流隧道：在 VPN 之外", "val red"));
    ups.push(s => {
      t = M.T(s, 'vpn'); sp = M.vpnAt(t).split;
      pks.forEach((m, i) => {
        const p = (t - starts[i]) / trip, split = M.vpnAt(starts[i]).split > 0.5 && i % 2 === 1;
        m.visible = p >= 0 && p <= 1;
        if (!m.visible) return;
        if (split) along([up(H), up(V(H.x + 2.4, 0, H.z + 1.2)), up(W)], p, m.position); else along([up(H), up(O)], p, m.position);
        m.material = split ? RED() : BLUE();
      });
    });
  }

  // ---------- 3.3 segmentation: one flat network, and the same eight devices in two subnets ----------
  {
    const ox = ST.seg;
    const fg = asm('flat', root, { title: "一个扁平网络", sub: `一台交换机上的 ${M.SEG.n} 台设备：一次入侵可以到达所有设备` });
    const fs = V(ox - 6.4, 0, 0), fdev = Array.from({ length: M.SEG.n }, (_, i) => V(ox - 10 + 2.4 * (i % 4), 0, i < 4 ? -2.6 : 2.6));
    device(fg, 'switch', fs, "开关");
    const fd = fdev.map((p, i) => { link(fg, fs, p); return device(fg, 'laptop', p, `设备 ${i + 1}`, 'paper', 1.1); });
    const sg = asm('segmented', root, { title: "两个子网", sub: `${M.SUBNETS.join(' and ')}，中间隔着一道防火墙` });
    const sdev = Array.from({ length: M.SEG.n }, (_, i) => V(ox + 2.6 + 2.4 * (i % 4), 0, i < 4 ? -3.2 : 3.2));
    const swA = V(ox + 6.2, 0, -1.4), swB = V(ox + 6.2, 0, 1.4);
    device(sg, 'switch', swA, "交换机，子网 1"); device(sg, 'switch', swB, "交换机，子网 2");
    const fw = device(sg, 'firewall', V(ox + 6.2, 0, 0), "子网之间的防火墙", 'blue', 0.7); fw.rotation.y = Math.PI / 2;
    pad(sg, V(ox + 6.2, 0, -2.6), 10.4, 3.2, 'blue', `子网 ${M.SUBNETS[0]}`); pad(sg, V(ox + 6.2, 0, 2.6), 10.4, 3.2, 'blue', `子网 ${M.SUBNETS[1]}`);
    const sd = sdev.map((p, i) => { link(sg, M.segOf(i) ? swB : swA, p); return device(sg, 'laptop', p, `设备 ${i + 1}`, 'paper', 1.1); });
    let t = 0;
    labels.push(mark("扁平网络", () => V(ox - 10.4, 0, 4.6), 'board'), mark(`subnet ${M.SUBNETS[0]}`, () => V(ox + 1.4, 0, -5.1), 'board'), mark(`subnet ${M.SUBNETS[1]}`, () => V(ox + 1.4, 0, 5.1), 'board'),
      live(() => V(ox - 8.6, 0, 6.2), () => `已感染：${M.infectedAt(t, false)} / ${M.SEG.n}`, "val red"),
      live(() => V(ox + 9.0, 0, 6.6), () => `已感染：${M.infectedAt(t, true)} / ${M.SEG.n}`, "val red"));
    ups.push(s => {
      t = M.T(s, 'seg');
      const a = M.infectedAt(t, false), b = M.infectedAt(t, true);
      fd.forEach((g, i) => paint(g, i < a ? RED() : PAPER())); sd.forEach((g, i) => paint(g, i < b ? RED() : PAPER()));
    });
  }

  // ---------- 3.4 three kinds of firewall, the same three packets ----------
  {
    const ox = ST.fw, x0 = ox - 8, len = 16, gate = x0 + len * M.FW_GATE, zs = [-3.4, 0, 3.4], keys = ['stateless', 'stateful', 'ngfw'];
    const pg = asm('fwpk', root, { title: "数据包", sub: "同一个数据包遇到全部三道防火墙" });
    const pks = zs.map((z, i) => packet(pg, `${M.FW_TYPES[i][0]}防火墙处的数据包`, 'blue'));
    zs.forEach((z, i) => {
      const g = asm(keys[i], root, { title: `${M.FW_TYPES[i][0]}防火墙`, sub: `根据${M.FW_TYPES[i][1]}过滤` });
      device(g, 'firewall', V(gate, 0, z), `${M.FW_TYPES[i][0]} firewall`, 'blue', 0.9);
      device(g, 'laptop', V(x0 + len + 0.8, 0, z), "内部网络上的笔记本电脑");
      link(g, V(x0, 0, z), V(x0 + len + 0.4, 0, z));
    });
    let st = M.fwAt(0);
    const P = () => M.FW_PKS[st.k], xAt = u => x0 + len * u;
    labels.push(...zs.map((z, i) => mark(M.FW_TYPES[i][0], () => V(gate - 0.4, 2.0, z), "vec blue")),
      ...zs.map((z, i) => mark(M.FW_TYPES[i][1], () => V(x0 - 0.3, 0, z + 0.9), 'board')),
      ...zs.map((z, i) => live(() => st.x > M.FW_GATE + 0.04 ? V(gate + 1.2, 1.4, z) : null, () => M.fwPass(i, P()) ? B('passes') : R('dropped'), 'val')),
      live(() => V(x0 + 2, 3.0, zs[0] - 2.4), () => esc(P().name), 'val'));
    ups.push(s => {
      st = M.fwAt(M.T(s, 'fw'));
      const bad = st.k > 0;
      pks.forEach((m, i) => {
        const pass = M.fwPass(i, P()), u = pass ? st.x : Math.min(st.x, M.FW_GATE - 0.03);
        m.position.set(xAt(u), PH, zs[i]);
        if (!pass && st.x > M.FW_GATE - 0.03) m.position.y -= Math.min(0.4, (st.x - M.FW_GATE) * 3);
        m.material = !pass && st.x > M.FW_GATE - 0.03 ? GREY() : bad ? RED() : BLUE();
        scaleIn(m, st.fade);
      });
    });
  }

  // ---------- 3.4 an ACL, checked from the top; the first matching rule decides ----------
  {
    const ox = ST.acl, wall = ox + 3, srv = V(ox + 7, 0, 1.2), ax = ox - 7.8, ay = 4.2, lh = 0.52;
    const tg = asm('acltable', root, { title: "访问控制列表", sub: "规则按顺序排列；执行第一个匹配的" });
    board(tg, V(ax + 5.2, ay - 1.5, -3.2), 11.4, 5.0, 'ACL');
    const wg = asm('aclwall', root, { title: "防火墙", sub: "将每个入站数据包与 ACL 对照检查" });
    device(wg, 'firewall', V(wall, 0, 1.2), "防火墙", 'blue');
    device(wg, 'server', srv, `网络服务器 ${M.NET.web}`, 'paper', 1.2);
    const kg = asm('aclpk', root, { title: "入站数据包", sub: "一次看一项" });
    const pk = packet(kg, "入站数据包", 'red', [0.6, 0.4, 0.4]);
    let st = M.aclAt(0);
    const row = i => `${i + 1}  ${M.ruleText(M.ACL[i])}`, allow = () => M.ACL[st.hit].act === 'ALLOW';
    labels.push(mark("ACL（入站）", () => V(ax, ay + 0.7, -3.1), 'board'),
      ...rows(M.ACL.length, ax, ay, -3.2, lh, i => (st.found && i === st.hit ? (allow() ? B(esc(row(i))) : R(esc(row(i)))) : !st.found && i === st.row ? `<span class="now">${esc(row(i))}</span>` : esc(row(i)))),
      live(() => V(ax, ay - M.ACL.length * lh - 0.25, -3.1), () => (st.found ? `第一个匹配：规则 ${st.hit + 1}，${allow() ? B('ALLOW') : R('DENY')}` : st.row >= 0 ? `正在检查规则 ${st.row + 1}` : "到达的数据包"), 'code'),
      live(() => (pk.visible ? pk.position.clone().add(V(-1.2, 1.3, 0)) : null), () => M.pkText(M.ACL_PK[st.k]), 'val'));
    ups.push(s => {
      st = M.aclAt(M.T(s, 'acl'));
      const a = V(ox - 6, PH, 1.2), g = V(wall - 0.5, PH, 1.2);
      if (!st.found) pk.position.lerpVectors(a, g, Math.min(1, st.w / M.ACL_IN));
      else if (allow()) pk.position.lerpVectors(g, up(srv, 0.9), st.out);
      else pk.position.copy(g).add(V(0, -0.4 * st.out, 0));
      pk.material = st.found ? (allow() ? BLUE() : GREY()) : RED();
      scaleIn(pk, st.fade);
    });
  }

  // ---------- 3.4 rule order: the CED's two rules, and the same two reversed ----------
  {
    const ox = ST.order, cx = [-6.4, 6.0], keys = ['order1', 'order2'];
    const pks = cx.map((x, j) => {
      const g = asm(keys[j], root, { title: j ? "同样的规则，顺序颠倒" : "CED 的顺序", sub: j ? "拒绝规则现在排在最前面" : "先允许 SSH，再拒绝其他 TCP" });
      board(g, V(ox + x + 1.0, 3.8, -2.6), 10.6, 2.0, j ? "规则，顺序颠倒" : "规则，按顺序");
      device(g, 'firewall', V(ox + x + 0.6, 0, 1.0), "防火墙", 'blue', 0.9);
      device(g, 'server', V(ox + x + 3.4, 0, 1.0), "服务器");
      return packet(g, "入站数据包", 'red');
    });
    let st = M.orderAt(0);
    const P = () => M.ORDER_PK[st.k];
    labels.push(...cx.map((x, j) => mark(j ? 'reversed' : "按 CED 的写法", () => V(ox + x - 4, 5.2, -2.5), 'board')),
      ...cx.flatMap((x, j) => rows(2, ox + x - 3.9, 4.15, -2.6, 0.62, i => {
        const l = esc(`规则 ${i + 1}：${M.ruleText(M.ORDER[j][i])}`), hit = M.firstMatch(M.ORDER[j], P());
        return st.out > 0 && i === hit ? (M.ORDER[j][i].act === 'ALLOW' ? B(l) : R(l)) : l;
      })),
      ...cx.map((x, j) => live(() => (st.out > 0 ? V(ox + x + 1.6, 2.2, 1.0) : null), () => (M.decide(M.ORDER[j], P()) === 'ALLOW' ? B('allowed') : R('denied')), 'val')),
      ...cx.map((x, j) => live(() => (pks[j].visible ? pks[j].position.clone().add(V(0.2, 1.3, 0)) : null), () => `TCP 端口 ${P().port}`, 'val')));
    ups.push(s => {
      st = M.orderAt(M.T(s, 'order'));
      pks.forEach((m, j) => {
        const x = cx[j], a = V(ox + x - 4, PH, 1.0), g = V(ox + x + 0.1, PH, 1.0), ok = M.decide(M.ORDER[j], P()) === 'ALLOW';
        if (st.out <= 0) m.position.lerpVectors(a, g, st.x); else if (ok) m.position.lerpVectors(g, V(ox + x + 3.0, PH + 0.4, 1.0), st.out); else m.position.copy(g).add(V(0, -0.4 * st.out, 0));
        m.material = st.out > 0 ? (ok ? BLUE() : GREY()) : RED();
        scaleIn(m, st.fade);
      });
    });
  }

  // ---------- 3.5 a NIDS beside the link, a NIPS in it, and a SIEM collecting from both ----------
  {
    const ox = ST.ids, x0 = ox - 9, len = 14, zs = [-2.6, 2.4], gx = x0 + len * M.IDS_GATE;
    const dg = asm('nids', root, { title: "NIDS", sub: "监视流量的副本并发出警报" });
    const pg = asm('nips', root, { title: "NIPS", sub: "位于通路上：能阻断它检测到的内容" });
    const sg = asm('siem', root, { title: "SIEM", sub: `从 ${M.LOG_SOURCES.join(', ')} 个来源收集` });
    const nids = V(gx, 0, zs[0] - 2.0), siem = V(ox + 9.4, 0, 0);
    [dg, pg].forEach((g, j) => { link(g, V(x0, 0, zs[j]), V(x0 + len, 0, zs[j])); device(g, 'server', V(x0 + len + 0.6, 0, zs[j]), "服务器"); });
    device(dg, 'sensor', nids, "NIDS 传感器", 'blue', 1.4); link(dg, nids, V(gx, 0, zs[0]), "分接器：流量的副本");
    device(pg, 'sensor', V(gx, 0, zs[1]), "NIPS，串联接入", 'blue', 1.4);
    device(sg, 'server', siem, 'SIEM', 'blue', 1.3);
    link(sg, nids, siem, "向 SIEM 发出警报"); link(sg, V(gx, 0, zs[1]), siem, "向 SIEM 发出警报");
    const pks = zs.map((z, j) => Array.from({ length: M.IDS.pks }, (_, i) => packet(j ? pg : dg, i === M.IDS.bad ? "恶意数据包" : "正常数据包", i === M.IDS.bad ? 'red' : 'blue', [0.42, 0.3, 0.3])));
    let t = 0;
    const badP = () => M.idsAt(t)[M.IDS.bad];
    labels.push(mark('NIDS', () => nids.clone().add(V(0, 1.6, 0)), "vec blue"), mark('NIPS', () => V(gx, 1.7, zs[1]), "vec blue"), mark('SIEM', () => siem.clone().add(V(0, 2.3, 0)), "vec blue"),
      live(() => (badP() > M.IDS_GATE && badP() < 2 ? nids.clone().add(V(1.6, 1.0, 0)) : null), () => R("已发出警报"), 'val'),
      live(() => (badP() > M.IDS_GATE && badP() < 2 ? V(gx + 1.6, 1.2, zs[1]) : null), () => R('blocked'), 'val'),
      live(() => (badP() > M.IDS_GATE && badP() < 2 ? siem.clone().add(V(0, 3.0, 0)) : null), () => R("警报：分析员展开调查"), 'val'),
      mark("攻击仍然通过了", () => V(x0 + len - 4.5, 0, zs[0] + 1.0), 'mark'));
    ups.push(s => {
      t = M.T(s, 'ids');
      const ps = M.idsAt(t);
      pks.forEach((lane, j) => lane.forEach((m, i) => {
        let p = ps[i]; m.visible = p >= 0 && p <= 1;
        if (!m.visible) return;
        if (j === 1 && i === M.IDS.bad && p > M.IDS_GATE - 0.03) { p = M.IDS_GATE - 0.03; m.material = GREY(); } else if (i === M.IDS.bad) m.material = RED();
        m.position.set(x0 + len * p, PH, zs[j]);
      }));
    });
  }

  // ---------- 3.5 an AI model's scores and the alert threshold ----------
  {
    const ox = ST.ai, Bd = graphBoard(root, { at: [ox - 8, 0.4, -1], x: [0, 100], y: [0, 3], unit: [0.16, 1], grid: [10, 1], ticks: [10, 10], axes: true });
    const dg = asm('aiplot', root, { title: "已评分的事件", sub: `${M.AI.benign.length + M.AI.bad.length} 个事件，按恶意可能性评分 0–100%（假设）` });
    const dots = [...M.AI.benign.map(v => [v, 1, false]), ...M.AI.bad.map(v => [v, 2, true])].map(([v, y, bad]) => { const m = moved(dot(dg, { r: 0.16, pal: bad ? 'red' : 'blue', name: bad ? `攻击得分 ${v}%` : `正常事件得分 ${v}%` })); m.position.copy(Bd.P(v, y, 0.1)); m.v = v; m.bad = bad; return m; });
    const tg = asm('threshold', root, { title: "警报阈值", sub: "由组织设定：达到或超过它就发出警报" });
    const th = rod(tg, { r: 0.05, pal: 'ink', name: "阈值" });
    let x = M.AI.lo;
    labels.push(...Bd.tickLabels({ xName: "恶意的可能性（%）", yName: '' }), mark('normal', () => Bd.P(0, 1).add(V(-1.4, 0, 0)), 'mark'), mark('attacks', () => Bd.P(0, 2).add(V(-1.4, 0, 0)), 'mark'),
      live(() => Bd.P(x, 3.2), () => `阈值 ${Math.round(x)}%`, 'val'));
    ups.push(s => {
      x = M.aiThreshold(M.T(s, 'ai'));
      setRod(th, Bd.P(x, 0, 0.12), Bd.P(x, 3, 0.12));
      dots.forEach(m => { const on = m.v >= x; m.scale.setScalar(on ? 1.5 : 1); m.material = m.bad && !on ? GREY() : m.bad ? RED() : BLUE(); });
    });
  }

  // ---------- 3.5 signature-based (left) and anomaly-based (right) detection ----------
  {
    const ox = ST.sig, x0 = ox - 13, len = 11, gx = x0 + len * 0.5, z = 0.6;
    const sg = asm('sigdb', root, { title: "基于签名的检测", sub: "将流量与已知 IoC 数据库比对" });
    link(sg, V(x0, 0, z), V(x0 + len, 0, z)); device(sg, 'sensor', V(gx, 0, z - 1.4), "签名检查器", 'blue', 1.4);
    board(sg, V(gx, 3.6, -2.2), 4.4, 2.2, "签名数据库");
    const pks = M.SIG.pks.map(([sig, nm]) => packet(sg, nm, sig ? 'red' : 'blue', [0.44, 0.32, 0.32]));
    const ag = asm('anomaly', root, { title: "基于异常的检测", sub: `每小时的流量与基线 ±${M.ANOM.tol * 100}% 比较` });
    const Bd = graphBoard(ag, { at: [ox + 1, 0.4, -1], x: [0, 12], y: [0, 80], unit: [0.9, 0.05], grid: [1, 20], ticks: [3, 20], axes: true });
    const band = M.ANOM.base.map((b, i) => { const lo = b * (1 - M.ANOM.tol), hi = b * (1 + M.ANOM.tol), c = Bd.P(i + 0.5, (lo + hi) / 2, 0.02); return part(ag, box(0.86, (hi - lo) * Bd.uy, 0.04, 0.01), { pal: 'dark', tone: 'faint', name: `基线，第 ${i + 1} 小时`, pos: c.toArray(), mat: shadeMat('dark', { opacity: 0.25 }) }); });
    const bars = M.ANOM.today.map((v, i) => { const c = Bd.P(i + 0.5, v / 2, 0.08); return moved(part(ag, box(0.5, v * Bd.uy, 0.12, 0.02), { pal: M.ANOM_OUT[i] ? 'red' : 'blue', tone: 'mid', name: `第 ${i + 1} 小时：${v}${M.ANOM_OUT[i] ? "，超出容差" : ''}`, pos: c.toArray() })); });
    let t = 0, st = M.sigAt(0);
    const K = () => M.SIG.pks[st.k];
    labels.push(mark('signatures', () => V(gx - 2.0, 4.95, -2.1), 'board'), ...rows(M.SIG.db.length, gx - 1.8, 4.2, -2.2, 0.46, i => K()[0] === M.SIG.db[i] && st.w > 0.45 ? R(M.SIG.db[i]) : M.SIG.db[i]),
      live(() => pks[st.k].visible ? pks[st.k].position.clone().add(V(0, 0.7, 0)) : null, () => K()[1], 'val'),
      live(() => st.w > 0.45 && st.w < 0.95 ? V(gx + 1.4, 2.6, z) : null, () => (M.SIG.db.includes(K()[0]) ? R(`匹配：${K()[0]}，发出警报`) : K()[0] === 'new' ? R("没有签名：漏报") : "不匹配"), 'val'),
      ...Bd.tickLabels({ xName: 'hour', yName: 'traffic' }), mark("基线 ± 容差", () => Bd.P(6.5, 74), 'mark'),
      live(() => V(ox + 6.4, 5.1, -1), () => `超出范围：${M.ANOM_OUT.slice(0, M.anomAt(t)).filter(Boolean).length}`, "val red"));
    ups.push(s => {
      t = M.T(s, 'sig'); st = M.sigAt(t);
      pks.forEach((m, i) => {
        const caught = M.SIG.db.includes(M.SIG.pks[i][0]); let w = i === st.k ? st.w : -1;
        m.visible = w >= 0 && w < 0.98; if (!m.visible) return;
        if (caught && w > 0.45) { w = 0.45; m.material = GREY(); } else m.material = M.SIG.pks[i][0] ? RED() : BLUE();
        m.position.set(x0 + len * w, PH, z);
      });
      const n = M.anomAt(t); bars.forEach((b, i) => { b.visible = i < n; });
    });
  }

  // ---------- 3.5 reading a network log: the indicators, lit one group at a time ----------
  {
    const ox = ST.log, lx = ox - 8.6, ly = 4.6, lz = -1.4, lh = 0.48, n = M.LOG.length;
    const lg = asm('netlog', root, { title: "一份网络日志", sub: `来自防火墙和传感器的 ${n} 行日志（假设）` });
    board(lg, V(ox - 0.6, ly - 2.4, lz), 17.4, 7.2, "网络日志");
    let st = M.logAt(0);
    labels.push(mark("网络日志", () => V(lx, ly + 0.7, lz), 'board'),
      ...rows(n, lx, ly, lz, lh, i => { const l = esc(`${String(i + 1).padStart(2)}  ${M.LOG[i][0]}  ${M.LOG[i][1]}`); return M.IOC[st.k][0].includes(i) && st.on > 0.3 ? R(l) : l; }),
      live(() => V(lx, ly - n * lh - 0.3, lz), () => (st.on > 0.3 ? R(esc(M.IOC[st.k][1])) : ''), 'code'));
    ups.push(s => { st = M.logAt(M.T(s, 'log')); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
