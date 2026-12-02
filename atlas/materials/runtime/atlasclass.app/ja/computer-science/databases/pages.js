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
    kicker: "第10章 · IB コンピュータサイエンス", title: "データベース", sub: "テーブル、キー、正規化、SQL",
    body: `
      <p class="lede">データベースは、それぞれの事実を、それが属する表に一度だけ保存し、表どうしをキーで結びつけます。こうしてプログラムは正確な問いを立て、一貫した一つの答えを得られます。</p>
      <p>図は小さな学校のデータベースで、この章を通して使います。<b>Students</b>、<b>Courses</b>、<b>Teachers</b>、そしてどの生徒がどの科目を履修し成績（1–7）が何かを記録する<b>Enrolments</b>です。履修登録を一件ずつ見ていくと、そのキーが他の表へ伸び、四つの短い行から一文分の情報が組み立てられます。</p>
      <p>この章はIBコンピュータサイエンスのトピックA3、すなわちデータベースの基礎（A3.1）、データベース設計（A3.2）、SQLによるデータベースプログラミング（A3.3）のためのものです。最後の三ページ、集計関数、ビュー、トランザクションはHLのみです。ここでのデータはすべて架空のものです。</p>`,
    cam: { target: [ST.title - 0.45, 0.4, 0], az: -8, el: 6, dist: 37 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "学校のデータベース",
  },
  {
    kicker: "A3.1 · IB コンピュータサイエンス", title: "なぜデータベースか", sub: "データ、情報、そして各事実のコピーは一つだけ",
    body: `
      <p class="lede"><b>データ</b>は生の値（B12、6、Ms Rao）で、<b>情報</b>は文脈の中で意味を与えられたデータです（「Ms Raoは教室B12で教えている」）。<b>データベース</b>は、関連するデータを整理して永続的に保存したもので、<b>データベース管理システム</b>（DBMS）がそれを保存し、問い合わせに答え、規則を適用し、誰が何を読んだり変更したりできるかを制御します。</p>
      <p>図の左は<b>フラットファイル</b>で、幅の広い一つの表に、履修登録一件につき一行があります。Ms Raoの教室は、彼女の科目の行すべてにコピーされていて、${F.copies.length} 回あります。この繰り返しが<b>データの冗長性</b>です。彼女が${F.newRoom}へ移ると、急いだ編集で ${F.edited} 個のコピーは変わっても ${F.missed.length} 個は見落とされます。ファイルは二つの異なることを言うことになり、<b>データの一貫性</b>が失われます（<i>更新異常</i>）。</p>
      <p><b>関係データベース</b>は各事実を一度だけ保存します。彼女の教室はTeachersの一行にだけあり、変更は一回の更新で済み、それを必要とするすべての問い合わせが新しい値を見ます。</p>
      <p>利点は、冗長性が少ないこと、DBMSが一貫性と完全性を保証すること、多数のユーザーが同時に使えること、アクセス権によるセキュリティ、そして問い合わせ言語があることです。欠点は、設計の手間、動かして保守するDBMSが要ること、分けたものを組み直す結合が必要なことです。</p>`,
    cam: { target: [ST.flat - 0.7, 0.4, 0], az: -8, el: 6, dist: 34 }, lit: 'flatcopies', look: {}, scene: 'flat',
    fig: "1つの事実、6つのコピー",
  },
  {
    kicker: "A3.1 · IB コンピュータサイエンス", title: "テーブル、レコード、フィールド", sub: "と主キー",
    body: `
      <p class="lede">関係データベースは<b>表</b>（リレーション）の集まりです。各<b>レコード</b>（行、タプル）は一つのもの、たとえば一人の生徒を表し、各<b>フィールド</b>（列、属性）はすべてのレコードがもつ一つの性質、たとえば全生徒の名前を表します。</p>
      ${tbl(S.cols, S.rows, [0])}
      <p><b>主キー</b>（下線つき）は、その値がちょうど一つのレコードを特定するフィールド、またはフィールドの組です。<b>一意</b>でなければならず、<b>null（空）にはなりません</b>。名前は二人の生徒が同じになりうるので、キーとしてはよくありません。自動生成の<code>student_id</code>はよいキーです。</p>
      <p>図ではレコード、次にフィールド、次にキーが光ります。最後に、<code>student_id</code>が${M.DUP[0]}の新しい行が届きます。そのキーはすでに${M.student(M.DUP[0])[1]}のものなので、DBMSは挿入を拒否します。これが<b>エンティティ完全性</b>です。</p>
      <p><b>候補キー</b>は、主キーになりうるフィールドの組です。<b>二次キー</b>は検索や並べ替えに使うフィールドで、一意である必要はありません（<code>name</code>など）。</p>`,
    cam: { target: [ST.parts - 1.0, 0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'precord', look: {}, scene: 'parts',
    fig: "レコード、フィールド、キー",
  },
  {
    kicker: "A3.1 · IB コンピュータサイエンス", title: "外部キーと複合キー", sub: "テーブル同士が指し示す仕組み",
    body: `
      <p class="lede"><b>外部キー</b>は、ある表のフィールドで、その値が別の表の主キーと一致しなければならないものです。関係データベースが、行をコピーせずに結びつける方法です。</p>
      <p>Enrolmentsでは、<code>student_id</code>がStudentsへの外部キー、<code>course_id</code>がCoursesへの外部キーです。図は${EN.rows.length}件の履修登録をたどります。それぞれのキーが、指し示す一人の生徒と一つの科目へ伸びます。</p>
      <p>Enrolmentsではどちらのフィールドも一意ではありません。生徒101は二回現れ、CSは${EN.rows.filter(r => r[1] === 'CS').length}回現れます。しかし<i>組</i>（<code>student_id</code>、<code>course_id</code>）は一意なので、これが主キーです。二つ以上のフィールドからなるキーは<b>複合キー</b>（結合キー、連結キーともいう）です。</p>
      <p><b>参照完全性</b>：すべての外部キーの値は、それが指す表に主キーとして存在しなければなりません。DBMSは、存在しない科目の履修登録を拒否し、履修登録がまだ名指ししている科目の削除を拒否します（または連鎖させます）。</p>`,
    cam: { target: [ST.keys - 0.5, 0.5, 0], az: -8, el: 6, dist: 35 }, lit: 'klinks', look: {}, scene: 'keys',
    fig: "指し示すキー",
  },
  {
    kicker: "A3.1 · IB コンピュータサイエンス", title: "リレーションシップとER図", sub: "1対1、1対多、多対多",
    body: `
      <p class="lede"><b>実体関連図</b>（ERD）は、各エンティティ（データベースが保存するもの。表になります）を箱で、各リレーションシップを線で描き、線の両端でいくつかを示します。<b>一</b>は棒、<b>多</b>は鳥の足のような記号です。</p>
      <table class="data"><tr><th>リレーションシップ</th><th>種類</th><th>意味</th></tr>${M.REL.map(([a, b, t, m]) => `<tr><td>${a} – ${b}</td><td>${t}</td><td>${m}</td></tr>`).join('')}</table>
      <p>生徒と科目は<b>多対多</b>（M:N）です。生徒は多くの科目を履修し、科目には多くの生徒がいます。関係表はこれを直接は保持できません。一つの行は、一つのフィールドにつき外部キーの値を一つしかもてないからです。そこで図は、M:Nの線を<b>連関エンティティ</b>（連関表）Enrolmentに置き換え、両側と一対多の線で結びます。そのキーは二つの外部キーの組で、成績のような、組み合わせについての事実を置くのにふさわしい場所です。</p>
      <p>ERDは<b>概念スキーマ</b>（データが何を意味するか）に属します。<b>論理スキーマ</b>はそれを表、フィールド、キー、型に変え、<b>物理スキーマ</b>はDBMSがそれらをディスク上（ファイル、インデックス）にどう保存するかです。</p>`,
    cam: { target: [ST.erd, 0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'elines', look: {}, scene: 'erd',
    fig: "多対多を解消する",
  },
  {
    kicker: "A3.2 · IB コンピュータサイエンス", title: "データ型と整合性", sub: "各フィールドに型、各テーブルにルール",
    body: `
      <p class="lede">各フィールドには<b>データ型</b>があり、何を保持でき、どう保存され比較されるかを決めます。よく使うSQLの型は、数には<code>INTEGER</code>、<code>DECIMAL(p, s)</code>、<code>REAL</code>、文字列には<code>CHAR(n)</code>（固定長）と<code>VARCHAR(n)</code>（最大n文字）、そして<code>DATE</code>/<code>TIME</code>、<code>BOOLEAN</code>です。</p>
      <p>表は、規則とともに<b>データ定義言語</b>（DDL）で定義します。</p>
      ${code(["CREATE TABLE Enrolments (", "  student_id INTEGER REFERENCES Students(student_id),", "  course_id  CHAR(2) REFERENCES Courses(course_id),", "  grade      INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 7),", "  PRIMARY KEY (student_id, course_id)", ');'])}
      <p>図は${M.TRIES.length}件の挿入を試します。(${M.TRIES[0].row.join(', ')})はすべての規則を通ります。(${M.TRIES[1].row.join(', ')})は<code>CHECK</code>（<b>妥当性検証</b>の規則）に失敗し、(${M.TRIES[2].row.join(', ')})は存在しない科目を指し（参照完全性）、(${M.TRIES[3].row.join(', ')})は<code>INTEGER</code>のフィールドに文字列を入れています。</p>
      <p><b>データの完全性</b>とは、データが正確で一貫していることです。制約がそれを守ります。型、<code>NOT NULL</code>、<code>UNIQUE</code>、<code>CHECK</code>、主キー（エンティティ完全性）、外部キー（参照完全性）です。妥当性検証はデータがもっともらしいかを確かめるだけで、真実かどうかは確かめません。6を取った生徒に5と入力しても、すべての規則を通ります。</p>`,
    cam: { target: [ST.types + 0.6, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'tnew', look: {}, scene: 'types',
    fig: "ルールによる挿入のチェック",
  },
  {
    kicker: "A3.2 · IB コンピュータサイエンス", title: "第1正規形", sub: "1つのセルに1つの値",
    body: `
      <p class="lede"><b>正規化</b>は、冗長性を取り除くように表を一段階（正規形）ずつ整理します。各段階は一種類の従属性を直します。</p>
      <p>正規化前は、生徒の科目が一つのセルにリストとして入っています。Anaの場合は「${M.UNF[0].cs.join(', ')}」です。これが<b>繰り返しグループ</b>です。検索したり、数えたり、科目ごとに成績を付けたりするのが簡単ではありません。</p>
      <p>表が<b>第一正規形</b>（1NF）であるとは、すべてのフィールドが一つの原子的な値をもち、繰り返しグループがなく、すべてのレコードが一意（主キーがある）ことです。図は各リストを科目ごとの一行に展開します。${M.UNF.length}行が${M.NF1.rows.length}行になります。もはや単独で一意なフィールドはないので、キーは複合キー（<code>student_id</code>、<code>course_id</code>）です。</p>
      <p>次の二ページで使う1NFの表。各科目の教師と教室つきです。</p>
      ${tbl(M.NF1.cols, M.NF1.rows.slice(0, 4).concat([['…', '…', '…', '…', '…', '…']]), [0, 2])}
      <p>${M.NF1.rows.length}行 × ${M.NF1.cols.length}フィールド = ${M.NF1.cells}セルあり、それでも繰り返しが多くあります。Anaの名前が${M.nameCopies.nf1}回、教師T1の教室が${M.roomCopies.nf1}回です。</p>`,
    cam: { target: [ST.nf1 + 0.6, 0.6, 0], az: -8, el: 6, dist: 30 }, lit: 'unf', look: {}, scene: 'nf1',
    fig: "リストを行に展開する",
  },
  {
    kicker: "A3.2 · IB コンピュータサイエンス", title: "第2正規形", sub: "すべてのフィールドがキー全体に依存する",
    body: `
      <p class="lede">表が<b>第二正規形</b>（2NF）であるとは、1NFであり、すべての非キーのフィールドが主キーの<b>全体</b>に従属し、その一部だけには従属しないことです。部分をもてるのは複合キーだけなので、キーが単一フィールドの1NFの表は、すでに2NFです。</p>
      <p>1NFの表のキーは（<code>student_id</code>、<code>course_id</code>）です。非キーのフィールドを一つずつ調べます。</p>
      <table class="data"><tr><th>フィールド</th><th>従属先</th><th>結論</th></tr>
        <tr><td>name</td><td>student_idのみ</td><td>部分従属：Studentsへ移す</td></tr>
        <tr><td>teacher_id, room</td><td>course_idのみ</td><td>部分従属：Coursesへ移す</td></tr>
        <tr><td>grade</td><td>両方</td><td>Enrolmentsに残る</td></tr></table>
      <p>図は各セルを新しい表へ送り、コピーが一つにまとまります。Studentsは${M.NF2.students.length}行、Coursesは${M.NF2.courses.length}行、Enrolmentsは${M.NF2.enrol.length}行を保ちます。Anaの名前は${M.nameCopies.nf1}回ではなく${M.nameCopies.nf2}回、T1の教室は${M.roomCopies.nf1}回ではなく${M.roomCopies.nf2}回保存されます。</p>
      <p>この分け方は<b>無損失</b>です。三つの表をキーで結合すれば、元のすべての行が戻ります。</p>`,
    cam: { target: [ST.nf2, 0.6, 0], az: -8, el: 6, dist: 34 }, lit: 'nf2', look: {}, scene: 'nf2',
    fig: "部分従属を取り除く",
  },
  {
    kicker: "A3.2 · IB コンピュータサイエンス", title: "第3正規形", sub: "どの非キーのフィールドも、ほかの非キーのフィールドに従属しない",
    body: `
      <p class="lede">表が<b>第三正規形</b>（3NF）であるとは、2NFであり、<b>推移従属</b>がないこと、つまり非キーのフィールドがほかの非キーのフィールドに従属しないことです。くだけて言えば、すべての非キーのフィールドが「キーに、キー全体に、そしてキーだけに」従属します。</p>
      <p>2NFの後のCoursesには、まだ一つ残っています。<code>course_id</code> → <code>teacher_id</code> → <code>room</code>です。教室は科目ではなく教師に属するので、T1の教室は彼女が教える科目ごとに一回ずつ保存されます（${M.roomCopies.nf2}回）。図は<code>room</code>を、<code>teacher_id</code>をキーとする新しいTeachers表へ移し、それは外部キーとしてCoursesに残ります。T1の教室は今は${M.roomCopies.nf3}回だけ保存されます。</p>
      <p>3NFの結果：</p>
      ${tbl(['student_id', 'name'], M.NF2.students.slice(0, 2).concat([['…', '…']]), [0])}
      ${tbl(['course_id', 'teacher_id'], M.NF3.courses, [0])}
      ${tbl(['teacher_id', 'room'], M.NF3.teachers, [0])}
      <p>これにEnrolments（<u>student_id</u>、<u>course_id</u>、grade）が加わります。<b>非正規化</b>は意図的に一段階戻ります。読み取りが多いシステム（レポートやデータウェアハウス）で、負荷の高い結合を避けるためにコピーを保存し、その代わりコピーの一貫性を保つ手間を払います。</p>`,
    cam: { target: [ST.nf3, 0.9, 0], az: -8, el: 6, dist: 27 }, lit: 'nf3', look: {}, scene: 'nf3',
    fig: "推移的従属を取り除く",
  },
  {
    kicker: "A3.3 · IB コンピュータサイエンス", title: "SELECT, WHERE, ORDER BY", sub: "テーブルに質問する",
    body: `
      <p class="lede"><b>SQL</b>（Structured Query Language）には、構造を定義する<b>DDL</b>の部分（<code>CREATE</code>、<code>ALTER</code>、<code>DROP</code>）と、データを問い合わせ、変更する<b>DML</b>の部分（<code>SELECT</code>、<code>INSERT</code>、<code>UPDATE</code>、<code>DELETE</code>）があります。</p>
      ${code(M.SELECT)}
      <p><code>FROM</code>は表を指定し、<code>WHERE</code>は条件が真の行だけを残し、<code>SELECT</code>は返すフィールドを並べ、<code>ORDER BY … DESC</code>は大きい順に並べ替えます（既定の<code>ASC</code>は小さい順）。図は全${EN.rows.length}行を検査し、${M.SELECT.out.length}行が通って並べ替えられて出てきます。</p>
      ${tbl(['student_id', 'grade'], M.SELECT.out)}
      <p>条件は<code>AND</code>、<code>OR</code>、<code>NOT</code>で組み合わせ、<code>=</code>、<code>&lt;&gt;</code>、<code>&lt;</code>、<code>&gt;=</code>、<code>BETWEEN</code>、<code>IN (…)</code>、<code>LIKE</code>（<code>%</code>は任意の文字列を表す。<code>name LIKE 'C%'</code>）で比較します。<code>SELECT *</code>はすべてのフィールドを返し、<code>SELECT DISTINCT</code>は重複した行を除きます。</p>
      <p>Pythonでは、標準の<code>sqlite3</code>モジュールを使います（<code>?</code>のプレースホルダーは値をSQL文の外に置くので、SQLインジェクションを防ぎます）。</p>
      ${code(M.PY)}
      <p>Javaでは同じ問い合わせをJDBCで実行します。<code>PreparedStatement</code>と<code>setString(1, "CS")</code>を使い、行は<code>ResultSet</code>から読みます。</p>`,
    cam: { target: [ST.select - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'sresult', look: {}, scene: 'select',
    fig: "クエリを通過する行",
  },
  {
    kicker: "A3.3 · IB コンピュータサイエンス", title: "テーブルの結合", sub: "外部キーを主キーに対応させる",
    body: `
      <p class="lede">正規化されたデータは複数の表に分かれています。<b>結合</b>は、キーが等しい行どうしを対応させて、一つの問い合わせのためにそれを元に戻します。</p>
      ${code(M.JOIN)}
      <p>CSの各履修登録について、DBMSは<code>student_id</code>が履修登録のものと等しい生徒を見つけ、両方のフィールドから結果の行を一つ組み立てます。図は各対応を描きます。</p>
      ${tbl(['name', 'grade'], M.JOIN.out)}
      <p>両方の表に同じ名前のフィールドがあるときは、<code>Table.field</code>と書きます。これは<b>内部結合</b>で、相手側に対応のない行（CSの履修登録がない生徒）は除かれます。</p>
      <p>同じ結果は、両方の表を<code>FROM</code>に置き、対応を<code>WHERE</code>に書いても得られます。<code>FROM Students, Enrolments WHERE Students.student_id = Enrolments.student_id AND …</code>です。対応条件を忘れると、すべての行がすべての行と組になります。${S.rows.length} × ${EN.rows.length} = ${S.rows.length * EN.rows.length}行で、そのほとんどは意味がありません。</p>`,
    cam: { target: [ST.join - 1.4, 1.2, 0], az: -6, el: 4, dist: 35 }, lit: 'jresult', look: {}, scene: 'join',
    fig: "結合を1件ずつ照合する",
  },
  {
    kicker: "A3.3 · IB コンピュータサイエンス", title: "INSERT, UPDATE, DELETE", sub: "データを変更する",
    body: `
      <p class="lede">三つのDML文が、表の中身を変えます。図はStudentsに対してそれらを順に実行します。</p>
      ${code(M.DML)}
      <p><code>INSERT INTO … VALUES (…)</code>は行を追加します（${S.rows.length}行が${M.DML.rowsAfter[0]}行になります）。値はすべての制約を満たさなければなりません。<code>UPDATE … SET … WHERE</code>は、<code>WHERE</code>に合致するすべての行のフィールドを変えます。ここでは一行です。<code>DELETE FROM … WHERE</code>は合致するすべての行を削除します（${M.DML.rowsAfter[2]}行に戻ります）。</p>
      <p>危険なのは<code>WHERE</code>です。<code>WHERE</code>のない<code>UPDATE Students SET year = 12;</code>は${S.rows.length + 1}行すべてを変え、<code>DELETE FROM Students;</code>は表を空にします。主キーで合致させれば、変わるのはちょうど一行です。</p>
      <p>履修登録がまだ残っている生徒を削除すると、外部キーが何もない所を指すことになります。参照完全性により、DBMSはそれを拒否します。キーが<code>ON DELETE CASCADE</code>と宣言されていれば、履修登録も一緒に削除されます。</p>`,
    cam: { target: [ST.dml - 1.0, 1.0, 0], az: -6, el: 4, dist: 33 }, lit: 'dnew', look: {}, scene: 'dml',
    fig: "行の追加、変更、削除",
  },
  {
    kicker: "A3.3 · IB コンピュータサイエンス HL", title: "集約関数", sub: "COUNT, SUM, AVG, GROUP BY, HAVING",
    body: `
      <p class="lede"><b>集計関数</b>は、多くの行を一つの値にまとめます。<code>COUNT</code>、<code>SUM</code>、<code>AVG</code>、<code>MAX</code>、<code>MIN</code>です。Enrolments全体では、<code>COUNT(*)</code>は${M.AGG.all.count}、<code>SUM(grade)</code>は${M.AGG.all.sum}、<code>AVG(grade)</code>は${f2(M.AGG.all.avg)}です。</p>
      ${code(M.AGG)}
      <p><code>GROUP BY course_id</code>は行を科目ごとに一つのグループへ分け、各集計がグループごとに計算されて、それぞれ一行の要約になります。<code>HAVING</code>は集計の後で<i>グループ</i>を絞り込みます。<code>WHERE</code>が集計の前に<i>行</i>を絞り込むのと同じです。</p>
      <table class="data"><tr><th>course_id</th><th>成績</th><th>COUNT(*)</th><th>SUM</th><th>AVG(grade)</th><th>HAVING COUNT(*) ≥ ${M.AGG.min}</th></tr>
        ${G.map(g => `<tr><td>${g.c}</td><td>${g.grades.join(', ')}</td><td>${g.count}</td><td>${g.sum}</td><td>${f2(g.avg)}</td><td>${g.keep ? 'kept' : 'dropped'}</td></tr>`).join('')}</table>
      <p>したがって問い合わせは${M.AGG.out.length}行を返します。集計に対する条件（<code>COUNT(*) &gt;= 3</code>）は<code>WHERE</code>に置けません。<code>WHERE</code>が実行されるときには、まだグループが存在しないからです。</p>`,
    cam: { target: [ST.agg - 0.4, 1.0, 0], az: -6, el: 4, dist: 35 }, lit: 'agroups', look: {}, scene: 'agg',
    fig: "グループ化して集計した行",
  },
  {
    kicker: "A3.3 · IB コンピュータサイエンス HL", title: 'Views', sub: "テーブルのように見える保存済みクエリ",
    body: `
      <p class="lede"><b>ビュー</b>は、名前をつけて保存した問い合わせです。表のように読めますが、自分の行は保存しません。使うたびに、DBMSが基底の表に対してその問い合わせを実行します。</p>
      ${code(M.VIEW)}
      <p>この後は、<code>SELECT * FROM CSGrades ORDER BY grade DESC;</code>が表への問い合わせのように働きます。図では、基底の表でFayの成績が${VW.from}から${VW.to}に変わり、ビューは問い合わせそのものなので、次に読むときには${VW.to}を示します。何かをコピーしたり、同期させたりする必要はありません。</p>
      <p>ビューは次のために使われます。</p>
      <ul><li>多くのユーザーが必要とする複雑な結合を、一つの名前に<b>単純化</b>する。</li>
        <li>データを<b>守る</b>：表ではなくビューへのアクセス権だけを与えれば、選ばれた${VW.cols}個のフィールドとCSの行だけが見え、ほかの${VW.hidden}個のフィールドは決して見えない。</li>
        <li>下にある表が再構成されても、<b>プログラムが動き続ける</b>ようにする。</li></ul>
      <p><b>マテリアライズドビュー</b>は速度のために結果を実際に保存するもので、基底のデータが変わったら更新しなければなりません。</p>`,
    cam: { target: [ST.view - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'vview', look: {}, scene: 'view',
    fig: "ビューは元のテーブルに追随する",
  },
  {
    kicker: "A3.3 · IB コンピュータサイエンス HL", title: "トランザクションとACID", sub: "すべて成功するか、すべて取り消すか",
    body: `
      <p class="lede"><b>トランザクション</b>とは、DBMS が 1 つの単位として扱う操作のまとまりです。口座 A から口座 B へ ${B.x} を移すには 2 回の更新が必要で、途中で止まるとお金が消えてしまいます。</p>
      ${code(M.TXN)}
      <p>図の 1 回目の実行では、引き落としの直後にシステムがクラッシュします。DBMS は<b>ロールバック</b>します。A は ${B.a} に戻り、何も起きなかったことになります。2 回目の実行では 2 つの更新がどちらも完了し、<code>COMMIT</code> によって確定します。A は ${B.a - B.x}、B は ${B.b + B.x} になります。合計は前も後も ${B.total} で、完了していないトランザクションの途中だけ ${B.total - B.x} になります。</p>
      <p>トランザクションは 4 つの性質、<b>ACID</b> を保証します。</p>
      <table class="data"><tr><th>性質</th><th>意味</th></tr>
        <tr><td>原子性（Atomicity）</td><td>トランザクションのすべてが実行されるか、まったく実行されないかのどちらかである（ロールバックは途中までの処理を取り消す）</td></tr>
        <tr><td>一貫性（Consistency）</td><td>データベースをある正しい状態から別の正しい状態へ移します。終了後はすべての制約が成り立つ</td></tr>
        <tr><td>独立性（Isolation）</td><td>同時に動くトランザクションは、互いの未完了の変更を見ません。結果は 1 つずつ順に実行したときと同じになる</td></tr>
        <tr><td>永続性（Durability）</td><td>いったんコミットされた変更は、クラッシュや停電があっても残る（先にディスク上のログに書き込まれる）</td></tr></table>
      <p>独立性は<b>ロック</b>によって保たれます。2 人の係員が最後の 1 席を同時に予約しても、両方が成功してはなりません。これがないと、あるトランザクションの更新が別のトランザクションの更新を上書きしてしまいます（更新の消失）。</p>`,
    cam: { target: [ST.acid - 1.6, 1.4, 0], az: -6, el: 4, dist: 31 }, lit: 'achunk', look: {}, scene: 'acid',
    fig: "送金がロールバックされ、のちにコミットされる",
  },
];

const enrolOf = s => EN.rows[M.keysAt(M.U(s, 'title')).i];
export const PLATES = {
  tstudents: { text: "1 生徒につき 1 行。student_id は主キーで、同じ値をもつ生徒は 2 人といません。", facts: () => [['rows', S.rows.length], ['fields', S.cols.join(', ')]] },
  tenrol: { text: "生徒 1 人と科目 1 つの組につき 1 行。2 つの外部キーと成績をもちます。成績は、この組み合わせにだけ属する事実です。", facts: s => { const e = enrolOf(s); return [['rows', EN.rows.length], ["この行", `(${e[0]}, ${e[1]}, ${e[2]})`]]; } },
  tcourses: { text: "科目 1 つにつき 1 行。teacher_id は Teachers への外部キーです。", facts: () => [['rows', C.rows.length]] },
  tteachers: { text: "教員 1 人につき 1 行。各教室はここにだけ保存されます。", facts: () => [['rows', T.rows.length]] },
  tlinks: { text: "外部キーは、別の表の主キーの値をもちます。キーをたどると、短い行から全体像を組み立て直せます。", facts: s => { const e = enrolOf(s), c = M.course(e[1]); return [['student', M.student(e[0])[1]], ['course', c[1]], ['teacher', M.teacher(c[2])[1]]]; } },
  flatfile: { text: "フラットファイル。1 つの表にすべてが入っているので、教員についての事実が、その教員の出てくる行ごとに繰り返されます。", facts: () => [['rows', F.rows.length], ["1つの部屋のコピー", F.copies.length]] },
  flatcopies: { text: `${F.t} の科目の行はすべて、その教室を繰り返しもちます。変更するなら、すべてのコピーを変えなければなりません。`, facts: s => { const a = M.flatAt(M.U(s, 'flat')); return [['copies', F.copies.length], ['updated', Math.min(F.edited, Math.floor(a.done + 1e-9))], ['missed', a.clash > 0.5 ? F.missed.length : 0]]; } },
  flatrel: { text: "リレーショナル設計では、教室は Teachers に 1 回だけ保存されます。更新は 1 回で済み、矛盾は残りません。", facts: () => [["その部屋のコピー", 1]] },
  ptable: { text: "表（リレーション）。レコードが行、フィールドが列にあたります。下線のフィールドが主キーです。", facts: () => [['records', S.rows.length], ['fields', S.cols.length], ["主キー", 'student_id']] },
  precord: { text: "レコードは 1 行、フィールドは 1 列で、主キーが各レコードを識別します。", facts: s => { const a = M.partsAt(M.U(s, 'parts')); return [['showing', ["レコード", "野原", "主キー", "拒否された挿入"][a.k]]]; } },
  pnew: { text: `キー ${M.DUP[0]} がすでに使われている挿入。主キーは一意でなければならないので、DBMS は拒否します。`, facts: () => [["新しい行", M.DUP.join(', ')], ["すでにキーを保持しているのは", M.student(M.DUP[0])[1]]] },
  kstudents: { text: "student_id の外部キーが指す表。", facts: () => [["主キー", 'student_id']] },
  kenrol: { text: "2 つの外部キーが組になって複合主キーをなします。同じ組が 2 回現れることはありません。", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['key', `(${e[0]}, ${e[1]})`], ["重複しない組", new Set(EN.rows.map(r => `${r[0]}${r[1]}`)).size], ['rows', EN.rows.length]]; } },
  kcourses: { text: "course_id の外部キーが指す表。", facts: () => [["主キー", 'course_id']] },
  klinks: { text: "外部キーの値は、既存の主キーのどれかと一致しなければなりません。これが参照整合性です。", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['student_id', `${e[0]} → ${M.student(e[0])[1]}`], ['course_id', `${e[1]} → ${M.course(e[1])[1]}`]]; } },
  estudent: { text: "エンティティ：テーブル Students になる。", facts: () => [['attributes', S.cols.join(', ')]] },
  ecourse: { text: "エンティティ：テーブル Courses になる。", facts: () => [['attributes', C.cols.join(', ')]] },
  eenrol: { text: "連関（結合）エンティティ。1 つの多対多の関係を、2 つの一対多の関係に変えます。", facts: () => [['key', "(student_id, course_id)"], ["ここにある行", EN.rows.length]] },
  eteacher: { text: "エンティティ。1 人の教員が多くの科目を教えます。", facts: () => [['attributes', T.cols.join(', ')]] },
  elocker: { text: "一対一の関係。生徒 1 人にロッカー 1 つ、ロッカー 1 つに生徒 1 人が対応します。", facts: () => [['relationship', '1:1']] },
  elines: { text: "関係を表す線。棒は「一」の側、鳥の足（カラスの足）の記号は「多」の側を示します。", facts: s => [['Student–Course', M.erdAt(M.U(s, 'erd')).split > 0.5 ? "Enrolment で解消される" : 'M:N'], ['Teacher–Course', '1:M']] },
  ttable: { text: "スキーマは、各フィールドにデータ型を、表に制約を与えます。", facts: () => M.TYPES.map(([f, t, c]) => [f, `${t}, ${c}`]) },
  tnew: { text: "挿入のたびに、保存される前にすべての規則に照らして検査されます。", facts: s => { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return [['row', t.row.join(', ')], ['result', t.why]]; } },
  unf: { text: "1 つのセルの中のリストは繰り返し項目です。第 1 正規形では、各値に 1 行ずつ与えます。", facts: s => M.nf1At(M.U(s, 'nf1')).split > 0.5 ? [['rows', M.NF1.rows.length], ['key', "(student_id, course_id)"]] : [['rows', M.UNF.length], ["セル内の科目", "リスト"]] },
  nf2: { text: "複合キーの一部だけに従属するフィールドは、その一部をキーとする表に移します。コピーは 1 つにまとまります。", facts: () => [["生徒", `${M.NF2.students.length} rows`], ["Enrolments", `${M.NF2.enrol.length} rows`], ["Courses", `${M.NF2.courses.length} rows`], ["Ana の名前のコピー", `${M.nameCopies.nf1} → ${M.nameCopies.nf2}`]] },
  nf3: { text: "room はキーでないフィールド teacher_id に従属しています。これは推移的従属です。Teachers に移します。", facts: () => [["T1 の部屋のコピー", `${M.roomCopies.nf2} → ${M.roomCopies.nf3}`]] },
  sscan: { text: "WHERE はすべての行を調べ、条件が真の行だけが先へ進みます。", facts: s => { const a = M.selectAt(M.U(s, 'select')); return [["検査した行", Math.min(EN.rows.length, Math.floor(a.scan))], ['passing', M.SELECT.pass.slice(0, Math.floor(a.scan)).filter(Boolean).length]]; } },
  sresult: { text: "結果セット。条件を満たした行から選んだフィールドを、ORDER BY の順に並べたもの。", facts: () => [['rows', M.SELECT.out.length], ['first', M.SELECT.out[0].join(', ')]] },
  jstudents: { text: "結合が主キーによって取りにいく行。", facts: () => [['rows', S.rows.length]] },
  jenrol: { text: "CS の履修登録。それぞれ照合用の student_id をもちます。", facts: () => [["CS の行", M.JOIN.pairs.length]] },
  jresult: { text: "結果の各行は、生徒の名前と、その生徒の CS の成績を組み合わせたものです。", facts: s => [["ここまでの行", M.joinAt(M.U(s, 'join')).done]] },
  dtable: { text: "変更されるテーブル。", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['rows', a.k < 2 || a.ins > 0.5 ? S.rows.length + 1 : S.rows.length]]; } },
  dnew: { text: "INSERT で追加され、UPDATE で変更され、DELETE で削除される行。", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['statement', ['INSERT', 'UPDATE', 'DELETE'][a.k]], ['year', a.year]]; } },
  atable: { text: "グループ化される行。", facts: () => [['rows', EN.rows.length], ["AVG(grade) 全体", f2(M.AGG.all.avg)]] },
  agroups: { text: "科目ごとに 1 グループ。各グループは集計値の 1 行にまとめられます。HAVING は、その条件を満たさないグループを除きます。", facts: () => G.map(g => [g.c, `個数 ${g.count}、平均 ${f2(g.avg)}${g.keep ? '' : ' (dropped)'}`]) },
  vbase: { text: "基底表。行が実際に保存されている場所。", facts: s => [["Fay の CS の成績", M.viewAt(M.U(s, 'view')).base]] },
  vview: { text: "ビューが保存するのはクエリだけです。読み出すとクエリが実行されるので、いつも現在の基底表の内容が見えます。", facts: s => [["ビューでの Fay の成績", M.viewAt(M.U(s, 'view')).view], ["保存された行", 0]] },
  aacct: { text: "2 つの口座。送金は、両方を変更するか、どちらも変更しないかのどちらかでなければなりません。", facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['A', a.a], ['B', a.b], ['total', a.a + a.b]]; } },
  achunk: { text: `移動中の ${B.x}。COMMIT までは、変更をロールバックできます。`, facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['run', a.h ? 'committed' : "ロールバックされた"], ['amount', B.x]]; } },
};
