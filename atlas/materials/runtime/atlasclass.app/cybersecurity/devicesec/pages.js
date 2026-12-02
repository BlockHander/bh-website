// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every digest comes from model.js. Every person, password, device, address and log
// is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const [T0a, T0b] = M.TRY0;
const D5 = M.DIG5, h5 = M.HASH_BITS;
const rule = r => `${String(r[0]).padEnd(5)} ${String(r[1]).padEnd(3)} ${String(r[2]).padEnd(3)} port ${String(r[3]).padEnd(3)} ${String(r[4]).padEnd(11)} # ${r[5]}`;
const pk = p => `${p[0]} ${p[1]} port ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}`;
const ip = k => M.IP18.find(r => r.kind === k);
const [BF, SP, CS, UN] = ['online guessing (brute force)', 'password spraying', 'credential stuffing', 'unusual login'].map(ip);
const lineNo = e => M.LOG18.indexOf(e) + 1;
const linesOf = r => M.LOG18.filter(e => e.ip === r.ip).map(lineNo);
const span = a => `${a[0]}–${a[a.length - 1]}`;
const setRows = M.SETS.map(([nm, n]) => [nm, n, M.sci(n ** M.LEN12), M.human(M.secs(n ** M.LEN12))]);
const lenRows = M.LENS12.map(L => [L, M.sci(94 ** L), M.human(M.secs(94 ** L))]);
const fwRows = M.PKTS15.map((p, i) => [pk(p), `rule ${M.FW15[i] + 1}`, M.RULES15[M.FW15[i]][0]]);

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Securing devices', sub: 'malware, hashing, authentication and logs',
    body: `
      <p class="lede">A device never needs to know your password. It only needs to know what your password <b>hashes</b> to.</p>
      <p>In the figure (hypothetical users), ${T0a.u} types her password. The device runs it through a hash function and compares the result with the hash stored for her: ${c(M.short(T0a.h))}. They match, and the device unlocks.</p>
      <p>Then someone tries “${esc(T0b.p)}”, one letter different. Its hash, ${c(M.short(T0b.h))}, is nothing like hers, so the login fails.</p>
      <p>This chapter is Unit 4 of AP Cybersecurity, <b>Securing Devices</b> (about 23 class periods): the kinds of devices and the malware that attacks them (4.1), how devices authenticate users and how adversaries attack passwords (4.2), how devices are protected (4.3), and how attacks on them are detected in logs (4.4).</p>
      <p>The exam is weighted by skill, not by unit: Analyze Risk, Mitigate Risk and Detect Attacks, 25–40% each. Its free-response question, a Device Security Analysis, draws on this unit’s policies, logs and firewall rules.</p>`,
    cam: { target: [ST.login + 0.6, 1.4, 0], az: -6, el: 18, dist: 40 }, lit: 'hasher0', look: {}, scene: 'login',
    fig: 'A login checked by its hash',
  },
  {
    kicker: '4.1', title: 'Computing devices', sub: 'servers, personal, handheld, embedded',
    body: `
      <p class="lede">Devices store, process and transmit the world’s digital data. The CED sorts them into four kinds.</p>
      <p><b>Server computers</b> provide one or more services to other computers (DNS, DHCP, FTP). Any computer can be a server; in an enterprise, servers typically have more processing power and storage than a personal computer.</p>
      <p><b>Personal computers</b> are designed for one person’s work or recreation: word processing, graphic design, web browsing, media. They include desktop, laptop and notebook computers.</p>
      <p><b>Handheld computers</b> (mobile computers, information appliances) are smaller and run on battery power: tablets, smartphones, and wearables like smart watches.</p>
      <p><b>Embedded computers</b> are part of a machine, with specific instruction sets for its specialized components. They tend to be slower and cheaper, with minimal storage. Everyday devices with embedded computers are often called <b>Internet of Things (IoT)</b> devices: in cars, trains and airplanes; in critical infrastructure (circuit breakers at substations, pumps at water treatment plants); in medical equipment (IV pumps, MRI scanners, pacemakers, insulin pumps); and in washing machines, coffee makers and thermostats.</p>`,
    cam: { target: [ST.devices + 0.4, 1.0, 0], az: -6, el: 20, dist: 42 }, lit: 'kembedded', look: {}, scene: 'devices',
    fig: 'Four kinds of computing device',
  },
  {
    kicker: '4.1', title: 'Malware', sub: 'malicious software, by what it does',
    body: `
      <p class="lede"><b>Malware</b> is malicious software that can damage or destroy a device or network, or let an adversary access a device and its data. It is often one tool in a larger plan.</p>
      <p>The figure shows the difference between the first two kinds. A <b>virus</b> must be activated by a user executing or opening a file: the same attachment reaches all ${M.NPC} computers, but only the ${M.infected(M.VIRUS_AT, M.RUN.malware)} whose users open it are infected. A <b>worm</b> spreads from one computer to another <b>without human interaction</b>: it reaches all ${M.NPC} on its own.</p>
      <p>A <b>trojan</b> is embedded in software that seems harmless; a <b>remote access trojan (RAT)</b> gives the adversary remote access to the target. <b>Ransomware</b> encrypts a device’s files and demands payment for the decryption key within a fixed time. <b>Spyware</b> tracks a user’s actions and reports them to the adversary; a <b>keylogger</b> (software or hardware) logs keystrokes, from which usernames and passwords can be extracted.</p>
      <p>A <b>logic bomb</b> triggers only when set conditions are met: a time and date, a type or version of operating system, a character set. A <b>rootkit</b> gets into the operating system, controls nearly every aspect of it, and can make itself invisible to detection.</p>
      <p>Most malware is a file or a collection of files. <b>Fileless malware</b> lives in RAM and uses legitimate programs already installed on the device.</p>`,
    cam: { target: [ST.malware, 0.4, 0], az: -4, el: 30, dist: 46 }, lit: 'worm', look: {}, scene: 'malware',
    fig: 'A worm spreads; a virus waits',
  },
  {
    kicker: '4.1', title: 'Device vulnerabilities', sub: 'how a device is broken into',
    body: `
      <p class="lede">Each weakness below lets an adversary cause loss, damage, disruption or destruction.</p>
      <p><b>Unpatched software.</b> Adversaries develop exploits for known vulnerabilities. On an unpatched device an exploit could crash the system, watch the user, turn on a webcam or microphone, or take control and steal or destroy information.</p>
      <p><b>Weak authentication.</b> Adversaries guess a user’s password, or use social engineering to get the user to divulge it.</p>
      <p><b>No BIOS or UEFI password.</b> An adversary can boot into a special mode (such as recovery mode) with higher privileges, or load their own operating system from an external drive and alter or create user profiles, including changing passwords.</p>
      <p><b>Autorun.</b> Malware on an external drive runs as soon as the drive is inserted, if autorun is enabled: the drive at the end of the figure’s loop.</p>
      <p><b>Open ports.</b> Adversaries can leverage open ports to connect to a device. In the figure (hypothetical) probes try ports ${list(M.PORTS.map(p => p[0]))}; only ${M.OPEN_PORTS.join(', ')} (${M.PORTS.find(p => p[2])[1]}) is open, and that is the way in.</p>
      <p><b>No firewall, or a misconfigured one</b>, cannot filter out malicious data sent to disrupt or take control of a device; <b>no anti-malware software</b> leaves it more open to malware being installed.</p>`,
    cam: { target: [ST.weak - 1.2, 0.6, 0], az: -36, el: 24, dist: 42 }, lit: 'ports', look: {}, scene: 'weak',
    fig: 'Probing the ports; an autorun drive',
  },
  {
    kicker: '4.1', title: 'Risk from device vulnerabilities', sub: 'high, moderate, low',
    body: `
      <p class="lede">Risk from device vulnerabilities comes from unauthorized access or malware that let an adversary impersonate an authorized user, control a device remotely, encrypt its drive for ransom, or wipe it.</p>
      <p>How high the risk is depends on the <b>criticality</b> of the device, the services it provides and the data it stores, combined with how likely the vulnerability is to be exploited. The CED’s three examples, from high to low:</p>
      ${tbl(['risk', 'example', 'why'], [
        [M.RISKS[0][0], M.RISKS[0][1], 'could compromise sensitive data or critical operations'],
        [M.RISKS[1][0], M.RISKS[1][1], 'weak authentication requirements'],
        [M.RISKS[2][0], M.RISKS[2][1], 'little impact if exploited'],
      ])}
      <p><b>High</b> risks potentially compromise sensitive data or critical operations. <b>Moderate</b> risks arise from weak authentication requirements or from vulnerabilities less likely to be exploited. <b>Low</b> risks are vulnerabilities that would have little impact if exploited.</p>
      <p>Assessing a device means documenting each vulnerability with its likelihood and its severity, then mitigating the highest first.</p>`,
    cam: { target: [ST.risk, 1.2, 0], az: -4, el: 16, dist: 38 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: 'Three vulnerabilities, ranked',
  },
  {
    kicker: '4.2', title: 'Hash functions', sub: 'any input, a fixed-length digest',
    body: `
      <p class="lede">A <b>cryptographic hash function</b> (a message digest function) takes binary data of any length, processes it by a fixed set of instructions, and outputs a fixed-length binary string: the <b>hash</b> (also called the checksum or message digest).</p>
      <p>Well-known ones: MD5; SHA-1, SHA-256 and SHA-512 (Secure Hash Algorithm); NTHash; RIPEMD-160. The figure uses SHA-256, whose digest is always ${h5['SHA-256']} bits, written as ${M.hexLen(h5['SHA-256'])} hexadecimal digits.</p>
      ${tbl(['input', 'SHA-256'], M.INPUTS5.map((s, i) => [esc(s), c(M.short(D5[i], 16))]))}
      <p>Four properties: <b>repeatable</b>, the same input always gives the same hash (“${M.INPUTS5[0]}” both times); <b>fixed length</b>, ${M.hexLen(h5['SHA-256'])} digits for ${M.INPUTS5[0].length} characters or ${M.INPUTS5[3].length}; <b>pre-image resistance</b>, given a hash it is infeasible to work out the input; <b>collision resistance</b>, it is difficult to find two inputs with the same hash.</p>
      <p>Changing one letter, “${M.INPUTS5[0]}” to “${M.INPUTS5[1]}”, changes ${M.DIFF5[1].length} of the ${M.hexLen(h5['SHA-256'])} digits (red in the figure). So a hash can show that data has not been altered: any change at all gives a different digest.</p>`,
    cam: { target: [ST.hash + 0.2, 0.8, 0], az: -4, el: 16, dist: 48 }, lit: 'digest5', look: {}, scene: 'hash',
    fig: 'One letter changes the whole digest',
  },
  {
    kicker: '4.2', title: 'Collisions', sub: 'more inputs than outputs',
    body: `
      <p class="lede">An <i>n</i>-bit hash has 2<sup><i>n</i></sup> possible outputs. The number of possible inputs is infinite, so two different inputs will inevitably produce the same hash: a <b>collision</b>.</p>
      <p>The figure makes it small enough to see: a toy ${M.TOY_BITS}-bit hash (the first hexadecimal digit of SHA-256) has only 2<sup>${M.TOY_BITS}</sup> = ${M.TOY_OUT} outputs. Drop in ${M.WORDS6.length} words and some output must be hit twice. Here it happens early: “${M.WORDS6[M.FIRST6]}”, word ${M.FIRST6 + 1}, lands on output ${M.BIN6[M.FIRST6]}, already taken by “${M.WORDS6[M.PARTNER6]}”.</p>
      <p>A real hash has so many outputs (2<sup>${h5['SHA-256']}</sup> for SHA-256) that finding a collision by trying inputs is out of reach. That is what <b>collision resistant</b> means: collisions exist, but they are difficult to find.</p>
      <p>Adversaries try to compromise a hash function by <b>forcing collisions</b>. If an efficient algorithm exists to force a collision for a hash function, it is <b>deprecated</b>: no longer used in secure settings. ${list(M.DEPRECATED)} are deprecated.</p>
      ${tbl(['hash', 'bits', 'outputs', ''], Object.entries(h5).map(([k, b]) => [k, b, `2<sup>${b}</sup>`, M.DEPRECATED.includes(k) ? 'deprecated' : '']))}`,
    cam: { target: [ST.collide, 1.4, 0], az: -4, el: 14, dist: 38 }, lit: 'balls6', look: {}, scene: 'collide',
    fig: 'Seventeen words, sixteen outputs',
  },
  {
    kicker: '4.2', title: 'Storing passwords', sub: 'hashed, and salted',
    body: `
      <p class="lede">A password-based service should never store passwords in plaintext: an adversary who reached the user:password directory would know every user’s password at once.</p>
      <p>Instead each password is hashed and the <b>hash</b> stored. At login the password entered is hashed and compared with the stored hash; if they match, the user is authenticated (the opener’s figure).</p>
      <p>Hashes are repeatable, so two users with the same password would have identical hashes in the directory. In the figure (hypothetical) ${M.USERS7[0][0]} and ${M.USERS7[1][0]} both chose “${M.PW7}”: both store ${c(M.short(M.PLAIN7[0]))}, and cracking one cracks both.</p>
      <p>To prevent this, a few random bits called <b>salt</b> are hashed with each user’s password. Each user’s salt is unique, so the same password gives different hashes:</p>
      ${tbl(['user', 'salt', 'SHA-256(salt + password)'], M.USERS7.map(([u, s], i) => [u, c(s), c(M.short(M.SALTED7[i], 16))]))}
      <p>The salt is stored beside the hash; it is not a secret. Its job is to make every user’s hash different.</p>`,
    cam: { target: [ST.salt, 0.8, 0], az: -4, el: 18, dist: 52 }, lit: 'salt7', look: {}, scene: 'salt',
    fig: 'Same password, different salt',
  },
  {
    kicker: '4.2', title: 'Online and offline attacks', sub: 'at the portal, or on a stolen file',
    body: `
      <p class="lede">If an adversary compromises a legitimate user’s password and the organization has not enabled MFA or other protections, the adversary can act with all of that user’s access and rights.</p>
      <p>Password attacks are <b>online</b> or <b>offline</b>. An <b>online</b> attack tries user:password combinations in an active authentication portal. An <b>offline</b> attack has captured a user:password database and runs the attack against it on the adversary’s own computer, which <b>bypasses any account lockout</b>.</p>
      <p>The figure tries the same ${M.GUESS8.length} common passwords (hypothetical) both ways against devon, whose password is the last of them. At the portal the account locks after ${M.LOCK} invalid attempts, so guess ${M.HIT8 + 1} is never tried. Offline, every guess is hashed and compared with the stolen hash, nothing stops the run, and guess ${M.HIT8 + 1}, “${M.GUESS8[M.HIT8]}”, matches.</p>
      <p>Hashes can’t be reversed; an offline tool simply hashes candidate passwords until one matches the captured hash, and that password then logs in to the real account.</p>`,
    cam: { target: [ST.onoff + 0.6, 0.8, 0], az: -4, el: 22, dist: 48 }, lit: 'offline8', look: {}, scene: 'onoff',
    fig: 'A locked portal; a stolen hash',
  },
  {
    kicker: '4.2', title: 'Spraying and credential stuffing', sub: 'online attacks that exploit habits',
    body: `
      <p class="lede">Many users set passwords that are easy to guess, and many reuse the same passwords (or variations) everywhere, despite warnings not to.</p>
      <p><b>Password spraying</b> attempts one common password against many different accounts. In the figure (left, hypothetical) “${M.SPRAY.pw}” is tried once each against ${M.SPRAY.users.length} accounts, and it works for ${M.SPRAY.weak}. One try per account stays under each account’s lockout limit.</p>
      <p>Some services and devices (switches, routers, IoT devices) ship with a <b>default administrative user and password</b>. <b>Credential stuffing</b> attempts access with common default credentials or with account credentials that have been stolen. In the figure (right) a list of default pairs is tried on a ${M.STUFF.device}; ${c(M.STUFF.pairs[M.STUFF.works].join(':'))} was never changed.</p>
      <p>Stolen credentials come from breaches: when an organization’s user database is stolen, usernames, emails and passwords are sold or posted online, and adversaries often begin by trying a target’s leaked credentials on other services. Reuse turns one breach into many.</p>`,
    cam: { target: [ST.spray - 0.4, 0.6, 0], az: -4, el: 26, dist: 54 }, lit: 'spray9', look: {}, scene: 'spray',
    fig: 'One password, many accounts; many pairs, one router',
  },
  {
    kicker: '4.2', title: 'Brute force, dictionary and rainbow tables', sub: 'offline attacks on hashes',
    body: `
      <p class="lede">Offline attacks use automated hash-cracking tools: hash possible passwords and compare each with a captured hash.</p>
      <p>A <b>brute force</b> attack tests <b>all</b> the passwords a user could have. A ${M.PIN.digits}-digit PIN has ${M.PIN.base}<sup>${M.PIN.digits}</sup> = ${n0(M.PIN_ALL)} possibilities: at most ${n0(M.PIN_ALL)} guesses, and ${n0(M.PIN_AVG)} on average. A <b>dictionary</b> attack tests only a <b>list of common passwords</b>, far fewer, and finds any password on the list.</p>
      <p>A <b>rainbow table</b> attack hashes a list of common passwords ahead of time into a table of each password and its hash, <b>sorted by hash</b>. A captured hash is then simply searched for in the table. In the figure (hypothetical) the table holds ${M.DICT10.length} passwords; of ${M.BREACH10.length} captured hashes, ${M.FOUND10.length} are found (${list(M.FOUND10.map(f => f.u))}). ${M.BREACH10.find(b => !M.look10(b.h)).u}’s long random password is not in the table.</p>
      <p>Salt defeats the table. With salt ${c(M.SALT10)}, the hash of “monkey” becomes ${c(M.short(M.SALTED10))}, which is in no precomputed table: the adversary would have to rebuild the table for every salt.</p>`,
    cam: { target: [ST.crack - 1.6, 1.0, 0], az: -4, el: 12, dist: 44 }, lit: 'rainbow', look: {}, scene: 'crack',
    fig: 'A rainbow table lookup',
  },
  {
    kicker: '4.2', title: 'Authentication factors', sub: 'knows, has, is, where',
    body: `
      <p class="lede"><b>Authentication mechanisms</b> are technical controls that verify a user’s identity, so only authorized users access a system. The proof the user provides is a <b>factor</b>.</p>
      ${tbl(['factor', 'what it is', 'examples'], M.FACTORS.map(([k, w, e]) => [k, w, e]))}
      <p>A <b>knowledge factor</b> must be hard for an adversary to guess, and that can make it harder for the user to remember. A <b>possession factor</b> is an object unique to the user; the harder it is to obtain or copy, the more secure. <b>Biometric factors</b> measure the body (fingerprints, palm prints, face, iris or retina, voice) and are difficult to duplicate because they are unique to a person. <b>Location factors</b> use Wi-Fi signals, GPS, time zone settings and IP addresses, with rules that allow or deny access by location.</p>
      <p><b>Multifactor authentication (MFA)</b> uses more than one factor. It is more secure than single-factor authentication because a user must provide at least two separate factors. In the figure the door opens only after a password (${M.FACTORS[M.MFA[0]][0]}) and a code from the user’s phone (${M.FACTORS[M.MFA[1]][0]}): a stolen password alone is not enough.</p>`,
    cam: { target: [ST.factors + 0.2, 1.0, 0], az: -4, el: 18, dist: 44 }, lit: 'mfa', look: {}, scene: 'factors',
    fig: 'Four kinds of factor; two to open',
  },
  {
    kicker: '4.2', title: 'Login settings', sub: 'complexity, length, age, history, lockout',
    body: `
      <p class="lede">Login settings are configured on the device. Each makes a password attack slower or shorter-lived.</p>
      <p><b>Complexity</b>: a new password must include at least one character from each set: uppercase (A–Z), lowercase (a–z), digits (0–9) and the ${M.SPECIAL.length} special characters. More sets mean more possibilities per character. For ${M.LEN12} characters, and an offline tool at a hypothetical ${M.sci(M.RATE12)} guesses a second:</p>
      ${tbl(['sets', 'characters', `${M.LEN12}-character passwords`, 'to try them all'], setRows)}
      <p><b>Minimum length</b>: each extra character multiplies the possibilities again. With all ${M.SETS[3][1]} characters:</p>
      ${tbl(['length', 'passwords', 'to try them all'], lenRows)}
      <p><b>Maximum password age</b> prompts a change every so many days, often ${M.LOCKOUT.age.join(' or ')}; that can shut out an adversary holding an old password, though some national standards recommend against forced changes, which teach patterns like PasswordFall2028. <b>Password history</b> stores the previous ${M.LOCKOUT.history.join('–')} hashes so a user can’t reuse one. <b>Lockout</b> locks the account for a period after ${M.LOCKOUT.after.join('–')} invalid attempts, which stops an adversary from guessing endlessly online.</p>`,
    cam: { target: [ST.settings + 0.2, 1.6, 0], az: -4, el: 8, dist: 40 }, lit: 'bars12', look: {}, scene: 'settings',
    fig: 'Possible passwords, by sets and by length',
  },
  {
    kicker: '4.3', title: 'Device security policies', sub: 'managerial controls',
    body: `
      <p class="lede">Policies are <b>managerial controls</b>: written rules for how an organization’s devices are used.</p>
      <p>An <b>acceptable use policy</b> describes what users are permitted, prohibited or required to do on the organization’s devices: blocking specific sites or types of site (social media, gaming), requiring software to be kept updated, allowing peripheral devices, prohibiting external drives or media.</p>
      <p>A <b>password policy</b> sets the requirements for passwords: a minimum or maximum length; a minimum or maximum time a user may keep a password; a prohibition on reuse; rules for construction (no dictionary words, character-set requirements); and a suggestion to use secure password management tools instead of writing passwords down.</p>
      <p>A <b>software installation policy</b> says what software, if any, users may install, usually with a process to request software their role needs: a prohibition on installing, a request process, a list of approved software.</p>
      <p>The figure shows one of each (hypothetical). A policy says what must happen; technical controls such as login settings and the host firewall are how a device enforces it.</p>`,
    cam: { target: [ST.policy, 1.6, 0], az: -4, el: 8, dist: 54 }, lit: 'pol1', look: {}, scene: 'policy',
    fig: 'Three policies',
  },
  {
    kicker: '4.3', title: 'Anti-malware and updates', sub: 'signatures, quarantine and patches',
    body: `
      <p class="lede"><b>Anti-malware software</b> (sometimes called antivirus software) quarantines and removes malware that can corrupt, spy on or destroy a system.</p>
      <p>Malware contains indicators that make it detectable, called <b>signatures</b>. The software keeps a database of malware signatures, periodically scans the device’s files, and checks each against the database; a match is quarantined and removed. In the figure (hypothetical) the signature is a file’s SHA-256 hash: of ${M.FILES14.length} files, ${M.BAD14.filter(Boolean).length} match (${list(M.FILES14.filter((_, i) => M.BAD14[i]).map(f => c(f[0])))}) and go to quarantine.</p>
      <p>When vulnerabilities are found in an operating system or software, the vendor fixes them and sends an <b>update</b>; a small update is a <b>patch</b>. Keeping the operating system and applications updated to the most recent version prevents adversaries from taking advantage of a <b>known</b> vulnerability.</p>
      <p>On the right of the figure the same exploit reaches two laptops: one still on version ${M.PATCH.old}, which it takes over, and one patched to ${M.PATCH.fixed}, where the hole it needs is gone.</p>`,
    cam: { target: [ST.antimal - 0.6, 0.8, 0], az: -4, el: 20, dist: 58 }, lit: 'scanner', look: {}, scene: 'antimal',
    fig: 'A signature scan; a patched and an unpatched laptop',
  },
  {
    kicker: '4.3', title: 'Host-based firewalls', sub: 'rules in order, first match wins',
    body: `
      <p class="lede">A <b>host-based firewall</b> allows or denies traffic into or out of a single device, an extra layer of security in case the host is on a compromised network.</p>
      <p>It is software on the device that follows a set of rules, an <b>ACL</b>, like a network firewall. Rules are applied <b>in order, and the first rule that matches</b> decides. Rules can allow or deny by source or destination port or IP address, service, protocol or application. The figure’s laptop (hypothetical, ${M.HOST15}):</p>
      ${pre(M.RULES15.map((r, i) => `${i + 1}  ${rule(r)}`))}
      ${tbl(['packet', 'first match', 'result'], fwRows)}
      <p>The SSH packet from ${M.PKTS15[2][3]} is not stopped by rule 2, which it fails to match; it falls through to the default deny. A host firewall can also block <b>outbound</b> traffic: rule 1 stops outbound FTP, so an adversary with remote access cannot use FTP to exfiltrate a file to their server.</p>
      <p>Host firewalls should always block the ports and services a device doesn’t need.</p>`,
    cam: { target: [ST.fw, 0.8, 0], az: -4, el: 18, dist: 50 }, lit: 'acl', look: {}, scene: 'fw',
    fig: 'An ACL read top-down',
  },
  {
    kicker: '4.4', title: 'Indicators of compromise', sub: 'what logs and files reveal',
    body: `
      <p class="lede">Computing systems log system processes and settings, login attempts, file download attempts and user actions. Logs can be used to reconstruct the circumstances leading up to and during an incident.</p>
      <p>An <b>indicator of compromise (IoC)</b> is evidence that an adversary has compromised a device or network. <b>Authentication logs</b> record every attempted login, so their analysis can reveal attempted attacks. The figure shows one example of each kind (hypothetical):</p>
      <p><b>Host-based IoCs</b>, found in logs and configuration settings: unusual files created or modified, unexpected processes or services, unauthorized changes to configuration settings, unauthorized software installation or update.</p>
      <p><b>File-based IoCs</b>, found in files, usually executables: a file whose hash matches known malware (here ${c(M.IOC_FILE.name)}, ${c(M.short(M.IOC_FILE.hash, 16))}), file names known to be created by certain malware, file paths associated with malicious activity.</p>
      <p><b>Behavior-based IoCs</b>, found in authentication and access logs: multiple failed login attempts, unusual login times or locations, unauthorized attempts to access sensitive data, attempts to elevate privileges.</p>`,
    cam: { target: [ST.ioc, 1.4, 0], az: -4, el: 8, dist: 54 }, lit: 'ioc_file', look: {}, scene: 'ioc',
    fig: 'Host, file and behavior indicators',
  },
  {
    kicker: '4.4', title: 'Choosing a detection method', sub: 'performance, cost, criticality',
    body: `
      <p class="lede">Detection tools use a device’s memory and processing power, so choosing one weighs <b>performance</b>, <b>cost</b> and the <b>sensitivity or criticality</b> of the device.</p>
      <p><b>Anomaly-based</b> tools use more resources than <b>signature-based</b> ones. In the figure (hypothetical units) a signature tool needs ${M.TOOLS17.signature} and an anomaly tool ${M.TOOLS17.anomaly}: the server and laptop can run either, the phone only the signature tool, and the thermostat neither, as with many embedded devices.</p>
      <p><b>Cost</b>: software licenses for every device to be monitored. Some organizations buy <b>endpoint detection and response (EDR)</b> from a third party: expensive, but a unified approach across the organization’s devices, typically with a centralized alert platform.</p>
      <p><b>Criticality</b>: devices that store sensitive data or provide critical services are more likely targets and benefit from a <b>hybrid</b> model, both methods, when possible: the server in the figure.</p>
      <p>Evaluating a method’s impact: signature detection is <b>faster</b>, and resource-hungry tools degrade a device’s performance. Signature detection has a <b>low rate of false positives</b> but is <b>easier for adversaries to bypass</b>. And by the <b>phase</b> of an attack, an adversary at a device has already passed physical and network controls; detecting and stopping them there can still protect sensitive data and critical services.</p>`,
    cam: { target: [ST.choose, 1.4, 0], az: -4, el: 10, dist: 42 }, lit: 'ano17', look: {}, scene: 'choose',
    fig: 'What each device can run',
  },
  {
    kicker: '4.4', title: 'Reading an auth log', sub: 'each password attack leaves a pattern',
    body: `
      <p class="lede">Online password attacks can be detected in authentication logs. Offline attacks <b>can’t</b>: they happen on the adversary’s computer.</p>
      <p>The figure’s log (hypothetical host plant-hmi, ${M.LOG18.length} lines) holds one of each pattern:</p>
      ${pre(M.LOG18.map((e, i) => `${String(i + 1).padStart(2)} ${M.logLine(e).replace('Nov 10 ', '').replace(' plant-hmi', '')}`), { r: M.LOG18.map((e, i) => (M.kindOf(e) === 'normal' ? -1 : i)).filter(i => i >= 0) })}
      <p><b>One user, many wrong passwords</b>: lines ${span(linesOf(BF))}, ${BF.fails} failures for ${[...BF.users][0]} from ${BF.ip} in ${BF.span} s, an online attack on one account.</p>
      <p><b>Password spraying</b>: many users trying to log in within seconds of each other from one IP address (or unusual ones). Lines ${span(linesOf(SP))}: ${SP.users.size} accounts from ${SP.ip} in ${SP.span} s.</p>
      <p><b>Credential stuffing</b>: a series of default user:password combinations in quick succession, often from the same IP. Lines ${span(linesOf(CS))}: ${list([...CS.users])} from ${CS.ip} in ${CS.span} s.</p>
      <p><b>A compromised password</b>: an authorized user logging in from an unexpected location or IP, or at an unusual time. Line ${linesOf(UN)[0]}: ${[...UN.users][0]}, accepted at ${M.LOG18.find(e => e.ip === UN.ip).time} from ${UN.ip}. If a user:password hash database is compromised, every password in it must be treated as insecure and all users forced to reset.</p>`,
    cam: { target: [ST.authlog + 2.0, 0.6, 0], az: -2, el: 6, dist: 58 }, lit: 'log18', look: {}, scene: 'authlog',
    fig: 'An auth log, attack by attack',
  },
];

const at = (s, k) => M.T(s, k);
const PW = 'hypothetical';
export const PLATES = {
  portal0: { text: 'The login: a username and the password typed for it.', facts: s => { const l = M.loginAt(at(s, 'login')), t = M.TRY0[l.k]; return [['user', t.u], ['typed', esc(t.p)]]; } },
  hasher0: { text: 'The hash function (SHA-256): the password goes in, a fixed-length digest comes out. The device never stores the password itself.', facts: s => { const t = M.TRY0[M.loginAt(at(s, 'login')).k]; return [['digest', c(M.short(t.h, 16))]]; } },
  table0: { text: `The stored hashes, one per user (${PW} users). The digest of what was typed is compared with the row for that user.`, facts: () => M.STORED0.map(([u, h]) => [u, c(M.short(h))]) },
  lock0: { text: 'The device: it unlocks only if the two hashes match exactly.', facts: s => { const l = M.loginAt(at(s, 'login')); return [['result', l.res > 0.5 ? (M.TRY0[l.k].ok ? 'match: unlocked' : 'no match: locked') : 'comparing']]; } },
  kserver: { text: M.KINDS[0][2][0].toUpperCase() + M.KINDS[0][2].slice(1) + '; typically more processing power and storage than a personal computer.', facts: () => [['kind', 'server']] },
  kpersonal: { text: 'Designed for one person: work and recreation.', facts: () => [['kind', 'personal computer']] },
  khandheld: { text: 'Smaller than a personal computer and battery-powered.', facts: () => [['kind', 'handheld']] },
  kembedded: { text: 'A computer that is part of a machine: slower, cheaper, minimal storage, a specific instruction set. Everyday ones are IoT devices.', facts: () => [['kind', 'embedded (IoT)']] },
  worm: { text: 'A worm spreads from computer to computer by itself, with no human interaction.', facts: s => [['infected', `${M.infected(M.WORM_AT, at(s, 'malware'))} of ${M.NPC}`], ['files opened', 0]] },
  virus: { text: 'A virus must be activated by a user executing or opening a file. The same attachment reaches every computer.', facts: s => [['infected', `${M.infected(M.VIRUS_AT, at(s, 'malware'))} of ${M.NPC}`], ['attachments received', M.NPC]] },
  laptop3: { text: 'A laptop with no BIOS/UEFI password and autorun enabled (hypothetical).', facts: () => [['autorun', 'enabled']] },
  ports: { text: 'Ports on the laptop. Closed ones refuse a probe; an open one lets the adversary connect.', facts: () => M.PORTS.map(([p, nm, o]) => [`${p} ${nm}`, o ? 'open' : 'closed']) },
  probe: { text: 'The adversary’s probes, one port at a time.', facts: s => { const w = M.weakAt(at(s, 'weak')); return [['probing', w.k >= 0 && w.k < M.PORTS.length ? `port ${M.PORTS[w.k][0]}` : '—']]; } },
  usb: { text: 'An external drive carrying malware. With autorun enabled it runs the moment the drive is inserted.', facts: s => [['malware', M.weakAt(at(s, 'weak')).run ? 'running' : 'not yet']] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', 'sensitive data, critical operations']] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', 'weak authentication']] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', 'little impact if exploited']] },
  inputs5: { text: 'Inputs of any length.', facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [['input', esc(M.INPUTS5[k])], ['characters', M.INPUTS5[k].length]]; } },
  hasher5: { text: 'SHA-256: the same instructions for every input.', facts: () => [['output', `${M.HASH_BITS['SHA-256']} bits`]] },
  digest5: { text: 'The digest: always 64 hexadecimal digits. Red digits differ from the digest of “apple”.', facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [['digits changed', `${M.DIFF5[k].length} of 64`]]; } },
  bins6: { text: `The ${M.TOY_OUT} outputs of a ${M.TOY_BITS}-bit toy hash.`, facts: () => [['outputs', `2^${M.TOY_BITS} = ${M.TOY_OUT}`]] },
  balls6: { text: 'Words dropped into the output their hash names. The first to land on a taken output is a collision (red).', facts: s => { const n = M.collideAt(at(s, 'collide')); return [['words in', n], ['first collision', n > M.FIRST6 ? `${M.WORDS6[M.FIRST6]} and ${M.WORDS6[M.PARTNER6]}` : 'none yet']]; } },
  salt7: { text: 'A unique random salt per user, hashed with the password.', facts: () => M.USERS7.map(([u, s]) => [u, c(s)]) },
  table7: { text: 'The stored directory. Without salt, equal passwords show as equal hashes (red).', facts: s => { const st = M.saltAt(at(s, 'salt')); return [['salted', st.salted ? 'yes: hashes differ' : 'no: hashes equal']]; } },
  portal8: { text: `An online attack: guesses at a live login portal. The account locks after ${M.LOCK} invalid attempts.`, facts: s => [['tried', `${M.triedOnline(at(s, 'onoff'))} of ${M.GUESS8.length}`], ['locked', M.triedOnline(at(s, 'onoff')) >= M.LOCK ? 'yes' : 'no']] },
  offline8: { text: 'An offline attack: the stolen hash on the adversary’s own computer. Nothing locks; every guess is hashed and compared.', facts: () => [['stolen hash', c(M.short(M.HASH8))], ['match', `guess ${M.HIT8 + 1}`]] },
  spray9: { text: `Password spraying: one common password (“${M.SPRAY.pw}”) against many accounts, once each.`, facts: () => [['accounts', M.SPRAY.users.length], ['worked for', M.SPRAY.weak]] },
  stuff9: { text: 'Credential stuffing: default (or stolen) user:password pairs tried on one device.', facts: () => [['pairs', M.STUFF.pairs.length], ['worked', c(M.STUFF.pairs[M.STUFF.works].join(':'))]] },
  rainbow: { text: 'A rainbow table: common passwords hashed in advance, sorted by hash so a lookup is quick.', facts: () => [['passwords', M.DICT10.length]] },
  captured: { text: 'Hashes captured from a breached database, looked up one at a time; the last is salted.', facts: s => { const k = M.crackAt(at(s, 'crack')).k, b = M.BREACH10[k]; return [['looking up', b ? b.u : 'a salted hash'], ['found', b ? (M.look10(b.h) ?? 'not in the table') : 'not in the table']]; } },
  f_knowledge: { text: M.FACTORS[0][1] + ': ' + M.FACTORS[0][2] + '.', facts: () => [['factor', 'knowledge']] },
  f_possession: { text: M.FACTORS[1][1] + ': ' + M.FACTORS[1][2] + '.', facts: () => [['factor', 'possession']] },
  f_biometric: { text: M.FACTORS[2][1] + ': ' + M.FACTORS[2][2] + '.', facts: () => [['factor', 'biometric']] },
  f_location: { text: M.FACTORS[3][1] + ': ' + M.FACTORS[3][2] + '.', facts: () => [['factor', 'location']] },
  mfa: { text: 'Multifactor authentication: the door needs two separate factors, a password and a phone code.', facts: s => { const f = M.factorsAt(at(s, 'factors')); return [['factors given', (f.one > 0.5) + (f.two > 0.5)], ['door', f.open > 0.5 ? 'open' : 'shut']]; } },
  bars12: { text: `How many ${M.LEN12}-character passwords there are as character sets are added (height: the number of digits in that count).`, facts: () => M.SETS.map(([nm, n]) => [nm, M.sci(n ** M.LEN12)]) },
  lens12: { text: 'How many passwords there are as the length grows, with all 94 characters.', facts: () => M.LENS12.map(L => [`${L} characters`, M.sci(94 ** L)]) },
  pol0: { text: 'Acceptable use: what is permitted, prohibited or required on the organization’s devices.', facts: () => [['rules', M.POLICIES[0][1].length]] },
  pol1: { text: 'Password: length, age, reuse, construction, and password managers.', facts: () => [['rules', M.POLICIES[1][1].length]] },
  pol2: { text: 'Software installation: what users may install, and how to request more.', facts: () => [['rules', M.POLICIES[2][1].length]] },
  scanner: { text: 'The scan: each file’s signature (its hash) compared with the database.', facts: s => { const k = M.antimalAt(at(s, 'antimal')).k; return [['scanning', k >= 0 && k < M.FILES14.length ? c(M.FILES14[k][0]) : '—']]; } },
  sigdb: { text: 'The signature database: hashes of known malware.', facts: () => M.SIG14.map((h, i) => [`${i + 1}`, c(M.short(h))]) },
  quar: { text: 'Quarantine: matching files are isolated, then removed.', facts: () => [['quarantined', M.BAD14.filter(Boolean).length]] },
  patch: { text: `The same exploit against version ${M.PATCH.old} (unpatched) and ${M.PATCH.fixed} (patched).`, facts: () => [['unpatched', 'taken over'], ['patched', 'unaffected']] },
  acl: { text: 'The ACL, read from the top. The first rule that matches the packet decides; the last rule denies everything else.', facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['packet', pk(M.PKTS15[k])], ['first match', `rule ${M.FW15[k] + 1}: ${M.RULES15[M.FW15[k]][0]}`]]; } },
  hostfw: { text: `The host firewall around one laptop, ${M.HOST15}: it filters traffic in and out.`, facts: () => [['host', M.HOST15]] },
  pkts15: { text: 'Packets in and out. Allowed ones pass (blue); denied ones stop at the firewall (red).', facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['result', M.RULES15[M.FW15[k]][0]]]; } },
  ioc_host: { text: 'Host-based: found in logs and configuration settings.', facts: () => M.IOCS[0][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  ioc_file: { text: 'File-based: found in files, usually executables.', facts: () => [['file', c(M.IOC_FILE.name)], ['hash', c(M.short(M.IOC_FILE.hash))], ['known malware', M.KNOWN16.includes(M.IOC_FILE.hash) ? 'yes' : 'no']] },
  ioc_behavior: { text: 'Behavior-based: found in authentication and access logs.', facts: () => M.IOCS[2][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  dev17: { text: 'Four devices and the resources each can spare for a detection tool (hypothetical units).', facts: () => M.DEV17.map(([, nm, cap]) => [nm, cap]) },
  sig17: { text: `A signature-based tool: ${M.TOOLS17.signature} units. Faster, few false positives, easier to bypass.`, facts: () => [['runs on', list(M.DEV17.filter(d => d[2] >= M.TOOLS17.signature).map(d => d[1]))]] },
  ano17: { text: `An anomaly-based tool: ${M.TOOLS17.anomaly} units. More resources, catches what has no signature.`, facts: () => [['runs on', list(M.DEV17.filter(d => d[2] >= M.TOOLS17.anomaly).map(d => d[1]))]] },
  log18: { text: 'The auth log, line by line. Red lines belong to an attack pattern.', facts: s => { const n = M.authAt(at(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return [['line', n], ['pattern', M.kindOf(e)]]; } },
  tally: { text: 'Attempts grouped by source IP: failures, accounts tried, seconds from first to last.', facts: () => M.IP18.filter(r => r.kind !== 'normal').map(r => [r.ip, (r.users.size > 1 ? `${r.kind}: ${r.fails} failed, ${r.users.size} accounts` : `${r.kind}: ${r.fails} failed, 1 account`)]) },
};
