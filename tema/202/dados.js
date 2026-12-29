/* Tema para casa 81 · inteligência artificial e humanidade. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'frankenstein',a:'Mary Shelley',b:'Frankenstein',r:'Quem cria uma máquina também responde pelo que ela faz.',m:'No romance, Victor cria um ser e depois o abandona, sem responder pelo que fez.',p:'Introdução',c:'br'},
 {o:'ela',a:'Spike Jonze',b:'Ela',r:'A voz da máquina pode ocupar o lugar das pessoas.',m:'No filme, um homem solitário se apaixona por um sistema de inteligência artificial.',p:'Introdução',c:'la'},
 {o:'lgpd',a:'Lei Geral de Proteção de Dados',b:'Revisão de decisões automáticas',r:'A lei já permite questionar uma decisão tomada só pela máquina.',m:'A lei dá ao cidadão o direito de pedir a revisão de decisões automáticas que afetem os seus interesses.',p:'Lado 1',c:'gr'},
 {o:'carr',a:'Nicholas Carr',b:'A Gaiola de Vidro',r:'Quem entrega o raciocínio à máquina deixa de exercitá-lo.',m:'O escritor mostra que, quanto mais a máquina decide, menos a pessoa exercita a própria capacidade.',p:'Lado 2, caminho A',c:'br'},
 {o:'candido',a:'Antonio Candido',b:'O Direito à Literatura',r:'Ler e criar são formas de se tornar mais humano.',m:'O crítico defende que a literatura humaniza, pois desenvolve a reflexão, a emoção e o cuidado com o outro.',p:'Lado 2, caminho B',c:'cr'},
 {o:'dunker',a:'Christian Dunker',b:'Reinvenção da Intimidade',r:'O vínculo de verdade inclui conflito, espera e escuta.',m:'O psicanalista analisa como a vida digital mudou o modo de se vincular aos outros.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Pensar terceirizado',d:'A resposta chega pronta, e a pessoa deixa de formular a sua.',a:3,p:'Pensar antes de perguntar',e:[['Pede','que a ferramenta seja consultada depois da tentativa própria'],['Vantagem','a máquina ajuda sem calar o raciocínio']]},
 B:{t:'Criação sem criador',d:'A máquina imita o poema, mas nunca sentiu saudade.',a:4,p:'Mais arte feita por gente',e:[['Pede','que a escola e a família preservem tempo para ler, escrever e criar'],['Vantagem','a sensibilidade cresce junto com a tecnologia']]},
 C:{t:'Companhia programada',d:'O aplicativo concorda com tudo e poupa o jovem do encontro.',a:5,p:'Conversa entre pessoas',e:[['Pede','que a máquina não substitua a amizade nem o cuidado profissional'],['Vantagem','a solidão encontra escuta, e não apenas resposta']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a inteligência artificial ajude a diagnosticar e a traduzir, a pressa em obedecer a ela pode tornar as pessoas menos humanas.'],
 ['v','De fato, uma gestora de recursos humanos pede ao programa uma mensagem de demissão. O texto sai gentil e correto, ela envia sem ler, e o funcionário descobre pelo celular o fim de vinte anos de trabalho.'],
 ['a','A gentileza sem ninguém por trás comprova o alerta da pesquisadora Graça Nunes, da Universidade de São Paulo, pois a máquina apenas calcula a próxima palavra, e o sentido vem de quem lê.'],
 ['g','Assim, o risco não está em uma máquina com sentimentos, e sim em uma pessoa disposta a dispensar os próprios.']];
window.TEMA={
 titulo:'IA e humanidade',selos:['Tema para casa 81','UNESP'],fecho:true,arte:'Quebra-cabeça em forma de pessoa, que ganha uma peça a cada etapa',
 frase:'A <b>inteligência artificial</b> pode nos tornar <b>menos humanos</b>?',
 fim:'A pessoa está inteira',ganhos:{leu:'A primeira peça se encaixou',visto:'Mais uma peça da pessoa no lugar'},
 videos:['metade','citou','isso','ademais'],
 textos:['Menos esforço, menos memória','O perigo de agir sem pensar','A máquina que amplia o humano'],
 numeros:[['54%','dos usuários de ferramentas de inteligência artificial no Brasil conversam com elas sobre sentimentos e emoções.','Cetic.br, na Folhapress, 31/08/2026',1],
  ['7 em cada 10','estudantes do ensino médio que usam a internet recorrem à IA generativa nas pesquisas da escola.','TIC Educação 2024, na Agência Brasil, 16/09/2025',0,'pessoa',7,10],
  ['68%','dos usuários de IA ouvidos se preocupam com a dependência da ferramenta.','Pesquisa da Talk, na Forbes Brasil, 01/12/2026',1]],
 lenteFrase:'A <b>inteligência artificial</b> <mark class="m1">pode</mark> <mark class="m2">nos</mark> tornar <b>menos humanos</b>?',
 lentes:[['Cognitivo','O que a frase pede?','A pergunta pede resposta. “Pode” aceita uma condição: sim, quando a IA nos substitui.'],['Social','Quem é mais afetado?','Estudantes que copiam respostas e pessoas sozinhas que conversam só com a máquina.'],['Emocional','Que valores estão em jogo?','Autonomia, criatividade, empatia e responsabilidade.']],
 lados:['A IA amplia a capacidade humana, com direitos na lei','Ela desumaniza quando pensa, cria e sente por nós'],
 lado1:'LGPD: a máquina pode ser questionada',mapaImg:'frankenstein',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
