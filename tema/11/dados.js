/* Tema para casa 11 · microtrabalho online. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'amado',a:'Jorge Amado',b:'Capitães da Areia',r:'O bico saiu da rua e foi para a tela, ainda sem proteção.',m:'No romance, meninos abandonados sobrevivem como podem nas ruas de Salvador, sem amparo de ninguém.',p:'Introdução',c:'br'},
 {o:'cortico',a:'Aluísio Azevedo',b:'O Cortiço',r:'Antes lucrava João Romão. Hoje, quem lucra é a plataforma.',m:'No romance, João Romão enriquece à custa do trabalho mal pago de muitos.',p:'Introdução',c:'la'},
 {o:'juventude',a:'Estatuto da Juventude',b:'Direito ao trabalho e à renda',r:'A tarefa on-line pode ser a primeira renda de um estudante.',m:'A lei garante ao jovem o direito à profissionalização, ao trabalho e à renda.',p:'Lado 1',c:'gr'},
 {o:'carteira',a:'Constituição Federal',b:'Direitos do trabalho',r:'Quem ganha por clique fica sem férias e sem salário mínimo.',m:'A Constituição lista salário mínimo, férias e proteção à saúde: tudo o que falta ao microtrabalhador.',p:'Lado 2, caminho A',c:'br'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'A plataforma promete o mundo e bloqueia a conta sem aviso.',m:'O geógrafo chama de perversa a globalização que promete integração e entrega exclusão.',p:'Lado 2, caminho B',c:'cr'},
 {o:'jesse',a:'Jessé Souza',b:'A Ralé Brasileira',r:'Quem aceita centavos por tarefa quase nunca teve outra opção.',m:'O sociólogo mostra que os mais pobres aceitam o trabalho precário por falta de opção.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Sem direitos',d:'Quem adoece para de receber, sem férias nem seguro.',a:3,p:'Direitos mínimos',e:[['Agente','o Congresso Nacional'],['Ação','regulamentar o trabalho em plataformas digitais'],['Meio','lei com remuneração mínima e contribuição previdenciária'],['Finalidade','que o trabalhador tenha proteção'],['Detalhamento','com fiscalização do Ministério do Trabalho']]},
 B:{t:'Bloqueio sem defesa',d:'A conta é excluída, e ninguém explica o motivo.',a:4,p:'Regras claras',e:[['Agente','as plataformas'],['Ação','explicar os critérios de bloqueio de contas'],['Meio','termos transparentes e canal de defesa'],['Finalidade','que ninguém seja excluído sem explicação'],['Detalhamento','com prazo para recurso']]},
 C:{t:'Custo invisível',d:'Internet, energia e computador saem do bolso de quem trabalha.',a:5,p:'Custo dividido',e:[['Agente','o governo federal'],['Ação','criar incentivos para quem trabalha em casa'],['Meio','descontos em internet e equipamentos'],['Finalidade','que o custo não recaia só sobre o trabalhador'],['Detalhamento','com cadastro dos microtrabalhadores']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o microtrabalho online ofereça renda rápida, a liberdade financeira prometida esconde a precarização do trabalho.'],
 ['v','De fato, uma estudante passa a madrugada diante do computador à espera de tarefas. Em seis horas, recebe por quarenta minutos de serviço, com a internet, a energia e a cadeira por conta dela.'],
 ['a','As horas de espera sem pagamento confirmam o estudo da socióloga Ludmila Abílio sobre a uberização, no qual o trabalhador fica sempre disponível, recebe apenas pelo produzido e assume os custos e os riscos da empresa.'],
 ['g','Assim, a plataforma dispõe da noite inteira e paga por um pedaço dela, sem férias, sem seguro e sem explicação.']];
window.TEMA={
 titulo:'Microtrabalho online',selos:['Tema para casa 11','Vestibular'],arte:'Notebook na corda bamba, sobre uma rede de proteção que ganha um fio a cada etapa',
 frase:'<b>Microtrabalho online</b>: <b>liberdade financeira</b> ou <b>precarização</b>?',
 fim:'A rede de proteção está completa',ganhos:{leu:'O primeiro fio da rede se prendeu',visto:'Mais um fio na rede'},
 videos:['metade','citou','isso','ademais'],
 textos:['Gente invisível por trás da IA','Plataformas com nota baixa'],
 numeros:[['34%','dos trabalhadores de aplicativos contribuíam para a previdência em 2025. Entre os demais trabalhadores, eram 63%.','IBGE, no Movimento Econômico, 04/09/2026',1],
  ['12%','a menos por hora: é quanto recebe quem trabalha por aplicativo, em comparação com os demais.','IBGE, em O Hoje, 04/09/2026',0],
  ['33,5%','dos 477 microtrabalhadores brasileiros ouvidos tinham as plataformas como única fonte de renda.','Pesquisa de 2023, em Outras Palavras, 14/04/2025',1]],
 lenteFrase:'<mark class="m2">Microtrabalho online</mark>: <b>liberdade financeira</b> <mark class="m1">ou</mark> <b>precarização</b>?',
 lentes:[['Cognitivo','O que a frase pede?','O “ou” pede uma posição: pese a renda rápida e a falta de proteção.'],['Social','Quem é mais afetado?','Desempregados, estudantes e trabalhadores de países em desenvolvimento.'],['Emocional','Que valores estão em jogo?','Liberdade, segurança e dignidade no trabalho.']],
 lados:['O microtrabalho gera renda e flexibilidade','O microtrabalho precariza quem vive dele'],
 lado1:'Estatuto da Juventude: direito à renda',mapaImg:'amado',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
