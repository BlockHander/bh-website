// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, three significant figures
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const G = M.GAS, E4 = M.EX4, D = M.DALTON, E7 = M.EX7, CHR = M.CHROM, BE = M.BEER;
const [pA, pB] = CHR.spots.map(s => s.rf * CHR.front);
const zmin = (() => { let z = 9, p = 0; for (let P = 5; P <= 800; P += 5) { const v = M.zAtP(M.REAL.gases.CO2, P); if (v < z) { z = v; p = P; } } return [z, p]; })();
const lam = M.EX11.nm * 1e-9;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Propiedades de sustancias y mezclas", sub: "las fuerzas entre partículas",
    body: `
      <p class="lede">El agua hierve a 100 °C; el sulfuro de hidrógeno, una molécula más pesada de la misma forma, hierve a ${f(M.BP[4].bp, 0)} °C. La diferencia no está en los enlaces dentro de las moléculas, sino en las atracciones entre ellas.</p>
      <p>La figura es agua líquida. Cada molécula gira; los enlaces rojos son <b>puentes de hidrógeno</b>, que se forman y se rompen cuando los hidrógenos de una molécula se acercan al oxígeno de la siguiente. Esas atracciones mantienen unido al líquido.</p>
      <p>Este capítulo nombra las fuerzas entre partículas y las ordena, y luego las sigue a través de las propiedades que determinan: si un sólido se funde a 114 °C o a 3550 °C, cómo presiona un gas sobre su recipiente y cuándo deja de cumplir <i>PV</i> = <i>nRT</i>, qué se disuelve en qué y cómo se separan las mezclas. Termina con la luz: cómo la absorben las moléculas y cómo la absorbancia mide la concentración.</p>`,
    cam: { target: [ST.ifm, 0, 0], az: 24, el: 16, dist: 17 }, lit: 'hbond', look: {}, scene: 'ifm',
    fig: "Agua líquida",
  },
  {
    kicker: '3.1', title: "Fuerzas intermoleculares", sub: "las atracciones entre moléculas",
    body: `
      <p class="lede">Una <b>fuerza intermolecular</b> es una atracción entre partículas separadas. Todas son coulombianas: cargas parciales o completas de una partícula atraen cargas opuestas de otra. Son mucho más débiles que los enlaces covalentes dentro de las moléculas, y por eso al hervir agua se obtiene vapor, no hidrógeno y oxígeno.</p>
      <p>Las <b>fuerzas de dispersión de London</b> actúan entre todas las moléculas. Los electrones se desplazan por un instante y forman un dipolo temporal que induce otro en una molécula vecina. Crecen con el número de electrones (una nube electrónica más grande y más <b>polarizable</b>) y con el área de contacto entre las moléculas.</p>
      <p>Las <b>fuerzas dipolo-dipolo</b> se suman a estas entre moléculas polares: el extremo δ+ de una atrae al extremo δ− de la siguiente. El <b>puente de hidrógeno</b> es el caso más fuerte: un H unido a N, O o F es atraído por un par libre de un N, O o F de otra molécula. Un ion atrae al extremo con carga opuesta de una molécula polar: es una fuerza <b>ion-dipolo</b>.</p>
      <table class="data">
        <tr><th></th><th>electrones</th><th>fuerza más intensa</th><th>p. e. (°C)</th></tr>
        ${M.BP.map(r => `<tr><td>${r.f}</td><td>${r.e}</td><td>${r.force}</td><td>${f(r.bp, 1)}</td></tr>`).join('')}
      </table>
      <p>En los halógenos, de arriba abajo, solo actúa la dispersión, y crece con el número de electrones. El agua tiene la menor cantidad de electrones de la tabla, pero hierve ${f(M.BP[5].bp - M.BP[4].bp, 0)} °C por encima del H<sub>2</sub>S: son los puentes de hidrógeno. Los isómeros ${M.ISOMERS[0].f} (p. e. ${f(M.ISOMERS[0].bp, 0)} °C) y ${M.ISOMERS[1].f} (${f(M.ISOMERS[1].bp, 1)} °C) tienen los mismos electrones; solo el etanol tiene un O–H que forma puentes de hidrógeno.</p>`,
    cam: { target: [ST.ifm, 0, 0], az: -12, el: 8, dist: 14 }, lit: 'dipole', look: {}, scene: 'ifm',
    fig: "Dipolos y puentes de hidrógeno",
  },
  {
    kicker: '3.2', title: "Propiedades de los sólidos", sub: "lo que mantiene unidas las partículas decide cómo se comporta el sólido",
    body: `
      <p class="lede">Las propiedades de un sólido dependen de cómo son sus partículas y de lo que las mantiene en su lugar.</p>
      <table class="data">
        <tr><th>sólido</th><th>partículas</th><th>unidas por</th><th>ejemplo, p. f.</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.name}</td><td>${s.particles}</td><td>${s.force}</td><td>${s.ex}, ${s.key === 'network' ? '≈' : ''}${s.mp} °C</td></tr>`).join('')}
      </table>
      <p>Los <b>sólidos iónicos</b> son duros y quebradizos: al desplazar una capa, las cargas iguales quedan lado a lado y se repelen. Solo conducen la electricidad fundidos o disueltos, cuando los iones pueden moverse.</p>
      <p>Los <b>sólidos de red covalente</b> (diamante, SiO<sub>2</sub>) son una sola molécula enorme. Fundirlos implica romper enlaces covalentes, así que sus puntos de fusión son muy altos. El grafito es la excepción que conduce: sus electrones están deslocalizados dentro de cada capa.</p>
      <p>Los <b>sólidos moleculares</b> funden a baja temperatura, porque al fundirse solo se vencen fuerzas intermoleculares. Los <b>sólidos metálicos</b> conducen en estado sólido y son maleables: sus electrones de valencia están deslocalizados, libres para moverse, y los cationes pueden deslizarse sin romper el enlace.</p>
      <p>La mayoría de estos son <b>cristalinos</b>, con las partículas en una red que se repite. Un sólido <b>amorfo</b>, como el vidrio, no tiene orden de largo alcance.</p>`,
    cam: { target: [ST.solid, 0.2, 0], az: 0, el: 12, dist: 40 }, lit: 'electrons', look: {}, scene: 'solid',
    fig: "Cuatro tipos de sólidos",
  },
  {
    kicker: '3.3', title: "Sólidos, líquidos y gases", sub: "las mismas partículas, unidas con más o menos fuerza",
    body: `
      <p class="lede">Las tres fases difieren en qué tan cerca están las partículas y qué tan libremente se mueven. La figura muestra las mismas partículas de las tres maneras.</p>
      <p>En un <b>sólido</b>, las partículas se tocan y permanecen en posiciones fijas, vibrando alrededor de ellas. En un <b>líquido</b>, todavía se tocan, por lo que un líquido es casi tan denso como su sólido, pero se deslizan unas sobre otras: un líquido fluye y toma la forma de su recipiente. En un <b>gas</b>, las partículas están muy separadas y se mueven en línea recta entre colisiones, así que un gas llena su recipiente y es fácil de comprimir.</p>
      <p>La fase en que se encuentra una sustancia a cierta temperatura depende de cómo se comparan sus fuerzas intermoleculares con la energía cinética de las partículas. La fusión y la ebullición suministran energía para vencer las atracciones; la temperatura se mantiene constante mientras ocurre un cambio de fase.</p>
      <p>Cuanto más débiles son las fuerzas, más fácilmente escapan las moléculas del líquido: mayor <b>presión de vapor</b> y menor punto de ebullición. Es la tabla de la última página leída de otra manera.</p>
    `,
    cam: { target: [ST.phase, 0.1, 0], az: 0, el: 14, dist: 34 }, lit: 'gasbox', look: {}, scene: 'phase',
    fig: "Sólido, líquido, gas",
  },
  {
    kicker: '3.4', title: "La ley de los gases ideales", sub: "presión, volumen, temperatura y cantidad",
    body: `
      <p class="lede">La presión de un gas es la fuerza de sus partículas al chocar con las paredes, por unidad de área. Para un gas ideal depende de la cantidad, la temperatura y el volumen en una sola ecuación:</p>
      <div class="eq">${tex(String.raw`PV = nRT,\qquad R = ${M.R}\ \tfrac{\text{L}\cdot\text{atm}}{\text{mol}\cdot\text{K}}`)}</div>
      <p><i>T</i> debe estar en kelvins. En la figura, ${G.n.toFixed(4)} mol de gas está bajo un pistón. Si reduces el volumen a la mitad a temperatura constante, las partículas golpean las paredes el doble de veces: la presión se duplica. Si calientas el gas a volumen constante, golpean más fuerte y más seguido: <i>P</i> aumenta en proporción a <i>T</i>.</p>
      <p><b>Ejemplo.</b> ${E4.n.toFixed(3)} mol de gas a ${E4.t} °C en ${E4.V.toFixed(2)} L:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} \\ &= \frac{(${E4.n.toFixed(3)})(${M.R})(${(E4.t + 273.15).toFixed(2)})}{${E4.V.toFixed(2)}} \\ &= ${M.EX4P.toFixed(3)}\ \text{atm}\end{aligned}`)}</div>
      <p>En una mezcla, cada gas se comporta como si estuviera solo. <b>Ley de Dalton</b>: la presión total es la suma de las <b>presiones parciales</b>, y cada una es su fracción molar de la total, <i>P</i><sub>A</sub> = <i>X</i><sub>A</sub><i>P</i><sub>total</sub>. Con ${D.gases.map(([g, n]) => `${n.toFixed(3)} mol ${g}`).join(', ')} a ${D.P.toFixed(2)} atm en total, <i>X</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN).toFixed(3)} y <i>P</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN * D.P).toFixed(2)} atm.</p>`,
    cam: { target: [ST.piston, 0.3, 0], az: 18, el: 14, dist: 22 }, lit: 'gas', look: {}, scene: 'piston',
    fig: "Un gas bajo un pistón",
  },
  {
    kicker: '3.5', title: "Teoría cinético-molecular", sub: "la temperatura es la energía cinética promedio",
    body: `
      <p class="lede">La <b>teoría cinético-molecular</b> explica las leyes de los gases con un modelo: partículas de tamaño despreciable, en movimiento aleatorio constante, que chocan elásticamente y sin atracciones entre ellas.</p>
      <p>Las partículas de un gas no tienen todas la misma rapidez. La <b>distribución de Maxwell–Boltzmann</b> muestra qué fracción tiene cada rapidez. Su idea clave: la energía cinética promedio de las partículas es proporcional a la temperatura en kelvins.</p>
      <div class="eq">${tex(String.raw`KE = \tfrac12 mv^2, \qquad \overline{KE} \propto T`)}</div>
      <p>Si calientas el gas, la curva se extiende hacia la derecha y se aplana: más moléculas rápidas y una rapidez más probable mayor (rojo: N<sub>2</sub> de 300 K a ${M.MB.T[1]} K, con el pico pasando de ${M.vPeak(M.MB.M, 300).toFixed(0)} a ${M.vPeak(M.MB.M, M.MB.T[1]).toFixed(0)} m/s). El área bajo cada curva no cambia: son todas las moléculas.</p>
      <p>A una misma temperatura, todos los gases tienen la misma energía cinética promedio. Entonces las partículas más ligeras deben moverse más rápido: el He a 300 K (azul) tiene su pico en ${M.vPeak(M.MB.He, 300).toFixed(0)} m/s, y el N<sub>2</sub> en ${M.vPeak(M.MB.M, 300).toFixed(0)} m/s, con una dispersión más amplia.</p>`,
    cam: { target: [ST.mb, 0.2, 0], az: -4, el: 4, dist: 28 }, lit: 'hot', look: {}, scene: 'mb',
    fig: "Rapideces en un gas",
  },
  {
    kicker: '3.6', title: "Desviación del comportamiento ideal", sub: "cuando se notan el tamaño de las partículas y las atracciones",
    body: `
      <p class="lede">Las partículas reales ocupan espacio y se atraen entre sí. La ley del gas ideal ignora ambas cosas y funciona bien cuando ninguna importa: a baja presión y alta temperatura.</p>
      <p>La figura grafica <i>PV</i>/<i>nRT</i>, que vale exactamente 1 para un gas ideal. Dos efectos lo alejan de ese valor:</p>
      <p><b>Las atracciones</b>, a presión moderada y baja temperatura, cuando las partículas están cerca y son lo bastante lentas para atraerse. Suavizan los choques con las paredes, así que la presión real es <i>menor</i> que la ideal y <i>PV</i>/<i>nRT</i> cae por debajo de 1. El CO<sub>2</sub> a ${M.REAL.T} K llega a ${f(zmin[0])} cerca de ${zmin[1]} atm.</p>
      <p><b>El volumen de las partículas</b>, a alta presión, cuando las partículas ocupan una parte real del recipiente. El espacio disponible para moverse es menor que <i>V</i>, así que el volumen real es <i>mayor</i> que el ideal y <i>PV</i>/<i>nRT</i> sube por encima de 1.</p>
      <p>Los gases con fuerzas intermoleculares más fuertes (moléculas más grandes, más polarizables o polares) se desvían más. El He, casi sin atracción, muestra solo el efecto del volumen.</p>
      <p>Las curvas provienen de la ecuación de van der Waals; el examen AP pide el razonamiento, no ese cálculo.</p>`,
    cam: { target: [ST.real, 0.1, 0], az: -4, el: 4, dist: 28 }, lit: 'co2', look: {}, scene: 'real',
    fig: "Gases reales: PV/nRT frente a P",
  },
  {
    kicker: '3.7–3.8', title: "Disoluciones y sus partículas", sub: "molaridad y cómo se ve una disolución de cerca",
    body: `
      <p class="lede">Una <b>disolución</b> es una mezcla homogénea: tiene la misma composición en todas partes, y sus partículas son demasiado pequeñas para sedimentar o filtrarse. La sustancia que está en mayor cantidad es el <b>disolvente</b>; lo que se disuelve en ella es el <b>soluto</b>.</p>
      <p>La <b>molaridad</b> es el número de moles de soluto por litro de disolución:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}M &= \frac{\text{mol solute}}{\text{L solution}} \\ &= \frac{${E7.g.toFixed(3)}\ \text{g} \div ${M.NACL.toFixed(2)}\ \text{g/mol}}{${(E7.mL / 1000).toFixed(4)}\ \text{L}} \\ &= ${M.EX7M.toFixed(3)}\ M\end{aligned}`)}</div>
      <p>El NaCl se separa en iones al disolverse, así que esta disolución es ${M.EX7M.toFixed(3)} <i>M</i> en Na<sup>+</sup> y ${M.EX7M.toFixed(3)} <i>M</i> en Cl<sup>−</sup>. Al diluir ${M.DIL.V1.toFixed(1)} mL de ella hasta ${M.DIL.V2.toFixed(1)} mL se conservan los moles de soluto: <i>M</i><sub>1</sub><i>V</i><sub>1</sub> = <i>M</i><sub>2</sub><i>V</i><sub>2</sub> da ${M.DILM.toFixed(3)} <i>M</i>.</p>
      <p>Un dibujo de partículas de una disolución debe acertar en dos cosas. La <b>proporción</b>: el CaCl<sub>2</sub>(<i>aq</i>) tiene dos Cl<sup>−</sup> por cada Ca<sup>2+</sup>, y no hay unidades de CaCl<sub>2</sub>. La <b>orientación</b>: el agua dirige su oxígeno parcialmente negativo hacia un catión y un hidrógeno parcialmente positivo hacia un anión. Esas atracciones ion-dipolo son las que mantienen a cada ion dentro de su capa de agua, como en la figura.</p>`,
    cam: { target: [ST.soln, 0, 0], az: 10, el: 10, dist: 25 }, lit: 'cation', look: {}, scene: 'soln',
    fig: "NaCl en agua",
  },
  {
    kicker: '3.9', title: "Separación de mezclas", sub: "cromatografía y destilación",
    body: `
      <p class="lede">Las partes de una mezcla se pueden separar aprovechando las diferencias en sus fuerzas intermoleculares.</p>
      <p>En la <b>cromatografía en papel</b>, un disolvente, la <b>fase móvil</b>, sube por el papel, la <b>fase estacionaria</b>, y arrastra la mezcla depositada en la línea base. Cada componente pasa un tiempo adherido al papel y otro moviéndose con el disolvente; el que es atraído con más fuerza por el papel se mueve menos. Cada uno se mide con su <b>factor de retención</b>:</p>
      <div class="eq">${tex(String.raw`R_f = \frac{\text{spot's distance}}{\text{solvent front's distance}}`)}</div>
      <p>Aquí el frente avanzó ${CHR.front.toFixed(1)} cm, la mancha A ${pA.toFixed(1)} cm y la mancha B ${pB.toFixed(1)} cm: <i>R</i><sub>f</sub> = ${(pA / CHR.front).toFixed(2)} y ${(pB / CHR.front).toFixed(2)}. El papel retiene B con más fuerza. La sustancia A pura, corrida al lado, sube a la misma altura que la A de la mezcla, lo que la identifica. La cromatografía en columna funciona igual, con una columna empacada en lugar del papel.</p>
      <p>La <b>destilación</b> separa líquidos por su punto de ebullición. Al calentarse, una mezcla de ${M.DISTIL[0][0]} (p. eb. ${M.DISTIL[0][1]} °C) y ${M.DISTIL[1][0]} (p. eb. ${M.DISTIL[1][1].toFixed(0)} °C) produce un vapor más rico en etanol, el componente con fuerzas intermoleculares más débiles; al condensarse, se recoge aparte.</p>
      <p>La filtración no puede separar una disolución: las partículas de su soluto pasan por cualquier filtro.</p>
    `,
    cam: { target: [ST.chrom, 0.2, 0], az: 14, el: 6, dist: 36 }, lit: 'spotB', look: {}, scene: 'chrom',
    fig: "Un cromatograma en desarrollo",
  },
  {
    kicker: '3.10', title: "Solubilidad", sub: "lo semejante disuelve a lo semejante",
    body: `
      <p class="lede">Una sustancia se disuelve bien en un disolvente cuando las atracciones que puede formar con él son comparables a las que rompe.</p>
      <p>Al disolver, se rompen las atracciones soluto–soluto y disolvente–disolvente, y se forman atracciones soluto–disolvente. Si las nuevas son mucho más débiles, el soluto no se disuelve.</p>
      <p>En la figura, se agitan agua y hexano con yodo y sal, y se dejan reposar. El agua y el hexano no se mezclan: las moléculas de agua se mantienen unidas por puentes de hidrógeno, y el hexano no puede sustituirlos. El hexano, menos denso, flota.</p>
      <p>El I<sub>2</sub>, no polar, termina en el hexano, donde las fuerzas de dispersión con el hexano sustituyen a las que tenía con otras moléculas de I<sub>2</sub>. El Na<sup>+</sup> y el Cl<sup>−</sup> se quedan en el agua, donde las fuerzas ion–dipolo pueden compensar la ruptura de la red cristalina; el hexano no tiene dipolos que ofrecerles.</p>
      <p>La regla: <b>lo semejante disuelve a lo semejante</b>. Los solutos polares e iónicos se disuelven en disolventes polares, y los no polares en no polares. El etanol se mezcla con agua en todas las proporciones porque puede formar puentes de hidrógeno con ella.</p>`,
    cam: { target: [ST.solub, -0.2, 0], az: 16, el: 12, dist: 20 }, lit: 'iodine', look: {}, scene: 'solub',
    fig: "Agitado y luego en reposo",
  },
  {
    kicker: '3.11–3.12', title: "Luz, espectros y fotones", sub: "qué hace cada tipo de luz a una molécula",
    body: `
      <p class="lede">La luz viene en <b>fotones</b>, cada uno con una energía determinada por su frecuencia. Una molécula absorbe un fotón solo si esa energía coincide con un cambio que puede realizar.</p>
      <table class="data">
        <tr><th>región</th><th>longitud de onda</th><th>excita</th></tr>
        <tr><td>microondas</td><td>1 mm–1 m</td><td>rotaciones moleculares</td></tr>
        <tr><td>infrarrojo</td><td>700 nm–1 mm</td><td>vibraciones moleculares</td></tr>
        <tr><td>visible, ultravioleta</td><td>10–700 nm</td><td>transiciones electrónicas</td></tr>
      </table>
      <p>La longitud de onda y la frecuencia están relacionadas por la rapidez de la luz, y la energía depende de la frecuencia:</p>
      <div class="eq">${tex(String.raw`c = \lambda\nu,\qquad E = h\nu = \frac{hc}{\lambda}`)}</div>
      <p><b>Ejemplo.</b> Luz verde, λ = ${M.EX11.nm} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\nu &= \frac{c}{\lambda} = \frac{${sciT(M.C, 4)}}{${sciT(lam)}} \\ &= ${sciT(M.nu(lam))}\ \text{s}^{-1}\\ E &= h\nu = (${sciT(M.H, 4)})(${sciT(M.nu(lam))}) \\ &= ${sciT(M.EX11E)}\ \text{J}\end{aligned}`)}</div>
      <p>Por mol de fotones, ${sci(M.EX11E)} J × ${sci(M.NA, 4)} mol<sup>−1</sup> = ${M.EX11kJ.toFixed(0)} kJ/mol, del orden de una energía de enlace: por eso la luz UV puede romper enlaces.</p>
      <p>Una longitud de onda más corta significa mayor frecuencia y más energía por fotón. Que la luz entregue energía en paquetes, un fotón a un electrón, lo demuestra el <b>efecto fotoeléctrico</b>: por debajo de una frecuencia umbral, ningún electrón sale de un metal, por muy intensa que sea la luz.</p>`,
    cam: { target: [ST.spec + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'wave', look: {}, scene: 'spec',
    fig: "El espectro y lo que excita",
  },
  {
    kicker: '3.13', title: "La ley de Beer-Lambert", sub: "la absorbancia mide la concentración",
    body: `
      <p class="lede">Si haces pasar luz de una sola longitud de onda por una disolución, una parte se absorbe. La <b>absorbancia</b> <i>A</i> es proporcional a la concentración de la especie que absorbe:</p>
      <div class="eq">${tex(String.raw`A = \varepsilon b c`)}</div>
      <p><i>b</i> es la longitud del camino a través de la celda (cm), <i>c</i> la concentración molar y ε la <b>absortividad molar</b> (M<sup>−1</sup> cm<sup>−1</sup>), una propiedad de la sustancia a esa longitud de onda. Normalmente se elige la longitud de onda de máxima absorbancia, λ<sub>max</sub>, donde un cambio en <i>c</i> cambia más a <i>A</i>.</p>
      <p>Para hallar una incógnita, mide patrones de concentración conocida y grafica <i>A</i> contra <i>c</i>: una recta que pasa por el origen, con pendiente ε<i>b</i>. Aquí ε = ${sci(BE.eps)} M<sup>−1</sup> cm<sup>−1</sup> y <i>b</i> = ${BE.b.toFixed(2)} cm.</p>
      <table class="data">
        <tr><th><i>c</i> (10<sup>−5</sup> M)</th>${BE.stds.map(c => `<td>${(c * 1e5).toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>A</i></th>${BE.stds.map(c => `<td>${M.absorb(c).toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>Una muestra desconocida da <i>A</i> = ${BE.unk.toFixed(3)}, así que <i>c</i> = ${BE.unk.toFixed(3)} ÷ (${sci(BE.eps)} × ${BE.b.toFixed(2)}) = ${sci(M.UNKC)} M.</p>
      <p>Cualquier otra cosa que absorba o disperse la luz, como las huellas dactilares en la celda, aumenta <i>A</i> y, con ello, la concentración calculada a partir de ella.</p>`,
    cam: { target: [ST.beer - 0.6, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'calib', look: {}, scene: 'beer',
    fig: "Absorbancia frente a concentración",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n0 = x => x.toFixed(0);
export const PLATES = {
  water: { text: "Moléculas de agua: angulares, con un oxígeno δ− y dos hidrógenos δ+. En el líquido giran y se deslizan, pero permanecen en contacto.", facts: () => [["Enlace O–H", `${M.WATER.oh} Å`], ["Ángulo H–O–H", `${M.WATER.angle}°`], ['b.p.', "100.0 °C"]] },
  dipole: { text: "Una molécula de agua. El oxígeno es más electronegativo, así que la densidad electrónica se desplaza hacia él: δ− en el O, δ+ en cada H. La forma angular impide que los dipolos se cancelen: la molécula es polar.", facts: () => [['δ−', "O, con dos pares libres"], ['δ+', "cada H"]] },
  hbond: { text: "Un puente de hidrógeno: un H unido a un O, atraído por un par libre del O de otra molécula. Cada uno dura solo un instante en el líquido; siempre hay muchos.", facts: s => [["puentes de hidrógeno ahora", `${M.hbonds(s.c).length / 3}`], ["se dibuja cuando H···O es menor que", `${M.WATER.cut} Å`]] },
  ionic: { text: "Cloruro de sodio: Na⁺ (azul) y Cl⁻ (blanco) alternados en una red cúbica, cada ion rodeado por seis del otro tipo. Atracciones de Coulomb fuertes: punto de fusión alto, quebradizo.", facts: () => [['m.p.', "801 °C"], ['conducts', "solo fundido o disuelto"]] },
  network: { text: "Diamante: cada carbono unido covalentemente a otros cuatro, en todo el cristal. Fundirlo rompería enlaces covalentes.", facts: () => [['m.p.', "≈ 3550 °C"], ['conducts', 'no']] },
  molecular: { text: "Yodo sólido: moléculas de I₂ sostenidas en su lugar solo por fuerzas de dispersión. Los enlaces I–I no se alteran al fundirse.", facts: () => [['m.p.', "114 °C"], ['conducts', 'no']] },
  metallic: { text: "Cobre: una red de cationes. Las capas pueden deslizarse sin romper el enlace, por eso los metales son maleables y dúctiles.", facts: () => [['m.p.', "1085 °C"], ['conducts', "sí, en estado sólido"]] },
  electrons: { text: "Los electrones de valencia no pertenecen a ningún átomo. Deslocalizados y móviles, conducen la corriente y mantienen unidos a los cationes.", facts: () => [['carriers', 'electrons'], ['bonding', 'metallic']] },
  solidbox: { text: "Un sólido: las partículas se tocan y conservan su lugar, vibrando en torno a él. Forma fija, volumen fijo.", facts: () => [['spacing', 'touching'], ['motion', 'vibration']] },
  liquidbox: { text: "Un líquido: las partículas aún se tocan, casi tan juntas como en el sólido, pero se mueven unas respecto a otras. Volumen fijo, sin forma fija.", facts: () => [['spacing', 'touching'], ['motion', "deslizándose, rodando"]] },
  gasbox: { text: "Un gas: las partículas están muy separadas y se mueven en línea recta hasta chocar entre sí o con una pared. Llena el recipiente y se comprime con facilidad.", facts: () => [['spacing', "muy separadas"], ['motion', "vuelo libre"]] },
  cylinder: { text: `El cilindro contiene ${G.n.toFixed(4)} mol de gas: n es fija, así que P depende solo de T y V.`, facts: () => [['n', `${G.n.toFixed(4)} mol`]] },
  piston: { text: "El émbolo fija el volumen. Al empujarlo a T constante, las partículas se apiñan: más choques por segundo en cada centímetro cuadrado.", facts: s => [['V', `${M.gasV(s.c).toFixed(3)} L`]] },
  gas: { text: "El gas. Cada choque contra una pared es un pequeño empujón; la presión es su fuerza total por área. Las partículas se aceleran al subir T.", facts: s => { const V_ = M.gasV(s.c), T = M.gasT(s.c); return [['V', `${V_.toFixed(3)} L`], ['T', `${n0(T)} K`], ["P = nRT/V", `${M.gasP(G.n, T, V_).toFixed(3)} atm`]]; } },
  cold: { text: "Nitrógeno a 300 K. El pico es la rapidez más probable; la larga cola a la derecha corresponde a las pocas moléculas muy rápidas.", facts: () => [["rapidez más probable", `${n0(M.vPeak(M.MB.M, 300))} m/s`], ["EC promedio", `${sci(M.keAvg(300))} J`]] },
  hot: { text: "El mismo nitrógeno, calentado. La curva se aplana y se desplaza a la derecha: más moléculas con rapidez alta, y la energía cinética promedio es proporcional a T.", facts: s => { const T = M.mbT(s.c); return [['T', `${n0(T)} K`], ["rapidez más probable", `${n0(M.vPeak(M.MB.M, T))} m/s`], ["EC promedio", `${sci(M.keAvg(T))} J`]]; } },
  light: { text: "Helio a 300 K: la misma energía cinética promedio que el nitrógeno, pero en partículas siete veces más ligeras, por lo que son más rápidas.", facts: () => [["masa molar", `${M.MB.He} g/mol`], ["rapidez más probable", `${n0(M.vPeak(M.MB.He, 300))} m/s`]] },
  ideal: { text: "Un gas ideal: PV/nRT = 1 a cualquier presión.", facts: () => [['PV/nRT', '1']] },
  co2: { text: "CO₂: polarizable, con fuertes fuerzas de dispersión. Primero predominan las atracciones y Z disminuye; a alta presión predomina el volumen propio de las moléculas y Z aumenta.", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.CO2, p), 3)]]; } },
  he: { text: "Helio: dos electrones, casi sin atracción. Solo se nota el volumen de sus átomos, y Z aumenta de forma constante por encima de 1.", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.He, p), 3)]]; } },
  cation: { text: "Un ion sodio en agua, con los oxígenos orientados hacia él: el extremo δ− de cada agua hacia el ion positivo. Atracción ion–dipolo.", facts: () => [['ion', 'Na⁺'], ["el agua le presenta", "O (δ−)"]] },
  anion: { text: "Un ion cloruro en agua, con cada vecina apuntándole con un hidrógeno: el extremo δ+ hacia el ion negativo.", facts: () => [['ion', 'Cl⁻'], ["el agua le presenta", "H (δ+)"]] },
  solvent: { text: `El disolvente. En ${E7.mL.toFixed(1)} mL de disolución que contiene ${M.EX7mol.toFixed(4)} mol de NaCl, la concentración es ${M.EX7M.toFixed(3)} M.`, facts: () => [['[Na⁺]', `${M.EX7M.toFixed(3)} M`], ['[Cl⁻]', `${M.EX7M.toFixed(3)} M`]] },
  beaker: { text: "La fase móvil, que asciende por capilaridad. El frente del disolvente marca hasta dónde ha llegado.", facts: s => [['front', `${M.chromFront(s.c).toFixed(2)} cm`]] },
  strip: { text: "La fase estacionaria: papel de cromatografía, de celulosa polar. La línea base de lápiz marca dónde se colocó la mezcla.", facts: () => [['baseline', "por encima del nivel del disolvente"]] },
  spotA: { text: "Componente A: el papel lo retiene menos, así que sigue el ritmo del disolvente.", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[0].rf * fr).toFixed(2)} cm`], ['R_f', '0.75']]; } },
  spotB: { text: "Componente B: más atraído por el papel, se rezaga.", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[1].rf * fr).toFixed(2)} cm`], ['R_f', '0.30']]; } },
  stdA: { text: "A puro en su propio carril: el mismo R_f que la mancha de A de la mezcla, así que A está en la mezcla.", facts: () => [['R_f', '0.75']] },
  waterlayer: { text: "Agua: polar, con puentes de hidrógeno, densidad 1.00 g/mL. Permanece separada del hexano.", facts: () => [['IMFs', "puentes de hidrógeno, dipolo, dispersión"]] },
  hexane: { text: "Hexano, C₆H₁₄: no polar, densidad 0.66 g/mL, así que flota sobre el agua.", facts: () => [['IMFs', "solo dispersión"]] },
  iodine: { text: "I₂: no polar. Las atracciones de dispersión con el hexano son como las que tenía en el sólido; con el agua no pueden sustituir los puentes de hidrógeno del agua.", facts: s => [['settled', `${(100 * M.solubU(s.c)).toFixed(0)} %`]] },
  ions: { text: "Na⁺ y Cl⁻: retenidos en el agua por fuerzas ion–dipolo. El hexano, sin dipolos, no puede compensar el costo de sacarlos de la red cristalina.", facts: () => [['solvent', 'water']] },
  spectrum: { text: "El espectro electromagnético en una escala logarítmica de longitud de onda. Cada paso a la izquierda es diez veces la frecuencia y diez veces la energía por fotón.", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['region', M.region(M.specLog(s.c)).name]]; } },
  wave: { text: "La luz, con su longitud de onda recorriendo el espectro (dibujado en una escala comprimida). E = hc/λ.", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['ν', `${sci(M.nu(l))} s⁻¹`], ["E por fotón", `${sci(M.Ephoton(l))} J`]]; } },
  molecule: { text: "El HCl respondiendo a la luz: las microondas lo ponen a girar, el infrarrojo hace vibrar el enlace, y la luz visible y UV promueven un electrón.", facts: s => [['now', M.region(M.specLog(s.c)).does]] },
  cuvette: { text: `La disolución en una celda, con longitud de camino de ${BE.b.toFixed(2)} cm. Más oscura significa más concentrada, con más luz absorbida.`, facts: s => { const c = M.beerC(s.c); return [['c', `${sci(c)} M`], ['A', M.absorb(c).toFixed(3)]]; } },
  beam: { text: "La luz de la lámpara que entra y la luz transmitida que sale. La fracción transmitida es 10^(−A).", facts: s => { const A = M.absorb(M.beerC(s.c)); return [['A', A.toFixed(3)], ["% transmitido", `${(100 * M.transmit(A)).toFixed(1)} %`]]; } },
  calib: { text: "Cinco patrones y la recta que pasa por ellos: A = εbc, una recta por el origen con pendiente εb.", facts: () => [["pendiente εb", `${sci(BE.eps * BE.b)} M⁻¹`], ['standards', `${BE.stds.length}`]] },
  unknown: { text: "La incógnita: lee su absorbancia hasta la recta y baja hasta la concentración, o divide entre εb.", facts: () => [['A', BE.unk.toFixed(3)], ['c', `${sci(M.UNKC)} M`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/substances.mjs
