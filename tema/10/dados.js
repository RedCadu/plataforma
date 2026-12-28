/* Tema para casa 10 · Bibliotecas físicas. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'carolina',a:'Carolina Maria de Jesus',b:'Quarto de Despejo',r:'Para muitos, a biblioteca é a única chance de ter um livro na mão.',m:'A escritora lia e escrevia com o que encontrava no lixo.',p:'Introdução',c:'br'},
 {o:'bradbury',a:'Ray Bradbury',b:'Fahrenheit 451',r:'Ninguém queima livros hoje, mas muitos deixam de visitá-los.',m:'No romance, os bombeiros queimam livros em uma sociedade que não quer mais ler.',p:'Introdução',c:'la'},
 {o:'candido',a:'Antonio Candido',b:'O Direito à Literatura',r:'A biblioteca é o lugar onde o direito de ler acontece.',m:'O crítico defende a literatura como direito de todos.',p:'Lado 1',c:'gr'},
 {o:'bradbury',a:'Ray Bradbury',b:'Fahrenheit 451',r:'O abandono da biblioteca começa antes do fechamento da porta.',m:'O romance mostra uma sociedade que trocou os livros pela distração antes da queima.',p:'Lado 2, caminho A',c:'br'},
 {o:'carr',a:'Nicholas Carr',b:'A Geração Superficial',r:'A busca na tela acha a resposta, mas não ensina a ler com calma.',m:'O escritor mostra que a leitura em tela troca a profundidade pela varredura.',p:'Lado 2, caminho B',c:'cr'},
 {o:'becos',a:'Conceição Evaristo',b:'Becos da Memória',r:'Sem acervo guardado, a história do bairro se apaga.',m:'A escritora mostra que guardar a memória é um ato político.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Prédio abandonado',d:'Falta investimento, e o acervo envelhece na estante.',a:3,p:'Biblioteca viva',e:[['Agente','as prefeituras'],['Ação','modernizar as bibliotecas públicas'],['Meio','investimento em acervo, internet e conforto'],['Finalidade','que elas voltem a ser frequentadas'],['Detalhamento','com horário estendido nos fins de semana']]},
 B:{t:'Tudo na tela',d:'A busca na internet parece dispensar a visita à biblioteca.',a:4,p:'Para além da tela',e:[['Agente','as escolas'],['Ação','levar os estudantes às bibliotecas'],['Meio','visitas e projetos de pesquisa com acervo físico'],['Finalidade','que o aluno conheça o que o algoritmo não mostra'],['Detalhamento','com mediação de bibliotecários']]},
 C:{t:'Memória frágil',d:'O arquivo digital se perde ou deixa de abrir com o tempo.',a:5,p:'Memória guardada',e:[['Agente','o Ministério da Cultura'],['Ação','financiar a preservação de acervos'],['Meio','programas de conservação e catalogação'],['Finalidade','que a memória não se perca'],['Detalhamento','com versões físicas e digitais de cada obra']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora muitas bibliotecas físicas se reinventem, o abandono ameaça os espaços de leitura em plena revolução digital.'],
 ['v','De fato, em um bairro afastado, a biblioteca abre três dias por semana, com goteira sobre as estantes e nenhum livro novo há anos. O menino sem computador em casa encontra a porta fechada e volta sem a pesquisa.'],
 ['a','A porta fechada ao menino nega o direito defendido por Antonio Candido, em “O Direito à Literatura”, pois, para o crítico, o livro é uma necessidade de todos, e não o privilégio de um pequeno grupo.'],
 ['g','Assim, a biblioteca não desaparece por causa da tela, e sim por falta de quem a mantenha aberta.']];
window.TEMA={
 titulo:'Bibliotecas físicas',selos:['Tema para casa 10','Vestibular'],arte:'Prédio de biblioteca com estantes vazias, que ganha livros a cada etapa',
 frase:'Em tempos de <b>revolução digital</b>, as <b>bibliotecas físicas</b> <b>tendem a desaparecer</b>?',
 fim:'A biblioteca está viva',ganhos:{leu:'A primeira estante ganhou livros',visto:'Mais uma estante se encheu'},
 videos:['metade','citou','isso','ademais'],
 textos:['Biblioteca é lugar de encontro','Para muitos, o único livro grátis'],
 numeros:[['75%','dos brasileiros entrevistados em 2024 disseram nunca frequentar uma biblioteca. Em 2019, eram 68%.','Retratos da Leitura, na Agência Senado, 24/10/2025',1],
  ['Ao menos 764','bibliotecas públicas deixaram de existir no Brasil entre 2015 e 2020.','Sistema Nacional de Bibliotecas Públicas, no Correio Braziliense, julho de 2022',0],
  ['46%','dos entrevistados em 2024 disseram não haver biblioteca por perto. Em 2007, eram 20%.','Retratos da Leitura, na Agência Senado, 24/10/2025',1]],
 lenteFrase:'Em tempos de <b>revolução digital</b>, as <mark class="m2">bibliotecas físicas</mark> <mark class="m1">tendem a desaparecer</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','“Tendem a desaparecer” pede uma resposta sobre o futuro e a nova função da biblioteca.'],['Social','Quem é mais afetado?','Estudantes sem lugar para estudar em casa e moradores da periferia.'],['Emocional','Que valores estão em jogo?','Memória, convivência e acesso ao conhecimento.']],
 lados:['A biblioteca se transforma e não desaparece','O abandono ameaça a biblioteca'],
 lado1:'Antonio Candido: ler é um direito',mapaImg:'carolina',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
