// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, bound and duration comes from model.js (the proposers are drawn there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Proof of stake', sub: 'agreement bought with a deposit',
    body: `
      <p class="lede">Proof of work makes votes cost electricity. <b>Proof of stake</b> makes them cost money that is locked up and can be taken away: a validator deposits coins (its <b>stake</b>) and is chosen to propose blocks in proportion to it.</p>
      <p>The figure draws a proposer for each of ${M.SLOTS} slots by hashing the slot number with a shared random seed and seeing whose range of stake the result lands in. Validator 6 holds ${M.STAKES[5]} of the ${M.TOTAL} ETH staked (${pc(M.STAKES[5] / M.TOTAL, 2)}), so its fair share is ${(M.SLOTS * M.STAKES[5] / M.TOTAL).toFixed(0)} slots; it was drawn ${M.COUNTS[5]} times.</p>
      <p>Every node can repeat the draw, so everyone agrees on who proposes next. Ethereum mixes in fresh randomness each epoch (RANDAO) so the order cannot be known far ahead.</p>
      <p>Choosing a proposer is the easy part. The rest of the chapter is how a set of validators, some of them possibly dishonest, agree on one chain: fault tolerance (5.1), quorums (5.2), rounds of votes (5.3), Ethereum’s finality (5.4), slashing (5.5) and the Merge (5.6).</p>`,
    cam: { target: [ST.select - 3, 3, 0], az: -4, el: 18, dist: 64 }, lit: 'counts', look: {}, scene: 'select',
    fig: 'Proposers drawn by stake',
  },
  {
    kicker: '5.1', title: 'Byzantine fault tolerance', sub: 'agreeing when some nodes lie',
    body: `
      <p class="lede">A node that crashes just goes quiet. A <b>Byzantine</b> node can do anything: lie, send different values to different nodes, or collude. The name is from Lamport, Shostak and Pease’s 1982 paper on generals who must agree on a plan when some are traitors.</p>
      <p>Their result: with <i>f</i> Byzantine nodes, agreement is possible only if there are at least</p>
      <div class="eq">${tex(String.raw`n \ge 3f + 1`)}</div>
      <p>nodes in all. In the figure, ${M.BFT_N} nodes tolerate ${M.BFT_F} liar. The liar sends A to some and B to others, but each honest node hears A from the other honest nodes and follows the majority.</p>
      ${tbl(['nodes n', 'liars tolerated f', 'quorum'], M.NTABLE.slice(0, 3).map(([n, f, q]) => [n, f, q]))}
      <p>A <b>quorum</b>, the matching votes needed to act, is 2<i>f</i> + 1. Proof-of-stake chains count stake, not nodes: safe while under a third of it is Byzantine.</p>`,
    cam: { target: [ST.bft - 2, 1.6, 0], az: -4, el: 40, dist: 50 }, lit: 'traitor', look: {}, scene: 'bft',
    fig: 'One liar among four',
  },
  {
    kicker: '5.2', title: 'Quorums overlap', sub: 'why two-thirds is the magic number',
    body: `
      <p class="lede">Why a quorum of 2<i>f</i> + 1? Because any two quorums must share an honest node, so they can never approve two conflicting blocks.</p>
      <p>Two quorums of size <i>q</i> out of <i>n</i> share at least 2<i>q</i> − <i>n</i> members. With <i>n</i> = ${M.QN} and <i>q</i> = ${M.QQ}, that is ${M.minOverlap(M.QN)} = <i>f</i> + 1. At most <i>f</i> = ${M.QF} of them are Byzantine, so at least one honest validator signed both, and an honest validator never signs two conflicting blocks.</p>
      <div class="eq">${tex(String.raw`2(2f+1) - (3f+1) = f + 1`)}</div>
      <p>With a smaller quorum the overlap could be all Byzantine, and two halves of the network could each finalize a different block. That split is a <b>safety</b> failure.</p>
      <p>The price is <b>liveness</b>: if more than <i>f</i> validators go offline, no quorum forms and the chain stops finalizing until they return. BFT systems choose to halt rather than fork.</p>`,
    cam: { target: [ST.overlap - 1.5, 1, 1], az: -4, el: 52, dist: 56 }, lit: 'both', look: {}, scene: 'overlap',
    fig: 'Two quorums, one overlap',
  },
  {
    kicker: '5.3', title: 'Rounds of votes', sub: 'propose, prepare, commit',
    body: `
      <p class="lede">Classical BFT protocols such as PBFT (Castro and Liskov, 1999) and Tendermint (2014) agree on each block in rounds of votes.</p>
      <p>A <b>leader</b> proposes a block. In <b>prepare</b>, each validator tells all the others it saw that block; with a quorum of matching messages it knows the honest validators saw the same one. In <b>commit</b>, each tells all the others it is ready; with a quorum of those it commits. The block is then <b>final</b>: no fork can undo it.</p>
      <p>The figure counts the messages for ${M.RN} validators: ${M.PHASES.map(([p, k]) => `${k} to ${p}`).join(', ')}, ${M.MSGS} in all. All-to-all phases grow as <i>n</i><sup>2</sup>: 100 validators would need ${n0(M.msgs(100))} messages per block.</p>
      <p>If the leader is faulty or silent, a timeout triggers a <b>view change</b> to the next leader. Proof of work has no rounds and no final moment, only a growing number of confirmations; BFT finality is immediate but limits how many validators can vote on every block.</p>`,
    cam: { target: [ST.rounds, 0.2, 0.4], az: 0, el: 62, dist: 60 }, lit: 'prepare', look: {}, scene: 'rounds',
    fig: 'Messages in one round',
  },
  {
    kicker: '5.4', title: 'Ethereum’s finality', sub: 'slots, epochs and checkpoints',
    body: `
      <p class="lede">Ethereum has far too many validators for all of them to vote on every block. So it splits time up and spreads the votes out.</p>
      <p>Time runs in <b>slots</b> of ${M.SLOT_S} seconds; each has one randomly chosen proposer. ${M.EPOCH_SLOTS} slots make an <b>epoch</b> of ${M.EPOCH_S} seconds (${M.EPOCH_MIN} minutes), and every active validator votes once per epoch.</p>
      <p>The first slot of each epoch is a <b>checkpoint</b>. When validators holding two-thirds of the stake vote for it, it is <b>justified</b>; when the next checkpoint is justified too, the first one is <b>finalized</b>. That takes about ${M.FINAL_EPOCHS} epochs, ${M.FINAL_MIN} minutes.</p>
      <p>Between finalized checkpoints a fork-choice rule (LMD GHOST) picks the head of the chain from the latest votes, so blocks keep coming every slot. This mix, called Gasper, has the steady blocks of a longest-chain protocol and the finality of BFT.</p>`,
    cam: { target: [ST.epochs + 1, 0.4, 0.4], az: 0, el: 54, dist: 70 }, lit: 'checkpoints', look: {}, scene: 'epochs',
    fig: 'Epochs of 32 slots, checkpoints finalized',
  },
  {
    kicker: '5.5', title: 'Slashing', sub: 'stake that can be taken away',
    body: `
      <p class="lede">A Byzantine node in proof of work wastes electricity. In proof of stake, a validator that signs two conflicting messages is <b>slashed</b>: part of its deposit is destroyed and it is forced out.</p>
      <p>Two offenses are slashable: proposing two different blocks for one slot, and attesting in a way that contradicts an earlier vote (a double vote, or a vote that surrounds another). Both are proved by the validator’s own signatures, so anyone can submit the evidence.</p>
      <p>In the figure, conflicting checkpoints A and B each have ${M.SQ} of ${M.SN} votes. They overlap in ${M.SBOTH.length} validators, one third, and every one of them signed both. This is <b>accountable safety</b>: two conflicting finalized checkpoints need at least a third of the stake to break the rules provably.</p>
      <p>A slashed validator waits ${n0(M.SLASH_EPOCHS)} epochs (about ${M.SLASH_DAYS.toFixed(0)} days) to exit, and its penalty grows with how many others were slashed in that period: ${M.MULT} × their share of all stake. If a third is slashed together, they lose nearly everything. Activating a validator takes ${M.MIN_DEPOSIT} ETH; since 2025 one can hold up to ${n0(M.MAX_EFFECTIVE)}.</p>`,
    cam: { target: [ST.slash, 1, 0], az: -4, el: 40, dist: 58 }, lit: 'slashed', look: {}, scene: 'slash',
    fig: 'A third of the stake signed both',
  },
  {
    kicker: '5.6', title: 'The Merge', sub: 'proof of work to proof of stake',
    body: `
      <p class="lede">Ethereum launched in 2015 with proof of work. On ${M.MERGE} it switched to proof of stake without stopping: blocks after the switch carry on from the same chain, with the same accounts and history.</p>
      <p>A proof-of-stake beacon chain had been running alongside since December 2020. At the Merge, the old chain’s blocks stopped being mined and began to be proposed by the beacon chain’s validators, one per ${M.SLOT_S}-second slot.</p>
      <p>The Ethereum Foundation estimates the switch cut the network’s energy use by about ${M.ENERGY_CUT}%: validating needs an ordinary computer, not a warehouse of mining hardware.</p>
      <p>Proof of stake has problems of its own. Old keys that are no longer staked cost nothing to misuse, so a node that has been offline for months should start from a recent checkpoint it trusts (<b>weak subjectivity</b>). And stake tends to pool in large staking services, which raises questions about how decentralized validation really is.</p>`,
    cam: { target: [ST.merge + 4, 0.8, 0], az: -4, el: 30, dist: 84 }, lit: 'merge', look: {}, scene: 'merge',
    fig: 'Mined blocks, then validated slots',
  },
];

export const PLATES = {
  validators: { text: 'Validators: each has locked a deposit. Each coin here is 32 ETH.', facts: () => M.STAKES.map((s, i) => [`validator ${i + 1}`, `${s} ETH`]) },
  counts: { text: 'How many slots each validator was drawn to propose.', facts: s => { const c = M.countTo(M.selectAt(at(s, 'select')).n); return c.map((k, i) => [`validator ${i + 1}`, k]); } },
  fair: { text: 'The fair share: slots × stake ÷ total stake.', facts: s => { const n = M.selectAt(at(s, 'select')).n; return M.STAKES.map((sk, i) => [`validator ${i + 1}`, (n * sk / M.TOTAL).toFixed(1)]); } },
  proposer: { text: 'This slot’s proposer: SHA-256 of the seed and slot number, modulo the total stake.', facts: s => { const n = M.selectAt(at(s, 'select')).n; return [['slot', n], ['validator', M.PICKS[n - 1] + 1]]; } },
  honest: { text: 'Honest nodes send the same value to everyone and follow the majority of what they hear.', facts: () => [['nodes', M.BFT_N], ['liars tolerated', M.BFT_F]] },
  traitor: { text: 'A Byzantine node: here it tells some nodes A and others B.', facts: () => [['bound', 'n ≥ 3f + 1']] },
  messages: { text: 'Each node sends its value to the other three.', facts: () => [['messages', M.BFT_N * (M.BFT_N - 1)]] },
  ring: { text: `${M.QN} validators, at most ${M.QF} of them Byzantine.`, facts: () => [['n', M.QN], ['f', M.QF], ['quorum', M.QQ]] },
  quorumA: { text: 'A quorum signing block A.', facts: () => [['size', M.QQ]] },
  quorumB: { text: 'A quorum signing a conflicting block B.', facts: () => [['size', M.QQ]] },
  both: { text: 'The validators in both quorums: at least f + 1, so at least one honest.', facts: () => [['overlap', M.QBOTH.length], ['Byzantine at most', M.QF]] },
  lines: { text: 'One validator per line; time runs left to right. Validator 1 leads this round.', facts: () => [['validators', M.RN]] },
  propose: { text: 'The leader sends its block to everyone.', facts: () => [['messages', M.PHASES[0][1]]] },
  prepare: { text: 'Everyone tells everyone which block it saw.', facts: () => [['messages', M.PHASES[1][1]]] },
  commit: { text: 'Everyone tells everyone it is ready to commit. A quorum of these makes the block final.', facts: () => [['messages', M.PHASES[2][1]], ['round total', M.MSGS]] },
  slots: { text: `Slots of ${M.SLOT_S} seconds, ${M.EPOCH_SLOTS} to an epoch.`, facts: s => { const k = Math.floor(M.epochsAt(at(s, 'epochs')).slot); return [['slot', k], ['epoch', Math.floor(k / M.EPOCH_SLOTS) + 1]]; } },
  checkpoints: { text: 'Checkpoints: justified with two-thirds of the stake, finalized when the next one is justified.', facts: s => { const k = M.epochsAt(at(s, 'epochs')).slot; return Array.from({ length: M.NEP }, (_, e) => [`epoch ${e + 1}`, M.status(e, k)]); } },
  stakers: { text: 'Validators with equal stake.', facts: () => [['validators', M.SN], ['two-thirds', M.SQ]] },
  checkA: { text: 'Checkpoint A, with two-thirds of the votes.', facts: () => [['votes', M.SQ]] },
  checkB: { text: 'Checkpoint B, conflicting with A, also with two-thirds.', facts: () => [['votes', M.SQ]] },
  slashed: { text: 'Validators that signed both: provably dishonest, slashed.', facts: () => [['slashed', `${M.SBOTH.length} of ${M.SN}`], ['correlation penalty', pc(M.corr(M.SBOTH.length / M.SN), 0)]] },
  powchain: { text: 'Blocks mined by proof of work, as Ethereum ran from 2015.', facts: () => [['until', M.MERGE]] },
  poschain: { text: 'Blocks proposed by validators, one per slot.', facts: () => [['slot', `${M.SLOT_S} s`]] },
  merge: { text: `The Merge, ${M.MERGE}: the same chain, now agreed by stake.`, facts: () => [['energy saved', `about ${M.ENERGY_CUT}%`]] },
};
