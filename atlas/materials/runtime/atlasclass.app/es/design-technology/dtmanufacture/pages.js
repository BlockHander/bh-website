// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, k = M.k, Tn = M.TURN, P = M.PRINT, I = M.INJ, G = M.GLUE, C = M.CNC, Co = M.COST, Tk = M.TAKT, D = M.DFA;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Manufactura y producción", sub: "cómo se convierten los diseños en productos",
    body: `
      <p class="lede">Todo producto se fabrica con alguna combinación de tres cosas: quitar material, agregarlo o darle forma, y luego unir las piezas.</p>
      <p>Este capítulo estudia esas <b>técnicas de manufactura</b>: el <b>desbaste</b> (torneado, fresado, taladrado), la <b>adición</b> (impresión 3D), el <b>conformado</b> (fundición, moldeo por inyección, termoformado al vacío, extrusión) y la <b>unión</b>, y cómo las máquinas <b>CNC</b> y el <b>CAD/CAM</b> conectan un modelo de computadora con la máquina.</p>
      <p>Luego pasa a los <b>sistemas de producción</b>: producción unitaria, por lotes, en masa y continua; cómo el costo por unidad baja con el volumen, con un <b>punto de equilibrio</b> calculado; la producción <b>esbelta</b>, el <b>justo a tiempo</b> y la <b>automatización</b>. Termina con el <b>diseño para la manufactura</b>: diseñar un producto para que sea fácil y barato de fabricar y ensamblar.</p>`,
    cam: { target: [ST.wasting, 2.6, 0], az: 24, el: 16, dist: 48 }, lit: 'tool', look: {}, scene: 'wasting',
    fig: "Una barra torneada en un torno",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "Por eliminación", sub: "quitar material",
    body: `
      <p class="lede">Los procesos de <b>desbaste</b> (sustractivos) dan forma quitando material: aserrado, taladrado, <b>torneado</b> en un torno, <b>fresado</b>, ruteado, corte con láser.</p>
      ${tbl(['process', "cómo corta", 'makes'], [["<b>torneado</b>", "la pieza gira; una herramienta avanza a lo largo de ella", "piezas redondas: ejes, pasadores, perillas"], ["<b>fresado</b>", "una fresa giratoria de varios dientes se mueve sobre la pieza fija", "caras planas, ranuras, cavidades"], ["<b>taladrado</b>", "una broca giratoria se hunde en el material", 'holes'], ["<b>corte con láser</b>", "un haz enfocado funde o quema una línea", "perfiles planos a partir de una lámina"]])}
      <p>Una barra de aluminio de ${Tn.D0} mm reducida a ${Tn.D1} mm a lo largo de ${Tn.L} mm pierde</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi}{4}(${Tn.D0}^2 - ${Tn.D1}^2)\times${Tn.L} = ${k(Tn.Vcut)}\ \text{mm}^3`)}</div>
      <p>${r0(Tn.frac * 100)}% de esa longitud de barra, como <b>viruta</b>. A ${Tn.n} rpm su superficie pasa frente a la herramienta a π × ${Tn.D0 / 1000} m × ${Tn.n} = ${r0(Tn.v)} m/min, la velocidad de corte.</p>
      <p>El desbaste es preciso, da buenos acabados y funciona con casi cualquier material sólido, a partir de material fácil de comprar. Pero es lento para formas complejas y desperdicia material (al menos la viruta de metal se puede reciclar).</p>`,
    cam: { target: [ST.wasting, 2.8, 0], az: 16, el: 12, dist: 40 }, lit: 'swarf', look: {}, scene: 'wasting',
    fig: "Reducir una barra en el torno",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "Adición", sub: "construir capa por capa",
    body: `
      <p class="lede">La <b>manufactura aditiva</b> (impresión 3D) construye una pieza una capa delgada a la vez a partir de un modelo CAD, poniendo material solo donde la pieza lo necesita.</p>
      ${tbl(['process', "cómo funciona", 'materials'], [["<b>FDM</b>", "una boquilla caliente extruye un hilo de plástico", "PLA, ABS, PETG"], ["<b>SLA</b>", "un láser o la luz cura una resina líquida", "resinas fotopolímeras"], ["<b>SLS</b>", "un láser funde un lecho de polvo", "nailon, polvos metálicos"]])}
      <p>El tiempo de impresión depende sobre todo del número de capas. Una pieza de ${P.h} mm de alto con capas de ${P.layer} mm necesita ${P.h} ÷ ${P.layer} = ${P.layers} capas; a unos ${P.perLayer} s por capa</p>
      <div class="eq">${tex(String.raw`t = ${P.layers}\times${P.perLayer}\ \text{s} = ${k(P.layers * P.perLayer)}\ \text{s} = ${f(P.time, 1)}\ \text{h}`)}</div>
      <p>Reducir a la mitad la altura de capa duplica el tiempo, pero suaviza los escalones en las superficies curvas.</p>
      <p>La adición no necesita herramental, así que cada pieza puede ser distinta: es ideal para prototipos, piezas únicas y formas internas complejas que no se podrían cortar ni moldear. Es lenta por pieza, sus capas hacen que las piezas sean más débiles en esa dirección y los acabados son más ásperos que con el maquinado o el moldeo.</p>`,
    cam: { target: [ST.additive, 3.2, 0], az: 24, el: 18, dist: 38 }, lit: 'printed', look: {}, scene: 'additive',
    fig: "Una pieza impresa capa por capa",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "Fundición y moldeo", sub: "material líquido que adopta una forma",
    body: `
      <p class="lede">Los procesos de <b>conformado</b> dan forma al material sin quitar nada: lo funden y dejan que fragüe en un molde, o lo ablandan y lo prensan, soplan o estiran hasta darle forma.</p>
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(0, 4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p>La figura ejecuta un ciclo de <b>moldeo por inyección</b>: el molde se cierra, el tornillo empuja el plástico fundido, la pieza se enfría y se endurece, el molde se abre y unos pernos expulsan la pieza. Un ciclo de ${I.cycle} s con un molde de ${I.cavities} cavidades produce</p>
      <div class="eq">${tex(String.raw`\frac{3600\ \text{s}}{${I.cycle}\ \text{s}}\times${I.cavities} = ${k(I.perHour)}\ \text{parts an hour}`)}</div>
      <p>El molde de acero es preciso y costoso (de miles a cientos de miles de dólares), así que el moldeo por inyección solo se justifica con volúmenes altos; después, las piezas son baratas, precisas, salen terminadas del molde y no necesitan ensamblar detalles como clips y salientes.</p>`,
    cam: { target: [ST.molding - 3, 3, 0], az: 14, el: 12, dist: 50 }, lit: 'melt', look: {}, scene: 'molding',
    fig: "Un ciclo de moldeo por inyección",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "Termoformado al vacío y extrusión", sub: "láminas y perfiles",
    body: `
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p>El <b>termoformado al vacío</b>: una lámina termoplástica (HIPS, PETG, acrílico) se sujeta, se calienta hasta que se ablanda y el <b>molde macho</b> sube hacia ella; se extrae el aire por debajo, y la lámina se pega tensa sobre él. Los moldes macho necesitan <b>ángulos de salida</b> (lados inclinados) y esquinas redondeadas para poder retirar la pieza, y las formas profundas adelgazan la lámina. El herramental es barato (incluso de madera o MDF), así que sirve para lotes pequeños de charolas, empaques y cubiertas.</p>
      <p>La <b>extrusión</b> fuerza el material por una <b>matriz</b> con forma, como la pasta de dientes de un tubo, y produce una pieza larga con la misma sección transversal en toda su longitud. Se extruyen tubos de plástico, marcos de ventanas, perfiles de aluminio y sellos de hule, que luego se cortan a la medida. Es continua: a ${M.EXT.speed} m por minuto una línea produce ${M.EXT.perHour} m por hora.</p>
      <p>El <b>doblado</b> y el <b>prensado</b> también dan forma a la lámina sin calor (metales) o con él (doblado en línea de acrílico).</p>`,
    cam: { target: [ST.vacuum - 0.5, 3, 0], az: 18, el: 14, dist: 52 }, lit: 'sheet', look: {}, scene: 'vacuum',
    fig: "Termoformado al vacío y extrusión",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "Uniones", sub: "permanentes y temporales",
    body: `
      ${tbl(['method', 'type', 'notes'], M.JOINS.map(([n, t, d]) => [`<b>${n}</b>`, t, d]))}
      <p>Las uniones <b>permanentes</b> no se pueden desarmar sin dañarlas; las <b>temporales</b> sí, para mantenimiento, mejora o reciclaje al final de la vida del producto, y por eso quienes diseñan eligen cada vez más tornillos y clips en lugar de pegamento.</p>
      <p>Una unión adhesiva se diseña para que el pegamento trabaje a <b>cortante</b> en un área grande. Una unión traslapada con ${G.w} × ${G.l} mm de traslape y un epoxi bueno para unos ${G.tau} MPa de cortante soporta</p>
      <div class="eq">${tex(String.raw`F = \tau A = ${G.tau}\ \text{N/mm}^2\times(${G.w}\times${G.l})\ \text{mm}^2 = ${k(G.F)}\ \text{N}`)}</div>
      <p>Si se duplica el traslape, se duplica el valor. El pegamento es débil al <b>desprendimiento</b>, así que las uniones se diseñan para evitarlo.</p>`,
    cam: { target: [ST.joining, 2.4, 0], az: 16, el: 18, dist: 50 }, lit: 'glue', look: {}, scene: 'joining',
    fig: "Un remache, un perno y una unión pegada",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "CNC y CAD/CAM", sub: "de un modelo a una máquina",
    body: `
      <p class="lede">El <b>CAD</b> (diseño asistido por computadora) modela la pieza. El software <b>CAM</b> (manufactura asistida por computadora) convierte el modelo en <b>trayectorias de herramienta</b> y las escribe como <b>código G</b>, los movimientos numerados que sigue una máquina <b>CNC</b> (control numérico por computadora): fresadoras de ruteo, fresadoras, tornos, cortadoras láser e impresoras 3D.</p>
      <p>Una línea como <code>G01 X200 Y0 Z−2 F${C.feed}</code> significa: moverse en línea recta a X = 200, Y = 0 mm, a una profundidad de 2 mm, con un avance de ${C.feed} mm por minuto.</p>
      <p>La figura rutea un rectángulo de ${C.w} × ${C.h} mm a ${C.depth} mm de profundidad en pasadas de ${C.step} mm. Cada pasada recorre el perímetro de ${C.per} mm:</p>
      <div class="eq">${tex(String.raw`t = \frac{${C.depth}}{${C.step}}\times\frac{${C.per}\ \text{mm}}{${C.feed}\ \text{mm/min}} = ${C.passes}\times${f(C.per / C.feed, 1)} = ${f(C.time, 1)}\ \text{min}`)}</div>
      <p>El CNC es preciso y <b>repetible</b>: la pieza número cien coincide con la primera. Los programas se pueden editar y reutilizar, un operador puede manejar varias máquinas y las formas complejas no exigen habilidad extra. Las máquinas son caras, y prepararlas y programarlas toma tiempo, así que las series muy cortas de piezas simples todavía pueden hacerse a mano.</p>`,
    cam: { target: [ST.cnc, 1.6, 0], az: 18, el: 40, dist: 40 }, lit: 'groove', look: {}, scene: 'cnc',
    fig: "Una fresadora CNC que corta en pasadas",
  },
  {
    kicker: "B4.1 · IB Design Technology HL", title: "Escalas de producción", sub: "pieza única, por lotes, en masa, continua",
    body: `
      ${tbl(['scale', "qué es", 'examples'], M.SCALES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Al aumentar la escala, el costo de cada artículo baja, porque los costos fijos de herramientas, máquinas y preparación se reparten entre más artículos; pero el sistema se vuelve menos flexible.</p>
      <ul>
        <li><b>Unitaria</b>: mano de obra calificada, herramientas de uso general, costo alto por artículo, exactamente lo que quiere el cliente.</li>
        <li><b>Por lotes</b>: plantillas, guías y moldes hacen más rápido cada lote; la línea se reajusta entre lotes, lo que cuesta tiempo muerto.</li>
        <li><b>En masa</b>: máquinas dedicadas, líneas de producción y trabajo semicalificado o automatizado; inversión enorme, costo por artículo muy bajo.</li>
        <li><b>Continua</b>: las plantas funcionan sin parar, porque detener y reiniciar un horno o una máquina de papel cuesta muchísimo.</li>
      </ul>`,
    cam: { target: [ST.scales - 1, 3.6, 0], az: 0, el: 12, dist: 54 }, lit: 's_mass', look: {}, scene: 'scales',
    fig: "Cuatro escalas de producción",
  },
  {
    kicker: "B4.1 · IB Design Technology HL", title: "Costo y volumen", sub: "una gráfica del punto de equilibrio",
    body: `
      <p class="lede">Todo proceso tiene <b>costos fijos</b> (herramental, preparación) que se pagan una vez, y <b>costos variables</b> (material, tiempo de máquina, mano de obra) que se pagan por cada pieza. El costo por pieza es</p>
      <div class="eq">${tex(String.raw`\text{cost per part} = \frac{\text{fixed cost}}{n} + \text{variable cost}`)}</div>
      <p>Tomemos una carcasa de plástico (cifras hipotéticas). <b>Impresión 3D</b>: unos $${Co.fdm[0]} de preparación, $${Co.fdm[1]} por pieza. <b>Moldeo por inyección</b>: un molde de $${k(Co.inj[0])}, y luego $${f(Co.inj[1], 2)} por pieza. Con 100 piezas cuestan $${f(M.perUnit(Co.fdm, 100), 2)} y $${f(M.perUnit(Co.inj, 100), 2)} cada una; con 5,000, $${f(M.perUnit(Co.fdm, 5000), 2)} y $${f(M.perUnit(Co.inj, 5000), 2)}. Alcanzan el equilibrio donde los totales son iguales:</p>
      <div class="eq">${tex(String.raw`${Co.fdm[0]} + ${Co.fdm[1]}n = ${Co.inj[0]} + ${Co.inj[1]}n \;\Rightarrow\; n = \frac{${Co.inj[0]} - ${Co.fdm[0]}}{${Co.fdm[1]} - ${Co.inj[1]}} \approx ${k(Co.n)}`)}</div>
      <p>a unos $${f(Co.c, 2)} por pieza. Por debajo de unas ${k(Co.n)} piezas, imprimir es más barato; por encima, gana el moldeo, y sigue abaratándose a medida que el costo del molde se reparte más. Por eso los prototipos y los lotes pequeños se imprimen o se maquinan, y las piezas de producción en masa se moldean.</p>`,
    cam: { target: [ST.breakeven, 4.6, 0], az: 0, el: 4, dist: 52 }, lit: 'beven', look: {}, scene: 'breakeven',
    fig: "Costo por pieza frente al volumen",
  },
  {
    kicker: "B4.1 · IB Design Technology HL", title: "Producción esbelta, JIT y automatización", sub: "hacer eficiente la producción",
    body: `
      <p class="lede">La <b>producción esbelta</b> (lean), del Sistema de Producción Toyota, elimina todo lo que añade costo sin añadir valor. Nombra siete desperdicios: ${M.WASTES.join(', ')}.</p>
      <p>El <b>justo a tiempo</b> (JIT) entrega las piezas cuando se necesitan, no a un almacén: hay poco dinero inmovilizado en inventario y los defectos se ven de inmediato, pero una entrega tardía detiene la línea. Las tarjetas <b>kanban</b> señalan cuándo hacen falta más piezas. El <b>tiempo takt</b> marca el ritmo de la línea según la demanda:</p>
      <div class="eq">${tex(String.raw`\text{takt} = \frac{\text{time available}}{\text{units needed}} = \frac{${Tk.shift}\times3600\ \text{s}}{${Tk.demand}} = ${r0(Tk.t)}\ \text{s per unit}`)}</div>
      <p>La <b>automatización</b> usa máquinas y <b>robots</b> para trabajos repetitivos, precisos, pesados o peligrosos: soldar carrocerías, pintar, paletizar. Los robots trabajan día y noche con calidad constante, pero cuesta mucho comprarlos y programarlos y reemplazan algunos empleos; los <b>cobots</b> trabajan con seguridad junto a las personas. En la figura un robot toma cada pieza de una banda transportadora que trae una justo cuando se necesita, y la coloca en una tarima.</p>`,
    cam: { target: [ST.lean + 2.4, 2.4, -1.4], az: 30, el: 20, dist: 44 }, lit: 'robot', look: {}, scene: 'lean',
    fig: "Un robot que toma y coloca piezas",
  },
  {
    kicker: "C4.1 · IB Design Technology HL", title: "Diseño para la manufactura", sub: "menos piezas, ensamblaje más fácil",
    body: `
      <p class="lede">El <b>diseño para la manufactura</b> (DfM) da forma a un producto para que sea fácil y barato de fabricar; el <b>diseño para el ensamble</b> (DfA), para que sea rápido de armar. La mayor parte del costo de un producto queda fijada por las decisiones de la etapa de diseño.</p>
      <ul>
        <li><b>Reducir el número de piezas</b>: combinar piezas; moldear clips en lugar de añadir tornillos.</li>
        <li><b>Diseñar para el proceso</b>: ángulos de salida y espesor de pared uniforme para el moldeo; tamaños de agujero estándar para el taladrado; formas que el proceso elegido pueda producir.</li>
        <li><b>Diseñar para los materiales</b>: tamaños de material estándar; menos materiales distintos, lo que también facilita el reciclaje.</li>
        <li><b>Diseñar para el ensamble</b>: piezas simétricas o claramente claveteadas que solo encajan de una manera, elementos autoposicionantes, ensamble desde una sola dirección (de arriba hacia abajo).</li>
      </ul>
      <p>La carcasa de la figura (los tiempos son estimaciones típicas) tenía ${D.nBefore} piezas que tardaban ${D.tBefore} s en ensamblarse. Rediseñada con ganchos de presión moldeados tiene ${D.nAfter}, y tarda ${D.tAfter} s. Con ${k(D.units)} unidades al año eso ahorra</p>
      <div class="eq">${tex(String.raw`\frac{(${D.tBefore} - ${D.tAfter})\ \text{s}\times${k(D.units)}}{3600} = ${k(D.hours)}\ \text{h} \approx \$${k(D.saving)}\ \text{at}\ \$${D.rate}/\text{h}`)}</div>
      <p>El ajuste a presión cuesta un molde más complejo, que se paga una vez. El diseño para el desensamble hace además la pregunta contraria: ¿se puede desarmar para repararlo y reciclarlo?</p>`,
    cam: { target: [ST.dfm, 1.2, 0], az: 16, el: 18, dist: 50 }, lit: 'after', look: {}, scene: 'dfm',
    fig: "Ocho piezas rediseñadas como dos",
  },
];

export const PLATES = {
  lathe: { text: "Un torno: el plato sujeta y hace girar la pieza.", facts: () => [['speed', `${Tn.n} rpm`], ["velocidad de corte", `${r0(Tn.v)} m/min`]] },
  bar: { text: `Una barra de aluminio de ${Tn.D0} mm.`, facts: s => [['turned', `${r0(100 * M.cutAt(M.U(s, 'wasting')))}% de ${Tn.L} mm`]] },
  tool: { text: "La herramienta de corte, avanzando a lo largo de la barra que gira.", facts: () => [["profundidad de corte", `${(Tn.D0 - Tn.D1) / 2} mm`]] },
  swarf: { text: "Viruta: el material cortado, en forma de virutas. El desperdicio del desbaste.", facts: () => [['removed', `${k(Tn.Vcut)} mm³`], ['share', `${r0(Tn.frac * 100)}%`]] },
  printer: { text: "Una impresora 3D FDM.", facts: () => [['layer', `${P.layer} mm`]] },
  nozzle: { text: "El cabezal de impresión recorre cada capa.", facts: s => [['layer', `${r0(P.layers * M.printAt(M.U(s, 'additive')))} of ${P.layers}`]] },
  printed: { text: "La pieza, construida capa por capa.", facts: s => [['height', `${f(P.h * M.printAt(M.U(s, 'additive')), 1)} mm`], ["tiempo de impresión", `${f(P.time, 1)} h`]] },
  barrel: { text: "El barril calentado y el tornillo: funden e inyectan.", facts: () => [] },
  mold: { text: "El molde de acero: dos mitades.", facts: s => [['stage', M.stageAt(M.U(s, 'molding'))]] },
  melt: { text: "La pieza moldeada: plástico fundido endurecido en la cavidad.", facts: () => [['cycle', `${I.cycle} s`], ["piezas por hora", k(I.perHour)]] },
  ejector: { text: "Los pernos expulsores empujan la pieza hacia afuera.", facts: () => [] },
  former: { text: "El molde de formado, con lados inclinados.", facts: () => [] },
  sheet: { text: "La lámina termoplástica: calentada, luego estirada sobre el molde macho por el vacío.", facts: () => [] },
  heater: { text: "El calefactor.", facts: () => [] },
  extrusion: { text: "Un canal en U extruido: un solo perfil a lo largo de toda la pieza.", facts: () => [['speed', `${M.EXT.speed} m/min`], ["una hora", `${M.EXT.perHour} m`]] },
  rivet: { text: "Un remache: una unión permanente.", facts: () => [] },
  bolt: { text: "Una tuerca y un perno: una unión temporal.", facts: () => [] },
  glue: { text: "Una unión traslapada pegada, sometida a cortante.", facts: () => [['area', `${f(G.A, 1)} mm²`], ['strength', `${k(G.F)} N`]] },
  stock: { text: "El material en bruto, sujeto a la cama.", facts: () => [] },
  groove: { text: "El corte, profundizado pasada tras pasada.", facts: s => [['pass', `${Math.min(Math.floor(M.U(s, 'cnc') / 0.9 * C.passes), C.passes - 1) + 1} of ${C.passes}`], ['time', `${f(C.time, 1)} min`]] },
  spindle: { text: "El husillo y la fresa, movidos por código G.", facts: () => [['feed', `${C.feed} mm/min`]] },
  ...Object.fromEntries(M.SCALES.map(([n, d, e]) => [`s_${n}`, { text: `Producción ${cap(n)}: ${d}.`, facts: () => [['examples', e]] }])),
  c_fdm: { text: "Impresión 3D: costo fijo bajo, costo por pieza alto.", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.fdm, n), 2)}`]]; } },
  c_inj: { text: "Moldeo por inyección: costo fijo alto, costo por pieza bajo.", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.inj, n), 2)}`]]; } },
  beven: { text: "Punto de equilibrio: ambos cuestan lo mismo por pieza.", facts: () => [['parts', k(Co.n)], ['each', `$${f(Co.c, 2)}`]] },
  volume: { text: "El volumen considerado.", facts: s => [['parts', k(M.nAt(M.U(s, 'breakeven')))]] },
  robot: { text: "Un brazo robótico industrial.", facts: () => [['takt', `${r0(Tk.t)} s`]] },
  conveyor: { text: "Una banda transportadora que entrega piezas justo a tiempo.", facts: () => [] },
  pallet: { text: "La tarima que carga el robot.", facts: () => [] },
  before: { text: "La carcasa original.", facts: () => D.before.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]) },
  after: { text: "Rediseñado para el ensamble: ganchos de presión moldeados en la base.", facts: () => [...D.after.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]), ["ahorro de un año", `${k(D.hours)} h`]] },
};
