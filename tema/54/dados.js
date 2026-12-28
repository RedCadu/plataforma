/* Tema 54 · professor e inteligência artificial (UFGD). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu em 27/12/2026.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'socrates',a:'Sócrates',b:'Fedro, de Platão',r:'A IA dá a resposta, mas não forma quem pergunta.',m:'Sócrates temia que a escrita fizesse as pessoas confundirem informação com sabedoria.',p:'Introdução',c:'br',semDe:true},
 {o:'escola',a:'Constituição Federal',b:'Valorização docente',r:'Valorizar o professor já é um princípio do ensino brasileiro.',m:'A Constituição põe a valorização dos profissionais da educação entre os princípios do ensino.',p:'Lado 1',c:'gr'},
 {o:'carr',a:'Nicholas Carr',b:'A Geração Superficial',r:'Com a resposta pronta, o aluno terceiriza o próprio pensamento.',m:'O escritor mostra como a internet terceiriza a memória e enfraquece o pensamento profundo.',p:'Lado 2, caminho A',c:'la'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'Há orientação no papel, mas falta diretriz dentro da escola.',m:'O jornalista mostra regras que existem no papel e não chegam à vida.',p:'Lado 2, caminho B',c:'br'},
 {o:'milton',a:'Milton Santos',b:'O Espaço do Cidadão',r:'O aluno sem professor valorizado tem a cidadania mutilada.',m:'O geógrafo mostra a cidadania mutilada de quem não tem acesso aos direitos.',p:'Lado 2, caminho C',c:'cr'}];
const CAMINHOS={
 A:{t:'Resposta pronta',d:'O aluno copia e deixa de pensar.',a:2,p:'Pensar antes de perguntar',e:[['Pede','atividades em que a IA seja ponto de partida, e não resposta final'],['Vantagem','o aluno vira autor']]},
 B:{t:'Escola sem regra',d:'Sem diretriz, cada um usa a IA como quer.',a:3,p:'Regra para todos',e:[['Pede','diretrizes de uso da IA em cada escola'],['Vantagem','uso responsável da tecnologia']]},
 C:{t:'Professor descartável',d:'A máquina vira desculpa para não investir em quem ensina.',a:4,p:'Quem ensina',e:[['Pede','formação e salário digno aos professores'],['Vantagem','o professor é valorizado']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a inteligência artificial ajude a preparar aulas, o professor brasileiro ainda trabalha sem o reconhecimento necessário para conduzir o uso dela.'],
 ['v','De fato, o aluno pede o texto à máquina, copia a resposta e entrega o trabalho sem ler. Com quarenta redações na mesa, o professor não tem tempo de perguntar de onde saiu a ideia.'],
 ['a','A pergunta engolida pela pressa confirma a crítica de Rubem Alves, em “O Desejo de Ensinar e a Arte de Aprender”, ao ensino da resposta antes da pergunta, pois o texto chega pronto antes de qualquer dúvida.'],
 ['g','Assim, sem tempo e sem valorização para quem ensina, a tecnologia entra na sala, e o pensamento sai.']];
window.TEMA={
 titulo:'Professor e IA',selos:['Tema da sala 27','UFGD'],fecho:true,arte:'Lousa com um robô ao lado e a luz do professor, mais forte a cada etapa',
 frase:'A <b>valorização do professor</b> diante da presença da <b>inteligência artificial</b> na <b>sala de aula</b>',
 fim:'O professor acendeu a sala',ganhos:{leu:'A luz da lousa acendeu',visto:'A luz ficou mais forte'},
 videos:['metade','citou','isso','ademais'],
 textos:['O que é a IA generativa','Vão faltar professores','O aluno usa IA, a escola se cala','O professor também usa IA','A IA apoia, mas não substitui'],
 numeros:[['56%','dos brasileiros ouvidos discordam de que os professores sejam valorizados pela sociedade.','Todos Pela Educação, 2026',1],
  ['22,3%','dos professores dos anos finais do ensino fundamental estão satisfeitos com o salário.','OCDE, no ES Hoje, 29/09/2026',0],
  ['37%','dos professores dos anos finais do fundamental são temporários. Na OCDE, a média é de 19%.','OCDE, no ES Hoje, 29/09/2026',1],
  ['53%','das respostas põem salários e condições de trabalho dos professores entre as prioridades da educação.','Todos Pela Educação, 2026',0]],
 lenteFrase:'A <mark class="m1">valorização</mark> do <mark class="m2">professor</mark> diante da presença da <b>inteligência artificial</b> na <b>sala de aula</b>',
 lentes:[['Cognitivo','O que a frase pede?','Relacionar a chegada da IA ao papel do professor na aprendizagem.'],['Social','Quem é mais afetado?','Professores da educação básica e alunos que usam IA sem orientação.'],['Emocional','Que valores estão em jogo?','Reconhecimento, autonomia e pensamento crítico.']],
 lados:['A IA pode fortalecer o professor','O professor é desvalorizado diante da máquina'],
 lado1:'Constituição: valorizar quem ensina',mapaImg:'socrates',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
