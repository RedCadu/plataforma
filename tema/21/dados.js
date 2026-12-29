/* Tema para casa 21 · Gênero na política (Vestibular). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'atwood',a:'Margaret Atwood',b:'O Conto da Aia',r:'Hoje a mulher vota, mas ainda é minoria onde se decide.',m:'No romance, as mulheres são excluídas de toda decisão pública.',p:'Introdução',c:'br'},
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'Sem cadeira no poder, a mulher fala e quase ninguém escuta.',m:'Macabéa vive sem voz: quase ninguém a ouve nem repara nela.',p:'Introdução',c:'la'},
 {o:'constituicao',a:'Constituição Federal',b:'Voto com valor igual para todos',r:'Voto de valor igual pede poder dividido com igualdade.',m:'A Constituição garante o sufrágio universal e o voto com valor igual para todos.',p:'Lado 1',c:'gr'},
 {o:'chimamanda2',a:'Chimamanda Ngozi Adichie',b:'Sejamos Todos Feministas',r:'A ameaça ensina a mulher eleita a falar menos.',m:'A escritora defende a igualdade de gênero como tarefa de toda a sociedade e critica a educação que manda a menina se encolher.',p:'Lado 2, caminho A',c:'br'},
 {o:'lelia',a:'Lélia Gonzalez',b:'Por um Feminismo Afro-Latino-Americano',r:'A trabalhadora negra é quem menos tem tempo para a política.',m:'A intelectual mostra que gênero, raça e classe se somam na exclusão das mulheres.',p:'Lado 2, caminho B',c:'cr'},
 {o:'penha',a:'Lei Maria da Penha',b:'Proteção contra a violência',r:'Humilhar a mulher também é violência e afasta do poder.',m:'A lei protege a mulher dentro de casa e reconhece a violência psicológica e moral. Ela inspira o combate à violência na política.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Violência política',d:'Ameaças e assédio fazem a eleita pensar em desistir.',a:3,p:'Fim da tabela',e:[['Agente','a Justiça Eleitoral'],['Ação','punir os partidos com candidaturas laranjas'],['Meio','fiscalização dos registros e dos gastos'],['Finalidade','que a cota seja cumprida de verdade'],['Detalhamento','com perda do fundo partidário em caso de fraude']]},
 B:{t:'Dupla jornada',d:'A reunião do partido é à noite, na hora do banho dos filhos.',a:4,p:'Tempo para a política',e:[['Agente','o governo federal'],['Ação','ampliar as creches e as políticas de cuidado'],['Meio','rede pública de educação infantil'],['Finalidade','que a mulher tenha tempo para participar'],['Detalhamento','com prioridade a mães chefes de família']]},
 C:{t:'Desqualificação',d:'A roupa da candidata vira notícia, e a proposta dela, não.',a:5,p:'Respeito à competência',e:[['Agente','as escolas'],['Ação','discutir a igualdade de gênero'],['Meio','projetos sobre a participação política feminina'],['Finalidade','que a desqualificação perca força'],['Detalhamento','com exemplos de mulheres na política']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a cota garanta candidaturas, a desigualdade de gênero na política também nasce dentro de casa.'],
 ['v','De fato, uma líder de bairro recebe o convite para disputar a eleição. As reuniões do partido começam às oito da noite, na hora do jantar, do banho e da lição dos filhos, e ela desiste antes do registro.'],
 ['a','A desistência na hora do jantar comprova a tese de Flávia Biroli, em “Gênero e Desigualdades”, pois a divisão injusta do trabalho doméstico toma o tempo das mulheres e restringe a participação política delas.'],
 ['g','Assim, combater a desigualdade exige cadeiras no plenário e, ao mesmo tempo, uma divisão justa das tarefas na cozinha.']];
window.TEMA={
 titulo:'Gênero na política',selos:['Tema para casa 21','Vestibular'],arte:'Plenário com cadeiras vazias, que são ocupadas uma a uma a cada etapa',
 frase:'<b>Como combater</b> a <b>desigualdade de gênero</b> na <b>política</b>?',
 fim:'O plenário tem lugar para todas',ganhos:{leu:'A primeira cadeira foi ocupada',visto:'Mais uma cadeira ocupada'},
 videos:['metade','citou','isso','ademais'],
 textos:['Maioria no voto, minoria no poder','A cota que o partido burla'],
 numeros:[['109','mulheres foram eleitas para a Câmara dos Deputados em 2026. Elas serão 21% dos 513 deputados.','Folha de Pernambuco, 05/10/2026',1],
  ['58,8%','dos episódios de violência política contra candidatos, no primeiro turno de 2026, tiveram mulheres como vítimas.','Terra de Direitos e Justiça Global, na Forbes, 09/10/2026',0],
  ['19,7 horas','por semana é o tempo médio das mulheres no trabalho doméstico não remunerado. Entre os homens, são 10,9 horas.','IBGE, dados de 2025, na Agência Brasil, 16/12/2026',1]],
 lenteFrase:'<mark class="m1">Como combater</mark> a desigualdade de <mark class="m2">gênero</mark> na <b>política</b>?',
 lentes:[['Cognitivo','O que a frase pede?','“Como combater” pede caminhos: relacione a falta de mulheres no poder às barreiras e aponte saídas.'],['Social','Quem é mais afetado?','Mulheres, sobretudo negras e pobres.'],['Emocional','Que valores estão em jogo?','Representatividade, igualdade e democracia.']],
 lados:['A lei garante a igualdade, mas o partido ainda põe barreiras','A cultura e a violência afastam a mulher do poder'],
 lado1:'Constituição Federal: voto com valor igual',mapaImg:'atwood',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
