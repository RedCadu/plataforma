/* Tema para casa 14 · inteligência artificial e aprendizagem. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'frankenstein',a:'Mary Shelley',b:'Frankenstein',r:'A IA chegou às escolas sem ninguém assumir as regras de uso.',m:'No romance, Victor cria um ser e não se responsabiliza por ele: toda criação exige responsabilidade.',p:'Introdução',c:'br'},
 {o:'orwell',a:'George Orwell',b:'1984',r:'Sem senso crítico, o aluno aceita qualquer resposta da máquina.',m:'No romance, o Partido reescreve o passado, e todos aceitam a nova versão.',p:'Introdução',c:'la'},
 {o:'escola',a:'Lei de Diretrizes e Bases',b:'Compreensão da tecnologia',r:'Entender a IA também faz parte da formação do aluno.',m:'A lei organiza a educação nacional e inclui a compreensão da tecnologia na formação do estudante.',p:'Lado 1',c:'gr'},
 {o:'carr',a:'Nicholas Carr',b:'A Gaiola de Vidro',r:'Quem entrega um texto pronto deixa de treinar a própria escrita.',m:'O escritor mostra que a automação, ao fazer por nós, enfraquece as habilidades humanas.',p:'Lado 2, caminho A',c:'br'},
 {o:'carr',a:'Nicholas Carr',b:'A Gaiola de Vidro',r:'Se a máquina resolve sempre, o aluno desaprende a começar.',m:'O escritor mostra que, quanto mais a máquina decide, menos o ser humano exercita a própria capacidade.',p:'Lado 2, caminho B',c:'cr'},
 {o:'pariser',a:'Eli Pariser',b:'O Filtro Invisível',r:'A resposta chega pronta, e ninguém vê o que ficou de fora.',m:'O ativista mostra que o algoritmo seleciona o que vemos sem a nossa percepção.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Plágio fácil',d:'O aluno pede a redação à máquina e só assina o nome.',a:3,p:'Escrever de verdade',e:[['Agente','as escolas'],['Ação','criar atividades que exijam autoria'],['Meio','produções feitas em sala e com etapas'],['Finalidade','que o plágio perca espaço'],['Detalhamento','com orientação sobre uso ético da IA']]},
 B:{t:'Pensamento terceirizado',d:'Diante da dúvida, o aluno pergunta à IA antes de tentar.',a:4,p:'Pensar junto',e:[['Agente','o Ministério da Educação'],['Ação','publicar orientações de uso da IA'],['Meio','guias para professores e alunos'],['Finalidade','que a máquina apoie o raciocínio'],['Detalhamento','com formação continuada docente']]},
 C:{t:'Erro com cara de verdade',d:'A IA inventa um livro, e o aluno cita sem conferir.',a:5,p:'Checar sempre',e:[['Agente','os professores'],['Ação','ensinar a verificar as respostas da IA'],['Meio','exercícios de checagem em fontes confiáveis'],['Finalidade','que o aluno seja curador crítico'],['Detalhamento','com comparação entre fontes']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a inteligência artificial possa tirar dúvidas, o uso dela ameaça a aprendizagem quando substitui o esforço dos estudantes.'],
 ['v','De fato, diante de um problema de Matemática, um aluno fotografa a questão e copia a resolução em segundos. Na prova, sem o celular, lê o mesmo enunciado e não sabe por onde começar.'],
 ['a','O branco na hora da prova mostra o risco descrito pelo neurocientista Miguel Nicolelis, para quem o cérebro se adapta ao contexto e pode reduzir a própria capacidade ao nível dos sistemas digitais.'],
 ['g','Assim, a ferramenta entrega a resposta e leva embora o raciocínio, justamente a parte da tarefa capaz de ensinar.']];
window.TEMA={
 titulo:'IA e aprendizagem',selos:['Tema para casa 14','Vestibular'],arte:'Lápis partido em pedaços, que se junta e volta a escrever a cada etapa',
 frase:'<b>Inteligência artificial</b>: <b>aliada</b> ou <b>ameaça</b> à <b>aprendizagem</b>?',
 fim:'O lápis voltou a escrever',ganhos:{leu:'O primeiro pedaço se encaixou',visto:'Mais um pedaço do lápis no lugar'},
 videos:['metade','citou','isso','ademais'],
 textos:['Menos esforço, menos memória','O critério faz da IA uma aliada'],
 numeros:[['7 em cada 10','alunos do ensino médio com acesso à internet usam IA generativa nas pesquisas escolares.','TIC Educação, na Agência Brasil, 16/09/2025',1,'pessoa',7,10],
  ['32%','dos alunos do ensino médio receberam alguma orientação da escola sobre como usar essa tecnologia.','TIC Educação, na Agência Brasil, 16/09/2025',0],
  ['22%','das escolas do país têm um guia para orientar o uso de IA, segundo os gestores.','TIC Educação 2025, na Fast Company Brasil, 10/08/2026',1],
  ['56%','dos professores brasileiros afirmam usar ferramentas de IA. A média dos países da OCDE é de 36%.','Talis 2024, na Agência Brasil, 06/10/2025',0]],
 lenteFrase:'<b>Inteligência artificial</b>: <b>aliada</b> <mark class="m1">ou</mark> <b>ameaça</b> à <mark class="m2">aprendizagem</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','O “ou” pede uma posição: pese o uso da IA e o esforço de pensar.'],['Social','Quem é mais afetado?','Estudantes, professores e escolas.'],['Emocional','Que valores estão em jogo?','Autonomia, honestidade e curiosidade.']],
 lados:['A IA pode ser aliada da aprendizagem','A IA pode ameaçar a aprendizagem'],
 lado1:'Lei de Diretrizes e Bases: tecnologia na escola',mapaImg:'frankenstein',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
