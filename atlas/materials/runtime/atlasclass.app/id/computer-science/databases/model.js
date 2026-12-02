// Databases (IB Computer Science A3.1–A3.3): every number the pages quote and the figure draws. One hypothetical school
// database runs through the chapter: Students, Courses, Teachers and the Enrolments that link them (grades on the IB's
// 1–7 scale). Each query is held as SQL text beside a JS function that computes its result, and pages quote both.
// Each scene reads one clock (seconds) through U(s, key), its place in its own loop; reduced motion holds STILL.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const RUN = { title: 16, flat: 14, parts: 16, keys: 18, erd: 14, types: 18, nf1: 14, nf2: 16, nf3: 14, select: 16, join: 18, dml: 18, agg: 18, view: 16, acid: 20 };
export const STILL = { title: 9, flat: 8.4, parts: 13.5, keys: 7, erd: 10, types: 8.3, nf1: 9, nf2: 10, nf3: 9, select: 12, join: 13, dml: 8.6, agg: 13.5, view: 10.5, acid: 16 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);
// which of n equal stages u is in, and how far through it
export const stage = (u, n) => { const k = Math.min(n - 1, Math.floor(u * n)); return { k, w: u * n - k }; };

// ---------- the school database (hypothetical) ----------
export const STUDENTS = { name: "Siswa", cols: ['student_id', 'name', 'year'], rows: [[101, 'Ana', 11], [102, "Ben", 12], [103, "Chloe", 11], [104, "Dev", 12], [105, "Eli", 11], [106, "Fay", 12]] };
export const TEACHERS = { name: "Teachers", cols: ['teacher_id', 'name', 'room'], rows: [['T1', 'Ms Rao', 'B12'], ['T2', "Pak Kim", 'A03']] };
export const COURSES = { name: "Courses", cols: ['course_id', 'title', 'teacher_id'], rows: [['CS', "Comp Sci", 'T1'], ['MA', "Matematika", 'T2'], ['PH', "Fisika", 'T1']] };
export const ENROL = { name: "Enrolments", cols: ['student_id', 'course_id', 'grade'], rows: [[101, 'CS', 6], [101, 'MA', 5], [102, 'CS', 7], [103, 'PH', 4], [103, 'CS', 5], [104, 'MA', 6], [105, 'PH', 3], [106, 'CS', 4], [106, 'MA', 7]] };
const byId = (T, id) => T.rows.find(r => r[0] === id);
export const student = id => byId(STUDENTS, id), course = id => byId(COURSES, id), teacher = id => byId(TEACHERS, id);

// ---------- A3.1 the flat file: one wide table, the teacher's room copied into every enrolment ----------
// columns of the single flat file, one row per enrolment
export const FLAT = { cols: ['student', 'course', 'teacher', 'room'] };
FLAT.rows = ENROL.rows.map(([s, c]) => { const t = teacher(course(c)[2]); return [student(s)[1], c, t[1], t[2]]; });
FLAT.t = 'Ms Rao'; FLAT.newRoom = 'C07';
FLAT.copies = FLAT.rows.map((r, i) => r[2] === FLAT.t ? i : -1).filter(i => i >= 0);   // rows holding a copy of her room
FLAT.missed = FLAT.copies.slice(-2);                                                      // the copies the hurried edit missed
FLAT.edited = FLAT.copies.length - FLAT.missed.length;
// the edit sweeps the copies one by one but stops short; then the two rooms disagree; then it all resets
export const flatAt = u => ({ lit: gb(u, 0.04, 0.14, 0.88, 0.96), done: ss(0.18, 0.5, u) * FLAT.edited, clash: gb(u, 0.56, 0.62, 0.88, 0.96) });

// ---------- A3.1 tables, records, fields; the primary key ----------
// a record is lit, then a field, then the key column; then a new row with a duplicate key is refused
export const DUP = [103, "Gus", 11];
export function partsAt(u) {
  const { k, w } = stage(u, 4);
  return { k, w, row: k === 0 ? Math.min(5, Math.floor(w * 6)) : -1, on: gb(w, 0.03, 0.12, 0.88, 0.97) };
}

// ---------- A3.1 foreign keys and the composite key ----------
// one enrolment at a time: its student_id points to a student, its course_id to a course
export const keysAt = u => { const n = ENROL.rows.length, t = u * n, i = Math.min(n - 1, Math.floor(t)); return { i, w: t - i, on: gb(t - i, 0.05, 0.25, 0.8, 0.97) }; };

// ---------- A3.2 relationships and the ER diagram ----------
// the many-to-many line between Student and Course gives way to Enrolment, a link entity with two one-to-many lines
export const erdAt = u => ({ split: gb(u, 0.25, 0.45, 0.85, 0.97) });
export const REL = [["Guru", "Mata pelajaran", '1:M', "satu guru mengajar banyak mata pelajaran; setiap mata pelajaran punya satu guru"],
  ["Siswa", "Enrolment", '1:M', "satu siswa memiliki banyak pendaftaran"], ["Mata pelajaran", "Enrolment", '1:M', "satu mata pelajaran memiliki banyak pendaftaran"],
  ["Siswa", "Locker", '1:1', "setiap siswa punya satu loker, setiap loker satu siswa"]];
REL.mn = { students: STUDENTS.rows.length, courses: COURSES.rows.length, enrolments: ENROL.rows.length };

// ---------- A3.2 data types and constraints: one valid insert, three refused ----------
export const TYPES = [['student_id', 'INTEGER', "PRIMARY KEY"], ['course_id', 'CHAR(2)', "FOREIGN KEY → Courses"], ['grade', 'INTEGER', "CHECK (grade BETWEEN 1 AND 7)"]];
export const TRIES = [
  { row: [104, 'PH', 5], ok: true, why: "diterima" },
  { row: [105, 'PH', 9], ok: false, why: "CHECK gagal: 9 bukan 1–7", bad: 2 },
  { row: [107, 'BI', 6], ok: false, why: "tidak ada mata pelajaran BI: kunci asing gagal", bad: 1 },
  { row: [106, 'CS', 'A'], ok: false, why: "‘A’ bukan INTEGER", bad: 2 },
];
// checks a row the way the table's constraints do: '' when accepted, else the first rule it breaks
export function violates([s, c, g], existing = ENROL.rows) {
  if (!Number.isInteger(g)) return 'type';
  if (g < 1 || g > 7) return 'check';
  if (!course(c)) return 'fk';
  if (!student(s)) return 'fk';
  if (existing.some(r => r[0] === s && r[1] === c)) return 'pk';
  return '';
}
TRIES.forEach(t => { t.rule = violates(t.row); });
// each try: the row slides in from the right and either drops into the table or is pushed back out
export const typesAt = u => { const { k, w } = stage(u, TRIES.length); return { k, w, x: ss(0.05, 0.4, w) - (TRIES[k].ok ? 0 : ss(0.62, 0.9, w)), drop: TRIES[k].ok ? ss(0.45, 0.7, w) - ss(0.85, 0.98, w) : 0, flag: !TRIES[k].ok && w > 0.42 && w < 0.88 }; };

// ---------- A3.2 normalization: UNF → 1NF → 2NF → 3NF on the same data ----------
// unnormalized: one row per student, the courses a repeating group inside it
export const UNF = STUDENTS.rows.map(([s, n]) => ({ s, n, cs: ENROL.rows.filter(r => r[0] === s).map(r => r[1]) }));
// 1NF: every cell one value; one row per student per course; key (student_id, course_id)
export const NF1 = { cols: ['student_id', 'name', 'course_id', 'teacher_id', 'room', 'grade'] };
NF1.rows = ENROL.rows.map(([s, c, g]) => { const t = teacher(course(c)[2]); return [s, student(s)[1], c, t[0], t[2], g]; });
NF1.cells = NF1.rows.length * NF1.cols.length;
// 2NF: name depends on student_id alone, teacher and room on course_id alone (partial dependencies), so they move out
export const NF2 = {
  students: STUDENTS.rows.map(r => [r[0], r[1]]),
  courses: COURSES.rows.map(([c, , t]) => [c, t, teacher(t)[2]]),
  enrol: ENROL.rows.map(r => [...r]),
};
// 3NF: room depends on the teacher, not on the course (course_id → teacher → room is transitive), so teachers move out
export const NF3 = { courses: COURSES.rows.map(([c, , t]) => [c, t]), teachers: TEACHERS.rows.map(r => [r[0], r[2]]) };
// copies of Ms Rao's room at each stage: the update anomaly shrinks to one row
export const roomCopies = { nf1: NF1.rows.filter(r => r[3] === 'T1').length, nf2: NF2.courses.filter(r => r[1] === 'T1').length, nf3: NF3.teachers.filter(r => r[0] === 'T1').length };
export const nameCopies = { nf1: NF1.rows.filter(r => r[1] === 'Ana').length, nf2: NF2.students.filter(r => r[1] === 'Ana').length };
export const nf1At = u => ({ split: gb(u, 0.2, 0.5, 0.86, 0.97) });
export const nf2At = u => ({ split: gb(u, 0.2, 0.5, 0.86, 0.97) });
export const nf3At = u => ({ split: gb(u, 0.2, 0.5, 0.86, 0.97) });

// ---------- A3.3 SELECT … WHERE … ORDER BY: rows flowing through a query ----------
export const SELECT = ["SELECT student_id, grade", "FROM Enrolments", "WHERE course_id = 'CS'", "ORDER BY grade DESC;"];
export const selectRun = (rows, cid) => rows.filter(r => r[1] === cid).sort((a, b) => b[2] - a[2]).map(r => [r[0], r[2]]);
SELECT.out = selectRun(ENROL.rows, 'CS');
SELECT.pass = ENROL.rows.map(r => r[1] === 'CS');
// rows tested one by one (scan), the failing ones drop out, then the passing ones slide across into sorted order
export function selectAt(u) {
  const n = ENROL.rows.length, scan = ss(0.04, 0.5, u) * n;
  return { scan, line: scan < 0.05 ? 1 : scan < n ? 2 : u < 0.72 ? 3 : 0, move: ss(0.52, 0.72, u), show: gb(u, 0, 0.03, 0.93, 0.99) };
}

// ---------- A3.3 JOIN: matching keys ----------
export const JOIN = ["SELECT Students.name, Enrolments.grade", "FROM Students", "JOIN Enrolments", "  ON Students.student_id = Enrolments.student_id", "WHERE Enrolments.course_id = 'CS';"];
export const joinRun = (S, E, cid) => E.filter(e => e[1] === cid).map(e => [S.find(s => s[0] === e[0])[1], e[2]]);
JOIN.out = joinRun(STUDENTS.rows, ENROL.rows, 'CS');
JOIN.pairs = ENROL.rows.map((e, i) => ({ e: i, s: STUDENTS.rows.findIndex(s => s[0] === e[0]) })).filter(p => ENROL.rows[p.e][1] === 'CS');
// one match at a time: the enrolment's key reaches across to the student row with the same key, and the joined row forms
export const joinAt = u => { const n = JOIN.pairs.length, t = ss(0.03, 0.83, u) * n, i = Math.min(n - 1, Math.floor(t)); return { i, w: t - i, done: Math.min(n, Math.floor(t + 0.35)), show: gb(u, 0, 0.03, 0.93, 0.99) }; };

// ---------- A3.3 INSERT, UPDATE, DELETE on Students: the loop adds a row, changes it, deletes it ----------
export const NEW = [107, "Gus", 11];
export const DML = [`INSERT INTO Students VALUES (${NEW[0]}, '${NEW[1]}', ${NEW[2]});`, `UPDATE Students SET year = 12 WHERE student_id = ${NEW[0]};`, `DELETE FROM Students WHERE student_id = ${NEW[0]};`];
export const dmlAt = u => { const { k, w } = stage(u, 3); return { k, w, ins: k === 0 ? ss(0.15, 0.55, w) : k === 1 ? 1 : 1 - ss(0.2, 0.6, w), year: k === 0 ? NEW[2] : k === 1 && w < 0.4 ? NEW[2] : 12, flip: k === 1 ? gb(w, 0.25, 0.4, 0.6, 0.8) : 0 }; };
DML.rowsAfter = [STUDENTS.rows.length + 1, STUDENTS.rows.length + 1, STUDENTS.rows.length];

// ---------- A3.3 (HL) aggregates: COUNT, AVG, SUM, GROUP BY, HAVING ----------
export const AGG = ["SELECT course_id, COUNT(*), AVG(grade)", "FROM Enrolments", "GROUP BY course_id", "HAVING COUNT(*) >= 3;"];
AGG.min = 3;
AGG.groups = [...new Set(ENROL.rows.map(r => r[1]))].sort().map(c => { const g = ENROL.rows.filter(r => r[1] === c).map(r => r[2]);
  return { c, grades: g, count: g.length, sum: g.reduce((a, b) => a + b, 0), avg: g.reduce((a, b) => a + b, 0) / g.length, max: Math.max(...g), min: Math.min(...g) }; });
AGG.groups.forEach(g => { g.keep = g.count >= AGG.min; });
AGG.out = AGG.groups.filter(g => g.keep);
AGG.all = { count: ENROL.rows.length, sum: ENROL.rows.reduce((a, r) => a + r[2], 0) }; AGG.all.avg = AGG.all.sum / AGG.all.count;
// rows sort into piles by course, each pile collapses to one summary row, HAVING drops the small group
export const aggAt = u => ({ group: gb(u, 0.06, 0.3, 0.9, 0.98), fold: gb(u, 0.38, 0.55, 0.9, 0.98), drop: gb(u, 0.62, 0.74, 0.9, 0.98) });

// ---------- A3.3 (HL) a view: a saved query, re-run each time it is read ----------
export const VIEW = ["CREATE VIEW CSGrades AS", "SELECT Students.name, Enrolments.grade", "FROM Students JOIN Enrolments", "  ON Students.student_id = Enrolments.student_id", "WHERE Enrolments.course_id = 'CS';"];
VIEW.who = 106; VIEW.from = ENROL.rows.find(r => r[0] === VIEW.who && r[1] === 'CS')[2]; VIEW.to = VIEW.from + 1;
VIEW.upd = `UPDATE Enrolments SET grade = ${VIEW.to} WHERE student_id = ${VIEW.who} AND course_id = 'CS';`;
VIEW.updLines = [`UPDATE Enrolments SET grade = ${VIEW.to}`, `WHERE student_id = ${VIEW.who} AND course_id = 'CS';`];
VIEW.cols = 2; VIEW.hidden = ENROL.cols.length + STUDENTS.cols.length - VIEW.cols;
// the base grade changes (and later changes back); the view's cell follows a moment later, because it is the query
export const viewAt = u => { const a = ss(0.25, 0.32, u) - ss(0.75, 0.82, u), b = ss(0.4, 0.47, u) - ss(0.88, 0.95, u); return { base: a > 0.5 ? VIEW.to : VIEW.from, view: b > 0.5 ? VIEW.to : VIEW.from, pulse: gb(u, 0.33, 0.36, 0.4, 0.47) + gb(u, 0.83, 0.86, 0.88, 0.95) }; };

// ---------- A3.3 (HL) a transaction: a transfer between two accounts, rolled back after a crash, then committed ----------
export const BANK = { a: 500, b: 200, x: 150 };
BANK.total = BANK.a + BANK.b;
export const TXN = ["BEGIN TRANSACTION;", `UPDATE Accounts SET balance = balance - ${BANK.x} WHERE id = 'A';`, `UPDATE Accounts SET balance = balance + ${BANK.x} WHERE id = 'B';`, 'COMMIT;'];
// first half: debit A, then a crash before the credit: ROLLBACK puts A back. Second half: debit, credit, COMMIT.
export function acidAt(u) {
  const h = u < 0.5 ? 0 : 1, w = (u - h / 2) * 2, debit = ss(0.12, 0.3, w), credit = h ? ss(0.38, 0.56, w) : 0;
  const back = h ? 0 : ss(0.55, 0.72, w), reset = h ? ss(0.9, 0.98, w) : 0;
  const a = BANK.a - BANK.x * (debit - back) * (1 - reset), b = BANK.b + BANK.x * credit * (1 - reset);
  const line = w < 0.08 ? 0 : w < 0.32 ? 1 : h === 0 ? (w < 0.55 ? -2 : -3) : w < 0.58 ? 2 : w < 0.88 ? 3 : -1;
  return { h, w, a: Math.round(a), b: Math.round(b), line, crash: h === 0 && w > 0.34 && w < 0.72, ok: h === 1 && w > 0.62 && w < 0.9 };
}

// ---------- Python and Java: the same query from a program ----------
export const PY = ["import sqlite3", '', "con = sqlite3.connect('school.db')", "cur = con.execute(", "    'SELECT student_id, grade FROM Enrolments WHERE course_id = ? ORDER BY grade DESC',", "    ('CS',))", "for student_id, grade in cur:", '    print(student_id, grade)'];
