/* Tema para casa 42 · trabalho e automação (EsPCEx). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'engrenagem',a:'Charles Chaplin',b:'Tempos Modernos',r:'Antes a esteira, agora o algoritmo dita o ritmo do trabalho.',m:'No filme, o operário repete o mesmo gesto até ser engolido pelas engrenagens da fábrica.',p:'Introdução',c:'br'},
 {o:'operario',a:'Vinicius de Moraes',b:'O Operário em Construção',r:'Nenhuma máquina apaga o valor de quem constrói.',m:'No poema, o operário percebe que tudo ao redor nasceu das mãos dele e aprende a dizer não.',p:'Introdução',c:'la'},
 {o:'carteira',a:'Lei da Aprendizagem',b:'Emprego com formação',r:'O aprendiz trabalha com carteira assinada e estuda ao mesmo tempo.',m:'A lei une o primeiro emprego a um curso de formação profissional.',p:'Lado 1',c:'gr'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'A técnica que poderia aliviar o trabalho serve primeiro ao lucro.',m:'O geógrafo critica uma globalização perversa, que usa a técnica a favor do dinheiro e aumenta o desemprego.',p:'Lado 2, caminho A',c:'br'},
 {o:'celular',a:'Ricardo Antunes',b:'O Privilégio da Servidão',r:'O aplicativo dá a ordem, e ninguém responde pelo trabalhador.',m:'O sociólogo mostra como a era digital amplia o trabalho precário e sem direitos.',p:'Lado 2, caminho B',c:'cr'},
 {o:'anisio',a:'Anísio Teixeira',b:'Educação Não É Privilégio',r:'Sem escola boa para todos, a máquina deixa muitos para trás.',m:'O educador defende a escola pública de qualidade como direito, e não como privilégio.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Troca sem preparo',d:'A caixa ensina o cliente a usar a máquina e perde a vaga.',a:3,p:'Preparo antes da troca',e:[['Pede','que a empresa ofereça formação antes de trocar gente por máquina'],['Vantagem','o trabalhador muda de função sem perder o sustento']]},
 B:{t:'Chefe sem rosto',d:'O entregador é bloqueado pelo sistema e não tem com quem falar.',a:4,p:'Gente no comando',e:[['Pede','que uma pessoa responda pelas decisões do aplicativo'],['Vantagem','quem trabalha pode se explicar e se defender']]},
 C:{t:'Formação para poucos',d:'O curso de tecnologia fica longe e custa caro para o operário.',a:5,p:'Escola a vida toda',e:[['Pede','que a formação técnica pública chegue também ao adulto'],['Vantagem','a máquina nova vira oportunidade, e não exclusão']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a automação reduza tarefas perigosas, a dignidade profissional corre risco quando a máquina avança e o trabalho humano perde valor.'],
 ['v','De fato, um operador de caixa ensina os clientes a usar o terminal automático durante um mês. No fim do treinamento, a loja instala mais quatro aparelhos, e ele recebe o aviso de demissão.'],
 ['a','O funcionário dispensado depois de ensinar a máquina lembra “O Operário em Construção”, de Vinicius de Moraes, poema no qual o trabalhador percebe a própria mão em tudo e descobre não ter parte no resultado.'],
 ['g','Assim, a tecnologia só representa progresso quando divide o ganho com quem a colocou para funcionar.']];
window.TEMA={
 titulo:'Trabalho e automação',selos:['Tema para casa 42','EsPCEx'],fecho:true,arte:'Crachá cinza e sem rosto, que ganha foto e cor a cada etapa',
 frase:'A <b>valorização</b> do <b>trabalho humano</b> e os <b>desafios</b> da <b>dignidade profissional</b> frente ao avanço da <b>automação</b>',
 fim:'O crachá ganhou rosto',ganhos:{leu:'O crachá ganhou a primeira cor',visto:'O rosto apareceu mais um pouco'},
 videos:['metade','citou','isso','ademais'],
 textos:['Vagas nascem, vagas somem','Uma proteção que ficou no papel','Trabalho decente para todos'],
 numeros:[['29,6%','da população ocupada no Brasil, quase 30 milhões de pessoas, estava em ocupações com algum grau de exposição à IA generativa no terceiro trimestre de 2025.','FGV Ibre, 27/04/2026',1],
  ['41,9%','das empresas industriais com 100 ou mais pessoas ocupadas usavam inteligência artificial em 2024. Em 2022, eram 16,9%.','IBGE, na Agência Gov, 24/09/2025',0],
  ['5,2 milhões','de trabalhadores, aproximadamente, estavam no grau mais alto de exposição à IA generativa no terceiro trimestre de 2025.','FGV Ibre, 27/04/2026',1]],
 lenteFrase:'A <mark class="m1">valorização</mark> do <mark class="m2">trabalho humano</mark> e os <mark class="m1">desafios</mark> da <b>dignidade profissional</b> frente ao avanço da <b>automação</b>',
 lentes:[['Cognitivo','O que a frase pede?','“Valorização” e “desafios” pedem o valor do trabalho e o que ameaça a dignidade dele.'],['Social','Quem é mais afetado?','Trabalhadores de tarefas repetitivas e quem teve menos estudo.'],['Emocional','Que valores estão em jogo?','Dignidade, reconhecimento e justiça.']],
 lados:['A tecnologia pode aliviar o trabalho e criar funções','Sem preparo nem proteção, a máquina descarta gente'],
 lado1:'Lei da Aprendizagem: emprego que ensina',mapaImg:'engrenagem',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
