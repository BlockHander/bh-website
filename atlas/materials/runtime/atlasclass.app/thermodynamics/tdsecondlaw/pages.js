// The chapter, page by page (engineering thermodynamics, chapter 5: the second law): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CAR, K0 = M.K0;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'The second law', sub: 'engines, refrigerators and Carnot',
    body: `
      <p class="lede">The first law says energy is conserved. It doesn’t say which way processes go. A hot cup of coffee cools in a room and never warms itself back up, though that would conserve energy just as well. The <b>second law of thermodynamics</b> says which way, and how much useful work any process can give.</p>
      <p>Its sharpest consequence is about engines. A power plant’s furnace supplies ${M.ENG.QH} MW of heat. ${M.ENG.W} MW comes out as work; the other ${M.ENG_QL} MW has to be dumped into a river or the air. No design, however clever, can avoid dumping some: the second law makes a cold reservoir as necessary as a hot one.</p>
      <p>This chapter states the second law for engines and refrigerators, separates reversible processes from real ones, and finds the absolute limits on performance: the Carnot efficiencies, which depend only on two temperatures.</p>`,
    cam: { target: [ST.engine - 1.6, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'flows', look: {}, scene: 'engine',
    fig: 'A heat engine',
  },
  {
    kicker: '5.1', title: 'Heat engines and the Kelvin–Planck statement', sub: 'no cycle turns all its heat into work',
    body: `
      <p class="lede">A <b>thermal energy reservoir</b> is a body so large that taking heat from it or adding heat to it doesn’t change its temperature: the atmosphere, a lake, a furnace held at temperature. A <b>heat engine</b> is a device that runs in a cycle between two of them:</p>
      <ol><li>it receives heat <i>Q</i><sub>H</sub> from a high-temperature source at <i>T</i><sub>H</sub>;</li><li>it turns part of it into work <i>W</i><sub>net,out</sub>;</li><li>it rejects the rest, <i>Q</i><sub>L</sub>, to a low-temperature sink at <i>T</i><sub>L</sub>;</li><li>and it repeats.</li></ol>
      <p>Over a cycle Δ<i>U</i> = 0, so <i>W</i><sub>net,out</sub> = <i>Q</i><sub>H</sub> − <i>Q</i><sub>L</sub>. The <b>thermal efficiency</b> is the fraction of the heat that becomes work:</p>
      <div class="eq">${tex(String.raw`\eta_\text{th} = \frac{W_\text{net,out}}{Q_H} = 1 - \frac{Q_L}{Q_H}`)}</div>
      <p><b>Example.</b> The power plant: η = ${M.ENG.W}/${M.ENG.QH} = ${f(100 * M.ENG_ETA, 0)}%, and it rejects <i>Q</i><sub>L</sub> = ${M.ENG.QH} − ${M.ENG.W} = ${M.ENG_QL} MW.</p>
      <p>Could an engine reject nothing? The <b>Kelvin–Planck statement</b> of the second law says no: <i>it is impossible for any device that operates on a cycle to receive heat from a single reservoir and produce a net amount of work.</i> Every heat engine must reject heat to a lower-temperature sink, so no heat engine has η = 100%.</p>
      <p>That is an experimental fact: no one has ever built a device that breaks it, and every attempt, a <b>perpetual-motion machine of the second kind</b>, turns out to have a hidden sink or a hidden error.</p>`,
    cam: { target: [ST.engine + 0.8, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'kp', look: {}, scene: 'engine',
    fig: 'Possible and impossible engines',
  },
  {
    kicker: '5.2', title: 'Refrigerators, heat pumps and the Clausius statement', sub: 'moving heat uphill takes work',
    body: `
      <p class="lede">Heat flows from hot to cold on its own. To move it the other way takes a device and work. A <b>refrigerator</b> removes heat <i>Q</i><sub>L</sub> from a cold space using work <i>W</i><sub>net,in</sub>, and rejects <i>Q</i><sub>H</sub> = <i>Q</i><sub>L</sub> + <i>W</i><sub>net,in</sub> to the warmer surroundings. A <b>heat pump</b> is the same machine with the other goal: delivering <i>Q</i><sub>H</sub> to warm a house.</p>
      <p>Their performance is a <b>coefficient of performance</b>, what you want over what you pay:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{COP}_R &= \frac{Q_L}{W_\text{net,in}} \\ \text{COP}_{HP} &= \frac{Q_H}{W_\text{net,in}} = \text{COP}_R + 1\end{aligned}`)}</div>
      <p>Unlike an efficiency, a COP can be, and usually is, greater than 1.</p>
      <p><b>Example.</b> A refrigerator removes heat from its food compartment at ${M.FR.QL} W while drawing ${M.FR.W} W of electric power. COP<sub>R</sub> = ${M.FR.QL}/${M.FR.W} = ${f(M.COP_R, 1)}, and it rejects ${M.FR.QL} + ${M.FR.W} = ${M.FR_QH} W into the kitchen. Run as a heat pump, the same machine would have COP<sub>HP</sub> = ${M.FR_QH}/${M.FR.W} = ${f(M.COP_HP, 1)}.</p>
      <p>The <b>Clausius statement</b> of the second law: <i>it is impossible to construct a device that operates in a cycle and produces no effect other than the transfer of heat from a lower-temperature body to a higher-temperature body.</i> A refrigerator needs its compressor. The two statements are equivalent: a device that broke one could be combined with an ordinary engine or refrigerator to break the other.</p>`,
    cam: { target: [ST.fridge - 1.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'rflows', look: {}, scene: 'fridge',
    fig: 'A refrigerator',
  },
  {
    kicker: '5.3', title: 'Reversible and irreversible processes', sub: 'the ideal no real process reaches',
    body: `
      <p class="lede">A <b>reversible process</b> can be run backward so that both the system and its surroundings return exactly to where they started, with no trace left anywhere. Every real process is <b>irreversible</b>.</p>
      <p>The causes of irreversibility, called <b>irreversibilities</b>, are everywhere:</p>
      <ul><li><b>friction</b>, which turns work into internal energy;</li><li><b>heat transfer across a finite temperature difference</b>;</li><li><b>unrestrained expansion</b> of a gas into a vacuum or a lower pressure;</li><li><b>mixing</b> of different substances;</li><li>electric resistance, inelastic deformation, chemical reactions.</li></ul>
      <p>The block in the figure, ${M.SLIDE.m} kg sliding at ${M.SLIDE.V} m/s, stops in a short distance: its ${f(M.SLIDE_KE, 0)} J of kinetic energy becomes internal energy of the block and floor, which warm slightly. Energy is conserved. But the reverse, the floor cooling and its energy pushing the block back up to speed, never happens. To restore the block you would have to supply ${f(M.SLIDE_KE, 0)} J of work from outside, and the floor would stay warm: the surroundings are left changed.</p>
      <p>Reversible processes are idealizations, approached by processes that are very slow, frictionless and driven by vanishingly small differences. They matter because they are the best possible: a reversible engine delivers the most work, a reversible compressor needs the least. An <b>internally reversible</b> process has no irreversibilities within the system; a <b>totally reversible</b> one has none in its surroundings either.</p>`,
    cam: { target: [ST.irrev - 1.2, 0, 0], az: 6, el: 12, dist: 31 }, lit: 'never', look: {}, scene: 'irrev',
    fig: 'A process that only goes one way',
  },
  {
    kicker: '5.4', title: 'The Carnot cycle', sub: 'a fully reversible engine',
    body: `
      <p class="lede">The best possible engine runs a cycle of four reversible processes, proposed by Sadi Carnot in 1824. Run it in a piston-cylinder:</p>
      <ol><li><b>1→2, reversible isothermal expansion at <i>T</i><sub>H</sub>.</b> The cylinder stands on the hot reservoir; the gas expands slowly, staying at <i>T</i><sub>H</sub>, and takes in <i>Q</i><sub>H</sub>.</li>
      <li><b>2→3, reversible adiabatic expansion.</b> On insulation, the gas keeps expanding and cools from <i>T</i><sub>H</sub> to <i>T</i><sub>L</sub>.</li>
      <li><b>3→4, reversible isothermal compression at <i>T</i><sub>L</sub>.</b> On the cold reservoir, the gas is compressed and rejects <i>Q</i><sub>L</sub>.</li>
      <li><b>4→1, reversible adiabatic compression.</b> On insulation again, compression heats it back to <i>T</i><sub>H</sub>.</li></ol>
      <p><b>Example.</b> 1 kg of air between <i>T</i><sub>H</sub> = ${C.TH} K and <i>T</i><sub>L</sub> = ${C.TL} K, expanding isothermally from ${f(C.v1, 2)} to ${f(C.v2, 2)} m³/kg. For an ideal gas at constant <i>T</i>, <i>q</i> = <i>RT</i> ln(<i>v</i><sub>2</sub>/<i>v</i><sub>1</sub>), and on the adiabats <i>Tv</i><sup><i>k</i>−1</sup> is constant, which makes <i>v</i><sub>3</sub>/<i>v</i><sub>4</sub> = <i>v</i><sub>2</sub>/<i>v</i><sub>1</sub> = 2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= (${M.AIR.R})(${C.TH})\ln 2 \\ &= ${f(M.QH_C, 2)}\ \text{kJ/kg} \\ q_L &= (${M.AIR.R})(${C.TL})\ln 2 \\ &= ${f(M.QL_C, 2)}\ \text{kJ/kg} \\ w &= q_H - q_L = ${f(M.W_C, 2)}\ \text{kJ/kg} \\ \eta &= ${f(M.W_C, 2)}/${f(M.QH_C, 2)} = ${f(100 * M.ETA_C, 1)}\%\end{aligned}`)}</div>
      <p>That is exactly 1 − <i>T</i><sub>L</sub>/<i>T</i><sub>H</sub> = 1 − ${C.TL}/${C.TH}. Run backward, every arrow reverses and it becomes the <b>Carnot refrigerator</b>.</p>`,
    cam: { target: [ST.carnot - 1.0, -0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'cnow', look: {}, scene: 'carnot',
    fig: 'The Carnot cycle',
  },
  {
    kicker: '5.5', title: 'The Carnot principles', sub: 'limits set by two temperatures',
    body: `
      <p class="lede">Two <b>Carnot principles</b> follow from the second law:</p>
      <ol><li>An irreversible engine is always less efficient than a reversible one operating between the same two reservoirs.</li><li>All reversible engines between the same two reservoirs have the same efficiency.</li></ol>
      <p>So the efficiency of a reversible engine depends only on the reservoir temperatures, which defines the <b>thermodynamic (Kelvin) temperature scale</b>: <i>Q</i><sub>H</sub>/<i>Q</i><sub>L</sub> = <i>T</i><sub>H</sub>/<i>T</i><sub>L</sub>. With it, the best possible performances are</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_\text{th,rev} &= 1 - \frac{T_L}{T_H} \\ \text{COP}_\text{R,rev} &= \frac{1}{T_H/T_L - 1} \\ \text{COP}_\text{HP,rev} &= \frac{1}{1 - T_L/T_H}\end{aligned}`)}</div>
      <p>in kelvin, always. Raising <i>T</i><sub>H</sub> or lowering <i>T</i><sub>L</sub> raises the limit, which is why power plants chase higher steam temperatures.</p>
      <p><b>Examples.</b></p>
      <ul><li>An engine between ${M.EX_ENG.TH} K and ${M.EX_ENG.TL} K: at most 1 − ${M.EX_ENG.TL}/${M.EX_ENG.TH} = ${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%.</li>
      <li>A refrigerator at ${M.EX_FR.TL} °C in a ${M.EX_FR.TH} °C kitchen: COP<sub>R</sub> ≤ 1/(${f(M.EX_FR.TH + K0, 2)}/${f(M.EX_FR.TL + K0, 2)} − 1) = ${f(M.COPR_MAX, 1)}.</li>
      <li>A heat pump keeping a house at ${M.EX_HP.TH} °C when it is ${M.EX_HP.TL} °C outside: COP<sub>HP</sub> ≤ ${f(M.COPHP_MAX, 1)}.</li>
      <li>An inventor claims an engine that takes ${M.CLAIM.QH} kJ from a ${M.CLAIM.TH} K source, rejects to ${M.CLAIM.TL} K and delivers ${M.CLAIM.W} kJ: η = ${f(100 * M.CLAIM_ETA, 0)}%, above the ${f(100 * M.CLAIM_MAX, 0)}% limit. Impossible.</li></ul>
      <p>Real machines fall well short of these limits, but the limits tell an engineer how much room is left.</p>`,
    cam: { target: [ST.limits - 0.4, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'limNow', look: {}, scene: 'limits',
    fig: 'The Carnot efficiency',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hot: { text: 'A thermal energy reservoir at high temperature: the furnace or reactor. It supplies heat without its temperature changing.', facts: () => [['Q_H', `${M.ENG.QH} MW`]] },
  cold: { text: 'A thermal energy reservoir at low temperature: a river, a lake, the atmosphere. It absorbs the rejected heat.', facts: () => [['Q_L', `${M.ENG_QL} MW`]] },
  engine: { text: 'The engine runs in a cycle, so it stores no energy: over each cycle, heat in = work out + heat rejected.', facts: () => [['η', `${f(100 * M.ENG_ETA, 0)}%`]] },
  flows: { text: 'The energy flows, as streams: of every 100 units of heat in, 38 leave as work and 62 are rejected.', facts: () => [['Q_H', `${M.ENG.QH} MW`], ['W', `${M.ENG.W} MW`], ['Q_L', `${M.ENG_QL} MW`]] },
  kp: { text: 'An engine that turns all of the heat from one reservoir into work, rejecting nothing. The Kelvin–Planck statement says it cannot exist.', facts: () => [['η claimed', '100%'], ['status', 'violates the second law']] },
  kitchen: { text: 'The warm surroundings. The refrigerator’s coils at the back reject heat into them.', facts: () => [['Q_H', `${M.FR_QH} W`]] },
  inside: { text: 'The cold food compartment, from which heat is removed.', facts: () => [['Q_L', `${M.FR.QL} W`]] },
  fridge: { text: 'The refrigerator: a cycle driven by the compressor’s work, moving heat from cold to hot.', facts: () => [['COP_R', f(M.COP_R, 1)], ['COP as a heat pump', f(M.COP_HP, 1)]] },
  rflows: { text: 'Heat removed plus work in equals heat rejected: Q_H = Q_L + W.', facts: () => [['Q_L', `${M.FR.QL} W`], ['W', `${M.FR.W} W`], ['Q_H', `${M.FR_QH} W`]] },
  clausius: { text: 'A device that moves heat from cold to hot with no work in. The Clausius statement says it cannot exist.', facts: () => [['W in', '0'], ['status', 'violates the second law']] },
  floor: { text: 'Friction between block and floor turns the block’s kinetic energy into internal energy, warming both a little.', facts: s => [['energy dissipated so far', `${f(M.SLIDE_KE * (1 - (1 - Math.min(M.slideU(s.c) / 0.6, 1)) ** 2), 1)} J`]] },
  block: { text: `A ${M.SLIDE.m} kg block launched at ${M.SLIDE.V} m/s.`, facts: () => [['KE at the start', `${f(M.SLIDE_KE, 0)} J`]] },
  never: { text: 'The reverse process: the warm floor cooling and pushing the block back. It would conserve energy, but it never happens: friction is an irreversibility.', facts: () => [['observed', 'never']] },
  kebars: { text: 'Kinetic energy falls to zero; internal energy rises by the same amount.', facts: () => [['total', `${f(M.SLIDE_KE, 0)} J, conserved`]] },
  gas: { text: 'One kilogram of air, the working fluid. Its temperature stays fixed on the isotherms and changes on the adiabats.', facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['T', `${st.T.toFixed(0)} K`], ['v', `${f(st.v, 3)} m³/kg`], ['P', `${f(st.P, 0)} kPa`]]; } },
  cpiston: { text: 'A frictionless piston, moved slowly enough that the gas passes through equilibrium states.', facts: s => [['process', M.LEGS[M.legOf(s.c)].name]] },
  contact: { text: 'The cylinder stands on the hot reservoir for the isothermal expansion, on insulation for the adiabats, on the cold reservoir for the isothermal compression.', facts: s => [['now', ['hot reservoir', 'insulation', 'cold reservoir', 'insulation'][M.legOf(s.c)]]] },
  cycle: { text: 'Two isotherms (red at T_H, blue at T_L) and two adiabats. Heat crosses only on the isotherms, at a single temperature each: that is what makes it reversible.', facts: () => [['q_H', `${f(M.QH_C, 2)} kJ/kg`], ['q_L', `${f(M.QL_C, 2)} kJ/kg`], ['η', `${f(100 * M.ETA_C, 1)}%`]] },
  cnow: { text: 'The state now. The area enclosed by the loop is the net work per cycle.', facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['leg', M.LEGS[M.legOf(s.c)].name], ['T', `${st.T.toFixed(0)} K`], ['w_net', `${f(M.W_C, 2)} kJ/kg`]]; } },
  etaCurve: { text: 'The Carnot efficiency for a sink at 300 K. It rises steeply at first, then ever more slowly toward 1.', facts: () => [['at 600 K', '50%'], ['at 1500 K', `${f(100 * M.etaMax(1500), 0)}%`]] },
  example: { text: 'An engine between 800 K and 300 K: no engine, however perfect, can turn more than this fraction of its heat into work.', facts: () => [['η_max', `${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%`]] },
  claim: { text: 'A claimed engine above the curve: more efficient than a reversible engine between the same temperatures, so it cannot exist.', facts: () => [['claimed', `${f(100 * M.CLAIM_ETA, 0)}%`], ['limit', `${f(100 * M.CLAIM_MAX, 0)}%`]] },
  limNow: { text: 'A source temperature and the best any engine can do with it, rejecting heat at 300 K.', facts: s => [['T_H', `${M.limT(s.c).toFixed(0)} K`], ['η_max', `${f(100 * M.etaMax(M.limT(s.c)), 1)}%`]] },
};
