// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course and
// Exam Description, effective Fall 2026), with the spaces its text extraction lost put back.
import * as M from './model.js';
import { ST } from './world.js';

const { pc } = M;
const n0 = n => n.toLocaleString('en-US');
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const EL = M.ELEMENTS, PR = M.PRINCIPLES, F = M.FRAME, SP = M.SPACE, LY = M.LAYER, TX = M.TEX;
const SPACE_MAX = M.voidShare(SP.wMax), RING = M.frameSection(0), BARS = M.frameSection(F.s / 2);
const elTable = `<table class="data"><tr><th></th><th>elemento</th><th>en la figura</th></tr>${[
  "una esfera sobre un pedestal", "un alambre dibujado en el espacio", "un cuadrado plano tendido", "una lámina delgada de pie", "cuatro tablas apiladas",
  "un cubo", "un marco abierto alrededor de espacio vacío", "un bloque oscuro y pesado", "un anillo alrededor de su hueco", "crestas que se podrían sentir",
  "un cubo azul", "cuatro pasos, de claro a oscuro", "una lámina que oculta una esfera", "una lámina transparente que la deja ver", "un aspa que gira",
].map((d, i) => `<tr><td>${i + 1}</td><td>${EL[i]}</td><td>${d}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Elementos del diseño 3D", sub: "punto, línea, plano, forma, volumen, masa y espacio",
    body: `
      <p class="lede">A drawing sits on a flat surface and is seen from one place. A sculpture stands in the same room as you: it has a back, it takes up space, and you have to move to see all of it.</p>
      <p>The CED names the parts of the visual language you are scored on in the 3-D portfolio:</p>
      ${q(`Habilidades 3D: la aplicación de elementos y principios tridimensionales—${M.CED_3D}`, 'CED')}
      <p>Before the semicolon are the <b>elements</b> (${EL.length} of them), the raw parts a work is made of. After it are the <b>principles</b> (${PR.length}), the ways those parts are arranged; they are Chapter 2. Set the list beside the 2-D portfolio's and three elements are new: <b>${M.ADDED.join('</b>, <b>')}</b>. They are what 3-D adds: a form holds space, has weight, and has space around and through it.</p>
      <ul>
        <li><b>In the round</b>: a freestanding work, finished on every side, meant to be walked around.</li>
        <li><b>Relief</b>: forms raised from a background plane, seen from the front. In <b>high relief</b> they stand far out (half a cylinder, half a ball); in <b>low relief</b> (bas-relief) they barely rise.</li>
      </ul>
      <p>In the figure, a viewer (blue) walks all the way round a form in the round, and it changes at every step: the red ring is a hole from the side and a thin edge from the front. The second viewer can only pace in front of the relief. One photograph cannot show a form in the round, which is why the Selected Works asks for two views of each work.</p>`,
    cam: { target: [ST.round - 0.6, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'inround', look: {}, scene: 'round',
    fig: "En bulto redondo y en relieve",
  },
  {
    kicker: '1.1', title: "Punto y línea", sub: "líneas reales, implícitas y de contorno; un dibujo de alambre en el espacio",
    body: `
      <p class="lede">Un <b>punto</b> es una posición: donde una línea empieza, termina, gira o se encuentra con otra. Una <b>línea</b> es un punto que se movió, y en 3D es algo real: un alambre, una varilla, un borde, un hilo.</p>
      <ul>
        <li><b>Línea real</b>: una línea física, como un alambre doblado, un palo, un cordel o una varilla soldada. Tiene longitud y casi nada de grosor, así que marca el espacio sin llenarlo.</li>
        <li><b>Línea implícita</b>: una línea que pone el ojo del espectador al unir cosas separadas que están alineadas (una hilera de cuentas, una mirada, un gesto que señala).</li>
        <li><b>Línea de contorno</b>: el borde donde una forma se aleja de ti. Se mueve cuando caminas, porque el borde que ves es una parte distinta de la superficie desde cada lado.</li>
      </ul>
      <p>En la figura, un alambre rojo se dibuja en el espacio y se vuelve a recoger; puntos rojos marcan sus dos extremos. Al frente, ${M.LINE.beads} cuentas azules sobre clavijas nunca se tocan, pero se leen como una sola línea ascendente: eso es línea implícita.</p>
      <p>Alexander Calder hizo figuras de alambre en los 1920s y 1930s que se describían como dibujos en el espacio; en 1931 Marcel Duchamp llamó <i>mobile</i> a sus obras en movimiento. En tu propio trabajo, prueba a doblar un solo alambre hasta formar una figura sin cortarlo, y fotografíalo contra una pared lisa para que la línea se lea bien.</p>`,
    cam: { target: [ST.line, 2.4, 0], az: -10, el: 12, dist: 30 }, lit: 'wire', look: {}, scene: 'line',
    fig: "Una línea dibujada en el espacio",
  },
  {
    kicker: '1.2', title: "Figura y plano", sub: "una lámina plana doblada, plegada y ranurada",
    body: `
      <p class="lede">Una <b>figura</b> es un área plana con contorno: un cuadrado, una hoja, un recorte. Un <b>plano</b> es una superficie plana en el espacio, una figura hecha de algo (cartón, lámina metálica, triplay, papel) que tiene frente, reverso y bordes.</p>
      <p>Un solo plano tendido sigue siendo casi un dibujo. Se vuelve 3D cuando lo transformas:</p>
      <ul>
        <li><b>Dóblalo</b> en una curva y se sostiene solo y encierra espacio de un lado.</li>
        <li><b>Pliégalo</b> por una marca y las dos mitades se encuentran en ángulo; cada pliegue agrega un borde que se lee como una línea.</li>
        <li><b>Ranura</b> dos planos (corta cada uno hasta la mitad, desde lados opuestos) y se deslizan uno en otro formando una cruz que se sostiene sin pegamento.</li>
      </ul>
      <p>En la figura, una lámina curva está a la izquierda; en medio, una hoja roja se pliega a ${M.FOLD.max}° por su marca y vuelve a aplanarse; a la derecha, el plano azul cae sobre el blanco, ranura contra ranura. Un estudio de planos (papel plegado, cartulina ranurada) es una forma rápida y barata de probar una forma antes de construirla en grande.</p>`,
    cam: { target: [ST.plane, 1.8, 0], az: -20, el: 18, dist: 34 }, lit: 'fold', look: {}, scene: 'plane',
    fig: "Un plano doblado, plegado y ranurado",
  },
  {
    kicker: '1.3', title: "Forma y volumen", sub: "forma cerrada y abierta, geométrica y orgánica",
    body: `
      <p class="lede">Una <b>forma</b> es algo tridimensional con altura, ancho y profundidad. El <b>volumen</b> es la cantidad de espacio que una forma ocupa o encierra.</p>
      <ul>
        <li><b>Forma cerrada</b>: una superficie exterior continua; el ojo no puede ver dentro ni a través de ella (un cubo, una piedra).</li>
        <li><b>Forma abierta</b>: el espacio entra y pasa a través de ella; está hecha de bordes, varillas o huecos (un marco, una jaula, un dibujo de alambre).</li>
        <li><b>Forma geométrica</b>: medida y regular: cubos, cilindros, conos, esferas.</li>
        <li><b>Forma orgánica</b>: irregular y fluida, como las cosas que crecieron: guijarros, huesos, conchas.</li>
      </ul>
      <p>En la figura, tres obras giran sobre sus pedestales: un cubo geométrico cerrado, una forma orgánica cerrada y una forma abierta de doce aristas. Las tres caben en la misma caja imaginaria. Un espacio rojo llena la abierta: un cubo de ${M.FORM.side} cm encierra ${M.FORM.side} × ${M.FORM.side} × ${M.FORM.side} = ${n0(M.FORM_VOL)} cm³, sea sólido o solo sus aristas. El volumen es el espacio definido; cuánto de él es material es la masa, en la página siguiente.</p>`,
    cam: { target: [ST.form, 2, 0], az: -8, el: 16, dist: 40 }, lit: 'volume', look: {}, scene: 'form',
    fig: "Cerrada, abierta y el volumen que encierra",
  },
  {
    kicker: '1.4', title: "Masa", sub: "volumen, densidad y peso percibido",
    body: `
      <p class="lede">La <b>masa</b> es cuánto material sólido tiene una forma y qué tan pesada se ve: su volumen de materia. Dos obras pueden encerrar el mismo volumen y tener una masa muy distinta.</p>
      <p>En la figura, un bloque sólido (rojo) y un marco (azul) tienen el mismo exterior: ${F.s} cm por lado. Un corte entra desde el frente y regresa, mostrando lo que hay dentro a cada profundidad. El sólido es material de lado a lado. El marco son doce barras cuadradas de ${F.t} cm, ${n0(M.FRAME_VOL)} cm³ de material en total, apenas ${pc(M.FRAME_SHARE)} de los ${n0(M.FORM_VOL)} cm³ del sólido. Un corte por su cara muestra un anillo (${pc(RING)} del cuadrado); un corte por el centro muestra cuatro extremos de barra (${pc(BARS)}).</p>
      <ul>
        <li><b>El peso real</b> depende del material: el mismo bloque en espuma, madera o bronce.</li>
        <li><b>El peso percibido</b> es lo que lee el ojo: las formas oscuras, densas, cerradas y bajas parecen pesadas; las claras, abiertas, elevadas o perforadas parecen ligeras, sin importar lo que pesen.</li>
      </ul>
      <p>Cuando escribas sobre una obra, nombra la masa que buscabas: “un bloque denso y cerrado que se siente pesado” dice más que “un bloque”.</p>`,
    cam: { target: [ST.mass - 0.4, 2, 0], az: -24, el: 18, dist: 30 }, lit: 'solid', look: {}, scene: 'mass',
    fig: "El mismo volumen, distinta masa",
  },
  {
    kicker: '1.5', title: "Espacio ocupado y desocupado", sub: "espacio positivo y negativo, vacíos y aberturas",
    body: `
      <p class="lede">Una obra 3D tiene dos clases de espacio. El <b>espacio ocupado</b> (espacio positivo) es donde está el material. El <b>espacio desocupado</b> (espacio negativo) es el espacio alrededor, entre y a través de ella, y también es parte de la obra.</p>
      <ul>
        <li>Un <b>vacío</b> es una abertura que atraviesa una forma: el ojo pasa por ella y ve lo que hay detrás.</li>
        <li>Los espacios <b>entre</b> las partes (dos formas casi en contacto) y <b>alrededor</b> de una obra (su silueta contra el cuarto) los da forma el artista tanto como las partes sólidas.</li>
      </ul>
      <p>En la figura, un bloque de ${SP.side} cm abre un vacío cuadrado que crece hasta ${SP.wMax} cm de ancho y se cierra otra vez. En su punto más ancho, la abertura es de ${SP.wMax} × ${SP.wMax} = ${SP.wMax * SP.wMax} cm² del frente de ${SP.side} × ${SP.side} = ${SP.side * SP.side} cm²: ${pc(SPACE_MAX)} del frente desocupado, ${pc(1 - SPACE_MAX)} ocupado.</p>
      <p>En 1931 Barbara Hepworth perforó un hueco en una talla pequeña (<i>Pierced Form</i>); la forma perforada se volvió central en su obra y, después, en la de Henry Moore. Pruébalo con un bloque de yeso o de espuma: corta una abertura y luego fotografía la obra desde el ángulo en que el vacío se alinee con tu ojo.</p>`,
    cam: { target: [ST.space, 2.6, 0], az: -16, el: 10, dist: 26 }, lit: 'unoccupied', look: {}, scene: 'space',
    fig: "Un vacío a través de una masa",
  },
  {
    kicker: '1.6', title: "Capa", sub: "secciones apiladas, partes superpuestas",
    body: `
      <p class="lede">Una <b>capa</b> es un nivel de una obra construida por niveles: una rebanada de cartón en una pila, una hilada de ladrillos, una lámina puesta sobre otra.</p>
      <ul>
        <li><b>Secciones apiladas</b>: recorta el contorno de cada rebanada en un material plano y apílalas; los bordes de las rebanadas suben por la forma como las curvas de nivel de un mapa.</li>
        <li><b>Capas superpuestas</b>: planos o láminas colocados uno delante de otro, de modo que el espectador mira a través o más allá de uno hacia el siguiente.</li>
        <li>La impresión 3D construye una forma del mismo modo, una capa delgada a la vez.</li>
      </ul>
      <p>En la figura, ${LY.n} tablas de ${LY.th} mm de grosor caen una por una (rojas mientras caen) formando un domo de ${LY.n} × ${LY.th} = ${M.LAYER_H} mm de alto. Sus radios se reducen de ${M.LAYER_R[0]} cm a ${M.LAYER_R[LY.n - 1]} cm, y los bordes escalonados muestran cómo se hizo la forma: las capas son a la vez la estructura y el aspecto.</p>`,
    cam: { target: [ST.layer, 2, 0], az: -10, el: 18, dist: 26 }, lit: 'layers', look: {}, scene: 'layer',
    fig: "Capas apiladas que forman una figura",
  },
  {
    kicker: '1.7', title: "Textura", sub: "real e implícita",
    body: `
      <p class="lede">La <b>textura</b> es la cualidad de una superficie: rugosa, lisa, con crestas, suave, pulida.</p>
      <ul>
        <li>La <b>textura real</b> está físicamente ahí: podrías sentirla con la yema del dedo (surcos tallados, barro rastrillado, fibra tejida, óxido).</li>
        <li>La <b>textura implícita</b> solo se ve: una superficie lisa pintada, impresa o esmaltada para que parezca texturizada.</li>
      </ul>
      <p>En la figura, un estilete (rojo) recorre dos superficies del mismo ancho, ${TX.ridges} crestas en ${M.TEX_W} mm. A la izquierda, crestas reales de ${TX.r} mm lo levantan ${TX.r} mm y lo dejan caer; el trazo de arriba (dibujado ${TX.trace}× más alto) registra cada bulto. A la derecha las mismas crestas están solo pintadas y el trazo es plano: el ojo lee una textura que el dedo no encuentra.</p>
      <p>En 3D la textura también cambia con la luz: la textura real proyecta sombras diminutas, así que fotografía las obras texturizadas con luz lateral, no de frente.</p>`,
    cam: { target: [ST.texture, 2, 0], az: -8, el: 24, dist: 28 }, lit: 'actual', look: {}, scene: 'texture',
    fig: "Textura sentida y textura vista",
  },
  {
    kicker: '1.8', title: "Color y valor", sub: "color local, y valor cuando una forma gira hacia la luz",
    body: `
      <p class="lede">El <b>color</b> es el matiz (rojo, azul), con su intensidad. El <b>valor</b> es qué tan claro u oscuro es. En una forma 3D, el valor no solo se pinta: lo produce la luz.</p>
      <ul>
        <li><b>Color local</b>: el color del material o de la pintura misma, barro rojo, yeso blanco, cobre verde.</li>
        <li>Una cara vuelta hacia la luz es clara; una cara vuelta en sentido contrario es oscura. Al girar una forma, cada cara recorre toda su gama de valores mientras su color local sigue igual.</li>
      </ul>
      <p>En la figura, un cubo blanco y uno rojo dan una vuelta bajo una luz fija (flecha azul). La cara A empieza mirándote, a ${M.faceOff(0)}° de la luz, en ${pc(M.faceValue(0))} de su valor más claro; vuelta de frente a la luz está en su valor más claro, y vuelta en sentido contrario, en el más oscuro. El cubo rojo es rojo todo el tiempo: un solo color local, muchos valores. La escala de valor al fondo va de claro a oscuro en cuatro pasos.</p>
      <p>Así que las decisiones de color en 3D incluyen el color propio del material, cualquier superficie que agregues (pintura, esmalte, pátina) y dónde caerá la luz cuando la obra se exhiba y se fotografíe.</p>`,
    cam: { target: [ST.value, 1.8, 1], az: -6, el: 14, dist: 32 }, lit: 'redCube', look: {}, scene: 'value',
    fig: "Un color local, muchos valores",
  },
  {
    kicker: '1.9', title: "Opacidad y transparencia", sub: "lo que una superficie oculta y lo que muestra",
    body: `
      <p class="lede">La <b>opacidad</b> es cuánto bloquea un material la luz y la vista. Un material <b>opaco</b> (madera, barro, metal) oculta lo que está detrás; uno <b>translúcido</b> (acrílico esmerilado, papel de china, tela delgada) deja pasar la luz pero difumina lo que hay detrás; uno <b>transparente</b> (vidrio claro, acrílico claro, agua) deja ver directamente a través.</p>
      <p>En la figura, las paredes de una caja pasan de totalmente opacas a ${pc(M.OPA.lo)} opacas y regresan. Una forma roja dentro queda oculta, luego se vislumbra y luego se ve con claridad. Nada cambia en la forma: solo lo que revela la superficie que la rodea.</p>
      <ul>
        <li>Las capas transparentes y translúcidas dejan que el espectador vea varias profundidades a la vez, y dejan pasar la luz y colorear el espacio.</li>
        <li>Una piel opaca puede guardar un secreto en el interior, y una sola abertura en ella (un vacío, una ventana) decide qué se ve.</li>
      </ul>
      <p>Cuando fotografíes obra translúcida, ilumínala por detrás o de lado para que se vea la luz que la atraviesa.</p>`,
    cam: { target: [ST.opacity, 2, 0], az: -14, el: 14, dist: 26 }, lit: 'walls', look: {}, scene: 'opacity',
    fig: "De opaco a transparente",
  },
  {
    kicker: '1.10', title: "Tiempo", sub: "obra cinética, efímera y performática; el recorrido del espectador",
    body: `
      <p class="lede">El <b>tiempo</b> es el elemento que el trabajo 3D usa de forma más natural, porque el espectador se encuentra con él a lo largo del tiempo.</p>
      <ul>
        <li>La obra <b>cinética</b> se mueve: por el aire, el agua, un motor o un toque. En la figura, un aspa roja da una vuelta cada ${M.TIME.vane} s.</li>
        <li>La obra <b>efímera</b> está hecha para cambiar o desaparecer: hielo, arena, hojas, comida, una línea de gis bajo la lluvia. En la figura, un bloque de hielo se derrite hasta que solo queda ${pc(1 - M.TIME.melt)}. Andy Goldsworthy hace obras al aire libre con hielo, hojas y piedra que se derriten, se las lleva el viento o se descomponen; muchas sobreviven solo como sus fotografías.</li>
        <li>La <b>performance y la instalación</b> se despliegan mientras el espectador está presente, y el recorrido del espectador por ellas es parte de la obra.</li>
        <li>Incluso una obra quieta toma tiempo para verse: el recorrido alrededor de una obra de bulto redondo (la apertura) es una secuencia de vistas.</li>
      </ul>
      <p>El CED acepta fotogramas de video o cine para el trabajo 3D. Para una obra que se mueve o se derrite, elige las imágenes que muestren el cambio: un antes y un después, o la obra en dos puntos de su movimiento.</p>`,
    cam: { target: [ST.time - 0.4, 2.6, 0], az: -8, el: 12, dist: 34 }, lit: 'vane', look: {}, scene: 'time',
    fig: "Una obra que se mueve, una obra que se derrite",
  },
  {
    kicker: '1.11', title: "Los quince elementos y dónde se califican", sub: "evidencia visual de habilidades 3D",
    body: `
      <p class="lede">The ${EL.length} elements the CED lists, each as a small work. In the figure each in turn steps up on a red plinth.</p>
      ${elTable}
      <p>The elements are not a checklist to tick in one work: they are the vocabulary for describing and making decisions. They are scored as visual evidence of 3-D skills, in row D of the Sustained Investigation and criterion B of the Selected Works:</p>
      ${q("Visual evidence of rudimentary and moderate 2-D/3-D/Drawing skills. · Visual evidence of moderate and good 2-D/3-D/Drawing skills. · Visual evidence of good and advanced 2-D/3-D/Drawing skills.", "Sustained Investigation, fila D, puntos 1 · 2 · 3")}
      <p>The CED lists what making skilled work includes: selecting specific skills to develop, developing them through practice, experimentation and revision, and identifying them in a work with visual evidence from the work. In practice: name the element you are working on (“the void”, “the layers”), make it visible, and show it in your images.</p>`,
    cam: { target: [ST.sampler, 0.6, 0.4], az: -4, el: 38, dist: 46 }, lit: 'elements', look: {}, scene: 'sampler',
    fig: "Los quince elementos",
  },
];

const deg = s => Math.round(M.faceAz(M.clk(s, 'value')));
export const PLATES = {
  gallery: { text: "El piso del cuarto: la obra lo comparte con el espectador.", facts: () => [['viewers', '2']] },
  relief: { text: "Un relieve: formas que sobresalen de un plano de fondo, hechas para verse de frente. El altorrelieve sobresale mucho; el bajorrelieve apenas se eleva.", facts: () => [["visto desde ", "el frente"], ['back', "unido al plano"]] },
  inround: { text: "Una forma de bulto redondo: exenta y terminada por todos sus lados. De lado el anillo es un hueco; de frente, un borde delgado.", facts: s => [["espectador a ", `${Math.round(M.viewAz(M.U(s, 'round')))}°`]] },
  viewer: { text: "Los espectadores: uno camina alrededor de la obra de bulto redondo; el otro solo puede pasearse frente al relieve.", facts: s => [['walk', `${Math.round(M.viewAz(M.U(s, 'round')))}° de 360°`], ["una vuelta", `${M.RUN.round} s`]] },
  wire: { text: "Una línea real: un alambre con longitud y casi sin grosor, que marca el espacio sin llenarlo.", facts: s => { const l = M.lineU(M.U(s, 'line')); return [['drawn', pc(l.head - l.tail)]]; } },
  points: { text: "Puntos: donde empieza la línea y donde está ahora su punta.", facts: () => [['points', '2']] },
  beads: { text: "Una línea implícita: cuentas separadas que se alinean, unidas por el ojo.", facts: () => [['beads', `${M.LINE.beads}`], ['touching', 'none']] },
  bent: { text: "Un plano doblado: curvo, se sostiene solo y encierra espacio en su lado interior.", facts: () => [['joins', 'none']] },
  fold: { text: "Un plano plegado: una marca, dos mitades que se encuentran en ángulo. La marca se lee como una línea.", facts: s => [['fold', `${Math.round(M.foldDeg(M.U(s, 'plane')))}°`], ['most', `${M.FOLD.max}°`]] },
  slot: { text: "Planos ranurados: cada uno cortado hasta la mitad desde bordes opuestos, para que se deslicen formando una cruz sin pegamento.", facts: s => [['engaged', pc(M.slotU(M.U(s, 'plane')))]] },
  closed: { text: "Formas cerradas: una superficie exterior continua. El cubo es geométrico; la forma parecida a un guijarro es orgánica.", facts: () => [['size', `${M.FORM.side} cm`]] },
  frame: { text: "Una forma abierta: doce aristas y ninguna cara; el espacio la atraviesa.", facts: () => [['edges', '12']] },
  volume: { text: "Volumen: el espacio que encierra la forma abierta, igual al del cubo sólido.", facts: s => [['filled', `${n0(Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))))} cm³`], ['whole', `${n0(M.FORM_VOL)} cm³`]] },
  section: { text: "El corte: entra desde la cara frontal y muestra lo que hay dentro de cada bloque a esa profundidad.", facts: s => { const z = M.cutZ(M.clk(s, 'mass')); return [['depth', `${Math.round(z)} cm`], ['solid', "100% material"], ['frame', pc(M.frameSection(z))]]; } },
  solid: { text: "Un bloque sólido: material de lado a lado. Toda masa.", facts: () => [['material', `${n0(M.FORM_VOL)} cm³`]] },
  lattice: { text: "Un marco de barras cuadradas: el mismo tamaño exterior, una décima parte de la masa.", facts: () => [['bars', `12, de ${F.t} cm de lado`], ['material', `${n0(M.FRAME_VOL)} cm³`], ["del sólido", pc(M.FRAME_SHARE)]] },
  occupied: { text: "Espacio ocupado: donde está el material del bloque.", facts: s => [['occupied', pc(1 - M.voidShare(M.voidW(M.U(s, 'space'))))]] },
  unoccupied: { text: "Espacio desocupado: el vacío a través del bloque, parte de la forma aunque no haya nada ahí.", facts: s => { const w = M.voidW(M.U(s, 'space')); return [['opening', `${w.toFixed(1)} cm de lado`], ["del frente", pc(M.voidShare(w))]]; } },
  layers: { text: "Capas: tablas cortadas en círculos cada vez menores y apiladas; sus bordes escalonados muestran cómo se hizo la forma.", facts: s => { const k = M.layersDown(M.U(s, 'layer')); return [['placed', `${k} of ${LY.n}`], ['height', `${k * LY.th} mm`]]; } },
  stylus: { text: "El estilete, como la yema de un dedo: sube solo donde la superficie realmente sube. El trazo de arriba registra su altura.", facts: s => { const x = M.stylusX(M.clk(s, 'texture')); return [['along', `${Math.round(x)} mm`], ['height', `${M.texH(x).toFixed(1)} mm`]]; } },
  actual: { text: "Textura real: crestas verdaderas que podrías sentir.", facts: () => [['ridges', `${TX.ridges}`], ['each', `${TX.r} mm de alto`]] },
  implied: { text: "Textura implícita: las mismas crestas solo pintadas. La superficie es lisa.", facts: () => [['height', "0 mm"]] },
  scale: { text: "Una escala de valor: de claro a oscuro en cuatro pasos.", facts: () => [['steps', '4']] },
  whiteCube: { text: "Un cubo blanco: sin matiz, así que solo cambia el valor al girar.", facts: s => [['turned', `${deg(s)}°`], ["cara A", pc(M.faceValue(deg(s)))]] },
  redCube: { text: "Un cubo rojo: su color local es rojo en todas las caras; el valor de cada cara cambia al acercarse y alejarse de la luz.", facts: s => [['turned', `${deg(s)}°`], ["cara A respecto a la luz", `${M.faceOff(deg(s))}°`], ["valor de la cara A", pc(M.faceValue(deg(s)))]] },
  light: { text: "La luz: fija, desde el frente a la izquierda. Cada cara se ilumina según qué tan de frente la mira.", facts: () => [['moves', 'never']] },
  inner: { text: "La forma interior: nunca cambia. Solo cambian las paredes que la rodean.", facts: () => [['parts', "un tambor y una esfera"]] },
  walls: { text: "Las paredes: un solo material cuya opacidad cambia, de opaco a translúcido y casi transparente.", facts: s => { const o = M.wallOpacity(M.clk(s, 'opacity')); return [['opacity', pc(o)], ['', M.opaWord(o)]]; } },
  vane: { text: "Una obra cinética: un aspa sobre un pivote, girando.", facts: () => [["una vuelta", `${M.TIME.vane} s`]] },
  ice: { text: "Una obra efímera: un bloque de hielo que se derrite en su charola.", facts: s => [['left', pc(M.iceLeft(M.U(s, 'time')))]] },
  elements: { text: 'The fifteen elements, in the CED’s order, each as a small work.', facts: s => [['now', `${M.sampleAt(s) + 1}. ${EL[M.sampleAt(s)]}`]] },
};
