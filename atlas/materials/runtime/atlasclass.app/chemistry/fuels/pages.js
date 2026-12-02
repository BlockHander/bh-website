// The chapter, page by page (IB Chemistry Reactivity 1.3, energy from fuels): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const FU = M.FUELS, CH4 = FU.ch4, OCT = FU.oct, ETH = FU.eth, H2 = FU.h2, MEOH = FU.meoh;
const CO2 = 'CO<sub>2</sub>', H2O = 'H<sub>2</sub>O', O2 = 'O<sub>2</sub>';
const ROW = k => `<tr><td>${FU[k].name}</td><td>${FU[k].f}</td><td>${f(FU[k].dHc, 0)}</td><td>${f(M.specE(k))}</td><td>${FU[k].rho ? f(M.densE(k)) : '–'}</td></tr>`;
const CO2KG = 1000 / CH4.M * M.M_CO2 / 1000;                               // kg CO₂ per kg methane
const OCT_L = 1000 * OCT.rho / OCT.M, OCT_CO2 = OCT_L * 8 * M.M_CO2 / 1000;   // mol per liter; kg CO₂ per liter

export const PAGES = [
  {
    kicker: 'Chapter 11', title: 'Energy from fuels', sub: 'burning, storing and converting chemical energy',
    body: `
      <p class="lede">A fuel is a substance that releases useful energy when it reacts, usually with oxygen. Most of the world’s energy still comes from burning carbon compounds.</p>
      <p>In the figure, methane, the main component of natural gas, burns. With enough oxygen, every carbon atom ends up in carbon dioxide and ${f(-CH4.dHc, 0)} kJ is released per mole of methane. With too little, some carbon stops at carbon monoxide, and less energy comes out.</p>
      <p>This chapter, for IB Chemistry, covers complete and incomplete combustion, the fossil fuels, how fuels are compared by specific energy and energy density, the carbon dioxide they release, biofuels made by photosynthesis, and fuel cells, which turn a fuel’s energy into electricity without burning it.</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'complete', look: {}, scene: 'burn',
    fig: 'Methane burns',
  },
  {
    kicker: 'Reactivity 1.3 · IB Chemistry', title: 'Complete and incomplete combustion', sub: 'where the carbon ends up',
    body: `
      <p class="lede">Combustion is the exothermic reaction of a fuel with oxygen. When a carbon compound burns in plenty of oxygen, combustion is <b>complete</b>: the products are carbon dioxide and water.</p>
      <div class="eq">${tex(String.raw`\text{CH}_4(g) + 2\,\text{O}_2(g) \rightarrow \text{CO}_2(g) + 2\,\text{H}_2\text{O}(l) \qquad \Delta H = ${t(CH4.dHc, 0)}\ \text{kJ mol}^{-1}`)}</div>
      <p>With a limited supply of oxygen, combustion is <b>incomplete</b>. Hydrogen still becomes water, but some carbon is left as carbon monoxide, CO, or as carbon itself, C, seen as soot:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}2\,\text{CH}_4 + 3\,\text{O}_2 &\rightarrow 2\,\text{CO} + 4\,\text{H}_2\text{O} \\ \text{CH}_4 + \text{O}_2 &\rightarrow \text{C} + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Incomplete combustion releases less energy per mole of fuel, because the carbon is not fully oxidized. <b>Example.</b> CO burns on to CO<sub>2</sub> with ΔH = ${f(M.DHC_CO, 0)} kJ mol<sup>−1</sup>, so stopping at CO gives up that much:</p>
      <div class="eq">${tex(String.raw`${f(-CH4.dHc, 0)} - ${f(-M.DHC_CO, 0)} = ${f(M.Q_CO, 0)}\ \text{kJ per mol CH}_4`)}</div>
      <p>That is ${f(100 * M.Q_CO / -CH4.dHc, 0)}% of the energy. Stopping at soot (C burns with ΔH = ${f(M.DHC_C, 0)} kJ mol<sup>−1</sup>) leaves only ${f(M.Q_SOOT, 0)} kJ.</p>
      <p>The products also matter. Carbon monoxide is toxic: it binds to hemoglobin more strongly than oxygen does and cuts the blood’s oxygen supply. It has no color or smell. Soot particles damage the lungs and blacken surfaces. Both are signs that a flame needs more air.</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'incomplete', look: {}, scene: 'burn',
    fig: 'Enough oxygen, and too little',
  },
  {
    kicker: 'Reactivity 1.3 · IB Chemistry', title: 'How much oxygen', sub: 'balancing combustion equations',
    body: `
      <p class="lede">To balance a combustion equation, balance carbon, then hydrogen, and oxygen last, because O<sub>2</sub> appears on its own. Halves are allowed for O<sub>2</sub>, or the whole equation can be doubled.</p>
      <p><b>Example.</b> Octane, C<sub>8</sub>H<sub>18</sub>, a model for gasoline. Eight carbons give 8CO<sub>2</sub>; eighteen hydrogens give 9H<sub>2</sub>O. The products hold 16 + 9 = 25 oxygen atoms, so 12½ O<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_8\text{H}_{18} + 12\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO}_2 + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 8\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO} + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 4\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{C} + 9\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>The figure follows a simple model of a flame with a limited supply: oxygen goes to the hydrogen first, then turns carbon into CO, and only then CO into CO<sub>2</sub>. Below ${M.OCT_CO} mol O<sub>2</sub> per mole of octane, some carbon is left as soot; between ${M.OCT_CO} and ${M.OXY.hi}, CO and CO<sub>2</sub> share the carbon; at ${M.OXY.hi}, combustion is complete.</p>
      <p>Real flames mix all three products, but the trend is the same: the less oxygen, the more CO and soot. That is why engines and heaters are tuned to burn with excess air.</p>`,
    cam: { target: [ST.oxy, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'oxy',
    fig: 'Products against oxygen supplied',
  },
  {
    kicker: 'Reactivity 1.3 · IB Chemistry', title: 'Fossil fuels', sub: 'coal, crude oil and natural gas',
    body: `
      <p class="lede">Coal, crude oil and natural gas are <b>fossil fuels</b>: the remains of organisms buried millions of years ago and changed by heat and pressure without air. They store energy that photosynthesis captured from sunlight long ago.</p>
      <ul><li><b>Coal</b> formed from land plants in swamps. It is mostly carbon, with some hydrogen, oxygen, sulfur and nitrogen.</li>
      <li><b>Crude oil</b> formed from marine plankton. It is a mixture of hydrocarbons, separated by fractional distillation into fuels such as gasoline, kerosene and diesel.</li>
      <li><b>Natural gas</b> formed in the same way as oil and is found with it. It is mostly methane.</li></ul>
      <p>They are <b>non-renewable</b>: they form far more slowly than we use them. Their advantages are high specific energy, ease of transport (oil, gas) and existing infrastructure. Their disadvantages are the CO<sub>2</sub> they release, pollution such as SO<sub>2</sub> from sulfur in coal and CO from incomplete combustion, and the damage done extracting them.</p>
      <p>The ratio of hydrogen to carbon atoms rises from coal to oil to gas. More of the energy then comes from making water rather than CO<sub>2</sub>, which is why natural gas releases the least carbon dioxide for each megajoule (next pages).</p>`,
    cam: { target: [ST.fossil, -0.5, 0], az: 0, el: 6, dist: 27 }, lit: 'gas', look: {}, scene: 'fossil',
    fig: 'Three fossil fuels',
  },
  {
    kicker: 'Reactivity 1.3 · IB Chemistry', title: 'Specific energy and energy density', sub: 'per kilogram, and per liter',
    body: `
      <p class="lede">Two numbers compare fuels. <b>Specific energy</b> is the energy released per unit mass; <b>energy density</b> is the energy released per unit volume.</p>
      <div class="eq">${tex(String.raw`\text{specific energy} = \frac{\text{energy released}}{\text{mass of fuel}} \qquad \text{energy density} = \frac{\text{energy released}}{\text{volume of fuel}}`)}</div>
      <p><b>Example.</b> Octane: ΔH<sub>c</sub> = ${f(OCT.dHc, 0)} kJ mol<sup>−1</sup>, <i>M</i> = ${f(OCT.M, 2)} g mol<sup>−1</sup>, density ${OCT.rho} g cm<sup>−3</sup>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{specific energy} &= \frac{${f(-OCT.dHc, 0)}\ \text{kJ}}{${f(OCT.M, 2)}\ \text{g}} = ${f(M.specE('oct'), 1)}\ \text{kJ g}^{-1} = ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \\ \text{energy density} &= ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \times ${OCT.rho}\ \text{kg L}^{-1} = ${f(M.densE('oct'), 1)}\ \text{MJ L}^{-1}\end{aligned}`)}</div>
      <table class="data"><tr><th>fuel</th><th></th><th>ΔH<sub>c</sub> (kJ mol<sup>−1</sup>)</th><th>MJ kg<sup>−1</sup></th><th>MJ L<sup>−1</sup></th></tr>${M.SCAT.map(ROW).join('')}</table>
      <p>Hydrogen has by far the highest specific energy, ${f(M.specE('h2'), 0)} MJ kg<sup>−1</sup>, but even liquefied at −253 °C it is so light (${H2.rho} g cm<sup>−3</sup>) that its energy density is only ${f(M.densE('h2'), 1)} MJ L<sup>−1</sup>, less than a third of octane’s. Methane is counted here as liquefied natural gas; as gases, both would be several hundred times lower per liter.</p>
      <p>Specific energy matters where mass is costly, as in aircraft and rockets; energy density matters where space is limited, as in a car’s tank. Ethanol and methanol already contain oxygen, so they release less per gram than hydrocarbons.</p>`,
    cam: { target: [ST.energy, -0.7, 0], az: 0, el: 6, dist: 29 }, lit: 'scatMarker', look: {}, scene: 'energy',
    fig: 'Per kilogram against per liter',
  },
  {
    kicker: 'Reactivity 1.3 · IB Chemistry', title: 'Carbon dioxide and climate', sub: 'the carbon in every fuel goes somewhere',
    body: `
      <p class="lede">Every carbon atom in a fuel that burns completely becomes a molecule of CO<sub>2</sub>. Burning fossil fuels returns to the atmosphere, in decades, carbon that was buried for millions of years.</p>
      <p><b>Example.</b> Burning 1.00 kg of methane:</p>
      <div class="eq">${tex(String.raw`n = \frac{1000}{${f(CH4.M, 2)}} = ${f(1000 / CH4.M, 1)}\ \text{mol} \qquad m_{\text{CO}_2} = ${f(1000 / CH4.M, 1)} \times ${f(M.M_CO2, 2)} = ${f(CO2KG * 1000, 0)}\ \text{g}`)}</div>
      <p>So each kilogram of methane makes ${f(CO2KG, 2)} kg of CO<sub>2</sub>: more than its own mass, because the oxygen comes from the air. A liter of octane (${f(OCT_L, 2)} mol) makes ${f(OCT_CO2, 2)} kg.</p>
      <p>To compare fuels fairly, divide by the energy released. The figure shows grams of CO<sub>2</sub> per megajoule: coal (taken as carbon) ${f(M.co2PerMJ('c'), 0)}, oil (as octane) ${f(M.co2PerMJ('oct'), 0)}, natural gas (methane) ${f(M.co2PerMJ('ch4'), 0)}. The more hydrogen per carbon, the less CO<sub>2</sub> per unit of energy.</p>
      <p>CO<sub>2</sub> is a greenhouse gas: it absorbs infrared radiation emitted by Earth’s surface. Its concentration has risen from about ${M.CO2_PRE} ppm before industrialization to ${f(M.CO2_2023, 0)} ppm (2023), mainly from burning fossil fuels, and the extra absorption is warming the climate. Methane, released by leaks from gas wells and pipelines, is a more powerful greenhouse gas per molecule than CO<sub>2</sub>.</p>`,
    cam: { target: [ST.fossil, -0.3, 0], az: 0, el: 6, dist: 26 }, lit: 'co2Bars', look: {}, scene: 'fossil',
    fig: 'Carbon dioxide per megajoule',
  },
  {
    kicker: 'Reactivity 1.3 · IB Chemistry', title: 'Biofuels', sub: 'fuel from this year’s sunlight',
    body: `
      <p class="lede">A <b>biofuel</b> is made from living matter, such as crops, wood or waste. Its energy came from sunlight through photosynthesis, recently rather than millions of years ago.</p>
      <div class="eq">${tex(String.raw`6\,\text{CO}_2 + 6\,\text{H}_2\text{O} \xrightarrow{\text{light}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2`)}</div>
      <p>Chlorophyll absorbs the light; the energy is stored in glucose. Yeast then ferments the glucose to ethanol, without oxygen:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_6\text{H}_{12}\text{O}_6 &\rightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2 \\ \text{C}_2\text{H}_5\text{OH} + 3\,\text{O}_2 &\rightarrow 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Follow the carbon in the figure. Six CO<sub>2</sub> molecules go into one glucose; fermentation returns two, and burning the two ethanol molecules returns four. In principle the fuel is <b>carbon neutral</b>: it gives back what the plant took.</p>
      <p>In practice, growing, harvesting, fertilizing, fermenting and distilling all use energy, often from fossil fuels, so the saving is smaller. Biofuel crops also compete with food crops for land and water. Biodiesel and biogas (methane from decomposing waste) are other biofuels. Ethanol’s specific energy, ${f(M.specE('eth'))} MJ kg<sup>−1</sup>, is lower than gasoline’s, so it is often blended with it.</p>`,
    cam: { target: [ST.bio, -0.4, 0], az: 0, el: 6, dist: 31 }, lit: 'carbons', look: {}, scene: 'bio',
    fig: 'Carbon from the air and back',
  },
  {
    kicker: 'Reactivity 1.3 · IB Chemistry', title: 'Fuel cells', sub: 'electricity from a fuel, without a flame',
    body: `
      <p class="lede">A <b>fuel cell</b> converts the chemical energy of a fuel directly into electrical energy. The fuel and the oxidizer are supplied continuously and react at separate electrodes, so they never burn.</p>
      <p>In a hydrogen fuel cell with an acidic electrolyte (a proton-exchange membrane), hydrogen is oxidized at the <b>anode</b> (negative) and oxygen is reduced at the <b>cathode</b> (positive):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{H}_2 &\rightarrow 2\,\text{H}^+ + 2\,e^- \\ \text{cathode:}\quad \text{O}_2 + 4\,\text{H}^+ + 4\,e^- &\rightarrow 2\,\text{H}_2\text{O} \\ \text{overall:}\quad 2\,\text{H}_2 + \text{O}_2 &\rightarrow 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>The electrons travel through the external circuit, doing work in the lamp; the H<sup>+</sup> ions travel through the membrane. With an alkaline electrolyte, OH<sup>−</sup> ions carry the charge instead: H<sub>2</sub> + 2OH<sup>−</sup> → 2H<sub>2</sub>O + 2e<sup>−</sup> and O<sub>2</sub> + 2H<sub>2</sub>O + 4e<sup>−</sup> → 4OH<sup>−</sup>.</p>
      <p>The only product is water: ${f(M.H2O_PER_KG_H2, 2)} kg of it for each kilogram of hydrogen. A fuel cell is more efficient than burning the fuel in an engine, which turns much of the energy into waste heat. But most hydrogen is still made from natural gas, and it is hard to store, as its energy density shows.</p>`,
    cam: { target: [ST.cell, 3.1, 0], az: 0, el: 6, dist: 22 }, lit: 'circuit', look: {}, scene: 'cell',
    fig: 'A hydrogen fuel cell',
  },
  {
    kicker: 'Reactivity 1.3 · IB Chemistry', title: 'The methanol fuel cell', sub: 'a liquid fuel, six electrons per molecule',
    body: `
      <p class="lede">A direct methanol fuel cell uses a liquid fuel, which is easier to store and carry than hydrogen. Methanol reacts with water at the anode:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{CH}_3\text{OH} + \text{H}_2\text{O} &\rightarrow \text{CO}_2 + 6\,\text{H}^+ + 6\,e^- \\ \text{cathode:}\quad \tfrac32\,\text{O}_2 + 6\,\text{H}^+ + 6\,e^- &\rightarrow 3\,\text{H}_2\text{O} \\ \text{overall:}\quad \text{CH}_3\text{OH} + \tfrac32\,\text{O}_2 &\rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>To write the anode half-equation, balance carbon, add water to balance oxygen, add H<sup>+</sup> to balance hydrogen, then add electrons to balance charge. Carbon goes from oxidation state −2 in methanol to +4 in CO<sub>2</sub>: six electrons per molecule, against two per H<sub>2</sub>.</p>
      <p><b>Example.</b> 1.00 mol of methanol passes ${M.E_PER.meoh} mol of electrons, a charge of ${M.E_PER.meoh} × ${M.F} = ${(M.E_PER.meoh * M.F / 1e5).toFixed(2)} × 10<sup>5</sup> C, through the circuit.</p>
      <p>Unlike a hydrogen cell, a methanol cell gives off CO<sub>2</sub>. Its overall reaction is the same as burning methanol, so it releases at most ${f(-MEOH.dHc, 0)} kJ per mole, and in a cell much of it as electrical energy rather than heat.</p>`,
    cam: { target: [ST.cell, -3.7, 0], az: 0, el: 6, dist: 22 }, lit: 'meohCell', look: {}, scene: 'cell',
    fig: 'A methanol fuel cell',
  },
];

const T0 = s => M.tOf(s, 'oxy'), x0 = s => M.oxyX(T0(s));
export const PLATES = {
  complete: { text: 'One methane and two oxygen molecules: their bonds break and the atoms rejoin as carbon dioxide and two water molecules.', facts: () => [['ΔH', `${f(CH4.dHc, 0)} kJ per mol CH₄`], ['carbon ends in', 'CO₂']] },
  incomplete: { text: 'Two methane molecules and only three oxygen molecules: the carbon stops at carbon monoxide.', facts: () => [['released', `${f(M.Q_CO, 0)} kJ per mol CH₄`], ['carbon ends in', 'CO']] },
  heatOut: { text: 'The energy given out, drawn per mole of methane burned: shorter for incomplete combustion.', facts: () => [['complete', `${f(-CH4.dHc, 0)} kJ`], ['to CO', `${f(M.Q_CO, 0)} kJ`], ['to soot', `${f(M.Q_SOOT, 0)} kJ`]] },
  sootC: { text: 'Moles of carbon left as soot per mole of octane: all 8 at 4½ mol O₂, none from 8½ on.', facts: s => [['now', f(M.soot(x0(s)), 2)]] },
  coC: { text: 'Moles of carbon monoxide: peaking at 8 when 8½ mol O₂ is supplied.', facts: s => [['now', f(M.co(x0(s)), 2)]] },
  co2C: { text: 'Moles of carbon dioxide: rising from 8½ mol O₂ to 8 at 12½, complete combustion.', facts: s => [['now', f(M.co2(x0(s)), 2)]] },
  oxMarker: { text: 'The oxygen supplied per mole of octane, sweeping from 4½ to 12½ and back.', facts: s => [['O₂', `${f(x0(s), 2)} mol`], ['C, CO, CO₂', `${f(M.soot(x0(s)), 1)}, ${f(M.co(x0(s)), 1)}, ${f(M.co2(x0(s)), 1)} mol`]] },
  coal: { text: 'Coal: formed from plants buried in swamps; mostly carbon.', facts: () => [['taken as', 'carbon, ΔHc −394 kJ/mol'], ['specific energy', `${f(M.specE('c'))} MJ/kg`]] },
  oil: { text: 'Crude oil: a mixture of hydrocarbons from marine plankton, separated by fractional distillation.', facts: () => [['taken as', 'octane, C₈H₁₈'], ['specific energy', `${f(M.specE('oct'))} MJ/kg`]] },
  gas: { text: 'Natural gas: mostly methane, often found with oil.', facts: () => [['taken as', 'methane, CH₄'], ['specific energy', `${f(M.specE('ch4'))} MJ/kg`]] },
  co2Bars: { text: 'Grams of CO₂ released for each megajoule of heat: the carbon in one mole of fuel × 44.01 g, over the energy it releases.', facts: () => M.FOSSIL.map(F => [F.name, `${f(M.co2PerMJ(F.key), 1)} g/MJ`]) },
  fuelDots: { text: 'Five fuels, placed by specific energy (across) and energy density (up), as liquids.', facts: () => M.SCAT.map(k => [FU[k].name, `${f(M.specE(k))} MJ/kg, ${f(M.densE(k))} MJ/L`]) },
  densLine: { text: 'A line through the origin and the fuel: its slope is the fuel’s density, since MJ/L = MJ/kg × kg/L.', facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['density', `${FU[k].rho} kg/L`]]; } },
  scatMarker: { text: 'The fuel the marker is on now.', facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['fuel', `${FU[k].name}, ${FU[k].f.replace(/<\/?sub>/g, '')}`], ['ΔHc', `${f(FU[k].dHc, 0)} kJ/mol`], ['specific energy', `${f(M.specE(k))} MJ/kg`], ['energy density', `${f(M.densE(k))} MJ/L (${FU[k].as})`]]; } },
  plant: { text: 'Photosynthesis: light energy stored in glucose, made from CO₂ and water.', facts: () => [['equation', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂']] },
  fermenter: { text: 'Fermentation by yeast, without oxygen: glucose to ethanol, giving off two of the six carbons as CO₂.', facts: () => [['equation', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂']] },
  burner: { text: 'Burning the ethanol returns the other four carbons as CO₂.', facts: () => [['equation', 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O'], ['ΔHc', `${f(ETH.dHc, 0)} kJ/mol`]] },
  carbons: { text: 'Six carbon atoms, followed round the cycle. Red oxygens show when a carbon is in CO₂.', facts: s => [['stage', M.BIO_STAGES[M.bioStage(M.tOf(s, 'bio'))]], ['taken in, given back', '6, 2 + 4']] },
  h2Cell: { text: 'A hydrogen fuel cell: two electrodes either side of a membrane.', facts: () => [['anode (−)', 'H₂ → 2H⁺ + 2e⁻'], ['cathode (+)', 'O₂ + 4H⁺ + 4e⁻ → 2H₂O']] },
  meohCell: { text: 'A direct methanol fuel cell: methanol and water in at the anode, CO₂ out.', facts: () => [['anode (−)', 'CH₃OH + H₂O → CO₂ + 6H⁺ + 6e⁻'], ['cathode (+)', '1½O₂ + 6H⁺ + 6e⁻ → 3H₂O']] },
  circuit: { text: 'The electrons released at the anode flow through the external circuit, lighting the lamp, to the cathode.', facts: () => [['per H₂', `${M.E_PER.h2} e⁻`], ['per CH₃OH', `${M.E_PER.meoh} e⁻`]] },
  membrane: { text: 'The electrolyte: it carries H⁺ ions from anode to cathode, and blocks electrons, which must go round the circuit.', facts: () => [['carries', 'H⁺ (acidic), or OH⁻ the other way (alkaline)']] },
  fuelIn: { text: 'Fuel arrives at the anode and oxygen at the cathode, continuously, as long as the cell runs.', facts: () => [] },
  products: { text: 'Water leaves the cathode; a methanol cell also gives off CO₂ at the anode.', facts: () => [['water per kg H₂', `${f(M.H2O_PER_KG_H2, 2)} kg`]] },
};
