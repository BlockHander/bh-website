// Marketing (AP Business with Personal Finance, Unit 2): every number, list and name the pages, plates, readouts and figure
// use, and each scene's clock. The businesses and their data are hypothetical, made up to teach with, and the pages say so;
// the one real case (New Coke, 1985) is stated only as far as it is well documented. The lists (sources of customer data,
// influences, Cialdini's principles, research methods, the six stages, the promotional mix) follow the CED's own wording.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// every scene runs 24 s (so every loop closes on it); a run cut into n equal turns
export const RUN = 24;
export const runU = c => frac(c / RUN);
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };
// with reduced motion every scene holds this moment: each turn part-way through, the data drawn
export const STILL = 9.6;
export const clk = s => (s.reduced ? STILL : s.c);
export const usd = v => `${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US')}`;
export const pct = (v, n = 1) => `${(100 * v).toFixed(n)}%`;

// ---------- the opener: the marketing mix around one target customer ----------
export const MIX = [
  { k: 'product', topic: '2.4', what: 'what is sold: its features, quality and brand' },
  { k: 'price', topic: '2.5', what: 'what customers pay, and the strategy behind it' },
  { k: 'place', topic: '2.6', what: 'where and how customers can get it' },
  { k: 'promotion', topic: '2.7', what: 'how the business tells customers about it' },
];
export const mixNow = c => turn(c, MIX.length);

// ---------- 2.1 customer data: where it comes from, what it describes, and the risk of holding it ----------
export const SOURCES = [
  { k: 'subscriber lists', kind: 'digital' }, { k: 'online accounts', kind: 'digital' }, { k: 'click-tracking software', kind: 'digital' },
  { k: 'tracking apps', kind: 'digital' }, { k: 'social media monitoring', kind: 'digital' }, { k: 'surveys', kind: 'traditional' },
  { k: 'interviews', kind: 'traditional' }, { k: 'data bought from other businesses', kind: 'bought' },
];
export const DEMO = ['age', 'sex', 'race', 'ethnicity', 'income', 'location'];
export const PSYCHO = ['interests', 'activities', 'values', 'lifestyles'];
export const SENSITIVE = ['online searches', 'purchases', 'credit card numbers', 'social media posts', 'geographic location'];
// the run: records flow in until BREACH, then some leak out of an unsecured store
export const BREACH = [0.62, 0.9];
export const dataNow = c => { const u = runU(c); return { u, src: SOURCES[Math.floor(clamp(u / BREACH[0], 0, 0.999) * SOURCES.length)], leak: smooth(BREACH[0], BREACH[1], u) * (1 - smooth(0.93, 0.99, u)) }; };

// ---------- 2.1 segmentation: a hypothetical bike shop's 24 surveyed shoppers, sorted on two characteristics ----------
// age is demographic, why they ride is psychographic; the shop targets the young commuters
export const SEG_AGE = ['under 30', '30 and over'], SEG_RIDE = ['ride to commute', 'ride for sport'];
export const SEGS = [
  { age: 0, ride: 0, n: 8 }, { age: 0, ride: 1, n: 4 },
  { age: 1, ride: 0, n: 5 }, { age: 1, ride: 1, n: 7 },
];
export const SEG_N = SEGS.reduce((a, s) => a + s.n, 0);                     // 24
export const TARGET = 0;                                                   // under 30, commuters: 8 of 24
export const PROFILE = { name: 'Maya', age: 24, lines: ['rents a flat downtown; no car', 'rides 4 miles to work, all year', 'worries about theft and flat tires', 'compares prices on her phone'] };
export const segNow = c => { const u = runU(c); return { u, sort: smooth(0.08, 0.38, u) * (1 - smooth(0.9, 0.99, u)), pick: smooth(0.45, 0.6, u) * (1 - smooth(0.86, 0.95, u)) }; };

// ---------- 2.1 relationships: a hypothetical coffee roaster's customer acquisition cost and lifetime value ----------
export const ACQ = { ads: 6000, marketing: 2500, sales: 1500, customers: 400, referred: 100 };
export const ACQ_COST = ACQ.ads + ACQ.marketing + ACQ.sales;               // $10,000
export const CAC = ACQ_COST / ACQ.customers;                               // $25
export const CAC_REF = ACQ_COST / (ACQ.customers + ACQ.referred);          // $20: referred customers cost nothing extra
// a bag a month at $8: $96 a year; a loyal customer stays 4 years, a one-time customer 1
export const LTV = { bag: 8, perYear: 12, loyal: 4, once: 1 };
export const YEAR_SPEND = LTV.bag * LTV.perYear;                           // $96
export const LTV_LOYAL = YEAR_SPEND * LTV.loyal, LTV_ONCE = YEAR_SPEND * LTV.once;   // $384, $96
export const spendAt = (t, years) => YEAR_SPEND * Math.min(Math.max(t, 0), years);   // cumulative, spent evenly through the year
export const ltvT = c => 5 * smooth(0.04, 0.78, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));   // years 0 → 5 and back

// ---------- 2.2 buying decisions: the rational process, the habit, and four kinds of influence ----------
export const RATIONAL = ['recognize a need', 'gather information', 'evaluate the alternatives', 'decide and buy'];
export const RIVAL_BY = ['price', 'differentiated features', 'availability', 'advertising'];
export const INFLUENCES = [
  { k: 'personal', eg: 'age, sex, education, income, budget, occupation, lifestyle', how: 'what the buyer needs, wants and can afford' },
  { k: 'psychological', eg: 'values and beliefs, perceptions, learning, motivations', how: 'attitudes toward a product and willingness to buy' },
  { k: 'social and cultural', eg: 'peers, family, social status, cultural norms, media', how: 'what is acceptable, desirable or appropriate to buy' },
  { k: 'situational', eg: 'store design (noise, lighting, organization), timing, availability', how: 'temporary conditions that encourage or discourage buying' },
];
export const decideNow = c => { const u = runU(c); return { u, half: u < 0.5 ? 0 : 1, v: frac(u * 2), inf: turn(c, INFLUENCES.length) }; };

// ---------- 2.2 a purchasing pattern: one hypothetical household's 12 weeks of buying one product ----------
// weeks 1–4 a pack a week at a store; a delivery app (technology): 2 packs every other week online; a new law restricts
// the product: a substitute, a pack a week. The same 8 packs a stretch, at a different time, frequency and quantity.
export const ROWS = ['the product, in a store', 'the product, online', 'a substitute'];
export const BUYS = [[1, 0, 1], [2, 0, 1], [3, 0, 1], [4, 0, 1], [6, 1, 2], [8, 1, 2], [9, 2, 1], [10, 2, 1], [11, 2, 1], [12, 2, 1]];   // [week, row, packs]
export const EVENTS = [[4.5, 'a delivery app makes ordering online easy', 'technology', 'a delivery app'], [8.5, 'a new law restricts where the product can be sold', 'legal', 'a new law']];
export const WEEKS = 12;
export const weekAt = c => 0.5 + (WEEKS + 0.2) * smooth(0.03, 0.85, runU(c)) * (1 - smooth(0.92, 0.99, runU(c)));
export const stretch = w => w < EVENTS[0][0] ? 0 : w < EVENTS[1][0] ? 1 : 2;

// ---------- 2.2 Cialdini's principles of influence (CED 2.2.C), each with a marketer's tactic ----------
export const CIALDINI = [
  { k: 'scarcity', rule: 'the rarer an item seems, the more people want it', tactic: '“Limited-time offer” or “only one left at this price”' },
  { k: 'authority', rule: 'people tend to follow authority figures', tactic: 'a doctor endorses the product; the provider’s credentials are shown' },
  { k: 'consensus', rule: 'people tend to follow social-group norms', tactic: 'star ratings and reviews show that most buyers like it' },
  { k: 'liking', rule: 'people are swayed by those they like or relate to', tactic: 'ads feature people who look and act like the target customer' },
  { k: 'reciprocity', rule: 'people feel obliged to return a favor', tactic: 'a free sample, a free trial or a gift' },
  { k: 'consistency', rule: 'people repeat behavior that fits their self-image', tactic: '“what health-conscious shoppers buy”' },
  { k: 'unity', rule: 'people are swayed by a group they belong to', tactic: 'an exclusive online community; customers cocreate products' },
];
export const cialNow = c => turn(c, CIALDINI.length);

// ---------- 2.3 why research: quantitative and qualitative data; desirable, feasible, viable ----------
export const DFV = [
  { k: 'desirable', test: 'creates value for customers: problem-solution fit' },
  { k: 'feasible', test: 'the business can make and provide it with the resources, technology, expertise and time it has' },
  { k: 'viable', test: 'it can be profitable in the market' },
];
// a hypothetical bottle maker's survey: one quantitative finding and one qualitative answer
export const QUANT = { share: 0.62, quote: 'it slides around in my bag and leaks.' };
export const dfvNow = c => turn(c, DFV.length + 1);   // each circle in turn, then the overlap

// ---------- 2.3 testing a hypothesis: the methods, and a hypothetical A/B test of a store's checkout page ----------
// across: what the data are about (opinions → behavior); deep: how many people (few, in depth → many)
export const METHODS = [
  { k: 'surveys', x: 0, z: 1, data: 'quantitative opinions from many people' },
  { k: 'focus groups', x: 0, z: 0, data: 'qualitative, in-depth opinions from a few, with follow-up' },
  { k: 'interviews', x: 0.35, z: 0, data: 'qualitative, one-on-one, with follow-up questions' },
  { k: 'experiments', x: 1, z: 0.5, data: 'behavior in a controlled setting' },
  { k: 'observations', x: 0.7, z: 0, data: 'behavior in a natural setting' },
  { k: 'A/B tests', x: 1, z: 1, data: 'real responses to two viable alternatives' },
];
export const methNow = c => turn(c, METHODS.length);
export const AB = { visitors: 2000, A: 84, B: 118, a: 'leads with “10% off”', b: 'leads with “free shipping”' };
export const AB_RATE = { A: AB.A / AB.visitors, B: AB.B / AB.visitors };      // 4.2%, 5.9%
export const abG = c => smooth(0.05, 0.6, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));

// ---------- 2.3 skewed data: a hypothetical town of 60 customers in three segments, and two samples of 10 ----------
export const POP = [{ k: 'students', n: 30 }, { k: 'working adults', n: 18 }, { k: 'retirees', n: 12 }];
export const POP_N = POP.reduce((a, p) => a + p.n, 0);                        // 60
export const SAMPLE = 10;
export const SKEWED = [9, 1, 0];                                               // surveyed at a campus café
export const FAIR = POP.map(p => SAMPLE * p.n / POP_N);                        // 5, 3, 2: in proportion
export const LEADING = { bad: 'Don’t you agree our new flavor is delicious?', good: 'How would you rate the taste of our new flavor, from 1 to 5?' };
export const sampNow = c => { const u = runU(c); return { u, half: u < 0.5 ? 0 : 1, g: smooth(0.1, 0.35, frac(u * 2)) * (1 - smooth(0.85, 0.98, frac(u * 2))) }; };
// New Coke (Coca-Cola's own history and contemporary press): the formula changed in April 1985 after blind taste tests
// favored a sweeter cola; after a public backlash the original returned as Coca-Cola Classic in July 1985
export const NEWCOKE = { year: 1985 };   // the original came back as Coca-Cola Classic in July 1985 (written into the page text, so it translates)

// ---------- 2.3 data visualizations: one hypothetical juice market, four ways ----------
export const RIVALS = [['Citrus Co.', 420], ['Pressed (ours)', 330], ['Green Cup', 270], ['Daily Juice', 180]];   // revenue, $ thousand, last year
export const RIVAL_TOT = RIVALS.reduce((a, r) => a + r[1], 0);                 // 1,200
export const SHARE = RIVALS.map(([k, v]) => [k, v / RIVAL_TOT]);              // 35%, 27.5%, 22.5%, 15%
export const YEARS = [2022, 2023, 2024, 2025];
export const LINES = [['juice', [150, 160, 170, 180]], ['smoothies', [40, 70, 90, 110]], ['snacks', [20, 30, 30, 40]]];   // our sales, $ thousand
export const LINE_TOT = YEARS.map((_, i) => LINES.reduce((a, [, v]) => a + v[i], 0));   // 210, 260, 290, 330
export const CUSTOMERS = [1800, 2600, 3300, 4100];
export const VIZ = [
  { k: 'bar chart', shows: 'comparisons between individual data points', what: 'last year’s revenue of the four juice businesses' },
  { k: 'stacked bar chart', shows: 'comparisons between data and its subcategories', what: 'our sales each year, split by product line' },
  { k: 'line graph', shows: 'trends over time', what: 'our customers each year' },
  { k: 'pie chart', shows: 'part-to-whole relationships', what: 'each business’s market share, by revenue' },
];
export const vizNow = c => turn(c, VIZ.length);

// ---------- 2.4 product development: the six stages ----------
export const STAGES = [
  { k: 'ideation', focus: 'generate ideas: market research, R&D, brainstorming' },
  { k: 'validation', focus: 'test the idea with customers: an MVP, for product-market fit' },
  { k: 'design', focus: 'source materials, prototype, estimate costs; feedback on features' },
  { k: 'messaging', focus: 'the value proposition and the product’s positioning' },
  { k: 'production', focus: 'build it; set the process and supply chain; match demand' },
  { k: 'launch', focus: 'take orders, distribute, market to the target segment' },
];
export const devNow = c => turn(c, STAGES.length);

// ---------- 2.4 branding, and the product life cycle (a hypothetical product's sales, thousand units a year) ----------
export const BRAND = { brand: 4.49, generic: 2.99 };
export const SAVE = +(BRAND.brand - BRAND.generic).toFixed(2);                 // $1.50
export const PLC = { years: 10, top: 100 };
const rise = t => 1 / (1 + Math.exp(-(t - 3) / 0.6));
export const sales = t => PLC.top * rise(t) * (1 - 0.75 * smooth(6.5, 10, t)) - PLC.top * rise(0);   // starts at 0
export const PHASES = [
  { k: 'introduction', from: 0, to: 2, sales: 'low', focus: 'raise brand awareness to create first demand' },
  { k: 'growth', from: 2, to: 4.4, sales: 'growing fast', focus: 'differentiate from new rivals, improve quality, promote and advertise' },
  { k: 'maturity', from: 4.4, to: 7, sales: 'flat', focus: 'keep market share: brand loyalty, differentiation, lower prices, innovation' },
  { k: 'decline', from: 7, to: 10, sales: 'falling', focus: 'cut costs or redesign; perhaps discontinue' },
];
export const plcT = c => PLC.years * smooth(0.03, 0.85, runU(c)) * (1 - smooth(0.92, 0.99, runU(c)));
export const phaseAt = t => PHASES.find(p => t < p.to) || PHASES.at(-1);

// ---------- 2.5 pricing strategies: one hypothetical water bottle, $12 a unit to make and deliver ----------
export const UNIT = 12;
export const MARKUP = 0.5, RIVAL = 20, VALUE = 28, PEN = { now: 10, later: 20 };
export const STRATS = [
  { k: 'cost-based', price: UNIT * (1 + MARKUP), why: `per-unit cost plus the profit wanted (here ${MARKUP * 100}%)` },
  { k: 'competitive', price: RIVAL, why: 'match the rivals’ price' },
  { k: 'value-based', price: VALUE, why: 'what customers think it is worth' },
  { k: 'penetration', price: PEN.now, why: `low to win share fast; raised to ${usd(PEN.later)} later` },
];
export const priceNow = c => turn(c, STRATS.length);

// ---------- 2.5 pricing power: the same 10% price rise to two hypothetical sellers' customers ----------
export const POW = { P0: 20, P1: 22, Q0: 1000, elastic: 750, inelastic: 960 };
export const REV = { before: POW.P0 * POW.Q0, elastic: POW.P1 * POW.elastic, inelastic: POW.P1 * POW.inelastic };   // 20,000, 16,500, 21,120
export const powG = c => smooth(0.12, 0.42, runU(c)) * (1 - smooth(0.86, 0.97, runU(c)));
export const LAWS = [
  { k: 'collusion', what: 'agreeing with competitors on a price', when: 'illegal in many countries, including the U.S.' },
  { k: 'price gouging', what: 'raising the price of a product in high demand because of a crisis', when: 'illegal in many U.S. states and countries' },
  { k: 'price discrimination', what: 'charging different segments different prices for the same product', when: 'illegal on the basis of race, nationality, sex or another protected status' },
];

// ---------- 2.6 channels: a hypothetical maker of a $30 backpack, direct or through a wholesaler and retailers ----------
export const MAKE = 8;                                                          // cost to make one
export const CHAIN = [['maker', 14], ['wholesaler', 18], ['retailer', 30]];     // the price each sells at
export const DIRECT = { price: 30, cost: 9, units: 2000 };                      // own website: shipping, payments, service
export const INDIRECT = { units: 9000 };
export const DIRECT_KEEP = DIRECT.price - DIRECT.cost;                          // $21 a unit
export const DIRECT_PROFIT = (DIRECT_KEEP - MAKE) * DIRECT.units;               // $26,000
export const INDIRECT_PROFIT = (CHAIN[0][1] - MAKE) * INDIRECT.units;           // $54,000
export const placeNow = c => runU(c);

// ---------- 2.7 the promotional mix, and digital marketing ----------
export const TOOLS = [
  { k: 'media advertising', eg: 'TV, radio, newspapers, billboards', when: 'one message to many people at once' },
  { k: 'personal selling', eg: 'a sales pitch, a demonstration', when: 'detail and a demonstration for one customer' },
  { k: 'sales promotion', eg: 'discounts and coupons', when: 'faster decisions; clearing unsold inventory' },
  { k: 'direct marketing', eg: 'flyers and brochures', when: 'a targeted message to many potential customers' },
  { k: 'public relations', eg: 'press releases, media interviews', when: 'a favorable public image, not a particular sale' },
];
export const toolNow = c => turn(c, TOOLS.length);
// a hypothetical email campaign: what the business learns back from each stage
export const EMAIL = { sent: 5000, opened: 1100, clicked: 150, bought: 30 };
export const DIGITAL = ['websites', 'email', 'social media', 'mobile apps'];
