/* Tema para casa 89 · Esporte e capacitismo (UEMS). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'paiva',a:'Marcelo Rubens Paiva',b:'Feliz Ano Velho',r:'A deficiência muda a rotina, e não o valor da pessoa.',m:'No livro de memórias, o autor narra a vida depois do acidente que o deixou tetraplégico.',p:'Introdução',c:'br'},
 {o:'extraordinario',a:'Stephen Chbosky',b:'Extraordinário',r:'O preconceito julga o corpo antes de conhecer a pessoa.',m:'No filme, Auggie, menino com deformidade no rosto, enfrenta olhares e exclusão ao entrar na escola.',p:'Introdução',c:'la'},
 {o:'acesso',a:'Lei Brasileira de Inclusão',b:'Direito ao esporte',r:'Jogar, treinar e competir também é direito.',m:'A lei garante à pessoa com deficiência o esporte em igualdade de oportunidades com as demais.',p:'Lado 1',c:'gr'},
 {o:'diniz',a:'Debora Diniz',b:'O que é Deficiência',r:'Quem tira o aluno do jogo é a regra sem adaptação, e não o corpo.',m:'A antropóloga mostra que a deficiência nasce das barreiras da sociedade, e não só do corpo.',p:'Lado 2, caminho A',c:'br'},
 {o:'chimamanda',a:'Chimamanda Ngozi Adichie',b:'O Perigo de uma História Única',r:'Contar só a superação apaga o treino e o talento do atleta.',m:'A escritora mostra que repetir uma única versão sobre um povo ou uma pessoa cria estereótipos.',p:'Lado 2, caminho B',c:'cr'},
 {o:'jesse',a:'Jessé Souza',b:'A Ralé Brasileira',r:'Só o esforço não basta para quem treina sem apoio.',m:'O sociólogo critica o discurso do mérito, que esconde as condições desiguais de partida.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Fora do jogo na escola',d:'O aluno em cadeira de rodas anota o placar enquanto a turma joga.',a:3,p:'Todos em quadra',e:[['Pede','que a Educação Física adapte regras e materiais para todos os alunos'],['Vantagem','a turma aprende cedo a ver o colega como parceiro de time']]},
 B:{t:'Herói ou coitado',d:'A reportagem mostra o acidente e esquece a marca do atleta.',a:4,p:'Atleta em primeiro lugar',e:[['Pede','que a imprensa conte o treino, a técnica e o resultado'],['Vantagem','o público passa a enxergar o atleta, e não a deficiência']]},
 C:{t:'Talento sem apoio',d:'O atleta vende rifa para pagar a viagem do campeonato.',a:5,p:'Apoio o ano inteiro',e:[['Pede','que clubes e associações do estado tenham apoio fixo, e não só passagens'],['Vantagem','o talento do bairro chega à competição']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o esporte paralímpico brasileiro acumule medalhas, a construção de uma sociedade não capacitista ainda está longe da linha de chegada.'],
 ['v','De fato, em uma escola de Campo Grande, um aluno cego passa a aula de Educação Física sentado, com a tarefa de marcar os pontos. O professor acredita protegê-lo, e os colegas acham normal.'],
 ['a','O aluno sentado contrasta com a história do corredor Yeltsin Jacques, atleta de Mato Grosso do Sul com deficiência visual, campeão paralímpico ao lado de um guia, pois a diferença entre os dois está no apoio recebido.'],
 ['g','Assim, a barreira não estava nos olhos do menino, e sim na aula incapaz de imaginar a corrida dele.']];
window.TEMA={
 titulo:'Esporte e capacitismo',selos:['Tema para casa 89','UEMS'],fecho:true,arte:'Quadra com um time incompleto, que ganha um jogador a cada etapa',
 frase:'O <b>papel</b> do <b>esporte</b> na <b>construção</b> de uma <b>sociedade não capacitista</b>',
 fim:'O time está completo',ganhos:{leu:'O primeiro jogador entrou em quadra',visto:'Mais um jogador entrou em quadra'},
 videos:['metade','citou','isso','ademais'],
 textos:['O preconceito tem duas faces','Atleta não é super-herói','A vitória sem plateia','O treino começa sem apoio'],
 numeros:[['6,5%','da população de 2 anos ou mais de Mato Grosso do Sul tem alguma deficiência: 174.859 pessoas.','Censo 2022, no Correio do Estado, 23/05/2025',1],
  ['51,4%','das escolas de Mato Grosso do Sul têm profissionais de apoio para alunos com deficiência, a maior proporção do país.','IBGE, no Correio do Estado, 18/09/2026',0],
  ['32,1%','das pessoas com deficiência em idade de trabalhar estavam ocupadas no estado. Entre as demais, 60,9%.','Censo 2022, no Correio do Estado, 18/09/2026',1],
  ['De 11 para 203','foi o salto, desde 2020, das entidades filiadas ao Comitê Brasileiro de Clubes Paralímpicos.','Agência Senado, 27/05/2026',0]],
 lenteFrase:'O <mark class="m1">papel</mark> do <b>esporte</b> na <b>construção</b> de uma <mark class="m2">sociedade não capacitista</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Papel” pede dizer o que o esporte pode fazer contra o preconceito.'],['Social','Quem é mais afetado?','Alunos com deficiência fora da aula e atletas sem patrocínio.'],['Emocional','Que valores estão em jogo?','Respeito, pertencimento e igualdade sem pena.']],
 lados:['O esporte mostra a pessoa antes da deficiência','O preconceito ainda deixa muita gente no banco'],
 lado1:'Lei Brasileira de Inclusão: esporte é direito',mapaImg:'paiva',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
