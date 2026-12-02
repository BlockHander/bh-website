// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[-−0-9]/g, ch => '⁻⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-−0123456789'.indexOf(ch)]), sciU = (x, n) => { const [m, e] = x.toExponential(n).split('e'); return `${m} × 10${sup(+e)}`; };   // plain-text 4.0 × 10²

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a number in scientific notation, as HTML (3.2 × 10⁻⁴) and inside tex
const sci = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const st = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)}\\times10^{${e}}`; };
const H3O = 'H<sub>3</sub>O<sup>+</sup>', OH = 'OH<sup>−</sup>', HA = 'CH<sub>3</sub>COOH', AC = 'CH<sub>3</sub>COO<sup>−</sup>';
const tH3O = String.raw`\mathrm{H_3O^+}`, tOH = String.raw`\mathrm{OH^-}`, tHA = String.raw`\mathrm{CH_3COOH}`, tA = String.raw`\mathrm{CH_3COO^-}`;
const PKA = f(M.PKA), Ka = sci(M.KA);
const T = M.TITR, x1 = M.EX1.H;

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Acids and bases', sub: 'protons, given and taken',
    body: `
      <p class="lede">An acid gives away a proton, an H<sup>+</sup> ion. A base takes one. Every reaction in this chapter is that one move.</p>
      <p>In the figure, sodium hydroxide drips from a burette into acetic acid. Each OH<sup>−</sup> takes a proton from a molecule of ${HA}, and the graph records the pH as the base goes in: slowly at first, then a sudden climb when the acid is used up, then slowly again.</p>
      <p>The chapter starts with water, which passes protons to itself, and the pH scale. Then strong and weak acids, how structure sets an acid’s strength, titrations, and buffers: mixtures that hold their pH steady when acid or base is added. It ends with how pH changes what dissolves.</p>`,
    cam: { target: [ST.titr + 0.6, 0.6, 0], az: 6, el: 6, dist: 38 }, lit: 'curve', look: {}, scene: 'titr',
    fig: 'A titration, as it happens',
  },
  {
    kicker: '8.1', title: 'Water, pH and pOH', sub: 'water passes a proton to itself',
    body: `
      <p class="lede">In pure water, now and then one molecule hands a proton to another:</p>
      <div class="eq">${tex(String.raw`2\,\mathrm{H_2O}(l) \rightleftharpoons ${tH3O}(aq) + ${tOH}(aq)`)}</div>
      <p>The equilibrium constant is the <b>ion-product constant of water</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_w &= [${tH3O}][${tOH}] \\ &= 1.0\times10^{-14}\ \text{at 25 °C}\end{aligned}`)}</div>
      <p>In pure water the ions come in pairs, so [${H3O}] = [${OH}] = 1.0 × 10<sup>−7</sup> M. A solution is <b>neutral</b> when the two are equal, <b>acidic</b> when [${H3O}] is larger, <b>basic</b> when [${OH}] is larger. Every aqueous solution holds both ions, and their product is always <i>K</i><sub>w</sub>.</p>
      <p>Concentrations this small are given as logarithms: <b>pH</b> = −log[${H3O}], <b>pOH</b> = −log[${OH}]. Taking −log of <i>K</i><sub>w</sub> gives pH + pOH = 14.00 at 25 °C: the red and blue bars in the figure always add to 14. One pH unit is a factor of 10 in [${H3O}].</p>
      <p><b>Example.</b> [${H3O}] = ${sci(x1)} M: pH = ${f(M.p(x1))}, pOH = ${f(14 - M.p(x1))}, [${OH}] = <i>K</i><sub>w</sub>/[${H3O}] = ${sci(M.KW / x1)} M. A pH has as many decimal places as the concentration has significant figures.</p>
      <table class="data">
        <tr><th>temperature</th>${M.KW_T.map(([c]) => `<td>${c} °C</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>w</sub></th>${M.KW_T.map(([, k]) => `<td>${sci(k, k < 1e-14 ? 2 : k > 2e-14 ? 2 : 1)}</td>`).join('')}</tr>
        <tr><th>pH of pure water</th>${M.KW_T.map(([, k]) => `<td>${f(M.neutralPH(k))}</td>`).join('')}</tr>
      </table>
      <p>The ionization absorbs heat, so <i>K</i><sub>w</sub> grows with temperature. Water at 50 °C has pH ${f(M.neutralPH(M.KW_T[2][1]))} and is still neutral, because [${H3O}] still equals [${OH}]. pH 7 means neutral only at 25 °C.</p>`,
    cam: { target: [ST.water, 0.5, 0], az: 6, el: 8, dist: 27 }, lit: 'pair', look: {}, scene: 'water',
    fig: 'Autoionization, and the pH scale',
  },
  {
    kicker: '8.2', title: 'Strong acids and bases', sub: 'ionized completely',
    body: `
      <p class="lede">A <b>strong acid</b> ionizes completely in water. No molecules of the acid are left, only ions:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{HCl}(aq) + \mathrm{H_2O}(l) \\ &\rightarrow ${tH3O}(aq) + \mathrm{Cl^-}(aq)\end{aligned}`)}</div>
      <p>So [${H3O}] is simply the acid’s concentration. The left jar is ${M.ION.c.toFixed(2)} M HCl: all ${M.ION.n} of its formula units have become ${H3O} and Cl<sup>−</sup>, and its pH is −log ${M.ION.c.toFixed(2)} = ${f(M.STRONG_PH)}.</p>
      <p>The strong acids to know: HCl, HBr, HI, HNO<sub>3</sub>, HClO<sub>4</sub> and H<sub>2</sub>SO<sub>4</sub> (its first proton). The strong bases: the hydroxides of group 1 (LiOH, NaOH, KOH …) and of Ca, Sr and Ba. They dissociate completely, and each Ba(OH)<sub>2</sub> gives two OH<sup>−</sup>.</p>
      <table class="data">
        <tr><th>solution</th><th>[${H3O}] or [${OH}]</th><th>pH</th></tr>
        <tr><td>${M.EX2.hno3.toFixed(3)} M HNO<sub>3</sub></td><td>[${H3O}] = ${M.EX2.hno3.toFixed(3)} M</td><td>${f(M.ex2Acid)}</td></tr>
        <tr><td>${M.EX2.baoh2.toFixed(4)} M Ba(OH)<sub>2</sub></td><td>[${OH}] = 2 × ${M.EX2.baoh2.toFixed(4)} = ${(2 * M.EX2.baoh2).toFixed(3)} M</td><td>14.00 − ${f(14 - M.ex2Base)} = ${f(M.ex2Base)}</td></tr>
      </table>
      <p>For a base, find [${OH}] first, then pOH, then pH = 14.00 − pOH.</p>`,
    cam: { target: [ST.ion, 0.3, 0], az: 6, el: 12, dist: 31 }, lit: 'strong', look: {}, scene: 'ion',
    fig: 'Strong acid beside weak acid',
  },
  {
    kicker: '8.3', title: 'Weak acids and bases', sub: 'ionized a little, at equilibrium',
    body: `
      <p class="lede">A <b>weak acid</b> ionizes only partly. Most of its molecules stay whole, and the ionization is an equilibrium with an <b>acid dissociation constant</b> <i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + \mathrm{H_2O} \\ &\rightleftharpoons ${tH3O} + ${tA}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}K_a &= \frac{[${tH3O}][${tA}]}{[${tHA}]} \\ &= ${st(M.KA)}\end{aligned}`)}</div>
      <p><b>Example.</b> The right jar is ${M.ION.c.toFixed(2)} M acetic acid. Let <i>x</i> = [${H3O}] = [${AC}]. Since <i>K</i><sub>a</sub> is small, <i>x</i> is small beside ${M.ION.c.toFixed(2)}, and</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{x^2}{${M.ION.c.toFixed(2)} - x} &\approx \frac{x^2}{${M.ION.c.toFixed(2)}} = ${st(M.KA)} \\ x &= ${st(M.APPROX_X, 2)}\ \text{M} \\ \text{pH} &= ${f(M.p(M.APPROX_X))}\end{aligned}`)}</div>
      <p>Check the shortcut: <i>x</i> is ${f(100 * M.APPROX_X / M.ION.c, 1)}% of ${M.ION.c.toFixed(2)}, under 5%, so dropping it was safe (solving exactly gives pH ${f(M.WEAK_PH)}). The <b>percent ionization</b>, 100<i>x</i>/[HA]<sub>0</sub>, is ${f(M.WEAK_PCT, 1)}%. Same concentration as the HCl, but a pH of ${f(M.p(M.APPROX_X))}, not ${f(M.STRONG_PH)}. In the jar, at most one of the ${M.ION.n} molecules is apart at any moment; averaged over time, ${f(M.WEAK_PCT, 1)}%.</p>
      <p>Dilute the acid tenfold, to ${M.DILUTE.c.toFixed(3)} M, and the percent ionization rises to ${f(M.DILUTE_PCT, 1)}%, though [${H3O}] falls.</p>
      <p>A <b>weak base</b> takes protons from water, with a <b>base dissociation constant</b> <i>K</i><sub>b</sub>. For ${M.NH3.c.toFixed(2)} M NH<sub>3</sub>, <i>K</i><sub>b</sub> = ${sci(M.KB_NH3)}:</p>
      <div class="eq">${tex(String.raw`\mathrm{NH_3} + \mathrm{H_2O} \rightleftharpoons \mathrm{NH_4^+} + ${tOH}`)}</div>
      <p>[${OH}] = √(<i>K</i><sub>b</sub> × ${M.NH3.c.toFixed(2)}) = ${sci(M.NH3_OH, 2)} M, pOH = ${f(M.p(M.NH3_OH))}, pH = ${f(M.NH3_PH)}.</p>
      <p>For an acid and its conjugate base, <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>: acetate’s <i>K</i><sub>b</sub> is ${sci(M.KB_AC)}. The stronger the acid, the weaker its conjugate base.</p>`,
    cam: { target: [ST.ion, 0.3, 0], az: -6, el: 12, dist: 31 }, lit: 'weak', look: {}, scene: 'ion',
    fig: 'Strong acid beside weak acid',
  },
  {
    kicker: '8.4', title: 'Acid–base reactions', sub: 'the proton changes hands',
    body: `
      <p class="lede">In a <b>Brønsted–Lowry</b> reaction the acid gives a proton and the base takes it. In the figure, hydroxide takes the proton from acetic acid:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + ${tOH} \\ &\rightarrow ${tA} + \mathrm{H_2O}\end{aligned}`)}</div>
      <p>What is left of the acid, ${AC}, is its <b>conjugate base</b>; the base becomes its <b>conjugate acid</b>, H<sub>2</sub>O. A conjugate pair differs by one H<sup>+</sup>. The blue cloud is the negative charge: it starts on the hydroxide and ends shared by acetate’s two O atoms. Water can act as either acid or base: it is <b>amphoteric</b>.</p>
      <p>A reaction of an acid with a strong base, or of a base with a strong acid, goes essentially to completion. So do the stoichiometry first, then any equilibrium. At the point where the moles match:</p>
      <table class="data">
        <tr><th>mix</th><th>net ionic equation</th><th>solution</th></tr>
        <tr><td>strong acid + strong base</td><td>H<sub>3</sub>O<sup>+</sup> + OH<sup>−</sup> → 2H<sub>2</sub>O</td><td>neutral, pH 7</td></tr>
        <tr><td>weak acid + strong base</td><td>HA + OH<sup>−</sup> → A<sup>−</sup> + H<sub>2</sub>O</td><td>basic: A<sup>−</sup> is a weak base</td></tr>
        <tr><td>strong acid + weak base</td><td>B + H<sub>3</sub>O<sup>+</sup> → BH<sup>+</sup> + H<sub>2</sub>O</td><td>acidic: BH<sup>+</sup> is a weak acid</td></tr>
      </table>
      <p>Weak acids and bases are written as molecules, strong ones as ions, and spectators like Na<sup>+</sup> are left out.</p>
      <p><b>Partly neutralized.</b> Mix ${M.MIX4.va.toFixed(1)} mL of ${M.MIX4.ca.toFixed(2)} M ${HA} with ${M.MIX4.vb.toFixed(1)} mL of ${M.MIX4.cb.toFixed(2)} M NaOH: ${(M.mix4.na * 1000).toFixed(1)} mmol of acid, ${(M.mix4.nb * 1000).toFixed(1)} mmol of OH<sup>−</sup>. The base is used up, leaving ${(M.mix4.HA * 1000).toFixed(1)} mmol of ${HA} and ${(M.mix4.A * 1000).toFixed(1)} mmol of ${AC}: a weak acid with its conjugate base, a <b>buffer</b> (8.8), at pH = p<i>K</i><sub>a</sub> = ${f(M.mix4.pH)}.</p>`,
    cam: { target: [ST.react + 2.0, 0.6, 0], az: 0, el: 12, dist: 20 }, lit: 'proton', look: {}, scene: 'react',
    fig: 'A proton changes hands',
  },
  {
    kicker: '8.5', title: 'Titrations', sub: 'reading the curve',
    body: `
      <p class="lede">In a <b>titration</b>, a base of known concentration is added to an acid until it has reacted with all of it: the <b>equivalence point</b>, where mol of base added = mol of acid at the start.</p>
      <p>Here ${T.Va.toFixed(1)} mL of ${T.Ca.toFixed(3)} M ${HA} is titrated with ${T.Cb.toFixed(3)} M NaOH. The equivalence point is at</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_b &= \frac{C_a V_a}{C_b} = \frac{(${T.Ca.toFixed(3)})(${T.Va.toFixed(1)}\ \text{mL})}{${T.Cb.toFixed(3)}} \\ &= ${M.VEQ.toFixed(1)}\ \text{mL}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>NaOH added</th><th>in the flask</th><th>pH</th></tr>
        <tr><td>0 mL</td><td>the weak acid alone</td><td>${f(M.PH0)}</td></tr>
        <tr><td>${M.VHALF.toFixed(2)} mL, half-equivalence</td><td>[${HA}] = [${AC}]</td><td>p<i>K</i><sub>a</sub> = ${PKA}</td></tr>
        <tr><td>${M.VEQ.toFixed(1)} mL, equivalence</td><td>${M.EQ_A.toFixed(4)} M ${AC} only</td><td>${f(M.PH_EQ)}</td></tr>
        <tr><td>${M.PAST.V.toFixed(1)} mL</td><td>excess OH<sup>−</sup>, ${sci(M.PAST_OH, 2)} M</td><td>${f(M.PAST_PH)}</td></tr>
      </table>
      <p>Before equivalence the flask holds both the acid and its conjugate base, a buffer, so the pH climbs slowly. Halfway there, half the acid has been converted and [HA] = [A<sup>−</sup>], so pH = p<i>K</i><sub>a</sub> (blue): read p<i>K</i><sub>a</sub> off a curve here. At equivalence only acetate is left, a weak base: [${OH}] = √(<i>K</i><sub>b</sub> × ${M.EQ_A.toFixed(4)}) = ${sci(M.EQ_OH, 1)} M, so the pH is ${f(M.PH_EQ)}, above 7. Phenolphthalein in the flask turns pink (red here) above pH ${T.ind}, right at the steep jump.</p>
      <p>A strong acid titrated with a strong base reaches equivalence at pH 7; a weak base titrated with a strong acid, below 7. A diprotic acid such as H<sub>2</sub>SO<sub>3</sub> shows two equivalence points, the second needing as much base again as the first.</p>`,
    cam: { target: [ST.titr + 2.2, -0.2, 0], az: -4, el: 3, dist: 30 }, lit: 'halfeq', look: {}, scene: 'titr',
    fig: 'A weak acid titrated with NaOH',
  },
  {
    kicker: '8.6', title: 'Structure and acid strength', sub: 'why some protons leave more easily',
    body: `
      <p class="lede">How easily an acid loses its proton depends on how tightly the H is held, and on how stable the conjugate base is once it has gone.</p>
      <p><b>H–X acids.</b> Down group 17 the halogen atom gets larger, the H–X bond gets longer and weaker, and the acid gets stronger. Bond strength outweighs polarity here: F is the most electronegative, yet HF is the only weak one.</p>
      <table class="data">
        <tr><th></th>${M.HX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>H–X bond enthalpy (kJ/mol)</th>${M.HX.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>in water</th>${M.HX.map(([, , k]) => `<td>${k ? `weak, <i>K</i><sub>a</sub> = ${sci(k)}` : 'strong'}</td>`).join('')}</tr>
      </table>
      <p><b>Oxoacids</b>, where the H is on an O. A more electronegative central atom pulls electron density away from the O–H bond and steadies the negative charge left behind:</p>
      <table class="data">
        <tr><th></th>${M.HOX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>electronegativity of X</th>${M.HOX.map(([, e]) => `<td>${e.toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>a</sub></th>${M.HOX.map(([, , k]) => `<td>${sci(k)}</td>`).join('')}</tr>
      </table>
      <p>More O atoms on the central atom does the same, more strongly. In the figure each acid loses its proton (red), and the blue clouds show where the conjugate base’s negative charge sits: on one O in ClO<sup>−</sup>, shared over two in ClO<sub>2</sub><sup>−</sup> and three in ClO<sub>3</sub><sup>−</sup>. A charge spread out by resonance is more stable, so HOCl (<i>K</i><sub>a</sub> = ${sci(M.OXO[0].Ka)}) is weak, HClO<sub>2</sub> (<i>K</i><sub>a</sub> = ${sci(M.OXO[1].Ka)}) is much stronger, and HClO<sub>3</sub> and HClO<sub>4</sub> are strong.</p>
      <p><b>Carboxylic acids.</b> Acetic acid (p<i>K</i><sub>a</sub> ${PKA}) is a far stronger acid than ethanol (p<i>K</i><sub>a</sub> about 16), though both lose an H from an O–H: acetate’s charge is shared by two O atoms through resonance, while ethoxide’s sits on one.</p>`,
    cam: { target: [ST.struct, 0.3, 0], az: 0, el: 14, dist: 30 }, lit: 'hclo3', look: {}, scene: 'struct',
    fig: 'HOCl, HClO₂ and HClO₃ lose a proton',
  },
  {
    kicker: '8.7', title: 'pH and pKa', sub: 'which form wins',
    body: `
      <p class="lede">Compare the pH of a solution with the p<i>K</i><sub>a</sub> of an acid in it, and you know which form of the acid is in the majority.</p>
      <table class="data">
        <tr><th>pH &lt; p<i>K</i><sub>a</sub></th><td>[HA] &gt; [A<sup>−</sup>]: mostly protonated</td></tr>
        <tr><th>pH = p<i>K</i><sub>a</sub></th><td>[HA] = [A<sup>−</sup>]</td></tr>
        <tr><th>pH &gt; p<i>K</i><sub>a</sub></th><td>[A<sup>−</sup>] &gt; [HA]: mostly deprotonated</td></tr>
      </table>
      <p>Each pH unit away from p<i>K</i><sub>a</sub> is another factor of 10 in [A<sup>−</sup>]/[HA]. For acetic acid (p<i>K</i><sub>a</sub> ${PKA}) at pH ${f(M.PKA - 1)}, the acid form is ${f(100 * M.fracHA(M.PKA - 1), 0)}%; at pH ${f(M.PKA + 1)}, ${f(100 * M.fracHA(M.PKA + 1), 0)}%.</p>
      <p>In the figure the red line sweeps the pH. The black curve is the fraction of acetic acid still protonated, the blue the fraction as acetate; they cross at p<i>K</i><sub>a</sub>. The tray of twenty molecules keeps the count.</p>
      <p><b>Indicators.</b> An acid–base indicator is a weak acid, HIn, whose two forms have different colors. It changes color over about p<i>K</i><sub>a</sub> ± 1 of the indicator. For a titration, pick one whose range contains the equivalence pH:</p>
      <table class="data">
        <tr><th>indicator</th><th>changes over pH</th></tr>
        ${M.INDICATORS.map(([n, a, b]) => `<tr><td>${n}</td><td>${a.toFixed(1)}–${b.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>Acetic acid titrated with NaOH (equivalence at pH ${f(M.PH_EQ)}) needs phenolphthalein; methyl red would change color long before the equivalence point.</p>`,
    cam: { target: [ST.dist - 0.4, 0.1, 0], az: -4, el: 4, dist: 29 }, lit: 'tray', look: {}, scene: 'dist',
    fig: 'Acetic acid and acetate against pH',
  },
  {
    kicker: '8.8', title: 'Buffers', sub: 'holding the pH steady',
    body: `
      <p class="lede">A <b>buffer</b> holds a weak acid and its conjugate base, both in large amounts. Add a little strong acid or base and its pH barely moves.</p>
      <p>Each partner takes care of one kind of intruder, turning a strong acid or base into a weak one:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}${tH3O} + ${tA} \\ \rightarrow ${tHA} + \mathrm{H_2O} \\[4pt] ${tOH} + ${tHA} \\ \rightarrow ${tA} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>The jar is ${M.BUF.V.toFixed(2)} L holding ${(M.BUF.HA * M.BUF.mol).toFixed(3)} mol of each; each molecule drawn stands for ${M.BUF.mol.toFixed(3)} mol, and each blue cloud marks an acetate. Three H<sub>3</sub>O<sup>+</sup> drop in and are taken up; then three OH<sup>−</sup>.</p>
      <table class="data">
        <tr><th>add to 1.00 L</th><th>buffer</th><th>pure water</th></tr>
        <tr><td>nothing</td><td>${PKA}</td><td>7.00</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol HCl</td><td>${f(M.BUF_ACID)}</td><td>${f(M.WATER_ACID)}</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol NaOH</td><td>${f(M.BUF_BASE)}</td><td>${f(14 - M.WATER_ACID)}</td></tr>
      </table>
      <p>With HCl, the acetate falls to ${((M.BUF.A - 1) * M.BUF.mol).toFixed(3)} mol and the acetic acid rises to ${((M.BUF.HA + 1) * M.BUF.mol).toFixed(3)} mol. The added acid is now weak acid, which barely ionizes, and the ratio of the partners has hardly changed, so the pH falls by only ${f(M.PKA - M.BUF_ACID)}. In water the same acid drops the pH by five units.</p>
      <p>A strong acid with its salt, such as HCl with NaCl, is not a buffer: Cl<sup>−</sup> is too weak a base to take up H<sub>3</sub>O<sup>+</sup>.</p>`,
    cam: { target: [ST.buffer + 0.2, 0.6, 0], az: 0, el: 10, dist: 27 }, lit: 'added', look: {}, scene: 'buffer',
    fig: 'A buffer takes in acid and base',
  },
  {
    kicker: '8.9', title: 'The Henderson–Hasselbalch equation', sub: 'pH from a ratio',
    body: `
      <p class="lede">Take −log of both sides of the <i>K</i><sub>a</sub> expression and solve for pH:</p>
      <div class="eq">${tex(String.raw`\text{pH} = \text{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>The pH of a buffer is set by the <i>ratio</i> of its partners. Equal amounts give pH = p<i>K</i><sub>a</sub>; ten times as much base as acid, p<i>K</i><sub>a</sub> + 1; a tenth as much, p<i>K</i><sub>a</sub> − 1. In the figure the ratio swings and the point slides up and down a line of slope 1 through p<i>K</i><sub>a</sub>.</p>
      <p>Use the amounts after any reaction with added strong acid or base. Both partners share one volume, so a ratio of moles works as well as a ratio of molarities.</p>
      <p><b>Example.</b> ${EX9A()} </p>
      <p><b>Designing a buffer.</b> For pH ${M.EX9.target.toFixed(2)} from acetic acid and sodium acetate:</p>
      <div class="eq">${tex(String.raw`\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} = 10^{\,${M.EX9.target.toFixed(2)} - ${PKA}} = ${f(M.ex9Ratio)}`)}</div>
      <p>Choose an acid whose p<i>K</i><sub>a</sub> is within about 1 of the pH wanted. Diluting a buffer with water leaves the ratio, and so the pH, unchanged.</p>`,
    cam: { target: [ST.hh - 1.6, -0.2, 0], az: -4, el: 4, dist: 26 }, lit: 'line', look: {}, scene: 'hh',
    fig: 'pH against the ratio of the partners',
  },
  {
    kicker: '8.10', title: 'Buffer capacity', sub: 'how much a buffer can take',
    body: `
      <p class="lede"><b>Buffer capacity</b> is how much strong acid or base a buffer can take before its pH changes sharply. It grows with the amounts of the two partners.</p>
      <p>The two buffers in the figure have the same pH, ${PKA}, since each has equal amounts of ${HA} and ${AC}. One is ${M.CAP.lo.toFixed(3)} M in each partner, the other ${M.CAP.hi.toFixed(2)} M. HCl goes into both. Each H<sub>3</sub>O<sup>+</sup> uses up one acetate; when the acetate is gone, the next acid has nothing to react with and the pH falls fast. The dilute buffer runs out at ${M.CAP.lo.toFixed(3)} mol per liter, the concentrated one at ${M.CAP.hi.toFixed(2)}.</p>
      <table class="data">
        <tr><th>after ${M.CAP.ex.toFixed(3)} mol HCl per liter</th><th>pH</th></tr>
        <tr><td>${M.CAP.lo.toFixed(3)} M buffer</td><td>${PKA} + log(${(M.CAP.lo - M.CAP.ex).toFixed(3)}/${(M.CAP.lo + M.CAP.ex).toFixed(3)}) = ${f(M.capHH(M.CAP.lo))}</td></tr>
        <tr><td>${M.CAP.hi.toFixed(2)} M buffer</td><td>${PKA} + log(${(M.CAP.hi - M.CAP.ex).toFixed(2)}/${(M.CAP.hi + M.CAP.ex).toFixed(2)}) = ${f(M.capHH(M.CAP.hi))}</td></tr>
        <tr><td>pure water</td><td>−log ${M.CAP.ex.toFixed(3)} = ${f(M.CAP_WATER)}</td></tr>
      </table>
      <p>The ratio matters too. A buffer’s capacity for acid is its amount of A<sup>−</sup>; its capacity for base is its amount of HA. With equal amounts it resists both equally; with more A<sup>−</sup> than HA it takes more acid than base.</p>`,
    cam: { target: [ST.cap + 0.6, 0.2, 0], az: -4, el: 4, dist: 27 }, lit: 'dilute', look: {}, scene: 'cap',
    fig: 'Two buffers, the same pH, ten times apart',
  },
  {
    kicker: '8.11', title: 'pH and solubility', sub: 'acid dissolves salts of weak bases',
    body: `
      <p class="lede">A salt whose anion is a weak base dissolves better as the pH falls.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\mathrm{CaF_2}(s) \rightleftharpoons \mathrm{Ca^{2+}}(aq) + 2\,\mathrm{F^-}(aq) \\ \mathrm{F^-} + ${tH3O} \rightarrow \mathrm{HF} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>F<sup>−</sup> is the conjugate base of a weak acid, HF. In acid, H<sub>3</sub>O<sup>+</sup> takes F<sup>−</sup> out of solution as HF. That lowers [F<sup>−</sup>], so <i>Q</i> falls below <i>K</i><sub>sp</sub> and more solid dissolves (Le Châtelier). In the figure, the crystal in neutral water loses an ion now and then and takes it back; in acid, each F<sup>−</sup> that leaves is caught as HF and the crystal dissolves.</p>
      <table class="data">
        <tr><th>more soluble in acid</th><td>salts of basic anions: OH<sup>−</sup>, F<sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, PO<sub>4</sub><sup>3−</sup>, S<sup>2−</sup> (Mg(OH)<sub>2</sub>, CaF<sub>2</sub>, CaCO<sub>3</sub> …)</td></tr>
        <tr><th>not affected by pH</th><td>salts of the conjugate bases of strong acids: Cl<sup>−</sup>, Br<sup>−</sup>, I<sup>−</sup> (AgCl, PbI<sub>2</sub> …)</td></tr>
      </table>
      <p>The same reasoning runs the other way: raising the pH adds OH<sup>−</sup>, a common ion, and makes Mg(OH)<sub>2</sub> less soluble. What matters here is the direction of the change; no calculation of solubility at a given pH is needed.</p>`,
    cam: { target: [ST.sol, 0.4, 0], az: 0, el: 14, dist: 26 }, lit: 'acid', look: {}, scene: 'sol',
    fig: 'CaF₂ in neutral water and in acid',
  },
];
function EX9A() {
  return `A buffer is ${M.EX9.A.toFixed(2)} M CH<sub>3</sub>COONa and ${M.EX9.HA.toFixed(2)} M ${HA}: pH = ${PKA} + log(${M.EX9.A.toFixed(2)}/${M.EX9.HA.toFixed(2)}) = ${PKA} + ${f(Math.log10(M.EX9.A / M.EX9.HA))} = ${f(M.ex9PH)}.`;
}

// ---------- click a thing: what it is, with its live numbers ----------
const r2 = x => f(x, 2);
export const PLATES = {
  burette: { text: `A burette delivers a measured volume of titrant. It holds ${T.Cb.toFixed(3)} M NaOH; the volume added is read from the scale.`, facts: s => [['NaOH added', `${M.titrV(s).toFixed(1)} mL`], ['mol OH⁻ added', `${(T.Cb * M.titrV(s)).toFixed(2)} mmol`]] },
  flask: { text: `${T.Va.toFixed(1)} mL of ${T.Ca.toFixed(3)} M acetic acid (${(T.Ca * T.Va).toFixed(2)} mmol) with a drop of phenolphthalein, which turns pink above pH ${T.ind}.`, facts: s => { const V = M.titrV(s), nA = T.Ca * T.Va, nB = T.Cb * V; return [['CH₃COOH left', `${Math.max(nA - nB, 0).toFixed(2)} mmol`], ['CH₃COO⁻ made', `${Math.min(nA, nB).toFixed(2)} mmol`], ['excess OH⁻', `${Math.max(nB - nA, 0).toFixed(2)} mmol`]]; } },
  curve: { text: 'The titration curve: slow rise through the buffer region, a steep jump at the equivalence point, then the slow rise of excess base.', facts: s => { const V = M.titrV(s); return [['V', `${V.toFixed(1)} mL`], ['pH', r2(M.titrPH(V))]]; } },
  halfeq: { text: 'Halfway to equivalence, half the acid has become acetate: [HA] = [A⁻], so pH = pKa. This is how pKa is read from a curve.', facts: () => [['volume', `${M.VHALF.toFixed(2)} mL`], ['pH = pKa', PKA], ['Ka', '1.8 × 10⁻⁵']] },
  equiv: { text: 'At equivalence all the acid has reacted. Only acetate, a weak base, is left, so the pH is above 7.', facts: () => [['volume', `${M.VEQ.toFixed(1)} mL`], ['[CH₃COO⁻]', `${M.EQ_A.toFixed(4)} M`], ['pH', r2(M.PH_EQ)]] },
  waters: { text: 'Liquid water. At 25 °C only about two molecules in a billion are ionized at any moment.', facts: () => [['[H₃O⁺] = [OH⁻]', '1.0 × 10⁻⁷ M'], ['Kw', '1.0 × 10⁻¹⁴']] },
  pair: { text: 'Autoionization: one water molecule gives a proton (red) to another, making H₃O⁺ and OH⁻. The reverse, neutralization, happens just as often at equilibrium.', facts: s => [['now', M.pairState(s).ions ? 'H₃O⁺ + OH⁻' : '2 H₂O']] },
  scale: { text: 'pH and pOH at 25 °C: whatever the solution, pH + pOH = 14.00 because [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴.', facts: s => { const pH = M.scalePH(s); return [['pH', r2(pH)], ['pOH', r2(14 - pH)], ['[H₃O⁺]', `${sciU(10 ** -pH, 1)} M`], ['[OH⁻]', `${sciU(10 ** (pH - 14), 1)} M`]]; } },
  strong: { text: 'A strong acid is ionized completely: the jar holds H₃O⁺ and Cl⁻, and no HCl molecules.', facts: () => [['[HCl] formal', '0.10 M'], ['[H₃O⁺]', '0.10 M'], ['pH', r2(M.STRONG_PH)]] },
  weak: { text: 'A weak acid ionizes only a little; molecules come apart and recombine, an equilibrium. The blue cloud marks an acetate ion while one exists.', facts: s => [['ionized now', `${M.ionizedNow(s)} of ${M.ION.n}`], ['on average', `${M.WEAK_PCT.toFixed(1)}%`], ['[H₃O⁺]', `${sciU(M.WEAK_X, 2)} M`], ['pH', r2(M.WEAK_PH)]] },
  acetic: { text: 'Acetic acid, CH₃COOH, gives the H on its O–H to the hydroxide and becomes acetate, CH₃COO⁻, its conjugate base. The charge is shared by both O atoms.', facts: s => [['now', M.reactState(s).hop < 0.5 ? 'CH₃COOH' : 'CH₃COO⁻']] },
  hydroxide: { text: 'Hydroxide, a strong base, takes the proton and becomes water, its conjugate acid.', facts: s => [['now', M.reactState(s).hop < 0.5 ? 'OH⁻' : 'H₂O']] },
  proton: { text: 'The proton, H⁺. It moves from the acid to the base; nothing else in a Brønsted–Lowry reaction changes partner.', facts: () => [['acid', 'gives H⁺'], ['base', 'takes H⁺']] },
  hocl: { text: 'Hypochlorous acid. After the H leaves, the negative charge on ClO⁻ sits on one O: a weak acid.', facts: () => [['Ka', '3.0 × 10⁻⁸'], ['O atoms on Cl', '1']] },
  hclo2: { text: 'Chlorous acid. The charge on ClO₂⁻ is shared by two O atoms by resonance: a much stronger acid.', facts: () => [['Ka', '1.1 × 10⁻²'], ['O atoms on Cl', '2']] },
  hclo3: { text: 'Chloric acid. The charge on ClO₃⁻ is spread over three O atoms: a strong acid.', facts: () => [['Ka', 'large (strong)'], ['O atoms on Cl', '3']] },
  fractions: { text: 'The fraction of acetic acid in each form against pH. They are equal where pH = pKa.', facts: s => { const pH = M.distPH(s), fr = M.fracHA(pH); return [['pH', r2(pH)], ['CH₃COOH', `${(100 * fr).toFixed(0)}%`], ['CH₃COO⁻', `${(100 * (1 - fr)).toFixed(0)}%`]]; } },
  tray: { text: 'Twenty acetic acid molecules at the swept pH: how many carry their proton.', facts: s => { const pH = M.distPH(s); return [['pH − pKa', r2(pH - M.PKA)], ['protonated', `${Math.round(20 * M.fracHA(pH))} of 20`]]; } },
  buffer: { text: 'An acetic acid–acetate buffer. Acetate (blue clouds) takes up added H₃O⁺; acetic acid gives a proton to added OH⁻.', facts: s => { const b = M.bufNow(s); return [['CH₃COOH', `${(b.HA * M.BUF.mol).toFixed(3)} mol`], ['CH₃COO⁻', `${(b.A * M.BUF.mol).toFixed(3)} mol`], ['pH', r2(b.pH)]]; } },
  added: { text: 'Strong acid and then strong base, 0.010 mol at a time. Each is turned into water and a weak partner of the buffer.', facts: s => [['protons taken up, net', `${M.bufNet(s)}`]] },
  gauge: { text: 'The buffer’s pH (red) beside the pH of pure water given the same additions (gray).', facts: s => { const b = M.bufNow(s); return [['buffer', r2(b.pH)], ['water', r2(b.water)]]; } },
  line: { text: 'pH = pKa + log([A⁻]/[HA]): a straight line of slope 1 through pKa.', facts: s => { const L = M.hhLog(s); return [['[A⁻]/[HA]', r2(10 ** L)], ['log ratio', r2(L)], ['pH', r2(M.PKA + L)]]; } },
  bars: { text: 'The concentrations of acetic acid (gray) and acetate (blue), always adding to 0.20 M.', facts: s => { const L = M.hhLog(s), a = 0.2 * 10 ** L / (1 + 10 ** L); return [['[HA]', `${(0.2 - a).toFixed(3)} M`], ['[A⁻]', `${a.toFixed(3)} M`]]; } },
  dilute: { text: 'A buffer 0.050 M in each partner. It holds near pH 4.74 until its 0.050 mol of acetate per liter is used up.', facts: s => { const x = M.capX(s); return [['HCl added', `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.lo, x))]]; } },
  conc: { text: 'A buffer 0.50 M in each partner: the same pH, ten times the capacity.', facts: s => { const x = M.capX(s); return [['HCl added', `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.hi, x))]]; } },
  reserve: { text: 'The acetate left in each buffer. Capacity for acid is this amount: when it reaches zero, the buffer is spent.', facts: s => { const x = M.capX(s); return [['0.050 M buffer', `${Math.max(M.CAP.lo - x, 0).toFixed(3)} mol/L`], ['0.50 M buffer', `${Math.max(M.CAP.hi - x, 0).toFixed(3)} mol/L`]]; } },
  neutral: { text: 'CaF₂ in neutral water: a few ions leave the crystal and come back. Dissolution and precipitation balance with little dissolved.', facts: () => [['pH', '7']] },
  acid: { text: 'CaF₂ in acid: each F⁻ that leaves meets H₃O⁺ and becomes HF, so it cannot return, and the crystal keeps dissolving.', facts: () => [['pH', '2'], ['F⁻ + H₃O⁺', '→ HF + H₂O']] },
};
