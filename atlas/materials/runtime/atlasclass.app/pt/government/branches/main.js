// Chapter 2: interactions among the branches of government, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${(100 * x).toFixed(1)}%`;
const u = (s, k) => M.uOf(s, k);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['ovr', 'legal', 'chk'],
  buildWorld, clock0: 9,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ch': {
        const m = page.look.ovr ? 1 : 0, h = M.tally(0, m, u(s, 'ch')), t = M.tally(1, m, u(s, 'ch'));
        return m ? `derrubada do veto: Câmara ${h.yea} de ${M.OVR.house} necessários   Senado ${t.yea} de ${M.OVR.senate} necessários
${t.done && t.yea < M.OVR.senate ? "o veto se mantém" : "a chamada está sendo feita"}`
          : `Câmara ${h.yea}–${h.nay} (maioria ${M.majority(M.HOUSE.seats)})   Senado ${t.yea}–${t.nay}
O cloture no Senado exige ${M.SENATE.cloture}${t.done ? `: ${t.yea >= M.SENATE.cloture ? 'invoked' : 'fails'}` : ''}`;
      }
      case 'bill': return `118º Congresso: ${M.BILLS.map(b => b.n.toLocaleString('en-US')).join(' → ')}
viraram lei: ${pc(M.lawShare)} dos projetos apresentados`;
      case 'budget': return `gastos do ano fiscal de 2024: US$ ${M.OUTLAYS.total} trilhões
obrigatórios ${pc(M.share('mandatory'))} · discricionários ${pc(M.share('discretionary'))} · juros ${pc(M.share('interest'))}`;
      case 'dist': {
        const set = page.look.legal ? 1 : 0, a = M.distAt(u(s, 'dist'), set), p = a.v < 0.5 ? a.p : a.q, D = M.DISTRICTS[p];
        return set ? `${M.PLANS[p].name}
eleitores por assento ${D.map(g => g.size).join(', ')}` : `${M.PLANS[p].name}
vermelho ${M.seatsRed(p)} assentos, azul ${5 - M.seatsRed(p)}, com 40% dos votos vermelhos`;
      }
      case 'desk': { const d = M.deskAt(u(s, 'desk')); return `${M.CASES[d.k].name}
${M.DESK.days} dias para agir, excluídos os domingos`; }
      case 'routes': return `tratado: ${M.TREATY} dos 100 senadores devem consentir
acordo executivo, ordem executiva: sem votação`;
      case 'pulpit': return "going public: o presidente fala ao povo\no povo pressiona o Congresso";
      case 'review': { const r = M.reviewAt(u(s, 'review')), L = M.LAWS[r.k]; return `${L.name}: ${L.fits ? "dentro da Constituição" : "fora dela: nulo"}
Marbury v. Madison, 1803`; }
      case 'courts': return `${M.COURTS.district} tribunais distritais → ${M.COURTS.appeals} tribunais de apelação → 1 Suprema Corte
${M.COURTS.cert} de ${M.COURTS.justices} juízes concedem a revisão; a maioria decide`;
      case 'tri': return "comissão · agência · grupo de interesse\ncada um fornece o que os outros precisam";
      case 'rules': return "lei → minuta → proposta de norma → comentários → norma final → tribunal\nLoper Bright (2024): os tribunais decidem o significado da lei";
      case 'checks': return "Congresso · presidente · tribunais · burocracia\ncada seta é um controle";
    }
    return '';
  },
});
