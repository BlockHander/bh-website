// AP-style practice, one or two questions per page (keys are page indices, as in PAGES).
// Every number is computed here from model.js; checks.mjs recomputes each answer another way.
import * as M from './model.js';

const p3 = x => ((x < 0 ? '−' : '') + Math.abs(x).toPrecision(3)).replace('.', ',');   // 3 significant figures
const f = (x, n = 2) => ((x < 0 ? '−' : '') + Math.abs(x).toFixed(n)).replace('.', ',');
const G = M.G, sin = d => Math.sin(d * Math.PI / 180), cos = d => Math.cos(d * Math.PI / 180);
const TG = M.TUG, BD = M.BOARD, DR = M.DRAG;

// 0 · pressing down on the resting block
const PRESS = 5.0;
// 1 · strings at 25°
const TH1 = 25;
// 2 · hanging in an elevator moving up at constant speed
const VEL2 = 3.0;
// 3 · more thrust
const THRUST3 = 2400;
// 4 · distance in the push time
const X4 = 0.5 * M.A1 * M.PUSH_T ** 2;
// 5 · the car at highway speed, same forward push
const V5 = 30, D5 = M.CAR.k * V5 ** 2, A5 = (M.CAR.F - D5) / M.CAR.m;
// 6 · an 8.0 N push at rest; a 12.0 N push while sliding
const P6 = 8.0, P6b = 12.0, A6 = (P6b - M.F_K) / M.M1;
// 7 · the push moved to B's side
const C7 = M.M1 * M.PUSH / (M.M1 + M.M2);
// 8 · where the skaters meet, measured from A's start
const MEET = TG.d0 * TG.mB / TG.M;
// 9 · a harder pull on the board
const F9 = 24, ACM9 = F9 / BD.M, ABOARD9 = (F9 - BD.f) / BD.Mb;
// 10 · down the slope; with friction
const V10 = Math.sqrt(2 * M.A_INC * M.INC_LEN), A10 = G * (sin(M.THETA_DEG) - M.MU_K * cos(M.THETA_DEG));
// 11 · half of terminal speed; drag when a = g/4
const THALF = DR.tau * Math.log(2), D11 = 0.75 * DR.W;
// 12 · distance fallen in 1.00 s
const T12 = 1.00, X12 = M.linDrag(T12).x;

export const PRACTICE = {
  0: [
    { q: `A ${f(M.M1, 1)} kg-os test nyugalomban van a padlón, miközben ${f(PRESS, 1)} N erővel függőlegesen lefelé nyomod. Mekkora nyomóerőt fejt ki a padló?`,
      choices: [`${p3(M.W1 + PRESS)} N`, `${p3(M.W1)} N`, `${p3(M.W1 - PRESS)} N`, `${p3(PRESS)} N`], answer: 0,
      why: `<p>Szabadtest-ábra: ${f(M.W1, 1)} N súlyerő lefelé, ${f(PRESS, 1)} N-os nyomóerőd lefelé, nyomóerő felfelé. A test nyugalomban marad, tehát Σ<i>F</i> = 0:</p><div class="eq"><i>F</i><sub>N</sub> = <i>mg</i> + <i>F</i><sub>nyomás</sub> = ${f(M.W1, 1)} + ${f(PRESS, 1)} = ${p3(M.W1 + PRESS)} N</div><p>A nyomóerő akkora, amekkorát a felületnek ki kell fejtenie; csak akkor egyenlő <i>mg</i>-vel, ha más erő nem hat függőlegesen.</p>` },
    { q: 'Egy test állandó sebességgel csúszik egy súrlódásmentes padlón (a légellenállást is elhanyagoljuk). Mely erők szerepelnek a szabadtest-ábráján?',
      choices: ['súlyerő, nyomóerő és egy előrefelé ható erő, amely fenntartja a mozgást', 'csak a súlyerő', 'nyomóerő és egy előrefelé ható erő', 'súlyerő és nyomóerő'], answer: 3,
      why: `<p>A testre csak a vele kölcsönhatásban álló testek és a gravitáció fejtenek ki erőt. A padló nyomóerőt fejt ki, a Föld pedig a súlyerőt. Semmi sem tolja előre: a sebesség azért állandó, mert az eredő erő nulla, nem azért, mert valami hajtja a testet.</p>` },
  ],
  1: [
    { q: `A ${f(M.M1, 1)} kg-os test két kötélről függ nyugalomban; mindkét kötél ${TH1}°-os szöget zár be a vízszintessel. Mekkora a kötélerő mindkét kötélben?`,
      choices: [`${p3(M.W1 / (2 * cos(TH1)))} N`, `${p3(M.W1 / (2 * sin(TH1)))} N`, `${p3(M.W1 / sin(TH1))} N`, `${p3(M.W1 / 2)} N`], answer: 1,
      why: `<p>A vízszintes komponensek kiegyenlítik egymást. A két függőleges komponens tartja a testet:</p><div class="eq">2<i>T</i> sin θ = <i>mg</i> &nbsp;→ <i>T</i> = ${f(M.W1, 1)} / (2 sin ${TH1}°) = ${p3(M.W1 / (2 * sin(TH1)))} N</div><p>A szöget a vízszintestől mérjük, ezért a függőleges komponens <i>T</i> sin θ, nem pedig <i>T</i> cos θ. Mindegyik kötél a súlyerő felénél nagyobb erőt tart, ${p3(M.W1 / 2)} N-nál nagyobbat.</p>` },
    { q: 'A két kötelet egyre laposabbra, a vízszinteshez közelebb húzzuk, miközben a test továbbra is nyugalomban függ. Hogyan változik a kötélerő?',
      choices: ['Nullához tart.', 'A súlyerő felével marad egyenlő.', 'Korlátlanul nő; tökéletesen vízszintes kötelek nem tarthatják a testet.', 'A teljes súlyerőhöz tart.'], answer: 2,
      why: `<p><i>T</i> = <i>mg</i>/(2 sin θ). Ha θ → 0, akkor sin θ → 0 és <i>T</i> → ∞. A vízszintes kötélerőnek egyáltalán nincs függőleges komponense, ezért véges erővel nem tarthatná a testet.</p>` },
  ],
  2: [
    { q: `A ${f(M.M1, 1)} kg-os test egy kötélről lógó liftben van. A lift <b>állandó ${f(VEL2, 1)} m/s sebességgel halad felfelé</b>. Mekkora a kötélerő?`,
      choices: [`${p3(M.W1 + M.M1 * VEL2)} N`, `${p3(M.M1 * VEL2)} N`, `${p3(M.W1 - M.M1 * VEL2)} N`, `${p3(M.W1)} N`], answer: 3,
      why: `<p>Az állandó sebesség azt jelenti, hogy <i>a</i> = 0, tehát a test egyensúlyban van: Σ<i>F</i> = <i>T</i> − <i>mg</i> = 0.</p><div class="eq"><i>T</i> = <i>mg</i> = ${f(M.M1, 1)} × ${f(G)} = ${p3(M.W1)} N</div><p>A gyorsaság nem számít: az erő megváltoztatja a sebességet, de a fenntartásához nincs rá szükség. (<i>mv</i> ráadásul nem is erő.)</p>` },
    { q: 'Egy korong állandó gyorsasággal csúszik a súrlódásmentes jégen. Mire van szükség a mozgás fenntartásához?',
      choices: ['Semmire; nulla eredő erő esetén a sebessége változatlan marad.', 'A súlyerővel azonos nagyságú, állandó előre mutató erőre.', 'Egy fokozatosan csökkenő előre mutató erőre.', 'A „tehetetlenségi erejére”, amely idővel elhasználódik.'], answer: 0,
      why: `<p>Az első törvény szerint Σ<i>F</i> = 0 esetén a sebesség állandó marad, akár mozog a test, akár nyugalomban van. A tehetetlenség a sebességváltozással szembeni ellenállás, nem erő, és nem használódik el.</p>` },
  ],
  3: [
    { q: `A ${M.PLANE.m} kg-os repülőgép vízszintesen halad, légellenállása ${M.PLANE.D} N. A pilóta ${THRUST3} N-ra növeli a tolóerőt. Mekkora a repülőgép gyorsulása közvetlenül ezután, mielőtt a légellenállás megváltozna?`,
      choices: [`${p3(THRUST3 / M.PLANE.m)} m/s²`, `${p3(M.PLANE.D / M.PLANE.m)} m/s²`, `${p3((THRUST3 - M.PLANE.D) / M.PLANE.m)} m/s²`, `${p3((THRUST3 + M.PLANE.D) / M.PLANE.m)} m/s²`], answer: 2,
      why: `<p>A felhajtóerő továbbra is kiegyenlíti a súlyerőt. A repülés irányában az eredő erő a tolóerő és a légellenállás különbsége:</p><div class="eq"><i>a</i> = (${THRUST3} − ${M.PLANE.D}) / ${M.PLANE.m} = ${p3((THRUST3 - M.PLANE.D) / M.PLANE.m)} m/s² előrefelé</div><p>Ha csak a tolóerővel számolunk, figyelmen kívül hagyjuk a továbbra is ható légellenállást.</p>` },
    { q: `Vízszintes, állandó ${M.PLANE.v} m/s sebességű repüléskor hogyan viszonyul a tolóerő a légellenálláshoz?`,
      choices: ['A tolóerő nagyobb, különben a repülőgép lassulna.', 'Egyenlő nagyságúak.', 'A tolóerő a repülőgép súlyerejével nagyobb.', 'A légellenállás nagyobb, mert a repülőgép mozog.'], answer: 1,
      why: `<p>Az állandó sebesség nulla eredő erőt jelent (első törvény), tehát a tolóerő = a légellenállás = ${M.PLANE.D} N. Ha a tolóerő nagyobb lenne, a repülőgép gyorsulna, nem csupán tovább haladna.</p>` },
  ],
  4: [
    { q: `A ${f(M.PUSH, 1)} N-os erő nyugalomból elindít egy ${f(M.M1, 1)} kg-os testet súrlódásmentes felületen. Mekkora utat tesz meg ${f(M.PUSH_T, 1)} s alatt?`,
      choices: [`${p3(2 * X4)} m`, `${p3(0.5 * M.A2 * M.PUSH_T ** 2)} m`, `${p3(M.A1 * M.PUSH_T)} m`, `${p3(X4)} m`], answer: 3,
      why: `<p><i>a</i> = Σ<i>F</i>/<i>m</i> = ${f(M.PUSH, 1)}/${f(M.M1, 1)} = ${f(M.A1, 2)} m/s², vagyis állandó. Ezért</p><div class="eq">Δ<i>x</i> = ½<i>at</i>² = ½ × ${f(M.A1, 2)} × (${f(M.PUSH_T, 1)})² = ${p3(X4)} m</div><p>A ${p3(2 * X4)} m-es válaszból kimarad a ½; a ${p3(M.A1 * M.PUSH_T)} m/s pedig az elért sebesség.</p>` },
    { q: 'Egy kocsira ható eredő erő kétszeresére nő, tömege is kétszeresére nő. Hogyan változik a gyorsulása?',
      choices: ['A negyedére csökken.', 'Nem változik.', 'Kétszeresére nő.', 'Négyszeresére nő.'], answer: 1,
      why: `<p><i>a</i> = Σ<i>F</i>/<i>m</i> = (2Σ<i>F</i>)/(2<i>m</i>): a kétszeres tényezők kiesnek.</p>` },
  ],
  5: [
    { q: 'Egy autó gyorsulva halad vízszintes úton. Melyik külső erő tolja előre az autót?',
      choices: ['a motor autóra kifejtett ereje', 'a gumiabroncsok útra kifejtett ereje', 'az út gumiabroncsokra kifejtett tapadási súrlódási ereje', 'az út gumiabroncsokra kifejtett csúszási súrlódási ereje'], answer: 2,
      why: `<p>A motor az autó része; belső erők nem gyorsíthatják az autót. A gumiabroncsok hátrafelé nyomják az utat, és Newton harmadik törvénye szerint az út előrefelé nyomja a gumiabroncsokat. A gumiabroncs felülete nem csúszik az úton, ezért ez <b>tapadási</b> súrlódás. A gumiabroncs útba nyomó ereje az útra hat, nem az autóra.</p>` },
    { q: `Az út ugyanakkora, ${f(M.CAR.F / 1000, 1)} kN-os előre mutató erőt fejt ki a ${M.CAR.m} kg-os autóra. Amikor az autó eléri a ${V5} m/s sebességet, a légellenállás ${f(D5, 0)} N. Mekkora ekkor a gyorsulása?`,
      choices: [`${p3(M.CAR.F / M.CAR.m)} m/s²`, `${p3(A5)} m/s²`, `${p3((M.CAR.F + D5) / M.CAR.m)} m/s²`, `${p3(D5 / M.CAR.m)} m/s²`], answer: 1,
      why: `<p>A légellenállás a mozgással ellentétes irányú, hátrafelé hat:</p><div class="eq"><i>a</i> = (<i>F</i> − <i>F</i><sub>d</sub>)/<i>m</i> = (${M.CAR.F} − ${f(D5, 0)}) / ${M.CAR.m} = ${p3(A5)} m/s²</div><p>A ${p3(M.CAR.F / M.CAR.m)} m/s²-os eredmény figyelmen kívül hagyja a légellenállást; ezért gyorsulnak a valódi autók lassabban nagy sebességnél.</p>` },
  ],
  6: [
    { q: `A ${f(M.M1, 1)} kg-os test érdes padlón nyugszik (μ<sub>s</sub> = ${f(M.MU_S)}, μ<sub>k</sub> = ${f(M.MU_K)}). ${f(P6, 1)} N erővel oldalirányban nyomod. Mekkora súrlódási erő hat rá?`,
      choices: [`${p3(M.F_SMAX)} N`, `${p3(M.F_K)} N`, `${p3(P6)} N`, '0 N'], answer: 2,
      why: `<p>A tapadási súrlódás határértéke μ<sub>s</sub><i>F</i><sub>N</sub> = ${f(M.MU_S)} × ${f(M.FN, 1)} = ${f(M.F_SMAX)} N. A ${f(P6, 1)} N ennél kisebb, ezért a test nyugalomban marad, a tapadási súrlódás pedig éppen a tolóerőt egyenlíti ki: ${p3(P6)} N. A μ<sub>s</sub><i>F</i><sub>N</sub> a <b>legnagyobb</b> lehetséges érték, nem mindig ekkora az erő.</p>` },
    { q: `Amikor a test már csúszik, a tolóerő ${f(P6b, 1)} N-ra nő. Mekkora a test gyorsulása?`,
      choices: [`${p3((P6b - M.F_SMAX) / M.M1)} m/s²`, `${p3(P6b / M.M1)} m/s²`, `${p3((P6b + M.F_K) / M.M1)} m/s²`, `${p3(A6)} m/s²`], answer: 3,
      why: `<p>A test csúszik, ezért hátrafelé a μ<sub>k</sub><i>mg</i> = ${f(M.F_K)} N nagyságú csúszási súrlódási erő hat:</p><div class="eq"><i>a</i> = (${f(P6b, 1)} − ${f(M.F_K)}) / ${f(M.M1, 1)} = ${p3(A6)} m/s²</div><p>Megcsúszás után a tapadási súrlódás ${f(M.F_SMAX)} N-os határértéke már nem érvényes.</p>` },
  ],
  7: [
    { q: `Most ugyanez a ${f(M.PUSH, 1)} N-os erő a B testre (${f(M.M2, 1)} kg) hat, amely az A testnek (${f(M.M1, 1)} kg) nyomódik a súrlódásmentes padlón. Mekkora erővel nyomják egymást a testek?`,
      choices: [`${p3(C7)} N`, `${p3(M.CONTACT)} N`, `${p3(M.PUSH)} N`, `${p3(M.PUSH / 2)} N`], answer: 0,
      why: `<p>A két test együtt: <i>a</i> = ${f(M.PUSH, 1)}/(${f(M.M1, 1)} + ${f(M.M2, 1)}) = ${f(M.A_PAIR, 2)} m/s². A vízszintes irányú érintkezési erő az egyetlen erő, amely A-ra hat, ezért</p><div class="eq"><i>F</i><sub>BA</sub> = <i>m</i><sub>A</sub><i>a</i> = ${f(M.M1, 1)} × ${f(M.A_PAIR, 2)} = ${p3(C7)} N</div><p>Ha hátulról a könnyebb testet toljuk, csak kis érintkezési erőre van szükség; amikor A-ra hatott a tolóerő, a válasz ${p3(M.CONTACT)} N volt.</p>` },
    { q: 'Egy test az asztalon nyugszik. Mi a test súlyerejének (a Föld lefelé húzza a testet) Newton harmadik törvénye szerinti párja?',
      choices: ['az asztal felfelé nyomja a testet', 'a test felfelé húzza a Földet', 'a test lefelé nyomja az asztalt', 'az asztal lefelé nyomja a padlót'], answer: 1,
      why: `<p>Newton harmadik törvénye szerinti erőpár ugyanannak a kölcsönhatásnak a két oldala: a Föld húzza a testet, a test húzza a Földet; az erők egyenlő nagyságúak, ellentétes irányúak, és különböző testekre hatnak. Az asztal nyomóereje is a testre hat, tehát nem lehet a párja, még akkor sem, ha itt egyenlő nagyságú a súlyerővel.</p>` },
  ],
  8: [
    { q: `A ${TG.mA} kg-os A és a ${TG.mB} kg-os B korcsolyázó ${f(TG.d0, 1)} m távol áll egymástól a súrlódásmentes jégen. Egy könnyű kötelet húznak, amíg össze nem érnek. Milyen messze találkoznak A kiindulási helyétől?`,
      choices: [`${p3(TG.d0 / 2)} m`, `${p3(TG.d0 * TG.mA / TG.M)} m`, `${p3(MEET)} m`, `${p3(TG.d0 * TG.mA / TG.mB)} m`], answer: 2,
      why: `<p>Vízszintesen csak belső erők hatnak, ezért a tömegközéppont helyben marad; ott találkoznak. A kiindulási helyhez képest:</p><div class="eq"><i>x</i><sub>cm</sub> = (<i>m</i><sub>A</sub> · 0 + <i>m</i><sub>B</sub> · <i>d</i>) / (<i>m</i><sub>A</sub> + <i>m</i><sub>B</sub>) = ${TG.mB} × ${f(TG.d0, 1)} / ${TG.M} = ${p3(MEET)} m</div><p>A könnyebb korcsolyázó nagyobb utat tesz meg. A ${p3(TG.d0 * TG.mA / TG.M)} m-es válasz felcseréli a tömegeket.</p>` },
    { q: 'A két korcsolyázóból és a kötélből álló rendszerre melyik állítás igaz, miközben húzzák a kötelet?',
      choices: ['A tömegközéppont a nehezebb korcsolyázó felé mozdul.', 'A kötélerő gyorsítja a rendszer tömegközéppontját.', 'Az A-ra és B-re ható kötélerők csak akkor egyenlítik ki egymást, ha A és B tömege azonos.', 'A tömegközéppont nyugalomban marad, mert a kötélerők belső erők.'], answer: 3,
      why: `<p>A kötél egyenlő nagyságú, ellentétes irányú erővel húzza A-t és B-t; mindkét erő a rendszeren belül hat, ezért összegük nulla, függetlenül a tömegektől. A súlyerő és a nyomóerő is kiesik. Mivel Σ<i>F</i><sub>ext</sub> = 0, <i>a</i><sub>cm</sub> = 0, és a tömegközéppont kezdetben nyugalomban volt.</p>` },
  ],
  9: [
    { q: `A deszkára ható húzóerő ${F9} N-ra nő. A ${f(BD.m, 1)} kg-os test továbbra is csúszik a ${f(BD.Mb, 1)} kg-os deszkán (μ<sub>k</sub> = ${f(BD.mu_k)}). Mekkora a test gyorsulása?`,
      choices: [`${p3(ACM9)} m/s²`, `${p3(BD.aBlock)} m/s²`, `${p3(BD.mu_s * G)} m/s²`, `${p3(ABOARD9)} m/s²`], answer: 1,
      why: `<p>A testre vízszintesen csak a csúszási súrlódási erő hat: μ<sub>k</sub><i>mg</i> = ${f(BD.f)} N, a húzóerő nagyságától függetlenül:</p><div class="eq"><i>a</i> = μ<sub>k</sub><i>g</i> = ${f(BD.mu_k)} × ${f(G)} = ${p3(BD.aBlock)} m/s²</div><p>A kötél a deszkát húzza, nem a testet. A ${p3(ACM9)} m/s² a tömegközéppont gyorsulása.</p>` },
    { q: `Ugyanaz a ${F9} N-os húzóerő hat. Mekkora a testből és deszkából álló rendszer tömegközéppontjának gyorsulása?`,
      choices: [`${p3(F9 / BD.Mb)} m/s²`, `${p3(ABOARD9)} m/s²`, `${p3((F9 - BD.f) / BD.M)} m/s²`, `${p3(ACM9)} m/s²`], answer: 3,
      why: `<p>A test és a deszka közötti súrlódás belső erő, ezért a rendszer egészére nézve kiesik. Az egyetlen vízszintes külső erő a húzóerő:</p><div class="eq"><i>a</i><sub>cm</sub> = Σ<i>F</i><sub>ext</sub>/<i>M</i> = ${F9} / ${f(BD.M, 1)} = ${p3(ACM9)} m/s²</div><p>Ellenőrzés: (${f(BD.m, 1)} × ${f(BD.aBlock)} + ${f(BD.Mb, 1)} × ${f(ABOARD9)}) / ${f(BD.M, 1)} = ${f(ACM9)} m/s².</p>` },
  ],
  10: [
    { q: `Egy test nyugalomból elindul, majd ${f(M.INC_LEN, 1)} m-t csúszik lefelé a súrlódásmentes, ${M.THETA_DEG}°-os lejtőn. Mekkora a gyorsasága a lejtő alján?`,
      choices: [`${p3(Math.sqrt(2 * G * M.INC_LEN))} m/s`, `${p3(Math.sqrt(G * sin(M.THETA_DEG) * M.INC_LEN))} m/s`, `${p3(V10)} m/s`, `${p3(Math.sqrt(2 * G * cos(M.THETA_DEG) * M.INC_LEN))} m/s`], answer: 2,
      why: `<p>A lejtő menti gyorsulás <i>a</i> = <i>g</i> sin θ = ${f(M.A_INC)} m/s². A test nyugalomból indul, az időt nem ismerjük:</p><div class="eq"><i>v</i> = √(2<i>aL</i>) = √(2 × ${f(M.A_INC)} × ${f(M.INC_LEN, 1)}) = ${p3(V10)} m/s</div><p>A ${p3(Math.sqrt(2 * G * M.INC_LEN))} m/s-os eredmény a teljes <i>g</i>-t használja, mintha a test ${f(M.INC_LEN, 1)} m-t esett volna függőlegesen; a cos θ a <b>lejtőre merőleges</b> komponenst adja.</p>` },
    { q: `Most a lejtő érdes, μ<sub>k</sub> = ${f(M.MU_K)}. Mekkora a rajta lefelé csúszó test gyorsulása?`,
      choices: [`${p3(M.A_INC)} m/s²`, `${p3(G * (sin(M.THETA_DEG) + M.MU_K * cos(M.THETA_DEG)))} m/s²`, `${p3(A10)} m/s²`, `${p3(G * (sin(M.THETA_DEG) - M.MU_K))} m/s²`], answer: 2,
      why: `<p>A súrlódási erő μ<sub>k</sub><i>F</i><sub>N</sub>; lejtőn <i>F</i><sub>N</sub> = <i>mg</i> cos θ. A súrlódás felfelé, a csúszással ellentétes irányban hat:</p><div class="eq"><i>a</i> = <i>g</i>(sin θ − μ<sub>k</sub> cos θ) = ${f(G)}(${f(sin(M.THETA_DEG), 3)} − ${f(M.MU_K)} × ${f(cos(M.THETA_DEG), 3)}) = ${p3(A10)} m/s²</div><p>A ${p3(G * (sin(M.THETA_DEG) - M.MU_K))} m/s²-os hibás érték az <i>F</i><sub>N</sub> = <i>mg</i> feltevésből ered, amely csak vízszintes talajon igaz.</p>` },
  ],
  11: [
    { q: `Egy ${f(DR.m, 2)} kg tömegű labdát nyugalomból elengedünk (<i>b</i> = ${f(DR.b)} kg/s). Mennyi idő múlva éri el a határsebesség felét?`,
      choices: [`${p3(DR.tau / 2)} s`, `${p3(THALF)} s`, `${p3(DR.tau)} s`, `${p3(Math.log(2))} s`], answer: 1,
      why: `<p>Az <i>m</i> d<i>v</i>/d<i>t</i> = <i>mg</i> − <i>bv</i> egyenlet szétválasztásával és integrálásával kapjuk, hogy <i>v</i> = <i>v</i><sub>t</sub>(1 − e<sup>−<i>t</i>/τ</sup>), τ = <i>m</i>/<i>b</i> = ${f(DR.tau)} s. Legyen <i>v</i> = <i>v</i><sub>t</sub>/2:</p><div class="eq">e<sup>−<i>t</i>/τ</sup> = ½ &nbsp;→ <i>t</i> = τ ln 2 = ${f(DR.tau)} × ${f(Math.log(2), 3)} = ${p3(THALF)} s</div><p>A gyorsaság nem lineárisan nő, tehát az idő nem τ/2; τ idő alatt már a határsebesség 63%-át éri el.</p>` },
    { q: `Ugyanennél a labdánál (<i>m</i> d<i>v</i>/d<i>t</i> = <i>mg</i> − <i>bv</i>, indulás nyugalomból) deriváld <i>v</i>(<i>t</i>)-t, és határozd meg <i>a</i>(<i>t</i>)-t. Ezután számítsd ki a közegellenállási erőt abban a pillanatban, amikor <i>a</i> = <i>g</i>/4, valamint azt, hogy ez mikor következik be.`,
      solution: `<p>1. <i>v</i> = <i>v</i><sub>t</sub>(1 − e<sup>−<i>t</i>/τ</sup>), ezért <i>a</i> = d<i>v</i>/d<i>t</i> = (<i>v</i><sub>t</sub>/τ) e<sup>−<i>t</i>/τ</sup> = <i>g</i> e<sup>−<i>t</i>/τ</sup>, mert <i>v</i><sub>t</sub>/τ = (<i>mg</i>/<i>b</i>)(<i>b</i>/<i>m</i>) = <i>g</i>.</p><p>2. A differenciálegyenletből <i>ma</i> = <i>mg</i> − <i>F</i><sub>d</sub>. Ha <i>a</i> = <i>g</i>/4:</p><div class="eq"><i>F</i><sub>d</sub> = <i>mg</i> − <i>mg</i>/4 = ¾<i>mg</i> = ¾ × ${f(DR.W, 2)} = ${f(D11, 2)} N</div><p>3. e<sup>−<i>t</i>/τ</sup> = ¼ alapján <i>t</i> = τ ln 4 = ${f(DR.tau)} × ${f(Math.log(4), 3)} = ${f(DR.tau * Math.log(4), 3)} s. Ellenőrzés: <i>v</i> = ¾<i>v</i><sub>t</sub> = ${f(0.75 * DR.vt)} m/s, és <i>bv</i> = ${f(DR.b * 0.75 * DR.vt, 2)} N.</p>` },
  ],
  12: [
    { q: `Mekkora utat tett meg a labda (<i>v</i><sub>t</sub> = ${f(DR.vt)} m/s, τ = ${f(DR.tau)} s) a nyugalmi helyzetből való elengedése után ${f(T12)} s alatt?`,
      choices: [`${p3(DR.vt * T12)} m`, `${p3(X12)} m`, `${p3(DR.vt * (T12 - DR.tau))} m`, `${p3(0.5 * G * T12 ** 2)} m`], answer: 1,
      why: `<p>Integráljuk a sebességet:</p><div class="eq"><i>x</i> = ∫<sub>0</sub><sup><i>t</i></sup> <i>v</i><sub>t</sub>(1 − e<sup>−<i>t</i>′/τ</sup>) d<i>t</i>′ = <i>v</i><sub>t</sub>[<i>t</i> − τ(1 − e<sup>−<i>t</i>/τ</sup>)]</div><div class="eq">= ${f(DR.vt)} × [${f(T12)} − ${f(DR.tau)}(1 − e<sup>−${f(T12 / DR.tau, 1)}</sup>)] = ${p3(X12)} m</div><p>A ${p3(DR.vt * (T12 - DR.tau))} m a késői időkre érvényes aszimptotikus közelítés, <i>v</i><sub>t</sub>(<i>t</i> − τ); <i>t</i> = ${f(T12 / DR.tau, 1)}τ esetén az e<sup>−<i>t</i>/τ</sup> tag még nem hanyagolható el. A ${p3(0.5 * G * T12 ** 2)} m-es eredmény figyelmen kívül hagyja a közegellenállást.</p>` },
    { q: 'Két labda közül az egyik tömege négyszer akkora, mint a másiké, méretük és alakjuk viszont azonos. Mindkettő eléri a határsebességét. Hányszor nagyobb a nehezebb labda <i>v</i><sub>t</sub> határsebessége lineáris (<i>bv</i>) és négyzetes (<i>kv</i>²) közegellenállás esetén?',
      choices: ['lineáris: 2×, négyzetes: 4×', 'lineáris: 4×, négyzetes: 4×', 'lineáris: 2×, négyzetes: 2×', 'lineáris: 4×, négyzetes: 2×'], answer: 3,
      why: `<p>Határsebességnél a közegellenállás = <i>mg</i>. Lineáris esetben: <i>bv</i><sub>t</sub> = <i>mg</i>, vagyis <i>v</i><sub>t</sub> = <i>mg</i>/<i>b</i> ∝ <i>m</i>, tehát négyszeres. Négyzetes esetben: <i>kv</i><sub>t</sub>² = <i>mg</i>, így <i>v</i><sub>t</sub> = √(<i>mg</i>/<i>k</i>) ∝ √<i>m</i>, tehát kétszeres. Azonos méret és alak mellett <i>b</i> és <i>k</i> értéke is azonos.</p>` },
  ],
};
