// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Networks stand on the
// table: paper devices (PCs, servers, switches, routers, access points) joined by ink cables, wireless access as rings
// spreading from an access point, packets and frames as small blocks moving along the cables, firewalls as walls.
// Color code: red is what the page is about (the packet being sent, the network bits, the segment or rule in question,
// the threat); blue the second thing (the other segment, host bits and broadcast addresses, allowed traffic, a reply).
// Segments wear their colour as a faint pad under their devices (players red, staff blue, guests grey).
// Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, dot, rod, setRod, putAt, V } from '../kit.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { lan: 0, roles: 40, count: 80, travel: 120, seg: 160, topo: 200, dhcp: 240, mask: 280, build: 320, guest: 360, threat: 400, subnet: 440, mac: 480, fw: 520, acl: 560, fix: 600 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
// a label whose class depends on a condition (a label's class is fixed): one label for each case, shown in turn
const two = (at, text, cond, yes, no) => [live(() => (cond() ? at() : null), text, yes), live(() => (cond() ? null : at()), text, no)];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const LIFT = 0.12;                                        // cables run just above the table; packets ride higher
const scaleIn = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };
const arc = (out, a, b, u, h) => out.lerpVectors(a, b, u).setY(out.y + Math.sin(Math.PI * u) * h);

// a device standing on the table at pos (its foot). userData.top: its height, for labels
function device(parent, kind, pos, name, pal = 'paper') {
  const g = new THREE.Group(); g.position.copy(pos); parent.add(g);
  const P = (geo, o) => part(g, geo, { pal, tone: 'mid', name, ...o });
  const screen = (w, x = 0) => { P(box(w, w * 0.62, 0.06, 0.02), { pos: [x, 0.62, -0.1] }); P(cyl(0.05, 0.3, 10), { pos: [x, 0.15, -0.12] }); P(box(0.4, 0.04, 0.3, 0.01), { pos: [x, 0.02, -0.1] }); };
  if (kind === 'laptop') { P(box(1.1, 0.07, 0.72, 0.02), { pos: [0, 0.035, 0.12] }); P(box(1.1, 0.74, 0.05, 0.02), { pos: [0, 0.4, -0.26], rot: [-0.2, 0, 0] }); }
  else if (kind === 'tablet') P(box(0.74, 1.0, 0.07, 0.04), { pos: [0, 0.52, 0], rot: [-0.25, 0, 0] });
  else if (kind === 'phone') P(box(0.44, 0.8, 0.07, 0.04), { pos: [0, 0.42, 0], rot: [-0.2, 0, 0] });
  else if (kind === 'server') { P(box(0.8, 1.4, 0.72, 0.03), { pos: [0, 0.7, 0] }); for (let i = 0; i < 3; i++) P(box(0.56, 0.05, 0.02, 0.01), { pal: 'dark', pos: [0, 0.38 + 0.32 * i, 0.37] }); }
  else if (kind === 'desktop') { screen(1.0, -0.2); P(box(0.34, 0.8, 0.66, 0.02), { pos: [0.55, 0.4, 0] }); }
  else if (kind === 'gaming') { screen(1.3, -0.25); P(box(0.42, 0.95, 0.72, 0.02), { pos: [0.72, 0.475, 0] }); P(box(0.05, 0.6, 0.02, 0.01), { pal: 'dark', pos: [0.72, 0.5, 0.37] }); }
  else if (kind === 'switch') { P(box(2.2, 0.26, 0.8, 0.03), { pos: [0, 0.13, 0] }); for (let i = 0; i < 8; i++) P(box(0.16, 0.1, 0.02, 0.01), { pal: 'dark', pos: [-0.84 + i * 0.24, 0.14, 0.41] }); }
  else if (kind === 'wap') { P(cyl(0.05, 0.5, 10), { pos: [0, 0.25, 0] }); P(cyl(0.46, 0.12, 40), { pos: [0, 0.56, 0] }); }
  else if (kind === 'cloud') { [[0, 0.62, 0, 0.62], [-0.7, 0.42, 0.1, 0.42], [0.7, 0.45, 0, 0.46]].forEach(([x, y, z, r]) => P(new THREE.SphereGeometry(r, 24, 16), { pos: [x, y, z] })); }
  else if (kind === 'voip') { P(box(0.62, 0.14, 0.5, 0.03), { pos: [0, 0.07, 0] }); P(box(0.16, 0.1, 0.52, 0.04), { pos: [-0.18, 0.19, 0] }); }
  else if (kind === 'printer') { P(box(0.9, 0.46, 0.68, 0.03), { pos: [0, 0.23, 0] }); P(box(0.6, 0.03, 0.34, 0.01), { pal: 'board', pos: [0, 0.48, -0.1] }); }
  else if (kind === 'ups') { P(box(0.5, 0.7, 0.8, 0.03), { pos: [0, 0.35, 0] }); P(box(0.22, 0.05, 0.02, 0.01), { pal: 'dark', pos: [0, 0.5, 0.41] }); }
  else { P(cyl(0.4, 0.26, 32), { pos: [0, 0.13, 0] }); P(cyl(0.025, 0.42, 8), { pos: [-0.2, 0.46, -0.16] }); P(cyl(0.025, 0.42, 8), { pos: [0.2, 0.46, -0.16] }); }
  g.userData.top = { laptop: 0.9, tablet: 1.15, phone: 0.9, server: 1.5, desktop: 1.0, gaming: 1.15, switch: 0.3, wap: 0.65, cloud: 1.3, voip: 0.3, printer: 0.55, ups: 0.75, router: 0.75 }[kind] || 0.8;
  return g;
}
// a cable between two world points, just above the table
const cable = (parent, a, b, name = "Cable", pal = 'dark') => { const m = rod(parent, { r: 0.04, pal, tone: 'mid', name }); setRod(m, a.clone().setY(LIFT), b.clone().setY(LIFT)); return m; };
// a packet or frame: a small block that update() moves
function packet(parent, name, pal = 'red', [w, h, d] = [0.5, 0.34, 0.3]) {
  const m = part(parent, box(w, h, d, 0.04), { pal, tone: 'hi', name }); m.userData.home = null; return m;
}
// a faint pad under a segment's devices, in the segment's colour
const pad = (parent, x, z, w, d, pal, name) => part(parent, box(w, 0.04, d, 0.02), { pal, tone: 'faint', name, pos: [x, 0.02, z], mat: shadeMat(pal, { opacity: 0.18 }) });
// a firewall: a wall standing across the table, along z
const wall = (parent, x, z, len, name, h = 1.5) => part(parent, box(0.22, h, len, 0.03), { pal: 'board', tone: 'mid', name, pos: [x, h / 2, z] });
// a board standing at the back, for a listing (a CLI, a table)
const board = (parent, x, y, z, w, h, name) => part(parent, box(w, h, 0.06, 0.02), { pal: 'board', tone: 'lo', name, pos: [x, y, z] });
// wireless signal: rings spreading from an access point; set(phase, on, radius) each frame
function rings(parent, pos, { pal = 'blue', n = 3, R = 2.4, name = "Señal inalámbrica" } = {}) {
  const geo = new THREE.TorusGeometry(1, 0.022, 6, 64).rotateX(Math.PI / 2);
  const rs = Array.from({ length: n }, () => { const m = part(parent, geo, { pal, tone: 'lo', name, mat: shadeMat(pal, { opacity: 0.6 }) }); m.userData.home = null; m.position.copy(pos); return m; });
  return (ph, on = 1, r = R, at = null) => rs.forEach((m, i) => {
    const f = M.frac(ph + i / n), s = 0.3 + f * r;
    if (at) m.position.copy(at);
    m.scale.set(s, 1, s); m.material.uniforms.uOpacity.value = 0.7 * (1 - f) * on; m.visible = on > 0.01;
  });
}
// a listing of n lines (row(i) → text, or null to leave the line out) at a world point, lines lh apart; now() lights one
function listing(n, row, at, { lh = 0.38, now = () => -1, cls = 'code' } = {}) {
  return Array.from({ length: n }, (_, i) => ({
    cls, html: '',
    at: () => (row(i) == null ? null : V(at[0], at[1] - i * lh, at[2])),
    text: () => { const h = esc(row(i) ?? '') || '&nbsp;'; return now() === i ? `<span class="now">${h}</span>` : h; },
  }));
}
// a point along a path of world points, by distance
function alongPts(pts, d) {
  for (let i = 0; i < pts.length - 1; i++) { const l = pts[i].distanceTo(pts[i + 1]); if (d <= l || i === pts.length - 2) return pts[i].clone().lerp(pts[i + 1], Math.min(Math.max(d / l, 0), 1)); d -= l; }
  return pts[0].clone();
}
const polyLen = pts => pts.slice(1).reduce((s, p, i) => s + p.distanceTo(pts[i]), 0);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the event network: three segments, a router, the internet (opener; the AI page; documentation) ----------
  {
    const G = M.LAN, ox = ST.lan, k = 0.9, S = M.SEGS;
    const at = (id, h = 0) => V(ox + G.at[id][0] * k, h, -G.at[id][1] * k);
    const keys = ['lanplayers', 'lanstaff', 'languest'];
    const grp = {
      lanrouter: asm('lanrouter', root, { title: "Enrutador e internet", sub: "la puerta de enlace predeterminada de cada segmento" }),
      ...Object.fromEntries(S.map((s, i) => [keys[i], asm(keys[i], root, { title: ["Segmento de jugadores", "Segmento del personal", "Segmento de invitados"][i], sub: `VLAN ${s.vlan} · ${s.net}/${s.p}` })])),
    };
    const keyOf = id => (id in G.seg ? keys[G.seg[id]] : 'lanrouter');
    const NAME = { I: "Internet", R: "Enrutador", S1: "Switch de los jugadores", S2: "Switch del personal", sv: "Servidor de archivos", st: "PC de transmisión", mg: "PC de administración", Ws: "WAP del personal", Wg: "WAP de invitados", l1: "Laptop del entrenador", t1: "Tableta del juez" };
    const nodes = {};
    for (const id in G.at) nodes[id] = device(grp[keyOf(id)], G.kind[id], at(id), NAME[id] || ({ g: "PC para juegos del jugador", p: "Teléfono del espectador" })[id[0]]);
    // a cable belongs to the segment at its far end (the guest WAP's cable goes with the guest segment)
    for (const [a, b] of G.links) cable(grp[keyOf(b)], at(a), at(b), `Cable: ${NAME[a] || a} a ${(NAME[b] || nodes[b].children[0].userData.part).toLowerCase()}`);
    const box3 = ids => { const xs = ids.map(i => at(i).x), zs = ids.map(i => at(i).z); return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...zs) + Math.max(...zs)) / 2, Math.max(...xs) - Math.min(...xs) + 1.9, Math.max(...zs) - Math.min(...zs) + 1.9]; };
    const members = S.map((_, i) => Object.keys(G.seg).filter(id => G.seg[id] === i));
    members.forEach((ids, i) => { const [x, z, w, d] = box3(ids); pad(grp[keys[i]], x, z, w, d, S[i].pal, `${S[i].name} segment`); });
    const wifi = [["Ws", 'blue', 'lanstaff'], ["Wg", 'dark', 'languest']].map(([id, pal, g]) => rings(grp[g], at(id, 0.6), { pal, R: 2.2 }));
    // the AI's design: no guest segment; a ghost where it should be
    const ai = asm('aimiss', root, { title: "Falta: un segmento de invitados", sub: "la instrucción nunca mencionó a los espectadores" });
    const [gx, gz, gw, gd] = box3(members[2]);
    const ghost = part(ai, box(gw, 0.04, gd, 0.02), { pal: 'red', tone: 'lo', name: "Falta el segmento de invitados", pos: [gx, 0.02, gz], mat: shadeMat('red', { opacity: 0.12 }) });
    ghost.userData.home = null;
    const pkg = asm('lanpk', root, { title: "Tráfico", sub: "entre segmentos, y hacia internet" });
    const pk = [packet(pkg, "Paquete: de la PC del jugador a la PC de transmisión"), packet(pkg, "Paquete: del teléfono del invitado a internet", 'blue')];
    const paths = M.LAN_FLOWS.map(f => f.map(id => at(id, 0.5)));
    let st = M.lanAt(0), aiOn = 0, docOn = 0;
    labels.push(...S.map((s, i) => live(() => (i === 2 && aiOn > 0.5) ? null : (([x, z, , d]) => V(x, 0.05, z + d / 2 + 0.35))(box3(members[i])), () => `${s.name} · VLAN ${s.vlan} · ${s.net}/${s.p}`, 'board')),
      live(() => (aiOn > 0.5 ? V(gx, 0.6, gz) : null), () => "falta: un segmento de invitados", "vec red"),
      live(() => (aiOn > 0.5 ? at('R', 2.2).add(V(-4.4, 0, -0.6)) : null), () => "Diseño generado por IA", 'board'),
      live(() => (docOn > 0.5 ? null : at('I', 1.6)), () => "internet"),
      ...Object.entries(M.DOC).filter(([id]) => !['st', 'mg'].includes(id)).map(([id, [nm, ipx]]) => live(() => (docOn > 0.5 ? at(id, nodes[id].userData.top + 0.5) : null), () => `${nm}<br><span style="font-size:.8em">${ipx}</span>`, 'val')));
    ups.push((s, look) => {
      st = M.lanAt(M.T(s, 'lan')); aiOn = look.ai || 0; docOn = look.doc || 0;
      grp.languest.visible = aiOn < 0.5; ai.visible = aiOn > 0.5;
      const ph = M.T(s, 'lan') / 2;
      wifi[0](ph); wifi[1](ph + 0.5, aiOn < 0.5 ? 1 : 0);
      pk.forEach((m, i) => {
        const on = st.k === i && !(i === 1 && aiOn > 0.5);
        m.visible = on; if (!on) return;
        m.position.copy(alongPts(paths[i], M.ss(0.06, 0.88, st.w) * polyLen(paths[i]))); m.scale.setScalar(Math.max(st.fade, 0.01));
      });
    });
  }

  // ---------- 3.1 a device for each role, and the performance each needs ----------
  {
    const ox = ST.roles, xs = [-6.4, -3.2, 0, 3.2, 6.4];
    const lo = asm('roles', root, { title: "Funciones móviles y cotidianas", sub: "laptops, tabletas, teléfonos: inalámbricos" });
    const hi = asm('rolesHi', root, { title: "Funciones de alto rendimiento", sub: "computadoras de escritorio para juegos; escritorio y servidor de administración: con cable" });
    const sts = M.ROLES.map(([role, dev, , need, kind, wired], i) => {
      const g = new THREE.Group(); (wired ? hi : lo).add(g);
      const x = ox + xs[i];
      pad(g, x, 0.2, 2.8, 2.6, wired ? 'red' : 'dark', role);
      const d = device(g, kind, V(x - 0.4, 0, 0), `${role}: ${dev}`);
      if (kind === 'server') device(g, 'desktop', V(x + 0.7, 0, 0.9), `${role}: computadora de escritorio de administración`);
      if (wired) cable(g, V(x - 0.4, 0, 0.3), V(x - 0.4, 0, 1.5), "Cable Ethernet", 'ink');
      const bar = part(g, unitBox, { pal: wired ? 'red' : 'dark', tone: 'mid', name: `Rendimiento necesario: ${['', 'basic', 'moderate', 'high'][need]}` }); bar.userData.home = null;
      const r = wired ? null : rings(g, V(x - 0.4, d.userData.top + 0.2, 0), { pal: 'blue', R: 1.0, n: 2 });
      return { g, d, bar, need, x, r };
    });
    let st = M.rolesAt(0);
    labels.push(...M.ROLES.map(([role, dev], i) => live(() => (st.show[i] > 0.5 ? V(ox + xs[i], 2.3, 0) : null), () => role, 'board')),
      ...M.ROLES.map(([, dev, , , , wired], i) => live(() => (st.show[i] > 0.5 ? V(ox + xs[i], -0.1, 1.9) : null), () => `${dev}${wired ? " · con cable" : " · inalámbrico"}`)),
      mark("rendimiento necesario", () => V(ox + xs[4] + 1.6, 2.9, -0.4), 'axis'));
    ups.push(s => {
      const t = M.T(s, 'roles'); st = M.rolesAt(t);
      sts.forEach((o, i) => {
        scaleIn(o.d, st.show[i]);
        const h = 0.55 * o.need * st.show[i];
        o.bar.visible = h > 0.01; o.bar.scale.set(0.24, Math.max(h, 0.001), 0.24); o.bar.position.set(o.x + 1.05, h / 2, -0.6);
        if (o.r) o.r(t / 2.5 + i * 0.3, st.show[i]);
      });
    });
  }

  // ---------- 3.1 counting: phones onto WAPs, then ports onto switches ----------
  {
    const ox = ST.count, nW = M.WAPS_GUEST, per = M.WAP.mobileLo;
    const wg = asm('waps', root, { title: "WAP de invitados", sub: `${M.EVENT.phones} teléfonos, ${per} por WAP` });
    const wx = i => ox - 8.2 + i * 2.6;
    const wr = Array.from({ length: nW }, (_, i) => { device(wg, 'wap', V(wx(i), 0, -1.4), `WAP de invitados ${i + 1}`); return rings(wg, V(wx(i), 0.62, -1.4), { pal: 'blue', R: 1.3, n: 2 }); });
    const phones = Array.from({ length: M.EVENT.phones }, (_, j) => { const w = Math.floor(j / per), q = j % per, m = part(wg, box(0.2, 0.05, 0.32, 0.02), { pal: 'red', tone: 'mid', name: "Teléfono del espectador" }); m.userData.home = null; m.position.set(wx(w) - 0.75 + (q % 6) * 0.3, 0.03, 0.2 + Math.floor(q / 6) * 0.42); return m; });
    const sg = asm('switches', root, { title: `switches de ${M.SW.ports} puertos`, sub: `${M.PORTS} puertos necesarios: ${M.SWITCHES} switches` });
    const swz = [0, 2.2], swx = ox + 4.6, pw = 0.22;
    const ports = [], sws = swz.map((z, s) => {
      const g = new THREE.Group(); sg.add(g);
      part(g, box(M.SW.ports * pw + 0.4, 0.3, 0.8, 0.03), { pal: 'paper', tone: 'mid', name: `Switch ${s + 1}`, pos: [swx, 0.15, z] });
      const ps = Array.from({ length: M.SW.ports }, (_, j) => { const m = part(g, box(0.16, 0.12, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: j === M.SW.ports - 1 ? "Puerto de enlace ascendente" : `Puerto ${j + 1}` }); m.userData.home = null; m.position.set(swx - (M.SW.ports - 1) * pw / 2 + j * pw, 0.16, z + 0.42); return m; });
      const cs = ps.map(() => rod(g, { r: 0.03, pal: 'red', tone: 'mid', name: "Cable a un dispositivo" }));
      ports.push(ps.map((p, j) => [p, cs[j], s, j]));
      return g;
    });
    const gg = asm('gw', root, { title: "El enrutador", sub: "une los switches; la puerta de enlace predeterminada" });
    const R = V(swx + 1.6, 0, -2.4);
    device(gg, 'router', R, "Enrutador");
    const ups2 = swz.map((z, s) => rod(gg, { r: 0.04, pal: 'blue', tone: 'mid', name: `Enlace ascendente del switch ${s + 1}` }));
    const portPos = (s, j) => V(swx - (M.SW.ports - 1) * pw / 2 + j * pw, 0, swz[s] + 0.42);
    const red = shadeMat('red'), blue = shadeMat('blue'), dark = shadeMat('dark');
    let st = M.countAt(0);
    labels.push(live(() => V(wx(0) - 1.2, 2.1, -1.4), () => `${st.phones} de ${M.EVENT.phones} teléfonos · ${Math.min(nW, Math.ceil(st.phones / per))} WAP a ${per} cada uno`, 'board'),
      live(() => V(swx - 2.8, 1.6, -1.2), () => `${st.ports} de ${M.PORTS} puertos · ${st.ports > M.SW_FREE ? "2 switches" : "1 switch"}`, 'board'),
      mark('uplink', () => portPos(0, M.SW.ports - 1).add(V(0.5, 0.5, -1.2))), mark("enrutador: puerta de enlace predeterminada", () => R.clone().add(V(0, 1.2, 0))));
    ups.push(s => {
      st = M.countAt(M.T(s, 'count'));
      const t = M.T(s, 'count');
      phones.forEach((m, j) => { m.visible = j < st.phones && st.fade > 0.01; });
      wr.forEach((f, i) => f(t / 2.4 + i * 0.25, st.phones > i * per ? 1 : 0.15));
      // ports fill in order: switch 1's free ports, then switch 2's; every switch in use has its uplink
      const used = (s2, j) => j === M.SW.ports - 1 ? st.ports > s2 * M.SW_FREE : s2 * M.SW_FREE + j < st.ports;
      sws[1].visible = st.ports > M.SW_FREE;
      ports.forEach(row => row.forEach(([p, c, s2, j]) => {
        const on = used(s2, j) && st.fade > 0.01, up = j === M.SW.ports - 1;
        p.material = on ? (up ? blue : red) : dark;
        c.visible = on && !up; if (c.visible) { const a = portPos(s2, j).setY(0.12); setRod(c, a, a.clone().add(V(0, 0, 0.9))); }
      }));
      ups2.forEach((m, s2) => { const on = used(s2, M.SW.ports - 1) && st.fade > 0.01; m.visible = on; if (on) setRod(m, portPos(s2, M.SW.ports - 1).setY(LIFT), R.clone().setY(LIFT)); });
    });
  }

  // ---------- 3.2 how data travel: same segment through the switch; another segment through the gateway ----------
  {
    const G = M.TRG, ox = ST.travel, k = 1, TR = M.TR;
    const at = (id, h = 0) => V(ox + G.at[id][0] * k, h, -G.at[id][1] * k);
    const ga = asm('segA', root, { title: `Segmento ${M.network(TR.src, TR.p)}/${TR.p}`, sub: "el emisor y un vecino" });
    const gb2 = asm('segB', root, { title: `Segmento ${M.network(TR.far, TR.p)}/${TR.p}`, sub: "el servidor" });
    const gr = asm('rtable', root, { title: "Enrutador y tabla de enrutamiento", sub: "red de destino → adónde enviar" });
    const grp = { A: ga, B: ga, SA: ga, R: gr, SB: gb2, C: gb2 };
    const NAME = { A: `Emisor ${TR.src}`, B: `Vecino ${TR.near}`, SA: "Interruptor", R: `Enrutador (puerta de enlace ${TR.gw})`, SB: "Interruptor", C: `Servidor ${TR.far}` };
    for (const id in G.at) device(grp[id], G.kind[id], at(id), NAME[id]);
    for (const [a, b] of G.links) cable(grp[b === 'R' ? a : b], at(a), at(b));
    pad(ga, ox - 4.2, 1.2, 4.8, 4.4, 'red', "Segmento de jugadores"); pad(gb2, ox + 4.3, 0.8, 3.4, 4.2, 'blue', "Segmento del personal");
    board(gr, ox + 0.2, 3.4, -3.6, 6.4, 1.9, "Tabla de enrutamiento");
    const fg = asm('frame', root, { title: "El paquete", sub: "IP de origen y de destino en su encabezado" });
    const pk = packet(fg, "Paquete");
    const paths = M.TR_PATHS.map(p => p.map(id => at(id, 0.5)));
    let st = M.travelAt(0);
    const dst = () => (st.k ? TR.far : TR.near);
    const atRouter = () => st.k === 1 && st.d > 0.36 && st.d < 0.7;
    labels.push(...listing(M.RTABLE.length + 1, i => (i === 0 ? "destination        send to" : `${M.RTABLE[i - 1][0].padEnd(19)}${M.RTABLE[i - 1][1]}`), [ox - 2.8, 4.1, -3.5], { now: () => (atRouter() ? M.lookup(TR.far) + 1 : -1) }),
      ...listing(3, i => (st.think > 0.5 ? [`yo ${TR.src}/${TR.p}  →  ${dst()}`, `¿misma red? ${M.sameNet(TR.src, dst(), TR.p) ? 'yes' : 'no'}`, M.sameNet(TR.src, dst(), TR.p) ? "enviar a su MAC, por el switch" : `enviar a la puerta de enlace ${TR.gw}`][i] : null), [ox - 8.4, 2.6, -0.6], { now: () => (st.think > 0.5 ? 2 : -1) }),
      mark(`${M.network(TR.src, TR.p)}/${TR.p}`, () => V(ox - 4.2, 0.05, 3.6), 'board'), mark(`${M.network(TR.far, TR.p)}/${TR.p}`, () => V(ox + 4.3, 0.05, 3.1), 'board'),
      live(() => (pk.visible ? pk.position.clone().add(V(0, 0.5, 0)) : null), () => `to ${dst()}`, "vec red"));
    ups.push(s => {
      st = M.travelAt(M.T(s, 'travel'));
      const p = paths[st.k];
      pk.visible = st.d > 0.001 && st.fade > 0.01;
      pk.position.copy(alongPts(p, st.d * polyLen(p))); pk.scale.setScalar(Math.max(st.fade, 0.01));
    });
  }

  // ---------- 3.2 segmenting: VLANs on one managed switch; a physically separate lab ----------
  {
    const ox = ST.seg, sx = ox - 3.2, n = M.VPORTS.length, px = j => sx - (n - 1) * 0.42 + j * 0.84;
    const vg = asm('vlans', root, { title: "Un switch administrable, tres VLAN", sub: M.VLANS.map(v => `${v.id} ${v.name}`).join(' · ') });
    part(vg, box(n * 0.84 + 0.8, 0.3, 0.9, 0.03), { pal: 'paper', tone: 'mid', name: "Switch administrable", pos: [sx, 0.15, -0.6] });
    const devs = M.VPORTS.map(([v, kind], j) => {
      const pal = M.VLANS[v].pal;
      part(vg, box(0.3, 0.14, 0.04, 0.01), { pal, tone: 'mid', name: `Puerto ${j + 1}: VLAN ${M.VLANS[v].id}`, pos: [px(j), 0.16, -0.13] });
      const at = V(px(j), 0, 2.2);
      device(vg, kind, at, `${({ desktop: "Computadora de empleado", laptop: "Laptop de empleado", voip: "Teléfono VoIP", printer: "Impresora" })[kind]} (VLAN ${M.VLANS[v].id})`);
      cable(vg, V(px(j), 0, -0.1), at.clone().add(V(0, 0, -0.4)), `Cable, VLAN ${M.VLANS[v].id}`, pal);
      return at;
    });
    const fg = asm('vlanframes', root, { title: "Tramas", sub: "cada una se queda dentro de su VLAN" });
    const frames = Array.from({ length: 3 }, () => packet(fg, "Marco", 'red', [0.36, 0.26, 0.26]));
    const lg = asm('physical', root, { title: "Un laboratorio de pruebas aparte", sub: "su propio switch y enrutador: segmentación física" });
    const lx = ox + 5.2;
    pad(lg, lx, 0.6, 4.6, 4.6, 'dark', "Laboratorio de pruebas");
    device(lg, 'router', V(lx, 0, -1.2), "Enrutador del laboratorio"); device(lg, 'switch', V(lx, 0, 0.4), "Switch del laboratorio");
    cable(lg, V(lx, 0, -1.2), V(lx, 0, 0.4));
    [-1.2, 1.2].forEach(dx => { device(lg, 'desktop', V(lx + dx, 0, 2.2), "Computadora del laboratorio"); cable(lg, V(lx, 0, 0.6), V(lx + dx, 0, 1.9)); });
    let st = M.segAt(0);
    labels.push(...M.VLANS.map((v, i) => { const js = M.VPORTS.map((p, j) => [p[0], j]).filter(([w]) => w === i).map(([, j]) => j); return mark(`VLAN ${v.id}`, () => V((px(js[0]) + px(js[js.length - 1])) / 2, -0.1, 3.4), i === 1 ? "vec blue" : i === 0 ? "vec red" : "vec grey"); }),
      mark("un switch físico", () => V(sx, 0.9, -0.9)), mark("laboratorio de pruebas: sin cable hacia el resto", () => V(lx, 0.05, 3.4), 'board'),
      live(() => V(sx - 3.2, 2.6, -1.4), () => `una trama de la VLAN ${M.VLANS[st.v].id} llega solo a los puertos de la VLAN ${M.VLANS[st.v].id}`, 'board'));
    ups.push(s => {
      st = M.segAt(M.T(s, 'seg'));
      const js = M.VPORTS.map((p, j) => [p[0], j]).filter(([w]) => w === st.v).map(([, j]) => j), src = js[0], S = V(px(src), 0.4, -0.6);
      const mat = shadeMat(M.VLANS[st.v].pal);
      frames.forEach((m, i) => {
        const to = js[i + 1], w = st.w;
        if (to === undefined || w > 0.94) { m.visible = i === 0 && w < 0.45 && w > 0.04; if (m.visible) { m.material = mat; m.position.copy(devs[src].clone().setY(0.4).lerp(S, M.ss(0.04, 0.45, w))); } return; }
        m.visible = w > 0.04; m.material = mat;
        m.position.copy(w < 0.45 ? devs[src].clone().setY(0.4).lerp(S, M.ss(0.04, 0.45, w)) : S.clone().lerp(devs[to].clone().setY(0.4), M.ss(0.5, 0.9, w)));
      });
    });
  }

  // ---------- 3.2 topologies: a star and a full mesh of six nodes; a cable fails in each, then the star's switch ----------
  {
    const ox = ST.topo, n = M.TOPO_N, r = 2.7, cs = [ox - 4.6, ox + 4.6];
    const pos = (c, i) => V(c + Math.sin(2 * Math.PI * i / n) * r, 0, Math.cos(2 * Math.PI * i / n) * r * 0.85);
    const sg = asm('star', root, { title: "Estrella", sub: `${M.STAR_LINKS} cables a un switch central` });
    const mg = asm('mesh', root, { title: "Malla completa", sub: `${M.MESH_LINKS} cables: cada nodo con todos los demás` });
    const hub = device(sg, 'switch', V(cs[0], 0, 0), "Switch central");
    const sn = Array.from({ length: n }, (_, i) => { device(sg, 'desktop', pos(cs[0], i), `Nodo ${i + 1}`); return cable(sg, pos(cs[0], i), V(cs[0], 0, 0), `Cable al nodo ${i + 1}`); });
    for (let i = 0; i < n; i++) device(mg, 'desktop', pos(cs[1], i), `Nodo ${i + 1}`);
    const ml = {};
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) ml[`${i}-${j}`] = cable(mg, pos(cs[1], i), pos(cs[1], j), `Cable ${i + 1}–${j + 1}`);
    const pg = asm('topopk', root, { title: "Tráfico", sub: "del nodo 1 al nodo 4" });
    const pks = [packet(pg, "Paquete en la estrella", 'red', [0.36, 0.26, 0.26]), packet(pg, "Paquete en la malla", 'red', [0.36, 0.26, 0.26])];
    const red = shadeMat('red'), dark = shadeMat('dark');
    let st = M.topoAt(0);
    const mk = (a, b) => `${Math.min(a, b)}-${Math.max(a, b)}`;
    labels.push(mark('star', () => V(cs[0], 0.05, r + 1.4), 'board'), mark("malla completa", () => V(cs[1], 0.05, r + 1.4), 'board'),
      live(() => (st.hub > 0.5 ? V(cs[0], 1.2, 0) : st.cut > 0.5 ? pos(cs[0], M.STAR_CUT).add(V(0, 1.5, 0)) : null), () => (st.hub > 0.5 ? "falló el switch: todos los nodos aislados" : "falló un cable: un nodo aislado"), "vec red"),
      live(() => (st.cut > 0.5 ? V(cs[1], 1.6, -r - 0.2) : null), () => (st.hub > 0.5 ? `${M.MESH_CUT.length} cables averiados: todos siguen conectados` : "falló un cable: ruta alterna"), "vec blue"));
    ups.push(s => {
      const t = M.T(s, 'topo'); st = M.topoAt(t);
      sn.forEach((c, i) => { c.visible = !(st.hub > 0.5) && !(i === M.STAR_CUT && st.cut > 0.5); });
      hub.traverse(o => { if (o.isMesh) o.material = st.hub > 0.5 ? red : shadeMat('paper'); });
      const down = M.MESH_CUT.slice(0, st.hub > 0.5 ? 2 : st.cut > 0.5 ? 1 : 0).map(([a, b]) => mk(a, b));
      for (const [key, m] of Object.entries(ml)) { m.visible = !down.includes(key); m.material = dark; }
      const f = M.frac(t / 3);
      const sp = [pos(cs[0], 0), V(cs[0], 0, 0), pos(cs[0], 3)].map(p => p.setY(0.45));
      pks[0].visible = st.hub < 0.5; pks[0].position.copy(alongPts(sp, f * polyLen(sp)));
      const via = down.includes(mk(0, 3)) ? [0, 2, 3] : [0, 3], mp = via.map(i => pos(cs[1], i).setY(0.45));
      pks[1].position.copy(alongPts(mp, f * polyLen(mp))); pks[1].material = via.length > 2 ? shadeMat('blue') : red;
    });
  }

  // ---------- 3.3 a DHCP pool leasing addresses to hosts; one static server; ipconfig to check ----------
  {
    const ox = ST.dhcp, PL = M.POOL, R = V(ox - 5.4, 0, -0.8);
    const dg = asm('dhcpsrv', root, { title: "Enrutador con un servidor DHCP", sub: `arrienda ${PL.first} – ${PL.last}` });
    device(dg, 'router', R, "Enrutador: servidor DHCP");
    const pg = asm('pool', root, { title: "El grupo de DHCP", sub: `${PL.size} direcciones para arrendar, ${PL.lease} h cada una` });
    board(pg, ox - 2.2, 2.3, -2.8, 6.2, 2.3, "grupo de DHCP");
    const slot = i => V(ox - 4.4 + (i % 4) * 1.46, 2.85 - Math.floor(i / 4) * 1.0, -2.72);
    const slots = M.POOL_ADDR.map((a, i) => { const m = part(pg, box(1.3, 0.5, 0.06, 0.02), { pal: 'paper', tone: 'mid', name: `Dirección del grupo ${a}` }); m.position.copy(slot(i)); m.userData.home = null; return m; });
    const lg = asm('leases', root, { title: "Hosts con DHCP", sub: "obtener una dirección IP automáticamente" });
    const hx = i => ox - 3.6 + i * 1.5;
    const hosts = Array.from({ length: M.DHCP_HOSTS }, (_, i) => device(lg, 'laptop', V(hx(i), 0, 1.9), `Host ${i + 1}`));
    const lease = packet(lg, "Concesión: una dirección, máscara y puerta de enlace", 'blue', [0.42, 0.28, 0.28]);
    const sv = device(dg, 'server', V(ox + 6, 0, -0.6), `Servidor, estática ${PL.static}`);
    hosts.forEach((h, i) => cable(lg, V(hx(i), 0, 1.5), R.clone().add(V(0.3, 0, 0.3)), "Cable"));
    cable(dg, V(ox + 6, 0, -0.6), R, "Cable");
    const ig = asm('ipcfg', root, { title: "ipconfig /all", sub: "verificar los ajustes" });
    board(ig, ox + 5.2, 3.0, -2.8, 6.4, 2.3, "salida de ipconfig");
    const red = shadeMat('red'), paper = shadeMat('paper');
    let st = M.dhcpAt(0);
    labels.push(...M.POOL_ADDR.flatMap((a, i) => two(() => slot(i).add(V(0, 0, 0.06)), () => `.${a.split('.')[3]}`, () => i < st.got, "val en rojo", 'val')),
      mark(`grupo ${PL.first} – ${PL.last}`, () => V(ox - 5.2, 3.75, -2.7), 'board'),
      mark(`static ${PL.static}`, () => V(ox + 6, 1.9, -0.6), "vec blue"),
      ...hosts.map((h, i) => live(() => (i < st.got ? V(hx(i), 1.25, 1.9) : null), () => `.${M.POOL_ADDR[i].split('.')[3]}`, "val en rojo")),
      ...listing(5, i => (st.got > 0 ? ["C:\\> ipconfig /all", `IPv4 Address. . . : ${M.POOL_ADDR[0]}`, `Subnet Mask . . . : ${PL.mask}`, `Default Gateway . : ${PL.gw}`, `Physical Address. : ${M.MAC1}`][i] : null), [ox + 2.3, 3.8, -2.7]));
    ups.push(s => {
      st = M.dhcpAt(M.T(s, 'dhcp'));
      slots.forEach((m, i) => { m.material = i < st.got && st.fade > 0.01 ? red : paper; });
      hosts.forEach((h, i) => scaleIn(h, i < st.got ? st.fade : i === st.got ? M.ss(0, 0.3, st.w) * st.fade : 0));
      const i = st.got;
      lease.visible = i < M.DHCP_HOSTS && st.w > 0.3 && st.w < 0.95 && st.fade > 0.01;
      if (lease.visible) arc(lease.position, R.clone().setY(0.5), V(hx(i), 0.5, 1.9), M.ss(0.3, 0.95, st.w), 1.2);
    });
  }

  // ---------- 3.3 same network? three addresses bit by bit under /24, /16 and /26 ----------
  {
    const ox = ST.mask, cw = 0.36, x0 = ox - 7.0, cx = i => x0 + i * 0.4 + Math.floor(i / 8) * 0.34, ys = [3.3, 2.5, 1.7, 0.6];
    const bg = asm('bits', root, { title: "Tres direcciones", sub: M.CMP.join(' · ') });
    board(bg, ox - 0.4, 2.0, -0.12, 15.8, 4.2, "Bits");
    const mg = asm('maskrow', root, { title: "La máscara de subred", sub: "unos: bits de red · ceros: bits de host" });
    const cells = ys.map((y, r) => Array.from({ length: 32 }, (_, i) => { const m = part(r < 3 ? bg : mg, box(cw, 0.56, 0.08, 0.02), { pal: 'paper', tone: 'mid', name: r < 3 ? `Dirección ${r + 1}, bit ${i + 1}` : `Bit ${i + 1} de la máscara` }); m.position.set(cx(i), y, 0); m.userData.home = null; return m; }));
    const B = M.CMP.map(a => M.bits32(M.ip(a)));
    const MAT = { paper: shadeMat('paper'), red: shadeMat('red'), blue: shadeMat('blue'), ink: shadeMat('ink'), base: shadeMat('base') };
    let st = M.maskAt(0);
    const mb = () => M.bits32(M.maskNum(st.p));
    const same = r => M.sameNet(M.CMP[0], M.CMP[r], st.p);
    labels.push(...ys.flatMap((y, r) => Array.from({ length: 32 }, (_, i) => live(() => V(cx(i), y, 0.08), () => (r < 3 ? B[r][i] : mb()[i]), 'val'))),
      ...M.CMP.map((a, r) => mark(a, () => V(x0 - 0.45, ys[r], 0.05), 'tick')),
      live(() => V(x0 - 0.45, ys[3], 0.05), () => `/${st.p} = ${M.mask(st.p)}`, 'tick'),
      ...[1, 2].flatMap(r => two(() => (st.show > 0.5 ? V(cx(31) + 0.6, ys[r], 0.05) : null), () => (same(r) ? "misma red que 1" : "red distinta"), () => same(r), "vec red", "vec grey")),
      ...[0, 1, 2, 3].map(o => live(() => V(cx(o * 8 + 3.5), 4.25, 0.05), () => `octet ${o + 1}`, 'tick')));
    ups.push(s => {
      st = M.maskAt(M.T(s, 'mask'));
      const m = mb(), upto = st.scan * st.p;
      cells[3].forEach((c, i) => { c.material = m[i] === '1' ? MAT.red : MAT.blue; });
      for (let r = 0; r < 3; r++) cells[r].forEach((c, i) => {
        const net = i < st.p, seen = i < upto;
        c.material = !net ? MAT.base : !seen ? MAT.paper : B[r][i] !== B[0][i] ? MAT.ink : MAT.red;
      });
    });
  }

  // ---------- 3.3 building a LAN: console in, configure, connect, verify with ping ----------
  {
    const ox = ST.build, R = V(ox - 2.6, 0, -1.8), SW = V(ox + 0.4, 0, -0.2), W = V(ox + 4, 0, -1.4), C = V(ox - 5, 0, 1.6);
    const ends = [V(ox - 0.8, 0, 2.2), V(ox + 2, 0, 2.2)];
    const hw = asm('lanhw', root, { title: "La LAN", sub: "enrutador, switch, WAP y dispositivos finales" });
    device(hw, 'router', R, `Enrutador: puerta de enlace ${M.GW1}`); device(hw, 'switch', SW, `Switch ${M.SW_IP}`); device(hw, 'wap', W, `WAP ${M.WAP_IP}`);
    ends.forEach((p, i) => device(hw, i ? 'laptop' : 'desktop', p, i ? "Dispositivo final: laptop (DHCP)" : "Dispositivo final: computadora de escritorio"));
    const cabs = [[R, SW], [SW, W], [SW, ends[0]], [SW, ends[1]]].map(([a, b]) => cable(hw, a, b));
    const wr = rings(hw, W.clone().setY(0.62), { pal: 'blue', R: 2.0 });
    const cg = asm('console', root, { title: "La consola de administración", sub: "una laptop en el cable de consola del switch" });
    device(cg, 'laptop', C, "Laptop de consola");
    const cc = rod(cg, { r: 0.04, pal: 'blue', tone: 'mid', name: "Cable de consola" });
    board(cg, ox - 3.9, 3.1, -3.2, 10, 2.8, 'CLI');
    const pg = asm('ping', root, { title: "ping", sub: "paquetes ICMP, y las respuestas" });
    const echo = packet(pg, "solicitud de eco ICMP", 'red', [0.34, 0.24, 0.24]), reply = packet(pg, "respuesta de eco ICMP", 'blue', [0.34, 0.24, 0.24]);
    let st = M.buildAt(0);
    const pathE = [ends[0], SW, R].map(p => p.clone().setY(0.45));
    labels.push(live(() => V(ox - 8.6, 0.05, 3.6), () => `paso ${st.step + 1} de ${M.STEPS.length}: ${M.STEPS[st.step]}`, 'board'),
      ...listing(M.CLI.length, i => (st.step === 2 && i <= Math.floor(st.w * M.CLI.length) ? M.CLI[i] : st.step > 2 && st.step < 6 ? M.CLI[i] : null), [ox - 8.6, 4.2, -3.1], { now: () => (st.step === 2 ? Math.min(M.CLI.length - 1, Math.floor(st.w * M.CLI.length)) : -1) }),
      ...listing(M.PING.length, i => (st.step === 6 && i <= Math.floor(st.w * 3) ? M.PING[i] : null), [ox - 8.6, 4.2, -3.1]),
      mark(`gateway ${M.GW1}`, () => R.clone().add(V(0, 1.1, 0))), mark(`switch ${M.SW_IP}`, () => SW.clone().add(V(0, 0.75, -0.6))),
      live(() => (st.step >= 4 ? W.clone().add(V(0, 1.3, 0)) : null), () => `${M.SSIDS[0].name} · ${M.SSIDS[0].sec}`, 'mark'),
      live(() => (st.step >= 5 ? ends[1].clone().add(V(0, -0.2, 1.2)) : null), () => "obtener una dirección automáticamente"));
    ups.push(s => {
      const t = M.T(s, 'build'); st = M.buildAt(t);
      cabs.forEach((m, i) => { m.visible = st.step > 1 || (st.step === 1 && st.w > i * 0.22); });
      setRod(cc, C.clone().setY(LIFT), SW.clone().setY(LIFT)); cc.visible = st.step >= 2 && st.step <= 5;
      wr(t / 2, st.step >= 4 ? 1 : 0);
      const L = polyLen(pathE), f = st.step === 6 ? M.frac(st.w * 3) : -1;
      echo.visible = f >= 0 && f < 0.5; reply.visible = f >= 0.5;
      if (echo.visible) echo.position.copy(alongPts(pathE, f * 2 * L));
      if (reply.visible) reply.position.copy(alongPts([...pathE].reverse(), (f - 0.5) * 2 * L));
    });
  }

  // ---------- 3.3 one WAP, two SSIDs: the guest gets out to the internet, not into the internal network ----------
  {
    const ox = ST.guest, W = V(ox - 2.4, 0, 0.2), R = V(ox + 0.6, 0, -2.4), I = V(ox + 5, 0, -3.6), SV = V(ox + 5.4, 0, 1.0), wx = ox + 3.2;
    const sg = asm('ssids', root, { title: "Un WAP, dos SSID", sub: M.SSIDS.map(s => `${s.name} (${s.sec})`).join(' · ') });
    device(sg, 'wap', W, "Punto de acceso inalámbrico"); device(sg, 'router', R, "Enrutador"); device(sg, 'cloud', I, "Internet");
    cable(sg, W, R); cable(sg, R, I);
    const rInt = rings(sg, W.clone().setY(0.62), { pal: 'blue', R: 2.6 }), rGst = rings(sg, W.clone().setY(0.62), { pal: 'red', R: 2.6 });
    const ig = asm('internal', root, { title: "La red interna", sub: `${M.SSIDS[0].name}: se configura primero; WPA3; WPS desactivado` });
    device(ig, 'laptop', V(ox - 6, 0, -1.6), "Laptop del personal (SSID interno)");
    device(ig, 'server', SV, "Servidor de archivos interno");
    cable(ig, R, SV.clone().add(V(-0.4, 0, 0)));
    wall(ig, wx, 0.9, 3.4, "Aislamiento de invitados: sin acceso a la red interna");
    const gg = asm('guestnet', root, { title: "Un dispositivo de invitado", sub: `${M.SSIDS[1].name}: solo internet` });
    const ph = device(gg, 'phone', V(ox - 6, 0, 2.2), "Teléfono de invitado (SSID de invitados)");
    const pk = packet(gg, "Paquete de invitado");
    const cg = asm('guestcfg', root, { title: "Ajustes de la red de invitados", sub: "SSID aparte y límites adicionales" });
    board(cg, ox - 4.2, 3.1, -3.4, 7.4, 2.7, "Ajustes de la red de invitados");
    const cfg = [`SSID      ${M.SSIDS[1].name}`, `security  ${M.SSIDS[1].sec}, strong password`, `devices   at most ${M.GUEST.devices}`, `hours     ${M.GUEST.hours}`, "portal    log in, agree to terms", "internal  access disabled"];
    const toNet = [ph.position.clone(), W, R, I].map(p => p.clone().setY(0.6)), toSv = [ph.position.clone(), W, R, V(wx - 0.3, 0, -0.4)].map(p => p.clone().setY(0.6));
    let st = M.guestAt(0);
    labels.push(...listing(cfg.length, i => cfg[i], [ox - 7.6, 4.1, -3.3]),
      mark(M.SSIDS[0].name, () => V(ox - 6, 1.4, -1.6), "vec blue"), mark(M.SSIDS[1].name, () => V(ox - 6, 1.4, 2.2), "vec red"),
      live(() => (st.a > 0.95 && st.b < 0.05 ? I.clone().add(V(0, 1.9, 0)) : null), () => "internet: alcanzado", "vec red"),
      live(() => (st.bounce > 0.3 ? V(wx, 1.9, -0.4) : null), () => "interno: bloqueado", "vec grey"), mark("internet", () => I.clone().add(V(1.6, 0.4, 0))));
    ups.push(s => {
      const t = M.T(s, 'guest'); st = M.guestAt(t);
      rInt(t / 2.8); rGst(t / 2.8 + 0.5);
      if (st.b < 0.01) { pk.visible = st.a > 0.01 && st.a < 0.99; pk.position.copy(alongPts(toNet, st.a * polyLen(toNet))); }
      else { const L = polyLen(toSv); pk.visible = st.fade > 0.01; pk.position.copy(alongPts(toSv, (st.b - st.bounce * 0.35) * L)); if (st.bounce > 0) pk.position.y = 0.6 - st.bounce * 0.4; }
      pk.scale.setScalar(Math.max(0.01, 1 - st.bounce * 0.7));
    });
  }

  // ---------- 3.4 an unknown device on an unused port moves laterally; the controls stop it ----------
  {
    const ox = ST.threat, SWp = V(ox - 4, 0, -0.6), AS = V(ox + 3.6, 0, -1.2), PR = V(ox + 4.4, 0, 1.6), D = [V(ox - 6, 0, 1.8), V(ox - 4, 0, 2.2)], X = V(ox - 1.6, 0, 2.6);
    const sg = asm('segs', root, { title: "Dos segmentos", sub: "usuarios · administración" });
    pad(sg, ox - 4.2, 0.6, 5.6, 5, 'blue', "Segmento de usuarios"); pad(sg, ox + 4, 0.2, 4.6, 5, 'red', "Segmento de administración");
    device(sg, 'switch', SWp, "Switch de usuarios"); device(sg, 'server', AS, "Servidor de administración"); device(sg, 'printer', PR, "Impresora");
    D.forEach((p, i) => { device(sg, 'desktop', p, `Computadora de usuario ${i + 1}`); cable(sg, p, SWp); });
    cable(sg, SWp, V(ox - 0.2, 0, -0.6), "Cable al límite");
    const wg = asm('walls', root, { title: "El límite entre segmentos", sub: "reglas de firewall entre subredes" });
    wall(wg, ox, -1.85, 1.9, "Reglas del firewall"); wall(wg, ox, 1.95, 1.9, "Reglas del firewall");
    const plug = wall(wg, ox, 0.05, 2.1, "Denegar por defecto"); plug.userData.home = null;
    const ig = asm('intruder', root, { title: "Un dispositivo desconocido", sub: "en un puerto sin uso que se dejó activo" });
    const lap = device(ig, 'laptop', X, "Laptop desconocida", 'red');
    const xc = rod(ig, { r: 0.04, pal: 'red', tone: 'mid', name: "Cable a un puerto sin uso" });
    const port = part(ig, box(0.16, 0.1, 0.04, 0.01), { pal: 'red', tone: 'mid', name: "Puerto de switch sin uso", pos: [SWp.x + 0.84, 0.14, SWp.z + 0.43] });
    const bad = packet(ig, "Movimiento lateral"), good = packet(sg, "Trabajo de impresión: permitido", 'blue', [0.4, 0.28, 0.28]);
    const toAdmin = [V(SWp.x + 0.84, 0.5, SWp.z + 0.4), V(ox - 0.2, 0.5, -0.6), V(ox + 0.6, 0.5, -0.4), AS.clone().setY(0.6)], toPr = [D[1].clone().setY(0.5), SWp.clone().setY(0.5), V(ox - 0.2, 0.5, -0.6), PR.clone().setY(0.5)];
    const dark = shadeMat('dark'), red = shadeMat('red');
    let st = M.threatAt(0);
    labels.push(mark('users', () => V(ox - 4.2, 0.05, 3.4), 'board'), mark('admin', () => V(ox + 4, 0.05, 3.0), 'board'),
      live(() => (st.ctl < 0.5 ? V(ox, 1.9, 0.05) : null), () => "regla débil: una brecha", "vec red"),
      live(() => (st.ctl > 0.5 ? V(ox, 2.0, 0.05) : null), () => "denegar por defecto · impresión permitida", "vec blue"),
      live(() => (st.ctl > 0.5 ? V(SWp.x + 0.84, 0.8, SWp.z + 0.4) : st.plug > 0.5 ? V(SWp.x + 0.84, 0.8, SWp.z + 0.4) : null), () => (st.ctl > 0.5 ? "puerto puesto en inactivo" : "puerto sin uso, activo"), "vec red"));
    ups.push(s => {
      st = M.threatAt(M.T(s, 'threat'));
      const on = st.fade > 0.01;
      lap.visible = on && st.ctl < 0.99; lap.position.copy(X.clone().add(V(0, 0, 1.6 * (1 - st.plug))));
      xc.visible = on && st.plug > 0.98 && st.ctl < 0.5; setRod(xc, lap.position.clone().setY(LIFT), V(SWp.x + 0.84, LIFT, SWp.z + 0.45));
      port.material = st.ctl > 0.5 ? dark : red;
      scaleIn(plug, st.ctl); plug.scale.set(1, Math.max(st.ctl, 0.001), 1); plug.position.y = 0.75 * st.ctl;
      bad.visible = on && st.move > 0.01 && st.move < 0.99 && st.ctl < 0.5; if (bad.visible) bad.position.copy(alongPts(toAdmin, st.move * polyLen(toAdmin)));
      good.visible = on && st.print > 0.01 && st.print < 0.99; if (good.visible) good.position.copy(alongPts(toPr, st.print * polyLen(toPr)));
    });
  }

  // ---------- 3.4 subnetting 192.168.1.0/24: one network, two /25s, then /27 and /28 sized to the hosts ----------
  {
    const ox = ST.subnet, n = M.SUB.total, cs = 0.46, x0 = ox - 7.5 * cs - 1.2;
    const gg = asm('grid', root, { title: `${M.SUB.net}/${M.SUB.p}`, sub: `${M.SUB.total} direcciones, un mosaico cada una` });
    const tiles = Array.from({ length: n }, (_, i) => { const m = part(gg, box(0.4, 0.1, 0.4, 0.02), { pal: 'paper', tone: 'lo', name: `${M.add(M.SUB.net, i)}` }); m.userData.home = null; return m; });
    const MAT = { paper: shadeMat('paper'), red: shadeMat('red'), blue: shadeMat('blue'), dark: shadeMat('dark'), base: shadeMat('base', { opacity: 0.3 }) };
    const A = M.SUB_A, B = M.SUB_B, aOff = 0, bOff = A.size;
    let st = M.subnetAt(0);
    const posOf = i => V(x0 + (i % 16) * cs, 0.05, -3.6 + Math.floor(i / 16) * cs + (i >= n / 2 ? 0.7 * (st.a - st.b) : 0));
    const kind = i => {
      if (st.k === 0) return i === 0 ? 'red' : i === n - 1 ? 'blue' : 'paper';
      if (st.k === 1) return i === 0 || i === n / 2 ? 'red' : i === n / 2 - 1 || i === n - 1 ? 'blue' : 'paper';
      const inA = i >= aOff && i < aOff + A.size, inB = i >= bOff && i < bOff + B.size;
      if (!inA && !inB) return 'base';
      const o = inA ? i - aOff : i - bOff, size = inA ? A.size : B.size, h = inA ? A.h : B.h;
      return o === 0 ? 'red' : o === size - 1 ? 'blue' : o <= Math.round(h * st.fill) ? 'dark' : 'paper';
    };
    labels.push(live(() => posOf(0).add(V(-1.1, 0.1, 0)), () => (st.k < 2 ? `.0 network` : `A .0`), "vec red"),
      live(() => (st.k < 2 ? posOf(n - 1).add(V(1.4, 0.1, 0)) : null), () => '.255 broadcast', "vec blue"),
      live(() => (st.k === 1 ? posOf(n / 2 - 1).add(V(1.4, 0.1, 0)) : null), () => `.127 broadcast`, "vec blue"),
      live(() => (st.k === 1 ? posOf(n / 2).add(V(-1.4, 0.1, 0)) : null), () => `.128 network`, "vec red"),
      live(() => (st.k === 2 ? posOf(A.size - 1).add(V(1.6, 0.1, 0)) : null), () => `A: /${A.p} · .${A.net.split('.')[3]}–.${A.bc.split('.')[3]} · ${A.h} hosts`, "vec red"),
      live(() => (st.k === 2 ? posOf(bOff + B.size - 1).add(V(1.6, 0.1, 0)) : null), () => `B: /${B.p} · .${B.net.split('.')[3]}–.${B.bc.split('.')[3]} · ${B.h} hosts`, "vec blue"),
      live(() => V(x0 - 0.2, 0.05, 4.9), () => (st.k === 0 ? `/${M.SUB.p}: ${M.SUB.total} addresses, ${M.SUB.usable} usable` : st.k === 1 ? `/${M.SUB.half} (${M.mask(M.SUB.half)}): two subnets of ${M.usable(32 - M.SUB.half)} hosts` : `bloques más pequeños: ${A.h} + 2 → ${A.size}, ${B.h} + 2 → ${B.size}`), 'board'));
    ups.push(s => {
      st = M.subnetAt(M.T(s, 'subnet'));
      tiles.forEach((m, i) => { m.position.copy(posOf(i)); m.material = MAT[kind(i)]; m.visible = st.fade > 0.01; m.scale.set(1, Math.max(st.fade, 0.01), 1); });
    });
  }

  // ---------- 3.5 a CAM table flooded until the switch fails open; then MAC filtering on the port ----------
  {
    const ox = ST.mac, SWp = V(ox, 0, -0.4), H = [V(ox - 4.4, 0, 2.2), V(ox - 1.5, 0, 2.6), V(ox + 1.5, 0, 2.6)], X = V(ox + 4.4, 0, 2.2);
    const port = j => V(SWp.x - 0.84 + j * 0.24, 0.14, SWp.z + 0.42);
    const sg = asm('camsw', root, { title: "Un switch y tres hosts", sub: "puertos 1–3" });
    device(sg, 'switch', SWp, "Interruptor");
    H.forEach((p, i) => { device(sg, 'desktop', p, `Host en el puerto ${i + 1}`); cable(sg, port(i), p.clone().add(V(0, 0, -0.4)), `Cable, puerto ${i + 1}`); });
    const fr = [packet(sg, "Trama para el puerto 3", 'blue', [0.36, 0.26, 0.26]), ...[0, 1, 2].map(() => packet(sg, "Copia inundada de la trama", 'red', [0.36, 0.26, 0.26]))];
    const fg = asm('flood', root, { title: "El atacante en el puerto 4", sub: "tramas con direcciones MAC inventadas" });
    device(fg, 'laptop', X, "Laptop del atacante", 'red'); cable(fg, port(3), X.clone().add(V(0, 0, -0.4)), "Cable, puerto 4");
    const fl = Array.from({ length: 5 }, () => packet(fg, "Trama, MAC de origen inventada", 'red', [0.26, 0.2, 0.2]));
    const lock = part(fg, new THREE.TorusGeometry(0.22, 0.05, 8, 24), { pal: 'ink', tone: 'hi', name: "Filtro MAC: una dirección aprobada", pos: [port(3).x, 0.5, port(3).z + 0.1] }); lock.userData.home = null;
    const cg = asm('cam', root, { title: "La tabla CAM", sub: `dirección MAC → puerto, ${M.CAM.size} entradas` });
    board(cg, ox - 2.4, 3.2, -2.8, 7.2, 3.8, "Tabla CAM");
    let st = M.macAt(0);
    labels.push(...listing(M.CAM.size + 1, i => { const rows = M.camRows(st); return i === 0 ? "MAC address          port" : rows[i - 1] ? `${rows[i - 1][1]}    ${rows[i - 1][0]}` : null; }, [ox - 5.6, 4.8, -2.7], { now: () => (st.flood > 0.99 && st.sec < 0.5 ? M.CAM.size : -1) }),
      live(() => V(ox - 5.6, 0.05, 4.0), () => (st.sec > 0.5 ? "puerto 4 filtrado: una MAC aprobada; las demás se descartan" : st.open >= 0 ? "tabla llena: falla abierta, cada trama a cada puerto" : st.flood > 0.01 ? "Inundación de MAC" : "normal: una trama va solo a su puerto"), 'board'),
      ...[1, 2, 3, 4].map(j => mark(`${j}`, () => port(j - 1).add(V(0, 0.42, 0.2)), 'tick')));
    ups.push(s => {
      st = M.macAt(M.T(s, 'mac'));
      const S = SWp.clone().setY(0.5), to = i => (i === 3 ? X : H[i]).clone().setY(0.5).add(V(0, 0, -0.4)), from = H[0].clone().setY(0.5).add(V(0, 0, -0.4));
      const f = st.frame >= 0 ? st.frame : st.open;
      fr.forEach(m => { m.visible = false; });
      if (f >= 0 && st.fade > 0.01) {
        if (f < 0.45) { fr[0].visible = true; fr[0].position.copy(from.clone().lerp(S, f / 0.45)); }
        else { const g = M.smooth((f - 0.45) / 0.5); fr[0].visible = true; fr[0].position.copy(S.clone().lerp(to(2), g)); if (st.open >= 0) [1, 3].forEach((i, k) => { fr[k + 1].visible = true; fr[k + 1].position.copy(S.clone().lerp(to(i), g)); }); }
      }
      fl.forEach((m, k) => {
        const g = st.flood > 0.01 && st.flood < 0.99 ? M.frac(st.u * 40 + k / 5) : st.drop >= 0 ? M.frac(st.drop + k / 5) : -1;
        m.visible = g >= 0 && st.fade > 0.01; if (!m.visible) return;
        if (st.sec > 0.5) { m.position.copy(to(3).lerp(port(3).setY(0.5), Math.min(g * 1.6, 1))); m.position.y -= Math.max(0, g * 1.6 - 1) * 0.8; }
        else m.position.copy(to(3).lerp(S, g));
      });
      scaleIn(lock, st.sec);
    });
  }

  // ---------- 3.5 firewalls: perimeter, a screened subnet, an internal firewall, a host-based firewall ----------
  {
    const ox = ST.fw, I = V(ox - 8, 0, -0.4), Wp = ox - 5.2, Wi = ox + 0.4, WS = V(ox - 2.4, 0, -0.6), L = V(ox + 3.6, 0, 0);
    const pg = asm('perimeter', root, { title: "Firewall de perímetro", sub: "el límite con internet" });
    device(pg, 'cloud', I, "Internet"); wall(pg, Wp, 0.4, 6, "Firewall de perímetro", 1.8);
    const dg = asm('dmz', root, { title: "Subred protegida (DMZ)", sub: "servicios de cara al público, menor seguridad" });
    pad(dg, ox - 2.4, 0.4, 4.4, 5.2, 'dark', "Subred protegida"); device(dg, 'server', WS, "Servidor web público");
    const ig = asm('internalfw', root, { title: "Firewall interno y LAN", sub: "dispositivos sensibles aislados" });
    wall(ig, Wi, 0.4, 6, "Firewall interno", 1.8); pad(ig, L.x + 0.6, 0.4, 5, 5.2, 'blue', "LAN interna");
    device(ig, 'switch', L, "Interruptor"); device(ig, 'server', V(L.x + 2, 0, -1.6), "Servidor de RR. HH."); [-1, 1].forEach(dx => { device(ig, 'desktop', V(L.x + dx * 1.2, 0, 2.2), "Computadora del personal"); cable(ig, L, V(L.x + dx * 1.2, 0, 1.9)); });
    cable(ig, L, V(L.x + 2, 0, -1.6));
    const hg = asm('hostfw', root, { title: "Firewall basado en el host", sub: "software en una laptop que se mueve entre redes" });
    const lp = V(ox - 7.4, 0, 3.6);
    device(hg, 'laptop', lp, "Laptop itinerante");
    part(hg, cyl(0.95, 1.1, 40), { pal: 'blue', tone: 'lo', name: "Firewall basado en el host", pos: [lp.x, 0.55, lp.z], mat: shadeMat('blue', { opacity: 0.16 }) });
    const pk = [packet(pg, "Solicitud HTTPS al servidor web", 'blue'), packet(dg, "Paquete de la DMZ a la LAN"), packet(hg, "Paquete no deseado hacia la laptop")];
    let st = M.fwAt(0);
    const P1 = [I.clone().setY(0.7), WS.clone().setY(0.7)], P2 = [WS.clone().setY(0.7), V(Wi - 0.2, 0.7, -0.4)], P3 = [V(ox - 5.4, 0.7, 3.0), lp.clone().setY(0.7).add(V(1.0, 0, -0.2))];
    const bounce = (pts, u) => { const a = M.ss(0, 0.7, u), b = M.ss(0.72, 1, u); return alongPts(pts, (a - b * 0.4) * polyLen(pts)).setY(0.7 - b * 0.5); };
    labels.push(mark("firewall de perímetro", () => V(Wp, 2.2, -2.4), "vec red"), mark("subred protegida (DMZ)", () => V(ox - 2.4, 0.05, 3.4), 'board'),
      mark("firewall interno", () => V(Wi, 2.2, -2.4), "vec red"), mark("LAN interna", () => V(L.x + 0.6, 0.05, 3.4), 'board'), mark('host-based', () => lp.clone().add(V(0, 1.5, 0)), "vec blue"),
      live(() => (st.b > 0.75 && st.c < 0.01 ? V(Wi, 1.4, 0.4) : null), () => "denegado: movimiento lateral", "vec grey"),
      live(() => (st.a > 0.95 && st.b < 0.01 ? WS.clone().add(V(0, 2, 0)) : null), () => "permitido: HTTPS 443", "vec blue"));
    ups.push(s => {
      st = M.fwAt(M.T(s, 'fw'));
      pk[0].visible = st.a > 0.01 && st.b < 0.01; pk[0].position.copy(alongPts(P1, st.a * polyLen(P1)));
      pk[1].visible = st.b > 0.01 && st.c < 0.01; pk[1].position.copy(bounce(P2, st.b));
      pk[2].visible = st.c > 0.01 && st.fade > 0.01; pk[2].position.copy(bounce(P3, st.c));
    });
  }

  // ---------- 3.5 an ACL: each packet checked against the rules top to bottom; the first match decides ----------
  {
    const ox = ST.acl, SV = V(ox + 4.6, 0, -0.2);
    const wg = asm('aclwall', root, { title: "El firewall", sub: "tráfico entrante" });
    wall(wg, ox, 0, 4.4, "Muro de separación", 1.6); device(wg, 'server', SV, "Servidor"); device(wg, 'cloud', V(ox - 7.4, 0, -0.4), "Fuera");
    const rg = asm('aclrules', root, { title: "La ACL", sub: "de arriba abajo; gana la primera coincidencia" });
    board(rg, ox - 0.6, 3.6, -2.8, 9.4, 2.6, "Lista de control de acceso");
    const pg = asm('aclpk', root, { title: "Paquetes entrantes", sub: M.ACL_PK.map(p => p[2]).join(' · ') });
    const pk = packet(pg, "Paquete entrante", 'red', [0.6, 0.4, 0.36]);
    const blue = shadeMat('blue'), red = shadeMat('red');
    let st = M.aclAt(0);
    const hit = () => { const [pr, p] = M.ACL_PK[st.k]; return M.firstMatch(M.ACL, pr, p); };
    const allow = () => M.ACL[hit()][1] === 'ALLOW';
    labels.push(...listing(M.ACL.length, i => M.aclText(M.ACL[i]), [ox - 4.9, 4.4, -2.7], { now: () => (st.check > 0.5 ? hit() : -1) }),
      live(() => (pk.visible ? pk.position.clone().add(V(0, 0.55, 0)) : null), () => `${M.ACL_PK[st.k][0]} ${M.ACL_PK[st.k][1]} · ${M.ACL_PK[st.k][2]}`, 'val'),
      ...two(() => (st.check > 0.5 ? V(ox, 2.1, 0.4) : null), () => `regla ${M.ACL[hit()][0]}: ${M.ACL[hit()][1]}`, allow, "vec blue", "vec red"));
    ups.push(s => {
      st = M.aclAt(M.T(s, 'acl'));
      const A = V(ox - 6.2, 0.6, 0), Wf = V(ox - 0.5, 0.6, 0);
      pk.visible = st.fade > 0.01; pk.scale.setScalar(Math.max(st.fade, 0.01));
      if (st.go < 0.01) pk.position.copy(A.clone().lerp(Wf, st.x));
      else if (allow()) pk.position.copy(Wf.clone().add(V(1, 0, 0)).lerp(SV.clone().setY(0.6).add(V(-0.6, 0, 0.2)), st.go));
      else { pk.position.copy(Wf.clone().lerp(A, st.go * 0.4)); pk.position.y = 0.6 - st.go * 0.45; }
      pk.material = st.check > 0.5 ? (allow() ? blue : red) : shadeMat('paper');
    });
  }

  // ---------- 3.6 three faults found and fixed: a full DHCP pool, a weak signal, unstable power ----------
  {
    const ox = ST.fix, xs = [ox - 7.4, ox, ox + 7.2];
    // a full pool; the next host gives itself an APIPA address; the pool is expanded
    const dg = asm('fixdhcp', root, { title: "Un grupo de DHCP lleno", sub: "el siguiente host recibe una dirección APIPA" });
    const R = V(xs[0] - 1.8, 0, -0.4);
    device(dg, 'router', R, "Enrutador: servidor DHCP");
    const nS = M.FIX_POOL.size + M.FIX_POOL.grow;
    const sl = Array.from({ length: nS }, (_, i) => { const m = part(dg, box(0.5, 0.3, 0.06, 0.02), { pal: 'red', tone: 'mid', name: i < M.FIX_POOL.size ? "Dirección arrendada" : "Agregada al grupo" }); m.position.set(xs[0] - 0.6 + (i % 6) * 0.6, 1.6 - Math.floor(i / 6) * 0.42, -2.2); m.userData.home = null; return m; });
    board(dg, xs[0] + 0.9, 1.4, -2.3, 4.0, 1.2, "Grupo");
    const nh = device(dg, 'laptop', V(xs[0] + 0.6, 0, 1.8), "Host nuevo");
    // a WAP behind a wall, moved into the open
    const wg = asm('fixwifi', root, { title: "Señal inalámbrica débil", sub: `por debajo de ${M.neg(M.SIGNAL.limit)} dBm: demasiado lejos o bloqueada` });
    const W0 = V(xs[1] - 2.2, 0, -2.2), W1 = V(xs[1] + 0.4, 0, -0.2);
    const wap = device(wg, 'wap', W0, "Punto de acceso inalámbrico"); wap.userData.home = null;
    wall(wg, xs[1] - 0.8, -1.6, 2.6, "Muro de concreto", 1.4).rotation.y = Math.PI / 2;
    device(wg, 'laptop', V(xs[1] + 1.6, 0, 1.8), "Laptop con un analizador de señal");
    const wr = rings(wg, W0.clone().setY(0.62), { pal: 'red', R: 2.6 });
    // a power log with dips; a UPS steadies it
    const pg = asm('fixpower', root, { title: "Energía inestable", sub: `${M.POWER.lo}–${M.POWER.hi} V en un sistema de ${M.POWER.nominal} V` });
    const uy = 0.07, B = graphBoard(pg, { at: [xs[2] - 2.8, 0.3 - 95 * uy, -2.4], x: [0, 12], y: [95, 130], unit: [0.48, uy], grid: [1, 5], ticks: [2, 5], axes: false });
    [M.POWER.lo, M.POWER.hi].forEach(v => { const m = rod(pg, { r: 0.02, pal: 'blue', tone: 'mid', name: `límite de ${v} V` }); setRod(m, B.P(0, v, 0.03), B.P(12, v, 0.03)); });
    const dots = M.POWER.log.map((v, i) => { const d = dot(pg, { r: 0.1, pal: v < M.POWER.lo || v > M.POWER.hi ? 'red' : 'ink', name: `${v} V a los ${i + 1} s` }); d.userData.home = null; return d; });
    const ups3 = device(pg, 'ups', V(xs[2] + 3.2, 0, 0.6), "Fuente de alimentación ininterrumpida (UPS)"); device(pg, 'switch', V(xs[2], 0, 0.6), "Interruptor");
    let st = M.fixAt(0);
    const fixed = i => st.k === i && st.fix > 0.5;
    labels.push(...listing(2, i => (st.k === 0 ? ["C:\\> ipconfig", `IPv4 Address: ${fixed(0) ? M.add(M.POOL.first, M.POOL.size) : M.APIPA}`][i] : null), [xs[0] - 2.4, 3.1, -2.3]),
      ...two(() => (st.k === 0 ? V(xs[0] + 0.6, 1.4, 1.8) : null), () => (fixed(0) ? "grupo ampliado: arrendada" : "APIPA: sin concesión de DHCP"), () => fixed(0), "vec blue", "vec red"),
      ...two(() => (st.k === 1 ? V(xs[1] + 1.6, 1.4, 1.8) : null), () => `${M.neg(fixed(1) ? M.SIGNAL.moved : M.SIGNAL.far)} dBm`, () => fixed(1), "vec blue", "vec red"),
      live(() => (st.k === 1 ? V(xs[1] - 2.6, 0.05, 3.2) : null), () => (fixed(1) ? "WAP movido de detrás del muro" : `por debajo de ${M.neg(M.SIGNAL.limit)} dBm: débil`), 'board'),
      live(() => (st.k === 2 ? V(xs[2] - 2.8, 3.4, -2.3) : null), () => (fixed(2) ? "con un UPS: estable" : `${M.POWER.dips} caídas por debajo de ${M.POWER.lo} V`), 'board'),
      ...["1 · Grupo de DHCP agotado", "2 · Señal inalámbrica débil", "3 · Energía inestable"].map((h, i) => mark(h, () => V(xs[i] - 2.4, 0.05, 4.4), 'board')),
      ...B.tickLabels({ xName: "tiempo (s)", yName: 'volts' }), mark(`${M.POWER.lo}`, () => B.P(12, M.POWER.lo).add(V(0.5, 0, 0)), 'tick'), mark(`${M.POWER.hi}`, () => B.P(12, M.POWER.hi).add(V(0.5, 0, 0)), 'tick'));
    ups.push(s => {
      const t = M.T(s, 'fix'); st = M.fixAt(t);
      const on = i => (st.k === i ? st.fade : 0);
      // station 1: the pool's extra slots appear when it is expanded; the host comes in each time
      const grow = st.k === 0 ? st.fix * st.fade : 0;
      sl.forEach((m, i) => { if (i < M.FIX_POOL.size) return; scaleIn(m, grow); m.material = shadeMat(fixed(0) && i === M.FIX_POOL.size ? 'red' : 'paper'); });
      scaleIn(nh, on(0) * M.ss(0, 0.2, st.w));
      // station 2: the WAP slides out from behind the wall
      const g = st.k === 1 ? st.fix * st.fade : 0;
      wap.position.copy(W0.clone().lerp(W1, g));
      wr(t / 2, 1, 2.6, wap.position.clone().setY(0.62));
      // station 3: readings dip, then steady at nominal with the UPS
      const u = st.k === 2 ? st.fix * st.fade : 0;
      dots.forEach((d, i) => { const v = M.POWER.log[i] + (M.POWER.nominal - M.POWER.log[i]) * u; putAt(B, d, i + 0.5, v, 0.08); d.material = shadeMat(v < M.POWER.lo ? 'red' : 'ink'); });
      scaleIn(ups3, u > 0.02 ? u : 0.001); ups3.visible = u > 0.02;
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
