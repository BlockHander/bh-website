// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const n0 = M.N0, pc = v => `${Math.round(v * 100)}%`, f2 = v => v.toFixed(2);
const S = M.SCALE, D = M.DOCS, K = M.KV, G = M.G, C = M.COL, P = M.SP, W = M.WH, T = M.ETL, Cu = M.CUBE, Mi = M.MINE, Sh = M.SHARD, Cp = M.CAP;

export const PAGES = [
  {
    kicker: "Capítulo 12 · IB Computer Science HL", title: "Além dos bancos de dados relacionais", sub: "NoSQL, data warehouses e dados distribuídos",
    body: `
<p class="lede">As tabelas relacionais servem à maioria dos dados. Mas um serviço da web com cem milhões de usuários, uma rede social ou dez anos de vendas a analisar podem exigir dados guardados em outros formatos, em muitas máquinas ao mesmo tempo.</p>
<p>A figura mostra um cliente guardado de quatro maneiras: como um valor sob uma chave, como um documento aninhado, em colunas agrupadas em famílias e como um nó em um grafo. Cada formato torna rápidas algumas perguntas e lentas outras.</p>
<p>Este capítulo é para o IB Computer Science A3.4 (HL): bancos de dados alternativos, data warehouses e a análise que eles permitem (OLAP, ETL, mineração de dados), e bancos de dados distribuídos e seus compromissos. Todos os conjuntos de dados são hipotéticos.</p>`,
    cam: { target: [ST.title, -0.3, 0], az: -8, el: 6, dist: 35 }, lit: 't1', look: {}, scene: 'title',
    fig: "Um cliente, quatro formatos",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Os limites dos bancos de dados relacionais", sub: "escalar para cima e escalar para fora",
    body: `
<p class="lede">Um SGBD relacional foi projetado para rodar em um só servidor e manter todas as transações ACID. Em escala muito grande, esse projeto esbarra em três limites.</p>
<p><b>Escalabilidade.</b> Na figura, a demanda dobra de ${n0(S.demand[0])} para ${n0(S.demand.at(-1))} requisições por segundo. <b>Escalar para cima</b> (escalabilidade vertical) compra um servidor maior, mas até o maior tem um teto, aqui ${n0(S.big)}: com ${n0(S.demand.at(-1))} ele recusa ${n0(S.dropped.at(-1))} por segundo. <b>Escalar para fora</b> (escalabilidade horizontal) acrescenta servidores comuns de ${n0(S.node)} cada um, ${S.out.join(', ')} deles conforme a demanda cresce, sem teto, mas com mais máquinas para coordenar.</p>
<p><b>Junções entre máquinas.</b> Quando as tabelas estão divididas entre muitos servidores, uma junção precisa reunir linhas pela rede, e manter transações ACID entre servidores é lento.</p>
<p><b>Um esquema fixo.</b> Toda linha de uma tabela tem os mesmos campos; mudar a estrutura de uma tabela enorme é uma operação grande. Dados que variam de registro para registro, ou que chegam em formatos novos, se encaixam mal.</p>
<p>Os bancos de dados <b>NoSQL</b> (“not only SQL”, ou “não apenas SQL”) relaxam algumas dessas limitações: esquema flexível ou inexistente, dados guardados juntos para dispensar junções e projetos feitos para escalar para fora. A maioria abre mão de alguma consistência ou capacidade de consulta para isso.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 6, dist: 29 }, lit: 'scaleout', look: {}, scene: 'scale',
    fig: "Um servidor grande, ou muitos",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Bancos de dados de documentos", sub: "registros aninhados e autodescritivos",
    body: `
<p class="lede">Um <b>banco de dados de documentos</b> (como o MongoDB) guarda cada registro como um <b>documento</b>, em geral JSON: campos e valores, que podem aninhar listas e outros documentos. Os documentos são agrupados em coleções, e dois documentos de uma mesma coleção não precisam ter os mesmos campos.</p>
${code(D.json)}
<p>Os pedidos de Ana estão <b>incorporados</b> ao documento dela, então ler um cliente com todos os seus pedidos é uma única busca, não uma junção. Na figura, Ben tem telefone e não tem e-mail nem pedidos; Cai tem um campo <code>vip</code> que mais ninguém tem (${D.fields.join(', ')} campos no nível superior). A consulta <code>find({ "orders.items": "ink" })</code> entra nas listas aninhadas e encontra ${D.filter(d => d.orders.some(o => o.items.includes('ink'))).length} clientes.</p>
<p>Em Python, um documento é um dicionário, e <code>doc["orders"][0]["total"]</code> vale ${D[0].orders[0].total}; em Java, um <code>Map&lt;String, Object&gt;</code> ou uma classe para cada tipo de documento.</p>
<p>Servem para: catálogos de produtos, conteúdo, perfis de usuário, dados cujo formato varia. Custos: dados duplicados entre documentos (o nome de um produto copiado em todo pedido) e consultas que relacionam muitos documentos são mais difíceis do que as junções do SQL.</p>`,
    cam: { target: [ST.doc - 0.4, 0.0, 0], az: -8, el: 6, dist: 30 }, lit: 'nested', look: {}, scene: 'doc',
    fig: "Documentos com pedidos aninhados",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Armazenamentos chave–valor", sub: "uma chave, um valor, encontrado de imediato",
    body: `
<p class="lede">Um <b>armazenamento chave–valor</b> (como o Redis ou o DynamoDB) é o modelo NoSQL mais simples: um enorme dicionário. Cada valor é guardado sob uma chave única, e as únicas operações são <code>PUT(key, value)</code>, <code>GET(key)</code> e <code>DELETE(key)</code>. O armazenamento não olha dentro dos valores.</p>
<p>A busca é rápida porque uma <b>função hash</b> converte a chave diretamente em uma posição. Na figura, o hash é a soma dos códigos dos caracteres da chave, e o balde é essa soma mod ${K.buckets}:</p>
<table class="data"><tr><th>chave</th><th>hash</th><th>balde</th></tr>${K.keys.map((k, i) => `<tr><td>${k}</td><td>${K.h[i]}</td><td>${K.b[i]}</td></tr>`).join('')}</table>
<p>Assim, <code>GET ${K.keys[3]}</code> vai direto ao balde ${K.b[3]}, sem procurar nos outros: em média, um número constante de passos, não importa quantas chaves haja. Duas chaves podem cair no mesmo balde (uma <b>colisão</b>, aqui ${K.keys.filter((_, i) => K.b[i] === 2).join(' and ')}), e então o balde guarda as duas.</p>
<p>Em Python isso é um <code>dict</code> (<code>store["cart:17"] = ["pen", "ink"]</code>); em Java, um <code>HashMap&lt;String, String&gt;</code>. Serve para: sessões, caches, carrinhos de compras, configurações. Não consegue: buscar por nada além da chave (“todo carrinho que contém tinta”).</p>`,
    cam: { target: [ST.kv - 0.6, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'hashfn', look: {}, scene: 'kv',
    fig: "Chaves com hash em buckets",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Bancos de dados em grafo", sub: "relacionamentos como dados de primeira classe",
    body: `
<p class="lede">Um <b>banco de dados de grafos</b> (como o Neo4j) guarda <b>nós</b> (coisas, com propriedades) e <b>arestas</b> (relacionamentos, que também podem ter propriedades). Cada nó guarda referências diretas para os seus vizinhos, então seguir um relacionamento é um passo, não uma busca.</p>
<p>A figura encontra os amigos dos amigos de Ana: ${G.h1.length} pessoas a um salto de distância (${G.h1.join(', ')}) e depois ${G.h2.length} a dois saltos (${G.h2.join(', ')}), percorrendo as arestas para fora: uma busca em largura.</p>
${code(["def friends_of_friends(graph, start):", "    hop1 = set(graph[start])", "    hop2 = set()", "    for f in hop1:", "        hop2 |= set(graph[f])", "    return hop2 - hop1 - {start}"])}
<p>Em um banco de dados relacional, a mesma pergunta junta a tabela Friendships a ela mesma, uma vez por salto; para “até seis saltos” entre milhões de pessoas isso é lento, enquanto uma travessia de grafo só toca nos nós que alcança.</p>
<p>Servem para: redes sociais, recomendações (“quem comprou isto também…”), redes de fraude, planejamento de rotas, grafos de conhecimento. Custos: servem pior para totais sobre todos os registros e são mais difíceis de distribuir entre servidores, já que as arestas cruzam de um para outro.</p>`,
    cam: { target: [ST.graph + 0.2, 0.4, 0], az: -8, el: 6, dist: 27 }, lit: 'gedges', look: {}, scene: 'graph',
    fig: "Amigos de amigos",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Armazenamentos de famílias de colunas", sub: "armazenando os dados por coluna",
    body: `
<p class="lede">Um banco de dados de <b>famílias de colunas</b> (colunar amplo, como o Cassandra ou o HBase) agrupa as colunas em famílias guardadas juntas e deixa cada linha ter o seu próprio conjunto de colunas, milhões se preciso. Uma ideia parecida, o <b>armazenamento colunar</b>, mantém juntos no disco os valores de cada coluna, em vez dos de cada linha.</p>
<p>A tabela da figura tem ${n0(C.rows)} linhas de ${C.cols} colunas, com ${C.bytes} bytes cada: ${C.mb(C.table)} MB. Para calcular <code>AVG(price)</code>, um <b>armazenamento por linhas</b> precisa ler cada linha inteira para chegar ao preço que está dentro dela, ou seja, todos os ${C.mb(C.table)} MB. Um <b>armazenamento por colunas</b> lê só a coluna de preços, ${C.mb(C.one)} MB, ${C.ratio} vezes menos, e valores de um mesmo tipo lado a lado também se comprimem bem.</p>
<p>O custo vai no sentido contrário: gravar ou ler um registro inteiro toca no arquivo de todas as colunas. Por isso os armazenamentos por linhas servem às transações (inserir um pedido, ler um cliente) e os por colunas servem à análise (somar um campo em milhões de linhas).</p>
<p>Os bancos colunares amplos são feitos para escalar para fora em muitos servidores e suportar taxas de escrita muito altas: leituras de sensores, registros de eventos, mensagens.</p>`,
    cam: { target: [ST.column, 0.4, 0], az: -8, el: 6, dist: 25 }, lit: 'cread', look: {}, scene: 'column',
    fig: "Linhas lidas, ou uma coluna",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Bancos de dados espaciais, em memória e em nuvem", sub: "onde e como os dados ficam",
    body: `
<p class="lede">Alguns bancos de dados se definem menos pelo modelo de dados do que pelo fim a que se destinam.</p>
<p>Um <b>banco de dados espacial</b> (como o PostGIS) guarda pontos, linhas e áreas e responde a perguntas sobre lugar: “o que fica a menos de ${P.r} km de mim?”, “qual zona de entrega contém este endereço?”. Um <b>índice espacial</b> evita medir a distância até tudo. Na figura, um índice em grade divide o mapa em ${P.grid * P.grid} células; só as ${P.cells.length} células que o círculo da busca sobrepõe podem conter uma resposta, então ${P.checked} dos ${P.n} lugares são verificados e ${P.hits} são encontrados. (Os sistemas reais usam estruturas mais finas, como as árvores R.)</p>
<p>Um <b>banco de dados em memória</b> (como o Redis) guarda os dados na RAM, não no disco. Ler a memória principal é cerca de mil vezes mais rápido do que ler até um SSD, então serve a caches, placares e leilões em tempo real. A RAM é volátil e cara, por isso esses sistemas também gravam logs ou instantâneos em disco para sobreviver a uma queda de energia.</p>
<p>Um <b>banco de dados em nuvem</b> é operado por um provedor e alugado como serviço: sem hardware para comprar, com capacidade que cresce conforme a demanda e com backups e replicação cuidados por ele. Em troca: custos contínuos, dependência do provedor e da rede e dados guardados sob o controle de outra organização, possivelmente na jurisdição de outro país.</p>`,
    cam: { target: [ST.spatial + 0.6, 0.2, 0], az: -8, el: 6, dist: 27 }, lit: 'spindex', look: {}, scene: 'spatial',
    fig: "Uma busca por raio em um índice de grade",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Data warehouses", sub: "histórico reunido para análise",
    body: `
<p class="lede">Os bancos de dados que fazem uma empresa funcionar no dia a dia são os bancos <b>operacionais</b>, feitos para o <b>processamento de transações on-line</b> (OLTP): muitas leituras e escritas pequenas de dados atuais. Um <b>data warehouse</b> é um armazenamento separado, feito para análise: poucos usuários, consultas enormes somente de leitura sobre anos de histórico.</p>
<table class="data"><tr><th></th><th>banco de dados operacional</th><th>data warehouse</th></tr>
<tr><td>finalidade</td><td>fazer a empresa funcionar agora</td><td>analisá-la ao longo do tempo</td></tr>
<tr><td>dados</td><td>atuais, atualizados no próprio lugar</td><td>históricos, acrescentados</td></tr>
<tr><td>consultas</td><td>muitas, pequenas, de leitura e escrita</td><td>poucas, grandes, só de leitura</td></tr>
<tr><td>projeto</td><td>normalizado</td><td>muitas vezes desnormalizado para leitura rápida</td></tr></table>
<p>Os dados de um warehouse são <b>orientados por assunto</b> (organizados em torno de vendas, clientes, produtos), <b>integrados</b> (de muitas fontes para um único formato consistente), <b>variáveis no tempo</b> (cada registro ligado a uma data, para que se possam traçar tendências) e <b>não voláteis</b> (carregados e depois não alterados).</p>
<p>Na figura, três sistemas carregam dados a cada noite: ${W.src.map(([n, r]) => `${n.toLowerCase()} ${n0(r)}`).join(', ')} linhas, ${n0(W.night)} por noite. Depois de ${W.nights} noites, o warehouse guarda ${n0(W.total)} linhas, e os sistemas operacionais nunca foram atrasados pela consulta de um analista.</p>`,
    cam: { target: [ST.warehouse - 0.8, -0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'whstore', look: {}, scene: 'warehouse',
    fig: "Cargas noturnas em um data warehouse",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Extrair, transformar, carregar", sub: "levando os dados para o data warehouse",
    body: `
<p class="lede">O <b>ETL</b> é como os dados chegam a um warehouse. <b>Extrair</b> (extract) copia os registros dos sistemas de origem; <b>transformar</b> (transform) os limpa e os converte para o formato único do warehouse; <b>carregar</b> (load) os grava lá dentro.</p>
<p>Os ${T.src.length} registros da figura vêm de três sistemas que não concordam entre si:</p>
<table class="data"><tr><th>origem</th><th>data</th><th>valor</th><th>cliente</th></tr>${T.src.map(r => `<tr><td>${r.from}</td><td>${r.date}</td><td>${r.amount || '(blank)'}</td><td>${r.email}</td></tr>`).join('')}</table>
<p>As regras de transformação: a loja da UE escreve dia/mês, a loja dos EUA escreve mês/dia, então as duas viram datas ISO (<code>${T.out[0].date}</code>); euros viram dólares a uma taxa hipotética de $${T.rate} por euro (€20.00 → $${f2(T.out[0].usd)}); os e-mails vão para minúsculas, para que “ANA@…” e “ana@…” sejam um só cliente; um registro sem valor é rejeitado para verificação, não adivinhado.</p>
<p>${T.loaded.length} registros são carregados, $${f2(T.total)} no total, de ${T.customers} clientes; ${T.rejected} é rejeitado. Sem a transformação, o warehouse contaria ${new Set(T.src.map(r => r.email)).size} clientes e leria 11/03 e 03/11 como dias diferentes.</p>
<p>Alguns sistemas carregam primeiro e transformam dentro do warehouse (ELT). De qualquer modo, é na etapa de transformação que a qualidade dos dados se ganha ou se perde.</p>`,
    cam: { target: [ST.etl + 1.0, 0.3, 0], az: -8, el: 6, dist: 35 }, lit: 'etlrows', look: {}, scene: 'etl',
    fig: "Registros limpos no caminho",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "OLAP", sub: "fatiando e agregando um cubo de dados",
    body: `
<p class="lede">O <b>processamento analítico on-line</b> (OLAP) permite que os analistas explorem os dados do warehouse ao longo de várias <b>dimensões</b> ao mesmo tempo. Os dados são imaginados como um <b>cubo</b>: aqui, vendas por produto (${Cu.prod.join(', ')}), região (${Cu.reg.join(', ')}) e trimestre: ${Cu.cells} células, ${Cu.total} unidades no total.</p>
<ul><li><b>Fatiar</b> (slice): fixar uma dimensão. O T2 sozinho é uma tabela ${Cu.prod.length} × ${Cu.reg.length}, com ${Cu.sliceTotal} unidades:</li></ul>
<table class="data"><tr><th>T2</th>${Cu.reg.map(r => `<th>${r}</th>`).join('')}</tr>${Cu.prod.map((p, i) => `<tr><td>${p}</td>${Cu.sliceT[i].map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>
<ul><li><b>Cubo menor</b> (dice): escolher um subcubo, como canetas e blocos no Norte nos T1–T2.</li>
<li><b>Consolidar</b> (roll up): resumir uma dimensão até eliminá-la. Somando regiões e trimestres, obtém-se o ano de cada produto: ${Cu.prod.map((p, i) => `${p} ${Cu.byProdYear[i]}`).join(', ')}. Somando até os trimestres: ${Cu.qtr.map((q, i) => `${q} ${Cu.byQtr[i]}`).join(', ')}.</li>
<li><b>Detalhar</b> (drill down): o inverso, do ano para os trimestres, ou de um trimestre para os meses.</li>
<li><b>Pivotar</b> (pivot): trocar quais dimensões são linhas e colunas.</li></ul>
<p>O OLAP responde a perguntas que as pessoas já sabem fazer. A mineração de dados, a seguir, procura padrões sobre os quais ninguém perguntou.</p>`,
    cam: { target: [ST.olap + 1.0, 0.4, 0], az: -26, el: 16, dist: 26 }, lit: 'cubeop', look: {}, scene: 'olap',
    fig: "Um cubo de vendas, fatiado e agregado",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Mineração de dados", sub: "encontrando padrões que ninguém procurou",
    body: `
<p class="lede">A <b>mineração de dados</b> procura automaticamente padrões úteis em grandes conjuntos de dados. Suas principais tarefas:</p>
<ul><li><b>Classificação</b>: atribuir registros a categorias conhecidas (fraudulento ou não), aprendidas de exemplos do passado.</li>
<li><b>Agrupamento</b>: reunir registros parecidos sem categorias dadas (segmentos de clientes).</li>
<li><b>Regras de associação</b>: itens ou eventos que ocorrem juntos.</li>
<li><b>Detecção de anomalias</b>: registros diferentes dos demais (uma transação de cartão incomum).</li>
<li><b>Regressão e previsão</b>: prever um número, como as vendas do mês que vem.</li></ul>
<p>A figura minera ${Mi.n} cestas em busca da regra <b>${Mi.a} → ${Mi.b}</b>. Duas medidas a julgam:</p>
<p><b>Suporte</b> = cestas com os dois ÷ todas as cestas = ${Mi.both} ÷ ${Mi.n} = ${Mi.support}: quão comum é o padrão.<br><b>Confiança</b> = cestas com os dois ÷ cestas com ${Mi.a} = ${Mi.both} ÷ ${Mi.nA} = ${Mi.conf}: com que frequência a regra vale quando se aplica.</p>
<p>A manteiga está em ${Mi.nB} de ${Mi.n} cestas de qualquer modo, ${Mi.nB / Mi.n}, então a regra eleva a sua chance de ${Mi.nB / Mi.n} para ${Mi.conf} (um <b>lift</b> de ${Mi.lift}). Uma loja pode pôr os dois produtos na mesma prateleira ou oferecer um junto com o outro. Os padrões minerados são correlações, não causas, e minerar dados pessoais levanta as questões de privacidade do A4.4.</p>`,
    cam: { target: [ST.mining + 0.4, 0.0, 0], az: -8, el: 6, dist: 28 }, lit: 'rule', look: {}, scene: 'mining',
    fig: "Uma regra de associação em cestas de compras",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Bancos de dados distribuídos", sub: "um banco de dados em muitas máquinas",
    body: `
<p class="lede">Um <b>banco de dados distribuído</b> guarda um banco de dados lógico em vários servidores, muitas vezes em vários lugares, e o apresenta aos usuários como um só.</p>
<p>O <b>particionamento</b> (sharding) divide os dados: aqui, a chave da linha mod ${Sh.nodes} escolhe um servidor, então cada um dos ${Sh.nodes} servidores guarda ${Sh.per} das ${Sh.rows} linhas e cuida de um terço do trabalho. A <b>replicação</b> mantém cópias: cada fragmento também é copiado para o servidor seguinte, então cada linha está em ${Sh.rf} servidores e cada servidor guarda ${Sh.held} linhas. Quando o servidor 2 falha, toda linha continua em algum servidor que está de pé.</p>
<p>Vantagens: a capacidade e a velocidade crescem com a adição de servidores; não há um único ponto de falha; os dados podem ficar perto dos usuários (menor latência) ou em um país exigido. Custos: projeto e operação mais complexos; consultas e transações que atravessam servidores são mais lentas; e manter as réplicas em sincronia é o problema difícil da próxima página.</p>
<p>As mesmas ideias fazem funcionar um banco de dados relacional em vários servidores; a maioria dos sistemas NoSQL é projetada em torno delas desde o início.</p>`,
    cam: { target: [ST.shard, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'replicas', look: {}, scene: 'shard',
    fig: "Linhas fragmentadas e replicadas",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Consistência ou disponibilidade?", sub: "o compromisso do teorema CAP",
    body: `
<p class="lede">As réplicas copiam cada escrita umas para as outras pela rede. Se a rede sofre uma <b>partição</b>, de modo que as réplicas não se alcançam, uma escrita que chega a uma delas não pode chegar às demais, e o sistema precisa escolher.</p>
<p>As duas réplicas da figura guardam x = ${Cp.x0}. O enlace falha, e um cliente escreve x = ${Cp.x1} em A.</p>
<ul><li><b>Consistência primeiro (CP)</b>: A recusa a escrita (ou B recusa leituras) até que o enlace volte. Toda resposta dada está atualizada, mas algumas requisições ficam sem resposta.</li>
<li><b>Disponibilidade primeiro (AP)</b>: A aceita a escrita, e B continua respondendo às leituras com x = ${Cp.x0}, agora desatualizado. Quando o enlace volta, B se atualiza: <b>consistência eventual</b>.</li></ul>
<p>O <b>teorema CAP</b> enuncia isso com precisão: quando ocorre uma partição de rede, um sistema distribuído não pode garantir ao mesmo tempo a consistência (toda leitura vê a escrita mais recente) e a disponibilidade (toda requisição recebe uma resposta). Em uma rede real, as partições não podem ser descartadas, então a escolha é o que sacrificar <i>durante</i> uma; quando a rede está saudável, um sistema pode oferecer as duas.</p>
<p>O saldo de uma conta bancária deve ser CP: é melhor recusar do que deixar o dinheiro ser gasto duas vezes. A contagem de curtidas de uma rede social pode ser AP: ficar desatualizada por um instante é inofensivo. Muitos sistemas NoSQL escolhem a disponibilidade e oferecem o <b>BASE</b> (basicamente disponível, estado flexível, eventualmente consistente) no lugar do ACID.</p>`,
    cam: { target: [ST.cap, 0.6, 0], az: -8, el: 6, dist: 28 }, lit: 'link', look: {}, scene: 'cap',
    fig: "Uma partição, duas escolhas",
  },
];

export const PLATES = {
  t0: { text: "Um armazenamento chave–valor: um valor encontrado por sua chave, nada mais.", facts: () => [['lookup', "só pela chave"]] },
  t1: { text: "Um armazenamento de documentos: um registro autodescritivo que pode aninhar listas e subdocumentos.", facts: () => [['schema', 'flexible']] },
  t2: { text: "Um armazenamento de famílias de colunas: colunas agrupadas e guardadas juntas; as linhas podem diferir nas suas colunas.", facts: () => [['strength', "tabelas enormes e esparsas"]] },
  t3: { text: "Um armazenamento de grafos: nós e as arestas entre eles.", facts: () => [['strength', "seguindo relacionamentos"]] },
  scaleup: { text: "Escalabilidade vertical: um servidor mais potente. Simples, mas tem um teto.", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['served', n0(S.up[k])], ["voltada para o outro lado", n0(S.dropped[k])]]; } },
  scaleout: { text: "Escalabilidade horizontal: mais servidores comuns dividindo a carga.", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['servers', S.out[k]], ['capacity', n0(S.out[k] * S.node)]]; } },
  docs: { text: "Uma coleção de documentos. Cada um traz os seus próprios nomes de campos, então os documentos podem diferir.", facts: () => D.map((d, i) => [d._id, `${D.fields[i]} fields`]) },
  nested: { text: "Os pedidos de Ana ficam dentro do documento dela: uma leitura devolve o cliente e todos os pedidos.", facts: () => D[0].orders.map(o => [o.id, `$${o.total.toFixed(2)}`]) },
  buckets: { text: "Posições de armazenamento. O hash de uma chave decide o seu balde, então a busca vai direto para lá.", facts: () => Array.from({ length: K.buckets }, (_, b) => [`bucket ${b}`, K.keys.filter((_, i) => K.b[i] === b).join(', ') || 'empty']) },
  hashfn: { text: "O hash transforma uma chave em um número; mod o número de baldes, em uma posição.", facts: s => { const i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return [['key', K.keys[i]], ['hash', K.h[i]], ['bucket', K.b[i]]]; } },
  kvpairs: { text: "Cada chave guardada com o seu valor. O valor é opaco: o armazenamento não consegue procurar dentro dele.", facts: () => K.keys.slice(0, 3).map((k, i) => [k, K.vals[i]]) },
  gnodes: { text: "Pessoas como nós. Vermelho: a um salto de Ana; azul: a dois saltos.", facts: () => [["1 salto", G.h1.join(', ')], ["2 saltos", G.h2.join(', ')]] },
  gedges: { text: "Cada aresta é guardada como um vínculo direto, então segui-la não exige busca nem junção.", facts: () => [['edges', G.edges.length]] },
  cgrid: { text: "Parte da tabela. Cada bloco é um valor.", facts: () => [['rows', n0(C.rows)], ['columns', C.cols], ['size', `${C.mb(C.table)} MB`]] },
  cread: { text: "O que a consulta lê do disco para calcular AVG(price).", facts: s => { const h = M.colAt(M.U(s, 'column')).h; return [['layout', h ? "por coluna" : "por linha"], ['read', `${h ? C.mb(C.one) : C.mb(C.table)} MB`]]; } },
  sppoints: { text: "Lugares armazenados com suas coordenadas.", facts: () => [['places', P.n]] },
  spindex: { text: "O índice em grade: o mapa em células. Só se pesquisam as células que o círculo toca.", facts: () => [['cells', P.grid * P.grid], ['searched', P.cells.length], ["lugares verificados", `${P.checked} of ${P.n}`]] },
  spring: { text: "A consulta: todo lugar dentro do raio do usuário.", facts: () => [['radius', `${P.r} km`], ['found', P.hits]] },
  whsrc: { text: "Sistemas operacionais: fazem a empresa funcionar e guardam só os dados atuais.", facts: () => W.src.map(([n, r]) => [n, `${n0(r)} rows/day`]) },
  whstore: { text: "O warehouse: os dados de cada noite acrescentados como uma camada datada, nunca editada.", facts: s => { const a = M.whAt(M.U(s, 'warehouse')), n = Math.min(5, a.night + (a.w > 0.6 ? 1 : 0)); return [["noites carregadas", n], ['rows', n0(n * W.night)]]; } },
  etlstage: { text: "Extrair copia das origens; transformar limpa e converte; carregar grava no warehouse.", facts: () => [['sources', 3]] },
  etlrows: { text: "Os registros, antes e depois da transformação.", facts: () => [['loaded', T.loaded.length], ['rejected', T.rejected], ['total', `$${f2(T.total)}`]] },
  cube: { text: "As vendas como um cubo: cada bloquinho é um produto, uma região e um trimestre.", facts: () => [['cells', Cu.cells], ["total de unidades", Cu.total]] },
  cubeop: { text: "Uma fatia fixa uma dimensão; uma consolidação soma uma dimensão até eliminá-la.", facts: s => { const k = M.olapAt(M.U(s, 'olap')).k; return k === 1 ? [['slice', 'Q2'], ['total', Cu.sliceTotal]] : Cu.prod.map((p, i) => [p, Cu.byProdYear[i]]); } },
  baskets: { text: "Cestas de compras: as transações mineradas.", facts: () => [['baskets', Mi.n]] },
  rule: { text: `Se uma cesta tem ${Mi.a}, tende a ter ${Mi.b}.`, facts: () => [['support', Mi.support], ['confidence', Mi.conf], ['lift', Mi.lift]] },
  nodes: { text: "Servidores que, juntos, guardam um único banco de dados.", facts: () => [['servers', Sh.nodes], ["linhas cada", Sh.held]] },
  rows: { text: `Cópias primárias: a chave da linha mod ${Sh.nodes} escolhe o servidor.`, facts: () => [0, 1, 2].map(n => [`server ${n + 1}`, Sh.home.map((h, i) => h === n ? i + 1 : 0).filter(Boolean).join(', ')]) },
  replicas: { text: "Cópias no servidor seguinte, de modo que uma falha não perde nada.", facts: () => [["cópias por linha", Sh.rf]] },
  replicaA: { text: "A réplica que recebe a escrita.", facts: s => [['x', M.capAt(M.U(s, 'cap')).a]] },
  replicaB: { text: "A réplica que atende a uma leitura.", facts: s => [['x', M.capAt(M.U(s, 'cap')).b]] },
  link: { text: "As réplicas copiam cada escrita umas para as outras por este enlace. Uma partição o corta.", facts: s => [['link', M.capAt(M.U(s, 'cap')).cut > 0.5 ? 'cut' : 'up'], ['choice', M.capAt(M.U(s, 'cap')).h ? 'availability' : 'consistency']] },
  write: { text: `Um cliente define x = ${Cp.x1} na réplica A; outro lê x em B.`, facts: () => [['write', `x = ${Cp.x1}`]] },
};
