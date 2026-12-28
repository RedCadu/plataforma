/* Tema 41 · autismo na escola. Caminhos, autores, lados e propostas vêm do mapa mental aprovado pelo professor Cadu.
   O parágrafo e os números foram feitos para esta página (fontes conferidas em 28/12/2026).
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'Como Macabéa, o aluno autista está ali, mas nem sempre é visto.',m:'No romance, Macabéa vive invisível, sem que ninguém perceba quem ela é.',p:'Introdução',c:'br'},
 {o:'evaristo',a:'Conceição Evaristo',b:'Olhos d’Água',r:'A escola precisa ouvir o jeito de aprender de cada aluno autista.',m:'Os contos dão voz a personagens que a sociedade costuma silenciar.',p:'Introdução',c:'la'},
 {o:'acesso',a:'Lei Brasileira de Inclusão',b:'Sistema educacional inclusivo',r:'O diagnóstico não pode fechar a porta da escola.',m:'A lei garante a inclusão em todos os níveis de ensino e proíbe a escola de recusar o aluno com deficiência.',p:'Lado 1',c:'gr'},
 {o:'anisio',a:'Anísio Teixeira',b:'Educação Não É Privilégio',r:'Sem professor preparado, a vaga não vira aprendizagem.',m:'O educador defendia escola pública de qualidade para todos, com professores bem formados.',p:'Lado 2, caminho A',c:'br'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'O apoio está na lei e não chega à sala de aula.',m:'O jornalista mostra direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho B',c:'cr'},
 {o:'chimamanda',a:'Chimamanda Ngozi Adichie',b:'O Perigo de uma História Única',r:'O rótulo de “aluno difícil” esconde a pessoa por trás do laudo.',m:'A escritora mostra como a história única reduz pessoas a estereótipos.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Professor sem formação',d:'O docente não aprendeu a adaptar aulas e avaliações.',a:3,p:'Professor preparado',e:[['Agente','o Ministério da Educação'],['Ação','oferecer formação continuada sobre o TEA'],['Meio','cursos gratuitos dentro da carga horária docente'],['Finalidade','que o professor saiba adaptar aulas e avaliações'],['Detalhamento','com acompanhamento de especialistas nas escolas']]},
 B:{t:'Apoio que não chega',d:'O atendimento especializado não acompanha as matrículas.',a:4,p:'Apoio garantido',e:[['Agente','as secretarias de educação'],['Ação','ampliar as salas de recursos e os profissionais de apoio'],['Meio','contratação por concurso, com verba do Fundeb'],['Finalidade','que o atendimento acompanhe as matrículas'],['Detalhamento','com prioridade às escolas com mais alunos autistas']]},
 C:{t:'Preconceito na escola',d:'O aluno autista ainda é tratado como problema da turma.',a:5,p:'Escola que acolhe',e:[['Agente','as escolas'],['Ação','promover ações de conscientização sobre o autismo'],['Meio','rodas de conversa com alunos, famílias e funcionários'],['Finalidade','que a diferença deixe de ser vista como problema'],['Detalhamento','com a participação de pessoas autistas']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a lei garanta a matrícula na escola comum, a inclusão de estudantes autistas ainda para na porta da sala de aula.'],
 ['v','De fato, poucos professores receberam formação para adaptar uma atividade ou uma avaliação. O aluno ocupa a cadeira, ouve a mesma explicação, faz a mesma prova e volta para casa sem aprender.'],
 ['a','Esse aluno matriculado e sem aprendizagem vive a cidadania de papel denunciada por Gilberto Dimenstein, em “O Cidadão de Papel”, pois tem um direito garantido na lei e negado na sala de aula.'],
 ['g','Assim, enquanto a lei não chegar à aula, a escola abrirá a porta sem ensinar quem entrou.']];
window.TEMA={
 titulo:'Autismo na escola',selos:['Tema da sala 7','ENEM'],arte:'Roda de carteiras em que uma cadeira de fora entra no círculo a cada etapa',
 frase:'A <b>inclusão</b> de <b>pessoas com Transtorno do Espectro Autista</b> na <b>escola brasileira</b>',
 fim:'A roda está completa',ganhos:{leu:'A cadeira chegou mais perto',visto:'A roda abriu espaço'},
 videos:['metade','citou','isso','ademais'],
 textos:['O que é o autismo','1,2 milhão de alunos autistas','Mais alunos, pouco atendimento','Ter vaga não é estar incluído','A lei garante acompanhante'],
 numeros:[['6,4%','dos professores do país tinham formação específica em educação especial em 2024.','Instituto Rodrigo Mendes, na Folhapress, 14/09/2025',1],
  ['2,4 milhões','de pessoas têm diagnóstico de autismo no Brasil.','IBGE, Censo 2022, na CNN Brasil, 23/05/2025',0],
  ['3 em cada 10','municípios declaram não ter profissional de apoio escolar na rede pública.','Censo Escolar 2024, na Folhapress, 12/02/2026',1,'casa',3],
  ['46,1%','das pessoas autistas com 25 anos ou mais não têm instrução ou não concluíram o ensino fundamental.','IBGE, Censo 2022, na CNN Brasil, 23/05/2025',0]],
 lenteFrase:'A <mark class="m1">inclusão</mark> de <mark class="m2">pessoas com Transtorno do Espectro Autista</mark> na <b>escola brasileira</b>',
 lentes:[['Cognitivo','O que a frase pede?','“Inclusão” vai além da matrícula: é participar e aprender.'],['Social','Quem é mais afetado?','Estudantes autistas e suas famílias, sobretudo na escola pública.'],['Emocional','Que valores estão em jogo?','Acolhimento, respeito e igualdade.']],
 lados:['O Brasil abriu a escola aos estudantes autistas','A matrícula ainda não garante a inclusão'],
 lado1:'Lei de Inclusão: a escola é para todos',mapaImg:'clarice',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
