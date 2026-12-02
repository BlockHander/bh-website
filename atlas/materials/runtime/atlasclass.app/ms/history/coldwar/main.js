// Chapter 8 of US history: Cold War and civil rights, 1945–1980, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, NOW } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const k = x => Math.round(x).toLocaleString('en-US');
const yr = y => `${Math.floor(y)}`;

startBook({
  no: 8, PAGES, PLATES, equations: false, clock0: 11.5,   // open on the early 1960s, when the world's blocs are all drawn
  lookKeys: ['sun', 'cuba', 'vote', 'era'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const y = M.yearOf(page.scene, s);
    switch (page.scene) {
      case 'world': return `${yr(y)} · ${M.latest(M.HOT.map(h => [h[0], h[1]]), y, "pakatan zaman perang berpecah")}`;
      case 'europe': return `${M.monthOf(y)} · Korea: ${M.latest(M.KOREA_STEPS, y)} (pihak PBB menguasai ${Math.round(100 * NOW.unShare)}%)
Eropah: ${M.latest(M.EUROPE_STEPS, y)} · bantuan Marshall $${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(y)).toFixed(1)} bilion · jambatan udara ${M.airTons(y).toFixed(2)} Mt`;
      case 'red': return `${M.monthOf(y)} · ${M.latest(M.RED, y)}`;
      case 'sun': return `${yr(y)} · kelahiran ${M.point(M.BIRTHS, y)[1].toFixed(2)} juta (${M.point(M.BIRTHS, y)[0]})
California ${M.popAt('CA', Math.max(y, 1950)).toFixed(1)} J · Florida ${M.popAt('FL', Math.max(y, 1950)).toFixed(1)} J · New York ${M.popAt('NY', Math.max(y, 1950)).toFixed(1)} J`;
      case 'levit': return `${yr(y)} · rumah yang ada TV (Jan ${M.point(M.TV, y)[0]}): ${M.point(M.TV, y)[1].toFixed(1)}%
${M.latest(M.CULTURE, y, "GI Bill dan FHA membiayai rumah baharu")}`;
      case 'rights': return `${M.monthOf(y)} · ${M.latest(M.RIGHTS, y)}`;
      case 'cuba': return `Okt ${Math.floor(M.frac(y) * 365 - 273 + 1)}, 1962 · ${y < M.CRISIS.found ? "Gambar U-2 dikaji" : y < M.CRISIS.speech ? "Penasihat Kennedy berbahas secara rahsia" : y < M.CRISIS.quarantine ? "Kennedy mengumumkan kuarantin" : y < M.CRISIS.deal ? "kuarantin bertahan; kapal berpatah balik" : "Khrushchev bersetuju mengeluarkan peluru berpandu"}
hulu ledak, 1960: AS ${k(M.interp(M.WARHEADS.us, 1960))} · USSR ${k(M.interp(M.WARHEADS.su, 1960))}`;
      case 'viet': return `${M.monthOf(y)} · ${M.latest(M.VIET_STEPS, y)}
Tentera AS di Vietnam: kira-kira ${k(Math.round(M.troopsAt(y)) * 1000)}`;
      case 'great': return `${yr(y)} · dalam kemiskinan (${M.point(M.POVERTY, y)[0]}): ${M.point(M.POVERTY, y)[1].toFixed(1)}% rakyat Amerika; berumur 65 tahun ke atas (${M.point(M.POVERTY_OLD, y)[0]}): ${M.point(M.POVERTY_OLD, y)[1].toFixed(1)}%
Undang-undang Masyarakat Besar setakat ini: ${M.lawsBy(y)}`;
      case 'vote': return `${M.monthOf(y)} · ${M.latest(M.STRUGGLE, y)}
Mississippi, orang dewasa bukan kulit putih yang berdaftar: ${M.REG.MS[0]}% sebelum Akta, ${M.REG.MS[1]}% selepas (1967)`;
      case 'expand': return `${yr(y)} · ${M.LANES.flatMap(l => l.marks).filter(m => m[0] <= y).sort((a, b) => a[0] - b[0]).pop()?.[1] ?? "gerakan-gerakan bermula"}`;
      case 'youth': return `${M.monthOf(y)} · ${M.latest(M.YOUTH, y)}
Gallup, ${M.monthOf(M.point(M.MISTAKE, y)[0])}: ${M.point(M.MISTAKE, y)[1]}% menyebutnya satu kesilapan`;
      case 'env': return `${yr(y)} · ${M.latest(M.ENV, y)}${y >= 1970 ? `
minyak, purata ${M.point(M.OIL, y)[0]}: $${M.point(M.OIL, y)[1].toFixed(2)} setong` : ''}`;
      case 'era': return `${yr(y)} · ${M.latest(M.SOCIETY, y)}
ERA: ${M.eraCount(y)} daripada ${M.ERA.need} negeri · kepercayaan terhadap kerajaan ${M.point(M.TRUST, y)[1]}% (${M.point(M.TRUST, y)[0]})`;
      case 'synth': return `${yr(y)} · ${NOW.pres}`;
      default: return '';
    }
  },
});
