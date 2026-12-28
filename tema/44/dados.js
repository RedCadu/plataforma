/* Tema 44 · jovem trabalhador na escola. Caminhos, autores, lados e propostas vêm do mapa mental aprovado pelo professor Cadu.
   O parágrafo e os números foram feitos para esta página (fontes conferidas em 28/12/2026).
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'amado',a:'Jorge Amado',b:'Capitães da Areia',r:'O jovem ainda troca a sala de aula pelo trabalho informal.',m:'O romance mostra meninos abandonados que sobrevivem nas ruas de Salvador, longe da escola.',p:'Introdução',c:'br'},
 {o:'graciliano',a:'Graciliano Ramos',b:'Vidas Secas',r:'Sem estudo, a pobreza passa de geração em geração.',m:'No romance, os filhos de Fabiano crescem sem escola e repetem o destino dos pais.',p:'Introdução',c:'la'},
 {o:'escola',a:'Lei de Diretrizes e Bases',b:'Ensino noturno',r:'A lei já reconhece a realidade de quem trabalha de dia.',m:'A lei prevê ensino noturno adequado às condições do aluno.',p:'Lado 1',c:'gr'},
 {o:'jesse',a:'Jessé Souza',b:'A Ralé Brasileira',r:'A conta de hoje fala mais alto do que o diploma de amanhã.',m:'O sociólogo mostra como a necessidade imediata prende os pobres a um ciclo de exclusão.',p:'Lado 2, caminho A',c:'br'},
 {o:'anisio',a:'Anísio Teixeira',b:'Educação Não É Privilégio',r:'A escola precisa caber na rotina de quem trabalha.',m:'O educador defendia uma escola pública que preparasse para a vida, e não só para provas.',p:'Lado 2, caminho B',c:'cr'},
 {o:'milton',a:'Milton Santos',b:'O Espaço do Cidadão',r:'Quem estuda exausto tem o direito à educação pela metade.',m:'O geógrafo mostra a cidadania mutilada de quem não acessa os direitos básicos.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Renda que não espera',d:'A família precisa do salário do jovem agora.',a:3,p:'Estudar sem perder renda',e:[['Agente','o Ministério da Educação'],['Ação','ampliar o valor e o alcance do Pé-de-Meia'],['Meio','a inclusão automática dos jovens do CadÚnico'],['Finalidade','que o estudo dispute com o salário imediato'],['Detalhamento','com bônus para quem concluir o ensino médio']]},
 B:{t:'Escola distante da vida',d:'O currículo e os horários não conversam com o trabalho.',a:4,p:'Escola que cabe na vida',e:[['Agente','as secretarias estaduais de educação'],['Ação','oferecer ensino médio noturno e flexível'],['Meio','turmas com horários adaptados ao trabalho'],['Finalidade','que o jovem trabalhador não precise escolher'],['Detalhamento','com ensino técnico integrado']]},
 C:{t:'Cansaço e repetência',d:'Quem trabalha estuda exausto e acumula reprovações.',a:5,p:'Acompanhar quem cansa',e:[['Agente','as escolas'],['Ação','criar busca ativa e tutoria para alunos trabalhadores'],['Meio','monitoramento de faltas e reforço escolar'],['Finalidade','que o cansaço não vire abandono'],['Detalhamento','com apoio de assistentes sociais']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a lei preveja o ensino noturno, muitos jovens brasileiros ainda trocam a escola pelo trabalho.'],
 ['v','De fato, um entregador de dezoito anos passa o dia na rua, chega à aula depois do intervalo e dorme sobre o caderno. Na semana da prova, escolhe o turno extra, porque o aluguel vence antes do boletim.'],
 ['a','A mesma troca marcou a infância de Florestan Fernandes, obrigado a trabalhar aos seis anos e a deixar o primário. Mais tarde, o sociólogo voltou aos estudos por um curso para jovens e adultos e defendeu a escola pública.'],
 ['g','Assim, sem uma escola compatível com o trabalho, o jovem de hoje perde a oportunidade aproveitada por Florestan, e a permanência continua a ser privilégio.']];
window.TEMA={
 titulo:'Permanência escolar',selos:['Tema da sala 16','ENEM'],arte:'Ponte entre o trabalho e a escola, com uma tábua a mais a cada etapa',
 frase:'A valorização da <b>permanência escolar</b> de <b>jovens trabalhadores</b> no Brasil',
 fim:'A ponte chega à escola',ganhos:{leu:'A primeira tábua entrou na ponte',visto:'Mais uma tábua na ponte'},
 videos:['metade','citou','isso','ademais'],
 textos:['Abandono e evasão não são iguais','7,9 milhões sem o ensino médio','Por que o jovem sai da escola','Um em cada quatro fica para trás','A poupança para quem fica'],
 numeros:[['61,1%','dos jovens entre os 20% mais pobres concluíram o ensino médio até os 19 anos. Entre os 20% mais ricos, foram 94,2%.','Todos Pela Educação, com dados do IBGE de 2025',1],
  ['4,3 milhões','de jovens de 14 a 24 anos estudavam e trabalhavam no Brasil no início de 2026.','Ministério do Trabalho, na Agência Gov, 28/06/2026',0],
  ['49,6%','dos adolescentes de 16 e 17 anos em trabalho infantil trabalham 25 horas ou mais por semana.','IBGE, na Agência Brasil, 16/10/2026',1],
  ['79,6%','dos adolescentes de 16 e 17 anos em trabalho infantil vão à escola. No total dessa idade, são 89,6%.','IBGE, na Agência Brasil, 16/10/2026',0]],
 lenteFrase:'A <mark class="m1">valorização</mark> da <b>permanência escolar</b> de <mark class="m2">jovens trabalhadores</mark> no Brasil',
 lentes:[['Cognitivo','O que a frase pede?','“Valorização” pede apoio à permanência de quem precisa trabalhar.'],['Social','Quem é mais afetado?','Jovens trabalhadores de famílias pobres, sobretudo os homens.'],['Emocional','Que valores estão em jogo?','Futuro, dignidade e oportunidade.']],
 lados:['O Brasil já incentiva a permanência na escola','O trabalho ainda tira o jovem da escola'],
 lado1:'Lei de Diretrizes e Bases: ensino noturno',mapaImg:'amado',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
