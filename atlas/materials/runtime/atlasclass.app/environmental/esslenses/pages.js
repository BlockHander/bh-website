// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.f, k = M.k, r0 = M.r0;
const D = M.DETER, K = M.MKT, Fi = M.FISH, Fm = M.FIRMS, C = M.CBA, W = M.WTP, Da = M.DAM, Fu = M.FUT, R = M.RAMSEY;
const [cites, montreal, paris] = M.TREATIES;
const pct = x => `${f(100 * x, 1)}%`;

export const PAGES = [
  {
    kicker: 'Chapter 11', title: 'Law, economics and ethics', sub: 'three lenses on environmental problems',
    body: `
      <p class="lede">Science can say what is happening to the environment. Deciding what to do about it needs three more lenses: <b>law</b>, which sets rules and enforces them; <b>economics</b>, which explains why markets overuse nature and how prices can fix that; and <b>ethics</b>, which asks what we owe to nature, to each other and to people not yet born.</p>
      <p>The figure shows one tool from each: a single carbon price, set by a tax or by a market in permits, that makes two firms with different costs cut ${Fm.cut} thousand tonnes of carbon dioxide between them at the lowest total cost.</p>
      <p>HL.a covers environmental law, from treaties to local rules and the NGOs that watch them; HL.b environmental economics: externalities, the commons, carbon pricing, valuing nature and discounting; HL.c environmental ethics: kinds of value, ethical frameworks, justice and future generations.</p>
      <p>This chapter is written for the higher-level lenses of IB Environmental Systems and Societies.</p>`,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 10, el: 8, dist: 36 }, lit: 'price', look: {}, scene: 'tax',
    fig: 'One carbon price, two firms',
  },
  {
    kicker: 'HL.a · IB ESS HL', title: 'International agreements', sub: 'treaties between states',
    body: `
      <p class="lede">Pollution and wildlife cross borders, so many environmental problems need <b>international law</b>: treaties (conventions, protocols, agreements) that states sign and then <b>ratify</b>, binding themselves to them. There is no world government to enforce a treaty; it works through reporting, peer pressure, trade measures and each state’s own courts.</p>
      <ul>
        <li><b>${cites.name}</b> (${cites.year}) controls ${cites.what}. Appendix I bans commercial trade in the most endangered (tigers, most rhinos); Appendix II requires permits. Over 180 parties and more than 40,000 listed species.</li>
        <li><b>${montreal.name}</b> (${montreal.year}) ${montreal.what}. It was the first treaty ratified by every UN member state, its use of ozone-destroying chemicals fell by about 99% (blue curve, drawn schematically), and the ozone layer is expected to recover between about 2040 and 2066 (the Antarctic last). Its 2016 Kigali Amendment phases down HFCs, which are strong greenhouse gases.</li>
        <li><b>${paris.name}</b> (${paris.year}) ${paris.what}: <b>nationally determined contributions</b> (NDCs), updated every five years and checked in a global stocktake. It sets no binding emission cuts, and current pledges fall short of the 1.5 °C goal.</li>
      </ul>
      <p><b>Why Montreal worked better than climate treaties:</b> substitutes for CFCs existed, few companies made them, the harm (skin cancer, the ozone hole) was clear, and it included trade restrictions and a fund to help developing countries. Cutting carbon dioxide touches every part of every economy.</p>`,
    cam: { target: [ST.treaties, 3.6, 0], az: 0, el: 6, dist: 32 }, lit: 'montreal', look: {}, scene: 'treaties',
    fig: 'Three treaties and the fall of ozone-destroying chemicals',
  },
  {
    kicker: 'HL.a · IB ESS HL', title: 'National and local law', sub: 'NGOs and enforcement',
    body: `
      <p class="lede">Treaties take effect through <b>national law</b>: acts of parliament or congress, and regulations by agencies such as the US Environmental Protection Agency. <b>Local law</b> applies them on the ground: zoning, building codes, permits for a factory’s discharges.</p>
      <p>Common legal tools: emission limits and permits, environmental impact assessments before new projects, protected areas, bans (on DDT, on lead in gasoline), and liability, making polluters pay for damage. Some countries have given nature itself legal rights: Ecuador in its 2008 constitution, and New Zealand’s Whanganui River, a legal person since 2017.</p>
      <p><b>NGOs</b> (non-governmental organizations such as WWF, Greenpeace and local river groups) monitor, publish evidence, lobby, run campaigns and take governments and companies to court. They are not elected and cannot make law, but they often bring problems to light.</p>
      <p><b>Enforcement</b> decides whether law works. A firm weighing whether to break a rule compares its gain with the <b>expected fine</b>, the chance of being caught times the fine.</p>
      <p><b>The figure</b> (hypothetical). Dumping saves a factory $${k(D.gain)}; inspections catch ${D.p * 100}% of violations. To deter, the expected fine must exceed the gain:</p>
      <div class="eq">${tex(String.raw`${D.p} \times F > ${D.gain} \;\Rightarrow\; F > \$${D.fmin}`)}</div>
      <p>A $${k(D.fmin)} fine is needed, four times the gain; doubling the inspections would halve it. Weak penalties, few inspectors and corruption all let pollution pay.</p>`,
    cam: { target: [ST.enforce - 0.2, 2.2, 0], az: 8, el: 14, dist: 42 }, lit: 'deter', look: {}, scene: 'enforce',
    fig: 'Law, an NGO and an inspector',
  },
  {
    kicker: 'HL.b · IB ESS HL', title: 'Externalities and market failure', sub: 'costs that fall on others',
    body: `
      <p class="lede">An <b>externality</b> is a cost (or benefit) of an activity that falls on people outside the deal. A factory’s smoke harms neighbors who neither made nor bought its product. Because the firm does not pay that cost, it makes too much: <b>market failure</b>.</p>
      <p><b>The figure</b> (hypothetical, Q in thousand units). Demand is P = ${K.a} − Q; the firm’s private cost is P = ${K.c} + Q; each unit also does $${K.e} of pollution damage, so the social cost is P = ${K.c + K.e} + Q.</p>
      <ul>
        <li>The market sets demand equal to private cost: Q = ${K.q}, at P = $${K.p}.</li>
        <li>Society is best off where demand meets social cost: Q = ${K.qs}, at P = $${K.ps}.</li>
        <li>The ${K.q - K.qs} thousand extra units each cost society more than they are worth; the shaded triangle is the <b>welfare loss</b>: ½ × ${K.q - K.qs} × ${K.e} = $${K.dwl} thousand.</li>
      </ul>
      <p>A <b>Pigouvian tax</b> equal to the damage, $${K.e} a unit, raises the firm’s cost line onto the social cost line and the market itself moves to Q = ${K.qs}: the <b>polluter pays</b>. Regulation (a limit on output or emissions) and subsidies for cleaner methods are the alternatives.</p>
      <p>Other market failures: public goods (clean air, which no one can be excluded from), missing markets (no one sells a stable climate) and information failures (buyers who cannot see a product’s environmental cost).</p>`,
    cam: { target: [ST.extern, 2.8, 0], az: 0, el: 4, dist: 30 }, lit: 'dwl', look: {}, scene: 'extern',
    fig: 'A polluting market',
  },
  {
    kicker: 'HL.b · IB ESS HL', title: 'The tragedy of the commons', sub: 'open access and its cures',
    body: `
      <p class="lede">A <b>common-pool resource</b> such as an ocean fishery is shared: no one can easily be kept out, and what one user takes, others cannot. With <b>open access</b>, each user gains the whole benefit of fishing more but bears only a share of the cost of a smaller stock, so the resource is overused (Garrett Hardin, 1968).</p>
      <p><b>The figure</b> (a hypothetical fishery, $ thousand a year). With <i>E</i> boats the fleet earns ${Fi.a}<i>E</i> − ${Fi.b}<i>E</i><sup>2</sup>: more boats catch more at first, then fish the stock down. Each boat costs $${Fi.c} thousand a year.</p>
      <ul>
        <li>The catch is largest, the <b>maximum sustainable yield</b>, at ${Fi.msy} boats.</li>
        <li>Profit for the fishery as a whole is largest at ${Fi.best} boats, where the extra revenue from one more boat equals its cost: a rent of $${Fi.rent} thousand a year.</li>
        <li>Under open access, boats keep joining while any profit remains, until revenue equals cost at ${Fi.open} boats: the profit is gone and the stock is fished below its most productive level.</li>
      </ul>
      <p><b>Cures:</b> government limits (licenses, quotas, closed seasons), <b>individual transferable quotas</b> that give each fisher a share of a fixed catch, private or community ownership, and, as Elinor Ostrom showed, communities that set and police their own rules, with clear boundaries, monitoring and graduated sanctions.</p>`,
    cam: { target: [ST.commons, 3.0, 0], az: 0, el: 10, dist: 30 }, lit: 'fleet', look: {}, scene: 'commons',
    fig: 'An open-access fishery',
  },
  {
    kicker: 'HL.b · IB ESS HL', title: 'Carbon tax and cap-and-trade', sub: 'two ways to price carbon',
    body: `
      <p class="lede">Carbon dioxide is the largest externality of all. Putting a <b>price on carbon</b> makes emitters pay part of its cost, and lets each decide how much to cut.</p>
      <p>A <b>carbon tax</b> sets the price; the amount cut follows. <b>Cap-and-trade</b> sets the amount (a cap on total emissions, divided into permits that firms can buy and sell); the price follows from trading. The EU Emissions Trading System, since 2005, is the largest cap-and-trade scheme.</p>
      <p><b>The figure</b> (hypothetical). Firm A’s cost of cutting one more tonne rises by $${Fm.sa} for every thousand tonnes it cuts; firm B’s by $${Fm.sb}. Together they must cut ${Fm.cut} thousand tonnes. Facing a price <i>p</i>, each cuts until its next tonne would cost more than <i>p</i>:</p>
      <div class="eq">${tex(String.raw`\frac{p}{${Fm.sa}} + \frac{p}{${Fm.sb}} = ${Fm.cut} \;\Rightarrow\; p = \$${Fm.tax}\ \text{a tonne}`)}</div>
      <p>Firm A cuts ${Fm.qa} and firm B ${Fm.qb} thousand tonnes, at a total cost of ½ × ${Fm.sa} × ${Fm.qa}² + ½ × ${Fm.sb} × ${Fm.qb}² = $${k(Fm.cost)} thousand. Ordering each to cut ${Fm.cut / 2} would cost $${k(Fm.even)} thousand: the price saves money by letting the cheaper firm cut more. A tax of $${Fm.tax}, or a cap whose permits trade at $${Fm.tax}, gives the same result.</p>
      <p><b>Tax:</b> a certain price, simple, raises revenue; but the amount cut is uncertain. <b>Cap-and-trade:</b> a certain amount; but the price can swing, and generous free permits or offsets weaken it. Either can be unfair to poorer households unless revenue is returned, and both risk <b>carbon leakage</b> to countries without a price.</p>`,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 0, el: 6, dist: 34 }, lit: 'firmA', look: {}, scene: 'tax',
    fig: 'One carbon price, two firms',
  },
  {
    kicker: 'HL.b · IB ESS HL', title: 'Valuing ecosystem services', sub: 'total economic value',
    body: `
      <p class="lede">Nature’s services are free, so markets treat them as worth nothing and decisions overlook them. <b>Valuing</b> them, in money, lets them be weighed against the gains from development.</p>
      <p><b>Total economic value</b> adds up:</p>
      <ul>
        ${M.TEV.map(t => `<li><b>${t.name}</b> (${t.eg}): $${t.v} million a year here, by ${t.how}.</li>`).join('')}
      </ul>
      <p>The first three are <b>use values</b>; existence and bequest values are <b>non-use values</b> (red), held by people who may never visit.</p>
      <p><b>Methods.</b> Market prices for goods sold; <b>replacement cost</b> (what a treatment plant would cost to clean the water the marsh cleans); <b>travel cost</b> (what visitors spend to get there); <b>contingent valuation</b>, a survey of <b>willingness to pay</b>. The figure’s survey found a mean of $${W.mean} a household a year among ${W.households} million households: $${W.total} million, the non-use values. In all, $${M.TEV.total} million a year (hypothetical).</p>
      <p><b>Limits.</b> Surveys depend on how questions are asked and on people’s incomes; some values (a species’ existence, sacred places) may not fit into money at all; and a price can suggest nature may be destroyed by anyone willing to pay.</p>`,
    cam: { target: [ST.value + 0.6, 2.4, 0], az: 10, el: 10, dist: 32 }, lit: 'existence', look: {}, scene: 'value',
    fig: 'A wetland’s total economic value',
  },
  {
    kicker: 'HL.b · IB ESS HL', title: 'Cost–benefit analysis', sub: 'and discounting the future',
    body: `
      <p class="lede"><b>Cost–benefit analysis</b> (CBA) lists every cost and benefit of a project in money and goes ahead if benefits exceed costs. Because benefits often come later, they are <b>discounted</b>: a dollar in <i>t</i> years is worth 1/(1 + <i>r</i>)<sup><i>t</i></sup> today, at discount rate <i>r</i>.</p>
      <p><b>The figure</b> (hypothetical). Restoring a wetland costs $${C.cost} million now and gives $${C.b * 1000} thousand of flood protection a year for ${C.n} years. Each blue bar is one year’s benefit in today’s money; their sum is the present value of the benefits.</p>
      <div class="eq">${tex(String.raw`\text{NPV} = \sum_{t=1}^{${C.n}} \frac{${C.b}}{(1+r)^t} - ${C.cost}`)}</div>
      <p>At ${pct(C.lo)} the NPV is $${f(C.at3, 2)} million: restore it. At ${pct(C.hi)} it is −$${f(-C.at7, 2)} million: reject it. The answer flips at ${pct(C.irr)}. The choice of discount rate can decide the project.</p>
      <p>Over long times the effect is huge: $1 in 50 years is worth ${f(C.far, 2)} today at ${pct(C.lo)}. High rates make far-off harms, such as climate damage or a depleted aquifer, look almost free.</p>
      <p><b>Limits of CBA:</b> it needs money values for everything (the previous page), it adds up gains and losses without asking who wins and who loses, and it can hide irreversible losses, such as an extinction, inside a positive total.</p>`,
    cam: { target: [ST.cba, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'benefits', look: {}, scene: 'cba',
    fig: 'Benefits discounted year by year',
  },
  {
    kicker: 'HL.c · IB ESS HL', title: 'Intrinsic and instrumental value', sub: 'what is nature worth, and to whom?',
    body: `
      <p class="lede">Something has <b>instrumental value</b> if it is valuable as a means to an end: a forest for its timber, clean water, carbon storage or tourism. Something has <b>intrinsic value</b> if it is valuable in itself, whether or not it is any use to anyone.</p>
      <p>Anthropocentric views give nature mainly instrumental value; the economic valuation of the previous pages measures it. Ecocentric views hold that species and ecosystems have intrinsic value: Aldo Leopold’s <b>land ethic</b> (1949) called a thing right “when it tends to preserve the integrity, stability, and beauty of the biotic community.”</p>
      <p>The difference matters in practice. If a wetland is valued only instrumentally, it may be drained when a shopping center is worth more. If it has intrinsic value, some losses are wrong whatever they earn. The <b>rights of nature</b> laws on the previous pages, and many Indigenous worldviews that see people as part of nature rather than its owners, rest on intrinsic value.</p>
      <p>In the figure the balance swings: which side weighs more is not a fact to measure, but depends on the value system of whoever does the weighing.</p>`,
    cam: { target: [ST.intrinsic, 2.6, 0], az: 0, el: 8, dist: 24 }, lit: 'intrinsic', look: {}, scene: 'intrinsic',
    fig: 'Instrumental and intrinsic value',
  },
  {
    kicker: 'HL.c · IB ESS HL', title: 'Ethical frameworks', sub: 'utilitarian, rights-based and virtue ethics',
    body: `
      <p class="lede">Ethics offers different ways to judge the same decision. The figure looks at one proposed dam through three.</p>
      <ul>
        <li><b>Utilitarian</b> (consequences): choose what gives the greatest total good. The dam gives ${k(Da.gainers)} people a gain of ${Da.gain} units each and costs ${k(Da.losers)} villagers ${Da.loss} each: a net ${k(Da.gainers * Da.gain)} − ${k(Da.losers * Da.loss)} = +${k(Da.net)}. Build it.</li>
        <li><b>Rights-based</b> (duties): some acts are wrong whatever the total. Flooding people’s homes without their consent violates their rights; the gain to others does not justify it. Not as planned.</li>
        <li><b>Virtue ethics</b> (character): ask what a just, caring and prudent person would do. Perhaps build it only with the villagers’ agreement, fair compensation and a smaller reservoir. It depends.</li>
      </ul>
      <p>Each has weaknesses. Utilitarianism can sacrifice a minority for the majority, and needs everything measured on one scale; rights can conflict (the right to water and power against the right to a home); virtue ethics gives less precise answers. Most real decisions draw on all three.</p>
      <p>The frameworks can be widened to include animals, species and ecosystems as beings whose welfare, rights or flourishing count.</p>`,
    cam: { target: [ST.frames, 2.4, 0.6], az: 8, el: 12, dist: 30 }, lit: 'rights', look: {}, scene: 'frames',
    fig: 'One dam, three lenses',
  },
  {
    kicker: 'HL.c · IB ESS HL', title: 'Environmental justice', sub: 'who bears the burden',
    body: `
      <p class="lede"><b>Environmental justice</b> is the fair sharing of environmental benefits and burdens, and fair involvement in the decisions that cause them, regardless of race, income or nationality.</p>
      <p>Burdens are rarely shared fairly. Waste sites, incinerators and polluting plants are more often built near poor and minority communities, as protests in Warren County, North Carolina (1982) made clear; Louisiana’s “Cancer Alley” of petrochemical plants is another example. Globally, e-waste and plastic waste are shipped to poorer countries.</p>
      <p><b>The figure</b> (schematic, after Oxfam, 2015). The richest tenth of the world’s people cause about ${M.RICH_TENTH}% of emissions from consumption; the poorest half, about ${M.POOR_HALF}%. Yet the poorest are most exposed to the harm: crop failure, floods, heat and rising seas, with the least money to adapt.</p>
      <p><b>Climate justice</b> follows: the principle of <b>common but differentiated responsibilities</b> in climate treaties; the 2022 agreement to create a fund for loss and damage in vulnerable countries; and the call for a just transition for workers in fossil-fuel industries.</p>`,
    cam: { target: [ST.justice, 2.2, 0], az: 0, el: 8, dist: 26 }, lit: 'richtenth', look: {}, scene: 'justice',
    fig: 'Who emits',
  },
  {
    kicker: 'HL.c · IB ESS HL', title: 'Intergenerational equity', sub: 'what we owe the future',
    body: `
      <p class="lede"><b>Intergenerational equity</b> is fairness between generations: people now should not leave those who come after a poorer planet. It is the heart of the Brundtland definition of sustainable development.</p>
      <p>Future people cannot vote, buy or protest. Their interests enter today’s decisions only through laws, institutions and the discount rate. Some countries have given them a voice: Wales’s Future Generations Commissioner (2015), and courts that have ruled that governments’ weak climate policies breach the rights of young people.</p>
      <p><b>The figure.</b> Damage of $${k(Fu.damage)} billion a century from now is worth, today:</p>
      <div class="eq">${tex(String.raw`\frac{${Fu.damage}}{1.014^{100}} = ${r0(Fu.atStern)} \qquad \frac{${Fu.damage}}{1.045^{100}} = ${f(Fu.atNord, 1)}\ \ (\$\text{billion})`)}</div>
      <p>At ${pct(Fu.stern)}, the rate the Stern Review (2006) used, it counts for $${r0(Fu.atStern)} billion; at ${pct(Fu.nordhaus)}, close to William Nordhaus’s market-based rate, only $${f(Fu.atNord, 1)} billion: twenty times less. One choice of number decides how much effort today’s people should make.</p>
      <p>The rate splits into two parts (the <b>Ramsey rule</b>): <i>r</i> = δ + η<i>g</i>. Future people will probably be richer (growth <i>g</i>), which is a fair reason to discount. But δ, <b>pure time preference</b>, values people less simply because they live later. Stern set δ at ${pct(R.delta)}, arguing that the date of a person’s birth does not make their life worth less; with η = ${R.eta} and growth of ${pct(R.g)}, <i>r</i> = ${pct(R.r)}.</p>`,
    cam: { target: [ST.future, 2.4, 0], az: 0, el: 8, dist: 30 }, lit: 'pvnow', look: {}, scene: 'future',
    fig: 'A century’s damage, discounted to today',
  },
];

export const PLATES = {
  // HL.a
  ods: { text: 'Worldwide use of ozone-destroying chemicals, as an index (1987 = 100), drawn schematically.', facts: s => { const y = M.yearAt(M.U(s, 'treaties')); return [['year', r0(y)], ['index', r0(M.odsIndex(y))]]; } },
  ...Object.fromEntries(M.TREATIES.map(t => [t.key, { text: `${t.name} (${t.year}): ${t.what}.`, facts: () => [['signed', `${t.year}`]] }])),
  tiers: { text: 'International, national and local law.', facts: () => [] },
  factory: { text: 'A factory deciding whether to obey the rules.', facts: () => [['gain from dumping', `$${k(D.gain)}`]] },
  ngo: { text: 'An NGO: it monitors, publishes, lobbies and sues, but cannot make law.', facts: () => [] },
  inspector: { text: 'Enforcement: inspections, sampling and fines.', facts: () => [['chance of being caught', `${D.p * 100}%`]] },
  deter: { text: 'Deterrence: the expected fine against the gain.', facts: s => { const F = M.fineAt(M.U(s, 'enforce')); return [['fine', `$${k(F)}`], ['expected fine', `$${k(D.p * F)}`], ['deters if fine above', `$${k(D.fmin)}`]]; } },
  // HL.b
  demand: { text: 'Demand: what buyers will pay for each extra unit.', facts: () => [['market', `Q = ${K.q}, P = $${K.p}`]] },
  mpc: { text: 'The firm’s private cost of each extra unit.', facts: () => [] },
  msc: { text: 'Social cost: private cost plus the damage done to others.', facts: () => [['damage a unit', `$${K.e}`], ['optimum', `Q = ${K.qs}, P = $${K.ps}`]] },
  dwl: { text: 'The welfare loss from overproduction.', facts: () => [['loss', `$${K.dwl} thousand`]] },
  ptax: { text: 'A Pigouvian tax, rising to the damage per unit.', facts: s => { const t = M.taxAt(M.U(s, 'extern')); return [['tax', `$${r0(t)}`], ['quantity', f(M.qWithTax(t), 1)]]; } },
  revenue: { text: 'The fleet’s total revenue from its catch.', facts: s => [['now', `$${r0(M.revenue(M.boatsAt(M.U(s, 'commons'))))} thousand`], ['maximum sustainable yield', `${Fi.msy} boats`]] },
  cost: { text: 'The fleet’s total cost.', facts: s => [['now', `$${r0(M.cost(M.boatsAt(M.U(s, 'commons'))))} thousand`]] },
  fleet: { text: 'The fleet under open access.', facts: s => { const E = M.boatsAt(M.U(s, 'commons')); return [['boats', r0(E)], ['profit', `$${r0(M.revenue(E) - M.cost(E))} thousand`]]; } },
  firmA: { text: 'Firm A: cheap to clean up.', facts: s => [['cut at this price', `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sa)} kt`]] },
  firmB: { text: 'Firm B: dearer to clean up.', facts: s => [['cut at this price', `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sb)} kt`]] },
  price: { text: 'The carbon price: a tax, or a permit price.', facts: s => { const p = M.priceAt(M.U(s, 'tax')); return [['price', `$${r0(p)} a tonne`], ['total cut', `${r0(p / Fm.sa + p / Fm.sb)} kt`]]; } },
  wetland: { text: 'A wetland and its services.', facts: () => [['total value', `$${M.TEV.total} million a year`]] },
  ...Object.fromEntries(M.TEV.map(t => [t.key, { text: `${t.name}: ${t.eg}.`, facts: () => [['value', `$${t.v} million a year`], ['method', t.how]] }])),
  benefits: { text: 'Each year’s benefit, in today’s money.', facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [['discount rate', pct(r)], ['year 30 benefit today', `$${r0(1000 * M.pv(C.b, r, 30))} thousand`]]; } },
  upfront: { text: 'The cost, paid now.', facts: () => [['cost', `$${C.cost} million`]] },
  pvsum: { text: 'The present value of all the benefits.', facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [['discount rate', pct(r)], ['NPV', `$${f(M.npv(r), 2)} million`]]; } },
  // HL.c
  balance: { text: 'Weighing kinds of value.', facts: () => [] },
  instrumental: { text: 'Instrumental value: useful to people.', facts: () => M.INSTR.map(([n]) => [n, 'a use']) },
  intrinsic: { text: 'Intrinsic value: valuable in itself.', facts: () => [] },
  dam: { text: 'The proposed dam.', facts: () => [['gainers', k(Da.gainers)], ['displaced', k(Da.losers)]] },
  ...Object.fromEntries(M.FRAMES.map(fr => [fr.key, { text: `${fr.name}: ${fr.q}`, facts: () => [['verdict', fr.verdict === true ? 'build it' : fr.verdict === false ? 'not as planned' : 'it depends']] }])),
  poorhalf: { text: 'The poorest half of the world’s people.', facts: () => [['share of emissions', `about ${M.POOR_HALF}%`]] },
  middle: { text: 'The middle four tenths.', facts: () => [['share of emissions', `about ${100 - M.POOR_HALF - M.RICH_TENTH}%`]] },
  richtenth: { text: 'The richest tenth.', facts: () => [['share of emissions', `about ${M.RICH_TENTH}%`]] },
  generations: { text: 'Five generations across a century.', facts: () => [] },
  damage: { text: 'Damage in a century, in its own year’s money.', facts: () => [['damage', `$${k(Fu.damage)} billion`]] },
  pvnow: { text: 'The damage’s present value.', facts: s => { const r = M.futRateAt(M.U(s, 'future')); return [['rate', pct(r)], ['worth today', `$${k(M.pv(Fu.damage, r, Fu.years))} billion`]]; } },
};
