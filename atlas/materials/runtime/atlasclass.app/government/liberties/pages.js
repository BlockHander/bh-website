// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Dates, cases and numbers come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`, y = v => Math.floor(v);
const R = M.RELIG, B = M.BROWN, S = M.SEATS;
const incTable = `<table class="data"><tr><th>right</th><th>case</th><th>year</th></tr>${M.INC.filter(r => ['speech', 'press', 'free exercise', 'establishment', 'exclusionary rule', 'counsel', 'self-incrimination', 'keep and bear arms', 'excessive fines'].includes(r.right)).map(r => `<tr><td>${r.right} (${r.am})</td><td><i>${r.kase}</i></td><td>${r.year}</td></tr>`).join('')}</table>`;
const caseList = list => `<table class="data"><tr><th>case</th><th>what government did</th><th>ruling</th></tr>${list.map(r => `<tr><td><i>${r.name}</i>, ${r.year}</td><td>${r.act}</td><td>${r.out}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Civil liberties and civil rights', sub: 'the Bill of Rights and equal protection',
    body: `
      <p class="lede">A liberty is a limit on what government may do to you. A right is a guarantee that government will treat you as it treats everyone else.</p>
      <p>In the figure, the national government pushes toward the people, one action at a time. Each push is stopped by one of ten tablets: the first ten amendments, the <b>Bill of Rights</b>, ratified ${M.RATIFIED}.</p>
      <p><b>Civil liberties</b> are those protections of the individual against government: to speak, worship, publish, keep arms, and be treated fairly when accused of a crime. <b>Civil rights</b> are protections against discrimination: the guarantee, chiefly in the Fourteenth Amendment’s <b>Equal Protection Clause</b>, that the law treats people alike whatever their race, sex or other group.</p>
      <p>Neither is absolute. The Supreme Court balances each liberty against public order and safety, case by case, and the line moves over time. The chapter takes the First and Second Amendments, how the Bill of Rights came to bind the states, the rights of the accused and privacy, and then the movements that won civil rights, the laws they won, and the cases on equal protection and affirmative action.</p>`,
    cam: { target: [ST.bill, -1.2, 0.3], az: -10, el: 34, dist: 42 }, lit: 'a1', look: {}, scene: 'bill',
    fig: 'Ten limits on government',
  },
  {
    kicker: '3.1', title: 'The Bill of Rights', sub: 'liberties held against the government',
    body: `
      <p class="lede">The Bill of Rights lists what the national government may not do to individuals.</p>
      <p>The Anti-Federalists refused to accept a Constitution without one, and the Federalists promised it. The First Congress proposed the amendments; the states ratified ten of them by ${M.RATIFIED}. Click a tablet to read what it protects.</p>
      <ul>
        <li><b>I–IV</b>: expression and religion, arms, homes, and the person (no unreasonable searches and seizures).</li>
        <li><b>V–VIII</b>: the rights of the accused: due process, no double jeopardy or forced self-incrimination, a speedy public jury trial with a lawyer, no cruel and unusual punishment.</li>
        <li><b>IX</b>: listing some rights does not deny others the people keep. <b>X</b>: powers not delegated to the nation are reserved to the states or the people.</li>
      </ul>
      <p>As written, the Bill of Rights restrained only the national government: “<i>Congress</i> shall make no law …”. The Supreme Court held so in <i>Barron v. Baltimore</i> (1833). Only after the Fourteenth Amendment (1868) did the Court begin, right by right, to hold the states to it (3.7).</p>
      <p>Courts protect these liberties by <b>judicial review</b>: a law that infringes one is struck down. The exam asks you to name the amendment a scenario touches and explain how a case applies it.</p>`,
    cam: { target: [ST.bill, -1.0, 0.5], az: 12, el: 30, dist: 38 }, lit: 'people', look: {}, scene: 'bill',
    fig: 'The first ten amendments',
  },
  {
    kicker: '3.2', title: 'Freedom of religion', sub: 'establishment and free exercise',
    body: `
      <p class="lede">“Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof.”</p>
      <p>Two clauses, pulling opposite ways. The <b>Establishment Clause</b> keeps government from sponsoring or favoring religion (Jefferson’s “wall of separation”). The <b>Free Exercise Clause</b> keeps government from penalizing religious practice. Government must stay in the lane between them: the figure takes each case to where the Court placed it.</p>
      ${caseList(R)}
      <p><b><i>Engel v. Vitale</i></b> (required): even a voluntary, nondenominational prayer written by the state and led in public schools violates the Establishment Clause. <b><i>Wisconsin v. Yoder</i></b> (required): Wisconsin could not force Amish parents to keep their children in school after eighth grade; the Amish way of life outweighed the state’s interest in one or two more years of schooling.</p>
      <p>The Court long tested establishment by <i>Lemon</i>’s three prongs (a secular purpose, a primary effect that neither advances nor inhibits religion, no excessive entanglement). In <i>Kennedy v. Bremerton School District</i> (2022) the Court said it had “long ago abandoned <i>Lemon</i>”: the clause is now read by “reference to historical practices and understandings.” Prep books may still teach <i>Lemon</i>; know it, and know it is no longer the test.</p>`,
    cam: { target: [ST.relig, -0.9, 0], az: -6, el: 30, dist: 38 }, lit: 'estab', look: {}, scene: 'relig',
    fig: 'Between two walls',
  },
  {
    kicker: '3.3', title: 'Freedom of speech', sub: 'symbolic speech, and speech at school',
    body: `
      <p class="lede">The First Amendment protects expression, not just words: wearing, burning or displaying something to make a point is <b>symbolic speech</b>.</p>
      <p>In December 1965 three students in Des Moines, Iowa wore black armbands to school to protest the Vietnam War and were suspended. In <b><i>Tinker v. Des Moines Independent Community School District</i></b> (${M.TINKER.year}, ${M.TINKER.vote}, required) the Court held the suspensions unconstitutional: “It can hardly be argued that either students or teachers shed their constitutional rights to freedom of speech or expression at the schoolhouse gate.”</p>
      <p>The figure’s students carry their armbands through the gate unchanged. A school may restrict student speech only if it would cause a <b>substantial disruption</b> of school or invade others’ rights; a silent armband did neither.</p>
      <p>Later cases drew limits. Schools may punish lewd speech at an assembly (<i>Bethel v. Fraser</i>, 1986), control a school-sponsored newspaper (<i>Hazelwood v. Kuhlmeier</i>, 1988), and punish speech at a school event that promotes illegal drug use (<i>Morse v. Frederick</i>, 2007). Off campus, a school’s power is weaker (<i>Mahanoy Area School District v. B.L.</i>, 2021).</p>
      <p>Outside school, burning the flag in protest is protected (<i>Texas v. Johnson</i>, 1989, 5–4), as is even hateful picketing on a public matter (<i>Snyder v. Phelps</i>, 2011).</p>`,
    cam: { target: [ST.gate, -0.4, 0], az: -22, el: 16, dist: 36 }, lit: 'students', look: {}, scene: 'gate',
    fig: 'Through the schoolhouse gate',
  },
  {
    kicker: '3.3', title: 'When speech may be punished', sub: 'from clear and present danger to imminent lawless action',
    body: `
      <p class="lede">Speech is not absolutely protected. The question is where the line falls, and the Court has moved it.</p>
      <p>In 1917 Charles Schenck mailed leaflets urging men to resist the draft and was convicted under the Espionage Act of 1917. In <b><i>Schenck v. United States</i></b> (1919, required) a unanimous Court upheld the conviction: “The question in every case is whether the words used are used in such circumstances and are of such a nature as to create a <b>clear and present danger</b> that they will bring about the substantive evils that Congress has a right to prevent.” And: “The most stringent protection of free speech would not protect a man in falsely shouting fire in a theatre and causing a panic.”</p>
      <p>That test let government punish a wide zone of speech, red in the figure. Fifty years later, <b><i>Brandenburg v. Ohio</i></b> (1969) narrowed it: advocating force or law-breaking is protected “except where such advocacy is directed to inciting or producing <b>imminent lawless action</b> and is likely to incite or produce such action.” Brandenburg is the current test; <i>Schenck</i>’s is the history the exam asks you to explain.</p>
      <p>Other speech has never been protected, or has less protection: true threats, obscenity, defamation, written (libel) or spoken (slander) (for public officials, only false statements made with “actual malice”, <i>New York Times v. Sullivan</i>, 1964), and fighting words. Government may also set content-neutral <b>time, place and manner</b> rules, such as permits for a march.</p>`,
    cam: { target: [ST.tests, -1.3, 0], az: -8, el: 38, dist: 31 }, lit: 'zone', look: {}, scene: 'tests',
    fig: 'The zone shrinks',
  },
  {
    kicker: '3.4', title: 'Freedom of the press', sub: 'no prior restraint',
    body: `
      <p class="lede">Government may punish some things after they are published. Stopping publication beforehand, a <b>prior restraint</b>, is almost never allowed.</p>
      <p>On ${M.PRESS.dates[0]} the <i>New York Times</i> began publishing the <b>Pentagon Papers</b>, a classified Defense Department history of the Vietnam War. On ${M.PRESS.dates[1]} the Nixon administration got a federal court order stopping the series, arguing it endangered national security. The <i>Washington Post</i> was taken to court too.</p>
      <p>In <b><i>New York Times Co. v. United States</i></b> (${M.PRESS.dates[2]}, ${M.PRESS.vote}, required) the Court ruled for the newspapers in a short unsigned opinion: “Any system of prior restraints of expression comes to this Court bearing a heavy presumption against its constitutional validity,” and the government had not carried its heavy burden. In the figure, the red order comes down between press and readers, and is lifted.</p>
      <p>The case builds on <i>Near v. Minnesota</i> (1931), which first held prior restraint of the press unconstitutional against a state. A free press informs voters and checks government (a <b>watchdog</b>), so the Court sets the bar for stopping it very high; libel and other harms can be dealt with afterwards.</p>`,
    cam: { target: [ST.press, -0.8, 0], az: -12, el: 18, dist: 42 }, lit: 'restraint', look: {}, scene: 'press',
    fig: 'A restraint, lifted',
  },
  {
    kicker: '3.5', title: 'The right to bear arms', sub: 'Heller, McDonald, Bruen, Rahimi',
    body: `
      <p class="lede">“A well regulated Militia, being necessary to the security of a free State, the right of the people to keep and bear Arms, shall not be infringed.”</p>
      <p>For most of US history the Court said little about the Second Amendment. Four cases now define it; the figure lights each square of the grid as its case arrives.</p>
      <ul>
        <li><i>District of Columbia v. Heller</i> (2008, 5–4): an <b>individual</b> right to keep a handgun at home for self-defense, not only for militia service. D.C. is federal, so this bound the national government.</li>
        <li><b><i>McDonald v. Chicago</i></b> (2010, 5–4, required): the right is incorporated through the Fourteenth Amendment and binds states and cities. Chicago’s handgun ban fell.</li>
        <li><i>New York State Rifle &amp; Pistol Association v. Bruen</i> (2022, 6–3): the right extends to carrying a handgun in public; New York could not require “proper cause” for a license. A gun law must be consistent with the nation’s historical tradition of firearm regulation.</li>
        <li><i>United States v. Rahimi</i> (2024, 8–1): upheld the federal law disarming a person under a domestic-violence restraining order. The right is not unlimited; limits with historical analogues stand (blue in the figure).</li>
      </ul>
      <p>The debate is the chapter’s theme in small: individual liberty against public safety, with the Court deciding where history draws the line.</p>`,
    cam: { target: [ST.guns, -1.4, 0], az: -8, el: 36, dist: 32 }, lit: 'gunright', look: {}, scene: 'guns',
    fig: 'Where the right reaches',
  },
  {
    kicker: '3.6', title: 'Liberty and order', sub: 'balancing freedom against public safety',
    body: `
      <p class="lede">Every case on a civil liberty weighs the individual’s freedom against the government’s interest in order and safety.</p>
      <p>The figure drops cases onto a balance, one at a time, on the side that won:</p>
      <table class="data"><tr><th>case</th><th>at stake</th><th>prevailed</th></tr>${M.BAL.map(k => `<tr><td><i>${k.name}</i>, ${k.year}</td><td>${k.t}</td><td>${k.w}</td></tr>`).join('')}</table>
      <p>How much weight government needs depends on the right. A law that restricts speech by its content, or a fundamental right, gets <b>strict scrutiny</b>: it must serve a compelling interest by the narrowest means. Content-neutral rules on time, place and manner get less. For the Second Amendment, <i>Bruen</i> replaced such balancing with a test of history and tradition.</p>
      <p>Two debates the exam names: the <b>Eighth Amendment</b> and the death penalty (struck down as then applied in <i>Furman v. Georgia</i>, 1972; allowed again under new statutes in <i>Gregg v. Georgia</i>, 1976), and whether gun regulation and government collection of <b>digital metadata</b> (Second and Fourth Amendments) promote public safety or infringe individual rights.</p>
      <p>Wartime and emergencies have tipped the balance toward order (<i>Schenck</i>; the Japanese American internment upheld in <i>Korematsu v. United States</i>, 1944). In calmer times the Court has often moved back toward liberty. The exam asks you to explain, for a scenario, which interest a ruling favored and why.</p>`,
    cam: { target: [ST.balance, 0.4, 0], az: -4, el: 8, dist: 34 }, lit: 'balcase', look: {}, scene: 'balance',
    fig: 'The balance tips',
  },
  {
    kicker: '3.7', title: 'Selective incorporation', sub: 'the Bill of Rights, applied to the states',
    body: `
      <p class="lede">The Fourteenth Amendment (1868) says no state shall “deprive any person of life, liberty, or property, without due process of law.” Through that clause the Court has applied most of the Bill of Rights to the states, one right at a time.</p>
      <p>That process is <b>selective incorporation</b>: selective because the Court takes each right in turn, when a case raises it, and asks whether it is fundamental to the American scheme of justice. The figure runs a year across the board; each right lights as its case arrives.</p>
      ${incTable}
      <p><i>Gitlow v. New York</i> (1925) began it with speech. Most criminal-procedure rights followed in the 1960s under the Warren Court. <b><i>McDonald v. Chicago</i></b> (2010) added the right to bear arms; <i>Timbs v. Indiana</i> (2019, 9–0) the ban on excessive fines; <i>Ramos v. Louisiana</i> (2020) a unanimous jury for serious crimes.</p>
      <p>A few rights have never been incorporated: the Third Amendment (no case has arisen), the Fifth’s grand-jury indictment (<i>Hurtado v. California</i>, 1884) and the Seventh’s civil jury. States may charge without a grand jury and try civil suits without a jury.</p>
      <p>Incorporation is a shift in federalism: it lets federal courts strike down state laws that infringe a liberty.</p>`,
    cam: { target: [ST.incorp + 0.4, -0.2, 0], az: 0, el: 2, dist: 44 }, lit: 'incorporated', look: {}, scene: 'incorp',
    fig: 'Right by right, against the states',
  },
  {
    kicker: '3.8', title: 'The rights of the accused', sub: 'due process from search to sentence',
    body: `
      <p class="lede">Due process means government must follow fair procedures before it takes anyone’s life, liberty or property. For someone accused of a crime, four amendments spell those procedures out.</p>
      <ul>
        <li><b>Fourth</b>: no unreasonable searches and seizures. Under the <b>exclusionary rule</b>, evidence obtained illegally may not be used at trial; <i>Mapp v. Ohio</i> (1961) applied it to the states. In the figure the evidence falls away.</li>
        <li><b>Fifth</b>: no one “shall be compelled in any criminal case to be a witness against himself.” <i>Miranda v. Arizona</i> (1966, 5–4): before custodial questioning, police must warn suspects of the right to remain silent and to a lawyer (the blue card).</li>
        <li><b>Sixth</b>: “the Assistance of Counsel.” <b><i>Gideon v. Wainwright</i></b> (1963, 9–0, required): Clarence Gideon, too poor to hire a lawyer, was tried in Florida for a felony without one. The Court held states must provide a lawyer to felony defendants who cannot afford one, overruling <i>Betts v. Brady</i> (1942). A lawyer joins the accused at trial.</li>
        <li><b>Eighth</b>: no excessive bail or fines, and no cruel and unusual punishment.</li>
      </ul>
      <p>The exceptions matter on the exam too: the Court has allowed a “good faith” exception to the exclusionary rule (<i>United States v. Leon</i>, 1984) and a public-safety exception to <i>Miranda</i> (<i>New York v. Quarles</i>, 1984). Each balances the accused’s rights against public safety.</p>
      <p>The Fourth Amendment now reaches digital life: police generally need a warrant to search a cell phone seized at arrest (<i>Riley v. California</i>, 2014), and after the Patriot Act (2001) let the National Security Agency collect telephone metadata in bulk, the USA Freedom Act (2015) ended that bulk collection.</p>`,
    cam: { target: [ST.accused, -0.6, 0], az: -10, el: 18, dist: 36 }, lit: 'accused', look: {}, scene: 'accused',
    fig: 'Search, questioning, trial, sentence',
  },
  {
    kicker: '3.9', title: 'The right to privacy', sub: 'Griswold, Roe, Casey and Dobbs',
    body: `
      <p class="lede">The word “privacy” is not in the Constitution. Whether a right of privacy lies in the Due Process Clause is one of the Court’s most contested questions.</p>
      <p>In <i>Griswold v. Connecticut</i> (1965) the Court struck down a ban on contraceptives for married couples, finding a right of privacy in the “penumbras” of several amendments (I, III, IV, V, IX).</p>
      <p>Rights like this are <b>unenumerated</b>. Some justices find them implied by amendments that assume them; others point to the <b>Ninth Amendment</b>, which says listing some rights does not deny others the people keep. Using the Due Process Clause to protect such rights against arbitrary laws is <b>substantive due process</b>.</p>
      <p><b><i>Roe v. Wade</i></b> (1973, 7–2) held that the right of privacy, part of the “liberty” protected by the Fourteenth Amendment’s Due Process Clause, covers a woman’s decision to have an abortion, and set a trimester framework for when states could regulate. <i>Planned Parenthood v. Casey</i> (1992) kept Roe’s core but replaced the trimesters with an <b>undue burden</b> standard.</p>
      <p><b>Current law</b>: <i>Dobbs v. Jackson Women’s Health Organization</i> (June 24, 2022) overruled both <i>Roe</i> and <i>Casey</i>, 5–4 on that question (6–3 to uphold Mississippi’s law). The Constitution confers no right to abortion; the question is returned to the people and their elected representatives. In the figure the red protection ends in 2022 and fifty states take up the question.</p>
      <p>From Fall 2026 <i>Roe</i> is no longer on the list of required cases, but the course still names <i>Griswold</i>, <i>Roe</i> and <i>Dobbs</i>: know what each held, the reasoning (substantive due process and privacy), and that <i>Dobbs</i> overruled <i>Roe</i>.</p>`,
    cam: { target: [ST.privacy, -1.0, 0], az: 0, el: 4, dist: 35 }, lit: 'ribbon', look: {}, scene: 'privacy',
    fig: 'A right recognized, then overruled',
  },
  {
    kicker: '3.10', title: 'Equal protection', sub: 'Brown v. Board of Education',
    body: `
      <p class="lede">The Fourteenth Amendment forbids any state to “deny to any person within its jurisdiction the equal protection of the laws.” For decades the Court read that promise narrowly.</p>
      <p>In <i>Plessy v. Ferguson</i> (${B.plessy}, 7–1) the Court upheld a Louisiana law segregating railway cars: separate facilities were constitutional if they were equal. “Separate but equal” became the legal footing of segregation, red in the figure.</p>
      <p>The NAACP challenged it in court for decades, led by Thurgood Marshall. In <b><i>Brown v. Board of Education</i></b> (${B.year}, ${B.vote}, required) Chief Justice Warren wrote for a unanimous Court: “Separate educational facilities are inherently unequal.” Segregated public schools violate the Equal Protection Clause; <i>Plessy</i> was overturned for public education.</p>
      <p>The wall comes down, but the desks move slowly. A year later (<i>Brown II</i>, ${B.ii}) the Court ordered desegregation “with all deliberate speed,” and many Southern states resisted for years. Enforcement took the President (troops at Little Rock in 1957), Congress (the Civil Rights Act of 1964 cut federal funds to segregated schools) and more lawsuits.</p>
      <p>Equal protection now reaches beyond race: classifications by race get strict scrutiny, by sex intermediate scrutiny, and most others need only a rational basis.</p>`,
    cam: { target: [ST.brown, -1.0, 0], az: -10, el: 34, dist: 35 }, lit: 'wall', look: {}, scene: 'brown',
    fig: 'Separate, then one room',
  },
  {
    kicker: '3.10', title: 'Letter from a Birmingham Jail', sub: 'a movement’s case for direct action',
    body: `
      <p class="lede">Social movements use the First Amendment’s freedoms (speech, assembly, petition) to demand equal protection.</p>
      <p>In April 1963 Martin Luther King Jr. was jailed for leading marches in Birmingham, Alabama against a court order. White clergymen had published a letter calling the demonstrations “unwise and untimely.” King answered in the <b>Letter from a Birmingham Jail</b>, dated April 16, 1963 (required document):</p>
      <ul>
        <li>“Injustice anywhere is a threat to justice everywhere.”</li>
        <li>“Nonviolent direct action seeks to create such a crisis and foster such a tension that a community which has constantly refused to negotiate is forced to confront the issue.”</li>
        <li>“We know through painful experience that freedom is never voluntarily given by the oppressor; it must be demanded by the oppressed.”</li>
        <li>“One has not only a legal but a moral responsibility to obey just laws. Conversely, one has a moral responsibility to disobey unjust laws.”</li>
      </ul>
      <p>The argument: segregation laws are unjust, waiting has failed, so peaceful <b>civil disobedience</b>, openly accepting the penalty, is justified. On the exam, connect the Letter to the Fourteenth Amendment’s promise, to the First Amendment’s protection of protest, and to the laws that followed (3.11).</p>
      <p>The figure follows the chain: the movement’s demand (red) reaches Congress, becomes law (blue) and is tested in the Court. Other movements used the same path: the women’s movement (the National Organization for Women, founded 1966), the pro-life and pro-choice movements, the disability rights movement, the LGBTQ rights movement.</p>`,
    cam: { target: [ST.chain - 2.5, -0.4, 0], az: -14, el: 14, dist: 33 }, lit: 'movement', look: {}, scene: 'chain',
    fig: 'Movement, law, court',
  },
  {
    kicker: '3.11', title: 'Government responds', sub: 'civil rights laws, and the courts',
    body: `
      <p class="lede">All three branches answered the civil rights movement: Congress with laws, the President with enforcement, the courts by upholding them.</p>
      <ul>
        <li><b>Civil Rights Act of 1964</b> (signed July 2, 1964): banned discrimination in public accommodations (Title II), in programs receiving federal money, and in employment by race, color, religion, sex or national origin (Title VII). Congress used its <b>commerce power</b>; the Court upheld Title II in <i>Heart of Atlanta Motel v. United States</i> (1964).</li>
        <li><b>Voting Rights Act of 1965</b> (August 6, 1965), after the Selma marches: suspended literacy tests in the states it covered (a nationwide ban followed in 1970, made permanent in 1975) and sent federal examiners to register voters. Section 5 required states with a history of discrimination to get federal <b>preclearance</b> before changing voting rules; Section 4(b) set the formula for which states. Upheld in <i>South Carolina v. Katzenbach</i> (1966).</li>
        <li><b>Twenty-fourth Amendment</b> (1964): no poll tax in federal elections.</li>
        <li><b>Title IX</b> of the Education Amendments of 1972: “No person in the United States shall, on the basis of sex, be excluded from participation in, be denied the benefits of, or be subjected to discrimination under any education program or activity receiving Federal financial assistance.”</li>
      </ul>
      <p><b>Current law</b>: in <i>Shelby County v. Holder</i> (2013, 5–4) the Court struck down Section 4(b)’s coverage formula as out of date. Section 5 stands but covers no state until Congress writes a new formula, so preclearance has stopped.</p>
      <p>Presidents act too: Eisenhower sent troops to integrate Little Rock Central High (1957), and executive orders have barred discrimination by federal contractors.</p>`,
    cam: { target: [ST.chain + 2, -0.4, 0], az: 10, el: 14, dist: 36 }, lit: 'congress', look: {}, scene: 'chain',
    fig: 'Demands become law',
  },
  {
    kicker: '3.12', title: 'Majority and minority rights', sub: 'the Emancipation Proclamation, and after',
    body: `
      <p class="lede">Majorities rule, but the Constitution and the courts protect minorities from majorities. The longest test of that has been race.</p>
      <p>On January 1, 1863, in the Civil War, President Lincoln issued the <b>Emancipation Proclamation</b> (required document). Using his war powers as commander in chief, he declared that all persons held as slaves in the states then in rebellion “are, and henceforward shall be free.” It applied only to areas still in rebellion, not to slave states loyal to the Union or Union-held Tennessee, and it could be enforced only as Union armies advanced.</p>
      <p>To make freedom permanent everywhere took the <b>Thirteenth Amendment</b> (1865): “Neither slavery nor involuntary servitude, except as a punishment for crime whereof the party shall have been duly convicted, shall exist within the United States.” The Fourteenth (1868) promised citizenship, due process and equal protection; the Fifteenth (1870) the vote regardless of race.</p>
      <p>The figure runs the timeline. The promises were followed by <i>Plessy</i> (1896) and nearly a century of segregation before <i>Brown</i> (1954) and the laws of 1964 and 1965. Rights written down needed a movement, a Congress and a Court to enforce them.</p>
      <p>The tension between majority rule and minority rights runs through the unit: <i>Brown</i> overruled the segregation laws majorities had passed; <i>Yoder</i> protected a religious minority; <i>Tinker</i> a few students against a school board.</p>`,
    cam: { target: [ST.long, -1.2, 0], az: 0, el: 4, dist: 35 }, lit: 'emancipation', look: {}, scene: 'long',
    fig: 'From emancipation to the civil rights laws',
  },
  {
    kicker: '3.12', title: 'Race and districts', sub: 'Shaw v. Reno',
    body: `
      <p class="lede">Drawing districts to help a minority group elect its candidates protects minority rights, but sorting voters by race also raises an equal protection problem.</p>
      <p>After the 1990 census North Carolina drew a second majority-Black district, the 12th: about 160 miles long and in places no wider than the highway it followed. White voters sued. In <b><i>Shaw v. Reno</i></b> (${M.SHAW.year}, ${M.SHAW.vote}, required) the Court held that a district so bizarrely shaped that it can be explained only by race is a <b>racial gerrymander</b>, subject to strict scrutiny under the Equal Protection Clause.</p>
      <p>The figure is a hypothetical state of ${M.GRID.w * M.GRID.h} precincts, ${pc(M.SH_ALL)} of them home mostly to a minority group (blue). A compact district is ${pc(M.SH_COMPACT)} blue; one drawn along the band where the group lives is ${pc(M.SH_SNAKE)}. Shape and race together are what <i>Shaw</i> asks about.</p>
      <p>The tension: the Voting Rights Act forbids diluting minority votes, which can require such districts, while the Equal Protection Clause limits using race to draw them. <b>Current law</b>: in <i>Louisiana v. Callais</i> (April 29, ${M.SHAW.callais}, 6–3) the Court held Louisiana’s second majority-Black district an unconstitutional racial gerrymander, because Section 2 of the VRA did not require it, and set stricter conditions for when Section 2 does require such a district.</p>`,
    cam: { target: [ST.districts, -1.6, 0.6], az: -6, el: 50, dist: 31 }, lit: 'district', look: {}, scene: 'districts',
    fig: 'A district drawn by race',
  },
  {
    kicker: '3.13', title: 'Affirmative action', sub: 'from Bakke to Students for Fair Admissions',
    body: `
      <p class="lede"><b>Affirmative action</b> is policy that takes race, ethnic origin, sex or other characteristics into account to remedy past discrimination or disparities, or to diversify a school or workforce. Under equal protection, the Court has narrowed it and, for college admissions, ended it.</p>
      <ul>
        <li><i>Regents of the University of California v. Bakke</i> (${S.bakke}): the University of California, Davis, medical school reserved ${S.reserved} of its ${S.n} places for a special admissions program. A rigid racial <b>quota</b> violates equal protection; but race may be one factor among many (red sliver on every seat).</li>
        <li><i>Grutter v. Bollinger</i> (${S.grutter}, 5–4): upheld the University of Michigan Law School’s individual review, using race as a “plus” for diversity. The same day, <i>Gratz v. Bollinger</i> struck down its undergraduate school’s automatic points for race.</li>
        <li><b>Current law</b>: <i>Students for Fair Admissions v. Harvard</i> and <i>v. University of North Carolina</i> (June 29, ${S.sffa}; 6–2 and 6–3) held that race-conscious admissions programs violate the Equal Protection Clause (and Title VI). Universities may still consider an applicant’s own account of how race affected their life.</li>
      </ul>
      <p>In the figure, the reserved seats sink in ${S.bakke}, the sliver on every seat goes in ${S.sffa}. The debate pits equality of opportunity, the remedy for past discrimination and diversity against the principle that government should not classify people by race.</p>`,
    cam: { target: [ST.seats, -1.4, 0.4], az: -10, el: 44, dist: 29 }, lit: 'quota', look: {}, scene: 'seats',
    fig: 'A class of 100',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const relNow = s => R[M.relAt(M.clk(s, 'relig')).k];
const gunNow = s => M.gunYear(M.clk(s, 'guns'));
const balNow = s => M.BAL[M.balAt(M.clk(s, 'balance')).k];
export const PLATES = {
  ...Object.fromEntries(M.AMEND.map(([n, short, text], i) => [`a${i + 1}`, { text, facts: () => [['amendment', n], ['protects', short.toLowerCase()], ['ratified', M.RATIFIED]] }])),
  gov: { text: 'The national government. Each blue push is one of its actions; each is stopped by the amendment it would infringe. Liberties are limits on government.', facts: s => [['now meeting', `Amendment ${M.AMEND[M.billAt(M.clk(s, 'bill')).k][0]}`]] },
  people: { text: 'The individuals the Bill of Rights protects. Through the Fourteenth Amendment most of its protections now hold against the states too.', facts: () => [['amendments', `${M.AMEND.length}`], ['ratified', M.RATIFIED]] },
  estab: { text: 'Government may not sponsor, fund or favor religion. A government action that crosses this wall is struck down.', facts: () => [['cases struck here', R.filter(r => r.x === -1).map(r => r.name.split(' v. ')[0]).join(', ')], ['current test', 'history and tradition (Kennedy, 2022)']] },
  freeex: { text: 'Government may not prohibit the practice of religion. A neutral law that applies to everyone is usually allowed (Smith); a law aimed at a faith, or one burdening it without a strong enough reason, is not.', facts: () => [['cases struck here', R.filter(r => r.x === 1).map(r => r.name.split(' v. ')[0]).join(', ')]] },
  relcases: { text: 'Each case at the place the Court put it: against a wall if struck down, in the lane if the action was allowed.', facts: s => { const r = relNow(s); return [['case', `${r.name}, ${r.year}`], ['action', r.act], ['ruling', r.out]]; } },
  gate: { text: 'The schoolhouse gate: students do not “shed their constitutional rights” passing through it, but inside, a school may limit speech that would substantially disrupt school.', facts: () => [['case', `Tinker v. Des Moines, ${M.TINKER.year}`], ['vote', M.TINKER.vote]] },
  students: { text: 'Students, some in black armbands protesting the Vietnam War. The armbands are symbolic speech, silent and passive: protected.', facts: () => [['armbands', `${M.TINKER.bands.length} of ${M.TINKER.n}`], ['test', 'substantial disruption']] },
  allspeech: { text: 'All speech, protected by default. Outside the red zone, government may not punish speech for its message, however offensive.', facts: () => [['also unprotected', 'true threats, obscenity, defamation, fighting words']] },
  zone: { text: 'Speech the government may punish because of the danger it poses. Under Schenck’s clear-and-present-danger test the zone was wide; under Brandenburg it covers only speech directed to and likely to produce imminent lawless action.', facts: s => { const v = M.testYear(M.clk(s, 'tests')); return [['year', `${y(v)}`], ['test', M.testName(v)]]; } },
  pegs: { text: 'Four kinds of speech, placed by how near they come to lawless action now. As the zone shrinks, three become protected; only urging a crowd to attack now stays inside.', facts: s => { const r = M.testR(M.testYear(M.clk(s, 'tests'))); return M.PEGS.map(p => [p.t, p.r < r ? 'punishable' : 'protected']); } },
  track: { text: 'Publication: from the press to readers.', facts: s => [['date', M.PRESS.dates[M.pressPhase(M.clk(s, 'press'))]]] },
  restraint: { text: 'A prior restraint: an order forbidding publication beforehand. It carries a heavy presumption against its constitutional validity, and the government must meet a heavy burden to justify it.', facts: () => [['ordered', M.PRESS.dates[1]], ['lifted', M.PRESS.dates[2]]] },
  scotus: { text: 'New York Times Co. v. United States: the Court’s short per curiam opinion held the government had not met its burden; publication resumed.', facts: () => [['decided', M.PRESS.dates[2]], ['vote', M.PRESS.vote]] },
  gungrid: { text: 'Who the right binds (rows) and where (columns).', facts: () => [['rows', 'federal; state and local'], ['columns', 'at home; in public']] },
  gunright: { text: 'Where the Court has held the Second Amendment applies, each block rising in its case’s year.', facts: s => { const v = gunNow(s), k = M.gunCase(v); return [['year', `${y(v)}`], ['latest', k ? `${k.name}, ${k.year}` : 'none yet']]; } },
  gunlimits: { text: 'Rahimi (2024) upheld a federal law disarming people under domestic-violence restraining orders: regulations with historical analogues stand.', facts: () => [['case', 'United States v. Rahimi, 2024'], ['vote', '8–1']] },
  guntime: { text: 'The four cases that define the modern Second Amendment.', facts: () => M.GUNCASES.map(k => [`${k.name}, ${k.year}`, k.vote]) },
  fulcrum: { text: 'The Court weighs a liberty against public order and safety. Which way it tips depends on the right, the facts and the times.', facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ['prevailed', k.w]]; } },
  libpan: { text: 'The individual’s liberty.', facts: () => [['cases won here', M.BAL.filter(k => k.side === 1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  ordpan: { text: 'Public order and safety.', facts: () => [['cases won here', M.BAL.filter(k => k.side === -1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  balcase: { text: 'The case now on the balance, dropped on the side that won.', facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ['at stake', k.t], ['prevailed', k.w]]; } },
  fourteenth: { text: 'The Fourteenth Amendment, ratified 1868: “nor shall any State deprive any person of life, liberty, or property, without due process of law.” The clause through which the Bill of Rights is applied to the states.', facts: () => [['ratified', `${M.FOURTEENTH}`]] },
  incorporated: { text: 'Each right from the year its case held it binding on the states. Selective: one right at a time, as cases arise.', facts: s => { const v = M.incYear(M.clk(s, 'incorp')), l = M.incLast(v); return [['year', `${y(v)}`], ['incorporated (shown)', `${M.incCount(v)} of ${M.INC.length}`], ['latest', l ? `${l.right}: ${l.kase}, ${l.year}` : '—']]; } },
  notinc: { text: 'Rights never incorporated: they bind only the national government.', facts: () => M.NOT_INC.map(r => [`${r.am}: ${r.right}`, r.why]) },
  path: { text: 'A criminal case, from the search to the sentence. At each stage an amendment guarantees due process.', facts: () => M.STAGES.map(st => [st.at, `Amendment ${st.am}`]) },
  ...Object.fromEntries(M.STAGES.map((st, k) => [`st${k}`, { text: `${st.at[0].toUpperCase() + st.at.slice(1)}: ${st.what}.`, facts: () => [['amendment', st.am], ['case', st.kase]] }])),
  accused: { text: 'The accused, with the evidence seized illegally (dropped: the exclusionary rule), the Miranda warnings (blue card) and, at trial, a lawyer provided by the state.', facts: s => { const st = M.STAGES[M.accStage(M.accAt(M.clk(s, 'accused')).s)]; return [['stage', st.at], ['amendment', st.am], ['case', st.kase]]; } },
  ribbon: { text: 'A constitutional right to abortion, from Roe (1973) to Dobbs (2022): taller under Roe’s trimester framework, lower under Casey’s undue-burden standard, which allowed more regulation.', facts: () => [['recognised', 'Roe v. Wade, 1973, 7–2'], ['overruled', 'Dobbs, June 24, 2022']] },
  griswold: { text: 'Griswold v. Connecticut (1965): a right of privacy, protecting married couples’ use of contraceptives. Dobbs did not overrule it.', facts: () => [['year', '1965']] },
  privcases: { text: 'The four cases, in order.', facts: () => M.PRIV.map(p => [`${p.name}, ${p.year}`, p.t]) },
  states: { text: 'Since Dobbs, each state decides through its own laws and constitution.', facts: () => [['states', '50']] },
  wall: { text: '“Separate but equal”: segregation by law, upheld in Plessy v. Ferguson (1896) and struck down for public schools by Brown (1954).', facts: s => { const b = M.brownAt(M.clk(s, 'brown')); return [['now', b.wall < 0.5 ? `Plessy, ${B.plessy}` : `Brown, ${B.year}`], ['Brown vote', B.vote]]; } },
  rooms: { text: 'Two schools for two groups of pupils; after Brown, one. Desegregation came slowly: “with all deliberate speed” (Brown II, 1955).', facts: () => [['pupils', '24'], ['Brown II', `${B.ii}`]] },
  movement: { text: 'A social movement: marches, boycotts, sit-ins and letters, using the First Amendment to press for equal protection.', facts: s => [['now', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].move]] },
  congress: { text: 'Congress turns the demand into law: the Civil Rights Act (1964), the Voting Rights Act (1965), Title IX (1972).', facts: s => [['law', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].law]] },
  court: { text: 'The Supreme Court decides whether the law is constitutional, and how far it reaches.', facts: s => [['ruling', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].court]] },
  demand: { text: 'The demand (red) travels to Congress and leaves as a law (blue), to be tested in court.', facts: s => { const e = M.CHAIN[M.chainAt(M.clk(s, 'chain')).k]; return [['movement', e.move], ['law', e.law]]; } },
  events: { text: 'Milestones from the Bill of Rights to the civil rights laws. Plessy, in gray, a step back.', facts: () => M.LONG.map(e => [`${e.year}`, e.t]) },
  emancipation: { text: 'The Emancipation Proclamation (January 1, 1863) freed those enslaved in the states in rebellion; the Thirteenth Amendment (ratified December 6, 1865) abolished slavery throughout the United States.', facts: () => [['proclamation', 'January 1, 1863'], ['Thirteenth Amendment', 'December 6, 1865']] },
  voters: { text: `A hypothetical state of ${M.GRID.w * M.GRID.h} precincts; blue precincts are home mostly to a minority group, living along a winding band.`, facts: () => [['blue precincts', `${M.MINOR.size} of ${M.GRID.w * M.GRID.h}`], ['share', pc(M.SH_ALL)]] },
  district: { text: 'One district of 24 precincts: first compact, then drawn along the band. A shape explicable only by race is a racial gerrymander under Shaw v. Reno.', facts: () => [['compact', `${pc(M.SH_COMPACT)} blue`], ['drawn by race', `${pc(M.SH_SNAKE)} blue`]] },
  seats: { text: 'The 100 places in a medical school’s entering class.', facts: s => [['year', `${M.seatsAt(M.clk(s, 'seats')).year}`]] },
  quota: { text: `UC Davis set aside ${S.reserved} of ${S.n} places for a special admissions program. Bakke (1978) struck down the quota.`, facts: () => [['reserved', `${S.reserved} of ${S.n}`], ['struck down', `${S.bakke}`]] },
  plus: { text: 'Race as one factor among many in each applicant’s review, allowed by Bakke and Grutter, ended for college admissions by SFFA v. Harvard (2023).', facts: () => [['allowed', `${S.bakke}–${S.sffa}`], ['ended', `June 29, ${S.sffa}`]] },
};
