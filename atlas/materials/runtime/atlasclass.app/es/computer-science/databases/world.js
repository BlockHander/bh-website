// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Tables are rows of paper cells (cs.js tableRow), a base-grey header on top, the primary key underlined in it; a record
// moves as one group. Queries run on the figure with the running line of SQL lit red.
// Color code: red is what the page is about (the row being read or changed, a key reaching for its match, a value a
// query produces, a refused value); blue the second quantity (foreign keys, the stale copy, the second table's side).
// Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { rod, setRod, V } from '../kit.js';
import { part, box, shadeMat } from '../engine/parts.js';
import { codeLabels, tableRow, rowLabels } from '../cs.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { title: 0, flat: 30, parts: 60, keys: 90, erd: 120, types: 150, nf1: 180, nf2: 210, nf3: 240, select: 270, join: 300, dml: 330, agg: 360, view: 390, acid: 420 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const sum = a => a.reduce((x, y) => x + y, 0);
const lerp = (a, b, t) => a + (b - a) * t;
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block moved and sized every frame (a highlight over a row or column, a bar, a moving amount)
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x, y, z, w, h, d = 0.2) => { m.position.set(x, y, z); m.scale.set(w, h, d); };
// a table: a header row (base) over data rows (paper), left edge x0, header at y0, rows rh apart going down.
// pk: header indices underlined (primary key), fk: header indices in blue (foreign key)
// column widths fit their names (WID) unless w is given
const WID = { student_id: 1.35, course_id: 1.25, teacher_id: 1.35, grade: 0.8, name: 1.0, year: 0.7, title: 1.2, room: 0.8 };
function table(parent, cols, rows, { x0, y0, w, rh = 0.5, name, pk = [], fk = [], hot = {}, title = true }) {
  const widths = w ? (Array.isArray(w) ? w : cols.map(() => w)) : cols.map(c => WID[c] ?? 1.1), W = sum(widths), cx = x0 + W / 2;
  const head = tableRow(parent, widths, { pal: 'base', name: `${name}: nombres de columnas`, pos: [cx, y0, 0], rh, tone: 'lo' });
  const rs = rows.map((r, i) => tableRow(parent, widths, { name: `${name}: fila ${i + 1}`, names: cols, hot, pos: [cx, y0 - (i + 1) * rh, 0], rh }));
  const hd = cols.map((c, i) => pk.includes(i) ? `<u>${c}</u>` : fk.includes(i) ? `<span class="b">${c}</span>` : c);
  const labels = [...rowLabels(head, hd, "val hd"), ...rs.flatMap((g, i) => rowLabels(g, rows[i].map(String)))];
  if (title) labels.push(mark(name, () => head.visible ? V(x0, y0 + 0.5, 0) : null, 'board'));
  return { head, rows: rs, labels, W, cx, x0, widths, x: i => x0 + sum(widths.slice(0, i)) + widths[i] / 2, y: i => y0 - (i + 1) * rh, rh };
}
// an ER-diagram line with its end marks: 'one' (a bar across) or 'many' (a crow's foot) at each end
function link(parent, name, ends) {
  const main = rod(parent, { r: 0.03, pal: 'ink', name }), bits = [0, 1].map(() => [0, 1, 2].map(() => rod(parent, { r: 0.025, pal: 'ink', name })));
  return {
    set(A, B, on = true) {
      main.visible = on; if (on) setRod(main, A, B);
      [[B, A, 0], [A, B, 1]].forEach(([P, Q, e]) => {
        const kind = ends[e], d = V().subVectors(Q, P).normalize(), n = V(-d.y, d.x, 0), [r0, r1, r2] = bits[e];
        const at = Q.clone().addScaledVector(d, -0.45);
        if (!on) { r0.visible = r1.visible = r2.visible = false; return; }
        if (kind === 'many') { setRod(r0, at, Q.clone().addScaledVector(n, 0.24)); setRod(r1, at, Q); setRod(r2, at, Q.clone().addScaledVector(n, -0.24)); }
        else { setRod(r0, at.clone().addScaledVector(n, 0.22), at.clone().addScaledVector(n, -0.22)); r1.visible = r2.visible = false; }
      });
    },
  };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const S = M.STUDENTS, C = M.COURSES, T = M.TEACHERS, EN = M.ENROL;

  // ---------- opener: the whole database, one enrolment's keys reaching into the other tables ----------
  {
    const X = ST.title;
    const st = table(asm('tstudents', root, { title: "Estudiantes", sub: "una fila por estudiante" }), S.cols, S.rows, { x0: X - 6.9, y0: 2.4, name: "Estudiantes", pk: [0] });
    const en = table(asm('tenrol', root, { title: "Enrolments", sub: "una fila por estudiante y por curso" }), EN.cols, EN.rows, { x0: X - 2.6, y0: 2.4, name: "Enrolments", pk: [0, 1], fk: [0, 1] });
    const co = table(asm('tcourses', root, { title: "Courses", sub: "una fila por curso" }), C.cols, C.rows, { x0: X + 2.2, y0: 2.4, name: "Courses", pk: [0], fk: [2] });
    const te = table(asm('tteachers', root, { title: "Teachers", sub: "una fila por profesor" }), T.cols, T.rows, { x0: X + 2.2, y0: -0.6, name: "Teachers", pk: [0] });
    const lk = asm('tlinks', root, { title: "Claves que enlazan las tablas", sub: "cada clave foránea nombra una clave primaria" });
    const rs = [0, 1, 2].map(() => rod(lk, { r: 0.03, pal: 'red', name: "Clave foránea → clave primaria" }));
    const hs = [0, 1, 2, 3].map(() => block(lk, 'red', "La fila enlazada", { opacity: 0.18 }));
    let a = M.keysAt(0);
    const sentence = i => { const [s, c, g] = EN.rows[i], co1 = M.course(c), t = M.teacher(co1[2]); return `${M.student(s)[1]} · ${co1[1]} · ${t[1]}, salón ${t[2]} · calificación ${g}`; };
    labels.push(...st.labels, ...en.labels, ...co.labels, ...te.labels, live(() => a.on > 0.5 ? V(X - 0.4, -3.3, 0.2) : null, () => sentence(a.i), "vec red"));
    ups.push(s => {
      a = M.keysAt(M.U(s, 'title'));
      const [sid, cid] = EN.rows[a.i], si = S.rows.findIndex(r => r[0] === sid), ci = C.rows.findIndex(r => r[0] === cid), ti = T.rows.findIndex(r => r[0] === C.rows[ci][2]);
      const on = a.on > 0.5, z = 0.12;
      setRod(rs[0], V(en.x0, en.y(a.i), z), V(st.x0 + st.W, st.y(si), z));
      setRod(rs[1], V(en.x0 + en.W, en.y(a.i), z), V(co.x0, co.y(ci), z));
      setRod(rs[2], V(co.x(2), co.y(ci) - 0.2, z), V(te.x(0), te.y(ti) + 0.2, z));
      rs.forEach(r => { r.visible = r.visible && on; });
      [[en, a.i], [st, si], [co, ci], [te, ti]].forEach(([tb, i], j) => { hs[j].visible = on; place(hs[j], tb.cx, tb.y(i), 0.02, tb.W + 0.06, tb.rh + 0.04, 0.24); });
    });
  }

  // ---------- A3.1 the flat file: a room copied into six rows; a hurried edit misses two ----------
  {
    const X = ST.flat, F = M.FLAT;
    const ff = table(asm('flatfile', root, { title: "El archivo plano", sub: "una tabla ancha, cada dato copiado en cada fila que lo necesita" }), F.cols, F.rows.map(r => r.slice(0, 3).concat([''])), { x0: X - 6.2, y0: 2.3, w: [1.0, 0.85, 1.25, 0.9], name: "Un archivo plano" });
    const cg = asm('flatcopies', root, { title: "Las copias de un mismo dato", sub: `salón de ${F.t}, guardado ${F.copies.length} veces` });
    const hs = F.copies.map(i => block(cg, 'red', `Copia del salón de ${F.t}, fila ${i + 1}`, { opacity: 0.2 }));
    const rg = asm('flatrel', root, { title: "La forma relacional", sub: "el salón se guarda una sola vez, en Teachers" });
    const rt = table(rg, T.cols, T.rows.map(r => r.slice(0, 2).concat([''])), { x0: X + 1.6, y0: 2.3, w: [1.1, 1.0, 0.8], name: "Teachers" });
    const one = block(rg, 'red', "La única copia", { opacity: 0.2 });
    let a = M.flatAt(0);
    const idx = i => F.copies.indexOf(i), newAt = i => idx(i) >= 0 && idx(i) < a.done;
    labels.push(...ff.labels, ...rt.labels,
      ...F.rows.map((r, i) => live(() => V(ff.x(3), ff.y(i), 0.2), () => newAt(i) ? `<span class="r">${F.newRoom}</span>` : a.clash > 0.5 && F.missed.includes(i) ? `<span class="b">${r[3]}</span>` : r[3], 'val')),
      ...T.rows.map((r, i) => live(() => V(rt.x(2), rt.y(i), 0.2), () => i === 0 && a.done > 0.05 ? `<span class="r">${F.newRoom}</span>` : r[2], 'val')),
      live(() => a.clash > 0.5 ? V(ff.cx, ff.y(F.rows.length) - 0.3, 0.2) : null, () => `${F.t}: ¿salón ${F.newRoom} o ${F.rows[F.missed[0]][3]}?`, "vec red"),
      live(() => a.done > 0.05 ? V(rt.cx, rt.y(T.rows.length) - 0.4, 0.2) : null, () => "1 fila cambiada: no queda ninguna copia sin actualizar", "vec blue"));
    ups.push(s => {
      a = M.flatAt(M.U(s, 'flat'));
      hs.forEach((h, k) => { const i = F.copies[k], on = a.lit > 0.5 || (a.clash > 0.5 && F.missed.includes(i)); h.visible = on; place(h, ff.x(3), ff.y(i), 0.03, 0.92, 0.48, 0.24); });
      one.visible = a.lit > 0.5; place(one, rt.x(2), rt.y(0), 0.03, 0.82, 0.48, 0.24);
    });
  }

  // ---------- A3.1 a table: a record, a field, the primary key; a duplicate key refused ----------
  {
    const X = ST.parts;
    const tg = asm('ptable', root, { title: "La tabla Students", sub: `${S.rows.length} registros, ${S.cols.length} campos` });
    const tb = table(tg, S.cols, S.rows, { x0: X - 3.4, y0: 2.0, w: [1.6, 1.3, 1.0], rh: 0.56, name: "Estudiantes", pk: [0] });
    const hl = block(asm('precord', root, { title: "Lo que está iluminado", sub: "un registro, un campo, la clave" }), 'red', "Punto de luz", { opacity: 0.2 });
    const ng = asm('pnew', root, { title: "Una fila nueva", sub: `su clave ${M.DUP[0]} ya está ocupada` });
    const nr = tableRow(ng, tb.widths, { name: "Fila nueva", names: S.cols, hot: { 0: 'red' }, rh: 0.56 });
    let a = M.partsAt(0);
    const what = ["un registro (fila): un estudiante", "un campo (columna): todos los nombres", "la clave primaria: única, nunca vacía", `rechazada: ${M.DUP[0]} ya es una clave`];
    labels.push(...tb.labels, ...rowLabels(nr, M.DUP.map(String)),
      live(() => a.on > 0.5 ? V(tb.cx, tb.y(S.rows.length + 1) - 0.35, 0.2) : null, () => what[a.k], "vec red"));
    ups.push(s => {
      a = M.partsAt(M.U(s, 'parts'));
      hl.visible = a.on > 0.5 && a.k < 3;
      if (a.k === 0) place(hl, tb.cx, tb.y(a.row), 0.03, tb.W + 0.08, 0.6, 0.24);
      else if (a.k < 3) { const c = a.k === 1 ? 1 : 0, h = (S.rows.length + 1) * 0.56; place(hl, tb.x(c), 2.0 - (S.rows.length / 2) * 0.56, 0.03, tb.widths[c] + 0.06, h + 0.04, 0.24); }
      // the duplicate slides up to the table, its key clashes, it is pushed back
      const x = a.k === 3 ? M.ss(0.05, 0.35, a.w) - M.ss(0.65, 0.9, a.w) : 0;
      nr.visible = a.k === 3 && x > 0.01; nr.position.set(lerp(X + 6.5, tb.cx, x), tb.y(S.rows.length) - 0.1, 0.1);
    });
  }

  // ---------- A3.1 foreign keys and the composite key ----------
  {
    const X = ST.keys;
    const st = table(asm('kstudents', root, { title: "Estudiantes", sub: "clave primaria student_id" }), S.cols.slice(0, 2), S.rows.map(r => r.slice(0, 2)), { x0: X - 6.4, y0: 2.4, name: "Estudiantes", pk: [0] });
    const en = table(asm('kenrol', root, { title: "Enrolments", sub: "clave primaria compuesta (student_id, course_id)" }), EN.cols, EN.rows, { x0: X - 1.6, y0: 2.4, name: "Enrolments", pk: [0, 1], fk: [0, 1], hot: { 0: 'base', 1: 'base' } });
    const co = table(asm('kcourses', root, { title: "Courses", sub: "clave primaria course_id" }), C.cols.slice(0, 2), C.rows.map(r => r.slice(0, 2)), { x0: X + 3.0, y0: 2.4, name: "Courses", pk: [0] });
    const lk = asm('klinks', root, { title: "Las claves foráneas", sub: "cada una nombra una fila de otra tabla" });
    const rs = [rod(lk, { r: 0.035, pal: 'blue', name: "student_id → Students" }), rod(lk, { r: 0.035, pal: 'red', name: "course_id → Courses" })];
    const hs = [0, 1, 2].map(() => block(lk, 'red', "Fila coincidente", { opacity: 0.18 }));
    let a = M.keysAt(0);
    labels.push(...st.labels, ...en.labels, ...co.labels,
      live(() => a.on > 0.5 ? V(en.cx, en.y(EN.rows.length) - 0.45, 0.2) : null, () => `clave (${EN.rows[a.i][0]}, ${EN.rows[a.i][1]}): única como pareja`, "vec red"));
    ups.push(s => {
      a = M.keysAt(M.U(s, 'keys'));
      const [sid, cid] = EN.rows[a.i], si = S.rows.findIndex(r => r[0] === sid), ci = C.rows.findIndex(r => r[0] === cid), on = a.on > 0.5;
      setRod(rs[0], V(en.x0, en.y(a.i), 0.12), V(st.x0 + st.W, st.y(si), 0.12)); setRod(rs[1], V(en.x0 + en.W, en.y(a.i), 0.12), V(co.x0, co.y(ci), 0.12));
      rs.forEach(r => { r.visible = r.visible && on; });
      [[en, a.i], [st, si], [co, ci]].forEach(([tb, i], j) => { hs[j].visible = on; place(hs[j], tb.cx, tb.y(i), 0.02, tb.W + 0.06, 0.54, 0.24); });
    });
  }

  // ---------- A3.2 the ER diagram: a many-to-many line resolved by a link entity ----------
  {
    const X = ST.erd, ent = (k, title, sub, x, y) => { const g = asm(k, root, { title, sub }); const m = part(g, box(2.4, 1.0, 0.3, 0.06), { pal: 'paper', name: `Entidad: ${title}`, pos: [x, y, 0] }); m.userData.home = null; return m; };
    const P = { s: [X - 4.6, 1.6], c: [X + 4.6, 1.6], e: [X, 1.6], t: [X + 4.6, -2.0], l: [X - 4.6, -2.0] };
    ent('estudent', "Estudiante", "student_id, name, year", ...P.s); ent('ecourse', "Curso", "course_id, title, teacher_id", ...P.c);
    const em = ent('eenrol', "Enrolment", "student_id, course_id, grade", ...P.e);
    ent('eteacher', "Docente", "teacher_id, name, room", ...P.t); ent('elocker', "Locker", "locker_no, student_id", ...P.l);
    const lg = asm('elines', root, { title: "Relaciones", sub: "una barra para uno, una pata de gallo para muchos" });
    const mn = link(lg, "Student a Course: muchos a muchos", ['many', 'many']), se = link(lg, "Student a Enrolment: uno a muchos", ['one', 'many']),
      ec = link(lg, "Enrolment a Course: muchos a uno", ['many', 'one']), tc = link(lg, "Teacher a Course: uno a muchos", ['one', 'many']), sl = link(lg, "Student a Locker: uno a uno", ['one', 'one']);
    let a = M.erdAt(0);
    labels.push(mark("Estudiante", () => V(...P.s, 0.3), 'vec'), mark("Curso", () => V(...P.c, 0.3), 'vec'), mark("Docente", () => V(...P.t, 0.3), 'vec'), mark("Locker", () => V(...P.l, 0.3), 'vec'),
      live(() => em.scale.x > 0.5 ? V(...P.e, 0.3) : null, () => "Enrolment", "vec red"),
      live(() => a.split < 0.5 ? V(X, 2.15, 0.2) : null, () => "M : N", 'mark'), live(() => a.split > 0.5 ? V(X - 2.3, 2.1, 0.2) : null, () => "1 : M", 'mark'), live(() => a.split > 0.5 ? V(X + 2.3, 2.1, 0.2) : null, () => "M : 1", 'mark'),
      mark("1 : M", () => V(X + 5.15, -0.2, 0.2), 'mark'), mark('1 : 1', () => V(X - 4.1, -0.2, 0.2), 'mark'));
    ups.push(s => {
      a = M.erdAt(M.U(s, 'erd'));
      const f = M.smooth(a.split); em.scale.setScalar(Math.max(f, 1e-3)); em.visible = f > 0.02; em.position.set(X, 1.6 - (1 - f) * 0.0, 0);
      const z = 0.05;
      mn.set(V(P.s[0] + 1.2, P.s[1], z), V(P.c[0] - 1.2, P.c[1], z), f < 0.5);
      se.set(V(P.s[0] + 1.2, P.s[1], z), V(P.e[0] - 1.2, P.e[1], z), f >= 0.5); ec.set(V(P.e[0] + 1.2, P.e[1], z), V(P.c[0] - 1.2, P.c[1], z), f >= 0.5);
      tc.set(V(P.t[0], P.t[1] + 0.5, z), V(P.c[0], P.c[1] - 0.5, z)); sl.set(V(P.s[0], P.s[1] - 0.5, z), V(P.l[0], P.l[1] + 0.5, z));
    });
  }

  // ---------- A3.2 data types and constraints: four inserts, one accepted ----------
  {
    const X = ST.types, rows = EN.rows.slice(-4);
    const tg = asm('ttable', root, { title: "Enrolments, con su esquema", sub: "cada campo con un tipo de dato; restricciones sobre los valores" });
    const tb = table(tg, EN.cols, rows, { x0: X - 3.6, y0: 1.9, w: [1.6, 1.4, 1.5], rh: 0.56, name: "Enrolments", pk: [0, 1], fk: [1], title: false });
    labels.push(mark("Enrolments", () => V(X - 3.6, 1.9 + 1.05, 0), 'board'));
    const ty = tableRow(tg, tb.widths, { pal: 'base', name: "Tipos de datos", pos: [tb.cx, 1.9 + 0.56, 0], rh: 0.56, tone: 'lo' });
    const ng = asm('tnew', root, { title: "La fila que se inserta", sub: "verificada contra cada restricción" });
    const nr = tableRow(ng, tb.widths, { name: "Fila nueva", names: EN.cols, rh: 0.56 });
    const bad = block(ng, 'red', "El valor que infringe una regla", { opacity: 0.3 });
    let a = M.typesAt(0);
    const yIn = tb.y(rows.length) - 0.75, yRow = tb.y(rows.length);
    labels.push(...tb.labels, ...rowLabels(ty, M.TYPES.map(t => t[1]), "val hd"),
      ...[0, 1, 2].map(i => live(() => nr.visible ? V(nr.position.x + nr.cx[i], nr.position.y, 0.3) : null, () => { const v = M.TRIES[a.k].row[i]; return a.flag && M.TRIES[a.k].bad === i ? `<span class="r">${v}</span>` : `${v}`; }, 'val')),
      live(() => a.flag ? V(tb.cx, yIn - 0.75, 0.2) : null, () => M.TRIES[a.k].why, "vec red"),
      live(() => M.TRIES[a.k].ok && a.drop > 0.5 ? V(tb.cx, yIn - 0.75, 0.2) : null, () => "aceptado: se cumplen todas las reglas", "vec blue"));
    ups.push(s => {
      a = M.typesAt(M.U(s, 'types'));
      const t = M.TRIES[a.k], x = lerp(X + 7.5, tb.cx, a.x), y = lerp(yIn, yRow, a.drop), sh = t.ok ? 1 - M.ss(0.88, 0.98, a.w) : 1;
      nr.visible = a.x > 0.02 && sh > 0.02; nr.position.set(x, y, 0.05); nr.scale.set(1, sh, 1);
      bad.visible = a.flag; if (a.flag) place(bad, x + nr.cx[t.bad], y, 0.08, tb.widths[t.bad] - 0.02, 0.5, 0.24);
    });
  }

  // ---------- A3.2 normalization: 1NF unfolds a repeating group into one row per course ----------
  {
    const X = ST.nf1, N1 = M.NF1, w = [1.4, 1.1, 1.6], rh = 0.5, x0 = X - 2.05, y0 = 2.6;
    const g = asm('unf', root, { title: "Hacia la primera forma normal", sub: "un valor por celda, sin grupos repetidos" });
    const head = tableRow(g, w, { pal: 'base', name: "Nombres de columnas", pos: [x0 + sum(w) / 2, y0, 0], rh, tone: 'lo' });
    const firstOf = N1.rows.map((r, i) => N1.rows.findIndex(q => q[0] === r[0]) === i);
    const uRow = i => M.UNF.findIndex(u => u.s === N1.rows[i][0]);
    const rs = N1.rows.map((r, i) => tableRow(g, w, { name: `Fila ${i + 1}`, names: ['student_id', 'name', 'course_id'], hot: { 2: 'base' }, rh }));
    let a = M.nf1At(0);
    const yOf = i => lerp(y0 - (uRow(i) + 1) * rh, y0 - (i + 1) * rh, M.smooth(a.split));
    labels.push(...rowLabels(head, ["<u>student_id</u>", 'name', '']), live(() => V(x0 + w[0] + w[1] + w[2] / 2, y0, 0.15), () => a.split > 0.5 ? "<u>course_id</u>" : 'courses', "val hd"),
      mark("Estudiantes y sus cursos", () => V(x0, y0 + 0.5, 0), 'board'),
      ...rs.flatMap((r, i) => rowLabels(r, [N1.rows[i][0], N1.rows[i][1], () => a.split > 0.4 ? N1.rows[i][2] : M.UNF[uRow(i)].cs.join(', ')])),
      live(() => V(X + 4.3, 0.6, 0.2), () => a.split > 0.5 ? `${N1.rows.length} filas: 1FN` : `${M.UNF.length} filas: no está en 1FN`, "vec red"),
      live(() => V(X + 4.3, -0.1, 0.2), () => a.split > 0.5 ? "clave (student_id, course_id)" : "una lista en una celda", 'mark'));
    ups.push(s => {
      a = M.nf1At(M.U(s, 'nf1'));
      rs.forEach((r, i) => { r.position.set(x0 + sum(w) / 2, yOf(i), firstOf[i] ? 0 : -0.04); r.visible = firstOf[i] || a.split > 0.04; });
    });
  }

  // ---------- A3.2 2NF and 3NF: cells flow out of a wide table into narrow ones; duplicates merge ----------
  // spec: { from: [table, row, col][], to: tables } — each source cell flows to one or more target cells (row −1: header)
  function flow(key, title, sub, X, src, dst, map, stateOf, cw = 1.05, rh = 0.5) {
    const g = asm(key, root, { title, sub });
    const pos = (t, r, c) => V(t.x0 + c * cw + cw / 2, t.y0 - (r + 1) * rh, 0);
    const seen = new Set(), cells = [];
    map.forEach(([r, c, text, targets]) => targets.forEach(([tk, tr, tc], j) => {
      const id = `${tk}:${tr}:${tc}`, dup = seen.has(id); seen.add(id);
      const m = part(g, box(cw - 0.05, rh - 0.05, 0.14, 0.03), { pal: r < 0 ? 'base' : 'paper', tone: r < 0 ? 'lo' : 'mid', name: r < 0 ? `Columna ${text}` : `Valor ${text}` });
      m.userData.home = null;
      cells.push({ m, a: pos(src, r, c), b: pos(dst[tk], tr, tc), text: r < 0 ? text : String(text), head: r < 0, dup, z: dup ? -0.03 * (j + 1) : 0 });
    }));
    let f = 0;
    const at = c => c.a.clone().lerp(c.b, f).add(V(0, 0, c.z + Math.sin(Math.PI * f) * 0.4));
    labels.push(...cells.map(c => live(() => c.dup && f > 0.9 ? null : at(c).add(V(0, 0, 0.15)), () => c.text, c.head ? "val hd" : 'val')),
      ...Object.values(dst).map(t => live(() => f > 0.85 ? V(t.x0, t.y0 + 0.5, 0) : null, () => t.name, 'board')),
      live(() => f < 0.15 ? V(src.x0, src.y0 + 0.5, 0) : null, () => src.name, 'board'));
    ups.push(s => { f = M.smooth(stateOf(s).split); cells.forEach(c => c.m.position.copy(at(c))); });
  }
  {
    const X = ST.nf2, N1 = M.NF1, cw = 1.25;
    const src = { x0: X - 3.75, y0: 2.6, name: "Enrolments en 1FN" };
    const dst = { s: { x0: X - 5.6, y0: 2.6, name: "Estudiantes" }, e: { x0: X - 2.5, y0: 2.6, name: "Enrolments" }, c: { x0: X + 1.85, y0: 2.6, name: "Courses" } };
    const si = id => M.NF2.students.findIndex(r => r[0] === id), ci = id => M.NF2.courses.findIndex(r => r[0] === id);
    const H = N1.cols, map = [
      [-1, 0, "<u>student_id</u>", [['s', -1, 0], ['e', -1, 0]]], [-1, 1, 'name', [['s', -1, 1]]], [-1, 2, "<u>course_id</u>", [['e', -1, 1], ['c', -1, 0]]],
      [-1, 3, H[3], [['c', -1, 1]]], [-1, 4, H[4], [['c', -1, 2]]], [-1, 5, H[5], [['e', -1, 2]]],
      ...N1.rows.flatMap((r, i) => [[i, 0, r[0], [['s', si(r[0]), 0], ['e', i, 0]]], [i, 1, r[1], [['s', si(r[0]), 1]]], [i, 2, r[2], [['e', i, 1], ['c', ci(r[2]), 0]]],
        [i, 3, r[3], [['c', ci(r[2]), 1]]], [i, 4, r[4], [['c', ci(r[2]), 2]]], [i, 5, r[5], [['e', i, 2]]]])];
    flow('nf2', "Hacia la segunda forma normal", "ningún campo depende de solo una parte de la clave", X, src, dst, map, s => M.nf2At(M.U(s, 'nf2')), cw);
  }
  {
    const X = ST.nf3, cw = 1.3, rows = M.NF2.courses;
    const src = { x0: X - 1.95, y0: 1.6, name: "Courses en 2FN" };
    const dst = { c: { x0: X - 3.0, y0: 1.6, name: "Courses" }, t: { x0: X + 0.4, y0: 1.6, name: "Teachers" } };
    const ti = id => M.NF3.teachers.findIndex(r => r[0] === id);
    const map = [[-1, 0, "<u>course_id</u>", [['c', -1, 0]]], [-1, 1, 'teacher_id', [['c', -1, 1], ['t', -1, 0]]], [-1, 2, 'room', [['t', -1, 1]]],
      ...rows.flatMap((r, i) => [[i, 0, r[0], [['c', i, 0]]], [i, 1, r[1], [['c', i, 1], ['t', ti(r[1]), 0]]], [i, 2, r[2], [['t', ti(r[1]), 1]]]])];
    flow('nf3', "Hacia la tercera forma normal", "ningún campo depende de otro campo no clave", X, src, dst, map, s => M.nf3At(M.U(s, 'nf3')), cw);
    labels.push(mark("course_id → teacher_id → room", () => V(X, -0.8, 0.2)));
  }

  // ---------- A3.3 SELECT … WHERE … ORDER BY: each row tested, the matches sorted into the result ----------
  {
    const X = ST.select, rh = 0.48;
    const tg = asm('sscan', root, { title: "Enrolments, recorrida", sub: "cada fila se evalúa con WHERE" });
    const tb = table(tg, EN.cols, EN.rows, { x0: X - 6.0, y0: 1.5, rh, name: "Enrolments", pk: [0, 1] });
    const cur = block(tg, 'red', "La fila que se evalúa", { opacity: 0.2 });
    const rg = asm('sresult', root, { title: "El resultado", sub: `${M.SELECT.out.length} filas, de mayor a menor calificación` });
    const rhd = tableRow(rg, [1.35, 0.8], { pal: 'base', name: "Columnas del resultado", pos: [X + 2.6, 1.5, 0], rh, tone: 'lo' });
    const order = M.SELECT.out.map(([sid, g]) => EN.rows.findIndex(r => r[0] === sid && r[2] === g && r[1] === 'CS'));
    const outs = order.map((i, k) => tableRow(rg, [1.35, 0.8], { name: `Fila de resultado ${k + 1}`, rh, hot: { 1: 'base' } }));
    let a = M.selectAt(0);
    labels.push(...codeLabels(M.SELECT, [X - 6.0, 3.9, 0.05], { lh: 0.4, now: () => a.line }), ...tb.labels, ...rowLabels(rhd, ['student_id', 'grade'], "val hd"),
      ...outs.flatMap((r, k) => rowLabels(r, M.SELECT.out[k], () => 'r')),
      live(() => a.scan > 0.02 && a.scan < EN.rows.length ? V(tb.x0 + tb.W + 1.0, tb.y(Math.floor(a.scan)), 0.2) : null, () => { const r = EN.rows[Math.floor(a.scan)]; return `'${r[1]}' = 'CS': ${r[1] === 'CS' ? 'true' : 'false'}`; }, 'mark'));
    ups.push(s => {
      a = M.selectAt(M.U(s, 'select'));
      const i = Math.floor(a.scan); cur.visible = a.scan > 0.02 && a.scan < EN.rows.length; place(cur, tb.cx, tb.y(Math.min(i, EN.rows.length - 1)), 0.03, tb.W + 0.08, rh, 0.24);
      const back = 1 - M.ss(0.86, 0.95, M.U(s, 'select'));
      tb.rows.forEach((r, j) => { const out = !M.SELECT.pass[j] && a.scan > j + 0.6 ? back : 0; r.scale.set(1, 1 - 0.85 * out, 1); r.position.z = -0.3 * out; });
      outs.forEach((r, k) => { const j = order[k], f = M.smooth(a.move * 1.3 - k * 0.1); r.visible = a.move > 0.01 && a.show > 0.5;
        r.position.set(lerp(tb.x0 + 0.6 + 0.6, X + 2.6, f), lerp(tb.y(j), 1.5 - (k + 1) * rh, f), 0.1 + Math.sin(Math.PI * f) * 0.4); });
    });
  }

  // ---------- A3.3 JOIN: each CS enrolment reaches for the student with the same key ----------
  {
    const X = ST.join, rh = 0.48;
    const st = table(asm('jstudents', root, { title: "Estudiantes", sub: "coincidencia por student_id" }), S.cols.slice(0, 2), S.rows.map(r => r.slice(0, 2)), { x0: X - 6.6, y0: 1.5, rh, name: "Estudiantes", pk: [0] });
    const en = table(asm('jenrol', root, { title: "Enrolments", sub: "se unen las filas de CS" }), EN.cols, EN.rows, { x0: X - 3.3, y0: 1.5, rh, name: "Enrolments", pk: [0, 1], fk: [0] });
    const jg = asm('jresult', root, { title: "El resultado de la unión", sub: "columnas de ambas tablas" });
    const rhd = tableRow(jg, [1.2, 0.8], { pal: 'base', name: "Columnas del resultado", pos: [X + 2.9, 1.5, 0], rh, tone: 'lo' });
    const outs = M.JOIN.out.map((r, k) => tableRow(jg, [1.2, 0.8], { name: `Fila unida ${k + 1}`, rh, pos: [X + 2.9, 1.5 - (k + 1) * rh, 0] }));
    const rd = rod(jg, { r: 0.035, pal: 'red', name: "student_id = student_id" }), hs = [0, 1].map(() => block(jg, 'red', "Fila coincidente", { opacity: 0.18 }));
    let a = M.joinAt(0);
    labels.push(...codeLabels(M.JOIN, [X - 6.4, 4.2, 0.05], { lh: 0.38, now: () => a.show > 0.5 ? 3 : -1 }), ...st.labels, ...en.labels, ...rowLabels(rhd, ['name', 'grade'], "val hd"),
      ...outs.flatMap((r, k) => rowLabels(r, M.JOIN.out[k], () => 'r')), mark("el resultado", () => V(X + 2.9 - 0.9, 2.0, 0), 'board'));
    ups.push(s => {
      a = M.joinAt(M.U(s, 'join'));
      const p = M.JOIN.pairs[a.i], on = a.show > 0.5 && a.w < 0.85;
      setRod(rd, V(en.x0, en.y(p.e), 0.15), V(st.x0 + st.W, st.y(p.s), 0.15)); rd.visible = rd.visible && on;
      [[en, p.e], [st, p.s]].forEach(([tb, i], j) => { hs[j].visible = on; place(hs[j], tb.cx, tb.y(i), 0.02, tb.W + 0.06, rh, 0.24); });
      outs.forEach((r, k) => { const g = k < a.done ? 1 : k === a.i ? M.ss(0.4, 0.75, a.w) : 0; r.visible = g > 0.02 && a.show > 0.5; r.scale.set(1, Math.max(g, 1e-3), 1); });
    });
  }

  // ---------- A3.3 INSERT, UPDATE, DELETE ----------
  {
    const X = ST.dml, rh = 0.5;
    const tb = table(asm('dtable', root, { title: "Estudiantes", sub: "modificada por tres instrucciones" }), S.cols, S.rows, { x0: X - 2.4, y0: 1.6, w: [1.5, 1.2, 0.9], rh, name: "Estudiantes", pk: [0] });
    const ng = asm('dnew', root, { title: "La fila nueva", sub: `estudiante ${M.NEW[0]}` });
    const nr = tableRow(ng, tb.widths, { name: "Fila insertada", names: S.cols, pal: 'red', rh });
    const yc = block(ng, 'blue', "El campo modificado", { opacity: 0.3 });
    let a = M.dmlAt(0);
    labels.push(...codeLabels(M.DML, [X - 6.6, 3.6, 0.05], { lh: 0.45, now: () => a.k }), ...tb.labels,
      ...rowLabels(nr, [M.NEW[0], M.NEW[1], () => `${a.year}`]),
      live(() => V(tb.cx, tb.y(S.rows.length + 1) - 0.25, 0.2), () => ["INSERT: una fila nueva", "UPDATE: un campo modificado", "DELETE: la fila eliminada"][a.k], "vec red"));
    ups.push(s => {
      a = M.dmlAt(M.U(s, 'dml'));
      const f = M.smooth(a.ins), x = a.k === 0 ? lerp(X + 6.5, tb.cx, f) : tb.cx;
      nr.visible = f > 0.02; nr.position.set(x, tb.y(S.rows.length), 0.05); nr.scale.set(1, a.k === 2 ? Math.max(f, 1e-3) : 1, 1);
      yc.visible = a.flip > 0.05; place(yc, x + nr.cx[2], tb.y(S.rows.length), 0.1, tb.widths[2] - 0.02, 0.46, 0.2);
    });
  }

  // ---------- A3.3 (HL) GROUP BY, the aggregates, HAVING ----------
  {
    const X = ST.agg, rh = 0.46, G = M.AGG.groups;
    const tb = table(asm('atable', root, { title: "Enrolments", sub: `${EN.rows.length} filas` }), EN.cols, EN.rows, { x0: X - 6.2, y0: 1.6, rh, name: "Enrolments" });
    const gg = asm('agroups', root, { title: "Los grupos", sub: "una fila de resumen por cada course_id" });
    const gy0 = [1.6, 1.6 - (G[0].count + 1.2) * rh, 1.6 - (G[0].count + G[1].count + 2.4) * rh];
    const gi = c => G.findIndex(g => g.c === c), slot = EN.rows.map((r, i) => EN.rows.slice(0, i).filter(q => q[1] === r[1]).length);
    const movers = EN.rows.map((r, i) => tableRow(gg, [1.35, 1.25, 0.8], { name: `Fila del grupo ${r[1]}`, rh, hot: { 1: 'base' } }));
    const sums = G.map((g, k) => tableRow(gg, [1.25, 1.15, 1.35], { name: `Resumen de ${g.c}`, pal: g.keep ? 'paper' : 'paper', hot: { 2: 'base' }, rh: 0.54 }));
    const shd = tableRow(gg, [1.25, 1.15, 1.35], { pal: 'base', name: "Columnas de resumen", rh: 0.5, tone: 'lo', pos: [X + 3.4, 2.15, 0] });
    let a = M.aggAt(0);
    labels.push(...codeLabels(M.AGG, [X - 6.2, 4.0, 0.05], { lh: 0.4, now: () => a.drop > 0.5 ? 3 : a.fold > 0.5 ? 0 : a.group > 0.5 ? 2 : -1 }), ...tb.labels,
      ...movers.flatMap((r, i) => rowLabels(r, EN.rows[i].map(String))),
      ...sums.flatMap((r, k) => rowLabels(r, [G[k].c, `${G[k].count}`, G[k].avg.toFixed(2)], j => j === 2 ? 'r' : '')),
      ...rowLabels(shd, ['course_id', 'COUNT(*)', 'AVG(grade)'], "val hd"),
      live(() => a.drop > 0.3 ? V(X + 3.4, gy0[2] - 0.75, 0.2) : null, () => `${G[2].count} &lt; ${M.AGG.min}: descartado`, 'mark'));
    ups.push(s => {
      a = M.aggAt(M.U(s, 'agg'));
      const f = M.smooth(a.group), fo = M.smooth(a.fold);
      shd.visible = a.fold > 0.5;
      movers.forEach((r, i) => { const k = gi(EN.rows[i][1]), tx = X + 3.4, ty = gy0[k] - slot[i] * rh;
        r.visible = f > 0.01 && fo < 0.98; r.position.set(lerp(tb.cx, tx, f), lerp(lerp(tb.y(i), ty, f), gy0[k], fo), 0.15 + Math.sin(Math.PI * f) * 0.5); r.scale.set(1, 1 - fo * 0.9, 1); });
      sums.forEach((r, k) => { const d = G[k].keep ? 0 : M.smooth(a.drop); r.visible = fo > 0.5 && d < 0.98; r.position.set(X + 3.4, gy0[k] - d * 0.6, 0.2 - d * 0.6); r.scale.set(1, 1 - d, 1); });
    });
  }

  // ---------- (HL) a view: the base table changes; the view, a saved query, shows it ----------
  {
    const X = ST.view, rh = 0.48, V0 = M.VIEW;
    const tb = table(asm('vbase', root, { title: "La tabla base Enrolments", sub: "donde se almacenan los datos" }), EN.cols, EN.rows, { x0: X - 6.3, y0: 1.8, rh, name: "Enrolments (almacenada)" });
    const vg = asm('vview', root, { title: "La vista CSGrades", sub: "una consulta guardada: no tiene filas propias" });
    part(vg, box(2.6, (M.JOIN.out.length + 1) * rh + 0.7, 0.06, 0.05), { pal: 'dark', tone: 'lo', name: "Marco de la vista", pos: [X + 2.7, 1.8 - M.JOIN.out.length * rh / 2 + 0.1, -0.12] });
    const vh = tableRow(vg, [1.2, 0.9], { pal: 'base', name: "Columnas de la vista", pos: [X + 2.7, 1.8, 0], rh, tone: 'lo' });
    const vr = M.JOIN.out.map((r, k) => tableRow(vg, [1.2, 0.9], { name: `Fila de la vista ${k + 1}`, rh, pos: [X + 2.7, 1.8 - (k + 1) * rh, 0] }));
    const ar = rod(vg, { r: 0.035, pal: 'red', name: "La vista vuelve a ejecutar su consulta" });
    const wi = EN.rows.findIndex(r => r[0] === V0.who && r[1] === 'CS'), vk = M.JOIN.out.findIndex(r => r[0] === M.student(V0.who)[1]);
    let a = M.viewAt(0);
    labels.push(...tb.labels.filter((_, j) => j !== 3 + wi * 3 + 2), live(() => V(tb.x(2), tb.y(wi), 0.2), () => a.base !== V0.from ? `<span class="r">${a.base}</span>` : `${a.base}`, 'val'),
      ...rowLabels(vh, ['name', 'grade'], "val hd"), mark("la vista CSGrades", () => V(X + 1.45, 2.85, 0), 'board'),
      ...vr.flatMap((r, k) => rowLabels(r, [M.JOIN.out[k][0], k === vk ? () => (a.view !== V0.from ? `<span class="r">${a.view}</span>` : `${a.view}`) : M.JOIN.out[k][1]])),
      ...codeLabels(V0.updLines, [X - 6.3, 3.5, 0.05], { now: () => a.base !== V0.from ? 0 : -1 }),
      live(() => V(X + 2.7, 1.8 - (M.JOIN.out.length + 1) * rh - 0.4, 0.2), () => "lee la tabla base cada vez", 'mark'));
    ups.push(s => {
      a = M.viewAt(M.U(s, 'view'));
      setRod(ar, V(tb.x0 + tb.W + 0.1, tb.y(wi), 0.2), V(X + 2.7 - 1.15, 1.8 - (vk + 1) * rh, 0.2)); ar.visible = ar.visible && a.pulse > 0.3;
    });
  }

  // ---------- (HL) a transaction: rolled back after a crash, then committed ----------
  {
    const X = ST.acid, B = M.BANK, k = 0.006, y = [1.0, -0.2];
    const tg = asm('aacct', root, { title: "Cuentas", sub: `total siempre ${B.total}` });
    const hd = tableRow(tg, [0.7, 1.2], { pal: 'base', name: "Columnas", pos: [X - 0.6, 1.6 + 0.0, 0], rh: 0.5, tone: 'lo' });
    const rs = y.map((yy, i) => tableRow(tg, [0.7, 1.2], { name: `Cuenta ${'AB'[i]}`, rh: 0.6, pos: [X - 0.6, yy, 0] }));
    const bars = y.map((yy, i) => block(tg, 'blue', `Saldo de ${'AB'[i]}`));
    const cg = asm('achunk', root, { title: "La cantidad en tránsito", sub: `${B.x}, dentro de la transacción` });
    const ch = block(cg, 'red', `${B.x} en movimiento`);
    hd.position.y = 1.0 + 0.55; rs.forEach((r, i) => r.position.set(X - 0.6, y[i], 0));
    let a = M.acidAt(0);
    labels.push(...codeLabels(M.TXN, [X - 6.6, 3.6, 0.05], { lh: 0.42, now: () => a.line }), ...rowLabels(hd, ['id', 'balance'], "val hd"),
      ...rs.flatMap((r, i) => rowLabels(r, ['AB'[i], () => `${i ? a.b : a.a}`])),
      live(() => a.crash ? V(X - 3.6, 1.6, 0.2) : null, () => a.line === -3 ? "ROLLBACK: A se restituye" : "falla antes del abono", "vec red"),
      live(() => a.ok ? V(X - 3.6, 1.6, 0.2) : null, () => "COMMIT: se conservan ambos cambios", "vec blue"),
      live(() => V(X + 2.0, -1.2, 0.2), () => `A + B = ${a.a + a.b}${a.a + a.b !== B.total ? ", visto solo por dentro" : ''}`, 'mark'));
    ups.push(s => {
      a = M.acidAt(M.U(s, 'acid'));
      const bx = X + 0.4;
      [a.a, a.b].forEach((v, i) => place(bars[i], bx + v * k / 2, y[i], 0, v * k, 0.42, 0.3));
      // the 150 leaves A's bar at the debit and rides to B's (or back to A on the rollback)
      const w = a.w, h = a.h, out = M.ss(0.12, 0.3, w), to = h ? M.ss(0.38, 0.56, w) : 0, back = h ? 0 : M.ss(0.55, 0.72, w);
      ch.visible = out > 0.02 && (h ? to < 0.98 : back < 0.98);
      const xa = bx + (B.a - B.x / 2) * k, xb = bx + (B.b + B.x / 2) * k, lift = out * (1 - back) * (1 - M.smooth(Math.max(0, to * 1.4 - 0.4)));
      place(ch, lerp(xa, xb, to), lerp(y[0], y[1], to), 0.2 + 0.7 * lift, B.x * k, 0.42, 0.3);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
