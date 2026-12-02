// The chapter, page by page (engineering thermodynamics, chapter 1: systems and properties): text on the left, and
// for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Sistemas y propiedades", sub: "lo que lleva la cuenta la termodinámica",
    body: `
      <p class="lede">La termodinámica es la ciencia de la energía: cómo se almacena, cómo se mueve como calor y como trabajo, y por qué algunos de esos movimientos ocurren por sí solos y otros nunca. Hace funcionar las plantas de energía, los motores a reacción, los refrigeradores y el enfriamiento de cada chip de computadora.</p>
      <p>En el cilindro, una cantidad fija de gas se calienta desde abajo. Sus moléculas se aceleran, se expande y levanta el pistón con pesas: el calor entró por el fondo y el trabajo salió por arriba. Si se enfría, ambas flechas se invierten.</p>
      <p>Todo problema de termodinámica empieza igual: elige el <b>sistema</b>, la parte del mundo de la que llevarás las cuentas, y dibuja su frontera. Luego pregunta qué cruza esa frontera (calor, trabajo, masa) y en qué estado está el sistema antes y después. Este capítulo prepara esa contabilidad: sistemas, propiedades y estados, presión, temperatura y procesos.</p>`,
    cam: { target: [ST.kinds - 6.4, -0.8, 0], az: 12, el: 8, dist: 24 }, lit: 'heatIn', look: {}, scene: 'kinds',
    fig: "Entra calor, sale trabajo",
  },
  {
    kicker: '1.1', title: "Sistemas y volúmenes de control", sub: "cerrados, abiertos y aislados",
    body: `
      <p class="lede">Un <b>sistema</b> es la cantidad de materia o la región del espacio que elegimos estudiar. Todo lo que queda fuera es el <b>entorno</b>, y la superficie entre ambos es la <b>frontera</b>. La frontera puede ser real o imaginaria, fija o móvil.</p>
      <ul><li><b>Sistema cerrado</b> (una masa de control): una cantidad fija de masa. Ninguna masa cruza la frontera, pero la energía sí puede, como calor o trabajo. El gas bajo el pistón es uno; su frontera se mueve al subir el pistón.</li>
      <li><b>Sistema abierto</b> (un <b>volumen de control</b>): una región del espacio, por lo general alrededor de un dispositivo, por la que fluye masa. Su frontera es la <b>superficie de control</b>. Las toberas, turbinas, compresores, bombas e intercambiadores de calor se analizan todos así.</li>
      <li><b>Sistema aislado</b>: ni masa ni energía cruzan su frontera. Un termo sellado y perfectamente aislado se le acerca. El universo entero es uno.</li></ul>
      <p>Elegir el sistema es una decisión, no un hecho sobre el dispositivo. El mismo motor de auto puede estudiarse como volumen de control (entran aire y combustible, salen gases de escape) o, en una carrera, como la masa cerrada de gas atrapada en un cilindro. Elige lo que haga más fácil contar lo que cruza.</p>`,
    cam: { target: [ST.kinds, -0.2, 0], az: 0, el: 8, dist: 42 }, lit: 'surface', look: {}, scene: 'kinds',
    fig: "Cerrado, abierto y aislado",
  },
  {
    kicker: '1.2', title: "Propiedades, estado y equilibrio", sub: "intensivas y extensivas",
    body: `
      <p class="lede">Una <b>propiedad</b> es cualquier característica medible de un sistema: presión <i>P</i>, temperatura <i>T</i>, volumen <i>V</i>, masa <i>m</i>, energía <i>E</i>. Corta un sistema por la mitad y pregunta qué propiedades cambian.</p>
      <ul><li>Las propiedades <b>intensivas</b> no dependen del tamaño: <i>T</i>, <i>P</i>, densidad ρ. Cada mitad tiene los mismos valores que el todo.</li><li>Las propiedades <b>extensivas</b> crecen con el tamaño: <i>m</i>, <i>V</i>, <i>E</i>. Cada mitad tiene la mitad.</li></ul>
      <p>Una propiedad extensiva dividida entre la masa es una propiedad <b>específica</b>, que es intensiva: volumen específico <i>v</i> = <i>V</i>/<i>m</i> = 1/ρ, energía específica <i>e</i> = <i>E</i>/<i>m</i>. Las letras minúsculas son por unidad de masa.</p>
      <p><b>Ejemplo.</b> Una caja rígida contiene ${f(M.BLK.V, 3)} m³ de aire a ${M.BLK.P} kPa y ${M.BLK.T} K. Aquí el aire se comporta como gas ideal (capítulo 2), con <i>R</i> = ${M.AIR.R} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m &= \frac{PV}{RT} = \frac{(${M.BLK.P})(${f(M.BLK.V, 3)})}{(${M.AIR.R})(${M.BLK.T})} \\ &= ${f(M.BLK_M, 3)}\ \text{kg} \\ \rho &= \frac{m}{V} = ${f(M.BLK_RHO, 3)}\ \text{kg/m}^3 \\ v &= \frac{1}{\rho} = ${f(M.BLK_v, 3)}\ \text{m}^3\text{/kg}\end{aligned}`)}</div>
      <p>Desliza una división y separa las mitades: cada una contiene ${f(M.BLK_M / 2, 3)} kg en ${f(M.BLK.V / 2, 3)} m³, todavía a ${M.BLK.P} kPa, ${M.BLK.T} K y ${f(M.BLK_RHO, 3)} kg/m³.</p>
      <p>El <b>estado</b> de un sistema es el conjunto de los valores de sus propiedades. Un sistema está en <b>equilibrio</b> cuando nada cambia en su interior por sí solo: sin fuerzas desbalanceadas (mecánico), sin diferencias de temperatura (térmico), sin reacciones netas ni cambios de fase. Las propiedades solo están definidas para estados de equilibrio. El <b>postulado de estado</b> dice cuántas hacen falta para fijar uno: en un <b>sistema compresible simple</b> (aquel en que solo importa el trabajo de compresión, que abarca a la mayoría de los fluidos), dos propiedades intensivas independientes fijan el estado. Todas las demás se siguen de ellas.</p>`,
    cam: { target: [ST.split, -0.3, 0], az: 4, el: 10, dist: 22 }, lit: 'partition', look: {}, scene: 'split',
    fig: "Medio sistema",
  },
  {
    kicker: '1.3', title: "Presión", sub: "absoluta, manométrica y de vacío",
    body: `
      <p class="lede">La <b>presión</b> es la fuerza normal que un fluido ejerce por unidad de área, <i>P</i> = <i>F</i>/<i>A</i>. Su unidad en el SI es el pascal, 1 Pa = 1 N/m²; los ingenieros trabajan sobre todo en kilopascales y megapascales. La presión atmosférica estándar es 101.325 kPa = 1 atm.</p>
      <p>La mayoría de los manómetros leen la diferencia entre una presión y la atmósfera que los rodea:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= P_\text{abs} - P_\text{atm} \\ P_\text{vac} &= P_\text{atm} - P_\text{abs}\end{aligned}`)}</div>
      <p>Las relaciones termodinámicas siempre usan presión <b>absoluta</b>. Una llanta a “220 kPa” está a unos 320 kPa absolutos; un condensador de vapor a ${M.VAC.abs} kPa absolutos está bajo un vacío de ${f(M.PATM - M.VAC.abs, 1)} kPa cuando el aire de afuera está a ${M.PATM} kPa.</p>
      <p>En un fluido en reposo, la presión crece con la profundidad porque cada capa sostiene el peso del fluido que tiene encima:</p>
      <div class="eq">${tex(String.raw`\Delta P = \rho g h`)}</div>
      <p>Así funciona un <b>manómetro</b>. Una rama de un tubo en U está conectada al tanque y la otra está abierta al aire. El líquido se asienta donde la presión adicional del tanque se equilibra con una columna más alta en el lado abierto.</p>
      <p><b>Ejemplo.</b> El mercurio (ρ = ${M.RHO_HG.toLocaleString('en-US')} kg/m³) está <i>h</i> = ${f(M.MANO.h, 2)} m más alto en la rama abierta, y la atmósfera está a ${M.PATM} kPa:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= \rho g h = (${M.RHO_HG})(${M.G})(${f(M.MANO.h, 2)}) \\ &= ${f(M.EX_GAUGE * 1000, 0)}\ \text{Pa} \approx ${f(M.EX_GAUGE, 1)}\ \text{kPa} \\ P_\text{abs} &= ${M.PATM} + ${f(M.EX_GAUGE, 1)} = ${f(M.EX_ABS, 1)}\ \text{kPa}\end{aligned}`)}</div>`,
    cam: { target: [ST.mano - 1.3, -0.2, 0], az: 4, el: 8, dist: 33 }, lit: 'mano', look: {}, scene: 'mano',
    fig: "Un manómetro en un tanque",
  },
  {
    kicker: '1.4', title: "La temperatura y la ley cero", sub: "en qué coinciden los termómetros",
    body: `
      <p class="lede">Pon un bloque caliente contra uno frío y el calor fluye hasta que sus temperaturas se igualan: alcanzan el <b>equilibrio térmico</b>. La <b>ley cero de la termodinámica</b> dice que si dos cuerpos están cada uno en equilibrio térmico con un tercero, están en equilibrio térmico entre sí.</p>
      <p>Parece obvio, pero es lo que hace posibles los termómetros. El termómetro es el tercer cuerpo: si marca lo mismo en A y en B, entonces A y B no intercambiarían calor si se tocaran.</p>
      <p>Las escalas de temperatura se construyen sobre estados reproducibles, como el agua que se congela y hierve a 1 atm. Dos de las cuatro escalas parten del <b>cero absoluto</b>, la temperatura más baja posible; son las que usan las ecuaciones de la termodinámica.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T(\text{K}) &= T(^\circ\text{C}) + 273.15 \\ T(\text{R}) &= T(^\circ\text{F}) + 459.67 \\ T(^\circ\text{F}) &= 1.8\,T(^\circ\text{C}) + 32 \\ T(\text{R}) &= 1.8\,T(\text{K})\end{aligned}`)}</div>
      <p>Un kelvin y un grado Celsius tienen el mismo tamaño, así que una <i>diferencia</i> de temperatura es la misma en ambos: Δ<i>T</i>(K) = Δ<i>T</i>(°C). Del mismo modo, Δ<i>T</i>(R) = Δ<i>T</i>(°F) = 1.8 Δ<i>T</i>(K).</p>
      <p><b>Ejemplo.</b> La temperatura ambiente, ${M.SCALE.ex} °C, es ${f(M.toK(M.SCALE.ex), 2)} K, ${f(M.toF(M.SCALE.ex), 0)} °F y ${f(M.toR(M.SCALE.ex), 2)} R. Duplicar “25 °C” a 50 °C no duplica nada físico: en la escala absoluta pasa de ${f(M.toK(25), 2)} K a ${f(M.toK(50), 2)} K, un aumento de ${f(100 * (M.toK(50) / M.toK(25) - 1), 1)}%.</p>`,
    cam: { target: [ST.scales + 0.8, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'levels', look: {}, scene: 'scales',
    fig: "Una temperatura, cuatro escalas",
  },
  {
    kicker: '1.5', title: "Procesos y ciclos", sub: "trayectorias entre estados",
    body: `
      <p class="lede">Todo cambio de un estado de equilibrio a otro es un <b>proceso</b>, y la serie de estados por los que pasa es su <b>trayectoria</b>. Un <b>ciclo</b> es una serie de procesos que devuelve el sistema a su estado inicial.</p>
      <p>Una trayectoria solo puede dibujarse si cada estado a lo largo de ella es un estado de equilibrio. Un proceso lo bastante lento para eso es de <b>cuasiequilibrio</b> (o cuasiestático). Los procesos reales son más rápidos, pero muchos se acercan: en un motor de auto el pistón se mueve despacio comparado con la rapidez del sonido en el gas, así que la presión se mantiene casi uniforme.</p>
      <p>Los procesos que mantienen fija una propiedad reciben un nombre con el prefijo <i>iso</i>:</p>
      <ul><li><b>isotérmico</b>: <i>T</i> constante;</li><li><b>isobárico</b>: <i>P</i> constante;</li><li><b>isocórico</b> (isométrico): <i>v</i> constante;</li><li><b>isentrópico</b>: entropía constante (capítulo 6).</li></ul>
      <p>La figura recorre un ciclo de cuatro procesos en un diagrama <i>P</i>–<i>v</i>. El aire se comprime de 1 a 2, se calienta a volumen constante de 2 a 3, se expande de 3 a 4 y se enfría a volumen constante de regreso a 1, el ciclo idealizado de un motor de gasolina (capítulo 7). En el estado 1 está a ${M.CYC.P1} kPa y ${f(M.CYC.v1, 2)} m³/kg, así que <i>T</i><sub>1</sub> = <i>Pv</i>/<i>R</i> = ${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K; en el estado 3, a ${M.CYC.P3} kPa y ${f(M.CYC.v2, 2)} m³/kg, <i>T</i><sub>3</sub> = ${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K.</p>
      <p>En cada vuelta, todas las propiedades regresan a su valor inicial. El calor y el trabajo no: dependen de la trayectoria seguida, y por eso no son propiedades. El área encerrada por el lazo es el trabajo neto que entrega el ciclo (capítulo 3).</p>`,
    cam: { target: [ST.path - 0.3, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'now', look: {}, scene: 'path',
    fig: "Un ciclo en un diagrama P–v",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  closed: { text: "Una masa fija de gas. El calor puede entrar o salir por su frontera, y el trabajo puede cruzar al moverse el pistón, pero no entra ni sale gas.", facts: s => [["volumen del gas", `${f(M.sysV(s.c), 2)} units`], ['now', M.sysRate(s.c) > 0 ? "calentado, se expande" : "enfriado, se contrae"]] },
  piston: { text: "El pistón y el peso son parte del entorno. El peso mantiene constante la presión sobre el gas mientras el pistón se mueve.", facts: () => [["parte de", "el entorno"]] },
  boundary: { text: "La superficie entre el sistema y su entorno. Aquí es real (las paredes del cilindro y la cara del pistón) y se mueve con el pistón.", facts: () => [["masa que cruza", "ninguna: un sistema cerrado"]] },
  heatIn: { text: "Calor: energía que cruza la frontera por una diferencia de temperatura. Entra mientras el quemador está más caliente que el gas, sale mientras está más frío.", facts: s => [['direction', M.sysRate(s.c) > 0 ? "hacia el gas" : "fuera del gas"]] },
  workOut: { text: "Trabajo: energía que cruza como una fuerza que actúa a lo largo de una distancia. El gas en expansión empuja el pistón hacia arriba, así que el trabajo sale del sistema.", facts: s => [['direction', M.sysRate(s.c) > 0 ? "realizado por el gas" : "realizado sobre el gas"]] },
  open: { text: "Una tobera: el fluido entra, se acelera al estrecharse el conducto y sale. La masa cruza la superficie de control de forma continua y lleva energía consigo.", facts: () => [["se analiza como", "un volumen de control"], ["la masa cruza", 'yes']] },
  surface: { text: "La superficie de control se dibuja donde convenga, por lo general justo alrededor del dispositivo. Puede cortar el fluido donde este entra y sale.", facts: () => [['boundary', "fijo en el espacio"]] },
  isolated: { text: "Sellado y aislado, con paredes rígidas: no puede cruzar masa, calor ni trabajo. Su energía total no puede cambiar.", facts: () => [['heat', '0'], ['work', '0'], ['mass', '0']] },
  halfA: { text: "La mitad del sistema. Sus propiedades extensivas son la mitad de las del todo; las intensivas no cambian.", facts: () => [['m', `${f(M.BLK_M / 2, 3)} kg`], ['V', `${f(M.BLK.V / 2, 3)} m³`], ['T', `${M.BLK.T} K`], ['P', `${M.BLK.P} kPa`]] },
  halfB: { text: "La otra mitad: igual que la primera. El volumen específico v = V/m es el mismo en ambas y en el todo.", facts: () => [['v', `${f(M.BLK_v, 3)} m³/kg`], ['ρ', `${f(M.BLK_RHO, 3)} kg/m³`]] },
  partition: { text: "La división solo reparte el sistema; el estado del aire de cada lado no cambia. Esa es la prueba de las propiedades intensivas.", facts: s => [['split', M.blkSplit(s.c) > 0.5 ? 'yes' : 'no']] },
  tank: { text: "Un tanque rígido de gas cuya presión absoluta sube y baja. Su presión es la misma en todo el interior, incluida la boca de la línea hacia el manómetro.", facts: s => [["P (absoluta)", `${f(M.manoP(s.c), 1)} kPa`]] },
  mano: { text: "Un tubo en U con mercurio. El tanque empuja de un lado y la atmósfera del otro; la diferencia de nivel h mide la diferencia de presión, ρgh.", facts: s => { const P = M.manoP(s.c); return [['h', `${f(M.manoH(P) * 100, 1)} cm de mercurio`], ['ρgh', `${f(P - M.PATM, 1)} kPa`]]; } },
  pbars: { text: "La presión absoluta se mide desde el vacío perfecto; la manométrica, desde la atmósfera. Las ecuaciones de la termodinámica necesitan el valor absoluto.", facts: s => [['absolute', `${f(M.manoP(s.c), 1)} kPa`], ['atmospheric', `${M.PATM} kPa`], ['gage', `${f(M.manoP(s.c) - M.PATM, 1)} kPa`]] },
  th0: { text: "La escala Kelvin: absoluta, con 0 K en el cero absoluto y escalones del mismo tamaño que los de Celsius.", facts: s => [['reading', `${f(M.toK(M.scaleC(s.c)), 2)} K`]] },
  th1: { text: "La escala Celsius: 0 °C en el punto de congelación, 100 °C en el punto de ebullición del agua (a 1 atm).", facts: s => [['reading', `${f(M.scaleC(s.c), 1)} °C`]] },
  th2: { text: "La escala Fahrenheit: 32 °F y 212 °F en esos dos mismos puntos, separados por 180 escalones.", facts: s => [['reading', `${f(M.toF(M.scaleC(s.c)), 1)} °F`]] },
  th3: { text: "La escala Rankine: absoluta, con escalones del tamaño de los Fahrenheit. Se usa con unidades inglesas.", facts: s => [['reading', `${f(M.toR(M.scaleC(s.c)), 2)} R`]] },
  levels: { text: "El punto de congelación y el de ebullición del agua a 1 atm, leídos en cada escala. Todos los termómetros al mismo nivel marcan la misma temperatura, en sus propias unidades.", facts: () => [["punto de congelación", "273.15 K = 0 °C = 32 °F = 491.67 R"], ["punto de ebullición", "373.15 K = 100 °C = 212 °F = 671.67 R"]] },
  cycle: { text: "Cuatro procesos de cuasiequilibrio que devuelven el aire al estado 1. Cada propiedad regresa a su primer valor al final de cada vuelta.", facts: () => [['T₁', `${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K`], ['T₂', `${f(M.Tof(M.P2, M.CYC.v2), 0)} K`], ['T₃', `${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K`], ['T₄', `${f(M.Tof(M.P4, M.CYC.v1), 0)} K`]] },
  now: { text: "El estado del aire, que se mueve por la trayectoria. Dos propiedades independientes (aquí P y v) lo fijan; la temperatura se sigue de Pv = RT.", facts: s => { const [v, P] = M.cycAt(s.c); return [['process', M.LEGS[M.cycLeg(s.c)].name], ['P', `${f(P, 0)} kPa`], ['v', `${f(v, 3)} m³/kg`], ['T', `${f(M.Tof(P, v), 0)} K`]]; } },
  net: { text: "El área encerrada por el ciclo. Al recorrerlo en sentido horario, el gas realiza más trabajo al expandirse que el que se realiza sobre él al comprimirse: la diferencia es el trabajo neto del ciclo.", facts: () => [['sense', "sentido horario: trabajo neto de salida"]] },
};
