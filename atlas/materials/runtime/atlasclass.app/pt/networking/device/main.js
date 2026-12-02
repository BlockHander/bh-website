// Chapter 1 of AP Networking: managing my connections, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const r0 = Math.round;

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 6.4,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'device': { const d = M.deviceAt(t(s, 'device')); return `verificando: ${d.checking ? M.GAUGES0[d.look] : '—'}
RAM ${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * d.fix)}%`; }
      case 'process': { const p = M.processAt(t(s, 'process')); return `etapa: ${M.STEPS[p.at]}
anotações ${Math.min(p.notes, M.NOTES.length)} de ${M.NOTES.length}`; }
      case 'ai': { const a = M.aiAt(t(s, 'ai')); return a.ok > 0.5 ? `armazenamento livre ${r0(M.AFTER_PCT)}%
verificado manualmente` : `armazenamento livre ${r0(M.FREE_PCT)}%
${a.ai > 0.5 ? "sugestão da IA em" : "lendo o diagnóstico"}`; }
      case 'taskmgr': { const k = M.taskAt(t(s, 'taskmgr')); return `CPU ${r0(k.cpu)}%   RAM ${r0(k.ram)}%
alto: acima de ${M.HIGH[0]}–${M.HIGH[1]}%`; }
      case 'meters': { const m = M.metersAt(t(s, 'meters')); return `armazenamento livre ${r0(m.free)}%
Wi-Fi ${m.bars} de 4 barras a ${m.d.toFixed(1)} m`; }
      case 'join': { const j = M.joinAt(t(s, 'join')); return `Wi-Fi ${j.on > 0.5 ? 'on' : 'off'}\n${j.verify > 0.5 ? "conectado à HomeNet: verificado" : j.wrong > 0.5 ? "senha incorreta" : j.pick > 0.5 ? "digitando a senha" : "não conectado"}`; }
      case 'share': { const n = M.shareAt(t(s, 'share')).n; return `${r0(n)} dispositivos ativos
seu notebook ≈ ${r0(M.LINK / n)} Mbps de ${M.LINK}`; }
      case 'attack': { const a = M.attackAt(t(s, 'attack')); return `${a.take > 0.5 ? "dados copiados" : a.link > 0.5 ? "acesso não autorizado" : "dispositivo seguro"}\n${a.spread > 0.99 ? "malware se espalhou para 2 dispositivos" : a.mal > 0.99 ? "malware em execução" : ''}`; }
      case 'controls': return M.controlsAt(t(s, 'controls')).walls > 0.5 ? "controles ativos\nameaças barradas" : "sem controles\nameaças chegam ao dispositivo";
      case 'pw': { const p = M.PWS[M.pwAt(t(s, 'pw')).k]; return `${M.poolOf(p)} caracteres, tamanho ${p.length}
pior caso ${M.span(M.worst(p))}`; }
      case 'lock': { const l = M.lockAt(t(s, 'lock')); return `tentativas inválidas ${l.tried} de ${M.LOCK.after}
${l.locked ? `bloqueado por ${M.LOCK.minutes} min` : "aberto a tentativas"}`; }
      case 'reuse': return M.reuseAt(t(s, 'reuse')).unique ? "senhas únicas\na invasão para em uma conta" : "uma senha para tudo\na invasão abre as três";
      case 'wpa': { const k = M.wpaAt(t(s, 'wpa')).k; return `modo de segurança: ${M.MODES[k][0]}
dados capturados ${M.MODES[k][1] ? 'unreadable' : 'readable'}`; }
    }
    return '';
  },
});
