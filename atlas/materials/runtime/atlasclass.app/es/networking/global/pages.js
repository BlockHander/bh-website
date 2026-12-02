// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, address and line of output comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const C = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const arrow = p => p.join(' → ');
const N = M.NAT, B6 = M.V6, E6 = M.V6EX;
const hopTrans = M.ROUTE0.length - 1, G_R = M.NET_R;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Administrar nuestras conexiones globales", sub: "protocolos, enrutamiento y defensa de una red grande",
    body: `
      <p class="lede">El pago con tarjeta en la caja de un supermercado no se queda en la tienda. Sale por la puerta de enlace de la tienda, cruza enrutadores operados por proveedores de servicios de internet y llega a un servidor de pagos; la aprobación regresa por el mismo camino.</p>
      <p>En la figura (una tienda hipotética) la solicitud da ${hopTrans} saltos: ${arrow(['checkout', 'gateway', "enrutador del ISP", "enrutador del ISP", "servidor de pagos"])}. Si cualquier parte de ese camino se rompe, la caja deja de aceptar tarjetas.</p>
      <p>Este capítulo es la Unidad 4 de AP Networking, <b>Administrar nuestras conexiones globales</b>, la última de las cuatro unidades del curso. Las unidades 1–3 van de un solo dispositivo a una red doméstica o de oficina pequeña compartida, y luego a una red local con muchos dispositivos; la Unidad 4 une esas redes con el resto del mundo.</p>
      <p>Abarca qué pasa cuando las redes se descomponen o fallan (4.1), los protocolos y los modelos OSI y TCP/IP (4.2), la línea de comandos y la transferencia segura de archivos (4.3), cómo viajan los datos entre redes (4.4), el monitoreo y la defensa de una red grande (4.5), y el diseño para la confiabilidad y el crecimiento con IPv6 y redundancia (4.6).</p>`,
    cam: { target: [ST.open - 0.2, 0, 0.2], az: -6, el: 36, dist: 46 }, lit: 'pay0', look: {}, scene: 'open',
    fig: "Un pago cruza internet",
  },
  {
    kicker: '4.1', title: "La tríada CIA", sub: "confidencialidad, integridad, disponibilidad",
    body: `
      <p class="lede">La confidencialidad, la integridad y la disponibilidad son la base de una comunicación de red segura y confiable, y juntas se llaman la <b>tríada CIA</b>.</p>
      <p><b>Confidencialidad</b> significa que ${M.CIA[0].means}. <b>Integridad</b> significa que ${M.CIA[1].means}. <b>Disponibilidad</b> significa que ${M.CIA[2].means}.</p>
      ${tbl(["cuando esto se ve comprometido", "evidencia de la brecha"], M.CIA.map(c => [`<b>${c.name}</b>`, c.signs.join('; ')]))}
      <p>Las violaciones de la tríada suelen ocurrir <b>juntas</b>, con mayor impacto. En la figura cada pilar falla por turno, y luego los tres a la vez. En el supermercado del escenario de la unidad, los precios incorrectos y los artículos fantasma agotados son integridad; los pagos poco confiables son disponibilidad; los números de tarjeta que salen de la red serían confidencialidad.</p>
      <p>Determinar el alcance total de un incidente implica investigar qué ocurrió, a quién afectó y cómo se vieron impactados los datos o servicios, revisando ${list(M.INVESTIGATE)}.</p>`,
    cam: { target: [ST.cia, 2.4, 0], az: -4, el: 12, dist: 38 }, lit: 'conf', look: {}, scene: 'cia',
    fig: "La tríada CIA",
  },
  {
    kicker: '4.1', title: "Cuando falla la conectividad", sub: "el momento, el sistema y el largo plazo",
    body: `
      <p class="lede">La conectividad de red sustenta tareas esenciales: la comunicación, el acceso a datos y la prestación de servicios. Cuando no es confiable, los usuarios y empleados pueden perder el acceso a sistemas esenciales, lo que provoca retrasos, errores o pérdida de productividad.</p>
      <p>El impacto depende del <b>momento</b> de la interrupción y del <b>tipo de sistema</b> afectado. La figura es el sábado de una tienda hipotética, con ${M.TX_DAY} pagos con tarjeta de ${M.clock(M.HOURS.from)} a ${M.clock(M.HOURS.from + M.HOURS.tx.length)}. La misma interrupción de ${M.OUT.len} horas cuesta ${M.MISS_PEAK} pagos en el pico de media mañana (${M.clock(M.OUT.peak)}–${M.clock(M.OUT.peak + M.OUT.len)}) pero ${M.MISS_LOW} en la tranquila tarde (${M.clock(M.OUT.low)}–${M.clock(M.OUT.low + M.OUT.len)}): las interrupciones durante los picos de actividad causan mayores impactos que las de los periodos de poco uso.</p>
      <p>En la <b>infraestructura crítica</b>, como la respuesta a emergencias, la energía o el agua, una interrupción en cualquier momento puede tener consecuencias graves. En sectores como la cadena de suministro de alimentos, la salud y el ejército, las interrupciones de conectividad pueden causar consecuencias serias para el funcionamiento o la seguridad pública.</p>
      <p>Las interrupciones prolongadas o repetidas tienen consecuencias a <b>largo plazo</b>: pérdidas económicas por transacciones perdidas o menor productividad; daño a la reputación que aleja a clientes o inversionistas; y erosión de la confianza pública, sobre todo en instituciones públicas y servicios críticos.</p>`,
    cam: { target: [ST.outage, 0.9, 0], az: -3, el: 6, dist: 34 }, lit: 'outwin', look: {}, scene: 'outage',
    fig: "Una interrupción, dos momentos del día",
  },
  {
    kicker: '4.2', title: "Protocolos que encuentran el destino", sub: "MAC y ARP, IP, DHCP, DNS",
    body: `
      <p class="lede">Los <b>protocolos de red</b> definen reglas que garantizan que los datos se reconozcan y se manejen correctamente durante la transmisión. Algunos identifican dispositivos y redes, de modo que los datos se dirijan al destino correcto.</p>
      ${tbl(["protocolo o dirección", "qué hace"], [["dirección MAC y ARP", "identifican dispositivos en una red local"], ["dirección IP", "identifica dispositivos locales y remotos"], ['DHCP', "asigna direcciones IP a los dispositivos automáticamente"], ['DNS', "traduce nombres de dominio en direcciones IP"]])}
      <p>La figura sigue a una laptop que se une a una red. <b>DHCP</b>: pide una dirección, y el servidor DHCP (aquí el enrutador que es la puerta de enlace) le asigna ${M.DHCP.ip}, con una máscara de ${M.DHCP.mask}, una puerta de enlace de ${M.DHCP.gw} y un servidor DNS.</p>
      <p><b>DNS</b>: el usuario escribe ${M.DNS.name}; la laptop consulta a un servidor DNS, que responde con una de las direcciones IP públicas de Google, como ${M.DNS.ip} (el ejemplo del marco del curso). Los nombres son para las personas; la red enruta por dirección.</p>
      <p><b>ARP</b>: para entregar una trama a la puerta de enlace, la laptop necesita la dirección MAC de esta. Transmite por difusión “¿quién tiene ${M.DHCP.gw}?” a todos los dispositivos de la red local, y la puerta de enlace responde con ${M.MAC.gw}.</p>`,
    cam: { target: [ST.address - 0.8, 1.2, -1.4], az: -6, el: 30, dist: 54 }, lit: 'asks', look: {}, scene: 'address',
    fig: "DHCP, DNS y ARP",
  },
  {
    kicker: '4.2', title: "Protocolos que empaquetan y sirven", sub: "ICMP, TCP y UDP; archivos, web y correo",
    body: `
      <p class="lede">Otros protocolos definen cómo se empaquetan y se verifican los datos.</p>
      <p><b>ICMP</b> informa el tiempo de transmisión y los errores durante la transmisión de datos; herramientas como <b>ping</b> y <b>traceroute</b> lo usan.</p>
      <p><b>TCP</b> (Transmission Control Protocol, protocolo de control de transmisión) está <b>orientado a la conexión</b>: lleva el registro de los acuses de recibo y reenvía los datos que faltan. Se usa cuando es esencial que la transmisión sea completa y exacta. <b>UDP</b> (User Datagram Protocol, protocolo de datagramas de usuario) es <b>sin conexión</b>: se usa cuando la velocidad importa más que la exactitud, como en el streaming o los juegos en línea.</p>
      <p>En la figura ambos carriles pierden la pieza ${M.TU.lost + 1} de ${M.TU.n}. TCP no recibe acuse de recibo de ella y la envía de nuevo; llegan las ${M.TU.n}. UDP no devuelve nada y no reenvía nada: llegan ${M.TU.n - 1} de ${M.TU.n}, y más pronto.</p>
      <p>Otros protocolos más permiten a los usuarios interactuar con contenidos y servicios al definir cómo se solicitan, envían y reciben los datos:</p>
      ${tbl(['protocol', "se usa para", 'port'], M.SERVICES)}`,
    cam: { target: [ST.proto - 0.2, 0.3, 0.2], az: -4, el: 36, dist: 44 }, lit: 'tcp', look: {}, scene: 'proto',
    fig: "TCP reenvía; UDP no",
  },
  {
    kicker: '4.2', title: "Los modelos OSI y TCP/IP", sub: "las capas y cómo se llaman los datos en cada una",
    body: `
      <p class="lede">Los modelos <b>OSI</b> (Open Systems Interconnection, interconexión de sistemas abiertos) y <b>TCP/IP</b> describen cómo se comunican las computadoras en una red, y dan un lenguaje común para los dispositivos, protocolos y datos de red.</p>
      <p>El modelo OSI organiza los protocolos en siete capas según su función. Corresponden a las cuatro capas de TCP/IP: OSI 1–2 al acceso a la red, 3 a internet, 4 a transporte, y 5–7, llamadas a menudo las <b>capas superiores</b>, a aplicación.</p>
      ${tbl(["capa OSI", 'includes', 'PDU', "capa TCP/IP"], M.OSI.map(([n, nm, pdu, has]) => [`${n} · ${nm}`, n >= 5 ? "capas superiores: protocolos de aplicación, como DNS, HTTPS" : has, pdu, M.tcpipOf(n)]))}
      <p>Una <b>unidad de datos de protocolo</b> (PDU) es una unidad de información enviada por una red: los datos más la información de protocolo necesaria para enviarlos. Cambia en cada capa conforme se <b>encapsula</b> con más información. En la figura los datos (en rojo) bajan por la pila del emisor: un encabezado de transporte forma un <b>segmento</b>, un encabezado de red un <b>paquete</b>, un encabezado y una cola de enlace de datos una <b>trama</b>, y la capa física lo envía como <b>bits</b>. La capa de acceso a la red de TCP/IP abarca bits y tramas.</p>`,
    cam: { target: [ST.osi - 0.2, 2.3, 0.4], az: -6, el: 12, dist: 38 }, lit: 'pdu', look: {}, scene: 'osi',
    fig: "Bajando por la pila: encapsulación",
  },
  {
    kicker: '4.2', title: "Diagnóstico capa por capa", sub: "de abajo hacia arriba, de arriba hacia abajo, desde el medio",
    body: `
      <p class="lede">Las capas de los modelos OSI y TCP/IP pueden estructurar el diagnóstico de fallas. Usar el modelo aísla un problema en una capa, un problema de cable en la capa física o un problema de firewall en la capa de transporte, e indica por dónde empezar y qué revisar después.</p>
      ${tbl(['layer', 'includes'], M.TLAYERS.map(([a, b]) => [a, b]))}
      <p>El enfoque que se elija depende de los síntomas:</p>
      ${tbl(['approach', 'starts'], M.APPROACH.map(([a, b]) => [a, b]))}
      <p>En la figura la falla es una regla del firewall, en la capa de transporte. De abajo hacia arriba se revisan ${M.checksTo(M.APPROACH[0][2])} capas para llegar a ella; de arriba hacia abajo y desde el medio, ${M.checksTo(M.APPROACH[1][2])} cada uno. Si el cable hubiera estado desconectado, de abajo hacia arriba lo habría encontrado primero. Una luz de enlace apagada sugiere empezar por abajo; si falla una aplicación mientras las demás funcionan, sugiere empezar por arriba.</p>`,
    cam: { target: [ST.trouble + 1.0, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'checker', look: {}, scene: 'trouble',
    fig: "Tres formas de recorrer las capas",
  },
  {
    kicker: '4.3', title: "La línea de comandos", sub: "rutas, prompts y el directorio de trabajo",
    body: `
      <p class="lede">Una <b>GUI</b> (interfaz gráfica) puede ser más intuitiva, pero una <b>CLI</b> (interfaz de línea de comandos) facilita automatizar y repetir tareas. Muchos dispositivos solo tienen una CLI: ocupa menos espacio y usa menos capacidad de procesamiento que una GUI, y deja más para las tareas, aplicaciones y almacenamiento del usuario.</p>
      <p>En <b>Linux</b>, una ubicación empieza con el directorio raíz, ${C('/')}, seguido de los nombres de los directorios anidados. En ${C('/home/user/Desktop')}, home es un directorio dentro del directorio raíz, user está dentro de home y Desktop está dentro de user. Muchos shells muestran el prompt con un signo de pesos, ${C('$')}; la tilde, ${C('~')}, significa el directorio personal del usuario actual:</p>
      ${pre([`${M.prompt('/home/user/Desktop')}`, `${M.prompt(M.HOME)}`])}
      <p>El primero está listo para recibir órdenes en Desktop, el segundo en el directorio personal del usuario. <b>Símbolo del sistema</b> (Command Prompt), la CLI propietaria de Windows, empieza la ruta con una letra de unidad, como en ${C(M.WIN.path)}, y está listo cuando muestra un signo de mayor que: ${C(M.WIN.prompt)}.</p>
      <p>Una <b>ruta absoluta</b> empieza en la raíz (${C('/home/user/Desktop')}); una <b>ruta relativa</b> empieza en el directorio de trabajo: desde ${C(M.HOME)}, la ruta relativa ${C("Escritorio")} significa ${C('/home/user/Desktop')}. En la figura el directorio de trabajo (en rojo) cambia a medida que avanza la sesión.</p>`,
    cam: { target: [ST.cli + 0.4, 1.9, 0], az: -2, el: 6, dist: 46 }, lit: 'cwd', look: {}, scene: 'cli',
    fig: "Un sistema de archivos y una sesión",
  },
  {
    kicker: '4.3', title: "Comandos, opciones y argumentos", sub: "cd, ls, dir, pwd, help y man",
    body: `
      <p class="lede">Los comandos de la CLI siguen una sola sintaxis: <b>comando</b>, <b>opciones</b>, <b>argumentos</b>. El comando es el programa que se ejecuta; las opciones (también llamadas interruptores o banderas, que suelen empezar con un guion) cambian cómo funciona o qué produce; los argumentos indican sobre qué trabaja, como un archivo o una ruta.</p>
      ${tbl(['command', "qué hace"], [[C('ls'), "lista el directorio de trabajo, sin archivos ocultos"], [C("ls -a"), "lo lista todo, también archivos y directorios ocultos"], [C("ls user1"), "lista el directorio user1, sin archivos ocultos"], [C("ls -a user1"), "lista user1, también con archivos ocultos"]])}
      <p>Para moverse: ${C('cd')} cambia el directorio de trabajo, ${C('ls')} lista un directorio (Mac/Linux), ${C('dir')} muestra un directorio (Windows) y ${C('pwd')} muestra el directorio de trabajo (Mac/Linux). Con ${C('cd')}:</p>
      ${tbl(['command', "se mueve a"], [[C("cd subdirectory_name"), "un subdirectorio de la ubicación actual"], [C("cd .."), "un paso hacia el directorio raíz"], [C("cd ~"), "el directorio personal"], [C("cd /"), "el directorio raíz"]])}
      <p>La sesión de la figura ejecuta ${list(M.SESSION.map(s => C(s.c)))}. Los nombres que empiezan con un punto, como ${C('.bashrc')}, están ocultos: solo aparecen con ${C('-a')}.</p>
      <p>${C('help')} da un panorama de un comando; ${C('man')} da su documentación detallada, cada opción y su uso.</p>`,
    cam: { target: [ST.cli + 4.6, 2.2, 0], az: -2, el: 6, dist: 28 }, lit: 'term', look: {}, scene: 'cli',
    fig: "Una sesión, comando por comando",
  },
  {
    kicker: '4.3', title: "Transferencia segura de archivos", sub: "SSH y SFTP",
    body: `
      <p class="lede"><b>SSH</b> (Secure Shell) es un protocolo que se usa en la CLI para conectarse de forma segura a sistemas remotos. Cifra todos los datos que se intercambian entre el usuario y el dispositivo remoto.</p>
      <p><b>SFTP</b> (Secure File Transfer Protocol, protocolo seguro de transferencia de archivos) transfiere archivos entre dispositivos. Usa SSH para la conexión, así que todos los datos, incluidas las credenciales de inicio de sesión, van cifrados en el camino. SSH y SFTP usan ambos el <b>puerto ${M.SFTP.port}</b>.</p>
      <p>Una sesión comienza con ${C("sftp <remote_username>@<remote_hostname_or_IP_address>")}. Para llegar al usuario ${M.SFTP.user} en ${M.SFTP.host} (el ejemplo del marco del curso):</p>
      ${pre(M.SFTP_LINES.map(([, l]) => l))}
      <p>Luego el usuario introduce la contraseña; como medida de seguridad, no se muestra nada mientras se escribe. Dentro de la sesión, ${C('ls')}, ${C('cd')} y ${C('pwd')} actúan sobre el dispositivo <b>remoto</b>. ${C("get filename")} <b>descarga</b> un archivo del dispositivo remoto al local; ${C("put filename")} <b>sube</b> uno del dispositivo local al remoto.</p>`,
    cam: { target: [ST.sftp, 2.2, -0.6], az: -4, el: 14, dist: 42 }, lit: 'tunnel', look: {}, scene: 'sftp',
    fig: "Una sesión SFTP sobre SSH",
  },
  {
    kicker: '4.4', title: "Salir de la red local", sub: "la puerta de enlace predeterminada y NAT",
    body: `
      <p class="lede">Para direccionar los datos, un host emisor compara su propia dirección IPv4 y su máscara de subred con las del destino. Si el destino está en una <b>red distinta</b>, los datos van a la <b>puerta de enlace predeterminada</b> y deben viajar a través de uno o más enrutadores.</p>
      <p>La laptop de la figura es ${N.priv} con máscara ${N.mask}: su red es ${M.netOf(N.priv, N.mask)}. El servidor web, ${N.server}, está en la red ${M.netOf(N.server, N.mask)}, que es distinta, así que el paquete va a la puerta de enlace, ${N.gw}. Un paquete para ${N.peer} (red ${M.netOf(N.peer, N.mask)}) iría directo a ese equipo.</p>
      <p>La <b>traducción de direcciones de red</b> (NAT) permite que los dispositivos internos con direcciones IP privadas envíen datos a dispositivos externos y los reciban de ellos. La puerta de enlace reemplaza la dirección de origen de cada paquete saliente con su única dirección externa, de modo que muchos dispositivos comparten una sola dirección IP pública. NAT conserva las direcciones públicas y agrega una capa de seguridad.</p>
      <p>En el ejemplo del marco del curso el enrutador reemplaza ${N.priv} con su dirección pública ${N.pub} cuando el tráfico sale. La respuesta del servidor web va dirigida a ${N.pub}, y el enrutador traduce el destino de vuelta a ${N.priv} para entregarla al dispositivo correcto.</p>`,
    cam: { target: [ST.nat + 0.2, 0.6, 0], az: -4, el: 34, dist: 49 }, lit: 'natpk', look: {}, scene: 'nat',
    fig: "NAT en la puerta de enlace",
  },
  {
    kicker: '4.4', title: "Tablas de enrutamiento y métricas", sub: "gana la métrica más baja",
    body: `
      <p class="lede">Los enrutadores y los switches con capacidad de enrutamiento usan una <b>tabla de enrutamiento</b> para decidir adónde enviar los paquetes: enumera las redes conocidas y la mejor ruta a cada una. Un <b>salto</b> es cada reenvío de un enrutador a otro; el primero pasa por la puerta de enlace, los siguientes suelen pasar por enrutadores operados por ISP. En la red de destino, el último enrutador entrega el paquete al dispositivo según su dirección IP privada.</p>
      <p>Una entrada de la tabla de enrutamiento contiene la dirección y la máscara de subred de la red de destino, la dirección del siguiente salto, la interfaz física hacia el siguiente salto y la <b>métrica</b>: una medida de costo, como los saltos o el tiempo. En la figura R1 tiene dos rutas a ${M.DEST.net}/${M.prefix(M.DEST.mask)}: por R2 (métrica ${M.metricVia('R2', M.COST)}) y por R3 (métrica ${M.metricVia('R3', M.COST)}). Gana la métrica más baja: ${arrow(M.BEST.p)}.</p>
      <p>Las rutas se establecen de forma <b>estática</b> o <b>dinámica</b> mediante un protocolo de enrutamiento, que define cómo se comunican los enrutadores y eligen los caminos. Las métricas reflejan condiciones como la distancia, la velocidad o el ancho de banda, y cambian con el tiempo según la congestión, las fallas o la velocidad del enlace. Cuando R3–R5 se congestiona, su métrica sube a ${M.JAM.cost}, la ruta por R3 cuesta ${M.metricVia('R3', M.COST_JAM)} y el tráfico pasa a ${arrow(M.BEST_JAM.p)}.</p>
      ${tbl(['protocol', "elige según"], [['RIP', "cuenta de saltos: el menor número de enrutadores entre origen y destino"], ['OSPF', "velocidad y ancho de banda del enlace, redirigiendo según haga falta para usar el camino más corto"], ['BGP', "enruta paquetes entre grandes secciones de internet operadas por ISP"], ['IS-IS', "estado del enlace, para calcular el camino más confiable"]])}
      <p>Los distintos protocolos calculan las métricas de forma diferente: RIP, que cuenta saltos, siempre mandaría este tráfico ${arrow(M.FEWEST)} (${M.FEWEST.length - 1} saltos).</p>`,
    cam: { target: [ST.rtable + 0.6, 1.4, -0.8], az: -4, el: 28, dist: 53 }, lit: 'rtab', look: {}, scene: 'rtable',
    fig: "Una tabla de enrutamiento; cambia una métrica",
  },
  {
    kicker: '4.4', title: "Rastrear una ruta", sub: "traceroute y tracert",
    body: `
      <p class="lede"><b>traceroute</b> (Mac/Linux) y <b>tracert</b> (Windows) son herramientas de línea de comandos que muestran el camino de un paquete desde la red de origen hasta la red de destino, mediante la dirección IPv4 de cada salto.</p>
      <p>Cada línea de la salida es un salto: su dirección IP o nombre de dominio y el tiempo de respuesta hasta él (aquí, tres intentos).</p>
      ${pre([`traceroute to ${M.TRACE.dest} (${M.TRACE.dest}), 30 hops max`, ...M.HOPS.map((_, i) => M.traceLine(i, false))])}
      <p>La salida sirve para <b>contar saltos</b> (${M.HOPS.length} aquí), encontrar <b>retrasos</b> y encontrar <b>puntos de falla</b>. El tiempo de respuesta salta unos ${M.BIG_JUMP[1].toFixed(1)} ms en el salto ${M.BIG_JUMP[0]}: el retraso está en el enlace entre los saltos ${M.BIG_JUMP[0] - 1} y ${M.BIG_JUMP[0]} (quizá un enlace de larga distancia). En la segunda pasada de la figura un enlace falla después del salto ${M.TRACE.fail}: el salto ${M.TRACE.fail} aún responde, y cada línea posterior es ${C('* * *')}, sin respuesta. La falla está justo después del último salto que respondió.</p>`,
    cam: { target: [ST.trace, 2.0, -0.6], az: -4, el: 20, dist: 51 }, lit: 'tout', look: {}, scene: 'trace',
    fig: "traceroute, salto a salto",
  },
  {
    kicker: '4.5', title: "Amenazas dentro de una red administrada", sub: "uso indebido, acceso físico, movimiento lateral",
    body: `
      <p class="lede">No todas las amenazas vienen de fuera. En una red grande administrada, los impactos de tres amenazas comunes son:</p>
      <p><b>Uso indebido por parte de los usuarios.</b> El acceso no autorizado, la exposición de datos o la interrupción de servicios pueden venir de un uso indebido accidental o intencional: personas que acceden a recursos más allá de su función, que manejan mal los datos o que no siguen los procedimientos seguros.</p>
      <p><b>Acceso físico.</b> Quien logra entrar a áreas seguras puede llegar directamente a los dispositivos conectados a la red, robar datos o manipular el equipo. El <b>tailgating</b> (seguir de cerca a alguien autorizado), el <b>piggybacking</b> (colarse con su permiso) y el robo de laptops y servidores eluden los controles de acceso físico y aumentan el riesgo de un compromiso interno.</p>
      <p><b>Movimiento lateral.</b> Cuando un adversario o un software malicioso se mueve por una red, el resultado puede ser un compromiso generalizado de datos, interrupciones del servicio o la pérdida del control administrativo. Es más probable en redes segmentadas o grandes que carecen de monitoreo interno, límites de control de acceso o contención.</p>
      <p>En la figura una computadora infectada se propaga a las ${M.LAT.n} de una red plana. Dividida en dos segmentos detrás de un firewall, la misma infección se detiene en ${M.LAT.seg}: la <b>segmentación</b> restringe el acceso entre grupos de dispositivos y limita el movimiento lateral.</p>`,
    cam: { target: [ST.threat + 1.2, 0.4, 0], az: -4, el: 42, dist: 53 }, lit: 'fw', look: {}, scene: 'threat',
    fig: "Movimiento lateral, contenido",
  },
  {
    kicker: '4.5', title: "Elegir controles de seguridad", sub: "políticas, controles físicos, acceso",
    body: `
      <p class="lede">Las organizaciones combinan <b>controles de seguridad</b> para reducir el impacto de distintas vulnerabilidades. Los administradores sopesan la probabilidad y el impacto de cada amenaza y eligen controles rentables, escalables y adecuados para el entorno administrado.</p>
      <p>Las <b>políticas y procedimientos</b> reducen las vulnerabilidades relacionadas con los usuarios al definir el comportamiento aceptable y estandarizar cómo se usan los sistemas y los datos, con lo que disminuyen las configuraciones erróneas, el mal manejo y el acceso indebido:</p>
      ${tbl(['policy', 'defines'], M.POLICIES)}
      <p>Los <b>controles físicos</b> reducen el impacto del acceso directo a los dispositivos: cercas, cámaras y seguridad en el sitio para disuadirlo; lectores de tarjetas y vestíbulos de control de acceso para controlar la entrada; dispositivos bajo llave en cuartos seguros o gabinetes de servidores; candados de cable en computadoras de escritorio y laptops; y personal capacitado para reconocer la ingeniería social y responder a ella.</p>
      <p><b>Contra el acceso no autorizado:</b> políticas de contraseñas robustas y bloqueo de cuentas; el principio de <b>mínimo privilegio</b>; segmentación entre grupos de dispositivos para limitar el movimiento lateral; firewalls que bloquean el tráfico no autorizado hacia los sistemas protegidos; y monitoreo de red para detectar actividad sospechosa y dar la alerta.</p>`,
    cam: { target: [ST.threat + 4.8, 0.4, 0], az: -4, el: 40, dist: 40 }, lit: 'segd', look: {}, scene: 'threat',
    fig: "Un firewall entre segmentos",
  },
  {
    kicker: '4.5', title: "Leer los registros del IDS y el IPS", sub: "amenazas y problemas que no son ataques",
    body: `
      <p class="lede">Las herramientas <b>IDS</b> (sistema de detección de intrusiones) e <b>IPS</b> (sistema de prevención de intrusiones) monitorean y analizan el tráfico en busca de señales de comportamiento sospechoso o malicioso. Un IDS monitorea el tráfico y <b>genera alertas</b> cuando detecta una amenaza; un IPS inspecciona el tráfico y puede <b>bloquear</b> de inmediato el tráfico sospechoso.</p>
      <p>En la figura el IDS vigila una copia del tráfico y emite una alerta con cada paquete malicioso; el IPS, en línea, los detiene.</p>
      <p>Revisar sus registros con regularidad permite detectar pronto la actividad sospechosa, para responder más rápido, y ayuda a afinar las políticas de seguridad y reducir las falsas alertas. Un registro hipotético:</p>
      ${pre(M.LOG.map(([t, l, m]) => `${t}  ${l.padEnd(5)}  ${m}`))}
      ${tbl(["indicadores de una amenaza de seguridad", "indicadores de un problema de rendimiento o de configuración"], [["intentos fallidos repetidos de inicio de sesión", "aumentos repentinos del volumen de tráfico o de la tasa de paquetes"], ["intentos de acceso fuera del horario laboral", "pérdidas frecuentes de paquetes o errores de tiempo de espera agotado"], ["conexiones a direcciones IP maliciosas conocidas", "uso indebido de protocolos o comportamiento inesperado de los servicios"], ["alertas por firmas de malware o archivos sospechosos", "conexiones fallidas repetidas o interrupciones del servicio"], ["escaneos de red no autorizados", '']])}
      <p>Las primeras ${M.LOG.filter(l => l[3] === 'threat').length} líneas sugieren un atacante (en rojo); las últimas ${M.LOG.filter(l => l[3] === 'performance').length} sugieren problemas técnicos, no causados necesariamente por alguien, que aun así afectan la disponibilidad y la confiabilidad (en azul).</p>`,
    cam: { target: [ST.ids, 1.8, -0.4], az: -4, el: 22, dist: 51 }, lit: 'ipswall', look: {}, scene: 'ids',
    fig: "Un IDS alerta; un IPS bloquea",
  },
  {
    kicker: '4.5', title: "Configurar una VLAN", sub: "un plan, ID, puertos y una verificación",
    body: `
      <p class="lede">Una <b>VLAN</b> (LAN virtual) separa lógicamente los dispositivos en grupos aislados por departamento, función del usuario o tipo de dispositivo. Las VLAN limitan el tráfico de difusión, reducen la congestión y ayudan a restringir el acceso a sistemas sensibles. Los dispositivos de VLAN distintas no pueden comunicarse a menos que se habilite el enrutamiento.</p>
      <p>Configurar una empieza con un <b>plan de segmentación</b> que agrupa a los usuarios o dispositivos por función o nivel de seguridad. Cada VLAN recibe un <b>ID de VLAN</b> único y se le puede poner nombre. Los dispositivos se unen a una VLAN al conectarse a puertos del switch configurados con su ID. El ejemplo doméstico del marco del curso:</p>
      ${tbl(['VLAN', 'ports', 'devices'], M.VLANS.map(([id, , ps, d]) => [id, `${ps[0]}–${ps[ps.length - 1]}`, d]))}
      <p>Un <b>puerto de acceso</b> conecta un dispositivo a una sola VLAN; un <b>puerto troncal</b> (trunk) lleva el tráfico de muchas VLAN entre switches o enrutadores. En el switch, mediante la CLI o una GUI: crea la VLAN, asígnale su ID y asigna sus puertos; los dispositivos de esos puertos se unen a ella automáticamente.</p>
      <p>Para verificar: los dispositivos de la misma VLAN deben alcanzarse entre sí, y los de VLAN distintas solo si se configuró el enrutamiento, lo que prueban ${C('ping')} y ${C('traceroute')}; ${C("show vlan brief")} muestra cada VLAN y sus puertos. En la figura una difusión de cada VLAN, por turno, llega solo a sus propios puertos.</p>`,
    cam: { target: [ST.vlan, 2.0, 0], az: -4, el: 22, dist: 46 }, lit: 'bcast', look: {}, scene: 'vlan',
    fig: "Cuatro VLAN en un switch",
  },
  {
    kicker: '4.6', title: "IPv6", sub: "128 bits, escritos en forma corta",
    body: `
      <p class="lede"><b>IPv6</b> se creó para admitir el rápido aumento de dispositivos conectados a internet y para atender el agotamiento esperado del espacio de direcciones IPv4.</p>
      <p>Una dirección IPv6 tiene <b>${B6.bits} bits</b>, que suelen agruparse en <b>${B6.hextets} hextetos</b> de ${B6.per} bits, escritos en hexadecimal y separados por dos puntos. Eso permite 2<sup>${B6.bits}</sup> ≈ ${M.sci(M.SPACE6)} direcciones, suficientes para que cada dispositivo tenga una dirección única y enrutable a nivel global; los 32 bits de IPv4 permiten 2<sup>32</sup> = ${Number(M.SPACE4).toLocaleString('en-US')}.</p>
      <p>La forma <b>comprimida</b> omite los ceros iniciales de cada hexteto y reemplaza una serie de hextetos formados solo por ceros con dos signos de dos puntos, ${C('::')} (solo una vez en una dirección, o no se podría volver a leer). Los ejemplos del marco del curso:</p>
      ${tbl(['full', 'compressed'], E6.map(a => [C(a), C(M.compress(a))]))}
      <p>En la figura cada dirección pierde sus ceros iniciales, y luego su serie de ceros (en rojo) se cierra en ${C('::')}. IPv6 también transmite los datos con más eficiencia que IPv4, gracias a los encabezados y a los procesos de enrutamiento simplificados.</p>`,
    cam: { target: [ST.ipv6, 1.6, 0], az: -2, el: 4, dist: 32 }, lit: 'zrun', look: {}, scene: 'ipv6',
    fig: "Una dirección IPv6, comprimida",
  },
  {
    kicker: '4.6', title: "Diseñar para la confiabilidad", sub: "redundancia, monitoreo, controles, parches",
    body: `
      <p class="lede">La <b>redundancia</b> mejora la confiabilidad al mantener soluciones de respaldo listas por si falla un sistema principal.</p>
      <p>Estrategias comunes: energía de respaldo mediante generadores o un <b>UPS</b> (no break); enrutadores y switches secundarios; internet móvil o satelital durante una caída del ISP principal; y copias de seguridad periódicas de los datos críticos. En la figura el enrutador principal falla y el secundario lleva el tráfico (en azul); el ISP se cae y un enlace móvil lo lleva; falla la energía y el UPS mantiene todo en marcha.</p>
      <p>Las herramientas de <b>monitoreo y alertas</b> ayudan a garantizar la disponibilidad al detectar rápidamente fallas o actividad sospechosa: cada falla de la figura genera una alerta.</p>
      <p>Los <b>controles de seguridad</b>, como firewalls, sistemas de prevención de intrusiones y controles de acceso, reducen el riesgo de interrupciones causadas por ataques o configuraciones erróneas.</p>
      <p>Aplicar y documentar las <b>actualizaciones y parches de software</b> reduce el riesgo de fallas, y reduce el tiempo de recuperación si llega a ocurrir una interrupción.</p>`,
    cam: { target: [ST.redund + 0.2, 0.8, 0], az: -4, el: 34, dist: 51 }, lit: 'flow', look: {}, scene: 'redund',
    fig: "Respaldos que toman el relevo",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "La red de una tienda (terminales de caja, un servidor de inventario, una puerta de enlace) unida a enrutadores de ISP y, a través de ellos, a un servidor de pagos.", facts: () => [['devices', Object.keys(M.NET0.at).length], ['route', `${M.ROUTE0.length - 1} hops`]] },
  pay0: { text: "Un pago con tarjeta que sale (en rojo) y la aprobación que regresa (en azul), enrutador por enrutador.", facts: () => [["saltos de ida", M.ROUTE0.length - 1]] },
  conf: { text: `Confidencialidad: ${M.CIA[0].means}.`, facts: () => M.CIA[0].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  integ: { text: `Integridad: ${M.CIA[1].means}.`, facts: () => M.CIA[1].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  avail: { text: `Disponibilidad: ${M.CIA[2].means}.`, facts: () => M.CIA[2].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  triad: { text: "La comunicación de red segura y confiable depende de las tres. Las violaciones suelen darse juntas, con mayor impacto.", facts: s => { const c = M.ciaAt(at(s, 'cia')); return [["averiado ahora", c.on > 0.5 ? (c.k === 3 ? "los tres" : M.CIA[c.k].name) : 'none']]; } },
  txbars: { text: "Pagos con tarjeta por hora en una tienda hipotética un sábado.", facts: () => [["todo el día", M.TX_DAY], ["hora pico", `${M.clock(M.HOURS.from + M.HOURS.tx.indexOf(Math.max(...M.HOURS.tx)))}, ${Math.max(...M.HOURS.tx)}`]] },
  outwin: { text: `La misma interrupción de ${M.OUT.len} horas en dos momentos distintos. El momento cambia el impacto.`, facts: () => [[`at ${M.clock(M.OUT.peak)}`, `${M.MISS_PEAK} missed`], [`at ${M.clock(M.OUT.low)}`, `${M.MISS_LOW} missed`]] },
  lan1: { text: "Una red local (laptops, un teléfono, una puerta de enlace que además es el servidor DHCP) y un servidor DNS en internet.", facts: () => [['gateway', M.DHCP.gw], ["servidor DNS", M.DHCP.dns]] },
  asks: { text: "DHCP asigna una dirección; DNS convierte un nombre en una dirección; ARP encuentra la dirección MAC que corresponde a una dirección IP local.", facts: s => { const a = M.addressAt(at(s, 'address')); return [['now', M.ADDR_STEPS[a.k][0]], ['', M.ADDR_STEPS[a.k][1]]]; } },
  card: { text: "Lo que aprende la laptop, paso a paso.", facts: () => [["dirección IP", M.DHCP.ip], [M.DNS.name, M.DNS.ip], ["MAC de la puerta de enlace", M.MAC.gw]] },
  lanes2: { text: `Cada carril: un emisor, un enlace y un receptor. La pieza ${M.TU.lost + 1} se pierde en ambos.`, facts: () => [['pieces', M.TU.n]] },
  tcp: { text: "TCP: orientado a la conexión. Cada segmento recibe acuse de recibo; el que falta se reenvía. Para transferencias completas y exactas.", facts: () => [['delivered', `${M.TU.n} of ${M.TU.n}`], ["terminado a los", `${M.TCP_DONE.toFixed(1)} s`]] },
  udp: { text: "UDP: sin conexión. Nada recibe acuse de recibo ni se reenvía. Para la velocidad: streaming, juegos en línea.", facts: () => [['delivered', `${M.TU.n - 1} of ${M.TU.n}`], ["terminado a los", `${M.UDP_DONE.toFixed(1)} s`]] },
  osi: { text: "El modelo OSI: siete capas, organizadas por función.", facts: () => M.OSI.map(([n, nm, pdu]) => [`${n} ${nm}`, pdu]) },
  tcpip: { text: "El modelo TCP/IP: cuatro capas. Acceso a la red es OSI 1–2; internet, 3; transporte, 4; aplicación, 5–7.", facts: () => M.TCPIP.map(([nm, , pdu]) => [nm, pdu]) },
  pdu: { text: "La unidad de datos de protocolo: envuelta con un encabezado en las capas de transporte, red y enlace de datos (y una cola en el enlace de datos), y luego enviada como bits.", facts: s => { const o = M.osiAt(at(s, 'osi')); return [['layer', `${o.layer} · ${M.OSI[o.layer - 1][1]}`], ['PDU', M.OSI[o.layer - 1][2]]]; } },
  tstack: { text: "Lo que hay en cada capa, desde los cables abajo hasta el software arriba.", facts: () => M.TLAYERS.map(([a, b]) => [a, b]) },
  checker: { text: "La revisión avanza una capa a la vez, en el orden del enfoque, hasta encontrar la falla.", facts: s => { const t = M.troubleAt(at(s, 'trouble')); return [['approach', M.APPROACH[t.k][0]], ["capas revisadas hasta la falla", M.checksTo(M.APPROACH[t.k][2])]]; } },
  fs: { text: "Un sistema de archivos de Linux: el directorio raíz, /, y los directorios anidados en él. Los nombres que empiezan con un punto están ocultos.", facts: () => [["directorio personal", M.HOME], ["oculto aquí", '.bashrc, .profile']] },
  cwd: { text: "El directorio de trabajo: donde se ejecutan los comandos y donde empiezan las rutas relativas.", facts: s => { const c = M.cliAt(at(s, 'cli')), S = M.SESSION[c.k]; return [['now', c.move > 0.5 ? S.after : S.before]]; } },
  term: { text: "La terminal: un prompt que muestra el directorio de trabajo, el comando escrito y su salida.", facts: s => { const c = M.cliAt(at(s, 'cli')); return [['command', M.SESSION[c.k].c], ['output', M.SESSION[c.k].out || "ninguno: cambia el prompt"]]; } },
  ends: { text: `El dispositivo local y el host remoto ${M.SFTP.host}.`, facts: () => [['user', M.SFTP.user], ["inicio remoto", M.SFTP.home]] },
  tunnel: { text: "Una conexión SSH: todos los datos, incluidas las credenciales, van cifrados entre los dos extremos.", facts: () => [['port', M.SFTP.port], ["usado por", "SSH y SFTP"]] },
  files: { text: "get descarga del dispositivo remoto al local; put sube del local al remoto.", facts: () => [['get', M.SFTP.get], ['put', M.SFTP.put]] },
  term2: { text: "La sesión SFTP, escrita en la CLI local. La contraseña no se muestra mientras se escribe.", facts: () => [['connect', `sftp ${M.SFTP.user}@${M.SFTP.host}`]] },
  lan2: { text: `Una red doméstica, ${M.netOf(N.priv, N.mask)}/${M.prefix(N.mask)}, detrás de una puerta de enlace con una dirección pública.`, facts: () => [['private', `${N.priv}, ${N.peer}`], ['public', N.pub]] },
  natpk: { text: "Al salir, la puerta de enlace reemplaza la dirección de origen privada por la pública; al entrar, traduce el destino de vuelta.", facts: s => { const n = M.natAt(at(s, 'nat')); return [['now', n.back > 0 ? `respuesta a ${N.pub} → ${N.priv}` : `desde ${N.priv} → ${N.pub}`]]; } },
  rnet: { text: "Enrutadores unidos por enlaces, cada uno con una métrica. Las métricas más bajas indican rutas más eficientes.", facts: () => G_R.links.filter(([, b]) => b !== 'D').map(([a, b]) => [`${a}–${b}`, M.COST[M.ekey(a, b)]]) },
  rpath: { text: "La ruta con la métrica total más baja. Cambia cuando cambian las métricas.", facts: s => { const r = M.rtableAt(at(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return [['route', arrow(b.p)], ['metric', b.cost]]; } },
  rtab: { text: "La tabla de enrutamiento de R1: dos entradas para la misma red de destino. Se usa la de métrica más baja.", facts: s => { const j = M.rtableAt(at(s, 'rtable')).jam, c = j ? M.COST_JAM : M.COST; return [["por R2", M.metricVia('R2', c)], ["por R3", M.metricVia('R3', c)]]; } },
  hops: { text: "El camino desde tu computadora: la puerta de enlace, los enrutadores del ISP, el destino.", facts: () => [['hops', M.HOPS.length]] },
  tfail: { text: `Un enlace que falla después del salto ${M.TRACE.fail}: los saltos posteriores nunca responden.`, facts: () => [["último salto que respondió", `${M.TRACE.fail}: ${M.HOPS[M.TRACE.fail - 1][0]}`]] },
  tout: { text: "La salida de traceroute: una línea por salto, con su dirección y tres tiempos de respuesta.", facts: () => [['hops', M.HOPS.length], ["mayor salto", `salto ${M.BIG_JUMP[0]}, +${M.BIG_JUMP[1].toFixed(1)} ms`]] },
  flat: { text: "Una red plana: nada dentro de ella impide que un dispositivo comprometido llegue a los demás.", facts: s => [['compromised', `${M.infected(at(s, 'threat'), false)} of ${M.LAT.n}`]] },
  segd: { text: "Los mismos dispositivos en dos segmentos, con un límite de control de acceso entre ellos.", facts: s => [['compromised', `${M.infected(at(s, 'threat'), true)} of ${M.LAT.n}`]] },
  fw: { text: "Un firewall entre los segmentos bloquea el tráfico no autorizado y contiene el compromiso.", facts: () => [['limits', "movimiento lateral"]] },
  line: { text: "Tráfico de internet hacia el switch de la red.", facts: () => [['packets', M.STREAM.n], ['malicious', M.STREAM.bad.length]] },
  idsbox: { text: "Un IDS monitorea el tráfico y genera alertas cuando detecta una amenaza. No detiene el tráfico.", facts: () => [['action', 'alert']] },
  ipswall: { text: "Un IPS inspecciona el tráfico en línea y puede bloquear de inmediato el tráfico sospechoso.", facts: () => [['action', 'block']] },
  stream: { text: "Paquetes: normales (en papel) y maliciosos (en rojo).", facts: () => [['malicious', M.STREAM.bad.map(i => `packet ${i + 1}`).join(', ')]] },
  log: { text: "Líneas del registro: indicadores de amenazas (en rojo) y de problemas de rendimiento o de configuración (en azul).", facts: () => [['threat', M.LOG.filter(l => l[3] === 'threat').length], ['performance', M.LOG.filter(l => l[3] === 'performance').length]] },
  switch: { text: `Un switch con ${M.PORTS} puertos de acceso, cada uno configurado con un ID de VLAN.`, facts: () => M.VLANS.map(([id, nm, ps]) => [`VLAN ${id} ${nm}`, `ports ${ps.join(', ')}`]) },
  vdevs: { text: "Dispositivos agrupados por función: oficina, inteligentes e IoT, multimedia, familia.", facts: () => M.VLANS.map(([id, , , d]) => [`VLAN ${id}`, d]) },
  bcast: { text: "Una difusión llega solo a los puertos de la VLAN del emisor.", facts: s => { const v = M.vlanAt(at(s, 'vlan')); return [["desde el puerto", v.from], ['VLAN', M.vlanOf(v.from)]]; } },
  vbrief: { text: "show vlan brief: cada VLAN, su nombre y estado, y sus puertos.", facts: () => [['VLANs', M.VLANS.length]] },
  hextets: { text: `${B6.hextets} hextetos de ${B6.per} bits cada uno, en hexadecimal.`, facts: s => { const v = M.ipv6At(at(s, 'ipv6')); return [['full', E6[v.k]], ['compressed', M.compress(E6[v.k])]]; } },
  zrun: { text: "La serie más larga de hextetos formados solo por ceros, reemplazada por :: (una vez por dirección).", facts: () => [['addresses', `2^${B6.bits}`]] },
  rnet2: { text: "Un switch, dos enrutadores, dos salidas a internet.", facts: () => [['routers', 2], ["salidas", 2]] },
  ups: { text: "Un sistema de alimentación ininterrumpida: energía de respaldo cuando falla la red eléctrica.", facts: s => [['power', M.redundAt(at(s, 'redund')).k === 3 ? "desde el UPS" : 'mains']] },
  failpt: { text: "La parte que falló en esta etapa del ciclo.", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['stage', M.FAILS[r.k][0]], ["lo que toma el relevo", M.FAILS[r.k][1]]]; } },
  flow: { text: "Tráfico de la red a internet: en rojo por la ruta habitual, en azul por un respaldo.", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['route', arrow(M.RED_ROUTES[r.k])]]; } },
};
