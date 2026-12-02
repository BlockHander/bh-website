// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const r0 = Math.round;
const H = `${M.HIGH[0]}–${M.HIGH[1]}%`;
const S = M.STORE, L = M.LOCK;
const sup = n => [...String(n)].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10${sup(e)}`; };
const span = M.span;
const pwRows = M.PWS.map(p => [`<code>${p}</code>`, p.length, `${M.poolOf(p)}${sup(p.length)} ≈ ${sci(M.combos(p))}`, span(M.worst(p))]);
const procRows = M.PROCS.map(([n, c, r]) => [n, `${c}%`, `${r.toFixed(1)} GB`]);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Managing my connections', sub: 'one device: fixing it, connecting it, securing it',
    body: `
      <p class="lede">You open your laptop to finish a project and stream a show. Apps are slow and the video keeps buffering. Where do you start?</p>
      <p>Not by guessing. The figure checks the laptop’s readings one at a time: CPU ${M.G0.cpu}%, RAM ${M.G0.ram}%, free storage ${M.G0.free}%, Wi-Fi ${M.G0.bars} of 4 bars (hypothetical). Only RAM is out of range. Closing the apps that are not needed brings it to ${M.G0.ramFixed}%, and the video plays.</p>
      <p>That is the shape of this chapter: find the root cause with diagnostic tools, fix it with the simplest solution that works, and confirm the fix.</p>
      <p>This is Unit 1 of AP Networking, <b>Managing My Connections</b>, the first of four. Each unit widens the scale: one device here, then a small office or home network that several people share (Unit 2), a network of many connections (Unit 3), and the global connections between networks (Unit 4). Each unit troubleshoots, configures and secures at its own scale.</p>
      <p>Unit 1 has four topics: troubleshooting a device (1.1), connecting it to a wireless network and getting the most out of it (1.2), what can go wrong with its security (1.3), and locking it down (1.4).</p>`,
    cam: { target: [ST.device - 0.9, 3.4, 0], az: -4, el: 22, dist: 50 }, lit: 'gauges0', look: {}, scene: 'device',
    fig: 'A sluggish laptop, checked',
  },
  {
    kicker: '1.1', title: 'The troubleshooting process', sub: 'gather, theorize, rank, implement, verify',
    body: `
      <p class="lede">Users often run into devices and networks that are slow or will not connect. The cause is rarely obvious, because a computer and its network are many layers of hardware and software that depend on each other.</p>
      <p><b>Quick fixes first.</b> Many problems go away with simple, well-known fixes such as restarting or checking physical connections. Try them before launching the full process: it saves time, effort and resources.</p>
      <p><b>1. Gather information</b> to identify the issue: what users report, what stopped working, and the circumstances under which it happens.</p>
      <p><b>2. Establish a theory of probable cause</b> with diagnostic tools and techniques. Narrowing the cause narrows the solutions. Many devices have built-in troubleshooting tools that check settings.</p>
      <p><b>3. Rank the potential solutions</b> by time, difficulty and expense, and test simple, nondisruptive ones first:</p>
      ${tbl(['solution', 'time', 'difficulty', 'expense'], M.RANKED)}
      <p><b>4. Implement</b> the chosen solution, then <b>5. verify</b> that the device or system is functioning normally.</p>
      <p>If it is not, there may be <b>more than one issue</b>, or the root cause was misidentified. Keep going: implement the next solution, <b>document</b> each step, verify again. In the figure, moving closer to the access point is not enough; a console’s large update was also eating the bandwidth.</p>`,
    cam: { target: [ST.process, 4.0, 0], az: -4, el: 24, dist: 42 }, lit: 'case', look: {}, scene: 'process',
    fig: 'Troubleshooting one case',
  },
  {
    kicker: '1.1', title: 'AI as a troubleshooting tool', sub: 'helpful, and always checked',
    body: `
      <p class="lede">AI tools can make troubleshooting faster, but they work <b>alongside</b> traditional diagnostic methods and human judgment, not instead of them.</p>
      <p>An AI tool can be used to:</p>
      <ul>
        <li><b>suggest potential causes</b> from error messages and patterns in what users report;</li>
        <li><b>identify appropriate solutions</b> by analyzing diagnostic data, error messages and system behavior;</li>
        <li><b>help implement solutions</b> for common issues, with suggestions and ways to verify them based on diagnostic data.</li>
      </ul>
      <p>In the figure (hypothetical) a photo editor freezes, and the readings show the drive has ${r0(M.FREE_PCT)}% free (${S.free} GB of ${S.size} GB). The AI tool reads the error messages and readings and suggests low storage as the cause, with a fix: delete temporary files and move photos to cloud storage.</p>
      <p>A suggestion is not a fix until it is <b>verified by hand</b>. After freeing ${S.temp} GB of temporary files and moving ${S.moved} GB of photos, the drive has ${S.after} GB free, ${r0(M.AFTER_PCT)}%, and the person confirms that the editor opens files normally.</p>`,
    cam: { target: [ST.ai, 3.4, 0.6], az: -4, el: 14, dist: 46 }, lit: 'aitool', look: {}, scene: 'ai',
    fig: 'An AI suggestion, verified',
  },
  {
    kicker: '1.1', title: 'CPU and RAM', sub: 'reading a task manager',
    body: `
      <p class="lede">Common issues on endpoint devices: slow or no network connectivity, files slow to open, and applications that are slow to respond, freeze or crash.</p>
      <p>Common solutions often fix them: <b>restart the device</b>, <b>close unnecessary applications</b>, or <b>disconnect and reconnect to the network</b>. If not, gather diagnostic information.</p>
      <p>High <b>CPU</b> (central processing unit, the processor) or <b>RAM</b> (random access memory, short-term memory) use can make applications slow or unresponsive. A <b>task manager</b> shows how much each process uses:</p>
      <ul>
        <li>CPU use sustained above ${H}: the processor is overloaded.</li>
        <li>RAM use sustained above ${H}: little of the short-term memory that keeps applications running smoothly is left.</li>
      </ul>
      <p>In the figure (a hypothetical laptop with ${M.RAM_GB} GB of RAM) a video editor has stopped responding:</p>
      ${tbl(['process', 'CPU', 'RAM'], procRows)}
      <p>Together: CPU ${M.CPU_ALL}%, RAM ${M.RAM_ALL} GB of ${M.RAM_GB} GB, ${M.RAM_ALL_PCT}%. The fix for high CPU is to <b>end high-usage or unresponsive tasks</b>. Ending the editor leaves CPU ${M.CPU_END}% and RAM ${M.RAM_END} GB, ${r0(M.RAM_END_PCT)}%.</p>
      <p>Solutions for high RAM use include deleting temporary files, and <b>installing more RAM</b> if the problem persists.</p>`,
    cam: { target: [ST.taskmgr - 0.6, 3.8, 0], az: -4, el: 14, dist: 34 }, lit: 'cpu', look: {}, scene: 'taskmgr',
    fig: 'A task manager',
  },
  {
    kicker: '1.1', title: 'Storage, signal and heat', sub: 'three more causes, and their fixes',
    body: `
      <p class="lede">Not every slowdown is the processor. Three more readings to check, each with its own fixes.</p>
      <p><b>Storage.</b> Too little free storage slows file access and degrades applications. System storage below <b>${M.LOW_STORE}%</b> free means the device may not have enough space to perform reliably. Fixes: delete temporary and unused files and applications; move files to external or cloud storage; install more storage if the problem persists.</p>
      <p><b>Wireless signal.</b> A weak signal, or a dropped connection to the access point, makes apps fail to load content or sync data. The <b>network icon</b> in the notification bar shows signal strength and connection status. Fixes: verify the network name and password; move closer to the wireless access point. In the figure the bars fall as the laptop moves away (distances hypothetical).</p>
      <p><b>Heat.</b> An overheating device can slow down, shut down unexpectedly or lose connectivity to protect itself. Causes: poor ventilation, a processor overloaded for a long time, a hot or sunny place. Many devices warn about temperature or reduce performance to cool down. Fixes: check for proper ventilation, end high-usage tasks, move the device somewhere cooler or out of direct sunlight.</p>
      <p>After any fix, <b>verify</b>: applications respond normally, and the internet and network resources are reachable.</p>`,
    cam: { target: [ST.meters + 0.2, 3.8, 0.6], az: -4, el: 22, dist: 46 }, lit: 'signal', look: {}, scene: 'meters',
    fig: 'Storage, signal, heat',
  },
  {
    kicker: '1.2', title: 'Joining a wireless network', sub: 'adapter, SSID, password, check',
    body: `
      <p class="lede">Four steps take a device onto a wireless network, and the last one is a check.</p>
      <p><b>1. Enable wireless.</b> Turn Wi-Fi on, or make sure the wireless adapter is active.</p>
      <p><b>2. Find the network.</b> You need its name, the <b>service set identifier (SSID)</b>, and its password if it has one. The available networks are listed in the device’s network settings, often opened from the notification area or the settings menu. Connect only to <b>trusted</b> networks: unknown or unprotected ones may let others reach your data or device.</p>
      <p><b>3. Connect.</b> Select the SSID from the list. If the network is protected, the device asks for its password. Passwords are <b>case-sensitive</b>: in the figure “${M.WRONG}” is refused and “${M.PASS}” is accepted.</p>
      <p><b>4. Verify.</b> Check the network icon for errors, and confirm that you can reach the internet and network resources.</p>`,
    cam: { target: [ST.join + 0.2, 3.8, 0], az: -4, el: 20, dist: 36 }, lit: 'ssids', look: {}, scene: 'join',
    fig: 'Joining HomeNet',
  },
  {
    kicker: '1.2', title: 'Speed for the task', sub: 'bandwidth, signal strength, device performance',
    body: `
      <p class="lede">Working, streaming and gaming ask different things of a device and a network. Users can take steps to improve all three of the things that limit them.</p>
      <p><b>Bandwidth</b> is the amount of data that can move through a network at a given time; it sets how fast a connection is. Users can free up bandwidth by <b>disconnecting other devices</b> and <b>pausing large updates or downloads</b>. In the figure (hypothetical, and simplified to an even split) a ${M.LINK} Mbps connection shared by ${M.SHARE_DEV.length} devices gives each ${M.SHARE_ALL} Mbps; with the update paused and the phone off, the laptop gets ${M.SHARE_FEW} Mbps.</p>
      <p><b>Connection strength</b> matters for reliability: a low signal causes lag. Improve it by moving closer to the router or wireless access point, reducing interference from solid objects such as walls, or switching to a <b>wired Ethernet</b> connection when one is available.</p>
      <p><b>Device processing and storage</b> matter during high-usage tasks. Improve them by closing unused applications and browser tabs, and deleting unused or temporary files and applications.</p>`,
    cam: { target: [ST.share + 1.6, 3.0, 0], az: -4, el: 34, dist: 42 }, lit: 'lanes', look: {}, scene: 'share',
    fig: 'One connection, shared',
  },
  {
    kicker: '1.3', title: 'What an attack costs', sub: 'data, money, reputation, the device itself',
    body: `
      <p class="lede">Digital and physical attacks aim at one thing: <b>unauthorized access</b> to accounts, data or devices.</p>
      <p>Unauthorized access can expose sensitive or personal information: financial records, health data and <b>personally identifiable information (PII)</b>. Exposed data may be leaked or sold.</p>
      <p>Information from compromised accounts or exposed credentials can be used to commit <b>fraud</b>, make purchases or apply for loans. Victims may suffer credit score damage, debt they did not take on, or long-term misuse of their identity.</p>
      <p>For a <b>small business or organization</b>, unauthorized access can damage its reputation and disrupt operations. Leaked client information, unprofessional messages sent from its accounts, or service interruptions lead to lost trust, bad publicity and lost customers.</p>
      <p><b>Malware</b> can make a device behave abnormally, slow down, crash or become unusable. It can let attackers reach files, monitor activity or take remote control of the device. An infected device can also spread malware to other systems, as in the figure.</p>`,
    cam: { target: [ST.attack, 3.2, 0.8], az: -4, el: 30, dist: 44 }, lit: 'stolen', look: {}, scene: 'attack',
    fig: 'Data out, malware in',
  },
  {
    kicker: '1.3', title: 'Security controls', sub: 'a control for each vulnerability',
    body: `
      <p class="lede"><b>Security controls</b> are put in place to mitigate vulnerabilities. Choosing one means knowing the device’s specific vulnerability and what it could lead to.</p>
      ${tbl(['vulnerability', 'controls'], [
        ['weak authentication', 'strong passwords that are harder to guess; <b>multifactor authentication (MFA)</b>, which adds layers beyond the password; <b>biometrics</b>, such as fingerprint scans and facial recognition, which use unique physical characteristics'],
        ['phishing', 'email filtering to block malicious messages; training users to detect and report phishing'],
        ['shoulder surfing', 'privacy screens that make a display visible only from directly in front; screens positioned away from high-traffic areas'],
        ['malware', 'antivirus and antimalware software, installed and regularly updated; operating systems and applications kept updated to patch known vulnerabilities'],
      ])}
      <p><b>Phishing</b> is an adversary sending deceptive communications, such as spoofed emails, fake websites or urgent messages, to trick users into revealing credentials or downloading malware.</p>
      <p><b>Shoulder surfing</b> is someone without authorization watching or recording a user’s screen or keyboard to gather information.</p>
      <p>In the figure, without controls every threat reaches the laptop. With one control in place for each, each threat is stopped.</p>`,
    cam: { target: [ST.controls - 2.0, 3.2, 0], az: -4, el: 34, dist: 46 }, lit: 'walls', look: {}, scene: 'controls',
    fig: 'Four threats, four controls',
  },
  {
    kicker: '1.4', title: 'Strong passwords', sub: 'complexity and length',
    body: `
      <p class="lede">A <b>complex</b> password uses at least one character from each of the four character sets often required: uppercase letters (A–Z, ${M.SETS.upper.length}), lowercase letters (a–z, ${M.SETS.lower.length}), digits (0–9, ${M.SETS.digit.length}) and special characters (<code>${M.SETS.special.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>, ${M.SETS.special.length}).</p>
      <p>Passwords with characters from every set are far harder to guess than ones from only one or two sets. A <b>minimum length</b> means every password has at least a certain number of characters. The longer and more complex a password, the longer an automated tool takes to find it.</p>
      <p>The figure counts it. A password of length <i>n</i> drawn from <i>s</i> possible characters has <i>s</i><sup><i>n</i></sup> combinations. Against a hypothetical tool trying ${sci(M.RATE)} guesses a second, the worst case:</p>
      ${tbl(['password', 'length', 'combinations', 'worst case'], pwRows)}
      <p>One more rule: strong passwords do not include <b>common or easily guessed words</b> or personal information such as birth dates, pet names or usernames. “sunshine” is a common word, so a tool guessing from word lists finds it at once, long before the ${span(M.worst('sunshine'))} its letters allow.</p>`,
    cam: { target: [ST.pw - 2.0, 3.0, 0], az: -2, el: 8, dist: 36 }, lit: 'pwbars', look: {}, scene: 'pw',
    fig: 'Combinations, by password',
  },
  {
    kicker: '1.4', title: 'Lockouts and passphrases', sub: 'slowing the guesser down',
    body: `
      <p class="lede">A <b>lockout period</b> after a certain number of invalid login attempts stops an adversary from guessing passwords continuously.</p>
      <p>Many organizations lock an account after ${M.LOCK_RANGE[0]}–${M.LOCK_RANGE[1]} invalid attempts. The lockout duration varies. In the figure (hypothetical) the account locks after ${L.after} misses for ${L.minutes} minutes, so a guesser gets at most ${L.after} × ${24 * 60 / L.minutes} = ${M.PER_DAY} guesses a day. Trying all ${M.PIN.toLocaleString('en-US')} four-digit PINs would take up to ${(M.PIN / M.PER_DAY).toFixed(1)} days, instead of seconds.</p>
      <p>The tool in the figure tries common passwords and the user’s own name first, which is why passwords must not contain them.</p>
      <p>A <b>passphrase</b> is a sequence of words, or a sentence, that is easy for the user to remember but hard for an adversary to guess, such as “${M.PWS[M.PWS.length - 1]}”. Passphrases are usually longer than passwords, which increases the total number of possible combinations and makes them more resistant to automated attacks (the last row of the previous page’s table).</p>`,
    cam: { target: [ST.lock, 3.8, 0], az: -4, el: 18, dist: 38 }, lit: 'padlock', look: {}, scene: 'lock',
    fig: 'Locked after five misses',
  },
  {
    kicker: '1.4', title: 'Safe habits on every account', sub: 'phishing, networks, updates, reuse, defaults, settings',
    body: `
      <p class="lede">Device- and account-level habits that prevent phishing, credential compromise and data loss.</p>
      <p><b>Phishing.</b> Verify message sources and be careful with emails or messages, especially ones asking for sensitive information: check the sender’s email address, <b>hover over links</b> to see where they go before clicking, and contact organizations directly through their official websites or phone numbers.</p>
      <p><b>Untrusted networks.</b> Use secure connections for sensitive data: connect through secure networks such as a <b>virtual private network (VPN)</b>, avoid unknown public networks, and make sure websites use <b>HTTPS</b>, which encrypts traffic.</p>
      <p><b>Updates.</b> Keep software (applications and operating systems) and <b>firmware</b> (embedded software that controls hardware components) current, and enable automatic updates, so known vulnerabilities are patched.</p>
      <p><b>Reuse.</b> Use a strong, <b>unique password for each account</b>, so one compromised set of credentials opens nothing else. In the figure the game site is breached: with the same password everywhere, its leaked password opens the email and the bank too.</p>
      <p><b>Defaults.</b> Change default usernames and passwords during setup, on routers and cameras especially. Internet of Things (IoT) devices, such as smart speakers and thermostats, often ship with insecure default settings.</p>
      <p><b>Settings.</b> Enable MFA; enable a screen lock with a strong PIN, password or biometric; turn off automatic connection to open or public wireless networks; turn off application permissions when they are not in use.</p>`,
    cam: { target: [ST.reuse - 0.8, 3.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'leak', look: {}, scene: 'reuse',
    fig: 'One breach, three accounts',
  },
  {
    kicker: '1.4', title: 'Securing a wireless network', sub: 'encryption, WPS, SSID, password',
    body: `
      <p class="lede">Wireless networks are convenient, but anyone in range can try to join them or capture what they carry: unauthorized access and data interception.</p>
      <p><b>Encrypting</b> data before it is sent makes captured data much harder for an adversary to read. Configure the router or wireless access point for the <b>highest level of encryption available</b>:</p>
      ${tbl(['security mode', 'use it?'], M.MODES.map(([m, ok], i) => [m, ok ? (M.MODE_NOTE[i] === 'recommended' ? '<b>recommended</b>' : 'the minimum requirement') : 'no: insecure']))}
      <p><b>Wi-Fi Protected Setup (WPS)</b> should be disabled.</p>
      <p>A <b>unique SSID</b> and strong authentication keep unauthorized users from getting in by compromising passwords, and a password-protected network should have a <b>long, complex and unique</b> password.</p>
      <p>In the figure an eavesdropper captures a copy of the same traffic under each mode in turn. With no encryption, or with WEP or WPA, the login inside can be read; with WPA2 or WPA3 the copy is noise.</p>`,
    cam: { target: [ST.wpa - 0.8, 4.0, 0.4], az: -4, el: 22, dist: 44 }, lit: 'wpaset', look: {}, scene: 'wpa',
    fig: 'Encrypted, or not',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  laptop0: { text: 'The device with the problem: apps slow to respond and a video that keeps buffering.', facts: s => [['now', M.deviceAt(at(s, 'device')).spin ? 'buffering' : 'playing smoothly']] },
  ap0: { text: 'The wireless access point the laptop connects through. Its signal is fine here: 3 of 4 bars.', facts: () => [['Wi-Fi', `${M.G0.bars} of 4 bars`]] },
  gauges0: { text: `Diagnostic readings, checked one at a time. CPU and RAM are high when sustained above ${H}; storage is low below ${M.LOW_STORE}% free.`, facts: s => { const f = M.deviceAt(at(s, 'device')).fix; return [['CPU', `${M.G0.cpu}%`], ['RAM', `${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * f)}%`], ['free storage', `${M.G0.free}%`]]; } },
  steps: { text: 'Quick fixes first; then gather information, establish a theory of probable cause, rank the solutions, implement one, verify.', facts: () => [['steps', M.STEPS.length - 1], ['before them', 'quick fixes']] },
  case: { text: 'One case worked through the process: a video that keeps buffering. It has two causes.', facts: s => { const p = M.processAt(at(s, 'process')); return [['step', M.STEPS[p.at]], ['last note', M.NOTES[Math.max(0, p.notes - 1)]]]; } },
  notes: { text: 'Documentation: every step taken and its result, so the next solution starts from what is known.', facts: s => [['notes', `${Math.min(M.processAt(at(s, 'process')).notes, M.NOTES.length)} of ${M.NOTES.length}`]] },
  loopback: { text: 'If verification fails: there may be more than one issue, or the cause was misidentified. Implement the next solution and verify again.', facts: () => [['second cause', 'a large update on another device']] },
  log: { text: 'Diagnostic data: error messages and readings, the input an AI tool works from.', facts: () => [['free storage', `${r0(M.FREE_PCT)}%`]] },
  aitool: { text: 'An AI tool suggests a likely cause and a solution from the diagnostic data. It assists; it does not decide.', facts: () => [['suggested cause', 'low storage']] },
  human: { text: 'Human judgment: the suggested fix is applied and checked by hand before the case is closed.', facts: () => [['free storage after', `${r0(M.AFTER_PCT)}%`], ['verified', 'by a person']] },
  procs: { text: 'A task manager lists every running process and the CPU and RAM it uses. Select one and end the task.', facts: s => { const t = M.taskAt(at(s, 'taskmgr')); return [['VideoEdit', t.on > 0.02 ? 'not responding' : 'ended']]; } },
  cpu: { text: `CPU use: sustained above ${H}, the processor is overloaded. Fix: end high-usage or unresponsive tasks.`, facts: s => [['CPU', `${r0(M.taskAt(at(s, 'taskmgr')).cpu)}%`]] },
  ram: { text: `RAM use: sustained above ${H}, little short-term memory is left. Fixes: delete temporary files; add RAM if it persists.`, facts: s => [['RAM', `${r0(M.taskAt(at(s, 'taskmgr')).ram)}% of ${M.RAM_GB} GB`]] },
  storage: { text: `Free storage below ${M.LOW_STORE}%: slow file access, degraded apps. Fixes: delete temporary and unused files, move files to external or cloud storage, add storage.`, facts: s => [['free', `${r0(M.metersAt(at(s, 'meters')).free)}%`]] },
  signal: { text: 'Signal strength falls with distance and with walls in the way. Fix: move closer to the access point, or verify the network name and password.', facts: s => { const m = M.metersAt(at(s, 'meters')); return [['distance', `${m.d.toFixed(1)} m (hypothetical)`], ['bars', `${m.bars} of 4`]]; } },
  heat: { text: 'Overheating: the device slows or shuts down to protect itself. Fixes: ventilation, end high-usage tasks, a cooler place.', facts: s => [['vent', M.metersAt(at(s, 'meters')).vent > 0.5 ? 'clear' : 'blocked']] },
  ap: { text: 'The access point broadcasts its SSID, the network’s name, for devices to find.', facts: () => [['SSID', M.SSIDS[0][0]], ['protected', 'yes']] },
  ssids: { text: 'Available networks, in the network settings. Pick a trusted one; avoid unknown or open networks.', facts: () => M.SSIDS.map(([n, sec]) => [n, sec ? 'secured' : 'open']) },
  joiner: { text: 'The laptop: wireless adapter on, SSID selected, password entered exactly (case-sensitive), connection verified.', facts: s => { const j = M.joinAt(at(s, 'join')); return [['status', j.verify > 0.5 ? 'connected, verified' : j.wrong > 0.5 ? 'wrong password' : j.on > 0.5 ? 'Wi-Fi on' : 'Wi-Fi off']]; } },
  router1: { text: `The home router and its ${M.LINK} Mbps connection (hypothetical): the bandwidth every device shares.`, facts: () => [['connection', `${M.LINK} Mbps`]] },
  lanes: { text: 'Each active device takes part of the bandwidth. Fewer devices and no large downloads leave more for the task that matters.', facts: s => { const n = M.shareAt(at(s, 'share')).n; return [['active devices', r0(n)], ['laptop’s share', `${r0(M.LINK / n)} Mbps`]]; } },
  hogs: { text: 'The other demands: a console downloading a large update and a phone that does not need the network now.', facts: () => [['fix', 'pause the update, disconnect the phone']] },
  victim: { text: 'The device and the data on it: accounts, files and personal information.', facts: () => M.DATA.map((d, i) => [`${i + 1}`, d]) },
  stolen: { text: 'Copies of the exposed data, leaked or sold, then used for fraud, purchases or loans in the victim’s name.', facts: () => [['harm', 'credit damage, debt, identity misuse']] },
  attacker: { text: 'An adversary with unauthorized access, gained digitally or physically.', facts: () => [['goal', 'accounts, data, devices']] },
  malware: { text: 'Malware: abnormal behavior, slowdowns, crashes; access to files, monitoring, remote control; spread to other systems.', facts: s => [['spread', M.attackAt(at(s, 'attack')).spread > 0.99 ? 'two more devices' : 'not yet']] },
  threats: { text: 'Four common threats to one device.', facts: () => M.THREATS.map(([a], i) => [`${i + 1}`, a]) },
  walls: { text: 'A security control for each vulnerability: chosen by knowing what the vulnerability is and what it could lead to.', facts: () => M.THREATS.map(([a, c]) => [a, c]) },
  protected: { text: 'The device the controls protect.', facts: s => [['controls', M.controlsAt(at(s, 'controls')).walls > 0.5 ? 'in place' : 'none']] },
  charsets: { text: 'The four character sets: a complex password has at least one from each.', facts: () => Object.keys(M.SETS).map(k => [M.SET_NAMES[k], M.SETS[k].length]) },
  pwbars: { text: 'Combinations: the number of characters possible, to the power of the length. Powers of ten: each grid step right is 10¹⁰ times as many.', facts: s => { const p = M.PWS[M.pwAt(at(s, 'pw')).k]; return [['password', p], ['combinations', sci(M.combos(p))], ['worst case', span(M.worst(p))]]; } },
  guesses: { text: 'An automated tool guessing: common passwords and personal details first.', facts: s => [['guesses landed', M.lockAt(at(s, 'lock')).hits]] },
  login: { text: `The login counts invalid attempts and locks after ${L.after}.`, facts: s => [['invalid attempts', `${M.lockAt(at(s, 'lock')).tried} of ${L.after}`]] },
  padlock: { text: `Lockout: no more guesses for ${L.minutes} minutes (hypothetical), so at most ${M.PER_DAY} a day.`, facts: s => [['account', M.lockAt(at(s, 'lock')).locked ? 'locked' : 'open to attempts']] },
  accounts: { text: 'Three accounts. With one password for all, a breach of one is a breach of all; with unique passwords it stops at one.', facts: s => [['passwords', M.reuseAt(at(s, 'reuse')).unique ? 'unique' : 'the same on all three']] },
  leak: { text: 'The password leaked from the breached site, tried by an adversary on the user’s other accounts.', facts: s => [['opens', M.reuseAt(at(s, 'reuse')).unique ? 'the game site only' : 'all three accounts']] },
  air: { text: 'Wireless traffic goes through the air: anyone in range can capture a copy.', facts: () => [['between', 'access point and laptop']] },
  snoop: { text: 'The eavesdropper’s copy: readable when the network is open or uses WEP or WPA, noise under WPA2 or WPA3.', facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['readable', M.MODES[k][1] ? 'no' : 'yes']]; } },
  wpaset: { text: 'The router’s wireless security settings: the highest encryption available (WPA3; at least WPA2), WPS off, a unique SSID, a long complex password.', facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['verdict', M.MODE_NOTE[k]]]; } },
};
