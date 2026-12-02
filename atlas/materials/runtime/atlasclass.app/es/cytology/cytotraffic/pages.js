// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Tráfico de vesículas", sub: "cubiertas, SNARE, el Golgi y la endocitosis",
    body: `
      <p class="lede">Las proteínas que entran al RE nunca vuelven a tener que cruzar una membrana. Viajan en pequeñas burbujas de membrana, las vesículas, que brotan de un compartimento y se fusionan con el siguiente, y llevan tanto su contenido como su membrana.</p>
      <p>Dos rutas recorren la célula. La ruta <b>secretora</b> (biosintética) va hacia afuera: RE, Golgi y luego lisosomas, gránulos secretores o la superficie celular. La ruta <b>endocítica</b> viene desde afuera: de la superficie a los endosomas y los lisosomas. Ambas dependen de los mismos pasos: gemación, anclaje y fusión.</p>
      <p>James Rothman, Randy Schekman y Thomas Südhof compartieron el Premio Nobel de Fisiología o Medicina de 2013 por descubrir la maquinaria.</p>`,
    cam: { target: [ST.bud, 0, 0], az: -12, el: 8, dist: 25 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "Una vesícula recubierta que brota",
  },
  {
    kicker: '4.1', title: "Vesículas recubiertas", sub: "que brotan de una membrana",
    body: `
      <p class="lede">Una membrana plana no brota por sí sola. Una <b>cubierta</b> de proteínas se ensambla en su cara citosólica, reúne la carga adecuada y curva la membrana hasta formar una yema.</p>
      <table class="data">
        <tr><th>cubierta</th><th>ruta</th><th>reclutada por</th></tr>
        ${M.COATS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>La <b>clatrina</b> es un triesqueleto de tres patas formado por tres cadenas pesadas y tres ligeras; los triesqueletos encajan entre sí en una cesta de hexágonos y pentágonos. No toca la carga: las <b>proteínas adaptadoras</b> se unen tanto a la clatrina como a las colas de los receptores de carga, de modo que la cubierta selecciona lo que entra. Conforme la yema se profundiza, la <b>dinamina</b>, una GTPasa, rodea su cuello y lo estrangula hasta separarla. Poco después, la cubierta se desprende para que la vesícula pueda fusionarse.</p>
      <p>Las vesículas son pequeñas. Una de ${M.BUD.d} nm de diámetro tiene un área de membrana de</p>
      <div class="eq">${tex(String.raw`4\pi r^2 = 4\pi \times ${M.BUD.d / 2}^2 \approx ${big(M.AREA80)}\ \text{nm}^2`)}</div>
      <p>y, con unos ${M.BUD.lipidArea} nm² por lípido en cada una de las dos capas, contiene aproximadamente ${big(M.LIPIDS80 / 1000)},000 lípidos.</p>
      <p>Las cubiertas se cronometran mediante GTPasas pequeñas. Sar1 (para COPII) y Arf1 (para COPI y la clatrina en el Golgi) se unen a la membrana solo en su forma con GTP; cuando hidrolizan el GTP, se sueltan y la cubierta se desarma.</p>`,
    cam: { target: [ST.bud, 0, 0], az: 0, el: 6, dist: 23 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "Una fosa recubierta de clatrina que se separa",
  },
  {
    kicker: '4.2', title: "Anclaje y fusión", sub: "Rab, proteínas de anclaje y SNARE",
    body: `
      <p class="lede">Una vesícula debe fusionarse con la membrana correcta y con ninguna otra. Dos familias de proteínas hacen la correspondencia.</p>
      <p>Las <b>proteínas Rab</b>, más de 60 tipos en los humanos, son GTPasas que marcan los compartimentos: Rab5 marca los endosomas tempranos, Rab7 los tardíos y Rab1 la ruta del RE al Golgi. Una Rab-GTP en la vesícula es capturada por una larga <b>proteína de anclaje</b> en el blanco correcto, que atrae la vesícula hacia sí.</p>
      <p>Los <b>SNARE</b> hacen la fusión. Un <b>v-SNARE</b> en la vesícula (sinaptobrevina en una sinapsis) se aparea con los <b>t-SNARE</b> del blanco (sintaxina y SNAP-25). Sus ${M.SNARE.helices} hélices, ${M.SNARE.v} de la vesícula y ${M.SNARE.t} del blanco, se cierran como un cierre de cremallera desde sus puntas hasta las membranas, y la energía liberada obliga a las dos bicapas a convertirse en una. La carga se derrama en el blanco y la membrana de la vesícula pasa a formar parte de él.</p>
      <p>Después, los SNARE quedan en una sola membrana como un haz compacto. La <b>NSF</b>, una ATPasa, los separa para que puedan volver a usarse.</p>
      <table class="data">
        <tr><th>toxina</th><th>efecto</th></tr>
        ${M.TOXINS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>Ambas toxinas son proteasas dirigidas contra los SNARE neuronales: impiden que las vesículas sinápticas se fusionen y el transmisor nunca se libera. La toxina botulínica, en dosis diminutas, se usa para relajar músculos en medicina y en estética.</p>`,
    cam: { target: [ST.snare, 0, 0], az: -8, el: 6, dist: 24 }, lit: 'snares', look: {}, scene: 'snare',
    fig: "Una vesícula que se ancla y se fusiona",
  },
  {
    kicker: '4.3', title: "El aparato de Golgi", sub: "procesamiento y clasificación",
    body: `
      <p class="lede">El Golgi es una pila de cisternas aplanadas, por lo general de cuatro a seis. El material entra por la cara <b>cis</b>, procedente del RE, y sale por la cara <b>trans</b>, clasificado según su destino.</p>
      <p>La carga lo atraviesa sobre todo por <b>maduración de las cisternas</b>: una nueva cisterna cis se forma a partir de las vesículas que llegan del RE, y cada cisterna sube luego por la pila y cambia de carácter, mientras las vesículas COPI llevan sus enzimas anteriores de regreso hacia las cisternas más jóvenes que vienen detrás. La carga viaja dentro de la cisterna; las enzimas permanecen en su lugar porque son llevadas de vuelta. Eso es lo que muestra la figura.</p>
      <p>En el camino, el oligosacárido N-ligado que cada proteína recibió en el RE se remodela:</p>
      <table class="data">
        <tr><th>dónde</th><th>qué ocurre</th></tr>
        ${M.GLYCAN.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>Dos marcas hacen la clasificación. Las proteínas solubles del RE llevan una <b>KDEL</b> en el extremo C; si se escapan al Golgi, los receptores de KDEL se unen a ellas y las vesículas COPI las regresan. Las enzimas lisosomales reciben <b>manosa 6-fosfato</b> en el Golgi cis; en la red trans del Golgi, los receptores de M6P se unen a ellas y las envían en vesículas recubiertas de clatrina a los endosomas, y de ahí a los lisosomas. En la <b>enfermedad de células I</b> falta la enzima que añade el fosfato: las enzimas lisosomales se secretan en lugar de llegar al lisosoma, y el material sin digerir llena los lisosomas.</p>`,
    cam: { target: [ST.golgi, 0, 0], az: -18, el: 12, dist: 24 }, lit: 'golgiCargo', look: {}, scene: 'golgi',
    fig: "Una pila del Golgi que madura",
  },
  {
    kicker: '4.4', title: "Secreción", sub: "exocitosis constitutiva y regulada",
    body: `
      <p class="lede">Las proteínas salen de la red trans del Golgi hacia la superficie celular por dos caminos.</p>
      <p>En la <b>secreción constitutiva</b>, que todas las células realizan todo el tiempo, las vesículas brotan del Golgi trans y se fusionan con la membrana plasmática en cuanto llegan. Entregan lípidos y proteínas nuevos de membrana, y secretan cosas como el colágeno y otras proteínas de la matriz extracelular. Una proteína sin otra señal de clasificación sigue este camino por defecto.</p>
      <p>En la <b>secreción regulada</b>, células especializadas (células endocrinas, células exocrinas, neuronas) empacan proteínas en <b>gránulos secretores</b>, donde la carga se condensa en un núcleo denso. Los gránulos esperan cerca de la membrana hasta que una señal, por lo general un aumento del Ca²⁺ citosólico de unos ${M.SEC.ca[0]} µM a unos ${M.SEC.ca[1]} µM, hace que se fusionen. Una célula β del páncreas almacena unos ${big(M.SEC.granules)} gránulos de insulina; un aumento de la glucosa en la sangre desencadena la señal de Ca²⁺ que los libera.</p>
      <p>Las proteínas pueden cortarse en el camino. La proinsulina, una sola cadena, se corta en los gránulos en las dos cadenas de la insulina y el péptido C, que se libera junto con ella; por eso una prueba del péptido C mide cuánta insulina produce el propio páncreas del paciente.</p>
      <p>Cada fusión añade la membrana de la vesícula a la superficie. Una célula que secreta mucho se hincharía sin límite, así que la endocitosis recupera membrana al mismo ritmo.</p>`,
    cam: { target: [ST.secrete, 0, 0], az: 0, el: 6, dist: 25 }, lit: 'granules', look: {}, scene: 'secrete',
    fig: "Dos maneras de salir de la célula",
  },
  {
    kicker: '4.5', title: "Endocitosis y lisosomas", sub: "el receptor de LDL",
    body: `
      <p class="lede">Las células captan moléculas grandes específicas mediante <b>endocitosis mediada por receptor</b>: los receptores se agrupan en fosas recubiertas de clatrina, las fosas brotan hacia adentro y la carga se entrega a los endosomas y, a menudo, a los lisosomas.</p>
      <p>El ejemplo clásico es el colesterol. Viaja en la sangre en las <b>lipoproteínas de baja densidad</b> (LDL), partículas de unos ${M.LDL.d} nm de diámetro, cada una con unas ${big(M.LDL.esters)} moléculas de éster de colesterilo. En la figura:</p>
      <table class="data">
        <tr><th>paso</th><th></th></tr>
        <tr><td>1</td><td>la LDL se une a los receptores de LDL agrupados en una fosa recubierta</td></tr>
        <tr><td>2</td><td>la fosa brota hacia adentro como una vesícula recubierta y pierde su cubierta</td></tr>
        <tr><td>3</td><td>la vesícula se fusiona con un <b>endosoma temprano</b>, de pH cercano a ${M.PH.earlyEndo}</td></tr>
        <tr><td>4</td><td>el ácido hace que la LDL se suelte; los receptores brotan y regresan a la superficie</td></tr>
        <tr><td>5</td><td>la LDL sigue a un lisosoma, donde sus ésteres de colesterilo se separan para liberar colesterol</td></tr>
      </table>
      <p>Un receptor hace un viaje de ida y vuelta más o menos cada ${M.LDL.recycleMin} minutos. Michael Brown y Joseph Goldstein descubrieron esta vía al estudiar la <b>hipercolesterolemia familiar</b>: los pacientes cuyos receptores faltan o no pueden agruparse en fosas recubiertas conservan la LDL en la sangre y desarrollan aterosclerosis a edad temprana. Ganaron el Premio Nobel de Fisiología o Medicina de 1985.</p>
      <p>Los <b>lisosomas</b> contienen unos ${M.HYDROLASES} tipos de hidrolasas ácidas que funcionan mejor cerca de pH ${M.PH.lyso}. Una ATPasa de tipo V bombea H⁺ hacia adentro y mantiene la [H⁺] unas 10<sup>${f(M.PH.cytosol - M.PH.lyso)}</sup> ≈ ${big(M.H_RATIO)} veces la del citosol. Si un lisosoma tiene una fuga, sus enzimas causan poco daño al pH neutro del citosol.</p>
      <p>La endocitosis es muy activa. Un macrófago internaliza cada minuto alrededor de ${M.MACRO.perMin}% de su membrana plasmática, toda su superficie en unos ${f(M.WHOLE_MIN, 0)} minutos, y la devuelve con la misma rapidez.</p>`,
    cam: { target: [ST.ldl, 0, 0], az: -8, el: 6, dist: 26 }, lit: 'ldl', look: {}, scene: 'ldl',
    fig: "LDL que entra a la célula",
  },
];

export const PLATES = {
  pm: { text: "La membrana plasmática, donde se forman las fosas recubiertas de clatrina.", facts: () => [['coat', 'clathrin']] },
  budVesicle: { text: "La yema se profundiza sobre un cuello que se estrecha y se separa como vesícula, con receptores de carga (rojos).", facts: s => [['step', M.budStep(s.c)], ['diameter', `≈ ${M.BUD.d} nm`]] },
  clathrin: { text: "Los triesqueletos de clatrina (azules) se ensamblan en una jaula en la cara citosólica y se desprenden cuando la vesícula queda libre.", facts: () => [['triskelion', "3 cadenas pesadas + 3 ligeras"], ['cage', "hexágonos y pentágonos"]] },
  dynamin: { text: "La dinamina rodea el cuello y lo estrecha, con GTP, hasta que la membrana se divide.", facts: () => [['energy', 'GTP']] },
  target: { text: "La membrana blanco, con t-SNARE que solo coinciden con las vesículas correctas.", facts: () => [['t-SNAREs', "sintaxina, SNAP-25"]] },
  dockVesicle: { text: "Una vesícula de transporte que lleva carga (roja), se ancla y luego se fusiona.", facts: s => [['step', M.fuseStep(s.c)]] },
  snares: { text: "Una hélice de v-SNARE (roja) y tres hélices de t-SNARE (azules) se cierran en un haz que acerca las membranas.", facts: () => [['helices', `${M.SNARE.v} + ${M.SNARE.t}`], ["desarmado por", "NSF, con ATP"]] },
  rab: { text: "Una Rab-GTP en la vesícula es capturada por una proteína de anclaje en la membrana blanco.", facts: () => [["Rab en los humanos", "más de 60"]] },
  stack: { text: "Cada cisterna se forma en la cara cis, sube, madura y sale por la cara trans en forma de vesículas y gránulos.", facts: () => [['cisternae', "por lo general 4–6"]] },
  golgiCargo: { text: "Las proteínas secretoras (rojas) suben por la pila dentro de su cisterna.", facts: () => M.GLYCAN.slice(1).map(([a, b]) => [a, b]) },
  retrieval: { text: "Las vesículas COPI llevan las enzimas del Golgi de regreso a las cisternas más jóvenes, y las proteínas del RE que se escaparon (KDEL), de regreso al RE.", facts: () => [['coat', 'COPI'], ["señal de recuperación en el RE", 'KDEL']] },
  erExit: { text: "Las vesículas COPII salen de los sitios de salida del RE y se fusionan para formar cada nueva cisterna cis.", facts: () => [['coat', 'COPII'], ['GTPase', 'Sar1']] },
  cellEdge: { text: "La membrana plasmática, que crece con cada fusión y se reduce con cada endocitosis.", facts: () => [['balance', "exocitosis = endocitosis"]] },
  constitutive: { text: "Las vesículas se fusionan al llegar, sin ninguna señal.", facts: () => [['in', "todas las células"]] },
  granules: { text: "Los gránulos de núcleo denso esperan bajo la membrana y se fusionan juntos cuando sube el Ca²⁺.", facts: s => [['Ca²⁺', `${M.caAt(s.c)} µM`], ["gránulos de la célula β", `≈ ${big(M.SEC.granules)}`]] },
  calcium: { text: "El desencadenante: el Ca²⁺ que entra por los canales eleva por un instante el nivel citosólico unas diez veces.", facts: s => [["Ca²⁺ ahora", `${M.caAt(s.c)} µM`]] },
  ldlMembrane: { text: "La membrana plasmática, donde los receptores de LDL se agrupan en fosas recubiertas.", facts: () => [["cubierta de la fosa", "clatrina + adaptador AP2"]] },
  ldl: { text: "Partículas de LDL (rojas): una capa de fosfolípido, colesterol y una proteína apoB alrededor de un núcleo de ésteres de colesterilo.", facts: s => [['step', M.ldlStep(s.c)], ['size', `≈ ${M.LDL.d} nm`], ["ésteres de colesterilo", `≈ ${big(M.LDL.esters)}`]] },
  ldlR: { text: "Los receptores de LDL (azules) entran, se sueltan en el ácido del endosoma y regresan a la superficie.", facts: () => [["viaje de ida y vuelta", `≈ ${M.LDL.recycleMin} min`]] },
  endosome: { text: "El endosoma temprano, una estación de clasificación: lo que se suelta de su receptor sigue a los lisosomas; los receptores regresan.", facts: () => [['pH', `${M.PH.earlyEndo}`]] },
  lysosome: { text: "El lisosoma, mantenido ácido por una bomba de protones, donde se digieren las macromoléculas.", facts: () => [['pH', `${M.PH.lyso}`], ['hydrolases', `≈ ${M.HYDROLASES} tipos`], ["[H⁺] frente al citosol", `${big(M.H_RATIO)} ×`]] },
};
