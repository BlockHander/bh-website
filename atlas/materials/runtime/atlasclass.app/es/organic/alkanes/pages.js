// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const B = M.BUTANE, me = M.share(M.AVAL.Me), tb = M.share(M.AVAL.tBu);
const kj = kcal => (kcal * M.KCAL).toFixed(1);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Alcanos y cicloalcanos", sub: "cadenas, anillos y sillas",
    body: `
      <p class="lede">Los alcanos son carbono e hidrógeno unidos solo por enlaces sencillos. No reaccionan con casi nada, y por eso son el armazón del que cuelga cada grupo funcional. Sin embargo, sus formas deciden muchísimo.</p>
      <p>Los enlaces sencillos giran, así que una cadena nunca está quieta; un anillo de seis carbonos se pliega en una <b>silla</b> y pasa de una silla a otra unas cien mil veces por segundo a temperatura ambiente. La figura voltea una: cada enlace rojo (axial) se vuelve ecuatorial, y cada uno azul, axial.</p>
      <p>Este capítulo trata de cómo nombrar los alcanos, las conformaciones de una cadena vista a lo largo de un enlace (proyecciones de Newman), la tensión de los anillos pequeños, la silla del ciclohexano y por qué los grupos grandes se colocan en posición ecuatorial.</p>`,
    cam: { target: [ST.chair, 0, 0], az: 20, el: 22, dist: 30 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "El ciclohexano pasando de una silla a otra",
  },
  {
    kicker: '3.1', title: "Nomenclatura de los alcanos", sub: "las reglas de la IUPAC, en cuatro pasos",
    body: `
      <p class="lede">Un nombre sistemático permite a cualquier químico dibujar la molécula. Para un alcano requiere cuatro pasos.</p>
      <ol>
        <li><b>Busca la cadena principal</b>: la cadena continua más larga de carbonos. Su longitud da la raíz: ${M.PREFIX.map((p, k) => `${p}- (${k + 1})`).join(', ')}, y luego -ano. Si dos cadenas empatan, toma la que tenga más ramificaciones.</li>
        <li><b>Numérala</b> desde el extremo que dé el número más bajo a la primera ramificación.</li>
        <li><b>Nombra las ramificaciones</b> (grupos alquilo: metilo, etilo, propilo …), cada una con el número de su carbono. Dos iguales: di-, tres: tri-.</li>
        <li><b>Ensambla</b>: las ramificaciones en orden alfabético (sin contar di- y tri-), con guiones entre números y letras y comas entre números.</li>
      </ol>
      <p>La molécula de la figura, ${M.NAMED.formula}: la cadena más larga tiene seis carbonos (hexano). Desde el extremo izquierdo, las ramificaciones están en 2 y 4; desde el derecho, en 3 y 5. Gana el conjunto más bajo: <b>${M.NAMED.name}</b>. Etilo antes que metilo, por orden alfabético.</p>
      <p>Algunos grupos ramificados comunes tienen nombre propio: isopropilo, (CH<sub>3</sub>)<sub>2</sub>CH–; <i>terc</i>-butilo, (CH<sub>3</sub>)<sub>3</sub>C–. Un anillo se nombra con ciclo-: ciclohexano, metilciclohexano.</p>`,
    cam: { target: [ST.name, 0.3, 0], az: 0, el: 10, dist: 34 }, lit: 'chain', look: {}, scene: 'name',
    fig: "4-Etil-2-metilhexano",
  },
  {
    kicker: '3.2', title: "Conformaciones", sub: "butano, visto a lo largo de un enlace",
    body: `
      <p class="lede">Girar alrededor de un enlace sencillo no produce un compuesto nuevo, pero cambia la energía. Las distintas formas son <b>conformaciones</b>.</p>
      <p>Una <b>proyección de Newman</b> mira directamente a lo largo de un enlace C–C. Los tres enlaces del carbono frontal se juntan en el centro; el carbono de atrás es el círculo, con sus enlaces saliendo por detrás.</p>
      <p>En el etano, la conformación <b>escalonada</b> (los enlaces de atrás entre los de adelante) es ${M.ETHANE} kJ/mol más baja que la <b>eclipsada</b> (los enlaces de atrás detrás de los de adelante): el precio de eclipsar tres pares de enlaces, la tensión torsional.</p>
      <p>El butano, girado alrededor del C2–C3, tiene más que decir. φ es el ángulo entre los dos grupos metilo:</p>
      <table class="data">
        <tr><th>φ</th><th>conformación</th><th>energía (kJ/mol)</th></tr>
        <tr><td>180°</td><td>anti</td><td>${B.anti}</td></tr>
        <tr><td>60°, 300°</td><td>gauche: metilos a 60° uno del otro</td><td>${B.gauche}</td></tr>
        <tr><td>120°, 240°</td><td>eclipsada, CH<sub>3</sub> detrás de H</td><td>${B.eclH}</td></tr>
        <tr><td>0°</td><td>eclipsada, CH<sub>3</sub> detrás de CH<sub>3</sub></td><td>${B.eclMe}</td></tr>
      </table>
      <p>La penalización gauche es <b>tensión estérica</b>: dos metilos demasiado cerca. A 25 °C el butano es cerca de ${(100 * M.antiShare()).toFixed(0)}% anti y ${(100 * (1 - M.antiShare())).toFixed(0)}% gauche, a partir de ${tex.inline(String.raw`e^{-\Delta E/RT}`)} con dos formas gauche. Las barreras son lo bastante bajas como para que la rotación nunca se detenga.</p>`,
    cam: { target: [ST.newman, 0, 0], az: 8, el: 8, dist: 30 }, lit: 'now', look: {}, scene: 'newman',
    fig: "Butano a lo largo del C2–C3, y su energía",
  },
  {
    kicker: '3.3', title: "Tensión de anillo", sub: "por qué los anillos de tres y cuatro miembros están tensos",
    body: `
      <p class="lede">Un carbono sp³ quiere 109.5° entre sus enlaces. Un anillo plano de tres miembros obliga a 60°, y uno de cuatro miembros, a 90°.</p>
      <table class="data">
        <tr><th>anillo</th><th>ángulo del anillo plano</th><th>tensión (kJ/mol)</th></tr>
        ${M.RINGS.map(r => `<tr><td>${r.name}</td><td>${M.planarAngle(r.n)}°</td><td>${kj(r.kcal)}</td></tr>`).join('')}
      </table>
      <p>La tensión se mide quemando: cada CH<sub>2</sub> de un anillo tensionado libera más calor que un CH<sub>2</sub> de una cadena larga, y el exceso, sumado en todo el anillo, es su energía de tensión.</p>
      <p>Se suman tres fuentes:</p>
      <ul>
        <li><b>Tensión angular</b>, ángulos de enlace comprimidos desde 109.5°. Los enlaces del ciclopropano son enlaces curvos “en banana”.</li>
        <li><b>Tensión torsional</b>, enlaces C–H eclipsados en carbonos vecinos. El ciclopropano debe ser plano, así que todos están eclipsados; el ciclobutano y el ciclopentano se arrugan para aliviar parte de ella.</li>
        <li><b>Tensión estérica</b>, átomos forzados a estar demasiado cerca a través del anillo.</li>
      </ul>
      <p>El ciclohexano escapa de las tres al plegarse en una silla (3.4). Los anillos de seis miembros están por todas partes en la naturaleza, desde la glucosa hasta los esteroides, por esa razón.</p>`,
    cam: { target: [ST.rings, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'strain', look: {}, scene: 'rings',
    fig: "Tensión en anillos de tres a seis carbonos",
  },
  {
    kicker: '3.4', title: "La silla", sub: "axial y ecuatorial",
    body: `
      <p class="lede">El ciclohexano no es plano. Sus carbonos se alternan hacia arriba y hacia abajo en una <b>silla</b>, que mantiene cada ángulo cerca de 109.5° y cada enlace C–H escalonado: prácticamente sin tensión.</p>
      <p>Cada carbono tiene dos hidrógenos de dos tipos:</p>
      <ul>
        <li><b>Axial</b> (rojo): recto hacia arriba o hacia abajo, paralelo al eje del anillo, alternando arriba y abajo alrededor del anillo;</li>
        <li><b>Ecuatorial</b> (azul): apuntando hacia afuera, alrededor del borde del anillo, inclinado un poco hacia arriba o hacia abajo.</li>
      </ul>
      <p>El anillo se <b>voltea</b>: los carbonos de arriba bajan y los de abajo suben, pasando por formas de mayor energía (la semisilla y el bote torcido), sobre una barrera de cerca de ${M.FLIP.barrier} kJ/mol. A temperatura ambiente esto ocurre constantemente. Cada posición axial se vuelve ecuatorial y cada ecuatorial, axial, pero arriba sigue siendo arriba: un hidrógeno que apunta hacia arriba, axial, se convierte en un hidrógeno que apunta un poco hacia arriba, ecuatorial.</p>
      <p><b>Cómo dibujar una silla.</b> Dos líneas paralelas desplazadas como una silla de descanso, y luego la cabeza y el pie. Los enlaces axiales son verticales, alternados; cada enlace ecuatorial es paralelo a los enlaces del anillo que quedan a uno de distancia.</p>`,
    cam: { target: [ST.chair, 0, 0], az: 12, el: 18, dist: 28 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "Axial y ecuatorial, intercambiados por un volteo",
  },
  {
    kicker: '3.5', title: "Ciclohexanos sustituidos", sub: "los grupos grandes van en posición ecuatorial",
    body: `
      <p class="lede">Pon un grupo metilo en el ciclohexano y las dos sillas dejan de ser iguales. En axial, el metilo queda sobre los hidrógenos axiales de los carbonos 3 y 5, del mismo lado: dos <b>interacciones 1,3-diaxiales</b>.</p>
      <p>Cada una es el mismo estorbo que en un butano gauche, cerca de ${B.gauche} kJ/mol, así que la silla axial está cerca de ${M.DIAXIAL} × ${B.gauche} = ${(M.DIAXIAL * B.gauche).toFixed(1)} kJ/mol más alta. Medido: ${kj(M.AVAL.Me)} kJ/mol (${M.AVAL.Me} kcal/mol), el <b>valor A</b> del grupo metilo.</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{equatorial}]}{[\text{axial}]} = e^{\Delta G/RT} = e^{${kj(M.AVAL.Me)}/(0.008314 \times 298)} = ${me.K.toFixed(0)}`)}</div>
      <p>Así, ${(100 * me.eq).toFixed(0)}% del metilciclohexano tiene el metilo ecuatorial a 25 °C. Un grupo <i>terc</i>-butilo (valor A de cerca de ${M.AVAL.tBu} kcal/mol) está ecuatorial ${(100 * tb.eq).toFixed(2)}% del tiempo: bloquea el anillo.</p>
      <p><b>Dos sustituyentes.</b> <i>Cis</i> significa del mismo lado del anillo (ambos hacia arriba), <i>trans</i>, lados opuestos. Para cada isómero, dibuja ambas sillas y elige la que tenga en ecuatorial el grupo más grande, o más grupos. El <i>trans</i>-1,4-dimetilciclohexano puede tener ambos en ecuatorial; el isómero <i>cis</i> siempre tiene uno axial.</p>`,
    cam: { target: [ST.methyl, 0, 0], az: 16, el: 18, dist: 30 }, lit: 'diaxial', look: {}, scene: 'methyl',
    fig: "Metilciclohexano, ecuatorial y axial",
  },
];

export const PLATES = {
  alkane: { text: "Un alcano ramificado, C₉H₂₀. Todos los carbonos sp³; solo enlaces C–C y C–H.", facts: () => [['name', M.NAMED.name], ['formula', M.NAMED.formula]] },
  chain: { text: "La cadena continua más larga: seis carbonos, así que la cadena principal es hexano. Numerada desde el extremo más cercano a la primera ramificación.", facts: () => [['parent', 'hexane'], ['locants', "2 (metilo), 4 (etilo)"], ["al revés", "3, 5: más alto, así que es incorrecto"]] },
  subs: { text: "Las ramificaciones: un metilo en el C2 y un etilo en el C4, citados en orden alfabético en el nombre.", facts: () => [['methyl', 'C2'], ['ethyl', 'C4']] },
  front: { text: "El carbono frontal (C2) del butano: sus tres enlaces se juntan en el centro de la proyección. Su grupo metilo es azul.", facts: () => [['substituents', "CH₃, H, H"]] },
  back: { text: "El carbono de atrás (C3), oculto detrás del círculo; sus enlaces salen del borde del círculo. Gira y arrastra consigo el metilo rojo.", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['conformation', M.confName(p)]]; } },
  curve: { text: "Energía frente a φ: mínimos en anti (180°) y gauche (60°, 300°), máximos donde los enlaces se eclipsan.", facts: () => [['anti', `${B.anti}`], ['gauche', `${B.gauche} kJ/mol`], ["CH₃/H eclipsados", `${B.eclH} kJ/mol`], ["CH₃/CH₃ eclipsados", `${B.eclMe} kJ/mol`]] },
  now: { text: "La conformación actual sobre la curva.", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['E', `${M.butaneE(p).toFixed(1)} kJ/mol`]]; } },
  strain: { text: "Energía de tensión de cada anillo: el calor de combustión extra respecto de una cadena sin tensión con el mismo número de grupos CH₂.", facts: () => M.RINGS.map(r => [r.name, `${kj(r.kcal)} kJ/mol`]) },
  ...Object.fromEntries(M.RINGS.map(r => [r.key, { text: `${r.name[0].toUpperCase() + r.name.slice(1)}, (CH₂)${String.fromCharCode(0x2080 + r.n)}.`, facts: () => [["ángulo del anillo plano", `${M.planarAngle(r.n)}°`], ['strain', `${kj(r.kcal)} kJ/mol`]] }])),
  ring: { text: "Ciclohexano en silla: tres carbonos arriba y tres abajo, alternados. Todos los enlaces C–C escalonados.", facts: s => [['now', M.flipU(M.tOf(s, 'chair')) < 0.5 ? "primera silla" : "silla volteada"]] },
  axial: { text: "Los seis hidrógenos que comienzan axiales: tres hacia arriba y tres hacia abajo, alternados. Después del volteo son ecuatoriales, aún en la misma cara.", facts: () => [['count', '6'], ['direction', "paralelo al eje del anillo"]] },
  equatorial: { text: "Los seis que comienzan ecuatoriales, hacia afuera alrededor del borde. Después del volteo son axiales.", facts: () => [['count', '6']] },
  mecy: { text: "Metilciclohexano pasando de una silla a otra: metilo ecuatorial y luego metilo axial.", facts: () => [["ΔG (valor A)", `${kj(M.AVAL.Me)} kJ/mol`], ["K a 25 °C", `${me.K.toFixed(0)}`], ['equatorial', `${(100 * me.eq).toFixed(0)}%`]] },
  diaxial: { text: "Con el metilo axial, los hidrógenos axiales del C3 y el C5, en la misma cara, quedan estorbados por él: dos interacciones como las del butano gauche.", facts: () => [['interactions', `${M.DIAXIAL}`], ["cada una de cerca de", `${B.gauche} kJ/mol`]] },
};
