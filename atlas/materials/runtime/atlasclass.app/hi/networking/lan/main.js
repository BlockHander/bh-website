// Chapter 3: managing many connections, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 5.2,
  lookKeys: ['ai', 'doc'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'lan': { if ((page.look.ai || 0) > 0.5) return "AI डिज़ाइन: खिलाड़ी, स्टाफ़\nमेहमान सेगमेंट: गायब"; if ((page.look.doc || 0) > 0.5) return `${M.SEGS.length} सेगमेंट, ${M.SEGS.map(g => `VLAN ${g.vlan}`).join(', ')}
स्थैतिक पते लेबल किए गए`; const l = M.lanAt(t(s, 'lan')); return l.k ? "मेहमान का फ़ोन → इंटरनेट\nमेहमान WAP और राउटर से होकर" : "खिलाड़ी का PC → स्ट्रीम PC\nराउटर से होकर, सेगमेंटों के बीच"; }
      case 'roles': { const r = M.ROLES[M.rolesAt(t(s, 'roles')).now]; return `${r[0]}: ${r[1]}\n${r[5] ? 'wired' : 'wireless'}`; }
      case 'count': { const c = M.countAt(t(s, 'count')); return `फ़ोन ${M.EVENT.phones} में से ${c.phones}: ${M.WAP.mobileLo} पर ${M.WAPS_GUEST} WAP
पोर्ट ${M.PORTS} में से ${c.ports}: ${M.SW.ports} में से ${M.SWITCHES} स्विच`; }
      case 'travel': { const r = M.travelAt(t(s, 'travel')), d = r.k ? M.TR.far : M.TR.near; return `${M.TR.src} → ${d}\n${M.sameNet(M.TR.src, d, M.TR.p) ? "एक ही नेटवर्क: स्विच से होकर" : `अलग नेटवर्क: गेटवे ${M.TR.gw} तक`}`; }
      case 'seg': { const v = M.VLANS[M.segAt(t(s, 'seg')).v]; return `VLAN ${v.id}: ${v.name}
अन्य VLAN: नहीं पहुँचा`; }
      case 'topo': { const p = M.topoAt(t(s, 'topo')); return `स्टार ${M.STAR_LINKS} केबल: ${p.hub > 0.5 ? `${M.TOPO_N} नोड कट गए` : p.cut > 0.5 ? "1 नोड कट गया" : "सभी जुड़े"}
मेश ${M.MESH_LINKS} केबल: सभी जुड़े`; }
      case 'dhcp': { const d = M.dhcpAt(t(s, 'dhcp')); return `${M.POOL.size} में से ${d.got} लीज़ पर: ${M.POOL.first} – ${M.POOL.last}
लीज़ ${M.POOL.lease} घंटे · स्थैतिक ${M.POOL.static}`; }
      case 'mask': { const m = M.maskAt(t(s, 'mask')); return `/${m.p} = ${M.mask(m.p)}\n${32 - m.p} host bits`; }
      case 'build': { const b = M.buildAt(t(s, 'build')); return `चरण ${M.STEPS.length} में से ${b.step + 1}
${M.STEPS[b.step]}`; }
      case 'guest': { const g = M.guestAt(t(s, 'guest')); return `${M.SSIDS[1].name}\n${g.b > 0.01 ? "आंतरिक सर्वर तक: अवरुद्ध" : "इंटरनेट तक: अनुमत"}`; }
      case 'threat': { const h = M.threatAt(t(s, 'threat')); return h.ctl > 0.5 ? "नियंत्रण चालू: पोर्ट बंद, डिफ़ॉल्ट रूप से अस्वीकार\nप्रिंटिंग को आर-पार अनुमति" : "एक अप्रयुक्त पोर्ट पर अज्ञात डिवाइस\nकमज़ोर नियम से पार्श्व गमन"; }
      case 'subnet': { const k = M.subnetAt(t(s, 'subnet')).k; return k === 0 ? `/${M.SUB.p}: 2^${M.SUB.bits} = ${M.SUB.total} addresses\n${M.SUB.usable} usable` : k === 1 ? `/${M.SUB.half}: 2 subnets\n${M.usable(32 - M.SUB.half)} usable each` : `A /${M.SUB_A.p}: ${M.usable(M.SUB_A.n)} प्रयोग-योग्य · B /${M.SUB_B.p}: ${M.usable(M.SUB_B.n)} प्रयोग-योग्य
${M.SUB_A.h} और ${M.SUB_B.h} होस्टों के लिए`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')); return `CAM टेबल ${M.CAM.size} में से ${M.camRows(m).length}
${m.sec > 0.5 ? "पोर्ट 4: MAC फ़िल्टरिंग चालू" : m.flood > 0.99 ? "भरी हुई: फ़ेल-ओपन" : m.flood > 0.01 ? 'flooding' : 'normal'}`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')); return f.c > 0.01 ? "होस्ट-आधारित फ़ायरवॉल: अवरुद्ध" : f.b > 0.01 ? "DMZ → आंतरिक LAN: अस्वीकृत" : "इंटरनेट → DMZ वेब सर्वर: अनुमत"; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return `${nm}: ${pr} ${p}
पहला मेल: नियम ${r[0]}, ${r[1]}`; }
      case 'fix': { const f = M.fixAt(t(s, 'fix')), ok = f.fix > 0.5; return [`DHCP पूल भरा हुआ
${ok ? `expanded: ${M.add(M.POOL.first, M.POOL.size)}` : `APIPA ${M.APIPA}`}`, `सिग्नल ${M.neg(ok ? M.SIGNAL.moved : M.SIGNAL.far)} dBm
${ok ? "WAP हटाया गया" : `${M.neg(M.SIGNAL.limit)} dBm से नीचे`}`, `${M.POWER.dips} ${M.POWER.lo} V से नीचे गिरता है
${ok ? "UPS लगाया गया" : "क्षणिक रुकावटें"}`][f.k]; }
    }
    return '';
  },
});
