// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { SP, ST, TH, DS } = M;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Circuit theorems', sub: 'superposition, Thévenin, Norton and maximum power',
    body: `
      <p class="lede">Often only one part of a circuit matters: the load at the end of it, the device plugged into it. Circuit theorems let you replace everything else with something much simpler that behaves the same at the terminals.</p>
      <p>On the left, a ${TH.Vs} V source and three resistors drive a load through terminals a and b. On the right, a ${g(M.VTH)} V source behind a single ${g(M.RTH)} Ω resistor. Connect the same ${M.RL_EX} Ω load to either and it gets the same ${g(M.iLoad(M.RL_EX))} A: from the terminals, the two cannot be told apart. The one on the right is the <b>Thévenin equivalent</b> of the one on the left.</p>
      <p>All of this rests on <b>linearity</b>. A circuit built of resistors, linear dependent sources and independent sources has outputs that are linear in its sources, and that gives:</p>
      <ul class="rules">
        <li><b>superposition</b>: find the effect of each source alone, and add;</li>
        <li><b>source transformation</b>: trade a voltage source and series resistor for a current source and parallel resistor;</li>
        <li><b>Thévenin’s</b> and <b>Norton’s theorems</b>: any linear two-terminal network is one source and one resistor;</li>
        <li><b>maximum power transfer</b>: the load that gets the most power from a network.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4 }), lit: 'opThev', look: {}, scene: 'open',
    fig: 'A network and its equivalent',
  },
  {
    kicker: '4.1', title: 'Superposition', sub: 'one source at a time',
    body: `
      <p class="lede">In a linear circuit, any voltage or current is the sum of the contributions of each independent source acting alone.</p>
      <p>To let one source act alone, <b>turn off</b> the others: a voltage source set to 0 V is a <b>short circuit</b>; a current source set to 0 A is an <b>open circuit</b>. Dependent sources are never turned off; they stay, controlled by whatever they depend on.</p>
      <p>The circuit has a ${SP.Vs} V and a ${SP.Is} A source. For the voltage <i>v</i> across ${SP.R2} Ω:</p>
      <ul class="rules">
        <li>${SP.Vs} V alone (the ${SP.Is} A source opened): a divider, <i>v</i>′ = ${SP.Vs} × ${SP.R2}/(${SP.R1} + ${SP.R2}) = ${g(M.V_VS)} V;</li>
        <li>${SP.Is} A alone (the ${SP.Vs} V source shorted): ${SP.Is} A into ${SP.R1} ∥ ${SP.R2} = ${g(SP.R1 * SP.R2 / (SP.R1 + SP.R2))} Ω, so <i>v</i>″ = ${g(M.V_IS)} V;</li>
        <li>together: <i>v</i> = ${g(M.V_VS)} + ${g(M.V_IS)} = <b>${g(M.V_BOTH)} V</b>.</li>
      </ul>
      <p>Check by nodal analysis: ${tex.inline(String.raw`\frac{v - ${SP.Vs}}{${SP.R1}} + \frac{v}{${SP.R2}} = ${SP.Is}`)} gives <i>v</i> = ${g(M.V_BOTH)} V.</p>
      <p><b>Power does not superpose.</b> It goes as the square of voltage or current. The ${SP.R2} Ω resistor absorbs ${g(M.V_BOTH)}²/${SP.R2} = ${g(M.P_BOTH, 1)} W, not ${g(M.V_VS)}²/${SP.R2} + ${g(M.V_IS)}²/${SP.R2} = ${g(M.P_PARTS, 1)} W. Add the voltages or currents first, then find the power.</p>
      <p>Superposition earns its keep when the sources are of different kinds: a dc bias plus a small signal in an amplifier, or sources at different frequencies (Chapter 8).</p>`,
    cam: cam('superpos', 22, { az: 5 }), lit: 'spBoth', look: {}, scene: 'superpos',
    fig: 'Each source alone, then both',
  },
  {
    kicker: '4.2', title: 'Source transformation', sub: 'series voltage source ⇄ parallel current source',
    body: `
      <p class="lede">A voltage source <i>v<sub>s</sub></i> in series with a resistor <i>R</i> can be replaced by a current source <i>i<sub>s</sub></i> = <i>v<sub>s</sub></i>/<i>R</i> in parallel with the same <i>R</i>, and back again. Nothing outside can tell the difference.</p>
      <p>Why: connect any load <i>R<sub>L</sub></i>. On the left the load voltage is a divider, ${tex.inline(String.raw`v_s\frac{R_L}{R + R_L}`)}. On the right it is ${tex.inline(String.raw`i_s\,(R \parallel R_L) = \frac{v_s}{R}\cdot\frac{RR_L}{R + R_L}`)}, the same thing. In the figure, ${ST.Vs} V behind ${ST.R} Ω becomes ${g(M.ST_I)} A beside ${ST.R} Ω; at <i>R<sub>L</sub></i> = 3 Ω both give ${g(M.vLoadV(3))} V.</p>
      <p>Points to watch:</p>
      <ul class="rules">
        <li>the current source’s arrow points toward the voltage source’s + terminal;</li>
        <li>the equivalence holds for what is outside; inside, the two dissipate different power (with nothing connected, the left circuit dissipates nothing, the right one ${g(M.ST_I ** 2 * ST.R)} W in its resistor);</li>
        <li>an ideal source with no resistor (<i>R</i> = 0 or ∞) can’t be transformed.</li>
      </ul>
      <p>Repeated transformations can collapse a ladder of sources and resistors into one source, often faster than writing node equations.</p>`,
    cam: cam('transform', 21, { az: -5 }), lit: 'stLoad', look: {}, scene: 'transform',
    fig: 'Two equivalent sources',
  },
  {
    kicker: '4.3', title: 'Thévenin’s theorem', sub: 'any linear network is a source behind a resistor',
    body: `
      <p class="lede">Seen from two terminals, any linear network is equivalent to a voltage source <i>V</i><sub>Th</sub> in series with a resistor <i>R</i><sub>Th</sub> (Léon Charles Thévenin, 1883).</p>
      <ul class="rules">
        <li><b><i>V</i><sub>Th</sub></b> is the <b>open-circuit voltage</b> at the terminals. With nothing connected, no current flows in the ${TH.R3} Ω, so <i>V</i><sub>Th</sub> is the divider voltage: ${TH.Vs} × ${TH.R2}/(${TH.R1} + ${TH.R2}) = <b>${g(M.VTH)} V</b>.</li>
        <li><b><i>R</i><sub>Th</sub></b> is the resistance seen at the terminals with every independent source turned off. Short the ${TH.Vs} V source: ${TH.R1} ∥ ${TH.R2} + ${TH.R3} = <b>${g(M.RTH_DIRECT)} Ω</b>.</li>
      </ul>
      <p>A third measurement ties them together: short the terminals and a <b>short-circuit current</b> <i>i</i><sub>sc</sub> = ${g(M.ISC)} A flows, so <i>R</i><sub>Th</sub> = <i>V</i><sub>Th</sub>/<i>i</i><sub>sc</sub> = ${g(M.VTH)}/${g(M.ISC)} = ${g(M.RTH)} Ω. Any two of the three give the third.</p>
      <p>The graph shows why one source and one resistor are enough. Whatever load is attached, the terminal voltage and current lie on one straight line, ${tex.inline(String.raw`v_{ab} = ${g(M.VTH)} - ${g(M.RTH)}\,i`)}, from the open-circuit point to the short-circuit point. A linear network can only produce a straight line, and a straight line has two numbers: its intercept (<i>V</i><sub>Th</sub>) and its slope (−<i>R</i><sub>Th</sub>). The load sets the operating point, where its own line <i>v</i> = <i>R<sub>L</sub>i</i> crosses.</p>
      <p>With the ${M.RL_EX} Ω load: <i>i</i> = ${g(M.VTH)}/(${g(M.RTH)} + ${M.RL_EX}) = ${g(M.iLoad(M.RL_EX))} A, without solving the network again.</p>`,
    cam: cam('thevenin', 25, { az: 6 }), lit: 'thLine', look: {}, scene: 'thevenin',
    fig: 'A network and its terminal line',
  },
  {
    kicker: '4.4', title: 'Norton’s theorem', sub: 'or a current source beside a resistor',
    body: `
      <p class="lede">The same network is equally a current source <i>i</i><sub>N</sub> in parallel with a resistor <i>R</i><sub>N</sub> (Edward Norton, 1926). It is the source transformation of the Thévenin equivalent:</p>
      <div class="eq">${tex(String.raw`i_N = i_{\text{sc}} = \frac{V_{\text{Th}}}{R_{\text{Th}}} = \frac{${g(M.VTH)}}{${g(M.RTH)}} = ${g(M.ISC)}\ \text{A} \qquad R_N = R_{\text{Th}} = ${g(M.RTH)}\ \Omega`)}</div>
      <p>The Norton current is the current that flows through a short across the terminals. In the figure, a short across each form carries ${g(M.ISC)} A. In the Thévenin form it is limited by the series resistor; in the Norton form, the short takes all of the source’s current, and none goes through the ${g(M.RTH)} Ω beside it.</p>
      <p>Which to use is a matter of convenience. Thévenin suits loads in series, and voltage-source thinking (a battery, an amplifier’s output); Norton suits loads in parallel, and current-source thinking (a transistor’s collector, a photodiode).</p>
      <p>To find either, use whichever two of <i>v</i><sub>oc</sub>, <i>i</i><sub>sc</sub> and <i>R</i><sub>Th</sub> are easiest. Turning the sources off works only when every source is independent; the next page handles dependent ones.</p>`,
    cam: cam('norton', 21, { az: -5 }), lit: 'noNorton', look: {}, scene: 'norton',
    fig: 'Thévenin and Norton forms',
  },
  {
    kicker: '4.5', title: 'Equivalents with dependent sources', sub: 'the test-source method',
    body: `
      <p class="lede">A dependent source can’t be turned off, because its value is tied to the rest of the circuit. To find <i>R</i><sub>Th</sub>, turn off only the independent sources, then drive the terminals with a <b>test source</b> and measure the response:</p>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{v_T}{i_T}`)}</div>
      <p>The network in the figure is a ${DS.R} Ω resistor with a current-controlled current source beside it, feeding ${DS.beta}<i>i<sub>x</sub></i> back into terminal a. Apply <i>v<sub>T</sub></i> = ${DS.vT} V:</p>
      <ul class="rules">
        <li>the resistor takes <i>i<sub>x</sub></i> = ${DS.vT}/${DS.R} = ${g(M.DS_IX, 3)} A;</li>
        <li>the dependent source supplies ${DS.beta}<i>i<sub>x</sub></i> = ${g(DS.beta * M.DS_IX, 3)} A of that itself;</li>
        <li>the test source supplies the rest: <i>i<sub>T</sub></i> = ${g(M.DS_IX, 3)} − ${g(DS.beta * M.DS_IX, 3)} = ${g(M.DS_IT, 3)} A.</li>
      </ul>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{${DS.vT}}{${g(M.DS_IT, 3)}} = ${g(M.DS_RTH)}\ \Omega`)}</div>
      <p>The ${DS.R} Ω resistor looks like ${g(M.DS_RTH)} Ω from outside: the dependent source does half its work. Feedback through dependent sources can make a resistance look larger, smaller, or even negative, which is how amplifiers shape the impedances they present. With no independent sources inside, <i>V</i><sub>Th</sub> = 0.</p>`,
    cam: cam('dependent', 15, { az: 6 }), lit: 'dsTest', look: {}, scene: 'dependent',
    fig: 'A test source on a dependent network',
  },
  {
    kicker: '4.6', title: 'Maximum power transfer', sub: 'the load that takes the most',
    body: `
      <p class="lede">A network with Thévenin equivalent <i>V</i><sub>Th</sub>, <i>R</i><sub>Th</sub> delivers to a load <i>R<sub>L</sub></i></p>
      <div class="eq">${tex(String.raw`p_L = i^2R_L = \left(\frac{V_{\text{Th}}}{R_{\text{Th}} + R_L}\right)^2 R_L`)}</div>
      <p>A tiny load gets a large current but little voltage; a huge one, large voltage but little current. Between them is a peak. Setting <i>dp<sub>L</sub></i>/<i>dR<sub>L</sub></i> = 0 gives</p>
      <div class="eq">${tex(String.raw`R_L = R_{\text{Th}} \qquad p_{\max} = \frac{V_{\text{Th}}^2}{4R_{\text{Th}}}`)}</div>
      <p>For the network of this chapter, the load that takes the most is <b>${g(M.RTH)} Ω</b>, and it gets ${g(M.VTH)}²/(4 × ${g(M.RTH)}) = <b>${g(M.PMAX)} W</b>. Either side of it the power falls off: ${g(M.pLoad(2), 2)} W at 2 Ω, ${g(M.pLoad(32), 2)} W at 32 Ω.</p>
      <p>At the peak, the load and <i>R</i><sub>Th</sub> carry the same current and the same resistance, so they get the same power: only <b>half</b> of the source’s power reaches the load. Matching is right where the signal is weak and every microwatt counts (an antenna and its receiver, an audio stage); it is wrong for power delivery. A power grid runs its loads at much higher resistance than the source’s, so that most of the power arrives (efficiency <i>R<sub>L</sub></i>/(<i>R</i><sub>Th</sub> + <i>R<sub>L</sub></i>), ${g(100 * M.eff(32), 1)}% at 32 Ω here).</p>`,
    cam: cam('maxpower', 23, { az: -5 }), lit: 'mpCurve', look: {}, scene: 'maxpower',
    fig: 'Load power against load resistance',
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opNet: { text: 'The network: a source and three resistors. Only terminals a and b are reachable.', facts: () => [['open-circuit v', `${g(M.VTH)} V`], ['short-circuit i', `${g(M.ISC)} A`]] },
  opThev: { text: 'One source and one resistor, with the same terminal behavior.', facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  opLoad: { text: 'The same load on each: the same current flows.', facts: () => [['R_L', `${M.RL_EX} Ω`], ['i', `${g(M.iLoad(M.RL_EX))} A`]] },
  spBoth: { text: 'Both sources acting.', facts: () => [['v', `${g(M.V_BOTH)} V`]] },
  spVs: { text: 'The voltage source alone: the current source is an open circuit.', facts: () => [['v′', `${g(M.V_VS)} V`]] },
  spIs: { text: 'The current source alone: the voltage source is a short circuit.', facts: () => [['v″', `${g(M.V_IS)} V`]] },
  stSeries: { text: 'A voltage source behind a series resistor.', facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  stParallel: { text: 'The transformed source: v_s/R beside the same R.', facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadI(R))} V`]]; } },
  stLoad: { text: 'The load voltage is identical on both sides at every R_L.', facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  thNet: { text: 'The network to replace.', facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  thLoad: { text: 'The load, swept from 0.6 to 60 Ω.', facts: s => { const R = M.loadTh(s.c); return [['R_L', `${r(R)} Ω`], ['i', `${r(M.iLoad(R))} A`]]; } },
  thLine: { text: 'Every terminal (i, v) pair lies on this line. Its intercept is V_Th, its slope −R_Th.', facts: () => [['v at i = 0', `${g(M.VTH)} V`], ['i at v = 0', `${g(M.ISC)} A`]] },
  thOp: { text: 'The load line meets the terminal line here.', facts: s => { const R = M.loadTh(s.c), i = M.iLoad(R); return [['i', `${r(i)} A`], ['v', `${r(M.vTerm(i))} V`]]; } },
  noThev: { text: 'The Thévenin form.', facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  noNorton: { text: 'The Norton form: the current source equals the short-circuit current.', facts: () => [['i_N', `${g(M.ISC)} A`], ['R_N', `${g(M.RTH)} Ω`]] },
  noShort: { text: 'A short across the terminals carries the same current in both forms.', facts: () => [['i_sc', `${g(M.ISC)} A`]] },
  dsNet: { text: 'A resistor and a current-controlled current source, no independent sources.', facts: () => [['R', `${DS.R} Ω`], ['gain', `${DS.beta}`]] },
  dsTest: { text: 'A 1 V test source: the current it supplies gives R_Th.', facts: () => [['v_T', `${DS.vT} V`], ['i_T', `${g(M.DS_IT, 3)} A`], ['R_Th', `${g(M.DS_RTH)} Ω`]] },
  dsIx: { text: 'The controlling current, through the resistor.', facts: () => [['i_x', `${g(M.DS_IX, 3)} A`]] },
  mpThev: { text: 'The network, reduced to its Thévenin equivalent.', facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  mpLoad: { text: 'The load resistance, swept.', facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`], ['efficiency', `${r(100 * M.eff(R), 0)}%`]]; } },
  mpCurve: { text: 'p_L against R_L: small on both sides, a peak where the load matches R_Th.', facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`]]; } },
  mpPeak: { text: 'The maximum: R_L = R_Th, and half the power is lost inside the source.', facts: () => [['R_L', `${g(M.RTH)} Ω`], ['p_max', `${g(M.PMAX)} W`], ['efficiency', '50%']] },
};
