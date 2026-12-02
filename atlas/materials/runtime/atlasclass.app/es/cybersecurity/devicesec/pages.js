// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every digest comes from model.js. Every person, password, device, address and log
// is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const [T0a, T0b] = M.TRY0;
const D5 = M.DIG5, h5 = M.HASH_BITS;
const rule = r => `${String(r[0]).padEnd(5)} ${String(r[1]).padEnd(3)} ${String(r[2]).padEnd(3)} port ${String(r[3]).padEnd(3)} ${String(r[4]).padEnd(11)} # ${r[5]}`;
const pk = p => `${p[0]} ${p[1]} port ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}`;
const ip = k => M.IP18.find(r => r.kind === k);
const [BF, SP, CS, UN] = ["adivinación en línea (fuerza bruta)", "password spraying (rociado de contraseñas)", "relleno de credenciales (credential stuffing)", "inicio de sesión inusual"].map(ip);
const lineNo = e => M.LOG18.indexOf(e) + 1;
const linesOf = r => M.LOG18.filter(e => e.ip === r.ip).map(lineNo);
const span = a => `${a[0]}–${a[a.length - 1]}`;
const setRows = M.SETS.map(([nm, n]) => [nm, n, M.sci(n ** M.LEN12), M.human(M.secs(n ** M.LEN12))]);
const lenRows = M.LENS12.map(L => [L, M.sci(94 ** L), M.human(M.secs(94 ** L))]);
const fwRows = M.PKTS15.map((p, i) => [pk(p), `rule ${M.FW15[i] + 1}`, M.RULES15[M.FW15[i]][0]]);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Protección de dispositivos", sub: "malware, hash, autenticación y registros",
    body: `
      <p class="lede">Un dispositivo nunca necesita conocer tu contraseña. Solo necesita saber en qué <b>hash</b> se convierte tu contraseña.</p>
<p>En la figura (usuarios hipotéticos), ${T0a.u} escribe su contraseña. El dispositivo la pasa por una función hash y compara el resultado con el hash guardado para ella: ${c(M.short(T0a.h))}. Coinciden y el dispositivo se desbloquea.</p>
<p>Luego alguien prueba “${esc(T0b.p)}”, con una letra de diferencia. Su hash, ${c(M.short(T0b.h))}, no se parece en nada al de ella, así que el inicio de sesión falla.</p>
<p>Este capítulo es la Unidad 4 de AP Ciberseguridad, <b>Protección de dispositivos</b> (unas 23 sesiones de clase): los tipos de dispositivos y el malware que los ataca (4.1), cómo los dispositivos autentican a los usuarios y cómo los adversarios atacan las contraseñas (4.2), cómo se protegen los dispositivos (4.3) y cómo se detectan en los registros los ataques contra ellos (4.4).</p>
<p>El examen se pondera por habilidad, no por unidad: Analizar el riesgo, Mitigar el riesgo y Detectar ataques, de 25 a 40 % cada una. Su pregunta de respuesta abierta, un Análisis de seguridad de dispositivos, se basa en las políticas, los registros y las reglas de cortafuegos de esta unidad.</p>`,
    cam: { target: [ST.login + 0.6, 1.4, 0], az: -6, el: 18, dist: 40 }, lit: 'hasher0', look: {}, scene: 'login',
    fig: "Un inicio de sesión verificado por su hash",
  },
  {
    kicker: '4.1', title: "Dispositivos de cómputo", sub: "servidores, personales, portátiles, integrados",
    body: `
      <p class="lede">Los dispositivos almacenan, procesan y transmiten los datos digitales del mundo. El CED los clasifica en cuatro tipos.</p>
<p>Las <b>computadoras servidor</b> ofrecen uno o más servicios a otras computadoras (DNS, DHCP, FTP). Cualquier computadora puede ser servidor; en una empresa, los servidores suelen tener más capacidad de procesamiento y almacenamiento que una computadora personal.</p>
<p>Las <b>computadoras personales</b> están diseñadas para el trabajo o el esparcimiento de una sola persona: procesamiento de texto, diseño gráfico, navegación web, contenido multimedia. Incluyen las computadoras de escritorio, las laptops y las notebooks.</p>
<p>Las <b>computadoras portátiles de mano</b> (computadoras móviles, aparatos de información) son más pequeñas y funcionan con batería: tabletas, teléfonos inteligentes y dispositivos vestibles como los relojes inteligentes.</p>
<p>Las <b>computadoras integradas</b> son parte de una máquina, con conjuntos de instrucciones específicos para sus componentes especializados. Tienden a ser más lentas y baratas, con almacenamiento mínimo. Los dispositivos cotidianos con computadoras integradas suelen llamarse dispositivos del <b>Internet de las cosas (IoT)</b>: en autos, trenes y aviones; en infraestructura crítica (interruptores de circuito en subestaciones, bombas en plantas de tratamiento de agua); en equipo médico (bombas de infusión, resonancias magnéticas, marcapasos, bombas de insulina); y en lavadoras, cafeteras y termostatos.</p>`,
    cam: { target: [ST.devices + 0.4, 1.0, 0], az: -6, el: 20, dist: 42 }, lit: 'kembedded', look: {}, scene: 'devices',
    fig: "Cuatro tipos de dispositivo de cómputo",
  },
  {
    kicker: '4.1', title: "Malware", sub: "software malicioso, según lo que hace",
    body: `
      <p class="lede">El <b>malware</b> es software malicioso que puede dañar o destruir un dispositivo o una red, o permitir a un adversario acceder a un dispositivo y a sus datos. Suele ser una herramienta dentro de un plan más grande.</p>
<p>La figura muestra la diferencia entre los dos primeros tipos. Un <b>virus</b> debe ser activado por un usuario que ejecuta o abre un archivo: el mismo archivo adjunto llega a las ${M.NPC} computadoras, pero solo se infectan las ${M.infected(M.VIRUS_AT, M.RUN.malware)} cuyos usuarios lo abren. Un <b>gusano</b> se propaga de una computadora a otra <b>sin interacción humana</b>: llega por sí solo a las ${M.NPC}.</p>
<p>Un <b>troyano</b> está incrustado en software que parece inofensivo; un <b>troyano de acceso remoto (RAT)</b> da al adversario acceso remoto al objetivo. El <b>ransomware</b> cifra los archivos de un dispositivo y exige un pago por la clave de descifrado dentro de un plazo fijo. El <b>spyware</b> rastrea las acciones de un usuario y las comunica al adversario; un <b>keylogger</b> (software o hardware) registra las pulsaciones de teclas, de las que pueden extraerse nombres de usuario y contraseñas.</p>
<p>Una <b>bomba lógica</b> se activa solo cuando se cumplen condiciones establecidas: una fecha y hora, un tipo o versión de sistema operativo, un conjunto de caracteres. Un <b>rootkit</b> se introduce en el sistema operativo, controla casi todos sus aspectos y puede volverse invisible a la detección.</p>
<p>La mayor parte del malware es un archivo o una colección de archivos. El <b>malware sin archivos</b> (fileless) vive en la RAM y usa programas legítimos ya instalados en el dispositivo.</p>`,
    cam: { target: [ST.malware, 0.4, 0], az: -4, el: 30, dist: 46 }, lit: 'worm', look: {}, scene: 'malware',
    fig: "Un gusano se propaga; un virus espera",
  },
  {
    kicker: '4.1', title: "Vulnerabilidades de los dispositivos", sub: "cómo se irrumpe en un dispositivo",
    body: `
      <p class="lede">Cada debilidad de abajo permite a un adversario causar pérdida, daño, interrupción o destrucción.</p>
<p><b>Software sin parches.</b> Los adversarios desarrollan exploits para vulnerabilidades conocidas. En un dispositivo sin parches, un exploit podría bloquear el sistema, vigilar al usuario, encender una cámara web o un micrófono, o tomar el control y robar o destruir información.</p>
<p><b>Autenticación débil.</b> Los adversarios adivinan la contraseña de un usuario o usan ingeniería social para que el usuario la revele.</p>
<p><b>Sin contraseña de BIOS o UEFI.</b> Un adversario puede arrancar en un modo especial (como el modo de recuperación) con mayores privilegios, o cargar su propio sistema operativo desde una unidad externa y alterar o crear perfiles de usuario, incluso cambiando contraseñas.</p>
<p><b>Autorun.</b> El malware de una unidad externa se ejecuta en cuanto se inserta la unidad, si el autorun está habilitado: la unidad al final del ciclo de la figura.</p>
<p><b>Puertos abiertos.</b> Los adversarios pueden aprovechar los puertos abiertos para conectarse a un dispositivo. En la figura (hipotética), los sondeos prueban los puertos ${list(M.PORTS.map(p => p[0]))}; solo el ${M.OPEN_PORTS.join(', ')} (${M.PORTS.find(p => p[2])[1]}) está abierto, y esa es la vía de entrada.</p>
<p><b>Sin cortafuegos, o con uno mal configurado</b>, no se puede filtrar los datos maliciosos enviados para interrumpir un dispositivo o tomar su control; <b>sin software antimalware</b>, el dispositivo queda más expuesto a que se instale malware.</p>`,
    cam: { target: [ST.weak - 1.2, 0.6, 0], az: -36, el: 24, dist: 42 }, lit: 'ports', look: {}, scene: 'weak',
    fig: "Sondeo de puertos; una unidad con autorun",
  },
  {
    kicker: '4.1', title: "Riesgo por las vulnerabilidades de los dispositivos", sub: "alto, moderado, bajo",
    body: `
      <p class="lede">El riesgo por las vulnerabilidades de los dispositivos proviene del acceso no autorizado o del malware que permite a un adversario hacerse pasar por un usuario autorizado, controlar un dispositivo de forma remota, cifrar su unidad para pedir un rescate o borrarlo.</p>
<p>Qué tan alto es el riesgo depende de la <b>criticidad</b> del dispositivo, de los servicios que presta y de los datos que almacena, combinada con la probabilidad de que la vulnerabilidad sea explotada. Los tres ejemplos del CED, de alto a bajo:</p>
${tbl(['risk', 'example', 'why'], [
        [M.RISKS[0][0], M.RISKS[0][1], "podría comprometer datos sensibles u operaciones críticas"],
        [M.RISKS[1][0], M.RISKS[1][1], "requisitos de autenticación débiles"],
        [M.RISKS[2][0], M.RISKS[2][1], "poco impacto si se explota"],
      ])}
<p>Los riesgos <b>altos</b> pueden comprometer datos sensibles u operaciones críticas. Los riesgos <b>moderados</b> surgen de requisitos de autenticación débiles o de vulnerabilidades con menos probabilidad de ser explotadas. Los riesgos <b>bajos</b> son vulnerabilidades que tendrían poco impacto si se explotaran.</p>
<p>Evaluar un dispositivo significa documentar cada vulnerabilidad con su probabilidad y su gravedad, y luego mitigar primero las más altas.</p>`,
    cam: { target: [ST.risk, 1.2, 0], az: -4, el: 16, dist: 38 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "Tres vulnerabilidades, clasificadas",
  },
  {
    kicker: '4.2', title: "Funciones hash", sub: "cualquier entrada, un resumen de longitud fija",
    body: `
      <p class="lede">Una <b>función hash criptográfica</b> (una función de resumen de mensaje) toma datos binarios de cualquier longitud, los procesa con un conjunto fijo de instrucciones y produce una cadena binaria de longitud fija: el <b>hash</b> (también llamado suma de verificación o resumen del mensaje).</p>
<p>Algunas muy conocidas: MD5; SHA-1, SHA-256 y SHA-512 (Algoritmo de Hash Seguro); NTHash; RIPEMD-160. La figura usa SHA-256, cuyo resumen siempre tiene ${h5['SHA-256']} bits, escritos como ${M.hexLen(h5['SHA-256'])} dígitos hexadecimales.</p>
${tbl(['input', 'SHA-256'], M.INPUTS5.map((s, i) => [esc(s), c(M.short(D5[i], 16))]))}
<p>Cuatro propiedades: <b>repetible</b>, la misma entrada siempre da el mismo hash (“${M.INPUTS5[0]}” las dos veces); <b>longitud fija</b>, ${M.hexLen(h5['SHA-256'])} dígitos para ${M.INPUTS5[0].length} caracteres o ${M.INPUTS5[3].length}; <b>resistencia a la preimagen</b>, dado un hash es inviable deducir la entrada; <b>resistencia a colisiones</b>, es difícil encontrar dos entradas con el mismo hash.</p>
<p>Cambiar una letra, de “${M.INPUTS5[0]}” a “${M.INPUTS5[1]}”, cambia ${M.DIFF5[1].length} de los ${M.hexLen(h5['SHA-256'])} dígitos (en rojo en la figura). Así, un hash puede mostrar que los datos no han sido alterados: cualquier cambio da un resumen distinto.</p>`,
    cam: { target: [ST.hash + 0.2, 0.8, 0], az: -4, el: 16, dist: 48 }, lit: 'digest5', look: {}, scene: 'hash',
    fig: "Una letra cambia todo el resumen",
  },
  {
    kicker: '4.2', title: "Colisiones", sub: "más entradas que salidas",
    body: `
      <p class="lede">Un hash de <i>n</i> bits tiene 2<sup><i>n</i></sup> salidas posibles. El número de entradas posibles es infinito, así que dos entradas distintas producirán inevitablemente el mismo hash: una <b>colisión</b>.</p>
<p>La figura lo reduce a un tamaño que se puede ver: un hash de juguete de ${M.TOY_BITS} bits (el primer dígito hexadecimal de SHA-256) tiene solo 2<sup>${M.TOY_BITS}</sup> = ${M.TOY_OUT} salidas. Si se introducen ${M.WORDS6.length} palabras, alguna salida tendrá que repetirse. Aquí ocurre pronto: “${M.WORDS6[M.FIRST6]}”, la palabra ${M.FIRST6 + 1}, cae en la salida ${M.BIN6[M.FIRST6]}, que ya ocupa “${M.WORDS6[M.PARTNER6]}”.</p>
<p>Un hash real tiene tantas salidas (2<sup>${h5['SHA-256']}</sup> en SHA-256) que encontrar una colisión probando entradas está fuera de alcance. Eso significa <b>resistente a colisiones</b>: las colisiones existen, pero son difíciles de encontrar.</p>
<p>Los adversarios intentan comprometer una función hash <b>forzando colisiones</b>. Si existe un algoritmo eficiente para forzar una colisión en una función hash, esta queda <b>obsoleta</b> (deprecated): ya no se usa en entornos seguros. ${list(M.DEPRECATED)} están obsoletos.</p>
${tbl(['hash', 'bits', 'outputs', ''], Object.entries(h5).map(([k, b]) => [k, b, `2<sup>${b}</sup>`, M.DEPRECATED.includes(k) ? 'deprecated' : '']))}`,
    cam: { target: [ST.collide, 1.4, 0], az: -4, el: 14, dist: 38 }, lit: 'balls6', look: {}, scene: 'collide',
    fig: "Diecisiete palabras, dieciséis salidas",
  },
  {
    kicker: '4.2', title: "Almacenamiento de contraseñas", sub: "con hash y con sal",
    body: `
      <p class="lede">Un servicio basado en contraseñas nunca debe guardar las contraseñas en texto plano: un adversario que llegara al directorio usuario:contraseña conocería de golpe las contraseñas de todos los usuarios.</p>
<p>En cambio, cada contraseña se convierte en hash y se guarda el <b>hash</b>. Al iniciar sesión, la contraseña ingresada se convierte en hash y se compara con el hash guardado; si coinciden, el usuario queda autenticado (la figura de apertura).</p>
<p>Los hashes son repetibles, así que dos usuarios con la misma contraseña tendrían hashes idénticos en el directorio. En la figura (hipotética), ${M.USERS7[0][0]} y ${M.USERS7[1][0]} eligieron “${M.PW7}”: ambos guardan ${c(M.short(M.PLAIN7[0]))}, y descifrar uno descifra los dos.</p>
<p>Para evitarlo, se calcula el hash de unos pocos bits aleatorios llamados <b>sal</b> junto con la contraseña de cada usuario. La sal de cada usuario es única, así que la misma contraseña da hashes distintos:</p>
${tbl(['user', 'salt', "SHA-256(sal + contraseña)"], M.USERS7.map(([u, s], i) => [u, c(s), c(M.short(M.SALTED7[i], 16))]))}
<p>La sal se guarda junto al hash; no es un secreto. Su función es hacer que el hash de cada usuario sea distinto.</p>`,
    cam: { target: [ST.salt, 0.8, 0], az: -4, el: 18, dist: 52 }, lit: 'salt7', look: {}, scene: 'salt',
    fig: "Misma contraseña, distinta sal",
  },
  {
    kicker: '4.2', title: "Ataques en línea y sin conexión", sub: "en el portal o sobre un archivo robado",
    body: `
      <p class="lede">Si un adversario compromete la contraseña de un usuario legítimo y la organización no ha activado la MFA ni otras protecciones, el adversario puede actuar con todo el acceso y los derechos de ese usuario.</p>
<p>Los ataques a contraseñas son <b>en línea</b> o <b>sin conexión</b> (offline). Un ataque <b>en línea</b> prueba combinaciones usuario:contraseña en un portal de autenticación activo. Un ataque <b>sin conexión</b> ha capturado una base de datos usuario:contraseña y ejecuta el ataque contra ella en la computadora del propio adversario, lo que <b>evita cualquier bloqueo de cuenta</b>.</p>
<p>La figura prueba las mismas ${M.GUESS8.length} contraseñas comunes (hipotéticas) de las dos maneras contra devon, cuya contraseña es la última. En el portal, la cuenta se bloquea tras ${M.LOCK} intentos no válidos, así que el intento ${M.HIT8 + 1} nunca se prueba. Sin conexión, se calcula el hash de cada intento y se compara con el hash robado, nada detiene la ejecución, y el intento ${M.HIT8 + 1}, “${M.GUESS8[M.HIT8]}”, coincide.</p>
<p>Los hashes no se pueden revertir; una herramienta sin conexión simplemente calcula el hash de contraseñas candidatas hasta que una coincide con el hash capturado, y esa contraseña luego inicia sesión en la cuenta real.</p>`,
    cam: { target: [ST.onoff + 0.6, 0.8, 0], az: -4, el: 22, dist: 48 }, lit: 'offline8', look: {}, scene: 'onoff',
    fig: "Un portal bloqueado; un hash robado",
  },
  {
    kicker: '4.2', title: "Spraying y relleno de credenciales", sub: "ataques en línea que explotan malos hábitos",
    body: `
      <p class="lede">Muchos usuarios eligen contraseñas fáciles de adivinar, y muchos reutilizan las mismas contraseñas (o variantes) en todas partes, pese a las advertencias para que no lo hagan.</p>
<p>El <b>password spraying</b> (rociado de contraseñas) prueba una sola contraseña común contra muchas cuentas distintas. En la figura (a la izquierda, hipotética) “${M.SPRAY.pw}” se prueba una vez en cada una de ${M.SPRAY.users.length} cuentas, y funciona en ${M.SPRAY.weak}. Un intento por cuenta se queda por debajo del límite de bloqueo de cada cuenta.</p>
<p>Algunos servicios y dispositivos (switches, routers, dispositivos IoT) vienen con un <b>usuario y contraseña administrativos predeterminados</b>. El <b>credential stuffing</b> (relleno de credenciales) intenta acceder con credenciales predeterminadas comunes o con credenciales de cuentas que han sido robadas. En la figura (a la derecha) se prueba una lista de pares predeterminados en un ${M.STUFF.device}; ${c(M.STUFF.pairs[M.STUFF.works].join(':'))} nunca se cambió.</p>
<p>Las credenciales robadas provienen de filtraciones: cuando se roba la base de datos de usuarios de una organización, los nombres de usuario, correos y contraseñas se venden o se publican en línea, y los adversarios suelen empezar probando las credenciales filtradas de un objetivo en otros servicios. Reutilizar contraseñas convierte una filtración en muchas.</p>`,
    cam: { target: [ST.spray - 0.4, 0.6, 0], az: -4, el: 26, dist: 54 }, lit: 'spray9', look: {}, scene: 'spray',
    fig: "Una contraseña, muchas cuentas; muchos pares, un router",
  },
  {
    kicker: '4.2', title: "Fuerza bruta, diccionario y tablas arcoíris", sub: "ataques sin conexión a hashes",
    body: `
      <p class="lede">Los ataques sin conexión usan herramientas automatizadas para descifrar hashes: calculan el hash de contraseñas posibles y comparan cada uno con un hash capturado.</p>
<p>Un ataque de <b>fuerza bruta</b> prueba <b>todas</b> las contraseñas que un usuario podría tener. Un PIN de ${M.PIN.digits} dígitos tiene ${M.PIN.base}<sup>${M.PIN.digits}</sup> = ${n0(M.PIN_ALL)} posibilidades: como máximo ${n0(M.PIN_ALL)} intentos y ${n0(M.PIN_AVG)} en promedio. Un ataque de <b>diccionario</b> prueba solo una <b>lista de contraseñas comunes</b>, muchas menos, y encuentra cualquier contraseña de la lista.</p>
<p>Un ataque de <b>tabla arcoíris</b> (rainbow table) calcula de antemano el hash de una lista de contraseñas comunes y arma una tabla con cada contraseña y su hash, <b>ordenada por hash</b>. Luego basta buscar el hash capturado en la tabla. En la figura (hipotética) la tabla contiene ${M.DICT10.length} contraseñas; de ${M.BREACH10.length} hashes capturados, se encuentran ${M.FOUND10.length} (${list(M.FOUND10.map(f => f.u))}). La contraseña larga y aleatoria de ${M.BREACH10.find(b => !M.look10(b.h)).u} no está en la tabla.</p>
<p>La sal derrota a la tabla. Con la sal ${c(M.SALT10)}, el hash de “monkey” se vuelve ${c(M.short(M.SALTED10))}, que no está en ninguna tabla precalculada: el adversario tendría que rehacer la tabla para cada sal.</p>`,
    cam: { target: [ST.crack - 1.6, 1.0, 0], az: -4, el: 12, dist: 44 }, lit: 'rainbow', look: {}, scene: 'crack',
    fig: "La búsqueda en una tabla arcoíris",
  },
  {
    kicker: '4.2', title: "Factores de autenticación", sub: "sabe, tiene, es, dónde",
    body: `
      <p class="lede">Los <b>mecanismos de autenticación</b> son controles técnicos que verifican la identidad de un usuario para que solo los usuarios autorizados accedan a un sistema. La prueba que presenta el usuario es un <b>factor</b>.</p>
${tbl(['factor', "qué es", 'examples'], M.FACTORS.map(([k, w, e]) => [k, w, e]))}
<p>Un <b>factor de conocimiento</b> debe ser difícil de adivinar para un adversario, y eso puede hacerlo más difícil de recordar para el usuario. Un <b>factor de posesión</b> es un objeto único del usuario; cuanto más difícil de obtener o copiar, más seguro. Los <b>factores biométricos</b> miden el cuerpo (huellas dactilares, huellas de la palma, rostro, iris o retina, voz) y son difíciles de duplicar porque son únicos de cada persona. Los <b>factores de ubicación</b> usan señales Wi-Fi, GPS, ajustes de zona horaria y direcciones IP, con reglas que permiten o niegan el acceso según el lugar.</p>
<p>La <b>autenticación multifactor (MFA)</b> usa más de un factor. Es más segura que la autenticación de un solo factor porque el usuario debe presentar al menos dos factores distintos. En la figura la puerta se abre solo después de una contraseña (${M.FACTORS[M.MFA[0]][0]}) y un código del teléfono del usuario (${M.FACTORS[M.MFA[1]][0]}): una contraseña robada por sí sola no basta.</p>`,
    cam: { target: [ST.factors + 0.2, 1.0, 0], az: -4, el: 18, dist: 44 }, lit: 'mfa', look: {}, scene: 'factors',
    fig: "Cuatro tipos de factor; dos para abrir",
  },
  {
    kicker: '4.2', title: "Ajustes de inicio de sesión", sub: "complejidad, longitud, antigüedad, historial, bloqueo",
    body: `
      <p class="lede">Los ajustes de inicio de sesión se configuran en el dispositivo. Cada uno hace que un ataque a contraseñas sea más lento o dure menos.</p>
<p><b>Complejidad</b>: una contraseña nueva debe incluir al menos un carácter de cada conjunto: mayúsculas (A–Z), minúsculas (a–z), dígitos (0–9) y los ${M.SPECIAL.length} caracteres especiales. Más conjuntos significan más posibilidades por carácter. Para ${M.LEN12} caracteres, y una herramienta sin conexión a ${M.sci(M.RATE12)} intentos por segundo (hipotéticos):</p>
${tbl(['sets', 'characters', `Contraseñas de ${M.LEN12} caracteres`, "para probarlas todas"], setRows)}
<p><b>Longitud mínima</b>: cada carácter adicional vuelve a multiplicar las posibilidades. Con los ${M.SETS[3][1]} caracteres:</p>
${tbl(['length', 'passwords', "para probarlas todas"], lenRows)}
<p>La <b>antigüedad máxima de la contraseña</b> exige un cambio cada cierto número de días, a menudo ${M.LOCKOUT.age.join(' or ')}; eso puede dejar fuera a un adversario que tenga una contraseña vieja, aunque algunas normas nacionales desaconsejan los cambios forzados, que enseñan patrones como PasswordFall2028. El <b>historial de contraseñas</b> guarda los ${M.LOCKOUT.history.join('–')} hashes anteriores para que un usuario no pueda reutilizar uno. El <b>bloqueo</b> bloquea la cuenta durante un periodo tras ${M.LOCKOUT.after.join('–')} intentos no válidos, lo que impide a un adversario adivinar sin fin en línea.</p>`,
    cam: { target: [ST.settings + 0.2, 1.6, 0], az: -4, el: 8, dist: 40 }, lit: 'bars12', look: {}, scene: 'settings',
    fig: "Contraseñas posibles, por conjuntos y por longitud",
  },
  {
    kicker: '4.3', title: "Políticas de seguridad de dispositivos", sub: "controles administrativos",
    body: `
      <p class="lede">Las políticas son <b>controles administrativos</b>: reglas escritas sobre cómo se usan los dispositivos de una organización.</p>
<p>Una <b>política de uso aceptable</b> describe lo que se permite, se prohíbe o se exige a los usuarios en los dispositivos de la organización: bloquear sitios específicos o tipos de sitios (redes sociales, videojuegos), exigir que el software se mantenga actualizado, permitir dispositivos periféricos, prohibir unidades o medios externos.</p>
<p>Una <b>política de contraseñas</b> establece los requisitos de las contraseñas: una longitud mínima o máxima; un tiempo mínimo o máximo que un usuario puede conservar una contraseña; una prohibición de reutilizarlas; reglas de construcción (sin palabras de diccionario, requisitos de conjuntos de caracteres); y la sugerencia de usar herramientas seguras de administración de contraseñas en lugar de anotarlas.</p>
<p>Una <b>política de instalación de software</b> indica qué software, si lo hay, pueden instalar los usuarios, normalmente con un proceso para solicitar el software que su rol necesita: una prohibición de instalar, un proceso de solicitud, una lista de software aprobado.</p>
<p>La figura muestra una de cada una (hipotéticas). Una política dice lo que debe ocurrir; los controles técnicos, como los ajustes de inicio de sesión y el cortafuegos del host, son la manera en que un dispositivo la hace cumplir.</p>`,
    cam: { target: [ST.policy, 1.6, 0], az: -4, el: 8, dist: 54 }, lit: 'pol1', look: {}, scene: 'policy',
    fig: "Tres políticas",
  },
  {
    kicker: '4.3', title: "Antimalware y actualizaciones", sub: "firmas, cuarentena y parches",
    body: `
      <p class="lede">El <b>software antimalware</b> (a veces llamado antivirus) pone en cuarentena y elimina el malware que puede corromper, espiar o destruir un sistema.</p>
<p>El malware contiene indicadores que lo hacen detectable, llamados <b>firmas</b>. El software mantiene una base de datos de firmas de malware, analiza periódicamente los archivos del dispositivo y compara cada uno con la base de datos; una coincidencia se pone en cuarentena y se elimina. En la figura (hipotética) la firma es el hash SHA-256 de un archivo: de ${M.FILES14.length} archivos, ${M.BAD14.filter(Boolean).length} coinciden (${list(M.FILES14.filter((_, i) => M.BAD14[i]).map(f => c(f[0])))}) y pasan a cuarentena.</p>
<p>Cuando se encuentran vulnerabilidades en un sistema operativo o en un programa, el fabricante las corrige y envía una <b>actualización</b>; una actualización pequeña es un <b>parche</b>. Mantener el sistema operativo y las aplicaciones actualizados a la versión más reciente impide que los adversarios aprovechen una vulnerabilidad <b>conocida</b>.</p>
<p>A la derecha de la figura el mismo exploit llega a dos laptops: una aún en la versión ${M.PATCH.old}, que toma el control, y otra con el parche a ${M.PATCH.fixed}, donde ya no existe la brecha que necesita.</p>`,
    cam: { target: [ST.antimal - 0.6, 0.8, 0], az: -4, el: 20, dist: 58 }, lit: 'scanner', look: {}, scene: 'antimal',
    fig: "Un análisis por firmas; una laptop con parche y otra sin él",
  },
  {
    kicker: '4.3', title: "Cortafuegos de host", sub: "reglas en orden, gana la primera coincidencia",
    body: `
      <p class="lede">Un <b>cortafuegos de host</b> permite o niega el tráfico de entrada o de salida de un solo dispositivo, una capa adicional de seguridad por si el host está en una red comprometida.</p>
<p>Es software en el dispositivo que sigue un conjunto de reglas, una <b>ACL</b>, igual que un cortafuegos de red. Las reglas se aplican <b>en orden, y decide la primera regla que coincide</b>. Las reglas pueden permitir o negar según el puerto o la dirección IP de origen o destino, el servicio, el protocolo o la aplicación. La laptop de la figura (hipotética, ${M.HOST15}):</p>
${pre(M.RULES15.map((r, i) => `${i + 1}  ${rule(r)}`))}
${tbl(['packet', "primera coincidencia", 'result'], fwRows)}
<p>El paquete SSH de ${M.PKTS15[2][3]} no es detenido por la regla 2, con la que no coincide; pasa hasta la regla predeterminada de denegar. Un cortafuegos de host también puede bloquear el tráfico <b>saliente</b>: la regla 1 detiene el FTP saliente, así que un adversario con acceso remoto no puede usar FTP para exfiltrar un archivo a su servidor.</p>
<p>Los cortafuegos de host siempre deben bloquear los puertos y servicios que un dispositivo no necesita.</p>`,
    cam: { target: [ST.fw, 0.8, 0], az: -4, el: 18, dist: 50 }, lit: 'acl', look: {}, scene: 'fw',
    fig: "Una ACL leída de arriba abajo",
  },
  {
    kicker: '4.4', title: "Indicadores de compromiso", sub: "lo que revelan los registros y los archivos",
    body: `
      <p class="lede">Los sistemas informáticos registran los procesos y ajustes del sistema, los intentos de inicio de sesión, los intentos de descarga de archivos y las acciones de los usuarios. Los registros pueden usarse para reconstruir las circunstancias previas y durante un incidente.</p>
<p>Un <b>indicador de compromiso (IoC)</b> es evidencia de que un adversario ha comprometido un dispositivo o una red. Los <b>registros de autenticación</b> anotan cada intento de inicio de sesión, por lo que su análisis puede revelar intentos de ataque. La figura muestra un ejemplo de cada tipo (hipotéticos):</p>
<p><b>IoC basados en el host</b>, que se hallan en registros y ajustes de configuración: archivos inusuales creados o modificados, procesos o servicios inesperados, cambios no autorizados en los ajustes de configuración, instalación o actualización de software no autorizada.</p>
<p><b>IoC basados en archivos</b>, que se hallan en archivos, normalmente ejecutables: un archivo cuyo hash coincide con malware conocido (aquí ${c(M.IOC_FILE.name)}, ${c(M.short(M.IOC_FILE.hash, 16))}), nombres de archivo que se sabe que crea cierto malware, rutas de archivo asociadas con actividad maliciosa.</p>
<p><b>IoC basados en el comportamiento</b>, que se hallan en registros de autenticación y de acceso: varios intentos fallidos de inicio de sesión, horas o ubicaciones de inicio de sesión inusuales, intentos no autorizados de acceder a datos sensibles, intentos de elevar privilegios.</p>`,
    cam: { target: [ST.ioc, 1.4, 0], az: -4, el: 8, dist: 54 }, lit: 'ioc_file', look: {}, scene: 'ioc',
    fig: "Indicadores de host, de archivo y de comportamiento",
  },
  {
    kicker: '4.4', title: "Elección de un método de detección", sub: "rendimiento, costo, criticidad",
    body: `
      <p class="lede">Las herramientas de detección usan la memoria y la capacidad de procesamiento del dispositivo, así que elegir una implica sopesar el <b>rendimiento</b>, el <b>costo</b> y la <b>sensibilidad o criticidad</b> del dispositivo.</p>
<p>Las herramientas <b>basadas en anomalías</b> usan más recursos que las <b>basadas en firmas</b>. En la figura (unidades hipotéticas) una herramienta de firmas necesita ${M.TOOLS17.signature} y una de anomalías ${M.TOOLS17.anomaly}: el servidor y la laptop pueden ejecutar cualquiera de las dos, el teléfono solo la de firmas y el termostato ninguna, como muchos dispositivos integrados.</p>
<p><b>Costo</b>: licencias de software para cada dispositivo que se vaya a supervisar. Algunas organizaciones compran a un tercero la <b>detección y respuesta en endpoints (EDR)</b>: es cara, pero ofrece un enfoque unificado para todos los dispositivos de la organización, normalmente con una plataforma centralizada de alertas.</p>
<p><b>Criticidad</b>: los dispositivos que almacenan datos sensibles o prestan servicios críticos son blancos más probables y se benefician de un modelo <b>híbrido</b>, con ambos métodos, cuando es posible: el servidor de la figura.</p>
<p>Para evaluar el impacto de un método: la detección por firmas es <b>más rápida</b>, y las herramientas que consumen muchos recursos degradan el rendimiento del dispositivo. La detección por firmas tiene una <b>baja tasa de falsos positivos</b>, pero es <b>más fácil de eludir para los adversarios</b>. Y, según la <b>fase</b> de un ataque, un adversario que está en un dispositivo ya superó los controles físicos y de red; detectarlo y detenerlo ahí aún puede proteger datos sensibles y servicios críticos.</p>`,
    cam: { target: [ST.choose, 1.4, 0], az: -4, el: 10, dist: 42 }, lit: 'ano17', look: {}, scene: 'choose',
    fig: "Lo que puede ejecutar cada dispositivo",
  },
  {
    kicker: '4.4', title: "Lectura de un registro de autenticación", sub: "cada ataque a contraseñas deja un patrón",
    body: `
      <p class="lede">Los ataques a contraseñas en línea pueden detectarse en los registros de autenticación. Los ataques sin conexión <b>no</b>: ocurren en la computadora del adversario.</p>
<p>El registro de la figura (host hipotético plant-hmi, ${M.LOG18.length} líneas) contiene uno de cada patrón:</p>
${pre(M.LOG18.map((e, i) => `${String(i + 1).padStart(2)} ${M.logLine(e).replace('Nov 10 ', '').replace(' plant-hmi', '')}`), { r: M.LOG18.map((e, i) => (M.kindOf(e) === 'normal' ? -1 : i)).filter(i => i >= 0) })}
<p><b>Un usuario, muchas contraseñas incorrectas</b>: líneas ${span(linesOf(BF))}, ${BF.fails} fallos de ${[...BF.users][0]} desde ${BF.ip} en ${BF.span} s, un ataque en línea contra una sola cuenta.</p>
<p><b>Password spraying</b>: muchos usuarios que intentan iniciar sesión con segundos de diferencia desde una misma dirección IP (o desde direcciones inusuales). Líneas ${span(linesOf(SP))}: ${SP.users.size} cuentas desde ${SP.ip} en ${SP.span} s.</p>
<p><b>Credential stuffing</b>: una serie de combinaciones usuario:contraseña predeterminadas en rápida sucesión, a menudo desde la misma IP. Líneas ${span(linesOf(CS))}: ${list([...CS.users])} desde ${CS.ip} en ${CS.span} s.</p>
<p><b>Una contraseña comprometida</b>: un usuario autorizado que inicia sesión desde una ubicación o IP inesperada, o a una hora inusual. Línea ${linesOf(UN)[0]}: ${[...UN.users][0]}, aceptado a las ${M.LOG18.find(e => e.ip === UN.ip).time} desde ${UN.ip}. Si se compromete una base de datos de hashes usuario:contraseña, todas sus contraseñas deben tratarse como inseguras y todos los usuarios deben restablecerlas.</p>`,
    cam: { target: [ST.authlog + 2.0, 0.6, 0], az: -2, el: 6, dist: 58 }, lit: 'log18', look: {}, scene: 'authlog',
    fig: "Un registro de autenticación, ataque por ataque",
  },
];

const at = (s, k) => M.T(s, k);
const PW = 'hypothetical';
export const PLATES = {
  portal0: { text: "El inicio de sesión: un nombre de usuario y la contraseña escrita para él.", facts: s => { const l = M.loginAt(at(s, 'login')), t = M.TRY0[l.k]; return [['user', t.u], ['typed', esc(t.p)]]; } },
  hasher0: { text: "La función hash (SHA-256): entra la contraseña y sale un resumen de longitud fija. El dispositivo nunca guarda la contraseña misma.", facts: s => { const t = M.TRY0[M.loginAt(at(s, 'login')).k]; return [['digest', c(M.short(t.h, 16))]]; } },
  table0: { text: `Los hashes almacenados, uno por usuario (${PW} usuarios). El resumen de lo escrito se compara con la fila de ese usuario.`, facts: () => M.STORED0.map(([u, h]) => [u, c(M.short(h))]) },
  lock0: { text: "El dispositivo: solo se desbloquea si los dos hashes coinciden exactamente.", facts: s => { const l = M.loginAt(at(s, 'login')); return [['result', l.res > 0.5 ? (M.TRY0[l.k].ok ? "coincide: desbloqueado" : "no coincide: bloqueado") : 'comparing']]; } },
  kserver: { text: M.KINDS[0][2][0].toUpperCase() + M.KINDS[0][2].slice(1) + "; normalmente con más capacidad de procesamiento y almacenamiento que una computadora personal.", facts: () => [['kind', 'server']] },
  kpersonal: { text: "Diseñada para una sola persona: trabajo y esparcimiento.", facts: () => [['kind', "computadora personal"]] },
  khandheld: { text: "Más pequeña que una computadora personal y alimentada por batería.", facts: () => [['kind', 'handheld']] },
  kembedded: { text: "Una computadora que forma parte de una máquina: más lenta, más barata, almacenamiento mínimo, un conjunto de instrucciones específico. Las de uso cotidiano son dispositivos IoT.", facts: () => [['kind', "integrada (IoT)"]] },
  worm: { text: "Un gusano se propaga de una computadora a otra por sí solo, sin interacción humana.", facts: s => [['infected', `${M.infected(M.WORM_AT, at(s, 'malware'))} of ${M.NPC}`], ["archivos abiertos", 0]] },
  virus: { text: "Un virus debe ser activado por un usuario que ejecuta o abre un archivo. El mismo archivo adjunto llega a todas las computadoras.", facts: s => [['infected', `${M.infected(M.VIRUS_AT, at(s, 'malware'))} of ${M.NPC}`], ["archivos adjuntos recibidos", M.NPC]] },
  laptop3: { text: "Una laptop sin contraseña de BIOS/UEFI y con autorun habilitado (hipotética).", facts: () => [['autorun', 'enabled']] },
  ports: { text: "Puertos de la laptop. Los cerrados rechazan un sondeo; uno abierto deja que el adversario se conecte.", facts: () => M.PORTS.map(([p, nm, o]) => [`${p} ${nm}`, o ? 'open' : 'closed']) },
  probe: { text: "Los sondeos del adversario, un puerto a la vez.", facts: s => { const w = M.weakAt(at(s, 'weak')); return [['probing', w.k >= 0 && w.k < M.PORTS.length ? `port ${M.PORTS[w.k][0]}` : '—']]; } },
  usb: { text: "Una unidad externa con malware. Con el autorun habilitado, se ejecuta en cuanto se inserta la unidad.", facts: s => [['malware', M.weakAt(at(s, 'weak')).run ? 'running' : "aún no"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', "datos sensibles, operaciones críticas"]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', "autenticación débil"]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', "poco impacto si se explota"]] },
  inputs5: { text: "Entradas de cualquier longitud.", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [['input', esc(M.INPUTS5[k])], ['characters', M.INPUTS5[k].length]]; } },
  hasher5: { text: "SHA-256: las mismas instrucciones para cada entrada.", facts: () => [['output', `${M.HASH_BITS['SHA-256']} bits`]] },
  digest5: { text: "El resumen: siempre 64 dígitos hexadecimales. Los dígitos rojos difieren del resumen de “apple”.", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [["dígitos cambiados", `${M.DIFF5[k].length} de 64`]]; } },
  bins6: { text: `Las ${M.TOY_OUT} salidas de un hash de juguete de ${M.TOY_BITS} bits.`, facts: () => [['outputs', `2^${M.TOY_BITS} = ${M.TOY_OUT}`]] },
  balls6: { text: "Palabras que caen en la salida que indica su hash. La primera que cae en una salida ya ocupada es una colisión (rojo).", facts: s => { const n = M.collideAt(at(s, 'collide')); return [["palabras introducidas", n], ["primera colisión", n > M.FIRST6 ? `${M.WORDS6[M.FIRST6]} and ${M.WORDS6[M.PARTNER6]}` : "ninguna aún"]]; } },
  salt7: { text: "Una sal aleatoria única por usuario, con hash junto con la contraseña.", facts: () => M.USERS7.map(([u, s]) => [u, c(s)]) },
  table7: { text: "El directorio almacenado. Sin sal, las contraseñas iguales dan hashes iguales (rojo).", facts: s => { const st = M.saltAt(at(s, 'salt')); return [['salted', st.salted ? "sí: los hashes difieren" : "no: los hashes son iguales"]]; } },
  portal8: { text: `Un ataque en línea: intentos contra un portal de inicio de sesión activo. La cuenta se bloquea tras ${M.LOCK} intentos no válidos.`, facts: s => [['tried', `${M.triedOnline(at(s, 'onoff'))} of ${M.GUESS8.length}`], ['locked', M.triedOnline(at(s, 'onoff')) >= M.LOCK ? 'yes' : 'no']] },
  offline8: { text: "Un ataque sin conexión: el hash robado en la computadora del propio adversario. Nada se bloquea; se calcula el hash de cada intento y se compara.", facts: () => [["hash robado", c(M.short(M.HASH8))], ['match', `guess ${M.HIT8 + 1}`]] },
  spray9: { text: `Password spraying: una contraseña común (“${M.SPRAY.pw}”) contra muchas cuentas, una vez en cada una.`, facts: () => [['accounts', M.SPRAY.users.length], ["funcionó en", M.SPRAY.weak]] },
  stuff9: { text: "Credential stuffing: pares usuario:contraseña predeterminados (o robados) probados en un dispositivo.", facts: () => [['pairs', M.STUFF.pairs.length], ['worked', c(M.STUFF.pairs[M.STUFF.works].join(':'))]] },
  rainbow: { text: "Una tabla arcoíris: contraseñas comunes con hash calculado de antemano, ordenadas por hash para que la búsqueda sea rápida.", facts: () => [['passwords', M.DICT10.length]] },
  captured: { text: "Hashes capturados de una base de datos vulnerada, buscados de uno en uno; el último tiene sal.", facts: s => { const k = M.crackAt(at(s, 'crack')).k, b = M.BREACH10[k]; return [["mirando hacia arriba", b ? b.u : "un hash con sal"], ['found', b ? (M.look10(b.h) ?? "no está en la tabla") : "no está en la tabla"]]; } },
  f_knowledge: { text: M.FACTORS[0][1] + ': ' + M.FACTORS[0][2] + '.', facts: () => [['factor', 'knowledge']] },
  f_possession: { text: M.FACTORS[1][1] + ': ' + M.FACTORS[1][2] + '.', facts: () => [['factor', 'possession']] },
  f_biometric: { text: M.FACTORS[2][1] + ': ' + M.FACTORS[2][2] + '.', facts: () => [['factor', 'biometric']] },
  f_location: { text: M.FACTORS[3][1] + ': ' + M.FACTORS[3][2] + '.', facts: () => [['factor', 'location']] },
  mfa: { text: "Autenticación multifactor: la puerta necesita dos factores distintos, una contraseña y un código del teléfono.", facts: s => { const f = M.factorsAt(at(s, 'factors')); return [["factores dados", (f.one > 0.5) + (f.two > 0.5)], ['door', f.open > 0.5 ? 'open' : 'shut']]; } },
  bars12: { text: `Cuántas contraseñas de ${M.LEN12} caracteres existen a medida que se agregan conjuntos de caracteres (altura: la cantidad de dígitos de esa cifra).`, facts: () => M.SETS.map(([nm, n]) => [nm, M.sci(n ** M.LEN12)]) },
  lens12: { text: "Cuántas contraseñas existen a medida que crece la longitud, con los 94 caracteres.", facts: () => M.LENS12.map(L => [`${L} characters`, M.sci(94 ** L)]) },
  pol0: { text: "Uso aceptable: lo que se permite, se prohíbe o se exige en los dispositivos de la organización.", facts: () => [['rules', M.POLICIES[0][1].length]] },
  pol1: { text: "Contraseñas: longitud, antigüedad, reutilización, construcción y administradores de contraseñas.", facts: () => [['rules', M.POLICIES[1][1].length]] },
  pol2: { text: "Instalación de software: lo que los usuarios pueden instalar y cómo solicitar más.", facts: () => [['rules', M.POLICIES[2][1].length]] },
  scanner: { text: "El análisis: la firma de cada archivo (su hash) se compara con la base de datos.", facts: s => { const k = M.antimalAt(at(s, 'antimal')).k; return [['scanning', k >= 0 && k < M.FILES14.length ? c(M.FILES14[k][0]) : '—']]; } },
  sigdb: { text: "La base de datos de firmas: hashes de malware conocido.", facts: () => M.SIG14.map((h, i) => [`${i + 1}`, c(M.short(h))]) },
  quar: { text: "Cuarentena: los archivos que coinciden se aíslan y luego se eliminan.", facts: () => [['quarantined', M.BAD14.filter(Boolean).length]] },
  patch: { text: `El mismo exploit contra la versión ${M.PATCH.old} (sin parche) y la ${M.PATCH.fixed} (con parche).`, facts: () => [['unpatched', "tomada"], ['patched', 'unaffected']] },
  acl: { text: "La ACL, leída desde arriba. Decide la primera regla que coincide con el paquete; la última regla niega todo lo demás.", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['packet', pk(M.PKTS15[k])], ["primera coincidencia", `regla ${M.FW15[k] + 1}: ${M.RULES15[M.FW15[k]][0]}`]]; } },
  hostfw: { text: `El cortafuegos de host alrededor de una laptop, ${M.HOST15}: filtra el tráfico de entrada y de salida.`, facts: () => [['host', M.HOST15]] },
  pkts15: { text: "Paquetes de entrada y de salida. Los permitidos pasan (azul); los denegados se detienen en el cortafuegos (rojo).", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['result', M.RULES15[M.FW15[k]][0]]]; } },
  ioc_host: { text: "Basados en el host: se hallan en registros y ajustes de configuración.", facts: () => M.IOCS[0][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  ioc_file: { text: "Basados en archivos: se hallan en archivos, normalmente ejecutables.", facts: () => [['file', c(M.IOC_FILE.name)], ['hash', c(M.short(M.IOC_FILE.hash))], ["malware conocido", M.KNOWN16.includes(M.IOC_FILE.hash) ? 'yes' : 'no']] },
  ioc_behavior: { text: "Basados en el comportamiento: se hallan en registros de autenticación y de acceso.", facts: () => M.IOCS[2][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  dev17: { text: "Cuatro dispositivos y los recursos que cada uno puede ceder a una herramienta de detección (unidades hipotéticas).", facts: () => M.DEV17.map(([, nm, cap]) => [nm, cap]) },
  sig17: { text: `Una herramienta basada en firmas: ${M.TOOLS17.signature} unidades. Más rápida, con pocos falsos positivos, más fácil de eludir.`, facts: () => [["se ejecuta en", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.signature).map(d => d[1]))]] },
  ano17: { text: `Una herramienta basada en anomalías: ${M.TOOLS17.anomaly} unidades. Más recursos; detecta lo que no tiene firma.`, facts: () => [["se ejecuta en", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.anomaly).map(d => d[1]))]] },
  log18: { text: "El registro de autenticación, línea por línea. Las líneas rojas pertenecen a un patrón de ataque.", facts: s => { const n = M.authAt(at(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return [['line', n], ['pattern', M.kindOf(e)]]; } },
  tally: { text: "Intentos agrupados por IP de origen: fallos, cuentas probadas y segundos del primero al último.", facts: () => M.IP18.filter(r => r.kind !== 'normal').map(r => [r.ip, (r.users.size > 1 ? `${r.kind}: ${r.fails} fallidos, ${r.users.size} cuentas` : `${r.kind}: ${r.fails} fallidos, 1 cuenta`)]) },
};
