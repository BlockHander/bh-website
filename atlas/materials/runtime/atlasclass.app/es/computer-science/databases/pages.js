// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, table and query comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const tbl = (cols, rows, pk = []) => `<table class="data"><tr>${cols.map((c, i) => `<th>${pk.includes(i) ? `<u>${c}</u>` : c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
const S = M.STUDENTS, C = M.COURSES, T = M.TEACHERS, EN = M.ENROL, F = M.FLAT, G = M.AGG.groups, B = M.BANK, VW = M.VIEW;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2);

export const PAGES = [
  {
    kicker: "Capítulo 10 · IB Computer Science", title: "Bases de datos", sub: "tablas, claves, normalización y SQL",
    body: `
      <p class="lede">Una base de datos guarda cada dato una sola vez, en la tabla a la que pertenece, y enlaza las tablas con claves, de modo que un programa pueda hacer una pregunta precisa y obtener una respuesta coherente.</p>
      <p>La figura es una pequeña base de datos escolar, que se usa en todo el capítulo: <b>Students</b>, <b>Courses</b>, <b>Teachers</b> y <b>Enrolments</b>, que registra qué estudiante cursa qué curso y la calificación (1–7). De una inscripción a la vez, sus claves llegan a las otras tablas, y una oración completa de información se arma con cuatro filas cortas.</p>
      <p>Este capítulo es para el tema A3 de Ciencias de la Computación del IB: fundamentos de bases de datos (A3.1), diseño de bases de datos (A3.2) y programación de bases de datos en SQL (A3.3). Las tres últimas páginas, funciones de agregación, vistas y transacciones, son solo de HL. Todos los conjuntos de datos de aquí son hipotéticos.</p>`,
    cam: { target: [ST.title - 0.45, 0.4, 0], az: -8, el: 6, dist: 37 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "Una base de datos escolar",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "¿Por qué una base de datos?", sub: "datos, información y una sola copia de cada dato",
    body: `
      <p class="lede">Los <b>datos</b> son valores en bruto (B12, 6, Ms Rao); la <b>información</b> son datos con sentido en un contexto (“Ms Rao da clases en el aula B12”). Una <b>base de datos</b> es una colección organizada y persistente de datos relacionados, administrada por un <b>sistema de gestión de bases de datos</b> (SGBD) que la almacena, responde consultas, hace cumplir reglas y controla quién puede leer o cambiar qué.</p>
      <p>A la izquierda de la figura hay un <b>archivo plano</b>: una tabla ancha, con una fila por inscripción. El aula de Ms Rao se copia en cada fila de sus cursos, ${F.copies.length} veces. Esa repetición es <b>redundancia de datos</b>. Cuando ella se cambia a ${F.newRoom}, una edición apresurada cambia ${F.edited} copias y omite ${F.missed.length}: ahora el archivo dice dos cosas distintas, una pérdida de <b>consistencia de datos</b> (una <i>anomalía de actualización</i>).</p>
      <p>Una <b>base de datos relacional</b> guarda cada dato una sola vez. Su aula está en una sola fila de Teachers; cambiarla es una sola actualización, y toda consulta que la necesite ve el nuevo valor.</p>
      <p>Los beneficios: menos redundancia, consistencia e integridad garantizadas por el SGBD, muchos usuarios a la vez, seguridad mediante derechos de acceso y un lenguaje de consulta. Los costos: el esfuerzo de diseño, un SGBD que operar y mantener, y uniones para volver a armar lo que se separó.</p>`,
    cam: { target: [ST.flat - 0.7, 0.4, 0], az: -8, el: 6, dist: 34 }, lit: 'flatcopies', look: {}, scene: 'flat',
    fig: "Un dato, seis copias",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "Tablas, registros y campos", sub: "y la clave primaria",
    body: `
      <p class="lede">Una base de datos relacional es un conjunto de <b>tablas</b> (relaciones). Cada <b>registro</b> (fila, tupla) es una cosa, un estudiante; cada <b>campo</b> (columna, atributo) es una propiedad de todos los registros, el nombre de cada estudiante.</p>
      ${tbl(S.cols, S.rows, [0])}
      <p>La <b>clave primaria</b> (subrayada) es el campo, o conjunto de campos, cuyo valor identifica exactamente un registro. Debe ser <b>única</b> y <b>nunca nula</b> (vacía). Los nombres son una mala clave, pues dos estudiantes pueden compartir uno; un <code>student_id</code> generado es una buena clave.</p>
      <p>La figura ilumina un registro, luego un campo y luego la clave. Al final llega una fila nueva con <code>student_id</code> ${M.DUP[0]}: esa clave ya pertenece a ${M.student(M.DUP[0])[1]}, así que el SGBD rechaza la inserción. Esto es la <b>integridad de entidad</b>.</p>
      <p>Una <b>clave candidata</b> es cualquier conjunto de campos que podría servir como clave primaria; una <b>clave secundaria</b> es un campo que se usa para buscar u ordenar y que no tiene por qué ser único (como <code>name</code>).</p>`,
    cam: { target: [ST.parts - 1.0, 0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'precord', look: {}, scene: 'parts',
    fig: "Registros, campos, la clave",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "Claves foráneas y compuestas", sub: "cómo se apuntan las tablas entre sí",
    body: `
      <p class="lede">Una <b>clave foránea</b> es un campo de una tabla cuyos valores deben coincidir con la clave primaria de otra tabla. Así es como una base de datos relacional enlaza filas sin copiarlas.</p>
      <p>En Enrolments, <code>student_id</code> es una clave foránea hacia Students y <code>course_id</code> una clave foránea hacia Courses. La figura recorre las ${EN.rows.length} inscripciones: las claves de cada una llegan hasta el único estudiante y el único curso que nombran.</p>
      <p>Ninguno de los dos campos es único en Enrolments: el estudiante 101 aparece dos veces, CS ${EN.rows.filter(r => r[1] === 'CS').length} veces. Pero el <i>par</i> (<code>student_id</code>, <code>course_id</code>) sí es único, así que es la clave primaria. Una clave formada por dos o más campos es una <b>clave compuesta</b> (también llamada clave concatenada).</p>
      <p><b>Integridad referencial</b>: todo valor de una clave foránea debe existir como clave primaria en la tabla a la que apunta. El SGBD rechaza una inscripción a un curso que no existe, y rechaza (o propaga en cascada) la eliminación de un curso que todavía nombran inscripciones.</p>`,
    cam: { target: [ST.keys - 0.5, 0.5, 0], az: -8, el: 6, dist: 35 }, lit: 'klinks', look: {}, scene: 'keys',
    fig: "Claves que apuntan",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "Relaciones y diagramas ER", sub: "uno a uno, uno a muchos, muchos a muchos",
    body: `
      <p class="lede">Un <b>diagrama entidad–relación</b> (DER) dibuja cada entidad (algo que la base de datos almacena, y que se convierte en una tabla) como un recuadro, y cada relación como una línea cuyos extremos indican cuántos: una barra para <b>uno</b>, una pata de gallo para <b>muchos</b>.</p>
      <table class="data"><tr><th>relación</th><th>tipo</th><th>significado</th></tr>${M.REL.map(([a, b, t, m]) => `<tr><td>${a} – ${b}</td><td>${t}</td><td>${m}</td></tr>`).join('')}</table>
      <p>Estudiantes y cursos son de <b>muchos a muchos</b> (M:N): un estudiante cursa muchos cursos y un curso tiene muchos estudiantes. Una tabla relacional no puede representarlo directamente; una fila solo puede llevar un valor de clave foránea por campo. Por eso la figura reemplaza la línea M:N por una <b>entidad de enlace</b> (tabla asociativa), Enrolment, unida a cada lado por una línea de uno a muchos. Su clave es el par de claves foráneas, y es el lugar natural para los datos sobre la pareja, como la calificación.</p>
      <p>Un DER pertenece al <b>esquema conceptual</b> (lo que significan los datos). El <b>esquema lógico</b> lo convierte en tablas, campos, claves y tipos; el <b>esquema físico</b> es cómo el SGBD los almacena en disco (archivos, índices).</p>`,
    cam: { target: [ST.erd, 0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'elines', look: {}, scene: 'erd',
    fig: "Resolver una relación de muchos a muchos",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "Tipos de datos e integridad", sub: "cada campo con un tipo, cada tabla con sus reglas",
    body: `
      <p class="lede">Cada campo tiene un <b>tipo de datos</b>, que fija qué puede contener y cómo se almacena y se compara. Tipos comunes de SQL: <code>INTEGER</code>, <code>DECIMAL(p, s)</code> o <code>REAL</code> para números, <code>CHAR(n)</code> (longitud fija) y <code>VARCHAR(n)</code> (hasta n caracteres) para texto, <code>DATE</code>/<code>TIME</code> y <code>BOOLEAN</code>.</p>
      <p>La tabla se define, con sus reglas, en el <b>lenguaje de definición de datos</b> (DDL):</p>
      ${code(["CREATE TABLE Enrolments (", "  student_id INTEGER REFERENCES Students(student_id),", "  course_id  CHAR(2) REFERENCES Courses(course_id),", "  grade      INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 7),", "  PRIMARY KEY (student_id, course_id)", ');'])}
      <p>La figura prueba ${M.TRIES.length} inserciones. La (${M.TRIES[0].row.join(', ')}) cumple todas las reglas. La (${M.TRIES[1].row.join(', ')}) no pasa el <code>CHECK</code> (una regla de <b>validación</b>); la (${M.TRIES[2].row.join(', ')}) nombra un curso que no existe (integridad referencial); la (${M.TRIES[3].row.join(', ')}) pone texto en un campo <code>INTEGER</code>.</p>
      <p>La <b>integridad de los datos</b> es que los datos sean exactos y coherentes. Las restricciones la protegen: tipos, <code>NOT NULL</code>, <code>UNIQUE</code>, <code>CHECK</code>, claves primarias (integridad de entidad) y claves foráneas (integridad referencial). La validación comprueba que los datos sean razonables, no que sean verdaderos: una calificación de 5 capturada para un estudiante que obtuvo 6 pasa todas las reglas.</p>`,
    cam: { target: [ST.types + 0.6, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'tnew', look: {}, scene: 'types',
    fig: "Inserciones verificadas por reglas",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "Primera forma normal", sub: "un valor por celda",
    body: `
      <p class="lede">La <b>normalización</b> organiza las tablas para eliminar la redundancia, un paso (forma normal) a la vez. Cada paso corrige un tipo de dependencia.</p>
      <p>Sin normalizar, los cursos de un estudiante están en una sola celda como una lista: los de Ana son “${M.UNF[0].cs.join(', ')}”. Eso es un <b>grupo repetitivo</b>. No es fácil buscarlo, contarlo ni asociar una calificación a cada curso.</p>
      <p>Una tabla está en <b>primera forma normal</b> (1NF) cuando cada campo contiene un valor atómico, no hay grupos repetitivos y cada registro es único (tiene una clave primaria). La figura despliega cada lista en una fila por curso: ${M.UNF.length} filas se convierten en ${M.NF1.rows.length}. Ningún campo es único por sí solo, así que la clave es la compuesta (<code>student_id</code>, <code>course_id</code>).</p>
      <p>La tabla en 1NF que se usa en las dos páginas siguientes, con el profesor y el aula de cada curso:</p>
      ${tbl(M.NF1.cols, M.NF1.rows.slice(0, 4).concat([['…', '…', '…', '…', '…', '…']]), [0, 2])}
      <p>Tiene ${M.NF1.rows.length} filas × ${M.NF1.cols.length} campos = ${M.NF1.cells} celdas, y aún mucha repetición: el nombre de Ana ${M.nameCopies.nf1} veces, el aula del profesor T1 ${M.roomCopies.nf1} veces.</p>`,
    cam: { target: [ST.nf1 + 0.6, 0.6, 0], az: -8, el: 6, dist: 30 }, lit: 'unf', look: {}, scene: 'nf1',
    fig: "Una lista desplegada en filas",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "Segunda forma normal", sub: "cada campo depende de toda la clave",
    body: `
      <p class="lede">Una tabla está en <b>segunda forma normal</b> (2NF) cuando está en 1NF y todo campo no clave depende de <b>toda</b> la clave primaria, no solo de una parte. Solo una clave compuesta puede tener partes, así que una tabla en 1NF con clave de un solo campo ya está en 2NF.</p>
      <p>En la tabla en 1NF la clave es (<code>student_id</code>, <code>course_id</code>). Revisa cada campo no clave:</p>
      <table class="data"><tr><th>campo</th><th>depende de</th><th>por tanto</th></tr>
        <tr><td>name</td><td>solo student_id</td><td>parcial: pasa a Students</td></tr>
        <tr><td>teacher_id, room</td><td>solo course_id</td><td>parcial: pasan a Courses</td></tr>
        <tr><td>grade</td><td>ambos</td><td>se queda en Enrolments</td></tr></table>
      <p>La figura envía cada celda a su nueva tabla, y las copias se fusionan: Students tiene ${M.NF2.students.length} filas, Courses ${M.NF2.courses.length} y Enrolments conserva ${M.NF2.enrol.length}. El nombre de Ana se almacena ${M.nameCopies.nf2} vez en lugar de ${M.nameCopies.nf1}; el aula de T1, ${M.roomCopies.nf2} veces en lugar de ${M.roomCopies.nf1}.</p>
      <p>Esta división es <b>sin pérdida</b>: unir las tres tablas por sus claves devuelve cada fila del original.</p>`,
    cam: { target: [ST.nf2, 0.6, 0], az: -8, el: 6, dist: 34 }, lit: 'nf2', look: {}, scene: 'nf2',
    fig: "Dependencias parciales eliminadas",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "Tercera forma normal", sub: "ningún campo depende de otro campo no clave",
    body: `
      <p class="lede">Una tabla está en <b>tercera forma normal</b> (3NF) cuando está en 2NF y no tiene <b>dependencias transitivas</b>: ningún campo no clave depende de otro campo no clave. De manera informal, todo campo no clave depende de “la clave, toda la clave y nada más que la clave”.</p>
      <p>Courses después de 2NF todavía tiene una: <code>course_id</code> → <code>teacher_id</code> → <code>room</code>. Un aula pertenece a un profesor, no a un curso, así que el aula de T1 se almacena una vez por cada curso que imparte (${M.roomCopies.nf2} veces). La figura mueve <code>room</code> a una nueva tabla Teachers con clave <code>teacher_id</code>, que permanece en Courses como clave foránea. Ahora el aula de T1 se almacena ${M.roomCopies.nf3} vez.</p>
      <p>El resultado, en 3NF:</p>
      ${tbl(['student_id', 'name'], M.NF2.students.slice(0, 2).concat([['…', '…']]), [0])}
      ${tbl(['course_id', 'teacher_id'], M.NF3.courses, [0])}
      ${tbl(['teacher_id', 'room'], M.NF3.teachers, [0])}
      <p>más Enrolments (<u>student_id</u>, <u>course_id</u>, grade). La <b>desnormalización</b> retrocede un paso a propósito, y almacena una copia para evitar una unión costosa en un sistema con predominio de lecturas (un reporte o un almacén de datos), a cambio de tener que mantener coherentes las copias.</p>`,
    cam: { target: [ST.nf3, 0.9, 0], az: -8, el: 6, dist: 27 }, lit: 'nf3', look: {}, scene: 'nf3',
    fig: "Una dependencia transitiva eliminada",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "SELECT, WHERE, ORDER BY", sub: "hacerle una pregunta a una tabla",
    body: `
      <p class="lede">El <b>SQL</b> (lenguaje de consulta estructurado) tiene una parte <b>DDL</b>, que define la estructura (<code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>), y una parte <b>DML</b>, que consulta y cambia los datos (<code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>).</p>
      ${code(M.SELECT)}
      <p><code>FROM</code> nombra la tabla; <code>WHERE</code> conserva solo las filas para las que la condición es verdadera; <code>SELECT</code> enumera los campos que se devuelven; <code>ORDER BY … DESC</code> los ordena, de mayor a menor (<code>ASC</code>, el valor por omisión, es de menor a mayor). La figura prueba las ${EN.rows.length} filas; ${M.SELECT.out.length} cumplen y salen ordenadas:</p>
      ${tbl(['student_id', 'grade'], M.SELECT.out)}
      <p>Las condiciones se combinan con <code>AND</code>, <code>OR</code>, <code>NOT</code>, y se comparan con <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>BETWEEN</code>, <code>IN (…)</code> y <code>LIKE</code> (con <code>%</code> para cualquier secuencia de caracteres: <code>name LIKE 'C%'</code>). <code>SELECT *</code> devuelve todos los campos; <code>SELECT DISTINCT</code> elimina las filas duplicadas.</p>
      <p>Desde Python, con el módulo estándar <code>sqlite3</code> (un marcador <code>?</code> mantiene el valor fuera del texto SQL, lo que bloquea la inyección de SQL):</p>
      ${code(M.PY)}
      <p>En Java la misma consulta se ejecuta mediante JDBC, con un <code>PreparedStatement</code> y su <code>setString(1, "CS")</code>, y las filas se leen de un <code>ResultSet</code>.</p>`,
    cam: { target: [ST.select - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'sresult', look: {}, scene: 'select',
    fig: "Filas a lo largo de una consulta",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "Unir tablas", sub: "relacionar una clave foránea con su clave primaria",
    body: `
      <p class="lede">Los datos normalizados están repartidos entre tablas; una <b>unión</b> (join) los vuelve a juntar para una consulta al emparejar las filas cuyas claves son iguales.</p>
      ${code(M.JOIN)}
      <p>Para cada inscripción en CS, el SGBD busca al estudiante cuyo <code>student_id</code> es igual al de la inscripción y arma una fila de resultado con campos de ambas. La figura dibuja cada coincidencia:</p>
      ${tbl(['name', 'grade'], M.JOIN.out)}
      <p>Los campos se escriben <code>Tabla.campo</code> cuando ambas tablas tienen un campo con ese nombre. Esta es una <b>unión interna</b> (inner join): las filas sin coincidencia del otro lado (un estudiante sin inscripción en CS) se omiten.</p>
      <p>El mismo resultado podría escribirse con ambas tablas en <code>FROM</code> y la coincidencia en <code>WHERE</code>: <code>FROM Students, Enrolments WHERE Students.student_id = Enrolments.student_id AND …</code>. Olvidar la condición de coincidencia empareja cada fila con todas las filas: ${S.rows.length} × ${EN.rows.length} = ${S.rows.length * EN.rows.length} filas, casi todas sin sentido.</p>`,
    cam: { target: [ST.join - 1.4, 1.2, 0], az: -6, el: 4, dist: 35 }, lit: 'jresult', look: {}, scene: 'join',
    fig: "Una unión, coincidencia por coincidencia",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "INSERT, UPDATE, DELETE", sub: "cambiar los datos",
    body: `
      <p class="lede">Tres sentencias DML cambian lo que contiene una tabla. La figura las ejecuta por turno sobre Students:</p>
      ${code(M.DML)}
      <p><code>INSERT INTO … VALUES (…)</code> agrega una fila (${S.rows.length} filas pasan a ser ${M.DML.rowsAfter[0]}); los valores deben cumplir todas las restricciones. <code>UPDATE … SET … WHERE</code> cambia campos en cada fila que coincide con el <code>WHERE</code>: aquí, una. <code>DELETE FROM … WHERE</code> elimina cada fila que coincide (de regreso a ${M.DML.rowsAfter[2]}).</p>
      <p>El <code>WHERE</code> es la parte peligrosa. <code>UPDATE Students SET year = 12;</code> sin <code>WHERE</code> cambia las ${S.rows.length + 1} filas, y <code>DELETE FROM Students;</code> vacía la tabla. Hacer coincidir la clave primaria cambia exactamente una fila.</p>
      <p>Eliminar a un estudiante que todavía tiene inscripciones dejaría claves foráneas que apuntan a la nada; la integridad referencial hace que el SGBD lo rechace o, si la clave se declaró <code>ON DELETE CASCADE</code>, que elimine también las inscripciones.</p>`,
    cam: { target: [ST.dml - 1.0, 1.0, 0], az: -6, el: 4, dist: 33 }, lit: 'dnew', look: {}, scene: 'dml',
    fig: "Una fila añadida, modificada, eliminada",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: "Funciones de agregación", sub: "COUNT, SUM, AVG, GROUP BY, HAVING",
    body: `
      <p class="lede">Una <b>función de agregación</b> reduce muchas filas a un solo valor: <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MAX</code>, <code>MIN</code>. Sobre todo Enrolments, <code>COUNT(*)</code> es ${M.AGG.all.count}, <code>SUM(grade)</code> es ${M.AGG.all.sum} y <code>AVG(grade)</code> es ${f2(M.AGG.all.avg)}.</p>
      ${code(M.AGG)}
      <p><code>GROUP BY course_id</code> clasifica las filas en un grupo por curso; luego cada agregación se calcula por grupo, y da una fila de resumen por grupo. <code>HAVING</code> filtra <i>grupos</i>, después de la agregación, como <code>WHERE</code> filtra <i>filas</i> antes de ella.</p>
      <table class="data"><tr><th>course_id</th><th>calificaciones</th><th>COUNT(*)</th><th>SUM</th><th>AVG(grade)</th><th>HAVING COUNT(*) ≥ ${M.AGG.min}</th></tr>
        ${G.map(g => `<tr><td>${g.c}</td><td>${g.grades.join(', ')}</td><td>${g.count}</td><td>${g.sum}</td><td>${f2(g.avg)}</td><td>${g.keep ? 'kept' : 'dropped'}</td></tr>`).join('')}</table>
      <p>Así, la consulta devuelve ${M.AGG.out.length} filas. Una condición sobre una agregación (<code>COUNT(*) &gt;= 3</code>) no puede ir en el <code>WHERE</code>, porque los grupos todavía no existen cuando se ejecuta <code>WHERE</code>.</p>`,
    cam: { target: [ST.agg - 0.4, 1.0, 0], az: -6, el: 4, dist: 35 }, lit: 'agroups', look: {}, scene: 'agg',
    fig: "Filas agrupadas y resumidas",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: 'Views', sub: "una consulta guardada que parece una tabla",
    body: `
      <p class="lede">Una <b>vista</b> es una consulta almacenada con nombre. Se lee como una tabla, pero no almacena filas propias: cada vez que se usa, el SGBD ejecuta su consulta sobre las tablas base.</p>
      ${code(M.VIEW)}
      <p>Después de esto, <code>SELECT * FROM CSGrades ORDER BY grade DESC;</code> funciona como una consulta sobre una tabla. En la figura, la calificación de Fay cambia en la tabla base, de ${VW.from} a ${VW.to}; la vista, al ser la consulta, muestra ${VW.to} la próxima vez que se lee. No hay que copiar ni sincronizar nada.</p>
      <p>Las vistas se usan para:</p>
      <ul><li><b>simplificar</b> una unión compleja que muchos usuarios necesitan, reduciéndola a un nombre;</li>
        <li><b>proteger</b> los datos: a un usuario se le puede dar acceso a la vista y no a las tablas, de modo que vea ${VW.cols} campos elegidos y solo las filas de CS, y nunca los otros ${VW.hidden} campos;</li>
        <li><b>mantener en funcionamiento los programas</b> cuando se reestructuran las tablas que hay debajo.</li></ul>
      <p>Una <b>vista materializada</b> sí almacena su resultado, para ganar velocidad, y debe actualizarse cuando cambian los datos base.</p>`,
    cam: { target: [ST.view - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'vview', look: {}, scene: 'view',
    fig: "Una vista sigue a su tabla base",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: "Transacciones y ACID", sub: "todo, o nada",
    body: `
      <p class="lede">Una <b>transacción</b> es un grupo de operaciones que el SGBD trata como una sola unidad. Pasar ${B.x} de la cuenta A a la cuenta B son dos actualizaciones; si se hacen a medias, el dinero desaparece.</p>
      ${code(M.TXN)}
      <p>En la primera ejecución de la figura, el sistema falla después del cargo. El SGBD hace un <b>rollback</b> (reversión): A regresa a ${B.a}, como si nada hubiera pasado. En la segunda ejecución se completan las dos actualizaciones y <code>COMMIT</code> las vuelve permanentes: A ${B.a - B.x}, B ${B.b + B.x}. El total es ${B.total} antes y después; solo dentro de la transacción sin terminar es ${B.total - B.x}.</p>
      <p>Las transacciones garantizan cuatro propiedades, <b>ACID</b>:</p>
      <table class="data"><tr><th>propiedad</th><th>significa</th></tr>
        <tr><td>Atomicidad</td><td>la transacción ocurre completa o no ocurre nada (el rollback deshace una parcial)</td></tr>
        <tr><td>Consistencia</td><td>lleva la base de datos de un estado válido a otro; todas las restricciones se cumplen después</td></tr>
        <tr><td>Aislamiento</td><td>las transacciones concurrentes no ven los cambios sin terminar de las demás; el resultado es como si se ejecutaran una a la vez</td></tr>
        <tr><td>Durabilidad</td><td>una vez confirmado, el cambio sobrevive a una falla o a un corte de luz (primero se escribe en un registro en disco)</td></tr></table>
      <p>El aislamiento se logra con <b>bloqueos</b>: dos empleados que reservan el último asiento al mismo tiempo no pueden tener éxito los dos. Sin él, la actualización de una transacción puede sobrescribir la de otra (una actualización perdida).</p>`,
    cam: { target: [ST.acid - 1.6, 1.4, 0], az: -6, el: 4, dist: 31 }, lit: 'achunk', look: {}, scene: 'acid',
    fig: "Una transferencia, revertida y luego confirmada",
  },
];

const enrolOf = s => EN.rows[M.keysAt(M.U(s, 'title')).i];
export const PLATES = {
  tstudents: { text: "Una fila por estudiante. student_id es la clave primaria: no hay dos estudiantes que la compartan.", facts: () => [['rows', S.rows.length], ['fields', S.cols.join(', ')]] },
  tenrol: { text: "Una fila por estudiante y por curso. Tiene dos claves foráneas y la calificación, el único dato que pertenece a la pareja.", facts: s => { const e = enrolOf(s); return [['rows', EN.rows.length], ["esta fila", `(${e[0]}, ${e[1]}, ${e[2]})`]]; } },
  tcourses: { text: "Una fila por curso; teacher_id es una clave foránea que apunta a Teachers.", facts: () => [['rows', C.rows.length]] },
  tteachers: { text: "Una fila por profesor. Cada salón se guarda aquí y en ningún otro lugar.", facts: () => [['rows', T.rows.length]] },
  tlinks: { text: "Una clave foránea guarda el valor de la clave primaria de otra tabla. Al seguir las claves se reconstruye el panorama completo a partir de filas cortas.", facts: s => { const e = enrolOf(s), c = M.course(e[1]); return [['student', M.student(e[0])[1]], ['course', c[1]], ['teacher', M.teacher(c[2])[1]]]; } },
  flatfile: { text: "Un archivo plano: una sola tabla guarda todo, así que los datos de los profesores se repiten en cada fila que los menciona.", facts: () => [['rows', F.rows.length], ["copias de un salón", F.copies.length]] },
  flatcopies: { text: `Cada fila de los cursos de ${F.t} repite su salón. Si lo cambias, hay que cambiar también todas las copias.`, facts: s => { const a = M.flatAt(M.U(s, 'flat')); return [['copies', F.copies.length], ['updated', Math.min(F.edited, Math.floor(a.done + 1e-9))], ['missed', a.clash > 0.5 ? F.missed.length : 0]]; } },
  flatrel: { text: "En un diseño relacional el salón se guarda una sola vez, en Teachers. Una sola actualización y nada queda inconsistente.", facts: () => [["copias del salón", 1]] },
  ptable: { text: "Una tabla (relación): registros como filas, campos como columnas. El campo subrayado es la clave primaria.", facts: () => [['records', S.rows.length], ['fields', S.cols.length], ["clave primaria", 'student_id']] },
  precord: { text: "Un registro es una fila; un campo es una columna; la clave primaria identifica cada registro.", facts: s => { const a = M.partsAt(M.U(s, 'parts')); return [['showing', ["un registro", "un campo", "la clave primaria", "una inserción rechazada"][a.k]]]; } },
  pnew: { text: `Una inserción cuya clave, ${M.DUP[0]}, ya está en uso. Una clave primaria debe ser única, así que el SGBD la rechaza.`, facts: () => [["fila nueva", M.DUP.join(', ')], ["clave ya ocupada por", M.student(M.DUP[0])[1]]] },
  kstudents: { text: "La tabla a la que apunta una clave foránea student_id.", facts: () => [["clave primaria", 'student_id']] },
  kenrol: { text: "Dos claves foráneas que juntas forman la clave primaria compuesta: ninguna pareja aparece dos veces.", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['key', `(${e[0]}, ${e[1]})`], ["pares distintos", new Set(EN.rows.map(r => `${r[0]}${r[1]}`)).size], ['rows', EN.rows.length]]; } },
  kcourses: { text: "La tabla a la que apunta una clave foránea course_id.", facts: () => [["clave primaria", 'course_id']] },
  klinks: { text: "Cada valor de clave foránea debe coincidir con una clave primaria existente: integridad referencial.", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['student_id', `${e[0]} → ${M.student(e[0])[1]}`], ['course_id', `${e[1]} → ${M.course(e[1])[1]}`]]; } },
  estudent: { text: "Una entidad: se convierte en la tabla Students.", facts: () => [['attributes', S.cols.join(', ')]] },
  ecourse: { text: "Una entidad: se convierte en la tabla Courses.", facts: () => [['attributes', C.cols.join(', ')]] },
  eenrol: { text: "Una entidad de enlace (asociativa). Convierte una relación de muchos a muchos en dos relaciones de uno a muchos.", facts: () => [['key', "(student_id, course_id)"], ["filas aquí", EN.rows.length]] },
  eteacher: { text: "Una entidad: un profesor imparte muchos cursos.", facts: () => [['attributes', T.cols.join(', ')]] },
  elocker: { text: "Una relación de uno a uno: cada estudiante tiene un casillero y cada casillero, un estudiante.", facts: () => [['relationship', '1:1']] },
  elines: { text: "Líneas de relación. Una barra marca el extremo “uno” y una pata de gallo el extremo “muchos”.", facts: s => [['Student–Course', M.erdAt(M.U(s, 'erd')).split > 0.5 ? "resuelta por Enrolment" : 'M:N'], ['Teacher–Course', '1:M']] },
  ttable: { text: "El esquema le da a cada campo un tipo y a la tabla sus restricciones.", facts: () => M.TYPES.map(([f, t, c]) => [f, `${t}, ${c}`]) },
  tnew: { text: "Cada inserción se revisa contra todas las reglas antes de guardarse.", facts: s => { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return [['row', t.row.join(', ')], ['result', t.why]]; } },
  unf: { text: "Una lista dentro de una sola celda es un grupo repetitivo. La 1FN le da a cada valor su propia fila.", facts: s => M.nf1At(M.U(s, 'nf1')).split > 0.5 ? [['rows', M.NF1.rows.length], ['key', "(student_id, course_id)"]] : [['rows', M.UNF.length], ["cursos en una celda", "una lista"]] },
  nf2: { text: "Los campos que dependen solo de una parte de la clave compuesta pasan a una tabla con esa parte como clave. Las copias se fusionan.", facts: () => [["Estudiantes", `${M.NF2.students.length} rows`], ["Enrolments", `${M.NF2.enrol.length} rows`], ["Courses", `${M.NF2.courses.length} rows`], ["copias del nombre de Ana", `${M.nameCopies.nf1} → ${M.nameCopies.nf2}`]] },
  nf3: { text: "room depende de teacher_id, un campo que no es clave: una dependencia transitiva. Pasa a Teachers.", facts: () => [["copias del salón de T1", `${M.roomCopies.nf2} → ${M.roomCopies.nf3}`]] },
  sscan: { text: "WHERE evalúa cada fila; solo siguen adelante las filas donde la condición es verdadera.", facts: s => { const a = M.selectAt(M.U(s, 'select')); return [["filas evaluadas", Math.min(EN.rows.length, Math.floor(a.scan))], ['passing', M.SELECT.pass.slice(0, Math.floor(a.scan)).filter(Boolean).length]]; } },
  sresult: { text: "El conjunto de resultados: los campos elegidos de las filas que pasan, ordenados con ORDER BY.", facts: () => [['rows', M.SELECT.out.length], ['first', M.SELECT.out[0].join(', ')]] },
  jstudents: { text: "Las filas que busca la unión, por clave primaria.", facts: () => [['rows', S.rows.length]] },
  jenrol: { text: "Las inscripciones de CS, cada una con el student_id con el que se empareja.", facts: () => [["filas de CS", M.JOIN.pairs.length]] },
  jresult: { text: "Cada fila del resultado combina el nombre de un estudiante con la calificación de CS de ese estudiante.", facts: s => [["filas hasta ahora", M.joinAt(M.U(s, 'join')).done]] },
  dtable: { text: "La tabla que se modifica.", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['rows', a.k < 2 || a.ins > 0.5 ? S.rows.length + 1 : S.rows.length]]; } },
  dnew: { text: "La fila agregada con INSERT, modificada con UPDATE y eliminada con DELETE.", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['statement', ['INSERT', 'UPDATE', 'DELETE'][a.k]], ['year', a.year]]; } },
  atable: { text: "Las filas que se van a agrupar.", facts: () => [['rows', EN.rows.length], ["AVG(grade) global", f2(M.AGG.all.avg)]] },
  agroups: { text: "Un grupo por curso; cada uno se reduce a una fila de agregados. HAVING descarta los grupos que no pasan su prueba.", facts: () => G.map(g => [g.c, `count ${g.count}, avg ${f2(g.avg)}${g.keep ? '' : ' (dropped)'}`]) },
  vbase: { text: "La tabla base: donde realmente se guardan las filas.", facts: s => [["Calificación de Fay en CS", M.viewAt(M.U(s, 'view')).base]] },
  vview: { text: "La vista guarda solo su consulta. Al leerla se ejecuta la consulta, así que siempre muestra la tabla base tal como está ahora.", facts: s => [["Calificación de Fay en la vista", M.viewAt(M.U(s, 'view')).view], ["filas almacenadas", 0]] },
  aacct: { text: "Dos cuentas. Una transferencia debe cambiar las dos o ninguna.", facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['A', a.a], ['B', a.b], ['total', a.a + a.b]]; } },
  achunk: { text: `Los ${B.x} en tránsito. Hasta el COMMIT, el cambio se puede revertir.`, facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['run', a.h ? 'committed' : "revertida"], ['amount', B.x]]; } },
};
