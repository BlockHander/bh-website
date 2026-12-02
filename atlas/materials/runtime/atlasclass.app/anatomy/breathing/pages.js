// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const aw = k => M.AIRWAY.find(a => a.key === k);
const awNow = s => M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k];
const sat = p => Math.round(M.satAt(p));
const ex = { p1: M.ATM, v1: M.BOY.v0, v2: M.BOY.v0 + M.BOY.dv };

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Breathing and gas exchange', sub: 'the airways, the mechanics of breathing, lung volumes, gas exchange and transport, control',
    body: `
      <p class="lede">Every cell needs a steady supply of O₂ and must get rid of CO₂. The respiratory system brings air close to the blood; the cardiovascular system carries the gases to and from the cells.</p>
      <p>Air follows one path, which the figure lights from the top:</p>
      ${tbl(['part', 'does', 'zone'], M.AIRWAY.map(a => [a.name, a.does, a.zone]))}
      <p>The <b>conducting zone</b>, from the nose to the smallest bronchioles, only moves, cleans, warms and moistens the air. Its lining traps dust in mucus, and cilia sweep the mucus up to the throat to be swallowed (the <b>mucociliary escalator</b>), which smoking paralyzes. Gas exchange happens only in the <b>respiratory zone</b>: the smallest bronchioles, the alveolar ducts and the alveoli.</p>`,
    cam: { target: [ST.airway, 6.4, 0], az: -10, el: 6, dist: 30 }, lit: 'trachea', look: {}, scene: 'airway',
    fig: 'Nose to alveoli',
  },
  {
    kicker: '7.1', title: 'The alveoli', sub: 'where air meets blood',
    body: `
      <p class="lede">The lungs hold hundreds of millions of alveoli, each wrapped in capillaries. Together they make a huge, thin surface for gas exchange.</p>
      ${tbl(['cell', 'where', 'does'], M.ALV_CELLS)}
      <p>The <b>respiratory membrane</b>, the alveolar wall plus the capillary wall, is extremely thin, so gases cross it by simple <b>diffusion</b> in a fraction of a second. In the figure O₂ moves into the blood and CO₂ moves out.</p>
      <p>Water lining the alveoli has surface tension that pulls them toward collapse. <b>Surfactant</b> lowers it. Babies born very early may not yet make enough, so their alveoli collapse with each breath (respiratory distress syndrome). Anything that thickens the membrane (fluid in pneumonia) or destroys alveoli (emphysema) slows gas exchange.</p>`,
    cam: { target: [ST.alveolus, 5.6, 0], az: -8, el: 8, dist: 30 }, lit: 'capA', look: {}, scene: 'alveolus',
    fig: 'Air meets blood',
  },
  {
    kicker: '7.2', title: 'How we breathe', sub: 'Boyle’s law, the diaphragm, and pressure differences',
    body: `
      <p class="lede">Air flows from high pressure to low. Breathing works by changing the volume of the chest, which changes the pressure inside the lungs.</p>
      <p><b>Boyle’s law:</b> for a fixed amount of gas at constant temperature, pressure and volume are inversely related:</p>
      <p class="eq">P₁V₁ = P₂V₂</p>
      <p>If ${ex.v1} L of air at ${ex.p1} mm Hg were stretched to ${ex.v2} L, its pressure would fall to ${ex.p1} × ${ex.v1}/${ex.v2} ≈ ${Math.round(M.BOYLE(ex.p1, ex.v1, ex.v2))} mm Hg. The lungs never get that far, because air rushes in as soon as the pressure drops even a little below the air outside; the figure shows a pressure a millimeter or two below ${M.ATM} while air flows in.</p>
      <ul>
        <li><b>Inspiration</b> (active): the <b>diaphragm</b> contracts and flattens, and the external intercostal muscles lift the ribs. The chest gets bigger; the lungs, held to the chest wall by the fluid between the pleural membranes, expand with it. Pressure inside falls below atmospheric, and air flows in.</li>
        <li><b>Expiration</b> (at rest, passive): the muscles relax; the elastic lungs recoil, the volume shrinks, the pressure rises above atmospheric, and air flows out. Forced expiration uses the abdominal and internal intercostal muscles.</li>
      </ul>`,
    cam: { target: [ST.boyle, 5.2, 0], az: -10, el: 6, dist: 40 }, lit: 'diaphragm', look: {}, scene: 'boyle',
    fig: 'Volume up, pressure down',
  },
  {
    kicker: '7.3', title: 'Lung volumes', sub: 'tidal volume, reserves, vital capacity',
    body: `
      <p class="lede">A <b>spirometer</b> measures the air moving in and out. The figure draws a typical adult male’s spirogram: quiet breaths, the deepest possible breath in, the deepest possible breath out.</p>
      ${tbl(['volume', 'what', 'about'], [['Tidal volume (TV)', 'one quiet breath', `${M.VOL.tv} mL`], ['Inspiratory reserve (IRV)', 'extra air you can breathe in', `${M.VOL.irv} mL`], ['Expiratory reserve (ERV)', 'extra air you can force out', `${M.VOL.erv} mL`], ['Residual volume (RV)', 'air that always stays in', `${M.VOL.rv} mL`]])}
      <p>Capacities are sums of volumes:</p>
      <p class="eq">vital capacity = TV + IRV + ERV = ${M.VOL.tv} + ${M.VOL.irv} + ${M.VOL.erv} = ${M.VC} mL</p>
      <p class="eq">total lung capacity = vital capacity + RV = ${M.VC} + ${M.VOL.rv} = ${M.TLC} mL</p>
      <p>Vital capacity is typically 4000–5000 mL; women’s volumes are smaller (total lung capacity about 4200 mL). The residual volume can’t be breathed out because the chest can’t squeeze the lungs empty; it keeps the alveoli open and gas exchange going between breaths.</p>`,
    cam: { target: [ST.spiro + 0.6, 4.4, 0], az: -6, el: 4, dist: 52 }, lit: 'spiro', look: {}, scene: 'spiro',
    fig: 'A spirogram',
  },
  {
    kicker: '7.4', title: 'Gas exchange', sub: 'partial pressures and diffusion',
    body: `
      <p class="lede">Each gas in a mixture exerts its own share of the total pressure, its <b>partial pressure</b> (Dalton’s law). A gas diffuses from where its partial pressure is higher to where it is lower.</p>
      <p>Air is about ${M.O2_FRAC * 100}% O₂, so at sea level PO₂ = ${M.O2_FRAC} × ${M.ATM} ≈ ${M.PP.air.o2} mm Hg. In the alveoli it is lower, about ${M.PP.alv.o2}, because fresh air mixes with air already there.</p>
      ${tbl(['', 'PO₂ (mm Hg)', 'PCO₂ (mm Hg)'], [['Blood arriving at the lungs', M.PP.venous.o2, M.PP.venous.co2], ['Alveolar air', M.PP.alv.o2, M.PP.alv.co2], ['Blood leaving the lungs', `about ${M.PP.arterial.o2}`, M.PP.arterial.co2]])}
      <p>In the lungs (<b>external respiration</b>), O₂ moves into the blood down a gradient of ${M.PP.alv.o2} − ${M.PP.venous.o2} = ${M.PP.alv.o2 - M.PP.venous.o2} mm Hg; CO₂ moves out down a gradient of only ${M.PP.venous.co2 - M.PP.alv.co2} mm Hg, but CO₂ dissolves and diffuses so much more easily that exchange keeps pace. In the tissues (<b>internal respiration</b>) the gradients reverse: O₂ leaves the blood and CO₂ enters it.</p>`,
    cam: { target: [ST.gas, 2.8, 0], az: -6, el: 6, dist: 40 }, lit: 'ppBars', look: {}, scene: 'gas',
    fig: 'Down the gradients',
  },
  {
    kicker: '7.5', title: 'Carrying O₂ and CO₂', sub: 'hemoglobin saturation; bicarbonate',
    body: `
      <p class="lede">Very little O₂ dissolves in plasma. Almost all of it rides on hemoglobin, and how much hemoglobin carries depends on the PO₂ around it.</p>
      <p>The figure draws the <b>oxygen–hemoglobin dissociation curve</b>. Its S shape matters:</p>
      <ul>
        <li>At the lungs’ PO₂ of about ${M.PP.arterial.o2} mm Hg, hemoglobin is about ${sat(M.PP.arterial.o2)}% saturated, and the curve is flat, so even a fair drop in alveolar PO₂ barely lowers the load.</li>
        <li>At a resting tissue’s ${M.PP.venous.o2} mm Hg it is still about ${sat(M.PP.venous.o2)}% saturated: blood returns with a reserve. Where the curve is steep, a small further drop in PO₂, as in working muscle, releases a lot of O₂.</li>
      </ul>
      <p>More CO₂, more acid (lower pH) and higher temperature, all signs of hard-working tissue, shift the curve to the right (the <b>Bohr effect</b>): hemoglobin lets go of more O₂ just where it is needed. The blue curve is an illustrative right shift.</p>
      ${tbl(['CO₂ travels as', 'share'], M.CO2T)}
      <p>Most CO₂ becomes bicarbonate inside red cells, sped by the enzyme <b>carbonic anhydrase</b>: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. In the lungs the reaction runs backward and CO₂ is breathed out.</p>`,
    cam: { target: [ST.curve, 4.6, 0], az: -6, el: 4, dist: 34 }, lit: 'ohCurve', look: {}, scene: 'curve',
    fig: 'The S-shaped curve',
  },
  {
    kicker: '7.6', title: 'Control of breathing', sub: 'the brainstem and chemoreceptors',
    body: `
      <p class="lede">Breathing goes on without thought, set by <b>respiratory centers</b> in the medulla oblongata and pons, which send rhythmic signals to the diaphragm (through the phrenic nerves) and intercostal muscles. An adult at rest takes about ${M.RATE[0]} to ${M.RATE[1]} breaths a minute.</p>
      <p>The strongest signal for adjusting breathing is <b>CO₂</b>, not O₂. CO₂ makes acid (H⁺) in the blood and cerebrospinal fluid; <b>central chemoreceptors</b> in the medulla and <b>peripheral chemoreceptors</b> in the aorta and carotid arteries sense it, and the medulla speeds and deepens breathing until the extra CO₂ is blown off. Peripheral chemoreceptors also respond to a large drop in O₂.</p>
      <p>The figure runs a breath-hold: CO₂ climbs, the urge to breathe grows, and when breathing resumes it is fast and deep until CO₂ is back to about 40 mm Hg. This is negative feedback, and it is why you can’t hold your breath until you pass out on purpose; the drive wins first.</p>
      <p><b>Hyperventilating</b> (breathing faster than needed) blows off too much CO₂, which raises blood pH and can cause dizziness and tingling.</p>`,
    cam: { target: [ST.control + 0.4, 5.4, 0], az: -6, el: 6, dist: 46 }, lit: 'chemo', look: {}, scene: 'control',
    fig: 'Driven by CO₂',
  },
];

const way = k => ({ text: `${aw(k).name}: ${aw(k).does}.`, facts: s => [['zone', aw(k).zone], ['lit now', awNow(s).name]] });
export const PLATES = {
  headB: { text: 'The head and chest, see-through.', facts: () => [['lungs', 'right (3 lobes) and left (2 lobes)']] },
  nose: way('nose'), pharynx: way('pharynx'), larynx: way('larynx'), trachea: way('trachea'), bronchi: way('bronchi'), bronchioles: way('bronchioles'), alveoli: way('alveoli'),
  alveolusA: { text: 'One alveolus.', facts: () => [['exchange by', 'diffusion']] },
  alvCells: { text: 'Cells of the alveolar wall.', facts: () => M.ALV_CELLS.map(c => [c[0], c[2]]) },
  capA: { text: 'A pulmonary capillary wrapped around the alveolus.', facts: () => [['arriving PO₂', `${M.PP.venous.o2} mm Hg`], ['leaving PO₂', `about ${M.PP.arterial.o2} mm Hg`]] },
  gasesA: { text: 'O₂ diffusing into the blood, CO₂ out.', facts: () => [['membrane', 'alveolar wall + capillary wall']] },
  chest: { text: 'The thoracic cavity.', facts: () => [['law', 'P₁V₁ = P₂V₂']] },
  lungsB: { text: 'The lungs, expanding and recoiling with the chest.', facts: s => [['volume now', `${(M.BOY.v0 + M.BOY.dv * M.breathAt(M.U(s, 'boyle'))).toFixed(2)} L (illustrative)`]] },
  diaphragm: { text: 'The diaphragm: the main muscle of breathing.', facts: s => [['now', Math.sin(2 * Math.PI * M.U(s, 'boyle')) > 0 ? 'contracting: breathing in' : 'relaxing: breathing out']] },
  airB: { text: 'Air moving down its pressure gradient.', facts: s => [['pressure inside now', `${M.pressNow(M.U(s, 'boyle')).toFixed(1)} mm Hg`], ['outside', `${M.ATM} mm Hg`]] },
  spiro: { text: 'A spirogram (illustrative timing).', facts: s => { const t = M.U(s, 'spiro') * M.SP.span; return [['volume in the lungs now', `${Math.round(M.spAt(t))} mL`]]; } },
  volBars: { text: 'The four lung volumes, stacked.', facts: () => [['vital capacity', `${M.VC} mL`], ['total lung capacity', `${M.TLC} mL`]] },
  alvAir: { text: 'Alveolar air.', facts: () => [['PO₂', `${M.PP.alv.o2} mm Hg`], ['PCO₂', `${M.PP.alv.co2} mm Hg`]] },
  capG: { text: 'Blood in a pulmonary capillary, flowing from the body’s veins toward the heart’s left side.', facts: () => [['arriving', `PO₂ ${M.PP.venous.o2}, PCO₂ ${M.PP.venous.co2}`], ['leaving', `PO₂ about ${M.PP.arterial.o2}, PCO₂ ${M.PP.arterial.co2}`]] },
  gasesG: { text: 'O₂ and CO₂ diffusing, each down its own gradient.', facts: () => [['O₂ gradient', `${M.PP.alv.o2 - M.PP.venous.o2} mm Hg`], ['CO₂ gradient', `${M.PP.venous.co2 - M.PP.alv.co2} mm Hg`]] },
  ppBars: { text: 'Partial pressures of O₂ (red) and CO₂ (blue).', facts: () => [['air at sea level, PO₂', `about ${M.PP.air.o2} mm Hg`]] },
  ohCurve: { text: 'The oxygen–hemoglobin dissociation curve.', facts: () => [[`at ${M.PP.arterial.o2} mm Hg`, `about ${sat(M.PP.arterial.o2)}%`], [`at ${M.PP.venous.o2} mm Hg`, `about ${sat(M.PP.venous.o2)}%`]] },
  shifted: { text: 'The curve shifted right (illustrative): the Bohr effect.', facts: () => [['caused by', 'more CO₂, lower pH, higher temperature']] },
  ohPoints: { text: 'Saturation in the lungs and in resting tissues.', facts: () => [['unloaded at rest', `about ${sat(M.PP.arterial.o2) - sat(M.PP.venous.o2)} percentage points`]] },
  medullaB: { text: 'The respiratory centers in the medulla and pons.', facts: () => [['resting rate', `about ${M.RATE[0]}–${M.RATE[1]} breaths/min`]] },
  chemo: { text: 'Chemoreceptors: central (medulla) and peripheral (aortic and carotid bodies).', facts: () => [['main signal', 'CO₂, sensed as H⁺']] },
  lungsC: { text: 'The lungs, breathing at the rate the medulla sets.', facts: s => { const c = M.ctlAt(M.U(s, 'control')); return [['rate now', c.rate ? `${Math.round(c.rate)} breaths/min` : 'holding']]; } },
  co2Meter: { text: 'Blood PCO₂ (illustrative loop).', facts: s => [['now', `${M.ctlAt(M.U(s, 'control')).co2.toFixed(0)} mm Hg`], ['normal', 'about 40 mm Hg']] },
};
