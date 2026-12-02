// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const g2 = x => +x.toFixed(2);
const n = M.CHUNKS.length, B = M.BW, U = M.TU, R = M.RED, S = M.SP, D = M.DIST;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const arrived = M.ORDER.map(i => i + 1);
// the packet that overtakes another on the TCP/UDP page, and the one it overtakes
const passer = M.TU_ORDER.find((i, k) => M.TU_ORDER.slice(k + 1).some(j => j < i)), passed = Math.min(...M.TU_ORDER.slice(M.TU_ORDER.indexOf(passer) + 1));
const linkName = k => k.split('-').sort((a, b) => a === 'A' ? -1 : b === 'A' ? 1 : a === 'B' ? 1 : b === 'B' ? -1 : a < b ? -1 : 1).join('–');
const [fa, fb] = M.FAIL.link.split('-');
const parTable = tbl(['processors', "tempo paralelo", 'speedup'], S.ns.map(k => [k, `${M.spTime(k)} s`, g2(M.SP_ONE / M.spTime(k))]));
const pathsTable = tbl(['path', 'hops'], M.PATHS1.map(p => [M.pathText(p), p.length - 1]));

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Sistemas e redes de computadores", sub: "a Internet, a tolerância a falhas e o paralelismo",
    body: `
      <p class="lede">Uma mensagem enviada pela Internet não é enviada inteira. Ela é cortada em pacotes, e cada pacote encontra o próprio caminho.</p>
      <p>Na figura, um computador envia “${M.MSG}” a um servidor em ${n} pacotes de ${M.CHUNK} caracteres, cada um numerado. Os roteadores entre eles repassam cada pacote por qualquer rota que esteja livre, e assim os pacotes se espalham por caminhos diferentes. Caminhos mais longos demoram mais: eles chegam na ordem ${arrived.join(', ')}.</p>
      <p>O receptor não precisa que cheguem em ordem. Cada pacote carrega seu número, então o receptor recoloca os blocos em ordem e tem a mensagem de novo.</p>
      <p>Este capítulo é a Grande Ideia 4 do AP Computer Science Principles, Sistemas e Redes de Computadores: 11–15% da prova de múltipla escolha. Ele trata de como os dispositivos formam redes e como a Internet transporta dados (4.1), de como uma rede continua funcionando quando partes dela falham (4.2) e de como vários processadores, ou vários computadores, resolvem um problema mais rápido que um só (4.3).</p>`,
    cam: { target: [ST.packets + 0.4, 0, 0.6], az: -6, el: 34, dist: 40 }, lit: 'pk0', look: {}, scene: 'packets',
    fig: "Uma mensagem em pacotes",
  },
  {
    kicker: '4.1', title: "Dispositivos, sistemas e redes", sub: "o que funciona em conjunto",
    body: `
      <p class="lede">Um <b>dispositivo computacional</b> é um artefato físico que pode executar um programa: um computador, um tablet, um servidor, um roteador, um sensor inteligente.</p>
      <p>Um <b>sistema computacional</b> é um grupo de dispositivos computacionais e programas que trabalham juntos com um propósito comum.</p>
      <p>Uma <b>rede de computadores</b> é um grupo de dispositivos computacionais interconectados, capazes de enviar ou receber dados. Uma rede é um <b>tipo de sistema computacional</b>: seus dispositivos e programas trabalham juntos para mover dados.</p>
      <p>A figura monta uma. Primeiro ${M.DEVICES.length} dispositivos separados, cada um capaz de executar um programa; depois enlaces entre eles e dados se movendo pelos enlaces: uma rede; depois o conjunto como um só sistema com um propósito.</p>
      <p>Um roteador também conta como dispositivo computacional. O programa dele decide para onde vai em seguida cada dado que ele recebe.</p>`,
    cam: { target: [ST.devices - 0.4, 0.6, -0.3], az: -6, el: 30, dist: 34 }, lit: 'devlinks', look: {}, scene: 'devices',
    fig: "Dispositivos, uma rede, um sistema",
  },
  {
    kicker: '4.1', title: "Caminhos e roteamento", sub: "do remetente ao destinatário",
    body: `
      <p class="lede">Um <b>caminho</b> entre dois dispositivos de uma rede é uma sequência de dispositivos diretamente conectados que começa no remetente e termina no destinatário.</p>
      <p>Todo vizinho na sequência precisa compartilhar um enlace. Na figura, A → C → E → B é um caminho; A → E → B não é, porque A e E não estão diretamente conectados.</p>
      <p>Esta pequena rede tem ${M.PATHS1.length} caminhos de A até B que não passam duas vezes por nenhum dispositivo. A figura envia um pacote por cada um, em sequência:</p>
      ${pathsTable}
      <p><b>Roteamento</b> é o processo de encontrar um caminho do remetente ao destinatário. Aqui os roteadores poderiam usar qualquer um dos ${M.PATHS1.length}; mais caminhos dão à rede mais opções, o que importa quando algo quebra (4.2).</p>`,
    cam: { target: [ST.routing, 0.4, 0.3], az: -6, el: 36, dist: 30 }, lit: 'path1', look: {}, scene: 'routing',
    fig: "Todos os caminhos de A até B",
  },
  {
    kicker: '4.1', title: "Largura de banda", sub: "quantos dados por segundo",
    body: `
      <p class="lede">A <b>largura de banda</b> de uma rede de computadores é a quantidade máxima de dados que pode ser enviada em um intervalo de tempo fixo. Ela costuma ser medida em <b>bits por segundo</b>.</p>
      <p>Quantidades maiores usam prefixos: um megabit é um milhão de bits, então um enlace de ${B.wide} megabits por segundo (${B.wide} Mbps) pode transportar no máximo ${B.wide} milhões de bits a cada segundo.</p>
      <p>A figura envia o mesmo arquivo de ${B.file} megabits (hipotético) por dois enlaces, cada bloco sendo um megabit. O enlace de ${B.wide} Mbps o envia em ${B.file} ÷ ${B.wide} = ${M.BW_WIDE} s; o de ${B.narrow} Mbps precisa de ${B.file} ÷ ${B.narrow} = ${M.BW_NARROW} s.</p>
      <p>A largura de banda é como a largura de um cano, não a velocidade do que flui nele. Na figura, cada bloco leva os mesmos ${B.travel} s para atravessar qualquer um dos enlaces; o enlace mais largo simplesmente transporta ${B.wide / B.narrow} vezes mais ao mesmo tempo.</p>`,
    cam: { target: [ST.bw + 0.3, 0.2, 0.2], az: -4, el: 36, dist: 40 }, lit: 'pipes', look: {}, scene: 'bw',
    fig: "Largura de banda: dois enlaces, um arquivo",
  },
  {
    kicker: '4.1', title: "A Internet", sub: "uma rede de redes",
    body: `
      <p class="lede">A <b>Internet</b> é uma rede de computadores formada por redes interconectadas que usam protocolos de comunicação padronizados e abertos (não proprietários).</p>
      <p>Um <b>protocolo</b> é um conjunto de regras acordadas que especificam o comportamento de um sistema. Dois dispositivos que seguem os mesmos protocolos podem trocar dados, não importa quem os fabricou.</p>
      <p>Na figura, uma rede doméstica, uma rede escolar e uma rede empresarial (hipotéticas) estão unidas, por roteadores, às outras. Nenhuma delas é a Internet; juntas, ligadas e falando os mesmos protocolos, elas fazem parte dela.</p>
      <p>Como os protocolos da Internet são <b>abertos</b>, qualquer pessoa pode construir um dispositivo que os siga, o que permite aos usuários conectar facilmente dispositivos adicionais à Internet.</p>
      <p>O <b>acesso</b> à Internet depende da capacidade de conectar um dispositivo computacional a um dispositivo conectado à Internet. O celular da figura entra conectando-se ao roteador doméstico, que já está conectado; assim ele consegue alcançar o servidor da escola.</p>`,
    cam: { target: [ST.internet + 0.4, 0.2, 0.6], az: -4, el: 38, dist: 40 }, lit: 'inet', look: { grow: 0 }, scene: 'internet',
    fig: "Redes unidas na Internet",
  },
  {
    kicker: '4.1', title: "Roteamento dinâmico e escala", sub: "nenhuma rota fixada de antemão",
    body: `
      <p class="lede">O roteamento na Internet costuma ser <b>dinâmico</b>: ele não é especificado de antemão.</p>
      <p>Ninguém planeja a rota inteira de um pacote antes de ele partir. Cada roteador que ele alcança o repassa em direção ao destino por um enlace que funciona agora; o próximo pacote pode seguir outro caminho. Na figura, a rota se acende atrás do pacote conforme ele avança, salto a salto: ${M.routeText2(M.ROUTE2N)}.</p>
      <p>A <b>escalabilidade</b> de um sistema é sua capacidade de mudar de tamanho e de escala para atender a novas demandas. A Internet foi projetada para ser escalável.</p>
      <p>Aqui uma rede inteira nova se junta: um roteador novo, ligado a dois roteadores já existentes, a conecta, e todo dispositivo nela pode alcançar todos os outros, sem nenhuma mudança no resto. A rede cresceu de ${M.DEVICES2(M.NET2_OLD)} dispositivos para ${M.DEVICES2(M.NET2)}, e o roteamento simplesmente encontra caminhos pela parte nova.</p>
      <p>Protocolos abertos (qualquer um pode se conectar), roteamento dinâmico (nenhum plano central de rotas) e muitos caminhos redundantes (4.2) são o que permite que a Internet continue crescendo.</p>`,
    cam: { target: [ST.internet + 1.6, 0.2, 0.6], az: -4, el: 38, dist: 46 }, lit: 'inetpk', look: { grow: 1 }, scene: 'internet',
    fig: "Uma nova rede se junta",
  },
  {
    kicker: '4.1', title: "Pacotes", sub: "blocos de dados, com metadados",
    body: `
      <p class="lede">A informação passa pela Internet como um <b>fluxo de dados</b>. Os fluxos de dados contêm blocos de dados, que são encapsulados em <b>pacotes</b>.</p>
      <p>Um pacote contém um bloco de dados e <b>metadados</b>: dados sobre os dados, usados para rotear o pacote entre a origem e o destino na Internet e para remontar os dados no final.</p>
      <p>Na figura, “${M.MSG}” é cortado em ${n} blocos. Cada bloco (vermelho) é envolvido por um cabeçalho de metadados (azul): para onde o pacote vai, de onde veio e seu número, “pacote 3 de ${n}” para o terceiro. Os roteadores leem o destino; o receptor lê os números.</p>
      <p>Como cada pacote viaja por conta própria, os pacotes podem chegar ao destino <b>em ordem</b>, <b>fora de ordem</b> ou <b>nem chegar</b>. Os números permitem que o receptor corrija a ordem e perceba o que está faltando.</p>`,
    cam: { target: [ST.packet + 0.2, 0.6, 0.5], az: -4, el: 22, dist: 28 }, lit: 'header', look: {}, scene: 'packet',
    fig: "Blocos em pacotes",
  },
  {
    kicker: '4.1', title: "IP, TCP e UDP", sub: "três protocolos comuns",
    body: `
      <p class="lede">IP, TCP e UDP são protocolos comuns usados na Internet.</p>
      <p>O <b>IP</b> (Internet Protocol) define como os dispositivos da Internet são endereçados e como os pacotes vão de um endereço a outro, roteador por roteador. Ele não promete que os pacotes cheguem, nem que cheguem em ordem.</p>
      <p>O <b>TCP</b> (Transmission Control Protocol) trabalha sobre o IP para tornar a entrega <b>confiável</b>. Ele numera os pacotes, o receptor confirma o que recebe e qualquer pacote que se perde é enviado de novo; os dados são repassados completos e em ordem.</p>
      <p>O <b>UDP</b> (User Datagram Protocol) também trabalha sobre o IP, mas não acrescenta essas verificações: os pacotes são enviados e repassados à medida que chegam. Ele é <b>mais rápido</b>, sem garantia: vídeo ao vivo e chamadas costumam usá-lo, pois um pacote atrasado não é melhor que um perdido.</p>
      <p>Na figura, as duas faixas perdem o pacote ${U.lost + 1}, e o pacote ${passer + 1} ultrapassa o pacote ${passed + 1}. O UDP repassa ${U.n - 1} de ${U.n} pacotes, na ordem ${M.TU_ORDER.map(i => i + 1).join(', ')}, e termina aos ${g2(M.UDP_DONE)} s. O TCP espera, o receptor informa o que tem, o pacote ${U.lost + 1} é reenviado e todos os ${U.n} são entregues em ordem aos ${g2(M.TCP_DONE)} s.</p>`,
    cam: { target: [ST.tcp + 0.6, 0.2, 0.6], az: -4, el: 34, dist: 42 }, lit: 'tcp', look: {}, scene: 'tcp',
    fig: "TCP e UDP, um pacote perdido",
  },
  {
    kicker: '4.1', title: "A Web e a Internet", sub: "não são a mesma coisa",
    body: `
      <p class="lede">A <b>World Wide Web</b> é um sistema de páginas, programas e arquivos ligados entre si. A <b>Internet</b> é a rede de redes em que ela funciona.</p>
      <p>O <b>HTTP</b> (Hypertext Transfer Protocol) é um protocolo usado pela World Wide Web. Clicar em um link envia uma <b>requisição HTTP</b> da página ligada ao servidor que a armazena; o servidor devolve a página em uma <b>resposta HTTP</b>.</p>
      <p>A World Wide Web <b>usa</b> a Internet: a requisição e a resposta viajam como pacotes, por roteadores, como quaisquer outros dados. Na figura, as páginas e o link entre elas flutuam acima da rede; a requisição e a resposta descem até ela e passam por ela.</p>
      <p>Assim, a Web é uma das coisas que funcionam na Internet, não a Internet em si. E-mail, chamadas de vídeo e jogos online também usam a Internet sem fazer parte da Web.</p>`,
    cam: { target: [ST.web + 0.2, 1.2, 0.2], az: -6, el: 22, dist: 34 }, lit: 'www', look: {}, scene: 'web',
    fig: "A Web na Internet",
  },
  {
    kicker: '4.2', title: "Tolerância a falhas", sub: "funcionando apesar das falhas",
    body: `
      <p class="lede">Quando um sistema suporta falhas e continua funcionando, ele é chamado de <b>tolerante a falhas</b>. A Internet foi projetada para ser tolerante a falhas, com abstrações para o roteamento e a transmissão de dados.</p>
      <p>A tolerância a falhas importa porque os elementos de sistemas complexos falham em momentos inesperados, muitas vezes em grupos: um cabo é cortado, um roteador fica sem energia, uma tempestade derruba uma região. A tolerância a falhas permite que os usuários continuem usando a rede.</p>
      <p>Se um dispositivo ou uma conexão da Internet falha, <b>os dados seguintes serão enviados por outra rota</b>, se possível. Na figura, os pacotes seguem ${M.pathText(M.ROUTE4)}. Então o enlace ${fa}–${fb} falha. O pacote que estava nele se perde; os pacotes que ainda não o tinham alcançado são repassados por outra rota a partir do roteador em que estão, e todos os seguintes seguem ${M.pathText(M.ROUTE4F)} (azul). Quando o enlace é consertado, a primeira rota volta a ser usada.</p>
      <p>Isso só é possível porque havia outra rota. Uma rede com um único caminho entre dois dispositivos não tem tolerância a falhas para esse par.</p>`,
    cam: { target: [ST.fault + 0.5, 0.2, 0.3], az: -6, el: 36, dist: 36 }, lit: 'reroute', look: {}, scene: 'fault',
    fig: "Um enlace falha; os dados são redirecionados",
  },
  {
    kicker: '4.2', title: "Redundância", sub: "caminhos reserva, a um custo",
    body: `
      <p class="lede">A <b>redundância</b> é a inclusão de componentes extras que podem ser usados para atenuar a falha de um sistema caso outros componentes falhem.</p>
      <p>Uma forma de obter redundância em uma rede é ter <b>mais de um caminho</b> entre quaisquer dois dispositivos conectados. A figura mostra os mesmos seis dispositivos duas vezes e faz cada enlace falhar, um de cada vez.</p>
      <p>À esquerda, com ${R[0].links} enlaces, há ${R[0].paths} caminho de A até B. Cada um dos seus ${R[0].critical.length} enlaces (${list(R[0].critical.map(linkName))}, vermelhos) é um <b>ponto único de falha</b>: se qualquer um falhar, A e B ficam isolados. Uma falha em ${list(M.NETL.links.map(l => M.ekey(...l)).filter(k => !R[0].critical.includes(k)).map(linkName))} não afeta A e B.</p>
      <p>À direita, com ${R[1].links} enlaces, há ${R[1].paths} caminhos, e nenhuma falha isolada separa A de B: pelo menos ${R[1].cut} enlaces precisam falhar. Para encontrar os pontos fracos de uma rede, remova um enlace (ou dispositivo) de cada vez e pergunte se os dois dispositivos ainda conseguem se alcançar.</p>
      <p>A redundância muitas vezes exige <b>recursos adicionais</b> (aqui, ${R[1].links - R[0].links} enlaces a mais para construir e manter), mas traz o benefício da tolerância a falhas. A redundância de opções de roteamento entre dois pontos aumenta a confiabilidade da Internet e ajuda a escalá-la para mais dispositivos e mais pessoas.</p>`,
    cam: { target: [ST.redund, 0.4, 0.2], az: -4, el: 38, dist: 42 }, lit: 'morelinks', look: {}, scene: 'redund',
    fig: "Menos enlaces, mais enlaces",
  },
  {
    kicker: '4.3', title: "Computação sequencial e paralela", sub: "um de cada vez, ou ao mesmo tempo",
    body: `
      <p class="lede">A <b>computação sequencial</b> é um modelo computacional em que as operações são executadas em ordem, uma de cada vez. A <b>computação paralela</b> divide um programa em várias operações sequenciais menores, algumas das quais são executadas simultaneamente.</p>
      <p>A eficiência pode ser comparada pelo tempo que duas soluções levam para fazer a mesma tarefa. Um trabalho hipotético: três tarefas independentes, A (${M.TASKS[0][1]} s), B (${M.TASKS[1][1]} s) e C (${M.TASKS[2][1]} s), e depois uma etapa que combina os resultados delas (${M.COMBINE} s), que precisa esperar as três.</p>
      <p>Uma <b>solução sequencial leva tanto tempo quanto a soma de todas as suas etapas</b>: ${M.TASKS.map(t => t[1]).join(' + ')} + ${M.COMBINE} = ${M.SEQ_TIME} s.</p>
      <p>Uma <b>solução paralela leva tanto tempo quanto suas tarefas sequenciais mais a mais longa de suas tarefas paralelas</b>. Com três processadores, A, B e C rodam ao mesmo tempo e depois vem a combinação: ${Math.max(...M.TASKS.map(t => t[1]))} + ${M.COMBINE} = ${M.PAR3} s.</p>
      <p>Assim, a computação paralela consiste em uma <b>parte paralela</b> (A, B, C) e uma <b>parte sequencial</b> (combinar). Com apenas dois processadores, o melhor plano coloca A em um e B e depois C no outro: max(${M.TASKS[0][1]}, ${M.TASKS[1][1]} + ${M.TASKS[2][1]}) + ${M.COMBINE} = ${M.PAR2} s.</p>`,
    cam: { target: [ST.par + 0.2, 1.4, 0], az: -4, el: 6, dist: 26 }, lit: 'parrows', look: {}, scene: 'par',
    fig: "O mesmo trabalho, sequencial e paralelo",
  },
  {
    kicker: '4.3', title: "Speedup", sub: "e por que ele se estabiliza",
    body: `
      <p class="lede">O <b>speedup</b> de uma solução paralela é o tempo que a tarefa levou para ser concluída de forma sequencial dividido pelo tempo que levou em paralelo.</p>
      <p>Para o trabalho da página anterior: ${M.SEQ_TIME} ÷ ${M.PAR3} = ${g2(M.speedup(M.SEQ_TIME, M.PAR3))} com três processadores, e ${M.SEQ_TIME} ÷ ${M.PAR2} = ${g2(M.speedup(M.SEQ_TIME, M.PAR2))} com dois.</p>
      <p>Soluções que usam computação paralela podem escalar de forma mais eficaz que as sequenciais: mais processadores, menos tempo. Mas a figura mostra o limite. Um trabalho hipotético tem ${S.tasks} tarefas iguais de ${S.each} s entre ${S.before} s de preparação e ${S.after} s de combinação que não podem ser divididos:</p>
      ${parTable}
      <p>Ao aumentar o uso da computação paralela em uma solução, a eficiência da solução continua <b>limitada pela parte sequencial</b>. Mesmo com processadores sem fim, este trabalho leva pelo menos ${S.seq} s, então seu speedup fica abaixo de ${M.SP_ONE} ÷ ${S.seq} = ${M.SP_CAP}. Em algum ponto, acrescentar partes paralelas deixa de aumentar a eficiência de forma significativa.</p>`,
    cam: { target: [ST.speed - 0.3, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'spcurve', look: {}, scene: 'speed',
    fig: "O speedup se estabiliza",
  },
  {
    kicker: '4.3', title: "Computação distribuída", sub: "muitos computadores, um problema",
    body: `
      <p class="lede">A <b>computação distribuída</b> é um modelo computacional em que vários dispositivos são usados para executar um programa.</p>
      <p>Enquanto a computação paralela divide o trabalho entre processadores, a computação distribuída o divide entre computadores inteiros conectados por uma rede, cada um com seus próprios processadores e armazenamento.</p>
      <p>Isso permite resolver problemas que <b>não poderiam ser resolvidos em um único computador</b>, seja pelo tempo de processamento, seja pelas necessidades de armazenamento: dados grandes demais para caber em uma máquina podem ser divididos entre muitas.</p>
      <p>Também permite resolver problemas bem maiores <b>mais rápido</b> do que um computador conseguiria. Na figura (hipotética), um trabalho que leva ${D.hours} horas em um computador é dividido em ${D.parts} partes. Cada computador trabalha na sua parte por ${D.each} horas, todos ao mesmo tempo; combinar os resultados leva mais ${D.combine} hora: ${D.total} horas, um speedup de ${g2(D.one / D.total)}.</p>
      <p>Vale a mesma regra da computação paralela: o tempo é a etapa sequencial (aqui, combinar os resultados) mais a mais longa das partes feitas ao mesmo tempo.</p>`,
    cam: { target: [ST.dist - 0.2, 0.8, 0.8], az: -4, el: 32, dist: 36 }, lit: 'workers', look: {}, scene: 'dist',
    fig: "Um trabalho em oito computadores",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "Uma rede: um remetente, um destinatário e roteadores, unidos por enlaces. Há muitos caminhos entre o remetente e o destinatário.", facts: () => [['devices', Object.keys(M.NET0.at).length], ['links', M.NET0.links.length]] },
  pk0: { text: `A mensagem “${M.MSG}”, em ${n} pacotes numerados. Cada um segue a própria rota; as rotas mais longas chegam mais tarde.`, facts: s => { const t = at(s, 'packets'); return [['sent', `${M.SENT.filter(x => x <= t).length} of ${n}`], ['arrived', `${M.ARRIVE.filter(x => x <= t).length} of ${n}`], ["ordem de chegada", arrived.join(', ')]]; } },
  tray: { text: "O receptor guarda os pacotes na ordem em que chegam e depois usa os números deles para recolocar os blocos em ordem.", facts: s => [['message', at(s, 'packets') > M.T_SORT + 1.2 ? `“${M.MSG}”` : "ainda fora de ordem"]] },
  devs: { text: "Dispositivos computacionais: artefatos físicos que podem executar um programa. Exemplos do CED: computadores, tablets, servidores, roteadores e sensores inteligentes.", facts: () => M.DEVICES.map(([, nm], i) => [`${i + 1}`, nm]) },
  devlinks: { text: "Uma rede de computadores: dispositivos computacionais interconectados, capazes de enviar ou receber dados.", facts: () => [['devices', M.DEVICES.length], ['links', M.DEV_LINKS.length]] },
  devsys: { text: "Um sistema computacional: dispositivos e programas que trabalham juntos com um propósito comum. Uma rede é um tipo de sistema computacional.", facts: () => [["uma rede é", "um sistema computacional"]] },
  net1: { text: "Seis dispositivos e sete enlaces. Um caminho só pode passar entre dispositivos que compartilham um enlace.", facts: () => [["caminhos de A até B", M.PATHS1.length], ["menos saltos", M.PATHS1[0].length - 1]] },
  path1: { text: "Um caminho: uma sequência de dispositivos diretamente conectados do remetente ao destinatário. Roteamento é encontrar um.", facts: s => { const r = M.routingAt(at(s, 'routing')); return [['path', `${r.k + 1} of ${M.PATHS1.length}`], ['devices', M.pathText(r.p)], ['hops', r.p.length - 1]]; } },
  pipes: { text: "Dois enlaces de larguras de banda diferentes: o máximo de dados que cada um transporta em um segundo.", facts: () => [["enlace largo", `${B.wide} Mbps`], ["enlace estreito", `${B.narrow} Mbps`]] },
  bits: { text: `O mesmo arquivo de ${B.file} megabits em cada enlace, um bloco por megabit (hipotético).`, facts: s => { const t = at(s, 'bw'); return [[`a ${B.wide} Mbps`, `${M.received(B.wide, t)} de ${B.file} Mb`], [`a ${B.narrow} Mbps`, `${M.received(B.narrow, t)} de ${B.file} Mb`]]; } },
  inet: { text: "Redes locais unidas por roteadores em uma só rede de redes, todas usando os mesmos protocolos abertos.", facts: () => [["redes unidas", M.LOCAL.length - 1], ["o celular", "se conecta pelo roteador doméstico"]] },
  inetpk: { text: "Um pacote passando de uma rede para outra. Ninguém fixou a rota dele de antemão: cada roteador o repassa.", facts: () => [["para a escola", M.routeText2(M.ROUTE2)], ["para a nova rede", M.routeText2(M.ROUTE2N)]] },
  stream: { text: `O fluxo de dados: “${M.MSG}”, cortado em blocos de ${M.CHUNK} caracteres.`, facts: () => [['chunks', n]] },
  header: { text: "Os metadados que envolvem cada bloco: o destino e a origem, para o roteamento, e o número do pacote, para a remontagem.", facts: s => { const p = M.packetAt(at(s, 'packet')); return [["pacotes feitos", `${Math.min(p.k, n)} of ${n}`], ["o cabeçalho contém", "para, de, número"]]; } },
  lanes: { text: `Cada faixa é um remetente, roteadores e um receptor. No caminho, o pacote ${U.lost + 1} se perde e o pacote ${passer + 1} ultrapassa o pacote ${passed + 1}.`, facts: () => [['packets', U.n], ['lost', `packet ${U.lost + 1}`]] },
  tcp: { text: "TCP: o receptor informa o que chegou, o pacote que faltava é reenviado e os dados são repassados completos e em ordem.", facts: () => [['delivered', `todos os ${U.n}, em ordem`], ["concluído aos", `${g2(M.TCP_DONE)} s`]] },
  udp: { text: "UDP: os pacotes são repassados à medida que chegam. Nada é reenviado, então é mais rápido, mas pode perder dados.", facts: () => [['delivered', `${U.n - 1} de ${U.n}: ${M.TU_ORDER.map(i => i + 1).join(', ')}`], ["concluído aos", `${g2(M.UDP_DONE)} s`]] },
  webnet: { text: "A Internet: dispositivos e roteadores, unidos. Tudo o que a Web envia viaja por ela em forma de pacotes.", facts: () => [["rota da requisição", M.pathText(M.REQ)]] },
  www: { text: "A World Wide Web: um sistema de páginas, programas e arquivos ligados entre si, armazenados em servidores e acessados pela Internet.", facts: () => [['pages', 2], ['links', 1]] },
  http: { text: "HTTP, um protocolo da Web: a requisição de uma página feita pelo navegador e a resposta do servidor com ela.", facts: s => { const w = M.webAt(at(s, 'web')); return [['now', w.page2 > 0.5 ? "página 2 exibida" : w.res > 0 ? "resposta a caminho" : w.req > 0 ? "requisição a caminho" : "página 1 exibida"]]; } },
  net4: { text: "Sete dispositivos com mais de um caminho de A até B: redundância.", facts: () => [["caminhos de A até B", M.paths(M.NET4, 'A', 'B').length], ['links', M.NET4.links.length]] },
  broken: { text: `Enlace ${fa}–${fb}: falha durante o laço e depois é consertado.`, facts: s => [['state', M.failed(at(s, 'fault')) ? 'failed' : 'working']] },
  reroute: { text: "Vermelho: a rota em uso. Azul: a rota que os dados seguem depois que o enlace falhou. Um pacote que estava no enlace quando ele falhou se perde.", facts: s => [["rota atual", M.pathText(M.failed(at(s, 'fault')) ? M.ROUTE4F : M.ROUTE4)]] },
  fewlinks: { text: "Menos enlaces: mais barato, mas com um só caminho e vários enlaces cuja falha, sozinha, isola A de B (vermelho).", facts: () => [['links', R[0].links], ["caminhos de A até B", R[0].paths], ["pontos únicos de falha", list(R[0].critical.map(linkName))]] },
  morelinks: { text: "Mais enlaces: mais custo, mais caminhos e nenhuma falha isolada desconecta A e B.", facts: () => [['links', R[1].links], ["caminhos de A até B", R[1].paths], ["menor número de falhas para isolar A de B", R[1].cut]] },
  cutmark: { text: "O enlace que está falhando agora. Ainda existe um caminho de A até B?", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['network', r.side ? "mais enlaces" : "menos enlaces"], ["enlace com falha", linkName(r.link)], ["A até B", M.connected(r.side ? M.NETR : M.NETL, 'A', 'B', [r.link]) ? "ainda conectados" : "isolados"]]; } },
  seqrow: { text: "Sequencial: todas as etapas em ordem em um processador. O tempo é a soma das etapas.", facts: () => [['time', `${M.SEQ_TIME} s`]] },
  parrows: { text: "Paralelo: A, B e C ao mesmo tempo em três processadores, depois a etapa sequencial de combinação. O tempo é o da tarefa paralela mais longa mais a parte sequencial.", facts: () => [['time', `${M.PAR3} s`], ['speedup', g2(M.speedup(M.SEQ_TIME, M.PAR3))]] },
  gantt: { text: `${S.tasks} tarefas de ${S.each} s distribuídas entre os processadores, entre as etapas sequenciais.`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['time', `${M.spTime(k)} s`]]; } },
  spcurve: { text: `Speedup para cada número de processadores. Ele sobe e depois se estabiliza abaixo de ${M.SP_CAP}: a parte sequencial de ${S.seq} s nunca diminui.`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['speedup', g2(M.SP_ONE / M.spTime(k))], ['limit', M.SP_CAP]]; } },
  workers: { text: "Oito computadores em uma rede, cada um executando uma parte do programa sobre uma parte dos dados ao mesmo tempo.", facts: () => [['computers', D.parts], ["horas cada um", D.each]] },
  coord: { text: "O coordenador divide o trabalho, envia as partes e combina os resultados: a parte sequencial.", facts: () => [['combining', `${D.combine} h`]] },
  job: { text: `Um trabalho lento demais para um computador: ${D.hours} horas (hipotético). Em partes, divididas entre oito, ele leva ${D.total} horas.`, facts: () => [["um computador", `${D.one} h`], ['distributed', `${D.total} h`], ['speedup', g2(D.one / D.total)]] },
};
