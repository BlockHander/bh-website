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
    kicker: "Capítulo 10 · IB Computer Science", title: "Bancos de dados", sub: "tabelas, chaves, normalização e SQL",
    body: `
      <p class="lede">Um banco de dados guarda cada fato uma só vez, em uma tabela a que ele pertence, e liga as tabelas por chaves, de modo que um programa possa fazer uma pergunta precisa e obter uma resposta consistente.</p>
      <p>A figura é um pequeno banco de dados escolar, usado ao longo de todo o capítulo: <b>Students</b>, <b>Courses</b>, <b>Teachers</b> e <b>Enrolments</b>, que registra qual aluno cursa qual disciplina e a nota (1–7). Uma matrícula de cada vez, suas chaves alcançam as outras tabelas, e uma frase inteira de informação é montada a partir de quatro linhas curtas.</p>
      <p>Este capítulo é para o tópico A3 de Ciência da Computação do IB: fundamentos de bancos de dados (A3.1), projeto de bancos de dados (A3.2) e programação de bancos de dados em SQL (A3.3). As três últimas páginas, funções de agregação, visões e transações, são apenas para HL. Todos os conjuntos de dados aqui são hipotéticos.</p>`,
    cam: { target: [ST.title - 0.45, 0.4, 0], az: -8, el: 6, dist: 37 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "Um banco de dados escolar",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "Por que um banco de dados?", sub: "dados, informação e uma cópia de cada fato",
    body: `
      <p class="lede"><b>Dados</b> são valores brutos (B12, 6, Sra. Rao); <b>informação</b> é o dado com significado em um contexto (“A Sra. Rao leciona na sala B12”). Um <b>banco de dados</b> é uma coleção organizada e persistente de dados relacionados, gerenciada por um <b>sistema gerenciador de banco de dados</b> (SGBD) que o armazena, responde a consultas, impõe regras e controla quem pode ler ou alterar o quê.</p>
      <p>À esquerda da figura está um <b>arquivo plano</b>: uma tabela larga, uma linha por matrícula. A sala da Sra. Rao é copiada em todas as linhas de seus cursos, ${F.copies.length} vezes. Essa repetição é a <b>redundância de dados</b>. Quando ela se muda para ${F.newRoom}, uma edição apressada altera ${F.edited} cópias e deixa ${F.missed.length} de fora: agora o arquivo diz duas coisas diferentes, uma perda de <b>consistência dos dados</b> (uma <i>anomalia de atualização</i>).</p>
      <p>Um <b>banco de dados relacional</b> guarda cada fato uma só vez. A sala dela fica em uma linha de Teachers; mudá-la é uma única atualização, e toda consulta que precisa dela vê o novo valor.</p>
      <p>As vantagens: menos redundância, consistência e integridade impostas pelo SGBD, muitos usuários ao mesmo tempo, segurança por direitos de acesso e uma linguagem de consulta. Os custos: esforço de projeto, um SGBD para executar e manter, e junções para remontar o que foi separado.</p>`,
    cam: { target: [ST.flat - 0.7, 0.4, 0], az: -8, el: 6, dist: 34 }, lit: 'flatcopies', look: {}, scene: 'flat',
    fig: "Um fato, seis cópias",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "Tabelas, registros e campos", sub: "e a chave primária",
    body: `
      <p class="lede">Um banco de dados relacional é um conjunto de <b>tabelas</b> (relações). Cada <b>registro</b> (linha, tupla) é uma coisa, um aluno; cada <b>campo</b> (coluna, atributo) é uma propriedade de todos os registros, o nome de cada aluno.</p>
      ${tbl(S.cols, S.rows, [0])}
      <p>A <b>chave primária</b> (sublinhada) é o campo, ou conjunto de campos, cujo valor identifica exatamente um registro. Ela deve ser <b>única</b> e <b>nunca nula</b> (vazia). Nomes são uma chave ruim, já que dois alunos podem ter o mesmo; um <code>student_id</code> gerado é uma boa chave.</p>
      <p>A figura ilumina um registro, depois um campo e depois a chave. Por fim, chega uma nova linha com <code>student_id</code> ${M.DUP[0]}: essa chave já pertence a ${M.student(M.DUP[0])[1]}, então o SGBD recusa a inserção. Isso é a <b>integridade de entidade</b>.</p>
      <p>Uma <b>chave candidata</b> é qualquer conjunto de campos que poderia servir de chave primária; uma <b>chave secundária</b> é um campo usado para buscar ou ordenar que não precisa ser único (como <code>name</code>).</p>`,
    cam: { target: [ST.parts - 1.0, 0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'precord', look: {}, scene: 'parts',
    fig: "Registros, campos, a chave",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "Chaves estrangeiras e compostas", sub: "como as tabelas apontam umas para as outras",
    body: `
      <p class="lede">Uma <b>chave estrangeira</b> é um campo de uma tabela cujos valores devem corresponder à chave primária de outra tabela. É assim que um banco de dados relacional liga linhas sem copiá-las.</p>
      <p>Em Enrolments, <code>student_id</code> é uma chave estrangeira para Students e <code>course_id</code> uma chave estrangeira para Courses. A figura percorre as ${EN.rows.length} matrículas: as chaves de cada uma alcançam o único aluno e o único curso que elas nomeiam.</p>
      <p>Nenhum dos campos é único em Enrolments: o aluno 101 aparece duas vezes, CS ${EN.rows.filter(r => r[1] === 'CS').length} vezes. Mas o <i>par</i> (<code>student_id</code>, <code>course_id</code>) é único, então é a chave primária. Uma chave formada por dois ou mais campos é uma <b>chave composta</b> (também chamada de chave combinada ou concatenada).</p>
      <p><b>Integridade referencial</b>: todo valor de chave estrangeira deve existir como chave primária na tabela para a qual aponta. O SGBD recusa uma matrícula em um curso que não existe e recusa (ou propaga) a exclusão de um curso que ainda é citado por matrículas.</p>`,
    cam: { target: [ST.keys - 0.5, 0.5, 0], az: -8, el: 6, dist: 35 }, lit: 'klinks', look: {}, scene: 'keys',
    fig: "Chaves que apontam",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "Relacionamentos e diagramas ER", sub: "um para um, um para muitos, muitos para muitos",
    body: `
      <p class="lede">Um <b>diagrama entidade-relacionamento</b> (DER) desenha cada entidade (algo que o banco de dados armazena, que vira uma tabela) como uma caixa e cada relacionamento como uma linha cujas pontas mostram quantos: uma barra para <b>um</b>, um pé de galinha para <b>muitos</b>.</p>
      <table class="data"><tr><th>relacionamento</th><th>tipo</th><th>significado</th></tr>${M.REL.map(([a, b, t, m]) => `<tr><td>${a} – ${b}</td><td>${t}</td><td>${m}</td></tr>`).join('')}</table>
      <p>Alunos e cursos são <b>muitos-para-muitos</b> (M:N): um aluno cursa vários cursos e um curso tem vários alunos. Uma tabela relacional não consegue guardar isso diretamente; uma linha só pode ter um valor de chave estrangeira por campo. Por isso a figura substitui a linha M:N por uma <b>entidade de ligação</b> (tabela associativa), Enrolment, ligada a cada lado por uma linha um-para-muitos. Sua chave é o par de chaves estrangeiras, e ela é o lugar natural para fatos sobre o par, como a nota.</p>
      <p>Um DER pertence ao <b>esquema conceitual</b> (o que os dados significam). O <b>esquema lógico</b> o transforma em tabelas, campos, chaves e tipos; o <b>esquema físico</b> é como o SGBD os armazena em disco (arquivos, índices).</p>`,
    cam: { target: [ST.erd, 0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'elines', look: {}, scene: 'erd',
    fig: "Resolvendo muitos para muitos",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "Tipos de dados e integridade", sub: "cada campo com um tipo, cada tabela com suas regras",
    body: `
      <p class="lede">Cada campo tem um <b>tipo de dado</b>, que define o que ele pode conter e como é armazenado e comparado. Tipos SQL comuns: <code>INTEGER</code>, <code>DECIMAL(p, s)</code> ou <code>REAL</code> para números, <code>CHAR(n)</code> (comprimento fixo) e <code>VARCHAR(n)</code> (até n caracteres) para texto, <code>DATE</code>/<code>TIME</code> e <code>BOOLEAN</code>.</p>
      <p>A tabela é definida, com suas regras, na <b>linguagem de definição de dados</b> (DDL):</p>
      ${code(["CREATE TABLE Enrolments (", "  student_id INTEGER REFERENCES Students(student_id),", "  course_id  CHAR(2) REFERENCES Courses(course_id),", "  grade      INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 7),", "  PRIMARY KEY (student_id, course_id)", ');'])}
      <p>A figura tenta ${M.TRIES.length} inserções. A (${M.TRIES[0].row.join(', ')}) passa em todas as regras. A (${M.TRIES[1].row.join(', ')}) falha no <code>CHECK</code> (uma regra de <b>validação</b>); a (${M.TRIES[2].row.join(', ')}) cita um curso que não existe (integridade referencial); a (${M.TRIES[3].row.join(', ')}) coloca texto em um campo <code>INTEGER</code>.</p>
      <p><b>Integridade de dados</b> é os dados estarem corretos e consistentes. As restrições a protegem: tipos, <code>NOT NULL</code>, <code>UNIQUE</code>, <code>CHECK</code>, chaves primárias (integridade de entidade) e chaves estrangeiras (integridade referencial). A validação verifica se os dados são razoáveis, não se são verdadeiros: uma nota 5 digitada para um aluno que tirou 6 passa em todas as regras.</p>`,
    cam: { target: [ST.types + 0.6, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'tnew', look: {}, scene: 'types',
    fig: "Inserções verificadas por regras",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "Primeira forma normal", sub: "um valor por célula",
    body: `
      <p class="lede">A <b>normalização</b> organiza as tabelas para remover a redundância, um passo (forma normal) de cada vez. Cada passo corrige um tipo de dependência.</p>
      <p>Sem normalização, os cursos de um aluno ficam em uma célula como uma lista: o de Ana é “${M.UNF[0].cs.join(', ')}”. Isso é um <b>grupo repetitivo</b>. Não é fácil pesquisá-lo, contá-lo nem associar uma nota a cada curso.</p>
      <p>Uma tabela está na <b>primeira forma normal</b> (1FN) quando todo campo contém um único valor atômico, não há grupos repetitivos e todo registro é único (tem uma chave primária). A figura desdobra cada lista em uma linha por curso: ${M.UNF.length} linhas se tornam ${M.NF1.rows.length}. Nenhum campo isolado é único agora, então a chave é a composta (<code>student_id</code>, <code>course_id</code>).</p>
      <p>A tabela em 1FN usada nas duas próximas páginas, com o professor e a sala de cada curso:</p>
      ${tbl(M.NF1.cols, M.NF1.rows.slice(0, 4).concat([['…', '…', '…', '…', '…', '…']]), [0, 2])}
      <p>Ela tem ${M.NF1.rows.length} linhas × ${M.NF1.cols.length} campos = ${M.NF1.cells} células, e ainda muita repetição: o nome de Ana ${M.nameCopies.nf1} vezes, a sala do professor T1 ${M.roomCopies.nf1} vezes.</p>`,
    cam: { target: [ST.nf1 + 0.6, 0.6, 0], az: -8, el: 6, dist: 30 }, lit: 'unf', look: {}, scene: 'nf1',
    fig: "Uma lista desdobrada em linhas",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "Segunda forma normal", sub: "todo campo depende da chave inteira",
    body: `
      <p class="lede">Uma tabela está na <b>segunda forma normal</b> (2FN) quando está na 1FN e todo campo não chave depende da chave primária <b>inteira</b>, e não apenas de parte dela. Só uma chave composta pode ter partes, então uma tabela em 1FN com chave de um único campo já está em 2FN.</p>
      <p>Na tabela em 1FN, a chave é (<code>student_id</code>, <code>course_id</code>). Verifique cada campo não chave:</p>
      <table class="data"><tr><th>campo</th><th>depende de</th><th>então</th></tr>
        <tr><td>name</td><td>apenas student_id</td><td>parcial: vai para Students</td></tr>
        <tr><td>teacher_id, room</td><td>apenas course_id</td><td>parcial: vão para Courses</td></tr>
        <tr><td>grade</td><td>ambos</td><td>fica em Enrolments</td></tr></table>
      <p>A figura envia cada célula para sua nova tabela, e as cópias se fundem: Students tem ${M.NF2.students.length} linhas, Courses ${M.NF2.courses.length}, Enrolments mantém ${M.NF2.enrol.length}. O nome de Ana é armazenado ${M.nameCopies.nf2} vez em vez de ${M.nameCopies.nf1}; a sala de T1, ${M.roomCopies.nf2} vezes em vez de ${M.roomCopies.nf1}.</p>
      <p>Dividir assim é <b>sem perdas</b>: unir as três tabelas por suas chaves devolve todas as linhas da original.</p>`,
    cam: { target: [ST.nf2, 0.6, 0], az: -8, el: 6, dist: 34 }, lit: 'nf2', look: {}, scene: 'nf2',
    fig: "Dependências parciais removidas",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "Terceira forma normal", sub: "nenhum campo depende de outro campo não chave",
    body: `
      <p class="lede">Uma tabela está na <b>terceira forma normal</b> (3FN) quando está na 2FN e não tem <b>dependência transitiva</b>: nenhum campo não chave depende de outro campo não chave. Informalmente, todo campo não chave depende “da chave, da chave inteira e de nada além da chave”.</p>
      <p>Courses depois da 2FN ainda tem uma: <code>course_id</code> → <code>teacher_id</code> → <code>room</code>. Uma sala pertence a um professor, não a um curso, então a sala de T1 é armazenada uma vez por curso que ela leciona (${M.roomCopies.nf2} vezes). A figura move <code>room</code> para uma nova tabela Teachers, com chave <code>teacher_id</code>, que permanece em Courses como chave estrangeira. A sala de T1 agora é armazenada ${M.roomCopies.nf3} vez.</p>
      <p>O resultado, em 3FN:</p>
      ${tbl(['student_id', 'name'], M.NF2.students.slice(0, 2).concat([['…', '…']]), [0])}
      ${tbl(['course_id', 'teacher_id'], M.NF3.courses, [0])}
      ${tbl(['teacher_id', 'room'], M.NF3.teachers, [0])}
      <p>mais Enrolments (<u>student_id</u>, <u>course_id</u>, grade). A <b>desnormalização</b> volta deliberadamente um passo, armazenando uma cópia para evitar uma junção cara em um sistema de muita leitura (um relatório ou um data warehouse), ao preço de manter as cópias consistentes.</p>`,
    cam: { target: [ST.nf3, 0.9, 0], az: -8, el: 6, dist: 27 }, lit: 'nf3', look: {}, scene: 'nf3',
    fig: "Uma dependência transitiva removida",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "SELECT, WHERE, ORDER BY", sub: "fazendo uma pergunta a uma tabela",
    body: `
      <p class="lede">O <b>SQL</b> (Structured Query Language) tem uma parte <b>DDL</b>, que define a estrutura (<code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>), e uma parte <b>DML</b>, que consulta e altera os dados (<code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>).</p>
      ${code(M.SELECT)}
      <p><code>FROM</code> nomeia a tabela; <code>WHERE</code> mantém apenas as linhas para as quais a condição é verdadeira; <code>SELECT</code> lista os campos a retornar; <code>ORDER BY … DESC</code> as ordena, da maior para a menor (<code>ASC</code>, o padrão, é da menor para a maior). A figura testa todas as ${EN.rows.length} linhas; ${M.SELECT.out.length} passam e saem ordenadas:</p>
      ${tbl(['student_id', 'grade'], M.SELECT.out)}
      <p>As condições se combinam com <code>AND</code>, <code>OR</code>, <code>NOT</code> e comparam com <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>BETWEEN</code>, <code>IN (…)</code> e <code>LIKE</code> (com <code>%</code> para qualquer sequência de caracteres: <code>name LIKE 'C%'</code>). <code>SELECT *</code> retorna todos os campos; <code>SELECT DISTINCT</code> elimina linhas duplicadas.</p>
      <p>No Python, com o módulo padrão <code>sqlite3</code> (um marcador <code>?</code> mantém o valor fora do texto SQL, o que bloqueia a injeção de SQL):</p>
      ${code(M.PY)}
      <p>No Java, a mesma consulta é executada por JDBC, com um <code>PreparedStatement</code> e seu <code>setString(1, "CS")</code>, e as linhas são lidas de um <code>ResultSet</code>.</p>`,
    cam: { target: [ST.select - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'sresult', look: {}, scene: 'select',
    fig: "Linhas percorrendo uma consulta",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "Juntando tabelas", sub: "casando uma chave estrangeira com sua chave primária",
    body: `
      <p class="lede">Dados normalizados ficam divididos entre tabelas; uma <b>junção</b> (join) os reúne para uma consulta ao casar linhas cujas chaves são iguais.</p>
      ${code(M.JOIN)}
      <p>Para cada matrícula em CS, o SGBD encontra o aluno cujo <code>student_id</code> é igual ao da matrícula e monta uma linha de resultado com campos de ambos. A figura desenha cada correspondência:</p>
      ${tbl(['name', 'grade'], M.JOIN.out)}
      <p>Os campos são escritos <code>Table.field</code> quando as duas tabelas têm um campo com esse nome. Esta é uma <b>junção interna</b> (inner join): linhas sem correspondência do outro lado (um aluno sem matrícula em CS) ficam de fora.</p>
      <p>O mesmo resultado poderia ser escrito com as duas tabelas no <code>FROM</code> e a correspondência no <code>WHERE</code>: <code>FROM Students, Enrolments WHERE Students.student_id = Enrolments.student_id AND …</code>. Esquecer a condição de correspondência combina cada linha com todas as outras: ${S.rows.length} × ${EN.rows.length} = ${S.rows.length * EN.rows.length} linhas, quase todas sem sentido.</p>`,
    cam: { target: [ST.join - 1.4, 1.2, 0], az: -6, el: 4, dist: 35 }, lit: 'jresult', look: {}, scene: 'join',
    fig: "Uma junção, par por par",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "INSERT, UPDATE, DELETE", sub: "alterando os dados",
    body: `
      <p class="lede">Três instruções DML alteram o que uma tabela contém. A figura as executa em sequência em Students:</p>
      ${code(M.DML)}
      <p><code>INSERT INTO … VALUES (…)</code> adiciona uma linha (${S.rows.length} linhas se tornam ${M.DML.rowsAfter[0]}); os valores devem satisfazer todas as restrições. <code>UPDATE … SET … WHERE</code> altera campos em todas as linhas que o <code>WHERE</code> seleciona: aqui, uma. <code>DELETE FROM … WHERE</code> remove todas as linhas correspondentes (de volta a ${M.DML.rowsAfter[2]}).</p>
      <p>O <code>WHERE</code> é a parte perigosa. <code>UPDATE Students SET year = 12;</code> sem <code>WHERE</code> altera todas as ${S.rows.length + 1} linhas, e <code>DELETE FROM Students;</code> esvazia a tabela. Usar a chave primária como critério altera exatamente uma linha.</p>
      <p>Excluir um aluno que ainda tem matrículas deixaria chaves estrangeiras apontando para o nada; a integridade referencial faz o SGBD recusar a exclusão ou, se a chave foi declarada com <code>ON DELETE CASCADE</code>, excluir as matrículas também.</p>`,
    cam: { target: [ST.dml - 1.0, 1.0, 0], az: -6, el: 4, dist: 33 }, lit: 'dnew', look: {}, scene: 'dml',
    fig: "Uma linha adicionada, alterada, removida",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: "Funções de agregação", sub: "COUNT, SUM, AVG, GROUP BY, HAVING",
    body: `
      <p class="lede">Uma <b>função de agregação</b> reduz muitas linhas a um valor: <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MAX</code>, <code>MIN</code>. Sobre todo o Enrolments, <code>COUNT(*)</code> é ${M.AGG.all.count}, <code>SUM(grade)</code> é ${M.AGG.all.sum} e <code>AVG(grade)</code> é ${f2(M.AGG.all.avg)}.</p>
      ${code(M.AGG)}
      <p><code>GROUP BY course_id</code> separa as linhas em um grupo por curso; cada agregação é então calculada por grupo, dando uma linha de resumo cada. <code>HAVING</code> filtra <i>grupos</i>, depois da agregação, assim como <code>WHERE</code> filtra <i>linhas</i> antes dela.</p>
      <table class="data"><tr><th>course_id</th><th>notas</th><th>COUNT(*)</th><th>SUM</th><th>AVG(grade)</th><th>HAVING COUNT(*) ≥ ${M.AGG.min}</th></tr>
        ${G.map(g => `<tr><td>${g.c}</td><td>${g.grades.join(', ')}</td><td>${g.count}</td><td>${g.sum}</td><td>${f2(g.avg)}</td><td>${g.keep ? 'kept' : 'dropped'}</td></tr>`).join('')}</table>
      <p>Assim, a consulta retorna ${M.AGG.out.length} linhas. Uma condição sobre uma agregação (<code>COUNT(*) &gt;= 3</code>) não pode ir no <code>WHERE</code>, porque os grupos ainda não existem quando o <code>WHERE</code> é executado.</p>`,
    cam: { target: [ST.agg - 0.4, 1.0, 0], az: -6, el: 4, dist: 35 }, lit: 'agroups', look: {}, scene: 'agg',
    fig: "Linhas agrupadas e resumidas",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: 'Views', sub: "uma consulta salva que parece uma tabela",
    body: `
      <p class="lede">Uma <b>visão</b> (view) é uma consulta nomeada e armazenada. Ela é lida como uma tabela, mas não guarda linhas próprias: a cada uso, o SGBD executa sua consulta sobre as tabelas base.</p>
      ${code(M.VIEW)}
      <p>Depois disso, <code>SELECT * FROM CSGrades ORDER BY grade DESC;</code> funciona como uma consulta a uma tabela. Na figura, a nota de Fay é alterada na tabela base, de ${VW.from} para ${VW.to}; a visão, sendo a consulta, mostra ${VW.to} na próxima vez que for lida. Nada precisa ser copiado nem mantido em sincronia.</p>
      <p>As visões são usadas para:</p>
      <ul><li><b>simplificar</b> uma junção complexa de que muitos usuários precisam em um único nome;</li>
        <li><b>proteger</b> dados: um usuário pode receber acesso à visão e não às tabelas, de modo que vê ${VW.cols} campos escolhidos e apenas as linhas de CS, nunca os outros ${VW.hidden} campos;</li>
        <li><b>manter os programas funcionando</b> quando as tabelas por baixo deles são reestruturadas.</li></ul>
      <p>Uma <b>visão materializada</b> armazena seu resultado, por velocidade, e precisa ser atualizada quando os dados base mudam.</p>`,
    cam: { target: [ST.view - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'vview', look: {}, scene: 'view',
    fig: "Uma view acompanha a sua tabela base",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: "Transações e ACID", sub: "tudo ou nada",
    body: `
      <p class="lede">Uma <b>transação</b> é um grupo de operações que o SGBD trata como uma só unidade. Transferir ${B.x} da conta A para a conta B são duas atualizações; se parar na metade, o dinheiro some.</p>
      ${code(M.TXN)}
      <p>Na primeira execução da figura, o sistema falha depois do débito. O SGBD faz o <b>rollback</b> (desfaz a transação): A volta a ${B.a}, como se nada tivesse acontecido. Na segunda execução, as duas atualizações terminam e o <code>COMMIT</code> as torna permanentes: A ${B.a - B.x}, B ${B.b + B.x}. O total é ${B.total} antes e depois; só dentro da transação inacabada ele é ${B.total - B.x}.</p>
      <p>As transações garantem quatro propriedades, o <b>ACID</b>:</p>
      <table class="data"><tr><th>propriedade</th><th>significa</th></tr>
        <tr><td>Atomicidade</td><td>a transação acontece inteira ou não acontece (o rollback desfaz uma transação parcial)</td></tr>
        <tr><td>Consistência</td><td>leva o banco de dados de um estado válido a outro; todas as restrições valem depois dela</td></tr>
        <tr><td>Isolamento</td><td>transações concorrentes não enxergam as alterações inacabadas umas das outras; o resultado é como se rodassem uma de cada vez</td></tr>
        <tr><td>Durabilidade</td><td>depois do commit, a alteração sobrevive a uma falha ou a uma queda de energia (ela é gravada antes em um log no disco)</td></tr></table>
      <p>O isolamento é garantido com <b>bloqueios</b> (locks): dois atendentes reservando o último assento ao mesmo tempo não podem ter sucesso os dois. Sem ele, a atualização de uma transação pode sobrescrever a de outra (uma atualização perdida).</p>`,
    cam: { target: [ST.acid - 1.6, 1.4, 0], az: -6, el: 4, dist: 31 }, lit: 'achunk', look: {}, scene: 'acid',
    fig: "Uma transferência, desfeita e depois confirmada",
  },
];

const enrolOf = s => EN.rows[M.keysAt(M.U(s, 'title')).i];
export const PLATES = {
  tstudents: { text: "Uma linha por aluno. student_id é a chave primária: dois alunos não compartilham a mesma.", facts: () => [['rows', S.rows.length], ['fields', S.cols.join(', ')]] },
  tenrol: { text: "Uma linha por aluno por curso. Ela guarda duas chaves estrangeiras e a nota, o único fato que pertence ao par.", facts: s => { const e = enrolOf(s); return [['rows', EN.rows.length], ["esta linha", `(${e[0]}, ${e[1]}, ${e[2]})`]]; } },
  tcourses: { text: "Uma linha por curso; teacher_id é uma chave estrangeira para Teachers.", facts: () => [['rows', C.rows.length]] },
  tteachers: { text: "Uma linha por professor. Cada sala é guardada aqui e em nenhum outro lugar.", facts: () => [['rows', T.rows.length]] },
  tlinks: { text: "Uma chave estrangeira guarda o valor da chave primária de outra tabela. Seguindo as chaves, reconstrói-se o quadro completo a partir de linhas curtas.", facts: s => { const e = enrolOf(s), c = M.course(e[1]); return [['student', M.student(e[0])[1]], ['course', c[1]], ['teacher', M.teacher(c[2])[1]]]; } },
  flatfile: { text: "Um arquivo plano: uma tabela guarda tudo, então os fatos sobre os professores se repetem em toda linha que os menciona.", facts: () => [['rows', F.rows.length], ["cópias de uma sala", F.copies.length]] },
  flatcopies: { text: `Toda linha dos cursos de ${F.t} repete a sala dela. Se você a mudar, todas as cópias também precisam mudar.`, facts: s => { const a = M.flatAt(M.U(s, 'flat')); return [['copies', F.copies.length], ['updated', Math.min(F.edited, Math.floor(a.done + 1e-9))], ['missed', a.clash > 0.5 ? F.missed.length : 0]]; } },
  flatrel: { text: "Em um projeto relacional, a sala é guardada uma só vez, em Teachers. Uma atualização, e nada fica inconsistente.", facts: () => [["cópias da sala", 1]] },
  ptable: { text: "Uma tabela (relação): registros como linhas, campos como colunas. O campo sublinhado é a chave primária.", facts: () => [['records', S.rows.length], ['fields', S.cols.length], ["chave primária", 'student_id']] },
  precord: { text: "Um registro é uma linha; um campo é uma coluna; a chave primária identifica cada registro.", facts: s => { const a = M.partsAt(M.U(s, 'parts')); return [['showing', ["um registro", "a field", "a chave primária", "uma inserção recusada"][a.k]]]; } },
  pnew: { text: `Uma inserção cuja chave, ${M.DUP[0]}, já está em uso. Uma chave primária deve ser única, por isso o SGBD a recusa.`, facts: () => [["nova linha", M.DUP.join(', ')], ["chave já usada por", M.student(M.DUP[0])[1]]] },
  kstudents: { text: "A tabela para a qual aponta uma chave estrangeira student_id.", facts: () => [["chave primária", 'student_id']] },
  kenrol: { text: "Duas chaves estrangeiras que, juntas, formam a chave primária composta: nenhum par aparece duas vezes.", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['key', `(${e[0]}, ${e[1]})`], ["pares distintos", new Set(EN.rows.map(r => `${r[0]}${r[1]}`)).size], ['rows', EN.rows.length]]; } },
  kcourses: { text: "A tabela para a qual aponta uma chave estrangeira course_id.", facts: () => [["chave primária", 'course_id']] },
  klinks: { text: "Cada valor de chave estrangeira deve corresponder a uma chave primária existente: integridade referencial.", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['student_id', `${e[0]} → ${M.student(e[0])[1]}`], ['course_id', `${e[1]} → ${M.course(e[1])[1]}`]]; } },
  estudent: { text: "Uma entidade: vira a tabela Students.", facts: () => [['attributes', S.cols.join(', ')]] },
  ecourse: { text: "Uma entidade: vira a tabela Courses.", facts: () => [['attributes', C.cols.join(', ')]] },
  eenrol: { text: "Uma entidade de ligação (associativa). Ela transforma um relacionamento muitos-para-muitos em dois relacionamentos um-para-muitos.", facts: () => [['key', "(student_id, course_id)"], ["linhas aqui", EN.rows.length]] },
  eteacher: { text: "Uma entidade: um professor leciona muitos cursos.", facts: () => [['attributes', T.cols.join(', ')]] },
  elocker: { text: "Um relacionamento um-para-um: cada aluno tem um armário e cada armário, um aluno.", facts: () => [['relationship', '1:1']] },
  elines: { text: "Linhas de relacionamento. Uma barra marca a ponta do “um”, um pé de galinha marca a ponta do “muitos”.", facts: s => [['Student–Course', M.erdAt(M.U(s, 'erd')).split > 0.5 ? "resolvido por Enrolment" : 'M:N'], ['Teacher–Course', '1:M']] },
  ttable: { text: "O esquema dá a cada campo um tipo e à tabela suas restrições.", facts: () => M.TYPES.map(([f, t, c]) => [f, `${t}, ${c}`]) },
  tnew: { text: "Cada inserção é verificada contra todas as regras antes de ser armazenada.", facts: s => { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return [['row', t.row.join(', ')], ['result', t.why]]; } },
  unf: { text: "Uma lista dentro de uma célula é um grupo repetitivo. A 1FN dá a cada valor a sua própria linha.", facts: s => M.nf1At(M.U(s, 'nf1')).split > 0.5 ? [['rows', M.NF1.rows.length], ['key', "(student_id, course_id)"]] : [['rows', M.UNF.length], ["cursos em uma célula", "uma lista"]] },
  nf2: { text: "Os campos que dependem de apenas parte da chave composta vão para uma tabela cuja chave é essa parte. As cópias se fundem.", facts: () => [["Alunos", `${M.NF2.students.length} rows`], ["Enrolments", `${M.NF2.enrol.length} rows`], ["Courses", `${M.NF2.courses.length} rows`], ["cópias do nome da Ana", `${M.nameCopies.nf1} → ${M.nameCopies.nf2}`]] },
  nf3: { text: "room depende de teacher_id, um campo que não é chave: uma dependência transitiva. Ela vai para Teachers.", facts: () => [["cópias da sala de T1", `${M.roomCopies.nf2} → ${M.roomCopies.nf3}`]] },
  sscan: { text: "WHERE testa cada linha; só seguem as linhas em que a condição é verdadeira.", facts: s => { const a = M.selectAt(M.U(s, 'select')); return [["linhas testadas", Math.min(EN.rows.length, Math.floor(a.scan))], ['passing', M.SELECT.pass.slice(0, Math.floor(a.scan)).filter(Boolean).length]]; } },
  sresult: { text: "O conjunto de resultados: os campos escolhidos das linhas aprovadas, ordenados por ORDER BY.", facts: () => [['rows', M.SELECT.out.length], ['first', M.SELECT.out[0].join(', ')]] },
  jstudents: { text: "As linhas que a junção busca, pela chave primária.", facts: () => [['rows', S.rows.length]] },
  jenrol: { text: "As matrículas em CS, cada uma com o student_id para a correspondência.", facts: () => [["linhas de CS", M.JOIN.pairs.length]] },
  jresult: { text: "Cada linha do resultado combina o nome de um aluno com a nota desse aluno em CS.", facts: s => [["linhas até agora", M.joinAt(M.U(s, 'join')).done]] },
  dtable: { text: "A tabela que está sendo alterada.", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['rows', a.k < 2 || a.ins > 0.5 ? S.rows.length + 1 : S.rows.length]]; } },
  dnew: { text: "A linha adicionada por INSERT, alterada por UPDATE e removida por DELETE.", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['statement', ['INSERT', 'UPDATE', 'DELETE'][a.k]], ['year', a.year]]; } },
  atable: { text: "As linhas que serão agrupadas.", facts: () => [['rows', EN.rows.length], ["AVG(grade) geral", f2(M.AGG.all.avg)]] },
  agroups: { text: "Um grupo por curso; cada um se reduz a uma linha de agregados. HAVING descarta os grupos que não passam no seu teste.", facts: () => G.map(g => [g.c, `count ${g.count}, avg ${f2(g.avg)}${g.keep ? '' : ' (dropped)'}`]) },
  vbase: { text: "A tabela base: onde as linhas realmente são armazenadas.", facts: s => [["Nota de Fay em CS", M.viewAt(M.U(s, 'view')).base]] },
  vview: { text: "A visão (view) guarda apenas a sua consulta. Lê-la executa a consulta, então ela sempre mostra a tabela base como está agora.", facts: s => [["Nota de Fay na view", M.viewAt(M.U(s, 'view')).view], ["linhas armazenadas", 0]] },
  aacct: { text: "Duas contas. Uma transferência deve alterar as duas ou nenhuma.", facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['A', a.a], ['B', a.b], ['total', a.a + a.b]]; } },
  achunk: { text: `O valor ${B.x} em trânsito. Até o COMMIT, a alteração pode ser desfeita.`, facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['run', a.h ? 'committed' : "desfeito"], ['amount', B.x]]; } },
};
