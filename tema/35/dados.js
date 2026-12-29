/* Tema 35 (para casa) · clima e saúde pública. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'graciliano',a:'Graciliano Ramos',b:'Vidas Secas',r:'O clima extremo adoece primeiro quem não tem proteção.',m:'No romance, a seca castiga o corpo da família de Fabiano, sempre em fuga, com fome e sede.',p:'Introdução',c:'br'},
 {o:'euclides',a:'Euclides da Cunha',b:'Os Sertões',r:'Sem a presença do Estado, o ambiente vira ameaça à saúde.',m:'A obra mostra o sertanejo diante de um ambiente hostil, sem amparo do Estado.',p:'Introdução',c:'la'},
 {o:'sus',a:'Constituição Federal',b:'Direito à saúde',r:'O dever de cuidar da saúde inclui a resposta à crise do clima.',m:'Define a saúde como direito de todos e dever do Estado, com ações para reduzir o risco de doença.',p:'Lado 1',c:'gr'},
 {o:'krenak',a:'Ailton Krenak',b:'Ideias para Adiar o Fim do Mundo',r:'O dano feito à natureza volta para nós em forma de doença.',m:'O pensador critica a separação entre humanidade e natureza.',p:'Lado 2, caminho A',c:'br'},
 {o:'milton',a:'Milton Santos',b:'O Espaço do Cidadão',r:'Depois da enchente, adoece mais quem vive sem esgoto tratado.',m:'O geógrafo mostra a cidadania mutilada de quem vive em territórios esquecidos pelo Estado.',p:'Lado 2, caminho B',c:'cr'},
 {o:'carolina',a:'Carolina Maria de Jesus',b:'Quarto de Despejo',r:'A onda de calor pesa mais na casa sem água e sem ventilação.',m:'A escritora mostra a vida sem infraestrutura nas margens da cidade.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'Mosquitos em expansão',d:'Com mais calor, a dengue chega a cidades onde era rara.',a:3,p:'Plano contra o calor',e:[['Agente','o Ministério da Saúde'],['Ação','criar planos de contingência para ondas de calor'],['Meio','alertas à população e pontos de hidratação'],['Finalidade','que idosos e crianças sejam protegidos'],['Detalhamento','com atendimento reforçado nas unidades de saúde']]},
 B:{t:'Enchentes',d:'Depois da água, chegam a leptospirose e outras infecções.',a:4,p:'Vigilância ativa',e:[['Agente','as secretarias de saúde'],['Ação','ampliar a vigilância de doenças'],['Meio','o monitoramento de casos e de focos'],['Finalidade','que os surtos sejam contidos cedo'],['Detalhamento','com agentes de saúde nas áreas de risco']]},
 C:{t:'Desigualdade',d:'Sem água tratada e esgoto, os mais pobres adoecem mais.',a:5,p:'Saneamento é saúde',e:[['Agente','o governo federal'],['Ação','priorizar o saneamento nas periferias'],['Meio','o investimento em redes de água e de esgoto'],['Finalidade','que os mais pobres adoeçam menos'],['Detalhamento','com as metas do Marco do Saneamento']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o Brasil tenha um sistema público de saúde, a emergência climática espalha doenças com mais força nos bairros pobres.'],
 ['v','De fato, depois da chuva forte, a água do esgoto entra em uma casa de dois cômodos. A mãe limpa o chão sem botas, o caçula brinca no quintal alagado, e, na semana seguinte, os dois chegam com febre ao posto.'],
 ['a','A febre vinda da enchente dá sentido à lição do sanitarista Sergio Arouca, para quem saúde não é apenas ausência de doença, pois uma moradia ruim deixa de proteger a família das agressões do ambiente.'],
 ['g','Assim, a proteção da saúde pública começa antes do remédio, com casa segura, água limpa e rua drenada.']];
window.TEMA={
 titulo:'Clima e saúde pública',selos:['Tema para casa 35','ENEM'],arte:'Posto de saúde sob um sol forte, que ganha a sombra de uma árvore a cada etapa',
 frase:'A proteção da <b>saúde pública</b> no contexto da <b>emergência climática global</b>',
 fim:'O posto está na sombra',ganhos:{leu:'O primeiro galho fez sombra',visto:'A sombra cresceu mais um pouco'},
 videos:['metade','citou','isso','ademais'],
 textos:['O clima já ameaça a saúde','A dengue avança com o calor'],
 numeros:[['120 mil','mortes, aproximadamente, foram atribuídas ao calor extremo no Brasil, de 2000 a 2019.','Fiocruz e UFBA, no Pnud, 18/06/2026',1],
  ['Mais de 97 mil','dessas mortes foram de pessoas com 65 anos ou mais.','Fiocruz e UFBA, no Pnud, 18/06/2026',0],
  ['Mais de 344 mil','internações por doenças ligadas à falta de saneamento foram registradas no país em 2024.','Instituto Trata Brasil, na Agência Brasil, 19/03/2025',1],
  ['20%','das pessoas internadas por essas doenças em 2024 eram crianças de até 4 anos.','Instituto Trata Brasil, na Agência Brasil, 19/03/2025',0]],
 lenteFrase:'A <mark class="m1">proteção</mark> da <mark class="m2">saúde pública</mark> no contexto da <b>emergência climática global</b>',
 lentes:[['Cognitivo','O que a frase pede?','“Proteção” pede formas de preparar o sistema de saúde para a crise do clima.'],['Social','Quem é mais afetado?','Idosos, crianças e moradores de áreas de risco.'],['Emocional','Que valores estão em jogo?','Cuidado, prevenção e responsabilidade coletiva.']],
 lados:['O Brasil já tem base para proteger a saúde','O clima extremo espalha doenças'],
 lado1:'Constituição: saúde é dever do Estado',mapaImg:'graciliano',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
