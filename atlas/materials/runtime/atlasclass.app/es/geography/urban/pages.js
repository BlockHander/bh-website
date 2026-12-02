// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST, mapAt } from './world.js';

const n = x => x.toLocaleString('en-US'), pc = x => `${Math.round(x)}%`, mil = v => `${v.toFixed(1)} million`;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const W = M.WORLD, G = M.GRAV, gAB = M.gravity(G.a.p, G.b.p, G.dAB), gAC = M.gravity(G.a.p, G.c.p, G.dAC);
const det = M.change(M.DETROIT, 1950, 2020), hou = M.change(M.HOUSTON, 1950, 2020);
const model = k => M.modelOf(k);
const zoneList = k => [...new Set(model(k).zones.map(z => z.short))].join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Ciudades y uso urbano del suelo", sub: "modelos de ciudad, densidad y sostenibilidad",
    body: `
      <p class="lede">En 1950, el ${val(W, 1950)}% de la población mundial vivía en ciudades y pueblos. En 2018 era el ${val(W, 2018)}%, y las Naciones Unidas proyectan ${val(W, 2050)}% para 2050: la población urbana pasó de ${n(Math.round(M.URBAN_POP[1950] * 1000))} millones a ${M.URBAN_POP[2018]} mil millones en menos de setenta años (ONU, <i>World Urbanization Prospects 2018</i>).</p>
      <p>La unidad plantea cuatro preguntas. <b>Por qué crecen las ciudades donde crecen</b>: su sitio y su situación, las cunas donde surgieron las primeras ciudades y las fuerzas (excedentes agrícolas, industria, transporte, comercio) que atraen a la gente. <b>Cómo se relacionan las ciudades entre sí</b>: la jerarquía de las ciudades mundiales, la regla de rango-tamaño y las ciudades primadas, y la teoría de los lugares centrales. <b>Cómo está organizada una ciudad por dentro</b>: los modelos de zonas concéntricas, de sectores, de múltiples núcleos y galáctico, los modelos de las ciudades latinoamericanas, africanas y del Sudeste Asiático, y la teoría de la renta de oferta que los sustenta. Y <b>qué sale mal y cómo responden las ciudades</b>: la expansión dispersa, la segregación, la gentrificación, los asentamientos informales, la contaminación y la planeación que busca hacer sostenibles las ciudades.</p>
      <p>La figura es una ciudad (hipotética) que crece con el mundo: sus manzanas se construyen hasta un radio que sigue la proporción urbana mundial, de 1950 a 2050, con los edificios más altos en el centro, donde el suelo cuesta más. ${red("Rojo")} es el distrito central de negocios; ${blue('blue')}, dos líneas de tren que lo cruzan.</p>
      <table class="data">
        <tr><th>tema</th><th></th></tr>
        <tr><td>6.1</td><td>El origen y las influencias de la urbanización</td></tr>
        <tr><td>6.2</td><td>Ciudades de todo el mundo</td></tr>
        <tr><td>6.3</td><td>Ciudades y globalización</td></tr>
        <tr><td>6.4</td><td>El tamaño y la distribución de las ciudades</td></tr>
        <tr><td>6.5</td><td>La estructura interna de las ciudades</td></tr>
        <tr><td>6.6</td><td>Densidad y uso del suelo</td></tr>
        <tr><td>6.7</td><td>Infraestructura</td></tr>
        <tr><td>6.8</td><td>Sostenibilidad urbana</td></tr>
        <tr><td>6.9</td><td>Datos urbanos</td></tr>
        <tr><td>6.10</td><td>Retos de los cambios urbanos</td></tr>
        <tr><td>6.11</td><td>Retos de la sostenibilidad urbana</td></tr>
      </table>
      <p>La unidad 6 representa entre el 12 y el 17% del examen AP.</p>`,
    cam: { target: [ST.cover, 0.8, 0.8], az: 0, el: 36, dist: 36 }, lit: 'cbd', look: {}, scene: 'cover',
    fig: "Una ciudad que crece con el mundo",
  },
  {
    kicker: '6.1', title: "El origen y las influencias de la urbanización", sub: "sitio, situación y las primeras ciudades",
    body: `
      <p class="lede">Toda ciudad tiene un <b>sitio</b>, el carácter físico del lugar donde se levanta, y una <b>situación</b>, su ubicación con respecto a otros lugares. Ambos explican por qué una ciudad empezó donde empezó y por qué creció o se desvaneció.</p>
      <p>El <b>sitio</b> es el terreno mismo: relieve, agua, suelo, clima, facilidad de defensa. París empezó en la Île de la Cité, una isla del Sena fácil de defender y de cruzar; Nueva York tiene uno de los grandes puertos naturales del mundo. La <b>situación</b> es la conexión: entre qué está la ciudad. Singapur controla el estrecho de Malaca, entre el océano Índico y el mar de China Meridional; la situación de Nueva York cambió en 1825, cuando el canal de Erie unió su puerto con los Grandes Lagos. Un buen sitio puede perder valor cuando cambia la situación (un puerto fluvial que el ferrocarril dejó de lado), y una ciudad puede rehacer su sitio (Chicago elevó sus calles; Dubái construyó islas).</p>
      <p><b>Las primeras cunas urbanas.</b> Las ciudades surgieron donde la agricultura produjo un <b>excedente</b>: alimento suficiente para que algunas personas dejaran los campos para gobernar, rendir culto, comerciar, fabricar cosas y combatir. El excedente sostuvo la <b>estratificación social</b> (sacerdotes, gobernantes, soldados, artesanos), y las ciudades fueron centros de religión, gobierno, defensa e intercambio. El CED menciona seis cunas:</p>
      <table class="data">
        <tr><th>cuna</th><th>una ciudad temprana</th><th>hacia</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.name}</td><td>${h.city}</td><td>${M.bce(h.y)}</td></tr>`).join('')}
      </table>
      <p>(Las fechas son aproximadas y se discuten: los arqueólogos fechan de manera distinta los primeros asentamientos parecidos a ciudades.) Cuatro de las seis crecieron en grandes ríos (agua, limo, transporte); Caral creció en un valle desértico cerca del Pacífico, alimentada por el mar y por el riego.</p>
      <p><b>Qué impulsa la urbanización desde entonces.</b> La Revolución Industrial atrajo a la gente del campo a las ciudades fabriles, y la maquinaria agrícola la sacó de la tierra. Cada nueva tecnología de <b>transporte</b> transformó las ciudades: las ciudades peatonales eran compactas; los tranvías y el tren de cercanías les permitieron estirarse a lo largo de las líneas; el automóvil y las autopistas les permitieron extenderse en todas direcciones. La <b>comunicación</b> (el telégrafo, el teléfono, internet) permitió separar las oficinas de las fábricas y las sedes de las sucursales. Las ciudades crecen por <b>migración del campo a la ciudad</b> y por crecimiento natural, y ganan o pierden habitantes según su economía prospere o decaiga; la función de una ciudad cambia con el tiempo, como cuando un pueblo textil se vuelve pueblo universitario o un puerto se vuelve ciudad turística.</p>
      <p>La figura: ${blue('rivers')} y ${red("primeras cunas urbanas")}, cada una surgiendo en su fecha.</p>`,
    cam: { target: mapAt('hearth', 13, 10), az: 0, el: 62, dist: 86 }, lit: 'hearths', look: {}, scene: 'hearth',
    fig: "Las primeras cunas urbanas",
  },
  {
    kicker: '6.2', title: "Ciudades de todo el mundo", sub: "megaciudades, suburbios y ciudades periféricas",
    body: `
      <p class="lede">La urbanización es el aumento de la proporción de personas que viven en ciudades. Es alta y lenta en el mundo desarrollado, y menor pero rápida en el mundo en desarrollo, donde ocurre hoy la mayor parte del crecimiento urbano del planeta.</p>
      <table class="data">
        <tr><th>región, 2018</th><th>urbana</th></tr>
        ${M.REGIONS.map(r => `<tr><td>${r.name}</td><td>${r.u}%</td></tr>`).join('')}
        <tr><td>mundo (1950 · 2018 · 2050 proyectado)</td><td>${val(W, 1950)} · ${val(W, 2018)} · ${val(W, 2050)}%</td></tr>
      </table>
      <p>(ONU, <i>World Urbanization Prospects 2018</i>; Asia aparece como “casi 50%”.) Solo India, China y Nigeria sumarían, según las proyecciones, el ${M.GROWTH.share}% del crecimiento urbano mundial entre 2018 y 2050: ${M.GROWTH.india} millones, ${M.GROWTH.china} millones y ${M.GROWTH.nigeria} millones de nuevos habitantes de ciudades.</p>
      <p><b>Megaciudades y metaciudades.</b> Una <b>megaciudad</b> tiene ${M.MEGACITIES.min} millones de habitantes o más; una <b>metaciudad</b>, término de ONU-Hábitat, tiene más de 20 millones. En 2018 había ${M.MEGACITIES[2018]} megaciudades, y se proyecta que serán ${M.MEGACITIES[2030]} en 2030, la mayoría en el mundo en desarrollo. Aun así, ${M.UNDER500K} de todos los habitantes urbanos viven en asentamientos de menos de 500,000.</p>
      <table class="data">
        <tr><th>mayores aglomeraciones urbanas</th><th>2018</th><th>2030 (proyectado)</th></tr>
        ${M.MEGA.map(c => `<tr><td>${c.name}</td><td>${c.p18.toFixed(1)}</td><td>${c.p30.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>(Millones; WUP 2018 de la ONU.) Se proyecta que la población de Tokio disminuya a medida que Japón envejece, y que Delhi se convierta en la ciudad más grande del mundo hacia 2028. Las megaciudades crecen más rápido donde el crecimiento natural es alto y llegan migrantes del campo, a menudo más rápido que la vivienda, el empleo y la infraestructura.</p>
      <p><b>Suburbanización.</b> En Estados Unidos, después de la Segunda Guerra Mundial, las hipotecas aseguradas por el gobierno federal, la Ley GI, los autos baratos y las autopistas interestatales (autorizadas en 1956) permitieron que millones de personas se mudaran a los <b>suburbios</b>, comunidades residenciales de menor densidad fuera de la ciudad central. Los suburbios se convirtieron en nuevas formas. Las <b>ciudades periféricas</b> (edge cities, término de Joel Garreau, 1991) son concentraciones de oficinas y comercios en los nudos de las autopistas en las afueras, con más empleos que dormitorios (Tysons, Virginia). Los <b>boomburbs</b> (término de Robert Lang) son suburbios de más de 100,000 habitantes que siguieron creciendo rápido durante décadas (Mesa, Arizona; Plano, Texas). Los <b>exurbios</b> están más allá de los suburbios: lugares de aspecto rural desde los que la gente se traslada diariamente al área metropolitana.</p>
      <p>La figura: cada región elevada según su ${red("proporción urbana")}, y ${blue("diez ciudades más grandes")} como columnas, que crecen de 2018 a sus proyecciones para 2030.</p>`,
    cam: { target: mapAt('urban', 12, 2), az: 0, el: 62, dist: 96 }, lit: 'megacities', look: {}, scene: 'urban',
    fig: "Proporción urbana por región y las ciudades más grandes",
  },
  {
    kicker: '6.3', title: "Ciudades y globalización", sub: "ciudades mundiales y su jerarquía",
    body: `
      <p class="lede">La globalización ha convertido a algunas ciudades en <b>ciudades mundiales</b> (o <b>ciudades globales</b>): centros de mando y control de la economía mundial, más ligadas entre sí que a los países que las rodean.</p>
      <p>El libro de Saskia Sassen, <i>The Global City</i> (1991), nombró las tres primeras: <b>Nueva York, Londres y Tokio</b>. Lo que las hace no es el tamaño sino la <b>función</b>: sedes de corporaciones transnacionales, bolsas de valores y bancos, y los <b>servicios avanzados a las empresas</b> (finanzas, derecho, contabilidad, publicidad, consultoría) que atienden a las corporaciones de todo el mundo. También son centros de transporte (los aeropuertos más activos), comunicación, medios, investigación y cultura, y atraen talento y capital de todas partes.</p>
      <p><b>Una jerarquía.</b> La red de investigación Globalization and World Cities (GaWC) clasifica las ciudades según cuántas de las principales empresas de servicios tienen oficinas ahí y de qué tamaño. Su clasificación de ${M.GAWC.year} de ${M.GAWC.cities} ciudades:</p>
      <table class="data">
        <tr><th>nivel</th><th>ciudades</th></tr>
        ${M.TIERS.map(t => `<tr><td>${t}</td><td>${M.tierOf(t).join(', ')}</td></tr>`).join('')}
      </table>
      <p>Debajo de las ciudades alfa vienen las ciudades beta y gamma, centros regionales que conectan a sus países con la red. La jerarquía no coincide con la población: Lagos, Daca y Karachi son megaciudades, pero quedan más abajo en la clasificación de GaWC, mientras que Bruselas y Fráncfort, mucho más pequeñas, figuran como ciudades alfa.</p>
      <p><b>Efectos.</b> Las ciudades mundiales ganan inversión, empleos bien pagados e influencia, y con ellos costos de vivienda altos y una fuerte desigualdad entre los trabajadores financieros y los trabajadores de servicios (limpieza, cocina, conducción) que la economía también necesita. Las decisiones tomadas en unas cuantas ciudades influyen en fábricas y granjas de la periferia, lo que vincula a las ciudades mundiales con las relaciones <b>centro–periferia</b> (Unidad 7).</p>
      <p>La figura: ${red("ciudades mundiales")} de GaWC ${M.GAWC.year} (en rojo Alpha++ y Alpha+, en gris Alpha), más altas según el nivel, y ${blue('flows')} entre las de arriba.</p>`,
    cam: { target: mapAt('global', 12, 6), az: 0, el: 62, dist: 92 }, lit: 'alpha', look: {}, scene: 'global',
    fig: "Ciudades mundiales, GaWC 2020",
  },
  {
    kicker: '6.4', title: "El tamaño y la distribución de las ciudades", sub: "rango-tamaño, primacía, gravedad y lugares centrales",
    body: `
      <p class="lede">Las ciudades no están repartidas al azar. Los geógrafos usan unos cuantos modelos para describir cómo se comparan sus tamaños y cómo están espaciadas.</p>
      <p><b>La regla de rango-tamaño.</b> En un país cuyas ciudades la cumplen, la <i>n</i>-ésima ciudad más grande tiene 1/<i>n</i> de la población de la mayor: la segunda, la mitad; la tercera, un tercio, y así sucesivamente. Describe países grandes, urbanizados desde hace mucho y con economías integradas, como Estados Unidos:</p>
      <table class="data">
        <tr><th>rango</th><th>área metropolitana, 2020</th><th>millones</th><th>predice la regla</th></tr>
        ${M.MSA.map(([c, p], i) => `<tr><td>${i + 1}</td><td>${c}</td><td>${p.toFixed(2)}</td><td>${M.rankSize(i + 1).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>(Oficina del Censo de EE. UU., áreas estadísticas metropolitanas.) El ajuste es aproximado: Los Ángeles y Chicago son más grandes de lo que predice la regla, y los lugares 6–9 son casi iguales.</p>
      <p><b>La regla de la ciudad primada.</b> En algunos países la ciudad más grande tiene más del doble del tamaño de la siguiente y domina la economía, la política y la cultura del país: una <b>ciudad primada</b> (Mark Jefferson, 1939). En 2011, el Gran Londres tenía ${PRIM(0)} millones de habitantes, ${M.primacy.toFixed(1)} veces los ${PRIM(1)} millones del Gran Mánchester (ONS, áreas urbanizadas). París, Bangkok, Lima y la Ciudad de México son otros ejemplos. La primacía suele darse cuando la capital fue también el puerto colonial, o en un Estado muy centralizado.</p>
      <p><b>El modelo gravitacional.</b> La interacción entre dos lugares (viajes, llamadas, comercio, migración) es proporcional al producto de sus poblaciones e inversamente proporcional al cuadrado de la distancia entre ellos: <i>I</i> ∝ <i>P</i><sub>1</sub><i>P</i><sub>2</sub> / <i>d</i><sup>2</sup>. Toma una ciudad hipotética ${G.a.name} (${n(G.a.p)}): el pueblo ${G.b.name} (${n(G.b.p)}) está a ${G.dAB} km y la ciudad ${G.c.name} (${n(G.c.p)}) a ${G.dAC} km. ${G.a.name}–${G.c.name} tiene el doble del producto de las poblaciones, pero cuatro veces el cuadrado de la distancia, así que ${G.a.name}–${G.b.name} interactúa ${(gAB / gAC).toFixed(0)} veces más. Los comerciantes y los planificadores lo usan para ubicar tiendas y caminos.</p>
      <p>La <b>teoría de los lugares centrales</b> (Walter Christaller, 1933) explica el tamaño y el espaciamiento de los asentamientos como mercados. Cada <b>lugar central</b> vende bienes y servicios al área que lo rodea. El <b>umbral</b> de un bien es el número mínimo de clientes necesario para sostenerlo; su <b>alcance</b> es la distancia máxima que la gente recorrerá para comprarlo. Los bienes de orden bajo (gasolina, abarrotes) tienen umbrales y alcances pequeños, así que los pueblos que los venden son muchos y están cerca unos de otros; los bienes de orden alto (un hospital, un estadio, una tienda departamental) necesitan muchos clientes y la gente viaja lejos por ellos, así que las ciudades que los ofrecen son pocas y están lejos unas de otras. En una llanura plana y poblada de manera uniforme, las áreas de mercado se acomodan en <b>hexágonos</b> (los círculos dejarían huecos o se traslaparían), anidados en una jerarquía. Los paisajes reales no son uniformes, así que el patrón es más claro en llanuras como el Medio Oeste de Estados Unidos o el sur de Alemania, donde trabajó Christaller.</p>
      <p>La figura: ${red("diez áreas metropolitanas más grandes de EE. UU.")} junto a ${blue("predicción de rango-tamaño")}, y la red de Christaller: ${red('city')}, sus ${blue('towns')} en las esquinas de su área de mercado, y aldeas en las esquinas de las suyas.</p>`,
    cam: { target: [ST.size - 0.4, 3.2, 0], az: 0, el: 12, dist: 62 }, lit: 'ranksize', look: {}, scene: 'size',
    fig: "Rango-tamaño y lugares centrales",
  },
  {
    kicker: '6.5', title: "La estructura interna de las ciudades", sub: "modelos del uso del suelo",
    body: `
      <p class="lede">Los modelos de estructura urbana simplifican cómo se usa el suelo dentro de las ciudades: dónde se ubican el comercio, la industria, los ricos y los pobres. Cada uno se trazó a partir de ciudades concretas en una época concreta, y cada uno tiene límites.</p>
      <p>La <b>teoría de la renta de oferta</b> sustenta a todos: el suelo cercano al centro es el más accesible y por tanto el más valioso, y cada usuario puja por él según cuánto gana con el acceso. El comercio supera en puja a la vivienda cerca del centro; la vivienda supera a la agricultura más lejos (la página siguiente lo dibuja). Así, el valor del suelo, la altura de los edificios y la densidad disminuyen con la distancia al distrito central de negocios.</p>
      <p>El <b>modelo de zonas concéntricas</b> (Ernest Burgess, 1925, a partir de Chicago): cinco anillos: ${zoneList('burgess')}. Las ciudades crecen hacia afuera a medida que cada zona invade la siguiente. Se ajusta a las ciudades estadounidenses de la era industrial, pero ninguna ciudad real es un conjunto de anillos perfectos, y no considera las rutas de transporte ni el terreno.</p>
      <p>El <b>modelo de sectores</b> (Homer Hoyt, 1939): el uso del suelo crece en cuñas a lo largo de las rutas de transporte. La industria sigue la vía del tren; la vivienda de clase alta sigue hacia afuera los mejores terrenos y vialidades, y la de clase baja queda junto a la industria. Añade dirección a los anillos de Burgess, pero sigue teniendo un solo centro.</p>
      <p>El <b>modelo de múltiples núcleos</b> (Chauncy Harris y Edward Ullman, 1945): una ciudad tiene varios centros, cada uno con su propia actividad (un puerto, una universidad, un distrito comercial periférico, un suburbio industrial), porque algunas actividades se atraen entre sí y otras se repelen. Se ajusta mejor a la ciudad de la era del automóvil.</p>
      <p>El <b>modelo de ciudad galáctica o periférica</b> (Harris, 1997): la metrópoli moderna es una ciudad central rodeada por un <b>anillo periférico</b> (beltway), con <b>ciudades periféricas</b> de oficinas, centros comerciales y hoteles en sus nudos, conectadas entre sí por autopistas y no con el antiguo distrito central de negocios.</p>
      <p>El <b>modelo de ciudad latinoamericana</b> (Ernst Griffin y Larry Ford, 1980): un distrito central animado y un mercado, con un <b>eje comercial</b> que sale de él, flanqueado por el <b>sector residencial de élite</b>, donde los ricos viven cerca del centro. Lo rodean anillos de calidad decreciente: la zona de madurez, la zona de acreción <i>in situ</i> (casas que todavía se mejoran) y, en el borde, la zona de <b>asentamientos irregulares periféricos</b>. Un <b>sector marginado</b>, el terreno más pobre (una barranca, un basurero, una vía de tren), llega hasta el centro; un <b>periférico</b> (anillo periférico) y los parques industriales se añadieron en la revisión de Ford de 1996. El patrón refleja la planeación colonial en torno a una plaza central.</p>
      <p>El <b>modelo de ciudad africana</b> (Harm de Blij): tres centros de negocios, uno colonial (rascacielos, bancos), uno tradicional (edificios bajos, comercio más antiguo) y una zona de mercado al aire libre, rodeados de barrios étnicos y mixtos, una zona minera e industrial, y ciudades satélite informales en el borde. Refleja ciudades coloniales construidas junto a otras africanas más antiguas.</p>
      <p>El <b>modelo de ciudad del Sudeste Asiático</b> (Terence McGee, 1967): se organiza en torno a la <b>zona portuaria</b> colonial, con una zona comercial occidental, una zona comercial extranjera (donde vivían y trabajaban los comerciantes chinos), una zona gubernamental, áreas residenciales de clase alta, suburbios nuevos y áreas de asentamientos irregulares, y horticultura comercial en el borde, sin un distrito central de negocios propio.</p>
      <p><b>Límites.</b> Todos los modelos son estáticos y se trazaron a partir de pocas ciudades; subestiman los efectos del terreno, de la planeación gubernamental, de la cultura y de la globalización; y los norteamericanos se trazaron antes de que los suburbios, las ciudades periféricas y la gentrificación transformaran esas ciudades.</p>
      <p>La figura: siete modelos, que se muestran uno tras otro en un solo tablero: ${red('red')} el comercio, ${blue('blue')} la vivienda más rica, y en gris la industria, el sector marginado y los asentamientos irregulares; las alturas bajan al alejarse de los centros de actividad.</p>`,
    cam: { target: [ST.models, 0, 0.8], az: 0, el: 52, dist: 34 }, lit: 'burgess', look: {}, scene: 'models',
    fig: "Siete modelos de la ciudad",
  },
  {
    kicker: '6.6', title: "Densidad y uso del suelo", sub: "renta de oferta, densidad y expansión dispersa",
    body: `
      <p class="lede">La densidad residencial, el número de viviendas en una cierta área de terreno, varía dentro de una ciudad y entre ciudades, y determina cómo vive la gente, cómo se desplaza y cómo usa el suelo.</p>
      <p><b>La renta de oferta a lo largo de un corte.</b> En la figura (rentas hipotéticas), el comercio pagará ${M.BID[0].a} por el suelo en el centro, pero su oferta cae ${M.BID[0].b} por km, porque las oficinas y las tiendas dependen del acceso. La vivienda paga menos en el centro (${M.BID[1].a}), pero su oferta cae más despacio (${M.BID[1].b} por km); la agricultura paga poco en cualquier parte (${M.BID[2].a}, y cae ${M.BID[2].b} por km). Cada parcela se la queda quien más ofrece: el comercio hasta ${M.D_CR.toFixed(2)} km, la vivienda hasta ${M.D_RA.toFixed(2)} km, y luego las granjas. La idea viene del modelo de von Thünen para las tierras de cultivo (Unidad 5), aplicado a la ciudad por William Alonso (1964).</p>
      <table class="data">
        <tr><th>densidad</th><th>vivienda típica</th><th>viviendas por hectárea (aprox.)</th></tr>
        ${M.DENS.map(d => `<tr><td>${d.key === 'high' ? 'high' : d.key === 'med' ? 'medium' : 'low'}</td><td>${d.type}</td><td>${d.du}</td></tr>`).join('')}
      </table>
      <p>La <b>alta densidad</b> (edificios de departamentos) se encuentra cerca del distrito central de negocios, en ciudades antiguas construidas antes de los autos y en ciudades donde el suelo es escaso o caro (Hong Kong, Bombay); favorece el transporte público y caminar. La <b>densidad media</b> (casas en hilera, casas adosadas, dúplex) es típica de los suburbios interiores más antiguos. La <b>baja densidad</b> (casas unifamiliares independientes en su propio lote) predomina en los suburbios de Norteamérica, donde los autos, las autopistas y el suelo barato la hicieron posible.</p>
      <p>La <b>expansión urbana dispersa</b> (urban sprawl) es el crecimiento de una ciudad hacia el campo con baja densidad y dependiente del auto, que a menudo <b>salta</b> sobre terrenos sin urbanizar. Consume tierras de cultivo y hábitats, alarga los traslados, eleva el costo de calles y tuberías por hogar y separa los usos (las casas aquí, las tiendas allá, los empleos en otra parte).</p>
      <p><b>Respuestas.</b> Las políticas de <b>crecimiento inteligente</b> orientan el crecimiento hacia lugares compactos, de uso mixto y caminables cerca del transporte público, y protegen los terrenos abiertos. El <b>nuevo urbanismo</b> diseña los barrios como los pueblos antiguos: casas cercanas entre sí junto a la calle, porches, banquetas, un centro a distancia de caminata y tiendas, oficinas y viviendas mezcladas (Seaside, Florida, iniciada en 1981, es el ejemplo famoso). Los críticos dicen que los lugares del nuevo urbanismo pueden ser caros y que algunos son suburbios con un estilo anticuado.</p>
      <p>La figura: el corte desde el centro, ${red('commercial')} torres, ${blue('residential')} alta, media y baja densidad, luego granjas; detrás, las líneas de renta de oferta. El marcador encuentra a quien más ofrece mientras se mueve.</p>`,
    cam: { target: [ST.density, 2.2, -0.6], az: 0, el: 20, dist: 44 }, lit: 'bidrent', look: {}, scene: 'density',
    fig: "Renta de oferta y densidad",
  },
  {
    kicker: '6.7', title: "Infraestructura", sub: "los sistemas de los que vive una ciudad",
    body: `
      <p class="lede">La infraestructura es el conjunto de sistemas físicos de los que depende una ciudad: transporte (carreteras, ferrocarril, puertos, aeropuertos), agua y drenaje, electricidad y gas, y comunicaciones (redes de telefonía e internet). Su ubicación y su calidad determinan dónde vive la gente y adónde van las empresas.</p>
      <p><b>Transporte y desarrollo.</b> Una vía de tren o una autopista hace más accesible, y por tanto más valioso, el suelo cercano: el desarrollo se concentra en estaciones y nudos viales (las cuñas del modelo de sectores, las ciudades periféricas del modelo galáctico). El <b>desarrollo orientado al transporte</b> construye viviendas y oficinas densas a distancia de caminata de las estaciones. Un nuevo anillo periférico puede sacar oficinas y comercios del distrito central de negocios hacia la periferia.</p>
      <p><b>Agua, saneamiento y energía.</b> El agua limpia y el drenaje fueron los grandes logros de salud pública de las ciudades del siglo 19: el drenaje de Londres, construido después de los brotes de cólera y del “Gran Hedor” de 1858, ayudó a acabar con sus epidemias de cólera. Hoy muchas ciudades de rápido crecimiento no pueden ampliar sus tuberías tan rápido como llega la gente, por lo que los asentamientos informales a menudo carecen de agua corriente, drenaje o electricidad confiable; los habitantes compran agua a vendedores o comparten tomas públicas.</p>
      <p><b>Infraestructura y economía.</b> Una buena infraestructura atrae inversión y baja el costo de hacer negocios; una infraestructura mala o envejecida (calles congestionadas, tuberías que fallan, apagones) la ahuyenta. Importa quién paga: la infraestructura suele construirla el gobierno, a veces con socios privados, y las decisiones sobre dónde ubicarla pueden favorecer a unos barrios sobre otros: las autopistas de Estados Unidos construidas en las décadas de 1950 y 1960 a menudo atravesaron barrios afroamericanos.</p>
      <p><b>Comunicación.</b> El internet de alta velocidad importa hoy tanto como las carreteras para decidir dónde se ubican las oficinas y desde dónde se puede trabajar en casa; una <b>brecha digital</b> deja atrás a las áreas más pobres y rurales.</p>
      <p>La figura: una ciudad con ${red("línea de tren")} y trenes sobre las calles, y ${blue("tuberías principales de agua y drenaje")} debajo de ellas. Los edificios son más altos cerca de las estaciones.</p>`,
    cam: { target: [ST.infra, -0.2, 0.4], az: 0, el: 36, dist: 30 }, lit: 'rail', look: {}, scene: 'infra',
    fig: "Sobre y bajo las calles",
  },
  {
    kicker: '6.8', title: "Sostenibilidad urbana", sub: "crecimiento inteligente y sus límites",
    body: `
      <p class="lede">El diseño urbano sostenible busca satisfacer las necesidades de una ciudad sin agotar el suelo, el agua, la energía y el aire de los que depende su futuro. La mayoría de sus herramientas intentan hacer las ciudades más compactas, más mixtas y menos dependientes del auto.</p>
      <p><b>Las iniciativas de diseño</b> que menciona el CED:</p>
      <table class="data">
        <tr><th>iniciativa</th><th>qué hace</th></tr>
        <tr><td>desarrollo de uso mixto</td><td>viviendas, tiendas y oficinas en los mismos edificios o manzanas, para que los trayectos sean cortos</td></tr>
        <tr><td>caminabilidad</td><td>banquetas, manzanas cortas, destinos cercanos</td></tr>
        <tr><td>desarrollo orientado al transporte</td><td>construcción densa alrededor de las estaciones</td></tr>
        <tr><td>cinturones verdes</td><td>un anillo de terreno abierto protegido alrededor de una ciudad (el de Londres, de 1938, ampliado después de 1955)</td></tr>
        <tr><td>límites de crecimiento urbano</td><td>una línea más allá de la cual se limita el desarrollo (Portland, Oregón, desde 1979)</td></tr>
        <tr><td>ciudades de crecimiento lento</td><td>límites a los permisos o a la densidad para proteger el carácter y los servicios</td></tr>
        <tr><td>protección de tierras de cultivo</td><td>servidumbres de conservación, zonificación agrícola</td></tr>
      </table>
      <p><b>Suelo.</b> En la figura, los mismos ${M.HH} hogares (hipotéticos) ocupan ${M.land('sprawl').toFixed(0)} hectáreas dispersos en lotes grandes (${M.LOT.sprawl} ha cada uno, calles incluidas) y ${M.land('compact').toFixed(2)} hectáreas en manzanas compactas de uso mixto (${M.LOT.compact} ha cada uno), ${(M.LOT.sprawl / M.LOT.compact).toFixed(1)} veces menos, y dejan el resto como cinturón verde.</p>
      <p><b>Efectos, buenos y malos.</b> Las ciudades compactas y de uso mixto usan menos suelo y energía por persona y hacen que el transporte público funcione; pueden reducir el uso del auto y las emisiones. Pero limitar el suelo para construir eleva su precio: los cinturones verdes y los límites de crecimiento pueden encarecer la vivienda y empujar el crecimiento más allá de ellos (a los exurbios más allá del cinturón verde de Londres). Las políticas de crecimiento lento pueden excluir a los recién llegados y mantener rico un lugar. Los barrios revitalizados y caminables pueden atraer inversión y también desplazar a sus habitantes (6.10).</p>
      <p>La figura: los mismos hogares, ${M.HH} de ellos, ${red("en manzanas de uso mixto alrededor de una parada de transporte")} a la derecha, con ${blue('greenbelt')} a su alrededor, y dispersos en lotes grandes a la izquierda.</p>`,
    cam: { target: [ST.sustain, 0.2, 1.0], az: 0, el: 50, dist: 54 }, lit: 'smart', look: {}, scene: 'sustain',
    fig: "Expansión dispersa y crecimiento inteligente",
  },
  {
    kicker: '6.9', title: "Datos urbanos", sub: "contar y describir las ciudades",
    body: `
      <p class="lede">Los geógrafos analizan el cambio urbano con dos tipos de datos: datos cuantitativos, que se pueden contar y mapear, y datos cualitativos, que registran cómo vive la gente un lugar.</p>
      <p><b>Datos cuantitativos.</b> El censo de Estados Unidos, que se levanta cada diez años desde 1790, cuenta a cada residente por edad, raza, hogar y vivienda; se publica por manzanas, por <b>secciones censales</b> (barrios de unos pocos miles de personas) y por ciudades, de modo que el cambio se puede comparar en el tiempo y mapear. La Encuesta sobre la Comunidad Estadounidense (American Community Survey) añade estimaciones anuales de ingresos, traslados al trabajo, educación y renta a partir de una muestra. Otros datos: permisos de construcción, valor de las propiedades, delitos, usuarios del transporte público, imágenes de satélite de la superficie urbanizada.</p>
      <table class="data">
        <tr><th>censo</th>${M.DETROIT.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Detroit</td>${M.DETROIT.map(([, p]) => `<td>${(p / 1e6).toFixed(2)}</td>`).join('')}</tr>
        <tr><td>Houston</td>${M.HOUSTON.map(([, p]) => `<td>${(p / 1e6).toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>(Millones, ciudad propiamente dicha; Oficina del Censo de EE. UU.) Entre 1950 y 2020, Detroit perdió ${pc(-det)} de su población mientras que Houston creció ${pc(hou)}. Los números muestran <i>qué</i> cambió; explicar <i>por qué</i> exige más: la industria automotriz de Detroit despidió trabajadores y trasladó plantas, y sus habitantes (primero sobre todo familias blancas, luego familias afroamericanas de clase media) se fueron a los suburbios; Houston creció con el petróleo, el puerto y la medicina, en un estado del Cinturón del Sol (Sun Belt), y siguió anexando sus suburbios, de modo que sus límites municipales crecieron con ella. Este último punto es una advertencia sobre los datos: los límites oficiales de una ciudad pueden cambiar, así que la ciudad propiamente dicha y el área metropolitana cuentan historias distintas.</p>
      <p>Los <b>datos cualitativos</b> provienen de entrevistas, observación de campo, fotografías, historias orales y mapas que los habitantes dibujan de sus propios barrios. Pueden mostrar cómo se vive la gentrificación entre los residentes de toda la vida, o por qué la gente elige un barrio, algo que una tabla censal no puede.</p>
      <p><b>Usar bien los datos.</b> La escala importa (el promedio de una ciudad puede ocultar secciones muy distintas); las categorías cambian de un censo a otro; y las muestras tienen márgenes de error. Los datos pueden respaldar políticas: dónde construir transporte público, qué barrios necesitan inversión.</p>
      <p>La figura: los conteos censales de ${red("Detroit")} y ${blue("Houston")}, 1950–2020.</p>`,
    cam: { target: [ST.data - 0.2, 3.0, 0], az: 0, el: 4, dist: 38 }, lit: 'detroit', look: {}, scene: 'data',
    fig: "Dos ciudades según el censo",
  },
  {
    kicker: '6.10', title: "Retos de los cambios urbanos", sub: "segregación, gentrificación y asentamientos informales",
    body: `
      <p class="lede">A medida que las ciudades cambian, unas personas ganan y otras son expulsadas. Muchos de los patrones de riqueza y raza de las ciudades de hoy se crearon con políticas deliberadas.</p>
      <p><b>Redlining.</b> En la década de 1930, la Home Owners’ Loan Corporation federal calificó los barrios según el riesgo hipotecario, de A (“el mejor”) a D (“peligroso”), y delimitó en rojo las áreas D, muy a menudo barrios afroamericanos o de inmigrantes. Los bancos y la Administración Federal de Vivienda se negaron entonces a prestar ahí, o lo desalentaron. Sin préstamos, los propietarios no podían comprar ni reparar, y los barrios decayeron. La Ley de Vivienda Justa (Fair Housing Act) de 1968 prohibió la discriminación en la vivienda, pero las brechas en propiedad de vivienda y en riqueza persistieron.</p>
      <p><b>Blockbusting</b>: agentes inmobiliarios asustaban a los propietarios blancos para que vendieran barato, advirtiéndoles que llegaban familias afroamericanas, y luego vendían las casas a familias afroamericanas a precios altos, lo que aceleró el <b>éxodo blanco</b> hacia los suburbios. <b>Filtrado</b>: cuando los dueños se van, las casas pasan a ocupantes de menores ingresos y se dividen en departamentos, y sin inversión se deterioran, a veces hasta el abandono.</p>
      <p><b>Gentrificación</b>: personas de ingresos medios y altos se mudan a un barrio de bajos ingresos y renuevan o reconstruyen su vivienda. Trae inversión, reparaciones, comercios y una base de impuestos más grande, pero suben las rentas y los impuestos prediales, y los residentes de toda la vida, a menudo inquilinos, son <b>desplazados</b>. Entre las respuestas están los requisitos de vivienda asequible (zonificación inclusiva), la estabilización de rentas y los fideicomisos comunitarios de suelo.</p>
      <p><b>Otros retos.</b> La <b>zonificación</b> controla el uso del suelo; la zonificación excluyente (lotes mínimos grandes, sin departamentos) deja fuera a los hogares de menores ingresos. La <b>segregación de jure</b> fue la segregación por ley (zonificación racial y luego cláusulas restrictivas en las escrituras, que la Corte Suprema hizo inaplicables en 1948); la segregación de facto persiste sin ella. La <b>renovación urbana</b> despejó barrios “deteriorados”, a menudo afroamericanos, para construir autopistas y conjuntos habitacionales. Las <b>zonas marginadas</b> son las áreas más pobres y con menos servicios (una barranca, un basurero, un terreno junto a una autopista), como el sector marginado del modelo latinoamericano. Los <b>asentamientos irregulares</b> o <b>informales</b> se construyen sin título legal en terrenos que los habitantes no poseen: las favelas de Río de Janeiro, Dharavi en Bombay. Albergan a millones de personas que no pueden pagar una vivienda formal, a menudo carecen de agua y drenaje y pueden ser desalojados; cada vez más, los gobiernos los mejoran con servicios y títulos de propiedad.</p>
      <p>La figura: un barrio (hipotético), de 1937 a hoy. ${red('redline')} rodea sus manzanas D; sin préstamos, se deterioran y se filtran; luego ${blue('renovation')} se extiende y el índice de renta sube de ${val(M.RENT, 1937)} a ${val(M.RENT, 2024)}.</p>`,
    cam: { target: [ST.change, 0.4, 0.6], az: 0, el: 46, dist: 36 }, lit: 'redline', look: {}, scene: 'change',
    fig: "Un barrio, de 1937 a hoy",
  },
  {
    kicker: '6.11', title: "Retos de la sostenibilidad urbana", sub: "expansión dispersa, contaminación y las respuestas",
    body: `
      <p class="lede">Las ciudades concentran personas, industria y tráfico, y con ellos contaminación, residuos y consumo de energía. Sus problemas ambientales son grandes, pero también lo son las ganancias cuando se resuelven.</p>
      <p><b>Los retos.</b> La <b>expansión suburbana dispersa</b> consume tierras de cultivo y hábitats y hace que la gente maneje más. <b>Saneamiento</b>: las ciudades de rápido crecimiento a menudo no pueden recolectar la basura ni tratar las aguas residuales. <b>Calidad del aire y del agua</b>: los vehículos, las plantas de energía y las fábricas ensucian el aire; el escurrimiento del pavimento arrastra aceite y sustancias químicas a los ríos. <b>Cambio climático</b>: las ciudades producen una gran parte de los gases de efecto invernadero, y muchas están en costas expuestas al aumento del nivel del mar; el pavimento y los edificios hacen que las ciudades sean más cálidas que el campo que las rodea (la <b>isla de calor urbana</b>). <b>Consumo de energía</b>: calefacción, refrigeración y transporte. Las cargas se reparten de manera desigual: los sitios contaminantes se concentran cerca de barrios pobres, una preocupación de la <b>justicia ambiental</b>.</p>
      <p><b>Las respuestas.</b> La <b>planeación regional</b> coordina el uso del suelo, el transporte y los servicios entre los muchos gobiernos locales de un área metropolitana (el Metro de Portland, un gobierno regional electo, administra su límite de crecimiento). <b>Remediación y reurbanización de terrenos industriales abandonados (brownfields)</b>: son sitios industriales y comerciales abandonados o subutilizados, posiblemente contaminados; la Agencia de Protección Ambiental de EE. UU. (EPA) calcula que hay más de ${n(M.EPA.brownfields)}. Limpiar el suelo y volver a usar el terreno trae empleos, vivienda y parques a barrios antiguos, y evita que la expansión dispersa se coma tierras de cultivo. Otras respuestas: el <b>ahorro de agua</b> y la infraestructura verde para las aguas pluviales, la <b>energía renovable</b> y los edificios eficientes, la agricultura urbana, las ciclovías y el transporte público, el reciclaje y el composteo, y plantar árboles para refrescar las calles.</p>
      <p>Cada respuesta tiene costos y críticos: la limpieza es cara y puede llevar a la gentrificación; los planes regionales necesitan una cooperación que los suburbios pueden negarse a dar.</p>
      <p>La figura: un terreno industrial abandonado (hipotético), ${BR(0)}; luego ${BR(1)}; luego ${BR(2)}: ${red("edificios de uso mixto")} y ${blue('park')}.</p>`,
    cam: { target: [ST.brown, 0.4, 0.4], az: 0, el: 36, dist: 22 }, lit: 'redevelop', look: {}, scene: 'brown',
    fig: "Un terreno industrial abandonado renace",
  },
];
function val(S, x) { return M.val(S, x); }
function PRIM(i) { return M.PRIMATE[i][1].toFixed(2); }
function BR(i) { return M.BROWN[i].name; }

const yr = y => (y < 0 ? M.bce(y) : `${Math.floor(y)}`);
const zoneFacts = k => () => model(k).zones.filter((z, i, a) => a.findIndex(q => q.name === z.name) === i).map(z => [z.short, z.name.split(': ')[1] || (z.pal === 'red' ? 'commerce' : z.pal === 'blue' ? "la vivienda más rica" : z.pal === 'dark' ? "industria o el terreno más pobre" : 'housing')]);

export const PLATES = {
  city: { text: "Una ciudad (hipotética) construida hasta un radio que sigue la proporción urbana mundial, 1950–2050 (WUP 2018 de la ONU). Las manzanas son más altas en el centro, donde el suelo es más caro, y más bajas hacia afuera: el gradiente de densidad.", facts: s => { const y = M.coverYear(s.c); return [['year', yr(y)], ["proporción urbana mundial", pc(M.at(W, y))]]; } },
  cbd: { text: "El distrito central de negocios: el suelo más accesible y por tanto el más valioso; las oficinas y las tiendas superan a todos en la puja por él y construyen hacia arriba.", facts: () => [["la manzana más alta", `${M.blockH(0).toFixed(1)} units`], ['why', "los valores del suelo más altos: renta de oferta"]] },
  transit: { text: "Dos líneas de tren que se cruzan en el distrito central: el transporte hizo crecer las ciudades, y el centro es donde se juntan todas las líneas.", facts: () => [['trains', `${M.TRAINS * 2}`]] },
  rivers: { text: "Los grandes ríos de las primeras cunas: agua para el riego, limo para los campos, un camino para los barcos.", facts: () => M.RIVERS.map(r => [r.name, "una cuna en sus orillas"]) },
  hearths: { text: "Las primeras cunas urbanas, cada una con una ciudad temprana, surgiendo hacia su fecha (aproximada).", facts: () => M.HEARTHS.map(h => [h.name, `${h.city}, c. ${M.bce(h.y)}`]) },
  urbanshare: { text: "Cada región elevada según su proporción urbana en 2018 (WUP 2018 de la ONU). Asia aparece como “casi 50%”.", facts: () => M.REGIONS.map(r => [r.name, `${r.u}%`]) },
  megacities: { text: "Las diez mayores aglomeraciones urbanas, 2018, que crecen hasta sus poblaciones proyectadas para 2030 (WUP 2018 de la ONU).", facts: s => { const y = M.urbanYear(s.c); return M.MEGA.slice(0, 5).map(c => [c.name, mil(M.megaAt(c, y))]).concat([['year', yr(y)]]); } },
  alpha: { text: `Las ciudades mundiales según la clasificación de GaWC (${M.GAWC.year}): por las oficinas de las principales empresas de finanzas, derecho, contabilidad, publicidad y consultoría.`, facts: () => M.TIERS.map(t => [t, M.tierOf(t).length > 4 ? `${M.tierOf(t).slice(0, 4).join(', ')} y ${M.tierOf(t).length - 4} más` : M.tierOf(t).join(', ')]) },
  links: { text: "Flujos entre ciudades mundiales: capital, personas, información. Las ciudades mundiales están más ligadas entre sí que a sus áreas de influencia.", facts: () => M.FLOWS.slice(0, 5).map(([a, b]) => [`${a} – ${b}`, "una vía concurrida"]) },
  ranksize: { text: "Las diez áreas estadísticas metropolitanas más grandes de EE. UU., censo de 2020.", facts: () => M.MSA.slice(0, 5).map(([c, p]) => [c, mil(p)]) },
  predicted: { text: "La regla de rango-tamaño: la ciudad n-ésima tiene 1/n de la población de la mayor.", facts: () => M.MSA.slice(1, 5).map(([c, p], i) => [`rank ${i + 2}`, `${M.rankSize(i + 2).toFixed(2)} predicho, ${p.toFixed(2)} real`]) },
  christaller: { text: "Teoría de los lugares centrales: en una llanura uniforme, las áreas de mercado se acomodan en hexágonos, anidados en una jerarquía. Los pueblos están en las esquinas del área de mercado de la ciudad; las aldeas, en las esquinas de la de los pueblos.", facts: () => [['city', "bienes de orden alto: pocos, lejos unos de otros"], ['towns', "6, alrededor de la ciudad"], ['villages', "bienes de orden bajo: muchos, cerca unos de otros"]] },
  range: { text: "El alcance: lo más lejos que la gente viajará por un bien. El umbral: el menor número de clientes que necesita para seguir en el negocio.", facts: () => [['high-order', "alcance y umbral grandes"], ['low-order', "alcance y umbral pequeños"]] },
  board: { text: "Un tablero, siete modelos de la ciudad, uno tras otro.", facts: s => [['now', M.MODELS[M.modelAt(s.c).k].name]] },
  ...Object.fromEntries(M.MODELS.map(md => [md.key, { text: `${md.name}: ${md.who}.`, facts: zoneFacts(md.key) }])),
  bidrent: { text: "Líneas de renta de oferta (hipotéticas): lo que cada uso pagará por el suelo a cada distancia. Cada parcela se la queda quien más ofrece.", facts: () => [...M.BID.map(r => [r.name, `${r.a} en el centro, −${r.b} por km`]), ["comercio hasta", `${M.D_CR.toFixed(2)} km`], ["vivienda hasta", `${M.D_RA.toFixed(2)} km`]] },
  commercial: { text: "El comercio supera a todos en la puja cerca del centro, donde el acceso es mayor, así que construye en altura.", facts: () => [['wins', `0 a ${M.D_CR.toFixed(2)} km`]] },
  residential: { text: "Vivienda: torres de departamentos (alta densidad), casas en hilera (media), casas independientes en lotes (baja).", facts: () => M.DENS.map(d => [d.level, `unas ${d.du} viviendas por ha`]) },
  farm: { text: "Agricultura: la oferta más baja, así que solo gana más allá del borde de la ciudad.", facts: () => [['wins', `más allá de ${M.D_RA.toFixed(2)} km`]] },
  probe: { text: "Una parcela de terreno que se aleja del centro: se la queda el uso con la oferta más alta ahí.", facts: s => { const d = M.probeD(s.c); return [['distance', `${d.toFixed(1)} km`], ["oferta más alta", M.topBid(d).toFixed(0)], ['use', M.BID.find(r => r.key === M.useAt(d)).name]]; } },
  streets: { text: "La retícula de calles y un anillo periférico: los caminos que siguen todos los demás sistemas.", facts: () => [] },
  rail: { text: "Una vía de tren con estaciones cada pocas manzanas: el suelo cercano a las estaciones es el más accesible y por eso es el más construido.", facts: () => [['stations', `${M.INFRA.stations}`], ['trains', `${M.INFRA.trains}`]] },
  buildings: { text: "Los edificios son más altos cerca de las estaciones: desarrollo orientado al transporte.", facts: () => [] },
  utilities: { text: "Tuberías principales de agua y drenaje bajo las calles: la infraestructura que nadie ve hasta que falla.", facts: () => [] },
  sprawl: { text: `Expansión dispersa (hipotética): ${M.HH} hogares en lotes grandes, ${M.LOT.sprawl} ha cada uno con las calles.`, facts: s => { const k = M.HH * M.builtU(s.c); return [['households', `${Math.round(k)}`], ['land', `${(k * M.LOT.sprawl).toFixed(1)} ha`]]; } },
  smart: { text: `Crecimiento inteligente (hipotético): los mismos ${M.HH} hogares en cuatro manzanas de uso mixto alrededor de una parada de transporte, con tiendas abajo y departamentos arriba.`, facts: s => { const k = M.HH * M.builtU(s.c); return [['households', `${Math.round(k)}`], ['land', `${(k * M.LOT.compact).toFixed(2)} ha`]]; } },
  greenbelt: { text: "El cinturón verde: el terreno abierto que se conserva alrededor del pueblo compacto (granjas, bosques, parques).", facts: () => [["suelo ahorrado", `${(M.land('sprawl') - M.land('compact')).toFixed(1)} ha`]] },
  detroit: { text: "Detroit, ciudad propiamente dicha, en cada censo (Oficina del Censo de EE. UU.).", facts: () => [['1950', n(M.val(M.DETROIT, 1950))], ['2020', n(M.val(M.DETROIT, 2020))], ['change', `${det.toFixed(1)}%`]] },
  houston: { text: "Houston, ciudad propiamente dicha, en cada censo (Oficina del Censo de EE. UU.). Creció en parte anexando sus suburbios.", facts: () => [['1950', n(M.val(M.HOUSTON, 1950))], ['2020', n(M.val(M.HOUSTON, 2020))], ['change', `+${hou.toFixed(1)}%`]] },
  grades: { text: "El barrio (hipotético), calificado como la HOLC calificaba las ciudades en la década de 1930: A el mejor, B todavía deseable, C en declive, D peligroso.", facts: () => M.GRADES.map(g => [g, g === 'D' ? "delimitado en rojo" : "préstamos permitidos"])},
  redline: { text: "La línea roja (redline): las manzanas D, donde los prestamistas negaban las hipotecas.", facts: () => [['drawn', '1930s'], ['outlawed', "Ley de Vivienda Justa (Fair Housing Act), 1968"]] },
  decay: { text: "Desinversión y filtrado: sin préstamos para comprar o reparar, las casas se deterioran y pasan a ocupantes más pobres.", facts: () => [] },
  gentrify: { text: "Gentrificación: la renovación y la construcción nueva se extienden, y las rentas suben; los inquilinos de toda la vida son desplazados.", facts: s => [['phase', M.phaseAt(s.c).name]] },
  rent: { text: "Índice de renta del barrio (hipotético; 1937 = 100).", facts: s => { const y = M.changeYear(s.c); return [['year', yr(y)], ["índice de renta", `${Math.round(M.at(M.RENT, y))}`]]; } },
  site: { text: "El sitio: terreno junto a un río, antes industrial.", facts: () => [] },
  brownfield: { text: `Un terreno industrial abandonado: una fábrica cerrada sobre suelo contaminado. La EPA de EE. UU. calcula más de ${n(M.EPA.brownfields)} en Estados Unidos.`, facts: s => [['now', M.brownAt(s.c).name]] },
  redevelop: { text: "Reurbanización: edificios de uso mixto, viviendas sobre tiendas, en el terreno limpiado.", facts: s => [['now', M.brownAt(s.c).name]] },
  park: { text: "Un parque en parte del sitio: espacio abierto, árboles que refrescan las calles, suelo que absorbe la lluvia.", facts: () => [] },
};
