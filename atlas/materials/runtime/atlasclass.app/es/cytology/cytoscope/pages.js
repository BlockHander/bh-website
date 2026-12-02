// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const nm = m => f(m * 1e9, 0);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Observar las células", sub: "microscopios, resolución y fraccionamiento",
    body: `
      <p class="lede">Casi todo lo que hace una célula ocurre a una escala demasiado pequeña para verse. La biología celular es, ante todo, la historia de los instrumentos que permitieron mirar.</p>
      <p>Robert Hooke llamó «células» a las celdillas del corcho en 1665. Antonie van Leeuwenhoek vio bacterias vivas pocos años después con una sola lente. Hacia 1839 Matthias Schleiden y Theodor Schwann habían concluido que todas las plantas y los animales están hechos de células, y en 1855 Rudolf Virchow añadió que toda célula proviene de otra célula.</p>
      <p>Este capítulo trata de cómo se ven y se desarman las células: qué tan grandes son las cosas dentro de una célula, por qué un microscopio óptico no puede mostrar nada mucho menor que una quinta parte de un micrómetro, cómo las etiquetas fluorescentes iluminan un solo tipo de proteína, cómo los electrones superan ese límite y cómo una centrífuga clasifica por tamaño las partes de una célula rota.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 8, dist: 31 }, lit: 'things', look: {}, scene: 'scale',
    fig: "De una membrana a un óvulo",
  },
  {
    kicker: '1.1', title: "La escala de las células", sub: "de nanómetros a micrómetros",
    body: `
      <p class="lede">Las células y lo que contienen abarcan cinco potencias de diez. Una regla que da el mismo ancho a cada potencia de diez, una <b>escala logarítmica</b>, es la única manera de ponerlas lado a lado.</p>
      <table class="data">
        <tr><th>objeto</th><th>tamaño típico</th><th></th></tr>
        ${M.THINGS.map(t => `<tr><td>${t.name}</td><td>${M.fmtSize(t.size)}</td><td>${t.note}</td></tr>`).join('')}
      </table>
      <p>Las unidades: 1 milímetro (mm) = 1,000 micrómetros (µm), y 1 µm = 1,000 nanómetros (nm). Unos ${big(M.RBC_PER_MM)} glóbulos rojos puestos uno junto a otro abarcan un milímetro.</p>
      <p>Cada instrumento tiene un detalle mínimo que puede separar, su <b>resolución</b>. Las barras debajo de la regla las muestran: el ojo desnudo alrededor de ${M.fmtSize(M.LIMITS[0][1])}, el microscopio óptico alrededor de ${M.fmtSize(M.LIMITS[1][1])}, el microscopio electrónico alrededor de ${M.fmtSize(M.LIMITS[2][1])} en un corte biológico. Así, un microscopio óptico muestra células, núcleos y los organelos más grandes, mientras que los ribosomas, las membranas y los virus requieren electrones.</p>
      <p>La mayoría de las células son pequeñas por una razón: todo lo que una célula toma o expulsa cruza su superficie, y su volumen crece más rápido que su superficie. Las bacterias miden unos pocos micrómetros de largo; la mayoría de las células animales miden de 10 a 30 µm de diámetro.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: 0, el: 3, dist: 29 }, lit: 'things', look: {}, scene: 'scale',
    fig: "Una regla logarítmica de células",
  },
  {
    kicker: '1.2', title: "El límite del microscopio óptico", sub: "difracción y resolución",
    body: `
      <p class="lede">Una lente no puede enfocar la luz en un punto. La luz que pasa por la abertura circular de la lente se dispersa por difracción, así que cada punto de una muestra forma una imagen de un pequeño disco brillante con anillos tenues alrededor, un <b>patrón de Airy</b>.</p>
      <p>Dos puntos se distinguen solo mientras sus discos no se traslapan demasiado. La regla habitual, el <b>criterio de Rayleigh</b>, fija el límite donde el centro de un disco cae sobre el primer anillo oscuro del otro:</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61\,\lambda}{\mathrm{NA}}, \qquad \mathrm{NA} = n \sin\theta`)}</div>
      <p>donde λ es la longitud de onda y NA la <b>apertura numérica</b> de la lente: el índice de refracción <i>n</i> entre la lente y la muestra multiplicado por el seno del semiángulo θ del cono de luz que recoge la lente. Un buen objetivo de inmersión en aceite (aceite, <i>n</i> = ${M.RES.oil}) alcanza NA = ${M.RES.NA}. Para luz verde de ${nm(M.RES.lambda)} nm:</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61 \times ${nm(M.RES.lambda)}\ \text{nm}}{${M.RES.NA}} \approx ${nm(M.D_LIMIT)}\ \text{nm}`)}</div>
      <p>Una lente seca (aire, NA ${0.95}) da ${nm(M.D_DRY)} nm. En la figura los dos puntos se acercan: a la distancia de Rayleigh la imagen sumada (roja) todavía tiene una caída de ${f(M.DIP_RAYLEIGH * 100, 0)}% entre sus dos picos; más cerca, la caída desaparece y los dos puntos se ven como uno solo.</p>
      <p>La ampliación no puede arreglar esto. Una imagen más grande de una mancha borrosa es una mancha borrosa más grande: «ampliación vacía». Solo una longitud de onda más corta o una apertura mayor reduce <i>d</i>. Los métodos de superresolución (STED, PALM, STORM, galardonados con el Premio Nobel de Química de 2014) rodean el límite encendiendo y apagando moléculas fluorescentes para que las vecinas nunca brillen a la vez.</p>`,
    cam: { target: [ST.res, 0, 0], az: 0, el: 3, dist: 27 }, lit: 'airySum', look: {}, scene: 'res',
    fig: "Dos puntos, resueltos y no resueltos",
  },
  {
    kicker: '1.3', title: "Fluorescencia", sub: "iluminar un solo tipo de molécula",
    body: `
      <p class="lede">Una molécula fluorescente absorbe luz de un color y, unos nanosegundos después, emite luz de una longitud de onda mayor. Ver solo el color emitido muestra dónde está esa molécula, sobre un fondo oscuro.</p>
      <p>La proteína verde fluorescente (GFP), de la medusa <i>Aequorea victoria</i>, volvió esto rutinario. Su gen se puede fusionar con el gen de cualquier proteína, de modo que una célula viva fabrica su propia copia marcada. La forma común, EGFP, absorbe mejor a ${M.FLUOR.ex} nm (azul) y emite mejor a ${M.FLUOR.em} nm (verde). Osamu Shimomura, Martin Chalfie y Roger Tsien compartieron por ello el Premio Nobel de Química de 2008.</p>
      <p>El fotón emitido tiene menos energía que el absorbido, porque parte se pierde mientras la molécula se relaja entre ambos. Con <i>E</i> = <i>hc</i>/λ y <i>hc</i> = ${M.HC} eV·nm:</p>
      <div class="eq">${tex(String.raw`E_{${M.FLUOR.ex}} = \frac{${M.HC}}{${M.FLUOR.ex}} = ${f(M.eV(M.FLUOR.ex))}\ \text{eV}, \qquad E_{${M.FLUOR.em}} = ${f(M.eV(M.FLUOR.em))}\ \text{eV}`)}</div>
      <p>La separación de ${M.STOKES} nm entre los picos es el <b>desplazamiento de Stokes</b>. Es lo que permite a un microscopio separar los dos colores: un cubo de filtros deja pasar ${M.FILTER.ex.join('–')} nm hacia la muestra y solo ${M.FILTER.em.join('–')} nm de regreso al ojo o a la cámara, mediante un espejo que refleja por debajo de ${M.FILTER.mirror} nm y deja pasar por encima.</p>
      <p>Un microscopio <b>confocal</b> añade un orificio que bloquea la luz de arriba y de abajo del plano focal, así que puede tomar cortes ópticos a través de una célula gruesa y apilarlos en 3D. Los anticuerpos con colorantes fluorescentes (inmunofluorescencia) marcan proteínas en células fijadas de la misma manera.</p>`,
    cam: { target: [ST.fluor, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'emit', look: {}, scene: 'fluor',
    fig: "Los espectros de la GFP y el cubo de filtros",
  },
  {
    kicker: '1.4', title: "El microscopio electrónico", sub: "una longitud de onda más corta",
    body: `
      <p class="lede">Los electrones se comportan como ondas, con longitud de onda de De Broglie λ = <i>h</i>/<i>p</i>. Acelerados con un voltaje grande, su longitud de onda es miles de veces menor que la de la luz.</p>
      <p>Un electrón acelerado con un voltaje <i>V</i> tiene un momento que sale de su energía cinética <i>eV</i>; a 100 kV va a más o menos la mitad de la velocidad de la luz, así que se incluye un pequeño término relativista:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{\sqrt{2 m_e e V\left(1 + \frac{eV}{2 m_e c^2}\right)}} = ${f(M.L100 * 1e12)}\ \text{pm at } ${M.EM.kV}\ \text{kV}`)}</div>
      <p>(Sin la corrección, ${f(M.L100C * 1e12)} pm.) Eso es unas ${big(M.RATIO / 1000)},000 veces menor que la luz de ${nm(M.RES.lambda)} nm. Las lentes de electrones son bobinas cuyos campos magnéticos desvían el haz, y son mucho menos perfectas que el vidrio, así que sus aperturas son diminutas. Un microscopio electrónico de transmisión real resuelve unos ${f(M.EM_RES * 1e9, 1)} nm en un corte biológico: mil veces mejor que la luz, no cien mil.</p>
      <table class="data">
        <tr><th>método</th><th>qué muestra</th></tr>
        <tr><td>MET (microscopía electrónica de transmisión)</td><td>electrones que atraviesan un corte delgado, de 50–100 nm de grosor, teñido con metales pesados (osmio, uranio, plomo)</td></tr>
        <tr><td>MEB (microscopía electrónica de barrido)</td><td>electrones dispersados desde una superficie recubierta de metal: superficies de aspecto 3D</td></tr>
        <tr><td>crio-ME</td><td>moléculas sin teñir congeladas en hielo delgado; miles de imágenes promediadas en un mapa 3D (Premio Nobel de 2017)</td></tr>
      </table>
      <p>La columna se mantiene al vacío, pues el aire dispersaría el haz, por lo que las muestras deben estar fijadas o congeladas: el microscopio electrónico no ve células vivas. Los mejores mapas de crio-ME alcanzan ahora unos ${f(M.CRYO_RES * 1e10, 1)} Å, suficiente para ubicar átomos individuales.</p>`,
    cam: { target: [ST.em, 0, 0], az: -14, el: 6, dist: 24 }, lit: 'beam', look: {}, scene: 'em',
    fig: "Un microscopio electrónico de transmisión",
  },
  {
    kicker: '1.5', title: "Desarmar las células", sub: "centrifugación diferencial",
    body: `
      <p class="lede">Para saber qué hace un organelo, hay que purificarlo. Las células se rompen (se homogeneizan) en una solución azucarada con amortiguador, y una centrífuga clasifica los fragmentos según la rapidez con que se hunden.</p>
      <p>Un rotor que gira empuja el contenido de un tubo hacia afuera como si la gravedad fuera miles de veces más fuerte. La <b>fuerza centrífuga relativa</b> es ω²<i>r</i>/<i>g</i>. Con <i>r</i> en centímetros y la velocidad en revoluciones por minuto:</p>
      <div class="eq">${tex(String.raw`\text{RCF} = 1.118 \times 10^{-5}\; r\,(\text{rpm})^2 = 1.118\times10^{-5} \times ${M.SPIN.r} \times ${big(M.SPIN.rpm)}^2 = ${big(M.RCF)} \times g`)}</div>
      <p>Las partículas grandes y densas llegan primero al fondo. La <b>centrifugación diferencial</b> hace girar el homogeneizado, decanta el líquido que queda sobre el sedimento (el sobrenadante) y lo hace girar con más fuerza y durante más tiempo:</p>
      <table class="data">
        <tr><th>centrifugación</th><th>tiempo</th><th>sedimento</th></tr>
        ${M.STEPS.map(s => `<tr><td>${big(s.g)} × <i>g</i></td><td>${s.time}</td><td>${s.pellet}</td></tr>`).join('')}
      </table>
      <p>Cada sedimento está enriquecido, no puro. Un paso adicional, la <b>centrifugación en gradiente de densidad</b>, coloca la muestra en capas sobre un gradiente de sacarosa y centrifuga hasta que cada partícula se detiene donde la solución tiene su misma densidad. Albert Claude, Christian de Duve y George Palade compartieron el Premio Nobel de 1974 por fraccionar las células de esta manera y con el microscopio electrónico; de Duve descubrió los lisosomas y los peroxisomas, y Palade la ruta de las proteínas secretadas.</p>
      <p>La velocidad con que se hunde una partícula, dividida entre la aceleración, es su <b>coeficiente de sedimentación</b> en svedbergs (S, 10<sup>−13</sup> s): un ribosoma eucarionte es 80S, y sus subunidades 60S y 40S. Los valores de S no se suman, porque el hundimiento depende tanto de la forma como de la masa.</p>`,
    cam: { target: [ST.spin, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'tubes', look: {}, scene: 'spin',
    fig: "Cuatro centrifugaciones, cuatro sedimentos",
  },
];

export const PLATES = {
  ruler: { text: "Una escala logarítmica: cada paso marcado es diez veces el anterior, así que un nanómetro y un milímetro caben en una sola regla.", facts: () => [["extremo izquierdo", "1 nm"], ["extremo derecho", "1 mm"], ['span', "un millón de veces"]] },
  things: { text: "Cada objeto está en su tamaño típico; la flecha los visita en orden, del más pequeño al más grande.", facts: s => { const t = M.THINGS[M.thingAt(s.c)]; return [["a la vista", t.name.replace(/<[^>]+>/g, '')], ['size', M.fmtSize(t.size)], ['note', t.note]]; } },
  limits: { text: "Cada barra va del detalle más pequeño que separa un instrumento hasta un milímetro: lo que puede mostrar.", facts: () => M.LIMITS.map(([n, m]) => [n, M.fmtSize(m)]) },
  airyA: { text: "Cada punto forma una imagen como un patrón de Airy: un disco central y anillos tenues. Su primer anillo oscuro está a una distancia de Rayleigh.", facts: s => [['separation', `${f(M.sepAt(s.c))} distancias de Rayleigh`], ["Distancia de Rayleigh", `${nm(M.D_LIMIT)} nm (λ ${nm(M.RES.lambda)} nm, NA ${M.RES.NA})`]] },
  airySum: { text: "Las dos imágenes se suman. Mientras haya una caída entre dos picos, los puntos están resueltos; a menos de la distancia de Rayleigh se llena.", facts: s => [['dip', `${f(M.dip(M.sepAt(s.c)) * 100, 0)}%`], ["caída en el límite", `${f(M.DIP_RAYLEIGH * 100, 0)}%`]] },
  excite: { text: "Con qué intensidad absorbe la EGFP cada longitud de onda, con un máximo en el azul.", facts: () => [['peak', `${M.FLUOR.ex} nm`], ["energía del fotón", `${f(M.eV(M.FLUOR.ex))} eV`]] },
  emit: { text: "La luz que devuelve la EGFP, con mayor longitud de onda y menor energía.", facts: () => [['peak', `${M.FLUOR.em} nm`], ["energía del fotón", `${f(M.eV(M.FLUOR.em))} eV`], ["desplazamiento de Stokes", `${M.STOKES} nm`]] },
  filters: { text: "El filtro de excitación deja llegar la banda azul a la célula; el filtro de emisión deja llegar solo la banda verde a la cámara.", facts: () => [['in', `${M.FILTER.ex.join('–')} nm`], ['out', `${M.FILTER.em.join('–')} nm`]] },
  gfp: { text: "GFP: un barril de once hebras β con su cromóforo emisor de luz, formado por tres de sus propios aminoácidos, en el interior.", facts: () => [['from', "Aequorea victoria"], ['size', "238 aminoácidos"]] },
  gun: { text: "Un cátodo calentado o de emisión de campo libera electrones; el ánodo los acelera con 100 kV.", facts: () => [['wavelength', `${f(M.L100 * 1e12)} pm`], ["frente a la luz verde", `${big(M.RATIO)} × más corta`]] },
  lenses: { text: "Bobinas cuyos campos magnéticos enfocan el haz: el condensador sobre la muestra, el objetivo y el proyector para formar una imagen ampliada.", facts: () => [['resolution', `≈ ${f(M.EM_RES * 1e9, 1)} nm en un corte`]] },
  specimen: { text: "Un corte fijado e incluido en resina, lo bastante delgado para que pasen los electrones, teñido con metales pesados que los dispersan.", facts: () => [['thickness', "50–100 nm"], ['stains', "osmio, uranio, plomo"]] },
  screen: { text: "Donde faltan los electrones dispersados, la imagen es oscura: un negativo de la tinción.", facts: () => [['detector', "pantalla fluorescente o cámara"]] },
  beam: { text: "Electrones en vuelo, enfocados por cada lente; la columna está al vacío para que el aire no los disperse.", facts: () => [['voltage', `${M.EM.kV} kV`], ['speed', "alrededor de la mitad de la velocidad de la luz"]] },
  rotor: { text: "El rotor hace oscilar los tubos hacia afuera; su contenido siente ω²r/g veces la gravedad, y el sedimento se compacta en el extremo exterior.", facts: () => [['radius', `${M.SPIN.r} cm`], ['speed', `${big(M.SPIN.rpm)} rpm`], ['RCF', `${big(M.RCF)} × g`]] },
  tubes: { text: "El sobrenadante de cada centrifugación pasa a otra más fuerte y larga; cada sedimento contiene partículas más pequeñas que el anterior.", facts: s => { const st = M.STEPS[M.stepAt(s.c)]; return [['spin', `${big(st.g)} × g, ${st.time}`], ['pellet', st.pellet]]; } },
};
