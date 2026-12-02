// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design CED's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = M.pc;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const fam = k => M.FAMILIES.find(f => f.key === k);
const famTable = `<table class="data"><tr><th>proceso</th><th>qué hace</th></tr>${M.FAMILIES.map(f => `<tr><td>${f.name}</td><td>${f.verb}: ${f.what}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>unión</th><th>qué la sostiene</th><th>¿se desarma?</th></tr>${M.JOINTS.map(j => `<tr><td>${j.name}</td><td>${j.holds}</td><td>${j.apart === null ? 'depends' : j.apart ? 'yes' : 'no'}</td></tr>`).join('')}</table>`;
const handTable = `<table class="data"><tr><th>método</th><th>cómo</th></tr>${M.HAND.map(h => `<tr><td>${h.name}</td><td>${h.how}</td></tr>`).join('')}</table>`;
const fireTable = `<table class="data"><tr><th>etapa</th><th>estado del barro</th></tr>${M.FIRE_STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Materiales y procesos", sub: "modelado, tallado, vaciado y construcción",
    body: `
      <p class="lede">Toda obra 3D está hecha de algo, hecha de alguna manera y hecha sobre algo. El CED nombra esos tres componentes y los usa en cada página del portafolio.</p>
      ${q(`${M.EK.materials} ${M.EK.processes} ${M.EK.ideas}`, 'CED')}
      <p>En la figura, cuatro mesas hacen una forma de cuatro maneras distintas. Casi todo proceso escultórico pertenece a una de estas familias, o las combina:</p>
      ${famTable}
      <p>El portafolio acepta casi cualquier material: “Figurative or nonfigurative sculpture, architectural models, metal work, ceramics, glasswork, installation, performance, assemblage, and 3-D fabric/fiber arts are among the possibilities for submission.” Este capítulo va mesa por mesa: qué le hace cada proceso a un material, qué le permite hacer a una forma y cómo nombrarlo con precisión en los campos escritos, donde cada imagen de las Selected Works pide <b>materials</b> (${M.SW.materials} caracteres) y <b>processes</b> (${M.SW.processes}).</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 24, dist: 96 }, lit: 'cast', look: {}, scene: 'four',
    fig: "Cuatro maneras de hacer una forma",
  },
  {
    kicker: '3.1', title: "Aditivo: modelado", sub: "construir una forma a partir de material blando",
    body: `
      <p class="lede">Un proceso <b>aditivo</b> hace una forma agregando material: presionar barro, acumular cera, apilar, amontonar.</p>
      <p>En la figura, ${M.ADD.n} trozos de barro se presionan uno a la vez, en anillos desde el pie hacia arriba, y cada uno se aplana un poco al unirse a la masa. Eso es <b>modelado</b>: trabajar un material blando y plástico a mano y con herramientas (asas, costillas, estecas de madera).</p>
      <ul>
        <li><b>Materiales de modelado</b>: barro a base de agua, barro a base de aceite (plastilina), que nunca se seca, cera, papel maché, yeso acumulado sobre una estructura.</li>
        <li><b>Por qué elegirlo</b>: siempre puedes agregar más, quitar un poco y cambiar de opinión. El modelado se presta a la experimentación y la revisión: una forma puede empujarse, cortarse y reconstruirse muchas veces.</li>
        <li><b>Qué deja</b>: las marcas de herramienta y las huellas dactilares son textura real. Consérvalas o alísalas a propósito.</li>
      </ul>
      <p>El modelado suele ser el primer paso de otro proceso: un modelo de barro puede convertirse en el <b>positivo</b> de un molde (ver vaciado, abajo), o en una maqueta (un estudio pequeño) para una obra grande en otro material.</p>`,
    cam: { target: [ST.add, 1.6, 0], az: -14, el: 16, dist: 24 }, lit: 'lumps', look: {}, scene: 'add',
    fig: "Construido trozo a trozo",
  },
  {
    kicker: '3.2', title: "Sustractivo: tallado", sub: "quitar material hasta que queda la forma",
    body: `
      <p class="lede">Un proceso <b>sustractivo</b> hace una forma quitando material: tallar piedra o madera, cortar espuma, limar, esmerilar, lijar.</p>
      <p>En la figura, un bloque de ${M.BLOCK_N} cubos representa la piedra. El escultor trabaja de afuera hacia adentro, y cada esquirla (roja) cae. La forma es lo que queda: ${M.KEPT} cubos. ${M.REMOVED} de ${M.BLOCK_N}, ${pc(M.REMOVED_SHARE)} del bloque, acaba en el suelo.</p>
      <ul>
        <li><b>Materiales de tallado</b>: esteatita, alabastro, caliza, mármol; madera; bloques de yeso; espuma; cera densa.</li>
        <li><b>No se puede deshacer.</b> Un corte es permanente, así que los escultores planean: dibujos en cada cara del bloque, un modelo para copiar, desbastar las masas grandes antes de cualquier detalle.</li>
        <li><b>El bloque limita la forma.</b> Una forma no puede ser más grande que el bloque, y las partes delgadas que sobresalen se rompen fácil, así que el trabajo tallado tiende a la masa compacta.</li>
        <li><b>Las máquinas también tallan</b>: una fresadora CNC quita material siguiendo una trayectoria de computadora. Sigue siendo sustractivo.</li>
      </ul>
      <p>Compara las dos mesas: el modelado se presta a la revisión, el tallado premia la planeación. Cualquiera de los dos puede mostrar práctica, experimentación y revisión en una Sustained Investigation; el tallado la muestra en pruebas sobre bloques de desecho y en dibujos previos al corte.</p>`,
    cam: { target: [ST.carve, 1.6, 0], az: -14, el: 16, dist: 26 }, lit: 'chips', look: {}, scene: 'carve',
    fig: "Todo lo que no es la forma",
  },
  {
    kicker: '3.3', title: "Construcción y ensamblaje", sub: "unir partes: ranura, lengüeta, traslape, clavija, pegamento, soldadura",
    body: `
      <p class="lede"><b>Construction</b> makes a form from separate parts joined together: cardboard planes, wood, wire, sheet metal, found things. How the parts join is part of the work: <b>connection</b> is one of the 3-D principles the CED lists.</p>
      <p>In the figure, six joints close and open on one bench. Red marks what does the joining.</p>
      ${jointTable}
      <ul>
        <li><b>Interlocking joints</b> (slot, tab) need no fasteners or glue, so planes can be assembled flat and taken apart again. Cardboard and laser-cut sheets often use them.</li>
        <li><b>Fastened joints</b> (pins, dowels, rivets, screws, bolts) can hold moving parts: in the figure, the upper bar can still swing on its pin.</li>
        <li><b>Bonded joints</b> (glue, welding, soldering) are permanent. Welding melts metal so the two parts fuse into one; it needs training and supervision.</li>
      </ul>
      <p>A joint can be hidden or shown. Exposed bolts, stitched seams or a visible weld bead are choices a viewer reads, and worth naming in the processes field.</p>`,
    cam: { target: [ST.joints, 0.9, 0], az: -10, el: 30, dist: 40 }, lit: 'slot', look: {}, scene: 'joints',
    fig: "Seis maneras de unir dos piezas",
  },
  {
    kicker: '3.4', title: "Vaciado y moldes", sub: "positivo, negativo, colada, copia",
    body: `
      <p class="lede">El <b>vaciado</b> copia una forma en un material nuevo: se hace un molde alrededor de un original, y un líquido vertido en él fragua con la forma del original.</p>
      <p>En la figura, un <b>positivo</b> de barro (el original) está sobre la mesa. Dos mitades de molde (azules) se forman a su alrededor: el molde es el <b>negativo</b>, un hueco con la forma de la pieza. El molde se abre, el original sale y se aparta, y el molde se cierra otra vez sobre su hueco vacío. Se vierte material líquido (rojo), fragua, y el molde se abre sobre la <b>copia vaciada</b>.</p>
      <ul>
        <li><b>Materiales para moldes</b>: yeso, hule de silicón, alginato; para metal, revestimiento refractario o arena.</li>
        <li><b>Materiales para vaciar</b>: yeso, concreto, resina, cera, barbotina (barro líquido) y metales como bronce y aluminio, vertidos fundidos en una fundición.</li>
        <li><b>Un molde de dos partes</b> permite que una forma con curvas salga sin romper el molde; las formas con contrasalidas profundas necesitan más partes o un molde flexible.</li>
        <li><b>Un molde, muchas copias</b>: un molde reutilizable hace una edición de copias, o un conjunto de unidades repetidas para ensamblar.</li>
        <li><b>Vaciado a la cera perdida</b>: un positivo de cera se cubre de revestimiento, la cera se derrite y el metal fundido llena el espacio que dejó.</li>
      </ul>
      <p>El vaciado convierte un material en otro: la idea puede estar en ese cambio (algo blando vaciado en duro, un objeto vaciado en hielo que se derrite).</p>`,
    cam: { target: [ST.cast - 1.6, 2.2, 0.6], az: -8, el: 14, dist: 40 }, lit: 'cast', look: {}, scene: 'cast',
    fig: "Positivo, negativo, copia vaciada",
  },
  {
    kicker: '3.5', title: "Armadura y estructura", sub: "lo que sostiene la masa",
    body: `
      <p class="lede">Una <b>armadura</b> es un esqueleto interior, normalmente de alambre, varilla o madera sobre una base, que sostiene un material blando mientras lo modelas.</p>
      <p>En la figura, el alambre (rojo) se levanta de la base, ramificándose donde la forma se extenderá, y se presiona barro (dibujado transparente) encima hasta cubrir el alambre. Sin el alambre, esos brazos extendidos se caerían o se romperían bajo su propio peso.</p>
      <ul>
        <li><b>La masa necesita soporte.</b> Un material blando solo aguanta un voladizo corto por sí mismo; una armadura permite que una forma se extienda, se incline o se equilibre sobre un punto angosto.</li>
        <li><b>Materiales de armadura</b>: alambre de aluminio para armaduras (blando, fácil de doblar), varilla de acero, madera, malla de gallinero, periódico arrugado o papel aluminio para dar volumen por dentro y ahorrar material.</li>
        <li><b>El barro que se va a quemar</b> no puede conservar una armadura metálica adentro: constrúyelo hueco, o sobre una armadura desmontable y sácala antes de que el barro se seque.</li>
        <li><b>Estructura sin armadura</b>: una forma puede sostenerse por su propia figura: pliegues y nervaduras rigidizan un plano, una base ancha baja el centro de masa, los triángulos evitan que un marco se deforme.</li>
      </ul>
      <p>La estructura es una habilidad 3D en sí misma: los elementos del CED incluyen la <b>masa</b> y el <b>espacio ocupado/desocupado</b>, y una forma que se extiende en el espacio es un problema estructural que resuelves.</p>`,
    cam: { target: [ST.armature, 2.2, 0], az: -16, el: 12, dist: 26 }, lit: 'armature', look: {}, scene: 'armature',
    fig: "Un esqueleto para el barro",
  },
  {
    kicker: '3.6', title: "Cerámica: construir con barro", sub: "pellizco, rollo, placa y torno",
    body: `
      <p class="lede">La cerámica da forma al barro y luego lo quema para hacerlo permanente. Cuatro maneras de construir una forma:</p>
      ${handTable}
      <p>En la figura, ${M.COIL.n} rollos se apilan sobre un torno de modelar, ensanchándose y luego estrechándose para dar forma a la olla, y luego se alisan hasta formar una sola pared, por dentro y por fuera. Una pared de rollos también puede dejarse sin alisar, mostrando los rollos como textura y ritmo.</p>
      <ul>
        <li><b>Unir barro con barro</b>: raya ambas superficies (rásgalas) y agrega barbotina (barro diluido con agua), luego presiona para unir. Las uniones que no se rayan ni llevan barbotina tienden a agrietarse al secar el barro.</li>
        <li><b>Punto de cuero</b>: barro parcialmente seco, lo bastante firme para conservar su forma y todavía capaz de tallarse, recortarse y unirse.</li>
        <li><b>El amasado</b> trabaja el barro hasta una consistencia pareja y saca las burbujas de aire antes de construir.</li>
        <li><b>Paredes parejas</b>: las partes gruesas y delgadas se secan y queman a distinto ritmo, así que un trozo sólido se vacía hasta un grosor parejo antes de la quema.</li>
      </ul>
      <p>La cerámica combina procesos: una forma torneada puede cortarse, alterarse, tallarse, recibir placas o ensamblarse con otras.</p>`,
    cam: { target: [ST.coil, 2.3, 0], az: -12, el: 20, dist: 26 }, lit: 'coils', look: {}, scene: 'coil',
    fig: "Una olla de rollos",
  },
  {
    kicker: '3.7', title: "Cerámica: secado, quema y encogimiento", sub: "pieza en crudo, bizcocho, esmalte; cada longitud se encoge",
    body: `
      <p class="lede">El barro se encoge al secarse y otra vez al quemarse, así que una pieza sale del horno más pequeña de como la hiciste.</p>
      ${fireTable}
      <p>En la figura, una olla pasa por las cuatro etapas junto a un contorno tenue de su tamaño original. Se encoge <b>${pc(M.SHRINK)}</b> en todas las direcciones. ${pc(M.SHRINK)} es un total típico para un barro de gres: cada pasta cerámica tiene su propia cifra, que indica el proveedor, y varía con el barro y la temperatura de quema.</p>
      <ul>
        <li><b>Cada longitud</b> se multiplica por 1 − ${M.SHRINK} = ${M.LIN}: una olla hecha de ${M.POT.h} in de alto sale de ${f1(M.POT_FIRED)} in.</li>
        <li><b>El volumen</b> escala con el cubo: ${M.LIN}<sup>3</sup> = ${f2(M.VOL)}, así que la olla contiene alrededor de ${pc(M.VOL_LOSS)} menos.</li>
        <li><b>Para lograr un tamaño</b>, divide: para terminar en ${M.TARGET} in, hazla de ${M.TARGET} ÷ ${M.LIN} = ${f2(M.MAKE_AT)} in de alto en húmedo. (No ${M.TARGET} × ${1 + M.SHRINK}, que da ${f1(M.TARGET * (1 + M.SHRINK))} in en húmedo y una olla de menos de ${M.TARGET} in ya quemada.)</li>
      </ul>
      <p>Un tamaño en el portafolio (alto × ancho × profundidad, en pulgadas) es el de la pieza terminada, después de la quema.</p>`,
    cam: { target: [ST.fire, 2.0, 0], az: -10, el: 12, dist: 26 }, lit: 'pot', look: {}, scene: 'fire',
    fig: "Cada longitud se encoge",
  },
  {
    kicker: '3.8', title: "Fibra y escultura blanda", sub: "tejido, nudos, costura, relleno",
    body: `
      <p class="lede">Los procesos de fibra construyen forma con hilo, estambre, tela, cuerda, papel o fieltro, materiales flexibles que pueden colgar, caer en pliegues, doblarse y estirarse.</p>
      <p>En la figura, un telar de marco mantiene tensos ${M.WEAVE.warp} hilos de <b>urdimbre</b> (azul). La <b>trama</b> (roja) los cruza fila por fila, pasando por encima de uno y por debajo del siguiente, y cada fila nueva pasa por debajo donde la anterior pasó por encima, lo que traba la tela. ${M.WEAVE.rows} filas forman una tira de tejido.</p>
      <ul>
        <li><b>Procesos de fibra</b>: tejido, nudos y macramé, tejido de punto y gancho, afieltrado, enrollado y cestería, costura, acolchado, teñido.</li>
        <li><b>La escultura blanda</b> cose tela hasta formar una pieza y la rellena (relleno, espuma, arena). Su forma cambia según cómo se cuelga, se amontona o se maneja.</li>
        <li><b>Elementos que la fibra hace visibles</b>: <b>textura</b> real, <b>capa</b>, <b>opacidad y transparencia</b> (un tejido abierto deja pasar la luz), <b>línea</b> en el espacio (un hilo es una línea) y <b>tiempo</b> cuando se mueve o se hunde.</li>
      </ul>
      <p>El CED enumera “3-D fabric/fiber arts” entre los posibles trabajos a entregar. La gravedad es la armadura del artista textil: cómo cuelga una forma blanda es una decisión, así que fotografíala como pensaste que debía colgar.</p>`,
    cam: { target: [ST.fiber, 2.9, 0], az: -10, el: 8, dist: 30 }, lit: 'weft', look: {}, scene: 'fiber',
    fig: "Por encima, por debajo",
  },
  {
    kicker: '3.9', title: "Objetos encontrados y ensamblaje", sub: "cosas cotidianas convertidas en obra",
    body: `
      <p class="lede">Un <b>ensamblaje</b> es una obra 3D hecha con objetos encontrados: cosas no hechas como arte, recogidas y unidas en una forma nueva.</p>
      ${q("Investigating materials, processes, and ideas beyond those traditionally used to make art and design can expand possibilities for thinking and making. Researching materials, processes, and ideas that diverse thinkers and makers use can inform artists’ and designers’ selections.", 'CED')}
      <p>En la figura, ${M.FOUND.length} objetos yacen dispersos en el piso (una tabla de caja, una lata, una tapa, una pelota, un retazo de tubo, un embudo, un anillo de hule). Uno por uno suben al pedestal y se apilan en una sola forma, y un alambre rojo ata las uniones.</p>
      <ul>
        <li><b>Un objeto encontrado trae significado consigo</b>: para qué servía, de dónde vino, qué tan gastado está. Esa historia se vuelve parte de la idea.</li>
        <li><b>La transformación es el punto.</b> Elegir, cortar, combinar, unir, pintar y colocar convierte los objetos en una obra; el campo de procesos debe decir qué les hiciste.</li>
        <li><b>La obra de otra persona no es un objeto encontrado.</b> Todo uso de fotografías, imágenes u obras preexistentes debe acreditarse y “[e]xtend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>`,
    cam: { target: [ST.found, 1.8, 0], az: -10, el: 16, dist: 38 }, lit: 'objects', look: {}, scene: 'found',
    fig: "Encontrados, luego ensamblados",
  },
  {
    kicker: '3.10', title: "Fabricación digital", sub: "impresión 3D, corte láser y el campo Digital Tools",
    body: `
      <p class="lede">La fabricación digital produce una forma física a partir de un archivo de computadora. Puede ser aditiva (una impresora 3D) o sustractiva (una cortadora láser, una fresadora CNC).</p>
      <p>En la figura, la boquilla de una impresora (azul) traza el contorno de cada capa en plástico fundido, y la forma sube una capa a la vez. Con una altura de capa común de ${M.PRINT.layer} mm, una impresión de ${M.PRINT.h} mm de alto necesita ${M.PRINT.h} ÷ ${M.PRINT.layer} = ${M.LAYERS} capas; con ${M.PRINT.fine} mm, ${M.LAYERS_FINE}: las capas más finas muestran menos escalonado, pero la impresión tarda más. La figura dibuja ${M.PRINT.drawn} rebanadas, cada una equivalente a ${M.PER_DRAWN} capas.</p>
      <ul>
        <li><b>La impresión 3D</b> (aquí, por filamento) funde plástico como PLA y construye capas; las líneas de capa son una textura que puedes conservar, lijar o cubrir con pintura.</li>
        <li><b>El corte láser</b> corta láminas planas (cartón, triplay, acrílico) a lo largo de líneas dibujadas; luego se ensamblan las piezas, a menudo con uniones de ranura y lengüeta.</li>
        <li><b>El archivo no es la obra.</b> El portafolio califica lo que hiciste y fotografiaste: las decisiones de modelado, las pruebas, el ensamblaje, el acabado.</li>
      </ul>
      <p>Cada imagen tiene un campo <b>Digital Tools</b> (${M.SW.digital} caracteres, en ambas secciones): nombra el software y las máquinas, y qué hiciste con ellos (“modeled in CAD software; printed in PLA at ${M.PRINT.layer} mm layers; sanded and painted by hand”). Según la terminología de la rúbrica, la IA no es un material: “AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.”</p>`,
    cam: { target: [ST.print, 1.8, 0], az: -12, el: 18, dist: 24 }, lit: 'layers', look: {}, scene: 'print',
    fig: "Capa por capa",
  },
  {
    kicker: '3.11', title: "Atributos inherentes e interpretados", sub: "lo que un material es, y lo que significa",
    body: `
      <p class="lede">Elegir un material es elegir dos cosas a la vez: sus propiedades físicas y sus asociaciones.</p>
      ${q("Selecting materials, processes, and ideas to investigate may be intentional, based on experiences, interests, and availability of materials and tools. Selection can be spontaneous, open to experimentation and discovery, or strategic, focused on a question, hypothesis, or goal. Artists and designers consider inherent (observable, physical) and interpreted (determined by context, including personal and cultural perspectives of the artist/designer and viewers) attributes.", 'CED')}
      <p>En la figura, una viga desgastada por la intemperie (roja) pasa de una pila de madera a un pedestal con una cédula. Sus atributos <b>inherentes</b> viajan con ella: ${M.INHERENT.join(', ')}. Lo que cambia es cómo se lee (azul): madera de construcción en la pila, una escultura en el pedestal. El contexto cambió los atributos <b>interpretados</b>.</p>
      <ul>
        <li><b>Inherentes</b> (observables, físicos): peso, dureza, flexibilidad, transparencia, color, superficie, cómo recibe un corte o una soldadura.</li>
        <li><b>Interpretados</b> (determinados por el contexto): con qué se asocia el material, su historia, su costo, lo que significa en una cultura o para un espectador. El acero puede leerse como industria, el oro como riqueza, la cobija de un niño como consuelo.</li>
      </ul>
      ${q("Selecting one component to investigate can lead to questions about other components. For example, selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?", 'CED')}`,
    cam: { target: [ST.attr, 1.8, 0], az: -8, el: 12, dist: 38 }, lit: 'beam', look: {}, scene: 'attr',
    fig: "La misma viga, leída de dos maneras",
  },
  {
    kicker: '3.12', title: "Sin relación, con relación, sintetizados", sub: "cómo se juntan materiales, procesos e ideas",
    body: `
      <p class="lede">La meta de ambas secciones del portafolio es la <b>síntesis</b>: una obra donde el material, el proceso y la idea son una sola decisión.</p>
      ${q("Materials, processes, and ideas used to make a work of art or design may be visually unrelated or disconnected within a work. They may be related or connected; or they may be synthesized. Synthesis of materials, processes, and ideas of works of art and design is demonstrated by visual evidence of integration or coalescence of these components.", 'CED')}
      <p>En la figura, los tres componentes empiezan separados sobre una base: un material (el cubo), un proceso (el poste azul), una idea (la esfera roja). Sin relación, solo están uno al lado del otro. Con relación, unas líneas los conectan. Sintetizados, se funden en una sola forma, donde ninguno puede quitarse sin cambiar a los demás.</p>
      <p>La terminología de la rúbrica define la síntesis como “the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.” En la rúbrica de las Selected Works, el criterio C dice:</p>
      <table class="data"><tr><th>puntos</th><th>relaciones visuales entre materiales, procesos e ideas</th></tr>${M.RUBRIC_C.map((t, i) => `<tr><td>${i + 1}</td><td>${t}</td></tr>`).join('')}</table>
      <p>Un ejemplo hipotético: una obra sobre la sequía hecha de barro que se deja sin quemar y se deja agrietar al secarse. El material (barro crudo), el proceso (secar sin quemar) y la idea (la sequía) son una sola cosa. La misma idea tallada en espuma y pintada de café solo tiene relación.</p>`,
    cam: { target: [ST.synth, 1.4, 0], az: -10, el: 14, dist: 30 }, lit: 'links', look: {}, scene: 'synth',
    fig: "Tres componentes, una forma",
  },
  {
    kicker: '3.13', title: "Nombrar materiales y procesos", sub: "palabras específicas, dentro de los límites de caracteres; resumen",
    body: `
      <p class="lede">The written fields are scored with the images, so the words have to match what the work shows.</p>
      <p>The CED: “When identifying materials, processes, and ideas of a work of art or design in writing, it is important to:”</p>
      <ul><li>“Begin by carefully and methodically observing the work of art or design”</li><li>“Consider which components are used, as well as why and how they are used”</li><li>“Use clear, concise words to provide essential information about materials, processes, and ideas”</li></ul>
      <table class="data"><tr><th>field (characters, with spaces)</th><th>Selected Works</th><th>Sustained Investigation</th></tr>
        <tr><td>Materials</td><td>${M.SW.materials}</td><td>${M.SI.materials}</td></tr><tr><td>Processes</td><td>${M.SW.processes}</td><td>${M.SI.processes}</td></tr>
        <tr><td>Digital Tools</td><td>${M.SW.digital}</td><td>${M.SI.digital}</td></tr><tr><td>Ideas visually evident</td><td>${M.SW.ideas}</td><td>(in the two prompts)</td></tr></table>
      <ul>
        <li><b>Specific beats general</b>: “reclaimed cedar fence boards, steel wire” says more than “wood”; “coil-built, scored and slipped, pit-fired” says more than “ceramics”.</li>
        <li><b>Name the family and the step</b>: modeled, carved, cast (and in what mold), constructed (with what joint), fired (how).</li>
      </ul>
      <p>The chapter in one line each: modeling <b>adds</b>, carving <b>removes</b>, casting <b>replaces</b>, construction <b>joins</b>. Armatures hold mass up; clay shrinks (${pc(M.SHRINK)} is a typical total); fiber hangs; found objects bring their history; digital tools go in their own field. Choose for inherent and interpreted attributes, and aim for a work where material, process and idea are synthesized.</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 26, dist: 98 }, lit: 'form', look: {}, scene: 'four',
    fig: "Agrega, quita, reemplaza, une",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const J = k => M.JOINTS.find(j => j.key === k);
const jf = k => () => [["se sostiene por", J(k).holds], ["se desarma", J(k).apart === null ? "depende de la fijación" : J(k).apart ? 'yes' : 'no']];
export const PLATES = {
  addbase: { text: "Un soporte de modelado: una plataforma giratoria, para trabajar la forma por todos sus lados.", facts: () => [['process', fam('add').name]] },
  lumps: { text: "Modelado, un proceso aditivo: material blando presionado y trabajado a mano.", facts: s => [["trozos agregados", `${M.addCount(M.U(s, 'add'))} of ${M.ADD.n}`], ["se puede revisar", "sí: agregar, quitar, remodelar"]] },
  carvebase: { text: "La mesa de tallado.", facts: () => [['process', fam('carve').name]] },
  form: { text: "La forma: lo que el escultor conserva. Estuvo dentro del bloque desde siempre.", facts: () => [['kept', `${M.KEPT} de ${M.BLOCK_N} cubos`]] },
  block: { text: "El bloque, antes de tallar: lo máximo que la forma puede llegar a ser.", facts: () => [['cubes', `${M.BLOCK_N} (${M.CARVE.nx} × ${M.CARVE.ny} × ${M.CARVE.nz})`]] },
  chips: { text: "Sustractivo: material quitado, de afuera hacia adentro. Un corte no se puede deshacer.", facts: s => [['removed', `${M.carvedNow(M.U(s, 'carve'))} of ${M.REMOVED}`], ["parte del bloque", pc(M.REMOVED_SHARE)]] },
  castbase: { text: "La mesa de vaciado.", facts: () => [['process', fam('cast').name]] },
  positive: { text: "El positivo: la forma original, aquí modelada en barro. El molde se hace a su alrededor.", facts: () => [["también llamado", "el original, el patrón"]] },
  mold: { text: "El molde, el negativo: un hueco con la forma del positivo, en dos mitades para que pueda abrirse.", facts: () => [["materiales del molde", "yeso, hule de silicón, alginato"]] },
  cast: { text: "La copia vaciada: el positivo otra vez, en un material nuevo.", facts: s => [['now', M.castStep(M.U(s, 'cast'))], ["materiales de vaciado", "yeso, resina, concreto, cera, barbotina, metales"]] },
  jointbase: { text: "Seis uniones en una mesa; el rojo marca lo que une.", facts: () => [['joints', M.JOINTS.map(j => j.name.toLowerCase()).join(', ')]] },
  slot: { text: "Unión de ranura: dos cortes se entrelazan, sin pegamento.", facts: jf('slot') },
  tab: { text: "Unión de lengüeta: una lengua pasa por una ranura y se dobla plana.", facts: jf('tab') },
  lap: { text: "Unión de traslape: dos piezas se superponen y la superposición se fija.", facts: jf('lap') },
  pin: { text: "Unión de clavija: una espiga, remache o perno atraviesa ambas piezas; puede dejar que giren.", facts: jf('pin') },
  glue: { text: "Unión con pegamento: una capa adhesiva une las caras.", facts: jf('glue') },
  weld: { text: "Soldadura: el metal se funde en la costura y las piezas se fusionan.", facts: jf('weld') },
  armbase: { text: "La base a la que se fija la armadura.", facts: () => [['often', "triplay con un tubo o poste"]] },
  armature: { text: "La armadura: un esqueleto de alambre que sostiene el barro donde se extiende.", facts: s => [['now', M.armStep(M.U(s, 'armature'))], ['materials', "alambre para armaduras, varilla, madera, papel aluminio, malla de gallinero"]] },
  clay: { text: "El barro, dibujado transparente para que se vea el alambre. Su masa es lo que carga la armadura.", facts: () => [['lumps', `${M.ARM.lumps}`]] },
  bat: { text: "Un torno de modelar: se gira a mano para trabajar toda la olla alrededor.", facts: () => [['not', "un torno de alfarero; no torneará"]] },
  coils: { text: "Rollos: cuerdas de barro apiladas, rayadas, con barbotina y unidas.", facts: s => [['coils', `${M.coilCount(M.U(s, 'coil'))} of ${M.COIL.n}`]] },
  wall: { text: "Los rollos alisados en una sola pared, por dentro y por fuera.", facts: () => [['methods', M.HAND.map(h => h.name.toLowerCase()).join(', ')]] },
  shelf: { text: "El estante del horno.", facts: () => [['firings', "bizcocho, luego esmalte"]] },
  pot: { text: "Una olla en cuatro etapas. Cada longitud se encoge; el total aquí es un valor típico, no una regla.", facts: s => { const st = M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))]; return [['stage', st.name], ['', st.what], ['made', `${M.POT.h} in`], ['fired', `${f1(M.POT_FIRED)} in (${pc(M.SHRINK)} menos)`]]; } },
  ghost: { text: "El contorno de la olla al hacerla, para comparar.", facts: () => [["volumen después de la quema", `${pc(M.VOL)} del original`]] },
  kiln: { text: "El horno, para las quemas de bizcocho y de esmalte.", facts: () => [['bisque', "dura, porosa"], ['glaze', "capa vítrea, tamaño final"]] },
  loom: { text: "Un telar de marco: mantiene tensa la urdimbre mientras se teje la trama.", facts: () => [["hilos de urdimbre", `${M.WEAVE.warp}`]] },
  warp: { text: "La urdimbre: hilos tensados a lo largo en el telar.", facts: () => [['threads', `${M.WEAVE.warp}`]] },
  weft: { text: "La trama: cruza la urdimbre, por encima de uno y por debajo del siguiente, alternando cada fila.", facts: s => [['rows', `${M.rowsNow(M.U(s, 'fiber'))} of ${M.WEAVE.rows}`]] },
  foundfloor: { text: "El piso del taller, donde se juntaron los objetos.", facts: () => [['objects', `${M.FOUND.length}`]] },
  foundplinth: { text: "El pedestal sobre el que se construye el ensamblaje.", facts: () => [['', "una base aparta un objeto para mirarlo"]] },
  objects: { text: "Objetos encontrados: cosas cotidianas, hechas para otros fines, elegidas por su forma y su historia.", facts: () => [['objects', M.FOUND.map(f => f.name.slice(2).toLowerCase()).join(', ')]] },
  binding: { text: "Alambre que ata las uniones: en un ensamblaje, cómo se unen las cosas es parte de lo que hiciste.", facts: () => [['joins', "alambre, pernos, pegamento, soldaduras"]] },
  bed: { text: "La cama de impresión: la primera capa se pega a ella.", facts: () => [["altura de capa", `${M.PRINT.layer} mm`]] },
  layers: { text: "Las capas impresas, cada una una rebanada delgada de la forma trazada por la boquilla.", facts: s => [['layer', `${M.printLayer(M.U(s, 'print'))} of ${M.LAYERS}`], ["cada rebanada dibujada", `${M.PER_DRAWN} layers`], ["a 0.1 mm", `${M.LAYERS_FINE} layers`]] },
  nozzle: { text: "La boquilla: deposita plástico fundido a lo largo de la trayectoria de cada capa.", facts: () => [['material', "filamento de plástico, p. ej. PLA"]] },
  attrfloor: { text: "El piso: un depósito de madera a la izquierda, una galería a la derecha.", facts: () => [['context', 'changes'], ["la viga", "no"]] },
  pile: { text: "Una pila de madera: aquí la viga se lee como material de construcción.", facts: () => [["se leen como", 'lumber']] },
  attrplinth: { text: "Un pedestal y una cédula: un contexto que le dice al espectador que mire.", facts: () => [["se leen como", "una escultura"]] },
  beam: { text: "Una viga. Sus atributos inherentes son los mismos en todas partes; sus atributos interpretados cambian con el contexto.", facts: s => [['inherent', M.INHERENT.join(', ')], ['now', M.attrPlace(M.U(s, 'attr'))]] },
  synthbase: { text: "Una obra, con sus tres componentes.", facts: () => [['components', "materiales, procesos, ideas"]] },
  material: { text: "Material: “physical substances that artists and designers use”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  process: { text: "Proceso: “physical and conceptual activities … involved with making”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  idea: { text: "Idea: “concepts used to make works of art and design”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  links: { text: "Relaciones visibles entre los componentes; la síntesis los integra en un solo resultado.", facts: s => { const k = M.synStage(M.U(s, 'synth')); return [['now', M.SYN[k].name], ['CED', M.SYN[k].text]]; } },
};
