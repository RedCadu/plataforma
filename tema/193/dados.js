/* Tema 193 · Epidemia da solidão (tema para casa 72, UNESP). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'drummond',a:'Carlos Drummond de Andrade',b:'José',r:'A festa acaba, e o homem da cidade não tem a quem recorrer.',m:'No poema, José se vê sozinho depois da festa, sem saída e sem companhia.',p:'Introdução',c:'br'},
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'Cercada de gente no Rio de Janeiro, Macabéa vive só.',m:'Macabéa divide o quarto com colegas, trabalha todos os dias e segue sem quem a escute.',p:'Introdução',c:'la'},
 {o:'idoso',a:'Constituição Federal',b:'Amparo às pessoas idosas',r:'Fazer companhia aos mais velhos também é um dever de todos.',m:'A Constituição dá à família, à sociedade e ao Estado o dever de amparar as pessoas idosas.',p:'Lado 1',c:'gr'},
 {o:'kehl',a:'Maria Rita Kehl',b:'O Tempo e o Cão',r:'A pressa não deixa o vínculo amadurecer.',m:'A psicanalista analisa uma sociedade acelerada, sem tempo para a experiência.',p:'Lado 2, caminho A',c:'br'},
 {o:'bauman',a:'Zygmunt Bauman',b:'Amor Líquido',r:'Quem troca de amigo como troca de aparelho termina só.',m:'O sociólogo descreve laços frágeis, fáceis de começar e de desfazer.',p:'Lado 2, caminho B',c:'cr'},
 {o:'lerner',a:'Jaime Lerner',b:'Acupuntura Urbana',r:'Um banco na praça pode aproximar um bairro inteiro.',m:'O urbanista defende pequenas intervenções capazes de devolver vida e encontro à cidade.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Sem tempo para o outro',d:'A visita fica para domingo, e o domingo fica para o mês seguinte.',a:3,p:'Encontro na agenda',e:[['Pede','que a rotina de trabalho deixe tempo para a família e os amigos'],['Vantagem','o encontro deixa de ser o primeiro corte da semana']]},
 B:{t:'Laço descartável',d:'Um desentendimento basta para bloquear o amigo de infância.',a:4,p:'Conversa antes do bloqueio',e:[['Pede','que a escola ensine a escutar e a lidar com o conflito'],['Vantagem','as amizades resistem ao primeiro desentendimento']]},
 C:{t:'Cidade sem ponto de encontro',d:'A pracinha perdeu o banco, e o vizinho virou um desconhecido.',a:5,p:'Praça com gente',e:[['Pede','que a prefeitura cuide de praças, feiras e centros de convivência'],['Vantagem','a companhia volta a existir perto de casa']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora as cidades estejam cheias, a solidão se espalha hoje como epidemia até dentro das casas com muita gente.'],
 ['v','De fato, no aniversário da avó, os filhos chegam atrasados, tiram a foto do bolo e discutem a venda do apartamento. Ela fica na cabeceira, de vestido novo, e ninguém pergunta como foi o ano.'],
 ['a','A avó sozinha na cabeceira repete o conto “Feliz Aniversário”, de Clarice Lispector, no qual uma senhora de oitenta e nove anos assiste calada à própria festa, pois a família cumpre a obrigação e esquece o afeto.'],
 ['g','Assim, a solidão não se mede pelo número de convidados, e sim pela falta de alguém interessado na resposta.']];
window.TEMA={
 titulo:'Epidemia da solidão',selos:['Tema para casa 72','UNESP'],fecho:true,arte:'Prédio de janelas apagadas, em que um vizinho aparece a cada etapa',
 frase:'<b>Vivemos hoje</b> uma <b>epidemia</b> da <b>solidão</b>?',
 fim:'Todos os vizinhos apareceram',ganhos:{leu:'A primeira janela se acendeu',visto:'Mais um vizinho apareceu na janela'},
 videos:['metade','citou','isso','ademais'],
 textos:['Solidão também é saúde pública','De escolha a condição imposta','Até os governos se preocupam'],
 numeros:[['36,5%','dos brasileiros são afetados pela solidão, segundo uma pesquisa feita pela internet.','Instituto Cactus e AtlasIntel, no Bem Paraná, 24/10/2026',1],
  ['19,7%','dos lares brasileiros tinham apenas um morador em 2025.','IBGE, no Estadão Conteúdo, 17/04/2026',0],
  ['26,1%','dos estudantes de 13 a 17 anos sentem que ninguém se preocupa com eles.','PeNSE 2024, IBGE',1]],
 lenteFrase:'<mark class="m2">Vivemos</mark> <b>hoje</b> uma <mark class="m1">epidemia</mark> da <b>solidão</b>?',
 lentes:[['Cognitivo','O que a frase pede?','“Epidemia” trata a solidão como problema coletivo. Responda se é isso e prove.'],['Social','Quem é mais afetado?','Idosos que moram sozinhos e adolescentes sem ninguém para conversar.'],['Emocional','Que valores estão em jogo?','Afeto, escuta, pertencimento e convivência.']],
 lados:['A lei já cobra amparo e companhia aos idosos','A rotina de hoje produz solidão em massa'],
 lado1:'Constituição Federal: amparo como dever de todos',mapaImg:'drummond',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
