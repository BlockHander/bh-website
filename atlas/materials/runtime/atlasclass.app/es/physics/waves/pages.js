// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
// a × 10ⁿ, in HTML and in tex
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const nm = x => (x * 1e9).toFixed(0), mm = (x, n = 2) => (x * 1e3).toFixed(n);
const S = M.STRING;

export const PAGES = [
  {
    kicker: "Capítulo 18", title: "Ondas, sonido y óptica física", sub: "ondas, interferencia y luz",
    body: `
      <p class="lede">Una onda lleva energía de un lugar a otro mientras aquello por lo que viaja se queda donde está. Una cuerda pulsada, el aire de un tubo y la propia luz lo hacen.</p>
      <p>En la figura, una cuerda fija en ambos extremos vibra en tres lazos. Dos ondas la recorren en sentidos opuestos y se suman de modo que algunos puntos no se mueven nunca. Debajo, el aire de un tubo abierto y de uno cerrado hace lo mismo a lo largo del tubo.</p>
      <p>Este capítulo empieza con qué es una onda y qué tan rápido va, y luego sigue las ondas hasta las fronteras, a través de polarizadores y más allá de fuentes en movimiento. Después suma ondas: batimientos, ondas estacionarias y las franjas brillantes y oscuras que forma la luz al pasar por rendijas y en películas delgadas, la prueba de que la luz es una onda.</p>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 34 }, lit: 'standing', look: {}, scene: 'stand',
    fig: "Una cuerda y dos tubos en ondas estacionarias",
  },
  {
    kicker: '18.1', title: "Propiedades de los pulsos y de las ondas", sub: "la energía se mueve, el medio se queda",
    body: `
      <p class="lede">Una <b>onda</b> lleva energía y cantidad de movimiento de un lugar a otro sin llevar consigo materia. Cada trozo del medio se mueve un poco y regresa; lo que viaja es la perturbación.</p>
      <p>Las <b>ondas mecánicas</b>, como las ondas en una cuerda o el sonido, necesitan un medio por el cual viajar. Las <b>ondas electromagnéticas</b> no necesitan ninguno: la luz cruza el espacio vacío a <i>c</i> = ${sci(M.C_LIGHT)} m/s.</p>
      <p>En una onda <b>transversal</b>, el medio se mueve perpendicularmente a la dirección en que viaja la onda, como la cuerda de la figura. En una onda <b>longitudinal</b> se mueve de ida y vuelta a lo largo de esa dirección, formando <b>compresiones</b>, donde el medio está apretado, y <b>rarefacciones</b>, donde está esparcido. El sonido en el aire es longitudinal.</p>
      <p>La rapidez de una onda la determina el medio, no qué tan fuerte o qué tan seguido se agite. En una cuerda con tensión <i>F</i><sub>T</sub> y masa por unidad de longitud <i>m</i>/ℓ:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{F_T}{m/\ell}}`)}</div>
      <p><b>Ejemplo.</b> Una cuerda con <i>m</i>/ℓ = ${S.mu.toFixed(4)} kg/m se mantiene a ${f(S.FT)} N:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{${f(S.FT)}\ \text{N}}{${S.mu.toFixed(4)}\ \text{kg/m}}} = ${f(M.V_STRING)}\ \text{m/s}`)}</div>
      <p>Con cuatro veces la tensión, la rapidez se duplica, a ${f(M.V_STRING4, 0)} m/s. El sonido viaja a unos ${M.V_SOUND} m/s en el aire a 20 °C, y más rápido en aire más caliente.</p>
      <p>La <b>amplitud</b> es el mayor desplazamiento respecto del reposo. Una amplitud mayor lleva más energía. En el sonido, la amplitud es cuánto oscila la presión por encima y por debajo de la normal, y determina el volumen.</p>`,
    cam: { target: [ST.pulse, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'bit', look: {}, scene: 'pulse',
    fig: "Un pulso transversal y una onda longitudinal",
  },
  {
    kicker: '18.2', title: "Ondas periódicas", sub: "λ = v/f",
    body: `
      <p class="lede">Una fuente que repite su movimiento emite una <b>onda periódica</b>. Cada punto del medio recorre el mismo ciclo una y otra vez.</p>
      <p>El <b>periodo</b> <i>T</i> es el tiempo de un ciclo, y la <b>frecuencia</b> <i>f</i> es el número de ciclos por segundo:</p>
      <div class="eq">${tex(String.raw`T = \frac{1}{f}`)}</div>
      <p>La <b>longitud de onda</b> λ es la longitud de un ciclo a lo largo de la onda, de cresta a cresta. En un periodo la onda avanza una longitud de onda, así que</p>
      <div class="eq">${tex(String.raw`v = \frac{\lambda}{T} = \lambda f \qquad \lambda = \frac{v}{f}`)}</div>
      <p><b>Ejemplo.</b> La cuerda de 14.1 (<i>v</i> = ${f(M.V_STRING)} m/s) se agita a ${f(M.PER.f)} Hz:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${f(M.V_STRING)}}{${f(M.PER.f)}} = ${M.PER_LAM.toFixed(2)}\ \text{m} \\ T &= \frac{1}{${f(M.PER.f)}} = ${M.PER_T.toFixed(4)}\ \text{s}\end{aligned}`)}</div>
      <p>Las dos gráficas se parecen pero dicen cosas distintas. El desplazamiento contra la posición, una instantánea de toda la cuerda, muestra λ: ${tex.inline(String.raw`y(x) = A\cos(2\pi x/\lambda)`)}. El desplazamiento contra el tiempo, para un punto, muestra <i>T</i>: ${tex.inline(String.raw`y(t) = A\cos(2\pi f t)`)}.</p>
      <p>La fuente fija la frecuencia; el medio fija la rapidez. Así, en el sonido, un <b>tono</b> más agudo es una frecuencia mayor y una longitud de onda menor: un diapasón de ${M.SOUND.f} Hz produce ondas de ${M.SOUND_LAM.toFixed(3)} m de largo en el aire. La amplitud no depende de la frecuencia, pero con la misma amplitud una onda de mayor frecuencia lleva más energía.</p>`,
    cam: { target: [ST.per, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'point', look: {}, scene: 'per',
    fig: "Instantánea e historia de una onda de 40.0 Hz",
  },
  {
    kicker: '18.3', title: "Comportamiento de las ondas en una frontera", sub: "reflejada, transmitida, a veces invertida",
    body: `
      <p class="lede">Cuando una onda llega a la frontera entre dos medios, una parte se <b>refleja</b> hacia atrás y otra se <b>transmite</b> al medio nuevo.</p>
      <p>Al pasar a un medio donde las ondas viajan <b>más despacio</b> (una cuerda más pesada, por ejemplo), el pulso reflejado regresa <b>invertido</b>. Al pasar a uno donde viajan <b>más rápido</b>, regresa derecho. El pulso transmitido siempre es derecho.</p>
      <p>Una cuerda atada a una pared es el caso extremo del medio lento: el extremo no puede moverse y todo el pulso se refleja invertido. Una cuerda cuyo extremo puede deslizarse libremente lo refleja derecho.</p>
      <p>La <b>frecuencia</b> no cambia en una frontera: el medio nuevo es agitado por el anterior, ciclo por ciclo. La rapidez cambia, y con ella la longitud de onda.</p>
      <p><b>Ejemplo.</b> La onda de ${f(M.PER.f)} Hz de 14.2 pasa a una cuerda ${M.BND_MU} veces más pesada por metro, con la misma tensión:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v_2 &= \sqrt{\frac{${f(S.FT)}}{${M.BND_MU}(${S.mu.toFixed(4)})}} = ${f(M.V_HEAVY)}\ \text{m/s} \\ \lambda_2 &= \frac{${f(M.V_HEAVY)}}{${f(M.PER.f)}} = ${(M.V_HEAVY / M.PER.f).toFixed(2)}\ \text{m}\end{aligned}`)}</div>
      <p>La mitad de la rapidez, la mitad de la longitud de onda, los mismos ${f(M.PER.f)} Hz. En la figura, el pulso transmitido es más angosto en la cuerda lenta y más ancho en la rápida, por la misma razón.</p>`,
    cam: { target: [ST.bnd, 0, 0], az: 0, el: 5, dist: 28 }, lit: 'lightHeavy', look: {}, scene: 'bnd',
    fig: "Un pulso llega a una cuerda más pesada, y a una más ligera",
  },
  {
    kicker: '18.4', title: "Polarización", sub: "solo las ondas transversales pueden polarizarse",
    body: `
      <p class="lede">En una onda transversal el medio, o el campo, se mueve perpendicularmente a la dirección de propagación, y perpendicular puede ser arriba y abajo, de lado a lado o cualquier cosa intermedia. Una onda que se mueve en una sola dirección está <b>polarizada</b>.</p>
      <p>La luz del Sol o de un foco es <b>no polarizada</b>: su campo eléctrico apunta en todas las direcciones perpendiculares al haz, cambiando todo el tiempo. Un <b>polarizador</b> solo deja pasar la parte del campo a lo largo de su eje, así que lo que sale está polarizado a lo largo de ese eje y tiene menor intensidad (potencia por área).</p>
      <p>Un segundo polarizador, el <b>analizador</b>, girado al mismo eje, deja pasar esa luz. Si se gira, deja pasar menos, y cruzado a 90° no deja pasar nada.</p>
      <p>Solo las ondas transversales pueden polarizarse. La luz sí, lo cual es evidencia de que la luz es una onda transversal. El sonido no: su aire se mueve solo a lo largo de la dirección de propagación, así que no hay un transversal que elegir.</p>
      <p>La luz reflejada por el agua o por una carretera está parcialmente polarizada, sobre todo de lado a lado. Los lentes de sol polarizados tienen un eje vertical, así que bloquean gran parte de ese reflejo y dejan pasar el resto de la vista.</p>`,
    cam: { target: [ST.pol + 0.4, 0, 0], az: 30, el: 18, dist: 30 }, lit: 'analyzer', look: {}, scene: 'pol',
    fig: "Un polarizador y un analizador que gira",
  },
  {
    kicker: '18.5', title: "Ondas electromagnéticas", sub: "campos que se transportan solos",
    body: `
      <p class="lede">Una <b>onda electromagnética</b> es un campo eléctrico y un campo magnético que oscilan juntos. Cada campo variable produce el otro, así que la onda no necesita ningún medio.</p>
      <p>Los dos campos son perpendiculares entre sí y a la dirección de propagación: una onda EM es transversal. Suben y bajan al mismo ritmo. En el vacío toda onda EM viaja a <i>c</i> = ${sci(M.C_LIGHT)} m/s, así que λ = <i>c</i>/<i>f</i>.</p>
      <p><b>Ejemplos.</b> Una estación de radio FM que transmite a ${f(M.FM.f / 1e6, 0)} MHz y luz verde de longitud de onda ${nm(M.GREEN.lam)} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.FM.f)}} = ${M.FM_LAM.toFixed(2)}\ \text{m} \\ f &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.GREEN.lam)}} = ${sciT(M.GREEN_F)}\ \text{Hz}\end{aligned}`)}</div>
      <p>El <b>espectro electromagnético</b> es todo el intervalo, en orden de longitud de onda decreciente (y frecuencia creciente):</p>
      <p class="eq">${M.SPECTRUM.join(' → ')}</p>
      <p>La luz visible es una banda angosta en medio, desde el rojo (la longitud de onda más larga) pasando por el naranja, el amarillo, el verde y el azul hasta el violeta (la más corta). Lo que importa es el orden, no los límites exactos de cada banda.</p>`,
    cam: { target: [ST.em, -0.5, 0], az: 16, el: 12, dist: 30 }, lit: 'efield', look: {}, scene: 'em',
    fig: "Una onda electromagnética y el espectro",
  },
  {
    kicker: '18.6', title: "El efecto Doppler", sub: "más agudo adelante, más grave atrás",
    body: `
      <p class="lede">La sirena de una ambulancia suena más aguda cuando se acerca a ti y baja de tono cuando pasa y se aleja. Ese cambio es el <b>efecto Doppler</b>.</p>
      <p>La fuente emite una cresta por periodo, y cada una se extiende a la rapidez de la onda desde donde estaba la fuente cuando la emitió. Una fuente que se mueve hacia el oyente coloca cada cresta nueva más cerca de la anterior, así que las crestas llegan amontonadas: una longitud de onda menor y una frecuencia observada <b>mayor</b>. Detrás de la fuente están más separadas: una longitud de onda mayor y una frecuencia <b>menor</b>.</p>
      <p>Lo mismo ocurre si es el oyente quien se mueve: hacia la fuente, llegan más crestas al oyente cada segundo. Lo que importa es el movimiento relativo. Al acercarse: más agudo; al alejarse: más grave. Cuanto mayor es la rapidez relativa, mayor es el corrimiento.</p>
      <p>La fuente misma no cambia su frecuencia. Un oyente que se mueve junto con ella oye el tono verdadero.</p>
      <p>La luz también muestra el efecto. Una estrella o galaxia que se aleja de nosotros tiene su luz corrida hacia longitudes de onda más largas (corrimiento al rojo); la que se acerca se corre hacia las más cortas.</p>
      <p>En la figura, la fuente oscila de un lado a otro hasta ${f(M.DOP_RATIO, 2)} veces la rapidez de la onda.</p>`,
    cam: { target: [ST.dop, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'crests', look: {}, scene: 'dop',
    fig: "Crestas de una fuente en movimiento",
  },
  {
    kicker: '18.7', title: "Interferencia de ondas y batimientos", sub: "las ondas se suman donde se encuentran",
    body: `
      <p class="lede">Cuando dos ondas se encuentran en el mismo medio, el desplazamiento en cada punto es la suma de los desplazamientos que causaría cada onda por separado. Ese es el <b>principio de superposición</b>.</p>
      <p>Dos pulsos chocan, se suman mientras se traslapan y siguen de largo sin cambios, como si el otro nunca hubiera estado ahí. Donde se encuentran dos crestas o dos valles, los desplazamientos se suman: <b>interferencia constructiva</b>. Donde una cresta se encuentra con un valle, se cancelan: <b>interferencia destructiva</b>.</p>
      <p>Dos sonidos de frecuencia ligeramente distinta entran y salen de fase. En fase se suman y el sonido es fuerte; fuera de fase se cancelan y es suave. El volumen sube y baja a la <b>frecuencia de batimiento</b>:</p>
      <div class="eq">${tex(String.raw`|f_\text{beat}| = |f_1 - f_2|`)}</div>
      <p><b>Ejemplo.</b> Dos diapasones de ${M.FORKS.f1} Hz y ${M.FORKS.f2} Hz que suenan juntos producen ${M.FORKS_BEAT} batimientos por segundo. En la figura, ${M.BEAT.f1} Hz y ${M.BEAT.f2} Hz producen ${M.BEAT_F} batimientos en el segundo mostrado.</p>
      <p>Los músicos afinan así: hacen sonar la nota contra una referencia y ajustan hasta que los batimientos se hacen lentos y se detienen. Los batimientos indican la diferencia entre las frecuencias, no cuál es mayor; para averiguarlo, cambia una un poco y observa si los batimientos se aceleran o se frenan.</p>`,
    cam: { target: [ST.sup, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'beats', look: {}, scene: 'sup',
    fig: "Pulsos que se atraviesan, y batimientos",
  },
  {
    kicker: '18.8', title: "Ondas estacionarias", sub: "nodos, antinodos y armónicos",
    body: `
      <p class="lede">Dos ondas idénticas que viajan en sentidos opuestos, como una onda en una cuerda y su reflejo en el extremo, se suman en una <b>onda estacionaria</b>: un patrón que oscila en su lugar sin viajar.</p>
      <p>En los <b>nodos</b> las dos ondas siempre se cancelan y el medio nunca se mueve. A la mitad entre ellos, en los <b>antinodos</b>, se mueve lo máximo. Los nodos vecinos están separados media longitud de onda.</p>
      <p>Solo caben ciertas longitudes de onda. Una cuerda fija en ambos extremos tiene un nodo en cada extremo, así que contiene un número entero de medias longitudes de onda, y sus <b>armónicos</b> son</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\lambda_n = \frac{2L}{n} \qquad f_n = \frac{nv}{2L} \\ n = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p><b>Ejemplo.</b> La cuerda de ${f(M.V_STRING)} m/s mide ${M.STAND.L.toFixed(2)} m de largo. Su fundamental es ${f(M.STAND_F1)} Hz, y el tercer armónico de la figura es ${f(M.standF(3), 0)} Hz, con λ = ${M.STAND_LAM.toFixed(3)} m.</p>
      <p>En un tubo, el aire se mueve de ida y vuelta a lo largo del tubo. Un extremo <b>abierto</b> es un antinodo de desplazamiento; un extremo <b>cerrado</b> es un nodo. Un tubo abierto en ambos extremos se comporta como la cuerda (y como una cuerda libre en ambos extremos): todos los armónicos, ${tex.inline(String.raw`f_n = nv/2L`)}. Un tubo cerrado en un extremo tiene un nodo en un extremo y un antinodo en el otro, así que contiene un número impar de cuartos de longitud de onda: ${tex.inline(String.raw`f_n = nv/4L`)}, con <i>n</i> solo impar. Igual ocurre con una cuerda fija en un extremo y libre en el otro.</p>
      <table class="data">
        <tr><th>tubo de ${M.PIPE.L.toFixed(3)} m, <i>v</i> = ${M.V_SOUND} m/s</th><td><i>n</i> = 1</td><td>2</td><td>3</td></tr>
        <tr><th>abierto en ambos extremos (Hz)</th><td>${f(M.OPEN_F(1), 0)}</td><td>${f(M.OPEN_F(2), 0)}</td><td>${f(M.OPEN_F(3), 0)}</td></tr>
        <tr><th>cerrado en un extremo (Hz)</th><td>${f(M.CLOSED_F(1))}</td><td>ninguno</td><td>${f(M.CLOSED_F(3))}</td></tr>
      </table>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 32 }, lit: 'nodes', look: {}, scene: 'stand',
    fig: "Ondas estacionarias en una cuerda y en tubos",
  },
  {
    kicker: '18.9', title: "Difracción", sub: "las ondas se esparcen por las aberturas y alrededor de los bordes",
    body: `
      <p class="lede">Una onda que pasa por una abertura, o junto a un borde, se esparce en la región de atrás. Eso es la <b>difracción</b>. Es más fuerte cuando la abertura es del tamaño de la longitud de onda.</p>
      <p>El sonido, con longitudes de onda de alrededor de un metro, se dobla en los marcos de las puertas, por eso oyes tras las esquinas. La luz, con longitudes de onda cercanas a ${nm(M.SS.lam)} nm, necesita una rendija mucho más angosta para que la dispersión se vea con facilidad.</p>
      <p>La luz que pasa por una sola rendija de ancho <i>a</i> forma un centro brillante ancho con bandas más tenues a los lados. La luz de las dos mitades de la rendija se cancela en los ángulos donde la diferencia de trayectoria a través de la rendija, ${tex.inline(String.raw`\Delta D = a\sin\theta`)}, es un número entero de longitudes de onda:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}a\sin\theta = m\lambda \qquad a\frac{y_\text{min}}{L} \approx m\lambda \\ m = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p>La segunda forma usa la aproximación de ángulo pequeño para una pantalla a una distancia <i>L</i>.</p>
      <p><b>Ejemplo.</b> Luz de ${nm(M.SS.lam)} nm pasa por una rendija de ${mm(M.SS.a, 4)} mm de ancho hacia una pantalla a ${f(M.SS.L, 2)} m. La primera franja oscura está en</p>
      <div class="eq">${tex(String.raw`\begin{aligned}y_1 &= \frac{\lambda L}{a} = \frac{(${sciT(M.SS.lam)})(${f(M.SS.L, 2)})}{${sciT(M.SS.a)}} \\ &= ${(M.SS_Y1 * 100).toFixed(2)}\ \text{cm}\end{aligned}`)}</div>
      <p>La banda brillante central va de un primer mínimo al otro, ${(2 * M.SS_Y1 * 100).toFixed(2)} cm, el doble de ancha que las demás. Una rendija más angosta ensancha el patrón. El patrón también depende de la forma de la abertura: un agujero redondo forma un disco brillante con anillos alrededor.</p>`,
    cam: { target: [ST.slit + 2.2, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'slitScreen', look: {}, scene: 'slit',
    fig: "Una sola rendija y sus franjas",
  },
  {
    kicker: '18.10', title: "Interferencia de doble rendija y redes de difracción", sub: "d sin θ = mλ",
    body: `
      <p class="lede">La luz que pasa por dos rendijas angostas separadas una distancia <i>d</i> se esparce desde cada una y se traslapa. Las dos rendijas son iluminadas por la misma onda, así que actúan como dos fuentes en fase, y en una pantalla forman <b>franjas</b> brillantes y oscuras espaciadas por igual.</p>
      <p>Para llegar a un punto con ángulo θ, la luz de una rendija recorre más que la de la otra en ${tex.inline(String.raw`\Delta D = d\sin\theta`)}. Donde eso es un número entero de longitudes de onda, las ondas llegan en fase y la franja es brillante:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}d\sin\theta = m\lambda \qquad d\frac{y_\text{max}}{L} \approx m\lambda \\ m = 0, 1, 2, \dots\end{gathered}`)}</div>
      <p>A la mitad entre ellas, donde Δ<i>D</i> es un número entero más media longitud de onda, se cancelan. Las franjas brillantes están igualmente espaciadas, Δ<i>y</i> = λ<i>L</i>/<i>d</i>, y se atenúan hacia los lados porque siguen el patrón de una sola rendija de cada una.</p>
      <p><b>Ejemplo.</b> Rendijas separadas ${mm(M.DS.d, 3)} mm, luz de ${nm(M.DS.lam)} nm, pantalla a ${f(M.DS.L, 2)} m:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta y &= \frac{(${sciT(M.DS.lam)})(${f(M.DS.L, 2)})}{${sciT(M.DS.d)}} \\ &= ${mm(M.DS_DY)}\ \text{mm}\end{aligned}`)}</div>
      <p>El experimento de la doble rendija de Young mostró esto en 1801. Las partículas formarían dos bandas brillantes; solo las ondas pueden cancelarse y formar franjas oscuras, así que es evidencia de que la luz es una onda.</p>
      <p>Una <b>red de difracción</b> tiene muchas rendijas igualmente espaciadas. Sus máximos brillantes están en los mismos ángulos, d sin θ = mλ, pero son mucho más nítidos y brillantes. Con luz blanca el centro (<i>m</i> = 0) sigue siendo blanco, y cada orden superior se abre en un espectro con el violeta más cerca del centro y el rojo más lejos. Para ${M.GRATING.lines} líneas por mm, el rojo de primer orden (${nm(M.RED)} nm) está a ${f(M.gratingDeg(M.RED))}° y el violeta (${nm(M.VIOLET)} nm) a ${f(M.gratingDeg(M.VIOLET))}°.</p>`,
    cam: { target: [ST.dbl + 2.8, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'paths', look: {}, scene: 'dbl',
    fig: "Dos rendijas y sus franjas",
  },
  {
    kicker: '18.11', title: "Interferencia en películas delgadas", sub: "colores a partir de dos reflexiones",
    body: `
      <p class="lede">Los colores de una pompa de jabón o de una mancha de aceite vienen de la luz reflejada en la superficie superior de la película que interfiere con la luz reflejada en su superficie inferior.</p>
      <p>Una reflexión en un medio de índice de refracción <b>mayor</b> invierte la onda: un cambio de fase de 180°, medio ciclo. Una reflexión en un índice <b>menor</b> no la invierte, y la luz que pasa a un medio nuevo nunca se invierte.</p>
      <p>A incidencia normal, la segunda reflexión recorre 2<i>t</i> más a través de una película de espesor <i>t</i>, donde la longitud de onda es λ/<i>n</i>. Cuenta las inversiones y luego compara: si se invierte exactamente una reflexión, las dos llegan en fase cuando 2<i>t</i> es un número entero más media vez λ/<i>n</i>; si se invierten ambas o ninguna, cuando 2<i>t</i> es un número entero de veces λ/<i>n</i> (Δ<i>D</i> = <i>m</i>λ).</p>
      <p><b>Ejemplo.</b> Una película de jabón (<i>n</i> = ${M.SOAP.n}) tiene aire a ambos lados, así que solo se invierte la reflexión superior. La película más delgada que refleja con brillo luz de ${nm(M.SOAP.lam)} nm tiene 2<i>t</i> = ½(λ/<i>n</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{\lambda}{4n} = \frac{${nm(M.SOAP.lam)}\ \text{nm}}{4(${M.SOAP.n})} \\ &= ${(M.SOAP_T * 1e9).toFixed(1)}\ \text{nm}\end{aligned}`)}</div>
      <p>Cada espesor refuerza una longitud de onda distinta, así que una película de espesor variable muestra bandas de color. Una película mucho más delgada que la longitud de onda no refleja casi nada: la reflexión superior invertida cancela la inferior, y una pompa se oscurece justo antes de reventar.</p>
      <p>Un <b>recubrimiento antirreflejante</b> sobre una lente funciona al revés. El fluoruro de magnesio (<i>n</i> = ${M.AR.n}) sobre vidrio (<i>n</i> = ${M.AR.glass}): ambas reflexiones son en un índice mayor, ambas se invierten, y se cancelan cuando el recubrimiento mide un cuarto de longitud de onda dentro de él, ${tex.inline(String.raw`t = \lambda/4n`)} = ${(M.AR_T * 1e9).toFixed(1)} nm para luz de ${nm(M.AR.lam)} nm.</p>`,
    cam: { target: [ST.film - 0.3, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'sum', look: {}, scene: 'film',
    fig: "Dos reflexiones en una película de jabón",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
export const PLATES = {
  string: { text: "Una cuerda larga con un solo pulso que la recorre. Cada trozo de la cuerda sube y luego baja al pasar el pulso; el pulso mismo avanza.", facts: s => [["pulso en", `${f(M.pulseX(s.c))} (unidades del dibujo)`], ["rapidez en la cuerda real", `${f(M.V_STRING)} m/s`]] },
  bit: { text: "Un trozo de la cuerda. Sube en línea recta y vuelve a bajar al pasar el pulso y termina donde empezó: la onda lleva energía, no materia.", facts: s => [['height', `${f(M.pulseY(1.0, s.c), 2)} (unidades del dibujo)`]] },
  speed: { text: `La velocidad de la onda. En una cuerda depende solo de la tensión y de la masa por unidad de longitud: ${f(S.FT)} N y ${S.mu.toFixed(4)} kg/m dan ${f(M.V_STRING)} m/s.`, facts: () => [["v = √(F_T/(m/ℓ))", `${f(M.V_STRING)} m/s`]] },
  coils: { text: "Una fila de espiras, como un resorte estirado. Cada una se mueve de ida y vuelta a lo largo de la fila; los lugares apretados (compresiones) y los esparcidos (rarefacciones) viajan por ella. El sonido en el aire es una onda de este tipo.", facts: () => [['wavelength', "de compresión a compresión"]] },
  coil: { text: "Una espira. Oscila en torno a su propio lugar y nunca viaja con la onda.", facts: s => [['displacement', `${f(M.longXi(1.0, s.c), 2)} (unidades del dibujo)`]] },
  snapshot: { text: `Toda la cuerda en un instante: desplazamiento contra posición. De cresta a cresta hay una longitud de onda, ${M.PER_LAM.toFixed(2)} m.`, facts: () => [["λ = v/f", `${M.PER_LAM.toFixed(2)} m`], ['amplitude', cm(M.PER.A)]] },
  point: { text: `Un punto de la cuerda, a ${M.PER_X0} m. Sube y baja; no avanza a lo largo de la cuerda.`, facts: s => [['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  lambda: { text: "La longitud de onda: la longitud de un ciclo completo de la onda, aquí de una cresta a la siguiente.", facts: () => [['λ', `${M.PER_LAM.toFixed(2)} m`]] },
  perV: { text: "La onda avanza una longitud de onda en cada periodo, así que v = λ/T = λf.", facts: () => [['v', `${f(M.V_STRING)} m/s`]] },
  history: { text: "El desplazamiento del punto marcado contra el tiempo. Un ciclo dura un periodo.", facts: s => [['t', `${(M.perTime(s.c) * 1000).toFixed(1)} ms`], ['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  period: { text: "El periodo: el tiempo de un ciclo, T = 1/f.", facts: () => [['T', `${(M.PER_T * 1000).toFixed(1)} ms`], ['f', `${f(M.PER.f)} Hz`]] },
  amp: { text: "La amplitud: el mayor desplazamiento respecto del reposo. La determina qué tan fuerte se agita la cuerda, no la frecuencia.", facts: () => [['A', cm(M.PER.A)]] },
  lightHeavy: { text: "Una cuerda ligera atada a una pesada. El pulso se frena en la cuerda pesada y el reflejo regresa invertido.", facts: () => [['reflected', `${f(M.reflF(2, 1), 2)} de la altura (invertido)`], ['transmitted', `${f(M.transF(2, 1), 2)} de la altura`]] },
  heavyLight: { text: "Una cuerda pesada atada a una ligera. El pulso se acelera en la cuerda ligera y el reflejo regresa derecho.", facts: () => [['reflected', `${f(M.reflF(1, 2), 2)} de la altura (derecho)`], ['transmitted', `${f(M.transF(1, 2), 2)} de la altura`]] },
  polarizer: { text: "Un polarizador con eje vertical. Deja pasar la parte del campo eléctrico a lo largo de su eje y absorbe el resto, así que la luz que sale está polarizada verticalmente y es menos intensa.", facts: () => [['axis', 'vertical']] },
  analyzer: { text: "Un segundo polarizador, girado un ángulo θ respecto del primero. Cuanto más se gira, menos luz pasa; a 90° no pasa nada.", facts: s => [['θ', `${f(M.polAngle(s.c), 0)}°`], ["campo que pasa", `${(100 * M.polPass(s.c)).toFixed(0)}%`]] },
  field: { text: "El campo eléctrico de la luz, dibujado como flechas a lo largo del haz. Antes del polarizador apunta en todas las direcciones transversales al haz; después, solo a lo largo del eje.", facts: () => [['direction', "siempre perpendicular al haz"]] },
  efield: { text: "El campo eléctrico: arriba y abajo, transversal a la dirección de propagación.", facts: () => [["en fase con", "el campo magnético"]] },
  bfield: { text: "El campo magnético: perpendicular al campo eléctrico y a la dirección de propagación, y sube y baja junto con él.", facts: () => [] },
  cdir: { text: "Toda onda electromagnética viaja a la misma rapidez en el vacío.", facts: () => [['c', `${sci(M.C_LIGHT)} m/s`]] },
  spectrum: { text: "El espectro electromagnético, de las longitudes de onda más largas a las más cortas. La luz visible es la banda angosta del rojo al violeta.", facts: () => [['order', M.SPECTRUM.join(', ')]] },
  source: { text: "Una fuente de sonido que oscila de un lado a otro. Su propia frecuencia nunca cambia.", facts: s => [['velocity', `${f(M.dopV(s.c) / M.DOP.v, 2)} de la rapidez de la onda`]] },
  crests: { text: "Cada cresta se esparce en un círculo desde donde estaba la fuente cuando se emitió. Delante de la fuente en movimiento se amontonan; detrás se esparcen.", facts: () => [["una cresta cada", `${M.DOP.Te} s (dibujados)`]] },
  earR: { text: "Un oyente a la derecha. Mientras la fuente se mueve hacia él, las crestas llegan más juntas: un tono más agudo.", facts: s => [['hears', M.dopV(s.c) > 0.15 ? "más agudo que la fuente" : M.dopV(s.c) < -0.15 ? "más grave que la fuente" : "el tono propio de la fuente"]] },
  earL: { text: "Un oyente a la izquierda. Mientras la fuente se aleja de él, las crestas llegan más separadas: un tono más grave.", facts: s => [['hears', M.dopV(s.c) < -0.15 ? "más agudo que la fuente" : M.dopV(s.c) > 0.15 ? "más grave que la fuente" : "el tono propio de la fuente"]] },
  constructive: { text: "Dos pulsos derechos que se encuentran. Mientras se traslapan, el desplazamiento de la cuerda es su suma, el doble de alto; luego cada uno sigue sin cambios.", facts: () => [["en el traslape total", "2 × la altura"]] },
  destructive: { text: "Un pulso derecho y uno invertido. En el traslape total se cancelan y la cuerda queda plana por un momento; luego cada uno sigue sin cambios.", facts: () => [["en el traslape total", '0']] },
  twoWaves: { text: `Dos ondas de ${M.BEAT.f1} Hz y ${M.BEAT.f2} Hz durante un segundo. Empiezan en fase, se desfasan y vuelven a estar en fase.`, facts: () => [['f₁', `${M.BEAT.f1} Hz`], ['f₂', `${M.BEAT.f2} Hz`]] },
  beats: { text: "Su suma. Es fuerte donde las dos están en fase y silenciosa donde se cancelan: batimientos.", facts: s => [["f_bat = |f₁ − f₂|", `${M.BEAT_F} Hz`], ['t', `${M.beatT(s.c).toFixed(2)} s`]] },
  standing: { text: `Una cuerda de ${M.STAND.L.toFixed(2)} m de largo, fija en ambos extremos, en su tercer armónico: caben tres medias longitudes de onda.`, facts: () => [['f₃', `${f(M.standF(3), 0)} Hz`], ["λ₃ = 2L/3", `${M.STAND_LAM.toFixed(3)} m`]] },
  nodes: { text: "Los nodos, que nunca se mueven, separados media longitud de onda. Los antinodos, a la mitad entre ellos, oscilan lo máximo.", facts: () => [['nodes', `${M.STAND.n + 1}`], ['antinodes', `${M.STAND.n}`]] },
  openPipe: { text: "Un tubo abierto en ambos extremos, en su fundamental. El aire se mueve más en los extremos abiertos (antinodos) y nada en el medio (un nodo): cabe media longitud de onda.", facts: () => [["f₁ = v/2L", `${f(M.OPEN_F(1), 0)} Hz`]] },
  closedPipe: { text: "Un tubo cerrado en un extremo, en su fundamental. El aire no puede moverse en el extremo cerrado (un nodo) y se mueve más en el extremo abierto: cabe un cuarto de longitud de onda.", facts: () => [["f₁ = v/4L", `${f(M.CLOSED_F(1))} Hz`], ["siguiente armónico", `${f(M.CLOSED_F(3))} Hz (n = 3)`]] },
  slit: { text: "La rendija. Su ancho cambia en la figura: cuanto más angosta es, comparada con la longitud de onda, más se esparcen las ondas.", facts: s => [['a', `${(M.slitA(s.c) / M.SLIT.lamD).toFixed(1)} λ`]] },
  slitWaves: { text: "Llegan crestas rectas a la rendija; más allá se esparcen en curvas, sobre todo dentro de la banda brillante central.", facts: () => [] },
  slitScreen: { text: "La pantalla y la intensidad en ella: un centro brillante ancho y franjas oscuras donde a sin θ = mλ.", facts: s => [["primera franja oscura", `θ = ${f(Math.asin(M.SLIT.lamD / M.slitA(s.c)) * 180 / Math.PI)}°`]] },
  slits: { text: "Dos rendijas angostas iluminadas por la misma onda, así que emiten ondas en fase.", facts: () => [['d', `${(M.DBL.d / M.DBL.lamD).toFixed(0)} λ (dibujada)`]] },
  dblWaves: { text: "Crestas de las dos rendijas. Donde se cruzan las crestas roja y azul, las ondas se suman; entre ellas, una cresta se encuentra con un valle y se cancelan.", facts: () => [] },
  dblScreen: { text: "Franjas brillantes igualmente espaciadas, que se atenúan hacia los bordes donde siguen el patrón de una sola rendija de cada una.", facts: () => [] },
  paths: { text: "Los caminos desde cada rendija hasta un punto de la pantalla. Brillante donde difieren en un número entero de longitudes de onda, oscuro donde difieren en media más.", facts: s => { const d = M.dblPath(M.dblProbe(s.c)) / M.DBL.lamD; return [['ΔD', `${d.toFixed(2)} λ`], ['here', Math.abs(d - Math.round(d)) < 0.12 ? 'bright' : Math.abs(d - Math.round(d)) > 0.38 ? 'dark' : 'between']]; } },
  film: { text: `Una película de jabón, n = ${M.SOAP.n}, con aire a ambos lados. Su espesor cambia en la figura.`, facts: s => [['t', `${f(M.filmT(s.c), 0)} nm`], ['2nt', `${f(2 * M.FILM.n * M.filmT(s.c), 0)} nm`]] },
  rays: { text: "La luz reflejada en la superficie superior (roja) se invierte: se refleja en un índice mayor. La luz reflejada en la inferior (azul) no se invierte, pero recorre 2t más a través de la película.", facts: () => [['flips', "1 (solo la superior)"]] },
  sum: { text: `Las dos reflexiones de luz de ${M.FILM.lam} nm y su suma. En fase, la película se ve brillante; desfasadas medio ciclo, oscura.`, facts: s => { const t = M.filmT(s.c); return [['lag', `${(M.filmLag(t) % 1).toFixed(2)} cycle`], ["campo reflejado", `${(100 * M.filmAmp(t)).toFixed(0)}% del máximo`]]; } },
};
