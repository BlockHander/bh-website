// Chapter 1: introduction to security, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const u = (s, k) => M.U(s, k);
const sci = v => { const e = Math.floor(Math.log10(v)); return `${(v / 10 ** e).toFixed(1)} × 10^${e}`; };

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 7.6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const k = M.openAt(u(s, 'open')).k; return `접근 경로 ${k + 1} / ${M.AVENUES.length}
${M.AVENUES[k][2]}`; }
      case 'se': { const k = M.seAt(u(s, 'se')).k; return `채널: ${M.CHANNELS[k][1]}
노리는 것: ${M.ACTIONS[k].replace(' (elicitation)', '')}`; }
      case 'cues': { const c = M.CUES[M.cuesAt(u(s, 'cues')).k]; return `단서 ${M.CUES.indexOf(c) + 1} / ${M.CUES.length}: ${c.kind}
줄 ${c.lines.map(l => l + 1).join(', ')}`; }
      case 'impact': { const k = M.impactAt(u(s, 'impact')).k; return `영향 ${k + 1} / ${M.IMPACTS.length}
${M.IMPACTS[k]}`; }
      case 'log': { const n = M.logAt(u(s, 'log')).n, seen = M.LOG.slice(0, n); return `읽은 항목 ${n} / ${M.LOG.length}
${M.ATTACK.ip}에서 실패한 시도: ${seen.filter(e => e.ip === M.ATTACK.ip && !e.ok).length}`; }
      case 'dict': { const d = M.dictAt(u(s, 'dict')); return `사전: 후보 ${M.DICT.length}개
${d.open ? `추측 ${M.HIT + 1}번째에서 일치: ${M.SECRET}` : d.guess >= 0 ? `추측 ${d.guess + 1}번째: ${M.DICT[d.guess]}` : "사전을 만드는 중"}`; }
      case 'strength': return M.KINDS.map(k => `${k.name}: ${sci(k.count)}`).join('\n');
      case 'mfa': { const m = M.mfaAt(u(s, 'mfa')); return `${m.side ? 'owner' : 'adversary'}: 비밀번호 ${m.ok1 > 0.5 ? '✓' : '…'}
코드 ${m.side ? (m.code > 0.95 ? '✓' : '…') : m.ask > 0.5 ? 'missing' : '…'}`; }
      case 'adv': { const a = M.advAt(u(s, 'adv')); return `${a.side ? "고숙련: 제로데이" : "저숙련: 알려진 취약점"}\nmotive: ${M.MOTIVES[a.motive]}`; }
      case 'twin': return `연결됨: “${M.SSID.twin}”
의도한 곳: “${M.SSID.real}”`;
      case 'jam': { const x = u(s, 'jam'), j = M.jamAt(x), p = M.lapPoint(x); return `재머 ${j.jam > 0.5 ? "켜짐: 서비스 거부" : 'off'}
비콘 ${M.heard(p) ? 'heard' : "들리지 않음"}`; }
      case 'vpn': return `암호화됨: 내 노트북에서 ${M.VPN_HOPS[M.VPN_AT][1]}까지
읽을 수 있음: ${M.VPN_HOPS[M.VPN_AT][1]}부터`;
      case 'clone': return `음성 샘플 ${M.VOICE_S}초
3단계 중 ${M.cloneAt(u(s, 'clone')).k + 1}단계`;
      case 'llm': return `${M.LLM_STEPS.length}단계 중 ${M.llmAt(u(s, 'llm')).k + 1}단계`;
      case 'review': { const r = M.reviewAt(u(s, 'review')); return `추천 ${r.k + 1} / ${M.RECS.length}
${r.check > 0.5 ? (M.RECS[r.k].ok ? 'approved' : 'rejected') : "검토 중"}`; }
      case 'triage': return `하루 ${M.EVENTS.toLocaleString('en-US')}건의 이벤트
${M.FLAGGED.toLocaleString('en-US')}건이 경보로 분류됨`;
    }
    return '';
  },
});
