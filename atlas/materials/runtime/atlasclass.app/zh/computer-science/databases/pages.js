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
    kicker: "第 10 章 · IB Computer Science", title: "数据库", sub: "表、键、规范化与 SQL",
    body: `
      <p class="lede">数据库把每个事实只保存一次，放在它应在的表中，并用键把各表连接起来，这样程序就能提出精确的问题并得到一个一致的答案。</p>
      <p>图是一个小型学校数据库，整章都用它:<b>Students</b>、<b>Courses</b>、<b>Teachers</b>,以及 <b>Enrolments</b>,后者记录哪名学生修哪门课程以及成绩(1–7)。每次一条选课记录，它的键伸向其他几张表，四行简短的数据拼出一整句信息。</p>
      <p>本章面向 IB Computer Science 主题 A3:数据库基础(A3.1)、数据库设计(A3.2)和用 SQL 进行数据库编程(A3.3)。最后三页，即聚合函数、视图和事务，仅限 HL。这里所有的数据集都是假设的。</p>`,
    cam: { target: [ST.title - 0.45, 0.4, 0], az: -8, el: 6, dist: 37 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "一个学校数据库",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "为什么要用数据库？", sub: "数据、信息，以及每个事实的唯一一份副本",
    body: `
      <p class="lede"><b>数据</b>是原始的值(B12、6、Ms Rao);<b>信息</b>是在上下文中被赋予意义的数据(“Ms Rao 在 B12 房间教课”)。<b>数据库</b>是有组织的、持久的相关数据集合，由<b>数据库管理系统</b>(DBMS)管理，它负责存储数据、回答查询、执行规则，并控制谁可以读取或修改什么。</p>
      <p>图的左边是一个<b>平面文件</b>:一张宽表，每条选课记录一行。Ms Rao 的房间被复制到她所教课程的每一行中，共 ${F.copies.length} 次。这种重复就是<b>数据冗余</b>。当她搬到 ${F.newRoom} 时，一次仓促的编辑改了 ${F.edited} 份副本，漏掉了 ${F.missed.length} 份：现在文件说了两种不同的话，这就是<b>数据一致性</b>的丧失(一种<i>更新异常</i>)。</p>
      <p><b>关系型数据库</b>把每个事实只存一次。她的房间只存在 Teachers 的一行里；修改它只需一次更新，每个需要它的查询都会看到新的值。</p>
      <p>好处：冗余更少，一致性和完整性由 DBMS 强制保证，多用户同时使用，通过访问权限保证安全，并且有查询语言。代价：设计的工作量、需要运行和维护的 DBMS,以及需要用连接把拆开的东西重新组合起来。</p>`,
    cam: { target: [ST.flat - 0.7, 0.4, 0], az: -8, el: 6, dist: 34 }, lit: 'flatcopies', look: {}, scene: 'flat',
    fig: "一个事实，六份副本",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "表、记录与字段", sub: "以及主键",
    body: `
      <p class="lede">关系型数据库是一组<b>表</b>(关系)。每条<b>记录</b>(行、元组)是一个事物，比如一名学生；每个<b>字段</b>(列、属性)是每条记录的一个属性，比如每名学生的姓名。</p>
      ${tbl(S.cols, S.rows, [0])}
      <p><b>主键</b>(带下划线)是其值能唯一确定一条记录的字段或字段集合。它必须<b>唯一</b>,并且<b>永不为空</b>(null)。姓名不适合做键，因为两名学生可能同名；而生成的 <code>student_id</code> 是个好键。</p>
      <p>图先点亮一条记录，再点亮一个字段，然后点亮键。最后，一个 <code>student_id</code> 为 ${M.DUP[0]} 的新行到来：这个键已经属于 ${M.student(M.DUP[0])[1]},所以 DBMS 拒绝这次插入。这就是<b>实体完整性</b>。</p>
      <p><b>候选键</b>是任何可以充当主键的字段集合;<b>辅助键</b>是用来搜索或排序的字段，不必唯一(如 <code>name</code>)。</p>`,
    cam: { target: [ST.parts - 1.0, 0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'precord', look: {}, scene: 'parts',
    fig: "记录、字段、键",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "外键与复合键", sub: "表如何相互指向",
    body: `
      <p class="lede"><b>外键</b>是一张表中的字段，其值必须与另一张表的主键匹配。关系型数据库就是这样在不复制数据的情况下连接各行的。</p>
      <p>在 Enrolments 中,<code>student_id</code> 是指向 Students 的外键,<code>course_id</code> 是指向 Courses 的外键。图依次走过 ${EN.rows.length} 条选课记录：每条记录的键伸向它所指的那一名学生和那一门课程。</p>
      <p>这两个字段在 Enrolments 中都不唯一：学生 101 出现了两次,CS 出现了 ${EN.rows.filter(r => r[1] === 'CS').length} 次。但<i>这一对</i>(<code>student_id</code>、<code>course_id</code>)是唯一的，所以它就是主键。由两个或更多字段组成的键称为<b>复合键</b>(也叫组合键或连接键)。</p>
      <p><b>参照完整性</b>:每个外键的值都必须作为主键存在于它所指向的表中。DBMS 会拒绝对一门不存在的课程的选课记录，也会拒绝(或级联)删除仍被选课记录引用的课程。</p>`,
    cam: { target: [ST.keys - 0.5, 0.5, 0], az: -8, el: 6, dist: 35 }, lit: 'klinks', look: {}, scene: 'keys',
    fig: "起指向作用的键",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "关系与 ER 图", sub: "一对一、一对多、多对多",
    body: `
      <p class="lede"><b>实体–联系图</b>(ERD)把每个实体(数据库存储的一类事物，会成为一张表)画成一个方框，把每个联系画成一条线，线的两端表示数量：一道短杠表示<b>一</b>,鸦脚符号表示<b>多</b>。</p>
      <table class="data"><tr><th>联系</th><th>类型</th><th>含义</th></tr>${M.REL.map(([a, b, t, m]) => `<tr><td>${a} – ${b}</td><td>${t}</td><td>${m}</td></tr>`).join('')}</table>
      <p>学生与课程是<b>多对多</b>(M:N):一个学生修多门课程，一门课程有多名学生。关系表无法直接表示这种联系，因为每个字段在一行中只能带一个外键值。所以图中用一个<b>连接实体</b>(关联表)Enrolment 取代 M:N 这条线，它与两侧各用一条一对多的线相连。它的键是两个外键组成的一对，而且正适合存放关于这种配对的事实，例如成绩。</p>
      <p>ERD 属于<b>概念模式</b>(数据的含义)。<b>逻辑模式</b>把它转成表、字段、键和类型;<b>物理模式</b>则是 DBMS 在磁盘上存储它们的方式(文件、索引)。</p>`,
    cam: { target: [ST.erd, 0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'elines', look: {}, scene: 'erd',
    fig: "化解多对多",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "数据类型与完整性", sub: "每个字段有类型，每张表有规则",
    body: `
      <p class="lede">每个字段都有一个<b>数据类型</b>,它决定字段能存什么，以及如何存储和比较。常见的 SQL 类型：数字用 <code>INTEGER</code>、<code>DECIMAL(p, s)</code> 或 <code>REAL</code>,文本用 <code>CHAR(n)</code>(定长)和 <code>VARCHAR(n)</code>(最多 n 个字符),还有 <code>DATE</code>/<code>TIME</code> 和 <code>BOOLEAN</code>。</p>
      <p>表及其规则用<b>数据定义语言</b>(DDL)来定义:</p>
      ${code(["CREATE TABLE Enrolments (", "  student_id INTEGER REFERENCES Students(student_id),", "  course_id  CHAR(2) REFERENCES Courses(course_id),", "  grade      INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 7),", "  PRIMARY KEY (student_id, course_id)", ');'])}
      <p>图中尝试了 ${M.TRIES.length} 次插入。(${M.TRIES[0].row.join(', ')})通过了所有规则。(${M.TRIES[1].row.join(', ')})未通过 <code>CHECK</code>(一条<b>验证</b>规则);(${M.TRIES[2].row.join(', ')})指向一门不存在的课程(参照完整性);(${M.TRIES[3].row.join(', ')})把文本放进了 <code>INTEGER</code> 字段。</p>
      <p><b>数据完整性</b>指数据准确且一致。约束用来保护它：类型、<code>NOT NULL</code>、<code>UNIQUE</code>、<code>CHECK</code>、主键(实体完整性)和外键(参照完整性)。验证只检查数据是否合理，不检查它是否真实：学生实际得 6 分，却录入 5 分，照样通过所有规则。</p>`,
    cam: { target: [ST.types + 0.6, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'tnew', look: {}, scene: 'types',
    fig: "按规则检查的插入",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "第一范式", sub: "每个单元格一个值",
    body: `
      <p class="lede"><b>规范化</b>通过一步一步(范式)地整理表来消除冗余。每一步解决一种依赖。</p>
      <p>未规范化时，一个学生的课程以列表形式放在一个单元格里:Ana 的是“${M.UNF[0].cs.join(', ')}”。这叫<b>重复组</b>。这样既不易搜索、统计，也无法给每门课程附上成绩。</p>
      <p>当每个字段只含一个原子值、没有重复组、且每条记录唯一(有主键)时，表属于<b>第一范式</b>(1NF)。图中把每个列表展开成每门课程一行:${M.UNF.length} 行变成 ${M.NF1.rows.length} 行。现在没有任何单个字段是唯一的，所以键是复合键(<code>student_id</code>, <code>course_id</code>)。</p>
      <p>接下来两页使用的 1NF 表，附有每门课程的教师和教室:</p>
      ${tbl(M.NF1.cols, M.NF1.rows.slice(0, 4).concat([['…', '…', '…', '…', '…', '…']]), [0, 2])}
      <p>它有 ${M.NF1.rows.length} 行 × ${M.NF1.cols.length} 个字段 = ${M.NF1.cells} 个单元格，仍有大量重复:Ana 的姓名出现 ${M.nameCopies.nf1} 次，教师 T1 的教室出现 ${M.roomCopies.nf1} 次。</p>`,
    cam: { target: [ST.nf1 + 0.6, 0.6, 0], az: -8, el: 6, dist: 30 }, lit: 'unf', look: {}, scene: 'nf1',
    fig: "一个列表展开成多行",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "第二范式", sub: "每个字段都依赖于整个键",
    body: `
      <p class="lede">当表属于 1NF,且每个非键字段都依赖于<b>整个</b>主键、而不只是其中一部分时，表属于<b>第二范式</b>(2NF)。只有复合键才有“部分”,所以键为单个字段的 1NF 表本来就是 2NF。</p>
      <p>在这个 1NF 表中，键是(<code>student_id</code>, <code>course_id</code>)。逐个检查非键字段:</p>
      <table class="data"><tr><th>字段</th><th>依赖于</th><th>因此</th></tr>
        <tr><td>name</td><td>仅 student_id</td><td>部分依赖：移到 Students</td></tr>
        <tr><td>teacher_id, room</td><td>仅 course_id</td><td>部分依赖：移到 Courses</td></tr>
        <tr><td>grade</td><td>两者都依赖</td><td>留在 Enrolments</td></tr></table>
      <p>图中把每个单元格送到新的表中，重复的副本随之合并:Students 有 ${M.NF2.students.length} 行,Courses 有 ${M.NF2.courses.length} 行,Enrolments 保留 ${M.NF2.enrol.length} 行。Ana 的姓名只存 ${M.nameCopies.nf2} 次，而不是 ${M.nameCopies.nf1} 次;T1 的教室存 ${M.roomCopies.nf2} 次，而不是 ${M.roomCopies.nf1} 次。</p>
      <p>这样拆分是<b>无损</b>的：把这三张表按键连接起来，能还原原表的每一行。</p>`,
    cam: { target: [ST.nf2, 0.6, 0], az: -8, el: 6, dist: 34 }, lit: 'nf2', look: {}, scene: 'nf2',
    fig: "消除部分依赖",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "第三范式", sub: "没有字段依赖于另一个非键字段",
    body: `
      <p class="lede">当表属于 2NF,且没有<b>传递依赖</b>时，表属于<b>第三范式</b>(3NF):没有非键字段依赖于另一个非键字段。通俗地说，每个非键字段都依赖于“键、整个键，且仅依赖于键”。</p>
      <p>2NF 之后的 Courses 仍有一个传递依赖:<code>course_id</code> → <code>teacher_id</code> → <code>room</code>。教室属于教师，而不属于课程，所以 T1 的教室按她所教的每门课程各存一次(共 ${M.roomCopies.nf2} 次)。图中把 <code>room</code> 移到一张以 <code>teacher_id</code> 为键的新表 Teachers,它则作为外键留在 Courses 中。现在 T1 的教室只存 ${M.roomCopies.nf3} 次。</p>
      <p>3NF 的结果:</p>
      ${tbl(['student_id', 'name'], M.NF2.students.slice(0, 2).concat([['…', '…']]), [0])}
      ${tbl(['course_id', 'teacher_id'], M.NF3.courses, [0])}
      ${tbl(['teacher_id', 'room'], M.NF3.teachers, [0])}
      <p>再加上 Enrolments(<u>student_id</u>、<u>course_id</u>、grade)。<b>反规范化</b>是有意回退一步，存储一份副本，以避免在读取密集的系统(报表或数据仓库)中进行代价高昂的连接，代价是要让这些副本保持一致。</p>`,
    cam: { target: [ST.nf3, 0.9, 0], az: -8, el: 6, dist: 27 }, lit: 'nf3', look: {}, scene: 'nf3',
    fig: "消除传递依赖",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "SELECT、WHERE、ORDER BY", sub: "向一张表提问",
    body: `
      <p class="lede"><b>SQL</b>(结构化查询语言)有一部分是 <b>DDL</b>,用来定义结构(<code>CREATE</code>、<code>ALTER</code>、<code>DROP</code>),另一部分是 <b>DML</b>,用来查询和修改数据(<code>SELECT</code>、<code>INSERT</code>、<code>UPDATE</code>、<code>DELETE</code>)。</p>
      ${code(M.SELECT)}
      <p><code>FROM</code> 指明表;<code>WHERE</code> 只保留条件为真的行;<code>SELECT</code> 列出要返回的字段;<code>ORDER BY … DESC</code> 把结果从高到低排序(<code>ASC</code> 是默认值，从低到高)。图中测试了全部 ${EN.rows.length} 行；有 ${M.SELECT.out.length} 行通过，并按顺序输出:</p>
      ${tbl(['student_id', 'grade'], M.SELECT.out)}
      <p>条件可用 <code>AND</code>、<code>OR</code>、<code>NOT</code> 组合，并用 <code>=</code>、<code>&lt;&gt;</code>、<code>&lt;</code>、<code>&gt;=</code>、<code>BETWEEN</code>、<code>IN (…)</code> 和 <code>LIKE</code> 比较(<code>%</code> 代表任意一串字符:<code>name LIKE 'C%'</code>)。<code>SELECT *</code> 返回每个字段;<code>SELECT DISTINCT</code> 去掉重复的行。</p>
      <p>在 Python 中，使用标准的 <code>sqlite3</code> 模块(<code>?</code> 占位符让值不进入 SQL 文本，从而防止 SQL 注入):</p>
      ${code(M.PY)}
      <p>在 Java 中，同样的查询通过 JDBC 运行，使用 <code>PreparedStatement</code> 及其 <code>setString(1, "CS")</code>,并从 <code>ResultSet</code> 中读取各行。</p>`,
    cam: { target: [ST.select - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'sresult', look: {}, scene: 'select',
    fig: "查询经过的行",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "连接表", sub: "把外键与它的主键匹配",
    body: `
      <p class="lede">规范化的数据被拆分到多张表中;<b>连接</b>通过匹配键相等的行，把它们重新合在一起，供一次查询使用。</p>
      ${code(M.JOIN)}
      <p>对 CS 的每条选课记录,DBMS 找出 <code>student_id</code> 与之相等的学生，并用两边的字段构成一行结果。图中画出了每一次匹配:</p>
      ${tbl(['name', 'grade'], M.JOIN.out)}
      <p>当两张表都有同名字段时，字段写成 <code>Table.field</code>。这是<b>内连接</b>:另一侧没有匹配的行(没有选 CS 的学生)会被排除。</p>
      <p>同样的结果也可以把两张表都写在 <code>FROM</code> 中，把匹配条件写在 <code>WHERE</code> 中:<code>FROM Students, Enrolments WHERE Students.student_id = Enrolments.student_id AND …</code>。忘了写匹配条件，就会让每一行与每一行配对:${S.rows.length} × ${EN.rows.length} = ${S.rows.length * EN.rows.length} 行，其中几乎都没有意义。</p>`,
    cam: { target: [ST.join - 1.4, 1.2, 0], az: -6, el: 4, dist: 35 }, lit: 'jresult', look: {}, scene: 'join',
    fig: "逐条匹配的连接",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "INSERT、UPDATE、DELETE", sub: "修改数据",
    body: `
      <p class="lede">三条 DML 语句会改变表中的内容。图中依次在 Students 上运行它们:</p>
      ${code(M.DML)}
      <p><code>INSERT INTO … VALUES (…)</code> 添加一行(${S.rows.length} 行变成 ${M.DML.rowsAfter[0]} 行);所填的值必须满足每一条约束。<code>UPDATE … SET … WHERE</code> 修改 <code>WHERE</code> 匹配到的每一行的字段：这里是一行。<code>DELETE FROM … WHERE</code> 删除每一条匹配的行(回到 ${M.DML.rowsAfter[2]} 行)。</p>
      <p><code>WHERE</code> 是危险的部分。不带 <code>WHERE</code> 的 <code>UPDATE Students SET year = 12;</code> 会修改全部 ${S.rows.length + 1} 行，而 <code>DELETE FROM Students;</code> 会清空整张表。按主键匹配则恰好只改一行。</p>
      <p>删除一个仍有选课记录的学生，会让外键指向不存在的东西；参照完整性使 DBMS 拒绝这样做，或者，如果该键声明了 <code>ON DELETE CASCADE</code>,就连选课记录一起删除。</p>`,
    cam: { target: [ST.dml - 1.0, 1.0, 0], az: -6, el: 4, dist: 33 }, lit: 'dnew', look: {}, scene: 'dml',
    fig: "行被添加、修改、删除",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: "聚合函数", sub: "COUNT、SUM、AVG、GROUP BY、HAVING",
    body: `
      <p class="lede"><b>聚合函数</b>把多行归约为一个值:<code>COUNT</code>、<code>SUM</code>、<code>AVG</code>、<code>MAX</code>、<code>MIN</code>。对整个 Enrolments,<code>COUNT(*)</code> 是 ${M.AGG.all.count},<code>SUM(grade)</code> 是 ${M.AGG.all.sum},<code>AVG(grade)</code> 是 ${f2(M.AGG.all.avg)}。</p>
      ${code(M.AGG)}
      <p><code>GROUP BY course_id</code> 把行按课程分成一组一组；然后对每组分别计算聚合，每组得到一行汇总。<code>HAVING</code> 在聚合之后筛选<i>组</i>,就像 <code>WHERE</code> 在聚合之前筛选<i>行</i>一样。</p>
      <table class="data"><tr><th>course_id</th><th>成绩</th><th>COUNT(*)</th><th>SUM</th><th>AVG(grade)</th><th>HAVING COUNT(*) ≥ ${M.AGG.min}</th></tr>
        ${G.map(g => `<tr><td>${g.c}</td><td>${g.grades.join(', ')}</td><td>${g.count}</td><td>${g.sum}</td><td>${f2(g.avg)}</td><td>${g.keep ? 'kept' : 'dropped'}</td></tr>`).join('')}</table>
      <p>所以该查询返回 ${M.AGG.out.length} 行。对聚合的条件(<code>COUNT(*) &gt;= 3</code>)不能放在 <code>WHERE</code> 中，因为 <code>WHERE</code> 运行时，组还不存在。</p>`,
    cam: { target: [ST.agg - 0.4, 1.0, 0], az: -6, el: 4, dist: 35 }, lit: 'agroups', look: {}, scene: 'agg',
    fig: "被分组并汇总的行",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: 'Views', sub: "一个看起来像表的已保存查询",
    body: `
      <p class="lede"><b>视图</b>是一条有名字、被存储下来的查询。读取它就像读取一张表，但它自己不存储任何行：每次使用时,DBMS 都会针对基表运行它的查询。</p>
      ${code(M.VIEW)}
      <p>此后,<code>SELECT * FROM CSGrades ORDER BY grade DESC;</code> 的用法就像对表的查询。图中,Fay 的成绩在基表里从 ${VW.from} 改为 ${VW.to};视图本身就是查询，所以下次读取时会显示 ${VW.to}。什么都不必复制，也不必保持同步。</p>
      <p>视图的用途:</p>
      <ul><li><b>简化</b>:把许多用户都需要的复杂连接简化成一个名字;</li>
        <li><b>保障安全</b>:可以只授予用户视图的访问权而不授予表的访问权，于是他们只能看到 ${VW.cols} 个选定的字段和仅限 CS 的行，永远看不到其余 ${VW.hidden} 个字段;</li>
        <li><b>让程序继续可用</b>:即使其下的表被重新设计。</li></ul>
      <p><b>物化视图</b>确实存储它的结果，以提高速度，而且在基础数据变化时必须刷新。</p>`,
    cam: { target: [ST.view - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'vview', look: {}, scene: 'view',
    fig: "视图跟随它的基表",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: "事务与 ACID", sub: "要么全部完成，要么全部不做",
    body: `
      <p class="lede"><b>事务</b>是数据库管理系统(DBMS)当作一个整体来处理的一组操作。把 ${B.x} 从账户 A 转到账户 B 是两次更新；如果只做了一半，钱就凭空消失了。</p>
      ${code(M.TXN)}
      <p>在图中第一次运行时，系统在扣款之后崩溃。DBMS 会<b>回滚</b>:A 恢复到 ${B.a},就像什么都没发生过。第二次运行时两次更新都完成了,<code>COMMIT</code> 使它们永久生效:A 为 ${B.a - B.x},B 为 ${B.b + B.x}。转账前后总额都是 ${B.total};只有在未完成的事务内部，它才是 ${B.total - B.x}。</p>
      <p>事务保证四个特性，合称 <b>ACID</b>:</p>
      <table class="data"><tr><th>特性</th><th>含义</th></tr>
        <tr><td>原子性(Atomicity)</td><td>事务要么全部发生，要么完全不发生(回滚会撤销做了一半的事务)</td></tr>
        <tr><td>一致性(Consistency)</td><td>它把数据库从一个有效状态带到另一个有效状态；事务结束后每条约束都成立</td></tr>
        <tr><td>隔离性(Isolation)</td><td>并发的事务看不到彼此尚未完成的修改；结果就像它们一个接一个地运行</td></tr>
        <tr><td>持久性(Durability)</td><td>一旦提交，修改就能经受崩溃或断电(它会先写入磁盘上的日志)</td></tr></table>
      <p>隔离性靠<b>锁</b>来实现：两个职员同时预订最后一个座位，不能两人都成功。没有它，一个事务的更新可能覆盖另一个事务的更新(丢失更新)。</p>`,
    cam: { target: [ST.acid - 1.6, 1.4, 0], az: -6, el: 4, dist: 31 }, lit: 'achunk', look: {}, scene: 'acid',
    fig: "一次转账，先回滚，再提交",
  },
];

const enrolOf = s => EN.rows[M.keysAt(M.U(s, 'title')).i];
export const PLATES = {
  tstudents: { text: "每个学生一行。student_id 是主键：没有两个学生共用同一个。", facts: () => [['rows', S.rows.length], ['fields', S.cols.join(', ')]] },
  tenrol: { text: "每个学生的每门课一行。它含有两个外键和成绩，成绩是属于这一配对的唯一事实。", facts: s => { const e = enrolOf(s); return [['rows', EN.rows.length], ["这一行", `(${e[0]}, ${e[1]}, ${e[2]})`]]; } },
  tcourses: { text: "每门课一行;teacher_id 是指向 Teachers 的外键。", facts: () => [['rows', C.rows.length]] },
  tteachers: { text: "每位教师一行。每间教室只存放在这里，别处没有。", facts: () => [['rows', T.rows.length]] },
  tlinks: { text: "外键存放另一张表主键的值。顺着这些键走，就能由简短的行重建完整的全貌。", facts: s => { const e = enrolOf(s), c = M.course(e[1]); return [['student', M.student(e[0])[1]], ['course', c[1]], ['teacher', M.teacher(c[2])[1]]]; } },
  flatfile: { text: "平面文件：一张表装下所有内容，所以有关教师的事实在每个提到她的行里都重复一遍。", facts: () => [['rows', F.rows.length], ["同一个房间的多份副本", F.copies.length]] },
  flatcopies: { text: `${F.t} 所授课程的每一行都重复她的教室。一改，每一份副本都得跟着改。`, facts: s => { const a = M.flatAt(M.U(s, 'flat')); return [['copies', F.copies.length], ['updated', Math.min(F.edited, Math.floor(a.done + 1e-9))], ['missed', a.clash > 0.5 ? F.missed.length : 0]]; } },
  flatrel: { text: "在关系型设计中，教室只在 Teachers 里存一次。更新一次，不留任何不一致。", facts: () => [["该房间的多份副本", 1]] },
  ptable: { text: "表(关系):记录为行，字段为列。带下划线的字段是主键。", facts: () => [['records', S.rows.length], ['fields', S.cols.length], ["主键", 'student_id']] },
  precord: { text: "一条记录是一行；一个字段是一列；主键用来标识每条记录。", facts: s => { const a = M.partsAt(M.U(s, 'parts')); return [['showing', ["一条记录", "一片田野", "主键", "一次被拒绝的插入"][a.k]]]; } },
  pnew: { text: `插入一条键为 ${M.DUP[0]} 的记录，而这个键已被使用。主键必须唯一，所以 DBMS 拒绝它。`, facts: () => [["新行", M.DUP.join(', ')], ["键已被……占用", M.student(M.DUP[0])[1]]] },
  kstudents: { text: "student_id 外键所指向的表。", facts: () => [["主键", 'student_id']] },
  kenrol: { text: "两个外键，合起来构成复合主键：任何一对都不会出现两次。", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['key', `(${e[0]}, ${e[1]})`], ["不同的配对", new Set(EN.rows.map(r => `${r[0]}${r[1]}`)).size], ['rows', EN.rows.length]]; } },
  kcourses: { text: "course_id 外键所指向的表。", facts: () => [["主键", 'course_id']] },
  klinks: { text: "每个外键的值都必须与某个已存在的主键匹配：参照完整性。", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['student_id', `${e[0]} → ${M.student(e[0])[1]}`], ['course_id', `${e[1]} → ${M.course(e[1])[1]}`]]; } },
  estudent: { text: "一个实体：成为表 Students。", facts: () => [['attributes', S.cols.join(', ')]] },
  ecourse: { text: "一个实体：成为表 Courses。", facts: () => [['attributes', C.cols.join(', ')]] },
  eenrol: { text: "链接(关联)实体。它把一个多对多关系变成两个一对多关系。", facts: () => [['key', "(student_id, course_id)"], ["这里的行数", EN.rows.length]] },
  eteacher: { text: "一个实体：一位教师教多门课。", facts: () => [['attributes', T.cols.join(', ')]] },
  elocker: { text: "一对一关系：每个学生有一个储物柜，每个储物柜对应一个学生。", facts: () => [['relationship', '1:1']] },
  elines: { text: "关系线。一道短竖线表示“一”端，鸟爪形表示“多”端。", facts: s => [['Student–Course', M.erdAt(M.U(s, 'erd')).split > 0.5 ? "由 Enrolment 化解" : 'M:N'], ['Teacher–Course', '1:M']] },
  ttable: { text: "模式为每个字段指定类型，并为表指定约束。", facts: () => M.TYPES.map(([f, t, c]) => [f, `${t}, ${c}`]) },
  tnew: { text: "每次插入都会先对照所有规则检查，然后才存储。", facts: s => { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return [['row', t.row.join(', ')], ['result', t.why]]; } },
  unf: { text: "一个单元格里放一个列表，就是重复组。第一范式(1NF)让每个值各占一行。", facts: s => M.nf1At(M.U(s, 'nf1')).split > 0.5 ? [['rows', M.NF1.rows.length], ['key', "(student_id, course_id)"]] : [['rows', M.UNF.length], ["单元格里的课程", "一个列表"]] },
  nf2: { text: "只依赖复合键一部分的字段，移到以该部分为键的表中。重复的副本合并。", facts: () => [["学生", `${M.NF2.students.length} rows`], ["选课记录", `${M.NF2.enrol.length} rows`], ["课程", `${M.NF2.courses.length} rows`], ["Ana 姓名的副本", `${M.nameCopies.nf1} → ${M.nameCopies.nf2}`]] },
  nf3: { text: "room 依赖于 teacher_id,而它是非键字段：这是传递依赖。它移到 Teachers 中。", facts: () => [["T1 房间的副本", `${M.roomCopies.nf2} → ${M.roomCopies.nf3}`]] },
  sscan: { text: "WHERE 检查每一行；只有条件为真的行才继续往下走。", facts: s => { const a = M.selectAt(M.U(s, 'select')); return [["已检验的行数", Math.min(EN.rows.length, Math.floor(a.scan))], ['passing', M.SELECT.pass.slice(0, Math.floor(a.scan)).filter(Boolean).length]]; } },
  sresult: { text: "结果集：通过检查的行的所选字段，按 ORDER BY 排序。", facts: () => [['rows', M.SELECT.out.length], ['first', M.SELECT.out[0].join(', ')]] },
  jstudents: { text: "连接按主键去取的那些行。", facts: () => [['rows', S.rows.length]] },
  jenrol: { text: "CS 课程的选课记录，每条都带着用于匹配的 student_id。", facts: () => [["CS 行", M.JOIN.pairs.length]] },
  jresult: { text: "每个结果行把一个学生的姓名与该学生的 CS 成绩合在一起。", facts: s => [["至今的行数", M.joinAt(M.U(s, 'join')).done]] },
  dtable: { text: "被修改的表。", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['rows', a.k < 2 || a.ins > 0.5 ? S.rows.length + 1 : S.rows.length]]; } },
  dnew: { text: "由 INSERT 添加、由 UPDATE 修改、由 DELETE 删除的行。", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['statement', ['INSERT', 'UPDATE', 'DELETE'][a.k]], ['year', a.year]]; } },
  atable: { text: "要被分组的行。", facts: () => [['rows', EN.rows.length], ["AVG(grade) 总体", f2(M.AGG.all.avg)]] },
  agroups: { text: "每门课一组；每组压缩成一行聚合值。HAVING 把没通过其条件的组去掉。", facts: () => G.map(g => [g.c, `count ${g.count},avg ${f2(g.avg)}${g.keep ? '' : ' (dropped)'}`]) },
  vbase: { text: "基表：行真正存放的地方。", facts: s => [["Fay 的 CS 成绩", M.viewAt(M.U(s, 'view')).base]] },
  vview: { text: "视图只存放它的查询。读取视图就会运行这条查询，所以它总是显示基表现在的样子。", facts: s => [["视图中 Fay 的成绩", M.viewAt(M.U(s, 'view')).view], ["已存储的行数", 0]] },
  aacct: { text: "两个账户。一次转账必须两个都改，或者都不改。", facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['A', a.a], ['B', a.b], ['total', a.a + a.b]]; } },
  achunk: { text: `转移中的 ${B.x}。在 COMMIT 之前，这项修改都可以回滚。`, facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['run', a.h ? 'committed' : "已回滚"], ['amount', B.x]]; } },
};
