/* Tema para casa 13 · consumo de conteúdo acelerado. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'bradbury',a:'Ray Bradbury',b:'Fahrenheit 451',r:'O 2x virou padrão até para ouvir os amigos.',m:'No romance, as pessoas vivem tão depressa que já não conversam nem pensam.',p:'Introdução',c:'br'},
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'Ouvir muito, e cada vez mais rápido, não é o mesmo que entender.',m:'Macabéa ouve curiosidades no rádio sem entender o significado: informação solta não é conhecimento.',p:'Introdução',c:'la'},
 {o:'rede',a:'Constituição Federal',b:'Direito ao lazer',r:'Os minutos poupados no vídeo podem virar descanso.',m:'A Constituição reconhece o lazer como direito social e, com isso, valoriza o tempo livre.',p:'Lado 1',c:'gr'},
 {o:'carr',a:'Nicholas Carr',b:'A Geração Superficial',r:'A aula em 2x passa pelos olhos, mas não fica na memória.',m:'O escritor mostra que o meio molda o pensamento e troca a profundidade pela velocidade.',p:'Lado 2, caminho A',c:'br'},
 {o:'krenak2',a:'Ailton Krenak',b:'A Vida Não É Útil',r:'O áudio acelerado corta a pausa em que o amigo pedia ajuda.',m:'O pensador indígena critica a lógica da produtividade, que rouba o tempo do encontro com o outro.',p:'Lado 2, caminho B',c:'cr'},
 {o:'bradbury',a:'Ray Bradbury',b:'Fahrenheit 451',r:'Dez resumos em uma hora não formam uma opinião.',m:'O romance mostra uma sociedade acelerada demais para pensar sobre o que consome.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Memória rasa',d:'O aluno termina a aula em 2x e não sabe explicar o que viu.',a:3,p:'Estudar com tempo',e:[['Agente','as escolas'],['Ação','ensinar estratégias de estudo'],['Meio','revisão espaçada e anotações'],['Finalidade','que a memória consolide o conteúdo'],['Detalhamento','com orientação de professores']]},
 B:{t:'Escuta perdida',d:'A pausa e o tom de voz do amigo somem no áudio acelerado.',a:4,p:'Escuta de verdade',e:[['Agente','as famílias e as escolas'],['Ação','valorizar conversas sem pressa'],['Meio','rodas de conversa e atividades em grupo'],['Finalidade','que a escuta volte a ser praticada'],['Detalhamento','com momentos sem celular']]},
 C:{t:'Especialista superficial',d:'Vê resumo de tudo e não se aprofunda em nada.',a:5,p:'Menos é mais',e:[['Agente','os produtores de conteúdo educativo'],['Ação','priorizar a profundidade'],['Meio','aulas com pausas e exercícios'],['Finalidade','que o aluno aprenda de verdade'],['Detalhamento','com materiais de apoio']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a velocidade aumentada poupe minutos, o consumo acelerado de conteúdo on-line provoca perda de informações e de convivência.'],
 ['v','De fato, uma filha ouve no dobro da velocidade o áudio de quatro minutos da mãe. Entende o pedido do remédio, responde com um polegar e não percebe a voz embargada no fim da mensagem.'],
 ['a','A voz embargada e não percebida ilustra a crônica “Escutatória”, de Rubem Alves, na qual todos querem aprender a falar e ninguém quer aprender a ouvir, pois escutar exige silêncio e demora.'],
 ['g','Assim, o tempo economizado custa caro, porque a informação mais importante estava na pausa, e não na palavra.']];
window.TEMA={
 titulo:'Speed watching',selos:['Tema para casa 13','Vestibular'],arte:'Jarro furado que recebe letras depressa, com um furo tampado a cada etapa',
 frase:'<b>Consumo de conteúdo</b> <b>acelerado</b> (Speed Watching)',
 fim:'O conteúdo ficou guardado',ganhos:{leu:'O primeiro furo foi tampado',visto:'Mais um furo foi tampado'},
 videos:['metade','citou','isso','ademais'],
 textos:['Acelerar virou costume','Muito conteúdo, pouca absorção'],
 numeros:[['89%','dos estudantes ouvidos em uma universidade da Califórnia mudavam a velocidade das aulas on-line.','Correio Braziliense, 12/08/2025',1],
  ['2x','é a velocidade a partir da qual o prejuízo no aprendizado passa a ser de moderado a grande, segundo 24 estudos.','Correio Braziliense, 12/08/2025',0],
  ['17 pontos','percentuais a menos no teste, em média: é a perda de quem assiste em 2,5x.','Correio Braziliense, 12/08/2025',1],
  ['89,3%','dos brasileiros com acesso à internet a usam para assistir a vídeos, programas, filmes e séries.','IBGE, na Agência Brasil, 02/07/2026',0]],
 lenteFrase:'<mark class="m2">Consumo de conteúdo</mark> <mark class="m1">acelerado</mark> (<b>Speed Watching</b>)',
 lentes:[['Cognitivo','O que a frase pede?','“Acelerado” pede a relação entre o tempo ganho e a compreensão perdida.'],['Social','Quem é mais afetado?','Estudantes, trabalhadores e usuários de cursos on-line.'],['Emocional','Que valores estão em jogo?','Paciência, escuta e aprendizado real.']],
 lados:['Acelerar otimiza o tempo','Acelerar faz perder informação'],
 lado1:'Constituição Federal: tempo para o lazer',mapaImg:'bradbury',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
