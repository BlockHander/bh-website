// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const pathNow = s => M.PATH[M.cycle(s, 'flow', M.PATH.length).k];
const aboNow = s => M.ABO[M.cycle(s, 'abo', M.ABO.length).k];
const condNow = s => { const k = M.condAt(M.clk(s, 'ecg') % (2 * M.BEAT)); return k < 0 ? 'none: between beats' : M.COND[k].name; };
const receives = r => M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ');

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Blood, heart and vessels', sub: 'the blood, the heart as a pump, the vessels and blood pressure, lymph and immunity',
    body: `
      <p class="lede">Blood is a connective tissue with a liquid matrix. It carries oxygen, nutrients, hormones, wastes and heat, defends the body, and seals its own leaks by clotting.</p>
      <p>Spin a tube of blood and it separates. The figure shows the result:</p>
      <ul>
        <li><b>Plasma</b> on top, about ${M.SPUN.plasma}% of the volume.</li>
        <li>A thin <b>buffy coat</b> of white cells and platelets, under ${M.SPUN.buffy}%.</li>
        <li><b>Red blood cells</b> at the bottom, about ${M.SPUN.rbc}%. That share is the <b>hematocrit</b>.</li>
      </ul>
      ${tbl(['plasma part', 'what', 'role'], M.PLASMA)}
      ${tbl(['formed element', 'how many', 'role'], M.CELLS)}
      <p>All the formed elements come from stem cells in the red bone marrow (<b>hemopoiesis</b>). This chapter follows the blood: its cells, its groups, the heart that pumps it, the vessels that carry it, and the lymphatic system that returns what leaks out.</p>`,
    cam: { target: [ST.blood, 4.6, 0], az: -10, el: 6, dist: 34 }, lit: 'rbcLayer', look: {}, scene: 'blood',
    fig: 'Blood, spun down',
  },
  {
    kicker: '6.1', title: 'Red blood cells and hemoglobin', sub: 'how blood carries oxygen',
    body: `
      <p class="lede">A red blood cell (erythrocyte) is a bag of hemoglobin. Mature ones have no nucleus and no mitochondria, which leaves room for more hemoglobin and means they use none of the O₂ they carry.</p>
      <p>Each <b>hemoglobin</b> molecule has ${M.RBC.hemes} protein chains, each holding a <b>heme</b> group with an iron atom that binds one O₂, so one hemoglobin carries up to ${M.RBC.hemes} O₂. In the lungs, where O₂ is high, hemoglobin loads; in the tissues, where it is low, it lets go. The figure shoots one cell back and forth.</p>
      <p>The cell’s <b>biconcave disc</b> shape gives a large surface for gas exchange and lets it fold through capillaries narrower than itself. Red cells live up to ${M.RBC.life} days; then macrophages in the spleen and liver break them down, recycle the iron and turn the heme into <b>bilirubin</b>, which the liver excretes in bile.</p>
      <p>Red cell production is controlled by <b>erythropoietin (EPO)</b>, a hormone from the kidneys released when blood O₂ is low, as at high altitude. Too few red cells or too little hemoglobin is <b>anemia</b>.</p>`,
    cam: { target: [ST.rbc, 4.8, 0], az: -6, el: 8, dist: 36 }, lit: 'rbcCell', look: {}, scene: 'rbc',
    fig: 'Loading and unloading',
  },
  {
    kicker: '6.2', title: 'Blood types', sub: 'the ABO and Rh groups',
    body: `
      <p class="lede">Red cells carry surface molecules, <b>antigens</b>, that differ between people. If a transfusion brings in cells with an antigen the recipient lacks, the recipient’s antibodies bind them and make them clump (agglutinate) and burst.</p>
      ${tbl(['type', 'antigens on red cells', 'antibodies in plasma', 'can receive red cells from'], M.ABO.map(t => [t.type, t.antigens.join(' and ') || 'none', t.antibodies, receives(t)]))}
      <p>The rule: a donor’s red cells must carry no antigen the recipient lacks. So type O (no A or B antigens) can give red cells to anyone, the <b>universal donor</b>, and type AB (no anti-A or anti-B) can receive from anyone, the <b>universal recipient</b>. The figure lights each type in turn.</p>
      <p>The <b>Rh</b> group adds one more antigen (D): Rh-positive people have it, Rh-negative people do not. Unlike anti-A and anti-B, anti-Rh antibodies form only after exposure, as when an Rh-negative mother carries an Rh-positive baby; a later Rh-positive pregnancy can then be attacked (hemolytic disease of the newborn), which an injection given to the mother prevents.</p>`,
    cam: { target: [ST.abo, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'typeA', look: {}, scene: 'abo',
    fig: 'A, B, AB and O',
  },
  {
    kicker: '6.3', title: 'The heart and the path of blood', sub: 'four chambers, four valves, two circuits',
    body: `
      <p class="lede">The heart is two pumps side by side. The right side pumps blood to the lungs; the left side pumps it to the rest of the body.</p>
      <ol>${M.PATH.map(p => `<li><b>${p.name}:</b> ${p.say}.</li>`).join('')}</ol>
      <p>Valves keep the flow one way: the <b>tricuspid</b> and <b>mitral</b> (bicuspid) valves between atria and ventricles, the <b>pulmonary</b> and <b>aortic</b> semilunar valves where blood leaves the ventricles. Their closing makes the heart sounds, “lub” (atrioventricular valves) and “dub” (semilunar valves).</p>
      <p>The <b>pulmonary circuit</b> is short and low-pressure; the <b>systemic circuit</b> reaches every organ, so the left ventricle’s wall is much thicker. Both sides pump the same volume each beat. The heart muscle itself is fed by the <b>coronary arteries</b>; a blocked one starves part of the wall: a heart attack (myocardial infarction).</p>
      <p>The figure tracks the blood around both circuits, blue where it is low in O₂ and red where it is rich, lighting each stop in turn. It is drawn from the front, so the heart’s right side is on your left.</p>`,
    cam: { target: [ST.flow, 4.6, 0], az: -8, el: 6, dist: 46 }, lit: 'lv', look: {}, scene: 'flow',
    fig: 'Two circuits',
  },
  {
    kicker: '6.4', title: 'The heartbeat and the ECG', sub: 'the conduction system',
    body: `
      <p class="lede">Cardiac muscle beats on its own. Special cells set the rhythm and spread each signal in order, so the atria contract before the ventricles.</p>
      ${tbl(['part', 'does'], M.COND.map(c => [c.name, c.say]))}
      <p>On its own the SA node would fire ${M.SA[0]}–${M.SA[1]} times a minute; at rest the parasympathetic vagus nerve slows it to about ${M.HR}. The AV node’s delay of about ${M.AV_MS} ms gives the atria time to finish emptying.</p>
      <p>An <b>electrocardiogram (ECG)</b> records these signals from the skin:</p>
      <ul>
        <li><b>P wave:</b> the atria depolarize (then contract).</li>
        <li><b>QRS complex:</b> the ventricles depolarize (then contract). The atria repolarize at the same time, hidden in it.</li>
        <li><b>T wave:</b> the ventricles repolarize.</li>
      </ul>
      <p>The figure lights each part of the conduction system as the trace (illustrative shape, ${M.HR} beats a minute) draws the matching wave.</p>`,
    cam: { target: [ST.ecg, 6.2, 0], az: -6, el: 4, dist: 38 }, lit: 'sa', look: {}, scene: 'ecg',
    fig: 'Signal and trace',
  },
  {
    kicker: '6.5', title: 'The cardiac cycle and cardiac output', sub: 'systole, diastole, and how much the heart pumps',
    body: `
      <p class="lede">One heartbeat, contraction (<b>systole</b>) and relaxation (<b>diastole</b>), is one cardiac cycle. At ${M.HR} beats a minute it lasts 60/${M.HR} s = ${M.CC_MS} ms.</p>
      <ul>
        <li><b>Atrial systole,</b> about ${M.CC.atrial} ms: the atria top up the ventricles.</li>
        <li><b>Ventricular systole,</b> about ${M.CC.vsys} ms: the ventricles contract, the AV valves shut, the semilunar valves open and blood is ejected.</li>
        <li><b>Diastole,</b> about ${M.CC.diast} ms: the chambers relax and fill. Most filling happens here, passively.</li>
      </ul>
      <p>The left ventricle fills to about ${M.EDV} mL (<b>end-diastolic volume</b>) and pumps out about ${M.SV} mL, the <b>stroke volume</b>, leaving about ${M.ESV} mL. The figure draws the volume through one cycle (illustrative timing).</p>
      <p><b>Cardiac output</b> is the volume pumped per minute:</p>
      <p class="eq">CO = HR × SV = ${M.HR} beats/min × ${M.SV} mL = ${M.HR * M.SV} mL/min ≈ ${M.CO} L/min</p>
      <p>about the whole blood volume every minute. Exercise can raise it several times over, by raising both heart rate (sympathetic nerves, epinephrine) and stroke volume (stronger contraction; more filling, the <b>Frank–Starling</b> mechanism).</p>`,
    cam: { target: [ST.cycle, 5.8, 0], az: -6, el: 4, dist: 38 }, lit: 'lvVol', look: {}, scene: 'cycle',
    fig: 'Filling and emptying',
  },
  {
    kicker: '6.6', title: 'Vessels and blood pressure', sub: 'arteries, capillaries, veins; systolic, diastolic and mean pressure',
    body: `
      <p class="lede">Arteries carry blood away from the heart, veins carry it back, and capillaries, between them, are where exchange with the tissues happens.</p>
      ${tbl(['vessel', 'wall', 'job'], M.VESSELS)}
      <p><b>Blood pressure</b> is the force of blood on vessel walls. In the large arteries it swings with each beat: a normal adult value is <b>${M.BP.sys}/${M.BP.dia} mm Hg</b>, systolic over diastolic. The average that drives flow is the <b>mean arterial pressure</b>:</p>
      <p class="eq">MAP = diastolic + (systolic − diastolic)/3 = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg</p>
      <p>(The diastolic value weighs more because the heart spends longer in diastole.) Pressure falls steadily along the circuit, most steeply across the <b>arterioles</b>, whose muscular walls set how much blood each organ gets. By the veins it is low, so veins rely on valves and on squeezing by the skeletal muscles around them to return blood. The figure draws the pressure along the systemic circuit (illustrative shape), pulsing with each beat.</p>
      <p>Long-term high blood pressure (<b>hypertension</b>) strains the heart and damages vessels; it often has no symptoms.</p>`,
    cam: { target: [ST.bp, 5.6, 0], az: -6, el: 4, dist: 40 }, lit: 'pressure', look: {}, scene: 'bp',
    fig: 'Pressure along the way',
  },
  {
    kicker: '6.7', title: 'Lymph and immunity', sub: 'the lymphatic system; innate and adaptive defenses',
    body: `
      <p class="lede">At the capillaries a little more fluid leaks out than is taken back. The <b>lymphatic system</b> collects that fluid, now called <b>lymph</b>, and returns it to the blood in veins near the heart.</p>
      <p>On the way, lymph passes through <b>lymph nodes</b>, which filter it. Their lymphocytes meet any pathogens it carries, which is why nodes swell during an infection. Other lymphatic organs are the <b>spleen</b> (filters blood, removes old red cells), the <b>thymus</b> (T cells mature) and the red bone marrow (all blood cells are made).</p>
      ${tbl(['defense', 'what', 'how'], M.DEFENSE)}
      <p>The innate defenses respond in minutes to hours, the same way every time. The adaptive response takes days the first time, but it is specific, and it leaves <b>memory cells</b>, so a second exposure is met fast and hard. <b>Vaccines</b> use this: a harmless form of the antigen trains the adaptive system ahead of time.</p>`,
    cam: { target: [ST.lymph - 0.6, 4.6, 0], az: -6, el: 8, dist: 46 }, lit: 'node', look: {}, scene: 'lymph',
    fig: 'Fluid back to the blood',
  },
];

const step = k => ({ text: `${M.PATH.find(p => p.key === k).name}: ${M.PATH.find(p => p.key === k).say}.`, facts: s => [['lit now', pathNow(s).name]] });
const cond = k => ({ text: `${M.COND.find(c => c.key === k).name}: ${M.COND.find(c => c.key === k).say}.`, facts: s => [['firing now', condNow(s)]] });
const typ = t => ({ text: `Type ${t.type}: antigens ${t.antigens.join(' and ') || 'none'}; plasma antibodies ${t.antibodies}.`, facts: () => [['can receive from', receives(t)]] });
export const PLATES = {
  tube: { text: 'A tube of blood after spinning.', facts: () => [['plasma', `${M.SPUN.plasma}%`], ['buffy coat', `under ${M.SPUN.buffy}%`], ['red cells', `${M.SPUN.rbc}%`]] },
  rbcLayer: { text: 'The packed red cells: the hematocrit.', facts: () => [['hematocrit', `about ${M.SPUN.rbc}%`]] },
  buffy: { text: 'The buffy coat: white cells and platelets.', facts: () => [['white cells', '5000–10,000 per µL']] },
  plasma: { text: 'Plasma: mostly water, with proteins and dissolved solutes.', facts: () => M.PLASMA.map(p => [p[0], p[1]]) },
  lungSide: { text: 'An alveolus in the lungs, where O₂ is high.', facts: () => [['hemoglobin', 'loads O₂']] },
  tissueSide: { text: 'Body tissue, where O₂ is low.', facts: () => [['hemoglobin', 'releases O₂']] },
  rbcCell: { text: 'A red blood cell: a biconcave disc without a nucleus.', facts: () => [['lives', `up to ${M.RBC.life} days`], ['made under', 'erythropoietin (EPO)']] },
  hb: { text: 'Hemoglobin’s heme groups, each with an iron atom.', facts: () => [['O₂ per hemoglobin', `up to ${M.RBC.hemes}`]] },
  o2: { text: 'Oxygen bound to hemoglobin.', facts: s => [['sites filled now', `${Math.round(M.loadAt(M.U(s, 'rbc')) * M.RBC.hemes)} of ${M.RBC.hemes}`]] },
  typeA: typ(M.ABO[0]), typeB: typ(M.ABO[1]), typeAB: typ(M.ABO[2]), typeO: typ(M.ABO[3]),
  antibodies: { text: 'The antibodies each type carries in its plasma: against the antigens it lacks.', facts: s => [['lit type', aboNow(s).type]] },
  ra: step('ra'), rv: step('rv'), lungs: step('lungs'), la: step('la'), lv: step('lv'), bodyH: step('bodyH'),
  bloodFlow: { text: 'Blood around both circuits: blue where low in O₂, red where rich.', facts: s => [['lit now', pathNow(s).name]] },
  heartC: { text: 'The heart, see-through.', facts: () => [['resting rate', `about ${M.HR} beats per minute`]] },
  sa: cond('sa'), av: cond('av'), his: cond('his'), purk: cond('purk'),
  ecgTrace: { text: 'The ECG: P wave, QRS complex, T wave (illustrative shape).', facts: s => [['now', M.ecgSay(M.clk(s, 'ecg') % (2 * M.BEAT))]] },
  lvVol: { text: 'The left ventricle’s volume through one cycle (illustrative timing).', facts: () => [['end-diastolic', `about ${M.EDV} mL`], ['stroke volume', `about ${M.SV} mL`], ['end-systolic', `about ${M.ESV} mL`]] },
  phases: { text: 'The three phases of one 800 ms cycle.', facts: () => [['atrial systole', `${M.CC.atrial} ms`], ['ventricular systole', `${M.CC.vsys} ms`], ['diastole', `${M.CC.diast} ms`]] },
  heartV: { text: 'The ventricles, swelling and shrinking with their volume.', facts: () => [['cardiac output', `${M.HR} × ${M.SV} mL ≈ ${M.CO} L/min`]] },
  artery: { text: `Artery: ${M.VESSELS[0][1]}.`, facts: () => [['job', M.VESSELS[0][2]]] },
  capillary: { text: `Capillary: ${M.VESSELS[1][1]}.`, facts: () => [['job', M.VESSELS[1][2]]] },
  vein: { text: `Vein: ${M.VESSELS[2][1]}.`, facts: () => [['job', M.VESSELS[2][2]]] },
  pressure: { text: 'Pressure along the systemic circuit (illustrative shape): it pulses in the arteries and falls most across the arterioles.', facts: () => [['normal', `${M.BP.sys}/${M.BP.dia} mm Hg`]] },
  mapLine: { text: 'Mean arterial pressure.', facts: () => [['MAP', `${Math.round(M.MAP)} mm Hg`]] },
  capBed: { text: 'A blood capillary: more fluid leaks out than returns.', facts: () => [['leaked fluid', 'collected as lymph']] },
  lymphVessel: { text: 'Lymphatic vessels, with valves, carrying lymph toward the heart.', facts: () => [['drain into', 'veins near the heart']] },
  node: { text: 'A lymph node, filtering lymph.', facts: () => [['swells', 'during infection']] },
  lymphocytes: { text: 'Lymphocytes in the node: B cells and T cells.', facts: () => [['B cells', 'antibodies'], ['T cells', 'coordinate; kill infected cells']] },
  veinL: { text: 'A vein near the heart, where lymph returns to the blood.', facts: () => [['vein', 'subclavian']] },
};
