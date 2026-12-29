/* Tema 195 · Lógica do condomínio (tema para casa 74, UNESP). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'cortico',a:'Aluísio Azevedo',b:'O Cortiço',r:'Um muro já separava o sobrado do rico da moradia dos pobres.',m:'No romance, o sobrado de Miranda fica colado ao cortiço, e os dois mundos se vigiam.',p:'Introdução',c:'br'},
 {o:'somredor',a:'Kleber Mendonça Filho',b:'O Som ao Redor',r:'A segurança contratada não acaba com o medo de quem vive cercado.',m:'No filme, moradores de uma rua do Recife contratam vigias, e a tensão só aumenta.',p:'Introdução',c:'la'},
 {o:'cidade',a:'Estatuto da Cidade',b:'Direito à cidade',r:'A cidade deve servir a todos, e não só a quem pode pagar.',m:'A lei inclui moradia, transporte e lazer no direito à cidade.',p:'Lado 1',c:'gr'},
 {o:'sergio',a:'Sérgio Buarque de Holanda',b:'Raízes do Brasil',r:'O morador trata a rua de todos como extensão da própria casa.',m:'O historiador mostra a dificuldade brasileira de separar o interesse da família do bem público.',p:'Lado 2, caminho A',c:'br'},
 {o:'harvey',a:'David Harvey',b:'Cidades Rebeldes',r:'A cidade tratada como negócio cobra ingresso até pelo lazer.',m:'O geógrafo critica a cidade feita para o lucro e defende o direito coletivo ao espaço urbano.',p:'Lado 2, caminho B',c:'cr'},
 {o:'karnal',a:'Leandro Karnal',b:'Todos Contra Todos',r:'Do lado de dentro do muro, o violento é sempre o outro.',m:'O historiador questiona o mito do brasileiro pacífico, que só vê o ódio nos outros.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Rua tratada como quintal',d:'Uma cancela na esquina decide quem entra na rua de todos.',a:3,p:'Rua aberta',e:[['Pede','que a prefeitura fiscalize o fechamento de ruas e de praças'],['Vantagem','todos voltam a circular sem pedir licença']]},
 B:{t:'Lazer só para quem paga',d:'A quadra do bairro está quebrada, e a do clube exige carteirinha.',a:4,p:'Praça bem cuidada',e:[['Pede','que as quadras, os bancos e a iluminação dos bairros recebam manutenção'],['Vantagem','o lazer deixa de depender do bolso']]},
 C:{t:'Medo de quem é diferente',d:'O menino de chinelo entra na loja, e o segurança vai atrás.',a:5,p:'Convivência entre diferentes',e:[['Pede','que o esporte, a escola e a cultura juntem moradores de bairros distintos'],['Vantagem','o desconhecido deixa de ser visto como ameaça']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o muro alivie o medo, a lógica do condomínio acelera o declínio do espaço público.'],
 ['v','De fato, dentro do residencial, há quadra, parque e guarita. Do lado de fora, a praça perde a iluminação, o banco quebra, e as crianças do bairro param de brincar ali depois das cinco.'],
 ['a','A praça escura do outro lado do muro exemplifica a cidade do medo descrita por Marcelo Lopes de Souza, em “Fobópole”, na qual os espaços públicos ficam anêmicos, abandonados por quem poderia defendê-los.'],
 ['g','Assim, cada família compra uma segurança particular, a rua perde os olhos de quem passava, e a cidade inteira fica mais perigosa.']];
window.TEMA={
 titulo:'Lógica do condomínio',selos:['Tema para casa 74','UNESP'],fecho:true,arte:'Casas de costas para uma praça vazia, que se viram para ela a cada etapa',
 frase:'A <b>“lógica do condomínio”</b>: o <b>espaço público</b> está em <b>declínio</b>?',
 fim:'Todas as casas olham para a praça',ganhos:{leu:'A primeira casa se virou para a praça',visto:'Mais uma casa se virou para a praça'},
 videos:['metade','citou','isso','ademais'],
 textos:['O medo ergueu os muros','Entre iguais, longe do outro','Gente na rua traz segurança'],
 numeros:[['57%','dos brasileiros dizem ter alterado hábitos ou rotinas por medo da violência.','Instituto Sou da Paz e OMA Pesquisa, na CNN Brasil, 20/05/2026',1],
  ['13,3 milhões','de endereços do Brasil ficam dentro de condomínios, o equivalente a 12,4% do total.','Censo 2022 do IBGE, no SíndicoNet, 18/06/2024',0],
  ['Apenas 47%','dos brasileiros se sentem seguros no bairro em que vivem.','Instituto Sou da Paz e OMA Pesquisa, na CNN Brasil, 20/05/2026',1]],
 lenteFrase:'A <b>“lógica do condomínio”</b>: o <mark class="m2">espaço público</mark> está em <mark class="m1">declínio</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','“Está em declínio?” cobra uma resposta: tome posição e mostre a causa.'],['Social','Quem é mais afetado?','Entregadores, babás e crianças de bairros sem praça nem quadra.'],['Emocional','Que valores estão em jogo?','Medo, confiança, convivência e pertencimento.']],
 lados:['A lei garante a todos o direito à cidade','O muro e a cancela esvaziam o espaço público'],
 lado1:'Estatuto da Cidade: a cidade é direito de todos',mapaImg:'cortico',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
