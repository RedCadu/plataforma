/* Tema para casa 40 · cidadania socioambiental (EsPCEx). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'krenak',a:'Ailton Krenak',b:'Ideias para Adiar o Fim do Mundo',r:'A Terra não é estoque da geração de agora.',m:'O pensador indígena critica uma humanidade que se vê separada da Terra e a consome sem limite.',p:'Introdução',c:'br'},
 {o:'tijuca',a:'A Floresta da Tijuca',b:'Reflorestamento no Império',r:'Uma geração replantou a mata que as seguintes ainda aproveitam.',m:'Nos morros do Rio de Janeiro, a mata derrubada pelo café foi replantada para recuperar as fontes de água.',p:'Introdução',c:'la',semDe:true},
 {o:'arvorelei',a:'Política Nacional de Educação Ambiental',b:'Direito de todos',r:'Aprender a cuidar da natureza já é um direito de todos.',m:'A lei garante a educação ambiental a todos, dentro e fora da escola.',p:'Lado 1',c:'gr'},
 {o:'lutz',a:'José Lutzenberger',b:'Fim do Futuro?',r:'O lucro de uma safra pode custar a água dos netos.',m:'O ecologista critica um progresso que trata a natureza só como fonte de lucro.',p:'Lado 2, caminho A',c:'br'},
 {o:'milton',a:'Milton Santos',b:'O Espaço do Cidadão',r:'Comprar “verde” não substitui participar, cobrar e cuidar.',m:'O geógrafo mostra que, no Brasil, o consumidor tomou o lugar do cidadão.',p:'Lado 2, caminho B',c:'cr'},
 {o:'faoro',a:'Raymundo Faoro',b:'Os Donos do Poder',r:'A floresta de todos vira negócio de poucos.',m:'O jurista mostra o patrimonialismo, o bem público usado a serviço de interesses privados.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Lucro de hoje',d:'O produtor derruba a mata do córrego, e o neto herda areia.',a:3,p:'Mata como herança',e:[['Pede','que a produção respeite a mata e as nascentes'],['Vantagem','a próxima geração recebe terra fértil e água']]},
 B:{t:'Consumidor, e não cidadão',d:'A família compra o produto “verde” e nunca vai à reunião do bairro.',a:4,p:'Cidadania além da compra',e:[['Pede','que o cuidado saia da prateleira e chegue ao bairro e à escola'],['Vantagem','cada pessoa passa a responder pelo que é de todos']]},
 C:{t:'Bem público, uso privado',d:'O grileiro cerca a floresta pública e espera o perdão da lei.',a:5,p:'Floresta de todos',e:[['Pede','que a terra pública seja fiscalizada e receba destino definido'],['Vantagem','o patrimônio natural atravessa governos e gerações']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a proteção da natureza já seja dever de todos na Constituição, a responsabilidade com as próximas gerações ainda pesa pouco nas escolhas do presente.'],
 ['v','De fato, um avô mostra ao neto o córrego onde aprendeu a nadar. A água escura corre entre garrafas e espuma, uma fábrica funciona na margem, e o menino pergunta se o rio sempre teve cheiro ruim.'],
 ['a','O rio perdido entre o avô e o neto é o desastre temido pelo ambientalista gaúcho José Lutzenberger, para quem o bem-estar de hoje não pode ser pago pelas gerações futuras.'],
 ['g','Assim, a cidadania socioambiental começa quando alguém deixa de usar a natureza como dono e passa a cuidar dela como herança.']];
window.TEMA={
 titulo:'Cidadania socioambiental',selos:['Tema para casa 40','EsPCEx'],fecho:true,arte:'Ampulheta com terra rachada, em que nasce uma árvore a cada etapa',
 frase:'A <b>responsabilidade intergeracional</b> e os <b>desafios</b> da <b>cidadania socioambiental</b> na <b>preservação do futuro</b>',
 fim:'O futuro ganhou uma floresta',ganhos:{leu:'A primeira árvore nasceu na ampulheta',visto:'Mais uma árvore na ampulheta'},
 videos:['metade','citou','isso','ademais'],
 textos:['Preservar é dever de todos','Crescer sem gastar o amanhã','Agir pensando em quem virá'],
 numeros:[['6,8 vezes','mais ondas de calor, em média, para as crianças brasileiras nascidas em 2020 do que para quem nasceu em 1960.','Núcleo Ciência pela Infância, na Jovem Pan, 05/06/2025',1],
  ['70%','dos brasileiros entrevistados dizem que é preciso agir já para evitar impactos às próximas gerações. São 7 pontos a menos do que em 2021.','Ipsos, na CNN Brasil, 23/04/2026',0],
  ['83,3 mil','hectares, aproximadamente, foram desmatados em florestas públicas sem destinação na Amazônia, de janeiro de 2025 a abril de 2026.','IPAM, no Portal Amazônia, 21/06/2026',1]],
 lenteFrase:'A <mark class="m1">responsabilidade</mark> <mark class="m2">intergeracional</mark> e os <mark class="m1">desafios</mark> da <b>cidadania socioambiental</b> na <b>preservação do futuro</b>',
 lentes:[['Cognitivo','O que a frase pede?','“Responsabilidade” e “desafios” pedem o dever com o futuro e o que impede de cumpri-lo.'],['Social','Quem é mais afetado?','Crianças, jovens e quem ainda nem nasceu.'],['Emocional','Que valores estão em jogo?','Solidariedade, prudência e respeito ao que é de todos.']],
 lados:['A lei já educa para o cuidado com o que é de todos','O lucro, o consumo e a grilagem gastam o futuro'],
 lado1:'Educação Ambiental: cuidar se aprende',mapaImg:'krenak',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
