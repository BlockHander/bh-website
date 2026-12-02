// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const n0 = M.N0, pc = v => `${Math.round(v * 100)}%`, f2 = v => v.toFixed(2);
const S = M.SCALE, D = M.DOCS, K = M.KV, G = M.G, C = M.COL, P = M.SP, W = M.WH, T = M.ETL, Cu = M.CUBE, Mi = M.MINE, Sh = M.SHARD, Cp = M.CAP;

export const PAGES = [
  {
    kicker: 'Chapter 12 · IB Computer Science HL', title: 'Beyond relational databases', sub: 'NoSQL, warehouses and distributed data',
    body: `
      <p class="lede">Relational tables suit most data. But a web service with a hundred million users, a social network, or ten years of sales to analyze can need data stored in other shapes, on many machines at once.</p>
      <p>The figure shows one customer stored four ways: as a value under a key, as a nested document, in columns grouped into families, and as a node in a graph. Each shape makes some questions fast and others slow.</p>
      <p>This chapter is for IB Computer Science A3.4 (HL): alternative databases, data warehouses and the analysis they support (OLAP, ETL, data mining), and distributed databases and their trade-offs. Every data set is hypothetical.</p>`,
    cam: { target: [ST.title, -0.3, 0], az: -8, el: 6, dist: 35 }, lit: 't1', look: {}, scene: 'title',
    fig: 'One customer, four shapes',
  },
  {
    kicker: 'A3.4 · IB Computer Science HL', title: 'The limits of relational databases', sub: 'scaling up and scaling out',
    body: `
      <p class="lede">A relational DBMS was designed to run on one server and keep every transaction ACID. At very large scale that design meets three limits.</p>
      <p><b>Scaling.</b> In the figure, demand doubles from ${n0(S.demand[0])} to ${n0(S.demand.at(-1))} requests per second. <b>Scaling up</b> (vertical scaling) buys a bigger server, but even the largest has a ceiling, here ${n0(S.big)}: at ${n0(S.demand.at(-1))} it turns away ${n0(S.dropped.at(-1))} a second. <b>Scaling out</b> (horizontal scaling) adds ordinary servers of ${n0(S.node)} each, ${S.out.join(', ')} of them as demand grows, with no ceiling but more machines to coordinate.</p>
      <p><b>Joins across machines.</b> Once tables are split over many servers, a join must gather rows over the network, and keeping ACID transactions across servers is slow.</p>
      <p><b>A fixed schema.</b> Every row of a table has the same fields; changing the structure of a huge table is a major operation. Data that varies from record to record, or arrives in new shapes, fits poorly.</p>
      <p><b>NoSQL</b> (“not only SQL”) databases relax some of these: flexible or no schema, data stored together so it needs no joins, and designs built to scale out. Most give up some consistency or query power to do it.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 6, dist: 29 }, lit: 'scaleout', look: {}, scene: 'scale',
    fig: 'One big server, or many',
  },
  {
    kicker: 'A3.4 · IB Computer Science HL', title: 'Document databases', sub: 'self-describing, nested records',
    body: `
      <p class="lede">A <b>document database</b> (such as MongoDB) stores each record as a <b>document</b>, usually JSON: fields and values, which can nest lists and further documents. Documents are grouped into collections, and two documents in one collection need not have the same fields.</p>
      ${code(D.json)}
      <p>Ana’s orders are <b>embedded</b> in her document, so reading a customer with all their orders is one lookup, not a join. In the figure, Ben has a phone and no email or orders; Cai has a <code>vip</code> field no one else has (${D.fields.join(', ')} top-level fields). The query <code>find({ "orders.items": "ink" })</code> reaches inside the nested lists and finds ${D.filter(d => d.orders.some(o => o.items.includes('ink'))).length} customers.</p>
      <p>In Python a document is a dictionary, <code>doc["orders"][0]["total"]</code> is ${D[0].orders[0].total}; in Java, a <code>Map&lt;String, Object&gt;</code> or a class per document type.</p>
      <p>Suits: product catalogs, content, user profiles, data whose shape varies. Costs: data duplicated across documents (a product’s name copied into every order), and queries that relate many documents are harder than SQL joins.</p>`,
    cam: { target: [ST.doc - 0.4, 0.0, 0], az: -8, el: 6, dist: 30 }, lit: 'nested', look: {}, scene: 'doc',
    fig: 'Documents with nested orders',
  },
  {
    kicker: 'A3.4 · IB Computer Science HL', title: 'Key–value stores', sub: 'one key, one value, found at once',
    body: `
      <p class="lede">A <b>key–value store</b> (such as Redis or DynamoDB) is the simplest NoSQL model: a huge dictionary. Each value is stored under a unique key, and the only operations are <code>PUT(key, value)</code>, <code>GET(key)</code> and <code>DELETE(key)</code>. The store does not look inside values.</p>
      <p>Lookup is fast because a <b>hash function</b> turns the key straight into a location. In the figure the hash is the sum of the key’s character codes, and the bucket is that sum mod ${K.buckets}:</p>
      <table class="data"><tr><th>key</th><th>hash</th><th>bucket</th></tr>${K.keys.map((k, i) => `<tr><td>${k}</td><td>${K.h[i]}</td><td>${K.b[i]}</td></tr>`).join('')}</table>
      <p>So <code>GET ${K.keys[3]}</code> goes straight to bucket ${K.b[3]}, without searching the others: on average a constant number of steps, however many keys there are. Two keys can land in one bucket (a <b>collision</b>, here ${K.keys.filter((_, i) => K.b[i] === 2).join(' and ')}), and the bucket then holds both.</p>
      <p>In Python this is a <code>dict</code> (<code>store["cart:17"] = ["pen", "ink"]</code>); in Java a <code>HashMap&lt;String, String&gt;</code>. Suits: sessions, caches, shopping carts, settings. Cannot: search by anything but the key (“every cart containing ink”).</p>`,
    cam: { target: [ST.kv - 0.6, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'hashfn', look: {}, scene: 'kv',
    fig: 'Keys hashed into buckets',
  },
  {
    kicker: 'A3.4 · IB Computer Science HL', title: 'Graph databases', sub: 'relationships as first-class data',
    body: `
      <p class="lede">A <b>graph database</b> (such as Neo4j) stores <b>nodes</b> (things, with properties) and <b>edges</b> (relationships, which can have properties too). Each node holds direct references to its neighbors, so following a relationship is a step, not a search.</p>
      <p>The figure finds Ana’s friends of friends, ${G.h1.length} people one hop away (${G.h1.join(', ')}) and then ${G.h2.length} two hops away (${G.h2.join(', ')}), by walking edges outward: a breadth-first search.</p>
      ${code(['def friends_of_friends(graph, start):', '    hop1 = set(graph[start])', '    hop2 = set()', '    for f in hop1:', '        hop2 |= set(graph[f])', '    return hop2 - hop1 - {start}'])}
      <p>In a relational database the same question joins a Friendships table to itself, once per hop; for “within six hops” over millions of people that is slow, while a graph traversal only touches the nodes it reaches.</p>
      <p>Suits: social networks, recommendations (“people who bought this…”), fraud rings, route planning, knowledge graphs. Costs: less suited to totals over all records, and harder to spread across servers, since edges cross between them.</p>`,
    cam: { target: [ST.graph + 0.2, 0.4, 0], az: -8, el: 6, dist: 27 }, lit: 'gedges', look: {}, scene: 'graph',
    fig: 'Friends of friends',
  },
  {
    kicker: 'A3.4 · IB Computer Science HL', title: 'Column-family stores', sub: 'storing data by column',
    body: `
      <p class="lede">A <b>column-family</b> (wide-column) database (such as Cassandra or HBase) groups columns into families stored together, and lets each row have its own set of columns, millions if needed. A related idea, <b>columnar storage</b>, keeps each column’s values together on disk instead of each row’s.</p>
      <p>The figure’s table has ${n0(C.rows)} rows of ${C.cols} columns, ${C.bytes} bytes each: ${C.mb(C.table)} MB. To compute <code>AVG(price)</code> a <b>row store</b> must read every row in full to reach the price inside it, all ${C.mb(C.table)} MB. A <b>column store</b> reads only the price column, ${C.mb(C.one)} MB, ${C.ratio} times less, and values of one type side by side also compress well.</p>
      <p>The cost runs the other way: writing or reading one whole record touches every column’s file. So row stores suit transactions (insert an order, read a customer) and column stores suit analysis (sum one field over millions of rows).</p>
      <p>Wide-column stores are built to scale out across many servers and take very high write rates: sensor readings, event logs, messaging.</p>`,
    cam: { target: [ST.column, 0.4, 0], az: -8, el: 6, dist: 25 }, lit: 'cread', look: {}, scene: 'column',
    fig: 'Rows read, or one column',
  },
  {
    kicker: 'A3.4 · IB Computer Science HL', title: 'Spatial, in-memory and cloud databases', sub: 'where and how the data lives',
    body: `
      <p class="lede">Some databases are defined less by their data model than by what they are built for.</p>
      <p>A <b>spatial database</b> (such as PostGIS) stores points, lines and areas, and answers questions about place: “what is within ${P.r} km of me?”, “which delivery zone contains this address?”. A <b>spatial index</b> avoids measuring the distance to everything. In the figure a grid index divides the map into ${P.grid * P.grid} cells; only the ${P.cells.length} cells the search circle overlaps can hold an answer, so ${P.checked} of the ${P.n} places are checked and ${P.hits} found. (Real systems use finer structures such as R-trees.)</p>
      <p>An <b>in-memory database</b> (such as Redis) keeps its data in RAM rather than on disk. Reading main memory is roughly a thousand times faster than reading even a solid-state drive, so it suits caches, leaderboards and real-time bidding. RAM is volatile and costly, so these systems also write logs or snapshots to disk to survive a power cut.</p>
      <p>A <b>cloud database</b> is run by a provider and rented as a service: no hardware to buy, capacity that grows on demand, backups and replication handled for you. In return: ongoing costs, reliance on the provider and the network, and data stored under another organization’s control, possibly in another country’s jurisdiction.</p>`,
    cam: { target: [ST.spatial + 0.6, 0.2, 0], az: -8, el: 6, dist: 27 }, lit: 'spindex', look: {}, scene: 'spatial',
    fig: 'A radius search on a grid index',
  },
  {
    kicker: 'A3.4 · IB Computer Science HL', title: 'Data warehouses', sub: 'history, gathered for analysis',
    body: `
      <p class="lede">The databases that run a business day to day are <b>operational</b> databases, built for <b>online transaction processing</b> (OLTP): many small reads and writes of current data. A <b>data warehouse</b> is a separate store built for analysis: few users, huge read-only queries over years of history.</p>
      <table class="data"><tr><th></th><th>operational database</th><th>data warehouse</th></tr>
        <tr><td>purpose</td><td>run the business now</td><td>analyze it over time</td></tr>
        <tr><td>data</td><td>current, updated in place</td><td>historical, appended</td></tr>
        <tr><td>queries</td><td>many, small, read and write</td><td>few, large, read only</td></tr>
        <tr><td>design</td><td>normalized</td><td>often denormalized for fast reading</td></tr></table>
      <p>A warehouse’s data is <b>subject-oriented</b> (organized around sales, customers, products), <b>integrated</b> (from many sources into one consistent format), <b>time-variant</b> (each record tied to a date, so trends can be traced) and <b>non-volatile</b> (loaded, then not changed).</p>
      <p>In the figure three systems load each night: ${W.src.map(([n, r]) => `${n.toLowerCase()} ${n0(r)}`).join(', ')} rows, ${n0(W.night)} a night. After ${W.nights} nights the warehouse holds ${n0(W.total)} rows, and the operational systems were never slowed by an analyst’s query.</p>`,
    cam: { target: [ST.warehouse - 0.8, -0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'whstore', look: {}, scene: 'warehouse',
    fig: 'Nightly loads into a warehouse',
  },
  {
    kicker: 'A3.4 · IB Computer Science HL', title: 'Extract, transform, load', sub: 'getting data into the warehouse',
    body: `
      <p class="lede"><b>ETL</b> is how data reaches a warehouse. <b>Extract</b> copies records from the source systems; <b>transform</b> cleans them and converts them into the warehouse’s one format; <b>load</b> writes them in.</p>
      <p>The figure’s ${T.src.length} records come from three systems that disagree:</p>
      <table class="data"><tr><th>source</th><th>date</th><th>amount</th><th>customer</th></tr>${T.src.map(r => `<tr><td>${r.from}</td><td>${r.date}</td><td>${r.amount || '(blank)'}</td><td>${r.email}</td></tr>`).join('')}</table>
      <p>The transform rules: the EU shop writes day/month, the US shop month/day, so both become ISO dates (<code>${T.out[0].date}</code>); euros become dollars at a hypothetical $${T.rate} per euro (€20.00 → $${f2(T.out[0].usd)}); emails are lower-cased so that “ANA@…” and “ana@…” are one customer; a record with no amount is rejected for checking, not guessed.</p>
      <p>${T.loaded.length} records are loaded, $${f2(T.total)} in all, from ${T.customers} customers; ${T.rejected} is rejected. Without the transform, the warehouse would count ${new Set(T.src.map(r => r.email)).size} customers and read 11/03 and 03/11 as different days.</p>
      <p>Some systems load first and transform inside the warehouse (ELT). Either way, the transform step is where data quality is won or lost.</p>`,
    cam: { target: [ST.etl + 1.0, 0.3, 0], az: -8, el: 6, dist: 35 }, lit: 'etlrows', look: {}, scene: 'etl',
    fig: 'Records cleaned on the way in',
  },
  {
    kicker: 'A3.4 · IB Computer Science HL', title: 'OLAP', sub: 'slicing and rolling up a data cube',
    body: `
      <p class="lede"><b>Online analytical processing</b> (OLAP) lets analysts explore warehouse data along several <b>dimensions</b> at once. The data is pictured as a <b>cube</b>: here sales by product (${Cu.prod.join(', ')}), region (${Cu.reg.join(', ')}) and quarter: ${Cu.cells} cells, ${Cu.total} units in all.</p>
      <ul><li><b>Slice</b>: fix one dimension. Q2 alone is a ${Cu.prod.length} × ${Cu.reg.length} table, ${Cu.sliceTotal} units:</li></ul>
      <table class="data"><tr><th>Q2</th>${Cu.reg.map(r => `<th>${r}</th>`).join('')}</tr>${Cu.prod.map((p, i) => `<tr><td>${p}</td>${Cu.sliceT[i].map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>
      <ul><li><b>Dice</b>: pick a sub-cube, such as pens and pads in the North in Q1–Q2.</li>
        <li><b>Roll up</b>: summarize a dimension away. Summing regions and quarters gives each product’s year: ${Cu.prod.map((p, i) => `${p} ${Cu.byProdYear[i]}`).join(', ')}. Summing to quarters: ${Cu.qtr.map((q, i) => `${q} ${Cu.byQtr[i]}`).join(', ')}.</li>
        <li><b>Drill down</b>: the reverse, from the year to quarters, or from a quarter to months.</li>
        <li><b>Pivot</b>: swap which dimensions are rows and columns.</li></ul>
      <p>OLAP answers questions people already know to ask. Data mining, next, looks for patterns no one asked about.</p>`,
    cam: { target: [ST.olap + 1.0, 0.4, 0], az: -26, el: 16, dist: 26 }, lit: 'cubeop', look: {}, scene: 'olap',
    fig: 'A sales cube, sliced and rolled up',
  },
  {
    kicker: 'A3.4 · IB Computer Science HL', title: 'Data mining', sub: 'finding patterns no one asked about',
    body: `
      <p class="lede"><b>Data mining</b> searches large data sets for useful patterns automatically. Its main tasks:</p>
      <ul><li><b>Classification</b>: assign records to known categories (fraudulent or not), learned from past examples.</li>
        <li><b>Clustering</b>: group similar records with no categories given (customer segments).</li>
        <li><b>Association rules</b>: items or events that occur together.</li>
        <li><b>Anomaly detection</b>: records unlike the rest (an unusual card transaction).</li>
        <li><b>Regression and forecasting</b>: predict a number, such as next month’s sales.</li></ul>
      <p>The figure mines ${Mi.n} baskets for the rule <b>${Mi.a} → ${Mi.b}</b>. Two measures judge it:</p>
      <p><b>Support</b> = baskets with both ÷ all baskets = ${Mi.both} ÷ ${Mi.n} = ${Mi.support}: how common the pattern is.<br><b>Confidence</b> = baskets with both ÷ baskets with ${Mi.a} = ${Mi.both} ÷ ${Mi.nA} = ${Mi.conf}: how often the rule holds when it applies.</p>
      <p>Butter is in ${Mi.nB} of ${Mi.n} baskets anyway, ${Mi.nB / Mi.n}, so the rule lifts its chance from ${Mi.nB / Mi.n} to ${Mi.conf} (a <b>lift</b> of ${Mi.lift}). A shop might shelve them together or offer one with the other. Mined patterns are correlations, not causes, and mining personal data raises the privacy questions of A4.4.</p>`,
    cam: { target: [ST.mining + 0.4, 0.0, 0], az: -8, el: 6, dist: 28 }, lit: 'rule', look: {}, scene: 'mining',
    fig: 'An association rule in baskets',
  },
  {
    kicker: 'A3.4 · IB Computer Science HL', title: 'Distributed databases', sub: 'one database on many machines',
    body: `
      <p class="lede">A <b>distributed database</b> stores one logical database across several servers, often in several places, and presents it to users as one.</p>
      <p><b>Partitioning</b> (sharding) splits the data: here row key mod ${Sh.nodes} picks a server, so each of ${Sh.nodes} servers holds ${Sh.per} of the ${Sh.rows} rows and handles a third of the work. <b>Replication</b> keeps copies: each shard is also copied to the next server, so every row is on ${Sh.rf} servers and each server holds ${Sh.held} rows. When server 2 fails, every row is still on a server that is up.</p>
      <p>Benefits: capacity and speed grow by adding servers; no single point of failure; data can sit near its users (lower latency) or in a required country. Costs: more complex to design and run; queries and transactions that span servers are slower; and keeping replicas in step is the hard problem of the next page.</p>
      <p>The same ideas run a relational database across servers; most NoSQL systems are designed around them from the start.</p>`,
    cam: { target: [ST.shard, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'replicas', look: {}, scene: 'shard',
    fig: 'Rows sharded and replicated',
  },
  {
    kicker: 'A3.4 · IB Computer Science HL', title: 'Consistency or availability?', sub: 'the CAP trade-off',
    body: `
      <p class="lede">Replicas copy each write to each other over the network. If the network <b>partitions</b>, so that replicas cannot reach each other, a write arriving at one cannot reach the rest, and the system must choose.</p>
      <p>The figure’s two replicas both hold x = ${Cp.x0}. The link fails, and a client writes x = ${Cp.x1} to A.</p>
      <ul><li><b>Consistency first (CP)</b>: A refuses the write (or B refuses reads) until the link returns. Every answer given is up to date, but some requests get no answer.</li>
        <li><b>Availability first (AP)</b>: A accepts the write, and B keeps answering reads with x = ${Cp.x0}, now stale. When the link returns, B catches up: <b>eventual consistency</b>.</li></ul>
      <p>The <b>CAP theorem</b> states this precisely: when a network partition occurs, a distributed system cannot guarantee both consistency (every read sees the latest write) and availability (every request gets a response). Partitions cannot be ruled out in a real network, so the choice is what to give up <i>during</i> one; when the network is healthy, a system can provide both.</p>
      <p>A bank balance should be CP: better to refuse than to let money be spent twice. A social-media like count can be AP: briefly stale is harmless. Many NoSQL systems choose availability and offer <b>BASE</b> (basically available, soft state, eventually consistent) instead of ACID.</p>`,
    cam: { target: [ST.cap, 0.6, 0], az: -8, el: 6, dist: 28 }, lit: 'link', look: {}, scene: 'cap',
    fig: 'A partition, two choices',
  },
];

export const PLATES = {
  t0: { text: 'A key–value store: a value found by its key, nothing else.', facts: () => [['lookup', 'by key only']] },
  t1: { text: 'A document store: a self-describing record that can nest lists and sub-documents.', facts: () => [['schema', 'flexible']] },
  t2: { text: 'A column-family store: columns grouped and stored together; rows may differ in their columns.', facts: () => [['strength', 'huge, sparse tables']] },
  t3: { text: 'A graph store: nodes and the edges between them.', facts: () => [['strength', 'following relationships']] },
  scaleup: { text: 'Vertical scaling: a more powerful server. Simple, but it has a ceiling.', facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['served', n0(S.up[k])], ['turned away', n0(S.dropped[k])]]; } },
  scaleout: { text: 'Horizontal scaling: more ordinary servers sharing the load.', facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['servers', S.out[k]], ['capacity', n0(S.out[k] * S.node)]]; } },
  docs: { text: 'A collection of documents. Each carries its own field names, so documents can differ.', facts: () => D.map((d, i) => [d._id, `${D.fields[i]} fields`]) },
  nested: { text: 'Ana’s orders live inside her document: one read returns the customer and every order.', facts: () => D[0].orders.map(o => [o.id, `$${o.total.toFixed(2)}`]) },
  buckets: { text: 'Storage slots. A key’s hash decides its bucket, so a lookup goes straight there.', facts: () => Array.from({ length: K.buckets }, (_, b) => [`bucket ${b}`, K.keys.filter((_, i) => K.b[i] === b).join(', ') || 'empty']) },
  hashfn: { text: 'The hash turns a key into a number; mod the bucket count, a location.', facts: s => { const i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return [['key', K.keys[i]], ['hash', K.h[i]], ['bucket', K.b[i]]]; } },
  kvpairs: { text: 'Each key stored with its value. The value is opaque: the store cannot search inside it.', facts: () => K.keys.slice(0, 3).map((k, i) => [k, K.vals[i]]) },
  gnodes: { text: 'People as nodes. Red: one hop from Ana; blue: two hops.', facts: () => [['1 hop', G.h1.join(', ')], ['2 hops', G.h2.join(', ')]] },
  gedges: { text: 'Each edge is stored as a direct link, so following it needs no search or join.', facts: () => [['edges', G.edges.length]] },
  cgrid: { text: 'Part of the table. Each block is one value.', facts: () => [['rows', n0(C.rows)], ['columns', C.cols], ['size', `${C.mb(C.table)} MB`]] },
  cread: { text: 'What the query reads from disk to compute AVG(price).', facts: s => { const h = M.colAt(M.U(s, 'column')).h; return [['layout', h ? 'by column' : 'by row'], ['read', `${h ? C.mb(C.one) : C.mb(C.table)} MB`]]; } },
  sppoints: { text: 'Places stored with their coordinates.', facts: () => [['places', P.n]] },
  spindex: { text: 'The grid index: the map in cells. Only cells the circle touches are searched.', facts: () => [['cells', P.grid * P.grid], ['searched', P.cells.length], ['places checked', `${P.checked} of ${P.n}`]] },
  spring: { text: 'The query: every place within the radius of the user.', facts: () => [['radius', `${P.r} km`], ['found', P.hits]] },
  whsrc: { text: 'Operational systems: they run the business and keep only current data.', facts: () => W.src.map(([n, r]) => [n, `${n0(r)} rows/day`]) },
  whstore: { text: 'The warehouse: each night’s data appended as a dated layer, never edited.', facts: s => { const a = M.whAt(M.U(s, 'warehouse')), n = Math.min(5, a.night + (a.w > 0.6 ? 1 : 0)); return [['nights loaded', n], ['rows', n0(n * W.night)]]; } },
  etlstage: { text: 'Extract copies from the sources; transform cleans and converts; load writes into the warehouse.', facts: () => [['sources', 3]] },
  etlrows: { text: 'The records, before and after the transform.', facts: () => [['loaded', T.loaded.length], ['rejected', T.rejected], ['total', `$${f2(T.total)}`]] },
  cube: { text: 'Sales as a cube: each small block is one product, region and quarter.', facts: () => [['cells', Cu.cells], ['total units', Cu.total]] },
  cubeop: { text: 'A slice fixes one dimension; a roll-up sums a dimension away.', facts: s => { const k = M.olapAt(M.U(s, 'olap')).k; return k === 1 ? [['slice', 'Q2'], ['total', Cu.sliceTotal]] : Cu.prod.map((p, i) => [p, Cu.byProdYear[i]]); } },
  baskets: { text: 'Shopping baskets: the transactions mined.', facts: () => [['baskets', Mi.n]] },
  rule: { text: `If a basket has ${Mi.a}, it tends to have ${Mi.b}.`, facts: () => [['support', Mi.support], ['confidence', Mi.conf], ['lift', Mi.lift]] },
  nodes: { text: 'Servers that together hold one database.', facts: () => [['servers', Sh.nodes], ['rows each', Sh.held]] },
  rows: { text: `Primary copies: row key mod ${Sh.nodes} picks the server.`, facts: () => [0, 1, 2].map(n => [`server ${n + 1}`, Sh.home.map((h, i) => h === n ? i + 1 : 0).filter(Boolean).join(', ')]) },
  replicas: { text: 'Copies on the next server, so one failure loses nothing.', facts: () => [['copies per row', Sh.rf]] },
  replicaA: { text: 'The replica that receives the write.', facts: s => [['x', M.capAt(M.U(s, 'cap')).a]] },
  replicaB: { text: 'The replica that serves a read.', facts: s => [['x', M.capAt(M.U(s, 'cap')).b]] },
  link: { text: 'Replicas copy each write to each other over this link. A partition cuts it.', facts: s => [['link', M.capAt(M.U(s, 'cap')).cut > 0.5 ? 'cut' : 'up'], ['choice', M.capAt(M.U(s, 'cap')).h ? 'availability' : 'consistency']] },
  write: { text: `A client sets x = ${Cp.x1} at replica A; another reads x at B.`, facts: () => [['write', `x = ${Cp.x1}`]] },
};
