/* Tema para casa 25 · Prazer imediato (Vestibular). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'O feed entrega prazer em doses de segundos.',m:'No romance, o prazer imediato mantém todos satisfeitos e passivos.',p:'Introdução',c:'br'},
 {o:'bradbury',a:'Ray Bradbury',b:'Fahrenheit 451',r:'A tela saiu da parede e agora cabe no bolso.',m:'No romance, telas gigantes ocupam a casa e a mente de todos.',p:'Introdução',c:'la'},
 {o:'carr',a:'Nicholas Carr',b:'A Geração Superficial',r:'Cada vídeo curto treina o cérebro para querer o próximo.',m:'O escritor mostra que o meio digital reconfigura o cérebro para a pressa.',p:'Lado 1',c:'gr'},
 {o:'krenak2',a:'Ailton Krenak',b:'A Vida Não É Útil',r:'O dedo desliza sozinho, e o dia passa sem ser vivido.',m:'O pensador critica um modo de vida automático e sem sentido.',p:'Lado 2, caminho A',c:'br'},
 {o:'bradbury',a:'Ray Bradbury',b:'Fahrenheit 451',r:'Quem vive de estímulo rápido larga o que demora.',m:'O romance mostra uma sociedade viciada em estímulos rápidos, sem tempo para pensar.',p:'Lado 2, caminho B',c:'cr'},
 {o:'escola',a:'Constituição Federal',b:'Direito à educação',r:'Educar também é ensinar a esperar e a ouvir o outro.',m:'A educação visa ao pleno desenvolvimento da pessoa, e isso inclui formar para a paciência.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Ansiedade',d:'A vida real não tem a velocidade do feed.',a:3,p:'Design responsável',e:[['Agente','o Congresso Nacional'],['Ação','regular os recursos viciantes nas plataformas'],['Meio','limites à rolagem infinita também para adultos, como já ocorre com menores'],['Finalidade','que o design não explore a atenção'],['Detalhamento','com fiscalização da ANPD']]},
 B:{t:'Projetos abandonados',d:'O violão encosta na parede depois da segunda aula difícil.',a:4,p:'Treino da paciência',e:[['Agente','as escolas'],['Ação','trabalhar projetos de longo prazo'],['Meio','atividades com etapas e metas'],['Finalidade','que o estudante aprenda a esperar o resultado'],['Detalhamento','com acompanhamento dos professores']]},
 C:{t:'Relações rasas',d:'A conversa perde para a notificação, e ninguém tem paciência.',a:5,p:'Tempo com o outro',e:[['Agente','as famílias'],['Ação','combinar um tempo sem tela'],['Meio','encontros e refeições sem celular'],['Finalidade','que as relações ganhem profundidade'],['Detalhamento','com rotina semanal']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o desenho das redes explique parte do problema, o imediatismo de prazeres no mundo digital traz consequências graves para os projetos de vida.'],
 ['v','De fato, um rapaz começa o violão em janeiro, o inglês em fevereiro e a corrida em março. Cada atividade dura até a primeira dificuldade, e a noite termina na rolagem dos vídeos, com prazer garantido a cada segundo.'],
 ['a','A coleção de começos aproxima o rapaz do narrador de “Memórias Póstumas de Brás Cubas”, de Machado de Assis, homem de muitos caprichos, sem êxito em nenhum projeto, nem mesmo no sonhado emplasto.'],
 ['g','Assim, o prazer imediato cobra a conta no futuro, quando sobra um histórico de vídeos no lugar de uma história.']];
window.TEMA={
 titulo:'Prazer imediato',selos:['Tema para casa 25','Vestibular'],arte:'Planta ao lado de um celular, que cresce enquanto a tela descansa',
 frase:'O <b>imediatismo de prazeres</b> no <b>mundo digital</b> e suas <b>consequências</b>',
 fim:'A planta floresceu no tempo dela',ganhos:{leu:'A semente brotou',visto:'A planta cresceu mais um pouco'},
 videos:['metade','citou','isso','ademais'],
 textos:['Muito prazer, pouco equilíbrio','A tela sem ponto de parada'],
 numeros:[['34,2%','dos adultos ouvidos dormiram menos do que gostariam, no mês anterior à pesquisa, por causa das telas.','Renata Rivetti e Instituto IDEIA, na Forbes, 25/11/2026',1],
  ['Metade','dos usuários do Kwai ouvidos afirma passar mais de três horas por dia assistindo a vídeos.','Kwai, no Meio & Mensagem, 11/08/2026',0],
  ['3h37','por dia é o tempo dos brasileiros nas redes sociais. Conectados à internet, eles passam 9h13.','Bain & Company, no portal Viva, 21/09/2025',1]],
 lenteFrase:'O <b>imediatismo de prazeres</b> no <mark class="m2">mundo digital</mark> e suas <mark class="m1">consequências</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Consequências” pede os efeitos na vida: relacione o desenho das redes ao que acontece fora delas.'],['Social','Quem é mais afetado?','Jovens e usuários intensos de redes sociais.'],['Emocional','Que valores estão em jogo?','Paciência, foco e construção de longo prazo.']],
 lados:['O prazer imediato nasce do desenho das redes','A ansiedade e a pressa aparecem na vida real'],
 lado1:'Nicholas Carr: a tela treina a pressa',mapaImg:'huxley',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
