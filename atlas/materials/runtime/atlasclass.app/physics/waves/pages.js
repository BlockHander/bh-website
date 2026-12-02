// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
// a × 10ⁿ, in HTML and in tex
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const nm = x => (x * 1e9).toFixed(0), mm = (x, n = 2) => (x * 1e3).toFixed(n);
const S = M.STRING;

export const PAGES = [
  {
    kicker: 'Chapter 18', title: 'Waves, sound and physical optics', sub: 'waves, interference and light',
    body: `
      <p class="lede">A wave carries energy from place to place while the stuff it travels through stays where it is. A plucked string, the air in a pipe, and light itself all do it.</p>
      <p>In the figure a string fixed at both ends shakes in three loops. Two waves run along it in opposite directions and add up so that some points never move at all. Below it, the air in an open pipe and a closed one does the same thing along the pipe.</p>
      <p>This chapter starts with what a wave is and how fast it goes, then follows waves to boundaries, through polarizers and past moving sources. Then it adds waves together: beats, standing waves, and the bright and dark fringes that light makes through slits and in thin films, the proof that light is a wave.</p>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 34 }, lit: 'standing', look: {}, scene: 'stand',
    fig: 'A string and two pipes in standing waves',
  },
  {
    kicker: '18.1', title: 'Properties of wave pulses and waves', sub: 'energy moves, the medium stays',
    body: `
      <p class="lede">A <b>wave</b> carries energy and momentum from one place to another without carrying matter along with it. Each bit of the medium moves a little and returns; the disturbance is what travels.</p>
      <p><b>Mechanical waves</b>, such as waves on a string or sound, need a medium to travel through. <b>Electromagnetic waves</b> need none: light crosses empty space at <i>c</i> = ${sci(M.C_LIGHT)} m/s.</p>
      <p>In a <b>transverse</b> wave the medium moves perpendicular to the direction the wave travels, like the string in the figure. In a <b>longitudinal</b> wave it moves back and forth along that direction, making <b>compressions</b>, where the medium is crowded together, and <b>rarefactions</b>, where it is spread out. Sound in air is longitudinal.</p>
      <p>The speed of a wave is set by the medium, not by how hard or how often it is shaken. On a string under tension <i>F</i><sub>T</sub> with mass per length <i>m</i>/ℓ:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{F_T}{m/\ell}}`)}</div>
      <p><b>Example.</b> A string with <i>m</i>/ℓ = ${S.mu.toFixed(4)} kg/m is held at ${f(S.FT)} N:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{${f(S.FT)}\ \text{N}}{${S.mu.toFixed(4)}\ \text{kg/m}}} = ${f(M.V_STRING)}\ \text{m/s}`)}</div>
      <p>Four times the tension doubles the speed, to ${f(M.V_STRING4, 0)} m/s. Sound travels about ${M.V_SOUND} m/s in air at 20 °C, and faster in warmer air.</p>
      <p>The <b>amplitude</b> is the largest displacement from rest. A bigger amplitude carries more energy. For sound, the amplitude is how far the pressure swings above and below normal, and it sets the loudness.</p>`,
    cam: { target: [ST.pulse, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'bit', look: {}, scene: 'pulse',
    fig: 'A transverse pulse and a longitudinal wave',
  },
  {
    kicker: '18.2', title: 'Periodic waves', sub: 'λ = v/f',
    body: `
      <p class="lede">A source that repeats its motion sends out a <b>periodic wave</b>. Each point of the medium goes through the same cycle, over and over.</p>
      <p>The <b>period</b> <i>T</i> is the time for one cycle, and the <b>frequency</b> <i>f</i> is the number of cycles per second:</p>
      <div class="eq">${tex(String.raw`T = \frac{1}{f}`)}</div>
      <p>The <b>wavelength</b> λ is the length of one cycle along the wave, crest to crest. In one period the wave moves one wavelength, so</p>
      <div class="eq">${tex(String.raw`v = \frac{\lambda}{T} = \lambda f \qquad \lambda = \frac{v}{f}`)}</div>
      <p><b>Example.</b> The string of 14.1 (<i>v</i> = ${f(M.V_STRING)} m/s) is shaken at ${f(M.PER.f)} Hz:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${f(M.V_STRING)}}{${f(M.PER.f)}} = ${M.PER_LAM.toFixed(2)}\ \text{m} \\ T &= \frac{1}{${f(M.PER.f)}} = ${M.PER_T.toFixed(4)}\ \text{s}\end{aligned}`)}</div>
      <p>The two graphs look alike but say different things. Displacement against position, a snapshot of the whole string, shows λ: ${tex.inline(String.raw`y(x) = A\cos(2\pi x/\lambda)`)}. Displacement against time, for one point, shows <i>T</i>: ${tex.inline(String.raw`y(t) = A\cos(2\pi f t)`)}.</p>
      <p>The source sets the frequency; the medium sets the speed. So for sound, a higher <b>pitch</b> is a higher frequency and a shorter wavelength: a ${M.SOUND.f} Hz tuning fork makes waves ${M.SOUND_LAM.toFixed(3)} m long in air. The amplitude does not depend on the frequency, but at the same amplitude a higher-frequency wave carries more energy.</p>`,
    cam: { target: [ST.per, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'point', look: {}, scene: 'per',
    fig: 'Snapshot and history of a 40.0 Hz wave',
  },
  {
    kicker: '18.3', title: 'Boundary behavior of waves', sub: 'reflected, transmitted, sometimes inverted',
    body: `
      <p class="lede">When a wave reaches the boundary between two media, part of it is <b>reflected</b> back and part is <b>transmitted</b> into the new medium.</p>
      <p>Going into a medium where waves travel <b>more slowly</b> (a heavier string, say), the reflected pulse comes back <b>inverted</b>. Going into one where they travel <b>faster</b>, it comes back upright. The transmitted pulse is always upright.</p>
      <p>A string tied to a wall is the extreme case of the slow medium: the end cannot move, and the whole pulse reflects inverted. A string whose end is free to slide reflects it upright.</p>
      <p>The <b>frequency</b> does not change at a boundary: the new medium is shaken by the old one, cycle for cycle. The speed changes, so the wavelength changes with it.</p>
      <p><b>Example.</b> The ${f(M.PER.f)} Hz wave of 14.2 passes onto a string ${M.BND_MU} times heavier per meter, under the same tension:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v_2 &= \sqrt{\frac{${f(S.FT)}}{${M.BND_MU}(${S.mu.toFixed(4)})}} = ${f(M.V_HEAVY)}\ \text{m/s} \\ \lambda_2 &= \frac{${f(M.V_HEAVY)}}{${f(M.PER.f)}} = ${(M.V_HEAVY / M.PER.f).toFixed(2)}\ \text{m}\end{aligned}`)}</div>
      <p>Half the speed, half the wavelength, the same ${f(M.PER.f)} Hz. In the figure, the transmitted pulse is narrower on the slow string and wider on the fast one, for the same reason.</p>`,
    cam: { target: [ST.bnd, 0, 0], az: 0, el: 5, dist: 28 }, lit: 'lightHeavy', look: {}, scene: 'bnd',
    fig: 'A pulse meets a heavier string, and a lighter one',
  },
  {
    kicker: '18.4', title: 'Polarization', sub: 'only transverse waves can be polarized',
    body: `
      <p class="lede">In a transverse wave the medium, or the field, moves across the direction of travel, and across can mean up and down, side to side, or anything between. A wave that moves in one direction only is <b>polarized</b>.</p>
      <p>The light from the Sun or a bulb is <b>unpolarized</b>: its electric field points every way across the beam, changing all the time. A <b>polarizer</b> passes only the part of the field along its axis, so what comes out is polarized along that axis and has a lower intensity (power per area).</p>
      <p>A second polarizer, the <b>analyzer</b>, turned to the same axis passes that light on. Turned away, it passes less, and crossed at 90° it passes none.</p>
      <p>Only transverse waves can be polarized. Light can, which is evidence that light is a transverse wave. Sound cannot: its air moves only along the direction of travel, so there is no across to choose.</p>
      <p>Light reflected off water or a road is partly polarized, mostly side to side. Polarizing sunglasses have a vertical axis, so they block much of that glare while passing the rest of the view.</p>`,
    cam: { target: [ST.pol + 0.4, 0, 0], az: 30, el: 18, dist: 30 }, lit: 'analyzer', look: {}, scene: 'pol',
    fig: 'A polarizer and a turning analyzer',
  },
  {
    kicker: '18.5', title: 'Electromagnetic waves', sub: 'fields that carry themselves',
    body: `
      <p class="lede">An <b>electromagnetic wave</b> is an electric field and a magnetic field oscillating together. Each changing field makes the other, so the wave needs no medium.</p>
      <p>The two fields are perpendicular to each other and to the direction of travel: an EM wave is transverse. They rise and fall in step. In a vacuum every EM wave travels at <i>c</i> = ${sci(M.C_LIGHT)} m/s, so λ = <i>c</i>/<i>f</i>.</p>
      <p><b>Examples.</b> An FM radio station broadcasting at ${f(M.FM.f / 1e6, 0)} MHz, and green light of wavelength ${nm(M.GREEN.lam)} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.FM.f)}} = ${M.FM_LAM.toFixed(2)}\ \text{m} \\ f &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.GREEN.lam)}} = ${sciT(M.GREEN_F)}\ \text{Hz}\end{aligned}`)}</div>
      <p>The <b>electromagnetic spectrum</b> is the whole range, in order of decreasing wavelength (and increasing frequency):</p>
      <p class="eq">${M.SPECTRUM.join(' → ')}</p>
      <p>Visible light is a narrow band in the middle, from red (the longest wavelength) through orange, yellow, green and blue to violet (the shortest). The order is what matters, not the exact boundaries of each band.</p>`,
    cam: { target: [ST.em, -0.5, 0], az: 16, el: 12, dist: 30 }, lit: 'efield', look: {}, scene: 'em',
    fig: 'An electromagnetic wave and the spectrum',
  },
  {
    kicker: '18.6', title: 'The Doppler effect', sub: 'higher ahead, lower behind',
    body: `
      <p class="lede">An ambulance siren sounds higher as it comes toward you and drops in pitch as it passes and moves away. That change is the <b>Doppler effect</b>.</p>
      <p>The source sends out one crest per period, each spreading at the wave speed from wherever the source was when it left. A source moving toward a listener puts each new crest closer behind the last, so the crests arrive bunched up: a shorter wavelength and a <b>higher</b> observed frequency. Behind the source they are spread out: a longer wavelength and a <b>lower</b> frequency.</p>
      <p>The same happens if the listener moves instead: toward the source, more crests reach the listener each second. What matters is the relative motion. Approaching: higher; receding: lower. The larger the relative speed, the larger the shift.</p>
      <p>The source itself does not change its frequency. A listener moving along with it hears the true pitch.</p>
      <p>Light shows the effect too. A star or galaxy moving away from us has its light shifted toward longer wavelengths (a red shift); one approaching is shifted toward shorter ones.</p>
      <p>In the figure the source swings back and forth at up to ${f(M.DOP_RATIO, 2)} times the wave speed.</p>`,
    cam: { target: [ST.dop, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'crests', look: {}, scene: 'dop',
    fig: 'Crests from a moving source',
  },
  {
    kicker: '18.7', title: 'Wave interference and beats', sub: 'waves add where they meet',
    body: `
      <p class="lede">When two waves meet in the same medium, the displacement at each point is the sum of the displacements each wave would cause alone. That is the <b>principle of superposition</b>.</p>
      <p>Two pulses run into each other, add while they overlap, and pass on unchanged, as if the other had never been there. Where two crests or two troughs meet, the displacements add: <b>constructive interference</b>. Where a crest meets a trough, they cancel: <b>destructive interference</b>.</p>
      <p>Two sounds of slightly different frequency drift in and out of step. In step they add and the sound is loud; out of step they cancel and it is soft. The loudness rises and falls at the <b>beat frequency</b>:</p>
      <div class="eq">${tex(String.raw`|f_\text{beat}| = |f_1 - f_2|`)}</div>
      <p><b>Example.</b> Tuning forks of ${M.FORKS.f1} Hz and ${M.FORKS.f2} Hz sounded together beat ${M.FORKS_BEAT} times a second. In the figure, ${M.BEAT.f1} Hz and ${M.BEAT.f2} Hz beat ${M.BEAT_F} times in the second shown.</p>
      <p>Musicians tune this way: sound the note against a reference and adjust until the beats slow and stop. Beats tell you the difference between the frequencies, not which is higher; to find out, change one slightly and see whether the beats get faster or slower.</p>`,
    cam: { target: [ST.sup, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'beats', look: {}, scene: 'sup',
    fig: 'Pulses passing through each other, and beats',
  },
  {
    kicker: '18.8', title: 'Standing waves', sub: 'nodes, antinodes and harmonics',
    body: `
      <p class="lede">Two identical waves traveling in opposite directions, such as a wave on a string and its reflection from the end, add to a <b>standing wave</b>: a pattern that oscillates in place without traveling.</p>
      <p>At the <b>nodes</b> the two waves always cancel and the medium never moves. Halfway between, at the <b>antinodes</b>, it moves the most. Neighboring nodes are half a wavelength apart.</p>
      <p>Only certain wavelengths fit. A string fixed at both ends has a node at each end, so it holds a whole number of half-wavelengths, and its <b>harmonics</b> are</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\lambda_n = \frac{2L}{n} \qquad f_n = \frac{nv}{2L} \\ n = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p><b>Example.</b> The ${f(M.V_STRING)} m/s string is ${M.STAND.L.toFixed(2)} m long. Its fundamental is ${f(M.STAND_F1)} Hz, and the third harmonic in the figure is ${f(M.standF(3), 0)} Hz, with λ = ${M.STAND_LAM.toFixed(3)} m.</p>
      <p>In a pipe the air moves back and forth along the pipe. An <b>open</b> end is a displacement antinode; a <b>closed</b> end is a node. A pipe open at both ends behaves like the string (and like a string free at both ends): every harmonic, ${tex.inline(String.raw`f_n = nv/2L`)}. A pipe closed at one end has a node at one end and an antinode at the other, so it holds an odd number of quarter-wavelengths: ${tex.inline(String.raw`f_n = nv/4L`)}, with <i>n</i> odd only. So does a string fixed at one end and free at the other.</p>
      <table class="data">
        <tr><th>pipe ${M.PIPE.L.toFixed(3)} m, <i>v</i> = ${M.V_SOUND} m/s</th><td><i>n</i> = 1</td><td>2</td><td>3</td></tr>
        <tr><th>open at both ends (Hz)</th><td>${f(M.OPEN_F(1), 0)}</td><td>${f(M.OPEN_F(2), 0)}</td><td>${f(M.OPEN_F(3), 0)}</td></tr>
        <tr><th>closed at one end (Hz)</th><td>${f(M.CLOSED_F(1))}</td><td>none</td><td>${f(M.CLOSED_F(3))}</td></tr>
      </table>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 32 }, lit: 'nodes', look: {}, scene: 'stand',
    fig: 'Standing waves on a string and in pipes',
  },
  {
    kicker: '18.9', title: 'Diffraction', sub: 'waves spread through gaps and around edges',
    body: `
      <p class="lede">A wave passing through an opening, or past an edge, spreads out into the region behind it. That is <b>diffraction</b>. It is strongest when the opening is about the size of the wavelength.</p>
      <p>Sound, with wavelengths around a meter, bends around doorways, so you hear around corners. Light, with wavelengths near ${nm(M.SS.lam)} nm, needs a far narrower slit before the spreading is easy to see.</p>
      <p>Light through a single slit of width <i>a</i> makes a wide bright center with dimmer bands beside it. Light from the two halves of the slit cancels at the angles where the path difference across the slit, ${tex.inline(String.raw`\Delta D = a\sin\theta`)}, is a whole number of wavelengths:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}a\sin\theta = m\lambda \qquad a\frac{y_\text{min}}{L} \approx m\lambda \\ m = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p>The second form uses the small-angle approximation for a screen a distance <i>L</i> away.</p>
      <p><b>Example.</b> Light of ${nm(M.SS.lam)} nm passes a slit ${mm(M.SS.a, 4)} mm wide onto a screen ${f(M.SS.L, 2)} m away. The first dark fringe is at</p>
      <div class="eq">${tex(String.raw`\begin{aligned}y_1 &= \frac{\lambda L}{a} = \frac{(${sciT(M.SS.lam)})(${f(M.SS.L, 2)})}{${sciT(M.SS.a)}} \\ &= ${(M.SS_Y1 * 100).toFixed(2)}\ \text{cm}\end{aligned}`)}</div>
      <p>The central bright band runs from one first minimum to the other, ${(2 * M.SS_Y1 * 100).toFixed(2)} cm, twice as wide as the others. A narrower slit spreads the pattern wider. The pattern also depends on the opening's shape: a round hole makes a bright disk with rings around it.</p>`,
    cam: { target: [ST.slit + 2.2, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'slitScreen', look: {}, scene: 'slit',
    fig: 'A single slit and its fringes',
  },
  {
    kicker: '18.10', title: 'Double-slit interference and diffraction gratings', sub: 'd sin θ = mλ',
    body: `
      <p class="lede">Light through two narrow slits a distance <i>d</i> apart spreads from each and overlaps. The two slits are lit by the same wave, so they act as two sources in step, and on a screen they make evenly spaced bright and dark <b>fringes</b>.</p>
      <p>To reach a point at angle θ, the light from one slit goes farther than the light from the other by ${tex.inline(String.raw`\Delta D = d\sin\theta`)}. Where that is a whole number of wavelengths the waves arrive in step and the fringe is bright:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}d\sin\theta = m\lambda \qquad d\frac{y_\text{max}}{L} \approx m\lambda \\ m = 0, 1, 2, \dots\end{gathered}`)}</div>
      <p>Halfway between, where Δ<i>D</i> is a whole number plus half a wavelength, they cancel. The bright fringes are evenly spaced, Δ<i>y</i> = λ<i>L</i>/<i>d</i>, and dim toward the sides as they follow the single-slit pattern of each slit.</p>
      <p><b>Example.</b> Slits ${mm(M.DS.d, 3)} mm apart, ${nm(M.DS.lam)} nm light, a screen ${f(M.DS.L, 2)} m away:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta y &= \frac{(${sciT(M.DS.lam)})(${f(M.DS.L, 2)})}{${sciT(M.DS.d)}} \\ &= ${mm(M.DS_DY)}\ \text{mm}\end{aligned}`)}</div>
      <p>Young's double-slit experiment showed this in 1801. Particles would make two bright bands; only waves can cancel to make dark fringes, so it is evidence that light is a wave.</p>
      <p>A <b>diffraction grating</b> has many evenly spaced slits. Its bright maxima sit at the same angles, d sin θ = mλ, but are much sharper and brighter. With white light the center (<i>m</i> = 0) stays white, and each higher order spreads into a spectrum with violet nearest the center and red farthest out. For ${M.GRATING.lines} lines per mm, the first-order red (${nm(M.RED)} nm) is at ${f(M.gratingDeg(M.RED))}° and violet (${nm(M.VIOLET)} nm) at ${f(M.gratingDeg(M.VIOLET))}°.</p>`,
    cam: { target: [ST.dbl + 2.8, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'paths', look: {}, scene: 'dbl',
    fig: 'Two slits and their fringes',
  },
  {
    kicker: '18.11', title: 'Thin-film interference', sub: 'colors from two reflections',
    body: `
      <p class="lede">The colors of a soap bubble or an oil slick come from light reflected off the film's top surface interfering with light reflected off its bottom surface.</p>
      <p>A reflection off a medium of <b>higher</b> index of refraction flips the wave: a 180° phase change, half a cycle. A reflection off a <b>lower</b> index does not flip it, and light passing into a new medium is never flipped.</p>
      <p>At normal incidence the second reflection travels an extra 2<i>t</i> through a film of thickness <i>t</i>, where the wavelength is λ/<i>n</i>. Count the flips, then compare: if exactly one reflection flips, the two arrive in step when 2<i>t</i> is a whole number plus a half of λ/<i>n</i>; if both or neither flip, when 2<i>t</i> is a whole number of λ/<i>n</i> (Δ<i>D</i> = <i>m</i>λ).</p>
      <p><b>Example.</b> A soap film (<i>n</i> = ${M.SOAP.n}) has air on both sides, so only the top reflection flips. The thinnest film that reflects ${nm(M.SOAP.lam)} nm light brightly has 2<i>t</i> = ½(λ/<i>n</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{\lambda}{4n} = \frac{${nm(M.SOAP.lam)}\ \text{nm}}{4(${M.SOAP.n})} \\ &= ${(M.SOAP_T * 1e9).toFixed(1)}\ \text{nm}\end{aligned}`)}</div>
      <p>Each thickness reinforces a different wavelength, so a film of varying thickness shows bands of color. A film much thinner than the wavelength reflects almost nothing: the flipped top reflection cancels the bottom one, and a bubble goes dark just before it pops.</p>
      <p>An <b>antireflection coating</b> on a lens works the other way. Magnesium fluoride (<i>n</i> = ${M.AR.n}) on glass (<i>n</i> = ${M.AR.glass}): both reflections are off a higher index, both flip, and they cancel when the coating is a quarter-wavelength thick in the coating, ${tex.inline(String.raw`t = \lambda/4n`)} = ${(M.AR_T * 1e9).toFixed(1)} nm for ${nm(M.AR.lam)} nm light.</p>`,
    cam: { target: [ST.film - 0.3, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'sum', look: {}, scene: 'film',
    fig: 'Two reflections from a soap film',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
export const PLATES = {
  string: { text: 'A long string with a single pulse running along it. Each bit of the string moves up and then down as the pulse passes; the pulse itself moves along.', facts: s => [['pulse at', `${f(M.pulseX(s.c))} (drawn units)`], ['speed on the real string', `${f(M.V_STRING)} m/s`]] },
  bit: { text: 'One bit of the string. It moves straight up and back down as the pulse passes and ends where it started: the wave carries energy, not matter.', facts: s => [['height', `${f(M.pulseY(1.0, s.c), 2)} (drawn units)`]] },
  speed: { text: `The wave's velocity. On a string it depends only on the tension and the mass per length: ${f(S.FT)} N and ${S.mu.toFixed(4)} kg/m give ${f(M.V_STRING)} m/s.`, facts: () => [['v = √(F_T/(m/ℓ))', `${f(M.V_STRING)} m/s`]] },
  coils: { text: 'A row of coils, like a stretched spring. Each moves back and forth along the row; crowded places (compressions) and spread-out places (rarefactions) travel along it. Sound in air is this kind of wave.', facts: () => [['wavelength', 'compression to compression']] },
  coil: { text: 'One coil. It oscillates about its own place and never travels with the wave.', facts: s => [['displacement', `${f(M.longXi(1.0, s.c), 2)} (drawn units)`]] },
  snapshot: { text: `The whole string at one instant: displacement against position. Crest to crest is one wavelength, ${M.PER_LAM.toFixed(2)} m.`, facts: () => [['λ = v/f', `${M.PER_LAM.toFixed(2)} m`], ['amplitude', cm(M.PER.A)]] },
  point: { text: `One point of the string, ${M.PER_X0} m along. It moves up and down; it does not move along the string.`, facts: s => [['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  lambda: { text: 'The wavelength: the length of one full cycle of the wave, here from one crest to the next.', facts: () => [['λ', `${M.PER_LAM.toFixed(2)} m`]] },
  perV: { text: 'The wave moves one wavelength in each period, so v = λ/T = λf.', facts: () => [['v', `${f(M.V_STRING)} m/s`]] },
  history: { text: 'The marked point’s displacement against time. One cycle takes one period.', facts: s => [['t', `${(M.perTime(s.c) * 1000).toFixed(1)} ms`], ['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  period: { text: 'The period: the time for one cycle, T = 1/f.', facts: () => [['T', `${(M.PER_T * 1000).toFixed(1)} ms`], ['f', `${f(M.PER.f)} Hz`]] },
  amp: { text: 'The amplitude: the largest displacement from rest. It is set by how hard the string is shaken, not by the frequency.', facts: () => [['A', cm(M.PER.A)]] },
  lightHeavy: { text: 'A light string tied to a heavy one. The pulse slows on the heavy string, and the reflection comes back inverted.', facts: () => [['reflected', `${f(M.reflF(2, 1), 2)} of the height (inverted)`], ['transmitted', `${f(M.transF(2, 1), 2)} of the height`]] },
  heavyLight: { text: 'A heavy string tied to a light one. The pulse speeds up on the light string, and the reflection comes back upright.', facts: () => [['reflected', `${f(M.reflF(1, 2), 2)} of the height (upright)`], ['transmitted', `${f(M.transF(1, 2), 2)} of the height`]] },
  polarizer: { text: 'A polarizer with a vertical axis. It passes the part of the electric field along its axis and absorbs the rest, so the light leaving it is polarized vertically and less intense.', facts: () => [['axis', 'vertical']] },
  analyzer: { text: 'A second polarizer, turned through θ from the first. The more it is turned, the less light passes; at 90° none does.', facts: s => [['θ', `${f(M.polAngle(s.c), 0)}°`], ['field let through', `${(100 * M.polPass(s.c)).toFixed(0)}%`]] },
  field: { text: 'The electric field of the light, drawn as arrows along the beam. Before the polarizer it points every way across the beam; after it, only along the axis.', facts: () => [['direction', 'always perpendicular to the beam']] },
  efield: { text: 'The electric field: up and down, across the direction of travel.', facts: () => [['in step with', 'the magnetic field']] },
  bfield: { text: 'The magnetic field: perpendicular to the electric field and to the direction of travel, rising and falling with it.', facts: () => [] },
  cdir: { text: 'Every electromagnetic wave travels at the same speed in a vacuum.', facts: () => [['c', `${sci(M.C_LIGHT)} m/s`]] },
  spectrum: { text: 'The electromagnetic spectrum, from the longest wavelengths to the shortest. Visible light is the narrow band from red to violet.', facts: () => [['order', M.SPECTRUM.join(', ')]] },
  source: { text: 'A source of sound swinging back and forth. Its own frequency never changes.', facts: s => [['velocity', `${f(M.dopV(s.c) / M.DOP.v, 2)} of the wave speed`]] },
  crests: { text: 'Each crest spreads in a circle from where the source was when it was sent out. Ahead of the moving source they bunch up; behind it they spread out.', facts: () => [['one crest every', `${M.DOP.Te} s (drawn)`]] },
  earR: { text: 'A listener on the right. While the source moves toward it, the crests arrive closer together: a higher pitch.', facts: s => [['hears', M.dopV(s.c) > 0.15 ? 'higher than the source' : M.dopV(s.c) < -0.15 ? 'lower than the source' : 'the source’s own pitch']] },
  earL: { text: 'A listener on the left. While the source moves away from it, the crests arrive farther apart: a lower pitch.', facts: s => [['hears', M.dopV(s.c) < -0.15 ? 'higher than the source' : M.dopV(s.c) > 0.15 ? 'lower than the source' : 'the source’s own pitch']] },
  constructive: { text: 'Two upright pulses meeting. While they overlap the string’s displacement is their sum, twice as high; then each goes on unchanged.', facts: () => [['at full overlap', '2 × the height']] },
  destructive: { text: 'An upright pulse and an inverted one. At full overlap they cancel and the string is momentarily flat; then each goes on unchanged.', facts: () => [['at full overlap', '0']] },
  twoWaves: { text: `Two waves of ${M.BEAT.f1} Hz and ${M.BEAT.f2} Hz over one second. They start in step, drift apart, and come back in step.`, facts: () => [['f₁', `${M.BEAT.f1} Hz`], ['f₂', `${M.BEAT.f2} Hz`]] },
  beats: { text: 'Their sum. It is loud where the two are in step and silent where they cancel: beats.', facts: s => [['f_beat = |f₁ − f₂|', `${M.BEAT_F} Hz`], ['t', `${M.beatT(s.c).toFixed(2)} s`]] },
  standing: { text: `A string ${M.STAND.L.toFixed(2)} m long, fixed at both ends, in its third harmonic: three half-wavelengths fit.`, facts: () => [['f₃', `${f(M.standF(3), 0)} Hz`], ['λ₃ = 2L/3', `${M.STAND_LAM.toFixed(3)} m`]] },
  nodes: { text: 'The nodes, which never move, half a wavelength apart. The antinodes, halfway between, swing the most.', facts: () => [['nodes', `${M.STAND.n + 1}`], ['antinodes', `${M.STAND.n}`]] },
  openPipe: { text: 'A pipe open at both ends, in its fundamental. The air moves most at the open ends (antinodes) and not at all in the middle (a node): half a wavelength fits.', facts: () => [['f₁ = v/2L', `${f(M.OPEN_F(1), 0)} Hz`]] },
  closedPipe: { text: 'A pipe closed at one end, in its fundamental. The air cannot move at the closed end (a node) and moves most at the open end: a quarter-wavelength fits.', facts: () => [['f₁ = v/4L', `${f(M.CLOSED_F(1))} Hz`], ['next harmonic', `${f(M.CLOSED_F(3))} Hz (n = 3)`]] },
  slit: { text: 'The slit. Its width changes in the figure: the narrower it is, compared with the wavelength, the wider the waves spread.', facts: s => [['a', `${(M.slitA(s.c) / M.SLIT.lamD).toFixed(1)} λ`]] },
  slitWaves: { text: 'Straight crests arrive at the slit; past it they spread into curves, mostly within the central bright band.', facts: () => [] },
  slitScreen: { text: 'The screen and the intensity on it: a wide bright center and dark fringes where a sin θ = mλ.', facts: s => [['first dark fringe', `θ = ${f(Math.asin(M.SLIT.lamD / M.slitA(s.c)) * 180 / Math.PI)}°`]] },
  slits: { text: 'Two narrow slits lit by the same wave, so they send out waves in step.', facts: () => [['d', `${(M.DBL.d / M.DBL.lamD).toFixed(0)} λ (drawn)`]] },
  dblWaves: { text: 'Crests from the two slits. Where red and blue crests cross, the waves add; between, a crest meets a trough and they cancel.', facts: () => [] },
  dblScreen: { text: 'Evenly spaced bright fringes, dimming toward the edges where they follow each slit’s own single-slit pattern.', facts: () => [] },
  paths: { text: 'The paths from each slit to a point on the screen. Bright where they differ by a whole number of wavelengths, dark where they differ by a half more.', facts: s => { const d = M.dblPath(M.dblProbe(s.c)) / M.DBL.lamD; return [['ΔD', `${d.toFixed(2)} λ`], ['here', Math.abs(d - Math.round(d)) < 0.12 ? 'bright' : Math.abs(d - Math.round(d)) > 0.38 ? 'dark' : 'between']]; } },
  film: { text: `A soap film, n = ${M.SOAP.n}, with air on both sides. Its thickness changes in the figure.`, facts: s => [['t', `${f(M.filmT(s.c), 0)} nm`], ['2nt', `${f(2 * M.FILM.n * M.filmT(s.c), 0)} nm`]] },
  rays: { text: 'The light reflected at the top surface (red) is flipped: it reflects off a higher index. The light reflected at the bottom (blue) is not flipped, but travels an extra 2t through the film.', facts: () => [['flips', '1 (top only)']] },
  sum: { text: `The two reflections of ${M.FILM.lam} nm light and their sum. In step, the film looks bright; half a cycle apart, dark.`, facts: s => { const t = M.filmT(s.c); return [['lag', `${(M.filmLag(t) % 1).toFixed(2)} cycle`], ['reflected field', `${(100 * M.filmAmp(t)).toFixed(0)}% of the most`]]; } },
};
