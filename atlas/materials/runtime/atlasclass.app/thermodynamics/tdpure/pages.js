// The chapter, page by page (engineering thermodynamics, chapter 2: pure substances): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js (and through
// it from props.js's IAPWS-95 steam data).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.ATM, Q = M.Q2;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Pure substances', sub: 'water, steam and the property tables',
    body: `
      <p class="lede">Most of the world’s electricity comes from boiling water: steam drives the turbines in coal, gas, nuclear and solar-thermal plants alike. To design any of them you need to know water’s properties in every state it passes through, liquid, boiling, and vapor.</p>
      <p>A <b>pure substance</b> has the same chemical composition throughout: water, nitrogen, helium, carbon dioxide. A mixture of liquid water and steam is still a pure substance, and so is air, as long as it stays a gas and its composition doesn’t change.</p>
      <p>In the cylinder, water at ${M.HEAT.T1} °C is heated under a piston that holds it at 1 atm. It warms, starts to boil at ${f(A.T, 2)} °C, turns entirely to vapor, then keeps heating as superheated steam to ${M.HEAT.T5} °C. On the diagram its state climbs the left edge of the dome, crosses it at one temperature, and leaves on the right.</p>
      <p>This chapter is about reading that diagram and the tables behind it: the phases, saturation, the vapor dome, quality, and when a gas can be treated as ideal.</p>`,
    cam: { target: [ST.heat - 1.6, -0.2, 0], az: 4, el: 6, dist: 44 }, lit: 'state', look: {}, scene: 'heat',
    fig: 'Water heated at 1 atm',
  },
  {
    kicker: '2.1', title: 'Phase change at constant pressure', sub: 'five states of water at 1 atm',
    body: `
      <p class="lede">Follow the water in the cylinder through five states, all at 101.325 kPa:</p>
      <ol><li><b>Compressed (subcooled) liquid</b>, ${M.HEAT.T1} °C. Not about to boil. Heating it raises its temperature and barely changes its volume: <i>v</i> = ${f(M.V20, 6)} m³/kg.</li>
      <li><b>Saturated liquid</b>, ${f(A.T, 2)} °C. About to boil: any more heat starts vaporizing it.</li>
      <li><b>Saturated liquid–vapor mixture.</b> Boiling. The temperature stays at ${f(A.T, 2)} °C while heat goes into turning liquid into vapor, and the volume grows enormously.</li>
      <li><b>Saturated vapor</b>, ${f(A.T, 2)} °C. The last drop has just vaporized: <i>v</i> = ${f(A.vg, 4)} m³/kg, ${f(M.EXPAND, 0)} times the liquid’s volume. Any heat removed would start condensing it.</li>
      <li><b>Superheated vapor</b>, ${M.HEAT.T5} °C. Not about to condense; its temperature rises again with heating (<i>v</i> = ${f(M.HOT.v, 4)} m³/kg).</li></ol>
      <p>Boiling 1 kg at 1 atm takes ${f(M.HFG_ATM, 1)} kJ, the <b>enthalpy of vaporization</b> <i>h</i><sub>fg</sub> (latent heat), nearly seven times the ${f(M.WARM, 1)} kJ it took to warm it from ${M.HEAT.T1} °C to boiling (<i>h</i><sub>f</sub> rises from ${M.HF20} to ${A.hf} kJ/kg). Cool it, and the same path runs backward: the steam condenses at ${f(A.T, 2)} °C and gives that energy back.</p>
      <p>The diagram plots <i>v</i> on a log scale. On a linear one the whole liquid region would be a hair-thin line against the left axis.</p>`,
    cam: { target: [ST.heat + 1.0, -0.4, 0], az: 0, el: 4, dist: 29 }, lit: 'isobar', look: {}, scene: 'heat',
    fig: 'Five states along one isobar',
  },
  {
    kicker: '2.2', title: 'Saturation temperature and pressure', sub: 'where water boils',
    body: `
      <p class="lede">At a given pressure, a pure substance boils at one temperature, its <b>saturation temperature</b> <i>T</i><sub>sat</sub>. At a given temperature it boils at one pressure, its <b>saturation pressure</b> <i>P</i><sub>sat</sub>. The two are tied together by the saturation curve.</p>
      <p>Lower the pressure and water boils cooler; raise it and it boils hotter:</p>
      <table class="data"><tr><th>place</th><th><i>P</i> (kPa)</th><th><i>T</i><sub>sat</sub> (°C)</th></tr>
      ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${f(p.P, 1)}</td><td>${f(p.T, 2)}</td></tr>`).join('')}</table>
      <p>(The mountain pressures are the standard atmosphere’s at 1609 m and 8849 m; the weather moves them a few kPa.) Pasta takes longer to cook in Denver because its water can’t get above about ${f(M.PLACES[1].T, 0)} °C. A pressure cooker does the opposite, about 100 kPa above the atmosphere, so its water reaches ${f(M.PLACES[3].T, 0)} °C.</p>
      <p>Engineers use the same physics on purpose. A steam power plant’s condenser runs at a few kPa, so steam condenses there at 40 to 50 °C and can dump its heat into a river or cooling tower. A refrigerator’s evaporator runs its refrigerant at a low pressure so that it boils below freezing (Chapter 7).</p>`,
    cam: { target: [ST.psat - 0.2, -0.3, 0], az: 0, el: 4, dist: 25 }, lit: 'boilNow', look: {}, scene: 'psat',
    fig: 'The saturation curve',
  },
  {
    kicker: '2.3', title: 'The T–v diagram and the vapor dome', sub: 'every state of water on one picture',
    body: `
      <p class="lede">Repeat the heating at higher pressures and join up the saturated states: the saturated-liquid states make the left side of a <b>dome</b>, the saturated-vapor states the right side.</p>
      <ul><li>Left of the dome: <b>compressed liquid</b>. Inside it: the <b>saturated liquid–vapor mixture</b>. Right of it: <b>superheated vapor</b>.</li>
      <li>Each <b>isobar</b> crosses the dome flat, at its saturation temperature: ${M.ISOBARS.map(b => `${b.name} at ${f(b.Ts, 2)} °C`).join(', ')}.</li>
      <li>The higher the pressure, the shorter that flat stretch. At the top of the dome it shrinks to a point, the <b>critical point</b>: ${M.CRIT.T} °C and ${f(M.CRIT.P / 1000, 3)} MPa for water. Above it there is no distinct boiling: the liquid turns into vapor smoothly, with no flat stretch and no surface between phases.</li></ul>
      <p>The same dome appears on the <i>P</i>–<i>v</i> diagram (with isotherms instead of isobars) and on the <i>T</i>–<i>s</i> diagram of Chapter 6. Every substance has one; refrigerants are chosen for where theirs sits.</p>
      <p>Below the triple point (0.01 °C and 0.6117 kPa for water), the liquid can’t exist at all: ice turns straight to vapor, as frost disappears on a cold, dry day without melting.</p>`,
    cam: { target: [ST.dome - 0.3, -0.2, 0], az: 0, el: 4, dist: 26 }, lit: 'isobars', look: {}, scene: 'dome',
    fig: 'Three isobars across the dome',
  },
  {
    kicker: '2.4', title: 'Quality and the property tables', sub: 'how much of the mixture is vapor',
    body: `
      <p class="lede">Inside the dome, temperature and pressure aren’t independent (one fixes the other), so they can’t fix the state on their own. The extra property is the <b>quality</b>, the mass fraction that is vapor:</p>
      <div class="eq">${tex(String.raw`x = \frac{m_\text{vapor}}{m_\text{total}}`)}</div>
      <p><i>x</i> = 0 is saturated liquid, <i>x</i> = 1 saturated vapor. Any specific property of the mixture is a mass-weighted average of the two saturated values, which the tables list with subscript f (liquid) and g (vapor), and fg for the difference:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= v_f + x\,v_{fg} \\ u &= u_f + x\,u_{fg} \\ h &= h_f + x\,h_{fg}\end{aligned}`)}</div>
      <p>Rearranged, <i>x</i> = (<i>v</i> − <i>v</i><sub>f</sub>)/<i>v</i><sub>fg</sub>: the state sits a fraction <i>x</i> of the way from <i>v</i><sub>f</sub> to <i>v</i><sub>g</sub>, the <b>lever rule</b>.</p>
      <p><b>Example.</b> A rigid tank holds ${f(M.QUAL.m, 2)} kg of water at 200 kPa with quality ${f(M.QUAL.x, 2)}. The table gives <i>T</i><sub>sat</sub> = ${Q.T} °C, <i>v</i><sub>f</sub> = ${Q.vf}, <i>v</i><sub>g</sub> = ${Q.vg} m³/kg, <i>h</i><sub>f</sub> = ${Q.hf} and <i>h</i><sub>fg</sub> = ${Q.hfg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= ${Q.vf} + ${M.QUAL.x}(${f(Q.vg - Q.vf, 5)}) \\ &= ${f(M.EX_v, 4)}\ \text{m}^3\text{/kg} \\ V &= mv = ${f(M.EX_V, 3)}\ \text{m}^3 \\ h &= ${Q.hf} + ${M.QUAL.x}(${Q.hfg}) \\ &= ${f(M.EX_h, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>The other way round: ${f(M.INV.m, 2)} kg in a ${f(M.INV.V, 3)} m³ tank at 200 kPa has <i>v</i> = ${f(M.INV_v, 4)} m³/kg, between <i>v</i><sub>f</sub> and <i>v</i><sub>g</sub>, so it is a mixture with <i>x</i> = (${f(M.INV_v, 4)} − ${Q.vf})/${f(Q.vg - Q.vf, 5)} = ${f(M.INV_x, 3)}.</p>
      <p>Outside the dome, <i>T</i> and <i>P</i> together fix the state, and the <b>superheated</b> table lists <i>v</i>, <i>u</i>, <i>h</i>, <i>s</i> at each pair. When a value falls between entries, interpolate linearly. Compressed liquid is rarely tabulated in detail: use the saturated-liquid value at the same temperature (<i>v</i> ≈ <i>v</i><sub>f@T</sub>, <i>u</i> ≈ <i>u</i><sub>f@T</sub>).</p>`,
    cam: { target: [ST.quality + 0.1, -0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'lever', look: {}, scene: 'quality',
    fig: 'A mixture and its lever',
  },
  {
    kicker: '2.5', title: 'The ideal gas and compressibility', sub: 'when Pv = RT is good enough',
    body: `
      <p class="lede">Far from the dome, at low density, a gas obeys the <b>ideal-gas equation of state</b>:</p>
      <div class="eq">${tex(String.raw`Pv = RT \qquad PV = mRT \\ R = \frac{R_u}{M}`)}</div>
      <p><i>R</i><sub>u</sub> = 8.314 kJ/(kmol·K) is the universal gas constant and <i>M</i> the molar mass, so each gas has its own <i>R</i>: ${M.TIRE.R} kJ/(kg·K) for air, ${f(M.R_WATER, 4)} for water vapor. <i>P</i> and <i>T</i> are absolute.</p>
      <p><b>Example.</b> A car tire holds ${f(M.TIRE.V, 3)} m³ of air at ${M.TIRE.P} kPa absolute and ${M.TIRE.T} °C: <i>m</i> = <i>PV</i>/(<i>RT</i>) = (${M.TIRE.P})(${M.TIRE.V})/((${M.TIRE.R})(${f(M.TIRE.T + 273.15, 2)})) = ${f(M.TIRE_M, 4)} kg.</p>
      <p>How far a real gas strays is measured by the <b>compressibility factor</b>:</p>
      <div class="eq">${tex(String.raw`Z = \frac{Pv}{RT}`)}</div>
      <p><i>Z</i> = 1 for an ideal gas. Air at room conditions has <i>Z</i> within a fraction of a percent of 1, far above its critical temperature and far below its critical pressure. Steam in a power plant is another matter.</p>
      <p><b>Example.</b> Steam at ${f(M.ZEX.P / 1000, 0)} MPa and ${M.ZEX.T} °C. The ideal-gas equation gives <i>v</i> = <i>RT</i>/<i>P</i> = (${f(M.R_WATER, 4)})(${f(M.ZEX.T + 273.15, 2)})/${M.ZEX.P} = ${f(M.ZEX_IDEAL, 5)} m³/kg. The superheated table gives ${f(M.ZEX_TABLE, 5)} m³/kg, so the ideal-gas value is ${f(100 * M.ZEX_ERR, 1)}% too high and <i>Z</i> = ${f(M.ZEX_Z, 3)}.</p>
      <p>The rule: treat a gas as ideal when its pressure is small compared with its critical pressure or its temperature is well above its critical temperature (more than about twice). Use the tables for steam and refrigerants near their domes.</p>`,
    cam: { target: [ST.z - 0.2, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'zcurve', look: {}, scene: 'z',
    fig: 'How ideal is steam?',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const st = s => M.heatState(M.heatU(s.c));
export const PLATES = {
  water: { text: 'One kilogram of water, its pressure held at 1 atm. Heat changes its temperature or its phase, never both at once.', facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase], ['v', `${q.v < 0.01 ? q.v.toFixed(6) : q.v.toFixed(4)} m³/kg`], ...(q.x === null ? [] : [['quality x', q.x.toFixed(2)]])]; } },
  piston: { text: 'The weight keeps the pressure on the water at 101.325 kPa throughout. The piston rises as the water expands; drawn on a log scale, since the vapor takes up about 1600 times the liquid’s volume.', facts: () => [['P', '101.325 kPa']] },
  burner: { text: 'Heat into the water while it warms, boils and superheats; out while it cools and condenses on the way back.', facts: s => [['now', M.heating(s.c) ? 'heating' : 'cooling']] },
  dome: { text: 'The saturated-liquid line (left) and saturated-vapor line (right) meet at the critical point. Between them liquid and vapor coexist.', facts: () => [['critical point', `${M.CRIT.T} °C, ${f(M.CRIT.P / 1000, 3)} MPa`]] },
  isobar: { text: 'Every state the water passes through at 1 atm: nearly vertical in the liquid, flat across the dome, rising in the superheated region.', facts: () => [['T_sat', `${f(A.T, 2)} °C`], ['v_f', `${A.vf} m³/kg`], ['v_g', `${A.vg} m³/kg`]] },
  state: { text: 'The water’s state now. Inside the dome its temperature is fixed by the pressure, and its quality says how far across it is.', facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase]]; } },
  psat: { text: 'Saturation pressure against temperature. On the curve, liquid and vapor coexist; above it the water is liquid, below it vapor.', facts: () => [['at 100 °C', `${f(M.psat(100), 1)} kPa`], ['at 120 °C', `${f(M.psat(120), 1)} kPa`]] },
  places: { text: 'The boiling point of water in four places. Air pressure falls with altitude, and so does the boiling point.', facts: () => M.PLACES.map(p => [p.name, `${f(p.P, 1)} kPa → ${f(p.T, 2)} °C`]) },
  boilNow: { text: 'A pressure and the temperature at which water boils under it, read off the saturation curve.', facts: s => [['P', `${f(M.psatNow(s.c), 1)} kPa`], ['T_sat', `${f(M.tsat(M.psatNow(s.c)), 1)} °C`]] },
  dome2: { text: 'The vapor dome on a T–v diagram, v on a log scale. Its peak is the critical point.', facts: () => [['T_cr', `${M.CRIT.T} °C`], ['P_cr', `${f(M.CRIT.P / 1000, 3)} MPa`], ['v_cr', `${M.CRIT.v} m³/kg`]] },
  isobars: { text: 'Lines of constant pressure. Each crosses the dome flat at its own saturation temperature; the flat stretch shortens as the pressure rises.', facts: () => M.ISOBARS.map(b => [b.name, `T_sat ${f(b.Ts, 2)} °C`]) },
  tour: { text: 'A state moving along one isobar from cold liquid, through the dome, into superheated vapor.', facts: s => { const i = M.domeIsobar(s.c), [v, T] = M.isobarAt(i, M.domeU(s.c)); return [['isobar', M.ISOBARS[i].name], ['T', `${f(T, 1)} °C`], ['v', `${v < 0.01 ? v.toFixed(5) : v.toFixed(4)} m³/kg`]]; } },
  tank: { text: 'Saturated liquid and vapor in a rigid tank at 200 kPa. Even when most of the mass is liquid, the liquid takes up only a sliver of the volume.', facts: s => { const x = M.qualX(s.c); return [['T', `${Q.T} °C`], ['x', x.toFixed(2)], ['liquid share of the volume', `${f(100 * (1 - x) * Q.vf / M.mix(x, Q.vf, Q.vg - Q.vf), 2)}%`]]; } },
  masses: { text: 'The mixture’s mass, split into liquid and vapor. The quality is the vapor’s share.', facts: s => [['m_f / m', f(1 - M.qualX(s.c), 2)], ['m_g / m', f(M.qualX(s.c), 2)]] },
  lever: { text: 'v of the mixture lies on the line from v_f to v_g, a fraction x of the way along. The same rule holds for u, h and s.', facts: s => { const x = M.qualX(s.c); return [['x', x.toFixed(2)], ['v', `${M.mix(x, Q.vf, Q.vg - Q.vf).toFixed(4)} m³/kg`], ['h', `${f(M.mix(x, Q.hf, Q.hfg), 1)} kJ/kg`]]; } },
  zcurve: { text: 'The compressibility factor of steam at 400 °C. Near 1 at low pressure, falling well below it as the pressure approaches the critical pressure.', facts: () => M.Z400.map(([P, Z]) => [`${P} MPa`, `Z = ${Z.toFixed(3)}`]) },
  ideal: { text: 'An ideal gas has Z = 1 at every pressure: its molecules take up no room and don’t attract each other.', facts: () => [['Z', '1']] },
  zNow: { text: 'Z at the pressure shown: below 1, the steam is denser than an ideal gas would be, because its molecules attract each other.', facts: s => [['P', `${f(M.zP(s.c), 1)} MPa`], ['Z', M.zAt(M.zP(s.c)).toFixed(3)]] },
};
