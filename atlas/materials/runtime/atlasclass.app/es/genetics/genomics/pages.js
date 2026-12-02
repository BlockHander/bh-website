// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence, size and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n0 = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Genomas y biotecnología", sub: "leer, copiar y editar el ADN",
    body: `
      <p class="lede">En 1970 nadie podía leer un gen. Hoy un genoma humano puede secuenciarse en cerca de un día, y una sola base en él puede cambiarse a propósito.</p>
      <p>Este capítulo sigue las herramientas en el orden en que llegaron: enzimas que cortan el ADN en secuencias elegidas, la PCR para copiarlo, los geles para ordenarlo, la secuenciación para leerlo, los genomas completos y CRISPR para editarlo. Cada una se apoya en las moléculas de los capítulos anteriores: el apareamiento de bases, las polimerasas y una defensa bacteriana contra los virus.</p>`,
    cam: { target: [ST.cut, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'ecoRI', look: {}, scene: 'cut',
    fig: "EcoRI corta GAATTC",
  },
  {
    kicker: '8.1', title: "Enzimas de restricción y clonación", sub: "cortar y pegar ADN",
    body: `
      <p class="lede">Las bacterias se defienden de los virus con <b>enzimas de restricción</b>, que cortan el ADN en secuencias cortas y específicas. Protegen su propio ADN metilando esos sitios.</p>
      <p>EcoRI, de <i>E. coli</i>, corta en ${M.ECORI.site}. El sitio es un <b>palíndromo</b>: leídas de 5′→3′, las dos cadenas dicen lo mismo, así que la enzima (un dímero, una mitad para cada cadena) corta ambas entre la G y la A. Los cortes están desfasados, de modo que cada extremo queda con un saliente 5′ ${M.OVERHANG} de cadena sencilla. Estos <b>extremos cohesivos</b> se aparean con cualquier otro extremo de EcoRI, y la ADN ligasa los sella. En una secuencia al azar, un sitio de 6 bases aparece más o menos una vez cada 4<sup>6</sup> = ${n0(M.EXPECT_EVERY)} pb; uno de 4 bases, cada 256.</p>
      <p>Esa es la base del <b>ADN recombinante</b> (Stanley Cohen y Herbert Boyer, 1973). Se cortan un gen y un <b>plásmido</b> vector con la misma enzima, se mezclan y se ligan, y el plásmido se introduce en bacterias (<b>transformación</b>). Un vector lleva un origen de replicación, un gen de resistencia a un antibiótico para seleccionar las células que lo captaron y un grupo de sitios de corte. En muchos vectores los sitios están dentro de <i>lacZ</i>α: un plásmido con un inserto ya no fabrica β-galactosidasa, así que su colonia se queda blanca en X-gal mientras que las colonias sin inserto se vuelven azules.</p>
      <p>Un gen de un eucarionte suele clonarse como <b>ADNc</b>, copiado de su ARNm por la transcriptasa inversa, de modo que no tiene intrones y las bacterias pueden expresarlo. La insulina humana producida en <i>E. coli</i> se aprobó en 1982.</p>`,
    cam: { target: [ST.cut, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'rightEnd', look: {}, scene: 'cut',
    fig: "Extremos cohesivos",
  },
  {
    kicker: '8.2', title: "PCR", sub: "la reacción en cadena de la polimerasa",
    body: `
      <p class="lede">Kary Mullis ideó la PCR en 1983 (Premio Nobel, 1993). Copia un tramo de ADN, elegido por dos cebadores cortos, una y otra vez dentro de un tubo.</p>
      <table class="data">
        <tr><th>paso</th><th>aprox.</th><th>qué ocurre</th></tr>
        <tr><td>${M.PCR.steps[0][0]}</td><td>${M.PCR.steps[0][1]} °C</td><td>las cadenas se separan</td></tr>
        <tr><td>${M.PCR.steps[1][0]}</td><td>${M.PCR.steps[1][1]} °C</td><td>un cebador se aparea con cada cadena, en cada extremo del blanco</td></tr>
        <tr><td>${M.PCR.steps[2][0]}</td><td>${M.PCR.steps[2][1]} °C</td><td>la ADN polimerasa extiende cada cebador</td></tr>
      </table>
      <p>Cada ciclo duplica el blanco: después de n ciclos hay 2<sup>n</sup> copias, y 30 ciclos convierten una molécula en 2<sup>30</sup> = ${n0(M.COPIES_30)}, cerca de mil millones, en una hora o dos. La polimerasa debe sobrevivir al calentamiento, así que la PCR usa la <b>polimerasa Taq</b> de <i>Thermus aquaticus</i>, una bacteria de manantiales calientes. (La temperatura de alineamiento depende de los cebadores.)</p>
      <p>La PCR se usa en diagnóstico, en ciencia forense (copiar ADN de una gota de sangre) y en clonación. La <b>PCR cuantitativa</b> mide cuánto blanco tenía una muestra a partir del ciclo en que aparece el producto; la <b>RT-PCR</b> primero copia ARN a ADN, como en las pruebas para virus de ARN.</p>`,
    cam: { target: [ST.pcr, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'copies', look: {}, scene: 'pcr',
    fig: "Se duplica en cada ciclo",
  },
  {
    kicker: '8.3', title: "Electroforesis en gel", sub: "ordenar el ADN por tamaño",
    body: `
      <p class="lede">El ADN tiene carga negativa a lo largo de su esqueleto de fosfato, así que en un campo eléctrico se mueve hacia el electrodo positivo. Empujados a través de un gel de agarosa, los fragmentos cortos avanzan más rápido que los largos.</p>
      <p>La distancia que recorre un fragmento disminuye aproximadamente con el logaritmo de su longitud, así que una <b>escalera</b> de tamaños conocidos en un carril da los tamaños de los demás. Las bandas se ven con un colorante que se une al ADN y brilla bajo luz UV o azul.</p>
      <p>En la figura, un fragmento hipotético de ${n0(M.INSERT.length)} pb tiene sitios EcoRI a ${M.INSERT.sites.map(n0).join(' and ')} pb de un extremo. Sin cortar, corre como una banda; cortado, como tres: ${M.FRAGMENTS.join(', ')} pb, que suman ${n0(M.INSERT.length)}. Mapear dónde cortan las enzimas es hacer un <b>mapa de restricción</b>.</p>
      <p>Un <b>Southern blot</b> (Edwin Southern, 1975) transfiere el ADN del gel a una membrana y encuentra una secuencia entre ellas con una sonda marcada que se aparea con ella; lo mismo con ARN es un Northern blot, y con proteínas y anticuerpos, un Western blot. La <b>huella genética</b> compara las longitudes de secuencias repetidas que varían de una persona a otra; los laboratorios forenses ahora amplifican repeticiones cortas en tándem por PCR.</p>`,
    cam: { target: [ST.gel, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'gelDigest', look: {}, scene: 'gel',
    fig: "Una escalera, un fragmento, una digestión",
  },
  {
    kicker: '8.4', title: "Secuenciación del ADN", sub: "de Sanger al genoma humano",
    body: `
      <p class="lede">El método de Frederick Sanger de 1977 hace copias de un molde que se detienen en cada posición y luego las ordena por longitud.</p>
      <p>La reacción tiene un cebador, ADN polimerasa, los cuatro nucleótidos normales y un poco de cada <b>didesoxinucleótido</b> (ddNTP). A un ddNTP le falta el OH en 3′ al que debe unirse el siguiente nucleótido, así que donde se añade uno, la cadena termina. Cada cadena termina en un ddNTP de la base que pedía el molde en ese lugar, y con suficientes cadenas se forman todas las longitudes.</p>
      <p>Cada ddNTP lleva su propio colorante fluorescente. Un capilar ordena las cadenas por longitud, de la más corta a la más larga, y un detector lee el colorante de cada una: los colores, en orden, son la secuencia, 5′→3′. En la figura las cadenas leen ${M.READ}. Una corrida lee unas 700 a 1,000 bases.</p>
      <p>El Proyecto Genoma Humano usó la secuenciación de Sanger y se declaró completo en 2003, con cerca de 8% aún faltante; la primera secuencia sin huecos llegó en 2022. Los métodos de <b>nueva generación</b> leen cientos de millones de fragmentos cortos a la vez, y los de <b>lecturas largas</b> (moléculas individuales, decenas de miles de bases) abarcan las repeticiones; las lecturas que se traslapan se ensamblan por computadora.</p>`,
    cam: { target: [ST.sanger, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'fragments', look: {}, scene: 'sanger',
    fig: "Todas las longitudes, ordenadas",
  },
  {
    kicker: '8.5', title: "Genomas", sub: "lo que muestran las secuencias",
    body: `
      <p class="lede">Los genomas secuenciados van desde menos de 200,000 pb en algunas bacterias simbióticas hasta más de 100 mil millones en algunas plantas. El tamaño dice poco sobre la complejidad.</p>
      <table class="data">
        <tr><th>organismo</th><th>genoma</th><th>genes que codifican proteínas</th></tr>
        ${M.GENOMES.map(g => `<tr><td>${g.name === 'E. coli' ? "<i>E. coli</i>" : g.name}</td><td>${M.sizeLabel(g.bp)}</td><td>cerca de ${n0(g.genes)}</td></tr>`).join('')}
      </table>
      <p>Un nematodo tiene casi tantos genes como una persona, y una planta de mostaza tiene más. Que el tamaño del genoma no siga a la complejidad es la <b>paradoja del valor C</b>: la mayor parte de la diferencia es ADN no codificante. Solo alrededor del ${Math.round(M.HUMAN.coding * 1000) / 10}% del genoma humano codifica proteínas; casi la mitad desciende de <b>elementos transponibles</b>. El resto incluye intrones, regiones reguladoras, genes de ARN y repeticiones en los centrómeros y los telómeros.</p>
      <p>Comparar genomas muestra qué secuencias ha conservado la evolución y, por tanto, cuáles importan. Los genomas de dos personas difieren en cerca de 1 base de cada ${n0(M.HUMAN.snpEvery)}, sobre todo en <b>polimorfismos de un solo nucleótido</b> (SNP). Un <b>estudio de asociación del genoma completo</b> analiza cientos de miles de SNP en busca de los más comunes en personas con un rasgo o una enfermedad; en rasgos cuantitativos como la estatura encuentra miles, cada uno de efecto pequeño (7.7). La <b>transcriptómica</b> y la <b>proteómica</b> examinan todos los ARN y todas las proteínas de una célula.</p>`,
    cam: { target: [ST.genome, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'geneCount', look: {}, scene: 'genome',
    fig: "Tamaño frente a genes",
  },
  {
    kicker: '8.6', title: "CRISPR y edición del genoma", sub: "un sistema inmunitario bacteriano, con un nuevo uso",
    body: `
      <p class="lede">Las bacterias guardan fragmentos de ADN viral entre repeticiones de su genoma (CRISPR). Sus copias de ARN guían a una nucleasa, Cas9, para cortar el virus correspondiente cuando regresa.</p>
      <p>En 2012, Jennifer Doudna y Emmanuelle Charpentier mostraron que Cas9 se puede programar con un solo <b>ARN guía</b> para cortar cualquier ADN elegido (Premio Nobel de Química, 2020). Las ${M.CRISPR.guide} bases de la guía se aparean con el blanco; el corte también necesita un <b>PAM</b>, NGG, justo después del blanco en la cadena con la que la guía no se aparea. Cas9 corta ambas cadenas ${M.CRISPR.cutFromPam} pb antes del PAM y deja extremos romos.</p>
      <p>Luego la célula repara la ruptura (6.4). La <b>unión de extremos no homólogos</b> suele añadir o perder unas pocas bases; en una secuencia codificante eso casi siempre desplaza el marco de lectura e inactiva el gen, como en la figura. Si se aporta una plantilla de reparación con el cambio deseado, la <b>reparación dirigida por homología</b> puede copiarla. Variantes más nuevas cambian una sola base sin cortar las dos cadenas (edición de bases).</p>
      <p>Los usos van desde inactivar genes en organismos de investigación hasta cultivos y medicina. La primera terapia CRISPR aprobada (2023) trata la anemia falciforme (6.1) no corrigiendo la mutación, sino interrumpiendo un potenciador del gen <i>BCL11A</i> en las células madre de la sangre, lo que vuelve a activar la hemoglobina fetal. Editar embriones, cuyos cambios se heredarían, plantea cuestiones éticas que siguen sin resolverse.</p>`,
    cam: { target: [ST.crispr, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'cas9', look: {}, scene: 'crispr',
    fig: "Encontrar, cortar, reparar",
  },
];

export const PLATES = {
  leftEnd: { text: "El fragmento izquierdo tras el corte de EcoRI. Su cadena inferior se extiende más allá de la superior: un extremo protuberante de cadena sencilla.", facts: () => [['site', M.ECORI.site], ['overhang', `5′ ${M.OVERHANG}`]] },
  rightEnd: { text: "El fragmento derecho. Su cadena superior comienza con el extremo protuberante que puede aparearse con cualquier otro extremo de EcoRI.", facts: () => [['overhang', `5′ ${M.OVERHANG}`], ["esperado cada", `${n0(M.EXPECT_EVERY)} bp`]] },
  ecoRI: { text: "EcoRI, un dímero: se une al palíndromo y corta cada cadena entre G y A.", facts: () => [['site', `${M.ECORI.site}, corta G^AATTC`], ['palindrome', M.PALINDROME ? 'yes' : 'no']] },
  template: { text: "La molécula de la que partió la PCR (azul). Permanece en el tubo y se copia en cada ciclo.", facts: () => [["copias tras 30 ciclos", n0(M.COPIES_30)]] },
  copies: { text: "Copias: cada una tiene una cadena más antigua (tinta) y otra hecha en un ciclo posterior (rojo).", facts: s => { const S = M.pcrState(s.c); return [['cycle', `${S.n}`], ['copies', `${M.copies(S.n)}`]]; } },
  gelLadder: { text: "Una escalera de fragmentos de tamaño conocido, para leer los demás.", facts: () => [["tamaños, pb", M.LADDER.join(', ')]] },
  gelUncut: { text: "El fragmento sin cortar: una banda.", facts: () => [['size', `${n0(M.INSERT.length)} bp`]] },
  gelDigest: { text: "El fragmento cortado con EcoRI: tres bandas, la más pequeña es la que llega más lejos.", facts: () => [["fragmentos, pb", M.FRAGMENTS.join(', ')], ['sum', n0(M.FRAGMENTS.reduce((a, b) => a + b, 0))]] },
  primer: { text: "El cebador desde el que parte cada cadena.", facts: () => [['chains', `${M.READ.length}`]] },
  fragments: { text: "Cadenas de todas las longitudes, cada una terminada en una base didesoxi marcada con colorante. Ordenadas, sus últimas bases deletrean la secuencia.", facts: () => [['read', `5′-${M.READ}-3′`]] },
  genomeSize: { text: "Tamaños de genoma en una escala donde cada línea es diez veces la anterior.", facts: () => M.GENOMES.map(g => [g.name, M.sizeLabel(g.bp)]) },
  geneCount: { text: "Genes que codifican proteínas, aproximadamente. El tamaño y el número de genes no coinciden.", facts: () => M.GENOMES.map(g => [g.name, `~${n0(g.genes)}`]) },
  target: { text: "El ADN que se va a editar: el blanco de 20 pb que coincide con la guía, y luego el PAM.", facts: () => [['target', M.TARGET], ['PAM', M.PAM]] },
  guide: { text: "Las 20 bases del ARN guía, que se aparean con la cadena blanco.", facts: () => [['length', `${M.CRISPR.guide} nt`]] },
  cas9: { text: "Cas9 sujetando la guía. Necesita el PAM para unirse y luego corta ambas cadenas.", facts: () => [['PAM', 'NGG'], ['cut', `${M.CRISPR.cutFromPam} pb antes del PAM, extremos romos`]] },
  indel: { text: "Un par de bases extra añadido al unir los extremos: en un gen, un cambio del marco de lectura.", facts: s => [['stage', M.CR_STAGES[M.crStage(s.c)][1]]] },
};
