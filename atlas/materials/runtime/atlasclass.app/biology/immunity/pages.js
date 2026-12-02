// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = (x, n = 0) => `${(x * 100).toFixed(n)}%`;
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: 'Chapter 11', title: 'Defense against disease', sub: 'barriers, white cells and antibodies',
    body: `
      <p class="lede">You are surrounded by microbes, and a few of them can live in you at your expense. The body keeps them out, kills those that get in, and remembers them.</p>
      <p>In the figure, <b>antibodies</b> (blue) find bacteria (red) by the molecules on their surface, bind them and stick them together, so a <b>phagocyte</b> can engulf the lot.</p>
      <p>This chapter goes from the outside in: the <b>pathogens</b>; the barriers of skin and mucus; clotting; then the two layers of the immune system, <b>innate</b> (fast, the same every time) and <b>adaptive</b> (specific, and with memory). Then what goes wrong and what we do about it: HIV, antibiotics and resistance, vaccines and herd immunity, and how to read the data of an epidemic.</p>`,
    cam: { target: [ST.open + 0.4, 0.3, 0], az: 10, el: 10, dist: 30 }, lit: 'antibodies', look: {}, scene: 'open',
    fig: 'Antibodies on bacteria',
  },
  {
    kicker: 'C3.2 · IB Biology', title: 'Pathogens', sub: 'what causes infectious disease',
    body: `
      <p class="lede">An <b>infectious disease</b> is caused by a <b>pathogen</b>, an organism or virus that invades a host and harms it, and can pass from one host to another.</p>
      <table class="data">
        <tr><th>pathogen</th><th>typical size</th><th>examples</th></tr>
        ${M.PATHOGENS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <ul>${M.PATHOGENS.map(([, , , d], k) => `<li><b>${['Viruses', 'Bacteria', 'Fungi', 'Protists'][k]}</b>: ${d}.</li>`).join('')}</ul>
      <p>Most bacteria, fungi and protists are not pathogens at all. Viruses are not cells and are not usually counted as living; they are still the cause of many diseases.</p>
      <p><b>How fast?</b> Some bacteria divide by binary fission every ${M.FISSION.minutes} minutes in ideal conditions. In ${M.FISSION.hours} hours that is ${M.FISSION_N} divisions:</p>
      <div class="eq">${tex(String.raw`2^{${M.FISSION_N}} = ${big(M.FISSION_CELLS).replace(/,/g, '{,}')}\ \text{cells from one}`)}</div>
      <p>which is why an infection can take hold before the adaptive immune system has had time to respond.</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 8, dist: 31 }, lit: 'bacterium', look: {}, scene: 'path',
    fig: 'Four kinds of pathogen',
  },
  {
    kicker: 'C3.2 · IB Biology', title: 'Skin and mucous membranes', sub: 'the first line: keep them out',
    body: `
      <p class="lede">The first defense is a barrier: most pathogens never get past the skin and the mucous membranes.</p>
      <p><b>Skin.</b> Its outer layer is several cells thick, made of dead cells packed with the tough protein <b>keratin</b>. Microbes cannot get through it unless it is cut, and the outermost cells are shed all the time, taking microbes with them. Sebaceous glands secrete <b>sebum</b>, which keeps the skin moist and slightly acidic, slowing the growth of bacteria.</p>
      <p><b>Mucous membranes</b> line the airways, the gut, and the urinary and reproductive tracts: thinner, softer surfaces that are kept moist. Goblet cells secrete sticky <b>mucus</b> that traps microbes and dust. In the airways, <b>cilia</b> beat in waves and sweep the mucus up to the throat, where it is swallowed. Mucus, tears and saliva contain <b>lysozyme</b>, an enzyme that breaks down bacterial cell walls.</p>
      <p>Swallowed pathogens meet stomach acid at about pH ${M.STOMACH_PH}, which kills most of them.</p>
      <p>These defenses are part of the innate system: they are the same against every pathogen.</p>`,
    cam: { target: [ST.barrier, 0.9, 0], az: 6, el: 12, dist: 32 }, lit: 'cilia', look: {}, scene: 'barrier',
    fig: 'Skin and a ciliated airway lining',
  },
  {
    kicker: 'C3.2 · IB Biology', title: 'Blood clotting', sub: 'sealing a cut',
    body: `
      <p class="lede">A cut breaks the barrier. Clotting seals it quickly, stopping blood loss and the entry of pathogens.</p>
      <table class="data">
        <tr><th>step</th><th></th></tr>
        ${M.CLOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>Platelets</b> are cell fragments in the blood, ${big(M.PLATELETS[0])}–${big(M.PLATELETS[1])} in every microliter. At a cut they stick to exposed collagen and to each other, plugging the gap, and release <b>clotting factors</b>.</p>
      <p>The clotting factors set off a <b>cascade</b> of reactions, each activating the next, so a small signal is amplified. Its last steps: the inactive protein <b>prothrombin</b> is converted to the enzyme <b>thrombin</b>, and thrombin converts the soluble plasma protein <b>fibrinogen</b> into insoluble <b>fibrin</b>.</p>
      <p>Fibrin forms a mesh of threads across the wound (blue in the figure) that traps platelets and red blood cells: the clot. Exposed to air it dries into a scab.</p>
      <p>Because it is a cascade, clotting happens only where it is triggered. A clot inside an unbroken vessel (a thrombosis) can block blood flow, for example in a coronary artery.</p>`,
    cam: { target: [ST.clot, 0.7, 0], az: 8, el: 10, dist: 32 }, lit: 'fibrin', look: {}, scene: 'clot',
    fig: 'Platelets and fibrin plug a cut',
  },
  {
    kicker: 'C3.2 · IB Biology', title: 'Innate and adaptive immunity', sub: 'the same every time, or specific with memory',
    body: `
      <p class="lede">Pathogens that get past the barriers meet white blood cells. Two systems work together.</p>
      <table class="data">
        <tr><th></th><th>innate</th><th>adaptive</th></tr>
        <tr><td>present</td><td>from birth, in all animals</td><td>develops after exposure; vertebrates</td></tr>
        <tr><td>specificity</td><td>broad: recognizes general features of pathogens</td><td>specific to one antigen</td></tr>
        <tr><td>speed</td><td>within hours</td><td>days the first time</td></tr>
        <tr><td>memory</td><td>none: the same response every time</td><td>yes: faster and stronger next time</td></tr>
        <tr><td>cells</td><td>phagocytes (neutrophils, macrophages)</td><td>lymphocytes (B and T cells)</td></tr>
      </table>
      <table class="data">
        <tr><th>white cell</th><th>kind</th><th>system</th><th></th></tr>
        ${M.WBC_TYPES.map(([a, b, c, d]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p>The systems are linked: macrophages that have engulfed a pathogen display its antigens and so start the adaptive response, and antibodies from the adaptive response mark pathogens for phagocytes.</p>`,
    cam: { target: [ST.wbc, 0.2, 0], az: 0, el: 8, dist: 30 }, lit: 'macro', look: {}, scene: 'wbc',
    fig: 'Phagocytes and lymphocytes',
  },
  {
    kicker: 'C3.2 · IB Biology', title: 'Phagocytes', sub: 'engulf and digest',
    body: `
      <p class="lede">A <b>phagocyte</b> is a white blood cell that ingests pathogens by <b>phagocytosis</b>, a kind of endocytosis, and digests them.</p>
      <table class="data">
        <tr><th>step</th><th></th></tr>
        ${M.PHAGO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Phagocytes recognize pathogens as <b>non-self</b> by molecules on their surface that the body’s own cells do not have. They move by amoeboid motion and can squeeze out between the cells of capillary walls to reach a site of infection, drawn by chemicals released there.</p>
      <p>The phagocyte extends <b>pseudopods</b> round the pathogen; the membrane fuses and the pathogen is inside a vesicle. <b>Lysosomes</b> fuse with the vesicle and their hydrolytic enzymes digest it.</p>
      <p>Phagocytosis is innate and nonspecific: one phagocyte can engulf many kinds of pathogen. It is much more efficient when antibodies have already bound the pathogen.</p>
      <p>Many dead phagocytes, with dead tissue and bacteria, make up <b>pus</b> at a site of infection.</p>`,
    cam: { target: [ST.phago + 0.6, 0, 0], az: 8, el: 10, dist: 30 }, lit: 'pseudo', look: {}, scene: 'phago',
    fig: 'Phagocytosis',
  },
  {
    kicker: 'C3.2 · IB Biology', title: 'Antigens and antibodies', sub: 'recognition by shape',
    body: `
      <p class="lede">The adaptive system recognizes pathogens by their <b>antigens</b> and destroys them with <b>antibodies</b>, made by <b>B lymphocytes</b>.</p>
      <p>An <b>antigen</b> is a molecule that triggers the production of antibodies. Antigens are usually proteins or glycoproteins (sometimes polysaccharides) on the surface of a pathogen, or a toxin it releases. Our own cells carry antigens too, which the immune system normally treats as <b>self</b>; the A and B antigens on red blood cells are why blood for a transfusion must be matched.</p>
      <p>An <b>antibody</b> is a protein of ${M.AB.chains} polypeptide chains, ${M.AB.heavy} heavy and ${M.AB.light} light, held by disulfide bridges in a Y. The tips of the arms are the <b>variable regions</b>, different in every kind of antibody: each forms a binding site whose shape and charges fit one antigen. The stem is the <b>constant region</b>, which other parts of the immune system recognize.</p>
      <p>With ${M.AB.sites} binding sites, an antibody can link two pathogens. Antibodies help by:</p>
      <ul>
        <li><b>agglutination</b>: sticking pathogens together, so phagocytes engulf many at once;</li>
        <li><b>neutralization</b>: covering the sites viruses use to enter cells, or blocking toxins;</li>
        <li><b>marking</b>: making pathogens easier for phagocytes to recognize;</li>
        <li><b>activating complement</b>: proteins that punch holes in bacterial membranes.</li>
      </ul>
      <p>Each B lymphocyte makes only one kind of antibody, which it also carries on its surface as a receptor. The body has millions of different B cells, so some will fit almost any antigen.</p>`,
    cam: { target: [ST.ab - 0.4, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'antibody', look: {}, scene: 'ab',
    fig: 'An antibody and its antigen',
  },
  {
    kicker: 'C3.2 · IB Biology', title: 'Clonal selection', sub: 'the one that fits is multiplied',
    body: `
      <p class="lede">Of millions of B cells, only the few whose antibodies fit the new antigen are needed. The body selects them and makes many copies.</p>
      <ol>
        <li>A macrophage engulfs the pathogen and <b>presents</b> its antigens on its own surface.</li>
        <li>A <b>helper T cell</b> with a receptor that fits the antigen binds to it and is activated.</li>
        <li>A B cell whose antibody receptors fit the antigen binds it. The activated helper T cell binds to that B cell and activates it, directly and by releasing signaling chemicals (cytokines).</li>
        <li>The activated B cell divides again and again by mitosis: <b>clonal expansion</b>. All the cells of the clone make the same antibody.</li>
        <li>Most become <b>plasma cells</b>, with a lot of rough ER, that secrete the antibody in large amounts for a few days or weeks. Some become long-lived <b>memory cells</b>.</li>
      </ol>
      <p>This is <b>clonal selection</b>: the antigen selects the clone. Activation needs both the antigen and a helper T cell, which guards against an attack on self.</p>
      <p><b>Example.</b> If an activated B cell divided every ${M.CLONE.hours} hours (a hypothetical rate) for ${M.CLONE_DAYS} days, that would be ${M.CLONE_N} divisions: ${tex.inline(String.raw`2^{${M.CLONE_N}} = ${M.CLONE_CELLS}`)} cells from one. The figure shows ${M.CLONE.gens} divisions, ${M.cellsAfter(M.CLONE.gens)} cells.</p>
      <p>This takes days, which is why the first response to a new pathogen is slow.</p>`,
    cam: { target: [ST.clone - 0.4, 0.2, 0], az: 0, el: 6, dist: 34 }, lit: 'clone', look: {}, scene: 'clone',
    fig: 'Selection and clonal expansion',
  },
  {
    kicker: 'C3.2 · IB Biology', title: 'Immunological memory', sub: 'faster and stronger the second time',
    body: `
      <p class="lede"><b>Immunity</b> is resistance to an infectious disease, owed to having antibodies or memory cells against its pathogen.</p>
      <p>After an infection is cleared, the plasma cells die off and antibody levels fall. The <b>memory cells</b> remain, for years or a lifetime.</p>
      <p>At a second exposure to the same antigen, memory cells divide at once into plasma cells. The <b>secondary response</b> is faster, much larger and lasts longer, so the pathogen is usually destroyed before it causes symptoms.</p>
      <table class="data">
        <tr><th>in the figure</th><th>primary</th><th>secondary</th></tr>
        <tr><td>exposure</td><td>day ${M.MEM.p1[0]}</td><td>day ${M.MEM.p2[0]}</td></tr>
        <tr><td>days to the peak</td><td>${M.LAG1}</td><td>${M.LAG2}</td></tr>
        <tr><td>peak rise in antibody</td><td>1×</td><td>about ${Math.round(M.PEAK_RATIO)}×</td></tr>
      </table>
      <p>(Illustrative values; note the scale is logarithmic.) This is acquired, active immunity. A baby gets passive immunity from antibodies passed across the placenta and in milk: it works at once, but no memory cells are made, so it fades.</p>`,
    cam: { target: [ST.mem + 0.2, 0.3, 0], az: 0, el: 4, dist: 32 }, lit: 'response', look: {}, scene: 'mem',
    fig: 'Primary and secondary responses',
  },
  {
    kicker: 'C3.2 · IB Biology', title: 'HIV and AIDS', sub: 'a virus that attacks the immune system',
    body: `
      <p class="lede">HIV infects and destroys the very cells that coordinate the adaptive response, the <b>helper T cells</b>.</p>
      <p><b>Transmission.</b> HIV passes in body fluids: blood, semen, vaginal fluid and breast milk. It spreads through unprotected sex, through shared needles among drug users, from mother to baby during birth or breastfeeding, and once through transfusions of unscreened blood.</p>
      <p><b>Infection.</b> HIV binds to <b>CD4</b> receptors on helper T cells and enters. It is a retrovirus: its enzyme reverse transcriptase copies its RNA into DNA, which is built into the cell’s own chromosomes. The cell makes new viruses, which bud from it (figure), and the infected cells are eventually destroyed.</p>
      <p>Untreated, the helper T cell count falls slowly over years. A healthy count is ${M.HIV.normal[0]}–${M.HIV.normal[1]} per mm<sup>3</sup> of blood; below ${M.HIV.aids}, the person has <b>AIDS</b> (acquired immunodeficiency syndrome). In the figure’s illustrative curve the count falls ${M.CD4_RATE} per mm<sup>3</sup> a year and crosses ${M.HIV.aids} after about ${Math.round(M.AIDS_YEAR)} years.</p>
      <p>Without helper T cells, B cells are not activated and antibodies are not made, so <b>opportunistic infections</b> that a healthy immune system would control, such as pneumonia, tuberculosis and some cancers, become life-threatening.</p>
      <p>Antiretroviral drugs keep the virus in check, so people with HIV who are treated can live long lives and do not pass it on.</p>`,
    cam: { target: [ST.hiv + 0.4, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'virions', look: {}, scene: 'hiv',
    fig: 'HIV budding; the T cell count',
  },
  {
    kicker: 'C3.2 · IB Biology', title: 'Antibiotics and resistance', sub: 'natural selection in a petri dish',
    body: `
      <p class="lede"><b>Antibiotics</b> are chemicals that kill bacteria or stop their growth, by blocking processes that bacteria need and human cells do not have.</p>
      <table class="data">
        <tr><th>antibiotic blocks</th><th>example</th><th>why our cells are unharmed</th></tr>
        <tr><td>cell wall synthesis</td><td>penicillin</td><td>animal cells have no cell wall</td></tr>
        <tr><td>protein synthesis on 70S ribosomes</td><td>streptomycin, tetracycline</td><td>our cytoplasm has 80S ribosomes</td></tr>
      </table>
      <p>Antibiotics do not work against <b>viruses</b>: viruses have no metabolism of their own, and they use the host cell’s ribosomes and enzymes. Viral infections need antiviral drugs, or vaccines to prevent them.</p>
      <p><b>Resistance.</b> In a large population of bacteria a few may, by mutation or by gaining a gene from another bacterium (on a plasmid), resist an antibiotic. When it is used, the sensitive ones die and the resistant ones survive and multiply: <b>natural selection</b>. The figure starts with ${M.RES.resistant} resistant cells in ${M.RES.n}.</p>
      <p><b>Example.</b> If ${M.SURV.start} resistant survivors divide every ${M.SURV.minutes} minutes, in ${M.SURV.hours} hours (${M.SURV_N} divisions) there are ${M.SURV.start} × 2<sup>${M.SURV_N}</sup> = ${big(M.SURV_CELLS)}.</p>
      <p>Overuse spreads resistance: antibiotics given for viral infections, courses not finished, and routine use in farm animals. MRSA (methicillin-resistant <i>Staphylococcus aureus</i>) and multidrug-resistant tuberculosis are resistant to many antibiotics.</p>`,
    cam: { target: [ST.resist, -0.4, 0], az: 0, el: 42, dist: 25 }, lit: 'resistantb', look: {}, scene: 'resist',
    fig: 'Selection for resistance',
  },
  {
    kicker: 'C3.2 · IB Biology', title: 'Vaccines and herd immunity', sub: 'memory without the disease',
    body: `
      <p class="lede">A <b>vaccine</b> exposes the immune system to a pathogen’s antigens without causing the disease, so memory cells are made in advance.</p>
      <p>Vaccines may contain a weakened (attenuated) or killed pathogen, an inactivated toxin, purified antigen proteins, or mRNA or DNA that makes the body’s own cells produce the antigen for a short time. The primary response follows, with clonal selection and memory cells; a booster dose gives a secondary response and longer protection.</p>
      <p><b>Herd immunity.</b> When enough people are immune, an infected person rarely meets anyone susceptible, chains of transmission break, and even the unvaccinated (babies, people who cannot be vaccinated) are protected.</p>
      <p>If each case would infect <i>R</i><sub>0</sub> others in a fully susceptible population, the share <i>p</i> that must be immune is</p>
      <div class="eq">${tex(String.raw`p = 1 - \frac{1}{R_0}`)}</div>
      <table class="data">
        <tr><th>disease</th><th><i>R</i><sub>0</sub> (about)</th><th>herd immunity threshold</th></tr>
        ${M.R0S.map(([d, r]) => `<tr><td>${d}</td><td>${r}</td><td>${pct(M.herd(r))}</td></tr>`).join('')}
      </table>
      <p>In the figure each town starts with one case. With ${pct(M.TOWNS[0].vaccinated / M.TOWNS[0].n)} vaccinated, it spreads to ${M.TOWNS[0].infected} people; with ${pct(M.TOWNS[1].vaccinated / M.TOWNS[1].n)}, it infects no one else.</p>`,
    cam: { target: [ST.herd, 0.1, 0], az: 0, el: 6, dist: 34 }, lit: 'vaccinated', look: {}, scene: 'herd',
    fig: 'Two towns, one case each',
  },
  {
    kicker: 'C3.2 · IB Biology', title: 'Zoonoses and epidemics', sub: 'reading the data of an outbreak',
    body: `
      <p class="lede">A <b>zoonosis</b> is an infectious disease that passes from other animals to humans. Most new infectious diseases are zoonoses.</p>
      <table class="data">
        <tr><th>zoonosis</th><th>from</th></tr>
        ${M.ZOONOSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>The risk grows with close contact between people and animals: farming, wildlife trade, and the clearing of forests.</p>
      <p><b>An epidemic curve.</b> The figure is a simple model (hypothetical): ${big(M.SIR.N)} people, ${M.SIR.I0} first cases, <i>R</i><sub>0</sub> = ${M.SIR.R0}, each case infectious for ${M.SIR.days} days, and no control measures. Cases first grow exponentially, doubling about every ${f(M.DOUBLING, 1)} days; the curve peaks on day ${M.PEAK_DAY} at about ${big(Math.round(M.PEAK_CASES / 100) * 100)} new cases a day, when so many are immune that each case infects fewer than one other; by the end ${pct(M.ATTACK)} have been infected. Lockdowns, distancing and vaccines lower the effective <i>R</i> and flatten the curve.</p>
      <p><b>Evaluating data</b> from a real epidemic such as COVID-19:</p>
      <ul>
        <li>The <b>case fatality rate</b> is deaths ÷ confirmed cases: ${big(M.CFR.deaths)} ÷ ${big(M.CFR.cases)} = ${f(M.CFR_PCT, 1)}% (hypothetical figures). If many mild cases are never tested, it overestimates the risk per infection.</li>
        <li>Deaths lag infections by weeks, so a rising death count can follow a falling case count.</li>
        <li>Case counts depend on how much testing is done; excess mortality (deaths above the usual for the season) avoids that bias.</li>
        <li>Compare per capita, and on a logarithmic scale when growth is exponential.</li>
      </ul>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'epicurve', look: {}, scene: 'epi',
    fig: 'An epidemic curve',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const town = k => s => { const T = M.TOWNS[k]; return [['vaccinated', `${T.vaccinated} of ${T.n}`], ['infected so far', `${M.infectedBy(T, M.townStep(s.c))}`]]; };
export const PLATES = {
  bacteria: { text: 'Bacteria: a pathogen. The red bumps are antigens, molecules on their surface that the immune system recognizes as non-self.', facts: () => [['size', '1–5 µm']] },
  antibodies: { text: 'Antibodies: Y-shaped proteins made by plasma cells. Each binds one antigen; with two binding sites, they clump pathogens together.', facts: () => [['binding sites', `${M.AB.sites}`]] },
  phagocyte: { text: 'A phagocyte: it engulfs pathogens, more readily when antibodies have marked them.', facts: () => [] },
  virus: { text: 'A virus: genetic material in a protein coat, with surface proteins that act as antigens. It replicates only inside a host cell.', facts: () => [['size', M.PATHOGENS[0][1]], ['examples', 'influenza, measles, HIV']] },
  bacterium: { text: 'A bacterium dividing by binary fission. Pathogenic ones harm cells or release toxins.', facts: () => [['size', M.PATHOGENS[1][1]], ['fastest division', `about every ${M.FISSION.minutes} min`]] },
  fungus: { text: 'A yeast, a single-celled fungus, budding; other fungi grow as threads (hyphae). Candida causes thrush.', facts: () => [['walls', 'chitin']] },
  protist: { text: 'Plasmodium, the protist that causes malaria, inside a red blood cell. It is carried by mosquitoes.', facts: () => [['host cell', 'red blood cell']] },
  skin: { text: 'The skin’s outer layer: dead cells filled with keratin, a tough, waterproof barrier that is constantly shed.', facts: () => [['secretion', 'sebum']] },
  skinbact: { text: 'Bacteria land on the skin but cannot get through intact skin; they are shed with the dead cells.', facts: () => [] },
  mucosa: { text: 'A mucous membrane: a living epithelium kept moist by mucus from goblet cells.', facts: () => [['lines', 'airways, gut, urinary and reproductive tracts']] },
  cilia: { text: 'Cilia on the epithelial cells beat in coordinated waves, carrying the mucus up and out of the airways.', facts: () => [['beats per loop (figure)', `${M.BAR.beat}`]] },
  mucus: { text: 'Mucus: sticky, it traps microbes and dust; it also contains lysozyme, which attacks bacterial walls.', facts: () => [] },
  wall: { text: 'The wall of a blood vessel, cut. The collagen exposed under it is what platelets stick to.', facts: () => [] },
  platelets: { text: 'Platelets: fragments of cells. At a cut they stick, form a plug and release clotting factors.', facts: s => [['now', M.clotStep(s.c)], ['in blood', `${big(M.PLATELETS[0])}–${big(M.PLATELETS[1])} per µL`]] },
  fibrin: { text: 'Fibrin: insoluble protein threads made from soluble fibrinogen by thrombin. They form the mesh of the clot.', facts: s => [['now', M.clotStep(s.c)]] },
  rbcs: { text: 'Red blood cells flowing past; some are caught in the fibrin mesh and become part of the clot.', facts: () => [] },
  bleed: { text: 'Blood escapes through the cut until the clot seals it.', facts: () => [] },
  neut: { text: 'A neutrophil: the commonest white blood cell, a phagocyte with a nucleus of several lobes. Part of the innate system.', facts: () => [['share of white cells', 'about 50–70%']] },
  macro: { text: 'A macrophage: a large, long-lived phagocyte. After engulfing a pathogen it presents its antigens to helper T cells.', facts: () => [['system', 'innate (and it starts the adaptive)']] },
  bcell: { text: 'A B lymphocyte: it carries copies of its one kind of antibody on its surface as receptors.', facts: () => [['system', 'adaptive']] },
  tcell: { text: 'A helper T lymphocyte: its receptors recognize antigen presented by macrophages; it then activates the matching B cells.', facts: () => [['system', 'adaptive']] },
  phagocyte2: { text: 'A phagocyte: it engulfs the bacterium by endocytosis and digests it.', facts: s => [['now', M.phagoStep(s.c)]] },
  pbact: { text: 'The bacterium: recognized as non-self by molecules on its surface.', facts: s => [['now', M.phagoStep(s.c)]] },
  phagosome: { text: 'The phagosome: the vesicle the bacterium ends up in, made from the phagocyte’s own membrane.', facts: () => [] },
  plyso: { text: 'Lysosomes: they fuse with the phagosome and release hydrolytic enzymes that digest the bacterium.', facts: () => [] },
  pseudo: { text: 'Pseudopods: extensions of the phagocyte that close round the bacterium.', facts: () => [] },
  antibody: { text: 'An antibody: 2 heavy and 2 light chains joined by disulfide bridges. The variable regions at the tips form the binding sites.', facts: () => [['chains', `${M.AB.chains}`], ['binding sites', `${M.AB.sites}`]] },
  antigen: { text: 'The matching antigen: its shape and charges fit the binding site, so it binds.', facts: () => [] },
  wrong: { text: 'A different antigen: it does not fit this antibody’s binding site, so it does not bind. Another antibody would.', facts: () => [] },
  bcells: { text: 'B cells, each with a different antibody receptor (shown by the shape of the tips). Only one fits the antigen.', facts: () => [] },
  cantigen: { text: 'The antigen binds only the receptors that fit it.', facts: () => [] },
  helper: { text: 'A helper T cell, already activated by antigen presented on a macrophage, now activates the selected B cell.', facts: () => [] },
  clone: { text: 'Clonal expansion: the activated B cell divides by mitosis, again and again; all its descendants make the same antibody.', facts: s => [['divisions so far', `${M.cloneGen(s.c)}`], ['cells', `${M.cellsAfter(M.cloneGen(s.c))}`]] },
  plasma: { text: 'Plasma cells: full of rough ER, they secrete the antibody in large amounts, then die after days or weeks.', facts: () => [] },
  memoryc: { text: 'Memory cells: long-lived; at a second exposure they divide at once, giving a fast, strong response.', facts: () => [] },
  response: { text: 'Antibody level against time (log scale, illustrative). The secondary response is faster and far larger.', facts: s => { const d = M.memDay(s.c); return [['day', f(d, 0)], ['antibody', f(M.level(d), 0)]]; } },
  exposures: { text: 'The two exposures to the same antigen: an infection, or a vaccine dose and a booster.', facts: () => [['first', `day ${M.MEM.p1[0]}`], ['second', `day ${M.MEM.p2[0]}`]] },
  tcell2: { text: 'A helper T cell infected by HIV, which entered through its CD4 receptors. Its DNA now carries the virus’s genes.', facts: () => [] },
  virions: { text: 'New HIV particles budding from the infected cell, each wrapped in a piece of its membrane.', facts: () => [] },
  cd4curve: { text: 'Helper T cells per mm³ of blood in untreated HIV infection (illustrative): a quick dip, partial recovery, then a slow fall.', facts: s => { const y = M.hivYear(s.c); return [['year', f(y, 1)], ['count', `${Math.round(M.cd4(y))} per mm³`]]; } },
  aidsline: { text: `Below ${M.HIV.aids} helper T cells per mm³ the person has AIDS: opportunistic infections take hold.`, facts: () => [['reached after (figure)', `about ${Math.round(M.AIDS_YEAR)} years`]] },
  dish: { text: 'A dish of one species of bacterium, mostly sensitive to the antibiotic.', facts: s => [['now', M.resStep(s.c)]] },
  sensitive: { text: 'Sensitive bacteria: the antibiotic kills them.', facts: () => [['at the start', `${M.RES.n - M.RES.resistant}`]] },
  resistantb: { text: 'Resistant bacteria: they survive and, with no competitors, multiply. The next population is resistant.', facts: () => [['at the start', `${M.RES.resistant}`]] },
  antibiotic: { text: 'The antibiotic diffuses out from the disc into the agar.', facts: () => [] },
  vaccinated: { text: 'Vaccinated people: immune, so they neither catch the disease nor pass it on.', facts: s => [['town A', town(0)(s)[1][1] + ' infected'], ['town B', town(1)(s)[1][1] + ' infected']] },
  susceptible: { text: 'Susceptible people: not immune. Whether they are reached depends on who stands between them and a case.', facts: () => [] },
  infected: { text: 'Infected people pass the disease to susceptible neighbors.', facts: town(0) },
  recovered: { text: 'Recovered people: immune afterwards (in this model).', facts: () => [] },
  epicurve: { text: 'New cases per day in a simple epidemic model (hypothetical, no control measures). The shaded area is the cases so far.', facts: s => { const d = M.epiDay(s.c); return [['day', f(d, 0)], ['new cases', big(M.epiAt(d))]]; } },
  peak: { text: 'The peak: from here each case infects fewer than one other, because so many are already immune.', facts: () => [['day', `${M.PEAK_DAY}`], ['new cases', big(M.PEAK_CASES)]] },
};
