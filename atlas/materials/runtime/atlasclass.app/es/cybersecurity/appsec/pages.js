// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, query result, path, permission string, digest and log line comes from model.js. Every
// person, organization, file, address and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const rowsN = n => (n === 1 ? "1 fila" : `${n} rows`);
const Q_OK = M.query(M.SQL_OK), Q_BAD = M.query(M.SQL_BAD);
const own = M.reach(false).filter(Boolean).length;
const hours = `${M.clock(M.HOURS[0])}–${M.clock(M.HOURS[1])}`;
const reqRow = ([p, o], j) => [M.clock(M.REQ_HOUR(j)), M.PEOPLE[p][0], M.PEOPLE[p][1], M.OBJECTS[o][0], M.REQ_OUT[j] ? `denegado por ${M.REQ_OUT[j]}` : 'allowed'];
const blpRow = ([op, o]) => [`${op} ${M.LEVELS[o]}`, M.blp(op, M.SUBJ, o) ? 'allowed' : op === 'read' ? "rechazado: no se lee hacia arriba" : "rechazado: no se escribe hacia abajo"];
const numRows = M.NUM_SEQ.map(s => [c(`chmod ${s} test`), c(M.rwx(M.fromOctal(s))), ['owner', 'group', 'other'].map((w, i) => `${w} ${M.rwx(M.fromOctal(s)).slice(3 * i, 3 * i + 3)}`).join(', ')]);
const symRows = M.SYM_SEQ.map((cmd, i) => [c(`chmod ${cmd} ${M.PFILE.name}`), c(M.rwx(i ? M.SYM_MODES[i - 1] : M.SYM_START)), c(M.rwx(M.SYM_MODES[i])), M.octal(M.SYM_MODES[i])]);
const keyRows = [1, 2, 3, 8].map(n => [n, n0(M.keyspace(n)), n0(M.avgGuess(n))]);
const flagged = M.LOG.map((r, i) => [i + 1, M.LOG_TAGS[i]]).filter(r => r[1]);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Protección de aplicaciones y datos", sub: "ataques a datos, control de acceso, criptografía y detección",
    body: `
      <p class="lede">Un formulario de inicio de sesión pide un nombre. Si la aplicación pega lo que se escriba directamente en una consulta a la base de datos, lo escrito puede <b>pasar a formar parte de la consulta</b>.</p>
      <p>En la figura (una aplicación hipotética con una tabla users de ${M.USERS.length} filas), al escribir “${esc(M.SQL_OK)}” se arma la consulta</p>
      ${pre([Q_OK], { b: [0] })}
      <p>y devuelve ${rowsN(M.SQL_ROWS_OK.length)}. Al escribir ${c(M.SQL_BAD)} se arma</p>
      ${pre([Q_BAD], { r: [0] })}
      <p>La comilla cierra el nombre antes de tiempo, ${c("OR '1'='1'")} es verdadero para cada fila, y el ${c(';--')} termina la instrucción y convierte el resto en un comentario. La base de datos devuelve las ${M.SQL_ROWS_BAD.length} filas.</p>
      <p>Este capítulo es la Unidad 5 de AP Ciberseguridad, <b>Protección de aplicaciones y datos</b> (unas 30 sesiones de clase): cómo atacan los adversarios las aplicaciones y los datos (5.1), los controles administrativos y de acceso (5.2), la protección de datos almacenados con criptografía simétrica (5.3), la criptografía asimétrica (5.4), la protección de aplicaciones (5.5) y la detección de ataques a datos y aplicaciones en los registros (5.6).</p>
      <p>El examen se pondera por habilidad, no por unidad: Analizar el riesgo, Mitigar el riesgo y Detectar ataques, de 25 a 40 % cada una. Su pregunta de respuesta abierta termina pidiendo un ataque a una aplicación hallado en un registro de servidor web, con las líneas que lo muestran.</p>`,
    cam: { target: [ST.sqli - 0.6, 2.6, 0], az: -4, el: 12, dist: 50 }, lit: 'query', look: {}, scene: 'sqli',
    fig: "Un campo de entrada, dos consultas",
  },
  {
    kicker: '5.1', title: "Archivos, cuentas y acceso débil", sub: "lo que un adversario puede alcanzar",
    body: `
      <p class="lede">Robar o modificar datos, o negar el acceso a ellos, suele ser el objetivo final de un adversario. Tres debilidades se lo ponen en bandeja.</p>
<p><b>Archivos sin cifrar.</b> Un adversario puede leer cualquier archivo sin cifrar si tiene acceso al dispositivo o a la unidad donde se almacena.</p>
<p><b>Usuarios con privilegios administrativos.</b> Las computadoras tienen usuarios estándar y usuarios administradores. Los administradores pueden controlar la configuración del sistema y, por lo general, acceder a cualquier archivo o aplicación. Si a un usuario normal se le dan privilegios administrativos y un adversario compromete su cuenta, el adversario obtiene privilegios elevados en el sistema.</p>
<p>La figura (hipotética) muestra una cuenta, sam, comprometida dos veces. Como usuario estándar llega a los ${own} archivos propios de sam. Como administrador, la misma cuenta robada llega a los ${M.FILES.length}, incluidos los salarios de recursos humanos y la configuración del sistema.</p>
<p><b>Configuración débil del control de acceso.</b> Cuando los controles de acceso están mal configurados, muchos usuarios pueden ver, y a veces editar, archivos que no necesitan. Los adversarios lo aprovechan para robar o destruir archivos o interrumpir una aplicación.</p>`,
    cam: { target: [ST.files + 0.4, 1.2, 0], az: -4, el: 16, dist: 54 }, lit: 'acct', look: {}, scene: 'files',
    fig: "Una cuenta estándar y una administrativa",
  },
  {
    kicker: '5.1', title: "Entrada, validación e inyección SQL", sub: "cuando los caracteres escritos cambian un programa",
    body: `
      <p class="lede">Las aplicaciones son programas que ejecutan instrucciones en las computadoras: son <b>datos ejecutables</b>. Algunas se ejecutan localmente en la computadora del usuario; otras, como las aplicaciones web, se ejecutan en un servidor y se accede a ellas por una red.</p>
<p>Muchas aplicaciones reciben entradas mediante campos abiertos donde el usuario puede escribir cualquier carácter. Los desarrolladores deben verificar que la entrada coincida con lo esperado (un número cuando se pide una cantidad de artículos) y rechazar todo lo que quede fuera de los parámetros esperados. Verificar la entrada antes de procesarla es la <b>validación de datos</b>. Las aplicaciones que se la saltan quedan expuestas a <b>ataques de tipo inyección</b>: cadenas de caracteres inesperadas escritas en un campo para alterar el comportamiento del programa.</p>
<p>El <b>lenguaje de consulta estructurado (SQL)</b> solicita información a las bases de datos y les hace cambios. Una aplicación que arma sus consultas con entradas sin validar ni sanitizar es vulnerable a la <b>inyección SQL</b>: comandos SQL y caracteres de control colocados en un campo de entrada.</p>
<p>El resultado puede ser una violación de la <b>confidencialidad</b>, cuando la aplicación devuelve más de lo debido (las ${M.SQL_ROWS_BAD.length} filas de la figura donde se esperaba ${M.SQL_ROWS_OK.length}), o de la <b>integridad</b>, cuando se modifican o borran datos de la base de datos.</p>
<p>Las señales delatoras, en el campo o en un registro, son comillas, una condición que siempre es verdadera como ${c("OR 1=1")}, un doble guion ${c('--')} y palabras de control de SQL como WHERE, FROM e IN.</p>`,
    cam: { target: [ST.sqli + 2.2, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'users', look: {}, scene: 'sqli',
    fig: "Se devuelven todas las filas",
  },
  {
    kicker: '5.1', title: "Cross-site scripting", sub: "un script que se ejecuta en el navegador de otra persona",
    body: `
      <p class="lede">Los sitios web se escriben en HTML y muchos usan JavaScript para el contenido dinámico. JavaScript se ejecuta <b>en el navegador del visitante</b>, donde puede alcanzar datos sensibles almacenados ahí: nombres de usuario, contraseñas, claves criptográficas.</p>
<p>Un ataque de <b>cross-site scripting (XSS)</b> inyecta código malicioso en un sitio web y el navegador del usuario lo ejecuta. La figura (sitio y visitantes hipotéticos) muestra ambos tipos, con el sustituto inofensivo ${c(M.XSS.script)}:</p>
<p><b>Reflejado (Tipo I).</b> El código va incrustado en un enlace. El visitante hace clic, el sitio devuelve el código en su página y el navegador de ese único visitante lo ejecuta: ${M.XSS_VICTIMS.reflected} víctima por clic.</p>
<p><b>Almacenado (Tipo II).</b> El código se inserta en el propio sitio, mediante un campo de comentarios, una publicación de foro o un registro de visitas. Todo usuario que visita la página lo ejecuta: los ${M.XSS_VICTIMS.stored} visitantes de la figura.</p>
<p>En cualquier caso, el sitio no validó lo que aceptó. En la entrada o en los registros, el indicador es una etiqueta sospechosa, sobre todo ${c('<script>…</script>')}.</p>`,
    cam: { target: [ST.xss - 1.0, 2.0, 0], az: -6, el: 22, dist: 50 }, lit: 'visitors', look: {}, scene: 'xss',
    fig: "Reflejado por un enlace, almacenado en un comentario",
  },
  {
    kicker: '5.1', title: "Desbordamiento de búfer", sub: "más entrada que la memoria reservada para ella",
    body: `
      <p class="lede">Cuando una aplicación recibe una entrada, la escribe en un <b>búfer</b>: una sección designada de la memoria con un tamaño fijo.</p>
<p>En la figura el búfer contiene ${M.BUF.size} bytes. “${M.BUF.ok}” (${M.BUF.ok.length} bytes) cabe. Una entrada de ${M.BUF.bad.length} bytes no: los últimos ${M.BUF.over} bytes <b>se desbordan hacia la memoria contigua</b> y sobrescriben lo que el programa tenía ahí.</p>
<p>Un <b>ataque de desbordamiento de búfer</b> introduce a propósito más datos en la memoria de los asignados. Puede hacer que el sistema se bloquee o que ejecute código fuera del alcance de su política de seguridad, lo que permite al adversario acceder a archivos, modificarlos o borrarlos.</p>
<p>La defensa es comprobar la longitud de la entrada antes de escribirla (una verificación de límites): ${M.BUF.bad.length} &gt; ${M.BUF.size}, así que la entrada se rechaza.</p>
<p>En las aplicaciones web, un intento de desbordamiento se nota como un campo anormalmente largo: la URL, una cookie, la cadena de consulta o la solicitud completa. En el registro de la figura, en la última página, una solicitud lleva un nombre de usuario de ${n0(M.LONG)} bytes.</p>`,
    cam: { target: [ST.buf + 0.6, 1.4, 0], az: -4, el: 12, dist: 42 }, lit: 'adjacent', look: {}, scene: 'buf',
    fig: "Doce bytes en ocho",
  },
  {
    kicker: '5.1', title: "Recorrido de directorios", sub: "una ruta que sale de la carpeta web",
    body: `
      <p class="lede">Los archivos que hacen funcionar una aplicación web se guardan en directorios de un servidor. Un navegador pide uno con una <b>solicitud GET</b> de HTTP, que accede a un archivo en algún lugar del sistema de archivos del servidor.</p>
<p>El ejemplo del CED: un servidor guarda las imágenes de un sitio en ${c(M.BASE + '/')}. Un adversario cambia la solicitud de una imagen a ${c(M.REQ_BAD)}.</p>
${pre([M.GET(M.REQ_OK), M.GET(M.REQ_BAD)], { b: [0], r: [1] })}
<p>Cada ${c('..')} sube un directorio. Desde ${c(M.BASE)}, ${M.UPS} de ellos suben hasta ${M.WALK_BAD.slice(1, M.UPS + 1).map(c).join(' → ')}, la raíz; de ahí la ruta baja hasta ${c(M.WALK_BAD.at(-1))}, el archivo que enumera a todos los usuarios autorizados del dispositivo.</p>
<p>En un <b>ataque de recorrido de directorios</b>, los adversarios modifican URL y solicitudes GET para llegar a datos sensibles del sistema de archivos del servidor. El indicador en un registro del servidor es una ruta con secuencias de ${c('../')}. La defensa es la validación: determinar dónde termina realmente la ruta (${c(M.WALK_BAD.at(-1))}), rechazar todo lo que quede fuera de la raíz web y ejecutar el servidor web con el mínimo acceso que necesite.</p>`,
    cam: { target: [ST.trav - 0.6, 4.0, 0], az: -4, el: 6, dist: 42 }, lit: 'req', look: {}, scene: 'trav',
    fig: "Tres directorios hacia arriba y luego hasta passwd",
  },
  {
    kicker: '5.1', title: "Riesgo para los datos", sub: "confidencialidad, integridad, disponibilidad",
    body: `
      <p class="lede">Los riesgos de seguridad de los datos pueden comprometer cada parte de la tríada CIA.</p>
<p><b>Confidencialidad</b>, cuando personas no autorizadas pueden acceder a datos sensibles; <b>integridad</b>, cuando los datos pueden manipularse o alterarse respecto de su estado original; <b>disponibilidad</b>, cuando los datos pueden destruirse o cifrarse para que otros no puedan acceder a ellos. Cada uno de los tres archivos hipotéticos de la figura sufre una de ellas.</p>
<p>Qué tan alto es el riesgo depende de qué tan sensibles son los datos y de qué tan probable es el exploit. Los ejemplos del CED:</p>
${tbl(['risk', 'example', 'why'], M.RISKS.map(r => [r[0], r[1], r[2]]))}
<p>Los riesgos altos suelen implicar datos muy sensibles, como los regulados por leyes o normas, expuestos mediante un exploit muy probable. Los riesgos moderados implican datos sensibles sin un cifrado lo bastante fuerte o sin controles de acceso lo bastante estrictos. Los riesgos bajos implican información menos sensible con claves cortas o controles de acceso laxos.</p>`,
    cam: { target: [ST.cia, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'integ', look: {}, scene: 'cia',
    fig: "Leído, alterado, bloqueado",
  },
  {
    kicker: '5.2', title: "Datos en reposo, en tránsito y en uso", sub: "el estado de los datos define su protección",
    body: `
      <p class="lede">Las organizaciones aplican controles de seguridad según los tipos de datos que recopilan, almacenan, procesan y transmiten, y según el <b>estado</b> en que se encuentran.</p>
<p><b>Datos en reposo</b>: están almacenados en una unidad. Protege la unidad física de la destrucción o el robo; cifra los datos para que un ladrón no pueda leerlos de inmediato.</p>
<p><b>Datos en tránsito</b>: se están enviando de un dispositivo a otro. Por medios físicos como los cables, protege el medio; cifra los datos para que quien los intercepte no pueda leerlos de inmediato.</p>
<p><b>Datos en uso</b>: están siendo procesados por software o por una persona. Los controles de acceso limitan quién o qué puede usar los datos de distintas maneras (ver o editar). Los datos <b>deben estar sin cifrar para usarse</b>, por eso en la figura el candado se quita en la laptop y toman el mando los controles de acceso.</p>`,
    cam: { target: [ST.states + 0.2, 0.8, 0], az: -4, el: 20, dist: 46 }, lit: 'transit', look: {}, scene: 'states',
    fig: "Un archivo en tres estados",
  },
  {
    kicker: '5.2', title: "Datos regulados y controles administrativos", sub: "PII, PHI, PCI; políticas de criptografía y de aplicaciones web",
    body: `
      <p class="lede">Las organizaciones clasifican los datos según su sensibilidad y dan más seguridad a los más sensibles. Las leyes y normas exigen que ciertos datos se almacenen, transmitan y manejen con reglas específicas.</p>
${tbl(['kind', 'includes', 'rule'], [
        ["<b>PII</b>, información de identificación personal", "nombre, firma, número de teléfono, domicilio, datos biométricos, número de Seguro Social, fecha de nacimiento, correo electrónico", "Ley de Privacidad de 1974; COPPA (1998) para menores de 13 años"],
        ["<b>PHI</b>, información médica protegida", "resultados de análisis, registros de tratamiento, expedientes hospitalarios, notas de consultas médicas, registros de pagos a proveedores de salud", "HIPAA (1996)"],
        ["<b>PCI</b>, información de tarjetas de pago", "nombre, número de cuenta, fecha de vencimiento, domicilio, código CVV", 'PCI-DSS']])}
<p>La figura clasifica los ${M.FIELDS.length} campos de un registro hipotético. Las organizaciones que recopilan datos regulados los <b>etiquetan</b> y tienen políticas que cumplen las reglas para almacenarlos, transmitirlos y manejarlos.</p>
<p>Aquí se aplican dos controles administrativos. Una <b>política de criptografía</b> define el cifrado aceptable: algoritmos aprobados para usos específicos, longitudes de clave mínimas o máximas y requisitos para generar y almacenar claves. Una <b>política de seguridad de aplicaciones web</b> define cuándo se hace una evaluación de seguridad a una aplicación, los plazos para corregir vulnerabilidades según el nivel de riesgo y cómo se llevan a cabo las evaluaciones (herramientas o marcos específicos).</p>`,
    cam: { target: [ST.labels + 1.0, 2.2, 0], az: -4, el: 12, dist: 50 }, lit: 'recordbox', look: {}, scene: 'labels',
    fig: "Un registro, tres tipos de datos regulados",
  },
  {
    kicker: '5.2', title: "Modelos de control de acceso", sub: "RBAC, RuBAC, DAC y mínimo privilegio",
    body: `
      <p class="lede">El control de acceso determina qué usuarios o aplicaciones (<b>sujetos</b>) pueden acceder, modificar, agregar o eliminar (<b>operaciones</b>) qué archivos o aplicaciones (<b>objetos</b>). Un modelo de control de acceso dice cómo se decide eso.</p>
<p>El <b>control de acceso basado en roles (RBAC)</b> asigna un rol a cada sujeto y define qué roles tienen qué acceso a qué objetos: solo los contadores usan el software de nómina.</p>
<p>El <b>control de acceso basado en reglas (RuBAC)</b> revisa un conjunto de reglas y permite o niega el acceso según ellas. Por lo general se superpone a otro modelo. En la figura (hipotética), una regla cierra el software de nómina fuera de ${hours}, hora local, incluso para los contadores:</p>
${tbl(['time', 'subject', 'role', 'object', 'result'], M.REQS.map(reqRow))}
<p>El <b>control de acceso discrecional (DAC)</b> permite que los sujetos definan el acceso de otros sujetos a los objetos que poseen; los administradores (superusuarios) pueden anularlo. El ejemplo del CED: Bob crea un archivo, deja que Alice lo edite, deja que Frank solo lo vea y se lo niega a todos los demás.</p>
<p>Sea cual sea el modelo, se aplica el <b>principio de mínimo privilegio</b>: da a cada entidad exactamente el acceso que necesita para cumplir su función, y nada más.</p>`,
    cam: { target: [ST.models - 0.6, 1.4, 0], az: -4, el: 34, dist: 50 }, lit: 'rubac', look: {}, scene: 'models',
    fig: "Una verificación de rol y luego una regla",
  },
  {
    kicker: '5.2', title: "Control de acceso obligatorio", sub: "Bell-LaPadula: escribir hacia arriba, leer hacia abajo",
    body: `
      <p class="lede">El <b>control de acceso obligatorio (MAC)</b> sigue reglas estrictas sobre lo que cada nivel de sujeto puede hacer con objetos por encima, en y por debajo de su nivel. Un administrador externo asigna los niveles.</p>
<p>El <b>modelo Bell-LaPadula</b> es un modelo MAC que suelen usar gobiernos y ejércitos. Sus dos propiedades:</p>
<p>La <b>Propiedad de Seguridad Simple</b>: los sujetos no pueden leer objetos por encima de su nivel. La <b>Propiedad de Seguridad * (Estrella)</b>: los sujetos no pueden escribir en objetos por debajo de su nivel. Juntas: <b>escribir hacia arriba, leer hacia abajo</b> (WURD).</p>
<p>El sujeto de la figura tiene autorización para ${M.LEVELS[M.SUBJ]}:</p>
${tbl(['operation', 'result'], M.BLP_OPS.map(blpRow))}
<p>Leer hacia abajo no puede filtrar nada por encima de la autorización del sujeto; escribir hacia arriba no puede copiar secretos hacia abajo, donde los leerían sujetos con menor autorización.</p>`,
    cam: { target: [ST.blp + 0.4, 3.0, 0], az: -6, el: 8, dist: 40 }, lit: 'op', look: {}, scene: 'blp',
    fig: "Leer hacia abajo, escribir hacia arriba",
  },
  {
    kicker: '5.2', title: "Permisos de Linux: ls -l y chmod", sub: "nueve bits, tres dígitos",
    body: `
      <p class="lede">La <b>autorización</b> consiste en conceder a una entidad cierto tipo de acceso a un recurso. En Linux, cada archivo tiene tres tipos de acceso, siempre en este orden: lectura (<b>r</b>, de "read": ver el contenido), escritura (<b>w</b>, de "write": hacer cambios) y ejecución (<b>x</b>, de "execute": correr un programa). Un ${c('-')} marca uno que falta: solo lectura y ejecución es ${c('r-x')}.</p>
<p>Se definen para tres entidades, siempre en este orden: el <b>propietario</b> del archivo, su <b>grupo</b> y todos los <b>demás</b> usuarios, escritos sin espacios, como en ${c('rwxrwxrwx')}. ${c("ls -l")} los muestra; un ${c('+')} al final significa que hay más permisos definidos, que se ven con ${c('getfacl')}.</p>
<p>${c('chmod')} los cambia. En el <b>método numérico</b>, ${c("chmod ### filename")}, cada dígito (propietario, grupo, otros) suma 4 por lectura, 2 por escritura y 1 por ejecución; 0 es ninguno. Así, 3 es escritura y ejecución, 5 lectura y ejecución, 6 lectura y escritura, y 7 los tres.</p>
${tbl(['command', "ls -l muestra", 'meaning'], numRows)}
<p>La figura ejecuta esto con un archivo hipotético ${c(M.PFILE.name)}: cada bit que cambia se pone en rojo.</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: -4, el: 8, dist: 34 }, lit: 'bits9', look: { sym: 0 }, scene: 'perms',
    fig: "chmod por número",
  },
  {
    kicker: '5.2', title: "chmod, el método simbólico", sub: "agregar o quitar un permiso a la vez",
    body: `
      <p class="lede">El <b>método simbólico</b> es ${c("chmod entidad+permiso archivo")} (o ${c('-')} para quitar).</p>
<p>Entidades: ${c('u')} el propietario (user), ${c('g')} el grupo, ${c('o')} los demás (others), ${c('a')} todos (all). Permisos: ${c('r')}, ${c('w')}, ${c('x')}. Las entidades y los permisos se combinan en un solo comando: ${c("chmod ug+rx testfile")} agrega lectura y ejecución para el propietario y el grupo.</p>
<p>La figura empieza con ${c(M.PFILE.name)} en ${c(M.rwx(M.SYM_START))} (${M.octal(M.SYM_START)}) y ejecuta:</p>
${tbl(['command', 'before', 'after', 'octal'], symRows)}
<p>Un + solo agrega y un − solo quita, así que los bits que ya están activados (o ya desactivados) se quedan como están.</p>
<p>Una revisión de permisos con el mínimo privilegio en mente: ${c(M.rwx(M.fromOctal('777')))} (777) permite que cualquier usuario del sistema cambie y ejecute el archivo, y casi nunca es lo que un archivo necesita.</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: 4, el: 8, dist: 34 }, lit: 'term', look: { sym: 1 }, scene: 'perms',
    fig: "chmod por símbolo",
  },
  {
    kicker: '5.3', title: "Cifrado simétrico y AES", sub: "una sola clave cierra y abre",
    body: `
      <p class="lede">El propósito de la criptografía es ocultar información. Un algoritmo de cifrado combina la información, el <b>texto plano</b>, con una <b>clave</b> predefinida para producir el <b>texto cifrado</b>; el descifrado lo revierte.</p>
<p>El número de claves posibles es el <b>espacio de claves</b>: cuanto más grande, más tarda un adversario en dar con la clave correcta por azar. Los algoritmos <b>simétricos</b> usan la misma clave para cifrar y descifrar; los <b>asimétricos</b> usan dos claves distintas.</p>
<p>El cifrado <b>por bloques</b> maneja fragmentos de tamaño fijo y produce un bloque de salida por cada bloque de entrada; el cifrado <b>de flujo</b> maneja la entrada de forma continua, un elemento a la vez.</p>
<p>El algoritmo simétrico más común es el <b>Estándar de Cifrado Avanzado (AES)</b>, que se usa en Wi-Fi, navegación web, cifrado de discos y en procesadores. Es un cifrado por bloques de ${M.AES.bits} bits (${M.AES.block} bytes) con claves de ${list(M.AES.keys.map(String))} bits: las claves más largas son más seguras pero más lentas. El mensaje hipotético de ${M.AES.len} bytes de la figura llena ${M.AES.blocks} bloques, el último con relleno.</p>
<p>El cifrado se puede hacer en la línea de comandos, con software como AES Crypt o con herramientas web. Con OpenSSL (la clave se deriva de la contraseña dada):</p>
${pre([M.OSSL_ENC, M.OSSL_DEC])}`,
    cam: { target: [ST.aes, 2.0, 0], az: -4, el: 10, dist: 46 }, lit: 'aeskey', look: {}, scene: 'aes',
    fig: "Tres bloques, una clave",
  },
  {
    kicker: '5.4', title: "Cifrado asimétrico", sub: "una clave pública y una clave privada",
    body: `
      <p class="lede">El cifrado asimétrico permite que las personas se comuniquen de forma segura <b>sin acordar de antemano una clave secreta compartida</b>.</p>
<p>Cada entidad que va a recibir datos primero genera un <b>par de claves</b>: cadenas binarias de igual longitud, generadas juntas, cada una el inverso matemático de la otra. Cualquiera de las dos puede cifrar, pero solo la otra clave del par puede descifrar.</p>
<p>Una es la <b>clave pública</b>, publicada para que cualquiera la vea y la use. La otra, la <b>clave privada</b>, debe guardarse de forma segura. Si se expone, se comparte, se roba, se corrompe o se compromete, hay que eliminar el par y generar uno nuevo: la seguridad descansa en la clave privada.</p>
<p>Para enviar información de forma segura, el emisor cifra con la <b>clave pública del receptor</b>. Solo el receptor, que tiene la clave privada correspondiente, puede descifrarla. En la figura, quien espía también tiene la clave pública y no le sirve de nada.</p>
<p>Algoritmos asimétricos comunes son <b>RSA</b> y la <b>criptografía de curva elíptica (ECC)</b>, que se usan, entre otras cosas, en firmas digitales y certificados digitales. Con OpenSSL: generar un par RSA de 2048 bits, extraer la clave pública, cifrar con ella y descifrar con la clave privada:</p>
${pre(M.OSSL_RSA)}`,
    cam: { target: [ST.pair + 0.6, 1.8, 0.8], az: -4, el: 18, dist: 54 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "Bloqueado con la clave pública, abierto con la privada",
  },
  {
    kicker: '5.4', title: "Longitud de la clave", sub: "cada bit duplica el espacio de claves",
    body: `
      <p class="lede">Las claves más largas dan espacios de claves más grandes. Una clave de <i>n</i> bits tiene un espacio de claves de 2<sup><i>n</i></sup>.</p>
<p>Un adversario que adivina al azar encuentra la clave, en promedio, tras 2<sup><i>n</i></sup>/2 = 2<sup><i>n</i>−1</sup> intentos: la mitad del espacio de claves. En la figura cada cubo es una clave posible; cada bit añadido duplica el bloque, y la búsqueda (azul) llega a la clave correcta (roja) a la mitad.</p>
${tbl(["bits <i>n</i>", "claves 2<sup><i>n</i></sup>", "intentos promedio 2<sup><i>n</i>−1</sup>"], keyRows)}
<p>Para AES, 2<sup>${M.AES.keys[0]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[0]))} y 2<sup>${M.AES.keys[2]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[2]))}.</p>
<p>Las claves más largas son más seguras, pero tardan más en cifrar y descifrar. Las computadoras cada vez adivinan más rápido, así que las longitudes de clave recomendadas se aumentan de vez en cuando.</p>
<p>Las longitudes de clave solo se comparan <b>dentro de un mismo algoritmo</b>: una clave AES de 256 bits es más segura que una de 128 bits, una clave RSA de 4096 bits es más segura que una de 2048 bits, pero una clave RSA y una clave AES no pueden compararse por su longitud.</p>`,
    cam: { target: [ST.keys + 1.4, 2.6, 0], az: -8, el: 18, dist: 40 }, lit: 'space', look: {}, scene: 'keys',
    fig: "Un espacio de claves que se duplica",
  },
  {
    kicker: '5.5', title: "Seguridad desde el diseño; sanitización de entradas", sub: "incorporar la seguridad desde el inicio y limpiar lo que escriben los usuarios",
    body: `
      <p class="lede"><b>Secure by design</b> (seguridad desde el diseño) es una iniciativa que pide a las empresas incorporar la seguridad en cada fase del desarrollo de un producto, incluido el diseño: la seguridad como principio de diseño, no solo como una función técnica.</p>
<p>Sus tres principios: las empresas deben <b>asumir la responsabilidad de los resultados de seguridad de sus clientes</b>, creando productos que satisfagan sus necesidades de seguridad; <b>adoptar una transparencia y una rendición de cuentas radicales</b>, compartiendo con rapidez noticias y actualizaciones de seguridad; y <b>construir una estructura organizacional y un liderazgo</b> que prioricen la seguridad.</p>
<p>Incluye la <b>seguridad por defecto</b> (secure by default): funciones de seguridad activadas desde el primer uso, de modo que el software y los dispositivos sean seguros sin que el usuario tenga que activar nada.</p>
<p>Cuando una aplicación procesa una entrada, normalmente la encierra entre <b>caracteres de control</b> especiales: la comilla simple, la comilla doble y el punto y coma. Un programa debe pasar la entrada por una función que verifique que cumple los criterios esperados y que no contiene caracteres de control. La función puede <b>sanitizar</b> la entrada eliminando los caracteres potencialmente maliciosos, o mostrar un error al usuario y pedirle otra entrada. Esto protege contra la inyección SQL, el XSS y el recorrido de directorios.</p>
${tbl(['typed', "después de sanitizar", 'result'], M.SAN_IN.map((s, k) => [c(s), c(M.SAN_OUT[k]), k === 2 ? "se muestra como texto, sin script" : rowsN(M.SAN_ROWS[k])]))}`,
    cam: { target: [ST.san - 0.6, 1.8, 0.4], az: -4, el: 14, dist: 44 }, lit: 'sanitizer', look: {}, scene: 'san',
    fig: "Caracteres de control eliminados",
  },
  {
    kicker: '5.6', title: "Detección de ataques a los datos", sub: "contabilidad, honeypots y DLP",
    body: `
      <p class="lede">Los dispositivos registran cuándo se accede a los datos y quién lo hace. Registrar y supervisar la actividad de los usuarios es la <b>contabilidad</b> (accounting).</p>
<p>El análisis de estos registros puede revelar a un adversario que intenta acceder a los datos, copiarlos, moverlos o borrarlos. La actividad sospechosa incluye acceder a archivos que normalmente no se consultan, acceder a archivos fuera de los patrones habituales de un usuario (hora del día, ubicación, tipo de dispositivo) e intentar borrar o copiar archivos sensibles. En el registro hipotético de la figura:</p>
${pre(M.ACCESS.map(M.accessLine), { r: M.ACCESS.map((r, i) => (r[0] >= '20' ? i : -1)).filter(i => i >= 0) })}
<p>Un <b>honeypot</b> es un archivo que parece valioso (números de tarjeta, PII, contraseñas) pero contiene datos falsos. No hay ninguna razón legítima para abrirlo, así que cualquier acceso es un indicador de actividad maliciosa y genera una alerta: aquí la línea ${M.ALERT_AT + 1}, ${c(M.HONEY)}.</p>
<p>Elegir controles de detección implica sopesar el <b>costo</b> (los honeypots y las verificaciones de hash son baratos; los servicios de terceros de <b>prevención de pérdida de datos (DLP)</b> supervisan el acceso, el uso y la transmisión de datos en toda la organización, con mucha eficacia pero a un costo mayor), la <b>sensibilidad o criticidad</b> de los datos (los blancos más probables merecen una supervisión más estrecha) y su <b>clasificación</b> (los datos privados, educativos, de salud o financieros suelen tener requisitos legales de supervisión).</p>
<p>El momento importa. Las herramientas DLP, los honeypots y el análisis automatizado de registros en tiempo real alertan <b>mientras</b> ocurre un ataque; el análisis de registros necesita automatización para mantener el ritmo. El análisis retrospectivo de registros y las verificaciones de hash detectan los ataques <b>después</b> de que ocurren. Todos pueden fallar: un hash solo detecta datos alterados, no datos vistos o robados sin cambios, y un honeypot no detecta a un adversario que nunca lo toca.</p>`,
    cam: { target: [ST.honey - 0.8, 2.2, 0], az: -4, el: 10, dist: 54 }, lit: 'honeyfile', look: {}, scene: 'honey',
    fig: "Un honeypot abierto a medianoche",
  },
  {
    kicker: '5.6', title: "Verificación del hash de un archivo", sub: "un resumen distinto significa un archivo modificado",
    body: `
      <p class="lede">Las funciones hash criptográficas son <b>repetibles</b>: la misma entrada siempre da la misma salida. Así, se puede calcular el hash de un archivo, registrar el resumen y volver a calcular el hash del archivo más tarde. Si los dos resúmenes difieren, el archivo se alteró entre una vez y otra.</p>
<p>En la figura, un ${c(M.HFILE.name)} hipotético dice “${esc(M.HFILE.before)}”. Su resumen SHA-256 se registra:</p>
${pre([M.H_BEFORE.slice(0, 32), M.H_BEFORE.slice(32)], { b: [0, 1] })}
<p>Alguien cambia un carácter, de $1,200 a $9,200. Al calcular el hash de nuevo:</p>
${pre([M.H_AFTER.slice(0, 32), M.H_AFTER.slice(32)], { r: [0, 1] })}
<p>Los resúmenes solo coinciden en ${M.H_SAME} de los 64 dígitos hexadecimales, en la misma posición: el archivo ha sido alterado.</p>
<p>Los hashes pueden calcularse en la línea de comandos, en un sitio web o con software especializado:</p>
${tbl(['shell', 'command'], M.HASH_CMDS.map(([sh, cmd]) => [sh, c(cmd)]))}`,
    cam: { target: [ST.hash + 0.4, 2.4, 0], az: -4, el: 8, dist: 46 }, lit: 'digests', look: {}, scene: 'hash',
    fig: "Un carácter cambió, el resumen cambió",
  },
  {
    kicker: '5.6', title: "Lectura del registro de un servidor web", sub: "cada ataque a una aplicación deja su huella",
    body: `
      <p class="lede">Los ataques a las aplicaciones pueden encontrarse revisando los registros de las aplicaciones y del servidor con las entradas de los usuarios. El registro de la figura (hipotético, ${M.LOG.length} solicitudes) contiene uno de cada tipo:</p>
${pre(M.LOG.map(M.logLine), { r: M.LOG_TAGS.map((t, i) => (t ? i : -1)).filter(i => i >= 0) })}
${tbl(['attack', 'indicator', 'line'], M.INDICATORS.slice().reverse().map(([nm, , what]) => [nm, esc(what), flagged.filter(f => f[1] === nm).map(f => f[0]).join(', ')]))}
<p><b>Inyección SQL</b>: una comilla simple o doble, una condición booleana como ${c("OR 1=1")}, un doble guion ${c('--')} (un comentario en SQL) o palabras de control de SQL (en mayúsculas) como WHERE, IN, FROM.</p>
<p><b>XSS</b>: etiquetas sospechosas en la entrada del usuario, en particular ${c('<script>…</script>')}.</p>
<p><b>Recorrido de directorios</b>: solicitudes GET cuyas rutas incluyen secuencias de ${c('../')}.</p>
<p><b>Desbordamiento de búfer</b>: cadenas largas en la URL, una cookie, la cadena de consulta o la solicitud completa. Aquí, un nombre de usuario de ${n0(M.LONG)} bytes, marcado porque supera los ${M.URL_MAX} bytes (un límite hipotético).</p>`,
    cam: { target: [ST.logs - 1.4, 2.4, 0], az: -2, el: 4, dist: 44 }, lit: 'weblog', look: {}, scene: 'logs',
    fig: "Un registro de accesos, ataque por ataque",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  form: { text: "Un campo de entrada abierto: el usuario puede escribir cualquier carácter. Sin validación, todos llegan a la consulta.", facts: s => [['typed', esc(M.sqliAt(at(s, 'sqli')).input)]] },
  query: { text: "La consulta que arma la aplicación: la entrada se pega entre dos comillas.", facts: s => [['query', c(M.query(M.sqliAt(at(s, 'sqli')).input))]] },
  users: { text: `La tabla users (${M.USERS.length} filas hipotéticas). Las filas devueltas se deslizan hacia adelante.`, facts: s => { const q = M.sqliAt(at(s, 'sqli')); return [['returned', `${q.rows.length} of ${M.USERS.length}`]]; } },
  drive6: { text: "Una unidad con archivos sin cifrar: cualquiera que pueda acceder a la unidad puede leerlos.", facts: () => M.FILES.map(([o, f]) => [o, f]) },
  acct: { text: "La cuenta comprometida. Sus privilegios determinan lo que el adversario puede alcanzar.", facts: s => { const f = M.filesAt(at(s, 'files')); return [['privileges', f.admin ? 'administrative' : 'standard'], ["archivos accesibles", M.reach(f.admin).filter(Boolean).length]]; } },
  site5: { text: "El sitio web. Su tablero de comentarios acepta lo que se publique, sin validar.", facts: s => [["script almacenado", M.xssAt(at(s, 'xss')).stored ? 'yes' : 'no']] },
  adv5: { text: "El adversario crea el script y hace que llegue a las víctimas, en un enlace o en un comentario almacenado.", facts: () => [['script', c(M.XSS.script)]] },
  visitors: { text: "Los navegadores de los visitantes. El script se ejecuta aquí, con acceso a lo que el navegador guarda.", facts: s => { const x = M.xssAt(at(s, 'xss')); return [['kind', x.stored ? "almacenado (Tipo II)" : "reflejado (Tipo I)"], ["ejecutaron el script", x.run.filter(r => r > 0.5).length]]; } },
  buffer: { text: `El búfer: ${M.BUF.size} bytes, un tamaño fijo.`, facts: s => [['written', `${Math.min(M.bufAt(at(s, 'buf')).shown.length, M.BUF.size)} de ${M.BUF.size} bytes`]] },
  adjacent: { text: "La memoria justo después del búfer, con otros datos de los que depende el programa. Un desbordamiento la sobrescribe.", facts: s => [['overwritten', `${Math.max(0, M.bufAt(at(s, 'buf')).shown.length - M.BUF.size)} bytes`]] },
  bufin: { text: "La entrada. Una verificación de límites compara su longitud con la del búfer antes de escribirla.", facts: s => { const b = M.bufAt(at(s, 'buf')); return [['length', b.input.length], ['buffer', M.BUF.size]]; } },
  tree: { text: "El sistema de archivos del servidor, desde la raíz.", facts: () => [['images', c(M.BASE)], ['target', c(M.WALK_BAD.at(-1))]] },
  webroot: { text: "La raíz web: la única parte del sistema de archivos que el sitio debería servir.", facts: () => [["raíz web", c(M.BASE.split('/').slice(0, 3).join('/'))]] },
  req: { text: "La ruta solicitada, seguida un segmento a la vez. Cada .. sube un directorio.", facts: s => { const v = M.travAt(at(s, 'trav')); return [['request', c(v.bad ? M.REQ_BAD : M.REQ_OK)], ["resuelve a", c(v.path.at(-1))]]; } },
  conf: { text: "Confidencialidad perdida: el archivo es leído por alguien sin autorización.", facts: () => [['file', M.CIA[0][2]]] },
  integ: { text: "Integridad perdida: el archivo se altera respecto de su estado original.", facts: () => [['file', M.CIA[1][2]]] },
  avail: { text: "Disponibilidad perdida: el archivo se destruye o se cifra para que otros no puedan usarlo.", facts: () => [['file', M.CIA[2][2]]] },
  rest: { text: "Datos en reposo: almacenados en una unidad. Protege la unidad; cifra los datos.", facts: () => [["proteger con", M.STATES[0][2]]] },
  transit: { text: "Datos en tránsito: enviados de un dispositivo a otro. Protege el medio; cifra los datos.", facts: () => [["proteger con", M.STATES[1][2]]] },
  use: { text: "Datos en uso: procesados por software o por una persona. Deben estar sin cifrar, así que los protegen los controles de acceso.", facts: () => [["proteger con", M.STATES[2][2]]] },
  data: { text: "Los mismos datos en cada estado; el candado es su cifrado.", facts: s => { const d = M.statesAt(at(s, 'states')); return [['state', d.open > 0.5 ? "en uso" : d.go2 > 0.01 ? "en tránsito" : "en reposo"]]; } },
  recordbox: { text: "Un registro hipotético de un cliente.", facts: () => M.FIELDS.map(([f, k]) => [f, k]) },
  binPII: { text: "Información de identificación personal: datos que identifican a alguien.", facts: () => [['rule', M.LAWS.PII[1]]] },
  binPHI: { text: "Información médica protegida: salud, tratamiento y pago de la atención.", facts: () => [['rule', M.LAWS.PHI[1]]] },
  binPCI: { text: "Información de tarjetas de pago: lo necesario para procesar un pago con tarjeta.", facts: () => [['rule', M.LAWS.PCI[1]]] },
  people: { text: "Los sujetos, cada uno con un rol asignado (hipotéticos).", facts: () => M.PEOPLE.map(([n, r]) => [n, r]) },
  rbac: { text: "La verificación de rol: los contadores pueden usar el software de nómina; los ingenieros, los archivos de diseño.", facts: () => M.OBJECTS.map(([o, r]) => [o, `${r}s`]) },
  rubac: { text: `Una regla superpuesta: sin acceso a la nómina fuera de ${hours}, hora local, sea cual sea el rol.`, facts: s => { const h = M.modelsAt(at(s, 'models')).h; return [["hora local", M.clock(h)], ['rule', M.inHours(h) ? 'open' : 'closed']]; } },
  objs: { text: "Los objetos que se protegen.", facts: () => M.OBJECTS.map(([o, r]) => [o, `role: ${r}`]) },
  levels: { text: "Niveles de clasificación, de Sin clasificar a Ultrasecreto, asignados por un administrador.", facts: () => M.LEVELS.map((l, i) => [i + 1, l]) },
  subject: { text: `El sujeto, con autorización para ${M.LEVELS[M.SUBJ]}.`, facts: () => [["puede leer", M.LEVELS.filter((l, i) => M.blp('read', M.SUBJ, i)).join(', ')], ["puede escribir", M.LEVELS.filter((l, i) => M.blp('write', M.SUBJ, i)).join(', ')]] },
  op: { text: "Una operación a la vez: la información baja hacia el sujeto (lectura) o sube desde él (escritura).", facts: s => { const b = M.blpAt(at(s, 'blp')); return [['operation', `${b.op[0]} ${M.LEVELS[b.op[1]]}`], ['result', b.ok ? 'allowed' : 'refused']]; } },
  bits9: { text: "Nueve bits de permisos: r w x para el propietario, el grupo y los demás. Cada grupo suma un dígito octal (4 + 2 + 1).", facts: s => { const p = M.permsAt(at(s, 'perms'), false); return [['permissions', c(M.rwx(p.mode))], ['octal', M.octal(p.mode)]]; } },
  term: { text: "La terminal: el comando chmod, y ls -l mostrando el resultado.", facts: s => { const p = M.permsAt(at(s, 'perms'), true); return [['command', c(p.cmd)], ["ls -l", c(M.rwx(p.mode))]]; } },
  plain: { text: `El texto plano, de ${M.AES.len} bytes, dividido en bloques de ${M.AES.block} bytes; el último lleva relleno.`, facts: () => M.AES.chunks.map((ch, i) => [`block ${i + 1}`, esc(ch)]) },
  aesenc: { text: "Cifrado AES: entran cada bloque de texto plano y la clave, y sale un bloque de texto cifrado.", facts: () => [['block', `${M.AES.bits} bits`], ['command', c(M.OSSL_ENC)]] },
  aesdec: { text: "El descifrado AES con la misma clave devuelve el texto plano.", facts: () => [['command', c(M.OSSL_DEC)]] },
  aeskey: { text: "La única clave que usan ambas máquinas: cifrado simétrico.", facts: () => [["longitudes de clave", M.AES.keys.join(', ') + ' bits']] },
  sender: { text: "El emisor cifra con la clave pública del receptor.", facts: () => [['uses', "clave pública del receptor"]] },
  receiver: { text: "El receptor genera el par de claves, publica la clave pública y conserva la clave privada.", facts: () => [['command', c(M.OSSL_RSA[0])]] },
  eve: { text: "Quien espía también puede tener la clave pública. No puede descifrar lo que cifró.", facts: () => [["puede descifrar", 'no']] },
  pubkey: { text: "La clave pública: publicada para que cualquiera cifre con ella.", facts: () => [['shared', "con todos"]] },
  privkey: { text: "La clave privada: guardada de forma segura. Si se expone, se elimina el par y se genera uno nuevo.", facts: () => [['shared', "con nadie"]] },
  msg5: { text: "El mensaje: texto cifrado una vez bloqueado con la clave pública.", facts: s => [['state', M.pairAt(at(s, 'pair')).open > 0.5 ? 'decrypted' : M.pairAt(at(s, 'pair')).lock > 0.5 ? 'encrypted' : 'plaintext']] },
  space: { text: "El espacio de claves: un cubo por cada clave posible. Los cubos azules ya se probaron; el rojo es la clave.", facts: s => { const n = M.keysAt(at(s, 'keys')).n; return [['bits', n], ['keys', M.keyspace(n)], ["intentos promedio", M.avgGuess(n)]]; } },
  sanin: { text: "La entrada tal como se escribió. Los caracteres de control están en rojo.", facts: s => [['input', c(M.SAN_IN[M.sanAt(at(s, 'san')).k])]] },
  sanitizer: { text: "Una función de verificación: elimina los caracteres potencialmente maliciosos antes de usar la entrada.", facts: () => [['removes', [...M.CONTROL, ...M.TAGS].map(c).join(' ')]] },
  sanout: { text: "Lo que la aplicación usa en realidad.", facts: s => { const k = M.sanAt(at(s, 'san')).k; return [['output', c(M.SAN_OUT[k])]]; } },
  acclog: { text: "El registro de accesos del recurso compartido de archivos: la contabilidad. Las líneas rojas salen de los patrones normales.", facts: () => M.ACCESS.map(r => [r[0], `${r[1]} ${r[2]} ${r[3]}`]) },
  share: { text: "El recurso compartido de archivos (hipotético).", facts: () => [['files', M.SHARE.length]] },
  honeyfile: { text: "Un honeypot: parece valioso, pero sus datos son falsos, así que nadie tiene motivo para abrirlo.", facts: s => [['alert', M.honeyAt(at(s, 'honey')).alarm > 0.5 ? `abierto por ${M.ACCESS[M.ALERT_AT][1]}` : "ninguna aún"]] },
  hfile: { text: "El archivo que se verifica.", facts: () => [['before', esc(M.HFILE.before)], ['after', esc(M.HFILE.after)]] },
  hasher5: { text: "SHA-256: repetible, así que un archivo sin cambios siempre da el resumen registrado.", facts: () => [['digest', "256 bits, 64 dígitos hexadecimales"]] },
  digests: { text: "El resumen registrado y el nuevo. Los dígitos rojos son distintos.", facts: () => [['recorded', c(M.H_BEFORE.slice(0, 16) + '…')], ['now', c(M.H_AFTER.slice(0, 16) + '…')], ["dígitos iguales", `${M.H_SAME} de 64`]] },
  weblog: { text: "Registro de accesos de un servidor web (hipotético). Las líneas con un indicador de ataque se ponen en rojo.", facts: () => flagged.map(([n, t]) => [`line ${n}`, t]) },
  scanner: { text: "La verificación: cada línea se prueba con el indicador de cada ataque.", facts: () => M.INDICATORS.map(([nm, , w]) => [nm, esc(w)]) },
};
