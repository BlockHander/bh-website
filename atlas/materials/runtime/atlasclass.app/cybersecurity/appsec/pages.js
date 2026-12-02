// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, query result, path, permission string, digest and log line comes from model.js. Every
// person, organization, file, address and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const rowsN = n => (n === 1 ? '1 row' : `${n} rows`);
const Q_OK = M.query(M.SQL_OK), Q_BAD = M.query(M.SQL_BAD);
const own = M.reach(false).filter(Boolean).length;
const hours = `${M.clock(M.HOURS[0])}–${M.clock(M.HOURS[1])}`;
const reqRow = ([p, o], j) => [M.clock(M.REQ_HOUR(j)), M.PEOPLE[p][0], M.PEOPLE[p][1], M.OBJECTS[o][0], M.REQ_OUT[j] ? `denied by the ${M.REQ_OUT[j]}` : 'allowed'];
const blpRow = ([op, o]) => [`${op} ${M.LEVELS[o]}`, M.blp(op, M.SUBJ, o) ? 'allowed' : op === 'read' ? 'refused: no read up' : 'refused: no write down'];
const numRows = M.NUM_SEQ.map(s => [c(`chmod ${s} test`), c(M.rwx(M.fromOctal(s))), ['owner', 'group', 'other'].map((w, i) => `${w} ${M.rwx(M.fromOctal(s)).slice(3 * i, 3 * i + 3)}`).join(', ')]);
const symRows = M.SYM_SEQ.map((cmd, i) => [c(`chmod ${cmd} ${M.PFILE.name}`), c(M.rwx(i ? M.SYM_MODES[i - 1] : M.SYM_START)), c(M.rwx(M.SYM_MODES[i])), M.octal(M.SYM_MODES[i])]);
const keyRows = [1, 2, 3, 8].map(n => [n, n0(M.keyspace(n)), n0(M.avgGuess(n))]);
const flagged = M.LOG.map((r, i) => [i + 1, M.LOG_TAGS[i]]).filter(r => r[1]);

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Securing applications and data', sub: 'attacks on data, access control, cryptography and detection',
    body: `
      <p class="lede">A login form asks for a name. If the application pastes whatever is typed straight into a database query, what is typed can <b>become part of the query</b>.</p>
      <p>In the figure (a hypothetical app and ${M.USERS.length}-row users table), typing “${esc(M.SQL_OK)}” builds the query</p>
      ${pre([Q_OK], { b: [0] })}
      <p>and returns ${rowsN(M.SQL_ROWS_OK.length)}. Typing ${c(M.SQL_BAD)} builds</p>
      ${pre([Q_BAD], { r: [0] })}
      <p>The quote closes the name early, ${c("OR '1'='1'")} is true for every row, and the ${c(';--')} ends the statement and turns the rest into a comment. The database returns all ${M.SQL_ROWS_BAD.length} rows.</p>
      <p>This chapter is Unit 5 of AP Cybersecurity, <b>Securing Applications and Data</b> (about 30 class periods): how adversaries attack applications and data (5.1), managerial and access controls (5.2), protecting stored data with symmetric cryptography (5.3), asymmetric cryptography (5.4), protecting applications (5.5), and detecting attacks on data and applications in logs (5.6).</p>
      <p>The exam is weighted by skill, not by unit: Analyze Risk, Mitigate Risk and Detect Attacks, 25–40% each. Its free-response question ends by asking for an application attack found in a web server log, with the lines that show it.</p>`,
    cam: { target: [ST.sqli - 0.6, 2.6, 0], az: -4, el: 12, dist: 50 }, lit: 'query', look: {}, scene: 'sqli',
    fig: 'One input field, two queries',
  },
  {
    kicker: '5.1', title: 'Files, accounts and weak access', sub: 'what an adversary can reach',
    body: `
      <p class="lede">Stealing, modifying or denying access to data is often an adversary’s end goal. Three weaknesses hand it over.</p>
      <p><b>Unencrypted files.</b> An adversary can read any unencrypted file if they have access to the device or drive storing it.</p>
      <p><b>Users with administrative privileges.</b> Computers have standard users and administrative users. Administrative users can control system settings and can typically access any file or application. If a regular user is given administrative privileges and an adversary compromises that user’s account, the adversary has elevated privileges on the system.</p>
      <p>The figure (hypothetical) shows one account, sam, compromised twice. As a standard user it reaches sam’s own ${own} files. As an administrator the same stolen account reaches all ${M.FILES.length}, including HR’s salaries and the system settings.</p>
      <p><b>Weak access control settings.</b> When access controls are weakly configured, many users can view, and sometimes edit, files they have no need for. Adversaries take advantage of this to steal or destroy files or disrupt an application.</p>`,
    cam: { target: [ST.files + 0.4, 1.2, 0], az: -4, el: 16, dist: 54 }, lit: 'acct', look: {}, scene: 'files',
    fig: 'A standard account and an administrative one',
  },
  {
    kicker: '5.1', title: 'Input, validation and SQL injection', sub: 'when typed characters change a program',
    body: `
      <p class="lede">Applications are programs that run instructions on computers: they are <b>executable data</b>. Some run locally on a user’s computer; others, like web applications, run on a server and are reached over a network.</p>
      <p>Many applications take input through open-ended fields where users can type any characters. Developers should check that input matches what is expected (a number when asked for a number of items) and reject anything outside the expected parameters. Verifying input before processing it is <b>data validation</b>. Applications that skip it are open to <b>injection-type attacks</b>: unexpected character strings typed into a field to alter the program’s behavior.</p>
      <p><b>Structured query language (SQL)</b> requests information from databases and makes changes to them. An application that builds its queries from unvalidated or unsanitized input is vulnerable to <b>SQL injection</b>: SQL commands and control characters placed in an input field.</p>
      <p>The result can be a breach of <b>confidentiality</b>, the application returning more than it should (the figure’s ${M.SQL_ROWS_BAD.length} rows where ${M.SQL_ROWS_OK.length} was meant), or of <b>integrity</b>, data in the database modified or deleted.</p>
      <p>The tell-tale signs, in the field or in a log, are quotes, a condition that is always true like ${c('OR 1=1')}, a double dash ${c('--')}, and SQL control words such as WHERE, FROM and IN.</p>`,
    cam: { target: [ST.sqli + 2.2, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'users', look: {}, scene: 'sqli',
    fig: 'Every row returned',
  },
  {
    kicker: '5.1', title: 'Cross site scripting', sub: 'a script that runs in someone else’s browser',
    body: `
      <p class="lede">Websites are written in HTML, and many use JavaScript for dynamic content. JavaScript runs <b>in the visitor’s browser</b>, where it can reach sensitive data stored there: usernames, passwords, cryptographic keys.</p>
      <p>A <b>cross site scripting (XSS)</b> attack injects malicious code into a website, and a user’s browser then runs it. The figure (hypothetical site and visitors) shows both kinds, with the harmless stand-in ${c(M.XSS.script)}:</p>
      <p><b>Reflected (Type I).</b> The code is embedded in a link. The visitor clicks it, the site echoes the code back in its page, and that one visitor’s browser runs it: ${M.XSS_VICTIMS.reflected} victim per click.</p>
      <p><b>Stored (Type II).</b> The code is inserted onto the site itself, through a comment field, forum post or visitor log. Every user who visits the page runs it: all ${M.XSS_VICTIMS.stored} visitors in the figure.</p>
      <p>Either way the site failed to validate what it accepted. In input or in logs, the indicator is a suspicious tag, above all ${c('<script>…</script>')}.</p>`,
    cam: { target: [ST.xss - 1.0, 2.0, 0], az: -6, el: 22, dist: 50 }, lit: 'visitors', look: {}, scene: 'xss',
    fig: 'Reflected by a link, stored in a comment',
  },
  {
    kicker: '5.1', title: 'Buffer overflow', sub: 'more input than the memory set aside for it',
    body: `
      <p class="lede">When an application takes input, it writes it to a <b>buffer</b>: a designated section of memory with a fixed size.</p>
      <p>In the figure the buffer holds ${M.BUF.size} bytes. “${M.BUF.ok}” (${M.BUF.ok.length} bytes) fits. A ${M.BUF.bad.length}-byte input does not: the last ${M.BUF.over} bytes <b>overflow into adjacent memory</b> and overwrite whatever the program kept there.</p>
      <p>A <b>buffer overflow attack</b> deliberately feeds more data into memory than was allotted. It can crash the system, or make it execute code outside the scope of the program’s security policy, letting the adversary access, modify or delete files.</p>
      <p>The defense is to check the length of input before writing it (a bounds check): ${M.BUF.bad.length} &gt; ${M.BUF.size}, so the input is rejected.</p>
      <p>For web applications, an attempted overflow shows up as an abnormally long field: the URL, a cookie, the query string, or the whole request. In the figure’s log on the last page, one request carries a ${n0(M.LONG)}-byte username.</p>`,
    cam: { target: [ST.buf + 0.6, 1.4, 0], az: -4, el: 12, dist: 42 }, lit: 'adjacent', look: {}, scene: 'buf',
    fig: 'Twelve bytes into eight',
  },
  {
    kicker: '5.1', title: 'Directory traversal', sub: 'a path that climbs out of the web folder',
    body: `
      <p class="lede">The files that run a web application are stored in directories on a server. A browser asks for one with an HTTP <b>GET request</b>, which accesses a file somewhere in the server’s file system.</p>
      <p>The CED’s example: a server keeps a site’s images in ${c(M.BASE + '/')}. An adversary changes the request for an image to ${c(M.REQ_BAD)}.</p>
      ${pre([M.GET(M.REQ_OK), M.GET(M.REQ_BAD)], { b: [0], r: [1] })}
      <p>Each ${c('..')} moves one directory up. From ${c(M.BASE)}, ${M.UPS} of them climb ${M.WALK_BAD.slice(1, M.UPS + 1).map(c).join(' → ')}, the root; from there the path goes down to ${c(M.WALK_BAD.at(-1))}, the file that lists every authorized username on the device.</p>
      <p>In a <b>directory traversal attack</b>, adversaries modify URLs and GET requests to reach sensitive data on the server’s file system. The indicator in a server log is a path with sequences of ${c('../')}. The defense is validation: work out where the path really ends (${c(M.WALK_BAD.at(-1))}) and refuse anything outside the web root, and run the web server with as little access as it needs.</p>`,
    cam: { target: [ST.trav - 0.6, 4.0, 0], az: -4, el: 6, dist: 42 }, lit: 'req', look: {}, scene: 'trav',
    fig: 'Up three directories, down to passwd',
  },
  {
    kicker: '5.1', title: 'Risk to data', sub: 'confidentiality, integrity, availability',
    body: `
      <p class="lede">Data security risks can compromise each part of the CIA triad.</p>
      <p><b>Confidentiality</b>, when unauthorized people can access sensitive data; <b>integrity</b>, when data can be manipulated or altered from its intended state; <b>availability</b>, when data can be destroyed or encrypted so others can’t access it. The figure’s three hypothetical files suffer one each.</p>
      <p>How high the risk is depends on how sensitive the data are and how likely the exploit is. The CED’s examples:</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(r => [r[0], r[1], r[2]]))}
      <p>High risks often involve highly sensitive data, such as data governed by laws or regulations, exposed through a highly likely exploit. Moderate risks involve sensitive data without strong enough encryption or strict enough access controls. Low risks involve less sensitive information with short keys or loose access controls.</p>`,
    cam: { target: [ST.cia, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'integ', look: {}, scene: 'cia',
    fig: 'Read, altered, locked away',
  },
  {
    kicker: '5.2', title: 'Data at rest, in transit, in use', sub: 'the state of data sets its protection',
    body: `
      <p class="lede">Organizations apply security controls based on the types of data they collect, store, process and transmit, and on the <b>state</b> the data are in.</p>
      <p><b>Data at rest</b> are stored on a drive. Protect the physical drive from destruction or theft; encrypt the data so a thief can’t immediately read them.</p>
      <p><b>Data in transit</b> are being sent from one device to another. Over physical media such as cables, protect the media; encrypt the data so anyone who intercepts them can’t immediately read them.</p>
      <p><b>Data in use</b> are being processed by software or a person. Access controls limit who or what can use the data in different ways (view or edit). Data <b>must be unencrypted to be used</b>, which is why in the figure the padlock comes off at the laptop and access controls take over.</p>`,
    cam: { target: [ST.states + 0.2, 0.8, 0], az: -4, el: 20, dist: 46 }, lit: 'transit', look: {}, scene: 'states',
    fig: 'One file in three states',
  },
  {
    kicker: '5.2', title: 'Regulated data and managerial controls', sub: 'PII, PHI, PCI; cryptography and web application policies',
    body: `
      <p class="lede">Organizations categorize data by sensitivity and give more sensitive data more security. Laws and regulations require some data to be stored, transmitted and handled by specific rules.</p>
      ${tbl(['kind', 'includes', 'rule'], [
        ['<b>PII</b>, personally identifiable information', 'name, signature, phone number, address, biometric data, Social Security number, date of birth, email address', 'Privacy Act of 1974; COPPA (1998) for children under 13'],
        ['<b>PHI</b>, protected health information', 'test results, treatment records, hospital records, doctor visit notes, health provider payment records', 'HIPAA (1996)'],
        ['<b>PCI</b>, payment card information', 'name, account number, expiration date, address, CVV code', 'PCI-DSS']])}
      <p>The figure sorts one hypothetical record’s ${M.FIELDS.length} fields. Organizations that collect regulated data <b>label</b> them and have policies that meet the rules for storing, transmitting and handling them.</p>
      <p>Two managerial controls apply here. A <b>cryptography policy</b> sets acceptable encryption: approved algorithms for specific uses, minimum or maximum key lengths, and requirements for generating and storing keys. A <b>web application security policy</b> sets when an application gets a security assessment, deadlines for fixing vulnerabilities by level of risk, and how assessments are carried out (specific tools or frameworks).</p>`,
    cam: { target: [ST.labels + 1.0, 2.2, 0], az: -4, el: 12, dist: 50 }, lit: 'recordbox', look: {}, scene: 'labels',
    fig: 'One record, three kinds of regulated data',
  },
  {
    kicker: '5.2', title: 'Access control models', sub: 'RBAC, RuBAC, DAC and least privilege',
    body: `
      <p class="lede">Access control enforces which users or applications (<b>subjects</b>) can access, modify, add or remove (<b>operations</b>) which files or applications (<b>objects</b>). An access control model says how that is decided.</p>
      <p><b>Role-based access control (RBAC)</b> assigns every subject a role and defines which roles have which access to which objects: only accountants use the payroll software.</p>
      <p><b>Rule-based access control (RuBAC)</b> checks a set of rules and allows or denies access by them. It is typically layered on top of another model. In the figure (hypothetical), a rule closes the payroll software outside ${hours} local time, even to accountants:</p>
      ${tbl(['time', 'subject', 'role', 'object', 'result'], M.REQS.map(reqRow))}
      <p><b>Discretionary access control (DAC)</b> lets subjects set other subjects’ access to objects they own; administrators (super users) can override it. The CED’s example: Bob creates a file, lets Alice edit it, lets Frank view it only, and denies everyone else.</p>
      <p>Whatever the model, the <b>principle of least privilege</b> applies: give each entity exactly as much access as it needs to perform its function, and no more.</p>`,
    cam: { target: [ST.models - 0.6, 1.4, 0], az: -4, el: 34, dist: 50 }, lit: 'rubac', look: {}, scene: 'models',
    fig: 'A role check, then a rule',
  },
  {
    kicker: '5.2', title: 'Mandatory access control', sub: 'Bell-LaPadula: write up, read down',
    body: `
      <p class="lede"><b>Mandatory access control (MAC)</b> follows strict rules about what each subject level may do with objects above, at and below its level. An external administrator assigns the levels.</p>
      <p>The <b>Bell-LaPadula model</b> is a MAC model often used by governments and militaries. Its two properties:</p>
      <p>The <b>Simple Security Property</b>: subjects may not read objects above their level. The <b>* (Star) Security Property</b>: subjects may not write to objects below their level. Together: <b>write up, read down</b> (WURD).</p>
      <p>The figure’s subject is cleared to ${M.LEVELS[M.SUBJ]}:</p>
      ${tbl(['operation', 'result'], M.BLP_OPS.map(blpRow))}
      <p>Reading down can’t leak anything above the subject’s clearance; writing up can’t copy secrets down to where less-cleared subjects would read them.</p>`,
    cam: { target: [ST.blp + 0.4, 3.0, 0], az: -6, el: 8, dist: 40 }, lit: 'op', look: {}, scene: 'blp',
    fig: 'Read down, write up',
  },
  {
    kicker: '5.2', title: 'Linux permissions: ls -l and chmod', sub: 'nine bits, three digits',
    body: `
      <p class="lede"><b>Authorization</b> is granting an entity a certain type of access to a resource. On Linux, each file has three types of access, always in this order: <b>r</b>ead (view the contents), <b>w</b>rite (make changes), e<b>x</b>ecute (run a program). A ${c('-')} marks one that is absent: read and execute only is ${c('r-x')}.</p>
      <p>They are set for three entities, always in this order: the file’s <b>owner</b>, its <b>group</b>, and all <b>other</b> users, written with no spaces, as in ${c('rwxrwxrwx')}. ${c('ls -l')} shows them; a ${c('+')} at the end means more permissions are set, viewable with ${c('getfacl')}.</p>
      <p>${c('chmod')} changes them. In the <b>numeric method</b>, ${c('chmod ### filename')}, each digit (owner, group, other) adds 4 for read, 2 for write and 1 for execute; 0 is none. So 3 is write and execute, 5 read and execute, 6 read and write, 7 all three.</p>
      ${tbl(['command', 'ls -l shows', 'meaning'], numRows)}
      <p>The figure runs these on a hypothetical file ${c(M.PFILE.name)}: each bit that changes flips red.</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: -4, el: 8, dist: 34 }, lit: 'bits9', look: { sym: 0 }, scene: 'perms',
    fig: 'chmod by number',
  },
  {
    kicker: '5.2', title: 'chmod, the symbolic method', sub: 'add or remove one permission at a time',
    body: `
      <p class="lede">The <b>symbolic method</b> is ${c('chmod entity+permission filename')} (or ${c('-')} to remove).</p>
      <p>Entities: ${c('u')} the user owner, ${c('g')} the group, ${c('o')} others, ${c('a')} all. Permissions: ${c('r')}, ${c('w')}, ${c('x')}. Entities and permissions combine in one command: ${c('chmod ug+rx testfile')} adds read and execute for the owner and the group.</p>
      <p>The figure starts ${c(M.PFILE.name)} at ${c(M.rwx(M.SYM_START))} (${M.octal(M.SYM_START)}) and runs:</p>
      ${tbl(['command', 'before', 'after', 'octal'], symRows)}
      <p>A + only adds and a − only removes, so bits that are already set (or already clear) stay as they are.</p>
      <p>A permission check for least privilege: ${c(M.rwx(M.fromOctal('777')))} (777) lets every user on the system change and run the file, and is almost never what a file needs.</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: 4, el: 8, dist: 34 }, lit: 'term', look: { sym: 1 }, scene: 'perms',
    fig: 'chmod by symbol',
  },
  {
    kicker: '5.3', title: 'Symmetric encryption and AES', sub: 'one key locks and unlocks',
    body: `
      <p class="lede">The purpose of cryptography is to hide information. An encryption algorithm combines the information, the <b>plaintext</b>, with a predefined <b>key</b> to produce the <b>ciphertext</b>; decryption reverses it.</p>
      <p>The number of possible keys is the <b>keyspace</b>: the larger it is, the longer an adversary takes to find the right key by chance. <b>Symmetric</b> algorithms use the same key to encrypt and decrypt; <b>asymmetric</b> ones use two different keys.</p>
      <p><b>Block</b> encryption handles fixed-size chunks, producing an output block for each input block; <b>stream</b> encryption handles input continuously, one element at a time.</p>
      <p>The most common symmetric algorithm is the <b>Advanced Encryption Standard (AES)</b>, used for Wi-Fi, web browsing, disk encryption and on processors. It is a block cipher with ${M.AES.bits}-bit (${M.AES.block}-byte) blocks and keys of ${list(M.AES.keys.map(String))} bits: longer keys are more secure but slower. The figure’s ${M.AES.len}-byte message (hypothetical) fills ${M.AES.blocks} blocks, the last padded.</p>
      <p>Encryption can be done on a command line, with software like AES Crypt, or with web tools. With OpenSSL (the key is derived from the password given):</p>
      ${pre([M.OSSL_ENC, M.OSSL_DEC])}`,
    cam: { target: [ST.aes, 2.0, 0], az: -4, el: 10, dist: 46 }, lit: 'aeskey', look: {}, scene: 'aes',
    fig: 'Three blocks, one key',
  },
  {
    kicker: '5.4', title: 'Asymmetric encryption', sub: 'a public key and a private key',
    body: `
      <p class="lede">Asymmetric encryption lets people communicate securely <b>without prearranging a shared secret key</b>.</p>
      <p>Each entity that will receive data first generates a <b>key pair</b>: binary strings of equal length, generated together, each the mathematical inverse of the other. Either key can encrypt, but only the other key of the pair can decrypt.</p>
      <p>One key is the <b>public key</b>, published for anyone to view and use. The other, the <b>private key</b>, must be stored securely. If it is exposed, shared, stolen, corrupted or compromised, the pair must be deleted and a new one generated: the security rests on the private key.</p>
      <p>To send information securely, the sender encrypts with the <b>receiver’s public key</b>. Only the receiver, holding the matching private key, can decrypt it. In the figure an eavesdropper has the public key too, and it does not help.</p>
      <p>Common asymmetric algorithms are <b>RSA</b> and <b>elliptic curve cryptography (ECC)</b>, used in digital signatures and digital certificates, among other things. With OpenSSL: generate a 2048-bit RSA pair, extract the public key, encrypt with it, decrypt with the private key:</p>
      ${pre(M.OSSL_RSA)}`,
    cam: { target: [ST.pair + 0.6, 1.8, 0.8], az: -4, el: 18, dist: 54 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: 'Locked with the public key, opened with the private',
  },
  {
    kicker: '5.4', title: 'Key length', sub: 'every bit doubles the keyspace',
    body: `
      <p class="lede">Longer keys give larger keyspaces. An <i>n</i>-bit key has a keyspace of 2<sup><i>n</i></sup>.</p>
      <p>An adversary guessing at random finds the key, on average, after 2<sup><i>n</i></sup>/2 = 2<sup><i>n</i>−1</sup> guesses: half the keyspace. In the figure each cube is one possible key; each added bit doubles the block, and the search (blue) reaches the right key (red) halfway through.</p>
      ${tbl(['bits <i>n</i>', 'keys 2<sup><i>n</i></sup>', 'average guesses 2<sup><i>n</i>−1</sup>'], keyRows)}
      <p>For AES, 2<sup>${M.AES.keys[0]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[0]))} and 2<sup>${M.AES.keys[2]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[2]))}.</p>
      <p>Longer keys are more secure but take more time to encrypt and decrypt. Computers keep getting faster at guessing, so recommended key lengths are raised from time to time.</p>
      <p>Key lengths compare only <b>within one algorithm</b>: an AES 256-bit key is more secure than an AES 128-bit key, an RSA 4096-bit key more secure than an RSA 2048-bit key, but an RSA key and an AES key can’t be compared by length.</p>`,
    cam: { target: [ST.keys + 1.4, 2.6, 0], az: -8, el: 18, dist: 40 }, lit: 'space', look: {}, scene: 'keys',
    fig: 'A keyspace, doubling',
  },
  {
    kicker: '5.5', title: 'Secure by design; sanitizing input', sub: 'building security in, and cleaning what users type',
    body: `
      <p class="lede"><b>Secure by design</b> is an initiative that asks companies to build security into every phase of product development, including design: security as a design principle, not just a technical feature.</p>
      <p>Its three principles: companies should <b>take ownership of customer security outcomes</b>, building products that meet customers’ security needs; <b>embrace radical transparency and accountability</b>, sharing security news and updates quickly; and <b>build organizational structure and leadership</b> with a security-first posture.</p>
      <p>It includes <b>secure by default</b>: security features enabled out of the box, so software and devices are secure to use without the user turning anything on.</p>
      <p>When an application processes input it typically encases it in special <b>control characters</b>: the single quote, the double quote and the semicolon. A program should run input through a function that checks it meets the expected criteria and contains no control characters. The function can <b>sanitize</b> the input by removing potentially malicious characters, or give the user an error and ask for different input. This protects against SQL injection, XSS and directory traversal.</p>
      ${tbl(['typed', 'after sanitizing', 'result'], M.SAN_IN.map((s, k) => [c(s), c(M.SAN_OUT[k]), k === 2 ? 'shown as text, no script' : rowsN(M.SAN_ROWS[k])]))}`,
    cam: { target: [ST.san - 0.6, 1.8, 0.4], az: -4, el: 14, dist: 44 }, lit: 'sanitizer', look: {}, scene: 'san',
    fig: 'Control characters removed',
  },
  {
    kicker: '5.6', title: 'Detecting attacks on data', sub: 'accounting, honeypots and DLP',
    body: `
      <p class="lede">Devices track and log when data are accessed and by whom. Recording and monitoring user activity is <b>accounting</b>.</p>
      <p>Analysis of these logs can reveal an adversary trying to access, copy, move or delete data. Suspicious activity includes accessing files that aren’t usually accessed, accessing files outside a user’s normal patterns (time of day, location, device type), and attempts to delete or copy sensitive files. In the figure’s hypothetical log:</p>
      ${pre(M.ACCESS.map(M.accessLine), { r: M.ACCESS.map((r, i) => (r[0] >= '20' ? i : -1)).filter(i => i >= 0) })}
      <p>A <b>honeypot</b> is a file that looks valuable (card numbers, PII, passwords) but holds fake data. There is no legitimate reason to open it, so any access is an indicator of malicious activity and raises an alert: here line ${M.ALERT_AT + 1}, ${c(M.HONEY)}.</p>
      <p>Choosing detective controls weighs <b>cost</b> (honeypots and hash checks are inexpensive; third-party <b>data loss prevention (DLP)</b> services monitor data access, use and transmission across the organization, strongly but at a higher cost), the <b>sensitivity or criticality</b> of the data (likelier targets deserve closer monitoring), and its <b>classification</b> (private, educational, healthcare or financial data often carry legal monitoring requirements).</p>
      <p>Timing matters. DLP tools, honeypots and real-time automated log analysis alert <b>while</b> an attack is happening; log analysis needs automation to keep up. Retrospective log analysis and hash checks find attacks <b>after</b> they happen. All can miss: a hash only detects altered data, not data viewed or stolen unchanged, and a honeypot misses an adversary who never touches it.</p>`,
    cam: { target: [ST.honey - 0.8, 2.2, 0], az: -4, el: 10, dist: 54 }, lit: 'honeyfile', look: {}, scene: 'honey',
    fig: 'A honeypot opened at midnight',
  },
  {
    kicker: '5.6', title: 'Verifying a file’s hash', sub: 'a changed digest means a changed file',
    body: `
      <p class="lede">Cryptographic hash functions are <b>repeatable</b>: the same input always gives the same output. So a file can be hashed, the digest recorded, and the file hashed again later. If the two digests differ, the file was altered in between.</p>
      <p>In the figure a hypothetical ${c(M.HFILE.name)} reads “${esc(M.HFILE.before)}”. Its SHA-256 digest is recorded:</p>
      ${pre([M.H_BEFORE.slice(0, 32), M.H_BEFORE.slice(32)], { b: [0, 1] })}
      <p>Someone changes one character, $1,200 to $9,200. Hashed again:</p>
      ${pre([M.H_AFTER.slice(0, 32), M.H_AFTER.slice(32)], { r: [0, 1] })}
      <p>The digests share only ${M.H_SAME} of 64 hexadecimal digits in place: the file has been altered.</p>
      <p>Hashes can be computed on the command line, on a website or with specialized software:</p>
      ${tbl(['shell', 'command'], M.HASH_CMDS.map(([sh, cmd]) => [sh, c(cmd)]))}`,
    cam: { target: [ST.hash + 0.4, 2.4, 0], az: -4, el: 8, dist: 46 }, lit: 'digests', look: {}, scene: 'hash',
    fig: 'One character changed, the digest changed',
  },
  {
    kicker: '5.6', title: 'Reading a web server log', sub: 'each application attack leaves its mark',
    body: `
      <p class="lede">Application attacks can be found by reviewing application and server logs of user input. The figure’s log (hypothetical, ${M.LOG.length} requests) holds one of each:</p>
      ${pre(M.LOG.map(M.logLine), { r: M.LOG_TAGS.map((t, i) => (t ? i : -1)).filter(i => i >= 0) })}
      ${tbl(['attack', 'indicator', 'line'], M.INDICATORS.slice().reverse().map(([nm, , what]) => [nm, esc(what), flagged.filter(f => f[1] === nm).map(f => f[0]).join(', ')]))}
      <p><b>SQL injection</b>: a single or double quote, a Boolean condition like ${c('OR 1=1')}, a double dash ${c('--')} (a comment in SQL), or SQL control words (in capitals) like WHERE, IN, FROM.</p>
      <p><b>XSS</b>: suspicious tags in user input, particularly ${c('<script>…</script>')}.</p>
      <p><b>Directory traversal</b>: GET requests whose paths include sequences of ${c('../')}.</p>
      <p><b>Buffer overflow</b>: long strings in the URL, a cookie, the query string or the total request. Here a ${n0(M.LONG)}-byte username, flagged because it is longer than ${M.URL_MAX} bytes (a hypothetical limit).</p>`,
    cam: { target: [ST.logs - 1.4, 2.4, 0], az: -2, el: 4, dist: 44 }, lit: 'weblog', look: {}, scene: 'logs',
    fig: 'An access log, attack by attack',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  form: { text: 'An open-ended input field: the user can type any characters. Without validation, all of them reach the query.', facts: s => [['typed', esc(M.sqliAt(at(s, 'sqli')).input)]] },
  query: { text: 'The query the application builds: the input is pasted between two quotes.', facts: s => [['query', c(M.query(M.sqliAt(at(s, 'sqli')).input))]] },
  users: { text: `The users table (${M.USERS.length} hypothetical rows). Returned rows slide forward.`, facts: s => { const q = M.sqliAt(at(s, 'sqli')); return [['returned', `${q.rows.length} of ${M.USERS.length}`]]; } },
  drive6: { text: 'A drive of unencrypted files: anyone who can reach the drive can read them.', facts: () => M.FILES.map(([o, f]) => [o, f]) },
  acct: { text: 'The compromised account. Its privileges decide what the adversary can reach.', facts: s => { const f = M.filesAt(at(s, 'files')); return [['privileges', f.admin ? 'administrative' : 'standard'], ['files reachable', M.reach(f.admin).filter(Boolean).length]]; } },
  site5: { text: 'The website. Its comments board accepts whatever is posted, unvalidated.', facts: s => [['stored script', M.xssAt(at(s, 'xss')).stored ? 'yes' : 'no']] },
  adv5: { text: 'The adversary crafts the script and gets it to the victims, in a link or in a stored comment.', facts: () => [['script', c(M.XSS.script)]] },
  visitors: { text: 'The visitors’ browsers. The script runs here, with access to what the browser stores.', facts: s => { const x = M.xssAt(at(s, 'xss')); return [['kind', x.stored ? 'stored (Type II)' : 'reflected (Type I)'], ['ran the script', x.run.filter(r => r > 0.5).length]]; } },
  buffer: { text: `The buffer: ${M.BUF.size} bytes, a fixed size.`, facts: s => [['written', `${Math.min(M.bufAt(at(s, 'buf')).shown.length, M.BUF.size)} of ${M.BUF.size} bytes`]] },
  adjacent: { text: 'The memory right after the buffer, holding other data the program relies on. An overflow overwrites it.', facts: s => [['overwritten', `${Math.max(0, M.bufAt(at(s, 'buf')).shown.length - M.BUF.size)} bytes`]] },
  bufin: { text: 'The input. A bounds check compares its length with the buffer’s before writing it.', facts: s => { const b = M.bufAt(at(s, 'buf')); return [['length', b.input.length], ['buffer', M.BUF.size]]; } },
  tree: { text: 'The server’s file system, from the root.', facts: () => [['images', c(M.BASE)], ['target', c(M.WALK_BAD.at(-1))]] },
  webroot: { text: 'The web root: the only part of the file system the site should serve.', facts: () => [['web root', c(M.BASE.split('/').slice(0, 3).join('/'))]] },
  req: { text: 'The requested path, followed one segment at a time. Each .. climbs one directory.', facts: s => { const v = M.travAt(at(s, 'trav')); return [['request', c(v.bad ? M.REQ_BAD : M.REQ_OK)], ['resolves to', c(v.path.at(-1))]]; } },
  conf: { text: 'Confidentiality lost: the file is read by someone unauthorized.', facts: () => [['file', M.CIA[0][2]]] },
  integ: { text: 'Integrity lost: the file is altered from its intended state.', facts: () => [['file', M.CIA[1][2]]] },
  avail: { text: 'Availability lost: the file is destroyed or encrypted so others can’t use it.', facts: () => [['file', M.CIA[2][2]]] },
  rest: { text: 'Data at rest: stored on a drive. Protect the drive; encrypt the data.', facts: () => [['protect with', M.STATES[0][2]]] },
  transit: { text: 'Data in transit: sent from one device to another. Protect the media; encrypt the data.', facts: () => [['protect with', M.STATES[1][2]]] },
  use: { text: 'Data in use: processed by software or a person. It must be unencrypted, so access controls protect it.', facts: () => [['protect with', M.STATES[2][2]]] },
  data: { text: 'The same data in each state; the padlock is its encryption.', facts: s => { const d = M.statesAt(at(s, 'states')); return [['state', d.open > 0.5 ? 'in use' : d.go2 > 0.01 ? 'in transit' : 'at rest']]; } },
  recordbox: { text: 'One hypothetical customer record.', facts: () => M.FIELDS.map(([f, k]) => [f, k]) },
  binPII: { text: 'Personally identifiable information: data that identifies someone.', facts: () => [['rule', M.LAWS.PII[1]]] },
  binPHI: { text: 'Protected health information: health, treatment and payment for care.', facts: () => [['rule', M.LAWS.PHI[1]]] },
  binPCI: { text: 'Payment card information: what is needed to process a card payment.', facts: () => [['rule', M.LAWS.PCI[1]]] },
  people: { text: 'The subjects, each assigned one role (hypothetical).', facts: () => M.PEOPLE.map(([n, r]) => [n, r]) },
  rbac: { text: 'The role check: accountants may use the payroll software, engineers the design files.', facts: () => M.OBJECTS.map(([o, r]) => [o, `${r}s`]) },
  rubac: { text: `A rule layered on top: no payroll access outside ${hours} local time, whatever the role.`, facts: s => { const h = M.modelsAt(at(s, 'models')).h; return [['local time', M.clock(h)], ['rule', M.inHours(h) ? 'open' : 'closed']]; } },
  objs: { text: 'The objects being protected.', facts: () => M.OBJECTS.map(([o, r]) => [o, `role: ${r}`]) },
  levels: { text: 'Classification levels, from Unclassified up to Top Secret, assigned by an administrator.', facts: () => M.LEVELS.map((l, i) => [i + 1, l]) },
  subject: { text: `The subject, cleared to ${M.LEVELS[M.SUBJ]}.`, facts: () => [['may read', M.LEVELS.filter((l, i) => M.blp('read', M.SUBJ, i)).join(', ')], ['may write', M.LEVELS.filter((l, i) => M.blp('write', M.SUBJ, i)).join(', ')]] },
  op: { text: 'One operation at a time: information moving down to the subject (read) or up from it (write).', facts: s => { const b = M.blpAt(at(s, 'blp')); return [['operation', `${b.op[0]} ${M.LEVELS[b.op[1]]}`], ['result', b.ok ? 'allowed' : 'refused']]; } },
  bits9: { text: 'Nine permission bits: r w x for the owner, the group and others. Each group adds to one octal digit (4 + 2 + 1).', facts: s => { const p = M.permsAt(at(s, 'perms'), false); return [['permissions', c(M.rwx(p.mode))], ['octal', M.octal(p.mode)]]; } },
  term: { text: 'The terminal: the chmod command, and ls -l showing the result.', facts: s => { const p = M.permsAt(at(s, 'perms'), true); return [['command', c(p.cmd)], ['ls -l', c(M.rwx(p.mode))]]; } },
  plain: { text: `The plaintext, ${M.AES.len} bytes, split into ${M.AES.block}-byte blocks; the last is padded.`, facts: () => M.AES.chunks.map((ch, i) => [`block ${i + 1}`, esc(ch)]) },
  aesenc: { text: 'AES encryption: each plaintext block and the key in, a ciphertext block out.', facts: () => [['block', `${M.AES.bits} bits`], ['command', c(M.OSSL_ENC)]] },
  aesdec: { text: 'AES decryption with the same key returns the plaintext.', facts: () => [['command', c(M.OSSL_DEC)]] },
  aeskey: { text: 'The one key both machines use: symmetric encryption.', facts: () => [['key lengths', M.AES.keys.join(', ') + ' bits']] },
  sender: { text: 'The sender encrypts with the receiver’s public key.', facts: () => [['uses', 'receiver’s public key']] },
  receiver: { text: 'The receiver generates the key pair, publishes the public key and keeps the private key.', facts: () => [['command', c(M.OSSL_RSA[0])]] },
  eve: { text: 'An eavesdropper can have the public key too. It can’t decrypt what it encrypted.', facts: () => [['can decrypt', 'no']] },
  pubkey: { text: 'The public key: published for anyone to encrypt with.', facts: () => [['shared', 'with everyone']] },
  privkey: { text: 'The private key: stored securely. If it is exposed, the pair is deleted and a new one generated.', facts: () => [['shared', 'with no one']] },
  msg5: { text: 'The message: ciphertext once locked with the public key.', facts: s => [['state', M.pairAt(at(s, 'pair')).open > 0.5 ? 'decrypted' : M.pairAt(at(s, 'pair')).lock > 0.5 ? 'encrypted' : 'plaintext']] },
  space: { text: 'The keyspace: one cube per possible key. Blue cubes have been guessed; the red one is the key.', facts: s => { const n = M.keysAt(at(s, 'keys')).n; return [['bits', n], ['keys', M.keyspace(n)], ['average guesses', M.avgGuess(n)]]; } },
  sanin: { text: 'The input as typed. Control characters are in red.', facts: s => [['input', c(M.SAN_IN[M.sanAt(at(s, 'san')).k])]] },
  sanitizer: { text: 'A verification function: it removes potentially malicious characters before the input is used.', facts: () => [['removes', [...M.CONTROL, ...M.TAGS].map(c).join(' ')]] },
  sanout: { text: 'What the application actually uses.', facts: s => { const k = M.sanAt(at(s, 'san')).k; return [['output', c(M.SAN_OUT[k])]]; } },
  acclog: { text: 'The file share’s access log: accounting. Red lines fall outside normal patterns.', facts: () => M.ACCESS.map(r => [r[0], `${r[1]} ${r[2]} ${r[3]}`]) },
  share: { text: 'The file share (hypothetical).', facts: () => [['files', M.SHARE.length]] },
  honeyfile: { text: 'A honeypot: it looks valuable, but its data are fake, so no one has a reason to open it.', facts: s => [['alert', M.honeyAt(at(s, 'honey')).alarm > 0.5 ? `opened by ${M.ACCESS[M.ALERT_AT][1]}` : 'none yet']] },
  hfile: { text: 'The file being checked.', facts: () => [['before', esc(M.HFILE.before)], ['after', esc(M.HFILE.after)]] },
  hasher5: { text: 'SHA-256: repeatable, so an unchanged file always gives the recorded digest.', facts: () => [['digest', '256 bits, 64 hex digits']] },
  digests: { text: 'The recorded digest and the new one. Red digits differ.', facts: () => [['recorded', c(M.H_BEFORE.slice(0, 16) + '…')], ['now', c(M.H_AFTER.slice(0, 16) + '…')], ['digits the same', `${M.H_SAME} of 64`]] },
  weblog: { text: 'A web server’s access log (hypothetical). Lines with an attack indicator turn red.', facts: () => flagged.map(([n, t]) => [`line ${n}`, t]) },
  scanner: { text: 'The check: each line tested for each attack’s indicator.', facts: () => M.INDICATORS.map(([nm, , w]) => [nm, esc(w)]) },
};
