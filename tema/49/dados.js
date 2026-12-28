/* Tema 49 · Trabalhadoras domésticas (ENEM). Resumo do mapa mental e dos textos motivadores do tema 31, já aprovados pelo professor Cadu.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'carolina',a:'Carolina Maria de Jesus',b:'Quarto de Despejo',r:'A mulher negra chefe de família ainda carrega o peso do sustento.',m:'A autora, mulher negra e pobre, trabalha sem descanso para sustentar os filhos sozinha.',p:'Introdução',c:'br'},
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'A doméstica cuida de tudo na casa e segue invisível.',m:'Macabéa é uma datilógrafa mal paga, invisível para o patrão e para a cidade.',p:'Introdução',c:'la'},
 {o:'carteira',a:'Constituição Federal',b:'Direitos do trabalho',r:'A Constituição já reconhece o trabalho doméstico como trabalho.',m:'A Constituição estendeu os direitos trabalhistas às trabalhadoras domésticas.',p:'Lado 1',c:'gr'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'Sem carteira assinada, o direito da doméstica fica no papel.',m:'O jornalista mostra direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho A',c:'br'},
 {o:'lelia',a:'Lélia Gonzalez',b:'Racismo e Sexismo na Cultura Brasileira',r:'A mulher negra ainda é vista como quem nasceu para servir.',m:'A intelectual mostra como a mulher negra foi fixada no lugar de serviçal na sociedade brasileira.',p:'Lado 2, caminho B',c:'cr'},
 {o:'jesse2',a:'Jessé Souza',b:'A Elite do Atraso',r:'Quem despreza o trabalho manual não enxerga o cansaço da doméstica.',m:'O sociólogo mostra como a elite brasileira herdou da escravidão o desprezo pelo trabalho manual.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Informalidade como regra',d:'A maioria segue sem carteira assinada.',a:3,p:'Carteira assinada',e:[['Agente','o Ministério do Trabalho'],['Ação','intensificar a fiscalização do trabalho doméstico'],['Meio','o cruzamento de dados do eSocial com denúncias'],['Finalidade','que a formalização vire regra'],['Detalhamento','com campanhas sobre os direitos da categoria']]},
 B:{t:'Herança escravocrata',d:'O trabalho na casa dos patrões ainda carrega desigualdade racial.',a:4,p:'Dignidade sem herança',e:[['Agente','o Ministério da Igualdade Racial'],['Ação','promover campanhas de valorização da trabalhadora doméstica'],['Meio','mídias e escolas, com foco na história da categoria'],['Finalidade','que a desigualdade racial deixe de marcar a profissão'],['Detalhamento','com participação dos sindicatos']]},
 C:{t:'Exaustão sem limite',d:'As jornadas são longas e sem descanso.',a:5,p:'Direito ao descanso',e:[['Agente','a Defensoria Pública'],['Ação','orientar as trabalhadoras sobre jornada e intervalo'],['Meio','atendimento itinerante nos bairros periféricos'],['Finalidade','que a exaustão deixe de ser rotina'],['Detalhamento','com apoio jurídico gratuito']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a lei tenha reconhecido a categoria, os direitos das trabalhadoras domésticas permanecem invisíveis em grande parte dos lares brasileiros.'],
 ['v','De fato, uma mulher chega às sete, cozinha, lava, cuida do filho da patroa e volta à noite para cuidar dos próprios. Depois de quinze anos, pede o registro e recebe um abraço, com o lembrete de ser “quase da família”.'],
 ['a','A frase carinhosa encobre a herança denunciada por Lélia Gonzalez, em “Racismo e Sexismo na Cultura Brasileira”, para quem a sociedade ainda reserva à doméstica o lugar da mucama.'],
 ['g','Assim, o afeto substitui o contrato, e quem cuida da casa inteira continua sem proteção na própria velhice.']];
window.TEMA={
 titulo:'Trabalhadoras domésticas',selos:['Tema da sala 31','ENEM'],arte:'Casa aberta em que o avental da trabalhadora ganha cor a cada etapa',
 frase:'A <b>invisibilidade</b> dos <b>direitos</b> das <b>trabalhadoras domésticas</b> no Brasil',
 fim:'O trabalho dela apareceu',ganhos:{leu:'O avental começou a ganhar cor',visto:'O avental ganhou mais cor'},
 videos:['metade','citou','isso','ademais'],
 textos:['Um trabalho desvalorizado','Ganham menos e sustentam a casa','Sem carteira e sem proteção','O cansaço que ninguém vê','A lei só vale com registro'],
 numeros:[['1 em cada 4','trabalhadoras domésticas vivia em situação de pobreza em 2024.','Dieese, na TVT News, 27/04/2026',1,'pessoa',1,4],
  ['49 anos','foi o tempo de uma doméstica com a mesma família, sem folga semanal nem férias, até o resgate em Bragança Paulista (SP).','Agência Gov, 12/06/2026',0],
  ['47%','das trabalhadoras domésticas são diaristas.','Dieese, 2026',1],
  ['1,3 milhão','de vínculos formais de trabalho doméstico estavam ativos no fim de 2025.','Ministério do Trabalho, em O Povo, 10/04/2026',0]],
 lenteFrase:'A <mark class="m1">invisibilidade</mark> dos <b>direitos</b> das <mark class="m2">trabalhadoras domésticas</mark> no Brasil',
 lentes:[['Cognitivo','O que a frase pede?','Por que os direitos das domésticas não são vistos nem cumpridos.'],['Social','Quem é mais afetado?','Trabalhadoras domésticas, sobretudo negras e chefes de família.'],['Emocional','Que valores estão em jogo?','Dignidade, reconhecimento e justiça.']],
 lados:['As domésticas conquistaram direitos','Esses direitos seguem invisíveis para a maioria'],
 lado1:'Constituição: trabalho doméstico é trabalho',mapaImg:'carolina',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
