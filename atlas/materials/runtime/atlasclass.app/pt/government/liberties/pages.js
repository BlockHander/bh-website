// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Dates, cases and numbers come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`, y = v => Math.floor(v);
const R = M.RELIG, B = M.BROWN, S = M.SEATS;
const incTable = `<table class="data"><tr><th>direito</th><th>caso</th><th>ano</th></tr>${M.INC.filter(r => ['speech', 'press', "livre exercício", 'establishment', "regra de exclusão", 'counsel', 'self-incrimination', "manter e portar armas", "multas excessivas"].includes(r.right)).map(r => `<tr><td>${r.right} (${r.am})</td><td><i>${r.kase}</i></td><td>${r.year}</td></tr>`).join('')}</table>`;
const caseList = list => `<table class="data"><tr><th>caso</th><th>o que o governo fez</th><th>decisão</th></tr>${list.map(r => `<tr><td><i>${r.name}</i>, ${r.year}</td><td>${r.act}</td><td>${r.out}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Liberdades civis e direitos civis", sub: "a Declaração de Direitos e a igual proteção",
    body: `
      <p class="lede">Uma liberdade é um limite ao que o governo pode fazer com você. Um direito é a garantia de que o governo vai tratar você como trata todos os outros.</p>
      <p>Na figura, o governo nacional avança em direção ao povo, uma ação por vez. Cada avanço é barrado por uma das dez tábuas: as dez primeiras emendas, a <b>Declaração de Direitos</b> (Bill of Rights), ratificada em ${M.RATIFIED}.</p>
      <p><b>Liberdades civis</b> são as proteções do indivíduo contra o governo: falar, praticar uma religião, publicar, possuir armas e ser tratado de forma justa quando acusado de um crime. <b>Direitos civis</b> são proteções contra a discriminação: a garantia, principalmente na <b>Cláusula de Igual Proteção</b> da Décima Quarta Emenda, de que a lei trata as pessoas da mesma forma, seja qual for sua raça, sexo ou outro grupo.</p>
      <p>Nenhum dos dois é absoluto. A Suprema Corte pondera cada liberdade com a ordem e a segurança públicas, caso a caso, e essa linha muda com o tempo. O capítulo trata da Primeira e da Segunda Emendas, de como a Declaração de Direitos passou a vincular os estados, dos direitos dos acusados e da privacidade, e depois dos movimentos que conquistaram os direitos civis, das leis que conquistaram e dos casos sobre igual proteção e ação afirmativa.</p>`,
    cam: { target: [ST.bill, -1.2, 0.3], az: -10, el: 34, dist: 42 }, lit: 'a1', look: {}, scene: 'bill',
    fig: "Dez limites ao governo",
  },
  {
    kicker: '3.1', title: "A Declaração de Direitos", sub: "liberdades garantidas contra o governo",
    body: `
      <p class="lede">A Declaração de Direitos lista o que o governo nacional não pode fazer contra os indivíduos.</p>
      <p>Os antifederalistas se recusaram a aceitar uma Constituição sem ela, e os federalistas a prometeram. O Primeiro Congresso propôs as emendas; os estados ratificaram dez delas até ${M.RATIFIED}. Clique em uma tábua para ler o que ela protege.</p>
      <ul>
        <li><b>I–IV</b>: expressão e religião, armas, o lar e a pessoa (sem buscas e apreensões não razoáveis).</li>
        <li><b>V–VIII</b>: os direitos dos acusados: devido processo legal, sem duplo julgamento nem autoincriminação forçada, julgamento rápido e público por júri com advogado, sem penas cruéis e incomuns.</li>
        <li><b>IX</b>: a enumeração de alguns direitos não nega outros que o povo conserva. <b>X</b>: os poderes não delegados à nação são reservados aos estados ou ao povo.</li>
      </ul>
      <p>Como foi escrita, a Declaração de Direitos limitava apenas o governo nacional: “<i>O Congresso</i> não fará nenhuma lei …”. A Suprema Corte decidiu assim em <i>Barron v. Baltimore</i> (1833). Só depois da Décima Quarta Emenda (1868) a Corte começou, direito por direito, a obrigar os estados a respeitá-la (3.7).</p>
      <p>Os tribunais protegem essas liberdades pelo <b>controle judicial de constitucionalidade</b> (judicial review): uma lei que viola uma delas é declarada inconstitucional. O exame pede que você identifique a emenda envolvida em um cenário e explique como um caso a aplica.</p>`,
    cam: { target: [ST.bill, -1.0, 0.5], az: 12, el: 30, dist: 38 }, lit: 'people', look: {}, scene: 'bill',
    fig: "As dez primeiras emendas",
  },
  {
    kicker: '3.2', title: "Liberdade de religião", sub: "estabelecimento e livre exercício",
    body: `
      <p class="lede">“O Congresso não fará nenhuma lei relativa ao estabelecimento de uma religião, ou que proíba o seu livre exercício.”</p>
      <p>Duas cláusulas, puxando em sentidos opostos. A <b>Cláusula de Estabelecimento</b> (Establishment Clause) impede o governo de patrocinar ou favorecer uma religião (o “muro de separação” de Jefferson). A <b>Cláusula de Livre Exercício</b> (Free Exercise Clause) impede o governo de punir a prática religiosa. O governo deve se manter na faixa entre as duas: a figura leva cada caso até onde a Corte o colocou.</p>
      ${caseList(R)}
      <p><b><i>Engel v. Vitale</i></b> (obrigatório): mesmo uma oração voluntária e não denominacional, escrita pelo estado e conduzida em escolas públicas, viola a Cláusula de Estabelecimento. <b><i>Wisconsin v. Yoder</i></b> (obrigatório): Wisconsin não podia obrigar pais amish a manter os filhos na escola após a oitava série; o modo de vida amish pesou mais que o interesse do estado em um ou dois anos a mais de escolaridade.</p>
      <p>Por muito tempo, a Corte avaliou o estabelecimento pelos três critérios de <i>Lemon</i> (um propósito secular, um efeito principal que nem promove nem inibe a religião, nenhum envolvimento excessivo). Em <i>Kennedy v. Bremerton School District</i> (2022), a Corte disse que havia “abandonado há muito tempo <i>Lemon</i>”: a cláusula agora é interpretada com “referência a práticas e entendimentos históricos”. Apostilas ainda podem ensinar <i>Lemon</i>; conheça-o e saiba que ele não é mais o teste.</p>`,
    cam: { target: [ST.relig, -0.9, 0], az: -6, el: 30, dist: 38 }, lit: 'estab', look: {}, scene: 'relig',
    fig: "Entre dois muros",
  },
  {
    kicker: '3.3', title: "Liberdade de expressão", sub: "expressão simbólica e expressão na escola",
    body: `
      <p class="lede">A Primeira Emenda protege a expressão, não apenas palavras: usar, queimar ou exibir algo para fazer um protesto é <b>discurso simbólico</b>.</p>
      <p>Em dezembro de 1965, três estudantes de Des Moines, Iowa, usaram braçadeiras pretas na escola para protestar contra a Guerra do Vietnã e foram suspensos. Em <b><i>Tinker v. Des Moines Independent Community School District</i></b> (${M.TINKER.year}, ${M.TINKER.vote}, obrigatório) a Corte decidiu que as suspensões eram inconstitucionais: “Dificilmente se pode argumentar que alunos ou professores deixam seus direitos constitucionais à liberdade de fala ou de expressão na porta da escola.”</p>
      <p>Na figura, os alunos atravessam o portão com suas braçadeiras, sem mudá-las. Uma escola só pode restringir a fala dos alunos se ela causar uma <b>perturbação substancial</b> da escola ou violar os direitos de outras pessoas; uma braçadeira silenciosa não fez nenhuma das duas coisas.</p>
      <p>Casos posteriores impuseram limites. As escolas podem punir falas obscenas em uma assembleia (<i>Bethel v. Fraser</i>, 1986), controlar um jornal patrocinado pela escola (<i>Hazelwood v. Kuhlmeier</i>, 1988) e punir, em um evento escolar, falas que promovam o uso de drogas ilegais (<i>Morse v. Frederick</i>, 2007). Fora do campus, o poder da escola é menor (<i>Mahanoy Area School District v. B.L.</i>, 2021).</p>
      <p>Fora da escola, queimar a bandeira em protesto é protegido (<i>Texas v. Johnson</i>, 1989, 5–4), assim como até um piquete de ódio sobre um assunto público (<i>Snyder v. Phelps</i>, 2011).</p>`,
    cam: { target: [ST.gate, -0.4, 0], az: -22, el: 16, dist: 36 }, lit: 'students', look: {}, scene: 'gate',
    fig: "Pelo portão da escola",
  },
  {
    kicker: '3.3', title: "Quando a expressão pode ser punida", sub: "do perigo claro e iminente à ação ilegal iminente",
    body: `
      <p class="lede">A fala não é protegida de forma absoluta. A questão é onde fica a linha, e a Corte já a deslocou.</p>
      <p>Em 1917, Charles Schenck enviou panfletos pelo correio incentivando homens a resistir ao recrutamento e foi condenado com base na Lei de Espionagem de 1917. Em <b><i>Schenck v. United States</i></b> (1919, obrigatório), uma Corte unânime manteve a condenação: “A questão, em cada caso, é se as palavras usadas o são em circunstâncias e têm natureza tais que criem um <b>perigo claro e iminente</b> de provocar os males concretos que o Congresso tem o direito de prevenir.” E também: “A mais rigorosa proteção da liberdade de expressão não protegeria um homem que gritasse falsamente ‘fogo’ em um teatro e causasse pânico.”</p>
      <p>Esse teste permitia ao governo punir uma ampla zona de fala, em vermelho na figura. Cinquenta anos depois, <b><i>Brandenburg v. Ohio</i></b> (1969) o restringiu: defender o uso da força ou a violação da lei é protegido “exceto quando tal defesa for dirigida a incitar ou produzir <b>ação ilegal iminente</b> e for provável que incite ou produza essa ação.” Brandenburg é o teste atual; o de <i>Schenck</i> é a história que o exame pede que você explique.</p>
      <p>Outras falas nunca foram protegidas, ou têm menos proteção: ameaças reais, obscenidade, difamação, escrita (calúnia/libel) ou falada (slander) (para autoridades públicas, apenas declarações falsas feitas com “malícia real”, <i>New York Times v. Sullivan</i>, 1964) e palavras de provocação (fighting words). O governo também pode estabelecer regras neutras quanto ao conteúdo sobre <b>tempo, lugar e modo</b>, como licenças para uma passeata.</p>`,
    cam: { target: [ST.tests, -1.3, 0], az: -8, el: 38, dist: 31 }, lit: 'zone', look: {}, scene: 'tests',
    fig: "A zona encolhe",
  },
  {
    kicker: '3.4', title: "Liberdade de imprensa", sub: "sem restrição prévia",
    body: `
      <p class="lede">O governo pode punir certas coisas depois de publicadas. Impedir a publicação de antemão, a <b>restrição prévia</b> (prior restraint), quase nunca é permitido.</p>
      <p>Em ${M.PRESS.dates[0]}, o <i>New York Times</i> começou a publicar os <b>Documentos do Pentágono</b> (Pentagon Papers), uma história sigilosa da Guerra do Vietnã feita pelo Departamento de Defesa. Em ${M.PRESS.dates[1]}, o governo Nixon obteve uma ordem de um tribunal federal para interromper a série, alegando que ela ameaçava a segurança nacional. O <i>Washington Post</i> também foi levado à justiça.</p>
      <p>Em <b><i>New York Times Co. v. United States</i></b> (${M.PRESS.dates[2]}, ${M.PRESS.vote}, obrigatório), a Corte decidiu a favor dos jornais em uma breve opinião não assinada: “Qualquer sistema de restrições prévias à expressão chega a esta Corte com uma forte presunção contra sua validade constitucional”, e o governo não havia cumprido seu pesado ônus. Na figura, a ordem vermelha desce entre a imprensa e os leitores e é levantada.</p>
      <p>O caso se baseia em <i>Near v. Minnesota</i> (1931), que primeiro considerou inconstitucional a restrição prévia à imprensa por um estado. Uma imprensa livre informa os eleitores e fiscaliza o governo (um <b>cão de guarda</b>, ou watchdog), por isso a Corte coloca a barreira para impedi-la muito alta; calúnia e outros danos podem ser tratados depois.</p>`,
    cam: { target: [ST.press, -0.8, 0], az: -12, el: 18, dist: 42 }, lit: 'restraint', look: {}, scene: 'press',
    fig: "Uma restrição suspensa",
  },
  {
    kicker: '3.5', title: "O direito de portar armas", sub: "Heller, McDonald, Bruen, Rahimi",
    body: `
      <p class="lede">“Sendo necessária à segurança de um Estado livre uma milícia bem regulada, o direito do povo de manter e portar armas não será violado.”</p>
      <p>Durante grande parte da história dos EUA, a Corte disse pouco sobre a Segunda Emenda. Quatro casos hoje a definem; a figura acende cada quadrado da grade quando o respectivo caso chega.</p>
      <ul>
        <li><i>District of Columbia v. Heller</i> (2008, 5–4): um direito <b>individual</b> de manter uma arma de mão em casa para autodefesa, não apenas para o serviço na milícia. D.C. é federal, portanto isso vinculou o governo nacional.</li>
        <li><b><i>McDonald v. Chicago</i></b> (2010, 5–4, obrigatório): o direito é incorporado por meio da Décima Quarta Emenda e vincula estados e cidades. A proibição de armas de mão em Chicago caiu.</li>
        <li><i>New York State Rifle &amp; Pistol Association v. Bruen</i> (2022, 6–3): o direito se estende ao porte de uma arma de mão em público; Nova York não podia exigir “causa justa” para uma licença. Uma lei sobre armas deve ser compatível com a tradição histórica do país de regulação de armas de fogo.</li>
        <li><i>United States v. Rahimi</i> (2024, 8–1): manteve a lei federal que desarma uma pessoa sob ordem de restrição por violência doméstica. O direito não é ilimitado; limites com análogos históricos permanecem (em azul na figura).</li>
      </ul>
      <p>O debate é o tema do capítulo em miniatura: a liberdade individual contra a segurança pública, com a Corte decidindo onde a história traça a linha.</p>`,
    cam: { target: [ST.guns, -1.4, 0], az: -8, el: 36, dist: 32 }, lit: 'gunright', look: {}, scene: 'guns',
    fig: "Até onde o direito alcança",
  },
  {
    kicker: '3.6', title: "Liberdade e ordem", sub: "equilibrando a liberdade e a segurança pública",
    body: `
      <p class="lede">Todo caso sobre uma liberdade civil pesa a liberdade do indivíduo contra o interesse do governo na ordem e na segurança.</p>
      <p>A figura solta casos sobre uma balança, um de cada vez, no lado que venceu:</p>
      <table class="data"><tr><th>caso</th><th>em jogo</th><th>prevaleceu</th></tr>${M.BAL.map(k => `<tr><td><i>${k.name}</i>, ${k.year}</td><td>${k.t}</td><td>${k.w}</td></tr>`).join('')}</table>
      <p>O peso de que o governo precisa depende do direito. Uma lei que restringe a fala pelo seu conteúdo, ou um direito fundamental, recebe <b>escrutínio estrito</b> (strict scrutiny): ela deve atender a um interesse imperioso pelos meios mais restritos possíveis. Regras neutras quanto ao conteúdo sobre tempo, lugar e modo recebem menos. Para a Segunda Emenda, <i>Bruen</i> substituiu esse tipo de ponderação por um teste de história e tradição.</p>
      <p>Dois debates que o exame menciona: a <b>Oitava Emenda</b> e a pena de morte (invalidada como era aplicada então em <i>Furman v. Georgia</i>, 1972; permitida novamente sob novas leis em <i>Gregg v. Georgia</i>, 1976), e se a regulação de armas e a coleta de <b>metadados digitais</b> pelo governo (Segunda e Quarta Emendas) promovem a segurança pública ou violam direitos individuais.</p>
      <p>Guerras e emergências inclinaram a balança para a ordem (<i>Schenck</i>; o internamento de nipo-americanos mantido em <i>Korematsu v. United States</i>, 1944). Em tempos mais calmos, a Corte muitas vezes voltou-se para a liberdade. O exame pede que você explique, para um cenário, qual interesse uma decisão favoreceu e por quê.</p>`,
    cam: { target: [ST.balance, 0.4, 0], az: -4, el: 8, dist: 34 }, lit: 'balcase', look: {}, scene: 'balance',
    fig: "A balança pende",
  },
  {
    kicker: '3.7', title: "Incorporação seletiva", sub: "a Declaração de Direitos, aplicada aos estados",
    body: `
      <p class="lede">A Décima Quarta Emenda (1868) diz que nenhum estado poderá “privar qualquer pessoa da vida, da liberdade ou da propriedade sem o devido processo legal.” Por meio dessa cláusula, a Corte aplicou a maior parte da Declaração de Direitos (Bill of Rights) aos estados, um direito de cada vez.</p>
      <p>Esse processo é a <b>incorporação seletiva</b>: seletiva porque a Corte examina cada direito por vez, quando um caso o levanta, e pergunta se ele é fundamental para o sistema americano de justiça. A figura percorre um ano no tabuleiro; cada direito se acende quando o seu caso chega.</p>
      ${incTable}
      <p><i>Gitlow v. New York</i> (1925) começou com a liberdade de expressão. A maioria dos direitos de processo penal veio nos anos 1960, sob a Corte Warren. <b><i>McDonald v. Chicago</i></b> (2010) acrescentou o direito de portar armas; <i>Timbs v. Indiana</i> (2019, 9–0), a proibição de multas excessivas; <i>Ramos v. Louisiana</i> (2020), o júri unânime para crimes graves.</p>
      <p>Alguns direitos nunca foram incorporados: a Terceira Emenda (nenhum caso surgiu), a acusação por grande júri da Quinta (<i>Hurtado v. California</i>, 1884) e o júri civil da Sétima. Os estados podem acusar sem um grande júri e julgar ações civis sem júri.</p>
      <p>A incorporação é uma mudança no federalismo: ela permite que tribunais federais derrubem leis estaduais que violem uma liberdade.</p>`,
    cam: { target: [ST.incorp + 0.4, -0.2, 0], az: 0, el: 2, dist: 44 }, lit: 'incorporated', look: {}, scene: 'incorp',
    fig: "Direito por direito, contra os estados",
  },
  {
    kicker: '3.8', title: "Os direitos do acusado", sub: "o devido processo, da busca à sentença",
    body: `
      <p class="lede">O devido processo legal significa que o governo deve seguir procedimentos justos antes de tirar a vida, a liberdade ou a propriedade de alguém. Para quem é acusado de um crime, quatro emendas definem esses procedimentos.</p>
      <ul>
        <li><b>Quarta</b>: proíbe buscas e apreensões arbitrárias. Pela <b>regra de exclusão</b>, provas obtidas de forma ilegal não podem ser usadas no julgamento; <i>Mapp v. Ohio</i> (1961) estendeu essa regra aos estados. Na figura, a prova cai.</li>
        <li><b>Quinta</b>: ninguém “será obrigado, em qualquer processo criminal, a testemunhar contra si mesmo”. <i>Miranda v. Arizona</i> (1966, 5–4): antes de um interrogatório sob custódia, a polícia deve avisar os suspeitos do direito de permanecer em silêncio e de ter um advogado (o cartão azul).</li>
        <li><b>Sexta</b>: “a assistência de um advogado”. <b><i>Gideon v. Wainwright</i></b> (1963, 9–0, obrigatório): Clarence Gideon, pobre demais para contratar um advogado, foi julgado na Flórida por um crime grave sem advogado. A Corte decidiu que os estados devem fornecer um advogado aos réus de crimes graves que não podem pagar um, revogando <i>Betts v. Brady</i> (1942). Um advogado se junta ao acusado no julgamento.</li>
        <li><b>Oitava</b>: proíbe fiança ou multas excessivas e punições cruéis e incomuns.</li>
      </ul>
      <p>As exceções também importam na prova: a Corte admitiu uma exceção de “boa-fé” à regra de exclusão (<i>United States v. Leon</i>, 1984) e uma exceção de segurança pública à regra <i>Miranda</i> (<i>New York v. Quarles</i>, 1984). Cada uma equilibra os direitos do acusado e a segurança pública.</p>
      <p>A Quarta Emenda agora alcança a vida digital: a polícia, em geral, precisa de um mandado para vasculhar um celular apreendido na prisão (<i>Riley v. California</i>, 2014), e, depois que o Patriot Act (2001) permitiu que a Agência de Segurança Nacional coletasse metadados telefônicos em massa, o USA Freedom Act (2015) acabou com essa coleta em massa.</p>`,
    cam: { target: [ST.accused, -0.6, 0], az: -10, el: 18, dist: 36 }, lit: 'accused', look: {}, scene: 'accused',
    fig: "Busca, interrogatório, julgamento, sentença",
  },
  {
    kicker: '3.9', title: "O direito à privacidade", sub: "Griswold, Roe, Casey e Dobbs",
    body: `
      <p class="lede">A palavra “privacidade” não está na Constituição. Saber se um direito à privacidade decorre da Cláusula do Devido Processo é uma das questões mais disputadas da Corte.</p>
      <p>Em <i>Griswold v. Connecticut</i> (1965), a Corte anulou a proibição de contraceptivos para casais casados, encontrando um direito à privacidade nas “penumbras” de várias emendas (I, III, IV, V, IX).</p>
      <p>Direitos como esse são <b>não enumerados</b>. Alguns juízes os consideram implícitos nas emendas que os pressupõem; outros apontam para a <b>Nona Emenda</b>, segundo a qual a lista de certos direitos não nega outros que o povo mantém. Usar a Cláusula do Devido Processo para proteger esses direitos contra leis arbitrárias é o <b>devido processo substantivo</b>.</p>
      <p><b><i>Roe v. Wade</i></b> (1973, 7–2) decidiu que o direito à privacidade, parte da “liberdade” protegida pela Cláusula do Devido Processo da Décima Quarta Emenda, abrange a decisão de uma mulher de fazer um aborto, e fixou um esquema de trimestres para quando os estados poderiam regular. <i>Planned Parenthood v. Casey</i> (1992) manteve o núcleo de Roe, mas trocou os trimestres pelo critério do <b>ônus indevido</b>.</p>
      <p><b>Lei atual</b>: <i>Dobbs v. Jackson Women’s Health Organization</i> (24 de junho de 2022) revogou <i>Roe</i> e <i>Casey</i>, por 5–4 nessa questão (6–3 para manter a lei do Mississippi). A Constituição não confere direito ao aborto; a questão volta ao povo e a seus representantes eleitos. Na figura, a proteção em vermelho termina em 2022 e cinquenta estados assumem a questão.</p>
      <p>A partir do outono de 2026, <i>Roe</i> deixa de constar na lista de casos obrigatórios, mas o curso ainda cita <i>Griswold</i>, <i>Roe</i> e <i>Dobbs</i>: saiba o que cada um decidiu, o raciocínio (devido processo substantivo e privacidade) e que <i>Dobbs</i> revogou <i>Roe</i>.</p>`,
    cam: { target: [ST.privacy, -1.0, 0], az: 0, el: 4, dist: 35 }, lit: 'ribbon', look: {}, scene: 'privacy',
    fig: "Um direito reconhecido e depois revogado",
  },
  {
    kicker: '3.10', title: "Igual proteção", sub: "Brown v. Board of Education",
    body: `      <p class="lede">A Décima Quarta Emenda proíbe qualquer estado de “negar a qualquer pessoa sob sua jurisdição a igual proteção das leis”. Por décadas, a Corte leu essa promessa de forma restrita.</p>
      <p>Em <i>Plessy v. Ferguson</i> (${B.plessy}, 7–1), a Corte manteve uma lei da Louisiana que segregava os vagões de trem: instalações separadas eram constitucionais se fossem iguais. “Separados, mas iguais” virou a base legal da segregação, em vermelho na figura.</p>
      <p>A NAACP a contestou nos tribunais por décadas, liderada por Thurgood Marshall. Em <b><i>Brown v. Board of Education</i></b> (${B.year}, ${B.vote}, obrigatório), o presidente da Corte, Warren, escreveu em nome de uma Corte unânime: “Instalações educacionais separadas são intrinsecamente desiguais.” Escolas públicas segregadas violam a Cláusula de Igual Proteção; <i>Plessy</i> foi revogado para a educação pública.</p>
      <p>O muro cai, mas as carteiras se movem devagar. Um ano depois (<i>Brown II</i>, ${B.ii}), a Corte ordenou a dessegregação “com toda a velocidade deliberada”, e muitos estados do Sul resistiram por anos. A aplicação exigiu o presidente (tropas em Little Rock, em 1957), o Congresso (a Lei dos Direitos Civis de 1964 cortou verbas federais de escolas segregadas) e mais processos judiciais.</p>
      <p>A igual proteção agora vai além da raça: classificações por raça recebem escrutínio estrito, por sexo, escrutínio intermediário, e a maioria das outras exige apenas uma base racional.</p>`,
    cam: { target: [ST.brown, -1.0, 0], az: -10, el: 34, dist: 35 }, lit: 'wall', look: {}, scene: 'brown',
    fig: "Separados, depois numa só sala",
  },
  {
    kicker: '3.10', title: "Carta da Prisão de Birmingham", sub: "os argumentos de um movimento pela ação direta",
    body: `
      <p class="lede">Os movimentos sociais usam as liberdades da Primeira Emenda (expressão, reunião, petição) para exigir igual proteção.</p>
      <p>Em abril de 1963, Martin Luther King Jr. foi preso por liderar marchas em Birmingham, Alabama, contra uma ordem judicial. Clérigos brancos tinham publicado uma carta chamando as manifestações de “imprudentes e inoportunas”. King respondeu com a <b>Carta da prisão de Birmingham</b>, datada de 16 de abril de 1963 (documento obrigatório):</p>
      <ul>
        <li>“A injustiça em qualquer lugar é uma ameaça à justiça em todos os lugares.”</li>
        <li>“A ação direta não violenta busca criar uma crise e fomentar uma tensão tais que uma comunidade que se recusou constantemente a negociar seja forçada a enfrentar a questão.”</li>
        <li>“Sabemos, por experiência dolorosa, que a liberdade nunca é dada voluntariamente pelo opressor; ela precisa ser exigida pelos oprimidos.”</li>
        <li>“Temos não apenas a responsabilidade legal, mas também a moral de obedecer às leis justas. Em contrapartida, temos a responsabilidade moral de desobedecer às leis injustas.”</li>
      </ul>
      <p>O argumento: as leis de segregação são injustas, a espera fracassou, e por isso a <b>desobediência civil</b> pacífica, aceitando abertamente a punição, é justificada. Na prova, relacione a Carta com a promessa da Décima Quarta Emenda, com a proteção do protesto pela Primeira Emenda e com as leis que vieram depois (3.11).</p>
      <p>A figura segue a cadeia: a exigência do movimento (vermelho) chega ao Congresso, vira lei (azul) e é testada na Corte. Outros movimentos seguiram o mesmo caminho: o movimento das mulheres (a National Organization for Women, fundada em 1966), os movimentos pró-vida e pró-escolha, o movimento pelos direitos das pessoas com deficiência e o movimento pelos direitos LGBTQ.</p>`,
    cam: { target: [ST.chain - 2.5, -0.4, 0], az: -14, el: 14, dist: 33 }, lit: 'movement', look: {}, scene: 'chain',
    fig: "Movimento, lei, tribunal",
  },
  {
    kicker: '3.11', title: "O governo responde", sub: "leis de direitos civis e os tribunais",
    body: `
      <p class="lede">Os três poderes responderam ao movimento pelos direitos civis: o Congresso com leis, o Presidente com a aplicação delas e os tribunais ao confirmá-las.</p>
      <ul>
        <li><b>Lei dos Direitos Civis de 1964</b> (assinada em 2 de julho de 1964): proibiu a discriminação em locais públicos (Título II), em programas que recebem dinheiro federal e no emprego por raça, cor, religião, sexo ou origem nacional (Título VII). O Congresso usou seu <b>poder de regular o comércio</b>; a Corte confirmou o Título II em <i>Heart of Atlanta Motel v. United States</i> (1964).</li>
        <li><b>Lei dos Direitos de Voto de 1965</b> (6 de agosto de 1965), após as marchas de Selma: suspendeu os testes de alfabetização nos estados abrangidos (uma proibição nacional veio em 1970, tornada permanente em 1975) e enviou examinadores federais para registrar eleitores. A Seção 5 exigia que estados com histórico de discriminação obtivessem <b>pré-autorização</b> federal antes de mudar regras de votação; a Seção 4(b) definia a fórmula para saber quais estados. Confirmada em <i>South Carolina v. Katzenbach</i> (1966).</li>
        <li><b>Vigésima Quarta Emenda</b> (1964): proíbe a taxa eleitoral em eleições federais.</li>
        <li><b>Título IX</b> das Emendas à Educação de 1972: “Nenhuma pessoa nos Estados Unidos será, com base no sexo, excluída da participação, privada dos benefícios ou submetida a discriminação em qualquer programa ou atividade educacional que receba assistência financeira federal.”</li>
      </ul>
      <p><b>Lei atual</b>: em <i>Shelby County v. Holder</i> (2013, 5–4), a Corte anulou a fórmula de abrangência da Seção 4(b) por estar desatualizada. A Seção 5 continua em vigor, mas não abrange nenhum estado até que o Congresso escreva uma nova fórmula; por isso, a pré-autorização deixou de existir.</p>
      <p>Os presidentes também agem: Eisenhower enviou tropas para integrar a Little Rock Central High (1957), e ordens executivas proibiram a discriminação por contratantes federais.</p>`,
    cam: { target: [ST.chain + 2, -0.4, 0], az: 10, el: 14, dist: 36 }, lit: 'congress', look: {}, scene: 'chain',
    fig: "As reivindicações viram lei",
  },
  {
    kicker: '3.12', title: "Direitos da maioria e da minoria", sub: "a Proclamação de Emancipação e o que veio depois",
    body: `
      <p class="lede">A maioria governa, mas a Constituição e os tribunais protegem as minorias das maiorias. O teste mais longo disso tem sido a raça.</p>
      <p>Em 1º de janeiro de 1863, durante a Guerra Civil, o presidente Lincoln emitiu a <b>Proclamação de Emancipação</b> (Emancipation Proclamation, documento obrigatório). Usando seus poderes de guerra como comandante em chefe, ele declarou que todas as pessoas mantidas como escravas nos estados então em rebelião “são, e doravante serão livres”. Ela se aplicava apenas às áreas ainda em rebelião, não aos estados escravistas leais à União nem ao Tennessee, controlado pela União, e só podia ser aplicada conforme os exércitos da União avançavam.</p>
      <p>Para tornar a liberdade permanente em todo o país, foi preciso a <b>Décima Terceira Emenda</b> (1865): “Nem a escravidão nem a servidão involuntária, exceto como punição por um crime pelo qual a parte tenha sido devidamente condenada, existirão nos Estados Unidos.” A Décima Quarta (1868) prometeu cidadania, devido processo legal e igual proteção; a Décima Quinta (1870), o voto independentemente de raça.</p>
      <p>A figura percorre a linha do tempo. As promessas foram seguidas por <i>Plessy</i> (1896) e quase um século de segregação, antes de <i>Brown</i> (1954) e das leis de 1964 e 1965. Direitos escritos precisaram de um movimento, de um Congresso e de uma Corte para serem aplicados.</p>
      <p>A tensão entre o governo da maioria e os direitos das minorias percorre a unidade: <i>Brown</i> anulou as leis de segregação aprovadas por maiorias; <i>Yoder</i> protegeu uma minoria religiosa; <i>Tinker</i>, alguns alunos contra um conselho escolar.</p>
    `,
    cam: { target: [ST.long, -1.2, 0], az: 0, el: 4, dist: 35 }, lit: 'emancipation', look: {}, scene: 'long',
    fig: "Da emancipação às leis de direitos civis",
  },
  {
    kicker: '3.12', title: "Raça e distritos", sub: "Shaw v. Reno",
    body: `
      <p class="lede">Traçar distritos para ajudar um grupo minoritário a eleger seus candidatos protege os direitos das minorias, mas separar eleitores por raça também levanta um problema de igual proteção.</p>
      <p>Após o censo de 1990, a Carolina do Norte traçou um segundo distrito de maioria negra, o 12º: com cerca de 160 milhas de comprimento e, em alguns pontos, não mais largo que a rodovia que seguia. Eleitores brancos processaram. Em <b><i>Shaw v. Reno</i></b> (${M.SHAW.year}, ${M.SHAW.vote}, obrigatório), a Corte decidiu que um distrito de formato tão bizarro que só pode ser explicado pela raça é um <b>gerrymandering racial</b>, sujeito a escrutínio estrito pela Cláusula de Igual Proteção.</p>
      <p>A figura é um estado hipotético com ${M.GRID.w * M.GRID.h} zonas eleitorais, ${pc(M.SH_ALL)} delas habitadas principalmente por um grupo minoritário (azul). Um distrito compacto é ${pc(M.SH_COMPACT)} azul; um traçado ao longo da faixa onde o grupo vive é ${pc(M.SH_SNAKE)}. Forma e raça juntas são o que <i>Shaw</i> examina.</p>
      <p>A tensão: a Lei dos Direitos de Voto proíbe diluir os votos das minorias, o que pode exigir esses distritos, enquanto a Cláusula de Igual Proteção limita o uso da raça para traçá-los. <b>Lei atual</b>: em <i>Louisiana v. Callais</i> (29 de abril de ${M.SHAW.callais}, 6–3), a Corte decidiu que o segundo distrito de maioria negra da Louisiana era um gerrymandering racial inconstitucional, porque a Seção 2 da VRA não o exigia, e fixou condições mais rígidas para quando a Seção 2 exige esse tipo de distrito.</p>`,
    cam: { target: [ST.districts, -1.6, 0.6], az: -6, el: 50, dist: 31 }, lit: 'district', look: {}, scene: 'districts',
    fig: "Um distrito desenhado por raça",
  },
  {
    kicker: '3.13', title: "Ação afirmativa", sub: "de Bakke a Students for Fair Admissions",
    body: `
      <p class="lede">A <b>ação afirmativa</b> é uma política que leva em conta raça, origem étnica, sexo ou outras características para remediar discriminação ou disparidades passadas, ou para diversificar uma escola ou um local de trabalho. Sob a igual proteção, a Corte a restringiu e, nas admissões universitárias, a encerrou.</p>
      <ul>
        <li><i>Regents of the University of California v. Bakke</i> (${S.bakke}): a faculdade de medicina da Universidade da Califórnia em Davis reservou ${S.reserved} de suas ${S.n} vagas para um programa especial de admissão. Uma <b>cota</b> racial rígida viola a igual proteção; mas a raça pode ser um fator entre muitos (fatia vermelha em cada assento).</li>
        <li><i>Grutter v. Bollinger</i> (${S.grutter}, 5–4): confirmou a análise individual da Faculdade de Direito da Universidade de Michigan, que usava a raça como um “plus” para a diversidade. No mesmo dia, <i>Gratz v. Bollinger</i> derrubou os pontos automáticos por raça do curso de graduação.</li>
        <li><b>Lei atual</b>: <i>Students for Fair Admissions v. Harvard</i> e <i>v. University of North Carolina</i> (29 de junho de ${S.sffa}; 6–2 e 6–3) decidiram que programas de admissão que levam em conta a raça violam a Cláusula de Igual Proteção (e o Título VI). As universidades ainda podem considerar o relato do próprio candidato sobre como a raça afetou sua vida.</li>
      </ul>
      <p>Na figura, os assentos reservados afundam em ${S.bakke}, e a fatia em cada assento entra em ${S.sffa}. O debate coloca de um lado a igualdade de oportunidades, a reparação da discriminação passada e a diversidade, e de outro o princípio de que o governo não deve classificar pessoas por raça.</p>
    `,
    cam: { target: [ST.seats, -1.4, 0.4], az: -10, el: 44, dist: 29 }, lit: 'quota', look: {}, scene: 'seats',
    fig: "Uma turma de 100",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const relNow = s => R[M.relAt(M.clk(s, 'relig')).k];
const gunNow = s => M.gunYear(M.clk(s, 'guns'));
const balNow = s => M.BAL[M.balAt(M.clk(s, 'balance')).k];
export const PLATES = {
  ...Object.fromEntries(M.AMEND.map(([n, short, text], i) => [`a${i + 1}`, { text, facts: () => [['amendment', n], ['protects', short.toLowerCase()], ['ratified', M.RATIFIED]] }])),
  gov: { text: "O governo nacional. Cada empurrão azul é uma de suas ações; cada uma é barrada pela emenda que violaria. As liberdades são limites ao governo.", facts: s => [["em julgamento agora", `Emenda ${M.AMEND[M.billAt(M.clk(s, 'bill')).k][0]}`]] },
  people: { text: "Os indivíduos que a Declaração de Direitos protege. Pela Décima Quarta Emenda, a maioria de suas proteções agora vale também contra os estados.", facts: () => [['amendments', `${M.AMEND.length}`], ['ratified', M.RATIFIED]] },
  estab: { text: "O governo não pode patrocinar, financiar nem favorecer uma religião. Uma ação do governo que ultrapasse este muro é derrubada.", facts: () => [["casos derrubados aqui", R.filter(r => r.x === -1).map(r => r.name.split(' v. ')[0]).join(', ')], ["teste atual", "história e tradição (Kennedy, 2022)"]] },
  freeex: { text: "O governo não pode proibir a prática da religião. Uma lei neutra que se aplica a todos geralmente é permitida (Smith); uma lei dirigida a uma fé, ou que a onere sem uma razão forte o bastante, não é.", facts: () => [["casos derrubados aqui", R.filter(r => r.x === 1).map(r => r.name.split(' v. ')[0]).join(', ')]] },
  relcases: { text: "Cada caso no lugar em que a Corte o pôs: contra um muro se foi derrubado, na faixa se a ação foi permitida.", facts: s => { const r = relNow(s); return [['case', `${r.name}, ${r.year}`], ['action', r.act], ['ruling', r.out]]; } },
  gate: { text: "O portão da escola: os alunos não “abandonam seus direitos constitucionais” ao atravessá-lo, mas lá dentro a escola pode limitar a fala que perturbaria substancialmente a escola.", facts: () => [['case', `Tinker v. Des Moines, ${M.TINKER.year}`], ['vote', M.TINKER.vote]] },
  students: { text: "Alunos, alguns com braçadeiras pretas em protesto contra a Guerra do Vietnã. As braçadeiras são fala simbólica, silenciosa e passiva: protegida.", facts: () => [['armbands', `${M.TINKER.bands.length} of ${M.TINKER.n}`], ['test', "perturbação substancial"]] },
  allspeech: { text: "Toda fala, protegida por padrão. Fora da zona vermelha, o governo não pode punir a fala por sua mensagem, por mais ofensiva que seja.", facts: () => [["também não protegida", "ameaças reais, obscenidade, difamação, palavras de provocação (fighting words)"]] },
  zone: { text: "Fala que o governo pode punir pelo perigo que representa. Pelo teste do perigo claro e iminente de Schenck, a zona era ampla; sob Brandenburg, abrange apenas a fala dirigida a incitar ação ilegal iminente e capaz de produzi-la.", facts: s => { const v = M.testYear(M.clk(s, 'tests')); return [['year', `${y(v)}`], ['test', M.testName(v)]]; } },
  pegs: { text: "Quatro tipos de fala, posicionados conforme a proximidade da ação ilegal hoje. À medida que a zona encolhe, três passam a ser protegidos; só incitar uma multidão a atacar continua dentro.", facts: s => { const r = M.testR(M.testYear(M.clk(s, 'tests'))); return M.PEGS.map(p => [p.t, p.r < r ? 'punishable' : 'protected']); } },
  track: { text: "Publicação: da imprensa aos leitores.", facts: s => [['date', M.PRESS.dates[M.pressPhase(M.clk(s, 'press'))]]] },
  restraint: { text: "Uma restrição prévia: uma ordem que proíbe a publicação de antemão. Ela carrega uma forte presunção contra sua validade constitucional, e o governo precisa cumprir um ônus pesado para justificá-la.", facts: () => [['ordered', M.PRESS.dates[1]], ['lifted', M.PRESS.dates[2]]] },
  scotus: { text: "New York Times Co. v. United States: o breve parecer per curiam da Corte decidiu que o governo não cumpriu seu ônus; a publicação foi retomada.", facts: () => [['decided', M.PRESS.dates[2]], ['vote', M.PRESS.vote]] },
  gungrid: { text: "Quem o direito obriga (linhas) e onde (colunas).", facts: () => [['rows', "federal; estadual e local"], ['columns', "em casa; em público"]] },
  gunright: { text: "Onde a Corte decidiu que a Segunda Emenda se aplica, cada bloco subindo no ano de seu caso.", facts: s => { const v = gunNow(s), k = M.gunCase(v); return [['year', `${y(v)}`], ['latest', k ? `${k.name}, ${k.year}` : "nenhum ainda"]]; } },
  gunlimits: { text: "Rahimi (2024) confirmou uma lei federal que desarma pessoas sob ordens de restrição por violência doméstica: regulamentações com análogos históricos são mantidas.", facts: () => [['case', "United States v. Rahimi, 2024"], ['vote', '8–1']] },
  guntime: { text: "Os quatro casos que definem a Segunda Emenda moderna.", facts: () => M.GUNCASES.map(k => [`${k.name}, ${k.year}`, k.vote]) },
  fulcrum: { text: "A Corte pesa uma liberdade contra a ordem e a segurança públicas. O lado para onde pende depende do direito, dos fatos e da época.", facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ['prevailed', k.w]]; } },
  libpan: { text: "A liberdade do indivíduo.", facts: () => [["casos vencidos aqui", M.BAL.filter(k => k.side === 1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  ordpan: { text: "Ordem e segurança públicas.", facts: () => [["casos vencidos aqui", M.BAL.filter(k => k.side === -1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  balcase: { text: "O caso agora na balança, colocado do lado que venceu.", facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ["em jogo", k.t], ['prevailed', k.w]]; } },
  fourteenth: { text: "A Décima Quarta Emenda, ratificada em 1868: “nem poderá qualquer estado privar qualquer pessoa da vida, da liberdade ou da propriedade sem o devido processo legal.” A cláusula pela qual a Declaração de Direitos é aplicada aos estados.", facts: () => [['ratified', `${M.FOURTEENTH}`]] },
  incorporated: { text: "Cada direito a partir do ano em que um caso decidiu que ele vincula os estados. Seletiva: um direito de cada vez, conforme os casos surgem.", facts: s => { const v = M.incYear(M.clk(s, 'incorp')), l = M.incLast(v); return [['year', `${y(v)}`], ["incorporado (mostrado)", `${M.incCount(v)} of ${M.INC.length}`], ['latest', l ? `${l.right}: ${l.kase}, ${l.year}` : '—']]; } },
  notinc: { text: "Direitos nunca incorporados: vinculam apenas o governo nacional.", facts: () => M.NOT_INC.map(r => [`${r.am}: ${r.right}`, r.why]) },
  path: { text: "Um processo criminal, da busca à sentença. Em cada etapa, uma emenda garante o devido processo legal.", facts: () => M.STAGES.map(st => [st.at, `Emenda ${st.am}`]) },
  ...Object.fromEntries(M.STAGES.map((st, k) => [`st${k}`, { text: `${st.at[0].toUpperCase() + st.at.slice(1)}: ${st.what}.`, facts: () => [['amendment', st.am], ['case', st.kase]] }])),
  accused: { text: "O acusado, com a prova apreendida ilegalmente (descartada: a regra de exclusão), os avisos Miranda (cartão azul) e, no julgamento, um advogado fornecido pelo Estado.", facts: s => { const st = M.STAGES[M.accStage(M.accAt(M.clk(s, 'accused')).s)]; return [['stage', st.at], ['amendment', st.am], ['case', st.kase]]; } },
  ribbon: { text: "Um direito constitucional ao aborto, de Roe (1973) a Dobbs (2022): mais alto sob o esquema de trimestres de Roe, mais baixo sob o padrão de ônus indevido de Casey, que permitia mais regulamentação.", facts: () => [['recognised', "Roe v. Wade, 1973, 7–2"], ['overruled', "Dobbs, 24 de junho de 2022"]] },
  griswold: { text: "Griswold v. Connecticut (1965): um direito à privacidade, que protege o uso de contraceptivos por casais casados. Dobbs não o revogou.", facts: () => [['year', '1965']] },
  privcases: { text: "Os quatro casos, em ordem.", facts: () => M.PRIV.map(p => [`${p.name}, ${p.year}`, p.t]) },
  states: { text: "Desde Dobbs, cada estado decide por meio de suas próprias leis e constituição.", facts: () => [['states', '50']] },
  wall: { text: "“Separados, mas iguais”: segregação por lei, confirmada em Plessy v. Ferguson (1896) e derrubada nas escolas públicas por Brown (1954).", facts: s => { const b = M.brownAt(M.clk(s, 'brown')); return [['now', b.wall < 0.5 ? `Plessy, ${B.plessy}` : `Brown, ${B.year}`], ["voto em Brown", B.vote]]; } },
  rooms: { text: "Duas escolas para dois grupos de alunos; depois de Brown, uma. A dessegregação veio devagar: “com toda a velocidade deliberada” (Brown II, 1955).", facts: () => [['pupils', '24'], ["Brown II", `${B.ii}`]] },
  movement: { text: "Um movimento social: marchas, boicotes, sit-ins e cartas, usando a Primeira Emenda para pressionar por igual proteção.", facts: s => [['now', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].move]] },
  congress: { text: "O Congresso transforma a demanda em lei: a Lei dos Direitos Civis (1964), a Lei do Direito de Voto (1965), o Título IX (1972).", facts: s => [['law', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].law]] },
  court: { text: "A Suprema Corte decide se a lei é constitucional e até onde ela alcança.", facts: s => [['ruling', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].court]] },
  demand: { text: "A demanda (vermelho) viaja até o Congresso e sai como lei (azul), para ser testada no tribunal.", facts: s => { const e = M.CHAIN[M.chainAt(M.clk(s, 'chain')).k]; return [['movement', e.move], ['law', e.law]]; } },
  events: { text: "Marcos da Declaração de Direitos às leis de direitos civis. Plessy, em cinza, um passo atrás.", facts: () => M.LONG.map(e => [`${e.year}`, e.t]) },
  emancipation: { text: "A Proclamação de Emancipação (1º de janeiro de 1863) libertou os escravizados nos estados em rebelião; a Décima Terceira Emenda (ratificada em 6 de dezembro de 1865) aboliu a escravidão em todos os Estados Unidos.", facts: () => [['proclamation', "1 de janeiro de 1863"], ["13ª Emenda", "6 de dezembro de 1865"]] },
  voters: { text: `Um estado hipotético com ${M.GRID.w * M.GRID.h} distritos eleitorais; os distritos azuis abrigam principalmente um grupo minoritário, que vive ao longo de uma faixa sinuosa.`, facts: () => [["zonas eleitorais azuis", `${M.MINOR.size} of ${M.GRID.w * M.GRID.h}`], ['share', pc(M.SH_ALL)]] },
  district: { text: "Um distrito de 24 zonas eleitorais: primeiro compacto, depois traçado ao longo da faixa. Um formato explicável apenas pela raça é um gerrymandering racial segundo Shaw v. Reno.", facts: () => [['compact', `${pc(M.SH_COMPACT)} blue`], ["desenhado por raça", `${pc(M.SH_SNAKE)} blue`]] },
  seats: { text: "As 100 vagas da turma de ingressantes de uma faculdade de medicina.", facts: s => [['year', `${M.seatsAt(M.clk(s, 'seats')).year}`]] },
  quota: { text: `A UC Davis reservou ${S.reserved} de ${S.n} vagas para um programa especial de admissão. Bakke (1978) derrubou a cota.`, facts: () => [['reserved', `${S.reserved} of ${S.n}`], ["anulada", `${S.bakke}`]] },
  plus: { text: "A raça como um fator entre muitos na avaliação de cada candidato, permitida por Bakke e Grutter, foi encerrada nas admissões universitárias por SFFA v. Harvard (2023).", facts: () => [['allowed', `${S.bakke}–${S.sffa}`], ['ended', `29 de junho de ${S.sffa}`]] },
};
