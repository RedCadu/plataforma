/* Tema para casa 34 · cultura de paz. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'machado',a:'Machado de Assis',b:'Esaú e Jacó',r:'Na escola, a diferença de opinião ainda vira agressão.',m:'Os gêmeos Pedro e Paulo brigam desde o ventre da mãe e discordam em tudo.',p:'Introdução',c:'br'},
 {o:'amado',a:'Jorge Amado',b:'Capitães da Areia',r:'A resposta ao jovem violento ainda é, muitas vezes, só policial.',m:'Os meninos de rua são tratados só como caso de polícia, e a punição não educa nenhum deles.',p:'Introdução',c:'la'},
 {o:'eca',a:'Estatuto da Criança e do Adolescente',b:'Direito ao respeito',r:'Respeito na escola não é favor: é direito do aluno.',m:'O estatuto garante o direito ao respeito, o que exige um ambiente escolar seguro.',p:'Lado 1',c:'gr'},
 {o:'pariser',a:'Eli Pariser',b:'O Filtro Invisível',r:'O ódio cresce na bolha da rede e chega ao pátio da escola.',m:'O ativista mostra como os algoritmos fecham cada pessoa em uma bolha de opiniões iguais.',p:'Lado 2, caminho A',c:'br'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A lei pede diálogo, mas a escola responde com expulsão.',m:'O jornalista mostra leis que não chegam à realidade.',p:'Lado 2, caminho B',c:'cr'},
 {o:'chimamanda',a:'Chimamanda Ngozi Adichie',b:'O Perigo de uma História Única',r:'Sem escuta, o aluno que sofre vira só “o problemático” da turma.',m:'A escritora mostra como os estereótipos reduzem as pessoas e alimentam a exclusão.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Discurso de ódio',d:'As redes levam a violência para dentro da escola.',a:3,p:'Ódio fora da escola',e:[['Agente','as plataformas, com o Ministério da Educação'],['Ação','combater o discurso de ódio que chega aos alunos'],['Meio','monitoramento e remoção de conteúdo violento'],['Finalidade','que a escola não importe a violência das redes'],['Detalhamento','com canal de denúncia para as escolas']]},
 B:{t:'Só punição',d:'O detector e a expulsão não resolvem a briga.',a:4,p:'Educar, e não só punir',e:[['Agente','as redes de ensino'],['Ação','implantar a justiça restaurativa'],['Meio','círculos de mediação de conflitos'],['Finalidade','que o ciclo de violência seja quebrado'],['Detalhamento','com formação de professores mediadores']]},
 C:{t:'Falta de profissionais',d:'A lei dos psicólogos na escola ainda não saiu do papel.',a:5,p:'Lei cumprida',e:[['Agente','os governos estaduais e municipais'],['Ação','contratar psicólogos e assistentes sociais'],['Meio','cumprimento da lei que prevê esses profissionais na escola pública'],['Finalidade','que o sofrimento seja percebido cedo'],['Detalhamento','com metas por escola']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a cultura de paz seja a melhor estratégia de enfrentamento à violência escolar, muitas escolas do Brasil ainda apostam só na punição.'],
 ['v','De fato, depois de uma briga, a direção instala câmeras no corredor e suspende os dois alunos por uma semana. Ninguém pergunta sobre o apelido repetido havia meses, e a raiva volta à sala junto com eles.'],
 ['a','O apelido ignorado confirma o alerta da pesquisadora Telma Vinha, da Unicamp, pois muitas escolas não identificam o bullying e deixam de criar ações capazes de transformar a convivência.'],
 ['g','Assim, a câmera registra a próxima agressão, mas só a escuta e o pertencimento conseguem evitá-la.']];
window.TEMA={
 titulo:'Cultura de paz',selos:['Tema para casa 34','ENEM'],arte:'Papel amassado que vira um pássaro de dobradura, uma dobra a cada etapa',
 frase:'A promoção da <b>cultura de paz</b> como estratégia de enfrentamento à <b>violência escolar</b> no Brasil',
 fim:'O pássaro da paz abriu as asas',ganhos:{leu:'O papel ganhou a primeira dobra',visto:'Mais uma dobra no pássaro'},
 videos:['metade','citou','isso','ademais'],
 textos:['A paz também é dever da escola','Câmera sozinha não previne'],
 numeros:[['39,8%','dos estudantes de 13 a 17 anos já sofreram bullying na escola.','IBGE, PeNSE 2024, no Jornal de Brasília, 25/03/2026',1],
  ['43,2%','dos estudantes estavam em escolas com ações de prevenção ao bullying.','IBGE, PeNSE 2024, no ICL Notícias, 25/03/2026',0],
  ['13,1 mil','vítimas de violência nas escolas foram registradas no país em 2023. Dez anos antes, eram 3,7 mil.','Revista Pesquisa Fapesp, abril de 2025',1]],
 lenteFrase:'A promoção da <mark class="m1">cultura de paz como estratégia</mark> de enfrentamento à <mark class="m2">violência escolar</mark> no <b>Brasil</b>',
 lentes:[['Cognitivo','O que a frase pede?','“Estratégia” pede a cultura de paz como caminho para prevenir a violência.'],['Social','Quem é mais afetado?','Estudantes, professores e famílias.'],['Emocional','Que valores estão em jogo?','Convivência, escuta e segurança.']],
 lados:['A cultura de paz previne a violência','O ódio e a falta de escuta alimentam a violência'],
 lado1:'ECA: o respeito é direito do aluno',mapaImg:'machado',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
