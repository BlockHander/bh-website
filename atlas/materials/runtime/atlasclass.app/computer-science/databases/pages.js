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
    kicker: 'Chapter 10 · IB Computer Science', title: 'Databases', sub: 'tables, keys, normalization and SQL',
    body: `
      <p class="lede">A database keeps each fact once, in a table where it belongs, and links the tables with keys, so a program can ask a precise question and get one consistent answer.</p>
      <p>The figure is a small school database, used all chapter: <b>Students</b>, <b>Courses</b>, <b>Teachers</b>, and <b>Enrolments</b>, which records which student takes which course and the grade (1–7). One enrolment at a time, its keys reach into the other tables, and a full sentence of information is assembled from four short rows.</p>
      <p>This chapter is for IB Computer Science topic A3: database fundamentals (A3.1), database design (A3.2) and database programming in SQL (A3.3). The last three pages, aggregate functions, views and transactions, are HL only. Every data set here is hypothetical.</p>`,
    cam: { target: [ST.title - 0.45, 0.4, 0], az: -8, el: 6, dist: 37 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: 'A school database',
  },
  {
    kicker: 'A3.1 · IB Computer Science', title: 'Why a database?', sub: 'data, information, and one copy of each fact',
    body: `
      <p class="lede"><b>Data</b> are raw values (B12, 6, Ms Rao); <b>information</b> is data given meaning in context (“Ms Rao teaches in room B12”). A <b>database</b> is an organized, persistent collection of related data, managed by a <b>database management system</b> (DBMS) that stores it, answers queries, enforces rules and controls who may read or change what.</p>
      <p>The left of the figure is a <b>flat file</b>: one wide table, one row per enrolment. Ms Rao’s room is copied into every row for her courses, ${F.copies.length} times. That repetition is <b>data redundancy</b>. When she moves to ${F.newRoom}, a hurried edit changes ${F.edited} copies and misses ${F.missed.length}: now the file says two different things, a loss of <b>data consistency</b> (an <i>update anomaly</i>).</p>
      <p>A <b>relational database</b> stores each fact once. Her room lives in one row of Teachers; changing it is one update, and every query that needs it sees the new value.</p>
      <p>The benefits: less redundancy, consistency and integrity enforced by the DBMS, many users at once, security by access rights, and a query language. The costs: design effort, a DBMS to run and maintain, and joins to reassemble what was split apart.</p>`,
    cam: { target: [ST.flat - 0.7, 0.4, 0], az: -8, el: 6, dist: 34 }, lit: 'flatcopies', look: {}, scene: 'flat',
    fig: 'One fact, six copies',
  },
  {
    kicker: 'A3.1 · IB Computer Science', title: 'Tables, records and fields', sub: 'and the primary key',
    body: `
      <p class="lede">A relational database is a set of <b>tables</b> (relations). Each <b>record</b> (row, tuple) is one thing, one student; each <b>field</b> (column, attribute) is one property of every record, every student’s name.</p>
      ${tbl(S.cols, S.rows, [0])}
      <p>The <b>primary key</b> (underlined) is the field, or set of fields, whose value identifies exactly one record. It must be <b>unique</b> and <b>never null</b> (empty). Names are a poor key, since two students can share one; a generated <code>student_id</code> is a good one.</p>
      <p>The figure lights a record, then a field, then the key. Last, a new row arrives with <code>student_id</code> ${M.DUP[0]}: that key already belongs to ${M.student(M.DUP[0])[1]}, so the DBMS refuses the insert. This is <b>entity integrity</b>.</p>
      <p>A <b>candidate key</b> is any field set that could serve as the primary key; a <b>secondary key</b> is a field used to search or sort that need not be unique (such as <code>name</code>).</p>`,
    cam: { target: [ST.parts - 1.0, 0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'precord', look: {}, scene: 'parts',
    fig: 'Records, fields, the key',
  },
  {
    kicker: 'A3.1 · IB Computer Science', title: 'Foreign and composite keys', sub: 'how tables point to each other',
    body: `
      <p class="lede">A <b>foreign key</b> is a field in one table whose values must match the primary key of another table. It is how a relational database links rows without copying them.</p>
      <p>In Enrolments, <code>student_id</code> is a foreign key to Students and <code>course_id</code> a foreign key to Courses. The figure walks the ${EN.rows.length} enrolments: each one’s keys reach across to the one student and the one course they name.</p>
      <p>Neither field is unique in Enrolments: student 101 appears twice, CS ${EN.rows.filter(r => r[1] === 'CS').length} times. But the <i>pair</i> (<code>student_id</code>, <code>course_id</code>) is unique, so it is the primary key. A key made of two or more fields is a <b>composite key</b> (also called a compound or concatenated key).</p>
      <p><b>Referential integrity</b>: every foreign key value must exist as a primary key in the table it points to. The DBMS refuses an enrolment for a course that does not exist, and refuses (or cascades) deleting a course that enrolments still name.</p>`,
    cam: { target: [ST.keys - 0.5, 0.5, 0], az: -8, el: 6, dist: 35 }, lit: 'klinks', look: {}, scene: 'keys',
    fig: 'Keys that point',
  },
  {
    kicker: 'A3.1 · IB Computer Science', title: 'Relationships and ER diagrams', sub: 'one-to-one, one-to-many, many-to-many',
    body: `
      <p class="lede">An <b>entity–relationship diagram</b> (ERD) draws each entity (a thing the database stores, which becomes a table) as a box, and each relationship as a line whose ends show how many: a bar for <b>one</b>, a crow’s foot for <b>many</b>.</p>
      <table class="data"><tr><th>relationship</th><th>type</th><th>meaning</th></tr>${M.REL.map(([a, b, t, m]) => `<tr><td>${a} – ${b}</td><td>${t}</td><td>${m}</td></tr>`).join('')}</table>
      <p>Students and courses are <b>many-to-many</b> (M:N): a student takes many courses and a course has many students. A relational table cannot hold that directly; one row can carry only one foreign key value per field. So the figure replaces the M:N line with a <b>link entity</b> (associative table), Enrolment, joined to each side by a one-to-many line. Its key is the pair of foreign keys, and it is the natural home for facts about the pairing, such as the grade.</p>
      <p>An ERD belongs to the <b>conceptual schema</b> (what the data means). The <b>logical schema</b> turns it into tables, fields, keys and types; the <b>physical schema</b> is how the DBMS stores them on disk (files, indexes).</p>`,
    cam: { target: [ST.erd, 0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'elines', look: {}, scene: 'erd',
    fig: 'Resolving many-to-many',
  },
  {
    kicker: 'A3.2 · IB Computer Science', title: 'Data types and integrity', sub: 'each field a type, each table its rules',
    body: `
      <p class="lede">Each field has a <b>data type</b>, which fixes what it can hold and how it is stored and compared. Common SQL types: <code>INTEGER</code>, <code>DECIMAL(p, s)</code> or <code>REAL</code> for numbers, <code>CHAR(n)</code> (fixed length) and <code>VARCHAR(n)</code> (up to n characters) for text, <code>DATE</code>/<code>TIME</code>, and <code>BOOLEAN</code>.</p>
      <p>The table is defined, with its rules, in the <b>data definition language</b> (DDL):</p>
      ${code(['CREATE TABLE Enrolments (', '  student_id INTEGER REFERENCES Students(student_id),', '  course_id  CHAR(2) REFERENCES Courses(course_id),', '  grade      INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 7),', '  PRIMARY KEY (student_id, course_id)', ');'])}
      <p>The figure tries ${M.TRIES.length} inserts. (${M.TRIES[0].row.join(', ')}) passes every rule. (${M.TRIES[1].row.join(', ')}) fails the <code>CHECK</code> (a <b>validation</b> rule); (${M.TRIES[2].row.join(', ')}) names a course that does not exist (referential integrity); (${M.TRIES[3].row.join(', ')}) puts text in an <code>INTEGER</code> field.</p>
      <p><b>Data integrity</b> is the data being accurate and consistent. Constraints protect it: types, <code>NOT NULL</code>, <code>UNIQUE</code>, <code>CHECK</code>, primary keys (entity integrity) and foreign keys (referential integrity). Validation checks that data is reasonable, not that it is true: a grade of 5 entered for a student who earned 6 passes every rule.</p>`,
    cam: { target: [ST.types + 0.6, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'tnew', look: {}, scene: 'types',
    fig: 'Inserts checked by rules',
  },
  {
    kicker: 'A3.2 · IB Computer Science', title: 'First normal form', sub: 'one value per cell',
    body: `
      <p class="lede"><b>Normalization</b> organizes tables to remove redundancy, one step (normal form) at a time. Each step fixes one kind of dependency.</p>
      <p>Unnormalized, a student’s courses sit in one cell as a list: Ana’s is “${M.UNF[0].cs.join(', ')}”. That is a <b>repeating group</b>. You cannot easily search it, count it or attach a grade to each course.</p>
      <p>A table is in <b>first normal form</b> (1NF) when every field holds one atomic value, there are no repeating groups, and every record is unique (it has a primary key). The figure unfolds each list into one row per course: ${M.UNF.length} rows become ${M.NF1.rows.length}. No single field is unique now, so the key is the composite (<code>student_id</code>, <code>course_id</code>).</p>
      <p>The 1NF table used on the next two pages, with each course’s teacher and room:</p>
      ${tbl(M.NF1.cols, M.NF1.rows.slice(0, 4).concat([['…', '…', '…', '…', '…', '…']]), [0, 2])}
      <p>It has ${M.NF1.rows.length} rows × ${M.NF1.cols.length} fields = ${M.NF1.cells} cells, and still a lot of repetition: Ana’s name ${M.nameCopies.nf1} times, teacher T1’s room ${M.roomCopies.nf1} times.</p>`,
    cam: { target: [ST.nf1 + 0.6, 0.6, 0], az: -8, el: 6, dist: 30 }, lit: 'unf', look: {}, scene: 'nf1',
    fig: 'A list unfolded into rows',
  },
  {
    kicker: 'A3.2 · IB Computer Science', title: 'Second normal form', sub: 'every field depends on the whole key',
    body: `
      <p class="lede">A table is in <b>second normal form</b> (2NF) when it is in 1NF and every non-key field depends on the <b>whole</b> primary key, not just part of it. Only a composite key can have parts, so a 1NF table with a single-field key is already in 2NF.</p>
      <p>In the 1NF table the key is (<code>student_id</code>, <code>course_id</code>). Check each non-key field:</p>
      <table class="data"><tr><th>field</th><th>depends on</th><th>so</th></tr>
        <tr><td>name</td><td>student_id alone</td><td>partial: moves to Students</td></tr>
        <tr><td>teacher_id, room</td><td>course_id alone</td><td>partial: move to Courses</td></tr>
        <tr><td>grade</td><td>both</td><td>stays in Enrolments</td></tr></table>
      <p>The figure sends each cell to its new table, and the copies merge: Students has ${M.NF2.students.length} rows, Courses ${M.NF2.courses.length}, Enrolments keeps ${M.NF2.enrol.length}. Ana’s name is stored ${M.nameCopies.nf2} time instead of ${M.nameCopies.nf1}; T1’s room ${M.roomCopies.nf2} times instead of ${M.roomCopies.nf1}.</p>
      <p>Splitting this way is <b>lossless</b>: joining the three tables on their keys gives back every row of the original.</p>`,
    cam: { target: [ST.nf2, 0.6, 0], az: -8, el: 6, dist: 34 }, lit: 'nf2', look: {}, scene: 'nf2',
    fig: 'Partial dependencies removed',
  },
  {
    kicker: 'A3.2 · IB Computer Science', title: 'Third normal form', sub: 'no field depends on another non-key field',
    body: `
      <p class="lede">A table is in <b>third normal form</b> (3NF) when it is in 2NF and has no <b>transitive dependency</b>: no non-key field depends on another non-key field. Informally, every non-key field depends on “the key, the whole key, and nothing but the key.”</p>
      <p>Courses after 2NF still has one: <code>course_id</code> → <code>teacher_id</code> → <code>room</code>. A room belongs to a teacher, not to a course, so T1’s room is stored once per course she teaches (${M.roomCopies.nf2} times). The figure moves <code>room</code> to a new Teachers table keyed by <code>teacher_id</code>, which stays in Courses as a foreign key. T1’s room is now stored ${M.roomCopies.nf3} time.</p>
      <p>The result, in 3NF:</p>
      ${tbl(['student_id', 'name'], M.NF2.students.slice(0, 2).concat([['…', '…']]), [0])}
      ${tbl(['course_id', 'teacher_id'], M.NF3.courses, [0])}
      ${tbl(['teacher_id', 'room'], M.NF3.teachers, [0])}
      <p>plus Enrolments (<u>student_id</u>, <u>course_id</u>, grade). <b>Denormalization</b> deliberately goes back a step, storing a copy to avoid an expensive join in a read-heavy system (a report or a data warehouse), at the price of keeping the copies consistent.</p>`,
    cam: { target: [ST.nf3, 0.9, 0], az: -8, el: 6, dist: 27 }, lit: 'nf3', look: {}, scene: 'nf3',
    fig: 'A transitive dependency removed',
  },
  {
    kicker: 'A3.3 · IB Computer Science', title: 'SELECT, WHERE, ORDER BY', sub: 'asking a table a question',
    body: `
      <p class="lede"><b>SQL</b> (Structured Query Language) has a <b>DDL</b> part, which defines structure (<code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>), and a <b>DML</b> part, which queries and changes data (<code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>).</p>
      ${code(M.SELECT)}
      <p><code>FROM</code> names the table; <code>WHERE</code> keeps only the rows for which the condition is true; <code>SELECT</code> lists the fields to return; <code>ORDER BY … DESC</code> sorts them, highest first (<code>ASC</code>, the default, is lowest first). The figure tests all ${EN.rows.length} rows; ${M.SELECT.out.length} pass and come out sorted:</p>
      ${tbl(['student_id', 'grade'], M.SELECT.out)}
      <p>Conditions combine with <code>AND</code>, <code>OR</code>, <code>NOT</code>, and compare with <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>BETWEEN</code>, <code>IN (…)</code> and <code>LIKE</code> (with <code>%</code> for any run of characters: <code>name LIKE 'C%'</code>). <code>SELECT *</code> returns every field; <code>SELECT DISTINCT</code> drops duplicate rows.</p>
      <p>From Python, with the standard <code>sqlite3</code> module (a <code>?</code> placeholder keeps the value out of the SQL text, which blocks SQL injection):</p>
      ${code(M.PY)}
      <p>In Java the same query runs through JDBC, with a <code>PreparedStatement</code> and its <code>setString(1, "CS")</code>, and the rows are read from a <code>ResultSet</code>.</p>`,
    cam: { target: [ST.select - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'sresult', look: {}, scene: 'select',
    fig: 'Rows through a query',
  },
  {
    kicker: 'A3.3 · IB Computer Science', title: 'Joining tables', sub: 'matching a foreign key to its primary key',
    body: `
      <p class="lede">Normalized data is split across tables; a <b>join</b> puts it back together for one query by matching rows whose keys are equal.</p>
      ${code(M.JOIN)}
      <p>For each enrolment in CS, the DBMS finds the student whose <code>student_id</code> equals the enrolment’s, and builds one result row from fields of both. The figure draws each match:</p>
      ${tbl(['name', 'grade'], M.JOIN.out)}
      <p>Fields are written <code>Table.field</code> when both tables have a field of that name. This is an <b>inner join</b>: rows with no match on the other side (a student with no CS enrolment) are left out.</p>
      <p>The same result could be written with both tables in <code>FROM</code> and the match in <code>WHERE</code>: <code>FROM Students, Enrolments WHERE Students.student_id = Enrolments.student_id AND …</code>. Forgetting the matching condition pairs every row with every row: ${S.rows.length} × ${EN.rows.length} = ${S.rows.length * EN.rows.length} rows, nearly all of them meaningless.</p>`,
    cam: { target: [ST.join - 1.4, 1.2, 0], az: -6, el: 4, dist: 35 }, lit: 'jresult', look: {}, scene: 'join',
    fig: 'A join, match by match',
  },
  {
    kicker: 'A3.3 · IB Computer Science', title: 'INSERT, UPDATE, DELETE', sub: 'changing the data',
    body: `
      <p class="lede">Three DML statements change what a table holds. The figure runs them in turn on Students:</p>
      ${code(M.DML)}
      <p><code>INSERT INTO … VALUES (…)</code> adds a row (${S.rows.length} rows become ${M.DML.rowsAfter[0]}); the values must satisfy every constraint. <code>UPDATE … SET … WHERE</code> changes fields in every row the <code>WHERE</code> matches: here, one. <code>DELETE FROM … WHERE</code> removes every matching row (back to ${M.DML.rowsAfter[2]}).</p>
      <p>The <code>WHERE</code> is the dangerous part. <code>UPDATE Students SET year = 12;</code> with no <code>WHERE</code> changes all ${S.rows.length + 1} rows, and <code>DELETE FROM Students;</code> empties the table. Matching on the primary key changes exactly one row.</p>
      <p>Deleting a student who still has enrolments would leave foreign keys pointing at nothing; referential integrity makes the DBMS refuse it, or, if the key was declared <code>ON DELETE CASCADE</code>, delete the enrolments too.</p>`,
    cam: { target: [ST.dml - 1.0, 1.0, 0], az: -6, el: 4, dist: 33 }, lit: 'dnew', look: {}, scene: 'dml',
    fig: 'A row added, changed, removed',
  },
  {
    kicker: 'A3.3 · IB Computer Science HL', title: 'Aggregate functions', sub: 'COUNT, SUM, AVG, GROUP BY, HAVING',
    body: `
      <p class="lede">An <b>aggregate function</b> reduces many rows to one value: <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MAX</code>, <code>MIN</code>. Over all of Enrolments, <code>COUNT(*)</code> is ${M.AGG.all.count}, <code>SUM(grade)</code> is ${M.AGG.all.sum} and <code>AVG(grade)</code> is ${f2(M.AGG.all.avg)}.</p>
      ${code(M.AGG)}
      <p><code>GROUP BY course_id</code> sorts the rows into one group per course; each aggregate is then computed per group, giving one summary row each. <code>HAVING</code> filters <i>groups</i>, after aggregation, as <code>WHERE</code> filters <i>rows</i> before it.</p>
      <table class="data"><tr><th>course_id</th><th>grades</th><th>COUNT(*)</th><th>SUM</th><th>AVG(grade)</th><th>HAVING COUNT(*) ≥ ${M.AGG.min}</th></tr>
        ${G.map(g => `<tr><td>${g.c}</td><td>${g.grades.join(', ')}</td><td>${g.count}</td><td>${g.sum}</td><td>${f2(g.avg)}</td><td>${g.keep ? 'kept' : 'dropped'}</td></tr>`).join('')}</table>
      <p>So the query returns ${M.AGG.out.length} rows. A condition on an aggregate (<code>COUNT(*) &gt;= 3</code>) can’t go in <code>WHERE</code>, because the groups don’t exist yet when <code>WHERE</code> runs.</p>`,
    cam: { target: [ST.agg - 0.4, 1.0, 0], az: -6, el: 4, dist: 35 }, lit: 'agroups', look: {}, scene: 'agg',
    fig: 'Rows grouped and summarized',
  },
  {
    kicker: 'A3.3 · IB Computer Science HL', title: 'Views', sub: 'a saved query that looks like a table',
    body: `
      <p class="lede">A <b>view</b> is a named, stored query. It is read like a table, but it stores no rows of its own: each time it is used, the DBMS runs its query against the base tables.</p>
      ${code(M.VIEW)}
      <p>After this, <code>SELECT * FROM CSGrades ORDER BY grade DESC;</code> works like a query on a table. In the figure, Fay’s grade is changed in the base table, ${VW.from} to ${VW.to}; the view, being the query, shows ${VW.to} the next time it is read. Nothing has to be copied or kept in step.</p>
      <p>Views are used to:</p>
      <ul><li><b>simplify</b> a complex join that many users need into one name;</li>
        <li><b>secure</b> data: a user can be granted access to the view and not the tables, so they see ${VW.cols} chosen fields and only the CS rows, never the other ${VW.hidden} fields;</li>
        <li><b>keep programs working</b> when the tables beneath them are restructured.</li></ul>
      <p>A <b>materialized view</b> does store its result, for speed, and must be refreshed when the base data changes.</p>`,
    cam: { target: [ST.view - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'vview', look: {}, scene: 'view',
    fig: 'A view follows its base table',
  },
  {
    kicker: 'A3.3 · IB Computer Science HL', title: 'Transactions and ACID', sub: 'all of it, or none of it',
    body: `
      <p class="lede">A <b>transaction</b> is a group of operations the DBMS treats as one unit. Moving ${B.x} from account A to account B is two updates; done halfway, the money vanishes.</p>
      ${code(M.TXN)}
      <p>In the figure’s first run the system crashes after the debit. The DBMS <b>rolls back</b>: A returns to ${B.a}, as if nothing happened. In the second run both updates complete and <code>COMMIT</code> makes them permanent: A ${B.a - B.x}, B ${B.b + B.x}. The total is ${B.total} before and after; only inside the unfinished transaction is it ${B.total - B.x}.</p>
      <p>Transactions guarantee four properties, <b>ACID</b>:</p>
      <table class="data"><tr><th>property</th><th>means</th></tr>
        <tr><td>Atomicity</td><td>all of the transaction happens, or none of it (rollback undoes a partial one)</td></tr>
        <tr><td>Consistency</td><td>it takes the database from one valid state to another; every constraint holds after it</td></tr>
        <tr><td>Isolation</td><td>concurrent transactions don’t see each other’s unfinished changes; the result is as if they ran one at a time</td></tr>
        <tr><td>Durability</td><td>once committed, the change survives a crash or power cut (it is written to a log on disk first)</td></tr></table>
      <p>Isolation is enforced with <b>locks</b>: two clerks booking the last seat at once must not both succeed. Without it, one transaction’s update can overwrite another’s (a lost update).</p>`,
    cam: { target: [ST.acid - 1.6, 1.4, 0], az: -6, el: 4, dist: 31 }, lit: 'achunk', look: {}, scene: 'acid',
    fig: 'A transfer, rolled back, then committed',
  },
];

const enrolOf = s => EN.rows[M.keysAt(M.U(s, 'title')).i];
export const PLATES = {
  tstudents: { text: 'One row per student. student_id is the primary key: no two students share one.', facts: () => [['rows', S.rows.length], ['fields', S.cols.join(', ')]] },
  tenrol: { text: 'One row per student per course. It holds two foreign keys and the grade, the one fact that belongs to the pairing.', facts: s => { const e = enrolOf(s); return [['rows', EN.rows.length], ['this row', `(${e[0]}, ${e[1]}, ${e[2]})`]]; } },
  tcourses: { text: 'One row per course; teacher_id is a foreign key to Teachers.', facts: () => [['rows', C.rows.length]] },
  tteachers: { text: 'One row per teacher. Each room is stored here and nowhere else.', facts: () => [['rows', T.rows.length]] },
  tlinks: { text: 'A foreign key holds the value of another table’s primary key. Following the keys rebuilds the full picture from short rows.', facts: s => { const e = enrolOf(s), c = M.course(e[1]); return [['student', M.student(e[0])[1]], ['course', c[1]], ['teacher', M.teacher(c[2])[1]]]; } },
  flatfile: { text: 'A flat file: one table holds everything, so facts about teachers repeat in every row that mentions them.', facts: () => [['rows', F.rows.length], ['copies of one room', F.copies.length]] },
  flatcopies: { text: `Every row for ${F.t}’s courses repeats her room. Change it, and every copy has to change too.`, facts: s => { const a = M.flatAt(M.U(s, 'flat')); return [['copies', F.copies.length], ['updated', Math.min(F.edited, Math.floor(a.done + 1e-9))], ['missed', a.clash > 0.5 ? F.missed.length : 0]]; } },
  flatrel: { text: 'In a relational design the room is stored once, in Teachers. One update, nothing left inconsistent.', facts: () => [['copies of the room', 1]] },
  ptable: { text: 'A table (relation): records as rows, fields as columns. The underlined field is the primary key.', facts: () => [['records', S.rows.length], ['fields', S.cols.length], ['primary key', 'student_id']] },
  precord: { text: 'A record is one row; a field is one column; the primary key identifies each record.', facts: s => { const a = M.partsAt(M.U(s, 'parts')); return [['showing', ['a record', 'a field', 'the primary key', 'a refused insert'][a.k]]]; } },
  pnew: { text: `An insert whose key, ${M.DUP[0]}, is already used. A primary key must be unique, so the DBMS refuses it.`, facts: () => [['new row', M.DUP.join(', ')], ['key already held by', M.student(M.DUP[0])[1]]] },
  kstudents: { text: 'The table a student_id foreign key points to.', facts: () => [['primary key', 'student_id']] },
  kenrol: { text: 'Two foreign keys, and together they form the composite primary key: no pair appears twice.', facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['key', `(${e[0]}, ${e[1]})`], ['distinct pairs', new Set(EN.rows.map(r => `${r[0]}${r[1]}`)).size], ['rows', EN.rows.length]]; } },
  kcourses: { text: 'The table a course_id foreign key points to.', facts: () => [['primary key', 'course_id']] },
  klinks: { text: 'Each foreign key value must match an existing primary key: referential integrity.', facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['student_id', `${e[0]} → ${M.student(e[0])[1]}`], ['course_id', `${e[1]} → ${M.course(e[1])[1]}`]]; } },
  estudent: { text: 'An entity: becomes the table Students.', facts: () => [['attributes', S.cols.join(', ')]] },
  ecourse: { text: 'An entity: becomes the table Courses.', facts: () => [['attributes', C.cols.join(', ')]] },
  eenrol: { text: 'A link (associative) entity. It turns one many-to-many relationship into two one-to-many ones.', facts: () => [['key', '(student_id, course_id)'], ['rows here', EN.rows.length]] },
  eteacher: { text: 'An entity: one teacher teaches many courses.', facts: () => [['attributes', T.cols.join(', ')]] },
  elocker: { text: 'A one-to-one relationship: each student has one locker and each locker one student.', facts: () => [['relationship', '1:1']] },
  elines: { text: 'Relationship lines. A bar marks the “one” end, a crow’s foot the “many” end.', facts: s => [['Student–Course', M.erdAt(M.U(s, 'erd')).split > 0.5 ? 'resolved by Enrolment' : 'M:N'], ['Teacher–Course', '1:M']] },
  ttable: { text: 'The schema gives each field a type and the table its constraints.', facts: () => M.TYPES.map(([f, t, c]) => [f, `${t}, ${c}`]) },
  tnew: { text: 'Each insert is checked against every rule before it is stored.', facts: s => { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return [['row', t.row.join(', ')], ['result', t.why]]; } },
  unf: { text: 'A list inside one cell is a repeating group. 1NF gives each value its own row.', facts: s => M.nf1At(M.U(s, 'nf1')).split > 0.5 ? [['rows', M.NF1.rows.length], ['key', '(student_id, course_id)']] : [['rows', M.UNF.length], ['courses in a cell', 'a list']] },
  nf2: { text: 'Fields that depend on only part of the composite key move to a table keyed by that part. Copies merge.', facts: () => [['Students', `${M.NF2.students.length} rows`], ['Enrolments', `${M.NF2.enrol.length} rows`], ['Courses', `${M.NF2.courses.length} rows`], ['copies of Ana’s name', `${M.nameCopies.nf1} → ${M.nameCopies.nf2}`]] },
  nf3: { text: 'room depends on teacher_id, a non-key field: a transitive dependency. It moves to Teachers.', facts: () => [['copies of T1’s room', `${M.roomCopies.nf2} → ${M.roomCopies.nf3}`]] },
  sscan: { text: 'WHERE tests every row; only the rows where the condition is true go on.', facts: s => { const a = M.selectAt(M.U(s, 'select')); return [['rows tested', Math.min(EN.rows.length, Math.floor(a.scan))], ['passing', M.SELECT.pass.slice(0, Math.floor(a.scan)).filter(Boolean).length]]; } },
  sresult: { text: 'The result set: the chosen fields of the passing rows, sorted by ORDER BY.', facts: () => [['rows', M.SELECT.out.length], ['first', M.SELECT.out[0].join(', ')]] },
  jstudents: { text: 'The rows the join reaches for, by primary key.', facts: () => [['rows', S.rows.length]] },
  jenrol: { text: 'The CS enrolments, each with the student_id to match.', facts: () => [['CS rows', M.JOIN.pairs.length]] },
  jresult: { text: 'Each result row combines a student’s name with that student’s CS grade.', facts: s => [['rows so far', M.joinAt(M.U(s, 'join')).done]] },
  dtable: { text: 'The table being changed.', facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['rows', a.k < 2 || a.ins > 0.5 ? S.rows.length + 1 : S.rows.length]]; } },
  dnew: { text: 'The row added by INSERT, changed by UPDATE and removed by DELETE.', facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['statement', ['INSERT', 'UPDATE', 'DELETE'][a.k]], ['year', a.year]]; } },
  atable: { text: 'The rows to be grouped.', facts: () => [['rows', EN.rows.length], ['AVG(grade) overall', f2(M.AGG.all.avg)]] },
  agroups: { text: 'One group per course; each collapses to one row of aggregates. HAVING drops the groups that fail its test.', facts: () => G.map(g => [g.c, `count ${g.count}, avg ${f2(g.avg)}${g.keep ? '' : ' (dropped)'}`]) },
  vbase: { text: 'The base table: where the rows are actually stored.', facts: s => [['Fay’s CS grade', M.viewAt(M.U(s, 'view')).base]] },
  vview: { text: 'The view stores only its query. Reading it runs the query, so it always shows the base table as it is now.', facts: s => [['Fay’s grade in the view', M.viewAt(M.U(s, 'view')).view], ['rows stored', 0]] },
  aacct: { text: 'Two accounts. A transfer must change both or neither.', facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['A', a.a], ['B', a.b], ['total', a.a + a.b]]; } },
  achunk: { text: `The ${B.x} in transit. Until COMMIT, the change can be rolled back.`, facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['run', a.h ? 'committed' : 'rolled back'], ['amount', B.x]]; } },
};
