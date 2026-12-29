/* Tema 36 (para casa) · sedentarismo. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'cortico',a:'Aluísio Azevedo',b:'O Cortiço',r:'A cidade sem espaço para viver bem também adoece o morador.',m:'No romance, a cidade cresce amontoada, e muita gente divide um espaço apertado.',p:'Introdução',c:'br'},
 {o:'orwell',a:'George Orwell',b:'1984',r:'Hoje é o contrário: a tela mantém o corpo parado.',m:'No romance, os moradores fazem ginástica obrigatória diante de uma tela que os vigia.',p:'Introdução',c:'la'},
 {o:'cidade',a:'Constituição Federal',b:'Política urbana',r:'Bem-estar na cidade inclui calçada, praça e ciclovia.',m:'A Constituição exige que a cidade cumpra a sua função social e garanta o bem-estar dos habitantes.',p:'Lado 1',c:'gr'},
 {o:'harvey',a:'David Harvey',b:'Cidades Rebeldes',r:'Quando a praça vira negócio, o morador perde onde se movimentar.',m:'O geógrafo mostra a cidade planejada para o investimento, e não para as pessoas.',p:'Lado 2, caminho A',c:'br'},
 {o:'krenak2',a:'Ailton Krenak',b:'A Vida Não É Útil',r:'A rotina só de trabalho e tela nos desliga do próprio corpo.',m:'O pensador critica a vida reduzida à utilidade e à rotina automática.',p:'Lado 2, caminho B',c:'cr'},
 {o:'jesse2',a:'Jessé Souza',b:'A Elite do Atraso',r:'Falar em preguiça esconde a falta de tempo e de espaço.',m:'O sociólogo critica o discurso que culpa o indivíduo por problemas estruturais.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Doenças crônicas',d:'Sem lugar para se mexer, crescem o diabetes e a pressão alta.',a:3,p:'Cidade ativa',e:[['Agente','as prefeituras'],['Ação','investir em ciclovias, calçadas e parques'],['Meio','um plano de mobilidade ativa'],['Finalidade','que se movimentar seja fácil e seguro'],['Detalhamento','com iluminação e segurança nos parques']]},
 B:{t:'Saúde mental',d:'Menos movimento no dia, mais ansiedade.',a:4,p:'Movimento no trabalho',e:[['Agente','as empresas'],['Ação','adotar pausas ativas durante a jornada'],['Meio','a ginástica laboral e o incentivo ao deslocamento a pé'],['Finalidade','que o trabalho sentado não adoeça'],['Detalhamento','com acompanhamento de profissionais']]},
 C:{t:'Culpa individual',d:'O problema é tratado só como falta de força de vontade.',a:5,p:'Saúde como política',e:[['Agente','o Ministério da Saúde'],['Ação','ampliar as academias públicas'],['Meio','programas como o Academia da Saúde'],['Finalidade','que o exercício não dependa só da vontade'],['Detalhamento','com professores de educação física']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a falta de movimento adoeça o corpo e a mente, o combate ao sedentarismo na vida urbana costuma culpar apenas o indivíduo.'],
 ['v','De fato, uma auxiliar de limpeza passa três horas por dia no ônibus e chega em casa à noite, em uma rua sem calçada nem luz. No posto, ouve o conselho de caminhar e ter mais força de vontade.'],
 ['a','O conselho dado a quem não tem rua nem hora ignora a análise de Jessé Souza, em “A Elite do Atraso”, sobre privilégios e carências decididos desde o berço, pois a disposição também depende das condições de vida.'],
 ['g','Assim, a promoção da saúde fracassa quando receita vontade e avança quando oferece tempo, calçada e praça iluminada.']];
window.TEMA={
 titulo:'Sedentarismo',selos:['Tema para casa 36','ENEM'],arte:'Bicicleta desmontada, que ganha uma peça a cada etapa',
 frase:'Caminhos para o combate ao <b>sedentarismo</b> e a <b>promoção da saúde</b> na <b>vida urbana moderna</b>',
 fim:'A bicicleta está pronta para rodar',ganhos:{leu:'A primeira roda entrou no lugar',visto:'A bicicleta ganhou mais uma peça'},
 videos:['metade','citou','isso','ademais'],
 textos:['O mundo se mexe pouco','A cidade dificulta o movimento','O esforço físico saiu da rotina'],
 numeros:[['18,8%','dos moradores pesquisados vivem em vias com calçada livre de obstáculos.','IBGE, Censo 2022, na Agência Gov, 17/04/2025',1],
  ['1,9%','dos moradores pesquisados vivem em vias com pista sinalizada para bicicletas.','IBGE, Censo 2022, na Agência Gov, 17/04/2025',0],
  ['11,3%','era a taxa de atividade física no deslocamento em 2024, nas capitais. Em 2009, era de 17%.','Ministério da Saúde, Vigitel 2025',1],
  ['37,9%','das mulheres adultas das capitais faziam ao menos 150 minutos de atividade moderada por semana em 2024. Entre os homens, eram 47,7%.','Vigitel, na Agência FAPESP, 14/07/2026',0]],
 lenteFrase:'<mark class="m1">Caminhos</mark> para o combate ao <b>sedentarismo</b> e a promoção da saúde na <mark class="m2">vida urbana moderna</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Caminhos” pede soluções para o corpo parado, a começar pelo desenho da cidade.'],['Social','Quem é mais afetado?','Trabalhadores urbanos e moradores sem espaços públicos.'],['Emocional','Que valores estão em jogo?','Saúde, bem-estar e qualidade de vida.']],
 lados:['A lei já pede uma cidade que favoreça o movimento','A cidade parada adoece o corpo e a mente'],
 lado1:'Constituição: cidade para o bem-estar',mapaImg:'cortico',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
