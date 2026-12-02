// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f1 = x => x.toFixed(1), pc = x => `${x.toFixed(1)}%`;
const T = M.TRUE_P, E = M.MOE, PS = M.PHAT.sample, PB = M.PHAT.bias;
const miss = PS.findIndex(p => Math.abs(p - T) > E);
const trust = y => M.TRUST.find(([x]) => Math.floor(x) === y)[1];
const W = M.WORD, R = M.ROUNDS;
const moeRow = `<table class="data"><tr><th>tamanho da amostra <i>n</i></th>${M.MOEN.marks.map(n => `<td>${n.toLocaleString('en-US')}</td>`).join('')}</tr><tr><th>margem de erro</th>${M.MOEN.marks.map(n => `<td>±${f1(M.moe(n))}</td>`).join('')}</tr></table>`;
const splitTable = `<table class="data"><tr><th></th>${['national', 'states', 'private'].map(h => `<th>${h}</th>`).join('')}</tr>${M.SPLIT.map(s => `<tr><th>${s.name}</th>${s.n.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
// Adam Smith, The Wealth of Nations (1776), quoted from the Project Gutenberg text (ebook 3300)
const SMITH1 = "Não é da benevolência do açougueiro, do cervejeiro ou do padeiro que esperamos nosso jantar, mas do cuidado que eles têm com o próprio interesse.";
const SMITH2 = "ele pretende apenas o próprio ganho; e é nisso, como em muitos outros casos, conduzido por uma mão invisível a promover um fim que não fazia parte de sua intenção.";

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Ideologias e crenças políticas americanas", sub: "em que os americanos acreditam, como passam a acreditar e como sabemos disso",
    body: `
      <p class="lede">Opinião pública é o que o público pensa sobre o governo e a política. Ideologia política é um conjunto coerente de crenças sobre o que o governo deve fazer.</p>
      <p>Ninguém pode perguntar a todos os eleitores, então a opinião é medida perguntando a poucos. A figura mostra um eleitorado hipotético de ${M.N_POP.toLocaleString('en-US')} eleitores, uma bola para cada um; as vermelhas aprovam o desempenho do presidente, ${pc(T)} no total. Um pesquisador escolhe ${M.POLL.n} deles ao acaso, os separa na bandeja e informa a proporção que aprova.</p>
      <p>Cada amostra cai um pouco longe da verdade, só por acaso. Sorteadas várias vezes, as estimativas se acumulam em torno de ${pc(T)}, e ${M.HITS.sample} das ${M.POLL.k} ficam a até ±${f1(E)} pontos dele, na faixa azul. Esse ±${f1(E)} é a <b>margem de erro</b> da pesquisa.</p>
      <p>O capítulo começa com os valores que a maioria dos americanos compartilha (4.1) e as ideias econômicas de Adam Smith por trás de um deles. Depois mostra como as pessoas formam suas crenças (4.2 a 4.4), como as pesquisas medem a opinião e como avaliá-las (4.5, 4.6), e como as ideologias liberal, conservadora e libertária moldam os partidos e suas políticas econômicas e sociais (4.7 a 4.10).</p>`,
    cam: { target: [ST.sample - 1.5, -0.4, 0], az: -6, el: 20, dist: 41 }, lit: 'estimates', look: {}, scene: 'sample',
    fig: "Uma amostra aleatória e sua margem de erro",
  },
  {
    kicker: '4.1', title: "Atitudes dos americanos em relação ao governo", sub: "valores centrais compartilhados, lidos de maneiras diferentes",
    body: `
      <p class="lede">A maioria dos americanos compartilha um conjunto de <b>valores centrais</b>. Eles discordam sobre o que esses valores exigem do governo.</p>
      <p>O currículo da AP nomeia quatro:</p>
      <ul>
        <li><b>Individualismo</b>: cada pessoa pode moldar sua vida e seu destino pelas escolhas que faz.</li>
        <li><b>Igualdade de oportunidades</b>: todas as pessoas têm uma chance igual de competir. Não é igualdade de <i>resultado</i>: a corrida começa justa; não precisa terminar em empate.</li>
        <li><b>Livre iniciativa</b>: a busca do interesse próprio, a concorrência, a alocação eficiente de recursos e a regulação governamental limitada do mercado, como Adam Smith defendeu em <i>A Riqueza das Nações</i> (próxima página).</li>
        <li><b>Estado de direito</b>: toda pessoa, mesmo quem está no poder, deve seguir as mesmas leis e responde perante elas. Em <i>United States v. Nixon</i> (1974), a Suprema Corte ordenou por unanimidade que o presidente entregasse as fitas do Watergate.</li>
      </ul>
      <p>Esses valores se baseiam na ideia de <b>governo limitado</b> prevista na Constituição (Capítulo 1): os poderes do governo são enumerados, divididos e controlados.</p>
      <p>Diferentes <b>interpretações</b> do mesmo valor levam a visões diferentes do governo. Para um cidadão, igualdade de oportunidades significa que o governo deve financiar escolas e capacitação profissional para que todos partam em pé de igualdade; para outro, significa que o governo deve apenas remover barreiras legais e depois sair do caminho. Ambos invocam o mesmo valor. Questões de prova costumam descrever um cenário assim e perguntar qual valor ele reflete.</p>`,
    cam: { target: [ST.values, 0.2, 0], az: -10, el: 10, dist: 37 }, lit: 'free', look: {}, scene: 'values',
    fig: "Quatro valores centrais",
  },
  {
    kicker: '4.1', title: "Adam Smith e a livre iniciativa", sub: "interesse próprio e concorrência, guiados por uma mão invisível",
    body: `
      <p class="lede">Em <i>A Riqueza das Nações</i> (1776), o filósofo escocês Adam Smith argumentou que os mercados livres, e não a direção do governo, enriquecem uma nação.</p>
      <p>A troca funciona pelo <b>interesse próprio</b>. Do Livro I, Capítulo II:</p>
      <blockquote>“${SMITH1}”</blockquote>
      <p>A <b>concorrência</b> mantém o interesse próprio honesto. Na figura (preços hipotéticos), a Padaria A tenta US$${M.MKT.pHigh.toFixed(2)} por pão, enquanto a Padaria B cobra US$${M.MKT.pB.toFixed(2)}. Os compradores vão para a B. Para reconquistá-los, a A precisa baixar o preço para US$${M.MKT.pB.toFixed(2)}. Nenhuma autoridade fixou o preço: cada padeiro, em busca de lucro, acaba atendendo bem os compradores. Trabalho, farinha e fornos vão para quem os usa melhor: uma <b>alocação eficiente de recursos</b>.</p>
      <p>Do Livro IV, Capítulo II, sobre um comerciante que investe seu capital: “${SMITH2}”</p>
      <p>Smith não queria ausência de governo. No Livro IV, Capítulo IX, ele deu ao soberano três deveres: defesa contra outras nações, “uma administração exata da justiça” (tribunais e estado de direito) e certas obras e instituições públicas que nenhum particular construiria. Fora isso, defendia a <b>regulação governamental limitada do mercado</b>.</p>
      <p>Os princípios de Smith definem a <b>livre iniciativa</b>, um dos valores centrais. Conservadores e libertários são os que mais se apoiam neles; os liberais aceitam os mercados, mas preferem mais regulação para corrigir suas falhas (4.9).</p>`,
    cam: { target: [ST.market, -0.4, 0], az: -6, el: 18, dist: 38 }, lit: 'bakeryA', look: {}, scene: 'market',
    fig: "A concorrência define o preço",
  },
  {
    kicker: '4.2', title: "Socialização política", sub: "como as pessoas formam suas crenças políticas",
    body: `
      <p class="lede"><b>Socialização política</b> é o processo pelo qual os indivíduos desenvolvem crenças, valores, opiniões e comportamentos políticos.</p>
      <p>Ninguém nasce com uma ideologia. Ela é aprendida com os <b>agentes de socialização</b> ao redor da pessoa, os anéis da figura:</p>
      <ul>
        <li><b>Família</b>: o primeiro e geralmente o mais forte, sobretudo na identificação partidária. Os filhos costumam crescer compartilhando o partido dos pais.</li>
        <li><b>Escolas</b>: educação cívica, o Juramento à Bandeira, grêmio estudantil e o hábito de regras e eleições.</li>
        <li><b>Colegas</b>: amigos e colegas de trabalho, mais importantes na adolescência e na vida adulta.</li>
        <li><b>Mídia</b>: notícias, entretenimento e redes sociais; a pessoa escolhe cada vez mais fontes que combinam com suas opiniões.</li>
        <li><b>Ambientes sociais</b>, incluindo organizações cívicas e religiosas: igrejas, escoteiros, sindicatos, clubes.</li>
      </ul>
      <p>A figura acompanha uma pessoa dos ${M.SOC.a0} aos ${M.SOC.a1} anos. O tamanho de cada mensagem azul indica a força com que esse agente fala naquela idade: a família mais alto no começo, colegas e mídia depois, e um pico aos 20 anos causado por um <b>evento</b> importante (4.4).</p>
      <p>A socialização também atua na escala de um país. A cultura política dos EUA é definida por seus ideais democráticos, princípios e valores centrais, e, por meio da <b>globalização</b> (comércio, viagens, migração, internet), ela influenciou e foi influenciada pelos valores de outros países.</p>`,
    cam: { target: [ST.social, -1.4, 0], az: -4, el: 34, dist: 38 }, lit: 'person', look: {}, scene: 'social',
    fig: "Os agentes da socialização",
  },
  {
    kicker: '4.3', title: "Mudanças na ideologia", sub: "efeitos geracionais e do ciclo de vida",
    body: `
      <p class="lede">Dois fatores sociais moldam o desenvolvimento da ideologia de uma pessoa: quando nasceu e em que fase da vida está.</p>
      <ul>
        <li><b>Efeitos geracionais</b>: experiências compartilhadas por pessoas da mesma idade. Eventos vividos na juventude podem marcar uma geração inteira para sempre. Os americanos que chegaram à maioridade na Grande Depressão e no New Deal inclinaram-se para os democratas por décadas.</li>
        <li><b>Efeitos do ciclo de vida</b>: experiências vividas em diferentes fases da vida: o primeiro emprego, pagar impostos, comprar uma casa, criar filhos, se aposentar com a Previdência Social (Social Security) e o Medicare. As preocupações mudam com a fase, seja qual for a geração.</li>
      </ul>
      <p>A figura é hipotética. A parcela que se declara conservadora cresce suavemente com a idade para todos: um efeito do ciclo de vida. Em ${M.COH.event}, um grande evento acontece. Para os nascidos em ${M.COH.A}, com ${M.COH.event - M.COH.A} anos, é uma queda breve e as opiniões se recuperam. Para os nascidos em ${M.COH.B}, com ${M.COH.event - M.COH.B} anos, a curva vermelha fica ${M.COH.shift} pontos mais baixa pelo resto da vida: um efeito geracional.</p>
      <p>Para distinguir os dois, compare coortes na <i>mesma idade</i>. Se um grupo difere apenas enquanto é jovem e converge depois, é o ciclo de vida. Se uma geração continua diferente em todas as idades, é um efeito geracional. Questões de prova com dados costumam mostrar esse tipo de gráfico: descreva a tendência e diga qual efeito ela ilustra.</p>`,
    cam: { target: [ST.cohort, 0, 0], az: -4, el: 4, dist: 29 }, lit: 'cohortB', look: {}, scene: 'cohort',
    fig: "Duas coortes envelhecendo",
  },
  {
    kicker: '4.4', title: "Eventos políticos e ideologia", sub: "guerra, escândalo, ataque e crise",
    body: `
      <p class="lede">Grandes acontecimentos políticos influenciam as atitudes políticas individuais, e isso é a socialização política em ação; a socialização, por sua vez, molda a ideologia.</p>
      <p>A figura é real. Desde 1958, pesquisas perguntam aos americanos com que frequência eles confiam que o governo em Washington fará o que é certo. A linha vermelha é a parcela que responde “quase sempre” ou “na maior parte do tempo”.</p>
      <ul>
        <li>${trust(1958)}% em ${M.TRUST_FIRST.year}, ${M.TRUST_PEAK.v}% em ${M.TRUST_PEAK.year}. Depois vieram a Guerra do Vietnã, a agitação urbana e o <b>Watergate</b>: ${trust(1974)}% em 1974, ${trust(1980)}% em 1980.</li>
        <li>Uma recuperação parcial para ${trust(1984)}% em 1984 e ${trust(2000)}% em 2000.</li>
        <li>Depois dos <b>ataques de 11 de setembro</b>, uma união em torno da bandeira: a Gallup encontrou ${M.GALLUP_2001.v}% em ${M.GALLUP_2001.when}, e a pesquisa eleitoral de 2002, ${trust(2002)}%.</li>
        <li>Queda durante a Guerra do Iraque e a <b>crise financeira</b> de 2008: ${trust(2008)}% em 2008. Desde 2012, a confiança se mantém perto de 20%; ${M.TRUST_LAST.v}% em ${M.TRUST_LAST.when}.</li>
      </ul>
      <p>Os acontecimentos atingem as pessoas de modo desigual. Uma geração que amadureceu durante o Watergate aprendeu cedo a desconfiar (um efeito geracional, 4.3). Um escândalo ou uma guerra também pode mover partidos inteiros: o Vietnã dividiu os democratas em 1968.</p>
      <p>Atenção aos limites dos dados. As medições vêm de organizações diferentes: o American National Election Studies até 2012 e o Pew Research Center depois, que pesquisa online desde 2020. Fontes: Pew Research Center, “Public Trust in Government: 1958–2025” (dezembro de 2025).</p>`,
    cam: { target: [ST.trust, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'trustline', look: {}, scene: 'trust',
    fig: "Confiança no governo desde 1958",
  },
  {
    kicker: '4.5', title: "Medindo a opinião pública", sub: "pesquisas científicas",
    body: `
      <p class="lede">Uma <b>pesquisa científica</b> faz a uma amostra escolhida com cuidado uma pergunta redigida com cuidado e relata o que consegue sustentar.</p>
      <p>O currículo AP cita quatro tipos:</p>
      <ul>
        <li>As <b>pesquisas de opinião</b> medem a opinião sobre temas: aprovação do presidente, apoio a um projeto de lei.</li>
        <li>As <b>pesquisas de referência (benchmark)</b> criam uma visão de base sobre um candidato, geralmente no início de uma campanha.</li>
        <li>As <b>pesquisas de acompanhamento (tracking)</b> seguem como as opiniões sobre um candidato mudam durante a campanha, consultando uma nova amostra a cada poucos dias.</li>
        <li>As <b>pesquisas de boca de urna (exit polls)</b> questionam os eleitores ao saírem do local de votação, para saber por que votaram como votaram. (As pesquisas de entrada fazem o mesmo quando os eleitores chegam, como nos caucuses de Iowa.)</li>
      </ul>
      <p>O coração da pesquisa é a <b>amostra aleatória</b>: todo membro da população tem a mesma chance de ser escolhido, então a amostra é <b>representativa</b>. Uma <b>pesquisa de massa</b> com cerca de 1,000 adultos escolhidos aleatoriamente pode descrever uma nação de mais de 250 milhões de adultos. Um <b>grupo focal</b>, uma dúzia de pessoas conversando com um moderador, mostra por que as pessoas pensam como pensam, mas é pequeno demais e selecionado demais para medir quantas pensam assim.</p>
      <p>Até uma amostra aleatória perfeita erra um pouco: é o <b>erro amostral</b>. A figura sorteia ${M.POLL.k} amostras aleatórias de ${M.POLL.n}; elas variam de ${pc(Math.min(...PS))} a ${pc(Math.max(...PS))} em torno do valor verdadeiro ${pc(T)}. A amostra ${miss + 1} (${pc(PS[miss])}) cai fora da faixa: cerca de 1 amostra em 20 cai.</p>`,
    cam: { target: [ST.sample - 1.4, -0.4, 0], az: 14, el: 16, dist: 46 }, lit: 'draw', look: {}, scene: 'sample',
    fig: "Cada amostra erra um pouco",
  },
  {
    kicker: '4.5', title: "A margem de erro", sub: "quão longe uma amostra aleatória provavelmente erra",
    body: `
      <p class="lede">A <b>margem de erro</b> diz quão longe o resultado de uma pesquisa provavelmente está da verdade apenas por causa da amostragem.</p>
      <p>Os pesquisadores informam uma margem de 95%: em 95 amostras de cada 100, o resultado fica dentro dela. Para uma porcentagem de uma amostra aleatória de <i>n</i> pessoas, o valor máximo da margem é</p>
      <div class="eq">margem de erro = ±1.96 × √(0.25 / <i>n</i>) ≈ ±1 / √<i>n</i></div>
      ${moeRow}
      <p>Uma pesquisa nacional com 1,000 pessoas informa ±${f1(M.moe(1000))} pontos. Amostras maiores ajudam, mas devagar: para reduzir a margem à metade, é preciso quadruplicar a amostra. Na figura, conforme a torre da amostra cresce de ${M.MOEN.lo} para ${M.MOEN.hi.toLocaleString('en-US')} respondentes, o intervalo em torno de um resultado de ${M.MOEN.phat}% diminui de ±${f1(M.moe(M.MOEN.lo))} para ±${f1(M.moe(M.MOEN.hi))}. O tamanho da população quase não importa: 1,000 pessoas descrevem uma cidade ou um país mais ou menos igualmente bem.</p>
      <p>Leia os resultados com ela em mente. Se uma pesquisa com 1,000 pessoas dá 48% ao candidato A e 46% ao B, a vantagem de 2 pontos é menor que a margem: a disputa é um <b>empate estatístico</b>, apertada demais para prever. (A margem sobre a <i>diferença</i> entre dois candidatos é ainda maior que a de cada parcela.)</p>
      <p>A margem de erro cobre apenas o erro amostral. Ela nada diz sobre uma amostra enviesada, uma pergunta tendenciosa ou respostas falsas: são os assuntos das próximas duas páginas.</p>`,
    cam: { target: [ST.moe - 1.4, 0, 0], az: -6, el: 6, dist: 43 }, lit: 'interval', look: {}, scene: 'moe',
    fig: "Quadruplique a amostra, reduza a margem à metade",
  },
  {
    kicker: '4.6', title: "Avaliando dados de pesquisas: quem foi consultado", sub: "amostras enviesadas",
    body: `
      <p class="lede">Uma pesquisa é tão boa quanto sua amostra. Uma amostra que deixa algumas pessoas de fora de forma sistemática é <b>enviesada</b>, e nenhum tamanho de amostra resolve isso.</p>
      <p>A figura mostra o mesmo eleitorado hipotético, pesquisado do jeito barato: uma pesquisa online <b>de adesão voluntária</b>, que só algumas pessoas veem e respondem, a faixa azul. Esses eleitores aprovam menos: ${pc(M.OPTIN_P)} contra ${pc(T)} no total. Vinte amostras de adesão voluntária de ${M.POLL.n} se agrupam bem perto de ${pc(M.OPTIN_P)}. Todas as ${M.POLL.k} erram o valor verdadeiro por muito mais que a margem de erro, e ${M.HITS.bias} caem na faixa. Precisas, e erradas.</p>
      <p>O caso clássico é o de 1936. A <i>Literary Digest</i> enviou por correio cerca de 10 milhões de cédulas, tiradas em grande parte de listas de proprietários de carros, assinantes de telefone e seus próprios leitores, e recebeu cerca de 2.4 milhões de volta. Previu que Alf Landon venceria Franklin Roosevelt. Roosevelt ganhou 60.8% do voto popular e 46 dos 48 estados. A amostra era enorme, mas suas listas favoreciam os americanos mais ricos durante a Depressão, e quem escolheu responder não era típico.</p>
      <p>Fique atento a:</p>
      <ul>
        <li><b>Amostras autosselecionadas</b>: pesquisas por ligação, em sites e em redes sociais ouvem só quem escolhe responder, em geral os mais motivados.</li>
        <li><b>Não resposta</b>: se as pessoas que recusam diferem das que respondem, uma amostra aleatória se torna enviesada. Bons institutos ponderam seus resultados para coincidir com a composição conhecida da população.</li>
        <li><b>Quem é a população?</b> Todos os adultos, eleitores registrados e prováveis eleitores podem dar respostas diferentes.</li>
      </ul>`,
    cam: { target: [ST.bias - 2.0, -0.6, 0], az: 4, el: 22, dist: 39 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "Uma pesquisa por adesão voluntária deixa gente de fora",
  },
  {
    kicker: '4.5–4.6', title: "Avaliando dados de pesquisas: o que foi perguntado e o que foi afirmado", sub: "redação, confiabilidade e veracidade",
    body: `
      <p class="lede">A pesquisa é mais precisa com <b>enquadramento neutro</b>: redação específica e sem viés. Pequenas mudanças de palavras podem mover grandes números de respostas.</p>
      <p>A General Social Survey pergunta há muito tempo a metade de sua amostra sobre gastos com “welfare” (assistência social) e a outra metade sobre “assistance to the poor” (ajuda aos pobres). Muito mais pessoas dizem que se gasta pouco com a ajuda aos pobres. Na figura (contagens hipotéticas), ${W.yesA} de ${W.n} dizem que se gasta pouco na primeira redação e ${W.yesB} na segunda, com as mesmas pessoas passando de uma torre para outra. Uma <b>pergunta tendenciosa</b> (“Você não concorda que…?”) ou informação unilateral faz o mesmo de propósito; uma <b>push poll</b> é propaganda de campanha disfarçada de pesquisa.</p>
      <p>Julgue as afirmações de uma pesquisa por:</p>
      <ul>
        <li><b>Confiabilidade</b>: o mesmo método daria resultados consistentes? Confira outras pesquisas sobre a mesma pergunta.</li>
        <li><b>Veracidade</b>: os respondentes dizem a verdade? As pessoas relatam a mais atos socialmente aprovados, como votar.</li>
        <li><b>Relato preciso</b>: a manchete decorre dos dados, com a margem de erro e a amostra informadas?</li>
      </ul>
      <p>As pesquisas importam porque a opinião é uma fonte de influência política: os candidatos as usam para planejar, e os membros do Congresso para avaliar o apoio a uma questão. Elas também podem enganar. Em 1980, as pesquisas mostravam uma disputa apertada; Ronald Reagan venceu Jimmy Carter por cerca de 10 pontos. Em 2016, as pesquisas nacionais chegaram perto da vitória de Hillary Clinton por 2 pontos no voto popular, mas as pesquisas estaduais em Michigan, Pensilvânia e Wisconsin erraram as vitórias apertadas de Donald Trump ali e, com elas, o Colégio Eleitoral.</p>`,
    cam: { target: [ST.wording, 0, 0], az: -6, el: 12, dist: 28 }, lit: 'card', look: {}, scene: 'wording',
    fig: "As mesmas pessoas, palavras diferentes",
  },
  {
    kicker: '4.7', title: "Ideologias dos partidos políticos", sub: "liberal, conservador e libertário",
    body: `
      <p class="lede">Uma <b>ideologia política</b> responde a uma única pergunta de muitas formas: quanto o governo deve fazer, e em quê?</p>
      <p>Duas dimensões classificam a maioria dos americanos. Na largura, o papel do governo na <b>economia</b>; da frente para o fundo, seu papel na <b>vida pessoal e social</b>.</p>
      <ul>
        <li>Os <b>liberais</b> defendem mais ação do governo na economia (regulação, programas sociais, impostos sobre quem ganha mais) para promover a igualdade, e menos regulação governamental do comportamento pessoal.</li>
        <li>Os <b>conservadores</b> defendem menos governo na economia (impostos menores, menos regulações, livre mercado) e mais apoio aos valores tradicionais e à ordem social.</li>
        <li>Os <b>libertários</b> defendem pouco governo em ambas: livre mercado e máxima liberdade pessoal, com o governo limitado a proteger a propriedade e os direitos individuais.</li>
      </ul>
      <p>As plataformas do <b>Partido Democrata</b> geralmente se alinham mais às posições liberais, e as do <b>Partido Republicano</b>, às posições conservadoras. Os libertários têm seu próprio partido pequeno, embora muitos votem nos republicanos. As plataformas partidárias moldam os debates sobre políticas públicas: elas definem as questões e as soluções que cada partido vai defender.</p>
      <p>Na figura, cada tema eleva os eleitores que dizem sim. “${M.ISSUES[0].q}” eleva o lado esquerdo, “${M.ISSUES[1].q}” o fundo, “${M.ISSUES[2].q}” o lado direito. Liberais e libertários concordam em algumas questões sociais, conservadores e libertários em muitas questões econômicas. O mapa é estilizado; os eleitores reais são menos organizados, e muitos são moderados, sem ideologia coerente.</p>`,
    cam: { target: [ST.ideo - 0.4, -1.0, 0.3], az: -8, el: 38, dist: 34 }, lit: 'dem', look: {}, scene: 'ideo',
    fig: "Duas dimensões da ideologia",
  },
  {
    kicker: '4.8', title: "Ideologia e formulação de políticas", sub: "quem participa, e liberdade contra ordem",
    body: `
      <p class="lede">Como os EUA são uma democracia com uma sociedade diversa, a política pública em cada momento reflete as atitudes e crenças dos cidadãos que <b>escolhem participar</b>.</p>
      <p>Na figura (hipotética), os cidadãos mais jovens tendem ao liberalismo e os mais velhos ao conservadorismo. Os americanos mais velhos votam em taxas muito maiores, então o eleitorado, a prateleira de cima, é mais conservador que o conjunto dos cidadãos. A política, o ponteiro vermelho, acompanha os eleitores. Conforme o comparecimento dos jovens varia entre ${Math.round(100 * M.TO.youngLo)}% e ${Math.round(100 * M.TO.youngHi)}%, o ponteiro se move. Grupos que votam recebem políticas; programas para os americanos mais velhos, como a Previdência Social (Social Security), são difíceis de cortar em parte por esse motivo.</p>
      <p>Uma segunda dinâmica atravessa a política americana: equilibrar a <b>liberdade individual</b> e os esforços do governo para promover a <b>estabilidade e a ordem</b>.</p>
      <ul>
        <li>Após os ataques de 11 de setembro, o <b>USA PATRIOT Act</b> (2001) ampliou os poderes de vigilância do governo em nome da segurança. O <b>USA FREEDOM Act</b> (2015) encerrou a coleta em massa de registros telefônicos de americanos pela Agência de Segurança Nacional (National Security Agency), devolvendo o equilíbrio para o lado da liberdade.</li>
        <li>O <b>Personal Responsibility and Work Opportunity Reconciliation Act</b> (1996) substituiu o direito ao auxílio social por repasses globais aos estados e exigências de trabalho: aprovado por um Congresso republicano e sancionado por um presidente democrata.</li>
        <li>Os debates sobre o DREAM Act, um idioma nacional oficial e multiculturalismo versus assimilação giram em torno do que mantém unida uma sociedade diversa.</li>
      </ul>
      <p>A política muda com o tempo, conforme esses valores são pesados de modo diferente e conforme participam cidadãos diferentes.</p>`,
    cam: { target: [ST.turnout - 1.2, 0.4, 0], az: -6, el: 12, dist: 42 }, lit: 'policy', look: {}, scene: 'turnout',
    fig: "A política segue os eleitores",
  },
  {
    kicker: '4.9', title: "Ideologia e política econômica", sub: "regulação, e política fiscal keynesiana contra a do lado da oferta",
    body: `
      <p class="lede">As ideologias divergem sobre o papel do governo na <b>regulação do mercado</b>: os liberais defendem mais regulação, os conservadores menos, os libertários pouca ou nenhuma além da proteção dos direitos de propriedade e do comércio voluntário.</p>
      <p>O salário mínimo é o exemplo clássico. Os liberais tendem a defender aumentá-lo para beneficiar trabalhadores de baixa renda; conservadores e libertários tendem a se opor, como um custo que leva os empregadores a contratar menos. O mesmo vale para o imposto sobre heranças (estate tax): os liberais o defendem por limitar a desigualdade herdada; os conservadores o chamam de “imposto sobre a morte” que pesa sobre a poupança e as empresas familiares.</p>
      <p>A <b>política fiscal</b>, tributar e gastar, é feita pelo Congresso e pelo presidente. Duas posições:</p>
      <ul>
        <li><b>Keynesiana</b> (de John Maynard Keynes): numa recessão, o governo deve aumentar os gastos ou cortar impostos para estimular a demanda, mesmo por meio de empréstimos. Cada dólar gasto vira renda de alguém, e parte dela é gasta de novo. Na figura (hipotética), ${f1(R[0])} de gastos viram ${R.slice(1).map(f1).join(', then ')}: as rodadas diminuem, mas se somam, rumo a ${M.FIS.inject} × ${M.MULT} = ${M.FIS.inject * M.MULT}. O American Recovery and Reinvestment Act de 2009, com gastos e cortes de impostos estimados em US$ 787 bilhões quando aprovado (o Congressional Budget Office depois o estimou em cerca de US$ 830 bilhões), foi keynesiano. Os liberais geralmente preferem essa abordagem.</li>
        <li><b>Do lado da oferta</b> (supply-side): cortar alíquotas de impostos, especialmente sobre renda e investimento, e reduzir regulações, para que as pessoas trabalhem, poupem e invistam mais; a capacidade da economia cresce (a pilha vermelha). Os defensores argumentam que o crescimento pode compensar boa parte da receita perdida. O Economic Recovery Tax Act de 1981, de Ronald Reagan, reduziu a alíquota máxima do imposto de renda de 70% para 50%. Os conservadores geralmente preferem essa abordagem.</li>
      </ul>
      <p>Ambas são política fiscal: a diferença está em atuar pela <i>demanda</i> ou pelos <i>incentivos à produção</i>.</p>`,
    cam: { target: [ST.fiscal, -1.0, 0.3], az: -4, el: 28, dist: 50 }, lit: 'supply', look: {}, scene: 'fiscal',
    fig: "Duas teorias da política fiscal",
  },
  {
    kicker: '4.9', title: "Política monetária e o Fed", sub: "taxas de juros, definidas por uma agência independente",
    body: `
      <p class="lede">A <b>política monetária</b> é a ação do Federal Reserve para influenciar as taxas de juros, que afetam as condições econômicas em geral.</p>
      <p>O <b>Federal Reserve</b> (o Fed) é o banco central do país, criado pelo Congresso no Federal Reserve Act de 1913. É uma <b>agência independente</b>: seus sete governadores são indicados pelo presidente e confirmados pelo Senado para mandatos de 14 anos, e suas decisões não precisam da aprovação do Congresso nem do presidente. Por lei, busca o <b>pleno emprego</b> e a <b>estabilidade de preços</b> (a lei acrescenta taxas de juros moderadas no longo prazo).</p>
      <p>Seu Federal Open Market Committee define uma meta para a <b>taxa dos fundos federais</b> (federal funds rate), a taxa que os bancos cobram entre si por empréstimos de um dia; as outras taxas de juros a acompanham.</p>
      <ul>
        <li><b>Baixar a meta</b> (numa recessão): os empréstimos para casas, carros e máquinas ficam mais baratos, o crédito e o consumo sobem, e o emprego também. Na figura (hipotética), a meta cai de ${M.FED.hi}% para ${M.FED.lo}% e os empréstimos circulam mais rápido.</li>
        <li><b>Elevar a meta</b> (quando a inflação está alta demais): o crédito desacelera, e o consumo e os preços também.</li>
      </ul>
      <p>Hoje o Fed conduz as taxas principalmente pelos juros que paga sobre as reservas dos bancos, além das operações de mercado aberto (compra e venda de títulos do governo) e da taxa de redesconto. O compulsório, um instrumento de livros mais antigos, é 0% desde março de 2020.</p>
      <p>Não confunda as duas na prova: a política <b>fiscal</b> é do Congresso e do presidente, tributos e gastos; a política <b>monetária</b> é do Fed, taxas de juros. Isolar o Fed das eleições permite que ele tome decisões impopulares, como subir os juros antes de uma eleição, mas os críticos perguntam se autoridades não eleitas devem ter tanto poder.</p>`,
    cam: { target: [ST.fed, -0.6, 0], az: -4, el: 12, dist: 38 }, lit: 'rate', look: {}, scene: 'fed',
    fig: "O Fed move os juros; o crédito acompanha",
  },
  {
    kicker: '4.10', title: "Ideologia e política social", sub: "qual governo, se algum, deve agir?",
    body: `
      <p class="lede">Em questões sociais como educação e saúde pública, as ideologias divergem sobre quanto o governo deve agir, e <i>qual</i> governo.</p>
      <ul>
        <li>As ideologias <b>liberais</b> geralmente defendem mais envolvimento do governo nacional, deixando menos para os estados: padrões nacionais e financiamento nacional.</li>
        <li>As ideologias <b>conservadoras</b> geralmente defendem menos envolvimento nacional, deixando mais para os estados, que estão mais próximos do povo e podem testar abordagens diferentes.</li>
        <li>As ideologias <b>libertárias</b> geralmente defendem pouco envolvimento nacional ou estadual, exceto para proteger a propriedade privada ou a liberdade individual.</li>
      </ul>
      <p>A figura divide ${M.LV.tokens} partes da responsabilidade pela educação e pela saúde pública entre as três visões (uma divisão estilizada):</p>
      ${splitTable}
      <p>As tendências políticas refletem qual perspectiva está vencendo nos partidos. O No Child Left Behind Act (2002) ampliou o papel federal nas escolas com regras nacionais de testes; o Every Student Succeeds Act (2015) devolveu grande parte dessa autoridade aos estados. O Affordable Care Act (2010) ampliou o papel nacional no seguro de saúde.</p>
      <p>Os tribunais costumam decidir qual nível age. <i>Zelman v. Simmons-Harris</i> (2002) manteve os vouchers escolares de Cleveland, que podiam ser usados em escolas religiosas. <i>Obergefell v. Hodges</i> (2015) substituiu as diferentes leis estaduais sobre casamento por um direito nacional ao casamento entre pessoas do mesmo sexo. <b>Privacidade e liberdade individual</b>: <i>Roe v. Wade</i> (1973) extraiu um direito à privacidade da liberdade garantida pela Décima Quarta Emenda para proteger o aborto, e <i>Planned Parenthood v. Casey</i> (1992) manteve seu núcleo. Ambas foram revogadas por <i>Dobbs v. Jackson Women’s Health Organization</i> (2022), que devolveu a política sobre o aborto aos estados e a seus representantes eleitos.</p>`,
    cam: { target: [ST.levels, -0.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'tokens', look: {}, scene: 'levels',
    fig: "Nacional, estadual ou nenhum",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pollFacts = key => s => { const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k]; return [['sample', `${k + 1} of ${M.POLL.k}`], ['n', `${M.POLL.n}`], ['p̂', pc(p)], ['interval', `${f1(p - E)} a ${f1(p + E)}%`], ["proporção real", pc(T)]]; };
const mkt = s => M.mktAt(M.clk(s, 'market'));
const socW = (key) => s => { const age = M.socAge(M.clk(s, 'social')); return [['age', `${Math.round(age)}`], ["influência agora", `${Math.round(100 * M.weight(key, age))}%`]]; };
const yr = s => M.cohYear(M.clk(s, 'cohort'));
const ideoFacts = g => () => { const v = M.VOTERS.filter(x => x.g === g || (g === 'mod' && x.g === 'com')); return [['voters', `${v.length}`], ...M.ISSUES.map((I, k) => [I.q, `${Math.round(100 * v.filter(x => M.yes(x, k)).length / v.length)}% sim`])]; };
const fis = s => M.fisAt(M.clk(s, 'fiscal'));
const rate = s => M.fedRate(M.clk(s, 'fed'));
const lv = s => M.SPLIT[M.lvAt(M.clk(s, 'levels')).k];
export const PLATES = {
  electorate: { text: `Um eleitorado hipotético de ${M.N_POP.toLocaleString('en-US')} eleitores, uma bola para cada um (em uma pesquisa real, cada um representaria muitos milhares). As vermelhas aprovam. A aprovação é maior à esquerda do que à direita.`, facts: () => [['voters', M.N_POP.toLocaleString('en-US')], ['approve', pc(T)]] },
  draw: { text: `Uma amostra aleatória simples: ${M.POLL.n} eleitores, e cada eleitor tem a mesma chance de ser escolhido a cada vez. Na bandeja, os que aprovam vêm primeiro, então a largura da parte vermelha é a proporção da amostra.`, facts: pollFacts('sample') },
  estimates: { text: `A estimativa de cada amostra, um ponto por amostra. A faixa azul é a proporção verdadeira ± a margem de erro; cerca de 95% das amostras aleatórias caem nela.`, facts: () => [['samples', `${M.POLL.k}`], ["na faixa", `${M.HITS.sample}`], ['margin', `±${f1(E)} pontos`]] },
  optin_pop: { text: "O mesmo eleitorado. A aprovação é menor entre os eleitores da direita, justamente os que uma pesquisa de adesão voluntária consegue ouvir.", facts: () => [["aprovam, todos", pc(T)], ["aprovam, alcançados", pc(M.OPTIN_P)]] },
  reach: { text: `Os eleitores que uma pesquisa on-line de adesão voluntária alcança: as ${M.POP.reach} colunas da direita. Todos os outros não têm chance alguma de ser consultados.`, facts: () => [['reached', `${M.POP.reach * M.POP.rows} of ${M.N_POP}`], ["a aprovação deles", pc(M.OPTIN_P)]] },
  optin_draw: { text: `${M.POLL.n} respostas, todas das colunas alcançadas. Uma amostra grande do lugar errado.`, facts: pollFacts('bias') },
  optin_est: { text: "As estimativas da pesquisa voluntária se agrupam com firmeza, longe da verdade: viés. Sua dispersão é pequena, então a margem de erro parece tranquilizadora, mas ela mede apenas o acaso, não quem ficou de fora.", facts: () => [["estimativa média", pc(PB.reduce((a, b) => a + b) / PB.length)], ['truth', pc(T)], ["na faixa", `${M.HITS.bias} of ${M.POLL.k}`]] },
  roof: { text: "As visões sobre o papel do governo se apoiam em valores centrais compartilhados; leituras diferentes dos mesmos valores levam a visões diferentes.", facts: () => [["valores fundamentais", M.VALUES.map(v => v.name).join(', ')]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.key, { text: `${v.name}: ${v.def}.`, facts: () => [] }])),
  bakeryA: { text: "A Padaria A, em interesse próprio, tenta um preço mais alto. Os compradores vão para a B, então a A baixa o preço para igualar: a concorrência, e não uma ordem do governo, define o preço.", facts: s => [["preço de A", `$${mkt(s).pA.toFixed(2)}`], ["compradores em A", `${Math.round(mkt(s).nA)}`]] },
  bakeryB: { text: "A Padaria B vende ao preço corrente. A concorrência dela é o que disciplina a A.", facts: s => [["preço de B", `$${mkt(s).pB.toFixed(2)}`], ["compradores em B", `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  buyers: { text: "Cada comprador, em interesse próprio, vai aonde o pão é mais barato. Juntos, eles movem os padeiros com mais segurança do que uma regra.", facts: s => [["em A", `${Math.round(mkt(s).nA)}`], ["em B", `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  person: { text: "Uma pessoa crescendo. As mensagens que chegam até ela são a matéria-prima de suas crenças políticas.", facts: s => [['age', `${Math.round(M.socAge(M.clk(s, 'social')))}`]] },
  family: { text: "Família: o primeiro agente de socialização e geralmente o mais forte, sobretudo para a identificação partidária.", facts: socW('family') },
  school: { text: "Escola: aulas de educação cívica, o Juramento à Bandeira, eleições para representantes de turma; mais forte durante os anos escolares.", facts: socW('school') },
  peers: { text: "Pares: amigos e colegas de trabalho, com influência crescente na adolescência e na vida adulta.", facts: socW('peers') },
  civic: { text: "Ambientes sociais, incluindo organizações cívicas e religiosas: congregações, escoteiros, sindicatos, clubes.", facts: socW('civic') },
  media: { text: "Mídia: notícias, entretenimento e redes sociais, escolhidos cada vez mais para combinar com as próprias opiniões.", facts: socW('media') },
  events: { text: "Grandes eventos e o mundo em geral: uma guerra, um ataque, um escândalo; e, por meio da globalização, os valores de outros países.", facts: socW('events') },
  cohortA: { text: `A geração nascida em ${M.COH.A} (hipotética). O evento ocorre quando ela tem ${M.COH.event - M.COH.A}: suas opiniões caem e se recuperam. A lenta subida com a idade é um efeito do ciclo de vida.`, facts: s => { const a = Math.min(yr(s) - M.COH.A, 80); return [['age', `${Math.round(a)}`], ['conservative', pc(M.cohA(a))]]; } },
  cohortB: { text: `A geração nascida em ${M.COH.B} (hipotética). O evento ocorre quando ela tem ${M.COH.event - M.COH.B} e a deixa ${M.COH.shift} pontos mais baixa para a vida toda: um efeito geracional.`, facts: s => { const a = yr(s) - M.COH.B; return a < 18 ? [['age', `${Math.round(a)}`]] : [['age', `${Math.round(a)}`], ['conservative', pc(M.cohB(a))], ['born ' + M.COH.A + " nessa idade", pc(M.cohA(a))]]; } },
  trustline: { text: "Proporção que confia que o governo em Washington faz o que é certo quase sempre ou na maioria das vezes. American National Election Studies 1958–2012; Pew Research Center 2013–2025.", facts: s => { const x = M.trustX(M.clk(s, 'trust')); return [['year', `${Math.floor(x)}`], ['trust', `${Math.round(M.trustAt(x))}%`], ['peak', `${M.TRUST_PEAK.v}% em ${M.TRUST_PEAK.year}`], ['latest', `${M.TRUST_LAST.v}%, ${M.TRUST_LAST.when}`]]; } },
  flags: { text: "Eventos que mexeram com a confiança: a Guerra do Vietnã, o caso Watergate, os atentados de 11 de setembro, a crise financeira de 2008.", facts: () => M.EVENTS.map(e => [e.name, `${Math.floor(e.x)}`]) },
  gallup: { text: "Uma união em torno da bandeira: semanas após os atentados de 11 de setembro, a confiança saltou ao nível mais alto em décadas.", facts: () => [["Gallup", `${M.GALLUP_2001.v}%, ${M.GALLUP_2001.when}`], ["NES, 2000", `${trust(2000)}%`], ["NES, 2002", `${trust(2002)}%`]] },
  moecurve: { text: "A margem de erro de 95% de uma porcentagem de uma amostra aleatória, no seu valor máximo (divisão 50–50): 1.96·√(0.25/n), próxima de 1/√n.", facts: s => { const n = M.moeN(M.clk(s, 'moe')); return [['n', n.toLocaleString('en-US')], ['margin', `±${f1(M.moe(n))} pontos`]]; } },
  tower: { text: "A amostra, uma placa para cada 100 respondentes.", facts: s => [['respondents', M.moeN(M.clk(s, 'moe')).toLocaleString('en-US')]] },
  interval: { text: `Um resultado hipotético de ${M.MOEN.phat}%, mais ou menos a margem de erro: o intervalo em que o valor verdadeiro provavelmente está.`, facts: s => { const e = M.moe(M.moeN(M.clk(s, 'moe'))); return [['interval', `${f1(M.MOEN.phat - e)}% a ${f1(M.MOEN.phat + e)}%`]]; } },
  card: { text: "Duas formulações da mesma pergunta sobre gastos. Uma redação específica e neutra torna a pesquisa mais precisa; palavras carregadas mudam as respostas.", facts: s => [["perguntando agora", M.wordAt(M.clk(s, 'wording')) < 0.5 ? "“assistência aos pobres”" : '“welfare”']] },
  toolittle: { text: "Quem diz que se gasta pouco.", facts: s => [["pouco demais", `${M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB} of ${W.n}`]] },
  other: { text: "Quem diz que o gasto está adequado ou é excessivo.", facts: s => [['other', `${W.n - (M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB)} of ${W.n}`]] },
  liberal: { text: "Liberais: mais governo na economia, menos na vida pessoal.", facts: ideoFacts('lib') },
  conservative: { text: "Conservadores: menos governo na economia, mais apoio a valores tradicionais e à ordem.", facts: ideoFacts('con') },
  libertarian: { text: "Libertários: pouco governo na economia e na vida pessoal.", facts: ideoFacts('lbt') },
  moderate: { text: "Moderados, perto do centro em ambos, e os que querem mais governo em ambos (às vezes chamados de comunitaristas ou populistas).", facts: ideoFacts('mod') },
  dem: { text: "As plataformas do Partido Democrata geralmente se alinham mais com as posições liberais.", facts: () => [] },
  rep: { text: "As plataformas do Partido Republicano geralmente se alinham mais com as posições conservadoras.", facts: () => [] },
  young: { text: "Cidadãos com menos de 30 anos (hipotético), tendendo ao liberalismo. O comparecimento deles oscila; quando ficam em casa, a política se afasta deles.", facts: s => [['turnout', `${Math.round(100 * M.youngTurnout(M.clk(s, 'turnout')))}%`]] },
  old: { text: "Cidadãos com 65 anos ou mais (hipotético), tendendo ao conservadorismo, votando em um nível alto e estável.", facts: () => [['turnout', `${Math.round(100 * M.TO.old)}%`]] },
  policy: { text: "A política segue a posição média de quem vota, não a de todos os cidadãos.", facts: s => [['policy', M.policyAt(M.youngTurnout(M.clk(s, 'turnout'))).toFixed(2)], ["todos os cidadãos", M.ALL_MEAN.toFixed(2)], ['scale', "−1 liberal … 1 conservador"]] },
  keynes: { text: `Política fiscal keynesiana: os gastos do governo (ou cortes de impostos para os consumidores) iniciam rodadas de gastos. Com ${M.FIS.mpc * 100}% de cada rodada sendo gasto de novo, as rodadas somam ${M.MULT} vezes a primeira.`, facts: s => { const a = fis(s); return [['round', `${a.lap + 1}`], ["esta rodada", f1(R[a.lap])], ["total até agora", f1(M.spentBy(a.t))], ["no final", `${M.FIS.inject * M.MULT}`]]; } },
  supply: { text: "Política fiscal pelo lado da oferta: alíquotas menores deixam mais para poupar e investir; o novo capital aumenta o que a economia pode produzir.", facts: s => [["rodadas de investimento", `${Math.min(Math.floor(fis(s).t + 0.001), M.FIS.laps)}`]] },
  fomc: { text: "O Federal Reserve, uma agência independente. Seu Federal Open Market Committee define a meta da taxa de fundos federais, buscando o máximo emprego e preços estáveis.", facts: () => [['created', "Federal Reserve Act, 1913"], ['governors', "7, com mandatos de 14 anos"]] },
  rate: { text: "A taxa-meta (valores hipotéticos). Reduzida para combater uma recessão, aumentada para combater a inflação.", facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  bank: { text: "Os bancos tomam e concedem empréstimos a taxas que seguem a meta do Fed.", facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  economy: { text: "Famílias e empresas tomam empréstimos para comprar casas, carros e equipamentos. Crédito mais barato, mais empréstimos e mais gastos.", facts: s => [['borrowing', `${Math.round(100 * M.flow(rate(s)))}% do seu máximo`]] },
  loans: { text: "Empréstimos saindo: um fluxo grosso quando as taxas estão baixas, fino quando estão altas.", facts: s => [['borrowing', `${Math.round(100 * M.flow(rate(s)))}% do seu máximo`]] },
  national: { text: "O governo nacional: o Congresso, o presidente, agências federais como o Departamento de Educação.", facts: s => [["participações agora", `${lv(s).n[0]} of ${M.LV.tokens}`]] },
  states: { text: "Os 50 estados, que administram a maioria das escolas e dos departamentos de saúde pública.", facts: s => [["participações agora", `${lv(s).n[1]} of ${M.LV.tokens}`]] },
  private: { text: "Indivíduos, famílias e mercados: deixado à escolha privada, com o governo protegendo a propriedade e a liberdade.", facts: s => [["participações agora", `${lv(s).n[2]} of ${M.LV.tokens}`]] },
  tokens: { text: "Parcelas de responsabilidade pela educação e pela saúde pública, que mudam conforme a visão muda (uma divisão estilizada).", facts: s => [['view', lv(s).name], ["nacional · estados · privado", lv(s).n.join(' · ')]] },
};
