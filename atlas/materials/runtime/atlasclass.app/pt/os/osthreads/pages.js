// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const n = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Concorrência", sub: "threads: vários fluxos de controle em um processo",
    body: `
      <p class="lede">Um servidor web atende milhares de requisições ao mesmo tempo; um jogo simula física enquanto desenha. Uma forma de fazer várias coisas ao mesmo tempo é usar vários processos. Muitas vezes é melhor ter várias <b>threads</b> dentro de um só.</p>
      <p>Uma thread é um fluxo de controle: seu próprio contador de programa, seus registradores e sua pilha. As threads de um processo compartilham todo o resto:</p>
      ${tbl(["compartilhado por todas as threads", "próprio de cada thread"], [[M.SHARED.join(', '), M.OWN.join(', ')]])}
      <p>Esse compartilhamento é o ponto central. As threads trocam dados só lendo e escrevendo as mesmas variáveis, sem o kernel no meio, e, em uma máquina com vários núcleos, elas realmente rodam ao mesmo tempo (na figura, uma por núcleo).</p>
      <p>Ele também é o perigo. Quando duas threads usam os mesmos dados ao mesmo tempo, o resultado pode depender exatamente de como as instruções delas se intercalam, algo que nem o programador nem o programa controlam: o escalonador pode trocar de thread depois de qualquer instrução.</p>
      <p>No Linux e no macOS, os programas criam threads com as threads POSIX (<code>pthread_create</code>); uma thread termina e é recolhida com <code>pthread_join</code>, como um processo filho é com <code>wait</code>.</p>`,
    cam: { target: [ST.threads + 0.8, 2.4, 0], az: -18, el: 14, dist: 32 }, lit: 'p_stacks', look: {}, scene: 'sc_threads',
    fig: "Duas threads, um espaço de endereçamento",
  },
  {
    kicker: "5.1 · Condições de corrida", title: "Uma condição de corrida", sub: "counter = counter + 1 são três instruções",
    body: `
      <p class="lede">Duas threads somam 1, cada uma, a um contador compartilhado. Ele começa em ${M.START}. Deveria terminar em ${M.WANT}.</p>
      <p>No x86, o compilador transforma <code>counter = counter + 1</code> em três instruções: carregar o contador em um registrador, somar 1 e guardá-lo de volta.</p>
      ${code(M.ASM)}
      <p>A figura executa uma intercalação. A thread 1 é retirada da CPU (uma interrupção de timer) depois da soma, antes de guardar o valor:</p>
      ${tbl(['step', 'thread', 'instruction', "eax (1)", "eax (2)", 'counter'], M.STEPS.map((st, i) => [i + 1, st.th, `<code>${M.ASM[st.ins]}</code>`, st.eax1 ?? '—', st.eax2 ?? '—', st.mem]))}
      <p>As duas threads leram ${M.START}, as duas calcularam ${M.START + 1}, as duas guardaram ${M.START + 1}. O contador termina em ${M.FINAL}: uma atualização se perdeu.</p>
      <p>Isso é uma <b>condição de corrida</b>: o resultado depende do momento em que as coisas acontecem. O código que mexe no contador compartilhado é uma <b>seção crítica</b> e precisa de <b>exclusão mútua</b>: no máximo uma thread dentro dela por vez.</p>
      <p>Execute duas threads que somam 1 um milhão de vezes cada e o total costuma ficar bem abaixo de ${n(2 * M.LOOP)}, e diferente a cada execução. Um bug que só aparece às vezes e some em um depurador é a marca de uma condição de corrida.</p>`,
    cam: { target: [ST.race - 2.0, 2.2, 0], az: -4, el: 10, dist: 42 }, lit: 'p_counter', look: {}, scene: 'sc_race',
    fig: "Uma atualização perdida",
  },
  {
    kicker: "5.2 · Travas", title: "Travas", sub: "uma thread na seção crítica",
    body: `
      <p class="lede">Uma <b>trava</b> (ou mutex) é uma variável que está livre ou segurada. Uma thread chama <code>lock()</code> antes da seção crítica e <code>unlock()</code> depois; enquanto uma thread a segura, qualquer outra que chame <code>lock()</code> espera.</p>
      ${code(['pthread_mutex_lock(&m);', "counter = counter + 1;    // the critical section", 'pthread_mutex_unlock(&m);'])}
      <p>Uma trava não pode ser construída só com loads e stores comuns: “verificar a flag e depois ligá-la” já é uma condição de corrida, pois duas threads podem ver a trava livre. O hardware fornece uma instrução <b>atômica</b> que lê e escreve em um passo indivisível. O <b>test-and-set</b> (uma troca atômica, <code>xchg</code> no x86) guarda um valor novo e devolve o antigo:</p>
      ${code(M.TAS)}
      <p>Se <code>TestAndSet</code> devolve 0, a trava estava livre e esta thread agora a segura. Se devolve 1, outra thread a segura, e a thread tenta de novo. Na figura, a thread A segura a trava; B chega e fica <b>girando</b> (spin); quando A destrava, o próximo test-and-set de B entra.</p>
      <p>Uma trava de espera ocupada é correta, mas pode desperdiçar uma fatia de tempo inteira girando, principalmente em um só núcleo, onde quem segura a trava nem consegue executar para soltá-la. Os mutexes reais giram por pouco tempo e depois pedem ao kernel que ponha a thread para dormir até a trava ficar livre (no Linux, com a chamada de sistema <code>futex</code>).</p>
      <p>Uma boa trava dá exclusão mútua, <b>justiça</b> (nenhuma thread espera para sempre) e baixo custo extra.</p>`,
    cam: { target: [ST.lock - 1.8, 3.0, 0], az: -6, el: 8, dist: 42 }, lit: 'p_lockflag', look: {}, scene: 'sc_lock',
    fig: "Uma trava de espera ocupada",
  },
  {
    kicker: "5.3 · Variáveis de condição", title: "Esperando por uma condição", sub: "o buffer limitado",
    body: `
      <p class="lede">As travas impedem que threads rodem ao mesmo tempo. Muitas vezes uma thread também precisa esperar até que algo seja verdade: o buffer tem espaço, os dados chegaram.</p>
      <p>O caso clássico é o <b>buffer limitado</b>, o problema produtor–consumidor: uma thread põe itens em um buffer de tamanho fixo (${M.SLOTS} posições na figura), outra os retira. Um pipe (capítulo 2) é um exemplo.</p>
      <p>Uma <b>variável de condição</b> é uma fila de threads adormecidas. <code>wait(&amp;cv, &amp;m)</code> solta a trava <code>m</code> e dorme, de forma atômica, e readquire a trava antes de retornar; <code>signal(&amp;cv)</code> acorda uma thread adormecida. Com duas delas, <code>notFull</code> e <code>notEmpty</code>:</p>
      ${code(M.PC_CODE)}
      <p><code>get()</code> é a imagem espelhada: espera em <code>notEmpty</code> enquanto <code>count == 0</code>, retira um item e sinaliza <code>notFull</code>.</p>
      <p>Duas regras que toda versão correta segue:</p>
      <ul>
        <li><b>Segure a trava</b> ao verificar e alterar <code>count</code>; a condição também é um dado compartilhado.</li>
        <li><b>Verifique em um <code>while</code>, não em um <code>if</code>.</b> Um sinal só diz que a condição era verdadeira em algum momento. Quando a thread acordada pega a trava de novo, outra thread pode ter ocupado a posição, então ela precisa verificar outra vez.</li>
      </ul>
      <p>Na figura, o produtor enche o buffer e dorme em <code>notFull</code>; o consumidor o esvazia, sinalizando pelo caminho, e dorme em <code>notEmpty</code> quando ele está vazio. Uma thread adormecida não usa CPU, ao contrário de uma que fica girando.</p>`,
    cam: { target: [ST.cv, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'p_buffer', look: {}, scene: 'sc_cv',
    fig: "Um buffer limitado",
  },
  {
    kicker: "5.4 · Semáforos", title: "Semáforos", sub: "um contador que pode fazer threads esperarem",
    body: `
      <p class="lede">O <b>semáforo</b> de Dijkstra (década de 1960) reúne uma trava e uma condição em um só inteiro com duas operações.</p>
      <ul>
        <li><code>sem_wait(&amp;s)</code> (o P de Dijkstra): decrementa <code>s</code>; se ele ficar negativo, dorme.</li>
        <li><code>sem_post(&amp;s)</code> (V): incrementa <code>s</code>; se alguma thread estiver dormindo, acorda uma.</li>
      </ul>
      <p>O valor inicial diz para que ele serve:</p>
      ${tbl(["começa em", 'use', "significa"], [['1', "uma trava", "uma thread por vez"], ['0', 'ordering', "esperar até outra thread sinalizar: “B depois de A”"], ['N', "N recursos", "no máximo N threads os usam ao mesmo tempo"]])}
      <p>Na figura, um semáforo começa em ${M.SEM0}, representando ${M.SEM0} conexões de banco de dados, e ${M.WORKERS} threads chegam uma por passo de tempo, cada uma segurando uma conexão por ${M.HOLD} passos. As primeiras ${M.SEM0} entram de imediato. A 4.ª e a 5.ª bloqueiam em <code>sem_wait</code> até que um <code>sem_post</code> libere uma conexão:</p>
      ${tbl(['thread', ...Array.from({ length: M.WORKERS }, (_, i) => i + 1)], [['arrives', ...M.SEMT.start.map((_, i) => i)], ["consegue uma conexão", ...M.SEMT.start], ['waits', ...M.SEMT.start.map((b, i) => b - i)]])}
      <p>O buffer limitado pode ser escrito com três semáforos: <code>empty</code> (começa em ${M.SLOTS}, posições livres), <code>full</code> (começa em 0, posições ocupadas) e uma trava (começa em 1).</p>`,
    cam: { target: [ST.sem - 1.6, 2.8, 0], az: -3, el: 8, dist: 44 }, lit: 'p_semval', look: {}, scene: 'sc_sem',
    fig: "Um semáforo de três",
  },
  {
    kicker: "5.5 · Impasse", title: "Impasse", sub: "todos esperando por todos",
    body: `
      <p class="lede">A thread 1 segura a trava L1 e quer L2. A thread 2 segura L2 e quer L1. Nenhuma pode avançar, nunca.</p>
      ${code(M.DEAD_CODE.flat())}
      <p>Isso só acontece com uma intercalação azarada: se a thread 1 pega as duas travas antes de a thread 2 começar, está tudo bem. Isso faz os impasses (deadlocks) serem raros em testes e reais em produção.</p>
      <p>Coffman, Elphick e Shoshani (1971) mostraram que o impasse precisa destas quatro condições ao mesmo tempo:</p>
      ${tbl(['condition', 'meaning'], M.COFFMAN)}
      <p>Assim, eliminar qualquer uma delas o impede. O alvo mais prático é a quarta: colocar as travas em uma <b>ordem total</b> e fazer toda thread pegá-las nessa ordem. Na segunda metade da figura, as duas threads travam L1 primeiro; a thread 2 simplesmente espera por L1, a thread 1 pega as duas, termina e as solta, e nenhum ciclo pode se formar. (Programas grandes ordenam as travas por uma regra, por exemplo pelo endereço de memória delas.)</p>
      <p>Outros remédios: pegar todas as travas de uma vez sob mais uma trava (quebra o segura-e-espera) ou usar <code>trylock</code> e recuar, soltando o que você segura se a próxima trava estiver ocupada (quebra a ausência de preempção, com o risco de <b>livelock</b>: threads que recuam sempre em sincronia). Alguns sistemas, em vez disso, detectam o ciclo e se recuperam, por exemplo um banco de dados abortando uma transação.</p>`,
    cam: { target: [ST.dead - 1.0, 1.6, 0], az: -4, el: 34, dist: 34 }, lit: 'p_cycle', look: {}, scene: 'sc_dead',
    fig: "Um impasse e uma correção",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_shared: { text: "O código, as variáveis globais, o heap e os arquivos abertos são compartilhados por todas as threads do processo.", facts: () => M.SHARED.map((x, i) => [i + 1, x]) },
  p_stacks: { text: "Cada thread tem sua própria pilha para suas chamadas e variáveis locais.", facts: () => [['threads', 2], ['stacks', 2]] },
  p_twopcs: { text: "Duas threads, aqui em dois núcleos, cada uma com seu próprio contador de programa e seus registradores.", facts: () => M.OWN.map((x, i) => [i + 1, x]) },
  p_t1: { text: "O incremento da thread 1: load, add, store.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax1 ?? '—']]; } },
  p_t2: { text: "O incremento da thread 2: as mesmas três instruções.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax2 ?? '—']]; } },
  p_counter: { text: "O contador compartilhado. Cada thread o carregou antes de a outra guardar, então um incremento se perde.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; return [['value', k ? M.STEPS[k - 1].mem : M.START], ["deveria ser", M.WANT]]; } },
  p_csec: { text: "A seção crítica: só quem segura a trava pode estar dentro.", facts: s => [['inside', M.holder(M.lockAt(at(s, 'k_lock'))) ?? 'nobody']] },
  p_lockflag: { text: "A flag da trava. O test-and-set a lê e a muda para 1 em um passo atômico.", facts: s => [['flag', M.holder(M.lockAt(at(s, 'k_lock'))) ? 1 : 0]] },
  p_tascode: { text: "Uma trava de espera ocupada: repete o test-and-set até ele devolver 0.", facts: () => [["instrução x86", 'xchg']] },
  p_buffer: { text: "O buffer limitado: count diz quantas posições estão ocupadas.", facts: s => [['count', Math.round(M.cvAt(at(s, 'k_cv')).n)], ['slots', M.SLOTS]] },
  p_producer: { text: "O produtor dorme em notFull enquanto o buffer está cheio.", facts: s => [["seu estado", M.cvAt(at(s, 'k_cv')).full ? 'asleep' : 'producing']] },
  p_consumer: { text: "O consumidor dorme em notEmpty enquanto o buffer está vazio.", facts: s => [["seu estado", M.cvAt(at(s, 'k_cv')).empty ? 'asleep' : 'consuming']] },
  p_putcode: { text: "put(): a espera fica em um laço while, sob a trava.", facts: () => [['wakes', 'notEmpty']] },
  p_semval: { text: "O valor do semáforo: conexões livres. sem_wait pega uma ou bloqueia; sem_post devolve uma.", facts: s => [['value', M.semValue(M.semAt(at(s, 'k_sem')).beat)]] },
  p_workers: { text: "Cinco threads dividem três conexões: duas precisam esperar.", facts: () => M.SEMT.start.map((b, i) => [`thread ${i + 1}`, `waits ${b - i}`]) },
  p_locks: { text: "Duas travas, cada uma segurada por no máximo uma thread.", facts: () => [['locks', 2]] },
  p_dthreads: { text: "Duas threads, cada uma precisando das duas travas.", facts: s => [['order', M.deadAt(at(s, 'k_dead')).half ? "as duas pegam L1 primeiro" : 'opposite']] },
  p_cycle: { text: "Segura e espera. Um ciclo entre eles é um impasse.", facts: s => [['cycle', M.deadAt(at(s, 'k_dead')).half ? 'none' : 'yes']] },
};
